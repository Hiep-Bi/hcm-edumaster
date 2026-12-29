import { createClient } from '@/lib/supabase/client'
import type {
  ExamAttemptSummary,
  HomeworkAssignment,
  StudentAccount,
  StudentProgress,
} from '@/data/student-accounts'
import type { Grade } from '@/types/domain'

export function normalizeProgress(raw?: Partial<StudentProgress> | null): StudentProgress {
  if (!raw) {
    return {
      completedLessonIds: [],
      solvedPracticeIds: [],
      wrongPracticeIds: [],
      examHistory: [],
      lastActiveAt: null,
    }
  }
  const solved = Array.isArray(raw.solvedPracticeIds) ? raw.solvedPracticeIds : []
  const solvedSet = new Set(solved)
  const wrongRaw = Array.isArray(raw.wrongPracticeIds) ? raw.wrongPracticeIds : []
  return {
    completedLessonIds: Array.isArray(raw.completedLessonIds) ? raw.completedLessonIds : [],
    solvedPracticeIds: solved,
    wrongPracticeIds: wrongRaw.filter((id) => !solvedSet.has(id)),
    examHistory: Array.isArray(raw.examHistory) ? raw.examHistory : [],
    lastActiveAt: raw.lastActiveAt ?? null,
  }
}

export function mergeStudentProgress(
  localRaw?: Partial<StudentProgress> | null,
  cloudRaw?: Partial<StudentProgress> | null,
): { merged: StudentProgress; localHadNewerItems: boolean } {
  const local = normalizeProgress(localRaw)
  const cloud = normalizeProgress(cloudRaw)

  const completedSet = new Set([...cloud.completedLessonIds, ...local.completedLessonIds])
  const solvedSet = new Set([...cloud.solvedPracticeIds, ...local.solvedPracticeIds])
  const wrongSet = new Set(
    [...(cloud.wrongPracticeIds ?? []), ...(local.wrongPracticeIds ?? [])].filter(
      (id) => !solvedSet.has(id),
    ),
  )

  const examMap = new Map<string, ExamAttemptSummary>()
  for (const ex of cloud.examHistory) examMap.set(ex.id, ex)
  for (const ex of local.examHistory) {
    if (!examMap.has(ex.id)) examMap.set(ex.id, ex)
  }
  const examHistory = Array.from(examMap.values())
    .sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || ''))
    .slice(0, 30)

  const lastActiveAt =
    [local.lastActiveAt, cloud.lastActiveAt].filter(Boolean).sort().reverse()[0] ?? null

  const merged: StudentProgress = {
    completedLessonIds: Array.from(completedSet),
    solvedPracticeIds: Array.from(solvedSet),
    wrongPracticeIds: Array.from(wrongSet),
    examHistory,
    lastActiveAt,
  }

  const localHadNewerItems =
    merged.completedLessonIds.length > cloud.completedLessonIds.length ||
    merged.solvedPracticeIds.length > cloud.solvedPracticeIds.length ||
    (merged.wrongPracticeIds?.length ?? 0) !== (cloud.wrongPracticeIds?.length ?? 0) ||
    merged.examHistory.length > cloud.examHistory.length

  return { merged, localHadNewerItems }
}

export interface CloudLoginResponse {
  ok: boolean
  error?: string
  student?: StudentAccount
  progress?: StudentProgress
  assignments?: HomeworkAssignment[]
}

export async function cloudLogin(studentId: string, pin: string): Promise<CloudLoginResponse | null> {
  try {
    const sb = createClient()
    const { data, error } = await sb.rpc('thayhip_login', {
      p_student_id: studentId.trim().toLowerCase(),
      p_pin: pin.trim(),
    })
    if (error || !data) return null
    const payload = data as CloudLoginResponse
    if (!payload.ok) return { ok: false, error: payload.error }
    return {
      ok: true,
      student: payload.student,
      progress: normalizeProgress(payload.progress),
      assignments: Array.isArray(payload.assignments) ? payload.assignments : [],
    }
  } catch {
    return null
  }
}

