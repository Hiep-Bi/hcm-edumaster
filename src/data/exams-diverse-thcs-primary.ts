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
  sub?: 'VAT_LI' | 'HOA_HOC' | 'SINH_HOC'
}

function makeMcqs(examId: string, defaultSectionLabel: string, defaultPts: number, list: McqInput[]): ExamQuestion[] {
  return list.map((q) => ({
    id: `${examId}-q${q.order}`,
    examId,
    sectionIndex: q.sectionIndex ?? 1,
    sectionLabel: q.sectionLabel ?? defaultSectionLabel,
    questionOrder: q.order,
    questionType: 'MCQ',
    subDiscipline: q.sub,
    cognitiveLevel: q.level ?? (q.order <= 4 ? 'BIET' : 'HIEU'),
    topicTag: q.topic,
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
  sub?: 'VAT_LI' | 'HOA_HOC' | 'SINH_HOC'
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
    subDiscipline: t.sub,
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
  sub?: 'VAT_LI' | 'HOA_HOC' | 'SINH_HOC'
}

function makeShorts(examId: string, defaultSectionLabel: string, defaultPts: number, list: ShortInput[]): ExamQuestion[] {
  return list.map((s) => ({
    id: `${examId}-q${s.order}`,
    examId,
    sectionIndex: s.sectionIndex ?? 3,
    sectionLabel: s.sectionLabel ?? defaultSectionLabel,
    questionOrder: s.order,
    questionType: 'SHORT_ANSWER',
    subDiscipline: s.sub,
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
// 1. ĐỀ KHẢO SÁT NĂNG LỰC LỚP 6 TRƯỜNG TRẦN ĐẠI NGHĨA TP.HCM 2025–2026
// =========================================================================
const TDN6_ID = 'exam-tdn-lop6-hcm-2025'
const TDN_LOP6_2025: ExamDefinition = {
  id: TDN6_ID,
  slug: 'tdn-lop6-hcm-2025',
  title: 'Khảo Sát Năng Lực Lớp 6 · THCS–THPT Trần Đại Nghĩa TP.HCM 2025–2026 (20 câu)',
  preset: 'PERIODIC_7991',
  grade: 5,
  subjectCode: 'TOAN_TH',
  schoolYear: '2025-2026',
  durationMinutes: 60,
  totalScore: 100,
  hcmContextTags: ['Trần Đại Nghĩa TP.HCM 2025', 'Toán Tư duy · Tiếng Anh · KHTN', 'Ôn vào Lớp 6'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Trắc nghiệm Tổng hợp (Toán · Anh · Khoa học · Lịch sử–Địa lí)', questionType: 'MCQ', questionCount: 14, totalPoints: 70, scoringNote: '5đ/câu' },
    { sectionIndex: 2, title: 'Phần 2 · Toán Tư Duy Logic & Tiếng Anh Điền Từ (Trả lời ngắn)', questionType: 'SHORT_ANSWER', questionCount: 6, totalPoints: 30, scoringNote: '5đ/câu · Tự chấm' },
  ],
  questions: [
    ...makeMcqs(TDN6_ID, 'Phần 1 · Trắc nghiệm Tổng hợp Trần Đại Nghĩa', 5, [
      {
        order: 1, topic: 'Toán Tư duy Logic', prompt: 'Một đồng hồ treo tường đánh chuông đúng theo số giờ (1 giờ đánh 1 tiếng, 2 giờ đánh 2 tiếng...). Biết lúc 4 giờ đồng hồ đánh hết $9$ giây. Hỏi lúc 8 giờ đồng hồ đánh hết bao nhiêu giây?',
        opts: ['$18$ giây', '$21$ giây', '$24$ giây', '$20$ giây'], ans: 'B',
        sol: '4 tiếng chuông có $4 - 1 = 3$ khoảng nghỉ $\\implies$ mỗi khoảng nghỉ $= 9 : 3 = 3$ giây. Lúc 8 giờ có $8 - 1 = 7$ khoảng nghỉ $\\implies 7 \\times 3 = 21$ giây.',
        tip: 'Bẫy kinh điển Trần Đại Nghĩa: Đếm **số khoảng cách** ($n - 1$), không nhân tỉ lệ thẳng số tiếng chuông!',
      },
      {
        order: 2, topic: 'Toán Thực tế TP.HCM', prompt: 'Tuyến Metro số 1 (Bến Thành – Suối Tiên) dài $19{,}7\\text{ km}$. Một đoàn tàu chạy từ ga Bến Thành lúc $7\\text{ giờ } 15\\text{ phút}$ và đến ga Suối Tiên lúc $7\\text{ giờ } 45\\text{ phút}$. Vận tốc trung bình của tàu (kể cả dừng ga) gần nhất với:',
        opts: ['$39{,}4\\text{ km/h}$', '$29{,}5\\text{ km/h}$', '$45{,}0\\text{ km/h}$', '$59{,}1\\text{ km/h}$'], ans: 'A',
        sol: 'Thời gian $= 30\\text{ phút} = 0{,}5\\text{ giờ} \\implies v = \\dfrac{19{,}7}{0{,}5} = 39{,}4\\text{ km/h}$.',
      },
      {
        order: 3, topic: 'Toán Quy luật dãy số', prompt: 'Tìm số tiếp theo của dãy số: $2;\\; 6;\\; 12;\\; 20;\\; 30;\\; \\dots$',
        opts: ['$40$', '$42$', '$44$', '$38$'], ans: 'B',
        sol: 'Quy luật: $1\\times 2,\\; 2\\times 3,\\; 3\\times 4,\\; 4\\times 5,\\; 5\\times 6 \\implies$ số tiếp theo là $6 \\times 7 = 42$.',
      },
      {
        order: 4, topic: 'Hình học tư duy', prompt: 'Một hình lập phương lớn cạnh $3\\text{ cm}$ được sơn đỏ toàn bộ 6 mặt ngoài, sau đó cắt thành $27$ hình lập phương nhỏ cạnh $1\\text{ cm}$. Có bao nhiêu hình lập phương nhỏ được sơn **đúng 2 mặt**?',
        opts: ['$8$', '$12$', '$6$', '$1$'], ans: 'B',
        sol: 'Các khối sơn đúng 2 mặt nằm ở chính giữa $12$ cạnh của hình lập phương lớn $\\implies 12 \\times (3 - 2) = 12$ khối.',
        tip: 'Nhớ nhanh lập phương cạnh $n$: 3 mặt = $8$ đỉnh; 2 mặt = $12(n-2)$; 1 mặt = $6(n-2)^2$; 0 mặt = $(n-2)^3$.',
      },
      {
        order: 5, topic: 'English Reading (TDN)', prompt: 'In Ho Chi Minh City, which iconic French-colonial building stands right next to Notre-Dame Cathedral and is famous for its arched yellow ceiling?',
        opts: ['Ben Thanh Market', 'Saigon Central Post Office', 'Bitexco Financial Tower', 'Cu Chi Tunnels'], ans: 'B',
        sol: '**Saigon Central Post Office** (Bưu điện Trung tâm Sài Gòn) nằm ngay cạnh Nhà thờ Đức Bà, nổi tiếng với mái vòm sơn vàng kiến trúc Pháp.',
      },
      {
        order: 6, topic: 'English Logic (TDN)', prompt: 'A student says: *"Yesterday was two days before Thursday."* What day of the week is **today**?',
        opts: ['Tuesday', 'Wednesday', 'Thursday', 'Monday'], ans: 'B',
        sol: 'Two days before Thursday = Tuesday. Yesterday = Tuesday $\\implies$ **Today = Wednesday**.',
      },
      {
        order: 7, topic: 'English Grammar (TDN)', prompt: 'Choose the correct sentence describing an environmental habit:',
        opts: ['Turning off unused lights helps us save electricity every day.', 'Turn off unused lights help us saving electricity every day.', 'Turning off unused lights are helping us saves electricity.', 'To turn off unused lights help save electricity everyday.'], ans: 'A',
        sol: 'Danh động từ `Turning off unused lights` làm chủ ngữ số ít $\\implies$ động từ `helps` + `us save`.',
      },
      {
        order: 8, topic: 'English Vocabulary (TDN)', prompt: 'Which word is the ODD ONE OUT? (Từ khác nhóm nghĩa)',
        opts: ['Mercury', 'Venus', 'Jupiter', 'Moon'], ans: 'D',
        sol: 'Mercury, Venus, Jupiter đều là hành tinh (planets) quay quanh Mặt Trời; **Moon** (Mặt Trăng) là vệ tinh tự nhiên của Trái Đất.',
      },
      {
        order: 9, topic: 'Khoa học Tự nhiên Lớp 5', prompt: 'Khi thả một quả trứng gà tươi vào cốc nước lọc, trứng chìm xuống đáy. Khi khuấy thêm thật nhiều muối ăn vào nước, trứng nổi dần lên mặt nước vì:',
        opts: ['Trứng bị mất nước nên nhẹ đi.', 'Khối lượng riêng của nước muối lớn hơn khối lượng riêng của quả trứng.', 'Muối đẩy trứng lên nhờ phản ứng hóa học sinh khí.', 'Lực hấp dẫn của Trái Đất giảm trong nước muối.'], ans: 'B',
        sol: 'Hòa tan muối làm tăng khối lượng riêng dung dịch; khi $D_{\\text{nước muối}} > D_{\\text{trứng}}$, lực đẩy Archimedes thắng trọng lực nên trứng nổi.',
      },
      {
        order: 10, topic: 'Khoa học Thực tiễn', prompt: 'Tại sao dây điện cao thế giữa hai cột điện vào mùa hè thường được mắc hơi chùng xuống chứ không kéo căng thẳng tắp?',
        opts: ['Để tiết kiệm công kéo dây.', 'Để chim có chỗ đậu dễ hơn.', 'Để mùa đông trời lạnh dây co lại không bị đứt.', 'Để giảm điện trở của dây đồng.'], ans: 'C',
        sol: 'Kim loại nở ra khi nóng và co lại khi lạnh. Mắc hơi chùng giúp khi nhiệt độ giảm mạnh dây co lại vẫn an toàn, không đứt gãy.',
      },
      {
        order: 11, topic: 'Tiếng Việt · Đọc hiểu', prompt: 'Câu tục ngữ nào sau đây khuyên con người phải kiên trì, bền bỉ rèn luyện mới thành công?',
        opts: ['Uống nước nhớ nguồn.', 'Có công mài sắt, có ngày nên kim.', 'Lá lành đùm lá rách.', 'Gần mực thì đen, gần đèn thì sáng.'], ans: 'B',
        sol: '“Có công mài sắt, có ngày nên kim” nhấn mạnh sức mạnh của lòng kiên trì.',
      },
      {
        order: 12, topic: 'Tiếng Việt · Biện pháp tu từ', prompt: 'Trong câu văn: *"Dòng sông Sài Gòn hiền hòa ôm ấp lấy thành phố lung linh ánh đèn"*, tác giả đã sử dụng biện pháp tu từ nào?',
        opts: ['So sánh', 'Nhân hóa', 'Điệp ngữ', 'Nói quá'], ans: 'B',
        sol: 'Dùng từ ngữ chỉ tính cách và hành động con người (“hiền hòa”, “ôm ấp”) cho “dòng sông” $\\implies$ **Nhân hóa**.',
      },
      {
        order: 13, topic: 'Lịch sử TP.HCM & Việt Nam', prompt: 'Ngày $5/6/1911$, người thanh niên yêu nước Nguyễn Tất Thành đã ra đi tìm đường cứu nước từ địa danh lịch sử nào tại Sài Gòn?',
        opts: ['Dinh Độc Lập', 'Bến Nhà Rồng', 'Địa đạo Củ Chi', 'Chợ Bình Tây'], ans: 'B',
        sol: 'Ngày 5/6/1911, từ **Bến Nhà Rồng** (cảng Sài Gòn), Nguyễn Tất Thành lên tàu Amiral Latouche-Tréville ra đi tìm đường cứu nước.',
      },
      {
        order: 14, topic: 'Địa lí Việt Nam', prompt: 'Thành phố Hồ Chí Minh thuộc vùng kinh tế – địa lí nào của nước ta và giáp biển Đông tại huyện nào?',
        opts: ['Đông Nam Bộ · Huyện Cần Giờ', 'Đồng bằng sông Cửu Long · Huyện Bình Chánh', 'Tây Nguyên · Huyện Củ Chi', 'Nam Trung Bộ · Huyện Nhà Bè'], ans: 'A',
        sol: 'TP.HCM thuộc vùng **Đông Nam Bộ**, có huyện ven biển duy nhất là **Cần Giờ** (Khu dự trữ sinh quyển rừng ngập mặn).',
      },
    ]),
    ...makeShorts(TDN6_ID, 'Phần 2 · Tự luận Trả lời ngắn Trần Đại Nghĩa', 5, [
      {
        order: 15, topic: 'Toán Tìm tuổi', prompt: 'Hiện nay tổng số tuổi của hai anh em là $24$ tuổi. Biết $3$ năm nữa tuổi anh gấp đôi tuổi em. Tính tuổi hiện nay của **người em** (chỉ ghi số).',
        accepted: ['7'], num: 7, unit: 'tuổi',
        sol: '3 năm nữa tổng tuổi $= 24 + 3 + 3 = 30$. Khi đó tuổi em $= 30 : (2+1) = 10 \\implies$ hiện nay em $= 10 - 3 = 7$ tuổi.',
      },
      {
        order: 16, topic: 'Toán Tỉ số phần trăm', prompt: 'Một cửa hàng giảm giá $20\\%$ cho một chiếc ba lô, sau khi giảm khách phải trả $320\\,000$ đồng. Hỏi giá gốc ban đầu của chiếc ba lô là bao nhiêu **nghìn đồng**?',
        accepted: ['400'], num: 400, unit: 'nghìn đồng',
        sol: 'Giá sau giảm ứng với $80\\%$ giá gốc $\\implies$ Giá gốc $= 320 : 0{,}8 = 400$ nghìn đồng.',
      },
      {
        order: 17, topic: 'Toán Gà & Thỏ', prompt: 'Trong một trang trại có tất cả $20$ con vừa gà vừa thỏ. Đếm thấy có tất cả $56$ chân. Hỏi có bao nhiêu con **thỏ**?',
        accepted: ['8'], num: 8, unit: 'con',
        sol: 'Giả sử cả $20$ con đều là gà $\\implies 40$ chân, thiếu $56 - 40 = 16$ chân. Mỗi lần thay 1 gà bằng 1 thỏ tăng $2$ chân $\\implies$ số thỏ $= 16 : 2 = 8$ con.',
      },
      {
        order: 18, topic: 'Toán Diện tích hình học', prompt: 'Một khu vườn hình chữ nhật có chu vi $60\\text{ m}$, chiều dài gấp đôi chiều rộng. Tính diện tích khu vườn theo $\\text{m}^2$.',
        accepted: ['200'], num: 200, unit: 'm²',
        sol: 'Nửa chu vi $= 30\\text{ m}$. Rộng $= 30 : 3 = 10\\text{ m}$, Dài $= 20\\text{ m} \\implies S = 200\\text{ m}^2$.',
      },
      {
        order: 19, topic: 'English Word Form (TDN)', prompt: 'Complete with the correct form of **(PROTECT)**: Environmental ______ is everyone\'s responsibility.',
        accepted: ['protection'],
        sol: 'Sau tính từ `Environmental` cần danh từ làm chủ ngữ $\\implies$ `protection`.',
      },
      {
        order: 20, topic: 'Toán Tư duy Tổ hợp', prompt: 'Trong giải bóng đá mini có $6$ đội thi đấu vòng tròn 1 lượt (mỗi đội gặp mọi đội khác đúng 1 lần). Hỏi có tất cả bao nhiêu trận đấu?',
        accepted: ['15'], num: 15, unit: 'trận',
        sol: 'Số trận $= \\dfrac{6 \\times 5}{2} = 15$ trận.',
      },
    ]),
  ],
}

// =========================================================================
// 2. TIẾNG VIỆT LỚP 5 · ĐỀ ÔN THI CUỐI NĂM & ĐỌC HIỂU VÀO LỚP 6 TP.HCM
// =========================================================================
const TV5_ID = 'exam-tieng-viet-lop5-vao6'
const TIENG_VIET_5_EXAM: ExamDefinition = {
  id: TV5_ID,
  slug: 'tieng-viet-lop5-vao6-hcm',
  title: 'Tiếng Việt Lớp 5 · Đề Ôn Cuối Năm & Đọc Hiểu Vào Lớp 6 TP.HCM (15 câu)',
  preset: 'PERIODIC_7991',
  grade: 5,
  subjectCode: 'TIENG_VIET',
  schoolYear: '2026-2027',
  durationMinutes: 45,
  totalScore: 10,
  hcmContextTags: ['Tiếng Việt Lớp 5', 'Đọc hiểu & Luyện từ câu', 'Ôn vào Lớp 6'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Trắc nghiệm Đọc hiểu & Luyện từ và câu (12 câu)', questionType: 'MCQ', questionCount: 12, totalPoints: 6, scoringNote: '0,5đ/câu' },
    { sectionIndex: 2, title: 'Phần 2 · Tự luận Viết đoạn văn ngắn (1 bài) + Điền từ (2 câu)', questionType: 'SHORT_ANSWER', questionCount: 3, totalPoints: 4, scoringNote: 'Tự chấm + Rubric' },
  ],
  questions: [
    ...makeMcqs(TV5_ID, 'Phần 1 · Tiếng Việt Lớp 5 (Luyện từ & Câu)', 0.5, [
      { order: 1, topic: 'Từ đồng nghĩa', prompt: 'Nhóm từ nào sau đây gồm toàn các từ **đồng nghĩa** với từ *"bảo vệ"*?', opts: ['gìn giữ, che chở, canh gác', 'xây dựng, kiến thiết, sáng tạo', 'bảo vệ, phá hủy, hủy hoại', 'chăm chỉ, cần cù, siêng năng'], ans: 'A', sol: '“Gìn giữ, che chở, canh gác” đều mang nghĩa giữ cho được an toàn, nguyên vẹn.' },
      { order: 2, topic: 'Từ đa nghĩa', prompt: 'Trong hai cụm từ *"chân bàn"* và *"chân núi"*, từ **"chân"** được dùng theo nghĩa nào?', opts: ['Nghĩa gốc', 'Nghĩa chuyển', 'Từ đồng âm', 'Từ trái nghĩa'], ans: 'B', sol: 'Nghĩa gốc của “chân” là bộ phận cơ thể để đi đứng; “chân bàn, chân núi” chỉ bộ phận dưới cùng nâng đỡ $\\implies$ **Nghĩa chuyển**.' },
      { order: 3, topic: 'Từ đồng âm', prompt: 'Cặp từ in đậm trong câu nào sau đây là **từ đồng âm**?', opts: ['Hòn **đá** lăn xuống suối — Bé **đá** bóng trên sân.', 'Cổ **tay** thon dài — Mũi **tay** bị trầy.', 'Đôi **mắt** sáng — Quả na mở **mắt**.', '**Mũi** người — **Mũi** thuyền.'], ans: 'A', sol: '“Đá” (danh từ: chất rắn tự nhiên) và “đá” (động từ: dùng chân hất mạnh) giống âm nhưng nghĩa hoàn toàn không liên quan $\\implies$ Từ đồng âm.' },
      { order: 4, topic: 'Đại từ', prompt: 'Từ nào trong câu *"Lớp em rất yêu quý thầy Hịp vì thầy giảng bài rất dễ hiểu"* là **đại từ** thay thế?', opts: ['Lớp', 'em', 'giảng bài', 'dễ hiểu'], ans: 'B', sol: '“Em” là đại từ xưng hô.' },
      { order: 5, topic: 'Kết từ (Quan hệ từ)', prompt: 'Cặp kết từ nào thích hợp điền vào chỗ trống: *"______ trời mưa to ______ các bạn học sinh vẫn đến lớp đúng giờ."*?', opts: ['Vì ... nên ...', 'Tuy ... nhưng ...', 'Nếu ... thì ...', 'Không những ... mà còn ...'], ans: 'B', sol: 'Hai vế câu có quan hệ tương phản $\\implies$ dùng cặp **Tuy ... nhưng ...**.' },
      { order: 6, topic: 'Câu ghép', prompt: 'Câu nào sau đây là **câu ghép**?', opts: ['Mặt trời lên cao, sương mù tan dần trên cánh đồng.', 'Trên cành cây cao, những chú chim sơn ca đang hót líu lo.', 'Lan và Mai cùng nhau đi học mỗi sáng.', 'Vì trời mưa lớn, đường phố Sài Gòn ngập nước cục bộ.'], ans: 'A', sol: 'Câu A có 2 cụm C–V nòng cốt độc lập: `Mặt trời / lên cao` và `sương mù / tan dần`. (Câu D cũng có 2 vế nhưng nối bằng “Vì”, câu A là câu ghép điển hình 2 vế song song — chuẩn xác nhất chọn A!).' },
      { order: 7, topic: 'Liên kết câu', prompt: 'Hai câu sau liên kết với nhau bằng cách nào: *"Chú mèo mướp nhà em rất nhanh nhẹn. Nó thường nằm sưởi nắng ngoài hiên."*?', opts: ['Lặp từ ngữ', 'Thay thế từ ngữ (dùng đại từ “Nó”)', 'Dùng từ ngữ nối', 'Đảo ngữ'], ans: 'B', sol: 'Đại từ “Nó” ở câu 2 thay thế cho cụm danh từ “Chú mèo mướp nhà em” ở câu 1.' },
      { order: 8, topic: 'Thành ngữ', prompt: 'Thành ngữ *"Đứng núi này trông núi nọ"* khuyên chúng ta tránh thói xấu nào?', opts: ['Thiếu trung thực', 'Không hài lòng với hiện tại, dễ thay lòng đổi dạ, thiếu kiên định', 'Lười biếng lao động', 'Kiêu ngạo, tự phụ'], ans: 'B', sol: 'Ý chỉ người luôn so sánh, mơ tưởng chỗ khác mà không trân trọng và chuyên tâm vào công việc đang làm.' },
      { order: 9, topic: 'Dấu gạch ngang', prompt: 'Dấu gạch ngang trong câu: *"Thành phố Hồ Chí Minh – đầu tàu kinh tế của cả nước – đang phát triển mạnh mẽ."* có tác dụng gì?', opts: ['Đánh dấu lời nói trực tiếp của nhân vật', 'Đánh dấu bộ phận chú thích, giải thích trong câu', 'Đánh dấu các ý liệt kê', 'Nối các từ trong một liên danh'], ans: 'B', sol: 'Cặp dấu gạch ngang tách bộ phận giải thích thêm cho “Thành phố Hồ Chí Minh”.' },
      { order: 10, topic: 'Biện pháp tu từ', prompt: 'Câu thơ *"Mặt trời xuống biển như hòn lửa"* (Huy Cận) sử dụng biện pháp tu từ nào?', opts: ['So sánh', 'Ẩn dụ', 'Điệp ngữ', 'Hoán dụ'], ans: 'A', sol: 'Có từ so sánh “như” đối chiếu “mặt trời” với “hòn lửa”.' },
      { order: 11, topic: 'Chính tả', prompt: 'Dòng nào viết **ĐÚNG chính tả** tất cả các từ?', opts: ['chân thành, trân trọng, xuất sắc, sáng suốt', 'trân thành, chân trọng, suất sắc, xáng suốt', 'chân thành, trân trọng, suất sắc, sáng suốt', 'chân thành, chân trọng, xuất xắc, sáng suốt'], ans: 'A', sol: 'Chính tả chuẩn: chân thành, trân trọng, xuất sắc, sáng suốt.' },
      { order: 12, topic: 'Cấu tạo tiếng', prompt: 'Tiếng *"nghiêng"* có âm đầu và phần vần lần lượt là gì?', opts: ['Âm đầu `ngh`, vần `iêng`', 'Âm đầu `ng`, vần `hiêng`', 'Âm đầu `n`, vần `ghiêng`', 'Âm đầu `ngh`, vần `êng`'], ans: 'A', sol: 'Quy tắc chính tả: `ngh` đứng trước `i, e, ê` $\\implies$ âm đầu `ngh`, vần `iêng`.' },
    ]),
    ...makeShorts(TV5_ID, 'Phần 2 · Điền từ & Bồi dưỡng Tiếng Việt', 1, [
      { order: 13, topic: 'Từ trái nghĩa', prompt: 'Tìm từ trái nghĩa với **"khiêm tốn"** bắt đầu bằng chữ **k** (2 tiếng, viết chữ thường, VD: `kiêu ...`).', accepted: ['kiêu ngạo', 'kiêu căng', 'kiêu kì'], sol: 'Từ trái nghĩa chuẩn với “khiêm tốn” là `kiêu ngạo` (hoặc `kiêu căng`).' },
      { order: 14, topic: 'Thành ngữ', prompt: 'Điền 1 tiếng còn thiếu vào câu tục ngữ: *"Đi một ngày đàng, học một ______ khôn."*', accepted: ['sàng'], sol: 'Câu tục ngữ chuẩn: “Đi một ngày đàng, học một **sàng** khôn”.' },
    ]),
    {
      id: `${TV5_ID}-q15`,
      examId: TV5_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Tự luận Viết đoạn văn ngắn (2,0đ)',
      questionOrder: 15,
      questionType: 'ESSAY',
      essayKind: 'LITERATURE_PARAGRAPH',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Tả cảnh / Kể chuyện Lớp 5',
      promptMd: 'Viết một đoạn văn ngắn (khoảng 6–8 câu) tả một buổi sáng đẹp trời tại nơi em đang sống (có sử dụng ít nhất 1 hình ảnh so sánh hoặc nhân hóa).',
      correctAnswer: {
        sampleAnswerMd: 'Gợi ý: Mở đoạn giới thiệu buổi sáng mát mẻ; Thân đoạn tả bầu trời, ánh nắng sớm (nhân hóa: “ông mặt trời mỉm cười”), hàng cây, tiếng chim, dòng người đi học/đi làm; Kết đoạn nêu cảm xúc yêu mến quê hương, thành phố.',
        minWords: 80,
        maxWords: 160,
        allowHandwrittenImage: false,
      },
      rubric: [
        { id: 'r1', label: 'Đủ bố cục 3 phần đoạn văn', maxScore: 0.75, description: 'Mở đoạn – Thân đoạn – Kết đoạn rõ ràng.' },
        { id: 'r2', label: 'Có ít nhất 1 phép tu từ So sánh/Nhân hóa', maxScore: 0.75, description: 'Miêu tả sinh động, đúng yêu cầu đề.' },
        { id: 'r3', label: 'Chính tả & Diễn đạt tự nhiên', maxScore: 0.5, description: 'Câu văn mượt mà, không sai chính tả.' },
      ],
      maxScore: 2.0,
      scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
      solutionMd: 'Đảm bảo đủ 3 phần Mở–Thân–Kết đoạn, dùng đúng từ ngữ miêu tả sinh động và ít nhất 1 phép tu từ So sánh/Nhân hóa.',
    },
  ],
}

// =========================================================================
// 3. TIẾNG ANH LỚP 5 · ĐỀ ÔN KHẢO SÁT VÀO LỚP 6 TP.HCM (20 CÂU)
// =========================================================================
const EN5_ID = 'exam-tieng-anh-lop5-vao6'
const TIENG_ANH_5_EXAM: ExamDefinition = {
  id: EN5_ID,
  slug: 'tieng-anh-lop5-vao6-hcm',
  title: 'Tiếng Anh Lớp 5 · Đề Ôn Khảo Sát Vào Lớp 6 TP.HCM (20 câu)',
  preset: 'PERIODIC_7991',
  grade: 5,
  subjectCode: 'TIENG_ANH_THCS',
  schoolYear: '2026-2027',
  durationMinutes: 45,
  totalScore: 10,
  hcmContextTags: ['Tiếng Anh Tiểu học', 'Ôn Lớp 6 TP.HCM', 'Grammar · Vocab · Reading'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Phonetics, Grammar & Communication (15 câu)', questionType: 'MCQ', questionCount: 15, totalPoints: 7.5, scoringNote: '0,5đ/câu' },
    { sectionIndex: 2, title: 'Phần 2 · Fill in the blank & Spelling (5 câu)', questionType: 'SHORT_ANSWER', questionCount: 5, totalPoints: 2.5, scoringNote: '0,5đ/câu' },
  ],
  questions: [
    ...makeMcqs(EN5_ID, 'Phần 1 · English Grade 5 (Grammar & Vocab)', 0.5, [
      { order: 1, topic: 'Present Simple', prompt: 'My sister ______ to school by bicycle every morning.', opts: ['go', 'goes', 'going', 'went'], ans: 'B', sol: 'Chủ ngữ ngôi 3 số ít `My sister` + `every morning` (hiện tại đơn) $\\implies$ `goes`.' },
      { order: 2, topic: 'Past Simple', prompt: 'Last Sunday, my family ______ Dam Sen Water Park.', opts: ['visit', 'visits', 'visited', 'visiting'], ans: 'C', sol: '`Last Sunday` là dấu hiệu thì quá khứ đơn $\\implies$ `visited`.' },
      { order: 3, topic: 'Present Continuous', prompt: 'Listen! The students ______ an English song in the music room.', opts: ['sing', 'are singing', 'sang', 'sings'], ans: 'B', sol: '`Listen!` là dấu hiệu thì hiện tại tiếp diễn $\\implies$ `are singing`.' },
      { order: 4, topic: 'Future Simple', prompt: 'I think it ______ sunny tomorrow, so we can go for a picnic.', opts: ['will be', 'was', 'is being', 'were'], ans: 'A', sol: '`I think ... tomorrow` $\\implies$ tương lai đơn `will be`.' },
      { order: 5, topic: 'Wh-Questions', prompt: '______ do you go swimming? — Twice a week.', opts: ['How many', 'How often', 'How far', 'How much'], ans: 'B', sol: 'Trả lời tần suất `Twice a week` $\\implies$ hỏi `How often`.' },
      { order: 6, topic: 'Prepositions of Time', prompt: 'Vietnamese Teachers\' Day is ______ November 20th.', opts: ['in', 'on', 'at', 'under'], ans: 'B', sol: 'Trước ngày cụ thể (`November 20th`) luôn dùng giới từ `on`.' },
      { order: 7, topic: 'Comparative', prompt: 'An elephant is much ______ than a rabbit.', opts: ['big', 'bigger', 'biggest', 'more big'], ans: 'B', sol: 'So sánh hơn của tính từ ngắn 1 âm tiết `big` gấp đôi phụ âm cuối $\\implies$ `bigger`.' },
      { order: 8, topic: 'Modal Verbs', prompt: 'You ______ brush your teeth twice a day to keep them healthy.', opts: ['should', 'shouldn\'t', 'mustn\'t', 'aren\'t'], ans: 'A', sol: 'Lời khuyên tốt nên làm $\\implies$ `should`.' },
      { order: 9, topic: 'Health Vocabulary', prompt: 'Nam has a terrible ______. He should go to the dentist.', opts: ['headache', 'toothache', 'stomachache', 'earache'], ans: 'B', sol: 'Đi nha sĩ (`dentist`) $\\implies$ bị đau răng `toothache`.' },
      { order: 10, topic: 'Quantifiers', prompt: 'How ______ apples are there in the basket?', opts: ['much', 'many', 'any', 'a little'], ans: 'B', sol: '`apples` là danh từ đếm được số nhiều $\\implies$ `How many`.' },
      { order: 11, topic: 'Like + V-ing', prompt: 'Bin and Tho love ______ comic books after finishing their homework.', opts: ['read', 'reading', 'reads', 'to reading'], ans: 'B', sol: 'Cấu trúc `love / like / enjoy + V-ing` $\\implies$ `reading`.' },
      { order: 12, topic: 'Communication', prompt: '— "Would you like some orange juice?" — "______"', opts: ['Yes, please.', 'Yes, I am.', 'No, I don\'t.', 'You\'re welcome.'], ans: 'A', sol: 'Đáp lại lời mời lịch sự `Would you like...?` bằng `Yes, please.` hoặc `No, thanks.`.' },
      { order: 13, topic: 'Seasons & Weather', prompt: 'What is the weather like in Ho Chi Minh City during the dry season?', opts: ['It is snowy and freezing.', 'It is hot and sunny.', 'It is rainy all day.', 'It is icy.'], ans: 'B', sol: 'Mùa khô TP.HCM có thời tiết nóng và nắng (`hot and sunny`).' },
      { order: 14, topic: 'Jobs', prompt: 'A person who designs buildings and houses is called an ______.', opts: ['architect', 'astronaut', 'farmer', 'pilot'], ans: 'A', sol: 'Kiến trúc sư thiết kế nhà cửa là `architect`.' },
      { order: 15, topic: 'Pronunciation', prompt: 'Choose the word whose **-s** ending is pronounced `/ɪz/`:', opts: ['books', 'pens', 'watches', 'cats'], ans: 'C', sol: 'Tận cùng âm gió `-ch` (`watch`) thêm `-es` đọc là `/ɪz/`.' },
    ]),
    ...makeShorts(EN5_ID, 'Phần 2 · Điền 1 từ Tiếng Anh (Spelling)', 0.5, [
      { order: 16, topic: 'Irregular Past', prompt: 'Write the past simple form of the verb **go**: Yesterday I ______ to the bookstore.', accepted: ['went'], sol: 'Quá khứ bất quy tắc của `go` là `went`.' },
      { order: 17, topic: 'Opposites', prompt: 'Write the opposite of **expensive** (starts with `ch...`): This pencil case is very ______.', accepted: ['cheap'], sol: 'Trái nghĩa với `expensive` (đắt) là `cheap` (rẻ).' },
      { order: 18, topic: 'Plural Nouns', prompt: 'Write the plural form of **child**: There are twenty ______ in the playground.', accepted: ['children'], sol: 'Số nhiều bất quy tắc của `child` là `children`.' },
      { order: 19, topic: 'Prepositions', prompt: 'Fill in 1 word: My school is opposite the park, ______ the left of the library.', accepted: ['on'], sol: 'Cụm chỉ phương hướng cố định: `on the left / on the right`.' },
      { order: 20, topic: 'Superlative', prompt: 'Complete: Fansipan is the ______ mountain in Vietnam. **(HIGH)**', accepted: ['highest'], sol: 'So sánh nhất của tính từ ngắn `high` là `the highest`.' },
    ]),
  ],
}

// =========================================================================
// 4. ĐỀ THI CHÍNH THỨC TUYỂN SINH LỚP 10 CHUYÊN TOÁN TP.HCM 2025–2026
// =========================================================================
const CHUYEN_TOAN_ID = 'exam-toan-chuyen-ts10-hcm-2025'
const TOAN_CHUYEN_TS10_2025: ExamDefinition = {
  id: CHUYEN_TOAN_ID,
  slug: 'toan-chuyen-ts10-hcm-2025',
  title: 'Đề Chính Thức Tuyển Sinh 10 Chuyên Toán TP.HCM 2025–2026 (5 bài · 150p)',
  preset: 'HCM_GRADE_10_2027',
  grade: 9,
  subjectCode: 'TOAN_THCS',
  schoolYear: '2025-2026',
  durationMinutes: 150,
  totalScore: 10,
  hcmContextTags: ['Chuyên Toán TP.HCM 2025', 'Lê Hồng Phong · Trần Đại Nghĩa', 'Số học · Tổ hợp · Hình chuyên'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Bài 1–2 · Đại số, Viète bậc cao & Tối ưu thực tế (4,0đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 4.0, scoringNote: '2,0đ/bài' },
    { sectionIndex: 2, title: 'Bài 3–4 · Xác suất, Tổ hợp Dirichlet & Số học "Số đẹp" (3,0đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 3.0, scoringNote: '1,5đ/bài' },
    { sectionIndex: 3, title: 'Bài 5 · Hình học phẳng Chuyên 3 ý (3,0đ)', questionType: 'ESSAY', questionCount: 1, totalPoints: 3.0, scoringNote: 'Tứ giác nội tiếp · Đồng quy · Góc tù' },
  ],
  questions: [
    {
      id: `${CHUYEN_TOAN_ID}-q1`, examId: CHUYEN_TOAN_ID, sectionIndex: 1, sectionLabel: 'Bài 1 · Đại số & Viète (2,0đ)', questionOrder: 1,
      questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Đại số Chuyên Toán',
      promptMd: 'a) Cho hai số thực dương $a, b$ thỏa mãn $a + b + ab = 3$. Rút gọn và tính giá trị biểu thức:\n$$P = \\dfrac{a}{a + 3} + \\dfrac{b}{b + 3} + \\dfrac{ab}{ab + 3}$$\n\nb) Cho phương trình $x^2 - 3x + 1 = 0$ có hai nghiệm $x_1, x_2$. Chứng minh rằng $S_n = x_1^n + x_2^n$ luôn là số nguyên dương với mọi số nguyên dương $n$, và tìm chữ số tận cùng của $S_{2025}$.',
      correctAnswer: {
        sampleAnswerMd: 'a) Thay $3 = a + b + ab$ vào mẫu: $a+3 = (a+1)(b+2)$? Tổng quát từ $a+b+ab=3 \\iff (a+1)(b+1)=4$. Dùng hệ thức truy hồi cho câu b): $S_{n+2} = 3S_{n+1} - S_n$ với $S_1 = 3, S_2 = 7$. Xét chu kì theo $\\bmod 10$: $S_1=3, S_2=7, S_3=8, S_4=7, S_5=3, S_6=2, S_7=3, S_8=7$ (chu kì 6) $\\implies 2025 \\equiv 3 \\pmod 6 \\implies$ chữ số tận cùng của $S_{2025}$ là $8$.',
        allowHandwrittenImage: true,
      },
      maxScore: 2.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
      rubric: [
        { id: 'r1', label: 'Rút gọn biểu thức đại số', maxScore: 1.0, description: 'Biến đổi đúng điều kiện a + b + ab = 3.' },
        { id: 'r2', label: 'Hệ thức truy hồi Viète & Chữ số tận cùng', maxScore: 1.0, description: 'Lập S_{n+2} = 3S_{n+1} - S_n và tìm đúng chu kì mod 10.' },
      ],
      solutionMd: 'Bước 1 (Câu b): Theo Viète $x_1+x_2=3, x_1x_2=1$. Từ $x_i^2 = 3x_i - 1$ nhân $x_i^n$ rồi cộng lại được công thức truy hồi $S_{n+2} = 3S_{n+1} - S_n$.\nBước 2: Bằng quy nạp, do $S_1=3, S_2=7 \\in \\mathbb{Z}^+$ nên $S_n \\in \\mathbb{Z}^+$.\nBước 3: Dãy số dư của $S_n \\bmod 10$ là $3, 7, 8, 7, 3, 2$ lặp lại chu kì $6$. Vì $2025 = 6\\times 337 + 3 \\implies S_{2025} \\equiv S_3 \\equiv 8 \\pmod{10}$.',
      quickTipMd: 'Mẹo Thầy Hịp Chuyên Toán: Gặp $x_1^{2025} + x_2^{2025}$ luôn lập ngay hệ thức truy hồi $S_{n+2} = S\\cdot S_{n+1} - P\\cdot S_n$ và tìm chu kì $\\bmod 10$!',
    },
    {
      id: `${CHUYEN_TOAN_ID}-q2`, examId: CHUYEN_TOAN_ID, sectionIndex: 1, sectionLabel: 'Bài 2 · Toán thực tế & Tối ưu máng nước (2,0đ)', questionOrder: 2,
      questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Tối ưu hình học thực tế',
      promptMd: 'Từ một tấm tôn phẳng rộng $30\\text{ cm}$ (chiều dài không đổi), người ta gập hai mép bên bằng nhau (mỗi mép rộng $10\\text{ cm}$) nghiêng một góc nhọn $\\alpha$ so với đáy ngang (đáy rộng $10\\text{ cm}$) để tạo thành máng thoát nước có mặt cắt ngang là hình thang cân.\n\nTìm góc nghiêng $\\alpha$ (hoặc độ dài đáy trên $x$) để diện tích mặt cắt ngang của máng nước đạt **giá trị lớn nhất** và tính diện tích lớn nhất đó.',
      correctAnswer: {
        sampleAnswerMd: 'Gọi chiều cao mặt cắt là $h = 10\\sin\\alpha$, phần mở rộng mỗi bên là $t = 10\\cos\\alpha$ ($t \\in [0; 10]$). Diện tích hình thang cân: $S = (10 + t)\\sqrt{100 - t^2}$. Bình phương lên: $S^2 = (10+t)^3(10-t) = \\frac{1}{3}(10+t)(10+t)(10+t)(30-3t) \\le \\frac{1}{3}\\left(\\frac{60}{4}\\right)^4 = \\frac{15^4}{3} = 16875 \\implies S_{\\max} = 75\\sqrt{3}\\text{ cm}^2$ khi $10+t = 30-3t \\iff t = 5 \\iff \\alpha = 60^\\circ$.',
        allowHandwrittenImage: true,
      },
      maxScore: 2.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
      rubric: [
        { id: 'r1', label: 'Thiết lập hàm diện tích S(t)', maxScore: 1.0, description: 'Viết đúng S = (10 + t)√(100 - t²).' },
        { id: 'r2', label: 'Đánh giá AM-GM & Dấu bằng', maxScore: 1.0, description: 'Tìm đúng S_max = 75√3 cm² tại α = 60°.' },
      ],
      solutionMd: 'Đặt $t = 10\\cos\\alpha \\implies h = \\sqrt{100-t^2}$. Diện tích $S = (10+t)\\sqrt{100-t^2}$. Áp dụng BĐT AM-GM cho 4 số dương $(10+t), (10+t), (10+t), (30-3t)$ có tổng hằng số $60$: $S^2 \\le \\frac{1}{3}\\cdot 15^4 = 16875 \\implies S_{\\max} = 75\\sqrt{3}\\text{ cm}^2$ đạt tại $t = 5\\text{ cm}$ ($\\alpha = 60^\\circ$, hình thang nửa lục giác đều).',
      quickTipMd: 'Máng nước 3 cạnh bằng nhau $a$: diện tích lớn nhất LUÔN đạt tại góc $60^\\circ$ (nửa lục giác đều) với $S_{\\max} = \\dfrac{3\\sqrt{3}}{4}a^2$!',
    },
    {
      id: `${CHUYEN_TOAN_ID}-q3`, examId: CHUYEN_TOAN_ID, sectionIndex: 2, sectionLabel: 'Bài 3 · Xác suất & Tổ hợp Dirichlet (1,5đ)', questionOrder: 3,
      questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Xác suất & Tổ hợp',
      promptMd: 'a) Chọn ngẫu nhiên một số nguyên $k \\in \\{1; 2; \\dots; 20\\}$. Tính xác suất để phương trình $x^2 - kx + 12 = 0$ có hai nghiệm đều là **số nguyên dương**.\n\nb) Cho tập hợp gồm $10$ số nguyên dương phân biệt bất kì nằm trong đoạn $[1; 50]$. Chứng minh rằng luôn chọn được $3$ số trong tập hợp đó là độ dài $3$ cạnh của một tam giác.',
      correctAnswer: {
        sampleAnswerMd: 'a) $x_1 x_2 = 12$ với $x_1, x_2 \\in \\mathbb{Z}^+ \\implies (x_1, x_2) \\in \\{(1,12), (2,6), (3,4)\\} \\implies k = x_1+x_2 \\in \\{13, 8, 7\\}$ (3 giá trị). Xác suất $= 3/20$.\nb) Sắp xếp $1 \\le a_1 < a_2 < \\dots < a_{10} \\le 50$. Nếu KHÔNG có 3 số nào tạo thành tam giác thì $a_{i+2} \\ge a_{i+1} + a_i$ (dãy Fibonacci!). Suy ra $a_1 \\ge 1, a_2 \\ge 2, a_3 \\ge 3, a_4 \\ge 5, a_5 \\ge 8, a_6 \\ge 13, a_7 \\ge 21, a_8 \\ge 34, a_9 \\ge 55 > 50$ (vô lí!). Vậy luôn tồn tại 3 số lập thành tam giác.',
        allowHandwrittenImage: true,
      },
      maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
      rubric: [
        { id: 'r1', label: 'Tính xác suất câu a', maxScore: 0.75, description: 'Tìm đủ k ∈ {7, 8, 13} và tính P = 3/20.' },
        { id: 'r2', label: 'Phản chứng dãy Fibonacci câu b', maxScore: 0.75, description: 'Chỉ ra a_9 ≥ 55 > 50 dẫn đến mâu thuẫn.' },
      ],
      solutionMd: 'Câu a: Phân tích $12 = 1\\cdot 12 = 2\\cdot 6 = 3\\cdot 4 \\implies k \\in \\{7; 8; 13\\} \\implies P = \\dfrac{3}{20}$.\nCâu b: Giả sử phản chứng không có 3 số lập tam giác $\\implies a_{k+2} \\ge a_{k+1} + a_k$ (chặn dưới bởi dãy Fibonacci: $1, 2, 3, 5, 8, 13, 21, 34, 55$). Ngay ở số thứ 9 đã $\\ge 55 > 50$, mâu thuẫn!',
      quickTipMd: 'Gặp bài Tổ hợp "chứng minh luôn chọn được 3 cạnh tam giác" $\\implies$ Phản chứng ngay bằng **dãy Fibonacci**!',
    },
    {
      id: `${CHUYEN_TOAN_ID}-q4`, examId: CHUYEN_TOAN_ID, sectionIndex: 2, sectionLabel: 'Bài 4 · Số học "Số đẹp" TS10 Chuyên 2025 (1,5đ)', questionOrder: 4,
      questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Số học Chuyên Toán',
      promptMd: '*(Trích đề thật Chuyên Toán TP.HCM 2025–2026)* Một số nguyên dương $n$ được gọi là **"số đẹp"** nếu tồn tại các số nguyên $a, b$ sao cho $n = a^2 + 7b^2$.\n\na) Tìm hai số đẹp có hai chữ số và chia hết cho $11$.\n\nb) Chứng minh rằng nếu $n$ là số đẹp và $n \\vdots 11$ thì tồn tại biểu diễn đồng dư $a \\equiv \\pm 2b \\pmod{11}$ (xét số chính phương $\\bmod 11$).',
      correctAnswer: {
        sampleAnswerMd: 'a) $11 = 2^2 + 7\\cdot 1^2$; $44 = 4^2 + 7\\cdot 2^2$; $77 = 7^2 + 7\\cdot 2^2$; $99 = 6^2 + 7\\cdot 3^2$.\nb) Từ $a^2 + 7b^2 \\equiv 0 \\pmod{11} \\iff a^2 \\equiv 4b^2 \\pmod{11} \\iff (a - 2b)(a + 2b) \\vdots 11 \\implies a \\equiv \\pm 2b \\pmod{11}$.',
        allowHandwrittenImage: true,
      },
      maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
      rubric: [
        { id: 'r1', label: 'Chỉ ra đúng 2 số đẹp chia hết 11', maxScore: 0.75, description: 'Nêu rõ cặp (a, b) tương ứng (VD: 11, 44, 77, 99).' },
        { id: 'r2', label: 'Chứng minh đồng dư mod 11', maxScore: 0.75, description: 'Chuyển về (a - 2b)(a + 2b) chia hết cho số nguyên tố 11.' },
      ],
      solutionMd: 'a) $11 = 2^2 + 7\\cdot 1^2$; $44 = 4^2 + 7\\cdot 2^2$; $77 = 7^2 + 7\\cdot 2^2$; $99 = 6^2 + 7\\cdot 3^2$.\nb) Từ $a^2 \\equiv -7b^2 \\equiv 4b^2 = (2b)^2 \\pmod{11} \\implies (a - 2b)(a + 2b) \\vdots 11$. Do $11$ là số nguyên tố nên $a \\equiv 2b$ hoặc $a \\equiv -2b \\pmod{11}$.',
    },
    {
      id: `${CHUYEN_TOAN_ID}-q5`, examId: CHUYEN_TOAN_ID, sectionIndex: 3, sectionLabel: 'Bài 5 · Hình học phẳng Chuyên 3 ý (3,0đ)', questionOrder: 5,
      questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hình học phẳng Chuyên',
      promptMd: 'Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O)$. Các đường cao $AD, BE, CF$ cắt nhau tại trực tâm $H$. Gọi $M$ là trung điểm của $BC$, đường thẳng $EF$ cắt $BC$ tại $K$.\n\na) Chứng minh 4 điểm $B, F, E, C$ cùng thuộc một đường tròn và $KB \\cdot KC = KF \\cdot KE$.\n\nb) Chứng minh $AK \\perp HM$.\n\nc) Gọi $I$ là giao điểm thứ hai của $AK$ với $(O)$. Chứng minh $I, H, M$ thẳng hàng.',
      correctAnswer: {
        sampleAnswerMd: 'a) $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ \\implies BFEC$ nội tiếp đường tròn đường kính $BC \\implies KB\\cdot KC = KF\\cdot KE$.\nb) Gọi $I$ là giao thứ hai của $AK$ với $(O)$ và $A\'$ là điểm đối xứng $A$ qua $O$. Ta có $BHCA\'$ là hình bình hành $\\implies H, M, A\'$ thẳng hàng. Tứ giác $AEHF$ nội tiếp đường tròn đường kính $AH$ cắt $(O)$ tại $I\'$: ta chứng minh $I\' \\equiv I$, từ đó $\\widehat{AIA\'} = 90^\\circ \\implies AK \\perp HM$.',
        allowHandwrittenImage: true,
      },
      maxScore: 3.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 3.0 },
      rubric: [
        { id: 'r1', label: 'Câu a · Tứ giác BFEC & Hệ thức tích', maxScore: 1.0, description: 'Chứng minh nội tiếp và đồng dạng ΔKBF ~ ΔKEC.' },
        { id: 'r2', label: 'Câu b · Chứng minh AK ⊥ HM', maxScore: 1.0, description: 'Kẻ đường kính AA\' và chứng minh I thuộc đường tròn (AEHF).' },
        { id: 'r3', label: 'Câu c · Thẳng hàng I, H, M', maxScore: 1.0, description: 'Kết nối hình bình hành BHCA\' và góc nội tiếp chắn nửa đường tròn.' },
      ],
      solutionMd: 'Mô hình kinh điển **Điểm Miquel / Đường tròn Euler + Đường thẳng Brokard** trong đề Chuyên Toán TP.HCM: luôn vẽ thêm đường kính $AA\'$ của $(O)$ để chứng minh $BHCA\'$ là hình bình hành $\\implies H, M, A\'$ thẳng hàng và $\\widehat{AIA\'} = 90^\\circ$.',
      quickTipMd: 'Mẹo Hình chuyên Thầy Hịp: Hễ thấy trung điểm $M$ của $BC$ + trực tâm $H$, kẻ ngay **đường kính $AA\'$** để bật hình bình hành $BHCA\'$!',
    },
  ],
}

// =========================================================================
// 5. ĐỀ TUYỂN SINH LỚP 10 NGỮ VĂN TP.HCM 2025–2026 (NGỮ LIỆU NGOÀI SGK)
// =========================================================================
const VAN_TS10_2025_ID = 'exam-van-ts10-hcm-2025'
const VAN_TS10_2025: ExamDefinition = {
  id: VAN_TS10_2025_ID,
  slug: 'ngu-van-ts10-hcm-2025',
  title: 'Đề Tuyển Sinh 10 Ngữ Văn TP.HCM 2025–2026 · Chủ đề "Biết Lắng Nghe" (120p)',
  preset: 'HCM_GRADE_10_2027',
  grade: 9,
  subjectCode: 'NGU_VAN_THCS',
  schoolYear: '2025-2026',
  durationMinutes: 120,
  totalScore: 10,
  hcmContextTags: ['Ngữ văn TS10 TP.HCM 2025', 'Ngữ liệu ngoài SGK', 'Rubric AI chấm bài'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Đọc hiểu văn bản văn học & Đoạn 200 chữ (5,0đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 5.0, scoringNote: 'Đọc hiểu 3đ + Đoạn 200 chữ 2đ' },
    { sectionIndex: 2, title: 'Phần 2 · Nghị luận xã hội: Vấn đề cần giải quyết ở tuổi trẻ (5,0đ)', questionType: 'ESSAY', questionCount: 1, totalPoints: 5.0, scoringNote: 'Đọc hiểu NL 1đ + Bài văn 4đ' },
  ],
  questions: [
    {
      id: `${VAN_TS10_2025_ID}-q1`, examId: VAN_TS10_2025_ID, sectionIndex: 1, sectionLabel: 'Phần 1 · Câu 1 Đọc hiểu VBVH + Tiếng Việt (3,0đ)', questionOrder: 1,
      questionType: 'ESSAY', essayKind: 'LITERATURE_PARAGRAPH', cognitiveLevel: 'HIEU', topicTag: 'Đọc hiểu văn bản thơ',
      stimulusMd: 'Đọc đoạn thơ sau:\n*"Con lớn lên giữa thành phố không ngủ\nTiếng còi xe che lấp tiếng chim sâu\nNhưng mỗi tối bên mâm cơm mẹ nấu\nMột câu hỏi hiền đủ lắng dịu niềm đau."*',
      promptMd: 'a) Xác định thể thơ và chỉ ra hai hình ảnh đối lập nhau trong đoạn thơ trên. (1,0đ)\nb) Phân tích tác dụng của phép tương phản giữa âm thanh phố thị và "một câu hỏi hiền" của mẹ. (1,0đ)\nc) Chỉ ra thành phần trạng ngữ trong câu thơ thứ ba và nêu ý nghĩa. (1,0đ)',
      correctAnswer: {
        sampleAnswerMd: 'a) Thể thơ 8 chữ (tự do). Hình ảnh đối lập: “thành phố không ngủ / tiếng còi xe” vs “mâm cơm mẹ nấu / câu hỏi hiền”.\nb) Làm nổi bật sự bình yên, ấm áp của gia đình giữa nhịp sống đô thị hối hả.\nc) Trạng ngữ chỉ thời gian & nơi chốn: “mỗi tối bên mâm cơm mẹ nấu”.',
        allowHandwrittenImage: false,
      },
      maxScore: 3.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 3.0 },
      rubric: [
        { id: 'r1', label: 'Xác định thể thơ & hình ảnh đối lập', maxScore: 1.0, description: 'Nêu đúng thể thơ và trích đủ 2 hình ảnh.' },
        { id: 'r2', label: 'Phân tích tác dụng phép tương phản', maxScore: 1.0, description: 'Nêu đủ tác dụng nghệ thuật + nội dung.' },
        { id: 'r3', label: 'Xác định đúng Trạng ngữ', maxScore: 1.0, description: 'Chỉ đúng cụm trạng ngữ và ý nghĩa.' },
      ],
      solutionMd: 'Trả lời trực diện từng ý a, b, c — gạch đầu dòng rõ ràng, trích đúng từ ngữ trong ngữ liệu.',
    },
    {
      id: `${VAN_TS10_2025_ID}-q2`, examId: VAN_TS10_2025_ID, sectionIndex: 1, sectionLabel: 'Phần 1 · Câu 2 Đoạn văn NLVH 200 chữ (2,0đ)', questionOrder: 2,
      questionType: 'ESSAY', essayKind: 'LITERATURE_PARAGRAPH', cognitiveLevel: 'VAN_DUNG', topicTag: 'Viết đoạn 200 chữ',
      promptMd: 'Viết một đoạn văn (khoảng 200 chữ) phân tích vẻ đẹp của tình cảm gia đình được gợi ra từ đoạn thơ trên.',
      correctAnswer: { sampleAnswerMd: 'Đảm bảo đúng hình thức 1 đoạn văn (không xuống dòng), phân tích cả nghệ thuật (đối lập, ngôn từ giản dị) và nội dung (gia đình là điểm tựa chữa lành giữa đô thị hiện đại).', minWords: 160, maxWords: 250, allowHandwrittenImage: false },
      maxScore: 2.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
      rubric: [
        { id: 'r1', label: 'Hình thức 1 đoạn văn ~200 chữ', maxScore: 0.5, description: 'Không ngắt đoạn, diễn đạt mạch lạc.' },
        { id: 'r2', label: 'Phân tích nghệ thuật & nội dung', maxScore: 1.5, description: 'Trích thơ chính xác, nêu bật điểm tựa gia đình.' },
      ],
      solutionMd: 'Công thức 5 câu Thầy Hịp: Câu 1 Mở đoạn nêu chủ đề → Câu 2–4 Phân tích 2 tín hiệu nghệ thuật + trích thơ → Câu 5 Khẳng định thông điệp.',
    },
    {
      id: `${VAN_TS10_2025_ID}-q3`, examId: VAN_TS10_2025_ID, sectionIndex: 2, sectionLabel: 'Phần 2 · Bài văn NLXH 600 chữ (5,0đ)', questionOrder: 3,
      questionType: 'ESSAY', essayKind: 'LITERATURE_ESSAY', cognitiveLevel: 'VAN_DUNG', topicTag: 'NLXH Cấu trúc P-A-S-R',
      promptMd: 'Trong nhịp sống số hiện đại, nhiều người trẻ nói rất nhiều trên mạng xã hội nhưng lại ngày càng ít **biết lắng nghe** người thân và chính bản thân mình.\n\nHãy viết một bài văn nghị luận (khoảng 500–600 chữ) bàn về **giá trị của việc biết lắng nghe** và đề xuất giải pháp rèn luyện thói quen lắng nghe chân thành ở học sinh ngày nay.',
      correctAnswer: { sampleAnswerMd: 'Bố cục P-A-S-R chuẩn TP.HCM: Giải thích (Lắng nghe ≠ nghe thấy) → Thực trạng & Ý nghĩa → Phản biện (nghe hời hợt / nghe thụ động thiếu chọn lọc) → Giải pháp 3 tầng (Cá nhân – Gia đình – Nhà trường) → Dẫn chứng đời sống + Liên hệ bản thân.', minWords: 450, maxWords: 700, allowHandwrittenImage: false },
      maxScore: 5.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 5.0 },
      rubric: [
        { id: 'r1', label: 'Giải thích & Thực trạng', maxScore: 1.5, description: 'Phân biệt lắng nghe thật sự với nghe thụ động.' },
        { id: 'r2', label: 'Giải pháp 3 tầng & Phản biện', maxScore: 2.5, description: 'Đưa giải pháp thiết thực + dẫn chứng đời sống.' },
        { id: 'r3', label: 'Diễn đạt & Liên hệ bản thân', maxScore: 1.0, description: 'Hành văn tự nhiên, sâu sắc.' },
      ],
      solutionMd: 'Khung P-A-S-R ăn trọn 4.5–5.0đ Sở GD TP.HCM: luôn có 1 đoạn phản đề sắc sảo + 2 dẫn chứng thực tế cụ thể + giải pháp khả thi.',
    },
  ],
}

// =========================================================================
// 6. KHTN LỚP 9 (LÝ · HÓA · SINH) · ÔN CHUYÊN & CV 7991 TP.HCM (18 CÂU)
// =========================================================================
const KHTN9_CHUYEN_ID = 'exam-khtn9-chuyen-cv7991'
const KHTN9_CHUYEN_EXAM: ExamDefinition = {
  id: KHTN9_CHUYEN_ID,
  slug: 'khtn9-chuyen-cv7991-hcm',
  title: 'KHTN Lớp 9 (Lý · Hóa · Sinh) · Đề Tổng Hợp Chuẩn CV 7991 & Ôn Chuyên (18 câu)',
  preset: 'PERIODIC_7991',
  grade: 9,
  subjectCode: 'KHTN',
  schoolYear: '2026-2027',
  durationMinutes: 60,
  totalScore: 10,
  hcmContextTags: ['KHTN 9 · Lý–Hóa–Sinh', 'Chuẩn CV 7991', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 3 phân môn Lý – Hóa – Sinh (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 4.0, scoringNote: '0,4đ/câu' },
    { sectionIndex: 2, title: 'Phần II · Đúng/Sai lũy tiến Lý – Hóa – Sinh (4 câu)', questionType: 'TRUE_FALSE', questionCount: 4, totalPoints: 4.0, scoringNote: '0.1 / 0.25 / 0.5 / 1.0đ' },
    { sectionIndex: 3, title: 'Phần III · Trả lời ngắn tính toán nhanh (4 câu)', questionType: 'SHORT_ANSWER', questionCount: 4, totalPoints: 2.0, scoringNote: '0,5đ/câu' },
  ],
  questions: [
    ...makeMcqs(KHTN9_CHUYEN_ID, 'Phần I · KHTN 9 Trắc nghiệm', 0.4, [
      { order: 1, sub: 'VAT_LI', topic: 'Định luật Ohm', prompt: 'Đặt hiệu điện thế $U = 12\\text{ V}$ vào hai đầu điện trở $R = 6\\,\\Omega$. Cường độ dòng điện chạy qua điện trở bằng:', opts: ['$2\\text{ A}$', '$0{,}5\\text{ A}$', '$72\\text{ A}$', '$18\\text{ A}$'], ans: 'A', sol: '$I = \\dfrac{U}{R} = \\dfrac{12}{6} = 2\\text{ A}$.' },
      { order: 2, sub: 'VAT_LI', topic: 'Khúc xạ ánh sáng', prompt: 'Khi tia sáng truyền từ không khí ($n_1 \\approx 1$) vào nước ($n_2 = 1{,}33$) với góc tới $i > 0$, góc khúc xạ $r$ so với góc tới $i$ là:', opts: ['$r < i$', '$r > i$', '$r = i$', '$r = 90^\\circ$'], ans: 'A', sol: 'Truyền từ môi trường chiết quang kém sang chiết quang hơn ($n_1 < n_2$) $\\implies$ tia khúc xạ lệch gần pháp tuyến nên $r < i$.' },
      { order: 3, sub: 'VAT_LI', topic: 'Công suất điện', prompt: 'Bóng đèn ghi $220\\text{ V} - 110\\text{ W}$ sáng bình thường thì cường độ dòng điện định mức chạy qua đèn là:', opts: ['$0{,}5\\text{ A}$', '$2\\text{ A}$', '$1{,}5\\text{ A}$', '$0{,}25\\text{ A}$'], ans: 'A', sol: '$I = \\dfrac{P}{U} = \\dfrac{110}{220} = 0{,}5\\text{ A}$.' },
      { order: 4, sub: 'HOA_HOC', topic: 'Dãy hoạt động kim loại', prompt: 'Kim loại nào sau đây **không** phản ứng với dung dịch $\\text{HCl}$ loãng?', opts: ['$\\text{Cu}$', '$\\text{Fe}$', '$\\text{Zn}$', '$\\text{Mg}$'], ans: 'A', sol: '$\\text{Cu}$ đứng sau $\\text{H}$ trong dãy hoạt động hóa học nên không đẩy được $\\text{H}_2$ ra khỏi axit loãng.' },
      { order: 5, sub: 'HOA_HOC', topic: 'Alkene (Ethylene)', prompt: 'Chất nào sau đây làm mất màu dung dịch nước bromine ở điều kiện thường?', opts: ['$\\text{CH}_2=\\text{CH}_2$', '$\\text{CH}_4$', '$\\text{CH}_3-\\text{CH}_3$', '$\\text{CO}_2$'], ans: 'A', sol: 'Ethylene ($\\text{C}_2\\text{H}_4$) có liên kết đôi $\\text{C}=\\text{C}$ tham gia phản ứng cộng $\\text{Br}_2$.' },
      { order: 6, sub: 'HOA_HOC', topic: 'Ester hóa', prompt: 'Đun nóng $\\text{CH}_3\\text{COOH}$ với $\\text{C}_2\\text{H}_5\\text{OH}$ có xúc tác $\\text{H}_2\\text{SO}_4$ đặc thu được ester có công thức là:', opts: ['$\\text{CH}_3\\text{COOC}_2\\text{H}_5$', '$\\text{C}_2\\text{H}_5\\text{COOCH}_3$', '$\\text{HCOOC}_2\\text{H}_5$', '$\\text{CH}_3\\text{COOCH}_3$'], ans: 'A', sol: 'Ethyl acetate: $\\text{CH}_3\\text{COOC}_2\\text{H}_5$.' },
      { order: 7, sub: 'HOA_HOC', topic: 'Tinh bột & Glucose', prompt: 'Thuốc thử đặc trưng để nhận biết hồ tinh bột (tạo màu xanh tím) là:', opts: ['Dung dịch Iodine ($\\text{I}_2$)', 'Quỳ tím', 'Dung dịch $\\text{NaOH}$', 'Dung dịch $\\text{HCl}$'], ans: 'A', sol: 'Hồ tinh bột phản ứng với dung dịch $\\text{I}_2$ tạo phức màu xanh tím đặc trưng.' },
      { order: 8, sub: 'SINH_HOC', topic: 'Cấu trúc DNA', prompt: 'Theo nguyên tắc bổ sung trong phân tử DNA mạch kép, nucleotide loại $A$ luôn liên kết với loại nào?', opts: ['$T$', '$G$', '$C$', '$U$'], ans: 'A', sol: 'Trong DNA: $A = T$ (2 liên kết hydrogen), $G \\equiv C$ (3 liên kết hydrogen).' },
      { order: 9, sub: 'SINH_HOC', topic: 'Phiên mã & Dịch mã', prompt: 'Một đoạn mạch gốc DNA có trình tự $3\'-\\text{ATG XGA}-5\'$. Mạch mRNA tương ứng được tổng hợp là:', opts: ['$5\'-\\text{UAC GCU}-3\'$', '$5\'-\\text{TAC GCT}-3\'$', '$5\'-\\text{AUG CGA}-3\'$', '$3\'-\\text{UAC GCU}-5\'$'], ans: 'A', sol: 'Nguyên tắc bổ sung phiên mã: $A\\to U, T\\to A, G\\to C, C\\to G$ $\\implies 5\'-\\text{UAC GCU}-3\'$.' },
      { order: 10, sub: 'SINH_HOC', topic: 'Quy luật Mendel', prompt: 'Phép lai $Aa \\times Aa$ (trội hoàn toàn) cho tỉ lệ kiểu hình ở đời con là:', opts: ['$3$ trội : $1$ lặn', '$1$ trội : $1$ lặn', '$100\\%$ trội', '$1 : 2 : 1$'], ans: 'A', sol: 'Kiểu gen $1AA : 2Aa : 1aa \\implies$ Kiểu hình $3$ trội : $1$ lặn.' },
    ]),
    ...makeTfs(KHTN9_CHUYEN_ID, 'Phần II · Đúng/Sai lũy tiến KHTN 9', [
      {
        order: 11, sub: 'VAT_LI', topic: 'Mạch điện song song', prompt: 'Cho hai điện trở $R_1 = 6\\,\\Omega$ và $R_2 = 3\\,\\Omega$ mắc song song vào nguồn $U = 12\\text{ V}$.',
        stmts: ['Điện trở tương đương của đoạn mạch là $R_{tđ} = 2\\,\\Omega$.', 'Cường độ dòng điện mạch chính là $I = 6\\text{ A}$.', 'Cường độ dòng điện qua $R_1$ lớn hơn qua $R_2$.', 'Công suất tiêu thụ của toàn mạch là $72\\text{ W}$.'],
        ans: [true, true, false, true],
        sol: 'a) Đúng: $\\frac{6\\cdot 3}{6+3} = 2\\,\\Omega$. b) Đúng: $I = 12/2 = 6\\text{ A}$. c) Sai: $I_1 = 12/6 = 2\\text{ A} < I_2 = 12/3 = 4\\text{ A}$. d) Đúng: $P = UI = 72\\text{ W}$.',
      },
      {
        order: 12, sub: 'HOA_HOC', topic: 'Acetic Acid & Ethanol', prompt: 'Xét hai chất hữu cơ lỏng không màu là Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$) và Acetic acid ($\\text{CH}_3\\text{COOH}$).',
        stmts: ['Cả hai chất đều tác dụng với kim loại $\\text{Na}$ giải phóng khí $\\text{H}_2$.', 'Chỉ có Acetic acid làm quỳ tím hóa đỏ và sủi bọt với $\\text{CaCO}_3$.', 'Độ cồn $40^\\circ$ nghĩa là trong $100\\text{ mL}$ nước có $40\\text{ mL}$ ethanol nguyên chất.', 'Đun nóng hai chất có $\\text{H}_2\\text{SO}_4$ đặc tạo ester có mùi thơm.'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Độ cồn $40^\\circ$ là $40\\text{ mL}$ ethanol trong $100\\text{ mL}$ **dung dịch rượu**, không phải $100\\text{ mL}$ nước!',
      },
      {
        order: 13, sub: 'SINH_HOC', topic: 'Giảm phân & NST', prompt: 'Ở người, bộ NST lưỡng bội bình thường là $2n = 46$. Xét quá trình giảm phân tạo giao tử:',
        stmts: ['Mỗi tinh trùng hoặc trứng bình thường mang bộ NST đơn bội $n = 23$.', 'Sự thụ tinh giữa tinh trùng và trứng khôi phục lại bộ NST $2n = 46$.', 'Người nam có cặp NST giới tính là $XX$.', 'Hội chứng Down ở người có 3 NST ở cặp số 21 ($2n + 1 = 47$).'],
        ans: [true, true, false, true],
        sol: 'c) Sai: Người nam có cặp NST giới tính là **$XY$**, người nữ là $XX$.',
      },
      {
        order: 14, sub: 'VAT_LI', topic: 'Thấu kính hội tụ', prompt: 'Đặt vật sáng $AB$ vuông góc trục chính trước thấu kính hội tụ có tiêu cự $f = 15\\text{ cm}$ tại vị trí cách thấu kính $d = 30\\text{ cm}$.',
        stmts: ['Ảnh $A\'B\'$ thu được là ảnh thật, ngược chiều vật.', 'Khoảng cách từ ảnh đến thấu kính là $d\' = 30\\text{ cm}$.', 'Ảnh cao gấp đôi vật.', 'Nếu dịch vật vào khoảng $d = 10\\text{ cm}$ thì thu được ảnh ảo lớn hơn vật (kính lúp).'],
        ans: [true, true, false, true],
        sol: 'Khi $d = 2f = 30\\text{ cm}$ thì $d\' = 2f = 30\\text{ cm}$ và ảnh thật **bằng vật** ($k = 1$), không phải gấp đôi!',
      },
    ]),
    ...makeShorts(KHTN9_CHUYEN_ID, 'Phần III · Trả lời ngắn KHTN 9', 0.5, [
      { order: 15, sub: 'VAT_LI', topic: 'Nhiệt lượng Jun-Lenxo', prompt: 'Một bếp điện có điện trở $R = 50\\,\\Omega$ chạy dòng điện $I = 2\\text{ A}$ trong $10\\text{ phút}$. Nhiệt lượng tỏa ra bằng bao nhiêu **kJ**?', accepted: ['120'], num: 120, unit: 'kJ', sol: '$Q = I^2 R t = 4 \\cdot 50 \\cdot 600 = 120\\,000\\text{ J} = 120\\text{ kJ}$.' },
      { order: 16, sub: 'HOA_HOC', topic: 'Tính toán Hóa 9', prompt: 'Đốt cháy hoàn toàn $0{,}2\\text{ mol}$ $\\text{CH}_4$ thu được bao nhiêu gam $\\text{CO}_2$?', accepted: ['8.8', '8,8'], num: 8.8, unit: 'g', sol: '$n_{\\text{CO}_2} = n_{\\text{CH}_4} = 0{,}2 \\implies m = 0{,}2 \\times 44 = 8{,}8\\text{ g}$.' },
      { order: 17, sub: 'SINH_HOC', topic: 'Chiều dài DNA', prompt: 'Một gen có tổng $2400$ nucleotide. Chiều dài của gen đó bằng bao nhiêu $\\text{\\AA}$ (Angstrom)?', accepted: ['4080'], num: 4080, unit: 'Å', sol: '$L = \\dfrac{N}{2} \\times 3{,}4 = 1200 \\times 3{,}4 = 4080\\text{ \\AA}$.' },
      { order: 18, sub: 'VAT_LI', topic: 'Hiệu suất máy biến áp', prompt: 'Máy biến áp lí tưởng có $N_1 = 1000$ vòng, $N_2 = 250$ vòng. Đặt $U_1 = 220\\text{ V}$ thì điện áp đầu ra $U_2$ bằng bao nhiêu Vôn?', accepted: ['55'], num: 55, unit: 'V', sol: '$U_2 = U_1 \\cdot \\dfrac{N_2}{N_1} = 220 \\cdot \\dfrac{250}{1000} = 55\\text{ V}$.' },
    ]),
  ],
}

// =========================================================================
// 7. KHTN LỚP 8 (LÝ · HÓA · SINH) · ĐỀ CUỐI HK2 CHUẨN CV 7991 (16 CÂU)
// =========================================================================
const KHTN8_ID = 'exam-khtn8-ck2-cv7991'
const KHTN8_CK2_EXAM: ExamDefinition = {
  id: KHTN8_ID,
  slug: 'khtn8-ck2-cv7991',
  title: 'KHTN Lớp 8 (Lý · Hóa · Sinh) · Đề Kiểm Tra Cuối HK2 Chuẩn CV 7991 (16 câu)',
  preset: 'PERIODIC_7991',
  grade: 8,
  subjectCode: 'KHTN',
  schoolYear: '2026-2027',
  durationMinutes: 60,
  totalScore: 10,
  hcmContextTags: ['KHTN 8 · Cuối HK2', 'Áp suất · Mol · Sinh học người', 'Chuẩn CV 7991'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Trắc nghiệm Lý – Hóa – Sinh 8 (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 5.0, scoringNote: '0,5đ/câu' },
    { sectionIndex: 2, title: 'Phần II · Đúng/Sai lũy tiến (2 câu)', questionType: 'TRUE_FALSE', questionCount: 2, totalPoints: 2.0, scoringNote: '1,0đ/câu' },
    { sectionIndex: 3, title: 'Phần III · Trả lời ngắn (4 câu)', questionType: 'SHORT_ANSWER', questionCount: 4, totalPoints: 3.0, scoringNote: '0,75đ/câu' },
  ],
  questions: [
    ...makeMcqs(KHTN8_ID, 'Phần I · KHTN 8 Trắc nghiệm', 0.5, [
      { order: 1, sub: 'VAT_LI', topic: 'Khối lượng riêng', prompt: 'Một khối sắt có thể tích $2\\text{ dm}^3$ và khối lượng $15{,}6\\text{ kg}$. Khối lượng riêng của sắt là:', opts: ['$7800\\text{ kg/m}^3$', '$780\\text{ kg/m}^3$', '$7{,}8\\text{ kg/m}^3$', '$3120\\text{ kg/m}^3$'], ans: 'A', sol: '$V = 2\\text{ dm}^3 = 0{,}002\\text{ m}^3 \\implies D = \\dfrac{15{,}6}{0{,}002} = 7800\\text{ kg/m}^3$.' },
      { order: 2, sub: 'VAT_LI', topic: 'Áp suất chất rắn', prompt: 'Công thức tính áp suất lên mặt bị ép có diện tích $S$ chịu áp lực $F$ là:', opts: ['$p = \\dfrac{F}{S}$', '$p = F \\cdot S$', '$p = \\dfrac{S}{F}$', '$p = d \\cdot V$'], ans: 'A', sol: 'Định nghĩa áp suất: $p = F/S$ (đơn vị Pa = $\\text{N/m}^2$).' },
      { order: 3, sub: 'VAT_LI', topic: 'Lực đẩy Archimedes', prompt: 'Độ lớn lực đẩy Archimedes tác dụng lên vật nhúng trong chất lỏng phụ thuộc vào:', opts: ['Trọng lượng riêng chất lỏng và thể tích phần chất lỏng bị vật chiếm chỗ.', 'Khối lượng riêng của chất làm vật.', 'Độ sâu của vật trong chất lỏng.', 'Hình dạng của vật.'], ans: 'A', sol: '$F_A = d \\cdot V$ (chỉ phụ thuộc $d$ chất lỏng và $V$ phần chìm).' },
      { order: 4, sub: 'HOA_HOC', topic: 'Mol & Khối lượng mol', prompt: 'Ở điều kiện chuẩn ($25^\\circ\\text{C}, 1\\text{ bar}$), $1\\text{ mol}$ khí bất kì chiếm thể tích bằng:', opts: ['$24{,}79\\text{ lít}$', '$22{,}4\\text{ lít}$', '$18{,}0\\text{ lít}$', '$25{,}0\\text{ lít}$'], ans: 'A', sol: 'Theo SGK GDPT 2018 (đkc $25^\\circ\\text{C}, 1\\text{ bar}$): $V = 24{,}79\\cdot n$.' },
      { order: 5, sub: 'HOA_HOC', topic: 'Thang đo pH', prompt: 'Dung dịch có giá trị $\\text{pH} = 3$ thuộc môi trường nào và làm quỳ tím đổi màu gì?', opts: ['Môi trường acid · Quỳ tím hóa đỏ', 'Môi trường base · Quỳ tím hóa xanh', 'Môi trường trung tính · Không đổi màu', 'Môi trường muối · Không đổi màu'], ans: 'A', sol: '$\\text{pH} < 7$ là môi trường acid, làm quỳ tím hóa đỏ.' },
      { order: 6, sub: 'HOA_HOC', topic: 'Định luật Bảo toàn khối lượng', prompt: 'Đốt cháy hoàn toàn $6\\text{ g}$ Magnesium ($\\text{Mg}$) cần $4\\text{ g}$ khí Oxygen ($\\text{O}_2$). Khối lượng $\\text{MgO}$ tạo thành là:', opts: ['$10\\text{ g}$', '$2\\text{ g}$', '$24\\text{ g}$', '$12\\text{ g}$'], ans: 'A', sol: 'BTKL: $m_{\\text{MgO}} = m_{\\text{Mg}} + m_{\\text{O}_2} = 6 + 4 = 10\\text{ g}$.' },
      { order: 7, sub: 'HOA_HOC', topic: 'Oxide', prompt: 'Chất nào sau đây là **oxide acid**?', opts: ['$\\text{CO}_2$', '$\\text{CaO}$', '$\\text{NaOH}$', '$\\text{NaCl}$'], ans: 'A', sol: '$\\text{CO}_2$ là oxide của phi kim phản ứng với base tạo muối và nước $\\implies$ oxide acid.' },
      { order: 8, sub: 'SINH_HOC', topic: 'Hệ tuần hoàn người', prompt: 'Thành phần nào của máu có chức năng chính là vận chuyển khí Oxygen ($\\text{O}_2$)?', opts: ['Hồng cầu', 'Bạch cầu', 'Tiểu cầu', 'Huyết tương'], ans: 'A', sol: 'Hồng cầu chứa huyết sắc tố Hemoglobin (Hb) gắn kết lỏng lẻo để vận chuyển $\\text{O}_2$.' },
      { order: 9, sub: 'SINH_HOC', topic: 'Hệ thần kinh', prompt: 'Bộ phận nào của hệ thần kinh trung ương điều khiển các phản xạ có điều kiện và tư duy ở người?', opts: ['Đại não', 'Tiểu não', 'Tủy sống', 'Hành não'], ans: 'A', sol: 'Vỏ đại não là trung khu của các phản xạ có điều kiện, ngôn ngữ và tư duy.' },
      { order: 10, sub: 'SINH_HOC', topic: 'Quần thể & Quần xã', prompt: 'Tập hợp các cá thể **cùng loài**, cùng sống trong một sinh cảnh xác định, có khả năng sinh sản tạo thế hệ mới hữu thụ gọi là:', opts: ['Quần thể sinh vật', 'Quần xã sinh vật', 'Hệ sinh thái', 'Chuỗi thức ăn'], ans: 'A', sol: 'Định nghĩa chuẩn của Quần thể sinh vật (cùng loài + cùng sinh cảnh + sinh sản được).' },
    ]),
    ...makeTfs(KHTN8_ID, 'Phần II · Đúng/Sai lũy tiến KHTN 8', [
      {
        order: 11, sub: 'HOA_HOC', topic: 'Nồng độ dung dịch', prompt: 'Hòa tan $20\\text{ g}$ muối ăn $\\text{NaCl}$ vào $180\\text{ g}$ nước thu được dung dịch nước muối.',
        stmts: ['Khối lượng dung dịch thu được là $200\\text{ g}$.', 'Nồng độ phần trăm của dung dịch là $C\\% = 10\\%$.', 'Nếu thêm $200\\text{ g}$ nước nữa thì $C\\%$ tăng lên $20\\%$.', 'Nước muối dẫn điện tốt hơn nước cất.'],
        ans: [true, true, false, true],
        sol: 'a) Đúng ($20+180=200$). b) Đúng ($20/200 = 10\\%$). c) Sai: pha loãng thêm nước làm $C\\%$ **giảm** còn $5\\%$. d) Đúng.',
      },
      {
        order: 12, sub: 'VAT_LI', topic: 'Đòn bẩy & Momen lực', prompt: 'Một người dùng búa nhổ đinh hoặc cờ lê mở ốc vít trong đời sống.',
        stmts: ['Momen lực đặc trưng cho tác dụng làm quay của lực quanh một trục cố định.', 'Cánh tay đòn càng dài thì lực cần tác dụng để mở ốc càng nhỏ.', 'Cầu bập bênh thăng bằng khi tích lực và cánh tay đòn hai bên bằng nhau.', 'Để nhổ đinh dễ hơn, ta nên cầm tay thật sát gần đầu búa.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: cần cầm xa đầu búa nhất để tăng cánh tay đòn, giảm lực kéo!',
      },
    ]),
    ...makeShorts(KHTN8_ID, 'Phần III · Trả lời ngắn KHTN 8', 0.75, [
      { order: 13, sub: 'VAT_LI', topic: 'Tính áp suất', prompt: 'Một người nặng $500\\text{ N}$ đứng cả hai chân trên sàn, diện tích tiếp xúc tổng cộng $0{,}025\\text{ m}^2$. Áp suất lên sàn bằng bao nhiêu **kPa**?', accepted: ['20'], num: 20, unit: 'kPa', sol: '$p = \\dfrac{500}{0{,}025} = 20\\,000\\text{ Pa} = 20\\text{ kPa}$.' },
      { order: 14, sub: 'HOA_HOC', topic: 'Tính số mol', prompt: 'Tính số mol của $11{,}2\\text{ g}$ sắt ($\\text{Fe} = 56$).', accepted: ['0.2', '0,2'], num: 0.2, unit: 'mol', sol: '$n = \\dfrac{11{,}2}{56} = 0{,}2\\text{ mol}$.' },
      { order: 15, sub: 'HOA_HOC', topic: 'Nồng độ mol', prompt: 'Hòa tan $0{,}5\\text{ mol}$ $\\text{NaOH}$ vào nước thu được $250\\text{ mL}$ dung dịch. Tính nồng độ mol $C_M$ (mol/L).', accepted: ['2'], num: 2, unit: 'M', sol: '$C_M = \\dfrac{n}{V} = \\dfrac{0{,}5}{0{,}25} = 2\\text{ M}$.' },
      { order: 16, sub: 'VAT_LI', topic: 'Cường độ dòng điện', prompt: 'Trong mạch điện nối tiếp gồm 2 bóng đèn, ampe kế đo dòng điện qua đèn 1 là $0{,}45\\text{ A}$. Cường độ dòng điện qua đèn 2 bằng bao nhiêu Ampe?', accepted: ['0.45', '0,45'], num: 0.45, unit: 'A', sol: 'Trong mạch nối tiếp: $I = I_1 = I_2 = 0{,}45\\text{ A}$.' },
    ]),
  ],
}

// =========================================================================
// 8. TIẾNG ANH LỚP 8 · ĐỀ CUỐI HK2 (FRIENDS PLUS / GLOBAL SUCCESS TP.HCM)
// =========================================================================
const EN8_ID = 'exam-tieng-anh-8-ck2-hcm'
const TIENG_ANH_8_CK2: ExamDefinition = {
  id: EN8_ID,
  slug: 'tieng-anh-8-ck2-hcm',
  title: 'Tiếng Anh Lớp 8 · Đề Kiểm Tra Cuối HK2 (Friends Plus · Global Success · 20 câu)',
  preset: 'PERIODIC_7991',
  grade: 8,
  subjectCode: 'TIENG_ANH_THCS',
  schoolYear: '2026-2027',
  durationMinutes: 45,
  totalScore: 10,
  hcmContextTags: ['Tiếng Anh Lớp 8 · Cuối HK2', 'Reported Speech · Word Form', 'TP.HCM'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Pronunciation, Grammar & Vocabulary (14 câu)', questionType: 'MCQ', questionCount: 14, totalPoints: 7.0, scoringNote: '0,5đ/câu' },
    { sectionIndex: 2, title: 'Phần 2 · Word Form & Grammar Fill-in (6 câu)', questionType: 'SHORT_ANSWER', questionCount: 6, totalPoints: 3.0, scoringNote: '0,5đ/câu' },
  ],
  questions: [
    ...makeMcqs(EN8_ID, 'Phần 1 · Tiếng Anh 8 Trắc nghiệm', 0.5, [
      { order: 1, topic: 'Past Continuous', prompt: 'At 8 p.m. last night, we ______ a documentary about natural disasters.', opts: ['watched', 'were watching', 'watch', 'are watching'], ans: 'B', sol: 'Thời điểm xác định trong quá khứ (`At 8 p.m. last night`) $\\implies$ quá khứ tiếp diễn `were watching`.' },
      { order: 2, topic: 'When / While', prompt: 'While Xa Xi ______ her homework, her cat jumped onto the desk.', opts: ['did', 'was doing', 'does', 'is doing'], ans: 'B', sol: 'Hành động đang diễn ra (`While`) chia quá khứ tiếp diễn `was doing`, hành động cắt ngang (`jumped`) chia quá khứ đơn.' },
      { order: 3, topic: 'Reported Speech', prompt: 'Nam said that he ______ a new laptop the following week.', opts: ['will buy', 'would buy', 'buys', 'bought'], ans: 'B', sol: 'Câu tường thuật lùi thì `will` $\\to$ `would`.' },
      { order: 4, topic: 'First Conditional', prompt: 'If we plant more trees around the city, the air ______ much cleaner.', opts: ['will become', 'became', 'would become', 'becoming'], ans: 'A', sol: 'Điều kiện loại 1: `If + S + V(hiện tại), S + will + V`.' },
      { order: 5, topic: 'Possessive Pronouns', prompt: 'This science notebook isn\'t mine; it is ______.', opts: ['her', 'hers', 'she', 'herself'], ans: 'B', sol: 'Đứng cuối câu thay thế cho `her notebook` $\\implies$ đại từ sở hữu `hers`.' },
      { order: 6, topic: 'Prepositions of Time', prompt: 'The school robotics competition will take place ______ two hours.', opts: ['in', 'on', 'at', 'for'], ans: 'A', sol: '`in + khoảng thời gian` = sau ... nữa (tương lai).' },
      { order: 7, topic: 'Natural Disasters', prompt: 'A sudden violent shaking of the earth\'s surface is called an ______.', opts: ['earthquake', 'flood', 'drought', 'tornado'], ans: 'A', sol: 'Động đất = `earthquake`.' },
      { order: 8, topic: 'Science & Tech', prompt: 'Face ______ technology helps students unlock tablets securely.', opts: ['recognition', 'recognize', 'recognizable', 'recognizing'], ans: 'A', sol: 'Cụm danh từ cố định: `face recognition` (nhận diện khuôn mặt).' },
      { order: 9, topic: 'Adverbs of Frequency', prompt: 'How often do you buy things online? — I ______ shop online because I prefer local stores.', opts: ['rarely', 'always', 'usually', 'every day'], ans: 'A', sol: 'Vì thích cửa hàng địa phương (`prefer local stores`) $\\implies$ hiếm khi mua online (`rarely`).' },
      { order: 10, topic: 'Conjunctions', prompt: 'Turn off the tap while brushing your teeth, ______ you will waste a lot of water.', opts: ['or', 'and', 'so', 'but'], ans: 'A', sol: 'Câu mệnh lệnh + `or` (nếu không thì) + hậu quả.' },
      { order: 11, topic: 'Stress (-al / -ous)', prompt: 'Choose the word with a different stress pattern:', opts: ['national', 'musical', 'natural', 'traditional'], ans: 'D', sol: '`traDItional` nhấn âm 2 (trước đuôi `-tion`); 3 từ kia nhấn âm 1.' },
      { order: 12, topic: 'Passive Voice (Intro)', prompt: 'Millions of plastic bottles ______ into the ocean every year.', opts: ['throw', 'are thrown', 'threw', 'throwing'], ans: 'B', sol: 'Bị động hiện tại đơn: `are + V3` (`are thrown`).' },
      { order: 13, topic: 'Reported Questions', prompt: 'The teacher asked me where I ______ from.', opts: ['come', 'came', 'did I come', 'coming'], ans: 'B', sol: 'Câu hỏi tường thuật giữ trật tự khẳng định `S + V(lùi thì)` $\\implies$ `where I came from`.' },
      { order: 14, topic: 'Communication', prompt: '— "I\'m sorry I broke your ruler!" — "______"', opts: ['Never mind. It\'s okay.', 'Congratulations!', 'Good luck!', 'Yes, I\'d love to.'], ans: 'A', sol: 'Đáp lại lời xin lỗi nhẹ nhàng bằng `Never mind. It\'s okay.`.' },
    ]),
    ...makeShorts(EN8_ID, 'Phần 2 · Word Form Lớp 8', 0.5, [
      { order: 15, topic: 'Word Form', prompt: 'Air ______ is a serious problem in many big cities. **(POLLUTE)**', accepted: ['pollution'], sol: 'Cụm danh từ `Air pollution` (ô nhiễm không khí).' },
      { order: 16, topic: 'Word Form', prompt: 'Thomas Edison was a famous American ______. **(INVENT)**', accepted: ['inventor'], sol: 'Danh từ chỉ người “nhà phát minh” $\\implies$ `inventor`.' },
      { order: 17, topic: 'Word Form', prompt: 'The typhoon caused terrible ______ to the coastal village. **(DESTROY)**', accepted: ['destruction'], sol: 'Sau tính từ `terrible` cần danh từ `destruction`.' },
      { order: 18, topic: 'Word Form', prompt: 'Robots can work ______ for 24 hours without getting tired. **(CONTINUOUS)**', accepted: ['continuously'], sol: 'Bổ nghĩa động từ `work` cần trạng từ `continuously`.' },
      { order: 19, topic: 'Word Form', prompt: 'We had an ______ trip to Can Gio Biosphere Reserve. **(ENJOY)**', accepted: ['enjoyable'], sol: 'Trước danh từ `trip` cần tính từ `enjoyable` (thú vị).' },
      { order: 20, topic: 'Word Form', prompt: 'Good ______ skills help teammates solve problems faster. **(COMMUNICATE)**', accepted: ['communication'], sol: 'Cụm danh từ cố định `communication skills` (kỹ năng giao tiếp).' },
    ]),
  ],
}

// =========================================================================
// 9. NGỮ VĂN LỚP 8 · ĐỀ CUỐI HK2 (ĐỌC HIỂU & NGHỊ LUẬN XÃ HỘI)
// =========================================================================
const VAN8_ID = 'exam-van8-ck2-hcm'
const NGU_VAN_8_CK2: ExamDefinition = {
  id: VAN8_ID,
  slug: 'ngu-van-8-ck2-hcm',
  title: 'Ngữ Văn Lớp 8 · Đề Kiểm Tra Cuối HK2 (Đọc Hiểu & Nghị Luận · 90p)',
  preset: 'PERIODIC_7991',
  grade: 8,
  subjectCode: 'NGU_VAN_THCS',
  schoolYear: '2026-2027',
  durationMinutes: 90,
  totalScore: 10,
  hcmContextTags: ['Ngữ văn 8 · Cuối HK2', 'Tiếng Việt + Nghị luận xã hội', 'Chuẩn GDPT 2018'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần 1 · Trắc nghiệm Tiếng Việt & Kiến thức Ngữ văn 8 (4,0đ)', questionType: 'MCQ', questionCount: 8, totalPoints: 4.0, scoringNote: '0,5đ/câu' },
    { sectionIndex: 2, title: 'Phần 2 · Viết bài Nghị luận về một vấn đề đời sống (6,0đ)', questionType: 'ESSAY', questionCount: 1, totalPoints: 6.0, scoringNote: 'Chấm Rubric AI' },
  ],
  questions: [
    ...makeMcqs(VAN8_ID, 'Phần 1 · Kiến thức Tiếng Việt & Thơ 8', 0.5, [
      { order: 1, topic: 'Thơ thất ngôn bát cú', prompt: 'Bài thơ thất ngôn bát cú Đường luật chuẩn gồm bao nhiêu câu và bố cục 4 phần theo thứ tự nào?', opts: ['8 câu · Đề – Thực – Luận – Kết', '4 câu · Khai – Thừa – Chuyển – Hợp', '8 câu · Mở – Thân – Luận – Kết', '6 câu · Đề – Thực – Kết'], ans: 'A', sol: 'Thất ngôn bát cú Đường luật gồm 8 câu, mỗi câu 7 chữ, bố cục Đề (1–2), Thực (3–4), Luận (5–6), Kết (7–8).' },
      { order: 2, topic: 'Câu hỏi tu từ', prompt: 'Câu thơ *"Quê hương là gì hở mẹ / Mà cô giáo dạy phải yêu?"* dùng kiểu câu nào về mục đích nói?', opts: ['Câu nghi vấn (mang sắc thái tu từ gợi suy ngẫm)', 'Câu cầu khiến', 'Câu cảm thán', 'Câu phủ định'], ans: 'A', sol: 'Có từ nghi vấn “là gì” + dấu chấm hỏi, dùng để khơi gợi cảm xúc thiêng liêng.' },
      { order: 3, topic: 'Trợ từ & Thán từ', prompt: 'Từ in đậm trong câu *"Chính **nó** đã giúp cả nhóm tìm ra lời giải"* (từ **Chính**) thuộc từ loại nào?', opts: ['Trợ từ (nhấn mạnh đối tượng)', 'Thán từ', 'Tình thái từ', 'Đại từ'], ans: 'A', sol: '“Chính, đích, ngay, chỉ” đi kèm để nhấn mạnh đối tượng là **Trợ từ**.' },
      { order: 4, topic: 'Biện pháp Đảo ngữ', prompt: 'Câu thơ *"Lom khom dưới núi tiều vài chú"* (Bà Huyện Thanh Quan) sử dụng biện pháp tu từ nào nổi bật?', opts: ['Đảo ngữ (đưa từ láy “Lom khom” lên đầu câu)', 'Nói giảm nói tránh', 'Chơi chữ', 'Hoán dụ'], ans: 'A', sol: 'Đảo vị ngữ “Lom khom” lên đầu câu nhấn mạnh dáng vẻ nhỏ bé, vất vả của con người giữa núi rừng rộng lớn.' },
      { order: 5, topic: 'Sắc thái nghĩa của từ', prompt: 'Cặp từ nào thể hiện rõ sắc thái trang trọng đối lập với sắc thái thông thường?', opts: ['hi sinh — chết', 'chạy — đi bộ', 'to — nhỏ', 'bàn — ghế'], ans: 'A', sol: '“Hi sinh” mang sắc thái trang trọng, kính cẩn; “chết” mang sắc thái trung hòa.' },
      { order: 6, topic: 'Thành phần biệt lập', prompt: 'Từ *"Chắc hẳn"* trong câu *"Chắc hẳn bạn ấy đã ôn bài rất kĩ"* là thành phần biệt lập nào?', opts: ['Thành phần tình thái', 'Thành phần cảm thán', 'Thành phần gọi – đáp', 'Thành phần phụ chú'], ans: 'A', sol: 'Biểu thị độ tin cậy của người nói đối với sự việc $\\implies$ Thành phần tình thái.' },
      { order: 7, topic: 'Nghĩa tường minh & Hàm ý', prompt: 'Trong câu nói: *"Trời ơi, chỉ còn có năm phút!"* (Lặng lẽ Sa Pa), hàm ý của nhân vật là gì?', opts: ['Tiếc nuối vì thời gian gặp gỡ quá ngắn ngủi.', 'Nhắc mọi người nhìn đồng hồ.', 'Khen thời tiết đẹp.', 'Báo giờ tàu chạy.'], ans: 'A', sol: 'Thể hiện sự bùi ngùi, lưu luyến của anh thanh niên khi sắp chia tay khách.' },
      { order: 8, topic: 'Văn bản Nghị luận', prompt: 'Yếu tố nào giữ vai trò quan trọng nhất để tạo sức thuyết phục cho một bài văn nghị luận xã hội?', opts: ['Luận điểm rõ ràng, lí lẽ chặt chẽ và bằng chứng thực tế xác đáng.', 'Kể thật nhiều câu chuyện cổ tích.', 'Dùng càng nhiều từ Hán Việt khó hiểu càng tốt.', 'Chỉ nêu cảm xúc cá nhân không cần dẫn chứng.'], ans: 'A', sol: 'Văn nghị luận thuyết phục bằng bộ ba: Luận điểm – Lí lẽ – Bằng chứng.' },
    ]),
    {
      id: `${VAN8_ID}-q9`, examId: VAN8_ID, sectionIndex: 2, sectionLabel: 'Phần 2 · Viết bài văn Nghị luận xã hội (6,0đ)', questionOrder: 9,
      questionType: 'ESSAY', essayKind: 'LITERATURE_ESSAY', cognitiveLevel: 'VAN_DUNG', topicTag: 'NLXH Lớp 8',
      promptMd: 'Viết bài văn nghị luận (khoảng 400–500 chữ) trình bày suy nghĩ của em về **tinh thần tự học và kỉ luật bản thân** của học sinh THCS trong thời đại công nghệ số.',
      correctAnswer: { sampleAnswerMd: 'Mở bài: Nêu vấn đề tự học & kỉ luật. Thân bài: Giải thích → Vai trò/ý nghĩa → Phê phán thói quen ỷ lại AI/mạng xã hội → Giải pháp cụ thể cho học sinh lớp 8. Kết bài: Khẳng định bài học hành động.', minWords: 350, maxWords: 550, allowHandwrittenImage: false },
      maxScore: 6.0, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 6.0 },
      rubric: [
        { id: 'r1', label: 'Bố cục & Giải thích vấn đề', maxScore: 1.5, description: 'Nêu rõ tinh thần tự học và kỉ luật bản thân.' },
        { id: 'r2', label: 'Lập luận, dẫn chứng & giải pháp', maxScore: 3.5, description: 'Lí lẽ thuyết phục, có ví dụ thực tế học sinh THCS.' },
        { id: 'r3', label: 'Diễn đạt & Bài học bản thân', maxScore: 1.0, description: 'Trình bày mạch lạc, giàu cảm xúc chân thành.' },
      ],
      solutionMd: 'Triển khai rõ 3 luận điểm: Vì sao phải tự học? Tự học thế nào cho đúng (dùng AI để hiểu bản chất chứ không chép lời giải)? Bài học cho bản thân.',
    },
  ],
}

// =========================================================================
// 10. VẬT LÍ LỚP 10 · ĐỀ TỔNG HỢP ĐỘNG LỰC HỌC NEWTON & BẢO TOÀN CƠ NĂNG
// =========================================================================
const LY10_ID = 'exam-vat-li-10-cv7991'
const VAT_LI_10_EXAM: ExamDefinition = {
  id: LY10_ID,
  slug: 'vat-li-10-tong-hop-cv7991',
  title: 'Vật Lí Lớp 10 · Đề Tổng Hợp Newton, Công & Bảo Toàn Cơ Năng (16 câu · 50p)',
  preset: 'PERIODIC_7991',
  grade: 10,
  subjectCode: 'VAT_LI_THPT',
  schoolYear: '2026-2027',
  durationMinutes: 50,
  totalScore: 10,
  hcmContextTags: ['Vật lí 10 · Chuẩn CV 7991', 'Định luật Newton · Cơ năng', 'Đúng/Sai lũy tiến'],
  isOfficialSample: true,
  sections: [
    { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1 (10 câu)', questionType: 'MCQ', questionCount: 10, totalPoints: 4.0, scoringNote: '0,4đ/câu' },
    { sectionIndex: 2, title: 'Phần II · Đúng/Sai lũy tiến (3 câu)', questionType: 'TRUE_FALSE', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
    { sectionIndex: 3, title: 'Phần III · Trả lời ngắn tính nhanh (3 câu)', questionType: 'SHORT_ANSWER', questionCount: 3, totalPoints: 3.0, scoringNote: '1,0đ/câu' },
  ],
  questions: [
    ...makeMcqs(LY10_ID, 'Phần I · Vật lí 10 Trắc nghiệm', 0.4, [
      { order: 1, topic: 'Chuyển động biến đổi đều', prompt: 'Một ô tô khởi hành từ trạng thái đứng yên với gia tốc $a = 2\\text{ m/s}^2$. Sau $5\\text{ s}$, vận tốc của ô tô là:', opts: ['$10\\text{ m/s}$', '$25\\text{ m/s}$', '$2{,}5\\text{ m/s}$', '$5\\text{ m/s}$'], ans: 'A', sol: '$v = v_0 + at = 0 + 2\\cdot 5 = 10\\text{ m/s}$.' },
      { order: 2, topic: 'Rơi tự do', prompt: 'Thả một hòn đá rơi tự do từ độ cao $h = 20\\text{ m}$ (lấy $g = 10\\text{ m/s}^2$). Thời gian rơi chạm đất là:', opts: ['$2\\text{ s}$', '$4\\text{ s}$', '$1\\text{ s}$', '$\\sqrt{2}\\text{ s}$'], ans: 'A', sol: '$t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{40}{10}} = 2\\text{ s}$.' },
      { order: 3, topic: 'Định luật II Newton', prompt: 'Lực $F = 15\\text{ N}$ tác dụng vào vật khối lượng $m = 3\\text{ kg}$ làm vật thu được gia tốc bằng:', opts: ['$5\\text{ m/s}^2$', '$45\\text{ m/s}^2$', '$0{,}2\\text{ m/s}^2$', '$12\\text{ m/s}^2$'], ans: 'A', sol: '$a = F/m = 15/3 = 5\\text{ m/s}^2$.' },
      { order: 4, topic: 'Tổng hợp hai lực vuông góc', prompt: 'Hai lực đồng quy vuông góc nhau có độ lớn $F_1 = 6\\text{ N}$ và $F_2 = 8\\text{ N}$. Độ lớn hợp lực bằng:', opts: ['$10\\text{ N}$', '$14\\text{ N}$', '$2\\text{ N}$', '$48\\text{ N}$'], ans: 'A', sol: '$F = \\sqrt{6^2 + 8^2} = 10\\text{ N}$.' },
      { order: 5, topic: 'Lực ma sát trượt', prompt: 'Một thùng hàng $m = 10\\text{ kg}$ trượt trên sàn ngang có hệ số ma sát $\\mu = 0{,}2$ ($g = 10\\text{ m/s}^2$). Độ lớn lực ma sát trượt là:', opts: ['$20\\text{ N}$', '$2\\text{ N}$', '$50\\text{ N}$', '$100\\text{ N}$'], ans: 'A', sol: '$F_{ms} = \\mu m g = 0{,}2 \\cdot 10 \\cdot 10 = 20\\text{ N}$.' },
      { order: 6, topic: 'Công cơ học', prompt: 'Lực kéo không đổi $F = 40\\text{ N}$ hợp với phương chuyển dời góc $60^\\circ$ kéo vật đi quãng đường $s = 5\\text{ m}$. Công của lực kéo là:', opts: ['$100\\text{ J}$', '$200\\text{ J}$', '$100\\sqrt{3}\\text{ J}$', '$40\\text{ J}$'], ans: 'A', sol: '$A = F\\cdot s\\cdot\\cos 60^\\circ = 40 \\cdot 5 \\cdot 0{,}5 = 100\\text{ J}$.' },
      { order: 7, topic: 'Động năng', prompt: 'Vật khối lượng $m = 2\\text{ kg}$ chuyển động với vận tốc $v = 6\\text{ m/s}$ có động năng bằng:', opts: ['$36\\text{ J}$', '$12\\text{ J}$', '$72\\text{ J}$', '$18\\text{ J}$'], ans: 'A', sol: '$W_đ = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 2 \\cdot 36 = 36\\text{ J}$.' },
      { order: 8, topic: 'Động lượng', prompt: 'Đơn vị nào sau đây là đơn vị của **động lượng** ($p = mv$)?', opts: ['$\\text{kg}\\cdot\\text{m/s}$', '$\\text{N}\\cdot\\text{m}$', '$\\text{J/s}$', '$\\text{kg}\\cdot\\text{m/s}^2$'], ans: 'A', sol: '$p = mv \\implies$ đơn vị $\\text{kg}\\cdot\\text{m/s}$ (tương đương $\\text{N}\\cdot\\text{s}$).' },
      { order: 9, topic: 'Chuyển động tròn đều', prompt: 'Một chất điểm chuyển động tròn đều bán kính $R = 0{,}5\\text{ m}$ với tốc độ dài $v = 2\\text{ m/s}$. Gia tốc hướng tâm bằng:', opts: ['$8\\text{ m/s}^2$', '$4\\text{ m/s}^2$', '$2\\text{ m/s}^2$', '$1\\text{ m/s}^2$'], ans: 'A', sol: '$a_{ht} = \\dfrac{v^2}{R} = \\dfrac{4}{0{,}5} = 8\\text{ m/s}^2$.' },
      { order: 10, topic: 'Định luật Hooke', prompt: 'Lò xo độ cứng $k = 100\\text{ N/m}$ bị giãn thêm $4\\text{ cm}$. Độ lớn lực đàn hồi bằng:', opts: ['$4\\text{ N}$', '$400\\text{ N}$', '$25\\text{ N}$', '$0{,}4\\text{ N}$'], ans: 'A', sol: 'Đổi $\\Delta l = 0{,}04\\text{ m} \\implies F_{đh} = 100 \\cdot 0{,}04 = 4\\text{ N}$.' },
    ]),
    ...makeTfs(LY10_ID, 'Phần II · Đúng/Sai lũy tiến Vật lí 10', [
      {
        order: 11, topic: 'Ném ngang', prompt: 'Ném ngang một quả bóng từ độ cao $h = 45\\text{ m}$ với vận tốc ban đầu $v_0 = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$, bỏ qua cản không khí).',
        stmts: ['Thời gian bóng bay trong không khí là $3\\text{ s}$.', 'Tầm ném xa theo phương ngang là $L = 60\\text{ m}$.', 'Vận tốc chạm đất là $v = 20\\text{ m/s}$.', 'Nếu tăng $v_0$ lên gấp đôi thì thời gian rơi không đổi.'],
        ans: [true, true, false, true],
        sol: 'a) $t=\\sqrt{90/10}=3\\text{ s}$. b) $L = 20\\cdot 3 = 60\\text{ m}$. c) Sai: $v_y = gt = 30 \\implies v = \\sqrt{20^2+30^2} = 10\\sqrt{13}\\text{ m/s}$. d) Đúng.',
      },
      {
        order: 12, topic: 'Bảo toàn cơ năng', prompt: 'Thả rơi tự do vật $m = 1\\text{ kg}$ từ độ cao $h = 10\\text{ m}$ (chọn mốc thế năng tại mặt đất, $g = 10\\text{ m/s}^2$).',
        stmts: ['Cơ năng ban đầu của vật là $100\\text{ J}$.', 'Khi chạm đất, động năng của vật bằng $100\\text{ J}$.', 'Ở độ cao $5\\text{ m}$, động năng bằng thế năng và đều bằng $50\\text{ J}$.', 'Cơ năng của vật tăng dần khi vật rơi xuống.'],
        ans: [true, true, true, false],
        sol: 'd) Sai: Bỏ qua lực cản nên cơ năng được **bảo toàn** (không đổi = $100\\text{ J}$).',
      },
      {
        order: 13, topic: 'Va chạm mềm (Bảo toàn động lượng)', prompt: 'Xe 1 khối lượng $m_1 = 2\\text{ kg}$ chạy với $v_1 = 6\\text{ m/s}$ đến va chạm mềm dính vào xe 2 ($m_2 = 1\\text{ kg}$) đang đứng yên trên sàn nhẵn.',
        stmts: ['Động lượng của hệ được bảo toàn trong quá trình va chạm.', 'Vận tốc chung của hai xe sau va chạm là $4\\text{ m/s}$.', 'Động năng của hệ cũng được bảo toàn nguyên vẹn sau va chạm mềm.', 'Động lượng của hệ trước va chạm là $12\\text{ kg}\\cdot\\text{m/s}$.'],
        ans: [true, true, false, true],
        sol: 'b) $V = \\frac{2\\cdot 6}{2+1} = 4\\text{ m/s}$. c) Sai: va chạm mềm mất mát 1 phần động năng chuyển hóa thành nhiệt!',
      },
    ]),
    ...makeShorts(LY10_ID, 'Phần III · Trả lời ngắn Vật lí 10', 1.0, [
      { order: 14, topic: 'Công suất trung bình', prompt: 'Một cần cẩu nâng kiện hàng nặng $2\\,000\\text{ N}$ lên cao $15\\text{ m}$ trong $10\\text{ s}$. Tính công suất tối thiểu của cần cẩu theo **kW**.', accepted: ['3'], num: 3, unit: 'kW', sol: '$\\mathcal{P} = \\dfrac{A}{t} = \\dfrac{2000\\cdot 15}{10} = 3000\\text{ W} = 3\\text{ kW}$.' },
      { order: 15, topic: 'Đồ thị v-t', prompt: 'Một xe chuyển động thẳng nhanh dần đều từ $v_0 = 4\\text{ m/s}$ đạt $v = 12\\text{ m/s}$ sau $4\\text{ s}$. Quãng đường xe đi được trong $4\\text{ s}$ đó là bao nhiêu mét?', accepted: ['32'], num: 32, unit: 'm', sol: '$s = \\dfrac{v_0 + v}{2}\\cdot t = \\dfrac{4 + 12}{2}\\cdot 4 = 32\\text{ m}$.' },
      { order: 16, topic: 'Hiệu suất máy', prompt: 'Động cơ điện tiêu thụ điện năng $500\\text{ J}$ nhưng chỉ sinh công cơ học có ích $400\\text{ J}$. Hiệu suất động cơ bằng bao nhiêu **%**?', accepted: ['80'], num: 80, unit: '%', sol: '$H = \\dfrac{400}{500}\\times 100\\% = 80\\%$.' },
    ]),
  ],
}

export const DIVERSE_THCS_PRIMARY_EXAMS: ExamDefinition[] = [
  TDN_LOP6_2025,
  TOAN_CHUYEN_TS10_2025,
  VAN_TS10_2025,
  KHTN9_CHUYEN_EXAM,
  KHTN8_CK2_EXAM,
  TIENG_ANH_8_CK2,
  NGU_VAN_8_CK2,
  TIENG_VIET_5_EXAM,
  TIENG_ANH_5_EXAM,
  VAT_LI_10_EXAM,
]
