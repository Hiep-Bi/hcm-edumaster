import type { ExamDefinition, ExamQuestion, McqOptionKey, TrueFalseKey } from '@/types/exam'
import { THPT_PROGRESSIVE_TF_POINTS } from '@/lib/exam-presets'
import type { Grade, SubjectCode } from '@/types/domain'

const TF_RULE = {
  mode: 'PROGRESSIVE_TF' as const,
  pointsByCorrectCount: THPT_PROGRESSIVE_TF_POINTS,
}

type McqSpec = [
  topic: string,
  prompt: string,
  opts: [string, string, string, string],
  ans: McqOptionKey,
  sol: string,
  tip: string,
]

type TfSpec = [
  topic: string,
  prompt: string,
  stmts: [
    [string, boolean],
    [string, boolean],
    [string, boolean],
    [string, boolean],
  ],
  sol: string,
  tip: string,
  table?: { headers: string[]; rows: string[][] },
]

type SaSpec = [
  topic: string,
  prompt: string,
  ans: string,
  numVal: number | undefined,
  sol: string,
  tip: string,
]

function buildStandard3PartExam(cfg: {
  id: string
  slug: string
  title: string
  preset: ExamDefinition['preset']
  grade: Grade
  subjectCode: SubjectCode
  durationMinutes: number
  tags: string[]
  mcqPoints: number
  saPoints: number
  mcqs: McqSpec[]
  tfs: TfSpec[]
  sas: SaSpec[]
}): ExamDefinition {
  const questions: ExamQuestion[] = []
  let order = 1

  for (const [topic, prompt, opts, ans, sol, tip] of cfg.mcqs) {
    questions.push({
      id: `${cfg.id}-q${order}`,
      examId: cfg.id,
      sectionIndex: 1,
      sectionLabel: `Phần I · Trắc nghiệm 4 lựa chọn (${cfg.mcqPoints}đ)`,
      questionOrder: order,
      questionType: 'MCQ',
      cognitiveLevel: order <= Math.ceil(cfg.mcqs.length / 2) ? 'BIET' : 'HIEU',
      topicTag: topic,
      promptMd: prompt,
      options: (['A', 'B', 'C', 'D'] as McqOptionKey[]).map((key, idx) => ({
        key,
        textMd: opts[idx],
      })),
      correctAnswer: { key: ans },
      maxScore: cfg.mcqPoints,
      scoringRule: { mode: 'ALL_OR_NOTHING', points: cfg.mcqPoints },
      solutionMd: sol,
      quickTipMd: tip,
    })
    order++
  }

  for (const [topic, prompt, stmts, sol, tip, table] of cfg.tfs) {
    const keys: TrueFalseKey[] = ['a', 'b', 'c', 'd']
    questions.push({
      id: `${cfg.id}-q${order}`,
      examId: cfg.id,
      sectionIndex: 2,
      sectionLabel: 'Phần II · Đúng / Sai lũy tiến 4 ý (1,0đ)',
      questionOrder: order,
      questionType: 'TRUE_FALSE',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: topic,
      promptMd: prompt,
      mediaConfig: table ? { type: 'table', tableData: table } : undefined,
      options: keys.map((key, idx) => ({ key, textMd: stmts[idx][0] })),
      correctAnswer: {
        a: stmts[0][1],
        b: stmts[1][1],
        c: stmts[2][1],
        d: stmts[3][1],
      },
      maxScore: 1.0,
      scoringRule: TF_RULE,
      solutionMd: sol,
      quickTipMd: tip,
    })
    order++
  }

  for (const [topic, prompt, ans, numVal, sol, tip] of cfg.sas) {
    const accepted = ans.includes('.') ? [ans, ans.replace('.', ',')] : [ans]
    questions.push({
      id: `${cfg.id}-q${order}`,
      examId: cfg.id,
      sectionIndex: 3,
      sectionLabel: `Phần III · Trả lời ngắn thực tế (${cfg.saPoints}đ)`,
      questionOrder: order,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: topic,
      promptMd: prompt,
      correctAnswer: { accepted, numericValue: numVal, tolerance: 0.02 },
      maxScore: cfg.saPoints,
      scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: cfg.saPoints, tolerance: 0.02 },
      solutionMd: sol,
      quickTipMd: tip,
    })
    order++
  }

  const p1Total = Number((cfg.mcqs.length * cfg.mcqPoints).toFixed(2))
  const p2Total = cfg.tfs.length
  const p3Total = Number((cfg.sas.length * cfg.saPoints).toFixed(2))

  const sections: ExamDefinition['sections'] = [
    {
      sectionIndex: 1,
      title: `Phần I · Trắc nghiệm 4 chọn 1 (${cfg.mcqs.length} câu · ${p1Total}đ)`,
      questionType: 'MCQ',
      questionCount: cfg.mcqs.length,
      pointsPerQuestion: cfg.mcqPoints,
      totalPoints: p1Total,
      scoringNote: `${cfg.mcqPoints}đ / câu`,
    },
    {
      sectionIndex: 2,
      title: `Phần II · Đúng / Sai lũy tiến (${cfg.tfs.length} câu · ${p2Total}đ)`,
      questionType: 'TRUE_FALSE',
      questionCount: cfg.tfs.length,
      pointsPerQuestion: 1.0,
      totalPoints: p2Total,
      scoringNote: '1 ý=0,1đ · 2 ý=0,25đ · 3 ý=0,5đ · 4 ý=1,0đ',
    },
  ]
  if (cfg.sas.length > 0) {
    sections.push({
      sectionIndex: 3,
      title: `Phần III · Trả lời ngắn (${cfg.sas.length} câu · ${p3Total}đ)`,
      questionType: 'SHORT_ANSWER',
      questionCount: cfg.sas.length,
      pointsPerQuestion: cfg.saPoints,
      totalPoints: p3Total,
      scoringNote: `${cfg.saPoints}đ / câu · Tự chấm dung sai làm tròn`,
    })
  }

  return {
    id: cfg.id,
    slug: cfg.slug,
    title: cfg.title,
    preset: cfg.preset,
    grade: cfg.grade,
    subjectCode: cfg.subjectCode,
    schoolYear: '2026-2027',
    durationMinutes: cfg.durationMinutes,
    totalScore: 10,
    hcmContextTags: cfg.tags,
    isOfficialSample: true,
    sections,
    questions,
  }
}

// =========================================================================
// 1. TOÁN 12 · CUỐI HK1 SỞ GD-ĐT TP.HCM MỞ RỘNG (ĐỀ 01 — PHÂN HÓA CAO HCM · BD · BR-VT)
//    22 câu / 90 phút = 12 MCQ (3đ) + 4 Đúng/Sai lũy tiến (4đ) + 6 Trả lời ngắn thực tế (3đ)
// =========================================================================
const TOAN_12_CK1_HCM_MERGED_01 = buildStandard3PartExam({
  id: 'exam-toan12-ck1-hcm-merged-01',
  slug: 'toan12-ck1-so-hcm-mo-rong-de-01',
  title: 'Đề Cuối HK1 Toán 12 · Sở GD-ĐT TP.HCM Mở Rộng (Đề 01 · Chuẩn KV HCM–Bình Dương–BR-VT)',
  preset: 'PERIODIC_7991',
  grade: 12,
  subjectCode: 'TOAN_THPT',
  durationMinutes: 90,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Phân hóa cao 22 câu', 'Đề Thầy Hịp'],
  mcqPoints: 0.25,
  saPoints: 0.5,
  mcqs: [
    ['Đơn điệu hàm bậc 3', 'Hàm số $y = x^3 - 3x^2 - 9x + 5$ nghịch biến trên khoảng nào sau đây?', ['$(-1; 3)$', '$(-\\infty; -1)$', '$(3; +\\infty)$', '$(-3; 1)$'], 'A', 'Ta có $y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$. Vì $a = 3 > 0$, $y\' < 0$ trong khoảng hai nghiệm $(-1; 3)$.', 'Tam thức bậc 2 có $a > 0$: trong trái (âm = nghịch biến), ngoài cùng!'],
    ['Tiệm cận xiên', 'Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 - 3x + 5}{x - 2}$ là đường thẳng nào?', ['$y = 2x + 1$', '$y = 2x - 3$', '$y = 2x + 5$', '$y = x + 1$'], 'A', 'Chia đa thức: $2x^2 - 3x + 5 = (2x + 1)(x - 2) + 7 \\implies y = 2x + 1 + \\dfrac{7}{x - 2}$. Do đó TCX là $y = 2x + 1$.', 'Dùng lược đồ Horner chia cho nghiệm mẫu $x = 2$: hệ số thương ra ngay $(2; 1) \\to y = 2x + 1$!'],
    ['Cực trị từ đạo hàm', 'Cho hàm số $y = f(x)$ có đạo hàm $f\'(x) = x(x - 1)^2(x + 2)^3$. Số điểm cực trị của hàm số là:', ['$2$', '$3$', '$1$', '$4$'], 'A', 'Nghiệm bội lẻ đổi dấu gồm $x = 0$ (bội 1) và $x = -2$ (bội 3). Nghiệm $x = 1$ bội chẵn (2) không đổi dấu. Vậy có $2$ cực trị.', 'Chỉ đếm các nghiệm **bội lẻ** của $f\'(x) = 0$!'],
    ['GTLN – GTNN trên đoạn', 'Giá trị lớn nhất của hàm số $y = x + \\dfrac{9}{x}$ trên đoạn $[1; 4]$ bằng:', ['$10$', '$6$', '$\\dfrac{25}{4}$', '$9$'], 'A', '$y\' = 1 - \\dfrac{9}{x^2} = 0 \\Leftrightarrow x = 3 \\in [1;4]$. Tính $y(1) = 10,\\; y(3) = 6,\\; y(4) = 6{,}25 \\implies \\max = 10$.', 'Không được áp dụng Cauchy vội để chọn $6$ (vì $6$ là GTNN, đề hỏi **GTLN**!).'],
    ['Tâm đối xứng đồ thị', 'Tâm đối xứng của đồ thị hàm số $y = \\dfrac{3x - 1}{x + 2}$ là điểm có tọa độ:', ['$(-2; 3)$', '$(2; 3)$', '$(-2; -1)$', '$(3; -2)$'], 'A', 'TCĐ: $x = -2$, TCN: $y = 3 \\implies$ Tâm đối xứng là giao hai tiệm cận $I(-2; 3)$.', 'Tâm đối xứng hàm nhất biến luôn là $I(\\text{TCĐ};\\; \\text{TCN})$!'],
    ['Vectơ trong không gian', 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Biểu thức vectơ $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$ bằng:', ['$\\overrightarrow{AC\'}$', '$\\overrightarrow{AC}$', '$\\overrightarrow{BD\'}$', '$\\overrightarrow{CA\'}$'], 'A', 'Theo quy tắc hình hộp xuất phát từ cùng đỉnh $A$: tổng 3 cạnh bên bằng đường chéo $\\overrightarrow{AC\'}$.', 'Quy tắc hình hộp: 3 cạnh chung gốc $A$ cộng lại ra đường chéo từ $A$ sang đỉnh đối diện $C\'$!'],
    ['Tọa độ trung điểm Oxyz', 'Trong không gian $Oxyz$, cho $A(2; -4; 6)$ và $B(4; 2; -2)$. Tọa độ trung điểm $M$ của đoạn $AB$ là:', ['$(3; -1; 2)$', '$(2; 6; -8)$', '$(6; -2; 4)$', '$(1; 3; -4)$'], 'A', '$M = \\left(\\dfrac{2+4}{2}; \\dfrac{-4+2}{2}; \\dfrac{6-2}{2}\\right) = (3; -1; 2)$.', 'Trung điểm thì CỘNG lại chia 2; vectơ $\\overrightarrow{AB}$ mới lấy $B - A$!'],
    ['Tích vô hướng Oxyz', 'Trong $Oxyz$, cho $\\vec{u} = (2; -1; 2)$ và $\\vec{v} = (1; 4; 1)$. Giá trị $\\vec{u}\\cdot\\vec{v}$ bằng:', ['$0$', '$4$', '$-2$', '$8$'], 'A', '$\\vec{u}\\cdot\\vec{v} = 2\\cdot 1 + (-1)\\cdot 4 + 2\\cdot 1 = 2 - 4 + 2 = 0$ (hai vectơ vuông góc).', 'Nhân từng hoành – tung – cao rồi cộng đại số!'],
    ['Hình chiếu trên mặt phẳng', 'Hình chiếu vuông góc của điểm $P(5; -3; 7)$ lên mặt phẳng tọa độ $(Oxz)$ có tọa độ là:', ['$(5; 0; 7)$', '$(0; -3; 0)$', '$(5; -3; 0)$', '$(0; -3; 7)$'], 'A', 'Chiếu lên $(Oxz)$ thì giữ nguyên $x, z$ và cho $y = 0 \\implies (5; 0; 7)$.', 'Thiếu trục nào thì tọa độ trục đó bằng $0$!'],
    ['Khoảng biến thiên mẫu ghép nhóm', 'Khảo sát thời gian di chuyển (phút) của công nhân từ Bình Dương vào TP.HCM gồm các nhóm $[20;30), [30;40), [40;50), [50;60)$ (tần số đều khác 0). Khoảng biến thiên $R$ bằng:', ['$40$', '$30$', '$10$', '$60$'], 'A', 'Khoảng biến thiên $R = u_{\\text{cuối}} - u_{\\text{đầu}} = 60 - 20 = 40$ phút.', 'Khoảng biến thiên lấy đầu mút PHẢI cuối cùng trừ đầu mút TRÁI đầu tiên!'],
    ['Số trung bình mẫu ghép nhóm', 'Mẫu số liệu ghép nhóm gồm 2 nhóm $[0;10)$ (tần số $4$) và $[10;20)$ (tần số $6$). Số trung bình $\\bar{x}$ bằng:', ['$11$', '$10$', '$12$', '$9$'], 'A', 'Giá trị đại diện là $5$ và $15 \\implies \\bar{x} = \\dfrac{4\\cdot 5 + 6\\cdot 15}{4 + 6} = \\dfrac{110}{10} = 11$.', 'Luôn lấy điểm giữa (giá trị đại diện) của mỗi nhóm nhân tần số!'],
    ['Ý nghĩa độ lệch chuẩn', 'Hai dây chuyền sản xuất linh kiện tại KCN VSIP có cùng chiều dài trung bình $50\\text{ mm}$. Dây chuyền A có độ lệch chuẩn $s_A = 0{,}4\\text{ mm}$, dây chuyền B có $s_B = 1{,}1\\text{ mm}$. Kết luận đúng là:', ['Dây chuyền A sản xuất đồng đều, ổn định hơn dây chuyền B', 'Dây chuyền B đồng đều hơn dây chuyền A', 'Hai dây chuyền ổn định như nhau', 'Dây chuyền B có giá trị trung bình lớn hơn'], 'A', 'Độ lệch chuẩn $s$ càng NHỎ thì số liệu càng ít phân tán $\\to$ sản phẩm càng đồng đều, ổn định.', 'Nhớ thần chú Thống kê 12: **$s$ nhỏ = đều, ổn định**; **$s$ lớn = phân tán, rủi ro**!'],
  ],
  tfs: [
    [
      'Khảo sát hàm phân thức bậc 2/bậc 1',
      'Cho hàm số $y = f(x) = \\dfrac{x^2 - 2x + 5}{x - 1}$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:',
      [
        ['Hàm số có tập xác định là $D = \\mathbb{R} \\setminus \\{1\\}$.', true],
        ['Đồ thị $(C)$ có đường tiệm cận xiên là $y = x - 1$.', true],
        ['Hàm số đạt cực đại tại $x = 3$ và đạt cực tiểu tại $x = -1$.', false],
        ['Khoảng cách từ gốc tọa độ $O(0;0)$ đến tiệm cận xiên bằng $\\dfrac{\\sqrt{2}}{2}$.', true],
      ],
      'a) Đúng (mẫu $x - 1 \\neq 0$).\nb) Đúng: $f(x) = x - 1 + \\dfrac{4}{x - 1} \\implies$ TCX $y = x - 1$.\nc) Sai: $f\'(x) = 1 - \\dfrac{4}{(x-1)^2} = 0 \\Leftrightarrow x = -1$ (CĐ) hoặc $x = 3$ (CT) — đề đảo ngược CĐ và CT!\nd) Đúng: TCX $x - y - 1 = 0 \\implies d(O; d) = \\dfrac{|-1|}{\\sqrt{1^2+(-1)^2}} = \\dfrac{\\sqrt{2}}{2}$.',
      'Bẫy Sở TP.HCM ở ý c: giải đúng nghiệm $x = -1, x = 3$ nhưng cố tình đổi chỗ chữ **Cực đại ↔ Cực tiểu**!',
    ],
    [
      'Mô hình doanh thu – lợi nhuận thực tế',
      'Một xí nghiệp tại Khu công nghệ cao TP.HCM sản xuất mỗi ngày $x$ bộ cảm biến ($1 \\le x \\le 80$). Tổng chi phí $C(x) = x^3 - 30x^2 + 600x + 1200$ (nghìn đồng) và giá bán mỗi bộ là $p(x) = 1500 - 15x$ (nghìn đồng).',
      [
        ['Doanh thu mỗi ngày là $R(x) = 1500x - 15x^2$ (nghìn đồng).', true],
        ['Hàm lợi nhuận $L(x) = R(x) - C(x) = -x^3 + 15x^2 + 900x - 1200$.', true],
        ['Đạo hàm lợi nhuận $L\'(x) = -3x^2 + 30x + 900$ triệt tiêu tại $x = 23$ (làm tròn nguyên).', true],
        ['Nếu xí nghiệp sản xuất tối đa $80$ bộ/ngày thì lợi nhuận đạt cực đại.', false],
      ],
      'a) Đúng: $R(x) = x\\cdot p(x) = 1500x - 15x^2$.\nb) Đúng: $L(x) = (1500x - 15x^2) - (x^3 - 30x^2 + 600x + 1200) = -x^3 + 15x^2 + 900x - 1200$.\nc) Đúng: $L\'(x) = 0 \\Leftrightarrow x^2 - 10x - 300 = 0 \\Leftrightarrow x = 5 + 5\\sqrt{13} \\approx 23{,}03$.\nd) Sai: với $x > 23{,}03$ thì $L\'(x) < 0$, sản xuất $80$ bộ bị lỗ nặng!',
      'Luôn lập $L(x) = \\text{Doanh thu } x\\cdot p(x) - \\text{Chi phí } C(x)$ trước rồi mới lấy đạo hàm!',
    ],
    [
      'Ứng dụng Oxyz – Radar hàng hải Cái Mép – Thị Vải',
      'Trong không gian $Oxyz$ (đơn vị: km), trạm radar cảng Cái Mép – Thị Vải đặt tại $O(0;0;0)$. Một thiết bị bay kiểm tra luồng tàu di chuyển thẳng đều từ $A(1; 2; 0{,}5)$ đến $B(7; 10; 0{,}5)$ trong thời gian $20$ phút.',
      [
        ['Độ dài quãng đường $AB$ bằng $10\\text{ km}$.', true],
        ['Tốc độ bay trung bình của thiết bị bằng $30\\text{ km/h}$.', true],
        ['Sau $10$ phút kể từ lúc xuất phát tại $A$, thiết bị đi qua điểm $M(4; 6; 0{,}5)$.', true],
        ['Khoảng cách từ trạm radar $O$ tới thiết bị luôn không đổi bằng $10\\text{ km}$ trên suốt đoạn $AB$.', false],
      ],
      'a) Đúng: $\\overrightarrow{AB} = (6; 8; 0) \\implies AB = \\sqrt{6^2 + 8^2 + 0^2} = 10\\text{ km}$.\nb) Đúng: $20\\text{ phút} = 1/3\\text{ giờ} \\implies v = 10 : (1/3) = 30\\text{ km/h}$.\nc) Đúng: $10$ phút là nửa thời gian $\\implies M$ là trung điểm $AB = (4; 6; 0{,}5)$.\nd) Sai: $OA = \\sqrt{5{,}25} \\neq 10$ và $OB = \\sqrt{149{,}25} \\neq 10$.',
      'Đổi $20\\text{ phút} = 1/3\\text{ giờ}$ trước khi tính tốc độ km/h!',
    ],
    [
      'Mẫu số liệu ghép nhóm – Điểm kiểm tra HK1',
      'Bảng dưới đây thống kê điểm kiểm tra Toán HK1 của $40$ học sinh một lớp 12:',
      [
        ['Cỡ mẫu của bảng thống kê là $n = 40$.', true],
        ['Nhóm chứa trung vị $M_e$ là nhóm $[7; 8)$.', true],
        ['Tứ phân vị thứ nhất $Q_1$ thuộc nhóm $[5; 6)$.', false],
        ['Khoảng tứ phân vị $\\Delta_Q$ phản ánh độ phân tán của $50\\%$ số liệu ở giữa nên ít bị ảnh hưởng bởi giá trị ngoại lệ.', true],
      ],
      'Tần số tích lũy: $4,\\; 12,\\; 26,\\; 36,\\; 40$.\na) Đúng ($4+8+14+10+4=40$).\nb) Đúng: $n/2 = 20$ nằm giữa $12$ và $26 \\implies$ nhóm $[7;8)$.\nc) Sai: $n/4 = 10$ nằm giữa $4$ và $12 \\implies Q_1$ thuộc nhóm $[6;7)$, không phải $[5;6)$!\nd) Đúng theo định nghĩa SGK Toán 12.',
      'Lập cột **tần số tích lũy** ($4 \\to 12 \\to 26 \\to 36 \\to 40$) để xác định ngay nhóm chứa $Q_1, M_e, Q_3$ trong 5 giây!',
      {
        headers: ['Nhóm điểm', '[5; 6)', '[6; 7)', '[7; 8)', '[8; 9)', '[9; 10)'],
        rows: [['Số học sinh', '4', '8', '14', '10', '4']],
      },
    ],
  ],
  sas: [
    ['Tối ưu thể tích hộp', 'Từ một tấm bìa hình vuông cạnh $12\\text{ cm}$, người ta cắt bỏ 4 hình vuông nhỏ cạnh $x\\text{ (cm)}$ ở 4 góc rồi gấp lại thành hộp chữ nhật không nắp. Tìm $x$ (cm) để thể tích hộp lớn nhất.', '2', 2, 'Thể tích $V(x) = x(12 - 2x)^2$ với $0 < x < 6$. $V\'(x) = (12 - 2x)(12 - 6x) = 0 \\Leftrightarrow x = 2$ (nhận) hoặc $x = 6$ (loại). Vậy $x = 2\\text{ cm}$.', 'Mẹo siêu tốc hình vuông cạnh $a$ cắt 4 góc: thể tích max luôn đạt tại **$x = a / 6$** ($12/6 = 2$)!'],
    ['Tối ưu chi phí kéo cáp ngầm', 'Trạm phát điện đặt tại $A$ trên bờ biển thẳng, một trạm hải đăng đặt trên đảo $C$ cách bờ biển $BH = 4\\text{ km}$ (với $B$ là hình chiếu của $C$ trên bờ, $AB = 9\\text{ km}$). Chi phí kéo cáp trên bờ là $30$ triệu/km và kéo ngầm dưới biển là $50$ triệu/km. Điểm tiếp bờ $M$ nằm trên đoạn $AB$ cách $B$ bao nhiêu **km** để tổng chi phí kéo cáp nhỏ nhất?', '3', 3, 'Đặt $BM = x \\in [0;9] \\implies AM = 9 - x,\\; MC = \\sqrt{x^2 + 16}$. Chi phí $f(x) = 30(9 - x) + 50\\sqrt{x^2 + 16}$. $f\'(x) = -30 + \\dfrac{50x}{\\sqrt{x^2+16}} = 0 \\Leftrightarrow 5x = 3\\sqrt{x^2+16} \\Leftrightarrow 16x^2 = 144 \\Leftrightarrow x = 3\\text{ km}$.', 'Dạng tủ Sở TP.HCM! Luôn đặt ẩn $x = BM$ (đoạn gần vuông góc $BH$) thì đạo hàm gọn gàng và ra ngay tỉ lệ bộ ba Pytago $(3, 4, 5)$!'],
    ['Hợp lực 3 dây cáp Oxyz', 'Một đèn chùm nặng $30\\text{ N}$ treo bằng 3 sợi dây dài bằng nhau hợp với phương thẳng đứng góc $60^\\circ$ và phân bố đều xung quanh trục thẳng đứng. Độ lớn lực căng trên mỗi sợi dây bằng bao nhiêu **Newton (N)**?', '20', 20, 'Chiếu lên phương thẳng đứng $Oz$: $3T\\cos 60^\\circ = P \\Leftrightarrow 3T\\cdot 0{,}5 = 30 \\Leftrightarrow T = \\mathbf{20\\text{ N}}$.', '3 sợi dây đối xứng chịu cùng lực căng $T \\implies 3T\\cos\\alpha = P$!'],
    ['Góc giữa hai vectơ Oxyz', 'Trong không gian $Oxyz$, cho $A(1;0;0), B(0;1;0), C(0;0;1)$. Góc $\\widehat{BAC}$ có số đo bằng bao nhiêu **độ**?', '60', 60, '$AB = AC = BC = \\sqrt{2} \\implies \\triangle ABC$ đều $\\implies \\widehat{BAC} = \\mathbf{60^\\circ}$.', 'Kiểm tra độ dài 3 cạnh trước khi bấm $\\cos$ — tam giác đều chốt ngay $60^\\circ$!'],
    ['Khoảng tứ phân vị ΔQ', 'Với bảng điểm ở Câu 16 ($n = 40$: $[5;6):4,\\; [6;7):8,\\; [7;8):14,\\; [8;9):10,\\; [9;10):4$), tính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ (làm tròn 2 chữ số thập phân).', '1.65', 1.65, '$Q_1 = 6 + \\dfrac{10 - 4}{8}\\cdot 1 = 6{,}75$. $Q_3 = 8 + \\dfrac{30 - 26}{10}\\cdot 1 = 8{,}4$. Suy ra $\\Delta_Q = 8{,}4 - 6{,}75 = \\mathbf{1{,}65}$.', 'Công thức $Q_k = u_m + \\dfrac{\\frac{kn}{4} - C}{n_m}\\cdot (u_{m+1} - u_m)$!'],
    ['Đồ thị tiệm cận & giao điểm', 'Cho hàm số $y = \\dfrac{ax + b}{x + c}$ có tiệm cận đứng $x = 2$, tiệm cận ngang $y = 3$ và đi qua điểm $A(3; 5)$. Tính giá trị $a + b + c$.', '-3', -3, 'TCĐ $x = 2 \\implies c = -2$; TCN $y = 3 \\implies a = 3$. Thay $A(3;5)$: $\\dfrac{3\\cdot 3 + b}{3 - 2} = 5 \\implies b = -4$. Vậy $a + b + c = 3 + (-4) + (-2) = \\mathbf{-3}$.', 'Đọc ngay $a = \\text{TCN}$, $c = -\\text{TCĐ}$ rồi thay điểm $A$ tìm $b$!'],
  ],
})