export async function cloudSaveProgress(
  studentId: string,
  pin: string,
  progress: StudentProgress,
): Promise<boolean> {
  try {
    const sb = createClient()
    const norm = normalizeProgress(progress)
    const { data, error } = await sb.rpc('thayhip_save_progress', {
      p_student_id: studentId.trim().toLowerCase(),
      p_pin: pin.trim(),
      p_completed_lessons: norm.completedLessonIds,
      p_solved_practices: norm.solvedPracticeIds,
      p_wrong_practices: norm.wrongPracticeIds ?? [],
      p_exam_history: norm.examHistory,
    })
    if (error || !data) return false
    return Boolean((data as { ok?: boolean }).ok)
  } catch {
    return false
  }
}

export interface CloudTeacherOverviewResponse {
  ok: boolean
  error?: string
  accounts?: StudentAccount[]
  progressById?: Record<string, StudentProgress>
  assignments?: HomeworkAssignment[]
}

export async function cloudTeacherOverview(
  adminId: string,
  adminPin: string,
): Promise<CloudTeacherOverviewResponse | null> {
  try {
    const sb = createClient()
    const { data, error } = await sb.rpc('thayhip_teacher_overview', {
      p_admin_id: adminId,
      p_admin_pin: adminPin,
    })
    if (error || !data) return null
    const res = data as CloudTeacherOverviewResponse
    if (!res.ok) return { ok: false, error: res.error }

    const normalizedMap: Record<string, StudentProgress> = {}
    if (res.progressById) {
      for (const [k, val] of Object.entries(res.progressById)) {
        normalizedMap[k] = normalizeProgress(val)
      }
    }
    return {
      ok: true,
      accounts: Array.isArray(res.accounts) ? res.accounts : [],
      progressById: normalizedMap,
      assignments: Array.isArray(res.assignments) ? res.assignments : [],
    }
  } catch {
    return null
  }
}

export async function cloudTeacherUpsertStudent(
  adminId: string,
  adminPin: string,
  student: StudentAccount,
): Promise<boolean> {
  try {
    const sb = createClient()
    const { data, error } = await sb.rpc('thayhip_teacher_upsert_student', {
      p_admin_id: adminId,
      p_admin_pin: adminPin,
      p_id: student.id,
      p_display_name: student.displayName,
      p_subtitle: student.subtitle,
      p_grade: student.grade,
      p_textbook: student.textbook,
      p_pin: student.pin,
      p_avatar: student.avatar,
      p_accent: student.accent,
      p_goal_note: student.goalNote,
    })
    if (error || !data) return false
    return Boolean((data as { ok?: boolean }).ok)
  } catch {
    return false
  }
}

export async function cloudTeacherDeleteStudent(
  adminId: string,
  adminPin: string,
  targetId: string,
): Promise<boolean> {
  try {
    const sb = createClient()
    const { data, error } = await sb.rpc('thayhip_teacher_delete_student', {
      p_admin_id: adminId,
      p_admin_pin: adminPin,
      p_target_id: targetId,
    })
    if (error || !data) return false
    return Boolean((data as { ok?: boolean }).ok)
  } catch {
    return false
  }
}

export async function cloudTeacherCreateAssignment(
  adminId: string,
  adminPin: string,
  input: {
    targetStudentId: string | null
    targetGrade: Grade | null
    title: string
    note: string
    targetLink: string
    targetCount: number
    dueLabel: string
  },
): Promise<string | null> {
  try {
    const sb = createClient()
    const { data, error } = await sb.rpc('thayhip_teacher_create_assignment', {
      p_admin_id: adminId,
      p_admin_pin: adminPin,
      p_target_student_id: input.targetStudentId,
      p_target_grade: input.targetGrade,
      p_title: input.title,
      p_note: input.note,
      p_target_link: input.targetLink,
      p_target_count: input.targetCount,
      p_due_label: input.dueLabel,
    })
    if (error || !data) return null
    const parsed = data as { ok?: boolean; id?: string }
    return parsed.ok && parsed.id ? String(parsed.id) : null
  } catch {
    return null
  }
}

export async function cloudTeacherDeleteAssignment(
  adminId: string,
  adminPin: string,
  assignmentId: string,
): Promise<boolean> {
  try {
    const sb = createClient()
    const { data, error } = await sb.rpc('thayhip_teacher_delete_assignment', {
      p_admin_id: adminId,
      p_admin_pin: adminPin,
      p_assignment_id: assignmentId,
    })
    if (error || !data) return false
    return Boolean((data as { ok?: boolean }).ok)
  } catch {
    return false
  }
}
