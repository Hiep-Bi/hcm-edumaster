import type { ExamPreset } from '@/types/domain'
import type { ExamSectionSpec, ScoringRule } from '@/types/exam'

export interface ExamPresetBlueprint {
  preset: ExamPreset
  shortTitle: string
  fullTitle: string
  badge: string
  audience: string
  durationSummary: string
  scaleSummary: string
  accent: 'blue' | 'rose' | 'emerald' | 'amber'
  highlights: string[]
  variants: Array<{
    variantName: string
    durationMinutes: number
    totalScore: number
    sections: ExamSectionSpec[]
  }>
}

/** Luật chấm lũy tiến Phần II Đúng/Sai chuẩn THPT 2027 & CV 7991 */
export const THPT_PROGRESSIVE_TF_POINTS: Record<0 | 1 | 2 | 3 | 4, number> = {
  0: 0,
  1: 0.1,
  2: 0.25,
  3: 0.5,
  4: 1.0,
}

export function gradeTrueFalseStatements(
  correctCount: 0 | 1 | 2 | 3 | 4,
  rule: Extract<ScoringRule, { mode: 'PROGRESSIVE_TF' | 'LINEAR_TF' }>,
): number {
  if (rule.mode === 'PROGRESSIVE_TF') {
    return rule.pointsByCorrectCount[correctCount] ?? 0
  }
  return Number((correctCount * rule.pointsPerStatement).toFixed(2))
}

export function normalizeShortAnswer(input: string): string {
  return input.trim().replace(/\s+/g, '').replace(',', '.')
}

export function gradeShortAnswer(
  rawInput: string,
  accepted: string[],
  numericValue?: number,
  tolerance = 0.01,
): boolean {
  const normalized = normalizeShortAnswer(rawInput)
  if (!normalized) return false
  if (accepted.some((a) => normalizeShortAnswer(a).toLowerCase() === normalized.toLowerCase())) {
    return true
  }
  if (numericValue !== undefined) {
    const parsed = Number(normalized)
    if (!Number.isNaN(parsed) && Math.abs(parsed - numericValue) <= tolerance) {
      return true
    }
  }
  return false
}

