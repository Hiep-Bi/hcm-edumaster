import type { ExamDefinition, ExamQuestion, McqOptionKey, TrueFalseKey } from '@/types/exam'
import { THPT_PROGRESSIVE_TF_POINTS } from '@/lib/exam-presets'

const TF_RULE = {
  mode: 'PROGRESSIVE_TF' as const,
  pointsByCorrectCount: THPT_PROGRESSIVE_TF_POINTS,
}

const THPT_SECTIONS = [
  {
    sectionIndex: 1,
    title: 'Phần I · Trắc nghiệm 4 chọn 1 (12 câu)',
    questionType: 'MCQ' as const,
    questionCount: 12,
    pointsPerQuestion: 0.25,
    totalPoints: 3.0,
    scoringNote: '0,25đ / câu',
  },
  {
    sectionIndex: 2,
    title: 'Phần II · Đúng / Sai lũy tiến (4 câu)',
    questionType: 'TRUE_FALSE' as const,
    questionCount: 4,
    pointsPerQuestion: 1.0,
    totalPoints: 4.0,
    scoringNote: '1ý=0.1 · 2ý=0.25 · 3ý=0.5 · 4ý=1.0',
  },
  {
    sectionIndex: 3,
    title: 'Phần III · Trả lời ngắn (6 câu)',
    questionType: 'SHORT_ANSWER' as const,
    questionCount: 6,
    pointsPerQuestion: 0.5,
    totalPoints: 3.0,
    scoringNote: '0,5đ / câu',
  },
]

interface CompactMcq {
  topic: string
  prompt: string
  opts: [string, string, string, string]
  ans: McqOptionKey
  sol: string
  tip?: string
}

interface CompactTf {
  topic: string
  prompt: string
  stmts: [string, string, string, string]
  ans: [boolean, boolean, boolean, boolean]
  sol: string
  tip?: string
}

interface CompactShort {
  topic: string
  prompt: string
  accepted: string[]
  num: number
  tol?: number
  unit?: string
  sol: string
  tip?: string
}

function buildThptExam(spec: {
  id: string
  slug: string
  title: string
  tags: string[]
  mcqs: CompactMcq[]
  tfs: CompactTf[]
  shorts: CompactShort[]
}): ExamDefinition {
  const questions: ExamQuestion[] = []
  spec.mcqs.forEach((m, idx) => {
    questions.push({
      id: `${spec.id}-mcq-${idx + 1}`,
      examId: spec.id,
      sectionIndex: 1,
      sectionLabel: 'Phần I · MCQ',
      questionOrder: idx + 1,
      questionType: 'MCQ',
      cognitiveLevel: idx < 6 ? 'BIET' : 'HIEU',
      topicTag: m.topic,
      promptMd: m.prompt,
      options: (['A', 'B', 'C', 'D'] as McqOptionKey[]).map((key, kIdx) => ({
        key,
        textMd: m.opts[kIdx],
      })),
      correctAnswer: { key: m.ans },
      maxScore: 0.25,
      scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
      solutionMd: m.sol,
      quickTipMd: m.tip,
    })
  })

  spec.tfs.forEach((t, idx) => {
    const keys: TrueFalseKey[] = ['a', 'b', 'c', 'd']
    questions.push({
      id: `${spec.id}-tf-${idx + 1}`,
      examId: spec.id,
      sectionIndex: 2,
      sectionLabel: 'Phần II · Đúng/Sai',
      questionOrder: idx + 1,
      questionType: 'TRUE_FALSE',
      cognitiveLevel: 'HIEU',
      topicTag: t.topic,
      promptMd: t.prompt,
      options: keys.map((key, kIdx) => ({ key, textMd: t.stmts[kIdx] })),
      correctAnswer: { a: t.ans[0], b: t.ans[1], c: t.ans[2], d: t.ans[3] },
      maxScore: 1.0,
      scoringRule: TF_RULE,
      solutionMd: t.sol,
      quickTipMd: t.tip,
    })
  })

  spec.shorts.forEach((s, idx) => {
    questions.push({
      id: `${spec.id}-sa-${idx + 1}`,
      examId: spec.id,
      sectionIndex: 3,
      sectionLabel: 'Phần III · Trả lời ngắn',
      questionOrder: idx + 1,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: s.topic,
      promptMd: s.prompt,
      correctAnswer: {
        accepted: s.accepted,
        numericValue: s.num,
        tolerance: s.tol ?? 0.02,
        unit: s.unit,
      },
      maxScore: 0.5,
      scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: s.tol ?? 0.02 },
      solutionMd: s.sol,
      quickTipMd: s.tip,
    })
  })

  return {
    id: spec.id,
    slug: spec.slug,
    title: spec.title,
    preset: 'THPT_2027',
    grade: 12,
    subjectCode: 'TOAN_THPT',
    schoolYear: '2026-2027',
    durationMinutes: 90,
    totalScore: 10,
    sections: THPT_SECTIONS,
    hcmContextTags: spec.tags,
    isOfficialSample: true,
    questions,
  }
}

