import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_10_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 10 ====================
  {
    id: 'g10-toan-c1',
    grade: 10,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Bất phương trình 2 ẩn · Hàm số bậc hai & Dấu tam thức bậc hai',
    titleCtst: 'Bất phương trình bậc nhất 2 ẩn · Hàm số & BPT bậc hai',
    ctstRef: 'Chương 2, 3 & 7 · CTST Toán 10',
    lessons: [
      {
        id: 'g10-toan-1-1',
        lessonNumber: 1,
        titleKntt: 'Bài toán Tối ưu Tuyến tính & Xét dấu Tam thức bậc hai',
        titleCtst: 'Hệ BPT bậc nhất hai ẩn & Giải BPT bậc hai',
        estimatedMinutes: 3,
        summaryBullets: [
          'Miền nghiệm của hệ BPT bậc nhất 2 ẩn là miền đa giác lồi; hàm mục tiêu $F(x;y) = ax + by$ luôn đạt GTLN/GTNN tại **các đỉnh của đa giác**!',
          'Định lí dấu tam thức $f(x) = ax^2 + bx + c$: khi $\\Delta > 0$ có 2 nghiệm $x_1 < x_2$ thì **"Trong trái – Ngoài cùng"** (trong khoảng 2 nghiệm trái dấu $a$, ngoài cùng dấu $a$).',
          'Điều kiện **luôn dương** ($ax^2 + bx + c > 0\\; \\forall x \\in \\mathbb{R}$): $a > 0$ **và** $\\Delta < 0$.',
        ],
        formulas: [
          { label: 'Luôn dương ∀x', latex: '$a > 0 \\text{ và } \\Delta < 0$', note: 'Hay ra nhất cả Lớp 10 lẫn THPT' },
          { label: 'Định lí Cosin', latex: '$a^2 = b^2 + c^2 - 2bc\\cos A$', note: 'Tính cạnh khi biết 2 cạnh và góc xen giữa' },
        ],
        problemTypes: [
          {
            id: 'g10-t1-d1',
            typeName: 'Dạng 1: Tìm tham số m để tam thức luôn dương với mọi x',
            methodSteps: ['Xét $a > 0$ (nếu $a$ chứa $m$ thì nhớ thử riêng $a = 0$).', 'Giải $\\Delta < 0$ (hoặc $\\Delta\' < 0$) → kết hợp điều kiện.'],
            examplePromptMd: 'Tìm tất cả giá trị $m$ để $x^2 - 2mx + m + 2 > 0$ với mọi $x \\in \\mathbb{R}$.',
            exampleSolutionMd:
              'Ta có $a = 1 > 0$. Để $f(x) > 0\\; \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta\' < 0$\n$\\Leftrightarrow (-m)^2 - 1\\cdot(m + 2) < 0 \\Leftrightarrow m^2 - m - 2 < 0 \\Leftrightarrow -1 < m < 2$.',
          },
          {
            id: 'g10-t1-d2',
            typeName: 'Dạng 2: Bài toán tối ưu lợi nhuận (Hệ BPT bậc nhất 2 ẩn)',
            methodSteps: ['Lập hệ BPT ràng buộc nguồn lực & hàm lợi nhuận $F(x;y)$.', 'Tìm tọa độ các đỉnh miền nghiệm → thay lần lượt vào $F(x;y)$ chọn giá trị lớn nhất!'],
            examplePromptMd: 'Cho miền nghiệm là tam giác có 3 đỉnh $O(0;0), A(0;4), B(6;0)$. Tìm GTLN của $F(x;y) = 3x + 5y$.',
            exampleSolutionMd: '$F(0;0) = 0$; $F(0;4) = 20$; $F(6;0) = 18$.\nVậy $F_{\\max} = 20$ đạt tại $(x;y) = (0;4)$.',
          },
        ],
        trick: {
          tag: 'Mẹo Toán 10',
          title: 'Nhớ 4 chữ "Trong trái – Ngoài cùng" xét dấu trong 3 giây',
          standardTime: '3 phút',
          proTime: '3 giây',
          standardMd: 'Vẽ bảng xét dấu phức tạp và thử từng giá trị $x$.',
          proMd: 'Nhẩm 2 nghiệm $x_1 < x_2$: ở giữa 2 nghiệm dấu **trái** hệ số $a$, hai bên ngoài **cùng** dấu $a$!',
          traps: ['Gặp $f(x) \\ge 0$ thì $\\Delta \\le 0$ (có dấu bằng!), còn $f(x) > 0$ thì $\\Delta < 0$ (ngặt!).'],
        },
        quickChecks: [
          {
            id: 'g10-t1-q1',
            questionMd: 'Tập nghiệm của bất phương trình $x^2 - 5x + 6 \\le 0$ là:',
            options: ['$[2; 3]$', '$(-\\infty; 2] \\cup [3; +\\infty)$', '$(2; 3)$', '$[-3; -2]$'],
            correctIdx: 0,
            explainMd: 'Hệ số $a = 1 > 0$, cần dấu âm (trái dấu $a$) → lấy **trong** khoảng 2 nghiệm $[2; 3]$.',
          },
        ],
      },
    ],
  },
  // ==================== VẬT LÍ 10 ====================
  {
    id: 'g10-ly-c1',
    grade: 10,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 1,
    titleKntt: 'Động học · 3 Định luật Newton & Bảo toàn Cơ năng',
    titleCtst: 'Chuyển động biến đổi · Động lực học & Năng lượng',
    ctstRef: 'Chương 2–4 · CTST Vật lí 10',
    lessons: [
      {
        id: 'g10-ly-1-1',
        lessonNumber: 1,
        titleKntt: 'Chuyển động thẳng biến đổi đều & Định luật II Newton',
        titleCtst: 'Gia tốc, Phương trình vận tốc – quãng đường & $\\vec{F} = m\\vec{a}$',
        estimatedMinutes: 3,
        summaryBullets: [
          'Gia tốc đặc trưng cho sự biến thiên vận tốc: $a = \\frac{v - v_0}{t}$ ($\\text{m/s}^2$).',
          'Nhanh dần đều: $a$ và $v$ **cùng dấu** ($a\\cdot v > 0$). Chậm dần đều: $a$ và $v$ **trái dấu** ($a\\cdot v < 0$).',
          'Định luật II Newton: $\\vec{a} = \\frac{\\vec{F}_{\\text{hl}}}{m}$.',
        ],
        formulas: [
          { label: 'Liên hệ độc lập t', latex: '$v^2 - v_0^2 = 2as$', note: 'Dùng ngay khi đề không cho thời gian t!' },
          { label: 'Định luật II Newton', latex: '$F_{\\text{hl}} = m \\cdot a$', note: 'F(N), m(kg), a(m/s²)' },
        ],
        problemTypes: [
          {
            id: 'g10-ly-d1',
            typeName: 'Dạng 1: Xe hãm phanh dừng lại (dùng công thức độc lập thời gian)',
            methodSteps: ['Xác định $v_0$ (đổi sang $\\text{m/s}$), $v = 0$ (dừng hẳn).', 'Áp dụng $v^2 - v_0^2 = 2as$ để tính $a$ hoặc $s$ trong 1 dòng!'],
            examplePromptMd: 'Ô tô đang chạy $20\\text{ m/s}$ thì hãm phanh chuyển động chậm dần đều với gia tốc $a = -2\\text{ m/s}^2$. Tính quãng đường đi được đến khi dừng hẳn.',
            exampleSolutionMd: 'Ta có $v^2 - v_0^2 = 2as \\Rightarrow 0^2 - 20^2 = 2(-2)s \\Rightarrow -400 = -4s \\Rightarrow s = 100\\text{ m}$.',
          },
        ],
        trick: {
          tag: 'Mẹo Vật lí 10',
          title: 'Diện tích đồ thị $(v, t)$ chính là độ dịch chuyển $d$',
          standardTime: '3 phút',
          proTime: '15 giây',
          standardMd: 'Chia nhỏ từng giai đoạn rồi thay công thức $s = v_0t + \\frac{1}{2}at^2$ nhiều lần.',
          proMd: 'Gặp đồ thị $(v, t)$ → tính thẳng **diện tích tam giác / hình thang** bên dưới đường đồ thị là ra ngay quãng đường!',
          traps: ['Quên dấu âm của gia tốc $a$ khi vật chuyển động chậm dần đều.'],
        },
        quickChecks: [
          {
            id: 'g10-ly-q1',
            questionMd: 'Vật khối lượng $4\\text{ kg}$ chịu hợp lực $12\\text{ N}$ sẽ có gia tốc bằng:',
            options: ['$48\\text{ m/s}^2$', '$3\\text{ m/s}^2$', '$0{,}33\\text{ m/s}^2$', '$8\\text{ m/s}^2$'],
            correctIdx: 1,
            explainMd: '$a = F / m = 12 / 4 = 3\\text{ m/s}^2$.',
          },
        ],
      },
    ],
  },
  // ==================== HÓA HỌC 10 ====================
  {
    id: 'g10-hoa-c1',
    grade: 10,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Phản ứng Oxi hóa – Khử & Biến thiên Enthalpy $\\Delta_r H^\\circ_{298}$',
    titleCtst: 'Thăng bằng Electron & Năng lượng Hóa học (Chương trình mới)',
    ctstRef: 'Chương 4–5 · CTST Hóa học 10',
    lessons: [
      {
        id: 'g10-hoa-1-1',
        lessonNumber: 1,
        titleKntt: 'Tính Biến thiên Enthalpy $\\Delta_r H^\\circ_{298}$ & Phản ứng Tỏa/Thu nhiệt',
        titleCtst: 'Enthalpy tạo thành chuẩn & Năng lượng liên kết',
        estimatedMinutes: 3,
        summaryBullets: [
          '$\\Delta_r H^\\circ_{298} < 0$: Phản ứng **tỏa nhiệt** (thuận lợi hơn, nóng lên). $\\Delta_r H^\\circ_{298} > 0$: Phản ứng **thu nhiệt**.',
          'Tính theo Enthalpy tạo thành: **Sản phẩm trừ Chất đầu** ($\\sum \\Delta_f H(\\text{sp}) - \\sum \\Delta_f H(\\text{cđ})$).',
          'Tính theo Năng lượng liên kết ($E_b$): **Chất đầu trừ Sản phẩm** ($\\sum E_b(\\text{cđ}) - \\sum E_b(\\text{sp})$).',
        ],
        formulas: [
          { label: 'Theo ΔfH° (Tạo thành)', latex: '$\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(\\text{SP}) - \\sum \\Delta_f H^\\circ(\\text{CĐ})$', note: 'Đơn chất bền có ΔfH° = 0' },
          { label: 'Theo Eb (Liên kết)', latex: '$\\Delta_r H^\\circ = \\sum E_b(\\text{CĐ}) - \\sum E_b(\\text{SP})$', note: 'NGƯỢC chiều với ΔfH°!' },
        ],
        problemTypes: [
          {
            id: 'g10-hoa-d1',
            typeName: 'Dạng 1: Tính $\\Delta_r H^\\circ_{298}$ và kết luận tỏa/thu nhiệt',
            methodSteps: ['Cân bằng PTHH (nhân đủ hệ số tỉ lượng!).', 'Áp đúng chiều (Tạo thành: Sau − Trước; Liên kết: Trước − Sau).'],
            examplePromptMd: 'Cho $\\ce{C(s) + O2(g) -> CO2(g)}$ có $\\Delta_f H^\\circ_{298}(\\ce{CO2}) = -393{,}5\\text{ kJ/mol}$. Tính $\\Delta_r H^\\circ_{298}$ và cho biết phản ứng tỏa hay thu nhiệt.',
            exampleSolutionMd: 'Đơn chất $\\ce{C}, \\ce{O2}$ có $\\Delta_f H^\\circ = 0$.\n$\\Delta_r H^\\circ_{298} = -393{,}5 - 0 = -393{,}5\\text{ kJ} < 0 \\Rightarrow$ Phản ứng **tỏa nhiệt**.',
          },
        ],
        trick: {
          tag: 'Mẹo Hóa 10',
          title: 'Khẩu quyết chống ngược dấu: "Tạo Sau – Kết Trước"',
          standardTime: '2 phút',
          proTime: '3 giây',
          standardMd: 'Lấy nhầm chất đầu trừ sản phẩm khi đề cho nhiệt tạo thành $\\Delta_f H^\\circ$.',
          proMd: 'Nhớ 4 chữ vàng: **Tạo Sau** (nhiệt **tạo** thành lấy **sau** trừ trước) – **Kết Trước** (năng lượng liên **kết** lấy **trước** trừ sau)!',
          traps: ['Quên nhân hệ số cân bằng của PTHH vào $\\Delta_f H^\\circ$ từng chất.'],
        },
        quickChecks: [
          {
            id: 'g10-hoa-q1',
            questionMd: 'Phản ứng có $\\Delta_r H^\\circ_{298} = -890\\text{ kJ}$ là phản ứng:',
            options: ['Thu nhiệt', 'Tỏa nhiệt', 'Không trao đổi nhiệt', 'Cân bằng'],
            correctIdx: 1,
            explainMd: '$\\Delta_r H^\\circ < 0$ là phản ứng **tỏa nhiệt**.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 10 & SINH HỌC 10 ====================
  {
    id: 'g10-van-c1',
    grade: 10,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu Sử thi – Thơ mới & Viết bài Nghị luận đánh giá tác phẩm',
    titleCtst: 'Tạo lập thế giới · Nghị luận phân tích đánh giá truyện/thơ',
    ctstRef: 'Bài 1–5 · CTST Ngữ văn 10',
    lessons: [
      {
        id: 'g10-van-1-1',
        lessonNumber: 1,
        titleKntt: 'Kỹ năng phân tích, đánh giá chủ đề và nhân vật trong truyện kể',
        titleCtst: 'Viết bài văn Nghị luận phân tích đánh giá một tác phẩm truyện',
        estimatedMinutes: 3,
        summaryBullets: [
          'Khác THCS, cấp THPT yêu cầu đánh giá cả **người kể chuyện, điểm nhìn trần thuật và tình huống truyện**.',
          'Luôn kết hợp 2 tầng: Phân tích chi tiết nghệ thuật → Đánh giá thông điệp nhân sinh của tác giả.',
        ],
        formulas: [
          { label: 'Bộ 3 trục phân tích truyện', latex: '$\\text{Tình huống truyện} + \\text{Điểm nhìn/Ngôi kể} + \\text{Chi tiết đắt giá}$', note: 'Chìa khóa ăn trọn điểm THPT' },
        ],
        problemTypes: [
          {
            id: 'g10-v1-d1',
            typeName: 'Dạng 1: Phân tích điểm nhìn & tình huống truyện trong văn bản ngoài SGK',
            methodSteps: ['Xác định ngôi kể và điểm nhìn (bên ngoài / bên trong nhân vật).', 'Phân tích hiệu quả của điểm nhìn đó trong việc bộc lộ tâm lí nhân vật.'],
            examplePromptMd: 'Vì sao việc đặt điểm nhìn trần thuật vào nhân vật phụ lại giúp câu chuyện khách quan và sâu lắng hơn?',
            exampleSolutionMd: 'Điểm nhìn từ nhân vật phụ vừa đảm bảo sự chân thực ("người chứng kiến"), vừa tạo khoảng cách thẩm mĩ để người kể tự suy ngẫm, chiêm nghiệm về số phận nhân vật chính.',
          },
        ],
        trick: {
          tag: 'Mẹo Văn THPT',
          title: 'Đọc đề THPT: Gạch chân ngay "Đối tượng + Phạm vi"',
          standardTime: 'Lạc đề',
          proTime: 'Trúng đích 100%',
          standardMd: 'Phân tích lan man cả tác phẩm khi đề chỉ hỏi "nghệ thuật xây dựng nhân vật".',
          proMd: 'Khoanh tròn đúng 2 cụm từ trong đề: **(1) Nội dung/Nghệ thuật nào?** và **(2) Giới hạn đoạn nào?** trước khi lập dàn ý!',
          traps: ['Kể lại cốt truyện quá 30% dung lượng bài viết.'],
        },
        quickChecks: [
          {
            id: 'g10-v1-q1',
            questionMd: 'Yếu tố nào tạo nên kịch tính và bộc lộ rõ nhất tính cách nhân vật trong truyện ngắn?',
            options: ['Số trang truyện', 'Tình huống truyện', 'Tên nhà xuất bản', 'Bìa sách'],
            correctIdx: 1,
            explainMd: '**Tình huống truyện** là "hạt nhân" đặt nhân vật vào thử thách để bộc lộ bản chất.',
          },
        ],
      },
    ],
  },
  {
    id: 'g10-sinh-c1',
    grade: 10,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Tế bào & Chu kì tế bào (Nguyên phân – Giảm phân)',
    titleCtst: 'Cấu trúc tế bào · Nguyên phân & Giảm phân',
    ctstRef: 'Chương 2 & 4 · CTST Sinh học 10',
    lessons: [
      {
        id: 'g10-sinh-1-1',
        lessonNumber: 1,
        titleKntt: 'Công thức Nguyên phân – Giảm phân (Nền tảng Sinh học 12)',
        titleCtst: 'Tính số tế bào con, số NST & Giao tử qua Nguyên phân/Giảm phân',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Nguyên phân:** 1 tế bào ($2n$) qua $k$ lần tạo $2^k$ tế bào con giống hệt mẹ ($2n$).',
          '**Giảm phân:** 1 tế bào sinh dục chín ($2n$) tạo $4$ tế bào con đơn bội ($n$).',
          '1 tế bào sinh tinh tạo **4 tinh trùng**; 1 tế bào sinh trứng chỉ tạo **1 trứng** (+ 3 thể cực).',
        ],
        formulas: [
          { label: 'NST môi trường cung cấp (NP)', latex: '$N_{\\text{mt}} = 2n \\cdot (2^k - 1)$', note: 'Từ 1 tế bào qua k lần nguyên phân' },
          { label: 'Số giao tử (GP)', latex: '$\\text{Tinh trùng} = 4a;\\quad \\text{Trứng} = 1a$', note: 'a là số tế bào sinh giao tử' },
        ],
        problemTypes: [
          {
            id: 'g10-sinh-d1',
            typeName: 'Dạng 1: Tính số NST môi trường cung cấp cho Nguyên phân',
            methodSteps: ['Xác định bộ NST $2n$, số tế bào ban đầu $a$ và số lần nguyên phân $k$.', 'Áp công thức $a \\cdot 2n \\cdot (2^k - 1)$.'],
            examplePromptMd: 'Một tế bào ruồi giấm ($2n = 8$) nguyên phân liên tiếp $3$ lần. Tính số tế bào con tạo thành và số NST môi trường cung cấp.',
            exampleSolutionMd: 'Số tế bào con: $2^3 = 8$ tế bào.\nSố NST môi trường cung cấp: $8 \\cdot (2^3 - 1) = 8 \\cdot 7 = 56$ NST.',
          },
        ],
        trick: {
          tag: 'Mẹo Sinh 10',
          title: 'Nhớ dấu trừ 1 trong $(2^k - 1)$ để không bao giờ tính dư tế bào mẹ',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Nhầm $2n \\cdot 2^k$ (tính cả bộ NST có sẵn của tế bào mẹ ban đầu).',
          proMd: 'Môi trường chỉ cung cấp phần **mới tạo thêm** nên luôn trừ đi $1$ tế bào mẹ ban đầu: $(2^k - 1)$!',
          traps: ['Nhầm 1 tế bào sinh trứng tạo 4 trứng (đúng là chỉ **1 trứng**).'],
        },
        quickChecks: [
          {
            id: 'g10-sinh-q1',
            questionMd: 'Từ $5$ tế bào sinh tinh giảm phân bình thường tạo ra tối đa bao nhiêu tinh trùng?',
            options: ['$5$', '$10$', '$20$', '$40$'],
            correctIdx: 2,
            explainMd: '$5 \\times 4 = 20$ tinh trùng.',
          },
        ],
      },
    ],
  },
]
