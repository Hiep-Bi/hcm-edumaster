import type { ExamDefinition } from '@/types/exam'

export const GRADE_9_EXAMS_PACK: ExamDefinition[] = [
  // =========================================================================
  // 1. ĐỀ CHÍNH THỨC TOÁN TS10 TP.HCM 2025 (ĐỦ 7 BÀI · 120 PHÚT)
  // =========================================================================
  {
    id: 'exam-toan-ts10-2025-official',
    slug: 'toan-ts10-hcm-2025-chinh-thuc',
    title: 'Đề chính thức Toán Tuyển sinh 10 TP.HCM 2025 (Đủ 7 bài)',
    preset: 'HCM_GRADE_10_2027',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    schoolYear: '2024-2025',
    durationMinutes: 120,
    totalScore: 10,
    hcmContextTags: ['Đề thật 2025', 'Sở GD TP.HCM', '7 Bài chuẩn'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Bài 1–2 · Parabol & Viète', questionType: 'ESSAY', questionCount: 2, totalPoints: 2.5, scoringNote: '1,5đ Parabol + 1,0đ Viète' },
      { sectionIndex: 2, title: 'Bài 3–6 · Toán Thực Tế TP.HCM', questionType: 'ESSAY', questionCount: 4, totalPoints: 4.5, scoringNote: 'Thống kê + Khu vườn + Bóng tennis + Công viên' },
      { sectionIndex: 3, title: 'Bài 7 · Hình học phẳng (3 câu)', questionType: 'ESSAY', questionCount: 1, totalPoints: 3.0, scoringNote: 'Tứ giác nội tiếp + Hệ thức + Bài 7c' },
    ],
    questions: [
      {
        id: 'ts10-2025-1', examId: 'exam-toan-ts10-2025-official', sectionIndex: 1, sectionLabel: 'Bài 1 · Parabol (1,5đ)', questionOrder: 1,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'BIET', topicTag: 'Parabol y = ax²',
        promptMd: 'Cho hàm số $y = \\frac{1}{2}x^2$ có đồ thị $(P)$.\n\na) Vẽ đồ thị $(P)$ trên mặt phẳng tọa độ $Oxy$.\n\nb) Tìm tất cả các điểm thuộc $(P)$ (khác gốc tọa độ $O$) có tung độ gấp $3$ lần hoành độ.',
        correctAnswer: { sampleAnswerMd: 'a) Bảng giá trị 5 điểm $(-4;8), (-2;2), (0;0), (2;2), (4;8)$.\nb) Thay $y = 3x \\Rightarrow \\frac{1}{2}x^2 = 3x \\Leftrightarrow x(x-6)=0$. Vì $x\\ne 0$ nên $x=6, y=18$. Điểm cần tìm: $M(6; 18)$.', allowHandwrittenImage: true },
        maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [
          { id: 'r1', label: 'Bảng giá trị & vẽ (P)', maxScore: 0.75, description: 'Đủ 5 điểm đối xứng qua Oy.' },
          { id: 'r2', label: 'Tìm điểm M(6;18) và loại O', maxScore: 0.75, description: 'Giải đúng và loại nghiệm x = 0.' },
        ],
        solutionMd: 'Thay $y = 3x$: $\\frac{1}{2}x^2 - 3x = 0 \\Leftrightarrow x = 6$ (do $x\\ne 0$) $\\Rightarrow M(6; 18)$.',
        quickTipMd: 'Đừng quên loại $O(0;0)$ khi đề yêu cầu "khác gốc tọa độ"!',
      },
      {
        id: 'ts10-2025-2', examId: 'exam-toan-ts10-2025-official', sectionIndex: 1, sectionLabel: 'Bài 2 · Viète (1,0đ)', questionOrder: 2,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'HIEU', topicTag: 'Hệ thức Viète',
        promptMd: 'Cho phương trình $x^2 - 4x - 7 = 0$ có hai nghiệm phân biệt $x_1, x_2$. Không giải phương trình, hãy tính giá trị biểu thức:\n$$A = x_1^2 + 4x_2 - 2x_1x_2$$',
        correctAnswer: { sampleAnswerMd: 'Vì $ac = -7 < 0$ nên PT có 2 nghiệm phân biệt: $x_1+x_2=4, x_1x_2=-7$.\nVì $x_1$ là nghiệm nên $x_1^2 = 4x_1 + 7$.\n$A = (4x_1 + 7) + 4x_2 - 2x_1x_2 = 4(x_1+x_2) + 7 - 2x_1x_2 = 16 + 7 + 14 = 37$.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Điều kiện & Viète', maxScore: 0.5, description: 'ac < 0 và S = 4, P = -7.' },
          { id: 'r2', label: 'Hạ bậc & tính ra 37', maxScore: 0.5, description: 'Thế x₁² = 4x₁ + 7 chuẩn xác.' },
        ],
        solutionMd: 'Hạ bậc $x_1^2 = 4x_1 + 7 \\Rightarrow A = 4(x_1+x_2) + 7 - 2x_1x_2 = 37$.',
      },
      {
        id: 'ts10-2025-3', examId: 'exam-toan-ts10-2025-official', sectionIndex: 2, sectionLabel: 'Bài 3 · Thống kê & Xác suất (1,5đ)', questionOrder: 3,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'HIEU', topicTag: 'Xác suất – Thống kê THCS',
        promptMd: 'Khảo sát $300$ khách hàng tại TP.HCM mua bảo hiểm theo độ tuổi: $[20;30): 45$, $[30;40): 96$, $[40;50): 84$, $[50;60): 51$, $[60;70): 24$.\n\na) Tính tỉ lệ phần trăm nhóm tuổi $[30; 40)$.\n\nb) Chọn ngẫu nhiên $1$ khách hàng, tính xác suất người đó có tuổi từ $30$ đến dưới $50$.',
        correctAnswer: { sampleAnswerMd: 'a) $\\frac{96}{300}\\cdot 100\\% = 32\\%$.\nb) $P = \\frac{96+84}{300} = \\frac{180}{300} = 0{,}6$.', allowHandwrittenImage: true },
        maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [
          { id: 'r1', label: 'Tính đúng 32%', maxScore: 0.75, description: '96/300 = 32%.' },
          { id: 'r2', label: 'Xác suất 0,6', maxScore: 0.75, description: 'Cộng 2 nhóm [30;40) và [40;50).' },
        ],
        solutionMd: 'a) $32\\%$. b) $P = \\frac{180}{300} = 0{,}6$.',
      },
      {
        id: 'ts10-2025-4', examId: 'exam-toan-ts10-2025-official', sectionIndex: 2, sectionLabel: 'Bài 4 · Biểu thức diện tích (1,0đ)', questionOrder: 4,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Lập biểu thức thực tế theo x',
        promptMd: 'Một khu vườn HCN có chiều dài gấp đôi chiều rộng ($2x$ và $x$ mét). Làm lối đi rộng $2\\text{ m}$ xung quanh bên trong khu vườn, phần đất trồng cây còn lại có diện tích $4800\\text{ m}^2$. Tính kích thước ban đầu của khu vườn.',
        correctAnswer: { sampleAnswerMd: '$(2x - 4)(x - 4) = 4800 \\Leftrightarrow x^2 - 6x - 2392 = 0 \\Rightarrow x = 52\\text{ m}$ (nhận). Chiều rộng $52\\text{ m}$, chiều dài $104\\text{ m}$.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Lập đúng PT (2x-4)(x-4)=4800', maxScore: 0.5, description: 'Trừ 4m ở cả hai chiều.' },
          { id: 'r2', label: 'Giải ra 52m × 104m', maxScore: 0.5, description: 'Đối chiếu điều kiện x > 4.' },
        ],
        solutionMd: 'Rộng $52\\text{ m}$, dài $104\\text{ m}$.',
      },
      {
        id: 'ts10-2025-5', examId: 'exam-toan-ts10-2025-official', sectionIndex: 2, sectionLabel: 'Bài 5 · Hình không gian thực tế (1,0đ)', questionOrder: 5,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hình trụ – Cầu – Hộp',
        promptMd: 'Mỗi ống trụ đựng vừa khít 4 quả bóng tennis có diện tích mặt cầu mỗi quả là $132{,}67\\text{ cm}^2$.\n\na) Tính bán kính $R$ của mỗi quả bóng (cm, làm tròn hàng phần trăm).\n\nb) Xếp vừa khít $12$ ống bóng đứng theo lưới $4\\times 3$ vào một thùng carton có nắp. Tính diện tích bìa tối thiểu ($\\text{m}^2$, làm tròn hàng phần trăm).',
        correctAnswer: { sampleAnswerMd: 'a) $4\\pi R^2 = 132{,}67 \\Rightarrow R \\approx 3{,}25\\text{ cm}$.\nb) Đường kính $6{,}5\\text{ cm}$, thùng $26 \\times 19{,}5 \\times 26\\text{ cm} \\Rightarrow S_{tp} = 3380\\text{ cm}^2 \\approx 0{,}34\\text{ m}^2$.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Tìm bán kính R ≈ 3,25 cm', maxScore: 0.5, description: 'Dùng S = 4πR².' },
          { id: 'r2', label: 'Tính S_tp và đổi đúng m² (0,34 m²)', maxScore: 0.5, description: 'Chia 10.000 đổi cm² sang m².' },
        ],
        solutionMd: 'a) $R \\approx 3{,}25\\text{ cm}$. b) $S_{tp} = 3380\\text{ cm}^2 \\approx 0{,}34\\text{ m}^2$.',
      },
      {
        id: 'ts10-2025-6', examId: 'exam-toan-ts10-2025-official', sectionIndex: 2, sectionLabel: 'Bài 6 · Chuyển động công viên hình vuông (1,0đ)', questionOrder: 6,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Giải bài toán bằng PT/Hệ PT',
        promptMd: 'Từ đỉnh $A$ của công viên hình vuông $ABCD$ cạnh $a\\text{ (km)}$, Hòa chạy theo chiều $A\\to B\\to C\\to D$ (vận tốc $x$) và Bình chạy ngược chiều $A\\to D\\to C\\to B$ (vận tốc $y$) cùng lúc. Lần 1 gặp nhau tại $E \\in CD$ có $AE = 1\\text{ km}$; lần 2 gặp tại $F \\in AB$ có $AF = 0{,}4\\text{ km}$. Tính cạnh $a$ của công viên.',
        correctAnswer: { sampleAnswerMd: 'Gặp lần 2 tổng quãng đường gấp đôi lần 1 $\\Rightarrow 4a - 0{,}4 = 2(a + DE) \\Rightarrow DE = a - 0{,}2$.\nPytago trong $\\triangle ADE$: $a^2 + (a - 0{,}2)^2 = 1 \\Leftrightarrow 2a^2 - 0{,}4a - 0{,}96 = 0 \\Rightarrow a = 0{,}8\\text{ km}$.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Lập quan hệ DE = a - 0,2', maxScore: 0.5, description: 'Dùng tỉ số quãng đường 2 lần gặp.' },
          { id: 'r2', label: 'Pytago ra a = 0,8 km', maxScore: 0.5, description: 'Loại nghiệm âm.' },
        ],
        solutionMd: '$DE = a - 0{,}2$ và $a^2 + DE^2 = 1 \\Rightarrow a = 0{,}8\\text{ km}$.',
      },
      {
        id: 'ts10-2025-7', examId: 'exam-toan-ts10-2025-official', sectionIndex: 3, sectionLabel: 'Bài 7 · Hình học phẳng (3,0đ)', questionOrder: 7,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Đường tròn & Tứ giác nội tiếp',
        promptMd: 'Từ điểm $M$ ngoài $(O; R)$ kẻ 2 tiếp tuyến $MA, MB$ và cát tuyến $MCD$ ($C$ giữa $M, D$, tia $MC$ nằm giữa $MA, MO$). Gọi $H = MO \\cap AB$.\n\na) Chứng minh $MAOB$ nội tiếp và $OM \\perp AB$ tại $H$.\n\nb) Chứng minh $MA^2 = MC\\cdot MD = MH\\cdot MO$.\n\nc) Chứng minh tứ giác $CDOH$ nội tiếp và $HA$ là tia phân giác góc $\\widehat{CHD}$.',
        correctAnswer: { sampleAnswerMd: 'a) $\\widehat{MAO}+\\widehat{MBO}=180^\\circ$ nên $MAOB$ nội tiếp; $MA=MB, OA=OB \\Rightarrow OM$ là trung trực $AB$.\nb) $\\triangle MAC \\sim \\triangle MDA \\Rightarrow MA^2 = MC\\cdot MD$; hệ thức lượng $\\triangle OAM$ cho $MA^2 = MH\\cdot MO$.\nc) $MC\\cdot MD = MH\\cdot MO \\Rightarrow \\triangle MHC \\sim \\triangle MDO \\Rightarrow CDOH$ nội tiếp $\\Rightarrow \\widehat{MHC} = \\widehat{ODC} = \\widehat{OCD} = \\widehat{OHD} \\Rightarrow$ đpcm.', allowHandwrittenImage: true },
        maxScore: 3.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 3.0 },
        rubric: [
          { id: 'r1', label: 'Câu a (1,0đ)', maxScore: 1.0, description: 'MAOB nội tiếp và OM ⊥ AB.' },
          { id: 'r2', label: 'Câu b (1,0đ)', maxScore: 1.0, description: 'Hệ thức tích MA² = MC·MD = MH·MO.' },
          { id: 'r3', label: 'Câu c (1,0đ)', maxScore: 1.0, description: 'CDOH nội tiếp và phân giác HA.' },
        ],
        solutionMd: 'Mô hình 2 tiếp tuyến + cát tuyến kinh điển của TP.HCM: $MA^2 = MC\\cdot MD = MH\\cdot MO \\Rightarrow CDOH$ nội tiếp.',
      },
    ],
  },

  // =========================================================================
  // 2. ĐỀ CHÍNH THỨC TOÁN TS10 TP.HCM 2026 (ĐỦ 7 BÀI · 120 PHÚT)
  // =========================================================================
  {
    id: 'exam-toan-ts10-2026-official',
    slug: 'toan-ts10-hcm-2026-chinh-thuc',
    title: 'Đề chính thức Toán Tuyển sinh 10 TP.HCM 2026 (Đủ 7 bài)',
    preset: 'HCM_GRADE_10_2027',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    schoolYear: '2025-2026',
    durationMinutes: 120,
    totalScore: 10,
    hcmContextTags: ['Đề thật 2026', 'Sở GD TP.HCM', '7 Bài chuẩn'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Bài 1–2 · Parabol & Viète', questionType: 'ESSAY', questionCount: 2, totalPoints: 2.5, scoringNote: '1,5đ Parabol + 1,0đ Viète' },
      { sectionIndex: 2, title: 'Bài 3–6 · Toán Thực Tế TP.HCM', questionType: 'ESSAY', questionCount: 4, totalPoints: 4.5, scoringNote: 'Biểu đồ ĐT + Biểu thức x + Hình thực tế + Hệ PT' },
      { sectionIndex: 3, title: 'Bài 7 · Hình học phẳng Trực tâm H', questionType: 'ESSAY', questionCount: 1, totalPoints: 3.0, scoringNote: 'BFEC nội tiếp + AK đường kính + tính S theo R' },
    ],
    questions: [
      {
        id: 'ts10-2026-1', examId: 'exam-toan-ts10-2026-official', sectionIndex: 1, sectionLabel: 'Bài 1 · Parabol (1,5đ)', questionOrder: 1,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'BIET', topicTag: 'Parabol y = ax²',
        promptMd: 'Cho Parabol $(P): y = \\frac{1}{4}x^2$.\n\na) Vẽ đồ thị $(P)$ trên hệ trục tọa độ $Oxy$.\n\nb) Tìm tất cả các điểm thuộc $(P)$ có tung độ bằng $4$.',
        correctAnswer: { sampleAnswerMd: 'a) Bảng 5 điểm $(-4;4), (-2;1), (0;0), (2;1), (4;4)$.\nb) $\\frac{1}{4}x^2 = 4 \\Leftrightarrow x^2 = 16 \\Leftrightarrow x = \\pm 4$. Hai điểm là $(4; 4)$ và $(-4; 4)$.', allowHandwrittenImage: true },
        maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [
          { id: 'r1', label: 'Bảng giá trị & đồ thị', maxScore: 0.75, description: 'Chọn x chẵn (-4,-2,0,2,4) cho y nguyên.' },
          { id: 'r2', label: 'Đủ 2 điểm (±4; 4)', maxScore: 0.75, description: 'Không bỏ sót nghiệm âm.' },
        ],
        solutionMd: 'Thay $y = 4 \\Rightarrow x = \\pm 4$. Kết luận $(4; 4)$ và $(-4; 4)$.',
      },
      {
        id: 'ts10-2026-2', examId: 'exam-toan-ts10-2026-official', sectionIndex: 1, sectionLabel: 'Bài 2 · Viète (1,0đ)', questionOrder: 2,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'HIEU', topicTag: 'Hệ thức Viète',
        promptMd: 'Cho phương trình $2x^2 - 3x - 4 = 0$.\n\na) Chứng minh phương trình có hai nghiệm phân biệt $x_1, x_2$.\n\nb) Không giải phương trình, tính $A = x_1^2 + x_2^2 + \\frac{1}{2}x_1 + \\frac{1}{2}x_2$.',
        correctAnswer: { sampleAnswerMd: 'a) $\\Delta = (-3)^2 - 4(2)(-4) = 41 > 0$.\nb) $S = \\frac{3}{2}, P = -2$. $A = S^2 - 2P + \\frac{1}{2}S = \\frac{9}{4} + 4 + \\frac{3}{4} = 7$.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Chứng minh Δ = 41 > 0 & Viète', maxScore: 0.5, description: 'S = 3/2, P = -2.' },
          { id: 'r2', label: 'Biến đổi & tính ra A = 7', maxScore: 0.5, description: 'Chú ý dấu -2(-2) = +4.' },
        ],
        solutionMd: '$A = \\left(\\frac{3}{2}\\right)^2 - 2(-2) + \\frac{3}{4} = 7$.',
      },
      {
        id: 'ts10-2026-3', examId: 'exam-toan-ts10-2026-official', sectionIndex: 2, sectionLabel: 'Bài 3 · Biểu đồ điện thoại (1,5đ)', questionOrder: 3,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'HIEU', topicTag: 'Xác suất – Thống kê THCS',
        promptMd: 'Khảo sát thời gian dùng điện thoại mỗi ngày của học sinh lớp 9: $1$h: $12$ HS, $2$h: $28$ HS, $3$h: $30$ HS, $4$h: $20$ HS, $5$h: $10$ HS.\n\na) Tính tổng số học sinh được khảo sát.\n\nb) Chọn ngẫu nhiên $1$ HS, tính xác suất em đó dùng $3$h/ngày.\n\nc) Nhà trường khuyến nghị dùng $\\le 3$h/ngày. Tính xác suất em đó thực hiện đúng khuyến nghị.',
        correctAnswer: { sampleAnswerMd: 'a) $12+28+30+20+10 = 100$ HS.\nb) $P(A) = \\frac{30}{100} = 0{,}3$.\nc) $P(B) = \\frac{12+28+30}{100} = 0{,}7$.', allowHandwrittenImage: true },
        maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [
          { id: 'r1', label: 'Tổng 100 HS & P(A) = 0,3', maxScore: 0.75, description: 'Trình bày rõ không gian mẫu.' },
          { id: 'r2', label: 'P(B) = 0,7', maxScore: 0.75, description: 'Tính đủ 3 nhóm 1h, 2h, 3h.' },
        ],
        solutionMd: 'a) $100$ HS. b) $0{,}3$. c) $0{,}7$.',
      },
      {
        id: 'ts10-2026-4', examId: 'exam-toan-ts10-2026-official', sectionIndex: 2, sectionLabel: 'Bài 4 · Thực tế giảm giá & biểu thức (1,0đ)', questionOrder: 4,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Toán thực tế Đại số',
        promptMd: 'Một cửa hàng giảm giá $20\\%$ cho tất cả ba lô học sinh; khách có thẻ thành viên được giảm thêm $10\\%$ trên giá đã giảm. Bạn An có thẻ thành viên mua một chiếc ba lô phải trả $504\\,000$ đồng. Tính giá niêm yết ban đầu của chiếc ba lô.',
        correctAnswer: { sampleAnswerMd: 'Gọi giá niêm yết là $x$ (đồng). $x \\cdot 0{,}8 \\cdot 0{,}9 = 504\\,000 \\Rightarrow x = 700\\,000$ đồng.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Lập đúng hệ số 0,8 × 0,9', maxScore: 0.5, description: 'Không cộng dồn thành giảm 30%.' },
          { id: 'r2', label: 'Tính ra 700.000 đồng', maxScore: 0.5, description: 'Đủ đơn vị.' },
        ],
        solutionMd: '$x = \\frac{504\\,000}{0{,}72} = 700\\,000$ đồng.',
      },
      {
        id: 'ts10-2026-5', examId: 'exam-toan-ts10-2026-official', sectionIndex: 2, sectionLabel: 'Bài 5 · Đo chiều cao bằng 2 góc nâng (1,0đ)', questionOrder: 5,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hệ thức lượng thực tế',
        promptMd: 'Từ điểm $A$ trên mặt đất nhìn thấy đỉnh một tòa tháp dưới góc nâng $30^\\circ$. Tiến thẳng về phía chân tháp một đoạn $AB = 40\\text{ m}$ đến $B$ nhìn thấy đỉnh tháp dưới góc nâng $45^\\circ$ (bỏ qua chiều cao mắt). Tính chiều cao tòa tháp (m, làm tròn hàng phần mười).',
        correctAnswer: { sampleAnswerMd: '$h = \\frac{40}{\\cot 30^\\circ - \\cot 45^\\circ} = \\frac{40}{\\sqrt{3} - 1} \\approx 54{,}6\\text{ m}$.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Thiết lập AH - BH = 40', maxScore: 0.5, description: 'Dùng cot 30° và cot 45°.' },
          { id: 'r2', label: 'Tính ra ≈ 54,6 m', maxScore: 0.5, description: 'Làm tròn chuẩn hàng phần mười.' },
        ],
        solutionMd: '$h = \\frac{40}{\\sqrt{3} - 1} \\approx 54{,}6\\text{ m}$.',
      },
      {
        id: 'ts10-2026-6', examId: 'exam-toan-ts10-2026-official', sectionIndex: 2, sectionLabel: 'Bài 6 · Hệ phương trình năng suất (1,0đ)', questionOrder: 6,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hệ phương trình thực tế',
        promptMd: 'Hai đội công nhân cùng sửa một tuyến đường tại TP.HCM thì xong trong $6$ ngày. Nếu làm riêng, đội 2 hoàn thành chậm hơn đội 1 là $5$ ngày. Hỏi mỗi đội làm riêng xong công việc trong bao nhiêu ngày?',
        correctAnswer: { sampleAnswerMd: 'Gọi đội 1 làm riêng $x$ ngày ($x > 6$), đội 2 là $x + 5$. $\\frac{1}{x} + \\frac{1}{x+5} = \\frac{1}{6} \\Leftrightarrow x^2 - 7x - 30 = 0 \\Rightarrow x = 10$ (nhận). Đội 1: 10 ngày, Đội 2: 15 ngày.', allowHandwrittenImage: true },
        maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Lập PT & điều kiện x > 6', maxScore: 0.5, description: 'Biểu diễn năng suất 1 ngày.' },
          { id: 'r2', label: 'Giải ra 10 ngày & 15 ngày', maxScore: 0.5, description: 'Đối chiếu điều kiện.' },
        ],
        solutionMd: 'Đội 1: $10$ ngày; Đội 2: $15$ ngày.',
      },
      {
        id: 'ts10-2026-7', examId: 'exam-toan-ts10-2026-official', sectionIndex: 3, sectionLabel: 'Bài 7 · Hình học Trực tâm H (3,0đ)', questionOrder: 7,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Mô hình Trực tâm H',
        promptMd: 'Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O; R)$ có ba đường cao $AD, BE, CF$ cắt nhau tại trực tâm $H$.\n\na) Chứng minh tứ giác $BFEC$ nội tiếp.\n\nb) Vẽ đường kính $AK$ của $(O)$. Chứng minh $\\triangle ABD \\sim \\triangle AKC$ và $AF\\cdot AK = AH\\cdot AC$.\n\nc) Gọi $I = EF \\cap AH$ và $J = AK \\cap BC$. Chứng minh $HK \\parallel IJ$; biết $\\widehat{BAC} = 60^\\circ, \\widehat{ACB} = 45^\\circ$, tính diện tích $\\triangle IHJ$ theo $R$.',
        correctAnswer: { sampleAnswerMd: 'a) $\\widehat{BEC}=\\widehat{BFC}=90^\\circ \\Rightarrow BFEC$ nội tiếp đường kính $BC$.\nb) $\\triangle ABD \\sim \\triangle AKC \\Rightarrow \\widehat{BAD}=\\widehat{KAC} \\Rightarrow \\triangle AFH \\sim \\triangle ACK \\Rightarrow AF\\cdot AK = AH\\cdot AC$.\nc) $\\triangle AFI \\sim \\triangle ACJ \\Rightarrow \\frac{AF}{AC}=\\frac{AI}{AJ}=\\frac{AH}{AK} \\Rightarrow HK\\parallel IJ$. Tính lượng giác cho $S_{\\triangle IHJ} = \\frac{R^2}{12}$.', allowHandwrittenImage: true },
        maxScore: 3.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 3.0 },
        rubric: [
          { id: 'r1', label: 'Câu a (1,0đ)', maxScore: 1.0, description: 'BFEC nội tiếp.' },
          { id: 'r2', label: 'Câu b (1,0đ)', maxScore: 1.0, description: 'Đồng dạng và AF·AK = AH·AC.' },
          { id: 'r3', label: 'Câu c (1,0đ)', maxScore: 1.0, description: 'HK // IJ và S_IHJ = R²/12.' },
        ],
        solutionMd: 'Đề chính thức Bài 7 TS10 TP.HCM 2026: $HK \\parallel IJ$ nhờ định lý Thalès đảo và $S_{\\triangle IHJ} = \\frac{R^2}{12}$.',
      },
    ],
  },
]
