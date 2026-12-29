import type { ExamDefinition, ExamQuestion, McqOptionKey, TrueFalseKey } from '@/types/exam'
import { THPT_PROGRESSIVE_TF_POINTS } from '@/lib/exam-presets'

const TF_RULE = {
  mode: 'PROGRESSIVE_TF' as const,
  pointsByCorrectCount: THPT_PROGRESSIVE_TF_POINTS,
}

interface McqInput {
  order: number
  topic: string
  prompt: string
  opts: [string, string, string, string]
  ans: McqOptionKey
  sol: string
  tip?: string
  level?: 'BIET' | 'HIEU' | 'VAN_DUNG'
  sectionIndex?: number
  sectionLabel?: string
  pts?: number
  stimulusMd?: string
}

function makeMcqs(examId: string, defaultSectionLabel: string, defaultPts: number, list: McqInput[]): ExamQuestion[] {
  return list.map((q) => ({
    id: `${examId}-q${q.order}`,
    examId,
    sectionIndex: q.sectionIndex ?? 1,
    sectionLabel: q.sectionLabel ?? defaultSectionLabel,
    questionOrder: q.order,
    questionType: 'MCQ',
    cognitiveLevel: q.level ?? (q.order <= 5 ? 'BIET' : 'HIEU'),
    topicTag: q.topic,
    stimulusMd: q.stimulusMd,
    promptMd: q.prompt,
    options: [
      { key: 'A', textMd: q.opts[0] },
      { key: 'B', textMd: q.opts[1] },
      { key: 'C', textMd: q.opts[2] },
      { key: 'D', textMd: q.opts[3] },
    ],
    correctAnswer: { key: q.ans },
    maxScore: q.pts ?? defaultPts,
    scoringRule: { mode: 'ALL_OR_NOTHING', points: q.pts ?? defaultPts },
    solutionMd: q.sol,
    quickTipMd: q.tip,
  }))
}

interface TfInput {
  order: number
  topic: string
  prompt: string
  stmts: [string, string, string, string]
  ans: [boolean, boolean, boolean, boolean]
  sol: string
  sectionIndex?: number
  sectionLabel?: string
}

function makeTfs(examId: string, defaultSectionLabel: string, list: TfInput[]): ExamQuestion[] {
  const keys: TrueFalseKey[] = ['a', 'b', 'c', 'd']
  return list.map((t) => ({
    id: `${examId}-q${t.order}`,
    examId,
    sectionIndex: t.sectionIndex ?? 2,
    sectionLabel: t.sectionLabel ?? defaultSectionLabel,
    questionOrder: t.order,
    questionType: 'TRUE_FALSE',
    cognitiveLevel: 'VAN_DUNG',
    topicTag: t.topic,
    promptMd: t.prompt,
    options: keys.map((k, idx) => ({ key: k, textMd: t.stmts[idx] })),
    correctAnswer: { a: t.ans[0], b: t.ans[1], c: t.ans[2], d: t.ans[3] },
    maxScore: 1.0,
    scoringRule: TF_RULE,
    solutionMd: t.sol,
  }))
}

interface ShortInput {
  order: number
  topic: string
  prompt: string
  accepted: string[]
  num?: number
  unit?: string
  sol: string
  sectionIndex?: number
  sectionLabel?: string
  pts?: number
}

function makeShorts(examId: string, defaultSectionLabel: string, defaultPts: number, list: ShortInput[]): ExamQuestion[] {
  return list.map((s) => ({
    id: `${examId}-q${s.order}`,
    examId,
    sectionIndex: s.sectionIndex ?? 3,
    sectionLabel: s.sectionLabel ?? defaultSectionLabel,
    questionOrder: s.order,
    questionType: 'SHORT_ANSWER',
    cognitiveLevel: 'VAN_DUNG',
    topicTag: s.topic,
    promptMd: s.prompt,
    correctAnswer: {
      accepted: s.accepted,
      numericValue: s.num,
      tolerance: s.num !== undefined ? 0.05 : 0,
      unit: s.unit,
    },
    maxScore: s.pts ?? defaultPts,
    scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: s.pts ?? defaultPts, tolerance: s.num !== undefined ? 0.05 : 0 },
    solutionMd: s.sol,
  }))
}

