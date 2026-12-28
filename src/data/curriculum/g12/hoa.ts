import type { CurriculumChapter } from '@/types/curriculum'

export const G12_HOA_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g12-hoa-c1',
    grade: 12,
    semester: 1,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Ester – Lipid',
    titleCtst: 'Ester – Lipid',
    ctstRef: 'Chương 1 · CTST Hóa học 12',
    lessons: [
      {
        id: 'les-hoa-iupac-ir',
        lessonNumber: 1,
        titleKntt: 'Ester: Danh pháp IUPAC, Đọc phổ IR/MS & Phản ứng xà phòng hóa',
        titleCtst: 'Ester: Cấu tạo, danh pháp, phổ IR & Tính chất hóa học',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Danh pháp IUPAC Ester $\\ce{RCOOR\'}$:** Tên gốc $\\ce{R\'}$ (alkyl) + tên gốc acid đổi đuôi *-ic* $\\to$ *-ate* (vd: $\\ce{CH3COOC2H5}$ là *Ethyl acetate* / *Ethyl ethanoate*).',
          '**Đọc phổ IR nhận diện Ester:** Có peak nhọn, mạnh ở vùng $1750 - 1715\\text{ cm}^{-1}$ ($\\ce{C=O}$) và **KHÔNG** có dải tù rộng vùng $3600 - 3200\\text{ cm}^{-1}$ (khác alcohol/carboxylic acid).',
          '**Xà phòng hóa Ester:** Ester thường phản ứng $\\ce{NaOH}$ tỉ lệ $1:1$; riêng **Ester của Phenol ($\\ce{RCOOC6H4R\'}$)** phản ứng tỉ lệ **$1:2$** tạo $2$ muối + $\\ce{H2O}$!',
        ],
        formulas: [
          {
            label: 'Công thức chung & Phản ứng xà phòng hóa',
            latex: '$\\ce{RCOOR\' + NaOH ->[t^\\circ] RCOONa + R\'OH}$',
            note: 'Ester no, đơn chức, mạch hở: $\\ce{C_nH_{2n}O2}$ ($n \\ge 2$); số đồng phân ester $= 2^{n-2}$ ($n \\le 4$)',
          },
          {
            label: 'Ester của Phenol (Bẫy tỉ lệ 1:2)',
            latex: '$\\ce{RCOOC6H5 + 2NaOH ->[t^\\circ] RCOONa + C6H5ONa + H2O}$',
            note: 'Sinh ra $2$ muối và nước (KHÔNG sinh alcohol!)',
          },
        ],
        iupacTerms: [
          { formula: 'CH3COOC2H5', iupacName: 'Ethyl acetate', phonetic: '/ˈeθ.ɪl ˈæs.ɪ.teɪt/', viName: 'Ethyl acetate (mùi sơn móng tay)' },
          { formula: 'HCOOCH3', iupacName: 'Methyl formate', phonetic: '/ˈmeθ.ɪl ˈfɔː.meɪt/', viName: 'Methyl formate (tráng bạc)' },
          { formula: 'CH3COOCH2CH2CH(CH3)2', iupacName: 'Isoamyl acetate', phonetic: '/ˌaɪ.soʊˈæm.ɪl ˈæs.ɪ.teɪt/', viName: 'Isoamyl acetate (mùi chuối chín)' },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c1-l1-d1',
            typeName: 'Dạng 1: Gọi tên IUPAC, đếm đồng phân Ester & Đọc phổ IR – MS',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc đỉnh ion phân tử $[M^+]$ có $m/z$ lớn nhất trên phổ MS để chốt phân tử khối $M$.',
              'Kiểm tra phổ IR: có $\\ce{C=O}$ ($\\sim 1730\\text{ cm}^{-1}$) + không có $\\ce{-OH}$ ($\\sim 3300\\text{ cm}^{-1}$) $\\Rightarrow$ chốt Ester.',
            ],
            examplePromptMd: 'Hợp chất hữu cơ $X$ có phổ MS cho peak ion phân tử $[M^+] = 88$ và phổ IR có peak mạnh ở $1740\\text{ cm}^{-1}$, không có hấp thụ vùng $3200-3600\\text{ cm}^{-1}$. Tìm công thức phân tử và số đồng phân ester của $X$.',
            exampleSolutionMd:
              'Ester no, đơn chức, mạch hở có $14n + 32 = 88 \\Leftrightarrow n = 4 \\Rightarrow \\ce{C4H8O2}$.\nSố đồng phân ester $= 2^{4-2} = \\mathbf{4}$ đồng phân (gồm $2$ gốc formate, $1$ acetate, $1$ propionate).',
            practiceItems: [
              {
                id: 'g12-hoa-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phân tử khối của Methyl propionate ($\\ce{C2H5COOCH3}$) bằng bao nhiêu amu?',
                hintMd: 'Công thức phân tử là $\\ce{C4H8O2}$: $4\\cdot 12 + 8 + 32$.',
                expectedAnswer: '88',
                solutionMd: '$M(\\ce{C4H8O2}) = 48 + 8 + 32 = \\mathbf{88}$.',
              },
              {
                id: 'g12-hoa-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đun nóng $17{,}6\\text{ g}$ Ethyl acetate với $300\\text{ mL}$ dung dịch $\\ce{NaOH}$ $1\\text{ M}$ (vừa đủ/dư) rồi cô cạn thu được bao nhiêu gam chất rắn khan?',
                hintMd: '$n_{\\text{ester}} = 17{,}6 / 88 = 0{,}2\\text{ mol}$; $n_{\\ce{NaOH}} = 0{,}3\\text{ mol}$ (dư $0{,}1\\text{ mol}$). Chất rắn gồm $0{,}2\\text{ mol }\\ce{CH3COONa}$ + $0{,}1\\text{ mol }\\ce{NaOH}$ dư!',
                expectedAnswer: '20.4',
                solutionMd: '$m_{\\text{rắn}} = 0{,}2 \\cdot 82 + 0{,}1 \\cdot 40 = 16{,}4 + 4 = \\mathbf{20{,}4\\text{ g}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c1-l1-d2',
            typeName: 'Dạng 2: Hiệu suất phản ứng Ester hóa (Acid + Alcohol)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính số mol acid và alcohol, chọn chất **hết** (mol nhỏ hơn) để tính hiệu suất $H\\%$.',
              'Nhớ $m_{\\text{ester thực tế}} = n_{\\text{chất hết}} \\cdot M_{\\text{ester}} \\cdot \\frac{H}{100}$.',
            ],
            examplePromptMd: 'Đun $12\\text{ g}$ Acetic acid ($M=60$) với $13{,}8\\text{ g}$ Ethanol ($M=46$), xúc tác $\\ce{H2SO4}$ đặc, hiệu suất $75\\%$. Tính khối lượng Ethyl acetate thu được.',
            exampleSolutionMd:
              '$n_{\\text{acid}} = 0{,}2\\text{ mol}$; $n_{\\text{alcohol}} = 0{,}3\\text{ mol} \\Rightarrow$ tính theo acid ($0{,}2\\text{ mol}$).\n$m_{\\text{ester}} = 0{,}2 \\cdot 88 \\cdot 0{,}75 = \\mathbf{13{,}2\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Đun $6\\text{ g}$ Acetic acid với $6\\text{ g}$ Ethanol (xúc tác $\\ce{H2SO4}$ đặc) thu được $5{,}28\\text{ g}$ Ethyl acetate. Hiệu suất phản ứng bằng bao nhiêu phần trăm?',
                hintMd: '$n_{\\text{acid}} = 0{,}1\\text{ mol} < n_{\\text{alcohol}} = 0{,}13\\text{ mol}$; $n_{\\text{ester}} = 5{,}28 / 88 = 0{,}06\\text{ mol}$.',
                expectedAnswer: '60',
                solutionMd: '$H = \\frac{0{,}06}{0{,}1} \\cdot 100\\% = \\mathbf{60\\%}$.',
              },
              {
                id: 'g12-hoa-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Đun $13{,}6\\text{ g}$ Phenyl acetate ($\\ce{CH3COOC6H5}$, $M=136$) với $250\\text{ mL}$ $\\ce{NaOH}$ $1\\text{ M}$ đến phản ứng hoàn toàn, cô cạn dung dịch thu được bao nhiêu gam chất rắn khan?',
                hintMd: 'Ester của Phenol! $n_{\\text{ester}} = 0{,}1\\text{ mol}$ ăn $0{,}2\\text{ mol }\\ce{NaOH}$, dư $0{,}05\\text{ mol }\\ce{NaOH}$, sinh $0{,}1\\text{ mol }\\ce{H2O}$ bay hơi. Dùng BTKL: $m_{\\text{rắn}} = 13{,}6 + 0{,}25\\cdot 40 - 0{,}1\\cdot 18$.',
                expectedAnswer: '21.8',
                solutionMd: 'BTKL: $m_{\\text{rắn}} = 13{,}6 + 10 - 1{,}8 = \\mathbf{21{,}8\\text{ g}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BTKL CÔ CẠN 20s',
          title: 'Dùng Bảo toàn khối lượng tính chất rắn khan không lo sót $\\ce{NaOH}$ dư',
          standardTime: '2 phút 30 giây',
          proTime: '30 giây',
          standardMd: 'Tính từng muối riêng rồi cộng thêm $\\ce{NaOH}$ dư, rất dễ quên cộng kiềm dư.',
          proMd: 'Áp thẳng: **$m_{\\text{rắn khan}} = m_{\\text{ester}} + m_{\\ce{NaOH}\\text{ ban đầu}} - m_{\\text{alcohol (hoặc }\\ce{H2O})\\text{ bay hơi}}$**!',
          traps: [
            'Bẫy quên cộng $\\ce{NaOH}$ dư khi đề hỏi **"khối lượng chất rắn khan"** (khác với **"khối lượng muối"**)!',
            'Bẫy Ester của Phenol $\\ce{RCOOC6H5}$ tốn **$2\\ce{NaOH}$** và sinh $\\ce{H2O}$, không sinh alcohol!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c1-l1-qc1',
            questionMd: 'Ester nào sau đây có khả năng tham gia phản ứng tráng bạc với thuốc thử Tollens?',
            options: ['Methyl acetate', 'Ethyl formate', 'Methyl propionate', 'Phenyl acetate'],
            correctIdx: 1,
            explainMd: 'Ester của Formic acid có dạng $\\ce{HCOOR\'}$ chứa nhóm $\\ce{-CHO}$ nên tráng bạc được.',
          },
        ],
      },
      {
        id: 'g12-hoa-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Lipid – Chất béo · Xà phòng & Chất giặt rửa tổng hợp',
        titleCtst: 'Lipid – Chất béo & Xà phòng, chất giặt rửa',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Chất béo (Triglyceride):** Triester của Glycerol ($\\ce{C3H5(OH)3}$) với các acid béo mạch dài không phân nhánh (chẵn C: $16, 18$): Palmitic ($\\ce{C15H31COOH}$), Stearic ($\\ce{C17H35COOH}$), Oleic ($\\ce{C17H33COOH}$), Linoleic ($\\ce{C17H31COOH}$).',
          '**Tính chất:** Chất béo lỏng (dầu thực vật) chứa nhiều gốc **không no** $\\xrightarrow{+\\ce{H2},\\text{ Ni}, t^\\circ}$ chất béo rắn (bơ nhân tạo); thủy phân trong $\\ce{NaOH}$ (tỉ lệ **$1:3$**) tạo xà phòng + Glycerol.',
          '**Xà phòng vs Chất giặt rửa tổng hợp:** Xà phòng ($\\ce{RCOONa}$) mất tác dụng trong **nước cứng** (tạo kết tủa với $\\ce{Ca^{2+}, Mg^{2+}}$); chất giặt rửa tổng hợp ($\\ce{R-OSO3Na}$) dùng tốt cả trong nước cứng!',
        ],
        formulas: [
          {
            label: 'Xà phòng hóa chất béo (Tỉ lệ 1:3)',
            latex: '$\\ce{(RCOO)3C3H5 + 3NaOH ->[t^\\circ] 3RCOONa + C3H5(OH)3}$',
            note: 'Luôn nhớ $n_{\\ce{NaOH}} = 3n_{\\text{chất béo}} = 3n_{\\text{glycerol}}$; $M_{\\text{glycerol}} = 92$',
          },
          {
            label: 'Phân tử khối 4 chất béo chuẩn',
            latex: '$\\text{Tripalmitin } 806;\\quad \\text{Tristearin } 890;\\quad \\text{Triolein } 884;\\quad \\text{Trilinolein } 878$',
            note: 'Mỗi nối đôi $\\ce{C=C}$ trong $1$ gốc acid làm giảm $6\\text{ amu}$ cho cả phân tử!',
          },
        ],
        iupacTerms: [
          { formula: 'C3H5(OH)3', iupacName: 'Glycerol', phonetic: '/ˈɡlɪs.ə.rɒl/', viName: 'Glycerol (Propane-1,2,3-triol)' },
          { formula: '(C17H35COO)3C3H5', iupacName: 'Tristearin', phonetic: '/traɪˈstɪə.rɪn/', viName: 'Tristearin (chất béo no, rắn)' },
          { formula: '(C17H33COO)3C3H5', iupacName: 'Triolein', phonetic: '/traɪˈoʊ.li.ɪn/', viName: 'Triolein (chất béo không no, lỏng)' },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c1-l2-d1',
            typeName: 'Dạng 1: Tính khối lượng xà phòng & Glycerol từ phản ứng xà phòng hóa chất béo',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $n_{\\text{chất béo}}$ hoặc $n_{\\text{glycerol}} = n_{\\ce{NaOH}} / 3$.',
              'Dùng BTKL: $m_{\\text{chất béo}} + m_{\\ce{NaOH}} = m_{\\text{muối (xà phòng)}} + m_{\\text{glycerol}}$.',
            ],
            examplePromptMd: 'Thủy phân hoàn toàn $8{,}9\\text{ g}$ Tristearin ($M = 890$) trong dung dịch $\\ce{NaOH}$ vừa đủ. Tính khối lượng muối Sodium stearate thu được.',
            exampleSolutionMd:
              '$n_{\\text{Tristearin}} = 0{,}01\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0{,}03\\text{ mol};\\; n_{\\text{glycerol}} = 0{,}01\\text{ mol}$.\nBTKL: $m_{\\text{muối}} = 8{,}9 + 0{,}03\\cdot 40 - 0{,}01\\cdot 92 = 8{,}9 + 1{,}2 - 0{,}92 = \\mathbf{9{,}18\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xà phòng hóa hoàn toàn $17{,}68\\text{ g}$ Triolein ($M = 884$) bằng $\\ce{NaOH}$ vừa đủ thu được bao nhiêu gam Glycerol?',
                hintMd: '$n_{\\text{Triolein}} = 17{,}68 / 884 = 0{,}02\\text{ mol} = n_{\\text{glycerol}}$. Nhân $92$.',
                expectedAnswer: '1.84',
                solutionMd: '$m_{\\text{glycerol}} = 0{,}02 \\cdot 92 = \\mathbf{1{,}84\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ $890\\text{ kg}$ Tristearin nguyên chất sản xuất được bao nhiêu kg bánh xà phòng chứa $75\\%$ muối Sodium stearate (hiệu suất phản ứng $100\\%$)?',
                hintMd: '$m_{\\text{muối}} = 918\\text{ kg}$ (gấp $1000\\times$ ví dụ). Khối lượng bánh xà phòng $= 918 / 0{,}75$.',
                expectedAnswer: '1224',
                solutionMd: '$m_{\\text{muối}} = 3\\cdot 306 = 918\\text{ kg} \\Rightarrow m_{\\text{xà phòng}} = \\frac{918}{0{,}75} = \\mathbf{1224\\text{ kg}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c1-l2-d2',
            typeName: 'Dạng 2: Chỉ số acid, Chỉ số xà phòng hóa & Hydrogen hóa chất béo',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chất béo lỏng chứa $k$ liên kết $\\ce{C=C}$ cộng tối đa $k$ mol $\\ce{H2}$ (hoặc $\\ce{Br2}$).',
              'Với hỗn hợp chất béo + acid béo tự do: $n_{\\ce{KOH}} = 3n_{\\text{chất béo}} + n_{\\text{acid tự do}}$.',
            ],
            examplePromptMd: 'Hydrogen hóa hoàn toàn $8{,}84\\text{ g}$ Triolein cần bao nhiêu lít khí $\\ce{H2}$ ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số thập phân)?',
            exampleSolutionMd:
              'Triolein có $3$ liên kết $\\ce{C=C}$ $\\Rightarrow n_{\\ce{H2}} = 3\\cdot\\frac{8{,}84}{884} = 0{,}03\\text{ mol}$.\n$V_{\\ce{H2}} = 0{,}03 \\cdot 24{,}79 = 0{,}7437 \\approx \\mathbf{0{,}74\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cần tối thiểu bao nhiêu mol $\\ce{Br2}$ để phản ứng hết với $0{,}05\\text{ mol}$ Trilinolein ($\\ce{(C17H31COO)3C3H5}$)?',
                hintMd: 'Mỗi gốc Linoleic có $2$ nối đôi $\\ce{C=C}$, cả phân tử có $6$ nối đôi $\\ce{C=C}$.',
                expectedAnswer: '0.3',
                solutionMd: '$n_{\\ce{Br2}} = 6 \\cdot 0{,}05 = \\mathbf{0{,}3\\text{ mol}}$.',
              },
              {
                id: 'g12-hoa-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Xà phòng hóa hoàn toàn $m\\text{ g}$ một triglyceride $X$ bằng $\\ce{NaOH}$ vừa đủ thu được $9{,}2\\text{ g}$ Glycerol và $91{,}2\\text{ g}$ muối khan. Tính giá trị của $m$.',
                hintMd: '$n_{\\text{glycerol}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0{,}3\\text{ mol}$. Dùng BTKL: $m = 91{,}2 + 9{,}2 - 0{,}3\\cdot 40$.',
                expectedAnswer: '88.4',
                solutionMd: '$m = 91{,}2 + 9{,}2 - 12 = \\mathbf{88{,}4\\text{ g}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TĂNG GIẢM +28g',
          title: 'Quy đổi nhanh khối lượng muối từ chất béo: $m_{\\text{muối}} = m_{\\text{chất béo}} + 28 n_{\\text{chất béo}}$!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Tính riêng $m_{\\ce{NaOH}}$ rồi trừ $m_{\\text{glycerol}}$ qua nhiều phép nhân.',
          proMd: 'Khi dùng $\\ce{NaOH}$: thay nhóm $\\ce{C3H5}$ ($41$) bằng $3\\ce{Na}$ ($69$) làm tăng đúng **+$28\\text{ g/mol}$**! Khi dùng $\\ce{KOH}$ tăng **+$76\\text{ g/mol}$**!',
          traps: [
            'Bẫy nhớ sai công thức **Omega-3** (nối đôi đầu tiên ở C số 3 tính từ đuôi $\\ce{-CH3}$, như $\\alpha$-linolenic acid) và **Omega-6** (linoleic acid)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c1-l2-qc1',
            questionMd: 'Chất béo nào sau đây tồn tại ở trạng thái lỏng ở điều kiện thường?',
            options: ['Tristearin', 'Tripalmitin', 'Triolein', 'Stearic acid'],
            correctIdx: 2,
            explainMd: 'Triolein chứa các gốc acid béo không no ($\\ce{C17H33COO-}$) nên là chất lỏng ở điều kiện thường.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g12-hoa-c2',
    grade: 12,
    semester: 1,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 2,
    titleKntt: 'Carbohydrate',
    titleCtst: 'Carbohydrate',
    ctstRef: 'Chương 2 · CTST Hóa học 12',
    lessons: [
      {
        id: 'g12-hoa-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Glucose & Fructose (Monosaccharide)',
        titleCtst: 'Giới thiệu Carbohydrate · Glucose và Fructose',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Đồng phân $\\ce{C6H12O6}$ ($M=180$):** Glucose là polyhydroxy aldehyde (chủ yếu tồn tại dạng vòng $6$ cạnh $\\alpha/\\beta$); Fructose là polyhydroxy ketone (chủ yếu dạng vòng $5$ cạnh).',
          '**Điểm chung:** Đều hòa tan $\\ce{Cu(OH)2}$ tạo dung dịch xanh lam; đều **tráng bạc ($1\\to 2\\ce{Ag}$)** trong môi trường kiềm (vì Fructose chuyển hóa thành Glucose trong môi trường $\\ce{OH^-}$!).',
          '**Cách phân biệt duy nhất:** Dùng **nước Bromine ($\\ce{Br2}$)** — chỉ **Glucose** làm mất màu nước $\\ce{Br2}$ (tạo Gluconic acid), Fructose **KHÔNG**!',
        ],
        formulas: [
          {
            label: 'Tráng bạc & Lên men Ethanol',
            latex: '$\\ce{C6H12O6 ->[\\text{Tollens}] 2Ag v};\\qquad \\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$',
            note: 'Chú ý cả Glucose và Fructose đều tráng ra $2\\ce{Ag}$; riêng lên men rượu cho $2\\ce{CO2}$',
          },
          {
            label: 'Phản ứng riêng của nhóm -OH hemiacetal (mới GDPT 2018)',
            latex: '$\\ce{Glucose + CH3OH ->[HCl\\text{ khan}] Methyl glucoside + H2O}$',
            note: 'Chứng minh Glucose có cấu tạo mạch vòng chứa nhóm $\\ce{-OH}$ hemiacetal ở C1!',
          },
        ],
        iupacTerms: [
          { formula: 'C6H12O6', iupacName: 'Glucose', phonetic: '/ˈɡluː.koʊs/', viName: 'Glucose (đường nho, đường huyết)' },
          { formula: 'C6H12O6', iupacName: 'Fructose', phonetic: '/ˈfrʌk.toʊs/', viName: 'Fructose (đường mật ong)' },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c2-l1-d1',
            typeName: 'Dạng 1: Phản ứng tráng bạc & Phân biệt Glucose – Fructose',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $n_{\\text{Glu/Fru}} = m / 180$.',
              'Áp dụng tỉ lệ $n_{\\ce{Ag}} = 2 n_{\\text{Glu/Fru}}$ (nhớ nhân hiệu suất nếu có).',
            ],
            examplePromptMd: 'Cho $9\\text{ g}$ Glucose tác dụng với lượng dư thuốc thử Tollens (hiệu suất $80\\%$). Tính khối lượng Silver ($\\ce{Ag}$, $M=108$) thu được.',
            exampleSolutionMd:
              '$n_{\\text{Glu}} = \\frac{9}{180} = 0{,}05\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 2 \\cdot 0{,}05 \\cdot 0{,}8 = 0{,}08\\text{ mol}$.\n$m_{\\ce{Ag}} = 0{,}08 \\cdot 108 = \\mathbf{8{,}64\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tráng bạc hoàn toàn $18\\text{ g}$ hỗn hợp gồm Glucose và Fructose bằng thuốc thử Tollens dư thu được bao nhiêu gam $\\ce{Ag}$?',
                hintMd: 'Cả hai đều có $M = 180$ và đều sinh $2\\ce{Ag}$ nên tổng mol $= 18 / 180 = 0{,}1\\text{ mol}$.',
                expectedAnswer: '21.6',
                solutionMd: '$n_{\\ce{Ag}} = 2 \\cdot 0{,}1 = 0{,}2\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0{,}2 \\cdot 108 = \\mathbf{21{,}6\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $36\\text{ g}$ hỗn hợp Glucose và Fructose tác dụng với nước $\\ce{Br2}$ dư thấy có $0{,}15\\text{ mol}$ $\\ce{Br2}$ phản ứng. Phần trăm khối lượng của Fructose trong hỗn hợp bằng bao nhiêu phần trăm?',
                hintMd: 'Chỉ Glucose phản ứng $\\ce{Br2}$ theo tỉ lệ $1:1 \\Rightarrow n_{\\text{Glu}} = 0{,}15\\text{ mol}$ ($27\\text{ g}$).',
                expectedAnswer: '25',
                solutionMd: '$m_{\\text{Fru}} = 36 - 27 = 9\\text{ g} \\Rightarrow \\%m_{\\text{Fru}} = \\frac{9}{36}\\cdot 100\\% = \\mathbf{25\\%}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c2-l1-d2',
            typeName: 'Dạng 2: Bài toán lên men Glucose tạo Ethanol & Hấp thụ $\\ce{CO2}$ vào kiềm',
            level: 'VAN_DUNG',
            methodSteps: [
              'Sơ đồ: $\\ce{C6H12O6} \\to 2\\ce{C2H5OH} + 2\\ce{CO2}$.',
              'Nếu dẫn $\\ce{CO2}$ vào $\\ce{Ca(OH)2}$ dư thì $n_{\\ce{CaCO3}} = n_{\\ce{CO2}}$.',
            ],
            examplePromptMd: 'Lên men $90\\text{ g}$ Glucose với hiệu suất $80\\%$, dẫn toàn bộ $\\ce{CO2}$ vào dung dịch $\\ce{Ca(OH)2}$ dư thu được bao nhiêu gam kết tủa?',
            exampleSolutionMd:
              '$n_{\\text{Glu}} = 0{,}5\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 2 \\cdot 0{,}5 \\cdot 0{,}8 = 0{,}8\\text{ mol} = n_{\\ce{CaCO3}}$.\n$m_{\\ce{CaCO3}} = 0{,}8 \\cdot 100 = \\mathbf{80\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lên men $45\\text{ g}$ Glucose với hiệu suất $60\\%$ thu được bao nhiêu gam Ethanol ($M=46$)?',
                hintMd: '$n_{\\text{Glu}} = 0{,}25\\text{ mol} \\Rightarrow n_{\\text{Ethanol}} = 2 \\cdot 0{,}25 \\cdot 0{,}6 = 0{,}3\\text{ mol}$.',
                expectedAnswer: '13.8',
                solutionMd: '$m_{\\text{Ethanol}} = 0{,}3 \\cdot 46 = \\mathbf{13{,}8\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Lên men $m\\text{ g}$ Glucose với hiệu suất $75\\%$ thu được $24{,}79\\text{ L}$ khí $\\ce{CO2}$ ở đkc. Tính giá trị của $m$.',
                hintMd: '$n_{\\ce{CO2}} = 1\\text{ mol} \\Rightarrow n_{\\text{Glu phản ứng}} = 0{,}5\\text{ mol}$. Chia hiệu suất $0{,}75$ để tính $m$ ban đầu!',
                expectedAnswer: '120',
                solutionMd: '$n_{\\text{Glu ban đầu}} = \\frac{0{,}5}{0{,}75} = \\frac{2}{3}\\text{ mol} \\Rightarrow m = \\frac{2}{3} \\cdot 180 = \\mathbf{120\\text{ g}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC HỖN HỢP 180',
          title: 'Gộp Glucose & Fructose thành 1 chất khi tráng bạc hoặc đốt cháy',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Đặt 2 ẩn $x, y$ cho Glucose và Fructose dẫn đến thiếu phương trình.',
          proMd: 'Cả hai đều có công thức $\\ce{C6H12O6}$ ($M = 180$) và đều tạo **$2\\ce{Ag}$** nên khi tráng bạc hay đốt cháy chỉ cần gộp chung 1 mol tổng; chỉ tách riêng khi gặp **nước $\\ce{Br2}$**!',
          traps: [
            'Bẫy nói "Fructose không tráng bạc vì là ketone" — **SAI**! Trong môi trường kiềm của thuốc thử Tollens, Fructose đồng phân hóa sang Glucose nên vẫn tráng bạc bình thường!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c2-l1-qc1',
            questionMd: 'Thuốc thử duy nhất dùng để phân biệt dung dịch Glucose và dung dịch Fructose là:',
            options: ['$\\ce{Cu(OH)2}/\\ce{OH^-}$', 'Thuốc thử Tollens', 'Nước Bromine ($\\ce{Br2}$)', 'Kim loại Sodium ($\\ce{Na}$)'],
            correctIdx: 2,
            explainMd: 'Chỉ Glucose có nhóm $\\ce{-CHO}$ bị oxi hóa làm mất màu nước $\\ce{Br2}$; Fructose không phản ứng.',
          },
        ],
      },
      {
        id: 'g12-hoa-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Saccharose – Maltose & Tinh bột – Cellulose',
        titleCtst: 'Saccharose, Maltose, Tinh bột và Cellulose',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Disaccharide $\\ce{C12H22O11}$ ($M=342$):** **Saccharose** ($\\alpha$-glucose + $\\beta$-fructose qua liên kết $\\alpha$-1,2-glycoside) **KHÔNG** mở vòng nên **KHÔNG tráng bạc**; **Maltose** ($2$ $\\alpha$-glucose qua $\\alpha$-1,4) còn nhóm $\\ce{-OH}$ hemiacetal nên **CÓ tráng bạc**!',
          '**Polysaccharide $\\ce{(C6H10O5)_n}$ ($M = 162n$):** **Tinh bột** gồm amylose (không nhánh, xoắn) + amylopectin (phân nhánh), nhuộm xanh tím với $\\ce{I2}$; **Cellulose** ($\\beta$-glucose, không nhánh), phản ứng với $\\ce{HNO3}$ đặc tạo **Cellulose trinitrate** (thuốc súng không khói, $M = 297n$).',
          '**Thủy phân toàn bộ chuỗi:** $1$ mol Saccharose $\\xrightarrow{\\ce{H^+}}$ $1$ Glu + $1$ Fru $\\xrightarrow{\\text{Tollens}}$ **$4\\ce{Ag}$**!',
        ],
        formulas: [
          {
            label: 'Sơ đồ sản xuất Ethanol từ Tinh bột',
            latex: '$\\ce{(C6H10O5)_n ->[+H2O] nC6H12O6 ->[\\text{lên men}] 2nC2H5OH + 2nCO2}$',
            note: 'Cứ $162\\text{ g}$ tinh bột $\\to 2\\cdot 46 = 92\\text{ g}$ Ethanol (nhớ nhân hiệu suất từng chặng!)',
          },
          {
            label: 'Điều chế Cellulose trinitrate',
            latex: '$\\ce{[C6H7O2(OH)3]_n + 3nHNO3 ->[H2SO4\\text{ đặc}] [C6H7O2(ONO2)3]_n + 3nH2O}$',
            note: '$162\\text{ g}$ Cellulose $\\to 297\\text{ g}$ Cellulose trinitrate',
          },
        ],
        iupacTerms: [
          { formula: 'C12H22O11', iupacName: 'Saccharose (Sucrose)', phonetic: '/ˈsuː.kroʊs/', viName: 'Saccharose (đường mía)' },
          { formula: '[C6H7O2(ONO2)3]n', iupacName: 'Cellulose trinitrate', phonetic: '/ˈsel.jʊ.loʊs traɪˈnaɪ.treɪt/', viName: 'Cellulose trinitrate (thuốc súng không khói)' },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c2-l2-d1',
            typeName: 'Dạng 1: Thủy phân Saccharose/Tinh bột rồi tráng bạc (Nhớ bẫy tỉ lệ 1:4)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Saccharose ban đầu không tráng bạc; sau thủy phân $1\\text{ mol}$ tạo $1$ Glu + $1$ Fru nên tráng ra $4\\text{ mol }\\ce{Ag}$.',
              'Nhân hiệu suất thủy phân nếu đề cho $H < 100\\%$.',
            ],
            examplePromptMd: 'Thủy phân hoàn toàn $34{,}2\\text{ g}$ Saccharose ($M=342$) trong môi trường acid, trung hòa rồi cho toàn bộ sản phẩm tráng bạc với thuốc thử Tollens dư. Tính khối lượng $\\ce{Ag}$ thu được.',
            exampleSolutionMd:
              '$n_{\\text{Saccharose}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 4 \\cdot 0{,}1 = 0{,}4\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = 0{,}4 \\cdot 108 = \\mathbf{43{,}2\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Thủy phân $17{,}1\\text{ g}$ Saccharose với hiệu suất $80\\%$, sau đó cho toàn bộ dung dịch sau phản ứng tráng bạc hoàn toàn thu được bao nhiêu gam $\\ce{Ag}$?',
                hintMd: '$n_{\\text{Sac phản ứng}} = 0{,}05 \\cdot 0{,}8 = 0{,}04\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 4 \\cdot 0{,}04$.',
                expectedAnswer: '17.28',
                solutionMd: '$m_{\\ce{Ag}} = 0{,}16 \\cdot 108 = \\mathbf{17{,}28\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ $16{,}2\\text{ kg}$ Cellulose tác dụng với $\\ce{HNO3}$ đặc dư (hiệu suất $90\\%$) thu được bao nhiêu kg Cellulose trinitrate?',
                hintMd: 'Tỉ lệ $162\\text{ kg} \\to 297\\text{ kg}$, nhân $0{,}1$ rồi nhân hiệu suất $0{,}9$.',
                expectedAnswer: '26.73',
                solutionMd: '$m = \\frac{16{,}2}{162} \\cdot 297 \\cdot 0{,}9 = \\mathbf{26{,}73\\text{ kg}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c2-l2-d2',
            typeName: 'Dạng 2: Sản xuất Ethanol (Cồn sinh học E5) từ nguyên liệu chứa Tinh bột',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính khối lượng tinh bột nguyên chất $= m_{\\text{nguyên liệu}} \\cdot \\%\\text{tinh bột}$.',
              'Dùng sơ đồ $162 \\to 92\\text{ g}$ Ethanol; nếu hỏi thể tích cồn $d^\\circ$: $V_{\\text{cồn nguyên chất}} = \\frac{m}{D}$, rồi $V_{\\text{dd}} = \\frac{V_{\\text{nc}} \\cdot 100}{\\text{độ cồn}}$.',
            ],
            examplePromptMd: 'Từ $1\\text{ tấn}$ gạo chứa $81\\%$ tinh bột lên men thành Ethanol với hiệu suất cả quá trình $80\\%$. Tính khối lượng Ethanol thu được (kg).',
            exampleSolutionMd:
              '$m_{\\text{tinh bột}} = 810\\text{ kg} \\Rightarrow m_{\\text{Ethanol}} = \\frac{810}{162} \\cdot 92 \\cdot 0{,}8 = 5 \\cdot 92 \\cdot 0{,}8 = \\mathbf{368\\text{ kg}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cần bao nhiêu kg khoai chứa $27\\%$ tinh bột để sản xuất $92\\text{ kg}$ Ethanol với hiệu suất cả quá trình $60\\%$?',
                hintMd: 'Tính ngược từ phải sang trái: chia hiệu suất $0{,}6$ và chia độ tinh khiết $0{,}27$!',
                expectedAnswer: '1000',
                solutionMd: '$m_{\\text{khoai}} = \\frac{92}{92} \\cdot 162 \\div 0{,}6 \\div 0{,}27 = \\mathbf{1000\\text{ kg}}$.',
              },
              {
                id: 'g12-hoa-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Từ $324\\text{ kg}$ tinh bột nguyên chất điều chế được $V$ lít cồn $46^\\circ$ (hiệu suất cả quá trình $50\\%$, khối lượng riêng Ethanol nguyên chất $D = 0{,}8\\text{ g/mL}$). Tính $V$ (lít).',
                hintMd: '$m_{\\text{Ethanol}} = 2 \\cdot 92 \\cdot 0{,}5 = 92\\text{ kg} \\Rightarrow V_{\\text{nc}} = 92 / 0{,}8 = 115\\text{ L}$. Chia độ cồn $0{,}46$.',
                expectedAnswer: '250',
                solutionMd: '$V_{\\text{dd}} = \\frac{115 \\cdot 100}{46} = \\mathbf{250\\text{ lít}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TRÁI NHÂN · PHẢI CHIA',
          title: 'Xử lý bài toán hiệu suất & độ tinh khiết nhiều chặng không bao giờ ngược',
          standardTime: '2 phút 30 giây',
          proTime: '30 giây',
          standardMd: 'Đặt ẩn nhiều bước dễ nhân nhầm hiệu suất thành chia hiệu suất.',
          proMd: 'Nhớ quy tắc **Phải Nhân – Trái Chia**: tính sản phẩm (bên phải) thì **NHÂN $H$**, tính ngược nguyên liệu (bên trái) thì **CHIA $H$** (và chia luôn $\\%$ tinh khiết)!',
          traps: [
            'Bẫy nói "Cellulose tan trong nước nóng" — **SAI**! Cellulose chỉ tan trong **nước Schweizer** ($[\\ce{Cu(NH3)4}](OH)_2$).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c2-l2-qc1',
            questionMd: 'Carbohydrate nào sau đây KHÔNG tham gia phản ứng thủy phân?',
            options: ['Saccharose', 'Maltose', 'Tinh bột', 'Fructose'],
            correctIdx: 3,
            explainMd: 'Glucose và Fructose là monosaccharide nên không bị thủy phân.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 3 ====================
  {
    id: 'g12-hoa-c3',
    grade: 12,
    semester: 1,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 3,
    titleKntt: 'Hợp chất chứa Nitrogen',
    titleCtst: 'Hợp chất chứa Nitrogen',
    ctstRef: 'Chương 3 · CTST Hóa học 12',
    lessons: [
      {
        id: 'g12-hoa-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Amine (Aniline, Methylamine) & Amino acid lưỡng tính',
        titleCtst: 'Amine & Amino acid',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Amine:** Tính base: $\\text{Amine béo (làm xanh quỳ)} > \\ce{NH3} > \\text{Aniline (không đổi màu quỳ)}$. **Aniline ($\\ce{C6H5NH2}$)** tác dụng nước $\\ce{Br2}$ tạo **kết tủa trắng** 2,4,6-tribromoaniline.',
          '**Amino acid:** Hợp chất tạp chức chứa $\\ce{-NH2}$ và $\\ce{-COOH}$, tồn tại dạng **ion lưỡng cực** (rắn, dễ tan, $t^\\circ_{\\text{nc}}$ cao) và có **tính lưỡng tính** (phản ứng cả acid $\\ce{HCl}$ lẫn base $\\ce{NaOH}$).',
          '**Đổi màu quỳ tím Amino acid:** Bằng nhau (Gly, Ala, Val) $\\to$ không đổi màu; nhiều $\\ce{-NH2}$ (Lys) $\\to$ xanh; nhiều $\\ce{-COOH}$ (Glu) $\\to$ đỏ.',
        ],
        formulas: [
          {
            label: 'Phân tử khối 5 Amino acid chuẩn',
            latex: '$\\text{Gly } 75;\\quad \\text{Ala } 89;\\quad \\text{Val } 117;\\quad \\text{Lys } 146;\\quad \\text{Glu } 147$',
            note: 'Gly ($1\\text{N}-1\\text{COOH}$), Lys ($2\\text{N}-1\\text{COOH}$), Glu ($1\\text{N}-2\\text{COOH}$)',
          },
          {
            label: 'Phản ứng đặc trưng Amine + HCl (BTKL siêu nhanh)',
            latex: '$m_{\\text{muối}} = m_{\\text{amine}} + 36{,}5\\,n_{\\ce{HCl}}$',
            note: 'Tương tự với Amino acid + $\\ce{HCl}$: chỉ cộng thẳng khối lượng $\\ce{HCl}$!',
          },
        ],
        iupacTerms: [
          { formula: 'C6H5NH2', iupacName: 'Aniline', phonetic: '/ˈæn.ɪ.liːn/', viName: 'Aniline (Phenylamine)' },
          { formula: 'H2N-CH2-COOH', iupacName: 'Glycine', phonetic: '/ˈɡlaɪ.siːn/', viName: 'Glycine (Aminoethanoic acid)' },
          { formula: 'HOOC-(CH2)2-CH(NH2)-COOH', iupacName: 'Glutamic acid', phonetic: '/ɡluːˈtæm.ɪk ˈæs.ɪd/', viName: 'Glutamic acid (làm bột ngọt MSG)' },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c3-l1-d1',
            typeName: 'Dạng 1: Amine & Amino acid tác dụng với $\\ce{HCl}$ hoặc $\\ce{NaOH}$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định số nhóm $\\ce{-NH2}$ (phản ứng $\\ce{HCl}$) và số nhóm $\\ce{-COOH}$ (phản ứng $\\ce{NaOH}$).',
              'Dùng BTKL: $+\\ce{HCl}$ cộng $36{,}5\\,n$; $+\\ce{NaOH}$ cộng $22\\,n$ (thay $\\ce{H}$ bằng $\\ce{Na}$ tăng $22$).',
            ],
            examplePromptMd: 'Cho $15\\text{ g}$ Glycine ($M=75$) tác dụng hoàn toàn với dung dịch $\\ce{NaOH}$ dư. Tính khối lượng muối thu được.',
            exampleSolutionMd:
              '$n_{\\text{Gly}} = \\frac{15}{75} = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{muối}} = 15 + 0{,}2 \\cdot 22 = \\mathbf{19{,}4\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $9{,}3\\text{ g}$ Aniline ($M=93$) tác dụng hoàn toàn với dung dịch $\\ce{HCl}$ dư thu được bao nhiêu gam muối?',
                hintMd: '$n = 0{,}1\\text{ mol}$. Cộng $36{,}5\\cdot 0{,}1$.',
                expectedAnswer: '12.95',
                solutionMd: '$m_{\\text{muối}} = 9{,}3 + 3{,}65 = \\mathbf{12{,}95\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trung hòa hoàn toàn $14{,}7\\text{ g}$ Glutamic acid ($M=147$) cần vừa đủ bao nhiêu mL dung dịch $\\ce{NaOH}$ $1\\text{ M}$?',
                hintMd: 'Glutamic acid có **$2$ nhóm $\\ce{-COOH}$** nên tỉ lệ mol với $\\ce{NaOH}$ là $1:2$!',
                expectedAnswer: '200',
                solutionMd: '$n_{\\text{Glu}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0{,}2\\text{ mol} \\Rightarrow V = \\mathbf{200\\text{ mL}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c3-l1-d2',
            typeName: 'Dạng 2: Điện di Amino acid (Câu mới hot GDPT 2018) & Phản ứng nối tiếp $\\ce{HCl} \\to \\ce{NaOH}$',
            level: 'VAN_DUNG',
            methodSteps: [
              '**Điện di ở $\\text{pH}$:** Nếu $\\text{pH} < \\text{pI}$ $\\to$ tích điện dương (chạy về cực âm Cathode); nếu $\\text{pH} > \\text{pI}$ $\\to$ tích điện âm (chạy về cực dương Anode).',
              '**Phản ứng nối tiếp** (Amino acid + $\\ce{HCl}$ rồi + $\\ce{NaOH}$): coi như hỗn hợp gồm Amino acid ban đầu và $\\ce{HCl}$ cùng tác dụng độc lập với $\\ce{NaOH}$!',
            ],
            examplePromptMd: 'Cho $0{,}1\\text{ mol}$ Alanine vào $150\\text{ mL}$ $\\ce{HCl}$ $1\\text{ M}$ được dung dịch $X$. Cần tối thiểu bao nhiêu mol $\\ce{NaOH}$ để phản ứng hết với các chất trong $X$?',
            exampleSolutionMd:
              'Coi $X$ gồm $0{,}1\\text{ mol}$ Alanine (cần $0{,}1\\text{ mol }\\ce{NaOH}$) và $0{,}15\\text{ mol }\\ce{HCl}$ (cần $0{,}15\\text{ mol }\\ce{NaOH}$).\nTổng $n_{\\ce{NaOH}} = 0{,}1 + 0{,}15 = \\mathbf{0{,}25\\text{ mol}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $0{,}1\\text{ mol}$ Glutamic acid vào $0{,}2\\text{ mol }\\ce{HCl}$ thu được dung dịch $Y$. Cần tối thiểu bao nhiêu mol $\\ce{NaOH}$ để phản ứng hết với $Y$?',
                hintMd: 'Glutamic acid cần $2\\ce{NaOH}$ ($0{,}2\\text{ mol}$) + $\\ce{HCl}$ cần $0{,}2\\text{ mol }\\ce{NaOH}$.',
                expectedAnswer: '0.4',
                solutionMd: '$n_{\\ce{NaOH}} = 2\\cdot 0{,}1 + 0{,}2 = \\mathbf{0{,}4\\text{ mol}}$.',
              },
              {
                id: 'g12-hoa-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $0{,}1\\text{ mol}$ hỗn hợp gồm Lysine và Glycine tác dụng vừa đủ với $0{,}14\\text{ mol }\\ce{HCl}$. Tính số mol Lysine trong hỗn hợp.',
                hintMd: 'Gly ăn $1\\ce{HCl}$, Lys ăn $2\\ce{HCl}$ $\\Rightarrow n_{\\text{Lys}} = n_{\\ce{HCl}} - n_{\\text{hỗn hợp}}$.',
                expectedAnswer: '0.04',
                solutionMd: '$n_{\\text{Lys}} = 0{,}14 - 0{,}1 = \\mathbf{0{,}04\\text{ mol}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐIỆN DI pI 5s',
          title: 'Quy tắc "Acid dương – Base âm" giải câu điện di Amino acid',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Viết từng cân bằng phân li proton $K_{a1}, K_{a2}$ để đoán điện tích.',
          proMd: 'Trong môi trường **Acid mạnh ($\\text{pH}$ thấp)**, thừa $\\ce{H^+}$ nên phân tử nhận $\\ce{H^+}$ thành **ion dương ($+$)** $\\to$ chạy về **cực âm**! Môi trường **Base ($\\text{pH}$ cao)** thành **ion âm ($-$)** $\\to$ chạy về **cực dương**!',
          traps: [
            'Bẫy nói "Aniline làm quỳ tím hóa xanh" — **SAI**! Aniline có tính base rất yếu nên KHÔNG đổi màu quỳ tím.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c3-l1-qc1',
            questionMd: 'Ở $\\text{pH} = 6$, phân tử Lysine ($\\text{pI} = 9{,}74$) tồn tại chủ yếu ở dạng nào và di chuyển về cực nào khi điện di?',
            options: [
              'Cation ($+$), di chuyển về cực âm',
              'Anion ($-$), di chuyển về cực dương',
              'Ion lưỡng cực trung hòa, đứng yên',
              'Phân tử không phân cực, đứng yên',
            ],
            correctIdx: 0,
            explainMd: 'Vì $\\text{pH} = 6 < \\text{pI} = 9{,}74$ (môi trường acid hơn điểm đẳng điện), Lysine nhận $\\ce{H^+}$ thành cation ($+$) và chạy về cực âm.',
          },
        ],
      },
      {
        id: 'g12-hoa-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Peptide, Phản ứng màu Biuret · Protein & Enzyme',
        titleCtst: 'Peptide, Protein và Enzyme',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Peptide:** Tạo từ $2 - 50$ đơn vị $\\alpha$-amino acid nối bằng liên kết peptide ($\\ce{-CO-NH-}$). Một **$k$-peptide** có **$k - 1$ liên kết peptide**.',
          '**Phản ứng màu Biuret:** Chỉ **tripeptide trở lên** (có từ **$2$ liên kết peptide** trở lên) và Protein mới tạo phức màu **tím** với $\\ce{Cu(OH)2}/\\ce{OH^-}$ (**dipeptide KHÔNG có phản ứng màu Biuret!**).',
          '**Protein & Enzyme:** Protein đông tụ bởi nhiệt/acid/base/muối kim loại nặng; **Enzyme** (bản chất phần lớn là protein) là chất xúc tác sinh học có tính **chọn lọc cực cao**.',
        ],
        formulas: [
          {
            label: 'Phân tử khối k-peptide mạch hở',
            latex: '$M_{\\text{peptide}} = \\sum M_{\\alpha\\text{-AA}} - 18(k - 1)$',
            note: 'Khi nối $k$ amino acid sẽ tách ra đúng $k - 1$ phân tử nước!',
          },
          {
            label: 'Thủy phân k-peptide (gốc 1N-1COOH) trong kiềm',
            latex: '$\\text{Peptide} + k\\ce{NaOH} \\longrightarrow \\text{Muối} + \\ce{H2O}$',
            note: 'Nhớ chỉ tạo **$1\\ce{H2O}$** (không phải $k\\ce{H2O}$!) khi thủy phân bằng $\\ce{NaOH}$!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c3-l2-d1',
            typeName: 'Dạng 1: Tính phân tử khối Peptide & Thủy phân hoàn toàn Peptide',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $M_{\\text{peptide}} = \\sum M_{\\text{AA}} - 18(k-1)$.',
              'Thủy phân trong $\\ce{NaOH}$ dư: $n_{\\ce{NaOH}} = k\\cdot n_{\\text{pep}}$, $n_{\\ce{H2O}} = n_{\\text{pep}}$ (với peptide chứa các gốc 1N-1COOH), rồi dùng BTKL!',
            ],
            examplePromptMd: 'Thủy phân hoàn toàn $0{,}1\\text{ mol}$ tripeptide Gly–Ala–Gly bằng dung dịch $\\ce{NaOH}$ vừa đủ. Tính khối lượng muối thu được.',
            exampleSolutionMd:
              '$M(\\text{Gly–Ala–Gly}) = 75 + 89 + 75 - 2\\cdot 18 = 203$.\n$n_{\\ce{NaOH}} = 0{,}3\\text{ mol}$, $n_{\\ce{H2O}} = 0{,}1\\text{ mol}$.\nBTKL: $m_{\\text{muối}} = 0{,}1\\cdot 203 + 0{,}3\\cdot 40 - 0{,}1\\cdot 18 = 20{,}3 + 12 - 1{,}8 = \\mathbf{30{,}5\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phân tử khối của dipeptide Ala–Val ($M_{\\text{Ala}}=89,\\; M_{\\text{Val}}=117$) bằng bao nhiêu amu?',
                hintMd: 'Lấy $89 + 117 - 18$.',
                expectedAnswer: '188',
                solutionMd: '$M = 89 + 117 - 18 = \\mathbf{188}$.',
              },
              {
                id: 'g12-hoa-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Thủy phân hoàn toàn $14{,}6\\text{ g}$ Gly–Ala ($M=146$) bằng dung dịch $\\ce{HCl}$ dư thu được bao nhiêu gam muối?',
                hintMd: 'Phản ứng với $\\ce{HCl}$ cộng $1\\ce{H2O}$ và $2\\ce{HCl}$: $m_{\\text{muối}} = 14{,}6 + 0{,}1\\cdot 18 + 0{,}2\\cdot 36{,}5$.',
                expectedAnswer: '23.7',
                solutionMd: '$m_{\\text{muối}} = 14{,}6 + 1{,}8 + 7{,}3 = \\mathbf{23{,}7\\text{ g}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c3-l2-d2',
            typeName: 'Dạng 2: Xác định trình tự Peptide từ thủy phân không hoàn toàn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Liệt kê tất cả các mảnh dipeptide/tripeptide thu được (giữ đúng chiều trái $\\to$ phải: đầu N $\\to$ đầu C).',
              'Ghép gối đầu các mảnh trùng nhau để dựng chuỗi duy nhất.',
            ],
            examplePromptMd: 'Thủy phân không hoàn toàn tetrapeptide $X$ thu được các dipeptide Gly–Ala, Val–Gly và Ala–Val. Xác định công thức cấu tạo của $X$.',
            exampleSolutionMd:
              'Ghép gối đầu: **Val–Gly** + **Gly–Ala** + **Ala–Val** $\\Rightarrow$ **$X$ là Val–Gly–Ala–Val**.',
            practiceItems: [
              {
                id: 'g12-hoa-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong phân tử pentapeptide Gly–Ala–Val–Gly–Ala có bao nhiêu liên kết peptide?',
                hintMd: '$k$-peptide có $k - 1$ liên kết peptide.',
                expectedAnswer: '4',
                solutionMd: 'Pentapeptide ($k = 5$) có $5 - 1 = \\mathbf{4}$ liên kết peptide.',
              },
              {
                id: 'g12-hoa-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Thủy phân không hoàn toàn $0{,}2\\text{ mol}$ tripeptide Gly–Gly–Gly thu được $0{,}1\\text{ mol}$ Gly–Gly và $x\\text{ mol}$ Gly (không còn tripeptide). Tìm $x$.',
                hintMd: 'Bảo toàn mắt xích Gly: $3 \\cdot 0{,}2 = 2 \\cdot 0{,}1 + x$.',
                expectedAnswer: '0.4',
                solutionMd: '$0{,}6 = 0{,}2 + x \\Rightarrow x = \\mathbf{0{,}4\\text{ mol}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY BIURET DIPEPTIDE',
          title: 'Dipeptide KHÔNG có phản ứng màu Biuret!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Thấy chữ "peptide" là khoanh ngay có màu tím với $\\ce{Cu(OH)2}$.',
          proMd: 'Điều kiện phản ứng màu Biuret là phải có từ **2 liên kết peptide trở lên**, tức là từ **tripeptide trở lên**! Dipeptide (vd Gly–Ala) chỉ có $1$ liên kết peptide nên **KHÔNG** tạo màu tím!',
          traps: [
            'Bẫy thủy phân peptide trong $\\ce{NaOH}$: nhiều bạn tính nhầm $n_{\\ce{H2O}} = k\\cdot n_{\\text{pep}}$, thực tế chỉ sinh ra **$1$ mol $\\ce{H2O}$** trên mỗi mol peptide (nếu chỉ có gốc $1\\text{N}-1\\text{COOH}$)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c3-l2-qc1',
            questionMd: 'Chất nào sau đây KHÔNG có phản ứng màu Biuret với $\\ce{Cu(OH)2}$ trong môi trường kiềm?',
            options: ['Albumin (lòng trắng trứng)', 'Gly–Ala–Val', 'Gly–Ala', 'Ala–Gly–Gly–Val'],
            correctIdx: 2,
            explainMd: 'Gly–Ala là dipeptide (chỉ có $1$ liên kết peptide) nên không có phản ứng màu Biuret.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 4 ====================
  {
    id: 'g12-hoa-c4',
    grade: 12,
    semester: 1,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 4,
    titleKntt: 'Polymer',
    titleCtst: 'Polymer',
    ctstRef: 'Chương 4 · CTST Hóa học 12',
    lessons: [
      {
        id: 'g12-hoa-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đại cương Polymer · Phản ứng Trùng hợp vs Trùng ngưng',
        titleCtst: 'Đại cương về Polymer',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Phân loại mạch:** Không nhánh (PE, PVC, tinh bột amylose, cellulose); Phân nhánh (amylopectin, glycogen); Mạng không gian (cao su lưu hóa, nhựa bakelite).',
          '**Trùng hợp:** Monomer có liên kết bội ($\\ce{C=C}$) hoặc vòng kém bền (caprolactam), **KHÔNG** tách phân tử nhỏ $\\Rightarrow m_{\\text{polymer}} = m_{\\text{monomer phản ứng}}$.',
          '**Trùng ngưng:** Monomer có từ $2$ nhóm chức trở lên, **CÓ** tách phân tử nhỏ ($\\ce{H2O}$) — điển hình: Nylon-6,6; Nylon-6 (từ $\\varepsilon$-aminocaproic acid); Tơ lapsan (PET).',
        ],
        formulas: [
          {
            label: 'Hệ số polymer hóa (n)',
            latex: '$n = \\frac{M_{\\text{polymer}}}{M_{\\text{mắt xích}}}$',
            note: 'Ví dụ mắt xích PVC ($\\ce{-CH2-CHCl-}$) có $M = 62{,}5$; PE ($\\ce{-CH2-CH2-}$) có $M = 28$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c4-l1-d1',
            typeName: 'Dạng 1: Phân biệt Trùng hợp – Trùng ngưng & Tính hệ số polymer hóa $n$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem monomer có nối đôi $\\ce{C=C}$ (trùng hợp) hay có $2$ nhóm chức (trùng ngưng).',
              'Tính $n = M_{\\text{polymer}} / M_{\\text{mắt xích}}$.',
            ],
            examplePromptMd: 'Một đoạn mạch PVC có phân tử khối $31\\,250\\text{ amu}$. Tính hệ số polymer hóa $n$ của đoạn mạch PVC đó.',
            exampleSolutionMd:
              'Mắt xích PVC ($\\ce{-CH2-CHCl-}$) có $M = 62{,}5 \\Rightarrow n = \\frac{31\\,250}{62{,}5} = \\mathbf{500}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một phân tử Polyethylene (PE) có khối lượng phân tử $56\\,000\\text{ amu}$. Số mắt xích $\\ce{-CH2-CH2-}$ trong phân tử PE này là bao nhiêu?',
                hintMd: 'Chia $56\\,000$ cho $M_{\\text{mắt xích}} = 28$.',
                expectedAnswer: '2000',
                solutionMd: '$n = \\frac{56\\,000}{28} = \\mathbf{2000}$.',
              },
              {
                id: 'g12-hoa-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phân tử khối trung bình của một mẫu tinh bột là $162\\,000\\text{ amu}$. Hệ số polymer hóa $n$ của mẫu tinh bột này bằng bao nhiêu?',
                hintMd: 'Mắt xích $\\ce{C6H10O5}$ có $M = 162$.',
                expectedAnswer: '1000',
                solutionMd: '$n = \\frac{162\\,000}{162} = \\mathbf{1000}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c4-l1-d2',
            typeName: 'Dạng 2: Bài toán hiệu suất điều chế Polymer từ khí thiên nhiên / Ethylene',
            level: 'VAN_DUNG',
            methodSteps: [
              'Lập chuỗi bảo toàn Carbon hoặc viết tỉ lệ khối lượng monomer $\\to$ polymer.',
              'Áp dụng quy tắc Phải Nhân – Trái Chia hiệu suất.',
            ],
            examplePromptMd: 'Trùng hợp $560\\text{ kg}$ Ethylene với hiệu suất $80\\%$ thu được bao nhiêu kg nhựa PE?',
            exampleSolutionMd:
              'Phản ứng trùng hợp bảo toàn khối lượng: $m_{\\text{PE}} = 560 \\cdot 0{,}8 = \\mathbf{448\\text{ kg}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điều chế PVC từ Methane theo sơ đồ $\\ce{2CH4 -> C2H2 -> C2H3Cl -> PVC}$. Để thu được $62{,}5\\text{ kg}$ PVC với hiệu suất cả quá trình $50\\%$ cần bao nhiêu $\\text{m}^3$ khí $\\ce{CH4}$ ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 1 chữ số thập phân)?',
                hintMd: '$n_{\\text{PVC}} = 1\\text{ kmol} \\Rightarrow n_{\\ce{CH4}\\text{ lí thuyết}} = 2\\text{ kmol}$, chia hiệu suất $0{,}5$ thành $4\\text{ kmol}$. Nhân $24{,}79$.',
                expectedAnswer: '99.2',
                solutionMd: '$n_{\\ce{CH4}} = \\frac{2}{0{,}5} = 4\\text{ kmol} \\Rightarrow V = 4 \\cdot 24{,}79 = 99{,}16 \\approx \\mathbf{99{,}2\\text{ m}^3}$.',
              },
              {
                id: 'g12-hoa-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Đồng trùng hợp Buta-1,3-diene ($M=54$) với Styrene ($M=104$) thu được cao su Buna-S. Phân tích cho thấy cứ $1\\text{ mol}$ mắt xích cao su phản ứng vừa đủ với $0{,}6\\text{ mol }\\ce{Br2}$ (biết mỗi mắt xích butadiene còn $1$ nối đôi $\\ce{C=C}$). Tỉ lệ số mắt xích Butadiene : Styrene bằng bao nhiêu?',
                hintMd: 'Đặt tỉ lệ $a : b$ với $a + b = 1$. Chỉ mắt xích butadiene cộng $\\ce{Br2}$ tỉ lệ $1:1 \\Rightarrow a = 0{,}6,\\; b = 0{,}4$. Tỉ lệ $a/b = 1{,}5$.',
                expectedAnswer: '1.5',
                solutionMd: '$a = 0{,}6,\\; b = 0{,}4 \\Rightarrow \\frac{a}{b} = \\frac{3}{2} = \\mathbf{1{,}5}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CAPROLACTAM ĐẶC BIỆT',
          title: 'Nylon-6 điều chế được bằng CẢ trùng hợp lẫn trùng ngưng!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Nhớ cứng nhắc "tơ polyamide chỉ là trùng ngưng" rồi chọn sai câu về Tơ capron.',
          proMd: 'Nylon-6 (Tơ capron) tạo ra từ **trùng ngưng** $\\varepsilon$-aminocaproic acid HOẶC **trùng hợp mở vòng** caprolactam! Còn **Nylon-6,6** và **Tơ lapsan (PET)** thì chắc chắn chỉ trùng ngưng!',
          traps: [
            'Bẫy nói "Tơ nitron (olon) điều chế bằng trùng ngưng" — **SAI**! Tơ nitron trùng hợp từ acrylonitrile ($\\ce{CH2=CH-CN}$).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c4-l1-qc1',
            questionMd: 'Polymer nào sau đây được điều chế bằng phản ứng trùng ngưng?',
            options: ['Polyethylene (PE)', 'Poly(vinyl chloride) (PVC)', 'Nylon-6,6', 'Poly(methyl methacrylate)'],
            correctIdx: 2,
            explainMd: 'Nylon-6,6 được đồng trùng ngưng từ hexamethylenediamine và adipic acid (tách $\\ce{H2O}$).',
          },
        ],
      },
      {
        id: 'g12-hoa-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Vật liệu Polymer: Chất dẻo – Tơ – Cao su – Keo dán tổng hợp',
        titleCtst: 'Vật liệu Polymer',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Chất dẻo & Composite:** PE, PP, PVC, PS, PMMA (thủy tinh hữu cơ), PPF. Nhựa dùng $1$ lần khó phân hủy $\\to$ giảm thiểu rác thải nhựa theo quy tắc 3R.',
          '**Phân loại Tơ:** Tơ thiên nhiên (bông, len, tơ tằm); **Tơ bán tổng hợp / nhân tạo** (tơ viscose, tơ cellulose acetate — nguồn gốc từ cellulose!); Tơ tổng hợp (nylon-6,6, capron, nitron, lapsan).',
          '**Cao su & Keo dán:** Cao su thiên nhiên là polymer của **isoprene** (cấu hình *cis*); lưu hóa cao su tạo cầu nối $\\ce{-S-S-}$ mạng không gian tăng độ bền đàn hồi. Keo dán: nhựa vá săm, keo epoxy, keo poly(urea-formaldehyde).',
        ],
        formulas: [
          {
            label: 'Tỉ lệ lưu hóa cao su (Cầu nối -S-S-)',
            latex: '$\\%S = \\frac{32}{M_{\\text{mắt xích cao su}} \\cdot k + 30} \\cdot 100\\%$',
            note: 'Cứ $1$ nguyên tử S tạo cầu nối thay thế $2$ nguyên tử H (hoặc cộng vào nối đôi)',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c4-l2-d1',
            typeName: 'Dạng 1: Phân loại vật liệu Polymer (Chất dẻo, Tơ nhân tạo/tổng hợp, Cao su, Keo dán)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhớ cặp đôi hay bị lừa nhất: **Tơ viscose** và **Tơ cellulose acetate** là **tơ bán tổng hợp (nhân tạo)**, KHÔNG phải tơ tổng hợp!',
              'Kiểm tra nguyên tố trong thành phần: Nylon, nitron, tơ tằm, len chứa $\\ce{N}$; PVC chứa $\\ce{Cl}$; Teflon chứa $\\ce{F}$.',
            ],
            examplePromptMd: 'Trong các loại tơ: tơ tằm, tơ viscose, tơ nylon-6,6, tơ nitron, tơ cellulose acetate. Có bao nhiêu loại thuộc nhóm tơ bán tổng hợp?',
            exampleSolutionMd:
              'Gồm $2$ loại: **tơ viscose** và **tơ cellulose acetate** (đều chế biến hóa học từ cellulose tự nhiên). Đáp số: **$2$**.',
            practiceItems: [
              {
                id: 'g12-hoa-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho các vật liệu: PE, PVC, Nylon-6,6, Cao su Buna, Tơ nitron. Có bao nhiêu polymer trong thành phần phân tử có chứa nguyên tố Nitrogen?',
                hintMd: 'Nylon-6,6 (nhóm amide $\\ce{-CONH-}$) và Tơ nitron (nhóm $\\ce{-CN}$).',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** polymer chứa Nitrogen: Nylon-6,6 và Tơ nitron.',
              },
              {
                id: 'g12-hoa-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho các polymer: nhựa bakelite, cao su lưu hóa, PVC, tinh bột amylopectin, tơ capron. Có bao nhiêu polymer có cấu trúc mạng không gian?',
                hintMd: 'Chỉ có nhựa bakelite (rezit) và cao su lưu hóa có cấu trúc mạng không gian.',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** polymer mạng không gian: nhựa bakelite và cao su lưu hóa.',
              },
            ],
          },
          {
            id: 'g12-hoa-c4-l2-d2',
            typeName: 'Dạng 2: Bài toán Cao su thiên nhiên / Cao su Buna-N và Hàm lượng Chlorine trong PVC',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính phần trăm khối lượng nguyên tố đặc trưng ($\\ce{Cl}$, $\\ce{N}$, $\\ce{S}$) để tìm tỉ lệ mắt xích.',
            ],
            examplePromptMd: 'Khi chlorine hóa PVC thu được tơ clorin chứa $66{,}77\\%$ Chlorine về khối lượng. Trung bình $1$ phân tử $\\ce{Cl2}$ phản ứng với bao nhiêu mắt xích PVC?',
            exampleSolutionMd:
              'Công thức $k$ mắt xích thế $1$ Cl: $\\ce{C_{2k}H_{3k-1}Cl_{k+1}}$.\n$\\frac{35{,}5(k+1)}{62{,}5k + 34{,}5} = 0{,}6677 \\Leftrightarrow k \\approx \\mathbf{2}$ mắt xích.',
            practiceItems: [
              {
                id: 'g12-hoa-c4-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phần trăm khối lượng của nguyên tố Chlorine trong PVC ($\\ce{(-CH2-CHCl-)_n}$) bằng bao nhiêu phần trăm (làm tròn 1 chữ số thập phân)?',
                hintMd: 'Tính $\\frac{35{,}5}{62{,}5} \\cdot 100\\%$.',
                expectedAnswer: '56.8',
                solutionMd: '$\\%\\ce{Cl} = \\frac{35{,}5}{62{,}5} \\cdot 100\\% = \\mathbf{56{,}8\\%}$.',
              },
              {
                id: 'g12-hoa-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cao su Buna-N được tổng hợp bằng cách đồng trùng hợp Buta-1,3-diene ($M=54$) với Acrylonitrile ($\\ce{CH2=CH-CN}$, $M=53$). Một mẫu cao su Buna-N chứa $8{,}696\\%$ Nitrogen về khối lượng. Tỉ lệ số mắt xích Butadiene : Acrylonitrile bằng bao nhiêu?',
                hintMd: 'Gọi tỉ lệ $k : 1$. Giải $\\frac{14}{54k + 53} = 0{,}08696 \\Rightarrow 54k + 53 = 161 \\Rightarrow k = 2$.',
                expectedAnswer: '2',
                solutionMd: '$54k + 53 = \\frac{14}{0{,}08696} \\approx 161 \\Rightarrow 54k = 108 \\Rightarrow k = \\mathbf{2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY TƠ NHÂN TẠO',
          title: 'Phân biệt Tơ bán tổng hợp vs Tơ tổng hợp & Tơ polyamide',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm tơ viscose là tơ tổng hợp hoặc nhầm tơ tằm bền trong xà phòng kiềm.',
          proMd: 'Thuộc cặp vàng: **Viscose + Acetate = Bán tổng hợp** (từ Cellulose). Tơ tằm & Nylon chứa liên kết $\\ce{-CO-NH-}$ nên **kém bền trong cả acid và kiềm** (không giặt áo lụa tơ tằm bằng xà phòng kiềm mạnh)!',
          traps: [
            'Bẫy nói "Thủy tinh hữu cơ PMMA dễ vỡ như thủy tinh silicat" — **SAI**! PMMA là nhựa trong suốt nhẹ, khó vỡ, truyền sáng tốt.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c4-l2-qc1',
            questionMd: 'Monomer dùng để tổng hợp cao su thiên nhiên có tên gọi là:',
            options: ['Buta-1,3-diene', 'Isoprene (2-methylbuta-1,3-diene)', 'Chloroprene', 'Styrene'],
            correctIdx: 1,
            explainMd: 'Cao su thiên nhiên là polyisoprene cấu hình cis.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 5 ====================
  {
    id: 'g12-hoa-c5',
    grade: 12,
    semester: 2,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 5,
    titleKntt: 'Pin điện và Điện phân',
    titleCtst: 'Pin điện và Điện phân',
    ctstRef: 'Chương 5 · CTST Hóa học 12',
    lessons: [
      {
        id: 'g12-hoa-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Thế điện cực chuẩn & Sức điện động Pin Galvani ($E^\\circ_{\\text{pin}}$)',
        titleCtst: 'Thế điện cực chuẩn của kim loại & Nguồn điện hóa học',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Quy ước Pin điện hóa (Galvani):** **Anode ($-$)** là kim loại mạnh hơn (có $E^\\circ$ **nhỏ hơn**), xảy ra sự **oxi hóa** (nhường $e$, thanh kim loại bị mòn); **Cathode ($+$)** là kim loại yếu hơn ($E^\\circ$ **lớn hơn**), xảy ra sự **khử** (nhận $e$).',
          '**Sức điện động chuẩn của pin:** $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = E^\\circ_{\\text{lớn}} - E^\\circ_{\\text{nhỏ}} > 0$.',
          '**Quy tắc Alpha ($\\alpha$):** Chất oxi hóa mạnh hơn (ở cặp có $E^\\circ$ lớn hơn) oxi hóa chất khử mạnh hơn (ở cặp có $E^\\circ$ nhỏ hơn).',
        ],
        formulas: [
          {
            label: 'Sức điện động chuẩn Pin Galvani',
            latex: '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode (+)}} - E^\\circ_{\\text{anode (-)}}$',
            note: 'Chiều dòng electron ở mạch ngoài: luôn đi từ **Anode ($-$) $\\longrightarrow$ Cathode ($+$)**!',
          },
          {
            label: 'Thế điện cực chuẩn chuẩn hóa',
            latex: '$E^\\circ_{2\\ce{H+}/\\ce{H2}} = 0{,}00\\text{ V};\\quad E^\\circ_{\\ce{Zn^{2+}}/\\ce{Zn}} = -0{,}76\\text{ V};\\quad E^\\circ_{\\ce{Cu^{2+}}/\\ce{Cu}} = +0{,}34\\text{ V}$',
            note: 'Pin Daniell $\\ce{Zn-Cu}$: $E^\\circ_{\\text{pin}} = 0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c5-l1-d1',
            typeName: 'Dạng 1: Tính $E^\\circ_{\\text{pin}}$ & Xác định Anode, Cathode, chiều dòng electron',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh 2 giá trị $E^\\circ$: nhỏ hơn là **Anode ($-$)**, lớn hơn là **Cathode ($+$)**.',
              'Tính $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{lớn}} - E^\\circ_{\\text{nhỏ}}$ (nhớ chú ý dấu trừ của số âm!).',
            ],
            examplePromptMd: 'Cho $E^\\circ_{\\ce{Fe^{2+}}/\\ce{Fe}} = -0{,}44\\text{ V}$ và $E^\\circ_{\\ce{Ag^+}/\\ce{Ag}} = +0{,}80\\text{ V}$. Tính sức điện động chuẩn của pin $\\ce{Fe - Ag}$ và cho biết cực nào là Anode.',
            exampleSolutionMd:
              'Vì $-0{,}44 < +0{,}80$ nên **$\\ce{Fe}$ là Anode ($-$)**, $\\ce{Ag}$ là Cathode ($+$).\n$E^\\circ_{\\text{pin}} = 0{,}80 - (-0{,}44) = \\mathbf{1{,}24\\text{ V}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $E^\\circ_{\\ce{Mg^{2+}}/\\ce{Mg}} = -2{,}36\\text{ V}$ và $E^\\circ_{\\ce{Cu^{2+}}/\\ce{Cu}} = +0{,}34\\text{ V}$. Sức điện động chuẩn của pin $\\ce{Mg - Cu}$ bằng bao nhiêu Vôn?',
                hintMd: 'Lấy $0{,}34 - (-2{,}36)$.',
                expectedAnswer: '2.7',
                solutionMd: '$E^\\circ_{\\text{pin}} = 0{,}34 - (-2{,}36) = \\mathbf{2{,}7\\text{ V}}$.',
              },
              {
                id: 'g12-hoa-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Biết pin $\\ce{Zn - X}$ có $E^\\circ_{\\text{pin}} = 0{,}51\\text{ V}$ (trong đó $\\ce{Zn}$ là Anode với $E^\\circ_{\\ce{Zn^{2+}}/\\ce{Zn}} = -0{,}76\\text{ V}$). Tính thế điện cực chuẩn $E^\\circ_{\\ce{X^{2+}}/\\ce{X}}$ (V).',
                hintMd: '$E^\\circ_{\\text{pin}} = E^\\circ_X - (-0{,}76) = 0{,}51 \\Rightarrow E^\\circ_X = 0{,}51 - 0{,}76$.',
                expectedAnswer: '-0.25',
                solutionMd: '$E^\\circ_X = 0{,}51 + (-0{,}76) = \\mathbf{-0{,}25\\text{ V}}$ (điện cực Nickel).',
              },
            ],
          },
          {
            id: 'g12-hoa-c5-l1-d2',
            typeName: 'Dạng 2: Dự đoán chiều phản ứng oxi hóa – khử bằng quy tắc Alpha & Biến thiên khối lượng điện cực',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kiểm tra phản ứng tự xảy ra khi $E^\\circ_{\\text{chất oxi hóa}} > E^\\circ_{\\text{chất khử}}$.',
              'Trong pin hoạt động: bảo toàn số mol electron trao đổi $n_e$ giữa hai điện cực để tính khối lượng thanh Anode giảm và thanh Cathode tăng.',
            ],
            examplePromptMd: 'Trong pin Galvani $\\ce{Zn - Cu}$, khi thanh $\\ce{Zn}$ ($M=65$) giảm đi $6{,}5\\text{ g}$ thì khối lượng thanh $\\ce{Cu}$ ($M=64$) tăng thêm bao nhiêu gam?',
            exampleSolutionMd:
              '$n_{\\ce{Zn}\\text{ tan}} = \\frac{6{,}5}{65} = 0{,}1\\text{ mol} \\Rightarrow n_e = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{Cu}\\text{ bám}} = 0{,}1\\text{ mol}$.\n$\\Delta m_{\\ce{Cu}} = 0{,}1 \\cdot 64 = \\mathbf{6{,}4\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong pin $\\ce{Cu - Ag}$, khi khối lượng thanh $\\ce{Cu}$ ($M=64$) giảm $3{,}2\\text{ g}$ thì khối lượng thanh $\\ce{Ag}$ ($M=108$) tăng thêm bao nhiêu gam?',
                hintMd: '$n_{\\ce{Cu}} = 0{,}05\\text{ mol} \\Rightarrow n_e = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 0{,}1\\text{ mol}$ (tỉ lệ $1\\ce{Cu} : 2\\ce{Ag}$!).',
                expectedAnswer: '10.8',
                solutionMd: '$m_{\\ce{Ag}} = 0{,}1 \\cdot 108 = \\mathbf{10{,}8\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c5-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $E^\\circ$: $\\ce{Fe^{2+}/Fe} = -0{,}44\\text{ V}$; $\\ce{Cu^{2+}/Cu} = +0{,}34\\text{ V}$; $\\ce{Fe^{3+}/Fe^{2+}} = +0{,}77\\text{ V}$. Phản ứng $\\ce{Cu + 2Fe^{3+} -> Cu^{2+} + 2Fe^{2+}}$ có sức điện động chuẩn bằng bao nhiêu Vôn?',
                hintMd: 'Lấy $E^\\circ_{\\ce{Fe^{3+}}/\\ce{Fe^{2+}}} - E^\\circ_{\\ce{Cu^{2+}}/\\ce{Cu}} = 0{,}77 - 0{,}34$.',
                expectedAnswer: '0.43',
                solutionMd: '$E^\\circ = 0{,}77 - 0{,}34 = \\mathbf{0{,}43\\text{ V}} > 0$ (phản ứng tự xảy ra!).',
              },
            ],
          },
        ],
        trick: {
          tag: 'AN-OXI · CA-KHỬ',
          title: 'Khẩu quyết "An-Oxi, Ca-Khử" dùng chung cho CẢ Pin điện lẫn Điện phân!',
          standardTime: '1 phút 30 giây',
          proTime: '10 giây',
          standardMd: 'Lẫn lộn cực âm/dương giữa Pin điện và Bình điện phân.',
          proMd: 'Dù là Pin hay Điện phân thì **Anode luôn Oxi hóa**, **Cathode luôn Khử**! Chỉ khác dấu cực: **Pin** (Anode âm $-$, Cathode dương $+$); **Điện phân** (Anode dương $+$, Cathode âm $-$)!',
          traps: [
            'Bẫy quên nhân $2$ khi so sánh $E^\\circ$: **Thế điện cực chuẩn $E^\\circ$ KHÔNG nhân theo hệ số cân bằng phương trình!** (VD: $2\\ce{Ag^+} + 2e \\to 2\\ce{Ag}$ vẫn giữ nguyên $E^\\circ = +0{,}80\\text{ V}$, không nhân đôi thành $1{,}60\\text{ V}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c5-l1-qc1',
            questionMd: 'Vai trò của cầu muối (chứa dung dịch $\\ce{KCl}$ hoặc $\\ce{KNO3}$ bão hòa) trong pin Galvani là:',
            options: [
              'Đóng kín mạch điện và trung hòa điện tích ở hai nửa pin',
              'Cung cấp electron trực tiếp cho cực Cathode',
              'Tăng hiệu điện thế của pin lên gấp đôi',
              'Ngăn không cho hai kim loại bị oxi hóa',
            ],
            correctIdx: 0,
            explainMd: 'Cầu muối cho phép các ion di chuyển qua lại để khép kín mạch và giữ trung hòa điện tích hai dung dịch.',
          },
        ],
      },
      {
        id: 'g12-hoa-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Điện phân nóng chảy, Điện phân dung dịch & Định luật Faraday',
        titleCtst: 'Điện phân',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Thứ tự điện phân tại Cathode ($-$):** Cation có $E^\\circ$ **lớn hơn** bị khử trước ($\\ce{Ag^+ > Fe^{3+} > Cu^{2+} > H^+ > H2O}$); các ion $\\ce{K^+, Na^+, Ca^{2+}, Mg^{2+}, Al^{3+}}$ **KHÔNG** bị khử trong dung dịch ($\\ce{H2O}$ bị khử thay tạo $\\ce{H2} + \\ce{OH^-}$).',
          '**Thứ tự điện phân tại Anode ($+$) trơ:** Anion gốc không oxygen bị oxi hóa trước ($\\ce{I^- > Br^- > Cl^- > H2O}$); các anion $\\ce{SO4^{2-}, NO3^-}$ không bị oxi hóa ($\\ce{H2O}$ bị oxi hóa tạo $\\ce{O2} + \\ce{H^+}$).',
          '**Định luật Faraday:** Số mol electron trao đổi **$n_e = \\frac{I \\cdot t}{F}$** với $F = 96\\,500\\text{ C/mol}$ ($t$ tính bằng **giây**!).',
        ],
        formulas: [
          {
            label: 'Định luật Faraday (Bản mol electron siêu gọn)',
            latex: '$n_e = \\frac{I \\cdot t}{96\\,500};\\qquad m = \\frac{A \\cdot I \\cdot t}{n \\cdot 96\\,500}$',
            note: '$I$: cường độ dòng điện (A); $t$: thời gian (s); $n$: số electron trao đổi',
          },
          {
            label: '3 phương trình điện phân kinh điển công nghiệp',
            latex: '$\\ce{2NaCl + 2H2O ->[\\text{đpdd, có màng ngăn}] 2NaOH + H2 ^ + Cl2 ^}$',
            note: 'Nếu **không có màng ngăn** tạo nước Javel ($\\ce{NaCl + NaClO}$)!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c5-l2-d1',
            typeName: 'Dạng 1: Tính khối lượng kim loại / thể tích khí theo Định luật Faraday',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi thời gian $t$ sang giây và tính $n_e = \\frac{I\\cdot t}{96\\,500}$.',
              'Viết bán phản ứng ở từng điện cực để suy ra $n_{\\text{kim loại}}$ hoặc $n_{\\text{khí}}$.',
            ],
            examplePromptMd: 'Điện phân dung dịch $\\ce{CuSO4}$ dư với điện cực trơ, cường độ dòng điện $I = 5\\text{ A}$ trong $1930$ giây. Tính khối lượng kim loại $\\ce{Cu}$ ($M=64$) bám ở Cathode.',
            exampleSolutionMd:
              '$n_e = \\frac{5 \\cdot 1930}{96\\,500} = 0{,}1\\text{ mol}$.\nỞ Cathode: $\\ce{Cu^{2+} + 2e -> Cu} \\Rightarrow n_{\\ce{Cu}} = \\frac{0{,}1}{2} = 0{,}05\\text{ mol} \\Rightarrow m_{\\ce{Cu}} = 0{,}05 \\cdot 64 = \\mathbf{3{,}2\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điện phân dung dịch $\\ce{AgNO3}$ dư với $I = 2\\text{ A}$ trong $4825$ giây thu được bao nhiêu gam $\\ce{Ag}$ ($M=108$) ở Cathode?',
                hintMd: '$n_e = \\frac{2 \\cdot 4825}{96\\,500} = 0{,}1\\text{ mol} = n_{\\ce{Ag}}$.',
                expectedAnswer: '10.8',
                solutionMd: '$m_{\\ce{Ag}} = 0{,}1 \\cdot 108 = \\mathbf{10{,}8\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điện phân nóng chảy $\\ce{Al2O3}$ để sản xuất $54\\text{ kg}$ Aluminium ($M=27$) cần điện lượng bằng bao nhiêu triệu Coulomb (lấy $F = 96\\,500$)?',
                hintMd: '$n_{\\ce{Al}} = 2000\\text{ mol} \\Rightarrow n_e = 6000\\text{ mol} \\Rightarrow q = n_e \\cdot 96\\,500$.',
                expectedAnswer: '579',
                solutionMd: '$q = 6000 \\cdot 96\\,500 = 579\\cdot 10^6\\text{ C} = \\mathbf{579}$ triệu Coulomb.',
              },
            ],
          },
          {
            id: 'g12-hoa-c5-l2-d2',
            typeName: 'Dạng 2: Điện phân hỗn hợp $\\ce{CuSO4 + NaCl}$ & Tính tổng thể tích khí ở đkc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $n_e$, đối chiếu với $2n_{\\ce{Cu^{2+}}}$ ở Cathode và $n_{\\ce{Cl^-}}$ ở Anode để xem nước đã bị điện phân chưa.',
              'Tính số mol khí ở từng cực rồi nhân $24{,}79\\text{ L/mol}$ (đkc).',
            ],
            examplePromptMd: 'Điện phân dung dịch chứa $0{,}1\\text{ mol }\\ce{CuSO4}$ với điện cực trơ đến khi trao đổi $0{,}2\\text{ mol}$ electron thì thu được bao nhiêu lít khí $\\ce{O2}$ ở Anode (đkc, làm tròn 2 chữ số thập phân)?',
            exampleSolutionMd:
              'Ở Anode: $\\ce{2H2O -> O2 + 4H^+ + 4e} \\Rightarrow n_{\\ce{O2}} = \\frac{n_e}{4} = 0{,}05\\text{ mol}$.\n$V_{\\ce{O2}} = 0{,}05 \\cdot 24{,}79 = 1{,}2395 \\approx \\mathbf{1{,}24\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điện phân dung dịch chứa $0{,}1\\text{ mol }\\ce{CuCl2}$ với dòng $I = 5\\text{ A}$ trong $3860$ giây. Tổng số mol khí thoát ra ở cả hai điện cực bằng bao nhiêu mol?',
                hintMd: '$n_e = \\frac{5\\cdot 3860}{96\\,500} = 0{,}2\\text{ mol}$, vừa khít điện phân hết $0{,}1\\text{ mol }\\ce{CuCl2}$ tạo $0{,}1\\text{ mol }\\ce{Cl2}$ (nước chưa điện phân!).',
                expectedAnswer: '0.1',
                solutionMd: 'Chỉ sinh đúng $\\mathbf{0{,}1\\text{ mol}}$ khí $\\ce{Cl2}$ ở Anode.',
              },
              {
                id: 'g12-hoa-c5-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Điện phân $200\\text{ mL}$ dung dịch $\\ce{CuSO4}$ $0{,}5\\text{ M}$ với $I = 9{,}65\\text{ A}$ trong $3000$ giây. Tổng số mol khí thu được ở cả hai điện cực bằng bao nhiêu mol?',
                hintMd: '$n_e = 0{,}3\\text{ mol}$; $n_{\\ce{Cu^{2+}}} = 0{,}1\\text{ mol}$ (ăn $0{,}2\\text{ mol }e$), còn $0{,}1\\text{ mol }e$ điện phân nước ở Cathode ra $0{,}05\\text{ mol }\\ce{H2}$. Anode ra $0{,}3/4 = 0{,}075\\text{ mol }\\ce{O2}$.',
                expectedAnswer: '0.125',
                solutionMd: 'Tổng $n_{\\text{khí}} = 0{,}05\\,(\\ce{H2}) + 0{,}075\\,(\\ce{O2}) = \\mathbf{0{,}125\\text{ mol}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẢO TOÀN MOL e',
          title: 'Dùng $n_e$ cho từng điện cực độc lập — giải mọi bài điện phân trong 45s',
          standardTime: '3 phút',
          proTime: '45 giây',
          standardMd: 'Cố viết phương trình điện phân tổng thể qua nhiều giai đoạn dễ sai tỉ lệ khí.',
          proMd: 'Chia nháp làm **2 cột Cathode ($-$) và Anode ($+$)**, đổ cùng một tổng **$n_e = It/96500$** vào hai cột theo đúng thứ tự điện phân: $\\ce{H2} = n_e/2$; $\\ce{Cl2} = n_e/2$; $\\ce{O2} = n_e/4$!',
          traps: [
            'Bẫy quên đổi phút/giờ sang **giây** khi bấm $n_e = It/96500$!',
            'Bẫy sản xuất $\\ce{Al}$ điện phân nóng chảy $\\ce{Al2O3}$ dùng **cryolite ($\\ce{Na3AlF6}$)** để hạ nhiệt độ nóng chảy, tăng độ dẫn điện và tạo lớp nổi ngăn $\\ce{Al}$ bị oxi hóa!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c5-l2-qc1',
            questionMd: 'Khi điện phân dung dịch $\\ce{NaCl}$ bão hòa với điện cực trơ có màng ngăn xốp, sản phẩm thu được ở Cathode ($-$) là:',
            options: ['$\\ce{Na}$ và $\\ce{O2}$', '$\\ce{H2}$ và $\\ce{NaOH}$', '$\\ce{Cl2}$ và $\\ce{NaOH}$', '$\\ce{Na}$ và $\\ce{H2}$'],
            correctIdx: 1,
            explainMd: 'Ở Cathode, $\\ce{H2O}$ bị khử thay $\\ce{Na^+}$: $\\ce{2H2O + 2e -> H2 ^ + 2OH^-}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 6 ====================
  {
    id: 'g12-hoa-c6',
    grade: 12,
    semester: 2,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 6,
    titleKntt: 'Đại cương về kim loại',
    titleCtst: 'Đại cương về kim loại',
    ctstRef: 'Chương 6 · CTST Hóa học 12',
    lessons: [
      {
        id: 'g12-hoa-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Tính chất vật lí, hóa học của Kim loại & 3 Phương pháp tách kim loại',
        titleCtst: 'Cấu tạo, tính chất & Tách kim loại từ quặng',
        estimatedMinutes: 4,
        summaryBullets: [
          '**4 tính chất vật lí chung** (do **electron tự do** gây ra): Dẻo ($\\ce{Au}$ nhất), Dẫn điện ($\\ce{Ag > Cu > Au > Al > Fe}$), Dẫn nhiệt, Ánh kim. (Nhiệt độ nóng chảy, khối lượng riêng, độ cứng là tính chất **riêng**!).',
          '**Tính chất hóa học chung:** Tính khử ($\\ce{M -> M^{n+} + ne}$); chú ý $\\ce{Al, Fe, Cr}$ **thụ động** trong $\\ce{HNO3}$ đặc nguội và $\\ce{H2SO4}$ đặc nguội.',
          '**3 phương pháp tách kim loại:** **Điện phân nóng chảy** (kim loại mạnh: $\\ce{K, Na, Ca, Mg, Al}$); **Nhiệt luyện** (khử oxide kim loại trung bình/yếu sau $\\ce{Al}$ bằng $\\ce{C, CO, H2, Al}$); **Thủy luyện** (dùng kim loại mạnh đẩy kim loại yếu khỏi dung dịch muối).',
        ],
        formulas: [
          {
            label: 'Nhiệt luyện khử oxide bằng CO',
            latex: '$n_{\\ce{O}\\text{ bị lấy}} = n_{\\ce{CO}\\text{ pứ}} = n_{\\ce{CO2}};\\qquad m_{\\text{oxide}} = m_{\\text{rắn sau}} + 16\\,n_{\\ce{CO2}}$',
            note: 'Chỉ khử được oxide của kim loại đứng **sau Al** (vd: $\\ce{Fe2O3, CuO, ZnO}$; KHÔNG khử được $\\ce{MgO, Al2O3}$!)',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c6-l1-d1',
            typeName: 'Dạng 1: Chọn phương pháp tách kim loại & Tính lượng quặng trong Nhiệt luyện',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra vị trí kim loại so với $\\ce{Al}$ để chọn đúng phương pháp (đpnc vs nhiệt/thủy luyện).',
              'Dùng bảo toàn nguyên tố kim loại (vd: $\\ce{Fe2O3} \\to 2\\ce{Fe}$) và nhân hiệu suất.',
            ],
            examplePromptMd: 'Từ $1\\text{ tấn}$ quặng hematite chứa $80\\%$ $\\ce{Fe2O3}$ ($M=160$) luyện được bao nhiêu kg gang chứa $95\\%$ Iron ($M=56$) với hiệu suất cả quá trình $95\\%$?',
            exampleSolutionMd:
              '$m_{\\ce{Fe2O3}} = 800\\text{ kg} \\Rightarrow m_{\\ce{Fe}} = \\frac{800}{160} \\cdot 2 \\cdot 56 \\cdot 0{,}95 = 532\\text{ kg}$.\nKhối lượng gang $= \\frac{532}{0{,}95} = \\mathbf{560\\text{ kg}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dẫn khí $\\ce{CO}$ dư đi qua ống sứ đựng $20\\text{ g}$ hỗn hợp $\\ce{CuO}$ và $\\ce{Fe2O3}$ nung nóng, thu được $15{,}2\\text{ g}$ chất rắn và khí $\\ce{CO2}$. Tính số mol $\\ce{CO2}$ sinh ra.',
                hintMd: '$m_{\\ce{O}\\text{ mất đi}} = 20 - 15{,}2 = 4{,}8\\text{ g} \\Rightarrow n_{\\ce{CO2}} = n_{\\ce{O}} = 4{,}8 / 16$.',
                expectedAnswer: '0.3',
                solutionMd: '$n_{\\ce{CO2}} = \\frac{20 - 15{,}2}{16} = \\mathbf{0{,}3\\text{ mol}}$.',
              },
              {
                id: 'g12-hoa-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nhúng thanh $\\ce{Fe}$ ($M=56$) vào dung dịch $\\ce{CuSO4}$ dư. Sau một thời gian, khối lượng thanh kim loại tăng thêm $0{,}8\\text{ g}$. Tính khối lượng $\\ce{Cu}$ ($M=64$) bám vào thanh sắt.',
                hintMd: 'Cứ $1\\text{ mol }\\ce{Fe}$ tan ra thì $1\\text{ mol }\\ce{Cu}$ bám vào $\\Rightarrow$ tăng $64 - 56 = 8\\text{ g}$. Vậy $n = 0{,}8 / 8 = 0{,}1\\text{ mol}$.',
                expectedAnswer: '6.4',
                solutionMd: '$n_{\\ce{Cu}} = \\frac{0{,}8}{64 - 56} = 0{,}1\\text{ mol} \\Rightarrow m_{\\ce{Cu}} = 0{,}1 \\cdot 64 = \\mathbf{6{,}4\\text{ g}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c6-l1-d2',
            typeName: 'Dạng 2: Kim loại tác dụng với acid $\\ce{HCl, H2SO4}$ loãng (Tính $V_{\\ce{H2}}$ ở đkc)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng bảo toàn electron: $\\sum n\\cdot n_{\\text{KL}} = 2n_{\\ce{H2}}$.',
              'Khối lượng muối chloride $= m_{\\text{KL}} + 71\\,n_{\\ce{H2}}$; muối sulfate $= m_{\\text{KL}} + 96\\,n_{\\ce{H2}}$.',
            ],
            examplePromptMd: 'Hòa tan hoàn toàn $10\\text{ g}$ hỗn hợp $\\ce{Mg, Al, Fe}$ trong $\\ce{HCl}$ dư thu được $4{,}958\\text{ L}$ $\\ce{H2}$ (đkc). Tính khối lượng muối khan thu được.',
            exampleSolutionMd:
              '$n_{\\ce{H2}} = \\frac{4{,}958}{24{,}79} = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{muối}} = 10 + 71 \\cdot 0{,}2 = \\mathbf{24{,}2\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c6-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hòa tan hoàn toàn $5{,}4\\text{ g}$ Aluminium ($M=27$) vào dung dịch $\\ce{H2SO4}$ loãng dư thu được bao nhiêu lít khí $\\ce{H2}$ ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số thập phân)?',
                hintMd: '$n_{\\ce{Al}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 1{,}5 \\cdot 0{,}2 = 0{,}3\\text{ mol}$.',
                expectedAnswer: '7.44',
                solutionMd: '$V_{\\ce{H2}} = 0{,}3 \\cdot 24{,}79 = 7{,}437 \\approx \\mathbf{7{,}44\\text{ L}}$.',
              },
              {
                id: 'g12-hoa-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hòa tan $12\\text{ g}$ hỗn hợp $\\ce{Zn}$ và $\\ce{Fe}$ trong $\\ce{H2SO4}$ loãng dư thu được $0{,}2\\text{ mol }\\ce{H2}$. Tính khối lượng muối sulfate khan thu được.',
                hintMd: 'Dùng công thức nhanh $m_{\\text{muối}} = m_{\\text{KL}} + 96\\,n_{\\ce{H2}}$.',
                expectedAnswer: '31.2',
                solutionMd: '$m_{\\text{muối}} = 12 + 96 \\cdot 0{,}2 = \\mathbf{31{,}2\\text{ g}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MUỐI +71 / +96',
          title: 'Tính muối sau phản ứng Kim loại + Acid trong 5 giây',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lập hệ phương trình tìm mol từng kim loại (thậm chí thiếu phương trình nếu có 3 kim loại!).',
          proMd: 'Áp thẳng: với $\\ce{HCl}$ lấy **$m_{\\text{KL}} + 71\\,n_{\\ce{H2}}$**; với $\\ce{H2SO4}$ loãng lấy **$m_{\\text{KL}} + 96\\,n_{\\ce{H2}}$** — đúng cho mọi hỗn hợp $2, 3, 4$ kim loại!',
          traps: [
            'Bẫy chọn $\\ce{CO}$ để khử $\\ce{Al2O3}$ hoặc $\\ce{MgO}$ — **SAI**! Kim loại mạnh từ $\\ce{Al}$ trở về trước chỉ điều chế bằng **điện phân nóng chảy**!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c6-l1-qc1',
            questionMd: 'Kim loại dẫn điện tốt nhất trong tất cả các kim loại là:',
            options: ['Copper ($\\ce{Cu}$)', 'Silver ($\\ce{Ag}$)', 'Gold ($\\ce{Au}$)', 'Aluminium ($\\ce{Al}$)'],
            correctIdx: 1,
            explainMd: 'Thứ tự dẫn điện giảm dần: $\\ce{Ag > Cu > Au > Al > Fe}$.',
          },
        ],
      },
      {
        id: 'g12-hoa-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Hợp kim · Sự ăn mòn kim loại & Phương pháp chống ăn mòn',
        titleCtst: 'Hợp kim & Sự ăn mòn kim loại',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Hợp kim:** Vật liệu chứa kim loại cơ bản + kim loại/phi kim khác (vd: Gang $2-5\\%\\text{C}$, Thép $<2\\%\\text{C}$, Inox $\\ce{Fe-Cr-Ni}$, Duralumin $\\ce{Al-Cu-Mg-Mn}$). Hợp kim thường **cứng hơn**, nhiệt độ nóng chảy **thấp hơn** kim loại thành phần.',
          '**Điều kiện ăn mòn điện hóa (ĐỦ CẢ 3):** (1) $2$ điện cực khác bản chất; (2) Tiếp xúc trực tiếp hoặc qua dây dẫn; (3) Cùng tiếp xúc $1$ dung dịch chất điện li. **Kim loại mạnh hơn là Anode bị ăn mòn!**',
          '**2 Phương pháp chống ăn mòn:** **Bảo vệ bề mặt** (sơn, mạ, tráng thiếc/kẽm) và **Phương pháp điện hóa** (gắn tấm **Zinc ($\\ce{Zn}$)** làm cực hi sinh vào vỏ tàu thép!).',
        ],
        formulas: [
          {
            label: 'Cơ chế ăn mòn điện hóa Gang/Thép trong không khí ẩm',
            latex: '$\\text{Anode (-): } \\ce{Fe -> Fe^{2+} + 2e};\\qquad \\text{Cathode (+): } \\ce{O2 + 2H2O + 4e -> 4OH^-}$',
            note: 'Sắt bị ăn mòn thành gỉ sắt $\\ce{Fe2O3.nH2O}$ nâu đỏ xốp',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c6-l2-d1',
            typeName: 'Dạng 1: Nhận diện ăn mòn hóa học vs ăn mòn điện hóa & Kim loại bị ăn mòn trước',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem có tạo ra kim loại thứ hai bám lên thanh kim loại ban đầu không (vd: nhúng $\\ce{Zn}$ vào $\\ce{CuSO4}$ hoặc $\\ce{HCl}$ có nhỏ vài giọt $\\ce{CuSO4}$ $\\Rightarrow$ sinh $\\ce{Cu}$ bám vào $\\ce{Zn}$ $\\Rightarrow$ ăn mòn điện hóa!).',
              'Xác định kim loại hoạt động mạnh hơn $\\Rightarrow$ bị ăn mòn trước (Anode).',
            ],
            examplePromptMd: 'Gắn một lá $\\ce{Zn}$ tiếp xúc với vỏ tàu bằng thép ($\\ce{Fe-C}$) ngâm trong nước biển. Kim loại nào bị ăn mòn và đóng vai trò cực gì?',
            exampleSolutionMd:
              'Vì $\\ce{Zn}$ mạnh hơn $\\ce{Fe}$ nên **$\\ce{Zn}$ đóng vai trò Anode ($-$) và bị ăn mòn trước**, bảo vệ vỏ tàu thép (Cathode).',
            practiceItems: [
              {
                id: 'g12-hoa-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xét $4$ thí nghiệm: (1) Đốt dây $\\ce{Fe}$ trong khí $\\ce{Cl2}$; (2) Ngâm hợp kim $\\ce{Fe-Cu}$ trong $\\ce{HCl}$; (3) Ngâm $\\ce{Zn}$ nguyên chất trong $\\ce{H2SO4}$ loãng; (4) Ngâm $\\ce{Fe}$ trong $\\ce{CuSO4}$. Có bao nhiêu thí nghiệm xảy ra ăn mòn điện hóa?',
                hintMd: '(2) có cặp $\\ce{Fe-Cu}$ trong $\\ce{HCl}$; (4) sinh $\\ce{Cu}$ bám lên $\\ce{Fe}$ tạo cặp $\\ce{Fe-Cu}$. (1) và (3) chỉ là ăn mòn hóa học.',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** thí nghiệm xảy ra ăn mòn điện hóa là (2) và (4).',
              },
              {
                id: 'g12-hoa-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hộp sữa bằng sắt tây (sắt tráng thiếc $\\ce{Sn}$) và tôn lợp nhà (sắt tráng kẽm $\\ce{Zn}$) đều bị xây xát sâu tới lớp sắt bên trong ngoài trời ẩm. Hỏi trường hợp nào sắt bị ăn mòn trước? (Nhập 1 cho sắt tây, 2 cho tôn tráng kẽm).',
                hintMd: 'So sánh độ mạnh: $\\ce{Zn > Fe > Sn}$. Với sắt tây ($\\ce{Fe-Sn}$), $\\ce{Fe}$ mạnh hơn $\\ce{Sn}$ nên $\\ce{Fe}$ bị ăn mòn!',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (sắt tây bị gỉ rất nhanh khi trầy xước; tôn tráng kẽm vẫn được $\\ce{Zn}$ hi sinh bảo vệ!).',
              },
            ],
          },
          {
            id: 'g12-hoa-c6-l2-d2',
            typeName: 'Dạng 2: Đếm số trường hợp xảy ra ăn mòn điện hóa & Thành phần hợp kim',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc kỹ trường hợp dung dịch có chứa ion kim loại yếu hơn hay không (chú ý $\\ce{FeCl3}$ chỉ tạo $\\ce{Fe^{2+}}$ chứ KHÔNG sinh kim loại $\\ce{Fe}$ bám lên $\\ce{Fe}$ hay $\\ce{Cu}$!).',
            ],
            examplePromptMd: 'Nhúng thanh $\\ce{Fe}$ vào dung dịch $\\ce{FeCl3}$ dư có xảy ra ăn mòn điện hóa không? Giải thích.',
            exampleSolutionMd:
              '**KHÔNG!** Vì phản ứng $\\ce{Fe + 2FeCl3 -> 3FeCl2}$ chỉ tạo muối tan, không tạo kim loại thứ hai bám vào thanh $\\ce{Fe}$ (chỉ là ăn mòn hóa học).',
            practiceItems: [
              {
                id: 'g12-hoa-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một mẫu gang chứa $4\\%$ Carbon và $96\\%$ Iron. Đốt cháy hoàn toàn $10\\text{ g}$ mẫu gang trong $\\ce{O2}$ dư thu được bao nhiêu gam $\\ce{CO2}$ (làm tròn 2 chữ số thập phân)?',
                hintMd: '$m_{\\text{C}} = 0{,}4\\text{ g} \\Rightarrow n_{\\ce{CO2}} = 0{,}4 / 12$. Nhân $44$.',
                expectedAnswer: '1.47',
                solutionMd: '$m_{\\ce{CO2}} = \\frac{0{,}4}{12} \\cdot 44 \\approx \\mathbf{1{,}47\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Để bảo vệ một tàu biển bằng phương pháp điện hóa, người ta gắn $20$ tấm $\\ce{Zn}$ nặng $13\\text{ kg}$ mỗi tấm vào vỏ tàu. Khi toàn bộ $\\ce{Zn}$ ($M=65$) bị ăn mòn hết thì đã chuyển đi bao nhiêu kmol electron?',
                hintMd: 'Tổng $m_{\\ce{Zn}} = 260\\text{ kg} = 4\\text{ kmol} \\Rightarrow n_e = 2 \\cdot 4$.',
                expectedAnswer: '8',
                solutionMd: '$n_e = 2 \\cdot \\frac{260}{65} = \\mathbf{8\\text{ kmol}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY FeCl3',
          title: 'Bắt bài 100% bẫy ăn mòn điện hóa với $\\ce{FeCl3}$',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Thấy kim loại nhúng vào dung dịch muối là vội khoanh ăn mòn điện hóa.',
          proMd: 'Nhúng $\\ce{Fe}$ (hoặc $\\ce{Cu}$) vào **$\\ce{FeCl3}$** chỉ tạo dung dịch muối $\\ce{Fe^{2+}}$, **KHÔNG** tạo kim loại bám nên **KHÔNG** có ăn mòn điện hóa! Chỉ khi nhúng $\\ce{Fe}$ vào $\\ce{CuSO4}, \\ce{AgNO3}$... mới có ăn mòn điện hóa!',
          traps: [
            'Bẫy nói "Tôn tráng kẽm và sắt tây có cơ chế bảo vệ như nhau khi bị xước" — **SAI**! Sắt tây ($\\ce{Fe-Sn}$) bị gỉ sắt nhanh hơn khi xước!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c6-l2-qc1',
            questionMd: 'Để bảo vệ vỏ tàu biển làm bằng thép theo phương pháp điện hóa, người ta thường gắn vào phần chìm dưới nước những tấm kim loại nào?',
            options: ['Copper ($\\ce{Cu}$)', 'Zinc ($\\ce{Zn}$)', 'Tin ($\\ce{Sn}$)', 'Lead ($\\ce{Pb}$)'],
            correctIdx: 1,
            explainMd: 'Zinc ($\\ce{Zn}$) hoạt động mạnh hơn Iron ($\\ce{Fe}$) nên đóng vai trò Anode bị ăn mòn thay cho vỏ tàu.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 7 ====================
  {
    id: 'g12-hoa-c7',
    grade: 12,
    semester: 2,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 7,
    titleKntt: 'Nguyên tố nhóm IA và nhóm IIA',
    titleCtst: 'Nguyên tố nhóm IA và nhóm IIA',
    ctstRef: 'Chương 7 · CTST Hóa học 12',
    lessons: [
      {
        id: 'g12-hoa-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Kim loại kiềm (Nhóm IA) · $\\ce{NaHCO3}$, $\\ce{Na2CO3}$ & Quy trình Solvay',
        titleCtst: 'Nguyên tố nhóm IA',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Kim loại nhóm IA ($\\ce{Li, Na, K, Rb, Cs}$):** $1$ electron lớp ngoài cùng ($ns^1$), mềm, nhẹ, $t^\\circ_{\\text{nc}}$ thấp; bảo quản trong dầu hỏa; phản ứng mãnh liệt với $\\ce{H2O}$ sinh $\\ce{MOH} + \\frac{1}{2}\\ce{H2}$.',
          '**Màu ngọn lửa đặc trưng:** $\\ce{Li}$ (đỏ tía), **$\\ce{Na}$ (vàng)**, **$\\ce{K}$ (tím nhạt)**.',
          '**$\\ce{NaHCO3}$ (Baking soda) vs $\\ce{Na2CO3}$ (Soda):** $\\ce{NaHCO3}$ có tính **lưỡng tính** (tác dụng cả $\\ce{HCl}$ lẫn $\\ce{NaOH}$), dễ bị nhiệt phân ($\\ce{2NaHCO3 ->[t^\\circ] Na2CO3 + CO2 + H2O}$), dùng làm thuốc đau dạ dày, bột nở; $\\ce{Na2CO3}$ bền nhiệt, sản xuất bằng **quy trình Solvay**.',
        ],
        formulas: [
          {
            label: 'Quy trình Solvay điều chế Soda (Na2CO3)',
            latex: '$\\ce{NaCl + NH3 + CO2 + H2O -> NaHCO3 v + NH4Cl};\\quad \\ce{2NaHCO3 ->[t^\\circ] Na2CO3 + CO2 + H2O}$',
            note: 'Dựa vào độ tan ít của $\\ce{NaHCO3}$ ở nhiệt độ thấp; tái tuần hoàn $\\ce{NH3}$ và $\\ce{CO2}$',
          },
        ],
        iupacTerms: [
          { formula: 'NaHCO3', iupacName: 'Sodium hydrogencarbonate', phonetic: '/ˈsoʊ.di.əm ˌhaɪ.drə.dʒənˈkɑː.bə.neɪt/', viName: 'Sodium hydrogencarbonate (Baking soda)' },
          { formula: 'Na2CO3', iupacName: 'Sodium carbonate', phonetic: '/ˈsoʊ.di.əm ˈkɑː.bə.neɪt/', viName: 'Sodium carbonate (Soda)' },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c7-l1-d1',
            typeName: 'Dạng 1: Kim loại kiềm/Oxide kiềm tác dụng $\\ce{H2O}$ & Nhiệt phân $\\ce{NaHCO3}$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Với $\\ce{Na, K}$: $n_{\\ce{OH^-}} = n_{\\text{KL}} = 2n_{\\ce{H2}}$.',
              'Với nhiệt phân $\\ce{NaHCO3}$: $n_{\\ce{Na2CO3}} = n_{\\ce{CO2}} = \\frac{1}{2}n_{\\ce{NaHCO3}}$.',
            ],
            examplePromptMd: 'Nhiệt phân hoàn toàn $16{,}8\\text{ g}$ $\\ce{NaHCO3}$ ($M=84$) thu được bao nhiêu gam $\\ce{Na2CO3}$ ($M=106$) và bao nhiêu lít $\\ce{CO2}$ (đkc)?',
            exampleSolutionMd:
              '$n_{\\ce{NaHCO3}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{Na2CO3}} = n_{\\ce{CO2}} = 0{,}1\\text{ mol}$.\n$m_{\\ce{Na2CO3}} = \\mathbf{10{,}6\\text{ g}}$; $V_{\\ce{CO2}} = 0{,}1 \\cdot 24{,}79 = \\mathbf{2{,}479\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hòa tan hoàn toàn $4{,}6\\text{ g}$ Sodium ($M=23$) vào nước dư thu được bao nhiêu lít khí $\\ce{H2}$ ở đkc (làm tròn 2 chữ số thập phân)?',
                hintMd: '$n_{\\ce{Na}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0{,}1\\text{ mol}$. Nhân $24{,}79$.',
                expectedAnswer: '2.48',
                solutionMd: '$V_{\\ce{H2}} = 0{,}1 \\cdot 24{,}79 = 2{,}479 \\approx \\mathbf{2{,}48\\text{ L}}$.',
              },
              {
                id: 'g12-hoa-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hòa tan $6{,}2\\text{ g}$ $\\ce{Na2O}$ ($M=62$) vào nước được $200\\text{ mL}$ dung dịch $\\ce{NaOH}$. Tính nồng độ mol (M) của dung dịch $\\ce{NaOH}$ thu được.',
                hintMd: '$n_{\\ce{Na2O}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{NaOH}} = 0{,}2\\text{ mol}$. Chia $0{,}2\\text{ L}$.',
                expectedAnswer: '1',
                solutionMd: '$C_M = \\frac{0{,}2}{0{,}2} = \\mathbf{1\\text{ M}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c7-l1-d2',
            typeName: 'Dạng 2: Bài toán đổ từ từ $\\ce{HCl}$ vào hỗn hợp $\\ce{Na2CO3 + NaHCO3}$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổ từ từ $\\ce{H^+}$ vào $\\ce{CO3^{2-}}$ xảy ra **2 nấc**: (1) $\\ce{H^+ + CO3^{2-} -> HCO3^-}$ (chưa có khí); (2) $\\ce{H^+ + HCO3^- -> CO2 ^ + H2O}$ (mới có khí!).',
              'Do đó $n_{\\ce{CO2}} = n_{\\ce{H^+}} - n_{\\ce{CO3^{2-}}}$ (khi $n_{\\ce{CO3^{2-}}} < n_{\\ce{H^+}} < 2n_{\\ce{CO3^{2-}}} + n_{\\ce{HCO3^-}}$).',
            ],
            examplePromptMd: 'Nhỏ từ từ $150\\text{ mL}$ $\\ce{HCl}$ $1\\text{ M}$ vào dung dịch chứa $0{,}1\\text{ mol }\\ce{Na2CO3}$. Tính số mol khí $\\ce{CO2}$ thoát ra.',
            exampleSolutionMd:
              'Nấc 1 tiêu thụ $0{,}1\\text{ mol }\\ce{H^+}$ chuyển hết $\\ce{CO3^{2-}}$ thành $\\ce{HCO3^-}$.\nCòn dư $0{,}05\\text{ mol }\\ce{H^+}$ sinh đúng $\\mathbf{0{,}05\\text{ mol}}$ khí $\\ce{CO2}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nhỏ từ từ dung dịch chứa $0{,}25\\text{ mol }\\ce{HCl}$ vào dung dịch chứa $0{,}15\\text{ mol }\\ce{Na2CO3}$ và $0{,}1\\text{ mol }\\ce{NaHCO3}$. Tính số mol khí $\\ce{CO2}$ thoát ra.',
                hintMd: 'Dùng ngay công thức $n_{\\ce{CO2}} = n_{\\ce{H^+}} - n_{\\ce{CO3^{2-}}} = 0{,}25 - 0{,}15$.',
                expectedAnswer: '0.1',
                solutionMd: '$n_{\\ce{CO2}} = 0{,}25 - 0{,}15 = \\mathbf{0{,}1\\text{ mol}}$.',
              },
              {
                id: 'g12-hoa-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Hòa tan $9{,}5\\text{ g}$ hỗn hợp $\\ce{Na2CO3}$ và $\\ce{NaHCO3}$ bằng $\\ce{HCl}$ dư thấy thoát ra $2{,}479\\text{ L}$ khí $\\ce{CO2}$ (đkc). Nếu đem nung nóng $9{,}5\\text{ g}$ hỗn hợp này đến khối lượng không đổi thì thu được bao nhiêu gam chất rắn?',
                hintMd: 'Giải hệ $x + y = 0{,}1$ và $106x + 84y = 9{,}5 \\Rightarrow x = y = 0{,}05\\text{ mol}$. Khi nung, $0{,}05\\text{ mol }\\ce{NaHCO3}$ tạo $0{,}025\\text{ mol }\\ce{Na2CO3}$.',
                expectedAnswer: '7.95',
                solutionMd: 'Giải hệ ra $n_{\\ce{Na2CO3}} = 0{,}05\\text{ mol}$, $n_{\\ce{NaHCO3}} = 0{,}05\\text{ mol}$. Sau nung tổng $n_{\\ce{Na2CO3}} = 0{,}05 + 0{,}025 = 0{,}075\\text{ mol} \\Rightarrow m = 0{,}075 \\cdot 106 = \\mathbf{7{,}95\\text{ g}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐỔ TỪ TỪ H+ 10s',
          title: 'Phân biệt chiều đổ $\\ce{HCl} \\to \\ce{Na2CO3}$ và chiều ngược lại',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Viết phương trình tổng cộng nên tính sai hẳn số mol khí $\\ce{CO2}$.',
          proMd: 'Đổ **từ từ Acid vào Muối**: $n_{\\ce{CO2}} = n_{\\ce{H^+}} - n_{\\ce{CO3^{2-}}}$! Còn đổ **từ từ Muối vào Acid dư**: có khí ngay lập tức ($n_{\\ce{CO2}} = n_{\\ce{H^+}} / 2$ nếu muối chỉ có $\\ce{CO3^{2-}}$)!',
          traps: [
            'Bẫy nói "Dung dịch $\\ce{Na2CO3}$ có $\\text{pH} = 7$" — **SAI**! Ion $\\ce{CO3^{2-}}$ bị thủy phân tạo $\\ce{OH^-}$ nên dung dịch $\\ce{Na2CO3}$ có môi trường **kiềm ($\\text{pH} > 7$)**!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c7-l1-qc1',
            questionMd: 'Hợp chất dùng làm bột nở trong thực phẩm và thuốc giảm đau dạ dày do thừa acid là:',
            options: ['$\\ce{Na2CO3}$', '$\\ce{NaHCO3}$', '$\\ce{NaOH}$', '$\\ce{NaCl}$'],
            correctIdx: 1,
            explainMd: '$\\ce{NaHCO3}$ (baking soda) phân hủy sinh khí $\\ce{CO2}$ làm xốp bánh và trung hòa dịu nhẹ acid $\\ce{HCl}$ dạ dày.',
          },
        ],
      },
      {
        id: 'g12-hoa-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Kim loại kiềm thổ (Nhóm IIA) · Nước cứng & Cách làm mềm nước cứng',
        titleCtst: 'Nguyên tố nhóm IIA & Nước cứng',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Kim loại nhóm IIA ($\\ce{Be, Mg, Ca, Sr, Ba}$):** Cấu hình $ns^2$; $\\ce{Ca, Sr, Ba}$ phản ứng $\\ce{H2O}$ ở nhiệt độ thường, $\\ce{Mg}$ phản ứng chậm với nước nóng, $\\ce{Be}$ không phản ứng $\\ce{H2O}$. Màu ngọn lửa: $\\ce{Ca}$ (đỏ cam), $\\ce{Sr}$ (đỏ son), $\\ce{Ba}$ (lục vàng).',
          '**Phân loại nước cứng (nhiều $\\ce{Ca^{2+}, Mg^{2+}}$):** **Tạm thời** (chứa $\\ce{HCO3^-}$); **Vĩnh cửu** (chứa $\\ce{Cl^-, SO4^{2-}}$); **Toàn phần** (cả hai).',
          '**Làm mềm nước cứng:** Đun sôi / dùng $\\ce{Ca(OH)2}$ vừa đủ chỉ làm mềm nước cứng **tạm thời**; dùng **$\\ce{Na2CO3}$**, **$\\ce{Na3PO4}$** hoặc **nhựa trao đổi ion** làm mềm được **MỌI loại nước cứng**!',
        ],
        formulas: [
          {
            label: 'Thạch cao & Đá vôi',
            latex: '$\\text{Đá vôi: }\\ce{CaCO3};\\quad \\text{Thạch cao sống: }\\ce{CaSO4.2H2O};\\quad \\text{Thạch cao nung: }\\ce{CaSO4.H2O}$',
            note: 'Thạch cao nung ($\\ce{CaSO4.H2O}$ hoặc $\\ce{CaSO4.0{,}5H2O}$) dùng bó bột, đúc tượng!',
          },
          {
            label: 'Bài toán CO2 + Ca(OH)2 / Ba(OH)2 (Đồ thị hình thang/tam giác)',
            latex: '$n_{\\ce{CaCO3}} = n_{\\ce{CO2}}\\text{ (nhánh lên)};\\qquad n_{\\ce{CaCO3}} = n_{\\ce{OH^-}} - n_{\\ce{CO2}}\\text{ (nhánh xuống)}$',
            note: 'Cực nhanh giải 2 trường hợp kết tủa trong 10 giây!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c7-l2-d1',
            typeName: 'Dạng 1: Phân loại & Chọn hóa chất làm mềm nước cứng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhìn anion đi kèm $\\ce{Ca^{2+}, Mg^{2+}}$: chỉ có $\\ce{HCO3^-}$ là tạm thời; chỉ có $\\ce{Cl^-, SO4^{2-}}$ là vĩnh cửu; có cả hai là toàn phần.',
              'Muốn làm mềm vĩnh cửu/toàn phần: chốt **$\\ce{Na2CO3}$** hoặc **$\\ce{Na3PO4}$** (KHÔNG chọn $\\ce{HCl}$ hay đun sôi!).',
            ],
            examplePromptMd: 'Một mẫu nước cứng chứa các ion $\\ce{Ca^{2+}, Mg^{2+}, HCO3^-, Cl^-}$. Mẫu nước này thuộc loại nước cứng nào và dùng chất nào sau đây làm mềm được: $\\ce{HCl},\\; \\ce{Na2CO3},\\; \\ce{Ca(OH)2}$?',
            exampleSolutionMd:
              'Chứa cả $\\ce{HCO3^-}$ và $\\ce{Cl^-}$ $\\Rightarrow$ **nước cứng toàn phần**. Chỉ dùng **$\\ce{Na2CO3}$** làm kết tủa hết $\\ce{Ca^{2+}, Mg^{2+}}$!',
            practiceItems: [
              {
                id: 'g12-hoa-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Để làm mềm $10\\text{ L}$ nước cứng chứa $0{,}01\\text{ M }\\ce{CaCl2}$ và $0{,}005\\text{ M }\\ce{MgSO4}$ cần tối thiểu bao nhiêu gam $\\ce{Na2CO3}$ ($M=106$)?',
                hintMd: 'Tổng $n_{\\ce{Ca^{2+}} + \\ce{Mg^{2+}}} = 10(0{,}01 + 0{,}005) = 0{,}15\\text{ mol} = n_{\\ce{Na2CO3}}$.',
                expectedAnswer: '15.9',
                solutionMd: '$m_{\\ce{Na2CO3}} = 0{,}15 \\cdot 106 = \\mathbf{15{,}9\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đun sôi một mẫu nước cứng tạm thời chứa $0{,}04\\text{ mol }\\ce{Ca(HCO3)2}$ thu được tối đa bao nhiêu gam kết tủa $\\ce{CaCO3}$?',
                hintMd: '$\\ce{Ca(HCO3)2 ->[t^\\circ] CaCO3 v + CO2 ^ + H2O} \\Rightarrow n_{\\ce{CaCO3}} = 0{,}04\\text{ mol}$.',
                expectedAnswer: '4',
                solutionMd: '$m_{\\ce{CaCO3}} = 0{,}04 \\cdot 100 = \\mathbf{4\\text{ g}}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c7-l2-d2',
            typeName: 'Dạng 2: Dẫn $\\ce{CO2}$ vào dung dịch $\\ce{Ca(OH)2}$ hoặc $\\ce{Ba(OH)2}$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $n_{\\ce{OH^-}} = 2n_{\\ce{Ca(OH)2}}$ và so sánh tỉ lệ $T = \\frac{n_{\\ce{OH^-}}}{n_{\\ce{CO2}}}$.',
              'Nếu $1 < T < 2$ (nhánh xuống): dùng thẳng $n_{\\downarrow} = n_{\\ce{OH^-}} - n_{\\ce{CO2}}$!',
            ],
            examplePromptMd: 'Hấp thụ hoàn toàn $0{,}3\\text{ mol }\\ce{CO2}$ vào $200\\text{ mL}$ dung dịch $\\ce{Ca(OH)2}$ $1\\text{ M}$. Tính khối lượng kết tủa thu được.',
            exampleSolutionMd:
              '$n_{\\ce{OH^-}} = 2 \\cdot 0{,}2 = 0{,}4\\text{ mol}$. Vì $0{,}2 < 0{,}3 < 0{,}4$ (nhánh xuống):\n$n_{\\ce{CaCO3}} = n_{\\ce{OH^-}} - n_{\\ce{CO2}} = 0{,}4 - 0{,}3 = 0{,}1\\text{ mol} \\Rightarrow m_{\\downarrow} = \\mathbf{10\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hấp thụ $0{,}25\\text{ mol }\\ce{CO2}$ vào dung dịch chứa $0{,}2\\text{ mol }\\ce{Ba(OH)2}$ thu được bao nhiêu gam kết tủa $\\ce{BaCO3}$ ($M=197$)?',
                hintMd: '$n_{\\ce{OH^-}} = 0{,}4\\text{ mol} \\Rightarrow n_{\\downarrow} = 0{,}4 - 0{,}25 = 0{,}15\\text{ mol}$.',
                expectedAnswer: '29.55',
                solutionMd: '$m_{\\ce{BaCO3}} = 0{,}15 \\cdot 197 = \\mathbf{29{,}55\\text{ g}}$.',
              },
              {
                id: 'g12-hoa-c7-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Dẫn $V$ lít $\\ce{CO2}$ (đkc) vào dung dịch chứa $0{,}2\\text{ mol }\\ce{Ca(OH)2}$ thu được $10\\text{ g}$ kết tủa. Giá trị **lớn nhất** của $V$ bằng bao nhiêu lít (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Giá trị $V$ lớn nhất ứng với nhánh xuống: $n_{\\ce{CO2}} = n_{\\ce{OH^-}} - n_{\\downarrow} = 0{,}4 - 0{,}1 = 0{,}3\\text{ mol}$.',
                expectedAnswer: '7.44',
                solutionMd: '$V_{\\max} = 0{,}3 \\cdot 24{,}79 = 7{,}437 \\approx \\mathbf{7{,}44\\text{ L}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHÁNH XUỐNG OH- - CO2',
          title: 'Công thức $n_{\\downarrow} = n_{\\ce{OH^-}} - n_{\\ce{CO2}}$ giải bài $\\ce{CO2}$ + kiềm trong 5 giây',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lập 2 phương trình tạo $\\ce{CaCO3}$ và $\\ce{Ca(HCO3)2}$ rồi giải hệ $x, y$.',
          proMd: 'Khi $\\ce{CO2}$ nằm giữa $n_{\\ce{Ca(OH)2}}$ và $2n_{\\ce{Ca(OH)2}}$, lấy thẳng **$n_{\\downarrow} = n_{\\ce{OH^-}} - n_{\\ce{CO2}}$**!',
          traps: [
            'Bẫy nói "Độ tan của muối $\\ce{MSO4}$ nhóm IIA tăng dần từ $\\ce{Mg}$ đến $\\ce{Ba}$" — **SAI**! Độ tan $\\ce{MSO4}$ **GIẢM** dần ($\\ce{MgSO4}$ tan tốt, $\\ce{BaSO4}$ kết tủa trắng!), ngược với $\\ce{M(OH)2}$ tăng dần!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c7-l2-qc1',
            questionMd: 'Chất nào sau đây có thể làm mềm được CẢ nước cứng tạm thời lẫn nước cứng vĩnh cửu?',
            options: ['$\\ce{HCl}$', '$\\ce{Na2CO3}$', '$\\ce{Ca(OH)2}$', '$\\ce{NaCl}$'],
            correctIdx: 1,
            explainMd: 'Ion $\\ce{CO3^{2-}}$ kết tủa được cả $\\ce{Ca^{2+}}$ và $\\ce{Mg^{2+}}$ trong mọi loại nước cứng.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 8 ====================
  {
    id: 'g12-hoa-c8',
    grade: 12,
    semester: 2,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 8,
    titleKntt: 'Sơ lược về dãy kim loại chuyển tiếp thứ nhất và Phức chất',
    titleCtst: 'Sơ lược về dãy kim loại chuyển tiếp thứ nhất và Phức chất',
    ctstRef: 'Chương 8 · CTST Hóa học 12',
    lessons: [
      {
        id: 'g12-hoa-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Dãy kim loại chuyển tiếp thứ nhất (Sc → Cu) & Chuẩn độ $\\ce{Fe^{2+}}$ bằng $\\ce{KMnO4}$',
        titleCtst: 'Đại cương kim loại chuyển tiếp dãy thứ nhất',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Dãy kim loại chuyển tiếp thứ nhất ($Z = 21 - 29$):** $\\ce{Sc, Ti, V, Cr, Mn, Fe, Co, Ni, Cu}$ — nguyên tố họ $d$, có nhiều trạng thái oxi hóa, tạo hợp chất có màu sắc phong phú và dùng làm xúc tác.',
          '**2 cấu hình electron đặc biệt (bán bão hòa / bão hòa $3d$):** **$\\ce{Cr}$ ($Z=24$): $[\\ce{Ar}]3d^5 4s^1$** và **$\\ce{Cu}$ ($Z=29$): $[\\ce{Ar}]3d^{10} 4s^1$**. Khi tạo ion, electron lớp **$4s$ mất trước $3d$**!',
          '**Chuẩn độ $\\ce{Fe^{2+}}$ bằng $\\ce{KMnO4}$ trong $\\ce{H2SO4}$ loãng:** Tỉ lệ **$5\\ce{Fe^{2+}} : 1\\ce{MnO4^-}$**; không cần chất chỉ thị ngoài vì dung dịch chuyển từ không màu sang **hồng nhạt bền $20\\text{ s}$** tại điểm tương đương!',
        ],
        formulas: [
          {
            label: 'Phương trình chuẩn độ Fe2+ bằng KMnO4 (Chuẩn SGK 2018)',
            latex: '$\\ce{5Fe^{2+} + MnO4^- + 8H^+ -> 5Fe^{3+} + Mn^{2+} + 4H2O}$',
            note: 'Cực hot câu thực hành Trả lời ngắn THPT 2027: $n_{\\ce{Fe^{2+}}} = 5\\,n_{\\ce{KMnO4}}$!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c8-l1-d1',
            typeName: 'Dạng 1: Cấu hình electron nguyên tử/ion kim loại chuyển tiếp & Số oxi hóa',
            level: 'THONG_HIEU',
            methodSteps: [
              'Viết cấu hình nguyên tử (nhớ ngoại lệ $\\ce{Cr}: 3d^5 4s^1$ và $\\ce{Cu}: 3d^{10} 4s^1$).',
              'Tạo ion dương: rút electron ở phân lớp ngoài cùng **$4s$ trước**, rồi mới rút đến $3d$.',
            ],
            examplePromptMd: 'Viết cấu hình electron của nguyên tử $\\ce{Fe}$ ($Z=26$) và ion $\\ce{Fe^{2+}}$, $\\ce{Fe^{3+}}$. Cho biết số electron độc thân trong ion $\\ce{Fe^{3+}}$.',
            exampleSolutionMd:
              '$\\ce{Fe}: [\\ce{Ar}]3d^6 4s^2 \\Rightarrow \\ce{Fe^{2+}}: [\\ce{Ar}]3d^6$; $\\ce{Fe^{3+}}: [\\ce{Ar}]3d^5$.\nPhân lớp $3d^5$ có $5$ orbital chứa mỗi ô $1$ electron $\\Rightarrow$ có **$5$** electron độc thân.',
            practiceItems: [
              {
                id: 'g12-hoa-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ion $\\ce{Cu^{2+}}$ ($Z=29$) có bao nhiêu electron ở phân lớp $3d$?',
                hintMd: '$\\ce{Cu}: [\\ce{Ar}]3d^{10} 4s^1$, mất $1e$ ở $4s$ và $1e$ ở $3d$ còn $3d^9$.',
                expectedAnswer: '9',
                solutionMd: '$\\ce{Cu^{2+}}: [\\ce{Ar}]3d^9 \\Rightarrow$ có **$9$** electron ở phân lớp $3d$.',
              },
              {
                id: 'g12-hoa-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nguyên tử Chromium ($\\ce{Cr}$, $Z=24$) ở trạng thái cơ bản có tổng cộng bao nhiêu electron độc thân?',
                hintMd: '$[\\ce{Ar}]3d^5 4s^1$ có $5$ electron độc thân ở $3d$ và $1$ electron độc thân ở $4s$.',
                expectedAnswer: '6',
                solutionMd: 'Tổng số electron độc thân $= 5 + 1 = \\mathbf{6}$.',
              },
            ],
          },
          {
            id: 'g12-hoa-c8-l1-d2',
            typeName: 'Dạng 2: Bài toán thực hành Chuẩn độ $\\ce{FeSO4}$ bằng $\\ce{KMnO4}$ trong $\\ce{H2SO4}$ loãng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $n_{\\ce{KMnO4}} = C_M \\cdot V$ (lấy giá trị thể tích trung bình của 3 lần chuẩn độ nếu có bảng!).',
              'Áp dụng $n_{\\ce{Fe^{2+}}} = 5\\,n_{\\ce{KMnO4}}$ rồi suy ra nồng độ hoặc độ tinh khiết mẫu muối sắt.',
            ],
            examplePromptMd: 'Để chuẩn độ $10{,}0\\text{ mL}$ dung dịch $\\ce{FeSO4}$ (trong $\\ce{H2SO4}$ loãng) cần vừa đủ $12{,}0\\text{ mL}$ dung dịch $\\ce{KMnO4}$ $0{,}02\\text{ M}$. Tính nồng độ mol của dung dịch $\\ce{FeSO4}$.',
            exampleSolutionMd:
              '$C_M(\\ce{FeSO4}) \\cdot 10 = 5 \\cdot 0{,}02 \\cdot 12 \\Rightarrow C_M = \\mathbf{0{,}12\\text{ M}}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chuẩn độ $20{,}0\\text{ mL}$ dung dịch $\\ce{FeSO4}$ trong môi trường $\\ce{H2SO4}$ loãng tiêu tốn trung bình $16{,}0\\text{ mL}$ dung dịch $\\ce{KMnO4}$ $0{,}025\\text{ M}$. Tính nồng độ mol (M) của $\\ce{FeSO4}$.',
                hintMd: 'Dùng $C_1 V_1 = 5 C_2 V_2 \\Rightarrow C_1 = \\frac{5 \\cdot 0{,}025 \\cdot 16}{20}$.',
                expectedAnswer: '0.1',
                solutionMd: '$C_M(\\ce{FeSO4}) = \\frac{2}{20} = \\mathbf{0{,}1\\text{ M}}$.',
              },
              {
                id: 'g12-hoa-c8-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Hòa tan $1{,}52\\text{ g}$ mẫu muối $\\ce{FeSO4}$ ($M=152$) không tinh khiết thành $100\\text{ mL}$ dung dịch. Lấy $10{,}0\\text{ mL}$ đem chuẩn độ trong $\\ce{H2SO4}$ loãng cần $18{,}0\\text{ mL}$ $\\ce{KMnO4}$ $0{,}01\\text{ M}$. Tính phần trăm độ tinh khiết của mẫu $\\ce{FeSO4}$.',
                hintMd: 'Trong $10\\text{ mL}$: $n_{\\ce{Fe^{2+}}} = 5\\cdot 0{,}018\\cdot 0{,}01 = 0{,}0009\\text{ mol}$. Trong $100\\text{ mL}$ gấp $10$ lần $= 0{,}009\\text{ mol}$ ($1{,}368\\text{ g}$).',
                expectedAnswer: '90',
                solutionMd: '$m_{\\ce{FeSO4}} = 0{,}009 \\cdot 152 = 1{,}368\\text{ g} \\Rightarrow \\% = \\frac{1{,}368}{1{,}52}\\cdot 100\\% = \\mathbf{90\\%}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY MÔI TRƯỜNG HCl',
          title: 'Tại sao chuẩn độ $\\ce{Fe^{2+}}$ dùng $\\ce{H2SO4}$ loãng mà KHÔNG dùng $\\ce{HCl}$?',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Nghĩ rằng acid nào tạo môi trường $\\ce{H^+}$ cũng giống nhau.',
          proMd: 'Nếu dùng $\\ce{HCl}$ thì $\\ce{KMnO4}$ sẽ **oxi hóa luôn $\\ce{Cl^-}$ thành khí $\\ce{Cl2}$** làm sai lệch kết quả chuẩn độ! Còn dùng $\\ce{HNO3}$ thì $\\ce{HNO3}$ oxi hóa trước $\\ce{Fe^{2+}}$!',
          traps: [
            'Bẫy câu hỏi tỉ lệ pha loãng: lấy $10\\text{ mL}$ từ bình định mức $100\\text{ mL}$ đem chuẩn độ thì kết quả cuối cùng phải **nhân $10$**!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c8-l1-qc1',
            questionMd: 'Màu sắc đặc trưng của dung dịch muối $\\ce{CuSO4}$ loãng và $\\ce{FeCl3}$ lần lượt là:',
            options: [
              'Xanh lam và vàng nâu',
              'Xanh lục nhạt và hồng tím',
              'Không màu và đỏ gạch',
              'Vàng chanh và tím đen',
            ],
            correctIdx: 0,
            explainMd: 'Phức aqua $[\\ce{Cu(H2O)6}]^{2+}$ có màu xanh lam; dung dịch $\\ce{Fe^{3+}}$ có màu vàng nâu.',
          },
        ],
      },
      {
        id: 'g12-hoa-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Sơ lược về Phức chất: Nguyên tử trung tâm, Phối tử, Dạng hình học & Phản ứng thế phối tử',
        titleCtst: 'Sơ lược về Phức chất',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Cấu tạo phức chất:** Gồm **nguyên tử trung tâm** (cation kim loại chuyển tiếp có orbital trống nhận cặp $e$) + các **phối tử (ligand)** cho cặp $e$ tạo **liên kết cho – nhận** (như $\\ce{H2O, NH3, Cl^-, CN^-, OH^-}$).',
          '**3 dạng hình học phổ biến:** **Bát diện** ($6$ phối tử: $[\\ce{Cu(H2O)6}]^{2+}, [\\ce{Fe(H2O)6}]^{3+}$); **Tứ diện** ($4$ phối tử: $[\\ce{CoCl4}]^{2-}, [\\ce{Zn(OH)4}]^{2-}$); **Vuông phẳng** ($4$ phối tử: $[\\ce{PtCl4}]^{2-}$, thuốc trị ung thư *cisplatin* $[\\ce{Pt(NH3)2Cl2}]$).',
          '**Phản ứng thay thế phối tử:** Nhỏ $\\ce{NH3}$ dư vào $\\ce{CuSO4}$ tạo phức $[\\ce{Cu(NH3)4(H2O)2}]^{2+}$ màu **xanh lam thẫm**; nhỏ $\\ce{HCl}$ đặc vào $\\ce{CuSO4}$ tạo phức $[\\ce{CuCl4}]^{2-}$ màu **vàng**!',
        ],
        formulas: [
          {
            label: 'Tính điện tích cầu nội phức chất',
            latex: '$q_{\\text{phức}} = \\text{số oxi hóa } M + \\sum (n_i \\cdot q_{\\text{phối tử }i})$',
            note: 'Phối tử trung hòa ($\\ce{H2O, NH3, CO}$): $q = 0$; phối tử anion ($\\ce{Cl^-, OH^-, CN^-}$): $q = -1$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-c8-l2-d1',
            typeName: 'Dạng 1: Xác định số oxi hóa nguyên tử trung tâm, số phối trí & dạng hình học phức chất',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số liên kết cho – nhận từ phối tử vào nguyên tử trung tâm $\\Rightarrow$ số phối trí (thường $4$ hoặc $6$).',
              'Cân bằng tổng điện tích cầu nội để suy ra số oxi hóa của kim loại trung tâm.',
            ],
            examplePromptMd: 'Xác định nguyên tử trung tâm, số oxi hóa của nó, phối tử và số phối trí trong phức chất $\\ce{K4[Fe(CN)6]}$.',
            exampleSolutionMd:
              'Cầu nội $[\\ce{Fe(CN)6}]^{4-}$. Phối tử là $\\ce{CN^-}$ ($q = -1$), số phối trí $= \\mathbf{6}$ (dạng bát diện).\nSố oxi hóa của $\\ce{Fe}$: $x + 6(-1) = -4 \\Rightarrow x = \\mathbf{+2}$.',
            practiceItems: [
              {
                id: 'g12-hoa-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Số oxi hóa của nguyên tử trung tâm Platinum ($\\ce{Pt}$) trong phức chất cisplatin $[\\ce{Pt(NH3)2Cl2}]$ bằng bao nhiêu?',
                hintMd: 'Phức trung hòa ($q = 0$), $\\ce{NH3}$ có $q = 0$, $\\ce{Cl^-}$ có $q = -1$. Giải $x + 2(0) + 2(-1) = 0$.',
                expectedAnswer: '2',
                solutionMd: '$x - 2 = 0 \\Rightarrow x = \\mathbf{+2}$.',
              },
              {
                id: 'g12-hoa-c8-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tổng số phối tử (số phối trí) trong cầu nội của phức chất $[\\ce{Cu(NH3)4(H2O)2}]^{2+}$ bằng bao nhiêu?',
                hintMd: 'Cộng $4$ phối tử $\\ce{NH3}$ và $2$ phối tử $\\ce{H2O}$.',
                expectedAnswer: '6',
                solutionMd: 'Số phối trí $= 4 + 2 = \\mathbf{6}$ (dạng bát diện).',
              },
            ],
          },
          {
            id: 'g12-hoa-c8-l2-d2',
            typeName: 'Dạng 2: Phản ứng thay thế phối tử & Hiện tượng màu sắc thí nghiệm SGK 2018',
            level: 'VAN_DUNG',
            methodSteps: [
              'Ghi nhớ $3$ phản ứng màu kinh điển của $\\ce{Cu^{2+}}$: với $\\ce{H2O}$ (xanh lam nhạt) $\\xrightarrow{+\\ce{NH3}\\text{ dư}}$ xanh lam thẫm; $\\xrightarrow{+\\ce{HCl}\\text{ đặc}}$ vàng ($[\\ce{CuCl4}]^{2-}$).',
              'Mỗi phối tử mới đẩy ra số phối tử $\\ce{H2O}$ tương ứng với sự thay đổi số phối trí.',
            ],
            examplePromptMd: 'Nhỏ từ từ dung dịch $\\ce{NH3}$ đến dư vào dung dịch $\\ce{CuSO4}$ thấy hiện tượng gì? Viết công thức phức chất tạo thành.',
            exampleSolutionMd:
              'Ban đầu xuất hiện kết tủa xanh nhạt $\\ce{Cu(OH)2}$, sau đó kết tủa tan tạo dung dịch màu **xanh lam thẫm** chứa phức chất **$[\\ce{Cu(NH3)4(H2O)2}]^{2+}$**.',
            practiceItems: [
              {
                id: 'g12-hoa-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong phản ứng thay thế phối tử $[\\ce{Cu(H2O)6}]^{2+} + 4\\ce{Cl^-} \\rightleftharpoons [\\ce{CuCl4}]^{2-} + x\\ce{H2O}$. Hệ số $x$ bằng bao nhiêu?',
                hintMd: 'Cân bằng số phân tử $\\ce{H2O}$ hai vế: toàn bộ $6$ phân tử $\\ce{H2O}$ bị đẩy ra.',
                expectedAnswer: '6',
                solutionMd: 'Từ bát diện ($6$) chuyển sang tứ diện ($4$): tách ra **$6$** phân tử $\\ce{H2O}$.',
              },
              {
                id: 'g12-hoa-c8-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho phức chất bát diện $[\\ce{Co(NH3)5Cl}]\\ce{Cl2}$. Khi cho $0{,}1\\text{ mol}$ phức chất này tác dụng với dung dịch $\\ce{AgNO3}$ dư, chỉ có các ion $\\ce{Cl^-}$ ở **cầu ngoại** kết tủa. Tính số mol $\\ce{AgCl}$ thu được.',
                hintMd: 'Trong ngoặc vuông có $1\\ce{Cl}$ (cầu nội, không kết tủa); ngoài ngoặc vuông có $2\\ce{Cl^-}$ (cầu ngoại).',
                expectedAnswer: '0.2',
                solutionMd: 'Mỗi phân tử phân li $2\\ce{Cl^-}$ ở cầu ngoại $\\Rightarrow n_{\\ce{AgCl}} = 2 \\cdot 0{,}1 = \\mathbf{0{,}2\\text{ mol}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CẦU NGOẠI KẾT TỦA',
          title: 'Phân biệt cầu nội $[...]$ và cầu ngoại khi gặp $\\ce{AgNO3}$',
          standardTime: '1 phút 30 giây',
          proTime: '10 giây',
          standardMd: 'Đếm toàn bộ nguyên tử $\\ce{Cl}$ trong công thức rồi nhân hết với $\\ce{Ag^+}$.',
          proMd: 'Trong dung dịch nước, các phối tử nằm trong ngoặc vuông **$[...]$ (cầu nội)** liên kết bền với kim loại trung tâm nên **KHÔNG** tách ra tự do; chỉ các ion nằm **ngoài ngoặc vuông (cầu ngoại)** mới phản ứng tạo kết tủa với $\\ce{AgNO3}$!',
          traps: [
            'Bẫy nhầm dạng hình học của $[\\ce{Pt(NH3)2Cl2}]$ (vuông phẳng — có đồng phân cis/trans) với $[\\ce{CoCl4}]^{2-}$ (tứ diện — không có đồng phân cis/trans)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-hoa-c8-l2-qc1',
            questionMd: 'Liên kết giữa nguyên tử trung tâm và phối tử trong phức chất là loại liên kết nào?',
            options: [
              'Liên kết ion',
              'Liên kết cho – nhận (cộng hóa trị phối trí)',
              'Liên kết hydrogen',
              'Tương tác van der Waals',
            ],
            correctIdx: 1,
            explainMd: 'Phối tử cung cấp cặp electron chưa liên kết cho orbital trống của nguyên tử trung tâm tạo liên kết cho – nhận.',
          },
        ],
      },
    ],
  },
]
