import type { Grade, SubjectCode } from '@/types/domain'
import type { ExamDefinition, ExamQuestion, McqOptionKey, TrueFalseKey } from '@/types/exam'
const TF_RULE = {
  mode: 'PROGRESSIVE_TF' as const,
  pointsByCorrectCount: { 0: 0, 1: 0.1, 2: 0.25, 3: 0.5, 4: 1.0 } as Record<0 | 1 | 2 | 3 | 4, number>,
}

type ExamPeriodTag = 'Kiểm tra Chương' | 'Giữa kì 1' | 'Cuối HK1' | 'Giữa kì 2' | 'Cuối HK2'

interface QMcq {
  topic: string
  prompt: string
  opts: [string, string, string, string]
  sol: string
}

interface QTf {
  topic: string
  prompt: string
  stmts: [string, string, string, string]
  ans: [boolean, boolean, boolean, boolean]
  sol: string
}

interface QShort {
  topic: string
  prompt: string
  accepted: string[]
  num: number
  unit?: string
  sol: string
}

function buildPeriodicExam(cfg: {
  id: string
  slug: string
  title: string
  grade: Grade
  subjectCode: SubjectCode
  period: ExamPeriodTag
  duration: number
  extraTags?: string[]
  mcqs: QMcq[]
  tfs?: QTf[]
  shorts: QShort[]
}): ExamDefinition {
  const keys: McqOptionKey[] = ['A', 'B', 'C', 'D']
  const tfKeys: TrueFalseKey[] = ['a', 'b', 'c', 'd']
  const questions: ExamQuestion[] = []
  let order = 1

  const tfs = cfg.tfs ?? []
  const mcqPts = tfs.length > 0 ? 0.5 : 0.75
  const shortPts = tfs.length > 0 ? 1.0 : 1.0

  cfg.mcqs.forEach((m, i) => {
    const shift = (i * 3 + cfg.grade + cfg.id.length) % 4
    const rotated = m.opts.map((_, idx) => m.opts[(idx - shift + 4) % 4])
    questions.push({
      id: `${cfg.id}-m-${i + 1}`,
      examId: cfg.id,
      sectionIndex: 1,
      sectionLabel: 'Phần I · Trắc nghiệm 4 chọn 1',
      questionOrder: order++,
      questionType: 'MCQ',
      cognitiveLevel: i < 4 ? 'BIET' : 'HIEU',
      topicTag: m.topic,
      promptMd: m.prompt,
      options: keys.map((k, idx) => ({ key: k, textMd: rotated[idx] })),
      correctAnswer: { key: keys[shift] },
      maxScore: mcqPts,
      scoringRule: { mode: 'ALL_OR_NOTHING', points: mcqPts },
      solutionMd: m.sol,
    })
  })

  tfs.forEach((t, i) => {
    questions.push({
      id: `${cfg.id}-tf-${i + 1}`,
      examId: cfg.id,
      sectionIndex: 2,
      sectionLabel: 'Phần II · Đúng / Sai lũy tiến (CV 7991)',
      questionOrder: order++,
      questionType: 'TRUE_FALSE',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: t.topic,
      promptMd: t.prompt,
      options: tfKeys.map((k, idx) => ({ key: k, textMd: t.stmts[idx] })),
      correctAnswer: { a: t.ans[0], b: t.ans[1], c: t.ans[2], d: t.ans[3] },
      maxScore: 1.0,
      scoringRule: TF_RULE,
      solutionMd: t.sol,
    })
  })

  cfg.shorts.forEach((s, i) => {
    questions.push({
      id: `${cfg.id}-s-${i + 1}`,
      examId: cfg.id,
      sectionIndex: tfs.length > 0 ? 3 : 2,
      sectionLabel: tfs.length > 0 ? 'Phần III · Trả lời ngắn' : 'Phần II · Tự luận trả lời ngắn',
      questionOrder: order++,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: i === cfg.shorts.length - 1 ? 'VAN_DUNG' : 'HIEU',
      topicTag: s.topic,
      promptMd: s.prompt,
      correctAnswer: {
        accepted: s.accepted,
        numericValue: s.num,
        tolerance: 0.02,
        unit: s.unit,
      },
      maxScore: shortPts,
      scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: shortPts, tolerance: 0.02 },
      solutionMd: s.sol,
    })
  })

  const sections = [
    {
      sectionIndex: 1,
      title: `Phần I · Trắc nghiệm (${cfg.mcqs.length} câu)`,
      questionType: 'MCQ' as const,
      questionCount: cfg.mcqs.length,
      pointsPerQuestion: mcqPts,
      totalPoints: +(cfg.mcqs.length * mcqPts).toFixed(2),
      scoringNote: `${mcqPts}đ / câu`,
    },
    ...(tfs.length > 0
      ? [
          {
            sectionIndex: 2,
            title: `Phần II · Đúng / Sai 4 ý (${tfs.length} câu)`,
            questionType: 'TRUE_FALSE' as const,
            questionCount: tfs.length,
            pointsPerQuestion: 1.0,
            totalPoints: tfs.length,
            scoringNote: 'Lũy tiến chuẩn CV 7991',
          },
        ]
      : []),
    {
      sectionIndex: tfs.length > 0 ? 3 : 2,
      title: `${tfs.length > 0 ? 'Phần III' : 'Phần II'} · Trả lời ngắn (${cfg.shorts.length} câu)`,
      questionType: 'SHORT_ANSWER' as const,
      questionCount: cfg.shorts.length,
      pointsPerQuestion: shortPts,
      totalPoints: +(cfg.shorts.length * shortPts).toFixed(2),
      scoringNote: `${shortPts}đ / câu`,
    },
  ]

  return {
    id: cfg.id,
    slug: cfg.slug,
    title: cfg.title,
    preset: 'PERIODIC_7991',
    grade: cfg.grade,
    subjectCode: cfg.subjectCode,
    schoolYear: '2026-2027',
    durationMinutes: cfg.duration,
    totalScore: 10,
    hcmContextTags: [cfg.period, cfg.grade <= 5 ? 'Thông tư 27' : 'Chuẩn CV 7991', ...(cfg.extraTags ?? [])],
    isOfficialSample: true,
    sections,
    questions,
  }
}