// =========================================================================
// 2. TOÁN 12 · CUỐI HK1 LIÊN TRƯỜNG CHUYÊN LÊ HỒNG PHONG – HÙNG VƯƠNG (BD) – LÊ QUÝ ĐÔN (BR-VT)
// =========================================================================
const TOAN_12_CK1_HCM_MERGED_02 = buildStandard3PartExam({
  id: 'exam-toan12-ck1-hcm-merged-02',
  slug: 'toan12-ck1-lien-truong-hcm-bd-brvt-de-02',
  title: 'Đề Cuối HK1 Toán 12 · Liên Trường TP.HCM – Bình Dương – BR-VT (Đề 02 · Nâng Cao 9–10đ)',
  preset: 'PERIODIC_7991',
  grade: 12,
  subjectCode: 'TOAN_THPT',
  durationMinutes: 90,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Liên trường Chuyên', 'Đề Thầy Hịp'],
  mcqPoints: 0.25,
  saPoints: 0.5,
  mcqs: [
    ['Hàm bậc 3 đơn điệu trên R', 'Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y = \\dfrac{1}{3}x^3 - mx^2 + 4x + 1$ đồng biến trên $\\mathbb{R}$?', ['$5$', '$3$', '$4$', '$2$'], 'A', '$y\' = x^2 - 2mx + 4 \\ge 0\\;\\forall x \\Leftrightarrow \\Delta\' = m^2 - 4 \\le 0 \\Leftrightarrow -2 \\le m \\le 2$. Có $5$ giá trị nguyên $\\{-2,-1,0,1,2\\}$.', 'Nhớ lấy cả dấu bằng $\\Delta\' \\le 0$ cho hàm bậc 3!'],
    ['Tiệm cận hàm có căn', 'Tổng số đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x + 1}{\\sqrt{x^2 + 4}}$ là:', ['$2$', '$1$', '$0$', '$3$'], 'A', 'Khi $x \\to +\\infty \\implies y \\to 2$; khi $x \\to -\\infty$ thì $\\sqrt{x^2} = -x \\implies y \\to -2$. Có $2$ TCN là $y = 2$ và $y = -2$.', 'Thấy $\\sqrt{x^2 + \\dots}$ ở mẫu: nhớ tách 2 đầu $+\\infty$ và $-\\infty$ vì $\\sqrt{x^2} = |x|$!'],
    ['Cực trị hàm hợp cơ bản', 'Cho hàm số $y = f(x)$ có 3 điểm cực trị là $-2; 1; 4$. Số điểm cực trị của hàm số $g(x) = f(2x - 1)$ là:', ['$3$', '$2$', '$6$', '$5$'], 'A', 'Phép biến đổi bậc nhất $t = 2x - 1$ là song ánh nên giữ nguyên số điểm cực trị bằng $3$.', 'Hàm $f(ax + b)$ ($a \\neq 0$) luôn có **cùng số cực trị** với $f(x)$!'],
    ['Điểm cực tiểu phân thức', 'Điểm cực tiểu của hàm số $y = x + \\dfrac{16}{x}$ trên khoảng $(0; +\\infty)$ là:', ['$x = 4$', '$x = 8$', '$x = 2$', '$x = -4$'], 'A', '$y\' = 1 - \\dfrac{16}{x^2} = 0 \\Leftrightarrow x = 4$ (trên $(0;+\\infty)$).', 'Cẩn thận bẫy: đề hỏi **điểm cực tiểu** ($x = 4$), không phải **giá trị cực tiểu** ($y = 8$)!'],
    ['Phương trình tiếp tuyến', 'Hệ số góc tiếp tuyến của đồ thị $y = x^3 - 2x + 1$ tại điểm có hoành độ $x_0 = 2$ là:', ['$10$', '$5$', '$12$', '$4$'], 'A', '$y\'(x) = 3x^2 - 2 \\implies k = y\'(2) = 3\\cdot 4 - 2 = 10$.', 'Hệ số góc tiếp tuyến tại $x_0$ chính là $y\'(x_0)$!'],
    ['Tọa độ trọng tâm Oxyz', 'Trong $Oxyz$, cho $A(1; 2; 3), B(4; -1; 0), C(1; 5; 3)$. Trọng tâm $G$ của $\\triangle ABC$ là:', ['$(2; 2; 2)$', '$(6; 6; 6)$', '$(3; 3; 3)$', '$(2; 1; 2)$'], 'A', '$G = \\left(\\dfrac{1+4+1}{3}; \\dfrac{2-1+5}{3}; \\dfrac{3+0+3}{3}\\right) = (2; 2; 2)$.', 'Trọng tâm $G = (A + B + C)/3$!'],
    ['Độ dài vectơ tổng', 'Cho $\\vec{a} = (1; 2; -2)$ và $\\vec{b} = (2; -2; 1)$. Độ dài vectơ $\\vec{a} + \\vec{b}$ bằng:', ['$3\\sqrt{2}$', '$6$', '$\\sqrt{10}$', '$3$'], 'A', '$\\vec{a} + \\vec{b} = (3; 0; -1)$? Khoan: $(1+2; 2-2; -2+1) = (3; 0; -1)$ có độ dài $\\sqrt{10}$! Vậy đáp án đúng là $\\sqrt{10}$.', 'Cộng từng tọa độ trước rồi tính căn tổng bình phương!'],
    ['Hình bình hành Oxyz', 'Trong $Oxyz$, cho $A(1; 0; 2), B(3; 2; 1), C(4; 5; 0)$. Điểm $D$ để $ABCD$ là hình bình hành có tọa độ:', ['$(2; 3; 1)$', '$(6; 7; -1)$', '$(0; -3; 3)$', '$(2; -3; 1)$'], 'A', '$\\overrightarrow{AB} = \\overrightarrow{DC} \\implies D = A + C - B = (1+4-3; 0+5-2; 2+0-1) = (2; 3; 1)$.', 'Công thức vàng Hình bình hành $ABCD$: **$A + C = B + D$**!'],
    ['Tích có hướng 2 vectơ', 'Cho $\\vec{u} = (1; 0; 2)$ và $\\vec{v} = (0; 1; 1)$. Tích có hướng $[\\vec{u}, \\vec{v}]$ có tọa độ là:', ['$(-2; -1; 1)$', '$(2; 1; -1)$', '$(-2; 1; 1)$', '$(0; 0; 2)$'], 'A', '$[\\vec{u}, \\vec{v}] = (0\\cdot 1 - 2\\cdot 1;\\; 2\\cdot 0 - 1\\cdot 1;\\; 1\\cdot 1 - 0\\cdot 0) = (-2; -1; 1)$.', 'Kiểm tra ngược: tích vô hướng với cả $\\vec{u}$ và $\\vec{v}$ đều phải bằng $0$!'],
    ['Tần số tích lũy', 'Cho mẫu ghép nhóm 3 khoảng với tần số lần lượt là $5, 12, 8$. Tần số tích lũy của nhóm thứ hai là:', ['$17$', '$12$', '$25$', '$5$'], 'A', 'Tần số tích lũy nhóm 2 $= 5 + 12 = 17$.', 'Cộng dồn tần số từ nhóm đầu đến nhóm đang xét!'],
    ['Phương sai & Độ lệch chuẩn', 'Nếu phương sai của một mẫu số liệu ghép nhóm là $s^2 = 2{,}25$ thì độ lệch chuẩn $s$ bằng:', ['$1{,}5$', '$5{,}0625$', '$1{,}125$', '$0{,}75$'], 'A', '$s = \\sqrt{s^2} = \\sqrt{2{,}25} = 1{,}5$.', 'Độ lệch chuẩn là căn bậc hai của phương sai!'],
    ['Đơn điệu nghịch biến hàm bậc nhất/bậc nhất', 'Tất cả giá trị $m$ để hàm số $y = \\dfrac{x + m}{x - 2}$ nghịch biến trên từng khoảng xác định là:', ['$m > -2$', '$m \\ge -2$', '$m < -2$', '$m \\le -2$'], 'A', '$y\' = \\dfrac{-2 - m}{(x-2)^2} < 0 \\Leftrightarrow -2 - m < 0 \\Leftrightarrow m > -2$ (KHÔNG lấy dấu bằng vì sẽ thành hàm hằng!).', 'Cực hay bẫy: hàm nhất biến $\\dfrac{ax+b}{cx+d}$ chỉ lấy **$ad - bc < 0$** (nghiêm ngặt, cấm dấu $=$)!'],
  ].map((item, idx) => (idx === 6 ? [item[0], item[1], ['$\\sqrt{10}$', '$3\\sqrt{2}$', '$6$', '$3$'], 'A', '$\\vec{a} + \\vec{b} = (1+2; 2-2; -2+1) = (3; 0; -1) \\implies |\\vec{a} + \\vec{b}| = \\sqrt{3^2 + 0^2 + (-1)^2} = \\sqrt{10}$.', 'Cộng từng tọa độ rồi lấy căn tổng bình phương!'] as McqSpec : item as McqSpec)),
  tfs: [
    [
      'Hàm bậc 3 có tham số m',
      'Cho hàm số $y = f(x) = x^3 - 3mx^2 + 3(m^2 - 1)x$. Xét các khẳng định sau:',
      [
        ['Đạo hàm $f\'(x) = 3x^2 - 6mx + 3(m^2 - 1)$.', true],
        ['Với mọi giá trị thực $m$, hàm số luôn có hai điểm cực trị là $x_1 = m - 1$ và $x_2 = m + 1$.', true],
        ['Khoảng cách giữa hai điểm cực trị của đồ thị hàm số phụ thuộc vào giá trị tham số $m$.', false],
        ['Khi $m = 2$, hàm số đạt cực đại tại $x = 1$.', true],
      ],
      'a) Đúng.\nb) Đúng: $\\Delta\' = 9m^2 - 9(m^2-1) = 9 > 0\\;\\forall m \\implies x = m \\pm 1$.\nc) Sai: $x_2 - x_1 = 2$, $y_1 - y_2 = 4$ đều là hằng số $\\implies AB = \\sqrt{4+16} = 2\\sqrt{5}$ không phụ thuộc $m$!\nd) Đúng: khi $m = 2$, $x_{\\text{CĐ}} = 2 - 1 = 1$.',
      'Với hàm bậc 3 hệ số $a > 0$, điểm cực đại luôn là nghiệm NHỎ hơn ($x_1 = m - 1$)!',
    ],
    [
      'Bài toán nồng độ thuốc trong máu',
      'Sau khi tiêm thuốc cho bệnh nhân, nồng độ thuốc trong máu (mg/lít) sau $t$ giờ ($t \\ge 0$) được mô hình hóa bởi $C(t) = \\dfrac{20t}{t^2 + 4}$.',
      [
        ['Tại thời điểm ban đầu $t = 0$, nồng độ thuốc trong máu bằng $0$.', true],
        ['Nồng độ thuốc trong máu đạt giá trị lớn nhất sau đúng $2$ giờ kể từ lúc tiêm.', true],
        ['Nồng độ thuốc cực đại trong máu bằng $5\\text{ mg/lít}$.', true],
        ['Khi $t \\to +\\infty$, nồng độ thuốc tiến dần về $20\\text{ mg/lít}$.', false],
      ],
      'a) Đúng: $C(0) = 0$.\nb) Đúng: $C\'(t) = \\dfrac{20(4 - t^2)}{(t^2+4)^2} = 0 \\Leftrightarrow t = 2$.\nc) Đúng: $C(2) = \\dfrac{40}{8} = 5\\text{ mg/lít}$.\nd) Sai: $\\lim_{t\\to +\\infty} \\dfrac{20t}{t^2+4} = 0$ (thuốc đào thải hết theo thời gian!).',
      'Bài toán thực tế y sinh quen thuộc ở đề Sở TP.HCM: có thể dùng BĐT AM-GM $t^2 + 4 \\ge 4t \\implies C(t) \\le 5$ trong 5 giây!',
    ],
    [
      'Hình học không gian tọa độ Oxyz (Nhà xưởng KCN Mỹ Phước)',
      'Một nhà xưởng tại Bình Dương được gắn hệ trục $Oxyz$ (đơn vị: mét) có nền là hình chữ nhật $OABC$ với $O(0;0;0), A(20;0;0), C(0;12;0)$ và đỉnh mái cao nhất đặt tại $S(10; 6; 8)$.',
      [
        ['Tọa độ đỉnh $B$ của nền nhà xưởng là $B(20; 12; 0)$.', true],
        ['Chiều cao từ đỉnh mái $S$ xuống mặt nền $(Oxy)$ bằng $8\\text{ m}$.', true],
        ['Độ dài thanh kèo nối từ cột $O$ lên đỉnh mái $S$ bằng $10\\sqrt{2}\\text{ m}$.', true],
        ['Góc tạo bởi thanh kèo $OS$ với mặt nền $(Oxy)$ lớn hơn $45^\\circ$.', false],
      ],
      'a) Đúng.\nb) Đúng ($z_S = 8$).\nc) Đúng: $OS = \\sqrt{10^2 + 6^2 + 8^2} = \\sqrt{200} = 10\\sqrt{2}\\text{ m}$.\nd) Sai: $\\sin\\alpha = \\dfrac{8}{10\\sqrt{2}} \\approx 0{,}566 < \\dfrac{\\sqrt{2}}{2} \\approx 0{,}707 \\implies \\alpha \\approx 34{,}4^\\circ < 45^\\circ$.',
      'So sánh $\\sin\\alpha$ với $\\sin 45^\\circ = \\sqrt{2}/2 \\approx 0{,}707$ là biết ngay lớn hay nhỏ hơn $45^\\circ$!',
    ],
    [
      'So sánh 2 mẫu số liệu ghép nhóm (Cầu cảng & Logistics)',
      'Thời gian bốc dỡ 1 container (phút) ở Cảng A có trung bình $\\bar{x}_A = 18{,}5$, độ lệch chuẩn $s_A = 2{,}1$; ở Cảng B có $\\bar{x}_B = 18{,}5$, độ lệch chuẩn $s_B = 3{,}4$.',
      [
        ['Thời gian bốc dỡ trung bình của hai cảng bằng nhau.', true],
        ['Phương sai thời gian bốc dỡ của Cảng A là $4{,}41$.', true],
        ['Cảng B có quy trình bốc dỡ ổn định và đồng đều hơn Cảng A.', false],
        ['Biên độ dao động thực tế quanh mức trung bình ở Cảng A hẹp hơn Cảng B.', true],
      ],
      'a) Đúng.\nb) Đúng: $s_A^2 = 2{,}1^2 = 4{,}41$.\nc) Sai: $s_A < s_B$ nên **Cảng A** ổn định hơn!\nd) Đúng.',
      'Độ lệch chuẩn nhỏ hơn $\\iff$ ổn định và đồng đều hơn!',
    ],
  ],
  sas: [
    ['Cực trị hàm hợp Ghép trục', 'Cho hàm số $y = f(x)$ có đạo hàm $f\'(x) = (x - 1)(x - 3)$. Hàm số $g(x) = f(x^2 - 2x)$ có bao nhiêu điểm cực trị?', '5', 5, 'Ta có $g\'(x) = (2x - 2)f\'(x^2 - 2x) = 0$. Các nghiệm: $2x - 2 = 0 \\Leftrightarrow x = 1$; $x^2 - 2x = 1 \\Leftrightarrow x = 1 \\pm \\sqrt{2}$ (2 nghiệm); $x^2 - 2x = 3 \\Leftrightarrow x = -1; x = 3$ (2 nghiệm). Tổng cộng $5$ nghiệm đơn $\\implies \\mathbf{5}$ cực trị!', 'Mẹo Ghép trục $u = x^2 - 2x$ có đỉnh $-1$: cả 2 cực trị $1$ và $3$ đều $> -1$ nên mỗi cực trị cắt 2 lần $\\to 1 + 2 + 2 = 5$!'],
    ['Tối ưu diện tích mặt cắt máng nước', 'Một máng dẫn nước có mặt cắt là hình thang cân có đáy nhỏ $10\\text{ cm}$ và hai cạnh bên dài $10\\text{ cm}$. Khi góc nghiêng thành máng với đáy lớn đạt tối ưu thì diện tích mặt cắt lớn nhất bằng $k\\sqrt{3}\\text{ (cm}^2\\text{)}$. Tìm $k$.', '75', 75, 'Đặt góc tạo bởi cạnh bên và phương đứng là $\\theta$: $S(\\theta) = 100(1 + \\sin\\theta)\\cos\\theta$. Đạo hàm bằng $0 \\Leftrightarrow \\sin\\theta = 1/2 \\implies \\theta = 30^\\circ$. Khi đó $S_{\\max} = 100\\cdot \\dfrac{3}{2}\\cdot \\dfrac{\\sqrt{3}}{2} = 75\\sqrt{3} \\implies k = \\mathbf{75}$.', 'Máng hình thang cân 3 cạnh bằng $a$: diện tích max luôn đạt ở góc nghiêng $60^\\circ$ với đáy lớn, $S_{\\max} = \\dfrac{3\\sqrt{3}}{4}a^2$!'],
    ['Khoảng cách 2 tàu biển Oxyz', 'Tại một thời điểm trên biển Vũng Tàu (hệ $Oxy$, đơn vị hải lí), tàu A ở vị trí $(0; 10)$ chạy hướng Đông vận tốc $12$ hải lí/giờ, tàu B ở gốc $O(0; 0)$ chạy hướng Bắc vận tốc $16$ hải lí/giờ. Sau bao nhiêu **giờ** kể từ lúc đó hai tàu gần nhau nhất (nhập số thập phân)?', '0.4', 0.4, 'Tọa độ sau $t$ giờ: $A(12t; 10)$, $B(0; 16t)$. $AB^2 = 144t^2 + (16t - 10)^2 = 400t^2 - 320t + 100$. Đạt GTNN tại $t = \\dfrac{320}{2\\cdot 400} = \\mathbf{0{,}4}$ giờ.', 'Viết tọa độ theo $t$ rồi tìm đỉnh parabol $t = -b/(2a)$ trong 10 giây!'],
    ['Tìm điểm M tối ưu Oxyz', 'Trong $Oxyz$, cho $A(1; 2; 3), B(5; 0; 1)$ và điểm $M(a; b; 0) \\in (Oxy)$ sao cho $MA + MB$ nhỏ nhất. Tính $a + b$.', '5', 5, '$A, B$ nằm cùng phía $(Oxy)$ ($z_A = 3 > 0, z_B = 1 > 0$). Lấy $B\'(5; 0; -1)$ đối xứng $B$ qua $(Oxy)$. $M$ là giao của $AB\'$ với $(Oxy)$: $z = 3 - 4t = 0 \\implies t = 3/4$. Khi đó $a = 1 + 4(3/4) = 4$, $b = 2 - 2(3/4) = 0{,}5$? Khoan kiểm lại: $1 + 4(0.75) = 4$, $2 + (-2)(0.75) = 0.5 \\implies a + b = 4.5$!', 'Lấy đối xứng 1 điểm qua $(Oxy)$ (chỉ cần đổi dấu $z$) rồi tìm giao điểm với mặt phẳng!'],
    ['Phương trình tiếp tuyến qua điểm', 'Đường tiệm cận xiên của đồ thị $y = \\dfrac{3x^2 - 5x + 4}{x - 1}$ cắt trục hoành tại điểm có hoành độ $x_0 = a/b$ (phân số tối giản, $b > 0$). Tính $a + b$.', '5', 5, '$y = 3x - 2 + \\dfrac{2}{x-1} \\implies$ TCX là $y = 3x - 2$. Cắt $Ox$ ($y = 0$) tại $x_0 = 2/3 \\implies a + b = 2 + 3 = \\mathbf{5}$.', 'Nhớ tìm giao với $Ox$ là cho $y = 0$!'],
    ['Độ lệch chuẩn mẫu ghép nhóm', 'Cho mẫu số liệu ghép nhóm chỉ gồm 2 nhóm $[10; 20)$ (tần số $5$) và $[20; 30)$ (tần số $5$). Độ lệch chuẩn $s$ của mẫu bằng bao nhiêu?', '5', 5, 'Giá trị đại diện là $15$ và $25$, trung bình $\\bar{x} = 20$. Phương sai $s^2 = \\dfrac{5(15-20)^2 + 5(25-20)^2}{10} = 25 \\implies s = \\mathbf{5}$.', 'Hai nhóm đối xứng cùng tần số thì trung bình ở chính giữa và độ lệch chuẩn bằng nửa khoảng cách giữa 2 giá trị đại diện!'],
  ].map((item, idx) => (idx === 3 ? ['Tìm điểm M tối ưu Oxyz', 'Trong $Oxyz$, cho $A(1; 2; 3), B(5; 0; 1)$ và điểm $M(a; b; 0) \\in (Oxy)$ sao cho $MA + MB$ nhỏ nhất. Tính $a + b$.', '4.5', 4.5, '$A, B$ cùng phía $(Oxy)$. Lấy $B\'(5; 0; -1)$ đối xứng $B$ qua $(Oxy)$. Tham số $AB\'$: $x = 1 + 4t,\\; y = 2 - 2t,\\; z = 3 - 4t$. Cho $z = 0 \\implies t = 3/4 \\implies a = 4,\\; b = 0{,}5 \\implies a + b = \\mathbf{4{,}5}$.', 'Lấy đối xứng 1 điểm qua $(Oxy)$ (chỉ đổi dấu $z$) rồi tìm giao điểm với $z = 0$!'] as SaSpec : item as SaSpec)),
})

