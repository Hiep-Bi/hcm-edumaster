export type Grade = 6 | 7 | 8 | 9 | 10 | 11 | 12

export type EducationLevel = 'THCS' | 'THPT'

/** Bộ SGK: mặc định chuẩn thống nhất KNTT, hỗ trợ toggle mapping sang CTST TP.HCM */
export type TextbookSeries = 'KNTT' | 'CTST'

/** Phân môn gắn tag cho KHTN (THCS lớp 6-9) */
export type KhtnSubDiscipline = 'VAT_LI' | 'HOA_HOC' | 'SINH_HOC'

export type SubjectCode =
  | 'TOAN_THCS'
  | 'NGU_VAN_THCS'
  | 'TIENG_ANH_THCS'
  | 'KHTN'
  | 'TOAN_THPT'
  | 'NGU_VAN_THPT'
  | 'TIENG_ANH_THPT'
  | 'VAT_LI_THPT'
  | 'HOA_HOC_THPT'
  | 'SINH_HOC_THPT'

export type CognitiveLevel = 'BIET' | 'HIEU' | 'VAN_DUNG'

export type ExamPreset =
  | 'PERIODIC_7991'
  | 'HCM_GRADE_10_2027'
  | 'THPT_2027'
  | 'VACT_HCM'

export interface SubjectDefinition {
  id: string
  code: SubjectCode
  name: string
  shortName: string
  level: EducationLevel
  grades: Grade[]
  hasSubDisciplines: boolean
  subDisciplines?: KhtnSubDiscipline[]
  accentColor: string
  tagline: string
  sampleChapters: ChapterMappingPreview[]
}

export interface ChapterMappingPreview {
  chapterNumber: number
  titleKntt: string
  titleCtst: string
  ctstRef: string
  subDiscipline?: KhtnSubDiscipline
  examWeightNote: string
  featuredTrick: string
}

export interface IupacTerm {
  formula: string
  iupacName: string
  phonetic: string
  viName: string
}

export interface LessonTrick {
  id: string
  lessonId: string
  subjectCode: SubjectCode
  grade: Grade
  title: string
  techniqueTag: string
  targetPresets: ExamPreset[]
  standardMethodMd: string
  standardTimeSec: number
  proTrickMd: string
  proTimeSec: number
  commonTraps: Array<{
    trap: string
    howToAvoid: string
  }>
  workedExampleMd?: string
}

export function getEducationLevel(grade: Grade): EducationLevel {
  return grade <= 9 ? 'THCS' : 'THPT'
}

export const KHTN_SUB_LABELS: Record<KhtnSubDiscipline, string> = {
  VAT_LI: 'Vật lí',
  HOA_HOC: 'Hóa học',
  SINH_HOC: 'Sinh học',
}
