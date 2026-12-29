import type { ExamDefinition, ExamQuestion, McqOptionKey, TrueFalseKey } from '@/types/exam'
import { THPT_PROGRESSIVE_TF_POINTS } from '@/lib/exam-presets'

const TF_RULE = {
  mode: 'PROGRESSIVE_TF' as const,
  pointsByCorrectCount: THPT_PROGRESSIVE_TF_POINTS,
}

interface McqSeed {
  topic: string
  prompt: string
  opts: [string, string, string, string]
  ans: McqOptionKey
  sol: string
}

interface TfSeed {
  topic: string
  prompt: string
  stmts: [string, string, string, string]
  ans: [boolean, boolean, boolean, boolean]
  sol: string
}

interface ShortSeed {
  topic: string
  prompt: string
  accepted: string[]
  num: number
  tol?: number
  unit?: string
  sol: string
}

function buildScienceExam(params: {
  id: string
  slug: string
  title: string
  subjectCode: 'VAT_LI_THPT' | 'HOA_HOC_THPT' | 'SINH_HOC_THPT'
  tags: string[]
  mcqs: McqSeed[]
  tfs: TfSeed[]
  shorts: ShortSeed[]
}): ExamDefinition {
  const keys: McqOptionKey[] = ['A', 'B', 'C', 'D']
  const tfKeys: TrueFalseKey[] = ['a', 'b', 'c', 'd']
  const questions: ExamQuestion[] = []
  let order = 1

  params.mcqs.forEach((m, i) => {
    const shift = (i + params.id.length) % 4
    const rotated = m.opts.map((_, idx) => m.opts[(idx - shift + 4) % 4])
    const ansIdx = (keys.indexOf(m.ans) + shift) % 4
    questions.push({
      id: `${params.id}-mcq-${i + 1}`,
      examId: params.id,
      sectionIndex: 1,
      sectionLabel: 'Phần I · Trắc nghiệm 4 chọn 1',
      questionOrder: order++,
      questionType: 'MCQ',
      cognitiveLevel: i < 4 ? 'BIET' : 'HIEU',
      topicTag: m.topic,
      promptMd: m.prompt,
      options: keys.map((k, idx) => ({ key: k, textMd: rotated[idx] })),
      correctAnswer: { key: keys[ansIdx] },
      maxScore: 0.25,
      scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
      solutionMd: m.sol,
    })
  })

  params.tfs.forEach((t, i) => {
    questions.push({
      id: `${params.id}-tf-${i + 1}`,
      examId: params.id,
      sectionIndex: 2,
      sectionLabel: 'Phần II · Đúng / Sai lũy tiến',
      questionOrder: order++,
      questionType: 'TRUE_FALSE',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: t.topic,
      promptMd: t.prompt,
      options: tfKeys.map((k, idx) => ({ key: k, textMd: t.stmts[idx] })),
      correctAnswer: { a: t.ans[0], b: t.ans[1], c: t.ans[2], d: t.ans[3] },
      maxScore: 1.0,
      scoringRule: TF_RULE,
      solutionMd: t.sol,
    })
  })

  params.shorts.forEach((s, i) => {
    questions.push({
      id: `${params.id}-sa-${i + 1}`,
      examId: params.id,
      sectionIndex: 3,
      sectionLabel: 'Phần III · Trả lời ngắn',
      questionOrder: order++,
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
    })
  })

  return {
    id: params.id,
    slug: params.slug,
    title: params.title,
    preset: 'THPT_2027',
    grade: 12,
    subjectCode: params.subjectCode,
    schoolYear: '2026-2027',
    durationMinutes: 50,
    totalScore: 10,
    hcmContextTags: params.tags,
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: `Phần I · Trắc nghiệm 4 chọn 1 (${params.mcqs.length} câu)`, questionType: 'MCQ', questionCount: params.mcqs.length, pointsPerQuestion: 0.25, totalPoints: params.mcqs.length * 0.25, scoringNote: '0,25đ / câu' },
      { sectionIndex: 2, title: `Phần II · Đúng / Sai lũy tiến (${params.tfs.length} câu)`, questionType: 'TRUE_FALSE', questionCount: params.tfs.length, pointsPerQuestion: 1.0, totalPoints: params.tfs.length, scoringNote: '1ý=0.1 · 2ý=0.25 · 3ý=0.5 · 4ý=1.0' },
      { sectionIndex: 3, title: `Phần III · Trả lời ngắn (${params.shorts.length} câu)`, questionType: 'SHORT_ANSWER', questionCount: params.shorts.length, pointsPerQuestion: 0.5, totalPoints: params.shorts.length * 0.5, scoringNote: '0,5đ / câu' },
    ],
    questions,
  }
}

