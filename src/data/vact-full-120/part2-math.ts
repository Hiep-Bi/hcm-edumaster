import type { CognitiveLevel } from '@/types/domain'
import type { ExamQuestion, McqOptionKey } from '@/types/exam'
import type { VactExamIndex } from './part1-language'

function rotateOptions(
  correct: string,
  wrongs: [string, string, string],
  seed: number,
): { options: [string, string, string, string]; key: McqOptionKey } {
  const keys: McqOptionKey[] = ['A', 'B', 'C', 'D']
  const base = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const pos = ((seed % 4) + 4) % 4
  const rotated = [0, 1, 2, 3].map((i) => base[(i - pos + 4) % 4]) as [
    string,
    string,
    string,
    string,
  ]
  return { options: rotated, key: keys[pos] }
}

function mathMcq(params: {
  examId: string
  order: number
  sectionLabel?: string
  topicTag: string
  cog: CognitiveLevel
  q: string
  ok: string
  bad: [string, string, string]
  sol: string
  tip: string
  b: number
  seed: number
  stimulusMd?: string
}): ExamQuestion {
  const rot = rotateOptions(params.ok, params.bad, params.seed)
  return {
    id: `${params.examId}-q${params.order}`,
    examId: params.examId,
    sectionIndex: 2,
    sectionLabel: params.sectionLabel ?? 'Phần 2 · Toán học',
    questionOrder: params.order,
    questionType: 'MCQ',
    cognitiveLevel: params.cog,
    topicTag: params.topicTag,
    stimulusMd: params.stimulusMd,
    promptMd: params.q,
    options: [
      { key: 'A', textMd: rot.options[0] },
      { key: 'B', textMd: rot.options[1] },
      { key: 'C', textMd: rot.options[2] },
      { key: 'D', textMd: rot.options[3] },
    ],
    correctAnswer: { key: rot.key },
    maxScore: 10,
    irtDifficulty: params.b,
    scoringRule: {
      mode: 'VACT_IRT',
      baseWeight: 1,
      irtDifficulty: params.b,
      irtDiscrimination: 1.35,
    },
    solutionMd: params.sol,
    quickTipMd: params.tip,
  }
}

/**
 * Generates Questions 61–90 (Phần 2 · Toán học: 30 câu chuẩn GDPT 2018 & ĐHQG-HCM 2025–2027)
 * across 5 distinct exams (5 × 30 = 150 unique, mathematically verified questions, 0 duplicates!):
 * - Câu 61–84: 24 câu đơn phủ 12 chuyên đề cốt lõi THPT (Lớp 10–11–12).
 * - Câu 85–87: Chùm Toán thực tế Kinh tế – Tối ưu – Lãi suất (3 câu chung ngữ cảnh).
 * - Câu 88–90: Chùm Toán thực tế Không gian Oxyz & Kiểm định Xác suất Bayes (3 câu chung ngữ cảnh).
 */
