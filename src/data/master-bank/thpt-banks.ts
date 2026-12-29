import type { MasterProblem, MasterTopicMeta } from '@/types/master-bank'

function vnNum(n: number, decimals?: number): string {
  const rounded = typeof decimals === 'number' ? Number(n.toFixed(decimals)) : Number(n.toFixed(6))
  const safe = Object.is(rounded, -0) ? 0 : rounded
  const str = typeof decimals === 'number' ? safe.toFixed(decimals).replace(/\.?0+$/, '') : String(safe)
  return str.replace('.', ',')
}

function accNum(n: number, decimals?: number): string[] {
  const vn = vnNum(n, decimals)
  const dot = vn.replace(',', '.')
  return vn === dot ? [vn] : [vn, dot]
}

function signExpr(coef: number, variable = ''): string {
  if (coef === 0) return ''
  const abs = Math.abs(coef)
  const mag = variable ? (abs === 1 ? variable : `${vnNum(abs)}${variable}`) : vnNum(abs)
  return coef > 0 ? `+ ${mag}` : `- ${mag}`
}

export const THPT_10_11_TOPICS: Record<10 | 11, MasterTopicMeta[]> = {
  10: [
    { id: 'g10-sets', grade: 10, title: 'Mệnh đề, Tập hợp & BPT bậc hai', shortLabel: 'Tập hợp & BPT', badge: '180 bài', description: 'Sơ đồ Venn, phép toán tập hợp và xét dấu tam thức bậc hai.' },
    { id: 'g10-quad', grade: 10, title: 'Hàm số bậc hai Parabol & Tối ưu thực tế', shortLabel: 'Parabol bậc 2', badge: '180 bài · Có đồ thị', description: 'Tọa độ đỉnh, trục đối xứng, GTLN–GTNN của hàm bậc hai kèm đồ thị SVG.' },
    { id: 'g10-trig', grade: 10, title: 'Hệ thức lượng trong Tam giác (Cosin, Sin, Heron)', shortLabel: 'Hệ thức lượng', badge: '180 bài · Có hình', description: 'Áp dụng định lý Cosin, định lý Sin và tính diện tích tam giác kèm hình vẽ SVG.' },
    { id: 'g10-vec', grade: 10, title: 'Vectơ & Tọa độ Oxy (Đường thẳng, Đường tròn)', shortLabel: 'Vectơ & Oxy', badge: '180 bài · Có hình', description: 'Tích vô hướng, góc 2 vectơ, khoảng cách điểm đến đường thẳng và bán kính đường tròn kèm SVG.' },
    { id: 'g10-comb', grade: 10, title: 'Quy tắc đếm, Tổ hợp – Chỉnh hợp & Xác suất', shortLabel: 'Tổ hợp & Xác suất', badge: '180 bài', description: 'Hoán vị, chỉnh hợp, tổ hợp, hệ số nhị thức Newton và xác suất cổ điển.' },
  ],
  11: [
    { id: 'g11-trig', grade: 11, title: 'Góc & Công thức Lượng giác (Đường tròn lượng giác)', shortLabel: 'Lượng giác', badge: '180 bài · Có hình', description: 'Tính giá trị lượng giác trên đường tròn đơn vị, công thức nhân đôi và PT lượng giác cơ bản.' },
    { id: 'g11-seq', grade: 11, title: 'Dãy số, Cấp số cộng & Cấp số nhân', shortLabel: 'CSC & CSN', badge: '150 bài', description: 'Tìm số hạng tổng quát u_n, công sai d, công bội q và tổng S_n.' },
    { id: 'g11-lim-der', grade: 11, title: 'Giới hạn hàm số, Đạo hàm & Tiếp tuyến', shortLabel: 'Giới hạn & Đạo hàm', badge: '180 bài · Có đồ thị', description: 'Khử dạng vô định 0/0, tính đạo hàm f\'(x₀) và hệ số góc tiếp tuyến.' },
    { id: 'g11-explog', grade: 11, title: 'Hàm số, PT & BPT Mũ – Logarit', shortLabel: 'Mũ – Logarit', badge: '150 bài', description: 'Đưa về cùng cơ số, đổi chiều BPT khi 0 < a < 1 và bài toán lãi kép thực tế.' },
    { id: 'g11-space', grade: 11, title: 'Hình học Không gian 3D (Góc, Khoảng cách & Thể tích)', shortLabel: 'Hình không gian 3D', badge: '240 bài · Có hình 3D', description: 'Góc giữa đường và mặt, khoảng cách từ chân đường cao đến mặt bên, thể tích khối chóp/lăng trụ kèm hình 3D SVG.' },
  ],
}