export const MULTI_SUBJECT_EXAMS_PACK: ExamDefinition[] = [
  // 1. VẬT LÍ 12 TN THPT 2027
  buildScienceExam({
    id: 'exam-vatli-12-thpt-2027',
    slug: 'vat-li-12-thpt-2027',
    title: 'Đề chuẩn Vật lí Tốt nghiệp THPT 2027 (Nhiệt · Khí · Từ · Hạt nhân)',
    subjectCode: 'VAT_LI_THPT',
    tags: ['GDPT 2018', 'Vật lí 12', '50 Phút · 3 Phần'],
    mcqs: [
      { topic: 'Vật lí nhiệt', prompt: 'Nội năng của một vật là:', opts: ['Tổng động năng và thế năng của các phân tử cấu tạo nên vật', 'Chỉ gồm động năng chuyển động nhiệt của phân tử', 'Tổng cơ năng của vật', 'Nhiệt lượng vật nhận được'], ans: 'A', sol: 'Nội năng $U = W_{\\text{đ,pt}} + W_{\\text{t,pt}}$.' },
      { topic: 'Vật lí nhiệt', prompt: 'Nhiệt độ không tuyệt đối ($0\\text{ K}$) tương ứng với nhiệt độ nào trên thang Celsius?', opts: ['$-273{,}15^\\circ\\text{C}$', '$0^\\circ\\text{C}$', '$273{,}15^\\circ\\text{C}$', '$-100^\\circ\\text{C}$'], ans: 'A', sol: '$T(\\text{K}) = t(^\\circ\\text{C}) + 273{,}15 \\Rightarrow 0\\text{ K} = -273{,}15^\\circ\\text{C}$.' },
      { topic: 'Khí lí tưởng', prompt: 'Trong quá trình đẳng nhiệt của một lượng khí lí tưởng xác định, áp suất $p$ và thể tích $V$ liên hệ theo:', opts: ['$pV = \\text{const}$', '$\\dfrac{p}{V} = \\text{const}$', '$p + V = \\text{const}$', '$pV^2 = \\text{const}$'], ans: 'A', sol: 'Định luật Boyle: $p_1V_1 = p_2V_2$.' },
      { topic: 'Khí lí tưởng', prompt: 'Phương trình trạng thái khí lí tưởng (Clapeyron) là:', opts: ['$pV = nRT$', '$pV = nR/T$', '$p/V = nRT$', '$pT = nRV$'], ans: 'A', sol: 'Phương trình Clapeyron: $pV = nRT$ với $R = 8{,}31\\text{ J/(mol}\\cdot\\text{K)}$.' },
      { topic: 'Từ trường', prompt: 'Đơn vị của cảm ứng từ $B$ trong hệ SI là:', opts: ['Tesla (T)', 'Weber (Wb)', 'Henry (H)', 'Volt (V)'], ans: 'A', sol: 'Cảm ứng từ đo bằng Tesla (T), từ thông đo bằng Weber (Wb).' },
      { topic: 'Từ trường', prompt: 'Lực từ tác dụng lên đoạn dây dẫn thẳng mang dòng điện $I$, dài $\\ell$ đặt hợp với $\\vec{B}$ góc $\\alpha$ có độ lớn:', opts: ['$F = BI\\ell\\sin\\alpha$', '$F = BI\\ell\\cos\\alpha$', '$F = BI/\\ell$', '$F = B\\ell/I$'], ans: 'A', sol: 'Công thức Ampère: $F = BI\\ell\\sin\\alpha$.' },
      { topic: 'Điện xoay chiều', prompt: 'Mạng điện dân dụng tại Việt Nam có tần số $50\\text{ Hz}$ và điện áp hiệu dụng $220\\text{ V}$. Điện áp cực đại $U_0$ xấp xỉ:', opts: ['$311\\text{ V}$', '$220\\text{ V}$', '$110\\text{ V}$', '$440\\text{ V}$'], ans: 'A', sol: '$U_0 = U\\sqrt{2} = 220\\sqrt{2} \\approx 311\\text{ V}$.' },
      { topic: 'Hạt nhân', prompt: 'Hạt nhân ${}^{14}_6\\text{C}$ có số neutron (nơtron) bằng:', opts: ['$8$', '$6$', '$14$', '$20$'], ans: 'A', sol: 'Số neutron $N = A - Z = 14 - 6 = 8$.' },
    ],
    tfs: [
      {
        topic: 'Vật lí nhiệt',
        prompt: 'Một ấm siêu tốc đun $1{,}5\\text{ kg}$ nước ($c = 4200\\text{ J/(kg}\\cdot\\text{K)}$) từ $20^\\circ\\text{C}$ lên đến sôi $100^\\circ\\text{C}$ với hiệu suất $100\\%$. Xét các nhận định:',
        stmts: ['Độ tăng nhiệt độ của nước là $80\\text{ K}$.', 'Nhiệt lượng cần thiết để đun sôi nước là $504\\text{ kJ}$.', 'Nếu công suất ấm là $1500\\text{ W}$ thì thời gian đun sôi là $336\\text{ giây}$.', 'Khi nước đang sôi ở áp suất chuẩn, tiếp tục đun thì nhiệt độ nước vẫn tăng lên $120^\\circ\\text{C}$.'],
        ans: [true, true, true, false],
        sol: '$\\Delta T = 80\\text{ K}$; $Q = 1{,}5\\cdot 4200\\cdot 80 = 504\\,000\\text{ J} = 504\\text{ kJ}$; $t = Q/P = 336\\text{ s}$. Khi sôi ở 1 atm, nhiệt độ nước giữ nguyên $100^\\circ\\text{C}$.',
      },
      {
        topic: 'Hạt nhân',
        prompt: 'Xét chất phóng xạ ${}^{131}_{53}\\text{I}$ dùng trong y học hạt nhân có chu kì bán rã $T = 8\\text{ ngày}$.',
        stmts: ['Hạt nhân ${}^{131}_{53}\\text{I}$ có $53$ proton.', 'Sau $8\\text{ ngày}$, khối lượng chất phóng xạ còn lại bằng $50\\%$ ban đầu.', 'Sau $24\\text{ ngày}$, lượng chất phóng xạ còn lại bằng $12{,}5\\%$ ban đầu.', 'Sau $16\\text{ ngày}$, toàn bộ chất phóng xạ đã phân rã hết $100\\%$.'],
        ans: [true, true, true, false],
        sol: '$24\\text{ ngày} = 3T \\Rightarrow 2^{-3} = 1/8 = 12{,}5\\%$. Sau $16\\text{ ngày} = 2T$ vẫn còn $25\\%$.',
      },
    ],
    shorts: [
      { topic: 'Vật lí nhiệt', prompt: 'Tính nhiệt lượng (đơn vị: $\\text{kJ}$) để đun nóng $2\\text{ kg}$ nước ($c = 4200\\text{ J/(kg}\\cdot\\text{K)}$) tăng thêm $50^\\circ\\text{C}$.', accepted: ['420'], num: 420, unit: 'kJ', sol: '$Q = 2\\cdot 4200\\cdot 50 = 420\\,000\\text{ J} = 420\\text{ kJ}$.' },
      { topic: 'Khí lí tưởng', prompt: 'Một bình khí ở áp suất $2\\text{ atm}$, thể tích $6\\text{ lít}$ được nén đẳng nhiệt xuống thể tích $3\\text{ lít}$. Tính áp suất mới (đơn vị: $\\text{atm}$).', accepted: ['4'], num: 4, unit: 'atm', sol: '$p_2 = p_1V_1/V_2 = 2\\cdot 6 / 3 = 4\\text{ atm}$.' },
      { topic: 'Từ trường', prompt: 'Một đoạn dây thẳng dài $0{,}5\\text{ m}$ mang dòng điện $4\\text{ A}$ đặt vuông góc trong từ trường đều $B = 0{,}2\\text{ T}$. Tính độ lớn lực từ (đơn vị: $\\text{N}$).', accepted: ['0.4', '0,4'], num: 0.4, unit: 'N', sol: '$F = BI\\ell\\sin 90^\\circ = 0{,}2\\cdot 4\\cdot 0{,}5 = 0{,}4\\text{ N}$.' },
      { topic: 'Hạt nhân', prompt: 'Một mẫu phóng xạ ban đầu có $80\\text{ g}$, chu kì bán rã $T = 10\\text{ ngày}$. Sau $30\\text{ ngày}$ khối lượng còn lại là bao nhiêu gam?', accepted: ['10'], num: 10, unit: 'g', sol: '$m = 80 \\cdot 2^{-30/10} = 80/8 = 10\\text{ g}$.' },
    ],
  }),

  // 2. HÓA HỌC 12 TN THPT 2027
  buildScienceExam({
    id: 'exam-hoahoc-12-thpt-2027',
    slug: 'hoa-hoc-12-thpt-2027',
    title: 'Đề chuẩn Hóa học Tốt nghiệp THPT 2027 (Ester · Carb · Amine · Pin điện)',
    subjectCode: 'HOA_HOC_THPT',
    tags: ['GDPT 2018', 'Danh pháp IUPAC', 'Phổ IR & Pin điện'],
    mcqs: [
      { topic: 'Ester–Lipid', prompt: 'Tên gọi IUPAC của ester $\\ce{CH3COOC2H5}$ là:', opts: ['Ethyl acetate (Ethyl ethanoate)', 'Methyl propionate', 'Propyl formate', 'Ethyl formate'], ans: 'A', sol: 'Gốc ancol $\\ce{-C2H5}$ (ethyl) + gốc axit $\\ce{CH3COO-}$ (acetate/ethanoate).' },
      { topic: 'Ester–Lipid', prompt: 'Phản ứng thủy phân ester trong môi trường kiềm (NaOH) đun nóng được gọi là:', opts: ['Phản ứng xà phòng hóa (một chiều)', 'Phản ứng ester hóa', 'Phản ứng trùng hợp', 'Phản ứng cracking'], ans: 'A', sol: 'Thủy phân ester trong NaOH là phản ứng 1 chiều (xà phòng hóa).' },
      { topic: 'Carbohydrate', prompt: 'Chất nào sau đây thuộc loại **disaccharide** (đường đôi)?', opts: ['Saccharose ($\\ce{C12H22O11}$)', 'Glucose ($\\ce{C6H12O6}$)', 'Fructose ($\\ce{C6H12O6}$)', 'Tinh bột'], ans: 'A', sol: 'Saccharose và maltose là disaccharide.' },
      { topic: 'Amine', prompt: 'Dung dịch chất nào sau đây làm quỳ tím chuyển sang màu **xanh**?', opts: ['Methylamine ($\\ce{CH3NH2}$)', 'Aniline ($\\ce{C6H5NH2}$)', 'Glycine ($\\ce{H2N-CH2-COOH}$)', 'Ethanol ($\\ce{C2H5OH}$)'], ans: 'A', sol: 'Amine béo ($\\ce{CH3NH2}$) có tính bazơ mạnh hơn $\\ce{NH3}$, làm xanh quỳ tím; Aniline không đổi màu quỳ.' },
      { topic: 'Peptide', prompt: 'Thuốc thử dùng để nhận biết tripeptide trở lên (phản ứng màu biuret tạo phức màu tím) là:', opts: ['$\\ce{Cu(OH)2}$ trong môi trường kiềm', 'Nước $\\ce{Br2}$', 'Dung dịch $\\ce{I2}$', 'Quỳ tím'], ans: 'A', sol: 'Peptide có từ 2 liên kết peptide trở lên (tripeptide+) cho phản ứng màu biuret tím với $\\ce{Cu(OH)2/OH-}$.' },
      { topic: 'Polymer', prompt: 'Polymer nào sau đây được điều chế bằng phản ứng **trùng hợp**?', opts: ['Poly(vinyl chloride) — PVC', 'Nylon-6,6', 'Poly(ethylene terephthalate)', 'Tinh bột'], ans: 'A', sol: 'PVC trùng hợp từ vinyl chloride $\\ce{CH2=CH-Cl}$.' },
      { topic: 'Pin điện', prompt: 'Trong pin Galvani $\\ce{Zn - Cu}$, quá trình oxi hóa xảy ra ở điện cực nào?', opts: ['Cực âm (Anode — thanh Zn bị ăn mòn)', 'Cực dương (Cathode — thanh Cu)', 'Cầu muối', 'Không xảy ra oxi hóa'], ans: 'A', sol: 'Anode (cực âm) luôn xảy ra quá trình oxi hóa: $\\ce{Zn -> Zn^{2+} + 2e}$.' },
      { topic: 'Phổ IR', prompt: 'Phổ IR của chất hữu cơ X có peak nhọn ở $1740\\text{ cm}^{-1}$ và KHÔNG có peak rộng vùng $3200\\text{–}3600\\text{ cm}^{-1}$. X có thể là:', opts: ['Ester', 'Alcohol', 'Carboxylic acid', 'Phenol'], ans: 'A', sol: 'Có nhóm $C=O$ ($1740\\text{ cm}^{-1}$) nhưng không có nhóm $-OH$ → Ester.' },
    ],
    tfs: [
      {
        topic: 'Carbohydrate',
        prompt: 'Xét hai monosaccharide phổ biến là Glucose và Fructose ($\\ce{C6H12O6}$):',
        stmts: ['Cả glucose và fructose đều hòa tan $\\ce{Cu(OH)2}$ ở nhiệt độ thường tạo dung dịch xanh lam.', 'Cả hai đều tham gia phản ứng tráng gương với thuốc thử Tollens ($\\ce{AgNO3/NH3}$).', 'Chỉ có glucose làm mất màu nước bromine ($\\ce{Br2}$), còn fructose thì không.', 'Thủy phân hoàn toàn glucose trong môi trường axit thu được ethanol.'],
        ans: [true, true, true, false],
        sol: 'Glucose & Fructose là monosaccharide nên KHÔNG bị thủy phân (d sai). Nước $\\ce{Br2}$ phân biệt Glucose với Fructose (c đúng).',
      },
      {
        topic: 'Pin điện',
        prompt: 'Cho thế điện cực chuẩn $E^\\circ(\\ce{Zn^{2+}/Zn}) = -0{,}76\\text{ V}$ và $E^\\circ(\\ce{Cu^{2+}/Cu}) = +0{,}34\\text{ V}$.',
        stmts: ['Sức điện động chuẩn của pin Zn–Cu là $1{,}10\\text{ V}$.', 'Trong pin, electron chạy từ thanh Zn sang thanh Cu qua dây dẫn ngoài.', 'Khối lượng thanh Cu tăng dần trong quá trình pin hoạt động.', 'Ion $\\ce{Zn^{2+}}$ có tính oxi hóa mạnh hơn ion $\\ce{Cu^{2+}}$.'],
        ans: [true, true, true, false],
        sol: '$E^\\circ_{\\text{pin}} = 0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$. Vì $E^\\circ(\\ce{Cu^{2+}/Cu}) > E^\\circ(\\ce{Zn^{2+}/Zn})$ nên $\\ce{Cu^{2+}}$ có tính oxi hóa mạnh hơn.',
      },
    ],
    shorts: [
      { topic: 'Ester', prompt: 'Đun nóng $8{,}8\\text{ g}$ ethyl acetate ($M = 88$) với NaOH dư. Tính khối lượng muối $\\ce{CH3COONa}$ ($M = 82$) thu được (đơn vị: $\\text{g}$).', accepted: ['8.2', '8,2'], num: 8.2, unit: 'g', sol: '$n = 0{,}1\\text{ mol} \\Rightarrow m = 0{,}1 \\cdot 82 = 8{,}2\\text{ g}$.' },
      { topic: 'Carbohydrate', prompt: 'Cho $18\\text{ g}$ glucose ($M = 180$) tráng gương hoàn toàn với $\\ce{AgNO3/NH3}$ dư. Tính khối lượng Ag ($M = 108$) thu được (đơn vị: $\\text{g}$).', accepted: ['21.6', '21,6'], num: 21.6, unit: 'g', sol: '$n_{\\text{glu}} = 0{,}1 \\Rightarrow n_{\\ce{Ag}} = 0{,}2 \\Rightarrow m = 21{,}6\\text{ g}$.' },
      { topic: 'Pin điện', prompt: 'Tính sức điện động chuẩn (đơn vị: $\\text{V}$) của pin Fe–Cu biết $E^\\circ(\\ce{Fe^{2+}/Fe}) = -0{,}44\\text{ V}$ và $E^\\circ(\\ce{Cu^{2+}/Cu}) = +0{,}34\\text{ V}$.', accepted: ['0.78', '0,78'], num: 0.78, unit: 'V', sol: '$E^\\circ_{\\text{pin}} = 0{,}34 - (-0{,}44) = 0{,}78\\text{ V}$.' },
      { topic: 'Amine', prompt: 'Trung hòa hoàn toàn $0{,}2\\text{ mol}$ methylamine ($\\ce{CH3NH2}$) cần vừa đủ bao nhiêu mL dung dịch HCl $1\\text{ M}$?', accepted: ['200'], num: 200, unit: 'mL', sol: '$n_{\\ce{HCl}} = 0{,}2\\text{ mol} \\Rightarrow V = 0{,}2\\text{ L} = 200\\text{ mL}$.' },
    ],
  }),

  // 3. SINH HỌC 12 TN THPT 2027
  buildScienceExam({
    id: 'exam-sinhhoc-12-thpt-2027',
    slug: 'sinh-hoc-12-thpt-2027',
    title: 'Đề chuẩn Sinh học Tốt nghiệp THPT 2027 (ADN · Mendel · Phả hệ · Sinh thái)',
    subjectCode: 'SINH_HOC_THPT',
    tags: ['GDPT 2018', 'Sinh học 12', 'ADN & Di truyền'],
    mcqs: [
      { topic: 'Cơ chế di truyền', prompt: 'Trong quá trình nhân đôi ADN, enzyme nào thực hiện tổng hợp mạch mới theo chiều $5\' \\to 3\'$?', opts: ['ADN polymerase', 'ARN polymerase', 'Ligase', 'Amylase'], ans: 'A', sol: 'ADN polymerase lắp ráp các nucleotide mới theo nguyên tắc bổ sung $5\' \\to 3\'$.' },
      { topic: 'Cơ chế di truyền', prompt: 'Bộ ba mở đầu dịch mã trên mARN là:', opts: ['$5\'\\text{AUG}3\'$', '$5\'\\text{UAA}3\'$', '$5\'\\text{UAG}3\'$', '$5\'\\text{UGA}3\'$'], ans: 'A', sol: 'AUG là bộ ba mở đầu (mã hóa Methionine ở sinh vật nhân thực); UAA, UAG, UGA là 3 bộ ba kết thúc.' },
      { topic: 'Đột biến', prompt: 'Dạng đột biến điểm nào thường gây biến đổi cấu trúc protein nghiêm trọng nhất (dịch khung)?', opts: ['Mất hoặc thêm 1 cặp nucleotide', 'Thay thế 1 cặp A–T bằng T–A', 'Thay thế 1 cặp G–C bằng C–G', 'Thay thế ở bộ ba đồng nghĩa'], ans: 'A', sol: 'Mất/thêm 1 cặp Nu làm dịch khung đọc mã từ vị trí đột biến trở về sau.' },
      { topic: 'Mendel', prompt: 'Phép lai $Aa \\times Aa$ (trội hoàn toàn) cho tỉ lệ kiểu hình ở đời con $F_1$ là:', opts: ['$3:1$', '$1:1$', '$1:2:1$', '$9:3:3:1$'], ans: 'A', sol: 'Kiểu gen $1AA:2Aa:1aa$ → kiểu hình $3$ trội : $1$ lặn.' },
      { topic: 'Di truyền học người', prompt: 'Bố mẹ đều bình thường sinh con gái bị bệnh di truyền. Quy luật di truyền là:', opts: ['Gen lặn trên NST thường', 'Gen trội trên NST thường', 'Gen lặn trên NST X', 'Gen trên NST Y'], ans: 'A', sol: 'Bố mẹ bình thường sinh con bệnh → lặn; bố bình thường sinh con gái bệnh → loại X lặn → NST thường.' },
      { topic: 'Tiến hóa', prompt: 'Nhân tố tiến hóa nào vừa làm thay đổi tần số allele vừa tạo ra allele mới (nguồn nguyên liệu sơ cấp)?', opts: ['Đột biến', 'Chọn lọc tự nhiên', 'Giao phối không ngẫu nhiên', 'Phiêu bạt di truyền'], ans: 'A', sol: 'Đột biến là nguồn nguyên liệu sơ cấp tạo allele mới.' },
      { topic: 'Sinh thái', prompt: 'Trong hệ sinh thái, sinh vật sản xuất (thực vật xanh) thuộc bậc dinh dưỡng cấp:', opts: ['Cấp 1', 'Cấp 2', 'Cấp 3', 'Cấp 4'], ans: 'A', sol: 'Sinh vật tự dưỡng luôn đứng ở bậc dinh dưỡng cấp 1.' },
      { topic: 'Sinh thái', prompt: 'Quan hệ giữa vi khuẩn nốt sần (Rhizobium) và cây họ Đậu là quan hệ:', opts: ['Cộng sinh (cả hai cùng có lợi chặt chẽ)', 'Kí sinh', 'Cạnh tranh', 'Ức chế – cảm nhiễm'], ans: 'A', sol: 'Vi khuẩn cố định đạm cho cây, cây cung cấp chất hữu cơ cho vi khuẩn → Cộng sinh.' },
    ],
    tfs: [
      {
        topic: 'ADN',
        prompt: 'Một đoạn phân tử ADN có $N = 2400$ nucleotide, trong đó $A = 480$ nucleotide.',
        stmts: ['Chiều dài của đoạn ADN là $4080\\text{ \\AA}$.', 'Số nucleotide loại $G$ bằng $720$.', 'Số liên kết hiđrô của đoạn ADN là $H = 3120$.', 'Tỉ lệ phần trăm nucleotide loại $T$ là $30\\%$.'],
        ans: [true, true, true, false],
        sol: '$L = 1200 \\cdot 3{,}4 = 4080\\text{ \\AA}$; $G = 1200 - 480 = 720$; $H = 2(480) + 3(720) = 3120$; $\\%T = \\%A = 480/2400 = 20\\%$.',
      },
      {
        topic: 'Mendel',
        prompt: 'Xét phép lai 2 cặp tính trạng phân li độc lập, trội hoàn toàn: $P: AaBb \\times AaBb$.',
        stmts: ['Đời con $F_1$ có $16$ tổ hợp giao tử.', 'Số loại kiểu gen ở $F_1$ là $9$.', 'Tỉ lệ cá thể mang 2 tính trạng trội ($A\\text{-}B\\text{-}$) là $9/16$.', 'Tỉ lệ cá thể đồng hợp lặn ($aabb$) là $1/4$.'],
        ans: [true, true, true, false],
        sol: '$aabb = \\dfrac{1}{4} \\cdot \\dfrac{1}{4} = \\dfrac{1}{16}$ (không phải $1/4$).',
      },
    ],
    shorts: [
      { topic: 'ADN', prompt: 'Một gen có $N = 3000$ nucleotide và $A = 600$. Tính số liên kết hiđrô $H$ của gen.', accepted: ['3900'], num: 3900, sol: '$G = 1500 - 600 = 900 \\Rightarrow H = 2(600) + 3(900) = 3900$.' },
      { topic: 'Dịch mã', prompt: 'Một gen dài $5100\\text{ \\AA}$ ($N = 3000$) tiến hành dịch mã. Tính số axit amin trong phân tử protein hoàn chỉnh (đã cắt mở đầu).', accepted: ['498'], num: 498, sol: '$N/6 - 2 = 500 - 2 = 498$ axit amin.' },
      { topic: 'Mendel', prompt: 'Phép lai $AaBbDd \\times AaBbDd$ (phân li độc lập) cho tối đa bao nhiêu loại kiểu gen ở $F_1$?', accepted: ['27'], num: 27, sol: '$3 \\times 3 \\times 3 = 27$ kiểu gen.' },
      { topic: 'Quần thể', prompt: 'Quần thể cân bằng Hardy–Weinberg có tần số allele $a = 0{,}2$. Tính tần số kiểu gen đồng hợp trội $AA$ (ghi số thập phân).', accepted: ['0.64', '0,64'], num: 0.64, sol: '$p(A) = 1 - 0{,}2 = 0{,}8 \\Rightarrow AA = p^2 = 0{,}64$.' },
    ],
  }),

  // 4. TIẾNG ANH 12 TN THPT 2027
  {
    id: 'exam-tienganh-12-thpt-2027',
    slug: 'tieng-anh-12-thpt-2027',
    title: 'Đề chuẩn Tiếng Anh Tốt nghiệp THPT 2027 (Form Bộ GD-ĐT mới · 16 Câu trọng tâm)',
    preset: 'THPT_2027',
    grade: 12,
    subjectCode: 'TIENG_ANH_THPT',
    schoolYear: '2026-2027',
    durationMinutes: 50,
    totalScore: 10,
    hcmContextTags: ['GDPT 2018', 'Tiếng Anh 12', 'Grammar · Reading · Rearrangement'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Phần I · Ngữ pháp, Từ vựng & Sắp xếp câu (16 câu)', questionType: 'MCQ', questionCount: 16, pointsPerQuestion: 0.625, totalPoints: 10, scoringNote: '0,625đ / câu' },
    ],
    questions: [
      { q: 'Ho Chi Minh City has launched Metro Line 1, ___ helps reduce traffic congestion significantly.', opts: ['which', 'that', 'who', 'where'], ans: 'A', sol: 'Mệnh đề quan hệ không xác định (có dấu phẩy) thay cho cả mệnh đề trước → dùng **which**.' },
      { q: 'Not only ___ fluent in English, but she also excels at Calculus.', opts: ['is she', 'she is', 'does she', 'she does'], ans: 'A', sol: 'Đảo ngữ với *Not only* đứng đầu câu + tính từ *fluent* → *is she*.' },
      { q: 'Had they left earlier, they ___ the morning train.', opts: ['would not have missed', 'will not miss', 'did not miss', 'would not miss'], ans: 'A', sol: 'Đảo ngữ câu điều kiện loại 3 (*Had + S + V3*) → vế chính *would/could have + V3*.' },
      { q: 'Students are encouraged to ___ single-use plastics at school.', opts: ['cut down on', 'get on with', 'come up with', 'look up to'], ans: 'A', sol: '*cut down on* = cắt giảm.' },
      { q: 'The science competition ___ at the Youth Cultural House next Sunday.', opts: ['will be held', 'will hold', 'holds', 'is holding'], ans: 'A', sol: 'Câu bị động thì Tương lai đơn: *will be + V3/ed*.' },
      { q: '___ the tight deadline, the robotics team completed their prototype.', opts: ['Despite', 'Although', 'Because', 'Even though'], ans: 'A', sol: '*Despite* + cụm danh từ (*the tight deadline*).' },
      { q: 'She suggested ___ a study group to prepare for the national exam.', opts: ['forming', 'to form', 'form', 'formed'], ans: 'A', sol: '*suggest + V-ing*.' },
      { q: 'By 2030, renewable energy ___ a much larger share of Vietnam’s electricity grid.', opts: ['will have accounted for', 'accounted for', 'accounts for', 'has accounted for'], ans: 'A', sol: '*By + mốc tương lai (2030)* → Tương lai hoàn thành (*will have + V3/ed*).' },
      { q: 'Mark the letter to indicate the word CLOSEST in meaning to **“crucial”**: *Critical thinking is **crucial** in the era of AI.*', opts: ['essential', 'optional', 'trivial', 'temporary'], ans: 'A', sol: '*crucial = essential = vital* (thiết yếu, cực kỳ quan trọng).' },
      { q: 'Mark the letter to indicate the word OPPOSITE in meaning to **“preserve”**: *We must **preserve** historic landmarks in Saigon.*', opts: ['destroy', 'protect', 'maintain', 'conserve'], ans: 'A', sol: 'Trái nghĩa với *preserve* (bảo tồn) là *destroy* (phá hủy).' },
      { q: 'Word Form: *Artificial intelligence offers ___ learning paths for every student.*', opts: ['personalized', 'personalize', 'personality', 'personally'], ans: 'A', sol: 'Trước cụm danh từ *learning paths* cần tính từ → *personalized* (cá nhân hóa).' },
      { q: 'Collocation: *Regular practice will help you ___ great progress in Chemistry.*', opts: ['make', 'do', 'take', 'get'], ans: 'A', sol: 'Cụm từ cố định: **make progress** (tiến bộ).' },
      { q: '___ in 1880, Saigon Central Post Office remains an architectural icon.', opts: ['Built', 'Building', 'Having build', 'To build'], ans: 'A', sol: 'Rút gọn mệnh đề trạng ngữ dạng bị động → Quá khứ phân từ (**Built**).' },
      { q: 'It is high time students ___ how to manage their screen time effectively.', opts: ['learned', 'learn', 'will learn', 'have learned'], ans: 'A', sol: 'Cấu trúc *It is high time + S + V2/ed* (đã đến lúc phải làm gì).' },
      { q: 'The more carefully you check the units in Physics, ___ mistakes you will make.', opts: ['the fewer', 'the less', 'the fewest', 'fewer'], ans: 'A', sol: 'So sánh kép + danh từ đếm được số nhiều (*mistakes*) → **the fewer**.' },
      { q: '**Rearrangement (Form 2027):** Arrange into a logical email: (a) First, set a 25-minute timer. (b) Dear Minh, here is how to stay focused. (c) Finally, review your notes for 5 minutes. (d) Best wishes, Lan.', opts: ['b – a – c – d', 'a – b – c – d', 'b – c – a – d', 'd – b – a – c'], ans: 'A', sol: 'Thứ tự thư chuẩn: Lời chào (b) → First (a) → Finally (c) → Kết thư (d).' },
    ].map((item, idx) => {
      const keys: McqOptionKey[] = ['A', 'B', 'C', 'D']
      const shift = (idx * 3 + 1) % 4
      const rotated = item.opts.map((_, i) => item.opts[(i - shift + 4) % 4])
      return {
        id: `exam-en12-q-${idx + 1}`,
        examId: 'exam-tienganh-12-thpt-2027',
        sectionIndex: 1,
        sectionLabel: 'Phần I · Tiếng Anh TN THPT 2027',
        questionOrder: idx + 1,
        questionType: 'MCQ' as const,
        cognitiveLevel: (idx < 6 ? 'BIET' : idx < 12 ? 'HIEU' : 'VAN_DUNG') as 'BIET' | 'HIEU' | 'VAN_DUNG',
        topicTag: 'Tiếng Anh 12 · GDPT 2018',
        promptMd: item.q,
        options: keys.map((k, i) => ({ key: k, textMd: rotated[i] })),
        correctAnswer: { key: keys[shift] },
        maxScore: 0.625,
        scoringRule: { mode: 'ALL_OR_NOTHING' as const, points: 0.625 },
        solutionMd: item.sol,
      }
    }),
  },
]
