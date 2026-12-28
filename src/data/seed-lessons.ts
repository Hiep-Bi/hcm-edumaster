import type { Grade, IupacTerm, SubjectCode } from '@/types/domain'

export interface SeedLesson {
  id: string
  grade: Grade
  subjectCode: SubjectCode
  subjectLabel: string
  titleKntt: string
  titleCtst: string
  ctstRef: string
  estimatedMinutes: number
  summaryBullets: string[]
  formulas: Array<{ label: string; latex: string; note: string }>
  iupacTerms?: IupacTerm[]
  diagramType?: 'parabola' | 'pvt' | 'ir_spectrum'
  trick: {
    tag: string
    title: string
    standardTime: string
    proTime: string
    standardMd: string
    proMd: string
    traps: string[]
  }
  quickChecks: Array<{
    id: string
    questionMd: string
    options: string[]
    correctIdx: number
    explainMd: string
  }>
}

export const SEED_LESSONS: SeedLesson[] = [
  {
    id: 'les-toan9-parabol-viete',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    subjectLabel: 'Toán 9 · Vào 10 TP.HCM',
    titleKntt: 'Parabol $y = ax^2$ & Hệ thức Viète ăn trọn 2,5đ',
    titleCtst: 'Hàm số $y = ax^2$ & Định lí Viète (CTST Tập 2)',
    ctstRef: 'Chương 6 · CTST Toán 9 Tập 2',
    estimatedMinutes: 3,
    diagramType: 'parabola',
    summaryBullets: [
      'Đồ thị $(P): y = ax^2$ luôn nhận trục tung $Oy$ làm trục đối xứng, đỉnh tại $O(0;0)$.',
      'Khi $a > 0$: nhánh hướng lên (đạt GTNN tại $x=0$). Khi $a < 0$: nhánh hướng xuống.',
      'Phương trình $ax^2 + bx + c = 0$ có $a\\cdot c < 0$ thì **chắc chắn có 2 nghiệm trái dấu** (không cần tính $\\Delta$).',
    ],
    formulas: [
      { label: 'Tổng 2 nghiệm', latex: '$S = x_1 + x_2 = -\\frac{b}{a}$', note: 'Nhớ dấu trừ trước b/a' },
      { label: 'Tích 2 nghiệm', latex: '$P = x_1 x_2 = \\frac{c}{a}$', note: 'Giữ nguyên dấu của c/a' },
      { label: 'Tổng bình phương', latex: '$x_1^2 + x_2^2 = S^2 - 2P$', note: 'Hay ra nhất Bài 2 TP.HCM' },
    ],
    trick: {
      tag: 'Mẹo Viète 30 giây',
      title: 'Biến đổi nhanh biểu thức đối xứng & không đối xứng',
      standardTime: '5 phút',
      proTime: '45 giây',
      standardMd:
        'Giải $\\Delta$, tìm hẳn 2 nghiệm căn thức xấu $x_1 = \\frac{5+\\sqrt{37}}{2}$, $x_2 = \\frac{5-\\sqrt{37}}{2}$ rồi thay vào $A = x_1^2 + x_2^2 - x_1x_2$ → dễ nhầm dấu căn và mất toàn bộ điểm vì đề cấm giải PT!',
      proMd:
        '1) Kiểm tra nhanh $ac < 0$ (xong điều kiện 2 nghiệm).\n2) Viết ngay $S = -b/a$, $P = c/a$.\n3) Nhớ bộ 3 công thức vàng:\n• $x_1^2 + x_2^2 = S^2 - 2P$\n• $x_1^2 + x_2^2 - x_1x_2 = S^2 - 3P$\n• $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{S}{P}$',
      traps: [
        'Quên kiểm tra $\\Delta \\ge 0$ (hoặc $ac < 0$) trước khi áp dụng Viète → mất 0,25đ.',
        'Khi tìm điểm thuộc $(P)$ có $y = 8$: chỉ lấy $x = 4$ mà quên $x = -4$.',
      ],
    },
    quickChecks: [
      {
        id: 'qc-1',
        questionMd: 'Phương trình $x^2 - 6x + 4 = 0$ có hai nghiệm $x_1, x_2$. Giá trị $x_1^2 + x_2^2$ bằng:',
        options: ['$28$', '$32$', '$40$', '$20$'],
        correctIdx: 0,
        explainMd: '$S = 6,\\; P = 4 \\Rightarrow x_1^2 + x_2^2 = S^2 - 2P = 36 - 8 = 28$.',
      },
    ],
  },
  {
    id: 'les-toan9-hinhhoc-thucte',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    subjectLabel: 'Toán 9 · Hình Học TP.HCM',
    titleKntt: '7 Mô hình Hình học & Toán thực tế Tuyển sinh 10 TP.HCM',
    titleCtst: 'Hình học trực quan (Trụ–Nón–Cầu) & Tứ giác nội tiếp',
    ctstRef: 'Chương 9–10 · CTST Toán 9 Tập 2',
    estimatedMinutes: 3,
    summaryBullets: [
      '**Hình phẳng thực tế:** Tam giác vuông đo chiều cao, Góc nâng – góc hạ (dùng $\\tan$), Mặt cắt dốc cầu/mái nhà.',
      '**Hình không gian:** Trụ ($V = \\pi R^2 h$), Nón ($V = \\frac{1}{3}\\pi R^2 h$), Cầu ($V = \\frac{4}{3}\\pi R^3$), Hộp chữ nhật tối ưu chi phí.',
      '**Bài 7 Hình phẳng:** 80% đề TP.HCM xoay quanh mô hình Trực tâm $H$ + đường cao $BE, CF$ + trung điểm $M$ cạnh $BC$.',
    ],
    formulas: [
      { label: 'Thể tích Hình trụ', latex: '$V_{\\text{trụ}} = \\pi R^2 h$', note: 'Ly nước, lon nước, bồn chứa' },
      { label: 'Thể tích Hình nón', latex: '$V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h$', note: 'Phễu, kem ốc quế, nón lá' },
      { label: 'Thể tích Hình cầu', latex: '$V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3$', note: 'Viên bi thả vào bình nước' },
    ],
    trick: {
      tag: '7 Mô hình Hình 9 TP.HCM',
      title: 'Bài thả bi cầu vào ly trụ — Triệt tiêu $\\pi$ trong 15 giây',
      standardTime: '4 phút',
      proTime: '30 giây',
      standardMd:
        'Bấm $\\pi \\approx 3{,}14$ nhân vào thể tích từng viên bi ra số thập phân lẻ, rồi lại chia cho $3{,}14\\cdot R^2$ → vừa chậm vừa bị sai số làm tròn!',
      proMd:
        'Giữ nguyên chữ $\\pi$ ở cả tử và mẫu:\n$$\\Delta h = \\frac{n \\cdot \\frac{4}{3}\\pi r^3}{\\pi R^2} = \\frac{4 n r^3}{3 R^2}$$\nTriệt tiêu $\\pi$ ngay lập tức → ra số đẹp chính xác tuyệt đối!',
      traps: [
        'Quên đổi cùng đơn vị $\\text{m}$ và $\\text{cm}$ trước khi thay công thức.',
        'Đề cho **đường kính** $d$ nhưng lại thế thẳng vào chỗ bán kính $R$!',
      ],
    },
    quickChecks: [
      {
        id: 'qc-2',
        questionMd: 'Thả chìm $3$ viên bi cầu bán kính $r = 2\\text{ cm}$ vào ly trụ bán kính $R = 4\\text{ cm}$. Nước dâng thêm bao nhiêu?',
        options: ['$1{,}5\\text{ cm}$', '$2{,}0\\text{ cm}$', '$2{,}5\\text{ cm}$', '$3{,}0\\text{ cm}$'],
        correctIdx: 1,
        explainMd: '$\\Delta h = \\frac{4\\cdot 3\\cdot 2^3}{3\\cdot 4^2} = \\frac{32}{16} = 2{,}0\\text{ cm}$.',
      },
    ],
  },
  {
    id: 'les-toan12-gheptrục',
    grade: 12,
    subjectCode: 'TOAN_THPT',
    subjectLabel: 'Toán 12 · TN THPT 2027',
    titleKntt: 'Ghép trục 3 dòng xử gọn Cực trị & Tương giao Hàm hợp',
    titleCtst: 'Ứng dụng đạo hàm khảo sát hàm hợp (CTST Toán 12)',
    ctstRef: 'Chương 1 · CTST Toán 12 Tập 1',
    estimatedMinutes: 3,
    summaryBullets: [
      'Áp dụng cho mọi bài toán cực trị, đơn điệu, tương giao của hàm hợp $y = f(u(x))$.',
      'Không cần đạo hàm phức tạp $g\'(x) = u\'(x)\\cdot f\'(u(x))$ hay vẽ nhiều bảng xét dấu.',
      'Chỉ cần **3 dòng**: Dòng 1 ($x$) → Dòng 2 ($u(x)$ chèn cực trị của $f$) → Dòng 3 ($f(u)$).',
    ],
    formulas: [
      { label: 'Dòng 1', latex: '$x \\in D,\\; u\'(x) = 0$', note: 'Điền điểm cực trị của ruột u(x)' },
      { label: 'Dòng 2', latex: '$u = u(x)$', note: 'Chèn điểm cực trị của hàm ngoài f(t)' },
      { label: 'Dòng 3', latex: '$y = f(u)$', note: 'Vẽ chiều tăng/giảm của f(u)' },
    ],
    trick: {
      tag: 'Ghép trục 45 giây',
      title: 'Tìm số cực trị $g(x) = f(x^2 - 2)$ không cần viết 1 dòng đạo hàm',
      standardTime: '5 phút',
      proTime: '45 giây',
      standardMd:
        'Tính $g\'(x) = 2x\\cdot f\'(x^2 - 2) = 0$, giải từng phương trình $x = 0$, $x^2 - 2 = -1$, $x^2 - 2 = 2$, kiểm tra nghiệm bội chẵn/lẻ rồi lập bảng xét dấu dài 1 trang giấy.',
      proMd:
        'Dùng 3 dòng ghép trục:\n• $x$: $-\\infty \\to 0 \\to +\\infty$\n• $u = x^2 - 2$: $+\\infty \\searrow -2 \\nearrow +\\infty$ (chèn cực trị $f$ là $-1$ và $2$ vào cả 2 nhánh)\n• Đếm số mũi tên đổi chiều = **$1$ (tại $u=-2$) + $2$ (cắt $-1$) + $2$ (cắt $2$) = $5$ cực trị**!',
      traps: [
        'Bẫy nghiệm kép: nếu cực trị $u = -2$ trùng đúng cực trị của $f$ thì chỉ tính $1$ lần.',
        'Nhớ kiểm tra điều kiện xác định của $u(x)$ (căn thức, phân thức).',
      ],
    },
    quickChecks: [
      {
        id: 'qc-3',
        questionMd: 'Nếu $f(t)$ có đúng 1 cực trị tại $t = 3$, thì hàm $g(x) = f(x^2)$ có bao nhiêu cực trị?',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIdx: 2,
        explainMd: '$u = x^2 \\ge 0$ có 1 cực trị tại $x=0$ và cắt $t=3$ tại 2 điểm $x = \\pm\\sqrt{3}$ → tổng $1 + 2 = 3$ cực trị.',
      },
    ],
  },
  {
    id: 'les-toan12-bayes',
    grade: 12,
    subjectCode: 'TOAN_THPT',
    subjectLabel: 'Toán 12 · Xác suất mới',
    titleKntt: 'Sơ đồ cây Bayes — "Nhân dọc, Cộng ngang" ăn trọn Phần II & III',
    titleCtst: 'Xác suất có điều kiện & Công thức Bayes (CTST Tập 2)',
    ctstRef: 'Chương 6 · CTST Toán 12 Tập 2',
    estimatedMinutes: 3,
    summaryBullets: [
      'Khi đề cho **kết quả đã xảy ra** ($B$) và hỏi ngược xác suất **nguyên nhân** ($A$) → đích thị Công thức Bayes.',
      'Vẽ sơ đồ cây 2 tầng: Tầng 1 là Nguyên nhân ($A, \\overline{A}$), Tầng 2 là Kết quả ($B, \\overline{B}$).',
      'Quy tắc bất bại: **Nhân dọc** ra giao $P(A \\cap B)$, **Cộng ngang** ra xác suất toàn phần $P(B)$.',
    ],
    formulas: [
      { label: 'Xác suất toàn phần', latex: '$P(B) = P(A)P(B|A) + P(\\overline{A})P(B|\\overline{A})$', note: 'Cộng ngang các nhánh đến B' },
      { label: 'Công thức Bayes', latex: '$P(A|B) = \\frac{P(A)\\cdot P(B|A)}{P(B)}$', note: 'Nhánh cần tìm / Tổng ngang' },
    ],
    trick: {
      tag: 'Sơ đồ cây Bayes',
      title: 'Phân biệt tức thì $P(A|B)$ vs $P(B|A)$ không bao giờ ngược',
      standardTime: '5 phút',
      proTime: '40 giây',
      standardMd:
        'Đọc đề dài 5 dòng (kit test y tế, máy sản xuất lỗi) rồi cố nhớ ký hiệu $A, B$ trong công thức sách giáo khoa → 60% học sinh thay ngược tử và mẫu.',
      proMd:
        'Vẽ ngay 2 nhánh cây:\n• Nhánh 1: $0{,}1 \\xrightarrow{\\times 0{,}9} 0{,}09$ (Nhiễm & Dương tính)\n• Nhánh 2: $0{,}9 \\xrightarrow{\\times 0{,}05} 0{,}045$ (Khỏe & Dương giả)\n→ $P(+) = 0{,}09 + 0{,}045 = 0{,}135$\n→ $P(\\text{Nhiễm}|+) = \\frac{0{,}09}{0{,}135} = \\frac{2}{3} \\approx 66{,}7\\%$.',
      traps: [
        'Bẫy tỉ lệ dương tính giả: $5\\%$ là của nhóm **không nhiễm** ($0{,}9$), không phải của toàn bộ $100\\%$!',
      ],
    },
    quickChecks: [
      {
        id: 'qc-4',
        questionMd: 'Máy I làm $60\\%$ sản phẩm (lỗi $2\\%$), Máy II làm $40\\%$ (lỗi $3\\%$). Lấy $1$ sp lỗi, xác suất từ Máy I là:',
        options: ['$0{,}4$', '$0{,}5$', '$0{,}6$', '$0{,}75$'],
        correctIdx: 1,
        explainMd: 'Nhánh I $= 0{,}012$, Nhánh II $= 0{,}012 \\Rightarrow P(I|\\text{Lỗi}) = \\frac{0{,}012}{0{,}024} = 0{,}5$.',
      },
    ],
  },
  {
    id: 'les-hoa-iupac-ir',
    grade: 12,
    subjectCode: 'HOA_HOC_THPT',
    subjectLabel: 'Hóa 9–12 · IUPAC & Phổ IR/MS',
    titleKntt: 'Danh pháp IUPAC chuẩn quốc tế & Đọc nhanh Phổ IR / MS',
    titleCtst: 'Ester–Lipid, Danh pháp IUPAC & Phổ hồng ngoại (CTST)',
    ctstRef: 'Chủ đề 1 · CTST Hóa 12 & KHTN 9',
    estimatedMinutes: 3,
    diagramType: 'ir_spectrum',
    summaryBullets: [
      'Từ GDPT 2018, toàn bộ đề KHTN 6–9 & Hóa 10–12 dùng **100% danh pháp tiếng Anh IUPAC**.',
      '**Phổ IR (hồng ngoại):** Vùng tù rộng $3300\\text{–}3600\\text{ cm}^{-1}$ là nhóm $-\\text{OH}$; mũi nhọn mạnh $1650\\text{–}1750\\text{ cm}^{-1}$ là $C=O$.',
      '**Phổ MS (khối lượng):** Peak ion phân tử $M^+$ nằm **ngoài cùng bên phải** chính bằng phân tử khối $M$.',
    ],
    formulas: [
      { label: 'Phản ứng Ester hóa', latex: '$\\ce{CH3COOH + C2H5OH <=>[H2SO4, t^o] CH3COOC2H5 + H2O}$', note: 'Thuận nghịch, có H₂SO₄ đặc' },
      { label: 'Thể tích mol (đkc)', latex: '$V = 24{,}79 \\cdot n\\; (\\text{L})$', note: 'Chuẩn mới 25°C, 1 bar' },
    ],
    iupacTerms: [
      { formula: 'Fe₂O₃', iupacName: 'Iron(III) oxide', phonetic: '/ˈaɪən θriː ˈɒksaɪd/', viName: 'Sắt(III) oxit cũ' },
      { formula: 'H₂SO₄', iupacName: 'Sulfuric acid', phonetic: '/sʌlˈfjʊərɪk ˈæsɪd/', viName: 'Axit sunfuric cũ' },
      { formula: 'CuSO₄', iupacName: 'Copper(II) sulfate', phonetic: '/ˈkɒpə tuː ˈsʌlfeɪt/', viName: 'Đồng(II) sunfat cũ' },
      { formula: 'CH₃COOC₂H₅', iupacName: 'Ethyl acetate', phonetic: '/ˈeθɪl ˈæsɪteɪt/', viName: 'Etyl axetat' },
      { formula: 'NaOH', iupacName: 'Sodium hydroxide', phonetic: '/ˈsəʊdiəm haɪˈdrɒksaɪd/', viName: 'Natri hiđroxit cũ' },
    ],
    trick: {
      tag: 'Đọc phổ IR/MS 15 giây',
      title: 'Phân biệt tức thì Alcohol – Acid – Ester qua 2 vùng sóng IR',
      standardTime: '4 phút',
      proTime: '15 giây',
      standardMd:
        'Học thuộc lòng bảng 15 tần số dao động hóa trị của mọi liên kết $\\text{C-H}, \\text{C-O}, \\text{C=C}$ trong SGK → vào phòng thi nhìn phổ bị rối mắt.',
      proMd:
        'Chỉ quét đúng **2 mốc vàng** trên phổ IR:\n1) Có **mũi nhọn ở $1700\\text{ cm}^{-1}$ ($C=O$)** + **KHÔNG có vùng rộng $3300\\text{–}3600$** → **Ester / Ketone**.\n2) Có **CẢ HAI** ($1700$ nhọn + $3300$ bè cực rộng) → **Carboxylic acid**.\n3) Chỉ có **vùng rộng $3300\\text{–}3600$** → **Alcohol**.',
      traps: [
        'Bẫy tính số mol khí: dùng nhầm $22{,}4$ thay vì **$24{,}79\\text{ L/mol}$** (điều kiện chuẩn mới)!',
      ],
    },
    quickChecks: [
      {
        id: 'qc-5',
        questionMd: 'Phổ IR có peak nhọn ở $1730\\text{ cm}^{-1}$ và không có tín hiệu vùng $3300\\text{–}3600\\text{ cm}^{-1}$. Hợp chất là:',
        options: ['Ethanol', 'Acetic acid', 'Ethyl acetate', 'Phenol'],
        correctIdx: 2,
        explainMd: 'Có nhóm $C=O$ ($1730\\text{ cm}^{-1}$) nhưng không có $-OH$ → Ester (**Ethyl acetate**).',
      },
    ],
  },
  {
    id: 'les-ly12-khilituong',
    grade: 12,
    subjectCode: 'VAT_LI_THPT',
    subjectLabel: 'Vật lí 12 · Khí lí tưởng',
    titleKntt: 'Đọc đồ thị Khí lí tưởng $(p, V, T)$ trong 3 giây',
    titleCtst: 'Khí lí tưởng & Phương trình Clapeyron (CTST Vật lí 12)',
    ctstRef: 'Chương 2 · CTST Vật lí 12',
    estimatedMinutes: 3,
    diagramType: 'pvt',
    summaryBullets: [
      'Luôn đổi nhiệt độ sang độ Kelvin: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$.',
      'Phương trình trạng thái: $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$ và $pV = nRT$ ($R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$).',
      'Trong hệ $(p, T)$: đường đẳng tích là đường thẳng kéo dài đi qua gốc $O$.',
    ],
    formulas: [
      { label: 'Clapeyron', latex: '$pV = nRT$', note: 'p(Pa), V(m³), T(K)' },
      { label: 'Trạng thái 1 → 2', latex: '$\\frac{p_1V_1}{T_1} = \\frac{p_2V_2}{T_2}$', note: 'Lập tỉ số nhanh không cần đổi R' },
    ],
    trick: {
      tag: 'Đọc đồ thị 3 giây',
      title: 'So sánh $V_1$ và $V_2$ trên đồ thị $(p, T)$ không cần tính toán',
      standardTime: '3 phút',
      proTime: '3 giây',
      standardMd:
        'Kẻ đường phụ song song trục $p$, ghi phương trình $p = \\frac{nR}{V}T$ rồi so sánh hệ số góc để suy ra $V_1$ hay $V_2$ lớn hơn.',
      proMd:
        'Quy tắc **"Trên nhỏ – Dưới to"**: Trong hệ $(p, T)$ hoặc $(V, T)$, đường thẳng qua gốc $O$ nào nằm **cao hơn (dốc hơn)** thì đại lượng ẩn còn lại ($V$ hoặc $p$) **nhỏ hơn**!',
      traps: [
        'Quên cộng $273$ khi đề cho nhiệt độ $27^\\circ\\text{C}$ (phải dùng $T = 300\\text{ K}$!).',
      ],
    },
    quickChecks: [
      {
        id: 'qc-6',
        questionMd: 'Khối khí ở $27^\\circ\\text{C}$ được đun nóng đẳng tích lên $327^\\circ\\text{C}$. Áp suất khí thay đổi thế nào?',
        options: ['Tăng 12 lần', 'Tăng 2 lần', 'Giảm 2 lần', 'Không đổi'],
        correctIdx: 1,
        explainMd: '$T_1 = 27+273 = 300\\text{ K}$, $T_2 = 327+273 = 600\\text{ K} \\Rightarrow T$ tăng 2 lần nên $p$ tăng 2 lần!',
      },
    ],
  },
  {
    id: 'les-sinh12-phahe',
    grade: 12,
    subjectCode: 'SINH_HOC_THPT',
    subjectLabel: 'Sinh 12 · Phả hệ',
    titleKntt: '4 Bước "Bóc vỏ hành" giải nhanh Phả hệ Di truyền',
    titleCtst: 'Quy luật di truyền & Phả hệ người (CTST Sinh học 12)',
    ctstRef: 'Chương 2 · CTST Sinh học 12',
    estimatedMinutes: 3,
    summaryBullets: [
      'Bước 1: Bố mẹ bình thường sinh con bệnh → **Gen lặn**. Bố mẹ đều bệnh sinh con bình thường → **Gen trội**.',
      'Bước 2: Bố bình thường sinh con gái bệnh → **Loại X lặn** (nằm trên NST thường).',
      'Bước 3–4: Điền kiểu gen từ người lặn ($aa$) ngược lên, nhớ tỉ lệ dị hợp trong nhóm bình thường của $Aa \\times Aa$ là $\\frac{2}{3}$.',
    ],
    formulas: [
      { label: 'Bình thường mang gen bệnh', latex: '$P(Aa \\mid \\text{bình thường}) = \\frac{2}{3}$', note: 'Trong phép lai Aa × Aa' },
      { label: 'Sinh con bị bệnh', latex: '$P(aa) = \\frac{2}{3}\\cdot\\frac{2}{3}\\cdot\\frac{1}{4} = \\frac{1}{9}$', note: 'Nếu cả 2 vợ chồng đều thuộc nhóm 2/3 Aa' },
    ],
    trick: {
      tag: 'Bóc vỏ hành 40s',
      title: 'Nhìn sơ đồ phả hệ đọc ngay Gen lặn NST thường trong 5 giây',
      standardTime: '5 phút',
      proTime: '40 giây',
      standardMd:
        'Thử lần lượt cả 4 giả thuyết (Trội thường, Lặn thường, Trội X, Lặn X) bằng sơ đồ lai từng cặp vợ chồng.',
      proMd:
        'Quét nhanh 2 "cặp báo hiệu":\n• Thấy cặp **Trắng × Trắng → Đen (Nữ)** ⇒ Chốt ngay **Gen lặn NST thường** trong 5 giây!\n• Thấy cặp **Đen × Đen → Trắng (Nữ)** ⇒ Chốt ngay **Gen trội NST thường**!',
      traps: [
        'Quên loại kiểu gen $aa$ khi tính xác suất một người con **bình thường** mang alen bệnh (phải chia cho $3$, tức $\\frac{2}{3}$, không phải $\\frac{2}{4}$!).',
      ],
    },
    quickChecks: [
      {
        id: 'qc-7',
        questionMd: 'Bố mẹ đều bình thường ($Aa \\times Aa$). Xác suất một người con bình thường của họ mang kiểu gen dị hợp $Aa$ là:',
        options: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{4}$', '$\\frac{3}{4}$'],
        correctIdx: 1,
        explainMd: 'Trong 3 phần bình thường ($1AA : 2Aa$), tỉ lệ $Aa$ là $\\frac{2}{3}$.',
      },
    ],
  },
  {
    id: 'les-van-nlxh-pasr',
    grade: 9,
    subjectCode: 'NGU_VAN_THCS',
    subjectLabel: 'Ngữ văn 9–12 · Rubric TP.HCM',
    titleKntt: 'Công thức P-A-S-R viết bài NLXH Giải quyết vấn đề đạt 8.5–9.5',
    titleCtst: 'Nghị luận xã hội về một vấn đề cần giải quyết (CTST)',
    ctstRef: 'Bài 6–8 · CTST Ngữ văn 9 & 12',
    estimatedMinutes: 3,
    summaryBullets: [
      '**P (Problem):** Nêu thực trạng ngắn gọn trong 2–3 câu, gắn con số hoặc bối cảnh TP.HCM.',
      '**A (Analysis):** Phân tích 2 tầng nguyên nhân (Chủ quan + Khách quan) và hệ lụy cụ thể.',
      '**S (Solutions — ăn điểm nhất):** Đề xuất giải pháp **3 cấp độ**: Nhận thức cá nhân → Hành động đo được → Gia đình/Nhà trường/Xã hội.',
      '**R (Reflection):** Liên hệ bản thân chân thật + phản đề ngắn sắc bén.',
    ],
    formulas: [
      { label: 'Đoạn 200 chữ (2,0đ)', latex: '$1{,}25\\text{đ (Nội dung)} + 0{,}5\\text{đ (Hình thức)} + 0{,}25\\text{đ (Sáng tạo)}$', note: 'Tuyệt đối KHÔNG xuống dòng' },
      { label: 'Bài 600 chữ (4,0đ)', latex: '$2{,}5\\text{đ (Nội dung)} + 1{,}0\\text{đ (Lập luận)} + 0{,}5\\text{đ (Diễn đạt)}$', note: 'Mở – Thân – Kết rõ ràng' },
    ],
    trick: {
      tag: 'Khung P-A-S-R',
      title: 'Biến câu hô hào sáo rỗng thành câu văn band 9.0',
      standardTime: 'Viết lan man 6đ',
      proTime: 'Gọn sắc band 9.0',
      standardMd:
        'Viết chung chung kiểu: *"Mỗi học sinh chúng ta cần phải cố gắng hạn chế xem điện thoại để học tập tốt hơn và trở thành người có ích cho xã hội."* → Bị AI & giám khảo đánh dấu **Sáo rỗng**!',
      proMd:
        'Dùng động từ hành động + giải pháp đo được:\n*"Thay vì cấm đoán cực đoan, mỗi học sinh TP.HCM có thể áp dụng quy tắc 25 phút học sâu không thông báo (Pomodoro) và thay 30 phút lướt video ngắn bằng một buổi đọc sách cuối tuần tại Đường sách Nguyễn Văn Bình."*',
      traps: [
        'Đoạn văn 200 chữ nhưng lỡ tay bấm xuống dòng tách đoạn → mất ngay 0,5đ hình thức!',
        'Kể lể quá dài về tác hại mà quên dành 50% dung lượng cho **Giải pháp khả thi**.',
      ],
    },
    quickChecks: [
      {
        id: 'qc-8',
        questionMd: 'Trong Rubric chấm đoạn văn 200 chữ (2,0đ), lỗi nào sau đây khiến học sinh mất ngay điểm hình thức?',
        options: [
          'Dùng dẫn chứng thực tế TP.HCM',
          'Xuống dòng tách thành 3 đoạn nhỏ',
          'Có 1 câu phản đề ngắn',
          'Viết khoảng 210 chữ',
        ],
        correctIdx: 1,
        explainMd: 'Yêu cầu **đoạn văn** bắt buộc viết liền mạch trong đúng 1 đoạn duy nhất (chỉ lùi đầu dòng 1 lần).',
      },
    ],
  },
]
