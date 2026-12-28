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
  return input
    .trim()
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, '')
    .replace(',', '.')
}

export function normalizeEnglishAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[“”"]/g, "'")
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')
}

export function gradeShortAnswer(
  rawInput: string,
  accepted: string[],
  numericValue?: number,
  tolerance = 0.01,
): boolean {
  const normalized = normalizeShortAnswer(rawInput)
  if (!normalized) return false
  const enNorm = normalizeEnglishAnswer(rawInput)
  if (
    accepted.some(
      (a) =>
        normalizeShortAnswer(a).toLowerCase() === normalized.toLowerCase() ||
        normalizeEnglishAnswer(a) === enNorm,
    )
  ) {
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

/** Lịch thi chính thức Tuyển sinh lớp 10 TP.HCM 2027–2028 (CV 14084/SGDĐT-QLCL ngày 28/12/2026) */
export const HCM_TS10_2027_SCHEDULE = [
  { date: '31/5/2027', session: 'Sáng (9h30)', subject: 'Sinh hoạt Quy chế thi & kiểm tra thông tin cá nhân', duration: '—', start: '9h30' },
  { date: '01/6/2027', session: 'Sáng', subject: 'Ngữ văn', duration: '120 phút', start: '8h00 (phát đề 7h55)' },
  { date: '01/6/2027', session: 'Chiều', subject: 'Ngoại ngữ (Tiếng Anh · Môn thứ 3)', duration: '90 phút', start: '14h00 (phát đề 13h55)' },
  { date: '02/6/2027', session: 'Sáng', subject: 'Toán', duration: '120 phút', start: '8h00 (phát đề 7h55)' },
  { date: '02/6/2027', session: 'Chiều', subject: 'Môn chuyên (THPT Chuyên)', duration: '150 phút', start: '14h00 (phát đề 13h55)' },
] as const

/** Tỉ lệ năng lực & cấp độ tư duy chính thức theo Phụ lục CV 14084/SGDĐT-QLCL */
export const HCM_TS10_2027_COGNITIVE_RATIOS = {
  TOAN: { nb: '30%', th: '40%', vd: '30%', countLabel: '7 bài (14 ý)', duration: '120 phút' },
  NGU_VAN: { nb: '20%', th: '40%', vd: '40%', countLabel: '7 câu (Đọc 40% · Viết 60%)', duration: '120 phút' },
  TIENG_ANH: { nb: '20% (8 câu)', th: '40% (16 câu)', vd: '40% (16 câu)', countLabel: '40 câu (4 phần)', duration: '90 phút' },
} as const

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
    fullTitle: 'Kỳ thi Tuyển sinh lớp 10 TP.HCM 2027–2028 (CV 14084/SGDĐT-QLCL · 28/12/2026)',
    badge: 'Lớp 9 · CV 14084 Sở GD-ĐT TP.HCM',
    audience: 'Sĩ tử 2k12 thi vào lớp 10 Công lập & Chuyên TP.HCM (01–02/6/2027)',
    durationSummary: 'Văn 120p · Anh 90p · Toán 120p',
    scaleSummary: '3 môn bắt buộc (Thang 10đ/môn)',
    accent: 'rose',
    highlights: [
      'Toán (120p · 30% NB – 40% TH – 30% VD): Đủ 7 bài (Parabol, Viète, XSTK, Biểu thức x, Hình thực tế, PT/Hệ PT, Hình phẳng 3 câu)',
      'Ngữ văn (120p · 20% NB – 40% TH – 40% VD): Ngữ liệu ngoài SGK ≤ 1.300 chữ (Đọc 4đ + Đoạn 200 chữ 2đ + NLXH 4đ)',
      'Tiếng Anh — Môn thứ 3 (90p · 40 câu · 20% NB – 40% TH – 40% VD): Ngữ âm (1đ), Từ vựng–Ngữ pháp–Giao tiếp (3đ), Đọc hiểu (3đ), Viết Word Form–Từ điển–Viết câu (3đ)',
    ],
    variants: [
      {
        variantName: 'Toán Tuyển sinh 10 TP.HCM 2027 (7 bài · 120 phút)',
        durationMinutes: 120,
        totalScore: 10,
        sections: [
          { sectionIndex: 1, title: 'Bài 1 · Hàm số Parabol y = ax²', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.5, scoringNote: 'a) Vẽ (P) [NB 10%] · b) Tìm điểm thỏa ĐK [TH 5%]' },
          { sectionIndex: 2, title: 'Bài 2 · Phương trình bậc 2 & Hệ thức Viète', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'a) Điều kiện có nghiệm [TH 5%] · b) Biểu thức Viète [VD 5%]' },
          { sectionIndex: 3, title: 'Bài 3 · Toán thực tế Xác suất – Thống kê', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'a) [NB 5%] · b) [TH 5%]' },
          { sectionIndex: 4, title: 'Bài 4 · Biểu thức thực tế theo ẩn x', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.5, scoringNote: 'a) Lập biểu thức A(x) [TH 5%] · b) Tìm x [TH 10%]' },
          { sectionIndex: 5, title: 'Bài 5 · Hình học thực tế (Phẳng & Khối)', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'Quạt tròn, viên phân, vành khăn, Trụ–Nón–Cầu [NB 5% + VD 5%]' },
          { sectionIndex: 6, title: 'Bài 6 · PT / BPT / Hệ PT bậc nhất hai ẩn thực tế', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: 'Mô hình hóa Toán học [VD 10%]' },
          { sectionIndex: 7, title: 'Bài 7 · Hình học phẳng (3 câu a, b, c)', questionType: 'ESSAY', questionCount: 1, totalPoints: 3.0, scoringNote: 'a) 4 điểm/song song/vuông góc [NB 10%] · b) Hệ thức/thẳng hàng [TH 10%] · c) Tính độ dài/diện tích/góc [VD 10%]' },
        ],
      },
      {
        variantName: 'Ngữ văn Tuyển sinh 10 TP.HCM 2027 (120 phút · ≤ 1.300 chữ)',
        durationMinutes: 120,
        totalScore: 10,
        sections: [
          { sectionIndex: 1, title: 'Phần 1 · Câu 1: Đọc hiểu VBVH (có 01 câu Tiếng Việt)', questionType: 'ESSAY', questionCount: 4, totalPoints: 3.0, scoringNote: '4 câu: 1 NB (5%) · 2 TH (15%) · 1 VD (10%) — 6 mảng Tiếng Việt trọng tâm' },
          { sectionIndex: 2, title: 'Phần 1 · Câu 2: Viết đoạn văn (~200 chữ)', questionType: 'ESSAY', questionCount: 1, totalPoints: 2.0, scoringNote: 'Cảm nghĩ về bài/đoạn thơ HOẶC phân tích chủ đề & nghệ thuật' },
          { sectionIndex: 3, title: 'Phần 2 · Câu 1: Đọc hiểu VBNL hoặc Văn bản thông tin', questionType: 'ESSAY', questionCount: 1, totalPoints: 1.0, scoringNote: '1 câu Thông hiểu (10%)' },
          { sectionIndex: 4, title: 'Phần 2 · Câu 2: Bài văn Nghị luận xã hội', questionType: 'ESSAY', questionCount: 1, totalPoints: 4.0, scoringNote: 'Vấn đề đời sống (đồng tình/phản đối) HOẶC vấn đề cần giải quyết (P-A-S-R)' },
        ],
      },
      {
        variantName: 'Tiếng Anh Tuyển sinh 10 TP.HCM 2027 — Môn thứ 3 (40 câu · 90 phút)',
        durationMinutes: 90,
        totalScore: 10,
        sections: [
          { sectionIndex: 1, title: 'Phần 1 · Ngữ âm (Câu 1 → 4)', questionType: 'MCQ', questionCount: 4, pointsPerQuestion: 0.25, totalPoints: 1.0, scoringNote: 'Phát âm & Trọng âm · 2 NB (Câu 1,3) + 2 TH (Câu 2,4)' },
          { sectionIndex: 2, title: 'Phần 2 · Từ vựng, Ngữ pháp, Giao tiếp (Câu 5 → 16)', questionType: 'MCQ', questionCount: 12, pointsPerQuestion: 0.25, totalPoints: 3.0, scoringNote: '2 NB (6,7) · 6 TH (5,8–12) · 4 VD (13–16)' },
          { sectionIndex: 3, title: 'Phần 4 · Đọc hiểu (Câu 17 → 28)', questionType: 'MCQ', questionCount: 12, pointsPerQuestion: 0.25, totalPoints: 3.0, scoringNote: 'Điền từ 80–100 chữ (17–22) + Đọc hiểu 180–200 chữ (23–28)' },
          { sectionIndex: 4, title: 'Phần 3 · Viết (Câu 29 → 40)', questionType: 'SHORT_ANSWER', questionCount: 12, pointsPerQuestion: 0.25, totalPoints: 3.0, scoringNote: 'Word Form (29–34) + Cụm từ Từ điển (35–36) + Viết lại câu (37–40)' },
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
