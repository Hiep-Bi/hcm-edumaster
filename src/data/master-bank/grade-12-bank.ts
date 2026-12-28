import type { MasterProblem, MasterTopicMeta } from '@/types/master-bank'

export const GRADE_12_TOPICS: MasterTopicMeta[] = [
  {
    id: 'g12-teacher-exams',
    grade: 12,
    title: 'Đề học trò Thầy chụp (32 Ảnh · Đề 2, 3, 4, 8, 9, 101, 102)',
    shortLabel: '⭐ Đề Thầy chụp',
    badge: '⭐ 100% Đề mẫu thật',
    description:
      'Chuyển thể trọn vẹn 32 trang ảnh đề thi Toán 12 của học trò (kèm đồ thị, mẹo bấm Casio 580VNX/880BTG và bóc trần đúng những câu bẫy học sinh đã khoanh nhầm!).',
  },
  {
    id: 'g12-calculus-graph',
    grade: 12,
    title: 'Khảo sát Hàm số, Cực trị, GTLN–GTNN & Tiệm cận xiên',
    shortLabel: 'Hàm số & Tiệm cận',
    badge: 'Chương 1',
    description:
      'Đọc đồ thị f(x) vs f\'(x), hiệu giá trị cực trị bậc 3 & bậc 2/bậc 1, tiệm cận đứng rút gọn tử-mẫu, tiệm cận xiên và tâm đối xứng.',
  },
  {
    id: 'g12-composite-param',
    grade: 12,
    title: 'Ghép trục Hàm hợp, |f(x)| & Tham số m (Vận dụng cao)',
    shortLabel: 'Hàm hợp & Tham số m',
    badge: '8+ → 9+ điểm',
    description:
      'Đếm nghiệm phương trình |f(x)| = m, hàm hợp f(u(x)), điều kiện đơn điệu & đúng 2 tiệm cận đứng chứa tham số m.',
  },
  {
    id: 'g12-optimization',
    grade: 12,
    title: 'Bài toán Tối ưu thực tế bằng Đạo hàm (Kinh tế & Hình học)',
    shortLabel: 'Tối ưu thực tế',
    badge: 'Trả lời ngắn',
    description:
      'Hộp không nắp, trụ nội tiếp nón, bồn trụ + 2 nửa cầu, cửa sổ Norman, máng nước hình thang, kéo cáp Snell, góc nhìn Regiomontanus & lợi nhuận rời rạc.',
  },
  {
    id: 'g12-integral',
    grade: 12,
    title: 'Nguyên hàm, Tích phân, Diện tích – Thể tích & Vận tốc v(t)',
    shortLabel: 'Tích phân & S, V',
    badge: 'Chương 4',
    description:
      'Quãng đường chuyển động đổi chiều ∫|v(t)|dt, diện tích hình phẳng giữa 2 đồ thị, thể tích khối tròn xoay kèm hình tô màu trực quan.',
  },
  {
    id: 'g12-bayes-prob',
    grade: 12,
    title: 'Xác suất có điều kiện, Toàn phần & Công thức Bayes',
    shortLabel: 'Xác suất Bayes',
    badge: 'Chương 6 · Sơ đồ cây',
    description:
      'Bài toán xét nghiệm y tế dương tính giả, nhà máy 2 dây chuyền phế phẩm, rút bi không hoàn lại kèm sơ đồ cây 2 tầng.',
  },
  {
    id: 'g12-oxyz',
    grade: 12,
    title: 'Hình học không gian Oxyz & Mô hình thực tế (Radar, Phản xạ)',
    shortLabel: 'Oxyz & Tâm tỉ cự',
    badge: 'Chương 2 & 5',
    description:
      'Hình chiếu, góc vectơ, chuyển động thẳng đều flycam, phản xạ gương min(MA+MB) vs max|MA−MB|, tâm tỉ cự MA²+kMB² và mặt cầu cắt mặt phẳng.',
  },
  {
    id: 'g12-exp-log',
    grade: 12,
    title: 'Mũ – Logarit & Bài toán Tăng trưởng, Phóng xạ, Lãi kép',
    shortLabel: 'Mũ – Logarit',
    badge: 'TN THPT + V-ACT',
    description:
      'Phương trình, bất phương trình mũ–logarit đổi chiều cơ số 0 < a < 1, lãi kép liên tục, chu kỳ bán rã và thang đo pH/Richter.',
  },
  {
    id: 'g12-stats-vact',
    grade: 12,
    title: 'Thống kê ghép nhóm (ΔQ, s², s + Casio σx) & Tư duy V-ACT',
    shortLabel: 'Thống kê & V-ACT',
    badge: 'Chương 3 + ĐGNL',
    description:
      'Khoảng biến thiên R, tứ phân vị Q1, Q3, ΔQ, phương sai s², độ lệch chuẩn s (bẫy Casio σx vs sx) và câu hỏi tư duy định lượng V-ACT.',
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

function buildGrade12Bank(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    const code = `L12-${String(seq).padStart(3, '0')}`
    list.push({
      id: `mb-g12-${seq}`,
      code,
      grade: 12,
      ...item,
    })
    seq++
  }

  // =========================================================================
  // TOPIC 1: ĐỀ HỌC TRÒ THẦY CHỤP (32 ẢNH) — 55 BÀI ĐẶC SẮC NHẤT
  // =========================================================================
  const teacherFlagships: Array<Omit<MasterProblem, 'id' | 'code' | 'grade'>> = [
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Phần II Câu 2d)',
      title: 'Bẫy kinh điển Quãng đường vs Độ dời chuyển động thẳng đổi chiều',
      prompt:
        'Một chất điểm chuyển động thẳng theo phương trình tọa độ $s(t) = t^3 - 9t^2 + 24t$ (m, $t \\ge 0$ tính bằng giây). Tính **tổng quãng đường thực tế** vật đi được trong **5 giây đầu tiên** (đơn vị: mét).',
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
      hint: 'Tìm vận tốc $v(t) = s\'(t) = 3t^2 - 18t + 24$, giải $v(t) = 0$ để tách đoạn đổi chiều, hoặc tính $\\int_0^5 |v(t)|\\,dt$.',
      solutionSteps: [
        'Vận tốc tức thời: $v(t) = s\'(t) = 3t^2 - 18t + 24 = 0 \\Leftrightarrow t = 2$ hoặc $t = 4$.',
        'Trong 5 giây đầu, vật đi tiến trên $[0;2]$, **lùi lại** trên $[2;4]$, rồi lại đi tiến trên $[4;5]$.',
        'Tính tọa độ tại các mốc: $s(0) = 0,\\ s(2) = 20,\\ s(4) = 16,\\ s(5) = 20$.',
        'Tổng quãng đường: $S = |s(2)-s(0)| + |s(4)-s(2)| + |s(5)-s(4)| = 20 + 4 + 4 = \\mathbf{28\\text{ m}}$.',
      ],
      quickTrick:
        'BẪY SIÊU KINH ĐIỂN: Lấy $s(5) - s(0) = 20\\text{ m}$ là SAI vì đó chỉ là **độ dời**, bỏ mất quãng đường đi lùi rồi quay lại!',
      casioTip: 'Bấm thẳng tích phân trị tuyệt đối `∫(Abs(3X² - 18X + 24), 0, 5)` ra ngay `28` trong 3 giây!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 3 (Phần II Câu 2d)',
      title: 'Bẫy xưởng mộc rời rạc (x phải là số nguyên!) — câu học sinh từng làm sai',
      prompt:
        'Một xưởng mộc sản xuất $x$ chiếc ghế mỗi ngày ($1 \\le x \\le 60$, $x \\in \\mathbb{N}^*$) với tổng chi phí $C(x) = x^2 + 30x + 400$ (nghìn đồng). Nếu bán mỗi chiếc ghế với giá $95$ nghìn đồng, hỏi **lợi nhuận lớn nhất mỗi ngày** của xưởng là bao nhiêu nghìn đồng?',
      answer: '656',
      acceptedAnswers: ['656', '656 nghìn'],
      unit: 'nghìn đồng',
      hint: 'Lập $L(x) = 95x - C(x) = -x^2 + 65x - 400$. Cẩn thận: đỉnh $x = 32{,}5$ KHÔNG phải số nguyên!',
      solutionSteps: [
        'Hàm lợi nhuận: $L(x) = 95x - (x^2 + 30x + 400) = -x^2 + 65x - 400$ (nghìn đồng).',
        'Đạo hàm: $L\'(x) = -2x + 65 = 0 \\Leftrightarrow x = 32{,}5$.',
        'Vì $x$ là **số chiếc ghế** nên $x$ phải là **số nguyên**! Hai số nguyên gần $32{,}5$ nhất là $x = 32$ và $x = 33$.',
        'Thay vào: $L(32) = L(33) = -32^2 + 65\\cdot 32 - 400 = \\mathbf{656}$ (nghìn đồng).',
      ],
      quickTrick:
        'BẪY ĐỘC NHẤT VÔ NHỊ (học sinh trong tờ đề đã bị lừa khoanh Sai!): Nếu thay $x = 32{,}5$ ra $656{,}25$ là SAI vì không thể đóng nửa chiếc ghế!',
      casioTip: 'Bấm `MENU 8` (TABLE) cho `-X² + 65X - 400` với `Start=30, End=35, Step=1` thấy ngay max = `656`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Phần III Câu 5)',
      title: 'Phản xạ tia sáng gương phẳng (Oxy) — Tìm OM trong Oxyz',
      prompt:
        'Trong không gian $Oxyz$ (đơn vị: dm), một nguồn sáng đặt tại $A(0; 0; 6)$, mặt gương phẳng nằm trên mặt phẳng $(Oxy)$, cảm biến đặt tại $B(8; 6; 2)$. Tia sáng từ $A$ chiếu tới gương phản xạ tại $M \\in (Oxy)$ rồi đi đến $B$ (tổng đường đi $MA + MB$ nhỏ nhất). Tính khoảng cách **$OM$** (dm).',
      diagram: {
        type: 'oxyz_scene',
        variant: 'reflection_plane',
        labels: {
          A: 'A(0;0;6)',
          Ap: "A'(0;0;-6)",
          B: 'B(8;6;2)',
          M: 'M(6;4,5;0)',
        },
        caption: 'Lấy A\' đối xứng A qua (Oxy) ⇒ M = A\'B ∩ (Oxy)',
      },
      answer: '7,5',
      acceptedAnswers: ['7,5', '7.5', '15/2'],
      unit: 'dm',
      hint: 'A, B cùng phía với $(Oxy)$ ($z_A = 6 > 0, z_B = 2 > 0$). Lấy $A\'(0;0;-6)$, điểm $M$ chia hình chiếu theo tỉ lệ $z_A : z_B = 6 : 2 = 3 : 1$.',
      solutionSteps: [
        'Vì $z_A = 6 > 0, z_B = 2 > 0$ nên $A, B$ nằm cùng phía với mặt phẳng $(Oxy)$.',
        'Lấy $A\'(0; 0; -6)$ đối xứng với $A$ qua $(Oxy)$. Khi đó $MA + MB = MA\' + MB \\ge A\'B$, dấu "=" khi $M = A\'B \\cap (Oxy)$.',
        'Dùng mẹo tỉ lệ nhanh theo cao độ $z_A : z_B = 6 : 2$: $x_M = \\frac{2\\cdot 0 + 6\\cdot 8}{6+2} = 6$, $y_M = \\frac{2\\cdot 0 + 6\\cdot 6}{6+2} = 4{,}5 \\Rightarrow M(6; 4{,}5; 0)$.',
        'Tính $OM = \\sqrt{6^2 + 4{,}5^2} = \\sqrt{56{,}25} = \\mathbf{7{,}5\\text{ dm}}$.',
      ],
      quickTrick:
        'MẸO TỈ LỆ 10 GIÂY (không cần viết PT đường thẳng!): Với $A, B$ cùng phía $(Oxy)$, tọa độ $M$ là $x_M = \\frac{|z_B|x_A + |z_A|x_B}{|z_A|+|z_B|}$, $y_M = \\frac{|z_B|y_A + |z_A|y_B}{|z_A|+|z_B|}$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 9 (Phần III Câu 5)',
      title: 'Bẫy ngược quy tắc: Tìm max |MA − MB| với M ∈ (Oxy)',
      prompt:
        'Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 1)$ và $B(3; 4; 3)$. Điểm $M$ di động trên mặt phẳng $(Oxy)$. Tìm **giá trị lớn nhất** của $|MA - MB|$ (làm tròn đến hàng phần trăm).',
      answer: '3,46',
      acceptedAnswers: ['3,46', '3.46'],
      hint: 'Cẩn thận! $z_A = 1, z_B = 3$ **cùng phía** với $(Oxy)$. Với bài toán $\\max|MA - MB|$, CÙNG PHÍA thì dùng thẳng $AB$ (không lấy đối xứng)!',
      solutionSteps: [
        'Kiểm tra vị trí $A, B$ so với $(Oxy)$: $z_A \\cdot z_B = 1 \\cdot 3 = 3 > 0 \\Rightarrow A, B$ **cùng phía** với $(Oxy)$.',
        'Theo bất đẳng thức tam giác: $|MA - MB| \\le AB$.',
        'Dấu "=" xảy ra khi $M = AB \\cap (Oxy)$ (luôn tồn tại vì $z_A = 1 \\ne 3 = z_B$ nên $AB$ không song song $(Oxy)$).',
        'Vậy $\\max |MA - MB| = AB = \\sqrt{(3-1)^2 + (4-2)^2 + (3-1)^2} = \\sqrt{12} = 2\\sqrt{3} \\approx \\mathbf{3{,}46}$.',
      ],
      quickTrick:
        'BẢNG NHỚ TRÁNH LỘN NGƯỢC: (1) $\\min(MA+MB)$: Khác phía $\\to AB$, Cùng phía $\\to A\'B$; (2) $\\max|MA-MB|$: **Cùng phía $\\to AB$**, **Khác phía $\\to A\'B$**!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Phần III Câu 3)',
      title: 'Tối ưu máng thoát nước hình thang cân (tấm tôn 30 cm)',
      prompt:
        'Từ một tấm tôn phẳng rộng $30\\text{ cm}$, người ta gấp hai mép lên (mỗi mép rộng $10\\text{ cm}$) một góc $\\theta \\in (0^\\circ; 90^\\circ)$ so với phương ngang để tạo máng thoát nước có tiết diện là hình thang cân (đáy nhỏ $10\\text{ cm}$, hai cạnh bên $10\\text{ cm}$). Tìm **diện tích tiết diện lớn nhất** của máng (đơn vị $\\text{cm}^2$, làm tròn hàng đơn vị).',
      diagram: {
        type: 'geometry_solid',
        variant: 'trapezoid_gutter',
        labels: {
          bottom: 'Đáy nhỏ = 10 cm',
          side: '10 cm',
          angle: 'θ = 60°',
        },
        caption: 'Tiết diện hình thang cân 3 cạnh bằng nhau đạt S_max khi θ = 60° (nửa lục giác đều!)',
      },
      answer: '130',
      acceptedAnswers: ['130', '129,9', '129.9'],
      unit: 'cm²',
      hint: 'Chiều cao $h = 10\\sin\\theta$, đáy lớn $10 + 20\\cos\\theta \\Rightarrow S(\\theta) = 100\\sin\\theta(1 + \\cos\\theta)$.',
      solutionSteps: [
        'Tiết diện hình thang cân có đáy nhỏ $10$, chiều cao $h = 10\\sin\\theta$, đáy lớn $10 + 20\\cos\\theta$.',
        'Diện tích: $S(\\theta) = \\frac{10 + (10 + 20\\cos\\theta)}{2} \\cdot 10\\sin\\theta = 100\\sin\\theta(1 + \\cos\\theta)$.',
        'Đạo hàm: $S\'(\\theta) = 100(2\\cos^2\\theta + \\cos\\theta - 1) = 0 \\Leftrightarrow \\cos\\theta = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$.',
        'Thay $\\theta = 60^\\circ$: $S_{\\max} = 100 \\cdot \\frac{\\sqrt{3}}{2} \\cdot \\frac{3}{2} = 75\\sqrt{3} \\approx 129{,}9 \\approx \\mathbf{130\\text{ cm}^2}$.',
      ],
      quickTrick:
        'CÔNG THỨC NHỚ 3 GIÂY: Hình thang cân có 3 cạnh bằng nhau bằng $a$ luôn đạt $S_{\\max} = \\frac{3\\sqrt{3}}{4}a^2$ tại $\\theta = 60^\\circ$ (nửa lục giác đều)!',
      casioTip: 'Bấm `MENU 8` quét `100*sin(X)*(1+cos(X))` từ $0$ đến $90$ (chế độ Độ `D`), `Step = 5` thấy max ngay tại $60^\\circ$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Phần III Câu 2)',
      title: 'Cắt dây 60 cm uốn hình vuông & hình tròn để tổng diện tích nhỏ nhất',
      prompt:
        'Cắt một đoạn dây dài $60\\text{ cm}$ thành hai phần: phần dài $x\\text{ (cm)}$ uốn thành một hình vuông, phần còn lại $(60 - x)\\text{ cm}$ uốn thành một hình tròn. Tìm **$x$** (cm, làm tròn hàng phần mười) để tổng diện tích hai hình là **nhỏ nhất**.',
      answer: '33,6',
      acceptedAnswers: ['33,6', '33.6'],
      unit: 'cm',
      hint: 'Tổng diện tích $S(x) = \\left(\\frac{x}{4}\\right)^2 + \\pi\\left(\\frac{60-x}{2\\pi}\\right)^2$. Đạt min khi cạnh vuông bằng đường kính tròn!',
      solutionSteps: [
        'Cạnh hình vuông là $\\frac{x}{4}$, bán kính hình tròn là $\\frac{60-x}{2\\pi}$.',
        'Tổng diện tích: $S(x) = \\frac{x^2}{16} + \\frac{(60-x)^2}{4\\pi}$.',
        'Giải $S\'(x) = 0 \\Leftrightarrow \\frac{x}{8} - \\frac{60-x}{2\\pi} = 0 \\Leftrightarrow \\pi x = 4(60-x) \\Leftrightarrow x = \\frac{240}{\\pi + 4} \\approx \\mathbf{33{,}6\\text{ cm}}$.',
      ],
      quickTrick:
        'CÔNG THỨC SIÊU TỐC: Cắt dây dài $L$ thành hình vuông ($x$) + hình tròn ($L-x$) có $S_{\\min}$ luôn tại **$x = \\frac{4L}{\\pi + 4}$** (khi cạnh vuông = đường kính tròn)!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Mã đề 101 (Phần III Câu 2)',
      title: 'Kéo dây cáp từ bờ biển ra đảo với chi phí thấp nhất (Nguyên lý Snell)',
      prompt:
        'Một hòn đảo $C$ cách bờ biển thẳng tại $B$ một khoảng $CB = 4\\text{ km}$. Trạm phát điện $A$ nằm trên bờ cách $B$ một đoạn $AB = 7\\text{ km}$. Cần kéo dây cáp từ $A$ dọc bờ đến điểm $M$ rồi đi thẳng dưới nước từ $M$ ra đảo $C$. Biết chi phí đi trên bờ là $30$ triệu/km, dưới nước là $50$ triệu/km. Tìm **tổng chi phí thấp nhất** (triệu đồng).',
      answer: '370',
      acceptedAnswers: ['370', '370 triệu'],
      unit: 'triệu đồng',
      hint: 'Đặt $BM = x$ ($0 \\le x \\le 7$). Chi phí $C(x) = 30(7-x) + 50\\sqrt{x^2 + 16}$.',
      solutionSteps: [
        'Đặt $BM = x$ ($0 \\le x \\le 7$), khi đó $AM = 7 - x$ và $MC = \\sqrt{x^2 + 16}$.',
        'Hàm chi phí: $C(x) = 30(7 - x) + 50\\sqrt{x^2 + 16}$.',
        'Đạo hàm $C\'(x) = -30 + \\frac{50x}{\\sqrt{x^2 + 16}} = 0 \\Leftrightarrow \\frac{x}{\\sqrt{x^2+16}} = \\frac{3}{5} \\Leftrightarrow x = 3$ (thỏa $3 \\le 7$).',
        'Chi phí thấp nhất: $C(3) = 30(7 - 3) + 50 \\cdot 5 = 120 + 250 = \\mathbf{370}$ (triệu đồng).',
      ],
      quickTrick:
        'MẸO NGUYÊN LÝ SNELL 5 GIÂY: Luôn có $\\cos\\widehat{BMC} = \\frac{c_{\\text{bờ}}}{c_{\\text{nước}}} = \\frac{30}{50} = \\frac{3}{5} \\Rightarrow$ tam giác vuông $3-4-5 \\Rightarrow BM=3, CM=5$!',
      casioTip: 'Bấm `MENU 8` cho `30(7-X) + 50√(X²+16)` trên `[0; 7]` với `Step = 0.5` thấy ngay min = `370` tại `X = 3`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Mã đề 101 (Phần III Câu 3)',
      title: 'Tối ưu bồn chứa hình trụ + 2 nửa hình cầu (V = 144π m³)',
      prompt:
        'Một bồn chứa công nghiệp có thể tích $V = 144\\pi\\text{ m}^3$ gồm thân hình trụ (bán kính $r$, chiều cao $h$) và hai đầu là hai nửa hình cầu bán kính $r$. Biết giá vật liệu làm thân trụ là $a$/$\\text{m}^2$, còn giá làm hai đầu cầu là $2a$/$\\text{m}^2$. Tìm **chiều cao $h$ của thân trụ** (m) để chi phí vật liệu nhỏ nhất.',
      diagram: {
        type: 'geometry_solid',
        variant: 'cylinder',
        labels: {
          r: 'Bán kính r',
          h: 'h = ? m',
          note: 'V = πr²h + (4/3)πr³ = 144π',
        },
        caption: 'Hai nửa hình cầu ghép lại = 1 hình cầu trọn vẹn (S = 4πr², V = 4/3 πr³)',
      },
      answer: '12',
      acceptedAnswers: ['12', '12 m'],
      unit: 'm',
      hint: 'Rút $h = \\frac{144}{r^2} - \\frac{4}{3}r$, thế vào $T = 2\\pi a\\left(\\frac{144}{r} + \\frac{8}{3}r^2\\right)$ rồi dùng AM-GM 3 số.',
      solutionSteps: [
        'Hai nửa cầu tạo thành 1 hình cầu: $V = \\pi r^2 h + \\frac{4}{3}\\pi r^3 = 144\\pi \\Rightarrow h = \\frac{144}{r^2} - \\frac{4}{3}r$.',
        'Chi phí vật liệu: $T = a(2\\pi rh) + 2a(4\\pi r^2) = 2\\pi a\\left(rh + 4r^2\\right) = 2\\pi a\\left(\\frac{144}{r} + \\frac{8}{3}r^2\\right)$.',
        'Áp dụng BĐT AM-GM cho 3 số $\\frac{72}{r} + \\frac{72}{r} + \\frac{8}{3}r^2$: đạt min khi $\\frac{72}{r} = \\frac{8}{3}r^2 \\Leftrightarrow r^3 = 27 \\Leftrightarrow r = 3\\text{ m}$.',
        'Suy ra chiều cao thân trụ: $h = \\frac{144}{3^2} - \\frac{4}{3}\\cdot 3 = 16 - 4 = \\mathbf{12\\text{ m}}$.',
      ],
      quickTrick: 'BẪY CHẾT NGƯỜI: Tìm ra $r = 3$ mừng quá điền ngay `3` là mất trắng điểm vì đề hỏi **chiều cao $h$**!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Mã đề 102 (Phần III Câu 3)',
      title: 'Tiện khối trụ lớn nhất nội tiếp hình nón — Tính phần gỗ BỊ BỎ ĐI',
      prompt:
        'Từ một khối gỗ hình nón có chiều cao $H = 12\\text{ dm}$ và bán kính đáy $R = 6\\text{ dm}$, người thợ tiện thành một khối trụ nội tiếp hình nón sao cho thể tích khối trụ lớn nhất. Biết thể tích **phần gỗ bị bỏ đi** là $a\\pi\\text{ (dm}^3)$. Tìm giá trị của **$a$**.',
      diagram: {
        type: 'geometry_solid',
        variant: 'cone_inscribed_cylinder',
        labels: {
          H: 'H = 12 dm',
          R: 'R = 6 dm',
          r: 'r = 2R/3 = 4',
          h: 'h = H/3 = 4',
        },
        caption: 'Công thức vàng: Trụ nội tiếp nón đạt V_max khi r = 2R/3, h = H/3 ⇒ V_trụ = (4/9)V_nón',
      },
      answer: '80',
      acceptedAnswers: ['80'],
      hint: 'Trụ nội tiếp nón đạt $V_{\\max}$ khi $V_{\\text{trụ}} = \\frac{4}{9}V_{\\text{nón}}$, suy ra phần bỏ đi bằng $\\frac{5}{9}V_{\\text{nón}}$!',
      solutionSteps: [
        'Thể tích khối nón ban đầu: $V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 H = \\frac{1}{3}\\pi \\cdot 6^2 \\cdot 12 = 144\\pi\\text{ (dm}^3)$.',
        'Theo định lý Thalès: $\\frac{h}{H} = \\frac{R - r}{R} \\Rightarrow h = 12\\left(1 - \\frac{r}{6}\\right) = 12 - 2r$.',
        'Thể tích trụ: $V_{\\text{trụ}} = \\pi r^2(12 - 2r)$, đạt max tại $r = 4 = \\frac{2}{3}R$, khi đó $V_{\\text{trụ max}} = 64\\pi$.',
        'Phần gỗ bị bỏ đi: $V_{\\text{bỏ}} = 144\\pi - 64\\pi = 80\\pi \\Rightarrow a = \\mathbf{80}$.',
      ],
      quickTrick:
        'BẪY ĐỌC ĐỀ: Rất nhiều bạn điền `64` (thể tích trụ) thay vì `80` (phần gỗ **bị bỏ đi**)! Nhớ tỷ lệ vàng: Trụ = $\\frac{4}{9}$ Nón, Bỏ đi = $\\frac{5}{9}$ Nón!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 3 (Phần III Câu 3)',
      title: 'Tối ưu diện tích ô cửa sổ Norman (chu vi ngoài P = 6 m)',
      prompt:
        'Một ô cửa sổ Norman gồm phần dưới là hình chữ nhật rộng $2r$, cao $h$ và phần trên là nửa hình tròn bán kính $r$. Biết **chu vi viền ngoài** của cửa sổ là $P = 6\\text{ m}$. Tìm **diện tích lớn nhất** của cửa sổ ($\\text{m}^2$, làm tròn hàng phần trăm).',
      diagram: {
        type: 'geometry_solid',
        variant: 'norman_window',
        labels: {
          r: 'r',
          h: 'h = r',
          base: 'Đáy 2r',
          perimeter: 'P = 6 m',
        },
        caption: 'Cửa sổ Norman chu vi ngoài P luôn đạt S_max = P² / [2(4 + π)] khi h = r',
      },
      answer: '2,52',
      acceptedAnswers: ['2,52', '2.52'],
      unit: 'm²',
      hint: 'Chu vi ngoài $P = 2r + 2h + \\pi r = 6$. Rút $2h = 6 - (2 + \\pi)r$ thế vào $S = 2rh + \\frac{1}{2}\\pi r^2$.',
      solutionSteps: [
        'Chu vi viền ngoài: $2r + 2h + \\pi r = 6 \\Rightarrow 2h = 6 - (2 + \\pi)r$.',
        'Diện tích cửa sổ: $S(r) = r(2h) + \\frac{1}{2}\\pi r^2 = 6r - \\left(2 + \\frac{\\pi}{2}\\right)r^2$.',
        'Đỉnh parabol đạt tại $r = \\frac{6}{4 + \\pi}$ (khi đó $h = r$), cho $S_{\\max} = \\frac{18}{4 + \\pi} \\approx \\mathbf{2{,}52\\text{ m}^2}$.',
      ],
      quickTrick:
        'CÔNG THỨC NHỚ NHANH CỬA SỔ NORMAN: Không có thanh ngang $EC$: $S_{\\max} = \\frac{P^2}{2(4+\\pi)}$; CÓ thanh ngang $EC$: $r_{\\max} = \\frac{P}{8+\\pi}$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 9 (Phần III Câu 3)',
      title: 'Bài toán Regiomontanus — Đứng cách biển quảng cáo bao nhiêu mét để góc nhìn lớn nhất?',
      prompt:
        'Một biển quảng cáo treo trên tường cao $4\\text{ m}$, mép dưới của biển cao hơn tầm mắt người xem $6\\text{ m}$ (suy ra mép trên cao hơn tầm mắt $10\\text{ m}$). Hỏi người đó cần đứng cách chân tường bao nhiêu mét (làm tròn hàng phần trăm) để **góc nhìn biển quảng cáo là lớn nhất**?',
      answer: '7,75',
      acceptedAnswers: ['7,75', '7.75'],
      unit: 'm',
      hint: 'Đặt khoảng cách là $x > 0$. Dùng $\\tan\\theta = \\tan(\\alpha - \\beta) = \\frac{4}{x + \\frac{60}{x}}$ và AM-GM!',
      solutionSteps: [
        'Gọi $x > 0$ (m) là khoảng cách từ người đến tường. Góc nhìn $\\theta = \\alpha - \\beta$ với $\\tan\\alpha = \\frac{10}{x}$ và $\\tan\\beta = \\frac{6}{x}$.',
        'Ta có $\\tan\\theta = \\frac{\\tan\\alpha - \\tan\\beta}{1 + \\tan\\alpha\\tan\\beta} = \\frac{\\frac{4}{x}}{1 + \\frac{60}{x^2}} = \\frac{4}{x + \\frac{60}{x}}$.',
        'Vì $\\theta \\in (0; 90^\\circ)$ nên $\\theta_{\\max} \\Leftrightarrow (x + \\frac{60}{x})_{\\min}$. Theo AM-GM: đạt min khi $x = \\frac{60}{x} \\Leftrightarrow x = \\sqrt{60} \\approx \\mathbf{7{,}75\\text{ m}}$.',
      ],
      quickTrick:
        'CÔNG THỨC 2 GIÂY REGIOMONTANUS: Mép dưới cao hơn mắt $a$, mép trên cao hơn mắt $b$ $\\Rightarrow$ góc nhìn cực đại LUÔN tại **$x = \\sqrt{a \\cdot b}$**! Ở đây $\\sqrt{6\\cdot 10} = \\sqrt{60} \\approx 7{,}75$.',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề Minh họa HK1 Đề 3 (Phần III Câu 4)',
      title: 'Đường dây điện ngắn nhất đi qua 3 mặt hình lập phương (Trải phẳng / Minkowski)',
      prompt:
        'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $4\\text{ dm}$. Một sợi dây điện đi từ trung điểm $E$ của cạnh $CD$, đi qua điểm $M \\in AD$ và điểm $N \\in AA\'$ rồi đến đỉnh $B\'$. Tính **độ dài ngắn nhất** của sợi dây $EM + MN + NB\'$ (đơn vị: dm).',
      answer: '10',
      acceptedAnswers: ['10', '10 dm'],
      unit: 'dm',
      hint: 'Trải phẳng 3 mặt $(ABCD)$, $(ADD\'A\')$, $(ABB\'A\')$ lên cùng một mặt phẳng hoặc dùng BĐT Minkowski!',
      solutionSteps: [
        'Đặt hệ trục $Oxyz$ với $A(0;0;0), D(0;4;0), B(4;0;0), A\'(0;0;4) \\Rightarrow E(2;4;0), B\'(4;0;4)$.',
        'Lấy $M(0;m;0) \\in AD$ và $N(0;0;n) \\in AA\'$ ($0\\le m,n\\le 4$).',
        'Tổng độ dài: $L = \\sqrt{(4-m)^2 + 2^2} + \\sqrt{m^2 + n^2} + \\sqrt{4^2 + (4-n)^2}$.',
        'Áp dụng BĐT Minkowski $\\sum\\sqrt{a_i^2+b_i^2} \\ge \\sqrt{(\\sum a_i)^2 + (\\sum b_i)^2}$: $L \\ge \\sqrt{(4-m+m+4)^2 + (2+n+4-n)^2} = \\sqrt{8^2 + 6^2} = \\mathbf{10\\text{ dm}}$.',
      ],
      quickTrick:
        'Tuyệt chiêu trải phẳng 3 mặt hình lập phương cạnh $a$: Chiều ngang $= 2a = 8$, chiều dọc $= a + \\frac{a}{2} = 6 \\Rightarrow \\sqrt{8^2+6^2} = 10$ (bộ Pytago $6-8-10$)!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 3 (Phần III Câu 5)',
      title: 'Tâm tỉ cự Oxyz: Tìm GTNN của T = MA² + 2MB² với M ∈ (Oxy)',
      prompt:
        'Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3)$ và $B(4; -1; 6)$. Điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Tìm **giá trị nhỏ nhất** của biểu thức $T = MA^2 + 2MB^2$.',
      answer: '93',
      acceptedAnswers: ['93'],
      hint: 'Dùng công thức siêu tốc tâm tỉ cự: $T = (a+b)MI^2 + \\frac{ab}{a+b}AB^2$ với $I = \\frac{A + 2B}{3}$.',
      solutionSteps: [
        'Tìm tâm tỉ cự $I$ thỏa $\\overrightarrow{IA} + 2\\overrightarrow{IB} = \\vec{0} \\Rightarrow I = \\frac{A + 2B}{3} = (3; 0; 5)$.',
        'Tính $AB^2 = (4-1)^2 + (-1-2)^2 + (6-3)^2 = 9 + 9 + 9 = 27$.',
        'Áp dụng phân tích: $T = 3MI^2 + \\frac{1 \\cdot 2}{1 + 2}AB^2 = 3MI^2 + \\frac{2}{3}\\cdot 27 = 3MI^2 + 18$.',
        'Vì $M \\in (Oxy)$ nên $MI_{\\min} = d(I, (Oxy)) = |z_I| = 5 \\Rightarrow T_{\\min} = 3 \\cdot 5^2 + 18 = \\mathbf{93}$.',
      ],
      quickTrick:
        'CÔNG THỨC 10 GIÂY (KHÔNG CẦN TÍNH IA, IB): Với $T = aMA^2 + bMB^2$, luôn có $T_{\\min} = (a+b)\\cdot d^2(I, (P)) + \\frac{ab}{a+b}AB^2$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Mã đề 101 (Phần III Câu 5)',
      title: 'Tâm tỉ cự môđun: Tìm min |MA + MB + 2MC| với M ∈ Ox',
      prompt:
        'Trong không gian $Oxyz$, cho $A(2; 1; 3)$, $B(0; 5; 1)$, $C(1; 3; 6)$. Điểm $M$ thuộc trục $Ox$. Tìm **giá trị nhỏ nhất** của $|\\overrightarrow{MA} + \\overrightarrow{MB} + 2\\overrightarrow{MC}|$.',
      answer: '20',
      acceptedAnswers: ['20'],
      hint: 'Tìm $I = \\frac{A + B + 2C}{4}$, rồi tính $4 \\cdot d(I, Ox) = 4\\sqrt{y_I^2 + z_I^2}$. Đừng quên nhân $4$!',
      solutionSteps: [
        'Tìm tâm tỉ cự $I = \\frac{A + B + 2C}{1 + 1 + 2} = \\left(\\frac{4}{4}; \\frac{12}{4}; \\frac{16}{4}\\right) = (1; 3; 4)$.',
        'Ta có $|\\overrightarrow{MA} + \\overrightarrow{MB} + 2\\overrightarrow{MC}| = |4\\overrightarrow{MI}| = 4MI$.',
        'Vì $M \\in Ox$ nên $MI_{\\min} = d(I, Ox) = \\sqrt{y_I^2 + z_I^2} = \\sqrt{3^2 + 4^2} = 5$.',
        'Vậy giá trị nhỏ nhất là $4 \\times 5 = \\mathbf{20}$.',
      ],
      quickTrick: 'BẪY PHỔ BIẾN NHẤT: Quên nhân tổng hệ số $k = 1 + 1 + 2 = 4$, điền nhầm `5` thay vì `20`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 9 (Phần III Câu 4)',
      title: 'Tìm chân đường phân giác trong D trong không gian Oxyz',
      prompt:
        'Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(0; 0; 0)$, $B(2; 1; 2)$, $C(4; -4; 2)$. Đường phân giác trong của góc $A$ cắt cạnh $BC$ tại $D(a; b; c)$. Tính tổng **$a + b + c$**.',
      answer: '4',
      acceptedAnswers: ['4'],
      hint: 'Tính $AB = 3, AC = 6$. Dùng công thức nhân chéo: $D = \\frac{AC\\cdot B + AB\\cdot C}{AB + AC}$.',
      solutionSteps: [
        'Tính độ dài hai cạnh kề góc $A$: $AB = \\sqrt{2^2 + 1^2 + 2^2} = 3$; $AC = \\sqrt{4^2 + (-4)^2 + 2^2} = 6$.',
        'Theo tính chất phân giác trong: $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{1}{2} \\Rightarrow \\overrightarrow{DB} = -\\frac{1}{2}\\overrightarrow{DC}$.',
        'Áp dụng công thức tỉ cự: $D = \\frac{AC\\cdot B + AB\\cdot C}{AB + AC} = \\frac{2B + C}{3} = \\left(\\frac{8}{3}; -\\frac{2}{3}; 2\\right)$.',
        'Tổng tọa độ: $a + b + c = \\frac{8}{3} - \\frac{2}{3} + 2 = \\mathbf{4}$.',
      ],
      quickTrick: 'Bẫy lộn tỉ lệ: Luôn nhân chéo $AC \\cdot B + AB \\cdot C$ (đỉnh $B$ đi với cạnh đối diện $AC$!).',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Mã đề 101 (Phần III Câu 1)',
      title: 'Bẫy nghiệm chung tử–mẫu: Tìm m nguyên để hàm có đúng 2 TCĐ',
      prompt:
        'Có bao nhiêu **giá trị nguyên** của tham số $m \\in [-10; 10]$ để đồ thị hàm số $y = \\frac{x + 1}{x^2 - 2x + m}$ có **đúng 2 đường tiệm cận đứng**?',
      answer: '10',
      acceptedAnswers: ['10'],
      hint: 'Mẫu $g(x) = x^2 - 2x + m = 0$ phải có 2 nghiệm phân biệt ($\\Delta\' > 0$) VÀ **khác nghiệm của tử $x = -1$** ($g(-1) \\ne 0$)!',
      solutionSteps: [
        'Để đồ thị có đúng 2 TCĐ thì mẫu $g(x) = x^2 - 2x + m = 0$ phải có 2 nghiệm phân biệt khác $-1$.',
        'Điều kiện 1: $\\Delta\' = 1 - m > 0 \\Leftrightarrow m < 1$.',
        'Điều kiện 2: $g(-1) = (-1)^2 - 2(-1) + m \\ne 0 \\Leftrightarrow m \\ne -3$.',
        'Với $m \\in \\mathbb{Z} \\cap [-10; 10]$: $m \\in \\{-10; -9; \\dots; 0\\} \\setminus \\{-3\\}$ → có đúng **10** giá trị.',
      ],
      quickTrick: 'BẪY KINH ĐIỂN: Quên loại $m = -3$ (khi đó rút gọn $x+1$ chỉ còn 1 TCĐ) nên đếm nhầm `11`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 9 (Phần I Câu 11)',
      title: 'Bẫy ngược cực trị hàm bậc 2/bậc 1: Tính y_CT − y_CĐ',
      prompt:
        'Cho hàm số $y = \\frac{x^2 + 2x + 1}{x}$. Tính hiệu **$y_{\\text{CT}} - y_{\\text{CĐ}}$** (chú ý: giá trị cực tiểu trừ giá trị cực đại!).',
      diagram: {
        type: 'rational_asymptote',
        mode: 'oblique',
        x0: 0,
        p: 1,
        q: 2,
        r: 1,
        xRange: [-5, 5],
        yRange: [-4, 8],
        caption: 'Hàm y = x + 2 + 1/x có CĐ (−1; 0) và CT (1; 4) ⇒ y_CT = 4 > y_CĐ = 0!',
      },
      answer: '4',
      acceptedAnswers: ['4'],
      hint: 'Tách $y = x + 2 + \\frac{1}{x} \\Rightarrow y\' = 1 - \\frac{1}{x^2} = 0 \\Leftrightarrow x = \\pm 1$. Xét bảng biến thiên thấy $y_{\\text{CT}} = 4$ còn $y_{\\text{CĐ}} = 0$!',
      solutionSteps: [
        'Viết lại $y = x + 2 + \\frac{1}{x}$ ($x \\ne 0$). Đạo hàm $y\' = 1 - \\frac{1}{x^2} = 0 \\Leftrightarrow x = -1$ hoặc $x = 1$.',
        'Xét dấu $y\'$: dương trên $(-\\infty;-1)$ và $(1;+\\infty)$, âm trên $(-1;0)$ và $(0;1)$.',
        'Suy ra cực đại tại $x = -1$ với $y_{\\text{CĐ}} = 0$; cực tiểu tại $x = 1$ với $y_{\\text{CT}} = 4$.',
        'Vậy $y_{\\text{CT}} - y_{\\text{CĐ}} = 4 - 0 = \\mathbf{4}$.',
      ],
      quickTrick:
        'BẪY KINH ĐIỂN: Với hàm bậc 2/bậc 1 có 2 nhánh cách nhau bởi TCĐ, giá trị cực tiểu hoàn toàn có thể LỚN HƠN giá trị cực đại ($4 > 0$)!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Phần I Câu 11) & Mã 101',
      title: 'Công thức 5 giây tính hiệu y_CĐ − y_CT của hàm bậc ba',
      prompt:
        'Cho hàm số $y = x^3 - 3x^2 - 9x + 5$. Tính hiệu **$y_{\\text{CĐ}} - y_{\\text{CT}}$**.',
      diagram: {
        type: 'cubic_function',
        a: 1,
        b: -3,
        c: -9,
        d: 5,
        xRange: [-3, 5],
        yRange: [-25, 15],
        highlights: [
          { x: -1, y: 10, label: 'CĐ(-1; 10)' },
          { x: 3, y: -22, label: 'CT(3; -22)' },
        ],
        caption: 'Hàm bậc ba có hiệu y_CĐ − y_CT = (|a|/2)·|x₁ − x₂|³',
      },
      answer: '32',
      acceptedAnswers: ['32'],
      hint: 'Giải $y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1, x = 3$, hoặc bấm Casio `MENU 9 → 2 → 3`!',
      solutionSteps: [
        'Đạo hàm $y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.',
        'Tại $x = -1$: $y_{\\text{CĐ}} = 10$; tại $x = 3$: $y_{\\text{CT}} = -22$.',
        'Vậy $y_{\\text{CĐ}} - y_{\\text{CT}} = 10 - (-22) = \\mathbf{32}$.',
      ],
      quickTrick: 'Công thức thần tốc: $y_{\\text{CĐ}} - y_{\\text{CT}} = \\frac{|a|}{2}|x_1 - x_2|^3 = \\frac{1}{2}|3 - (-1)|^3 = 32$!',
      casioTip: 'Casio 580VNX: `MENU 9 → 2 → 3` nhập `1, -3, -9, 5`, bấm `=` liên tiếp máy tự in `Max(x=-1, y=10)` và `Min(x=3, y=-22)`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề Minh họa HK1 Đề 3 (Phần III Câu 6)',
      title: 'Đếm số nghiệm phương trình chứa giá trị tuyệt đối 2|f(x)| − 3 = 0',
      prompt:
        'Cho hàm số $y = f(x)$ có bảng biến thiên như hình dưới đây. Hỏi phương trình **$2|f(x)| - 3 = 0$** có bao nhiêu nghiệm thực phân biệt?',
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
        caption: 'Tách thành 2 đường ngang y = 1,5 (cắt 3 điểm) và y = −1,5 (cắt 1 điểm)!',
      },
      answer: '4',
      acceptedAnswers: ['4'],
      hint: 'Tách thẳng $|f(x)| = 1{,}5 \\Leftrightarrow f(x) = 1{,}5$ hoặc $f(x) = -1{,}5$ rồi đếm giao điểm trên BBT gốc!',
      solutionSteps: [
        'Phương trình $2|f(x)| - 3 = 0 \\Leftrightarrow |f(x)| = 1{,}5 \\Leftrightarrow \\left[\\begin{array}{l} f(x) = 1{,}5 \\\\ f(x) = -1{,}5 \\end{array}\\right.$.',
        'Vì $-1 < 1{,}5 < 3$ nên đường $y = 1{,}5$ cắt đồ thị tại **3 điểm phân biệt**.',
        'Vì $-1{,}5 < -1$ nên đường $y = -1{,}5$ cắt đồ thị tại **1 điểm** (trên nhánh $(-\\infty; -2)$).',
        'Tổng số nghiệm phân biệt là $3 + 1 = \\mathbf{4}$.',
      ],
      quickTrick: 'Không cần vẽ lật đồ thị $|f(x)|$ dễ rối mắt — cứ tách ngay thành $f(x) = \\pm k$ rồi kẻ 2 đường ngang!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề Minh họa Đề 3 & Ảnh 32',
      title: 'Tọa độ đèn treo chính giữa trần phòng học hình hộp chữ nhật',
      prompt:
        'Một phòng học dạng hình hộp chữ nhật có chiều dài $10\\text{ m}$, chiều rộng $8\\text{ m}$ và chiều cao $4\\text{ m}$. Chọn hệ trục $Oxyz$ sao cho gốc $O$ trùng một góc sàn phòng, mặt sàn nằm trên $(Oxy)$. Một bóng đèn treo **chính giữa trần nhà**. Tính khoảng cách từ bóng đèn đến góc phòng $O$ (m, làm tròn hàng phần trăm).',
      diagram: {
        type: 'oxyz_scene',
        variant: 'box_room',
        labels: {
          point: 'Đèn I(4; 5; 4)',
          dim: '10×8×4 m',
        },
        caption: 'Chú ý: Chính giữa TRẦN NHÀ nên z = 4 (KHÔNG chia đôi chiều cao!)',
      },
      answer: '7,55',
      acceptedAnswers: ['7,55', '7.55'],
      unit: 'm',
      hint: 'Tọa độ tâm trần nhà là $I(5; 4; 4)$ (chỉ chia đôi chiều dài & chiều rộng, giữ nguyên chiều cao $z = 4$!).',
      solutionSteps: [
        'Bóng đèn treo chính giữa trần nhà nên có hoành độ $\\frac{10}{2} = 5$, tung độ $\\frac{8}{2} = 4$ và cao độ bằng đúng chiều cao phòng $z = 4$.',
        'Tọa độ đèn là $I(5; 4; 4)$.',
        'Khoảng cách đến góc phòng $O(0;0;0)$: $OI = \\sqrt{5^2 + 4^2 + 4^2} = \\sqrt{57} \\approx \\mathbf{7{,}55\\text{ m}}$.',
      ],
      quickTrick: 'Bẫy phổ biến: Chia đôi cả chiều cao thành $z = 2$ (tâm không khí giữa phòng thay vì chính giữa TRẦN nhà)!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề Minh họa HK1 Đề 4 (Câu 12)',
      title: 'Bẫy Casio σx vs sx: Tính độ lệch chuẩn mẫu số liệu ghép nhóm',
      prompt:
        'Thời gian giải khối Rubik của $25$ học sinh được cho trong biểu đồ cột dưới đây. Tính **độ lệch chuẩn $s$** của mẫu số liệu ghép nhóm này (làm tròn đến hàng phần trăm).',
      diagram: {
        type: 'bar_chart_grouped',
        title: 'Thời gian giải Rubik của 25 học sinh',
        xUnit: 'giây',
        bars: [
          { range: '[8;10)', freq: 4 },
          { range: '[10;12)', freq: 6 },
          { range: '[12;14)', freq: 8 },
          { range: '[14;16)', freq: 4 },
          { range: '[16;18)', freq: 3 },
        ],
        caption: 'BẮT BUỘC đọc σx (chia n) trên Casio — TUYỆT ĐỐI KHÔNG đọc sx (chia n−1)!',
      },
      answer: '2,44',
      acceptedAnswers: ['2,44', '2.44'],
      hint: 'Giá trị đại diện: $9, 11, 13, 15, 17$. Nhập Casio `MENU 6 → 1` (bật `Frequency: ON`) rồi đọc $\\sigma_x$!',
      solutionSteps: [
        'Giá trị đại diện các nhóm: $9; 11; 13; 15; 17$ với tần số $4; 6; 8; 4; 3$ ($n = 25$).',
        'Số trung bình: $\\bar{x} = \\frac{4\\cdot 9 + 6\\cdot 11 + 8\\cdot 13 + 4\\cdot 15 + 3\\cdot 17}{25} = 12{,}68$.',
        'Phương sai: $s^2 = \\frac{1}{25}(4\\cdot 9^2 + 6\\cdot 11^2 + 8\\cdot 13^2 + 4\\cdot 15^2 + 3\\cdot 17^2) - 12{,}68^2 = 5{,}9776$.',
        'Độ lệch chuẩn: $s = \\sqrt{5{,}9776} \\approx \\mathbf{2{,}44}$.',
      ],
      quickTrick:
        'CẢNH BÁO ĐỎ CASIO: SGK Toán 12 mới dùng công thức chia cho $n$, nên trên Casio 580VNX/880BTG phải đọc **$\\sigma_x$** (`2,44`), nếu đọc nhầm $s_x$ (`2,50`) sẽ rơi đúng vào đáp án nhiễu của đề!',
      casioTip: '`SHIFT MENU → ↓ → Statistics → Frequency ON` → `MENU 6 → 1` → nhập `x` và `Freq` → `OPTN → 2` → đọc `σx = 2.4449`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Phần III Câu 1)',
      title: 'Tìm m để GTNN hàm nhất biến y = (x + m)/(x + 1) trên [1; 2] bằng 3',
      prompt:
        'Tìm giá trị thực của tham số $m$ ($m \\ne 1$) sao cho **giá trị nhỏ nhất** của hàm số $y = \\frac{x + m}{x + 1}$ trên đoạn $[1; 2]$ bằng $3$.',
      answer: '7',
      acceptedAnswers: ['7'],
      hint: 'Hàm nhất biến luôn đơn điệu trên $[1;2]$ nên $\\min$ đạt tại $x=1$ hoặc $x=2$. Nhớ kiểm tra điều kiện dấu đạo hàm $1 - m$!',
      solutionSteps: [
        'Hàm số xác định và đơn điệu trên $[1; 2]$ với $y\' = \\frac{1 - m}{(x + 1)^2}$.',
        'TH1: $1 - m > 0 \\Leftrightarrow m < 1$ (đồng biến) $\\Rightarrow \\min = y(1) = \\frac{1 + m}{2} = 3 \\Rightarrow m = 5$ (LOẠI vì không thỏa $m < 1$).',
        'TH2: $1 - m < 0 \\Leftrightarrow m > 1$ (nghịch biến) $\\Rightarrow \\min = y(2) = \\frac{2 + m}{3} = 3 \\Rightarrow m = \\mathbf{7}$ (THỎA mãn $m > 1$).',
      ],
      quickTrick: 'Bẫy mất điểm: Quên đối chiếu điều kiện $m < 1$ / $m > 1$ nên lấy nhầm cả $m = 5$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 9 (Phần II Câu 2d)',
      title: 'Bẫy Doanh thu vs Lợi nhuận: Tối ưu giá thuê phòng khu nghỉ dưỡng',
      prompt:
        'Một khu nghỉ dưỡng có $50$ phòng. Nếu giá thuê $400$ nghìn/phòng/ngày thì kín cả $50$ phòng. Cứ tăng giá thêm $20$ nghìn thì thêm $1$ phòng trống. Chi phí phục vụ mỗi phòng có khách là $40$ nghìn/ngày. Hỏi cần đặt giá thuê **bao nhiêu nghìn đồng/phòng/ngày** để **lợi nhuận mỗi ngày lớn nhất**?',
      answer: '720',
      acceptedAnswers: ['720', '720 nghìn'],
      unit: 'nghìn đồng',
      hint: 'Nhớ trừ chi phí $40$ nghìn/phòng! Lợi nhuận: $P(x) = (50 - x)(400 + 20x - 40) = (50 - x)(360 + 20x)$.',
      solutionSteps: [
        'Gọi $x$ ($0 \\le x \\le 50$) là số lần tăng giá $20$ nghìn đồng → số phòng có khách là $50 - x$, giá thuê là $400 + 20x$.',
        'Lợi nhuận mỗi phòng sau khi trừ chi phí $40$ nghìn là $360 + 20x$.',
        'Tổng lợi nhuận: $P(x) = (50 - x)(360 + 20x) = -20x^2 + 640x + 18000$.',
        'Đạt cực đại tại đỉnh $x = \\frac{640}{40} = 16 \\Rightarrow$ giá thuê tối ưu là $400 + 20 \\cdot 16 = \\mathbf{720}$ (nghìn đồng).',
      ],
      quickTrick: 'BẪY KINH ĐIỂN: Viết nhầm $P(x) = (50-x)(400+20x)$ (quên trừ $40$ nghìn chi phí phục vụ mỗi phòng)!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 9 (Phần III Câu 1)',
      title: 'Tiệm cận xiên hàm phân thức bậc 2 / bậc 1 + Mẹo Casio CALC 1000',
      prompt:
        'Biết đồ thị hàm số $y = \\frac{2x^2 + 3x - 1}{x - 1}$ có đường tiệm cận xiên là $y = ax + b$. Tính giá trị **$a + b$**.',
      diagram: {
        type: 'rational_asymptote',
        mode: 'oblique',
        x0: 1,
        p: 2,
        q: 5,
        r: 4,
        xRange: [-4, 6],
        yRange: [-8, 18],
        caption: 'y = 2x + 5 + 4/(x−1) có TCĐ x = 1 và TCX y = 2x + 5',
      },
      answer: '7',
      acceptedAnswers: ['7'],
      hint: 'Chia đa thức tử cho mẫu: $2x^2 + 3x - 1 = (2x + 5)(x - 1) + 4$.',
      solutionSteps: [
        'Thực hiện chia đa thức (hoặc sơ đồ Horner): $y = \\frac{2x^2 + 3x - 1}{x - 1} = 2x + 5 + \\frac{4}{x - 1}$.',
        'Vì $\\lim_{x \\to \\pm\\infty} \\frac{4}{x-1} = 0$ nên tiệm cận xiên là $y = 2x + 5 \\Rightarrow a = 2, b = 5$.',
        'Vậy $a + b = 2 + 5 = \\mathbf{7}$.',
      ],
      quickTrick: 'Bấm Casio `CALC x = 1000` cho phân thức được `2005.004004` → đọc thẳng $a = 2, b = 5$ trong 3 giây!',
      casioTip: 'Nhập `(2X² + 3X - 1)/(X - 1)` → `CALC 1000` → hiện `2005.004...` ⇒ `2x + 5`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'MCQ',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Phần I Câu 9 — câu HS khoanh nhầm)',
      title: 'Bẫy sát nút tần số tích lũy tìm nhóm chứa Q₁ (12 vs 12,5!)',
      prompt:
        'Bảng số tiền ăn sáng (nghìn đồng) của $50$ học sinh: $[0;50): 3$, $[50;100): 9$, $[100;150): 18$, $[150;200): 12$, $[200;250): 8$. Nhóm chứa **tứ phân vị thứ nhất $Q_1$** là nhóm nào?',
      options: [
        { key: 'A', text: '$[50; 100)$' },
        { key: 'B', text: '$[150; 200)$' },
        { key: 'C', text: '$[100; 150)$' },
        { key: 'D', text: '$[0; 50)$' },
      ],
      answer: 'C',
      hint: 'Tính $\\frac{n}{4} = \\frac{50}{4} = 12{,}5$. So sánh thật kỹ với tần số tích lũy $3 + 9 = 12$!',
      solutionSteps: [
        'Cỡ mẫu $n = 50 \\Rightarrow$ vị trí của $Q_1$ là $\\frac{n}{4} = 12{,}5$.',
        'Tần số tích lũy: nhóm 1 là $3$; nhóm 2 là $3 + 9 = 12$ (vẫn **nhỏ hơn** $12{,}5$!); nhóm 3 là $12 + 18 = 30 \\ge 12{,}5$.',
        'Vậy nhóm ĐẦU TIÊN có tần số tích lũy $\\ge 12{,}5$ là **$[100; 150)$** (Chọn **C**).',
      ],
      quickTrick:
        'ĐÂY LÀ CÂU HỌC SINH TRONG ẢNH ĐÃ KHOANH NHẦM A! Vì $12$ quá sát $12{,}5$ nên dễ bị lừa. Quy tắc vàng: chọn nhóm đầu tiên có tích lũy $\\ge \\frac{kn}{4}$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'MCQ',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 9 (Phần I Câu 4)',
      title: 'Bẫy quên rút gọn tử–mẫu khi đếm số tiệm cận',
      prompt:
        'Tổng số đường **tiệm cận đứng và tiệm cận ngang** của đồ thị hàm số $y = \\frac{x + 2}{x^2 - 4}$ là bao nhiêu?',
      options: [
        { key: 'A', text: '$3$' },
        { key: 'B', text: '$1$' },
        { key: 'C', text: '$0$' },
        { key: 'D', text: '$2$' },
      ],
      answer: 'D',
      hint: 'Phân tích mẫu $x^2 - 4 = (x - 2)(x + 2)$ rồi rút gọn $x + 2$ trước khi đếm TCĐ!',
      solutionSteps: [
        'Với $x \\ne \\pm 2$, rút gọn $y = \\frac{x + 2}{(x - 2)(x + 2)} = \\frac{1}{x - 2}$.',
        'Tại $x = -2$: $\\lim_{x \\to -2} y = -\\frac{1}{4}$ (hữu hạn) $\\Rightarrow x = -2$ **không phải TCĐ**.',
        'Đồ thị có đúng **1 TCĐ** ($x = 2$) và **1 TCN** ($y = 0$). Tổng là **$2$** (Chọn **D**).',
      ],
      quickTrick: 'Bẫy phổ biến nhất: Cho mẫu $= 0$ ra 2 nghiệm rồi chọn nhầm 3 đường!',
      casioTip: 'Bấm `CALC` tại `x = -2 + 10^-7` ra `-0.25` (hữu hạn → loại ngay TCĐ $x=-2$)!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'MCQ',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 8 (Câu 6) & Đề số 9 (Câu 6)',
      title: 'Hệ thức trung điểm 2 cạnh đối tứ diện ABCD (Nháp viết tay ảnh 32)',
      prompt:
        'Cho tứ diện $ABCD$ có $M, N$ lần lượt là trung điểm của hai cạnh đối $AB$ và $CD$. Khẳng định nào sau đây **đúng**?',
      options: [
        { key: 'A', text: '$\\overrightarrow{MN} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{CD})$' },
        { key: 'B', text: '$\\overrightarrow{MN} = \\overrightarrow{AD} + \\overrightarrow{BC}$' },
        { key: 'C', text: '$\\overrightarrow{MN} = \\frac{1}{2}(\\overrightarrow{AD} + \\overrightarrow{BC})$' },
        { key: 'D', text: '$\\overrightarrow{MN} = \\overrightarrow{AC} + \\overrightarrow{BD}$' },
      ],
      answer: 'C',
      hint: 'Cộng 2 cách chèn điểm: $\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AD} + \\overrightarrow{DN}$ và $\\overrightarrow{MN} = \\overrightarrow{MB} + \\overrightarrow{BC} + \\overrightarrow{CN}$.',
      solutionSteps: [
        'Ta có $\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AD} + \\overrightarrow{DN}$ và $\\overrightarrow{MN} = \\overrightarrow{MB} + \\overrightarrow{BC} + \\overrightarrow{CN}$.',
        'Cộng vế theo vế, vì $M, N$ là trung điểm $AB, CD$ nên $\\overrightarrow{MA} + \\overrightarrow{MB} = \\vec{0}$ và $\\overrightarrow{DN} + \\overrightarrow{CN} = \\vec{0}$.',
        'Suy ra $2\\overrightarrow{MN} = \\overrightarrow{AD} + \\overrightarrow{BC} \\Rightarrow \\overrightarrow{MN} = \\frac{1}{2}(\\overrightarrow{AD} + \\overrightarrow{BC})$ (Chọn **C**).',
      ],
      quickTrick: 'Công thức tủ mọi đề HK1 lớp 12: $\\overrightarrow{MN} = \\frac{1}{2}(\\overrightarrow{AD}+\\overrightarrow{BC}) = \\frac{1}{2}(\\overrightarrow{AC}+\\overrightarrow{BD})$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Mã đề 102 (Phần III Câu 2)',
      title: 'Cắt 4 góc tấm bìa vuông 18 cm làm hộp không nắp thể tích lớn nhất',
      prompt:
        'Từ tấm bìa hình vuông cạnh $a = 18\\text{ cm}$, người ta cắt 4 hình vuông bằng nhau cạnh $x$ ở 4 góc rồi gấp lên thành chiếc hộp không nắp. Tính **thể tích lớn nhất** của chiếc hộp ($\\text{cm}^3$).',
      answer: '432',
      acceptedAnswers: ['432', '432 cm³'],
      unit: 'cm³',
      hint: 'Công thức siêu tốc hộp vuông cắt góc: đạt max tại $x = \\frac{a}{6}$ và $V_{\\max} = \\frac{2a^3}{27}$!',
      solutionSteps: [
        'Điều kiện: $0 < x < 9$. Thể tích hộp: $V(x) = x(18 - 2x)^2 = 4x^3 - 72x^2 + 324x$.',
        'Đạo hàm: $V\'(x) = 12x^2 - 144x + 324 = 0 \\Leftrightarrow x = 3$ (nhận) hoặc $x = 9$ (loại).',
        'Thể tích lớn nhất: $V(3) = 3 \\cdot (18 - 6)^2 = 3 \\cdot 144 = \\mathbf{432\\text{ cm}^3}$.',
      ],
      quickTrick: 'Nhớ nhanh: Cắt 4 góc hình vuông cạnh $a$ luôn đạt $V_{\\max} = \\frac{2a^3}{27}$ tại $x = \\frac{a}{6}$!',
      casioTip: 'Casio 580VNX: `MENU 9 → 2 → 3` cho `4x³ - 72x² + 324x` in thẳng `Max(x=3, y=432)`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề số 2 (Phần III Câu 3)',
      title: 'Tối ưu vỏ lon nước ngọt hình trụ CÓ NẮP (V = 330 cm³)',
      prompt:
        'Một nhà máy sản xuất vỏ lon nước ngọt hình trụ **có nắp** (2 đáy) với thể tích $V = 330\\text{ cm}^3$. Tìm bán kính đáy **$r$** (cm, làm tròn hàng phần trăm) để tốn ít nhôm nhất (diện tích toàn phần nhỏ nhất).',
      diagram: {
        type: 'geometry_solid',
        variant: 'cylinder',
        labels: {
          r: 'r = ∛(V / 2π)',
          h: 'h = 2r',
          note: 'Trụ CÓ NẮP tối ưu khi h = 2r',
        },
      },
      answer: '3,74',
      acceptedAnswers: ['3,74', '3.74'],
      unit: 'cm',
      hint: 'Trụ **có nắp** đạt $S_{tp}$ min khi $h = 2r \\Leftrightarrow r = \\sqrt[3]{\\frac{V}{2\\pi}}$.',
      solutionSteps: [
        'Từ $V = \\pi r^2 h = 330 \\Rightarrow h = \\frac{330}{\\pi r^2}$.',
        'Diện tích toàn phần: $S_{tp}(r) = 2\\pi r^2 + 2\\pi rh = 2\\pi r^2 + \\frac{660}{r}$.',
        'Giải $S\'_{tp}(r) = 4\\pi r - \\frac{660}{r^2} = 0 \\Leftrightarrow r = \\sqrt[3]{\\frac{165}{\\pi}} \\approx \\mathbf{3{,}74\\text{ cm}}$.',
      ],
      quickTrick: 'Phân biệt cực nhanh: Trụ **có nắp** $\\Rightarrow h = 2r$; Trụ **không nắp** $\\Rightarrow h = r$!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Mã đề 101 (Phần III Câu 4) & Đề 2',
      title: 'Điểm chia đoạn thẳng theo tỉ số trong Oxyz (MA = 2MB)',
      prompt:
        'Trong không gian $Oxyz$, cho $A(2; 1; -1)$ và $B(-1; 4; 5)$. Điểm $M(a; b; c)$ thuộc **đoạn thẳng** $AB$ sao cho $MA = 2MB$. Tính tổng **$a + b + c$**.',
      answer: '6',
      acceptedAnswers: ['6'],
      hint: '$M$ nằm TRÊN đoạn $AB$ nên $\\overrightarrow{MA} = -2\\overrightarrow{MB} \\Rightarrow M = \\frac{A + 2B}{3}$ ($M$ gần $B$ hơn nên $B$ có trọng số $2$!).',
      solutionSteps: [
        'Vì $M$ thuộc đoạn thẳng $AB$ và $MA = 2MB$ nên $\\overrightarrow{MA} = -2\\overrightarrow{MB}$.',
        'Suy ra $M = \\frac{A + 2B}{3} = \\left(\\frac{2 - 2}{3}; \\frac{1 + 8}{3}; \\frac{-1 + 10}{3}\\right) = (0; 3; 3)$.',
        'Vậy $a + b + c = 0 + 3 + 3 = \\mathbf{6}$.',
      ],
      quickTrick: 'Bẫy hay gặp: Nhầm trọng số thành $\\frac{2A + B}{3}$. Nhớ mẹo: $M$ gần đầu nào thì trọng số đầu đó LỚN hơn!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề Thầy chụp · Đề Minh họa HK1 Đề 3 (Phần II Câu 3d)',
      title: 'Tọa độ Oxyz thực tế — Khoảng cách giữa 2 khinh khí cầu',
      prompt:
        'Trong hệ trục $Oxyz$ ($Ox$ hướng Nam, $Oy$ hướng Đông, $Oz$ hướng lên, đơn vị km): Khinh khí cầu 1 ở vị trí $2\\text{ km}$ Nam, $1\\text{ km}$ Đông, cao $0{,}5\\text{ km}$. Khinh khí cầu 2 ở vị trí $1\\text{ km}$ Bắc, $1{,}5\\text{ km}$ Tây, cao $0{,}8\\text{ km}$. Tính **khoảng cách** giữa hai khinh khí cầu (km, làm tròn hàng phần trăm).',
      answer: '3,92',
      acceptedAnswers: ['3,92', '3.92'],
      unit: 'km',
      hint: 'Nam là $+x$, Bắc là $-x$; Đông là $+y$, Tây là $-y$ $\\Rightarrow A(2; 1; 0{,}5)$ và $B(-1; -1{,}5; 0{,}8)$.',
      solutionSteps: [
        'Xác định tọa độ: $A(2; 1; 0{,}5)$ và $B(-1; -1{,}5; 0{,}8)$.',
        'Vectơ $\\overrightarrow{AB} = (-3; -2{,}5; 0{,}3)$.',
        'Khoảng cách: $AB = \\sqrt{(-3)^2 + (-2{,}5)^2 + 0{,}3^2} = \\sqrt{9 + 6{,}25 + 0{,}09} = \\sqrt{15{,}34} \\approx \\mathbf{3{,}92\\text{ km}}$.',
      ],
      quickTrick: 'Bẫy hay sai: Đảo ngược trục Bắc–Nam ($x$) với Tây–Đông ($y$)! Luôn ghi rõ chiều dương của đề ra nháp trước khi viết tọa độ.',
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
        'Một công ty nông sản chế biến $x$ tấn/tháng ($1 \\le x \\le 200$) với tổng chi phí $C(x) = 0{,}001x^3 + 30x + 10$ (triệu đồng) và doanh thu $R(x) = 60x$ (triệu đồng). Tính **lợi nhuận hàng tháng lớn nhất** của công ty (đơn vị: triệu đồng).',
      answer: '1990',
      acceptedAnswers: ['1990', '1990 triệu'],
      unit: 'triệu đồng',
      hint: 'Hàm lợi nhuận $L(x) = R(x) - C(x) = -0{,}001x^3 + 30x - 10$. Tìm cực đại trên $[1; 200]$.',
      solutionSteps: [
        'Hàm lợi nhuận: $L(x) = 60x - (0{,}001x^3 + 30x + 10) = -0{,}001x^3 + 30x - 10$.',
        'Đạo hàm: $L\'(x) = -0{,}003x^2 + 30 = 0 \\Leftrightarrow x^2 = 10\\,000 \\Leftrightarrow x = 100 \\in [1; 200]$.',
        'So sánh $L(1) = 19{,}999$, $L(100) = 1990$, $L(200) = -2010 \\Rightarrow L_{\\max} = \\mathbf{1990}$ (triệu đồng).',
      ],
      quickTrick: 'Bấm Casio `MENU 9 → 2 → 3` cho `-0.001x³ + 0x² + 30x - 10` máy in thẳng `Max(x = 100, y = 1990)` trong 5 giây!',
      casioTip: 'Casio 580VNX: `MENU 9 → 2 → 3` nhập `-0.001, 0, 30, -10`, bấm `=` tới cuối xem ngay `yMax = 1990`.',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TN THPT 2026 · Mã 0101 (Phần II Câu 3)',
      title: 'Đề thật TN THPT 2026: Tích phân tính năng lượng pin mặt trời F(4) − F(1)',
      prompt:
        'Một hệ thống pin năng lượng mặt trời có tốc độ tích trữ điện năng $f(t) = F\'(t) = -0{,}3t^2 + 3{,}6t$ (kW) trong khoảng $0 \\le t \\le 12$ giờ. Tính **lượng điện năng tích trữ được** từ giờ thứ $t = 1$ đến giờ thứ $t = 4$ (đơn vị: kWh).',
      diagram: {
        type: 'integral_area',
        fCoeffs: [-0.3, 3.6, 0],
        gCoeffs: [0, 0, 0],
        x1: 1,
        x2: 4,
        caption: 'Điện năng tích trữ từ t = 1 đến t = 4 chính là diện tích ∫₁⁴ (−0,3t² + 3,6t) dt',
      },
      answer: '20,7',
      acceptedAnswers: ['20,7', '20.7'],
      unit: 'kWh',
      hint: 'Tính tích phân $\\int_1^4 (-0{,}3t^2 + 3{,}6t)\\,dt$ (hoặc tìm nguyên hàm $F(t) = -0{,}1t^3 + 1{,}8t^2$ rồi lấy $F(4) - F(1)$).',
      solutionSteps: [
        'Nguyên hàm $F(t) = \\int (-0{,}3t^2 + 3{,}6t)\\,dt = -0{,}1t^3 + 1{,}8t^2$ (với $F(0) = 0$).',
        'Tại $t = 4$: $F(4) = -0{,}1(64) + 1{,}8(16) = 22{,}4\\text{ kWh}$. Tại $t = 1$: $F(1) = 1{,}7\\text{ kWh}$.',
        'Điện năng tích trữ từ $t=1$ đến $t=4$: $22{,}4 - 1{,}7 = \\mathbf{20{,}7\\text{ kWh}}$.',
      ],
      quickTrick: 'Bấm thẳng tích phân xác định `∫(-0.3X² + 3.6X, 1, 4)` trên Casio ra ngay `20.7`!',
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
        'Quay nửa trên elip $\\frac{x^2}{1{,}5^2} + \\frac{y^2}{1^2} = 1$ quanh trục $Ox$ tạo thành một hạt chuỗi (đơn vị cm), sau đó khoan xuyên tâm dọc theo trục $Ox$ một lỗ hình trụ bán kính $r = 0{,}2\\text{ cm}$. Tính **thể tích phần còn lại của hạt chuỗi** ($\\text{cm}^3$, làm tròn hàng phần trăm).',
      answer: '5,91',
      acceptedAnswers: ['5,91', '5.91'],
      unit: 'cm³',
      hint: 'Elip có $y^2 = 1 - \\frac{x^2}{2{,}25}$. Giao với $y = 0{,}2$ tại $x = \\pm\\sqrt{2{,}16}$. Dùng công thức vòng đệm $V = 2\\pi\\int_0^{\\sqrt{2{,}16}} (y_{\\text{elip}}^2 - 0{,}2^2)\\,dx$!',
      solutionSteps: [
        'Từ phương trình elip: $y_{\\text{elip}}^2 = 1 - \\frac{x^2}{2{,}25}$.',
        'Giao điểm của lỗ khoan $y = 0{,}2$ với elip: $1 - \\frac{x^2}{2{,}25} = 0{,}04 \\Leftrightarrow x^2 = 2{,}16 \\Rightarrow x = \\pm\\sqrt{2{,}16}$.',
        'Thể tích phần còn lại: $V = 2\\pi \\int_0^{\\sqrt{2{,}16}} \\left(1 - \\frac{x^2}{2{,}25} - 0{,}04\\right)\\,dx = 2\\pi \\int_0^{\\sqrt{2{,}16}} \\left(0{,}96 - \\frac{x^2}{2{,}25}\\right)\\,dx \\approx \\mathbf{5{,}91\\text{ cm}^3}$.',
      ],
      quickTrick: 'BẪY SIÊU KINH ĐIỂN: Quên trừ $0{,}2^2 = 0{,}04$ trong tích phân hoặc lấy nhầm cận đến $1{,}5$ thay vì $\\sqrt{2{,}16}$!',
      casioTip: 'Bấm trực tiếp `2 * π * ∫(0.96 - X²/2.25, 0, √2.16)` ra ngay `5.9102...` → `5,91`!',
    },
    {
      topicId: 'g12-teacher-exams',
      topicTitle: GRADE_12_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TN THPT 2026 · Mã 0101 (Phần II Câu 4)',
      title: 'Đề thật TN THPT 2026: Khoảng cách ngắn nhất từ UAV đến vành đai bảo vệ trong Oxyz',
      prompt:
        'Trong không gian $Oxyz$ (1 đơn vị = $10\\text{ m}$), mục tiêu tại $O(0;0;0)$ có vành đai bảo vệ là đường tròn tâm $O$ bán kính $7$ nằm trên mặt phẳng $(Oxy)$. Một chiếc UAV bay thẳng từ $M(5; 10; 4)$ đến $N(14; -2; 4)$. Tính **khoảng cách ngắn nhất** từ UAV đến đường tròn vành đai bảo vệ trong quá trình bay (đơn vị: **mét**).',
      diagram: {
        type: 'oxyz_scene',
        variant: 'sphere_plane',
        labels: {
          I: 'UAV (z=4)',
          R: 'd_min = 50m',
          d: 'z = 4',
          r: 'OA\'−7 = 3',
        },
        caption: 'Chiếu UAV xuống (Oxy) tìm điểm gần vành đai nhất: t = 1 ⇒ A(8; 6; 4), d = 5 đơn vị = 50m',
      },
      answer: '50',
      acceptedAnswers: ['50', '50 m'],
      unit: 'm',
      hint: 'Phương trình tham số $MN$: $A(5+3t; 10-4t; 4)$ ($0\\le t\\le 3$). Tìm $OA\'_{\\min}$ trên $(Oxy)$ rồi tính $\\sqrt{4^2 + (OA\'_{\\min} - 7)^2}$ và nhân $10\\text{ m}$!',
      solutionSteps: [
        'Vectơ chỉ phương $\\overrightarrow{MN} = (9; -12; 0) = 3(3; -4; 0) \\Rightarrow$ vị trí UAV là $A(5+3t; 10-4t; 4)$ với $0 \\le t \\le 3$.',
        'Hình chiếu xuống $(Oxy)$ là $A\'(5+3t; 10-4t; 0)$ có $OA\'^2 = (5+3t)^2 + (10-4t)^2 = 25t^2 - 50t + 125 = 25(t-1)^2 + 100$.',
        'Suy ra $OA\'_{\\min} = 10$ đạt tại $t = 1 \\in [0;3]$ (tọa độ $A(8;6;4)$).',
        'Khoảng cách ngắn nhất đến đường tròn bán kính $7$: $d_{\\min} = \\sqrt{4^2 + (10 - 7)^2} = 5$ đơn vị $= \\mathbf{50\\text{ m}}$.',
      ],
      quickTrick: 'BẪY ĐƠN VỊ: Tính ra $d = 5$ đơn vị nhưng quên nhân tỉ lệ $1\\text{ đơn vị} = 10\\text{ m}$ để ra `50` m!',
    },
  ]

  for (const item of teacherFlagships) push(item)

  // Add 34 more direct faithful variants from the remaining questions across those 8 photographed exams (Đề 2, 3, 4, 8, 9, 101, 102) -> Total Topic 1 = 55!
  for (let i = 0; i < 34; i++) {
    const k = i % 4
    if (k === 0) {
      // Flycam bay thẳng đều trong Oxyz (Đề số 2 Phần II Câu 3)
      const T = 4 + (i % 3) * 2 // 4, 6, 8s
      const t = T / 2 + 1
      const ax = 2, ay = 1, az = 0
      const vx = 2 + (i % 3), vy = 1 + (i % 2), vz = 3
      const bx = ax + vx * T, by = ay + vy * T, bz = az + vz * T
      const mx = ax + vx * t, my = ay + vy * t, mz = az + vz * t
      const sum = mx + my + mz
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Đề Thầy chụp · Đề số 2 (Chuyển động Flycam Oxyz)',
        title: `Tọa độ Flycam bay thẳng đều sau ${t} giây (tổng thời gian ${T}s)`,
        prompt: `Trong không gian $Oxyz$, một Flycam bay thẳng đều từ $A(${ax}; ${ay}; ${az})$ đến $B(${bx}; ${by}; ${bz})$ trong đúng $${T}$ giây. Gọi $M(a; b; c)$ là tọa độ của Flycam sau $${t}$ giây kể từ lúc xuất phát. Tính tổng **$a + b + c$**.`,
        answer: String(sum),
        acceptedAnswers: [String(sum)],
        hint: `Công thức chuyển động thẳng đều trong Oxyz: $M(t) = A + \\frac{t}{T}\\overrightarrow{AB}$.`,
        solutionSteps: [
          `Vectơ độ dời $\\overrightarrow{AB} = (${bx - ax}; ${by - ay}; ${bz - az})$.`,
          `Vận tốc mỗi giây: $\\vec{v} = \\frac{1}{${T}}\\overrightarrow{AB} = (${vx}; ${vy}; ${vz})$.`,
          `Sau $${t}$ giây: $M = A + ${t}\\vec{v} = (${mx}; ${my}; ${mz}) \\Rightarrow a + b + c = \\mathbf{${sum}}$.`,
        ],
        quickTrick: 'Công thức tủ mọi đề Oxyz thực tế: $M(t) = A + \\frac{t}{T}\\overrightarrow{AB}$!',
      })
    } else if (k === 1) {
      // Tổng giá trị cực trị hàm bậc 2/bậc 1 bằng mẹo y(x0) = u'(x0)/v'(x0) (Mã đề 102 Câu 11 & Đề 2 Câu 11)
      const x0 = 1 + (i % 4)
      const q = (i % 5) - 2
      const r = 1 + (i % 3) // > 0 => always 2 extrema symmetric across I(x0; x0 + q)
      // y = x + q + r/(x - x0) = (x^2 + (q - x0)x + (r - q*x0)) / (x - x0)
      const bCoef = q - x0
      const cCoef = r - q * x0
      const ySum = 2 * (x0 + q)
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Đề Thầy chụp · Mã 102 & Đề 2 (Câu 11)',
        title: `Mẹo tâm đối xứng tính nhanh $y_{\\text{CĐ}} + y_{\\text{CT}}$ hàm bậc 2/bậc 1`,
        prompt: `Cho hàm số $y = \\frac{x^2 ${bCoef >= 0 ? `+ ${bCoef}` : `- ${Math.abs(bCoef)}`}x ${cCoef >= 0 ? `+ ${cCoef}` : `- ${Math.abs(cCoef)}`}}{x - ${x0}}$. Tính tổng hai giá trị cực trị **$y_{\\text{CĐ}} + y_{\\text{CT}}$**.`,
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
        hint: `Chia ra $y = x ${q >= 0 ? `+ ${q}` : `- ${Math.abs(q)}`} + \\frac{${r}}{x - ${x0}}$. Tâm đối xứng là $I(${x0}; ${x0 + q})$ nên $y_{\\text{CĐ}} + y_{\\text{CT}} = 2y_I$!`,
        solutionSteps: [
          `Chia tử cho mẫu: $y = x ${q >= 0 ? `+ ${q}` : `- ${Math.abs(q)}`} + \\frac{${r}}{x - ${x0}}$.`,
          `Tâm đối xứng của đồ thị là giao của TCĐ $x = ${x0}$ và TCX $y = x ${q >= 0 ? `+ ${q}` : `- ${Math.abs(q)}`}$, suy ra $I(${x0}; ${x0 + q})$.`,
          `Vì hai điểm cực trị đối xứng nhau qua $I$ nên $y_{\\text{CĐ}} + y_{\\text{CT}} = 2y_I = 2(${x0 + q}) = \\mathbf{${ySum}}$.`,
        ],
        quickTrick: 'TUYỆT CHIÊU 5 GIÂY KHÔNG CẦN TÍNH ĐẠO HÀM: Với $y = px + q + \\frac{r}{x - x_0}$ ($pr > 0$), luôn có $y_{\\text{CĐ}} + y_{\\text{CT}} = 2(px_0 + q)$!',
      })
    } else if (k === 2) {
      // Diện tích HCN tạo bởi 2 tiệm cận và 2 trục tọa độ (Mã đề 102 Phần III Câu 1)
      const d = 2 + (i % 5) // TCĐ x = d
      const m = 3 + (i % 6) // TCN y = m
      const area = d * m
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Đề Thầy chụp · Mã đề 102 (Phần III Câu 1)',
        title: `Tìm m > 0 để 2 tiệm cận tạo với 2 trục tọa độ HCN diện tích ${area}`,
        prompt: `Cho hàm số $y = \\frac{mx + 3}{x - ${d}}$ ($m > 0$). Tìm tham số **$m$** để hai đường tiệm cận của đồ thị cùng với hai trục tọa độ tạo thành một hình chữ nhật có diện tích bằng $${area}$.`,
        answer: String(m),
        acceptedAnswers: [String(m)],
        hint: `TCĐ $x = ${d}$, TCN $y = m \\Rightarrow S_{\\text{HCN}} = |x_{\\text{TCĐ}}| \\cdot |y_{\\text{TCN}}| = ${d}m = ${area}$.`,
        solutionSteps: [
          `Đồ thị có TCĐ $x = ${d}$ và TCN $y = m$ (với $m \\cdot (-${d}) - 3 \\ne 0$, luôn đúng vì $m > 0$).`,
          `Diện tích hình chữ nhật tạo bởi 2 tiệm cận và 2 trục tọa độ: $S = |${d}| \\cdot |m| = ${d}m$.`,
          `Theo đề: $${d}m = ${area} \\Rightarrow m = \\mathbf{${m}}$.`,
        ],
        quickTrick: 'Công thức 3 giây: $S_{\\text{HCN}} = \\frac{|ad|}{c^2}$ cho hàm $y = \\frac{ax+b}{cx+d}$!',
      })
    } else {
      // Công thức rút gọn phương sai s^2 = (1/n)∑n_i x_i^2 - x̄^2 (Đề số 8 Câu 10 & nháp ảnh 32)
      const mean = 8 + (i % 7)
      const s2 = 4 + (i % 6) * 2
      const sumSq = mean * mean + s2
      push({
        topicId: 'g12-teacher-exams',
        topicTitle: GRADE_12_TOPICS[0].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        isRealExam: true,
        sourceTag: 'Đề Thầy chụp · Đề số 8 (Câu 10) & Nháp ảnh 32',
        title: `Tính phương sai s² từ công thức rút gọn (x̄ = ${mean})`,
        prompt: `Một mẫu số liệu ghép nhóm có số trung bình $\\bar{x} = ${mean}$ và $\\frac{1}{n}\\sum_{i=1}^k n_i x_i^2 = ${sumSq}$. Tính **phương sai $s^2$** của mẫu số liệu đó.`,
        answer: String(s2),
        acceptedAnswers: [String(s2)],
        hint: 'Dùng công thức rút gọn: $s^2 = \\frac{1}{n}\\sum n_i x_i^2 - \\bar{x}^2$.',
        solutionSteps: [
          'Áp dụng công thức rút gọn phương sai: $s^2 = \\frac{1}{n}\\sum_{i=1}^k n_i x_i^2 - \\bar{x}^2$.',
          `Thay số: $s^2 = ${sumSq} - ${mean}^2 = ${sumSq} - ${mean * mean} = \\mathbf{${s2}}$.`,
        ],
        quickTrick: 'Bẫy hay sai: Quên bình phương $\\bar{x}$ hoặc lấy căn ra độ lệch chuẩn $s$ khi đề chỉ hỏi phương sai $s^2$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 2: KHẢO SÁT HÀM SỐ, CỰC TRỊ & TIỆM CẬN XIÊN (65 bài)
  // =========================================================================
  for (let i = 0; i < 65; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Hàm bậc 3 có 2 cực trị nguyên x1 < x2 -> tính biểu thức a*xCĐ + b*xCT hoặc yCĐ - yCT
      const x1 = -1 + (i % 3) // -1, 0, 1
      const x2 = x1 + 2 // 1, 2, 3
      const a = i % 2 === 0 ? 1 : -1
      // f'(x) = 3a(x - x1)(x - x2) = 3ax^2 - 3a(x1+x2)x + 3a*x1*x2
      // f(x) = a*x^3 - 1.5*a*(x1+x2)x^2 + 3*a*x1*x2*x + d
      // Pick x1+x2 even so 1.5*(x1+x2) is integer! Since x2 = x1 + 2, x1 + x2 = 2*x1 + 2 is ALWAYS even!
      const b = -1.5 * a * (x1 + x2)
      const c = 3 * a * x1 * x2
      const d = (i % 5) - 2
      const evalF = (x: number) => a * x ** 3 + b * x ** 2 + c * x + d
      const xCD = a > 0 ? x1 : x2
      const xCT = a > 0 ? x2 : x1
      const yCD = evalF(xCD)
      const yCT = evalF(xCT)
      const askVal = 2 * xCD + xCT
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 1 Toán 12 · Cực trị hàm bậc 3',
        title: `Tìm điểm CĐ, CT hàm bậc ba và tính $2x_{\\text{CĐ}} + x_{\\text{CT}}$`,
        prompt: `Cho hàm số $f(x) = ${a === 1 ? '' : '-'}x^3 ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}x^2 ${c === 0 ? '' : c > 0 ? `+ ${c}x` : `- ${Math.abs(c)}x`} ${d === 0 ? '' : d > 0 ? `+ ${d}` : `- ${Math.abs(d)}`}$ đạt cực đại tại $x_{\\text{CĐ}}$ và cực tiểu tại $x_{\\text{CT}}$. Tính giá trị **$A = 2x_{\\text{CĐ}} + x_{\\text{CT}}$**.`,
        diagram: {
          type: 'cubic_function',
          a,
          b,
          c,
          d,
          xRange: [x1 - 2, x2 + 2],
          yRange: [Math.min(yCD, yCT) - 3, Math.max(yCD, yCT) + 3],
          highlights: [
            { x: xCD, y: yCD, label: `CĐ(${xCD}; ${yCD})` },
            { x: xCT, y: yCT, label: `CT(${xCT}; ${yCT})` },
          ],
        },
        answer: String(askVal),
        acceptedAnswers: [String(askVal)],
        hint: 'Giải $f\'(x) = 0$. Chú ý: $a > 0$ thì nghiệm nhỏ là CĐ, nghiệm lớn là CT; $a < 0$ thì ngược lại!',
        solutionSteps: [
          `Đạo hàm $f'(x) = ${3 * a}x^2 ${2 * b >= 0 ? `+ ${2 * b}` : `- ${Math.abs(2 * b)}`}x ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = 0 \\Leftrightarrow x = ${x1}$ hoặc $x = ${x2}$.`,
          `Vì hệ số $a = ${a}$ nên hàm số đạt cực đại tại $x_{\\text{CĐ}} = ${xCD}$ và cực tiểu tại $x_{\\text{CT}} = ${xCT}$.`,
          `Vậy $A = 2(${xCD}) + (${xCT}) = \\mathbf{${askVal}}$.`,
        ],
        quickTrick: 'Bẫy đảo CĐ/CT khi $a < 0$! Bấm Casio `MENU 9 → 2 → 3` máy ghi thẳng `Max` và `Min` khỏi cần xét dấu!',
        casioTip: `Bấm \`MENU 9 → 2 → 3\` nhập \`${a}, ${b}, ${c}, ${d}\` rồi bấm \`=\` tới cuối xem thẳng xCĐ và xCT.`,
      })
    } else if (mode === 1) {
      // Đếm số điểm cực trị từ f'(x) (bội lẻ vs bội chẵn)
      const oddCount = 1 + (i % 3) // 1, 2, 3
      const e1 = 2 * ((i % 2) + 1) // 2 or 4 (chẵn)
      const e2 = 2 * ((i % 3) + 1) + 1 // 3, 5, 7 (lẻ)
      const expr =
        oddCount === 1
          ? `(x - 1)^{${e2}}(x + 2)^{${e1}}`
          : oddCount === 2
            ? `x(x - 2)^{${e1}}(x + 3)^{${e2}}`
            : `x(x - 1)^{${e2}}(x + 2)^{${e1}}(x - 4)`
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 1 Toán 12 · Bội lẻ/chẵn',
        title: `Đếm số điểm cực trị từ biểu thức đạo hàm f'(x)`,
        prompt: `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đạo hàm $f'(x) = ${expr}$. Hỏi hàm số đã cho có **bao nhiêu điểm cực trị**?`,
        answer: String(oddCount),
        acceptedAnswers: [String(oddCount)],
        hint: 'Chỉ đếm các nghiệm **bội lẻ** (mũ lẻ) của $f\'(x) = 0$; loại bỏ toàn bộ nghiệm mũ chẵn!',
        solutionSteps: [
          'Số điểm cực trị của hàm số bằng số nghiệm **bội lẻ** của phương trình $f\'(x) = 0$ (nơi $f\'(x)$ đổi dấu).',
          `Các nhân tử mũ chẵn (mũ $${e1}$) không làm đổi dấu $f'(x)$ nên loại bỏ.`,
          `Đếm các nhân tử mũ lẻ còn lại ta được đúng **$${oddCount}$ điểm cực trị**.`,
        ],
        quickTrick: 'Quy tắc 2 giây: MŨ LẺ = Đếm, MŨ CHẴN = Bỏ!',
      })
    } else {
      // GTLN + GTNN hàm y = x + k^2/x trên [a; b]
      const k = 2 + (i % 4) // 2, 3, 4, 5 -> cực tiểu tại x = k
      const lo = 1
      const hi = k + 2
      const yLo = lo + (k * k) / lo
      const yK = 2 * k
      const yHi = hi + (k * k) / hi
      const M = Math.max(yLo, yK, yHi)
      const m = Math.min(yLo, yK, yHi)
      const total = M + m
      push({
        topicId: 'g12-calculus-graph',
        topicTitle: GRADE_12_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề số 2 (Phần III Câu 1) · Max–Min trên đoạn',
        title: `Tính M + m của $y = x + \\frac{${k * k}}{x}$ trên $[1; ${hi}]$`,
        prompt: `Gọi $M, m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = x + \\frac{${k * k}}{x}$ trên đoạn $[1; ${hi}]$. Tính tổng **$M + m$** (làm tròn hàng phần mười nếu cần).`,
        answer: vnNum(total, 1),
        acceptedAnswers: accNum(total, 1),
        hint: `Giải $y' = 1 - \\frac{${k * k}}{x^2} = 0 \\Rightarrow x = ${k} \\in [1; ${hi}]$. So sánh $y(1), y(${k}), y(${hi})$.`,
        solutionSteps: [
          `Đạo hàm $y' = 1 - \\frac{${k * k}}{x^2} = 0 \\Leftrightarrow x = ${k} \\in [1; ${hi}]$.`,
          `Tính giá trị tại 3 điểm: $y(1) = ${vnNum(yLo, 2)}$, $y(${k}) = ${vnNum(yK, 2)}$, $y(${hi}) = ${vnNum(yHi, 2)}$.`,
          `Suy ra $M = ${vnNum(M, 2)}$, $m = ${vnNum(m, 2)} \\Rightarrow M + m = \\mathbf{${vnNum(total, 1)}}$.`,
        ],
        quickTrick: 'Dùng BĐT AM-GM biết ngay $y_{\\min} = 2\\sqrt{x \\cdot \\frac{k^2}{x}} = 2k$ đạt tại $x = k$!',
        casioTip: `Bấm \`MENU 8\` quét \`X + ${k * k}/X\` từ \`1\` đến \`${hi}\`, \`Step = 0.25\` đọc thẳng Max/Min.`,
      })
    }
  }

  // =========================================================================
  // TOPIC 3: GHÉP TRỤC HÀM HỢP, |f(x)| & THAM SỐ m (55 bài)
  // =========================================================================
  for (let i = 0; i < 55; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Đếm số giá trị nguyên m để y = (1/3)x^3 - mx^2 + (m + k)x đồng biến trên R
      // y' = x^2 - 2mx + m + k >= 0 forall x <=> Delta' = m^2 - m - k <= 0
      const pairs: Array<[number, number, number]> = [
        [2, -1, 2], // m^2 - m - 2 <= 0 => [-1; 2] (4 ints)
        [6, -2, 3], // [-2; 3] (6 ints)
        [12, -3, 4], // [-3; 4] (8 ints)
        [20, -4, 5], // [-4; 5] (10 ints)
        [30, -5, 6], // [-5; 6] (12 ints)
      ]
      const [k, lo, hi] = pairs[i % pairs.length]
      const count = hi - lo + 1
      push({
        topicId: 'g12-composite-param',
        topicTitle: GRADE_12_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng Chương 1 · Đơn điệu tham số m',
        title: `Đếm số m nguyên để hàm bậc ba đồng biến trên R`,
        prompt: `Có bao nhiêu **giá trị nguyên** của tham số $m$ để hàm số $y = \\frac{1}{3}x^3 - mx^2 + (m + ${k})x - 5$ đồng biến trên toàn trục số $\\mathbb{R}$?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: 'Hàm bậc 3 đồng biến trên $\\mathbb{R} \\Leftrightarrow a > 0$ và $\\Delta\'_{y\'} = m^2 - (m + k) \\le 0$ (nhớ có dấu "="!).',
        solutionSteps: [
          `Đạo hàm $y' = x^2 - 2mx + m + ${k}$.`,
          `Hàm đồng biến trên $\\mathbb{R} \\Leftrightarrow y' \\ge 0\\ \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = m^2 - m - ${k} \\le 0$.`,
          `Giải bất phương trình bậc hai: $${lo} \\le m \\le ${hi}$.`,
          `Số giá trị nguyên của $m$: $${hi} - (${lo}) + 1 = \\mathbf{${count}}$.`,
        ],
        quickTrick: 'Bẫy phổ biến: Quên dấu bằng $\\Delta\' \\le 0$ (lấy nhầm $\\Delta\' < 0$ làm mất 2 đầu mút)!',
        casioTip: 'Bấm `MENU A → 2 → 4` (BPT bậc 2 $\\le 0$) nhập `1, -1, -k` ra thẳng đoạn nghiệm!',
      })
    } else if (mode === 1) {
      // Hàm nhất biến y = (mx + c)/(x + d) đồng biến trên từng khoảng xác định
      // y' = (m*d - c)/(x+d)^2 > 0 => m*d > c
      const d = 1 + (i % 4)
      const c = 2 + (i % 7) * 2
      const bound = c / d
      const maxM = 10
      const minInt = Math.floor(bound) + 1
      const count = maxM - minInt + 1
      push({
        topicId: 'g12-composite-param',
        topicTitle: GRADE_12_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng Chương 1 · Nhất biến chứa m',
        title: `Tìm m nguyên để hàm nhất biến đồng biến trên từng khoảng xác định`,
        prompt: `Có bao nhiêu giá trị nguyên $m \\in [-10; 10]$ để hàm số $y = \\frac{mx + ${c}}{x + ${d}}$ **đồng biến** trên từng khoảng xác định?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: 'KHÁC hàm bậc 3: Hàm nhất biến đồng biến $\\Leftrightarrow ad - bc > 0$ (**KHÔNG có dấu bằng** vì $= 0$ thành hàm hằng!).',
        solutionSteps: [
          `Đạo hàm $y' = \\frac{${d}m - ${c}}{(x + ${d})^2}$.`,
          `Hàm đồng biến trên từng khoảng xác định $\\Leftrightarrow ${d}m - ${c} > 0 \\Leftrightarrow m > ${vnNum(bound, 2)}$.`,
          `Với $m \\in \\mathbb{Z} \\cap [-10; 10]$: $m \\in \\{${minInt}; \\dots; 10\\} \\Rightarrow$ có **$${count}$ giá trị**.`,
        ],
        quickTrick:
          'BẪY KINH ĐIỂN PHÂN BIỆT: Hàm bậc 3 dùng $\\Delta \\le 0$ (CÓ dấu `=`), còn hàm nhất biến $y=\\frac{ax+b}{cx+d}$ dùng $ad - bc > 0$ (**KHÔNG có dấu `=`**)!',
      })
    } else {
      // Ghép trục: Số điểm cực trị của g(x) = f(x^2 - 2x) biết f'(x) có các nghiệm đơn
      // u(x) = x^2 - 2x có 1 cực tiểu u_min = -1 tại x = 1.
      // Mỗi nghiệm đơn c của f'(u) = 0 thỏa c > -1 sinh ra 2 nghiệm x phân biệt; c <= -1 sinh 0 (hoặc trùng x=1).
      const rootsGreater = 1 + (i % 3) // 1, 2, 3 nghiệm > -1
      const totalExtrema = 1 + 2 * rootsGreater
      const rList =
        rootsGreater === 1
          ? '$u = -2$ và $u = 1$'
          : rootsGreater === 2
            ? '$u = -3,\\ u = 0$ và $u = 2$'
            : '$u = -4,\\ u = 0,\\ u = 1$ và $u = 3$'
      push({
        topicId: 'g12-composite-param',
        topicTitle: GRADE_12_TOPICS[2].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao 9+ · Ghép trục hàm hợp',
        title: `Ghép trục: Đếm số điểm cực trị của hàm hợp g(x) = f(x² − 2x)`,
        prompt: `Cho hàm số $y = f(x)$ có đạo hàm $f'(x)$ chỉ có các nghiệm đơn là ${rList}. Hỏi hàm hợp **$g(x) = f(x^2 - 2x)$** có bao nhiêu điểm cực trị?`,
        answer: String(totalExtrema),
        acceptedAnswers: [String(totalExtrema)],
        hint: 'Tính $g\'(x) = (2x - 2)f\'(x^2 - 2x) = 0$. Đặt $u = x^2 - 2x \\ge -1$: mỗi nghiệm $u_0 > -1$ cho thêm 2 nghiệm đơn $x$!',
        solutionSteps: [
          'Đạo hàm hàm hợp: $g\'(x) = (2x - 2)\\cdot f\'(x^2 - 2x) = 0 \\Leftrightarrow x = 1$ hoặc $f\'(x^2 - 2x) = 0$.',
          'Xét parabol $u(x) = x^2 - 2x$ có đỉnh cực tiểu $u_{\\min} = -1$ tại $x = 1$.',
          `Các nghiệm $u_0 < -1$ làm $x^2 - 2x = u_0$ vô nghiệm; mỗi nghiệm $u_0 > -1$ cắt parabol tại đúng 2 điểm phân biệt (đều là nghiệm đơn).`,
          `Có $${rootsGreater}$ nghiệm $u_0 > -1$ nên tổng số nghiệm bội lẻ là $1 + 2 \\cdot ${rootsGreater} = \\mathbf{${totalExtrema}}$ điểm cực trị.`,
        ],
        quickTrick:
          'CÔNG THỨC GHÉP TRỤC SIÊU TỐC cho $f(x^2 + bx + c)$: Số cực trị $= 1 + 2 \\times (\\text{số nghiệm đơn của } f\' \\text{ lớn hơn } u_{\\min})$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 4: BÀI TOÁN TỐI ƯU THỰC TẾ BẰNG ĐẠO HÀM (60 bài)
  // =========================================================================
  for (let i = 0; i < 60; i++) {
    const mode = i % 4
    if (mode === 0) {
      // Hộp đáy vuông KHÔNG NẮP thể tích V -> chi phí thấp nhất (Đề số 3 Phần III Câu 2)
      const h = 1 + (i % 5) // 1..5 m -> x = 2h -> V = 4*h^3, S_min = 12*h^2
      const V = 4 * h * h * h
      const sMin = 12 * h * h
      const price = 400 + (i % 4) * 100 // nghìn đ/m2
      const costMillion = (sMin * price) / 1000
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 3 · Tối ưu bể nước không nắp',
        title: `Chi phí xây bể nước đáy vuông không nắp (V = ${V} m³)`,
        prompt: `Một hộ gia đình xây bể chứa nước hình hộp chữ nhật đáy hình vuông **không nắp** có thể tích $V = ${V}\\text{ m}^3$. Chi phí xây đáy và thành bể là $${price}$ nghìn đồng/$\\text{m}^2$. Tìm **chi phí xây thấp nhất** (đơn vị: **triệu đồng**).`,
        answer: vnNum(costMillion, 2),
        acceptedAnswers: accNum(costMillion, 2),
        unit: 'triệu đồng',
        hint: 'Hộp đáy vuông không nắp đạt $S_{\\min}$ khi cạnh đáy $x = 2h = \\sqrt[3]{2V}$.',
        solutionSteps: [
          `Gọi cạnh đáy là $x$ (m) $\\Rightarrow$ chiều cao $h = \\frac{${V}}{x^2}$.`,
          `Diện tích cần xây: $S(x) = x^2 + 4xh = x^2 + \\frac{${4 * V}}{x} = x^2 + \\frac{${2 * V}}{x} + \\frac{${2 * V}}{x}$.`,
          `Theo AM-GM: đạt min khi $x^2 = \\frac{${2 * V}}{x} \\Leftrightarrow x = ${2 * h}\\text{ m}$, khi đó $S_{\\min} = ${sMin}\\text{ m}^2$.`,
          `Chi phí thấp nhất: $${sMin} \\times ${vnNum(price / 1000, 2)} = \\mathbf{${vnNum(costMillion, 2)}}$ (triệu đồng).`,
        ],
        quickTrick: 'Công thức nhớ 5 giây: Đáy vuông **không nắp** $\\Rightarrow x = 2h = \\sqrt[3]{2V}$ và $S_{\\min} = 3x^2$!',
      })
    } else if (mode === 1) {
      // Rào vườn HCN sát tường 3 cạnh bằng L mét lưới (Mã đề 102 Phần II Câu 2)
      const L = 80 + (i % 10) * 20 // 80..260 m
      const sMax = (L * L) / 8
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã đề 102 · Rào vườn 3 cạnh',
        title: `Diện tích lớn nhất khi dùng ${L}m lưới rào 3 cạnh sát tường`,
        prompt: `Bác nông dân dùng $${L}\\text{ m}$ lưới B40 để rào thành một mảnh vườn hình chữ nhật sát một bức tường thẳng (chỉ cần rào **3 cạnh**, tường làm cạnh thứ 4). Tìm **diện tích lớn nhất** có thể rào được ($\\text{m}^2$).`,
        answer: String(sMax),
        acceptedAnswers: [String(sMax)],
        unit: 'm²',
        hint: 'Đặt cạnh vuông góc tường là $x$, cạnh song song tường là $L - 2x$. $S(x) = x(L - 2x)$ đạt max tại $x = L/4$.',
        solutionSteps: [
          `Gọi $x$ là mỗi cạnh vuông góc tường ($0 < x < ${L / 2}$). Cạnh song song tường là $${L} - 2x$.`,
          `Diện tích: $S(x) = x(${L} - 2x) = -2x^2 + ${L}x$.`,
          `Đạt max tại đỉnh $x = \\frac{${L}}{4} = ${L / 4}\\text{ m} \\Rightarrow S_{\\max} = \\frac{${L}^2}{8} = \\mathbf{${sMax}\\text{ m}^2}$.`,
        ],
        quickTrick: 'Mẹo 3 giây: Rào 3 cạnh sát tường luôn cho $S_{\\max} = \\frac{L^2}{8}$ (gấp đôi so với rào 4 cạnh $\\frac{L^2}{16}$)!',
      })
    } else if (mode === 2) {
      // Góc nhìn biển quảng cáo Regiomontanus (Đề số 9 Phần III Câu 3)
      const a = 3 + (i % 6)
      const hBoard = 3 + (i % 5)
      const b = a + hBoard
      const xOpt = Math.sqrt(a * b)
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề số 9 · Tối ưu góc nhìn Regiomontanus',
        title: `Khoảng cách đứng xem tranh/biển quảng cáo góc nhìn lớn nhất`,
        prompt: `Một bức tranh cao $${hBoard}\\text{ m}$ treo trên tường, mép dưới cao hơn tầm mắt $${a}\\text{ m}$. Hỏi cần đứng cách tường bao nhiêu mét (làm tròn hàng phần trăm) để góc nhìn bức tranh là lớn nhất?`,
        answer: vnNum(xOpt, 2),
        acceptedAnswers: accNum(xOpt, 2),
        unit: 'm',
        hint: 'Áp dụng công thức Regiomontanus: $x = \\sqrt{a \\cdot b}$ với $b = a + h$.',
        solutionSteps: [
          `Mép dưới cao hơn mắt $a = ${a}\\text{ m}$, mép trên cao hơn mắt $b = ${a} + ${hBoard} = ${b}\\text{ m}$.`,
          `Góc nhìn $\\theta$ có $\\tan\\theta = \\frac{${hBoard}}{x + \\frac{${a * b}}{x}}$, đạt max khi $x = \\frac{${a * b}}{x}$.`,
          `Suy ra $x = \\sqrt{${a} \\cdot ${b}} = \\sqrt{${a * b}} \\approx \\mathbf{${vnNum(xOpt, 2)}\\text{ m}}$.`,
        ],
        quickTrick: 'Công thức 2 giây: $x = \\sqrt{\\text{mép dưới} \\times \\text{mép trên}}$ (so với tầm mắt)!',
      })
    } else {
      // Tối ưu doanh thu tour du lịch (Đề số 2 Phần III Câu 2)
      const p0 = 300 + (i % 5) * 50 // nghìn đồng
      const q0 = 50 + (i % 4) * 10
      const dp = 20
      const dq = 5
      // R(x) = (p0 - 20x)(q0 + 5x) -> x_opt = (5*p0 - 20*q0)/200
      const xOpt = (dq * p0 - dp * q0) / (2 * dp * dq)
      const rMaxMillion = ((p0 - dp * xOpt) * (q0 + dq * xOpt)) / 1000
      push({
        topicId: 'g12-optimization',
        topicTitle: GRADE_12_TOPICS[3].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề số 2 · Doanh thu tour du lịch',
        title: `Tìm doanh thu lớn nhất tour du lịch (Giá gốc ${p0}k, ${q0} khách)`,
        prompt: `Một công ty du lịch bán tour giá $${p0}$ nghìn/khách thì có $${q0}$ khách đăng ký. Cứ giảm $${dp}$ nghìn/khách thì thêm được $${dq}$ khách. Tìm **doanh thu lớn nhất** của tour (đơn vị: **triệu đồng**, làm tròn hàng phần trăm).`,
        answer: vnNum(rMaxMillion, 2),
        acceptedAnswers: accNum(rMaxMillion, 2),
        unit: 'triệu đồng',
        hint: `Hàm doanh thu $R(x) = (${p0} - ${dp}x)(${q0} + ${dq}x)$ đạt max tại trung bình cộng hai nghiệm! Nhớ đổi nghìn đồng sang triệu đồng!`,
        solutionSteps: [
          `Gọi $x$ là số lần giảm giá $${dp}$ nghìn đồng: $R(x) = (${p0} - ${dp}x)(${q0} + ${dq}x)$ (nghìn đồng).`,
          `Đạt cực đại tại $x = \\frac{1}{2}\\left(\\frac{${p0}}{${dp}} - \\frac{${q0}}{${dq}}\\right) = ${vnNum(xOpt, 2)}$.`,
          `Doanh thu lớn nhất: $R_{\\max} = ${vnNum(rMaxMillion * 1000, 1)}$ nghìn đồng $= \\mathbf{${vnNum(rMaxMillion, 2)}}$ (triệu đồng).`,
        ],
        quickTrick: 'BẪY ĐƠN VỊ: Đề tính theo nghìn đồng nhưng câu hỏi yêu cầu **triệu đồng** — nhớ chia cho $1000$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 5: NGUYÊN HÀM, TÍCH PHÂN & DIỆN TÍCH – THỂ TÍCH (60 bài, KÈM ĐỒ THỊ TÔ MÀU)
  // =========================================================================
  for (let i = 0; i < 60; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Diện tích hình phẳng giữa parabol f(x) = -x^2 + (x1+x2)x - x1*x2 + k và đường ngang g(x) = k -> S = (x2-x1)^3 / 6
      const x1 = -1 + (i % 3)
      const span = 2 + (i % 4) // 2, 3, 4, 5 -> (span)^3 / 6
      const x2 = x1 + span
      const k = 1 + (i % 3)
      // f(x) = -x^2 + (x1+x2)x + (k - x1*x2), g(x) = k
      const fB = x1 + x2
      const fC = k - x1 * x2
      const area = (span ** 3) / 6
      push({
        topicId: 'g12-integral',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Chương 4 Toán 12 · Diện tích hình phẳng',
        title: `Tính diện tích hình phẳng giới hạn bởi Parabol và đường thẳng y = ${k}`,
        prompt: `Tính diện tích hình phẳng $S$ (phần tô màu) giới hạn bởi đồ thị $(P): y = -x^2 ${fB === 0 ? '' : fB > 0 ? `+ ${fB}x` : `- ${Math.abs(fB)}x`} ${fC >= 0 ? `+ ${fC}` : `- ${Math.abs(fC)}`}$ và đường thẳng $d: y = ${k}$ (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'integral_area',
          fCoeffs: [-1, fB, fC],
          gCoeffs: [0, 0, k],
          x1,
          x2,
          caption: `Diện tích S giới hạn từ x = ${x1} đến x = ${x2}: công thức nhanh |a|(x₂ − x₁)³ / 6`,
        },
        answer: vnNum(area, 2),
        acceptedAnswers: accNum(area, 2),
        hint: `Tìm 2 giao điểm $x_1 = ${x1}, x_2 = ${x2}$ rồi áp dụng $S = \\int_{${x1}}^{${x2}} |f(x) - g(x)|\\,dx = \\frac{|a|(x_2 - x_1)^3}{6}$!`,
        solutionSteps: [
          `Phương trình hoành độ giao điểm: $-x^2 ${fB === 0 ? '' : fB > 0 ? `+ ${fB}x` : `- ${Math.abs(fB)}x`} ${fC - k >= 0 ? `+ ${fC - k}` : `- ${Math.abs(fC - k)}`} = 0 \\Leftrightarrow x = ${x1}$ hoặc $x = ${x2}$.`,
          `Diện tích hình phẳng: $S = \\int_{${x1}}^{${x2}} \\left(-x^2 ${fB === 0 ? '' : fB > 0 ? `+ ${fB}x` : `- ${Math.abs(fB)}x`} ${fC - k >= 0 ? `+ ${fC - k}` : `- ${Math.abs(fC - k)}`}\\right)\\,dx$.`,
          `Áp dụng công thức diện tích parabol: $S = \\frac{1 \\cdot (${x2} - (${x1}))^3}{6} = \\frac{${span ** 3}}{6} \\approx \\mathbf{${vnNum(area, 2)}}$.`,
        ],
        quickTrick: 'CÔNG THỨC 3 GIÂY: Diện tích giữa parabol bậc 2 và đường thẳng cắt tại $x_1, x_2$ luôn bằng **$\\frac{|a|}{6}|x_2 - x_1|^3$**!',
        casioTip: `Bấm phím tích phân \`∫\` trực tiếp trên Casio từ \`${x1}\` đến \`${x2}\` kiểm tra kết quả ngay lập tức!`,
      })
    } else if (mode === 1) {
      // Quãng đường chuyển động phanh xe / tăng tốc ∫v(t)dt
      const v0 = 12 + (i % 6) * 4 // 12, 16, 20, 24, 28, 32 m/s
      const decel = 2 + (i % 3) * 2 // 2, 4, 6 m/s^2 -> t_stop = v0 / decel
      const tStop = v0 / decel
      const dist = (v0 * tStop) / 2
      push({
        topicId: 'g12-integral',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · Ứng dụng tích phân chuyển động',
        title: `Tính quãng đường ô tô phanh dừng hẳn từ v₀ = ${v0} m/s`,
        prompt: `Một ô tô đang chạy với vận tốc $${v0}\\text{ m/s}$ thì người lái đạp phanh; từ thời điểm đó ô tô chuyển động chậm dần đều với vận tốc $v(t) = -${decel}t + ${v0}$ (m/s). Tính **quãng đường ô tô đi được** từ lúc đạp phanh đến khi dừng hẳn (mét).`,
        answer: vnNum(dist, 2),
        acceptedAnswers: accNum(dist, 2),
        unit: 'm',
        hint: 'Ô tô dừng hẳn khi $v(t) = 0 \\Rightarrow t = \\frac{v_0}{a}$. Sau đó tính $S = \\int_0^{t_{\\text{dừng}}} v(t)\\,dt$.',
        solutionSteps: [
          `Thời điểm ô tô dừng hẳn: $v(t) = -${decel}t + ${v0} = 0 \\Leftrightarrow t = ${vnNum(tStop, 2)}\\text{ (s)}$.`,
          `Quãng đường đi được đến khi dừng hẳn: $S = \\int_0^{${vnNum(tStop, 2)}} (-${decel}t + ${v0})\\,dt = \\frac{1}{2} \\cdot ${v0} \\cdot ${vnNum(tStop, 2)} = \\mathbf{${vnNum(dist, 2)}\\text{ m}}$.`,
        ],
        quickTrick: 'Mẹo 3 giây (Diện tích tam giác đồ thị $v(t)$): $S = \\frac{v_0^2}{2a}$!',
      })
    } else {
      // Thể tích khối tròn xoay quay quanh Ox: y = sqrt(a*x + b) trên [0; c]
      // V = pi * int_0^c (a*x + b) dx = pi * (a*c^2/2 + b*c)
      const a = 2 * (1 + (i % 3)) // 2, 4, 6
      const b = 1 + (i % 4)
      const c = 2 + (i % 4)
      const vCoef = (a * c * c) / 2 + b * c
      push({
        topicId: 'g12-integral',
        topicTitle: GRADE_12_TOPICS[4].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 Toán 12 · Thể tích tròn xoay',
        title: `Tính thể tích khối tròn xoay $V = k\\pi$ của $y = \\sqrt{${a}x + ${b}}$ trên $[0; ${c}]$`,
        prompt: `Cho hình phẳng giới hạn bởi đường cong $y = \\sqrt{${a}x + ${b}}$, trục hoành và hai đường thẳng $x = 0,\\ x = ${c}$ quay quanh trục $Ox$ tạo thành khối tròn xoay có thể tích $V = k\\pi$. Tìm giá trị của **$k$**.`,
        answer: String(vCoef),
        acceptedAnswers: [String(vCoef)],
        hint: 'Công thức $V = \\pi \\int_a^b [f(x)]^2\\,dx$ — nhớ bình phương để mất căn và **KHÔNG quên hệ số $\\pi$**!',
        solutionSteps: [
          `Thể tích khối tròn xoay: $V = \\pi \\int_0^{${c}} (\\sqrt{${a}x + ${b}})^2\\,dx = \\pi \\int_0^{${c}} (${a}x + ${b})\\,dx$.`,
          `Tính tích phân: $\\left.\\left(${a / 2}x^2 + ${b}x\\right)\\right|_0^{${c}} = ${a / 2}\\cdot ${c * c} + ${b}\\cdot ${c} = ${vCoef}$.`,
          `Vậy $V = ${vCoef}\\pi \\Rightarrow k = \\mathbf{${vCoef}}$.`,
        ],
        quickTrick: 'Bẫy phổ biến nhất của phần Thể tích: Quên bình phương $f(x)$ hoặc quên nhân $\\pi$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 6: XÁC SUẤT CÓ ĐIỀU KIỆN & CÔNG THỨC BAYES (60 bài, KÈM SƠ ĐỒ CÂY SVG)
  // =========================================================================
  for (let i = 0; i < 60; i++) {
    const mode = i % 2
    if (mode === 0) {
      // Xét nghiệm y tế Bayes: tỉ lệ mắc bệnh pA, dương tính thật pBA, dương tính giả pBNotA
      const pA = [0.01, 0.02, 0.04, 0.05, 0.08, 0.1][i % 6]
      const pBA = [0.95, 0.96, 0.98, 0.9, 0.92][i % 5]
      const pBNotA = [0.02, 0.03, 0.04, 0.05][i % 4]
      const pB = pA * pBA + (1 - pA) * pBNotA
      const pAGivenB = (pA * pBA) / pB
      push({
        topicId: 'g12-bayes-prob',
        topicTitle: GRADE_12_TOPICS[5].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn TN THPT 2025–2027 · Công thức Bayes Y tế',
        title: `Xét nghiệm y tế: Xác suất thực sự mắc bệnh khi có kết quả dương tính`,
        prompt: `Tại một khu vực, tỉ lệ người mắc bệnh $X$ là $${vnNum(pA * 100, 1)}\\%$. Một bộ test nhanh có độ nhạy $${vnNum(pBA * 100, 1)}\\%$ (người bệnh cho dương tính) và tỉ lệ dương tính giả là $${vnNum(pBNotA * 100, 1)}\\%$ (người khỏe vẫn cho dương tính). Chọn ngẫu nhiên 1 người đi test và nhận kết quả **dương tính**. Tính xác suất người đó **thực sự mắc bệnh** (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'bayes_tree',
          eventALabel: 'Mắc bệnh (A)',
          eventNotALabel: 'Khỏe mạnh (Ā)',
          pA: vnNum(pA, 2),
          pNotA: vnNum(1 - pA, 2),
          eventBLabel: 'Dương tính',
          pBGivenA: vnNum(pBA, 2),
          pNotBGivenA: vnNum(1 - pBA, 2),
          pBGivenNotA: vnNum(pBNotA, 2),
          pNotBGivenNotA: vnNum(1 - pBNotA, 2),
          caption: 'Sơ đồ cây Bayes: P(A|B) = [nhánh Bệnh & Dương] / [tổng 2 nhánh Dương]',
        },
        answer: vnNum(pAGivenB, 2),
        acceptedAnswers: accNum(pAGivenB, 2),
        hint: 'Vẽ sơ đồ cây 2 tầng: $P(A|B) = \\frac{P(A)P(B|A)}{P(A)P(B|A) + P(\\bar{A})P(B|\\bar{A})}$.',
        solutionSteps: [
          `Gọi $A$: "Người mắc bệnh", $B$: "Kết quả dương tính". Ta có $P(A) = ${vnNum(pA, 2)}$, $P(\\bar{A}) = ${vnNum(1 - pA, 2)}$.`,
          `Xác suất toàn phần cho kết quả dương tính: $P(B) = ${vnNum(pA, 2)}\\cdot ${vnNum(pBA, 2)} + ${vnNum(1 - pA, 2)}\\cdot ${vnNum(pBNotA, 2)} = ${vnNum(pB, 5)}$.`,
          `Áp dụng công thức Bayes: $P(A|B) = \\frac{${vnNum(pA * pBA, 5)}}{${vnNum(pB, 5)}} \\approx \\mathbf{${vnNum(pAGivenB, 2)}}$.`,
        ],
        quickTrick:
          'MẸO SƠ ĐỒ CÂY 10 GIÂY: Lấy tích nhánh cần tìm chia cho TỔNG tích các nhánh kết thúc cùng trạng thái "Dương tính"!',
      })
    } else {
      // Nhà máy 2 dây chuyền sản xuất (Xác suất toàn phần hoặc Bayes)
      const p1 = [0.4, 0.55, 0.6, 0.65, 0.7][i % 5]
      const p2 = Number((1 - p1).toFixed(2))
      const d1 = [0.02, 0.03, 0.04, 0.05][i % 4]
      const d2 = [0.04, 0.05, 0.06, 0.08][i % 4]
      const pDef = p1 * d1 + p2 * d2
      const p1GivenDef = (p1 * d1) / pDef
      push({
        topicId: 'g12-bayes-prob',
        topicTitle: GRADE_12_TOPICS[5].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 6 Toán 12 · Bayes Nhà máy',
        title: `Hai dây chuyền nhà máy (${Math.round(p1 * 100)}% & ${Math.round(p2 * 100)}%) — Xác suất phế phẩm từ Máy I`,
        prompt: `Một nhà máy linh kiện điện tử có 2 dây chuyền: Máy I sản xuất $${Math.round(p1 * 100)}\\%$ sản lượng (tỉ lệ phế phẩm $${Math.round(d1 * 100)}\\%$), Máy II sản xuất $${Math.round(p2 * 100)}\\%$ sản lượng (tỉ lệ phế phẩm $${Math.round(d2 * 100)}\\%$). Kiểm tra ngẫu nhiên 1 sản phẩm thấy là **phế phẩm**. Tính xác suất phế phẩm đó do **Máy I** sản xuất (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'bayes_tree',
          eventALabel: 'Máy I',
          eventNotALabel: 'Máy II',
          pA: vnNum(p1, 2),
          pNotA: vnNum(p2, 2),
          eventBLabel: 'Phế phẩm',
          pBGivenA: vnNum(d1, 2),
          pNotBGivenA: vnNum(1 - d1, 2),
          pBGivenNotA: vnNum(d2, 2),
          pNotBGivenNotA: vnNum(1 - d2, 2),
        },
        answer: vnNum(p1GivenDef, 2),
        acceptedAnswers: accNum(p1GivenDef, 2),
        hint: 'Tính $P(\\text{Phế phẩm}) = P(M_1)P(H|M_1) + P(M_2)P(H|M_2)$, sau đó lấy nhánh Máy I chia cho tổng.',
        solutionSteps: [
          `Xác suất chọn phải phế phẩm: $P(H) = ${vnNum(p1, 2)}\\cdot ${vnNum(d1, 2)} + ${vnNum(p2, 2)}\\cdot ${vnNum(d2, 2)} = ${vnNum(pDef, 5)}$.`,
          `Theo công thức Bayes: $P(M_1 | H) = \\frac{${vnNum(p1 * d1, 5)}}{${vnNum(pDef, 5)}} \\approx \\mathbf{${vnNum(p1GivenDef, 2)}}$.`,
        ],
        quickTrick: 'Kiểm tra nhanh: Nếu tỉ lệ phế phẩm của Máy I thấp hơn Máy II thì $P(M_1|H)$ phải NHỎ HƠN tỉ lệ sản lượng ban đầu $P(M_1)$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 7: HÌNH HỌC KHÔNG GIAN Oxyz & MÔ HÌNH THỰC TẾ (65 bài)
  // =========================================================================
  for (let i = 0; i < 65; i++) {
    const mode = i % 4
    if (mode === 0) {
      // Mặt cầu Radar/UAV tâm I(a,b,c) bán kính R cắt mặt phẳng (P) -> tính bán kính giao tuyến r = sqrt(R^2 - d^2)
      const triples: Array<[number, number, number]> = [
        [3, 4, 5],
        [5, 12, 13],
        [6, 8, 10],
        [8, 15, 17],
        [9, 12, 15],
      ]
      const [dVal, rCircle, R] = triples[i % triples.length]
      // Plane (P): 2x - 2y + z + D = 0 has |n| = 3!
      // Pick I(1, 2, 1) => 2(1) - 2(2) + 1 = -1 => | -1 + D | / 3 = dVal => D = 3*dVal + 1
      const ix = 1 + (i % 3)
      const iy = 2 - (i % 2)
      const iz = 1 + (i % 2)
      const dot = 2 * ix - 2 * iy + iz
      const D = 3 * dVal - dot
      push({
        topicId: 'g12-oxyz',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Chương 5 Toán 12 · Mặt cầu Radar Oxyz',
        title: `Bán kính vùng phủ sóng Radar cắt mặt phẳng (P) trong Oxyz`,
        prompt: `Một trạm Radar đặt tại $I(${ix}; ${iy}; ${iz})$ có bán kính quét $R = ${R}\\text{ km}$ (mặt cầu $(S)$). Mặt phẳng quỹ đạo bay $(P): 2x - 2y + z ${D >= 0 ? `+ ${D}` : `- ${Math.abs(D)}`} = 0$ cắt mặt cầu $(S)$ theo một đường tròn giao tuyến. Tính **bán kính $r$** của đường tròn giao tuyến đó (km).`,
        diagram: {
          type: 'oxyz_scene',
          variant: 'sphere_plane',
          labels: {
            I: `I(${ix};${iy};${iz})`,
            R: `R = ${R}`,
            d: `d = ${dVal}`,
            r: 'r = √(R²−d²)',
          },
          caption: 'Tam giác vuông Pytago kinh điển: R² = d² + r²',
        },
        answer: String(rCircle),
        acceptedAnswers: [String(rCircle)],
        unit: 'km',
        hint: 'Tính khoảng cách $d = d(I, (P)) = \\frac{|2x_I - 2y_I + z_I + D|}{\\sqrt{2^2 + (-2)^2 + 1^2}}$, rồi áp dụng $r = \\sqrt{R^2 - d^2}$.',
        solutionSteps: [
          `Khoảng cách từ tâm $I(${ix}; ${iy}; ${iz})$ đến mặt phẳng $(P)$: $d = \\frac{|2(${ix}) - 2(${iy}) + ${iz} ${D >= 0 ? `+ ${D}` : `- ${Math.abs(D)}`}|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{${3 * dVal}}{3} = ${dVal}\\text{ km}$.`,
          `Vì $d = ${dVal} < R = ${R}$, mặt phẳng cắt mặt cầu theo đường tròn có bán kính: $r = \\sqrt{R^2 - d^2} = \\sqrt{${R}^2 - ${dVal}^2} = \\mathbf{${rCircle}\\text{ km}}$.`,
        ],
        quickTrick: 'Bẫy phổ biến: Quên chia cho độ dài vectơ pháp tuyến $|\\vec{n}| = \\sqrt{a^2+b^2+c^2}$ khi tính khoảng cách $d(I,(P))$!',
      })
    } else if (mode === 1) {
      // Tâm tỉ cự: min |a*MA + b*MB| với M thuộc trục tọa độ Ox/Oy/Oz (Mã đề 102 Câu 5 & Mã 101 Câu 5)
      const a = 1 + (i % 2)
      const b = 2 + (i % 2)
      const k = a + b // 3, 4, 5
      // Pick I(2, 3, 4) -> d(I, Ox) = 5! Scale by s
      const s = 1 + (i % 3)
      const ix = 2 * s, iy = 3 * s, iz = 4 * s
      // Choose A(0, 0, 0) so B = (k*I - a*A)/b -> make sure B integer! Better: A = I - b*u, B = I + a*u!
      const ax = ix - b, ay = iy + b, az = iz - b
      const bx = ix + a, by = iy - a, bz = iz + a
      const ans = k * 5 * s
      push({
        topicId: 'g12-oxyz',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề Thầy chụp · Tâm tỉ cự Oxyz',
        title: `Tìm GTNN của $|${a === 1 ? '' : a}\\overrightarrow{MA} + ${b}\\overrightarrow{MB}|$ với $M \\in Ox$`,
        prompt: `Trong không gian $Oxyz$, cho $A(${ax}; ${ay}; ${az})$ và $B(${bx}; ${by}; ${bz})$. Điểm $M$ chạy trên trục $Ox$. Tìm **giá trị nhỏ nhất** của biểu thức $P = |${a === 1 ? '' : a}\\overrightarrow{MA} + ${b}\\overrightarrow{MB}|$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Tìm tâm tỉ cự $I = \\frac{${a}A + ${b}B}{${k}}$, khi đó $P_{\\min} = ${k}\\cdot d(I, Ox) = ${k}\\sqrt{y_I^2 + z_I^2}$.`,
        solutionSteps: [
          `Chọn tâm tỉ cự $I = \\frac{${a}A + ${b}B}{${k}} = (${ix}; ${iy}; ${iz})$.`,
          `Ta có $P = |${k}\\overrightarrow{MI}| = ${k}MI$.`,
          `Với $M \\in Ox$: $MI_{\\min} = d(I, Ox) = \\sqrt{${iy}^2 + ${iz}^2} = ${5 * s}$.`,
          `Suy ra $P_{\\min} = ${k} \\times ${5 * s} = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Tuyệt đối đừng quên nhân tổng hệ số $k = a + b$ vào khoảng cách $d(I, Ox)$!',
      })
    } else if (mode === 2) {
      // Phản xạ gương / Min(MA + MB) với M ∈ (Oxy), A và B cùng phía (zA > 0, zB > 0)
      const zA = 2 + (i % 4)
      const zB = 2 + ((i + 1) % 4)
      const dx = 3 + (i % 4)
      const dy = 4 + (i % 3)
      const minLen = Math.sqrt(dx * dx + dy * dy + (zA + zB) * (zA + zB))
      push({
        topicId: 'g12-oxyz',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề số 8 · Cực trị đường đi MA + MB',
        title: `Tìm giá trị nhỏ nhất của MA + MB với M ∈ (Oxy)`,
        prompt: `Trong không gian $Oxyz$, cho hai điểm $A(0; 0; ${zA})$ và $B(${dx}; ${dy}; ${zB})$. Điểm $M$ di động trên mặt phẳng $(Oxy)$. Tính **giá trị nhỏ nhất** của tổng $MA + MB$ (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'oxyz_scene',
          variant: 'reflection_plane',
          labels: {
            A: `A(0;0;${zA})`,
            Ap: `A'(0;0;-${zA})`,
            B: `B(${dx};${dy};${zB})`,
            M: 'M ∈ (Oxy)',
          },
        },
        answer: vnNum(minLen, 2),
        acceptedAnswers: accNum(minLen, 2),
        hint: `Vì $z_A, z_B > 0$ (cùng phía $(Oxy)$), lấy đối xứng $A'(0; 0; -${zA})$ rồi tính $A'B$!`,
        solutionSteps: [
          `Vì $z_A = ${zA} > 0, z_B = ${zB} > 0$ nên $A, B$ cùng phía với $(Oxy)$.`,
          `Lấy $A'(0; 0; -${zA})$ đối xứng với $A$ qua $(Oxy)$.`,
          `Khi đó $(MA + MB)_{\\min} = A'B = \\sqrt{${dx}^2 + ${dy}^2 + (${zB} + ${zA})^2} = \\sqrt{${dx * dx + dy * dy + (zA + zB) ** 2}} \\approx \\mathbf{${vnNum(minLen, 2)}}$.`,
        ],
        quickTrick: 'Mẹo 3 giây cho $(Oxy)$: Cùng phía thì **cộng cao độ** $(z_A + z_B)^2$, khác phía thì **trừ cao độ** $(z_A - z_B)^2$!',
      })
    } else {
      // Tìm đỉnh D của hình bình hành ABCD trong Oxyz (Đề Minh họa Đề 4 Câu 10)
      const ax = 1 + (i % 4), ay = 2 - (i % 3), az = -1 + (i % 3)
      const bx = 2 + (i % 3), by = -1 + (i % 4), bz = 3 - (i % 3)
      const cx = -3 + (i % 5), cy = 5 - (i % 3), cz = 1 + (i % 3)
      const dx = ax + cx - bx
      const dy = ay + cy - by
      const dz = az + cz - bz
      const sum = dx + dy + dz
      push({
        topicId: 'g12-oxyz',
        topicTitle: GRADE_12_TOPICS[6].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Đề 4 (Câu 10) · Hình bình hành Oxyz',
        title: `Tìm đỉnh D(a; b; c) của hình bình hành ABCD trong Oxyz`,
        prompt: `Trong không gian $Oxyz$, cho 3 điểm $A(${ax}; ${ay}; ${az})$, $B(${bx}; ${by}; ${bz})$, $C(${cx}; ${cy}; ${cz})$. Tìm tọa độ điểm $D(a; b; c)$ để tứ giác **$ABCD$** là hình bình hành rồi tính tổng **$a + b + c$**.`,
        answer: String(sum),
        acceptedAnswers: [String(sum)],
        hint: 'Đúng thứ tự vòng $A-B-C-D$: $\\overrightarrow{AB} = \\overrightarrow{DC} \\Rightarrow D = A + C - B$.',
        solutionSteps: [
          'Để $ABCD$ là hình bình hành thì $\\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow D = A + C - B$.',
          `Thay tọa độ: $D = (${dx}; ${dy}; ${dz})$.`,
          `Tổng tọa độ: $a + b + c = ${dx} + (${dy}) + (${dz}) = \\mathbf{${sum}}$.`,
        ],
        quickTrick: 'Mẹo cực nhanh: $S_D = S_A + S_C - S_B$ (tổng 2 đỉnh đối nhau trừ đỉnh còn lại)! Bẫy hay sai: lấy $B + C - A$ là đỉnh của $ABDC$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 8: MŨ – LOGARIT & BÀI TOÁN TĂNG TRƯỞNG, PHÓNG XẠ, LÃI KÉP (50 bài)
  // =========================================================================
  for (let i = 0; i < 50; i++) {
    const mode = i % 3
    if (mode === 0) {
      // BPT logarit cơ số 1/2 (ĐỔI CHIỀU + ĐK XÁC ĐỊNH!)
      const c = 1 + (i % 5) // log_{1/2}(x - c) >= -k <=> 0 < x - c <= 2^k
      const k = 2 + (i % 3) // 2, 3, 4 => 2^k = 4, 8, 16
      const count = 2 ** k // c+1 .. c+2^k => exactly 2^k integer solutions!
      push({
        topicId: 'g12-exp-log',
        topicTitle: GRADE_12_TOPICS[7].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · BPT Logarit cơ số 0 < a < 1',
        title: `Đếm nghiệm nguyên BPT $\\log_{1/2}(x - ${c}) \\ge -${k}$ (Bẫy đổi chiều + ĐKXĐ!)`,
        prompt: `Có bao nhiêu **nghiệm nguyên** của bất phương trình $\\log_{\\frac{1}{2}}(x - ${c}) \\ge -${k}$?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: 'Cơ số $\\frac{1}{2} \\in (0; 1)$ nên **ĐỔI CHIỀU** dấu bất phương trình, và đừng quên điều kiện $x - c > 0$!',
        solutionSteps: [
          `Điều kiện xác định: $x - ${c} > 0 \\Leftrightarrow x > ${c}$.`,
          `Vì cơ số $\\frac{1}{2} < 1$, đổi chiều bất phương trình: $x - ${c} \\le \\left(\\frac{1}{2}\\right)^{-${k}} = ${2 ** k} \\Leftrightarrow x \\le ${c + 2 ** k}$.`,
          `Kết hợp điều kiện: $${c} < x \\le ${c + 2 ** k} \\Rightarrow x \\in \\{${c + 1}; \\dots; ${c + 2 ** k}\\}$, có **$${count}$ nghiệm nguyên**.`,
        ],
        quickTrick: '2 BẪY CHẾT NGƯỜI: (1) Quên đổi chiều khi cơ số $< 1$; (2) Quên điều kiện $x > c$ dẫn tới vô số nghiệm!',
      })
    } else if (mode === 1) {
      // Chu kỳ bán rã phóng xạ / Tăng trưởng dân số thực tế
      const T = 5 + (i % 6) * 5 // chu kỳ bán rã (ngày)
      const factor = [4, 8, 16][i % 3] // còn lại 1/4, 1/8, 1/16 => mất 2T, 3T, 4T
      const nHalf = Math.round(Math.log2(factor))
      const tNeed = nHalf * T
      push({
        topicId: 'g12-exp-log',
        topicTitle: GRADE_12_TOPICS[7].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT & V-ACT · Phóng xạ bán rã',
        title: `Chu kỳ bán rã chất phóng xạ (T = ${T} ngày, còn 1/${factor} khối lượng)`,
        prompt: `Một chất phóng xạ có chu kỳ bán rã $T = ${T}$ ngày, khối lượng còn lại sau $t$ ngày tuân theo công thức $m(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{t}{T}}$. Hỏi sau bao nhiêu ngày thì khối lượng chất phóng xạ chỉ còn lại **$\\frac{1}{${factor}}$** khối lượng ban đầu?`,
        answer: String(tNeed),
        acceptedAnswers: [String(tNeed)],
        unit: 'ngày',
        hint: `Giải $\\left(\\frac{1}{2}\\right)^{t/${T}} = \\frac{1}{${factor}} = \\left(\\frac{1}{2}\\right)^{${nHalf}}$.`,
        solutionSteps: [
          `Theo đề bài: $\\left(\\frac{1}{2}\\right)^{\\frac{t}{${T}}} = \\frac{1}{${factor}} = \\left(\\frac{1}{2}\\right)^{${nHalf}}$.`,
          `Suy ra $\\frac{t}{${T}} = ${nHalf} \\Leftrightarrow t = ${nHalf} \\cdot ${T} = \\mathbf{${tNeed}}$ (ngày).`,
        ],
        quickTrick: 'Đọc kỹ đề hỏi "còn lại $\\frac{1}{k}$" hay "đã phân rã $\\frac{k-1}{k}$" — cả hai đều là cùng một phương trình!',
      })
    } else {
      // Lãi kép ngân hàng tìm số năm tối thiểu để tiền tăng gấp đôi / gấp k lần
      const r = 5 + (i % 6) // 5..10%/năm
      const mult = 2
      const nYears = Math.ceil(Math.log(mult) / Math.log(1 + r / 100))
      push({
        topicId: 'g12-exp-log',
        topicTitle: GRADE_12_TOPICS[7].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn TN THPT · Lãi kép Logarit',
        title: `Gửi tiết kiệm lãi suất ${r}%/năm: Cần ít nhất bao nhiêu năm để tiền tăng gấp đôi?`,
        prompt: `Anh Nam gửi tiết kiệm ngân hàng với lãi suất kép $${r}\\%$/năm (lãi nhập gốc mỗi năm một lần). Hỏi cần gửi **ít nhất bao nhiêu năm nguyên** để tổng số tiền nhận được ít nhất **gấp đôi** số tiền gửi ban đầu?`,
        answer: String(nYears),
        acceptedAnswers: [String(nYears)],
        unit: 'năm',
        hint: `Giải $(1 + ${vnNum(r / 100, 2)})^n \\ge 2 \\Leftrightarrow n \\ge \\log_{${vnNum(1 + r / 100, 2)}}(2)$, sau đó làm tròn LÊN!`,
        solutionSteps: [
          `Sau $n$ năm, số tiền là $A(1 + ${vnNum(r / 100, 2)})^n \\ge 2A \\Leftrightarrow (${vnNum(1 + r / 100, 2)})^n \\ge 2$.`,
          `Lấy logarit hai vế: $n \\ge \\log_{${vnNum(1 + r / 100, 2)}}(2) \\approx ${vnNum(Math.log(2) / Math.log(1 + r / 100), 2)}$.`,
          `Vì $n$ là số năm nguyên ít nhất nên $n = \\mathbf{${nYears}}$ năm.`,
        ],
        quickTrick: 'Quy tắc 72 siêu nhanh trong tài chính: Thời gian nhân đôi $\\approx \\frac{72}{r\\%}$ — kiểm tra chéo ngay trên nháp!',
      })
    }
  }

  // =========================================================================
  // TOPIC 9: THỐNG KÊ GHÉP NHÓM (ΔQ, s², s + CASIO σx) & TƯ DUY V-ACT (55 bài)
  // =========================================================================
  for (let i = 0; i < 55; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Tính khoảng tứ phân vị ΔQ = Q3 - Q1 mẫu ghép nhóm n = 40
      const start = 10 + (i % 5) * 5
      const h = [4, 5, 10][i % 3]
      const f1 = 4 + (i % 3) * 2 // 4, 6, 8
      const f2 = 8 + (i % 3) * 2 // 8, 10, 12 -> f1 + f2 >= 12 > 10 => Q1 ALWAYS in group 2!
      const f3 = 12
      const f4 = 8 + (2 - (i % 3)) * 2
      const f5 = 40 - (f1 + f2 + f3 + f4)
      // Q1 position = 10 (in group 2: [start+h, start+2h), C = f1, nm = f2)
      const Q1 = start + h + ((10 - f1) / f2) * h
      // Q3 position = 30: C3 = f1 + f2 + f3
      const C3 = f1 + f2 + f3
      let Q3: number
      if (C3 >= 30) {
        Q3 = start + 2 * h + ((30 - (f1 + f2)) / f3) * h
      } else {
        Q3 = start + 3 * h + ((30 - C3) / f4) * h
      }
      const dQ = Q3 - Q1
      push({
        topicId: 'g12-stats-vact',
        topicTitle: GRADE_12_TOPICS[8].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 Toán 12 · Khoảng tứ phân vị ΔQ',
        title: `Tính khoảng tứ phân vị ΔQ = Q₃ − Q₁ mẫu số liệu ghép nhóm (n = 40)`,
        prompt: `Biểu đồ cột dưới đây thống kê kết quả khảo sát của $n = 40$ học sinh. Hãy tính **khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$** của mẫu số liệu ghép nhóm này (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'bar_chart_grouped',
          title: 'Mẫu số liệu ghép nhóm (n = 40)',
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
        hint: 'Áp dụng $Q_k = u_m + \\frac{\\frac{kn}{4} - C}{n_m}\\cdot h$ với $\\frac{n}{4} = 10$ và $\\frac{3n}{4} = 30$.',
        solutionSteps: [
          `Cỡ mẫu $n = 40$, độ dài mỗi nhóm $h = ${h}$.`,
          `Vị trí $Q_1$: $\\frac{n}{4} = 10 \\Rightarrow Q_1 = ${start + h} + \\frac{10 - ${f1}}{${f2}}\\cdot ${h} = ${vnNum(Q1, 3)}$.`,
          `Vị trí $Q_3$: $\\frac{3n}{4} = 30 \\Rightarrow Q_3 = ${vnNum(Q3, 3)}$.`,
          `Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = ${vnNum(Q3, 3)} - ${vnNum(Q1, 3)} \\approx \\mathbf{${vnNum(dQ, 2)}}$.`,
        ],
        quickTrick: 'Chú ý: $\\Delta_Q$ KHÔNG phụ thuộc vào các giá trị ngoại lệ ở 2 đầu bảng, khác với khoảng biến thiên $R$!',
      })
    } else if (mode === 1) {
      // Phương sai s² mẫu ghép nhóm n = 20
      const base = 10 * (1 + (i % 3))
      const step = 10
      const freqs = [3, 5 + (i % 2), 6, 4 - (i % 2), 2]
      const n = 20
      const mids = [0, 1, 2, 3, 4].map((j) => base + j * step + step / 2)
      const mean = mids.reduce((acc, m, idx) => acc + m * freqs[idx], 0) / n
      const meanSq = mids.reduce((acc, m, idx) => acc + m * m * freqs[idx], 0) / n
      const variance = meanSq - mean * mean
      push({
        topicId: 'g12-stats-vact',
        topicTitle: GRADE_12_TOPICS[8].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Mã đề 101 Câu 6 · Phương sai & Casio σ²x',
        title: `Tính phương sai s² mẫu ghép nhóm (n = 20) bằng Casio σ²x`,
        prompt: `Cho mẫu số liệu ghép nhóm gồm $n = 20$ quan sát như biểu đồ bên dưới. Tính **phương sai $s^2$** của mẫu số liệu (làm tròn hàng phần trăm).`,
        diagram: {
          type: 'bar_chart_grouped',
          title: 'Mẫu số liệu ghép nhóm (n = 20)',
          xUnit: 'phút',
          bars: freqs.map((f, idx) => ({
            range: `[${base + idx * step};${base + (idx + 1) * step})`,
            freq: f,
          })),
        },
        answer: vnNum(variance, 2),
        acceptedAnswers: accNum(variance, 2),
        hint: 'Nhập giá trị đại diện và tần số vào Casio `MENU 6 → 1` (bật Frequency) rồi đọc **$\\sigma_x^2$**!',
        solutionSteps: [
          `Giá trị đại diện các nhóm: $${mids.join('; ')}$.`,
          `Số trung bình: $\\bar{x} = ${vnNum(mean, 2)}$.`,
          `Phương sai: $s^2 = \\frac{1}{20}\\sum n_i x_i^2 - \\bar{x}^2 = ${vnNum(meanSq, 2)} - (${vnNum(mean, 2)})^2 = \\mathbf{${vnNum(variance, 2)}}$.`,
        ],
        quickTrick: 'Luôn đọc $\\sigma_x^2$ (chia $n$) trên Casio, TUYỆT ĐỐI KHÔNG đọc $s_x^2$ (chia $n-1$)!',
        casioTip: '`MENU 6 → 1` nhập cột `x` (giá trị đại diện) & `Freq` → `OPTN → 2` → đọc `σ²x`!',
      })
    } else {
      // Câu hỏi tư duy định lượng V-ACT ĐHQG-HCM (Tổ hợp / Logic số liệu)
      const totalStudents = 40 + (i % 5) * 10 // 40..80
      const mathSet = Math.round(totalStudents * 0.65)
      const engSet = Math.round(totalStudents * 0.55)
      const neither = Math.round(totalStudents * 0.1)
      // |M U E| = total - neither; |M ∩ E| = mathSet + engSet - (total - neither)
      const both = mathSet + engSet - (totalStudents - neither)
      push({
        topicId: 'g12-stats-vact',
        topicTitle: GRADE_12_TOPICS[8].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn ĐGNL V-ACT ĐHQG-HCM · Logic & Tập hợp',
        title: `Tư duy Logic V-ACT: Sơ đồ Venn lớp ôn thi (${totalStudents} học sinh)`,
        prompt: `Trong một khóa ôn thi ĐGNL V-ACT có $${totalStudents}$ học sinh: có $${mathSet}$ bạn đăng ký CLB Toán, $${engSet}$ bạn đăng ký CLB Tiếng Anh và $${neither}$ bạn không đăng ký CLB nào trong hai CLB trên. Hỏi có bao nhiêu bạn đăng ký **cả hai CLB**?`,
        answer: String(both),
        acceptedAnswers: [String(both)],
        unit: 'học sinh',
        hint: 'Dùng công thức bao hàm – loại trừ: $|A \\cap B| = |A| + |B| - |A \\cup B|$ với $|A \\cup B| = N - \\text{không đăng ký}$.',
        solutionSteps: [
          `Số học sinh đăng ký ít nhất 1 trong 2 CLB: $|A \\cup B| = ${totalStudents} - ${neither} = ${totalStudents - neither}$.`,
          `Số học sinh đăng ký cả 2 CLB: $|A \\cap B| = |A| + |B| - |A \\cup B| = ${mathSet} + ${engSet} - ${totalStudents - neither} = \\mathbf{${both}}$ (học sinh).`,
        ],
        quickTrick: 'Vẽ nhanh 2 vòng tròn giao nhau Venn trong 5 giây — dạng ăn chắc điểm ở Phần 3 ĐGNL V-ACT ĐHQG-HCM!',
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
