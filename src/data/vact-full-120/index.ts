import type { ExamDefinition } from '@/types/exam'
import { VACT_FULL_120_META, type VactFull120Meta } from './meta'
import { buildVactPart1Language } from './part1-language'
import { buildVactPart2Math } from './part2-math'
import { buildVactPart3ScienceLogic } from './part3-science-logic'

export { VACT_FULL_120_META, type VactFull120Meta }

let cachedFullVactExams: ExamDefinition[] | null = null

export function buildAllVactFull120Exams(): ExamDefinition[] {
  if (cachedFullVactExams) return cachedFullVactExams

  cachedFullVactExams = VACT_FULL_120_META.map((meta) => {
    const part1 = buildVactPart1Language(meta.examIdx, meta.id)
    const part2 = buildVactPart2Math(meta.examIdx, meta.id)
    const part3 = buildVactPart3ScienceLogic(meta.examIdx, meta.id)

    return {
      id: meta.id,
      slug: meta.slug,
      title: meta.title,
      preset: 'VACT_HCM',
      grade: 12,
      subjectCode: 'VACT_COMBINED',
      schoolYear: '2026-2027',
      durationMinutes: 150,
      totalScore: 1200,
      hcmContextTags: meta.tags,
      isOfficialSample: true,
      sections: [
        {
          sectionIndex: 1,
          title: 'Phần 1 · Sử dụng Ngôn ngữ (Câu 1–60: 30 Tiếng Việt + 30 Tiếng Anh)',
          questionType: 'MCQ',
          questionCount: 60,
          pointsPerQuestion: 10,
          totalPoints: 600,
          scoringNote: '600 điểm · Chấm chuẩn hóa IRT theo độ khó',
        },
        {
          sectionIndex: 2,
          title: 'Phần 2 · Toán học (Câu 61–90: 24 câu đơn + 2 chùm Toán thực tế)',
          questionType: 'MCQ',
          questionCount: 30,
          pointsPerQuestion: 10,
          totalPoints: 300,
          scoringNote: '300 điểm · Chấm chuẩn hóa IRT theo độ khó',
        },
        {
          sectionIndex: 3,
          title:
            'Phần 3 · Tư duy Khoa học (Câu 91–120: 12 Logic–Số liệu + 18 Suy luận Lý·Hóa·Sinh·Sử·Địa·KTPL)',
          questionType: 'MCQ',
          questionCount: 30,
          pointsPerQuestion: 10,
          totalPoints: 300,
          scoringNote: '300 điểm · Ngữ liệu thực nghiệm & Tư liệu đầy đủ',
        },
      ],
      questions: [...part1, ...part2, ...part3],
    }
  })

  return cachedFullVactExams
}