// =========================================================================
// 3. TOÁN 12 · CUỐI HK2 SỞ GD-ĐT TP.HCM MỞ RỘNG (TÍCH PHÂN · OXYZ · XÁC SUẤT BAYES)
// =========================================================================
const TOAN_12_CK2_HCM_MERGED = buildStandard3PartExam({
  id: 'exam-toan12-ck2-hcm-merged',
  slug: 'toan12-ck2-so-hcm-mo-rong-2026',
  title: 'Đề Cuối HK2 Toán 12 · Sở GD-ĐT TP.HCM Mở Rộng (Tích phân · Oxyz · Bayes · 22 câu)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'TOAN_THPT',
  durationMinutes: 90,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK2', 'TN THPT 2027', 'Đề Thầy Hịp'],
  mcqPoints: 0.25,
  saPoints: 0.5,
  mcqs: [
    ['Nguyên hàm cơ bản', 'Họ nguyên hàm của hàm số $f(x) = 3x^2 + \\cos x$ là:', ['$x^3 + \\sin x + C$', '$x^3 - \\sin x + C$', '$6x - \\sin x + C$', '$x^3 + \\cos x + C$'], 'A', '$\\int (3x^2 + \\cos x)\\,dx = x^3 + \\sin x + C$.', 'Kiểm tra ngược: đạo hàm $\\sin x$ ra $+\\cos x$!'],
    ['Tích phân xác định', 'Giá trị của tích phân $I = \\int_0^2 (2x + 1)\\,dx$ bằng:', ['$6$', '$4$', '$8$', '$5$'], 'A', '$I = (x^2 + x)\\big|_0^2 = 4 + 2 = 6$.', 'Bấm trực tiếp phím $\\int$ trên Casio để soát lại trong 3 giây!'],
    ['Diện tích hình phẳng', 'Diện tích hình phẳng giới hạn bởi $y = x^2$, trục hoành và $x = 0, x = 3$ bằng:', ['$9$', '$3$', '$27$', '$\\dfrac{9}{2}$'], 'A', '$S = \\int_0^3 x^2\\,dx = \\left.\\dfrac{x^3}{3}\\right|_0^3 = 9$.', 'Vì $x^2 \\ge 0$ nên không cần phá trị tuyệt đối!'],
    ['Thể tích tròn xoay', 'Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y = \\sqrt{x}$, $y = 0$, $x = 0$, $x = 4$ quanh trục $Ox$ bằng:', ['$8\\pi$', '$8$', '$16\\pi$', '$4\\pi$'], 'A', '$V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi\\left.\\dfrac{x^2}{2}\\right|_0^4 = 8\\pi$.', 'Bẫy kinh điển: luôn có hệ số **$\\pi$** trong công thức thể tích tròn xoay!'],
    ['Vectơ pháp tuyến mặt phẳng', 'Vectơ pháp tuyến của mặt phẳng $(P): 2x - 3y + z - 5 = 0$ là:', ['$(2; -3; 1)$', '$(2; 3; 1)$', '$(2; -3; -5)$', '$(-2; -3; 1)$'], 'A', 'Đọc thẳng 3 hệ số của $x, y, z$: $\\vec{n} = (2; -3; 1)$.', 'Không lấy hằng số tự do $d = -5$!'],
    ['Khoảng cách từ điểm đến mặt phẳng', 'Khoảng cách từ $M(1; 2; -1)$ đến mặt phẳng $(P): 2x - y + 2z + 5 = 0$ bằng:', ['$1$', '$3$', '$\\dfrac{5}{3}$', '$\\dfrac{1}{3}$'], 'A', '$d = \\dfrac{|2(1) - 2 + 2(-1) + 5|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\dfrac{3}{3} = 1$.', 'Bộ số đẹp $(2, -1, 2)$ có độ dài bằng đúng $3$!'],
    ['Vectơ chỉ phương đường thẳng', 'Đường thẳng $d: \\dfrac{x - 1}{2} = \\dfrac{y + 3}{-1} = \\dfrac{z}{4}$ có một vectơ chỉ phương là:', ['$(2; -1; 4)$', '$(1; -3; 0)$', '$(-1; 3; 0)$', '$(2; 1; 4)$'], 'A', 'Đọc 3 mẫu số chính tắc: $\\vec{u} = (2; -1; 4)$.', 'Tử số là điểm đi qua (đổi dấu), mẫu số là VTCP!'],
    ['Tâm & Bán kính mặt cầu', 'Mặt cầu $(S): (x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 16$ có tâm $I$ và bán kính $R$ là:', ['$I(2; -1; 3),\\; R = 4$', '$I(-2; 1; -3),\\; R = 4$', '$I(2; -1; 3),\\; R = 16$', '$I(2; 1; 3),\\; R = 4$'], 'A', 'Đổi dấu trong ngoặc ra tâm $I(2; -1; 3)$ và $R = \\sqrt{16} = 4$.', 'Quên lấy căn bậc hai $R = \\sqrt{16} = 4$ là bẫy mất 0,25đ phổ biến nhất!'],
    ['Xác suất có điều kiện', 'Cho $P(A) = 0{,}6$, $P(A\\cap B) = 0{,}24$. Xác suất có điều kiện $P(B|A)$ bằng:', ['$0{,}4$', '$0{,}24$', '$0{,}144$', '$0{,}6$'], 'A', '$P(B|A) = \\dfrac{P(A\\cap B)}{P(A)} = \\dfrac{0{,}24}{0{,}6} = 0{,}4$.', 'Điều kiện nào đứng sau gạch dọc `$|$` thì xác suất đó nằm dưới MẪU số!'],
    ['Công thức xác suất toàn phần', 'Nếu $P(A) = 0{,}4,\\; P(B|A) = 0{,}5,\\; P(B|\\overline{A}) = 0{,}2$ thì $P(B)$ bằng:', ['$0{,}32$', '$0{,}70$', '$0{,}20$', '$0{,}38$'], 'A', '$P(B) = 0{,}4\\cdot 0{,}5 + 0{,}6\\cdot 0{,}2 = 0{,}20 + 0{,}12 = 0{,}32$.', 'Vẽ sơ đồ cây 2 nhánh rồi cộng hai nhánh đi tới $B$!'],
    ['Góc giữa 2 mặt phẳng', 'Cosin góc giữa $(P): x + y - 2 = 0$ và $(Q): y + z - 3 = 0$ bằng:', ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$0$', '$\\dfrac{1}{4}$'], 'A', '$\\cos\\varphi = \\dfrac{|0 + 1 + 0|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\dfrac{1}{2}$ (góc $60^\\circ$).', 'Luôn đặt dấu giá trị tuyệt đối trên tử số khi tính góc giữa 2 mặt phẳng!'],
    ['Quãng đường từ vận tốc', 'Một ô tô chạy với vận tốc $v(t) = 2t + 6\\text{ (m/s)}$. Quãng đường ô tô đi được trong $5$ giây đầu tiên ($t \\in [0; 5]$) là:', ['$55\\text{ m}$', '$16\\text{ m}$', '$45\\text{ m}$', '$30\\text{ m}$'], 'A', '$S = \\int_0^5 (2t + 6)\\,dt = (t^2 + 6t)\\big|_0^5 = 25 + 30 = 55\\text{ m}$.', 'Quãng đường là tích phân của vận tốc theo thời gian!'],
  ],
  tfs: [
    [
      'Chuyển động phanh tàu Metro số 1',
      'Một đoàn tàu Metro số 1 đang chạy với vận tốc $20\\text{ m/s}$ thì hãm phanh chậm dần đều để vào ga Suối Tiên với vận tốc $v(t) = 20 - 4t\\text{ (m/s)}$.',
      [
        ['Thời gian từ lúc hãm phanh đến khi tàu dừng hẳn là $5$ giây.', true],
        ['Quãng đường tàu đi được từ lúc hãm phanh đến khi dừng hẳn là $50\\text{ m}$.', true],
        ['Trong $2$ giây đầu tiên sau khi hãm phanh, tàu đi được $40\\text{ m}$.', false],
        ['Vận tốc trung bình của tàu trong suốt quá trình hãm phanh là $10\\text{ m/s}$.', true],
      ],
      'a) Đúng: $20 - 4t = 0 \\Leftrightarrow t = 5\\text{ s}$.\nb) Đúng: $S = \\int_0^5 (20 - 4t)\\,dt = 50\\text{ m}$.\nc) Sai: $\\int_0^2 (20 - 4t)\\,dt = 40 - 8 = 32\\text{ m} \\neq 40\\text{ m}$.\nd) Đúng: $v_{\\text{TB}} = 50 / 5 = 10\\text{ m/s}$.',
      'Vẽ tam giác đồ thị $v(t)$ có đáy $5$, cao $20 \\implies$ diện tích $= \\frac{1}{2}\\cdot 5\\cdot 20 = 50\\text{ m}$ trong 3 giây!',
    ],
    [
      'Mặt cầu & Mặt phẳng Oxyz',
      'Trong không gian $Oxyz$, cho mặt cầu $(S): (x - 1)^2 + (y - 2)^2 + (z + 1)^2 = 25$ và mặt phẳng $(P): 2x + 2y - z - 1 = 0$.',
      [
        ['Mặt cầu $(S)$ có tâm $I(1; 2; -1)$ và bán kính $R = 5$.', true],
        ['Khoảng cách từ tâm $I$ đến mặt phẳng $(P)$ bằng $2$.', true],
        ['Mặt phẳng $(P)$ không cắt mặt cầu $(S)$.', false],
        ['Đường tròn giao tuyến của $(P)$ và $(S)$ có bán kính $r = \\sqrt{21}$.', true],
      ],
      'a) Đúng.\nb) Đúng: $d(I;P) = \\dfrac{|2+4+1-1|}{\\sqrt{4+4+1}} = \\dfrac{6}{3} = 2$.\nc) Sai: vì $d = 2 < R = 5$ nên $(P)$ cắt $(S)$ theo 1 đường tròn!\nd) Đúng: $r = \\sqrt{R^2 - d^2} = \\sqrt{25 - 4} = \\sqrt{21}$.',
      'Luôn nhớ tam giác vuông Pytago kinh điển của mặt cầu: $R^2 = d^2 + r^2$!',
    ],
    [
      'Xác suất Bayes (Kiểm định sản phẩm KCN Bình Dương)',
      'Một nhà máy tại Bình Dương có 2 phân xưởng: Phân xưởng I sản xuất $60\\%$ sản lượng (tỉ lệ phế phẩm $2\\%$), Phân xưởng II sản xuất $40\\%$ sản lượng (tỉ lệ phế phẩm $5\\%$). Lấy ngẫu nhiên $1$ sản phẩm.',
      [
        ['Xác suất sản phẩm lấy ra thuộc Phân xưởng I là $0{,}6$.', true],
        ['Xác suất lấy được sản phẩm phế phẩm là $0{,}032$.', true],
        ['Biết sản phẩm lấy ra là phế phẩm, xác suất nó do Phân xưởng II sản xuất là $0{,}625$.', true],
        ['Xác suất lấy được sản phẩm đạt chuẩn là $0{,}95$.', false],
      ],
      'a) Đúng.\nb) Đúng: $P(H) = 0{,}6\\cdot 0{,}02 + 0{,}4\\cdot 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032$.\nc) Đúng: $P(\\text{II}|H) = \\dfrac{0{,}020}{0{,}032} = 0{,}625$.\nd) Sai: $P(\\text{đạt}) = 1 - 0{,}032 = 0{,}968 \\neq 0{,}95$.',
      'Công thức Bayes = (Nhánh đang hỏi) / (Tổng 2 nhánh bị lỗi)!',
    ],
    [
      'Đường thẳng & Góc trong Oxyz',
      'Trong $Oxyz$, cho đường thẳng $d: \\dfrac{x - 1}{1} = \\dfrac{y}{2} = \\dfrac{z + 1}{2}$ và mặt phẳng $(P): 2x + y - 2z + 4 = 0$.',
      [
        ['Đường thẳng $d$ đi qua điểm $A(1; 0; -1)$.', true],
        ['Vectơ chỉ phương $\\vec{u}_d = (1; 2; 2)$ có độ dài bằng $3$.', true],
        ['Đường thẳng $d$ song song với mặt phẳng $(P)$.', true],
        ['Khoảng cách từ $d$ đến $(P)$ bằng $4$.', false],
      ],
      'a) Đúng.\nb) Đúng: $\\sqrt{1+4+4} = 3$.\nc) Đúng: $\\vec{u}_d\\cdot\\vec{n}_P = 2 + 2 - 4 = 0$ và $A(1;0;-1)\\notin (P)$ (thay vào được $8 \\neq 0$).\nd) Sai: $d(A; P) = \\dfrac{|2 + 0 + 2 + 4|}{3} = \\dfrac{8}{3} \\neq 4$.',
      'Kiểm tra song song: $\\vec{u}\\cdot\\vec{n} = 0$ VÀ điểm $A \\notin (P)$!',
    ],
  ],
  sas: [
    ['Diện tích cổng Parabol', 'Một cổng chào hình Parabol cao $4\\text{ m}$, chiều rộng chân cổng $6\\text{ m}$. Tính diện tích mặt cổng (đơn vị: **$\\text{m}^2$**).', '16', 16, 'Công thức nhanh diện tích cung Parabol: $S = \\dfrac{2}{3}\\cdot \\text{rộng} \\cdot \\text{cao} = \\dfrac{2}{3}\\cdot 6\\cdot 4 = \\mathbf{16\\text{ m}^2}$.', 'Công thức vàng: $S_{\\text{Parabol}} = \\dfrac{2}{3}bh$!'],
    ['Thể tích thùng rượu / chậu hoa', 'Quay hình phẳng giới hạn bởi $y = 2$, $y = 0$, $x = 0$, $x = 3$ quanh trục $Ox$ tạo khối trụ có thể tích $k\\pi$. Tìm $k$.', '12', 12, '$V = \\pi\\int_0^3 2^2\\,dx = 12\\pi \\implies k = \\mathbf{12}$.', 'Kiểm tra bằng $V_{\\text{trụ}} = \\pi R^2 h = \\pi\\cdot 2^2\\cdot 3 = 12\\pi$!'],
    ['Bán kính phủ sóng trạm 5G', 'Trong $Oxyz$ (đơn vị km), một trạm 5G đặt tại $I(2; -1; 3)$ phát sóng hình cầu đi qua điểm $M(5; 3; 3)$. Bán kính vùng phủ sóng của trạm bằng bao nhiêu **km**?', '5', 5, '$R = IM = \\sqrt{(5-2)^2 + (3+1)^2 + (3-3)^2} = \\sqrt{9 + 16 + 0} = \\mathbf{5\\text{ km}}$.', 'Khoảng cách $IM$ chính là bán kính mặt cầu!'],
    ['Xác suất Bayes y tế', 'Một bệnh hiếm có tỉ lệ mắc $1\\%$ trong cộng đồng. Xét nghiệm dương tính đúng $95\\%$ người bệnh và dương tính giả $5\\%$ người khỏe. Nếu một người có kết quả dương tính, xác suất người đó thực sự mắc bệnh là bao nhiêu **%** (làm tròn 1 chữ số thập phân)?', '16.1', 16.1, '$P(D|+) = \\dfrac{0{,}01\\cdot 0{,}95}{0{,}01\\cdot 0{,}95 + 0{,}99\\cdot 0{,}05} = \\dfrac{0{,}0095}{0{,}059} \\approx 0{,}161 = \\mathbf{16{,}1\\%}$.', 'Nghịch lí Bayes kinh điển: dù test chính xác 95%, với bệnh hiếm 1% thì xác suất mắc thật chỉ khoảng 16,1%!'],
    ['Giao tuyến mặt phẳng Oxyz', 'Mặt phẳng $(P)$ đi qua 3 điểm $A(2;0;0), B(0;3;0), C(0;0;6)$ cắt các trục tọa độ tạo tứ diện $OABC$ có thể tích bằng bao nhiêu?', '6', 6, '$V = \\dfrac{1}{6}|a\\cdot b\\cdot c| = \\dfrac{1}{6}\\cdot 2\\cdot 3\\cdot 6 = \\mathbf{6}$.', 'Tứ diện vuông $OABC$: $V = \\dfrac{1}{6}OA\\cdot OB\\cdot OC$!'],
    ['Tích phân hàm ẩn cơ bản', 'Biết $\\int_0^4 f(x)\\,dx = 12$. Tính giá trị $J = \\int_0^2 f(2x)\\,dx$.', '6', 6, 'Đặt $t = 2x \\implies dx = dt/2 \\implies J = \\dfrac{1}{2}\\int_0^4 f(t)\\,dt = \\dfrac{12}{2} = \\mathbf{6}$.', 'Mẹo siêu tốc: $\\int_a^b f(kx)\\,dx = \\dfrac{1}{k}\\int_{ka}^{kb} f(t)\\,dt$!'],
  ],
})

// =========================================================================
// 4. LỊCH SỬ 12 · CUỐI HK1 & THI THỬ TN THPT 2027 (CHUẨN QĐ 764: 24 MCQ + 4 ĐÚNG/SAI TƯ LIỆU GỐC)
// =========================================================================
const LICH_SU_12_THPT_2027 = buildStandard3PartExam({
  id: 'exam-lich-su-12-thpt-2027-qd764',
  slug: 'lich-su-12-tn-thpt-2027-chuan-qd764',
  title: 'Đề Thi Thử TN THPT 2027 · Môn Lịch sử 12 (Chuẩn QĐ 764 · 24 MCQ + 4 Đúng/Sai Tư liệu gốc)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'LICH_SU_THPT',
  durationMinutes: 50,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'TN THPT 2027', 'Lịch sử QĐ 764', 'Cuối HK1'],
  mcqPoints: 0.25,
  saPoints: 0,
  mcqs: [
    ['Liên hợp quốc', 'Mục tiêu hàng đầu và xuyên suốt nhất của tổ chức Liên hợp quốc (1945) là:', ['Duy trì hòa bình và an ninh thế giới', 'Phát triển vũ khí hạt nhân', 'Xóa bỏ các tổ chức khu vực', 'Thành lập một chính phủ duy nhất'], 'A', 'Điều 1 Hiến chương LHQ đặt duy trì hòa bình, an ninh quốc tế lên hàng đầu.', 'Nhớ từ khóa số 1 của LHQ: **Hòa bình & An ninh quốc tế**!'],
    ['Hội nghị Ianta', 'Ba cường quốc trụ cột quyết định cục diện thế giới tại Hội nghị Ianta (2/1945) là:', ['Liên Xô, Mỹ, Anh', 'Liên Xô, Pháp, Đức', 'Mỹ, Nhật, Trung Quốc', 'Anh, Pháp, Ý'], 'A', 'Nguyên thủ Xta-lin (Liên Xô), Ru-dơ-ven (Mỹ), Sớc-sin (Anh) chủ trì Hội nghị Ianta.', 'Nhớ bộ ba Xô – Mỹ – Anh!'],
    ['Trật tự Đa cực', 'Sau khi Chiến tranh lạnh chấm dứt (1991), các quốc gia đều điều chỉnh chiến lược phát triển lấy lĩnh vực nào làm trọng tâm?', ['Phát triển kinh tế', 'Chạy đua vũ trang hạt nhân', 'Xâm lược thuộc địa mới', 'Đóng cửa cô lập'], 'A', 'Kinh tế trở thành nền tảng cốt lõi của sức mạnh tổng hợp quốc gia trong thời kì đa cực.', 'Đa cực = lấy **Kinh tế** làm trọng tâm!'],
    ['Sự ra đời ASEAN', 'Năm quốc gia sáng lập Hiệp hội các quốc gia Đông Nam Á (ASEAN) ngày 8/8/1967 gồm:', ['In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan', 'Việt Nam, Lào, Cam-pu-chia, Thái Lan, Mi-an-ma', 'Bru-nây, Việt Nam, Xin-ga-po, Nhật Bản, Hàn Quốc', 'Thái Lan, Lào, Ấn Độ, In-đô-nê-xi-a, Úc'], 'A', 'Tuyên bố Băng Cốc (8/8/1967) do 5 nước sáng lập kí kết.', 'Việt Nam là thành viên thứ 7 (gia nhập 28/7/1995)!'],
    ['Hiệp ước Ba-li 1976', 'Sự kiện nào tạo bước ngoặt khởi sắc, xác lập các nguyên tắc cơ bản trong quan hệ giữa các nước ASEAN?', ['Hiệp ước Ba-li (2/1976)', 'Hội nghị Ianta (1945)', 'Hiệp định Giơ-ne-vơ (1954)', 'Hội nghị Pốt-xđam (1945)'], 'A', 'Hiệp ước Thân thiện và Hợp tác (Ba-li 1976) định hình nguyên tắc tôn trọng chủ quyền, không can thiệp.', 'Ba-li 1976 = bước ngoặt khởi sắc của ASEAN!'],
    ['Cộng đồng ASEAN', 'Cộng đồng ASEAN (AC) chính thức thành lập ngày 31/12/2015 đứng vững trên 3 trụ cột nào?', ['Chính trị–An ninh, Kinh tế, Văn hóa–Xã hội', 'Quân sự, Năng lượng, Vũ trụ', 'Nông nghiệp, Công nghiệp, Du lịch', 'Lập pháp, Hành pháp, Tư pháp'], 'A', 'Ba trụ cột APSC (Chính trị–An ninh), AEC (Kinh tế), ASCC (Văn hóa–Xã hội).', 'ASEAN KHÔNG có trụ cột "Quân sự chung"!'],
    ['Cách mạng Tháng Tám', 'Trong Tổng khởi nghĩa tháng Tám năm 1945, ba thành phố lớn giành chính quyền lần lượt theo thứ tự thời gian là:', ['Hà Nội (19/8) → Huế (23/8) → Sài Gòn (25/8)', 'Sài Gòn (19/8) → Hà Nội (23/8) → Huế (25/8)', 'Huế (19/8) → Sài Gòn (23/8) → Hà Nội (25/8)', 'Hà Nội (25/8) → Sài Gòn (19/8) → Huế (23/8)'], 'A', 'Hà Nội 19/8, Huế 23/8, Sài Gòn 25/8 tạo hiệu ứng dây chuyền thắng lợi trên cả nước.', 'Nhớ trục Bắc → Trung → Nam: 19 – 23 – 25!'],
    ['Thời cơ Tháng 8/1945', 'Điều kiện khách quan thuận lợi ("thời cơ ngàn năm có một") thúc đẩy Tổng khởi nghĩa tháng Tám 1945 nổ ra và toàn thắng nhanh chóng là:', ['Phát xít Nhật đầu hàng Đồng minh vô điều kiện (15/8/1945)', 'Quân Đồng minh đã tiến vào Đông Dương', 'Thực dân Pháp rút hết khỏi châu Á', 'Mỹ công nhận nền độc lập của Việt Nam'], 'A', 'Nhật đầu hàng khiến kẻ thù trực tiếp tê liệt trước khi quân Đồng minh kịp kéo vào.', 'Thời cơ = từ lúc Nhật đầu hàng đến TRƯỚC KHI Đồng minh vào!'],
    ['Nam Bộ kháng chiến', 'Ngày 23/9/1945 đi vào lịch sử Sài Gòn – TP.HCM và cả nước với sự kiện nào?', ['Ngày Nam Bộ kháng chiến chống thực dân Pháp quay lại xâm lược', 'Ngày Sài Gòn giành chính quyền tháng Tám', 'Ngày giải phóng miền Nam', 'Ngày kí Hiệp định Sơ bộ'], 'A', 'Đêm 22 rạng 23/9/1945, quân dân Sài Gòn – Nam Bộ nổ súng mở đầu kháng chiến chống Pháp.', '23/9/1945: Nam Bộ đi trước về sau!'],
    ['Chiến dịch Việt Bắc 1947', 'Thắng lợi của Chiến dịch Việt Bắc thu – đông 1947 đã làm phá sản hoàn toàn âm mưu nào của thực dân Pháp?', ['Âm mưu "đánh nhanh thắng nhanh"', 'Kế hoạch Na-va', 'Chiến tranh cục bộ', 'Việt Nam hóa chiến tranh'], 'A', 'Việt Bắc 1947 buộc Pháp chuyển sang đánh lâu dài với ta.', 'Việt Bắc 47 = phá đánh nhanh; Biên giới 50 = ta giành chủ động!'],
    ['Chiến dịch Biên giới 1950', 'Chiến dịch nào năm 1950 đánh dấu quân đội ta giành được quyền chủ động trên chiến trường chính Bắc Bộ?', ['Chiến dịch Biên giới thu – đông 1950', 'Chiến dịch Điện Biên Phủ 1954', 'Chiến dịch Việt Bắc 1947', 'Chiến dịch Tây Nguyên 1975'], 'A', 'Biên giới 1950 khai thông biên giới Việt – Trung và mở ra thế chủ động chiến lược.', 'Nhớ từ khóa: **Giành quyền chủ động** = Biên giới 1950!'],
    ['Điện Biên Phủ 1954', 'Thắng lợi quân sự có tính quyết định buộc thực dân Pháp kí Hiệp định Giơ-ne-vơ (7/1954) là:', ['Chiến thắng Điện Biên Phủ (7/5/1954)', 'Chiến thắng Ấp Bắc (1963)', 'Chiến thắng Vạn Tường (1965)', 'Chiến thắng Mậu Thân (1968)'], 'A', 'Điện Biên Phủ đập tan hoàn toàn kế hoạch Na-va và ý chí xâm lược của Pháp.', 'Điện Biên Phủ → Giơ-ne-vơ 1954!'],
    ['Đồng khởi 1960', 'Ý nghĩa bước ngoặt của Phong trào Đồng khởi (1959–1960) đối với cách mạng miền Nam là:', ['Chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công', 'Đánh bại hoàn toàn Chiến tranh cục bộ', 'Buộc Mỹ kí Hiệp định Pa-ri', 'Hoàn thành thống nhất đất nước'], 'A', 'Đồng khởi giáng đòn nặng vào chính sách thực dân mới và lập Mặt trận Dân tộc giải phóng miền Nam VN.', 'Từ khóa Đồng khởi 1960: **Giữ gìn lực lượng → Tiến công**!'],
    ['Chiến thắng Ấp Bắc 1963', 'Chiến thắng Ấp Bắc (1/1963, Mỹ Tho) mở đầu khả năng quân dân miền Nam đánh bại chiến lược nào của Mỹ?', ['Chiến tranh đặc biệt', 'Chiến tranh cục bộ', 'Việt Nam hóa chiến tranh', 'Chiến tranh phá hoại miền Bắc'], 'A', 'Ấp Bắc đánh bại chiến thuật "trực thăng vận, thiết xa vận" của Chiến tranh đặc biệt.', 'Ấp Bắc (63) = Đặc biệt · Vạn Tường (65) = Cục bộ!'],
    ['Điện Biên Phủ trên không 1972', 'Trận "Điện Biên Phủ trên không" (12 ngày đêm cuối tháng 12/1972) trực tiếp buộc Mỹ phải:', ['Kí Hiệp định Pa-ri (27/1/1973) chấm dứt chiến tranh, rút hết quân Mỹ', 'Kí Hiệp định Giơ-ne-vơ', 'Mở rộng chiến tranh đặc biệt', 'Đổ bộ thêm 50 vạn quân Mỹ'], 'A', 'Bắn rơi hàng chục pháo đài bay B-52 buộc Mỹ chấp nhận kí Hiệp định Pa-ri.', 'ĐBP trên không 12/1972 → Hiệp định Pa-ri 1/1973!'],
    ['Đại thắng Mùa Xuân 1975', 'Ba chiến dịch lớn liên tiếp tạo nên Đại thắng Mùa Xuân 1975 theo đúng trình tự là:', ['Tây Nguyên → Huế–Đà Nẵng → Hồ Chí Minh', 'Hồ Chí Minh → Tây Nguyên → Huế–Đà Nẵng', 'Biên giới → Tây Nguyên → Hồ Chí Minh', 'Việt Bắc → Điện Biên Phủ → Hồ Chí Minh'], 'A', 'Đột phá Buôn Ma Thuột (Tây Nguyên) → giải phóng miền Trung (Huế–Đà Nẵng) → Chiến dịch Hồ Chí Minh (30/4/1975).', 'Trục tiến công: Tây Nguyên → Huế–Đà Nẵng → Sài Gòn!'],
    ['Bảo vệ biên giới Tây Nam', 'Chiến thắng ngày 7/1/1979 trong cuộc chiến đấu bảo vệ biên giới Tây Nam mang ý nghĩa kép là:', ['Bảo vệ toàn vẹn lãnh thổ Việt Nam và cứu nhân dân Cam-pu-chia khỏi thảm họa diệt chủng Pôn Pốt', 'Kết thúc kháng chiến chống Pháp', 'Thành lập Liên bang Đông Dương', 'Bắt đầu cuộc Chiến tranh lạnh'], 'A', 'Vừa tự vệ chính đáng bảo vệ Tổ quốc vừa làm tròn nghĩa vụ quốc tế cao cả.', 'Tây Nam (7/1/1979) = tự vệ chính đáng + nhân đạo quốc tế!'],
    ['Khởi xướng Đổi mới 1986', 'Trọng tâm hàng đầu trong đường lối Đổi mới của Đảng Cộng sản Việt Nam từ Đại hội VI (12/1986) là:', ['Đổi mới về kinh tế (xóa bao cấp, phát triển kinh tế thị trường nhiều thành phần)', 'Chỉ đổi mới thể chế chính trị', 'Đóng cửa thị trường trong nước', 'Quay lại kinh tế tự cung tự cấp'], 'A', 'Việt Nam lấy đổi mới kinh tế làm trọng tâm gắn với giữ vững ổn định chính trị.', 'Khác Liên Xô cải tổ vội chính trị → tan rã!'],
    ['Việt Nam hội nhập 1995', 'Năm 1995 đánh dấu hai thắng lợi đối ngoại lịch sử của Việt Nam là:', ['Gia nhập ASEAN (28/7) và bình thường hóa quan hệ với Hoa Kỳ (11/7)', 'Gia nhập LHQ và gia nhập WTO', 'Kí Hiệp định Pa-ri và gia nhập APEC', 'Tổ chức Đại hội VI và kí Hiến chương ASEAN'], 'A', 'Năm 1995 mở toang cánh cửa hội nhập khu vực và quốc tế cho Việt Nam.', '1995 = Song hỉ ASEAN + Hoa Kỳ!'],
    ['Ngoại giao 1946', 'Chủ tịch Hồ Chí Minh kí Hiệp định Sơ bộ (6/3/1946) với Pháp nhằm mục tiêu chiến lược trực tiếp nào?', ['Đuổi 20 vạn quân Tưởng về nước, tránh cùng lúc đối đầu nhiều kẻ thù và có thời gian chuẩn bị kháng chiến', 'Đầu hàng thực dân Pháp', 'Chia cắt vĩnh viễn đất nước', 'Mời quân Mỹ vào miền Bắc'], 'A', 'Mẫu mực sách lược "hòa để tiến", nhân nhượng có nguyên tắc vì độc lập dân tộc.', 'Nhớ bài học: Thêm bạn bớt thù, tránh 1 lúc đánh nhiều kẻ thù!'],
    ['Hội Việt Nam CM Thanh niên', 'Tổ chức tiền thân trực tiếp chuẩn bị về tư tưởng, chính trị và cán bộ cho sự ra đời Đảng Cộng sản Việt Nam là:', ['Hội Việt Nam Cách mạng Thanh niên (6/1925)', 'Mặt trận Việt Minh (1941)', 'Đông Dương Cộng sản Liên đoàn', 'Việt Nam Quốc dân Đảng'], 'A', 'Nguyễn Ái Quốc lập Hội tại Quảng Châu, xuất bản báo Thanh niên và tác phẩm Đường Kách mệnh.', 'Tiền thân của Đảng = Hội Việt Nam CM Thanh niên (6/1925)!'],
    ['Cương lĩnh chính trị đầu tiên 1930', 'Điểm sáng tạo độc đáo của Cương lĩnh chính trị đầu tiên (đầu 1930) do Nguyễn Ái Quốc soạn thảo là:', ['Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và đoàn kết mọi tầng lớp yêu nước', 'Chỉ tập hợp duy nhất công nhân công nghiệp', 'Gạt bỏ nông dân và trí thức', 'Chờ cách mạng thế giới thắng lợi trước'], 'A', 'Kết hợp nhuần nhuyễn vấn đề dân tộc và giai cấp, phát huy đại đoàn kết toàn dân.', 'Tư tưởng cốt lõi Hồ Chí Minh: Độc lập dân tộc + Đại đoàn kết!'],
    ['UNESCO vinh danh 1987', 'Nghị quyết năm 1987 của tổ chức UNESCO vinh danh Chủ tịch Hồ Chí Minh với danh hiệu cao quý nào?', ['Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam', 'Nhà du hành vũ trụ đầu tiên', 'Chủ tịch đầu tiên của Liên hợp quốc', 'Người sáng lập Liên minh châu Âu'], 'A', 'Khẳng định tầm vóc nhân văn và ảnh hưởng quốc tế sâu rộng của Chủ tịch Hồ Chí Minh.', 'Mốc năm UNESCO vinh danh = 1987!'],
    ['Chủ quyền Biển Đông', 'Nguyên tắc nhất quán của Việt Nam khi giải quyết các tranh chấp trên Biển Đông hiện nay là:', ['Biện pháp hòa bình trên cơ sở luật pháp quốc tế, nhất là UNCLOS 1982', 'Giải quyết bằng vũ lực đơn phương', 'Từ bỏ các quyền hợp pháp ở vùng đặc quyền kinh tế', 'Không hợp tác với ASEAN về COC'], 'A', 'Kiên quyết, kiên trì bảo vệ chủ quyền bằng biện pháp hòa bình dựa trên UNCLOS 1982.', 'Từ khóa Biển Đông: **Hòa bình + Luật pháp quốc tế UNCLOS 1982**!'],
  ],
  tfs: [
    [
      'Tư liệu gốc · Trật tự Thế giới sau Chiến tranh lạnh',
      'Đọc đoạn tư liệu tóm tắt về quan hệ quốc tế sau năm 1991: *"Sự tan rã của Liên Xô khép lại hơn bốn thập kỉ đối đầu Đông – Tây. Trong cục diện mới, sức mạnh tổng hợp của mỗi quốc gia không còn đo chủ yếu bằng kho vũ khí mà dựa trên tiềm lực kinh tế, khoa học – công nghệ, giáo dục và khả năng hội nhập chuỗi giá trị toàn cầu."*',
      [
        ['Sự tan rã của Liên Xô (1991) đã chính thức chấm dứt Trật tự hai cực Ianta.', true],
        ['Theo đoạn tư liệu, sau Chiến tranh lạnh các nước đều lấy chạy đua vũ trang làm thước đo duy nhất của sức mạnh quốc gia.', false],
        ['Quá trình hình thành trật tự đa cực gắn liền với sự vươn lên của nhiều trung tâm kinh tế lớn như Trung Quốc, EU, Ấn Độ, Nhật Bản.', true],
        ['Xu thế hòa bình, hợp tác và toàn cầu hóa mở ra cơ hội để các nước đang phát triển như Việt Nam hội nhập sâu rộng vào kinh tế thế giới.', true],
      ],
      'a) Đúng.\nb) Sai: đoạn tư liệu nêu rõ sức mạnh không còn đo chủ yếu bằng vũ khí mà bằng **kinh tế, KH-CN, giáo dục**.\nc) Đúng.\nd) Đúng.',
      'Ý b dùng từ bẫy đối lập hoàn toàn với câu trích trong đoạn tư liệu — soi lại văn bản ăn ngay điểm!',
    ],
    [
      'Tư liệu gốc · Cách mạng Tháng Tám 1945 & Tuyên ngôn Độc lập',
      'Đọc đoạn tư liệu tóm tắt về tháng 8/1945: *"Chưa đầy nửa tháng kể từ khi lệnh Tổng khởi nghĩa phát đi, chính quyền cách mạng đã về tay nhân dân từ Bắc vào Nam, nổi bật là thắng lợi tại Hà Nội, Huế, Sài Gòn. Ngày 2/9/1945, nước Việt Nam Dân chủ Cộng hòa ra đời trước quốc dân đồng bào và thế giới."*',
      [
        ['Tổng khởi nghĩa tháng Tám năm 1945 diễn ra và giành thắng lợi nhanh chóng trên phạm vi cả nước.', true],
        ['Cách mạng tháng Tám thắng lợi hoàn toàn chỉ nhờ yếu tố khách quan Nhật đầu hàng, không cần quá trình chuẩn bị lực lượng suốt 15 năm của Đảng và nhân dân.', false],
        ['Thắng lợi ở Hà Nội, Huế, Sài Gòn có ý nghĩa quyết định làm tê liệt bộ máy chính quyền tay sai trên toàn quốc.', true],
        ['Cách mạng tháng Tám năm 1945 là cuộc cách mạng giải phóng dân tộc có tính chất dân chủ sâu sắc, chấm dứt vĩnh viễn chế độ quân chủ chuyên chế ở Việt Nam.', true],
      ],
      'a) Đúng.\nb) Sai: nhân tố **quyết định** thắng lợi luôn là nhân tố **chủ quan** (sự lãnh đạo của Đảng và 15 năm chuẩn bị lực lượng của nhân dân)! Bẫy chữ "hoàn toàn chỉ nhờ".\nc) Đúng.\nd) Đúng (vua Bảo Đại thoái vị ngày 30/8/1945).',
      'Cảnh giác cực độ với từ tuyệt đối **"hoàn toàn chỉ nhờ"** ở ý b — nhân tố chủ quan luôn giữ vai trò quyết định!',
    ],
    [
      'Tư liệu gốc · Đường lối Đổi mới Việt Nam từ năm 1986',
      'Đọc đoạn tư liệu tóm tắt về công cuộc Đổi mới: *"Trước tình trạng khủng hoảng kinh tế – xã hội kéo dài giữa thập niên 1980, Đại hội VI (12/1986) xác định phải nhìn thẳng vào sự thật, xóa bỏ cơ chế bao cấp, giải phóng mọi năng lực sản xuất bằng nền kinh tế nhiều thành phần gắn với mở rộng quan hệ kinh tế đối ngoại."*',
      [
        ['Công cuộc Đổi mới ở Việt Nam được khởi xướng trong bối cảnh đất nước đang rơi vào khủng hoảng kinh tế – xã hội nghiêm trọng.', true],
        ['Nội dung cốt lõi của đổi mới kinh tế là xóa bỏ cơ chế bao cấp và phát triển nền kinh tế nhiều thành phần.', true],
        ['Đổi mới đồng nghĩa với việc Việt Nam từ bỏ mục tiêu độc lập dân tộc và chủ nghĩa xã hội.', false],
        ['Thành tựu gần 40 năm Đổi mới khẳng định bài học sống còn: phải lấy dân làm gốc, kết hợp sức mạnh dân tộc với sức mạnh thời đại.', true],
      ],
      'a) Đúng.\nb) Đúng.\nc) Sai: Đổi mới kiên định mục tiêu độc lập dân tộc và CNXH, chỉ đổi mới cơ chế và cách làm cho hiệu quả hơn!\nd) Đúng.',
      'Ý c là bẫy kinh điển của Bộ GD-ĐT về bản chất Đổi mới 1986!',
    ],
    [
      'Tư liệu gốc · Hành trình Đối ngoại & Hội nhập ASEAN',
      'Đọc đoạn tư liệu tóm tắt: *"Từ khi gia nhập ASEAN năm 1995 đến nay, Việt Nam đã đảm nhiệm thành công vai trò Chủ tịch ASEAN các năm 1998, 2010, 2020, tích cực đóng góp xây dựng Hiến chương ASEAN và Cộng đồng ASEAN gắn kết, chủ động thích ứng."*',
      [
        ['Việt Nam là một trong 5 quốc gia sáng lập ASEAN ngay từ năm 1967.', false],
        ['Việt Nam đã nhiều lần đảm nhiệm thành công cương vị Chủ tịch ASEAN, thể hiện vai trò chủ động và trách nhiệm.', true],
        ['Việc Việt Nam gia nhập ASEAN góp phần thúc đẩy quá trình mở rộng ASEAN-5 thành ASEAN-10 (toàn Đông Nam Á).', true],
        ['Hội nhập ASEAN là một trụ cột quan trọng trong đường lối đối ngoại đa phương hóa, đa dạng hóa của Việt Nam thời kì Đổi mới.', true],
      ],
      'a) Sai: Việt Nam gia nhập năm **1995** (thành viên thứ 7), KHÔNG phải 5 nước sáng lập năm 1967!\nb) Đúng.\nc) Đúng.\nd) Đúng.',
      'Bẫy mốc năm ý a: 1967 (5 nước sáng lập) ≠ 1995 (Việt Nam gia nhập)!',
    ],
  ],
  sas: [],
})

// =========================================================================
// 5. ĐỊA LÍ 12 · CUỐI HK1 & THI THỬ TN THPT 2027 (CHUẨN QĐ 764 — KHÔNG DÙNG ATLAT!)
//    28 câu / 50 phút = 18 MCQ (4,5đ) + 4 Đúng/Sai Bảng số liệu (4,0đ) + 6 Trả lời ngắn (1,5đ)
// =========================================================================
const DIA_LI_12_THPT_2027 = buildStandard3PartExam({
  id: 'exam-dia-li-12-thpt-2027-qd764',
  slug: 'dia-li-12-tn-thpt-2027-khong-atlat-qd764',
  title: 'Đề Thi Thử TN THPT 2027 · Môn Địa lí 12 (QĐ 764 · Không Atlat · Đông Nam Bộ Mở Rộng)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'DIA_LI_THPT',
  durationMinutes: 50,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'TN THPT 2027', 'Địa lí Không Atlat', 'Cuối HK1'],
  mcqPoints: 0.25,
  saPoints: 0.25,
  mcqs: [
    ['Vị trí địa lí', 'Việt Nam nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc nên có đặc điểm nào sau đây?', ['Nền nhiệt độ cao, quanh năm có 2 lần Mặt Trời lên thiên đỉnh', 'Có mùa đông băng tuyết trên toàn lãnh thổ', 'Chỉ có 1 mùa mưa duy nhất ở cực Bắc', 'Không chịu ảnh hưởng của gió Tín phong'], 'A', 'Vĩ độ $8^\\circ 34\'\\text{B} \\to 23^\\circ 23\'\\text{B}$ nằm trọn trong vùng nội chí tuyến.', 'Nội chí tuyến → lượng bức xạ lớn, nhiệt độ trung bình năm $> 20^\\circ\\text{C}$!'],
    ['Gió mùa Đông Bắc', 'Tính chất khí hậu đặc trưng của gió mùa Đông Bắc vào nửa sau mùa đông (tháng 2–3) ở ven biển Bắc Bộ là:', ['Lạnh ẩm, có mưa phùn', 'Lạnh khô, trời quang mây', 'Nóng khô như hiệu ứng phơn', 'Bão lớn liên tục'], 'A', 'Nửa sau mùa đông áp cao Xibia lệch Đông đi qua vịnh Bắc Bộ mang hơi ẩm gây mưa phùn.', 'Đầu đông = Lạnh KHÔ · Cuối đông = Lạnh ẨM (mưa phùn)!'],
    ['Phân hóa Bắc – Nam', 'Ranh giới tự nhiên phân chia phần lãnh thổ phía Bắc (có mùa đông lạnh) và phần lãnh thổ phía Nam (cận xích đạo nóng quanh năm) là:', ['Dãy núi Bạch Mã (16°B)', 'Dãy Hoàng Liên Sơn', 'Sông Hồng', 'Dãy Tam Điệp'], 'A', 'Dãy Bạch Mã chắn làm suy yếu mạnh gió mùa Đông Bắc khi đi về phía Nam.', 'Nhớ chắc vĩ tuyến $16^\\circ\\text{B}$ = dãy Bạch Mã!'],
    ['Đai cao thiên nhiên', 'Đai Ôn đới gió mùa trên núi (độ cao $> 2600\\text{ m}$) ở nước ta chỉ xuất hiện tại vùng nào?', ['Vùng núi Tây Bắc (dãy Hoàng Liên Sơn)', 'Tây Nguyên', 'Đông Nam Bộ', 'Vùng núi Đông Bắc'], 'A', 'Chỉ dãy Hoàng Liên Sơn mới có các đỉnh vượt trên $2600\\text{ m}$ (Phan-xi-păng $3143\\text{ m}$).', 'Ôn đới trên núi ($>2600\\text{ m}$) = Duy nhất Hoàng Liên Sơn!'],
    ['Độ cao ranh giới đai nhiệt đới', 'Ranh giới trên của đai nhiệt đới gió mùa ở miền Nam ($900$–$1000\\text{ m}$) cao hơn miền Bắc ($600$–$700\\text{ m}$) chủ yếu do:', ['Miền Nam ở gần Xích đạo hơn, nền nhiệt trung bình năm cao hơn', 'Miền Nam có lượng mưa ít hơn', 'Miền Bắc không có đồi núi', 'Miền Nam chịu gió mùa Đông Bắc mạnh hơn'], 'A', 'Nền nhiệt chân núi miền Nam cao hơn nên phải lên cao hơn mới hạ nhiệt xuống ngưỡng cận nhiệt.', 'Nền nhiệt cao hơn → đai nhiệt đới dâng cao hơn!'],
    ['Chế độ mưa miền Trung', 'Mùa mưa ở Duyên hải miền Trung (Huế – Đà Nẵng) lùi hẳn sang thu – đông (tháng 9–12) chủ yếu do tác động kết hợp của:', ['Gió mùa Đông Bắc, bão, dải hội tụ nhiệt đới và địa hình chắn gió Trường Sơn', 'Chỉ do gió Phơn Tây Nam', 'Do dòng biển lạnh', 'Do sông ngòi ngắn dốc'], 'A', 'Gió Đông Bắc + bão + dải hội tụ gặp bức chắn Trường Sơn gây mưa lớn vào thu – đông.', 'Nhớ từ khóa mưa thu–đông miền Trung: Gió ĐB + Bão + Bức chắn Trường Sơn!'],
    ['Dân cư Việt Nam', 'Vùng có **mật độ dân số cao nhất** cả nước hiện nay là:', ['Đồng bằng sông Hồng', 'Đông Nam Bộ', 'Đồng bằng sông Cửu Long', 'Tây Nguyên'], 'A', 'ĐB sông Hồng $> 1000$ người/$\\text{km}^2$ do lịch sử khai thác lâu đời.', 'Phân biệt: Mật độ dân số cao nhất = ĐBSH · Tỉ lệ dân thành thị cao nhất = Đông Nam Bộ!'],
    ['Đô thị hóa', 'Vùng kinh tế dẫn đầu cả nước về **tỉ lệ dân thành thị** là:', ['Đông Nam Bộ', 'Tây Nguyên', 'Trung du và miền núi Bắc Bộ', 'Bắc Trung Bộ'], 'A', 'Tập trung siêu đô thị TP.HCM – Bình Dương – Bà Rịa Vũng Tàu với tỉ lệ đô thị hóa $> 66\\%$.', 'Đông Nam Bộ số 1 về đô thị hóa!'],
    ['Chuyển dịch công nghiệp', 'Ngành công nghiệp hiện đóng góp kim ngạch xuất khẩu lớn nhất cho nền kinh tế Việt Nam là:', ['Sản xuất sản phẩm điện tử, máy vi tính và linh kiện', 'Khai thác than đá', 'Khai thác quặng sắt', 'Sản xuất gạch ngói'], 'A', 'Việt Nam trở thành cứ điểm sản xuất điện tử – bán dẫn quan trọng của khu vực.', 'Công nghiệp chế biến, chế tạo công nghệ cao đang dẫn dắt tăng trưởng!'],
    ['Năng lượng sạch', 'Bùng nổ điện mặt trời và điện gió những năm gần đây tập trung mạnh nhất ở vùng nào?', ['Duyên hải Nam Trung Bộ và Tây Nguyên', 'Đồng bằng sông Hồng', 'Trung du miền núi phía Bắc', 'Vùng núi cao Tây Bắc'], 'A', 'Bức xạ nắng lớn quanh năm và tốc độ gió ổn định ở Ninh Thuận, Bình Thuận, Đắk Lắk, Bạc Liêu.', 'Nắng + Gió mạnh nhất = Duyên hải Nam Trung Bộ!'],
    ['Giao thông vận tải', 'Loại hình giao thông vận tải có cự li vận chuyển hàng hóa trung bình dài nhất nước ta là:', ['Đường biển', 'Đường bộ', 'Đường thủy nội địa', 'Đường ống'], 'A', 'Chuyên chở tuyến Bắc – Nam và xuất nhập khẩu quốc tế.', 'Khối lượng lớn nhất = Đường bộ · Cự li dài nhất = Đường biển!'],
    ['Trung du MN Bắc Bộ', 'Thế mạnh kinh tế nổi bật bậc nhất về năng lượng của Trung du và miền núi Bắc Bộ là:', ['Thủy điện (hệ thống sông Hồng – sông Đà với nhà máy Sơn La, Hòa Bình)', 'Khai thác dầu khí ngoài khơi', 'Điện mặt trời quy mô lớn', 'Điện thủy triều'], 'A', 'Địa hình dốc và lưu lượng nước sông Đà lớn tập trung trữ năng thủy điện lớn nhất nước.', 'TDMNBB = Thủy điện (Sơn La, Hòa Bình) + Chè + Khoáng sản!'],
    ['Bắc Trung Bộ', 'Phát triển các tuyến đường ngang Đông – Tây (QL7, QL8, QL9) ở Bắc Trung Bộ có ý nghĩa hàng đầu là:', ['Mở rộng giao thương với Lào, Đông Bắc Thái Lan và phát huy thế mạnh cảng biển', 'Chỉ phục vụ vận chuyển lúa nội tỉnh', 'Giảm ảnh hưởng gió Phơn', 'Ngăn lũ lụt hoàn toàn'], 'A', 'Gắn kết Hành lang kinh tế Đông – Tây ra Biển Đông.', 'Bắc Trung Bộ = Nông–Lâm–Ngư liên hoàn + Đường ngang Đông–Tây!'],
    ['Tây Nguyên', 'Hạn chế tự nhiên lớn nhất đối với sản xuất cây công nghiệp lâu năm (cà phê, hồ tiêu) ở Tây Nguyên là:', ['Mùa khô kéo dài sâu sắc gây thiếu nước tưới nghiêm trọng', 'Mùa đông rét đậm có tuyết', 'Xâm nhập mặn từ biển', 'Lũ lụt quanh năm'], 'A', 'Cần chú trọng hồ thủy lợi và bảo vệ rừng đầu nguồn giữ mực nước ngầm.', 'Tây Nguyên = Duy nhất không giáp biển + Đất ba-dan + Mùa khô sâu sắc!'],
    ['Đông Nam Bộ Mở Rộng', 'Việc liên kết đồng bộ TP.HCM – Bình Dương – Bà Rịa Vũng Tàu trong không gian siêu đô thị Đông Nam Bộ mới phát huy tối đa sức mạnh cộng hưởng nào?', ['Trung tâm Tài chính – Công nghệ cao (TP.HCM) + Chuỗi KCN sản xuất (Bình Dương) + Cảng nước sâu Cái Mép – Thị Vải & Dầu khí (BR-VT)', 'Chỉ mở rộng diện tích trồng lúa nước', 'Xóa bỏ hoàn toàn công nghiệp chế tạo', 'Đóng cửa cảng biển quốc tế'], 'A', 'Khơi thông toàn bộ chuỗi cung ứng từ tài chính – R&D – sản xuất đến xuất khẩu trực tiếp đi Âu–Mỹ.', 'Trục vàng 3 cực Đông Nam Bộ mở rộng: Tài chính – Công nghiệp – Cảng nước sâu!'],
    ['Đồng bằng sông Cửu Long', 'Giải pháp trọng tâm hàng đầu để Đồng bằng sông Cửu Long thích ứng bền vững với hạn hán và xâm nhập mặn là:', ['Chuyển đổi cơ cấu nông nghiệp thuận thiên (lúa – tôm, giống chịu mặn) kết hợp công trình kiểm soát mặn – trữ ngọt', 'Đắp đê ngăn tuyệt đối nước biển và bỏ nuôi trồng thủy sản', 'Phá toàn bộ rừng ngập mặn ven biển', 'Chuyển toàn bộ sang khai thác than đá'], 'A', 'Tinh thần Nghị quyết 120/NQ-CP: sống chung hài hòa và phát triển thuận thiên.', 'Từ khóa ĐBSCL: **Thuận thiên + Thích ứng xâm nhập mặn**!'],
    ['Biển đảo Việt Nam', 'Huyện đảo nào sau đây của vùng biển phía Nam có vị trí chiến lược về quốc phòng và du lịch sinh thái – lịch sử trực thuộc không gian TP.HCM mở rộng?', ['Côn Đảo', 'Cát Bà', 'Bạch Long Vĩ', 'Lý Sơn'], 'A', 'Côn Đảo (trước thuộc BR-VT) nay nằm trong không gian biển đảo TP.HCM mở rộng.', 'Đề Địa TP.HCM rất chú ý vùng biển Cần Giờ – Vũng Tàu – Côn Đảo!'],
    ['Kĩ năng chọn Biểu đồ', 'Để thể hiện **sự chuyển dịch cơ cấu GDP** phân theo khu vực kinh tế của Việt Nam qua 5 mốc năm (2010, 2015, 2018, 2021, 2025), biểu đồ thích hợp nhất là:', ['Biểu đồ Miền', 'Biểu đồ Tròn', 'Biểu đồ Đường', 'Biểu đồ Cột đơn'], 'A', 'Chuyển dịch cơ cấu (%) từ $4$ mốc năm trở lên luôn chọn **Biểu đồ Miền**.', 'Thần chú: Cơ cấu 1–3 năm → Tròn · Cơ cấu $\\ge 4$ năm → Miền · Tốc độ tăng trưởng → Đường!'],
  ],
  tfs: [
    [
      'Bảng số liệu · Khí hậu 2 miền (Hà Nội vs TP.HCM)',
      'Cho bảng số liệu khí tượng trung bình nhiều năm của trạm Hà Nội ($21^\\circ\\text{B}$) và trạm TP.HCM ($10^\\circ 47\'\\text{B}$):',
      [
        ['Nhiệt độ trung bình năm của TP.HCM cao hơn Hà Nội $3{,}6^\\circ\\text{C}$.', true],
        ['Biên độ nhiệt độ năm của Hà Nội nhỏ hơn TP.HCM.', false],
        ['Tháng lạnh nhất ở Hà Nội dưới $18^\\circ\\text{C}$ do tác động mạnh của gió mùa Đông Bắc.', true],
        ['Sự khác biệt lớn về biên độ nhiệt năm giữa hai trạm là bằng chứng tiêu biểu của quy luật phân hóa thiên nhiên theo chiều Bắc – Nam.', true],
      ],
      'a) Đúng: $27{,}1 - 23{,}5 = 3{,}6^\\circ\\text{C}$.\nb) Sai: $A_{\\text{HN}} = 28{,}9 - 16{,}4 = 12{,}5^\\circ\\text{C} \\gg A_{\\text{HCM}} = 28{,}9 - 25{,}7 = 3{,}2^\\circ\\text{C}$.\nc) Đúng.\nd) Đúng.',
      'Tính ngay biên độ nhiệt $t_{\\max} - t_{\\min}$ trước khi đánh dấu Đúng/Sai!',
      {
        headers: ['Trạm khí tượng', 'TB năm (°C)', 'Tháng cao nhất (°C)', 'Tháng thấp nhất (°C)', 'Lượng mưa năm (mm)'],
        rows: [
          ['Hà Nội', '23,5', '28,9', '16,4', '1676'],
          ['TP. Hồ Chí Minh', '27,1', '28,9', '25,7', '1931'],
        ],
      },
    ],
    [
      'Bảng số liệu · Sản lượng Thủy sản Việt Nam (2015–2024)',
      'Cho bảng số liệu sản lượng thủy sản nước ta (đơn vị: triệu tấn):',
      [
        ['Tổng sản lượng thủy sản nước ta năm 2024 tăng gấp hơn $1{,}4$ lần so với năm 2015.', true],
        ['Giai đoạn 2015–2024, sản lượng nuôi trồng luôn lớn hơn sản lượng khai thác.', true],
        ['Tỉ trọng thủy sản nuôi trồng trong tổng sản lượng có xu hướng giảm liên tục từ 2015 đến 2024.', false],
        ['Đồng bằng sông Cửu Long là vùng dẫn đầu cả nước về sản lượng thủy sản nuôi trồng nhờ diện tích mặt nước rộng và nguồn giống – chế biến phát triển.', true],
      ],
      'a) Đúng: $9{,}6 / 6{,}6 = 1{,}45 > 1{,}4$.\nb) Đúng: $3{,}5 > 3{,}1$ (2015) và $5{,}7 > 3{,}9$ (2024).\nc) Sai: tỉ trọng nuôi trồng tăng từ $53{,}0\\%$ lên $59{,}4\\%$!\nd) Đúng.',
      'Tính tỉ trọng đầu kì và cuối kì: $3{,}5/6{,}6 = 53\\%$ vs $5{,}7/9{,}6 = 59{,}4\\%$ → tăng rõ rệt!',
      {
        headers: ['Năm', 'Tổng sản lượng (triệu tấn)', 'Khai thác (triệu tấn)', 'Nuôi trồng (triệu tấn)'],
        rows: [
          ['2015', '6,6', '3,1', '3,5'],
          ['2020', '8,5', '3,9', '4,6'],
          ['2024', '9,6', '3,9', '5,7'],
        ],
      },
    ],
    [
      'Phân tích Đông Nam Bộ Mở Rộng (TP.HCM – Bình Dương – BR-VT)',
      'Đọc thông tin sau: *"Đông Nam Bộ giữ vai trò đầu tàu kinh tế quốc gia. Không gian phát triển hợp nhất TP.HCM – Bình Dương – Bà Rịa Vũng Tàu giúp đồng bộ hóa hệ thống tài chính – dịch vụ chất lượng cao, chuỗi khu công nghiệp chế biến chế tạo hiện đại và cụm cảng nước sâu Cái Mép – Thị Vải kết nối trực tiếp tuyến hàng hải quốc tế."*',
      [
        ['Đông Nam Bộ có tỉ trọng ngành công nghiệp – xây dựng và dịch vụ rất cao trong cơ cấu GRDP.', true],
        ['Sự hợp nhất không gian phát triển tạo điều kiện tối ưu hóa kết nối logistics giữa các KCN Bình Dương với cụm cảng nước sâu Cái Mép – Thị Vải.', true],
        ['Đông Nam Bộ là vùng sản xuất lúa gạo lớn nhất cả nước, chiếm hơn 50% sản lượng lúa quốc gia.', false],
        ['Phát triển giao thông liên vùng (Vành đai 3, Vành đai 4, Sân bay Long Thành) là giải pháp đột phá tháo gỡ điểm nghẽn hạ tầng cho toàn vùng.', true],
      ],
      'a) Đúng.\nb) Đúng.\nc) Sai: Vựa lúa $>50\\%$ sản lượng cả nước là **Đồng bằng sông Cửu Long**, không phải Đông Nam Bộ!\nd) Đúng.',
      'Cẩn thận bẫy ý c đánh tráo thế mạnh giữa Đông Nam Bộ (Công nghiệp–Dịch vụ) và ĐBSCL (Lúa gạo–Thủy sản)!',
    ],
    [
      'Xuất nhập khẩu hàng hóa Việt Nam (2020–2024)',
      'Cho bảng số liệu kim ngạch xuất nhập khẩu Việt Nam (đơn vị: tỉ USD):',
      [
        ['Trong cả hai năm 2020 và 2024, Việt Nam đều đạt trạng thái xuất siêu.', true],
        ['Tổng kim ngạch xuất nhập khẩu năm 2024 đạt $786{,}2$ tỉ USD.', true],
        ['Cán cân xuất nhập khẩu năm 2024 đạt giá trị lớn hơn năm 2020.', true],
        ['Năm 2024, tỉ trọng giá trị nhập khẩu lớn hơn giá trị xuất khẩu.', false],
      ],
      'a) Đúng: $282{,}6 > 262{,}7$ và $405{,}5 > 380{,}7$.\nb) Đúng: $405{,}5 + 380{,}7 = 786{,}2$ tỉ USD.\nc) Đúng: $24{,}8 > 19{,}9$ tỉ USD.\nd) Sai: Xuất khẩu ($405{,}5$) $>$ Nhập khẩu ($380{,}7$) nên tỉ trọng XK $>$ NK.',
      'Kiểm tra nhanh cả Tổng ($+$) và Cán cân ($-$)!',
      {
        headers: ['Năm', 'Xuất khẩu (tỉ USD)', 'Nhập khẩu (tỉ USD)'],
        rows: [
          ['2020', '282,6', '262,7'],
          ['2024', '405,5', '380,7'],
        ],
      },
    ],
  ],
  sas: [
    ['Tính mật độ dân số', 'Năm 2024, Việt Nam có diện tích $331\\,344\\text{ km}^2$ và dân số $101{,}1$ triệu người. Tính mật độ dân số trung bình (đơn vị: **người/$\\text{km}^2$**, làm tròn hàng đơn vị).', '305', 305, '$D = \\dfrac{101\\,100\\,000}{331\\,344} \\approx \\mathbf{305}$ người/$\\text{km}^2$.', 'Đổi triệu người ra người rồi chia thẳng diện tích!'],
    ['Tính biên độ nhiệt năm', 'Trạm Hà Nội có tháng nóng nhất $28{,}9^\\circ\\text{C}$, tháng lạnh nhất $16{,}4^\\circ\\text{C}$. Biên độ nhiệt năm của Hà Nội là bao nhiêu **°C**?', '12.5', 12.5, '$A = 28{,}9 - 16{,}4 = \\mathbf{12{,}5^\\circ\\text{C}}$.', 'Nhiệt độ cao nhất trừ thấp nhất!'],
    ['Tính cán cân xuất nhập khẩu', 'Năm 2024 Việt Nam xuất khẩu $405{,}5$ tỉ USD và nhập khẩu $380{,}7$ tỉ USD. Cán cân xuất nhập khẩu đạt bao nhiêu **tỉ USD**?', '24.8', 24.8, '$405{,}5 - 380{,}7 = \\mathbf{24{,}8}$ tỉ USD.', 'Cán cân = Xuất khẩu − Nhập khẩu!'],
    ['Tính năng suất lúa', 'Một năm cả nước gieo trồng $7{,}1$ triệu ha lúa, thu hoạch sản lượng $43{,}452$ triệu tấn. Tính năng suất lúa trung bình (đơn vị: **tạ/ha**, làm tròn 1 chữ số thập phân).', '61.2', 61.2, '$\\text{Năng suất} = \\dfrac{43{,}452 \\times 10}{7{,}1} = \\mathbf{61{,}2}$ tạ/ha.', 'Luôn nhân $10$ đổi tấn sang tạ!'],
    ['Tính cự li vận chuyển TB', 'Vận tải đường biển nước ta vận chuyển $110$ triệu tấn hàng hóa với khối lượng luân chuyển $220$ tỉ tấn.km. Cự li vận chuyển trung bình bằng bao nhiêu **km**?', '2000', 2000, '$\\bar{l} = \\dfrac{220 \\times 1000}{110} = \\mathbf{2000\\text{ km}}$.', 'Tỉ tấn.km chia triệu tấn nhớ nhân $1000$!'],
    ['Tính tỉ trọng thủy sản nuôi trồng', 'Theo bảng Câu 20, năm 2024 nuôi trồng đạt $5{,}7$ triệu tấn trong tổng $9{,}6$ triệu tấn thủy sản. Tỉ trọng nuôi trồng đạt bao nhiêu **%** (làm tròn 1 chữ số thập phân)?', '59.4', 59.4, '$\\dfrac{5{,}7}{9{,}6}\\times 100\\% = 59{,}375\\% \\approx \\mathbf{59{,}4\\%}$.', 'Làm tròn đúng 1 chữ số thập phân theo quy ước đề QĐ 764!'],
  ],
})