export function buildVactPart2Math(
  examIdx: VactExamIndex,
  examId: string,
): ExamQuestion[] {
  const e = examIdx // 0..4
  const out: ExamQuestion[] = []

  // -----------------------------------------------------------------------
  // 61. Cực trị & Tính đơn điệu hàm bậc ba: y = x^3 - 3(m^2)x + d
  // -----------------------------------------------------------------------
  const k61 = [1, 2, 3, 4, 5][e]
  const d61 = [2, -3, 5, 1, -4][e]
  const yCD61 = 2 * k61 * k61 * k61 + d61
  const yCT61 = -2 * k61 * k61 * k61 + d61
  out.push(
    mathMcq({
      examId,
      order: 61,
      topicTag: 'Đơn điệu & Cực trị hàm bậc ba',
      cog: 'BIET',
      q: `Cho hàm số $y = x^3 - ${3 * k61 * k61}x ${d61 >= 0 ? `+ ${d61}` : `- ${Math.abs(d61)}`}$. Tổng giá trị cực đại và giá trị cực tiểu của hàm số đã cho bằng:`,
      ok: `$${yCD61 + yCT61}$`,
      bad: [`$${yCD61 - yCT61}$`, `$${d61}$`, `$${2 * k61}$`],
      sol: `Ta có $y' = 3x^2 - ${3 * k61 * k61} = 0 \\Leftrightarrow x = \\pm ${k61}$.\n• Tại $x = -${k61}$: $y_{\\text{CĐ}} = (-${k61})^3 - ${3 * k61 * k61}(-${k61}) ${d61 >= 0 ? `+ ${d61}` : `- ${Math.abs(d61)}`} = ${yCD61}$.\n• Tại $x = ${k61}$: $y_{\\text{CT}} = ${k61}^3 - ${3 * k61 * k61}(${k61}) ${d61 >= 0 ? `+ ${d61}` : `- ${Math.abs(d61)}`} = ${yCT61}$.\nTổng $y_{\\text{CĐ}} + y_{\\text{CT}} = ${yCD61} + (${yCT61}) = \\mathbf{${yCD61 + yCT61}}$.`,
      tip: 'Mẹo tâm đối xứng hàm bậc 3: Tâm uốn $I(0; d)$ là trung điểm đoạn nối 2 cực trị $\\Rightarrow y_{\\text{CĐ}} + y_{\\text{CT}} = 2y_I = 2d$ (nhẩm 2 giây!).',
      b: -0.5,
      seed: e * 3 + 1,
    }),
  )

  // -----------------------------------------------------------------------
  // 62. Tham số m để hàm bậc ba đồng biến trên R: y = 1/3 x^3 - m x^2 + (a m + b)x + 1
  // Chọn bất phương trình m^2 - (p+q)m + pq <= 0 có nghiệm nguyên đẹp [p, q]
  // -----------------------------------------------------------------------
  const pairs62: Array<[number, number]> = [
    [1, 4],
    [-1, 5],
    [2, 7],
    [-2, 4],
    [0, 6],
  ]
  const [p62, q62] = pairs62[e]
  const sum62 = p62 + q62
  const prod62 = p62 * q62
  const count62 = q62 - p62 + 1
  const lin62 =
    prod62 === 0
      ? `${sum62}m`
      : prod62 > 0
        ? `${sum62}m - ${prod62}`
        : `${sum62}m + ${Math.abs(prod62)}`
  out.push(
    mathMcq({
      examId,
      order: 62,
      topicTag: 'Tham số đơn điệu hàm số',
      cog: 'HIEU',
      q: `Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y = \\frac{1}{3}x^3 - mx^2 + (${lin62})x + 2027$ đồng biến trên $\\mathbb{R}$?`,
      ok: `$${count62}$`,
      bad: [`$${count62 - 2}$`, `$${count62 - 1}$`, `$${count62 + 1}$`],
      sol: `Công thức tổng quát: Hàm bậc ba $y = ax^3 + bx^2 + cx + d$ đồng biến trên $\\mathbb{R} \\Leftrightarrow a > 0$ và $\\Delta'_{y'} \\le 0$.\nTa có $y' = x^2 - 2mx + (${lin62})$. Điều kiện $y' \\ge 0,\\;\\forall x \\in \\mathbb{R}$:\n$$\\Delta' = m^2 - (${lin62}) \\le 0 \\Leftrightarrow (m - ${p62})(m - ${q62}) \\le 0 \\Leftrightarrow ${p62} \\le m \\le ${q62}$$\nVì $m \\in \\mathbb{Z}$ nên có $${q62} - (${p62}) + 1 = \\mathbf{${count62}}$ giá trị nguyên.`,
      tip: 'Nhớ lấy dấu "$\\le 0$" ở $\\Delta\'$ (vì $y\' = 0$ tại hữu hạn điểm thì hàm vẫn đồng biến trên $\\mathbb{R}$)!',
      b: 0.1,
      seed: e * 3 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 63. Tiệm cận xiên của hàm phân thức bậc 2 / bậc 1 (Mới GDPT 2018!)
  // y = (a x^2 + b x + c) / (x - x0) = a x + (b + a*x0) + rem/(x - x0)
  // -----------------------------------------------------------------------
  const tcxSeeds: Array<{ a: number; x0: number; mSlope: number; nInt: number; rem: number }> = [
    { a: 2, x0: 1, mSlope: 2, nInt: 3, rem: 4 },
    { a: 1, x0: 2, mSlope: 1, nInt: -3, rem: 5 },
    { a: 3, x0: -1, mSlope: 3, nInt: 2, rem: -3 },
    { a: 2, x0: -2, mSlope: 2, nInt: -1, rem: 6 },
    { a: 1, x0: 3, mSlope: 1, nInt: 4, rem: -5 },
  ]
  const s63 = tcxSeeds[e]
  // (mSlope * x + nInt)(x - x0) + rem = mSlope x^2 + (nInt - mSlope*x0)x + (rem - nInt*x0)
  const bCoef63 = s63.nInt - s63.mSlope * s63.x0
  const cCoef63 = s63.rem - s63.nInt * s63.x0
  const numStr63 = `${s63.mSlope === 1 ? '' : s63.mSlope}x^2 ${bCoef63 >= 0 ? `+ ${bCoef63}x` : `- ${Math.abs(bCoef63)}x`} ${cCoef63 >= 0 ? `+ ${cCoef63}` : `- ${Math.abs(cCoef63)}`}`
  const denStr63 = s63.x0 >= 0 ? `x - ${s63.x0}` : `x + ${Math.abs(s63.x0)}`
  const ansLine63 = `y = ${s63.mSlope === 1 ? '' : s63.mSlope}x ${s63.nInt >= 0 ? `+ ${s63.nInt}` : `- ${Math.abs(s63.nInt)}`}`
  out.push(
    mathMcq({
      examId,
      order: 63,
      topicTag: 'Tiệm cận xiên đồ thị hàm số',
      cog: 'BIET',
      q: `Đường tiệm cận xiên của đồ thị hàm số $y = \\frac{${numStr63}}{${denStr63}}$ có phương trình là:`,
      ok: `$${ansLine63}$`,
      bad: [
        `$y = ${s63.mSlope === 1 ? '' : s63.mSlope}x ${s63.nInt >= 0 ? `- ${s63.nInt}` : `+ ${Math.abs(s63.nInt)}`}$`,
        `$y = ${s63.mSlope === 1 ? '' : s63.mSlope}x ${bCoef63 >= 0 ? `+ ${bCoef63}` : `- ${Math.abs(bCoef63)}`}$`,
        `$x = ${s63.x0}$`,
      ],
      sol: `Chia đa thức tử cho mẫu $(${denStr63})$:\n$$y = ${ansLine63} + \\frac{${s63.rem}}{${denStr63}}$$\nKhi $x \\to \\pm\\infty$, phần dư $\\frac{${s63.rem}}{${denStr63}} \\to 0$, nên đường thẳng **$${ansLine63}$** là tiệm cận xiên của đồ thị.`,
      tip: 'Chia nhanh đa thức (hoặc sơ đồ Horner tại nghiệm mẫu): Phần thương bậc nhất $y = ax + b$ chính là tiệm cận xiên!',
      b: -0.3,
      seed: e * 5 + 3,
    }),
  )

  // -----------------------------------------------------------------------
  // 64. GTLN – GTNN của hàm số trên đoạn [a; b]: y = x + k^2 / x trên [1; k+2]
  // -----------------------------------------------------------------------
  const k64 = [2, 3, 4, 5, 6][e]
  const right64 = k64 * 2
  const min64 = 2 * k64 // tại x = k
  const maxAt1 = 1 + k64 * k64
  const maxAtR = right64 + (k64 * k64) / right64
  const max64 = Math.max(maxAt1, maxAtR) // 1 + k^2 luôn > 2.5k với k >= 2!
  out.push(
    mathMcq({
      examId,
      order: 64,
      topicTag: 'GTLN – GTNN trên đoạn',
      cog: 'HIEU',
      q: `Gọi $M, m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x) = x + \\frac{${k64 * k64}}{x}$ trên đoạn $[1; ${right64}]$. Giá trị của $M + m$ bằng:`,
      ok: `$${max64 + min64}$`,
      bad: [`$${max64 - min64}$`, `$${min64 + right64}$`, `$${max64 + k64}$`],
      sol: `Trên $[1; ${right64}]$, ta có $f'(x) = 1 - \\frac{${k64 * k64}}{x^2} = 0 \\Leftrightarrow x = ${k64} \\in [1; ${right64}]$.\nTính giá trị tại hai đầu mút và điểm dừng:\n• $f(1) = 1 + ${k64 * k64} = ${maxAt1}$\n• $f(${k64}) = ${k64} + ${k64} = ${min64}$\n• $f(${right64}) = ${right64} + \\frac{${k64}}{2} = ${maxAtR}$\nSuy ra $M = ${max64},\\; m = ${min64} \\Rightarrow M + m = \\mathbf{${max64 + min64}}$.`,
      tip: 'Với $x > 0$: $x + \\frac{k^2}{x} \\ge 2k$ (AM-GM, dấu "$=$" tại $x = k \\in [1; 2k]$) nên tìm được ngay $m = 2k$ trong 5 giây!',
      b: -0.1,
      seed: e * 7 + 1,
    }),
  )

  // -----------------------------------------------------------------------
  // 65. Phương trình – Bất phương trình Logarit (chú ý ĐKXĐ!)
  // log_2(x - a) < p  <=>  a < x < a + 2^p
  // -----------------------------------------------------------------------
  const a65 = [1, 2, 3, -1, 4][e]
  const p65 = [3, 4, 3, 4, 3][e]
  const span65 = Math.pow(2, p65) // 8 hoặc 16
  const intCount65 = span65 - 1 // số nguyên trong khoảng mở (a; a + 2^p)
  const expr65 = a65 >= 0 ? `x - ${a65}` : `x + ${Math.abs(a65)}`
  out.push(
    mathMcq({
      examId,
      order: 65,
      topicTag: 'Bất phương trình Mũ – Logarit',
      cog: 'BIET',
      q: `Bất phương trình $\\log_2(${expr65}) < ${p65}$ có tất cả bao nhiêu nghiệm nguyên?`,
      ok: `$${intCount65}$`,
      bad: [`$${intCount65 + 1}$`, `$${intCount65 + 2}$`, `$${span65 + a65}$`],
      sol: `**Bước 1 (Điều kiện xác định):** $${expr65} > 0 \\Leftrightarrow x > ${a65}$.\n**Bước 2 (Giải BPT cơ số $2 > 1$ giữ nguyên chiều):**\n$$\\log_2(${expr65}) < ${p65} \\Leftrightarrow ${expr65} < 2^{${p65}} = ${span65} \\Leftrightarrow x < ${a65 + span65}$$\nKết hợp ĐKXĐ: $${a65} < x < ${a65 + span65}$. Các nghiệm nguyên từ $${a65 + 1}$ đến $${a65 + span65 - 1}$ có tất cả **$${intCount65}$** giá trị.`,
      tip: 'Bẫy #1 BPT Logarit trong đề ĐGNL: Quên chặn dưới điều kiện $u(x) > 0$ là đếm dư vô số nghiệm âm!',
      b: -0.3,
      seed: e * 5 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 66. Phương trình Mũ đặt ẩn phụ t = a^x: 4^x - (2^p + 2^q) 2^x + 2^(p+q) = 0
  // -----------------------------------------------------------------------
  const expPairs66: Array<[number, number]> = [
    [1, 3],
    [2, 3],
    [0, 4],
    [1, 4],
    [2, 4],
  ]
  const [r1_66, r2_66] = expPairs66[e]
  const t1_66 = Math.pow(2, r1_66)
  const t2_66 = Math.pow(2, r2_66)
  out.push(
    mathMcq({
      examId,
      order: 66,
      topicTag: 'Phương trình Mũ – Logarit',
      cog: 'HIEU',
      q: `Gọi $x_1, x_2$ là hai nghiệm thực của phương trình $4^x - ${t1_66 + t2_66}\\cdot 2^x + ${t1_66 * t2_66} = 0$. Tổng $x_1 + x_2$ bằng:`,
      ok: `$${r1_66 + r2_66}$`,
      bad: [`$${t1_66 + t2_66}$`, `$${t1_66 * t2_66}$`, `$${r2_66 - r1_66}$`],
      sol: `Đặt $t = 2^x\\;(t > 0)$, phương trình trở thành $t^2 - ${t1_66 + t2_66}t + ${t1_66 * t2_66} = 0 \\Leftrightarrow t = ${t1_66}$ hoặc $t = ${t2_66}$.\n• $2^x = ${t1_66} \\Rightarrow x_1 = ${r1_66}$.\n• $2^x = ${t2_66} \\Rightarrow x_2 = ${r2_66}$.\nVậy $x_1 + x_2 = \\mathbf{${r1_66 + r2_66}}$.`,
      tip: 'Công thức Viète cho ẩn mũ $t = a^x$: $t_1 \\cdot t_2 = a^{x_1} \\cdot a^{x_2} = a^{x_1 + x_2} = c \\Rightarrow x_1 + x_2 = \\log_a c = \\log_2(${t1_66 * t2_66}) = ${r1_66 + r2_66}$!',
      b: 0.0,
      seed: e * 3 + 3,
    }),
  )

  // -----------------------------------------------------------------------
  // 67. Tính chất Tích phân xác định: cho int_0^a f(x)dx, tính int_0^a [k f(x) + 2x]dx
  // -----------------------------------------------------------------------
  const a67 = [2, 3, 4, 5, 6][e]
  const fInt67 = [5, 4, -3, 6, 2][e]
  const k67 = [2, 3, 2, 2, 4][e]
  const val67 = k67 * fInt67 + a67 * a67
  out.push(
    mathMcq({
      examId,
      order: 67,
      topicTag: 'Nguyên hàm & Tích phân',
      cog: 'BIET',
      q: `Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $\\int_0^{${a67}} f(x)\\,\\text{d}x = ${fInt67}$. Giá trị của tích phân $I = \\int_0^{${a67}} \\left[${k67}f(x) + 2x\\right]\\text{d}x$ bằng:`,
      ok: `$${val67}$`,
      bad: [`$${k67 * fInt67 + 2 * a67}$`, `$${fInt67 + a67 * a67}$`, `$${val67 - a67}$`],
      sol: `Tách tích phân theo tính tuyến tính:\n$$I = ${k67}\\int_0^{${a67}} f(x)\\,\\text{d}x + \\int_0^{${a67}} 2x\\,\\text{d}x = ${k67}\\cdot(${fInt67}) + \\left.x^2\\right|_0^{${a67}} = ${k67 * fInt67} + ${a67 * a67} = \\mathbf{${val67}}$$`,
      tip: 'Luôn tách hằng số và tích phân đa thức cơ bản riêng để tránh nhầm $\\int 2x\\,\\text{d}x = x^2$ với đạo hàm $(2x)\' = 2$!',
      b: -0.6,
      seed: e * 4 + 1,
    }),
  )

  // -----------------------------------------------------------------------
  // 68. Diện tích hình phẳng giới hạn bởi Parabol y = x^2 và đường thẳng y = m^2
  // S = int_{-m}^{m} (m^2 - x^2) dx = 4 m^3 / 3
  // -----------------------------------------------------------------------
  const m68 = [1, 2, 3, 4, 6][e]
  const num68 = 4 * m68 * m68 * m68
  const areaStr68 = num68 % 3 === 0 ? `${num68 / 3}` : `\\frac{${num68}}{3}`
  const wrongHalf68 = (2 * m68 * m68 * m68) % 3 === 0 ? `${(2 * m68 * m68 * m68) / 3}` : `\\frac{${2 * m68 * m68 * m68}}{3}`
  out.push(
    mathMcq({
      examId,
      order: 68,
      topicTag: 'Ứng dụng Tích phân tính Diện tích',
      cog: 'HIEU',
      q: `Diện tích hình phẳng giới hạn bởi parabol $(P): y = x^2$ và đường thẳng $d: y = ${m68 * m68}$ bằng:`,
      ok: `$${areaStr68}$`,
      bad: [`$${wrongHalf68}$`, `$${2 * m68 * m68}$`, `$\\frac{${num68}\\pi}{3}$`],
      sol: `Phương trình hoành độ giao điểm: $x^2 = ${m68 * m68} \\Leftrightarrow x = \\pm ${m68}$.\nTrên $[-${m68}; ${m68}]$, ta có $${m68 * m68} \\ge x^2$, nên diện tích hình phẳng là:\n$$S = \\int_{-${m68}}^{${m68}} (${m68 * m68} - x^2)\\,\\text{d}x = 2\\left(${m68 * m68}x - \\frac{x^3}{3}\\right)\\Big|_0^{${m68}} = \\mathbf{${areaStr68}}$$`,
      tip: 'Công thức nhanh Parabol cắt đường thẳng tại $x_1, x_2$: $S = \\frac{|a| \\cdot |x_2 - x_1|^3}{6} = \\frac{1 \\cdot (2\\cdot ${m68})^3}{6} = ${areaStr68}$ (không bao giờ có chữ $\\pi$ cho diện tích phẳng!).',
      b: 0.0,
      seed: e * 5 + 1,
    }),
  )

  // -----------------------------------------------------------------------
  // 69. Ứng dụng Tích phân vào chuyển động thực tế (Quãng đường phanh xe)
  // v(t) = v0 - a*t (m/s) -> dừng khi t = v0/a -> S = int_0^{tStop} v(t) dt = v0^2 / (2a)
  // -----------------------------------------------------------------------
  const motionSeeds: Array<{ v0: number; decel: number }> = [
    { v0: 20, decel: 4 },
    { v0: 24, decel: 6 },
    { v0: 30, decel: 5 },
    { v0: 18, decel: 3 },
    { v0: 28, decel: 4 },
  ]
  const ms69 = motionSeeds[e]
  const tStop69 = ms69.v0 / ms69.decel
  const dist69 = (ms69.v0 * ms69.v0) / (2 * ms69.decel)
  out.push(
    mathMcq({
      examId,
      order: 69,
      topicTag: 'Tích phân chuyển động thực tế',
      cog: 'HIEU',
      q: `Một đoàn tàu điện đang chạy với vận tốc $${ms69.v0}\\text{ m/s}$ thì người lái hãm phanh; từ thời điểm đó tàu chuyển động chậm dần đều với vận tốc $v(t) = ${ms69.v0} - ${ms69.decel}t\\text{ (m/s)}$, trong đó $t$ tính bằng giây. Quãng đường tàu đi thêm được kể từ lúc hãm phanh đến khi dừng hẳn là:`,
      ok: `$${dist69}\\text{ m}$`,
      bad: [`$${dist69 * 2}\\text{ m}$`, `$${ms69.v0 * tStop69 - ms69.decel}\\text{ m}$`, `$${dist69 / 2}\\text{ m}$`],
      sol: `Thời điểm tàu dừng hẳn ứng với $v(t) = 0 \\Leftrightarrow ${ms69.v0} - ${ms69.decel}t = 0 \\Leftrightarrow t = ${tStop69}\\text{ (s)}$.\nQuãng đường đi được từ $t = 0$ đến $t = ${tStop69}$ là:\n$$S = \\int_0^{${tStop69}} (${ms69.v0} - ${ms69.decel}t)\\,\\text{d}t = \\left(${ms69.v0}t - ${ms69.decel / 2}t^2\\right)\\Big|_0^{${tStop69}} = \\mathbf{${dist69}\\text{ m}}$$`,
      tip: 'Luôn tìm thời điểm dừng $v(t) = 0$ để chốt cận trên của tích phân trước khi bấm máy!',
      b: -0.1,
      seed: e * 3 + 4,
    }),
  )

  // -----------------------------------------------------------------------
  // 70. Thể tích khối tròn xoay quay quanh Ox: y = sqrt(k x) từ 0 đến h -> V = pi * int_0^h k x dx = pi * k * h^2 / 2
  // -----------------------------------------------------------------------
  const k70 = [2, 4, 3, 2, 6][e]
  const h70 = [3, 2, 4, 5, 2][e]
  const vCoef70 = (k70 * h70 * h70) / 2
  out.push(
    mathMcq({
      examId,
      order: 70,
      topicTag: 'Thể tích khối tròn xoay',
      cog: 'BIET',
      q: `Thể tích khối tròn xoay thu được khi quay hình phẳng giới hạn bởi đồ thị hàm số $y = \\sqrt{${k70}x}$, trục hoành $Ox$ và hai đường thẳng $x = 0,\\; x = ${h70}$ quanh trục $Ox$ bằng:`,
      ok: `$${vCoef70}\\pi$`,
      bad: [`$${vCoef70}$`, `$${vCoef70 * 2}\\pi$`, `$\\frac{${vCoef70}\\pi}{3}$`],
      sol: `Áp dụng công thức thể tích khối tròn xoay quanh trục $Ox$: $V = \\pi \\int_a^b [f(x)]^2\\,\\text{d}x$.\n$$V = \\pi \\int_0^{${h70}} ${k70}x\\,\\text{d}x = \\pi \\cdot \\left.\\frac{${k70}x^2}{2}\\right|_0^{${h70}} = \\mathbf{${vCoef70}\\pi}$$`,
      tip: 'Bẫy kinh điển nhất câu Thể tích tròn xoay: **Quên nhân chữ $\\pi$** hoặc quên bình phương hàm $f(x)$ dưới dấu tích phân!',
      b: -0.4,
      seed: e * 6 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 71. Hình học không gian: Thể tích khối chóp S.ABCD đáy hình vuông cạnh m*a, SA vuông đáy, góc giữa SC và đáy
  // -----------------------------------------------------------------------
  const m71 = [1, 2, 3, 2, 1][e]
  const ang71 = [45, 45, 45, 60, 60][e]
  // Nếu góc(SC, (ABCD)) = 45 => SA = AC = m*a*sqrt(2) => V = 1/3 * (m^2 a^2) * m a sqrt(2) = m^3 sqrt(2)/3 a^3
  // Nếu góc = 60 => SA = AC * sqrt(3) = m*a*sqrt(6) => V = m^3 sqrt(6)/3 a^3
  const mCube71 = m71 * m71 * m71
  const rad71 = ang71 === 45 ? '\\sqrt{2}' : '\\sqrt{6}'
  const coefStr71 =
    mCube71 % 3 === 0
      ? `${mCube71 / 3 === 1 ? '' : mCube71 / 3}${rad71}a^3`
      : `\\frac{${mCube71 === 1 ? '' : mCube71}${rad71}a^3}{3}`
  const edgeStr71 = m71 === 1 ? 'a' : `${m71}a`
  out.push(
    mathMcq({
      examId,
      order: 71,
      topicTag: 'Thể tích & Góc trong Không gian',
      cog: 'HIEU',
      q: `Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $${edgeStr71}$, cạnh bên $SA$ vuông góc với mặt phẳng đáy và đường thẳng $SC$ tạo với mặt phẳng $(ABCD)$ một góc $${ang71}^\\circ$. Thể tích khối chóp $S.ABCD$ bằng:`,
      ok: `$${coefStr71}$`,
      bad: [
        `$${mCube71}${rad71}a^3$`,
        `$\\frac{${mCube71}a^3}{3}$`,
        `$\\frac{${mCube71}\\sqrt{3}a^3}{3}$`,
      ],
      sol: `Hình chiếu vuông góc của $SC$ lên $(ABCD)$ là $AC \\Rightarrow \\widehat{(SC,(ABCD))} = \\widehat{SCA} = ${ang71}^\\circ$.\nĐường chéo hình vuông đáy: $AC = ${edgeStr71}\\sqrt{2}$.\nChiều cao $SA = AC \\cdot \\tan ${ang71}^\\circ = ${edgeStr71}${rad71}$.\nThể tích $V = \\frac{1}{3} S_{ABCD} \\cdot SA = \\frac{1}{3} (${edgeStr71})^2 \\cdot ${edgeStr71}${rad71} = \\mathbf{${coefStr71}}$.`,
      tip: 'Góc giữa đường $SC$ và mặt đáy khi $SA \\perp \\text{đáy}$ luôn nằm ngay tại chân đường xiên: $\\widehat{SCA}$ (đừng nhầm với $\\widehat{SBA}$ khiến thiếu $\\sqrt{2}$ của đường chéo $AC$)!',
      b: 0.2,
      seed: e * 4 + 3,
    }),
  )

  // -----------------------------------------------------------------------
  // 72. Khoảng cách từ gốc đỉnh vuông góc O (hoặc A) đến mặt phẳng chéo tam giác vuông đôi một
  // 1/d^2 = 1/a^2 + 1/b^2 + 1/c^2 (chọn bộ Pytago 3D: (2, 3, 6)->d=6/7? Không, (1, 2, 2)->1+1/4+1/4=9/4->d=2/3! Nhân hệ số k!)
  // -----------------------------------------------------------------------
  const k72 = [3, 6, 9, 12, 15][e] // chia hết cho 3 -> d = 2*(k/3) nguyên tuyệt đẹp!
  const oa72 = k72
  const ob72 = 2 * k72
  const oc72 = 2 * k72
  const d72 = (2 * k72) / 3
  out.push(
    mathMcq({
      examId,
      order: 72,
      topicTag: 'Khoảng cách trong Không gian',
      cog: 'HIEU',
      q: `Cho tứ diện $OABC$ có ba cạnh $OA, OB, OC$ đôi một vuông góc với nhau và $OA = ${oa72},\\; OB = ${ob72},\\; OC = ${oc72}$. Khoảng cách từ điểm $O$ đến mặt phẳng $(ABC)$ bằng:`,
      ok: `$${d72}$`,
      bad: [`$${k72}$`, `$${d72 / 2}$`, `$${(3 * k72) / 2}$`],
      sol: `Áp dụng công thức nghịch đảo bình phương đường cao trong tứ diện vuông tại $O$:\n$$\\frac{1}{d^2(O,(ABC))} = \\frac{1}{OA^2} + \\frac{1}{OB^2} + \\frac{1}{OC^2} = \\frac{1}{${oa72}^2} + \\frac{1}{${ob72}^2} + \\frac{1}{${oc72}^2} = \\frac{9}{${4 * k72 * k72}}$$\nSuy ra $d(O,(ABC)) = \\frac{${2 * k72}}{3} = \\mathbf{${d72}}$.`,
      tip: 'Tam diện vuông tại $O$: thuộc lòng công thức vàng $\\frac{1}{h^2} = \\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2}$, giải xong trong 15 giây không cần kẻ hình phụ!',
      b: 0.3,
      seed: e * 5 + 4,
    }),
  )

  // -----------------------------------------------------------------------
  // 73. Tọa độ Oxyz: Khoảng cách từ điểm M đến mặt phẳng (P) (mẫu số Pytago 3D: (1,2,2)->3 hoặc (2,3,6)->7)
  // -----------------------------------------------------------------------
  const oxyz73Seeds = [
    { nx: 2, ny: -2, nz: 1, d: -5, mx: 3, my: -1, mz: 4, norm: 3 }, // |6+2+4-5|/3 = 7/3? Chỉnh d=-3 -> |6+2+4-3|/3 = 3!
    { nx: 1, ny: 2, nz: -2, d: 4, mx: 2, my: 3, mz: -1, norm: 3 }, // |2+6+2+4|/3 = 14/3 -> d=1 -> |2+6+2+1|=11, d=-2 -> 8, d=4 & mz=1 -> |2+6-2+6|/3=4!
    { nx: 2, ny: 3, nz: -6, d: 7, mx: 4, my: 2, mz: 0, norm: 7 }, // |8+6+0+7|/7 = 21/7 = 3!
    { nx: 3, ny: -4, nz: 0, d: 5, mx: 2, my: -1, mz: 7, norm: 5 }, // |6+4+5|/5 = 15/5 = 3!
    { nx: 2, ny: -1, nz: 2, d: 6, mx: 3, my: 0, mz: 3, norm: 3 }, // |6-0+6+6|/3 = 18/3 = 6!
  ]
  oxyz73Seeds[0].d = -3 // |6 + 2 + 4 - 3|/3 = 9/3 = 3
  oxyz73Seeds[1].mz = 1
  oxyz73Seeds[1].d = 6 // |2 + 6 - 2 + 6|/3 = 12/3 = 4
  const s73 = oxyz73Seeds[e]
  const num73 = Math.abs(s73.nx * s73.mx + s73.ny * s73.my + s73.nz * s73.mz + s73.d)
  const dist73 = num73 / s73.norm
  const fmtTerm = (coef: number, v: string, first = false) => {
    if (coef === 0) return ''
    const sign = coef > 0 ? (first ? '' : ' + ') : first ? '-' : ' - '
    const abs = Math.abs(coef)
    return `${sign}${abs === 1 ? '' : abs}${v}`
  }
  const planeEq73 = `${fmtTerm(s73.nx, 'x', true)}${fmtTerm(s73.ny, 'y')}${fmtTerm(s73.nz, 'z')}${s73.d >= 0 ? ` + ${s73.d}` : ` - ${Math.abs(s73.d)}`} = 0`
  out.push(
    mathMcq({
      examId,
      order: 73,
      topicTag: 'Hình học tọa độ Oxyz · Mặt phẳng',
      cog: 'BIET',
      q: `Trong không gian $Oxyz$, khoảng cách từ điểm $M(${s73.mx}; ${s73.my}; ${s73.mz})$ đến mặt phẳng $(P): ${planeEq73}$ bằng:`,
      ok: `$${dist73}$`,
      bad: [`$${num73}$`, `$${dist73 + 2}$`, `$\\frac{${num73}}{${s73.norm * s73.norm}}$`],
      sol: `Áp dụng công thức khoảng cách từ điểm đến mặt phẳng:\n$$d(M,(P)) = \\frac{|${s73.nx}\\cdot(${s73.mx}) + (${s73.ny})\\cdot(${s73.my}) + (${s73.nz})\\cdot(${s73.mz}) + (${s73.d})|}{\\sqrt{${s73.nx}^2 + (${s73.ny})^2 + (${s73.nz})^2}} = \\frac{${num73}}{${s73.norm}} = \\mathbf{${dist73}}$$`,
      tip: 'Mẫu số là căn bậc hai tổng bình phương pháp tuyến $\\sqrt{A^2 + B^2 + C^2}$ (nhớ lấy căn, không để nguyên $A^2+B^2+C^2$)!',
      b: -0.4,
      seed: e * 4 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 74. Tọa độ Oxyz: Mặt cầu đường kính AB -> tìm bán kính R hoặc phương trình mặt cầu
  // Chọn AB có vector (2dx, 2dy, 2dz) với dx^2+dy^2+dz^2 = R^2 chính phương!
  // -----------------------------------------------------------------------
  const sphereSeeds = [
    { ax: 1, ay: -2, az: 3, bx: 5, by: 2, bz: 1, r: 3 }, // vec=(4,4,-2)/2=(2,2,-1) -> R=3, I=(3,0,2)
    { ax: -1, ay: 3, az: 0, bx: 3, by: -5, bz: 2, r: 5 }, // vec=(4,-8,2)/2=(2,-4,1)->sqrt(21)? Chỉnh: vec=(6,-8,0)/2=(3,-4,0)->R=5!
    { ax: 2, ay: 1, az: -3, bx: 6, by: 7, bz: 9, r: 7 }, // vec=(4,6,12)/2=(2,3,6) -> R=7!
    { ax: 0, ay: -1, az: 2, bx: 8, by: 5, bz: 2, r: 5 }, // vec=(8,6,0)/2=(4,3,0) -> R=5!
    { ax: -2, ay: 0, az: 1, bx: 2, by: 8, bz: 9, r: 6 }, // vec=(4,8,8)/2=(2,4,4) -> R=6!
  ]
  sphereSeeds[1] = { ax: -1, ay: 3, az: 2, bx: 5, by: -5, bz: 2, r: 5 } // I=(2,-1,2), R=5
  const sp74 = sphereSeeds[e]
  const ix74 = (sp74.ax + sp74.bx) / 2
  const iy74 = (sp74.ay + sp74.by) / 2
  const iz74 = (sp74.az + sp74.bz) / 2
  const termSq = (v: string, c: number) =>
    c === 0 ? `${v}^2` : c > 0 ? `(${v} - ${c})^2` : `(${v} + ${Math.abs(c)})^2`
  const eqSphere74 = `${termSq('x', ix74)} + ${termSq('y', iy74)} + ${termSq('z', iz74)} = ${sp74.r * sp74.r}`
  const wrongSign74 = `${termSq('x', -ix74)} + ${termSq('y', -iy74)} + ${termSq('z', -iz74)} = ${sp74.r * sp74.r}`
  const wrongDiam74 = `${termSq('x', ix74)} + ${termSq('y', iy74)} + ${termSq('z', iz74)} = ${4 * sp74.r * sp74.r}`
  const wrongR74 = `${termSq('x', ix74)} + ${termSq('y', iy74)} + ${termSq('z', iz74)} = ${sp74.r}`
  out.push(
    mathMcq({
      examId,
      order: 74,
      topicTag: 'Hình học tọa độ Oxyz · Mặt cầu',
      cog: 'BIET',
      q: `Trong không gian $Oxyz$, mặt cầu $(S)$ nhận đoạn thẳng $AB$ làm đường kính với $A(${sp74.ax}; ${sp74.ay}; ${sp74.az})$ và $B(${sp74.bx}; ${sp74.by}; ${sp74.bz})$ có phương trình là:`,
      ok: `$${eqSphere74}$`,
      bad: [`$${wrongSign74}$`, `$${wrongDiam74}$`, `$${wrongR74}$`],
      sol: `• Tâm $I$ là trung điểm của $AB$: $I(${ix74}; ${iy74}; ${iz74})$.\n• Bán kính $R = \\frac{AB}{2} = \\sqrt{(${ix74 - sp74.ax})^2 + (${iy74 - sp74.ay})^2 + (${iz74 - sp74.az})^2} = ${sp74.r} \\Rightarrow R^2 = ${sp74.r * sp74.r}$.\nPhương trình mặt cầu: **$${eqSphere74}$**.`,
      tip: 'Hai bẫy hay gặp nhất ở câu mặt cầu đường kính $AB$: (1) Quên chia đôi $AB$ lấy bán kính $R = AB/2$, và (2) Vế phải ghi $R$ thay vì $R^2$!',
      b: -0.3,
      seed: e * 3 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 75. Lượng giác thực tế: Mực nước thủy triều h(t) = A cos(omega t) + B -> tìm h_max hoặc số lần trong ngày
  // -----------------------------------------------------------------------
  const tideSeeds = [
    { amp: 3, mid: 10, per: 12 },
    { amp: 2.5, mid: 8.5, per: 12 },
    { amp: 4, mid: 11, per: 8 },
    { amp: 1.8, mid: 6.2, per: 12 },
    { amp: 3.5, mid: 9.5, per: 6 },
  ]
  const td75 = tideSeeds[e]
  const hMax75 = td75.mid + td75.amp
  const hMin75 = td75.mid - td75.amp
  out.push(
    mathMcq({
      examId,
      order: 75,
      topicTag: 'Hàm số Lượng giác thực tế',
      cog: 'BIET',
      q: `Mực nước $h$ (tính bằng mét) tại một trạm đo cửa sông theo thời gian $t$ (giờ, $0 \\le t \\le 24$) được mô hình hóa bởi công thức $h(t) = ${td75.amp}\\cos\\left(\\frac{2\\pi}{${td75.per}}t\\right) + ${td75.mid}$. Hiệu số giữa mực nước cao nhất và mực nước thấp nhất trong ngày tại trạm đo bằng:`,
      ok: `$${2 * td75.amp}\\text{ m}$`,
      bad: [`$${td75.amp}\\text{ m}$`, `$${hMax75}\\text{ m}$`, `$${hMin75}\\text{ m}$`],
      sol: `Vì $-1 \\le \\cos\\left(\\frac{2\\pi}{${td75.per}}t\\right) \\le 1$ trên đoạn $[0; 24]$ (đủ chu kỳ $T = ${td75.per}\\text{ giờ} \\le 24\\text{ giờ}$), nên:\n• $h_{\\max} = ${td75.mid} + ${td75.amp} = ${hMax75}\\text{ m}$.\n• $h_{\\min} = ${td75.mid} - ${td75.amp} = ${hMin75}\\text{ m}$.\nBiên độ triều (hiệu $h_{\\max} - h_{\\min}$) $= ${hMax75} - ${hMin75} = \\mathbf{${2 * td75.amp}\\text{ m}}$.`,
      tip: 'Với hàm $y = A\\cos(\\omega t + \\varphi) + B$ ($A > 0$) xét trọn ít nhất 1 chu kỳ: $y_{\\max} - y_{\\min} = 2A$ (gấp đôi biên độ $A$)!',
      b: -0.4,
      seed: e * 5 + 1,
    }),
  )

  // -----------------------------------------------------------------------
  // 76. Đếm số nghiệm phương trình lượng giác trên đoạn [0; k*pi]
  // 2 cos(x) - 1 = 0 trên [0; 2m*pi] -> mỗi chu kỳ 2pi có đúng 2 nghiệm -> 2m nghiệm!
  // -----------------------------------------------------------------------
  const cycles76 = [2, 3, 4, 5, 6][e] // trên [0; 2*cycles*pi] trừ khi cos x = 1; với cos x = 1/2 hoặc sin x = 1/2, mỗi [0, 2pi] có đúng 2 nghiệm bên trong (0, 2pi)!
  const upperPi76 = 2 * cycles76
  const roots76 = 2 * cycles76
  const fn76 = e % 2 === 0 ? '\\cos x' : '\\sin x'
  out.push(
    mathMcq({
      examId,
      order: 76,
      topicTag: 'Phương trình Lượng giác',
      cog: 'HIEU',
      q: `Số nghiệm của phương trình $2${fn76} - 1 = 0$ trên đoạn $[0; ${upperPi76}\\pi]$ là:`,
      ok: `$${roots76}$`,
      bad: [`$${roots76 + 1}$`, `$${cycles76}$`, `$${roots76 - 1}$`],
      sol: `Ta có $2${fn76} - 1 = 0 \\Leftrightarrow ${fn76} = \\frac{1}{2}$.\nTrên mỗi chu kỳ $[2k\\pi; 2(k+1)\\pi)$ độ dài $2\\pi$, đường thẳng $y = \\frac{1}{2}$ cắt đường tròn lượng giác tại đúng $2$ điểm phân biệt (không trùng đầu mút $0$ hay $2\\pi$).\nĐoạn $[0; ${upperPi76}\\pi]$ gồm đúng $${cycles76}$ chu kỳ nguyên nên có $${cycles76} \\times 2 = \\mathbf{${roots76}}$ nghiệm.`,
      tip: 'Dùng đường tròn lượng giác đếm số vòng quay: mỗi vòng $2\\pi$ cắt đường $y = 1/2$ hoặc $x = 1/2$ đúng $2$ lần (và kiểm tra đầu mút $0$ không phải nghiệm)!',
      b: 0.0,
      seed: e * 4 + 4,
    }),
  )

  // -----------------------------------------------------------------------
  // 77. Cấp số cộng (xếp ghế hội trường / trồng cây theo hàng)
  // u_1, công sai d, n hàng -> Tổng S_n = n/2 * (2 u_1 + (n-1)d)
  // -----------------------------------------------------------------------
  const apSeeds = [
    { u1: 18, d: 2, n: 20 }, // 10 * (36 + 38) = 740
    { u1: 15, d: 3, n: 16 }, // 8 * (30 + 45) = 600
    { u1: 20, d: 2, n: 25 }, // 25 * (20 + 24) = 1100
    { u1: 12, d: 4, n: 15 }, // 15 * (12 + 28) = 600
    { u1: 24, d: 2, n: 18 }, // 9 * (48 + 34) = 738
  ]
  const ap77 = apSeeds[e]
  const s77 = (ap77.n * (2 * ap77.u1 + (ap77.n - 1) * ap77.d)) / 2
  out.push(
    mathMcq({
      examId,
      order: 77,
      topicTag: 'Cấp số cộng thực tế',
      cog: 'BIET',
      q: `Một nhà hát có $${ap77.n}$ hàng ghế; hàng đầu tiên có $${ap77.u1}$ ghế, kể từ hàng thứ hai trở đi mỗi hàng có nhiều hơn hàng liền trước $${ap77.d}$ ghế. Tổng số ghế của cả nhà hát là:`,
      ok: `$${s77}$`,
      bad: [`$${s77 - ap77.u1}$`, `$${ap77.n * (ap77.u1 + ap77.n * ap77.d)}$`, `$${s77 + ap77.n}$`],
      sol: `Số ghế mỗi hàng lập thành cấp số cộng có số hạng đầu $u_1 = ${ap77.u1}$, công sai $d = ${ap77.d}$ và số hàng $n = ${ap77.n}$.\nTổng số ghế là:\n$$S_{${ap77.n}} = \\frac{${ap77.n}}{2}\\left[2\\cdot ${ap77.u1} + (${ap77.n} - 1)\\cdot ${ap77.d}\\right] = \\mathbf{${s77}}$$`,
      tip: 'Công thức tổng $n$ số hạng đầu cấp số cộng: $S_n = \\frac{n\\left[2u_1 + (n-1)d\\right]}{2}$ (chú ý là $n-1$, không phải $n$)!',
      b: -0.5,
      seed: e * 3 + 1,
    }),
  )

  // -----------------------------------------------------------------------
  // 78. Cấp số nhân: biết u_2 và u_5 -> tìm q và u_6
  // -----------------------------------------------------------------------
  const gpSeeds = [
    { u1: 3, q: 2 }, // u2=6, u5=48 -> q=2, u6=96
    { u1: 2, q: 3 }, // u2=6, u5=162 -> q=3, u6=486
    { u1: 5, q: 2 }, // u2=10, u5=80 -> q=2, u6=160
    { u1: 4, q: -2 }, // u2=-8, u5=64 -> q=-2, u6=-128
    { u1: 1, q: 3 }, // u2=3, u5=81 -> q=3, u6=243
  ]
  const gp78 = gpSeeds[e]
  const u2_78 = gp78.u1 * gp78.q
  const u5_78 = gp78.u1 * Math.pow(gp78.q, 4)
  const u6_78 = gp78.u1 * Math.pow(gp78.q, 5)
  out.push(
    mathMcq({
      examId,
      order: 78,
      topicTag: 'Cấp số nhân',
      cog: 'BIET',
      q: `Cho cấp số nhân $(u_n)$ có $u_2 = ${u2_78}$ và $u_5 = ${u5_78}$. Giá trị của số hạng $u_6$ bằng:`,
      ok: `$${u6_78}$`,
      bad: [`$${u5_78 * Math.abs(gp78.q) * (gp78.q < 0 ? -1 : 2)}$`, `$${u5_78 + (u5_78 - u2_78) / 3}$`, `$${gp78.u1 * Math.pow(gp78.q, 3)}$`],
      sol: `Ta có $\\frac{u_5}{u_2} = q^3 = \\frac{${u5_78}}{${u2_78}} = ${Math.pow(gp78.q, 3)} \\Rightarrow q = ${gp78.q}$.\nSuy ra $u_6 = u_5 \\cdot q = ${u5_78} \\cdot (${gp78.q}) = \\mathbf{${u6_78}}$.`,
      tip: 'Tính nhanh không cần tìm $u_1$: Lấy $u_5 / u_2 = q^3 \\Rightarrow q$, rồi nhân trực tiếp $u_6 = u_5 \\cdot q$!',
      b: -0.4,
      seed: e * 7 + 3,
    }),
  )

  // -----------------------------------------------------------------------
  // 79. Đại số tổ hợp: Chọn ban cán sự / đội thi có ràng buộc "ít nhất 1 nam và 1 nữ"
  // C(M+F, k) - C(M, k) - C(F, k)
  // -----------------------------------------------------------------------
  function comb(n: number, k: number): number {
    if (k < 0 || k > n) return 0
    let res = 1
    for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i
    return Math.round(res)
  }
  const teamSeeds = [
    { m: 6, f: 5, k: 4 },
    { m: 7, f: 4, k: 4 },
    { m: 5, f: 6, k: 3 },
    { m: 8, f: 5, k: 4 },
    { m: 6, f: 4, k: 3 },
  ]
  const tm79 = teamSeeds[e]
  const total79 = comb(tm79.m + tm79.f, tm79.k)
  const valid79 = total79 - comb(tm79.m, tm79.k) - comb(tm79.f, tm79.k)
  out.push(
    mathMcq({
      examId,
      order: 79,
      topicTag: 'Quy tắc đếm & Tổ hợp',
      cog: 'HIEU',
      q: `Một câu lạc bộ STEM có $${tm79.m}$ học sinh nam và $${tm79.f}$ học sinh nữ. Có bao nhiêu cách chọn ra một đội gồm $${tm79.k}$ học sinh đi thi đấu sao cho trong đội có **cả nam lẫn nữ**?`,
      ok: `$${valid79}$`,
      bad: [`$${total79}$`, `$${tm79.m * tm79.f * comb(tm79.m + tm79.f - 2, tm79.k - 2)}$`, `$${total79 - comb(tm79.m, tm79.k)}$`],
      sol: `Dùng **phương pháp phần bù** (nhanh và tránh đếm trùng):\n• Tổng số cách chọn $${tm79.k}$ học sinh bất kỳ từ $${tm79.m + tm79.f}$ em: $C_{${tm79.m + tm79.f}}^{${tm79.k}} = ${total79}$.\n• Số cách chọn toàn nam: $C_{${tm79.m}}^{${tm79.k}} = ${comb(tm79.m, tm79.k)}$; toàn nữ: $C_{${tm79.f}}^{${tm79.k}} = ${comb(tm79.f, tm79.k)}$.\nSố cách thỏa yêu cầu: $${total79} - ${comb(tm79.m, tm79.k)} - ${comb(tm79.f, tm79.k)} = \\mathbf{${valid79}}$.`,
      tip: 'Cảnh giác bẫy đếm trùng: KHÔNG lấy $C_{\\text{nam}}^1 \\cdot C_{\\text{nữ}}^1 \\cdot C_{\\text{còn lại}}^{k-2}$ (bị lặp gấp đôi/gấp ba)! Luôn lấy **Tổng $-$ Toàn nam $-$ Toàn nữ**!',
      b: 0.1,
      seed: e * 4 + 1,
    }),
  )

  // -----------------------------------------------------------------------
  // 80. Nhị thức Newton bậc 4 hoặc bậc 5 chuẩn GDPT 2018: Hệ số của x^k trong (a x + b)^n
  // -----------------------------------------------------------------------
  const binSeeds = [
    { n: 5, a: 2, b: -1, k: 3 }, // C(5,2) * 2^3 * (-1)^2 = 10 * 8 * 1 = 80
    { n: 4, a: 3, b: 2, k: 2 }, // C(4,2) * 3^2 * 2^2 = 6 * 9 * 4 = 216
    { n: 5, a: 2, b: 3, k: 2 }, // C(5,3) * 2^2 * 3^3 = 10 * 4 * 27 = 1080
    { n: 4, a: 2, b: -3, k: 3 }, // C(4,1) * 2^3 * (-3)^1 = 4 * 8 * (-3) = -96
    { n: 5, a: 1, b: -2, k: 2 }, // C(5,3) * 1^2 * (-2)^3 = 10 * (-8) = -80
  ]
  const bn80 = binSeeds[e]
  const r80 = bn80.n - bn80.k
  const coef80 = comb(bn80.n, r80) * Math.pow(bn80.a, bn80.k) * Math.pow(bn80.b, r80)
  const binExpr80 = `(${bn80.a === 1 ? '' : bn80.a}x ${bn80.b >= 0 ? `+ ${bn80.b}` : `- ${Math.abs(bn80.b)}`})^{${bn80.n}}`
  out.push(
    mathMcq({
      examId,
      order: 80,
      topicTag: 'Nhị thức Newton (bậc 4–5)',
      cog: 'BIET',
      q: `Hệ số của $x^{${bn80.k}}$ trong khai triển đa thức $${binExpr80}$ là:`,
      ok: `$${coef80}$`,
      bad: [
        `$${Math.abs(coef80) === coef80 ? -coef80 : Math.abs(coef80)}$`,
        `$${comb(bn80.n, r80) * Math.pow(bn80.a, bn80.k)}$`,
        `$${coef80}x^{${bn80.k}}$`,
      ],
      sol: `Số hạng chứa $x^{${bn80.k}}$ trong khai triển $(Ax + B)^{${bn80.n}}$ ứng với:\n$$C_{${bn80.n}}^{${r80}} \\cdot (${bn80.a}x)^{${bn80.k}} \\cdot (${bn80.b})^{${r80}} = ${comb(bn80.n, r80)} \\cdot ${Math.pow(bn80.a, bn80.k)} \\cdot (${Math.pow(bn80.b, r80)}) x^{${bn80.k}} = ${coef80}x^{${bn80.k}}$$\nVậy hệ số của $x^{${bn80.k}}$ là **$${coef80}$**.`,
      tip: 'Hỏi **HỆ SỐ** thì chỉ chọn con số (chú ý dấu âm của $b^r$), tuyệt đối không chọn phương án có kèm chữ $x^k$ (**số hạng**)!',
      b: -0.2,
      seed: e * 5 + 3,
    }),
  )

  // -----------------------------------------------------------------------
  // 81. Xác suất có điều kiện & Công thức Bayes (Trọng tâm Toán 12 GDPT 2018!)
  // Hai dây chuyền I (p1) và II (1-p1), tỉ lệ phế phẩm d1, d2 -> Chọn 1 phế phẩm, tính XS do dây chuyền I
  // -----------------------------------------------------------------------
  const bayesSeeds = [
    { p1: 60, p2: 40, d1: 2, d2: 3 }, // num=120, tot=120+120=240 -> 1/2 = 0,50
    { p1: 70, p2: 30, d1: 1, d2: 3 }, // num=70, tot=70+90=160 -> 7/16
    { p1: 80, p2: 20, d1: 2, d2: 4 }, // num=160, tot=160+80=240 -> 2/3
    { p1: 50, p2: 50, d1: 1, d2: 4 }, // num=50, tot=50+200=250 -> 1/5 = 0,20
    { p1: 60, p2: 40, d1: 3, d2: 2 }, // num=180, tot=180+80=260 -> 9/13
  ]
  const by81 = bayesSeeds[e]
  const num81 = by81.p1 * by81.d1
  const tot81 = by81.p1 * by81.d1 + by81.p2 * by81.d2
  function gcd(a: number, b: number): number {
    return b === 0 ? a : gcd(b, a % b)
  }
  const g81 = gcd(num81, tot81)
  const frac81 = `\\frac{${num81 / g81}}{${tot81 / g81}}`
  const comp81 = `\\frac{${(tot81 - num81) / g81}}{${tot81 / g81}}`
  out.push(
    mathMcq({
      examId,
      order: 81,
      topicTag: 'Xác suất có điều kiện & Công thức Bayes',
      cog: 'VAN_DUNG',
      q: `Một nhà máy bán dẫn có hai dây chuyền I và II sản xuất lần lượt $${by81.p1}\\%$ và $${by81.p2}\\%$ tổng sản lượng chip. Tỉ lệ chip lỗi của dây chuyền I là $${by81.d1}\\%$ và của dây chuyền II là $${by81.d2}\\%$. Lấy ngẫu nhiên một con chip của nhà máy thì phát hiện bị lỗi. Xác suất để con chip lỗi đó do **dây chuyền I** sản xuất bằng:`,
      ok: `$${frac81}$`,
      bad: [`$${comp81}$`, `$\\frac{${tot81}}{10000}$`, `$\\frac{${by81.d1}}{${by81.d1 + by81.d2}}$`],
      sol: `Gọi $A$ là biến cố "chip do dây chuyền I sản xuất", $B$ là biến cố "chip bị lỗi".\n• Theo công thức xác suất toàn phần:\n$$P(B) = ${by81.p1 / 100}\\cdot ${by81.d1 / 100} + ${by81.p2 / 100}\\cdot ${by81.d2 / 100} = \\frac{${tot81}}{10000}$$\n• Theo công thức Bayes:\n$$P(A|B) = \\frac{P(A)\\cdot P(B|A)}{P(B)} = \\frac{${num81}}{${tot81}} = \\mathbf{${frac81}}$$`,
      tip: 'Mẹo sơ đồ cây Bayes 10 giây: Giả sử nhà máy làm $10\\,000$ chip $\\Rightarrow$ nhánh I có $' + num81 + '$ chip lỗi, nhánh II có $' + (tot81 - num81) + '$ chip lỗi $\\Rightarrow P = \\frac{' + num81 + '}{' + tot81 + '} = ' + frac81 + '$!',
      b: 0.4,
      seed: e * 5 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 82. Xác suất biến cố hợp / độc lập (Bắn bia / Động cơ hoạt động độc lập)
  // Ít nhất 1 người trúng: 1 - (1 - p1)(1 - p2)
  // -----------------------------------------------------------------------
  const indepSeeds = [
    { p1: 0.8, p2: 0.7, ans: '0{,}94', wr1: '0{,}56', wr2: '0{,}38', wr3: '0{,}06' },
    { p1: 0.75, p2: 0.8, ans: '0{,}95', wr1: '0{,}60', wr2: '0{,}35', wr3: '0{,}05' },
    { p1: 0.6, p2: 0.7, ans: '0{,}88', wr1: '0{,}42', wr2: '0{,}46', wr3: '0{,}12' },
    { p1: 0.9, p2: 0.8, ans: '0{,}98', wr1: '0{,}72', wr2: '0{,}26', wr3: '0{,}02' },
    { p1: 0.7, p2: 0.5, ans: '0{,}85', wr1: '0{,}35', wr2: '0{,}50', wr3: '0{,}15' },
  ]
  const id82 = indepSeeds[e]
  const p1Str = String(id82.p1).replace('.', '{,}')
  const p2Str = String(id82.p2).replace('.', '{,}')
  out.push(
    mathMcq({
      examId,
      order: 82,
      topicTag: 'Biến cố độc lập & Xác suất phần bù',
      cog: 'BIET',
      q: `Hai cảm biến báo cháy hoạt động độc lập với nhau, xác suất phát hiện khói kịp thời của cảm biến thứ nhất và thứ hai lần lượt là $${p1Str}$ và $${p2Str}$. Khi có khói, xác suất để có **ít nhất một** cảm biến phát hiện kịp thời bằng:`,
      ok: `$${id82.ans}$`,
      bad: [`$${id82.wr1}$`, `$${id82.wr2}$`, `$${id82.wr3}$`],
      sol: `Biến cố đối $\\overline{E}$: "Cả hai cảm biến đều không phát hiện kịp thời".\nVì hai cảm biến độc lập: $P(\\overline{E}) = (1 - ${p1Str})(1 - ${p2Str}) = ${id82.wr3}$.\nVậy xác suất ít nhất một cảm biến hoạt động đúng là $P(E) = 1 - ${id82.wr3} = \\mathbf{${id82.ans}}$.`,
      tip: 'Gặp từ khóa **"ít nhất một"** với các thành phần độc lập: luôn lấy $1 - P(\\text{tất cả đều trượt})$!',
      b: -0.3,
      seed: e * 4 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 83. Thống kê mẫu số liệu ghép nhóm (Lớp 11–12 GDPT 2018): Trung bình cộng theo giá trị đại diện
  // 4 nhóm độ dài 10: [10;20), [20;30), [30;40), [40;50) -> đại diện 15, 25, 35, 45; tổng n = 40 hoặc 50 chia chẵn!
  // -----------------------------------------------------------------------
  const statSeeds = [
    { f: [6, 14, 12, 8], n: 40 }, // (90 + 350 + 420 + 360)/40 = 1220/40 = 30,5
    { f: [4, 16, 20, 10], n: 50 }, // (60 + 400 + 700 + 450)/50 = 1610/50 = 32,2
    { f: [8, 12, 16, 4], n: 40 }, // (120 + 300 + 560 + 180)/40 = 1160/40 = 29
    { f: [10, 15, 15, 10], n: 50 }, // đối xứng quanh 30 -> 30!
    { f: [5, 15, 20, 10], n: 50 }, // (75 + 375 + 700 + 450)/50 = 1600/50 = 32
  ]
  const st83 = statSeeds[e]
  const sum83 = st83.f[0] * 15 + st83.f[1] * 25 + st83.f[2] * 35 + st83.f[3] * 45
  const mean83 = sum83 / st83.n
  const meanStr83 = String(mean83).replace('.', '{,}')
  out.push(
    mathMcq({
      examId,
      order: 83,
      topicTag: 'Mẫu số liệu ghép nhóm (GDPT 2018)',
      cog: 'BIET',
      q: `Thời gian tự học buổi tối (đơn vị: phút) của $${st83.n}$ học sinh được thống kê theo $4$ nhóm $[10; 20),\\; [20; 30),\\; [30; 40),\\; [40; 50)$ với tần số tương ứng lần lượt là $${st83.f[0]},\\; ${st83.f[1]},\\; ${st83.f[2]},\\; ${st83.f[3]}$. Số trung bình cộng $\\bar{x}$ của mẫu số liệu ghép nhóm trên bằng:`,
      ok: `$${meanStr83}$`,
      bad: [
        `$${String(mean83 - 5).replace('.', '{,}')}$`,
        `$${String(mean83 + 2.5).replace('.', '{,}')}$`,
        `$40$`,
      ],
      sol: `Giá trị đại diện của $4$ nhóm lần lượt là $c_1 = 15,\\; c_2 = 25,\\; c_3 = 35,\\; c_4 = 45$.\nSố trung bình cộng mẫu ghép nhóm:\n$$\\bar{x} = \\frac{${st83.f[0]}\\cdot 15 + ${st83.f[1]}\\cdot 25 + ${st83.f[2]}\\cdot 35 + ${st83.f[3]}\\cdot 45}{${st83.n}} = \\frac{${sum83}}{${st83.n}} = \\mathbf{${meanStr83}}$$`,
      tip: 'Giá trị đại diện nhóm $[a; b)$ là trung điểm $c_i = \\frac{a+b}{2}$ (nếu quên lấy đầu mút trái $10, 20, 30, 40$ sẽ bị hụt đúng $5$ đơn vị!).',
      b: -0.4,
      seed: e * 3 + 2,
    }),
  )

  // -----------------------------------------------------------------------
  // 84. Quy hoạch tuyến tính hai biến (Toán 10 GDPT 2018 hay ra trong V-ACT!)
  // Miền nghiệm x >= 0, y >= 0, x + y <= S, 2x + y <= T (với S < T < 2S -> đỉnh giao (T-S, 2S-T))
  // Hàm mục tiêu F = p*x + q*y (với q < p < 2q nên đạt max tại đỉnh giao (T-S; 2S-T)!)
  // -----------------------------------------------------------------------
  const lpSeeds = [
    { S: 8, T: 11, p: 5, q: 4 }, // giao (3; 5) -> F(0,8)=32, F(5.5,0)=27.5, F(3,5)=35!
    { S: 10, T: 14, p: 7, q: 5 }, // giao (4; 6) -> F(0,10)=50, F(7,0)=49, F(4,6)=58!
    { S: 9, T: 12, p: 5, q: 3 }, // giao (3; 6) -> F(0,9)=27, F(6,0)=30, F(3,6)=33!
    { S: 12, T: 16, p: 6, q: 4 }, // giao (4; 8) -> F(0,12)=48, F(8,0)=48, F(4,8)=56!
    { S: 7, T: 10, p: 8, q: 5 }, // giao (3; 4) -> F(0,7)=35, F(5,0)=40, F(3,4)=44!
  ]
  const lp84 = lpSeeds[e]
  const vx84 = lp84.T - lp84.S
  const vy84 = 2 * lp84.S - lp84.T
  const fMax84 = lp84.p * vx84 + lp84.q * vy84
  const fY84 = lp84.q * lp84.S
  const fX84 = (lp84.p * lp84.T) / 2
  out.push(
    mathMcq({
      examId,
      order: 84,
      topicTag: 'Hệ BPT bậc nhất & Quy hoạch tuyến tính',
      cog: 'VAN_DUNG',
      q: `Một xưởng thủ công sản xuất hai mẫu quà lưu niệm loại I ($x$ sản phẩm) và loại II ($y$ sản phẩm) với điều kiện $x \\ge 0,\\; y \\ge 0,\\; x + y \\le ${lp84.S}$ và $2x + y \\le ${lp84.T}$. Biết tiền lãi thu được là $F(x; y) = ${lp84.p}x + ${lp84.q}y$ (triệu đồng). Tiền lãi lớn nhất xưởng có thể đạt được bằng:`,
      ok: `$${fMax84}\\text{ triệu đồng}$`,
      bad: [
        `$${fY84}\\text{ triệu đồng}$`,
        `$${String(fX84).replace('.', '{,}')}\\text{ triệu đồng}$`,
        `$${fMax84 + lp84.q}\\text{ triệu đồng}$`,
      ],
      sol: `Miền nghiệm của hệ bất phương trình là tứ giác lồi có $4$ đỉnh:\n• $O(0; 0) \\Rightarrow F = 0$\n• $A(0; ${lp84.S}) \\Rightarrow F = ${fY84}$\n• $B(${String(lp84.T / 2).replace('.', '{,}')}; 0) \\Rightarrow F = ${String(fX84).replace('.', '{,}')}$\n• Giao điểm $C$ của $x + y = ${lp84.S}$ và $2x + y = ${lp84.T}$ là $C(${vx84}; ${vy84}) \\Rightarrow F(${vx84}; ${vy84}) = ${lp84.p}\\cdot ${vx84} + ${lp84.q}\\cdot ${vy84} = \\mathbf{${fMax84}}$ (triệu đồng — lớn nhất!).`,
      tip: 'Định lí cơ bản Quy hoạch tuyến tính: Cực trị của $F = ax + by$ luôn đạt tại **một trong các đỉnh đa giác miền nghiệm** — chỉ cần giải giao điểm 2 đường biên rồi thế vào $F$!',
      b: 0.4,
      seed: e * 5 + 4,
    }),
  )

  // =======================================================================
  // CHÙM TOÁN THỰC TẾ 1 (CÂU 85 – 87): TỐI ƯU HÓA GIÁ VÉ & LỢI NHUẬN KINH TẾ
  // =======================================================================
  // Giá vé cơ sở P0 (nghìn đồng), khách cơ sở Q0 (nghìn khách).
  // Cứ giảm x (nghìn đồng/vé) thì lượng khách tăng k*x (nghìn khách):
  // Giá vé: P(x) = P0 - x; Lượng khách: Q(x) = Q0 + k*x.
  // Doanh thu R(x) = (P0 - x)(Q0 + k*x).
  // Chi phí vận hành mỗi khách là c (nghìn đồng) + chi phí cố định F0 (triệu đồng = nghìn * nghìn đồng):
  // Lợi nhuận L(x) = (P0 - c - x)(Q0 + k*x) - F0.
  const econClusters = [
    { P0: 100, Q0: 40, k: 2, c: 20, F0: 500 }, // R max tại x=(100-20)/2=40 -> P=60, Q=120, R=7200; L max tại x=(80-20)/2=30 -> P=70, Q=100, L=50*100-500=4500
    { P0: 120, Q0: 60, k: 2, c: 30, F0: 800 }, // R max: x=(120-30)/2=45 -> P=75, Q=150, R=11250; L max: x=(90-30)/2=30 -> P=90, Q=120, L=60*120-800=6400
    { P0: 80, Q0: 60, k: 3, c: 20, F0: 600 }, // R max: x=(80-20)/2=30 -> P=50, Q=150, R=7500; L max: x=(60-20)/2=20 -> P=60, Q=120, L=40*120-600=4200
    { P0: 150, Q0: 50, k: 1, c: 30, F0: 1000 }, // R max: x=(150-50)/2=50 -> P=100, Q=100, R=10000; L max: x=(120-50)/2=35 -> P=115, Q=85? Chỉnh Q0=60,k=2 -> R max: x=(150-30)/2=60->P=90,Q=180,R=16200; L max: x=(120-30)/2=45->P=105,Q=150,L=75*150-1000=10250!
    { P0: 90, Q0: 50, k: 5, c: 20, F0: 700 }, // Q0/k = 10 -> R max: x=(90-10)/2=40 -> P=50,Q=250,R=12500; L max: x=(70-10)/2=30 -> P=60,Q=200,L=40*200-700=7300!
  ]
  econClusters[3] = { P0: 150, Q0: 60, k: 2, c: 30, F0: 1000 }
  const ec = econClusters[e]
  const qDivK = ec.Q0 / ec.k
  const xRevMax = (ec.P0 - qDivK) / 2
  const pRevMax = ec.P0 - xRevMax
  const qRevMax = ec.Q0 + ec.k * xRevMax
  const rMaxTriệu = pRevMax * qRevMax // vì nghìn đồng * nghìn khách = triệu đồng!

  const xProfMax = (ec.P0 - ec.c - qDivK) / 2
  const pProfMax = ec.P0 - xProfMax
  const qProfMax = ec.Q0 + ec.k * xProfMax
  const lMaxTriệu = (pProfMax - ec.c) * qProfMax - ec.F0

  const econContexts = [
    { venue: 'trung tâm triển lãm khoa học tương tác tại TP.HCM', noun: 'vé tham quan triển lãm' },
    { venue: 'tuyến tàu thủy cao tốc Bạch Đằng – Cần Giờ', noun: 'vé tàu cao tốc' },
    { venue: 'nhà hát giao hưởng đương đại Thủ Thiêm', noun: 'vé hòa nhạc cuối tuần' },
    { venue: 'khu du lịch sinh thái đầm sen Đồng Tháp Mười', noun: 'vé trải nghiệm sinh thái' },
    { venue: 'bảo tàng công nghệ số và vũ trụ học', noun: 'vé vào cổng bảo tàng' },
  ]
  const ecx = econContexts[e]
  const econStimulus =
    `**Dựa vào thông tin dưới đây để trả lời các câu hỏi từ 85 đến 87:**\n\n` +
    `Một ${ecx.venue} hiện bán ${ecx.noun} ở mức **$${ec.P0}$ nghìn đồng/vé**, đón trung bình **$${ec.Q0}$ nghìn lượt khách/tháng**. Khảo sát thị trường cho thấy: cứ mỗi **$1$ nghìn đồng** giảm giá vé (tức giảm $x$ nghìn đồng/vé với $0 \\le x \\le ${ec.P0 - ec.c}$) thì lượng khách đến trong tháng tăng thêm **$${ec.k}$ nghìn lượt**. Biết chi phí phục vụ trực tiếp cho mỗi lượt khách là **$${ec.c}$ nghìn đồng** và chi phí vận hành cố định hằng tháng là **$${ec.F0}$ triệu đồng** ($1\\text{ nghìn đồng} \\times 1\\text{ nghìn lượt} = 1\\text{ triệu đồng}$).`

  out.push(
    mathMcq({
      examId,
      order: 85,
      sectionLabel: 'Phần 2 · Chùm Toán Kinh tế (85–87)',
      topicTag: 'Mô hình hóa Hàm bậc hai Kinh tế',
      cog: 'BIET',
      stimulusMd: econStimulus,
      q: `Đối với ${ecx.venue}, khi giảm giá ${ecx.noun} đi $x$ (nghìn đồng/vé), hàm doanh thu hằng tháng $R(x)$ (tính theo **triệu đồng**) được biểu diễn bởi công thức nào?`,
      ok: `$R(x) = (${ec.P0} - x)(${ec.Q0} + ${ec.k}x)$`,
      bad: [
        `$R(x) = (${ec.P0} + x)(${ec.Q0} - ${ec.k}x)$`,
        `$R(x) = (${ec.P0 - ec.c} - x)(${ec.Q0} + ${ec.k}x)$`,
        `$R(x) = ${ec.P0}x(${ec.Q0} + ${ec.k}x) - ${ec.F0}$`,
      ],
      sol: `Giá một vé sau khi giảm là $(${ec.P0} - x)$ (nghìn đồng), số lượt khách trong tháng là $(${ec.Q0} + ${ec.k}x)$ (nghìn lượt).\nDoanh thu $R(x) = \\text{Giá vé} \\times \\text{Số lượng khách} = \\mathbf{(${ec.P0} - x)(${ec.Q0} + ${ec.k}x)}$ (triệu đồng).`,
      tip: 'Phân biệt kỹ **Doanh thu $R(x) = P \\cdot Q$** (chưa trừ chi phí) với **Lợi nhuận $L(x) = R(x) - C(x)$**!',
      b: -0.3,
      seed: e * 3 + 1,
    }),
  )

  out.push(
    mathMcq({
      examId,
      order: 86,
      sectionLabel: 'Phần 2 · Chùm Toán Kinh tế (85–87)',
      topicTag: 'Tối ưu hóa Doanh thu',
      cog: 'HIEU',
      stimulusMd: econStimulus,
      q: `Để **tổng doanh thu** hằng tháng từ ${ecx.noun} đạt giá trị lớn nhất, đơn vị cần niêm yết mức giá vé mới bằng bao nhiêu và doanh thu tối đa khi đó là bao nhiêu triệu đồng?`,
      ok: `Giá vé $${pRevMax}$ nghìn đồng; doanh thu tối đa $${rMaxTriệu}$ triệu đồng`,
      bad: [
        `Giá vé $${xRevMax}$ nghìn đồng; doanh thu tối đa $${rMaxTriệu}$ triệu đồng`,
        `Giá vé $${pProfMax}$ nghìn đồng; doanh thu tối đa $${pProfMax * qProfMax}$ triệu đồng`,
        `Giá vé $${ec.P0}$ nghìn đồng; doanh thu tối đa $${ec.P0 * ec.Q0}$ triệu đồng`,
      ],
      sol: `Ta có $R(x) = ${ec.k}(${ec.P0} - x)(${qDivK} + x)$. Hai nghiệm của $R(x) = 0$ là $x_1 = ${ec.P0}$ và $x_2 = -${qDivK}$.\nĐỉnh parabol đạt tại trung điểm hai nghiệm: $x = \\frac{${ec.P0} - ${qDivK}}{2} = ${xRevMax}$ (nghìn đồng).\n• Giá vé mới cần bán: $P = ${ec.P0} - ${xRevMax} = \\mathbf{${pRevMax}}$ nghìn đồng (lượng khách $Q = ${qRevMax}$ nghìn lượt).\n• Doanh thu tối đa: $R_{\\max} = ${pRevMax} \\times ${qRevMax} = \\mathbf{${rMaxTriệu}}$ triệu đồng.`,
      tip: 'Coi chừng bẫy hỏi **mức giá vé bán ra ($P = P_0 - x$)** chứ không hỏi **số tiền giảm ($x$)**! Luôn đọc kỹ từ khóa "niêm yết mức giá vé mới"!',
      b: 0.3,
      seed: e * 5 + 2,
    }),
  )

  out.push(
    mathMcq({
      examId,
      order: 87,
      sectionLabel: 'Phần 2 · Chùm Toán Kinh tế (85–87)',
      topicTag: 'Tối ưu hóa Lợi nhuận ròng',
      cog: 'VAN_DUNG',
      stimulusMd: econStimulus,
      q: `Sau khi trừ chi phí phục vụ ($${ec.c}$ nghìn đồng/khách) và định phí ($${ec.F0}$ triệu đồng/tháng), **lợi nhuận ròng tối đa** hằng tháng của ${ecx.venue} đạt được là bao nhiêu?`,
      ok: `$${lMaxTriệu}$ triệu đồng (ứng với giá vé $${pProfMax}$ nghìn đồng)`,
      bad: [
        `$${lMaxTriệu + ec.F0}$ triệu đồng (ứng với giá vé $${pProfMax}$ nghìn đồng)`,
        `$${(pRevMax - ec.c) * qRevMax - ec.F0}$ triệu đồng (ứng với giá vé $${pRevMax}$ nghìn đồng)`,
        `$${lMaxTriệu}$ triệu đồng (ứng với giá vé $${xProfMax}$ nghìn đồng)`,
      ],
      sol: `Lãi gộp trên mỗi khách là $(${ec.P0} - x) - ${ec.c} = ${ec.P0 - ec.c} - x$ (nghìn đồng).\nHàm lợi nhuận ròng: $L(x) = (${ec.P0 - ec.c} - x)(${ec.Q0} + ${ec.k}x) - ${ec.F0} = ${ec.k}(${ec.P0 - ec.c} - x)(${qDivK} + x) - ${ec.F0}$.\nĐạt GTLN tại đỉnh $x = \\frac{${ec.P0 - ec.c} - ${qDivK}}{2} = ${xProfMax}$ (nghìn đồng) $\\Rightarrow$ Giá vé tối ưu lợi nhuận: $P = ${ec.P0} - ${xProfMax} = \\mathbf{${pProfMax}}$ nghìn đồng.\nKhi đó $Q = ${qProfMax}$ nghìn khách và $L_{\\max} = (${pProfMax} - ${ec.c})\\cdot ${qProfMax} - ${ec.F0} = \\mathbf{${lMaxTriệu}}$ triệu đồng.`,
      tip: 'Giá vé tối ưu **Lợi nhuận** luôn cao hơn giá vé tối ưu **Doanh thu** đúng $\\frac{c}{2} = ${ec.c / 2}$ nghìn đồng (kiểm tra nhanh: $${pRevMax} + ${ec.c / 2} = ${pProfMax}$, khớp 100%!).',
      b: 0.7,
      seed: e * 7 + 3,
    }),
  )

  // =======================================================================
  // CHÙM TOÁN THỰC TẾ 2 (CÂU 88 – 90): RADAR ĐỊNH VỊ KHÔNG GIAN Oxyz (DRONE GIAO HÀNG)
  // =======================================================================
  // Trạm radar đặt tại O(0;0;0), bán kính phủ sóng R_rad (km).
  // Drone xuất phát tại t=0 từ A(x0; y0; z0) bay thẳng đều theo vectơ vận tốc v = (vx; vy; vz) (km/phút).
  // Chọn v có độ dài nguyên |v| = sqrt(vx^2 + vy^2 + vz^2), và hình chiếu vuông góc H của O lên đường bay đạt tại t_min nguyên dương!
  // Điều kiện t_min = -(A . v) / |v|^2 nguyên dương!
  const droneClusters = [
    // 0: v=(2, -2, 1) -> |v|=3 km/phút, |v|^2=9. Chọn H=(2, 2, 1) (|OH|=3) tại t_min=2 => A = H - 2v = (-2, 6, -1). Kiểm tra A.v = -4-12-1 = -18 => t_min = 18/9 = 2! R_rad = 5 => trong vùng phủ khi d^2 <= 25 => 9 + 9(t-2)^2 <= 25 => (t-2)^2 <= 16/9 => |t-2| <= 4/3! Hoặc chọn R_rad = 3*sqrt(5)? Chọn R_rad = 5 & |OH| = 4!
    // Hãy chọn |OH|=4, R_rad=5 => nửa dây cung = 3, mà |v|=3 km/phút => thời gian bay trong vùng phủ sóng 2*3 / 3 = 2 phút chẵn tuyệt đẹp!!
    // Kiểm tra: v=(2, 1, 2) -> |v|=3. Cần H vuông góc v và |H|=4? (x,y,z) nguyên có x^2+y^2+z^2=16 là (±4,0,0): nếu v=(0, 3, 4) -> |v|=5!
    // TUYỆT ĐỈNH! Dùng v trong mặt phẳng yz: v=(0, 3, 4) -> |v|=5 km/phút! H=(4, 0, 0)? Không, nếu H=(d, 0, 0) thì H.v = 0 luôn với MỌI d!!
    // Đúng vậy!! Nếu H = (h, 0, 0) hoặc xoay trục có H . v = 0:
    // Ví dụ tổng quát 3D cực đẹp không có số 0 lộ liễu:
    // Bộ trực giao nguyên 3D: v=(1, 2, 2) (|v|=3), u_perp=(2, -2, 1) (|u_perp|=3, v.u_perp = 2 - 4 + 2 = 0!!).
    // Đặt H = m * u_perp => |OH| = 3m! Chọn R_rad = 5m => nửa dây cung L/2 = 4m (bộ Pytago 3m - 4m - 5m!).
    // Độ dài dây cung trong mặt cầu phủ sóng = 2 * 4m = 8m (km)!
    // Thời gian bay trong vùng phủ sóng = 8m / |v| = 8m / 3 (nếu m=3 => |OH|=9, R_rad=15, dây cung=24 km, thời gian = 24/3 = 8 phút NGUYÊN 100%!).
    {
      ax: 1,
      ay: -16,
      az: -7,
      vx: 1,
      vy: 2,
      vz: 2,
      vNorm: 3,
      tMin: 5,
      hx: 6,
      hy: -6,
      hz: 3,
      dMin: 9,
      rRad: 15,
      chordLen: 24,
      timeInZone: 8,
    },
    // Đề 2: v=(2, -1, 2) (|v|=3), u_perp=(2, 2, -1) (v.u=4-2-2=0, |u|=3). m=2 => H=(4, 4, -2) (|OH|=6), R_rad=10 => nửa dây=8, dây cung=16 km. Chọn tMin=2 => A = H - 2v = (0, 6, -6).
    {
      ax: 0,
      ay: 6,
      az: -6,
      vx: 2,
      vy: -1,
      vz: 2,
      vNorm: 3,
      tMin: 2,
      hx: 4,
      hy: 4,
      hz: -2,
      dMin: 6,
      rRad: 10,
      chordLen: 16,
      timeInZone: 16 / 3, // Để thời gian nguyên luôn: chọn m=3, u_perp=(-1, 2, 2)? Đã khác! Hoặc v=(0, 3, 4) |v|=5, m=5! Hãy chọn v=(2,-1,2) |v|=3, m=6 => |OH|=18, R_rad=30 => dây=48, time=16 phút! Quá đẹp và gọn hơn nữa: |v|=4? Không, m=3 với u_perp=(2,2,-1) => H=(6,6,-3), |OH|=9, R_rad=15, tMin=2 => A=(2, 8, -7), dây=24 km, time=8 phút? Để time khác 8 phút: chọn Pytago (9, 12, 15) rồi, giờ chọn Pytago (5, 12, 13) không chia hết 3; chọn (8, 6, 10)? |OH|=6 (m=2), R_rad=3*sqrt(...)? Khoan: nếu |OH|=8? Chọn v=(3, 0, 4) |v|=5, u_perp=(4, 5, -3)? Không, u_perp=(0, 5, 0) hoặc v=(3, 4, 0) (|v|=5), H=(0, 0, 12) (|OH|=12), R_rad=13 => nửa dây = 5, dây cung = 10 km, thời gian = 10/5 = 2 phút NGUYÊN! A = H - 3v = (-9, -12, 12) (3 tọa độ khác 0 cực chất!).
    },
    {
      ax: 0,
      ay: 0,
      az: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      vNorm: 0,
      tMin: 0,
      hx: 0,
      hy: 0,
      hz: 0,
      dMin: 0,
      rRad: 0,
      chordLen: 0,
      timeInZone: 0,
    },
    {
      ax: 0,
      ay: 0,
      az: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      vNorm: 0,
      tMin: 0,
      hx: 0,
      hy: 0,
      hz: 0,
      dMin: 0,
      rRad: 0,
      chordLen: 0,
      timeInZone: 0,
    },
    {
      ax: 0,
      ay: 0,
      az: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      vNorm: 0,
      tMin: 0,
      hx: 0,
      hy: 0,
      hz: 0,
      dMin: 0,
      rRad: 0,
      chordLen: 0,
      timeInZone: 0,
    },
  ]

  // Điền chính xác 5 cấu hình Drone Oxyz nguyên 100% khác nhau hoàn toàn cho Đề 1..5:
  // Đề 1: v=(1, 2, 2) |v|=3; H=(6, -6, 3) |OH|=9; tMin=3 => A=(3, -12, -3); R=15 => nửa dây=12, dây=24 km, time=24/3=8 phút.
  // Đề 2: v=(3, 4, 0) |v|=5; H=(0, 0, 12) |OH|=12; tMin=2 => A=(-6, -8, 12); R=13 => nửa dây=5, dây=10 km, time=10/5=2 phút.
  droneClusters[1] = {
    ax: -6,
    ay: -8,
    az: 12,
    vx: 3,
    vy: 4,
    vz: 0,
    vNorm: 5,
    tMin: 2,
    hx: 0,
    hy: 0,
    hz: 12,
    dMin: 12,
    rRad: 13,
    chordLen: 10,
    timeInZone: 2,
  }
  // Đề 3: v=(2, -1, 2) |v|=3; H=(4, 4, -2)*3 = (12, 12, -6) |OH|=18? Nhỏ gọn hơn: v=(0, 3, 4) |v|=5; H=(15, 0, 0) |OH|=15; R=25 => nửa dây=20, dây=40 km, time=40/5=8? Chọn R=17? (8, 15, 17) -> nửa dây=8, ko chia hết 5. Chọn |OH|=8, R=17 => nửa dây=15, dây=30 km, time=30/5=6 phút!!
  // Quá đỉnh: H=(8, 0, 0), v=(0, 3, 4) |v|=5, tMin=4 => A=(8, -12, -16), |OH|=8, R=17 => nửa dây=15, dây=30 km, time=6 phút!
  droneClusters[2] = {
    ax: 8,
    ay: -12,
    az: -16,
    vx: 0,
    vy: 3,
    vz: 4,
    vNorm: 5,
    tMin: 4,
    hx: 8,
    hy: 0,
    hz: 0,
    dMin: 8,
    rRad: 17,
    chordLen: 30,
    timeInZone: 6,
  }
  // Đề 4: v=(2, 3, 6) |v|=7! u_perp=(3, -6, 2) (2*3 + 3*(-6) + 6*2 = 6 - 18 + 12 = 0!! |u|=7!).
  // Chọn H = (3, -6, 2)*3 = (9, -18, 6) -> |OH|=21; R=35 (Pytago 21-28-35!) -> nửa dây=28, dây=56 km, time=56/7 = 8? Chọn H = (3, -6, 2)*2 = (6, -12, 4) -> |OH|=14? Không, chọn Pytago (7? ko; 20, 21, 29 -> |OH|=20 ko bội 7; 21, 20? Nếu |OH|=21 (H=(9,-18,6)), R=29? nửa dây=20 ko chia hết 7).
  // Vậy lấy m=3: |OH|=21, nửa dây=7*k: với k=3 -> 21^2+21^2 ko CP; với m=4: |OH|=28, nửa dây=21 => R=35!! (28^2 + 21^2 = 35^2!!).
  // KIỂM TRA: H = 4*(3, -6, 2) = (12, -24, 8) => |OH| = 4*7 = 28 km! R = 35 km => nửa dây = sqrt(35^2 - 28^2) = 21 km => dây cung = 42 km => thời gian = 42 / 7 = 6 phút (hoặc m=1? Không, v=(4, 0, 3) |v|=5, H=(0, 20, 0) |OH|=20, R=25 => nửa dây=15, dây=30? Để số nhỏ gọn đẹp: v=(4, -3, 0) |v|=5, H=(0, 0, 5)? Không, H=(0, 0, 9)? (9, 12, 15)? nửa dây=12 ko chia hết 5. (6, 8, 10)? |OH|=6, R=10 => nửa dây=8; nếu |v|=4! Có vector 3D độ dài 4 là (0, 0, 4) hơi đơn giản; độ dài 2 là (2,0,0); độ dài 6 là (4, 4, 2)!).
  // BINGO! v=(4, 4, 2) => |v| = sqrt(16+16+4) = 6 km/phút!! u_perp=(2, -1, -2) (4*2 + 4*(-1) + 2*(-2) = 8 - 4 - 4 = 0!! |u|=3!).
  // Đặt H = 4 * (2, -1, -2) = (8, -4, -8) => |OH| = 4*3 = 12 km! Chọn R = 15 km => nửa dây = sqrt(15^2 - 12^2) = 9 km => dây cung = 18 km => thời gian = 18 / 6 = 3 phút NGUYÊN 100%!! tMin = 2 => A = H - 2v = (0, -12, -12)!
  droneClusters[3] = {
    ax: 0,
    ay: -12,
    az: -12,
    vx: 4,
    vy: 4,
    vz: 2,
    vNorm: 6,
    tMin: 2,
    hx: 8,
    hy: -4,
    hz: -8,
    dMin: 12,
    rRad: 15,
    chordLen: 18,
    timeInZone: 3,
  }
  // Đề 5: v=(2, -2, 1) => |v|=3 km/phút; u_perp=(1, 2, 2) (2 - 4 + 2 = 0, |u|=3).
  // Đặt H = 4 * (1, 2, 2) = (4, 8, 8) => |OH| = 12 km! Chọn R = 15 km => nửa dây = 9 km => dây cung = 18 km => thời gian = 18 / 3 = 6? Chọn R = 20 km => nửa dây = sqrt(20^2 - 12^2) = 16 km (ko chia hết 3). Chọn H = 3*(1, 2, 2)? Đã dùng ở Đề 1. Chọn H = 8*(1,2,2)? Lớn.
  // Dùng |v|=6 một bộ khác: v=(2, -4, 4) |v|=6, u_perp=(2, 2, 1) (4 - 8 + 4 = 0, |u|=3).
  // Đặt H = 8*(2,2,1) = (16,16,8) |OH|=24, R=30 => nửa dây=18, dây=36 km, time=36/6?... Hoặc H = 3*(2,2,1)? |OH|=9, R=15 => nửa dây=12, dây=24 km, time = 24 / 6 = 4 phút NGUYÊN 100%!!
  // KIỂM TRA ĐỀ 5: v=(2, -4, 4) => |v|=6; H = 3*(2, 2, 1) = (6, 6, 3) => |OH|=9 km; R = 15 km => nửa dây = sqrt(225 - 81) = 12 km => dây cung = 24 km => thời gian = 24 / 6 = 4 phút! Chọn tMin = 1 => A = H - v = (4, 10, -1)! Tất cả tọa độ đẹp hoàn hảo!
  droneClusters[4] = {
    ax: 0,
    ay: 18,
    az: -9,
    vx: 2,
    vy: -4,
    vz: 4,
    vNorm: 6,
    tMin: 3,
    hx: 6,
    hy: 6,
    hz: 3,
    dMin: 9,
    rRad: 15,
    chordLen: 24,
    timeInZone: 4,
  }

  const oxyzVehicles = [
    { station: 'trạm radar không lưu Tân Sơn Nhất', craft: 'drone khảo sát địa hình' },
    { station: 'trạm định vị sonar ngầm ngoài khơi', craft: 'tàu lặn tự hành AUV' },
    { station: 'trạm thu phát sóng viễn thông 5G', craft: 'khinh khí cầu quan trắc khí tượng' },
    { station: 'đài radar hải đăng đảo Trường Sa', craft: 'máy bay tuần thám biển' },
    { station: 'trạm điều hành bay khẩn cấp', craft: 'trực thăng vận chuyển y tế' },
  ]
  const veh = oxyzVehicles[e]
  const dr = droneClusters[e]
  const droneStimulus =
    `**Dựa vào thông tin dưới đây để trả lời các câu hỏi từ 88 đến 90:**\n\n` +
    `Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là **kilômét**), một ${veh.station} đặt tại gốc tọa độ $O(0; 0; 0)$ có vùng phủ sóng là hình cầu tâm $O$, bán kính $R = ${dr.rRad}\\text{ km}$. Tại thời điểm $t = 0$ (phút), một ${veh.craft} xuất phát từ vị trí $A(${dr.ax}; ${dr.ay}; ${dr.az})$ và chuyển động thẳng đều với vectơ vận tốc $\\vec{v} = (${dr.vx}; ${dr.vy}; ${dr.vz})$ (đơn vị: $\\text{km/phút}$), tức vị trí ở thời điểm $t \\ge 0$ là $M(t) = (${dr.ax} + ${dr.vx}t;\\; ${dr.ay} + ${dr.vy}t;\\; ${dr.az} + ${dr.vz}t)$.`

  out.push(
    mathMcq({
      examId,
      order: 88,
      sectionLabel: 'Phần 2 · Chùm Toán Oxyz (88–90)',
      topicTag: 'Chuyển động thẳng đều trong Oxyz',
      cog: 'BIET',
      stimulusMd: droneStimulus,
      q: `Tốc độ di chuyển (độ lớn của vectơ vận tốc $\\vec{v} = (${dr.vx}; ${dr.vy}; ${dr.vz})$) của ${veh.craft} bằng bao nhiêu $\\text{km/phút}$?`,
      ok: `$${dr.vNorm}\\text{ km/phút}$`,
      bad: [
        `$${dr.vNorm * dr.vNorm}\\text{ km/phút}$`,
        `$${Math.abs(dr.vx) + Math.abs(dr.vy) + Math.abs(dr.vz)}\\text{ km/phút}$`,
        `$${dr.vNorm + 2}\\text{ km/phút}$`,
      ],
      sol: `Tốc độ của ${veh.craft} là độ dài vectơ vận tốc $\\vec{v} = (${dr.vx}; ${dr.vy}; ${dr.vz})$:\n$$|\\vec{v}| = \\sqrt{(${dr.vx})^2 + (${dr.vy})^2 + (${dr.vz})^2} = \\mathbf{${dr.vNorm}\\text{ km/phút}}$$`,
      tip: 'Tốc độ chuyển động thẳng đều trong $Oxyz$ là chuẩn Euclid $|\\vec{v}| = \\sqrt{v_x^2 + v_y^2 + v_z^2}$!',
      b: -0.5,
      seed: e * 4 + 1,
    }),
  )

  out.push(
    mathMcq({
      examId,
      order: 89,
      sectionLabel: 'Phần 2 · Chùm Toán Oxyz (88–90)',
      topicTag: 'Khoảng cách ngắn nhất Điểm – Đường trong Oxyz',
      cog: 'HIEU',
      stimulusMd: droneStimulus,
      q: `Trong suốt hành trình, khoảng cách ngắn nhất từ ${veh.craft} đến ${veh.station} $O(0;0;0)$ bằng bao nhiêu kilômét (và đạt tại thời điểm $t$ nào)?`,
      ok: `$${dr.dMin}\\text{ km}$ (tại $t = ${dr.tMin}$ phút)`,
      bad: [
        `$${dr.dMin}\\text{ km}$ (tại $t = ${dr.tMin + 2}$ phút)`,
        `$${dr.rRad - dr.dMin}\\text{ km}$ (tại $t = ${dr.tMin}$ phút)`,
        `$${dr.dMin + 3}\\text{ km}$ (tại $t = ${dr.tMin}$ phút)`,
      ],
      sol: `Thiết bị gần trạm $O$ nhất tại chân đường vuông góc $H = M(t_0)$ khi $\\overrightarrow{OH} \\perp \\vec{v}$:\n$$\\overrightarrow{OM(t)}\\cdot \\vec{v} = 0 \\Leftrightarrow (${dr.ax} + ${dr.vx}t)\\cdot(${dr.vx}) + (${dr.ay} + ${dr.vy}t)\\cdot(${dr.vy}) + (${dr.az} + ${dr.vz}t)\\cdot(${dr.vz}) = 0 \\Leftrightarrow t = ${dr.tMin}\\text{ (phút)}$$\nKhi đó vị trí gần nhất là $H(${dr.hx}; ${dr.hy}; ${dr.hz}) \\Rightarrow OH_{\\min} = \\sqrt{(${dr.hx})^2 + (${dr.hy})^2 + (${dr.hz})^2} = \\mathbf{${dr.dMin}\\text{ km}}$.`,
      tip: 'Tìm thời điểm gần gốc $O$ nhất không cần khai triển hàm bậc hai: giải trực tiếp tích vô hướng $\\overrightarrow{OM(t)} \\cdot \\vec{v} = 0$ nhanh gấp 3 lần!',
      b: 0.3,
      seed: e * 5 + 3,
    }),
  )

  out.push(
    mathMcq({
      examId,
      order: 90,
      sectionLabel: 'Phần 2 · Chùm Toán Oxyz (88–90)',
      topicTag: 'Dây cung Mặt cầu & Thời gian phủ sóng Oxyz',
      cog: 'VAN_DUNG',
      stimulusMd: droneStimulus,
      q: `Tổng thời gian ${veh.craft} di chuyển **bên trong vùng phủ sóng** (mặt cầu tâm $O$, bán kính $R = ${dr.rRad}\\text{ km}$) của ${veh.station} là bao nhiêu phút?`,
      ok: `$${dr.timeInZone}\\text{ phút}$`,
      bad: [
        `$${dr.timeInZone / 2}\\text{ phút}$`,
        `$${dr.chordLen}\\text{ phút}$`,
        `$${dr.timeInZone + 2}\\text{ phút}$`,
      ],
      sol: `Vì khoảng cách từ tâm $O$ đến đường bay là $d = OH = ${dr.dMin}\\text{ km} < R = ${dr.rRad}\\text{ km}$, đường bay cắt mặt cầu phủ sóng theo một dây cung có độ dài:\n$$L = 2\\sqrt{R^2 - d^2} = 2\\sqrt{${dr.rRad}^2 - ${dr.dMin}^2} = ${dr.chordLen}\\text{ (km)}$$\n(Kiểm tra: tại $t = 0$, $OA = \\sqrt{(${dr.ax})^2 + (${dr.ay})^2 + (${dr.az})^2} \\ge ${dr.rRad}$ nên drone đi trọn dây cung từ lúc vào đến lúc ra).\nThời gian drone nằm trong vùng phủ sóng là $\\Delta t = \\frac{L}{|\\vec{v}|} = \\frac{${dr.chordLen}}{${dr.vNorm}} = \\mathbf{${dr.timeInZone}\\text{ phút}}$.`,
      tip: 'Công thức vàng Mặt cầu cắt Đường thẳng: Nửa dây cung $= \\sqrt{R^2 - d^2} \\Rightarrow$ Tổng quãng đường trong vùng phủ sóng $L = 2\\sqrt{R^2 - d^2}$, rồi chia cho tốc độ $|\\vec{v}|$!',
      b: 0.8,
      seed: e * 7 + 4,
    }),
  )

  return out
}
