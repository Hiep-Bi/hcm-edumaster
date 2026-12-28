import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_8_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 8 ====================
  {
    id: 'g8-toan-c1',
    grade: 8,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Hằng đẳng thức · Phân tích đa thức & Phân thức đại số',
    titleCtst: '7 Hằng đẳng thức đáng nhớ · Phân thức · Hàm số bậc nhất',
    ctstRef: 'Chương 1 & 5 · CTST Toán 8',
    lessons: [
      {
        id: 'g8-toan-1-1',
        lessonNumber: 1,
        titleKntt: '7 Hằng đẳng thức đáng nhớ & Phân tích đa thức thành nhân tử',
        titleCtst: 'Hằng đẳng thức & 4 Phương pháp phân tích đa thức',
        estimatedMinutes: 3,
        summaryBullets: [
          'Bắt buộc thuộc lòng 7 hằng đẳng thức — nền tảng sống còn cho cả Lớp 9 và Lớp 12!',
          'Thứ tự ưu tiên khi phân tích đa thức thành nhân tử: **(1) Đặt nhân tử chung** → **(2) Dùng Hằng đẳng thức** → **(3) Nhóm hạng tử** → **(4) Tách hạng tử**.',
          'Ứng dụng giải phương trình tích: $A(x)\\cdot B(x) = 0 \\Leftrightarrow A(x) = 0$ hoặc $B(x) = 0$.',
        ],
        formulas: [
          { label: 'Bình phương tổng/hiệu', latex: '$(A \\pm B)^2 = A^2 \\pm 2AB + B^2$', note: 'Nhớ hệ số 2AB ở giữa' },
          { label: 'Hiệu hai bình phương', latex: '$A^2 - B^2 = (A - B)(A + B)$', note: 'Dùng nhiều nhất khi phân tích' },
          { label: 'Tổng/Hiệu lập phương', latex: '$A^3 \\pm B^3 = (A \\pm B)(A^2 \\mp AB + B^2)$', note: 'Bình phương thiếu không có số 2' },
        ],
        problemTypes: [
          {
            id: 'g8-t1-d1',
            typeName: 'Dạng 1: Phân tích đa thức thành nhân tử phối hợp nhiều phương pháp',
            methodSteps: ['Luôn soi nhân tử chung trước.', 'Nhóm 3 hạng tử tạo thành $(A \\pm B)^2$, rồi ghép hạng tử còn lại dùng $X^2 - Y^2$.'],
            examplePromptMd: 'Phân tích đa thức sau thành nhân tử: $P = x^2 - 4x + 4 - y^2$.',
            exampleSolutionMd:
              '$P = (x^2 - 4x + 4) - y^2 = (x - 2)^2 - y^2$\n$= (x - 2 - y)(x - 2 + y)$.',
          },
          {
            id: 'g8-t1-d2',
            typeName: 'Dạng 2: Tìm GTNN / GTLN bằng cách đưa về $(A \\pm B)^2 + c$',
            methodSteps: ['Thêm bớt để xuất hiện hằng đẳng thức bình phương.', 'Đánh giá $(A \\pm B)^2 \\ge 0$ (hoặc $-(A \\pm B)^2 \\le 0$) và chỉ rõ dấu `=` xảy ra khi nào.'],
            examplePromptMd: 'Tìm giá trị nhỏ nhất của biểu thức $M = x^2 - 6x + 14$.',
            exampleSolutionMd:
              '$M = (x^2 - 6x + 9) + 5 = (x - 3)^2 + 5 \\ge 5$ với mọi $x$.\nVậy $M_{\\min} = 5$ khi $x - 3 = 0 \\Leftrightarrow x = 3$.',
          },
        ],
        trick: {
          tag: 'Mẹo Đại số 8',
          title: 'Tách nhanh tam thức bậc hai $x^2 + bx + c$ thành tích trong 10 giây',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Thử tách bừa số giữa nhiều lần không ra nhân tử chung.',
          proMd: 'Tìm 2 số có **Tổng $= b$** và **Tích $= c$**! VD: $x^2 - 5x + 6$ → tổng $-5$, tích $6$ là $-2$ và $-3$ ⇒ $(x - 2)(x - 3)$ ngay lập tức!',
          traps: ['Khai triển $(x - 3)^2 = x^2 - 9$ (mất hạng tử $-6x$ ở giữa — lỗi cực kỳ phổ biến!).'],
        },
        quickChecks: [
          {
            id: 'g8-t1-q1',
            questionMd: 'Phân tích $x^2 - 7x + 12$ thành nhân tử ta được:',
            options: ['$(x-3)(x-4)$', '$(x+3)(x+4)$', '$(x-2)(x-6)$', '$(x-1)(x-12)$'],
            correctIdx: 0,
            explainMd: 'Tổng $-7$, tích $12$ là $-3$ và $-4 \\Rightarrow (x-3)(x-4)$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g8-toan-c2',
    grade: 8,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Định lí Pythagore · Định lí Thalès & Tam giác đồng dạng',
    titleCtst: 'Định lí Pythagore · Tứ giác · Định lí Thalès & Đồng dạng',
    ctstRef: 'Chương 3, 7 & 8 · CTST Toán 8',
    lessons: [
      {
        id: 'g8-toan-2-1',
        lessonNumber: 1,
        titleKntt: 'Định lí Thalès & 3 Trường hợp Tam giác đồng dạng (g.g · c.g.c · c.c.c)',
        titleCtst: 'Định lí Thalès & Chứng minh hệ thức từ Tam giác đồng dạng',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Định lí Thalès:** Đường thẳng song song 1 cạnh của tam giác cắt 2 cạnh kia định ra các đoạn thẳng tỉ lệ.',
          '**Tam giác đồng dạng (hay dùng nhất lên Lớp 9):** Trường hợp **(g.g)** chỉ cần 2 cặp góc bằng nhau!',
          'Tỉ số diện tích hai tam giác đồng dạng bằng **bình phương** tỉ số đồng dạng: $\\frac{S_1}{S_2} = k^2$.',
        ],
        formulas: [
          { label: 'Pythagore', latex: '$a^2 + b^2 = c^2$', note: 'c là cạnh huyền tam giác vuông' },
          { label: 'Hệ thức đồng dạng', latex: '$\\frac{AB}{DE} = \\frac{AC}{DF} \\Rightarrow AB \\cdot DF = AC \\cdot DE$', note: 'Nhân chéo suy ra đẳng thức tích' },
        ],
        problemTypes: [
          {
            id: 'g8-t2-d1',
            typeName: 'Dạng 1: Đo gián tiếp chiều cao cây / tòa nhà bằng Thalès (Toán thực tế)',
            methodSteps: ['Dựng hai tam giác đồng dạng từ tia nắng song song.', 'Lập tỉ số $\\frac{\\text{Cao cây}}{\\text{Cao cọc}} = \\frac{\\text{Bóng cây}}{\\text{Bóng cọc}}$.'],
            examplePromptMd:
              'Cùng một thời điểm, một cái cọc cao $1{,}5\\text{ m}$ có bóng dài $2\\text{ m}$, một cột cờ có bóng dài $12\\text{ m}$. Tính chiều cao cột cờ.',
            exampleSolutionMd:
              'Vì hai tam giác tạo bởi tia nắng đồng dạng nên $\\frac{h}{1{,}5} = \\frac{12}{2} = 6 \\Rightarrow h = 1{,}5 \\cdot 6 = 9\\text{ m}$.',
          },
        ],
        trick: {
          tag: 'Mẹo Hình 8 → 9',
          title: 'Bộ ba số Pythagore vàng giải tam giác vuông trong 2 giây',
          standardTime: '2 phút',
          proTime: '2 giây',
          standardMd: 'Bấm căn $\\sqrt{6^2 + 8^2}$ hoặc $\\sqrt{13^2 - 5^2}$ cho mọi bài cơ bản.',
          proMd: 'Thuộc 3 bộ vàng: **(3 – 4 – 5)** (và bội 6–8–10, 9–12–15), **(5 – 12 – 13)**, **(8 – 15 – 17)**!',
          traps: ['Nhầm tỉ số diện tích $\\frac{S_1}{S_2} = k$ (sai! Phải là $k^2$).'],
        },
        quickChecks: [
          {
            id: 'g8-t2-q1',
            questionMd: 'Hai tam giác đồng dạng theo tỉ số $k = 3$. Tỉ số diện tích của chúng bằng:',
            options: ['$3$', '$6$', '$9$', '$\\frac{1}{3}$'],
            correctIdx: 2,
            explainMd: 'Tỉ số diện tích bằng $k^2 = 3^2 = 9$.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 8 ====================
  {
    id: 'g8-van-c1',
    grade: 8,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu Thơ Đường luật · Truyện cười & Viết bài phân tích tác phẩm',
    titleCtst: 'Những gương mặt thân yêu · Thơ Đường luật & Nghị luận',
    ctstRef: 'Bài 2–6 · CTST Ngữ văn 8',
    lessons: [
      {
        id: 'g8-van-1-1',
        lessonNumber: 1,
        titleKntt: 'Cách phân tích một bài thơ / đoạn thơ chuẩn GDPT 2018',
        titleCtst: 'Phân tích chủ đề và đặc sắc nghệ thuật tác phẩm văn học',
        estimatedMinutes: 3,
        summaryBullets: [
          'Không kể xuôi lại nội dung bài thơ! Luôn đi từ **tín hiệu nghệ thuật** (từ láy, hình ảnh, nhịp thơ, tu từ) → suy ra **nội dung cảm xúc**.',
          'Bố cục chuẩn: Mở bài (tác giả, bài thơ, cảm nhận chung) → Thân bài (phân tích theo khổ/mạch cảm xúc + tổng hợp nghệ thuật) → Kết bài (khẳng định giá trị).',
        ],
        formulas: [
          { label: 'Công thức phân tích câu thơ', latex: '$\\text{Trích thơ} + \\text{Soi từ đắt / tu từ} + \\text{Bình cảm xúc}$', note: 'Áp dụng thẳng cho đề Vào 10 TP.HCM' },
        ],
        problemTypes: [
          {
            id: 'g8-v1-d1',
            typeName: 'Dạng 1: Phân tích một khổ thơ ngắn ngoài SGK',
            methodSteps: ['Xác định thể thơ & nhân vật trữ tình.', 'Nhặt 2–3 từ ngữ đắt giá + 1 biện pháp tu từ để phân tích chiều sâu.'],
            examplePromptMd: 'Nêu khung phân tích 1 khổ thơ viết về vẻ đẹp thiên nhiên quê hương.',
            exampleSolutionMd:
              '1) Giới thiệu bức tranh thiên nhiên hiện lên qua khung cảnh nào.\n2) Chỉ ra từ ngữ giàu màu sắc/âm thanh + biện pháp nhân hóa/so sánh.\n3) Chốt tình yêu quê hương thiết tha của nhà thơ.',
          },
        ],
        trick: {
          tag: 'Mẹo Văn 8',
          title: 'Tránh lỗi "Diễn xuôi thơ" mất 50% điểm phân tích',
          standardTime: 'Diễn xuôi 5đ',
          proTime: 'Phân tích 8.5đ',
          standardMd: 'Viết: *"Hai câu thơ nói rằng buổi sáng có mặt trời mọc và chim hót."* → chỉ kể lại nghĩa đen!',
          proMd: 'Luôn gắn từ khóa nghệ thuật: *"Qua hình ảnh... kết hợp với phép nhân hóa..., tác giả không chỉ khắc họa... mà còn gửi gắm..."*.',
          traps: ['Quên đánh giá chung về thể thơ, nhịp điệu, giọng điệu ở cuối thân bài.'],
        },
        quickChecks: [
          {
            id: 'g8-v1-q1',
            questionMd: 'Thơ Thất ngôn bát cú Đường luật có bao nhiêu câu và bao nhiêu chữ mỗi câu?',
            options: ['4 câu × 7 chữ', '8 câu × 7 chữ', '8 câu × 5 chữ', 'Tự do'],
            correctIdx: 1,
            explainMd: 'Thất ngôn (7 chữ) bát cú (8 câu).',
          },
        ],
      },
    ],
  },
  // ==================== KHTN 8 ====================
  {
    id: 'g8-khtn-c1',
    grade: 8,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 1,
    titleKntt: 'Mol · Nồng độ dung dịch & Acid – Base – Oxide – Salt (KHTN 8 · Hóa)',
    titleCtst: 'Phản ứng hóa học · Mol ($24{,}79\\text{ L}$) & Hợp chất vô cơ IUPAC',
    ctstRef: 'Chủ đề 1–2 · CTST KHTN 8',
    lessons: [
      {
        id: 'g8-khtn-hoa-1',
        lessonNumber: 1,
        titleKntt: 'Tính toán theo Mol ($24{,}79\\text{ L}$ đkc), Nồng độ $C\\%, C_M$ & pH',
        titleCtst: 'Mol, Tỉ khối khí, Nồng độ dung dịch & Thang pH',
        estimatedMinutes: 3,
        summaryBullets: [
          'Chuẩn GDPT 2018 (đkc $25^\\circ\\text{C}, 1\\text{ bar}$): $V = 24{,}79 \\cdot n$ (không dùng $22{,}4$!).',
          'Nồng độ phần trăm: $C\\% = \\frac{m_{ct}}{m_{dd}}\\cdot 100\\%$. Nồng độ mol: $C_M = \\frac{n}{V}$ ($V$ tính bằng lít).',
          'Thang pH: $\\text{pH} < 7$ là **Acid** (quỳ tím hóa đỏ); $\\text{pH} = 7$ Trung tính; $\\text{pH} > 7$ là **Base** (quỳ tím hóa xanh).',
        ],
        formulas: [
          { label: 'Số mol', latex: '$n = \\frac{m}{M} = \\frac{V_{\\text{đkc}}}{24{,}79} = C_M \\cdot V$', note: '3 công thức xương sống Hóa 8–12' },
          { label: 'Định luật BTKL', latex: '$m_{\\text{chất tham gia}} = m_{\\text{sản phẩm}}$', note: 'Bảo toàn khối lượng' },
        ],
        iupacTerms: [
          { formula: 'HCl', iupacName: 'Hydrochloric acid', phonetic: '/ˌhaɪdrəˈklɒrɪk ˈæsɪd/', viName: 'Axit clohiđric (pH < 7)' },
          { formula: 'Ca(OH)₂', iupacName: 'Calcium hydroxide', phonetic: '/ˈkælsiəm haɪˈdrɒksaɪd/', viName: 'Nước vôi trong (pH > 7)' },
          { formula: 'NaCl', iupacName: 'Sodium chloride', phonetic: '/ˈsəʊdiəm ˈklɔːraɪd/', viName: 'Muối ăn (pH = 7)' },
        ],
        problemTypes: [
          {
            id: 'g8-hoa-d1',
            typeName: 'Dạng 1: Tính theo phương trình hóa học & hiệu suất',
            methodSteps: ['Tính số mol chất đã biết.', 'Viết PTHH cân bằng → suy ra số mol chất cần tìm theo tỉ lệ hệ số.', 'Đổi ra khối lượng ($m=n\\cdot M$) hoặc thể tích ($V = 24{,}79n$).'],
            examplePromptMd: 'Cho $6{,}5\\text{ g}$ Zinc ($\\ce{Zn}=65$) phản ứng hết với dung dịch $\\ce{HCl}$ dư. Tính thể tích khí $\\ce{H2}$ thu được ở đkc.',
            exampleSolutionMd:
              '$n_{\\ce{Zn}} = \\frac{6{,}5}{65} = 0{,}1\\text{ mol}$.\nPTHH: $\\ce{Zn + 2HCl -> ZnCl2 + H2 ^}$\n$\\Rightarrow n_{\\ce{H2}} = n_{\\ce{Zn}} = 0{,}1\\text{ mol} \\Rightarrow V_{\\ce{H2}} = 0{,}1 \\cdot 24{,}79 = 2{,}479\\text{ L}$.',
          },
        ],
        trick: {
          tag: 'Mẹo Hóa 8',
          title: 'Nhớ nhanh màu quỳ tím: "A-Đỏ · Ba-Xanh"',
          standardTime: '1 phút',
          proTime: '2 giây',
          standardMd: 'Lẫn lộn Acid làm quỳ tím hóa xanh hay đỏ.',
          proMd: '**A**cid → hóa **Đỏ** (nguy hiểm, ăn mòn); **Ba**se → hóa **Xanh**; pH càng nhỏ tính acid càng mạnh!',
          traps: ['Dùng $22{,}4\\text{ L}$ theo sách cũ thay vì $24{,}79\\text{ L}$ chuẩn GDPT 2018.'],
        },
        quickChecks: [
          {
            id: 'g8-hoa-q1',
            questionMd: 'Dung dịch có $\\text{pH} = 11$ làm quỳ tím chuyển sang màu gì?',
            options: ['Màu đỏ', 'Màu xanh', 'Không đổi màu', 'Màu vàng'],
            correctIdx: 1,
            explainMd: '$\\text{pH} = 11 > 7$ là môi trường Base → làm quỳ tím hóa **xanh**.',
          },
        ],
      },
    ],
  },
  {
    id: 'g8-khtn-c2',
    grade: 8,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 2,
    titleKntt: 'Khối lượng riêng · Áp suất & Lực đẩy Archimedes (KHTN 8 · Vật lí)',
    titleCtst: 'Áp suất chất rắn/lỏng & Lực đẩy Archimedes',
    ctstRef: 'Chủ đề 3–4 · CTST KHTN 8',
    lessons: [
      {
        id: 'g8-khtn-ly-1',
        lessonNumber: 1,
        titleKntt: 'Áp suất $p = F/S$ & Lực đẩy Archimedes $F_A = d \\cdot V$',
        titleCtst: 'Tính áp suất chất lỏng & Điều kiện vật nổi/chìm',
        estimatedMinutes: 3,
        summaryBullets: [
          'Khối lượng riêng: $D = \\frac{m}{V}$ ($\\text{kg/m}^3$). Trọng lượng riêng: $d = 10D$ ($\\text{N/m}^3$).',
          'Áp suất trên mặt bị ép: $p = \\frac{F}{S}$ ($\\text{Pa}$ hoặc $\\text{N/m}^2$).',
          'Lực đẩy Archimedes: $F_A = d_{\\text{chất lỏng}} \\cdot V_{\\text{chìm}}$ (vật nổi khi $F_A > P$ hay $D_{\\text{vật}} < D_{\\text{lỏng}}$).',
        ],
        formulas: [
          { label: 'Áp suất', latex: '$p = \\frac{F}{S}$', note: 'S bắt buộc đổi sang m²' },
          { label: 'Lực đẩy Archimedes', latex: '$F_A = d \\cdot V_{\\text{chìm}}$', note: 'V tính bằng m³, d của nước = 10 000 N/m³' },
        ],
        problemTypes: [
          {
            id: 'g8-ly-d1',
            typeName: 'Dạng 1: Tính Lực đẩy Archimedes khi nhúng vật vào nước',
            methodSteps: ['Đổi thể tích phần chìm sang $\\text{m}^3$ ($1\\text{ dm}^3 = 1\\text{ L} = 10^{-3}\\text{ m}^3$; $1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$).', 'Nhân với $d_{\\text{nước}} = 10\\,000\\text{ N/m}^3$.'],
            examplePromptMd: 'Nhúng chìm hoàn toàn một khối sắt thể tích $200\\text{ cm}^3$ vào nước ($d = 10\\,000\\text{ N/m}^3$). Tính lực đẩy Archimedes tác dụng lên khối sắt.',
            exampleSolutionMd:
              'Đổi $V = 200\\text{ cm}^3 = 200 \\cdot 10^{-6} = 2 \\cdot 10^{-4}\\text{ m}^3$.\n$F_A = d \\cdot V = 10\\,000 \\cdot 2 \\cdot 10^{-4} = 2\\text{ N}$.',
          },
        ],
        trick: {
          tag: 'Mẹo Vật lí 8',
          title: 'Đổi nhanh $V$ ($\\text{cm}^3$) sang $F_A$ trong nước',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Đổi mũ $10^{-6}$ dễ đếm nhầm số 0.',
          proMd: 'Trong nước ($d = 10\\,000$), cứ **$100\\text{ cm}^3$ chìm chịu đúng $1\\text{ N}$**! Vậy $200\\text{ cm}^3 \\Rightarrow 2\\text{ N}$ ngay lập tức!',
          traps: ['Lấy nhầm trọng lượng riêng của **vật** thay vì trọng lượng riêng của **chất lỏng** để tính $F_A$!'],
        },
        quickChecks: [
          {
            id: 'g8-ly-q1',
            questionMd: 'Thả một vật đặc có $D = 800\\text{ kg/m}^3$ vào nước ($D = 1000\\text{ kg/m}^3$), vật sẽ:',
            options: ['Chìm xuống đáy', 'Nổi lên mặt nước', 'Lơ lửng giữa nước', 'Không xác định'],
            correctIdx: 1,
            explainMd: '$D_{\\text{vật}} < D_{\\text{nước}}$ ($800 < 1000$) nên vật **nổi**.',
          },
        ],
      },
    ],
  },
]
