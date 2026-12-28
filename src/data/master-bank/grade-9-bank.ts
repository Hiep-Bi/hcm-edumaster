import type { MasterProblem, MasterTopicMeta } from '@/types/master-bank'

export const GRADE_9_TOPICS: MasterTopicMeta[] = [
  {
    id: 'g9-hcm-real',
    grade: 9,
    title: 'Đề thật TS10 TP.HCM (2023–2026) & Thực tế trọng điểm',
    shortLabel: 'Đề thật TP.HCM',
    badge: '⭐ Trọng tâm số 1',
    description:
      'Tuyển tập bài toán thực tế chuẩn đề chính thức Sở GD-ĐT TP.HCM: thuê pin xe máy điện, khu vườn lối đi, hộp bóng tennis, hóa đơn nước SAWACO, Metro số 1, giảm giá kép.',
  },
  {
    id: 'g9-parabola',
    grade: 9,
    title: 'Bài 1 · Parabol y = ax² & Tương giao đường thẳng (d)',
    shortLabel: 'Bài 1 · Parabol',
    badge: '1,5 điểm',
    description:
      'Vẽ đồ thị, tìm điểm thuộc (P) thỏa điều kiện tung độ/hoành độ và tìm tọa độ giao điểm (P) với (d) kèm đồ thị trực quan.',
  },
  {
    id: 'g9-viete',
    grade: 9,
    title: 'Bài 2 · PT bậc hai & Viète (Đối xứng + Hạ bậc + Tham số m)',
    shortLabel: 'Bài 2 · Viète',
    badge: '1,0 điểm',
    description:
      'Không giải PT tính biểu thức đối xứng, kỹ thuật hạ bậc biểu thức không đối xứng chuẩn TP.HCM và biện luận tham số m.',
  },
  {
    id: 'g9-stat-prob',
    grade: 9,
    title: 'Bài 3 · Thống kê & Xác suất thực tế',
    shortLabel: 'Bài 3 · Xác suất',
    badge: '1,0 điểm',
    description:
      'Đọc bảng tần số, biểu đồ cột/tròn, tính tần số tương đối và xác suất biến cố cổ điển, biến cố đối.',
  },
  {
    id: 'g9-expr-opt',
    grade: 9,
    title: 'Bài 4 · Biểu thức thực tế theo x & Tối ưu diện tích',
    shortLabel: 'Bài 4 · Biểu thức x',
    badge: '1,5 điểm',
    description:
      'Lập công thức diện tích/chi phí theo ẩn x (mảnh vườn, lối đi, mở rộng sân) và giải phương trình tìm kích thước chuẩn xác.',
  },
  {
    id: 'g9-solid-trig',
    grade: 9,
    title: 'Bài 5 · Hình học thực tế (Góc nâng–hạ, Trụ–Nón–Cầu, Quạt tròn)',
    shortLabel: 'Bài 5 · Hình thực tế',
    badge: '1,0 điểm',
    description:
      'Đo chiều cao công trình bằng 2 góc nâng, thể tích hình trụ–nón–cầu, phần trống hộp bóng, diện tích hình quạt tròn và vành khăn.',
  },
  {
    id: 'g9-system-ineq',
    grade: 9,
    title: 'Bài 6 · Hệ phương trình & BPT thực tế (Chuyển động, Năng suất)',
    shortLabel: 'Bài 6 · Hệ PT & BPT',
    badge: '1,0 điểm',
    description:
      'Năng suất làm chung–làm riêng, ca nô xuôi ngược dòng sông Sài Gòn, bài toán mua sắm giảm giá và bất phương trình dự trù chi phí.',
  },
  {
    id: 'g9-circle-geom',
    grade: 9,
    title: 'Bài 7 · Hình học phẳng Đường tròn (Tứ giác nội tiếp & Bài 7c)',
    shortLabel: 'Bài 7 · Hình tròn',
    badge: '3,0 điểm',
    description:
      '7 mô hình kinh điển TP.HCM: trực tâm H, 2 tiếp tuyến cắt cát tuyến, hệ thức tích MA² = MH·MO = MC·MD và tính độ dài/diện tích.',
  },
  {
    id: 'g9-radicals',
    grade: 9,
    title: 'Căn bậc hai – Căn bậc ba & Rút gọn nâng cao',
    shortLabel: 'Căn thức & Rút gọn',
    badge: 'Nền tảng + VDC',
    description:
      'Trục căn thức, hằng đẳng thức √(A²) = |A|, tìm giá trị nguyên của x và GTNN/GTLN biểu thức căn.',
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
    const code = `L9-${String(seq).padStart(3, '0')}`
    list.push({
      id: `mb-g9-${seq}`,
      code,
      grade: 9,
      ...item,
    })
    seq++
  }

  // =========================================================================
  // TOPIC 1: ĐỀ THẬT TS10 TP.HCM (2023–2026) & THỰC TẾ TRỌNG ĐIỂM (45 bài)
  // =========================================================================
  // Flagship 1: Gói thuê pin xe máy điện (Đề thật TS10 TP.HCM 2024)
  push({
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
  })

  // Flagship 2: Khu vườn 2x × x lối đi 2m (Đề thật TS10 TP.HCM 2024)
  push({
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
  })

  // Flagship 3: Hộp bóng tennis 4 quả (Đề thật TS10 TP.HCM 2024)
  push({
    topicId: 'g9-hcm-real',
    topicTitle: GRADE_9_TOPICS[0].title,
    difficulty: 'VAN_DUNG',
    format: 'SHORT_ANSWER',
    isRealExam: true,
    sourceTag: 'Đề chính thức TS10 TP.HCM 2024',
    title: 'Thể tích phần trống hộp hình trụ đựng 4 quả bóng tennis',
    prompt:
      'Một hộp hình trụ đựng vừa khít **4 quả bóng tennis** hình cầu xếp chồng thẳng đứng (các quả bóng tiếp xúc nhau, tiếp xúc thành hộp và 2 nắp đáy). Biết bán kính mỗi quả bóng là $R = 3{,}25\\text{ cm}$. Tính **thể tích phần không gian trống** bên trong hộp (làm tròn đến hàng phần mười, đơn vị $\\text{cm}^3$, lấy $\\pi \\approx 3{,}14159$).',
    diagram: {
      type: 'geometry_solid',
      variant: 'cylinder_balls',
      ballCount: 4,
      labels: {
        r: 'R = 3,25 cm',
        h: 'h = 8R = 26 cm',
        note: '4 quả cầu vừa khít',
      },
      caption: 'Bài 5 Đề TS10 TP.HCM: Thể tích bóng luôn chiếm đúng 2/3 thể tích hộp trụ!',
    },
    answer: '287,6',
    acceptedAnswers: ['287,6', '287.6', '287,59', '287.59'],
    unit: 'cm³',
    hint: 'Chiều cao hộp trụ $h = 4 \\times 2R = 8R$. Tính $V_{\\text{trống}} = V_{\\text{trụ}} - 4 V_{\\text{cầu}}$.',
    solutionSteps: [
      'Bán kính đáy hộp trụ bằng bán kính bóng: $R = 3{,}25\\text{ cm}$.',
      'Chiều cao hộp trụ bằng 4 lần đường kính bóng: $h = 4 \\times (2R) = 8R = 26\\text{ cm}$.',
      'Thể tích hộp trụ: $V_{\\text{trụ}} = \\pi R^2 h = 8\\pi R^3$.',
      'Tổng thể tích 4 quả bóng: $4 V_{\\text{cầu}} = 4 \\cdot \\frac{4}{3}\\pi R^3 = \\frac{16}{3}\\pi R^3$.',
      'Thể tích phần trống: $V_{\\text{trống}} = \\left(8 - \\frac{16}{3}\\right)\\pi R^3 = \\frac{8}{3}\\pi (3{,}25)^3 \\approx \\mathbf{287{,}6\\text{ cm}^3}$.',
    ],
    quickTrick:
      'CÔNG THỨC ĐỈNH CAO Archimedes: Với $k$ quả cầu xếp vừa khít trong ống trụ, bóng luôn chiếm **đúng $\\frac{2}{3}$** và khoảng trống luôn chiếm **đúng $\\frac{1}{3}$** thể tích ống trụ: $V_{\\text{trống}} = \\frac{2k}{3}\\pi R^3$!',
    casioTip: 'Nhập thẳng `(8/3) * SHIFT π * 3.25^3 =` → `287.588...` → làm tròn `287,6`.',
  })

  // Flagship 4: Biểu đồ 300 khách bảo hiểm (Đề thật TS10 TP.HCM 2025)
  push({
    topicId: 'g9-hcm-real',
    topicTitle: GRADE_9_TOPICS[0].title,
    difficulty: 'THONG_HIEU',
    format: 'SHORT_ANSWER',
    isRealExam: true,
    sourceTag: 'Đề chính thức TS10 TP.HCM 2025',
    title: 'Xác suất chọn khách hàng từ khảo sát 300 người TP.HCM',
    prompt:
      'Một công ty bảo hiểm tại TP.HCM khảo sát $300$ khách hàng về độ tuổi mua gói sức khỏe, thu được bảng tần số theo biểu đồ cột bên dưới. Chọn ngẫu nhiên $1$ khách hàng trong $300$ người đó. Tính **xác suất** (viết dưới dạng số thập phân) để người được chọn thuộc nhóm tuổi **từ 30 đến dưới 50 tuổi**.',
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
      caption: 'Biểu đồ tần số mẫu chuẩn Bài 3 Đề TS10 TP.HCM',
    },
    answer: '0,6',
    acceptedAnswers: ['0,6', '0.6', '3/5', '60%'],
    hint: 'Cộng tần số hai nhóm $[30;40)$ và $[40;50)$ rồi chia cho tổng $n = 300$.',
    solutionSteps: [
      'Không gian mẫu có tổng số khách hàng: $n(\\Omega) = 45 + 96 + 84 + 51 + 24 = 300$.',
      'Số khách hàng thuộc nhóm tuổi từ 30 đến dưới 50 tuổi (gồm $[30;40)$ và $[40;50)$): $n(A) = 96 + 84 = 180$.',
      'Xác suất cần tìm: $P(A) = \\frac{180}{300} = \\frac{3}{5} = \\mathbf{0{,}6}$.',
    ],
    quickTrick:
      'Kiểm tra tổng tất cả các cột trước khi chia để chắc chắn không đọc sót cột nào. "Từ 30 đến dưới 50" gồm đúng 2 cột $[30;40)$ và $[40;50)$.',
  })

  // Flagship 5: Hóa đơn nước SAWACO TP.HCM bậc thang
  push({
    topicId: 'g9-hcm-real',
    topicTitle: GRADE_9_TOPICS[0].title,
    difficulty: 'VAN_DUNG',
    format: 'SHORT_ANSWER',
    isRealExam: true,
    sourceTag: 'Thực tế TP.HCM · SAWACO',
    title: 'Tính hóa đơn tiền nước sinh hoạt SAWACO bậc thang',
    prompt:
      'Tại TP.HCM, định mức nước sạch là $4\\text{ m}^3$/người/tháng. Bậc 1 (trong định mức): $6\\,700$ đ/$\\text{m}^3$; Bậc 2 (vượt định mức đến $6\\text{ m}^3$/người): $12\\,900$ đ/$\\text{m}^3$; Bậc 3 (trên $6\\text{ m}^3$/người): $14\\,400$ đ/$\\text{m}^3$. Gia đình bạn Bin có **4 người**, tháng 5 dùng hết $28\\text{ m}^3$ nước. Tính tổng tiền nước chưa gồm thuế/phí (đơn vị: **nghìn đồng**).',
    answer: '268',
    acceptedAnswers: ['268', '268000', '268,0'],
    unit: 'nghìn đồng',
    hint: '4 người → Bậc 1 tối đa $4\\times 4 = 16\\text{ m}^3$; Bậc 2 thêm $4\\times 2 = 8\\text{ m}^3$; phần dư rơi vào Bậc 3!',
    solutionSteps: [
      'Định mức Bậc 1 cho 4 người: $4 \\times 4 = 16\\text{ m}^3$ → Tiền Bậc 1: $16 \\times 6{,}7 = 107{,}2$ (nghìn đồng).',
      'Định mức Bậc 2 (từ $4$ đến $6\\text{ m}^3$/người): $4 \\times (6 - 4) = 8\\text{ m}^3$ → Tiền Bậc 2: $8 \\times 12{,}9 = 103{,}2$ (nghìn đồng).',
      'Lượng nước ở Bậc 3: $28 - 16 - 8 = 4\\text{ m}^3$ → Tiền Bậc 3: $4 \\times 14{,}4 = 57{,}6$ (nghìn đồng).',
      'Tổng tiền nước: $107{,}2 + 103{,}2 + 57{,}6 = \\mathbf{268}$ (nghìn đồng).',
    ],
    quickTrick:
      'Bẫy kinh điển bài bậc thang SAWACO: Bậc 2 chỉ có bề rộng $(6 - 4) = 2\\text{ m}^3$/người chứ KHÔNG phải $6\\text{ m}^3$/người! Luôn kẻ 3 mốc $0 \\to 16 \\to 24 \\to 28$.',
  })

  // Flagship 6: Metro số 1 Bến Thành - Suối Tiên
  push({
    topicId: 'g9-hcm-real',
    topicTitle: GRADE_9_TOPICS[0].title,
    difficulty: 'THONG_HIEU',
    format: 'SHORT_ANSWER',
    isRealExam: true,
    sourceTag: 'Thực tế TP.HCM · Metro số 1',
    title: 'Tối ưu chọn vé tháng học sinh tuyến Metro số 1',
    prompt:
      'Trên tuyến **Metro số 1 (Bến Thành – Suối Tiên)**, vé lượt thanh toán không tiền mặt từ ga Thủ Đức đến ga Bến Thành là $12\\,000$ đồng/lượt. Vé tháng ưu đãi học sinh – sinh viên là $150\\,000$ đồng/tháng (đi không giới hạn). Bạn Tiền đi học bằng Metro khứ hồi (2 lượt/ngày). Hỏi trong tháng bạn Tiền đi **ít nhất bao nhiêu ngày** thì mua vé tháng tiết kiệm hơn mua vé lượt?',
    answer: '7',
    acceptedAnswers: ['7', '7 ngày'],
    unit: 'ngày',
    hint: 'Mỗi ngày đi khứ hồi tốn $2 \\times 12\\,000 = 24\\,000$ đồng. Giải $24\\,000x > 150\\,000$.',
    solutionSteps: [
      'Gọi $x$ (ngày, $x \\in \\mathbb{N}^*$) là số ngày đi Metro trong tháng.',
      'Tiền vé lượt cho $x$ ngày (mỗi ngày 2 lượt đi–về): $24\\,000x$ (đồng).',
      'Để mua vé tháng tiết kiệm hơn: $24\\,000x > 150\\,000 \\Leftrightarrow x > \\frac{150}{24} = 6{,}25$.',
      'Vì $x$ nguyên dương nên ít nhất là **$7$ ngày**.',
    ],
    quickTrick:
      'Bẫy: Quên nhân $2$ cho chữ **"khứ hồi"** nên ra $13$ ngày thay vì $7$ ngày! Gạch chân ngay từ khóa "khứ hồi / đi và về".',
  })

  // Flagship 7: Đề thật TS10 TP.HCM 2026 - Bài 2 Viète
  push({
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
      'Vì $a \\cdot c = 2 \\cdot (-4) = -8 < 0$ (hoặc $\\Delta = (-3)^2 - 4(2)(-4) = 41 > 0$) nên phương trình có 2 nghiệm phân biệt $x_1, x_2$.',
      'Theo định lý Viète: $x_1 + x_2 = \\frac{3}{2}$ và $x_1x_2 = \\frac{-4}{2} = -2$.',
      'Biến đổi: $A = (x_1 + x_2)^2 - 2x_1x_2 + \\frac{1}{2}(x_1 + x_2) = \\left(\\frac{3}{2}\\right)^2 - 2(-2) + \\frac{1}{2}\\cdot\\frac{3}{2} = \\frac{9}{4} + 4 + \\frac{3}{4} = \\mathbf{7}$.',
    ],
    quickTrick: 'Chú ý dấu âm của $x_1x_2 = -2$ khi thay vào $-2x_1x_2 = +4$ — cực nhiều bạn trừ nhầm thành $-4$!',
  })

  // Flagship 8: Đề thật TS10 TP.HCM 2026 - Bài 3 Biểu đồ điện thoại
  push({
    topicId: 'g9-hcm-real',
    topicTitle: GRADE_9_TOPICS[0].title,
    difficulty: 'NHAN_BIET',
    format: 'SHORT_ANSWER',
    isRealExam: true,
    sourceTag: 'Đề chính thức TS10 TP.HCM 2026 · Bài 3',
    title: 'Đề thật TS10 TP.HCM 2026 · Bài 3: Xác suất sử dụng điện thoại ≤ 3h/ngày',
    prompt:
      'Biểu đồ cột dưới đây thống kê thời gian sử dụng điện thoại mỗi ngày của học sinh lớp 9. Nhà trường khuyến nghị học sinh dùng điện thoại **không quá $3$ giờ/ngày**. Chọn ngẫu nhiên $1$ học sinh trong cuộc khảo sát, tính **xác suất** (số thập phân) học sinh đó thực hiện đúng khuyến nghị.',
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
    acceptedAnswers: ['0,7', '0.7', '7/10', '70%'],
    hint: 'Tổng số HS $n(\\Omega) = 12 + 28 + 30 + 20 + 10 = 100$. "Không quá 3 giờ" gồm các cột $1$h, $2$h và $3$h!',
    solutionSteps: [
      'Tổng số học sinh được khảo sát: $n(\\Omega) = 12 + 28 + 30 + 20 + 10 = 100$.',
      'Số học sinh dùng $\\le 3$ giờ/ngày: $n(B) = 12 + 28 + 30 = 70$.',
      'Xác suất cần tìm: $P(B) = \\frac{70}{100} = \\mathbf{0{,}7}$.',
    ],
    quickTrick: 'Chú ý ngôn từ "không quá 3 giờ" nghĩa là $\\le 3$ (CÓ tính cả cột 3 giờ!), còn "dưới 3 giờ" mới là $< 3$!',
  })

  // Flagship 9: Đề thật TS10 TP.HCM 2025 - Bài 5 Thùng carton 12 hộp bóng tennis
  push({
    topicId: 'g9-hcm-real',
    topicTitle: GRADE_9_TOPICS[0].title,
    difficulty: 'VAN_DUNG',
    format: 'SHORT_ANSWER',
    isRealExam: true,
    sourceTag: 'Đề chính thức TS10 TP.HCM 2025 · Bài 5',
    title: 'Đề thật TS10 TP.HCM 2025 · Bài 5: Diện tích bìa carton đựng 12 hộp bóng tennis',
    prompt:
      'Mỗi ống trụ đựng vừa khít $4$ quả bóng tennis hình cầu có diện tích mặt cầu mỗi quả là $S = 132{,}67\\text{ cm}^2$ (suy ra bán kính $R \\approx 3{,}25\\text{ cm}$). Người ta đóng **12 ống bóng** đó vừa khít vào một thùng carton hình hộp chữ nhật có nắp xếp theo lưới **$4 \\times 3$ ống đứng**. Tính **diện tích bìa carton tối thiểu** để làm thùng (đơn vị **$\\text{m}^2$**, làm tròn hàng phần trăm).',
    diagram: {
      type: 'geometry_solid',
      variant: 'cylinder_balls',
      ballCount: 4,
      labels: {
        r: 'd = 6,5 cm',
        h: 'h = 26 cm',
        note: 'Thùng 4×3 ống đứng',
      },
      caption: 'Mỗi ống đường kính 6,5 cm, cao 26 cm ⇒ Thùng 26 × 19,5 × 26 cm',
    },
    answer: '0,34',
    acceptedAnswers: ['0,34', '0.34'],
    unit: 'm²',
    hint: 'Đường kính $d = 6{,}5\\text{ cm}$. Thùng có 3 kích thước $a = 4d = 26\\text{ cm}$, $b = 3d = 19{,}5\\text{ cm}$, $c = 4d = 26\\text{ cm}$. Đổi $\\text{cm}^2 \\to \\text{m}^2$ chia cho $10\\,000$!',
    solutionSteps: [
      'Từ $4\\pi R^2 = 132{,}67 \\Rightarrow R \\approx 3{,}25\\text{ cm} \\Rightarrow$ đường kính mỗi bóng (và đường kính ống) $d = 6{,}5\\text{ cm}$.',
      'Kích thước thùng carton $4\\times 3$ ống đứng: dài $a = 4\\cdot 6{,}5 = 26\\text{ cm}$, rộng $b = 3\\cdot 6{,}5 = 19{,}5\\text{ cm}$, cao $c = 4\\cdot 6{,}5 = 26\\text{ cm}$.',
      'Diện tích toàn phần: $S_{tp} = 2(ab + bc + ca) = 2(26\\cdot 19{,}5 + 19{,}5\\cdot 26 + 26\\cdot 26) = 3380\\text{ cm}^2$.',
      'Đổi sang mét vuông: $3380\\text{ cm}^2 = 0{,}338\\text{ m}^2 \\approx \\mathbf{0{,}34\\text{ m}^2}$.',
    ],
    quickTrick: 'BẪY CHẾT NGƯỜI: Đổi $\\text{cm}^2 \\to \\text{m}^2$ phải chia cho **$10\\,000$** (rất nhiều bạn chia nhầm $100$)!',
  })

  // Flagship 10: Đề thật TS10 TP.HCM 2025 - Bài 6 Chuyển động trên công viên hình vuông
  push({
    topicId: 'g9-hcm-real',
    topicTitle: GRADE_9_TOPICS[0].title,
    difficulty: 'VAN_DUNG_CAO',
    format: 'SHORT_ANSWER',
    isRealExam: true,
    sourceTag: 'Đề chính thức TS10 TP.HCM 2025 · Bài 6 (Câu phân loại)',
    title: 'Đề thật TS10 TP.HCM 2025 · Bài 6: Hai bạn chạy ngược chiều quanh công viên hình vuông',
    prompt:
      'Từ đỉnh $A$ của công viên hình vuông $ABCD$ cạnh $a\\text{ (km)}$, Hòa chạy theo chiều $A \\to B \\to C \\to D$ và Bình chạy ngược lại theo chiều $A \\to D \\to C \\to B$ cùng lúc với vận tốc không đổi. Hai bạn gặp nhau lần thứ nhất tại $E \\in CD$ với $AE = 1\\text{ km}$, và gặp nhau lần thứ hai tại $F \\in AB$ với $AF = 0{,}4\\text{ km}$. Tính **cạnh $a$** của công viên hình vuông (đơn vị: km).',
    answer: '0,8',
    acceptedAnswers: ['0,8', '0.8', '4/5'],
    unit: 'km',
    hint: 'Từ lúc xuất phát đến lần gặp 2, tổng quãng đường gấp ĐÔI lần gặp 1 ($8a$ vs $4a$) $\\Rightarrow$ quãng đường Bình đi cũng gấp đôi: $4a - 0{,}4 = 2(a + DE)$!',
    solutionSteps: [
      'Lần gặp 1 (tại $E \\in CD$): tổng quãng đường hai bạn đi đúng 1 chu vi $4a$, Bình đi được $AD + DE = a + DE$.',
      'Lần gặp 2 (tại $F \\in AB$): tổng quãng đường hai bạn đi đúng 2 chu vi $8a$ (gấp đôi lần 1), nên Bình đi được gấp đôi: $4a - 0{,}4 = 2(a + DE) \\Rightarrow DE = a - 0{,}2$.',
      'Áp dụng định lý Pytago trong $\\triangle ADE$ vuông tại $D$: $AD^2 + DE^2 = AE^2 \\Leftrightarrow a^2 + (a - 0{,}2)^2 = 1^2$.',
      'Giải $2a^2 - 0{,}4a - 0{,}96 = 0 \\Leftrightarrow a = \\mathbf{0{,}8\\text{ km}}$ (nhận, vì $a > 0{,}2$).',
    ],
    quickTrick: 'Tư duy đỉnh cao bài chuyển động vòng tròn/hình vuông: Gặp nhau lần $k$ thì tổng quãng đường bằng $k$ lần chu vi, nên quãng đường MỖI NGƯỜI cũng đúng bằng $k$ lần quãng đường gặp lần 1!',
  })

  // 39 parameterized HCMC Real-World Problems (Giảm giá kép, Lãi kép, Gói cước, Pha trộn, Điện/Nước) -> Total Topic 1 = 45
  for (let i = 0; i < 39; i++) {
    const kind = i % 4
    if (kind === 0) {
      // Giảm giá kép + thẻ VIP (Đề TS10 TP.HCM hay ra)
      const listPrice = (5 + (i % 9)) * 100 // nghìn đồng: 500..1300
      const d1 = 10 + (i % 3) * 5 // 10, 15, 20%
      const d2 = 5 + (i % 2) * 5 // 5, 10%
      const paid = listPrice * (1 - d1 / 100) * (1 - d2 / 100)
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: i % 3 === 0 ? 'THONG_HIEU' : 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 8,
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Giảm giá kép',
        title: `Tính giá gốc niêm yết khi giảm giá kép ${d1}% và thêm ${d2}%`,
        prompt: `Một cửa hàng tại Quận 1 TP.HCM khuyến mãi giảm giá $${d1}\\%$ so với giá niêm yết cho một chiếc ba lô học sinh. Khách có thẻ thành viên được giảm thêm $${d2}\\%$ trên **giá đã giảm**. Bạn Nam có thẻ thành viên nên chỉ phải trả $${vnNum(paid, 2)}$ nghìn đồng. Hỏi **giá niêm yết ban đầu** của chiếc ba lô là bao nhiêu nghìn đồng?`,
        answer: String(listPrice),
        acceptedAnswers: accNum(listPrice, 0),
        unit: 'nghìn đồng',
        hint: `Gọi giá niêm yết là $x$. Phương trình: $x \\cdot (1 - ${d1}\\%) \\cdot (1 - ${d2}\\%) = ${vnNum(paid, 2)}$.`,
        solutionSteps: [
          'Gọi $x$ (nghìn đồng, $x > 0$) là giá niêm yết ban đầu của chiếc ba lô.',
          `Sau lần giảm thứ nhất $${d1}\\%$, giá còn lại là: $x \\cdot ${vnNum(1 - d1 / 100, 2)}$.`,
          `Sau lần giảm thêm $${d2}\\%$ trên giá đã giảm, số tiền phải trả là: $x \\cdot ${vnNum(1 - d1 / 100, 2)} \\cdot ${vnNum(1 - d2 / 100, 2)} = ${vnNum(paid, 2)}$.`,
          `Suy ra $x = \\frac{${vnNum(paid, 2)}}{${vnNum((1 - d1 / 100) * (1 - d2 / 100), 4)}} = \\mathbf{${listPrice}}$ (nghìn đồng).`,
        ],
        quickTrick: `BẪY KINH ĐIỂN: Giảm $${d1}\\%$ rồi giảm thêm $${d2}\\%$ KHÔNG bằng giảm $${d1 + d2}\\%$! Hệ số chuẩn là $(1 - ${vnNum(d1 / 100, 2)})(1 - ${vnNum(d2 / 100, 2)})$.`,
      })
    } else if (kind === 1) {
      // Lãi kép ngân hàng 2 năm / 2 kỳ hạn
      const principal = (4 + (i % 7)) * 10 // 40..100 triệu
      const r1 = 5 + (i % 3) // 5, 6, 7%
      const r2 = r1 + 1 // năm 2 tăng 1%
      const total = principal * (1 + r1 / 100) * (1 + r2 / 100)
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 8,
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Lãi kép',
        title: `Gửi tiết kiệm lãi kép 2 năm (${r1}% → ${r2}%)`,
        prompt: `Bác Tư gửi tiết kiệm $${principal}$ triệu đồng kỳ hạn 1 năm tại ngân hàng ở TP.HCM với lãi suất năm thứ nhất là $${r1}\\%$/năm. Hết năm thứ nhất bác không rút lãi mà nhập gốc gửi tiếp năm thứ hai với lãi suất $${r2}\\%$/năm. Hỏi hết 2 năm bác Tư rút được tổng cộng **bao nhiêu triệu đồng** (làm tròn đến hàng phần trăm)?`,
        answer: vnNum(total, 2),
        acceptedAnswers: accNum(total, 2),
        unit: 'triệu đồng',
        hint: `Áp dụng công thức lãi nhập gốc từng năm: $T = P(1 + r_1)(1 + r_2)$.`,
        solutionSteps: [
          `Số tiền cả gốc lẫn lãi sau năm thứ nhất: $T_1 = ${principal}\\left(1 + \\frac{${r1}}{100}\\right) = ${vnNum(principal * (1 + r1 / 100), 2)}$ (triệu đồng).`,
          `Số tiền nhận được sau năm thứ hai: $T_2 = T_1\\left(1 + \\frac{${r2}}{100}\\right) = ${principal} \\cdot ${vnNum(1 + r1 / 100, 2)} \\cdot ${vnNum(1 + r2 / 100, 2)} \\approx \\mathbf{${vnNum(total, 2)}}$ (triệu đồng).`,
        ],
        quickTrick:
          'Cẩn thận phân biệt đề hỏi **tổng tiền rút được** ($T_2$) hay chỉ hỏi **tiền lãi** ($T_2 - P$).',
      })
    } else if (kind === 2) {
      // Pha trộn dung dịch muối / cồn thực tế
      const c1 = 10 + (i % 3) * 5 // 10, 15, 20%
      const c2 = c1 + 20 // 30, 35, 40%
      const m1 = 100 + (i % 4) * 50 // 100, 150, 200, 250g
      const m2 = 150 + ((i + 1) % 3) * 50 // 150, 200, 250g
      const cMix = (m1 * c1 + m2 * c2) / (m1 + m2)
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 8,
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Pha trộn dung dịch',
        title: `Pha trộn ${m1}g dung dịch ${c1}% với ${m2}g dung dịch ${c2}%`,
        prompt: `Trong phòng thí nghiệm KHTN, cô giáo trộn $${m1}\\text{ g}$ dung dịch muối nồng độ $${c1}\\%$ với $${m2}\\text{ g}$ dung dịch muối nồng độ $${c2}\\%$. Tính **nồng độ phần trăm** của dung dịch thu được sau khi trộn (làm tròn đến hàng phần mười, chỉ nhập con số, bỏ ký hiệu %).`,
        answer: vnNum(cMix, 1),
        acceptedAnswers: accNum(cMix, 1),
        unit: '%',
        hint: 'Tính tổng khối lượng muối nguyên chất rồi chia cho tổng khối lượng dung dịch $(m_1 + m_2)$, nhân $100\\%$.',
        solutionSteps: [
          `Khối lượng muối trong bình 1: $m_{\\text{ct1}} = ${m1} \\cdot ${c1}\\% = ${vnNum((m1 * c1) / 100, 2)}\\text{ g}$.`,
          `Khối lượng muối trong bình 2: $m_{\\text{ct2}} = ${m2} \\cdot ${c2}\\% = ${vnNum((m2 * c2) / 100, 2)}\\text{ g}$.`,
          `Tổng khối lượng dung dịch sau khi trộn: $m_{\\text{dd}} = ${m1} + ${m2} = ${m1 + m2}\\text{ g}$.`,
          `Nồng độ dung dịch mới: $C\\% = \\frac{${vnNum((m1 * c1 + m2 * c2) / 100, 2)}}{${m1 + m2}} \\cdot 100\\% \\approx \\mathbf{${vnNum(cMix, 1)}\\%}$.`,
        ],
        quickTrick:
          'Công thức siêu tốc 1 dòng: $C_{\\text{trộn}} = \\frac{m_1 C_1 + m_2 C_2}{m_1 + m_2}$. Kiểm tra nhanh: kết quả BẮT BUỘC nằm giữa $C_1$ và $C_2$!',
      })
    } else {
      // So sánh 2 gói cước di động / taxi / thuê pin
      const baseA = 150 + (i % 4) * 30 // nghìn đồng
      const freeUnits = 200 + (i % 3) * 100
      const rate = 400 + (i % 3) * 100 // đồng/đơn vị
      const fixedB = baseA + 80 + (i % 3) * 20 // nghìn đồng
      const threshold = Math.floor(((fixedB - baseA) * 1000) / rate) + freeUnits + 1
      push({
        topicId: 'g9-hcm-real',
        topicTitle: GRADE_9_TOPICS[0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn đề TS10 TP.HCM · Gói cước thực tế',
        title: `So sánh gói cước dịch vụ (${baseA}k linh hoạt vs ${fixedB}k trọn gói)`,
        prompt: `Một hãng giao hàng điện tại TP.HCM có 2 gói thuê pin: **Gói A** phí $${baseA}\\,000$ đ cho $${freeUnits}\\text{ km}$ đầu, vượt mức tính $${rate}$ đ/km. **Gói B** trọn gói $${fixedB}\\,000$ đ không giới hạn km. Hỏi tài xế chạy ít nhất **bao nhiêu km nguyên** mỗi tháng thì Gói B rẻ hơn hẳn Gói A?`,
        answer: String(threshold),
        acceptedAnswers: [String(threshold)],
        unit: 'km',
        hint: `Giải bất phương trình $${baseA}\\,000 + ${rate}(x - ${freeUnits}) > ${fixedB}\\,000$.`,
        solutionSteps: [
          `Gọi $x$ (km, $x > ${freeUnits}$) là quãng đường chạy mỗi tháng.`,
          `Để Gói B rẻ hơn Gói A: $${baseA}\\,000 + ${rate}(x - ${freeUnits}) > ${fixedB}\\,000$.`,
          `Suy ra $${rate}(x - ${freeUnits}) > ${(fixedB - baseA) * 1000} \\Leftrightarrow x > ${freeUnits} + \\frac{${(fixedB - baseA) * 1000}}{${rate}} = ${vnNum(freeUnits + ((fixedB - baseA) * 1000) / rate, 2)}$.`,
          `Số nguyên nhỏ nhất thỏa mãn là $x = \\mathbf{${threshold}}\\text{ km}$.`,
        ],
        quickTrick:
          'Luôn đổi về cùng đơn vị (đồng hoặc nghìn đồng) trước khi chia. Nếu ra số nguyên chẵn thì nhớ lấy số nguyên LỚN HƠN hẳn (+1) vì đề hỏi "rẻ hơn hẳn"!',
      })
    }
  }

  // =========================================================================
  // TOPIC 2: BÀI 1 · PARABOL y = ax² & TƯƠNG GIAO (d) (60 bài, KÈM ĐỒ THỊ SVG)
  // =========================================================================
  const parabolaAs = [0.25, 0.5, 1, -0.25, -0.5, -1, 2, -2, 0.5, 1, -0.5, -1]
  for (let i = 0; i < 60; i++) {
    const a = parabolaAs[i % parabolaAs.length]
    const variant = i % 3
    if (variant === 0) {
      // Tìm tọa độ giao điểm (P): y = ax² và (d): y = mx + n với 2 nghiệm nguyên x1, x2
      const x1 = -2 - (i % 3) // -2, -3, -4
      const x2 = 1 + ((i + 1) % 3) // 1, 2, 3
      const y1 = a * x1 * x1
      const y2 = a * x2 * x2
      // a*x^2 = m*x + n => a*(x - x1)*(x - x2) = 0 => m = a*(x1 + x2), n = -a*x1*x2
      const m = a * (x1 + x2)
      const n = -a * x1 * x2
      const targetVal = y1 + y2
      const aStr = a === 1 ? '' : a === -1 ? '-' : a === 0.5 ? '\\frac{1}{2}' : a === -0.5 ? '-\\frac{1}{2}' : a === 0.25 ? '\\frac{1}{4}' : a === -0.25 ? '-\\frac{1}{4}' : String(a)
      const lineStr =
        m === 0
          ? `${vnNum(n)}`
          : `${m === 1 ? '' : m === -1 ? '-' : vnNum(m)}x ${signExpr(n)}`
      push({
        topicId: 'g9-parabola',
        topicTitle: GRADE_9_TOPICS[1].title,
        difficulty: i < 20 ? 'THONG_HIEU' : 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Bài 1 TS10 TP.HCM · Đồ thị trực quan',
        title: `Tương giao Parabol (P): y = ${vnNum(a)}x² và đường thẳng (d)`,
        prompt: `Cho Parabol $(P): y = ${aStr}x^2$ và đường thẳng $(d): y = ${lineStr}$. Biết $(d)$ cắt $(P)$ tại hai điểm phân biệt $A(x_1; y_1)$ và $B(x_2; y_2)$. Hãy tính **tổng tung độ** $y_1 + y_2$ của hai giao điểm.`,
        diagram: {
          type: 'parabola_line',
          a,
          m,
          n,
          xRange: [-5, 5],
          yRange: a > 0 ? [-2, Math.max(8, Math.ceil(Math.max(y1, y2) + 2))] : [Math.min(-8, Math.floor(Math.min(y1, y2) - 2)), 2],
          intersections: [
            { x: x1, y: y1, label: `A(${x1}; ${vnNum(y1)})` },
            { x: x2, y: y2, label: `B(${x2}; ${vnNum(y2)})` },
          ],
          caption: `Đồ thị (P) và đường thẳng (d) cắt nhau tại A và B`,
        },
        answer: vnNum(targetVal),
        acceptedAnswers: accNum(targetVal),
        hint: 'Lập phương trình hoành độ giao điểm $ax^2 - mx - n = 0$, giải tìm $x_1, x_2$ rồi thay vào $(P)$ tính $y_1, y_2$.',
        solutionSteps: [
          `Phương trình hoành độ giao điểm của $(P)$ và $(d)$: $${aStr}x^2 = ${lineStr}$.`,
          `Chuyển vế và giải phương trình bậc hai, ta được hai nghiệm phân biệt $x_1 = ${x1}$ và $x_2 = ${x2}$.`,
          `Thay vào $(P)$: với $x_1 = ${x1} \\Rightarrow y_1 = ${vnNum(y1)}$; với $x_2 = ${x2} \\Rightarrow y_2 = ${vnNum(y2)}$.`,
          `Vậy $y_1 + y_2 = ${vnNum(y1)} + (${vnNum(y2)}) = \\mathbf{${vnNum(targetVal)}}$.`,
        ],
        quickTrick:
          'Mẹo kiểm tra chéo 5 giây: Sau khi tìm $y_1, y_2$ từ $(P)$, thay lại $x_1, x_2$ vào $(d)$ — nếu khớp 100% là chắc chắn ăn trọn điểm Bài 1b!',
        casioTip: 'Bấm `MENU 9 → 2 → 2` kiểm tra ngay nghiệm $x_1, x_2$ của phương trình hoành độ giao điểm.',
      })
    } else if (variant === 1) {
      // Tìm điểm thuộc (P) có tung độ gấp k lần hoành độ (khác O) — dạng cực hot TP.HCM 2024–2026
      const k = (a > 0 ? 1 : -1) * (1 + (i % 4))
      // ax^2 = kx => x = k / a (x != 0)
      const xVal = k / a
      const yVal = a * xVal * xVal
      const aStr = a === 1 ? '' : a === -1 ? '-' : a === 0.5 ? '\\frac{1}{2}' : a === -0.5 ? '-\\frac{1}{2}' : a === 0.25 ? '\\frac{1}{4}' : a === -0.25 ? '-\\frac{1}{4}' : String(a)
      push({
        topicId: 'g9-parabola',
        topicTitle: GRADE_9_TOPICS[1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: i === 1,
        sourceTag: 'Chuẩn Bài 1b TS10 TP.HCM',
        title: `Tìm điểm trên (P) có tung độ gấp ${k} lần hoành độ`,
        prompt: `Cho Parabol $(P): y = ${aStr}x^2$. Tìm **hoành độ $x_0$** của điểm $M(x_0; y_0)$ thuộc $(P)$ (khác gốc tọa độ $O$) sao cho tung độ bằng $${k}$ lần hoành độ ($y_0 = ${k}x_0$).`,
        diagram: {
          type: 'parabola_line',
          a,
          m: k,
          n: 0,
          xRange: [-5, 5],
          yRange: a > 0 ? [-2, Math.max(8, Math.ceil(Math.abs(yVal) + 2))] : [Math.min(-8, -Math.ceil(Math.abs(yVal) + 2)), 2],
          intersections: [
            { x: 0, y: 0, label: 'O(0;0)' },
            ...(Math.abs(xVal) <= 5 ? [{ x: xVal, y: yVal, label: `M(${vnNum(xVal)}; ${vnNum(yVal)})` }] : []),
          ],
          caption: 'Điểm M trên (P) thỏa y = kx là giao điểm (khác O) của (P) và đường thẳng y = kx',
        },
        answer: vnNum(xVal),
        acceptedAnswers: accNum(xVal),
        hint: `Thay $y_0 = ${k}x_0$ vào phương trình $(P): ${aStr}x_0^2 = ${k}x_0$, giải với $x_0 \\ne 0$.`,
        solutionSteps: [
          `Vì $M(x_0; y_0) \\in (P)$ và $y_0 = ${k}x_0$ nên ta có: $${aStr}x_0^2 = ${k}x_0$.`,
          `Chuyển vế đặt nhân tử chung: $x_0(${aStr}x_0 - ${k}) = 0$.`,
          `Vì $M$ khác gốc tọa độ $O(0;0)$ nên $x_0 \\ne 0 \\Rightarrow x_0 = \\frac{${k}}{${vnNum(a)}} = \\mathbf{${vnNum(xVal)}}$.`,
        ],
        quickTrick:
          'Bẫy hay mất 0,25đ: Quên loại nghiệm $x_0 = 0$ khi đề yêu cầu "khác gốc tọa độ O"!',
      })
    } else {
      // Tìm a khi (P) đi qua điểm A(x0; y0) và tính y tại x1
      const x0 = 2 + (i % 3)
      const y0 = a * x0 * x0
      const xAsk = -(x0 + 1)
      const yAsk = a * xAsk * xAsk
      push({
        topicId: 'g9-parabola',
        topicTitle: GRADE_9_TOPICS[1].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 1a TS10 TP.HCM',
        title: `Xác định hệ số a của Parabol đi qua A(${x0}; ${vnNum(y0)})`,
        prompt: `Biết Parabol $(P): y = ax^2$ đi qua điểm $A(${x0}; ${vnNum(y0)})$. Hãy tính tung độ của điểm $B \\in (P)$ có hoành độ $x_B = ${xAsk}$.`,
        diagram: {
          type: 'parabola_line',
          a,
          xRange: [-6, 6],
          yRange: a > 0 ? [-2, Math.max(10, Math.ceil(yAsk + 2))] : [Math.min(-10, Math.floor(yAsk - 2)), 2],
          intersections: [{ x: x0, y: y0, label: `A(${x0}; ${vnNum(y0)})` }],
          caption: 'Parabol y = ax² luôn đối xứng qua trục tung Oy',
        },
        answer: vnNum(yAsk),
        acceptedAnswers: accNum(yAsk),
        hint: `Thay $x = ${x0}, y = ${vnNum(y0)}$ vào $y = ax^2$ để tìm $a$, sau đó tính $y_B = a \\cdot (${xAsk})^2$.`,
        solutionSteps: [
          `Thay tọa độ $A(${x0}; ${vnNum(y0)})$ vào $(P)$: $${vnNum(y0)} = a \\cdot ${x0}^2 \\Rightarrow a = \\frac{${vnNum(y0)}}{${x0 * x0}} = ${vnNum(a)}$.`,
          `Tung độ của điểm $B$ có hoành độ $x_B = ${xAsk}$: $y_B = ${vnNum(a)} \\cdot (${xAsk})^2 = \\mathbf{${vnNum(yAsk)}}$.`,
        ],
        quickTrick:
          'Mẹo tỉ lệ: Vì $y = ax^2$ nên $\\frac{y_B}{y_A} = \\left(\\frac{x_B}{x_A}\\right)^2$, kiểm tra ngay dấu $y_B$ luôn CÙNG dấu với $y_A$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 3: BÀI 2 · PT BẬC HAI & VIÈTE (75 bài: Đối xứng + Hạ bậc + Tham số m)
  // =========================================================================
  for (let i = 0; i < 75; i++) {
    const mode = i % 5
    // Generate clean quadratic x^2 - S*x + P = 0 with delta = S^2 - 4P > 0
    const S = ((i % 7) - 3) + (i % 2 === 0 ? 5 : -4) // non-zero S
    const P = -2 - (i % 6) // P < 0 guarantees ac < 0 => ALWAYS 2 distinct real roots!
    const b = -S
    const c = P
    const eqStr = `x^2 ${signExpr(b, 'x')} ${signExpr(c)} = 0`

    if (mode === 0) {
      // A = x1^2 + x2^2 - k*x1*x2
      const k = 1 + (i % 4)
      const ans = S * S - (2 + k) * P
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: i < 5,
        sourceTag: 'Chuẩn Bài 2 TS10 TP.HCM · Viète đối xứng',
        title: `Tính $A = x_1^2 + x_2^2 - ${k}x_1x_2$ không giải PT`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải phương trình, hãy tính giá trị của biểu thức $A = x_1^2 + x_2^2 - ${k}x_1x_2$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Dùng $x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2$ với $x_1+x_2 = ${S}$ và $x_1x_2 = ${P}$.`,
        solutionSteps: [
          `Vì $a \\cdot c = 1 \\cdot (${c}) = ${c} < 0$ nên phương trình luôn có 2 nghiệm phân biệt $x_1, x_2$.`,
          `Theo định lý Viète: $x_1 + x_2 = -\\frac{b}{a} = ${S}$ và $x_1 x_2 = \\frac{c}{a} = ${P}$.`,
          `Biến đổi: $A = (x_1 + x_2)^2 - 2x_1x_2 - ${k}x_1x_2 = (x_1+x_2)^2 - ${2 + k}x_1x_2$.`,
          `Thay số: $A = (${S})^2 - ${2 + k}\\cdot(${P}) = ${S * S} + ${-(2 + k) * P} = \\mathbf{${ans}}$.`,
        ],
        quickTrick:
          'Bắt buộc ghi dòng kiểm tra $ac < 0$ (hoặc $\\Delta > 0$) TRƯỚC khi áp dụng Viète để không bị trừ 0,25đ trình bày của Sở GD TP.HCM!',
      })
    } else if (mode === 1) {
      // HẠ BẬC KHÔNG ĐỐI XỨNG (ĐẶC SẢN ĐỀ TS10 TP.HCM!): A = x1^2 + b*x2 + m (or x1^2 + S*x2)
      // Since x1^2 = S*x1 - P => x1^2 + S*x2 = S*(x1 + x2) - P = S^2 - P!
      const extra = 2 + (i % 5)
      const ans = S * S - P + extra * P
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 10,
        sourceTag: 'Đặc sản TS10 TP.HCM · Viète hạ bậc',
        title: `Kỹ thuật hạ bậc biểu thức không đối xứng $B = x_1^2 + ${S}x_2 + ${extra}x_1x_2$`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải phương trình, hãy tính giá trị của biểu thức không đối xứng $B = x_1^2 ${signExpr(S, 'x_2')} + ${extra}x_1x_2$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Vì $x_1$ là nghiệm nên $x_1^2 = ${S}x_1 ${signExpr(-P)}$. Thay vào $B$ sẽ xuất hiện ngay tổng $x_1 + x_2$!`,
        solutionSteps: [
          `Vì $ac = ${c} < 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$. Theo Viète: $x_1 + x_2 = ${S}$, $x_1x_2 = ${P}$.`,
          `Vì $x_1$ là nghiệm của phương trình nên $x_1^2 ${signExpr(b, 'x_1')} ${signExpr(c)} = 0 \\Rightarrow x_1^2 = ${S}x_1 ${signExpr(-P)}$.`,
          `Thay vào $B$: $B = (${S}x_1 ${signExpr(-P)}) ${signExpr(S, 'x_2')} + ${extra}x_1x_2 = ${S}(x_1 + x_2) ${signExpr(-P)} + ${extra}x_1x_2$.`,
          `Thay Viète: $B = ${S}(${S}) ${signExpr(-P)} + ${extra}(${P}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick:
          'TUYỆT CHIÊU HẠ BẬC TP.HCM: Gặp biểu thức lệch vai trò ($x_1^2$ đi với $x_2$), rút ngay $x_1^2 = -bx_1 - c$ từ phương trình đề cho rồi thế vào — 100% sẽ tự ghép thành tổng $x_1+x_2$!',
      })
    } else if (mode === 2) {
      // A = (x1 - x2)^2 + k*(x1 + x2)
      const k = 2 + (i % 4)
      const ans = S * S - 4 * P + k * S
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 2 TS10 TP.HCM · Viète',
        title: `Tính $C = (x_1 - x_2)^2 + ${k}(x_1 + x_2)$`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải phương trình, tính $C = (x_1 - x_2)^2 + ${k}(x_1 + x_2)$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: 'Nhớ công thức vàng: $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2$.',
        solutionSteps: [
          `Vì $ac = ${c} < 0$, phương trình có 2 nghiệm phân biệt thỏa $x_1 + x_2 = ${S}$ và $x_1x_2 = ${P}$.`,
          `Ta có $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2 = (${S})^2 - 4(${P}) = ${S * S - 4 * P}$.`,
          `Suy ra $C = ${S * S - 4 * P} + ${k}\\cdot(${S}) = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Bẫy dấu cực hay gặp: $(x_1-x_2)^2 = (x_1+x_2)^2 - 4x_1x_2$ (nhiều bạn ghi nhầm $-2x_1x_2$!).',
      })
    } else if (mode === 3) {
      // A = x1/x2 + x2/x1 (or (x1^2+x2^2)/(x1*x2))
      const num = S * S - 2 * P
      const ans = num / P
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 2 TS10 TP.HCM · Phân thức Viète',
        title: `Tính tổng nghịch đảo tỉ số $D = \\frac{x_1}{x_2} + \\frac{x_2}{x_1}$`,
        prompt: `Cho phương trình $${eqStr}$ có hai nghiệm $x_1, x_2$. Không giải phương trình, tính giá trị $D = \\frac{x_1}{x_2} + \\frac{x_2}{x_1}$ (làm tròn đến hàng phần trăm nếu là số thập phân).`,
        answer: vnNum(ans, 2),
        acceptedAnswers: accNum(ans, 2),
        hint: 'Quy đồng: $\\frac{x_1}{x_2} + \\frac{x_2}{x_1} = \\frac{x_1^2 + x_2^2}{x_1x_2} = \\frac{(x_1+x_2)^2 - 2x_1x_2}{x_1x_2}$.',
        solutionSteps: [
          `Vì $ac = ${c} < 0$, PT có 2 nghiệm phân biệt khác 0 thỏa $x_1 + x_2 = ${S}$, $x_1x_2 = ${P}$.`,
          `Quy đồng: $D = \\frac{x_1^2 + x_2^2}{x_1x_2} = \\frac{(x_1 + x_2)^2 - 2x_1x_2}{x_1x_2}$.`,
          `Thay số: $D = \\frac{(${S})^2 - 2(${P})}{${P}} = \\frac{${num}}{${P}} = \\mathbf{${vnNum(ans, 2)}}$.`,
        ],
        quickTrick: 'Bẫy: Phải nhận xét $x_1x_2 = c/a \\ne 0$ để mẫu khác 0 trước khi chia!',
      })
    } else {
      // Tham số m: x^2 - 2(m+k)x + m^2 + c0 = 0 tìm m nguyên nhỏ nhất có 2 nghiệm phân biệt
      const k = 1 + (i % 4)
      const c0 = k * k + 1 + (i % 5) * 2
      // Delta' = (m+k)^2 - (m^2 + c0) = 2km + k^2 - c0 > 0 => m > (c0 - k^2)/(2k)
      const bound = (c0 - k * k) / (2 * k)
      const minInt = Math.floor(bound) + 1
      push({
        topicId: 'g9-viete',
        topicTitle: GRADE_9_TOPICS[2].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao · Tham số m & Viète',
        title: `Tìm m nguyên nhỏ nhất để PT có 2 nghiệm phân biệt`,
        prompt: `Tìm **giá trị nguyên nhỏ nhất** của tham số $m$ để phương trình $x^2 - 2(m + ${k})x + m^2 + ${c0} = 0$ có hai nghiệm phân biệt.`,
        answer: String(minInt),
        acceptedAnswers: [String(minInt)],
        hint: `Tính $\\Delta' = b'^2 - ac = (m + ${k})^2 - (m^2 + ${c0}) > 0$ — chú ý $m^2$ tự triệt tiêu!`,
        solutionSteps: [
          `Tính biệt thức thu gọn: $\\Delta' = [-(m + ${k})]^2 - 1 \\cdot (m^2 + ${c0}) = m^2 + ${2 * k}m + ${k * k} - m^2 - ${c0} = ${2 * k}m - ${c0 - k * k}$.`,
          `Phương trình có 2 nghiệm phân biệt $\\Leftrightarrow \\Delta' > 0 \\Leftrightarrow ${2 * k}m > ${c0 - k * k} \\Leftrightarrow m > ${vnNum(bound, 2)}$.`,
          `Vậy giá trị nguyên nhỏ nhất của $m$ là **$m = ${minInt}$**.`,
        ],
        quickTrick:
          'Luôn ưu tiên dùng $\\Delta\'$ khi hệ số $b$ chẵn để giảm 4 lần số tính toán và tránh sai dấu!',
      })
    }
  }

  // =========================================================================
  // TOPIC 4: BÀI 3 · THỐNG KÊ & XÁC SUẤT THỰC TẾ (55 bài)
  // =========================================================================
  for (let i = 0; i < 55; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Xác suất rút bi / rút thẻ
      const red = 4 + (i % 6)
      const blue = 5 + ((i + 2) % 6)
      const yellow = 3 + ((i + 1) % 5)
      const total = red + blue + yellow
      const askNotRed = i % 2 === 0
      const fav = askNotRed ? blue + yellow : red
      const prob = fav / total
      push({
        topicId: 'g9-stat-prob',
        topicTitle: GRADE_9_TOPICS[3].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 3 TS10 TP.HCM · Xác suất cổ điển',
        title: `Xác suất chọn ngẫu nhiên (${red} đỏ, ${blue} xanh, ${yellow} vàng)`,
        prompt: `Một hộp có $${red}$ viên bi đỏ, $${blue}$ viên bi xanh và $${yellow}$ viên bi vàng cùng kích thước. Lấy ngẫu nhiên $1$ viên bi. Tính **xác suất** (làm tròn đến hàng phần trăm) để lấy được viên bi **${askNotRed ? 'không phải màu đỏ' : 'màu đỏ'}**.`,
        answer: vnNum(prob, 2),
        acceptedAnswers: [...accNum(prob, 2), `${fav}/${total}`],
        hint: `Tổng số bi là $n(\\Omega) = ${total}$. Số kết quả thuận lợi là $${fav}$.`,
        solutionSteps: [
          `Tổng số viên bi trong hộp: $n(\\Omega) = ${red} + ${blue} + ${yellow} = ${total}$.`,
          `Số kết quả thuận lợi cho biến cố $A$: $n(A) = ${askNotRed ? `${blue} + ${yellow} = ${fav}` : `${red}`}$.`,
          `Xác suất: $P(A) = \\frac{${fav}}{${total}} \\approx \\mathbf{${vnNum(prob, 2)}}$.`,
        ],
        quickTrick:
          'Gặp từ "không phải màu X" có thể tính nhanh bằng biến cố đối $P(\\bar{A}) = 1 - P(A)$!',
      })
    } else if (mode === 1) {
      // Biểu đồ tần số ghép nhóm + tính tỉ lệ %
      const f1 = 4 + (i % 5)
      const f2 = 8 + (i % 6)
      const f3 = 12 + (i % 5)
      const f4 = 6 + (i % 4)
      const n = f1 + f2 + f3 + f4
      const target = f3 + f4
      const pct = (target / n) * 100
      push({
        topicId: 'g9-stat-prob',
        topicTitle: GRADE_9_TOPICS[3].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 3 TS10 TP.HCM · Biểu đồ tần số',
        title: `Tính tỉ lệ phần trăm học sinh đạt từ 7 điểm trở lên (n = ${n})`,
        prompt: `Biểu đồ cột dưới đây thống kê điểm kiểm tra Toán của $${n}$ học sinh lớp 9. Hỏi tỉ lệ phần trăm học sinh đạt từ **$7$ điểm trở lên** là bao nhiêu phần trăm (làm tròn đến hàng phần mười, không ghi dấu %)?`,
        diagram: {
          type: 'bar_chart_grouped',
          title: `Điểm kiểm tra Toán của ${n} học sinh lớp 9`,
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
        hint: `Cộng tần số 2 cột cuối ($${f3} + ${f4}$), chia cho $${n}$ rồi nhân $100$.`,
        solutionSteps: [
          `Số học sinh đạt từ 7 điểm trở lên gồm hai nhóm $[7; 8{,}5)$ và $[8{,}5; 10]$: $${f3} + ${f4} = ${target}$ (học sinh).`,
          `Tỉ lệ phần trăm: $f = \\frac{${target}}{${n}} \\times 100\\% \\approx \\mathbf{${vnNum(pct, 1)}\\%}$.`,
        ],
        quickTrick: 'Luôn kiểm tra tổng tất cả các cột có đúng bằng cỡ mẫu $n$ đề bài cho hay không!',
      })
    } else {
      // Xác suất gieo 2 xúc xắc / chọn số có 2 chữ số chia hết cho k
      const divisor = i % 2 === 0 ? 5 : 4
      const count = Math.floor(99 / divisor) - Math.floor(9 / divisor)
      const prob = count / 90
      push({
        topicId: 'g9-stat-prob',
        topicTitle: GRADE_9_TOPICS[3].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 3 TS10 TP.HCM · Xác suất số học',
        title: `Xác suất chọn số tự nhiên có 2 chữ số chia hết cho ${divisor}`,
        prompt: `Viết ngẫu nhiên một số tự nhiên có **hai chữ số** (từ $10$ đến $99$). Tính **xác suất** để số được viết chia hết cho $${divisor}$ (viết dưới dạng số thập phân).`,
        answer: vnNum(prob, 4),
        acceptedAnswers: [...accNum(prob, 4), `${count}/90`],
        hint: 'Có $99 - 10 + 1 = 90$ số có 2 chữ số. Dùng công thức đếm bội số: $\\frac{\\text{cuối} - \\text{đầu}}{d} + 1$.',
        solutionSteps: [
          'Số phần tử không gian mẫu: $n(\\Omega) = 99 - 10 + 1 = 90$.',
          `Các số có 2 chữ số chia hết cho $${divisor}$ lập thành cấp số cộng công sai $${divisor}$, số lượng là $n(A) = ${count}$.`,
          `Xác suất: $P(A) = \\frac{${count}}{90} = \\mathbf{${vnNum(prob, 4)}}$.`,
        ],
        quickTrick: 'Bẫy phổ biến: Đếm nhầm số lượng số từ 10 đến 99 là $99 - 10 = 89$ (quên $+1$, đúng phải là $90$!).',
      })
    }
  }

  // =========================================================================
  // TOPIC 5: BÀI 4 · BIỂU THỨC THỰC TẾ THEO x & DIỆN TÍCH (60 bài)
  // =========================================================================
  for (let i = 0; i < 60; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Khu vườn L = x + diff, W = x, lối đi d m, diện tích trồng cây S
      const d = 1 + (i % 3) // 1, 2, 3 m
      const w = 14 + (i % 15) * 2 // 14..42 m
      const diff = 6 + (i % 5) * 2
      const l = w + diff
      const innerArea = (l - 2 * d) * (w - 2 * d)
      push({
        topicId: 'g9-expr-opt',
        topicTitle: GRADE_9_TOPICS[4].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 4 TS10 TP.HCM · Khu vườn lối đi',
        title: `Tìm chiều rộng mảnh vườn (hơn kém ${diff}m, lối đi ${d}m)`,
        prompt: `Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng $${diff}\\text{ m}$. Người ta làm lối đi rộng đều $${d}\\text{ m}$ bao quanh bên trong 4 cạnh vườn. Biết diện tích phần đất trồng rau ở giữa là $${innerArea}\\text{ m}^2$. Tính **chiều rộng $x$** của mảnh vườn ban đầu (mét).`,
        diagram: {
          type: 'garden_rect',
          outerLengthLabel: `x + ${diff} (m)`,
          outerWidthLabel: 'x (m)',
          walkwayLabel: `${d} m`,
          innerLabel: `Trồng rau = ${innerArea} m²`,
        },
        answer: String(w),
        acceptedAnswers: [String(w)],
        unit: 'm',
        hint: `Lối đi rộng $${d}\\text{ m}$ mỗi bên nên phần trồng rau có kích thước $(x - ${2 * d})$ và $(x + ${diff - 2 * d})$.`,
        solutionSteps: [
          `Gọi chiều rộng khu vườn là $x$ (m, $x > ${2 * d}$), chiều dài là $x + ${diff}$ (m).`,
          `Kích thước phần trồng rau: rộng $x - ${2 * d}$ (m), dài $x + ${diff} - ${2 * d} = x ${signExpr(diff - 2 * d)}$ (m).`,
          `Phương trình diện tích: $(x - ${2 * d})(x ${signExpr(diff - 2 * d)}) = ${innerArea}$.`,
          `Giải phương trình bậc hai và đối chiếu điều kiện $x > ${2 * d}$, ta được $x = \\mathbf{${w}}\\text{ m}$.`,
        ],
        quickTrick: 'Luôn trừ $2d$ cho CẢ chiều dài lẫn chiều rộng khi lối đi chạy xung quanh 4 cạnh!',
      })
    } else if (mode === 1) {
      // Cắt 4 góc hình vuông cạnh a từ tấm bìa chữ nhật tạo hộp có diện tích đáy S
      const cut = 2 + (i % 4) // 2..5 cm
      const innerW = 10 + (i % 10)
      const innerL = innerW + 4 + (i % 3) * 2
      const outerW = innerW + 2 * cut
      const outerL = innerL + 2 * cut
      const vol = innerW * innerL * cut
      push({
        topicId: 'g9-expr-opt',
        topicTitle: GRADE_9_TOPICS[4].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 4 TS10 TP.HCM · Gấp hộp không nắp',
        title: `Tính thể tích hộp gấp từ tấm bìa ${outerL}×${outerW} cm cắt góc ${cut} cm`,
        prompt: `Từ một tấm bìa hình chữ nhật kích thước $${outerL}\\text{ cm} \\times ${outerW}\\text{ cm}$, người ta cắt bỏ 4 hình vuông bằng nhau cạnh $${cut}\\text{ cm}$ ở 4 góc rồi gấp lên thành một cái hộp không nắp. Tính **thể tích** của chiếc hộp (đơn vị $\\text{cm}^3$).`,
        answer: String(vol),
        acceptedAnswers: [String(vol)],
        unit: 'cm³',
        hint: `Đáy hộp có kích thước $(${outerL} - 2\\cdot${cut})$ và $(${outerW} - 2\\cdot${cut})$, chiều cao hộp chính là cạnh hình vuông cắt bỏ $${cut}\\text{ cm}$.`,
        solutionSteps: [
          `Chiều dài đáy hộp: $${outerL} - 2 \\cdot ${cut} = ${innerL}\\text{ cm}$.`,
          `Chiều rộng đáy hộp: $${outerW} - 2 \\cdot ${cut} = ${innerW}\\text{ cm}$.`,
          `Chiều cao hộp: $h = ${cut}\\text{ cm}$.`,
          `Thể tích hộp: $V = ${innerL} \\times ${innerW} \\times ${cut} = \\mathbf{${vol}\\text{ cm}^3}$.`,
        ],
        quickTrick: 'Công thức tổng quát: $V(x) = x(L - 2x)(W - 2x)$ — rất hay nối tiếp sang tối ưu Lớp 12!',
      })
    } else {
      // Tối ưu doanh thu hàm bậc 2 (x lần giảm giá)
      const p0 = 200 + (i % 5) * 20 // giá ban đầu (nghìn đồng)
      const q0 = 40 + (i % 4) * 10 // số lượng ban đầu
      const dp = 10
      const dq = 4
      // R(x) = (p0 - dp*x)(q0 + dq*x) = -dp*dq*x^2 + (p0*dq - q0*dp)*x + p0*q0
      const xOpt = (p0 * dq - q0 * dp) / (2 * dp * dq)
      const pOpt = p0 - dp * xOpt
      push({
        topicId: 'g9-expr-opt',
        topicTitle: GRADE_9_TOPICS[4].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 4 TS10 TP.HCM · Tối ưu bậc hai',
        title: `Tìm giá bán tối ưu doanh thu cửa hàng (Giá gốc ${p0}k)`,
        prompt: `Một cửa hàng bán áo đồng phục giá $${p0}$ nghìn đồng/chiếc thì mỗi tuần bán được $${q0}$ chiếc. Cứ giảm giá $${dp}$ nghìn đồng/chiếc thì bán thêm được $${dq}$ chiếc. Hỏi cần bán với giá **bao nhiêu nghìn đồng/chiếc** để doanh thu mỗi tuần lớn nhất?`,
        answer: vnNum(pOpt, 1),
        acceptedAnswers: accNum(pOpt, 1),
        unit: 'nghìn đồng',
        hint: `Gọi $x$ là số lần giảm $${dp}$ nghìn: $R(x) = (${p0} - ${dp}x)(${q0} + ${dq}x)$. Đỉnh parabol đạt tại trung bình cộng 2 nghiệm!`,
        solutionSteps: [
          `Gọi $x$ là số lần giảm giá $${dp}$ nghìn đồng. Doanh thu: $R(x) = (${p0} - ${dp}x)(${q0} + ${dq}x)$.`,
          `Hai nghiệm của $R(x) = 0$ là $x_1 = \\frac{${p0}}{${dp}} = ${p0 / dp}$ và $x_2 = -\\frac{${q0}}{${dq}} = ${-q0 / dq}$.`,
          `Parabol úp xuống đạt giá trị lớn nhất tại đỉnh $x = \\frac{x_1 + x_2}{2} = ${vnNum(xOpt, 2)}$.`,
          `Giá bán tối ưu: $p = ${p0} - ${dp} \\cdot ${vnNum(xOpt, 2)} = \\mathbf{${vnNum(pOpt, 1)}}$ (nghìn đồng).`,
        ],
        quickTrick:
          'MẸO 10 GIÂY KHÔNG CẦN KHAI TRIỂN: Hàm bậc 2 dạng tích $(a - bx)(c + dx)$ luôn đạt cực đại tại **trung bình cộng hai nghiệm** $x = \\frac{x_1 + x_2}{2}$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 6: BÀI 5 · HÌNH HỌC THỰC TẾ (65 bài: 2 góc nâng, Trụ–Nón–Cầu, Quạt tròn)
  // =========================================================================
  for (let i = 0; i < 65; i++) {
    const mode = i % 4
    if (mode === 0) {
      // Đo chiều cao tòa nhà / Landmark 81 bằng 2 góc nâng alpha < beta
      const angles: Array<[number, number]> = [
        [30, 45],
        [30, 60],
        [35, 50],
        [25, 40],
        [40, 60],
      ]
      const [alpha, beta] = angles[i % angles.length]
      const d = 20 + (i % 8) * 10 // 20..90 m
      const cotA = 1 / Math.tan((alpha * Math.PI) / 180)
      const cotB = 1 / Math.tan((beta * Math.PI) / 180)
      const h = d / (cotA - cotB)
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Bài 5 TS10 TP.HCM · Hệ thức lượng 2 góc nâng',
        title: `Đo chiều cao tòa tháp từ 2 vị trí A, B cách nhau ${d}m (${alpha}° và ${beta}°)`,
        prompt: `Để đo chiều cao $CH$ của một tòa tháp tại TP.HCM, bạn học sinh đứng tại vị trí $A$ nhìn thấy đỉnh $C$ dưới góc nâng $${alpha}^\\circ$, sau đó tiến thẳng về phía chân tháp $H$ một đoạn $AB = ${d}\\text{ m}$ đến vị trí $B$ thì nhìn thấy đỉnh $C$ dưới góc nâng $${beta}^\\circ$ (bỏ qua chiều cao mắt). Tính chiều cao $h = CH$ của tòa tháp (mét, làm tròn đến hàng phần mười).`,
        diagram: {
          type: 'geometry_solid',
          variant: 'elevation_2pts',
          labels: {
            alpha: `${alpha}°`,
            beta: `${beta}°`,
            d: `AB = ${d} m`,
            h: 'h = ?',
          },
          caption: 'Công thức giải nhanh 2 góc nâng: h = AB / (cot α − cot β)',
        },
        answer: vnNum(h, 1),
        acceptedAnswers: accNum(h, 1),
        unit: 'm',
        hint: `Ta có $AH = h\\cot ${alpha}^\\circ$ và $BH = h\\cot ${beta}^\\circ$. Lấy $AH - BH = AB = ${d}$ để rút $h$!`,
        solutionSteps: [
          `Xét $\\triangle ACH$ vuông tại $H$: $AH = CH \\cdot \\cot ${alpha}^\\circ = h\\cot ${alpha}^\\circ$.`,
          `Xét $\\triangle BCH$ vuông tại $H$: $BH = CH \\cdot \\cot ${beta}^\\circ = h\\cot ${beta}^\\circ$.`,
          `Vì $B$ nằm giữa $A$ và $H$ nên $AB = AH - BH = h(\\cot ${alpha}^\\circ - \\cot ${beta}^\\circ) = ${d}$.`,
          `Suy ra $h = \\frac{${d}}{\\cot ${alpha}^\\circ - \\cot ${beta}^\\circ} = \\frac{${d}}{\\frac{1}{\\tan ${alpha}^\\circ} - \\frac{1}{\\tan ${beta}^\\circ}} \\approx \\mathbf{${vnNum(h, 1)}\\text{ m}}$.`,
        ],
        quickTrick:
          'CÔNG THỨC VẠN NĂNG: 2 điểm cùng phía $h = \\frac{d}{\\cot\\alpha - \\cot\\beta}$; 2 điểm khác phía $h = \\frac{d}{\\cot\\alpha + \\cot\\beta}$! Nhớ bấm máy ở chế độ Độ (`D`)!',
        casioTip: `Bấm thẳng \`${d} / (1/tan(${alpha}) - 1/tan(${beta}))\` (nhớ để màn hình hiện chữ D).`,
      })
    } else if (mode === 1) {
      // Hộp trụ đựng k quả bóng cầu vừa khít
      const k = 2 + (i % 4) // 2..5 quả
      const R = 3 + (i % 5) * 0.5 // 3..5 cm
      const vEmpty = ((2 * k) / 3) * Math.PI * R * R * R
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 5 TS10 TP.HCM · Trụ & Cầu',
        title: `Khoảng trống hộp trụ đựng vừa khít ${k} quả bóng (R = ${vnNum(R)} cm)`,
        prompt: `Một ống nhựa hình trụ đựng vừa khít **$${k}$ quả bóng** hình cầu cùng bán kính $R = ${vnNum(R)}\\text{ cm}$ xếp chồng lên nhau. Tính **thể tích phần không gian trống** trong ống (đơn vị $\\text{cm}^3$, làm tròn hàng phần mười).`,
        diagram: {
          type: 'geometry_solid',
          variant: 'cylinder_balls',
          ballCount: k,
          labels: {
            r: `R = ${vnNum(R)} cm`,
            h: `h = ${2 * k}R`,
            note: `${k} quả cầu vừa khít`,
          },
        },
        answer: vnNum(vEmpty, 1),
        acceptedAnswers: accNum(vEmpty, 1),
        unit: 'cm³',
        hint: `Chiều cao ống $h = ${2 * k}R$. Tính $V_{\\text{trụ}} - ${k}V_{\\text{cầu}} = \\frac{${2 * k}}{3}\\pi R^3$.`,
        solutionSteps: [
          `Chiều cao ống hình trụ: $h = ${k} \\times 2R = ${2 * k}R = ${vnNum(2 * k * R)}\\text{ cm}$.`,
          `Thể tích ống trụ: $V_{\\text{trụ}} = \\pi R^2 h = ${2 * k}\\pi R^3$.`,
          `Thể tích $${k}$ quả cầu: $${k} \\cdot \\frac{4}{3}\\pi R^3 = \\frac{${4 * k}}{3}\\pi R^3$.`,
          `Phần trống: $V_{\\text{trống}} = \\frac{${2 * k}}{3}\\pi (${vnNum(R)})^3 \\approx \\mathbf{${vnNum(vEmpty, 1)}\\text{ cm}^3}$.`,
        ],
        quickTrick: 'Luôn nhớ $V_{\\text{trống}} = \\frac{1}{3}V_{\\text{trụ}}$ bất kể xếp bao nhiêu quả bóng!',
      })
    } else if (mode === 2) {
      // Hình quạt tròn & Vành khăn (GDPT 2018 Toán 9 mới)
      const R = 10 + (i % 6) * 2
      const r = R - (4 + (i % 3) * 2)
      const deg = [60, 90, 120, 150][i % 4]
      const area = ((Math.PI * (R * R - r * r)) * deg) / 360
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'SGK Toán 9 GDPT 2018 · Hình quạt & Vành khăn',
        title: `Diện tích phần cần gạt nước kính ô tô (R = ${R}, r = ${r}, góc ${deg}°)`,
        prompt: `Cần gạt nước kính chắn gió ô tô quay quanh chốt $O$ một góc $${deg}^\\circ$. Thanh gạt dài $R = ${R}\\text{ cm}$ nhưng phần lưỡi cao su chỉ lau phần từ bán kính $r = ${r}\\text{ cm}$ đến $R = ${R}\\text{ cm}$. Tính **diện tích phần kính được lau sạch** ($\\text{cm}^2$, làm tròn hàng phần mười).`,
        diagram: {
          type: 'geometry_solid',
          variant: 'sector_annulus',
          labels: {
            R: `R=${R}, r=${r}`,
            angle: `${deg}°`,
            note: 'Phần kính lau sạch',
          },
        },
        answer: vnNum(area, 1),
        acceptedAnswers: accNum(area, 1),
        unit: 'cm²',
        hint: `Diện tích phần lau = $S_{\\text{quạt lớn}} - S_{\\text{quạt nhỏ}} = \\frac{\\pi (R^2 - r^2) \\cdot ${deg}}{360}$.`,
        solutionSteps: [
          `Diện tích quạt tròn lớn bán kính $R = ${R}$: $S_1 = \\frac{\\pi \\cdot ${R}^2 \\cdot ${deg}}{360}$.`,
          `Diện tích quạt tròn nhỏ bán kính $r = ${r}$: $S_2 = \\frac{\\pi \\cdot ${r}^2 \\cdot ${deg}}{360}$.`,
          `Phần kính được lau sạch: $S = \\frac{\\pi (${R}^2 - ${r}^2) \\cdot ${deg}}{360} = \\frac{\\pi \\cdot ${R * R - r * r} \\cdot ${deg}}{360} \\approx \\mathbf{${vnNum(area, 1)}\\text{ cm}^2}$.`,
        ],
        quickTrick: 'Gộp ngay $R^2 - r^2 = (R-r)(R+r)$ để bấm máy siêu gọn và tránh nhầm dấu!',
      })
    } else {
      // Hình nón thực tế (nón lá / ly kem / mái vòm)
      const r = 3 + (i % 5) * 3 // 3, 6, 9, 12, 15
      const h = (r / 3) * 4 // 4, 8, 12, 16, 20 -> l = (r/3)*5 exact Pythagorean!
      const l = (r / 3) * 5
      const sxq = Math.PI * r * l
      push({
        topicId: 'g9-solid-trig',
        topicTitle: GRADE_9_TOPICS[5].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 5 TS10 TP.HCM · Hình nón',
        title: `Diện tích xung quanh chiếc nón lá (r = ${r} cm, h = ${h} cm)`,
        prompt: `Một chiếc nón lá dạng hình nón có bán kính đáy $r = ${r}\\text{ cm}$ và chiều cao $h = ${h}\\text{ cm}$. Tính **diện tích xung quanh** của chiếc nón ($\\text{cm}^2$, làm tròn hàng phần mười).`,
        diagram: {
          type: 'geometry_solid',
          variant: 'cylinder',
          labels: {
            r: `r = ${r} cm`,
            h: `h = ${h} cm`,
            note: `Đường sinh l = √(r² + h²) = ${l} cm`,
          },
        },
        answer: vnNum(sxq, 1),
        acceptedAnswers: accNum(sxq, 1),
        unit: 'cm²',
        hint: 'Tính đường sinh $l = \\sqrt{r^2 + h^2}$ rồi áp dụng $S_{xq} = \\pi r l$.',
        solutionSteps: [
          `Độ dài đường sinh hình nón: $l = \\sqrt{r^2 + h^2} = \\sqrt{${r}^2 + ${h}^2} = ${l}\\text{ cm}$.`,
          `Diện tích xung quanh: $S_{xq} = \\pi r l = \\pi \\cdot ${r} \\cdot ${l} = ${r * l}\\pi \\approx \\mathbf{${vnNum(sxq, 1)}\\text{ cm}^2}$.`,
        ],
        quickTrick: 'Bẫy phổ biến: Thay nhầm chiều cao $h$ vào công thức $S_{xq} = \\pi r l$ thay vì đường sinh $l$!',
      })
    }
  }

  // =========================================================================
  // TOPIC 7: BÀI 6 · HỆ PHƯƠNG TRÌNH & BPT THỰC TẾ (60 bài)
  // =========================================================================
  for (let i = 0; i < 60; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Ca nô xuôi/ngược dòng sông Sài Gòn
      const vBoat = 18 + (i % 7) * 2 // 18..30 km/h
      const vWater = 2 + (i % 4) // 2..5 km/h
      const vDown = vBoat + vWater
      const vUp = vBoat - vWater
      const dDown = vDown * 2 // takes 2h
      const dUp = vUp * 3 // takes 3h
      const tTotal = 5
      push({
        topicId: 'g9-system-ineq',
        topicTitle: GRADE_9_TOPICS[6].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 3,
        sourceTag: 'Chuẩn Bài 6 TS10 TP.HCM · Xuôi/Ngược dòng',
        title: `Ca nô chạy sông Sài Gòn (xuôi ${dDown} km, ngược ${dUp} km hết ${tTotal}h)`,
        prompt: `Một ca nô chạy trên sông Sài Gòn biết vận tốc dòng nước là $${vWater}\\text{ km/h}$. Ca nô chạy xuôi dòng $${dDown}\\text{ km}$ rồi chạy ngược dòng $${dUp}\\text{ km}$ hết tổng thời gian đúng $${tTotal}$ giờ. Tính **vận tốc riêng của ca nô** khi nước yên lặng (km/h).`,
        answer: String(vBoat),
        acceptedAnswers: [String(vBoat)],
        unit: 'km/h',
        hint: `Gọi $x$ (km/h, $x > ${vWater}$) là vận tốc riêng. PT: $\\frac{${dDown}}{x + ${vWater}} + \\frac{${dUp}}{x - ${vWater}} = ${tTotal}$.`,
        solutionSteps: [
          `Gọi $x$ (km/h, $x > ${vWater}$) là vận tốc riêng của ca nô.`,
          `Vận tốc xuôi dòng: $x + ${vWater}$; vận tốc ngược dòng: $x - ${vWater}$.`,
          `Phương trình thời gian: $\\frac{${dDown}}{x + ${vWater}} + \\frac{${dUp}}{x - ${vWater}} = ${tTotal}$.`,
          `Quy đồng và giải phương trình bậc hai, đối chiếu $x > ${vWater}$, ta được $x = \\mathbf{${vBoat}}\\text{ km/h}$.`,
        ],
        quickTrick: 'Luôn ghi điều kiện $x > v_{\\text{nước}}$ (nếu không ca nô bị nước cuốn trôi ngược, mất 0,25đ)!',
      })
    } else if (mode === 1) {
      // Năng suất làm chung – làm riêng (Hệ PT 1/x + 1/y)
      const pairs: Array<[number, number, number]> = [
        [6, 12, 4],
        [10, 15, 6],
        [12, 24, 8],
        [15, 30, 10],
        [20, 30, 12],
        [14, 35, 10],
      ]
      const [t1, t2, tTogether] = pairs[i % pairs.length]
      const diff = t2 - t1
      push({
        topicId: 'g9-system-ineq',
        topicTitle: GRADE_9_TOPICS[6].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 6 TS10 TP.HCM · Năng suất làm chung',
        title: `Hai đội xây dựng làm chung xong trong ${tTogether} ngày`,
        prompt: `Hai đội công nhân cùng sửa một tuyến đường tại TP.HCM thì hoàn thành trong $${tTogether}$ ngày. Nếu làm riêng thì đội 2 hoàn thành chậm hơn đội 1 là $${diff}$ ngày. Hỏi nếu làm riêng thì **đội 1** hoàn thành công việc trong bao nhiêu ngày?`,
        answer: String(t1),
        acceptedAnswers: [String(t1)],
        unit: 'ngày',
        hint: `Gọi đội 1 làm riêng xong trong $x$ ngày ($x > ${tTogether}$), đội 2 là $x + ${diff}$ ngày. PT: $\\frac{1}{x} + \\frac{1}{x + ${diff}} = \\frac{1}{${tTogether}}$.`,
        solutionSteps: [
          `Gọi $x$ (ngày, $x > ${tTogether}$) là thời gian đội 1 làm riêng xong việc → đội 2 cần $x + ${diff}$ ngày.`,
          `Mỗi ngày đội 1 làm $\\frac{1}{x}$ việc, đội 2 làm $\\frac{1}{x + ${diff}}$ việc.`,
          `Ta có phương trình: $\\frac{1}{x} + \\frac{1}{x + ${diff}} = \\frac{1}{${tTogether}}$.`,
          `Quy đồng: $x^2 - ${2 * tTogether - diff}x - ${tTogether * diff} = 0 \\Rightarrow x = \\mathbf{${t1}}$ (ngày, nhận).`,
        ],
        quickTrick: 'Điều kiện bắt buộc: Thời gian làm RIÊNG luôn lớn hơn thời gian làm CHUNG ($x > t_{\\text{chung}}$)!',
      })
    } else {
      // Hệ phương trình 2 ẩn mua sắm / chỉ tiêu vượt mức
      const planA = 120 + (i % 6) * 20 // 120..220
      const planB = 180 + (i % 5) * 20 // 180..260
      const totalPlan = planA + planB
      const upA = 10 + (i % 3) * 5 // 10, 15, 20%
      const upB = 15 + (i % 2) * 5 // 15, 20%
      const totalActual = Math.round(planA * (1 + upA / 100) + planB * (1 + upB / 100))
      push({
        topicId: 'g9-system-ineq',
        topicTitle: GRADE_9_TOPICS[6].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 6 TS10 TP.HCM · Hệ PT năng suất',
        title: `Hệ PT 2 ẩn: Hai phân xưởng vượt mức ${upA}% và ${upB}%`,
        prompt: `Theo kế hoạch, hai phân xưởng phải sản xuất tổng cộng $${totalPlan}$ sản phẩm. Thực tế phân xưởng I vượt mức $${upA}\\%$, phân xưởng II vượt mức $${upB}\\%$ nên cả hai làm được $${totalActual}$ sản phẩm. Tính **số sản phẩm theo kế hoạch của phân xưởng I**.`,
        answer: String(planA),
        acceptedAnswers: [String(planA)],
        unit: 'sản phẩm',
        hint: `Lập hệ: $x + y = ${totalPlan}$ và $${vnNum(1 + upA / 100, 2)}x + ${vnNum(1 + upB / 100, 2)}y = ${totalActual}$.`,
        solutionSteps: [
          `Gọi $x, y$ ($x, y \\in \\mathbb{N}^*$) là số sản phẩm theo kế hoạch của phân xưởng I và II.`,
          `Ta có hệ phương trình: $\\begin{cases} x + y = ${totalPlan} \\\\ ${vnNum(1 + upA / 100, 2)}x + ${vnNum(1 + upB / 100, 2)}y = ${totalActual} \\end{cases}$.`,
          `Giải hệ bằng phương pháp thế hoặc bấm Casio ` + '`MENU 9 → 1 → 2`' + `, ta được $x = \\mathbf{${planA}},\\ y = ${planB}$.`,
        ],
        quickTrick: 'Mẹo tránh sai số lẻ: Dùng phương trình phần VƯỢT MỨC `$0{,}1x + 0{,}15y = \\text{tổng vượt}$` sẽ có hệ số siêu gọn!',
        casioTip: 'Bấm `MENU 9 → 1 → 2` (Hệ 2 ẩn) nhập thẳng hệ số để kiểm tra đáp án trong 5 giây.',
      })
    }
  }

  // =========================================================================
  // TOPIC 8: BÀI 7 · HÌNH HỌC PHẲNG ĐƯỜNG TRÒN (55 bài, KÈM HÌNH VẼ SVG)
  // =========================================================================
  for (let i = 0; i < 55; i++) {
    const mode = i % 3
    if (mode === 0) {
      // Mô hình 2 tiếp tuyến MA, MB & cát tuyến MCD: MA^2 = MH * MO = MC * MD
      const R = 3 + (i % 5) * 2 // 3, 5, 7, 9, 11 -> MO = 2R or R*5/3
      const MO = R * 2
      // MA = R*sqrt(3), MH = MA^2 / MO = 3R/2, OH = R^2 / MO = R/2, AB = 2*AH = R*sqrt(3)
      const ask = i % 2 === 0
      const ans = ask ? (3 * R) / 2 : R / 2
      push({
        topicId: 'g9-circle-geom',
        topicTitle: GRADE_9_TOPICS[7].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Bài 7 TS10 TP.HCM · Tiếp tuyến & Cát tuyến',
        title: `Mô hình 2 tiếp tuyến MA, MB (R = ${R} cm, MO = ${MO} cm)`,
        prompt: `Từ điểm $M$ nằm ngoài đường tròn $(O; R = ${R}\\text{ cm})$ sao cho $OM = ${MO}\\text{ cm}$, kẻ hai tiếp tuyến $MA, MB$ ($A, B$ là tiếp điểm) và cát tuyến $MCD$. Gọi $H$ là giao điểm của $OM$ và $AB$. Tính độ dài đoạn thẳng **$${ask ? 'MH' : 'OH'}$** (cm).`,
        diagram: {
          type: 'geometry_circle_orthocenter',
          variant: 'tangent_secant',
          caption: 'Hệ thức vàng Bài 7: OA² = OH·OM và MA² = MH·OM = MC·MD',
        },
        answer: vnNum(ans, 2),
        acceptedAnswers: accNum(ans, 2),
        unit: 'cm',
        hint: 'Trong $\\triangle OAM$ vuông tại $A$ có đường cao $AH$: $OA^2 = OH \\cdot OM$ và $MA^2 = MH \\cdot OM$.',
        solutionSteps: [
          `Vì $MA, MB$ là hai tiếp tuyến cắt nhau tại $M$ nên $OM$ là đường trung trực của $AB \\Rightarrow OM \\perp AB$ tại $H$.`,
          `Xét $\\triangle OAM$ vuông tại $A$ có đường cao $AH$: $OH \\cdot OM = OA^2 = R^2 = ${R * R} \\Rightarrow OH = \\frac{${R * R}}{${MO}} = ${vnNum(R / 2, 2)}\\text{ cm}$.`,
          `Suy ra $MH = OM - OH = ${MO} - ${vnNum(R / 2, 2)} = ${vnNum((3 * R) / 2, 2)}\\text{ cm}$.`,
          `Vậy độ dài cần tìm là **$${vnNum(ans, 2)}\\text{ cm}$**.`,
        ],
        quickTrick:
          'BỘ 3 HỆ THỨC ĂN TRỌN 2,5 ĐIỂM BÀI 7: (1) Tứ giác $MAOB$ nội tiếp đường kính $MO$; (2) $MA^2 = MC\\cdot MD = MH\\cdot MO$; (3) $C, D, H, O$ cùng thuộc 1 đường tròn!',
      })
    } else if (mode === 1) {
      // Mô hình cát tuyến MC*MD = MA^2
      const MC = 4 + (i % 5)
      const CD = 5 + (i % 6)
      const MD = MC + CD
      const MA = Math.sqrt(MC * MD)
      push({
        topicId: 'g9-circle-geom',
        topicTitle: GRADE_9_TOPICS[7].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Bài 7b TS10 TP.HCM · Phương tích đường tròn',
        title: `Tính độ dài tiếp tuyến MA biết cát tuyến MC = ${MC}, CD = ${CD}`,
        prompt: `Từ điểm $M$ ngoài đường tròn $(O)$, kẻ tiếp tuyến $MA$ ($A$ là tiếp điểm) và cát tuyến $MCD$ ($C$ nằm giữa $M$ và $D$). Biết $MC = ${MC}\\text{ cm}$ và dây cung $CD = ${CD}\\text{ cm}$. Tính độ dài tiếp tuyến **$MA$** (cm, làm tròn hàng phần trăm).`,
        diagram: {
          type: 'geometry_circle_orthocenter',
          variant: 'tangent_secant',
        },
        answer: vnNum(MA, 2),
        acceptedAnswers: accNum(MA, 2),
        unit: 'cm',
        hint: 'Chứng minh $\\triangle MAC \\sim \\triangle MDA$ (g.g) $\\Rightarrow MA^2 = MC \\cdot MD$ (nhớ $MD = MC + CD$!).',
        solutionSteps: [
          `Ta có $MD = MC + CD = ${MC} + ${CD} = ${MD}\\text{ cm}$.`,
          `Xét $\\triangle MAC$ và $\\triangle MDA$ có $\\widehat{M}$ chung và $\\widehat{MAC} = \\widehat{MDA}$ (cùng chắn cung $AC$).`,
          `Suy ra $\\triangle MAC \\sim \\triangle MDA$ (g.g) $\\Rightarrow MA^2 = MC \\cdot MD = ${MC} \\cdot ${MD} = ${MC * MD}$.`,
          `Vậy $MA = \\sqrt{${MC * MD}} \\approx \\mathbf{${vnNum(MA, 2)}\\text{ cm}}$.`,
        ],
        quickTrick: 'BẪY CHẾT NGƯỜI: Thay nhầm $CD$ thay cho $MD$ vào công thức $MA^2 = MC \\cdot MD$!',
      })
    } else {
      // Mô hình trực tâm H, tứ giác nội tiếp & đường kính AK -> góc/độ dài
      const R = 5 + (i % 6)
      const angleA = [45, 60, 30][i % 3]
      // BC = 2R * sin(A), OM = R * cos(A), AH = 2*OM = 2R*cos(A)!
      const AH = 2 * R * Math.cos((angleA * Math.PI) / 180)
      push({
        topicId: 'g9-circle-geom',
        topicTitle: GRADE_9_TOPICS[7].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        isRealExam: i < 6,
        sourceTag: 'Chuẩn Bài 7c TS10 TP.HCM · Mô hình Trực tâm H',
        title: `Tính độ dài AH theo bán kính R = ${R} cm và góc A = ${angleA}°`,
        prompt: `Cho tam giác nhọn $ABC$ nội tiếp đường tròn $(O; R = ${R}\\text{ cm})$ có $\\widehat{BAC} = ${angleA}^\\circ$. Ba đường cao $AD, BE, CF$ cắt nhau tại trực tâm $H$. Kẻ đường kính $AK$, gọi $M$ là trung điểm $BC$. Tính độ dài đoạn **$AH$** (cm, làm tròn hàng phần trăm).`,
        diagram: {
          type: 'geometry_circle_orthocenter',
          variant: 'orthocenter',
          caption: 'Bí kíp Bài 7c TP.HCM: BHCK là hình bình hành ⇒ H, M, K thẳng hàng & AH = 2OM = 2R·cos A',
        },
        answer: vnNum(AH, 2),
        acceptedAnswers: accNum(AH, 2),
        unit: 'cm',
        hint: 'Chứng minh $BHCK$ là hình bình hành $\\Rightarrow M$ là trung điểm $HK \\Rightarrow OM$ là đường trung bình $\\triangle AHK \\Rightarrow AH = 2OM = 2R\\cos\\widehat{A}$.',
        solutionSteps: [
          'Kẻ đường kính $AK$ của $(O)$. Ta có $CK \\perp AC$ và $BH \\perp AC \\Rightarrow BH \\parallel CK$. Tương tự $CH \\parallel BK \\Rightarrow BHCK$ là hình bình hành.',
          'Vì $M$ là trung điểm $BC$ nên $M$ cũng là trung điểm $HK$. Trong $\\triangle AHK$, $O$ là trung điểm $AK$ nên $OM$ là đường trung bình $\\Rightarrow AH = 2OM$.',
          `Ta có $\\widehat{BOC} = 2\\widehat{BAC} = ${2 * angleA}^\\circ \\Rightarrow \\widehat{BOM} = ${angleA}^\\circ$.`,
          `Trong $\\triangle OBM$ vuông tại $M$: $OM = R\\cos ${angleA}^\\circ \\Rightarrow AH = 2R\\cos ${angleA}^\\circ = ${2 * R}\\cos ${angleA}^\\circ \\approx \\mathbf{${vnNum(AH, 2)}\\text{ cm}}$.`,
        ],
        quickTrick:
          'BÍ KÍP ĐỈNH CAO BÀI 7c: Luôn nhớ bộ đôi $AH = 2OM = 2R\\cos A$ và $BC = 2R\\sin A$! Vào phòng thi chứng minh trong 4 dòng là lấy trọn điểm phân hóa!',
      })
    }
  }

  // =========================================================================
  // TOPIC 9: CĂN BẬC HAI – CĂN BẬC BA & RÚT GỌN NÂNG CAO (50 bài)
  // =========================================================================
  for (let i = 0; i < 50; i++) {
    const mode = i % 2
    if (mode === 0) {
      // Hằng đẳng thức √(A²) = |A| với biểu thức có căn kép √(a + b - 2√(ab))
      const m = 3 + (i % 6) // 3..8
      const n = 2 + (i % 3) // 2..4 (m > n)
      const big = Math.max(m, n)
      const small = Math.min(m, n) === big ? big - 1 : Math.min(m, n)
      // sqrt((sqrt(big) - sqrt(small))^2) + sqrt((sqrt(big) + sqrt(small))^2) = 2*sqrt(big)
      // Pick big to be perfect square: 4, 9, 16, 25
      const sqList = [4, 9, 16, 25]
      const B = sqList[i % sqList.length]
      const Sval = 2 + (i % 3) // 2, 3, 4 (if B=4 and Sval=4 -> adjust)
      const A = Sval === B ? 3 : Sval
      const sum = B + A
      const prod = B * A
      const ans = 2 * Math.sqrt(B)
      push({
        topicId: 'g9-radicals',
        topicTitle: GRADE_9_TOPICS[8].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Chương 3 Toán 9 · Căn thức',
        title: `Rút gọn biểu thức căn kép $\\sqrt{${sum} - 2\\sqrt{${prod}}} + \\sqrt{${sum} + 2\\sqrt{${prod}}}$`,
        prompt: `Rút gọn và tính giá trị chính xác của biểu thức $P = \\sqrt{${sum} - 2\\sqrt{${prod}}} + \\sqrt{${sum} + 2\\sqrt{${prod}}}$.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: `Tách $${sum} \\pm 2\\sqrt{${prod}} = (\\sqrt{${B}} \\pm \\sqrt{${A}})^2$, chú ý $\\sqrt{${B}} > \\sqrt{${A}}$ khi bỏ dấu giá trị tuyệt đối.`,
        solutionSteps: [
          `Nhận thấy $${B} + ${A} = ${sum}$ và $${B} \\cdot ${A} = ${prod}$.`,
          `Do đó $P = \\sqrt{(\\sqrt{${B}} - \\sqrt{${A}})^2} + \\sqrt{(\\sqrt{${B}} + \\sqrt{${A}})^2} = |\\sqrt{${B}} - \\sqrt{${A}}| + (\\sqrt{${B}} + \\sqrt{${A}})$.`,
          `Vì $\\sqrt{${B}} > \\sqrt{${A}}$ nên $P = \\sqrt{${B}} - \\sqrt{${A}} + \\sqrt{${B}} + \\sqrt{${A}} = 2\\sqrt{${B}} = \\mathbf{${ans}}$.`,
        ],
        quickTrick:
          'Mẹo tách căn kép $\\sqrt{S \\pm 2\\sqrt{P}}$ bằng Casio: Bấm `MENU 9 → 2 → 2` giải $X^2 - SX + P = 0$ ra thẳng 2 số $a, b$!',
        casioTip: 'Bấm thẳng biểu thức trên Casio kiểm tra kết quả cuối cùng trong 3 giây.',
      })
    } else {
      // Tìm số giá trị nguyên x >= 0 để P = (k*sqrt(x) + r) / (sqrt(x) + d) nguyên -> tách k + (r - k*d)/(sqrt(x) + d)
      const d = 1 + (i % 3) // 1, 2, 3
      const k = 2 + (i % 3)
      const rem = [4, 6, 8, 9, 12][i % 5]
      const r = k * d + rem
      // Count divisors div of rem with div >= d => sqrt(x) = div - d >= 0 => x = (div - d)^2
      let count = 0
      const xs: number[] = []
      for (let div = 1; div <= rem; div++) {
        if (rem % div === 0 && div >= d) {
          count++
          xs.push((div - d) * (div - d))
        }
      }
      push({
        topicId: 'g9-radicals',
        topicTitle: GRADE_9_TOPICS[8].title,
        difficulty: 'VAN_DUNG_CAO',
        format: 'SHORT_ANSWER',
        sourceTag: 'Vận dụng cao Toán 9 · Tìm x nguyên',
        title: `Đếm số giá trị nguyên của x để $P = \\frac{${k}\\sqrt{x} + ${r}}{\\sqrt{x} + ${d}} \\in \\mathbb{Z}$`,
        prompt: `Có bao nhiêu **số nguyên không âm $x$** để biểu thức $P = \\frac{${k}\\sqrt{x} + ${r}}{\\sqrt{x} + ${d}}$ nhận **giá trị nguyên**?`,
        answer: String(count),
        acceptedAnswers: [String(count)],
        hint: `Tách phần nguyên: $P = ${k} + \\frac{${rem}}{\\sqrt{x} + ${d}}$. Để $P \\in \\mathbb{Z}$ thì $\\sqrt{x} + ${d}$ là ước dương $\\ge ${d}$ của $${rem}$.`,
        solutionSteps: [
          `Điều kiện: $x \\ge 0$. Tách $P = \\frac{${k}(\\sqrt{x} + ${d}) + ${rem}}{\\sqrt{x} + ${d}} = ${k} + \\frac{${rem}}{\\sqrt{x} + ${d}}$.`,
          `Vì $x \\in \\mathbb{Z}$ và $x \\ge 0$ nên $P \\in \\mathbb{Z} \\Leftrightarrow (\\sqrt{x} + ${d}) \\in \\text{Ư}(${rem})$ và $\\sqrt{x} + ${d} \\ge ${d}$.`,
          `Giải lần lượt các ước hợp lệ, thu được $x \\in \\{${xs.join('; ')}\\}$ — gồm tất cả **$${count}$ giá trị nguyên**.`,
        ],
        quickTrick: 'Bẫy hay quên: Phải kiểm tra điều kiện $\\sqrt{x} + d \\ge d$ (không nhận ước âm hoặc ước nhỏ hơn $d$)!',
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
