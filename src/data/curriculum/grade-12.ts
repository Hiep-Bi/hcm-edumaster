import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_12_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 12 (TRỌNG ĐIỂM TN THPT 2027 & V-ACT) ====================
  {
    id: 'g12-toan-c1',
    grade: 12,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Ứng dụng Đạo hàm · Ghép trục Hàm hợp & Nguyên hàm – Tích phân',
    titleCtst: 'Khảo sát Hàm số · Tiệm cận xiên & Tích phân ứng dụng',
    ctstRef: 'Chương 1 & 4 · CTST Toán 12',
    lessons: [
      {
        id: 'les-toan12-gheptrục',
        lessonNumber: 1,
        titleKntt: 'Khảo sát Hàm số, Tiệm cận xiên & Phương pháp Ghép trục 3 dòng',
        titleCtst: 'Đơn điệu, Cực trị, Tiệm cận xiên & Ghép trục hàm hợp',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Tiệm cận xiên (GDPT 2018):** Với hàm $y = \\frac{ax^2+bx+c}{dx+e}$, chia đa thức ra $y = mx + n + \\frac{k}{dx+e} \\Rightarrow$ TCX là $y = mx + n$.',
          '**Ghép trục 3 dòng** xử lý mọi bài cực trị/tương giao $y = f(u(x))$ trong 45 giây: Dòng 1 ($x$) → Dòng 2 ($u$ chèn cực trị $f$) → Dòng 3 ($f(u)$).',
          'Không bao giờ kết luận đơn điệu trên khoảng chứa điểm gián đoạn (TCĐ)!',
        ],
        formulas: [
          { label: 'Dòng 1–2–3 Ghép trục', latex: '$x \\rightarrow u(x) \\rightarrow f(u)$', note: 'Đếm số mũi tên đổi chiều = số cực trị' },
          { label: 'Diện tích hình phẳng', latex: '$S = \\int_a^b |f(x) - g(x)|\\,dx$', note: 'Thể tích tròn xoay: V = π∫f²(x)dx' },
        ],
        problemTypes: [
          {
            id: 'g12-t1-d1',
            typeName: 'Dạng 1: Tìm số điểm cực trị hàm hợp $g(x) = f(u(x))$ bằng Ghép trục',
            methodSteps: ['Tìm cực trị của ruột $u(x)$.', 'Đặt các cực trị của hàm ngoài $f(t)$ nằm trong miền giá trị của $u$ lên dòng 2.', 'Đếm số lần đổi chiều trên dòng 3.'],
            examplePromptMd: 'Cho hàm $f(t)$ có đúng 2 điểm cực trị là $t = -1$ và $t = 2$. Tìm số điểm cực trị của hàm số $g(x) = f(x^2 - 2)$.',
            exampleSolutionMd:
              'Xét $u(x) = x^2 - 2$ có $u\' = 2x = 0 \\Leftrightarrow x = 0$, $u(0) = -2$.\nTrên hai nhánh $+\\infty \\searrow -2 \\nearrow +\\infty$, mỗi nhánh đi qua cả $-1$ và $2$.\nTổng số điểm cực trị $= 1$ (tại $x=0$) $+ 2$ (cắt $-1$) $+ 2$ (cắt $2$) $= \\mathbf{5}$.',
          },
          {
            id: 'g12-t1-d2',
            typeName: 'Dạng 2: Tìm Tiệm cận xiên hàm hữu tỉ bậc 2 / bậc 1',
            methodSteps: ['Thực hiện phép chia đa thức tử cho mẫu.', 'Phần thương bậc nhất chính là phương trình đường tiệm cận xiên $y = mx + n$.'],
            examplePromptMd: 'Tìm đường tiệm cận xiên của đồ thị hàm số $y = \\frac{x^2 + x - 1}{x - 1}$.',
            exampleSolutionMd: 'Chia đa thức: $y = \\frac{(x-1)(x+2) + 1}{x - 1} = x + 2 + \\frac{1}{x - 1}$.\nVậy tiệm cận xiên là đường thẳng **$y = x + 2$**.',
          },
        ],
        trick: {
          tag: 'Ghép trục 45 giây',
          title: 'Đếm cực trị hàm hợp không viết 1 dòng đạo hàm',
          standardTime: '5 phút',
          proTime: '45 giây',
          standardMd: 'Đạo hàm $g\'(x) = u\'(x)f\'(u(x)) = 0$ rồi giải nhiều phương trình và xét nghiệm bội chẵn/lẻ.',
          proMd: 'Chỉ vẽ đúng 3 dòng $x \\to u \\to f(u)$ — nhìn ngay cả số cực đại, cực tiểu và tương giao $f(u(x)) = m$ cùng lúc!',
          traps: ['Kết luận hàm $y = \\frac{x^2+x-1}{x-1}$ nghịch biến trên $(0; 2)$ là **SAI** vì $x=1 \\in (0;2)$ không xác định!'],
        },
        quickChecks: [
          {
            id: 'g12-t1-q1',
            questionMd: 'Nếu $f(t)$ có 1 điểm cực trị tại $t = 3$, hàm $g(x) = f(x^2)$ có bao nhiêu cực trị?',
            options: ['$1$', '$2$', '$3$', '$4$'],
            correctIdx: 2,
            explainMd: '$u = x^2 \\ge 0$ có 1 cực trị tại $x=0$ và cắt $t=3$ tại 2 điểm → tổng $3$ cực trị.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-toan-c2',
    grade: 12,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 2,
    titleKntt: 'Xác suất có điều kiện (Bayes) · Mẫu ghép nhóm & Hình học Oxyz',
    titleCtst: 'Công thức Bayes · Phương sai ghép nhóm & Tọa độ Oxyz',
    ctstRef: 'Chương 3, 5 & 6 · CTST Toán 12',
    lessons: [
      {
        id: 'les-toan12-bayes',
        lessonNumber: 1,
        titleKntt: 'Sơ đồ cây Bayes & Khoảng cách trong không gian $Oxyz$',
        titleCtst: 'Xác suất toàn phần, Công thức Bayes & Phương trình Mặt phẳng Oxyz',
        estimatedMinutes: 3,
        summaryBullets: [
          'Đọc đề thấy cho **kết quả ($B$)**, hỏi ngược xác suất **nguyên nhân ($A$)** → dùng **Công thức Bayes**.',
          'Vẽ **Sơ đồ cây 2 tầng**: **Nhân dọc** ra $P(A \\cap B)$, **Cộng ngang** ra $P(B)$.',
          'Khoảng cách từ điểm $M(x_0;y_0;z_0)$ đến mặt phẳng $(P): Ax+By+Cz+D=0$: $d = \\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.',
        ],
        formulas: [
          { label: 'Công thức Bayes', latex: '$P(A|B) = \\frac{P(A)P(B|A)}{P(A)P(B|A)+P(\\overline{A})P(B|\\overline{A})}$', note: 'Nhánh cần tìm / Tổng ngang' },
          { label: 'Khoảng cách Oxyz', latex: '$d(M,(P)) = \\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$', note: 'Không quên dấu trị tuyệt đối!' },
        ],
        problemTypes: [
          {
            id: 'g12-t2-d1',
            typeName: 'Dạng 1: Bài toán Xét nghiệm y tế / Máy lỗi bằng Sơ đồ cây Bayes',
            methodSteps: ['Tầng 1: Tỉ lệ nguyên nhân ($A, \\overline{A}$).', 'Tầng 2: Tỉ lệ dương tính / lỗi ứng với từng nhánh.', 'Nhân dọc từng nhánh → cộng ngang ra mẫu số → chia để ra Bayes!'],
            examplePromptMd: 'Tỉ lệ nhiễm virus là $10\\%$. Kit cho dương tính với $90\\%$ người nhiễm và dương giả với $5\\%$ người khỏe. Biết 1 người dương tính, tính xác suất người đó thực sự nhiễm bệnh.',
            exampleSolutionMd:
              '• Nhánh nhiễm & (+): $0{,}1 \\times 0{,}9 = 0{,}09$.\n• Nhánh khỏe & (+): $0{,}9 \\times 0{,}05 = 0{,}045$.\n• $P(+) = 0{,}09 + 0{,}045 = 0{,}135$.\n• $P(\\text{nhiễm}|+) = \\frac{0{,}09}{0{,}135} = \\frac{2}{3} \\approx 66{,}7\\%$.',
          },
        ],
        trick: {
          tag: 'Sơ đồ cây Bayes',
          title: '"Nhân dọc – Cộng ngang" không bao giờ đảo ngược $P(A|B)$',
          standardTime: '5 phút',
          proTime: '40 giây',
          standardMd: 'Đặt ký hiệu dài dòng rồi nhầm $P(+|\\text{nhiễm})$ với $P(\\text{nhiễm}|+)$.',
          proMd: 'Vẽ đúng 4 đường mũi tên sơ đồ cây → nhìn thẳng con số trên nhánh mà chia!',
          traps: ['Lấy nhầm $5\\%$ nhân với $1$ thay vì nhân với tỉ lệ người khỏe ($0{,}9$).'],
        },
        quickChecks: [
          {
            id: 'g12-t2-q1',
            questionMd: 'Khoảng cách từ $O(0;0;0)$ đến mặt phẳng $(P): 2x - 2y + z - 9 = 0$ là:',
            options: ['$1$', '$3$', '$9$', '$\\frac{9}{5}$'],
            correctIdx: 1,
            explainMd: '$d = \\frac{|-9|}{\\sqrt{4+4+1}} = \\frac{9}{3} = 3$.',
          },
        ],
      },
    ],
  },
  // ==================== VẬT LÍ 12 ====================
  {
    id: 'g12-ly-c1',
    grade: 12,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 1,
    titleKntt: 'Vật lí Nhiệt · Khí lí tưởng $(p,V,T)$ · Từ trường & Hạt nhân',
    titleCtst: 'Nhiệt học · Phương trình Clapeyron · Cảm ứng điện từ & Hạt nhân',
    ctstRef: 'Chương 1–4 · CTST Vật lí 12',
    lessons: [
      {
        id: 'les-ly12-khilituong',
        lessonNumber: 1,
        titleKntt: 'Phương trình Clapeyron $pV = nRT$ & Đọc đồ thị $(p, V, T)$ trong 3 giây',
        titleCtst: 'Các đẳng quá trình & Nhiệt nóng chảy / Hóa hơi riêng',
        estimatedMinutes: 3,
        summaryBullets: [
          'Nhiệt lượng thu vào: $Q = mc\\Delta t$ (tăng nhiệt độ); $Q = \\lambda m$ (nóng chảy); $Q = L m$ (hóa hơi).',
          'Luôn đổi sang độ Kelvin: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.',
          'Đọc nhanh đồ thị $(p, T)$ hoặc $(V, T)$: đường thẳng qua gốc $O$ càng **dốc (cao hơn)** thì thông số còn lại ($V$ hoặc $p$) càng **nhỏ hơn**!',
        ],
        formulas: [
          { label: 'Khí lí tưởng', latex: '$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2};\\quad pV = nRT$', note: 'R = 8,31 J/(mol·K)' },
          { label: 'Nhiệt học', latex: '$Q = mc\\Delta T;\\quad Q_{\\text{nc}} = \\lambda m$', note: 'c nước = 4200 J/(kg·K)' },
        ],
        problemTypes: [
          {
            id: 'g12-ly-d1',
            typeName: 'Dạng 1: Bài toán chuyển trạng thái khí & Chu trình đồ thị',
            methodSteps: ['Lập bảng 3 cột $(p, V, T)$ cho trạng thái 1 và 2 (đổi $t^\\circ\\text{C}$ sang $\\text{K}$!).', 'Thay vào $\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$ tìm ẩn còn thiếu.'],
            examplePromptMd: 'Một bình khí ở $27^\\circ\\text{C}$ có áp suất $2\\text{ atm}$. Đun nóng đẳng tích bình lên $177^\\circ\\text{C}$, tính áp suất mới của khí.',
            exampleSolutionMd: 'Đổi $T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = 177 + 273 = 450\\text{ K}$.\nĐẳng tích: $\\frac{p_1}{T_1} = \\frac{p_2}{T_2} \\Rightarrow p_2 = 2 \\cdot \\frac{450}{300} = 3\\text{ atm}$.',
          },
        ],
        trick: {
          tag: 'Đồ thị p-V-T 3 giây',
          title: 'Quy tắc "Trên nhỏ – Dưới to" xử gọn mọi câu Đúng/Sai đồ thị',
          standardTime: '3 phút',
          proTime: '3 giây',
          standardMd: 'Kẻ đường phụ song song trục tung rồi biến đổi $p = \\frac{nR}{V}T$.',
          proMd: 'Trong hệ $(p, T)$: đường nào nằm trên (gần trục $p$ hơn) có thể tích $V$ nhỏ hơn! Trong hệ $(p, V)$: đường hyperbol xa gốc $O$ hơn có nhiệt độ $T$ lớn hơn!',
          traps: ['Quên cộng $273$ khi đề cho độ C (bẫy số 1 của đề THPT 2027!).'],
        },
        quickChecks: [
          {
            id: 'g12-ly-q1',
            questionMd: 'Nhiệt độ $27^\\circ\\text{C}$ tương ứng bao nhiêu Kelvin (K)?',
            options: ['$27\\text{ K}$', '$246\\text{ K}$', '$300\\text{ K}$', '$327\\text{ K}$'],
            correctIdx: 2,
            explainMd: '$T = 27 + 273 = 300\\text{ K}$.',
          },
        ],
      },
    ],
  },
  // ==================== HÓA HỌC 12 ====================
  {
    id: 'g12-hoa-c1',
    grade: 12,
    subjectCode: 'HOA_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Ester – Lipid · Phổ IR/MS · Pin điện hóa & Phức chất (IUPAC)',
    titleCtst: 'Ester–Lipid · Carbohydrate · Amine · Điện hóa học (CTST)',
    ctstRef: 'Chương 1–5 · CTST Hóa học 12',
    lessons: [
      {
        id: 'les-hoa-iupac-ir',
        lessonNumber: 1,
        titleKntt: 'Xà phòng hóa Ester, Đọc nhanh Phổ IR/MS & Suất điện động Pin',
        titleCtst: 'Ester – Phổ hồng ngoại IR – Phổ MS & Thế điện cực chuẩn',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Phổ IR:** Vùng rộng $3300\\text{–}3600\\text{ cm}^{-1}$ ($-\\text{OH}$); mũi nhọn mạnh $1650\\text{–}1750\\text{ cm}^{-1}$ ($>\\text{C=O}$).',
          '**Phổ MS:** Peak $M^+$ ngoài cùng bên phải = phân tử khối $M$ của chất.',
          '**Pin điện hóa (GDPT 2018):** $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode (+)}} - E^\\circ_{\\text{anode (-)}}$ (số lớn trừ số nhỏ!).',
        ],
        formulas: [
          { label: 'Suất điện động Pin', latex: '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$', note: 'Anode bị oxi hóa (số nhỏ), Cathode bị khử (số lớn)' },
          { label: 'Xà phòng hóa Ester', latex: '$\\ce{RCOOR\' + NaOH ->[t^o] RCOONa + R\'OH}$', note: 'Phản ứng 1 chiều' },
        ],
        iupacTerms: [
          { formula: 'CH₃COOC₂H₅', iupacName: 'Ethyl acetate', phonetic: '/ˈeθɪl ˈæsɪteɪt/', viName: 'Etyl axetat (M = 88)' },
          { formula: 'HCOOCH₃', iupacName: 'Methyl formate', phonetic: '/ˈmeθɪl ˈfɔːmeɪt/', viName: 'Metyl fomat (M = 60)' },
          { formula: 'C₆H₅NH₂', iupacName: 'Aniline', phonetic: '/ˈænɪliːn/', viName: 'Anilin (kết tủa trắng với Br₂)' },
        ],
        problemTypes: [
          {
            id: 'g12-hoa-d1',
            typeName: 'Dạng 1: Xác định chất hữu cơ kết hợp Phổ IR & Phổ MS',
            methodSteps: ['Đọc $M^+$ trên phổ MS để biết phân tử khối $M$.', 'Quét 2 vùng $1700$ và $3300\\text{ cm}^{-1}$ trên phổ IR để chốt nhóm chức.'],
            examplePromptMd: 'Hợp chất $X$ có phổ MS với peak $M^+ = 88$, phổ IR có peak nhọn ở $1740\\text{ cm}^{-1}$ và không có tín hiệu vùng $3300\\text{ cm}^{-1}$. Xác định CTPT và 1 CTCT phù hợp của $X$.',
            exampleSolutionMd: 'Có $C=O$ ($1740\\text{ cm}^{-1}$), không có $-OH$ → Ester đơn chức $C_nH_{2n}O_2$.\n$14n + 32 = 88 \\Rightarrow n = 4 \\Rightarrow \\ce{C4H8O2}$ (VD: **Ethyl acetate** $\\ce{CH3COOC2H5}$).',
          },
          {
            id: 'g12-hoa-d2',
            typeName: 'Dạng 2: Tính Suất điện động chuẩn của Pin điện hóa',
            methodSteps: ['So sánh 2 thế điện cực $E^\\circ$: lớn hơn là Cathode (+), nhỏ hơn là Anode (-).', 'Lấy lớn trừ nhỏ: $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{lớn}} - E^\\circ_{\\text{nhỏ}}$.'],
            examplePromptMd: 'Cho $E^\\circ(\\ce{Zn^{2+}/Zn}) = -0{,}76\\text{ V}$ và $E^\\circ(\\ce{Cu^{2+}/Cu}) = +0{,}34\\text{ V}$. Tính suất điện động chuẩn của pin Zn–Cu.',
            exampleSolutionMd: '$E^\\circ_{\\text{pin}} = 0{,}34 - (-0{,}76) = \\mathbf{1{,}10\\text{ V}}$ (Anode là $\\ce{Zn}$, Cathode là $\\ce{Cu}$).',
          },
        ],
        trick: {
          tag: 'Đọc phổ IR + Pin 10s',
          title: 'Pin điện hóa: "An-Oxi (nhỏ) · Ca-Khử (lớn) · Pin = Lớn − Nhỏ"',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm chiều trừ ra $E^\\circ_{\\text{pin}}$ âm hoặc lộn cực Anode/Cathode.',
          proMd: 'Suất điện động pin **luôn dương**: cứ lấy **Lớn − Nhỏ** ($0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$)!',
          traps: ['Quên dấu trừ khi trừ một thế điện cực âm ($0{,}34 - (-0{,}76) = 1{,}10$, không phải $-0{,}42$!).'],
        },
        quickChecks: [
          {
            id: 'g12-hoa-q1',
            questionMd: 'Cho $E^\\circ(\\ce{Fe^{2+}/Fe}) = -0{,}44\\text{ V}$ và $E^\\circ(\\ce{Ag^{+}/Ag}) = +0{,}80\\text{ V}$. Suất điện động chuẩn của pin Fe–Ag là:',
            options: ['$0{,}36\\text{ V}$', '$1{,}24\\text{ V}$', '$-1{,}24\\text{ V}$', '$0{,}44\\text{ V}$'],
            correctIdx: 1,
            explainMd: '$0{,}80 - (-0{,}44) = 1{,}24\\text{ V}$.',
          },
        ],
      },
    ],
  },
  // ==================== SINH HỌC 12 & NGỮ VĂN 12 ====================
  {
    id: 'g12-sinh-c1',
    grade: 12,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Di truyền Phân tử · Phả hệ 4 bước & Quần thể Hardy–Weinberg',
    titleCtst: 'Cơ sở phân tử · Phả hệ người & Di truyền quần thể',
    ctstRef: 'Chương 1–3 · CTST Sinh học 12',
    lessons: [
      {
        id: 'les-sinh12-phahe',
        lessonNumber: 1,
        titleKntt: '4 Bước "Bóc vỏ hành" giải Phả hệ & Cân bằng Hardy–Weinberg',
        titleCtst: 'Phả hệ di truyền người & Tính tần số alen quần thể',
        estimatedMinutes: 3,
        summaryBullets: [
          'Phả hệ: Bố mẹ bình thường sinh con gái bệnh ⇒ **Gen lặn trên NST thường** trong 5 giây!',
          'Cân bằng di truyền Hardy–Weinberg: $p^2 AA + 2pq Aa + q^2 aa = 1$ (với $p + q = 1$).',
          'Từ tỉ lệ người bị bệnh lặn ($q^2$) → lấy căn $\\sqrt{q^2} = q$ → suy ra $p = 1 - q$ ngay lập tức!',
        ],
        formulas: [
          { label: 'Hardy–Weinberg', latex: '$p^2 AA + 2pq Aa + q^2 aa = 1$', note: 'p + q = 1; q = √(tỉ lệ aa)' },
          { label: 'Dị hợp trong nhóm bình thường', latex: '$P(Aa \\mid \\text{trội}) = \\frac{2pq}{p^2 + 2pq} = \\frac{2q}{1 + q}$', note: 'Công thức rút gọn cực nhanh!' },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-d1',
            typeName: 'Dạng 1: Tính xác suất sinh con mang bệnh trong Phả hệ kết hợp Quần thể',
            methodSteps: ['Tìm $q = \\sqrt{\\text{tỉ lệ } aa}$ từ quần thể cân bằng.', 'Tính xác suất bố/mẹ bình thường có kiểu gen $Aa$ ($\\frac{2}{3}$ từ $Aa\\times Aa$ hoặc $\\frac{2q}{1+q}$ từ quần thể).', 'Nhân xác suất giao tử $a$ của bố $\\times$ mẹ.'],
            examplePromptMd: 'Một quần thể người cân bằng di truyền có $4\\%$ người bị bệnh lặn ($aa$). Tính tần số alen $a$ và tỉ lệ người bình thường mang gen bệnh ($Aa$) trong quần thể.',
            exampleSolutionMd: '$q^2 = 0{,}04 \\Rightarrow q = 0{,}2 \\Rightarrow p = 0{,}8$.\nTỉ lệ kiểu gen $Aa$ toàn quần thể: $2pq = 2\\cdot 0{,}8\\cdot 0{,}2 = 0{,}32$ ($32\\%$).',
          },
        ],
        trick: {
          tag: 'Bóc vỏ hành 40s',
          title: 'Công thức rút gọn $\\frac{2q}{1 + q}$ giải câu vận dụng cao trong 10 giây',
          standardTime: '4 phút',
          proTime: '10 giây',
          standardMd: 'Tính rời rạc $p^2$, $2pq$ rồi cộng mẫu số $p^2 + 2pq$ dễ bấm nhầm.',
          proMd: 'Trong quần thể cân bằng, xác suất 1 người **bình thường** mang kiểu gen dị hợp $Aa$ luôn bằng đúng **$\\frac{2q}{1 + q}$**!',
          traps: ['Nhầm $4\\%$ là tần số alen $q$ (sai! $4\\% = 0{,}04$ là $q^2 \\Rightarrow q = 0{,}2$!).'],
        },
        quickChecks: [
          {
            id: 'g12-sinh-q1',
            questionMd: 'Quần thể cân bằng có $1\\%$ cá thể đồng hợp lặn $aa$. Tần số alen trội $A$ ($p$) bằng:',
            options: ['$0{,}99$', '$0{,}9$', '$0{,}1$', '$0{,}81$'],
            correctIdx: 1,
            explainMd: '$q^2 = 0{,}01 \\Rightarrow q = 0{,}1 \\Rightarrow p = 1 - 0{,}1 = 0{,}9$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g12-van-c1',
    grade: 12,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Chiến thuật Đọc hiểu 4đ · Đoạn 200 chữ & Bài 600 chữ TN THPT 2027',
    titleCtst: 'Chinh phục Ngữ văn Tốt nghiệp THPT GDPT 2018 (Rubric 10đ)',
    ctstRef: 'Tổng ôn Ngữ văn 12 · Chuẩn Bộ GD&ĐT',
    lessons: [
      {
        id: 'g12-van-1-1',
        lessonNumber: 1,
        titleKntt: 'Phân bổ 120 phút & Cấu trúc ăn trọn 6,0đ Phần Viết (200 + 600 chữ)',
        titleCtst: 'Rubric Đoạn 200 chữ (2đ) & Bài văn 600 chữ (4đ)',
        estimatedMinutes: 3,
        summaryBullets: [
          'Phân bổ thời gian chuẩn 120 phút: **Đọc hiểu (25p · 4đ)** → **Đoạn 200 chữ (25p · 2đ)** → **Bài 600 chữ (65p · 4đ)** → **Rà lỗi (5p)**.',
          'Ngữ liệu 100% ngoài SGK: đọc câu hỏi trước khi đọc ngữ liệu để gạch chân từ khóa siêu tốc.',
          'Chấm theo Rubric năng lực: ưu tiên tư duy độc lập, dẫn chứng thực tế và lập luận sắc nét thay vì học thuộc văn mẫu.',
        ],
        formulas: [
          { label: 'Bài 600 chữ (4,0đ)', latex: '$2{,}5\\text{đ (Nội dung)} + 1{,}0\\text{đ (Lập luận)} + 0{,}5\\text{đ (Sáng tạo)}$', note: 'Chuẩn Rubric Bộ GD&ĐT' },
        ],
        problemTypes: [
          {
            id: 'g12-v1-d1',
            typeName: 'Dạng 1: Trả lời 5 câu Đọc hiểu ngoài SGK (4,0đ) không sót ý',
            methodSteps: ['Câu 1–2 (Nhận biết): Trả lời ngắn gọn, bám sát văn bản (thể thơ, ngôi kể, chi tiết).', 'Câu 3–4 (Thông hiểu): Gọi tên + chỉ ra + phân tích 2 tầng tác dụng.', 'Câu 5 (Vận dụng): Nêu quan điểm rõ ràng + lí giải 2–3 lí lẽ thuyết phục.'],
            examplePromptMd: 'Mẹo trình bày phần Đọc hiểu để giám khảo chấm nhanh và không bỏ sót ý của thí sinh?',
            exampleSolutionMd: 'Gạch đầu dòng tách rõ từng ý theo đúng yêu cầu đề (không viết thành khối văn dài khó nhìn); mỗi câu 1,0đ nên có ít nhất 2–3 ý rõ ràng.',
          },
        ],
        trick: {
          tag: 'Chiến thuật 120p THPT',
          title: 'Đừng sa đà 45 phút cho Đọc hiểu khiến Bài 600 chữ (4đ) viết cụt!',
          standardTime: 'Thiếu giờ',
          proTime: 'Trọn 3 phần',
          standardMd: 'Mải mê viết câu Đọc hiểu dài cả trang rồi còn 25 phút cuối cho bài 4,0đ.',
          proMd: 'Khóa cứng đồng hồ: **hết phút thứ 50 bắt buộc chuyển sang Bài văn 600 chữ** để bảo vệ 4,0 điểm lớn nhất!',
          traps: ['Chép văn mẫu học thuộc không liên quan tới ngữ liệu ngoài SGK của đề.'],
        },
        quickChecks: [
          {
            id: 'g12-v1-q1',
            questionMd: 'Trong đề Ngữ văn TN THPT GDPT 2018, phần Đọc hiểu và phần Viết chiếm tỉ trọng điểm là:',
            options: ['3đ Đọc hiểu – 7đ Viết', '4đ Đọc hiểu – 6đ Viết', '5đ Đọc hiểu – 5đ Viết', '2đ Đọc hiểu – 8đ Viết'],
            correctIdx: 1,
            explainMd: 'Đề Ngữ văn TN THPT GDPT 2018 chuẩn gồm **4,0đ Đọc hiểu + 6,0đ Viết (2đ + 4đ)**.',
          },
        ],
      },
    ],
  },
]
