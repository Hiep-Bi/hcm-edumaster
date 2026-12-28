import type { CognitiveLevel } from '@/types/domain'
import type {
  CompetencyBreakdown,
  ExamDefinition,
  ExamQuestion,
  StudentAnswer,
  TrueFalseKey,
} from '@/types/exam'
import {
  gradeShortAnswer,
  gradeTrueFalseStatements,
} from '@/lib/exam-presets'

export interface GradedQuestionResult {
  questionId: string
  questionOrder: number
  sectionLabel: string
  questionType: ExamQuestion['questionType']
  earned: number
  maxScore: number
  isCorrect: boolean
  isPendingAi: boolean
  tfCorrectCount?: number
  topicTag: string
  cognitiveLevel: CognitiveLevel
  relatedLessonId?: string
}

export interface AutoGradeReport {
  examId: string
  autoScore: number
  autoMaxScore: number
  essayMaxScore: number
  scaledVactScore?: number
  results: GradedQuestionResult[]
  competencyBreakdown: CompetencyBreakdown
}

const TF_KEYS: TrueFalseKey[] = ['a', 'b', 'c', 'd']

/**
 * Exact Auto-Grader supporting:
 * - MCQ (standard + V-ACT IRT weighted)
 * - TRUE_FALSE (THPT 2027 progressive 0.1 / 0.25 / 0.5 / 1.0 or linear)
 * - SHORT_ANSWER (comma/dot normalized + rounding tolerance)
 * - ESSAY (flagged for Gemini AI Rubric grading in Writing Lab)
 */
export function gradeExamSubmission(
  exam: ExamDefinition,
  answers: Record<string, StudentAnswer>,
): AutoGradeReport {
  let autoScore = 0
  let autoMaxScore = 0
  let essayMaxScore = 0

  // V-ACT IRT accumulators
  let irtWeightedEarned = 0
  let irtWeightedMax = 0

  const cogMap: Record<CognitiveLevel, { earned: number; max: number }> = {
    BIET: { earned: 0, max: 0 },
    HIEU: { earned: 0, max: 0 },
    VAN_DUNG: { earned: 0, max: 0 },
  }

  const topicMap = new Map<
    string,
    { earned: number; max: number; relatedLessonId?: string }
  >()

  const results: GradedQuestionResult[] = exam.questions.map((q) => {
    const ans = answers[q.id]
    let earned = 0
    let isCorrect = false
    let isPendingAi = false
    let tfCorrectCount: number | undefined

    if (q.questionType === 'MCQ') {
      autoMaxScore += q.maxScore
      const picked = ans?.questionType === 'MCQ' ? ans.selectedKey : null
      isCorrect = picked !== null && picked === q.correctAnswer.key

      if (q.scoringRule.mode === 'VACT_IRT') {
        // Difficulty b in [-2, +2] -> harder questions carry higher IRT weight
        const weight = Math.max(0.6, 1 + 0.35 * q.scoringRule.irtDifficulty)
        irtWeightedMax += weight
        if (isCorrect) {
          irtWeightedEarned += weight
          earned = q.maxScore
        }
      } else if (isCorrect) {
        earned = q.maxScore
      }
    } else if (q.questionType === 'TRUE_FALSE') {
      autoMaxScore += q.maxScore
      const tfMap = ans?.questionType === 'TRUE_FALSE' ? ans.tfMap : {}
      let count = 0
      for (const k of TF_KEYS) {
        if (tfMap[k] !== undefined && tfMap[k] === q.correctAnswer[k]) {
          count += 1
        }
      }
      tfCorrectCount = count
      if (
        q.scoringRule.mode === 'PROGRESSIVE_TF' ||
        q.scoringRule.mode === 'LINEAR_TF'
      ) {
        earned = gradeTrueFalseStatements(count as 0 | 1 | 2 | 3 | 4, q.scoringRule)
      }
      isCorrect = count === 4
    } else if (q.questionType === 'SHORT_ANSWER') {
      autoMaxScore += q.maxScore
      const raw = ans?.questionType === 'SHORT_ANSWER' ? ans.rawText : ''
      isCorrect = gradeShortAnswer(
        raw,
        q.correctAnswer.accepted,
        q.correctAnswer.numericValue,
        q.correctAnswer.tolerance ?? 0.01,
      )
      if (isCorrect) earned = q.maxScore
    } else if (q.questionType === 'ESSAY') {
      essayMaxScore += q.maxScore
      isPendingAi = true
    }

    if (!isPendingAi) {
      autoScore += earned
      cogMap[q.cognitiveLevel].earned += earned
      cogMap[q.cognitiveLevel].max += q.maxScore

      const prevTopic = topicMap.get(q.topicTag) ?? {
        earned: 0,
        max: 0,
        relatedLessonId: q.relatedLessonId,
      }
      prevTopic.earned += earned
      prevTopic.max += q.maxScore
      topicMap.set(q.topicTag, prevTopic)
    }

    return {
      questionId: q.id,
      questionOrder: q.questionOrder,
      sectionLabel: q.sectionLabel,
      questionType: q.questionType,
      earned: Number(earned.toFixed(2)),
      maxScore: q.maxScore,
      isCorrect,
      isPendingAi,
      tfCorrectCount,
      topicTag: q.topicTag,
      cognitiveLevel: q.cognitiveLevel,
      relatedLessonId: q.relatedLessonId,
    }
  })

  const byCognitiveLevel = {
    BIET: {
      earned: Number(cogMap.BIET.earned.toFixed(2)),
      max: Number(cogMap.BIET.max.toFixed(2)),
      percent: cogMap.BIET.max > 0 ? Math.round((cogMap.BIET.earned / cogMap.BIET.max) * 100) : 0,
    },
    HIEU: {
      earned: Number(cogMap.HIEU.earned.toFixed(2)),
      max: Number(cogMap.HIEU.max.toFixed(2)),
      percent: cogMap.HIEU.max > 0 ? Math.round((cogMap.HIEU.earned / cogMap.HIEU.max) * 100) : 0,
    },
    VAN_DUNG: {
      earned: Number(cogMap.VAN_DUNG.earned.toFixed(2)),
      max: Number(cogMap.VAN_DUNG.max.toFixed(2)),
      percent:
        cogMap.VAN_DUNG.max > 0
          ? Math.round((cogMap.VAN_DUNG.earned / cogMap.VAN_DUNG.max) * 100)
          : 0,
    },
  }

  const weakTopics = Array.from(topicMap.entries())
    .map(([topicTag, v]) => ({
      topicTag,
      earned: Number(v.earned.toFixed(2)),
      max: Number(v.max.toFixed(2)),
      recommendedLessonId: v.relatedLessonId,
    }))
    .filter((t) => t.max > 0 && t.earned / t.max < 0.75)
    .sort((a, b) => a.earned / a.max - b.earned / b.max)

  let scaledVactScore: number | undefined
  if (exam.preset === 'VACT_HCM' && irtWeightedMax > 0) {
    // IRT-inspired smooth scale [180..1200] rewarding harder questions solved
    const ratio = irtWeightedEarned / irtWeightedMax
    scaledVactScore = Math.round(180 + ratio * 1020)
  }

  return {
    examId: exam.id,
    autoScore: Number(autoScore.toFixed(2)),
    autoMaxScore: Number(autoMaxScore.toFixed(2)),
    essayMaxScore: Number(essayMaxScore.toFixed(2)),
    scaledVactScore,
    results,
    competencyBreakdown: {
      byCognitiveLevel,
      weakTopics,
    },
  }
}
