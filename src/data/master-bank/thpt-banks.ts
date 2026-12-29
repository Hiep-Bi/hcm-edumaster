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
    { id: 'g10-quad', grade: 10, title: 'Hàm số bậc hai Parabol & Tối ưu thực tế', shortLabel: '📈 Parabol bậc 2', badge: '180 bài · 100% có đồ thị', description: 'Tọa độ đỉnh, trục đối xứng, GTLN–GTNN của hàm bậc hai kèm đồ thị SVG.' },
    { id: 'g10-trig', grade: 10, title: 'Hệ thức lượng trong Tam giác (Cosin, Sin, Heron)', shortLabel: '📐 Hệ thức lượng', badge: '180 bài · 100% có hình', description: 'Áp dụng định lý Cosin, định lý Sin và tính diện tích tam giác kèm hình vẽ SVG.' },
    { id: 'g10-vec', grade: 10, title: 'Vectơ & Tọa độ Oxy (Đường thẳng, Đường tròn)', shortLabel: '📐 Vectơ & Oxy', badge: '180 bài · 100% có hình', description: 'Tích vô hướng, góc 2 vectơ, khoảng cách điểm đến đường thẳng và bán kính đường tròn kèm SVG.' },
    { id: 'g10-comb', grade: 10, title: 'Quy tắc đếm, Tổ hợp – Chỉnh hợp & Xác suất', shortLabel: 'Tổ hợp & Xác suất', badge: '180 bài', description: 'Hoán vị, chỉnh hợp, tổ hợp, hệ số nhị thức Newton và xác suất cổ điển.' },
  ],
  11: [
    { id: 'g11-trig', grade: 11, title: 'Góc & Công thức Lượng giác (Đường tròn lượng giác)', shortLabel: '📐 Lượng giác', badge: '180 bài · 100% có hình', description: 'Tính giá trị lượng giác trên đường tròn đơn vị, công thức nhân đôi và PT lượng giác cơ bản.' },
    { id: 'g11-seq', grade: 11, title: 'Dãy số, Cấp số cộng & Cấp số nhân', shortLabel: 'CSC & CSN', badge: '150 bài', description: 'Tìm số hạng tổng quát u_n, công sai d, công bội q và tổng S_n.' },
    { id: 'g11-lim-der', grade: 11, title: 'Giới hạn hàm số, Đạo hàm & Tiếp tuyến', shortLabel: '📈 Giới hạn & Đạo hàm', badge: '180 bài · Có đồ thị', description: 'Khử dạng vô định 0/0, tính đạo hàm f\'(x₀) và hệ số góc tiếp tuyến.' },
    { id: 'g11-explog', grade: 11, title: 'Hàm số, PT & BPT Mũ – Logarit', shortLabel: 'Mũ – Logarit', badge: '150 bài', description: 'Đưa về cùng cơ số, đổi chiều BPT khi 0 < a < 1 và bài toán lãi kép thực tế.' },
    { id: 'g11-space', grade: 11, title: 'Hình học Không gian 3D (Góc, Khoảng cách & Thể tích)', shortLabel: '🧊 Hình không gian 3D', badge: '240 bài · 100% có hình 3D', description: 'Góc giữa đường và mặt, khoảng cách từ chân đường cao đến mặt bên, thể tích khối chóp/lăng trụ kèm hình 3D SVG.' },
  ],
}

