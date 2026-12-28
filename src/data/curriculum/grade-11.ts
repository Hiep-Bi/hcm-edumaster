import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_11_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 11 ====================
  {
    id: 'g11-toan-c1',
    grade: 11,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Cấp số cộng – Cấp số nhân · Hàm số Mũ & Logarit · Đạo hàm',
    titleCtst: 'Dãy số, Cấp số · Mũ & Logarit · Quy tắc tính Đạo hàm',
    ctstRef: 'Chương 2, 6 & 7 · CTST Toán 11',
    lessons: [
      {
        id: 'g11-toan-1-1',
        lessonNumber: 1,
        titleKntt: 'Cấp số cộng – Cấp số nhân & Phương trình Mũ – Logarit',
        titleCtst: 'Số hạng tổng quát, Tổng $n$ số hạng & Giải PT Mũ – Logarit',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Cấp số cộng (CSC):** $u_n = u_1 + (n-1)d$; tổng $S_n = \\frac{n(u_1 + u_n)}{2}$.',
          '**Cấp số nhân (CSN):** $u_n = u_1 \\cdot q^{n-1}$; tổng $S_n = u_1 \\cdot \\frac{1 - q^n}{1 - q}$ ($q \\neq 1$).',
          '**Phương trình Logarit:** $\\log_a f(x) = b \\Leftrightarrow f(x) = a^b$ (luôn kiểm tra ĐKXĐ $f(x) > 0$!).',
        ],
        formulas: [
          { label: 'Cấp số cộng', latex: '$u_n = u_1 + (n-1)d$', note: 'Công sai d = u₂ - u₁' },
          { label: 'Cấp số nhân', latex: '$u_n = u_1 \\cdot q^{n-1}$', note: 'Công bội q = u₂ / u₁' },
          { label: 'Đổi cơ số Log', latex: '$\\log_a(bc) = \\log_a b + \\log_a c$', note: 'Điều kiện a > 0, a ≠ 1, b, c > 0' },
        ],
        problemTypes: [
          {
            id: 'g11-t1-d1',
            typeName: 'Dạng 1: Tìm công sai d / công bội q và tổng n số hạng đầu',
            methodSteps: ['Biểu diễn mọi số hạng theo $u_1$ và $d$ (hoặc $q$).', 'Giải hệ phương trình tìm $u_1, d$ rồi thay vào $S_n$.'],
            examplePromptMd: 'Cho CSC $(u_n)$ biết $u_2 = 7$ và $u_5 = 16$. Tính $u_1$, công sai $d$ và tổng $10$ số hạng đầu $S_{10}$.',
            exampleSolutionMd:
              '$u_5 - u_2 = 3d = 16 - 7 = 9 \\Rightarrow d = 3$.\n$u_1 = u_2 - d = 7 - 3 = 4$.\n$S_{10} = \\frac{10(2\\cdot 4 + 9\\cdot 3)}{2} = 5 \\cdot 35 = 175$.',
          },
          {
            id: 'g11-t1-d2',
            typeName: 'Dạng 2: Giải phương trình Mũ & Logarit cơ bản',
            methodSteps: ['Đặt ĐKXĐ cho biểu thức bên trong logarit ($> 0$).', 'Đưa về cùng cơ số hoặc mũ hóa hai vế → đối chiếu ĐKXĐ.'],
            examplePromptMd: 'Giải phương trình: $\\log_2(2x - 3) = 3$.',
            exampleSolutionMd: 'ĐKXĐ: $2x - 3 > 0 \\Leftrightarrow x > \\frac{3}{2}$.\nPT $\\Leftrightarrow 2x - 3 = 2^3 = 8 \\Leftrightarrow x = \\frac{11}{2}$ (thỏa mãn).',
          },
        ],
        trick: {
          tag: 'Mẹo Toán 11 → 12',
          title: 'Nhẩm nhanh công sai $d = \\frac{u_m - u_n}{m - n}$ trong 3 giây',
          standardTime: '2 phút',
          proTime: '3 giây',
          standardMd: 'Viết hẳn hệ 2 phương trình $u_1 + d = 7$ và $u_1 + 4d = 16$ rồi bấm máy.',
          proMd: 'Lấy hiệu 2 giá trị chia hiệu 2 chỉ số: $d = \\frac{16 - 7}{5 - 2} = 3$ ngay lập tức!',
          traps: ['Giải bất phương trình logarit cơ số $0 < a < 1$ (VD: $\\log_{0,5} x > 2$) mà quên **đổi chiều** bất đẳng thức!'],
        },
        quickChecks: [
          {
            id: 'g11-t1-q1',
            questionMd: 'Nghiệm của phương trình $3^{2x-1} = 27$ là:',
            options: ['$x = 1$', '$x = 2$', '$x = 3$', '$x = 4$'],
            correctIdx: 1,
            explainMd: '$27 = 3^3 \\Rightarrow 2x - 1 = 3 \\Rightarrow x = 2$.',
          },
        ],
      },
    ],
  },
  // ==================== VẬT LÍ 11 ====================
  {
    id: 'g11-ly-c1',
    grade: 11,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 1,
    titleKntt: 'Dao động điều hòa · Sóng cơ & Định luật Ohm toàn mạch',
    titleCtst: 'Dao động · Sóng · Điện trường & Dòng điện không đổi',
    ctstRef: 'Chương 1, 2 & 4 · CTST Vật lí 11',
    lessons: [
      {
        id: 'g11-ly-1-1',
        lessonNumber: 1,
        titleKntt: 'Phương trình Dao động điều hòa $x = A\\cos(\\omega t + \\varphi)$ & Hệ thức độc lập',
        titleCtst: 'Li độ, Vận tốc, Gia tốc & Cơ năng trong Dao động điều hòa',
        estimatedMinutes: 3,
        summaryBullets: [
          'Li độ $x = A\\cos(\\omega t + \\varphi)$; tốc độ cực đại $v_{\\max} = \\omega A$ (tại VTCB); gia tốc cực đại $a_{\\max} = \\omega^2 A$ (tại biên).',
          'Trong 1 chu kỳ $T$, vật luôn đi được quãng đường cố định $S = 4A$.',
          'Hệ thức độc lập thời gian (dùng cực nhiều): $A^2 = x^2 + \\frac{v^2}{\\omega^2}$.',
        ],
        formulas: [
          { label: 'Tần số góc', latex: '$\\omega = \\frac{2\\pi}{T} = 2\\pi f$', note: 'Đơn vị rad/s' },
          { label: 'Độc lập thời gian', latex: '$A^2 = x^2 + \\frac{v^2}{\\omega^2}$', note: 'Liên hệ x và v tức thời' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-d1',
            typeName: 'Dạng 1: Đọc phương trình dao động & Tính v_max, a_max, T',
            methodSteps: ['Đọc trực tiếp $A, \\omega, \\varphi$ từ phương trình $x = A\\cos(\\omega t + \\varphi)$.', 'Tính $T = \\frac{2\\pi}{\\omega}$, $v_{\\max} = \\omega A$, $a_{\\max} = \\omega^2 A$.'],
            examplePromptMd: 'Một vật dao động điều hòa với phương trình $x = 5\\cos(4\\pi t + \\frac{\\pi}{3})\\text{ (cm)}$. Tính chu kì $T$ và tốc độ cực đại $v_{\\max}$.',
            exampleSolutionMd: 'Từ phương trình: $A = 5\\text{ cm}$, $\\omega = 4\\pi\\text{ rad/s}$.\n• $T = \\frac{2\\pi}{4\\pi} = 0{,}5\\text{ s}$.\n• $v_{\\max} = \\omega A = 4\\pi \\cdot 5 = 20\\pi \\approx 62{,}8\\text{ cm/s}$.',
          },
        ],
        trick: {
          tag: 'Mẹo Dao động 11',
          title: 'Vòng tròn lượng giác — Đọc thời gian đi giữa 2 li độ trong 10 giây',
          standardTime: '4 phút',
          proTime: '10 giây',
          standardMd: 'Giải phương trình lượng giác $\\cos(\\omega t + \\varphi) = 1/2$ dài dòng.',
          proMd: 'Thuộc 3 mốc vàng từ VTCB $O$: đi đến $\\frac{A}{2}$ hết $\\frac{T}{12}$; đến $\\frac{A\\sqrt{2}}{2}$ hết $\\frac{T}{8}$; đến $\\frac{A\\sqrt{3}}{2}$ hết $\\frac{T}{6}$!',
          traps: ['Nhầm đơn vị $A$ là $\\text{cm}$ khi tính cơ năng $W = \\frac{1}{2}m\\omega^2 A^2$ (bắt buộc đổi $A$ sang $\\text{m}$!).'],
        },
        quickChecks: [
          {
            id: 'g11-ly-q1',
            questionMd: 'Quãng đường vật dao động điều hòa biên độ $A = 4\\text{ cm}$ đi được trong 1 chu kỳ là:',
            options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$', '$32\\text{ cm}$'],
            correctIdx: 2,
            explainMd: 'Trong 1 chu kỳ $T$, vật luôn đi được $4A = 4 \\cdot 4 = 16\\text{ cm}$.',
          },
        ],
      },
    ],
  },
  // ==================== HÓA HỌC 11 ====================
  {
    id: 'g11-hoa-c1',
    grade: 11,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Cân bằng Hóa học · pH & Hợp chất Hữu cơ nền tảng (IUPAC)',
    titleCtst: 'Cân bằng pH · Hydrocarbon · Alcohol – Aldehyde – Carboxylic acid',
    ctstRef: 'Chương 1, 4–6 · CTST Hóa học 11',
    lessons: [
      {
        id: 'g11-hoa-1-1',
        lessonNumber: 1,
        titleKntt: 'Tính pH dung dịch mạnh & Chuyển dịch Cân bằng (Le Chatelier)',
        titleCtst: 'Thuyết Brønsted–Lowry, Tính pH & Cân bằng hóa học',
        estimatedMinutes: 3,
        summaryBullets: [
          'Công thức tính pH: $\\text{pH} = -\\log[\\ce{H+}]$; trong nước ở $25^\\circ\\text{C}$ luôn có $\\text{pH} + \\text{pOH} = 14$.',
          'Nguyên lí chuyển dịch cân bằng **Le Chatelier**: tăng yếu tố nào, cân bằng chuyển dịch theo chiều **chống lại** (giảm) yếu tố đó.',
          'Chất xúc tác **KHÔNG** làm chuyển dịch cân bằng (chỉ làm đạt cân bằng nhanh hơn).',
        ],
        formulas: [
          { label: 'Tính pH', latex: '$\\text{pH} = -\\log[\\ce{H+}];\\quad \\text{pH} + \\text{pOH} = 14$', note: '[H⁺] = 10⁻² M ⇒ pH = 2' },
        ],
        iupacTerms: [
          { formula: 'CH₃CHO', iupacName: 'Ethanal', phonetic: '/ˈeθənæl/', viName: 'Anđehit axetic (Aldehyde)' },
          { formula: 'HCOOH', iupacName: 'Methanoic acid', phonetic: '/ˌmeθəˈnəʊɪk ˈæsɪd/', viName: 'Axit fomic (Carboxylic acid)' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-d1',
            typeName: 'Dạng 1: Tính pH của dung dịch Acid mạnh / Base mạnh',
            methodSteps: ['Tính $[\\ce{H+}]$ (với acid) hoặc $[\\ce{OH-}]$ (với base — nhớ nhân 2 nếu là $\\ce{Ba(OH)2}, \\ce{Ca(OH)2}$!).', 'Tính $\\text{pH} = -\\log[\\ce{H+}]$ hoặc $\\text{pH} = 14 + \\log[\\ce{OH-}]$.'],
            examplePromptMd: 'Tính pH của dung dịch $\\ce{NaOH}$ nồng độ $0{,}001\\text{ M}$.',
            exampleSolutionMd: '$[\\ce{OH-}] = 10^{-3}\\text{ M} \\Rightarrow \\text{pOH} = 3 \\Rightarrow \\text{pH} = 14 - 3 = 11$.',
          },
        ],
        trick: {
          tag: 'Mẹo Hóa 11',
          title: 'Khẩu quyết Le Chatelier: "Tăng nhiệt → Thu nhiệt; Tăng áp → Ít mol khí"',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Đọc lại định nghĩa cân bằng mà vẫn nhầm chiều thuận/nghịch khi tăng nhiệt độ.',
          proMd: 'Cứ **Tăng nhiệt độ** là đi theo chiều **Thu nhiệt ($\\Delta H > 0$)**; **Tăng áp suất** là đi về phía có **ít tổng số mol khí hơn**!',
          traps: ['Nhầm chất xúc tác làm tăng hiệu suất phản ứng thuận nghịch (sai! Xúc tác không đổi hiệu suất cân bằng).'],
        },
        quickChecks: [
          {
            id: 'g11-hoa-q1',
            questionMd: 'Dung dịch $\\ce{HCl}$ $0{,}01\\text{ M}$ có giá trị pH bằng:',
            options: ['$1$', '$2$', '$12$', '$0{,}01$'],
            correctIdx: 1,
            explainMd: '$[\\ce{H+}] = 10^{-2}\\text{ M} \\Rightarrow \\text{pH} = 2$.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 11 & SINH HỌC 11 ====================
  {
    id: 'g11-van-c1',
    grade: 11,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu Truyện thơ · Tùy bút & Nghị luận Xã hội tư duy phản biện',
    titleCtst: 'Thông điệp từ thiên nhiên · Viết bài Nghị luận so sánh',
    ctstRef: 'Bài 1–6 · CTST Ngữ văn 11',
    lessons: [
      {
        id: 'g11-van-1-1',
        lessonNumber: 1,
        titleKntt: 'Kỹ thuật viết đoạn phản đề (Counter-argument) nâng band 8.5+',
        titleCtst: 'Lập luận đa chiều trong bài văn Nghị luận xã hội lớp 11',
        estimatedMinutes: 3,
        summaryBullets: [
          'Bài văn THPT muốn vượt mốc 8,0đ bắt buộc có **góc nhìn đa chiều / phản đề** thay vì chỉ khen một chiều.',
          'Công thức phản đề gọn trong 3 câu: *Tuy nhiên, không ít người lại cho rằng...* → *Quan điểm này chỉ đúng một phần vì...* → *Do đó, điều cốt lõi là sự cân bằng...*',
        ],
        formulas: [
          { label: 'Cấu trúc Phản đề 3 câu', latex: '$\\text{Góc nhìn ngược} \\rightarrow \\text{Bác bỏ hợp lí} \\rightarrow \\text{Chốt cân bằng}$', note: 'Ghi điểm tuyệt đối tiêu chí Lập luận Rubric' },
        ],
        problemTypes: [
          {
            id: 'g11-v1-d1',
            typeName: 'Dạng 1: Viết đoạn phản đề cho vấn đề AI & Học tập',
            methodSteps: ['Nêu quan điểm đối lập hợp lí (VD: AI giúp tiết kiệm thời gian).', 'Chỉ ra ranh giới giữa "dùng AI làm công cụ" và "lệ thuộc AI mất tư duy".'],
            examplePromptMd: 'Viết 3 câu phản đề cho luận điểm: *"Học sinh không nên phụ thuộc hoàn toàn vào AI khi làm bài."*',
            exampleSolutionMd:
              'Không thể phủ nhận AI giúp tra cứu nhanh và gợi mở nhiều hướng tiếp cận mới mẻ. Tuy nhiên, nếu dùng AI để làm thay thay vì hỏi đáp để hiểu bản chất, não bộ sẽ mất dần năng lực phân tích độc lập. Bởi vậy, người học bản lĩnh là người làm chủ công cụ chứ không để công cụ nghĩ hộ mình.',
          },
        ],
        trick: {
          tag: 'Mẹo Văn 11 → 12',
          title: 'Dùng cặp từ "Không thể phủ nhận... Tuy nhiên..." ăn ngay điểm phản biện',
          standardTime: 'Một chiều 7đ',
          proTime: 'Sắc bén 9đ',
          standardMd: 'Chỉ trích gay gắt một chiều khiến bài văn thiếu thuyết phục.',
          proMd: 'Thừa nhận 1 phần hợp lí của phía đối lập rồi mới lật ngược bằng *"Tuy nhiên..."* — giám khảo chấm Rubric đánh giá cực cao tư duy trưởng thành này!',
          traps: ['Phản đề quá dài làm lu mờ luận điểm chính của bài.'],
        },
        quickChecks: [
          {
            id: 'g11-v1-q1',
            questionMd: 'Mục đích chính của đoạn phản đề trong bài Nghị luận xã hội là gì?',
            options: ['Làm bài dài thêm cho đủ chữ', 'Tạo góc nhìn đa chiều, tăng sức thuyết phục cho lập luận', 'Phủ định lại toàn bộ mở bài', 'Kể chuyện cho sinh động'],
            correctIdx: 1,
            explainMd: 'Phản đề giúp bài viết khách quan, chặt chẽ và đạt điểm tối đa phần lập luận trong Rubric.',
          },
        ],
      },
    ],
  },
  {
    id: 'g11-sinh-c1',
    grade: 11,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Quang hợp (C3, C4, CAM) & Tuần hoàn – Hô hấp ở Động vật',
    titleCtst: 'Trao đổi chất & Chuyển hóa năng lượng ở Sinh vật',
    ctstRef: 'Chương 1 · CTST Sinh học 11',
    lessons: [
      {
        id: 'g11-sinh-1-1',
        lessonNumber: 1,
        titleKntt: 'So sánh thực vật C3 – C4 – CAM (Hay ra V-ACT & TN THPT)',
        titleCtst: 'Quang hợp ở các nhóm thực vật C3, C4 và CAM',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Thực vật C3** (lúa, đậu): sống vùng ôn hòa, có hô hấp sáng → năng suất trung bình.',
          '**Thực vật C4** (ngô, mía, cao lương): sống vùng nhiệt đới nắng nóng, cố định $\\ce{CO2}$ 2 lần tách biệt về **không gian** → năng suất **cao nhất**.',
          '**Thực vật CAM** (xương rồng, dứa, thanh long): sống vùng khô hạn, mở khí khổng ban **đêm** để chống mất nước (tách biệt về **thời gian**).',
        ],
        formulas: [
          { label: 'Phương trình Quang hợp', latex: '$\\ce{6CO2 + 12H2O ->[\\text{ánh sáng, diệp lục}] C6H12O6 + 6O2 + 6H2O}$', note: 'O₂ giải phóng có nguồn gốc từ H₂O!' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-d1',
            typeName: 'Dạng 1: Phân biệt đặc điểm sinh lí C3 – C4 – CAM trong câu Đúng/Sai',
            methodSteps: ['Nhớ cây đại diện: Lúa (C3) – Ngô/Mía (C4) – Xương rồng/Dứa (CAM).', 'So sánh: C4 tách biệt **không gian** (tế bào mô giậu & bao bó mạch); CAM tách biệt **thời gian** (đêm & ngày).'],
            examplePromptMd: 'Vì sao cây xương rồng (CAM) lại mở khí khổng vào ban đêm thay vì ban ngày?',
            exampleSolutionMd: 'Để hạn chế tối đa sự thoát hơi nước dưới cái nắng gay gắt sa mạc; ban đêm cây mở khí khổng hút $\\ce{CO2}$ tích trữ dưới dạng malic acid, ban ngày đóng khí khổng để quang hợp.',
          },
        ],
        trick: {
          tag: 'Mẹo Sinh 11',
          title: 'Nhớ 4 chữ: "C4 Không gian – CAM Thời gian"',
          standardTime: '3 phút',
          proTime: '3 giây',
          standardMd: 'Lẫn lộn đặc điểm cố định $\\ce{CO2}$ giữa C4 và CAM.',
          proMd: '**C4 = 2 nơi khác nhau** (Không gian); **CAM = Đêm hút – Ngày làm** (Thời gian)!',
          traps: ['Nhầm $\\ce{O2}$ giải phóng trong quang hợp đến từ $\\ce{CO2}$ (sai! 100% đến từ quang phân li nước $\\ce{H2O}$!).'],
        },
        quickChecks: [
          {
            id: 'g11-sinh-q1',
            questionMd: 'Oxygen ($\\ce{O2}$) giải phóng trong quá trình quang hợp có nguồn gốc từ phân tử nào?',
            options: ['$\\ce{CO2}$', '$\\ce{H2O}$', '$\\ce{C6H12O6}$', 'ATP'],
            correctIdx: 1,
            explainMd: '$\\ce{O2}$ sinh ra hoàn toàn từ quá trình quang phân li nước ($\\ce{H2O}$) ở pha sáng.',
          },
        ],
      },
    ],
  },
]