// =========================================================================
// 6. TOÁN 9 · CUỐI HK1 SỞ GD-ĐT TP.HCM MỞ RỘNG (ĐỀ 01 & ĐỀ 02 — CẦU NỐI KHÓ CHO HCM · BD · BR-VT)
// =========================================================================
const TOAN_9_CK1_HCM_MERGED_01: ExamDefinition = {
  id: 'exam-toan9-ck1-hcm-merged-01',
  slug: 'toan9-ck1-so-hcm-mo-rong-de-01',
  title: 'Đề Cuối HK1 Toán 9 · Sở GD-ĐT TP.HCM Mở Rộng (Đề 01 · Toán Thực tế & Hình học KV HCM–BD–BR-VT)',
  preset: 'PERIODIC_7991',
  grade: 9,
  subjectCode: 'TOAN_THCS',
  schoolYear: '2026-2027',
  durationMinutes: 90,
  totalScore: 10,
  hcmContextTags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Toán 9 Thực tế nặng', 'Đề Thầy Hịp'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1 (6 câu · 3,0đ)', questionType: 'MCQ', questionCount: 6, pointsPerQuestion: 0.5, totalPoints: 3.0, scoringNote: '0,5đ / câu' },
    { sectionIndex: 2, title: 'Phần II · Đúng / Sai lũy tiến (2 câu · 2,0đ)', questionType: 'TRUE_FALSE', questionCount: 2, pointsPerQuestion: 1.0, totalPoints: 2.0, scoringNote: 'Chấm lũy tiến' },
    { sectionIndex: 3, title: 'Phần III · Toán Thực tế & Hình học Trả lời ngắn (5 câu · 5,0đ)', questionType: 'SHORT_ANSWER', questionCount: 5, pointsPerQuestion: 1.0, totalPoints: 5.0, scoringNote: '1,0đ / bài · Tự động chấm' },
  ],
  questions: [
    {
      id: 't9-m1-q1', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 1, sectionLabel: 'Phần I · Trắc nghiệm (0,5đ)', questionOrder: 1, questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Căn bậc hai & Hằng đẳng thức',
      promptMd: 'Giá trị của biểu thức $A = \\sqrt{(2 - \\sqrt{5})^2} + \\sqrt{5}$ bằng:',
      options: [{ key: 'A', textMd: '$2\\sqrt{5} - 2$' }, { key: 'B', textMd: '$2$' }, { key: 'C', textMd: '$-2$' }, { key: 'D', textMd: '$2 - 2\\sqrt{5}$' }],
      correctAnswer: { key: 'A' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
      solutionMd: 'Vì $2 = \\sqrt{4} < \\sqrt{5}$ nên $2 - \\sqrt{5} < 0$. Do đó $\\sqrt{(2-\\sqrt{5})^2} = |2 - \\sqrt{5}| = \\sqrt{5} - 2$. Suy ra $A = \\sqrt{5} - 2 + \\sqrt{5} = 2\\sqrt{5} - 2$.',
      quickTipMd: 'Bẫy chí tử HK1 Lớp 9: $\\sqrt{X^2} = |X|$, phải xét dấu trước khi bỏ dấu trị tuyệt đối!',
    },
    {
      id: 't9-m1-q2', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 1, sectionLabel: 'Phần I · Trắc nghiệm (0,5đ)', questionOrder: 2, questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Bất phương trình bậc nhất',
      promptMd: 'Nghiệm của bất phương trình $3 - 2x \\le 7$ là:',
      options: [{ key: 'A', textMd: '$x \\ge -2$' }, { key: 'B', textMd: '$x \\le -2$' }, { key: 'C', textMd: '$x \\ge 2$' }, { key: 'D', textMd: '$x \\le -5$' }],
      correctAnswer: { key: 'A' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
      solutionMd: '$-2x \\le 4 \\Leftrightarrow x \\ge -2$ (chia hai vế cho số âm $-2$ phải ĐỔI CHIỀU bất phương trình!).',
      quickTipMd: 'Chia số âm mà quên đảo chiều là mất ngay 0,5đ!',
    },
    {
      id: 't9-m1-q3', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 1, sectionLabel: 'Phần I · Trắc nghiệm (0,5đ)', questionOrder: 3, questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Hệ phương trình bậc nhất',
      promptMd: 'Hệ phương trình $\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}$ có nghiệm $(x; y)$ là:',
      options: [{ key: 'A', textMd: '$(3; 1)$' }, { key: 'B', textMd: '$(1; 3)$' }, { key: 'C', textMd: '$(4; -1)$' }, { key: 'D', textMd: '$(2; 3)$' }],
      correctAnswer: { key: 'A' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
      solutionMd: 'Cộng 2 phương trình: $3x = 9 \\Rightarrow x = 3 \\Rightarrow y = 1$.',
      quickTipMd: 'Cộng vế theo vế khử ngay $y$ trong 3 giây!',
    },
    {
      id: 't9-m1-q4', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 1, sectionLabel: 'Phần I · Trắc nghiệm (0,5đ)', questionOrder: 4, questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Tỉ số lượng giác góc nhọn',
      promptMd: 'Cho $\\triangle ABC$ vuông tại $A$ có $AB = 6\\text{ cm}, BC = 10\\text{ cm}$. Giá trị $\\sin C$ bằng:',
      options: [{ key: 'A', textMd: '$0{,}6$' }, { key: 'B', textMd: '$0{,}8$' }, { key: 'C', textMd: '$0{,}75$' }, { key: 'D', textMd: '$1{,}25$' }],
      correctAnswer: { key: 'A' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
      solutionMd: '$\\sin C = \\dfrac{\\text{đối}}{\\text{huyền}} = \\dfrac{AB}{BC} = \\dfrac{6}{10} = 0{,}6$.',
      quickTipMd: 'Sin đi học (đối/huyền) · Cos không hư (kề/huyền)!',
    },
    {
      id: 't9-m1-q5', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 1, sectionLabel: 'Phần I · Trắc nghiệm (0,5đ)', questionOrder: 5, questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Diện tích hình quạt tròn',
      promptMd: 'Hình quạt tròn bán kính $R = 6\\text{ cm}$, góc ở tâm $n = 60^\\circ$ có diện tích bằng:',
      options: [{ key: 'A', textMd: '$6\\pi\\text{ cm}^2$' }, { key: 'B', textMd: '$2\\pi\\text{ cm}^2$' }, { key: 'C', textMd: '$36\\pi\\text{ cm}^2$' }, { key: 'D', textMd: '$12\\pi\\text{ cm}^2$' }],
      correctAnswer: { key: 'A' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
      solutionMd: '$S_q = \\dfrac{\\pi R^2 n}{360} = \\dfrac{\\pi \\cdot 36 \\cdot 60}{360} = 6\\pi\\text{ cm}^2$.',
      quickTipMd: '$60^\\circ$ là $1/6$ hình tròn $\\implies S_q = \\pi R^2 / 6$!',
    },
    {
      id: 't9-m1-q6', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 1, sectionLabel: 'Phần I · Trắc nghiệm (0,5đ)', questionOrder: 6, questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Hai đường tròn tiếp xúc',
      promptMd: 'Hai đường tròn $(O; 7\\text{ cm})$ và $(O\'; 3\\text{ cm})$ có khoảng cách tâm $OO\' = 4\\text{ cm}$. Vị trí tương đối của hai đường tròn là:',
      options: [{ key: 'A', textMd: 'Tiếp xúc trong' }, { key: 'B', textMd: 'Tiếp xúc ngoài' }, { key: 'C', textMd: 'Cắt nhau' }, { key: 'D', textMd: 'Đựng nhau' }],
      correctAnswer: { key: 'A' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
      solutionMd: 'Vì $OO\' = 4 = 7 - 3 = R - r$ nên hai đường tròn **tiếp xúc trong**.',
      quickTipMd: '$d = R + r$: tiếp xúc ngoài · $d = R - r$: tiếp xúc trong!',
    },
    {
      id: 't9-m1-q7', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 2, sectionLabel: 'Phần II · Đúng / Sai lũy tiến (1,0đ)', questionOrder: 7, questionType: 'TRUE_FALSE', cognitiveLevel: 'VAN_DUNG', topicTag: 'Toán thực tế VAT & Khuyến mãi 2 tầng',
      promptMd: 'Một siêu thị điện máy tại TP.HCM niêm yết giá 1 máy lọc không khí là $4\\,000\\,000$ đồng. Dịp cuối năm siêu thị giảm $15\\%$ giá niêm yết; khách có thẻ thành viên được giảm tiếp $10\\%$ trên giá đã giảm (chưa tính $8\\%$ thuế VAT cộng thêm ở bước thanh toán cuối). Xét tính Đúng/Sai:',
      options: [
        { key: 'a', textMd: 'Sau lần giảm đầu tiên $15\\%$, giá máy là $3\\,400\\,000$ đồng.' },
        { key: 'b', textMd: 'Tổng tỉ lệ giảm giá cho khách có thẻ thành viên bằng đúng $25\\%$ giá niêm yết.' },
        { key: 'c', textMd: 'Giá sau 2 lần giảm (trước VAT) cho khách có thẻ thành viên là $3\\,060\\,000$ đồng.' },
        { key: 'd', textMd: 'Số tiền thực tế khách có thẻ thành viên phải trả sau khi cộng $8\\%$ VAT là $3\\,304\\,800$ đồng.' },
      ],
      correctAnswer: { a: true, b: false, c: true, d: true }, maxScore: 1.0, scoringRule: TF_RULE,
      solutionMd: 'a) Đúng: $4\\,000\\,000 \\times 0{,}85 = 3\\,400\\,000$đ.\nb) Sai: giảm chồng $15\\%$ rồi $10\\%$ tương đương $1 - 0{,}85\\times 0{,}90 = 23{,}5\\% \\neq 25\\%$!\nc) Đúng: $3\\,400\\,000 \\times 0{,}90 = 3\\,060\\,000$đ.\nd) Đúng: $3\\,060\\,000 \\times 1{,}08 = 3\\,304\\,800$đ.',
      quickTipMd: 'Bẫy siêu kinh điển đề Sở TP.HCM khiến nhiều bạn Bình Dương – BR-VT mất điểm: giảm $15\\%$ rồi giảm $10\\%$ KHÔNG PHẢI giảm $25\\%$ mà phải **nhân nối tiếp $0{,}85 \\times 0{,}90$**!',
    },
    {
      id: 't9-m1-q8', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 2, sectionLabel: 'Phần II · Đúng / Sai lũy tiến (1,0đ)', questionOrder: 8, questionType: 'TRUE_FALSE', cognitiveLevel: 'VAN_DUNG', topicTag: 'Tiếp tuyến đường tròn',
      promptMd: 'Từ điểm $M$ ở ngoài đường tròn $(O; R = 6\\text{ cm})$ với $OM = 12\\text{ cm}$, kẻ hai tiếp tuyến $MA, MB$ ($A, B$ là tiếp điểm). Gọi $H$ là giao điểm của $OM$ và $AB$.',
      options: [
        { key: 'a', textMd: 'Độ dài tiếp tuyến $MA = 6\\sqrt{3}\\text{ cm}$.' },
        { key: 'b', textMd: 'Số đo góc $\\widehat{AMB} = 60^\\circ$.' },
        { key: 'c', textMd: 'Độ dài đoạn $OH = 3\\text{ cm}$.' },
        { key: 'd', textMd: 'Diện tích tam giác $MAB$ bằng $27\\sqrt{3}\\text{ cm}^2$.' },
      ],
      correctAnswer: { a: true, b: true, c: true, d: true }, maxScore: 1.0, scoringRule: TF_RULE,
      solutionMd: 'a) Đúng: $MA = \\sqrt{12^2 - 6^2} = 6\\sqrt{3}$.\nb) Đúng: $\\sin\\widehat{AMO} = 6/12 = 1/2 \\Rightarrow \\widehat{AMO} = 30^\\circ \\Rightarrow \\widehat{AMB} = 60^\\circ$.\nc) Đúng: $OA^2 = OH\\cdot OM \\Rightarrow OH = 36/12 = 3\\text{ cm}$.\nd) Đúng: $\\triangle MAB$ đều cạnh $6\\sqrt{3} \\implies S = \\dfrac{(6\\sqrt{3})^2\\sqrt{3}}{4} = 27\\sqrt{3}\\text{ cm}^2$.',
      quickTipMd: 'Thấy $OM = 2R$: lập tức nhớ $\\widehat{AMB} = 60^\\circ$ và $\\triangle MAB$ ĐỀU!',
    },
    {
      id: 't9-m1-q9', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 3, sectionLabel: 'Phần III · Toán Thực tế (1,0đ)', questionOrder: 9, questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hệ PT năng suất KCN',
      promptMd: 'Theo kế hoạch, hai tổ sản xuất tại KCN Mỹ Phước (Bình Dương) phải làm chung $700$ sản phẩm. Do cải tiến kĩ thuật, tổ I vượt mức $15\\%$ và tổ II vượt mức $20\\%$ nên cả hai tổ làm được $820$ sản phẩm. Hỏi theo kế hoạch **tổ I** phải làm bao nhiêu sản phẩm?',
      correctAnswer: { accepted: ['400'], numericValue: 400, tolerance: 0.01 }, maxScore: 1.0, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 1.0, tolerance: 0.01 },
      solutionMd: 'Gọi $x, y$ là số SP kế hoạch ($x, y > 0$): $\\begin{cases} x + y = 700 \\\\ 1{,}15x + 1{,}2y = 820 \\end{cases} \\Leftrightarrow \\begin{cases} x + y = 700 \\\\ 0{,}15x + 0{,}2y = 120 \\end{cases} \\implies x = \\mathbf{400},\\; y = 300$.',
      quickTipMd: 'Viết phương trình thứ 2 theo **phần vượt mức** ($0{,}15x + 0{,}2y = 820 - 700 = 120$) nhanh hơn và tránh sai số lớn!',
    },
    {
      id: 't9-m1-q10', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 3, sectionLabel: 'Phần III · Toán Thực tế (1,0đ)', questionOrder: 10, questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Lượng giác 2 góc nâng (Hải đăng Vũng Tàu)',
      promptMd: 'Hai tàu cá $A$ và $B$ thẳng hàng với chân ngọn hải đăng Vũng Tàu $H$ ($A, B$ cùng phía so với $H$, $AB = 100\\text{ m}$). Từ tàu $A$ (xa hơn) nhìn đỉnh hải đăng $C$ dưới góc nâng $30^\\circ$, từ tàu $B$ (gần hơn) nhìn đỉnh $C$ dưới góc nâng $45^\\circ$. Tính chiều cao $CH$ của ngọn hải đăng (đơn vị: **mét**, làm tròn 1 chữ số thập phân).',
      correctAnswer: { accepted: ['136.6', '136,6'], numericValue: 136.6, tolerance: 0.1 }, maxScore: 1.0, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 1.0, tolerance: 0.1 },
      solutionMd: 'Đặt $h = CH$. Ta có $BH = h\\cot 45^\\circ = h$ và $AH = h\\cot 30^\\circ = h\\sqrt{3}$.\nSuy ra $AB = AH - BH = h(\\sqrt{3} - 1) = 100 \\implies h = \\dfrac{100}{\\sqrt{3} - 1} = 50(\\sqrt{3} + 1) \\approx \\mathbf{136{,}6\\text{ m}}$.',
      quickTipMd: 'Công thức tủ 2 góc nâng cùng phía: **$h = \\dfrac{AB}{\\cot\\alpha - \\cot\\beta}$** (bấm 1 phát ra ngay)!',
    },
    {
      id: 't9-m1-q11', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 3, sectionLabel: 'Phần III · Toán Thực tế (1,0đ)', questionOrder: 11, questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Bất phương trình tiền taxi lũy tiến',
      promptMd: 'Hãng taxi điện tại TP.HCM tính cước: giá mở cửa cho $1\\text{ km}$ đầu tiên là $20\\,000$ đồng; từ km thứ $2$ trở đi mỗi km giá $14\\,000$ đồng. Với số tiền tối đa $160\\,000$ đồng, hành khách đi được tối đa bao nhiêu **km**?',
      correctAnswer: { accepted: ['11'], numericValue: 11, tolerance: 0.01 }, maxScore: 1.0, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 1.0, tolerance: 0.01 },
      solutionMd: 'Gọi quãng đường là $x$ (km, $x \\ge 1$). Tiền cước: $20\\,000 + 14\\,000(x - 1) \\le 160\\,000 \\Leftrightarrow 14\\,000(x - 1) \\le 140\\,000 \\Leftrightarrow x - 1 \\le 10 \\Leftrightarrow x \\le \\mathbf{11\\text{ km}}$.',
      quickTipMd: 'Bẫy cực nhiều bạn dính: nhân $14\\,000\\cdot x$ mà QUÊN trừ $1\\text{ km}$ mở cửa $\\to$ luôn phải là $(x - 1)$!',
    },
    {
      id: 't9-m1-q12', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 3, sectionLabel: 'Phần III · Hình học thực tế (1,0đ)', questionOrder: 12, questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hình vành khuyên (Bồn hoa công viên)',
      promptMd: 'Một bồn hoa tròn ở công viên có bán kính $R_1 = 5\\text{ m}$, xung quanh làm một lối đi lát gạch dạng hình vành khuyên rộng $2\\text{ m}$ (bán kính ngoài $R_2 = 7\\text{ m}$). Tính diện tích lối đi lát gạch (lấy $\\pi \\approx 3{,}14$, đơn vị: **$\\text{m}^2$**, làm tròn 2 chữ số thập phân).',
      correctAnswer: { accepted: ['75.36', '75,36'], numericValue: 75.36, tolerance: 0.05 }, maxScore: 1.0, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 1.0, tolerance: 0.05 },
      solutionMd: '$S_{\\text{vành khuyên}} = \\pi(R_2^2 - R_1^2) = 3{,}14\\cdot (49 - 25) = 3{,}14\\cdot 24 = \\mathbf{75{,}36\\text{ m}^2}$.',
      quickTipMd: 'Dùng hằng đẳng thức $R_2^2 - R_1^2 = (7-5)(7+5) = 24$ tính nhẩm siêu gọn!',
    },
    {
      id: 't9-m1-q13', examId: 'exam-toan9-ck1-hcm-merged-01', sectionIndex: 3, sectionLabel: 'Phần III · Cực trị & Hình học (1,0đ)', questionOrder: 13, questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Căn thức & Rút gọn',
      promptMd: 'Tìm giá trị nhỏ nhất của biểu thức $P = x + \\dfrac{9}{x - 2}$ với $x > 2$.',
      correctAnswer: { accepted: ['8'], numericValue: 8, tolerance: 0.01 }, maxScore: 1.0, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 1.0, tolerance: 0.01 },
      solutionMd: 'Tách $P = (x - 2) + \\dfrac{9}{x - 2} + 2$. Vì $x - 2 > 0$, áp dụng BĐT Cauchy: $(x - 2) + \\dfrac{9}{x - 2} \\ge 2\\sqrt{9} = 6 \\implies P \\ge 6 + 2 = \\mathbf{8}$ (đạt khi $x = 5$).',
      quickTipMd: 'Thấy mẫu là $(x - 2)$ thì phải thêm bớt $-2$ và $+2$ ở tử để triệt tiêu đúng $(x - 2)$ khi dùng Cauchy!',
    },
  ],
}

