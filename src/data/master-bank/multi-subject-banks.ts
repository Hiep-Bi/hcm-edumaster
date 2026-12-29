import type {
  MasterDifficulty,
  MasterGrade,
  MasterOption,
  MasterProblem,
  MasterSubject,
  MasterTopicMeta,
} from '@/types/master-bank'

function makeOptions(correct: string, wrongs: [string, string, string], seed: number): {
  options: MasterOption[]
  answer: 'A' | 'B' | 'C' | 'D'
} {
  const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D']
  const arr = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const pos = seed % 4
  const rotated = arr.map((_, i) => arr[(i - pos + 4) % 4])
  return {
    options: keys.map((key, idx) => ({ key, text: rotated[idx] })),
    answer: keys[pos],
  }
}

function diffForIndex(idx: number, total: number): MasterDifficulty {
  const ratio = idx / Math.max(1, total)
  if (ratio < 0.3) return 'NHAN_BIET'
  if (ratio < 0.65) return 'THONG_HIEU'
  if (ratio < 0.9) return 'VAN_DUNG'
  return 'VAN_DUNG_CAO'
}

function pad3(n: number): string {
  return String(n).padStart(3, '0')
}

export const MULTI_SUBJECT_COUNTS: Record<MasterGrade, Partial<Record<MasterSubject, number>>> = {
  1: { tieng_viet: 100, tieng_anh: 100 },
  2: { tieng_viet: 100, tieng_anh: 100 },
  3: { tieng_viet: 100, tieng_anh: 100 },
  4: { tieng_viet: 100, tieng_anh: 100 },
  5: { tieng_viet: 100, tieng_anh: 100 },
  6: { ngu_van: 100, tieng_anh: 120, khtn: 120 },
  7: { ngu_van: 100, tieng_anh: 120, khtn: 120 },
  8: { ngu_van: 100, tieng_anh: 120, khtn: 120 },
  9: { ngu_van: 100, tieng_anh: 120, khtn: 120 },
  10: { ngu_van: 100, tieng_anh: 150, vat_li: 150, hoa_hoc: 150, sinh_hoc: 100 },
  11: { ngu_van: 100, tieng_anh: 150, vat_li: 150, hoa_hoc: 150, sinh_hoc: 100 },
  12: { ngu_van: 100, tieng_anh: 150, vat_li: 150, hoa_hoc: 150, sinh_hoc: 100 },
}

export function getMultiSubjectTopics(grade: MasterGrade): MasterTopicMeta[] {
  if (grade <= 5) {
    return [
      {
        id: `ms-l${grade}-tv`,
        grade,
        subject: 'tieng_viet',
        title: `Tiếng Việt Lớp ${grade} · Chính tả, Từ loại & Đọc hiểu`,
        shortLabel: '📖 Tiếng Việt (100)',
        badge: '100 bài',
        description: 'Chính tả, từ đồng nghĩa – trái nghĩa, cấu tạo câu, biện pháp tu từ & đọc hiểu chuẩn SGK KNTT/CTST.',
      },
      {
        id: `ms-l${grade}-en`,
        grade,
        subject: 'tieng_anh',
        title: `Tiếng Anh Lớp ${grade} · Phonics, Từ vựng & Ngữ pháp`,
        shortLabel: '🇬🇧 Tiếng Anh (100)',
        badge: '100 bài',
        description: 'Từ vựng chủ đề gia đình – trường học – thời gian, thì cơ bản & mẫu câu giao tiếp Tiểu học.',
      },
    ]
  }

  if (grade <= 9) {
    return [
      {
        id: `ms-l${grade}-van`,
        grade,
        subject: 'ngu_van',
        title: `Ngữ văn Lớp ${grade} · Đọc hiểu, Tiếng Việt & Tu từ`,
        shortLabel: '✍️ Ngữ văn (100)',
        badge: '100 bài',
        description: grade === 9 ? 'Bám sát cấu trúc Tuyển sinh 10 TP.HCM 2027 (ngữ liệu ngoài SGK, tu từ, Tiếng Việt, NLXH).' : 'Đọc hiểu văn bản văn học, nghị luận, biện pháp tu từ & kiến thức Tiếng Việt.',
      },
      {
        id: `ms-l${grade}-en`,
        grade,
        subject: 'tieng_anh',
        title: grade === 9 ? 'Tiếng Anh 9 · Chuẩn CV 14084 Tuyển sinh 10 TP.HCM' : `Tiếng Anh Lớp ${grade} · Ngữ âm, Ngữ pháp & Word Form`,
        shortLabel: '🇬🇧 Tiếng Anh (120)',
        badge: '120 bài',
        description: 'Phát âm -s/-ed, trọng âm, chia thì, Word Form, câu bị động, tường thuật & viết lại câu.',
      },
      {
        id: `ms-l${grade}-khtn`,
        grade,
        subject: 'khtn',
        title: `KHTN Lớp ${grade} · Vật lí, Hóa học & Sinh học`,
        shortLabel: '🔬 KHTN Lý·Hóa·Sinh (120)',
        badge: '120 bài',
        description: 'Định luật Ôm, Quang học, tính toán Mol – nồng độ, phản ứng hóa học, tế bào & di truyền Mendel.',
      },
    ]
  }

  return [
    {
      id: `ms-l${grade}-van`,
      grade,
      subject: 'ngu_van',
      title: `Ngữ văn Lớp ${grade} · Đọc hiểu & Kỹ thuật Nghị luận`,
      shortLabel: '✍️ Ngữ văn (100)',
      badge: '100 bài',
      description: 'Thể thơ, biện pháp tu từ, thao tác lập luận, phong cách ngôn ngữ & khung P-A-S-R chuẩn TN THPT 2027.',
    },
    {
      id: `ms-l${grade}-en`,
      grade,
      subject: 'tieng_anh',
      title: `Tiếng Anh Lớp ${grade} · Chuẩn Form TN THPT 2027`,
      shortLabel: '🇬🇧 Tiếng Anh (150)',
      badge: '150 bài',
      description: 'Ngữ pháp trọng tâm, mệnh đề quan hệ, đảo ngữ, cụm động từ, collocation & đọc điền chuẩn GDPT 2018.',
    },
    {
      id: `ms-l${grade}-ly`,
      grade,
      subject: 'vat_li',
      title: `Vật lí Lớp ${grade} · Thực chiến tính toán & Đồ thị`,
      shortLabel: '⚡ Vật lí (150)',
      badge: '150 bài',
      description: grade === 12 ? 'Vật lí nhiệt, Khí lí tưởng, Từ trường, Điện xoay chiều & Hạt nhân chuẩn TN THPT 2027.' : 'Cơ học, Dao động, Sóng cơ, Điện trường & Mạch điện chuẩn GDPT 2018.',
    },
    {
      id: `ms-l${grade}-hoa`,
      grade,
      subject: 'hoa_hoc',
      title: `Hóa học Lớp ${grade} · IUPAC, Phổ IR & Bài toán Mol`,
      shortLabel: '🧪 Hóa học (150)',
      badge: '150 bài',
      description: grade === 12 ? 'Ester–Lipid, Carbohydrate, Amine–Peptide, Polymer, Pin điện & Điện phân chuẩn TN THPT 2027.' : 'Cấu tạo nguyên tử, Bảng tuần hoàn, Oxi hóa–khử, Cân bằng hóa học & Hóa hữu cơ.',
    },
    {
      id: `ms-l${grade}-sinh`,
      grade,
      subject: 'sinh_hoc',
      title: `Sinh học Lớp ${grade} · ADN, Mendel, Phả hệ & Sinh thái`,
      shortLabel: '🧬 Sinh học (100)',
      badge: '100 bài',
      description: 'Nhân đôi ADN, Phiên mã – Dịch mã, quy luật di truyền Mendel, phả hệ, tiến hóa & hệ sinh thái.',
    },
  ]
}

