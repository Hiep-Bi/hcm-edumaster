import type {
  CognitiveLevel,
  ExamPreset,
  Grade,
  KhtnSubDiscipline,
  SubjectCode,
} from './domain'

export type QuestionType = 'MCQ' | 'TRUE_FALSE' | 'SHORT_ANSWER' | 'ESSAY'

export type McqOptionKey = 'A' | 'B' | 'C' | 'D'
export type TrueFalseKey = 'a' | 'b' | 'c' | 'd'

/** Quy tắc chấm điểm cho từng câu hỏi */
export type ScoringRule =
  | {
      mode: 'ALL_OR_NOTHING'
      points: number
    }
  | {
      /** Chấm lũy tiến chuẩn THPT 2027 & CV 7991: 1 ý=0.1, 2 ý=0.25, 3 ý=0.5, 4 ý=1.0 */
      mode: 'PROGRESSIVE_TF'
      pointsByCorrectCount: Record<0 | 1 | 2 | 3 | 4, number>
    }
  | {
      /** Chấm tuyến tính cho từng ý Đúng/Sai nếu đề định kỳ chọn thang 0.25/ý */
      mode: 'LINEAR_TF'
      pointsPerStatement: number
    }
  | {
      /** Trả lời ngắn hỗ trợ dung sai làm tròn & chuẩn hóa dấu phẩy/chấm */
      mode: 'SHORT_ANSWER_TOLERANCE'
      points: number
      tolerance: number
    }
  | {
      /** Tự luận chấm theo Rubric Sở GD-ĐT TP.HCM qua Gemini AI */
      mode: 'RUBRIC_AI'
      maxPoints: number
    }
  | {
      /** Mô phỏng chấm chuẩn hóa IRT cho ĐGNL ĐHQG-HCM V-ACT (thang 1200) */
      mode: 'VACT_IRT'
      baseWeight: number
      irtDifficulty: number // b ∈ [-3, 3]
      irtDiscrimination?: number // a ∈ [0.5, 2.5]
    }

export interface QuestionMediaConfig {
  type: 'svg' | 'chart' | 'table' | 'image'
  caption?: string
  svgMarkup?: string
  imageUrl?: string
  chartConfig?: Record<string, unknown>
  tableData?: {
    headers: string[]
    rows: string[][]
  }
}

export interface RubricCriterion {
  id: string
  label: string
  maxScore: number
  description: string
}

interface BaseQuestion {
  id: string
  examId: string
  sectionIndex: number
  sectionLabel: string
  questionOrder: number
  questionType: QuestionType
  subDiscipline?: KhtnSubDiscipline
  cognitiveLevel: CognitiveLevel
  topicTag: string
  relatedLessonId?: string
  stimulusMd?: string
  promptMd: string
  mediaConfig?: QuestionMediaConfig
  maxScore: number
  scoringRule: ScoringRule
  solutionMd: string
  quickTipMd?: string
}

export interface McqQuestion extends BaseQuestion {
  questionType: 'MCQ'
  options: Array<{
    key: McqOptionKey
    textMd: string
  }>
  correctAnswer: {
    key: McqOptionKey
  }
  irtDifficulty?: number
}

export interface TrueFalseQuestion extends BaseQuestion {
  questionType: 'TRUE_FALSE'
  options: Array<{
    key: TrueFalseKey
    textMd: string
  }>
  correctAnswer: Record<TrueFalseKey, boolean>
}

export interface ShortAnswerQuestion extends BaseQuestion {
  questionType: 'SHORT_ANSWER'
  correctAnswer: {
    accepted: string[]
    numericValue?: number
    tolerance?: number
    unit?: string
  }
}

export interface EssayQuestion extends BaseQuestion {
  questionType: 'ESSAY'
  essayKind: 'LITERATURE_PARAGRAPH' | 'LITERATURE_ESSAY' | 'STEM_STEP_BY_STEP'
  correctAnswer: {
    sampleAnswerMd: string
    minWords?: number
    maxWords?: number
    allowHandwrittenImage: boolean
  }
  rubric: RubricCriterion[]
}

export type ExamQuestion =
  | McqQuestion
  | TrueFalseQuestion
  | ShortAnswerQuestion
  | EssayQuestion

export interface ExamSectionSpec {
  sectionIndex: number
  title: string
  questionType: QuestionType
  questionCount: number
  pointsPerQuestion?: number
  totalPoints: number
  scoringNote: string
}

export interface ExamDefinition {
  id: string
  slug: string
  title: string
  preset: ExamPreset
  grade: Grade | null
  subjectCode: SubjectCode | 'VACT_COMBINED'
  schoolYear: string
  durationMinutes: number
  totalScore: number // 10 hoặc 1200 (V-ACT)
  sections: ExamSectionSpec[]
  hcmContextTags: string[]
  isOfficialSample: boolean
  questions: ExamQuestion[]
}

/** Câu trả lời của học sinh lưu trong JSONB `submissions.answers` */
export type StudentAnswer =
  | {
      questionType: 'MCQ'
      selectedKey: McqOptionKey | null
      flagged?: boolean
    }
  | {
      questionType: 'TRUE_FALSE'
      tfMap: Partial<Record<TrueFalseKey, boolean>>
      flagged?: boolean
    }
  | {
      questionType: 'SHORT_ANSWER'
      rawText: string
      flagged?: boolean
    }
  | {
      questionType: 'ESSAY'
      essayText: string
      wordCount: number
      handwrittenImageUrls: string[]
      flagged?: boolean
    }

export interface CompetencyBreakdown {
  byCognitiveLevel: Record<
    CognitiveLevel,
    { earned: number; max: number; percent: number }
  >
  weakTopics: Array<{
    topicTag: string
    earned: number
    max: number
    recommendedLessonId?: string
  }>
}

export interface ExamSubmission {
  id: string
  userId: string
  examId: string
  status: 'IN_PROGRESS' | 'SUBMITTED' | 'AI_GRADED'
  startedAt: string
  submittedAt?: string
  durationSpentSec: number
  tabSwitchCount: number
  antiCheatEnabled: boolean
  answers: Record<string, StudentAnswer>
  autoScore: number
  essayScore: number
  totalScore: number
  scaledVactScore?: number
  competencyBreakdown: CompetencyBreakdown
}

/** Structured JSON Output từ Gemini API cho Writing Lab & Chấm Tự Luận */
export interface AiRubricFeedbackPayload {
  mode: 'LITERATURE_RUBRIC' | 'STEM_ESSAY_TEXT' | 'STEM_ESSAY_IMAGE'
  totalScore: number
  maxScore: number
  rubricScores: Array<{
    criterion: string
    score: number
    maxScore: number
    comment: string
  }>
  /** Highlight trực tiếp câu yếu trong bài Văn (lặp từ, sáo rỗng, lạc đề) */
  inlineAnnotations: Array<{
    quote: string
    issueType: 'LAP_TU' | 'SAO_RONG' | 'LAC_DE' | 'DIEN_DAT' | 'CHINH_TA'
    suggestion: string
  }>
  /** Chỉ ra chính xác dòng mất điểm trình bày trong bài Toán/Lý/Hóa */
  missingSteps: Array<{
    step: string
    deductedPoints: number
    reason: string
  }>
  upgradedSampleMd: string
  tutorSummaryMd: string
}