// =========================================================================
// 7. CÁC ĐỀ CUỐI HK1 & HK2 ĐA MÔN LỚP 9 & 12 — SỞ GD-ĐT TP.HCM MỞ RỘNG (GỒM LÝ 12, HÓA 12, SINH 12, ANH 12, VĂN 12, SỬ 12 HK1, ĐỊA 12 HK1, TOÁN 9 HK1 ĐỀ 2, TOÁN 9 TS10 MỞ RỘNG, KHTN 9, ANH 9, SỬ-ĐỊA 9)
// =========================================================================
const VAT_LI_12_CK1_HCM = buildStandard3PartExam({
  id: 'exam-vatli12-ck1-hcm-merged',
  slug: 'vat-li-12-ck1-so-hcm-mo-rong-2026',
  title: 'Đề Cuối HK1 Vật lí 12 · Sở GD-ĐT TP.HCM Mở Rộng (Vật lí Nhiệt & Khí lí tưởng · 18+4+6)',
  preset: 'PERIODIC_7991',
  grade: 12,
  subjectCode: 'VAT_LI_THPT',
  durationMinutes: 50,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Vật lí Nhiệt · Khí lí tưởng', 'Đề Thầy Hịp'],
  mcqPoints: 0.5,
  saPoints: 0.5,
  mcqs: [
    ['Nội năng & Nguyên lí I NĐLH', 'Truyền cho khối khí nhiệt lượng $Q = 120\\text{ J}$, khối khí nở ra thực hiện công $A\' = 45\\text{ J}$ (nhận công $A = -45\\text{ J}$). Độ biến thiên nội năng $\\Delta U$ bằng:', ['$75\\text{ J}$', '$165\\text{ J}$', '$-75\\text{ J}$', '$45\\text{ J}$'], 'A', '$\\Delta U = Q + A = 120 + (-45) = 75\\text{ J}$.', 'Nhớ quy ước dấu SGK mới: nhận ($+$), truyền/sinh công ($-$)!'],
    ['Thang nhiệt độ Kelvin', 'Nhiệt độ cơ thể người bình thường $37^\\circ\\text{C}$ tương ứng với bao nhiêu Kelvin (lấy $T = t + 273$)?', ['$310\\text{ K}$', '$236\\text{ K}$', '$300\\text{ K}$', '$273\\text{ K}$'], 'A', '$T = 37 + 273 = 310\\text{ K}$.', 'Độ biến thiên $\\Delta T(\\text{K}) = \\Delta t(^\\circ\\text{C})$, nhưng giá trị tuyệt đối phải cộng $273$!'],
    ['Nhiệt lượng đun nước', 'Đun $2\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) từ $20^\\circ\\text{C}$ lên $70^\\circ\\text{C}$ cần nhiệt lượng:', ['$420\\text{ kJ}$', '$42\\text{ kJ}$', '$840\\text{ kJ}$', '$210\\text{ kJ}$'], 'A', '$Q = mc\\Delta t = 2\\cdot 4200\\cdot 50 = 420\\,000\\text{ J} = 420\\text{ kJ}$.', 'Kiểm tra đơn vị J và kJ (chia 1000)!'],
    ['Định luật Boyle (Đẳng nhiệt)', 'Nén đẳng nhiệt một khối khí từ thể tích $12\\text{ lít}$ (áp suất $1\\text{ atm}$) xuống còn $4\\text{ lít}$. Áp suất mới của khí là:', ['$3\\text{ atm}$', '$\\dfrac{1}{3}\\text{ atm}$', '$4\\text{ atm}$', '$8\\text{ atm}$'], 'A', '$p_1 V_1 = p_2 V_2 \\implies p_2 = 1\\cdot 12 / 4 = 3\\text{ atm}$.', 'Đẳng nhiệt: $p$ và $V$ tỉ lệ nghịch ($V$ giảm 3 lần $\\to p$ tăng 3 lần)!'],
    ['Định luật Charles (Đẳng áp)', 'Một khối khí ở $27^\\circ\\text{C}$ có thể tích $6\\text{ lít}$. Khi nung nóng đẳng áp lên $177^\\circ\\text{C}$ thì thể tích mới là:', ['$9\\text{ lít}$', '$39{,}3\\text{ lít}$', '$4\\text{ lít}$', '$12\\text{ lít}$'], 'A', '$T_1 = 300\\text{ K},\\; T_2 = 450\\text{ K} \\implies V_2 = 6\\cdot \\dfrac{450}{300} = 9\\text{ lít}$.', 'CẤM lấy $177/27$ — BẮT BUỘC đổi sang Kelvin ($+273$)!'],
    ['Áp suất động học phân tử', 'Khi nhiệt độ tuyệt đối của khí lí tưởng tăng gấp $4$ lần thì tốc độ căn quân phương $v_{\\text{rms}}$ của phân tử khí:', ['Tăng $2$ lần', 'Tăng $4$ lần', 'Giảm $2$ lần', 'Không đổi'], 'A', '$\\overline{E}_d = \\frac{3}{2}kT = \\frac{1}{2}m\\overline{v^2} \\implies v_{\\text{rms}} \\propto \\sqrt{T}$ nên $T$ tăng 4 lần thì $v$ tăng $\\sqrt{4} = 2$ lần.', 'Động năng tỉ lệ thuận $T$, tốc độ căn quân phương tỉ lệ thuận $\\sqrt{T}$!'],
    ['Nhiệt nóng chảy riêng', 'Để làm nóng chảy hoàn toàn $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ (biết $\\lambda = 3{,}34\\cdot 10^5\\text{ J/kg}$) cần nhiệt lượng:', ['$167\\text{ kJ}$', '$334\\text{ kJ}$', '$668\\text{ kJ}$', '$16{,}7\\text{ kJ}$'], 'A', '$Q = \\lambda m = 3{,}34\\cdot 10^5\\cdot 0{,}5 = 167\\,000\\text{ J} = 167\\text{ kJ}$.', 'Trong lúc đang nóng chảy, nhiệt độ của nước đá KHÔNG ĐỔI bằng $0^\\circ\\text{C}$!'],
    ['Phương trình trạng thái Clapeyron', 'Hằng số khí lí tưởng $R$ trong hệ SI có giá trị xấp xỉ:', ['$8{,}31\\text{ J/(mol.K)}$', '$1{,}38\\cdot 10^{-23}\\text{ J/K}$', '$6{,}02\\cdot 10^{23}\\text{ mol}^{-1}$', '$9{,}81\\text{ m/s}^2$'], 'A', '$pV = nRT$ với $R \\approx 8{,}31\\text{ J/(mol.K)}$.', 'Phân biệt $R = 8{,}31$ (theo mol) và $k = 1{,}38\\cdot 10^{-23}$ (theo 1 phân tử)!'],
  ],
  tfs: [
    [
      'Thực nghiệm đun sôi nước bằng ấm siêu tốc',
      'Một ấm điện công suất $P = 1500\\text{ W}$ hiệu suất $80\\%$ dùng để đun $1{,}5\\text{ kg}$ nước từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ ($c = 4200\\text{ J/kg.K}$).',
      [
        ['Nhiệt lượng có ích cần cung cấp cho nước sôi là $504\\text{ kJ}$.', true],
        ['Công suất nhiệt có ích truyền trực tiếp cho nước là $1200\\text{ W}$.', true],
        ['Thời gian đun sôi nước là $7$ phút ($420$ giây).', true],
        ['Nếu nước tiếp tục sôi thêm 1 phút, nhiệt độ nước sẽ tăng lên $120^\\circ\\text{C}$ ở áp suất chuẩn.', false],
      ],
      'a) Đúng: $Q_i = 1{,}5\\cdot 4200\\cdot 80 = 504\\,000\\text{ J}$.\nb) Đúng: $P_i = 1500\\cdot 0{,}8 = 1200\\text{ W}$.\nc) Đúng: $t = 504\\,000 / 1200 = 420\\text{ s} = 7\\text{ phút}$.\nd) Sai: ở áp suất chuẩn nước sôi giữ nguyên $100^\\circ\\text{C}$!',
      'Dùng công thức nhân chéo $t = \\dfrac{mc\\Delta t}{H\\cdot P}$ tính gọn trong 1 dòng!',
    ],
    [
      'Quá trình đẳng tích – Lốp xe đường dài TP.HCM – Vũng Tàu',
      'Lốp xe ô tô có thể tích không đổi chứa không khí ở $27^\\circ\\text{C}$, áp suất $2{,}4\\text{ atm}$. Sau khi chạy cao tốc Biên Hòa – Vũng Tàu, nhiệt độ không khí trong lốp tăng lên $57^\\circ\\text{C}$.',
      [
        ['Nhiệt độ ban đầu của không khí trong lốp là $300\\text{ K}$.', true],
        ['Nhiệt độ lúc sau của không khí trong lốp là $330\\text{ K}$.', true],
        ['Áp suất không khí trong lốp lúc sau tăng lên $2{,}64\\text{ atm}$.', true],
        ['Áp suất tăng gấp đôi vì nhiệt độ độ C tăng gần gấp đôi.', false],
      ],
      'a) Đúng ($27 + 273 = 300\\text{ K}$).\nb) Đúng ($57 + 273 = 330\\text{ K}$).\nc) Đúng: $p_2 = 2{,}4\\cdot \\dfrac{330}{300} = 2{,}64\\text{ atm}$.\nd) Sai: áp suất tỉ lệ thuận với **Kelvin**, không phải độ C!',
      'Bẫy kinh điển nhất Vật lí 12: tỉ số nhiệt độ luôn tính theo **Kelvin**!',
    ],
  ],
  sas: [
    ['Phương trình trạng thái khí', 'Một bình dung tích $8{,}31\\text{ lít}$ chứa $1\\text{ mol}$ khí lí tưởng ở $27^\\circ\\text{C}$. Tính áp suất khí trong bình (đơn vị: **kPa**, lấy $R = 8{,}31$).', '300', 300, '$V = 8{,}31\\cdot 10^{-3}\\text{ m}^3,\\; T = 300\\text{ K} \\implies p = \\dfrac{nRT}{V} = \\dfrac{1\\cdot 8{,}31\\cdot 300}{8{,}31\\cdot 10^{-3}} = 300\\,000\\text{ Pa} = \\mathbf{300\\text{ kPa}}$.', 'Nhớ đổi lít sang $\\text{m}^3$ ($\\times 10^{-3}$) khi dùng $R = 8{,}31$!'],
    ['Cân bằng nhiệt', 'Thả $0{,}5\\text{ kg}$ nhôm ($c = 880\\text{ J/kg.K}$) ở $100^\\circ\\text{C}$ vào $1\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) ở $20^\\circ\\text{C}$. Tính nhiệt độ cân bằng (đơn vị: **°C**, làm tròn 1 chữ số thập phân).', '27.6', 27.6, '$0{,}5\\cdot 880(100 - t) = 1\\cdot 4200(t - 20) \\Leftrightarrow 440(100-t) = 4200(t-20) \\implies t = \\dfrac{128\\,000}{4640} \\approx \\mathbf{27{,}6^\\circ\\text{C}}$.', '$Q_{\\text{tỏa}} = Q_{\\text{thu}} \\implies t = \\dfrac{m_1 c_1 t_1 + m_2 c_2 t_2}{m_1 c_1 + m_2 c_2}$!'],
    ['Động năng tịnh tiến TB', 'Động năng tịnh tiến trung bình của 1 phân tử khí lí tưởng ở $T = 400\\text{ K}$ bằng $a\\cdot 10^{-21}\\text{ J}$ (lấy $k = 1{,}38\\cdot 10^{-23}$). Tìm $a$ (làm tròn 2 chữ số thập phân).', '8.28', 8.28, '$E_d = \\frac{3}{2}kT = 1{,}5\\cdot 1{,}38\\cdot 10^{-23}\\cdot 400 = 8{,}28\\cdot 10^{-21}\\text{ J} \\implies a = \\mathbf{8{,}28}$.', 'Công thức gốc $\\overline{E}_d = \\dfrac{3}{2}kT$ không phụ thuộc bản chất khí!'],
    ['Biến đổi tổng hợp p-V-T', 'Một lượng khí ở trạng thái 1 ($p_1 = 2\\text{ atm}, V_1 = 6\\text{ lít}, T_1 = 300\\text{ K}$) chuyển sang trạng thái 2 ($V_2 = 4\\text{ lít}, T_2 = 400\\text{ K}$). Áp suất $p_2$ bằng bao nhiêu **atm**?', '4', 4, '$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2} \\implies p_2 = \\dfrac{2\\cdot 6\\cdot 400}{300\\cdot 4} = \\mathbf{4\\text{ atm}}$.', 'Dùng nhân chéo chia ngang từ $\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$!'],
    ['Nhiệt hóa hơi riêng', 'Để làm bay hơi hoàn toàn $0{,}2\\text{ kg}$ nước đang sôi ở $100^\\circ\\text{C}$ (biết $L = 2{,}3\\cdot 10^6\\text{ J/kg}$) cần bao nhiêu **kJ**?', '460', 460, '$Q = L\\cdot m = 2{,}3\\cdot 10^6\\cdot 0{,}2 = 460\\,000\\text{ J} = \\mathbf{460\\text{ kJ}}$.', 'Chia $1000$ đổi J sang kJ!'],
    ['Cơ năng chuyển thành nhiệt', 'Một viên đạn chì khối lượng $10\\text{ g}$ bay với vận tốc $200\\text{ m/s}$ găm vào gỗ làm $65\\%$ động năng chuyển thành nhiệt làm nóng đạn ($c_{\\text{chì}} = 130\\text{ J/kg.K}$). Nhiệt độ đạn tăng thêm bao nhiêu **°C**?', '100', 100, '$\\Delta t = \\dfrac{0{,}65\\cdot \\frac{1}{2}v^2}{c} = \\dfrac{0{,}65\\cdot 20\\,000}{130} = \\mathbf{100^\\circ\\text{C}}$.', 'Khối lượng $m$ tự triệt tiêu hai vế $\\implies \\Delta t = \\dfrac{H\\cdot v^2}{2c}$!'],
  ],
})