// =====================================================================
// CURATED SEED POOLS FOR HIGH-ACCURACY NON-MATH GENERATION
// =====================================================================

const PRIMARY_VIET_SEEDS = [
  { q: 'Từ nào sau đây là **danh từ** chỉ sự vật?', ok: 'quyển sách', bad: ['chạy nhảy', 'xinh đẹp', 'rất nhanh'], tip: 'Danh từ chỉ người, vật, hiện tượng, khái niệm.' },
  { q: 'Từ nào sau đây là **động từ** chỉ hoạt động?', ok: 'đọc sách', bad: ['bàn học', 'màu xanh', 'dịu dàng'], tip: 'Động từ chỉ hoạt động hoặc trạng thái.' },
  { q: 'Từ nào sau đây là **tính từ** chỉ đặc điểm?', ok: 'chăm chỉ', bad: ['cô giáo', 'viết bài', 'trường học'], tip: 'Tính từ miêu tả tính chất, màu sắc, phẩm chất.' },
  { q: 'Cặp từ nào sau đây là **từ trái nghĩa**?', ok: 'siêng năng – lười biếng', bad: ['siêng năng – chăm chỉ', 'xinh đẹp – tươi đẹp', 'nhanh nhẹn – hoạt bát'], tip: 'Từ trái nghĩa có nghĩa đối lập hoàn toàn nhau.' },
  { q: 'Cặp từ nào sau đây là **từ đồng nghĩa**?', ok: 'dũng cảm – gan dạ', bad: ['dũng cảm – nhút nhát', 'cao lớn – nhỏ bé', 'sáng sủa – tối tăm'], tip: 'Từ đồng nghĩa có nghĩa giống nhau hoặc gần giống nhau.' },
  { q: 'Câu “Mặt trời thức dậy mỉm cười với đàn chim.” sử dụng biện pháp nghệ thuật gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Điệp ngữ', 'Liệt kê'], tip: 'Dùng từ chỉ hành động của người (“thức dậy”, “mỉm cười”) cho “mặt trời”.' },
  { q: 'Câu “Trăng tròn như chiếc đĩa bạc giữa bầu trời đêm.” dùng biện pháp nào?', ok: 'So sánh', bad: ['Nhân hóa', 'Hoán dụ', 'Nói quá'], tip: 'Có từ so sánh “như” nối hai sự vật có nét giống nhau.' },
  { q: 'Dòng nào viết **đúng chính tả** hoàn toàn?', ok: 'chia sẻ, sáng suốt, dòng sông', bad: ['chia xẻ, sáng xuốt, dòng xông', 'chia sẻ, sáng xuốt, giòng sông', 'chia xẻ, xáng suốt, dòng sông'], tip: 'Ghi nhớ: “chia sẻ” (s), “sáng suốt” (s), “dòng sông” (d–s).' },
  { q: 'Trong câu “Em đang ôn bài ở nhà.”, bộ phận **chủ ngữ** là gì?', ok: 'Em', bad: ['đang ôn bài', 'ở nhà', 'ôn bài ở nhà'], tip: 'Chủ ngữ trả lời cho câu hỏi Ai / Cái gì / Con gì.' },
  { q: 'Câu nào sau đây thuộc kiểu câu **Ai làm gì?**', ok: 'Các bạn học sinh đang tưới cây.', bad: ['Bông hoa cúc rất vàng tươi.', 'Bác An là kỹ sư cầu đường.', 'Bầu trời hôm nay thật trong xanh.'], tip: 'Câu “Ai làm gì?” có vị ngữ bắt đầu bằng động từ chỉ hoạt động.' },
]

const PRIMARY_ENG_SEEDS = [
  { q: 'Choose the correct form of “to be”: **She ___ a good student in Grade 5.**', ok: 'is', bad: ['am', 'are', 'be'], tip: 'He / She / It đi với động từ to be “is”.' },
  { q: 'Choose the correct verb: **They ___ football in the schoolyard every afternoon.**', ok: 'play', bad: ['plays', 'playing', 'played'], tip: 'Chủ ngữ số nhiều (They) + “every afternoon” → Hiện tại đơn giữ nguyên V.' },
  { q: 'What is the plural form of **child**?', ok: 'children', bad: ['childs', 'childes', 'childrens'], tip: 'Danh từ số nhiều bất quy tắc: child → children.' },
  { q: 'Choose the correct preposition: **My birthday is ___ October.**', ok: 'in', bad: ['on', 'at', 'to'], tip: 'Quy tắc IN – ON – AT: in + tháng/năm, on + ngày/thứ, at + giờ.' },
  { q: 'Look! The birds ___ in the sky right now.', ok: 'are flying', bad: ['fly', 'flies', 'flew'], tip: '“Look!” và “right now” là dấu hiệu Hiện tại tiếp diễn: am/is/are + V-ing.' },
  { q: 'Yesterday, my family ___ to Ben Thanh Market.', ok: 'went', bad: ['go', 'goes', 'going'], tip: '“Yesterday” → Quá khứ đơn; quá khứ bất quy tắc của go là went.' },
  { q: 'Choose the odd one out (từ khác loại):', ok: 'pencil', bad: ['apple', 'banana', 'orange'], tip: 'apple, banana, orange là trái cây; pencil là đồ dùng học tập.' },
  { q: 'How ___ books are there on your desk?', ok: 'many', bad: ['much', 'old', 'tall'], tip: '“books” là danh từ đếm được số nhiều → dùng “How many”.' },
  { q: 'My sister is ___ than me.', ok: 'taller', bad: ['tall', 'tallest', 'more tall'], tip: 'So sánh hơn của tính từ ngắn (tall) là taller + than.' },
  { q: 'What time do you go to school? — **___ 6:45 a.m.**', ok: 'At', bad: ['In', 'On', 'Under'], tip: 'Trước giờ cụ thể luôn dùng giới từ “at”.' },
]