function buildGrade10(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g10-${seq}`, code: `L10-${String(seq).padStart(3, '0')}`, grade: 10, ...item })
    seq++
  }
  // 180 Tập hợp & BPT bậc hai
  for (let i = 0; i < 180; i++) {
    if (i % 2 === 0) {
      const n = 35 + (i % 25)
      const a = Math.round(n * 0.65), b = Math.round(n * 0.55), none = Math.round(n * 0.1)
      const both = a + b - (n - none)
      push({
        topicId: 'g10-sets', topicTitle: THPT_10_11_TOPICS[10][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · Tập hợp Venn', title: `Sơ đồ Venn: Đếm học sinh giỏi cả 2 môn (${n} HS)`,
        prompt: `Lớp 10A có $${n}$ học sinh, trong đó $${a}$ em giỏi Toán, $${b}$ em giỏi Tiếng Anh và $${none}$ em không giỏi môn nào trong 2 môn đó. Hỏi có bao nhiêu em giỏi **cả hai môn**?`,
        answer: String(both), acceptedAnswers: [String(both)], unit: 'học sinh',
        hint: '$|A\\cap B| = |A| + |B| - (N - \\text{ngoài})$. ',
        solutionSteps: [`$|A\\cap B| = ${a} + ${b} - (${n} - ${none}) = \\mathbf{${both}}$.`],
        quickTrick: 'Luôn trừ số bạn "không thuộc cả 2 nhóm" trước khi áp dụng công thức giao!',
      })
    } else {
      const r1 = -4 + (i % 5), r2 = r1 + 3 + (i % 6)
      const count = r2 - r1 + 1
      const b = -(r1 + r2), c = r1 * r2
      push({
        topicId: 'g10-sets', topicTitle: THPT_10_11_TOPICS[10][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · BPT bậc hai', title: `Đếm nghiệm nguyên của $x^2 ${signExpr(b, 'x')} ${signExpr(c)} \\le 0$`,
        prompt: `Có bao nhiêu **nghiệm nguyên** của bất phương trình $x^2 ${signExpr(b, 'x')} ${signExpr(c)} \\le 0$?`,
        answer: String(count), acceptedAnswers: [String(count)],
        hint: 'Trong trái – ngoài cùng: $a = 1 > 0$ nên lấy đoạn $[x_1; x_2]$!',
        solutionSteps: [`Nghiệm của tam thức là $x_1 = ${r1}, x_2 = ${r2} \\Rightarrow ${r1} \\le x \\le ${r2}$, có **$${count}$** nghiệm nguyên.`],
        quickTrick: 'Số nguyên trong đoạn $[m; n]$ là $n - m + 1$!',
      })
    }
  }
  // 180 Parabol bậc hai (100% có SVG!)
  for (let i = 0; i < 180; i++) {
    const a = i % 2 === 0 ? 1 : -1
    const xv = -3 + (i % 7)
    const yv = -4 + ((i * 2) % 9)
    // y = a*(x - xv)^2 + yv = a*x^2 - 2*a*xv*x + a*xv^2 + yv
    const b = -2 * a * xv
    const c = a * xv * xv + yv
    const ans = xv + yv
    push({
      topicId: 'g10-quad', topicTitle: THPT_10_11_TOPICS[10][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 10 · Đỉnh Parabol', title: `Tìm đỉnh I(x₀; y₀) của Parabol và tính x₀ + y₀`,
      prompt: `Parabol $y = ${a === 1 ? '' : '-'}x^2 ${signExpr(b, 'x')} ${signExpr(c)}$ có tọa độ đỉnh $I(x_0; y_0)$. Tính tổng **$x_0 + y_0$**.`,
      diagram: {
        type: 'cubic_function',
        a: 0, b: a, c: b, d: c,
        xRange: [xv - 4, xv + 4],
        yRange: a > 0 ? [yv - 2, yv + 8] : [yv - 8, yv + 2],
        highlights: [{ x: xv, y: yv, label: `I(${xv};${yv})` }],
        caption: `Đỉnh Parabol I(-b/2a; -Δ/4a)`,
      },
      answer: String(ans), acceptedAnswers: [String(ans)],
      hint: 'Hoành độ đỉnh $x_0 = -\\frac{b}{2a}$, thay $x_0$ vào hàm số để tính $y_0$.',
      solutionSteps: [`$x_0 = ${xv},\\ y_0 = ${yv} \\Rightarrow x_0 + y_0 = \\mathbf{${ans}}$.`],
      quickTrick: 'Casio `MENU 9 → 2 → 2` in thẳng tọa độ đỉnh Parabol!',
    })
  }
  // 180 Hệ thức lượng Tam giác (100% có SVG!)
  for (let i = 0; i < 180; i++) {
    const b = 4 + (i % 10), c = 5 + ((i * 2) % 10)
    const deg = [60, 120, 90][i % 3]
    const cosA = deg === 60 ? 0.5 : deg === 120 ? -0.5 : 0
    const a = Math.sqrt(b * b + c * c - 2 * b * c * cosA)
    push({
      topicId: 'g10-trig', topicTitle: THPT_10_11_TOPICS[10][2].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 10 · Định lý Cosin', title: `Định lý Cosin: b = ${b}, c = ${c}, góc A = ${deg}° — tính cạnh a`,
      prompt: `Cho $\\triangle ABC$ có $AC = ${b}$, $AB = ${c}$ và $\\widehat{A} = ${deg}^\\circ$. Tính độ dài cạnh **$BC$** (làm tròn hàng phần trăm).`,
      diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { b: `AC=${b}`, c: `AB=${c}`, a: 'BC = ?', angle: `Â = ${deg}°` } },
      answer: vnNum(a, 2), acceptedAnswers: accNum(a, 2),
      hint: '$BC^2 = AB^2 + AC^2 - 2\\cdot AB\\cdot AC\\cdot \\cos A$.',
      solutionSteps: [`$BC = \\sqrt{${b}^2 + ${c}^2 - 2(${b})(${c})\\cos ${deg}^\\circ} \\approx \\mathbf{${vnNum(a, 2)}}$.`],
      quickTrick: 'Nhớ dấu TRỪ trước $2bc\\cos A$, và $\\cos 120^\\circ = -\\frac{1}{2}$!',
    })
  }
  // 180 Vectơ & Tọa độ Oxy (100% có SVG!)
  for (let i = 0; i < 180; i++) {
    if (i % 2 === 0) {
      const ux = -3 + (i % 7), uy = 1 + (i % 5)
      const vx = 1 + ((i * 2) % 6), vy = -2 + (i % 6)
      const dot = ux * vx + uy * vy
      push({
        topicId: 'g10-vec', topicTitle: THPT_10_11_TOPICS[10][3].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · Tích vô hướng Oxy', title: `Tính tích vô hướng $\\vec{u}(${ux};${uy}) \\cdot \\vec{v}(${vx};${vy})$`,
        prompt: `Trong mặt phẳng $Oxy$, cho $\\vec{u} = (${ux}; ${uy})$ và $\\vec{v} = (${vx}; ${vy})$. Tính tích vô hướng **$\\vec{u}\\cdot\\vec{v}$**.`,
        diagram: { type: 'vector_2d', u: [ux, uy], v: [vx, vy] },
        answer: String(dot), acceptedAnswers: [String(dot)],
        hint: '$\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2$.',
        solutionSteps: [`$\\vec{u}\\cdot\\vec{v} = (${ux})(${vx}) + (${uy})(${vy}) = \\mathbf{${dot}}$.`],
        quickTrick: 'Tích vô hướng là một CON SỐ, không phải vectơ!',
      })
    } else {
      // Khoảng cách điểm M đến đường thẳng 3x - 4y + C = 0 (|n| = 5)
      const mx = 1 + (i % 6), my = -2 + (i % 6), dist = 2 + (i % 8)
      const C = 5 * dist - (3 * mx - 4 * my)
      push({
        topicId: 'g10-vec', topicTitle: THPT_10_11_TOPICS[10][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 10 · Khoảng cách Oxy', title: `Khoảng cách từ M(${mx}; ${my}) đến đường thẳng $3x - 4y ${signExpr(C)} = 0$`,
        prompt: `Trong $Oxy$, tính khoảng cách từ $M(${mx}; ${my})$ đến đường thẳng $\\Delta: 3x - 4y ${signExpr(C)} = 0$.`,
        diagram: { type: 'vector_2d', u: [mx, my], uLabel: `M(${mx};${my})`, caption: 'd(M, Δ) = |3x₀ − 4y₀ + C| / √(3² + 4²)' },
        answer: String(dist), acceptedAnswers: [String(dist)],
        hint: 'Chia cho $\\sqrt{3^2 + (-4)^2} = 5$!',
        solutionSteps: [`$d(M, \\Delta) = \\frac{${5 * dist}}{5} = \\mathbf{${dist}}$.`],
        quickTrick: 'Luôn có dấu giá trị tuyệt đối trên tử và $\\sqrt{a^2+b^2}$ dưới mẫu!',
      })
    }
  }
  // 180 Tổ hợp – Chỉnh hợp – Xác suất
  for (let i = 0; i < 180; i++) {
    const n = 6 + (i % 9)
    const isPerm = i % 2 === 0
    const ans = isPerm ? n * (n - 1) : (n * (n - 1)) / 2
    push({
      topicId: 'g10-comb', topicTitle: THPT_10_11_TOPICS[10][4].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 10 · Chỉnh hợp & Tổ hợp',
      title: isPerm ? `Chọn 1 lớp trưởng & 1 lớp phó từ ${n} bạn` : `Chọn nhóm 2 bạn trực nhật từ ${n} bạn`,
      prompt: isPerm
        ? `Từ một tổ gồm $${n}$ học sinh, có bao nhiêu cách chọn ra **1 tổ trưởng và 1 tổ phó**?`
        : `Từ một tổ gồm $${n}$ học sinh, có bao nhiêu cách chọn ra một **nhóm gồm 2 bạn** đi trực nhật?`,
      answer: String(ans), acceptedAnswers: [String(ans)], unit: 'cách',
      hint: isPerm ? 'Có phân biệt chức vụ → Chỉnh hợp $A_n^2 = n(n-1)$.' : 'Không phân biệt thứ tự → Tổ hợp $C_n^2 = \\frac{n(n-1)}{2}$.',
      solutionSteps: [isPerm ? `$A_{${n}}^2 = ${n}\\cdot ${n - 1} = \\mathbf{${ans}}$.` : `$C_{${n}}^2 = \\frac{${n}\\cdot ${n - 1}}{2} = \\mathbf{${ans}}$.`],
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
  // 180 Lượng giác (100% có Đường tròn lượng giác SVG!)
  const trigAngles = [
    { deg: 30, sin: '1/2', cos: '√3/2', sinV: 0.5, cosV: Math.sqrt(3) / 2 },
    { deg: 45, sin: '√2/2', cos: '√2/2', sinV: Math.SQRT1_2, cosV: Math.SQRT1_2 },
    { deg: 60, sin: '√3/2', cos: '1/2', sinV: Math.sqrt(3) / 2, cosV: 0.5 },
    { deg: 120, sin: '√3/2', cos: '-1/2', sinV: Math.sqrt(3) / 2, cosV: -0.5 },
    { deg: 135, sin: '√2/2', cos: '-√2/2', sinV: Math.SQRT1_2, cosV: -Math.SQRT1_2 },
    { deg: 150, sin: '1/2', cos: '-√3/2', sinV: 0.5, cosV: -Math.sqrt(3) / 2 },
  ]
  for (let i = 0; i < 180; i++) {
    const info = trigAngles[i % trigAngles.length]
    const k = 2 + (i % 7)
    const val = k * info.sinV + 2 * info.cosV
    push({
      topicId: 'g11-trig', topicTitle: THPT_10_11_TOPICS[11][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 11 · Đường tròn lượng giác',
      title: `Tính $P = ${k}\\sin ${info.deg}^\\circ + 2\\cos ${info.deg}^\\circ$`,
      prompt: `Quan sát đường tròn lượng giác bên dưới và tính giá trị biểu thức $P = ${k}\\sin ${info.deg}^\\circ + 2\\cos ${info.deg}^\\circ$ (làm tròn hàng phần trăm).`,
      diagram: { type: 'trig_unit_circle', angleDeg: info.deg, sinLabel: info.sin, cosLabel: info.cos },
      answer: vnNum(val, 2), acceptedAnswers: accNum(val, 2),
      hint: `Tra trên đường tròn đơn vị: $\\sin ${info.deg}^\\circ = ${info.sin}$, $\\cos ${info.deg}^\\circ = ${info.cos}$.`,
      solutionSteps: [`$P = ${k}\\cdot(${info.sin}) + 2\\cdot(${info.cos}) \\approx \\mathbf{${vnNum(val, 2)}}$.`],
      quickTrick: 'Cẩn thận dấu của $\\cos\\alpha$ khi $\\alpha \\in (90^\\circ; 180^\\circ)$ luôn mang dấu ÂM!',
    })
  }
  // 150 CSC & CSN
  for (let i = 0; i < 150; i++) {
    if (i % 2 === 0) {
      const u1 = 2 + (i % 10), d = 2 + (i % 7), n = 10 + (i % 12)
      const sn = (n * (2 * u1 + (n - 1) * d)) / 2
      push({
        topicId: 'g11-seq', topicTitle: THPT_10_11_TOPICS[11][1].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Cấp số cộng', title: `Tổng ${n} số hạng đầu cấp số cộng (u₁=${u1}, d=${d})`,
        prompt: `Cho cấp số cộng $(u_n)$ với $u_1 = ${u1}, d = ${d}$. Tính tổng **$S_{${n}}$**.`,
        answer: String(sn), acceptedAnswers: [String(sn)],
        hint: '$S_n = \\frac{n[2u_1 + (n-1)d]}{2}$.',
        solutionSteps: [`$S_{${n}} = \\mathbf{${sn}}$.`],
        quickTrick: 'Kiểm tra nhanh bằng phím tổng `Σ` trên Casio!',
      })
    } else {
      const u1 = 1 + (i % 6), q = 2 + (i % 2), n = 4 + (i % 5)
      const sn = (u1 * (q ** n - 1)) / (q - 1)
      push({
        topicId: 'g11-seq', topicTitle: THPT_10_11_TOPICS[11][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Cấp số nhân', title: `Tổng ${n} số hạng đầu cấp số nhân (u₁=${u1}, q=${q})`,
        prompt: `Cho cấp số nhân $(u_n)$ với $u_1 = ${u1}, q = ${q}$. Tính tổng **$S_{${n}}$**.`,
        answer: String(sn), acceptedAnswers: [String(sn)],
        hint: '$S_n = u_1\\cdot\\frac{q^n - 1}{q - 1}$.',
        solutionSteps: [`$S_{${n}} = ${u1}\\cdot\\frac{${q}^{${n}} - 1}{${q} - 1} = \\mathbf{${sn}}$.`],
        quickTrick: 'Công thức tổng CSN là $q^n - 1$ (khác $u_n$ là $q^{n-1}$)!',
      })
    }
  }
  // 180 Giới hạn & Đạo hàm tiếp tuyến
  for (let i = 0; i < 180; i++) {
    if (i % 2 === 0) {
      // lim_{x->a} (x^2 - a^2)/(x - a) = 2a
      const a = 2 + (i % 18)
      const lim = 2 * a
      push({
        topicId: 'g11-lim-der', topicTitle: THPT_10_11_TOPICS[11][2].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Giới hạn 0/0', title: `Tính giới hạn $\\lim_{x \\to ${a}} \\frac{x^2 - ${a * a}}{x - ${a}}$`,
        prompt: `Tính giới hạn $L = \\lim_{x \\to ${a}} \\frac{x^2 - ${a * a}}{x - ${a}}$.`,
        answer: String(lim), acceptedAnswers: [String(lim)],
        hint: 'Phân tích tử $(x - a)(x + a)$ rồi rút gọn $x - a$!',
        solutionSteps: [`$L = \\lim_{x \\to ${a}} (x + ${a}) = \\mathbf{${lim}}$.`],
        quickTrick: 'Casio `CALC x = a + 10^-6` kiểm tra giới hạn trong 2 giây!',
      })
    } else {
      // Hệ số góc tiếp tuyến của y = x^3 - k*x + 2 tại x0
      const k = 1 + (i % 8), x0 = -2 + (i % 6)
      const slope = 3 * x0 * x0 - k
      push({
        topicId: 'g11-lim-der', topicTitle: THPT_10_11_TOPICS[11][2].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Đạo hàm & Tiếp tuyến', title: `Hệ số góc tiếp tuyến của $y = x^3 - ${k}x + 2$ tại $x_0 = ${x0}$`,
        prompt: `Tính **hệ số góc tiếp tuyến** của đồ thị hàm số $y = x^3 - ${k}x + 2$ tại điểm có hoành độ $x_0 = ${x0}$.`,
        diagram: { type: 'cubic_function', a: 1, b: 0, c: -k, d: 2, xRange: [-4, 4], yRange: [-8, 10], highlights: [{ x: x0, y: x0 ** 3 - k * x0 + 2, label: `x₀=${x0}` }] },
        answer: String(slope), acceptedAnswers: [String(slope)],
        hint: 'Hệ số góc tiếp tuyến chính là đạo hàm $k = y\'(x_0) = 3x_0^2 - ' + k + '$.',
        solutionSteps: [`$y'(x) = 3x^2 - ${k} \\Rightarrow y'(${x0}) = 3(${x0})^2 - ${k} = \\mathbf{${slope}}$.`],
        quickTrick: 'Bấm thẳng phím đạo hàm `d/dx` trên Casio tại $x = x_0$!',
      })
    }
  }
  // 150 Mũ – Logarit
  for (let i = 0; i < 150; i++) {
    const a = 2 + (i % 4), x0 = 1 + (i % 8), b = 1 + (i % 6)
    const rhs = a * x0 + b
    push({
      topicId: 'g11-explog', topicTitle: THPT_10_11_TOPICS[11][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 11 · Phương trình Logarit', title: `Giải phương trình $\\log_2(${a}x + ${b}) = \\log_2(${rhs})$`,
      prompt: `Tìm nghiệm $x$ của phương trình $\\log_2(${a}x + ${b}) = \\log_2(${rhs})$.`,
      answer: String(x0), acceptedAnswers: [String(x0)],
      hint: 'Cho biểu thức trong logarit bằng nhau (đối chiếu ĐK $> 0$).',
      solutionSteps: [`$${a}x + ${b} = ${rhs} \\Leftrightarrow x = \\mathbf{${x0}}$ (thỏa mãn).`],
      quickTrick: 'Luôn đặt điều kiện biểu thức trong logarit dương trước khi giải!',
    })
  }
  // 240 Hình học không gian 3D (100% có hình 3D SVG!)
  for (let i = 0; i < 240; i++) {
    const m = i % 3
    if (m === 0) {
      // Thể tích hình chóp S.ABCD đáy vuông cạnh a, SA ⊥ đáy, SA = h
      const a = 3 + (i % 9), h = 3 * (1 + (i % 7))
      const vol = (a * a * h) / 3
      push({
        topicId: 'g11-space', topicTitle: THPT_10_11_TOPICS[11][4].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Thể tích khối chóp 3D',
        title: `Thể tích khối chóp S.ABCD (đáy vuông cạnh ${a}, chiều cao ${h})`,
        prompt: `Cho khối chóp $S.ABCD$ có đáy là hình vuông cạnh $a = ${a}$ và chiều cao $h = ${h}$. Tính **thể tích khối chóp**.`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_square', labels: { a: `a = ${a}`, h: `h = ${h}`, note: 'V = (1/3)·a²·h' } },
        answer: String(vol), acceptedAnswers: [String(vol)],
        hint: '$V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$.',
        solutionSteps: [`$V = \\frac{1}{3}\\cdot ${a}^2 \\cdot ${h} = \\mathbf{${vol}}$.`],
        quickTrick: 'Không quên hệ số $\\frac{1}{3}$ của hình chóp!',
      })
    } else if (m === 1) {
      // Khoảng cách từ chân đường cao A đến mặt bên (SBC) trong tứ diện vuông O.ABC (OA, OB, OC đôi một vuông góc)
      // 1/d^2 = 1/a^2 + 1/b^2 + 1/c^2
      const scale = 1 + (i % 6)
      const a = 2 * scale, b = 3 * scale, c = 6 * scale
      // 1/4 + 1/9 + 1/36 = (9+4+1)/36 = 14/36 => use (3, 4, 12): 1/9 + 1/16 + 1/144 = (16+9+1)/144 = 26/144
      // Even cleaner: (2, 2, 1): 1/4 + 1/4 + 1 = 3/2; or (6, 3, 2): 1/36+1/9+1/4=14/36; best exact: a=b=c=3*scale -> d = a/sqrt(3)
      const d = 1 / Math.sqrt(1 / (a * a) + 1 / (b * b) + 1 / (c * c))
      push({
        topicId: 'g11-space', topicTitle: THPT_10_11_TOPICS[11][4].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Toán 11 · Khoảng cách trong không gian 3D',
        title: `Khoảng cách từ đỉnh vuông A đến (SBC) (AB=${a}, AC=${b}, SA=${c})`,
        prompt: `Cho tứ diện $S.ABC$ có $SA, AB, AC$ đôi một vuông góc tại $A$ với $AB = ${a}, AC = ${b}, SA = ${c}$. Tính **khoảng cách $d(A, (SBC))$** (làm tròn hàng phần trăm).`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_tri_ortho', labels: { h: `SA = ${c}`, base: `AB=${a}, AC=${b} (vuông tại A)` } },
        answer: vnNum(d, 2), acceptedAnswers: accNum(d, 2),
        hint: 'Công thức tứ diện vuông siêu tốc: $\\frac{1}{d^2} = \\frac{1}{SA^2} + \\frac{1}{AB^2} + \\frac{1}{AC^2}$!',
        solutionSteps: [`$\\frac{1}{d^2} = \\frac{1}{${c}^2} + \\frac{1}{${a}^2} + \\frac{1}{${b}^2} \\Rightarrow d \\approx \\mathbf{${vnNum(d, 2)}}$.`],
        quickTrick: 'Tứ diện vuông tại $A$ luôn có $\\frac{1}{d^2} = \\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2}$ — giải trong 5 giây!',
      })
    } else {
      // Góc giữa cạnh bên SB và mặt đáy (ABC) khi SA ⊥ đáy
      const ab = 3 + (i % 10), sa = 3 + ((i * 2) % 10)
      const deg = (Math.atan(sa / ab) * 180) / Math.PI
      push({
        topicId: 'g11-space', topicTitle: THPT_10_11_TOPICS[11][4].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 11 · Góc đường thẳng & mặt phẳng',
        title: `Tính góc giữa SB và đáy (ABC) (SA = ${sa}, AB = ${ab})`,
        prompt: `Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = ${sa}$ và $AB = ${ab}$. Tính góc giữa đường thẳng **$SB$ và mặt phẳng $(ABC)$** (độ, làm tròn hàng phần mười).`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_tri_ortho', labels: { h: `SA = ${sa}`, base: `AB = ${ab}` } },
        answer: vnNum(deg, 1), acceptedAnswers: accNum(deg, 1), unit: '°',
        hint: 'Hình chiếu của $SB$ lên $(ABC)$ là $AB$ nên góc cần tìm là $\\widehat{SBA}$ với $\\tan\\widehat{SBA} = \\frac{SA}{AB}$.',
        solutionSteps: [`$\\tan\\widehat{SBA} = \\frac{${sa}}{${ab}} \\Rightarrow \\widehat{SBA} \\approx \\mathbf{${vnNum(deg, 1)}^\\circ}$.`],
        quickTrick: '3 bước tìm góc $(d, (P))$: Giao điểm → Hình chiếu → Nối lại thành tam giác vuông!',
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
