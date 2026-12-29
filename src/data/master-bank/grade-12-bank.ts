import type { MasterProblem, MasterTopicMeta } from '@/types/master-bank'

export const GRADE_12_TOPICS: MasterTopicMeta[] = [
  {
    id: 'g12-teacher-exams',
    grade: 12,
    title: 'Đề Thầy Hịp (Đề 2, 3, 4, 8, 9, 101, 102) & TN THPT 2026',
    shortLabel: '⭐ Đề Thầy Hịp & THPT 26',
    badge: '150 bài · Đề Thầy Hịp',
    description:
      'Tuyển tập trọn bộ Đề Thầy Hịp (Đề 2, 3, 4, 8, 9, 101, 102) & Đề chính thức TN THPT 2026 (Mã 0101), kèm đồ thị SVG, bấm Casio 580VNX/880BTG và bóc trần đúng bẫy hay sai.',
  },
  {
    id: 'g12-calculus-graph',
    grade: 12,
    title: 'Chương 1 · Khảo sát Hàm số, Cực trị, GTLN–GTNN & Tiệm cận',
    shortLabel: 'C1 · Hàm số & TCX',
    badge: '200 bài',
    description:
      'Đọc đồ thị f(x) vs f\'(x), hiệu giá trị cực trị bậc 3 & bậc 2/bậc 1, tiệm cận đứng rút gọn tử–mẫu, tiệm cận xiên và tâm đối xứng.',
  },
  {
    id: 'g12-composite-param',
    grade: 12,
    title: 'Chương 1 VDC · Ghép trục Hàm hợp f(u(x)), |f(x)| & Tham số m',
    shortLabel: 'C1 VDC · Ghép trục',
    badge: '180 bài · 8+ → 9+',
    description:
      'Đếm nghiệm phương trình |f(x)| = m, ghép trục hàm hợp f(x² − 2x), đơn điệu bậc 3/nhất biến chứa m và điều kiện đúng 2 TCĐ.',
  },
  {
    id: 'g12-optimization',
    grade: 12,
    title: 'Chương 1 Thực tế · Bài toán Tối ưu Đạo hàm (Kinh tế & Hình khối)',
    shortLabel: 'C1 · Tối ưu thực tế',
    badge: '200 bài · Trả lời ngắn',
    description:
      'Hộp không nắp, bể nước, rào vườn 3 cạnh, trụ nội tiếp nón, bồn trụ + 2 nửa cầu, cửa sổ Norman, máng tôn 60°, kéo cáp Snell, góc nhìn Regiomontanus & lợi nhuận.',
  },
  {
    id: 'g12-oxyz-vector',
    grade: 12,
    title: 'Chương 2 · Vectơ Không gian, Tọa độ Oxyz & Tâm tỉ cự',
    shortLabel: 'C2 · Vectơ & Tỉ cự',
    badge: '180 bài',
    description:
      'Quy tắc hình hộp, hệ thức trung điểm tứ diện, hình bình hành ABCD, góc giữa 2 vectơ, phân giác trong và cực trị tâm tỉ cự MA² + kMB².',
  },
  {
    id: 'g12-stats-grouped',
    grade: 12,
    title: 'Chương 3 · Thống kê ghép nhóm (R, Q₁, Q₃, ΔQ, s², s + Casio σx)',
    shortLabel: 'C3 · Thống kê σx',
    badge: '160 bài',
    description:
      'Khoảng biến thiên R, nhóm chứa Q₁/Q₃, khoảng tứ phân vị ΔQ, phương sai s², độ lệch chuẩn s và cảnh báo bẫy Casio σx vs sx.',
  },
  {
    id: 'g12-integral-core',
    grade: 12,
    title: 'Chương 4A · Nguyên hàm & Tích phân (Đa thức, Mũ, Phân thức, Tuyến tính)',
    shortLabel: 'C4A · Nguyên hàm–TP',
    badge: '180 bài',
    description:
      'Tính nhanh tích phân xác định, tìm nguyên hàm thỏa điều kiện ban đầu F(x₀) = y₀ và biến đổi tính chất cộng đoạn, tuyến tính.',
  },
  {
    id: 'g12-integral-app',
    grade: 12,
    title: 'Chương 4B · Ứng dụng Tích phân: Diện tích S, Thể tích V & Vận tốc v(t)',
    shortLabel: 'C4B · Diện tích & V',
    badge: '170 bài · Có đồ thị',
    description:
      'Diện tích hình phẳng giữa 2 đồ thị, thể tích khối tròn xoay quay quanh Ox, quãng đường phanh xe và chuyển động đổi chiều ∫|v(t)|dt.',
  },
  {
    id: 'g12-oxyz-geo',
    grade: 12,
    title: 'Chương 5 · Mặt phẳng, Đường thẳng, Mặt cầu & Mô hình Radar/Phản xạ',
    shortLabel: 'C5 · MP–ĐT–Cầu Oxyz',
    badge: '180 bài · Có hình 3D',
    description:
      'Mặt cầu Radar cắt mặt phẳng r = √(R² − d²), phản xạ gương min(MA+MB) vs max|MA−MB|, khoảng cách điểm–mặt phẳng và PT đoạn chắn.',
  },
  {
    id: 'g12-bayes-prob',
    grade: 12,
    title: 'Chương 6 · Xác suất có điều kiện, Toàn phần & Công thức Bayes',
    shortLabel: 'C6 · Xác suất Bayes',
    badge: '160 bài · Sơ đồ cây',
    description:
      'Bài toán xét nghiệm y tế dương tính giả, nhà máy 2 dây chuyền phế phẩm, rút bi không hoàn lại 2 lần kèm sơ đồ cây 2 tầng.',
  },
  {
    id: 'g12-exp-log',
    grade: 12,
    title: 'Mũ – Logarit & Toán thực tế Tăng trưởng, Phóng xạ, Lãi kép',
    shortLabel: 'Mũ – Logarit',
    badge: '140 bài',
    description:
      'Phương trình, bất phương trình mũ–logarit đổi chiều cơ số 0 < a < 1, lãi kép tìm số năm và chu kỳ bán rã phóng xạ.',
  },
  {
    id: 'g12-vact-seq',
    grade: 12,
    title: 'ĐGNL V-ACT ĐHQG-HCM · Cấp số cộng/nhân & Tổ hợp Xác suất',
    shortLabel: 'V-ACT & Cấp số',
    badge: '140 bài',
    description:
      'Tư duy định lượng V-ACT ĐHQG-HCM: sơ đồ Venn logic, cấp số cộng, cấp số nhân, tổ hợp – chỉnh hợp và bài toán đếm.',
  },
]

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

