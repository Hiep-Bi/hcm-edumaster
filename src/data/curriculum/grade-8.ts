import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_8_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 8 ====================
  {
    id: 'g8-toan-c1',
    grade: 8,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Hằng đẳng thức · Phân tích đa thức · Phân thức & Cực trị Đại số',
    titleCtst: '7 Hằng đẳng thức · Phân thức đại số & Hàm số bậc nhất',
    ctstRef: 'Chương 1 & 5 · CTST Toán 8',
    lessons: [
      {
        id: 'g8-toan-1-1',
        lessonNumber: 1,
        titleKntt: 'Phân tích đa thức (từ cơ bản đến thêm bớt) & Tìm GTNN/GTLN',
        titleCtst: '7 Hằng đẳng thức, Phân tích đa thức & Cực trị 1–2 biến',
        estimatedMinutes: 3,
        summaryBullets: [
          'Thứ tự phân tích: **Nhân tử chung → Hằng đẳng thức → Nhóm hạng tử → Tách / Thêm bớt**.',
          'Với phân thức đại số: luôn đặt **ĐKXĐ (mẫu $\\neq 0$)** trước khi rút gọn hay giải phương trình!',
          'Cực trị đại số 2 biến nâng cao: ghép thành tổng các bình phương $(A)^2 + (B)^2 + c \\ge c$.',
        ],
        formulas: [
          { label: 'Bình phương tổng/hiệu', latex: '$(A \\pm B)^2 = A^2 \\pm 2AB + B^2$', note: 'Nền tảng tìm GTNN/GTLN' },
          { label: 'Hiệu hai bình phương', latex: '$A^2 - B^2 = (A-B)(A+B)$', note: 'Dùng trong cả thêm bớt bậc 4' },
        ],
        problemTypes: [
          {
            id: 'g8-t1-d1',
            typeName: 'Dạng 1: Phân tích đa thức phối hợp nhiều phương pháp',
            level: 'THONG_HIEU',
            methodSteps: ['Đặt nhân tử chung (nếu có).', 'Nhóm 3 hạng tử tạo bình phương rồi dùng $X^2 - Y^2$.'],
            examplePromptMd: 'Phân tích thành nhân tử: $P = x^2 - 4x + 4 - y^2$.',
            exampleSolutionMd: '$P = (x - 2)^2 - y^2 = (x - 2 - y)(x - 2 + y)$.',
            practiceItems: [
              {
                id: 'g8-t1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phân tích thành nhân tử: $A = 3x^2 - 12$.',
                hintMd: 'Đặt $3$ ra ngoài rồi dùng $x^2 - 4$.',
                solutionMd: '$A = 3(x^2 - 4) = 3(x - 2)(x + 2)$.',
              },
              {
                id: 'g8-t1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải phương trình: $x^2 - 5x + 6 = 0$. (Nhập nghiệm lớn hơn)',
                hintMd: 'Tách $-5x = -2x - 3x$ đưa về $(x-2)(x-3) = 0$.',
                expectedAnswer: '3',
                solutionMd: '$(x - 2)(x - 3) = 0 \\Rightarrow x = 2$ hoặc $x = 3$.',
              },
            ],
          },
          {
            id: 'g8-t1-d2',
            typeName: 'Dạng 2: Tìm x nguyên để Phân thức nhận giá trị nguyên',
            level: 'VAN_DUNG',
            methodSteps: ['Chia tử cho mẫu đưa về dạng $\\text{số nguyên} + \\frac{k}{\\text{mẫu}}$.', 'Để phân thức nguyên thì **mẫu phải là ước của $k$** → lập bảng tìm $x$ và đối chiếu ĐKXĐ!'],
            examplePromptMd: 'Tìm tất cả các số nguyên $x$ để $M = \\frac{x + 5}{x + 2}$ nhận giá trị nguyên.',
            exampleSolutionMd:
              'ĐKXĐ: $x \\neq -2$. Ta có $M = \\frac{(x+2) + 3}{x+2} = 1 + \\frac{3}{x+2}$.\n$M \\in \\mathbb{Z} \\Leftrightarrow (x + 2) \\in \\text{Ư}(3) = \\{\\pm 1; \\pm 3\\} \\Rightarrow x \\in \\{-5; -3; -1; 1\\}$.',
            practiceItems: [
              {
                id: 'g8-t1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số nguyên dương $x$ lớn nhất để $P = \\frac{2x + 7}{x + 1}$ nhận giá trị nguyên.',
                hintMd: 'Viết $P = 2 + \\frac{5}{x+1} \\Rightarrow x + 1 \\in \\text{Ư}(5)$.',
                expectedAnswer: '4',
                solutionMd: '$P = 2 + \\frac{5}{x+1}$. Vì $x > 0$ lớn nhất chọn $x + 1 = 5 \\Rightarrow x = 4$.',
              },
            ],
          },
          {
            id: 'g8-t1-d3',
            typeName: 'Dạng 3: Tìm GTNN/GTLN 1–2 biến & Thêm bớt bậc 4 (Nâng cao điểm 10)',
            level: 'NANG_CAO',
            methodSteps: ['Tách các hạng tử theo từng biến thành tổng các bình phương $(x - a)^2 + (y - b)^2 + c \\ge c$.', 'Với $x^4 + 4$, thêm bớt $4x^2$: $(x^2 + 2)^2 - (2x)^2$!'],
            examplePromptMd: 'Tìm giá trị nhỏ nhất của $N = x^2 + y^2 - 4x + 6y + 15$.',
            exampleSolutionMd:
              '$N = (x^2 - 4x + 4) + (y^2 + 6y + 9) + 2 = (x - 2)^2 + (y + 3)^2 + 2 \\ge 2$.\nVậy $N_{\\min} = 2$ khi $x = 2$ và $y = -3$.',
            practiceItems: [
              {
                id: 'g8-t1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tìm giá trị lớn nhất của $K = -x^2 + 6x - 4$.',
                hintMd: 'Đặt dấu trừ ra ngoài: $-(x^2 - 6x + 9) + 5$.',
                expectedAnswer: '5',
                solutionMd: '$K = -(x - 3)^2 + 5 \\le 5 \\Rightarrow K_{\\max} = 5$ khi $x = 3$.',
              },
              {
                id: 'g8-t1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Phân tích $x^4 + 4$ thành tích hai đa thức bậc hai.',
                hintMd: 'Thêm bớt $4x^2$: $(x^4 + 4x^2 + 4) - 4x^2$.',
                solutionMd: '$x^4 + 4 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2)$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đại số 8',
          title: 'Tách nhanh $x^2 + bx + c$ bằng Tổng–Tích trong 5 giây',
          standardTime: '3 phút',
          proTime: '5 giây',
          standardMd: 'Thử nhóm nhiều cách không ra nhân tử chung.',
          proMd: 'Tìm 2 số tổng $= b$, tích $= c$ rồi viết thẳng $(x + m)(x + n)$!',
          traps: ['Khai triển $(x - 3)^2 = x^2 - 9$ thiếu $-6x$.'],
        },
        quickChecks: [
          {
            id: 'g8-t1-q1',
            questionMd: 'Giá trị nhỏ nhất của $M = x^2 - 8x + 20$ là:',
            options: ['$4$', '$20$', '$16$', '$12$'],
            correctIdx: 0,
            explainMd: '$M = (x - 4)^2 + 4 \\ge 4$.',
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
    titleKntt: 'Pythagore · Thalès · Tam giác đồng dạng & Chứng minh hệ thức tích',
    titleCtst: 'Định lí Pythagore · Định lí Thalès & Tam giác đồng dạng',
    ctstRef: 'Chương 3, 7 & 8 · CTST Toán 8',
    lessons: [
      {
        id: 'g8-toan-2-1',
        lessonNumber: 1,
        titleKntt: 'Thalès, Tam giác đồng dạng & Chứng minh đẳng thức tích $AB\\cdot CD = EF\\cdot GH$',
        titleCtst: 'Định lí Thalès & 3 Dạng bài Tam giác đồng dạng (nền tảng Lớp 9)',
        estimatedMinutes: 3,
        summaryBullets: [
          'Muốn chứng minh $AB\\cdot CD = EF\\cdot GH$: lập tỉ số $\\frac{AB}{EF} = \\frac{GH}{CD}$ rồi ghép 2 tam giác tương ứng chứng minh đồng dạng **(g.g)**!',
          'Tính chất đường phân giác $AD$ trong $\\triangle ABC$: $\\frac{DB}{DC} = \\frac{AB}{AC}$.',
        ],
        formulas: [
          { label: 'Đường phân giác', latex: '$\\frac{DB}{DC} = \\frac{AB}{AC}$', note: 'Hay kết hợp tính độ dài đoạn thẳng' },
          { label: 'Tỉ số diện tích', latex: '$\\frac{S_1}{S_2} = k^2$', note: 'Bình phương tỉ số đồng dạng' },
        ],
        problemTypes: [
          {
            id: 'g8-t2-d1',
            typeName: 'Dạng 1: Toán thực tế đo chiều cao bằng Định lí Thalès',
            level: 'THONG_HIEU',
            methodSteps: ['Chỉ rõ 2 tia nắng song song tạo 2 tam giác đồng dạng.', 'Lập tỉ số chiều cao / bóng để giải 1 dòng.'],
            examplePromptMd: 'Cọc cao $1{,}5\\text{ m}$ có bóng dài $2\\text{ m}$, cột cờ có bóng dài $12\\text{ m}$. Tính chiều cao cột cờ.',
            exampleSolutionMd: '$\\frac{h}{1{,}5} = \\frac{12}{2} = 6 \\Rightarrow h = 9\\text{ m}$.',
            practiceItems: [
              {
                id: 'g8-t2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cây cao $6\\text{ m}$ có bóng dài $4\\text{ m}$. Cùng lúc đó, một tòa nhà có bóng dài $20\\text{ m}$. Tính chiều cao tòa nhà ($\\text{m}$).',
                hintMd: '$\\frac{H}{6} = \\frac{20}{4}$.',
                expectedAnswer: '30',
                solutionMd: '$H = 6 \\cdot \\frac{20}{4} = 30\\text{ m}$.',
              },
            ],
          },
          {
            id: 'g8-t2-d2',
            typeName: 'Dạng 2: Dùng Tam giác vuông đồng dạng chứng minh hệ thức lượng (Vận dụng – Nâng cao)',
            level: 'VAN_DUNG',
            methodSteps: ['Xét $\\triangle ABC$ vuông tại $A$, đường cao $AH$.', 'Chứng minh $\\triangle HBA \\sim \\triangle ABC$ (g.g) $\\Rightarrow AB^2 = BH \\cdot BC$ và $AH^2 = HB \\cdot HC$!'],
            examplePromptMd: 'Cho $\\triangle ABC$ vuông tại $A$, $AB = 6\\text{ cm}, AC = 8\\text{ cm}$, đường cao $AH$. Tính $BC$ và $AH$.',
            exampleSolutionMd: '$BC = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$.\nDùng diện tích (hoặc đồng dạng): $AH \\cdot BC = AB \\cdot AC \\Rightarrow AH = \\frac{6 \\cdot 8}{10} = 4{,}8\\text{ cm}$.',
            practiceItems: [
              {
                id: 'g8-t2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Trong $\\triangle ABC$ vuông tại $A$ ($AB = 6, AC = 8, BC = 10$), đường cao $AH$. Tính độ dài hình chiếu $BH$ ($\\text{cm}$).',
                hintMd: 'Dùng $AB^2 = BH \\cdot BC$.',
                expectedAnswer: '3.6',
                solutionMd: '$BH = \\frac{AB^2}{BC} = \\frac{36}{10} = 3{,}6\\text{ cm}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hình 8 → 9',
          title: 'Bộ ba Pythagore (3–4–5), (5–12–13), (8–15–17) & $AH = \\frac{AB\\cdot AC}{BC}$',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Lập tam giác đồng dạng dài dòng chỉ để tính đường cao $AH$.',
          proMd: 'Trong tam giác vuông: tích 2 cạnh góc vuông luôn bằng cạnh huyền nhân đường cao ($AB\\cdot AC = BC\\cdot AH$)!',
          traps: ['Nhầm tỉ số diện tích là $k$ thay vì $k^2$.'],
        },
        quickChecks: [
          {
            id: 'g8-t2-q1',
            questionMd: 'Độ dài cạnh huyền tam giác vuông có 2 cạnh góc vuông $5\\text{ cm}$ và $12\\text{ cm}$ là:',
            options: ['$13\\text{ cm}$', '$15\\text{ cm}$', '$17\\text{ cm}$', '$14\\text{ cm}$'],
            correctIdx: 0,
            explainMd: 'Bộ Pythagore $(5, 12, 13)$.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 8 & KHTN 8 ====================
  {
    id: 'g8-van-c1',
    grade: 8,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu Thơ Đường luật & Nghị luận Phân tích tác phẩm',
    titleCtst: 'Phân tích chủ đề – Nghệ thuật thơ & Nghị luận xã hội',
    ctstRef: 'Bài 2–6 · CTST Ngữ văn 8',
    lessons: [
      {
        id: 'g8-van-1-1',
        lessonNumber: 1,
        titleKntt: 'Kỹ thuật phân tích Thơ (không diễn xuôi) & Nghị luận Lớp 8',
        titleCtst: 'Từ tín hiệu nghệ thuật đến chiều sâu cảm xúc bài thơ',
        estimatedMinutes: 3,
        summaryBullets: [
          'Không kể xuôi nghĩa đen câu thơ: luôn soi **từ láy, động từ mạnh, hình ảnh, phép đối** rồi bình cảm xúc.',
        ],
        formulas: [{ label: 'Bình thơ ăn điểm', latex: '$\\text{Trích dẫn} + \\text{Từ đắt / Phép đối} + \\text{Ý nghĩa thẩm mĩ}$', note: 'Chuẩn bài phân tích THPT & TS10' }],
        problemTypes: [
          {
            id: 'g8-v1-d1',
            typeName: 'Dạng 1: Phân tích phép đối & nghệ thuật tả cảnh ngụ tình trong thơ Đường luật',
            level: 'VAN_DUNG',
            methodSteps: ['Chỉ rõ hai vế đối trong cặp câu Thực (3–4) hoặc Luận (5–6).', 'Phân tích sự tương phản/bổ sung để làm nổi bật tâm trạng nhà thơ.'],
            examplePromptMd: 'Chỉ ra tác dụng của nghệ thuật tả cảnh ngụ tình trong thơ trung đại.',
            exampleSolutionMd: 'Mượn khung cảnh thiên nhiên (chiều tà, khói sóng, bến vắng) để gửi gắm nỗi buồn, nỗi nhớ quê hương sâu kín của thi nhân một cách tinh tế, hàm súc.',
            practiceItems: [
              {
                id: 'g8-v1-d1-p1',
                level: 'NANG_CAO',
                promptMd: 'Viết 4 câu phân tích giá trị của từ láy *"lom khom"*, *"lác đác"* khi miêu tả khung cảnh thiên nhiên rộng lớn.',
                hintMd: 'Chú ý nghệ thuật đảo ngữ + gợi hình ảnh con người nhỏ bé trước thiên nhiên mênh mông.',
                solutionMd: 'Các từ láy tượng hình đặt ở đầu câu (đảo ngữ) khắc họa dáng người tiều phu nhỏ bé, thưa thớt giữa núi rừng hoang vắng, qua đó nhấn mạnh nỗi cô đơn, hoài niệm thấm thía.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Văn 8',
          title: 'Tránh lỗi "diễn xuôi thơ" bằng 3 cụm từ vàng',
          standardTime: '5đ',
          proTime: '8,5đ',
          standardMd: 'Kể lại câu thơ bằng văn xuôi.',
          proMd: 'Dùng: *"Bằng nghệ thuật đảo ngữ..."*, *"Hình ảnh ... trở thành điểm nhấn gợi..."*, *"Qua đó ngân vang nỗi niềm..."*.',
          traps: ['Bỏ qua phần đánh giá chung về thể thơ và giọng điệu.'],
        },
        quickChecks: [
          {
            id: 'g8-v1-q1',
            questionMd: 'Cặp câu nào bắt buộc phải đối nhau trong bài thơ Thất ngôn bát cú Đường luật?',
            options: ['Câu 1–2 và 7–8', 'Câu 3–4 (Thực) và 5–6 (Luận)', 'Câu 1–4', 'Không cần đối'],
            correctIdx: 1,
            explainMd: 'Hai cặp câu Thực (3–4) và Luận (5–6) phải đối chỉnh.',
          },
        ],
      },
    ],
  },
  {
    id: 'g8-khtn-c1',
    grade: 8,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 1,
    titleKntt: 'Mol ($24{,}79\\text{ L}$) · Nồng độ · Hiệu suất & Hỗn hợp (KHTN 8 · Hóa)',
    titleCtst: 'Tính theo PTHH, Chất dư – Hiệu suất & pH dung dịch (IUPAC)',
    ctstRef: 'Chủ đề 1–2 · CTST KHTN 8',
    lessons: [
      {
        id: 'g8-khtn-hoa-1',
        lessonNumber: 1,
        titleKntt: 'Bài toán Mol, Chất hết – Chất dư & Hiệu suất phản ứng (Thông hiểu → Nâng cao)',
        titleCtst: 'Mol đkc ($24{,}79\\text{ L}$), Nồng độ $C\\%, C_M$ & Hiệu suất $H\\%$',
        estimatedMinutes: 3,
        summaryBullets: [
          'Chuẩn mới: $V_{\\text{đkc}} = 24{,}79 \\cdot n$.',
          'Bài toán **Chất dư**: so sánh tỉ số $\\frac{n_A}{\\text{hệ số }A}$ và $\\frac{n_B}{\\text{hệ số }B}$ — bên nào **nhỏ hơn là chất hết** → tính sản phẩm theo chất hết!',
          'Hiệu suất $H\\% = \\frac{m_{\\text{thực tế}}}{m_{\\text{lí thuyết}}}\\cdot 100\\%$ (tính sản phẩm thực tế → **nhân $H\\%$**; tính chất tham gia cần dùng → **chia $H\\%$**).',
        ],
        formulas: [
          { label: 'Số mol đkc', latex: '$n = \\frac{m}{M} = \\frac{V_{\\text{đkc}}}{24{,}79} = C_M \\cdot V$', note: 'Dùng 24,79 L cho mọi bài GDPT 2018' },
          { label: 'Hiệu suất H%', latex: '$H\\% = \\frac{n_{\\text{TT}}}{n_{\\text{LT}}} \\cdot 100\\%$', note: 'Phải nhân H%, Trái chia H%' },
        ],
        iupacTerms: [
          { formula: 'HCl', iupacName: 'Hydrochloric acid', phonetic: '/ˌhaɪdrəˈklɒrɪk ˈæsɪd/', viName: 'pH < 7 (quỳ đỏ)' },
          { formula: 'NaOH', iupacName: 'Sodium hydroxide', phonetic: '/ˈsəʊdiəm haɪˈdrɒksaɪd/', viName: 'pH > 7 (quỳ xanh)' },
        ],
        problemTypes: [
          {
            id: 'g8-hoa-d1',
            typeName: 'Dạng 1: Tính theo PTHH cơ bản (Mol & Thể tích khí đkc)',
            level: 'THONG_HIEU',
            methodSteps: ['Tính $n$ chất biết → viết PTHH cân bằng → suy $n$ chất cần tìm → đổi ra $m$ hoặc $V = 24{,}79n$.'],
            examplePromptMd: 'Cho $6{,}5\\text{ g}$ $\\ce{Zn}$ ($65$) tác dụng hết với $\\ce{HCl}$ dư. Tính $V_{\\ce{H2}}$ (đkc).',
            exampleSolutionMd: '$n_{\\ce{Zn}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0{,}1\\text{ mol} \\Rightarrow V = 0{,}1\\cdot 24{,}79 = 2{,}479\\text{ L}$.',
            practiceItems: [
              {
                id: 'g8-hoa-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hòa tan hết $4{,}8\\text{ g}$ Magnesium ($\\ce{Mg}=24$) vào $\\ce{HCl}$ dư. Tính số mol khí $\\ce{H2}$ sinh ra.',
                hintMd: '$\\ce{Mg + 2HCl -> MgCl2 + H2}$.',
                expectedAnswer: '0.2',
                solutionMd: '$n_{\\ce{Mg}} = 4{,}8 / 24 = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0{,}2\\text{ mol}$.',
              },
            ],
          },
          {
            id: 'g8-hoa-d2',
            typeName: 'Dạng 2: Bài toán Chất hết – Chất dư & Tính Hiệu suất phản ứng (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: ['Lập tỉ số $\\frac{n}{\\text{hệ số}}$ chọn chất phản ứng hết.', 'Nếu có hiệu suất $H\\%$: sản phẩm thực tế $= \\text{lí thuyết} \\times H\\%$.'],
            examplePromptMd: 'Nung $50\\text{ g}$ đá vôi $\\ce{CaCO3}$ ($M=100$) với hiệu suất $80\\%$. Tính khối lượng vôi sống $\\ce{CaO}$ ($M=56$) thu được.',
            exampleSolutionMd: '$n_{\\ce{CaCO3}} = 0{,}5\\text{ mol} \\Rightarrow n_{\\ce{CaO (LT)}} = 0{,}5\\text{ mol}$.\nVì $H = 80\\% \\Rightarrow n_{\\ce{CaO (TT)}} = 0{,}5 \\cdot 80\\% = 0{,}4\\text{ mol} \\Rightarrow m = 0{,}4 \\cdot 56 = 22{,}4\\text{ g}$.',
            practiceItems: [
              {
                id: 'g8-hoa-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho $0{,}2\\text{ mol}$ $\\ce{Zn}$ tác dụng với $0{,}3\\text{ mol}$ $\\ce{HCl}$ ($\\ce{Zn + 2HCl -> ZnCl2 + H2}$). Tính số mol $\\ce{H2}$ thu được.',
                hintMd: 'So sánh $\\frac{0{,}2}{1} > \\frac{0{,}3}{2} = 0{,}15 \\Rightarrow \\ce{HCl}$ hết! Tính theo $\\ce{HCl}$.',
                expectedAnswer: '0.15',
                solutionMd: '$\\ce{HCl}$ hết ($0{,}3 / 2 = 0{,}15 < 0{,}2$) $\\Rightarrow n_{\\ce{H2}} = 0{,}3 / 2 = 0{,}15\\text{ mol}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hiệu suất',
          title: 'Khẩu quyết: "Phải nhân – Trái chia" không bao giờ ngược H%',
          standardTime: '3 phút',
          proTime: '5 giây',
          standardMd: 'Lẫn lộn lúc nào nhân $80\\%$, lúc nào chia $80\\%$.',
          proMd: 'Tìm chất bên **Phải** mũi tên (sản phẩm) → **nhân $H\\%$**; Tìm chất bên **Trái** mũi tên (nguyên liệu cần) → **chia $H\\%$**!',
          traps: ['Tính theo chất dư thay vì chất hết ở bài cho đủ 2 số mol.'],
        },
        quickChecks: [
          {
            id: 'g8-hoa-q1',
            questionMd: 'Thể tích của $0{,}5\\text{ mol}$ khí $\\ce{O2}$ ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$) là:',
            options: ['$11{,}2\\text{ L}$', '$12{,}395\\text{ L}$', '$24{,}79\\text{ L}$', '$22{,}4\\text{ L}$'],
            correctIdx: 1,
            explainMd: '$0{,}5 \\times 24{,}79 = 12{,}395\\text{ L}$.',
          },
        ],
      },
    ],
  },
]