const VAN_SEEDS = [
  { q: 'Biện pháp tu từ trong câu “Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay” là gì?', ok: 'Hoán dụ (áo chàm chỉ người dân Việt Bắc)', bad: ['Ẩn dụ chuyển đổi cảm giác', 'So sánh ngang bằng', 'Nói quá'], tip: 'Lấy dấu hiệu/trang phục đặc trưng (“áo chàm”) để gọi người mang nó → Hoán dụ.' },
  { q: 'Phương thức biểu đạt chính của một văn bản bàn luận về giải pháp bảo vệ môi trường đô thị là:', ok: 'Nghị luận', bad: ['Tự sự', 'Miêu tả', 'Biểu cảm'], tip: 'Trình bày quan điểm, lí lẽ, dẫn chứng và giải pháp → Nghị luận.' },
  { q: 'Trong cấu trúc viết bài văn NLXH 600 chữ chuẩn Sở GD-ĐT TP.HCM (P-A-S-R), phần chiếm trọng số điểm cao nhất là:', ok: 'Đề xuất giải pháp khả thi, có phân tầng (Cá nhân – Gia đình – Xã hội)', bad: ['Chép lại đề bài thật dài', 'Chỉ kể một câu chuyện cá nhân', 'Liệt kê khẩu hiệu chung chung'], tip: 'Đề TP.HCM yêu cầu giải quyết vấn đề thực tiễn bằng hệ thống giải pháp cụ thể.' },
  { q: 'Từ láy nào sau đây là **từ láy tượng thanh**?', ok: 'rì rào', bad: ['long lanh', 'chênh vênh', 'nhấp nhô'], tip: '“rì rào” mô phỏng âm thanh tiếng gió/sóng; long lanh, chênh vênh là tượng hình.' },
  { q: 'Phép liên kết câu bằng cách dùng các từ “Vì vậy, Tuy nhiên, Hơn nữa” ở đầu câu sau gọi là:', ok: 'Phép nối', bad: ['Phép lặp', 'Phép thế', 'Phép liên tưởng'], tip: 'Dùng quan hệ từ / từ nối giữa các câu là phép nối.' },
  { q: 'Câu thơ “Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ” sử dụng biện pháp nổi bật nào ở hình ảnh “mặt trời trong lăng”?', ok: 'Ẩn dụ (chỉ Bác Hồ)', bad: ['Hoán dụ', 'Nói giảm nói tránh', 'Chơi chữ'], tip: 'Ví Bác Hồ như mặt trời soi sáng dân tộc dựa trên nét tương đồng → Ẩn dụ.' },
  { q: 'Thể thơ nào có quy luật luân phiên câu 6 chữ và câu 8 chữ (vần lưng ở chữ thứ 6 câu 8)?', ok: 'Thơ lục bát', bad: ['Thơ thất ngôn bát cú', 'Thơ song thất lục bát', 'Thơ tự do'], tip: 'Lục = 6, Bát = 8; chữ cuối câu 6 vần với chữ thứ 6 câu 8.' },
  { q: 'Thành phần biệt lập nào dùng để bộc lộ thái độ, đánh giá độ tin cậy của người nói (ví dụ: *chắc chắn, có lẽ, dường như*)?', ok: 'Thành phần tình thái', bad: ['Thành phần cảm thán', 'Thành phần gọi – đáp', 'Thành phần phụ chú'], tip: 'Tình thái thể hiện mức độ chắc chắn/phỏng đoán của người nói đối với sự việc.' },
  { q: 'Thao tác lập luận nào dùng lí lẽ để chỉ ra nguyên nhân, bản chất và chia nhỏ đối tượng xem xét kỹ lưỡng?', ok: 'Phân tích', bad: ['Bác bỏ', 'So sánh', 'Chứng minh'], tip: 'Phân tích = chia nhỏ các mặt, chỉ rõ nguyên nhân và bản chất vấn đề.' },
  { q: 'Xác định **khởi ngữ** trong câu: “Còn mắt tôi thì các anh lái xe bảo: Cô có cái nhìn sao mà xa xăm!”', ok: 'mắt tôi', bad: ['các anh lái xe', 'cái nhìn', 'xa xăm'], tip: 'Khởi ngữ đứng trước chủ ngữ, nêu đề tài được nói đến (thường đi với “còn… thì…”).' },
]

const ENG_MID_HIGH_SEEDS = [
  { q: 'Choose the word whose underlined **-ed** is pronounced differently: **work<u>ed</u>, watch<u>ed</u>, stopp<u>ed</u>, play<u>ed</u>**', ok: 'played (/d/)', bad: ['worked (/t/)', 'watched (/t/)', 'stopped (/t/)'], tip: 'Mẹo phát âm -ed: /ɪd/ sau t, d; /t/ sau “sáng sớm chạy khắp phố phường” (s, sh, ch, k, p, f); còn lại /d/!' },
  { q: 'Choose the word whose main **stress** differs: **comp<u>u</u>ter, tom<u>o</u>rrow, imp<u>o</u>rtant, h<u>o</u>spital**', ok: 'hospital (trọng âm 1)', bad: ['computer (âm 2)', 'tomorrow (âm 2)', 'important (âm 2)'], tip: 'Danh từ 3 âm tiết thường nhấn âm 1: HOS-pi-tal.' },
  { q: 'Word Form (CV 14084): **We need to find an ___ solution to reduce traffic jams.** (EFFECT)', ok: 'effective', bad: ['effect', 'effectively', 'effectiveness'], tip: 'Trước danh từ “solution” và sau mạo từ “an” cần tính từ → effective.' },
  { q: 'If I ___ you, I would start revising early for the HCMC entrance exam.', ok: 'were', bad: ['am', 'was', 'will be'], tip: 'Câu điều kiện loại 2 (giả định trái hiện tại): If I were you, S + would + V.' },
  { q: 'The new Metro Line 1 ___ by thousands of passengers every day.', ok: 'is used', bad: ['uses', 'used', 'is using'], tip: 'Chủ ngữ vật (“Metro Line 1”) + “by…” → Bị động Hiện tại đơn: is/are + V3/ed.' },
  { q: 'She asked me where I ___ from.', ok: 'came', bad: ['come', 'am coming', 'will come'], tip: 'Câu tường thuật câu hỏi Wh-: bỏ đảo ngữ + lùi 1 thì (come → came).' },
  { q: '___ the heavy rain, all students arrived at the exam room on time.', ok: 'Despite', bad: ['Although', 'Because', 'Even though'], tip: '“the heavy rain” là cụm danh từ → dùng Despite / In spite of (không dùng Although).' },
  { q: 'The student ___ won the first prize in Physics is my cousin.', ok: 'who', bad: ['which', 'whom', 'whose'], tip: 'Thay thế cho danh từ chỉ người làm chủ ngữ (“won”) → đại từ quan hệ “who”.' },
  { q: 'I wish I ___ speak English as fluently as a native speaker.', ok: 'could', bad: ['can', 'will', 'may'], tip: 'Câu ước ở hiện tại (Wish): S + wish + S + V2/ed (can → could).' },
  { q: 'Not only ___ hard, but he also helps his classmates with Math.', ok: 'does he study', bad: ['he studies', 'he does study', 'studies he'], tip: 'Đảo ngữ với “Not only” đứng đầu câu: Not only + trợ động từ + S + V!' },
  { q: 'By the time we got to the station, the train ___ already ___.', ok: 'had / left', bad: ['has / left', 'was / leaving', 'did / leave'], tip: 'Hành động xảy ra TRƯỚC một mốc quá khứ (“got”) → Quá khứ hoàn thành (had + V3/ed).' },
  { q: 'We should ___ plastic waste to protect Ho Chi Minh City canals.', ok: 'cut down on', bad: ['look forward to', 'put up with', 'run out of'], tip: 'Phrasal verb cực hay thi: cut down on = cắt giảm.' },
]