export const GRADE_12_EXAMS_PACK: ExamDefinition[] = [
  // =========================================================================
  // 1. ĐỀ SỐ 8 (CHUYỂN THỂ 100% TỪ 4 ẢNH ĐỀ 8 THẦY CHỤP)
  // =========================================================================
  buildThptExam({
    id: 'exam-toan12-de8',
    slug: 'toan12-de8-thay-chup',
    title: 'Đề Toán 12 · Đề số 8 (Trọn bộ 22 câu từ Ảnh Đề Thầy chụp)',
    tags: ['Đề Thầy chụp', 'HK1 Toán 12', '22 câu · 90 phút'],
    mcqs: [
      {
        topic: 'Đơn điệu từ đồ thị',
        prompt: 'Đồ thị hàm bậc ba $y = f(x)$ đạt cực đại tại $(0; 0)$ và cực tiểu tại $(2; -4)$. Hàm số nghịch biến trên khoảng nào?',
        opts: ['$(-\\infty; 0)$', '$(2; +\\infty)$', '$(-4; 0)$', '$(0; 2)$'],
        ans: 'D',
        sol: 'Hàm số đi xuống từ $x=0$ đến $x=2$ nên nghịch biến trên $(0; 2)$. Bẫy C: $(-4;0)$ là khoảng của $y$!',
      },
      {
        topic: 'Cực trị từ BBT',
        prompt: 'Bảng biến thiên của $y = f(x)$ có $y\'$ đổi dấu từ $+$ sang $-$ qua $x = -2$ ($y = 4$) và từ $-$ sang $+$ qua $x = 3$ ($y = -1$). Hàm số đạt cực đại tại điểm nào?',
        opts: ['$x = -2$', '$y = 4$', '$x = 3$', '$y = -1$'],
        ans: 'A',
        sol: 'Điểm cực đại của hàm số là $x = -2$ (còn $y = 4$ là giá trị cực đại).',
      },
      {
        topic: 'GTLN–GTNN trên đoạn',
        prompt: 'Trên đoạn $[-3; 1]$, đồ thị $y = f(x)$ có điểm thấp nhất tung độ $-1$ (tại $x=0, x=-3$) và cao nhất tung độ $3$ (tại $x=-2, x=1$). GTNN trên $[-3; 1]$ bằng:',
        opts: ['$-3$', '$1$', '$-1$', '$3$'],
        ans: 'C',
        sol: 'Đọc tung độ thấp nhất của đồ thị trên $[-3; 1]$ là $-1$.',
      },
      {
        topic: 'Tiệm cận đứng',
        prompt: 'Đường tiệm cận đứng của đồ thị $y = \\frac{x - 5}{2x + 4}$ là:',
        opts: ['$x = 2$', '$x = -2$', '$y = \\frac{1}{2}$', '$x = -4$'],
        ans: 'B',
        sol: 'Nghiệm mẫu $2x + 4 = 0 \\Leftrightarrow x = -2$ (không làm tử bằng 0).',
      },
      {
        topic: 'Nhận dạng đồ thị',
        prompt: 'Đồ thị hàm phân thức bậc 1/bậc 1 có TCĐ $x = 2$, TCN $y = 1$, cắt $Ox$ tại $(-1; 0)$ là hàm số nào?',
        opts: ['$y = \\frac{x+1}{x+2}$', '$y = \\frac{x-1}{x-2}$', '$y = \\frac{x+1}{x-2}$', '$y = \\frac{2x+1}{x-2}$'],
        ans: 'C',
        sol: 'TCĐ $x=2$, TCN $y=1$, thay $x=-1$ cho $y=0$ → chọn C.',
      },
      {
        topic: 'Vectơ không gian',
        prompt: 'Cho hình lăng trụ $ABC.A\'B\'C\'$. Tính tổng $\\overrightarrow{AB} + \\overrightarrow{B\'C\'}$.',
        opts: ['$\\overrightarrow{AC\'}$', '$\\overrightarrow{A\'C}$', '$\\overrightarrow{BC}$', '$\\overrightarrow{AC}$'],
        ans: 'D',
        sol: 'Vì $BCC\'B\'$ là HBH nên $\\overrightarrow{B\'C\'} = \\overrightarrow{BC} \\Rightarrow \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.',
        tip: 'Câu HS trên ảnh từng khoanh nhầm A!',
      },
      {
        topic: 'Tọa độ vectơ Oxyz',
        prompt: 'Cho $A(1; 2; -3)$ và $B(3; -1; 0)$. Tọa độ $\\overrightarrow{AB}$ là:',
        opts: ['$(-2; 3; -3)$', '$(2; -3; 3)$', '$(4; 1; -3)$', '$(2; -3; -3)$'],
        ans: 'B',
        sol: '$\\overrightarrow{AB} = B - A = (2; -3; 3)$.',
      },
      {
        topic: 'Thống kê ghép nhóm',
        prompt: 'Tiền ăn sáng (nghìn đồng) 50 HS: $[0;50):3, [50;100):9, [100;150):18, [150;200):12, [200;250):8$. Khoảng biến thiên $R$ bằng:',
        opts: ['$250$', '$200$', '$50$', '$150$'],
        ans: 'A',
        sol: '$R = 250 - 0 = 250$ (không lấy hiệu giá trị đại diện!).',
      },
      {
        topic: 'Tứ phân vị Q1',
        prompt: 'Với bảng số liệu ở Câu 8 ($n = 50$), nhóm chứa tứ phân vị thứ nhất $Q_1$ là:',
        opts: ['$[50; 100)$', '$[150; 200)$', '$[100; 150)$', '$[0; 50)$'],
        ans: 'C',
        sol: '$n/4 = 12{,}5$; tích lũy $3 \\to 12 < 12{,}5 \\to 30 \\ge 12{,}5 \\Rightarrow [100; 150)$.',
        tip: 'Câu HS trên ảnh từng khoanh nhầm A do $12$ rất sát $12{,}5$!',
      },
      {
        topic: 'Phương sai rút gọn',
        prompt: 'Mẫu số liệu ghép nhóm có $\\bar{x} = 10$ và $\\frac{1}{n}\\sum n_i x_i^2 = 109$. Phương sai $s^2$ bằng:',
        opts: ['$99$', '$3$', '$19$', '$9$'],
        ans: 'D',
        sol: '$s^2 = 109 - 10^2 = 9$.',
      },
      {
        topic: 'Cực trị hàm bậc ba',
        prompt: 'Cho $y = x^3 - 3x^2 - 9x + 5$. Tính $y_{\\text{CĐ}} - y_{\\text{CT}}$.',
        opts: ['$-32$', '$32$', '$22$', '$10$'],
        ans: 'B',
        sol: '$y\'=0 \\Leftrightarrow x=-1$ ($y_{\\text{CĐ}}=10$), $x=3$ ($y_{\\text{CT}}=-22$) $\\Rightarrow 10 - (-22) = 32$.',
      },
      {
        topic: 'Góc trong Oxyz',
        prompt: 'Cho $A(1;1;1), B(2;1;1), C(1;2;2)$. Tính góc $\\widehat{BAC}$.',
        opts: ['$90^\\circ$', '$60^\\circ$', '$45^\\circ$', '$30^\\circ$'],
        ans: 'A',
        sol: '$\\overrightarrow{AB}=(1;0;0),\\ \\overrightarrow{AC}=(0;1;1) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0 \\Rightarrow 90^\\circ$.',
      },
    ],
    tfs: [
      {
        topic: 'Khảo sát hàm bậc 3',
        prompt: 'Cho hàm số $y = -x^3 + 3x^2 + 9x - 2$. Xét tính Đúng/Sai của các mệnh đề sau:',
        stmts: [
          'Hàm số đồng biến trên khoảng $(-1; 3)$.',
          'Hàm số đạt cực tiểu tại $x = -1$.',
          'Điểm cực đại của đồ thị hàm số là $(3; 23)$.',
          'GTNN của hàm số trên $[-2; 4]$ bằng $0$.',
        ],
        ans: [true, true, false, false],
        sol: '$y\'=-3x^2+6x+9=0 \\Leftrightarrow x=-1$ ($y=-7$), $x=3$ ($y=25$). Vậy a Đúng, b Đúng, c Sai ($(3;25)$), d Sai (GTNN $= -7$ tại $x=-1$).',
      },
      {
        topic: 'Chuyển động đổi chiều',
        prompt: 'Một chất điểm chuyển động theo $s(t) = t^3 - 9t^2 + 24t$ (m, $t\\ge 0$). Xét Đúng/Sai:',
        stmts: [
          'Vận tốc tức thời là $v(t) = 3t^2 - 18t + 24$ (m/s).',
          'Tại $t = 1\\text{ s}$, vận tốc của vật bằng $12\\text{ m/s}$.',
          'Từ giây thứ 2 đến giây thứ 4, vật chuyển động ngược chiều dương.',
          'Quãng đường đi được trong 5 giây đầu tiên bằng $20\\text{ m}$.',
        ],
        ans: [true, false, true, false],
        sol: 'a Đúng; b Sai ($v(1)=9$); c Đúng ($v<0$ trên $(2;4)$); d Sai (quãng đường $= \\int_0^5|v(t)|dt = 28\\text{ m}$, còn $20\\text{ m}$ chỉ là độ dời!).',
      },
      {
        topic: 'Camera nhà kho Oxyz',
        prompt: 'Sàn nhà kho nằm trên $(Oxy)$, camera đặt tại $C(0; 0; 5)$, hai điểm trên sàn $P(6; 8; 0)$, $Q(8; 0; 0)$. Xét Đúng/Sai:',
        stmts: [
          '$\\overrightarrow{CP} = (6; 8; -5)$.',
          'Điểm $Q(8; 0; 0)$ nằm trên trục $Ox$.',
          'Khoảng cách $CP = 15\\text{ m}$.',
          'Góc quan sát $\\widehat{PCQ} > 45^\\circ$.',
        ],
        ans: [true, true, false, true],
        sol: 'a Đúng; b Đúng; c Sai ($CP = \\sqrt{125} \\approx 11{,}18\\text{ m}$); d Đúng ($\\widehat{PCQ} \\approx 46{,}2^\\circ > 45^\\circ$).',
      },
      {
        topic: 'Thống kê nhiệt độ 40 ngày',
        prompt: 'Nhiệt độ ($^\\circ$C) 40 ngày: $[14;16):4, [16;18):16, [18;20):12, [20;22):8$. Xét Đúng/Sai:',
        stmts: [
          'Nhóm chứa tứ phân vị thứ nhất $Q_1$ là $[16; 18)$.',
          'Khoảng biến thiên bằng $6^\\circ\\text{C}$.',
          'Số trung bình $\\bar{x} = 18{,}2^\\circ\\text{C}$.',
          'Độ lệch chuẩn của mẫu số liệu lớn hơn $2$.',
        ],
        ans: [true, false, true, false],
        sol: 'a Đúng ($n/4=10$); b Sai ($R=22-14=8$); c Đúng ($\\bar{x}=18{,}2$); d Sai ($s^2=3{,}36 \\Rightarrow s\\approx 1{,}83 < 2$).',
      },
    ],
    shorts: [
      { topic: 'GTNN hàm nhất biến', prompt: 'Tìm $m \\ne 1$ để $\\min_{[1;2]} \\frac{x+m}{x+1} = 3$.', accepted: ['7'], num: 7, sol: 'TH $m > 1$: $y(2) = \\frac{2+m}{3} = 3 \\Rightarrow m = 7$.' },
      { topic: 'Tối ưu cắt dây', prompt: 'Cắt dây $60\\text{ cm}$ thành 2 đoạn: $x$ uốn hình vuông, $60-x$ uốn hình tròn. Tìm $x$ (làm tròn hàng phần mười) để tổng diện tích min.', accepted: ['33,6', '33.6'], num: 33.6, tol: 0.1, unit: 'cm', sol: '$x = \\frac{240}{\\pi+4} \\approx 33{,}6\\text{ cm}$.' },
      { topic: 'Tối ưu máng nước', prompt: 'Gấp 2 mép tấm tôn $30\\text{ cm}$ (mỗi mép $10\\text{ cm}$) thành máng hình thang cân. Diện tích tiết diện lớn nhất (làm tròn hàng đơn vị, $\\text{cm}^2$):', accepted: ['130'], num: 130, tol: 0.5, unit: 'cm²', sol: '$S_{\\max} = 75\\sqrt{3} \\approx 130\\text{ cm}^2$ tại $\\theta=60^\\circ$.' },
      { topic: 'Trọng tâm Oxyz', prompt: 'Cho $A(2;3;1), B(-1;2;0), C(a;b;0)$ có trọng tâm $G \\in Oz$. Tính $a\\cdot b$.', accepted: ['5'], num: 5, sol: '$x_G=0 \\Rightarrow a=-1$; $y_G=0 \\Rightarrow b=-5 \\Rightarrow ab=5$.' },
      { topic: 'Phản xạ gương Oxyz', prompt: 'Nguồn sáng $A(0;0;6)$, gương $(Oxy)$, cảm biến $B(8;6;2)$. Tia sáng phản xạ tại $M \\in (Oxy)$. Tính $OM$ (dm).', accepted: ['7,5', '7.5'], num: 7.5, unit: 'dm', sol: '$M(6; 4{,}5; 0) \\Rightarrow OM = 7{,}5\\text{ dm}$.' },
      { topic: 'Phương sai Casio', prompt: 'Thời gian đọc sách 40 HS: $[1;3):6, [3;5):10, [5;7):14, [7;9):6, [9;11):4$. Tính phương sai $s^2$.', accepted: ['5,44', '5.44'], num: 5.44, sol: 'Casio `MENU 6 → 1` đọc $\\sigma_x^2 = 5{,}44$.' },
    ],
  }),

  // =========================================================================
  // 2. ĐỀ SỐ 9 (CHUYỂN THỂ 100% TỪ 4 ẢNH ĐỀ 9 THẦY CHỤP)
  // =========================================================================
  buildThptExam({
    id: 'exam-toan12-de9',
    slug: 'toan12-de9-thay-chup',
    title: 'Đề Toán 12 · Đề số 9 (Trọn bộ 22 câu từ Ảnh Đề Thầy chụp)',
    tags: ['Đề Thầy chụp', 'HK1 Toán 12', '22 câu · 90 phút'],
    mcqs: [
      { topic: 'Đọc đồ thị f\'(x)', prompt: 'Đồ thị đạo hàm $y = f\'(x)$ là parabol quay lên cắt $Ox$ tại $x = -1$ và $x = 2$. Hàm số $y = f(x)$ nghịch biến trên khoảng nào?', opts: ['$(-\\infty; -1)$', '$(-1; 2)$', '$(2; +\\infty)$', '$(0; 3)$'], ans: 'B', sol: '$f\'(x) < 0$ (nằm dưới $Ox$) trên $(-1; 2)$.' },
      { topic: 'Cực trị không đạo hàm', prompt: 'Hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$; tại $x = 0$, $y\'$ không xác định nhưng đổi dấu từ $+$ sang $-$ và $y(0) = 3$. Giá trị cực đại là:', opts: ['$x = 0$', '$2$', '$3$', '$-1$'], ans: 'C', sol: 'Liên tục và $y\'$ đổi dấu từ $+$ sang $-$ vẫn đạt cực đại $y_{\\text{CĐ}} = 3$.' },
      { topic: 'GTNN trên đoạn', prompt: 'Trên $[0; 3]$, đồ thị $y = f(x)$ đi từ $(0; 1)$ lên cực đại $(2; 5)$ rồi xuống $(3; 1)$. GTNN trên $[0; 3]$ bằng:', opts: ['$1$', '$0$', '$2$', '$5$'], ans: 'A', sol: '$\\min_{[0;3]} f(x) = 1$.' },
      { topic: 'Đếm tiệm cận', prompt: 'Tổng số đường tiệm cận đứng và ngang của $y = \\frac{x + 2}{x^2 - 4}$ là:', opts: ['$3$', '$1$', '$0$', '$2$'], ans: 'D', sol: 'Rút gọn thành $\\frac{1}{x-2}$ ($x\\ne -2$) $\\Rightarrow$ 1 TCĐ ($x=2$) + 1 TCN ($y=0$) = 2.' },
      { topic: 'Nhận dạng BBT', prompt: 'Hàm số bậc 3 đồng biến trên $\\mathbb{R}$, có $y\'(1) = 0$ và $y(1) = 2$ là:', opts: ['$y = x^3 - 3x^2 + 3x + 1$', '$y = -x^3 + 3x^2 - 3x + 3$', '$y = x^3 - 3x + 2$', '$y = x^3 + 3x^2 + 3x + 1$'], ans: 'A', sol: '$y\'=3(x-1)^2 \\ge 0$ và $y(1)=2$.' },
      { topic: 'Vectơ tứ diện', prompt: 'Tứ diện $ABCD$ có $M, N$ là trung điểm $AB, CD$. Khẳng định đúng là:', opts: ['$\\overrightarrow{MN} = \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{CD})$', '$\\overrightarrow{MN} = \\overrightarrow{AD}+\\overrightarrow{BC}$', '$\\overrightarrow{MN} = \\frac{1}{2}(\\overrightarrow{AD}+\\overrightarrow{BC})$', '$\\overrightarrow{MN} = \\overrightarrow{AC}+\\overrightarrow{BD}$'], ans: 'C', sol: 'Hệ thức kinh điển trung điểm 2 cạnh đối tứ diện.' },
      { topic: 'Hình chiếu Oxyz', prompt: 'Hình chiếu vuông góc của $M(4; -3; 2)$ lên mặt phẳng $(Oyz)$ là:', opts: ['$(4; 0; 0)$', '$(4; -3; 0)$', '$(4; 0; 2)$', '$(0; -3; 2)$'], ans: 'D', sol: 'Chiếu lên $(Oyz)$ giữ $y, z$, cho $x = 0$.' },
      { topic: 'Giá trị đại diện', prompt: 'Giá trị đại diện của nhóm $[450; 500)$ là:', opts: ['$450$', '$475$', '$500$', '$50$'], ans: 'B', sol: '$(450 + 500)/2 = 475$.' },
      { topic: 'Nhóm chứa Q3', prompt: 'Lượng nước 50 hộ: $[300;350):5, [350;400):10, [400;450):15, [450;500):12, [500;550):8$. Nhóm chứa $Q_3$ là:', opts: ['$[450; 500)$', '$[400; 450)$', '$[500; 550)$', '$[350; 400)$'], ans: 'A', sol: '$3n/4 = 37{,}5$; tích lũy $5, 15, 30, 42 \\ge 37{,}5 \\Rightarrow [450; 500)$.' },
      { topic: 'So sánh phân tán', prompt: 'Mẫu A có độ lệch chuẩn $s_A = 2{,}1$; mẫu B có phương sai $s_B^2 = 4$. Khẳng định đúng:', opts: ['Mẫu B phân tán hơn mẫu A', 'Hai mẫu phân tán như nhau', 'Mẫu A phân tán hơn mẫu B', 'Không so sánh được'], ans: 'C', sol: 'Quy về độ lệch chuẩn: $s_B = \\sqrt{4} = 2 < 2{,}1 = s_A \\Rightarrow$ A phân tán hơn.' },
      { topic: 'Cực trị bậc 2/bậc 1', prompt: 'Hàm số $y = \\frac{x^2 + 2x + 1}{x}$ có hiệu $y_{\\text{CT}} - y_{\\text{CĐ}}$ bằng:', opts: ['$-4$', '$2$', '$-2$', '$4$'], ans: 'D', sol: '$y_{\\text{CĐ}} = 0$ tại $x=-1$, $y_{\\text{CT}} = 4$ tại $x=1 \\Rightarrow 4 - 0 = 4$.' },
      { topic: 'Độ dài vectơ', prompt: 'Cho $\\vec{u} = (2; m; 1)$. Tìm $m$ để $|\\vec{u}| = 3$.', opts: ['$m = 2$', '$m = \\pm 2$', '$m = 4$', '$m = \\pm 4$'], ans: 'B', sol: '$4 + m^2 + 1 = 9 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$.' },
    ],
    tfs: [
      {
        topic: 'Đọc đồ thị bậc 3',
        prompt: 'Cho đồ thị hàm bậc ba $y = f(x) = -x^3 - 3x^2 + 4$ có CT $(-2; 0)$, CĐ $(0; 4)$. Xét Đúng/Sai:',
        stmts: ['Hàm đồng biến trên $(-2; 0)$.', 'Hàm đạt cực đại tại $x = 4$.', 'PT $f(x) = 2$ có 3 nghiệm phân biệt.', 'GTLN trên $[-3; 1]$ bằng $4$.'],
        ans: [true, false, true, true],
        sol: 'a Đúng; b Sai (đạt cực đại tại $x = 0$, $y=4$ là giá trị cực đại); c Đúng ($0<2<4$); d Đúng.',
      },
      {
        topic: 'Tối ưu khu nghỉ dưỡng',
        prompt: 'Khu nghỉ dưỡng 50 phòng, giá 400k kín phòng, tăng 20k thêm 1 phòng trống, chi phí phục vụ 40k/phòng có khách. Gọi $x$ là số lần tăng giá, $P(x)$ là lợi nhuận/ngày. Xét Đúng/Sai:',
        stmts: ['Giá 440k thì có 48 phòng có khách.', '$P(x) = (50 - x)(400 + 20x)$.', '$P(x)$ đồng biến trên $(0; 16)$.', 'Lợi nhuận max khi giá thuê là 720 nghìn/phòng/ngày.'],
        ans: [true, false, true, true],
        sol: 'a Đúng; b Sai (quên trừ chi phí 40k, đúng là $(50-x)(360+20x)$); c Đúng; d Đúng ($400+20\\cdot 16=720$).',
      },
      {
        topic: 'Hình chóp Oxyz',
        prompt: 'Hình chóp $S.ABCD$ đáy vuông cạnh 2, $SA\\perp (ABCD)$, $SA=2$, $A\\equiv O, B\\in Ox, D\\in Oy, S\\in Oz$. Xét Đúng/Sai:',
        stmts: ['$C(2; 2; 0)$.', '$\\overrightarrow{SC} = (2; 2; -2)$.', '$\\overrightarrow{SB}\\cdot\\overrightarrow{SD} = 0$.', 'Góc giữa $\\overrightarrow{SC}$ và $\\overrightarrow{AC}$ xấp xỉ $35{,}3^\\circ$.'],
        ans: [true, true, false, true],
        sol: 'a Đúng; b Đúng; c Sai ($\\overrightarrow{SB}\\cdot\\overrightarrow{SD} = 4 \\ne 0$); d Đúng ($\\arccos\\sqrt{2/3} \\approx 35{,}3^\\circ$).',
      },
      {
        topic: 'Thống kê chạy bộ 40 người',
        prompt: 'Quãng đường (km) 40 thành viên: $[0;4):6, [4;8):8, [8;12):14, [12;16):8, [16;20):4$. Xét Đúng/Sai:',
        stmts: ['Khoảng biến thiên $R = 20\\text{ km}$.', '$Q_3 \\in [8; 12)$.', 'Khoảng tứ phân vị $\\Delta_Q = 7$.', 'Độ lệch chuẩn xấp xỉ $4{,}2$.'],
        ans: [true, false, true, false],
        sol: 'a Đúng; b Sai ($3n/4=30 \\Rightarrow [12;16)$); c Đúng ($Q_1=6, Q_3=13 \\Rightarrow \\Delta_Q=7$); d Sai ($s\\approx 4{,}72$).',
      },
    ],
    shorts: [
      { topic: 'Tiệm cận xiên', prompt: 'Đồ thị $y = \\frac{2x^2 + 3x - 1}{x - 1}$ có tiệm cận xiên $y = ax + b$. Tính $a + b$.', accepted: ['7'], num: 7, sol: '$y = 2x + 5 + \\frac{4}{x-1} \\Rightarrow a+b = 7$.' },
      { topic: 'Tối ưu hộp trà có nắp', prompt: 'Hộp trà đáy vuông **có nắp** $V = 1000\\text{ cm}^3$, giá đáy & nắp gấp đôi mặt bên. Tìm cạnh đáy $x$ (cm, làm tròn hàng phần mười) để chi phí min.', accepted: ['7,9', '7.9'], num: 7.9, tol: 0.1, unit: 'cm', sol: '$C(x) \\propto 4x^2 + \\frac{4000}{x} \\Rightarrow x = \\sqrt[3]{500} \\approx 7{,}9\\text{ cm}$.' },
      { topic: 'Góc nhìn Regiomontanus', prompt: 'Biển quảng cáo cao $4\\text{ m}$, mép dưới cao hơn mắt $6\\text{ m}$. Đứng cách tường bao nhiêu mét (làm tròn hàng phần trăm) để góc nhìn lớn nhất?', accepted: ['7,75', '7.75'], num: 7.75, unit: 'm', sol: '$x = \\sqrt{6\\cdot 10} = \\sqrt{60} \\approx 7{,}75\\text{ m}$.' },
      { topic: 'Phân giác trong Oxyz', prompt: 'Cho $A(0;0;0), B(2;1;2), C(4;-4;2)$. Chân phân giác trong $D(a;b;c)$ của góc $A$ trên $BC$. Tính $a+b+c$.', accepted: ['4'], num: 4, sol: '$AB=3, AC=6 \\Rightarrow D = \\frac{2B+C}{3} = (\\frac{8}{3}; -\\frac{2}{3}; 2) \\Rightarrow a+b+c = 4$.' },
      { topic: 'Cực trị max|MA-MB|', prompt: 'Cho $A(1;2;1), B(3;4;3)$, $M\\in (Oxy)$. Tìm $\\max|MA - MB|$ (làm tròn hàng phần trăm).', accepted: ['3,46', '3.46'], num: 3.46, sol: 'Cùng phía $(Oxy) \\Rightarrow \\max|MA-MB| = AB = 2\\sqrt{3} \\approx 3{,}46$.' },
      { topic: 'Tính Q3 ghép nhóm', prompt: 'Chiều cao 40 cây: $[150;160):8, [160;170):12, [170;180):14, [180;190):6$. Tìm $Q_3$ (làm tròn hàng đơn vị).', accepted: ['177'], num: 177, tol: 0.5, sol: '$Q_3 = 170 + \\frac{30-20}{14}\\cdot 10 \\approx 177$.' },
    ],
  }),

  // =========================================================================
  // 3. MÃ ĐỀ 101 HK1 (CHUYỂN THỂ 100% TỪ 4 ẢNH MÃ 101 THẦY CHỤP)
  // =========================================================================
  buildThptExam({
    id: 'exam-toan12-ma101',
    slug: 'toan12-ma101-thay-chup',
    title: 'Đề Toán 12 · Mã đề 101 HK1 (Trọn bộ 22 câu từ Ảnh Thầy chụp)',
    tags: ['Đề Thầy chụp', 'Mã đề 101', 'KNTT · 22 câu'],
    mcqs: [
      { topic: 'Đơn điệu BBT', prompt: 'BBT $y=f(x)$ có $f\'(x) < 0$ trên $(-\\infty;-1)$ và $(3;+\\infty)$; $f\'(x) > 0$ trên $(-1;3)$. Hàm nghịch biến trên khoảng nào?', opts: ['$(-\\infty; 3)$', '$(-1; 3)$', '$(3; +\\infty)$', '$(-2; 5)$'], ans: 'C', sol: 'Đọc dòng $x$ nơi $f\'(x) < 0$: $(3; +\\infty)$.' },
      { topic: 'Điểm cực đại', prompt: 'Đồ thị bậc ba có cực tiểu $(0; -1)$ và cực đại $(2; 3)$. Hàm số đạt cực đại tại:', opts: ['$x = 3$', '$x = 2$', '$x = -1$', '$x = 0$'], ans: 'B', sol: 'Điểm cực đại là hoành độ $x = 2$ (không phải tung độ $3$).' },
      { topic: 'GTNN trên đoạn', prompt: 'Hàm $f(x)$ liên tục trên $[-2;3]$ có $f(-2)=1 \\nearrow f(0)=4 \\searrow f(2)=-1 \\nearrow f(3)=2$. GTNN trên $[-2;3]$ là:', opts: ['$-1$', '$1$', '$2$', '$4$'], ans: 'A', sol: 'Giá trị nhỏ nhất là $-1$ tại $x=2$.' },
      { topic: 'Tiệm cận ngang', prompt: 'Tiệm cận ngang của $y = \\frac{3x + 1}{x - 2}$ là:', opts: ['$x = 2$', '$y = 2$', '$x = 3$', '$y = 3$'], ans: 'D', sol: 'TCN là $y = \\frac{3}{1} = 3$.' },
      { topic: 'Nhận dạng đồ thị', prompt: 'Đồ thị nhất biến có TCĐ $x = -1$, TCN $y = 1$, cắt $Oy$ tại $(0; -1)$, đồng biến trên từng khoảng là:', opts: ['$y = \\frac{x-1}{x+1}$', '$y = \\frac{x+1}{x-1}$', '$y = \\frac{1-x}{x+1}$', '$y = \\frac{x-1}{x+2}$'], ans: 'A', sol: 'Thay $x=0 \\Rightarrow y = -1$ và $ad - bc = 1 - (-1) = 2 > 0$.' },
      { topic: 'Quy tắc hình hộp', prompt: 'Hình hộp $ABCD.A\'B\'C\'D\'$. Tổng $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$ bằng:', opts: ['$\\overrightarrow{AC}$', '$\\overrightarrow{AB\'}$', '$\\overrightarrow{A\'C}$', '$\\overrightarrow{AC\'}$'], ans: 'D', sol: 'Quy tắc hình hộp: bằng đường chéo $\\overrightarrow{AC\'}$.' },
      { topic: 'Hình chiếu Oxyz', prompt: 'Hình chiếu vuông góc của $M(1; -2; 3)$ lên $(Oxy)$ là:', opts: ['$(0; 0; 3)$', '$(1; -2; 0)$', '$(1; 0; 3)$', '$(0; -2; 3)$'], ans: 'B', sol: 'Giữ $x, y$, cho $z = 0 \\Rightarrow (1; -2; 0)$.' },
      { topic: 'Khoảng biến thiên', prompt: 'Cân nặng 30 HS lớp 12A từ $[40;45):4$ đến $[60;65):1$. Khoảng biến thiên $R$ là:', opts: ['$5$', '$20$', '$25$', '$30$'], ans: 'C', sol: '$R = 65 - 40 = 25$.' },
      { topic: 'Nhóm chứa Q1', prompt: 'Cân nặng 30 HS: $[40;45):4, [45;50):9, [50;55):11, [55;60):5, [60;65):1$. Nhóm chứa $Q_1$ là:', opts: ['$[40; 45)$', '$[45; 50)$', '$[50; 55)$', '$[55; 60)$'], ans: 'B', sol: '$n/4 = 7{,}5$; tích lũy $4 \\to 13 \\Rightarrow [45; 50)$.' },
      { topic: 'Lý thuyết phương sai', prompt: 'Công thức đúng của phương sai mẫu ghép nhóm $s^2$ là:', opts: ['$s^2 = \\frac{1}{n}\\sum m_i(x_i - \\bar{x})^2$', '$s^2 = \\frac{1}{n}\\sum m_i(x_i - \\bar{x})$', '$s^2 = \\frac{1}{n}\\sum m_i|x_i - \\bar{x}|$', '$s^2 = \\sqrt{\\frac{1}{n}\\sum m_i(x_i - \\bar{x})^2}$'], ans: 'A', sol: 'D là độ lệch chuẩn $s$, A mới là phương sai $s^2$.' },
      { topic: 'Hiệu cực trị bậc 3', prompt: 'Cho $y = x^3 - 3x^2 - 9x + 1$. Tính $y_{\\text{CĐ}} - y_{\\text{CT}}$.', opts: ['$-32$', '$20$', '$-20$', '$32$'], ans: 'D', sol: '$y_{\\text{CĐ}} = 6, y_{\\text{CT}} = -26 \\Rightarrow 6 - (-26) = 32$.' },
      { topic: 'Góc 2 vectơ Oxyz', prompt: 'Tính góc giữa $\\vec{u} = (1; 1; 0)$ và $\\vec{v} = (-1; 0; 1)$.', opts: ['$60^\\circ$', '$30^\\circ$', '$120^\\circ$', '$150^\\circ$'], ans: 'C', sol: '$\\cos = \\frac{-1}{\\sqrt{2}\\cdot\\sqrt{2}} = -\\frac{1}{2} \\Rightarrow 120^\\circ$ (không lấy trị tuyệt đối ở tử!).' },
    ],
    tfs: [
      {
        topic: 'Khảo sát bậc 2/bậc 1',
        prompt: 'Cho hàm số $y = \\frac{x^2 - x + 1}{x - 1}$. Xét Đúng/Sai:',
        stmts: ['TCĐ là $x = 1$.', 'TCN là $y = 1$.', 'Hàm nghịch biến trên khoảng $(0; 2)$.', 'Khoảng cách giữa 2 điểm cực trị bằng $2\\sqrt{5}$.'],
        ans: [true, false, false, true],
        sol: 'a Đúng; b Sai (chỉ có TCX $y=x$); c Sai (gián đoạn tại $x=1$!); d Đúng ($A(0;-1), B(2;3) \\Rightarrow AB=2\\sqrt{5}$).',
      },
      {
        topic: 'Tối ưu lợi nhuận',
        prompt: 'Lợi nhuận $P(x) = -x^3 + 6x^2 + 15x$ ($0\\le x\\le 7$, trăm sản phẩm, triệu đồng). Xét Đúng/Sai:',
        stmts: ['$P\'(x) = -3x^2 + 12x + 15$.', 'Hàm nghịch biến trên $(0; 5)$.', 'Lợi nhuận lớn nhất bằng $100$ triệu đồng.', 'Bán từ 3 đến 6 trăm sp thì lợi nhuận luôn $\\ge 90$ triệu.'],
        ans: [true, false, true, false],
        sol: 'a Đúng; b Sai (đồng biến trên $(0;5)$); c Đúng ($P(5)=100$); d Sai ($P(3)=72<90$).',
      },
      {
        topic: 'Hợp lực Oxyz',
        prompt: 'Cho $A(1;2;-1), B(3;0;1), C(2;-2;3)$. Xét Đúng/Sai:',
        stmts: ['$\\overrightarrow{AB} = (2; -2; 2)$.', 'Hình chiếu $A$ lên $(Oyz)$ là $(0; 2; -1)$.', '$D(4; -4; 5)$ thỏa $ABCD$ là hình bình hành.', 'Độ lớn hợp lực $\\overrightarrow{AB} + \\overrightarrow{AC}$ bằng $9\\text{ N}$.'],
        ans: [true, true, false, true],
        sol: 'a Đúng; b Đúng; c Sai ($D=A+C-B=(0;0;1)$); d Đúng ($|(3;-6;6)|=9$).',
      },
      {
        topic: 'Thống kê lớp 12B',
        prompt: 'Thời gian đi học 40 HS: $[10;15):6, [15;20):8, [20;25):12, [25;30):8, [30;35):6$. Xét Đúng/Sai:',
        stmts: ['Cỡ mẫu $n = 40$ và $R = 25$.', 'Nhóm chứa $Q_3$ là $[20; 25)$.', '$Q_1 = 17{,}5$.', '$\\Delta_Q = 12{,}5$.'],
        ans: [true, false, true, false],
        sol: 'a Đúng; b Sai ($[25;30)$); c Đúng; d Sai ($Q_3=27{,}5 \\Rightarrow \\Delta_Q=10$).',
      },
    ],
    shorts: [
      { topic: 'Tham số m 2 TCĐ', prompt: 'Có bao nhiêu $m \\in \\mathbb{Z} \\cap [-10;10]$ để $y = \\frac{x+1}{x^2 - 2x + m}$ có đúng 2 TCĐ?', accepted: ['10'], num: 10, sol: '$m < 1$ và $m \\ne -3 \\Rightarrow 10$ giá trị.' },
      { topic: 'Kéo dây cáp Snell', prompt: 'Đảo $C$ cách bờ $CB=4\\text{ km}$, $AB=7\\text{ km}$. Kéo cáp trên bờ 30tr/km, dưới nước 50tr/km. Tổng chi phí min (triệu đồng):', accepted: ['370'], num: 370, unit: 'triệu đồng', sol: '$BM=3, CM=5 \\Rightarrow C_{\\min} = 120 + 250 = 370$.' },
      { topic: 'Bồn trụ + 2 nửa cầu', prompt: 'Bồn $V = 144\\pi\\text{ m}^3$ gồm trụ + 2 nửa cầu, giá mặt cầu gấp đôi thân trụ. Tìm chiều cao thân trụ $h$ (m) để chi phí min.', accepted: ['12'], num: 12, unit: 'm', sol: '$r = 3 \\Rightarrow h = \\frac{144}{9} - 4 = 12\\text{ m}$.' },
      { topic: 'Chia đoạn thẳng Oxyz', prompt: '$A(2;1;-1), B(-1;4;5)$. Điểm $M(a;b;c)$ thuộc đoạn $AB$ thỏa $MA = 2MB$. Tính $a+b+c$.', accepted: ['6'], num: 6, sol: '$M = \\frac{A+2B}{3} = (0;3;3) \\Rightarrow a+b+c = 6$.' },
      { topic: 'Tâm tỉ cự trên Ox', prompt: '$A(2;1;3), B(0;5;1), C(1;3;6)$, $M \\in Ox$. Tìm $\\min|\\overrightarrow{MA}+\\overrightarrow{MB}+2\\overrightarrow{MC}|$.', accepted: ['20'], num: 20, sol: '$I(1;3;4)$, $4\\cdot d(I, Ox) = 4\\cdot 5 = 20$.' },
      { topic: 'Phương sai s²', prompt: 'Thời gian tự học 20 HS: $[0;10):3, [10;20):5, [20;30):6, [30;40):4, [40;50):2$. Tính phương sai $s^2$.', accepted: ['142,75', '142.75'], num: 142.75, sol: 'Casio `MENU 6 → 1` đọc $\\sigma_x^2 = 142{,}75$.' },
    ],
  }),

  // =========================================================================
  // 4. MÃ ĐỀ 102 HK1 (CHUYỂN THỂ 100% TỪ 4 ẢNH MÃ 102 THẦY CHỤP)
  // =========================================================================
  buildThptExam({
    id: 'exam-toan12-ma102',
    slug: 'toan12-ma102-thay-chup',
    title: 'Đề Toán 12 · Mã đề 102 HK1 (Trọn bộ 22 câu từ Ảnh Thầy chụp)',
    tags: ['Đề Thầy chụp', 'Mã đề 102', 'KNTT · 22 câu'],
    mcqs: [
      { topic: 'Đơn điệu BBT', prompt: 'BBT $y=f(x)$ có $f\'(x)>0$ trên $(-\\infty;-2)$ và $(1;+\\infty)$. Hàm đồng biến trên khoảng nào?', opts: ['$(-2; 1)$', '$(-\\infty; -2)$', '$(-1; 3)$', '$(-\\infty; 3)$'], ans: 'B', sol: 'Đọc theo dòng $x$ nơi $f\'(x)>0$: $(-\\infty; -2)$.' },
      { topic: 'Số cực trị chữ W', prompt: 'Đồ thị hàm trùng phương hình chữ W có 2 đáy lõm và 1 đỉnh lồi (cắt $Ox$ tại 4 điểm). Số điểm cực trị là:', opts: ['$1$', '$2$', '$4$', '$3$'], ans: 'D', sol: 'Có 3 điểm cực trị (2 CT + 1 CĐ).' },
      { topic: 'GTLN trên đoạn', prompt: 'Trên $[-1;4]$: $f(-1)=2 \\searrow f(1)=-2 \\nearrow f(3)=6 \\searrow f(4)=1$. GTLN bằng:', opts: ['$2$', '$-2$', '$6$', '$1$'], ans: 'C', sol: '$\\max = f(3) = 6$.' },
      { topic: 'Tiệm cận xiên', prompt: 'Tiệm cận xiên của $y = \\frac{x^2 + x + 1}{x - 1}$ là:', opts: ['$y = x + 2$', '$y = x + 1$', '$y = x - 1$', '$y = x + 3$'], ans: 'A', sol: '$y = x + 2 + \\frac{3}{x-1} \\Rightarrow$ TCX $y = x + 2$.' },
      { topic: 'Nhận dạng bậc 3', prompt: 'Đồ thị bậc 3 nhánh phải đi lên ($a>0$), CĐ $(0; 1)$, CT $(2; -3)$ là hàm số nào?', opts: ['$y = -x^3+3x^2+1$', '$y = x^3+3x^2+1$', '$y = x^3-3x^2+1$', '$y = x^3-3x+1$'], ans: 'C', sol: 'Thử $x=2 \\Rightarrow y=-3$ chọn C.' },
      { topic: 'Góc vectơ lập phương', prompt: 'Hình lập phương $ABCD.A\'B\'C\'D\'$. Tính góc $(\\overrightarrow{AB}, \\overrightarrow{A\'C\'})$.', opts: ['$45^\\circ$', '$90^\\circ$', '$60^\\circ$', '$135^\\circ$'], ans: 'A', sol: '$\\overrightarrow{A\'C\'} = \\overrightarrow{AC} \\Rightarrow \\widehat{BAC} = 45^\\circ$.' },
      { topic: 'Hình chiếu lên Oz', prompt: 'Hình chiếu vuông góc của $M(3; -1; 4)$ trên trục $Oz$ là:', opts: ['$(3; 0; 0)$', '$(0; -1; 0)$', '$(3; -1; 0)$', '$(0; 0; 4)$'], ans: 'D', sol: 'Chiếu lên $Oz$ giữ $z$, cho $x = y = 0$.' },
      { topic: 'Khoảng biến thiên', prompt: 'Quãng đường 25 người: $[0;4):3, [4;8):6, [8;12):8, [12;16):5, [16;20):3$. Khoảng biến thiên $R$ là:', opts: ['$25$', '$20$', '$5$', '$4$'], ans: 'B', sol: '$R = 20 - 0 = 20$.' },
      { topic: 'Nhóm chứa Q3', prompt: 'Từ bảng Câu 8 ($n = 25$), nhóm chứa $Q_3$ là:', opts: ['$[12; 16)$', '$[8; 12)$', '$[16; 20)$', '$[4; 8)$'], ans: 'A', sol: '$3n/4 = 18{,}75$; tích lũy $3, 9, 17, 22 \\Rightarrow [12; 16)$.' },
      { topic: 'Ý nghĩa độ lệch chuẩn', prompt: 'Phát biểu nào ĐÚNG về độ lệch chuẩn của mẫu số liệu ghép nhóm?', opts: ['Luôn nhỏ hơn phương sai', 'Càng nhỏ càng phân tán', 'Càng lớn các giá trị càng phân tán quanh số trung bình', 'Bằng bình phương phương sai'], ans: 'C', sol: 'Độ lệch chuẩn càng lớn thì độ phân tán quanh $\\bar{x}$ càng cao.' },
      { topic: 'Tổng giá trị cực trị', prompt: 'Cho $y = \\frac{x^2 - 4x + 5}{x - 1}$. Tính $y_{\\text{CĐ}} + y_{\\text{CT}}$.', opts: ['$4$', '$-4$', '$4\\sqrt{2}$', '$-4\\sqrt{2}$'], ans: 'B', sol: '$y = x - 3 + \\frac{2}{x-1}$ có tâm đối xứng $I(1; -2) \\Rightarrow y_1 + y_2 = 2(-2) = -4$.' },
      { topic: 'Độ dài tổ hợp vectơ', prompt: 'Cho $\\vec{a} = (1; 0; 1), \\vec{b} = (0; 2; 1)$. Tính $|2\\vec{a} - \\vec{b}|$.', opts: ['$9$', '$\\sqrt{5}$', '$5$', '$3$'], ans: 'D', sol: '$2\\vec{a} - \\vec{b} = (2; -2; 1) \\Rightarrow \\sqrt{4+4+1} = 3$.' },
    ],
    tfs: [
      {
        topic: 'Khảo sát bậc 3',
        prompt: 'Cho $f(x) = 2x^3 - 9x^2 + 12x - 4$. Xét Đúng/Sai:',
        stmts: ['Hàm nghịch biến trên $(1; 2)$.', 'Hàm đạt cực tiểu tại $x = 1$.', 'GTLN trên $[0; 3]$ bằng $5$.', 'Đường $y=m$ cắt đồ thị tại 3 điểm phân biệt $\\Leftrightarrow 0 < m < 1$.'],
        ans: [true, false, true, true],
        sol: 'CĐ $(1; 1)$, CT $(2; 0)$, $f(3)=5$. a Đúng, b Sai (CĐ tại 1), c Đúng, d Đúng.',
      },
      {
        topic: 'Rào vườn 3 cạnh',
        prompt: 'Dùng $120\\text{ m}$ lưới rào 3 cạnh HCN sát tường ($x$ là cạnh vuông góc tường). Xét Đúng/Sai:',
        stmts: ['$S(x) = 120x - 2x^2$.', '$S(x)$ nghịch biến trên $(30; 60)$.', '$S_{\\max} = 1600\\text{ m}^2$.', '$S(x) \\ge 1600 \\Leftrightarrow 20 \\le x \\le 40$.'],
        ans: [true, true, false, true],
        sol: 'Đỉnh $x=30, S_{\\max} = 1800\\text{ m}^2$ nên c Sai, còn lại Đúng.',
      },
      {
        topic: 'Camera góc quan sát Oxyz',
        prompt: 'Cho $A(2;-1;3), B(0;3;1), C(4;1;-1)$. Xét Đúng/Sai:',
        stmts: ['$\\overrightarrow{BC} = (4; -2; -2)$.', 'Hình chiếu $A$ trên $(Oxz)$ là $(2; -1; 0)$.', 'Trọng tâm $\\triangle ABC$ là $G(2; 1; -1)$.', 'Góc $\\widehat{BAC} = 60^\\circ$.'],
        ans: [true, false, false, true],
        sol: 'a Đúng; b Sai ($(2;0;3)$); c Sai ($G(2;1;1)$); d Đúng ($\\cos\\widehat{BAC}=1/2$).',
      },
      {
        topic: 'Thống kê thể thao 40 HS',
        prompt: 'Thời gian tập thể thao 40 HS: $[0;20):4, [20;40):8, [40;60):14, [60;80):8, [80;100):6$. Xét Đúng/Sai:',
        stmts: ['Cỡ mẫu $n = 40$ và giá trị đại diện $[40;60)$ là $50$.', 'Khoảng biến thiên bằng $80$.', '$Q_1 = 35$.', '$\\Delta_Q = 40$.'],
        ans: [true, false, true, false],
        sol: 'a Đúng; b Sai ($R=100$); c Đúng; d Sai ($Q_3=70 \\Rightarrow \\Delta_Q=35$).',
      },
    ],
    shorts: [
      { topic: 'Diện tích HCN 2 tiệm cận', prompt: 'Cho $y = \\frac{mx + 3}{x - 2}$ ($m > 0$). Tìm $m$ để 2 tiệm cận và 2 trục tọa độ tạo HCN diện tích $8$.', accepted: ['4'], num: 4, sol: '$2m = 8 \\Rightarrow m = 4$.' },
      { topic: 'Cắt 4 góc làm hộp', prompt: 'Cắt 4 góc vuông cạnh $x$ từ bìa vuông $18\\text{ cm}$ gấp hộp không nắp. Tìm $V_{\\max}$ ($\\text{cm}^3$).', accepted: ['432'], num: 432, unit: 'cm³', sol: '$x = 3 \\Rightarrow V_{\\max} = 3\\cdot 12^2 = 432$.' },
      { topic: 'Trụ nội tiếp nón', prompt: 'Nón $H=12\\text{ dm}, R=6\\text{ dm}$ tiện khối trụ max. Phần gỗ **bị bỏ đi** là $a\\pi$. Tìm $a$.', accepted: ['80'], num: 80, sol: '$V_{\\text{bỏ}} = \\frac{5}{9}\\cdot 144\\pi = 80\\pi \\Rightarrow a = 80$.' },
      { topic: 'Trọng tâm Oxyz', prompt: '$A(2;3;-1), B(-1;0;4)$, trọng tâm $G(1;1;2)$. Tìm $C(x;y;z)$ và tính $x+y+z$.', accepted: ['5'], num: 5, sol: '$C = 3G - A - B = (2;0;3) \\Rightarrow$ tổng $= 5$.' },
      { topic: 'Tâm tỉ cự trên Oz', prompt: '$A(-1;0;3), B(1;2;1)$, $M \\in Oz$. Tìm $\\min|\\overrightarrow{MA} - 2\\overrightarrow{MB}|$.', accepted: ['5'], num: 5, sol: '$I = 2B - A = (3;4;-1) \\Rightarrow d(I, Oz) = \\sqrt{3^2+4^2} = 5$.' },
      { topic: 'Độ lệch chuẩn Casio', prompt: 'Điểm 40 HS: $[4;5):4, [5;6):6, [6;7):12, [7;8):10, [8;9):8$. Tính độ lệch chuẩn $s$ (làm tròn hàng phần mười).', accepted: ['1,2', '1.2'], num: 1.2, tol: 0.05, sol: 'Casio `MENU 6 → 1` đọc $\\sigma_x \\approx 1{,}229 \\approx 1{,}2$.' },
    ],
  }),

  // =========================================================================
  // 5. ĐỀ CHÍNH THỨC TN THPT 2026 · MÃ 0101 (TOÀN DIỆN HK1 + HK2)
  // =========================================================================
  buildThptExam({
    id: 'exam-toan12-thpt2026',
    slug: 'toan12-thpt-2026-ma0101',
    title: 'Đề chuẩn TN THPT 2026 · Mã 0101 (Đủ HK1+HK2 · Bayes, Tích phân, Oxyz)',
    tags: ['Đề chính thức 2026', 'Mã 0101', 'Full GDPT 2018'],
    mcqs: [
      { topic: 'Cấp số nhân', prompt: 'Cho cấp số nhân $(u_n)$ có $u_1 = 2, q = 3$. Giá trị $u_4$ bằng:', opts: ['$18$', '$54$', '$162$', '$24$'], ans: 'B', sol: '$u_4 = 2\\cdot 3^3 = 54$.' },
      { topic: 'Phương trình logarit', prompt: 'Nghiệm của phương trình $\\log_3(2x - 1) = 2$ là:', opts: ['$x = 4$', '$x = 5$', '$x = 3$', '$x = 6$'], ans: 'B', sol: '$2x - 1 = 9 \\Rightarrow x = 5$.' },
      { topic: 'Nguyên hàm cơ bản', prompt: 'Họ nguyên hàm của $f(x) = 3x^2 + \\cos x$ là:', opts: ['$x^3 + \\sin x + C$', '$x^3 - \\sin x + C$', '$6x - \\sin x + C$', '$x^3 + \\cos x + C$'], ans: 'A', sol: '$\\int (3x^2 + \\cos x)dx = x^3 + \\sin x + C$.' },
      { topic: 'Đường thẳng Oxyz', prompt: 'Đường thẳng $\\frac{x-1}{2} = \\frac{y+2}{-1} = \\frac{z}{3}$ có một vectơ chỉ phương là:', opts: ['$(1; -2; 0)$', '$(2; 1; 3)$', '$(2; -1; 3)$', '$(-1; 2; 0)$'], ans: 'C', sol: 'Đọc mẫu số: $\\vec{u} = (2; -1; 3)$.' },
      { topic: 'Mặt phẳng Oxyz', prompt: 'Mặt phẳng nào dưới đây đi qua điểm $M(1; 0; -2)$?', opts: ['$x + y + z = 0$', '$2x - y + z = 0$', '$x - y - z = 0$', '$x + 2y + z = 1$'], ans: 'B', sol: 'Thay $M(1;0;-2)$ vào $2(1) - 0 + (-2) = 0$.' },
      { topic: 'Tích phân xác định', prompt: 'Tính tích phân $\\int_1^3 (2x - 1)\\,dx$.', opts: ['$4$', '$6$', '$8$', '$10$'], ans: 'B', sol: '$(x^2 - x)\\big|_1^3 = 6 - 0 = 6$.' },
      { topic: 'BPT mũ', prompt: 'Tập nghiệm của bất phương trình $2^{x - 3} > 8$ là:', opts: ['$(6; +\\infty)$', '$(3; +\\infty)$', '$(-\\infty; 6)$', '$(0; 6)$'], ans: 'A', sol: '$x - 3 > 3 \\Leftrightarrow x > 6$.' },
      { topic: 'Tiệm cận', prompt: 'Tiệm cận ngang của đồ thị $y = \\frac{5 - 2x}{x + 1}$ là:', opts: ['$y = 5$', '$y = -2$', '$x = -1$', '$y = 2$'], ans: 'B', sol: '$y = \\frac{-2}{1} = -2$.' },
      { topic: 'Diện tích hình phẳng', prompt: 'Diện tích hình phẳng giới hạn bởi $y = x^2$, trục $Ox$, $x = 0$ và $x = 3$ bằng:', opts: ['$3$', '$6$', '$9$', '$27$'], ans: 'C', sol: '$\\int_0^3 x^2\\,dx = 9$.' },
      { topic: 'Xác suất điều kiện', prompt: 'Biết $P(A) = 0{,}6$, $P(B|A) = 0{,}5$. Tính $P(A \\cap B)$.', opts: ['$0{,}1$', '$0{,}3$', '$0{,}83$', '$1{,}1$'], ans: 'B', sol: '$P(A\\cap B) = 0{,}6\\cdot 0{,}5 = 0{,}3$.' },
      { topic: 'Mặt cầu Oxyz', prompt: 'Mặt cầu tâm $I(1; -2; 3)$ đi qua $A(1; 1; -1)$ có bán kính $R$ bằng:', opts: ['$5$', '$25$', '$\\sqrt{7}$', '$7$'], ans: 'A', sol: '$R = IA = \\sqrt{0 + 9 + 16} = 5$.' },
      { topic: 'Thống kê Q3', prompt: 'Mẫu 40 HS có tần số tích lũy đến nhóm $[10; 15)$ là $26$, nhóm $[15; 20)$ có tần số $8$. Tính $Q_3$.', opts: ['$16$', '$17{,}5$', '$18$', '$16{,}5$'], ans: 'B', sol: '$3n/4=30 \\Rightarrow Q_3 = 15 + \\frac{30-26}{8}\\cdot 5 = 17{,}5$.' },
    ],
    tfs: [
      {
        topic: 'AI sàng lọc y tế (Bayes)',
        prompt: 'Quét 10.000 hồ sơ: AI cảnh báo 1.000 người (700 bệnh, 300 khỏe) và không cảnh báo 9.000 người (100 bệnh, 8.900 khỏe). Chọn ngẫu nhiên 1 người. Xét Đúng/Sai:',
        stmts: ['Xác suất không bị cảnh báo bằng $0{,}9$.', 'Xác suất khỏe mạnh biết không bị cảnh báo lớn hơn $0{,}98$.', 'Xác suất người đó khỏe mạnh bằng $0{,}9$.', 'Xác suất không bị cảnh báo biết người đó khỏe mạnh nhỏ hơn $0{,}95$.'],
        ans: [true, true, false, false],
        sol: 'a Đúng ($0{,}9$); b Đúng ($8900/9000 \\approx 0{,}9889$); c Sai ($9200/10000 = 0{,}92$); d Sai ($8900/9200 \\approx 0{,}9674 > 0{,}95$).',
      },
      {
        topic: 'Khảo sát hàm bậc 3',
        prompt: 'Cho hàm số $f(x) = \\frac{1}{3}x^3 - 5x^2 + 9x + 8$. Xét Đúng/Sai:',
        stmts: ['$f\'(x) = x^2 - 10x + 9$.', 'PT $f\'(x) = 0$ có tập nghiệm $\\{1; 9\\}$.', 'Hàm nghịch biến trên $(1; 9)$.', 'Giá trị cực tiểu của hàm số bằng $\\frac{37}{3}$.'],
        ans: [true, true, true, false],
        sol: 'a, b, c Đúng; d Sai ($f(1) = \\frac{37}{3}$ là CỰC ĐẠI, còn cực tiểu là $f(9) = -73$).',
      },
      {
        topic: 'Tích phân pin mặt trời',
        prompt: 'Pin mặt trời nạp với công suất $f(t) = F\'(t) = -0{,}3t^2 + 3{,}6t$ (kW, $0\\le t\\le 12$, $F(0)=0$). Xét Đúng/Sai:',
        stmts: ['$F(t) = -0{,}1t^3 + 1{,}8t^2$ với $0\\le t\\le 12$.', 'Điện năng tích trữ từ $a$ đến $b$ là $\\int_a^b f(t)\\,dt$.', 'Điện năng tích trữ từ $t=1$ đến $t=4$ nhỏ hơn $20{,}6\\text{ kWh}$.', 'Điện năng từ $t=1$ đến $t=7$ gấp đôi từ $t=1$ đến $t=4$.'],
        ans: [true, true, false, false],
        sol: 'a, b Đúng; c Sai ($F(4)-F(1) = 20{,}7$); d Sai ($F(7)-F(1) = 52{,}2 \\ne 41{,}4$).',
      },
      {
        topic: 'UAV & Vành đai Oxyz',
        prompt: 'Trong $Oxyz$ (1 đơn vị = 10 m), vành đai bảo vệ là đường tròn tâm $O$ bán kính $7$ trên $(Oxy)$. UAV bay thẳng từ $M(5;10;4)$ đến $N(14;-2;4)$. Xét Đúng/Sai:',
        stmts: ['$\\overrightarrow{MN} = (9; -12; 0)$.', 'PT tham số $MN$: $x=5+3t, y=10-4t, z=0$.', 'Khoảng cách ngắn nhất từ UAV đến vành đai là $50\\text{ m}$.', 'Khoảng cách ngắn nhất đạt tại tọa độ $(8; 6; 4)$.'],
        ans: [true, false, true, true],
        sol: 'a Đúng; b Sai ($z=4$); c Đúng ($5$ đơn vị $= 50\\text{ m}$); d Đúng (tại $t=1$).',
      },
    ],
    shorts: [
      { topic: 'Hạt chuỗi Ellipsoid', prompt: 'Quay nửa trên elip $\\frac{x^2}{1{,}5^2} + y^2 = 1$ quanh $Ox$ rồi khoan lỗ trụ $r = 0{,}2\\text{ cm}$. Tính thể tích còn lại ($\\text{cm}^3$, làm tròn hàng phần trăm).', accepted: ['5,91', '5.91'], num: 5.91, unit: 'cm³', sol: '$V = 2\\pi\\int_0^{\\sqrt{2{,}16}}(0{,}96 - x^2/2{,}25)dx \\approx 5{,}91$.' },
      { topic: 'Tối ưu lợi nhuận bậc 3', prompt: 'Chi phí $C(x) = 0{,}001x^3 + 30x + 10$, doanh thu $R(x) = 60x$ ($1\\le x\\le 200$, triệu đồng). Lợi nhuận max (triệu đồng):', accepted: ['1990'], num: 1990, unit: 'triệu đồng', sol: '$L\'(x) = 0 \\Leftrightarrow x = 100 \\Rightarrow L(100) = 1990$.' },
      { topic: 'Tích phân diện tích', prompt: 'Tính diện tích hình phẳng giới hạn bởi $y = -x^2 + 4x$ và $y = x$.', accepted: ['4,5', '4.5', '9/2'], num: 4.5, sol: 'Giao tại $x=0, 3 \\Rightarrow S = \\frac{3^3}{6} = 4{,}5$.' },
      { topic: 'Mặt cầu Radar Oxyz', prompt: 'Mặt cầu tâm $I(1;2;1)$ bán kính $R = 13$ cắt $(P): 2x - 2y + z + 16 = 0$. Tính bán kính đường tròn giao tuyến.', accepted: ['12'], num: 12, sol: '$d(I,(P)) = 5 \\Rightarrow r = \\sqrt{13^2 - 5^2} = 12$.' },
      { topic: 'Bayes Nhà máy', prompt: 'Máy I làm 60% (hỏng 2%), Máy II làm 40% (hỏng 5%). Chọn 1 sp hỏng, tính xác suất do Máy I làm (làm tròn hàng phần trăm).', accepted: ['0,38', '0.38', '0,375', '0.375'], num: 0.38, tol: 0.01, sol: '$\\frac{0{,}6\\cdot 0{,}02}{0{,}6\\cdot 0{,}02 + 0{,}4\\cdot 0{,}05} = 0{,}375 \\approx 0{,}38$.' },
      { topic: 'Ghép trục VDC', prompt: 'Đạo hàm $f\'(u)$ có đúng 3 nghiệm đơn lớn hơn $-1$ và 1 nghiệm đơn nhỏ hơn $-1$. Hàm $g(x) = f(x^2 - 2x)$ có bao nhiêu cực trị?', accepted: ['7'], num: 7, sol: '$1 + 2 \\times 3 = 7$ cực trị.' },
    ],
  }),

  // =========================================================================
  // 6. ĐỀ TỔNG ÔN TOÀN DIỆN TN THPT 2027 · SỐ 2 (HK2 CHUYÊN SÂU)
  // =========================================================================
  buildThptExam({
    id: 'exam-toan12-tongon-2027-de2',
    slug: 'toan12-tong-on-hk2-2027',
    title: 'Đề Tổng Ôn Toán 12 · TN THPT 2027 Số 2 (Tích phân · Oxyz · Bayes)',
    tags: ['Tổng ôn 2027', 'Đề số 2', 'Full 22 câu'],
    mcqs: [
      { topic: 'Nguyên hàm mũ', prompt: 'Nguyên hàm của $f(x) = e^{3x + 1}$ là:', opts: ['$3e^{3x+1} + C$', '$\\frac{1}{3}e^{3x+1} + C$', '$e^{3x+1} + C$', '$\\frac{1}{2}e^{3x+1} + C$'], ans: 'B', sol: '$\\int e^{ax+b}dx = \\frac{1}{a}e^{ax+b} + C$.' },
      { topic: 'Tích phân tuyến tính', prompt: 'Biết $\\int_0^2 f(x)\\,dx = 5$. Tính $\\int_0^2 [2f(x) - 3]\\,dx$.', opts: ['$4$', '$7$', '$10$', '$16$'], ans: 'A', sol: '$2(5) - 3(2 - 0) = 4$.' },
      { topic: 'BPT logarit', prompt: 'Tập nghiệm của $\\log_{1/2}(x - 1) > -2$ là:', opts: ['$(1; 5)$', '$(5; +\\infty)$', '$(-\\infty; 5)$', '$(0; 5)$'], ans: 'A', sol: 'Đổi chiều + ĐKXĐ: $0 < x - 1 < 4 \\Leftrightarrow 1 < x < 5$.' },
      { topic: 'Mặt phẳng đi qua 3 điểm', prompt: 'Mặt phẳng đi qua $A(2;0;0), B(0;-3;0), C(0;0;4)$ có phương trình:', opts: ['$\\frac{x}{2} - \\frac{y}{3} + \\frac{z}{4} = 1$', '$\\frac{x}{2} + \\frac{y}{3} + \\frac{z}{4} = 1$', '$2x - 3y + 4z = 1$', '$\\frac{x}{2} - \\frac{y}{3} + \\frac{z}{4} = 0$'], ans: 'A', sol: 'Phương trình mặt phẳng theo đoạn chắn.' },
      { topic: 'Khoảng cách Oxyz', prompt: 'Khoảng cách từ $O(0;0;0)$ đến $(P): 2x - y + 2z - 9 = 0$ bằng:', opts: ['$9$', '$3$', '$\\frac{9}{5}$', '$1$'], ans: 'B', sol: '$d = \\frac{|-9|}{\\sqrt{4+1+4}} = 3$.' },
      { topic: 'Xác suất toàn phần', prompt: 'Biết $P(A) = 0{,}4$, $P(B|A) = 0{,}5$, $P(B|\\bar{A}) = 0{,}2$. Tính $P(B)$.', opts: ['$0{,}32$', '$0{,}35$', '$0{,}28$', '$0{,}7$'], ans: 'A', sol: '$0{,}4\\cdot 0{,}5 + 0{,}6\\cdot 0{,}2 = 0{,}32$.' },
      { topic: 'Cấp số cộng', prompt: 'Cấp số cộng có $u_1 = 3, u_5 = 15$. Công sai $d$ bằng:', opts: ['$2$', '$3$', '$4$', '$5$'], ans: 'B', sol: '$u_5 = u_1 + 4d \\Rightarrow d = 3$.' },
      { topic: 'Thể tích tròn xoay', prompt: 'Quay $y = 2$ ($0\\le x\\le 3$) quanh $Ox$ tạo hình trụ có thể tích:', opts: ['$6\\pi$', '$12\\pi$', '$4\\pi$', '$18\\pi$'], ans: 'B', sol: '$V = \\pi\\int_0^3 4\\,dx = 12\\pi$.' },
      { topic: 'Tiệm cận xiên', prompt: 'Tiệm cận xiên của $y = \\frac{3x^2 - 2x + 1}{x - 1}$ là:', opts: ['$y = 3x + 1$', '$y = 3x - 2$', '$y = 3x - 1$', '$y = 3x + 2$'], ans: 'A', sol: 'Chia đa thức: $3x + 1 + \\frac{2}{x-1}$.' },
      { topic: 'Tâm mặt cầu', prompt: 'Mặt cầu $x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0$ có bán kính $R$ bằng:', opts: ['$3$', '$9$', '$\\sqrt{19}$', '$4$'], ans: 'A', sol: 'Tâm $(2;-1;3)$, $R = \\sqrt{4+1+9-5} = 3$.' },
      { topic: 'Cực trị bội lẻ', prompt: 'Cho $f\'(x) = x^2(x - 1)^3(x + 2)$. Số điểm cực trị của $f(x)$ là:', opts: ['$1$', '$2$', '$3$', '$4$'], ans: 'B', sol: 'Chỉ đếm $x=1$ (mũ 3) và $x=-2$ (mũ 1) → 2 cực trị.' },
      { topic: 'Tổ hợp', prompt: 'Số cách chọn 3 học sinh từ 10 học sinh đi dự hội thảo là:', opts: ['$30$', '$120$', '$720$', '$1000$'], ans: 'B', sol: '$C_{10}^3 = 120$.' },
    ],
    tfs: [
      {
        topic: 'Khảo sát mũ tích đa thức',
        prompt: 'Cho hàm số $y = x^2 e^x$. Xét tính Đúng/Sai:',
        stmts: ['$y\' = (x^2 + 2x)e^x$.', '$y\' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.', 'Hàm đồng biến trên $(0; +\\infty)$.', 'GTNN của hàm trên $[-1; 1]$ bằng $\\frac{1}{e}$.'],
        ans: [true, false, true, false],
        sol: 'a Đúng; b Sai ($x=-2$); c Đúng; d Sai ($y(0) = 0 < 1/e$!).',
      },
      {
        topic: 'Xác suất Bayes Y tế',
        prompt: 'Tỉ lệ mắc bệnh là $5\\%$. Test có độ nhạy $96\\%$ và dương tính giả $4\\%$. Xét Đúng/Sai:',
        stmts: ['Xác suất người khỏe mạnh là $0{,}95$.', 'Xác suất nhận kết quả dương tính bằng $0{,}086$.', 'Biết kết quả dương tính, xác suất thực sự mắc bệnh lớn hơn $0{,}55$.', 'Biết kết quả âm tính, xác suất thực sự khỏe mạnh lớn hơn $0{,}99$.'],
        ans: [true, true, true, true],
        sol: '$P(D) = 0{,}05\\cdot 0{,}96 + 0{,}95\\cdot 0{,}04 = 0{,}086$; $P(B|D) = 0{,}048/0{,}086 \\approx 0{,}558$; $P(K|A) = 0{,}912/0{,}914 \\approx 0{,}9978$. Cả 4 ý ĐÚNG!',
      },
      {
        topic: 'Phanh xe tích phân',
        prompt: 'Ô tô đang chạy $20\\text{ m/s}$ thì đạp phanh, vận tốc $v(t) = -4t + 20$ (m/s). Xét Đúng/Sai:',
        stmts: ['Sau 5 giây ô tô dừng hẳn.', 'Vận tốc sau 2 giây là $12\\text{ m/s}$.', 'Quãng đường đi trong 3 giây đầu là $42\\text{ m}$.', 'Tổng quãng đường đến khi dừng hẳn là $60\\text{ m}$.'],
        ans: [true, true, true, false],
        sol: 'a Đúng; b Đúng; c Đúng ($\\int_0^3(-4t+20)dt=42$); d Sai ($S = 20^2/(2\\cdot 4) = 50\\text{ m}$).',
      },
      {
        topic: 'Tọa độ hóa hình lập phương',
        prompt: 'Hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $2$, $A\\equiv O, B\\in Ox, D\\in Oy, A\'\\in Oz$. Xét Đúng/Sai:',
        stmts: ['$C\'(2; 2; 2)$.', '$D\'(2; 0; 2)$.', '$\\overrightarrow{AC\'}\\cdot\\overrightarrow{BD} = 0$.', 'Khoảng cách từ $O$ đến $(BDA\')$ bằng $\\frac{2\\sqrt{3}}{3}$.'],
        ans: [true, false, true, true],
        sol: 'a Đúng; b Sai ($D\'(0;2;2)$); c Đúng; d Đúng ($1/d^2 = 1/4+1/4+1/4 = 3/4 \\Rightarrow d = 2/\\sqrt{3}$).',
      },
    ],
    shorts: [
      { topic: 'Lãi kép Logarit', prompt: 'Gửi tiết kiệm lãi kép $8\\%$/năm. Cần ít nhất bao nhiêu năm nguyên để tiền ít nhất gấp đôi?', accepted: ['10'], num: 10, unit: 'năm', sol: '$\\log_{1{,}08}(2) \\approx 9{,}006 \\Rightarrow 10$ năm.' },
      { topic: 'Cửa sổ Norman', prompt: 'Cửa sổ Norman chu vi ngoài $P = 8\\text{ m}$. Tìm diện tích lớn nhất ($\\text{m}^2$, làm tròn hàng phần trăm).', accepted: ['4,48', '4.48'], num: 4.48, unit: 'm²', sol: '$S_{\\max} = \\frac{64}{2(4+\\pi)} \\approx 4{,}48$.' },
      { topic: 'Diện tích hình phẳng', prompt: 'Tính diện tích hình phẳng giới hạn bởi $y = -x^2 + 2x + 3$ và $y = 3$.', accepted: ['1,33', '1.33', '4/3'], num: 1.33, tol: 0.02, sol: 'Giao $x=0, 2 \\Rightarrow S = 2^3/6 = 4/3 \\approx 1{,}33$.' },
      { topic: 'Đơn điệu tham số m', prompt: 'Có bao nhiêu $m \\in \\mathbb{Z}$ để $y = \\frac{1}{3}x^3 - mx^2 + (m + 6)x$ đồng biến trên $\\mathbb{R}$?', accepted: ['6'], num: 6, sol: '$m^2 - m - 6 \\le 0 \\Leftrightarrow -2\\le m\\le 3 \\Rightarrow 6$ giá trị.' },
      { topic: 'Tâm tỉ cự Oxyz', prompt: '$A(1;2;3), B(4;-1;6)$, $M\\in(Oxy)$. Tìm GTNN của $MA^2 + 2MB^2$.', accepted: ['93'], num: 93, sol: '$I(3;0;5), AB^2=27 \\Rightarrow 3\\cdot 25 + 18 = 93$.' },
      { topic: 'Thống kê Q3', prompt: 'Pin (giờ) 40 máy: $[5;7):3, [7;9):9, [9;11):14, [11;13):10, [13;15):4$. Tính $Q_3$.', accepted: ['11,8', '11.8'], num: 11.8, sol: '$Q_3 = 11 + \\frac{30-26}{10}\\cdot 2 = 11{,}8$.' },
    ],
  }),
]
