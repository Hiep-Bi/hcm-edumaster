import type { CurriculumChapter } from '@/types/curriculum'

export const G11_HOA_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g11-hoa-c1',
    grade: 11,
    semester: 1,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Cân bằng hóa học',
    titleCtst: 'Cân bằng hóa học · Thuyết Brønsted–Lowry & pH',
    ctstRef: 'Chương 1 · CTST Hóa học 11',
    lessons: [
      {
        id: 'g11-hoa-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Hằng số cân bằng $K_C$ & Nguyên lí chuyển dịch Le Chatelier',
        titleCtst: 'Khái niệm cân bằng hóa học · Hằng số $K_C$ & Chuyển dịch cân bằng',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Trạng thái cân bằng động:** Tại cân bằng, tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch ($v_t = v_n \\neq 0$), nồng độ các chất không đổi.',
          '**Hằng số cân bằng $K_C$:** Với $a\\text{A} + b\\text{B} \\rightleftharpoons c\\text{C} + d\\text{D}$: $K_C = \\frac{[C]^c[D]^d}{[A]^a[B]^b}$ (KHÔNG đưa chất rắn vào biểu thức $K_C$; $K_C$ chỉ phụ thuộc vào **nhiệt độ** và bản chất phản ứng).',
          '**Nguyên lí Le Chatelier:** Khi chịu tác động (nồng độ, áp suất, nhiệt độ), cân bằng chuyển dịch theo chiều **chống lại** tác động đó (chất xúc tác KHÔNG làm chuyển dịch cân bằng!).',
        ],
        formulas: [
          { label: 'Hằng số cân bằng K_C', latex: '$K_C = \\frac{[C]^c\\cdot[D]^d}{[A]^a\\cdot[B]^b}$', note: 'Bỏ qua chất rắn (s); K_C chỉ phụ thuộc nhiệt độ' },
          { label: 'Bảng 3 dòng (Ban đầu – Phản ứng – Cân bằng)', latex: '$[\\text{CB}]_{\\text{chất đầu}} = C_0 - x;\\quad [\\text{CB}]_{\\text{sản phẩm}} = C_0 + y$', note: 'Chú ý hệ số tỉ lượng phản ứng' },
        ],
        iupacTerms: [
          { formula: 'NH3', iupacName: 'Ammonia', phonetic: '/əˈməʊniə/', viName: 'Amoniac' },
          { formula: 'H2', iupacName: 'Hydrogen', phonetic: '/ˈhaɪdrədʒən/', viName: 'Hiđro' },
          { formula: 'I2', iupacName: 'Iodine', phonetic: '/ˈaɪədiːn/', viName: 'Iot' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c1-l1-d1',
            typeName: 'Dạng 1: Tính hằng số cân bằng $K_C$ và nồng độ tại cân bằng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Lập bảng 3 dòng: Ban đầu – Phản ứng – Cân bằng theo nồng độ mol (M).',
              'Thay các nồng độ ở dòng **Cân bằng** vào biểu thức $K_C$ (loại bỏ chất rắn).',
            ],
            examplePromptMd: 'Xét cân bằng $\\ce{H2(g) + I2(g) <=> 2HI(g)}$. Tại trạng thái cân bằng, nồng độ $[\\ce{H2}] = 0{,}2\\text{ M}$, $[\\ce{I2}] = 0{,}2\\text{ M}$ và $[\\ce{HI}] = 1{,}6\\text{ M}$. Tính $K_C$.',
            exampleSolutionMd:
              '$K_C = \\frac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]} = \\frac{1{,}6^2}{0{,}2\\cdot 0{,}2} = \\frac{2{,}56}{0{,}04} = \\mathbf{64}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho cân bằng $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$. Tại cân bằng: $[\\ce{N2}] = 0{,}5\\text{ M}$, $[\\ce{H2}] = 1\\text{ M}$, $[\\ce{NH3}] = 2\\text{ M}$. Tính $K_C$.',
                hintMd: '$K_C = \\frac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$.',
                expectedAnswer: '8',
                solutionMd: '$K_C = \\frac{2^2}{0{,}5\\cdot 1^3} = \\frac{4}{0{,}5} = \\mathbf{8}$.',
              },
              {
                id: 'g11-hoa-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Xét phản ứng $\\ce{A(g) + B(g) <=> 2C(g)}$. Nồng độ ban đầu $[A]_0 = 2\\text{ M}$, $[B]_0 = 2\\text{ M}$, $[C]_0 = 0$. Khi đạt cân bằng, $[C] = 2\\text{ M}$. Tính $K_C$.',
                hintMd: 'Để tạo $2\\text{ M}$ chất C thì A và B mỗi chất đã phản ứng $1\\text{ M}$ nên còn $1\\text{ M}$.',
                expectedAnswer: '4',
                solutionMd: 'Lúc cân bằng: $[A] = 1\\text{ M}, [B] = 1\\text{ M}, [C] = 2\\text{ M} \\Rightarrow K_C = \\frac{2^2}{1\\cdot 1} = \\mathbf{4}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c1-l1-d2',
            typeName: 'Dạng 2: Dự đoán chiều chuyển dịch cân bằng (Nguyên lí Le Chatelier)',
            level: 'VAN_DUNG',
            methodSteps: [
              '**Nhiệt độ:** Tăng $T \\to$ chiều **thu nhiệt** ($\\Delta_r H > 0$); Giảm $T \\to$ chiều **tỏa nhiệt** ($\\Delta_r H < 0$).',
              '**Áp suất:** Tăng $P \\to$ chiều **giảm số mol khí** (nếu $\\Delta n_{\\text{khí}} = 0$ thì $P$ không ảnh hưởng!).',
            ],
            examplePromptMd: 'Xét cân bằng tổng hợp Ammonia: $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ ($\\Delta_r H^\\circ_{298} = -91{,}8\\text{ kJ}$). Tăng áp suất và giảm nhiệt độ làm cân bằng chuyển dịch theo chiều nào?',
            exampleSolutionMd:
              '• Tổng mol khí: $4 \\to 2$ nên tăng áp suất $\\Rightarrow$ chiều **thuận**.\n• Phản ứng thuận tỏa nhiệt ($\\Delta_r H < 0$) nên giảm nhiệt độ $\\Rightarrow$ chiều **thuận**.',
            practiceItems: [
              {
                id: 'g11-hoa-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong cân bằng $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, khi **tăng áp suất** hệ thì cân bằng chuyển dịch theo chiều nào? (Nhập `thuận` hoặc `nghịch`)',
                hintMd: 'Tăng áp suất làm cân bằng chuyển dịch theo chiều giảm số mol khí ($4 \\to 2$).',
                expectedAnswer: 'thuận',
                solutionMd: 'Chiều thuận giảm số mol khí từ $4$ xuống $2$ nên chuyển dịch theo chiều **thuận**.',
              },
              {
                id: 'g11-hoa-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Xét cân bằng nung vôi: $\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ ($\\Delta_r H^\\circ_{298} > 0$). Khi **tăng nhiệt độ**, cân bằng chuyển dịch theo chiều nào? (Nhập `thuận` hoặc `nghịch`)',
                hintMd: 'Tăng nhiệt độ ưu tiên chiều thu nhiệt ($\\Delta_r H > 0$).',
                expectedAnswer: 'thuận',
                solutionMd: 'Phản ứng thuận thu nhiệt nên khi tăng nhiệt độ cân bằng chuyển dịch theo chiều **thuận**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Thần chú "Tăng Thu – Giảm Tỏa"',
          title: 'Xử lí mọi câu hỏi Le Chatelier trong 5 giây không bao giờ sai',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Suy luận vòng vo chiều nào tiêu thụ nhiệt hay sinh nhiệt.',
          proMd: 'Thuộc 3 quy tắc vàng: (1) **Tăng $T \\to$ Thu nhiệt** ($\\Delta H > 0$); (2) **Tăng $P \\to$ Ít mol khí hơn**; (3) **Xúc tác $\\to$ KHÔNG chuyển dịch** (chỉ giúp nhanh đạt cân bằng)!',
          traps: [
            'Đưa nồng độ chất rắn (như $\\ce{CaCO3(s), C(s)}$) vào biểu thức hằng số cân bằng $K_C$.',
            'Cho rằng chất xúc tác làm tăng hiệu suất cân bằng (SAI: xúc tác tăng tốc độ thuận và nghịch như nhau).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c1-l1-q1',
            questionMd: 'Yếu tố nào sau đây **KHÔNG** làm chuyển dịch cân bằng hóa học?',
            options: ['Nhiệt độ', 'Nồng độ', 'Áp suất (khi $\\Delta n_{\\text{khí}} \\neq 0$)', 'Chất xúc tác'],
            correctIdx: 3,
            explainMd: 'Chất xúc tác chỉ làm tăng tốc độ phản ứng thuận và nghịch như nhau, không làm chuyển dịch cân bằng.',
          },
        ],
      },
      {
        id: 'g11-hoa-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Thuyết Brønsted–Lowry · pH dung dịch & Chuẩn độ Acid–Base',
        titleCtst: 'Cân bằng trong dung dịch nước · pH & Chuẩn độ Acid–Base',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Thuyết Brønsted–Lowry:** Acid là chất **cho proton ($\\ce{H+}$)**; Base là chất **nhận proton ($\\ce{H+}$)** (giải thích được tính base của $\\ce{NH3, CO3^{2-}}$ và tính acid của $\\ce{NH4+, Al^{3+}}$).',
          '**Thang pH ở $25^\\circ\\text{C}$:** $[\\ce{H+}][\\ce{OH-}] = 10^{-14}$; $\\text{pH} = -\\log[\\ce{H+}]$; $\\text{pH} + \\text{pOH} = 14$ ($\\text{pH} < 7$: acid; $= 7$: trung tính; $> 7$: base).',
          '**Chuẩn độ Acid–Base:** Tại điểm tương đương $n_{\\ce{H+}} = n_{\\ce{OH-}} \\Leftrightarrow C_A V_A = C_B V_B$ (với acid, base đơn chức mạnh).',
        ],
        formulas: [
          { label: 'Tính pH & pOH', latex: '$\\text{pH} = -\\log[\\ce{H+}];\\quad \\text{pH} = 14 + \\log[\\ce{OH-}]$', note: '[H⁺] = 10⁻ᵃ ⇒ pH = a' },
          { label: 'Chuẩn độ đơn chức', latex: '$C_{\\ce{HCl}}\\cdot V_{\\ce{HCl}} = C_{\\ce{NaOH}}\\cdot V_{\\ce{NaOH}}$', note: 'Chất chỉ thị Phenolphthalein đổi từ không màu sang hồng nhạt' },
        ],
        iupacTerms: [
          { formula: 'HCl', iupacName: 'Hydrochloric acid', phonetic: '/ˌhaɪdrəˈklɒrɪk ˈæsɪd/', viName: 'Axit clohiđric' },
          { formula: 'NaOH', iupacName: 'Sodium hydroxide', phonetic: '/ˈsəʊdiəm haɪˈdrɒksaɪd/', viName: 'Natri hiđroxit' },
          { formula: 'Ba(OH)2', iupacName: 'Barium hydroxide', phonetic: '/ˈbeəriəm haɪˈdrɒksaɪd/', viName: 'Bari hiđroxit' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c1-l2-d1',
            typeName: 'Dạng 1: Tính pH của dung dịch acid mạnh và base mạnh',
            level: 'THONG_HIEU',
            methodSteps: [
              'Viết phương trình điện li hoàn toàn để tính $[\\ce{H+}]$ (chú ý $\\ce{H2SO4}$ cho $2\\ce{H+}$) hoặc $[\\ce{OH-}]$ (chú ý $\\ce{Ba(OH)2}$ cho $2\\ce{OH-}$).',
              'Tính $\\text{pH} = -\\log[\\ce{H+}]$ hoặc $\\text{pH} = 14 - (-\\log[\\ce{OH-}])$.',
            ],
            examplePromptMd: 'Tính pH của dung dịch $\\ce{HCl}\\; 0{,}01\\text{ M}$ và dung dịch $\\ce{NaOH}\\; 0{,}001\\text{ M}$.',
            exampleSolutionMd:
              '• $\\ce{HCl}$: $[\\ce{H+}] = 10^{-2}\\text{ M} \\Rightarrow \\text{pH} = \\mathbf{2}$.\n• $\\ce{NaOH}$: $[\\ce{OH-}] = 10^{-3}\\text{ M} \\Rightarrow \\text{pOH} = 3 \\Rightarrow \\text{pH} = 14 - 3 = \\mathbf{11}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính pH của dung dịch Nitric acid ($\\ce{HNO3}$) nồng độ $0{,}001\\text{ M}$.',
                hintMd: '$[\\ce{H+}] = 10^{-3}\\text{ M}$.',
                expectedAnswer: '3',
                solutionMd: '$\\text{pH} = -\\log(10^{-3}) = \\mathbf{3}$.',
              },
              {
                id: 'g11-hoa-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính pH của dung dịch Barium hydroxide ($\\ce{Ba(OH)2}$) nồng độ $0{,}005\\text{ M}$.',
                hintMd: '$[\\ce{OH-}] = 2\\cdot 0{,}005 = 0{,}01 = 10^{-2}\\text{ M}$.',
                expectedAnswer: '12',
                solutionMd: '$\\text{pOH} = 2 \\Rightarrow \\text{pH} = 14 - 2 = \\mathbf{12}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c1-l2-d2',
            typeName: 'Dạng 2: Chuẩn độ Acid–Base & pH dung dịch trộn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $n_{\\ce{H+}}$ và $n_{\\ce{OH-}}$; phản ứng trung hòa: $\\ce{H+ + OH- -> H2O}$.',
              'Tính nồng độ ion dư trên **tổng thể tích $V_1 + V_2$**, sau đó suy ra pH.',
            ],
            examplePromptMd: 'Trộn $100\\text{ mL}$ dung dịch $\\ce{HCl}\\; 0{,}3\\text{ M}$ với $100\\text{ mL}$ dung dịch $\\ce{NaOH}\\; 0{,}1\\text{ M}$. Tính pH dung dịch sau phản ứng.',
            exampleSolutionMd:
              '$n_{\\ce{H+}} = 0{,}03\\text{ mol}$, $n_{\\ce{OH-}} = 0{,}01\\text{ mol} \\Rightarrow n_{\\ce{H+}\\text{ dư}} = 0{,}02\\text{ mol}$.\n$V_{\\text{tổng}} = 0{,}2\\text{ L} \\Rightarrow [\\ce{H+}] = \\frac{0{,}02}{0{,}2} = 0{,}1\\text{ M} \\Rightarrow \\text{pH} = \\mathbf{1}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chuẩn độ $20\\text{ mL}$ dung dịch $\\ce{HCl}$ chưa biết nồng độ cần vừa đủ $25\\text{ mL}$ dung dịch $\\ce{NaOH}\\; 0{,}1\\text{ M}$. Tính nồng độ mol của dung dịch $\\ce{HCl}$ (M).',
                hintMd: '$C_{\\ce{HCl}} = \\frac{25\\cdot 0{,}1}{20}$.',
                expectedAnswer: '0,125',
                solutionMd: '$C_{\\ce{HCl}} = \\frac{2{,}5}{20} = \\mathbf{0{,}125}\\text{ M}$.',
              },
              {
                id: 'g11-hoa-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trộn $200\\text{ mL}$ $\\ce{NaOH}\\; 0{,}15\\text{ M}$ với $300\\text{ mL}$ $\\ce{HCl}\\; 0{,}1\\text{ M}$. Tính pH dung dịch thu được.',
                hintMd: 'So sánh $n_{\\ce{OH-}} = 0{,}03$ và $n_{\\ce{H+}} = 0{,}03$.',
                expectedAnswer: '7',
                solutionMd: '$n_{\\ce{H+}} = n_{\\ce{OH-}} = 0{,}03\\text{ mol} \\Rightarrow$ trung hòa vừa đủ, $\\text{pH} = \\mathbf{7}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c1-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Pha loãng dung dịch & Trộn acid đa chức với base',
            level: 'NANG_CAO',
            methodSteps: [
              'Pha loãng dung dịch acid mạnh để pH tăng $k$ đơn vị (hoặc base mạnh để pH giảm $k$ đơn vị): thể tích tổng phải tăng **$10^k$ lần**.',
              'Với $\\ce{H2SO4}$, luôn nhân $2$ khi tính $n_{\\ce{H+}}$.',
            ],
            examplePromptMd: 'Cần thêm bao nhiêu mL nước vào $100\\text{ mL}$ dung dịch $\\ce{HCl}$ có $\\text{pH} = 2$ để được dung dịch có $\\text{pH} = 3$?',
            exampleSolutionMd:
              'pH tăng $1$ đơn vị $\\Rightarrow V_{\\text{sau}} = 10\\cdot V_{\\text{đầu}} = 1000\\text{ mL}$.\nThể tích nước cần thêm $= 1000 - 100 = \\mathbf{900\\text{ mL}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c1-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cần thêm bao nhiêu mL nước vào $10\\text{ mL}$ dung dịch $\\ce{HCl}$ có $\\text{pH} = 1$ để thu được dung dịch có $\\text{pH} = 2$?',
                hintMd: '$V_{\\text{sau}} = 10\\cdot 10 = 100\\text{ mL} \\Rightarrow V_{\\text{nước}} = V_{\\text{sau}} - 10$.',
                expectedAnswer: '90',
                solutionMd: '$V_{\\text{nước}} = 100 - 10 = \\mathbf{90}\\text{ mL}$.',
              },
              {
                id: 'g11-hoa-c1-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Trộn $100\\text{ mL}$ dung dịch $\\ce{H2SO4}\\; 0{,}05\\text{ M}$ với $100\\text{ mL}$ dung dịch $\\ce{NaOH}\\; 0{,}3\\text{ M}$. Tính pH dung dịch thu được.',
                hintMd: '$n_{\\ce{H+}} = 0{,}1\\cdot 0{,}05\\cdot 2 = 0{,}01$; $n_{\\ce{OH-}} = 0{,}03 \\Rightarrow n_{\\ce{OH-}\\text{ dư}} = 0{,}02$ trong $0{,}2\\text{ L}$.',
                expectedAnswer: '13',
                solutionMd: '$[\\ce{OH-}]_{\\text{dư}} = \\frac{0{,}02}{0{,}2} = 0{,}1\\text{ M} \\Rightarrow \\text{pOH} = 1 \\Rightarrow \\text{pH} = \\mathbf{13}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Quy tắc pha loãng 10^k lần',
          title: 'Tăng/giảm pH đi $k$ đơn vị (bằng nước) $\\Rightarrow$ thêm $(10^k - 1)\\cdot V_0$ nước!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Tính số mol $\\ce{H+}$, lập phương trình nồng độ theo $V + x$.',
          proMd: 'Nhẩm nhanh: pH tăng $1$ đơn vị $\\Rightarrow$ thêm **$9V_0$** nước; tăng $2$ đơn vị $\\Rightarrow$ thêm **$99V_0$** nước!',
          traps: [
            'Quên nhân $2$ cho $[\\ce{OH-}]$ của $\\ce{Ba(OH)2, Ca(OH)2}$ và $[\\ce{H+}]$ của $\\ce{H2SO4}$.',
            'Lấy $-\\log[\\ce{OH-}]$ làm pH ngay mà quên lấy $14 - \\text{pOH}$!',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c1-l2-q1',
            questionMd: 'Theo thuyết Brønsted–Lowry, ion nào sau đây có tính **lưỡng tính**?',
            options: ['$\\ce{NH4+}$', '$\\ce{CO3^{2-}}$', '$\\ce{HCO3-}$', '$\\ce{Cl-}$'],
            correctIdx: 2,
            explainMd: '$\\ce{HCO3-}$ vừa có thể cho $\\ce{H+}$ (thành $\\ce{CO3^{2-}}$) vừa có thể nhận $\\ce{H+}$ (thành $\\ce{H2CO3}$).',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g11-hoa-c2',
    grade: 11,
    semester: 1,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 2,
    titleKntt: 'Nitrogen – Sulfur',
    titleCtst: 'Nitrogen và Sulfur',
    ctstRef: 'Chương 2 · CTST Hóa học 11',
    lessons: [
      {
        id: 'g11-hoa-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Nitrogen ($\\ce{N2}$), Ammonia ($\\ce{NH3}$), Muối Ammonium & Nitric acid ($\\ce{HNO3}$)',
        titleCtst: 'Đơn chất Nitrogen · Ammonia – Muối Ammonium · Nitric acid',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Nitrogen ($\\ce{N2}$):** Có liên kết ba $\\ce{N#N}$ cực bền ($E_b = 945\\text{ kJ/mol}$) nên rất trơ ở nhiệt độ thường; vừa có tính oxi hóa vừa có tính khử.',
          '**Ammonia ($\\ce{NH3}$) & Muối Ammonium ($\\ce{NH4+}$):** $\\ce{NH3}$ là base yếu (làm quỳ ẩm hóa xanh) và có tính khử; nhận biết $\\ce{NH4+}$ bằng dung dịch kiềm đun nóng có khí mùi khai ($\\ce{NH3}$).',
          '**Nitric acid ($\\ce{HNO3}$):** Acid mạnh và chất oxi hóa cực mạnh (tác dụng hầu hết kim loại trừ Au, Pt; thụ động hóa Al, Fe, Cr trong $\\ce{HNO3}$ đặc nguội); gây hiện tượng phú dưỡng khi dư nitrate/phosphate.',
        ],
        formulas: [
          { label: 'Quy trình Haber–Bosch', latex: '$\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}\\quad (\\Delta_r H^\\circ_{298} = -91{,}8\\text{ kJ})$', note: '400–450°C, 200 bar, xúc tác Fe' },
          { label: 'Bảo toàn electron với HNO₃', latex: '$n\\cdot n_{\\text{KL}} = 1\\cdot n_{\\ce{NO2}} + 3\\cdot n_{\\ce{NO}} + 8\\cdot n_{\\ce{N2O}} + 10\\cdot n_{\\ce{N2}}$', note: '1 mol khí ở đkc = 24,79 L' },
        ],
        iupacTerms: [
          { formula: 'N2', iupacName: 'Nitrogen', phonetic: '/ˈnaɪtrədʒən/', viName: 'Nitơ' },
          { formula: 'NH4Cl', iupacName: 'Ammonium chloride', phonetic: '/əˈməʊniəm ˈklɔːraɪd/', viName: 'Amoni clorua' },
          { formula: 'HNO3', iupacName: 'Nitric acid', phonetic: '/ˈnaɪtrɪk ˈæsɪd/', viName: 'Axit nitric' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c2-l1-d1',
            typeName: 'Dạng 1: Hiệu suất tổng hợp Ammonia & Muối Ammonium tác dụng kiềm',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh tỉ lệ $\\frac{n_{\\ce{N2}}}{1}$ và $\\frac{n_{\\ce{H2}}}{3}$ để tính hiệu suất theo chất hết trước.',
              'Với muối ammonium: $\\ce{NH4+ + OH- ->[t^\\circ] NH3 ^ + H2O}$, tính thể tích khí ở đkc: $V = n\\cdot 24{,}79\\text{ L}$.',
            ],
            examplePromptMd: 'Thực hiện tổng hợp $\\ce{NH3}$ từ $2\\text{ mol }\\ce{N2}$ và $6\\text{ mol }\\ce{H2}$ với hiệu suất $25\\%$. Tính thể tích khí $\\ce{NH3}$ thu được ở đkc ($24{,}79\\text{ L/mol}$).',
            exampleSolutionMd:
              'Tỉ lệ vừa đủ $2/1 = 6/3$. Theo lí thuyết tạo $4\\text{ mol }\\ce{NH3}$.\nThực tế: $n_{\\ce{NH3}} = 4\\cdot 25\\% = 1\\text{ mol} \\Rightarrow V = \\mathbf{24{,}79\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $4\\text{ mol }\\ce{N2}$ phản ứng với $12\\text{ mol }\\ce{H2}$ theo quy trình Haber với hiệu suất $H = 25\\%$. Tính số mol khí $\\ce{NH3}$ thu được.',
                hintMd: '$n_{\\ce{NH3}\\text{ LT}} = 2\\cdot n_{\\ce{N2}} = 8\\text{ mol}$; nhân thêm $25\\%$.',
                expectedAnswer: '2',
                solutionMd: '$n_{\\ce{NH3}} = 8\\cdot 0{,}25 = \\mathbf{2}\\text{ mol}$.',
              },
              {
                id: 'g11-hoa-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Đun nóng $10{,}7\\text{ g}$ Ammonium chloride ($\\ce{NH4Cl}, M = 53{,}5$) với dung dịch $\\ce{NaOH}$ dư. Tính thể tích khí $\\ce{NH3}$ thu được ở đkc ($24{,}79\\text{ L/mol}$, đơn vị L).',
                hintMd: '$n_{\\ce{NH3}} = n_{\\ce{NH4Cl}} = 10{,}7 / 53{,}5 = 0{,}2\\text{ mol}$.',
                expectedAnswer: '4,958',
                solutionMd: '$V_{\\ce{NH3}} = 0{,}2\\cdot 24{,}79 = \\mathbf{4{,}958}\\text{ L}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c2-l1-d2',
            typeName: 'Dạng 2: Kim loại tác dụng với Nitric acid ($\\ce{HNO3}$) bằng Bảo toàn electron',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính số mol electron kim loại nhường: $n_e\\text{ nhường} = \\text{hóa trị max}\\cdot n_{\\text{KL}}$ (Fe lên $\\ce{Fe^{3+}}$ khi $\\ce{HNO3}$ dư).',
              'Cho bằng số mol electron $\\ce{N^{+5}}$ nhận ($1n_{\\ce{NO2}}$ hoặc $3n_{\\ce{NO}}$) để tìm nhanh số mol khí.',
            ],
            examplePromptMd: 'Hòa tan $6{,}4\\text{ g}$ Copper ($\\ce{Cu}, M = 64$) trong $\\ce{HNO3}$ đặc dư thu khí $\\ce{NO2}$ duy nhất. Tính thể tích $\\ce{NO2}$ ở đkc.',
            exampleSolutionMd:
              '$n_{\\ce{Cu}} = 0{,}1\\text{ mol}$. Bảo toàn electron: $2\\cdot n_{\\ce{Cu}} = 1\\cdot n_{\\ce{NO2}} \\Rightarrow n_{\\ce{NO2}} = 0{,}2\\text{ mol}$.\n$V = 0{,}2\\cdot 24{,}79 = \\mathbf{4{,}958\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hòa tan hoàn toàn $9{,}6\\text{ g}$ Copper ($\\ce{Cu}, M = 64$) trong dung dịch $\\ce{HNO3}$ loãng dư thu sản phẩm khử duy nhất là khí $\\ce{NO}$. Tính số mol khí $\\ce{NO}$ sinh ra.',
                hintMd: 'Bảo toàn e: $2\\cdot n_{\\ce{Cu}} = 3\\cdot n_{\\ce{NO}}$.',
                expectedAnswer: '0,1',
                solutionMd: '$n_{\\ce{Cu}} = 0{,}15\\text{ mol} \\Rightarrow n_{\\ce{NO}} = \\frac{2\\cdot 0{,}15}{3} = \\mathbf{0{,}1}\\text{ mol}$.',
              },
              {
                id: 'g11-hoa-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hòa tan hoàn toàn $5{,}4\\text{ g}$ Aluminium ($\\ce{Al}, M = 27$) trong dung dịch $\\ce{HNO3}$ loãng dư thu sản phẩm khử duy nhất là khí $\\ce{NO}$. Tính số mol khí $\\ce{NO}$ sinh ra.',
                hintMd: 'Bảo toàn e: $3\\cdot n_{\\ce{Al}} = 3\\cdot n_{\\ce{NO}}$.',
                expectedAnswer: '0,2',
                solutionMd: '$n_{\\ce{Al}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{NO}} = n_{\\ce{Al}} = \\mathbf{0{,}2}\\text{ mol}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Công thức $n_{\\ce{HNO3}}$ phản ứng & đkc 24,79',
          title: 'Không cần cân bằng phương trình $\\ce{HNO3}$ dài dòng!',
          standardTime: '3 phút',
          proTime: '20 giây',
          standardMd: 'Cân bằng thăng bằng electron cho từng phương trình kim loại + $\\ce{HNO3}$.',
          proMd: 'Dùng thẳng Bảo toàn e ($n\\cdot n_{\\text{KL}} = 1n_{\\ce{NO2}} + 3n_{\\ce{NO}}$) và số mol acid: $n_{\\ce{HNO3}} = 2n_{\\ce{NO2}} + 4n_{\\ce{NO}}$!',
          traps: [
            'Nhân với $22{,}4$ cũ thay vì chuẩn GDPT 2018 ở đkc là **$24{,}79\\text{ L/mol}$**!',
            'Quên rằng Al, Fe, Cr bị **thụ động** trong $\\ce{HNO3}$ đặc nguội.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c2-l1-q1',
            questionMd: 'Kim loại nào sau đây bị **thụ động hóa** trong dung dịch $\\ce{HNO3}$ đặc, nguội?',
            options: ['Copper ($\\ce{Cu}$)', 'Zinc ($\\ce{Zn}$)', 'Aluminium ($\\ce{Al}$)', 'Silver ($\\ce{Ag}$)'],
            correctIdx: 2,
            explainMd: 'Ba kim loại Al, Fe, Cr bị thụ động hóa trong $\\ce{HNO3}$ đặc nguội và $\\ce{H2SO4}$ đặc nguội.',
          },
        ],
      },
      {
        id: 'g11-hoa-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Sulfur ($\\ce{S}$), Sulfur dioxide ($\\ce{SO2}$) & Sulfuric acid ($\\ce{H2SO4}$)',
        titleCtst: 'Sulfur · Sulfur dioxide (mưa acid) · Sulfuric acid & Muối Sulfate',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Sulfur ($\\ce{S}$) & Sulfur dioxide ($\\ce{SO2}$):** $\\ce{SO2}$ vừa có tính khử (làm mất màu nước $\\ce{Br2, KMnO4}$), vừa có tính oxi hóa (tác dụng $\\ce{H2S}$ tạo kết tủa vàng $\\ce{S}$); là tác nhân chính gây **mưa acid**.',
          '**Sulfuric acid ($\\ce{H2SO4}$):** Loãng có tính acid mạnh (Fe $\\to \\ce{Fe^{2+}} + \\ce{H2}$); **đặc nóng** có tính oxi hóa cực mạnh (tác dụng Cu, Fe $\\to \\ce{Fe^{3+}} + \\ce{SO2}$) và tính **háo nước** (than hóa đường saccharose).',
          '**Nhận biết ion $\\ce{SO4^{2-}}$:** Dùng dung dịch muối $\\ce{Ba^{2+}}$ (như $\\ce{BaCl2}$) tạo kết tủa trắng $\\ce{BaSO4}$ không tan trong acid mạnh.',
        ],
        formulas: [
          { label: 'Bảo toàn e với H₂SO₄ đặc nóng', latex: '$n\\cdot n_{\\text{KL}} = 2\\cdot n_{\\ce{SO2}}$', note: 'Al, Fe, Cr bị thụ động trong H₂SO₄ đặc nguội!' },
          { label: 'Pha loãng H₂SO₄ đặc an toàn', latex: '$\\text{Rót từ từ acid vào nước (KHÔNG làm ngược lại!)}$', note: 'Tránh sôi bắn gây bỏng acid' },
        ],
        iupacTerms: [
          { formula: 'S', iupacName: 'Sulfur', phonetic: '/ˈsʌlfə(r)/', viName: 'Lưu huỳnh' },
          { formula: 'SO2', iupacName: 'Sulfur dioxide', phonetic: '/ˈsʌlfə daɪˈɒksaɪd/', viName: 'Lưu huỳnh đioxit' },
          { formula: 'H2SO4', iupacName: 'Sulfuric acid', phonetic: '/sʌlˈfjʊərɪk ˈæsɪd/', viName: 'Axit sunfuric' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c2-l2-d1',
            typeName: 'Dạng 1: Kim loại tác dụng với $\\ce{H2SO4}$ loãng và $\\ce{H2SO4}$ đặc nóng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân biệt kĩ: $\\ce{H2SO4}$ **loãng** không tác dụng với Cu, Ag và đưa Fe lên $\\ce{Fe^{2+}} + \\ce{H2}$.',
              '$\\ce{H2SO4}$ **đặc nóng** tác dụng được với Cu, Ag, đưa Fe lên $\\ce{Fe^{3+}}$ và sinh khí $\\ce{SO2}$ ($2\\cdot n_{\\ce{SO2}} = n_e$).',
            ],
            examplePromptMd: 'Cho $12{,}8\\text{ g}$ Copper ($\\ce{Cu}, M = 64$) tác dụng hoàn toàn với $\\ce{H2SO4}$ đặc nóng dư. Tính thể tích khí $\\ce{SO2}$ thu được ở đkc.',
            exampleSolutionMd:
              '$n_{\\ce{Cu}} = 0{,}2\\text{ mol}$. Bảo toàn e: $2n_{\\ce{Cu}} = 2n_{\\ce{SO2}} \\Rightarrow n_{\\ce{SO2}} = 0{,}2\\text{ mol}$.\n$V = 0{,}2\\cdot 24{,}79 = \\mathbf{4{,}958\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hòa tan $6{,}4\\text{ g}$ Copper ($\\ce{Cu}, M = 64$) trong $\\ce{H2SO4}$ đặc nóng dư thu khí $\\ce{SO2}$ duy nhất. Tính thể tích khí $\\ce{SO2}$ ở đkc ($24{,}79\\text{ L/mol}$, đơn vị L).',
                hintMd: '$n_{\\ce{SO2}} = n_{\\ce{Cu}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '2,479',
                solutionMd: '$V_{\\ce{SO2}} = 0{,}1\\cdot 24{,}79 = \\mathbf{2{,}479}\\text{ L}$.',
              },
              {
                id: 'g11-hoa-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $11{,}2\\text{ g}$ Iron ($\\ce{Fe}, M = 56$) tác dụng hoàn toàn với dung dịch $\\ce{H2SO4}$ loãng dư. Tính số mol khí $\\ce{H2}$ thu được.',
                hintMd: '$\\ce{Fe + H2SO4 -> FeSO4 + H2}$.',
                expectedAnswer: '0,2',
                solutionMd: '$n_{\\ce{H2}} = n_{\\ce{Fe}} = \\frac{11{,}2}{56} = \\mathbf{0{,}2}\\text{ mol}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c2-l2-d2',
            typeName: 'Dạng 2: Bảo toàn electron với $\\ce{H2SO4}$ đặc nóng & Kết tủa muối Sulfate',
            level: 'VAN_DUNG',
            methodSteps: [
              'Áp dụng $n_{\\text{hóa trị max}}\\cdot n_{\\text{KL}} = 2\\cdot n_{\\ce{SO2}}$.',
              'Kết tủa sulfate: $\\ce{Ba^{2+} + SO4^{2-} -> BaSO4 v}$ ($M_{\\ce{BaSO4}} = 233$).',
            ],
            examplePromptMd: 'Hòa tan hoàn toàn $5{,}6\\text{ g}$ Iron ($\\ce{Fe}, M = 56$) trong $\\ce{H2SO4}$ đặc nóng dư. Tính số mol khí $\\ce{SO2}$ sinh ra.',
            exampleSolutionMd:
              '$n_{\\ce{Fe}} = 0{,}1\\text{ mol}$. Fe lên $\\ce{Fe^{3+}}$ nên $3\\cdot 0{,}1 = 2\\cdot n_{\\ce{SO2}} \\Rightarrow n_{\\ce{SO2}} = \\mathbf{0{,}15\\text{ mol}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hòa tan hoàn toàn $2{,}7\\text{ g}$ Aluminium ($\\ce{Al}, M = 27$) trong $\\ce{H2SO4}$ đặc nóng dư thu khí $\\ce{SO2}$ duy nhất. Tính số mol $\\ce{SO2}$ sinh ra.',
                hintMd: '$3\\cdot n_{\\ce{Al}} = 2\\cdot n_{\\ce{SO2}}$.',
                expectedAnswer: '0,15',
                solutionMd: '$n_{\\ce{Al}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{SO2}} = \\frac{3\\cdot 0{,}1}{2} = \\mathbf{0{,}15}\\text{ mol}$.',
              },
              {
                id: 'g11-hoa-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho dung dịch chứa $0{,}1\\text{ mol}$ Sodium sulfate ($\\ce{Na2SO4}$) tác dụng với dung dịch $\\ce{BaCl2}$ dư. Tính khối lượng kết tủa trắng $\\ce{BaSO4}$ ($M = 233$) thu được (g).',
                hintMd: '$n_{\\ce{BaSO4}} = n_{\\ce{SO4^{2-}}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '23,3',
                solutionMd: '$m_{\\ce{BaSO4}} = 0{,}1\\cdot 233 = \\mathbf{23{,}3}\\text{ g}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Số mol $\\ce{H2SO4}$ đặc tham gia phản ứng',
          title: '$n_{\\ce{H2SO4}\\text{ đặc}} = 2\\cdot n_{\\ce{SO2}}$ — luôn gấp đôi số mol $\\ce{SO2}$!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Cân bằng phương trình hóa học cho từng kim loại.',
          proMd: 'Một nửa gốc $\\ce{SO4^{2-}}$ tạo khí $\\ce{SO2}$ ($2e$), một nửa tạo muối sulfate ($2e$) nên luôn có **$n_{\\ce{H2SO4}\\text{ pứ}} = 2\\cdot n_{\\ce{SO2}}$**!',
          traps: [
            'Nhầm $\\ce{Fe + H2SO4}$ đặc nóng tạo $\\ce{Fe^{2+}}$ (khi dư acid luôn lên **$\\ce{Fe^{3+}}$**!).',
            'Cho rằng nhỏ nước vào $\\ce{H2SO4}$ đặc để pha loãng là đúng (cực nguy hiểm!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c2-l2-q1',
            questionMd: 'Nhỏ vài giọt $\\ce{H2SO4}$ đặc vào đường trắng saccharose thấy đường hóa đen và sủi bọt khí. Hiện tượng hóa đen thể hiện tính chất nào của $\\ce{H2SO4}$ đặc?',
            options: ['Tính acid mạnh', 'Tính háo nước', 'Tính dễ bay hơi', 'Tính khử mạnh'],
            correctIdx: 1,
            explainMd: '$\\ce{H2SO4}$ đặc hút nước từ saccharose ($\\ce{C12H22O11 -> 12C + 11H2O}$) tạo carbon màu đen.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 3 ====================
  {
    id: 'g11-hoa-c3',
    grade: 11,
    semester: 1,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 3,
    titleKntt: 'Đại cương về Hóa học hữu cơ',
    titleCtst: 'Đại cương Hóa học hữu cơ · Phổ IR/MS & Đồng phân',
    ctstRef: 'Chương 3 · CTST Hóa học 11',
    lessons: [
      {
        id: 'g11-hoa-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Tách chiết, Phổ hồng ngoại (IR) & Lập CTPT qua phổ khối lượng (MS)',
        titleCtst: 'Phương pháp tách biệt – tinh chế · Phổ IR & Công thức phân tử (MS)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Phương pháp tách biệt & tinh chế:** Chưng cất (dựa vào khác biệt nhiệt độ sôi), Chiết (lỏng–lỏng không trộn lẫn hoặc lỏng–rắn), Kết tinh (khác biệt độ tan theo nhiệt độ), Sắc kí cột (khác biệt tốc độ di chuyển/hấp phụ).',
          '**Phổ hồng ngoại (IR):** Nhận diện nhóm chức qua số sóng đặc trưng: $\\ce{-OH}$ (alcohol: $3200\\text{–}3600\\text{ cm}^{-1}$ tù rộng), $\\ce{C=O}$ (aldehyde/ketone/acid/ester: quanh $1700\\text{ cm}^{-1}$ nhọn mạnh).',
          '**Phổ khối lượng (MS) & CTPT:** Giá trị $m/z$ lớn nhất (peak ion phân tử $[M^+]$) chính là phân tử khối $M$ của hợp chất hữu cơ.',
        ],
        formulas: [
          { label: 'Lập công thức đơn giản nhất', latex: '$x : y : z = \\frac{\\%\\text{C}}{12} : \\frac{\\%\\text{H}}{1} : \\frac{\\%\\text{O}}{16}$', note: 'Tìm phân tử khối M từ phổ MS (m/z lớn nhất)' },
          { label: 'Tính trực tiếp số nguyên tử', latex: '$x = \\frac{\\%\\text{C}\\cdot M}{1200};\\quad y = \\frac{\\%\\text{H}\\cdot M}{100};\\quad z = \\frac{\\%\\text{O}\\cdot M}{1600}$', note: 'Ra ngay CTPT trong 1 bước!' },
        ],
        iupacTerms: [
          { formula: 'C2H6O', iupacName: 'Ethanol', phonetic: '/ˈeθənɒl/', viName: 'Ancol etylic' },
          { formula: 'CH3COOH', iupacName: 'Acetic acid (Ethanoic acid)', phonetic: '/əˈsiːtɪk ˈæsɪd/', viName: 'Axit axetic' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c3-l1-d1',
            typeName: 'Dạng 1: Phương pháp tách biệt – tinh chế & Đọc phổ IR, phổ MS',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gắn từ khóa với phương pháp: khác $t^\\circ_s \\to$ chưng cất; không tan vào nhau $\\to$ chiết; độ tan thay đổi theo $T \\to$ kết tinh.',
              'Đọc phổ IR tìm peak $\\ce{O-H}$ ($\\sim 3300\\text{ cm}^{-1}$) hoặc $\\ce{C=O}$ ($\\sim 1700\\text{ cm}^{-1}$); đọc phổ MS lấy $M = m/z_{\\max}$.',
            ],
            examplePromptMd: 'Để tách Ethanol ($t^\\circ_s = 78{,}3^\\circ\\text{C}$) ra khỏi hỗn hợp với nước ($t^\\circ_s = 100^\\circ\\text{C}$), ta dùng phương pháp nào?',
            exampleSolutionMd: 'Vì hai chất lỏng hòa tan hoàn toàn vào nhau và có nhiệt độ sôi khác nhau rõ rệt nên dùng phương pháp **chưng cất**.',
            practiceItems: [
              {
                id: 'g11-hoa-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đỉnh hấp thụ nhọn, cường độ mạnh đặc trưng cho liên kết đôi $\\ce{C=O}$ trên phổ hồng ngoại (IR) nằm quanh số sóng bao nhiêu $\\text{cm}^{-1}$? (Nhập `1700`)',
                hintMd: 'Nhóm carbonyl $\\ce{C=O}$ hấp thụ mạnh ở vùng $1670\\text{–}1740\\text{ cm}^{-1}$ (quanh $1700$).',
                expectedAnswer: '1700',
                solutionMd: 'Peak đặc trưng của $\\ce{C=O}$ nằm quanh **1700** $\\text{cm}^{-1}$.',
              },
              {
                id: 'g11-hoa-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Phổ khối lượng (MS) của hợp chất hữu cơ X cho peak ion phân tử $[M^+]$ ở giá trị $m/z = 46$. Phân tử khối $M$ của X bằng bao nhiêu?',
                hintMd: 'Peak ion phân tử $[M^+]$ cho trực tiếp giá trị phân tử khối $M$.',
                expectedAnswer: '46',
                solutionMd: 'Phân tử khối của X là $M = \\mathbf{46}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c3-l1-d2',
            typeName: 'Dạng 2: Lập công thức phân tử từ % nguyên tố và phổ MS',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc phân tử khối $M$ từ phổ MS (hoặc đề cho).',
              'Dùng công thức trực tiếp $x = \\frac{\\%\\text{C}\\cdot M}{1200}$, $y = \\frac{\\%\\text{H}\\cdot M}{100}$, $z = \\frac{\\%\\text{O}\\cdot M}{1600}$ để tìm ngay CTPT.',
            ],
            examplePromptMd: 'Hợp chất hữu cơ X chứa $52{,}17\\%\\text{ C}$, $13{,}04\\%\\text{ H}$, $34{,}79\\%\\text{ O}$ và có peak $[M^+]$ trên phổ MS ở $m/z = 46$. Tìm CTPT của X.',
            exampleSolutionMd:
              '$x = \\frac{52{,}17\\cdot 46}{1200} = 2$; $y = \\frac{13{,}04\\cdot 46}{100} = 6$; $z = \\frac{34{,}79\\cdot 46}{1600} = 1$.\nCTPT của X là **$\\ce{C2H6O}$**.',
            practiceItems: [
              {
                id: 'g11-hoa-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hợp chất hữu cơ Y có công thức đơn giản nhất là $\\ce{CH2O}$ và peak ion phân tử trên phổ MS là $m/z = 60$. Tìm số nguyên tử Carbon trong một phân tử Y.',
                hintMd: '$M(\\ce{CH2O}) = 30 \\Rightarrow n = 60/30 = 2$.',
                expectedAnswer: '2',
                solutionMd: '$(\\ce{CH2O})_2 = \\ce{C2H4O2} \\Rightarrow$ có **2** nguyên tử Carbon.',
              },
              {
                id: 'g11-hoa-c3-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hydrocarbon Z chứa $80\\%\\text{ C}$ và $20\\%\\text{ H}$ về khối lượng, có $M = 30$. Tìm số nguyên tử Hydrogen trong một phân tử Z.',
                hintMd: '$y = \\frac{20\\cdot 30}{100}$.',
                expectedAnswer: '6',
                solutionMd: '$x = \\frac{80\\cdot 30}{1200} = 2$, $y = \\frac{20\\cdot 30}{100} = 6 \\Rightarrow \\ce{C2H6}$: có **6** nguyên tử H.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Bỏ qua bước CTĐGN khi đã có M từ phổ MS',
          title: 'Nhân thẳng $\\%\\text{nguyên tố} \\times M$ chia $100\\cdot A_r$ ra ngay $x, y, z$!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Lập tỉ lệ $x:y:z$, rút gọn phân số thành CTĐGN rồi mới nhân hệ số $n$.',
          proMd: 'Có sẵn $M$ từ phổ MS thì bấm thẳng $\\frac{\\%\\text{C}\\cdot M}{1200}$ là ra số C ngay, không bao giờ sợ làm tròn sai tỉ lệ!',
          traps: [
            'Nhầm peak cao nhất (base peak, $100\\%$) trên phổ MS với peak ion phân tử $[M^+]$ (phải lấy peak có $m/z$ LỚN NHẤT bên phải!).',
            'Nhầm phương pháp ngâm rượu thuốc (chiết lỏng–rắn) với chưng cất.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c3-l1-q1',
            questionMd: 'Để tách hỗn hợp dầu ăn và nước (hai chất lỏng không trộn lẫn), người ta dùng phương pháp nào?',
            options: ['Kết tinh', 'Chiết lỏng–lỏng (phễu chiết)', 'Chưng cất thường', 'Sắc kí cột'],
            correctIdx: 1,
            explainMd: 'Dầu ăn nhẹ hơn và không tan trong nước nên tách thành 2 lớp, dùng phễu chiết lỏng–lỏng.',
          },
        ],
      },
      {
        id: 'g11-hoa-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Cấu tạo hóa học · Đồng đẳng – Đồng phân & Danh pháp IUPAC',
        titleCtst: 'Cấu trúc phân tử hữu cơ · Đồng đẳng, Đồng phân & Gọi tên IUPAC',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Đồng đẳng vs Đồng phân:** Đồng đẳng là các chất có tính chất tương tự và hơn kém nhau một hay nhiều nhóm $\\ce{-CH2-}$ (cùng công thức chung). Đồng phân là các chất **cùng CTPT** nhưng khác cấu tạo hoặc cấu trúc không gian.',
          '**Quy tắc gọi tên thay thế IUPAC:** `Số chỉ vị trí nhánh + Tên nhánh + Tên mạch chính + Hậu tố nhóm chức` (chọn mạch chính dài nhất chứa nhóm chức/liên kết bội; đánh số sao cho nhóm chức/nhánh có vị trí nhỏ nhất).',
          '**Độ bất bão hòa $k$ (với $\\ce{C_xH_yO_z}$):** $k = \\frac{2x + 2 - y}{2} = \\text{số liên kết } \\pi + \\text{số vòng}$.',
        ],
        formulas: [
          { label: 'Độ bất bão hòa k', latex: '$k = \\frac{2x + 2 - y}{2}\\quad (\\text{với }\\ce{C_xH_yO_z})$', note: 'k = 0: no mạch hở; k = 1: 1 liên kết đôi hoặc 1 vòng' },
          { label: '10 tiền tố mạch C chuẩn IUPAC', latex: '$\\text{Meth (1), Eth (2), Prop (3), But (4), Pent (5), Hex (6)...}$', note: 'Nhánh đọc theo thứ tự bảng chữ cái: ethyl trước methyl' },
        ],
        iupacTerms: [
          { formula: 'C4H10', iupacName: 'Butane / 2-methylpropane', phonetic: '/ˈbjuːteɪn/', viName: 'Butan / Isobutan' },
          { formula: 'C3H7OH', iupacName: 'Propan-1-ol / Propan-2-ol', phonetic: '/ˈprəʊpæn-1-ɒl/', viName: 'Ancol propylic' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c3-l2-d1',
            typeName: 'Dạng 1: Tính độ bất bão hòa $k$ và đếm số đồng phân cấu tạo',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $k = \\frac{2x + 2 - y}{2}$ để biết số liên kết $\\pi$ hoặc vòng.',
              'Vẽ mạch carbon từ dài nhất rồi cắt bớt làm nhánh theo thứ tự đối xứng để không bị trùng.',
            ],
            examplePromptMd: 'Viết và đếm số đồng phân cấu tạo của alkane $\\ce{C4H10}$.',
            exampleSolutionMd:
              '$k = 0$. Mạch 4 C không nhánh: $\\ce{CH3-CH2-CH2-CH3}$ (butane); mạch 3 C có 1 nhánh methyl: $\\ce{CH3-CH(CH3)-CH3}$ (2-methylpropane). Có **$2$ đồng phân**.',
            practiceItems: [
              {
                id: 'g11-hoa-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Alkane có công thức phân tử $\\ce{C5H12}$ có bao nhiêu đồng phân cấu tạo?',
                hintMd: 'Gồm pentane, 2-methylbutane và 2,2-dimethylpropane.',
                expectedAnswer: '3',
                solutionMd: '$\\ce{C5H12}$ có **3** đồng phân cấu tạo.',
              },
              {
                id: 'g11-hoa-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Alcohol no, đơn chức, mạch hở có công thức phân tử $\\ce{C3H8O}$ có bao nhiêu đồng phân cấu tạo?',
                hintMd: 'Nhóm $\\ce{-OH}$ gắn ở C số 1 hoặc C số 2 trên mạch 3 C.',
                expectedAnswer: '2',
                solutionMd: 'Gồm propan-1-ol và propan-2-ol: có **2** đồng phân alcohol.',
              },
            ],
          },
          {
            id: 'g11-hoa-c3-l2-d2',
            typeName: 'Dạng 2: Xác định mạch chính IUPAC & Đồng phân hình học (cis–trans)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chọn mạch C liên tục dài nhất (không nhất thiết vẽ theo hàng ngang!).',
              'Điều kiện có đồng phân cis–trans ở $\\ce{R1R2C=CR3R4}$: $R_1 \\neq R_2$ VÀ $R_3 \\neq R_4$.',
            ],
            examplePromptMd: 'Gọi tên thay thế IUPAC của $\\ce{CH3-CH(CH3)-CH2-CH3}$.',
            exampleSolutionMd: 'Mạch chính $4$ C (butane), đánh số từ trái để nhánh methyl ở vị trí số $2 \\Rightarrow$ **2-methylbutane**.',
            practiceItems: [
              {
                id: 'g11-hoa-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Mạch carbon chính dài nhất của hợp chất $\\ce{CH3-CH(CH3)-CH2-CH2-CH3}$ gồm bao nhiêu nguyên tử Carbon?',
                hintMd: 'Đếm chuỗi C liên tiếp dài nhất (2-methylpentane).',
                expectedAnswer: '5',
                solutionMd: 'Mạch chính dài nhất có **5** nguyên tử Carbon (pentane).',
              },
              {
                id: 'g11-hoa-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hợp chất but-2-ene ($\\ce{CH3-CH=CH-CH3}$) có bao nhiêu đồng phân hình học (cis–trans)?',
                hintMd: 'Mỗi C của nối đôi gắn với $\\ce{-H}$ và $\\ce{-CH3}$ khác nhau.',
                expectedAnswer: '2',
                solutionMd: 'Có **2** đồng phân hình học: *cis*-but-2-ene và *trans*-but-2-ene.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Dãy số vàng đồng phân gốc Alkyl & Alcohol',
          title: 'Thuộc bộ số `1 – 1 – 2 – 4` cho số gốc $\\ce{C1 – C2 – C3 – C4}$!',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Vẽ từng cấu tạo mỗi lần gặp câu hỏi đếm đồng phân.',
          proMd: 'Số gốc alkyl no tương ứng $C_1, C_2, C_3, C_4, C_5$ là **`1 – 1 – 2 – 4 – 8`**! Vậy số alcohol no đơn chức $\\ce{C4H9OH}$ là 4; alkane $\\ce{C4H10, C5H12, C6H14}$ là `2 – 3 – 5`!',
          traps: [
            'Quên đọc nhánh theo thứ tự chữ cái tiếng Anh (`ethyl` trước `methyl`, bỏ qua tiền tố `di-, tri-`).',
            'Cho rằng alk-1-ene (như $\\ce{CH2=CH-CH2-CH3}$) có đồng phân hình học (SAI vì C đầu gắn hai nguyên tử H giống nhau!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c3-l2-q1',
            questionMd: 'Cặp chất nào sau đây là **đồng phân cấu tạo** của nhau?',
            options: ['$\\ce{CH4}$ và $\\ce{C2H6}$', '$\\ce{CH3-CH2-OH}$ và $\\ce{CH3-O-CH3}$', '$\\ce{C2H4}$ và $\\ce{C2H2}$', '$\\ce{CH3OH}$ và $\\ce{C2H5OH}$'],
            correctIdx: 1,
            explainMd: 'Ethanol và dimethyl ether đều có cùng CTPT $\\ce{C2H6O}$ nhưng khác cấu tạo nhóm chức.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 4 ====================
  {
    id: 'g11-hoa-c4',
    grade: 11,
    semester: 2,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 4,
    titleKntt: 'Hydrocarbon',
    titleCtst: 'Hydrocarbon (Alkane · Alkene – Alkyne · Arene)',
    ctstRef: 'Chương 4 · CTST Hóa học 11',
    lessons: [
      {
        id: 'g11-hoa-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Alkane – Phản ứng thế, Cracking & Đốt cháy',
        titleCtst: 'Alkane · Tính chất hóa học & Nguồn nhiên liệu hóa thạch',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Công thức & Cấu tạo:** Alkane có công thức chung $\\ce{C_nH_{2n+2}}$ ($n \\ge 1$), chỉ chứa liên kết đơn $\\sigma$ bền vững nên khá trơ ở điều kiện thường.',
          '**Phản ứng thế halogen (ánh sáng/nhiệt):** Ưu tiên thế nguyên tử H ở **carbon bậc cao hơn** (tạo sản phẩm chính).',
          '**Cracking & Đốt cháy:** Cracking bẻ gãy alkane mạch dài thành alkane mạch ngắn + alkene; đốt cháy alkane luôn cho $n_{\\ce{H2O}} > n_{\\ce{CO2}}$ và $n_{\\text{alkane}} = n_{\\ce{H2O}} - n_{\\ce{CO2}}$.',
        ],
        formulas: [
          { label: 'Đốt cháy Alkane', latex: '$n_{\\text{alkane}} = n_{\\ce{H2O}} - n_{\\ce{CO2}};\\quad n = \\frac{n_{\\ce{CO2}}}{n_{\\text{alkane}}}$', note: 'Số mol O₂ = n_CO₂ + 0,5·n_H₂O' },
          { label: 'Cracking Alkane', latex: '$\\ce{C_nH_{2n+2} ->[t^\\circ, xt] C_aH_{2a+2} + C_bH_{2b}}\\quad (a + b = n)$', note: 'Bảo toàn khối lượng và số mol khí tăng đúng bằng mol alkane phản ứng' },
        ],
        iupacTerms: [
          { formula: 'CH4', iupacName: 'Methane', phonetic: '/ˈmiːθeɪn/', viName: 'Metan' },
          { formula: 'C3H8', iupacName: 'Propane', phonetic: '/ˈprəʊpeɪn/', viName: 'Propan' },
          { formula: 'C4H10', iupacName: 'Butane', phonetic: '/ˈbjuːteɪn/', viName: 'Butan' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c4-l1-d1',
            typeName: 'Dạng 1: Đốt cháy tìm công thức Alkane & Đếm sản phẩm thế Monochloro',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $n_{\\text{alkane}} = n_{\\ce{H2O}} - n_{\\ce{CO2}}$ và số nguyên tử Carbon $\\bar{n} = \\frac{n_{\\ce{CO2}}}{n_{\\text{alkane}}}$.',
              'Đếm số vị trí nguyên tử C không tương đương (khác nhau về tính đối xứng) để ra số dẫn xuất monochloro.',
            ],
            examplePromptMd: 'Đốt cháy hoàn toàn một alkane X thu được $0{,}4\\text{ mol }\\ce{CO2}$ và $0{,}5\\text{ mol }\\ce{H2O}$. Xác định CTPT của X.',
            exampleSolutionMd:
              '$n_X = 0{,}5 - 0{,}4 = 0{,}1\\text{ mol} \\Rightarrow n = \\frac{0{,}4}{0{,}1} = 4 \\Rightarrow$ **$\\ce{C4H10}$ (Butane)**.',
            practiceItems: [
              {
                id: 'g11-hoa-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đốt cháy hoàn toàn một alkane X thu được $0{,}3\\text{ mol }\\ce{CO2}$ và $0{,}4\\text{ mol }\\ce{H2O}$. Xác định số nguyên tử Carbon trong phân tử X.',
                hintMd: '$n_X = n_{\\ce{H2O}} - n_{\\ce{CO2}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '3',
                solutionMd: '$n_X = 0{,}1\\text{ mol} \\Rightarrow \\text{số C} = \\frac{0{,}3}{0{,}1} = \\mathbf{3}$ (Propane, $\\ce{C3H8}$).',
              },
              {
                id: 'g11-hoa-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho Propane ($\\ce{CH3-CH2-CH3}$) tác dụng với $\\ce{Cl2}$ (tỉ lệ mol $1:1$, ánh sáng) thu được tối đa bao nhiêu dẫn xuất monochloro?',
                hintMd: 'Propane có trục đối xứng ở C giữa nên chỉ có 2 vị trí C khác nhau.',
                expectedAnswer: '2',
                solutionMd: 'Gồm 1-chloropropane và 2-chloropropane (sản phẩm chính): có **2** sản phẩm.',
              },
            ],
          },
          {
            id: 'g11-hoa-c4-l1-d2',
            typeName: 'Dạng 2: Phản ứng Cracking & Bảo toàn nguyên tố khi đốt cháy',
            level: 'VAN_DUNG',
            methodSteps: [
              'Cracking $1$ phân tử alkane tạo $1$ alkane nhỏ hơn $+\\; 1$ alkene $\\Rightarrow n_{\\text{sau}} - n_{\\text{đầu}} = n_{\\text{alkane bị cracking}}$.',
              'Dùng bảo toàn nguyên tố O: $2n_{\\ce{O2}} = 2n_{\\ce{CO2}} + n_{\\ce{H2O}}$.',
            ],
            examplePromptMd: 'Viết 2 phương trình cracking Butane ($\\ce{C4H10}$) tạo ra các hydrocarbon mạch ngắn hơn.',
            exampleSolutionMd:
              '$\\ce{C4H10 ->[t^\\circ, xt] CH4 + C3H6}$ và $\\ce{C4H10 ->[t^\\circ, xt] C2H6 + C2H4}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cracking hoàn toàn $1\\text{ mol}$ Butane ($\\ce{C4H10}$) chỉ tạo hỗn hợp các alkane và alkene mạch ngắn (mỗi phân tử chỉ cắt 1 lần). Tổng số mol hỗn hợp khí thu được là bao nhiêu mol?',
                hintMd: 'Mỗi $1\\text{ mol }\\ce{C4H10}$ tách thành $2\\text{ mol}$ khí (1 alkane + 1 alkene).',
                expectedAnswer: '2',
                solutionMd: '$n_{\\text{sau}} = 2\\cdot n_{\\ce{C4H10}} = \\mathbf{2}\\text{ mol}$.',
              },
              {
                id: 'g11-hoa-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đốt cháy hoàn toàn $0{,}1\\text{ mol}$ Methane ($\\ce{CH4}$) cần tối thiểu bao nhiêu mol khí Oxygen ($\\ce{O2}$)?',
                hintMd: '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$.',
                expectedAnswer: '0,2',
                solutionMd: '$n_{\\ce{O2}} = 2\\cdot 0{,}1 = \\mathbf{0{,}2}\\text{ mol}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Nhận diện ngay Alkane khi đốt cháy',
          title: 'Hễ $n_{\\ce{H2O}} > n_{\\ce{CO2}}$ (với hydrocarbon) thì CHẮC CHẮN là Alkane!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lập phương trình đốt cháy $\\ce{C_nH_{2n+2}}$ rồi giải hệ ẩn.',
          proMd: 'Nhẩm ngay $n_{\\text{alkane}} = n_{\\ce{H2O}} - n_{\\ce{CO2}}$ và số $\\text{C} = \\frac{n_{\\ce{CO2}}}{n_{\\ce{H2O}} - n_{\\ce{CO2}}}$!',
          traps: [
            'Nhầm 2,2-dimethylpropane (neopentane) có nhiều sản phẩm thế monochloro (chỉ có ĐÚNG 1 vì 4 nhóm $\\ce{-CH3}$ đối xứng nhau!).',
            'Cho rằng alkane làm mất màu nước bromine ở nhiệt độ thường (KHÔNG — cần chiếu sáng hoặc đun nóng mới thế!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c4-l1-q1',
            questionMd: 'Alkane nào sau đây khi phản ứng thế $\\ce{Cl2}$ (tỉ lệ $1:1$, ánh sáng) chỉ cho **duy nhất 1** dẫn xuất monochloro?',
            options: ['Propane', 'Butane', '2-methylpropane', '2,2-dimethylpropane'],
            correctIdx: 3,
            explainMd: '2,2-dimethylpropane ($\\ce{C(CH3)4}$) có 12 nguyên tử H hoàn toàn tương đương nhau nên chỉ tạo 1 sản phẩm monochloro.',
          },
        ],
      },
      {
        id: 'g11-hoa-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Alkene, Alkyne (Markovnikov) & Arene (Benzene, Toluene)',
        titleCtst: 'Hydrocarbon không no (Alkene – Alkyne) & Hydrocarbon thơm (Arene)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Alkene ($\\ce{C_nH_{2n}}$) & Alkyne ($\\ce{C_nH_{2n-2}}$):** Chứa liên kết $\\pi$ kém bền $\\Rightarrow$ dễ phản ứng cộng $\\ce{H2, Br2, HX, H2O}$ (theo **quy tắc Markovnikov**: H cộng vào C có **nhiều H hơn**, X cộng vào C bậc cao hơn), trùng hợp và làm mất màu $\\ce{KMnO4}$.',
          '**Nhận biết Alk-1-yne ($\\ce{R-C#CH}$):** Tác dụng với dung dịch $\\ce{AgNO3/NH3}$ tạo **kết tủa màu vàng nhạt** (riêng $\\ce{C2H2 -> Ag2C2 v}$ tỉ lệ $1:2$).',
          '**Arene (Benzene, Toluene):** Vòng benzene bền nên **dễ thế** ($\\ce{Br2/FeBr3}$, $\\ce{HNO3/H2SO4}$ đặc), khó cộng; Toluene làm mất màu dung dịch $\\ce{KMnO4}$ khi **đun nóng** (Benzene thì KHÔNG!).',
        ],
        formulas: [
          { label: 'Cộng Br₂ theo số liên kết π', latex: '$n_{\\ce{Br2}} = k\\cdot n_{\\text{hydrocarbon không no}}$', note: 'Alkene: tỉ lệ 1:1; Alkyne: tối đa 1:2' },
          { label: 'Quy tắc định hướng thế vòng Arene', latex: '$\\text{Nhánh }\\ce{-CH3}\\text{ (đẩy e)} \\to \\text{vị trí }\\textit{ortho}\\text{ (2) và }\\textit{para}\\text{ (4)}$', note: 'Nhóm hút e (-NO₂, -COOH) định hướng vị trí meta (3)' },
        ],
        iupacTerms: [
          { formula: 'C2H4', iupacName: 'Ethene (Ethylene)', phonetic: '/ˈiːθiːn/', viName: 'Etilen' },
          { formula: 'C2H2', iupacName: 'Ethyne (Acetylene)', phonetic: '/ˈeθaɪn/', viName: 'Axetilen' },
          { formula: 'C6H5CH3', iupacName: 'Toluene (Methylbenzene)', phonetic: '/ˈtɒljuːiːn/', viName: 'Toluen' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c4-l2-d1',
            typeName: 'Dạng 1: Phản ứng cộng $\\ce{Br2}$, Markovnikov & Kết tủa $\\ce{AgNO3/NH3}$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định tỉ lệ phản ứng: $1\\text{ alkene} : 1\\ce{Br2}$; $1\\text{ alkyne} : 2\\ce{Br2}$; riêng $\\ce{C2H2}$ tạo $\\ce{Ag2C2}$ ($M = 240$).',
              'Cộng $\\ce{HX/H2O}$ vào alkene bất đối xứng: H vào C nhiều H hơn ("giàu càng giàu").',
            ],
            examplePromptMd: 'Viết sản phẩm chính khi cho Propene ($\\ce{CH2=CH-CH3}$) cộng $\\ce{HBr}$.',
            exampleSolutionMd:
              'Theo quy tắc Markovnikov, H cộng vào $\\ce{CH2}$, Br cộng vào $\\ce{CH}$: sản phẩm chính là **2-bromopropane** ($\\ce{CH3-CHBr-CH3}$).',
            practiceItems: [
              {
                id: 'g11-hoa-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dẫn hoàn toàn $0{,}1\\text{ mol}$ Ethylene ($\\ce{C2H4}$) qua dung dịch nước bromine ($\\ce{Br2}$) dư. Tính khối lượng $\\ce{Br2}$ ($M = 160$) đã phản ứng (g).',
                hintMd: '$n_{\\ce{Br2}} = n_{\\ce{C2H4}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '16',
                solutionMd: '$m_{\\ce{Br2}} = 0{,}1\\cdot 160 = \\mathbf{16}\\text{ g}$.',
              },
              {
                id: 'g11-hoa-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dẫn hoàn toàn $0{,}1\\text{ mol}$ Acetylene ($\\ce{C2H2}$) qua dung dịch $\\ce{AgNO3/NH3}$ dư. Tính khối lượng kết tủa vàng nhạt $\\ce{Ag2C2}$ ($M = 240$) thu được (g).',
                hintMd: '$\\ce{C2H2 + 2AgNO3 + 2NH3 -> Ag2C2 v + 2NH4NO3}$.',
                expectedAnswer: '24',
                solutionMd: '$m_{\\ce{Ag2C2}} = 0{,}1\\cdot 240 = \\mathbf{24}\\text{ g}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c4-l2-d2',
            typeName: 'Dạng 2: Phản ứng của Arene (Nitro hóa, Bromine hóa & Oxi hóa Toluene)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt điều kiện: Benzene/Toluene + $\\ce{Br2}$ khan (xúc tác $\\ce{FeBr3}$) thế vào vòng; + $\\ce{Br2}$ chiếu sáng thế vào nhánh $\\ce{-CH3}$.',
              'Tính khối lượng sản phẩm nitro hóa có nhân thêm hiệu suất $H\\%$.',
            ],
            examplePromptMd: 'Phân biệt 3 chất lỏng: Benzene, Toluene và Styrene ($\ce{C6H5-CH=CH2}$) chỉ bằng dung dịch $\\ce{KMnO4}$.',
            exampleSolutionMd:
              '• Làm mất màu $\\ce{KMnO4}$ ở **nhiệt độ thường**: Styrene.\n• Chỉ làm mất màu $\\ce{KMnO4}$ khi **đun nóng**: Toluene.\n• Không phản ứng: Benzene.',
            practiceItems: [
              {
                id: 'g11-hoa-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Đun nóng $7{,}8\\text{ g}$ Benzene ($\\ce{C6H6}, M = 78$) với $\\ce{HNO3}$ đặc (xúc tác $\\ce{H2SO4}$ đặc) với hiệu suất $H = 80\\%$. Tính khối lượng Nitrobenzene ($\\ce{C6H5NO2}, M = 123$) thu được (g).',
                hintMd: '$n_{\\text{benzene}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\text{sp}} = 0{,}1\\cdot 0{,}8 = 0{,}08\\text{ mol}$.',
                expectedAnswer: '9,84',
                solutionMd: '$m = 0{,}08\\cdot 123 = \\mathbf{9{,}84}\\text{ g}$.',
              },
              {
                id: 'g11-hoa-c4-l2-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Đốt cháy hoàn toàn $0{,}1\\text{ mol}$ Benzene ($\\ce{C6H6}$) thu được bao nhiêu mol khí $\\ce{CO2}$?',
                hintMd: 'Bảo toàn Carbon: $n_{\\ce{CO2}} = 6\\cdot n_{\\ce{C6H6}}$.',
                expectedAnswer: '0,6',
                solutionMd: '$n_{\\ce{CO2}} = 6\\cdot 0{,}1 = \\mathbf{0{,}6}\\text{ mol}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Bảng phân biệt nhanh 4 loại Hydrocarbon',
          title: 'Dùng đúng 2 thuốc thử $\\ce{AgNO3/NH3}$ và $\\ce{KMnO4}$ phân biệt sạch!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Thử nhiều thuốc thử chồng chéo nhau.',
          proMd: 'Thứ tự vàng: (1) $\\ce{AgNO3/NH3} \\to$ kết tủa vàng nhận **Alk-1-yne**; (2) $\\ce{KMnO4}$ thường $\\to$ mất màu nhận **Alkene/Styrene**; (3) $\\ce{KMnO4}$ đun nóng $\\to$ mất màu nhận **Toluene**; còn lại là Alkane/Benzene!',
          traps: [
            'Nhầm but-2-yne ($\\ce{CH3-C#C-CH3}$) phản ứng được với $\\ce{AgNO3/NH3}$ (KHÔNG — chỉ có alk-1-yne có H đầu mạch mới phản ứng!).',
            'Nhầm Benzene làm mất màu nước bromine (Benzene KHÔNG làm mất màu nước $\\ce{Br2}$ ở điều kiện thường!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c4-l2-q1',
            questionMd: 'Chất nào sau đây làm mất màu dung dịch $\\ce{KMnO4}$ khi **đun nóng** nhưng **không** làm mất màu ở nhiệt độ thường?',
            options: ['Benzene', 'Toluene', 'Ethene', 'Styrene'],
            correctIdx: 1,
            explainMd: 'Toluene bị oxi hóa nhóm $\\ce{-CH3}$ thành $\\ce{-COOK}$ khi đun nóng với $\\ce{KMnO4}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 5 ====================
  {
    id: 'g11-hoa-c5',
    grade: 11,
    semester: 2,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 5,
    titleKntt: 'Dẫn xuất Halogen – Alcohol – Phenol',
    titleCtst: 'Dẫn xuất Halogen · Alcohol · Phenol',
    ctstRef: 'Chương 5 · CTST Hóa học 11',
    lessons: [
      {
        id: 'g11-hoa-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Dẫn xuất Halogen & Quy tắc tách Zaitsev',
        titleCtst: 'Dẫn xuất Halogen · Phản ứng thế nguyên tử halogen & Tách HX',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Phản ứng thế nhóm $\\ce{-OH}$ (Thủy phân):** Đun nóng dẫn xuất halogen với dung dịch $\\ce{NaOH}$ (trong nước) tạo **Alcohol**: $\\ce{R-X + NaOH ->[t^\\circ] R-OH + NaX}$.',
          '**Phản ứng tách $\\ce{HX}$:** Đun nóng dẫn xuất halogen với $\\ce{NaOH/KOH}$ trong **Ethanol** tạo **Alkene** (khác hẳn dung môi nước!).',
          '**Quy tắc Zaitsev:** Khi tách $\\ce{HX}$, nguyên tử X ưu tiên tách cùng nguyên tử H ở **carbon bên cạnh bậc cao hơn** (ít H hơn — "nghèo càng nghèo") tạo alkene nhiều nhóm thế hơn là sản phẩm chính.',
        ],
        formulas: [
          { label: 'Thủy phân (trong nước) vs Tách HX (trong ethanol)', latex: '$\\ce{R-X + NaOH(aq) ->[t^\\circ] R-OH};\\quad \\ce{C_nH_{2n+1}X + KOH/C2H5OH ->[t^\\circ] C_nH_{2n}}$', note: 'Nhìn thật kĩ dung môi: nước → thế; ethanol → tách!' },
        ],
        iupacTerms: [
          { formula: 'C2H5Br', iupacName: 'Bromoethane', phonetic: '/ˌbrəʊməʊˈiːθeɪn/', viName: 'Etyl bromua' },
          { formula: 'CHCl3', iupacName: 'Trichloromethane (Chloroform)', phonetic: '/traɪˌklɔːrəʊˈmiːθeɪn/', viName: 'Clorofom' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c5-l1-d1',
            typeName: 'Dạng 1: Phản ứng thủy phân dẫn xuất Halogen & Danh pháp IUPAC',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định dung môi nước ($\\ce{NaOH(aq), t^\\circ}$) $\\Rightarrow$ thay nguyên tử halogen bằng nhóm $\\ce{-OH}$.',
              'Tính số mol chất tham gia và khối lượng alcohol theo tỉ lệ $1:1$.',
            ],
            examplePromptMd: 'Viết phương trình thủy phân Bromoethane ($\\ce{C2H5Br}$) trong dung dịch $\\ce{NaOH}$ đun nóng.',
            exampleSolutionMd: '$\\ce{C2H5Br + NaOH ->[t^\\circ] C2H5OH + NaBr}$ (thu được Ethanol).',
            practiceItems: [
              {
                id: 'g11-hoa-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đun nóng $10{,}9\\text{ g}$ Bromoethane ($\\ce{C2H5Br}, M = 109$) với dung dịch $\\ce{NaOH}$ dư (hiệu suất $100\\%$). Tính khối lượng Ethanol ($\\ce{C2H5OH}, M = 46$) thu được (g).',
                hintMd: '$n_{\\ce{C2H5OH}} = n_{\\ce{C2H5Br}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '4,6',
                solutionMd: '$m_{\\ce{C2H5OH}} = 0{,}1\\cdot 46 = \\mathbf{4{,}6}\\text{ g}$.',
              },
              {
                id: 'g11-hoa-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong tên thay thế IUPAC của dẫn xuất $\\ce{CH3-CHCl-CH2-CH3}$, nhóm chloro nằm ở nguyên tử Carbon số mấy?',
                hintMd: 'Đánh số từ đầu gần nguyên tử Cl hơn (2-chlorobutane).',
                expectedAnswer: '2',
                solutionMd: 'Tên gọi là 2-chlorobutane nên vị trí nhóm chloro là số **2**.',
              },
            ],
          },
          {
            id: 'g11-hoa-c5-l1-d2',
            typeName: 'Dạng 2: Phản ứng tách $\\ce{HX}$ theo quy tắc Zaitsev',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận diện điều kiện $\\ce{KOH/C2H5OH, t^\\circ}$ (tách $\\ce{HX}$ tạo alkene).',
              'Áp dụng quy tắc Zaitsev: tách H ở carbon kề có **ít H hơn** để viết sản phẩm chính.',
            ],
            examplePromptMd: 'Đun nóng 2-bromobutane ($\\ce{CH3-CHBr-CH2-CH3}$) với $\\ce{KOH/C2H5OH}$. Xác định sản phẩm chính.',
            exampleSolutionMd:
              'Carbon kề bên phải ($\\ce{-CH2-}$) có ít H hơn carbon bên trái ($\\ce{-CH3}$) nên sản phẩm chính là **but-2-ene** ($\\ce{CH3-CH=CH-CH3}$).',
            practiceItems: [
              {
                id: 'g11-hoa-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tách $\\ce{HCl}$ từ 2-chlorobutane trong dung dịch $\\ce{NaOH/C2H5OH, t^\\circ}$ thu được sản phẩm chính là alkene có liên kết đôi bắt đầu ở Carbon số mấy?',
                hintMd: 'Sản phẩm chính theo Zaitsev là but-2-ene.',
                expectedAnswer: '2',
                solutionMd: 'Sản phẩm chính là but-2-ene nên liên kết đôi ở vị trí Carbon số **2**.',
              },
              {
                id: 'g11-hoa-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đun $0{,}2\\text{ mol}$ Chloroethane ($\\ce{C2H5Cl}$) với $\\ce{KOH/C2H5OH}$ đạt hiệu suất $75\\%$. Tính số mol Ethylene ($\\ce{C2H4}$) thu được.',
                hintMd: '$n_{\\ce{C2H4}} = 0{,}2\\cdot 75\\%$.',
                expectedAnswer: '0,15',
                solutionMd: '$n_{\\ce{C2H4}} = 0{,}2\\cdot 0{,}75 = \\mathbf{0{,}15}\\text{ mol}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Cộng "Giàu càng giàu" – Tách "Nghèo càng nghèo"',
          title: 'Phân biệt Markovnikov (cộng) và Zaitsev (tách) không bao giờ lẫn!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đọc lại định nghĩa dài của hai quy tắc dễ đảo ngược nhau.',
          proMd: 'Cộng (Markovnikov): H cộng vào C **nhiều H** ("giàu càng giàu"). Tách (Zaitsev): H tách ra từ C **ít H** ("nghèo càng nghèo")!',
          traps: [
            'Nhầm $\\ce{NaOH/H2O}$ (thủy phân ra alcohol) với $\\ce{KOH/C2H5OH}$ (tách ra alkene).',
            'Cho rằng chlorobenzene ($\\ce{C6H5Cl}$) dễ thủy phân ở điều kiện thường (SAI — cần nhiệt độ và áp suất rất cao!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c5-l1-q1',
            questionMd: 'Hợp chất nào sau đây thuộc nhóm CFC gây phá hủy tầng ozone?',
            options: ['$\\ce{CH4}$', '$\\ce{CF2Cl2}$', '$\\ce{C2H5OH}$', '$\\ce{C6H6}$'],
            correctIdx: 1,
            explainMd: 'CFC (Chlorofluorocarbon) như $\\ce{CF2Cl2}$ là nguyên nhân chính gây thủng tầng ozone.',
          },
        ],
      },
      {
        id: 'g11-hoa-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Alcohol (Ethanol, Glycerol) & Phenol ($\\ce{C6H5OH}$)',
        titleCtst: 'Alcohol (Bậc, Tách nước, $\\ce{Cu(OH)2}$) & Phenol (Tính acid yếu, $\\ce{Br2}$)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Alcohol ($\\ce{R-OH}$):** Có liên kết hydrogen nên nhiệt độ sôi cao; tác dụng $\\ce{Na}$ ($n_{\\ce{H2}} = \\frac{1}{2}n_{\\text{-OH}}$); tách nước ở $170^\\circ\\text{C}$ tạo alkene, ở $140^\\circ\\text{C}$ tạo ether; oxi hóa không hoàn toàn bằng $\\ce{CuO}$ (bậc I $\\to$ aldehyde, bậc II $\\to$ ketone).',
          '**Polyalcohol có nhóm $\\ce{-OH}$ liền kề (Glycerol, Ethylene glycol):** Hòa tan $\\ce{Cu(OH)2}$ tạo dung dịch phức **xanh lam thẫm**.',
          '**Phenol ($\\ce{C6H5OH}$):** Có tính acid yếu hơn $\\ce{H2CO3}$ (tác dụng với $\\ce{NaOH}$ nhưng **không làm đổi màu quỳ tím**); tác dụng với nước $\\ce{Br2}$ tạo **kết tủa trắng 2,4,6-tribromophenol** ngay lập tức.',
        ],
        formulas: [
          { label: 'Phản ứng thế Na & Tách nước Alcohol', latex: '$n_{\\ce{H2}} = \\frac{1}{2}n_{\\ce{-OH}};\\quad \\ce{C2H5OH ->[H2SO4 đặc, 170^\\circ C] C2H4 + H2O}$', note: '140°C tạo diethyl ether (C₂H₅)₂O' },
          { label: 'Phenol tạo kết tủa trắng với Br₂', latex: '$\\ce{C6H5OH + 3Br2 -> C6H2Br3OH v + 3HBr}$', note: 'M(C₆H₂Br₃OH) = 331; tỉ lệ mol 1:3' },
        ],
        iupacTerms: [
          { formula: 'C3H5(OH)3', iupacName: 'Glycerol (Propane-1,2,3-triol)', phonetic: '/ˈɡlɪsərɒl/', viName: 'Glixerol' },
          { formula: 'C6H5OH', iupacName: 'Phenol', phonetic: '/ˈfiːnɒl/', viName: 'Phenol' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c5-l2-d1',
            typeName: 'Dạng 1: Alcohol tác dụng $\\ce{Na}$, tách nước tạo Alkene & Nhận biết Polyalcohol',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $n_{\\ce{H2}} = \\frac{1}{2}n_{\\ce{-OH}}$ (alcohol đơn chức: $n_{\\text{alc}} = 2n_{\\ce{H2}}$).',
              'Tách nước tạo alkene theo tỉ lệ $1:1$, nhân hiệu suất và $24{,}79\\text{ L/mol}$ ở đkc.',
            ],
            examplePromptMd: 'Cho $9{,}2\\text{ g}$ Ethanol ($\\ce{C2H5OH}, M = 46$) tác dụng với $\\ce{Na}$ dư. Tính thể tích $\\ce{H2}$ thu được ở đkc.',
            exampleSolutionMd:
              '$n_{\\text{ethanol}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0{,}1\\text{ mol} \\Rightarrow V = \\mathbf{2{,}479\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $4{,}6\\text{ g}$ Ethanol ($\\ce{C2H5OH}, M = 46$) tác dụng hoàn toàn với $\\ce{Na}$ dư. Tính số mol khí $\\ce{H2}$ thu được.',
                hintMd: '$n_{\\ce{H2}} = \\frac{1}{2}n_{\\ce{C2H5OH}}$.',
                expectedAnswer: '0,05',
                solutionMd: '$n_{\\ce{C2H5OH}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{H2}} = \\mathbf{0{,}05}\\text{ mol}$.',
              },
              {
                id: 'g11-hoa-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đun nóng $11{,}5\\text{ g}$ Ethanol ($M = 46$) với $\\ce{H2SO4}$ đặc ở $170^\\circ\\text{C}$ với hiệu suất $H = 80\\%$. Tính thể tích khí Ethylene thu được ở đkc ($24{,}79\\text{ L/mol}$, đơn vị L).',
                hintMd: '$n_{\\text{ethanol}} = 0{,}25\\text{ mol} \\Rightarrow n_{\\ce{C2H4}} = 0{,}25\\cdot 0{,}8 = 0{,}2\\text{ mol}$.',
                expectedAnswer: '4,958',
                solutionMd: '$V_{\\ce{C2H4}} = 0{,}2\\cdot 24{,}79 = \\mathbf{4{,}958}\\text{ L}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c5-l2-d2',
            typeName: 'Dạng 2: Phản ứng đặc trưng của Phenol với $\\ce{NaOH}$ và nước $\\ce{Br2}$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phenol tác dụng với $\\ce{NaOH}$ theo tỉ lệ $1:1$ (Ethanol không phản ứng).',
              'Phenol tác dụng với nước $\\ce{Br2}$ dư theo tỉ lệ $1:3$ tạo $1\\text{ mol}$ kết tủa trắng $\\ce{C6H2Br3OH}$ ($M = 331$).',
            ],
            examplePromptMd: 'Phân biệt 3 chất lỏng: Ethanol, Glycerol và Phenol bằng phương pháp hóa học.',
            exampleSolutionMd:
              '• Dùng nước $\\ce{Br2}$: tạo kết tủa trắng là **Phenol**.\n• Dùng $\\ce{Cu(OH)2}$: tạo dung dịch xanh lam thẫm là **Glycerol**; còn lại là **Ethanol**.',
            practiceItems: [
              {
                id: 'g11-hoa-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $9{,}4\\text{ g}$ Phenol ($\\ce{C6H5OH}, M = 94$) tác dụng hoàn toàn với nước bromine ($\\ce{Br2}$) dư. Tính khối lượng kết tủa trắng 2,4,6-tribromophenol ($M = 331$) thu được (g).',
                hintMd: '$n_{\\text{kết tủa}} = n_{\\text{phenol}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '33,1',
                solutionMd: '$m = 0{,}1\\cdot 331 = \\mathbf{33{,}1}\\text{ g}$.',
              },
              {
                id: 'g11-hoa-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Để trung hòa hoàn toàn $9{,}4\\text{ g}$ Phenol ($M = 94$) cần tối thiểu bao nhiêu mL dung dịch $\\ce{NaOH}\\; 1\\text{ M}$?',
                hintMd: '$n_{\\ce{NaOH}} = n_{\\text{phenol}} = 0{,}1\\text{ mol} \\Rightarrow V = 0{,}1\\text{ L} = 100\\text{ mL}$.',
                expectedAnswer: '100',
                solutionMd: '$V_{\\ce{NaOH}} = \\frac{0{,}1}{1} = 0{,}1\\text{ L} = \\mathbf{100}\\text{ mL}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Độ cồn & So sánh độ bền liên kết O–H',
          title: 'Thứ tự tính acid: $\\text{Alcohol} < \\ce{H2O} < \\text{Phenol} < \\ce{H2CO3} < \\text{Carboxylic acid}$!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Suy đoán chất nào phản ứng được với $\\ce{NaOH, NaHCO3, CO2}$.',
          proMd: 'Thuộc chuỗi 5 nấc: Phenol phản ứng với $\\ce{NaOH}$ nhưng KHÔNG sủi bọt với $\\ce{NaHCO3}$; ngược lại $\\ce{CO2 + H2O}$ đẩy được Phenol ra khỏi $\\ce{C6H5ONa}$!',
          traps: [
            'Lầm tưởng Phenol làm quỳ tím hóa đỏ (tính acid của Phenol quá yếu, KHÔNG làm đổi màu quỳ tím!).',
            'Nhầm propane-1,3-diol ($\\ce{HO-CH2-CH2-CH2-OH}$) hòa tan được $\\ce{Cu(OH)2}$ (chỉ polyalcohol có ít nhất 2 nhóm $\\ce{-OH}$ LIỀN KỀ mới hòa tan!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c5-l2-q1',
            questionMd: 'Chất nào sau đây hòa tan được $\\ce{Cu(OH)2}$ ở nhiệt độ thường tạo dung dịch màu xanh lam thẫm?',
            options: ['Ethanol', 'Phenol', 'Glycerol', 'Propan-1,3-diol'],
            correctIdx: 2,
            explainMd: 'Glycerol ($\\ce{CH2OH-CHOH-CH2OH}$) có các nhóm $\\ce{-OH}$ kề nhau nên tạo phức xanh lam với $\\ce{Cu(OH)2}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 6 ====================
  {
    id: 'g11-hoa-c6',
    grade: 11,
    semester: 2,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 6,
    titleKntt: 'Hợp chất Carbonyl – Carboxylic acid',
    titleCtst: 'Hợp chất Carbonyl (Aldehyde – Ketone) & Carboxylic acid',
    ctstRef: 'Chương 6 · CTST Hóa học 11',
    lessons: [
      {
        id: 'g11-hoa-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Hợp chất Carbonyl – Aldehyde tráng bạc ($\\ce{AgNO3/NH3}$) & Ketone',
        titleCtst: 'Aldehyde & Ketone · Phản ứng Tollens, $\\ce{Cu(OH)2/OH-}$ & Iodoform',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Nhóm chức Carbonyl ($\\ce{>C=O}$):** Aldehyde có nhóm $\\ce{-CHO}$ ở đầu mạch (hậu tố `-al`); Ketone có nhóm $\\ce{-CO-}$ giữa hai gốc hydrocarbon (hậu tố `-one`).',
          '**Phản ứng oxi hóa đặc trưng của Aldehyde (Ketone KHÔNG có):** Phản ứng với thuốc thử Tollens ($\\ce{AgNO3/NH3}$) tạo lớp bạc sáng ($1\\text{ nhóm }\\ce{-CHO} \\to 2\\ce{Ag}$; riêng **Methanal $\\ce{HCHO} \\to 4\\ce{Ag}$**!) và với $\\ce{Cu(OH)2/OH-}, t^\\circ$ tạo kết tủa đỏ gạch $\\ce{Cu2O}$.',
          '**Phản ứng tạo Iodoform ($\\ce{CHI3}$ kết tủa vàng):** Chỉ xảy ra với các hợp chất có nhóm **$\\ce{CH3-CO-}$** (như Ethanal $\\ce{CH3CHO}$ và các Methyl ketone $\\ce{CH3-CO-R}$ như Acetone).',
        ],
        formulas: [
          { label: 'Phản ứng tráng bạc Tollens', latex: '$\\ce{R-CHO ->[AgNO3/NH3] 2Ag v};\\quad \\ce{HCHO ->[AgNO3/NH3] 4Ag v}$', note: 'M(Ag) = 108 — cực hay bẫy HCHO cho 4 Ag!' },
          { label: 'Khử hợp chất Carbonyl (LiAlH₄ / NaBH₄)', latex: '$\\text{Aldehyde} \\xrightarrow{[H]} \\text{Alcohol bậc I};\\quad \\text{Ketone} \\xrightarrow{[H]} \\text{Alcohol bậc II}$', note: 'Propanone → Propan-2-ol' },
        ],
        iupacTerms: [
          { formula: 'HCHO', iupacName: 'Methanal (Formaldehyde)', phonetic: '/ˈmeθənæl/', viName: 'Anđehit fomic' },
          { formula: 'CH3CHO', iupacName: 'Ethanal (Acetaldehyde)', phonetic: '/ˈeθənæl/', viName: 'Anđehit axetic' },
          { formula: 'CH3COCH3', iupacName: 'Propanone (Acetone)', phonetic: '/ˈprəʊpənəʊn/', viName: 'Axeton' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c6-l1-d1',
            typeName: 'Dạng 1: Tính khối lượng bạc trong phản ứng tráng bạc Tollens',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra aldehyde là $\\ce{HCHO}$ (cho $4\\ce{Ag}$) hay aldehyde đơn chức khác $\\ce{R-CHO}$ (cho $2\\ce{Ag}$).',
              'Tính $n_{\\ce{Ag}}$ rồi nhân với $108$ ra khối lượng bạc kết tủa.',
            ],
            examplePromptMd: 'Cho $4{,}4\\text{ g}$ Ethanal ($\\ce{CH3CHO}, M = 44$) phản ứng hoàn toàn với lượng dư thuốc thử Tollens. Tính khối lượng bạc thu được.',
            exampleSolutionMd:
              '$n_{\\ce{CH3CHO}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 2\\cdot 0{,}1 = 0{,}2\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0{,}2\\cdot 108 = \\mathbf{21{,}6\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $0{,}1\\text{ mol}$ Ethanal ($\\ce{CH3CHO}$) tác dụng hoàn toàn với lượng dư thuốc thử Tollens ($\\ce{AgNO3/NH3}$). Tính khối lượng $\\ce{Ag}$ ($M = 108$) thu được (g).',
                hintMd: '$n_{\\ce{Ag}} = 2\\cdot n_{\\ce{CH3CHO}}$.',
                expectedAnswer: '21,6',
                solutionMd: '$m_{\\ce{Ag}} = 0{,}2\\cdot 108 = \\mathbf{21{,}6}\\text{ g}$.',
              },
              {
                id: 'g11-hoa-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $3\\text{ g}$ Methanal ($\\ce{HCHO}, M = 30$) tác dụng hoàn toàn với lượng dư $\\ce{AgNO3/NH3}$. Tính khối lượng $\\ce{Ag}$ ($M = 108$) thu được (g).',
                hintMd: 'Cẩn thận bẫy kinh điển: $1\\text{ mol }\\ce{HCHO} \\to \\mathbf{4\\text{ mol }\\ce{Ag}}$!',
                expectedAnswer: '43,2',
                solutionMd: '$n_{\\ce{HCHO}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 0{,}4\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0{,}4\\cdot 108 = \\mathbf{43{,}2}\\text{ g}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c6-l1-d2',
            typeName: 'Dạng 2: Phản ứng Iodoform ($\\ce{CHI3}$) & Phản ứng khử tạo Alcohol',
            level: 'VAN_DUNG',
            methodSteps: [
              'Soi cấu tạo tìm nhóm $\\ce{CH3-CO-}$ để kết luận có tạo kết tủa vàng $\\ce{CHI3}$ với $\\ce{I2/NaOH}$ hay không.',
              'Khử $\\ce{>C=O}$ cộng thêm $2\\text{ H}$ thành $\\ce{>CH-OH}$ theo tỉ lệ mol $1:1$.',
            ],
            examplePromptMd: 'Phân biệt Ethanal ($\\ce{CH3CHO}$) và Propanone ($\\ce{CH3COCH3}$) bằng 1 thuốc thử.',
            exampleSolutionMd: 'Dùng thuốc thử Tollens ($\\ce{AgNO3/NH3}, t^\\circ$): tạo kết tủa bạc sáng là **Ethanal**; không hiện tượng là **Propanone**.',
            practiceItems: [
              {
                id: 'g11-hoa-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong 3 chất: Methanal ($\\ce{HCHO}$), Ethanal ($\\ce{CH3CHO}$) và Propanone ($\\ce{CH3COCH3}$), có bao nhiêu chất tham gia phản ứng tạo kết tủa vàng Iodoform ($\\ce{CHI3}$) với $\\ce{I2/NaOH}$?',
                hintMd: 'Tìm các chất chứa nhóm $\\ce{CH3-CO-}$.',
                expectedAnswer: '2',
                solutionMd: 'Gồm Ethanal và Propanone (Methanal không có nhóm $\\ce{CH3-CO-}$): có **2** chất.',
              },
              {
                id: 'g11-hoa-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khử hoàn toàn $0{,}2\\text{ mol}$ Propanone ($\\ce{CH3COCH3}$) bằng $\\ce{LiAlH4}$ thu được bao nhiêu gam Propan-2-ol ($\\ce{C3H7OH}, M = 60$)?',
                hintMd: 'Tỉ lệ mol $1:1$: $n_{\\text{alcohol}} = 0{,}2\\text{ mol}$.',
                expectedAnswer: '12',
                solutionMd: '$m = 0{,}2\\cdot 60 = \\mathbf{12}\\text{ g}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Soi tỉ lệ $n_{\\ce{Ag}} / n_{\\text{aldehyde}}$',
          title: 'Nếu thấy $2 < \\frac{n_{\\ce{Ag}}}{n_{\\text{hh}}} < 4$ với hỗn hợp 2 aldehyde đơn chức $\\Rightarrow$ CHẮC CHẮN có $\\ce{HCHO}$!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đặt ẩn lập hệ phức tạp để biện luận công thức aldehyde.',
          proMd: 'Chỉ duy nhất Methanal ($\\ce{HCHO}$) trong nhóm aldehyde đơn chức cho $4\\ce{Ag}$ (tất cả aldehyde đơn chức khác đều cho $2\\ce{Ag}$)!',
          traps: [
            'Quên nhân $4$ cho $\\ce{HCHO}$ khi tính khối lượng bạc.',
            'Nhầm Ketone cũng tham gia phản ứng tráng bạc với thuốc thử Tollens.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c6-l1-q1',
            questionMd: 'Hợp chất nào sau đây **KHÔNG** tham gia phản ứng tráng bạc với thuốc thử Tollens?',
            options: ['Methanal', 'Ethanal', 'Propanal', 'Propanone'],
            correctIdx: 3,
            explainMd: 'Propanone (Acetone) là ketone nên không có phản ứng tráng bạc.',
          },
        ],
      },
      {
        id: 'g11-hoa-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Carboxylic acid & Phản ứng Ester hóa',
        titleCtst: 'Carboxylic acid · Tính acid & Hiệu suất phản ứng Ester hóa',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Cấu tạo & Tính chất vật lí:** Carboxylic acid ($\\ce{R-COOH}$) tạo liên kết hydrogen bền hơn alcohol nên có **nhiệt độ sôi cao nhất** so với alcohol, aldehyde, hydrocarbon cùng phân tử khối.',
          '**Tính acid yếu:** Làm quỳ tím hóa đỏ, tác dụng với kim loại trước H, base, oxide base và muối carbonate/hydrogencarbonate (sủi bọt khí $\\ce{CO2}$ — dùng để phân biệt với Phenol!).',
          '**Phản ứng Ester hóa (thuận nghịch):** $\\ce{R-COOH + R\'-OH <=>[H2SO4 đặc, t^\\circ] R-COOR\' + H2O}$; tách nhóm $\\ce{-OH}$ từ acid và $\\ce{-H}$ từ alcohol.',
        ],
        formulas: [
          { label: 'Phản ứng Ester hóa', latex: '$\\ce{CH3COOH + C2H5OH <=>[H2SO4 đặc, t^\\circ] CH3COOC2H5 + H2O}$', note: 'M(CH₃COOH) = 60; M(C₂H₅OH) = 46; M(CH₃COOC₂H₅) = 88' },
          { label: 'Hiệu suất Ester hóa', latex: '$H = \\frac{n_{\\text{ester thực tế}}}{n_{\\text{chất hết (min)}}} \\cdot 100\\%$', note: 'Luôn tính hiệu suất theo chất có số mol NHỎ HƠN!' },
        ],
        iupacTerms: [
          { formula: 'HCOOH', iupacName: 'Formic acid (Methanoic acid)', phonetic: '/ˈfɔːmɪk ˈæsɪd/', viName: 'Axit fomic' },
          { formula: 'CH3COOH', iupacName: 'Acetic acid (Ethanoic acid)', phonetic: '/əˈsiːtɪk ˈæsɪd/', viName: 'Axit axetic' },
          { formula: 'CH3COOC2H5', iupacName: 'Ethyl acetate', phonetic: '/ˈeθɪl ˈæsɪteɪt/', viName: 'Etyl axetat' },
        ],
        problemTypes: [
          {
            id: 'g11-hoa-c6-l2-d1',
            typeName: 'Dạng 1: Phản ứng trung hòa & Phản ứng với muối Carbonate',
            level: 'THONG_HIEU',
            methodSteps: [
              'Trung hòa đơn chức: $n_{\\ce{NaOH}} = n_{\\ce{RCOOH}}$.',
              'Với $\\ce{Na2CO3}$ dư: $\\ce{2RCOOH + Na2CO3 -> 2RCOONa + CO2 + H2O}$ ($n_{\\ce{CO2}} = \\frac{1}{2}n_{\\text{acid}}$); với $\\ce{NaHCO3}$: $n_{\\ce{CO2}} = n_{\\text{acid}}$.',
            ],
            examplePromptMd: 'Trung hòa $12\\text{ g}$ Acetic acid ($\\ce{CH3COOH}, M = 60$) cần bao nhiêu mL dung dịch $\\ce{NaOH}\\; 2\\text{ M}$?',
            exampleSolutionMd:
              '$n_{\\text{acid}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0{,}2\\text{ mol} \\Rightarrow V = \\frac{0{,}2}{2} = 0{,}1\\text{ L} = \\mathbf{100\\text{ mL}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trung hòa hoàn toàn $6\\text{ g}$ Acetic acid ($\\ce{CH3COOH}, M = 60$) cần vừa đủ bao nhiêu mL dung dịch $\\ce{NaOH}\\; 1\\text{ M}$?',
                hintMd: '$n_{\\ce{NaOH}} = n_{\\ce{CH3COOH}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '100',
                solutionMd: '$V = \\frac{0{,}1}{1} = 0{,}1\\text{ L} = \\mathbf{100}\\text{ mL}$.',
              },
              {
                id: 'g11-hoa-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $12\\text{ g}$ Acetic acid ($M = 60$) tác dụng với dung dịch $\\ce{Na2CO3}$ dư. Tính thể tích khí $\\ce{CO2}$ thu được ở đkc ($24{,}79\\text{ L/mol}$, đơn vị L).',
                hintMd: '$n_{\\text{acid}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '2,479',
                solutionMd: '$V_{\\ce{CO2}} = 0{,}1\\cdot 24{,}79 = \\mathbf{2{,}479}\\text{ L}$.',
              },
            ],
          },
          {
            id: 'g11-hoa-c6-l2-d2',
            typeName: 'Dạng 2: Bài toán hiệu suất phản ứng Ester hóa',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $n_{\\text{acid}}$ và $n_{\\text{alcohol}}$, so sánh để chọn **số mol nhỏ hơn** làm mốc tính sản phẩm lí thuyết.',
              'Tính $n_{\\text{ester}} = n_{\\min}\\cdot H$ rồi nhân với $M_{\\text{ester}}$ ($M_{\\ce{CH3COOC2H5}} = 88$).',
            ],
            examplePromptMd: 'Đun $6\\text{ g}$ Acetic acid ($0{,}1\\text{ mol}$) với $6{,}9\\text{ g}$ Ethanol ($0{,}15\\text{ mol}$) có $\\ce{H2SO4}$ đặc, hiệu suất $80\\%$. Tính khối lượng Ethyl acetate thu được.',
            exampleSolutionMd:
              '$n_{\\text{acid}} = 0{,}1 < n_{\\text{alcohol}} = 0{,}15 \\Rightarrow$ tính theo acid.\n$n_{\\text{ester}} = 0{,}1\\cdot 80\\% = 0{,}08\\text{ mol} \\Rightarrow m = 0{,}08\\cdot 88 = \\mathbf{7{,}04\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g11-hoa-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Đun nóng $12\\text{ g}$ Acetic acid ($M = 60$) với $13{,}8\\text{ g}$ Ethanol ($M = 46$), xúc tác $\\ce{H2SO4}$ đặc, hiệu suất $H = 75\\%$. Tính khối lượng Ethyl acetate ($M = 88$) thu được (g).',
                hintMd: '$n_{\\text{acid}} = 0{,}2 < n_{\\text{ethanol}} = 0{,}3 \\Rightarrow n_{\\text{ester}} = 0{,}2\\cdot 0{,}75 = 0{,}15\\text{ mol}$.',
                expectedAnswer: '13,2',
                solutionMd: '$m_{\\text{ester}} = 0{,}15\\cdot 88 = \\mathbf{13{,}2}\\text{ g}$.',
              },
              {
                id: 'g11-hoa-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đun nóng $6\\text{ g}$ Acetic acid ($M = 60$) với $4{,}6\\text{ g}$ Ethanol ($M = 46$) thu được $5{,}28\\text{ g}$ Ethyl acetate ($M = 88$). Tính hiệu suất phản ứng ester hóa (%).',
                hintMd: '$n_{\\text{acid}} = n_{\\text{ethanol}} = 0{,}1\\text{ mol}$; $n_{\\text{ester}} = 5{,}28/88 = 0{,}06\\text{ mol}$.',
                expectedAnswer: '60',
                solutionMd: '$H = \\frac{0{,}06}{0{,}1}\\cdot 100\\% = \\mathbf{60}\\%$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Vai trò kép của $\\ce{H2SO4}$ đặc & Thứ tự nhiệt độ sôi',
          title: '$\\ce{H2SO4}$ đặc vừa làm **xúc tác**, vừa **hút nước** để đẩy cân bằng tạo nhiều Ester!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Nhớ rời rạc vai trò xúc tác và nguyên lí Le Chatelier.',
          proMd: 'Thứ tự nhiệt độ sôi tăng dần (cùng M): $\\text{Hydrocarbon} < \\text{Aldehyde/Ketone} < \\text{Alcohol} < \\text{Carboxylic acid}$. Riêng Formic acid ($\\ce{HCOOH}$) vừa có tính acid vừa **tráng bạc được** (vì chứa đầu $\\ce{-CHO}$)!',
          traps: [
            'Tính hiệu suất ester hóa theo chất dư thay vì chất có số mol nhỏ hơn.',
            'Quên Formic acid ($\\ce{HCOOH}$) tham gia được phản ứng tráng bạc Tollens!',
          ],
        },
        quickChecks: [
          {
            id: 'g11-hoa-c6-l2-q1',
            questionMd: 'Sắp xếp nhiệt độ sôi tăng dần của 3 chất: $\\ce{CH3CHO}$, $\\ce{C2H5OH}$, $\\ce{CH3COOH}$:',
            options: [
              '$\\ce{C2H5OH} < \\ce{CH3CHO} < \\ce{CH3COOH}$',
              '$\\ce{CH3CHO} < \\ce{C2H5OH} < \\ce{CH3COOH}$',
              '$\\ce{CH3COOH} < \\ce{C2H5OH} < \\ce{CH3CHO}$',
              '$\\ce{CH3CHO} < \\ce{CH3COOH} < \\ce{C2H5OH}$',
            ],
            correctIdx: 1,
            explainMd: 'Ethanal không tạo liên kết hydrogen liên phân tử; Ethanol có liên kết hydrogen; Acetic acid có liên kết hydrogen dạng dimer bền nhất.',
          },
        ],
      },
    ],
  },
]