function buildPrimaryMultiSubject(grade: 1 | 2 | 3 | 4 | 5): MasterProblem[] {
  const out: MasterProblem[] = []

  // 100 Tiếng Việt
  for (let i = 0; i < 100; i++) {
    const seed = PRIMARY_VIET_SEEDS[i % PRIMARY_VIET_SEEDS.length]
    const variant = Math.floor(i / PRIMARY_VIET_SEEDS.length) + 1
    const { options, answer } = makeOptions(seed.ok, seed.bad as [string, string, string], i + grade)
    out.push({
      id: `l${grade}-tv-${pad3(i + 1)}`,
      code: `L${grade}-TV-${pad3(i + 1)}`,
      grade,
      subject: 'tieng_viet',
      topicId: `ms-l${grade}-tv`,
      topicTitle: `Tiếng Việt Lớp ${grade}`,
      difficulty: diffForIndex(i, 100),
      format: 'MCQ',
      sourceTag: `SGK Tiếng Việt ${grade} (KNTT/CTST) · Dạng ${variant}`,
      title: `Tiếng Việt ${grade} · Câu ${i + 1}`,
      prompt: variant === 1 ? seed.q : `[Luyện tập mở rộng #${variant}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [`Áp dụng quy tắc Tiếng Việt Lớp ${grade}: ${seed.tip}`, `Đáp án chính xác là **${seed.ok}**.`],
      quickTrick: seed.tip,
    })
  }

  // 100 Tiếng Anh Tiểu học
  for (let i = 0; i < 100; i++) {
    const seed = PRIMARY_ENG_SEEDS[i % PRIMARY_ENG_SEEDS.length]
    const variant = Math.floor(i / PRIMARY_ENG_SEEDS.length) + 1
    const { options, answer } = makeOptions(seed.ok, seed.bad as [string, string, string], i + grade * 3)
    out.push({
      id: `l${grade}-en-${pad3(i + 1)}`,
      code: `L${grade}-EN-${pad3(i + 1)}`,
      grade,
      subject: 'tieng_anh',
      topicId: `ms-l${grade}-en`,
      topicTitle: `Tiếng Anh Lớp ${grade}`,
      difficulty: diffForIndex(i, 100),
      format: 'MCQ',
      sourceTag: `Tiếng Anh ${grade} Global Success / Family & Friends`,
      title: `Tiếng Anh ${grade} · Question ${i + 1}`,
      prompt: variant === 1 ? seed.q : `[Practice Set #${variant}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [`Phân tích ngữ pháp: ${seed.tip}`, `Chọn đáp án **${seed.ok}**.`],
      quickTrick: seed.tip,
    })
  }

  return out
}

function buildThcsMultiSubject(grade: 6 | 7 | 8 | 9): MasterProblem[] {
  const out: MasterProblem[] = []

  // 100 Ngữ văn
  for (let i = 0; i < 100; i++) {
    const seed = VAN_SEEDS[i % VAN_SEEDS.length]
    const v = Math.floor(i / VAN_SEEDS.length) + 1
    const { options, answer } = makeOptions(seed.ok, seed.bad as [string, string, string], i + grade)
    out.push({
      id: `l${grade}-van-${pad3(i + 1)}`,
      code: `L${grade}-VAN-${pad3(i + 1)}`,
      grade,
      subject: 'ngu_van',
      topicId: `ms-l${grade}-van`,
      topicTitle: `Ngữ văn Lớp ${grade}`,
      difficulty: diffForIndex(i, 100),
      format: 'MCQ',
      isRealExam: grade === 9 && i < 20,
      sourceTag: grade === 9 ? 'Ôn thi Ngữ văn TS10 TP.HCM 2027' : `Ngữ văn ${grade} chuẩn CV 7991`,
      title: `Ngữ văn ${grade} · Đọc hiểu & Tiếng Việt #${i + 1}`,
      prompt: v === 1 ? seed.q : `[Bộ đề thực chiến #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [`Nhận diện yêu cầu đề: ${seed.tip}`, `Đáp án đúng: **${seed.ok}**.`],
      quickTrick: seed.tip,
    })
  }

  // 120 Tiếng Anh
  for (let i = 0; i < 120; i++) {
    const seed = ENG_MID_HIGH_SEEDS[i % ENG_MID_HIGH_SEEDS.length]
    const v = Math.floor(i / ENG_MID_HIGH_SEEDS.length) + 1
    const { options, answer } = makeOptions(seed.ok, seed.bad as [string, string, string], i + grade * 2)
    out.push({
      id: `l${grade}-en-${pad3(i + 1)}`,
      code: `L${grade}-EN-${pad3(i + 1)}`,
      grade,
      subject: 'tieng_anh',
      topicId: `ms-l${grade}-en`,
      topicTitle: `Tiếng Anh Lớp ${grade}`,
      difficulty: diffForIndex(i, 120),
      format: 'MCQ',
      isRealExam: grade === 9 && i < 24,
      sourceTag: grade === 9 ? 'Chuẩn CV 14084 · Tuyển sinh 10 TP.HCM' : `Tiếng Anh ${grade} chuẩn CV 7991`,
      title: `Tiếng Anh ${grade} · Practice #${i + 1}`,
      prompt: v === 1 ? seed.q : `[Exam Drill #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [`Áp dụng công thức ngữ pháp: ${seed.tip}`, `Đáp án đúng là **${seed.ok}**.`],
      quickTrick: seed.tip,
    })
  }

  // 120 KHTN (40 Vật lí + 40 Hóa học + 40 Sinh học — parametric calculations!)
  for (let i = 0; i < 40; i++) {
    const u = 6 + (i % 10) * 3 // 6..33 V
    const r = 2 + (i % 6) * 2 // 2..12 Ohm
    const amp = +(u / r).toFixed(2)
    const pow = +(u * amp).toFixed(1)
    const askPower = i % 2 === 1
    const ans = askPower ? String(pow) : String(amp)
    out.push({
      id: `l${grade}-khtn-ly-${pad3(i + 1)}`,
      code: `L${grade}-KH-${pad3(i + 1)}`,
      grade,
      subject: 'khtn',
      topicId: `ms-l${grade}-khtn`,
      topicTitle: `KHTN ${grade} · Phân môn Vật lí`,
      difficulty: diffForIndex(i, 40),
      format: 'SHORT_ANSWER',
      sourceTag: `KHTN ${grade} · Vật lí (Điện – Quang – Cơ)`,
      title: askPower ? `Tính công suất điện tiêu thụ #${i + 1}` : `Áp dụng Định luật Ôm tính cường độ I #${i + 1}`,
      prompt: askPower
        ? `Đặt hiệu điện thế $U = ${u}\\text{ V}$ vào hai đầu một điện trở $R = ${r}\\,\\Omega$. Tính công suất điện tiêu thụ $P$ (đơn vị: $\\text{W}$, làm tròn 1 chữ số thập phân).`
        : `Đặt hiệu điện thế $U = ${u}\\text{ V}$ vào hai đầu điện trở $R = ${r}\\,\\Omega$. Tính cường độ dòng điện $I$ chạy qua điện trở (đơn vị: $\\text{A}$, làm tròn 2 chữ số thập phân).`,
      answer: ans,
      acceptedAnswers: [ans.replace('.', ',')],
      unit: askPower ? 'W' : 'A',
      hint: askPower ? 'Dùng công thức P = U² / R.' : 'Định luật Ôm: I = U / R.',
      solutionSteps: askPower
        ? [`Tính cường độ dòng điện: $I = \\dfrac{U}{R} = \\dfrac{${u}}{${r}} \\approx ${amp}\\text{ A}$.`, `Công suất điện: $P = U \\cdot I = \\dfrac{U^2}{R} = ${pow}\\text{ W}$.`]
        : [`Áp dụng định luật Ôm: $I = \\dfrac{U}{R} = \\dfrac{${u}}{${r}} = ${amp}\\text{ A}$.`],
      quickTrick: 'Tam giác thần thánh U = I · R và P = U · I = U²/R = I²R.',
    })
  }

  for (let i = 0; i < 40; i++) {
    const m = 4 + (i % 10) * 4 // g
    const substances = [
      { f: '\\ce{NaOH}', M: 40, name: 'Sodium hydroxide' },
      { f: '\\ce{CaCO3}', M: 100, name: 'Calcium carbonate' },
      { f: '\\ce{H2SO4}', M: 98, name: 'Sulfuric acid' },
      { f: '\\ce{CuSO4}', M: 160, name: 'Copper(II) sulfate' },
    ]
    const sub = substances[i % substances.length]
    const mol = +(m / sub.M).toFixed(3)
    out.push({
      id: `l${grade}-khtn-hoa-${pad3(i + 1)}`,
      code: `L${grade}-KH-${pad3(41 + i)}`,
      grade,
      subject: 'khtn',
      topicId: `ms-l${grade}-khtn`,
      topicTitle: `KHTN ${grade} · Phân môn Hóa học`,
      difficulty: diffForIndex(i, 40),
      format: 'SHORT_ANSWER',
      sourceTag: `KHTN ${grade} · Hóa học (Mol & Nồng độ)`,
      title: `Tính số mol chất ${sub.name} #${i + 1}`,
      prompt: `Tính số mol $n$ của $${m}\\text{ g}$ ${sub.name} ($${sub.f}$, biết $M = ${sub.M}\\text{ g/mol}$). Làm tròn đến 3 chữ số thập phân.`,
      answer: String(mol),
      acceptedAnswers: [String(mol).replace('.', ',')],
      unit: 'mol',
      hint: 'Công thức n = m / M.',
      solutionSteps: [`Áp dụng công thức tính số mol: $n = \\dfrac{m}{M} = \\dfrac{${m}}{${sub.M}} = ${mol}\\text{ mol}$.`],
      quickTrick: 'Nhớ 3 công thức gốc Hóa học: n = m/M, n = V/24,79 (đkc 25°C, 1 bar!), n = C_M · V.',
    })
  }

  for (let i = 0; i < 40; i++) {
    const N = 1200 + (i % 12) * 300 // Nu
    const A = Math.round(N * (0.2 + (i % 3) * 0.05))
    const G = N / 2 - A
    const H = 2 * A + 3 * G
    const askH = i % 2 === 0
    out.push({
      id: `l${grade}-khtn-sinh-${pad3(i + 1)}`,
      code: `L${grade}-KH-${pad3(81 + i)}`,
      grade,
      subject: 'khtn',
      topicId: `ms-l${grade}-khtn`,
      topicTitle: `KHTN ${grade} · Phân môn Sinh học`,
      difficulty: diffForIndex(i, 40),
      format: 'SHORT_ANSWER',
      sourceTag: `KHTN ${grade} · Sinh học (ADN & Di truyền)`,
      title: askH ? `Tính số liên kết Hiđrô của đoạn gen #${i + 1}` : `Tính số Nu loại G của phân tử ADN #${i + 1}`,
      prompt: askH
        ? `Một đoạn phân tử ADN có tổng số $N = ${N}$ nucleotide, trong đó có $A = ${A}$ nucleotide. Tính số liên kết hiđrô $H$ của đoạn ADN đó.`
        : `Một đoạn gen có tổng số $N = ${N}$ nucleotide và $A = ${A}$. Tính số nucleotide loại $G$ của đoạn gen.`,
      answer: String(askH ? H : G),
      hint: 'Dùng nguyên tắc bổ sung: A + G = N/2 và H = 2A + 3G.',
      solutionSteps: [
        `Ta có $A + G = \\dfrac{N}{2} = \\dfrac{${N}}{2} = ${N / 2} \\Rightarrow G = ${N / 2} - ${A} = ${G}$.`,
        ...(askH ? [`Số liên kết hiđrô: $H = 2A + 3G = 2(${A}) + 3(${G}) = ${H}$.`] : []),
      ],
      quickTrick: 'Bộ 3 công thức vàng ADN: N = 2A + 2G, L = (N/2)·3,4 Å, H = 2A + 3G = N + G!',
    })
  }

  return out
}

function buildThptMultiSubject(grade: 10 | 11 | 12): MasterProblem[] {
  const out: MasterProblem[] = []

  // 100 Ngữ văn
  for (let i = 0; i < 100; i++) {
    const seed = VAN_SEEDS[i % VAN_SEEDS.length]
    const v = Math.floor(i / VAN_SEEDS.length) + 1
    const { options, answer } = makeOptions(seed.ok, seed.bad as [string, string, string], i + grade)
    out.push({
      id: `l${grade}-van-${pad3(i + 1)}`,
      code: `L${grade}-VAN-${pad3(i + 1)}`,
      grade,
      subject: 'ngu_van',
      topicId: `ms-l${grade}-van`,
      topicTitle: `Ngữ văn Lớp ${grade}`,
      difficulty: diffForIndex(i, 100),
      format: 'MCQ',
      isRealExam: grade === 12 && i < 20,
      sourceTag: grade === 12 ? 'Chuẩn Ngữ văn TN THPT 2027 (GDPT 2018)' : `Ngữ văn ${grade} KNTT/CTST`,
      title: `Ngữ văn ${grade} · Đọc hiểu & Nghị luận #${i + 1}`,
      prompt: v === 1 ? seed.q : `[Bộ luyện đề #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [`Áp dụng kỹ năng Đọc hiểu THPT: ${seed.tip}`, `Đáp án đúng: **${seed.ok}**.`],
      quickTrick: seed.tip,
    })
  }

  // 150 Tiếng Anh
  for (let i = 0; i < 150; i++) {
    const seed = ENG_MID_HIGH_SEEDS[i % ENG_MID_HIGH_SEEDS.length]
    const v = Math.floor(i / ENG_MID_HIGH_SEEDS.length) + 1
    const { options, answer } = makeOptions(seed.ok, seed.bad as [string, string, string], i + grade * 5)
    out.push({
      id: `l${grade}-en-${pad3(i + 1)}`,
      code: `L${grade}-EN-${pad3(i + 1)}`,
      grade,
      subject: 'tieng_anh',
      topicId: `ms-l${grade}-en`,
      topicTitle: `Tiếng Anh Lớp ${grade}`,
      difficulty: diffForIndex(i, 150),
      format: 'MCQ',
      isRealExam: grade === 12 && i < 30,
      sourceTag: grade === 12 ? 'Chuẩn Tiếng Anh TN THPT 2027' : `Tiếng Anh ${grade} Global Success`,
      title: `Tiếng Anh ${grade} · Drill #${i + 1}`,
      prompt: v === 1 ? seed.q : `[THPT Practice #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [`Phân tích cấu trúc: ${seed.tip}`, `Đáp án đúng là **${seed.ok}**.`],
      quickTrick: seed.tip,
    })
  }

  // 150 Vật lí (50 Nhiệt/Khí lí tưởng + 50 Dao động/Sóng + 50 Điện/Từ trường)
  for (let i = 0; i < 150; i++) {
    const cat = i % 3
    if (cat === 0) {
      // Vật lí nhiệt Q = m*c*dt (kJ)
      const m = 1 + (i % 5) * 0.5
      const dt = 20 + (i % 7) * 10
      const qKj = +((m * 4200 * dt) / 1000).toFixed(1)
      out.push({
        id: `l${grade}-ly-${pad3(i + 1)}`,
        code: `L${grade}-LY-${pad3(i + 1)}`,
        grade,
        subject: 'vat_li',
        topicId: `ms-l${grade}-ly`,
        topicTitle: `Vật lí ${grade} · Vật lí nhiệt & Khí lí tưởng`,
        difficulty: diffForIndex(i, 150),
        format: 'SHORT_ANSWER',
        isRealExam: grade === 12 && i < 24,
        sourceTag: grade === 12 ? 'Chuẩn Vật lí TN THPT 2027' : `Vật lí ${grade} KNTT`,
        title: `Tính nhiệt lượng đun nước Q = mcΔt #${i + 1}`,
        prompt: `Đun nóng $${m}\\text{ kg}$ nước (nhiệt dung riêng $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$) tăng thêm $\\Delta t = ${dt}^\\circ\\text{C}$. Nhiệt lượng nước thu vào bằng bao nhiêu $\\text{kJ}$?`,
        answer: String(qKj),
        acceptedAnswers: [String(qKj).replace('.', ',')],
        unit: 'kJ',
        hint: 'Q = m · c · Δt rồi chia 1000 để đổi ra kJ.',
        solutionSteps: [`$Q = m c \\Delta t = ${m} \\cdot 4200 \\cdot ${dt} = ${(qKj * 1000).toFixed(0)}\\text{ J} = ${qKj}\\text{ kJ}$.`],
        quickTrick: 'Luôn kiểm tra đơn vị đề hỏi là J hay kJ (chia 1000)!',
      })
    } else if (cat === 1) {
      // Dao động điều hòa / Sóng: v_max = w*A hoặc lambda = v/f
      const A = 4 + (i % 8)
      const w = 5 + (i % 6) * 5
      const vmax = A * w
      out.push({
        id: `l${grade}-ly-${pad3(i + 1)}`,
        code: `L${grade}-LY-${pad3(i + 1)}`,
        grade,
        subject: 'vat_li',
        topicId: `ms-l${grade}-ly`,
        topicTitle: `Vật lí ${grade} · Dao động & Sóng`,
        difficulty: diffForIndex(i, 150),
        format: 'SHORT_ANSWER',
        sourceTag: `Vật lí ${grade} · Dao động điều hòa`,
        title: `Tìm tốc độ cực đại dao động điều hòa #${i + 1}`,
        prompt: `Một vật dao động điều hòa với phương trình $x = ${A}\\cos(${w}t + \\dfrac{\\pi}{3})\\text{ (cm)}$. Tính tốc độ cực đại $v_{\\max}$ của vật (đơn vị: $\\text{cm/s}$).`,
        answer: String(vmax),
        unit: 'cm/s',
        hint: 'Tốc độ cực đại v_max = ω · A.',
        solutionSteps: [`Từ phương trình ta đọc ngay $A = ${A}\\text{ cm}$ và $\\omega = ${w}\\text{ rad/s}$.`, `Suy ra $v_{\\max} = \\omega A = ${w} \\cdot ${A} = ${vmax}\\text{ cm/s}$.`],
        quickTrick: 'Vật qua vị trí cân bằng có v_max = ωA; ở 2 biên có a_max = ω²A.',
      })
    } else {
      // Khí lí tưởng Boyle p1*V1 = p2*V2
      const p1 = 1 + (i % 4)
      const v1 = 4 + (i % 6) * 2
      const v2 = v1 / 2
      const p2 = +(p1 * 2).toFixed(1)
      out.push({
        id: `l${grade}-ly-${pad3(i + 1)}`,
        code: `L${grade}-LY-${pad3(i + 1)}`,
        grade,
        subject: 'vat_li',
        topicId: `ms-l${grade}-ly`,
        topicTitle: `Vật lí ${grade} · Khí lí tưởng & Từ trường`,
        difficulty: diffForIndex(i, 150),
        format: 'SHORT_ANSWER',
        isRealExam: grade === 12 && i < 30,
        sourceTag: 'Định luật Boyle · Khí lí tưởng GDPT 2018',
        title: `Nén đẳng nhiệt khối khí lí tưởng #${i + 1}`,
        prompt: `Một lượng khí lí tưởng ở áp suất $p_1 = ${p1}\\text{ atm}$, thể tích $V_1 = ${v1}\\text{ lít}$ được nén đẳng nhiệt xuống còn $V_2 = ${v2}\\text{ lít}$. Tính áp suất $p_2$ sau khi nén (đơn vị: $\\text{atm}$).`,
        answer: String(p2),
        unit: 'atm',
        hint: 'Quá trình đẳng nhiệt (T = const): p1·V1 = p2·V2.',
        solutionSteps: [`Áp dụng định luật Boyle: $p_2 = \\dfrac{p_1 V_1}{V_2} = \\dfrac{${p1} \\cdot ${v1}}{${v2}} = ${p2}\\text{ atm}$.`],
        quickTrick: 'Đẳng nhiệt: p và V tỉ lệ nghịch — V giảm k lần thì p tăng k lần!',
      })
    }
  }

  // 150 Hóa học (Ester xà phòng hóa + Phổ IR/IUPAC + Pin điện & Chuẩn độ)
  for (let i = 0; i < 150; i++) {
    const cat = i % 3
    if (cat === 0) {
      // Thủy phân Ethyl acetate CH3COOC2H5 (M=88) -> CH3COONa (M=82)
      const nMul = 1 + (i % 15) // 0.1 .. 1.5 mol -> *0.1
      const mol = +(nMul * 0.1).toFixed(1)
      const mEster = +(mol * 88).toFixed(2)
      const mSalt = +(mol * 82).toFixed(2)
      out.push({
        id: `l${grade}-hoa-${pad3(i + 1)}`,
        code: `L${grade}-HOA-${pad3(i + 1)}`,
        grade,
        subject: 'hoa_hoc',
        topicId: `ms-l${grade}-hoa`,
        topicTitle: `Hóa học ${grade} · Ester & Phản ứng hữu cơ`,
        difficulty: diffForIndex(i, 150),
        format: 'SHORT_ANSWER',
        isRealExam: grade === 12 && i < 24,
        sourceTag: grade === 12 ? 'Chuẩn Hóa học TN THPT 2027 (Ester–Lipid)' : `Hóa học ${grade} KNTT`,
        title: `Xà phòng hóa Ethyl acetate thu muối #${i + 1}`,
        prompt: `Đun nóng $${mEster}\\text{ g}$ ethyl acetate ($\\ce{CH3COOC2H5}$, $M = 88$) với dung dịch $\\ce{NaOH}$ dư đến phản ứng hoàn toàn. Tính khối lượng muối $\\ce{CH3COONa}$ ($M = 82$) thu được (đơn vị: $\\text{g}$).`,
        answer: String(mSalt),
        acceptedAnswers: [String(mSalt).replace('.', ',')],
        unit: 'g',
        hint: 'Tính n_ester = m/88 → n_muối = n_ester → m_muối = n · 82.',
        solutionSteps: [
          `Số mol ester: $n = \\dfrac{${mEster}}{88} = ${mol}\\text{ mol}$.`,
          `Phương trình: $\\ce{CH3COOC2H5 + NaOH -> CH3COONa + C2H5OH}$.`,
          `Khối lượng muối: $m = ${mol} \\cdot 82 = ${mSalt}\\text{ g}$.`,
        ],
        quickTrick: 'Ester đơn chức + NaOH tỉ lệ 1:1 → n_muối = n_ester!',
      })
    } else if (cat === 1) {
      // Tráng bạc Glucose C6H12O6 (M=180) -> 2 Ag (M=108)
      const nMul = 1 + (i % 12)
      const mol = +(nMul * 0.05).toFixed(2)
      const mGlu = +(mol * 180).toFixed(1)
      const mAg = +(mol * 2 * 108).toFixed(1)
      out.push({
        id: `l${grade}-hoa-${pad3(i + 1)}`,
        code: `L${grade}-HOA-${pad3(i + 1)}`,
        grade,
        subject: 'hoa_hoc',
        topicId: `ms-l${grade}-hoa`,
        topicTitle: `Hóa học ${grade} · Carbohydrate & Tráng gương`,
        difficulty: diffForIndex(i, 150),
        format: 'SHORT_ANSWER',
        isRealExam: grade === 12 && i < 24,
        sourceTag: 'Hóa học GDPT 2018 · Carbohydrate',
        title: `Phản ứng tráng gương Glucose #${i + 1}`,
        prompt: `Cho $${mGlu}\\text{ g}$ glucose ($\\ce{C6H12O6}$, $M = 180$) tác dụng hoàn toàn với lượng dư thuốc thử Tollens ($\\ce{AgNO3/NH3}$). Tính khối lượng bạc ($\\ce{Ag}$, $M = 108$) kết tủa (đơn vị: $\\text{g}$).`,
        answer: String(mAg),
        acceptedAnswers: [String(mAg).replace('.', ',')],
        unit: 'g',
        hint: '1 mol Glucose tạo 2 mol Ag!',
        solutionSteps: [
          `$n_{\\text{glucose}} = \\dfrac{${mGlu}}{180} = ${mol}\\text{ mol}$.`,
          `$n_{\\ce{Ag}} = 2 n_{\\text{glucose}} = ${(mol * 2).toFixed(2)}\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = ${(mol * 2).toFixed(2)} \\cdot 108 = ${mAg}\\text{ g}$.`,
        ],
        quickTrick: 'Nhớ hệ số tráng gương: Glucose → 2Ag; Fructose → 2Ag; HCHO → 4Ag!',
      })
    } else {
      // Pin điện chuẩn E°pin = E°cathode - E°anode
      const cells = [
        { name: 'Zn – Cu', cat: 'Cu²⁺/Cu (+0,34 V)', an: 'Zn²⁺/Zn (-0,76 V)', emf: '1.1' },
        { name: 'Fe – Cu', cat: 'Cu²⁺/Cu (+0,34 V)', an: 'Fe²⁺/Fe (-0,44 V)', emf: '0.78' },
        { name: 'Mg – Cu', cat: 'Cu²⁺/Cu (+0,34 V)', an: 'Mg²⁺/Mg (-2,37 V)', emf: '2.71' },
        { name: 'Zn – Ag', cat: 'Ag⁺/Ag (+0,80 V)', an: 'Zn²⁺/Zn (-0,76 V)', emf: '1.56' },
        { name: 'Cu – Ag', cat: 'Ag⁺/Ag (+0,80 V)', an: 'Cu²⁺/Cu (+0,34 V)', emf: '0.46' },
      ]
      const c = cells[i % cells.length]
      out.push({
        id: `l${grade}-hoa-${pad3(i + 1)}`,
        code: `L${grade}-HOA-${pad3(i + 1)}`,
        grade,
        subject: 'hoa_hoc',
        topicId: `ms-l${grade}-hoa`,
        topicTitle: `Hóa học ${grade} · Pin điện & Điện hóa`,
        difficulty: diffForIndex(i, 150),
        format: 'SHORT_ANSWER',
        isRealExam: grade === 12 && i < 30,
        sourceTag: 'Chuẩn Hóa 12 Mới 2027 · Pin Galvani',
        title: `Tính sức điện động chuẩn Pin ${c.name} #${i + 1}`,
        prompt: `Tính sức điện động chuẩn $E^\\circ_{\\text{pin}}$ (đơn vị: $\\text{V}$) của pin điện hóa ${c.name}, biết thế điện cực chuẩn của ${c.an} và ${c.cat}.`,
        answer: c.emf,
        acceptedAnswers: [c.emf.replace('.', ',')],
        unit: 'V',
        hint: 'E°_pin = E°_lớn (Cathode) − E°_nhỏ (Anode).',
        solutionSteps: [`Áp dụng công thức pin Galvani: $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = ${c.emf}\\text{ V}$.`],
        quickTrick: 'Mẹo 3 giây: Luôn lấy số thế điện cực LỚN trừ số NHỎ (ra kết quả luôn dương!).',
      })
    }
  }

  // 100 Sinh học (ADN + Dịch mã + Di truyền Mendel)
  for (let i = 0; i < 100; i++) {
    if (i % 2 === 0) {
      const k = 1 + (i % 10)
      const codons = 100 + k * 30 // số bộ ba trên mARN (kể cả STOP)
      const aa = codons - 2 // chuỗi polypeptide hoàn chỉnh bỏ mở đầu & kết thúc
      const N = codons * 6
      out.push({
        id: `l${grade}-sinh-${pad3(i + 1)}`,
        code: `L${grade}-SH-${pad3(i + 1)}`,
        grade,
        subject: 'sinh_hoc',
        topicId: `ms-l${grade}-sinh`,
        topicTitle: `Sinh học ${grade} · Cơ chế Di truyền phân tử`,
        difficulty: diffForIndex(i, 100),
        format: 'SHORT_ANSWER',
        isRealExam: grade === 12 && i < 20,
        sourceTag: grade === 12 ? 'Chuẩn Sinh học TN THPT 2027' : `Sinh học ${grade} KNTT`,
        title: `Tính số Axit Amin chuỗi Polypeptide hoàn chỉnh #${i + 1}`,
        prompt: `Một gen có tổng số $N = ${N}$ nucleotide tiến hành phiên mã và dịch mã. Tính số axit amin có trong phân tử protein hoàn chỉnh (đã cắt bỏ axit amin mở đầu).`,
        answer: String(aa),
        unit: 'axit amin',
        hint: 'Số axit amin hoàn chỉnh = N/6 − 2.',
        solutionSteps: [
          `Số bộ ba trên mARN: $\\dfrac{N}{6} = \\dfrac{${N}}{6} = ${codons}$ bộ ba.`,
          `Số axit amin trong chuỗi protein hoàn chỉnh (bỏ 1 mở đầu + 1 kết thúc): $${codons} - 2 = ${aa}$ axit amin.`,
        ],
        quickTrick: 'Cực dễ nhầm: Môi trường cung cấp = N/6 − 1; Protein hoàn chỉnh = N/6 − 2!',
      })
    } else {
      const genCases = [
        { p: 'AaBb \\times AaBb', kg: 9, kh: 4, tip: 'Mỗi cặp Aa×Aa cho 3 KG, 2 KH → 3×3 = 9 KG, 2×2 = 4 KH.' },
        { p: 'AaBb \\times Aabb', kg: 6, kh: 4, tip: 'Aa×Aa (3 KG, 2 KH) × Bb×bb (2 KG, 2 KH) → 6 KG, 4 KH.' },
        { p: 'AaBbDd \\times AaBbDd', kg: 27, kh: 8, tip: '3 cặp dị hợp tự thụ: 3³ = 27 kiểu gen, 2³ = 8 kiểu hình.' },
        { p: 'AaBbDd \\times aabbdd', kg: 8, kh: 8, tip: 'Lai phân tích 3 cặp dị hợp: 2³ = 8 kiểu gen, 8 kiểu hình.' },
      ]
      const c = genCases[i % genCases.length]
      const askKg = i % 4 === 1
      out.push({
        id: `l${grade}-sinh-${pad3(i + 1)}`,
        code: `L${grade}-SH-${pad3(i + 1)}`,
        grade,
        subject: 'sinh_hoc',
        topicId: `ms-l${grade}-sinh`,
        topicTitle: `Sinh học ${grade} · Quy luật Di truyền Mendel`,
        difficulty: diffForIndex(i, 100),
        format: 'SHORT_ANSWER',
        sourceTag: 'Quy luật phân li độc lập Mendel',
        title: askKg ? `Đếm số loại kiểu gen đời con F1 #${i + 1}` : `Đếm số loại kiểu hình đời con F1 #${i + 1}`,
        prompt: `Cho phép lai các gen phân li độc lập, trội hoàn toàn: $P: ${c.p}$. Hỏi đời con $F_1$ có tối đa bao nhiêu loại ${askKg ? '**kiểu gen**' : '**kiểu hình**'}?`,
        answer: String(askKg ? c.kg : c.kh),
        hint: c.tip,
        solutionSteps: [`Tách từng cặp gen rồi nhân xác suất/số loại: ${c.tip}`, `Kết quả: **${askKg ? c.kg : c.kh}**.`],
        quickTrick: 'Tách từng cặp gen riêng biệt rồi NHÂN lại — giải mọi bài Mendel trong 5 giây!',
      })
    }
  }

  return out
}

const CACHE: Partial<Record<MasterGrade, MasterProblem[]>> = {}

export function getMultiSubjectBank(grade: MasterGrade): MasterProblem[] {
  if (CACHE[grade]) return CACHE[grade]!
  let res: MasterProblem[]
  if (grade <= 5) res = buildPrimaryMultiSubject(grade as 1 | 2 | 3 | 4 | 5)
  else if (grade <= 9) res = buildThcsMultiSubject(grade as 6 | 7 | 8 | 9)
  else res = buildThptMultiSubject(grade as 10 | 11 | 12)
  CACHE[grade] = res
  return res
}