// =========================================================================
// 11. VẬT LÍ 12 · KHẢO SÁT TN THPT 2025–2026 SỞ GD-ĐT TP.HCM (22 CÂU · 50P)
// =========================================================================
const LY12_HCM_ID = 'exam-vat-li-12-so-hcm-2026'
const VAT_LI_12_SO_HCM_2026: ExamDefinition = {
  id: LY12_HCM_ID,
  slug: 'vat-li-12-so-hcm-2026',
  title: 'Vật Lí 12 · Đề Khảo Sát TN THPT 2025–2026 Sở GD-ĐT TP.HCM (22 câu · 50p)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'VAT_LI_THPT',
  schoolYear: '2025-2026',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Vật lí 12 · Sở GD TP.HCM 2026', 'Nhiệt · Khí · Từ · Hạt nhân', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · 12 câu Trắc nghiệm 4 chọn 1', questionType: 'MCQ', questionCount: 12, totalPoints: 3.0, scoringNote: '0,25đ/câu' },
    { sectionIndex: 2, title: 'Phần II · 4 câu Đúng/Sai lũy tiến (4 chuyên đề 12)', questionType: 'TRUE_FALSE', questionCount: 4, totalPoints: 4.0, scoringNote: '0.1 / 0.25 / 0.5 / 1.0đ' },
    { sectionIndex: 3, title: 'Phần III · 6 câu Trả lời ngắn tính toán', questionType: 'SHORT_ANSWER', questionCount: 6, totalPoints: 3.0, scoringNote: '0,5đ/câu' },
  ],
  questions: [
    ...makeMcqs(LY12_HCM_ID, 'Phần I · Vật lí 12 (0,25đ)', 0.25, [
      { order: 1, topic: 'Nội năng & Định luật I NĐLH', prompt: 'Hệ nhận nhiệt lượng $Q = 80\\text{ J}$ và thực hiện công $A\' = 30\\text{ J}$ ra môi trường. Độ biến thiên nội năng $\\Delta U$ bằng:', opts: ['$+50\\text{ J}$', '$+110\\text{ J}$', '$-50\\text{ J}$', '$-110\\text{ J}$'], ans: 'A', sol: 'Quy ước dấu SGK 2018: nhận nhiệt $Q = +80$, sinh công $A = -30 \\implies \\Delta U = Q + A = 50\\text{ J}$.' },
      { order: 2, topic: 'Thang nhiệt độ Kelvin', prompt: 'Nhiệt độ phòng tại TP.HCM là $27^\\circ\\text{C}$ tương ứng bao nhiêu Kelvin (K)?', opts: ['$300\\text{ K}$', '$246\\text{ K}$', '$273\\text{ K}$', '$327\\text{ K}$'], ans: 'A', sol: '$T(\\text{K}) = t(^\\circ\\text{C}) + 273 = 27 + 273 = 300\\text{ K}$.' },
      { order: 3, topic: 'Định luật Boyle', prompt: 'Nén đẳng nhiệt một khối khí lí tưởng từ thể tích $6\\text{ lít}$ xuống $2\\text{ lít}$ (áp suất ban đầu $1\\text{ atm}$). Áp suất lúc sau là:', opts: ['$3\\text{ atm}$', '$0{,}33\\text{ atm}$', '$12\\text{ atm}$', '$2\\text{ atm}$'], ans: 'A', sol: '$p_1 V_1 = p_2 V_2 \\implies p_2 = 1\\cdot 6 / 2 = 3\\text{ atm}$.' },
      { order: 4, topic: 'Động năng phân tử khí', prompt: 'Động năng tịnh tiến trung bình của phân tử khí lí tưởng tỉ lệ thuận với đại lượng nào?', opts: ['Nhiệt độ tuyệt đối $T$ (K)', 'Thể tích bình $V$', 'Khối lượng mol $M$', 'Áp suất $p$ khi $T$ không đổi'], ans: 'A', sol: '$\\overline{E}_đ = \\dfrac{3}{2} k_B T$, chỉ phụ thuộc nhiệt độ tuyệt đối $T$.' },
      { order: 5, topic: 'Lực từ tác dụng lên dây dẫn', prompt: 'Đoạn dây dài $l = 0{,}5\\text{ m}$ mang dòng $I = 4\\text{ A}$ đặt vuông góc từ trường đều $B = 0{,}2\\text{ T}$. Độ lớn lực từ là:', opts: ['$0{,}4\\text{ N}$', '$4\\text{ N}$', '$0{,}1\\text{ N}$', '$1{,}6\\text{ N}$'], ans: 'A', sol: '$F = BIl\\sin 90^\\circ = 0{,}2\\cdot 4\\cdot 0{,}5 = 0{,}4\\text{ N}$.' },
      { order: 6, topic: 'Từ thông', prompt: 'Đơn vị của từ thông $\\Phi = NBS\\cos\\alpha$ trong hệ SI là:', opts: ['Vêbe ($\\text{Wb}$)', 'Tesla ($\\text{T}$)', 'Ampe ($\\text{A}$)', 'Henry ($\\text{H}$)'], ans: 'A', sol: 'Từ thông đo bằng Weber ($\\text{Wb} = \\text{T}\\cdot\\text{m}^2$).' },
      { order: 7, topic: 'Dòng điện xoay chiều', prompt: 'Dòng điện $i = 2\\sqrt{2}\\cos(100\\pi t)\\text{ (A)}$ có cường độ hiệu dụng và tần số là:', opts: ['$I = 2\\text{ A};\\; f = 50\\text{ Hz}$', '$I = 2\\sqrt{2}\\text{ A};\\; f = 100\\text{ Hz}$', '$I = 2\\text{ A};\\; f = 100\\text{ Hz}$', '$I = 4\\text{ A};\\; f = 50\\text{ Hz}$'], ans: 'A', sol: '$I = I_0/\\sqrt{2} = 2\\text{ A}$; $f = \\omega/(2\\pi) = 50\\text{ Hz}$.' },
      { order: 8, topic: 'Sóng điện từ', prompt: 'Trong chân không, mọi sóng điện từ đều truyền với tốc độ bằng:', opts: ['$3\\times 10^8\\text{ m/s}$', '$340\\text{ m/s}$', '$3\\times 10^5\\text{ m/s}$', '$1{,}5\\times 10^8\\text{ m/s}$'], ans: 'A', sol: 'Tốc độ ánh sáng trong chân không $c = 3\\times 10^8\\text{ m/s}$.' },
      { order: 9, topic: 'Cấu tạo hạt nhân', prompt: 'Hạt nhân $^{235}_{92}\\text{U}$ có số neutron bằng bao nhiêu?', opts: ['$143$', '$92$', '$235$', '$327$'], ans: 'A', sol: 'Số neutron $N = A - Z = 235 - 92 = 143$.' },
      { order: 10, topic: 'Độ bền vững hạt nhân', prompt: 'Đại lượng đặc trưng cho mức độ bền vững của một hạt nhân là:', opts: ['Năng lượng liên kết riêng ($E_{lkr} = E_{lk}/A$)', 'Số khối $A$', 'Điện tích hạt nhân $Z$', 'Độ hụt khối $\\Delta m$'], ans: 'A', sol: 'Hạt nhân có $E_{lkr}$ càng lớn thì càng bền vững (cực đại quanh $^{56}\\text{Fe}$).' },
      { order: 11, topic: 'Phóng xạ Alpha', prompt: 'Tia phóng xạ nào bị lệch mạnh nhất trong điện trường và có bản chất là dòng electron?', opts: ['Tia $\\beta^-$', 'Tia $\\alpha$', 'Tia $\\gamma$', 'Tia X'], ans: 'A', sol: 'Tia $\\beta^-$ là electron khối lượng rất nhỏ nên lệch mạnh trong điện trường/từ trường.' },
      { order: 12, topic: 'Phản ứng Nhiệt hạch', prompt: 'Nguồn năng lượng khổng lồ của Mặt Trời bắt nguồn chủ yếu từ phản ứng nào?', opts: ['Phản ứng nhiệt hạch (tổng hợp hạt nhân nhẹ thành Helium)', 'Phản ứng phân hạch Uranium', 'Phản ứng hóa học đốt cháy Hydrogen', 'Phóng xạ tự nhiên'], ans: 'A', sol: 'Trong lõi Mặt Trời xảy ra phản ứng nhiệt hạch tổng hợp $^1\\text{H}$ thành $^4\\text{He}$.' },
    ]),
    ...makeTfs(LY12_HCM_ID, 'Phần II · Đúng/Sai lũy tiến Vật lí 12', [
      {
        order: 13, topic: 'Nhiệt nóng chảy & Nhiệt dung riêng', prompt: 'Đun nóng $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ cho tan hoàn toàn rồi tăng lên $20^\\circ\\text{C}$ ($\\lambda = 3{,}34\\times 10^5\\text{ J/kg}$, $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$).',
        stmts: ['Nhiệt lượng làm tan chảy hoàn toàn cục đá ở $0^\\circ\\text{C}$ là $167\\text{ kJ}$.', 'Trong suốt quá trình đá đang tan, nhiệt độ hỗn hợp nước và đá tăng đều.', 'Nhiệt lượng làm nóng nước từ $0^\\circ\\text{C}$ lên $20^\\circ\\text{C}$ là $42\\text{ kJ}$.', 'Tổng nhiệt lượng cần cung cấp cho cả quá trình là $209\\text{ kJ}$.'],
        ans: [true, false, true, true],
        sol: 'a) $0{,}5\\times 334 = 167\\text{ kJ}$. b) Sai: suốt quá trình nóng chảy nhiệt độ giữ nguyên $0^\\circ\\text{C}$. c) $0{,}5\\times 4200\\times 20 = 42\\text{ kJ}$. d) $167+42=209\\text{ kJ}$.',
      },
      {
        order: 14, topic: 'Phương trình trạng thái Khí lí tưởng', prompt: 'Một xi-lanh chứa $0{,}2\\text{ mol}$ khí lí tưởng ở nhiệt độ $27^\\circ\\text{C}$ ($300\\text{ K}$), thể tích $4{,}98\\text{ lít}$ ($R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$).',
        stmts: ['Áp suất ban đầu của khối khí xấp xỉ $10^5\\text{ Pa}$ ($1\\text{ bar}$).', 'Nếu đun nóng đẳng tích lên $327^\\circ\\text{C}$ ($600\\text{ K}$) thì áp suất tăng gấp đôi.', 'Nếu nung đẳng áp để thể tích tăng gấp đôi thì nhiệt độ phải tăng lên $54^\\circ\\text{C}$.', 'Trong quá trình đẳng nhiệt, tích $pV$ luôn là hằng số.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Bẫy kinh điển đổi Kelvin! $T_2 = 2T_1 = 600\\text{ K} = 327^\\circ\\text{C}$, KHÔNG phải $2\\times 27 = 54^\\circ\\text{C}$!',
      },
      {
        order: 15, topic: 'Cảm ứng điện từ Faraday', prompt: 'Khung dây tròn $N = 100$ vòng, diện tích mỗi vòng $S = 20\\text{ cm}^2$ đặt vuông góc cảm ứng từ $B$ giảm đều từ $0{,}4\\text{ T}$ về $0$ trong $0{,}02\\text{ s}$.',
        stmts: ['Từ thông ban đầu qua khung dây là $0{,}08\\text{ Wb}$.', 'Suất điện động cảm ứng xuất hiện trong khung có độ lớn $4\\text{ V}$.', 'Theo định luật Lenz, từ trường cảm ứng sinh ra ngược chiều với $\\vec{B}$ ban đầu.', 'Nếu điện trở khung là $2\\,\\Omega$ thì cường độ dòng điện cảm ứng là $2\\text{ A}$.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: $B$ đang **giảm**, nên theo Lenz từ trường cảm ứng phải **cùng chiều** $\\vec{B}$ để chống lại sự giảm!',
      },
      {
        order: 16, topic: 'Định luật Phóng xạ', prompt: 'Đồng vị $^{131}\\text{I}$ dùng trong y học hạt nhân có chu kì bán rã $T = 8$ ngày. Ban đầu có $16\\text{ mg}$ $^{131}\\text{I}$.',
        stmts: ['Sau $8$ ngày, khối lượng $^{131}\\text{I}$ còn lại là $8\\text{ mg}$.', 'Sau $24$ ngày, khối lượng $^{131}\\text{I}$ còn lại là $2\\text{ mg}$.', 'Sau $24$ ngày, tỉ lệ phần trăm hạt nhân đã bị phân rã là $87{,}5\\%$.', 'Đun nóng mẫu $^{131}\\text{I}$ lên $500^\\circ\\text{C}$ sẽ làm chu kì bán rã giảm đi một nửa.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Quá trình phóng xạ có tính tự phát, **không** phụ thuộc nhiệt độ hay áp suất bên ngoài!',
      },
    ]),
    ...makeShorts(LY12_HCM_ID, 'Phần III · Trả lời ngắn Vật lí 12', 0.5, [
      { order: 17, topic: 'Bếp điện đun nước', prompt: 'Dùng ấm điện công suất $1000\\text{ W}$ (hiệu suất $84\\%$) đun $1\\text{ kg}$ nước từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ ($c = 4200$). Thời gian đun bằng bao nhiêu **giây**?', accepted: ['400'], num: 400, unit: 's', sol: '$Q = 1\\cdot 4200\\cdot 80 = 336\\,000\\text{ J}$. $t = \\dfrac{Q}{H\\cdot P} = \\dfrac{336000}{840} = 400\\text{ s}$.' },
      { order: 18, topic: 'Định luật Charles', prompt: 'Khối khí giãn nở đẳng áp từ $27^\\circ\\text{C}$ ($V_1 = 3\\text{ lít}$) lên $127^\\circ\\text{C}$. Thể tích lúc sau bằng bao nhiêu **lít**?', accepted: ['4'], num: 4, unit: 'lít', sol: '$V_2 = 3\\cdot \\dfrac{400}{300} = 4\\text{ lít}$.' },
      { order: 19, topic: 'Thanh dẫn chuyển động trong từ trường', prompt: 'Thanh kim loại dài $0{,}5\\text{ m}$ chuyển động vuông góc từ trường $B = 0{,}4\\text{ T}$ với $v = 10\\text{ m/s}$. Suất điện động cảm ứng bằng bao nhiêu **Vôn**?', accepted: ['2'], num: 2, unit: 'V', sol: '$|e_c| = B l v = 0{,}4 \\cdot 0{,}5 \\cdot 10 = 2\\text{ V}$.' },
      { order: 20, topic: 'Máy biến áp', prompt: 'Đặt điện áp hiệu dụng $220\\text{ V}$ vào cuộn sơ cấp ($N_1 = 1100$ vòng). Để lấy ra $12\\text{ V}$ ở thứ cấp cần cuốn bao nhiêu vòng dây?', accepted: ['60'], num: 60, unit: 'vòng', sol: '$N_2 = 1100 \\cdot \\dfrac{12}{220} = 60$ vòng.' },
      { order: 21, topic: 'Năng lượng liên kết', prompt: 'Hạt nhân $^4_2\\text{He}$ có độ hụt khối $\\Delta m = 0{,}0304\\text{ amu}$ ($1\\text{ amu}\\cdot c^2 = 931{,}5\\text{ MeV}$). Năng lượng liên kết xấp xỉ bao nhiêu **MeV** (làm tròn 1 chữ số thập phân)?', accepted: ['28.3', '28,3'], num: 28.3, unit: 'MeV', sol: '$E_{lk} = 0{,}0304 \\times 931{,}5 \\approx 28{,}3\\text{ MeV}$.' },
      { order: 22, topic: 'Cân bằng nhiệt', prompt: 'Thả $1\\text{ kg}$ đồng ($c_1 = 380$) ở $100^\\circ\\text{C}$ vào $1\\text{ kg}$ nước ($c_2 = 4200$) ở $20^\\circ\\text{C}$. Nhiệt độ cân bằng gần đúng bằng bao nhiêu $^\\circ\\text{C}$ (làm tròn 1 chữ số)?', accepted: ['26.6', '26,6', '26.7', '26,7'], num: 26.6, unit: '°C', sol: '$t = \\dfrac{380\\cdot 100 + 4200\\cdot 20}{380 + 4200} = \\dfrac{122000}{4580} \\approx 26{,}6^\\circ\\text{C}$.' },
    ]),
  ],
}

// =========================================================================
// 12. HÓA HỌC 12 · KHẢO SÁT TN THPT 2025–2026 SỞ GD-ĐT TP.HCM (22 CÂU · 50P)
// =========================================================================
const HOA12_HCM_ID = 'exam-hoa-hoc-12-so-hcm-2026'
const HOA_HOC_12_SO_HCM_2026: ExamDefinition = {
  id: HOA12_HCM_ID,
  slug: 'hoa-hoc-12-so-hcm-2026',
  title: 'Hóa Học 12 · Đề Khảo Sát TN THPT 2025–2026 Sở GD-ĐT TP.HCM (22 câu · 50p)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'HOA_HOC_THPT',
  schoolYear: '2025-2026',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Hóa học 12 · Sở GD TP.HCM 2026', 'IUPAC · Pin điện · Phức chất', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · 12 câu Trắc nghiệm 4 chọn 1', questionType: 'MCQ', questionCount: 12, totalPoints: 3.0, scoringNote: '0,25đ/câu' },
    { sectionIndex: 2, title: 'Phần II · 4 câu Đúng/Sai lũy tiến', questionType: 'TRUE_FALSE', questionCount: 4, totalPoints: 4.0, scoringNote: '0.1 / 0.25 / 0.5 / 1.0đ' },
    { sectionIndex: 3, title: 'Phần III · 6 câu Trả lời ngắn', questionType: 'SHORT_ANSWER', questionCount: 6, totalPoints: 3.0, scoringNote: '0,5đ/câu' },
  ],
  questions: [
    ...makeMcqs(HOA12_HCM_ID, 'Phần I · Hóa học 12 (0,25đ)', 0.25, [
      { order: 1, topic: 'Danh pháp Ester IUPAC', prompt: 'Tên gọi IUPAC của ester $\\text{HCOOC}_2\\text{H}_5$ là:', opts: ['Ethyl formate (Ethyl methanoate)', 'Methyl acetate', 'Ethyl acetate', 'Propyl formate'], ans: 'A', sol: 'Gốc ancol `-C₂H₅` (Ethyl) + gốc axit `HCOO-` (formate / methanoate).' },
      { order: 2, topic: 'Chất béo & Xà phòng hóa', prompt: 'Thủy phân hoàn toàn tristearin $(\\text{C}_{17}\\text{H}_{35}\\text{COO})_3\\text{C}_3\\text{H}_5$ trong dung dịch $\\text{NaOH}$ thu được muối sodium stearate và:', opts: ['Glycerol ($\\text{C}_3\\text{H}_5(\\text{OH})_3$)', 'Ethanol', 'Ethylene glycol', 'Methanol'], ans: 'A', sol: 'Chất béo là triester của glycerol với acid béo.' },
      { order: 3, topic: 'Carbohydrate', prompt: 'Carbohydrate nào sau đây có nhiều trong mật ong và ngọt nhất trong các loại đường thông dụng?', opts: ['Fructose', 'Glucose', 'Saccharose', 'Tinh bột'], ans: 'A', sol: 'Fructose chiếm ~40% mật ong và có độ ngọt cao nhất.' },
      { order: 4, topic: 'Amine', prompt: 'Amine nào sau đây là **amine bậc hai**?', opts: ['$\\text{CH}_3-\\text{NH}-\\text{CH}_3$', '$\\text{CH}_3-\\text{NH}_2$', '$(\\text{CH}_3)_3\\text{N}$', '$\\text{C}_6\\text{H}_5\\text{NH}_2$'], ans: 'A', sol: 'Dimethylamine có nguyên tử N liên kết với 2 gốc hydrocarbon $\\implies$ bậc 2.' },
      { order: 5, topic: 'Amino acid (Tính lưỡng tính)', prompt: 'Amino acid nào sau đây làm quỳ tím ẩm chuyển sang **màu xanh**?', opts: ['Lysine (2 nhóm $-\\text{NH}_2$, 1 nhóm $-\\text{COOH}$)', 'Glycine', 'Alanine', 'Glutamic acid'], ans: 'A', sol: 'Lysine có số nhóm $-\\text{NH}_2 > -\\text{COOH}$ nên môi trường base (quỳ tím hóa xanh).' },
      { order: 6, topic: 'Phản ứng màu Biuret', prompt: 'Peptide nào sau đây **không** cho phản ứng màu biuret (tạo phức tím với $\\text{Cu(OH)}_2$)?', opts: ['Gly–Ala (dipeptide)', 'Gly–Ala–Val (tripeptide)', 'Albumin (lòng trắng trứng)', 'Ala–Gly–Val–Gly'], ans: 'A', sol: 'Phản ứng biuret chỉ xảy ra từ **tripeptide trở lên** (có ít nhất 2 liên kết peptide).' },
      { order: 7, topic: 'Polymer', prompt: 'Polymer nào sau đây được điều chế bằng phản ứng **trùng ngưng**?', opts: ['Nylon-6,6', 'Polyethylene (PE)', 'Poly(vinyl chloride) (PVC)', 'Polystyrene (PS)'], ans: 'A', sol: 'Nylon-6,6 trùng ngưng từ hexamethylenediamine và adipic acid (tách $\\text{H}_2\\text{O}$).' },
      { order: 8, topic: 'Pin điện hóa Galvani', prompt: 'Cho $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0{,}76\\text{ V}$ và $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}34\\text{ V}$. Sức điện động chuẩn của pin Zn–Cu là:', opts: ['$1{,}10\\text{ V}$', '$0{,}42\\text{ V}$', '$-1{,}10\\text{ V}$', '$0{,}76\\text{ V}$'], ans: 'A', sol: '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$.' },
      { order: 9, topic: 'Điện phân dung dịch', prompt: 'Điện phân dung dịch $\\text{CuSO}_4$ bằng điện cực trơ, ở cathode (cực âm) xảy ra quá trình khử ion nào đầu tiên?', opts: ['$\\text{Cu}^{2+} + 2e \\to \\text{Cu}$', '$2\\text{H}_2\\text{O} + 2e \\to \\text{H}_2 + 2\\text{OH}^-$', '$\\text{SO}_4^{2-}$', '$\\text{O}_2$'], ans: 'A', sol: '$\\text{Cu}^{2+}$ có tính oxi hóa mạnh hơn nước nên bị khử trước tạo kim loại $\\text{Cu}$ bám vào cathode.' },
      { order: 10, topic: 'Nước cứng', prompt: 'Chất nào sau đây làm mềm được **cả nước cứng tạm thời và nước cứng vĩnh cửu**?', opts: ['$\\text{Na}_2\\text{CO}_3$', '$\\text{HCl}$', '$\\text{NaCl}$', '$\\text{Ca(OH)}_2$'], ans: 'A', sol: 'Ion $\\text{CO}_3^{2-}$ kết tủa hoàn toàn cả $\\text{Ca}^{2+}$ và $\\text{Mg}^{2+}$ thành $\\text{CaCO}_3\\downarrow, \\text{MgCO}_3\\downarrow$.' },
      { order: 11, topic: 'Kim loại chuyển tiếp dãy thứ nhất', prompt: 'Nguyên tố kim loại chuyển tiếp nào có màu đặc trưng của dung dịch ion $\\text{M}^{2+}$ là **màu xanh lam**?', opts: ['Copper ($\\text{Cu}^{2+}$)', 'Iron ($\\text{Fe}^{3+}$)', 'Manganese ($\\text{Mn}^{2+}$)', 'Zinc ($\\text{Zn}^{2+}$)'], ans: 'A', sol: 'Phức aqua $[\\text{Cu(H}_2\\text{O)}_6]^{2+}$ có màu xanh lam đặc trưng.' },
      { order: 12, topic: 'Phức chất', prompt: 'Trong phức chất $[\\text{Fe(CN)}_6]^{4-}$, số phối trí của nguyên tử trung tâm $\\text{Fe}$ là:', opts: ['$6$', '$4$', '$2$', '$10$'], ans: 'A', sol: 'Có $6$ phối tử đơn càng $\\text{CN}^-$ liên kết với nguyên tử trung tâm $\\text{Fe} \\implies$ số phối trí = $6$.' },
    ]),
    ...makeTfs(HOA12_HCM_ID, 'Phần II · Đúng/Sai lũy tiến Hóa học 12', [
      {
        order: 13, topic: 'Ester & Phổ IR', prompt: 'Xét ester X có công thức phân tử $\\text{C}_4\\text{H}_8\\text{O}_2$ có mùi dứa chín (ethyl acetate hoặc đồng phân).',
        stmts: ['X có tổng cộng $4$ đồng phân cấu tạo là ester đơn chức.', 'Trên phổ hồng ngoại (IR) của X xuất hiện peak nhọn mạnh đặc trưng nhóm $\\text{C}=\\text{O}$ ở vùng $1715\\text{–}1750\\text{ cm}^{-1}$.', 'X tan vô hạn trong nước nhờ tạo liên kết hydrogen mạnh như acid.', 'Thủy phân X trong $\\text{NaOH}$ là phản ứng một chiều.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Ester **ít tan** trong nước vì không có nhóm $-\\text{OH}$ tạo liên kết H liên phân tử!',
      },
      {
        order: 14, topic: 'Thí nghiệm Tráng gương Glucose', prompt: 'Nhỏ vài giọt dung dịch glucose vào ống nghiệm chứa thuốc thử Tollens ($[\\text{Ag(NH}_3)_2]\\text{OH}$) rồi đun nóng nhẹ.',
        stmts: ['Trên thành ống nghiệm xuất hiện lớp bạc sáng bóng.', 'Trong phản ứng này, glucose đóng vai trò là chất khử.', 'Tỉ lệ mol chuẩn giữa glucose và Ag sinh ra là $1 : 2$.', 'Saccharose cũng cho phản ứng tráng bạc tương tự glucose.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Saccharose không còn nhóm $-\\text{OH}$ hemiacetal nên **không** có phản ứng tráng bạc!',
      },
      {
        order: 15, topic: 'Ăn mòn điện hóa', prompt: 'Gắn các tấm kẽm ($\\text{Zn}$) vào phần vỏ tàu biển bằng thép (hợp kim $\\text{Fe–C}$) ngâm trong nước biển.',
        stmts: ['Phương pháp này gọi là bảo vệ kim loại bằng phương pháp điện hóa (anode hi sinh).', 'Tấm kẽm đóng vai trò là cực âm (anode) và bị ăn mòn trước thay cho vỏ tàu thép.', 'Electron di chuyển từ vỏ tàu thép sang tấm kẽm.', 'Tại cathode (vỏ tàu thép), khí $\\text{O}_2$ hòa tan trong nước biển bị khử.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Electron luôn chạy từ **Anode ($\\text{Zn}$) sang Cathode (Thép)**!',
      },
      {
        order: 16, topic: 'Xử lí môi trường & Sắt', prompt: 'Trong phòng thí nghiệm, xét phản ứng chuẩn độ dung dịch $\\text{FeSO}_4$ bằng dung dịch $\\text{KMnO}_4$ trong môi trường $\\text{H}_2\\text{SO}_4$ loãng.',
        stmts: ['Ion $\\text{Fe}^{2+}$ bị oxi hóa lên $\\text{Fe}^{3+}$.', 'Điểm tương đương nhận biết khi dung dịch xuất hiện màu hồng nhạt bền khoảng 20 giây.', 'Tỉ lệ mol phản ứng chuẩn là $n_{\\text{Fe}^{2+}} : n_{\\text{MnO}_4^-} = 5 : 1$.', 'Có thể thay $\\text{H}_2\\text{SO}_4$ bằng $\\text{HCl}$ đặc mà không ảnh hưởng kết quả chuẩn độ.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Không dùng $\\text{HCl}$ vì $\\text{KMnO}_4$ sẽ oxi hóa $\\text{Cl}^-$ thành khí $\\text{Cl}_2$ làm sai lệch kết quả!',
      },
    ]),
    ...makeShorts(HOA12_HCM_ID, 'Phần III · Trả lời ngắn Hóa học 12', 0.5, [
      { order: 17, topic: 'Hiệu suất Ester hóa', prompt: 'Đun $6\\text{ g}$ $\\text{CH}_3\\text{COOH}$ ($0{,}1\\text{ mol}$) với dư ethanol ($H = 80\\%$). Khối lượng $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ ($M=88$) thu được là bao nhiêu gam?', accepted: ['7.04', '7,04'], num: 7.04, unit: 'g', sol: '$m = 0{,}1 \\times 88 \\times 0{,}8 = 7{,}04\\text{ g}$.' },
      { order: 18, topic: 'Lên men Glucose', prompt: 'Lên men $180\\text{ g}$ glucose ($1\\text{ mol}$) với hiệu suất $75\\%$ thu được bao nhiêu gam ethanol ($\\text{C}_2\\text{H}_5\\text{OH} = 46$)?', accepted: ['69'], num: 69, unit: 'g', sol: '$1\\text{ mol Glu} \\to 2\\text{ mol EtOH} \\implies m = 2 \\times 46 \\times 0{,}75 = 69\\text{ g}$.' },
      { order: 19, topic: 'Chuẩn độ Fe2+ / KMnO4', prompt: 'Chuẩn độ $20\\text{ mL}$ dung dịch $\\text{FeSO}_4$ cần đúng $10\\text{ mL}$ $\\text{KMnO}_4$ $0{,}02\\text{ M}$ (trong $\\text{H}_2\\text{SO}_4$). Nồng độ mol của $\\text{FeSO}_4$ bằng bao nhiêu **M**?', accepted: ['0.05', '0,05'], num: 0.05, unit: 'M', sol: 'Bảo toàn e: $C_M\\cdot 20 = 5 \\cdot 0{,}02 \\cdot 10 \\implies C_M = 0{,}05\\text{ M}$.' },
      { order: 20, topic: 'Định luật Faraday Điện phân', prompt: 'Điện phân dung dịch $\\text{CuSO}_4$ với dòng điện $I = 5\\text{ A}$ trong $1930\\text{ s}$ ($F = 96500$). Khối lượng đồng ($\\text{Cu} = 64$) bám ở cathode bằng bao nhiêu gam?', accepted: ['3.2', '3,2'], num: 3.2, unit: 'g', sol: '$n_e = \\dfrac{5\\cdot 1930}{96500} = 0{,}1\\text{ mol} \\implies n_{\\text{Cu}} = 0{,}05 \\implies m = 3{,}2\\text{ g}$.' },
      { order: 21, topic: 'Peptide thủy phân', prompt: 'Thủy phân hoàn toàn $14{,}6\\text{ g}$ dipeptide Gly–Ala ($M = 146$) bằng $\\text{NaOH}$ dư cần tối thiểu bao nhiêu **mol** $\\text{NaOH}$?', accepted: ['0.2', '0,2'], num: 0.2, unit: 'mol', sol: 'Dipeptide có 2 gốc amino acid $\\implies n_{\\text{NaOH}} = 2\\cdot 0{,}1 = 0{,}2\\text{ mol}$.' },
      { order: 22, topic: 'Pin Galvani', prompt: 'Cho $E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0{,}44\\text{ V}$ và $E^\\circ_{\\text{Ag}^+/\\text{Ag}} = +0{,}80\\text{ V}$. Sức điện động chuẩn của pin Fe–Ag bằng bao nhiêu **Vôn**?', accepted: ['1.24', '1,24'], num: 1.24, unit: 'V', sol: '$E^\\circ = 0{,}80 - (-0{,}44) = 1{,}24\\text{ V}$.' },
    ]),
  ],
}

// =========================================================================
// 13. SINH HỌC 12 · KHẢO SÁT TN THPT 2025–2026 SỞ GD-ĐT TP.HCM (22 CÂU · 50P)
// =========================================================================
const SINH12_HCM_ID = 'exam-sinh-hoc-12-so-hcm-2026'
const SINH_HOC_12_SO_HCM_2026: ExamDefinition = {
  id: SINH12_HCM_ID,
  slug: 'sinh-hoc-12-so-hcm-2026',
  title: 'Sinh Học 12 · Đề Khảo Sát TN THPT 2025–2026 Sở GD-ĐT TP.HCM (22 câu · 50p)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'SINH_HOC_THPT',
  schoolYear: '2025-2026',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Sinh học 12 · Sở GD TP.HCM 2026', 'Operon Lac · Phả hệ · Sinh thái', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · 12 câu Trắc nghiệm 4 chọn 1', questionType: 'MCQ', questionCount: 12, totalPoints: 3.0, scoringNote: '0,25đ/câu' },
    { sectionIndex: 2, title: 'Phần II · 4 câu Đúng/Sai lũy tiến', questionType: 'TRUE_FALSE', questionCount: 4, totalPoints: 4.0, scoringNote: '0.1 / 0.25 / 0.5 / 1.0đ' },
    { sectionIndex: 3, title: 'Phần III · 6 câu Trả lời ngắn tính toán', questionType: 'SHORT_ANSWER', questionCount: 6, totalPoints: 3.0, scoringNote: '0,5đ/câu' },
  ],
  questions: [
    ...makeMcqs(SINH12_HCM_ID, 'Phần I · Sinh học 12 (0,25đ)', 0.25, [
      { order: 1, topic: 'Mã di truyền', prompt: 'Bộ ba nào sau đây là **bộ ba mở đầu** trên phân tử mRNA (mã hóa Methionine ở sinh vật nhân thực)?', opts: ['$5\'-\\text{AUG}-3\'$', '$5\'-\\text{UAA}-3\'$', '$5\'-\\text{UGA}-3\'$', '$5\'-\\text{UAG}-3\'$'], ans: 'A', sol: 'Mã mở đầu duy nhất là $5\'-\\text{AUG}-3\'$; 3 bộ ba còn lại là mã kết thúc.' },
      { order: 2, topic: 'Operon Lac', prompt: 'Trong cấu trúc Operon Lac ở vi khuẩn *E. coli*, vùng nào là nơi protein ức chế gắn vào để ngăn cản phiên mã?', opts: ['Vùng vận hành ($O$ — Operator)', 'Vùng khởi động ($P$ — Promoter)', 'Gen cấu trúc $lacZ$', 'Gen điều hòa $lacI$'], ans: 'A', sol: 'Protein ức chế bám vào **vùng vận hành $O$** để khóa enzyme RNA polymerase.' },
      { order: 3, topic: 'Đột biến gen', prompt: 'Dạng đột biến điểm nào thường gây thay đổi trình tự amino acid **ít nhất** trong chuỗi polypeptide?', opts: ['Thay thế 1 cặp nucleotide', 'Mất 1 cặp nucleotide ở đầu gen', 'Thêm 1 cặp nucleotide ở đầu gen', 'Mất 2 cặp nucleotide'], ans: 'A', sol: 'Thay thế 1 cặp nu chỉ ảnh hưởng tối đa 1 bộ ba (thậm chí không đổi amino acid nhờ tính thoái hóa của mã di truyền).' },
      { order: 4, topic: 'Đột biến cấu trúc NST', prompt: 'Dạng đột biến cấu trúc NST nào thường được ứng dụng để **loại bỏ gen có hại** ra khỏi NST?', opts: ['Mất đoạn nhỏ', 'Lặp đoạn', 'Đảo đoạn', 'Chuyển đoạn lớn'], ans: 'A', sol: 'Mất đoạn nhỏ giúp loại bỏ gen không mong muốn mà ít ảnh hưởng sức sống.' },
      { order: 5, topic: 'Hoán vị gen', prompt: 'Tần số hoán vị gen ($f$) trong giảm phân luôn thỏa mãn điều kiện nào?', opts: ['$0 < f \\le 50\\%$', '$f > 50\\%$', '$50\\% < f < 100\\%$', '$f = 75\\%$'], ans: 'A', sol: 'Do trao đổi chéo chỉ xảy ra giữa 2 trong 4 chromatid nên tần số hoán vị tối đa không vượt quá $50\\%$.' },
      { order: 6, topic: 'Di truyền ngoài nhân', prompt: 'Đặc điểm nổi bật của các tính trạng do gen nằm trong **ti thể hoặc lục lạp** quy định là:', opts: ['Di truyền theo dòng mẹ (kết quả lai thuận nghịch khác nhau).', 'Chỉ biểu hiện ở giới đực.', 'Tuân theo quy luật phân li độc lập 9:3:3:1.', 'Luôn di truyền thẳng từ bố cho con trai.'], ans: 'A', sol: 'Hợp tử nhận gần như toàn bộ tế bào chất từ trứng của mẹ $\\implies$ di truyền theo dòng mẹ.' },
      { order: 7, topic: 'Quần thể Hardy–Weinberg', prompt: 'Quần thể có cấu trúc di truyền nào sau đây đang ở trạng thái **cân bằng di truyền**?', opts: ['$0{,}36AA : 0{,}48Aa : 0{,}16aa$', '$0{,}50AA : 0{,}20Aa : 0{,}30aa$', '$0{,}40AA : 0{,}40Aa : 0{,}20aa$', '$0{,}25AA : 0{,}25Aa : 0{,}50aa$'], ans: 'A', sol: 'Kiểm tra $p^2 + 2pq + q^2$: $\\sqrt{0{,}36} + \\sqrt{0{,}16} = 0{,}6 + 0{,}4 = 1$ và $2(0{,}6)(0{,}4) = 0{,}48$ (chính xác!).' },
      { order: 8, topic: 'Nhân tố tiến hóa', prompt: 'Nhân tố tiến hóa nào có khả năng làm thay đổi tần số alen theo một **hướng xác định**?', opts: ['Chọn lọc tự nhiên', 'Đột biến', 'Phiêu bạt di truyền', 'Giao phối không ngẫu nhiên'], ans: 'A', sol: 'Chỉ có **Chọn lọc tự nhiên** quy định chiều hướng tiến hóa thích nghi.' },
      { order: 9, topic: 'Cơ quan tương đồng', prompt: 'Chi trước của mèo, cánh dơi và tay người có cấu trúc xương giống nhau do cùng nguồn gốc gọi là:', opts: ['Cơ quan tương đồng', 'Cơ quan tương tự', 'Cơ quan thoái hóa', 'Biến dị thường biến'], ans: 'A', sol: 'Cùng nguồn gốc phôi sinh, thực hiện chức năng khác nhau $\\implies$ Cơ quan tương đồng (tiến hóa phân li).' },
      { order: 10, topic: 'Mối quan hệ sinh thái', prompt: 'Mối quan hệ giữa vi khuẩn *Rhizobium* sống trong nốt sần rễ cây họ Đậu là:', opts: ['Cộng sinh (hai bên cùng có lợi và gắn bó chặt chẽ)', 'Kí sinh', 'Cạnh tranh', 'Ức chế – cảm nhiễm'], ans: 'A', sol: 'Vi khuẩn cố định đạm cho cây, cây cung cấp chất hữu cơ cho vi khuẩn $\\implies$ Cộng sinh.' },
      { order: 11, topic: 'Chuỗi & Lưới thức ăn', prompt: 'Trong hệ sinh thái rừng ngập mặn Cần Giờ, cây Đước đóng vai trò là:', opts: ['Sinh vật sản xuất', 'Sinh vật tiêu thụ bậc 1', 'Sinh vật tiêu thụ bậc 2', 'Sinh vật phân giải'], ans: 'A', sol: 'Thực vật quang hợp tổng hợp chất hữu cơ từ năng lượng mặt trời là sinh vật sản xuất.' },
      { order: 12, topic: 'Diễn thế sinh thái', prompt: 'Diễn thế khởi đầu từ một môi trường chưa có sinh vật (VD: đảo núi lửa mới hình thành) là:', opts: ['Diễn thế nguyên sinh', 'Diễn thế thứ sinh', 'Diễn thế phân hủy', 'Cân bằng sinh học'], ans: 'A', sol: 'Khởi đầu từ môi trường trống trơn chưa có sinh vật $\\implies$ diễn thế nguyên sinh.' },
    ]),
    ...makeTfs(SINH12_HCM_ID, 'Phần II · Đúng/Sai lũy tiến Sinh học 12', [
      {
        order: 13, topic: 'Cơ chế nhân đôi DNA', prompt: 'Xét quá trình tái bản (nhân đôi) của một phân tử DNA mạch kép ở sinh vật nhân sơ:',
        stmts: ['Enzyme DNA polymerase tổng hợp mạch mới luôn theo chiều $5\' \\to 3\'$.', 'Quá trình diễn ra theo nguyên tắc bổ sung và nguyên tắc bán bảo toàn.', 'Cả hai mạch mới đều được tổng hợp liên tục.', 'Sau 3 lần nhân đôi liên tiếp từ 1 DNA ban đầu tạo ra $8$ phân tử DNA con.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Chỉ 1 mạch tổng hợp liên tục, mạch còn lại tổng hợp gián đoạn tạo các đoạn Okazaki!',
      },
      {
        order: 14, topic: 'Phả hệ người (Bệnh lặn NST thường)', prompt: 'Một cặp vợ chồng đều không bị bệnh bạch tạng (gen lặn $a$ trên NST thường) sinh con đầu lòng bị bệnh bạch tạng ($aa$).',
        stmts: ['Kiểu gen của cả bố và mẹ đều chắc chắn là dị hợp $Aa$.', 'Xác suất sinh đứa con thứ hai bị bệnh bạch tạng là $25\\%$.', 'Xác suất sinh đứa con thứ hai là **con gái không bị bệnh** là $37{,}5\\%$.', 'Nếu con thứ hai bình thường, xác suất mang alen bệnh ($Aa$) là $50\\%$.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Bẫy phả hệ kinh điển! Trong nhóm bình thường ($1AA : 2Aa$), xác suất dị hợp $Aa$ là $\\dfrac{2}{3} \\approx 66{,}7\\%$, KHÔNG phải $50\\%$!',
      },
      {
        order: 15, topic: 'Liên kết & Hoán vị gen', prompt: 'Phép lai phân tích cơ thể dị hợp 2 cặp gen $\\dfrac{AB}{ab} \\times \\dfrac{ab}{ab}$ có tần số hoán vị gen $f = 20\\%$.',
        stmts: ['Cơ thể $\\dfrac{AB}{ab}$ tạo 4 loại giao tử với tỉ lệ $40\\%\\underline{AB} : 40\\%\\underline{ab} : 10\\%\\underline{Ab} : 10\\%\\underline{aB}$.', 'Tỉ lệ kiểu hình lặn về cả hai tính trạng ($\\frac{ab}{ab}$) ở đời con là $40\\%$.', 'Tỉ lệ kiểu hình mang 2 tính trạng trội là $10\\%$.', 'Tổng tỉ lệ hai nhóm kiểu hình hoán vị là $20\\%$.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Kiểu hình 2 trội ứng với giao tử liên kết $\\underline{AB} = 40\\%$!',
      },
      {
        order: 16, topic: 'Hiệu suất sinh thái', prompt: 'Trong một chuỗi thức ăn đồng cỏ: Cỏ $\\to$ Châu chấu $\\to$ Ếch $\\to$ Rắn. Biết năng lượng ở Cỏ là $10^6\\text{ kcal}$, hiệu suất sinh thái qua mỗi bậc dinh dưỡng là $10\\%$.',
        stmts: ['Châu chấu thuộc bậc dinh dưỡng cấp 2 (sinh vật tiêu thụ bậc 1).', 'Năng lượng tích lũy ở Ếch là $10^4\\text{ kcal}$.', 'Năng lượng tích lũy ở Rắn là $10^3\\text{ kcal}$.', 'Phần lớn năng lượng (~90%) bị mất đi qua hô hấp, tỏa nhiệt và chất thải.'],
        ans: [true, true, true, true],
        sol: 'Cả 4 ý đều ĐÚNG! Cỏ ($10^6$) $\\to$ Châu chấu ($10^5$) $\\to$ Ếch ($10^4$) $\\to$ Rắn ($10^3$).',
      },
    ]),
    ...makeShorts(SINH12_HCM_ID, 'Phần III · Trả lời ngắn Sinh học 12', 0.5, [
      { order: 17, topic: 'Số liên kết Hydrogen', prompt: 'Một gen có $A = 600$ và $G = 900$. Tính tổng số liên kết hydrogen của gen ($H = 2A + 3G$).', accepted: ['3900'], num: 3900, sol: '$H = 2(600) + 3(900) = 1200 + 2700 = 3900$.' },
      { order: 18, topic: 'Hardy–Weinberg', prompt: 'Trong quần thể cân bằng di truyền có tỉ lệ người bị bệnh lặn ($aa$) là $4\\%$ ($0{,}04$). Tần số người mang gen bệnh nhưng bình thường ($Aa$) bằng bao nhiêu **%**?', accepted: ['32'], num: 32, unit: '%', sol: '$q = \\sqrt{0{,}04} = 0{,}2 \\implies p = 0{,}8 \\implies 2pq = 2(0{,}8)(0{,}2) = 0{,}32 = 32\\%$.' },
      { order: 19, topic: 'Số kiểu gen tối đa', prompt: 'Một gen trên NST thường có $3$ alen. Quần thể có tối đa bao nhiêu kiểu gen khác nhau về gen này?', accepted: ['6'], num: 6, sol: 'Số kiểu gen $= \\dfrac{n(n+1)}{2} = \\dfrac{3\\cdot 4}{2} = 6$.' },
      { order: 20, topic: 'Tự thụ phấn', prompt: 'Quần thể ban đầu $100\\%\\,Aa$ tự thụ phấn liên tiếp qua $2$ thế hệ ($F_2$). Tỉ lệ cá thể dị hợp $Aa$ còn lại bằng bao nhiêu **%**?', accepted: ['25'], num: 25, unit: '%', sol: '$Aa = \\left(\\dfrac{1}{2}\\right)^2 = 0{,}25 = 25\\%$.' },
      { order: 21, topic: 'Bản đồ di truyền', prompt: 'Khoảng cách giữa gen $A$ và $B$ là $15\\text{ cM}$, giữa $B$ và $C$ là $25\\text{ cM}$, giữa $A$ và $C$ là $40\\text{ cM}$. Khoảng cách từ $A$ đến $C$ gấp mấy lần $A$ đến $B$ (làm tròn 2 chữ số)?', accepted: ['2.67', '2,67'], num: 2.67, sol: '$40 / 15 = 8/3 \\approx 2{,}67$.' },
      { order: 22, topic: 'Tỉ lệ lai phân li độc lập', prompt: 'Phép lai $AaBbDd \\times AaBbDd$ cho đời con có tối đa bao nhiêu loại kiểu gen khác nhau?', accepted: ['27'], num: 27, sol: 'Mỗi cặp $Aa\\times Aa$ tạo 3 kiểu gen $\\implies 3^3 = 27$ kiểu gen.' },
    ]),
  ],
}

// =========================================================================
// 14. TIẾNG ANH 12 · ĐỀ TN THPT 2025–2026 FORM MỚI BỘ GD-ĐT (20 CÂU · 50P)
// =========================================================================
const EN12_MOI_ID = 'exam-tieng-anh-12-thpt-2025-form-moi'
const TIENG_ANH_12_FORM_MOI: ExamDefinition = {
  id: EN12_MOI_ID,
  slug: 'tieng-anh-12-thpt-2025-form-moi',
  title: 'Tiếng Anh 12 · Đề TN THPT 2025–2026 Form Mới Bộ GD-ĐT (Leaflet · Ordering · Reading)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'TIENG_ANH_THPT',
  schoolYear: '2025-2026',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Tiếng Anh 12 · Form Mới 2025', 'Leaflet Cloze · Ordering', 'Chuẩn Bộ GD-ĐT'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Part 1 · Advertisement & Leaflet Cloze (Form mới 2025 · 6 câu)', questionType: 'MCQ', questionCount: 6, totalPoints: 3.0, scoringNote: '0,5đ/câu' },
    { sectionIndex: 2, title: 'Part 2 · Dialogue & Paragraph Arrangement (Form mới 2025 · 4 câu)', questionType: 'MCQ', questionCount: 4, totalPoints: 2.0, scoringNote: '0,5đ/câu' },
    { sectionIndex: 3, title: 'Part 3 · Reading Comprehension & Academic Cloze (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 5.0, scoringNote: '0,5đ/câu' },
  ],
  questions: [
    ...makeMcqs(EN12_MOI_ID, 'Part 1 · Leaflet Cloze (Form mới 2025)', 0.5, [
      {
        order: 1, topic: 'Leaflet Cloze · Word Form',
        stimulusMd: '**GREEN SAIGON VOLUNTEER WEEKEND 2026**\nJoin hundreds of high school students to make Ho Chi Minh City cleaner and greener! Every Saturday morning, volunteers gather along Nhieu Loc Canal to collect **(1) ______** waste and plant native trees. We provide gloves, reusable bags, and **(2) ______** workshops on composting. Don\'t forget to **(3) ______** your reusable water bottle instead of single-use plastic!',
        prompt: 'Choose the best word for blank **(1)**: "collect ______ waste"',
        opts: ['recyclable', 'recycle', 'recycling', 'recycledly'], ans: 'A',
        sol: 'Trước danh từ `waste` cần tính từ chỉ khả năng tái chế $\\implies$ `recyclable waste`.',
      },
      {
        order: 2, topic: 'Leaflet Cloze · Collocation',
        prompt: 'Choose the best phrase for blank **(2)**: "and ______ workshops on composting"',
        opts: ['hands-on practical', 'practical hands-on', 'handing-on practical', 'practically hands-on'], ans: 'B',
        sol: 'Trật tự tính từ tự nhiên trong tờ rơi: `practical hands-on workshops` (buổi thực hành thiết thực).',
      },
      {
        order: 3, topic: 'Leaflet Cloze · Phrasal Verb',
        prompt: 'Choose the best verb for blank **(3)**: "Don\'t forget to ______ your reusable water bottle"',
        opts: ['bring along', 'give up', 'put off', 'turn down'], ans: 'A',
        sol: '`bring along` = mang theo bên mình.',
      },
      {
        order: 4, topic: 'Announcement · Reduced Relative',
        stimulusMd: '**AI & CAREER ORIENTATION FAIR FOR GRADE 12**\nThe seminar **(4) ______** by Ho Chi Minh City University of Technology will introduce emerging careers in Data Science and Robotics. Students **(5) ______** to attend must register before Friday **(6) ______** limited seating.',
        prompt: 'Choose the best option for blank **(4)**: "The seminar ______ by HCMUT"',
        opts: ['hosting', 'hosted', 'which hosted', 'was hosted'], ans: 'B',
        sol: 'Rút gọn mệnh đề quan hệ bị động (`which is hosted by...`) $\\implies$ quá khứ phân từ `hosted`.',
      },
      {
        order: 5, topic: 'Announcement · Active Participle',
        prompt: 'Choose the best option for blank **(5)**: "Students ______ to attend"',
        opts: ['wishing', 'wished', 'wish', 'are wishing'], ans: 'A',
        sol: 'Rút gọn mệnh đề quan hệ chủ động (`who wish to attend`) $\\implies$ `wishing`.',
      },
      {
        order: 6, topic: 'Announcement · Prepositional Phrase',
        prompt: 'Choose the best option for blank **(6)**: "register before Friday ______ limited seating."',
        opts: ['due to', 'despite', 'in addition to', 'instead of'], ans: 'A',
        sol: '`due to + N` = bởi vì (chỗ ngồi có hạn).',
      },
    ]),
    ...makeMcqs(EN12_MOI_ID, 'Part 2 · Sentence & Paragraph Arrangement (Form mới 2025)', 0.5, [
      {
        order: 7, sectionIndex: 2, topic: 'Dialogue Ordering',
        prompt: 'Arrange the conversation into the most logical order:\n- **a.** Minh: That sounds awesome! I\'ll bring my practice tests too.\n- **b.** Lan: Hi Minh, are you free this Sunday morning to review for the V-ACT exam?\n- **c.** Minh: Yes, I\'d love to! Let\'s meet at the city library at 8 a.m.',
        opts: ['b – c – a', 'a – b – c', 'c – b – a', 'b – a – c'], ans: 'A',
        sol: 'b (Lan rủ học nhóm) $\\to$ c (Minh đồng ý & hẹn giờ) $\\to$ a (phản hồi chốt lịch).',
      },
      {
        order: 8, sectionIndex: 2, topic: 'Letter Ordering',
        prompt: 'Arrange the email sentences logically:\n- **a.** First, thank you for sending me the study timetable for Grade 12.\n- **b.** Best wishes, Bin.\n- **c.** Dear Mr. Hip,\n- **d.** Following your advice, my Math mock test score jumped from 7.5 to 9.0.',
        opts: ['c – a – d – b', 'c – d – a – b', 'a – c – d – b', 'c – a – b – d'], ans: 'A',
        sol: 'Thứ tự thư chuẩn: Chào (`c`) $\\to$ Cảm ơn (`a`) $\\to$ Kết quả cụ thể (`d`) $\\to$ Kết thư (`b`).',
      },
      {
        order: 9, sectionIndex: 2, topic: 'Paragraph Ordering (AI in Education)',
        prompt: 'Arrange the paragraph logically:\n- **a.** However, relying on AI blindly without understanding the steps can weaken critical thinking.\n- **b.** Artificial intelligence has rapidly transformed how students prepare for university entrance exams.\n- **c.** Therefore, learners should treat AI as a personal tutor rather than a shortcut.\n- **d.** For example, smart platforms can analyze error patterns and explain formulas instantly.',
        opts: ['b – d – a – c', 'b – a – d – c', 'd – b – a – c', 'b – c – d – a'], ans: 'A',
        sol: 'Câu chủ đề (`b`) $\\to$ Ví dụ tích cực (`d: For example`) $\\to$ Phản biện (`a: However`) $\\to$ Kết luận (`c: Therefore`).',
      },
      {
        order: 10, sectionIndex: 2, topic: 'Paragraph Ordering (Urban Metro)',
        prompt: 'Arrange the sentences about Metro Line 1:\n- **a.** Consequently, daily commuters save up to 40 minutes compared to driving in rush hour.\n- **b.** Ho Chi Minh City\'s Metro Line 1 marks a historic milestone in public transport.\n- **c.** Connecting Ben Thanh to Suoi Tien, the electric train runs smoothly every few minutes.',
        opts: ['b – c – a', 'c – b – a', 'a – b – c', 'b – a – c'], ans: 'A',
        sol: 'Giới thiệu chung (`b`) $\\to$ Mô tả hoạt động (`c`) $\\to$ Hệ quả tích cực (`a: Consequently`).',
      },
    ]),
    ...makeMcqs(EN12_MOI_ID, 'Part 3 · Reading Comprehension & Academic Cloze', 0.5, [
      {
        order: 11, sectionIndex: 3, topic: 'Reading · Main Idea',
        stimulusMd: '**PASSAGE:** Deep work — the ability to focus without distraction on a cognitively demanding task — is becoming increasingly rare yet more valuable in the digital age. Research shows that every time a student checks a phone notification during study sessions, it takes an average of **23 minutes** to regain full concentration. This phenomenon, known as *"attention residue"*, explains why studying for three hours while scrolling short videos yields far worse results than 45 minutes of uninterrupted focus. Top exam scorers often adopt the **Pomodoro method** paired with phone-free study zones to protect their cognitive stamina.',
        prompt: 'What is the main idea of the passage?',
        opts: ['Uninterrupted focus is far more effective than distracted multitasking while studying.', 'Students should study for at least three hours every night.', 'Smartphones should be banned completely from all schools.', 'The Pomodoro method takes 23 minutes to learn.'], ans: 'A',
        sol: 'Đoạn văn nhấn mạnh giá trị của tập trung sâu (`deep work`) so với việc vừa học vừa xem điện thoại bị phân tâm.',
      },
      { order: 12, sectionIndex: 3, topic: 'Reading · Detail', prompt: 'According to the passage, how long does it take on average to regain full focus after checking a notification?', opts: ['23 minutes', '45 minutes', '3 hours', '5 minutes'], ans: 'A', sol: 'Trích trực tiếp: `an average of 23 minutes to regain full concentration`.' },
      { order: 13, sectionIndex: 3, topic: 'Reading · Vocabulary in Context', prompt: 'The word **"yields"** in the passage is closest in meaning to:', opts: ['produces', 'destroys', 'prevents', 'delays'], ans: 'A', sol: '`yields worse results` = tạo ra / mang lại (`produces`) kết quả tệ hơn.' },
      { order: 14, sectionIndex: 3, topic: 'Reading · Inference', prompt: 'What can be inferred about *"attention residue"*?', opts: ['Part of a student\'s brain stays stuck on the previous distraction even after returning to books.', 'It helps students memorize two subjects simultaneously.', 'It only affects university professors.', 'It disappears immediately when you lock the phone screen.'], ans: 'A', sol: 'Tàn dư chú ý khiến não vẫn bám theo thông báo cũ dù mắt đã quay về sách.' },
      { order: 15, sectionIndex: 3, topic: 'Reading · Antonym', prompt: 'The word **"rare"** in the first sentence is OPPOSITE in meaning to:', opts: ['common', 'valuable', 'scarce', 'unique'], ans: 'A', sol: 'Trái nghĩa với `rare` (hiếm) là `common` (phổ biến).' },
      { order: 16, sectionIndex: 3, topic: 'Academic Cloze · Structure', prompt: 'Not only ______ the Metro reduce traffic congestion, but it also cuts carbon emissions.', opts: ['does', 'is', 'has', 'did'], ans: 'A', sol: 'Đảo ngữ `Not only + trợ động từ (does) + S + V nguyên mẫu`.' },
      { order: 17, sectionIndex: 3, topic: 'Academic Cloze · Collocation', prompt: 'Students need to ______ a balance between academic pressure and mental well-being.', opts: ['strike', 'do', 'say', 'take'], ans: 'A', sol: 'Collocation chuẩn B2–C1: `strike a balance` (tìm được sự cân bằng).' },
      { order: 18, sectionIndex: 3, topic: 'Academic Cloze · Subjunctive', prompt: 'The principal recommended that every candidate ______ at the exam hall 30 minutes early.', opts: ['arrive', 'arrives', 'arrived', 'arriving'], ans: 'A', sol: 'Thức giả định: `recommend that + S + (should) + V nguyên mẫu` $\\implies$ `arrive`.' },
      { order: 19, sectionIndex: 3, topic: 'Academic Cloze · Idiom', prompt: 'Passing the entrance exam with flying colors was a ______ for her family.', opts: ['source of pride', 'piece of cake', 'drop in the ocean', 'storm in a teacup'], ans: 'A', sol: '`a source of pride` = niềm tự hào.' },
      { order: 20, sectionIndex: 3, topic: 'Academic Cloze · Inversion', prompt: 'Had he checked the domain condition $x > 0$ carefully, he ______ 0.5 points.', opts: ['wouldn\'t have lost', 'won\'t lose', 'wouldn\'t lose', 'didn\'t lose'], ans: 'A', sol: 'Đảo ngữ Điều kiện loại 3 (`Had + S + V3, S + wouldn\'t have + V3`).' },
    ]),
  ],
}

// =========================================================================
// 15. NGỮ VĂN 12 · ĐỀ THI THỬ TN THPT 2026 (NGỮ LIỆU NGOÀI SGK · 120P)
// =========================================================================
const VAN12_2026_ID = 'exam-ngu-van-12-thpt-2026'
const NGU_VAN_12_THPT_2026: ExamDefinition = {
  id: VAN12_2026_ID,
  slug: 'ngu-van-12-thpt-2026',
  title: 'Ngữ Văn 12 · Đề Thi Thử TN THPT 2026 Chuẩn GDPT 2018 (Ngữ liệu ngoài SGK · 120p)',
  preset: 'THPT_2027',
  grade: 12,
  subjectCode: 'NGU_VAN_THPT',
  schoolYear: '2025-2026',
  durationMinutes: 120,
  totalScore: 10,
  hcmContextTags: ['Ngữ văn 12 · THPT 2026', 'Đọc hiểu 4đ · Viết 6đ', 'Ngữ liệu ngoài SGK'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Đọc hiểu văn bản ngoài SGK (4,0đ)', questionType: 'ESSAY', questionCount: 1, totalPoints: 4.0, scoringNote: '5 câu hỏi theo 3 mức độ' },
    { sectionIndex: 2, title: 'Phần II · Viết (Đoạn NLVH 200 chữ 2,0đ + Bài NLXH 600 chữ 4,0đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 6.0, scoringNote: 'Chấm Rubric AI' },
  ],
  questions: [
    {
      id: `${VAN12_2026_ID}-q1`, examId: VAN12_2026_ID, sectionIndex: 1, sectionLabel: 'Phần I · Đọc hiểu 5 câu (4,0đ)', questionOrder: 1,
      questionType: 'ESSAY', essayKind: 'LITERATURE_PARAGRAPH', cognitiveLevel: 'HIEU', topicTag: 'Đọc hiểu Văn 12 GDPT 2018',
      stimulusMd: '*"Không ai trưởng thành bằng những con đường trải sẵn hoa hồng. Chính những lần vấp ngã và dám đứng dậy tự đối thoại với sai lầm của mình mới tạo nên bản lĩnh không gì lay chuyển được ở tuổi đôi mươi. Người trẻ có thể chậm một nhịp so với đám đông, nhưng tuyệt đối đừng đánh mất chiếc la bàn bên trong trái tim mình."*',
      promptMd: '1) Xác định thao tác lập luận chính trong đoạn trích. (0,5đ)\n2) Theo tác giả, điều gì tạo nên "bản lĩnh không gì lay chuyển được ở tuổi đôi mươi"? (0,5đ)\n3) Phân tích hiệu quả nghệ thuật của hình ảnh ẩn dụ *"chiếc la bàn bên trong trái tim mình"*. (1,0đ)\n4) Anh/chị có đồng tình với quan điểm *"có thể chậm một nhịp so với đám đông"* không? Vì sao? (1,0đ)\n5) Rút ra một thông điệp có ý nghĩa nhất với bản thân anh/chị trước ngưỡng cửa tuổi 18. (1,0đ)',
      correctAnswer: { sampleAnswerMd: '1) Bình luận / Giải thích. 2) Những lần vấp ngã và dám đứng dậy tự đối thoại với sai lầm. 3) Ẩn dụ chỉ lí tưởng sống, giá trị cốt lõi và định hướng đạo đức giúp người trẻ không lạc lối giữa áp lực đồng trang lứa. 4) Đồng tình có phân tích 2 mặt (chậm để vững vàng, không chạy theo trào lưu mù quáng, nhưng không đồng nghĩa với trì trệ).', allowHandwrittenImage: false },
      maxScore: 4.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 4.0 },
      rubric: [
        { id: 'r1', label: 'Câu 1–2 Nhận biết ngữ liệu', maxScore: 1.0, description: 'Xác định đúng thao tác lập luận và chi tiết.' },
        { id: 'r2', label: 'Câu 3 Phân tích ẩn dụ', maxScore: 1.0, description: 'Đủ 2 lớp nghĩa gợi hình và gợi nghĩa.' },
        { id: 'r3', label: 'Câu 4–5 Quan điểm & Thông điệp', maxScore: 2.0, description: 'Lập luận sắc sảo, sâu sắc.' },
      ],
      solutionMd: 'Mẹo Thầy Hịp Đọc hiểu 4/4 điểm: Câu 1–2 trả lời ngắn gọn đúng từ khóa; Câu 3 phân tích đủ 2 lớp (gợi hình + gợi nghĩa); Câu 4–5 viết 4–5 dòng có chiều sâu tư duy.',
    },
    {
      id: `${VAN12_2026_ID}-q2`, examId: VAN12_2026_ID, sectionIndex: 2, sectionLabel: 'Phần II · Câu 1 Đoạn văn NLVH 200 chữ (2,0đ)', questionOrder: 2,
      questionType: 'ESSAY', essayKind: 'LITERATURE_PARAGRAPH', cognitiveLevel: 'VAN_DUNG', topicTag: 'Đoạn NLVH 200 chữ',
      promptMd: 'Viết đoạn văn nghị luận (khoảng 200 chữ) phân tích sắc thái giọng điệu và sức thuyết phục của ngôn ngữ chính luận trong đoạn trích ở phần Đọc hiểu.',
      correctAnswer: { sampleAnswerMd: 'Chỉ rõ giọng điệu chân thành, giàu tính triết lí kết hợp hình ảnh ẩn dụ (“hoa hồng”, “chiếc la bàn”) giúp lí lẽ khô khan trở nên giàu cảm xúc và dễ chạm tới tâm lí người trẻ.', minWords: 160, maxWords: 260, allowHandwrittenImage: false },
      maxScore: 2.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
      rubric: [
        { id: 'r1', label: 'Hình thức 1 đoạn ~200 chữ', maxScore: 0.5, description: 'Đúng dung lượng, không xuống dòng.' },
        { id: 'r2', label: 'Phân tích giọng điệu & hình ảnh', maxScore: 1.5, description: 'Trích đúng ngữ liệu và đánh giá sắc thái biểu cảm.' },
      ],
      solutionMd: 'Đảm bảo đúng 1 đoạn văn duy nhất (~200 chữ), trích dẫn ngắn gọn từ ngữ trong đoạn trích để phân tích.',
    },
    {
      id: `${VAN12_2026_ID}-q3`, examId: VAN12_2026_ID, sectionIndex: 2, sectionLabel: 'Phần II · Câu 2 Bài văn NLXH 600 chữ (4,0đ)', questionOrder: 3,
      questionType: 'ESSAY', essayKind: 'LITERATURE_ESSAY', cognitiveLevel: 'VAN_DUNG', topicTag: 'Bài NLXH 600 chữ',
      promptMd: 'Từ góc nhìn của người trẻ trước ngưỡng cửa trưởng thành, hãy viết một bài văn nghị luận (khoảng 600 chữ) trình bày suy nghĩ về chủ đề: **Giữ vững bản sắc cá nhân giữa áp lực đồng trang lứa (Peer Pressure) trong kỉ nguyên AI.**',
      correctAnswer: { sampleAnswerMd: 'Giải thích áp lực đồng trang lứa & bản sắc cá nhân → Phân tích biểu hiện + nguyên nhân (mạng xã hội, so sánh thành tích) → Ý nghĩa của bản sắc cá nhân trong kỷ nguyên AI (AI sao chép được tri thức chung nhưng không sao chép được trải nghiệm & nhân cách độc bản) → Phản biện (bản sắc ≠ bảo thủ) → Bài học nhận thức & hành động.', minWords: 500, maxWords: 750, allowHandwrittenImage: false },
      maxScore: 4.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 4.0 },
      rubric: [
        { id: 'r1', label: 'Giải thích & Bối cảnh Peer Pressure', maxScore: 1.0, description: 'Làm rõ bản chất áp lực đồng trang lứa.' },
        { id: 'r2', label: 'Luận điểm bản sắc cá nhân thời AI', maxScore: 2.0, description: 'Phân tích sắc bén kèm dẫn chứng cập nhật.' },
        { id: 'r3', label: 'Phản biện & Bài học hành động', maxScore: 1.0, description: 'Tư duy cân bằng, diễn đạt sáng tạo.' },
      ],
      solutionMd: 'Bài văn đạt band 8.5–9.5 cần kết nối sâu sắc chủ đề Peer Pressure với kỷ nguyên AI (con người thắng máy móc ở cảm xúc thật, bản lĩnh sáng tạo và đạo đức nghề nghiệp).',
    },
  ],
}

// =========================================================================
// 16. HÓA HỌC 10 · CẤU TẠO NGUYÊN TỬ, LIÊN KẾT & OXI HÓA–KHỬ (16 CÂU)
// =========================================================================
const HOA10_ID = 'exam-hoa-hoc-10-cv7991'
const HOA_HOC_10_EXAM: ExamDefinition = {
  id: HOA10_ID,
  slug: 'hoa-hoc-10-tong-hop-cv7991',
  title: 'Hóa Học Lớp 10 · Đề Tổng Hợp Nguyên Tử, Liên Kết & Oxi Hóa – Khử (16 câu · 50p)',
  preset: 'PERIODIC_7991',
  grade: 10,
  subjectCode: 'HOA_HOC_THPT',
  schoolYear: '2026-2027',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Hóa học 10 · CV 7991', 'Cấu hình e · Oxi hóa–khử · Enthalpy', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1 (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 4.0, scoringNote: '0,4đ/câu' },
    { sectionIndex: 2, title: 'Phần II · Đúng/Sai lũy tiến (3 câu)', questionType: 'TRUE_FALSE', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
    { sectionIndex: 3, title: 'Phần III · Trả lời ngắn (3 câu)', questionType: 'SHORT_ANSWER', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
  ],
  questions: [
    ...makeMcqs(HOA10_ID, 'Phần I · Hóa học 10 Trắc nghiệm', 0.4, [
      { order: 1, topic: 'Hạt cơ bản nguyên tử', prompt: 'Nguyên tử $^{23}_{11}\\text{Na}$ có tổng số hạt proton, neutron, electron lần lượt là:', opts: ['$11,\\; 12,\\; 11$', '$11,\\; 23,\\; 11$', '$12,\\; 11,\\; 12$', '$11,\\; 11,\\; 12$'], ans: 'A', sol: '$p = e = Z = 11$; $n = A - Z = 23 - 11 = 12$.' },
      { order: 2, topic: 'Cấu hình electron', prompt: 'Cấu hình electron lớp ngoài cùng của nguyên tố Chlorine ($Z = 17$) là:', opts: ['$3s^2 3p^5$', '$3s^2 3p^3$', '$2s^2 2p^5$', '$3s^2 3p^6$'], ans: 'A', sol: '$1s^2 2s^2 2p^6 3s^2 3p^5$ (nhóm VIIA, chu kì 3).' },
      { order: 3, topic: 'Liên kết hóa học', prompt: 'Phân tử nào sau đây có **liên kết ion**?', opts: ['$\\text{NaCl}$', '$\\text{H}_2\\text{O}$', '$\\text{CO}_2$', '$\\text{N}_2$'], ans: 'A', sol: 'Giữa kim loại điển hình $\\text{Na}$ và phi kim điển hình $\\text{Cl}$ ($\\Delta\\chi > 1{,}7$) là liên kết ion.' },
      { order: 4, topic: 'Liên kết Hydrogen', prompt: 'Nước ($\\text{H}_2\\text{O}$) có nhiệt độ sôi ($100^\\circ\\text{C}$) cao bất thường so với $\\text{H}_2\\text{S}$ ($-60^\\circ\\text{C}$) là nhờ:', opts: ['Liên kết hydrogen giữa các phân tử nước', 'Khối lượng phân tử nước lớn hơn', 'Liên kết ion trong phân tử nước', 'Tương tác van der Waals yếu'], ans: 'A', sol: 'Độ âm điện lớn của O tạo liên kết hydrogen liên phân tử bền.' },
      { order: 5, topic: 'Số oxi hóa', prompt: 'Số oxi hóa của Manganese ($\\text{Mn}$) trong hợp chất $\\text{KMnO}_4$ là:', opts: ['$+7$', '$+6$', '$+4$', '$+2$'], ans: 'A', sol: '$+1 + x + 4(-2) = 0 \\implies x = +7$.' },
      { order: 6, topic: 'Phản ứng Oxi hóa – Khử', prompt: 'Trong phản ứng $\\text{Zn} + 2\\text{HCl} \\to \\text{ZnCl}_2 + \\text{H}_2$, chất đóng vai trò **chất khử** là:', opts: ['$\\text{Zn}$', '$\\text{HCl}$', '$\\text{ZnCl}_2$', '$\\text{H}_2$'], ans: 'A', sol: '“Khử cho – O nhận”: $\\text{Zn}^0 \\to \\text{Zn}^{+2} + 2e$ (nhường e) là chất khử.' },
      { order: 7, topic: 'Biến thiên Enthalpy', prompt: 'Phản ứng hóa học có $\\Delta_r H^\\circ_{298} < 0$ là phản ứng:', opts: ['Tỏa nhiệt', 'Thu nhiệt', 'Không trao đổi nhiệt', 'Chỉ xảy ra khi đun nóng'], ans: 'A', sol: '$\\Delta_r H^\\circ < 0$: hệ giải phóng nhiệt ra môi trường (tỏa nhiệt).' },
      { order: 8, topic: 'Tốc độ phản ứng', prompt: 'Yếu tố nào sau đây **không** làm thay đổi tốc độ phản ứng hóa học?', opts: ['Màu sắc của bình thủy tinh', 'Nhiệt độ', 'Nồng độ chất phản ứng', 'Chất xúc tác'], ans: 'A', sol: '5 yếu tố ảnh hưởng tốc độ: Nồng độ, Áp suất (khí), Nhiệt độ, Diện tích bề mặt, Chất xúc tác.' },
      { order: 9, topic: 'Nhóm Halogen (VIIA)', prompt: 'Đơn chất halogen nào ở điều kiện thường tồn tại ở thể **lỏng** màu nâu đỏ?', opts: ['Bromine ($\\text{Br}_2$)', 'Fluorine ($\\text{F}_2$)', 'Chlorine ($\\text{Cl}_2$)', 'Iodine ($\\text{I}_2$)'], ans: 'A', sol: '$\\text{F}_2, \\text{Cl}_2$ (khí) — $\\text{Br}_2$ (lỏng nâu đỏ) — $\\text{I}_2$ (rắn tím đen).' },
      { order: 10, topic: 'Nhận biết ion Halide', prompt: 'Thuốc thử nhận biết ion $\\text{Cl}^-, \\text{Br}^-, \\text{I}^-$ trong dung dịch (tạo kết tủa trắng, vàng nhạt, vàng đậm) là:', opts: ['Dung dịch $\\text{AgNO}_3$', 'Quỳ tím', 'Dung dịch $\\text{BaCl}_2$', 'Dung dịch $\\text{NaOH}$'], ans: 'A', sol: '$\\text{AgCl}$ trắng, $\\text{AgBr}$ vàng nhạt, $\\text{AgI}$ vàng đậm.' },
    ]),
    ...makeTfs(HOA10_ID, 'Phần II · Đúng/Sai lũy tiến Hóa học 10', [
      {
        order: 11, topic: 'Bảng tuần hoàn', prompt: 'Cho hai nguyên tố $X$ ($Z = 11$, Na) và $Y$ ($Z = 12$, Mg) thuộc cùng chu kì 3.',
        stmts: ['Cả hai nguyên tố đều là kim loại nhẹ.', 'Bán kính nguyên tử của $X$ lớn hơn của $Y$.', 'Tính kim loại của $Y$ mạnh hơn của $X$.', 'Hydroxide $\\text{NaOH}$ có tính base mạnh hơn $\\text{Mg(OH)}_2$.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Trong cùng chu kì từ trái sang phải, tính kim loại **giảm dần** ($\\text{Na} > \\text{Mg}$).',
      },
      {
        order: 12, topic: 'Enthalpy đốt cháy Methane', prompt: 'Phản ứng đốt cháy khí gas methane: $\\text{CH}_4(g) + 2\\text{O}_2(g) \\to \\text{CO}_2(g) + 2\\text{H}_2\\text{O}(l)$ có $\\Delta_r H^\\circ_{298} = -890\\text{ kJ}$.',
        stmts: ['Đây là phản ứng tỏa nhiệt mạnh.', 'Đốt cháy $2\\text{ mol}$ $\\text{CH}_4$ giải phóng $1780\\text{ kJ}$ nhiệt lượng.', 'Tổng năng lượng các chất sản phẩm cao hơn chất đầu.', 'Phản ứng này ứng dụng làm nhiên liệu đun nấu dân dụng.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Phản ứng tỏa nhiệt có năng lượng sản phẩm **thấp hơn** chất tham gia.',
      },
      {
        order: 13, topic: 'Hệ số nhiệt độ Van\'t Hoff', prompt: 'Một phản ứng có hệ số nhiệt độ Van\'t Hoff $\\gamma = 2$. Khi tăng nhiệt độ từ $20^\\circ\\text{C}$ lên $50^\\circ\\text{C}$:',
        stmts: ['Độ tăng nhiệt độ là $\\Delta t = 30^\\circ\\text{C}$.', 'Tốc độ phản ứng tăng lên $2^3 = 8$ lần.', 'Nếu tăng lên $40^\\circ\\text{C}$ thì tốc độ tăng $6$ lần.', 'Tăng nhiệt độ làm tăng số va chạm có hiệu quả giữa các phân tử.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: $v_2/v_1 = 2^{(40-20)/10} = 2^2 = 4$ lần (không phải $6$ lần)!',
      },
    ]),
    ...makeShorts(HOA10_ID, 'Phần III · Trả lời ngắn Hóa học 10', 1.0, [
      { order: 14, topic: 'Nguyên tử khối trung bình', prompt: 'Chlorine có 2 đồng vị $^{35}\\text{Cl}$ ($75\\%$) và $^{37}\\text{Cl}$ ($25\\%$). Tính nguyên tử khối trung bình của $\\text{Cl}$.', accepted: ['35.5', '35,5'], num: 35.5, sol: '$\\overline{A} = \\dfrac{35\\cdot 75 + 37\\cdot 25}{100} = 35{,}5$.' },
      { order: 15, topic: 'Cân bằng Oxi hóa–Khử', prompt: 'Cân bằng phương trình $\\text{Cu} + \\text{HNO}_3 \\to \\text{Cu(NO}_3)_2 + \\text{NO} + \\text{H}_2\\text{O}$ (hệ số nguyên tối giản). Hệ số của $\\text{HNO}_3$ là bao nhiêu?', accepted: ['8'], num: 8, sol: '$3\\text{Cu} + 8\\text{HNO}_3 \\to 3\\text{Cu(NO}_3)_2 + 2\\text{NO} + 4\\text{H}_2\\text{O} \\implies$ hệ số $\\text{HNO}_3 = 8$.' },
      { order: 16, topic: 'Định luật bảo toàn e', prompt: 'Hòa tan $0{,}2\\text{ mol}$ $\\text{Al}$ trong $\\text{HCl}$ dư giải phóng bao nhiêu **mol** khí $\\text{H}_2$?', accepted: ['0.3', '0,3'], num: 0.3, unit: 'mol', sol: '$2n_{\\text{H}_2} = 3n_{\\text{Al}} = 0{,}6 \\implies n_{\\text{H}_2} = 0{,}3\\text{ mol}$.' },
    ]),
  ],
}

// =========================================================================
// 17. VẬT LÍ LỚP 11 · DAO ĐỘNG, SÓNG CƠ & ĐIỆN TRƯỜNG (16 CÂU · 50P)
// =========================================================================
const LY11_ID = 'exam-vat-li-11-cv7991'
const VAT_LI_11_EXAM: ExamDefinition = {
  id: LY11_ID,
  slug: 'vat-li-11-tong-hop-cv7991',
  title: 'Vật Lí Lớp 11 · Đề Tổng Hợp Dao Động Điều Hòa, Sóng & Điện Trường (16 câu · 50p)',
  preset: 'PERIODIC_7991',
  grade: 11,
  subjectCode: 'VAT_LI_THPT',
  schoolYear: '2026-2027',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Vật lí 11 · CV 7991', 'Dao động · Sóng · Tụ điện', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1 (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 4.0, scoringNote: '0,4đ/câu' },
    { sectionIndex: 2, title: 'Phần II · Đúng/Sai lũy tiến (3 câu)', questionType: 'TRUE_FALSE', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
    { sectionIndex: 3, title: 'Phần III · Trả lời ngắn (3 câu)', questionType: 'SHORT_ANSWER', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
  ],
  questions: [
    ...makeMcqs(LY11_ID, 'Phần I · Vật lí 11 Trắc nghiệm', 0.4, [
      { order: 1, topic: 'Dao động điều hòa', prompt: 'Vật dao động điều hòa $x = 6\\cos(4\\pi t + \\frac{\\pi}{3})\\text{ (cm)}$ có biên độ $A$ và chu kì $T$ lần lượt là:', opts: ['$6\\text{ cm};\\; 0{,}5\\text{ s}$', '$6\\text{ cm};\\; 2\\text{ s}$', '$12\\text{ cm};\\; 0{,}5\\text{ s}$', '$6\\text{ cm};\\; 4\\text{ s}$'], ans: 'A', sol: '$A = 6\\text{ cm}$, $T = \\dfrac{2\\pi}{4\\pi} = 0{,}5\\text{ s}$.' },
      { order: 2, topic: 'Tốc độ cực đại', prompt: 'Vật dao động điều hòa với $A = 5\\text{ cm}, \\omega = 10\\text{ rad/s}$ có tốc độ cực đại bằng:', opts: ['$50\\text{ cm/s}$', '$500\\text{ cm/s}$', '$2\\text{ cm/s}$', '$25\\text{ cm/s}$'], ans: 'A', sol: '$v_{\\max} = \\omega A = 50\\text{ cm/s}$.' },
      { order: 3, topic: 'Con lắc lò xo', prompt: 'Tần số góc của con lắc lò xo độ cứng $k$, khối lượng $m$ là:', opts: ['$\\omega = \\sqrt{\\dfrac{k}{m}}$', '$\\omega = \\sqrt{\\dfrac{m}{k}}$', '$\\omega = 2\\pi\\sqrt{\\dfrac{m}{k}}$', '$\\omega = \\dfrac{k}{m}$'], ans: 'A', sol: 'Công thức chuẩn: $\\omega = \\sqrt{k/m}$.' },
      { order: 4, topic: 'Bước sóng', prompt: 'Một sóng cơ truyền với tốc độ $v = 20\\text{ m/s}$ và tần số $f = 40\\text{ Hz}$. Bước sóng $\\lambda$ bằng:', opts: ['$0{,}5\\text{ m}$', '$2\\text{ m}$', '$800\\text{ m}$', '$0{,}25\\text{ m}$'], ans: 'A', sol: '$\\lambda = v/f = 20/40 = 0{,}5\\text{ m}$.' },
      { order: 5, topic: 'Giao thoa Young', prompt: 'Thí nghiệm Young có $a = 1\\text{ mm}, D = 2\\text{ m}, \\lambda = 0{,}6\\,\\mu\\text{m}$. Khoảng vân $i$ bằng:', opts: ['$1{,}2\\text{ mm}$', '$0{,}3\\text{ mm}$', '$2{,}4\\text{ mm}$', '$0{,}6\\text{ mm}$'], ans: 'A', sol: '$i = \\dfrac{\\lambda D}{a} = \\dfrac{0{,}6\\cdot 2}{1} = 1{,}2\\text{ mm}$.' },
      { order: 6, topic: 'Sóng dừng hai đầu cố định', prompt: 'Trên sợi dây dài $l = 60\\text{ cm}$ hai đầu cố định có sóng dừng với $3$ bó sóng. Bước sóng bằng:', opts: ['$40\\text{ cm}$', '$20\\text{ cm}$', '$60\\text{ cm}$', '$30\\text{ cm}$'], ans: 'A', sol: '$l = k\\dfrac{\\lambda}{2} \\implies 60 = 3\\cdot \\dfrac{\\lambda}{2} \\implies \\lambda = 40\\text{ cm}$.' },
      { order: 7, topic: 'Định luật Coulomb', prompt: 'Nếu tăng khoảng cách giữa hai điện tích điểm lên gấp đôi thì lực tương tác tĩnh điện giữa chúng:', opts: ['Giảm đi 4 lần', 'Giảm đi 2 lần', 'Tăng lên 4 lần', 'Không đổi'], ans: 'A', sol: '$F \\propto 1/r^2 \\implies r$ tăng 2 lần thì $F$ giảm $2^2 = 4$ lần.' },
      { order: 8, topic: 'Điện trường đều', prompt: 'Hai bản kim loại song song cách nhau $d = 2\\text{ cm}$ có hiệu điện thế $U = 100\\text{ V}$. Cường độ điện trường đều giữa hai bản là:', opts: ['$5000\\text{ V/m}$', '$50\\text{ V/m}$', '$200\\text{ V/m}$', '$2500\\text{ V/m}$'], ans: 'A', sol: '$E = U/d = 100 / 0{,}02 = 5000\\text{ V/m}$.' },
      { order: 9, topic: 'Tụ điện', prompt: 'Tụ điện có điện dung $C = 10\\,\\mu\\text{F}$ tích điện ở hiệu điện thế $U = 20\\text{ V}$. Điện tích của tụ là:', opts: ['$200\\,\\mu\\text{C}$', '$2\\,\\mu\\text{C}$', '$0{,}5\\,\\mu\\text{C}$', '$2000\\,\\mu\\text{C}$'], ans: 'A', sol: '$Q = CU = 10\\cdot 20 = 200\\,\\mu\\text{C}$.' },
      { order: 10, topic: 'Định luật Ohm toàn mạch', prompt: 'Nguồn điện $\\mathcal{E} = 12\\text{ V}, r = 1\\,\\Omega$ mắc với điện trở ngoài $R = 5\\,\\Omega$. Cường độ dòng điện mạch chính là:', opts: ['$2\\text{ A}$', '$2{,}4\\text{ A}$', '$12\\text{ A}$', '$1{,}5\\text{ A}$'], ans: 'A', sol: '$I = \\dfrac{\\mathcal{E}}{R+r} = \\dfrac{12}{6} = 2\\text{ A}$.' },
    ]),
    ...makeTfs(LY11_ID, 'Phần II · Đúng/Sai lũy tiến Vật lí 11', [
      {
        order: 11, topic: 'Năng lượng dao động', prompt: 'Con lắc lò xo có $k = 100\\text{ N/m}$ dao động điều hòa với biên độ $A = 4\\text{ cm}$.',
        stmts: ['Cơ năng của con lắc là $W = 0{,}08\\text{ J}$.', 'Tại vị trí cân bằng, thế năng bằng $0$ và động năng cực đại bằng $0{,}08\\text{ J}$.', 'Tại li độ $x = 2\\text{ cm}$, thế năng bằng $\\frac{1}{4}$ cơ năng.', 'Nếu tăng biên độ lên gấp đôi thì cơ năng tăng gấp đôi.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: $W = \\frac{1}{2}kA^2 \\implies A$ tăng 2 lần thì cơ năng tăng **4 lần**!',
      },
      {
        order: 12, topic: 'Giao thoa sóng nước', prompt: 'Hai nguồn sóng kết hợp cùng pha $S_1, S_2$ có bước sóng $\\lambda = 4\\text{ cm}$. Xét điểm $M$ cách hai nguồn $d_1 = 18\\text{ cm}, d_2 = 10\\text{ cm}$.',
        stmts: ['Hiệu đường đi là $d_1 - d_2 = 8\\text{ cm}$.', 'Điểm $M$ là một cực đại giao thoa bậc $k = 2$.', 'Trung trực của $S_1 S_2$ là đường cực tiểu giao thoa.', 'Khoảng cách giữa hai cực đại liên tiếp trên đoạn $S_1 S_2$ là $2\\text{ cm}$.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Hai nguồn **cùng pha** nên đường trung trực là cực đại trung tâm ($k = 0$)!',
      },
      {
        order: 13, topic: 'Công của lực điện', prompt: 'Di chuyển điện tích $q = +2\\times 10^{-6}\\text{ C}$ dọc theo đường sức điện trường đều $E = 1000\\text{ V/m}$ đi đoạn đường $d = 5\\text{ cm}$.',
        stmts: ['Công của lực điện là $A = 10^{-4}\\text{ J}$.', 'Hiệu điện thế giữa điểm đầu và điểm cuối là $50\\text{ V}$.', 'Công lực điện phụ thuộc rất mạnh vào hình dạng đường đi cong hay thẳng.', 'Lực điện là lực thế.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Công lực điện **không** phụ thuộc hình dạng đường đi, chỉ phụ thuộc vị trí đầu và cuối!',
      },
    ]),
    ...makeShorts(LY11_ID, 'Phần III · Trả lời ngắn Vật lí 11', 1.0, [
      { order: 14, topic: 'Quãng đường dao động', prompt: 'Một vật dao động điều hòa biên độ $A = 5\\text{ cm}$. Quãng đường vật đi được trong đúng **1 chu kì** bằng bao nhiêu **cm**?', accepted: ['20'], num: 20, unit: 'cm', sol: 'Trong 1 chu kì $S = 4A = 20\\text{ cm}$.' },
      { order: 15, topic: 'Năng lượng tụ điện', prompt: 'Tụ $C = 20\\,\\mu\\text{F}$ nạp đến $U = 100\\text{ V}$. Năng lượng điện trường trong tụ bằng bao nhiêu **J**?', accepted: ['0.1', '0,1'], num: 0.1, unit: 'J', sol: '$W = \\frac{1}{2}CU^2 = 0{,}5\\cdot 20\\times 10^{-6}\\cdot 10^4 = 0{,}1\\text{ J}$.' },
      { order: 16, topic: 'Hiệu suất nguồn điện', prompt: 'Nguồn $\\mathcal{E} = 12\\text{ V}, r = 1\\,\\Omega$ cấp điện cho mạch ngoài $R = 4\\,\\Omega$. Hiệu suất của nguồn bằng bao nhiêu **%**?', accepted: ['80'], num: 80, unit: '%', sol: '$H = \\dfrac{R}{R+r}\\times 100\\% = \\dfrac{4}{5}\\times 100\\% = 80\\%$.' },
    ]),
  ],
}

// =========================================================================
// 18. HÓA HỌC LỚP 11 · CÂN BẰNG HÓA HỌC, NITROGEN–SULFUR & HYDROCARBON
// =========================================================================
const HOA11_ID = 'exam-hoa-hoc-11-cv7991'
const HOA_HOC_11_EXAM: ExamDefinition = {
  id: HOA11_ID,
  slug: 'hoa-hoc-11-tong-hop-cv7991',
  title: 'Hóa Học Lớp 11 · Đề Tổng Hợp Cân Bằng, N–S & Hydrocarbon (16 câu · 50p)',
  preset: 'PERIODIC_7991',
  grade: 11,
  subjectCode: 'HOA_HOC_THPT',
  schoolYear: '2026-2027',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Hóa học 11 · CV 7991', 'Le Chatelier · pH · Alkane/Alkene', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1 (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 4.0, scoringNote: '0,4đ/câu' },
    { sectionIndex: 2, title: 'Phần II · Đúng/Sai lũy tiến (3 câu)', questionType: 'TRUE_FALSE', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
    { sectionIndex: 3, title: 'Phần III · Trả lời ngắn (3 câu)', questionType: 'SHORT_ANSWER', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
  ],
  questions: [
    ...makeMcqs(HOA11_ID, 'Phần I · Hóa học 11 Trắc nghiệm', 0.4, [
      { order: 1, topic: 'Thuyết Brønsted–Lowry', prompt: 'Theo thuyết Brønsted–Lowry, **acid** là chất có khả năng:', opts: ['Cho proton ($\\text{H}^+$)', 'Nhận proton ($\\text{H}^+$)', 'Cho electron', 'Nhận cặp electron'], ans: 'A', sol: 'Acid cho $\\text{H}^+$, Base nhận $\\text{H}^+$.' },
      { order: 2, topic: 'Tính pH', prompt: 'Dung dịch $\\text{HCl}$ nồng độ $0{,}01\\text{ M}$ có giá trị pH bằng:', opts: ['$2$', '$1$', '$12$', '$0{,}01$'], ans: 'A', sol: '$[\\text{H}^+] = 10^{-2} \\implies \\text{pH} = -\\log(10^{-2}) = 2$.' },
      { order: 3, topic: 'Cân bằng Haber tổng hợp NH3', prompt: 'Phản ứng $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$). Khi **tăng áp suất**, cân bằng chuyển dịch theo chiều nào?', opts: ['Chiều thuận (tạo nhiều $\\text{NH}_3$ hơn)', 'Chiều nghịch', 'Không chuyển dịch', 'Phản ứng dừng hẳn'], ans: 'A', sol: 'Tăng áp suất $\\implies$ chuyển dịch về phía giảm số mol khí ($4 \\to 2$, chiều thuận).' },
      { order: 4, topic: 'Sulfuric acid đặc', prompt: 'Kim loại nào sau đây bị **thụ động hóa** trong $\\text{H}_2\\text{SO}_4$ đặc, nguội?', opts: ['$\\text{Fe}, \\text{Al}, \\text{Cr}$', '$\\text{Cu}, \\text{Ag}$', '$\\text{Zn}, \\text{Mg}$', '$\\text{Na}, \\text{K}$'], ans: 'A', sol: '$\\text{Al}, \\text{Fe}, \\text{Cr}$ thụ động trong $\\text{HNO}_3$ đặc nguội và $\\text{H}_2\\text{SO}_4$ đặc nguội.' },
      { order: 5, topic: 'Danh pháp Alkane', prompt: 'Tên thay thế (IUPAC) của $\\text{CH}_3-\\text{CH(CH}_3)-\\text{CH}_2-\\text{CH}_3$ là:', opts: ['2-methylbutane', '3-methylbutane', 'isopentane (tên thông thường)', 'pentane'], ans: 'A', sol: 'Mạch chính 4 C (butane), đánh số gần nhánh nhất $\\implies$ 2-methylbutane.' },
      { order: 6, topic: 'Đồng phân hình học cis-trans', prompt: 'Alkene nào sau đây có đồng phân hình học *cis–trans*?', opts: ['But-2-ene ($\\text{CH}_3\\text{CH}=\\text{CHCH}_3$)', 'Ethene', 'Propene', 'But-1-ene'], ans: 'A', sol: 'Mỗi nguyên tử C nối đôi liên kết với 2 nhóm khác nhau ($\\text{H} \\ne \\text{CH}_3$) $\\implies$ but-2-ene có *cis–trans*.' },
      { order: 7, topic: 'Alkyne đầu mạch', prompt: 'Thuốc thử đặc trưng phân biệt But-1-yne với But-2-yne (tạo kết tủa vàng nhạt) là:', opts: ['Dung dịch $\\text{AgNO}_3/\\text{NH}_3$', 'Nước bromine', 'Quỳ tím', 'Dung dịch $\\text{NaOH}$'], ans: 'A', sol: 'Alk-1-yne có nguyên tử H linh động ở nối ba đầu mạch phản ứng $\\text{AgNO}_3/\\text{NH}_3$ tạo kết tủa vàng.' },
      { order: 8, topic: 'Arene (Benzene)', prompt: 'Toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$) làm mất màu dung dịch $\\text{KMnO}_4$ khi đun nóng tạo ra muối potassium benzoate, còn Benzene thì:', opts: ['Không làm mất màu $\\text{KMnO}_4$ kể cả khi đun nóng', 'Làm mất màu ngay ở nhiệt độ thường', 'Tạo kết tủa trắng', 'Giải phóng khí $\\text{H}_2$'], ans: 'A', sol: 'Vòng benzene rất bền, không bị $\\text{KMnO}_4$ oxi hóa.' },
      { order: 9, topic: 'Alcohol bậc 1', prompt: 'Oxi hóa ethanol bằng $\\text{CuO}$ đun nóng thu được aldehyde nào?', opts: ['Ethanal ($\\text{CH}_3\\text{CHO}$)', 'Methanal', 'Acetone', 'Acetic acid'], ans: 'A', sol: 'Alcohol bậc 1 + $\\text{CuO}$ ($t^\\circ$) $\\to$ Aldehyde tương ứng.' },
      { order: 10, topic: 'Phenol', prompt: 'Nhỏ nước bromine vào dung dịch phenol ($\\text{C}_6\\text{H}_5\\text{OH}$) thấy hiện tượng:', opts: ['Xuất hiện kết tủa trắng 2,4,6-tribromophenol', 'Sủi bọt khí không màu', 'Không có hiện tượng', 'Dung dịch hóa xanh lam'], ans: 'A', sol: 'Phản ứng đặc trưng nhận biết phenol: kết tủa trắng 2,4,6-tribromophenol.' },
    ]),
    ...makeTfs(HOA11_ID, 'Phần II · Đúng/Sai lũy tiến Hóa học 11', [
      {
        order: 11, topic: 'Quy tắc Markovnikov', prompt: 'Cho Propene ($\\text{CH}_2=\\text{CH}-\\text{CH}_3$) cộng hợp với $\\text{HBr}$.',
        stmts: ['Sản phẩm chính thu được là 2-bromopropane.', 'Sản phẩm phụ là 1-bromopropane.', 'Theo Markovnikov, nguyên tử H ưu tiên cộng vào C nối đôi có ít H hơn.', 'Phản ứng làm phá vỡ liên kết $\\pi$ kém bền.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Quy tắc “Giàu càng giàu” — H cộng vào C có **nhiều H hơn**!',
      },
      {
        order: 12, topic: 'Chuẩn độ Acid – Base', prompt: 'Chuẩn độ $25\\text{ mL}$ dung dịch $\\text{NaOH}$ chưa biết nồng độ bằng dung dịch chuẩn $\\text{HCl}$ $0{,}1\\text{ M}$ dùng chỉ thị phenolphthalein.',
        stmts: ['Ban đầu dung dịch $\\text{NaOH}$ nhỏ phenolphthalein có màu hồng.', 'Tại điểm tương đương, màu hồng vừa biến mất hoàn toàn.', 'Nếu tốn đúng $20\\text{ mL}$ $\\text{HCl}$ $0{,}1\\text{ M}$ thì nồng độ $\\text{NaOH}$ là $0{,}08\\text{ M}$.', 'Phản ứng chuẩn độ là phản ứng oxi hóa – khử.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Phản ứng trung hòa $\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$ không thay đổi số oxi hóa.',
      },
      {
        order: 13, topic: 'Aldehyde & Ketone', prompt: 'Xét hai đồng phân $\\text{C}_3\\text{H}_6\\text{O}$ là Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) và Acetone ($\\text{CH}_3\\text{COCH}_3$).',
        stmts: ['Chỉ có Propanal tham gia phản ứng tráng bạc với thuốc thử Tollens.', 'Acetone tham gia phản ứng tạo kết tủa vàng iodoform ($\\text{CHI}_3$) với $\\text{I}_2/\\text{NaOH}$.', 'Cả hai chất đều bị khử bởi $\\text{NaBH}_4$ tạo alcohol tương ứng.', 'Propanal bị khử tạo alcohol bậc 2.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Aldehyde bị khử tạo **alcohol bậc 1** (propan-1-ol); Ketone mới tạo alcohol bậc 2!',
      },
    ]),
    ...makeShorts(HOA11_ID, 'Phần III · Trả lời ngắn Hóa học 11', 1.0, [
      { order: 14, topic: 'Tính pH dung dịch Base', prompt: 'Tính giá trị pH của dung dịch $\\text{NaOH}$ nồng độ $0{,}001\\text{ M}$.', accepted: ['11'], num: 11, sol: '$[\\text{OH}^-] = 10^{-3} \\implies \\text{pOH} = 3 \\implies \\text{pH} = 14 - 3 = 11$.' },
      { order: 15, topic: 'Hằng số cân bằng Kc', prompt: 'Cho cân bằng $\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$. Tại cân bằng $[\\text{H}_2]=0{,}2; [\\text{I}_2]=0{,}2; [\\text{HI}]=1{,}2\\text{ M}$. Tính $K_C$.', accepted: ['36'], num: 36, sol: '$K_C = \\dfrac{1{,}2^2}{0{,}2\\cdot 0{,}2} = \\dfrac{1{,}44}{0{,}04} = 36$.' },
      { order: 16, topic: 'Đốt cháy Alkane', prompt: 'Đốt cháy hoàn toàn $0{,}1\\text{ mol}$ Propane ($\\text{C}_3\\text{H}_8$) thu được bao nhiêu **mol** nước ($\\text{H}_2\\text{O}$)?', accepted: ['0.4', '0,4'], num: 0.4, unit: 'mol', sol: '$n_{\\text{H}_2\\text{O}} = 4\\cdot n_{\\text{C}_3\\text{H}_8} = 0{,}4\\text{ mol}$.' },
    ]),
  ],
}

// =========================================================================
// 19. ĐGNL ĐHQG HÀ NỘI (HSA 2025–2026) · ĐỊNH LƯỢNG – NGÔN NGỮ – KHOA HỌC
// =========================================================================
const HSA_ID = 'exam-hsa-dhqg-hn-2025'
const HSA_2025_EXAM: ExamDefinition = {
  id: HSA_ID,
  slug: 'hsa-dhqg-hn-2025-tong-hop',
  title: 'ĐGNL ĐHQG Hà Nội (HSA 2025–2026) · Định Lượng – Ngôn Ngữ – Khoa Học (20 câu)',
  preset: 'VACT_HCM',
  grade: 12,
  subjectCode: 'TOAN_THPT',
  schoolYear: '2025-2026',
  durationMinutes: 45,
  totalScore: 150,
  hcmContextTags: ['HSA ĐHQG Hà Nội 2025', 'Định lượng · Ngôn ngữ · Khoa học', 'Đề chuẩn 3 phần'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Tư duy Định lượng – Toán học (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 75, scoringNote: '7,5đ/câu' },
    { sectionIndex: 2, title: 'Phần 2 · Ngôn ngữ & Suy luận Khoa học (6 câu MCQ + 4 câu Điền đáp án)', questionType: 'SHORT_ANSWER', questionCount: 10, totalPoints: 75, scoringNote: 'MCQ + Điền đáp án chuẩn HSA' },
  ],
  questions: [
    ...makeMcqs(HSA_ID, 'Phần 1 · Tư duy Định lượng (HSA)', 7.5, [
      {
        order: 1, topic: 'Đạo hàm vật lí (Đề mẫu HSA 2025)',
        prompt: '*(Trích câu mẫu chuẩn HSA ĐHQG Hà Nội)* Một chất điểm chuyển động theo phương trình $S(t) = 2t^3 - 3t + 1$ ($t$ tính bằng giây, $S$ tính bằng mét). Gia tốc tức thời của chất điểm tại thời điểm $t = 5\\text{ s}$ bằng:',
        opts: ['$60\\text{ m/s}^2$', '$147\\text{ m/s}^2$', '$30\\text{ m/s}^2$', '$120\\text{ m/s}^2$'], ans: 'A',
        sol: '$v(t) = S\'(t) = 6t^2 - 3 \\implies a(t) = v\'(t) = 12t \\implies a(5) = 60\\text{ m/s}^2$.',
        tip: 'Nhớ nhanh: $S \\xrightarrow{\\text{đạo hàm}} v \\xrightarrow{\\text{đạo hàm}} a$.',
      },
      { order: 2, topic: 'Bất phương trình Logarit', prompt: 'Số nghiệm nguyên của bất phương trình $\\log_2(x^2 - 3x + 2) \\le 1$ là:', opts: ['$2$', '$3$', '$4$', '$1$'], ans: 'A', sol: 'ĐK $x<1$ hoặc $x>2$. BPT $\\iff x^2-3x+2 \\le 2 \\iff 0 \\le x \\le 3 \\implies x \\in \\{0; 3\\}$ (2 nghiệm nguyên).' },
      { order: 3, topic: 'Tích phân đổi biến', prompt: 'Cho $\\int_0^4 f(x)\\,dx = 12$. Tính $I = \\int_0^2 f(2x)\\,dx$.', opts: ['$6$', '$24$', '$12$', '$3$'], ans: 'A', sol: 'Đặt $u = 2x \\implies I = \\frac{1}{2}\\int_0^4 f(u)\\,du = 6$.' },
      { order: 4, topic: 'Hình học Oxyz', prompt: 'Mặt phẳng đi qua 3 điểm $A(2;0;0), B(0;3;0), C(0;0;6)$ có phương trình là:', opts: ['$3x + 2y + z - 6 = 0$', '$2x + 3y + 6z - 6 = 0$', '$3x + 2y + z + 6 = 0$', '$x + y + z - 11 = 0$'], ans: 'A', sol: 'Phương trình đoạn chắn $\\frac{x}{2} + \\frac{y}{3} + \\frac{z}{6} = 1 \\iff 3x + 2y + z - 6 = 0$.' },
      { order: 5, topic: 'Xác suất tổ hợp', prompt: 'Gieo một con xúc xắc cân đối $2$ lần. Xác suất để tổng số chấm trong hai lần gieo bằng $7$ là:', opts: ['$\\dfrac{1}{6}$', '$\\dfrac{1}{12}$', '$\\dfrac{5}{36}$', '$\\dfrac{7}{36}$'], ans: 'A', sol: '6 cặp thuận lợi $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ trên $36 \\implies \\frac{6}{36} = \\frac{1}{6}$.' },
      { order: 6, topic: 'Cấp số nhân', prompt: 'Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và công bội $q = 2$. Tổng $5$ số hạng đầu $S_5$ bằng:', opts: ['$93$', '$96$', '$48$', '$63$'], ans: 'A', sol: '$S_5 = 3\\cdot \\dfrac{2^5 - 1}{2 - 1} = 3\\cdot 31 = 93$.' },
      { order: 7, topic: 'Thống kê mẫu số liệu', prompt: 'Mẫu số liệu $4, 6, 8, 8, 10, 12$ có trung vị $M_e$ bằng:', opts: ['$8$', '$7$', '$9$', '$8{,}5$'], ans: 'A', sol: '6 số đã sắp xếp tăng dần $\\implies M_e = \\frac{8 + 8}{2} = 8$.' },
      { order: 8, topic: 'Khối trụ', prompt: 'Hình trụ có bán kính đáy $r = 3$, chiều cao $h = 5$. Diện tích xung quanh bằng:', opts: ['$30\\pi$', '$45\\pi$', '$15\\pi$', '$48\\pi$'], ans: 'A', sol: '$S_{xq} = 2\\pi r h = 2\\pi \\cdot 3 \\cdot 5 = 30\\pi$.' },
      { order: 9, topic: 'Phương trình lượng giác', prompt: 'Số nghiệm của phương trình $\\sin x = \\dfrac{1}{2}$ trên đoạn $[0; 2\\pi]$ là:', opts: ['$2$', '$1$', '$3$', '$4$'], ans: 'A', sol: 'Hai nghiệm $x = \\frac{\\pi}{6}$ và $x = \\frac{5\\pi}{6}$.' },
      { order: 10, topic: 'Khoảng cách Oxyz', prompt: 'Khoảng cách từ điểm $M(1; 2; -2)$ đến mặt phẳng $(P): 2x + 2y - z + 3 = 0$ là:', opts: ['$\\dfrac{11}{3}$', '$3$', '$\\dfrac{7}{3}$', '$4$'], ans: 'A', sol: '$d = \\dfrac{|2 + 4 + 2 + 3|}{\\sqrt{4+4+1}} = \\dfrac{11}{3}$.' },
      { order: 11, sectionIndex: 2, sectionLabel: 'Phần 2 · Ngôn ngữ & Khoa học (HSA)', topic: 'Từ loại Tiếng Việt (HSA)', prompt: 'Chọn từ khác loại về mặt ngữ nghĩa trong nhóm 4 từ sau:', opts: ['kiên trì', 'bền bỉ', 'nhẫn nại', 'nóng vội'], ans: 'D', sol: '3 từ đầu cùng trường nghĩa nhẫn nại, bền bỉ; **nóng vội** trái nghĩa.' },
      { order: 12, sectionIndex: 2, sectionLabel: 'Phần 2 · Ngôn ngữ & Khoa học (HSA)', topic: 'Điền từ ngữ văn (HSA)', prompt: 'Chọn cặp từ thích hợp điền vào chỗ trống: *"Khoa học ______ tri thức, còn nghệ thuật ______ tâm hồn."* ', opts: ['mở rộng / nuôi dưỡng', 'thu hẹp / giải trí', 'từ bỏ / trang trí', 'giới hạn / lặp lại'], ans: 'A', sol: 'Cặp động từ chuẩn sắc thái học thuật: mở rộng tri thức / nuôi dưỡng tâm hồn.' },
      { order: 13, sectionIndex: 2, sectionLabel: 'Phần 2 · Ngôn ngữ & Khoa học (HSA)', topic: 'Khoa học · Vật lí', prompt: 'Khi ánh sáng đơn sắc truyền từ không khí vào thủy tinh, đại lượng nào **không thay đổi**?', opts: ['Tần số ánh sáng $f$', 'Bước sóng $\\lambda$', 'Tốc độ truyền $v$', 'Góc truyền tia sáng'], ans: 'A', sol: 'Tần số sóng ánh sáng chỉ phụ thuộc nguồn phát, không đổi khi truyền qua các môi trường.' },
      { order: 14, sectionIndex: 2, sectionLabel: 'Phần 2 · Ngôn ngữ & Khoa học (HSA)', topic: 'Khoa học · Hóa học', prompt: 'Khí gây hiệu ứng nhà kính chính làm Trái Đất nóng lên toàn cầu hiện nay là:', opts: ['$\\text{CO}_2$ và $\\text{CH}_4$', '$\\text{N}_2$ và $\\text{Ar}$', '$\\text{O}_2$ và $\\text{He}$', '$\\text{H}_2$'], ans: 'A', sol: '$\\text{CO}_2$ và $\\text{CH}_4$ hấp thụ mạnh bức xạ hồng ngoại phát ra từ mặt đất.' },
      { order: 15, sectionIndex: 2, sectionLabel: 'Phần 2 · Ngôn ngữ & Khoa học (HSA)', topic: 'Khoa học · Sinh học', prompt: 'Bào quan được mệnh danh là "nhà máy năng lượng" cung cấp ATP cho tế bào nhân thực là:', opts: ['Ti thể', 'Ribosome', 'Bộ máy Golgi', 'Không bào'], ans: 'A', sol: 'Ti thể thực hiện hô hấp tế bào tạo nguồn ATP chủ yếu.' },
      { order: 16, sectionIndex: 2, sectionLabel: 'Phần 2 · Ngôn ngữ & Khoa học (HSA)', topic: 'Khoa học · Địa lí kinh tế', prompt: 'Vùng có sản lượng lúa lớn nhất Việt Nam hiện nay là:', opts: ['Đồng bằng sông Cửu Long', 'Đồng bằng sông Hồng', 'Tây Nguyên', 'Đông Nam Bộ'], ans: 'A', sol: 'ĐBSCL đóng góp hơn 50% sản lượng lúa và ~90% lượng gạo xuất khẩu cả nước.' },
    ]),
    ...makeShorts(HSA_ID, 'Phần 2 · Câu Điền Đáp Án Chuẩn HSA (7,5đ/câu)', 7.5, [
      { order: 17, sectionIndex: 2, topic: 'Điền đáp án HSA · Hàm số', prompt: 'Tìm giá trị lớn nhất của hàm số $y = -x^2 + 6x - 5$ trên $\\mathbb{R}$.', accepted: ['4'], num: 4, sol: '$y = -(x-3)^2 + 4 \\le 4$.' },
      { order: 18, sectionIndex: 2, topic: 'Điền đáp án HSA · Logarit', prompt: 'Tính giá trị biểu thức $A = \\log_2 8 + \\log_3 81$.', accepted: ['7'], num: 7, sol: '$3 + 4 = 7$.' },
      { order: 19, sectionIndex: 2, topic: 'Điền đáp án HSA · Tích phân', prompt: 'Tính diện tích hình phẳng giới hạn bởi $y = x^2$, trục $Ox$, $x = 0$ và $x = 3$.', accepted: ['9'], num: 9, sol: '$S = \\int_0^3 x^2\\,dx = [x^3/3]_0^3 = 9$.' },
      { order: 20, sectionIndex: 2, topic: 'Điền đáp án HSA · Số học', prompt: 'Có bao nhiêu số tự nhiên có $3$ chữ số chia hết cho $5$?', accepted: ['180'], num: 180, sol: 'Từ $100$ đến $995$: $(995 - 100)/5 + 1 = 180$ số.' },
    ]),
  ],
}

// =========================================================================
// 20. ĐÁNH GIÁ TƯ DUY ĐH BÁCH KHOA (TSA HUST 2025–2026) · 18 CÂU HỖN HỢP
// =========================================================================
const TSA_ID = 'exam-tsa-bach-khoa-2025'
const TSA_HUST_2025: ExamDefinition = {
  id: TSA_ID,
  slug: 'tsa-bach-khoa-2025-tu-duy',
  title: 'Đánh Giá Tư Duy ĐH Bách Khoa (TSA HUST 2025–2026) · Toán & Khoa Học (18 câu)',
  preset: 'VACT_HCM',
  grade: 12,
  subjectCode: 'TOAN_THPT',
  schoolYear: '2025-2026',
  durationMinutes: 45,
  totalScore: 100,
  hcmContextTags: ['TSA ĐH Bách Khoa 2025', 'MCQ + Đúng/Sai + Điền số', 'Tư duy Mô hình hóa'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Tư duy Toán học (8 câu MCQ)', questionType: 'MCQ', questionCount: 8, totalPoints: 40, scoringNote: '5đ/câu' },
    { sectionIndex: 2, title: 'Phần 2 · Đánh giá Mệnh đề Đúng/Sai kiểu TSA (4 câu)', questionType: 'TRUE_FALSE', questionCount: 4, totalPoints: 24, scoringNote: 'Tối đa 6đ/câu' },
    { sectionIndex: 3, title: 'Phần 3 · Điền đáp án Tư duy Toán & Khoa học (6 câu)', questionType: 'SHORT_ANSWER', questionCount: 6, totalPoints: 36, scoringNote: '6đ/câu' },
  ],
  questions: [
    ...makeMcqs(TSA_ID, 'Phần 1 · Tư duy Toán học TSA', 5, [
      {
        order: 1, topic: 'Mô hình hóa Parabol (Đề mẫu TSA HUST)',
        prompt: '*(Trích câu mẫu TSA ĐH Bách Khoa)* Một cổng chào hình parabol có phương trình $y = -x^2$ (trục $Oy$ là trục đối xứng đi qua đỉnh cổng) và chiều rộng chân cổng là $d = 4\\text{ m}$. Chiều cao $h$ của cổng chào bằng:',
        opts: ['$4\\text{ m}$', '$2\\text{ m}$', '$8\\text{ m}$', '$16\\text{ m}$'], ans: 'A',
        sol: 'Hai chân cổng ở $x = \\pm 2 \\implies y = -2^2 = -4 \\implies$ chiều cao cổng $h = |-4| = 4\\text{ m}$.',
      },
      { order: 2, topic: 'Tư duy Hàm số', prompt: 'Đồ thị hàm số $y = \\dfrac{2x + 1}{x - 1}$ có tâm đối xứng là điểm nào?', opts: ['$I(1; 2)$', '$I(2; 1)$', '$I(-1; 2)$', '$I(1; -2)$'], ans: 'A', sol: 'Giao điểm TCĐ $x = 1$ và TCN $y = 2$ là tâm đối xứng $I(1; 2)$.' },
      { order: 3, topic: 'Tư duy Lũy thừa & Tăng trưởng', prompt: 'Một loại vi khuẩn cứ sau $20$ phút lại nhân đôi số lượng. Ban đầu có $100$ tế bào. Sau $2$ giờ số tế bào là:', opts: ['$6\\,400$', '$1\\,200$', '$3\\,200$', '$12\\,800$'], ans: 'A', sol: '2 giờ = 120 phút = $6$ chu kì $\\implies 100 \\times 2^6 = 6400$.' },
      { order: 4, topic: 'Tư duy Xác suất', prompt: 'Hộp có 4 bi xanh và 6 bi đỏ. Lấy ngẫu nhiên đồng thời 2 bi. Xác suất lấy được 2 bi **khác màu** là:', opts: ['$\\dfrac{8}{15}$', '$\\dfrac{7}{15}$', '$\\dfrac{2}{5}$', '$\\dfrac{4}{15}$'], ans: 'A', sol: '$\\dfrac{4\\cdot 6}{C_{10}^2} = \\dfrac{24}{45} = \\dfrac{8}{15}$.' },
      { order: 5, topic: 'Tư duy Logic Hình học', prompt: 'Một hình lập phương có diện tích toàn phần bằng $96\\text{ cm}^2$. Thể tích của hình lập phương đó là:', opts: ['$64\\text{ cm}^3$', '$16\\text{ cm}^3$', '$32\\text{ cm}^3$', '$128\\text{ cm}^3$'], ans: 'A', sol: '$6a^2 = 96 \\implies a = 4 \\implies V = 4^3 = 64\\text{ cm}^3$.' },
      { order: 6, topic: 'Tư duy Số học', prompt: 'Chữ số tận cùng của $7^{2026}$ là:', opts: ['$9$', '$7$', '$3$', '$1$'], ans: 'A', sol: 'Chu kì chữ số tận cùng của $7^n$ là $7, 9, 3, 1$ (chu kì 4). $2026 \\equiv 2 \\pmod 4 \\implies$ tận cùng là $9$.' },
      { order: 7, topic: 'Tư duy Khoa học (Mạch điện)', prompt: 'Hai điện trở $R$ giống nhau: khi mắc nối tiếp có tổng trở $R_{nt}$, khi mắc song song có tổng trở $R_{ss}$. Tỉ số $R_{nt} / R_{ss}$ bằng:', opts: ['$4$', '$2$', '$0{,}5$', '$8$'], ans: 'A', sol: '$R_{nt} = 2R$; $R_{ss} = R/2 \\implies$ tỉ số $= 4$.' },
      { order: 8, topic: 'Tư duy Khoa học (Tốc độ phản ứng)', prompt: 'Khi nghiền nhỏ đá vôi ($\\text{CaCO}_3$) thành bột mịn trước khi cho vào $\\text{HCl}$, khí $\\text{CO}_2$ thoát ra nhanh hơn hẳn do tăng yếu tố nào?', opts: ['Diện tích bề mặt tiếp xúc', 'Nhiệt độ phản ứng', 'Nồng độ axit', 'Áp suất khí quyển'], ans: 'A', sol: 'Nghiền mịn làm tăng mạnh diện tích bề mặt tiếp xúc rắn – lỏng.' },
    ]),
    ...makeTfs(TSA_ID, 'Phần 2 · Mệnh đề Đúng/Sai kiểu TSA Bách Khoa', [
      {
        order: 9, topic: 'TSA · Tư duy Dãy số', prompt: 'Xét cấp số cộng $(u_n)$ có $u_1 = 5$ và $u_4 = 14$.',
        stmts: ['Công sai của cấp số cộng là $d = 3$.', 'Số hạng thứ $10$ là $u_{10} = 32$.', 'Số $100$ là một số hạng của cấp số cộng này.', 'Tổng $10$ số hạng đầu tiên là $185$.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: $u_n = 3n + 2 = 100 \\iff 3n = 98$ (không chia hết 3!).',
      },
      {
        order: 10, topic: 'TSA · Tư duy Tối ưu', prompt: 'Một cửa hàng bán áo với giá $200\\text{ nghìn}$ thì bán được $100$ chiếc/tuần. Mỗi lần giảm giá $10\\text{ nghìn}$ thì bán thêm được $10$ chiếc.',
        stmts: ['Nếu giảm giá $x$ lần ($10x$ nghìn đồng) thì doanh thu là $R(x) = (200 - 10x)(100 + 10x)$.', 'Doanh thu đạt cực đại khi giảm giá $50\\text{ nghìn}$ (bán giá $150\\text{ nghìn}$).', 'Doanh thu cực đại đạt $22{,}5\\text{ triệu đồng}$/tuần.', 'Càng giảm giá sâu thì doanh thu càng tăng mãi.'],
        ans: [true, true, true, false],
        sol: '$R(x) = -100x^2 + 1000x + 20000$ đạt đỉnh tại $x = 5 \\implies$ giá $150\\text{ nghìn}$, bán $150$ chiếc $\\implies 22{,}5$ triệu.',
      },
      {
        order: 11, topic: 'TSA · Tư duy Oxyz & Vector', prompt: 'Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1; 0; 0), B(0; 2; 0), C(0; 0; 2)$.',
        stmts: ['$\\overrightarrow{AB} = (-1; 2; 0)$ và $\\overrightarrow{AC} = (-1; 0; 2)$.', 'Tam giác $ABC$ cân tại $A$ vì $AB = AC = \\sqrt{5}$.', 'Độ dài cạnh $BC$ bằng $2\\sqrt{2}$.', 'Góc $\\widehat{BAC}$ là góc tù.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = (-1)(-1) + 0 + 0 = +1 > 0 \\implies \\widehat{BAC}$ là **góc nhọn**!',
      },
      {
        order: 12, topic: 'TSA · Đọc hiểu Khoa học Dữ liệu', prompt: 'Một hệ thống điện mặt trời áp mái công suất đỉnh $5\\text{ kWp}$ tại TP.HCM phát điện trung bình $4\\text{ giờ nắng chuẩn/ngày}$ (1 tháng = 30 ngày).',
        stmts: ['Sản lượng điện trung bình mỗi ngày khoảng $20\\text{ kWh}$.', 'Sản lượng điện trung bình mỗi tháng khoảng $600\\text{ kWh}$.', 'Với giá điện bậc cao $3\\,000\\text{ đ/kWh}$, mỗi tháng tiết kiệm khoảng $1{,}8\\text{ triệu đồng}$.', 'Hệ thống phát điện tối đa vào lúc 12 giờ đêm.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Điện mặt trời chỉ phát điện khi có bức xạ mặt trời ban ngày!',
      },
    ]),
    ...makeShorts(TSA_ID, 'Phần 3 · Điền Đáp Án TSA Bách Khoa', 6, [
      { order: 13, topic: 'TSA · Điền số Toán học', prompt: 'Tìm số nguyên dương $n$ nhỏ nhất sao cho $2^n > 1000$.', accepted: ['10'], num: 10, sol: '$2^9 = 512 < 1000 < 1024 = 2^{10} \\implies n = 10$.' },
      { order: 14, topic: 'TSA · Hình học 3D', prompt: 'Hình nón có bán kính đáy $r = 3$, đường sinh $l = 5$. Tính chiều cao $h$ của hình nón.', accepted: ['4'], num: 4, sol: '$h = \\sqrt{l^2 - r^2} = \\sqrt{25 - 9} = 4$.' },
      { order: 15, topic: 'TSA · Tổ hợp đếm', prompt: 'Từ các chữ số $1, 2, 3, 4, 5$ lập được bao nhiêu số tự nhiên có $3$ chữ số đôi một khác nhau?', accepted: ['60'], num: 60, sol: '$A_5^3 = 5 \\times 4 \\times 3 = 60$.' },
      { order: 16, topic: 'TSA · Tỉ lệ pha dung dịch', prompt: 'Trộn $200\\text{ g}$ dung dịch muối $10\\%$ với $300\\text{ g}$ dung dịch muối $20\\%$. Nồng độ % muối của dung dịch mới bằng bao nhiêu **%**?', accepted: ['16'], num: 16, unit: '%', sol: '$C\\% = \\dfrac{20 + 60}{500}\\times 100\\% = 16\\%$.' },
      { order: 17, topic: 'TSA · Công thức đường chéo đa giác', prompt: 'Một đa giác lồi $10$ cạnh (thập giác) có tất cả bao nhiêu đường chéo?', accepted: ['35'], num: 35, sol: '$\\dfrac{n(n-3)}{2} = \\dfrac{10\\cdot 7}{2} = 35$.' },
      { order: 18, topic: 'TSA · Tích phân thực tế', prompt: 'Một vật chuyển động với vận tốc $v(t) = 3t^2 + 2$ (m/s). Quãng đường vật đi được từ $t = 0$ đến $t = 2\\text{ s}$ là bao nhiêu mét?', accepted: ['12'], num: 12, unit: 'm', sol: '$S = \\int_0^2 (3t^2+2)\\,dt = [t^3 + 2t]_0^2 = 8 + 4 = 12\\text{ m}$.' },
    ]),
  ],
}

export const DIVERSE_THPT_DGNL_EXAMS: ExamDefinition[] = [
  VAT_LI_12_SO_HCM_2026,
  HOA_HOC_12_SO_HCM_2026,
  SINH_HOC_12_SO_HCM_2026,
  TIENG_ANH_12_FORM_MOI,
  NGU_VAN_12_THPT_2026,
  HSA_2025_EXAM,
  TSA_HUST_2025,
  HOA_HOC_10_EXAM,
  VAT_LI_11_EXAM,
  HOA_HOC_11_EXAM,
]