export const EXAM_PRESET_BLUEPRINTS: Record<ExamPreset, ExamPresetBlueprint> = {
  PERIODIC_7991: {
    preset: 'PERIODIC_7991',
    shortTitle: 'Kiểm tra định kỳ 7991',
    fullTitle: 'Kiểm tra Giữa kỳ & Cuối kỳ chuẩn Công văn 7991',
    badge: 'Lớp 6 – 12 · 4 Phần chuẩn Bộ GD',
    audience: 'Học sinh THCS & THPT ôn kiểm tra giữa kỳ, cuối kỳ trên lớp',
    durationSummary: '45 – 90 phút',
    scaleSummary: 'Thang 10 điểm (3 + 2 + 2 + 3)',
    accent: 'blue',
    highlights: [
      'Chuẩn 4 dạng câu hỏi mới của Công văn 7991/BGDĐT',
      'Phân tích lỗ hổng theo 3 mức: Biết · Hiểu · Vận dụng',
      'Tích hợp môn KHTN phân tách Vật lí – Hóa học – Sinh học',
    ],
    variants: [
      {
        variantName: 'Chuẩn Công văn 7991 (Toán / KHTN / Lý / Hóa / Sinh)',
        durationMinutes: 60,
        totalScore: 10,
        sections: [
          {
            sectionIndex: 1,
            title: 'Phần I · Trắc nghiệm 4 chọn 1',
            questionType: 'MCQ',
            questionCount: 12,
            pointsPerQuestion: 0.25,
            totalPoints: 3.0,
            scoringNote: '0.25đ / câu đúng',
          },
          {
            sectionIndex: 2,
            title: 'Phần II · Trắc nghiệm Đúng / Sai (4 ý)',
            questionType: 'TRUE_FALSE',
            questionCount: 2,
            pointsPerQuestion: 1.0,
            totalPoints: 2.0,
            scoringNote: 'Chấm lũy tiến 0.1 – 0.25 – 0.5 – 1.0đ / câu',
          },
          {
            sectionIndex: 3,
            title: 'Phần III · Trả lời ngắn',
            questionType: 'SHORT_ANSWER',
            questionCount: 4,
            pointsPerQuestion: 0.5,
            totalPoints: 2.0,
            scoringNote: 'Điền số chính xác, hỗ trợ dấu trừ & phẩy/chấm',
          },
          {
            sectionIndex: 4,
            title: 'Phần IV · Tự luận trình bày',
            questionType: 'ESSAY',
            questionCount: 3,
            totalPoints: 3.0,
            scoringNote: 'Chấm từng bước & ảnh viết tay bằng Gemini AI',
          },
        ],
      },
    ],
  },

  HCM_GRADE_10_2027: {
    preset: 'HCM_GRADE_10_2027',
    shortTitle: 'Tuyển sinh 10 TP.HCM 2027',
    fullTitle: 'Cấu trúc Tuyển sinh lớp 10 TP.HCM (Công bố 28/12/2026)',
    badge: 'Lớp 9 · Chuẩn Sở GD-ĐT TP.HCM',
    audience: 'Sĩ tử 2k12 thi vào lớp 10 Công lập & Chuyên tại TP.HCM',
    durationSummary: '120 phút / môn',
    scaleSummary: 'Thang 10 điểm · 100% Tự luận thực chiến',
    accent: 'rose',
    highlights: [
      'Toán: Đủ 7 bài tự luận đặc trưng TP.HCM (4.5đ Toán thực tế + 3đ Hình học phẳng)',
      'Ngữ văn: Ngữ liệu ngoài SGK ≤ 1300 chữ, NLXH vấn đề cần giải quyết (4đ)',
      'AI đọc ảnh viết tay bắt lỗi mất điểm trình bày (ĐKXĐ, đơn vị, kết luận)',
    ],
    variants: [
      {
        variantName: 'Toán Tuyển sinh 10 TP.HCM 2027 (7 bài · 120 phút)',
        durationMinutes: 120,
        totalScore: 10,
        sections: [
          { sectionIndex: 1, title: 'Bài 1 · Hàm số Parabol y = ax²', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.5, scoringNote: 'Vẽ đồ thị + tìm điểm thỏa điều kiện' },
          { sectionIndex: 2, title: 'Bài 2 · Phương trình bậc 2 & Hệ thức Viète', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'Không giải PT, tính biểu thức đối xứng' },
          { sectionIndex: 3, title: 'Bài 3 · Toán thực tế Xác suất – Thống kê', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'Tần số, bảng số liệu, xác suất biến cố' },
          { sectionIndex: 4, title: 'Bài 4 · Biểu thức thực tế theo ẩn x', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.5, scoringNote: 'Lập công thức giá cước, Metro, điện nước...' },
          { sectionIndex: 5, title: 'Bài 5 · Hình học thực tế (Không gian / Lượng giác)', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'Thể tích trụ/nón/cầu, góc nâng – hạ' },
          { sectionIndex: 6, title: 'Bài 6 · PT / BPT / Hệ PT thực tế', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'Gọi ẩn, ĐKXĐ, lập PT và kết luận đơn vị' },
          { sectionIndex: 7, title: 'Bài 7 · Hình học phẳng (3 câu a, b, c)', questionType: 'ESSAY', questionCount: 1, totalPoints: 3.0, scoringNote: 'Tứ giác nội tiếp + hệ thức + chứng minh nâng cao' },
        ],
      },
      {
        variantName: 'Ngữ văn Tuyển sinh 10 TP.HCM 2027 (Ngữ liệu ngoài SGK ≤ 1300 chữ)',
        durationMinutes: 120,
        totalScore: 10,
        sections: [
          { sectionIndex: 1, title: 'Phần 1 · Đọc hiểu VBVH (có 1 câu Tiếng Việt) + Đoạn văn 200 chữ', questionType: 'ESSAY', questionCount: 2, totalPoints: 5.0, scoringNote: 'Đọc hiểu 3.0đ + Đoạn văn NLVH 200 chữ 2.0đ' },
          { sectionIndex: 2, title: 'Phần 2 · Đọc hiểu VBNL/TT + Bài văn NLXH vấn đề cần giải quyết', questionType: 'ESSAY', questionCount: 2, totalPoints: 5.0, scoringNote: 'Đọc hiểu 1.0đ + Bài văn NLXH 4.0đ (P-A-S-R)' },
        ],
      },
    ],
  },

  THPT_2027: {
    preset: 'THPT_2027',
    shortTitle: 'Tốt nghiệp THPT 2027',
    fullTitle: 'Kỳ thi Tốt nghiệp THPT Chương trình GDPT 2018 (2027)',
    badge: 'Lớp 10 – 12 · Lũy tiến Phần II',
    audience: 'Học sinh THPT luyện thi Tốt nghiệp THPT & Xét tuyển Đại học',
    durationSummary: '50 – 120 phút',
    scaleSummary: 'Thang 10 điểm · Auto-Grader chuẩn Bộ GD',
    accent: 'emerald',
    highlights: [
      'Toán (90p): 12 MCQ (0.25đ) + 4 Đúng/Sai lũy tiến + 6 Trả lời ngắn (0.5đ)',
      'Lý / Hóa / Sinh (50p): 18 MCQ (0.25đ) + 4 Đúng/Sai lũy tiến + 6 Trả lời ngắn (0.25đ)',
      'Ngữ văn (120p): Đọc hiểu 4đ + Viết 6đ (Đoạn 200 chữ + Bài 600 chữ)',
    ],
    variants: [
      {
        variantName: 'Toán THPT 2027 (90 phút)',
        durationMinutes: 90,
        totalScore: 10,
        sections: [
          { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1', questionType: 'MCQ', questionCount: 12, pointsPerQuestion: 0.25, totalPoints: 3.0, scoringNote: '0.25đ / câu' },
          { sectionIndex: 2, title: 'Phần II · Trắc nghiệm Đúng / Sai', questionType: 'TRUE_FALSE', questionCount: 4, pointsPerQuestion: 1.0, totalPoints: 4.0, scoringNote: '1 ý=0.1 · 2 ý=0.25 · 3 ý=0.5 · 4 ý=1.0' },
          { sectionIndex: 3, title: 'Phần III · Trả lời ngắn', questionType: 'SHORT_ANSWER', questionCount: 6, pointsPerQuestion: 0.5, totalPoints: 3.0, scoringNote: '0.5đ / câu · chuẩn làm tròn 1–2 chữ số' },
        ],
      },
      {
        variantName: 'Vật lí / Hóa học / Sinh học THPT 2027 (50 phút)',
        durationMinutes: 50,
        totalScore: 10,
        sections: [
          { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1', questionType: 'MCQ', questionCount: 18, pointsPerQuestion: 0.25, totalPoints: 4.5, scoringNote: '0.25đ / câu' },
          { sectionIndex: 2, title: 'Phần II · Trắc nghiệm Đúng / Sai', questionType: 'TRUE_FALSE', questionCount: 4, pointsPerQuestion: 1.0, totalPoints: 4.0, scoringNote: '1 ý=0.1 · 2 ý=0.25 · 3 ý=0.5 · 4 ý=1.0' },
          { sectionIndex: 3, title: 'Phần III · Trả lời ngắn', questionType: 'SHORT_ANSWER', questionCount: 6, pointsPerQuestion: 0.25, totalPoints: 1.5, scoringNote: '0.25đ / câu · xử lý dung sai chuẩn' },
        ],
      },
    ],
  },

  VACT_HCM: {
    preset: 'VACT_HCM',
    shortTitle: 'ĐGNL ĐHQG-HCM (V-ACT)',
    fullTitle: 'Kỳ thi Đánh giá năng lực Đại học Quốc gia TP.HCM (V-ACT)',
    badge: '120 Câu · 150 Phút · Thang 1200 (IRT)',
    audience: 'Học sinh Lớp 11–12 xét tuyển Bách Khoa, KHTN, Kinh tế – Luật, Y Dược...',
    durationSummary: '150 phút',
    scaleSummary: 'Thang 1200 điểm · Mô phỏng chấm IRT theo độ khó',
    accent: 'amber',
    highlights: [
      'Phần 1 Ngôn ngữ (60 câu): 30 Tiếng Việt + 30 Tiếng Anh',
      'Phần 2 Toán học (30 câu): Tư duy định lượng & ứng dụng thực tiễn',
      'Phần 3 Tư duy khoa học (30 câu): 12 Logic–Số liệu + 18 Suy luận khoa học',
    ],
    variants: [
      {
        variantName: 'Đề chuẩn V-ACT ĐHQG-HCM (120 câu · 150 phút · 1200 điểm)',
        durationMinutes: 150,
        totalScore: 1200,
        sections: [
          { sectionIndex: 1, title: 'Phần 1 · Sử dụng ngôn ngữ (Tiếng Việt + Tiếng Anh)', questionType: 'MCQ', questionCount: 60, totalPoints: 600, scoringNote: 'Trọng số IRT theo độ khó từng câu' },
          { sectionIndex: 2, title: 'Phần 2 · Toán học', questionType: 'MCQ', questionCount: 30, totalPoints: 300, scoringNote: 'Đánh giá tư duy logic & mô hình hóa' },
          { sectionIndex: 3, title: 'Phần 3 · Tư duy khoa học (12 Logic–Số liệu + 18 Suy luận KH)', questionType: 'MCQ', questionCount: 30, totalPoints: 300, scoringNote: 'Đọc bảng/biểu đồ & suy luận tình huống' },
        ],
      },
    ],
  },
}
