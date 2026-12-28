import type {
  Grade,
  IupacTerm,
  KhtnSubDiscipline,
  SubjectCode,
} from './domain'

export interface ProblemTypeExample {
  id: string
  typeName: string // VD: 'Dạng 1: Tìm x thỏa điều kiện chia hết / ƯCLN–BCNN'
  methodSteps: string[] // Các bước giải ngắn gọn dễ nhớ
  examplePromptMd: string // Đề bài ví dụ mẫu (hỗ trợ KaTeX)
  exampleSolutionMd: string // Lời giải chi tiết từng bước chuẩn barem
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
  subjectCode: SubjectCode
  subDiscipline?: KhtnSubDiscipline
  chapterNumber: number
  titleKntt: string
  titleCtst: string
  ctstRef: string
  lessons: CurriculumLesson[]
}
