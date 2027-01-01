'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  DEFAULT_STUDENT_ACCOUNTS,
  EMPTY_PROGRESS,
  TEACHER_ADMIN_PIN,
  type ExamAttemptSummary,
  type HomeworkAssignment,
  type StudentAccount,
  type StudentProgress,
} from '@/data/student-accounts'
import {
  cloudLogin,
  cloudSaveProgress,
  cloudTeacherCreateAssignment,
  cloudTeacherDeleteAssignment,
  cloudTeacherDeleteStudent,
  cloudTeacherOverview,
  cloudTeacherUpsertStudent,
  mergeStudentProgress,
  normalizeProgress,
} from '@/lib/supabase/cloud-sync'
import type { Grade, TextbookSeries } from '@/types/domain'

const ACCOUNTS_KEY = 'hcm-edumaster-accounts-v1'
const ACTIVE_ID_KEY = 'hcm-edumaster-active-student-v1'
const PROGRESS_MAP_KEY = 'hcm-edumaster-progress-map-v1'
const ASSIGNMENTS_KEY = 'hcm-edumaster-assignments-v1'
const GUEST_GRADE_KEY = 'hcm-edumaster-guest-grade-v1'

export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'offline'

interface StudentContextValue {
  accounts: StudentAccount[]
  activeStudent: StudentAccount | null
  isGuest: boolean
  activeProgress: StudentProgress
  progressById: Record<string, StudentProgress>
  assignments: HomeworkAssignment[]
  cloudStatus: CloudSyncStatus
  lastCloudSyncAt: string | null
  ready: boolean
  loginWithPin: (studentId: string, pin: string) => { ok: boolean; error?: string }
  loginWithPinAsync: (studentId: string, pin: string) => Promise<{ ok: boolean; error?: string; student?: StudentAccount }>
  loginDirect: (studentId: string) => boolean
  enterGuestPreview: (grade: Grade) => void
  logout: () => void
  toggleLessonCompleted: (lessonId: string) => void
  markPracticeSolved: (practiceId: string) => void
  markPracticeWrong: (practiceId: string) => void
  recordExamAttempt: (attempt: Omit<ExamAttemptSummary, 'id' | 'submittedAt'>) => void
  addStudentAccount: (input: {
    displayName: string
    subtitle: string
    grade: Grade
    textbook: TextbookSeries
    pin: string
    avatar: string
    goalNote: string
  }) => StudentAccount
  updateStudentAccount: (id: string, patch: Partial<Omit<StudentAccount, 'id'>>) => void
  deleteStudentAccount: (id: string) => void
  refreshTeacherCloud: (adminPin?: string) => Promise<boolean>
  createHomework: (input: {
    targetStudentId: string | null
    targetGrade: Grade | null
    title: string
    note: string
    targetLink: string
    targetCount: number
    dueLabel: string
    adminPin?: string
  }) => Promise<boolean>
  deleteHomework: (assignmentId: string, adminPin?: string) => Promise<boolean>
  exportBackupJson: () => string
  importBackupJson: (raw: string) => { ok: boolean; error?: string }
}

const StudentContext = createContext<StudentContextValue | null>(null)

function mergeDefaultAccounts(saved: StudentAccount[]): StudentAccount[] {
  const map = new Map<string, StudentAccount>()
  for (const def of DEFAULT_STUDENT_ACCOUNTS) {
    map.set(def.id, def)
  }
  for (const item of saved) {
    if ((item.id === 'bin4' || item.id === 'tho4') && item.grade === 4) {
      const def = map.get(item.id)
      if (def) {
        map.set(item.id, { ...item, ...def })
        continue
      }
    }
    map.set(item.id, item)
  }
  return Array.from(map.values())
}

