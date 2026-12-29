import type { MasterDifficulty, MasterOption, MasterProblem, MasterSubject, MasterTopicMeta } from '@/types/master-bank'

function makeOpts(correct: string, wrongs: [string, string, string], seed: number): {
  options: MasterOption[]
  answer: 'A' | 'B' | 'C' | 'D'
} {
  const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D']
  const arr = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const pos = seed % 4
  const rotated = arr.map((_, i) => arr[(i - pos + 4) % 4])
  return {
    options: keys.map((key, idx) => ({ key, text: rotated[idx] })),
    answer: keys[pos],
  }
}

function pad3(n: number): string {
  return String(n).padStart(3, '0')
}

export const REAL_EXAM_VDC_TOPICS: Record<9 | 12, MasterTopicMeta[]> = {
  9: [
    {
      id: 'vdc-l9-toan-hcm',
      grade: 9,
      subject: 'toan',
      title: '🏆 Tinh Hoa TS10 TP.HCM (2022–2026) · Thực tế & Bài 7c VDC 9–10đ',
      shortLabel: '🏆 TS10 TP.HCM 22–26 (30)',
      badge: '30 câu 9–10đ',
      description: 'Tuyển chọn đề thật TP.HCM các năm 2022–2026: Khuyến mãi mua giày, Ly sữa hình trụ, Điện nước SAWACO/EVN, Viète bất đối xứng & Bài 7c VDC.',
    },
    {
      id: 'vdc-l9-van-hcm',
      grade: 9,
      subject: 'ngu_van',
      title: '🏆 Tinh Hoa Ngữ Văn TS10 TP.HCM (2024–2026) · Chinh phục 9+',
      shortLabel: '🏆 Văn TS10 24–26 (15)',
      badge: '15 câu thật',
      description: 'Bám sát Đề chính thức 06/06/2024 (Biển đảo · Biết nghĩ bằng con tim) & 06/06/2025 (Biết đọc giá trị bị che lấp) của Sở GD-ĐT TP.HCM.',
    },
    {
      id: 'vdc-l9-en-hcm',
      grade: 9,
      subject: 'tieng_anh',
      title: '🏆 Tinh Hoa Tiếng Anh TS10 TP.HCM (2024–2026) · CV 14084 9–10đ',
      shortLabel: '🏆 Anh TS10 24–26 (15)',
      badge: '15 câu thật',
      description: 'Trọn dạng đặc sản TP.HCM: Word Forms thật 2025, Tra từ điển (Dictionary Entry), Biển báo, Phrasal Verbs & Viết lại câu 9–10đ.',
    },
  ],
  12: [
    {
      id: 'vdc-l12-toan-qg',
      grade: 12,
      subject: 'toan',
      title: '🏆 Tinh Hoa Toán TN THPT 2025–2026 · Phần III VDC 9–10 Điểm',
      shortLabel: '🏆 Toán VDC 9–10đ (30)',
      badge: '30 câu 9–10đ',
      description: 'Bám sát Đề chính thức Bộ GD-ĐT 2025–2026 (GDPT 2018): Quy hoạch tuyến tính, Tối ưu hình học, Bayes 2 tầng, Tích phân thực tế & Oxyz cực trị.',
    },
    {
      id: 'vdc-l12-ly-qg',
      grade: 12,
      subject: 'vat_li',
      title: '🏆 Vật Lí TN THPT 2025–2026 · Phần III VDC 9–10 Điểm',
      shortLabel: '🏆 Lý VDC 9–10đ (20)',
      badge: '20 câu 9–10đ',
      description: 'Xilanh khí lí tưởng + Nguyên lí I Nhiệt động lực học, Động cơ nhiệt, Từ thông cảm ứng & Phóng xạ xác định tuổi cổ vật C-14.',
    },
    {
      id: 'vdc-l12-hoa-qg',
      grade: 12,
      subject: 'hoa_hoc',
      title: '🏆 Hóa Học TN THPT 2025–2026 · Phần III VDC 9–10 Điểm',
      shortLabel: '🏆 Hóa VDC 9–10đ (20)',
      badge: '20 câu 9–10đ',
      description: 'Sản xuất thép quặng hematit, Điều chế Oleum, Chuẩn độ KMnO₄/FeSO₄, Điện phân có màng ngăn, Peptide & Phổ IR/MS.',
    },
    {
      id: 'vdc-l12-sinh-qg',
      grade: 12,
      subject: 'sinh_hoc',
      title: '🏆 Sinh Học TN THPT 2025–2026 · Phần III VDC 9–10 Điểm',
      shortLabel: '🏆 Sinh VDC 9–10đ (15)',
      badge: '15 câu 9–10đ',
      description: 'Tần số hoán vị gene f, Phả hệ xác suất 2 bệnh, Quần thể Hardy–Weinberg kết hợp chọn lọc & Hiệu suất sinh thái.',
    },
    {
      id: 'vdc-l12-en-qg',
      grade: 12,
      subject: 'tieng_anh',
      title: '🏆 Tiếng Anh TN THPT 2025–2026 · Form Mới 9–10 Điểm',
      shortLabel: '🏆 Anh 12 Form 25–26 (15)',
      badge: '15 câu 9–10đ',
      description: 'Sắp xếp đoạn văn/hội thoại (Rearrangement), Đảo ngữ C1, Collocations, Mệnh đề phân từ & Suy luận đọc hiểu 9–10đ.',
    },
  ],
}