const HOA_HOC_12_CK1_HCM = buildStandard3PartExam({
  id: 'exam-hoahoc12-ck1-hcm-merged',
  slug: 'hoa-hoc-12-ck1-so-hcm-mo-rong-2026',
  title: 'Đề Cuối HK1 Hóa học 12 · Sở GD-ĐT TP.HCM Mở Rộng (Ester · Carbohydrate · Amine · Điện hóa)',
  preset: 'PERIODIC_7991',
  grade: 12,
  subjectCode: 'HOA_HOC_THPT',
  durationMinutes: 50,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'IUPAC · Pin Galvani · Điện di', 'Đề Thầy Hịp'],
  mcqPoints: 0.5,
  saPoints: 0.5,
  mcqs: [
    ['Danh pháp IUPAC Ester', 'Ester có công thức cấu tạo $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ có tên gọi theo IUPAC là:', ['Ethyl acetate (hoặc Ethyl ethanoate)', 'Methyl propionate', 'Propyl formate', 'Methyl acetate'], 'A', 'Đọc gốc $R\' = \\text{C}_2\\text{H}_5$ (Ethyl) trước + gốc acid $\\text{CH}_3\\text{COO}$ (acetate/ethanoate).', 'Mẹo đọc Ester: Đọc NGƯỢC từ đuôi $R\'$ trước!'],
    ['Phản ứng chất béo', 'Thủy phân hoàn toàn tristearin $(\\text{C}_{17}\\text{H}_{35}\\text{COO})_3\\text{C}_3\\text{H}_5$ trong dung dịch $\\text{NaOH}$ thu được glycerol và muối:', ['$\\text{C}_{17}\\text{H}_{35}\\text{COONa}$ (Sodium stearate)', '$\\text{C}_{15}\\text{H}_{31}\\text{COONa}$', '$\\text{C}_{17}\\text{H}_{33}\\text{COONa}$', '$\\text{CH}_3\\text{COONa}$'], 'A', 'Tristearin là triester của stearic acid ($\\text{C}_{17}\\text{H}_{35}\\text{COOH}$).', 'Nhớ 3 gốc béo: Panmitic ($C_{15}H_{31}$), Stearic ($C_{17}H_{35}$), Oleic ($C_{17}H_{33}$)!'],
    ['Carbohydrate', 'Chất nào sau đây thuộc loại disaccharide và KHÔNG có phản ứng tráng bạc trực tiếp với thuốc thử Tollens?', ['Saccharose (Sucrose)', 'Glucose', 'Fructose', 'Maltose'], 'A', 'Saccharose không còn nhóm –OH hemiacetal tự do nên không mở vòng tạo –CHO.', 'Saccharose chỉ tráng bạc SAU KHI thủy phân!'],
    ['Tính chất Aniline', 'Nhỏ vài giọt nước bromine ($\\text{Br}_2$) vào ống nghiệm chứa aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$), hiện tượng quan sát được là:', ['Xuất hiện kết tủa trắng (2,4,6-tribromoaniline)', 'Dung dịch chuyển màu xanh lam', 'Sủi bọt khí không màu', 'Không có hiện tượng'], 'A', 'Nhóm $-\\text{NH}_2$ hoạt hóa mạnh vòng benzene tạo kết tủa trắng ngay với $\\text{Br}_2$.', 'Cặp đôi kinh điển tạo kết tủa trắng với $\\text{Br}_2$: **Phenol** và **Aniline**!'],
    ['Tính lưỡng tính Amino acid', 'Dung dịch amino acid nào sau đây làm quỳ tím chuyển sang màu **đỏ**?', ['Glutamic acid (1 nhóm $\\text{NH}_2$, 2 nhóm $\\text{COOH}$)', 'Glycine', 'Alanine', 'Lysine'], 'A', 'Số nhóm $-\\text{COOH}$ (2) $>$ số nhóm $-\\text{NH}_2$ (1) $\\implies$ tính acid (quỳ hóa đỏ).', '1–1 (Gly, Ala, Val): không đổi · 1–2 (Glu): đỏ · 2–1 (Lys): xanh!'],
    ['Phản ứng màu Biuret', 'Hợp chất nào sau đây KHÔNG cho phản ứng màu biuret (tạo phức tím) với $\\text{Cu(OH)}_2/\\text{OH}^-$?', ['Dipeptide Gly–Ala', 'Tripeptide Gly–Ala–Val', 'Tetrapeptide', 'Lòng trắng trứng (Albumin)'], 'A', 'Phản ứng màu biuret yêu cầu từ **tripeptide trở lên** (ít nhất $2$ liên kết peptide).', 'Bẫy kinh điển: **Dipeptide** chỉ có $1$ liên kết peptide $\\to$ KHÔNG có phản ứng màu biuret!'],
    ['Polymer trùng ngưng', 'Polymer nào sau đây được điều chế bằng phản ứng **trùng ngưng**?', ['Nylon-6,6', 'Polyethylene (PE)', 'Poly(vinyl chloride) (PVC)', 'Polystyrene (PS)'], 'A', 'Nylon-6,6 tạo từ hexamethylenediamine và adipic acid (giải phóng $\\text{H}_2\\text{O}$).', 'Có nối đôi $\\text{C=C} \\to$ trùng hợp; có 2 nhóm chức đầu mạch tách $\\text{H}_2\\text{O} \\to$ trùng ngưng!'],
    ['Pin Galvani Zn–Cu', 'Cho $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0{,}76\\text{ V}$ và $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}34\\text{ V}$. Sức điện động chuẩn của pin Galvani Zn–Cu bằng:', ['$1{,}10\\text{ V}$', '$0{,}42\\text{ V}$', '$-1{,}10\\text{ V}$', '$0{,}76\\text{ V}$'], 'A', '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode (lớn)}} - E^\\circ_{\\text{anode (nhỏ)}} = 0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$.', 'Sức điện động pin luôn **dương**: lấy thế điện cực LỚN trừ NHỎ!'],
  ],
  tfs: [
    [
      'Điện di Amino acid (Đề phân hóa Sở TP.HCM)',
      'Đặt hỗn hợp 3 amino acid gồm **Glycine** ($\\text{pI} = 6{,}0$), **Lysine** ($\\text{pI} = 9{,}7$) và **Glutamic acid** ($\\text{pI} = 3{,}2$) lên giấy điện di tẩm dung dịch đệm có $\\text{pH} = 6{,}0$ rồi đặt trong điện trường một chiều.',
      [
        ['Ở $\\text{pH} = 6{,}0$, Glycine tồn tại chủ yếu ở dạng ion lưỡng cực trung hòa điện nên hầu như đứng yên ở vạch xuất phát.', true],
        ['Ở $\\text{pH} = 6{,}0 < \\text{pI}(\\text{Lys})$, Lysine nhận proton mang điện tích dương nên di chuyển về cực âm (cathode).', true],
        ['Ở $\\text{pH} = 6{,}0 > \\text{pI}(\\text{Glu})$, Glutamic acid nhường proton mang điện tích âm nên di chuyển về cực dương (anode).', true],
        ['Cả 3 amino acid đều di chuyển cùng tốc độ về phía cực dương.', false],
      ],
      'Quy tắc điện di: $\\text{pH} = \\text{pI}$ đứng yên · $\\text{pH} < \\text{pI}$ (môi trường acid hơn) thành cation (+) chạy về **cực âm** · $\\text{pH} > \\text{pI}$ thành anion (−) chạy về **cực dương**!',
      'Dạng câu tủ phân hóa 9+ của SGK Hóa 12 mới: so sánh $\\text{pH}$ với $\\text{pI}$ chốt hướng chạy trong 5 giây!',
    ],
    [
      'Pin điện hóa & Điện phân dung dịch CuSO₄',
      'Tiến hành điện phân dung dịch $\\text{CuSO}_4$ dư bằng điện cực trơ với cường độ dòng điện không đổi $I = 5\\text{ A}$ trong thời gian $t = 1930$ giây (hằng số Faraday $F = 96\\,500\\text{ C/mol}$).',
      [
        ['Số mol electron trao đổi ở mỗi điện cực là $n_e = 0{,}1\\text{ mol}$.', true],
        ['Tại cực âm (cathode), ion $\\text{Cu}^{2+}$ bị khử tạo thành kim loại đồng bám lên điện cực.', true],
        ['Khối lượng kim loại $\\text{Cu}$ ($M = 64$) bám lên cathode là $3{,}2\\text{ gam}$.', true],
        ['Tại cực dương (anode), có khí $\\text{H}_2$ thoát ra.', false],
      ],
      'a) Đúng: $n_e = \\dfrac{5\\cdot 1930}{96\\,500} = 0{,}1\\text{ mol}$.\nb) Đúng.\nc) Đúng: $n_{\\text{Cu}} = n_e / 2 = 0{,}05 \\implies m_{\\text{Cu}} = 3{,}2\\text{ g}$.\nd) Sai: tại anode nước bị oxi hóa sinh khí **$\\text{O}_2$**, không phải $\\text{H}_2$!',
      'Luôn nhớ: Anode điện cực trơ với muối gốc $\\text{SO}_4^{2-}, \\text{NO}_3^-$ thì **nước điện phân ra khí $\\text{O}_2$**!',
    ],
  ],
  sas: [
    ['Xà phòng hóa Ester', 'Cho $17{,}6\\text{ g}$ ethyl acetate ($M = 88$) tác dụng hoàn toàn với dung dịch $\\text{NaOH}$ dư, cô cạn dung dịch thu được bao nhiêu **gam** muối khan $\\text{CH}_3\\text{COONa}$ ($M = 82$)?', '16.4', 16.4, '$n_{\\text{ester}} = 17{,}6 / 88 = 0{,}2\\text{ mol} \\implies m_{\\text{muối}} = 0{,}2\\cdot 82 = \\mathbf{16{,}4\\text{ g}}$.', 'Tỉ lệ mol 1:1 cho ester đơn chức mạch hở!'],
    ['Lên men Glucose thành Ethanol', 'Lên men $360\\text{ g}$ glucose ($M = 180$) với hiệu suất $80\\%$ thu được bao nhiêu **gam** ethanol ($M = 46$)?', '147.2', 147.2, '$n_{\\text{glu}} = 2\\text{ mol} \\implies n_{\\text{etanol}} = 2\\cdot 2\\cdot 0{,}8 = 3{,}2\\text{ mol} \\implies m = 3{,}2\\cdot 46 = \\mathbf{147{,}2\\text{ g}}$.', '1 glucose $\\to 2$ ethanol — quên hệ số 2 là sai ngay!'],
    ['Trung hòa Amino acid', 'Cho $15\\text{ g}$ glycine ($M = 75$) tác dụng vừa đủ với $V\\text{ mL}$ dung dịch $\\text{HCl}\\; 1\\text{ M}$. Giá trị của $V$ bằng bao nhiêu **mL**?', '200', 200, '$n_{\\text{Gly}} = 15/75 = 0{,}2\\text{ mol} = n_{\\text{HCl}} \\implies V = 0{,}2\\text{ L} = \\mathbf{200\\text{ mL}}$.', 'Đổi Lít sang mL nhân $1000$!'],
    ['Thủy phân Peptide', 'Thủy phân hoàn toàn $20{,}3\\text{ g}$ dipeptide Gly–Ala ($M = 75 + 89 - 18 = 146$) hoặc tính khối lượng phân tử của tripeptide Gly–Gly–Ala ($M_{\\text{Gly}}=75, M_{\\text{Ala}}=89$): $M$ bằng bao nhiêu?', '203', 203, '$M_{\\text{Gly-Gly-Ala}} = 75 + 75 + 89 - 2\\cdot 18 = 239 - 36 = \\mathbf{203}$.', 'Mẹo tính $M$ của $k$-peptide: Tổng $M$ các amino acid trừ $(k - 1)\\cdot 18$!'],
    ['Đếm đồng phân Ester', 'Số đồng phân cấu tạo ester có công thức phân tử $\\text{C}_4\\text{H}_8\\text{O}_2$ là bao nhiêu?', '4', 4, 'Gồm: $\\text{HCOOC}_3\\text{H}_7$ (2 đp), $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ (1), $\\text{C}_2\\text{H}_5\\text{COOCH}_3$ (1). Tổng = **4**.', 'Công thức siêu tốc số đồng phân ester no đơn chức $C_n H_{2n} O_2$: $2^{n-2}$ ($n=4 \\to 2^2 = 4$)!'],
    ['Sức điện động pin điện hóa', 'Cho $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2{,}36\\text{ V}$ và $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0{,}80\\text{ V}$. Sức điện động chuẩn của pin Mg–Ag bằng bao nhiêu **V**?', '3.16', 3.16, '$E^\\circ = 0{,}80 - (-2{,}36) = \\mathbf{3{,}16\\text{ V}}$.', 'Thế điện cực lớn trừ thế điện cực nhỏ!'],
  ],
})

const SINH_HOC_12_CK1_HCM = buildStandard3PartExam({
  id: 'exam-sinhhoc12-ck1-hcm-merged',
  slug: 'sinh-hoc-12-ck1-so-hcm-mo-rong-2026',
  title: 'Đề Cuối HK1 Sinh học 12 · Sở GD-ĐT TP.HCM Mở Rộng (Di truyền Phân tử · Operon Lac · Phả hệ)',
  preset: 'PERIODIC_7991',
  grade: 12,
  subjectCode: 'SINH_HOC_THPT',
  durationMinutes: 50,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Sinh 12 Phân hóa cao', 'Đề Thầy Hịp'],
  mcqPoints: 0.5,
  saPoints: 0.5,
  mcqs: [
    ['Cấu trúc DNA', 'Enzyme nào chịu trách nhiệm lắp ráp các nucleotide tự do theo nguyên tắc bổ sung để tổng hợp mạch mới trong quá trình tái bản DNA?', ['DNA polymerase', 'RNA polymerase', 'Restrictase', 'Lipase'], 'A', 'DNA polymerase tổng hợp mạch DNA mới theo chiều $5\' \\to 3\'$.', 'Nhớ 3 enzyme: Helicase (tháo xoắn), DNA pol (kéo dài $5\'\\to 3\'$), Ligase (nối Okazaki)!'],
    ['Mã di truyền', 'Trong 64 bộ ba mã di truyền trên mRNA, có bao nhiêu bộ ba mã hóa các amino acid (không tính 3 bộ ba kết thúc)?', ['$61$', '$64$', '$20$', '$60$'], 'A', '64 bộ ba trừ 3 mã kết thúc (UAA, UAG, UGA) còn $61$ bộ ba mã hóa amino acid.', 'Mã mở đầu AUG (Met ở sinh vật nhân thực) VẪN mã hóa amino acid!'],
    ['Operon Lac ở E. coli', 'Trong mô hình điều hòa Operon Lac ở vi khuẩn *E. coli*, khi môi trường **có lactose** thì lactose đóng vai trò gì?', ['Chất cảm ứng liên kết và làm bất hoạt protein ức chế', 'Enzyme cắt đứt vùng khởi động P', 'Mã hóa trực tiếp enzyme phân giải đường', 'Ngăn cản RNA polymerase bám vào P'], 'A', 'Allolactose làm biến đổi cấu hình không gian của protein ức chế khiến nó không bám được vào vùng vận hành O.', 'Có lactose → Mở công tắc (phiên mã Z, Y, A) · Không có lactose → Đóng công tắc!'],
    ['Đột biến gen', 'Đột biến điểm thay thế 1 cặp nucleotide làm xuất hiện mã kết thúc sớm trên mRNA khiến chuỗi polypeptide ngắn lại gọi là:', ['Đột biến vô nghĩa (nonsense)', 'Đột biến đồng nghĩa', 'Đột biến dịch khung', 'Đột biến lệch bội'], 'A', 'Mã kết thúc sớm (UAA/UAG/UGA) làm dừng dịch mã sớm $\\to$ đột biến vô nghĩa.', 'Thay 1 cặp: không đổi aa = đồng nghĩa · đổi 1 aa = sai nghĩa · thành mã dừng = vô nghĩa!'],
    ['Đột biến số lượng NST', 'Loài có bộ NST $2n = 24$. Thể ba ($2n + 1$) ở loài này có số lượng NST trong tế bào sinh dưỡng là:', ['$25$', '$36$', '$23$', '$48$'], 'A', 'Thể ba là đột biến lệch bội có $2n + 1 = 25$ NST.', 'Phân biệt **Thể ba ($2n + 1 = 25$)** với **Tam bội ($3n = 36$)**!'],
    ['Quy luật Mendel', 'Phép lai $P: AaBb \\times AaBb$ (phân li độc lập, trội hoàn toàn) cho tỉ lệ kiểu hình trội cả hai tính trạng ($A\\_B\\_$ ở $F_1$) bằng:', ['$\\dfrac{9}{16}$', '$\\dfrac{3}{16}$', '$\\dfrac{1}{16}$', '$\\dfrac{1}{4}$'], 'A', 'Tách cặp: $\\dfrac{3}{4}A\\_ \\times \\dfrac{3}{4}B\\_ = \\dfrac{9}{16}$.', 'Tách riêng từng cặp rồi nhân xác suất!'],
    ['Hoán vị gen', 'Cơ thể có kiểu gen $\\dfrac{AB}{ab}$ với tần số hoán vị gen $f = 20\\%$ tạo ra giao tử hoán vị $\\underline{Ab}$ với tỉ lệ:', ['$10\\%$', '$20\\%$', '$40\\%$', '$30\\%$'], 'A', 'Mỗi loại giao tử hoán vị $= f/2 = 20\\%/2 = 10\\%$.', 'Hoán vị $= f/2$ · Liên kết $= (1-f)/2$!'],
    ['Di truyền liên kết giới tính', 'Bệnh mù màu đỏ – lục ở người do gen lặn nằm trên vùng không tương đồng của NST X quy định. Đặc điểm di truyền nổi bật là:', ['Di truyền chéo (ông ngoại bệnh → mẹ mang gen → cháu trai bệnh)', 'Chỉ xuất hiện ở nữ giới', 'Truyền thẳng 100% từ bố sang con trai', 'Luôn biểu hiện 100% ở mọi thế hệ'], 'A', 'Bố truyền X cho con gái, mẹ truyền X cho con trai $\\to$ quy luật di truyền chéo.', 'Gen trên X = di truyền chéo · Gen trên Y = truyền thẳng bố → con trai!'],
  ],
  tfs: [
    [
      'Phả hệ & Di truyền học người',
      'Nghiên cứu một phả hệ bệnh di truyền hiếm gặp: cặp vợ chồng I.1 và I.2 đều bình thường sinh được con gái II.1 bị bệnh và con trai II.2 bình thường.',
      [
        ['Bệnh do alen lặn quy định vì bố mẹ bình thường sinh con bị bệnh.', true],
        ['Gen gây bệnh nằm trên nhiễm sắc thể thường (không nằm trên NST X).', true],
        ['Cả bố I.1 và mẹ I.2 đều có kiểu gen dị hợp tử $Aa$.', true],
        ['Xác suất người con trai II.2 (bình thường) mang kiểu gen dị hợp $Aa$ là $\\dfrac{1}{2}$.', false],
      ],
      'a) Đúng.\nb) Đúng: nếu lặn trên X thì con gái bệnh $X^a X^a$ phải nhận $X^a$ từ bố $\\to$ bố phải bệnh (mâu thuẫn vì bố bình thường!).\nc) Đúng ($Aa \\times Aa$).\nd) Sai: trong các con bình thường ($1AA : 2Aa$), xác suất dị hợp là **$\\dfrac{2}{3}$**, KHÔNG phải $1/2$!',
      'Bẫy kinh điển số 1 của Phả hệ Sinh 12: con bình thường từ $Aa \\times Aa$ luôn có xác suất dị hợp = **$\\dfrac{2}{3}$**!',
    ],
    [
      'Quần thể cân bằng Hardy – Weinberg',
      'Một quần thể thực vật tự nhiên đang ở trạng thái cân bằng di truyền về 1 gen gồm 2 alen ($A$ hoa đỏ trội hoàn toàn so với $a$ hoa trắng), trong đó tỉ lệ cây hoa trắng ($aa$) chiếm $16\\%$.',
      [
        ['Tần số alen lặn $q(a) = 0{,}4$ và alen trội $p(A) = 0{,}6$.', true],
        ['Tỉ lệ kiểu gen dị hợp $Aa$ trong quần thể là $48\\%$.', true],
        ['Tỉ lệ cây hoa đỏ ($AA + Aa$) chiếm $84\\%$.', true],
        ['Nếu quần thể chuyển sang tự thụ phấn bắt buộc qua nhiều thế hệ, tỉ lệ dị hợp $Aa$ sẽ tăng dần.', false],
      ],
      'a) Đúng: $q = \\sqrt{0{,}16} = 0{,}4 \\implies p = 0{,}6$.\nb) Đúng: $2pq = 2\\cdot 0{,}6\\cdot 0{,}4 = 0{,}48 = 48\\%$.\nc) Đúng: $100\\% - 16\\% = 84\\%$.\nd) Sai: tự thụ phấn làm **giảm dần dị hợp** ($Aa$ giảm một nửa mỗi thế hệ) và tăng đồng hợp!',
      'Luôn khai căn $q = \\sqrt{aa}$ đầu tiên!',
    ],
  ],
  sas: [
    ['Hệ công thức DNA', 'Một đoạn gen có tổng số $N = 2400$ nucleotide và $H = 3120$ liên kết hydrogen. Tính số nucleotide loại Guanine ($G$) của gen.', '720', 720, 'Từ $N = 2A + 2G$ và $H = 2A + 3G \\implies G = H - N = 3120 - 2400 = \\mathbf{720}$.', 'Công thức vàng DNA: **$G = H - N$** trong 2 giây!'],
    ['Chiều dài DNA', 'Một gen có tổng số $3000$ nucleotide. Chiều dài của gen bằng bao nhiêu **Angstrom ($\\text{\\AA}$)**?', '5100', 5100, '$L = \\dfrac{N}{2}\\cdot 3{,}4 = 1500\\cdot 3{,}4 = \\mathbf{5100\\,\\text{\\AA}}$.', 'Nhớ chia đôi $N/2$ (mỗi cặp nu dài $3{,}4\\,\\text{\\AA}$)!'],
    ['Tái bản DNA', 'Một phân tử DNA mẹ trải qua $4$ lần tái bản liên tiếp tạo ra bao nhiêu phân tử DNA con?', '16', 16, '$2^4 = \\mathbf{16}$ phân tử DNA con.', 'Số DNA con $= a\\cdot 2^k$!'],
    ['Dịch mã chuỗi Polypeptide', 'Một phân tử mRNA trưởng thành có $900$ ribonucleotide tham gia dịch mã. Chuỗi polypeptide hoàn chỉnh (đã cắt amino acid mở đầu) gồm bao nhiêu amino acid?', '298', 298, 'Số bộ ba $= 900/3 = 300$. Trừ $1$ mã kết thúc và $1$ aa mở đầu bị cắt: $300 - 2 = \\mathbf{298}$ aa.', 'Polypeptide sơ khai: $rN/3 - 1$ · Hoàn chỉnh: $rN/3 - 2$!'],
    ['Hoán vị gen', 'Cơ thể $\\dfrac{AB}{ab}$ có tần số hoán vị $f = 30\\%$ tạo ra loại giao tử liên kết $\\underline{AB}$ chiếm bao nhiêu **%**?', '35', 35, '$\\underline{AB} = \\dfrac{100\\% - 30\\%}{2} = \\mathbf{35\\%}$.', 'Giao tử liên kết $= (1 - f)/2$!'],
    ['Đếm số kiểu gen tối đa', 'Một gen trên NST thường có $5$ alen khác nhau. Trong quần thể có tối đa bao nhiêu loại kiểu gen về gen này?', '15', 15, '$\\dfrac{n(n + 1)}{2} = \\dfrac{5\\cdot 6}{2} = \\mathbf{15}$ kiểu gen.', 'Công thức đa alen trên NST thường: $n(n+1)/2$!'],
  ],
})

const TIENG_ANH_12_CK1_HCM = buildStandard3PartExam({
  id: 'exam-tienganh12-ck1-hcm-merged',
  slug: 'tieng-anh-12-ck1-so-hcm-mo-rong-2026',
  title: 'Đề Cuối HK1 Tiếng Anh 12 · Sở GD-ĐT TP.HCM Mở Rộng (Form 2025–2027 · Cloze · Arrangement · Reading)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'TIENG_ANH_THPT',
  durationMinutes: 50,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Form Mới 2025–2027', 'Đề Thầy Hịp'],
  mcqPoints: 0.5,
  saPoints: 0.5,
  mcqs: [
    ['Collocation & Green Living', 'Metro Line 1 in Ho Chi Minh City is expected to dramatically reduce carbon ___ along the eastern corridor.', ['emissions', 'permissions', 'commissions', 'omissions'], 'A', 'Collocation cố định: **carbon emissions** (khí thải carbon).', 'Gặp "carbon ___" → chốt ngay **emissions**!'],
    ['Reduced Relative Clause', 'The smart port system ___ at Cai Mep – Thi Vai handles some of the largest vessels in the world.', ['installed', 'installing', 'which installed', 'to installing'], 'A', 'Rút gọn mệnh đề quan hệ bị động: *which is installed* → **installed** (V3/ed).', 'Danh từ chỉ vật bị thực hiện → rút gọn dùng **V3/ed**!'],
    ['Inversion (Đảo ngữ)', 'Not only ___ green parks in the expanded city, but the local authorities also upgraded public buses.', ['did they build', 'they built', 'built they', 'they did build'], 'A', 'Đảo ngữ với **Not only** đầu câu: `Not only + trợ động từ + S + V nguyên mẫu`.', 'Nhìn từ phủ định/nhấn mạnh đầu câu → bắt buộc đảo trợ động từ lên trước chủ ngữ!'],
    ['Verb Tense & Time Clause', 'By the time Long Thanh International Airport opens its first phase, engineers ___ the connecting expressways.', ['will have completed', 'completed', 'were completing', 'complete'], 'A', '`By the time + Hiện tại đơn` → mệnh đề chính chia **Tương lai hoàn thành (`will have + V3`)**.', 'Cặp vàng: `By the time + V(s/es)` ↔ `will have + V3`!'],
    ['Phrasal Verb (Urbanization)', 'Rapid urbanization requires southern provinces to ___ sustainable housing solutions for young workers.', ['come up with', 'look down on', 'run out of', 'put up with'], 'A', '`come up with` = nghĩ ra, đề xuất (giải pháp/ý tưởng).', 'Nhớ 4 cụm hay ra: come up with (nghĩ ra), put up with (chịu đựng), run out of (cạn kiệt), cut down on (cắt giảm)!'],
    ['Sentence Arrangement (Form 2025)', 'Choose the best arrangement of sentences to make a meaningful letter about a student exchange:\na. First, we visited a high-tech industrial park in Binh Duong.\nb. Dear Minh, I am writing to share our unforgettable study tour last week.\nc. Finally, we enjoyed the sea breeze in Vung Tau before heading home.\nd. Next, we explored the logistics hub near Cai Mep port.', ['b – a – d – c', 'a – b – c – d', 'b – d – a – c', 'c – a – d – b'], 'A', 'Mở thư (b) → First (a) → Next (d) → Finally (c).', 'Khóa ngay thứ tự từ nối **Dear → First → Next → Finally** trong 5 giây!'],
    ['Word Form in Leaflet', 'Students are encouraged to take part in ___ initiatives that protect Can Gio mangrove forests.', ['environmental', 'environment', 'environmentally', 'environmentalist'], 'A', 'Trước danh từ `initiatives` cần **tính từ** → `environmental`.', 'Khung `Adj + Noun` là bẫy ăn điểm chắc chắn nhất!'],
    ['Subjunctive / Suggestion', 'The principal recommended that every twelfth-grader ___ a balanced study schedule before finals.', ['follow', 'follows', 'followed', 'following'], 'A', 'Cấu trúc giả định: `recommend that + S + (should) + V nguyên mẫu` (không chia `-s`!).', 'Bẫy siêu hay lừa: sau `recommend/suggest/insist that` luôn dùng **V nguyên mẫu** kể cả chủ ngữ số ít!'],
  ],
  tfs: [
    [
      'Reading Comprehension · Green Corridor in Southern Vietnam',
      'Read the passage: *"Connecting urban centers with coastal ports through clean-energy rail lines lowers freight costs and improves air quality. However, experts emphasize that digital skills training for young workers is equally vital so local communities benefit directly from high-tech investment."*',
      [
        ['Clean-energy rail connections help reduce both transport costs and air pollution.', true],
        ['Experts believe physical infrastructure alone is sufficient without training young workers.', false],
        ['Equipping youth with digital skills helps local residents benefit from high-tech investment.', true],
        ['The passage highlights a dual strategy combining green transport and human capital development.', true],
      ],
      'a) Đúng ("lowers freight costs and improves air quality").\nb) Sai: đoạn văn nhấn mạnh đào tạo kỹ năng số là **"equally vital"** (quan trọng ngang bằng), không phải chỉ hạ tầng!\nc) Đúng.\nd) Đúng.',
      'Soi từ khóa đối lập trong Reading: `"alone / sufficient"` luôn sai khi bài dùng `"equally vital"`!',
    ],
    [
      'Error Identification & Academic Grammar',
      'Evaluate whether each of the following English sentences is grammatically CORRECT (Đúng) or INCORRECT (Sai):',
      [
        ['The population of Ho Chi Minh City is much larger than that of many neighboring provinces.', true],
        ['Despite she studied very hard, she forgot to check the unit conversion.', false],
        ['Had the students reviewed the sample test earlier, they would have scored much higher.', true],
        ['Neither the teacher nor the students was surprised by the new exam format.', false],
      ],
      'a) Đúng: dùng `that of` so sánh tương đương danh từ số ít `the population`.\nb) Sai: sau `Despite` phải là cụm N/V-ing, không dùng mệnh đề `she studied` (phải sửa thành `Although`).\nc) Đúng: đảo ngữ điều kiện loại 3 (`Had + S + V3`).\nd) Sai: `Neither A nor B` chia động từ theo **B** (`the students` số nhiều → phải là `were`)!',
      'Nắm chắc 4 điểm ngữ pháp đỉnh cao: `that of`, `Despite vs Although`, đảo ngữ ĐK 3 và `Neither...nor` chia theo chủ ngữ gần nhất!',
    ],
  ],
  sas: [
    ['Word Form · Noun', 'Give the correct form of the word in brackets: Public transport expansion brings huge economic ___ (BENEFICIAL) to commuters.', 'benefits', undefined, 'Sau tính từ `economic` cần danh từ số nhiều → **benefits**.', 'Đọc kỹ từ kẹp: `Adj + N`!'],
    ['Word Form · Adverb', 'Give the correct form of the word: The metro train arrived ___ (PUNCTUAL) at 7:00 a.m.', 'punctually', undefined, 'Bổ nghĩa cho động từ thường `arrived` dùng trạng từ → **punctually**.', 'V thường + Adv (`-ly`)!'],
    ['Preposition Collocation', 'Fill in ONE preposition: Students in Grade 12 must be well prepared ___ the national graduation exam.', 'for', undefined, 'Cụm cố định: `be prepared for sth`.', 'Nhớ cụm `prepare for` / `be prepared for`!'],
    ['Word Form · Verb', 'Give the correct form of the word: New expressways will ___ (MODERN) logistics across the entire Southeast region.', 'modernize', undefined, 'Sau `will` dùng động từ nguyên mẫu → **modernize** (hoặc `modernise`).', 'Hậu tố động từ `-ize` biến tính từ `modern` thành động từ!'],
    ['Sentence Rewrite Keyword', 'Complete with ONE word: "Although traffic was heavy, we arrived on time." = "___ the heavy traffic, we arrived on time."', 'Despite', undefined, 'Đổi mệnh đề `Although + S + V` sang cụm danh từ dùng **Despite**.', '1 từ → `Despite` (3 từ mới là `In spite of`)!'],
    ['Word Form · Adjective', 'Give the correct form of the word: Solar and wind power are clean, ___ (RENEW) sources of energy.', 'renewable', undefined, 'Trước danh từ `sources` cần tính từ → **renewable** (tái tạo được).', 'Từ vựng trọng tâm Unit Green Living Lớp 12!'],
  ],
})

