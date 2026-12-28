import type { Grade, KhtnSubDiscipline, SubjectCode } from '@/types/domain'
import type { CurriculumChapter, CurriculumLesson } from '@/types/curriculum'
import { GRADE_6_CURRICULUM } from './grade-6'
import { GRADE_7_CURRICULUM } from './grade-7'
import { GRADE_8_CURRICULUM } from './grade-8'
import { GRADE_9_CURRICULUM } from './grade-9'
import { GRADE_10_CURRICULUM } from './grade-10'
import { GRADE_11_CURRICULUM } from './grade-11'
import { GRADE_12_CURRICULUM } from './grade-12'

export const CURRICULUM_BY_GRADE: Record<Grade, CurriculumChapter[]> = {
  6: GRADE_6_CURRICULUM,
  7: GRADE_7_CURRICULUM,
  8: GRADE_8_CURRICULUM,
  9: GRADE_9_CURRICULUM,
  10: GRADE_10_CURRICULUM,
  11: GRADE_11_CURRICULUM,
  12: GRADE_12_CURRICULUM,
}

export const ALL_CHAPTERS: CurriculumChapter[] = Object.values(CURRICULUM_BY_GRADE).flat()

export function getChaptersFor(
  grade: Grade,
  subjectCode?: SubjectCode | 'ALL',
  subDiscipline?: KhtnSubDiscipline | 'ALL',
): CurriculumChapter[] {
  return CURRICULUM_BY_GRADE[grade].filter((ch) => {
    if (subjectCode && subjectCode !== 'ALL' && ch.subjectCode !== subjectCode) {
      return false
    }
    if (
      subjectCode === 'KHTN' &&
      subDiscipline &&
      subDiscipline !== 'ALL' &&
      ch.subDiscipline !== subDiscipline
    ) {
      return false
    }
    return true
  })
}

export function findLessonById(lessonId: string): {
  chapter: CurriculumChapter
  lesson: CurriculumLesson
} | null {
  for (const ch of ALL_CHAPTERS) {
    const found = ch.lessons.find((l) => l.id === lessonId)
    if (found) return { chapter: ch, lesson: found }
  }
  return null
}

export function getCurriculumStats() {
  let chapters = 0
  let lessons = 0
  let problemTypes = 0
  let practiceItems = 0
  for (const ch of ALL_CHAPTERS) {
    chapters += 1
    for (const l of ch.lessons) {
      lessons += 1
      problemTypes += l.problemTypes.length
      for (const pt of l.problemTypes) {
        practiceItems += pt.practiceItems.length
      }
    }
  }
  return { grades: 7, chapters, lessons, problemTypes, practiceItems }
}