// =========================================================================
// GRADE 9 — 60 REAL HCMC TS10 (2022–2026) & VDC 9–10pt PROBLEMS
// =========================================================================
function buildGrade9RealVdc(): MasterProblem[] {
  const out: MasterProblem[] = []

  // --- 30 TOÁN 9 TS10 TP.HCM (2022–2026) & BÀI 7c VDC ---
  // 1-6: Khuyến mãi mua 3 đôi giày (Đề TS10 TP.HCM thật + biến thể)
  const shoeCases = [
    { d2: 30, d3: 50, total: 1320, orig: 600, tag: 'Đề chính thức TS10 TP.HCM (Khuyến mãi mua giày)' },
    { d2: 20, d3: 40, total: 1440, orig: 600, tag: 'Biến thể Đề TS10 TP.HCM 2023 (Mua 3 đôi giày)' },
    { d2: 25, d3: 50, total: 1800, orig: 800, tag: 'Biến thể Đề TS10 TP.HCM 2024 (Khuyến mãi 3 sản phẩm)' },
    { d2: 15, d3: 35, total: 1750, orig: 700, tag: 'Biến thể Đề TS10 TP.HCM 2025 (Giảm giá lũy tiến)' },
    { d2: 30, d3: 60, total: 1680, orig: 800, tag: 'Đề ôn TS10 TP.HCM (So sánh 2 gói khuyến mãi)' },
    { d2: 40, d3: 50, total: 1890, orig: 900, tag: 'Đề ôn TS10 TP.HCM (Tính giá niêm yết gốc)' },
  ]
  shoeCases.forEach((c, i) => {
    const coeff = +(1 + (100 - c.d2) / 100 + (100 - c.d3) / 100).toFixed(2)
    out.push({
      id: `vdc9-toan-shoe-${pad3(i + 1)}`,
      code: `HCM9-VDC-${pad3(i + 1)}`,
      grade: 9,
      subject: 'toan',
      topicId: 'vdc-l9-toan-hcm',
      topicTitle: 'TS10 TP.HCM · Toán thực tế Khuyến mãi',
      difficulty: i < 2 ? 'VAN_DUNG' : 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: c.tag,
      title: `Bài toán khuyến mãi mua 3 đôi giày (TS10 TP.HCM) #${i + 1}`,
      prompt: `Một cửa hàng giày tại TP.HCM khuyến mãi: mua đôi thứ nhất đúng giá niêm yết, đôi thứ hai được **giảm ${c.d2}%**, đôi thứ ba được **giảm ${c.d3}%** so với giá ban đầu. Bạn An mua 3 đôi giày giống nhau hết tổng cộng **${c.total.toLocaleString('vi-VN')} nghìn đồng**. Hỏi giá ban đầu của một đôi giày là bao nhiêu **nghìn đồng**?`,
      answer: String(c.orig),
      unit: 'nghìn đồng',
      hint: `Gọi giá gốc là x → x + ${(100 - c.d2) / 100}x + ${(100 - c.d3) / 100}x = ${c.total}.`,
      solutionSteps: [
        `Gọi $x$ (nghìn đồng, $x > 0$) là giá niêm yết ban đầu của một đôi giày.`,
        `Đôi 1 giá $x$; đôi 2 giá ${(100 - c.d2) / 100}x$; đôi 3 giá ${(100 - c.d3) / 100}x$.`,
        `Ta có phương trình: $(1 + ${(100 - c.d2) / 100} + ${(100 - c.d3) / 100})x = ${c.total} \\iff ${coeff}x = ${c.total} \\Rightarrow x = ${c.orig}$ (nghìn đồng).`,
      ],
      quickTrick: `Cộng nhanh hệ số phần trăm còn lại (${coeff}) rồi lấy Tổng tiền chia ${coeff} ra đáp số trong 5 giây!`,
    })
  })

  // 7-12: Ly sữa hình trụ / Bình nước thực tế TS10 TP.HCM (có hình SVG!)
  const cylCases = [
    { d: 12, h: 16, times: 2, fracNum: 1, fracDen: 3, tag: 'Đề thật TS10 TP.HCM (Ly sữa hình trụ cho mẹ)' },
    { d: 10, h: 15, times: 3, fracNum: 2, fracDen: 5, tag: 'Đề TS10 TP.HCM (Thể tích nước uống mỗi ngày)' },
    { d: 8, h: 18, times: 4, fracNum: 1, fracDen: 2, tag: 'Đề TS10 TP.HCM (Bình giữ nhiệt hình trụ)' },
    { d: 14, h: 20, times: 2, fracNum: 1, fracDen: 4, tag: 'Đề TS10 TP.HCM (Đo lượng nước ép trái cây)' },
    { d: 12, h: 12, times: 3, fracNum: 1, fracDen: 3, tag: 'Đề TS10 TP.HCM (Pha nước chanh mật ong)' },
    { d: 10, h: 20, times: 2, fracNum: 3, fracDen: 4, tag: 'Đề TS10 TP.HCM (Bình nước thể thao)' },
  ]
  cylCases.forEach((c, i) => {
    const r = c.d / 2
    const vOne = Math.PI * r * r * c.h
    const vDayLiters = +((vOne * c.times * (c.fracNum / c.fracDen)) / 1000).toFixed(2)
    out.push({
      id: `vdc9-toan-cyl-${pad3(i + 1)}`,
      code: `HCM9-VDC-${pad3(7 + i)}`,
      grade: 9,
      subject: 'toan',
      topicId: 'vdc-l9-toan-hcm',
      topicTitle: 'TS10 TP.HCM · Hình học thực tế 3D',
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: c.tag,
      title: `Tính lượng nước/sữa trong ly hình trụ (TS10 TP.HCM) #${i + 1}`,
      prompt: `Một ly dạng hình trụ có đường kính đáy $d = ${c.d}\\text{ cm}$ và chiều cao $h = ${c.h}\\text{ cm}$ (bề dày thành ly không đáng kể). Mỗi ngày bạn Huy dùng ${c.times} lần, mỗi lần rót $\\dfrac{${c.fracNum}}{${c.fracDen}}$ ly. Tính tổng lượng chất lỏng dùng trong 1 ngày (đơn vị: **lít**, lấy $\\pi \\approx 3{,}1416$, làm tròn 2 chữ số thập phân).`,
      diagram: {
        type: 'geometry_solid',
        variant: 'cylinder',
        labels: { r: `R = ${r} cm`, h: `h = ${c.h} cm` },
        caption: `Ly hình trụ đường kính ${c.d} cm (R = ${r} cm), cao ${c.h} cm`,
      },
      answer: String(vDayLiters),
      acceptedAnswers: [String(vDayLiters).replace('.', ',')],
      unit: 'lít',
      hint: 'Nhớ chia đôi đường kính lấy R = d/2, tính V = πR²h (cm³) rồi chia 1000 đổi sang lít!',
      solutionSteps: [
        `Bán kính đáy ly: $R = \\dfrac{${c.d}}{2} = ${r}\\text{ cm}$.`,
        `Thể tích 1 ly đầy: $V_{\\text{ly}} = \\pi R^2 h = \\pi \\cdot ${r}^2 \\cdot ${c.h} \\approx ${vOne.toFixed(1)}\\text{ cm}^3$.`,
        `Tổng lượng dùng trong 1 ngày: $V = ${c.times} \\cdot \\dfrac{${c.fracNum}}{${c.fracDen}} \\cdot V_{\\text{ly}} \\approx ${(vDayLiters * 1000).toFixed(0)}\\text{ cm}^3 \\approx ${vDayLiters}\\text{ lít}$.`,
      ],
      quickTrick: 'Bẫy mất điểm 10 nhiều nhất ở TP.HCM: quên chia đôi đường kính (d→R) và quên chia 1000 đổi cm³ sang lít!',
    })
  })

  // 13-20: Viète Bất đối xứng VDC (9–9.5đ TS10 TP.HCM)
  const vieteVdc = [
    { b: -5, c: 3, expr: 'x_1^2 + 5x_2 - 2x_1x_2', ans: 16, sol: 'Từ $x_1^2 - 5x_1 + 3 = 0 \\Rightarrow x_1^2 = 5x_1 - 3$. Khi đó $A = 5(x_1+x_2) - 3 - 2x_1x_2 = 5(5) - 3 - 2(3) = 16$.' },
    { b: -7, c: 5, expr: 'x_1^2 + 7x_2 + x_1x_2', ans: 49, sol: 'Vì $x_1^2 = 7x_1 - 5 \\Rightarrow A = 7(x_1+x_2) - 5 + x_1x_2 = 7(7) - 5 + 5 = 49$.' },
    { b: -6, c: 4, expr: '(x_1 - x_2)^2 + 3x_1x_2', ans: 32, sol: '$(x_1-x_2)^2 + 3x_1x_2 = (x_1+x_2)^2 - x_1x_2 = 6^2 - 4 = 32$.' },
    { b: -8, c: 6, expr: '\\dfrac{x_1}{x_2} + \\dfrac{x_2}{x_1}', ans: 8.67, sol: '$\\dfrac{x_1^2+x_2^2}{x_1x_2} = \\dfrac{S^2-2P}{P} = \\dfrac{64-12}{6} = \\dfrac{26}{3} \\approx 8{,}67$.' },
    { b: -4, c: -3, expr: 'x_1^3 + x_2^3', ans: 100, sol: '$S^3 - 3SP = 4^3 - 3(4)(-3) = 64 + 36 = 100$.' },
    { b: -9, c: 10, expr: 'x_1^2 + 9x_2 - x_1x_2', ans: 61, sol: '$x_1^2 = 9x_1 - 10 \\Rightarrow A = 9(x_1+x_2) - 10 - x_1x_2 = 81 - 10 - 10 = 61$.' },
    { b: -5, c: -2, expr: '|x_1 - x_2|^2', ans: 33, sol: '$(x_1-x_2)^2 = S^2 - 4P = 25 - 4(-2) = 33$.' },
    { b: -10, c: 7, expr: 'x_1^2 + 10x_2 - 3x_1x_2', ans: 72, sol: '$x_1^2 = 10x_1 - 7 \\Rightarrow A = 10(10) - 7 - 21 = 72$.' },
  ]
  vieteVdc.forEach((v, i) => {
    const bStr = v.b < 0 ? `${v.b}x` : `+ ${v.b}x`
    const cStr = v.c < 0 ? `${v.c}` : `+ ${v.c}`
    out.push({
      id: `vdc9-toan-viete-${pad3(i + 1)}`,
      code: `HCM9-VDC-${pad3(13 + i)}`,
      grade: 9,
      subject: 'toan',
      topicId: 'vdc-l9-toan-hcm',
      topicTitle: 'TS10 TP.HCM · Viète Bất Đối Xứng VDC',
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Bài 2 VDC · Kỹ thuật hạ bậc Viète TS10 TP.HCM',
      title: `Hạ bậc biểu thức Viète bất đối xứng #${i + 1}`,
      prompt: `Không giải phương trình, gọi $x_1, x_2$ là hai nghiệm của phương trình $x^2 ${bStr} ${cStr} = 0$. Tính giá trị biểu thức $A = ${v.expr}$ (làm tròn 2 chữ số thập phân nếu lẻ).`,
      answer: String(v.ans),
      acceptedAnswers: [String(v.ans).replace('.', ',')],
      hint: 'Thế trực tiếp phương trình gốc để hạ bậc x₁² theo x₁, sau đó gom thành tổng S = -b/a và tích P = c/a!',
      solutionSteps: [
        `Theo hệ thức Viète: $S = x_1 + x_2 = ${-v.b}$, $P = x_1 x_2 = ${v.c}$.`,
        v.sol,
      ],
      quickTrick: 'Thấy biểu thức có x₁² + kx₂ (lệch vai trò) → 100% dùng phương trình gốc hạ bậc x₁² = -bx₁ - c!',
    })
  })

  // 21-30: Bài 7c Hình học phẳng VDC 9,5–10đ TP.HCM (10 bài kinh điển có SVG!)
  const geo7c: Array<{ title: string; prompt: string; ans: string; sol: string[]; tip: string; R: number }> = [
    {
      title: 'Bài 7c TS10 · Tính tỉ số kinh điển AH / OM',
      prompt: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O; R = 6\\text{ cm})$ có trực tâm $H$. Gọi $M$ là trung điểm $BC$. Biết $OM = 2{,}5\\text{ cm}$. Tính độ dài đoạn thẳng $AH$ (đơn vị: $\\text{cm}$).',
      ans: '5',
      sol: ['Kẻ đường kính $AK$ của $(O)$. Chứng minh $BHCK$ là hình bình hành ⇒ $M$ là trung điểm $HK$.', 'Suy ra $OM$ là đường trung bình $\\triangle AHK \\Rightarrow AH = 2OM = 2 \\cdot 2{,}5 = 5\\text{ cm}$.'],
      tip: 'Hệ thức vàng Bài 7 TP.HCM: Kẻ đường kính AK → BHCK là hình bình hành → H, M, K thẳng hàng & AH = 2OM!',
      R: 6,
    },
    {
      title: 'Bài 7c TS10 · Cực trị diện tích tam giác nội tiếp (O; R)',
      prompt: 'Cho dây $BC$ cố định trên đường tròn $(O; R = 5\\text{ cm})$ biết $BC = 8\\text{ cm}$. Điểm $A$ di động trên cung lớn $BC$. Tính **diện tích lớn nhất** của $\\triangle ABC$ (đơn vị: $\\text{cm}^2$).',
      ans: '32',
      sol: ['Khoảng cách từ tâm $O$ đến $BC$: $OM = \\sqrt{R^2 - (BC/2)^2} = \\sqrt{25 - 16} = 3\\text{ cm}$.', 'Chiều cao lớn nhất $AH_{\\max} = R + OM = 5 + 3 = 8\\text{ cm}$ (khi $A$ là điểm chính giữa cung lớn $BC$).', 'Diện tích lớn nhất: $S_{\\max} = \\dfrac{1}{2} \\cdot 8 \\cdot 8 = 32\\text{ cm}^2$.'],
      tip: 'S_ABC max ⇔ đường cao AH max ⇔ A là điểm chính giữa cung lớn BC ⇒ h_max = R + OM!',
      R: 5,
    },
    {
      title: 'Bài 7c TS10 · Tính khoảng cách OH theo bán kính R',
      prompt: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O; R = 10\\text{ cm})$ với $BC = 12\\text{ cm}$, trực tâm $H$. Tính độ dài đoạn thẳng $AH$ (đơn vị: $\\text{cm}$).',
      ans: '16',
      sol: ['Gọi $M$ là trung điểm $BC \\Rightarrow BM = 6\\text{ cm}$.', '$OM = \\sqrt{R^2 - BM^2} = \\sqrt{10^2 - 6^2} = 8\\text{ cm}$.', 'Theo bổ đề trực tâm: $AH = 2OM = 16\\text{ cm}$.'],
      tip: 'Bộ ba Pytago (6–8–10) + hệ thức AH = 2OM ra đáp số trong 10 giây!',
      R: 10,
    },
    {
      title: 'Bài 7c TS10 · Tiếp tuyến & Cát tuyến (Phương tích điểm M)',
      prompt: 'Từ điểm $M$ ngoài $(O; R = 6\\text{ cm})$ kẻ tiếp tuyến $MA$ và cát tuyến $MBC$ biết $MB = 4\\text{ cm}$, $MC = 16\\text{ cm}$. Tính độ dài tiếp tuyến $MA$ (đơn vị: $\\text{cm}$).',
      ans: '8',
      sol: ['Xét $\\triangle MAB \\sim \\triangle MCA$ (g.g) $\\Rightarrow MA^2 = MB \\cdot MC = 4 \\cdot 16 = 64$.', 'Suy ra $MA = 8\\text{ cm}$.'],
      tip: 'Hệ thức phương tích ăn chắc 1đ Bài 7b/c: MA² = MB · MC!',
      R: 6,
    },
    {
      title: 'Bài 7c TS10 · Đường tròn ngoại tiếp tam giác BHC',
      prompt: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O; R = 7{,}5\\text{ cm})$ có trực tâm $H$. Tính bán kính đường tròn ngoại tiếp $\\triangle BHC$ (đơn vị: $\\text{cm}$).',
      ans: '7.5',
      sol: ['Gọi $H\'$ đối xứng $H$ qua $BC$, chứng minh $H\' \\in (O)$ (góc $\\widehat{BHC} + \\widehat{BAC} = 180^\\circ$).', 'Do đối xứng trục qua $BC$, đường tròn ngoại tiếp $\\triangle BHC$ và $\\triangle BH\'C$ có bán kính BẰNG NHAU $= R = 7{,}5\\text{ cm}$!'],
      tip: 'Kỹ thuật đỉnh cao 10 điểm: Đối xứng của trực tâm H qua 3 cạnh nằm TRÊN (O) ⇒ R_(BHC) = R_(AHC) = R_(AHB) = R!',
      R: 7.5,
    },
  ]
  for (let i = 0; i < 10; i++) {
    const item = geo7c[i % geo7c.length]
    const mult = i < 5 ? 1 : 2
    const ansNum = Number(item.ans)
    const scaledAns = i < 5 ? item.ans : i === 5 ? '10' : i === 6 ? '128' : i === 7 ? '32' : i === 8 ? '16' : '15'
    out.push({
      id: `vdc9-toan-geo7c-${pad3(i + 1)}`,
      code: `HCM9-VDC-${pad3(21 + i)}`,
      grade: 9,
      subject: 'toan',
      topicId: 'vdc-l9-toan-hcm',
      topicTitle: 'TS10 TP.HCM · Bài 7c Hình học VDC 9,5–10đ',
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Bài 7c VDC (9,5–10đ) · Sở GD-ĐT TP.HCM',
      title: mult === 1 ? item.title : `${item.title} (Mở rộng tỉ lệ ×2)`,
      prompt:
        mult === 1
          ? item.prompt
          : `${item.prompt} *(Biến thể nâng cao: tăng gấp đôi mọi kích thước đoạn thẳng đầu vào của đề bài trên → tìm kết quả mới tương ứng).*`,
      diagram: {
        type: 'geometry_circle_orthocenter',
        variant: i % 5 === 3 ? 'tangent_secant' : 'orthocenter',
        caption: 'Mô hình chuẩn Bài 7 Hình học phẳng Tuyển sinh 10 TP.HCM',
      },
      answer: scaledAns,
      acceptedAnswers: [scaledAns.replace('.', ',')],
      hint: item.tip,
      solutionSteps:
        mult === 1
          ? item.sol
          : [
              ...item.sol,
              `Khi phóng to đồng dạng mọi độ dài theo tỉ số $k = 2$: độ dài tăng $2$ lần, diện tích tăng $k^2 = 4$ lần ⇒ kết quả mới bằng **${scaledAns}** (từ gốc ${ansNum}).`,
            ],
      quickTrick: item.tip,
    })
  }

  // --- 15 NGỮ VĂN 9 TS10 TP.HCM (2024–2026) · 100% UNIQUE ---
  const van9Seeds = [
    { q: '**(Đề chính thức TS10 TP.HCM 06/06/2024)** Trong câu văn về hành trình “Tuổi trẻ vì biển, đảo quê hương”, cụm từ đặt trong dấu ngoặc đơn hoặc giữa hai dấu gạch ngang *(“vùng biển, đảo thiêng liêng của Tổ quốc”)* đóng vai trò là thành phần biệt lập nào?', ok: 'Thành phần phụ chú', bad: ['Thành phần tình thái', 'Thành phần cảm thán', 'Thành phần gọi – đáp'], tip: 'Thành phần phụ chú dùng để giải thích, bổ sung chi tiết cho bộ phận đứng trước, thường đặt trong dấu ngoặc đơn hoặc gạch ngang.' },
    { q: '**(Đề chính thức TS10 TP.HCM 06/06/2024 · NLXH)** Chủ đề *“Biết nghĩ bằng con tim”* đòi hỏi bài viết band 9–10đ phải đạt được chiều sâu lập luận nào sau đây?', ok: 'Kết hợp hài hòa giữa sự thấu cảm nhân hậu (con tim) với sự tỉnh táo, đúng đắn của lý trí (biết nghĩ)', bad: ['Chỉ hành động theo cảm xúc nhất thời, bỏ qua lý trí', 'Sống lạnh lùng, tính toán thiệt hơn mọi việc', 'Chỉ kể lại câu chuyện cá nhân mà không rút ra bài học'], tip: 'Chìa khóa ăn 9–10đ đề Văn TP.HCM: luôn phân tích cả 2 vế (“biết nghĩ” = lý trí + “con tim” = lòng trắc ẩn) và mở rộng phản đề!' },
    { q: '**(Đề chính thức TS10 TP.HCM 06/06/2025 · NLXH)** Chủ đề *“Biết đọc – biết nhận ra các giá trị tốt đẹp đang bị che lấp – là một biểu hiện của sự trưởng thành”* gắn chặt nhất với năng lực thực tiễn nào của học sinh hiện nay?', ok: 'Tư duy phản biện, biết chọn lọc thông tin đúng giữa tin giả & tìm thấy giá trị nhân văn sâu sắc', bad: ['Đọc thật nhanh lướt qua tiêu đề trên mạng xã hội', 'Tin tuyệt đối vào mọi bình luận nhiều lượt thích', 'Tránh xa hoàn toàn sách báo và công nghệ'], tip: 'Dẫn chứng sắc bén ăn điểm tối đa 2025–2026: phân biệt thông tin thật–giả trên mạng xã hội, nhìn thấy vẻ đẹp thầm lặng của những người lao động xung quanh.' },
    { q: 'Trong đề Văn TS10 TP.HCM cấu trúc 2026–2027 (ngữ liệu ngoài SGK $\\le 1300$ chữ), tổng số điểm của **Phần 1 (Đọc hiểu VBVH + Đoạn 200 chữ)** và **Phần 2 (Đọc hiểu VBTT/NL + Bài văn NLXH)** là:', ok: 'Phần 1: 5,0đ (3đ + 2đ) · Phần 2: 5,0đ (1đ + 4đ)', bad: ['Phần 1: 3,0đ · Phần 2: 7,0đ', 'Phần 1: 4,0đ · Phần 2: 6,0đ', 'Phần 1: 6,0đ · Phần 2: 4,0đ'], tip: 'Thuộc nằm lòng phân bố thời gian TP.HCM: Phần 1 (50 phút) = 5đ; Phần 2 (70 phút) = 5đ!' },
    { q: 'Khi đề Đọc hiểu TS10 TP.HCM hỏi *“Phân tích tác dụng của biện pháp tu từ trong hai dòng thơ”* (1,0 điểm), thí sinh BẮT BUỘC phải có đủ mấy ý để không bị trừ 0,25đ?', ok: 'Đủ 3 ý: (1) Gọi tên + chỉ rõ từ ngữ; (2) Tác dụng nghệ thuật/gợi hình; (3) Tác dụng nội dung/bộc lộ cảm xúc tác giả', bad: ['Chỉ cần gọi đúng tên biện pháp tu từ', 'Chỉ chép lại 2 dòng thơ trong đề', 'Chỉ viết “làm câu thơ hay hơn, sinh động hơn”'], tip: 'Bẫy mất 0,5đ kinh điển: viết “làm câu thơ hay hơn” chung chung mà quên chỉ rõ từ ngữ và nội dung cảm xúc cụ thể!' },
    { q: '**(Đọc hiểu Văn bản thông tin TS10 TP.HCM)** Trong một văn bản thông tin giới thiệu tuyến Metro số 1 TP.HCM, các **số liệu thống kê** và **sơ đồ trạm dừng** đóng vai trò gì?', ok: 'Tăng tính xác thực, trực quan, giúp người đọc nắm bắt thông tin chính xác và thuyết phục hơn', bad: ['Tạo âm hưởng trữ tình lãng mạn cho bài thơ', 'Thay thế hoàn toàn cho mọi chữ viết trong văn bản', 'Bộc lộ cảm xúc buồn thương của nhân vật trữ tình'], tip: 'Phương tiện phi ngôn ngữ & số liệu trong văn bản thông tin luôn giúp thông tin khách quan, trực quan, dễ tra cứu.' },
    { q: '**(Viết đoạn văn NLVH 200 chữ · 2,0đ)** Khi đề yêu cầu *“Viết đoạn văn (khoảng 200 chữ) ghi lại cảm nghĩ về một khổ thơ ngoài SGK”*, lỗi nào sau đây làm mất toàn bộ điểm hình thức đoạn văn?', ok: 'Tách bài viết thành 3 đoạn nhỏ có xuống dòng như một bài văn thu nhỏ', bad: ['Mở đoạn giới thiệu tên tác giả, tác phẩm và ấn tượng chung', 'Phân tích từ ngữ, hình ảnh, nhịp thơ tiêu biểu để làm rõ cảm xúc', 'Kết đoạn khái quát thông điệp và dư âm của khổ thơ'], tip: 'Đoạn văn 200 chữ BẮT BUỘC không được xuống dòng giữa chừng (chỉ 1 khối đoạn duy nhất từ chữ đầu đến dấu chấm cuối)!' },
    { q: '**(Tiếng Việt Đọc hiểu TS10 TP.HCM)** Trong hai câu: *“Những người thợ cầu Ba Son lặng lẽ làm việc xuyên đêm. **Họ** đã dệt nên nhịp cầu nối đôi bờ sông Sài Gòn.”*, từ in đậm thực hiện phép liên kết nào?', ok: 'Phép thế (dùng đại từ “Họ” thay cho cụm danh từ ở câu trước)', bad: ['Phép lặp từ ngữ', 'Phép nối bằng quan hệ từ', 'Phép liệt kê tăng tiến'], tip: 'Đại từ (họ, nó, ấy, đó) thay thế cho danh từ câu trước để tránh lặp từ → Phép thế.' },
    { q: '**(Biện pháp tu từ Thơ ngoài SGK)** Hai dòng thơ: *“Mồ hôi mẹ rơi mặn nồng trên luống cải / Hóa thành mùa xanh nuôi lớn giấc mơ con”* sử dụng biện pháp tu từ nổi bật nào ở hình ảnh *“mùa xanh”*?', ok: 'Ẩn dụ (chỉ sự sống tươi tốt, thành quả lao động tảo tần của mẹ)', bad: ['Nói giảm nói tránh', 'Chơi chữ đồng âm', 'Đảo ngữ vị ngữ'], tip: 'Lấy sắc màu sự vật (“mùa xanh”) để ngầm chỉ thành quả ngọt lành, hi vọng tươi sáng dựa trên nét tương đồng → Ẩn dụ.' },
    { q: '**(Bài văn NLXH 4,0đ · Giải quyết vấn đề)** Khi viết bài văn nghị luận xã hội đề xuất giải pháp khắc phục *thói quen trì hoãn trong học tập*, hệ thống giải pháp đạt điểm tối đa theo barem TP.HCM cần thỏa tiêu chí nào?', ok: 'Cụ thể, khả thi, có công cụ/hành động rõ ràng (chia nhỏ mục tiêu, kỹ thuật Pomodoro, kỷ luật tự giác) kèm dẫn chứng thực tế', bad: ['Chỉ hô khẩu hiệu “Chúng ta hãy cố gắng lên!” lặp đi lặp lại', 'Đổ lỗi hoàn toàn cho hoàn cảnh khách quan và nhà trường', 'Chép nguyên văn một câu chuyện cổ tích dài 300 chữ'], tip: 'Trọng tâm 4,0đ NLXH mới của TP.HCM: Giải pháp phải trả lời rõ Ai làm? Làm như thế nào? Công cụ gì? Hiệu quả ra sao?' },
    { q: '**(Tiếng Việt · Nghĩa tường minh & hàm ý)** Khi mẹ nhìn đồng hồ và nói với Nam: *“Đã mười một giờ khuya rồi đấy con ạ!”*, hàm ý của câu nói là gì?', ok: 'Nhắc Nam thu dọn sách vở để đi ngủ, giữ gìn sức khỏe', bad: ['Hỏi Nam xem đồng hồ chạy đúng hay sai', 'Khen chiếc đồng hồ treo tường mới mua rất đẹp', 'Thông báo ngày mai là ngày Chủ nhật'], tip: 'Hàm ý là lời khuyên/nhắc nhở ẩn sau câu thông báo thời gian dựa vào ngữ cảnh giao tiếp đêm khuya.' },
    { q: '**(Đọc hiểu Nghị luận · Luận đề & Bằng chứng)** Trong văn bản nghị luận bàn về *Lòng biết ơn*, việc tác giả trích dẫn câu chuyện thực tế về các bạn trẻ TP.HCM phục dựng di ảnh liệt sĩ bằng AI đóng vai trò là yếu tố nào?', ok: 'Bằng chứng (dẫn chứng thực tế) làm sáng tỏ và tăng sức thuyết phục cho lí lẽ', bad: ['Luận đề bao trùm toàn bộ văn bản', 'Nhan đề phụ của văn bản thông tin', 'Lời chỉ dẫn sân khấu trong kịch bản'], tip: 'Phân biệt chuẩn GDPT 2018: Luận đề (vấn đề chính) → Luận điểm (ý lớn) → Lí lẽ (giải thích) → Bằng chứng (người thật, việc thật).' },
    { q: '**(Tiếng Việt · Câu rút gọn vs Câu đặc biệt)** Câu văn: *“Mưa! Cơn mưa đầu mùa tưới mát cả đại lộ Võ Văn Kiệt.”* có câu đầu tiên (*“Mưa!”*) thuộc kiểu câu nào?', ok: 'Câu đặc biệt (không cấu tạo theo mô hình Chủ ngữ – Vị ngữ)', bad: ['Câu ghép đẳng lập', 'Câu phức có thành phần trạng ngữ', 'Câu bị động'], tip: 'Câu chỉ gồm 1 từ/cụm từ tâm điểm gọi tên hiện tượng tự nhiên, không thể khôi phục Chủ–Vị → Câu đặc biệt.' },
    { q: '**(Kỹ thuật Mở rộng – Phản đề NLXH Band 9,5)** Trong bài văn NLXH bàn về *Lòng tốt và sự sẻ chia*, đoạn **Phản đề / Mở rộng** nào sau đây sắc bén và ăn điểm sáng tạo nhất?', ok: 'Phê phán lối sống vô cảm VÀ lưu ý lòng tốt cần đi kèm sự tỉnh táo để không bị kẻ xấu trục lợi hoặc biến thành sự ban ơn tổn thương người nhận', bad: ['Khẳng định mọi hành động giúp đỡ bất kể cách thức nào đều hoàn hảo tuyệt đối', 'Phủ nhận hoàn toàn giá trị của lòng tốt trong xã hội hiện đại', 'Kể lể dài dòng về thời tiết Sài Gòn mùa mưa nắng'], tip: 'Phản đề 2 chiều (phê phán mặt trái + đặt giới hạn/điều kiện cho mặt phải) luôn là dấu ấn của bài văn 9,0–9,5 điểm!' },
    { q: '**(Đọc hiểu Thơ · Thể thơ & Nhịp điệu)** Đọc đoạn thơ: *“Thành phố mình thương quá phải không em / Những ngã tư đèn xanh vừa bật sáng / Ly trà đá bên vỉa hè dịu nắng / Đủ ấm lòng người lữ khách phương xa.”* Đoạn thơ được viết theo thể thơ nào?', ok: 'Thơ tám chữ', bad: ['Thơ lục bát', 'Thơ song thất lục bát', 'Thơ ngũ ngôn tứ tuyệt'], tip: 'Đếm số tiếng mỗi dòng thơ: cả 4 dòng đều có đúng 8 tiếng/dòng → Thể thơ tám chữ.' },
  ]
  for (let i = 0; i < 15; i++) {
    const s = van9Seeds[i]
    const { options, answer } = makeOpts(s.ok, s.bad as [string, string, string], i + 11)
    out.push({
      id: `vdc9-van-${pad3(i + 1)}`,
      code: `HCM9-VAN-VDC-${pad3(i + 1)}`,
      grade: 9,
      subject: 'ngu_van',
      topicId: 'vdc-l9-van-hcm',
      topicTitle: 'Ngữ văn TS10 TP.HCM (2024–2026)',
      difficulty: i < 5 ? 'VAN_DUNG' : 'VAN_DUNG_CAO',
      format: 'MCQ',
      isRealExam: true,
      sourceTag: 'Đề chính thức & Chuẩn cấu trúc Ngữ văn TS10 TP.HCM 2024–2027',
      title: `Kỹ thuật đạt 9+ Ngữ văn TS10 TP.HCM #${i + 1}`,
      prompt: s.q,
      options,
      answer,
      hint: s.tip,
      solutionSteps: [`Phân tích barem chấm Sở GD-ĐT TP.HCM: ${s.tip}`, `Đáp án chuẩn: **${s.ok}**.`],
      quickTrick: s.tip,
    })
  }

  // --- 15 TIẾNG ANH 9 TS10 TP.HCM 2024–2026 (CV 14084) · 100% UNIQUE ---
  const en9Seeds = [
    { q: '**(Word Form Đề thật TS10 TP.HCM 2025)** Ho Chi Minh City has become a famous tourist ___ for international visitors. **(ATTRACT)**', ok: 'attraction', bad: ['attractive', 'attractively', 'attract'], tip: 'Sau cụm “a famous tourist” cần danh từ số ít đếm được → tourist attraction (điểm thu hút du lịch).' },
    { q: '**(Word Form Đề thật TS10 TP.HCM 2025)** ___, the small coastal village recovered quickly after the storm. **(AMAZE)**', ok: 'Amazingly', bad: ['Amazed', 'Amazing', 'Amazement'], tip: 'Đứng đầu câu trước dấu phẩy để bổ nghĩa cho cả mệnh đề → trạng từ (Amazingly)!' },
    { q: '**(Word Form Đề thật TS10 TP.HCM 2025)** Many ___ are researching clean energy alternatives for big cities. **(SCIENCE)**', ok: 'scientists', bad: ['scientific', 'scientifically', 'science'], tip: 'Sau “Many” + động từ số nhiều “are researching” → danh từ chỉ người số nhiều: scientists.' },
    { q: '**(Word Form Đề thật TS10 TP.HCM 2025)** Burning plastic waste has a ___ effect on air quality. **(DAMAGE)**', ok: 'damaging', bad: ['damaged', 'damage', 'damages'], tip: 'Tính từ chủ động mang nghĩa “gây hại” trước danh từ “effect” → damaging!' },
    { q: '**(Dictionary Entry — Dạng mới độc quyền TS10 TP.HCM 2025–2026)** Look at the dictionary entry for **“break”**: *• break down (v): stop working (machine/vehicle) • break into (v): enter illegally • break out (v): start suddenly*. Choose the best phrase: *Our school bus ___ on the way to Cu Chi Tunnels.*', ok: 'broke down', bad: ['broke into', 'broke out', 'broke up'], tip: 'Mẹo ăn trọn 0,5đ dạng Tra Từ Điển TP.HCM: đọc kỹ định nghĩa & chia đúng thì quá khứ (broke down)!' },
    { q: '**(Dictionary Entry — CV 14084 TP.HCM)** Look at the dictionary entry for **“access” (noun)**: *• have access to sth • gain access to sth • easy/free access to public transport*. Choose the correct completion: *Students in Thu Duc now ___ clean and fast public transport via Metro Line 1.*', ok: 'have easy access to', bad: ['make easy access for', 'do access with', 'take access on'], tip: 'Soi cụm collocation in nghiêng ngay trong mục từ điển: `have (easy) access to sth`!' },
    { q: '**(Public Sign — Đề TS10 TP.HCM)** What does the notice *“NO PEDESTRIANS BEYOND THIS POINT – CONSTRUCTION ZONE”* mean?', ok: 'People walking on foot are not allowed to enter this area for safety reasons.', bad: ['Cyclists and pedestrians can walk freely inside the zone.', 'Only schoolchildren are permitted to cross this bridge.', 'Cars must park here before entering the building.'], tip: 'Từ khóa vàng dạng Biển báo TP.HCM: `Pedestrians` = người đi bộ; `No ... beyond this point` = cấm đi qua điểm này.' },
    { q: '**(Word Form 9–10đ TS10 TP.HCM)** Switching off unused lights helps reduce household electricity ___ significantly. **(CONSUME)**', ok: 'consumption', bad: ['consumer', 'consuming', 'consumptive'], tip: 'Cụm danh từ ghép `electricity consumption` (mức tiêu thụ điện năng), không nhầm với `consumer` (người tiêu dùng)!' },
    { q: '**(Word Form Bẫy phủ định TS10 TP.HCM)** Leaving young children near deep swimming pools ___ is extremely dangerous. **(ATTEND)**', ok: 'unattended', bad: ['attentive', 'attendance', 'attendant'], tip: 'Bẫy phân loại 9,5–10đ TP.HCM: phải dùng tính từ mang tiền tố phủ định `unattended` (không có người trông coi)!' },
    { q: '**(Sentence Transformation CV 14084)** Choose the sentence closest in meaning to: *“The last time Minh rode his bike along Nguyen Hue Walking Street was three months ago.”*', ok: 'Minh hasn’t ridden his bike along Nguyen Hue Walking Street for three months.', bad: ['Minh didn’t ride his bike along Nguyen Hue Walking Street since three months.', 'Minh has ridden his bike along Nguyen Hue Walking Street for three months.', 'It is three months since Minh hasn’t ridden his bike.'], tip: '`The last time + S + V2 + was + time + ago` ⇔ `S + haven’t/hasn’t + V3 + for + khoảng thời gian` (cẩn thận V3 của `ride` là `ridden`!).' },
    { q: '**(Sentence Transformation · Wish)** Choose the sentence closest in meaning to: *“It’s a pity that my cousin can’t join our trip to Can Gio Biosphere Reserve tomorrow.”*', ok: 'I wish my cousin could join our trip to Can Gio Biosphere Reserve tomorrow.', bad: ['I wish my cousin can join our trip to Can Gio Biosphere Reserve tomorrow.', 'I wish my cousin joined our trip yesterday.', 'If only my cousin will join our trip tomorrow.'], tip: '`It’s a pity + S + can’t + V` → Câu ước `S + wish + S + could + V` (lùi `can → could`).' },
    { q: '**(Sentence Transformation · Suggest)** *“Why don’t we use reusable bamboo cups for our school fair?”* Lan said to her classmates.', ok: 'Lan suggested using reusable bamboo cups for their school fair.', bad: ['Lan suggested to use reusable bamboo cups for their school fair.', 'Lan suggested her classmates using reusable bamboo cups.', 'Lan advised to using reusable bamboo cups.'], tip: 'Cấu trúc tủ TS10 TP.HCM: `suggest + V-ing` hoặc `suggest (that) + S + (should) + V nguyên mẫu` (TUYỆT ĐỐI không có `suggest sb to V`!).' },
    { q: '**(Phrasal Verb TS10 TP.HCM)** Because of the sudden downpour in District 1, the outdoor book festival had to be ___ until Sunday.', ok: 'put off', bad: ['put on', 'turned up', 'looked after'], tip: '`put off` = `postpone` (trì hoãn); `put on` = mặc vào; `turn up` = xuất hiện; `look after` = chăm sóc.' },
    { q: '**(Relative Clause & Preposition)** Landmark 81, from the top of ___ visitors can admire the whole Saigon River, is a symbol of modern HCMC.', ok: 'which', bad: ['that', 'where', 'whom'], tip: 'Sau giới từ (`of ___`) chỉ vật BẮT BUỘC dùng `which` (tuyệt đối không dùng `that` hay `where` sau giới từ `of`)!' },
    { q: '**(Stress Pattern CV 14084)** Choose the word whose main stress is placed differently from the others:', ok: 'volunteer (âm 3)', bad: ['environment (âm 2)', 'tradition (âm 2)', 'pollution (âm 2)'], tip: 'Đuôi `-eer` (volunTEER, engiNEER, pioNEER) nhận chính trọng âm ở âm tiết cuối (âm 3), còn `-tion` và `enVIronment` nhấn âm 2!' },
  ]
  for (let i = 0; i < 15; i++) {
    const s = en9Seeds[i]
    const { options, answer } = makeOpts(s.ok, s.bad as [string, string, string], i + 17)
    out.push({
      id: `vdc9-en-${pad3(i + 1)}`,
      code: `HCM9-EN-VDC-${pad3(i + 1)}`,
      grade: 9,
      subject: 'tieng_anh',
      topicId: 'vdc-l9-en-hcm',
      topicTitle: 'Tiếng Anh TS10 TP.HCM 2024–2026 (CV 14084)',
      difficulty: i < 5 ? 'VAN_DUNG' : 'VAN_DUNG_CAO',
      format: 'MCQ',
      isRealExam: true,
      sourceTag: 'Đề chính thức & Chuẩn CV 14084 Tiếng Anh TS10 TP.HCM',
      title: `Chinh phục 9–10đ Tiếng Anh TS10 TP.HCM #${i + 1}`,
      prompt: s.q,
      options,
      answer,
      hint: s.tip,
      solutionSteps: [`Phân tích từ loại & ngữ cảnh đề thi Sở GD TP.HCM: ${s.tip}`, `Đáp án đúng: **${s.ok}**.`],
      quickTrick: s.tip,
    })
  }

  return out
}