function slugifyId(name: string, grade: Grade): string {
  const base = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 12)
  return `${base || 'hs'}${grade}`
}

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [accounts, setAccounts] = useState<StudentAccount[]>(DEFAULT_STUDENT_ACCOUNTS)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [guestGrade, setGuestGrade] = useState<Grade | null>(null)
  const [progressById, setProgressById] = useState<Record<string, StudentProgress>>({})
  const [assignments, setAssignments] = useState<HomeworkAssignment[]>([])
  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>('idle')
  const [lastCloudSyncAt, setLastCloudSyncAt] = useState<string | null>(null)
  const [ready, setReady] = useState(false)

  const accountsRef = useRef<StudentAccount[]>(DEFAULT_STUDENT_ACCOUNTS)
  accountsRef.current = accounts

  const persistAccounts = useCallback((next: StudentAccount[]) => {
    setAccounts(next)
    accountsRef.current = next
    try {
      window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }, [])

  const persistAssignments = useCallback((next: HomeworkAssignment[]) => {
    setAssignments(next)
    try {
      window.localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }, [])

  // Push a single student's progress to Singapore Supabase in the background
  const pushStudentProgressToCloud = useCallback((studentId: string, nextProg: StudentProgress) => {
    const acc = accountsRef.current.find((a) => a.id === studentId)
    if (!acc || !acc.pin) return
    setCloudStatus('syncing')
    void cloudSaveProgress(acc.id, acc.pin, nextProg).then((ok) => {
      if (ok) {
        setCloudStatus('synced')
        setLastCloudSyncAt(new Date().toISOString())
      } else {
        setCloudStatus('offline')
      }
    })
  }, [])

  const persistProgress = useCallback(
    (
      updater: (prev: Record<string, StudentProgress>) => Record<string, StudentProgress>,
      syncTargetId?: string | null,
    ) => {
      setProgressById((prev) => {
        const next = updater(prev)
        try {
          window.localStorage.setItem(PROGRESS_MAP_KEY, JSON.stringify(next))
        } catch {
          // ignore
        }
        if (syncTargetId && syncTargetId !== '_guest' && next[syncTargetId]) {
          pushStudentProgressToCloud(syncTargetId, next[syncTargetId])
        }
        return next
      })
    },
    [pushStudentProgressToCloud],
  )

  // Pull & merge active student's progress + homework from Singapore Cloud
  const syncActiveStudentWithCloud = useCallback(
    async (studentId: string, pin: string) => {
      setCloudStatus('syncing')
      const cloudRes = await cloudLogin(studentId, pin)
      if (!cloudRes) {
        setCloudStatus('offline')
        return
      }
      if (!cloudRes.ok || !cloudRes.student) {
        setCloudStatus('idle')
        return
      }

      // Update local account profile if changed on cloud (e.g. teacher changed grade/goal)
      const cloudStu = cloudRes.student
      setAccounts((prev) => {
        const exists = prev.some((a) => a.id === cloudStu.id)
        const updated = exists
          ? prev.map((a) => (a.id === cloudStu.id ? { ...a, ...cloudStu } : a))
          : [...prev, cloudStu]
        accountsRef.current = updated
        try {
          window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(updated))
        } catch {
          // ignore
        }
        return updated
      })

      if (cloudRes.assignments) {
        persistAssignments(cloudRes.assignments)
      }

      // Merge cloud progress with local progress so neither device ever loses work
      setProgressById((prev) => {
        const localCur = prev[cloudStu.id]
        const { merged, localHadNewerItems } = mergeStudentProgress(localCur, cloudRes.progress)
        const next = { ...prev, [cloudStu.id]: merged }
        try {
          window.localStorage.setItem(PROGRESS_MAP_KEY, JSON.stringify(next))
        } catch {
          // ignore
        }
        if (localHadNewerItems) {
          void cloudSaveProgress(cloudStu.id, pin, merged)
        }
        return next
      })

      setCloudStatus('synced')
      setLastCloudSyncAt(new Date().toISOString())
    },
    [persistAssignments],
  )

  // Hydrate local cache immediately (0ms), then sync active session from Supabase Cloud
  useEffect(() => {
    let initialActiveStu: StudentAccount | null = null
    try {
      const rawAcc = window.localStorage.getItem(ACCOUNTS_KEY)
      const hydratedAccounts = rawAcc
        ? mergeDefaultAccounts(JSON.parse(rawAcc) as StudentAccount[])
        : DEFAULT_STUDENT_ACCOUNTS
      setAccounts(hydratedAccounts)
      accountsRef.current = hydratedAccounts

      const rawProg = window.localStorage.getItem(PROGRESS_MAP_KEY)
      if (rawProg) {
        const parsed = JSON.parse(rawProg) as Record<string, StudentProgress>
        const normalized: Record<string, StudentProgress> = {}
        for (const [k, v] of Object.entries(parsed)) {
          normalized[k] = normalizeProgress(v)
        }
        setProgressById(normalized)
      }

      const rawAssign = window.localStorage.getItem(ASSIGNMENTS_KEY)
      if (rawAssign) {
        setAssignments(JSON.parse(rawAssign) as HomeworkAssignment[])
      }

      const savedActive = window.localStorage.getItem(ACTIVE_ID_KEY)
      const found = savedActive ? hydratedAccounts.find((a) => a.id === savedActive) ?? null : null
      if (found) {
        setActiveId(found.id)
        initialActiveStu = found
      } else {
        const savedGuest = window.sessionStorage.getItem(GUEST_GRADE_KEY)
        const parsedGrade = savedGuest ? Number(savedGuest) : NaN
        if (parsedGrade >= 1 && parsedGrade <= 12) {
          setGuestGrade(parsedGrade as Grade)
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setReady(true)
    }

    if (initialActiveStu) {
      void syncActiveStudentWithCloud(initialActiveStu.id, initialActiveStu.pin)
    }
  }, [syncActiveStudentWithCloud])

  const isGuest = !activeId && guestGrade !== null

  const activeStudent = useMemo<StudentAccount | null>(() => {
    const found = accounts.find((a) => a.id === activeId)
    if (found) return found
    if (guestGrade !== null) {
      return {
        id: '_guest',
        displayName: `Khách trải nghiệm (Lớp ${guestGrade})`,
        subtitle: `Chế độ xem thử · Lớp ${guestGrade}`,
        grade: guestGrade,
        textbook: 'KNTT',
        pin: '',
        avatar: '🎓',
        accent: 'cyan',
        goalNote: 'Đang trải nghiệm miễn phí kho bài tập, đề bấm giờ và Phòng Lab 3D.',
        role: 'student',
      }
    }
    return null
  }, [accounts, activeId, guestGrade])

  const activeProgress = useMemo<StudentProgress>(() => {
    const key = activeId ?? (guestGrade !== null ? '_guest' : null)
    return key && progressById[key] ? normalizeProgress(progressById[key]) : EMPTY_PROGRESS
  }, [activeId, guestGrade, progressById])

  const enterGuestPreview = useCallback((grade: Grade) => {
    setActiveId(null)
    setGuestGrade(grade)
    setCloudStatus('idle')
    try {
      window.localStorage.removeItem(ACTIVE_ID_KEY)
      window.sessionStorage.setItem(GUEST_GRADE_KEY, String(grade))
    } catch {
      // ignore
    }
  }, [])

  const loginWithPin = useCallback(
    (studentId: string, pin: string) => {
      const cleanId = studentId.trim().toLowerCase()
      const cleanPin = pin.trim()
      const found = accounts.find((a) => a.id.toLowerCase() === cleanId)
      if (!found || !cleanPin || cleanPin !== found.pin) {
        return { ok: false, error: 'Tài khoản hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.' }
      }
      setActiveId(found.id)
      try {
        window.localStorage.setItem(ACTIVE_ID_KEY, found.id)
      } catch {
        // ignore
      }
      void syncActiveStudentWithCloud(found.id, cleanPin)
      return { ok: true }
    },
    [accounts, syncActiveStudentWithCloud],
  )

  // Cloud-first login: supports brand-new accounts created by Teacher on another device!
  const loginWithPinAsync = useCallback(
    async (studentId: string, pin: string) => {
      const cleanId = studentId.trim().toLowerCase()
      const cleanPin = pin.trim()
      if (!cleanId || !cleanPin) {
        return { ok: false, error: 'Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.' }
      }

      // 1. Check Cloud first so newly created accounts or updated PINs work across all devices
      setCloudStatus('syncing')
      const cloudRes = await cloudLogin(cleanId, cleanPin)
      if (cloudRes) {
        if (!cloudRes.ok || !cloudRes.student) {
          setCloudStatus('idle')
          return {
            ok: false,
            error: cloudRes.error ?? 'Tài khoản hoặc mật khẩu không đúng. Vui lòng kiểm tra lại.',
          }
        }
        const stu = cloudRes.student
        const nextAccounts = accountsRef.current.some((a) => a.id === stu.id)
          ? accountsRef.current.map((a) => (a.id === stu.id ? { ...a, ...stu } : a))
          : [...accountsRef.current, stu]
        persistAccounts(nextAccounts)
        if (cloudRes.assignments) persistAssignments(cloudRes.assignments)

        setProgressById((prev) => {
          const { merged, localHadNewerItems } = mergeStudentProgress(prev[stu.id], cloudRes.progress)
          const next = { ...prev, [stu.id]: merged }
          try {
            window.localStorage.setItem(PROGRESS_MAP_KEY, JSON.stringify(next))
          } catch {
            // ignore
          }
          if (localHadNewerItems) {
            void cloudSaveProgress(stu.id, cleanPin, merged)
          }
          return next
        })

        setActiveId(stu.id)
        setGuestGrade(null)
        try {
          window.localStorage.setItem(ACTIVE_ID_KEY, stu.id)
          window.sessionStorage.removeItem(GUEST_GRADE_KEY)
        } catch {
          // ignore
        }
        setCloudStatus('synced')
        setLastCloudSyncAt(new Date().toISOString())
        return { ok: true, student: stu }
      }

      // 2. Offline fallback to local roster if device has no internet
      setCloudStatus('offline')
      const localRes = loginWithPin(cleanId, cleanPin)
      const matched = accountsRef.current.find((a) => a.id.toLowerCase() === cleanId)
      return { ...localRes, student: matched }
    },
    [loginWithPin, persistAccounts, persistAssignments],
  )

  const loginDirect = useCallback(
    (studentId: string) => {
      const found = accounts.find((a) => a.id === studentId)
      if (!found) return false
      setActiveId(found.id)
      try {
        window.localStorage.setItem(ACTIVE_ID_KEY, found.id)
      } catch {
        // ignore
      }
      void syncActiveStudentWithCloud(found.id, found.pin)
      return true
    },
    [accounts, syncActiveStudentWithCloud],
  )

  const logout = useCallback(() => {
    setActiveId(null)
    setGuestGrade(null)
    setCloudStatus('idle')
    try {
      window.localStorage.removeItem(ACTIVE_ID_KEY)
      window.sessionStorage.removeItem(GUEST_GRADE_KEY)
    } catch {
      // ignore
    }
  }, [])

  const toggleLessonCompleted = useCallback(
    (lessonId: string) => {
      const key = activeId || '_guest'
      persistProgress((prev) => {
        const cur = normalizeProgress(prev[key])
        const exists = cur.completedLessonIds.includes(lessonId)
        const nextIds = exists
          ? cur.completedLessonIds.filter((id) => id !== lessonId)
          : [...cur.completedLessonIds, lessonId]
        return {
          ...prev,
          [key]: {
            ...cur,
            completedLessonIds: nextIds,
            lastActiveAt: new Date().toISOString(),
          },
        }
      }, key)
    },
    [activeId, persistProgress],
  )

  const markPracticeSolved = useCallback(
    (practiceId: string) => {
      const key = activeId || '_guest'
      persistProgress((prev) => {
        const cur = normalizeProgress(prev[key])
        const alreadySolved = cur.solvedPracticeIds.includes(practiceId)
        const hadWrong = (cur.wrongPracticeIds ?? []).includes(practiceId)
        if (alreadySolved && !hadWrong) return prev
        return {
          ...prev,
          [key]: {
            ...cur,
            solvedPracticeIds: alreadySolved
              ? cur.solvedPracticeIds
              : [...cur.solvedPracticeIds, practiceId],
            wrongPracticeIds: (cur.wrongPracticeIds ?? []).filter((id) => id !== practiceId),
            lastActiveAt: new Date().toISOString(),
          },
        }
      }, key)
    },
    [activeId, persistProgress],
  )

  const markPracticeWrong = useCallback(
    (practiceId: string) => {
      const key = activeId || '_guest'
      persistProgress((prev) => {
        const cur = normalizeProgress(prev[key])
        if (cur.solvedPracticeIds.includes(practiceId)) return prev
        const curWrong = cur.wrongPracticeIds ?? []
        if (curWrong.includes(practiceId)) return prev
        return {
          ...prev,
          [key]: {
            ...cur,
            wrongPracticeIds: [practiceId, ...curWrong],
            lastActiveAt: new Date().toISOString(),
          },
        }
      }, key)
    },
    [activeId, persistProgress],
  )

  const recordExamAttempt = useCallback(
    (attempt: Omit<ExamAttemptSummary, 'id' | 'submittedAt'>) => {
      const key = activeId || '_guest'
      const entry: ExamAttemptSummary = {
        ...attempt,
        id: `att-${Date.now()}`,
        submittedAt: new Date().toISOString(),
      }
      persistProgress((prev) => {
        const cur = normalizeProgress(prev[key])
        return {
          ...prev,
          [key]: {
            ...cur,
            examHistory: [entry, ...cur.examHistory].slice(0, 30),
            lastActiveAt: entry.submittedAt,
          },
        }
      }, key)
    },
    [activeId, persistProgress],
  )

  const resolveAdminPin = useCallback(
    (explicitPin?: string) => {
      if (explicitPin?.trim()) return explicitPin.trim()
      if (activeStudent?.id === 'thayhip' && activeStudent.pin) return activeStudent.pin
      const adminAcc = accountsRef.current.find((a) => a.id === 'thayhip')
      return adminAcc?.pin || TEACHER_ADMIN_PIN
    },
    [activeStudent],
  )

  const refreshTeacherCloud = useCallback(
    async (adminPin?: string) => {
      setCloudStatus('syncing')
      const pin = resolveAdminPin(adminPin)
      const res = await cloudTeacherOverview('thayhip', pin)
      if (!res || !res.ok) {
        setCloudStatus(res ? 'idle' : 'offline')
        return false
      }
      if (res.accounts && res.accounts.length > 0) {
        persistAccounts(mergeDefaultAccounts(res.accounts))
      }
      if (res.progressById) {
        setProgressById((prev) => {
          const next = { ...prev }
          for (const [stuId, cloudProg] of Object.entries(res.progressById!)) {
            next[stuId] = mergeStudentProgress(prev[stuId], cloudProg).merged
          }
          try {
            window.localStorage.setItem(PROGRESS_MAP_KEY, JSON.stringify(next))
          } catch {
            // ignore
          }
          return next
        })
      }
      if (res.assignments) {
        persistAssignments(res.assignments)
      }
      setCloudStatus('synced')
      setLastCloudSyncAt(new Date().toISOString())
      return true
    },
    [persistAccounts, persistAssignments, resolveAdminPin],
  )

  const addStudentAccount = useCallback(
    (input: {
      displayName: string
      subtitle: string
      grade: Grade
      textbook: TextbookSeries
      pin: string
      avatar: string
      goalNote: string
    }) => {
      let id = slugifyId(input.displayName, input.grade)
      let suffix = 2
      while (accounts.some((a) => a.id === id)) {
        id = `${slugifyId(input.displayName, input.grade)}_${suffix++}`
      }
      const accents: StudentAccount['accent'][] = [
        'blue',
        'rose',
        'emerald',
        'amber',
        'violet',
        'cyan',
      ]
      const created: StudentAccount = {
        id,
        displayName: input.displayName.trim(),
        subtitle: input.subtitle.trim() || `Học trò · Lớp ${input.grade}`,
        grade: input.grade,
        textbook: input.textbook,
        pin: input.pin.trim() || '1234',
        avatar: input.avatar || '🎓',
        accent: accents[accounts.length % accents.length],
        goalNote: input.goalNote.trim() || `Ôn tập toàn diện Lớp ${input.grade}`,
        role: 'student',
        createdAt: new Date().toISOString(),
      }
      persistAccounts([...accounts, created])
      void cloudTeacherUpsertStudent('thayhip', resolveAdminPin(), created).then((ok) => {
        if (ok) {
          setCloudStatus('synced')
          setLastCloudSyncAt(new Date().toISOString())
        }
      })
      return created
    },
    [accounts, persistAccounts, resolveAdminPin],
  )

  const updateStudentAccount = useCallback(
    (id: string, patch: Partial<Omit<StudentAccount, 'id'>>) => {
      const nextList = accounts.map((a) => (a.id === id ? { ...a, ...patch } : a))
      persistAccounts(nextList)
      const updated = nextList.find((a) => a.id === id)
      if (updated) {
        void cloudTeacherUpsertStudent('thayhip', resolveAdminPin(), updated).then((ok) => {
          if (ok) {
            setCloudStatus('synced')
            setLastCloudSyncAt(new Date().toISOString())
          }
        })
      }
    },
    [accounts, persistAccounts, resolveAdminPin],
  )

  const deleteStudentAccount = useCallback(
    (id: string) => {
      if (id === 'thayhip') return
      persistAccounts(accounts.filter((a) => a.id !== id))
      void cloudTeacherDeleteStudent('thayhip', resolveAdminPin(), id)
      if (activeId === id) {
        setActiveId(null)
        try {
          window.localStorage.removeItem(ACTIVE_ID_KEY)
        } catch {
          // ignore
        }
      }
    },
    [accounts, activeId, persistAccounts, resolveAdminPin],
  )

  const createHomework = useCallback(
    async (input: {
      targetStudentId: string | null
      targetGrade: Grade | null
      title: string
      note: string
      targetLink: string
      targetCount: number
      dueLabel: string
      adminPin?: string
    }) => {
      const pin = resolveAdminPin(input.adminPin)
      const newId = await cloudTeacherCreateAssignment('thayhip', pin, input)
      const entry: HomeworkAssignment = {
        id: newId || `local-hw-${Date.now()}`,
        targetStudentId: input.targetStudentId,
        targetGrade: input.targetGrade,
        title: input.title.trim(),
        note: input.note.trim(),
        targetLink: input.targetLink.trim() || '/practice',
        targetCount: input.targetCount,
        dueLabel: input.dueLabel.trim() || 'Tuần này',
        createdAt: new Date().toISOString(),
      }
      persistAssignments([entry, ...assignments])
      if (newId) {
        setCloudStatus('synced')
        setLastCloudSyncAt(new Date().toISOString())
      }
      return Boolean(newId)
    },
    [assignments, persistAssignments, resolveAdminPin],
  )

  const deleteHomework = useCallback(
    async (assignmentId: string, adminPin?: string) => {
      persistAssignments(assignments.filter((a) => a.id !== assignmentId))
      const ok = await cloudTeacherDeleteAssignment('thayhip', resolveAdminPin(adminPin), assignmentId)
      return ok
    },
    [assignments, persistAssignments, resolveAdminPin],
  )

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      { accounts, progressById, assignments, exportedAt: new Date().toISOString() },
      null,
      2,
    )
  }, [accounts, assignments, progressById])

  const importBackupJson = useCallback(
    (raw: string) => {
      try {
        const parsed = JSON.parse(raw) as {
          accounts?: StudentAccount[]
          progressById?: Record<string, StudentProgress>
          assignments?: HomeworkAssignment[]
        }
        if (Array.isArray(parsed.accounts)) {
          persistAccounts(mergeDefaultAccounts(parsed.accounts))
        }
        if (parsed.progressById && typeof parsed.progressById === 'object') {
          persistProgress((prev) => ({ ...prev, ...parsed.progressById }))
        }
        if (Array.isArray(parsed.assignments)) {
          persistAssignments(parsed.assignments)
        }
        return { ok: true }
      } catch {
        return { ok: false, error: 'JSON không hợp lệ — vui lòng kiểm tra lại.' }
      }
    },
    [persistAccounts, persistAssignments, persistProgress],
  )

  return (
    <StudentContext.Provider
      value={{
        accounts,
        activeStudent,
        isGuest,
        activeProgress,
        progressById,
        assignments,
        cloudStatus,
        lastCloudSyncAt,
        ready,
        loginWithPin,
        loginWithPinAsync,
        loginDirect,
        enterGuestPreview,
        logout,
        toggleLessonCompleted,
        markPracticeSolved,
        markPracticeWrong,
        recordExamAttempt,
        addStudentAccount,
        updateStudentAccount,
        deleteStudentAccount,
        refreshTeacherCloud,
        createHomework,
        deleteHomework,
        exportBackupJson,
        importBackupJson,
      }}
    >
      {children}
    </StudentContext.Provider>
  )
}

export function useStudent() {
  const ctx = useContext(StudentContext)
  if (!ctx) {
    throw new Error('useStudent must be used inside StudentProvider')
  }
  return ctx
}
