import type { Grade, KhtnSubDiscipline, SubjectCode } from '@/types/domain'
import type { CurriculumChapter, CurriculumLesson } from '@/types/curriculum'

export interface CurriculumStats {
  grades: number
  chapters: number
  lessons: number
  problemTypes: number
  practiceItems: number
}

// Verified exact totals across all 7 official MOET GDPT 2018 SGK grades (g6 -> g12, incl. Tiếng Anh)
export const CURRICULUM_STATS: CurriculumStats = {
  grades: 7,
  chapters: 244,
  lessons: 490,
  problemTypes: 1072,
  practiceItems: 2144,
}

const LEGACY_LESSON_TO_GRADE: Record<string, Grade> = {
  'les-toan9-parabol-viete': 9,
  'les-toan9-hinhhoc-thucte': 9,
  'les-van-nlxh-pasr': 9,
  'les-anh9-ts10-nguphap': 9,
  'les-anh9-ts10-dochieu': 9,
  'les-anh9-ts10-viet': 9,
  'les-toan12-gheptrục': 12,
  'les-toan12-bayes': 12,
  'les-ly12-khilituong': 12,
  'les-hoa-iupac-ir': 12,
  'les-sinh12-phahe': 12,
}

const gradeCache = new Map<Grade, CurriculumChapter[]>()

export function resolveGradeForLessonId(lessonId: string): Grade | null {
  if (LEGACY_LESSON_TO_GRADE[lessonId]) {
    return LEGACY_LESSON_TO_GRADE[lessonId]
  }
  const m = lessonId.match(/^g(\d+)-/)
  if (m) {
    const g = Number(m[1])
    if (g >= 6 && g <= 12) return g as Grade
  }
  return null
}

/**
 * Lazy-loads a single grade's complete SGK curriculum chunk on demand
 * so mobile and desktop initial load stays lightweight.
 */
export async function loadGradeCurriculum(grade: Grade): Promise<CurriculumChapter[]> {
  const cached = gradeCache.get(grade)
  if (cached) return cached

  let chapters: CurriculumChapter[]
  switch (grade) {
    case 6: {
      const mod = await import('./g6')
      chapters = mod.GRADE_6_CURRICULUM
      break
    }
    case 7: {
      const mod = await import('./g7')
      chapters = mod.GRADE_7_CURRICULUM
      break
    }
    case 8: {
      const mod = await import('./g8')
      chapters = mod.GRADE_8_CURRICULUM
      break
    }
    case 9: {
      const mod = await import('./g9')
      chapters = mod.GRADE_9_CURRICULUM
      break
    }
    case 10: {
      const mod = await import('./g10')
      chapters = mod.GRADE_10_CURRICULUM
      break
    }
    case 11: {
      const mod = await import('./g11')
      chapters = mod.GRADE_11_CURRICULUM
      break
    }
    case 12: {
      const mod = await import('./g12')
      chapters = mod.GRADE_12_CURRICULUM
      break
    }
  }

  gradeCache.set(grade, chapters)
  return chapters
}

export function filterChapters(
  chapters: CurriculumChapter[],
  options: {
    subjectCode?: SubjectCode | 'ALL'
    subDiscipline?: KhtnSubDiscipline | 'ALL'
    semester?: 1 | 2 | 'ALL'
    query?: string
  },
): CurriculumChapter[] {
  const q = (options.query || '').trim().toLowerCase()
  return chapters.filter((ch) => {
    if (
      options.subjectCode &&
      options.subjectCode !== 'ALL' &&
      ch.subjectCode !== options.subjectCode
    ) {
      return false
    }
    if (
      options.subjectCode === 'KHTN' &&
      options.subDiscipline &&
      options.subDiscipline !== 'ALL' &&
      ch.subDiscipline !== options.subDiscipline
    ) {
      return false
    }
    if (options.semester && options.semester !== 'ALL' && ch.semester !== options.semester) {
      return false
    }
    if (!q) return true
    if (
      ch.titleKntt.toLowerCase().includes(q) ||
      ch.titleCtst.toLowerCase().includes(q) ||
      ch.ctstRef.toLowerCase().includes(q)
    ) {
      return true
    }
    return ch.lessons.some(
      (l) =>
        l.titleKntt.toLowerCase().includes(q) ||
        l.titleCtst.toLowerCase().includes(q) ||
        l.problemTypes.some((pt) => pt.typeName.toLowerCase().includes(q)),
    )
  })
}

export function findLessonInChapters(
  chapters: CurriculumChapter[],
  lessonId: string,
): { chapter: CurriculumChapter; lesson: CurriculumLesson } | null {
  for (const ch of chapters) {
    const found = ch.lessons.find((l) => l.id === lessonId)
    if (found) return { chapter: ch, lesson: found }
  }
  return null
}

export function getCurriculumStats(): CurriculumStats {
  return CURRICULUM_STATS
}