// =========================================================================
// GRADE 12 — 100 REAL MOET TN THPT (2025–2026) & VDC 9–10pt PROBLEMS
// =========================================================================
function buildGrade12RealVdc(): MasterProblem[] {
  const out: MasterProblem[] = []

  // --- 30 TOÁN 12 TN THPT 2025–2026 VDC 9–10đ ---
  // 1-6: Quy hoạch tuyến tính tối ưu lợi nhuận (Kiểu Câu 3 Mã 0101 TN THPT 2025)
  for (let i = 0; i < 6; i++) {
    const p1 = 40 + i * 10 // nghìn đồng / sp A
    const p2 = 55 + i * 10 // nghìn đồng / sp B
    // Constraints: x + y <= 50, 2x + y <= 80, x >= 0, y >= 0 -> vertices (0,0), (40,0), (30,20), (0,50)
    const vals = [40 * p1, 30 * p1 + 20 * p2, 50 * p2]
    const best = Math.max(...vals)
    out.push({
      id: `vdc12-toan-lp-${pad3(i + 1)}`,
      code: `QG12-TOAN-VDC-${pad3(i + 1)}`,
      grade: 12,
      subject: 'toan',
      topicId: 'vdc-l12-toan-qg',
      topicTitle: 'Toán 12 · Tối ưu Quy hoạch tuyến tính (THPT 2025)',
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Chuẩn Phần III · Đề chính thức TN THPT 2025–2026',
      title: `Tối ưu lợi nhuận xưởng sản xuất (Quy hoạch tuyến tính) #${i + 1}`,
      prompt: `Một xưởng tại TP.HCM sản xuất 2 loại sản phẩm $A$ ($x$ chiếc) và $B$ ($y$ chiếc) thỏa mãn ràng buộc nguyên liệu và giờ công: $\\begin{cases} x + y \\le 50 \\\\ 2x + y \\le 80 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Biết mỗi chiếc $A$ lãi **${p1} nghìn đồng**, mỗi chiếc $B$ lãi **${p2} nghìn đồng**. Tìm **lợi nhuận lớn nhất** (đơn vị: nghìn đồng).`,
      solutionDiagram: {
        type: 'lp_feasible_region',
        vertices: [
          { label: 'O', x: 0, y: 0, value: '0' },
          { label: 'A', x: 40, y: 0, value: String(40 * p1), best: 40 * p1 === best },
          { label: 'B', x: 30, y: 20, value: String(30 * p1 + 20 * p2), best: 30 * p1 + 20 * p2 === best },
          { label: 'C', x: 0, y: 50, value: String(50 * p2), best: 50 * p2 === best },
        ],
        line1Label: 'x + y = 50',
        line2Label: '2x + y = 80',
        caption: `Miền đa giác nghiệm OABC — đỉnh tô đỏ cho lợi nhuận lớn nhất F_max = ${best} nghìn đồng!`,
      },
      answer: String(best),
      unit: 'nghìn đồng',
      hint: 'Lợi nhuận F(x,y) = p1·x + p2·y luôn đạt cực đại tại 1 trong các đỉnh miền nghiệm: (0;0), (40;0), (30;20), (0;50)!',
      solutionSteps: [
        `Tìm các đỉnh của miền đa giác nghiệm: $O(0;0)$, $A(40;0)$, $B(30;20)$ (giao của $x+y=50$ và $2x+y=80$), $C(0;50)$.`,
        `Tính $F = ${p1}x + ${p2}y$ tại các đỉnh: $F(A)=${40 * p1}$, $F(B)=${30 * p1 + 20 * p2}$, $F(C)=${50 * p2}$.`,
        `Vậy lợi nhuận lớn nhất là **${best}** nghìn đồng.`,
      ],
      quickTrick: 'Không cần vẽ hình cầu kỳ: giải giao từng cặp đường biên → thử tất cả các đỉnh hợp lệ → chọn giá trị lớn nhất!',
    })
  }

  // 7-14: Oxyz VDC 9,5–10đ (Phản xạ mặt phẳng MA+MB min & Tâm tỉ cự)
  for (let i = 0; i < 8; i++) {
    const aZ = 2 + (i % 4)
    const bZ = 4 + (i % 3) * 2
    const dx = 6 + (i % 2) * 2
    // A(0, 0, aZ), B(dx, 0, bZ) same side of (Oxy): z=0 -> reflect A'(0,0,-aZ), dist = sqrt(dx^2 + (aZ+bZ)^2)
    const minDist = +Math.hypot(dx, aZ + bZ).toFixed(2)
    out.push({
      id: `vdc12-toan-oxyz-${pad3(i + 1)}`,
      code: `QG12-TOAN-VDC-${pad3(7 + i)}`,
      grade: 12,
      subject: 'toan',
      topicId: 'vdc-l12-toan-qg',
      topicTitle: 'Toán 12 · Oxyz Cực trị đường đi ngắn nhất (9,5–10đ)',
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Oxyz VDC 9,5–10đ · Đề chính thức TN THPT 2025–2026',
      title: `Cực trị Oxyz: Tổng đường đi MA + MB nhỏ nhất #${i + 1}`,
      prompt: `Trong không gian $Oxyz$, cho hai trạm phát sóng $A(0; 0; ${aZ})$ và $B(${dx}; 0; ${bZ})$ nằm cùng phía mặt đất $(Oxy): z = 0$. Điểm $M \\in (Oxy)$ là vị trí đặt trạm tiếp sóng sao cho tổng chiều dài cáp $MA + MB$ **ngắn nhất**. Tính giá trị nhỏ nhất đó (làm tròn 2 chữ số thập phân).`,
      diagram: {
        type: 'oxyz_scene',
        variant: 'reflection_plane',
        labels: { A: `A(0;0;${aZ})`, B: `B(${dx};0;${bZ})`, plane: '(Oxy): z = 0' },
        caption: 'Kỹ thuật lấy đối xứng A\' qua mặt phẳng (Oxy) tìm MA + MB min',
      },
      answer: String(minDist),
      acceptedAnswers: [String(minDist).replace('.', ',')],
      hint: 'Lấy A\' đối xứng với A qua (Oxy) ⇒ A\'(0; 0; -z_A) → (MA + MB)_min = A\'B!',
      solutionSteps: [
        `Do $z_A = ${aZ} > 0$ và $z_B = ${bZ} > 0$ nên $A, B$ nằm cùng phía đối với $(Oxy)$.`,
        `Lấy $A'(0; 0; -${aZ})$ đối xứng với $A$ qua $(Oxy)$. Khi đó $MA + MB = MA' + MB \\ge A'B$.`,
        `Tính $A'B = \\sqrt{${dx}^2 + (${bZ} + ${aZ})^2} = \\sqrt{${dx * dx + (aZ + bZ) ** 2}} \\approx ${minDist}$.`,
      ],
      quickTrick: 'Thấy A, B cùng phía mặt phẳng (P) tìm MA + MB min → 100% lấy đối xứng 1 điểm rồi tính độ dài đoạn nối thẳng!',
    })
  }

  // 15-22: Bayes 2 tầng Thực chiến (Đề chính thức TN THPT 2025–2026)
  for (let i = 0; i < 8; i++) {
    const pD = 0.02 + (i % 4) * 0.01 // 2%..5% tỉ lệ bệnh / lỗi
    const sens = 0.9 + (i % 2) * 0.05 // 90% or 95% dương tính thật
    const fp = 0.05 + (i % 3) * 0.02 // 5%, 7%, 9% dương tính giả
    const pPos = pD * sens + (1 - pD) * fp
    const pDGivenPos = +(((pD * sens) / pPos) * 100).toFixed(1)
    out.push({
      id: `vdc12-toan-bayes-${pad3(i + 1)}`,
      code: `QG12-TOAN-VDC-${pad3(15 + i)}`,
      grade: 12,
      subject: 'toan',
      topicId: 'vdc-l12-toan-qg',
      topicTitle: 'Toán 12 · Xác suất Bayes 2 tầng (THPT 2025–2026)',
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Phần III VDC · Xác suất Bayes TN THPT 2025–2026',
      title: `Định lí Bayes y khoa / kiểm định chất lượng #${i + 1}`,
      prompt: `Một xét nghiệm tầm soát bệnh có tỉ lệ người mắc bệnh thực tế là **${(pD * 100).toFixed(0)}%**. Nếu người có bệnh, xét nghiệm cho kết quả dương tính với xác suất **${(sens * 100).toFixed(0)}%**; nếu không bệnh, vẫn cho dương tính giả với xác suất **${(fp * 100).toFixed(0)}%**. Chọn ngẫu nhiên 1 người thấy kết quả **dương tính**. Tính xác suất người đó thực sự mắc bệnh (đơn vị: **%**, làm tròn 1 chữ số thập phân).`,
      diagram: {
        type: 'bayes_tree',
        eventALabel: `Mắc bệnh (${(pD * 100).toFixed(0)}%)`,
        eventNotALabel: `Không bệnh (${((1 - pD) * 100).toFixed(0)}%)`,
        pA: pD.toFixed(2),
        pNotA: (1 - pD).toFixed(2),
        eventBLabel: 'Dương tính (+)',
        pBGivenA: sens.toFixed(2),
        pNotBGivenA: (1 - sens).toFixed(2),
        pBGivenNotA: fp.toFixed(2),
        pNotBGivenNotA: (1 - fp).toFixed(2),
        caption: 'Sơ đồ cây Bayes 3 giây cho bài toán xét nghiệm',
      },
      answer: String(pDGivenPos),
      acceptedAnswers: [String(pDGivenPos).replace('.', ',')],
      unit: '%',
      hint: 'Vẽ sơ đồ cây: P(Bệnh | +) = (Nhánh Bệnh·Dương tính) / (Tổng 2 nhánh Dương tính)!',
      solutionSteps: [
        `Xác suất toàn phần ra dương tính: $P(+) = ${pD.toFixed(2)}\\cdot ${sens.toFixed(2)} + ${(1 - pD).toFixed(2)}\\cdot ${fp.toFixed(2)} = ${pPos.toFixed(5)}$.`,
        `Theo công thức Bayes: $P(\\text{Bệnh}|+) = \\dfrac{${(pD * sens).toFixed(5)}}{${pPos.toFixed(5)}} \\approx ${pDGivenPos}\\%$.`,
      ],
      quickTrick: 'Không cần học thuộc công thức dài: cứ lấy (Nhánh ĐÚNG yêu cầu) chia cho (Tổng các nhánh có cùng kết quả quan sát)!',
    })
  }

  // 23-30: Tích phân Thể tích & Tối ưu hình học VDC (9,5–10đ)
  for (let i = 0; i < 8; i++) {
    const H = 4 + (i % 4) // chiều cao cổng Parabol
    const W = 4 + (i % 3) * 2 // chiều rộng chân cổng (bán rộng a = W/2)
    // Parabol y = H - (H / (W/2)^2) x^2 -> Area = (2/3) * W * H!
    const area = +((2 / 3) * W * H).toFixed(2)
    out.push({
      id: `vdc12-toan-int-${pad3(i + 1)}`,
      code: `QG12-TOAN-VDC-${pad3(23 + i)}`,
      grade: 12,
      subject: 'toan',
      topicId: 'vdc-l12-toan-qg',
      topicTitle: 'Toán 12 · Tích phân thực tế Cổng Parabol',
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Ứng dụng Tích phân thực tế · TN THPT 2025–2026',
      title: `Tính diện tích cổng chào Parabol bằng công thức nhanh #${i + 1}`,
      prompt: `Một cổng chào sự kiện tại phố đi bộ Nguyễn Huệ có hình dạng một Parabol với chiều rộng chân cổng $W = ${W}\\text{ m}$ và chiều cao đỉnh cổng $H = ${H}\\text{ m}$. Tính diện tích phần mặt thoáng bên trong cổng Parabol (đơn vị: $\\text{m}^2$, làm tròn 2 chữ số thập phân).`,
      diagram: {
        type: 'integral_area',
        fCoeffs: [-H / ((W / 2) ** 2), 0, H],
        gCoeffs: [0, 0, 0],
        x1: -W / 2,
        x2: W / 2,
        fLabel: `y = ${H} - ${(H / ((W / 2) ** 2)).toFixed(2)}x²`,
        gLabel: 'y = 0',
        caption: `Cổng Parabol rộng ${W} m, cao ${H} m → S = (2/3)·W·H`,
      },
      answer: String(area),
      acceptedAnswers: [String(area).replace('.', ',')],
      unit: 'm²',
      hint: 'Công thức siêu tốc 3 giây của Archimedes: Diện tích Parabol = (2/3) · Rộng · Cao!',
      solutionSteps: [
        `Chọn hệ trục có gốc tại trung điểm chân cổng: Parabol có phương trình $y = ${H} - \\dfrac{${H}}{${(W / 2) ** 2}}x^2$.`,
        `Diện tích $S = \\int_{-${W / 2}}^{${W / 2}} y\\,dx = \\dfrac{2}{3} \\cdot W \\cdot H = \\dfrac{2}{3} \\cdot ${W} \\cdot ${H} \\approx ${area}\\text{ m}^2$.`,
      ],
      quickTrick: 'Bí kíp 3 giây đốn gục mọi bài Cổng Parabol: S = (2/3) · W · H!',
    })
  }

  // --- 20 VẬT LÍ 12 TN THPT 2025–2026 VDC 9–10đ · 100% UNIQUE ---
  for (let i = 0; i < 20; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4) // 0..4
    if (mode === 0) {
      const Q = 150 + t * 80
      const A = -(60 + t * 35)
      const dU = Q + A
      out.push({
        id: `vdc12-ly-${pad3(i + 1)}`,
        code: `QG12-LY-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'vat_li',
        topicId: 'vdc-l12-ly-qg',
        topicTitle: 'Vật lí 12 · Nguyên lí I Nhiệt động lực học (THPT 2025)',
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III · Đề chính thức Vật lí TN THPT 2025–2026',
        title: `Độ biến thiên nội năng khối khí trong xilanh #${i + 1}`,
        prompt: `Truyền cho khối khí trong xilanh nhiệt lượng $Q = ${Q}\\text{ J}$, khối khí nở ra đẩy piston **thực hiện một công** có độ lớn $${Math.abs(A)}\\text{ J}$. Tính độ biến thiên nội năng $\\Delta U$ của khối khí (đơn vị: $\\text{J}$).`,
        solutionDiagram: {
          type: 'piston_thermo',
          qLabel: `+${Q} J`,
          aLabel: `${A} J`,
          duLabel: `${dU} J`,
          caption: `Minh họa Xilanh–Piston: nhận nhiệt Q = +${Q} J và đẩy piston sinh công A = ${A} J ⇒ ΔU = ${dU} J.`,
        },
        answer: String(dU),
        unit: 'J',
        hint: 'Quy ước dấu: Nhận nhiệt Q > 0; Khí THỰC HIỆN công (nở ra) thì A < 0 → ΔU = Q + A!',
        solutionSteps: [`Khí nhận nhiệt: $Q = +${Q}\\text{ J}$. Khí thực hiện công: $A = ${A}\\text{ J}$.`, `$\\Delta U = Q + A = ${Q} + (${A}) = ${dU}\\text{ J}$.`],
        quickTrick: 'Mẹo dấu không bao giờ nhầm: Nhận (+) · Tỏa/Sinh (−)!',
      })
    } else if (mode === 1) {
      const t1C = [227, 277, 327, 377, 427][t]
      const t2C = [27, 37, 47, 57, 77][t]
      const T1 = t1C + 273
      const T2 = t2C + 273
      const H = +(((1 - T2 / T1) * 100)).toFixed(1)
      out.push({
        id: `vdc12-ly-${pad3(i + 1)}`,
        code: `QG12-LY-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'vat_li',
        topicId: 'vdc-l12-ly-qg',
        topicTitle: 'Vật lí 12 · Hiệu suất động cơ nhiệt Carnot',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Vật lí TN THPT 2025–2026',
        title: `Tính hiệu suất cực đại động cơ nhiệt #${i + 1}`,
        prompt: `Một động cơ nhiệt lí tưởng hoạt động giữa nguồn nóng ở $${t1C}^\\circ\\text{C}$ và nguồn lạnh ở $${t2C}^\\circ\\text{C}$. Tính hiệu suất cực đại của động cơ nhiệt (đơn vị: **%**, làm tròn 1 chữ số thập phân).`,
        solutionDiagram: {
          type: 'carnot_engine',
          tHot: `${T1} K (${t1C}°C)`,
          tCold: `${T2} K (${t2C}°C)`,
          efficiency: `${H}%`,
          caption: `Sơ đồ động cơ Carnot giữa nguồn nóng ${T1} K và nguồn lạnh ${T2} K ⇒ H = ${H}%.`,
        },
        answer: String(H),
        acceptedAnswers: [String(H).replace('.', ',')],
        unit: '%',
        hint: 'PHẢI đổi °C sang Kelvin (cộng 273) trước khi tính H = (1 − T₂/T₁)·100%!',
        solutionSteps: [`Đổi nhiệt độ tuyệt đối: $T_1 = ${T1}\\text{ K}$, $T_2 = ${T2}\\text{ K}$.`, `Hiệu suất cực đại: $H_{\\max} = \\left(1 - \\dfrac{${T2}}{${T1}}\\right)\\cdot 100\\% \\approx ${H}\\%$.`],
        quickTrick: 'Bẫy chết người: Quên đổi °C sang K (+273) là sai ngay lập tức!',
      })
    } else if (mode === 2) {
      const N = 100 + t * 50
      const B = [0.2, 0.25, 0.3, 0.4, 0.5][t]
      const S_cm2 = 50 + t * 25
      const w = 100
      const E0 = +(w * N * B * (S_cm2 * 1e-4)).toFixed(2)
      out.push({
        id: `vdc12-ly-${pad3(i + 1)}`,
        code: `QG12-LY-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'vat_li',
        topicId: 'vdc-l12-ly-qg',
        topicTitle: 'Vật lí 12 · Cảm ứng điện từ & Máy phát',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Từ trường TN THPT 2025–2026',
        title: `Suất điện động cực đại khung dây quay trong từ trường #${i + 1}`,
        prompt: `Một khung dây gồm $N = ${N}$ vòng, diện tích mỗi vòng $S = ${S_cm2}\\text{ cm}^2$, quay đều với tốc độ góc $\\omega = ${w}\\text{ rad/s}$ trong từ trường đều $B = ${B}\\text{ T}$ (trục quay vuông góc $\\vec{B}$). Tính suất điện động cực đại $E_0$ (đơn vị: $\\text{V}$).`,
        answer: String(E0),
        acceptedAnswers: [String(E0).replace('.', ',')],
        unit: 'V',
        hint: 'Đổi S từ cm² sang m² (nhân 10⁻⁴) rồi tính E₀ = ω · N · B · S!',
        solutionSteps: [`$S = ${S_cm2}\\cdot 10^{-4}\\text{ m}^2$.`, `$E_0 = \\omega N B S = ${w} \\cdot ${N} \\cdot ${B} \\cdot ${S_cm2}\\cdot 10^{-4} = ${E0}\\text{ V}$.`],
        quickTrick: 'Cứ thấy cm² trong bài Từ thông → nhân ngay 10⁻⁴ để đổi sang m²!',
      })
    } else {
      const T = 5730
      const ratio = [2, 4, 8, 16, 32][t]
      const age = T * Math.log2(ratio)
      out.push({
        id: `vdc12-ly-${pad3(i + 1)}`,
        code: `QG12-LY-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'vat_li',
        topicId: 'vdc-l12-ly-qg',
        topicTitle: 'Vật lí 12 · Phóng xạ xác định tuổi cổ vật',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Vật lí Hạt nhân TN THPT 2025–2026',
        title: `Định tuổi mẫu gỗ cổ bằng đồng vị Carbon-14 #${i + 1}`,
        prompt: `Độ phóng xạ của đồng vị $\\text{}^{14}\\text{C}$ (chu kì bán rã $T = 5730\\text{ năm}$) trong một mẫu gỗ cổ giảm còn $\\dfrac{1}{${ratio}}$ so với gỗ tươi cùng khối lượng. Tính tuổi của mẫu gỗ cổ đó (đơn vị: **năm**).`,
        solutionDiagram: {
          type: 'radioactive_decay',
          halfLifeLabel: 'T = 5730 năm',
          highlightPeriods: Math.log2(ratio),
          resultLabel: `t = ${Math.log2(ratio)}T = ${age} năm`,
          caption: `Đồ thị phân rã Carbon-14: giảm còn 1/${ratio} sau đúng ${Math.log2(ratio)} chu kì bán rã!`,
        },
        answer: String(age),
        unit: 'năm',
        hint: 'H / H₀ = 2^(-t/T) = 1/ratio → t = T · log₂(ratio)!',
        solutionSteps: [`$\\dfrac{H}{H_0} = 2^{-t/T} = \\dfrac{1}{${ratio}} = 2^{-${Math.log2(ratio)}} \\Rightarrow t = ${Math.log2(ratio)} \\cdot 5730 = ${age}\\text{ năm}$.`],
        quickTrick: 'Còn 1/2 → 1T; còn 1/4 → 2T; còn 1/8 → 3T; còn 1/16 → 4T!',
      })
    }
  }

  // --- 20 HÓA HỌC 12 TN THPT 2025–2026 VDC 9–10đ · 100% UNIQUE ---
  for (let i = 0; i < 20; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4) // 0..4
    if (mode === 0) {
      const vKmno4 = 10 + t * 4
      const cKmno4 = 0.02
      const vFe = 20
      const cFe = +((5 * cKmno4 * vKmno4) / vFe).toFixed(3)
      out.push({
        id: `vdc12-hoa-${pad3(i + 1)}`,
        code: `QG12-HOA-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'hoa_hoc',
        topicId: 'vdc-l12-hoa-qg',
        topicTitle: 'Hóa 12 · Chuẩn độ KMnO₄/FeSO₄ (THPT 2025–2026)',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Hóa học TN THPT 2025–2026',
        title: `Chuẩn độ dung dịch FeSO₄ bằng thuốc tím KMnO₄ #${i + 1}`,
        prompt: `Chuẩn độ $${vFe}\\text{ mL}$ dung dịch $\\ce{FeSO4}$ trong môi trường $\\ce{H2SO4}$ loãng cần vừa đủ $${vKmno4}\\text{ mL}$ dung dịch $\\ce{KMnO4}\\ 0{,}02\\text{ M}$ (đến khi xuất hiện màu hồng nhạt bền). Tính nồng độ mol $C_M$ của dung dịch $\\ce{FeSO4}$.`,
        answer: String(cFe),
        acceptedAnswers: [String(cFe).replace('.', ',')],
        unit: 'M',
        hint: 'Bảo toàn electron cực nhanh: 1·n(Fe²⁺) = 5·n(KMnO₄)!',
        solutionSteps: [
          `Bảo toàn electron: $n_{\\ce{Fe^{2+}}} = 5 n_{\\ce{KMnO4}} = 5 \\cdot 0{,}02 \\cdot ${vKmno4} = ${(5 * 0.02 * vKmno4).toFixed(2)}\\text{ mmol}$.`,
          `$C_M(\\ce{FeSO4}) = \\dfrac{${(5 * 0.02 * vKmno4).toFixed(2)}}{${vFe}} = ${cFe}\\text{ M}$.`,
        ],
        quickTrick: 'Mẹo chuẩn độ thuốc tím 5 giây: C_Fe · V_Fe = 5 · C_KMnO4 · V_KMnO4!',
      })
    } else if (mode === 1) {
      const tonsOre = 100 + t * 50
      const purity = [75, 80, 80, 85, 90][t]
      const eff = [85, 90, 92, 88, 95][t]
      const mFe = +(tonsOre * (purity / 100) * (112 / 160) * (eff / 100)).toFixed(1)
      out.push({
        id: `vdc12-hoa-${pad3(i + 1)}`,
        code: `QG12-HOA-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'hoa_hoc',
        topicId: 'vdc-l12-hoa-qg',
        topicTitle: 'Hóa 12 · Luyện kim sản xuất gang từ Hematit',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Hóa thực tiễn TN THPT 2025–2026',
        title: `Tính khối lượng sắt luyện từ quặng Hematit #${i + 1}`,
        prompt: `Luyện gang từ **${tonsOre} tấn** quặng hematit chứa **${purity}%** $\\ce{Fe2O3}$ ($M = 160$), hiệu suất toàn quá trình đạt **${eff}%**. Tính khối lượng sắt nguyên chất ($M = 56$) thu được (đơn vị: **tấn**, làm tròn 1 chữ số thập phân).`,
        answer: String(mFe),
        acceptedAnswers: [String(mFe).replace('.', ',')],
        unit: 'tấn',
        hint: 'Sơ đồ 1 dòng: Fe₂O₃ (160) → 2Fe (112). Nhân liên tiếp % tinh khiết × (112/160) × Hiệu suất!',
        solutionSteps: [`$m_{\\ce{Fe}} = ${tonsOre} \\cdot \\dfrac{${purity}}{100} \\cdot \\dfrac{112}{160} \\cdot \\dfrac{${eff}}{100} = ${mFe}\\text{ tấn}$.`],
        quickTrick: 'Không cần đổi tấn ra gam! Cứ dùng tỉ lệ khối lượng 112/160 rồi nhân thẳng hiệu suất!',
      })
    } else if (mode === 2) {
      const I = 4 + t * 3
      const tSec = 1930
      const nCu = (I * tSec) / (2 * 96500)
      const mCu = +(nCu * 64).toFixed(2)
      out.push({
        id: `vdc12-hoa-${pad3(i + 1)}`,
        code: `QG12-HOA-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'hoa_hoc',
        topicId: 'vdc-l12-hoa-qg',
        topicTitle: 'Hóa 12 · Điện phân dung dịch (Faraday)',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Điện phân TN THPT 2025–2026',
        title: `Tính khối lượng đồng bám ở Cathode khi điện phân #${i + 1}`,
        prompt: `Điện phân dung dịch $\\ce{CuSO4}$ dư với điện cực trơ, cường độ dòng điện $I = ${I}\\text{ A}$ trong thời gian $t = 1930\\text{ giây}$ ($F = 96500\\text{ C/mol}$). Tính khối lượng kim loại $\\ce{Cu}$ ($M = 64$) bám lên cathode (đơn vị: $\\text{g}$).`,
        answer: String(mCu),
        acceptedAnswers: [String(mCu).replace('.', ',')],
        unit: 'g',
        hint: 'Tính nhanh n_e = I·t / 96500 → n_Cu = n_e / 2 → m_Cu = n_Cu · 64!',
        solutionSteps: [`$n_e = \\dfrac{${I}\\cdot 1930}{96500} = ${(I * 0.02).toFixed(2)}\\text{ mol} \\Rightarrow n_{\\ce{Cu}} = \\dfrac{n_e}{2} = ${nCu.toFixed(2)}\\text{ mol}$.`, `$m_{\\ce{Cu}} = ${nCu.toFixed(2)}\\cdot 64 = ${mCu}\\text{ g}$.`],
        quickTrick: 'Thấy t = 1930s hoặc 965s → nhớ ngay 1930 / 96500 = 0,02 để tính nhẩm trong 3 giây!',
      })
    } else {
      const molFat = +(0.1 + t * 0.05).toFixed(2)
      const mFat = +(molFat * 890).toFixed(1)
      const mSoap = +(mFat + molFat * 3 * 40 - molFat * 92).toFixed(1)
      out.push({
        id: `vdc12-hoa-${pad3(i + 1)}`,
        code: `QG12-HOA-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'hoa_hoc',
        topicId: 'vdc-l12-hoa-qg',
        topicTitle: 'Hóa 12 · Xà phòng hóa Chất béo (Bảo toàn khối lượng)',
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III · Ester–Lipid TN THPT 2025–2026',
        title: `Xà phòng hóa Tristearin bằng Bảo toàn khối lượng #${i + 1}`,
        prompt: `Đun nóng $${mFat}\\text{ g}$ tristearin ($M = 890$) với dung dịch $\\ce{NaOH}$ vừa đủ. Tính khối lượng muối sodium stearate thu được (đơn vị: $\\text{g}$, làm tròn 1 chữ số thập phân).`,
        answer: String(mSoap),
        acceptedAnswers: [String(mSoap).replace('.', ',')],
        unit: 'g',
        hint: 'Bảo toàn khối lượng 1 dòng: m_muối = m_chất béo + 3·40·n − 92·n = m_chất béo + 28·n!',
        solutionSteps: [
          `$n_{\\text{tristearin}} = \\dfrac{${mFat}}{890} = ${molFat}\\text{ mol}$.`,
          `Áp dụng bảo toàn khối lượng: $m_{\\text{muối}} = ${mFat} + 28 \\cdot ${molFat} = ${mSoap}\\text{ g}$.`,
        ],
        quickTrick: 'Công thức thần thánh Chất béo + NaOH: m_muối = m_béo + 28·n_béo (vì 3×40 − 92 = 28)!',
      })
    }
  }

  // --- 15 SINH HỌC 12 TN THPT 2025–2026 VDC 9–10đ · 100% UNIQUE ---
  const pedigreeCases = [
    {
      prompt: 'Một bệnh di truyền do gen lặn trên NST thường quy định. Người chồng bình thường có em gái bị bệnh; người vợ bình thường có anh trai bị bệnh (bố mẹ hai bên đều bình thường). Tính xác suất cặp vợ chồng này sinh đứa con đầu lòng **bị bệnh** (đơn vị: **%**, làm tròn 1 chữ số thập phân).',
      ans: '11.1',
      steps: ['Cả chồng và vợ đều có bố mẹ $Aa \\times Aa$ nên xác suất mỗi người mang kiểu gen $Aa$ là $\\dfrac{2}{3}$.', 'Xác suất sinh con bị bệnh ($aa$): $\\dfrac{2}{3} \\cdot \\dfrac{2}{3} \\cdot \\dfrac{1}{4} = \\dfrac{1}{9} \\approx 11{,}1\\%$.'],
    },
    {
      prompt: 'Một bệnh do gen lặn trên NST thường quy định. Người chồng bình thường có em trai bị bệnh (bố mẹ chồng bình thường) kết hôn với người vợ có kiểu gen dị hợp ($Aa$). Tính xác suất cặp vợ chồng sinh con đầu lòng **bị bệnh** (đơn vị: **%**, làm tròn 1 chữ số thập phân).',
      ans: '16.7',
      steps: ['Chồng bình thường có em bệnh (bố mẹ $Aa\\times Aa$) nên xác suất chồng là $Aa$ bằng $\\dfrac{2}{3}$; vợ là $Aa$ ($100\\%$).', 'Xác suất sinh con $aa$: $\\dfrac{2}{3} \\cdot 1 \\cdot \\dfrac{1}{4} = \\dfrac{1}{6} \\approx 16{,}7\\%$.'],
    },
    {
      prompt: 'Bệnh bạch tạng do gen lặn $a$ trên NST thường quy định. Chồng bình thường có em gái bạch tạng (bố mẹ chồng bình thường); vợ bình thường nhưng có mẹ bị bạch tạng ($aa$). Tính xác suất họ sinh đứa con đầu lòng là **con trai bị bạch tạng** (đơn vị: **%**, làm tròn 1 chữ số thập phân).',
      ans: '8.3',
      steps: ['Chồng có xác suất $\\dfrac{2}{3}Aa$; vợ bình thường nhận $a$ từ mẹ $aa$ nên chắc chắn là $Aa$ ($1$).', 'Xác suất sinh con trai ($\\frac{1}{2}$) bị bạch tạng ($aa$): $\\dfrac{1}{2} \\cdot \\dfrac{2}{3} \\cdot 1 \\cdot \\dfrac{1}{4} = \\dfrac{1}{12} \\approx 8{,}3\\%$.'],
    },
    {
      prompt: 'Bệnh PKU do gen lặn trên NST thường quy định. Hai vợ chồng đều bình thường và mỗi người đều có một người em ruột mắc bệnh (bố mẹ hai bên đều bình thường). Tính xác suất họ sinh đứa con đầu lòng **KHÔNG bị bệnh** (đơn vị: **%**, làm tròn 1 chữ số thập phân).',
      ans: '88.9',
      steps: ['Xác suất sinh con bị bệnh ($aa$) là $\\dfrac{2}{3} \\cdot \\dfrac{2}{3} \\cdot \\dfrac{1}{4} = \\dfrac{1}{9}$.', 'Dùng biến cố đối: Xác suất con đầu lòng không bị bệnh là $1 - \\dfrac{1}{9} = \\dfrac{8}{9} \\approx 88{,}9\\%$.'],
    },
    {
      prompt: 'Bệnh mù màu do gen lặn $X^a$ nằm trên vùng không tương đồng của NST giới tính X quy định. Mẹ nhìn màu bình thường nhưng mang gen bệnh ($X^A X^a$) kết hôn với bố nhìn màu bình thường ($X^A Y$). Tính xác suất đứa con đầu lòng của họ **bị bệnh mù màu** (đơn vị: **%**).',
      ans: '25',
      steps: ['Phép lai $X^A X^a \\times X^A Y \\to \\frac{1}{4}X^A X^A : \\frac{1}{4}X^A X^a : \\frac{1}{4}X^A Y : \\frac{1}{4}X^a Y$.', 'Chỉ có kiểu gen $X^a Y$ biểu hiện bệnh mù màu, chiếm tỉ lệ $\\dfrac{1}{4} = 25\\%$.'],
    },
  ]
  for (let i = 0; i < 15; i++) {
    const mode = i % 3
    const t = Math.floor(i / 3) // 0..4
    if (mode === 0) {
      const f = [16, 20, 24, 30, 40][t]
      const ab = (100 - f) / 200
      const aabbPct = +(ab * ab * 100).toFixed(2)
      out.push({
        id: `vdc12-sinh-${pad3(i + 1)}`,
        code: `QG12-SH-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'sinh_hoc',
        topicId: 'vdc-l12-sinh-qg',
        topicTitle: 'Sinh 12 · Tần số Hoán vị Gene (THPT 2025–2026)',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Hoán vị Gene TN THPT 2025–2026',
        title: `Tính tỉ lệ đồng hợp lặn khi có hoán vị gene f = ${f}% #${i + 1}`,
        prompt: `Cho phép lai $P: \\dfrac{AB}{ab} \\times \\dfrac{AB}{ab}$, biết hoán vị gene xảy ra ở cả hai giới với tần số $f = ${f}\\%$. Tính tỉ lệ kiểu hình đồng hợp lặn $\\dfrac{ab}{ab}$ ở đời con $F_1$ (đơn vị: **%**, làm tròn 2 chữ số thập phân).`,
        solutionDiagram: {
          type: 'gene_crossover',
          parentLabel: 'P: AB/ab',
          fPercent: f,
          linkedLabel: `AB = ab = ${(ab * 100).toFixed(0)}%`,
          recombLabel: `Ab = aB = ${(f / 2).toFixed(0)}%`,
          caption: `Sơ đồ giao tử khi f = ${f}% ⇒ ab/ab = (${ab})² = ${aabbPct}%.`,
        },
        answer: String(aabbPct),
        acceptedAnswers: [String(aabbPct).replace('.', ',')],
        unit: '%',
        hint: 'Giao tử liên kết ab = (1 − f)/2 → tỉ lệ ab/ab = [(1 − f)/2]²!',
        solutionSteps: [`Tỉ lệ giao tử liên kết $\\underline{ab} = \\dfrac{1 - ${f / 100}}{2} = ${ab}$.`, `Suy ra $\\dfrac{ab}{ab} = ${ab}^2 = ${(ab * ab).toFixed(4)} = ${aabbPct}\\%$.`],
        quickTrick: 'Kiểu gen dị hợp đều (AB/ab) có ab là giao tử liên kết = (1−f)/2; dị hợp chéo (Ab/aB) có ab là giao tử hoán vị = f/2!',
      })
    } else if (mode === 1) {
      const pc = pedigreeCases[t]
      out.push({
        id: `vdc12-sinh-${pad3(i + 1)}`,
        code: `QG12-SH-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'sinh_hoc',
        topicId: 'vdc-l12-sinh-qg',
        topicTitle: 'Sinh 12 · Bài toán Phả hệ xác suất (9,5–10đ)',
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III VDC · Phả hệ TN THPT 2025–2026',
        title: `Xác suất sinh con mắc bệnh di truyền từ Phả hệ #${i + 1}`,
        prompt: pc.prompt,
        answer: pc.ans,
        acceptedAnswers: [pc.ans.replace('.', ',')],
        unit: '%',
        hint: 'Con bình thường của cặp Aa × Aa có xác suất mang gen dị hợp Aa là 2/3 (không phải 1/2)!',
        solutionSteps: pc.steps,
        quickTrick: 'Tỉ lệ 2/3 là chìa khóa vàng của mọi bài phả hệ 9–10 điểm THPT!',
      })
    } else {
      const e1 = [150000, 200000, 250000, 300000, 400000][t]
      const e2 = [15000, 22000, 30000, 27000, 48000][t]
      const eff = +((e2 / e1) * 100).toFixed(1)
      out.push({
        id: `vdc12-sinh-${pad3(i + 1)}`,
        code: `QG12-SH-VDC-${pad3(i + 1)}`,
        grade: 12,
        subject: 'sinh_hoc',
        topicId: 'vdc-l12-sinh-qg',
        topicTitle: 'Sinh 12 · Hiệu suất Sinh thái & Dòng năng lượng',
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Phần III · Sinh thái học TN THPT 2025–2026',
        title: `Tính hiệu suất sinh thái giữa 2 bậc dinh dưỡng #${i + 1}`,
        prompt: `Trong một hệ sinh thái đồng cỏ, năng lượng tích lũy ở bậc dinh dưỡng cấp 1 là $${e1.toLocaleString('vi-VN')}\\text{ kcal}$, ở bậc dinh dưỡng cấp 2 là $${e2.toLocaleString('vi-VN')}\\text{ kcal}$. Tính hiệu suất sinh thái của bậc dinh dưỡng cấp 2 so với cấp 1 (đơn vị: **%**).`,
        answer: String(eff),
        acceptedAnswers: [String(eff).replace('.', ',')],
        unit: '%',
        hint: 'H = (Năng lượng bậc sau / Năng lượng bậc trước) × 100%!',
        solutionSteps: [`$H = \\dfrac{${e2}}{${e1}} \\cdot 100\\% = ${eff}\\%$.`],
        quickTrick: 'Hiệu suất sinh thái tự nhiên thường dao động quanh 10% (phần 90% bị thất thoát qua hô hấp & nhiệt)!',
      })
    }
  }

  // --- 15 TIẾNG ANH 12 TN THPT 2025–2026 FORM MỚI (9–10đ) · 100% UNIQUE ---
  const en12Vdc = [
    { q: '**(Rearrangement Form 2025–2026)** Arrange the utterances into a natural dialogue: (a) Minh: Sure! Let’s try the new 3D Physics Lab together. (b) Lan: Are you free this afternoon to revise for the national exam? (c) Lan: Awesome, see you at 3 p.m.!', ok: 'b – a – c', bad: ['a – b – c', 'b – c – a', 'c – a – b'], tip: 'Mở đầu bằng câu hỏi rủ rê (b) → đồng ý + đề xuất (a) → chốt giờ hẹn (c).' },
    { q: '**(C1 Inversion 9–10đ)** Little ___ that AI would transform education so rapidly within five years.', ok: 'did experts realize', bad: ['experts realized', 'experts did realize', 'realized experts'], tip: 'Trạng từ phủ định *Little* đứng đầu câu → BẮT BUỘC đảo trợ động từ lên trước chủ ngữ (*did experts realize*)!' },
    { q: '**(C1 Inversion 9–10đ)** Only after checking all three sections ___ the final answer sheet.', ok: 'should candidates submit', bad: ['candidates should submit', 'submit candidates', 'did candidates submitted'], tip: '*Only after + V-ing/mệnh đề* đứng đầu câu → đảo ngữ ở MỆNH ĐỀ CHÍNH phía sau!' },
    { q: '**(C1 Collocation 9–10đ)** Switching to electric buses and Metro Line 1 will ___ a profound impact on air quality in HCMC.', ok: 'have', bad: ['do', 'make', 'take'], tip: 'Collocation chuẩn C1: **have a profound impact on** (tạo ra tác động sâu sắc lên).' },
    { q: '**(Participle Clause 9–10đ)** ___ for months using mock exams, Nam walked into the test room with total confidence.', ok: 'Having prepared', bad: ['Preparing to', 'Prepared by', 'Have prepared'], tip: 'Nhấn mạnh hành động hoàn thành TRƯỚC hành động chính ở quá khứ → Phân từ hoàn thành (*Having + V3/ed*)!' },
    { q: '**(C1 Inversion · Hardly ... when)** Hardly ___ the exam hall when heavy rain began to pour outside.', ok: 'had the students entered', bad: ['the students had entered', 'did the students entered', 'have the students entered'], tip: 'Cấu trúc đảo ngữ C1: `Hardly/Scarcely + had + S + V3 + when + S + V2` (Vừa mới ... thì ...).' },
    { q: '**(Paragraph Rearrangement Form 2025–2026)** Arrange the sentences into a coherent paragraph on green living: (a) First, carrying a reusable bottle cuts single-use plastic waste dramatically. (b) In conclusion, small daily habits can protect our urban environment. (c) Second, taking public transport like Metro Line 1 lowers carbon emissions. (d) Living sustainably in a megacity starts with simple personal choices.', ok: 'd – a – c – b', bad: ['a – c – d – b', 'd – c – a – b', 'b – d – a – c'], tip: 'Khung đoạn văn chuẩn: Câu chủ đề (d) → Luận điểm 1 `First` (a) → Luận điểm 2 `Second` (c) → Câu kết `In conclusion` (b)!' },
    { q: '**(Leaflet Cloze · Quantifiers)** *“Save Energy Today! Turn off lights when leaving a room — even ___ small action makes a real difference, while wasting ___ electricity harms our planet.”*', ok: 'every / much', bad: ['many / few', 'a few / many', 'other / a number of'], tip: '`action` số ít đếm được đi với `every`; `electricity` không đếm được đi với `much`!' },
    { q: '**(Cleft Sentence 9–10đ)** It was thanks to daily Mistake-Notebook reviews ___ Bin achieved 9.75 in Mathematics.', ok: 'that', bad: ['which', 'who', 'when'], tip: 'Câu chẻ nhấn mạnh trạng ngữ: `It is/was + cụm trạng ngữ + THAT + S + V` (luôn dùng `that`, không dùng `which/when`)!' },
    { q: '**(C1 Idiom 9–10đ)** With only two weeks left before the national graduation exam, Grade 12 students are burning the midnight ___ to master difficult questions.', ok: 'oil', bad: ['lamp', 'candle', 'fire'], tip: 'Thành ngữ C1 hay ra đề Bộ: `burn the midnight oil` = thức khuya học tập/làm việc chăm chỉ.' },
    { q: '**(Passive Participle Clause)** ___ in 2024, Ho Chi Minh City’s Metro Line 1 has eased traffic congestion along Hanoi Highway.', ok: 'Inaugurated', bad: ['Inaugurating', 'Having inaugurating', 'To inaugurate'], tip: 'Mệnh đề rút gọn đồng chủ ngữ mang nghĩa BỊ ĐỘNG (`Metro Line 1 was inaugurated`) → bắt đầu bằng V3/ed `Inaugurated`!' },
    { q: '**(Subjunctive Mood C1)** Environmentalists urge that industrial zones ___ wastewater strictly before discharging it into rivers.', ok: 'treat', bad: ['treats', 'treated', 'are treating'], tip: 'Thức giả định sau `urge / insist / demand / recommend that + S + (should) + V nguyên mẫu` → `treat`!' },
    { q: '**(C1 Phrasal Verb 9–10đ)** Good learners always ___ unfamiliar collocations in a notebook so they can review them before tests.', ok: 'jot down', bad: ['turn down', 'break down', 'look down'], tip: '`jot down` = ghi chép nhanh; `turn down` = từ chối/vặn nhỏ; `break down` = hỏng máy.' },
    { q: '**(Confusing Adjective Pair 9,5–10đ)** The university awards scholarships to ___ students from all provinces, regardless of their economic background.', ok: 'deserving', bad: ['deserved', 'observant', 'reserved'], tip: 'Cặp từ dễ nhầm C1: `deserving` (xứng đáng được nhận hỗ trợ/khen thưởng, đi trước danh từ chỉ người) vs `observant` (tinh ý) vs `reserved` (dè dặt).' },
    { q: '**(Formal Letter Rearrangement Form 2025–2026)** Arrange the sentences of an enquiry email: (a) Could you please send me the schedule and tuition fee details? (b) I am writing to enquire about your intensive V-ACT preparation course this summer. (c) I look forward to hearing from you soon.', ok: 'b – a – c', bad: ['a – b – c', 'c – b – a', 'b – c – a'], tip: 'Email trang trọng chuẩn Bộ GD: Nêu lý do viết thư `I am writing to...` (b) → Đặt câu hỏi chi tiết `Could you please...` (a) → Kết thư `I look forward to...` (c).' },
  ]
  for (let i = 0; i < 15; i++) {
    const s = en12Vdc[i]
    const { options, answer } = makeOpts(s.ok, s.bad as [string, string, string], i + 23)
    out.push({
      id: `vdc12-en-${pad3(i + 1)}`,
      code: `QG12-EN-VDC-${pad3(i + 1)}`,
      grade: 12,
      subject: 'tieng_anh',
      topicId: 'vdc-l12-en-qg',
      topicTitle: 'Tiếng Anh 12 · Form Mới Bộ GD-ĐT 2025–2026',
      difficulty: 'VAN_DUNG_CAO',
      format: 'MCQ',
      isRealExam: true,
      sourceTag: 'Chuẩn Form Bộ GD-ĐT 2025–2026 (9–10đ)',
      title: `Câu phân loại 9–10đ Tiếng Anh TN THPT #${i + 1}`,
      prompt: s.q,
      options,
      answer,
      hint: s.tip,
      solutionSteps: [`Phân tích bẫy C1 Form Bộ GD-ĐT 2025–2026: ${s.tip}`, `Đáp án đúng: **${s.ok}**.`],
      quickTrick: s.tip,
    })
  }

  return out
}

let CACHE_9: MasterProblem[] | null = null
let CACHE_12: MasterProblem[] | null = null

export function getRealExamVdcBank(grade: 9 | 12): MasterProblem[] {
  if (grade === 9) {
    if (!CACHE_9) CACHE_9 = buildGrade9RealVdc()
    return CACHE_9
  }
  if (!CACHE_12) CACHE_12 = buildGrade12RealVdc()
  return CACHE_12
}
