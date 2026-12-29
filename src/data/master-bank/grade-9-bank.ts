import type { MasterProblem, MasterTopicMeta } from '@/types/master-bank'

export const GRADE_9_TOPICS: MasterTopicMeta[] = [
  {
    id: 'g9-hcm-real',
    grade: 9,
    title: 'Đề thật TS10 TP.HCM (2023–2026) & Thực tế trọng điểm',
    shortLabel: '⭐ Đề thật TP.HCM',
    badge: '100 bài · Trọng tâm số 1',
    description:
      'Tuyển tập bài toán thực tế chuẩn đề chính thức Sở GD-ĐT TP.HCM: thuê pin xe máy điện, khu vườn lối đi, hộp bóng tennis, hóa đơn nước SAWACO & điện EVN, Metro số 1, giảm giá kép, lãi kép.',
  },
  {
    id: 'g9-parabola',
    grade: 9,
    title: 'Bài 1 · Parabol y = ax² & Tương giao đường thẳng (d)',
    shortLabel: 'Bài 1 · Parabol',
    badge: '110 bài · 1,5đ',
    description:
      'Vẽ đồ thị, tìm điểm thuộc (P) thỏa điều kiện tung độ/hoành độ, tọa độ giao điểm (P) với (d) và tính diện tích tam giác OAB kèm đồ thị SVG.',
  },
  {
    id: 'g9-viete',
    grade: 9,
    title: 'Bài 2 · PT bậc hai & Viète (Đối xứng + Hạ bậc + Tham số m)',
    shortLabel: 'Bài 2 · Viète',
    badge: '130 bài · 1,0đ',
    description:
      'Không giải PT tính biểu thức đối xứng, tổng lập phương, kỹ thuật hạ bậc không đối xứng chuẩn TP.HCM và biện luận tham số m.',
  },
  {
    id: 'g9-stat-prob',
    grade: 9,
    title: 'Bài 3 · Thống kê & Xác suất thực tế',
    shortLabel: 'Bài 3 · Xác suất',
    badge: '100 bài · 1,0đ',
    description:
      'Đọc bảng tần số, biểu đồ cột/tròn, tính tần số tương đối, xác suất cổ điển, biến cố đối và gieo 2 xúc xắc.',
  },
  {
    id: 'g9-expr-opt',
    grade: 9,
    title: 'Bài 4 · Biểu thức thực tế theo x & Tối ưu diện tích',
    shortLabel: 'Bài 4 · Biểu thức x',
    badge: '110 bài · 1,5đ',
    description:
      'Lập công thức diện tích/chi phí theo ẩn x (mảnh vườn lối đi, gấp hộp không nắp, mở rộng đất) và tối ưu doanh thu hàm bậc hai.',
  },
  {
    id: 'g9-solid-trig',
    grade: 9,
    title: 'Bài 5 · Hình học thực tế (Góc nâng–hạ, Trụ–Nón–Cầu, Quạt tròn)',
    shortLabel: 'Bài 5 · Hình thực tế',
    badge: '120 bài · 1,0đ',
    description:
      'Đo chiều cao công trình bằng 2 góc nâng, hộp bóng tennis, thả bi cầu dâng mực nước, hình nón, hình quạt tròn và vành khăn.',
  },
  {
    id: 'g9-system-ineq',
    grade: 9,
    title: 'Bài 6 · Hệ phương trình & BPT thực tế (Chuyển động, Năng suất)',
    shortLabel: 'Bài 6 · Hệ PT & BPT',
    badge: '110 bài · 1,0đ',
    description:
      'Năng suất làm chung–làm riêng, ca nô xuôi ngược dòng sông Sài Gòn, bài toán vượt mức %, chuyển động gặp nhau và BPT dự trù chi phí.',
  },
  {
    id: 'g9-circle-geom',
    grade: 9,
    title: 'Bài 7 · Hình học phẳng Đường tròn (Tứ giác nội tiếp & Bài 7c)',
    shortLabel: 'Bài 7 · Hình tròn',
    badge: '110 bài · 3,0đ',
    description:
      '7 mô hình kinh điển TP.HCM: trực tâm H, 2 tiếp tuyến cắt cát tuyến, hệ thức tích MA² = MH·MO = MC·MD và tính độ dài/diện tích.',
  },
  {
    id: 'g9-radicals',
    grade: 9,
    title: 'Căn bậc hai – Căn bậc ba & Rút gọn nâng cao',
    shortLabel: 'Căn thức & Rút gọn',
    badge: '80 bài',
    description:
      'Trục căn thức, hằng đẳng thức √(A²) = |A|, tách căn kép, tìm x nguyên để biểu thức nguyên và giải PT chứa căn.',
  },
  {
    id: 'g9-ineq-func',
    grade: 9,
    title: 'BĐT AM-GM, BPT bậc nhất & Hệ thức lượng Tam giác vuông',
    shortLabel: 'BĐT & Hệ thức lượng',
    badge: '80 bài · Nền tảng + VDC',
    description:
      'Tìm GTNN/GTLN bằng bất đẳng thức Cauchy, giải bất phương trình thực tế và tính cạnh/góc tam giác vuông.',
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

function buildGrade9Bank(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    const code = `L9-${String(seq).padStart(4, '0')}`
    list.push({
      id: `mb-g9-${seq}`,
      code,
      grade: 9,
      ...item,
    })
    seq++
  }

  // =========================================================================
  // TOPIC 1: ĐỀ THẬT TS10 TP.HCM (2023–2026) & THỰC TẾ TRỌNG ĐIỂM (100 bài)
  // =========================================================================
  const realFlagships: Array<Omit<MasterProblem, 'id' | 'code' | 'grade'>> = [
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2024',
      title: 'Chọn gói thuê pin xe máy điện (Linh hoạt vs Cố định)',
      prompt:
        'Hãng xe máy điện cung cấp 2 gói thuê pin/tháng: **Gói linh hoạt** phí cố định $220\\,000$ đồng cho tối đa $400\\text{ km}$, mỗi km vượt mức tính $450$ đồng. **Gói cố định** phí $350\\,000$ đồng không giới hạn số km. Hỏi mỗi tháng anh Minh phải đi **ít nhất bao nhiêu km** (số nguyên nhỏ nhất) thì chọn **Gói cố định** có lợi hơn Gói linh hoạt?',
      answer: '689',
      acceptedAnswers: ['689', '689 km'],
      unit: 'km',
      hint: 'Gọi $x$ (km, $x > 400$) là quãng đường đi trong tháng. Giải bất phương trình $220\\,000 + 450(x - 400) > 350\\,000$.',
      solutionSteps: [
        'Gọi $x$ (km) là quãng đường anh Minh đi trong tháng ($x > 400$).',
        'Chi phí Gói linh hoạt: $C_1(x) = 220\\,000 + 450(x - 400)$ (đồng).',
        'Để Gói cố định có lợi hơn thì $C_1(x) > 350\\,000 \\Leftrightarrow 450(x - 400) > 130\\,000$.',
        'Chia hai vế cho $450$: $x - 400 > \\frac{130\\,000}{450} \\approx 288{,}89 \\Rightarrow x > 688{,}89$.',
        'Vì $x$ là số nguyên nhỏ nhất nên anh Minh cần đi ít nhất **$689\\text{ km}$**.',
      ],
      quickTrick:
        'Mẹo 15 giây: Lấy phần chênh lệch giá gói ($350\\,000 - 220\\,000 = 130\\,000$) chia đơn giá vượt mức ($450$) rồi cộng $400$ km miễn phí $\\Rightarrow 688{,}89$, làm tròn LÊN là $689$. Bẫy: quên cộng $400$ km ban đầu!',
      casioTip: 'Bấm thẳng `(350000 - 220000) / 450 + 400` rồi làm tròn lên số nguyên kế tiếp.',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2024',
      title: 'Khu vườn hình chữ nhật chừa lối đi 2m xung quanh',
      prompt:
        'Một khu vườn hình chữ nhật có chiều dài gấp đôi chiều rộng ($2x$ và $x$, đơn vị mét). Người ta làm một lối đi rộng đều $2\\text{ m}$ xung quanh bên trong khu vườn, phần diện tích đất còn lại dùng để trồng cây bằng $4800\\text{ m}^2$. Tính **chiều rộng $x$** của khu vườn (đơn vị: mét).',
      diagram: {
        type: 'garden_rect',
        outerLengthLabel: '2x (m)',
        outerWidthLabel: 'x (m)',
        walkwayLabel: '2 m',
        innerLabel: 'Đất trồng cây = 4800 m²',
        caption: 'Minh họa Bài 4 Đề TS10 TP.HCM: lối đi 2m ăn vào cả 2 bên nên mỗi chiều giảm 4m',
      },
      answer: '52',
      acceptedAnswers: ['52', '52 m', '52m'],
      unit: 'm',
      hint: 'Chú ý lối đi rộng $2\\text{ m}$ ở CẢ 2 phía nên chiều dài còn $(2x - 4)$ và chiều rộng còn $(x - 4)$!',
      solutionSteps: [
        'Điều kiện: $x > 4$.',
        'Vì lối đi rộng $2\\text{ m}$ bao quanh cả 4 cạnh nên phần trồng cây có chiều dài là $2x - 4$ (m) và chiều rộng là $x - 4$ (m).',
        'Theo đề bài: $(2x - 4)(x - 4) = 4800 \\Leftrightarrow 2x^2 - 12x + 16 = 4800$.',
        'Rút gọn: $x^2 - 6x - 2392 = 0$. Tính $\\Delta\' = 9 + 2392 = 2401 = 49^2$.',
        'Nghiệm $x_1 = 3 + 49 = 52$ (nhận), $x_2 = 3 - 49 = -46$ (loại). Vậy chiều rộng khu vườn là **$52\\text{ m}$**.',
      ],
      quickTrick:
        'Bẫy mất toàn bộ điểm Bài 4: Trừ nhầm $2x - 2$ thay vì $2x - 4$! Luôn nhớ lối đi bao quanh 4 cạnh thì MỖI kích thước bị trừ **2 lần bề rộng lối đi** ($2d$).',
      casioTip: 'Casio 580VNX: `MENU 9 → 2 → 2` nhập `1, -6, -2392` ra ngay `x = 52` và `x = -46`.',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2024',
      title: 'Thể tích phần trống hộp hình trụ đựng 4 quả bóng tennis',
      prompt:
        'Một hộp hình trụ đựng vừa khít **4 quả bóng tennis** hình cầu xếp chồng thẳng đứng. Biết bán kính mỗi quả bóng là $R = 3{,}25\\text{ cm}$. Tính **thể tích phần không gian trống** bên trong hộp (làm tròn đến hàng phần mười, đơn vị $\\text{cm}^3$, lấy $\\pi \\approx 3{,}14159$).',
      diagram: {
        type: 'geometry_solid',
        variant: 'cylinder_balls',
        ballCount: 4,
        labels: { r: 'R = 3,25 cm', h: 'h = 8R = 26 cm', note: '4 quả cầu vừa khít' },
        caption: 'Bài 5 Đề TS10 TP.HCM: Thể tích bóng luôn chiếm đúng 2/3 thể tích hộp trụ!',
      },
      answer: '287,6',
      acceptedAnswers: ['287,6', '287.6', '287,59', '287.59'],
      unit: 'cm³',
      hint: 'Chiều cao hộp trụ $h = 4 \\times 2R = 8R$. Tính $V_{\\text{trống}} = V_{\\text{trụ}} - 4 V_{\\text{cầu}}$.',
      solutionSteps: [
        'Bán kính đáy hộp trụ bằng bán kính bóng: $R = 3{,}25\\text{ cm}$. Chiều cao hộp: $h = 8R = 26\\text{ cm}$.',
        'Thể tích hộp trụ: $V_{\\text{trụ}} = 8\\pi R^3$. Tổng thể tích 4 quả bóng: $4 V_{\\text{cầu}} = \\frac{16}{3}\\pi R^3$.',
        'Thể tích phần trống: $V_{\\text{trống}} = \\frac{8}{3}\\pi (3{,}25)^3 \\approx \\mathbf{287{,}6\\text{ cm}^3}$.',
      ],
      quickTrick: 'CÔNG THỨC ARCHIMEDES: Với $k$ quả cầu xếp vừa khít trong ống trụ, khoảng trống luôn chiếm đúng $\\frac{1}{3}V_{\\text{trụ}} = \\frac{2k}{3}\\pi R^3$!',
      casioTip: 'Nhập thẳng `(8/3) * SHIFT π * 3.25^3 =` → `287.588...` → `287,6`.',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2025',
      title: 'Xác suất chọn khách hàng từ khảo sát 300 người TP.HCM',
      prompt:
        'Một công ty bảo hiểm tại TP.HCM khảo sát $300$ khách hàng về độ tuổi mua gói sức khỏe, thu được biểu đồ cột bên dưới. Chọn ngẫu nhiên $1$ khách hàng. Tính **xác suất** (số thập phân) người được chọn thuộc nhóm tuổi **từ 30 đến dưới 50 tuổi**.',
      diagram: {
        type: 'bar_chart_grouped',
        title: 'Phân bố độ tuổi 300 khách hàng TP.HCM',
        xUnit: 'Tuổi',
        bars: [
          { range: '[20;30)', freq: 45 },
          { range: '[30;40)', freq: 96 },
          { range: '[40;50)', freq: 84 },
          { range: '[50;60)', freq: 51 },
          { range: '[60;70)', freq: 24 },
        ],
      },
      answer: '0,6',
      acceptedAnswers: ['0,6', '0.6', '3/5', '60%'],
      hint: 'Cộng tần số hai nhóm $[30;40)$ và $[40;50)$ rồi chia cho tổng $n = 300$.',
      solutionSteps: [
        'Tổng số khách hàng: $n(\\Omega) = 45 + 96 + 84 + 51 + 24 = 300$.',
        'Số khách từ 30 đến dưới 50 tuổi: $n(A) = 96 + 84 = 180$.',
        'Xác suất: $P(A) = \\frac{180}{300} = \\mathbf{0{,}6}$.',
      ],
      quickTrick: 'Kiểm tra tổng tất cả các cột trước khi chia để chắc chắn không đọc sót cột nào.',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Thực tế TP.HCM · SAWACO',
      title: 'Tính hóa đơn tiền nước sinh hoạt SAWACO bậc thang',
      prompt:
        'Tại TP.HCM, định mức nước sạch là $4\\text{ m}^3$/người/tháng. Bậc 1 (trong định mức): $6\\,700$ đ/$\\text{m}^3$; Bậc 2 (vượt định mức đến $6\\text{ m}^3$/người): $12\\,900$ đ/$\\text{m}^3$; Bậc 3 (trên $6\\text{ m}^3$/người): $14\\,400$ đ/$\\text{m}^3$. Gia đình có **4 người**, tháng 5 dùng hết $28\\text{ m}^3$ nước. Tính tổng tiền nước chưa gồm thuế/phí (đơn vị: **nghìn đồng**).',
      answer: '268',
      acceptedAnswers: ['268', '268000'],
      unit: 'nghìn đồng',
      hint: '4 người → Bậc 1 tối đa $16\\text{ m}^3$; Bậc 2 thêm $8\\text{ m}^3$; phần dư $4\\text{ m}^3$ rơi vào Bậc 3!',
      solutionSteps: [
        'Bậc 1: $16 \\times 6{,}7 = 107{,}2$ nghìn đồng.',
        'Bậc 2: $8 \\times 12{,}9 = 103{,}2$ nghìn đồng.',
        'Bậc 3: $(28 - 24) \\times 14{,}4 = 57{,}6$ nghìn đồng.',
        'Tổng cộng: $107{,}2 + 103{,}2 + 57{,}6 = \\mathbf{268}$ nghìn đồng.',
      ],
      quickTrick: 'Bẫy SAWACO: Bậc 2 rộng $(6 - 4) = 2\\text{ m}^3$/người chứ KHÔNG phải $6\\text{ m}^3$/người!',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Thực tế TP.HCM · Metro số 1',
      title: 'Tối ưu chọn vé tháng học sinh tuyến Metro số 1',
      prompt:
        'Trên tuyến **Metro số 1 (Bến Thành – Suối Tiên)**, vé lượt không tiền mặt từ ga Thủ Đức đến Bến Thành là $12\\,000$ đ/lượt. Vé tháng học sinh là $150\\,000$ đ/tháng (không giới hạn lượt). Bạn Tiền đi học khứ hồi (2 lượt/ngày). Hỏi trong tháng đi **ít nhất bao nhiêu ngày** thì mua vé tháng tiết kiệm hơn mua vé lượt?',
      answer: '7',
      acceptedAnswers: ['7', '7 ngày'],
      unit: 'ngày',
      hint: 'Mỗi ngày khứ hồi tốn $24\\,000$ đồng. Giải $24\\,000x > 150\\,000$.',
      solutionSteps: [
        'Tiền vé lượt cho $x$ ngày khứ hồi: $2 \\times 12\\,000x = 24\\,000x$ (đồng).',
        'Để vé tháng lợi hơn: $24\\,000x > 150\\,000 \\Leftrightarrow x > 6{,}25 \\Rightarrow x_{\\min} = \\mathbf{7}$ ngày.',
      ],
      quickTrick: 'Bẫy: Quên nhân $2$ cho từ **"khứ hồi"** nên tính nhầm ra $13$ ngày!',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2026 · Bài 2',
      title: 'Đề thật TS10 TP.HCM 2026 · Bài 2: Tính biểu thức Viète',
      prompt:
        'Cho phương trình $2x^2 - 3x - 4 = 0$ có hai nghiệm phân biệt $x_1, x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $A = x_1^2 + x_2^2 + \\frac{1}{2}x_1 + \\frac{1}{2}x_2$.',
      answer: '7',
      acceptedAnswers: ['7'],
      hint: 'Theo Viète: $x_1 + x_2 = \\frac{3}{2}$, $x_1x_2 = -2$. Biến đổi $A = (x_1+x_2)^2 - 2x_1x_2 + \\frac{1}{2}(x_1+x_2)$.',
      solutionSteps: [
        'Vì $ac = -8 < 0$ nên PT có 2 nghiệm phân biệt thỏa $x_1+x_2 = \\frac{3}{2}$ và $x_1x_2 = -2$.',
        '$A = \\left(\\frac{3}{2}\\right)^2 - 2(-2) + \\frac{1}{2}\\cdot\\frac{3}{2} = \\frac{9}{4} + 4 + \\frac{3}{4} = \\mathbf{7}$.',
      ],
      quickTrick: 'Chú ý dấu âm của $x_1x_2 = -2$ khi thay vào $-2x_1x_2 = +4$!',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'NHAN_BIET',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2026 · Bài 3',
      title: 'Đề thật TS10 TP.HCM 2026 · Bài 3: Xác suất dùng điện thoại ≤ 3h/ngày',
      prompt:
        'Biểu đồ cột dưới đây thống kê thời gian sử dụng điện thoại mỗi ngày của $100$ học sinh lớp 9. Nhà trường khuyến nghị dùng **không quá $3$ giờ/ngày**. Chọn ngẫu nhiên $1$ học sinh, tính **xác suất** (số thập phân) em đó thực hiện đúng khuyến nghị.',
      diagram: {
        type: 'bar_chart_grouped',
        title: 'Thời gian dùng điện thoại/ngày (TS10 TP.HCM 2026)',
        xUnit: 'giờ/ngày',
        bars: [
          { range: '1 giờ', freq: 12 },
          { range: '2 giờ', freq: 28 },
          { range: '3 giờ', freq: 30 },
          { range: '4 giờ', freq: 20 },
          { range: '5 giờ', freq: 10 },
        ],
      },
      answer: '0,7',
      acceptedAnswers: ['0,7', '0.7', '7/10'],
      hint: '"Không quá 3 giờ" gồm các cột $1$h, $2$h và $3$h: $12 + 28 + 30 = 70$.',
      solutionSteps: [
        'Tổng số học sinh: $n(\\Omega) = 12 + 28 + 30 + 20 + 10 = 100$.',
        'Số học sinh dùng $\\le 3$ giờ/ngày: $n(B) = 12 + 28 + 30 = 70 \\Rightarrow P(B) = \\mathbf{0{,}7}$.',
      ],
      quickTrick: '"Không quá 3 giờ" là $\\le 3$ (CÓ tính cột 3 giờ!), còn "dưới 3 giờ" mới là $< 3$!',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2025 · Bài 5',
      title: 'Đề thật TS10 TP.HCM 2025 · Bài 5: Diện tích bìa carton đựng 12 ống bóng tennis',
      prompt:
        'Mỗi ống trụ đựng vừa khít $4$ quả bóng tennis hình cầu có bán kính $R = 3{,}25\\text{ cm}$. Người ta đóng **12 ống bóng** vừa khít vào thùng carton hình hộp chữ nhật có nắp xếp lưới **$4 \\times 3$ ống đứng**. Tính **diện tích bìa carton tối thiểu** (đơn vị **$\\text{m}^2$**, làm tròn hàng phần trăm).',
      diagram: {
        type: 'geometry_solid',
        variant: 'cylinder_balls',
        ballCount: 4,
        labels: { r: 'd = 6,5 cm', h: 'h = 26 cm', note: 'Thùng 4×3 ống đứng' },
      },
      answer: '0,34',
      acceptedAnswers: ['0,34', '0.34'],
      unit: 'm²',
      hint: 'Kích thước thùng: $a = 26\\text{ cm}, b = 19{,}5\\text{ cm}, c = 26\\text{ cm}$. Nhớ đổi $\\text{cm}^2 \\to \\text{m}^2$ chia $10\\,000$!',
      solutionSteps: [
        'Đường kính ống $d = 2R = 6{,}5\\text{ cm}$, chiều cao ống $h = 4d = 26\\text{ cm}$.',
        'Thùng $4\\times 3$ ống có kích thước $26 \\times 19{,}5 \\times 26\\text{ cm}$.',
        '$S_{tp} = 2(26\\cdot 19{,}5 + 19{,}5\\cdot 26 + 26\\cdot 26) = 3380\\text{ cm}^2 = 0{,}338\\text{ m}^2 \\approx \\mathbf{0{,}34\\text{ m}^2}$.',
      ],
      quickTrick: 'BẪY ĐỔI ĐƠN VỊ: $\\text{cm}^2 \\to \\text{m}^2$ phải chia cho **$10\\,000$**!',
    },
    {
      topicId: 'g9-hcm-real',
      topicTitle: GRADE_9_TOPICS[0].title,
      difficulty: 'VAN_DUNG_CAO',
      format: 'SHORT_ANSWER',
      isRealExam: true,
      sourceTag: 'Đề chính thức TS10 TP.HCM 2025 · Bài 6 (Câu phân loại)',
      title: 'Đề thật TS10 TP.HCM 2025 · Bài 6: Hai bạn chạy ngược chiều quanh công viên hình vuông',
      prompt:
        'Từ đỉnh $A$ của công viên hình vuông $ABCD$ cạnh $a\\text{ (km)}$, Hòa chạy theo chiều $A \\to B \\to C \\to D$ và Bình chạy ngược lại $A \\to D \\to C \\to B$ cùng lúc với vận tốc không đổi. Hai bạn gặp nhau lần 1 tại $E \\in CD$ với $AE = 1\\text{ km}$, gặp lần 2 tại $F \\in AB$ với $AF = 0{,}4\\text{ km}$. Tính **cạnh $a$** của công viên (km).',
      answer: '0,8',
      acceptedAnswers: ['0,8', '0.8', '4/5'],
      unit: 'km',
      hint: 'Gặp lần 2 tổng quãng đường gấp đôi lần 1 $\\Rightarrow$ Bình đi gấp đôi: $4a - 0{,}4 = 2(a + DE) \\Rightarrow DE = a - 0{,}2$.',
      solutionSteps: [
        'Lần gặp 1: tổng quãng đường $4a$, Bình đi $a + DE$. Lần gặp 2: tổng quãng đường $8a$, Bình đi $4a - 0{,}4 = 2(a + DE) \\Rightarrow DE = a - 0{,}2$.',
        'Pytago trong $\\triangle ADE$ vuông tại $D$: $a^2 + (a - 0{,}2)^2 = 1^2 \\Leftrightarrow 2a^2 - 0{,}4a - 0{,}96 = 0 \\Rightarrow a = \\mathbf{0{,}8\\text{ km}}$.',
      ],
      quickTrick: 'Gặp nhau lần $k$ trên vòng khép kín thì quãng đường mỗi người bằng đúng $k$ lần quãng đường gặp lần 1!',
    },
  ]
  for (const item of realFlagships) push(item)

  // 90 diverse real-world HCMC variants across 6 families -> Total Topic 1 = 100
  for (let i = 0; i < 90; i++) {
    const kind = i % 6
    const tier = Math.floor(i / 6) // 0..14
    if (kind === 0) {
      const listPrice = 400 + tier * 75 // 400..1450 nghìn
      const d1 = 10 + (tier % 4) * 5 // 10, 15, 20, 25%
      const d2 = 5 + (tier % 3) * 5 // 5, 10, 15%
      const paid = listPrice * (1 - d1 / 100) * (1 - d2 / 100)
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: tier < 5 ? 'THONG_HIEU' : 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 4,
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Giảm giá kép',
        title: `Tìm giá niêm yết ban đầu khi giảm ${d1}% rồi giảm thêm ${d2}%`,
        prompt: `Một siêu thị tại TP.HCM khuyến mãi giảm $${d1}\\%$ so với giá niêm yết cho một bộ dụng cụ học tập. Khách hàng có thẻ thành viên được giảm thêm $${d2}\\%$ trên **giá đã giảm**, nên chỉ phải trả $${vnNum(paid, 2)}$ nghìn đồng. Hỏi **giá niêm yết ban đầu** là bao nhiêu nghìn đồng?`,
        answer: String(listPrice),
        acceptedAnswers: accNum(listPrice, 0),
        unit: 'nghìn đồng',
        hint: `Giải $x \\cdot (1 - ${d1}\\%) \\cdot (1 - ${d2}\\%) = ${vnNum(paid, 2)}$.`,
        solutionSteps: [
          `Gọi giá niêm yết là $x$ (nghìn đồng, $x > 0$).`,
          `Số tiền phải trả sau 2 lần giảm: $x \\cdot ${vnNum(1 - d1 / 100, 2)} \\cdot ${vnNum(1 - d2 / 100, 2)} = ${vnNum(paid, 2)}$.`,
          `Suy ra $x = \\mathbf{${listPrice}}$ (nghìn đồng).`,
        ],
        quickTrick: `Bẫy: Giảm $${d1}\\%$ rồi giảm thêm $${d2}\\%$ KHÔNG bằng giảm $${d1 + d2}\\%$!`,
      })
    } else if (kind === 1) {
      const principal = 30 + tier * 15 // 30..240 triệu
      const r1 = 4.5 + (tier % 5) * 0.5
      const r2 = r1 + 0.5 + (tier % 2) * 0.5
      const total = principal * (1 + r1 / 100) * (1 + r2 / 100)
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 3,
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Lãi kép 2 năm',
        title: `Gửi tiết kiệm ${principal} triệu lãi kép (${vnNum(r1, 1)}% → ${vnNum(r2, 1)}%)`,
        prompt: `Cô Lan gửi tiết kiệm $${principal}$ triệu đồng kỳ hạn 1 năm với lãi suất năm đầu là $${vnNum(r1, 1)}\\%$/năm. Hết năm 1 cô nhập lãi vào gốc gửi tiếp năm 2 với lãi suất $${vnNum(r2, 1)}\\%$/năm. Tính **tổng số tiền** cô Lan nhận được sau 2 năm (triệu đồng, làm tròn hàng phần trăm).`,
        answer: vnNum(total, 2),
        acceptedAnswers: accNum(total, 2),
        unit: 'triệu đồng',
        hint: `Áp dụng $T = P(1 + r_1)(1 + r_2)$.`,
        solutionSteps: [
          `Cuối năm 1: $T_1 = ${principal} \\cdot (1 + ${vnNum(r1 / 100, 3)}) = ${vnNum(principal * (1 + r1 / 100), 3)}$ (triệu đồng).`,
          `Cuối năm 2: $T_2 = T_1 \\cdot (1 + ${vnNum(r2 / 100, 3)}) \\approx \\mathbf{${vnNum(total, 2)}}$ (triệu đồng).`,
        ],
        quickTrick: 'Kiểm tra kỹ đề hỏi TỔNG TIỀN ($T_2$) hay chỉ TIỀN LÃI ($T_2 - P$).',
      })
    } else if (kind === 2) {
      const c1 = 8 + (tier % 5) * 3
      const c2 = c1 + 15 + (tier % 3) * 5
      const m1 = 100 + tier * 20
      const m2 = 150 + ((tier * 3) % 7) * 25
      const cMix = (m1 * c1 + m2 * c2) / (m1 + m2)
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Pha trộn dung dịch',
        title: `Pha trộn ${m1}g dung dịch ${c1}% với ${m2}g dung dịch ${c2}%`,
        prompt: `Trộn $${m1}\\text{ g}$ dung dịch muối nồng độ $${c1}\\%$ với $${m2}\\text{ g}$ dung dịch muối nồng độ $${c2}\\%$. Tính **nồng độ phần trăm** dung dịch thu được (làm tròn hàng phần mười, bỏ dấu %).`,
        answer: vnNum(cMix, 1),
        acceptedAnswers: accNum(cMix, 1),
        unit: '%',
        hint: 'Dùng $C_{\\text{trộn}} = \\frac{m_1 C_1 + m_2 C_2}{m_1 + m_2}$.',
        solutionSteps: [
          `Tổng khối lượng chất tan: $${m1}\\cdot${c1}\\% + ${m2}\\cdot${c2}\\% = ${vnNum((m1 * c1 + m2 * c2) / 100, 2)}\\text{ g}$.`,
          `Tổng khối lượng dung dịch: $${m1} + ${m2} = ${m1 + m2}\\text{ g}$.`,
          `Nồng độ mới: $C\\% = \\frac{${vnNum((m1 * c1 + m2 * c2) / 100, 2)}}{${m1 + m2}}\\cdot 100\\% \\approx \\mathbf{${vnNum(cMix, 1)}\\%}$.`,
        ],
        quickTrick: 'Nồng độ sau pha trộn LUÔN nằm giữa $C_1$ và $C_2$!',
      })
    } else if (kind === 3) {
      const baseA = 140 + tier * 15
      const freeUnits = 200 + (tier % 5) * 50
      const rate = 350 + (tier % 4) * 50
      const fixedB = baseA + 70 + (tier % 4) * 20
      const threshold = Math.floor(((fixedB - baseA) * 1000) / rate) + freeUnits + 1
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn đề TS10 TP.HCM · So sánh gói cước',
        title: `So sánh gói cước (${baseA}k cho ${freeUnits} km đầu vs ${fixedB}k trọn gói)`,
        prompt: `Hãng xe điện TP.HCM có 2 gói pin: **Gói A** phí $${baseA}\\,000$ đ cho $${freeUnits}\\text{ km}$ đầu, vượt mức tính $${rate}$ đ/km. **Gói B** trọn gói $${fixedB}\\,000$ đ. Hỏi đi ít nhất **bao nhiêu km nguyên** mỗi tháng thì Gói B rẻ hơn hẳn Gói A?`,
        answer: String(threshold),
        acceptedAnswers: [String(threshold)],
        unit: 'km',
        hint: `Giải $${baseA}\\,000 + ${rate}(x - ${freeUnits}) > ${fixedB}\\,000$.`,
        solutionSteps: [
          `Lập bất phương trình: $${baseA}\\,000 + ${rate}(x - ${freeUnits}) > ${fixedB}\\,000$.`,
          `Suy ra $x > ${freeUnits} + \\frac{${(fixedB - baseA) * 1000}}{${rate}} \\approx ${vnNum(freeUnits + ((fixedB - baseA) * 1000) / rate, 2)}$.`,
          `Số km nguyên nhỏ nhất là $x = \\mathbf{${threshold}}\\text{ km}$.`,
        ],
        quickTrick: 'Luôn nhớ cộng thêm phần miễn phí ban đầu ($' + freeUnits + '$ km)!',
      })
    } else if (kind === 4) {
      // Hóa đơn nước SAWACO bậc thang biến thể theo số nhân khẩu
      const people = 2 + (tier % 5) // 2..6 người
      const b1Max = people * 4
      const b2Width = people * 2
      const extraB3 = 2 + (tier % 6)
      const used = b1Max + b2Width + extraB3
      const billK = b1Max * 6.7 + b2Width * 12.9 + extraB3 * 14.4
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Thực tế TP.HCM · Hóa đơn nước SAWACO',
        title: `Tính tiền nước SAWACO hộ ${people} người dùng ${used} m³`,
        prompt: `Hộ gia đình tại TP.HCM có **$${people}$ nhân khẩu** dùng hết $${used}\\text{ m}^3$ nước trong tháng. Biết giá nước SAWACO: Bậc 1 (đến $4\\text{ m}^3$/người): $6{,}7$ nghìn/$\\text{m}^3$; Bậc 2 (từ trên $4$ đến $6\\text{ m}^3$/người): $12{,}9$ nghìn/$\\text{m}^3$; Bậc 3 (trên $6\\text{ m}^3$/người): $14{,}4$ nghìn/$\\text{m}^3$. Tính tổng tiền nước (nghìn đồng, làm tròn hàng phần mười).`,
        answer: vnNum(billK, 1),
        acceptedAnswers: accNum(billK, 1),
        unit: 'nghìn đồng',
        hint: `Bậc 1: $${b1Max}\\text{ m}^3$; Bậc 2: $${b2Width}\\text{ m}^3$; Bậc 3: $${extraB3}\\text{ m}^3$.`,
        solutionSteps: [
          `Định mức Bậc 1: $${people}\\times 4 = ${b1Max}\\text{ m}^3 \\to ${vnNum(b1Max * 6.7, 1)}$ nghìn đồng.`,
          `Định mức Bậc 2: $${people}\\times 2 = ${b2Width}\\text{ m}^3 \\to ${vnNum(b2Width * 12.9, 1)}$ nghìn đồng.`,
          `Phần Bậc 3: $${extraB3}\\text{ m}^3 \\to ${vnNum(extraB3 * 14.4, 1)}$ nghìn đồng.`,
          `Tổng hóa đơn: **$${vnNum(billK, 1)}$ nghìn đồng**.`,
        ],
        quickTrick: 'Kẻ ngay 3 mốc $0 \\to 4N \\to 6N \\to \\text{tổng dùng}$ trước khi nhân giá!',
      })
    } else {
      // Lợi nhuận bán hàng + thuế VAT 8% / 10%
      const cost = 200 + tier * 35
      const profitPct = 15 + (tier % 5) * 5
      const vat = tier % 2 === 0 ? 8 : 10
      const sellPreVat = cost * (1 + profitPct / 100)
      const finalPay = sellPreVat * (1 + vat / 100)
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Lợi nhuận & VAT',
        title: `Tính giá khách trả gồm lãi ${profitPct}% và thuế VAT ${vat}%`,
        prompt: `Một cửa hàng nhập một chiếc máy tính bảng mini với giá vốn $${cost}$ nghìn đồng, bán ra để lãi $${profitPct}\\%$ so với giá vốn. Khi xuất hóa đơn, khách hàng trả thêm $${vat}\\%$ thuế VAT trên giá bán. Hỏi khách hàng phải trả tổng cộng bao nhiêu nghìn đồng (làm tròn hàng phần mười)?`,
        answer: vnNum(finalPay, 1),
        acceptedAnswers: accNum(finalPay, 1),
        unit: 'nghìn đồng',
        hint: `Tính giá bán chưa thuế $= ${cost}\\cdot(1 + ${profitPct}\\%)$, sau đó nhân thêm $(1 + ${vat}\\%)$.`,
        solutionSteps: [
          `Giá bán chưa thuế VAT: $${cost}\\cdot ${vnNum(1 + profitPct / 100, 2)} = ${vnNum(sellPreVat, 2)}$ (nghìn đồng).`,
          `Giá khách trả gồm $${vat}\\%$ VAT: $${vnNum(sellPreVat, 2)}\\cdot ${vnNum(1 + vat / 100, 2)} \\approx \\mathbf{${vnNum(finalPay, 1)}}$ (nghìn đồng).`,
        ],
        quickTrick: 'Bẫy: Không được cộng dồn thành $1 + ' + (profitPct + vat) + '\\%$ vì thuế VAT tính trên giá ĐÃ CÓ LÃI!',
      })
    }
  }

  // =========================================================================
  // TOPIC 2: BÀI 1 · PARABOL y = ax² & TƯƠNG GIAO (d) (110 bài · 100% unique)
  // =========================================================================
  const parabolaX12Pairs: Array<[number, number]> = [
    [-1, 2], [-1, 3], [-1, 4], [-2, 3], [-2, 4], [-3, 2], [-3, 4],
  ]
  for (let i = 0; i < 110; i++) {
    const variant = i % 4
    const vTier = Math.floor(i / 4) // 0..27
    const p = vTier % 7 // 0..6
    const q = Math.floor(vTier / 7) // 0..3
    const aPool = [0.5, 1, -0.5, -1]
    const a = aPool[q]
    const aStr =
      a === 1 ? '' : a === -1 ? '-' : a === 0.5 ? '\\frac{1}{2}' : a === -0.5 ? '-\\frac{1}{2}' : a === 0.25 ? '\\frac{1}{4}' : a === -0.25 ? '-\\frac{1}{4}' : String(a)

    if (variant === 0) {
      const [x1, x2] = parabolaX12Pairs[p]
      const y1 = a * x1 * x1
      const y2 = a * x2 * x2
      const m = a * (x1 + x2)
      const n = -a * x1 * x2
      const targetVal = y1 + y2
      const lineStr = m === 0 ? `${vnNum(n)}` : `${m === 1 ? '' : m === -1 ? '-' : vnNum(m)}x ${signExpr(n)}`
      push({
        topicId: 'g9-parabola',
        topicTitle: GRADE_9_TOPICS[1].title,
        difficulty: i < 40 ? 'THONG_HIEU' : 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Bài 1 TS10 TP.HCM · Tương giao (P) & (d)',
        title: `Tương giao (P): y = ${vnNum(a)}x² và (d): tính tổng tung độ y₁ + y₂`,
        prompt: `Cho Parabol $(P): y = ${aStr}x^2$ và đường thẳng $(d): y = ${lineStr}$ cắt nhau tại hai điểm $A(x_1; y_1)$ và $B(x_2; y_2)$. Tính **tổng tung độ** $y_1 + y_2$.`,
        diagram: {
          type: 'parabola_line',
          a,
          m,
          n,
          xRange: [-5, 5],
          yRange: a > 0 ? [-2, Math.max(8, Math.ceil(Math.max(y1, y2) + 2))] : [Math.min(-8, Math.floor(Math.min(y1, y2) - 2)), 2],
          intersections: [
            { x: x1, y: y1, label: `A(${x1};${vnNum(y1)})` },
            { x: x2, y: y2, label: `B(${x2};${vnNum(y2)})` },
          ],
        },
        answer: vnNum(targetVal),
        acceptedAnswers: accNum(targetVal),
        hint: 'Lập PT hoành độ giao điểm $ax^2 - mx - n = 0$, tìm $x_1, x_2$ rồi thay vào $(P)$.',
        solutionSteps: [
          `PT hoành độ giao điểm: $${aStr}x^2 = ${lineStr} \\Leftrightarrow x_1 = ${x1},\\ x_2 = ${x2}$.`,
          `Thay vào $(P)$: $y_1 = ${vnNum(y1)}$, $y_2 = ${vnNum(y2)}$.`,
          `Tổng tung độ: $y_1 + y_2 = \\mathbf{${vnNum(targetVal)}}$.`,
        ],
        quickTrick: 'Thay lại $x_1, x_2$ vào $(d)$ để kiểm tra chéo 100% không sai dấu!',
      })
    } else if (variant === 1) {
      const k = (a > 0 ? 1 : -1) * (1 + p)
      const xVal = k / a
      const yVal = a * xVal * xVal
      push({
        topicId: 'g9-parabola',
        topicTitle: GRADE_9_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 1b TS10 TP.HCM',
        title: `Điểm trên (P): y = ${vnNum(a)}x² có tung độ gấp ${k} lần hoành độ`,
        prompt: `Cho $(P): y = ${aStr}x^2$. Tìm **hoành độ $x_0 \\ne 0$** của điểm $M(x_0; y_0) \\in (P)$ thỏa $y_0 = ${k}x_0$.`,
        diagram: {
          type: 'parabola_line',
          a,
          m: k,
          n: 0,
          xRange: [-5, 5],
          yRange: a > 0 ? [-2, 10] : [-10, 2],
          intersections: [
            { x: 0, y: 0, label: 'O' },
            ...(Math.abs(xVal) <= 5 ? [{ x: xVal, y: yVal, label: `M(${vnNum(xVal)};${vnNum(yVal)})` }] : []),
          ],
        },
        answer: vnNum(xVal),
        acceptedAnswers: accNum(xVal),
        hint: `Giải $${aStr}x_0^2 = ${k}x_0$ với điều kiện $x_0 \\ne 0$.`,
        solutionSteps: [
          `Thay $y_0 = ${k}x_0$ vào $(P)$: $${aStr}x_0^2 - ${k}x_0 = 0 \\Leftrightarrow x_0(${aStr}x_0 - ${k}) = 0$.`,
          `Do $x_0 \\ne 0$ nên $x_0 = \\frac{${k}}{${vnNum(a)}} = \\mathbf{${vnNum(xVal)}}$.`,
        ],
        quickTrick: 'Nhớ loại nghiệm $x_0 = 0$ khi đề yêu cầu khác gốc tọa độ $O$!',
      })
    } else if (variant === 2) {
      const a2 = [0.25, 0.5, 1, -0.5][q]
      const x0 = 2 + p
      const y0 = a2 * x0 * x0
      const xAsk = -(x0 + 1 + q)
      const yAsk = a2 * xAsk * xAsk
      push({
        topicId: 'g9-parabola',
        topicTitle: GRADE_9_TOPICS[1].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 1a TS10 TP.HCM',
        title: `Tìm hệ số a của (P) đi qua A(${x0}; ${vnNum(y0)}) và tính y(${xAsk})`,
        prompt: `Biết Parabol $(P): y = ax^2$ đi qua điểm $A(${x0}; ${vnNum(y0)})$. Tính tung độ điểm $B \\in (P)$ có hoành độ $x_B = ${xAsk}$.`,
        answer: vnNum(yAsk),
        acceptedAnswers: accNum(yAsk),
        hint: `Tìm $a = \\frac{y_0}{x_0^2} = ${vnNum(a2)}$, rồi thay $x_B = ${xAsk}$.`,
        solutionSteps: [
          `Thay $A(${x0}; ${vnNum(y0)})$ vào $(P)$: $a = \\frac{${vnNum(y0)}}{${x0 * x0}} = ${vnNum(a2)}$.`,
          `Tung độ $y_B = ${vnNum(a2)} \\cdot (${xAsk})^2 = \\mathbf{${vnNum(yAsk)}}$.`,
        ],
        quickTrick: 'Tung độ trên $(P)$ luôn CÙNG dấu với hệ số $a$!',
      })
    } else {
      const [x1, x2] = parabolaX12Pairs[p]
      const aPos = [0.25, 0.5, 1, 2][q]
      const m = aPos * (x1 + x2)
      const n = -aPos * x1 * x2
      const areaOAB = 0.5 * Math.abs(n) * Math.abs(x2 - x1)
      const aPosStr = aPos === 1 ? '' : aPos === 0.5 ? '\\frac{1}{2}' : aPos === 0.25 ? '\\frac{1}{4}' : '2'
      push({
        topicId: 'g9-parabola',
        topicTitle: GRADE_9_TOPICS[1].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao Bài 1 · Diện tích ΔOAB',
        title: `Tính diện tích ΔOAB tạo bởi gốc O và 2 giao điểm (P) với (d)`,
        prompt: `Cho Parabol $(P): y = ${aPosStr}x^2$ và đường thẳng $(d): y = ${m === 0 ? '' : `${m === 1 ? '' : m === -1 ? '-' : vnNum(m)}x `}${signExpr(n)}$ cắt nhau tại $A$ và $B$. Tính **diện tích tam giác $OAB$** (đơn vị diện tích).`,
        diagram: {
          type: 'parabola_line',
          a: aPos,
          m,
          n,
          xRange: [-5, 5],
          yRange: [-1, Math.max(9, Math.ceil(aPos * x2 * x2 + 2))],
          intersections: [
            { x: x1, y: aPos * x1 * x1, label: 'A' },
            { x: x2, y: aPos * x2 * x2, label: 'B' },
          ],
          caption: 'Mẹo: Gọi C(0; n) = (d) ∩ Oy ⇒ S_OAB = 1/2 · OC · |x₂ − x₁|',
        },
        answer: vnNum(areaOAB, 3),
        acceptedAnswers: accNum(areaOAB, 3),
        hint: `Đường $(d)$ cắt $Oy$ tại $C(0; ${vnNum(n)})$ nằm giữa 2 nhánh $A, B$. Tách $S_{OAB} = S_{OAC} + S_{OBC} = \\frac{1}{2}OC \\cdot (|x_1| + |x_2|)$!`,
        solutionSteps: [
          `Giải PT hoành độ giao điểm tìm được $x_1 = ${x1}$ và $x_2 = ${x2}$ (nằm 2 phía trục $Oy$).`,
          `Đường thẳng $(d)$ cắt trục tung $Oy$ tại $C(0; ${vnNum(n)}) \\Rightarrow OC = ${vnNum(n)}$.`,
          `Diện tích tam giác $OAB$: $S_{OAB} = \\frac{1}{2}OC \\cdot |x_2 - x_1| = \\frac{1}{2} \\cdot ${vnNum(n)} \\cdot ${x2 - x1} = \\mathbf{${vnNum(areaOAB, 3)}}$.`,
        ],
        quickTrick: 'CÔNG THỨC 5 GIÂY: Khi $A, B$ nằm 2 phía $Oy$, $S_{OAB} = \\frac{1}{2}|n| \\cdot |x_2 - x_1|$ — không cần tính công thức Heron rườm rà!',
      })
    }
  }

  // =========================================================================
  // TOPIC 3: BÀI 2 · PT BẬC HAI & VIÈTE (130 bài)
  // =========================================================================
  for (let i = 0; i < 130; i++) {
    const mode = i % 6
    const tier = Math.floor(i / 6) // 0..21
    const S = (tier % 2 === 0 ? 1 : -1) * (2 + (tier % 7))
    const P = -1 - ((tier * 2 + mode) % 8) // < 0 guarantees ac < 0 => 2 distinct roots!
    const b = -S
    const c = P
    const eqStr = `x^2 ${signExpr(b, 'x')} ${signExpr(c)} = 0`

    if (mode === 0) {
      const k = 1 + (tier % 5)
      const ans = S * S - (2 + k) * P
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 2 TS10 TP.HCM · Viète đối xứng',
        title: `Tính $A = x_1^2 + x_2^2 - ${k}x_1x_2$ từ PT $${eqStr}$`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải phương trình, tính $A = x_1^2 + x_2^2 - ${k}x_1x_2$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Dùng $A = (x_1+x_2)^2 - ${2 + k}x_1x_2$ với $S = ${S}, P = ${P}$.`,
        solutionSteps: [
          `Vì $ac = ${c} < 0$, PT có 2 nghiệm phân biệt: $x_1 + x_2 = ${S}$, $x_1x_2 = ${P}$.`,
          `$A = (x_1+x_2)^2 - ${2 + k}x_1x_2 = (${S})^2 - ${2 + k}(${P}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Luôn viết dòng nhận xét $ac < 0$ (hoặc $\\Delta > 0$) trước khi áp dụng Viète!',
      })
    } else if (mode === 1) {
      const extra = 1 + (tier % 6)
      const ans = S * S - P + extra * P
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 3,
        sourceTag: 'Đặc sản TS10 TP.HCM · Viète hạ bậc',
        title: `Hạ bậc không đối xứng $B = x_1^2 ${signExpr(S, 'x_2')} + ${extra}x_1x_2$`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải phương trình, tính $B = x_1^2 ${signExpr(S, 'x_2')} + ${extra}x_1x_2$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Thế $x_1^2 = ${S}x_1 ${signExpr(-P)}$ vào $B$ để xuất hiện tổng $x_1 + x_2$!`,
        solutionSteps: [
          `Theo Viète: $x_1+x_2 = ${S},\\ x_1x_2 = ${P}$. Vì $x_1$ là nghiệm nên $x_1^2 = ${S}x_1 ${signExpr(-P)}$.`,
          `Thay vào $B$: $B = ${S}(x_1+x_2) ${signExpr(-P)} + ${extra}x_1x_2 = ${S}(${S}) ${signExpr(-P)} + ${extra}(${P}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Gặp $x_1^2$ đi với $x_2$: hạ bậc ngay $x_1^2 = -bx_1 - c$!',
      })
    } else if (mode === 2) {
      const k = 1 + (tier % 5)
      const ans = S * S - 4 * P + k * S
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 2 TS10 TP.HCM · Hiệu nghiệm',
        title: `Tính $C = (x_1 - x_2)^2 + ${k}(x_1 + x_2)$`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải PT, tính $C = (x_1 - x_2)^2 + ${k}(x_1 + x_2)$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: 'Dùng $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2$.',
        solutionSteps: [
          `Theo Viète: $S = ${S},\\ P = ${P}$.`,
          `$C = S^2 - 4P + ${k}S = (${S})^2 - 4(${P}) + ${k}(${S}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Đừng nhầm $(x_1-x_2)^2$ là $S^2 - 2P$ — đúng phải là $S^2 - 4P$!',
      })
    } else if (mode === 3) {
      const num = S * S - 2 * P
      const ans = num / P
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 2 TS10 TP.HCM · Phân thức Viète',
        title: `Tính $D = \\frac{x_1}{x_2} + \\frac{x_2}{x_1}$ từ PT $${eqStr}$`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải PT, tính $D = \\frac{x_1}{x_2} + \\frac{x_2}{x_1}$ (làm tròn hàng phần trăm).`,
        answer: vnNum(ans, 2),
        acceptedAnswers: accNum(ans, 2),
        hint: 'Quy đồng $D = \\frac{S^2 - 2P}{P}$.',
        solutionSteps: [
          `Vì $P = ${P} \\ne 0$, hai nghiệm đều khác 0. $S = ${S},\\ P = ${P}$.`,
          `$D = \\frac{x_1^2 + x_2^2}{x_1x_2} = \\frac{(${S})^2 - 2(${P})}{${P}} = \\frac{${num}}{${P}} = \\mathbf{${vnNum(ans, 2)}}$.`,
        ],
        quickTrick: 'Luôn kiểm tra $x_1x_2 \\ne 0$ để mẫu khác 0!',
      })
    } else if (mode === 4) {
      // Tổng lập phương x1^3 + x2^3 = S^3 - 3*P*S
      const ans = S ** 3 - 3 * P * S
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 2 TS10 TP.HCM · Tổng lập phương',
        title: `Tính tổng lập phương $E = x_1^3 + x_2^3$ không giải PT`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải phương trình, tính $E = x_1^3 + x_2^3$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: 'Hằng đẳng thức tủ Viète: $x_1^3 + x_2^3 = (x_1 + x_2)^3 - 3x_1x_2(x_1 + x_2) = S^3 - 3PS$.',
        solutionSteps: [
          `Theo Viète: $S = ${S},\\ P = ${P}$.`,
          `$E = S^3 - 3PS = (${S})^3 - 3(${P})(${S}) = ${S ** 3} ${signExpr(-3 * P * S)} = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Thuộc lòng bộ 3: $x_1^2+x_2^2 = S^2-2P$; $(x_1-x_2)^2 = S^2-4P$; $x_1^3+x_2^3 = S^3-3PS$!',
      })
    } else {
      const k = 1 + (tier % 5)
      const c0 = k * k + 1 + (tier % 7) * 2
      const bound = (c0 - k * k) / (2 * k)
      const minInt = Math.floor(bound) + 1
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao · Tham số m & Δ\'',
        title: `Tìm m nguyên nhỏ nhất để $x^2 - 2(m + ${k})x + m^2 + ${c0} = 0$ có 2 nghiệm phân biệt`,
        prompt: `Tìm **giá trị nguyên nhỏ nhất** của $m$ để phương trình $x^2 - 2(m + ${k})x + m^2 + ${c0} = 0$ có hai nghiệm phân biệt.`,
        answer: String(minInt),
        acceptedAnswers: [String(minInt)],
        hint: `Tính $\\Delta' = (m + ${k})^2 - (m^2 + ${c0}) > 0$ — $m^2$ tự triệt tiêu!`,
        solutionSteps: [
          `$\\Delta' = ${2 * k}m - ${c0 - k * k} > 0 \\Leftrightarrow m > ${vnNum(bound, 2)}$.`,
          `Giá trị nguyên nhỏ nhất là $m = \\mathbf{${minInt}}$.`,
        ],
        quickTrick: 'Ưu tiên $\\Delta\'$ khi hệ số $b$ chẵn để giảm 4 lần phép tính!',
      })
    }
  }

  // =========================================================================
  // TOPIC 4: BÀI 3 · THỐNG KÊ & XÁC SUẤT THỰC TẾ (100 bài · 100% unique)
  // =========================================================================
  const statRanges: Array<[number, number]> = [[10, 99], [10, 59], [20, 99], [10, 79], [15, 94]]
  for (let i = 0; i < 100; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..24
    const p = tier % 5 // 0..4
    const q = Math.floor(tier / 5) // 0..4
    if (mode === 0) {
      const red = 3 + p * 2
      const blue = 4 + q * 2
      const yellow = 2 + p + q
      const total = red + blue + yellow
      const askNotRed = (p + q) % 2 === 0
      const fav = askNotRed ? blue + yellow : red
      const prob = fav / total
      push({
        topicId: 'g9-stat-prob',
        topicTitle: GRADE_9_TOPICS[3].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 3 TS10 TP.HCM · Xác suất cổ điển',
        title: `Rút bi ngẫu nhiên (${red} đỏ, ${blue} xanh, ${yellow} vàng)`,
        prompt: `Hộp có $${red}$ bi đỏ, $${blue}$ bi xanh, $${yellow}$ bi vàng. Lấy ngẫu nhiên $1$ bi. Tính xác suất (làm tròn hàng phần trăm) lấy được bi **${askNotRed ? 'không phải màu đỏ' : 'màu đỏ'}**.`,
        answer: vnNum(prob, 2),
        acceptedAnswers: [...accNum(prob, 2), `${fav}/${total}`],
        hint: `$P(A) = \\frac{${fav}}{${total}}$.`,
        solutionSteps: [
          `$n(\\Omega) = ${total}$, $n(A) = ${fav} \\Rightarrow P(A) = \\frac{${fav}}{${total}} \\approx \\mathbf{${vnNum(prob, 2)}}$.`,
        ],
        quickTrick: 'Biến cố đối: $P(\\bar{A}) = 1 - P(A)$!',
      })
    } else if (mode === 1) {
      const f1 = 2 + p
      const f2 = 6 + q * 2
      const f3 = 10 + p * 2
      const f4 = 4 + q
      const n = f1 + f2 + f3 + f4
      const pct = ((f3 + f4) / n) * 100
      push({
        topicId: 'g9-stat-prob',
        topicTitle: GRADE_9_TOPICS[3].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 3 TS10 TP.HCM · Biểu đồ tần số',
        title: `Tỉ lệ % học sinh đạt ≥ 7 điểm từ biểu đồ (n = ${n})`,
        prompt: `Biểu đồ dưới đây thống kê điểm kiểm tra của $${n}$ học sinh (gồm các mức $[3;5): ${f1}$, $[5;7): ${f2}$, $[7;8{,}5): ${f3}$, $[8{,}5;10]: ${f4}$). Tính **tỉ lệ phần trăm** học sinh đạt từ **$7$ điểm trở lên** (làm tròn hàng phần mười, bỏ dấu %).`,
        diagram: {
          type: 'bar_chart_grouped',
          title: `Phổ điểm Toán của ${n} học sinh lớp 9`,
          xUnit: 'Điểm',
          bars: [
            { range: '[3;5)', freq: f1 },
            { range: '[5;7)', freq: f2 },
            { range: '[7;8,5)', freq: f3 },
            { range: '[8,5;10]', freq: f4 },
          ],
        },
        answer: vnNum(pct, 1),
        acceptedAnswers: accNum(pct, 1),
        unit: '%',
        hint: `Cộng 2 cột cuối ($${f3}+${f4}$), chia $${n}$ rồi nhân $100$.`,
        solutionSteps: [
          `Số HS đạt $\\ge 7$ điểm: $${f3} + ${f4} = ${f3 + f4}$.`,
          `Tỉ lệ: $\\frac{${f3 + f4}}{${n}} \\times 100\\% \\approx \\mathbf{${vnNum(pct, 1)}\\%}$.`,
        ],
        quickTrick: 'Kiểm tra tổng 4 cột bằng đúng $n$ trước khi tính!',
      })
    } else if (mode === 2) {
      const divisor = [3, 4, 5, 6, 9][p]
      const [lo, hi] = statRanges[q]
      const totalNums = hi - lo + 1
      const count = Math.floor(hi / divisor) - Math.floor((lo - 1) / divisor)
      const prob = count / totalNums
      push({
        topicId: 'g9-stat-prob',
        topicTitle: GRADE_9_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 3 TS10 TP.HCM · Xác suất số học',
        title: `Xác suất chọn số từ ${lo} đến ${hi} chia hết cho ${divisor}`,
        prompt: `Chọn ngẫu nhiên $1$ số tự nhiên từ **$${lo}$ đến $${hi}$**. Tính xác suất (làm tròn hàng phần trăm) để số đó **chia hết cho $${divisor}$**.`,
        answer: vnNum(prob, 2),
        acceptedAnswers: [...accNum(prob, 2), `${count}/${totalNums}`],
        hint: `Có $${totalNums}$ số từ $${lo}$ đến $${hi}$ và $${count}$ số chia hết cho $${divisor}$.`,
        solutionSteps: [
          `$n(\\Omega) = ${hi} - ${lo} + 1 = ${totalNums}$. Số bội của $${divisor}$ trong đoạn $[${lo}; ${hi}]$ là $${count}$.`,
          `Xác suất: $P = \\frac{${count}}{${totalNums}} \\approx \\mathbf{${vnNum(prob, 2)}}$.`,
        ],
        quickTrick: 'Số lượng từ $a$ đến $b$ luôn là $b - a + 1$ (nhiều bạn quên $+1$)!',
      })
    } else {
      let condDesc = ''
      let fav = 0
      const targetEq = 5 + p // 5..9
      const targetGe = 7 + p // 7..11
      const targetLe = 4 + p // 4..8
      const divProd = [2, 3, 4, 5, 6][p]
      const diffVal = p // 0..4
      if (q === 0) condDesc = `tổng số chấm trên hai mặt **bằng $${targetEq}$**`
      else if (q === 1) condDesc = `tổng số chấm trên hai mặt **lớn hơn hoặc bằng $${targetGe}$**`
      else if (q === 2) condDesc = `tổng số chấm trên hai mặt **nhỏ hơn hoặc bằng $${targetLe}$**`
      else if (q === 3) condDesc = `tích số chấm trên hai mặt **chia hết cho $${divProd}$**`
      else condDesc = `hiệu độ lớn số chấm giữa hai mặt $|a - b|$ **bằng $${diffVal}$**`
      for (let d1 = 1; d1 <= 6; d1++) {
        for (let d2 = 1; d2 <= 6; d2++) {
          const ok =
            q === 0
              ? d1 + d2 === targetEq
              : q === 1
                ? d1 + d2 >= targetGe
                : q === 2
                  ? d1 + d2 <= targetLe
                  : q === 3
                    ? (d1 * d2) % divProd === 0
                    : Math.abs(d1 - d2) === diffVal
          if (ok) fav++
        }
      }
      const prob = fav / 36
      push({
        topicId: 'g9-stat-prob',
        topicTitle: GRADE_9_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 3 TS10 TP.HCM · Gieo 2 xúc xắc',
        title: `Gieo 2 xúc xắc cân đối · Câu ${tier + 1}`,
        prompt: `Gieo đồng thời $2$ con xúc xắc cân đối, đồng chất. Tính **xác suất** (làm tròn hàng phần trăm) để ${condDesc}.`,
        answer: vnNum(prob, 2),
        acceptedAnswers: [...accNum(prob, 2), `${fav}/36`],
        hint: `Không gian mẫu có $6 \\times 6 = 36$ kết quả đồng khả năng. Đếm cặp $(a; b)$ thỏa điều kiện ($n(A) = ${fav}$).`,
        solutionSteps: [
          `Số phần tử không gian mẫu: $n(\\Omega) = 6 \\times 6 = 36$.`,
          `Liệt kê các cặp $(a; b)$ thỏa đề bài thu được $n(A) = ${fav}$.`,
          `Xác suất: $P(A) = \\frac{${fav}}{36} \\approx \\mathbf{${vnNum(prob, 2)}}$.`,
        ],
        quickTrick: 'Cặp $(2; 5)$ và $(5; 2)$ là **2 kết quả khác nhau** trong không gian mẫu 36 phần tử!',
      })
    }
  }

  // =========================================================================
  // TOPIC 5: BÀI 4 · BIỂU THỨC THỰC TẾ THEO x & TỐI ƯU (110 bài)
  // =========================================================================
  for (let i = 0; i < 110; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..27
    if (mode === 0) {
      const d = 1 + (tier % 3)
      const w = 12 + tier * 2
      const diff = 4 + (tier % 6) * 2
      const innerArea = (w + diff - 2 * d) * (w - 2 * d)
      push({
        topicId: 'g9-expr-opt',
        topicTitle: GRADE_9_TOPICS[4].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 4 TS10 TP.HCM · Khu vườn lối đi',
        title: `Tìm chiều rộng mảnh vườn (hơn kém ${diff}m, lối đi ${d}m)`,
        prompt: `Mảnh vườn HCN có chiều dài hơn chiều rộng $${diff}\\text{ m}$. Làm lối đi rộng $${d}\\text{ m}$ bao quanh bên trong 4 cạnh, phần đất trồng rau còn lại có diện tích $${innerArea}\\text{ m}^2$. Tính **chiều rộng $x$** ban đầu (m).`,
        diagram: {
          type: 'garden_rect',
          outerLengthLabel: `x + ${diff} (m)`,
          outerWidthLabel: 'x (m)',
          walkwayLabel: `${d} m`,
          innerLabel: `Đất trồng = ${innerArea} m²`,
        },
        answer: String(w),
        acceptedAnswers: [String(w)],
        unit: 'm',
        hint: `Giải $(x - ${2 * d})(x ${signExpr(diff - 2 * d)}) = ${innerArea}$ với $x > ${2 * d}$.`,
        solutionSteps: [
          `Kích thước phần trồng rau: $(x - ${2 * d})$ và $(x ${signExpr(diff - 2 * d)})$.`,
          `Giải PT bậc hai và đối chiếu điều kiện $x > ${2 * d}$, được $x = \\mathbf{${w}}\\text{ m}$.`,
        ],
        quickTrick: 'Luôn trừ $2d$ cho CẢ chiều dài và chiều rộng!',
      })
    } else if (mode === 1) {
      const cut = 2 + (tier % 4)
      const innerW = 8 + tier
      const innerL = innerW + 4 + (tier % 4) * 2
      const outerW = innerW + 2 * cut
      const outerL = innerL + 2 * cut
      const vol = innerW * innerL * cut
      push({
        topicId: 'g9-expr-opt',
        topicTitle: GRADE_9_TOPICS[4].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 4 TS10 TP.HCM · Gấp hộp',
        title: `Thể tích hộp gấp từ bìa ${outerL}×${outerW} cm cắt 4 góc ${cut} cm`,
        prompt: `Tấm bìa HCN kích thước $${outerL}\\text{ cm} \\times ${outerW}\\text{ cm}$, cắt bỏ 4 hình vuông cạnh $${cut}\\text{ cm}$ ở 4 góc rồi gấp thành hộp không nắp. Tính **thể tích hộp** ($\\text{cm}^3$).`,
        answer: String(vol),
        acceptedAnswers: [String(vol)],
        unit: 'cm³',
        hint: `Đáy hộp là $(${outerL} - ${2 * cut}) \\times (${outerW} - ${2 * cut})$, cao $${cut}\\text{ cm}$.`,
        solutionSteps: [
          `Đáy hộp: $${innerL}\\text{ cm} \\times ${innerW}\\text{ cm}$, chiều cao $h = ${cut}\\text{ cm}$.`,
          `Thể tích: $V = ${innerL} \\times ${innerW} \\times ${cut} = \\mathbf{${vol}\\text{ cm}^3}$.`,
        ],
        quickTrick: 'Công thức tổng quát: $V = x(L - 2x)(W - 2x)$.',
      })
    } else if (mode === 2) {
      const p0 = 180 + tier * 10
      const q0 = 40 + (tier % 6) * 10
      const dp = 10
      const dq = 4
      const xOpt = (p0 * dq - q0 * dp) / (2 * dp * dq)
      const pOpt = p0 - dp * xOpt
      push({
        topicId: 'g9-expr-opt',
        topicTitle: GRADE_9_TOPICS[4].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 4 TS10 TP.HCM · Tối ưu doanh thu',
        title: `Tìm giá bán tối ưu doanh thu (Giá gốc ${p0}k, bán ${q0} sp)`,
        prompt: `Bán sản phẩm giá $${p0}$ nghìn/chiếc bán được $${q0}$ chiếc/tuần. Cứ giảm $${dp}$ nghìn bán thêm được $${dq}$ chiếc. Cần bán giá **bao nhiêu nghìn đồng** để doanh thu tuần lớn nhất?`,
        answer: vnNum(pOpt, 1),
        acceptedAnswers: accNum(pOpt, 1),
        unit: 'nghìn đồng',
        hint: `Đỉnh parabol $R(x) = (${p0} - ${dp}x)(${q0} + ${dq}x)$ đạt tại trung bình cộng 2 nghiệm.`,
        solutionSteps: [
          `Hai nghiệm của $R(x) = 0$: $x_1 = ${p0 / dp},\\ x_2 = ${-q0 / dq} \\Rightarrow x_{\\text{đỉnh}} = ${vnNum(xOpt, 2)}$.`,
          `Giá bán tối ưu: $p = ${p0} - ${dp}\\cdot${vnNum(xOpt, 2)} = \\mathbf{${vnNum(pOpt, 1)}}$ nghìn đồng.`,
        ],
        quickTrick: 'Không cần khai triển — lấy ngay trung bình cộng 2 nghiệm!',
      })
    } else {
      // Mở rộng chiều dài thêm a, giảm chiều rộng b thì diện tích tăng/giảm k
      const w = 10 + tier
      const l = w + 6 + (tier % 5) * 2
      const addL = 3 + (tier % 3)
      const subW = 2
      const newArea = (l + addL) * (w - subW)
      const delta = newArea - l * w
      push({
        topicId: 'g9-expr-opt',
        topicTitle: GRADE_9_TOPICS[4].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 4 TS10 TP.HCM · Biến đổi kích thước',
        title: `Tìm chiều rộng sân HCN khi đổi kích thước (+${addL}m dài, −${subW}m rộng)`,
        prompt: `Một sân trường HCN có chiều dài hơn chiều rộng $${l - w}\\text{ m}$. Nếu tăng chiều dài thêm $${addL}\\text{ m}$ và giảm chiều rộng đi $${subW}\\text{ m}$ thì diện tích sân **${delta >= 0 ? `tăng thêm ${delta}` : `giảm đi ${Math.abs(delta)}`}$ $\\text{m}^2$**. Tính **chiều rộng ban đầu** của sân (m).`,
        answer: String(w),
        acceptedAnswers: [String(w)],
        unit: 'm',
        hint: `Gọi chiều rộng là $x$, dài là $x + ${l - w}$. Lập $(x + ${l - w + addL})(x - ${subW}) - x(x + ${l - w}) = ${delta}$.`,
        solutionSteps: [
          `Diện tích ban đầu: $x(x + ${l - w})$. Diện tích mới: $(x + ${l - w + addL})(x - ${subW})$.`,
          `Rút gọn $x^2$ triệt tiêu hoàn toàn, giải phương trình bậc nhất được $x = \\mathbf{${w}}\\text{ m}$.`,
        ],
        quickTrick: 'Bẫy: Nhầm dấu giữa "tăng thêm" ($+$) và "giảm đi" ($-$)!',
      })
    }
  }

  // =========================================================================
  // TOPIC 6: BÀI 5 · HÌNH HỌC THỰC TẾ (120 bài · 100% unique)
  // =========================================================================
  const coneTriples: Array<[number, number, number]> = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]
  for (let i = 0; i < 120; i++) {
    const mode = i % 5
    const tier = Math.floor(i / 5) // 0..23
    const p = tier % 6 // 0..5
    const q = Math.floor(tier / 6) // 0..3
    if (mode === 0) {
      const angles: Array<[number, number]> = [[28, 42], [30, 45], [30, 60], [32, 50], [35, 55], [40, 60]]
      const [alpha, beta] = angles[p]
      const d = 15 + tier * 5
      const h = d / (1 / Math.tan((alpha * Math.PI) / 180) - 1 / Math.tan((beta * Math.PI) / 180))
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 2,
        sourceTag: 'Chuẩn Bài 5 TS10 TP.HCM · 2 góc nâng',
        title: `Đo chiều cao tòa tháp (AB = ${d}m, góc nâng ${alpha}° và ${beta}°)`,
        prompt: `Đứng tại $A$ nhìn đỉnh tháp góc nâng $${alpha}^\\circ$, tiến thẳng về chân tháp một đoạn $AB = ${d}\\text{ m}$ đến $B$ nhìn đỉnh tháp góc nâng $${beta}^\\circ$. Tính chiều cao tháp (m, làm tròn hàng phần mười).`,
        diagram: {
          type: 'geometry_solid',
          variant: 'elevation_2pts',
          labels: { alpha: `${alpha}°`, beta: `${beta}°`, d: `AB = ${d}m`, h: 'h = ?' },
        },
        answer: vnNum(h, 1),
        acceptedAnswers: accNum(h, 1),
        unit: 'm',
        hint: `Dùng công thức $h = \\frac{AB}{\\cot\\alpha - \\cot\\beta}$.`,
        solutionSteps: [
          `$AH - BH = h(\\cot ${alpha}^\\circ - \\cot ${beta}^\\circ) = ${d}$.`,
          `Suy ra $h = \\frac{${d}}{\\frac{1}{\\tan ${alpha}^\\circ} - \\frac{1}{\\tan ${beta}^\\circ}} \\approx \\mathbf{${vnNum(h, 1)}\\text{ m}}$.`,
        ],
        quickTrick: '2 điểm cùng phía trừ $\\cot$, khác phía cộng $\\cot$! Nhớ để Casio chế độ Độ (`D`)!',
      })
    } else if (mode === 1) {
      const k = 2 + q // 2..5
      const R = 2.5 + p * 0.5 // 2.5..5.0
      const vEmpty = ((2 * k) / 3) * Math.PI * R ** 3
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 5 TS10 TP.HCM · Trụ & Cầu',
        title: `Khoảng trống ống trụ đựng ${k} quả bóng (R = ${vnNum(R)} cm)`,
        prompt: `Ống hình trụ đựng vừa khít **$${k}$ quả bóng** hình cầu bán kính $R = ${vnNum(R)}\\text{ cm}$. Tính thể tích phần trống ($\\text{cm}^3$, làm tròn hàng phần mười).`,
        diagram: {
          type: 'geometry_solid',
          variant: 'cylinder_balls',
          ballCount: k,
          labels: { r: `R=${vnNum(R)}cm`, h: `h=${2 * k}R`, note: `${k} quả cầu` },
        },
        answer: vnNum(vEmpty, 1),
        acceptedAnswers: accNum(vEmpty, 1),
        unit: 'cm³',
        hint: `$V_{\\text{trống}} = \\frac{1}{3}V_{\\text{trụ}} = \\frac{${2 * k}}{3}\\pi R^3$.`,
        solutionSteps: [
          `$V_{\\text{trống}} = \\frac{${2 * k}}{3}\\pi (${vnNum(R)})^3 \\approx \\mathbf{${vnNum(vEmpty, 1)}\\text{ cm}^3}$.`,
        ],
        quickTrick: 'Khoảng trống luôn đúng bằng $\\frac{1}{3}$ thể tích ống trụ!',
      })
    } else if (mode === 2) {
      const deg = [45, 60, 90, 120, 135, 150][p]
      const R = 14 + q * 4
      const r = 4 + q * 2
      const area = ((Math.PI * (R * R - r * r)) * deg) / 360
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'SGK Toán 9 GDPT 2018 · Vành khăn & Quạt tròn',
        title: `Diện tích phần kính cần gạt nước (R = ${R}, r = ${r}, góc ${deg}°)`,
        prompt: `Cần gạt nước quay góc $${deg}^\\circ$, lưỡi lau từ bán kính $r = ${r}\\text{ cm}$ đến $R = ${R}\\text{ cm}$. Tính diện tích phần kính được lau ($\\text{cm}^2$, làm tròn hàng phần mười).`,
        diagram: {
          type: 'geometry_solid',
          variant: 'sector_annulus',
          labels: { R: `R=${R}, r=${r}`, angle: `${deg}°`, note: 'Vành quạt' },
        },
        answer: vnNum(area, 1),
        acceptedAnswers: accNum(area, 1),
        unit: 'cm²',
        hint: `$S = \\frac{\\pi(R^2 - r^2)\\cdot ${deg}}{360}$.`,
        solutionSteps: [
          `$S = \\frac{\\pi(${R}^2 - ${r}^2)\\cdot ${deg}}{360} \\approx \\mathbf{${vnNum(area, 1)}\\text{ cm}^2}$.`,
        ],
        quickTrick: 'Nhớ công thức quạt tròn $S = \\frac{\\pi R^2 n}{360}$!',
      })
    } else if (mode === 3) {
      const [bR, bH, bL] = coneTriples[q]
      const scale = 1 + p // 1..6
      const r = bR * scale
      const h = bH * scale
      const l = bL * scale
      const sxq = Math.PI * r * l
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 5 TS10 TP.HCM · Hình nón',
        title: `Diện tích xung quanh nón lá (r = ${r} cm, h = ${h} cm)`,
        prompt: `Chiếc nón hình nón có bán kính đáy $r = ${r}\\text{ cm}$, chiều cao $h = ${h}\\text{ cm}$. Tính **diện tích xung quanh** ($\\text{cm}^2$, làm tròn hàng phần mười).`,
        diagram: { type: 'geometry_solid', variant: 'cone_inscribed_cylinder', labels: { H: `h = ${h} cm`, R: `r = ${r} cm`, r: `l = ${l} cm`, h: 'S_xq = πrl' } },
        answer: vnNum(sxq, 1),
        acceptedAnswers: accNum(sxq, 1),
        unit: 'cm²',
        hint: 'Tính $l = \\sqrt{r^2 + h^2}$ rồi dùng $S_{xq} = \\pi r l$.',
        solutionSteps: [
          `Đường sinh $l = \\sqrt{${r}^2 + ${h}^2} = ${l}\\text{ cm}$.`,
          `$S_{xq} = \\pi\\cdot ${r}\\cdot ${l} \\approx \\mathbf{${vnNum(sxq, 1)}\\text{ cm}^2}$.`,
        ],
        quickTrick: 'Không thay chiều cao $h$ vào công thức $S_{xq} = \\pi r l$!',
      })
    } else {
      const rBall = 1.5 + q * 0.5 // 1.5..3.0
      const kBalls = 2 + p // 2..7
      const RTube = 6 + q * 2
      const dh = (4 * kBalls * rBall ** 3) / (3 * RTube * RTube)
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 2,
        sourceTag: 'Chuẩn Bài 5 TS10 TP.HCM · Thả bi cầu dâng nước',
        title: `Thả ${kBalls} viên bi (r = ${vnNum(rBall)} cm) vào ly trụ (R = ${RTube} cm) — nước dâng bao nhiêu?`,
        prompt: `Một ly hình trụ có bán kính đáy $R = ${RTube}\\text{ cm}$ đang chứa nước. Người ta thả chìm hoàn toàn **$${kBalls}$ viên bi** đặc hình cầu bán kính $r = ${vnNum(rBall)}\\text{ cm}$ vào ly (nước không tràn). Hỏi **mực nước trong ly dâng lên thêm bao nhiêu cm** (làm tròn hàng phần trăm)?`,
        answer: vnNum(dh, 2),
        acceptedAnswers: accNum(dh, 2),
        unit: 'cm',
        hint: 'Thể tích phần nước dâng lên đúng bằng tổng thể tích các viên bi: $\\pi R^2 \\Delta h = k \\cdot \\frac{4}{3}\\pi r^3$ (chú ý $\\pi$ triệt tiêu hoàn toàn!).',
        solutionSteps: [
          `Thể tích nước dâng lên: $V_{\\text{dâng}} = \\pi R^2 \\Delta h = \\pi\\cdot ${RTube}^2 \\cdot \\Delta h$.`,
          `Tổng thể tích $${kBalls}$ viên bi: $V_{\\text{bi}} = ${kBalls} \\cdot \\frac{4}{3}\\pi (${vnNum(rBall)})^3$.`,
          `Cho $V_{\\text{dâng}} = V_{\\text{bi}}$ rồi rút gọn $\\pi$: $\\Delta h = \\frac{4\\cdot ${kBalls}\\cdot (${vnNum(rBall)})^3}{3\\cdot ${RTube}^2} \\approx \\mathbf{${vnNum(dh, 2)}\\text{ cm}}$.`,
        ],
        quickTrick: 'CÔNG THỨC 5 GIÂY KHÔNG CẦN BẤM $\\pi$: $\\Delta h = \\frac{4k r^3}{3 R^2}$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 7: BÀI 6 · HỆ PHƯƠNG TRÌNH & BPT THỰC TẾ (110 bài · 100% unique)
  // =========================================================================
  const workBaseFamilies: Array<[number, number, number]> = [[3, 6, 2], [10, 15, 6], [5, 20, 4], [14, 35, 10]]
  for (let i = 0; i < 110; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..27
    const p = tier % 7 // 0..6
    const q = Math.floor(tier / 7) // 0..3
    if (mode === 0) {
      const vBoat = 16 + p * 2
      const vWater = 2 + q
      const tDown = 2 + (p % 2)
      const tUp = 3 + (q % 2)
      const dDown = (vBoat + vWater) * tDown
      const dUp = (vBoat - vWater) * tUp
      const tTotal = tDown + tUp
      push({
        topicId: 'g9-system-ineq',
        topicTitle: GRADE_9_TOPICS[6].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 6 TS10 TP.HCM · Xuôi/Ngược dòng',
        title: `Ca nô chạy sông Sài Gòn (xuôi ${dDown} km, ngược ${dUp} km hết ${tTotal}h)`,
        prompt: `Ca nô chạy sông Sài Gòn biết vận tốc dòng nước là $${vWater}\\text{ km/h}$. Ca nô xuôi dòng $${dDown}\\text{ km}$ rồi ngược dòng $${dUp}\\text{ km}$ hết tổng $${tTotal}$ giờ. Tính **vận tốc riêng của ca nô** (km/h).`,
        answer: String(vBoat),
        acceptedAnswers: [String(vBoat)],
        unit: 'km/h',
        hint: `Giải $\\frac{${dDown}}{x + ${vWater}} + \\frac{${dUp}}{x - ${vWater}} = ${tTotal}$ với $x > ${vWater}$.`,
        solutionSteps: [
          `Gọi $x$ (km/h, $x > ${vWater}$) là vận tốc riêng của ca nô.`,
          `PT thời gian: $\\frac{${dDown}}{x + ${vWater}} + \\frac{${dUp}}{x - ${vWater}} = ${tTotal} \\Rightarrow x = \\mathbf{${vBoat}}\\text{ km/h}$.`,
        ],
        quickTrick: 'Luôn ghi điều kiện $x > v_{\\text{nước}}$!',
      })
    } else if (mode === 1) {
      const [b1, b2, bTog] = workBaseFamilies[q]
      const scale = 1 + p // 1..7
      const t1 = b1 * scale
      const t2 = b2 * scale
      const tTog = bTog * scale
      const diff = t2 - t1
      push({
        topicId: 'g9-system-ineq',
        topicTitle: GRADE_9_TOPICS[6].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 6 TS10 TP.HCM · Năng suất làm chung',
        title: `Hai đội làm chung xong trong ${tTog} ngày (chênh lệch ${diff} ngày)`,
        prompt: `Hai đội công nhân cùng làm một công trình xong trong $${tTog}$ ngày. Làm riêng thì đội 2 chậm hơn đội 1 là $${diff}$ ngày. Hỏi **đội 1** làm riêng xong trong bao nhiêu ngày?`,
        answer: String(t1),
        acceptedAnswers: [String(t1)],
        unit: 'ngày',
        hint: `Giải $\\frac{1}{x} + \\frac{1}{x + ${diff}} = \\frac{1}{${tTog}}$ với $x > ${tTog}$.`,
        solutionSteps: [
          `Gọi đội 1 làm riêng hết $x$ ngày ($x > ${tTog}$), đội 2 hết $x + ${diff}$ ngày.`,
          `Giải $\\frac{1}{x} + \\frac{1}{x + ${diff}} = \\frac{1}{${tTog}} \\Rightarrow x = \\mathbf{${t1}}$ ngày.`,
        ],
        quickTrick: 'Thời gian làm riêng luôn lớn hơn thời gian làm chung ($x > t_{\\text{chung}}$)!',
      })
    } else if (mode === 2) {
      const planA = 100 + p * 20
      const planB = 140 + q * 60
      const totalPlan = planA + planB
      const upA = 10 + (p % 3) * 5
      const upB = 15 + (q % 2) * 5
      const totalActual = Math.round(planA * (1 + upA / 100) + planB * (1 + upB / 100))
      push({
        topicId: 'g9-system-ineq',
        topicTitle: GRADE_9_TOPICS[6].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 6 TS10 TP.HCM · Hệ PT vượt mức',
        title: `Hai phân xưởng vượt mức ${upA}% & ${upB}% (kế hoạch ${totalPlan} sp)`,
        prompt: `Hai phân xưởng theo kế hoạch làm $${totalPlan}$ sản phẩm. Thực tế phân xưởng I vượt $${upA}\\%$, phân xưởng II vượt $${upB}\\%$ nên tổng làm được $${totalActual}$ sản phẩm. Tính số sản phẩm kế hoạch của **phân xưởng I**.`,
        answer: String(planA),
        acceptedAnswers: [String(planA)],
        unit: 'sản phẩm',
        hint: `Hệ: $x + y = ${totalPlan}$ và $${vnNum(upA / 100, 2)}x + ${vnNum(upB / 100, 2)}y = ${totalActual - totalPlan}$.`,
        solutionSteps: [
          `Lập hệ phương trình phần vượt mức, giải bằng thế hoặc Casio ` + '`MENU 9 → 1 → 2`' + ` được $x = \\mathbf{${planA}}$.`,
        ],
        quickTrick: 'Dùng phương trình phần VƯỢT MỨC để số gọn và không bị nhầm!',
      })
    } else {
      const v1 = 35 + p * 5
      const diffV = 8 + q * 4
      const v2 = v1 + diffV
      const tMeet = 1.5 + (q % 2) * 0.5
      const dist = (v1 + v2) * tMeet
      push({
        topicId: 'g9-system-ineq',
        topicTitle: GRADE_9_TOPICS[6].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 6 TS10 TP.HCM · Chuyển động ngược chiều',
        title: `Hai xe đi ngược chiều trên đoạn ${vnNum(dist, 1)} km gặp nhau sau ${vnNum(tMeet, 1)}h`,
        prompt: `Hai ô tô xuất phát cùng lúc từ TP.HCM và Vũng Tàu (cách nhau $${vnNum(dist, 1)}\\text{ km}$) đi ngược chiều nhau và gặp nhau sau $${vnNum(tMeet, 1)}$ giờ. Biết vận tốc xe thứ hai lớn hơn xe thứ nhất $${diffV}\\text{ km/h}$. Tính **vận tốc xe thứ nhất** (km/h).`,
        answer: String(v1),
        acceptedAnswers: [String(v1)],
        unit: 'km/h',
        hint: `Tổng vận tốc $v_1 + v_2 = \\frac{S}{t} = ${v1 + v2}$ và $v_2 - v_1 = ${diffV}$.`,
        solutionSteps: [
          `Tổng vận tốc hai xe: $v_1 + v_2 = \\frac{${vnNum(dist, 1)}}{${vnNum(tMeet, 1)}} = ${v1 + v2}\\text{ km/h}$.`,
          `Kết hợp $v_2 - v_1 = ${diffV} \\Rightarrow v_1 = \\frac{${v1 + v2} - ${diffV}}{2} = \\mathbf{${v1}}\\text{ km/h}$.`,
        ],
        quickTrick: 'Đi ngược chiều: tổng vận tốc $= S / t$; đi đuổi nhau: hiệu vận tốc $= S / t$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 8: BÀI 7 · HÌNH HỌC PHẲNG ĐƯỜNG TRÒN (110 bài · 100% unique)
  // =========================================================================
  for (let i = 0; i < 110; i++) {
    const mode = i % 4
    const tier = Math.floor(i / 4) // 0..27
    const p = tier % 7 // 0..6
    const q = Math.floor(tier / 7) // 0..3
    if (mode === 0) {
      const R = 3 + p * 2
      const kMult = [2, 2.5, 4, 5][q]
      const MO = R * kMult
      const OH = (R * R) / MO
      const MH = MO - OH
      const askMH = (p + q) % 2 === 0
      const ans = askMH ? MH : OH
      push({
        topicId: 'g9-circle-geom',
        topicTitle: GRADE_9_TOPICS[7].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 7 TS10 TP.HCM · 2 tiếp tuyến MA, MB',
        title: `Mô hình 2 tiếp tuyến (R = ${R} cm, MO = ${vnNum(MO, 1)} cm) — tính ${askMH ? 'MH' : 'OH'}`,
        prompt: `Từ $M$ ngoài $(O; R = ${R}\\text{ cm})$ với $OM = ${vnNum(MO, 1)}\\text{ cm}$, kẻ 2 tiếp tuyến $MA, MB$. Gọi $H = OM \\cap AB$. Tính độ dài **$${askMH ? 'MH' : 'OH'}$** (cm, làm tròn hàng phần trăm).`,
        diagram: { type: 'geometry_circle_orthocenter', variant: 'tangent_secant' },
        answer: vnNum(ans, 2),
        acceptedAnswers: accNum(ans, 2),
        unit: 'cm',
        hint: 'Trong $\\triangle OAM$ vuông tại $A$: $OH \\cdot OM = R^2$ và $MH = OM - OH$.',
        solutionSteps: [
          `$OH = \\frac{R^2}{OM} = \\frac{${R * R}}{${vnNum(MO, 1)}} = ${vnNum(OH, 2)}\\text{ cm}$, $MH = ${vnNum(MO, 1)} - ${vnNum(OH, 2)} = ${vnNum(MH, 2)}\\text{ cm}$.`,
          `Đáp số: **$${vnNum(ans, 2)}\\text{ cm}$**.`,
        ],
        quickTrick: 'Luôn nhớ $OM \\perp AB$ tại trung điểm $H$ của $AB$!',
      })
    } else if (mode === 1) {
      const MC = 2 + p * 2
      const CD = 3 + q * 3
      const MA = Math.sqrt(MC * (MC + CD))
      push({
        topicId: 'g9-circle-geom',
        topicTitle: GRADE_9_TOPICS[7].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 7b TS10 TP.HCM · Phương tích đường tròn',
        title: `Tính tiếp tuyến MA khi cát tuyến MC = ${MC}, CD = ${CD}`,
        prompt: `Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA$ và cát tuyến $MCD$ ($C$ giữa $M, D$) với $MC = ${MC}\\text{ cm}$, $CD = ${CD}\\text{ cm}$. Tính **$MA$** (cm, làm tròn hàng phần trăm).`,
        diagram: { type: 'geometry_circle_orthocenter', variant: 'tangent_secant' },
        answer: vnNum(MA, 2),
        acceptedAnswers: accNum(MA, 2),
        unit: 'cm',
        hint: '$MA^2 = MC \\cdot MD = MC(MC + CD)$.',
        solutionSteps: [
          `$MD = ${MC} + ${CD} = ${MC + CD}\\text{ cm}$.`,
          `$MA = \\sqrt{${MC} \\cdot ${MC + CD}} = \\sqrt{${MC * (MC + CD)}} \\approx \\mathbf{${vnNum(MA, 2)}\\text{ cm}}$.`,
        ],
        quickTrick: 'Bẫy: Đừng quên cộng $MD = MC + CD$!',
      })
    } else if (mode === 2) {
      const R = 4 + p * 2
      const angleA = [30, 45, 60, 75][q]
      const AH = 2 * R * Math.cos((angleA * Math.PI) / 180)
      push({
        topicId: 'g9-circle-geom',
        topicTitle: GRADE_9_TOPICS[7].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: tier < 2,
        sourceTag: 'Chuẩn Bài 7c TS10 TP.HCM · Mô hình Trực tâm H',
        title: `Mô hình Trực tâm H (R = ${R} cm, góc A = ${angleA}°) — tính AH`,
        prompt: `Tam giác nhọn $ABC$ nội tiếp $(O; R = ${R}\\text{ cm})$ có $\\widehat{BAC} = ${angleA}^\\circ$, trực tâm $H$. Tính độ dài **$AH$** (cm, làm tròn hàng phần trăm).`,
        diagram: { type: 'geometry_circle_orthocenter', variant: 'orthocenter' },
        answer: vnNum(AH, 2),
        acceptedAnswers: accNum(AH, 2),
        unit: 'cm',
        hint: 'Kẻ đường kính $AK$, chứng minh $BHCK$ là hình bình hành $\\Rightarrow AH = 2OM = 2R\\cos A$.',
        solutionSteps: [
          `Kẻ đường kính $AK$, chứng minh $BHCK$ là HBH $\\Rightarrow AH = 2OM = 2R\\cos ${angleA}^\\circ \\approx \\mathbf{${vnNum(AH, 2)}\\text{ cm}}$.`,
        ],
        quickTrick: 'Công thức tủ Bài 7c: $AH = 2OM = 2R\\cos A$ và $BC = 2R\\sin A$!',
      })
    } else {
      const R = 5 + p * 2
      const angleA = [30, 45, 60, 72][q]
      const BC = 2 * R * Math.sin((angleA * Math.PI) / 180)
      push({
        topicId: 'g9-circle-geom',
        topicTitle: GRADE_9_TOPICS[7].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 7 TS10 TP.HCM · Định lý sin đường tròn',
        title: `Tính độ dài dây cung BC (R = ${R} cm, góc nội tiếp A = ${angleA}°)`,
        prompt: `Tam giác $ABC$ nội tiếp đường tròn $(O; R = ${R}\\text{ cm})$ có $\\widehat{BAC} = ${angleA}^\\circ$. Tính độ dài cạnh **$BC$** (cm, làm tròn hàng phần trăm).`,
        diagram: { type: 'geometry_circle_orthocenter', variant: 'orthocenter', caption: `Công thức định lý sin đường tròn: BC = 2R·sin(${angleA}°)` },
        answer: vnNum(BC, 2),
        acceptedAnswers: accNum(BC, 2),
        unit: 'cm',
        hint: 'Góc ở tâm $\\widehat{BOC} = 2\\widehat{BAC}$, dùng tam giác vuông $OBM$ có $BC = 2R\\sin\\widehat{BAC}$.',
        solutionSteps: [
          `Gọi $M$ là trung điểm $BC \\Rightarrow OM \\perp BC$ và $\\widehat{BOM} = \\widehat{BAC} = ${angleA}^\\circ$.`,
          `$BC = 2BM = 2R\\sin ${angleA}^\\circ = ${2 * R}\\sin ${angleA}^\\circ \\approx \\mathbf{${vnNum(BC, 2)}\\text{ cm}}$.`,
        ],
        quickTrick: 'Mối liên hệ cực gọn: $BC = 2R\\sin A$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 9: CĂN BẬC HAI – CĂN BẬC BA & RÚT GỌN NÂNG CAO (80 bài · 100% unique)
  // =========================================================================
  const sqList9 = [9, 16, 25, 36, 49, 64, 81, 100, 121]
  const remList9 = [4, 5, 6, 7, 8, 9, 10, 12, 15]
  for (let i = 0; i < 80; i++) {
    const mode = i % 3
    const tier = Math.floor(i / 3) // 0..26
    const p = tier % 9 // 0..8
    const q = Math.floor(tier / 9) // 0..2
    if (mode === 0) {
      const B = sqList9[p]
      const A = [2, 3, 5][q]
      const sum = B + A
      const prod = B * A
      const ans = 2 * Math.sqrt(B)
      push({
        topicId: 'g9-radicals',
        topicTitle: GRADE_9_TOPICS[8].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 Toán 9 · Căn kép',
        title: `Rút gọn $\\sqrt{${sum} - 2\\sqrt{${prod}}} + \\sqrt{${sum} + 2\\sqrt{${prod}}}$`,
        prompt: `Tính giá trị chính xác biểu thức $P = \\sqrt{${sum} - 2\\sqrt{${prod}}} + \\sqrt{${sum} + 2\\sqrt{${prod}}}$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Tách thành $(\\sqrt{${B}} \\pm \\sqrt{${A}})^2$.`,
        solutionSteps: [
          `$P = |\\sqrt{${B}} - \\sqrt{${A}}| + (\\sqrt{${B}} + \\sqrt{${A}}) = 2\\sqrt{${B}} = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Tách căn kép bằng Casio `MENU 9 → 2 → 2` cho $X^2 - SX + P = 0$!',
      })
    } else if (mode === 1) {
      const d = 1 + q
      const k = 2 + (p % 3)
      const rem = remList9[p]
      const r = k * d + rem
      let count = 0
      const xs: number[] = []
      for (let div = 1; div <= rem; div++) {
        if (rem % div === 0 && div >= d) {
          count++
          xs.push((div - d) ** 2)
        }
      }
      push({
        topicId: 'g9-radicals',
        topicTitle: GRADE_9_TOPICS[8].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao Toán 9 · Tìm x nguyên',
        title: `Đếm số x nguyên ≥ 0 để $P = \\frac{${k}\\sqrt{x} + ${r}}{\\sqrt{x} + ${d}} \\in \\mathbb{Z}$`,
        prompt: `Có bao nhiêu **số nguyên không âm $x$** để biểu thức $P = \\frac{${k}\\sqrt{x} + ${r}}{\\sqrt{x} + ${d}}$ nhận giá trị nguyên?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: `Tách $P = ${k} + \\frac{${rem}}{\\sqrt{x} + ${d}}$ rồi xét các ước dương $\\ge ${d}$ của $${rem}$.`,
        solutionSteps: [
          `Để $P \\in \\mathbb{Z}$ thì $(\\sqrt{x} + ${d}) \\in \\text{Ư}(${rem})$ và $\\sqrt{x} + ${d} \\ge ${d}$.`,
          `Tìm được $x \\in \\{${xs.join('; ')}\\}$ → có **$${count}$ giá trị**.`,
        ],
        quickTrick: 'Không lấy các ước nhỏ hơn $d$ vì $\\sqrt{x} \\ge 0$!',
      })
    } else {
      const a = 2 + q
      const cVal = 3 + p
      const xSol = 2 + p + q
      const b = cVal * cVal - a * xSol
      push({
        topicId: 'g9-radicals',
        topicTitle: GRADE_9_TOPICS[8].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 Toán 9 · PT chứa căn',
        title: `Giải phương trình $\\sqrt{${a}x ${signExpr(b)}} = ${cVal}$`,
        prompt: `Tìm nghiệm $x$ của phương trình $\\sqrt{${a}x ${signExpr(b)}} = ${cVal}$.`,
        answer: String(xSol),
        acceptedAnswers: [String(xSol)],
        hint: `Bình phương hai vế (điều kiện biểu thức trong căn $\\ge 0$): $${a}x ${signExpr(b)} = ${cVal * cVal}$.`,
        solutionSteps: [
          `Bình phương 2 vế: $${a}x ${signExpr(b)} = ${cVal * cVal} \\Leftrightarrow ${a}x = ${a * xSol} \\Leftrightarrow x = \\mathbf{${xSol}}$.`,
        ],
        quickTrick: 'Luôn kiểm tra lại nghiệm thay vào vế trái xem căn có nghĩa không!',
      })
    }
  }

  // =========================================================================
  // TOPIC 10: BĐT AM-GM, BPT BẬC NHẤT & HỆ THỨC LƯỢNG (80 bài · 100% unique)
  // =========================================================================
  for (let i = 0; i < 80; i++) {
    const mode = i % 3
    const tier = Math.floor(i / 3) // 0..26
    const p = tier % 9 // 0..8
    const q = Math.floor(tier / 9) // 0..2
    if (mode === 0) {
      const a = 1 + q * 2
      const k = 2 + p
      const minVal = 2 * k + a
      push({
        topicId: 'g9-ineq-func',
        topicTitle: GRADE_9_TOPICS[9].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao Toán 9 · BĐT AM-GM (Cauchy)',
        title: `Tìm GTNN của $P = x + \\frac{${k * k}}{x - ${a}}$ với $x > ${a}$`,
        prompt: `Với $x > ${a}$, tìm **giá trị nhỏ nhất** của biểu thức $P = x + \\frac{${k * k}}{x - ${a}}$.`,
        answer: String(minVal),
        acceptedAnswers: [String(minVal)],
        hint: `Tách $P = (x - ${a}) + \\frac{${k * k}}{x - ${a}} + ${a}$ rồi áp dụng Cauchy 2 số dương!`,
        solutionSteps: [
          `Vì $x > ${a}$ nên $x - ${a} > 0$. Viết $P = (x - ${a}) + \\frac{${k * k}}{x - ${a}} + ${a}$.`,
          `Theo BĐT AM-GM: $(x - ${a}) + \\frac{${k * k}}{x - ${a}} \\ge 2\\sqrt{${k * k}} = ${2 * k}$.`,
          `Suy ra $P \\ge ${2 * k} + ${a} = \\mathbf{${minVal}}$ (dấu "=" khi $x = ${a + k}$).`,
        ],
        quickTrick: 'Kỹ thuật thêm–bớt để triệt tiêu $(x - a)$ dưới mẫu trước khi áp dụng AM-GM!',
      })
    } else if (mode === 1) {
      const targetAvg = [7.5, 8, 8.5][q]
      const s1 = 5.5 + p * 0.25
      const s2 = 7 + q * 0.5
      const needS3 = targetAvg * 3 - s1 - s2
      push({
        topicId: 'g9-ineq-func',
        topicTitle: GRADE_9_TOPICS[9].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 2 Toán 9 · Bất phương trình thực tế',
        title: `Tính điểm tối thiểu môn thứ 3 để đạt trung bình ≥ ${vnNum(targetAvg, 1)}`,
        prompt: `Bạn An có điểm 2 bài kiểm tra đầu là $${vnNum(s1, 2)}$ và $${vnNum(s2, 1)}$. Hỏi bài kiểm tra thứ ba bạn An cần đạt **ít nhất bao nhiêu điểm** để điểm trung bình 3 bài đạt từ $${vnNum(targetAvg, 1)}$ điểm trở lên?`,
        answer: vnNum(needS3, 2),
        acceptedAnswers: accNum(needS3, 2),
        hint: `Giải $\\frac{${vnNum(s1, 2)} + ${vnNum(s2, 1)} + x}{3} \\ge ${vnNum(targetAvg, 1)}$.`,
        solutionSteps: [
          `$${vnNum(s1, 2)} + ${vnNum(s2, 1)} + x \\ge ${vnNum(targetAvg * 3, 1)} \\Leftrightarrow x \\ge \\mathbf{${vnNum(needS3, 2)}}$.`,
        ],
        quickTrick: 'Nhân ngay số môn với điểm trung bình mục tiêu rồi trừ các môn đã biết!',
      })
    } else {
      const hyp = 8 + p * 4
      const angle = [30, 45, 60][q]
      const opp = hyp * Math.sin((angle * Math.PI) / 180)
      push({
        topicId: 'g9-ineq-func',
        topicTitle: GRADE_9_TOPICS[9].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 4 Toán 9 · Tỉ số lượng giác',
        title: `Tính cạnh góc vuông đối diện góc ${angle}° (cạnh huyền ${hyp} cm)`,
        prompt: `Cho $\\triangle ABC$ vuông tại $A$ có cạnh huyền $BC = ${hyp}\\text{ cm}$ và góc $\\widehat{B} = ${angle}^\\circ$. Tính độ dài cạnh **$AC$** (cm, làm tròn hàng phần trăm).`,
        diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { a: `BC = ${hyp} cm`, b: 'AC = ?', c: 'AB', angle: `${angle}°` } },
        answer: vnNum(opp, 2),
        acceptedAnswers: accNum(opp, 2),
        unit: 'cm',
        hint: 'Cạnh góc vuông = cạnh huyền $\\times \\sin(\\text{góc đối})$.',
        solutionSteps: [
          `$AC = BC \\cdot \\sin B = ${hyp} \\cdot \\sin ${angle}^\\circ \\approx \\mathbf{${vnNum(opp, 2)}\\text{ cm}}$.`,
        ],
        quickTrick: 'Thần chú: "Sin đi học (Đối/Huyền) – Cos không hư (Kề/Huyền) – Tan đoàn kết (Đối/Kề)"!',
      })
    }
  }

  return list
}

let cachedGrade9Bank: MasterProblem[] | null = null

export function getGrade9MasterBank(): MasterProblem[] {
  if (!cachedGrade9Bank) {
    cachedGrade9Bank = buildGrade9Bank()
  }
  return cachedGrade9Bank
}