function buildGrade12Bank(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    const code = `L12-${String(seq).padStart(4, '0')}`
    list.push({
      id: `mb-g12-${seq}`,
      code,
      grade: 12,
      ...item,
    })
    seq++
  }

  // =========================================================================
  // TOPIC 1: ĐỀ THẦY CHỤP (32 ẢNH) & ĐỀ CHÍNH THỨC TN THPT 2026 (150 bài)
  // =========================================================================
  const teacherFlagships: Array<Omit<MasterProblem, 'id' | 'code' | 'grade'>> = [
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 8 (Phần II Câu 2d)',
      title: 'Bẫy kinh điển Quãng đường vs Độ dời chuyển động thẳng đổi chiều',
      prompt:
        'Một chất điểm chuyển động thẳng theo phương trình tọa độ $s(t) = t^3 - 9t^2 + 24t$ (m, $t \\ge 0$ tính bằng giây). Tính **tổng quãng đường thực tế** vật đi được trong **5 giây đầu tiên** (mét).',
      diagram: {
        type: 'cubic_function',
        a: 0,
        b: 3,
        c: -18,
        d: 24,
        isDerivative: true,
        xRange: [0, 6],
        yRange: [-6, 26],
        highlights: [
          { x: 2, y: 0, label: 't=2 (đổi chiều)' },
          { x: 4, y: 0, label: 't=4 (đổi chiều)' },
        ],
        caption: 'Đồ thị vận tốc v(t) = 3t² − 18t + 24 đổi dấu tại t = 2 và t = 4!',
      },
      answer: '28',
      acceptedAnswers: ['28', '28 m'],
      unit: 'm',
      hint: 'Tìm $v(t) = s\'(t) = 3t^2 - 18t + 24$, tách đoạn đổi chiều tại $t=2, t=4$ hoặc bấm $\\int_0^5 |v(t)|dt$.',
      solutionSteps: [
        'Vận tốc tức thời: $v(t) = 3t^2 - 18t + 24 = 0 \\Leftrightarrow t = 2$ hoặc $t = 4$.',
        'Tọa độ tại các mốc: $s(0)=0,\\ s(2)=20,\\ s(4)=16,\\ s(5)=20$.',
        'Tổng quãng đường: $S = |20-0| + |16-20| + |20-16| = 20 + 4 + 4 = \\mathbf{28\\text{ m}}$.',
      ],
      quickTrick: 'BẪY KINH ĐIỂN: Lấy $s(5)-s(0) = 20\\text{ m}$ là SAI vì đó chỉ là độ dời!',
      casioTip: 'Bấm `∫(Abs(3X² - 18X + 24), 0, 5)` ra thẳng `28` trong 3 giây!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 3 (Phần II Câu 2d)',
      title: 'Bẫy xưởng mộc rời rạc (x phải là số nguyên!) — câu học sinh từng làm sai',
      prompt:
        'Xưởng mộc sản xuất $x$ chiếc ghế/ngày ($1 \\le x \\le 60, x \\in \\mathbb{N}^*$) với tổng chi phí $C(x) = x^2 + 30x + 400$ (nghìn đồng). Bán giá $95$ nghìn/chiếc. Tìm **lợi nhuận lớn nhất mỗi ngày** (nghìn đồng).',
      answer: '656',
      acceptedAnswers: ['656'],
      unit: 'nghìn đồng',
      hint: 'Lập $L(x) = -x^2 + 65x - 400$. Đỉnh $x = 32{,}5$ KHÔNG nguyên → thử $x = 32$ và $x = 33$!',
      solutionSteps: [
        '$L(x) = 95x - (x^2 + 30x + 400) = -x^2 + 65x - 400$. Đỉnh parabol $x = 32{,}5$.',
        'Vì $x \\in \\mathbb{N}^*$, hai số nguyên gần nhất là $x=32, 33 \\Rightarrow L(32) = L(33) = \\mathbf{656}$ nghìn đồng.',
      ],
      quickTrick: 'Bẫy cực độc: Thay $x=32{,}5$ ra $656{,}25$ là SAI vì không thể sản xuất nửa chiếc ghế!',
      casioTip: 'Bấm `MENU 8` cho `-X²+65X-400` với `Step = 1` thấy ngay max nguyên `656`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 8 (Phần III Câu 5)',
      title: 'Phản xạ tia sáng gương phẳng (Oxy) — Tìm OM trong Oxyz',
      prompt:
        'Nguồn sáng tại $A(0; 0; 6)$, gương nằm trên $(Oxy)$, cảm biến tại $B(8; 6; 2)$. Tia sáng phản xạ tại $M \\in (Oxy)$ đến $B$ ($MA + MB$ nhỏ nhất). Tính **$OM$** (dm).',
      diagram: {
        type: 'oxyz_scene',
        variant: 'reflection_plane',
        labels: { A: 'A(0;0;6)', Ap: "A'(0;0;-6)", B: 'B(8;6;2)', M: 'M(6;4,5;0)' },
      },
      answer: '7,5',
      acceptedAnswers: ['7,5', '7.5', '15/2'],
      unit: 'dm',
      hint: 'Lấy $A\'(0;0;-6)$. Dùng mẹo tỉ lệ $z_A : z_B = 6 : 2 \\Rightarrow M(6; 4{,}5; 0)$.',
      solutionSteps: [
        'Tọa độ phản xạ $M$: $x_M = \\frac{2\\cdot 0 + 6\\cdot 8}{8} = 6$, $y_M = \\frac{2\\cdot 0 + 6\\cdot 6}{8} = 4{,}5$.',
        '$OM = \\sqrt{6^2 + 4{,}5^2} = \\mathbf{7{,}5\\text{ dm}}$.',
      ],
      quickTrick: 'Mẹo 10 giây: $x_M = \\frac{|z_B|x_A + |z_A|x_B}{|z_A|+|z_B|}$ không cần viết PT đường thẳng!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 9 (Phần III Câu 5)',
      title: 'Bẫy ngược quy tắc: Tìm max |MA − MB| với M ∈ (Oxy)',
      prompt:
        'Cho $A(1; 2; 1)$ và $B(3; 4; 3)$, $M \\in (Oxy)$. Tìm **giá trị lớn nhất** của $|MA - MB|$ (làm tròn hàng phần trăm).',
      answer: '3,46',
      acceptedAnswers: ['3,46', '3.46'],
      hint: '$A, B$ CÙNG phía $(Oxy)$ ($z_Az_B > 0$). Với $\\max|MA-MB|$, CÙNG phía dùng thẳng $AB$!',
      solutionSteps: [
        'Vì $z_A\\cdot z_B = 3 > 0$ (cùng phía) và $z_A \\ne z_B$: $\\max|MA - MB| = AB = \\sqrt{2^2+2^2+2^2} = 2\\sqrt{3} \\approx \\mathbf{3{,}46}$.',
      ],
      quickTrick: 'Ngược hoàn toàn bài tổng: $\\max|MA-MB|$ cùng phía $\\to AB$, khác phía $\\to A\'B$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 8 (Phần III Câu 3)',
      title: 'Tối ưu máng thoát nước hình thang cân (tấm tôn 30 cm)',
      prompt:
        'Gấp hai mép tấm tôn rộng $30\\text{ cm}$ (mỗi mép $10\\text{ cm}$) góc $\\theta$ thành máng hình thang cân. Tìm **diện tích tiết diện lớn nhất** ($\\text{cm}^2$, làm tròn hàng đơn vị).',
      diagram: {
        type: 'geometry_solid',
        variant: 'trapezoid_gutter',
        labels: { bottom: '10 cm', side: '10 cm', angle: 'θ = 60°' },
      },
      answer: '130',
      acceptedAnswers: ['130', '129,9', '129.9'],
      unit: 'cm²',
      hint: '$S(\\theta) = 100\\sin\\theta(1 + \\cos\\theta)$ đạt max tại $\\theta = 60^\\circ$.',
      solutionSteps: [
        '$S_{\\max} = \\frac{3\\sqrt{3}}{4}\\cdot 10^2 = 75\\sqrt{3} \\approx \\mathbf{130\\text{ cm}^2}$.',
      ],
      quickTrick: '3 cạnh bằng $a$ luôn đạt $S_{\\max} = \\frac{3\\sqrt{3}}{4}a^2$ tại $\\theta = 60^\\circ$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 8 (Phần III Câu 2)',
      title: 'Cắt dây 60 cm uốn hình vuông & hình tròn để tổng diện tích min',
      prompt:
        'Cắt dây $60\\text{ cm}$ thành 2 đoạn: $x\\text{ (cm)}$ uốn hình vuông, $60-x$ uốn hình tròn. Tìm **$x$** (cm, làm tròn hàng phần mười) để tổng diện tích nhỏ nhất.',
      answer: '33,6',
      acceptedAnswers: ['33,6', '33.6'],
      unit: 'cm',
      hint: 'Công thức $x = \\frac{4L}{\\pi + 4}$.',
      solutionSteps: [
        '$S(x) = \\frac{x^2}{16} + \\frac{(60-x)^2}{4\\pi}$, đạt min khi $x = \\frac{240}{\\pi + 4} \\approx \\mathbf{33{,}6\\text{ cm}}$.',
      ],
      quickTrick: 'Đạt min khi cạnh vuông bằng đường kính tròn: $x = \\frac{4L}{\\pi + 4}$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Mã đề 101 (Phần III Câu 2)',
      title: 'Kéo dây cáp bờ biển ra đảo chi phí thấp nhất (Nguyên lý Snell)',
      prompt:
        'Đảo $C$ cách bờ $CB = 4\\text{ km}$, trạm $A$ trên bờ cách $B$ là $7\\text{ km}$. Kéo cáp trên bờ $30$ triệu/km, dưới nước $50$ triệu/km. Tìm **tổng chi phí thấp nhất** (triệu đồng).',
      answer: '370',
      acceptedAnswers: ['370'],
      unit: 'triệu đồng',
      hint: '$\\cos\\widehat{BMC} = \\frac{30}{50} = \\frac{3}{5} \\Rightarrow BM = 3, MC = 5$.',
      solutionSteps: [
        '$C(x) = 30(7-x) + 50\\sqrt{x^2+16}$ đạt min tại $x = 3 \\Rightarrow C_{\\min} = 120 + 250 = \\mathbf{370}$ triệu đồng.',
      ],
      quickTrick: 'Nguyên lý Snell 5 giây: $\\cos\\widehat{BMC} = c_{\\text{bờ}}/c_{\\text{nước}} = 3/5 \\Rightarrow$ tam giác $3-4-5$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Mã đề 101 (Phần III Câu 3)',
      title: 'Tối ưu bồn chứa hình trụ + 2 nửa hình cầu (V = 144π m³)',
      prompt:
        'Bồn chứa $V = 144\\pi\\text{ m}^3$ gồm thân trụ (bán kính $r$, cao $h$) và 2 nửa cầu ở 2 đầu. Giá thân trụ $a$/$\\text{m}^2$, giá mặt cầu $2a$/$\\text{m}^2$. Tìm **chiều cao $h$** (m) để chi phí nhỏ nhất.',
      answer: '12',
      acceptedAnswers: ['12'],
      unit: 'm',
      hint: 'Tìm $r = 3\\text{ m}$ từ $\\frac{72}{r} = \\frac{8}{3}r^2$, rồi thay vào $h = \\frac{144}{r^2} - \\frac{4}{3}r$!',
      solutionSteps: [
        '$h = \\frac{144}{r^2} - \\frac{4}{3}r$, chi phí tỉ lệ $\\frac{144}{r} + \\frac{8}{3}r^2$ đạt min tại $r = 3 \\Rightarrow h = 16 - 4 = \\mathbf{12\\text{ m}}$.',
      ],
      quickTrick: 'Bẫy: Đề hỏi **$h$** chứ không hỏi $r$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Mã đề 102 (Phần III Câu 3)',
      title: 'Tiện khối trụ lớn nhất nội tiếp nón (H = 12, R = 6) — Tính phần gỗ BỎ ĐI',
      prompt:
        'Khối gỗ nón $H = 12\\text{ dm}, R = 6\\text{ dm}$ tiện khối trụ nội tiếp thể tích max. Phần gỗ **bị bỏ đi** bằng $a\\pi\\text{ (dm}^3)$. Tìm **$a$**.',
      diagram: {
        type: 'geometry_solid',
        variant: 'cone_inscribed_cylinder',
        labels: { H: 'H=12', R: 'R=6', r: 'r=4', h: 'h=4' },
      },
      answer: '80',
      acceptedAnswers: ['80'],
      hint: 'Phần bỏ đi luôn bằng $\\frac{5}{9}V_{\\text{nón}}$!',
      solutionSteps: [
        '$V_{\\text{nón}} = 144\\pi$, $V_{\\text{trụ max}} = \\frac{4}{9}\\cdot 144\\pi = 64\\pi \\Rightarrow V_{\\text{bỏ}} = 80\\pi \\Rightarrow a = \\mathbf{80}$.',
      ],
      quickTrick: 'Trụ $= \\frac{4}{9}$ Nón, Bỏ đi $= \\frac{5}{9}$ Nón!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 3 (Phần III Câu 3)',
      title: 'Ô cửa sổ Norman chu vi ngoài P = 6 m — Diện tích lớn nhất',
      prompt:
        'Ô cửa sổ Norman (HCN $2r\\times h$ + nửa đường tròn bán kính $r$) có chu vi ngoài $P = 6\\text{ m}$. Tìm diện tích lớn nhất ($\\text{m}^2$, làm tròn hàng phần trăm).',
      diagram: {
        type: 'geometry_solid',
        variant: 'norman_window',
        labels: { r: 'r', h: 'h = r', base: '2r', perimeter: 'P = 6 m' },
      },
      answer: '2,52',
      acceptedAnswers: ['2,52', '2.52'],
      unit: 'm²',
      hint: '$S_{\\max} = \\frac{P^2}{2(4 + \\pi)}$.',
      solutionSteps: [
        '$S_{\\max} = \\frac{6^2}{2(4+\\pi)} = \\frac{18}{4+\\pi} \\approx \\mathbf{2{,}52\\text{ m}^2}$.',
      ],
      quickTrick: 'Nhớ công thức Norman: $S_{\\max} = \\frac{P^2}{2(4+\\pi)}$ đạt khi $h = r$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Minh họa Đề 3 (Phần III Câu 4)',
      title: 'Đường dây điện ngắn nhất qua 3 mặt lập phương cạnh 4 dm',
      prompt:
        'Hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $4\\text{ dm}$. Dây điện từ trung điểm $E$ của $CD$ qua $M \\in AD$, $N \\in AA\'$ đến $B\'$. Tính độ dài ngắn nhất $EM + MN + NB\'$ (dm).',
      answer: '10',
      acceptedAnswers: ['10'],
      unit: 'dm',
      hint: 'Trải phẳng 3 mặt liên tiếp hoặc dùng Minkowski: $\\sqrt{8^2 + 6^2} = 10$.',
      solutionSteps: [
        'Trải phẳng 3 mặt $(ABCD), (ADD\'A\'), (ABB\'A\')$: đoạn $EB\' = \\sqrt{(4+4)^2 + (2+4)^2} = \\mathbf{10\\text{ dm}}$.',
      ],
      quickTrick: 'Lập phương cạnh $a$ đi từ trung điểm cạnh đáy lên đỉnh chéo qua 3 mặt luôn có $L_{\\min} = \\sqrt{(2a)^2 + (1{,}5a)^2} = 2{,}5a$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 3 (Phần III Câu 5)',
      title: 'Tâm tỉ cự Oxyz: Tìm GTNN của MA² + 2MB² trên (Oxy)',
      prompt:
        'Cho $A(1; 2; 3)$, $B(4; -1; 6)$, $M \\in (Oxy)$. Tìm giá trị nhỏ nhất của $T = MA^2 + 2MB^2$.',
      answer: '93',
      acceptedAnswers: ['93'],
      hint: '$I = \\frac{A+2B}{3} = (3;0;5)$, $T_{\\min} = 3z_I^2 + \\frac{2}{3}AB^2$.',
      solutionSteps: [
        '$I(3; 0; 5)$, $AB^2 = 27 \\Rightarrow T_{\\min} = 3\\cdot 5^2 + \\frac{2}{3}\\cdot 27 = 75 + 18 = \\mathbf{93}$.',
      ],
      quickTrick: 'Công thức 10 giây: $(a+b)z_I^2 + \\frac{ab}{a+b}AB^2$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Minh họa Đề 4 (Câu 12)',
      title: 'Bẫy Casio σx vs sx: Tính độ lệch chuẩn thời gian giải Rubik',
      prompt:
        'Thời gian giải Rubik của $25$ HS cho trong biểu đồ cột bên dưới. Tính **độ lệch chuẩn $s$** (làm tròn hàng phần trăm).',
      diagram: {
        type: 'bar_chart_grouped',
        title: 'Thời gian giải Rubik của 25 HS',
        xUnit: 'giây',
        bars: [
          { range: '[8;10)', freq: 4 },
          { range: '[10;12)', freq: 6 },
          { range: '[12;14)', freq: 8 },
          { range: '[14;16)', freq: 4 },
          { range: '[16;18)', freq: 3 },
        ],
      },
      answer: '2,44',
      acceptedAnswers: ['2,44', '2.44'],
      hint: 'Nhập Casio `MENU 6 → 1` (bật Frequency) rồi đọc **$\\sigma_x$** (KHÔNG đọc $s_x$!).',
      solutionSteps: [
        '$\\bar{x} = 12{,}68$, $s^2 = 5{,}9776 \\Rightarrow s = \\sqrt{5{,}9776} \\approx \\mathbf{2{,}44}$.',
      ],
      quickTrick: 'BẪY CASIO SỐ 1: Phải đọc $\\sigma_x$ (chia $n$), không đọc $s_x$ (`2,50`, chia $n-1$)!',
      casioTip: '`SHIFT MENU → Statistics → Frequency ON` → `MENU 6 → 1` → `OPTN → 2` → đọc `σx`.',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TN THPT 2026 · Mã 0101 (Phần III Câu 6)',
      title: 'Đề thật TN THPT 2026: Tối ưu lợi nhuận hàm bậc ba công ty nông sản',
      prompt:
        'Công ty nông sản chế biến $x$ tấn/tháng ($1 \\le x \\le 200$) với chi phí $C(x) = 0{,}001x^3 + 30x + 10$ và doanh thu $R(x) = 60x$ (triệu đồng). Tìm **lợi nhuận lớn nhất** mỗi tháng (triệu đồng).',
      answer: '1990',
      acceptedAnswers: ['1990'],
      unit: 'triệu đồng',
      hint: '$L(x) = -0{,}001x^3 + 30x - 10$, giải $L\'(x) = 0 \\Rightarrow x = 100$.',
      solutionSteps: [
        '$L\'(x) = -0{,}003x^2 + 30 = 0 \\Leftrightarrow x = 100 \\in [1; 200] \\Rightarrow L(100) = \\mathbf{1990}$ triệu đồng.',
      ],
      quickTrick: 'Bấm Casio `MENU 9 → 2 → 3` cho `-0.001x³ + 0x² + 30x - 10` thấy ngay `yMax = 1990`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TN THPT 2026 · Mã 0101 (Phần II Câu 3)',
      title: 'Đề thật TN THPT 2026: Tích phân điện năng pin mặt trời F(4) − F(1)',
      prompt:
        'Hệ thống pin mặt trời có tốc độ nạp $f(t) = -0{,}3t^2 + 3{,}6t$ (kW, $0\\le t\\le 12$). Tính điện năng tích trữ từ $t = 1$ đến $t = 4$ giờ (kWh).',
      diagram: {
        type: 'integral_area',
        fCoeffs: [-0.3, 3.6, 0],
        gCoeffs: [0, 0, 0],
        x1: 1,
        x2: 4,
      },
      answer: '20,7',
      acceptedAnswers: ['20,7', '20.7'],
      unit: 'kWh',
      hint: 'Tính $\\int_1^4 (-0{,}3t^2 + 3{,}6t)\\,dt$.',
      solutionSteps: [
        '$F(t) = -0{,}1t^3 + 1{,}8t^2 \\Rightarrow F(4) - F(1) = 22{,}4 - 1{,}7 = \\mathbf{20{,}7\\text{ kWh}}$.',
      ],
      quickTrick: 'Bấm thẳng tích phân trên Casio ra ngay `20.7`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TN THPT 2026 · Mã 0101 (Phần III Câu 3)',
      title: 'Đề thật TN THPT 2026: Thể tích hạt chuỗi Ellipsoid khoan lỗ trụ',
      prompt:
        'Quay nửa trên elip $\\frac{x^2}{1{,}5^2} + \\frac{y^2}{1^2} = 1$ quanh $Ox$ tạo hạt chuỗi (cm), rồi khoan lỗ trụ bán kính $0{,}2\\text{ cm}$ dọc $Ox$. Tính **thể tích còn lại** ($\\text{cm}^3$, làm tròn hàng phần trăm).',
      answer: '5,91',
      acceptedAnswers: ['5,91', '5.91'],
      unit: 'cm³',
      hint: '$V = 2\\pi\\int_0^{\\sqrt{2{,}16}} \\left(0{,}96 - \\frac{x^2}{2{,}25}\\right)dx$.',
      solutionSteps: [
        'Giao với $y = 0{,}2$: $x = \\pm\\sqrt{2{,}16}$. Tích phân vòng đệm cho $V \\approx \\mathbf{5{,}91\\text{ cm}^3}$.',
      ],
      quickTrick: 'Cẩn thận cận tích phân là $\\sqrt{2{,}16}$, KHÔNG phải $1{,}5$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TN THPT 2026 · Mã 0101 (Phần II Câu 4)',
      title: 'Đề thật TN THPT 2026: Khoảng cách ngắn nhất UAV đến vành đai bảo vệ Oxyz',
      prompt:
        'Trong $Oxyz$ (1 đơn vị = $10\\text{ m}$), vành đai bảo vệ là đường tròn tâm $O$ bán kính $7$ trên $(Oxy)$. UAV bay thẳng từ $M(5; 10; 4)$ đến $N(14; -2; 4)$. Tính **khoảng cách ngắn nhất** từ UAV đến vành đai (mét).',
      diagram: {
        type: 'oxyz_scene',
        variant: 'sphere_plane',
        labels: { I: 'UAV (z=4)', R: 'd_min=50m', d: 'z=4', r: 'OA\'-7=3' },
      },
      answer: '50',
      acceptedAnswers: ['50'],
      unit: 'm',
      hint: 'Hình chiếu $A\'(5+3t; 10-4t; 0)$ đạt $OA\'_{\\min} = 10$ tại $t=1 \\Rightarrow d = \\sqrt{4^2 + 3^2} = 5$ đơn vị $= 50\\text{ m}$.',
      solutionSteps: [
        '$OA\'^2 = 25(t-1)^2 + 100 \\ge 100 \\Rightarrow OA\'_{\\min} = 10$ tại $t=1$.',
        '$d_{\\min} = \\sqrt{4^2 + (10-7)^2} = 5$ đơn vị $= \\mathbf{50\\text{ m}}$.',
      ],
      quickTrick: 'Bẫy đơn vị: Quên nhân $10\\text{ m}$ cho $1$ đơn vị tọa độ!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 8 (Phần III Câu 1)',
      title: 'Tìm m để GTNN hàm nhất biến y = (x + m)/(x + 1) trên [1; 2] bằng 3',
      prompt: 'Tìm $m \\ne 1$ sao cho $\\min_{[1; 2]} \\frac{x + m}{x + 1} = 3$.',
      answer: '7',
      acceptedAnswers: ['7'],
      hint: 'Xét 2 trường hợp $m < 1$ (loại $m=5$) và $m > 1$ (nhận $m=7$).',
      solutionSteps: [
        'TH1 ($m<1$): $y(1)=3 \\Rightarrow m=5$ (loại). TH2 ($m>1$): $y(2)=3 \\Rightarrow m=\\mathbf{7}$ (nhận).',
      ],
      quickTrick: 'Bắt buộc đối chiếu điều kiện dấu của $y\'$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề số 9 (Phần II Câu 2d)',
      title: 'Bẫy Doanh thu vs Lợi nhuận: Khu nghỉ dưỡng 50 phòng',
      prompt:
        'Khu nghỉ dưỡng 50 phòng, giá 400 nghìn kín phòng; tăng 20 nghìn trống 1 phòng; chi phí phục vụ 40 nghìn/phòng có khách. Đặt giá **bao nhiêu nghìn đồng** để **lợi nhuận lớn nhất**?',
      answer: '720',
      acceptedAnswers: ['720'],
      unit: 'nghìn đồng',
      hint: 'Nhớ trừ chi phí $40$ nghìn: $P(x) = (50-x)(360 + 20x)$ đạt max tại $x=16$.',
      solutionSteps: [
        '$P(x) = -20x^2 + 640x + 18000$ đạt đỉnh tại $x = 16 \\Rightarrow$ giá $= 400 + 20\\cdot 16 = \\mathbf{720}$ nghìn đồng.',
      ],
      quickTrick: 'Bẫy kinh điển: Viết nhầm doanh thu $(50-x)(400+20x)$ quên trừ chi phí!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy Hịp · Đề Minh họa Đề 3 (Phần III Câu 6)',
      title: 'Đếm số nghiệm phương trình 2|f(x)| − 3 = 0 từ BBT',
      prompt: 'Cho bảng biến thiên của $y = f(x)$ như hình dưới. Số nghiệm thực phân biệt của phương trình **$2|f(x)| - 3 = 0$** là bao nhiêu?',
      diagram: {
        type: 'sign_table',
        xValues: ['-∞', '', '-2', '', '0', '', '+∞'],
        derivSigns: ['+', '+', '0', '-', '0', '+', '+'],
        yTrend: [
          { value: '-∞', pos: 'bot' },
          { value: '↗', pos: 'mid' },
          { value: '3', pos: 'top' },
          { value: '↘', pos: 'mid' },
          { value: '-1', pos: 'bot' },
          { value: '↗', pos: 'mid' },
          { value: '+∞', pos: 'top' },
        ],
      },
      answer: '4',
      acceptedAnswers: ['4'],
      hint: 'Tách thành $f(x) = 1{,}5$ (3 nghiệm) và $f(x) = -1{,}5$ (1 nghiệm).',
      solutionSteps: [
        '$|f(x)| = 1{,}5 \\Leftrightarrow f(x) = 1{,}5$ (3 nghiệm) hoặc $f(x) = -1{,}5$ (1 nghiệm) $\\Rightarrow$ tổng **4** nghiệm.',
      ],
      quickTrick: 'Tách thành 2 đường ngang $y = \\pm k$ — tránh vẽ đồ thị trị tuyệt đối dễ sót nhánh âm!',
    },
  ]
  for (const item of teacherFlagships) push(item)

  // 130 exam-faithful variants from the 8 photographed exams (Đề 2,3,4,8,9,101,102) -> Total Topic 1 = 150
  for (let i = 0; i < 130; i++) {
    const k = i % 5
    const tier = Math.floor(i / 5) // 0..25
    if (k === 0) {
      // Flycam bay thẳng đều Oxyz (Đề 2)
      const T = 4 + (tier % 4) * 2
      const t = 1 + (tier % (T - 1))
      const ax = 1 + (tier % 3), ay = (tier % 4) - 1, az = 0
      const vx = 2 + (tier % 4), vy = 1 + (tier % 3), vz = 2 + (tier % 3)
      const bx = ax + vx * T, by = ay + vy * T, bz = az + vz * T
      const sum = (ax + vx * t) + (ay + vy * t) + (az + vz * t)
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 8,
        sourceTag: 'Đề Thầy Hịp · Đề số 2 (Flycam Oxyz)',
        title: `Tọa độ Flycam bay thẳng đều sau ${t}s (tổng thời gian ${T}s)`,
        prompt: `Trong $Oxyz$, Flycam bay thẳng đều từ $A(${ax}; ${ay}; ${az})$ đến $B(${bx}; ${by}; ${bz})$ trong đúng $${T}$ giây. Sau $${t}$ giây Flycam ở $M(a; b; c)$. Tính **$a + b + c$**.`,
        answer: String(sum),
        acceptedAnswers: [String(sum)],
        hint: `Dùng $M(t) = A + \\frac{t}{T}\\overrightarrow{AB}$.`,
        solutionSteps: [
          `Vận tốc mỗi giây $\\vec{v} = \\frac{1}{${T}}\\overrightarrow{AB} = (${vx}; ${vy}; ${vz})$.`,
          `$M(${ax + vx * t}; ${ay + vy * t}; ${az + vz * t}) \\Rightarrow a+b+c = \\mathbf{${sum}}$.`,
        ],
        quickTrick: 'Công thức chuyển động đều Oxyz: $M(t) = A + \\frac{t}{T}\\overrightarrow{AB}$!',
      })
    } else if (k === 1) {
      // Tâm đối xứng hàm bậc 2/bậc 1: tổng giá trị cực trị (Mã 102 & Đề 2)
      const x0 = 1 + (tier % 5)
      const q = (tier % 7) - 3
      const r = 1 + (tier % 4)
      const bCoef = q - x0
      const cCoef = r - q * x0
      const ySum = 2 * (x0 + q)
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 8,
        sourceTag: 'Đề Thầy Hịp · Mã 102 & Đề 2 (Câu 11)',
        title: `Tính nhanh $y_{\\text{CĐ}} + y_{\\text{CT}}$ hàm bậc 2/bậc 1 (TCĐ x = ${x0})`,
        prompt: `Cho hàm số $y = \\frac{x^2 ${signExpr(bCoef, 'x')} ${signExpr(cCoef)}}{x - ${x0}}$. Tính **$y_{\\text{CĐ}} + y_{\\text{CT}}$**.`,
        diagram: {
          type: 'rational_asymptote',
          mode: 'oblique',
          x0,
          p: 1,
          q,
          r,
          xRange: [x0 - 5, x0 + 5],
          yRange: [x0 + q - 6, x0 + q + 6],
        },
        answer: String(ySum),
        acceptedAnswers: [String(ySum)],
        hint: `Tâm đối xứng $I(${x0}; ${x0 + q}) \\Rightarrow y_{\\text{CĐ}} + y_{\\text{CT}} = 2y_I$.`,
        solutionSteps: [
          `Chia tử cho mẫu: $y = x ${signExpr(q)} + \\frac{${r}}{x - ${x0}} \\Rightarrow I(${x0}; ${x0 + q})$.`,
          `$y_{\\text{CĐ}} + y_{\\text{CT}} = 2(${x0 + q}) = \\mathbf{${ySum}}$.`,
        ],
        quickTrick: '5 giây không cần đạo hàm: $y_{\\text{CĐ}} + y_{\\text{CT}} = 2(px_0 + q)$!',
      })
    } else if (k === 2) {
      // Diện tích HCN 2 tiệm cận (Mã 102 Phần III Câu 1)
      const d = 2 + (tier % 7)
      const m = 2 + ((tier * 2) % 9)
      const area = d * m
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 6,
        sourceTag: 'Đề Thầy Hịp · Mã đề 102 (Phần III Câu 1)',
        title: `Tìm m > 0 để 2 tiệm cận tạo HCN diện tích ${area}`,
        prompt: `Cho $y = \\frac{mx + 5}{x - ${d}}$ ($m > 0$). Tìm $m$ để 2 tiệm cận và 2 trục tọa độ tạo HCN diện tích bằng $${area}$.`,
        answer: String(m),
        acceptedAnswers: [String(m)],
        hint: `$S = |x_{\\text{TCĐ}}|\\cdot |y_{\\text{TCN}}| = ${d}m = ${area}$.`,
        solutionSteps: [
          `**Bước 1 (Tìm 2 đường tiệm cận):** Mẫu $x - ${d} = 0 \\implies$ TCĐ $x = ${d}$; giới hạn $\\lim_{x\\to\\infty}\\dfrac{mx+5}{x-${d}} = m \\implies$ TCN $y = m$.`,
          `**Bước 2 (Tính diện tích hình chữ nhật tạo bởi 2 tiệm cận và 2 trục tọa độ):** Hình chữ nhật có 2 cạnh là $|x_{\\text{TCĐ}}| = ${d}$ và $|y_{\\text{TCN}}| = m$ (do $m > 0$), nên $S = ${d}\\cdot m$.`,
          `**Bước 3 (Giải tìm $m$):** $${d}\\cdot m = ${area} \\iff m = \\dfrac{${area}}{${d}} = \\mathbf{${m}}$.`,
        ],
        quickTrick: 'Công thức 3 giây: $S_{\\text{HCN}} = |x_{\\text{TCĐ}}| \\cdot |y_{\\text{TCN}}|$!',
      })
    } else if (k === 3) {
      // Đèn treo chính giữa trần phòng học hình hộp (Minh họa Đề 3 & Ảnh 32)
      const L = 6 + (tier % 6) * 2
      const W = 4 + (tier % 5) * 2
      const H = 3 + (tier % 4)
      const prod = (L / 2) * (W / 2) * H
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 6,
        sourceTag: 'Đề Thầy Hịp · Ảnh 32 (Phòng học Oxyz)',
        title: `Tọa độ đèn treo chính giữa trần phòng ${L}×${W}×${H} m`,
        prompt: `Phòng học hình hộp chữ nhật dài $${L}\\text{ m}$ ($Oy$), rộng $${W}\\text{ m}$ ($Ox$), cao $${H}\\text{ m}$ ($Oz$). Đèn treo **chính giữa trần nhà** có tọa độ $(a; b; c)$. Tính tích **$abc$**.`,
        diagram: { type: 'oxyz_scene', variant: 'box_room', labels: { point: `I(${W / 2};${L / 2};${H})`, dim: `${L}×${W}×${H}m` } },
        answer: String(prod),
        acceptedAnswers: [String(prod)],
        hint: `Chính giữa TRẦN NHÀ có tọa độ $\\left(\\frac{${W}}{2}; \\frac{${L}}{2}; ${H}\\right)$ — giữ nguyên chiều cao $z = ${H}$!`,
        solutionSteps: [
          `**Bước 1 (Xác định tọa độ 3 chiều của đèn trên TRẦN NHÀ):** Chiếu xuống sàn hình chữ nhật rộng $${W}$ ($Ox$), dài $${L}$ ($Oy$), điểm chính giữa có $a = \\dfrac{${W}}{2} = ${W / 2}$ và $b = \\dfrac{${L}}{2} = ${L / 2}$.`,
          `**Bước 2 (Xác định cao độ $c$):** Vì đèn gắn sát **trần nhà** (không phải tâm lơ lửng giữa phòng!) nên giữ nguyên độ cao $c = ${H}$.`,
          `**Bước 3 (Tính tích $abc$):** $abc = ${W / 2} \\times ${L / 2} \\times ${H} = \\mathbf{${prod}}$.`,
        ],
        quickTrick: 'Bẫy hay sai: Chia đôi luôn chiều cao $H$ (nhầm sang tâm phòng)!',
      })
    } else {
      // Phương sai rút gọn (Đề 8 Câu 10 & nháp ảnh 32)
      const mean = 6 + (tier % 12)
      const s2 = 2 + (tier % 9) * 2
      const sumSq = mean * mean + s2
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 6,
        sourceTag: 'Đề Thầy Hịp · Đề số 8 (Câu 10)',
        title: `Tính phương sai s² từ công thức rút gọn (x̄ = ${mean})`,
        prompt: `Mẫu số liệu ghép nhóm có $\\bar{x} = ${mean}$ và $\\frac{1}{n}\\sum n_i x_i^2 = ${sumSq}$. Tính **phương sai $s^2$**.`,
        answer: String(s2),
        acceptedAnswers: [String(s2)],
        hint: `$s^2 = \\frac{1}{n}\\sum n_i x_i^2 - \\bar{x}^2$.`,
        solutionSteps: [
          `**Bước 1 (Áp dụng công thức phương sai rút gọn):** $s^2 = \\dfrac{1}{n}\\sum n_i x_i^2 - (\\bar{x})^2$.`,
          `**Bước 2 (Thay số):** $s^2 = ${sumSq} - ${mean}^2 = ${sumSq} - ${mean * mean} = \\mathbf{${s2}}$.`,
        ],
        quickTrick: 'Không lấy căn bậc hai khi đề chỉ hỏi phương sai $s^2$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 2: CHƯƠNG 1 · KHẢO SÁT HÀM SỐ, CỰC TRỊ & TIỆM CẬN (200 bài)
  // =========================================================================
  for (let i = 0; i < 200; i++) {
    const mode = i % 5
    const tier = Math.floor(i / 5) // 0..39
    if (mode === 0) {
      const x1 = -2 + (tier % 5)
      const x2 = x1 + 2
      const a = tier % 2 === 0 ? 1 : -1
      const b = -1.5 * a * (x1 + x2)
      const c = 3 * a * x1 * x2
      const d = (tier % 7) - 3
      const xCD = a > 0 ? x1 : x2
      const xCT = a > 0 ? x2 : x1
      const ask = 2 * xCD + xCT
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 1 Toán 12 · Cực trị bậc 3',
        title: `Tìm điểm CĐ, CT hàm bậc ba và tính $2x_{\\text{CĐ}} + x_{\\text{CT}}$`,
        prompt: `Cho $f(x) = ${a === 1 ? '' : '-'}x^3 ${signExpr(b, 'x^2')} ${signExpr(c, 'x')} ${signExpr(d)}$ đạt CĐ tại $x_{\\text{CĐ}}$ và CT tại $x_{\\text{CT}}$. Tính **$2x_{\\text{CĐ}} + x_{\\text{CT}}$**.`,
        diagram: {
          type: 'cubic_function',
          a, b, c, d,
          xRange: [x1 - 2, x2 + 2],
          yRange: [-12, 12],
          highlights: [
            { x: xCD, y: a * xCD ** 3 + b * xCD ** 2 + c * xCD + d, label: 'CĐ' },
            { x: xCT, y: a * xCT ** 3 + b * xCT ** 2 + c * xCT + d, label: 'CT' },
          ],
        },
        answer: String(ask),
        acceptedAnswers: [String(ask)],
        hint: 'Giải $f\'(x) = 0$ hoặc bấm Casio `MENU 9 → 2 → 3`!',
        solutionSteps: [
          `**Bước 1 (Tính đạo hàm):** $f'(x) = ${3 * a}x^2 ${signExpr(2 * b, 'x')} ${signExpr(c)}$.`,
          `**Bước 2 (Tìm nghiệm $f'(x) = 0$):** Giải phương trình bậc hai được hai nghiệm $x_1 = ${x1}$ và $x_2 = ${x2}$.`,
          `**Bước 3 (Xác định đâu là CĐ, đâu là CT):** Vì hệ số $a = ${a} ${a > 0 ? '> 0$' : '< 0$'} (nhánh phải đi ${a > 0 ? 'lên' : 'xuống'}) nên ${a > 0 ? `nghiệm nhỏ là CĐ ($x_{\\text{CĐ}} = ${xCD}$), nghiệm lớn là CT ($x_{\\text{CT}} = ${xCT}$)` : `nghiệm nhỏ là CT ($x_{\\text{CT}} = ${xCT}$), nghiệm lớn là CĐ ($x_{\\text{CĐ}} = ${xCD}$)`}.`,
          `**Bước 4 (Thay vào biểu thức đề hỏi):** $2x_{\\text{CĐ}} + x_{\\text{CT}} = 2(${xCD}) + (${xCT}) = \\mathbf{${ask}}$.`,
        ],
        quickTrick: 'Bấm Casio `MENU 9 → 2 → 3` đọc thẳng Max/Min không bao giờ lộn dấu $a < 0$!',
      })
    } else if (mode === 1) {
      // Hiệu yCĐ - yCT = (|a|/2)*|x1-x2|^3 (Đề 8 Câu 11)
      const diff = 2 + (tier % 3) * 2 // 2, 4, 6
      const a = 1 + (tier % 2)
      const x1 = -1 - (tier % 3)
      const x2 = x1 + diff
      const b = -1.5 * a * (x1 + x2)
      const c = 3 * a * x1 * x2
      const d = (tier % 5) - 2
      const val = (a / 2) * diff ** 3
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 8 (Câu 11) · Hiệu giá trị cực trị bậc 3',
        title: `Tính hiệu $y_{\\text{CĐ}} - y_{\\text{CT}}$ hàm bậc ba bằng công thức 5 giây`,
        prompt: `Cho $y = ${a === 1 ? '' : a}x^3 ${signExpr(b, 'x^2')} ${signExpr(c, 'x')} ${signExpr(d)}$. Tính hiệu **$y_{\\text{CĐ}} - y_{\\text{CT}}$**.`,
        answer: String(val),
        acceptedAnswers: [String(val)],
        hint: `Tìm 2 nghiệm $y' = 0$ là $x_1 = ${x1}, x_2 = ${x2}$ rồi dùng $\\frac{|a|}{2}|x_1 - x_2|^3$!`,
        solutionSteps: [
          `**Bước 1 (Tính đạo hàm):** $y' = ${3 * a}x^2 ${signExpr(2 * b, 'x')} ${signExpr(c)}$.`,
          `**Bước 2 (Giải $y' = 0$):** Phương trình có hai nghiệm phân biệt $x_1 = ${x1}$ và $x_2 = ${x2}$ (khoảng cách $|x_2 - x_1| = ${diff}$).`,
          `**Bước 3 (Áp dụng công thức hiệu giá trị cực trị bậc 3):** $y_{\\text{CĐ}} - y_{\\text{CT}} = \\dfrac{|a|}{2}|x_2 - x_1|^3 = \\dfrac{|${a}|}{2}\\cdot ${diff}^3 = \\mathbf{${val}}$. *(Hoặc thay trực tiếp $x_1, x_2$ vào $y$ rồi trừ nhau cũng ra đúng ${val}!)*`,
        ],
        quickTrick: 'Công thức tủ: $y_{\\text{CĐ}} - y_{\\text{CT}} = \\frac{|a|}{2}|x_1 - x_2|^3$!',
      })
    } else if (mode === 2) {
      const oddCount = 1 + (tier % 4)
      const eEven = 2 * ((tier % 3) + 1)
      const eOdd = 2 * ((tier % 3) + 1) + 1
      const expr =
        oddCount === 1
          ? `(x - ${1 + (tier % 4)})^{${eOdd}}(x + 2)^{${eEven}}`
          : oddCount === 2
            ? `x(x - 1)^{${eEven}}(x + ${2 + (tier % 3)})^{${eOdd}}`
            : oddCount === 3
              ? `x(x - 2)^{${eOdd}}(x + 1)^{${eEven}}(x - ${3 + (tier % 3)})`
              : `x(x - 1)(x + 2)^{${eOdd}}(x - 3)^{${eEven}}(x + 4)`
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 1 Toán 12 · Nghiệm bội lẻ',
        title: `Đếm số điểm cực trị từ đạo hàm f'(x) (mũ lẻ vs mũ chẵn)`,
        prompt: `Hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đạo hàm $f'(x) = ${expr}$. Hỏi hàm số có **bao nhiêu điểm cực trị**?`,
        answer: String(oddCount),
        acceptedAnswers: [String(oddCount)],
        hint: 'Chỉ đếm nghiệm mũ lẻ, bỏ hết mũ chẵn!',
        solutionSteps: [
          `**Bước 1 (Nhắc quy tắc):** Hàm số chỉ đạt cực trị tại điểm mà $f'(x)$ **đổi dấu** — tương ứng với các nhân tử có **số mũ lẻ** (bội lẻ). Nhân tử có **số mũ chẵn** ($${eEven}$) luôn $\\ge 0$ nên $f'(x)$ không đổi dấu $\\Rightarrow$ loại bỏ.`,
          `**Bước 2 (Lọc từng nhân tử trong $f'(x) = ${expr}$):** Đếm các nhân tử mũ lẻ (mũ $1$ và mũ $${eOdd}$), bỏ nhân tử mũ chẵn ($${eEven}$).`,
          `**Bước 3 (Kết luận):** Có đúng **$${oddCount}$ điểm cực trị**.`,
        ],
        quickTrick: 'MŨ LẺ = Đếm, MŨ CHẴN = Bỏ!',
      })
    } else if (mode === 3) {
      const k = 2 + (tier % 6)
      const hi = k + 2 + (tier % 3)
      const y1 = 1 + k * k
      const yK = 2 * k
      const yHi = hi + (k * k) / hi
      const total = Math.max(y1, yK, yHi) + Math.min(y1, yK, yHi)
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 2 · Max + Min trên đoạn',
        title: `Tính M + m của $y = x + \\frac{${k * k}}{x}$ trên $[1; ${hi}]$`,
        prompt: `Tính tổng GTLN và GTNN ($M + m$) của hàm số $y = x + \\frac{${k * k}}{x}$ trên đoạn $[1; ${hi}]$ (làm tròn hàng phần mười).`,
        answer: vnNum(total, 1),
        acceptedAnswers: accNum(total, 1),
        hint: `Cực tiểu tại $x = ${k} \\in [1; ${hi}]$. So sánh $y(1), y(${k}), y(${hi})$.`,
        solutionSteps: [
          `**Bước 1 (Tính đạo hàm & tìm điểm dừng):** $y' = 1 - \\dfrac{${k * k}}{x^2} = 0 \\iff x^2 = ${k * k} \\iff x = ${k}$ (chỉ nhận nghiệm dương thuộc đoạn $[1; ${hi}]$).`,
          `**Bước 2 (Tính giá trị tại 2 đầu mút và điểm dừng):** $y(1) = 1 + ${k * k} = ${y1}$; $y(${k}) = ${k} + \\dfrac{${k * k}}{${k}} = ${yK}$; $y(${hi}) = ${hi} + \\dfrac{${k * k}}{${hi}} \\approx ${vnNum(yHi, 2)}$.`,
          `**Bước 3 (So sánh chốt $M, m$ và cộng lại):** GTLN $M = ${vnNum(Math.max(y1, yK, yHi), 2)}$, GTNN $m = ${vnNum(Math.min(y1, yK, yHi), 2)} \\implies M + m \\approx \\mathbf{${vnNum(total, 1)}}$.`,
        ],
        quickTrick: 'Bấm `MENU 8` (TABLE) quét đoạn $[1; ' + hi + ']$ đọc thẳng Max/Min!',
      })
    } else {
      // Tiệm cận xiên y = p*x + q + r/(x - x0)
      const p = 1 + (tier % 3)
      const q = (tier % 9) - 4
      const x0 = 1 + (tier % 4)
      const r = 1 + (tier % 5)
      // (p*x + q)(x - x0) + r = p*x^2 + (q - p*x0)x + (r - q*x0)
      const B = q - p * x0
      const C = r - q * x0
      const ans = p + q
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 1 Toán 12 · Tiệm cận xiên',
        title: `Tìm tiệm cận xiên y = ax + b và tính a + b`,
        prompt: `Đồ thị hàm số $y = \\frac{${p === 1 ? '' : p}x^2 ${signExpr(B, 'x')} ${signExpr(C)}}{x - ${x0}}$ có tiệm cận xiên $y = ax + b$. Tính **$a + b$**.`,
        diagram: { type: 'rational_asymptote', mode: 'oblique', x0, p, q, r, xRange: [x0 - 5, x0 + 5], yRange: [-10, 14] },
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Chia đa thức (hoặc Casio \`CALC 1000\`): $y = ${p}x ${signExpr(q)} + \\frac{${r}}{x - ${x0}}$.`,
        solutionSteps: [
          `**Bước 1 (Tách tử số theo mẫu $x - ${x0}$ bằng phép chia đa thức):** Ta phân tích tử số:\n$$ ${p === 1 ? '' : p}x^2 ${signExpr(B, 'x')} ${signExpr(C)} = (${p === 1 ? '' : p}x ${signExpr(q)})(x - ${x0}) + ${r} $$`,
          `**Bước 2 (Chia cả tử cho mẫu $x - ${x0}$):** Rút gọn hàm số về dạng chuẩn:\n$$y = ${p === 1 ? '' : p}x ${signExpr(q)} + \\dfrac{${r}}{x - ${x0}}$$`,
          `**Bước 3 (Xác định đường tiệm cận xiên):** Khi $x \\to \\pm\\infty$, phần dư $\\dfrac{${r}}{x - ${x0}} \\to 0$ nên đồ thị áp sát đường thẳng **$y = ${p === 1 ? '' : p}x ${signExpr(q)}$**. Suy ra $a = ${p}$ và $b = ${q}$.`,
          `**Bước 4 (Tính tổng theo yêu cầu đề):** $a + b = ${p} + (${q}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Casio `CALC x = 1000` đọc thẳng hệ số $a, b$ trong 3 giây!',
      })
    }
  }

  // =========================================================================
  // TOPIC 3: CHƯƠNG 1 VDC · GHÉP TRỤC HÀM HỢP & THAM SỐ m (180 bài)
  // =========================================================================
  for (let i = 0; i < 180; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..44
    if (mode === 0) {
      const nHalf = 1 + (tier % 8) // roots of m^2 - m - k <= 0 where k = nHalf*(nHalf+1)
      const k = nHalf * (nHalf + 1)
      const lo = -nHalf
      const hi = nHalf + 1
      const count = hi - lo + 1
      push({
        topicId: 'g12-composite-param',
        topicTitle: GRADE_12_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng Chương 1 · Đơn điệu tham số m',
        title: `Đếm m nguyên để $y = \\frac{1}{3}x^3 - mx^2 + (m + ${k})x$ đồng biến trên R`,
        prompt: `Có bao nhiêu **giá trị nguyên của $m$** để hàm số $y = \\frac{1}{3}x^3 - mx^2 + (m + ${k})x - 2$ đồng biến trên $\\mathbb{R}$?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: `Giải $\\Delta' = m^2 - m - ${k} \\le 0$ (nhớ có dấu "="!).`,
        solutionSteps: [
          `**Bước 1 (Tính đạo hàm):** $y' = x^2 - 2mx + (m + ${k})$ (hệ số $a = 1 > 0$).`,
          `**Bước 2 (Áp dụng điều kiện đồng biến trên $\\mathbb{R}$):** Cần $y' \\ge 0\\;\\forall x \\in \\mathbb{R} \\iff \\Delta' = (-m)^2 - 1\\cdot(m + ${k}) \\le 0 \\iff m^2 - m - ${k} \\le 0$.`,
          `**Bước 3 (Giải BPT bậc 2 và đếm số nguyên):** Bấm máy được $${lo} \\le m \\le ${hi}$. Đếm số giá trị nguyên: $${hi} - (${lo}) + 1 = \\mathbf{${count}}$ giá trị.`,
        ],
        quickTrick: 'Hàm bậc 3 dùng $\\Delta\' \\le 0$ (CÓ dấu `=`)!',
      })
    } else if (mode === 1) {
      const d = 1 + (tier % 5)
      const c = 2 + (tier % 9) * 2
      const minInt = Math.floor(c / d) + 1
      const maxM = 12 + (tier % 4)
      const count = maxM - minInt + 1
      push({
        topicId: 'g12-composite-param',
        topicTitle: GRADE_12_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng Chương 1 · Nhất biến chứa m',
        title: `Tìm m nguyên ∈ [-10; ${maxM}] để $y = \\frac{mx + ${c}}{x + ${d}}$ đồng biến`,
        prompt: `Có bao nhiêu số nguyên $m \\in [-10; ${maxM}]$ để hàm số $y = \\frac{mx + ${c}}{x + ${d}}$ đồng biến trên từng khoảng xác định?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: `Hàm nhất biến dùng $ad - bc > 0 \\Leftrightarrow ${d}m - ${c} > 0$ (KHÔNG có dấu "="!).`,
        solutionSteps: [
          `**Bước 1 (Tính đạo hàm hàm nhất biến):** Dùng công thức $\\left(\\dfrac{ax+b}{cx+d}\\right)' = \\dfrac{ad - bc}{(cx+d)^2}$ ta được:\n$$y' = \\dfrac{m\\cdot ${d} - 1\\cdot ${c}}{(x + ${d})^2} = \\dfrac{${d}m - ${c}}{(x + ${d})^2}$$`,
          `**Bước 2 (Điều kiện đồng biến — KHÔNG lấy dấu bằng):** Cần $y' > 0 \\iff ${d}m - ${c} > 0 \\iff m > \\dfrac{${c}}{${d}} \\approx ${vnNum(c / d, 2)}$.`,
          `**Bước 3 (Đếm các số nguyên $m \\in [-10; ${maxM}]$):** Các số nguyên thỏa mãn là $m \\in \\{${minInt}; ${minInt + 1}; \\dots; ${maxM}\\}$, gồm $${maxM} - ${minInt} + 1 = \\mathbf{${count}}$ giá trị.`,
        ],
        quickTrick: 'Hàm nhất biến tuyệt đối KHÔNG lấy dấu bằng $ad - bc = 0$!',
      })
    } else if (mode === 2) {
      const rootsGreater = 1 + (tier % 4)
      const shift = 1 + (tier % 3)
      // u(x) = x^2 - 2*shift*x => u_min = -shift^2
      const uMin = -(shift * shift)
      const totalExtrema = 1 + 2 * rootsGreater
      push({
        topicId: 'g12-composite-param',
        topicTitle: GRADE_12_TOPICS[2].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao 9+ · Ghép trục hàm hợp',
        title: `Ghép trục: Số cực trị hàm hợp $g(x) = f(x^2 - ${2 * shift}x)$`,
        prompt: `Biết đạo hàm $f'(u)$ có đúng $1$ nghiệm đơn nhỏ hơn $${uMin}$ và đúng **$${rootsGreater}$ nghiệm đơn lớn hơn $${uMin}$**. Hỏi hàm hợp $g(x) = f(x^2 - ${2 * shift}x)$ có bao nhiêu điểm cực trị?`,
        answer: String(totalExtrema),
        acceptedAnswers: [String(totalExtrema)],
        hint: `Parabol $u(x) = x^2 - ${2 * shift}x$ có $u_{\\min} = ${uMin}$ tại $x = ${shift}$. Công thức: $1 + 2 \\times (\\text{số nghiệm đơn } > u_{\\min})$.`,
        solutionSteps: [
          `**Bước 1 (Đạo hàm hàm hợp):** Đặt $u(x) = x^2 - ${2 * shift}x$ (Parabol có đỉnh thấp nhất $u_{\\min} = ${uMin}$ tại $x = ${shift}$). Ta có:\n$$g'(x) = u'(x)\\cdot f'(u) = (2x - ${2 * shift})\\cdot f'(u) = 0$$`,
          `**Bước 2 (Đếm nghiệm từng nhánh):** Nhánh $2x - ${2 * shift} = 0$ cho $1$ nghiệm đơn $x = ${shift}$. Với mỗi nghiệm đơn $u_i$ của $f'(u) = 0$: nếu $u_i < ${uMin}$ thì PT $u(x) = u_i$ vô nghiệm (bỏ); nếu $u_i > ${uMin}$ thì cắt Parabol tại $2$ nghiệm đơn $x$.`,
          `**Bước 3 (Tổng số điểm cực trị):** $1 + 2 \\times ${rootsGreater} = \\mathbf{${totalExtrema}}$ điểm cực trị.`,
        ],
        quickTrick: 'Công thức ghép trục siêu tốc: $1 + 2 \\times (\\text{số nghiệm đơn } > u_{\\min})$!',
      })
    } else {
      // Đếm m nguyên ∈ [-10; 10] để y = (x + k)/(x^2 - 2x + m) có đúng 2 TCĐ (Mã 101 Phần III Câu 1)
      const k = 1 + (tier % 4) // root of numerator is -k
      // g(-k) = k^2 + 2k + m != 0 => m != -(k^2 + 2k); Delta' = 1 - m > 0 => m < 1
      const badM = -(k * k + 2 * k)
      const lo = -12
      let count = 0
      for (let m = lo; m <= 0; m++) {
        if (m !== badM) count++
      }
      push({
        topicId: 'g12-composite-param',
        topicTitle: GRADE_12_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã 101 · Tham số m có đúng 2 TCĐ',
        title: `Đếm m nguyên ∈ [${lo}; 10] để $y = \\frac{x + ${k}}{x^2 - 2x + m}$ có đúng 2 TCĐ`,
        prompt: `Có bao nhiêu số nguyên $m \\in [${lo}; 10]$ để đồ thị $y = \\frac{x + ${k}}{x^2 - 2x + m}$ có **đúng 2 đường tiệm cận đứng**?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: `Điều kiện: $\\Delta' = 1 - m > 0 \\Leftrightarrow m < 1$ VÀ $g(-${k}) \\ne 0 \\Leftrightarrow m \\ne ${badM}$!`,
        solutionSteps: [
          `**Bước 1 (Điều kiện 1 — Mẫu phải có 2 nghiệm phân biệt):** Xét $g(x) = x^2 - 2x + m = 0$. Để có 2 nghiệm phân biệt cần $\\Delta' = 1 - m > 0 \\iff m < 1$.`,
          `**Bước 2 (Điều kiện 2 — Mẫu không trùng nghiệm tử $x = -${k}$):** Nếu $x = -${k}$ là nghiệm mẫu thì phân thức bị rút gọn mất $(x + ${k})$, chỉ còn 1 TCĐ! Vậy cần $g(-${k}) \\ne 0 \\iff (-${k})^2 - 2(-${k}) + m \\ne 0 \\iff m \\ne ${badM}$.`,
          `**Bước 3 (Đếm $m$ nguyên trong $[${lo}; 10]$):** Từ $m \\in \\{${lo}; \\dots; 0\\}$ loại đi $m = ${badM}$ còn đúng **$${count}$ giá trị nguyên**.`,
        ],
        quickTrick: 'Đừng quên loại giá trị $m$ làm mẫu nhận nghiệm của tử!',
      })
    }
  }

  // =========================================================================
  // TOPIC 4: CHƯƠNG 1 THỰC TẾ · TỐI ƯU ĐẠO HÀM (200 bài)
  // =========================================================================
  for (let i = 0; i < 200; i++) {
    const mode = i % 6
    const tier = Math.floor(i / 6) // 0..33
    if (mode === 0) {
      const h = 1 + (tier % 6)
      const V = 4 * h ** 3
      const sMin = 12 * h * h
      const price = 350 + (tier % 5) * 50
      const costM = (sMin * price) / 1000
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 3 · Bể nước không nắp',
        title: `Chi phí xây bể nước đáy vuông không nắp (V = ${V} m³, ${price}k/m²)`,
        prompt: `Xây bể hình hộp đáy vuông **không nắp** thể tích $V = ${V}\\text{ m}^3$, giá $${price}$ nghìn/$\\text{m}^2$. Tìm **chi phí thấp nhất** (triệu đồng).`,
        answer: vnNum(costM, 2),
        acceptedAnswers: accNum(costM, 2),
        unit: 'triệu đồng',
        hint: 'Hộp đáy vuông không nắp đạt $S_{\\min}$ khi $x = 2h = \\sqrt[3]{2V}$ và $S_{\\min} = 3x^2$.',
        solutionSteps: [
          `**Bước 1 (Lập hàm diện tích xây theo 1 ẩn $x$):** Gọi cạnh đáy vuông là $x > 0$ (m), chiều cao là $h$. Từ $V = x^2 h = ${V} \\implies h = \\dfrac{${V}}{x^2}$. Diện tích gồm 1 đáy và 4 mặt bên:\n$$S(x) = x^2 + 4xh = x^2 + \\dfrac{${4 * V}}{x}$$`,
          `**Bước 2 (Đạo hàm tìm $x$ tối ưu):** $S'(x) = 2x - \\dfrac{${4 * V}}{x^2} = 0 \\iff x^3 = ${2 * V} \\iff x = ${2 * h}\\text{ m}$ (khi đó $h = ${h}\\text{ m}$).`,
          `**Bước 3 (Tính diện tích nhỏ nhất & chi phí):** $S_{\\min} = (${2 * h})^2 + \\dfrac{${4 * V}}{${2 * h}} = ${sMin}\\text{ m}^2 \\implies$ Chi phí $= ${sMin} \\times ${price} = ${sMin * price}$ nghìn $= \\mathbf{${vnNum(costM, 2)}}$ triệu đồng.`,
        ],
        quickTrick: 'Không nắp $\\Rightarrow x = 2h$; Có nắp $\\Rightarrow x = h$ (hình lập phương)!',
      })
    } else if (mode === 1) {
      const L = 60 + tier * 10
      const sMax = (L * L) / 8
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã 102 · Rào vườn 3 cạnh',
        title: `Diện tích lớn nhất khi dùng ${L} m lưới rào 3 cạnh sát tường`,
        prompt: `Dùng $${L}\\text{ m}$ lưới rào 3 cạnh mảnh vườn HCN sát tường. Tìm **diện tích lớn nhất** ($\\text{m}^2$).`,
        answer: vnNum(sMax, 1),
        acceptedAnswers: accNum(sMax, 1),
        unit: 'm²',
        hint: '$S_{\\max} = \\frac{L^2}{8}$.',
        solutionSteps: [
          `**Bước 1 (Lập hàm diện tích 1 ẩn):** Gọi chiều rộng (vuông góc tường) là $x > 0$ (m). Vì chỉ rào 3 cạnh nên chiều dài song song tường là $y = ${L} - 2x$. Diện tích mảnh vườn:\n$$S(x) = x(${L} - 2x) = -2x^2 + ${L}x$$`,
          `**Bước 2 (Đạo hàm tìm cực đại):** $S'(x) = -4x + ${L} = 0 \\iff x = ${L / 4}\\text{ m}$ (khi đó $y = ${L / 2}\\text{ m}$).`,
          `**Bước 3 (Thay vào tính $S_{\\max}$):** $S_{\\max} = ${L / 4} \\times ${L / 2} = \\mathbf{${vnNum(sMax, 1)}\\text{ m}^2}$.`,
        ],
        quickTrick: 'Rào 3 cạnh sát tường: $S_{\\max} = L^2 / 8$!',
      })
    } else if (mode === 2) {
      const a = 2 + (tier % 8)
      const hBoard = 2 + ((tier * 2) % 7)
      const xOpt = Math.sqrt(a * (a + hBoard))
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 9 · Góc nhìn Regiomontanus',
        title: `Khoảng cách tối ưu ngắm biển quảng cáo (mép dưới ${a}m, cao ${hBoard}m)`,
        prompt: `Biển quảng cáo cao $${hBoard}\\text{ m}$, mép dưới cao hơn tầm mắt $${a}\\text{ m}$. Đứng cách tường bao nhiêu mét (làm tròn hàng phần trăm) để góc nhìn lớn nhất?`,
        answer: vnNum(xOpt, 2),
        acceptedAnswers: accNum(xOpt, 2),
        unit: 'm',
        hint: '$x = \\sqrt{a(a + h)}$.',
        solutionSteps: [
          `**Bước 1 (Thiết lập góc nhìn $\\alpha$ theo khoảng cách $x$):** Gọi $x > 0$ là khoảng cách đến tường, $\\theta_1$ là góc ngẩng lên mép dưới ($\\tan\\theta_1 = \\frac{${a}}{x}$) và $\\theta_2$ là góc lên mép trên ($\\tan\\theta_2 = \\frac{${a + hBoard}}{x}$). Khi đó góc nhìn $\\alpha = \\theta_2 - \\theta_1$ có:\n$$\\tan\\alpha = \\dfrac{\\tan\\theta_2 - \\tan\\theta_1}{1 + \\tan\\theta_1\\tan\\theta_2} = \\dfrac{${hBoard}}{x + \\dfrac{${a * (a + hBoard)}}{x}}$$`,
          `**Bước 2 (Tìm GTNN của mẫu bằng BĐT Cô-si / Đạo hàm):** Mẫu số $x + \\dfrac{${a * (a + hBoard)}}{x}$ đạt nhỏ nhất khi $x = \\dfrac{${a * (a + hBoard)}}{x} \\iff x = \\sqrt{${a}\\cdot ${a + hBoard}}$.`,
          `**Bước 3 (Tính kết quả):** $x = \\sqrt{${a * (a + hBoard)}} \\approx \\mathbf{${vnNum(xOpt, 2)}\\text{ m}}$.`,
        ],
        quickTrick: 'Công thức 2 giây: $x = \\sqrt{\\text{mép dưới} \\times \\text{mép trên}}$!',
      })
    } else if (mode === 3) {
      const p0 = 250 + tier * 20
      const q0 = 40 + (tier % 6) * 10
      const dp = 20
      const dq = 5
      const xOpt = (dq * p0 - dp * q0) / (2 * dp * dq)
      const rMaxM = ((p0 - dp * xOpt) * (q0 + dq * xOpt)) / 1000
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 2 · Doanh thu tour du lịch',
        title: `Doanh thu lớn nhất tour du lịch (Giá gốc ${p0}k, ${q0} khách)`,
        prompt: `Giá tour $${p0}$ nghìn/khách có $${q0}$ khách. Giảm $${dp}$ nghìn thêm $${dq}$ khách. Tìm **doanh thu lớn nhất** (triệu đồng, làm tròn hàng phần trăm).`,
        answer: vnNum(rMaxM, 2),
        acceptedAnswers: accNum(rMaxM, 2),
        unit: 'triệu đồng',
        hint: 'Đỉnh đạt tại trung bình cộng 2 nghiệm của $R(x)$. Đừng quên chia $1000$ đổi sang triệu!',
        solutionSteps: [
          `**Bước 1 (Lập hàm doanh thu theo số lần giảm giá $x$):** Giảm $x$ lần (mỗi lần $${dp}$ nghìn) thì giá mới là $(${p0} - ${dp}x)$ nghìn và số khách tăng thành $(${q0} + ${dq}x)$. Doanh thu (nghìn đồng):\n$$R(x) = (${p0} - ${dp}x)(${q0} + ${dq}x) = -${dp * dq}x^2 + ${p0 * dq - q0 * dp}x + ${p0 * q0}$$`,
          `**Bước 2 (Đạo hàm tìm đỉnh cực đại):** $R'(x) = -${2 * dp * dq}x + ${p0 * dq - q0 * dp} = 0 \\iff x = ${vnNum(xOpt, 2)}$.`,
          `**Bước 3 (Tính doanh thu lớn nhất & đổi sang triệu đồng):** Thay $x = ${vnNum(xOpt, 2)}$ vào $R(x)$ rồi chia $1000$ được $R_{\\max} = \\mathbf{${vnNum(rMaxM, 2)}}$ triệu đồng.`,
        ],
        quickTrick: 'Nhớ đổi nghìn đồng sang triệu đồng!',
      })
    } else if (mode === 4) {
      // Tiện khối trụ nội tiếp nón (Mã 102)
      const R = 3 + (tier % 6) * 3 // 3..18
      const H = 6 + (tier % 5) * 3 // 6..18
      const vConeCoef = (R * R * H) / 3
      const askWaste = tier % 2 === 0
      const coef = askWaste ? (5 * vConeCoef) / 9 : (4 * vConeCoef) / 9
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã 102 · Trụ nội tiếp nón',
        title: `Trụ nội tiếp nón (R = ${R}, H = ${H}): Tính thể tích ${askWaste ? 'phần bỏ đi' : 'khối trụ max'}`,
        prompt: `Từ khối gỗ hình nón $R = ${R}\\text{ dm}, H = ${H}\\text{ dm}$, tiện khối trụ nội tiếp thể tích lớn nhất. Biết thể tích **${askWaste ? 'phần gỗ bị bỏ đi' : 'khối trụ lớn nhất'}** bằng $a\\pi\\text{ (dm}^3)$. Tìm **$a$** (làm tròn hàng phần mười).`,
        diagram: { type: 'geometry_solid', variant: 'cone_inscribed_cylinder', labels: { H: `H=${H}`, R: `R=${R}`, r: '2R/3', h: 'H/3' } },
        answer: vnNum(coef, 1),
        acceptedAnswers: accNum(coef, 1),
        hint: `$V_{\\text{trụ}} = \\frac{4}{9}V_{\\text{nón}}$, $V_{\\text{bỏ}} = \\frac{5}{9}V_{\\text{nón}}$.`,
        solutionSteps: [
          `**Bước 1 (Liên hệ $h$ và $r$ bằng định lí Thalès):** Cắt dọc khối nón qua trục, hai tam giác đồng dạng cho $\\dfrac{h}{${H}} = \\dfrac{${R} - r}{${R}} \\implies h = ${H}\\left(1 - \\dfrac{r}{${R}}\\right)$.`,
          `**Bước 2 (Lập hàm thể tích trụ & đạo hàm):** $V_{\\text{trụ}}(r) = \\pi r^2 h = \\pi\\cdot ${H}\\left(r^2 - \\dfrac{r^3}{${R}}\\right)$. Giải $V'(r) = 0 \\iff 2r - \\dfrac{3r^2}{${R}} = 0 \\iff r = \\dfrac{2}{3}R = ${(2 * R) / 3}\\text{ dm}$, suy ra $h = \\dfrac{H}{3} = ${H / 3}\\text{ dm}$.`,
          `**Bước 3 (Tính thể tích & kết luận):** Thể tích nón $V_{\\text{nón}} = \\dfrac{1}{3}\\pi\\cdot ${R}^2\\cdot ${H} = ${vConeCoef}\\pi$. Thể tích trụ max luôn chiếm $\\dfrac{4}{9}V_{\\text{nón}}$ (phần bỏ đi chiếm $\\dfrac{5}{9}V_{\\text{nón}}$), nên $a = \\dfrac{${askWaste ? 5 : 4}}{9}\\cdot ${vConeCoef} \\approx \\mathbf{${vnNum(coef, 1)}}$.`,
        ],
        quickTrick: 'Đọc thật kỹ đề hỏi TRỤ ($4/9$) hay PHẦN BỎ ĐI ($5/9$)!',
      })
    } else {
      // Cắt 4 góc tấm bìa vuông cạnh a làm hộp không nắp (Mã 102 Câu 2)
      const a = 6 * (2 + (tier % 8)) // 12, 18, 24, 30, 36, 42, 48, 54 (chia hết 6!)
      const vMax = (2 * a ** 3) / 27
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã 102 · Cắt bìa vuông làm hộp',
        title: `Thể tích lớn nhất hộp cắt từ bìa vuông cạnh ${a} cm`,
        prompt: `Cắt 4 góc hình vuông cạnh $x$ từ tấm bìa vuông cạnh $a = ${a}\\text{ cm}$ rồi gấp thành hộp không nắp. Tính **thể tích lớn nhất** ($\\text{cm}^3$).`,
        answer: String(vMax),
        acceptedAnswers: [String(vMax)],
        unit: 'cm³',
        hint: 'Đạt max tại $x = a/6$ và $V_{\\max} = \\frac{2a^3}{27}$.',
        solutionSteps: [
          `**Bước 1 (Lập hàm thể tích hộp theo cạnh cắt $x$):** Sau khi cắt 4 góc vuông cạnh $x$ ($0 < x < ${a / 2}$), đáy hộp là hình vuông cạnh $(${a} - 2x)$ và chiều cao hộp là $x$:\n$$V(x) = x(${a} - 2x)^2 = 4x^3 - ${4 * a}x^2 + ${a * a}x$$`,
          `**Bước 2 (Đạo hàm tìm điểm cực đại):** $V'(x) = 12x^2 - ${8 * a}x + ${a * a} = 0 \\iff x = ${a / 6}$ (nhận) hoặc $x = ${a / 2}$ (loại).`,
          `**Bước 3 (Thay $x = ${a / 6}$ vào tính $V_{\\max}$):** $V_{\\max} = ${a / 6}\\cdot (${a} - ${a / 3})^2 = \\mathbf{${vMax}\\text{ cm}^3}$.`,
        ],
        quickTrick: 'Công thức 3 giây: $V_{\\max} = \\frac{2a^3}{27}$ tại $x = \\frac{a}{6}$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 5: CHƯƠNG 2 · VECTƠ KHÔNG GIAN, TỌA ĐỘ Oxyz & TÂM TỈ CỰ (180 bài)
  // =========================================================================
  for (let i = 0; i < 180; i++) {
    const mode = i % 5
    const tier = Math.floor(i / 5) // 0..35
    if (mode === 0) {
      const ax = 1 + (tier % 6), ay = 2 - (tier % 5), az = -1 + (tier % 4)
      const bx = 2 + (tier % 5), by = -1 + (tier % 6), bz = 3 - (tier % 4)
      const cx = -3 + (tier % 7), cy = 5 - (tier % 5), cz = 1 + (tier % 5)
      const sum = (ax + cx - bx) + (ay + cy - by) + (az + cz - bz)
      push({
        topicId: 'g12-oxyz-vector',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 2 · Hình bình hành Oxyz',
        title: `Tìm đỉnh D(a; b; c) của hình bình hành ABCD`,
        prompt: `Cho $A(${ax}; ${ay}; ${az}), B(${bx}; ${by}; ${bz}), C(${cx}; ${cy}; ${cz})$. Tìm $D(a;b;c)$ để $ABCD$ là hình bình hành và tính **$a + b + c$**.`,
        answer: String(sum),
        acceptedAnswers: [String(sum)],
        hint: '$D = A + C - B$.',
        solutionSteps: [
          `**Bước 1 (Thiết lập đẳng thức vectơ):** $ABCD$ là hình bình hành $\\iff \\overrightarrow{AB} = \\overrightarrow{DC} \\iff D = A + C - B$.`,
          `**Bước 2 (Tính từng tọa độ của $D$):** $a = ${ax} + (${cx}) - (${bx}) = ${ax + cx - bx}$; $b = ${ay} + (${cy}) - (${by}) = ${ay + cy - by}$; $c = ${az} + (${cz}) - (${bz}) = ${az + cz - bz}$.`,
          `**Bước 3 (Cộng tổng $a + b + c$):** $a + b + c = (${ax + cx - bx}) + (${ay + cy - by}) + (${az + cz - bz}) = \\mathbf{${sum}}$.`,
        ],
        quickTrick: 'Tổng 2 đỉnh đối nhau trừ đỉnh còn lại!',
      })
    } else if (mode === 1) {
      // Hai vectơ vuông góc tìm m (Đề 3 Câu 12)
      const a1 = 1 + (tier % 4), a3 = 2 + (tier % 3)
      const b1 = 2 + (tier % 5), b2 = -1
      // a1*b1 + m*b2 + a3*m = 0 => m*(a3 - 1) = -a1*b1 -> choose b1 divisible by (a3 - 1)!
      const denom = a3 - 1 // 1, 2, 3
      const mVal = -a1 * (tier % 4 + 1)
      const b1Fixed = -mVal * denom / a1
      push({
        topicId: 'g12-oxyz-vector',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 3 (Câu 12) · Tích vô hướng vuông góc',
        title: `Tìm m để hai vectơ $\\vec{a} \\perp \\vec{b}$ trong Oxyz`,
        prompt: `Trong $Oxyz$, cho $\\vec{a} = (${a1}; m; ${a3})$ và $\\vec{b} = (${b1Fixed}; ${b2}; m)$. Tìm **$m$** để $\\vec{a} \\perp \\vec{b}$.`,
        answer: String(mVal),
        acceptedAnswers: [String(mVal)],
        hint: 'Hai vectơ vuông góc $\\Leftrightarrow \\vec{a}\\cdot\\vec{b} = 0$.',
        solutionSteps: [
          `**Bước 1 (Điều kiện hai vectơ vuông góc):** $\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = x_1 x_2 + y_1 y_2 + z_1 z_2 = 0$.`,
          `**Bước 2 (Thay tọa độ vào tích vô hướng):** $${a1}\\cdot(${b1Fixed}) + m\\cdot(${b2}) + ${a3}\\cdot m = 0 \\iff ${a1 * b1Fixed} + ${denom}m = 0$.`,
          `**Bước 3 (Giải tìm $m$):** $${denom}m = ${-a1 * b1Fixed} \\iff m = \\mathbf{${mVal}}$.`,
        ],
        quickTrick: '$\\vec{a}\\perp\\vec{b} \\Leftrightarrow x_1x_2 + y_1y_2 + z_1z_2 = 0$!',
      })
    } else if (mode === 2) {
      // Tâm tỉ cự môđun min|a*MA + b*MB| trên Ox (Mã 101 Câu 5)
      const a = 1 + (tier % 3), b = 2 + (tier % 2)
      const k = a + b
      const s = 1 + (tier % 4)
      const ix = 2 * s, iy = 3 * s, iz = 4 * s
      const ax = ix - b, ay = iy + b, az = iz - b
      const bx = ix + a, by = iy - a, bz = iz + a
      const ans = k * 5 * s
      push({
        topicId: 'g12-oxyz-vector',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã 101 · Tâm tỉ cự môđun Oxyz',
        title: `Tìm GTNN của $|${a === 1 ? '' : a}\\overrightarrow{MA} + ${b}\\overrightarrow{MB}|$ với $M \\in Ox$`,
        prompt: `Cho $A(${ax}; ${ay}; ${az}), B(${bx}; ${by}; ${bz})$, $M \\in Ox$. Tìm GTNN của $|${a === 1 ? '' : a}\\overrightarrow{MA} + ${b}\\overrightarrow{MB}|$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Tâm tỉ cự $I(${ix}; ${iy}; ${iz}) \\Rightarrow k\\cdot d(I, Ox) = ${k}\\sqrt{y_I^2+z_I^2}$.`,
        solutionSteps: [
          `**Bước 1 (Tìm tâm tỉ cự $I$):** Chọn $I$ thỏa $${a === 1 ? '' : a}\\overrightarrow{IA} + ${b}\\overrightarrow{IB} = \\vec{0} \\implies I = \\dfrac{${a}A + ${b}B}{${k}} = (${ix}; ${iy}; ${iz})$.`,
          `**Bước 2 (Chèn điểm $I$ rút gọn biểu thức):** $|${a === 1 ? '' : a}\\overrightarrow{MA} + ${b}\\overrightarrow{MB}| = |${k}\\overrightarrow{MI}| = ${k}\\cdot MI$.`,
          `**Bước 3 (Tìm $MI_{\\min}$ khi $M \\in Ox$):** Khoảng cách ngắn nhất từ $I(${ix}; ${iy}; ${iz})$ đến trục $Ox$ là $d(I, Ox) = \\sqrt{y_I^2 + z_I^2} = \\sqrt{${iy}^2 + ${iz}^2} = ${5 * s}$. Vậy GTNN $= ${k}\\cdot ${5 * s} = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Đừng quên nhân tổng hệ số $k = a + b$!',
      })
    } else if (mode === 3) {
      // Tâm tỉ cự bình phương min(a*MA^2 + b*MB^2) với M ∈ (Oxy) (Đề 3 Câu 5)
      const a = 1, b = 1 + (tier % 3) // 1, 2, 3 -> k = 2, 3, 4
      const k = a + b
      const ix = 2 + (tier % 4), iy = 1, iz = 2 + (tier % 5)
      // A = I - b*(1, -1, 1), B = I + a*(1, -1, 1) => AB = k*(1, -1, 1) => AB^2 = 3*k^2!
      const ax = ix - b, ay = iy + b, az = iz - b
      const bx = ix + a, by = iy - a, bz = iz + a
      const ans = k * iz * iz + a * b * k * 3
      push({
        topicId: 'g12-oxyz-vector',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 3 (Câu 5) · Tâm tỉ cự MA² + kMB²',
        title: `Tìm GTNN của $MA^2 + ${b === 1 ? '' : b}MB^2$ với $M \\in (Oxy)$`,
        prompt: `Cho $A(${ax}; ${ay}; ${az}), B(${bx}; ${by}; ${bz})$, $M \\in (Oxy)$. Tìm giá trị nhỏ nhất của $T = MA^2 + ${b === 1 ? '' : b}MB^2$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Dùng công thức siêu tốc: $T_{\\min} = ${k}z_I^2 + \\frac{${a * b}}{${k}}AB^2$.`,
        solutionSteps: [
          `**Bước 1 (Tìm tâm tỉ cự $I$):** Chọn $I$ thỏa $\\overrightarrow{IA} + ${b === 1 ? '' : b}\\overrightarrow{IB} = \\vec{0} \\implies I = \\dfrac{A + ${b}B}{${k}} = (${ix}; ${iy}; ${iz})$.`,
          `**Bước 2 (Chèn điểm $I$ tách hằng số):** $T = ${k}MI^2 + \\big(IA^2 + ${b === 1 ? '' : b}IB^2\\big) = ${k}MI^2 + \\dfrac{${a * b}}{${k}}AB^2$ với $AB^2 = ${3 * k * k}$.`,
          `**Bước 3 (Tìm $MI_{\\min}$ với $M \\in (Oxy)$):** $MI_{\\min} = d(I,(Oxy)) = |z_I| = ${iz} \\implies T_{\\min} = ${k}\\cdot ${iz}^2 + \\dfrac{${a * b}}{${k}}\\cdot ${3 * k * k} = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Công thức 10 giây không cần tính riêng $IA, IB$!',
      })
    } else {
      // Trọng tâm tam giác tìm đỉnh C (Mã 102 Phần III Câu 4)
      const ax = 1 + (tier % 5), ay = 2 - (tier % 4), az = -1 + (tier % 3)
      const bx = -2 + (tier % 6), by = (tier % 5), bz = 4 - (tier % 3)
      const gx = 1 + (tier % 3), gy = 1, gz = 2
      const sumC = 3 * (gx + gy + gz) - (ax + ay + az) - (bx + by + bz)
      push({
        topicId: 'g12-oxyz-vector',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã 102 · Trọng tâm tam giác Oxyz',
        title: `Tìm tổng tọa độ đỉnh C biết A, B và trọng tâm G`,
        prompt: `Cho $A(${ax}; ${ay}; ${az}), B(${bx}; ${by}; ${bz})$ và trọng tâm $\\triangle ABC$ là $G(${gx}; ${gy}; ${gz})$. Tìm đỉnh $C(x; y; z)$ và tính **$x + y + z$**.`,
        answer: String(sumC),
        acceptedAnswers: [String(sumC)],
        hint: '$C = 3G - A - B$, suy ra $S_C = 3S_G - S_A - S_B$.',
        solutionSteps: [
          `**Bước 1 (Công thức trọng tâm tam giác):** $G = \\dfrac{A + B + C}{3} \\implies C = 3G - A - B$.`,
          `**Bước 2 (Tính tọa độ $C$ hoặc tính thẳng tổng tọa độ):** $S_C = 3S_G - S_A - S_B = 3(${gx + gy + gz}) - (${ax + ay + az}) - (${bx + by + bz}) = \\mathbf{${sumC}}$.`,
        ],
        quickTrick: 'Mẹo 3 giây: Tính thẳng tổng tọa độ $S_C = 3S_G - S_A - S_B$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 6: CHƯƠNG 3 · THỐNG KÊ MẪU GHÉP NHÓM (160 bài)
  // =========================================================================
  for (let i = 0; i < 160; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..39
    if (mode === 0) {
      const start = 10 + (tier % 6) * 5
      const h = [4, 5, 8, 10][tier % 4]
      const f1 = 4 + (tier % 3) * 2
      const f2 = 8 + (tier % 3) * 2
      const f3 = 12
      const f4 = 8 + (2 - (tier % 3)) * 2
      const f5 = 40 - (f1 + f2 + f3 + f4)
      const Q1 = start + h + ((10 - f1) / f2) * h
      const C3 = f1 + f2 + f3
      const Q3 = C3 >= 30 ? start + 2 * h + ((30 - (f1 + f2)) / f3) * h : start + 3 * h + ((30 - C3) / f4) * h
      const dQ = Q3 - Q1
      push({
        topicId: 'g12-stats-grouped',
        topicTitle: GRADE_12_TOPICS[5].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 · Khoảng tứ phân vị ΔQ',
        title: `Tính khoảng tứ phân vị ΔQ = Q₃ − Q₁ (n = 40, h = ${h})`,
        prompt: `Tính **khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$** của mẫu số liệu ghép nhóm $n = 40$ như biểu đồ bên dưới (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'bar_chart_grouped',
          title: `Mẫu số liệu ghép nhóm (n = 40)`,
          xUnit: 'đơn vị',
          bars: [
            { range: `[${start};${start + h})`, freq: f1 },
            { range: `[${start + h};${start + 2 * h})`, freq: f2 },
            { range: `[${start + 2 * h};${start + 3 * h})`, freq: f3 },
            { range: `[${start + 3 * h};${start + 4 * h})`, freq: f4 },
            { range: `[${start + 4 * h};${start + 5 * h})`, freq: f5 },
          ],
        },
        answer: vnNum(dQ, 2),
        acceptedAnswers: accNum(dQ, 2),
        hint: `Nhóm $[${start};${start + h}):${f1}, [${start + h};${start + 2 * h}):${f2}, [${start + 2 * h};${start + 3 * h}):${f3}, [${start + 3 * h};${start + 4 * h}):${f4}, [${start + 4 * h};${start + 5 * h}):${f5}$. Dùng $Q_k = u_m + \\frac{kn/4 - C}{n_m}h$.`,
        solutionSteps: [
          `**Bước 1 (Tìm $Q_1$ ứng với vị trí $\\frac{n}{4} = 10$):** Tần số tích lũy nhóm 1 là $C_1 = ${f1} < 10 \\le ${f1 + f2}$ nên $Q_1$ nằm ở nhóm 2 $[${start + h}; ${start + 2 * h})$:\n$$Q_1 = ${start + h} + \\dfrac{10 - ${f1}}{${f2}}\\cdot ${h} = ${vnNum(Q1, 3)}$$`,
          `**Bước 2 (Tìm $Q_3$ ứng với vị trí $\\frac{3n}{4} = 30$):** Dùng cùng công thức nội suy $Q_3 = u_m + \\dfrac{30 - C}{n_m}\\cdot h = ${vnNum(Q3, 3)}$.`,
          `**Bước 3 (Tính khoảng tứ phân vị $\\Delta_Q$):** $\\Delta_Q = Q_3 - Q_1 = ${vnNum(Q3, 3)} - ${vnNum(Q1, 3)} \\approx \\mathbf{${vnNum(dQ, 2)}}$.`,
        ],
        quickTrick: 'Luôn kiểm tra kỹ tần số tích lũy trước nhóm chứa $Q_1, Q_3$!',
      })
    } else if (mode === 1) {
      const base = 10 * (1 + (tier % 5))
      const step = 10
      const freqs = [2 + (tier % 3), 5 + (tier % 2), 6, 5 - (tier % 3), 2 - (tier % 2)]
      const n = freqs.reduce((a, b) => a + b, 0)
      const mids = [0, 1, 2, 3, 4].map((j) => base + j * step + step / 2)
      const mean = mids.reduce((a, m, idx) => a + m * freqs[idx], 0) / n
      const s2 = mids.reduce((a, m, idx) => a + m * m * freqs[idx], 0) / n - mean * mean
      const tbl = freqs.map((f, idx) => `[${base + idx * step};${base + (idx + 1) * step}): ${f}`).join(', ')
      push({
        topicId: 'g12-stats-grouped',
        topicTitle: GRADE_12_TOPICS[5].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 · Phương sai s² (Casio σ²x)',
        title: `Tính phương sai s² mẫu ghép nhóm (n = ${n})`,
        prompt: `Cho mẫu số liệu ghép nhóm ($n = ${n}$): ${tbl}. Tính **phương sai $s^2$** (làm tròn hàng phần trăm).`,
        answer: vnNum(s2, 2),
        acceptedAnswers: accNum(s2, 2),
        hint: 'Bấm Casio `MENU 6 → 1` (bật Frequency) đọc **$\\sigma_x^2$**!',
        solutionSteps: [
          `**Bước 1 (Lấy giá trị đại diện $c_i$ mỗi nhóm):** Trung điểm các nhóm là $${mids.join(', ')}$.`,
          `**Bước 2 (Tính số trung bình $\\bar{x}$):** $\\bar{x} = \\dfrac{1}{${n}}\\sum c_i n_i = ${vnNum(mean, 2)}$.`,
          `**Bước 3 (Áp dụng công thức phương sai):** $s^2 = \\dfrac{1}{${n}}\\sum c_i^2 n_i - (\\bar{x})^2 \\approx \\mathbf{${vnNum(s2, 2)}}$ *(bấm Casio \`MENU 6 → 1\` đọc mục $\\sigma_x^2$)*.`,
        ],
        quickTrick: 'Đọc $\\sigma_x^2$ (chia $n$), KHÔNG đọc $s_x^2$!',
      })
    } else if (mode === 2) {
      const base = 4 + (tier % 6)
      const step = 2
      const freqs = [4, 6 + (tier % 4), 10, 6 - (tier % 3), 4]
      const n = freqs.reduce((a, b) => a + b, 0)
      const mids = [0, 1, 2, 3, 4].map((j) => base + j * step + step / 2)
      const mean = mids.reduce((a, m, idx) => a + m * freqs[idx], 0) / n
      const sd = Math.sqrt(mids.reduce((a, m, idx) => a + m * m * freqs[idx], 0) / n - mean * mean)
      const tbl = freqs.map((f, idx) => `[${base + idx * step};${base + (idx + 1) * step}): ${f}`).join(', ')
      push({
        topicId: 'g12-stats-grouped',
        topicTitle: GRADE_12_TOPICS[5].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 · Độ lệch chuẩn s (Casio σx)',
        title: `Tính độ lệch chuẩn s mẫu ghép nhóm (n = ${n})`,
        prompt: `Cho mẫu số liệu ghép nhóm ($n = ${n}$): ${tbl}. Tính **độ lệch chuẩn $s$** (làm tròn hàng phần trăm).`,
        answer: vnNum(sd, 2),
        acceptedAnswers: accNum(sd, 2),
        hint: 'Bấm Casio `MENU 6 → 1` đọc **$\\sigma_x$**!',
        solutionSteps: [
          `**Bước 1 (Lấy giá trị đại diện $c_i$ và tính trung bình):** Trung điểm mỗi nhóm là $${mids.join(', ')}$ $\\implies \\bar{x} = ${vnNum(mean, 2)}$.`,
          `**Bước 2 (Tính phương sai rồi lấy căn bậc 2):** $s = \\sqrt{s^2} = \\sqrt{\\dfrac{1}{${n}}\\sum c_i^2 n_i - (\\bar{x})^2} \\approx \\mathbf{${vnNum(sd, 2)}}$ *(Casio đọc $\\sigma_x$)*.`,
        ],
        quickTrick: 'Cảnh báo đỏ: Đọc $\\sigma_x$, KHÔNG đọc $s_x$!',
      })
    } else {
      const u1 = 10 + (tier % 8) * 5
      const h = 5 + (tier % 4) * 5
      const R = 5 * h
      push({
        topicId: 'g12-stats-grouped',
        topicTitle: GRADE_12_TOPICS[5].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 · Khoảng biến thiên R',
        title: `Tính khoảng biến thiên R mẫu ghép nhóm bắt đầu từ ${u1}`,
        prompt: `Mẫu ghép nhóm gồm 5 nhóm liên tiếp có độ rộng bằng nhau là $${h}$, bắt đầu từ nhóm đầu tiên $[${u1}; ${u1 + h})$ (tần số $> 0$) và nhóm cuối $[${u1 + 4 * h}; ${u1 + 5 * h})$ (tần số $> 0$). Tính **khoảng biến thiên $R$**.`,
        answer: String(R),
        acceptedAnswers: [String(R)],
        hint: '$R = u_{\\text{cuối}} - u_{\\text{đầu}}$ (KHÔNG trừ giá trị đại diện!).',
        solutionSteps: [
          `**Bước 1 (Nhắc định nghĩa):** Khoảng biến thiên của mẫu ghép nhóm là hiệu giữa **đầu mút phải nhóm cuối** và **đầu mút trái nhóm đầu**: $R = u_{\\text{cuối}} - u_{\\text{đầu}}$.`,
          `**Bước 2 (Thay số):** $R = ${u1 + 5 * h} - ${u1} = \\mathbf{${R}}$.`,
        ],
        quickTrick: 'Bẫy phổ biến: Trừ hiệu giá trị đại diện ($4h$) thay vì 2 đầu mút ($5h$)!',
      })
    }
  }

  // =========================================================================
  // TOPIC 7: CHƯƠNG 4A · NGUYÊN HÀM & TÍCH PHÂN (180 bài)
  // =========================================================================
  for (let i = 0; i < 180; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..44
    if (mode === 0) {
      // Tích phân đa thức ∫_a^b (3p*x^2 + 2q*x + r) dx = [p*x^3 + q*x^2 + r*x]_a^b
      const p = 1 + (tier % 4)
      const q = (tier % 7) - 3
      const r = 1 + (tier % 5)
      const lo = tier % 3
      const hi = lo + 2
      const F = (x: number) => p * x ** 3 + q * x ** 2 + r * x
      const ans = F(hi) - F(lo)
      push({
        topicId: 'g12-integral-core',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 · Tích phân đa thức',
        title: `Tính tích phân $I = \\int_{${lo}}^{${hi}} (${3 * p}x^2 ${signExpr(2 * q, 'x')} + ${r})\\,dx$`,
        prompt: `Tính giá trị chính xác tích phân $I = \\int_{${lo}}^{${hi}} (${3 * p}x^2 ${signExpr(2 * q, 'x')} + ${r})\\,dx$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Nguyên hàm $F(x) = ${p === 1 ? '' : p}x^3 ${signExpr(q, 'x^2')} + ${r}x$. Tính $F(${hi}) - F(${lo})$.`,
        solutionSteps: [
          `**Bước 1 (Tìm nguyên hàm $F(x)$ từng số hạng):** Dùng $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1}$ ta được:\n$$F(x) = ${p === 1 ? '' : p}x^3 ${signExpr(q, 'x^2')} + ${r}x$$`,
          `**Bước 2 (Thế cận trên trừ cận dưới $F(${hi}) - F(${lo})$):** $F(${hi}) = ${F(hi)}$ và $F(${lo}) = ${F(lo)}$.`,
          `**Bước 3 (Kết luận):** $I = ${F(hi)} - (${F(lo)}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Kiểm tra lại ngay bằng phím `∫` trên Casio trong 3 giây!',
      })
    } else if (mode === 1) {
      // Tính chất tuyến tính tích phân: ∫[a*f(x) + b*g(x)]dx
      const I1 = 2 + (tier % 9)
      const I2 = -3 + (tier % 7)
      const c1 = 2 + (tier % 4)
      const c2 = 1 + (tier % 5)
      const ans = c1 * I1 - c2 * I2
      push({
        topicId: 'g12-integral-core',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 · Tính chất tích phân',
        title: `Tính tổ hợp tích phân $\\int_1^4 [${c1}f(x) - ${c2}g(x)]\\,dx$`,
        prompt: `Biết $\\int_1^4 f(x)\\,dx = ${I1}$ và $\\int_1^4 g(x)\\,dx = ${I2}$. Tính $I = \\int_1^4 [${c1}f(x) - ${c2}g(x)]\\,dx$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Tách tuyến tính: $${c1}\\int_1^4 f(x)\\,dx - ${c2}\\int_1^4 g(x)\\,dx$.`,
        solutionSteps: [
          `**Bước 1 (Tách tích phân theo tính chất tuyến tính):**\n$$I = ${c1}\\int_1^4 f(x)\\,dx - ${c2}\\int_1^4 g(x)\\,dx$$`,
          `**Bước 2 (Thay giá trị đề bài đã cho):** $I = ${c1}\\cdot(${I1}) - ${c2}\\cdot(${I2}) = ${c1 * I1} - (${c2 * I2}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Chú ý nếu đề đảo cận $\\int_4^1$ thì phải đổi dấu trước khi thế!',
      })
    } else if (mode === 2) {
      // Tìm nguyên hàm F(x) thỏa F(x0) = y0 rồi tính F(x1)
      const k = 2 * (1 + (tier % 4)) // f(x) = k*x + m => F(x) = (k/2)*x^2 + m*x + C
      const m = 1 + (tier % 6)
      const x0 = 1
      const y0 = 3 + (tier % 8)
      const C = y0 - (k / 2) * x0 * x0 - m * x0
      const x1 = 2 + (tier % 4)
      const y1 = (k / 2) * x1 * x1 + m * x1 + C
      push({
        topicId: 'g12-integral-core',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 · Nguyên hàm điều kiện ban đầu',
        title: `Tìm nguyên hàm F(x) biết F(${x0}) = ${y0} và tính F(${x1})`,
        prompt: `Cho $F(x)$ là một nguyên hàm của $f(x) = ${k}x + ${m}$ thỏa mãn $F(${x0}) = ${y0}$. Tính **$F(${x1})$**.`,
        answer: String(y1),
        acceptedAnswers: [String(y1)],
        hint: `Mẹo không cần tìm $C$: $F(${x1}) = F(${x0}) + \\int_{${x0}}^{${x1}} f(x)\\,dx$!`,
        solutionSteps: [
          `**Bước 1 (Tìm họ nguyên hàm $F(x)$):** $F(x) = \\int (${k}x + ${m})\\,dx = ${k / 2}x^2 + ${m}x + C$.`,
          `**Bước 2 (Tìm hằng số $C$ từ điều kiện $F(${x0}) = ${y0}$):** Thay $x = ${x0}$ ta có $${k / 2}(${x0})^2 + ${m}(${x0}) + C = ${y0} \\implies C = ${C}$.`,
          `**Bước 3 (Tính $F(${x1})$):** $F(${x1}) = ${k / 2}(${x1})^2 + ${m}(${x1}) + (${C}) = \\mathbf{${y1}}$.`,
        ],
        quickTrick: 'Công thức bấm Casio 3 giây: $F(b) = F(a) + \\int_a^b f(x)\\,dx$!',
      })
    } else {
      // Đổi biến đơn giản: ∫_0^c (a*x + b)^2 dx or ∫_1^e (k/x + 2x) dx -> use clean integer ∫_0^1 a*e^{k*x} or ∫_1^2 (2x + 1/x^2) dx
      const a = 2 + (tier % 5) // f(x) = 2x + a/x^2 on [1; 2] => [x^2 - a/x]_1^2 = (4 - a/2) - (1 - a) = 3 + a/2
      const ans = 3 + a / 2
      push({
        topicId: 'g12-integral-core',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 · Tích phân phân thức',
        title: `Tính tích phân $I = \\int_1^2 \\left(2x + \\frac{${a}}{x^2}\\right)\\,dx$`,
        prompt: `Tính giá trị của tích phân $I = \\int_1^2 \\left(2x + \\frac{${a}}{x^2}\\right)\\,dx$.`,
        answer: vnNum(ans, 2),
        acceptedAnswers: accNum(ans, 2),
        hint: 'Nhớ $\\int \\frac{1}{x^2}\\,dx = -\\frac{1}{x} + C$ (đừng nhầm dấu cộng!).',
        solutionSteps: [
          `**Bước 1 (Tìm nguyên hàm $F(x)$):** Dùng $\\int 2x\\,dx = x^2$ và $\\int \\dfrac{1}{x^2}\\,dx = -\\dfrac{1}{x}$ ta được $F(x) = x^2 - \\dfrac{${a}}{x}$.`,
          `**Bước 2 (Thế cận trên $x = 2$ trừ cận dưới $x = 1$):**\n$$I = F(2) - F(1) = \\left(2^2 - \\dfrac{${a}}{2}\\right) - \\left(1^2 - \\dfrac{${a}}{1}\\right) = 3 + \\dfrac{${a}}{2} = \\mathbf{${vnNum(ans, 2)}}$$`,
        ],
        quickTrick: 'Bẫy dấu cực phổ biến: $\\int \\frac{1}{x^2}dx = -\\frac{1}{x}$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 8: CHƯƠNG 4B · ỨNG DỤNG TÍCH PHÂN (S, V, v(t)) (170 bài)
  // =========================================================================
  for (let i = 0; i < 170; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..42
    if (mode === 0) {
      const x1 = -2 + (tier % 5)
      const span = 2 + (tier % 5)
      const x2 = x1 + span
      const k = 1 + (tier % 4)
      const fB = x1 + x2
      const fC = k - x1 * x2
      const area = span ** 3 / 6
      push({
        topicId: 'g12-integral-app',
        topicTitle: GRADE_12_TOPICS[7].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 · Diện tích hình phẳng',
        title: `Diện tích hình phẳng giữa Parabol và y = ${k} trên [${x1}; ${x2}]`,
        prompt: `Tính diện tích hình phẳng giới hạn bởi $(P): y = -x^2 ${signExpr(fB, 'x')} ${signExpr(fC)}$ và $y = ${k}$ (làm tròn hàng phần trăm).`,
        diagram: { type: 'integral_area', fCoeffs: [-1, fB, fC], gCoeffs: [0, 0, k], x1, x2 },
        answer: vnNum(area, 2),
        acceptedAnswers: accNum(area, 2),
        hint: 'Dùng công thức siêu tốc $S = \\frac{|a|(x_2 - x_1)^3}{6}$.',
        solutionSteps: [
          `**Bước 1 (Tìm 2 hoành độ giao điểm làm cận):** Giải $-x^2 ${signExpr(fB, 'x')} ${signExpr(fC)} = ${k} \\iff x^2 ${signExpr(-fB, 'x')} ${signExpr(k - fC)} = 0 \\iff x_1 = ${x1},\\; x_2 = ${x2}$.`,
          `**Bước 2 (Lập tích phân diện tích):** $S = \\int_{${x1}}^{${x2}} \\big|(-x^2 ${signExpr(fB, 'x')} ${signExpr(fC)}) - ${k}\\big|\\,dx$.`,
          `**Bước 3 (Tính tích phân / Áp công thức Parabol):** $S = \\dfrac{|a|}{6}(x_2 - x_1)^3 = \\dfrac{1\\cdot (${span})^3}{6} \\approx \\mathbf{${vnNum(area, 2)}}$.`,
        ],
        quickTrick: 'Diện tích giữa parabol và đường thẳng luôn là $\\frac{|a|}{6}|x_2 - x_1|^3$!',
      })
    } else if (mode === 1) {
      const v0 = 10 + (tier % 10) * 3
      const decel = 2 + (tier % 4)
      const dist = (v0 * v0) / (2 * decel)
      push({
        topicId: 'g12-integral-app',
        topicTitle: GRADE_12_TOPICS[7].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · Quãng đường phanh xe',
        title: `Quãng đường ô tô phanh dừng hẳn từ v₀ = ${v0} m/s (a = −${decel} m/s²)`,
        prompt: `Ô tô đang chạy $${v0}\\text{ m/s}$ thì đạp phanh với vận tốc $v(t) = -${decel}t + ${v0}$ (m/s). Tính **quãng đường đi thêm** đến khi dừng hẳn (m, làm tròn hàng phần trăm).`,
        answer: vnNum(dist, 2),
        acceptedAnswers: accNum(dist, 2),
        unit: 'm',
        hint: 'Dùng nhanh $S = \\frac{v_0^2}{2a}$.',
        solutionSteps: [
          `**Bước 1 (Tìm thời điểm xe dừng hẳn):** Xe dừng khi $v(t) = 0 \\iff -${decel}t + ${v0} = 0 \\iff t = \\dfrac{${v0}}{${decel}}\\text{ s}$.`,
          `**Bước 2 (Tích phân vận tốc tính quãng đường):**\n$$S = \\int_0^{${v0}/${decel}} (-${decel}t + ${v0})\\,dt = \\left[-\\dfrac{${decel}}{2}t^2 + ${v0}t\\right]_0^{${v0}/${decel}} = \\dfrac{${v0}^2}{2\\cdot ${decel}} \\approx \\mathbf{${vnNum(dist, 2)}\\text{ m}}$$`,
        ],
        quickTrick: 'Mẹo 3 giây: $S = v_0^2 / (2a)$!',
      })
    } else if (mode === 2) {
      const a = 2 * (1 + (tier % 4))
      const b = 1 + (tier % 6)
      const c = 2 + (tier % 5)
      const kCoef = (a * c * c) / 2 + b * c
      push({
        topicId: 'g12-integral-app',
        topicTitle: GRADE_12_TOPICS[7].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 · Thể tích tròn xoay',
        title: `Thể tích tròn xoay $V = k\\pi$ của $y = \\sqrt{${a}x + ${b}}$ trên $[0; ${c}]$`,
        prompt: `Quay hình phẳng giới hạn bởi $y = \\sqrt{${a}x + ${b}}$, $Ox$, $x=0, x=${c}$ quanh $Ox$ được khối tròn xoay $V = k\\pi$. Tìm **$k$**.`,
        answer: String(kCoef),
        acceptedAnswers: [String(kCoef)],
        hint: '$V = \\pi\\int_0^c [f(x)]^2\\,dx$.',
        solutionSteps: [
          `**Bước 1 (Áp công thức thể tích tròn xoay quanh $Ox$):** $V = \\pi\\int_0^{${c}} \\big[\\sqrt{${a}x + ${b}}\\big]^2\\,dx = \\pi\\int_0^{${c}} (${a}x + ${b})\\,dx$.`,
          `**Bước 2 (Tính tích phân tìm hệ số $k$):** $k = \\left[\\dfrac{${a}}{2}x^2 + ${b}x\\right]_0^{${c}} = ${a / 2}\\cdot ${c}^2 + ${b}\\cdot ${c} = \\mathbf{${kCoef}}$.`,
        ],
        quickTrick: 'Không quên bình phương $f(x)$ và hệ số $\\pi$!',
      })
    } else {
      // Quãng đường đổi chiều ∫_0^T |3t^2 - 3(t1+t2)t + 3t1*t2| dt
      const t1 = 1 + (tier % 3) // 1, 2, 3
      const t2 = t1 + 2 // 3, 4, 5
      const T = t2 + 1 // 4, 5, 6
      const s = (t: number) => t ** 3 - 1.5 * (t1 + t2) * t ** 2 + 3 * t1 * t2 * t
      const totalDist = Math.abs(s(t1) - s(0)) + Math.abs(s(t2) - s(t1)) + Math.abs(s(T) - s(t2))
      push({
        topicId: 'g12-integral-app',
        topicTitle: GRADE_12_TOPICS[7].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 8 · Quãng đường chuyển động đổi chiều',
        title: `Quãng đường vật đi trong ${T}s đầu với $v(t) = 3(t-${t1})(t-${t2})$`,
        prompt: `Một vật chuyển động thẳng với vận tốc $v(t) = 3t^2 - ${3 * (t1 + t2)}t + ${3 * t1 * t2}$ (m/s). Tính **tổng quãng đường vật đi được** trong $${T}$ giây đầu tiên (m).`,
        answer: String(totalDist),
        acceptedAnswers: [String(totalDist)],
        unit: 'm',
        hint: `Tách tích phân $\\int_0^{${T}} |v(t)|\\,dt$ tại hai mốc đổi chiều $t = ${t1}$ và $t = ${t2}$!`,
        solutionSteps: [
          `**Bước 1 (Tìm các mốc đổi chiều chuyển động):** Giải $v(t) = 0 \\iff 3(t - ${t1})(t - ${t2}) = 0 \\iff t = ${t1}$ và $t = ${t2}$ (đều nằm trong $[0; ${T}]$).`,
          `**Bước 2 (Tìm nguyên hàm $s(t)$):** $s(t) = t^3 - ${1.5 * (t1 + t2)}t^2 + ${3 * t1 * t2}t$.`,
          `**Bước 3 (Cộng trị tuyệt đối 3 chặng — tránh âm dấu):**\n$$S = |s(${t1}) - s(0)| + |s(${t2}) - s(${t1})| + |s(${T}) - s(${t2})| = \\mathbf{${totalDist}\\text{ m}}$$`,
        ],
        quickTrick: 'Bấm thẳng `∫(Abs(v(X)), 0, ' + T + ')` trên Casio tránh mọi bẫy đổi chiều!',
      })
    }
  }

  // =========================================================================
  // TOPIC 9: CHƯƠNG 5 · MẶT PHẲNG, ĐƯỜNG THẲNG, MẶT CẦU Oxyz (180 bài)
  // =========================================================================
  for (let i = 0; i < 180; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..44
    if (mode === 0) {
      const triples: Array<[number, number, number]> = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20]]
      const [dVal, rCircle, R] = triples[tier % triples.length]
      const ix = 1 + (tier % 5), iy = 2 - (tier % 4), iz = 1 + (tier % 3)
      const D = 3 * dVal - (2 * ix - 2 * iy + iz)
      push({
        topicId: 'g12-oxyz-geo',
        topicTitle: GRADE_12_TOPICS[8].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 5 · Mặt cầu Radar Oxyz',
        title: `Bán kính giao tuyến mặt cầu Radar (R = ${R} km) cắt mặt phẳng (P)`,
        prompt: `Mặt cầu Radar tâm $I(${ix}; ${iy}; ${iz})$ bán kính $R = ${R}\\text{ km}$ cắt mặt phẳng $(P): 2x - 2y + z ${signExpr(D)} = 0$. Tính **bán kính đường tròn giao tuyến $r$** (km).`,
        diagram: { type: 'oxyz_scene', variant: 'sphere_plane', labels: { I: `I(${ix};${iy};${iz})`, R: `R=${R}`, d: `d=${dVal}`, r: 'r=?' } },
        answer: String(rCircle),
        acceptedAnswers: [String(rCircle)],
        unit: 'km',
        hint: 'Tính $d = d(I, (P)) = \\frac{|2x_I - 2y_I + z_I + D|}{3}$ rồi $r = \\sqrt{R^2 - d^2}$.',
        solutionSteps: [
          `**Bước 1 (Tính khoảng cách từ tâm $I(${ix}; ${iy}; ${iz})$ đến mặt phẳng $(P)$):**\n$$d = \\dfrac{|2(${ix}) - 2(${iy}) + (${iz}) ${signExpr(D)}|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\dfrac{${3 * dVal}}{3} = ${dVal}\\text{ km}$$`,
          `**Bước 2 (Áp dụng Pytago $R^2 = d^2 + r^2$ tìm bán kính giao tuyến):**\n$$r = \\sqrt{R^2 - d^2} = \\sqrt{${R}^2 - ${dVal}^2} = \\mathbf{${rCircle}\\text{ km}}$$`,
        ],
        quickTrick: 'Pytago kinh điển mặt cầu: $R^2 = d^2 + r^2$!',
      })
    } else if (mode === 1) {
      const zA = 2 + (tier % 6), zB = 1 + ((tier * 2) % 6)
      const dx = 2 + (tier % 6), dy = 3 + (tier % 5)
      const minLen = Math.sqrt(dx * dx + dy * dy + (zA + zB) ** 2)
      push({
        topicId: 'g12-oxyz-geo',
        topicTitle: GRADE_12_TOPICS[8].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 8 · Phản xạ gương min(MA+MB)',
        title: `Tìm giá trị nhỏ nhất của MA + MB với M ∈ (Oxy)`,
        prompt: `Cho $A(0; 0; ${zA})$ và $B(${dx}; ${dy}; ${zB})$, $M \\in (Oxy)$. Tính **$(MA + MB)_{\\min}$** (làm tròn hàng phần trăm).`,
        diagram: { type: 'oxyz_scene', variant: 'reflection_plane', labels: { A: `A(0;0;${zA})`, Ap: `A'(0;0;-${zA})`, B: `B(${dx};${dy};${zB})`, M: 'M' } },
        answer: vnNum(minLen, 2),
        acceptedAnswers: accNum(minLen, 2),
        hint: 'Cùng phía $(Oxy)$: cộng cao độ $(z_A + z_B)^2$!',
        solutionSteps: [
          `**Bước 1 (Kiểm tra vị trí & lấy điểm đối xứng):** Vì $z_A = ${zA} > 0$ và $z_B = ${zB} > 0$ nên $A, B$ nằm **cùng phía** mặt phẳng $(Oxy): z = 0$. Lấy điểm $A'(0; 0; -${zA})$ đối xứng với $A$ qua $(Oxy)$.`,
          `**Bước 2 (Biến đổi bất đẳng thức tam giác):** Mọi $M \\in (Oxy)$ đều có $MA = MA' \\implies MA + MB = MA' + MB \\ge A'B$.`,
          `**Bước 3 (Tính độ dài đoạn $A'B$):** $A'B = \\sqrt{(${dx}-0)^2 + (${dy}-0)^2 + (${zB} - (-${zA}))^2} = \\sqrt{${dx * dx + dy * dy + (zA + zB) ** 2}} \\approx \\mathbf{${vnNum(minLen, 2)}}$.`,
        ],
        quickTrick: 'Cùng phía cộng cao độ, khác phía trừ cao độ!',
      })
    } else if (mode === 2) {
      // Khoảng cách từ điểm M đến mặt phẳng (P): x - 2y + 2z + D = 0 (|n| = 3)
      const mx = 1 + (tier % 6), my = -1 + (tier % 5), mz = 2 + (tier % 4)
      const distVal = 2 + (tier % 8)
      const D = 3 * distVal - (mx - 2 * my + 2 * mz)
      push({
        topicId: 'g12-oxyz-geo',
        topicTitle: GRADE_12_TOPICS[8].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 5 · Khoảng cách điểm – mặt phẳng',
        title: `Tính khoảng cách từ M(${mx}; ${my}; ${mz}) đến mặt phẳng (P)`,
        prompt: `Trong $Oxyz$, tính khoảng cách từ điểm $M(${mx}; ${my}; ${mz})$ đến mặt phẳng $(P): x - 2y + 2z ${signExpr(D)} = 0$.`,
        answer: String(distVal),
        acceptedAnswers: [String(distVal)],
        hint: '$d(M, (P)) = \\frac{|x_M - 2y_M + 2z_M + D|}{\\sqrt{1^2 + (-2)^2 + 2^2}}$.',
        solutionSteps: [
          `**Bước 1 (Thay tọa độ $M(${mx}; ${my}; ${mz})$ vào tử số và tính độ dài pháp tuyến $|\\vec{n}|$):** Tử số $= |1(${mx}) - 2(${my}) + 2(${mz}) ${signExpr(D)}| = ${3 * distVal}$; mẫu số $= \\sqrt{1^2 + (-2)^2 + 2^2} = 3$.`,
          `**Bước 2 (Chia tử cho mẫu):** $d(M, (P)) = \\dfrac{${3 * distVal}}{3} = \\mathbf{${distVal}}$.`,
        ],
        quickTrick: 'Đừng quên chia cho $|\\vec{n}| = \\sqrt{a^2+b^2+c^2}$!',
      })
    } else {
      // Thể tích tứ diện OABC với (P) theo đoạn chắn x/a + y/b + z/c = 1 -> V = abc / 6
      const a = 2 + (tier % 5)
      const b = 3 + (tier % 4)
      const c = 2 + ((tier * 2) % 6)
      const vol = (a * b * c) / 6
      push({
        topicId: 'g12-oxyz-geo',
        topicTitle: GRADE_12_TOPICS[8].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 5 · Phương trình đoạn chắn',
        title: `Thể tích tứ diện OABC cắt bởi mặt phẳng đoạn chắn (${a}, ${b}, ${c})`,
        prompt: `Mặt phẳng $(P): \\frac{x}{${a}} + \\frac{y}{${b}} + \\frac{z}{${c}} = 1$ cắt 3 trục $Ox, Oy, Oz$ tại $A, B, C$. Tính **thể tích tứ diện $OABC$** (làm tròn hàng phần trăm nếu cần).`,
        answer: vnNum(vol, 2),
        acceptedAnswers: accNum(vol, 2),
        hint: 'Tứ diện vuông $OABC$ có thể tích $V = \\frac{1}{6}|abc|$.',
        solutionSteps: [
          `**Bước 1 (Đọc 3 giao điểm trên 3 trục tọa độ):** Từ phương trình đoạn chắn $\\dfrac{x}{${a}} + \\dfrac{y}{${b}} + \\dfrac{z}{${c}} = 1$ suy ra $A(${a};0;0),\\; B(0;${b};0),\\; C(0;0;${c})$, nên $OA = ${a},\\; OB = ${b},\\; OC = ${c}$ đôi một vuông góc.`,
          `**Bước 2 (Tính thể tích tứ diện vuông $OABC$):** $V = \\dfrac{1}{6}\\cdot OA\\cdot OB\\cdot OC = \\dfrac{1}{6}\\cdot ${a}\\cdot ${b}\\cdot ${c} = \\mathbf{${vnNum(vol, 2)}}$.`,
        ],
        quickTrick: 'Tứ diện có 3 cạnh đôi một vuông góc tại $O$ luôn có $V = \\frac{1}{6}abc$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 10: CHƯƠNG 6 · XÁC SUẤT CÓ ĐIỀU KIỆN & BAYES (160 bài)
  // =========================================================================
  for (let i = 0; i < 160; i++) {
    const mode = i % 3
    const tier = Math.floor(i / 3) // 0..53
    if (mode === 0) {
      const pA = [0.01, 0.02, 0.03, 0.04, 0.05, 0.08, 0.1][tier % 7]
      const pBA = [0.9, 0.92, 0.94, 0.95, 0.96, 0.98][tier % 6]
      const pBNotA = [0.01, 0.02, 0.03, 0.04, 0.05][tier % 5]
      const pB = pA * pBA + (1 - pA) * pBNotA
      const ans = (pA * pBA) / pB
      push({
        topicId: 'g12-bayes-prob',
        topicTitle: GRADE_12_TOPICS[9].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 6 · Bayes Xét nghiệm Y tế',
        title: `Bayes Y tế: Tỉ lệ bệnh ${vnNum(pA * 100, 1)}%, độ nhạy ${vnNum(pBA * 100, 1)}%, dương giả ${vnNum(pBNotA * 100, 1)}%`,
        prompt: `Tỉ lệ mắc bệnh là $${vnNum(pA * 100, 1)}\\%$. Test có độ nhạy $${vnNum(pBA * 100, 1)}\\%$ và dương tính giả $${vnNum(pBNotA * 100, 1)}\\%$. Biết kết quả **dương tính**, tính xác suất người đó **thực sự mắc bệnh** (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'bayes_tree',
          eventALabel: 'Mắc bệnh',
          eventNotALabel: 'Khỏe mạnh',
          pA: vnNum(pA, 2),
          pNotA: vnNum(1 - pA, 2),
          eventBLabel: 'Dương tính',
          pBGivenA: vnNum(pBA, 2),
          pNotBGivenA: vnNum(1 - pBA, 2),
          pBGivenNotA: vnNum(pBNotA, 2),
          pNotBGivenNotA: vnNum(1 - pBNotA, 2),
        },
        answer: vnNum(ans, 2),
        acceptedAnswers: accNum(ans, 2),
        hint: '$P(A|B) = \\frac{P(A)P(B|A)}{P(A)P(B|A) + P(\\bar{A})P(B|\\bar{A})}$.',
        solutionSteps: [
          `**Bước 1 (Tóm tắt các nhánh xác suất):** $P(A) = ${vnNum(pA, 2)}$ (mắc bệnh), $P(\\bar{A}) = ${vnNum(1 - pA, 2)}$ (khỏe); $P(B|A) = ${vnNum(pBA, 2)}$, $P(B|\\bar{A}) = ${vnNum(pBNotA, 2)}$.`,
          `**Bước 2 (Tính xác suất toàn phần dương tính $P(B)$):** $P(B) = ${vnNum(pA, 2)}\\cdot ${vnNum(pBA, 2)} + ${vnNum(1 - pA, 2)}\\cdot ${vnNum(pBNotA, 2)} = ${vnNum(pB, 5)}$.`,
          `**Bước 3 (Áp dụng công thức Bayes):** $P(A|B) = \\dfrac{P(A)P(B|A)}{P(B)} = \\dfrac{${vnNum(pA * pBA, 5)}}{${vnNum(pB, 5)}} \\approx \\mathbf{${vnNum(ans, 2)}}$.`,
        ],
        quickTrick: 'Lấy tích nhánh cần tìm chia cho TỔNG tích các nhánh cùng cho kết quả Dương tính!',
      })
    } else if (mode === 1) {
      const p1 = [0.35, 0.4, 0.45, 0.55, 0.6, 0.65, 0.7][tier % 7]
      const p2 = Number((1 - p1).toFixed(2))
      const d1 = [0.02, 0.03, 0.04, 0.05][tier % 4]
      const d2 = [0.04, 0.05, 0.06, 0.08][tier % 4]
      const pDef = p1 * d1 + p2 * d2
      const ans = (p1 * d1) / pDef
      push({
        topicId: 'g12-bayes-prob',
        topicTitle: GRADE_12_TOPICS[9].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 6 · Bayes 2 dây chuyền nhà máy',
        title: `Nhà máy (${Math.round(p1 * 100)}% vs ${Math.round(p2 * 100)}%) — Xác suất phế phẩm từ Máy I`,
        prompt: `Máy I làm $${Math.round(p1 * 100)}\\%$ sản lượng (hỏng $${Math.round(d1 * 100)}\\%$), Máy II làm $${Math.round(p2 * 100)}\\%$ (hỏng $${Math.round(d2 * 100)}\\%$). Lấy 1 sản phẩm thấy bị hỏng, tính xác suất do **Máy I** làm (làm tròn hàng phần trăm).`,
        answer: vnNum(ans, 2),
        acceptedAnswers: accNum(ans, 2),
        hint: 'Chia nhánh Máy I hỏng cho tổng xác suất hỏng.',
        solutionSteps: [
          `**Bước 1 (Tính tổng xác suất lấy trúng sản phẩm hỏng $P(H)$):** $P(H) = ${vnNum(p1, 2)}\\cdot ${vnNum(d1, 2)} + ${vnNum(p2, 2)}\\cdot ${vnNum(d2, 2)} = ${vnNum(pDef, 5)}$.`,
          `**Bước 2 (Áp dụng công thức Bayes cho Máy I):** $P(M_1|H) = \\dfrac{${vnNum(p1 * d1, 5)}}{${vnNum(pDef, 5)}} \\approx \\mathbf{${vnNum(ans, 2)}}$.`,
        ],
        quickTrick: 'Vẽ nhanh sơ đồ cây 2 tầng không bao giờ nhầm công thức!',
      })
    } else {
      // Rút bi không hoàn lại 2 lần: hộp r bi đỏ, b bi xanh -> tính P(lần 2 đỏ | lần 1 xanh) hoặc P(cả 2 đỏ)
      const r = 4 + (tier % 7)
      const b = 5 + ((tier * 2) % 7)
      const tot = r + b
      const pBothRed = (r / tot) * ((r - 1) / (tot - 1))
      push({
        topicId: 'g12-bayes-prob',
        topicTitle: GRADE_12_TOPICS[9].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 6 · Quy tắc nhân xác suất',
        title: `Rút 2 lần không hoàn lại (${r} đỏ, ${b} xanh) — P(cả 2 lần đều đỏ)`,
        prompt: `Hộp có $${r}$ bi đỏ và $${b}$ bi xanh. Lấy lần lượt 2 viên **không hoàn lại**. Tính xác suất **cả 2 viên đều màu đỏ** (làm tròn hàng phần trăm).`,
        answer: vnNum(pBothRed, 2),
        acceptedAnswers: accNum(pBothRed, 2),
        hint: '$P(A\\cap B) = P(A)\\cdot P(B|A) = \\frac{r}{r+b}\\cdot\\frac{r-1}{r+b-1}$.',
        solutionSteps: [
          `**Bước 1 (Xác suất lần 1 rút bi đỏ):** Trong hộp có $${r} + ${b} = ${tot}$ bi nên $P(\\text{lần 1 đỏ}) = \\dfrac{${r}}{${tot}}$.`,
          `**Bước 2 (Xác suất lần 2 rút bi đỏ — không hoàn lại):** Sau khi lấy 1 bi đỏ ra ngoài, hộp còn $${r - 1}$ bi đỏ trên tổng $${tot - 1}$ bi nên $P(\\text{lần 2 đỏ} | \\text{lần 1 đỏ}) = \\dfrac{${r - 1}}{${tot - 1}}$.`,
          `**Bước 3 (Nhân hai xác suất):** $P = \\dfrac{${r}}{${tot}} \\cdot \\dfrac{${r - 1}}{${tot - 1}} \\approx \\mathbf{${vnNum(pBothRed, 2)}}$.`,
        ],
        quickTrick: 'Không hoàn lại nên mẫu số lần 2 giảm đi $1$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 11: MŨ – LOGARIT & BÀI TOÁN TĂNG TRƯỞNG, PHÓNG XẠ (140 bài)
  // =========================================================================
  for (let i = 0; i < 140; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..34
    if (mode === 0) {
      const c = 1 + (tier % 8)
      const k = 2 + (tier % 4) // 2, 3, 4, 5 -> 2^k = 4, 8, 16, 32
      const count = 2 ** k
      push({
        topicId: 'g12-exp-log',
        topicTitle: GRADE_12_TOPICS[10].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · BPT Logarit đổi chiều',
        title: `Đếm nghiệm nguyên BPT $\\log_{1/2}(x - ${c}) \\ge -${k}$`,
        prompt: `Có bao nhiêu **nghiệm nguyên** của bất phương trình $\\log_{\\frac{1}{2}}(x - ${c}) \\ge -${k}$?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: 'Cơ số $1/2 < 1$ nhớ **đổi chiều** và giữ ĐKXĐ $x > c$!',
        solutionSteps: [
          `**Bước 1 (Điều kiện xác định của logarit):** Biểu thức trong $\\log$ phải dương: $x - ${c} > 0 \\iff x > ${c}$.`,
          `**Bước 2 (Giải BPT — NHỚ ĐẢO CHIỀU vì cơ số $\\frac{1}{2} < 1$):**\n$$x - ${c} \\le \\left(\\dfrac{1}{2}\\right)^{-${k}} = 2^{${k}} = ${count} \\iff x \\le ${c + count}$$`,
          `**Bước 3 (Kết hợp ĐK & đếm số nguyên):** $${c} < x \\le ${c + count} \\implies x \\in \\{${c + 1}; ${c + 2}; \\dots; ${c + count}\\}$ gồm **$${count}$ nghiệm nguyên**.`,
        ],
        quickTrick: 'Đừng quên cả 2 điều kiện: Đổi chiều dấu BPT và ĐKXĐ $x > c$!',
      })
    } else if (mode === 1) {
      const T = 5 + (tier % 9) * 5
      const factor = [4, 8, 16, 32][tier % 4]
      const nHalf = Math.round(Math.log2(factor))
      const tNeed = nHalf * T
      push({
        topicId: 'g12-exp-log',
        topicTitle: GRADE_12_TOPICS[10].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · Phóng xạ bán rã',
        title: `Chu kỳ bán rã T = ${T} ngày — bao lâu còn 1/${factor} khối lượng?`,
        prompt: `Chất phóng xạ có chu kỳ bán rã $T = ${T}$ ngày. Sau bao nhiêu ngày khối lượng còn lại đúng **$\\frac{1}{${factor}}$** ban đầu?`,
        answer: String(tNeed),
        acceptedAnswers: [String(tNeed)],
        unit: 'ngày',
        hint: `$\\frac{1}{${factor}} = \\left(\\frac{1}{2}\\right)^{${nHalf}} \\Rightarrow t = ${nHalf}T$.`,
        solutionSteps: [
          `**Bước 1 (Lập phương trình bán rã):** $m(t) = m_0\\left(\\dfrac{1}{2}\\right)^{t/T} = \\dfrac{1}{${factor}}m_0$.`,
          `**Bước 2 (Đưa cùng cơ số $\\frac{1}{2}$):** Vì $\\dfrac{1}{${factor}} = \\left(\\dfrac{1}{2}\\right)^{${nHalf}}$ nên $\\dfrac{t}{T} = ${nHalf}$.`,
          `**Bước 3 (Tính thời gian $t$):** $t = ${nHalf}\\cdot T = ${nHalf} \\times ${T} = \\mathbf{${tNeed}}$ ngày.`,
        ],
        quickTrick: 'Còn $1/2^k$ thì mất đúng $k$ chu kỳ bán rã!',
      })
    } else if (mode === 2) {
      const r = 4 + (tier % 9) // 4..12%
      const mult = tier % 2 === 0 ? 2 : 3
      const nYears = Math.ceil(Math.log(mult) / Math.log(1 + r / 100))
      push({
        topicId: 'g12-exp-log',
        topicTitle: GRADE_12_TOPICS[10].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · Lãi kép Logarit',
        title: `Lãi kép ${r}%/năm — cần ít nhất bao nhiêu năm để tiền gấp ${mult} lần?`,
        prompt: `Gửi tiết kiệm lãi kép $${r}\\%$/năm. Cần gửi **ít nhất bao nhiêu năm nguyên** để tổng tiền ít nhất **gấp $${mult}$ lần** ban đầu?`,
        answer: String(nYears),
        acceptedAnswers: [String(nYears)],
        unit: 'năm',
        hint: `$n \\ge \\log_{${vnNum(1 + r / 100, 2)}}(${mult})$, làm tròn LÊN.`,
        solutionSteps: [
          `**Bước 1 (Lập bất phương trình lãi kép):** Cần $P\\left(1 + ${vnNum(r / 100, 2)}\\right)^n \\ge ${mult}P \\iff (${vnNum(1 + r / 100, 2)})^n \\ge ${mult}$.`,
          `**Bước 2 (Lấy logarit hai vế tìm $n$):** $n \\ge \\log_{${vnNum(1 + r / 100, 2)}}(${mult}) \\approx ${vnNum(Math.log(mult) / Math.log(1 + r / 100), 2)}$.`,
          `**Bước 3 (Làm tròn LÊN lấy số năm nguyên ít nhất):** Chọn $n = \\mathbf{${nYears}}$ năm.`,
        ],
        quickTrick: 'Quy tắc 72 kiểm tra nhanh thời gian gấp đôi: $n \\approx 72 / r$!',
      })
    } else {
      // PT mũ cơ bản: 2^(ax + b) = 2^c -> ax + b = c
      const a = 1 + (tier % 4)
      const xSol = 1 + (tier % 7)
      const b = 2 + (tier % 5)
      const c = a * xSol + b
      push({
        topicId: 'g12-exp-log',
        topicTitle: GRADE_12_TOPICS[10].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · Phương trình mũ',
        title: `Giải phương trình mũ $2^{${a === 1 ? '' : a}x + ${b}} = ${2 ** c > 1024 ? `2^{${c}}` : 2 ** c}$`,
        prompt: `Tìm nghiệm $x$ của phương trình $2^{${a === 1 ? '' : a}x + ${b}} = ${c <= 10 ? 2 ** c : `2^{${c}}`}$.`,
        answer: String(xSol),
        acceptedAnswers: [String(xSol)],
        hint: `Đưa về cùng cơ số 2: $${a === 1 ? '' : a}x + ${b} = ${c}$.`,
        solutionSteps: [
          `**Bước 1 (Đưa hai vế về cùng cơ số 2):** $2^{${a === 1 ? '' : a}x + ${b}} = 2^{${c}}$.`,
          `**Bước 2 (Cho hai số mũ bằng nhau & giải $x$):** $${a === 1 ? '' : a}x + ${b} = ${c} \\iff ${a === 1 ? '' : a}x = ${c - b} \\iff x = \\mathbf{${xSol}}$.`,
        ],
        quickTrick: 'Kiểm tra nhanh bằng `SHIFT SOLVE` trên Casio!',
      })
    }
  }

  // =========================================================================
  // TOPIC 12: ĐGNL V-ACT ĐHQG-HCM · CẤP SỐ & TỔ HỢP (140 bài)
  // =========================================================================
  for (let i = 0; i < 140; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..34
    if (mode === 0) {
      const total = 40 + (tier % 9) * 10
      const mathSet = Math.round(total * 0.65)
      const engSet = Math.round(total * 0.55)
      const neither = Math.round(total * 0.1)
      const both = mathSet + engSet - (total - neither)
      push({
        topicId: 'g12-vact-seq',
        topicTitle: GRADE_12_TOPICS[11].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn ĐGNL V-ACT · Sơ đồ Venn Logic',
        title: `Logic V-ACT: Đếm số học sinh học cả 2 CLB (${total} HS)`,
        prompt: `Khóa ôn thi V-ACT có $${total}$ học sinh: $${mathSet}$ bạn học CLB Toán, $${engSet}$ bạn học CLB Anh và $${neither}$ bạn không học CLB nào. Hỏi có bao nhiêu bạn học **cả 2 CLB**?`,
        answer: String(both),
        acceptedAnswers: [String(both)],
        unit: 'học sinh',
        hint: '$|A\\cap B| = |A| + |B| - (N - \\text{không học})$. ',
        solutionSteps: [
          `**Bước 1 (Tính số bạn học ít nhất 1 CLB):** $|A \\cup B| = ${total} - ${neither} = ${total - neither}$ học sinh.`,
          `**Bước 2 (Áp dụng bao hàm – loại trừ tìm phần giao):** $|A \\cap B| = |A| + |B| - |A \\cup B| = ${mathSet} + ${engSet} - ${total - neither} = \\mathbf{${both}}$ học sinh.`,
        ],
        quickTrick: 'Công thức bao hàm–loại trừ ăn điểm nhanh ở Phần 3 V-ACT!',
      })
    } else if (mode === 1) {
      // Cấp số cộng tính S_n hoặc u_n
      const u1 = 2 + (tier % 8)
      const d = 2 + (tier % 6)
      const n = 8 + (tier % 8)
      const sn = (n * (2 * u1 + (n - 1) * d)) / 2
      push({
        topicId: 'g12-vact-seq',
        topicTitle: GRADE_12_TOPICS[11].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT & V-ACT · Cấp số cộng',
        title: `Tổng ${n} số hạng đầu cấp số cộng (u₁ = ${u1}, d = ${d})`,
        prompt: `Cho cấp số cộng $(u_n)$ có $u_1 = ${u1}$ và công sai $d = ${d}$. Tính **tổng $${n}$ số hạng đầu** $S_{${n}}$.`,
        answer: String(sn),
        acceptedAnswers: [String(sn)],
        hint: '$S_n = \\frac{n[2u_1 + (n-1)d]}{2}$.',
        solutionSteps: [
          `**Bước 1 (Viết công thức tổng $n$ số hạng đầu cấp số cộng):** $S_n = \\dfrac{n[2u_1 + (n - 1)d]}{2}$.`,
          `**Bước 2 (Thay $u_1 = ${u1},\\; d = ${d},\\; n = ${n}$):** $S_{${n}} = \\dfrac{${n}[2\\cdot ${u1} + (${n} - 1)\\cdot ${d}]}{2} = \\mathbf{${sn}}$.`,
        ],
        quickTrick: 'Kiểm tra nhanh bằng phím tổng `Σ` trên Casio!',
      })
    } else if (mode === 2) {
      // Cấp số nhân tính u_k
      const u1 = 2 + (tier % 5)
      const q = 2 + (tier % 2) // 2 or 3
      const n = 4 + (tier % 4) // 4..7
      const un = u1 * q ** (n - 1)
      push({
        topicId: 'g12-vact-seq',
        topicTitle: GRADE_12_TOPICS[11].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT & V-ACT · Cấp số nhân',
        title: `Tìm số hạng thứ ${n} của cấp số nhân (u₁ = ${u1}, q = ${q})`,
        prompt: `Cho cấp số nhân $(u_n)$ có $u_1 = ${u1}$ và công bội $q = ${q}$. Tính **$u_{${n}}$**.`,
        answer: String(un),
        acceptedAnswers: [String(un)],
        hint: '$u_n = u_1 \\cdot q^{n-1}$ (cẩn thận mũ $n - 1$, không phải $n$!).',
        solutionSteps: [
          `**Bước 1 (Viết công thức số hạng tổng quát cấp số nhân):** $u_n = u_1\\cdot q^{n - 1}$.`,
          `**Bước 2 (Thay $u_1 = ${u1},\\; q = ${q},\\; n = ${n}$):** $u_{${n}} = ${u1}\\cdot ${q}^{${n} - 1} = ${u1}\\cdot ${q}^{${n - 1}} = \\mathbf{${un}}$.`,
        ],
        quickTrick: 'Bẫy phổ biến: Nhầm mũ $q^n$ thay vì $q^{n-1}$!',
      })
    } else {
      // Tổ hợp chọn ban cán sự / tổ đội V-ACT
      const n = 7 + (tier % 6) // 7..12
      const k = 2 + (tier % 2) // 2 or 3
      const comb = k === 2 ? (n * (n - 1)) / 2 : (n * (n - 1) * (n - 2)) / 6
      push({
        topicId: 'g12-vact-seq',
        topicTitle: GRADE_12_TOPICS[11].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT & V-ACT · Tổ hợp',
        title: `Chọn nhóm ${k} học sinh từ ${n} bạn tham gia đội tuyển`,
        prompt: `Một tổ có $${n}$ học sinh. Hỏi có bao nhiêu cách chọn ra một nhóm gồm **$${k}$ học sinh** (không phân biệt chức vụ) đi thi học sinh giỏi?`,
        answer: String(comb),
        acceptedAnswers: [String(comb)],
        unit: 'cách',
        hint: `Không phân biệt thứ tự dùng tổ hợp $C_{${n}}^{${k}}$.`,
        solutionSteps: [
          `**Bước 1 (Nhận diện Tổ hợp hay Chỉnh hợp):** Chọn nhóm $${k}$ bạn **không phân biệt chức vụ/thứ tự** nên dùng tổ hợp $C_n^k$.`,
          `**Bước 2 (Tính $C_{${n}}^{${k}}$):** $C_{${n}}^{${k}} = \\dfrac{${n}!}{${k}!(${n - k})!} = \\mathbf{${comb}}$ cách.`,
        ],
        quickTrick: 'Không có chức vụ/thứ tự $\\to C_n^k$; có chức vụ (Lớp trưởng, Lớp phó) $\\to A_n^k$!',
      })
    }
  }

  return list
}

let cachedGrade12Bank: MasterProblem[] | null = null

export function getGrade12MasterBank(): MasterProblem[] {
  if (!cachedGrade12Bank) {
    cachedGrade12Bank = buildGrade12Bank()
  }
  return cachedGrade12Bank
}