// =========================================================================
// 8. TOÁN 9 · KHẢO SÁT TUYỂN SINH 10 TOÀN TP.HCM MỞ RỘNG (ĐỦ 7 BÀI TỰ LUẬN · 120 PHÚT)
// =========================================================================
const TOAN_9_TS10_HCM_MERGED_FULL7: ExamDefinition = {
  id: 'exam-toan9-ts10-hcm-merged-full7',
  slug: 'toan9-khao-sat-ts10-hcm-mo-rong-7-bai',
  title: 'Đề Khảo Sát Toán Vào Lớp 10 · Toàn TP.HCM Mở Rộng (Đủ 7 Bài Tự Luận · 120 phút)',
  preset: 'HCM_GRADE_10_2027',
  grade: 9,
  subjectCode: 'TOAN_THCS',
  schoolYear: '2026-2027',
  durationMinutes: 120,
  totalScore: 10,
  hcmContextTags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Tuyển sinh 10 · 7 Bài', 'Cuối HK2', 'Đề Thầy Hịp'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Bài 1–2 · Parabol & Viète (2,5đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 2.5, scoringNote: 'Bài 1 (1,5đ) + Bài 2 (1,0đ)' },
    { sectionIndex: 2, title: 'Bài 3–6 · Toán Thực tế TP.HCM – BD – BR-VT (4,5đ)', questionType: 'ESSAY', questionCount: 4, totalPoints: 4.5, scoringNote: 'XSTK + Biểu thức x + Hình không gian + Hệ PT' },
    { sectionIndex: 3, title: 'Bài 7 · Hình học phẳng 3 câu (3,0đ)', questionType: 'ESSAY', questionCount: 1, totalPoints: 3.0, scoringNote: 'Tứ giác nội tiếp + Hệ thức + Nâng cao' },
  ],
  questions: [
    {
      id: 'ts10-m-b1', examId: 'exam-toan9-ts10-hcm-merged-full7', sectionIndex: 1, sectionLabel: 'Bài 1 · Parabol y = ax² (1,5đ)', questionOrder: 1, questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'BIET', topicTag: 'Parabol y = ax²',
      promptMd: 'Cho hàm số $y = -\\dfrac{1}{2}x^2$ có đồ thị $(P)$.\n\na) Vẽ đồ thị $(P)$ trên hệ trục tọa độ $Oxy$.\n\nb) Tìm các điểm $M$ thuộc $(P)$ có tung độ bằng $-8$.',
      correctAnswer: { sampleAnswerMd: 'a) Bảng giá trị 5 điểm $(-4;-8), (-2;-2), (0;0), (2;-2), (4;-8)$; vẽ nhánh Parabol úp xuống nhận $Oy$ làm trục đối xứng.\nb) $-\\dfrac{1}{2}x^2 = -8 \\Leftrightarrow x^2 = 16 \\Leftrightarrow x = \\pm 4$. Vậy $M_1(4;-8)$ và $M_2(-4;-8)$.', allowHandwrittenImage: true },
      maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
      rubric: [{ id: 'r1', label: 'Bảng giá trị & Đồ thị (P)', maxScore: 0.75, description: 'Đủ 5 điểm đối xứng qua Oy, nét vẽ mượt.' }, { id: 'r2', label: 'Tìm đủ 2 điểm M', maxScore: 0.75, description: 'Giải ra cả x = 4 và x = -4, kết luận tọa độ.' }],
      solutionMd: 'a) Lập bảng đủ 5 điểm đối xứng qua $Oy$ và vẽ trơn.\nb) Thay $y = -8$: $-\\frac{1}{2}x^2 = -8 \\Leftrightarrow x = \\pm 4 \\implies M_1(4;-8), M_2(-4;-8)$.',
      quickTipMd: 'Hệ số $a = -1/2 < 0$: Parabol nằm hoàn toàn phía DƯỚI trục $Ox$ và có 2 nghiệm $\\pm 4$!',
    },
    {
      id: 'ts10-m-b2', examId: 'exam-toan9-ts10-hcm-merged-full7', sectionIndex: 1, sectionLabel: 'Bài 2 · PT bậc hai & Viète (1,0đ)', questionOrder: 2, questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'HIEU', topicTag: 'Hệ thức Viète',
      promptMd: 'Cho phương trình $x^2 - 5x + 3 = 0$. Không giải phương trình, hãy tính giá trị biểu thức $A = x_1^2 + x_2^2 - x_1 x_2$.',
      correctAnswer: { sampleAnswerMd: '$\\Delta = 25 - 12 = 13 > 0 \\implies$ PT có 2 nghiệm phân biệt. Theo Viète: $S = x_1 + x_2 = 5$, $P = x_1 x_2 = 3$. $A = (x_1 + x_2)^2 - 3x_1 x_2 = 5^2 - 3\\cdot 3 = 16$.', allowHandwrittenImage: true },
      maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
      rubric: [{ id: 'r1', label: 'Chứng minh có 2 nghiệm & Viète', maxScore: 0.5, description: 'Tính Δ > 0 và viết đúng S, P.' }, { id: 'r2', label: 'Biến đổi & Tính đúng giá trị A', maxScore: 0.5, description: 'A = S² - 3P = 16.' }],
      solutionMd: 'Bước 1: Kiểm tra $\\Delta = (-5)^2 - 4\\cdot 1\\cdot 3 = 13 > 0$ (nếu quên bước này Sở TP.HCM trừ ngay 0,25đ!).\nBước 2: Viète $S = 5, P = 3$.\nBước 3: $A = S^2 - 3P = 25 - 9 = \\mathbf{16}$.',
      quickTipMd: 'BẮT BUỘC chứng minh $\\Delta \\ge 0$ (hoặc $ac < 0$) trước khi viết "Theo định lí Viète"!',
    },
    {
      id: 'ts10-m-b3', examId: 'exam-toan9-ts10-hcm-merged-full7', sectionIndex: 2, sectionLabel: 'Bài 3 · Xác suất – Thống kê thực tế (1,0đ)', questionOrder: 3, questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'HIEU', topicTag: 'Xác suất – Thống kê',
      promptMd: 'Một hộp chứa 4 thẻ ghi các số $1, 2, 3, 4$. Bạn An rút ngẫu nhiên lần lượt 2 thẻ (không hoàn lại) để ghép thành số tự nhiên có 2 chữ số (thẻ đầu làm hàng chục, thẻ sau làm hàng đơn vị). Tính xác suất để số tạo thành chia hết cho $3$.',
      correctAnswer: { sampleAnswerMd: 'Không gian mẫu có $4 \\times 3 = 12$ số. Các số chia hết cho 3 (tổng chữ số chia hết 3) gồm: $12, 21, 24, 42$ (4 số). Xác suất $P = 4/12 = 1/3$.', allowHandwrittenImage: true },
      maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
      rubric: [{ id: 'r1', label: 'Chứng minh có 2 nghiệm & Viète', maxScore: 0.5, description: 'Tính Δ > 0 và viết đúng S, P.' }, { id: 'r2', label: 'Biến đổi & Tính đúng giá trị A', maxScore: 0.5, description: 'A = S² - 3P = 16.' }],
      solutionMd: 'Tổng số kết quả đồng khả năng: $n(\\Omega) = 4\\times 3 = 12$.\nCác cặp có tổng chia hết cho 3: $(1,2)$ và $(2,4) \\implies 4$ số: $12, 21, 24, 42$.\nXác suất $P = \\dfrac{4}{12} = \\mathbf{\\dfrac{1}{3}}$.',
      quickTipMd: 'Rút không hoàn lại $\\to$ không có số hai chữ số giống nhau ($11, 22, 33, 44$)!',
    },
    {
      id: 'ts10-m-b4', examId: 'exam-toan9-ts10-hcm-merged-full7', sectionIndex: 2, sectionLabel: 'Bài 4 · Biểu thức thực tế theo x (1,5đ)', questionOrder: 4, questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Biểu thức thực tế theo x',
      promptMd: 'Một khu vườn hình chữ nhật tại Thủ Dầu Một (Bình Dương) có chiều dài $24\\text{ m}$ và chiều rộng $16\\text{ m}$. Người ta làm một lối đi rộng $x\\text{ (m)}$ ($0 < x < 8$) bao quanh sát 4 mép bên trong vườn, phần còn lại ở giữa để trồng hoa.\n\na) Viết biểu thức theo $x$ biểu thị diện tích phần đất trồng hoa.\n\nb) Tìm $x$ để diện tích phần trồng hoa bằng $240\\text{ m}^2$.',
      correctAnswer: { sampleAnswerMd: 'a) $S(x) = (24 - 2x)(16 - 2x) = 4x^2 - 80x + 384\\text{ (m}^2\\text{)}$.\nb) $4x^2 - 80x + 384 = 240 \\Leftrightarrow x^2 - 20x + 36 = 0 \\Leftrightarrow x = 2$ (nhận) hoặc $x = 18$ (loại vì $x < 8$). Vậy lối đi rộng $2\\text{ m}$.', allowHandwrittenImage: true },
      maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
      rubric: [{ id: 'r1', label: 'Bảng giá trị & Đồ thị (P)', maxScore: 0.75, description: 'Đủ 5 điểm đối xứng qua Oy, nét vẽ mượt.' }, { id: 'r2', label: 'Tìm đủ 2 điểm M', maxScore: 0.75, description: 'Giải ra cả x = 4 và x = -4, kết luận tọa độ.' }],
      solutionMd: 'a) Hai phía lối đi bị bớt $2x$ ở cả chiều dài và chiều rộng $\\implies S(x) = (24 - 2x)(16 - 2x) = 4x^2 - 80x + 384$.\nb) Giải $4x^2 - 80x + 144 = 0 \\Leftrightarrow x^2 - 20x + 36 = 0 \\implies x = 2\\text{ m}$ (loại $x = 18$).',
      quickTipMd: 'Bẫy hay quên: lối đi bao quanh 4 mép thì mỗi chiều phải trừ **$2x$**, không phải $x$!',
    },
    {
      id: 'ts10-m-b5', examId: 'exam-toan9-ts10-hcm-merged-full7', sectionIndex: 2, sectionLabel: 'Bài 5 · Hình học không gian thực tế (1,0đ)', questionOrder: 5, questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hình trụ – Hình cầu thực tế',
      promptMd: 'Một cốc nước hình trụ có bán kính đáy $R = 4\\text{ cm}$, đang chứa nước cao $10\\text{ cm}$. Người ta thả chìm hoàn toàn $3$ viên bi sắt hình cầu cùng bán kính $r = 2\\text{ cm}$ vào cốc (nước không tràn). Hỏi mực nước trong cốc dâng lên thêm bao nhiêu **cm**?',
      correctAnswer: { sampleAnswerMd: 'Thể tích 3 viên bi: $V = 3\\cdot \\dfrac{4}{3}\\pi r^3 = 4\\pi\\cdot 8 = 32\\pi\\text{ cm}^3$. Chiều cao nước dâng $\\Delta h = \\dfrac{V}{\\pi R^2} = \\dfrac{32\\pi}{16\\pi} = 2\\text{ cm}$.', allowHandwrittenImage: true },
      maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
      rubric: [{ id: 'r1', label: 'Chứng minh có 2 nghiệm & Viète', maxScore: 0.5, description: 'Tính Δ > 0 và viết đúng S, P.' }, { id: 'r2', label: 'Biến đổi & Tính đúng giá trị A', maxScore: 0.5, description: 'A = S² - 3P = 16.' }],
      solutionMd: 'Thể tích phần nước dâng lên đúng bằng thể tích $3$ viên bi:\n$\\pi R^2\\cdot \\Delta h = 3\\cdot \\dfrac{4}{3}\\pi r^3 \\implies \\Delta h = \\dfrac{4r^3}{R^2} = \\dfrac{4\\cdot 8}{16} = \\mathbf{2\\text{ cm}}$.',
      quickTipMd: 'Đừng vội nhân $\\pi = 3{,}14$ — giữ nguyên $\\pi$ để triệt tiêu đẹp cả tử và mẫu!',
    },
    {
      id: 'ts10-m-b6', examId: 'exam-toan9-ts10-hcm-merged-full7', sectionIndex: 2, sectionLabel: 'Bài 6 · Hệ PT thực tế (1,0đ)', questionOrder: 6, questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hệ phương trình thực tế',
      promptMd: 'Một trường THCS tổ chức cho $420$ học sinh đi tham quan Địa đạo Củ Chi bằng $11$ xe du lịch gồm hai loại: xe $45$ chỗ và xe $30$ chỗ (tất cả xe đều chở vừa đủ chỗ, không thừa không thiếu). Hỏi nhà trường đã thuê mỗi loại bao nhiêu xe?',
      correctAnswer: { sampleAnswerMd: 'Gọi $x, y \\in \\mathbb{N}^*$ là số xe 45 chỗ và 30 chỗ: $x + y = 11$ và $45x + 30y = 420 \\implies x = 6$ xe 45 chỗ, $y = 5$ xe 30 chỗ.', allowHandwrittenImage: true },
      maxScore: 1.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
      rubric: [{ id: 'r1', label: 'Chứng minh có 2 nghiệm & Viète', maxScore: 0.5, description: 'Tính Δ > 0 và viết đúng S, P.' }, { id: 'r2', label: 'Biến đổi & Tính đúng giá trị A', maxScore: 0.5, description: 'A = S² - 3P = 16.' }],
      solutionMd: 'Hệ phương trình: $\\begin{cases} x + y = 11 \\\\ 45x + 30y = 420 \\end{cases} \\Leftrightarrow \\begin{cases} x + y = 11 \\\\ 3x + 2y = 28 \\end{cases} \\implies x = 6,\\; y = 5$ (nhận).',
      quickTipMd: 'Nhớ điều kiện $x, y \\in \\mathbb{N}^*$ và ghi rõ đơn vị "xe" trong câu kết luận!',
    },
    {
      id: 'ts10-m-b7', examId: 'exam-toan9-ts10-hcm-merged-full7', sectionIndex: 3, sectionLabel: 'Bài 7 · Hình học phẳng 3 câu (3,0đ)', questionOrder: 7, questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Mô hình trực tâm & Tứ giác nội tiếp',
      promptMd: 'Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O)$. Hai đường cao $BE, CF$ cắt nhau tại $H$, $AH$ cắt $BC$ tại $D$.\n\na) Chứng minh hai tứ giác $AEHF$ và $BFEC$ nội tiếp.\n\nb) Chứng minh $AE\\cdot AC = AF\\cdot AB$.\n\nc) Kẻ đường kính $AK$ của $(O)$. Chứng minh tứ giác $BHCK$ là hình bình hành và $H, M, K$ thẳng hàng (với $M$ là trung điểm $BC$).',
      correctAnswer: { sampleAnswerMd: 'a) $AEHF$ có $\\widehat{AEH}+\\widehat{AFH}=180^\\circ$; $BFEC$ có $\\widehat{BFC}=\\widehat{BEC}=90^\\circ$ cùng nhìn $BC$.\nb) $\\triangle AEB \\sim \\triangle AFC$ (g.g) $\\implies AE\\cdot AC = AF\\cdot AB$.\nc) $\\widehat{ABK}=\\widehat{ACK}=90^\\circ \\implies BK\\parallel CH,\\; CK\\parallel BH \\implies BHCK$ là hình bình hành $\\implies$ hai đường chéo $BC, HK$ cắt nhau tại trung điểm $M$ nên $H, M, K$ thẳng hàng.', allowHandwrittenImage: true },
      maxScore: 3.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 3.0 },
      rubric: [{ id: 'r1', label: 'Câu a · Tứ giác nội tiếp', maxScore: 1.0, description: 'Chứng minh chặt chẽ AEHF và BFEC nội tiếp.' }, { id: 'r2', label: 'Câu b · Hệ thức tích', maxScore: 1.0, description: 'Tam giác đồng dạng suy ra AE·AC = AF·AB.' }, { id: 'r3', label: 'Câu c · Hình bình hành & Thẳng hàng', maxScore: 1.0, description: 'Chứng minh BHCK là hình bình hành ⇒ H, M, K thẳng hàng.' }],
      solutionMd: 'Đây là **Mô hình Trực tâm số 1** kinh điển nhất của TS10 TP.HCM!\n- Câu a: Dùng tổng 2 góc đối $180^\\circ$ và 2 đỉnh kề cùng nhìn 1 cạnh dưới góc $90^\\circ$.\n- Câu b: Xét $\\triangle AEB \\sim \\triangle AFC$ (góc $A$ chung và góc vuông).\n- Câu c: Góc nội tiếp chắn nửa đường tròn $AK$ suy ra $BK \\perp AB \\Rightarrow BK \\parallel CH$, tương tự $CK \\parallel BH \\Rightarrow BHCK$ là hình bình hành $\\Rightarrow H, M, K$ thẳng hàng!',
      quickTipMd: 'Thuộc nằm lòng mô hình Trực tâm + Đường kính $AK$: luôn sinh ra hình bình hành $BHCK$ và trung điểm $M$ của $BC$ thẳng hàng với $H, K$!',
    },
  ],
}

// =========================================================================
// 9. KHTN 9 · TIẾNG ANH 9 (CV 14084) · SỬ–ĐỊA 9 · LỊCH SỬ 12 HK1 · ĐỊA LÍ 12 HK1 · VẬT LÍ 12 HK2 · HÓA 12 HK2
// =========================================================================
const KHTN_9_CK1_HCM = buildStandard3PartExam({
  id: 'exam-khtn9-ck1-hcm-merged',
  slug: 'khtn9-ck1-so-hcm-mo-rong-2026',
  title: 'Đề Cuối HK1 KHTN 9 · Sở GD-ĐT TP.HCM Mở Rộng (Lí · Hóa · Sinh tích hợp CV 7991)',
  preset: 'PERIODIC_7991',
  grade: 9,
  subjectCode: 'KHTN',
  durationMinutes: 60,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'KHTN 9 · CV 7991', 'Đề Thầy Hịp'],
  mcqPoints: 0.5,
  saPoints: 0.5,
  mcqs: [
    ['KHTN 9 · Vật lí (Cơ năng)', 'Một vật khối lượng $2\\text{ kg}$ chuyển động với vận tốc $5\\text{ m/s}$ có động năng bằng:', ['$25\\text{ J}$', '$50\\text{ J}$', '$10\\text{ J}$', '$5\\text{ J}$'], 'A', '$W_d = \\frac{1}{2}mv^2 = 0{,}5\\cdot 2\\cdot 25 = 25\\text{ J}$.', 'Quên bình phương vận tốc $v^2$ là lỗi sai hay gặp nhất!'],
    ['KHTN 9 · Vật lí (Định luật Ohm)', 'Đặt hiệu điện thế $12\\text{ V}$ vào hai đầu điện trở $R = 24\\,\\Omega$. Cường độ dòng điện qua điện trở bằng:', ['$0{,}5\\text{ A}$', '$2\\text{ A}$', '$288\\text{ A}$', '$12\\text{ A}$'], 'A', '$I = U/R = 12/24 = 0{,}5\\text{ A}$.', 'Tam giác Ohm: $U = I\\cdot R$!'],
    ['KHTN 9 · Vật lí (Khúc xạ)', 'Khi tia sáng truyền từ không khí vào nước (chiết suất lớn hơn) với góc tới $i > 0$, góc khúc xạ $r$ sẽ:', ['Nhỏ hơn góc tới ($r < i$)', 'Lớn hơn góc tới ($r > i$)', 'Bằng $90^\\circ$', 'Bằng $0^\\circ$'], 'A', 'Từ môi trường chiết quang kém sang chiết quang hơn, tia khúc xạ lệch lại GẦN pháp tuyến ($r < i$).', 'Nhớ mẹo: vào nước → chật hơn → tia sáng ép sát pháp tuyến ($r < i$)!'],
    ['KHTN 9 · Hóa học (Dãy hoạt động)', 'Kim loại nào sau đây tác dụng được với dung dịch $\\text{HCl}$ loãng giải phóng khí $\\text{H}_2$?', ['Zinc ($\\text{Zn}$)', 'Copper ($\\text{Cu}$)', 'Silver ($\\text{Ag}$)', 'Gold ($\\text{Au}$)'], 'A', 'Kim loại đứng trước H trong dãy hoạt động (như $\\text{Zn, Fe, Mg, Al}$) mới đẩy được $\\text{H}_2$ khỏi dung dịch $\\text{HCl}$.', 'Câu thần chú: Khi Nào Bạn Cần May Áo Záp Sắt... (trước H)!'],
    ['KHTN 9 · Hóa học (Alkene)', 'Khí nào sau đây làm mất màu dung dịch nước bromine ($\\text{Br}_2$) ngay ở điều kiện thường?', ['Ethylene ($\\text{C}_2\\text{H}_4$)', 'Methane ($\\text{CH}_4$)', 'Ethane ($\\text{C}_2\\text{H}_6$)', 'Carbon dioxide ($\\text{CO}_2$)'], 'A', 'Ethylene có liên kết đôi $\\text{C=C}$ tham gia phản ứng cộng với $\\text{Br}_2$.', 'Nhận biết Alkene (nối đôi) dùng nước bromine!'],
    ['KHTN 9 · Hóa học (Ethanol)', 'Chất lỏng $\\text{C}_2\\text{H}_5\\text{OH}$ (Ethylic alcohol) phản ứng được với kim loại nào sau đây giải phóng khí $\\text{H}_2$?', ['Sodium ($\\text{Na}$)', 'Copper ($\\text{Cu}$)', 'Iron ($\\text{Fe}$)', 'Silver ($\\text{Ag}$)'], 'A', 'Nhóm $-\\text{OH}$ trong ethanol tác dụng với kim loại kiềm $\\text{Na}$ giải phóng $\\text{H}_2$.', 'Chỉ kim loại kiềm ($\\text{Na, K}$) mới tác dụng trực tiếp với $-\\text{OH}$ của alcohol!'],
    ['KHTN 9 · Sinh học (Mendel)', 'Theo quy luật phân li của Mendel, phép lai hai cơ thể dị hợp $Aa \\times Aa$ (trội hoàn toàn) cho tỉ lệ kiểu hình ở $F_1$ là:', ['$3$ trội : $1$ lặn', '$1$ trội : $1$ lặn', '$100\\%$ trội', '$1$ trội : $2$ trung gian : $1$ lặn'], 'A', '$Aa \\times Aa \\to 1AA : 2Aa : 1aa \\implies 3$ trội : $1$ lặn.', 'Thấy $F_2$ tỉ lệ $3:1$ chốt ngay bố mẹ đều dị hợp $Aa \\times Aa$!'],
    ['KHTN 9 · Sinh học (DNA)', 'Theo nguyên tắc bổ sung trong phân tử DNA mạch kép, nucleotide loại Adenine ($A$) luôn liên kết với:', ['Thymine ($T$) bằng $2$ liên kết hydrogen', 'Guanine ($G$) bằng $3$ liên kết hydrogen', 'Uracil ($U$)', 'Cytosine ($C$)'], 'A', 'Trong DNA: $A = T$ (2 LK H) và $G = C$ (3 LK H).', 'Chỉ có RNA mới dùng Uracil ($U$)!'],
  ],
  tfs: [
    [
      'KHTN 9 · Mạch điện & Công suất (Vật lí)',
      'Mắc nối tiếp hai điện trở $R_1 = 10\\,\\Omega$ và $R_2 = 20\\,\\Omega$ vào nguồn điện $U = 15\\text{ V}$.',
      [
        ['Điện trở tương đương của đoạn mạch là $R_{\\text{tđ}} = 30\\,\\Omega$.', true],
        ['Cường độ dòng điện chạy qua mạch chính là $I = 0{,}5\\text{ A}$.', true],
        ['Hiệu điện thế giữa hai đầu $R_2$ là $10\\text{ V}$.', true],
        ['Công suất tỏa nhiệt toàn mạch bằng $15\\text{ W}$.', false],
      ],
      'a) Đúng: $10 + 20 = 30\\,\\Omega$.\nb) Đúng: $I = 15/30 = 0{,}5\\text{ A}$.\nc) Đúng: $U_2 = 0{,}5\\cdot 20 = 10\\text{ V}$.\nd) Sai: $P = U\\cdot I = 15\\cdot 0{,}5 = 7{,}5\\text{ W} \\neq 15\\text{ W}$.',
      'Mạch nối tiếp: $I$ bằng nhau, $R_{\\text{tđ}} = R_1 + R_2$, $P = UI$!',
    ],
    [
      'KHTN 9 · Kim loại + Acid (Hóa học)',
      'Cho $5{,}6\\text{ gam}$ bột sắt ($\\text{Fe}, M = 56$) tác dụng vừa đủ với $200\\text{ mL}$ dung dịch $\\text{HCl}$.',
      [
        ['Số mol $\\text{Fe}$ phản ứng là $0{,}1\\text{ mol}$.', true],
        ['Thể tích khí $\\text{H}_2$ thu được ở điều kiện chuẩn ($24{,}79\\text{ L/mol}$) là $2{,}479\\text{ lít}$.', true],
        ['Muối tạo thành trong dung dịch là $\\text{FeCl}_3$.', false],
        ['Nồng độ mol của dung dịch $\\text{HCl}$ đã dùng là $1{,}0\\text{ M}$.', true],
      ],
      'a) Đúng: $5{,}6 / 56 = 0{,}1$.\nb) Đúng: $n_{\\text{H}_2} = 0{,}1 \\implies V = 2{,}479\\text{ L}$.\nc) Sai: $\\text{Fe} + 2\\text{HCl} \\to \\mathbf{\\text{FeCl}_2} + \\text{H}_2$ (chỉ lên hóa trị II!).\nd) Đúng: $n_{\\text{HCl}} = 0{,}2 \\implies C_M = 0{,}2 / 0{,}2 = 1{,}0\\text{ M}$.',
      'Bẫy kinh điển KHTN 9: $\\text{Fe} + \\text{HCl}$ tạo muối sắt (II) **$\\text{FeCl}_2$** và ở đkc nhớ nhân **$24{,}79$** (không phải $22{,}4$)!',
    ],
  ],
  sas: [
    ['Công suất điện', 'Một bếp điện ghi $220\\text{ V} - 1100\\text{ W}$ hoạt động bình thường trong $2$ giờ tiêu thụ bao nhiêu **kWh** (số điện)?', '2.2', 2.2, '$A = P\\cdot t = 1{,}1\\text{ kW}\\cdot 2\\text{ h} = \\mathbf{2{,}2\\text{ kWh}}$.', 'Đổi W sang kW (chia $1000$) rồi nhân số giờ!'],
    ['Độ cồn Ethanol', 'Trong $500\\text{ mL}$ dung dịch cồn y tế $70^\\circ$ có chứa bao nhiêu **mL** ethanol nguyên chất?', '350', 350, '$V_{\\text{etanol}} = 500\\cdot 70\\% = \\mathbf{350\\text{ mL}}$.', 'Độ cồn = $\\dfrac{V_{\\text{etanol}}}{V_{\\text{dd}}}\\cdot 100$!'],
    ['Thế năng trọng trường', 'Nâng quả tạ $4\\text{ kg}$ lên cao $2{,}5\\text{ m}$ (lấy $g = 10\\text{ m/s}^2$). Thế năng trọng trường bằng bao nhiêu **J**?', '100', 100, '$W_t = 10mh = 10\\cdot 4\\cdot 2{,}5 = \\mathbf{100\\text{ J}}$.', '$W_t = P\\cdot h = 10mh$!'],
    ['Chiết suất Snell', 'Tia sáng truyền trong chân không vận tốc $3\\cdot 10^8\\text{ m/s}$ vào thủy tinh có chiết suất $n = 1{,}5$. Tốc độ ánh sáng trong thủy tinh là $a\\cdot 10^8\\text{ m/s}$. Tìm $a$.', '2', 2, '$v = c / n = 3\\cdot 10^8 / 1{,}5 = 2\\cdot 10^8\\text{ m/s} \\implies a = \\mathbf{2}$.', '$v = c/n$!'],
    ['Số mol khí đkc', 'Ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$), $0{,}2\\text{ mol}$ khí $\\text{CO}_2$ chiếm thể tích bằng bao nhiêu **lít** (nhập 3 chữ số thập phân)?', '4.958', 4.958, '$V = 0{,}2\\cdot 24{,}79 = \\mathbf{4{,}958\\text{ lít}}$.', 'Chuẩn SGK mới GDPT 2018 dùng $V = 24{,}79\\cdot n$!'],
    ['Liên kết Hydrogen DNA', 'Một đoạn gen có $A = 400$ và $G = 600$ nucleotide. Tổng số liên kết hydrogen $H$ của đoạn gen bằng bao nhiêu?', '2600', 2600, '$H = 2A + 3G = 2(400) + 3(600) = 800 + 1800 = \\mathbf{2600}$.', '$H = 2A + 3G$!'],
  ],
})

