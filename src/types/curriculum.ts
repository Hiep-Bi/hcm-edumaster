import type {
  Grade,
  IupacTerm,
  KhtnSubDiscipline,
  SubjectCode,
} from './domain'

export type DifficultyTier = 'THONG_HIEU' | 'VAN_DUNG' | 'NANG_CAO'

export const DIFFICULTY_LABELS: Record<DifficultyTier, string> = {
  THONG_HIEU: 'Thông hiểu',
  VAN_DUNG: 'Vận dụng',
  NANG_CAO: 'Nâng cao',
}

export interface PracticeProblem {
  id: string
  level: DifficultyTier
  promptMd: string
  hintMd: string
  expectedAnswer?: string // Đáp số ngắn để học sinh tự kiểm tra nhanh (tùy chọn)
  solutionMd: string
}

export interface ProblemTypeExample {
  id: string
  typeName: string
  level: DifficultyTier
  methodSteps: string[]
  examplePromptMd: string
  exampleSolutionMd: string
  practiceItems: PracticeProblem[]
}

export interface CurriculumLesson {
  id: string
  lessonNumber: number
  titleKntt: string
  titleCtst: string
  estimatedMinutes: number
  summaryBullets: string[]
  formulas: Array<{ label: string; latex: string; note: string }>
  iupacTerms?: IupacTerm[]
  problemTypes: ProblemTypeExample[]
  trick: {
    tag: string
    title: string
    standardTime: string
    proTime: string
    standardMd: string
    proMd: string
    traps: string[]
  }
  quickChecks: Array<{
    id: string
    questionMd: string
    options: string[]
    correctIdx: number
    explainMd: string
  }>
}

export interface CurriculumChapter {
  id: string
  grade: Grade
  semester?: 1 | 2
  subjectCode: SubjectCode
  subDiscipline?: KhtnSubDiscipline
  chapterNumber: number
  titleKntt: string
  titleCtst: string
  ctstRef: string
  lessons: CurriculumLesson[]
}