// =========================================================================
// 1. TIỂU HỌC (LỚP 1–5): 4 ĐỀ / KHỐI (GK1 · CK1 · GK2 · CK2) = 20 ĐỀ
// =========================================================================
function buildPrimaryPeriodicExams(): ExamDefinition[] {
  const exams: ExamDefinition[] = []
  const periods: Array<{ key: string; tag: ExamPeriodTag; label: string; isViet?: boolean }> = [
    { key: 'gk1', tag: 'Giữa kì 1', label: 'Giữa Học Kì 1 · Toán' },
    { key: 'ck1', tag: 'Cuối HK1', label: 'Cuối Học Kì 1 · Toán' },
    { key: 'gk2', tag: 'Giữa kì 2', label: 'Giữa Học Kì 2 · Tiếng Việt', isViet: true },
    { key: 'ck2', tag: 'Cuối HK2', label: 'Cuối Học Kì 2 · Toán' },
  ]

  for (const grade of [1, 2, 3, 4, 5] as Grade[]) {
    periods.forEach((p, pIdx) => {
      if (p.isViet) {
        exams.push(
          buildPeriodicExam({
            id: `exam-l${grade}-${p.key}-tv`,
            slug: `tieng-viet-lop-${grade}-${p.key}`,
            title: `Đề Kiểm Tra ${p.label} Lớp ${grade} (Chuẩn Thông tư 27)`,
            grade,
            subjectCode: 'TIENG_VIET',
            period: p.tag,
            duration: 40,
            extraTags: ['Tiếng Việt', 'KNTT / CTST'],
            mcqs: [
              { topic: 'Chính tả', prompt: 'Dòng nào dưới đây viết **đúng chính tả** hoàn toàn?', opts: ['chia sẻ, sáng suốt, dòng sông', 'chia xẻ, sáng xuốt, dòng xông', 'chia sẻ, xáng suốt, giòng sông', 'chia xẻ, sáng suốt, giòng xông'], sol: 'Viết đúng: chia sẻ (s), sáng suốt (s), dòng sông (d–s).' },
              { topic: 'Từ loại', prompt: 'Từ nào dưới đây là **động từ** chỉ hoạt động?', opts: ['học bài', 'quyển vở', 'xinh đẹp', 'bàn ghế'], sol: '“học bài” chỉ hoạt động → Động từ.' },
              { topic: 'Từ loại', prompt: 'Từ nào dưới đây là **tính từ** chỉ đặc điểm?', opts: ['chăm chỉ', 'chạy nhảy', 'cô giáo', 'cái bảng'], sol: '“chăm chỉ” chỉ tính chất/phẩm chất → Tính từ.' },
              { topic: 'Từ đồng nghĩa', prompt: 'Từ nào **đồng nghĩa** với từ *“dũng cảm”*?', opts: ['gan dạ', 'nhút nhát', 'hiền lành', 'vui vẻ'], sol: 'dũng cảm = gan dạ, can đảm.' },
              { topic: 'Từ trái nghĩa', prompt: 'Cặp từ nào sau đây là **từ trái nghĩa**?', opts: ['siêng năng – lười biếng', 'siêng năng – chăm chỉ', 'tươi đẹp – xinh đẹp', 'nhanh nhẹn – hoạt bát'], sol: 'siêng năng đối lập nghĩa hoàn toàn với lười biếng.' },
              { topic: 'Biện pháp tu từ', prompt: 'Câu *“Ông mặt trời thức dậy mỉm cười chào các bạn nhỏ.”* sử dụng biện pháp nghệ thuật gì?', opts: ['Nhân hóa', 'So sánh', 'Điệp ngữ', 'Liệt kê'], sol: 'Gọi mặt trời là “Ông” và tả hành động “thức dậy, mỉm cười” → Nhân hóa.' },
              { topic: 'Cấu tạo câu', prompt: 'Trong câu *“Đàn chim én đang bay lượn trên bầu trời.”*, bộ phận **chủ ngữ** là:', opts: ['Đàn chim én', 'đang bay lượn', 'trên bầu trời', 'bay lượn trên bầu trời'], sol: 'Chủ ngữ trả lời cho câu hỏi “Con gì đang bay lượn?” → Đàn chim én.' },
              { topic: 'Kiểu câu', prompt: 'Câu *“Mẹ em là bác sĩ tại bệnh viện Nhi Đồng TP.HCM.”* thuộc kiểu câu nào?', opts: ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Câu cảm thán'], sol: 'Vị ngữ có từ “là” giới thiệu nghề nghiệp → Ai là gì?' },
            ],
            shorts: [
              { topic: 'Đếm số từ loại', prompt: 'Trong câu *“Hoa cúc vàng, hoa hồng đỏ và hoa sen hồng đều rất đẹp.”* có bao nhiêu **tính từ chỉ màu sắc**?', accepted: ['3'], num: 3, sol: 'Có 3 tính từ chỉ màu sắc: vàng, đỏ, hồng.' },
              { topic: 'Đếm số tiếng', prompt: 'Câu tục ngữ *“Có công mài sắt, có ngày nên kim.”* có tất cả bao nhiêu tiếng?', accepted: ['8'], num: 8, sol: 'Đếm từng tiếng: Có(1) công(2) mài(3) sắt(4) có(5) ngày(6) nên(7) kim(8).' },
              { topic: 'Từ đồng nghĩa', prompt: 'Trong dãy từ: *chăm chỉ, cần cù, siêng năng, lười biếng*, có bao nhiêu từ **đồng nghĩa với chăm chỉ** (kể cả từ chăm chỉ)?', accepted: ['3'], num: 3, sol: 'Gồm 3 từ: chăm chỉ, cần cù, siêng năng.' },
              { topic: 'Đếm câu', prompt: 'Đoạn văn: *“Sáng nay trời rất đẹp. Em đến trường sớm. Cô giáo khen em ngoan.”* gồm mấy câu?', accepted: ['3'], num: 3, sol: 'Đoạn văn có 3 dấu chấm kết thúc → 3 câu.' },
            ],
          }),
        )
        return
      }

      // Math periodic exams scaled accurately to each Primary Grade 1..5!
      const base = grade * 10 + pIdx * 3
      const a1 = grade === 1 ? 6 + pIdx : grade === 2 ? 28 + pIdx * 5 : grade === 3 ? 125 + pIdx * 20 : grade === 4 ? 1250 + pIdx * 150 : 12.5 + pIdx * 2
      const b1 = grade === 1 ? 3 + pIdx : grade === 2 ? 17 + pIdx * 4 : grade === 3 ? 65 + pIdx * 15 : grade === 4 ? 750 + pIdx * 100 : 7.5 + pIdx
      const sum1 = +(a1 + b1).toFixed(1)
      const mulA = grade === 1 ? 4 + pIdx : grade === 2 ? 4 + pIdx : grade === 3 ? 14 + pIdx * 3 : grade === 4 ? 25 + pIdx * 5 : 4.5 + pIdx * 0.5
      const mulB = grade === 1 ? 2 : grade === 2 ? 5 : grade === 3 ? 6 : grade === 4 ? 12 : 4
      const prod1 = +(mulA * mulB).toFixed(1)
      const rectL = 6 + grade * 2 + pIdx
      const rectW = 4 + grade + pIdx
      const perim = 2 * (rectL + rectW)
      const area = rectL * rectW

      exams.push(
        buildPeriodicExam({
          id: `exam-l${grade}-${p.key}-toan`,
          slug: `toan-lop-${grade}-${p.key}`,
          title: `Đề Kiểm Tra ${p.label} Lớp ${grade} (Chuẩn Thông tư 27)`,
          grade,
          subjectCode: 'TOAN_TH',
          period: p.tag,
          duration: 40,
          extraTags: ['Toán Tiểu học', 'KNTT / CTST'],
          mcqs: [
            { topic: 'Số học', prompt: `Tính kết quả phép cộng: $${a1} + ${b1} = \\text{?}$`, opts: [`$${sum1}$`, `$${+(sum1 + 2).toFixed(1)}$`, `$${+(sum1 - 1).toFixed(1)}$`, `$${+(sum1 + 10).toFixed(1)}$`], sol: `$${a1} + ${b1} = ${sum1}$.` },
            { topic: 'Phép tính', prompt: `Giá trị của phép tính $${mulA} \\times ${mulB}$ bằng:`, opts: [`$${prod1}$`, `$${+(prod1 + mulB).toFixed(1)}$`, `$${+(prod1 - mulB).toFixed(1)}$`, `$${+(prod1 + 10).toFixed(1)}$`], sol: `$${mulA} \\times ${mulB} = ${prod1}$.` },
            { topic: 'Hình học', prompt: `Chu vi hình chữ nhật có chiều dài $${rectL}\\text{ cm}$ và chiều rộng $${rectW}\\text{ cm}$ là:`, opts: [`$${perim}\\text{ cm}$`, `$${rectL + rectW}\\text{ cm}$`, `$${area}\\text{ cm}$`, `$${perim + 4}\\text{ cm}$`], sol: `$P = (${rectL} + ${rectW}) \\times 2 = ${perim}\\text{ cm}$.` },
            { topic: 'Diện tích', prompt: `Diện tích hình chữ nhật kích thước $${rectL}\\text{ cm} \\times ${rectW}\\text{ cm}$ là:`, opts: [`$${area}\\text{ cm}^2$`, `$${perim}\\text{ cm}^2$`, `$${area + 10}\\text{ cm}^2$`, `$${area - 4}\\text{ cm}^2$`], sol: `$S = ${rectL} \\times ${rectW} = ${area}\\text{ cm}^2$.` },
            { topic: 'Đổi đơn vị', prompt: grade <= 2 ? `$${grade + 2}\\text{ dm}$ bằng bao nhiêu $\\text{cm}$?` : `$${grade}\\text{ giờ } 30\\text{ phút}$ bằng bao nhiêu phút?`, opts: grade <= 2 ? [`$${(grade + 2) * 10}\\text{ cm}$`, `$${grade + 2}\\text{ cm}$`, `$${(grade + 2) * 100}\\text{ cm}$`, `$${(grade + 3) * 10}\\text{ cm}$`] : [`$${grade * 60 + 30}\\text{ phút}$`, `$${grade * 60}\\text{ phút}$`, `$${grade * 100 + 30}\\text{ phút}$`, `$${grade * 60 + 45}\\text{ phút}$`], sol: grade <= 2 ? `$1\\text{ dm} = 10\\text{ cm} \\Rightarrow ${(grade + 2) * 10}\\text{ cm}$.` : `$${grade} \\times 60 + 30 = ${grade * 60 + 30}\\text{ phút}$.` },
            { topic: 'Tìm x', prompt: `Tìm $x$ biết $x + ${base} = ${base * 2 + 5}$:`, opts: [`$x = ${base + 5}$`, `$x = ${base - 5}$`, `$x = ${base * 3 + 5}$`, `$x = ${base + 10}$`], sol: `$x = ${base * 2 + 5} - ${base} = ${base + 5}$.` },
            { topic: 'Toán đố', prompt: `Lan có $${base + 12}$ quyển vở, Lan tặng bạn $${12}$ quyển. Lan còn lại bao nhiêu quyển vở?`, opts: [`$${base}$ quyển`, `$${base + 24}$ quyển`, `$${base + 6}$ quyển`, `$${base - 2}$ quyển`], sol: `$${base + 12} - 12 = ${base}$ quyển.` },
            { topic: 'Tư duy', prompt: `Trung bình cộng của ba số $${base}, ${base + 4}, ${base + 8}$ bằng:`, opts: [`$${base + 4}$`, `$${base + 6}$`, `$${base + 2}$`, `$${base + 8}$`], sol: `$\\dfrac{${base} + ${base + 4} + ${base + 8}}{3} = ${base + 4}$.` },
          ],
          shorts: [
            { topic: 'Tính nhanh', prompt: `Tính nhanh tổng $S = ${a1} + ${b1} + 10$.`, accepted: [String(+(sum1 + 10).toFixed(1)), String(+(sum1 + 10).toFixed(1)).replace('.', ',')], num: +(sum1 + 10).toFixed(1), sol: `$S = ${sum1} + 10 = ${+(sum1 + 10).toFixed(1)}$.` },
            { topic: 'Hình học', prompt: `Một khu vườn hình vuông có cạnh $${5 + grade + pIdx}\\text{ m}$. Tính diện tích khu vườn (đơn vị: $\\text{m}^2$).`, accepted: [String((5 + grade + pIdx) ** 2)], num: (5 + grade + pIdx) ** 2, unit: 'm²', sol: `$S = ${5 + grade + pIdx}^2 = ${(5 + grade + pIdx) ** 2}\\text{ m}^2$.` },
            { topic: 'Bài toán có lời văn', prompt: `Mỗi hộp có $${4 + pIdx}$ chiếc bánh. Hỏi $${grade + 3}$ hộp như thế có tất cả bao nhiêu chiếc bánh?`, accepted: [String((4 + pIdx) * (grade + 3))], num: (4 + pIdx) * (grade + 3), unit: 'chiếc', sol: `$${4 + pIdx} \\times ${grade + 3} = ${(4 + pIdx) * (grade + 3)}$ chiếc bánh.` },
            { topic: 'Vận dụng cao Tiểu học', prompt: `Tổng hai số bằng $${40 + grade * 10}$, hiệu hai số bằng $${10}$. Tìm **số lớn**.`, accepted: [String((40 + grade * 10 + 10) / 2)], num: (40 + grade * 10 + 10) / 2, sol: `Số lớn $= \\dfrac{\\text{Tổng} + \\text{Hiệu}}{2} = \\dfrac{${40 + grade * 10} + 10}{2} = ${(40 + grade * 10 + 10) / 2}$.` },
          ],
        }),
      )
    })
  }
  return exams
}

// =========================================================================
// 2. THCS (LỚP 6–9): 5 ĐỀ / KHỐI (CHƯƠNG · GK1 · CK1 KHTN · GK2 ANH · CK2 TOÁN) = 20 ĐỀ
// =========================================================================
function buildThcsPeriodicExams(): ExamDefinition[] {
  const exams: ExamDefinition[] = []
  const mathChapters: Record<6 | 7 | 8 | 9, { ch: string; gk1: string; ck2: string }> = {
    6: { ch: 'Chương 1 · Số Tự Nhiên & ƯCLN–BCNN', gk1: 'Số Tự Nhiên & Hình Học Phẳng', ck2: 'Phân Số, Số Thập Phân & Xác Suất' },
    7: { ch: 'Chương 1 · Số Hữu Tỉ & Lũy Thừa', gk1: 'Số Hữu Tỉ & Góc Song Song', ck2: 'Đa Thức Một Biến & Tam Giác' },
    8: { ch: 'Chương 1 · Hằng Đẳng Thức & Phân Tích Đa Thức', gk1: 'Đa Thức & Tứ Giác Đặc Biệt', ck2: 'Hàm Số Bậc Nhất, Thalès & Chóp Đều' },
    9: { ch: 'Chương 1 · Hệ Phương Trình & Bất Phương Trình', gk1: 'Hệ PT, Căn Bậc Hai & Tỉ Số Lượng Giác', ck2: 'Parabol, Viète & Hình Học Đường Tròn' },
  }

  for (const grade of [6, 7, 8, 9] as Array<6 | 7 | 8 | 9>) {
    const info = mathChapters[grade]
    const k = grade - 5 // 1..4

    // 1) Kiểm tra Chương Toán
    exams.push(
      buildPeriodicExam({
        id: `exam-l${grade}-chuong-toan`,
        slug: `toan-lop-${grade}-kiem-tra-chuong`,
        title: `Đề Kiểm Tra ${info.ch} · Toán Lớp ${grade} (CV 7991)`,
        grade,
        subjectCode: 'TOAN_THCS',
        period: 'Kiểm tra Chương',
        duration: 45,
        extraTags: ['Toán THCS', info.ch],
        mcqs: [
          { topic: info.ch, prompt: `Tính giá trị biểu thức $A = 2^3 \\cdot ${k + 2} - ${k * 4}$:`, opts: [`$${8 * (k + 2) - k * 4}$`, `$${8 * (k + 2) + k * 4}$`, `$${6 * (k + 2) - k * 4}$`, `$${8 * (k + 1)}$`], sol: `$A = 8 \\cdot ${k + 2} - ${k * 4} = ${8 * (k + 2) - k * 4}$.` },
          { topic: info.ch, prompt: `Nghiệm của phương trình $2x - ${2 * k + 4} = 0$ là:`, opts: [`$x = ${k + 2}$`, `$x = -${k + 2}$`, `$x = ${2 * k + 4}$`, `$x = ${k + 1}$`], sol: `$2x = ${2 * k + 4} \\Rightarrow x = ${k + 2}$.` },
          { topic: info.ch, prompt: `Giá trị của $(${k + 3})^2 - (${k + 1})^2$ bằng:`, opts: [`$${(k + 3) ** 2 - (k + 1) ** 2}$`, `$4$`, `$${2 * k + 4}$`, `$${(k + 3) ** 2}$`], sol: `Hằng đẳng thức hiệu hai bình phương: $(${k + 3} - ${k + 1})(${k + 3} + ${k + 1}) = 2(${2 * k + 4}) = ${(k + 3) ** 2 - (k + 1) ** 2}$.` },
          { topic: info.ch, prompt: `Ước chung lớn nhất $\\text{ƯCLN}(${12 * k}, ${18 * k})$ bằng:`, opts: [`$${6 * k}$`, `$${3 * k}$`, `$${12 * k}$`, `$${36 * k}$`], sol: `$${12 * k} = 2 \\cdot ${6 * k}$ và $${18 * k} = 3 \\cdot ${6 * k} \\Rightarrow \\text{ƯCLN} = ${6 * k}$.` },
          { topic: 'Hình học', prompt: `Một tam giác vuông có hai cạnh góc vuông là $${3 * k}\\text{ cm}$ và $${4 * k}\\text{ cm}$. Cạnh huyền bằng:`, opts: [`$${5 * k}\\text{ cm}$`, `$${7 * k}\\text{ cm}$`, `$${6 * k}\\text{ cm}$`, `$${25 * k}\\text{ cm}$`], sol: `Định lí Pytago: $\\sqrt{(${3 * k})^2 + (${4 * k})^2} = ${5 * k}\\text{ cm}$.` },
          { topic: 'Tỉ lệ', prompt: `Tìm $x$ trong tỉ lệ thức $\\dfrac{x}{${k + 4}} = \\dfrac{3}{2}$:`, opts: [`$x = ${(1.5 * (k + 4)).toFixed(1)}$`, `$x = ${k + 4}$`, `$x = ${2 * (k + 4)}$`, `$x = ${(k + 4) / 2}$`], sol: `$x = \\dfrac{3(${k + 4})}{2} = ${(1.5 * (k + 4)).toFixed(1)}$.` },
        ],
        tfs: [
          {
            topic: info.ch,
            prompt: `Cho biểu thức $P(x) = x^2 - ${2 * k}x + ${k * k - 4}$. Xét tính Đúng/Sai của 4 khẳng định sau:`,
            stmts: [`$P(x) = (x - ${k})^2 - 4$.`, `Giá trị nhỏ nhất của $P(x)$ bằng $-4$.`, `Phương trình $P(x) = 0$ có hai nghiệm là $x = ${k + 2}$ và $x = ${k - 2}$.`, `$P(${k}) = 4$.`],
            ans: [true, true, true, false],
            sol: `$P(${k}) = 0^2 - 4 = -4$ (ý d sai).`,
          },
          {
            topic: 'Hình học THCS',
            prompt: `Cho hình chữ nhật $ABCD$ có $AB = ${4 * k}\\text{ cm}$, $BC = ${3 * k}\\text{ cm}$.`,
            stmts: [`Độ dài đường chéo $AC = ${5 * k}\\text{ cm}$.`, `Diện tích hình chữ nhật là $${12 * k * k}\\text{ cm}^2$.`, `Chu vi hình chữ nhật là $${14 * k}\\text{ cm}$.`, `Hai đường chéo $AC$ và $BD$ luôn vuông góc với nhau.`],
            ans: [true, true, true, false],
            sol: 'Hai đường chéo hình chữ nhật bằng nhau, cắt nhau tại trung điểm nhưng CHỈ vuông góc khi là hình vuông (ý d sai).',
          },
        ],
        shorts: [
          { topic: 'Đại số', prompt: `Tính giá trị của $M = (${k + 5})^2 - (${k + 2})^2$.`, accepted: [String((k + 5) ** 2 - (k + 2) ** 2)], num: (k + 5) ** 2 - (k + 2) ** 2, sol: `$M = 3 \\cdot ${2 * k + 7} = ${(k + 5) ** 2 - (k + 2) ** 2}$.` },
          { topic: 'Toán thực tế', prompt: `Một món đồ giá $${200 * k}$ nghìn đồng được giảm giá $15\\%$. Tính giá bán sau khi giảm (nghìn đồng).`, accepted: [String(170 * k)], num: 170 * k, unit: 'nghìn đồng', sol: `$${200 * k} \\cdot 0{,}85 = ${170 * k}$ nghìn đồng.` },
          { topic: 'Hình học', prompt: `Tính diện tích hình thoi có độ dài hai đường chéo là $${6 * k}\\text{ cm}$ và $${8 * k}\\text{ cm}$ (đơn vị: $\\text{cm}^2$).`, accepted: [String(24 * k * k)], num: 24 * k * k, unit: 'cm²', sol: `$S = \\dfrac{d_1 d_2}{2} = \\dfrac{${6 * k} \\cdot ${8 * k}}{2} = ${24 * k * k}\\text{ cm}^2$.` },
          { topic: 'Vận dụng cao', prompt: `Tìm giá trị nhỏ nhất của biểu thức $B = (x - ${k + 1})^2 + ${k + 5}$.`, accepted: [String(k + 5)], num: k + 5, sol: `Vì $(x - ${k + 1})^2 \\ge 0$ nên $B_{\\min} = ${k + 5}$ khi $x = ${k + 1}$.` },
        ],
      }),
    )

    // 2) Giữa kì 1 Toán
    exams.push(
      buildPeriodicExam({
        id: `exam-l${grade}-gk1-toan`,
        slug: `toan-lop-${grade}-giua-ki-1`,
        title: `Đề Thi Giữa Học Kì 1 · Toán Lớp ${grade} (${info.gk1})`,
        grade,
        subjectCode: 'TOAN_THCS',
        period: 'Giữa kì 1',
        duration: 60,
        extraTags: ['Toán THCS', 'Sở GD TP.HCM'],
        mcqs: [
          { topic: info.gk1, prompt: `Kết quả của phép tính $(-3)^2 + 2 \\cdot ${k + 3}$ bằng:`, opts: [`$${9 + 2 * (k + 3)}$`, `$${-9 + 2 * (k + 3)}$`, `$${6 + 2 * (k + 3)}$`, `$${9 + k + 3}$`], sol: `$(-3)^2 = 9 \\Rightarrow 9 + ${2 * (k + 3)} = ${9 + 2 * (k + 3)}$.` },
          { topic: info.gk1, prompt: `Phân tích đa thức $x^2 - ${(k + 2) ** 2}$ thành nhân tử ta được:`, opts: [`$(x - ${k + 2})(x + ${k + 2})$`, `$(x - ${k + 2})^2$`, `$(x + ${k + 2})^2$`, `$x(x - ${k + 2})$`], sol: `Hằng đẳng thức $a^2 - b^2 = (a-b)(a+b)$.` },
          { topic: info.gk1, prompt: `Bội chung nhỏ nhất $\\text{BCNN}(${4 * k}, ${6 * k})$ bằng:`, opts: [`$${12 * k}$`, `$${2 * k}$`, `$${24 * k}$`, `$${6 * k}$`], sol: `$\\text{BCNN}(${4 * k}, ${6 * k}) = ${12 * k}$.` },
          { topic: 'Hình học', prompt: `Tổng số đo 4 góc trong một tứ giác bất kỳ luôn bằng:`, opts: [`$360^\\circ$`, `$180^\\circ$`, `$270^\\circ$`, `$540^\\circ$`], sol: 'Định lí tổng các góc trong tứ giác bằng $360^\\circ$.' },
          { topic: 'Góc', prompt: `Hai góc phụ nhau có tổng số đo bằng $90^\\circ$. Nếu một góc bằng $${20 + 5 * k}^\\circ$ thì góc kia bằng:`, opts: [`$${70 - 5 * k}^\\circ$`, `$${160 - 5 * k}^\\circ$`, `$${90 - k}^\\circ$`, `$${80 - 5 * k}^\\circ$`], sol: `$90^\\circ - ${20 + 5 * k}^\\circ = ${70 - 5 * k}^\\circ$.` },
          { topic: 'Số thực', prompt: `Giá trị của $\\sqrt{${(k + 5) ** 2}} + \\sqrt{${(k + 2) ** 2}}$ bằng:`, opts: [`$${2 * k + 7}$`, `$${(k + 5) ** 2 + (k + 2) ** 2}$`, `$${2 * k + 5}$`, `$${k + 7}$`], sol: `$${k + 5} + ${k + 2} = ${2 * k + 7}$.` },
        ],
        tfs: [
          {
            topic: 'Hàm số & Phương trình',
            prompt: `Xét đường thẳng $(d): y = ${k + 1}x - ${2 * k}$.`,
            stmts: [`Hệ số góc của $(d)$ là $${k + 1}$.`, `Đường thẳng $(d)$ cắt trục tung $Oy$ tại $(0; -${2 * k})$.`, `Đường thẳng $(d)$ đi qua điểm $A(2; 2)$.`, `Hàm số $y = ${k + 1}x - ${2 * k}$ nghịch biến trên $\\mathbb{R}$.`],
            ans: [true, true, true, false],
            sol: `Với $x = 2 \\Rightarrow y = 2(${k + 1}) - ${2 * k} = 2$ (c đúng); hệ số góc $a = ${k + 1} > 0$ nên ĐỒNG biến (d sai).`,
          },
          {
            topic: 'Hình học',
            prompt: `Cho hình thang cân $ABCD$ ($AB \\parallel CD$) có đáy nhỏ $AB = ${4 * k}\\text{ cm}$, đáy lớn $CD = ${8 * k}\\text{ cm}$, chiều cao $h = ${3 * k}\\text{ cm}$.`,
            stmts: [`Độ dài đường trung bình hình thang là $${6 * k}\\text{ cm}$.`, `Diện tích hình thang là $${18 * k * k}\\text{ cm}^2$.`, `Hai góc kề một đáy của hình thang cân bằng nhau.`, `Hai đường chéo hình thang cân không bằng nhau.`],
            ans: [true, true, true, false],
            sol: 'Hai đường chéo hình thang cân luôn BẰNG NHAU (ý d sai).',
          },
        ],
        shorts: [
          { topic: 'Đại số', prompt: `Giải phương trình $3(x - ${k}) = ${6 * k + 9}$. Ghi giá trị $x$.`, accepted: [String(3 * k + 3)], num: 3 * k + 3, sol: `$x - ${k} = ${2 * k + 3} \\Rightarrow x = ${3 * k + 3}$.` },
          { topic: 'Thực tế TP.HCM', prompt: `Một xe buýt điện TP.HCM chạy với vận tốc $${30 + 5 * k}\\text{ km/h}$ trong $2$ giờ. Quãng đường xe đi được là bao nhiêu km?`, accepted: [String(2 * (30 + 5 * k))], num: 2 * (30 + 5 * k), unit: 'km', sol: `$s = v \\cdot t = ${30 + 5 * k} \\cdot 2 = ${2 * (30 + 5 * k)}\\text{ km}$.` },
          { topic: 'Hình học', prompt: `Tính diện tích tam giác vuông có hai cạnh góc vuông $${5 * k}\\text{ cm}$ và $${8 * k}\\text{ cm}$ ($\\text{cm}^2$).`, accepted: [String(20 * k * k)], num: 20 * k * k, unit: 'cm²', sol: `$S = \\dfrac{1}{2} \\cdot ${5 * k} \\cdot ${8 * k} = ${20 * k * k}\\text{ cm}^2$.` },
          { topic: 'Nâng cao', prompt: `Tìm giá trị lớn nhất của biểu thức $C = ${10 + 2 * k} - (x + 3)^2$.`, accepted: [String(10 + 2 * k)], num: 10 + 2 * k, sol: `Do $-(x+3)^2 \\le 0$ nên $C_{\\max} = ${10 + 2 * k}$ khi $x = -3$.` },
        ],
      }),
    )

    // 3) Cuối HK1 KHTN (Lý · Hóa · Sinh)
    exams.push(
      buildPeriodicExam({
        id: `exam-l${grade}-ck1-khtn`,
        slug: `khtn-lop-${grade}-cuoi-hk1`,
        title: `Đề Thi Cuối Học Kì 1 · KHTN Lớp ${grade} (Lý · Hóa · Sinh · CV 7991)`,
        grade,
        subjectCode: 'KHTN',
        period: 'Cuối HK1',
        duration: 60,
        extraTags: ['KHTN Lý–Hóa–Sinh', 'Thực hành Khoa học'],
        mcqs: [
          { topic: 'Vật lí', prompt: 'Đơn vị đo tốc độ chuẩn trong hệ SI là:', opts: ['m/s', 'km/h', 'cm/phút', 'm·s'], sol: 'Đơn vị SI của tốc độ là m/s.' },
          { topic: 'Vật lí', prompt: 'Khi ánh sáng truyền từ không khí vào nước xiên góc, tia khúc xạ bị gãy:', opts: ['Lại gần pháp tuyến ($r < i$)', 'Ra xa pháp tuyến ($r > i$)', 'Truyền thẳng không đổi hướng', 'Phản xạ toàn phần 100%'], sol: 'Truyền sang môi trường chiết quang hơn ($n_2 > n_1$) thì góc khúc xạ nhỏ hơn góc tới.' },
          { topic: 'Hóa học', prompt: 'Số mol của $11{,}2\\text{ g}$ sắt ($\\ce{Fe}, M = 56$) là:', opts: ['$0{,}2\\text{ mol}$', '$0{,}5\\text{ mol}$', '$2\\text{ mol}$', '$0{,}1\\text{ mol}$'], sol: '$n = 11{,}2 / 56 = 0{,}2\\text{ mol}$.' },
          { topic: 'Hóa học', prompt: 'Dung dịch có giá trị $\\text{pH} = 11$ làm giấy quỳ tím chuyển sang màu:', opts: ['Xanh', 'Đỏ', 'Không đổi màu', 'Vàng'], sol: 'pH > 7 là môi trường bazơ → quỳ tím hóa xanh.' },
          { topic: 'Sinh học', prompt: 'Bào quan nào được ví là “nhà máy năng lượng” sản sinh ATP cho tế bào?', opts: ['Ti thể', 'Ribosome', 'Bộ máy Golgi', 'Không bào'], sol: 'Ti thể thực hiện hô hấp tế bào tạo năng lượng ATP.' },
          { topic: 'Sinh học', prompt: 'Nguyên tắc bổ sung trong phân tử ADN mạch kép là:', opts: ['$A = T, G = C$', '$A = U, G = C$', '$A = G, T = C$', '$A = C, T = G$'], sol: 'Trong ADN: A liên kết T (2 LK H), G liên kết C (3 LK H).' },
        ],
        tfs: [
          {
            topic: 'KHTN · Định luật Ôm',
            prompt: `Đặt hiệu điện thế $U = ${12 * k}\\text{ V}$ vào hai đầu điện trở $R = ${4 * k}\\,\\Omega$.`,
            stmts: ['Cường độ dòng điện chạy qua điện trở là $I = 3\\text{ A}$.', `Công suất tiêu thụ của điện trở là $P = ${36 * k}\\text{ W}$.`, 'Nếu tăng $U$ lên gấp đôi thì $I$ cũng tăng gấp đôi.', 'Nếu giữ nguyên $U$ và tăng $R$ gấp đôi thì $I$ tăng gấp đôi.'],
            ans: [true, true, true, false],
            sol: '$I = U/R$ tỉ lệ NGHỊCH với $R$ nên tăng $R$ gấp đôi thì $I$ giảm một nửa (ý d sai).',
          },
          {
            topic: 'KHTN · Phản ứng hóa học',
            prompt: 'Cho mẩu kim loại $\\ce{Zn}$ ($M = 65$) tác dụng hoàn toàn với dung dịch $\\ce{HCl}$ dư tạo khí $\\ce{H2}$.',
            stmts: ['Phương trình: $\\ce{Zn + 2HCl -> ZnCl2 + H2}$.', 'Hiện tượng: thanh kẽm tan dần và có bọt khí không màu thoát ra.', 'Phản ứng trên là phản ứng thế.', 'Nếu dùng $0{,}1\\text{ mol }\\ce{Zn}$ thì thu được $0{,}2\\text{ mol }\\ce{H2}$.'],
            ans: [true, true, true, false],
            sol: 'Tỉ lệ mol $\\ce{Zn : H2} = 1 : 1 \\Rightarrow n_{\\ce{H2}} = 0{,}1\\text{ mol}$ (ý d sai).',
          },
        ],
        shorts: [
          { topic: 'Vật lí', prompt: `Một ô tô đi quãng đường $${45 * k}\\text{ km}$ trong $1{,}5$ giờ. Tính tốc độ trung bình của ô tô (đơn vị: $\\text{km/h}$).`, accepted: [String(30 * k)], num: 30 * k, unit: 'km/h', sol: `$v = s/t = ${45 * k} / 1{,}5 = ${30 * k}\\text{ km/h}$.` },
          { topic: 'Hóa học', prompt: `Tính khối lượng (gam) của $${0.2 * k}$ mol $\\ce{CaCO3}$ ($M = 100$).`, accepted: [String(+(20 * k).toFixed(1))], num: +(20 * k).toFixed(1), unit: 'g', sol: `$m = n \\cdot M = ${0.2 * k} \\cdot 100 = ${20 * k}\\text{ g}$.` },
          { topic: 'Hóa học', prompt: `Ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$), $0{,}5\\text{ mol}$ khí $\\ce{CO2}$ chiếm thể tích bao nhiêu lít (làm tròn 2 chữ số thập phân)?`, accepted: ['12.4', '12,4', '12.395', '12,395'], num: 12.4, unit: 'lít', sol: '$V = 0{,}5 \\cdot 24{,}79 = 12{,}395 \\approx 12{,}40\\text{ lít}$.' },
          { topic: 'Sinh học', prompt: `Một đoạn gen có $N = ${1200 * k}$ nucleotide và $A = ${200 * k}$. Tính số nucleotide loại $G$.`, accepted: [String(400 * k)], num: 400 * k, sol: `$G = N/2 - A = ${600 * k} - ${200 * k} = ${400 * k}$.` },
        ],
      }),
    )

    // 4) Giữa kì 2 Tiếng Anh
    exams.push(
      buildPeriodicExam({
        id: `exam-l${grade}-gk2-en`,
        slug: `tieng-anh-lop-${grade}-giua-ki-2`,
        title: `Đề Thi Giữa Học Kì 2 · Tiếng Anh Lớp ${grade} (Global Success / Friends Plus)`,
        grade,
        subjectCode: 'TIENG_ANH_THCS',
        period: 'Giữa kì 2',
        duration: 45,
        extraTags: ['Tiếng Anh THCS', 'Ngữ âm · Grammar · Word Form'],
        mcqs: [
          { topic: 'Pronunciation', prompt: 'Choose the word whose **-ed** ending is pronounced differently: **watched, stopped, worked, played**', opts: ['played', 'watched', 'stopped', 'worked'], sol: 'played phát âm /d/; 3 từ còn lại phát âm /t/.' },
          { topic: 'Tenses', prompt: 'She ___ in Ho Chi Minh City since 2018.', opts: ['has lived', 'lived', 'lives', 'is living'], sol: '“since 2018” → Hiện tại hoàn thành: has/have + V3/ed.' },
          { topic: 'Conditionals', prompt: 'If we plant more trees, the city air ___ cleaner.', opts: ['will be', 'would be', 'was', 'has been'], sol: 'Câu điều kiện loại 1: If + Hiện tại đơn, S + will + V.' },
          { topic: 'Passive Voice', prompt: 'This bridge ___ in 2022 to connect District 1 and Thu Duc City.', opts: ['was built', 'built', 'is building', 'builds'], sol: 'Bị động Quá khứ đơn (“in 2022”): was/were + V3/ed.' },
          { topic: 'Relative Clause', prompt: 'The museum ___ we visited last Sunday is very famous.', opts: ['which', 'who', 'whose', 'where'], sol: 'Thay cho danh từ chỉ vật “museum” làm tân ngữ của “visited” → which.' },
          { topic: 'Conjunctions', prompt: '___ it rained heavily, they went on the school field trip.', opts: ['Although', 'Despite', 'Because of', 'In spite of'], sol: 'Sau chỗ trống là một mệnh đề (“it rained heavily”) → Although.' },
          { topic: 'Word Form', prompt: 'Using solar panels is an ___ way to save electricity. **(EFFECT)**', opts: ['effective', 'effect', 'effectively', 'effectiveness'], sol: 'Trước danh từ “way” cần tính từ → effective.' },
          { topic: 'Phrasal Verbs', prompt: 'We should ___ plastic bags to protect the environment.', opts: ['cut down on', 'look after', 'turn on', 'put off'], sol: 'cut down on = cắt giảm.' },
        ],
        shorts: [
          { topic: 'Reading Count', prompt: 'In the sentence *“Students in Grade 6, 7, 8, and 9 love interactive STEM labs.”*, how many grade numbers are mentioned?', accepted: ['4'], num: 4, sol: '4 khối lớp được nhắc đến: 6, 7, 8 và 9.' },
          { topic: 'Word Count', prompt: 'How many words are in the idiom **“Practice makes perfect”**?', accepted: ['3'], num: 3, sol: '3 từ: Practice (1) makes (2) perfect (3).' },
          { topic: 'Syllables', prompt: 'How many syllables does the word **“environment”** have? (en-vi-ron-ment)', accepted: ['4'], num: 4, sol: 'en-vi-ron-ment có 4 âm tiết.' },
          { topic: 'Time', prompt: 'If an English exam starts at 8:00 and lasts 45 minutes, how many minutes after 8:00 does it finish?', accepted: ['45'], num: 45, unit: 'phút', sol: 'Đề thi kết thúc lúc 8:45 (sau 8:00 đúng 45 phút).' },
        ],
      }),
    )

    // 5) Cuối HK2 Toán Tổng Hợp
    exams.push(
      buildPeriodicExam({
        id: `exam-l${grade}-ck2-toan`,
        slug: `toan-lop-${grade}-cuoi-hk2`,
        title: `Đề Thi Cuối Học Kì 2 · Toán Lớp ${grade} (${info.ck2})`,
        grade,
        subjectCode: 'TOAN_THCS',
        period: 'Cuối HK2',
        duration: 90,
        extraTags: ['Tổng ôn cuối năm', 'Chuẩn Sở GD TP.HCM'],
        mcqs: [
          { topic: info.ck2, prompt: `Gieo một con xúc xắc cân đối 6 mặt. Xác suất xuất hiện mặt có số chấm **chẵn** là:`, opts: [`$\\dfrac{1}{2}$`, `$\\dfrac{1}{3}$`, `$\\dfrac{1}{6}$`, `$\\dfrac{2}{3}$`], sol: 'Có 3 mặt chẵn {2, 4, 6} trên 6 mặt ⇒ $P = 3/6 = 1/2$.' },
          { topic: info.ck2, prompt: `Tổng hai nghiệm của phương trình $x^2 - ${k + 5}x + ${k + 2} = 0$ bằng:`, opts: [`$${k + 5}$`, `$-${k + 5}$`, `$${k + 2}$`, `$-${k + 2}$`], sol: `Hệ thức Viète: $x_1 + x_2 = -b/a = ${k + 5}$.` },
          { topic: 'Đồ thị', prompt: `Đồ thị hàm số $y = ${k}x^2$ đi qua điểm nào sau đây?`, opts: [`$(2; ${4 * k})$`, `$(2; ${2 * k})$`, `$(2; -${4 * k})$`, `$(1; ${2 * k})$`], sol: `Thay $x = 2 \\Rightarrow y = ${k} \\cdot 2^2 = ${4 * k}$.` },
          { topic: 'Hình không gian', prompt: `Thể tích hình trụ có bán kính đáy $R = ${k + 2}\\text{ cm}$, chiều cao $h = 10\\text{ cm}$ bằng:`, opts: [`$${10 * (k + 2) ** 2}\\pi\\text{ cm}^3$`, `$${20 * (k + 2)}\\pi\\text{ cm}^3$`, `$${(k + 2) ** 2}\\pi\\text{ cm}^3$`, `$${5 * (k + 2) ** 2}\\pi\\text{ cm}^3$`], sol: `$V = \\pi R^2 h = \\pi \\cdot ${k + 2}^2 \\cdot 10 = ${10 * (k + 2) ** 2}\\pi\\text{ cm}^3$.` },
          { topic: 'Thalès', prompt: `Cho $\\triangle ABC$ có $MN \\parallel BC$ ($M \\in AB, N \\in AC$), biết $AM = 3, MB = 6, AN = 4$. Độ dài $NC$ bằng:`, opts: [`$8$`, `$6$`, `$12$`, `$2$`], sol: `Định lí Thalès: $\\dfrac{AM}{MB} = \\dfrac{AN}{NC} \\Rightarrow \\dfrac{3}{6} = \\dfrac{4}{NC} \\Rightarrow NC = 8$.` },
          { topic: 'Thống kê', prompt: `Trung vị của dãy số liệu đã sắp xếp: $5, 7, 8, 10, 14$ là:`, opts: [`$8$`, `$7$`, `$10$`, `$8{,}8$`], sol: 'Số chính giữa của 5 số là số thứ 3: $M_e = 8$.' },
        ],
        tfs: [
          {
            topic: 'Hàm số & Giao điểm',
            prompt: 'Cho Parabol $(P): y = x^2$ và đường thẳng $(d): y = 2x + 3$.',
            stmts: ['Phương trình hoành độ giao điểm là $x^2 - 2x - 3 = 0$.', '$(d)$ cắt $(P)$ tại hai điểm phân biệt $A(-1; 1)$ và $B(3; 9)$.', 'Tổng hoành độ hai giao điểm bằng $2$.', 'Đường thẳng $(d)$ đi qua gốc tọa độ $O(0; 0)$.'],
            ans: [true, true, true, false],
            sol: 'Tại $x = 0 \\Rightarrow y = 3 \\ne 0$ nên $(d)$ không qua gốc tọa độ (ý d sai).',
          },
          {
            topic: 'Hình học không gian',
            prompt: `Cho hình chóp tứ giác đều có cạnh đáy $a = ${2 * k + 4}\\text{ cm}$, chiều cao $h = 9\\text{ cm}$.`,
            stmts: [`Diện tích đáy bằng $${(2 * k + 4) ** 2}\\text{ cm}^2$.`, `Thể tích hình chóp là $V = ${3 * (2 * k + 4) ** 2}\\text{ cm}^3$.`, 'Các mặt bên của hình chóp tứ giác đều là các tam giác cân bằng nhau.', 'Công thức thể tích hình chóp là $V = S_{\\text{đáy}} \\cdot h$.'],
            ans: [true, true, true, false],
            sol: 'Thể tích hình chóp có hệ số $\\dfrac{1}{3}$: $V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h$ (ý d sai).',
          },
        ],
        shorts: [
          { topic: 'Hệ PT', prompt: `Giải hệ $\\begin{cases} x + y = ${10 + k} \\\\ x - y = ${2 + k} \\end{cases}$. Tìm giá trị của $x$.`, accepted: [String(6 + k)], num: 6 + k, sol: `Cộng 2 phương trình: $2x = ${12 + 2 * k} \\Rightarrow x = ${6 + k}$.` },
          { topic: 'Tỉ số lượng giác', prompt: `Tam giác vuông có cạnh đối góc $\\alpha$ bằng $${3 * k}$, cạnh kề bằng $${4 * k}$. Tính $\\tan\\alpha$ (dạng số thập phân).`, accepted: ['0.75', '0,75'], num: 0.75, sol: `$\\tan\\alpha = \\dfrac{3k}{4k} = 0{,}75$.` },
          { topic: 'Xác suất', prompt: `Một hộp có ${4 * k} bi xanh và ${6 * k} bi đỏ. Lấy ngẫu nhiên 1 bi, tính xác suất lấy được bi xanh (số thập phân).`, accepted: ['0.4', '0,4'], num: 0.4, sol: `$P = \\dfrac{${4 * k}}{${10 * k}} = 0{,}4$.` },
          { topic: 'VDC Cuối kì 2', prompt: `Cho $x_1, x_2$ là nghiệm của $x^2 - 6x + 4 = 0$. Tính $S = x_1^2 + x_2^2$.`, accepted: ['28'], num: 28, sol: `$x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2 = 6^2 - 2(4) = 28$.` },
        ],
      }),
    )
  }
  return exams
}

// =========================================================================
// 3. THPT (LỚP 10–12): 20 ĐỀ CHUẨN CV 7991 (CHƯƠNG · GK1 · CK1 · GK2 · CK2 · LÝ · HÓA)
// =========================================================================
function buildThptPeriodicExams(): ExamDefinition[] {
  const exams: ExamDefinition[] = []

  const thptPlan: Array<{
    grade: 10 | 11 | 12
    period: ExamPeriodTag
    subjectCode: SubjectCode
    key: string
    title: string
    topicLabel: string
  }> = [
    // Lớp 10 (7 đề)
    { grade: 10, period: 'Kiểm tra Chương', subjectCode: 'TOAN_THPT', key: 'ch1-toan', title: 'Đề Kiểm Tra Chương 1–2 · Toán 10 (Mệnh Đề · Tập Hợp · BPT Bậc Nhất 2 Ẩn)', topicLabel: 'Mệnh đề & BPT 2 ẩn' },
    { grade: 10, period: 'Giữa kì 1', subjectCode: 'TOAN_THPT', key: 'gk1-toan', title: 'Đề Thi Giữa Học Kì 1 · Toán Lớp 10 (Hệ Thức Lượng & Vectơ)', topicLabel: 'Hệ thức lượng & Vectơ' },
    { grade: 10, period: 'Cuối HK1', subjectCode: 'TOAN_THPT', key: 'ck1-toan', title: 'Đề Thi Cuối Học Kì 1 · Toán Lớp 10 (Tích Vô Hướng & Thống Kê)', topicLabel: 'Tích vô hướng & Thống kê' },
    { grade: 10, period: 'Giữa kì 2', subjectCode: 'TOAN_THPT', key: 'gk2-toan', title: 'Đề Thi Giữa Học Kì 2 · Toán Lớp 10 (Tam Thức Bậc Hai & Phương Pháp Tọa Độ Oxy)', topicLabel: 'Tam thức bậc 2 & Oxy' },
    { grade: 10, period: 'Cuối HK2', subjectCode: 'TOAN_THPT', key: 'ck2-toan', title: 'Đề Thi Cuối Học Kì 2 · Toán Lớp 10 (Tổ Hợp · Nhị Thức Newton · Xác Suất)', topicLabel: 'Tổ hợp & Xác suất 10' },
    { grade: 10, period: 'Cuối HK1', subjectCode: 'VAT_LI_THPT', key: 'ck1-ly', title: 'Đề Thi Cuối Học Kì 1 · Vật Lí Lớp 10 (Động Học & 3 Định Luật Newton)', topicLabel: 'Động học & Newton' },
    { grade: 10, period: 'Cuối HK2', subjectCode: 'HOA_HOC_THPT', key: 'ck2-hoa', title: 'Đề Thi Cuối Học Kì 2 · Hóa Học Lớp 10 (Oxi Hóa–Khử · Enthalpy · Halogen)', topicLabel: 'Oxi hóa khử & Halogen' },

    // Lớp 11 (7 đề)
    { grade: 11, period: 'Kiểm tra Chương', subjectCode: 'TOAN_THPT', key: 'ch1-toan', title: 'Đề Kiểm Tra Chương 1 · Toán 11 (Hàm Số & Phương Trình Lượng Giác)', topicLabel: 'Lượng giác 11' },
    { grade: 11, period: 'Giữa kì 1', subjectCode: 'TOAN_THPT', key: 'gk1-toan', title: 'Đề Thi Giữa Học Kì 1 · Toán Lớp 11 (Dãy Số · CSC · CSN · Quan Hệ Song Song)', topicLabel: 'CSC–CSN & Song song' },
    { grade: 11, period: 'Cuối HK1', subjectCode: 'TOAN_THPT', key: 'ck1-toan', title: 'Đề Thi Cuối Học Kì 1 · Toán Lớp 11 (Giới Hạn Dãy/Hàm & Liên Tục)', topicLabel: 'Giới hạn & Liên tục' },
    { grade: 11, period: 'Giữa kì 2', subjectCode: 'TOAN_THPT', key: 'gk2-toan', title: 'Đề Thi Giữa Học Kì 2 · Toán Lớp 11 (Hàm Mũ · Logarit & Quan Hệ Vuông Góc)', topicLabel: 'Mũ–Logarit & Vuông góc' },
    { grade: 11, period: 'Cuối HK2', subjectCode: 'TOAN_THPT', key: 'ck2-toan', title: 'Đề Thi Cuối Học Kì 2 · Toán Lớp 11 (Đạo Hàm · Tiếp Tuyến · Khoảng Cách 3D)', topicLabel: 'Đạo hàm & Khoảng cách 3D' },
    { grade: 11, period: 'Cuối HK1', subjectCode: 'VAT_LI_THPT', key: 'ck1-ly', title: 'Đề Thi Cuối Học Kì 1 · Vật Lí Lớp 11 (Dao Động Điều Hòa & Sóng Cơ – Giao Thoa)', topicLabel: 'Dao động & Sóng 11' },
    { grade: 11, period: 'Cuối HK2', subjectCode: 'HOA_HOC_THPT', key: 'ck2-hoa', title: 'Đề Thi Cuối Học Kì 2 · Hóa Học Lớp 11 (Hydrocarbon · Alcohol · Aldehyde · Acid)', topicLabel: 'Hóa hữu cơ 11' },

    // Lớp 12 (6 đề định kỳ bổ sung bên cạnh 11 đề TN THPT & Đề Thầy Hịp!)
    { grade: 12, period: 'Kiểm tra Chương', subjectCode: 'TOAN_THPT', key: 'ch1-toan', title: 'Đề Kiểm Tra Chương 1 · Toán 12 (Ứng Dụng Đạo Hàm · Cực Trị · Tiệm Cận · Đồ Thị)', topicLabel: 'Khảo sát hàm số 12' },
    { grade: 12, period: 'Giữa kì 1', subjectCode: 'TOAN_THPT', key: 'gk1-toan', title: 'Đề Thi Giữa Học Kì 1 · Toán Lớp 12 (Đạo Hàm · GTLN–GTNN & Vectơ Oxyz)', topicLabel: 'Đạo hàm & Vectơ Oxyz' },
    { grade: 12, period: 'Cuối HK1', subjectCode: 'TOAN_THPT', key: 'ck1-toan', title: 'Đề Thi Cuối Học Kì 1 · Toán Lớp 12 (Hàm Số · Oxyz & Thống Kê Ghép Nhóm)', topicLabel: 'Tổng ôn HK1 Toán 12' },
    { grade: 12, period: 'Giữa kì 2', subjectCode: 'TOAN_THPT', key: 'gk2-toan', title: 'Đề Thi Giữa Học Kì 2 · Toán Lớp 12 (Nguyên Hàm · Tích Phân & Mặt Phẳng Oxyz)', topicLabel: 'Tích phân & Mặt phẳng Oxyz' },
    { grade: 12, period: 'Cuối HK2', subjectCode: 'TOAN_THPT', key: 'ck2-toan', title: 'Đề Thi Cuối Học Kì 2 · Toán Lớp 12 (Tích Phân · Xác Suất Bayes & Mặt Cầu Oxyz)', topicLabel: 'Tổng ôn HK2 Toán 12' },
    { grade: 12, period: 'Giữa kì 1', subjectCode: 'HOA_HOC_THPT', key: 'gk1-hoa', title: 'Đề Thi Giữa Học Kì 1 · Hóa Học Lớp 12 (Ester–Lipid & Carbohydrate)', topicLabel: 'Ester & Carbohydrate' },
  ]

  thptPlan.forEach((item, idx) => {
    const n = (idx % 5) + 2 // 2..6
    const isPhys = item.subjectCode === 'VAT_LI_THPT'
    const isChem = item.subjectCode === 'HOA_HOC_THPT'

    if (isPhys) {
      exams.push(
        buildPeriodicExam({
          id: `exam-l${item.grade}-${item.key}`,
          slug: `vat-li-${item.grade}-${item.key}`,
          title: item.title,
          grade: item.grade,
          subjectCode: 'VAT_LI_THPT',
          period: item.period,
          duration: 50,
          extraTags: ['Vật lí THPT', item.topicLabel],
          mcqs: [
            { topic: item.topicLabel, prompt: item.grade === 10 ? 'Gia tốc rơi tự do gần mặt đất có phương và chiều:' : 'Trong dao động điều hòa $x = A\\cos(\\omega t + \\varphi)$, vận tốc sớm pha hơn li độ một góc:', opts: item.grade === 10 ? ['Thẳng đứng, hướng xuống dưới', 'Nằm ngang', 'Thẳng đứng, hướng lên trên', 'Hợp góc $45^\\circ$'] : ['$\\dfrac{\\pi}{2}$', '$\\pi$', '$0$', '$\\dfrac{\\pi}{4}$'], sol: item.grade === 10 ? 'Trọng lực hướng thẳng đứng xuống dưới nên $\\vec{g}$ hướng thẳng đứng xuống dưới.' : '$v = x\' = -\\omega A\\sin(\\omega t + \\varphi) = \\omega A\\cos(\\omega t + \\varphi + \\pi/2)$.' },
            { topic: item.topicLabel, prompt: item.grade === 10 ? 'Theo Định luật II Newton, biểu thức đúng là:' : 'Bước sóng $\\lambda$ liên hệ với tốc độ truyền sóng $v$ và tần số $f$ theo công thức:', opts: item.grade === 10 ? ['$\\vec{F} = m\\vec{a}$', '$\\vec{F} = m/\\vec{a}$', '$F = mv$', '$F = ma^2$'] : ['$\\lambda = \\dfrac{v}{f}$', '$\\lambda = v \\cdot f$', '$\\lambda = \\dfrac{f}{v}$', '$\\lambda = v + f$'], sol: item.grade === 10 ? 'Định luật II Newton: $\\vec{a} = \\vec{F}/m$.' : 'Bước sóng là quãng đường sóng truyền trong 1 chu kì: $\\lambda = vT = v/f$.' },
            { topic: item.topicLabel, prompt: 'Đơn vị của công cơ học và năng lượng trong hệ SI là:', opts: ['Joule (J)', 'Watt (W)', 'Newton (N)', 'Pascal (Pa)'], sol: 'Công và năng lượng có đơn vị chuẩn là Joule (J).' },
            { topic: item.topicLabel, prompt: `Một vật khối lượng $m = ${n}\\text{ kg}$ chuyển động với vận tốc $v = 10\\text{ m/s}$. Động năng của vật bằng:`, opts: [`$${50 * n}\\text{ J}$`, `$${100 * n}\\text{ J}$`, `$${10 * n}\\text{ J}$`, `$${25 * n}\\text{ J}$`], sol: `$W_{\\text{đ}} = \\dfrac{1}{2}mv^2 = \\dfrac{1}{2} \\cdot ${n} \\cdot 100 = ${50 * n}\\text{ J}$.` },
            { topic: item.topicLabel, prompt: 'Lực hướng tâm trong chuyển động tròn đều luôn hướng:', opts: ['Vào tâm quỹ đạo tròn', 'Tiếp tuyến quỹ đạo', 'Ra xa tâm quỹ đạo', 'Ngược chiều vận tốc'], sol: 'Gia tốc hướng tâm và lực hướng tâm luôn hướng vào tâm quỹ đạo.' },
            { topic: item.topicLabel, prompt: 'Hợp lực của hai lực đồng quy vuông góc $F_1 = 6\\text{ N}$ và $F_2 = 8\\text{ N}$ có độ lớn:', opts: ['$10\\text{ N}$', '$14\\text{ N}$', '$2\\text{ N}$', '$48\\text{ N}$'], sol: '$F = \\sqrt{6^2 + 8^2} = 10\\text{ N}$.' },
          ],
          tfs: [
            {
              topic: item.topicLabel,
              prompt: 'Một vật dao động điều hòa với phương trình $x = 8\\cos(5\\pi t)\\text{ (cm)}$.',
              stmts: ['Biên độ dao động $A = 8\\text{ cm}$.', 'Tần số dao động $f = 2{,}5\\text{ Hz}$.', 'Chu kì dao động $T = 0{,}4\\text{ s}$.', 'Tại $t = 0$, vật đang đi qua vị trí cân bằng.'],
              ans: [true, true, true, false],
              sol: 'Tại $t = 0 \\Rightarrow x = 8\\cos 0 = 8\\text{ cm}$ (ở biên dương, không phải VTCB).',
            },
            {
              topic: 'Cơ học',
              prompt: 'Thả rơi tự do một vật từ độ cao $h = 45\\text{ m}$ (lấy $g = 10\\text{ m/s}^2$).',
              stmts: ['Thời gian rơi chạm đất là $t = 3\\text{ s}$.', 'Vận tốc khi chạm đất là $v = 30\\text{ m/s}$.', 'Quãng đường rơi trong giây đầu tiên là $5\\text{ m}$.', 'Vật nặng hơn sẽ rơi chạm đất sớm hơn trong chân không.'],
              ans: [true, true, true, false],
              sol: 'Trong chân không mọi vật rơi với cùng gia tốc $g$ (ý d sai).',
            },
          ],
          shorts: [
            { topic: 'Tính toán', prompt: 'Một vật có khối lượng $4\\text{ kg}$ chịu hợp lực $12\\text{ N}$. Tính gia tốc của vật (đơn vị: $\\text{m/s}^2$).', accepted: ['3'], num: 3, unit: 'm/s²', sol: '$a = F/m = 12/4 = 3\\text{ m/s}^2$.' },
            { topic: 'Ném ngang', prompt: 'Ném ngang một vật từ độ cao $20\\text{ m}$ với $v_0 = 15\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Tính tầm bay xa $L$ (đơn vị: $\\text{m}$).', accepted: ['30'], num: 30, unit: 'm', sol: '$t = \\sqrt{2h/g} = 2\\text{ s} \\Rightarrow L = v_0 t = 30\\text{ m}$.' },
            { topic: 'Sóng cơ', prompt: 'Một sóng truyền trên mặt nước với tốc độ $120\\text{ cm/s}$ và tần số $20\\text{ Hz}$. Tính bước sóng $\\lambda$ (đơn vị: $\\text{cm}$).', accepted: ['6'], num: 6, unit: 'cm', sol: '$\\lambda = v/f = 120/20 = 6\\text{ cm}$.' },
            { topic: 'VDC', prompt: 'Giao thoa 2 nguồn cùng pha cách nhau $S_1S_2 = 15\\text{ cm}$, bước sóng $\\lambda = 4\\text{ cm}$. Trên đoạn $S_1S_2$ có bao nhiêu điểm cực đại giao thoa?', accepted: ['7'], num: 7, sol: '$-15/4 < k < 15/4 \\iff -3{,}75 < k < 3{,}75 \\Rightarrow k \\in \\{-3..3\\}$ có $7$ cực đại.' },
          ],
        }),
      )
      return
    }

    if (isChem) {
      exams.push(
        buildPeriodicExam({
          id: `exam-l${item.grade}-${item.key}`,
          slug: `hoa-hoc-${item.grade}-${item.key}`,
          title: item.title,
          grade: item.grade,
          subjectCode: 'HOA_HOC_THPT',
          period: item.period,
          duration: 50,
          extraTags: ['Hóa học THPT', item.topicLabel],
          mcqs: [
            { topic: item.topicLabel, prompt: 'Số oxi hóa của lưu huỳnh ($\\ce{S}$) trong phân tử $\\ce{H2SO4}$ là:', opts: ['$+6$', '$+4$', '$-2$', '$+2$'], sol: '$2(+1) + x + 4(-2) = 0 \\Rightarrow x = +6$.' },
            { topic: item.topicLabel, prompt: 'Phản ứng tỏa nhiệt có biến thiên enthalpy chuẩn $\\Delta_r H^\\circ_{298}$ mang dấu:', opts: ['Âm ($\\Delta_r H < 0$)', 'Dương ($\\Delta_r H > 0$)', 'Bằng $0$', 'Không xác định'], sol: 'Tỏa nhiệt $\\Delta H < 0$; thu nhiệt $\\Delta H > 0$.' },
            { topic: item.topicLabel, prompt: 'Tên gọi IUPAC của $\\ce{CH3-CH2-OH}$ là:', opts: ['Ethanol', 'Methanol', 'Propan-1-ol', 'Ethanal'], sol: 'Mạch 2 C no gắn nhóm –OH → Ethanol.' },
            { topic: item.topicLabel, prompt: 'Thuốc thử phân biệt trực tiếp dung dịch Glucose và Glycerol là:', opts: ['Thuốc thử Tollens ($\\ce{AgNO3/NH3}$ đun nóng)', '$\\ce{Cu(OH)2}$ ở nhiệt độ thường', 'Quỳ tím', 'Nước cất'], sol: 'Cả hai đều hòa tan $\\ce{Cu(OH)2}$ tạo dung dịch xanh lam, nhưng chỉ Glucose tráng gương!' },
            { topic: item.topicLabel, prompt: 'Phản ứng giữa axit carboxylic và alcohol có $\\ce{H2SO4}$ đặc xúc tác tạo ra:', opts: ['Ester và nước', 'Muối và khí $\\ce{H2}$', 'Aldehyde', 'Alkene'], sol: 'Phản ứng ester hóa thuận nghịch: $\\ce{RCOOH + R\'OH <=> RCOOR\' + H2O}$.' },
            { topic: item.topicLabel, prompt: 'Cấu hình electron của nguyên tử Sodium ($\\ce{Na}, Z = 11$) là:', opts: ['$1s^2 2s^2 2p^6 3s^1$', '$1s^2 2s^2 2p^6 3s^2$', '$1s^2 2s^2 2p^5$', '$1s^2 2s^2 2p^6 3p^1$'], sol: '$Z = 11 \\Rightarrow [\\text{Ne}]\\,3s^1$.' },
          ],
          tfs: [
            {
              topic: item.topicLabel,
              prompt: 'Xét ester đơn chức no mạch hở methyl acetate ($\\ce{CH3COOCH3}, M = 74$).',
              stmts: ['Công thức phân tử của methyl acetate là $\\ce{C3H6O2}$.', 'Thủy phân hoàn toàn trong $\\ce{NaOH}$ thu được $\\ce{CH3COONa}$ và $\\ce{CH3OH}$.', 'Phổ IR của methyl acetate có peak nhọn vùng $1740\\text{ cm}^{-1}$.', 'Methyl acetate tan vô hạn trong nước.'],
              ans: [true, true, true, false],
              sol: 'Ester rất ít tan trong nước và nhẹ hơn nước nên nổi lên trên (ý d sai).',
            },
            {
              topic: 'Cân bằng & Dung dịch',
              prompt: 'Xét dung dịch $\\ce{HCl}$ nồng độ $0{,}01\\text{ M}$ ở $25^\\circ\\text{C}$.',
              stmts: ['$\\ce{HCl}$ là chất điện li mạnh, phân li hoàn toàn.', 'Nồng độ $[\\ce{H+}] = 10^{-2}\\text{ M}$.', 'Giá trị $\\text{pH}$ của dung dịch bằng $2$.', 'Dung dịch làm phenolphthalein hóa hồng đậm.'],
              ans: [true, true, true, false],
              sol: 'Môi trường axit (pH = 2) không làm đổi màu phenolphthalein (ý d sai).',
            },
          ],
          shorts: [
            { topic: 'Mol & Khối lượng', prompt: 'Đun nóng $14{,}8\\text{ g}$ methyl acetate ($M = 74$) với $\\ce{NaOH}$ dư. Tính khối lượng muối $\\ce{CH3COONa}$ ($M = 82$) thu được (gam).', accepted: ['16.4', '16,4'], num: 16.4, unit: 'g', sol: '$n = 14{,}8/74 = 0{,}2\\text{ mol} \\Rightarrow m = 0{,}2 \\cdot 82 = 16{,}4\\text{ g}$.' },
            { topic: 'Tráng gương', prompt: 'Cho $36\\text{ g}$ glucose ($M = 180$) tráng gương hoàn toàn. Tính khối lượng bạc Ag ($M = 108$) kết tủa (gam).', accepted: ['43.2', '43,2'], num: 43.2, unit: 'g', sol: '$n_{\\text{glu}} = 0{,}2 \\Rightarrow n_{\\ce{Ag}} = 0{,}4 \\Rightarrow m = 43{,}2\\text{ g}$.' },
            { topic: 'Chuẩn độ', prompt: 'Trung hòa $25\\text{ mL}$ dung dịch $\\ce{HCl}\\ 0{,}2\\text{ M}$ cần vừa đủ bao nhiêu mL dung dịch $\\ce{NaOH}\\ 0{,}1\\text{ M}$?', accepted: ['50'], num: 50, unit: 'mL', sol: '$V_{\\ce{NaOH}} = \\dfrac{25 \\cdot 0{,}2}{0{,}1} = 50\\text{ mL}$.' },
            { topic: 'VDC Hóa học', prompt: 'Tổng số đồng phân ester ứng với công thức phân tử $\\ce{C4H8O2}$ là bao nhiêu?', accepted: ['4'], num: 4, sol: '4 đồng phân: $\\ce{HCOOC3H7}$ (2), $\\ce{CH3COOC2H5}$ (1), $\\ce{C2H5COOCH3}$ (1).' },
          ],
        }),
      )
      return
    }

    // Toán THPT (10, 11, 12) chuẩn CV 7991
    exams.push(
      buildPeriodicExam({
        id: `exam-l${item.grade}-${item.key}`,
        slug: `toan-lop-${item.grade}-${item.key}`,
        title: item.title,
        grade: item.grade,
        subjectCode: 'TOAN_THPT',
        period: item.period,
        duration: item.period === 'Kiểm tra Chương' ? 45 : 90,
        extraTags: ['Toán THPT', item.topicLabel],
        mcqs: [
          { topic: item.topicLabel, prompt: item.grade === 10 ? `Tập nghiệm của bất phương trình $x^2 - ${n + 3}x + ${3 * n} \\le 0$ là:` : item.grade === 11 ? `Cho cấp số cộng có $u_1 = ${n}$, công sai $d = 3$. Số hạng $u_{10}$ bằng:` : `Đạo hàm của hàm số $y = x^3 - ${3 * n}x + 2$ là:`, opts: item.grade === 10 ? [`$[${Math.min(3, n)}; ${Math.max(3, n)}]$`, `$(-\\infty; ${Math.min(3, n)}]$`, `$[${Math.max(3, n)}; +\\infty)$`, `$\\mathbb{R}$`] : item.grade === 11 ? [`$${n + 27}$`, `$${n + 30}$`, `$${n + 24}$`, `$${3 * n + 10}$`] : [`$y' = 3x^2 - ${3 * n}$`, `$y' = 3x^2 + ${3 * n}$`, `$y' = x^2 - ${3 * n}$`, `$y' = 3x^2 - ${n}$`], sol: item.grade === 10 ? 'Tam thức hệ số $a = 1 > 0$ âm trong khoảng hai nghiệm (trong trái ngoài cùng).' : item.grade === 11 ? `$u_{10} = u_1 + 9d = ${n} + 27 = ${n + 27}$.` : `Áp dụng $(x^n)' = n x^{n-1} \\Rightarrow y' = 3x^2 - ${3 * n}$.` },
          { topic: item.topicLabel, prompt: item.grade === 10 ? `Trong mặt phẳng $Oxy$, vectơ $\\vec{u} = (${n}; ${n + 1})$ và $\\vec{v} = (2; -1)$ có tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng:` : item.grade === 11 ? `Nghiệm của phương trình $2^{x - 1} = ${2 ** n}$ là:` : `Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{2x + 1}{x - ${n}}$ là:`, opts: item.grade === 10 ? [`$${n - 1}$`, `$${3 * n + 1}$`, `$${n + 1}$`, `$${2 * n}$`] : item.grade === 11 ? [`$x = ${n + 1}$`, `$x = ${n - 1}$`, `$x = ${n}$`, `$x = ${2 * n}$`] : [`$x = ${n}$`, `$y = 2$`, `$x = -${n}$`, `$y = ${n}$`], sol: item.grade === 10 ? `$\\vec{u}\\cdot\\vec{v} = 2(${n}) - (${n + 1}) = ${n - 1}$.` : item.grade === 11 ? `$x - 1 = ${n} \\Rightarrow x = ${n + 1}$.` : `Nghiệm mẫu số $x - ${n} = 0 \\Rightarrow x = ${n}$.` },
          { topic: item.topicLabel, prompt: `Số cách chọn $2$ học sinh từ tổ gồm $${n + 5}$ học sinh đi thi STEM là:`, opts: [`$${((n + 5) * (n + 4)) / 2}$`, `$${(n + 5) * (n + 4)}$`, `$${2 * (n + 5)}$`, `$${n + 5}$`], sol: `$C^2_{${n + 5}} = \\dfrac{${n + 5} \\cdot ${n + 4}}{2} = ${((n + 5) * (n + 4)) / 2}$.` },
          { topic: 'Hàm số', prompt: `Giá trị lớn nhất của hàm số $y = -x^2 + ${2 * n}x + 1$ trên $\\mathbb{R}$ bằng:`, opts: [`$${n * n + 1}$`, `$${n}$`, `$${2 * n + 1}$`, `$1$`], sol: `Đỉnh Parabol $x = ${n} \\Rightarrow y_{\\max} = -${n}^2 + 2(${n})^2 + 1 = ${n * n + 1}$.` },
          { topic: 'Logarit / Lũy thừa', prompt: `Giá trị của $\\log_2(8 \\cdot 2^{${n}})$ bằng:`, opts: [`$${n + 3}$`, `$${3 * n}$`, `$${n + 8}$`, `$${2 * n + 3}$`], sol: `$\\log_2(2^{${n + 3}}) = ${n + 3}$.` },
          { topic: 'Hình học', prompt: `Thể tích khối chóp có diện tích đáy $B = ${3 * n}$ và chiều cao $h = 6$ bằng:`, opts: [`$${6 * n}$`, `$${18 * n}$`, `$${9 * n}$`, `$${3 * n}$`], sol: `$V = \\dfrac{1}{3} B h = \\dfrac{1}{3} \\cdot ${3 * n} \\cdot 6 = ${6 * n}$.` },
        ],
        tfs: [
          {
            topic: item.topicLabel,
            prompt: 'Cho hàm số $f(x) = x^3 - 3x + 2$. Xét tính Đúng / Sai của 4 mệnh đề:',
            stmts: ['$f\'(x) = 3x^2 - 3$.', 'Hàm số đạt cực đại tại $x = -1$ với $y_{\\text{CĐ}} = 4$.', 'Hàm số nghịch biến trên khoảng $(-1; 1)$.', 'Đồ thị hàm số cắt trục hoành tại 3 điểm phân biệt.'],
            ans: [true, true, true, false],
            sol: '$x^3 - 3x + 2 = (x-1)^2(x+2) = 0$ chỉ có 2 nghiệm phân biệt $x=1$ (kép) và $x=-2$ (ý d sai).',
          },
          {
            topic: 'Tọa độ & Tích phân',
            prompt: `Trong không gian $Oxyz$, cho mặt cầu $(S): (x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 25$.`,
            stmts: ['Tâm mặt cầu là $I(1; -2; 3)$.', 'Bán kính mặt cầu $R = 5$.', 'Mặt cầu $(S)$ đi qua điểm $M(1; 3; 3)$.', 'Đường kính mặt cầu bằng $25$.'],
            ans: [true, true, true, false],
            sol: 'Đường kính $d = 2R = 10$, không phải $25$ (ý d sai).',
          },
        ],
        shorts: [
          { topic: 'Đại số / Giải tích', prompt: `Tính tích phân $I = \\int_0^{${n}} (2x + 1)\\,dx$.`, accepted: [String(n * n + n)], num: n * n + n, sol: `$I = \\left[x^2 + x\\right]_0^{${n}} = ${n * n + n}$.` },
          { topic: 'Hình học Oxyz / Oxy', prompt: `Tính khoảng cách từ điểm $A(3; 4)$ đến gốc tọa độ $O(0; 0)$ nhân với $${n}$.`, accepted: [String(5 * n)], num: 5 * n, sol: `$OA = \\sqrt{3^2 + 4^2} = 5 \\Rightarrow 5 \\cdot ${n} = ${5 * n}$.` },
          { topic: 'Xác suất', prompt: `Một lớp có 20 nam và 20 nữ. Chọn ngẫu nhiên 1 học sinh, xác suất chọn được học sinh nữ bằng bao nhiêu (số thập phân)?`, accepted: ['0.5', '0,5'], num: 0.5, sol: '$P = 20 / 40 = 0{,}5$.' },
          { topic: 'VDC 9–10đ', prompt: `Tìm giá trị lớn nhất của hàm số $y = x^3 - 3x + ${n + 2}$ trên đoạn $[-2; 2]$.`, accepted: [String(n + 4)], num: n + 4, sol: `Các điểm cần so sánh: $y(-2) = ${n}$, $y(-1) = ${n + 4}$, $y(1) = ${n}$, $y(2) = ${n + 4} \\Rightarrow \\max = ${n + 4}$.` },
        ],
      }),
    )
  })

  return exams
}

export const PERIODIC_EXAMS_PACK: ExamDefinition[] = [
  ...buildPrimaryPeriodicExams(), // 20 đề Tiểu học (L1-5: GK1, CK1, GK2, CK2)
  ...buildThcsPeriodicExams(),    // 20 đề THCS (L6-9: Chương, GK1, CK1 KHTN, GK2 Anh, CK2 Toán)
  ...buildThptPeriodicExams(),    // 20 đề THPT (L10-12: Chương, GK1, CK1, GK2, CK2, Lý, Hóa)
]