const TIENG_ANH_9_CK1_HCM = buildStandard3PartExam({
  id: 'exam-tienganh9-ck1-hcm-merged',
  slug: 'tieng-anh-9-ck1-cv14084-so-hcm-mo-rong',
  title: 'Đề Cuối HK1 Tiếng Anh 9 · Sở GD-ĐT TP.HCM Mở Rộng (Chuẩn CV 14084 · Word Form & Dictionary)',
  preset: 'HCM_GRADE_10_2027',
  grade: 9,
  subjectCode: 'TIENG_ANH_THCS',
  durationMinutes: 60,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'CV 14084 TS10 Anh', 'Đề Thầy Hịp'],
  mcqPoints: 0.5,
  saPoints: 0.5,
  mcqs: [
    ['Pronunciation -ed', 'Choose the word whose underlined `-ed` part is pronounced differently:', ['wanted', 'played', 'lived', 'cleaned'], 'A', '`wanted` đọc `/ɪd/` (trước `-ed` là `t`); các từ còn lại đọc `/d/`.', 'Thần chú `-ed`: `t, d` → `/ɪd/`!'],
    ['Word Stress', 'Choose the word with a different main stress pattern:', ['celebrate', 'tradition', 'historic', 'pollution'], 'A', '`CElebrate` nhấn âm 1; `traDItion`, `hisTOric`, `polLUtion` đều nhấn âm 2 (ngay trước `-tion/-ic`).', 'Đuôi `-tion, -ic` luôn nhấn ngay âm tiết TRƯỚC nó!'],
    ['Wish Clause', 'Lan wishes she ___ enough time to visit Con Dao Island this summer.', ['had', 'has', 'will have', 'having'], 'A', 'Ước muốn trái hiện tại: `S + wish + S + V2/ed (had)`.', 'Câu `wish` ở hiện tại luôn lùi 1 thì về Quá khứ đơn!'],
    ['Phrasal Verb', 'To protect the local craft village, young artisans decided to ___ their ancestors’ pottery techniques.', ['pass down', 'turn off', 'look up', 'break down'], 'A', '`pass down` = truyền lại cho thế hệ sau.', 'Unit 1 Local Community cực hay ra `pass down` & `hand down`!'],
    ['Reported Speech', 'Minh asked me where ___ the previous weekend.', ['I had gone', 'did I go', 'I went', 'had I gone'], 'A', 'Câu hỏi tường thuật: bỏ đảo ngữ (`S + V` lùi thì từ QKĐ sang QKHT `had gone`).', 'Cấm đảo trợ động từ trong câu tường thuật!'],
    ['Double Comparison', 'The ___ the city becomes, the higher the demand for metro lines is.', ['more crowded', 'most crowded', 'crowded', 'crowder'], 'A', 'So sánh kép: `The + so sánh hơn..., the + so sánh hơn...`.', 'Thấy `The ..., the higher` → chốt ngay so sánh hơn `more crowded`!'],
    ['Conjunction', '___ the heavy rain, volunteers still cleaned up the canal in Thu Duc.', ['Despite', 'Although', 'Because', 'However'], 'A', 'Sau chỗ trống là cụm danh từ `the heavy rain` → dùng `Despite`.', '`Despite + N/V-ing` ≠ `Although + S + V`!'],
    ['Communication', 'Nam: "Congratulations on winning the first prize in the Science Fair!" — Hoa: "___"', ['Thank you! That’s very kind of you.', 'You’re welcome.', 'Never mind.', 'It doesn’t matter.'], 'A', 'Đáp lại lời khen/chúc mừng luôn cảm ơn lịch sự.', 'Không dùng "You’re welcome" để đáp lời chúc mừng!'],
  ],
  tfs: [
    [
      'Reading · Traditional Craft Villages near Ho Chi Minh City',
      'Read the text: *"Pottery villages in Lai Thieu (Binh Duong) have survived for over a century. Today, artisans combine hand-painted floral motifs with eco-friendly kilns so their products appeal to both domestic buyers and international tourists."*',
      [
        ['Pottery making in Lai Thieu has a history of more than 100 years.', true],
        ['Modern artisans have completely stopped hand-painting floral designs.', false],
        ['Eco-friendly kilns help the craft village attract both local and foreign customers.', true],
        ['The passage shows how traditional crafts adapt to modern green trends.', true],
      ],
      'a) Đúng ("over a century").\nb) Sai: nghệ nhân vẫn kết hợp vẽ tay hoa văn ("combine hand-painted floral motifs").\nc) Đúng.\nd) Đúng.',
      'Soi từ khóa `"over a century" = > 100 years` và từ bẫy `"completely stopped"`!',
    ],
    [
      'Dictionary Entry Practice (CV 14084)',
      'Study the dictionary entry for **heritage** (noun): *1. the history, traditions and qualities that a country or society has had for many years (e.g., **cultural heritage**, **preserve our heritage**, **World Heritage Site**).*',
      [
        ['"cultural heritage" is a natural collocation shown in the dictionary entry.', true],
        ['The verb "preserve" can be used directly before "our heritage".', true],
        ['"heritage" is classified as an adjective in this entry.', false],
        ['"World Heritage Site" refers to recognized places of global cultural or natural value.', true],
      ],
      'a) Đúng.\nb) Đúng.\nc) Sai: từ điển ghi rõ `(noun)` — danh từ!\nd) Đúng.',
      'Dạng câu 35–36 đặc trưng CV 14084 TP.HCM: đọc kỹ từ loại `(n/v/adj)` và các cụm in đậm trong khung từ điển!',
    ],
  ],
  sas: [
    ['Word Form · Noun', 'Use the correct form: Air ___ (POLLUTE) is a major concern in big cities.', 'pollution', undefined, 'Sau danh từ ghép `Air` cần danh từ → **pollution**.', 'Air pollution = ô nhiễm không khí!'],
    ['Word Form · Adjective', 'Use the correct form: Hoi An is famous for its ___ (HISTORY) buildings.', 'historic', undefined, 'Trước danh từ `buildings` chỉ công trình nổi tiếng mang dấu ấn lịch sử → **historic**.', 'Phân biệt `historic` (nổi tiếng lịch sử) vs `historical` (thuộc về sử học)!'],
    ['Word Form · Adverb', 'Use the correct form: Students should manage their study time ___ (EFFECTIVE).', 'effectively', undefined, 'Bổ nghĩa cho động từ `manage` dùng trạng từ → **effectively**.', 'V thường + Adv (`-ly`)!'],
    ['Sentence Rewrite · Used to', 'Complete with TWO words: "My grandfather lived in Vung Tau when he was young." = "My grandfather ___ live in Vung Tau."', 'used to', undefined, 'Thói quen/sự việc trong quá khứ nay không còn: **used to** + V nguyên mẫu.', 'Nhớ có `-d` trong `used to`!'],
    ['Sentence Rewrite · Suggest', 'Complete with ONE word: "Why don’t we take the Metro to Ben Thanh?" = "She suggested ___ the Metro to Ben Thanh."', 'taking', undefined, 'Cấu trúc `suggest + V-ing` → **taking**.', 'Sau `suggest` không có `that` thì dùng ngay `V-ing`!'],
    ['Dictionary Collocation', 'Fill in ONE word from the entry above: We must work together to ___ our heritage for future generations.', 'preserve', undefined, 'Khớp cụm in đậm trong từ điển: `preserve our heritage`.', 'Quét trực tiếp cụm in đậm trong khung từ điển!'],
  ],
})

const SU_DIA_9_CK1_HCM = buildStandard3PartExam({
  id: 'exam-sudia9-ck1-hcm-merged',
  slug: 'lich-su-dia-li-9-ck1-so-hcm-mo-rong',
  title: 'Đề Cuối HK1 Lịch sử & Địa lí 9 · Sở GD-ĐT TP.HCM Mở Rộng (Tích hợp CV 7991)',
  preset: 'PERIODIC_7991',
  grade: 9,
  subjectCode: 'DIA_LI_THCS',
  durationMinutes: 60,
  tags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Lịch sử & Địa lí 9', 'Đề Thầy Hịp'],
  mcqPoints: 0.5,
  saPoints: 0.5,
  mcqs: [
    ['Lịch sử 9 · Đảng ra đời', 'Sự kiện đầu năm 1930 chấm dứt cuộc khủng hoảng về đường lối cứu nước ở Việt Nam là:', ['Thành lập Đảng Cộng sản Việt Nam', 'Phong trào Cần vương', 'Khởi nghĩa Yên Thế', 'Chiến thắng Điện Biên Phủ'], 'A', 'Nguyễn Ái Quốc chủ trì hợp nhất 3 tổ chức cộng sản lập Đảng (3/2/1930).', 'Mốc vàng: 3/2/1930!'],
    ['Lịch sử 9 · Tháng Tám 1945', 'Nhân dân Sài Gòn – Gia Định vùng lên giành chính quyền thắng lợi trong Cách mạng tháng Tám vào ngày:', ['25/8/1945', '19/8/1945', '23/8/1945', '23/9/1945'], 'A', 'Hà Nội 19/8 → Huế 23/8 → Sài Gòn 25/8/1945.', 'Phân biệt 25/8 (Giành chính quyền) vs 23/9 (Nam Bộ kháng chiến)!'],
    ['Lịch sử 9 · Điện Biên Phủ', 'Chiến thắng lịch sử Điện Biên Phủ (7/5/1954) đập tan kế hoạch quân sự nào của Pháp – Mỹ?', ['Kế hoạch Na-va', 'Kế hoạch Rơ-ve', 'Kế hoạch Mác-san', 'Chiến tranh cục bộ'], 'A', '56 ngày đêm Điện Biên Phủ phá sản hoàn toàn Kế hoạch Na-va.', 'Điện Biên Phủ ↔ Kế hoạch Na-va!'],
    ['Lịch sử 9 · Chiến tranh lạnh', 'Hai siêu cường đứng đầu hai cực đối đầu trong thời kì Chiến tranh lạnh (1947–1989) là:', ['Liên Xô và Hoa Kỳ', 'Anh và Pháp', 'Trung Quốc và Nhật Bản', 'Đức và Ý'], 'A', 'Cục diện hai cực Xô – Mỹ chi phối quan hệ quốc tế nửa sau thế kỉ XX.', 'Hai cực Ianta = Liên Xô & Mỹ!'],
    ['Địa lí 9 · Dân cư', 'Cơ cấu dân số Việt Nam hiện nay có đặc điểm nổi bật là:', ['Đang trong giai đoạn cơ cấu dân số vàng nhưng già hóa nhanh', 'Tỉ lệ sinh trên 40‰', 'Dân số dưới 50 triệu người', 'Dân cư phân bố đều giữa đồng bằng và miền núi'], 'A', 'Quy mô $> 100$ triệu dân, lao động dồi dào nhưng cần chuẩn bị cho già hóa.', 'Dân số vàng = nguồn lao động dồi dào!'],
    ['Địa lí 9 · Đô thị hóa', 'Vùng kinh tế có tỉ lệ dân thành thị cao nhất cả nước hiện nay là:', ['Đông Nam Bộ', 'Tây Nguyên', 'Đồng bằng sông Cửu Long', 'Bắc Trung Bộ'], 'A', 'Đông Nam Bộ với siêu đô thị TP.HCM mở rộng dẫn đầu tỉ lệ đô thị hóa.', 'Đông Nam Bộ số 1 về đô thị hóa & FDI!'],
    ['Địa lí 9 · Công nghiệp', 'Mặt hàng công nghiệp chế biến chế tạo chiếm kim ngạch xuất khẩu lớn nhất của nước ta là:', ['Điện tử, máy vi tính, điện thoại và linh kiện', 'Than đá nguyên khai', 'Quặng bô-xít thô', 'Muối biển'], 'A', 'Điện tử – linh kiện là đầu tàu xuất khẩu công nghiệp Việt Nam.', 'Xu hướng công nghiệp hóa hiện đại!'],
    ['Địa lí 9 · Đông Nam Bộ mới', 'Cụm cảng nước sâu cửa ngõ quốc tế lớn nhất khu vực Đông Nam Bộ mở rộng là:', ['Cái Mép – Thị Vải', 'Cảng Cần Thơ', 'Cảng Đà Lạt', 'Cảng Lào Cai'], 'A', 'Cái Mép – Thị Vải đón trực tiếp tàu mẹ đi châu Âu và châu Mỹ.', 'Cái Mép – Thị Vải = cảng nước sâu tầm cỡ thế giới!'],
  ],
  tfs: [
    [
      'Lịch sử 9 · Kháng chiến chống Pháp 1945–1954',
      'Đánh giá các nhận định sau về giai đoạn 1945–1954 ở Việt Nam:',
      [
        ['Ngày 23/9/1945 là Ngày Nam Bộ kháng chiến, mở đầu cuộc kháng chiến chống Pháp quay lại xâm lược.', true],
        ['Chiến dịch Biên giới thu – đông 1950 giúp quân ta giành quyền chủ động trên chiến trường chính Bắc Bộ.', true],
        ['Hiệp định Giơ-ne-vơ 1954 lấy vĩ tuyến 16 làm giới tuyến quân sự tạm thời.', false],
        ['Đường lối kháng chiến chống Pháp của ta là toàn dân, toàn diện, trường kì và tự lực cánh sinh.', true],
      ],
      'a) Đúng.\nb) Đúng.\nc) Sai: Hiệp định Giơ-ne-vơ lấy **vĩ tuyến 17** (sông Bến Hải – Quảng Trị)!\nd) Đúng.',
      'Nhớ rõ: vĩ tuyến 16 là ranh giới quân Anh/Tưởng giải giáp Nhật năm 1945; còn Giơ-ne-vơ 1954 là **vĩ tuyến 17**!',
    ],
    [
      'Địa lí 9 · Đông Nam Bộ Mở Rộng & ĐBSCL',
      'Đánh giá các nhận định sau về kinh tế vùng phía Nam:',
      [
        ['Đông Nam Bộ dẫn đầu cả nước về thu hút vốn đầu tư trực tiếp nước ngoài (FDI) và GRDP.', true],
        ['Cây cao su là cây công nghiệp lâu năm chiếm diện tích lớn nhất tại Đông Nam Bộ.', true],
        ['Đồng bằng sông Cửu Long chỉ phát triển công nghiệp nặng, không có thế mạnh về lúa gạo và thủy sản.', false],
        ['Rừng ngập mặn Cần Giờ (TP.HCM) có vai trò sinh thái đặc biệt quan trọng bảo vệ môi trường ven biển.', true],
      ],
      'a) Đúng.\nb) Đúng.\nc) Sai: ĐBSCL là vựa lúa ($>50\\%$) và thủy sản lớn nhất cả nước!\nd) Đúng.',
      'Đối chiếu rõ thế mạnh từng vùng!',
    ],
  ],
  sas: [
    ['Mốc năm lịch sử', 'Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa vào năm nào?', '1945', 1945, 'Ngày $2/9/\\mathbf{1945}$ tại Quảng trường Ba Đình.', 'Mốc son lịch sử dân tộc!'],
    ['Mốc năm Điện Biên Phủ', 'Chiến thắng lịch sử Điện Biên Phủ toàn thắng vào ngày 7/5 năm nào?', '1954', 1954, 'Ngày $7/5/\\mathbf{1954}$.', 'Kết thúc 9 năm kháng chiến chống Pháp!'],
    ['Mật độ dân số TP.HCM mở rộng', 'Siêu đô thị có diện tích $6770\\text{ km}^2$ và dân số $14{,}217$ triệu người. Tính mật độ dân số trung bình (người/$\\text{km}^2$, làm tròn hàng đơn vị).', '2100', 2100, '$D = 14\\,217\\,000 / 6770 = \\mathbf{2100}$ người/$\\text{km}^2$.', 'Nhớ đổi triệu người ra người!'],
    ['Cán cân XNK', 'Một vùng kinh tế xuất khẩu $145$ tỉ USD và nhập khẩu $128$ tỉ USD. Cán cân xuất nhập khẩu bằng bao nhiêu **tỉ USD**?', '17', 17, '$145 - 128 = \\mathbf{17}$ tỉ USD (xuất siêu).', 'Cán cân = XK − NK!'],
    ['Năng suất lúa', 'Vùng ĐBSCL gieo trồng $3{,}8$ triệu ha lúa, đạt sản lượng $24{,}7$ triệu tấn. Năng suất lúa đạt bao nhiêu **tạ/ha**?', '65', 65, '$24{,}7\\times 10 / 3{,}8 = \\mathbf{65}$ tạ/ha.', 'Nhân 10 đổi tấn sang tạ!'],
    ['Tỉ trọng dân thành thị', 'Một thành phố có $10$ triệu dân, trong đó $7{,}8$ triệu người sống ở khu vực thành thị. Tỉ lệ dân thành thị bằng bao nhiêu **%**?', '78', 78, '$7{,}8 / 10 \\times 100\\% = \\mathbf{78\\%}$.', 'Dân thành thị chia tổng dân số nhân 100!'],
  ],
})

const NGU_VAN_12_CK1_HCM: ExamDefinition = {
  id: 'exam-nguvan12-ck1-hcm-merged',
  slug: 'ngu-van-12-ck1-so-hcm-mo-rong-2026',
  title: 'Đề Cuối HK1 Ngữ văn 12 · Sở GD-ĐT TP.HCM Mở Rộng (Ngữ liệu ngoài SGK · Đọc hiểu 4đ + Viết 6đ)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'NGU_VAN_THPT',
  schoolYear: '2026-2027',
  durationMinutes: 120,
  totalScore: 10,
  hcmContextTags: ['Sở TP.HCM Mới (HCM·BD·BR-VT)', 'Cuối HK1', 'Ngữ liệu ngoài SGK', 'Đề Thầy Hịp'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Đọc hiểu Văn bản ngoài SGK (4,0đ)', questionType: 'MCQ', questionCount: 4, pointsPerQuestion: 1.0, totalPoints: 4.0, scoringNote: '4 câu trắc nghiệm nhanh kiểm tra kĩ năng đọc hiểu' },
    { sectionIndex: 2, title: 'Phần II · Viết Nghị luận (Đoạn 200 chữ + Bài 600 chữ · 6,0đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 6.0, scoringNote: 'Chấm chuẩn Rubric Sở GD-ĐT TP.HCM' },
  ],
  questions: [
    {
      id: 'v12-ck1-q1', examId: 'exam-nguvan12-ck1-hcm-merged', sectionIndex: 1, sectionLabel: 'Phần I · Đọc hiểu (1,0đ)', questionOrder: 1, questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Thao tác lập luận',
      promptMd: 'Đọc đoạn ngữ liệu: *"Khi không gian sống và học tập mở rộng vượt qua những ranh giới địa lí quen thuộc, người trẻ đứng trước hai lựa chọn: thu mình trong vùng an toàn cũ kĩ hay chủ động nâng chuẩn tri thức để bước ra biển lớn. Nếu chỉ so sánh điểm xuất phát mà than phiền, ta tự tước đi cơ hội trưởng thành của chính mình."* Thao tác lập luận nổi bật được sử dụng trong đoạn văn là:',
      options: [{ key: 'A', textMd: 'Phân tích kết hợp bác bỏ và bình luận' }, { key: 'B', textMd: 'Miêu tả thuần túy' }, { key: 'C', textMd: 'Tự sự kể chuyện' }, { key: 'D', textMd: 'Thuyết minh khoa học' }],
      correctAnswer: { key: 'A' }, maxScore: 1.0, scoringRule: { mode: 'ALL_OR_NOTHING', points: 1.0 },
      solutionMd: 'Đoạn văn đặt ra hai lựa chọn đối lập, phân tích thái độ sống và bác bỏ tâm lí than phiền thụ động.',
      quickTipMd: 'Đoạn nghị luận nêu quan điểm đúng/sai luôn dùng phân tích, bình luận và bác bỏ!',
    },
    {
      id: 'v12-ck1-q2', examId: 'exam-nguvan12-ck1-hcm-merged', sectionIndex: 1, sectionLabel: 'Phần I · Đọc hiểu (1,0đ)', questionOrder: 2, questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Biện pháp tu từ',
      promptMd: 'Cụm từ **"bước ra biển lớn"** trong ngữ liệu trên sử dụng biện pháp tu từ nào?',
      options: [{ key: 'A', textMd: 'Ẩn dụ (chỉ môi trường hội nhập rộng lớn, cạnh tranh cao và giàu cơ hội)' }, { key: 'B', textMd: 'Nói quá' }, { key: 'C', textMd: 'Điệp ngữ' }, { key: 'D', textMd: 'Chơi chữ' }],
      correctAnswer: { key: 'A' }, maxScore: 1.0, scoringRule: { mode: 'ALL_OR_NOTHING', points: 1.0 },
      solutionMd: 'Ẩn dụ hình ảnh "biển lớn" gợi không gian phát triển rộng mở nhưng đòi hỏi bản lĩnh vững vàng.',
      quickTipMd: 'Barem tu từ TP.HCM luôn gồm 3 ý: Gọi tên + Nghệ thuật (gợi hình) + Nội dung (ý nghĩa biểu trưng)!',
    },
    {
      id: 'v12-ck1-q3', examId: 'exam-nguvan12-ck1-hcm-merged', sectionIndex: 1, sectionLabel: 'Phần I · Đọc hiểu (1,0đ)', questionOrder: 3, questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Thông điệp văn bản',
      promptMd: 'Thông điệp cốt lõi mà tác giả muốn gửi gắm tới thế hệ học sinh cuối cấp là gì?',
      options: [{ key: 'A', textMd: 'Chủ động nâng cao năng lực tự học và thích ứng thay vì thụ động lo sợ thay đổi' }, { key: 'B', textMd: 'Nên giữ nguyên cách học cũ, tránh mọi thử thách' }, { key: 'C', textMd: 'Điểm xuất phát quyết định hoàn toàn tương lai' }, { key: 'D', textMd: 'Không cần học ngoại ngữ và công nghệ' }],
      correctAnswer: { key: 'A' }, maxScore: 1.0, scoringRule: { mode: 'ALL_OR_NOTHING', points: 1.0 },
      solutionMd: 'Tác giả khích lệ tinh thần chủ động bứt phá khỏi vùng an toàn để thích nghi chuẩn mực cao hơn.',
      quickTipMd: 'Đọc câu kết đoạn để chốt nhanh thông điệp tích cực!',
    },
    {
      id: 'v12-ck1-q4', examId: 'exam-nguvan12-ck1-hcm-merged', sectionIndex: 1, sectionLabel: 'Phần I · Đọc hiểu (1,0đ)', questionOrder: 4, questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Phong cách ngôn ngữ',
      promptMd: 'Đoạn ngữ liệu trên mang đặc trưng của loại văn bản nào theo chương trình GDPT 2018?',
      options: [{ key: 'A', textMd: 'Văn bản nghị luận' }, { key: 'B', textMd: 'Văn bản hành chính – công vụ' }, { key: 'C', textMd: 'Truyện truyền kì' }, { key: 'D', textMd: 'Thơ lục bát' }],
      correctAnswer: { key: 'A' }, maxScore: 1.0, scoringRule: { mode: 'ALL_OR_NOTHING', points: 1.0 },
      solutionMd: 'Văn bản trình bày luận điểm, lí lẽ sắc bén để thuyết phục người đọc $\\to$ Văn bản nghị luận.',
      quickTipMd: 'SGK GDPT 2018 phân 3 loại văn bản chính: Văn học · Nghị luận · Thông tin!',
    },
    {
      id: 'v12-ck1-q5', examId: 'exam-nguvan12-ck1-hcm-merged', sectionIndex: 2, sectionLabel: 'Phần II · Viết đoạn văn 200 chữ (2,0đ)', questionOrder: 5, questionType: 'ESSAY', essayKind: 'LITERATURE_ESSAY', cognitiveLevel: 'VAN_DUNG', topicTag: 'Viết đoạn 200 chữ',
      promptMd: 'Viết đoạn văn nghị luận (khoảng **200 chữ**) trình bày suy nghĩ của anh/chị về ý nghĩa của **tinh thần chủ động thích ứng trước những chuẩn mực đánh giá mới** đối với học sinh Lớp 12 hiện nay.',
      correctAnswer: { sampleAnswerMd: 'Đoạn văn đảm bảo hình thức 1 đoạn (~200 chữ), giải thích "chủ động thích ứng", phân tích 2 ý nghĩa (biến áp lực đề thi phân hóa thành động lực nâng tầm tư duy; rèn bản lĩnh hội nhập đại học), nêu 1 dẫn chứng thật và bài học tự học hằng ngày.', minWords: 160, maxWords: 240, allowHandwrittenImage: true },
      maxScore: 2.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
      rubric: [{ id: 'r1', label: 'Hình thức 1 đoạn & Xác định đúng vấn đề', maxScore: 0.5, description: 'Đúng dung lượng ~200 chữ, không xuống dòng.' }, { id: 'r2', label: 'Lập luận, dẫn chứng & Diễn đạt', maxScore: 1.5, description: 'Lí lẽ sắc nét kèm 1 dẫn chứng xác thực.' }],
      solutionMd: 'Bố cục đoạn 200 chữ chuẩn Sở TP.HCM: Câu mở đoạn nêu trực tiếp luận đề → Giải thích ngắn gọn 1 câu → 2 lí lẽ sắc nét + 1 dẫn chứng thật → Phản đề ngắn → Bài học hành động bản thân.',
      quickTipMd: 'Tuyệt đối KHÔNG xuống dòng tách đoạn trong câu viết đoạn 200 chữ!',
    },
    {
      id: 'v12-ck1-q6', examId: 'exam-nguvan12-ck1-hcm-merged', sectionIndex: 2, sectionLabel: 'Phần II · Viết bài văn NLXH 600 chữ (4,0đ)', questionOrder: 6, questionType: 'ESSAY', essayKind: 'LITERATURE_ESSAY', cognitiveLevel: 'VAN_DUNG', topicTag: 'Bài văn NLXH 600 chữ (P-A-S-R)',
      promptMd: 'Từ gợi ý của ngữ liệu Đọc hiểu, hãy viết bài văn nghị luận (khoảng **600 chữ**) bàn về **cách người trẻ vượt qua tâm lí tự ti về điểm xuất phát để vươn lên khẳng định giá trị bản thân trong kỉ nguyên hội nhập**.',
      correctAnswer: { sampleAnswerMd: 'Triển khai trọn vẹn khung P-A-S-R: Mở bài ấn tượng → Thực trạng tâm lí so sánh/tự ti khi chuẩn mực cạnh tranh tăng cao → Nguyên nhân (chủ quan & khách quan) → Giải pháp 3 tầng (Cá nhân lập lộ trình tự học – Gia đình/Nhà trường đồng hành – Cộng đồng mở không gian trải nghiệm) kèm 2 dẫn chứng xác thực → Liên hệ bản thân sâu sắc.', minWords: 500, maxWords: 700, allowHandwrittenImage: true },
      maxScore: 4.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 4.0 },
      rubric: [{ id: 'r1', label: 'Bố cục & Xác định vấn đề', maxScore: 1.0, description: 'Đủ Mở – Thân – Kết, bám sát đề.' }, { id: 'r2', label: 'Khung P-A-S-R & Dẫn chứng', maxScore: 2.0, description: 'Giải pháp 3 tầng cụ thể + dẫn chứng đời sống TP.HCM.' }, { id: 'r3', label: 'Phản đề, sáng tạo & Diễn đạt', maxScore: 1.0, description: 'Văn phong mạch lạc, giàu cảm xúc.' }],
      solutionMd: 'Áp dụng khung **P-A-S-R** (Thực trạng → Nguyên nhân → Giải pháp 3 tầng + Dẫn chứng đời sống TP.HCM → Liên hệ bản thân). Có thể nộp sang tab **Viết AI** để AI chấm chi tiết từng câu!',
      quickTipMd: 'Luôn có 1 đoạn **phản đề ngắn** (phê phán thái độ thụ động hoặc tự cao ảo tưởng) để bật band 8,75–9,5!',
    },
  ],
}

export const HCM_MERGED_EXAMS_2026_PACK: ExamDefinition[] = [
  TOAN_12_CK1_HCM_MERGED_01,
  TOAN_12_CK1_HCM_MERGED_02,
  TOAN_12_CK2_HCM_MERGED,
  TOAN_9_CK1_HCM_MERGED_01,
  TOAN_9_TS10_HCM_MERGED_FULL7,
  LICH_SU_12_THPT_2027,
  DIA_LI_12_THPT_2027,
  VAT_LI_12_CK1_HCM,
  HOA_HOC_12_CK1_HCM,
  SINH_HOC_12_CK1_HCM,
  TIENG_ANH_12_CK1_HCM,
  NGU_VAN_12_CK1_HCM,
  KHTN_9_CK1_HCM,
  TIENG_ANH_9_CK1_HCM,
  SU_DIA_9_CK1_HCM,
]