function buildGrade10(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g10-${seq}`, code: `L10-${String(seq).padStart(3, '0')}`, grade: 10, ...item })
    seq++
  }

  // 180 Tập hợp & BPT bậc hai (90 Venn + 90 BPT bậc hai, 15x6 grid = 100% unique)
  for (let i = 0; i < 180; i++) {
    const t = Math.floor(i / 2) // 0..89
    const p = t % 15
    const q = Math.floor(t / 15) // 0..5
    if (i % 2 === 0) {
      const n = 36 + p * 2 // 36..64
      const none = 2 + q // 2..7
      const union = n - none
      const both = 5 + q * 2 + (p % 3)
      const a = Math.min(union - 2, Math.round(union * 0.6) + (p % 4))
      const b = union + both - a
      push({
        topicId: 'g10-sets', topicTitle: THPT_10_11_TOPICS[10][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · Tập hợp Venn', title: `Sơ đồ Venn: Đếm học sinh giỏi cả 2 môn (${n} HS)`,
        prompt: `Một lớp Lớp 10 có $${n}$ học sinh, trong đó $${a}$ em giỏi Toán, $${b}$ em giỏi Tiếng Anh và $${none}$ em không giỏi môn nào trong 2 môn đó. Hỏi có bao nhiêu em giỏi **cả hai môn**?`,
        answer: String(both), acceptedAnswers: [String(both)], unit: 'học sinh',
        hint: '$|A\\cap B| = |A| + |B| - (N - \\text{ngoài})$.',
        solutionSteps: [
          `**Bước 1 (Số học sinh giỏi ít nhất 1 môn):** $|A \\cup B| = ${n} - ${none} = ${union}$ (học sinh).`,
          `**Bước 2 (Áp dụng công thức giao 2 tập hợp):** $|A \\cap B| = ${a} + ${b} - ${union} = \\mathbf{${both}}$ (học sinh).`,
        ],
        quickTrick: 'Luôn trừ số bạn "không thuộc cả 2 nhóm" trước khi áp dụng công thức giao!',
      })
    } else {
      const r1 = -8 + p // -8..6 (15 distinct r1)
      const r2 = r1 + 2 + q * 2 // 6 distinct widths (2, 4, 6, 8, 10, 12)
      const count = r2 - r1 + 1
      const b = -(r1 + r2)
      const c = r1 * r2
      push({
        topicId: 'g10-sets', topicTitle: THPT_10_11_TOPICS[10][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · BPT bậc hai', title: `Đếm nghiệm nguyên của $x^2 ${signExpr(b, 'x')} ${signExpr(c)} \\le 0$`,
        prompt: `Có bao nhiêu **nghiệm nguyên** của bất phương trình $x^2 ${signExpr(b, 'x')} ${signExpr(c)} \\le 0$?`,
        answer: String(count), acceptedAnswers: [String(count)],
        hint: 'Trong trái – ngoài cùng: $a = 1 > 0$ nên lấy đoạn $[x_1; x_2]$!',
        solutionSteps: [
          `**Bước 1 (Tìm nghiệm tam thức bậc hai):** Giải $x^2 ${signExpr(b, 'x')} ${signExpr(c)} = 0 \\iff x_1 = ${r1},\\ x_2 = ${r2}$.`,
          `**Bước 2 (Xét dấu & đếm số nguyên):** Vì $a = 1 > 0$ nên tập nghiệm là $[${r1};\\ ${r2}]$, có $${r2} - (${r1}) + 1 = \\mathbf{${count}}$ nghiệm nguyên.`,
        ],
        quickTrick: 'Số nguyên trong đoạn $[m; n]$ luôn bằng $n - m + 1$!',
      })
    }
  }

  // 180 Parabol bậc hai (3x10x6 = 180 unique, 100% SVG)
  const aChoices = [1, -1, 2]
  for (let i = 0; i < 180; i++) {
    const a = aChoices[i % 3]
    const t = Math.floor(i / 3) // 0..59
    const xv = -4 + (t % 10) // -4..5 (10 distinct)
    const yv = -6 + Math.floor(t / 10) * 3 // 6 distinct (-6, -3, 0, 3, 6, 9)
    const b = -2 * a * xv
    const c = a * xv * xv + yv
    const ans = xv + yv
    const lead = a === 1 ? 'x^2' : a === -1 ? '-x^2' : `${a}x^2`
    push({
      topicId: 'g10-quad', topicTitle: THPT_10_11_TOPICS[10][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 10 · Đỉnh Parabol', title: `Tìm đỉnh I(x₀; y₀) của $y = ${lead} ${signExpr(b, 'x')} ${signExpr(c)}$`,
      prompt: `Parabol $(P): y = ${lead} ${signExpr(b, 'x')} ${signExpr(c)}$ có tọa độ đỉnh $I(x_0; y_0)$. Tính tổng **$x_0 + y_0$**.`,
      diagram: {
        type: 'cubic_function',
        a: 0, b: a, c: b, d: c,
        xRange: [xv - 4, xv + 4],
        yRange: a > 0 ? [yv - 2, yv + 8] : [yv - 8, yv + 2],
        highlights: [{ x: xv, y: yv, label: `I(${xv};${yv})` }],
        caption: `Đỉnh Parabol I(-b/2a; y(x₀))`,
      },
      answer: String(ans), acceptedAnswers: [String(ans)],
      hint: 'Hoành độ đỉnh $x_0 = -\\dfrac{b}{2a}$, thay $x_0$ vào hàm số để tính $y_0$.',
      solutionSteps: [
        `**Bước 1 (Tính hoành độ đỉnh):** $x_0 = -\\dfrac{b}{2a} = -\\dfrac{${b}}{${2 * a}} = ${xv}$.`,
        `**Bước 2 (Thay $x_0$ tìm tung độ đỉnh):** $y_0 = y(${xv}) = ${yv} \\implies x_0 + y_0 = ${xv} + (${yv}) = \\mathbf{${ans}}$.`,
      ],
      quickTrick: 'Casio `MENU 9 → 2 → 2` in thẳng tọa độ đỉnh Parabol!',
    })
  }

  // 180 Hệ thức lượng Tam giác (4 angles × 9 b × 5 c = 180 unique, 100% SVG)
  const cosConfigs = [
    { deg: 60, cosA: 0.5, cosStr: '\\dfrac{1}{2}' },
    { deg: 120, cosA: -0.5, cosStr: '-\\dfrac{1}{2}' },
    { deg: 90, cosA: 0, cosStr: '0' },
  ]
  for (let i = 0; i < 180; i++) {
    const cfg = cosConfigs[i % 3]
    const t = Math.floor(i / 3) // 0..59
    const p = t % 10
    const q = Math.floor(t / 10) // 0..5
    const b = 4 + p * 2 // 10 distinct
    const c = 5 + q * 3 // 6 distinct
    const a2 = b * b + c * c - 2 * b * c * cfg.cosA
    const a = Math.sqrt(a2)
    push({
      topicId: 'g10-trig', topicTitle: THPT_10_11_TOPICS[10][2].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 10 · Định lý Cosin', title: `Định lý Cosin: AC = ${b}, AB = ${c}, góc A = ${cfg.deg}° — tính BC`,
      prompt: `Cho $\\triangle ABC$ có $AC = ${b}$, $AB = ${c}$ và $\\widehat{A} = ${cfg.deg}^\\circ$. Tính độ dài cạnh **$BC$** (làm tròn đến hàng phần trăm).`,
      diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { b: `AC=${b}`, c: `AB=${c}`, a: 'BC = ?', angle: `Â = ${cfg.deg}°` } },
      answer: vnNum(a, 2), acceptedAnswers: accNum(a, 2),
      hint: '$BC^2 = AB^2 + AC^2 - 2\\cdot AB\\cdot AC\\cdot \\cos A$.',
      solutionSteps: [
        `**Bước 1 (Áp dụng Định lí Cosin):** $BC^2 = ${c}^2 + ${b}^2 - 2\\cdot ${c}\\cdot ${b}\\cdot \\cos ${cfg.deg}^\\circ = ${a2}$.`,
        `**Bước 2 (Lấy căn bậc hai):** $BC = \\sqrt{${a2}} \\approx \\mathbf{${vnNum(a, 2)}}$.`,
      ],
      quickTrick: 'Nhớ dấu TRỪ trước $2bc\\cos A$, và $\\cos 120^\\circ = -\\dfrac{1}{2}$!',
    })
  }

  // 180 Vectơ & Tọa độ Oxy (90 dot product + 90 point-line distance, 10x9 grid = 100% unique)
  for (let i = 0; i < 180; i++) {
    const t = Math.floor(i / 2) // 0..89
    const p = t % 10
    const q = Math.floor(t / 10) // 0..8
    if (i % 2 === 0) {
      const ux = -4 + p
      const uy = 1 + (q % 3) * 2
      const vx = 2 + Math.floor(q / 3) * 2
      const vy = -3 + q
      const dot = ux * vx + uy * vy
      push({
        topicId: 'g10-vec', topicTitle: THPT_10_11_TOPICS[10][3].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · Tích vô hướng Oxy', title: `Tính tích vô hướng $\\vec{u}(${ux};${uy}) \\cdot \\vec{v}(${vx};${vy})$`,
        prompt: `Trong mặt phẳng tọa độ $Oxy$, cho $\\vec{u} = (${ux}; ${uy})$ và $\\vec{v} = (${vx}; ${vy})$. Tính tích vô hướng **$\\vec{u}\\cdot\\vec{v}$**.`,
        diagram: { type: 'vector_2d', u: [ux, uy], v: [vx, vy] },
        answer: String(dot), acceptedAnswers: [String(dot)],
        hint: '$\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2$.',
        solutionSteps: [`Áp dụng biểu thức tọa độ tích vô hướng: $\\vec{u}\\cdot\\vec{v} = (${ux})\\cdot(${vx}) + (${uy})\\cdot(${vy}) = \\mathbf{${dot}}$.`],
        quickTrick: 'Tích vô hướng là một CON SỐ (hoành nhân hoành + tung nhân tung)!',
      })
    } else {
      const mx = -3 + p // 10 distinct
      const my = -4 + q // 9 distinct
      const dist = 1 + (p % 5) + Math.floor(q / 3) * 2
      const C = 5 * dist - (3 * mx - 4 * my)
      push({
        topicId: 'g10-vec', topicTitle: THPT_10_11_TOPICS[10][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · Khoảng cách Oxy', title: `Khoảng cách từ M(${mx}; ${my}) đến $3x - 4y ${signExpr(C)} = 0$`,
        prompt: `Trong mặt phẳng $Oxy$, tính khoảng cách từ điểm $M(${mx}; ${my})$ đến đường thẳng $\\Delta: 3x - 4y ${signExpr(C)} = 0$.`,
        diagram: { type: 'vector_2d', u: [mx, my], uLabel: `M(${mx};${my})`, caption: 'd(M, Δ) = |3x₀ − 4y₀ + C| / √(3² + 4²)' },
        answer: String(dist), acceptedAnswers: [String(dist)],
        hint: '$d(M, \\Delta) = \\dfrac{|3x_0 - 4y_0 + C|}{\\sqrt{3^2 + (-4)^2}}$.',
        solutionSteps: [
          `**Bước 1 (Thay tọa độ $M$ vào tử số):** $|3(${mx}) - 4(${my}) ${signExpr(C)}| = ${5 * dist}$.`,
          `**Bước 2 (Chia độ dài vectơ pháp tuyến):** $\\sqrt{3^2 + (-4)^2} = 5 \\implies d(M, \\Delta) = \\dfrac{${5 * dist}}{5} = \\mathbf{${dist}}$.`,
        ],
        quickTrick: 'Luôn đặt dấu giá trị tuyệt đối trên tử và chia $\\sqrt{a^2+b^2}$ dưới mẫu!',
      })
    }
  }

  // 180 Tổ hợp – Chỉnh hợp – Xác suất (90 A_n^k + 90 C_n^k, 30x3 grid = 100% unique)
  const combRoles = [
    '1 tổ trưởng và 1 tổ phó',
    '1 lớp trưởng, 1 lớp phó và 1 bí thư',
    '1 giải Nhất, 1 giải Nhì',
  ]
  const combTasks = [
    'đi trực nhật lớp',
    'tham gia đội tình nguyện Mùa hè xanh',
    'dự thi Olympic Toán cấp trường',
  ]
  for (let i = 0; i < 180; i++) {
    const isPerm = i % 2 === 0
    const t = Math.floor(i / 2) // 0..89
    const p = t % 30
    const q = Math.floor(t / 30) // 0..2
    const n = 6 + p // 6..35 (30 distinct class sizes!)
    const k = q === 1 ? 3 : 2
    const permVal = k === 2 ? n * (n - 1) : n * (n - 1) * (n - 2)
    const combVal = k === 2 ? permVal / 2 : permVal / 6
    const ans = isPerm ? permVal : combVal
    push({
      topicId: 'g10-comb', topicTitle: THPT_10_11_TOPICS[10][4].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 10 · Chỉnh hợp & Tổ hợp',
      title: isPerm ? `Chọn ${combRoles[q]} từ ${n} học sinh` : `Chọn nhóm ${k} bạn ${combTasks[q]} từ ${n} bạn`,
      prompt: isPerm
        ? `Từ một đội gồm $${n}$ học sinh, có bao nhiêu cách chọn ra **${combRoles[q]}**?`
        : `Từ một tập thể gồm $${n}$ học sinh, có bao nhiêu cách chọn ra một **nhóm gồm $${k}$ bạn** ${combTasks[q]}?`,
      answer: String(ans), acceptedAnswers: [String(ans)], unit: 'cách',
      hint: isPerm ? `Có phân biệt chức vụ → Chỉnh hợp $A_{${n}}^{${k}}$.` : `Chọn nhóm không phân biệt thứ tự → Tổ hợp $C_{${n}}^{${k}}$.`,
      solutionSteps: [
        isPerm
          ? `Vì các vị trí khác nhau (có thứ tự) nên số cách chọn là chỉnh hợp: $A_{${n}}^{${k}} = \\mathbf{${ans}}$ (cách).`
          : `Vì nhóm $${k}$ bạn bình đẳng (không phân biệt thứ tự) nên số cách chọn là tổ hợp: $C_{${n}}^{${k}} = \\mathbf{${ans}}$ (cách).`,
      ],
      quickTrick: 'Có thứ tự/chức vụ → $A_n^k$ (`nPr`); Không thứ tự → $C_n^k$ (`nCr`)!',
    })
  }
  return list
}

function buildGrade11(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g11-${seq}`, code: `L11-${String(seq).padStart(3, '0')}`, grade: 11, ...item })
    seq++
  }

  // 180 Lượng giác (6 angles × 6 k1 × 5 k2 = 180 unique, 100% Đường tròn lượng giác SVG!)
  const trigAngles = [
    { deg: 30, sin: '1/2', cos: '√3/2', sinV: 0.5, cosV: Math.sqrt(3) / 2 },
    { deg: 45, sin: '√2/2', cos: '√2/2', sinV: Math.SQRT1_2, cosV: Math.SQRT1_2 },
    { deg: 60, sin: '√3/2', cos: '1/2', sinV: Math.sqrt(3) / 2, cosV: 0.5 },
    { deg: 120, sin: '√3/2', cos: '-1/2', sinV: Math.sqrt(3) / 2, cosV: -0.5 },
    { deg: 135, sin: '√2/2', cos: '-√2/2', sinV: Math.SQRT1_2, cosV: -Math.SQRT1_2 },
    { deg: 150, sin: '1/2', cos: '-√3/2', sinV: 0.5, cosV: -Math.sqrt(3) / 2 },
  ]
  for (let i = 0; i < 180; i++) {
    const info = trigAngles[i % 6]
    const t = Math.floor(i / 6) // 0..29
    const k1 = 2 + (t % 6) // 2..7
    const k2 = 1 + Math.floor(t / 6) // 1..5
    const val = k1 * info.sinV + k2 * info.cosV
    push({
      topicId: 'g11-trig', topicTitle: THPT_10_11_TOPICS[11][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 11 · Đường tròn lượng giác',
      title: `Tính $P = ${k1}\\sin ${info.deg}^\\circ + ${k2}\\cos ${info.deg}^\\circ$`,
      prompt: `Dựa trên đường tròn lượng giác đơn vị, tính giá trị biểu thức $P = ${k1}\\sin ${info.deg}^\\circ + ${k2}\\cos ${info.deg}^\\circ$ (làm tròn đến hàng phần trăm).`,
      diagram: { type: 'trig_unit_circle', angleDeg: info.deg, sinLabel: info.sin, cosLabel: info.cos },
      answer: vnNum(val, 2), acceptedAnswers: accNum(val, 2),
      hint: `Tra trên đường tròn đơn vị: $\\sin ${info.deg}^\\circ = ${info.sin}$, $\\cos ${info.deg}^\\circ = ${info.cos}$.`,
      solutionSteps: [
        `**Bước 1 (Giá trị lượng giác góc $${info.deg}^\\circ$):** $\\sin ${info.deg}^\\circ = ${info.sin},\\; \\cos ${info.deg}^\\circ = ${info.cos}$.`,
        `**Bước 2 (Thay vào biểu thức $P$):** $P = ${k1}\\cdot(${info.sin}) + ${k2}\\cdot(${info.cos}) \\approx \\mathbf{${vnNum(val, 2)}}$.`,
      ],
      quickTrick: 'Chú ý góc tù $\\alpha \\in (90^\\circ; 180^\\circ)$ luôn có $\\sin\\alpha > 0$ nhưng $\\cos\\alpha < 0$!',
    })
  }

  // 150 CSC & CSN (75 CSC + 75 CSN, 15x5 grid = 100% unique)
  for (let i = 0; i < 150; i++) {
    const t = Math.floor(i / 2) // 0..74
    const p = t % 15
    const q = Math.floor(t / 15) // 0..4
    if (i % 2 === 0) {
      const u1 = 2 + p * 2 // 15 distinct
      const d = 2 + q * 2 // 5 distinct (2,4,6,8,10)
      const n = 10 + (p % 6) + q
      const sn = (n * (2 * u1 + (n - 1) * d)) / 2
      push({
        topicId: 'g11-seq', topicTitle: THPT_10_11_TOPICS[11][1].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Cấp số cộng', title: `Tổng ${n} số hạng đầu cấp số cộng (u₁=${u1}, d=${d})`,
        prompt: `Cho cấp số cộng $(u_n)$ với số hạng đầu $u_1 = ${u1}$ và công sai $d = ${d}$. Tính tổng **$S_{${n}}$** của $${n}$ số hạng đầu tiên.`,
        answer: String(sn), acceptedAnswers: [String(sn)],
        hint: '$S_n = \\dfrac{n[2u_1 + (n-1)d]}{2}$.',
        solutionSteps: [
          `Áp dụng công thức tổng cấp số cộng: $S_{${n}} = \\dfrac{${n}\\cdot [2\\cdot ${u1} + (${n} - 1)\\cdot ${d}]}{2} = \\mathbf{${sn}}$.`,
        ],
        quickTrick: 'Kiểm tra nhanh bằng phím tổng `Σ` trên Casio!',
      })
    } else {
      const u1 = 1 + p // 1..15 (15 distinct)
      const qRatio = 2 + (q % 2) // 2 or 3
      const n = 3 + q // 3..7 (5 distinct n!)
      const sn = (u1 * (qRatio ** n - 1)) / (qRatio - 1)
      push({
        topicId: 'g11-seq', topicTitle: THPT_10_11_TOPICS[11][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Cấp số nhân', title: `Tổng ${n} số hạng đầu cấp số nhân (u₁=${u1}, q=${qRatio})`,
        prompt: `Cho cấp số nhân $(u_n)$ với số hạng đầu $u_1 = ${u1}$ và công bội $q = ${qRatio}$. Tính tổng **$S_{${n}}$** của $${n}$ số hạng đầu tiên.`,
        answer: String(sn), acceptedAnswers: [String(sn)],
        hint: '$S_n = u_1\\cdot\\dfrac{q^n - 1}{q - 1}$.',
        solutionSteps: [
          `Áp dụng công thức tổng cấp số nhân: $S_{${n}} = ${u1}\\cdot\\dfrac{${qRatio}^{${n}} - 1}{${qRatio} - 1} = \\mathbf{${sn}}$.`,
        ],
        quickTrick: 'Công thức tổng CSN là $q^n - 1$ (khác $u_n = u_1\\cdot q^{n-1}$)!',
      })
    }
  }

  // 180 Giới hạn & Đạo hàm tiếp tuyến (90 limits + 90 derivatives, 15x6 grid = 100% unique)
  for (let i = 0; i < 180; i++) {
    const t = Math.floor(i / 2) // 0..89
    const p = t % 15
    const q = Math.floor(t / 15) // 0..5
    if (i % 2 === 0) {
      // lim_{x->a} (m*x^2 - m*a^2)/(x - a) = 2*m*a
      const a = 2 + p // 2..16 (15 distinct)
      const m = 1 + q // 1..6 (6 distinct)
      const lim = 2 * m * a
      const numLead = m === 1 ? 'x^2' : `${m}x^2`
      push({
        topicId: 'g11-lim-der', topicTitle: THPT_10_11_TOPICS[11][2].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Giới hạn 0/0', title: `Tính giới hạn $\\lim_{x \\to ${a}} \\dfrac{${numLead} - ${m * a * a}}{x - ${a}}$`,
        prompt: `Tính giới hạn dạng vô định $L = \\lim_{x \\to ${a}} \\dfrac{${numLead} - ${m * a * a}}{x - ${a}}$.`,
        answer: String(lim), acceptedAnswers: [String(lim)],
        hint: `Phân tích tử thức thành $${m === 1 ? '' : m}(x - ${a})(x + ${a})$ rồi rút gọn $(x - ${a})$!`,
        solutionSteps: [
          `**Bước 1 (Khử nhân tử $(x - ${a})$):** $\\dfrac{${numLead} - ${m * a * a}}{x - ${a}} = \\dfrac{${m === 1 ? '' : m}(x - ${a})(x + ${a})}{x - ${a}} = ${m === 1 ? '' : m}(x + ${a})$ (với $x \\ne ${a}$).`,
          `**Bước 2 (Thay $x = ${a}$):** $L = ${m === 1 ? '' : `${m}\\cdot `}(${a} + ${a}) = \\mathbf{${lim}}$.`,
        ],
        quickTrick: 'Casio `CALC x = a + 10^-6` kiểm tra giới hạn trong 2 giây!',
      })
    } else {
      const k = 1 + p // 1..15 (15 distinct)
      const x0 = -2 + q // -2..3 (6 distinct)
      const c0 = 2 + (p % 4)
      const slope = 3 * x0 * x0 - k
      push({
        topicId: 'g11-lim-der', topicTitle: THPT_10_11_TOPICS[11][2].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Đạo hàm & Tiếp tuyến', title: `Hệ số góc tiếp tuyến của $y = x^3 - ${k}x + ${c0}$ tại $x_0 = ${x0}$`,
        prompt: `Tính **hệ số góc tiếp tuyến** của đồ thị hàm số $y = x^3 - ${k}x + ${c0}$ tại điểm có hoành độ $x_0 = ${x0}$.`,
        diagram: { type: 'cubic_function', a: 1, b: 0, c: -k, d: c0, xRange: [-4, 4], yRange: [-8, 10], highlights: [{ x: x0, y: x0 ** 3 - k * x0 + c0, label: `x₀=${x0}` }] },
        answer: String(slope), acceptedAnswers: [String(slope)],
        hint: `Hệ số góc tiếp tuyến là $k = y'(x_0) = 3x_0^2 - ${k}$.`,
        solutionSteps: [
          `**Bước 1 (Tính đạo hàm):** $y'(x) = 3x^2 - ${k}$.`,
          `**Bước 2 (Thay $x_0 = ${x0}$):** Hệ số góc $k = y'(${x0}) = 3\\cdot(${x0})^2 - ${k} = \\mathbf{${slope}}$.`,
        ],
        quickTrick: 'Bấm thẳng phím đạo hàm `d/dx` trên Casio tại $x = x_0$!',
      })
    }
  }

  // 150 Mũ – Logarit (3 bases × 10 a × 5 x0 = 150 unique)
  const logBases = [2, 3, 5]
  for (let i = 0; i < 150; i++) {
    const base = logBases[i % 3]
    const t = Math.floor(i / 3) // 0..49
    const p = t % 10
    const q = Math.floor(t / 10) // 0..4
    const a = 2 + p // 2..11 (10 distinct)
    const x0 = 1 + q * 2 + (p % 2) // 5 distinct per p
    const b = 1 + q * 3
    const rhs = a * x0 + b
    push({
      topicId: 'g11-explog', topicTitle: THPT_10_11_TOPICS[11][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 11 · Phương trình Logarit', title: `Giải phương trình $\\log_${base}(${a}x + ${b}) = \\log_${base}(${rhs})$`,
      prompt: `Tìm nghiệm $x$ của phương trình $\\log_${base}(${a}x + ${b}) = \\log_${base}(${rhs})$.`,
      answer: String(x0), acceptedAnswers: [String(x0)],
      hint: `Điều kiện $${a}x + ${b} > 0$, sau đó cho $${a}x + ${b} = ${rhs}$.`,
      solutionSteps: [
        `**Bước 1 (Điều kiện xác định):** $${a}x + ${b} > 0$.`,
        `**Bước 2 (Khử $\\log_${base}$ hai vế):** $${a}x + ${b} = ${rhs} \\iff ${a}x = ${rhs - b} \\iff x = \\mathbf{${x0}}$ (thỏa ĐKXĐ).`,
      ],
      quickTrick: 'Luôn kiểm tra biểu thức trong logarit $> 0$ trước khi chốt nghiệm!',
    })
  }

  // 240 Hình học không gian 3D (80 + 80 + 80, 10x8 grid = 100% unique)
  for (let i = 0; i < 240; i++) {
    const m = i % 3
    const t = Math.floor(i / 3) // 0..79
    const p = t % 10
    const q = Math.floor(t / 10) // 0..7
    if (m === 0) {
      const a = 3 + p // 3..12 (10 distinct)
      const h = 3 * (1 + q) // 3..24 step 3 (8 distinct)
      const vol = (a * a * h) / 3
      push({
        topicId: 'g11-space', topicTitle: THPT_10_11_TOPICS[11][4].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Thể tích khối chóp 3D',
        title: `Thể tích khối chóp S.ABCD (đáy vuông cạnh ${a}, chiều cao ${h})`,
        prompt: `Cho khối chóp $S.ABCD$ có đáy là hình vuông cạnh $a = ${a}$ và chiều cao $h = ${h}$. Tính **thể tích khối chóp**.`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_square', labels: { a: `a = ${a}`, h: `h = ${h}`, note: 'V = (1/3)·a²·h' } },
        answer: String(vol), acceptedAnswers: [String(vol)],
        hint: '$V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h$.',
        solutionSteps: [`Thể tích khối chóp là: $V = \\dfrac{1}{3}\\cdot ${a}^2 \\cdot ${h} = \\mathbf{${vol}}$.`],
        quickTrick: 'Không quên hệ số $\\dfrac{1}{3}$ của hình chóp!',
      })
    } else if (m === 1) {
      const a = 2 + p // 2..11 (10 distinct)
      const b = 3 + q * 2 // 3..17 odd (8 distinct)
      const c = 4 + p + q
      const invD2 = 1 / (a * a) + 1 / (b * b) + 1 / (c * c)
      const d = 1 / Math.sqrt(invD2)
      push({
        topicId: 'g11-space', topicTitle: THPT_10_11_TOPICS[11][4].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Toán 11 · Khoảng cách trong không gian 3D',
        title: `Khoảng cách từ đỉnh vuông A đến (SBC) (AB=${a}, AC=${b}, SA=${c})`,
        prompt: `Cho tứ diện $S.ABC$ có $SA, AB, AC$ đôi một vuông góc tại $A$ với $AB = ${a},\\ AC = ${b},\\ SA = ${c}$. Tính **khoảng cách $d(A, (SBC))$** (làm tròn đến hàng phần trăm).`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_tri_ortho', labels: { h: `SA = ${c}`, base: `AB=${a}, AC=${b} (vuông tại A)` } },
        answer: vnNum(d, 2), acceptedAnswers: accNum(d, 2),
        hint: 'Công thức tứ diện đôi một vuông góc tại $A$: $\\dfrac{1}{d^2} = \\dfrac{1}{SA^2} + \\dfrac{1}{AB^2} + \\dfrac{1}{AC^2}$.',
        solutionSteps: [
          `**Bước 1 (Áp dụng hệ thức nghịch đảo bình phương tứ diện vuông):** $\\dfrac{1}{d^2} = \\dfrac{1}{${c}^2} + \\dfrac{1}{${a}^2} + \\dfrac{1}{${b}^2}$.`,
          `**Bước 2 (Lấy nghịch đảo & căn bậc hai):** $d = \\dfrac{1}{\\sqrt{\\frac{1}{${c * c}} + \\frac{1}{${a * a}} + \\frac{1}{${b * b}}}} \\approx \\mathbf{${vnNum(d, 2)}}$.`,
        ],
        quickTrick: 'Tứ diện vuông tại $A$ luôn có $\\dfrac{1}{d^2} = \\dfrac{1}{a^2} + \\dfrac{1}{b^2} + \\dfrac{1}{c^2}$!',
      })
    } else {
      const ab = 3 + p * 2 // 3..21 (10 distinct)
      const sa = 4 + q * 3 // 4..25 (8 distinct)
      const deg = (Math.atan(sa / ab) * 180) / Math.PI
      push({
        topicId: 'g11-space', topicTitle: THPT_10_11_TOPICS[11][4].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Góc đường thẳng & mặt phẳng',
        title: `Tính góc giữa SB và đáy (ABC) (SA = ${sa}, AB = ${ab})`,
        prompt: `Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = ${sa}$ và $AB = ${ab}$. Tính góc giữa đường thẳng **$SB$ và mặt phẳng $(ABC)$** (đơn vị độ, làm tròn hàng phần mười).`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_tri_ortho', labels: { h: `SA = ${sa}`, base: `AB = ${ab}` } },
        answer: vnNum(deg, 1), acceptedAnswers: accNum(deg, 1), unit: '°',
        hint: 'Hình chiếu của $SB$ lên $(ABC)$ là $AB$ nên góc cần tìm là $\\widehat{SBA}$ với $\\tan\\widehat{SBA} = \\dfrac{SA}{AB}$.',
        solutionSteps: [
          `**Bước 1 (Xác định góc với mặt phẳng):** Vì $SA \\perp (ABC)$ nên $AB$ là hình chiếu của $SB$ lên $(ABC) \\implies (SB, (ABC)) = \\widehat{SBA}$.`,
          `**Bước 2 (Tính trong $\\triangle SAB$ vuông tại $A$):** $\\tan\\widehat{SBA} = \\dfrac{SA}{AB} = \\dfrac{${sa}}{${ab}} \\implies \\widehat{SBA} \\approx \\mathbf{${vnNum(deg, 1)}^\\circ}$.`,
        ],
        quickTrick: '3 bước tìm góc $(d, (P))$: Giao điểm → Hình chiếu vuông góc → Nối thành tam giác vuông!',
      })
    }
  }
  return list
}

const cache: Partial<Record<10 | 11, MasterProblem[]>> = {}

export function getThpt1011MasterBank(grade: 10 | 11): MasterProblem[] {
  if (!cache[grade]) {
    cache[grade] = grade === 10 ? buildGrade10() : buildGrade11()
  }
  return cache[grade]!
}
