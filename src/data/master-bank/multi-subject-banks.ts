import type {
  MasterDifficulty,
  MasterGrade,
  MasterOption,
  MasterProblem,
  MasterSubject,
  MasterTopicMeta,
} from '@/types/master-bank'

function makeOptions(
  correct: string,
  wrongs: [string, string, string],
  seed: number,
): {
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
  if (ratio < 0.25) return 'NHAN_BIET'
  if (ratio < 0.6) return 'THONG_HIEU'
  if (ratio < 0.88) return 'VAN_DUNG'
  return 'VAN_DUNG_CAO'
}

function pad3(n: number): string {
  return String(n).padStart(3, '0')
}

export const MULTI_SUBJECT_COUNTS: Record<MasterGrade, Partial<Record<MasterSubject, number>>> = {
  1: { tieng_viet: 150, tieng_anh: 150 },
  2: { tieng_viet: 150, tieng_anh: 150 },
  3: { tieng_viet: 150, tieng_anh: 150 },
  4: { tieng_viet: 150, tieng_anh: 150 },
  5: { tieng_viet: 150, tieng_anh: 150 },
  6: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  7: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  8: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  9: { ngu_van: 500, tieng_anh: 500, khtn: 500 },
  10: { ngu_van: 800, tieng_anh: 800, vat_li: 800, hoa_hoc: 800, sinh_hoc: 800 },
  11: { ngu_van: 800, tieng_anh: 800, vat_li: 800, hoa_hoc: 800, sinh_hoc: 800 },
  12: { ngu_van: 800, tieng_anh: 800, vat_li: 800, hoa_hoc: 800, sinh_hoc: 800 },
}

export function getMultiSubjectTopics(grade: MasterGrade): MasterTopicMeta[] {
  if (grade <= 5) {
    return [
      {
        id: `ms-l${grade}-tv`,
        grade,
        subject: 'tieng_viet',
        title: `Tiếng Việt Lớp ${grade} · Chính tả, Từ loại & Đọc hiểu`,
        shortLabel: 'Tiếng Việt',
        badge: '150 bài',
        description: 'Chính tả, từ đồng nghĩa – trái nghĩa, cấu tạo câu, biện pháp tu từ & đọc hiểu chuẩn SGK KNTT/CTST.',
      },
      {
        id: `ms-l${grade}-en`,
        grade,
        subject: 'tieng_anh',
        title: `Tiếng Anh Lớp ${grade} · Phonics, Từ vựng & Ngữ pháp`,
        shortLabel: 'Tiếng Anh',
        badge: '150 bài',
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
        shortLabel: 'Ngữ văn',
        badge: '500 bài',
        description:
          grade === 9
            ? 'Bám sát cấu trúc Tuyển sinh 10 TP.HCM 2027 (ngữ liệu ngoài SGK, tu từ, Tiếng Việt, NLXH P-A-S-R).'
            : 'Đọc hiểu văn bản văn học, nghị luận, biện pháp tu từ & kiến thức Tiếng Việt chuẩn CV 7991.',
      },
      {
        id: `ms-l${grade}-en`,
        grade,
        subject: 'tieng_anh',
        title:
          grade === 9
            ? 'Tiếng Anh 9 · Chuẩn CV 14084 Tuyển sinh 10 TP.HCM'
            : `Tiếng Anh Lớp ${grade} · Ngữ âm, Ngữ pháp & Word Form`,
        shortLabel: 'Tiếng Anh',
        badge: '500 bài',
        description: 'Phát âm -s/-ed, trọng âm, chia thì, Word Form, câu bị động, tường thuật, điều kiện & viết lại câu.',
      },
      {
        id: `ms-l${grade}-khtn-ly`,
        grade,
        subject: 'khtn',
        title: `KHTN ${grade} · Phân môn Vật lí (Điện – Cơ – Quang)`,
        shortLabel: 'KHTN · Vật lí',
        badge: '170 bài',
        description: 'Định luật Ohm, công suất điện, nhiệt lượng, khối lượng riêng, áp suất, tốc độ và thấu kính.',
      },
      {
        id: `ms-l${grade}-khtn-hoa`,
        grade,
        subject: 'khtn',
        title: `KHTN ${grade} · Phân môn Hóa học (Mol – Nồng độ – Hữu cơ)`,
        shortLabel: 'KHTN · Hóa học',
        badge: '170 bài',
        description: 'Số mol, nồng độ mol, nồng độ phần trăm, bảo toàn khối lượng, đốt cháy hydrocarbon và ester.',
      },
      {
        id: `ms-l${grade}-khtn-sinh`,
        grade,
        subject: 'khtn',
        title: `KHTN ${grade} · Phân môn Sinh học (ADN – Mendel – Tế bào)`,
        shortLabel: 'KHTN · Sinh học',
        badge: '160 bài',
        description: 'Cấu trúc ADN, liên kết hydrogen, chiều dài gen, quy luật Mendel và nguyên phân – giảm phân.',
      },
    ]
  }

  return [
    {
      id: `ms-l${grade}-ly-1`,
      grade,
      subject: 'vat_li',
      title: `Vật lí ${grade} · Cơ học, Nhiệt học & Khí lí tưởng`,
      shortLabel: 'Lý · Cơ – Nhiệt – Khí',
      badge: '400 bài',
      description: 'Động lực học, công – cơ năng, nhiệt lượng Q = mcΔt, nóng chảy, định luật Boyle – Charles.',
    },
    {
      id: `ms-l${grade}-ly-2`,
      grade,
      subject: 'vat_li',
      title: `Vật lí ${grade} · Dao động, Sóng, Điện từ & Hạt nhân`,
      shortLabel: 'Lý · Sóng – Từ – Hạt nhân',
      badge: '400 bài',
      description: 'Dao động điều hòa, giao thoa Young, lực từ, cảm ứng điện từ, máy biến áp và phóng xạ hạt nhân.',
    },
    {
      id: `ms-l${grade}-hoa-1`,
      grade,
      subject: 'hoa_hoc',
      title: `Hóa học ${grade} · Đại cương, Mol, pH & Điện hóa`,
      shortLabel: 'Hóa · Mol – pH – Điện hóa',
      badge: '400 bài',
      description: 'Tính mol, pH acid/base, cân bằng Kc, pin Galvani E°pin, điện phân Faraday và chuẩn độ.',
    },
    {
      id: `ms-l${grade}-hoa-2`,
      grade,
      subject: 'hoa_hoc',
      title: `Hóa học ${grade} · Hữu cơ (Ester – Carb – Amine – Peptide)`,
      shortLabel: 'Hóa · Hữu cơ & IUPAC',
      badge: '400 bài',
      description: 'Xà phòng hóa ester, tráng gương glucose, lên men rượu, thủy phân peptide và phổ IR/IUPAC.',
    },
    {
      id: `ms-l${grade}-sinh-1`,
      grade,
      subject: 'sinh_hoc',
      title: `Sinh học ${grade} · Di truyền Phân tử & Tế bào`,
      shortLabel: 'Sinh · ADN – Dịch mã – Phân bào',
      badge: '400 bài',
      description: 'Nhân đôi ADN, chiều dài gen, số liên kết H, dịch mã axit amin, nguyên phân và giảm phân.',
    },
    {
      id: `ms-l${grade}-sinh-2`,
      grade,
      subject: 'sinh_hoc',
      title: `Sinh học ${grade} · Mendel, Hoán vị, Phả hệ & Quần thể`,
      shortLabel: 'Sinh · Mendel – Phả hệ – Sinh thái',
      badge: '400 bài',
      description: 'Quy luật Mendel, hoán vị gen f/2, phả hệ người, Hardy–Weinberg và hiệu suất sinh thái.',
    },
    {
      id: `ms-l${grade}-van`,
      grade,
      subject: 'ngu_van',
      title: `Ngữ văn Lớp ${grade} · Đọc hiểu, Tu từ & Kỹ thuật Nghị luận`,
      shortLabel: 'Ngữ văn',
      badge: '800 bài',
      description: 'Thể thơ, biện pháp tu từ, thao tác lập luận, phong cách ngôn ngữ & khung P-A-S-R chuẩn TN THPT.',
    },
    {
      id: `ms-l${grade}-en`,
      grade,
      subject: 'tieng_anh',
      title: `Tiếng Anh Lớp ${grade} · Chuẩn Form TN THPT 2025–2027`,
      shortLabel: 'Tiếng Anh',
      badge: '800 bài',
      description: 'Ngữ âm, trọng âm, chia thì, Word Form, đảo ngữ, collocation, Leaflet Cloze & sắp xếp câu.',
    },
  ]
}

// =====================================================================
// EXPANDED CURATED SEED POOLS (ZERO RAW HTML TAGS)
// =====================================================================

const PRIMARY_VIET_SEEDS = [
  { q: 'Từ nào sau đây là **danh từ** chỉ sự vật?', ok: 'quyển sách', bad: ['chạy nhảy', 'xinh đẹp', 'rất nhanh'], tip: 'Danh từ chỉ người, vật, hiện tượng, khái niệm (thử ghép "những / các" vào trước).' },
  { q: 'Từ nào sau đây là **động từ** chỉ hoạt động?', ok: 'đọc sách', bad: ['bàn học', 'màu xanh', 'dịu dàng'], tip: 'Động từ chỉ hoạt động hoặc trạng thái (thử ghép "đang / hãy" vào trước).' },
  { q: 'Từ nào sau đây là **tính từ** chỉ đặc điểm?', ok: 'chăm chỉ', bad: ['cô giáo', 'viết bài', 'trường học'], tip: 'Tính từ miêu tả tính chất, màu sắc, phẩm chất (thử ghép "rất / quá" vào trước).' },
  { q: 'Cặp từ nào sau đây là **từ trái nghĩa**?', ok: 'siêng năng – lười biếng', bad: ['siêng năng – chăm chỉ', 'xinh đẹp – tươi đẹp', 'nhanh nhẹn – hoạt bát'], tip: 'Từ trái nghĩa có nghĩa đối lập hoàn toàn nhau.' },
  { q: 'Cặp từ nào sau đây là **từ đồng nghĩa**?', ok: 'dũng cảm – gan dạ', bad: ['dũng cảm – nhút nhát', 'cao lớn – nhỏ bé', 'sáng sủa – tối tăm'], tip: 'Từ đồng nghĩa có nghĩa giống nhau hoặc gần giống nhau.' },
  { q: 'Câu “Mặt trời thức dậy mỉm cười với đàn chim.” sử dụng biện pháp nghệ thuật gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Điệp ngữ', 'Liệt kê'], tip: 'Dùng từ chỉ hành động của người (“thức dậy”, “mỉm cười”) cho “mặt trời”.' },
  { q: 'Câu “Trăng tròn như chiếc đĩa bạc giữa bầu trời đêm.” dùng biện pháp nào?', ok: 'So sánh', bad: ['Nhân hóa', 'Hoán dụ', 'Nói quá'], tip: 'Có từ so sánh “như” nối hai sự vật có nét giống nhau.' },
  { q: 'Dòng nào viết **đúng chính tả** hoàn toàn?', ok: 'chia sẻ, sáng suốt, dòng sông', bad: ['chia xẻ, sáng xuốt, dòng xông', 'chia sẻ, sáng xuốt, giòng sông', 'chia xẻ, xáng suốt, dòng sông'], tip: 'Ghi nhớ: “chia sẻ” (s), “sáng suốt” (s), “dòng sông” (d–s).' },
  { q: 'Trong câu “Em đang ôn bài ở nhà.”, bộ phận **chủ ngữ** là gì?', ok: 'Em', bad: ['đang ôn bài', 'ở nhà', 'ôn bài ở nhà'], tip: 'Chủ ngữ trả lời cho câu hỏi Ai / Cái gì / Con gì.' },
  { q: 'Câu nào sau đây thuộc kiểu câu **Ai làm gì?**', ok: 'Các bạn học sinh đang tưới cây.', bad: ['Bông hoa cúc rất vàng tươi.', 'Bác An là kỹ sư cầu đường.', 'Bầu trời hôm nay thật trong xanh.'], tip: 'Câu “Ai làm gì?” có vị ngữ bắt đầu bằng động từ chỉ hoạt động.' },
  { q: 'Trong câu “Mùa xuân, trăm hoa đua nở.”, cụm từ **Mùa xuân** là thành phần nào?', ok: 'Trạng ngữ chỉ thời gian', bad: ['Chủ ngữ', 'Vị ngữ', 'Đại từ'], tip: 'Trạng ngữ đứng đầu câu, ngăn cách bởi dấu phẩy, trả lời cho câu hỏi “Khi nào?”.' },
  { q: 'Cặp kết từ nào phù hợp điền vào chỗ trống: “___ trời mưa to ___ các bạn vẫn đi học đúng giờ.”?', ok: 'Tuy ... nhưng ...', bad: ['Vì ... nên ...', 'Nếu ... thì ...', 'Không những ... mà còn ...'], tip: 'Hai vế câu có nghĩa tương phản → dùng cặp kết từ Tuy ... nhưng ...' },
  { q: 'Trong hai cụm từ “chân bàn” và “chân núi”, từ **chân** được dùng theo nghĩa nào?', ok: 'Nghĩa chuyển (từ đa nghĩa)', bad: ['Nghĩa gốc', 'Từ đồng âm', 'Từ trái nghĩa'], tip: 'Nghĩa gốc là chân người/vật; chân bàn, chân núi chỉ bộ phận dưới cùng nâng đỡ → nghĩa chuyển.' },
  { q: 'Từ **hòn đá** và **đá bóng** có quan hệ gì với nhau?', ok: 'Từ đồng âm', bad: ['Từ đồng nghĩa', 'Từ trái nghĩa', 'Từ đa nghĩa'], tip: 'Đọc giống nhau nhưng nghĩa hoàn toàn không liên quan → Từ đồng âm.' },
  { q: 'Câu tục ngữ nào khuyên con người kiên trì rèn luyện ắt sẽ thành công?', ok: 'Có công mài sắt, có ngày nên kim.', bad: ['Uống nước nhớ nguồn.', 'Lá lành đùm lá rách.', 'Một cây làm chẳng nên non.'], tip: '“Có công mài sắt, có ngày nên kim” đề cao lòng kiên trì bền bỉ.' },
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
  { q: '___ do you go swimming? — Twice a week.', ok: 'How often', bad: ['How many', 'How far', 'How much'], tip: 'Trả lời tần suất (“Twice a week”) → hỏi bằng How often.' },
  { q: 'Vietnamese Teachers’ Day is ___ November 20th.', ok: 'on', bad: ['in', 'at', 'for'], tip: 'Trước ngày cụ thể (November 20th) luôn dùng giới từ “on”.' },
  { q: 'Nam has a terrible ___. He should go to the dentist.', ok: 'toothache', bad: ['headache', 'earache', 'fever'], tip: 'Đi nha sĩ (dentist) → bị đau răng (toothache).' },
  { q: 'I think it ___ sunny tomorrow.', ok: 'will be', bad: ['was', 'is being', 'were'], tip: '“I think ... tomorrow” → thì tương lai đơn: will + V nguyên mẫu.' },
  { q: 'My cousins love ___ comic books after homework.', ok: 'reading', bad: ['read', 'reads', 'to reading'], tip: 'Cấu trúc love / like / enjoy + V-ing → reading.' },
]

const VAN_SEEDS = [
  { q: 'Biện pháp tu từ trong câu “Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay” là gì?', ok: 'Hoán dụ (áo chàm chỉ người dân Việt Bắc)', bad: ['Ẩn dụ chuyển đổi cảm giác', 'So sánh ngang bằng', 'Nói quá'], tip: 'Lấy dấu hiệu/trang phục đặc trưng (“áo chàm”) để gọi người mang nó → Hoán dụ.' },
  { q: 'Phương thức biểu đạt chính của văn bản bàn luận về giải pháp bảo vệ môi trường đô thị là:', ok: 'Nghị luận', bad: ['Tự sự', 'Miêu tả', 'Biểu cảm'], tip: 'Trình bày quan điểm, lí lẽ, dẫn chứng và giải pháp → Nghị luận.' },
  { q: 'Trong cấu trúc viết bài văn NLXH 600 chữ chuẩn Sở GD-ĐT TP.HCM (P-A-S-R), phần chiếm trọng số điểm cao nhất là:', ok: 'Đề xuất giải pháp khả thi, phân tầng (Cá nhân – Gia đình – Xã hội)', bad: ['Chép lại đề bài thật dài', 'Chỉ kể một câu chuyện cá nhân', 'Liệt kê khẩu hiệu chung chung'], tip: 'Đề TP.HCM yêu cầu giải quyết vấn đề thực tiễn bằng hệ thống giải pháp cụ thể.' },
  { q: 'Từ láy nào sau đây là **từ láy tượng thanh**?', ok: 'rì rào', bad: ['long lanh', 'chênh vênh', 'nhấp nhô'], tip: '“rì rào” mô phỏng âm thanh tiếng gió/sóng; long lanh, chênh vênh là tượng hình.' },
  { q: 'Phép liên kết câu bằng cách dùng các từ “Vì vậy, Tuy nhiên, Hơn nữa” ở đầu câu sau gọi là:', ok: 'Phép nối', bad: ['Phép lặp', 'Phép thế', 'Phép liên tưởng'], tip: 'Dùng quan hệ từ / từ nối giữa các câu là phép nối.' },
  { q: 'Câu thơ “Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ” sử dụng biện pháp nổi bật nào ở “mặt trời trong lăng”?', ok: 'Ẩn dụ (chỉ Bác Hồ)', bad: ['Hoán dụ', 'Nói giảm nói tránh', 'Chơi chữ'], tip: 'Ví Bác Hồ như mặt trời soi sáng dân tộc dựa trên nét tương đồng → Ẩn dụ.' },
  { q: 'Thể thơ nào có quy luật luân phiên câu 6 chữ và câu 8 chữ (vần lưng ở chữ thứ 6 câu 8)?', ok: 'Thơ lục bát', bad: ['Thơ thất ngôn bát cú', 'Thơ song thất lục bát', 'Thơ tự do'], tip: 'Lục = 6, Bát = 8; chữ cuối câu 6 vần với chữ thứ 6 câu 8.' },
  { q: 'Thành phần biệt lập nào bộc lộ thái độ, đánh giá độ tin cậy của người nói (VD: *chắc chắn, có lẽ, dường như*)?', ok: 'Thành phần tình thái', bad: ['Thành phần cảm thán', 'Thành phần gọi – đáp', 'Thành phần phụ chú'], tip: 'Tình thái thể hiện mức độ chắc chắn/phỏng đoán của người nói đối với sự việc.' },
  { q: 'Thao tác lập luận nào chia nhỏ đối tượng để chỉ ra nguyên nhân và bản chất vấn đề?', ok: 'Phân tích', bad: ['Bác bỏ', 'So sánh', 'Chứng minh'], tip: 'Phân tích = chia nhỏ các mặt, chỉ rõ nguyên nhân và bản chất vấn đề.' },
  { q: 'Xác định **khởi ngữ** trong câu: “Còn mắt tôi thì các anh lái xe bảo: Cô có cái nhìn sao mà xa xăm!”', ok: 'mắt tôi', bad: ['các anh lái xe', 'cái nhìn', 'xa xăm'], tip: 'Khởi ngữ đứng trước chủ ngữ, nêu đề tài được nói đến (thường đi với “còn… thì…”).' },
  { q: 'Câu thơ “Lom khom dưới núi tiều vài chú” (Bà Huyện Thanh Quan) sử dụng biện pháp tu từ nào nổi bật?', ok: 'Đảo ngữ (đưa từ láy “Lom khom” lên đầu câu)', bad: ['Nói giảm nói tránh', 'Chơi chữ', 'Hoán dụ'], tip: 'Đảo vị ngữ lên đầu câu nhằm nhấn mạnh dáng vẻ nhỏ bé, vất vả của con người.' },
  { q: 'Thao tác lập luận nào dùng lí lẽ và dẫn chứng để phủ nhận một quan điểm sai lầm?', ok: 'Bác bỏ', bad: ['Giải thích', 'Chứng minh', 'Phân tích'], tip: 'Bác bỏ = chỉ ra chỗ sai lệch, phiến diện của một ý kiến và đưa ra quan điểm đúng.' },
  { q: 'Trong bài thơ thất ngôn bát cú Đường luật, bố cục 4 phần theo đúng thứ tự là:', ok: 'Đề (1–2) – Thực (3–4) – Luận (5–6) – Kết (7–8)', bad: ['Mở – Thân – Luận – Kết', 'Khai – Thừa – Chuyển – Hợp', 'Đề – Luận – Thực – Kết'], tip: 'Thất ngôn bát cú (8 câu × 7 chữ): Đề – Thực – Luận – Kết (cặp 3–4 và 5–6 đối nhau).' },
  { q: 'Câu nói “Bác đã đi rồi sao, Bác ơi!” (Tố Hữu) sử dụng biện pháp tu từ nào để giảm nhẹ nỗi đau mất mát?', ok: 'Nói giảm nói tránh (“đi” thay cho “mất/qua đời”)', bad: ['Nói quá', 'Điệp vòng', 'Liệt kê'], tip: 'Dùng cách diễn đạt tế nhị, nhẹ nhàng tránh gây đau buồn nặng nề → Nói giảm nói tránh.' },
  { q: 'Dấu gạch ngang trong câu: “Sài Gòn – đầu tàu kinh tế phía Nam – đang chuyển mình mạnh mẽ.” có tác dụng gì?', ok: 'Đánh dấu thành phần phụ chú (giải thích thêm)', bad: ['Đánh dấu lời nói trực tiếp', 'Đánh dấu các ý liệt kê', 'Nối các số trong dãy'], tip: 'Cặp dấu gạch ngang tách thành phần phụ chú giải thích cho danh từ đứng trước.' },
  { q: 'Hai câu: “Con mèo nhà em rất ngoan. Nó thường nằm sưởi nắng ngoài hiên.” liên kết với nhau bằng phép nào?', ok: 'Phép thế (đại từ “Nó” thay cho “Con mèo nhà em”)', bad: ['Phép lặp từ ngữ', 'Phép nối', 'Phép trái nghĩa'], tip: 'Dùng đại từ hoặc từ đồng nghĩa thay cho từ đã xuất hiện ở câu trước → Phép thế.' },
  { q: 'Phương thức biểu đạt chính của một bài báo cung cấp số liệu khách quan về tuyến Metro số 1 TP.HCM là:', ok: 'Thuyết minh', bad: ['Biểu cảm', 'Tự sự', 'Miêu tả'], tip: 'Cung cấp tri thức, số liệu khách quan, chính xác về sự vật/hiện tượng → Thuyết minh.' },
  { q: 'Trong câu “Chỉ có tình yêu thương mới chữa lành mọi vết thương.”, từ **Chỉ** thuộc từ loại nào?', ok: 'Trợ từ', bad: ['Thán từ', 'Quan hệ từ', 'Tính từ'], tip: '“Chỉ, chính, đích, ngay” đi kèm để nhấn mạnh đối tượng → Trợ từ.' },
  { q: 'Ba ý bắt buộc phải có để đạt trọn điểm câu phân tích biện pháp tu từ theo barem TP.HCM là:', ok: 'Gọi tên + trích dẫn → Tác dụng nghệ thuật → Tác dụng nội dung/tình cảm', bad: ['Chỉ gọi đúng tên biện pháp', 'Chỉ chép lại câu thơ', 'Chỉ nêu cảm xúc cá nhân'], tip: 'Thiếu 1 trong 3 gạch đầu dòng là bị trừ ngay 0,25–0,5 điểm!' },
  { q: 'Câu thơ “Đầu tường lửa lựu lập lòe đơm bông” (Nguyễn Du) dùng biện pháp ẩn dụ ở từ nào?', ok: '“lửa lựu” (chỉ sắc đỏ rực của hoa lựu)', bad: ['“đầu tường”', '“đơm bông”', '“lập lòe”'], tip: 'Lấy màu đỏ rực của lửa gọi tên hoa lựu đỏ → Ẩn dụ hình thức/màu sắc.' },
  { q: 'Khi viết đoạn văn NLVH 200 chữ, lỗi hình thức nào khiến bài bị trừ điểm ngay lập tức?', ok: 'Xuống dòng tách thành nhiều đoạn văn nhỏ', bad: ['Trích dẫn ngắn 1–2 cụm từ trong ngữ liệu', 'Có câu mở đoạn và câu kết đoạn', 'Phân tích cả nghệ thuật lẫn nội dung'], tip: 'Đoạn văn 200 chữ BẮT BUỘC viết liền 1 đoạn duy nhất (chỉ lùi đầu dòng 1 lần duy nhất).' },
  { q: 'Trong câu “Trời ơi, sao hôm nay nắng gay gắt thế!”, cụm **Trời ơi** là thành phần biệt lập nào?', ok: 'Thành phần cảm thán', bad: ['Thành phần tình thái', 'Thành phần gọi – đáp', 'Thành phần phụ chú'], tip: 'Bộc lộ trực tiếp cảm xúc vui, buồn, ngạc nhiên, than thở → Thành phần cảm thán.' },
  { q: 'Điệp ngữ vòng tròn (điệp ngữ chuyển tiếp) có đặc điểm nhận diện nào?', ok: 'Từ ngữ cuối câu trước lặp lại ngay ở đầu câu sau', bad: ['Từ ngữ lặp lại cách quãng giữa các khổ thơ', 'Chỉ lặp lại duy nhất 1 dấu câu', 'Đảo ngược chủ ngữ và vị ngữ'], tip: 'VD: “Cùng trông lại mà cùng chẳng thấy / Thấy xanh xanh những mấy ngàn dâu”.' },
  { q: 'Nghĩa hàm ý trong giao tiếp là gì?', ok: 'Phần thông tin không nói trực tiếp nhưng người nghe suy ra từ ngữ cảnh', bad: ['Phần nghĩa hiện rõ ngay trên từng từ ngữ', 'Lỗi dùng sai từ Hán Việt', 'Cách viết tắt trong văn bản'], tip: 'Tường minh = nói thẳng; Hàm ý = ý ngầm hiểu đằng sau câu nói.' },
  { q: 'Biện pháp nào xếp đặt liên tiếp các từ cùng loại (VD: “tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín”)?', ok: 'Liệt kê kết hợp Điệp ngữ (“giữ”)', bad: ['Nói giảm nói tránh', 'Chơi chữ', 'Ẩn dụ chuyển đổi cảm giác'], tip: 'Vừa lặp từ “giữ” tạo nhịp điệu mạnh mẽ vừa liệt kê các giá trị thiêng liêng.' },
]

const ENG_MID_HIGH_SEEDS = [
  { q: 'Choose the word whose **-ed** ending is pronounced differently: **wash**ed · **watch**ed · **stopp**ed · **play**ed', ok: 'played (/d/)', bad: ['washed (/t/)', 'watched (/t/)', 'stopped (/t/)'], tip: 'Quy tắc -ed: /ɪd/ sau t, d; /t/ sau s, x, sh, ch, k, f, p; còn lại /d/.' },
  { q: 'Choose the word whose **-ed** ending is pronounced `/ɪd/`:', ok: 'decided', bad: ['worked', 'liked', 'lived'], tip: 'Động từ tận cùng bằng âm /t/ hoặc /d/ (decide, want, need) thêm -ed đọc /ɪd/.' },
  { q: 'Choose the word whose **-s/-es** ending is pronounced `/ɪz/`:', ok: 'watches', bad: ['books', 'pens', 'stops'], tip: 'Âm gió tận cùng -s, -x, -z, -ch, -sh, -ge thêm -es đọc /ɪz/.' },
  { q: 'Choose the word with a different primary **stress**:', ok: 'hospital (âm 1)', bad: ['computer (âm 2)', 'tomorrow (âm 2)', 'important (âm 2)'], tip: 'Danh từ 3 âm tiết thường nhấn âm 1: HOS-pi-tal.' },
  { q: 'Choose the word with a different primary **stress** (2 syllables):', ok: 'prepare (âm 2)', bad: ['student (âm 1)', 'teacher (âm 1)', 'village (âm 1)'], tip: 'Động từ 2 âm tiết thường nhấn âm 2 (prePARE), danh từ 2 âm tiết nhấn âm 1.' },
  { q: 'Word Form (CV 14084): **We need to find an ___ solution to reduce traffic jams.** (EFFECT)', ok: 'effective', bad: ['effect', 'effectively', 'effectiveness'], tip: 'Khung `an + [Adj] + N (solution)` → cần tính từ `effective`.' },
  { q: 'Word Form (TS10 HCM): **Careful ___ is essential for success in the entrance exam.** (PREPARE)', ok: 'preparation', bad: ['prepare', 'prepared', 'preparatory'], tip: 'Sau tính từ `Careful` làm chủ ngữ → cần danh từ `preparation`.' },
  { q: 'Word Form: **The team ___ launched their solar boat on the first try.** (SUCCESS)', ok: 'successfully', bad: ['success', 'successful', 'succeed'], tip: 'Bổ nghĩa cho động từ thường `launched` → cần trạng từ `successfully`.' },
  { q: 'Word Form: **Local residents planted flowers to ___ the neighborhood.** (BEAUTY)', ok: 'beautify', bad: ['beautiful', 'beauty', 'beautifully'], tip: 'Sau `to` chỉ mục đích → cần động từ nguyên mẫu `beautify` (làm đẹp).' },
  { q: 'Word Form: **Thank you very much for your kind ___ during our project.** (ASSIST)', ok: 'assistance', bad: ['assist', 'assistant', 'assisted'], tip: 'Sau `your + Adj (kind)` → cần danh từ `assistance` (sự hỗ trợ).' },
  { q: 'If I ___ you, I would start revising early for the HCMC entrance exam.', ok: 'were', bad: ['am', 'was', 'will be'], tip: 'Điều kiện loại 2 (giả định trái hiện tại): If I were you, S + would + V.' },
  { q: 'Had he checked the domain condition carefully, he ___ 0.5 points.', ok: 'wouldn’t have lost', bad: ['won’t lose', 'wouldn’t lose', 'didn’t lose'], tip: 'Đảo ngữ Điều kiện loại 3: `Had + S + V3, S + would(n’t) have + V3`.' },
  { q: 'The new Metro Line 1 ___ by thousands of passengers every day.', ok: 'is used', bad: ['uses', 'used', 'is using'], tip: 'Chủ ngữ vật (“Metro Line 1”) + “by…” → Bị động Hiện tại đơn: `is/are + V3`.' },
  { q: 'She asked me where I ___ from.', ok: 'came', bad: ['come', 'am coming', 'will come'], tip: 'Câu hỏi tường thuật Wh-: giữ trật tự khẳng định S + V và lùi 1 thì (`come → came`).' },
  { q: '___ the heavy rain, all students arrived at the exam room on time.', ok: 'Despite', bad: ['Although', 'Because', 'Even though'], tip: '`the heavy rain` là cụm danh từ → dùng `Despite / In spite of` (không dùng `Although`).' },
  { q: '___ it rained heavily yesterday, the outdoor concert went ahead.', ok: 'Although', bad: ['Despite', 'Because of', 'In spite of'], tip: 'Phía sau là mệnh đề đầy đủ `it rained heavily` (S + V) → dùng `Although`.' },
  { q: 'The student ___ won the first prize in Physics is my cousin.', ok: 'who', bad: ['which', 'whom', 'whose'], tip: 'Thay thế cho danh từ chỉ người làm chủ ngữ cho động từ `won` → dùng `who`.' },
  { q: 'I wish I ___ speak English as fluently as a native speaker.', ok: 'could', bad: ['can', 'will', 'may'], tip: 'Câu ước ở hiện tại (`Wish`): luôn lùi 1 thì (`can → could`).' },
  { q: 'Not only ___ hard, but he also helps his classmates with Math.', ok: 'does he study', bad: ['he studies', 'he does study', 'studies he'], tip: 'Đảo ngữ với `Not only` đầu câu: `Not only + trợ động từ + S + V`.' },
  { q: 'Not until the exam ended ___ how easy the last question was.', ok: 'did he realize', bad: ['he realized', 'he did realize', 'realized he'], tip: 'Đảo ngữ `Not until + S1 + V1 + did + S2 + V nguyên mẫu`.' },
  { q: 'By the time we got to the station, the train ___ already ___.', ok: 'had / left', bad: ['has / left', 'was / leaving', 'did / leave'], tip: 'Hành động xảy ra TRƯỚC một mốc quá khứ (`got`) → Quá khứ hoàn thành (`had + V3`).' },
  { q: 'We should ___ plastic waste to protect Ho Chi Minh City canals.', ok: 'cut down on', bad: ['look forward to', 'put up with', 'run out of'], tip: 'Phrasal verb hay thi: `cut down on` = cắt giảm.' },
  { q: 'Your sister has never visited Nha Trang before, ___?', ok: 'has she', bad: ['hasn’t she', 'doesn’t she', 'did she'], tip: '`never` mang nghĩa phủ định → câu hỏi đuôi ở dạng khẳng định `has she`.' },
  { q: 'Students in Ho Chi Minh City are very excited ___ Metro Line 1.', ok: 'about', bad: ['in', 'of', 'on'], tip: 'Cụm tính từ cố định: `be excited about + N/V-ing`.' },
  { q: 'The seminar ___ by HCMUT next week will introduce careers in AI.', ok: 'hosted', bad: ['hosting', 'which hosted', 'was hosted'], tip: 'Rút gọn mệnh đề quan hệ bị động (`which is hosted`) → dùng V3 `hosted`.' },
  { q: 'Students ___ to attend the science fair must register before Friday.', ok: 'wishing', bad: ['wished', 'wish', 'are wishing'], tip: 'Rút gọn mệnh đề quan hệ chủ động (`who wish to attend`) → dùng V-ing `wishing`.' },
  { q: 'Students need to ___ a balance between study and rest.', ok: 'strike', bad: ['do', 'say', 'take'], tip: 'Collocation chuẩn B2–C1: `strike a balance` (giữ sự cân bằng).' },
  { q: 'The principal recommended that every candidate ___ 30 minutes early.', ok: 'arrive', bad: ['arrives', 'arrived', 'arriving'], tip: 'Thức giả định: `recommend that + S + (should) + V nguyên mẫu` → `arrive`.' },
  { q: 'Rewrite: “She last visited Da Lat two years ago.” → Equivalent:', ok: 'It has been two years since she last visited Da Lat.', bad: ['It was two years since she visited Da Lat.', 'She hasn’t visited Da Lat since two years.', 'She visited Da Lat for two years.'], tip: '`S + last + V2 + time + ago` ⇔ `It has been + time + since + S + (last) + V2`.' },
  { q: 'Rewrite: “The children enjoy making paper models.” → Equivalent using **keen**:', ok: 'The children are keen on making paper models.', bad: ['The children are keen to making paper models.', 'The children keen on making paper models.', 'The children are keen in make paper models.'], tip: 'Cấu trúc cố định: `enjoy + V-ing` ⇔ `be keen on + V-ing`.' },
]

// =====================================================================
// 1. PRIMARY MULTI-SUBJECT (150 TIẾNG VIỆT + 150 TIẾNG ANH / GRADE)
// =====================================================================
function buildPrimaryMultiSubject(grade: 1 | 2 | 3 | 4 | 5): MasterProblem[] {
  const out: MasterProblem[] = []

  for (let i = 0; i < 150; i++) {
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
      difficulty: diffForIndex(i, 150),
      format: 'MCQ',
      sourceTag: `SGK Tiếng Việt ${grade} (KNTT/CTST) · Bộ ${variant}`,
      title: `Tiếng Việt ${grade} · Câu ${i + 1}`,
      prompt: variant === 1 ? seed.q : `[Bộ luyện tập #${variant}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [
        `**Bước 1 (Quy tắc gốc Tiếng Việt ${grade}):** ${seed.tip}`,
        `**Bước 2 (Chốt đáp án):** Đối chiếu 4 lựa chọn, đáp án chính xác là **${seed.ok}**.`,
      ],
      quickTrick: seed.tip,
    })
  }

  for (let i = 0; i < 150; i++) {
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
      difficulty: diffForIndex(i, 150),
      format: 'MCQ',
      sourceTag: `Tiếng Anh ${grade} Global Success / Family & Friends`,
      title: `Tiếng Anh ${grade} · Question ${i + 1}`,
      prompt: variant === 1 ? seed.q : `[Practice Set #${variant}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [
        `**Bước 1 (Soi dấu hiệu ngữ pháp):** ${seed.tip}`,
        `**Bước 2 (Chọn đáp án đúng):** **${seed.ok}**.`,
      ],
      quickTrick: seed.tip,
    })
  }

  return out
}

// =====================================================================
// 2. THCS MULTI-SUBJECT (500 NGỮ VĂN + 500 TIẾNG ANH + 500 KHTN / GRADE)
// =====================================================================
function buildThcsMultiSubject(grade: 6 | 7 | 8 | 9): MasterProblem[] {
  const out: MasterProblem[] = []

  // 500 Ngữ văn
  for (let i = 0; i < 500; i++) {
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
      difficulty: diffForIndex(i, 500),
      format: 'MCQ',
      isRealExam: grade === 9 && i < 40,
      sourceTag: grade === 9 ? 'Ôn thi Ngữ văn TS10 TP.HCM 2027' : `Ngữ văn ${grade} chuẩn CV 7991`,
      title: `Ngữ văn ${grade} · Đọc hiểu & Tiếng Việt #${i + 1}`,
      prompt: v === 1 ? seed.q : `[Bộ đề thực chiến #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [
        `**Bước 1 (Nhận diện kiến thức gốc):** ${seed.tip}`,
        `**Bước 2 (Chốt đáp án):** Đáp án đúng là **${seed.ok}**.`,
      ],
      quickTrick: seed.tip,
    })
  }

  // 500 Tiếng Anh
  for (let i = 0; i < 500; i++) {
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
      difficulty: diffForIndex(i, 500),
      format: 'MCQ',
      isRealExam: grade === 9 && i < 50,
      sourceTag: grade === 9 ? 'Chuẩn CV 14084 · Tuyển sinh 10 TP.HCM' : `Tiếng Anh ${grade} chuẩn CV 7991`,
      title: `Tiếng Anh ${grade} · Practice #${i + 1}`,
      prompt: v === 1 ? seed.q : `[Exam Drill #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [
        `**Bước 1 (Công thức ngữ pháp):** ${seed.tip}`,
        `**Bước 2 (Chọn đáp án chuẩn):** **${seed.ok}**.`,
      ],
      quickTrick: seed.tip,
    })
  }

  // 170 KHTN · Vật lí (5 diverse calculation templates!)
  for (let i = 0; i < 170; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5)
    const id = `l${grade}-khtn-ly-${pad3(i + 1)}`
    const code = `L${grade}-KL-${pad3(i + 1)}`
    if (mode === 0) {
      const u = 6 + (t % 12) * 3
      const r = 2 + (t % 8) * 2
      const amp = +(u / r).toFixed(2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-ly`, topicTitle: `KHTN ${grade} · Vật lí`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Định luật Ohm`,
        title: `Tính cường độ dòng điện I (U = ${u}V, R = ${r}Ω)`,
        prompt: `Đặt hiệu điện thế $U = ${u}\\text{ V}$ vào hai đầu điện trở $R = ${r}\\,\\Omega$. Tính cường độ dòng điện $I$ chạy qua điện trở (đơn vị: $\\text{A}$, làm tròn 2 chữ số thập phân).`,
        answer: String(amp), acceptedAnswers: [String(amp).replace('.', ',')], unit: 'A',
        hint: 'Định luật Ohm: $I = \\dfrac{U}{R}$.',
        solutionSteps: [
          `**Bước 1 (Công thức gốc):** Định luật Ohm $I = \\dfrac{U}{R}$.`,
          `**Bước 2 (Thay số):** $I = \\dfrac{${u}}{${r}} = \\mathbf{${amp}\\text{ A}}$.`,
        ],
        quickTrick: 'Tam giác Ohm: $U = I\\cdot R \\implies I = U/R$.',
      })
    } else if (mode === 1) {
      const u = 12 + (t % 10) * 6
      const r = 4 + (t % 6) * 2
      const pow = +((u * u) / r).toFixed(1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-ly`, topicTitle: `KHTN ${grade} · Vật lí`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Công suất điện`,
        title: `Tính công suất điện tiêu thụ (U = ${u}V, R = ${r}Ω)`,
        prompt: `Một điện trở $R = ${r}\\,\\Omega$ được mắc vào hiệu điện thế $U = ${u}\\text{ V}$. Tính công suất điện tiêu thụ $P$ (đơn vị: $\\text{W}$, làm tròn 1 chữ số thập phân).`,
        answer: String(pow), acceptedAnswers: [String(pow).replace('.', ',')], unit: 'W',
        hint: 'Thế $I = U/R$ vào $P = U\\cdot I$ ta được $P = \\dfrac{U^2}{R}$.',
        solutionSteps: [
          `**Bước 1 (Thiết lập công thức):** Từ $P = U\\cdot I$ và $I = \\dfrac{U}{R}$, thế vào được $P = \\dfrac{U^2}{R}$.`,
          `**Bước 2 (Thay số):** $P = \\dfrac{${u}^2}{${r}} = \\mathbf{${pow}\\text{ W}}$.`,
        ],
        quickTrick: 'Biết $U, R$ dùng thẳng $P = U^2/R$!',
      })
    } else if (mode === 2) {
      const f = 300 + (t % 15) * 40 // N
      const s = [0.02, 0.025, 0.04, 0.05][t % 4] // m^2
      const pKpa = +(f / s / 1000).toFixed(1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-ly`, topicTitle: `KHTN ${grade} · Vật lí`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Áp suất chất rắn`,
        title: `Tính áp suất tác dụng lên sàn (F = ${f}N, S = ${s}m²)`,
        prompt: `Một vật có trọng lượng $F = ${f}\\text{ N}$ đứng trên mặt sàn với diện tích tiếp xúc $S = ${s}\\text{ m}^2$. Tính áp suất tác dụng lên sàn theo đơn vị **kPa** (làm tròn 1 chữ số).`,
        answer: String(pKpa), acceptedAnswers: [String(pKpa).replace('.', ',')], unit: 'kPa',
        hint: '$p = \\dfrac{F}{S}$ (Pa), rồi chia $1000$ đổi sang kPa.',
        solutionSteps: [
          `**Bước 1 (Công thức áp suất):** $p = \\dfrac{F}{S}$.`,
          `**Bước 2 (Thay số & đổi sang kPa):** $p = \\dfrac{${f}}{${s}} = ${(f / s).toFixed(0)}\\text{ Pa} = \\mathbf{${pKpa}\\text{ kPa}}$.`,
        ],
        quickTrick: 'Nhớ $1\\text{ kPa} = 1000\\text{ Pa}$.',
      })
    } else if (mode === 3) {
      const d = 18 + (t % 12) * 9 // km
      const timeMin = 30 + (t % 4) * 15 // 30, 45, 60, 75 min
      const vKmh = +(d / (timeMin / 60)).toFixed(1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-ly`, topicTitle: `KHTN ${grade} · Vật lí`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Tốc độ chuyển động`,
        title: `Tính tốc độ trung bình (${d} km trong ${timeMin} phút)`,
        prompt: `Một xe đạp điện đi quãng đường $s = ${d}\\text{ km}$ hết thời gian $${timeMin}$ phút. Tính tốc độ trung bình của xe theo đơn vị **km/h** (làm tròn 1 chữ số).`,
        answer: String(vKmh), acceptedAnswers: [String(vKmh).replace('.', ',')], unit: 'km/h',
        hint: `Đổi ${timeMin} phút sang giờ bằng cách chia 60, rồi dùng $v = s / t$.`,
        solutionSteps: [
          `**Bước 1 (Đổi đơn vị thời gian sang giờ):** $t = \\dfrac{${timeMin}}{60} = ${+(timeMin / 60).toFixed(2)}\\text{ giờ}$.`,
          `**Bước 2 (Tính tốc độ trung bình):** $v = \\dfrac{s}{t} = \\dfrac{${d}}{${+(timeMin / 60).toFixed(2)}} = \\mathbf{${vKmh}\\text{ km/h}}$.`,
        ],
        quickTrick: 'Phải đổi phút → giờ (chia 60) trước khi tính km/h!',
      })
    } else {
      const r = 20 + (t % 10) * 5
      const amp = 1 + (t % 4) * 0.5
      const min = 5 + (t % 6) * 5
      const qKj = +((amp * amp * r * min * 60) / 1000).toFixed(1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-ly`, topicTitle: `KHTN ${grade} · Vật lí`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Định luật Joule–Lenz`,
        title: `Tính nhiệt lượng tỏa ra trên bếp điện (${min} phút)`,
        prompt: `Một dây điện trở $R = ${r}\\,\\Omega$ có dòng điện $I = ${amp}\\text{ A}$ chạy qua trong $${min}$ phút. Tính nhiệt lượng tỏa ra theo đơn vị **kJ** (làm tròn 1 chữ số).`,
        answer: String(qKj), acceptedAnswers: [String(qKj).replace('.', ',')], unit: 'kJ',
        hint: 'Đổi phút sang giây ($t = \\text{phút}\\times 60$), tính $Q = I^2 R t$ rồi chia 1000 ra kJ.',
        solutionSteps: [
          `**Bước 1 (Đổi thời gian sang giây):** $t = ${min} \\times 60 = ${min * 60}\\text{ s}$.`,
          `**Bước 2 (Áp dụng định luật Joule–Lenz):** $Q = I^2 R t = (${amp})^2 \\cdot ${r} \\cdot ${min * 60} = ${(qKj * 1000).toFixed(0)}\\text{ J} = \\mathbf{${qKj}\\text{ kJ}}$.`,
        ],
        quickTrick: 'Đừng quên bình phương $I^2$ và đổi phút → giây!',
      })
    }
  }

  // 170 KHTN · Hóa học (4 calculation templates!)
  for (let i = 0; i < 170; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const id = `l${grade}-khtn-hoa-${pad3(i + 1)}`
    const code = `L${grade}-KH-${pad3(i + 1)}`
    if (mode === 0) {
      const substances = [
        { f: '\\text{NaOH}', M: 40, name: 'Sodium hydroxide' },
        { f: '\\text{CaCO}_3', M: 100, name: 'Calcium carbonate' },
        { f: '\\text{H}_2\\text{SO}_4', M: 98, name: 'Sulfuric acid' },
        { f: '\\text{CuSO}_4', M: 160, name: 'Copper(II) sulfate' },
        { f: '\\text{Fe}_2\\text{O}_3', M: 160, name: 'Iron(III) oxide' },
      ]
      const sub = substances[t % substances.length]
      const m = 4 + (t % 15) * 4
      const mol = +(m / sub.M).toFixed(3)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-hoa`, topicTitle: `KHTN ${grade} · Hóa học`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Tính số mol`,
        title: `Tính số mol của ${m}g ${sub.name}`,
        prompt: `Tính số mol $n$ của $${m}\\text{ g}$ ${sub.name} ($${sub.f}$, biết $M = ${sub.M}\\text{ g/mol}$). Làm tròn đến 3 chữ số thập phân.`,
        answer: String(mol), acceptedAnswers: [String(mol).replace('.', ',')], unit: 'mol',
        hint: 'Công thức gốc $n = \\dfrac{m}{M}$.',
        solutionSteps: [
          `**Bước 1 (Công thức tính số mol từ khối lượng):** $n = \\dfrac{m}{M}$.`,
          `**Bước 2 (Thay số):** $n = \\dfrac{${m}}{${sub.M}} = \\mathbf{${mol}\\text{ mol}}$.`,
        ],
        quickTrick: 'Luôn nhớ $n = m/M$ (g chia g/mol ra mol).',
      })
    } else if (mode === 1) {
      const n = +(0.1 * (2 + (t % 12))).toFixed(1)
      const vMl = [200, 250, 400, 500][t % 4]
      const cm = +(n / (vMl / 1000)).toFixed(2)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-hoa`, topicTitle: `KHTN ${grade} · Hóa học`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Nồng độ mol C_M`,
        title: `Tính nồng độ mol dung dịch (${n} mol trong ${vMl} mL)`,
        prompt: `Hòa tan $${n}\\text{ mol}$ $\\text{NaOH}$ vào nước thu được $${vMl}\\text{ mL}$ dung dịch. Tính nồng độ mol $C_M$ của dung dịch (đơn vị: $\\text{M}$, làm tròn 2 chữ số).`,
        answer: String(cm), acceptedAnswers: [String(cm).replace('.', ',')], unit: 'M',
        hint: `Đổi ${vMl} mL sang Lít (chia 1000), rồi tính $C_M = n / V$.`,
        solutionSteps: [
          `**Bước 1 (Đổi thể tích sang Lít):** $V = \\dfrac{${vMl}}{1000} = ${vMl / 1000}\\text{ L}$.`,
          `**Bước 2 (Tính nồng độ mol):** $C_M = \\dfrac{n}{V} = \\dfrac{${n}}{${vMl / 1000}} = \\mathbf{${cm}\\text{ M}}$.`,
        ],
        quickTrick: 'Bẫy phổ biến: Quên chia 1000 đổi mL sang Lít!',
      })
    } else if (mode === 2) {
      const mCt = 10 + (t % 10) * 5
      const mH2o = 90 + (t % 8) * 15
      const mDd = mCt + mH2o
      const cPct = +((mCt / mDd) * 100).toFixed(1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-hoa`, topicTitle: `KHTN ${grade} · Hóa học`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Nồng độ phần trăm C%`,
        title: `Tính nồng độ C% dung dịch muối (${mCt}g muối + ${mH2o}g nước)`,
        prompt: `Hòa tan hoàn toàn $${mCt}\\text{ g}$ muối ăn $\\text{NaCl}$ vào $${mH2o}\\text{ g}$ nước. Tính nồng độ phần trăm $C\\%$ của dung dịch thu được (làm tròn 1 chữ số thập phân).`,
        answer: String(cPct), acceptedAnswers: [String(cPct).replace('.', ',')], unit: '%',
        hint: 'Tính $m_{\\text{dd}} = m_{\\text{ct}} + m_{\\text{nước}}$ trước, rồi $C\\% = \\dfrac{m_{\\text{ct}}}{m_{\\text{dd}}}\\cdot 100\\%$.',
        solutionSteps: [
          `**Bước 1 (Tính khối lượng dung dịch):** $m_{\\text{dd}} = ${mCt} + ${mH2o} = ${mDd}\\text{ g}$.`,
          `**Bước 2 (Tính $C\\%$):** $C\\% = \\dfrac{${mCt}}{${mDd}} \\times 100\\% \\approx \\mathbf{${cPct}\\%}$.`,
        ],
        quickTrick: 'Đừng bao giờ lấy $m_{\\text{ct}}$ chia cho $m_{\\text{nước}}$ — phải chia cho TỔNG $m_{\\text{dd}}$!',
      })
    } else {
      const nCh4 = +(0.1 * (1 + (t % 15))).toFixed(1)
      const mCo2 = +(nCh4 * 44).toFixed(1)
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-hoa`, topicTitle: `KHTN ${grade} · Hóa học`,
        difficulty: diffForIndex(i, 170), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Đốt cháy Methane`,
        title: `Đốt cháy ${nCh4} mol Methane tính khối lượng CO₂`,
        prompt: `Đốt cháy hoàn toàn $${nCh4}\\text{ mol}$ khí methane ($\\text{CH}_4$) trong khí oxygen dư. Tính khối lượng khí $\\text{CO}_2$ ($M = 44$) thu được (đơn vị: $\\text{g}$).`,
        answer: String(mCo2), acceptedAnswers: [String(mCo2).replace('.', ',')], unit: 'g',
        hint: 'Phương trình $\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$ (tỉ lệ mol 1 : 1).',
        solutionSteps: [
          `**Bước 1 (Lập phương trình & tỉ lệ mol):** $\\text{CH}_4 + 2\\text{O}_2 \\xrightarrow{t^\\circ} \\text{CO}_2 + 2\\text{H}_2\\text{O} \\implies n_{\\text{CO}_2} = n_{\\text{CH}_4} = ${nCh4}\\text{ mol}$.`,
          `**Bước 2 (Tính khối lượng $\\text{CO}_2$):** $m_{\\text{CO}_2} = ${nCh4} \\times 44 = \\mathbf{${mCo2}\\text{ g}}$.`,
        ],
        quickTrick: 'Bảo toàn Carbon: 1 C trong $\\text{CH}_4$ tạo đúng 1 $\\text{CO}_2$!',
      })
    }
  }

  // 160 KHTN · Sinh học (3 templates: DNA H, DNA Length, Mitosis!)
  for (let i = 0; i < 160; i++) {
    const mode = i % 3
    const t = Math.floor(i / 3)
    const id = `l${grade}-khtn-sinh-${pad3(i + 1)}`
    const code = `L${grade}-KS-${pad3(i + 1)}`
    if (mode === 0) {
      const N = 1200 + (t % 18) * 200
      const A = Math.round(N * (0.2 + (t % 3) * 0.05))
      const G = N / 2 - A
      const H = 2 * A + 3 * G
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-sinh`, topicTitle: `KHTN ${grade} · Sinh học`,
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Cấu trúc ADN`,
        title: `Tính số liên kết Hydrogen của gen (N = ${N}, A = ${A})`,
        prompt: `Một gen có tổng $N = ${N}$ nucleotide, trong đó $A = ${A}$. Tính tổng số liên kết hydrogen $H$ của gen đó.`,
        answer: String(H),
        hint: 'Tìm $G = N/2 - A$, sau đó tính $H = 2A + 3G$ (hoặc $H = N + G$).',
        solutionSteps: [
          `**Bước 1 (Tìm số Nu loại $G$):** Theo nguyên tắc bổ sung $A + G = \\dfrac{N}{2} = ${N / 2} \\implies G = ${N / 2} - ${A} = ${G}$.`,
          `**Bước 2 (Tính số liên kết Hydrogen):** $H = 2A + 3G = 2(${A}) + 3(${G}) = \\mathbf{${H}}$.`,
        ],
        quickTrick: `Mẹo nhanh: $H = N + G = ${N} + ${G} = ${H}$!`,
      })
    } else if (mode === 1) {
      const N = 1200 + (t % 20) * 150
      const L = (N / 2) * 3.4
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-sinh`, topicTitle: `KHTN ${grade} · Sinh học`,
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Chiều dài gen`,
        title: `Tính chiều dài gen theo Angstrom (N = ${N} Nu)`,
        prompt: `Một đoạn phân tử ADN mạch kép có tổng $N = ${N}$ nucleotide. Tính chiều dài $L$ của đoạn ADN đó theo đơn vị $\\text{\\AA}$ (Angstrom).`,
        answer: String(L), unit: 'Å',
        hint: 'Mỗi cặp Nu dài $3{,}4\\,\\text{\\AA}$ nên $L = \\dfrac{N}{2}\\cdot 3{,}4$.',
        solutionSteps: [
          `**Bước 1 (Tính số cặp nucleotide trên 1 mạch):** $\\dfrac{N}{2} = \\dfrac{${N}}{2} = ${N / 2}$ cặp Nu.`,
          `**Bước 2 (Tính chiều dài gen):** $L = ${N / 2} \\times 3{,}4 = \\mathbf{${L}\\text{ \\AA}}$.`,
        ],
        quickTrick: 'Nhớ chia đôi $N$ trước khi nhân $3{,}4$ vì ADN có 2 mạch song song!',
      })
    } else {
      const cells = 1 + (t % 5)
      const k = 2 + (t % 5) // 2..6
      const totalCells = cells * 2 ** k
      out.push({
        id, code, grade, subject: 'khtn', topicId: `ms-l${grade}-khtn-sinh`, topicTitle: `KHTN ${grade} · Sinh học`,
        difficulty: diffForIndex(i, 160), format: 'SHORT_ANSWER', sourceTag: `KHTN ${grade} · Nguyên phân`,
        title: `Tính số tế bào con sau ${k} lần nguyên phân (${cells} TB gốc)`,
        prompt: `Có $${cells}$ tế bào sinh dưỡng tiến hành nguyên phân liên tiếp $${k}$ lần bằng nhau. Hỏi tạo ra tổng cộng bao nhiêu tế bào con?`,
        answer: String(totalCells), unit: 'tế bào',
        hint: 'Công thức tổng số tế bào con $= a \\cdot 2^k$.',
        solutionSteps: [
          `**Bước 1 (Công thức nguyên phân):** Qua $k$ lần nguyên phân, $a$ tế bào ban đầu tạo thành $a\\cdot 2^k$ tế bào con.`,
          `**Bước 2 (Thay số):** $${cells} \\times 2^{${k}} = ${cells} \\times ${2 ** k} = \\mathbf{${totalCells}}$ tế bào con.`,
        ],
        quickTrick: 'Mỗi lần nguyên phân số tế bào nhân đôi ($\\times 2$).',
      })
    }
  }

  return out
}

function vKpaFix(n: number): number {
  return Number(n.toFixed(1))
}

// =====================================================================
// 3. THPT MULTI-SUBJECT (800/MÔN × 5 MÔN = 4,000 BÀI / GRADE 10, 11, 12)
// =====================================================================
function buildThptMultiSubject(grade: 10 | 11 | 12): MasterProblem[] {
  const out: MasterProblem[] = []

  // 800 Ngữ văn
  for (let i = 0; i < 800; i++) {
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
      difficulty: diffForIndex(i, 800),
      format: 'MCQ',
      isRealExam: grade === 12 && i < 60,
      sourceTag: grade === 12 ? 'Chuẩn Ngữ văn TN THPT 2026–2027' : `Ngữ văn ${grade} KNTT/CTST`,
      title: `Ngữ văn ${grade} · Đọc hiểu & Nghị luận #${i + 1}`,
      prompt: v === 1 ? seed.q : `[Bộ luyện đề #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [
        `**Bước 1 (Kiến thức chuẩn THPT):** ${seed.tip}`,
        `**Bước 2 (Chốt đáp án):** **${seed.ok}**.`,
      ],
      quickTrick: seed.tip,
    })
  }

  // 800 Tiếng Anh
  for (let i = 0; i < 800; i++) {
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
      difficulty: diffForIndex(i, 800),
      format: 'MCQ',
      isRealExam: grade === 12 && i < 80,
      sourceTag: grade === 12 ? 'Chuẩn Tiếng Anh TN THPT 2025–2027' : `Tiếng Anh ${grade} Global Success`,
      title: `Tiếng Anh ${grade} · Practice #${i + 1}`,
      prompt: v === 1 ? seed.q : `[THPT Drill #${v}] ${seed.q}`,
      options,
      answer,
      hint: seed.tip,
      solutionSteps: [
        `**Bước 1 (Nhận diện cấu trúc):** ${seed.tip}`,
        `**Bước 2 (Chọn đáp án):** **${seed.ok}**.`,
      ],
      quickTrick: seed.tip,
    })
  }

  // 800 Vật lí (400 Cơ-Nhiệt-Khí + 400 Sóng-Điện từ-Hạt nhân, 8 diverse calculation templates!)
  for (let i = 0; i < 400; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const id = `l${grade}-ly1-${pad3(i + 1)}`
    const code = `L${grade}-LY-${pad3(i + 1)}`
    if (mode === 0) {
      const m = +(0.5 + (t % 10) * 0.5).toFixed(1)
      const dt = 15 + (t % 12) * 5
      const qKj = +((m * 4200 * dt) / 1000).toFixed(1)
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-1`, topicTitle: `Vật lí ${grade} · Nhiệt học`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Vật lí ${grade} · Nhiệt lượng Q = mcΔt`,
        title: `Tính nhiệt lượng đun ${m} kg nước tăng ${dt}°C`,
        prompt: `Đun nóng $${m}\\text{ kg}$ nước (nhiệt dung riêng $c = 4200\\text{ J/(kg}\\cdot\\text{K)}$) tăng thêm $\\Delta t = ${dt}^\\circ\\text{C}$. Tính nhiệt lượng nước thu vào theo **kJ** (làm tròn 1 chữ số).`,
        answer: String(qKj), acceptedAnswers: [String(qKj).replace('.', ',')], unit: 'kJ',
        hint: '$Q = m\\cdot c\\cdot\\Delta t$ (J), chia 1000 ra kJ.',
        solutionSteps: [
          `**Bước 1 (Công thức tính nhiệt lượng):** $Q = m\\cdot c\\cdot \\Delta t$.`,
          `**Bước 2 (Thay số & đổi ra kJ):** $Q = ${m}\\cdot 4200\\cdot ${dt} = ${(qKj * 1000).toFixed(0)}\\text{ J} = \\mathbf{${qKj}\\text{ kJ}}$.`,
        ],
        quickTrick: 'Kiểm tra kỹ đơn vị đề hỏi là J hay kJ (chia 1000)!',
      })
    } else if (mode === 1) {
      const p1 = 1 + (t % 5)
      const v1 = 4 + (t % 10) * 2
      const ratio = 2 + (t % 3) // 2, 3, 4
      const v2 = +(v1 / ratio).toFixed(2)
      const p2 = +(p1 * ratio).toFixed(1)
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-1`, topicTitle: `Vật lí ${grade} · Khí lí tưởng`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Vật lí ${grade} · Định luật Boyle`,
        title: `Nén đẳng nhiệt khối khí từ ${v1} lít xuống ${v2} lít`,
        prompt: `Một khối khí lí tưởng có áp suất $p_1 = ${p1}\\text{ atm}$, thể tích $V_1 = ${v1}\\text{ lít}$ được nén đẳng nhiệt xuống còn $V_2 = ${v2}\\text{ lít}$. Tính áp suất $p_2$ sau khi nén (đơn vị: $\\text{atm}$).`,
        answer: String(p2), acceptedAnswers: [String(p2).replace('.', ',')], unit: 'atm',
        hint: 'Đẳng nhiệt ($T = \\text{const}$): $p_1 V_1 = p_2 V_2 \\implies p_2 = \\dfrac{p_1 V_1}{V_2}$.',
        solutionSteps: [
          `**Bước 1 (Áp dụng định luật Boyle — đẳng nhiệt):** $p_1 V_1 = p_2 V_2$.`,
          `**Bước 2 (Nhân chéo rút $p_2$):** $p_2 = \\dfrac{${p1} \\cdot ${v1}}{${v2}} = \\mathbf{${p2}\\text{ atm}}$.`,
        ],
        quickTrick: 'Thể tích giảm bao nhiêu lần thì áp suất tăng đúng bấy nhiêu lần!',
      })
    } else if (mode === 2) {
      const t1C = 27
      const t2C = 127 + (t % 6) * 50 // 127, 177, 227, 277, 327, 377 -> T2 = 400..650 K
      const v1 = 3 + (t % 8) * 3 // 3..24 L
      const v2 = +((v1 * (t2C + 273)) / (t1C + 273)).toFixed(2)
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-1`, topicTitle: `Vật lí ${grade} · Khí lí tưởng`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Vật lí ${grade} · Định luật Charles (Đẳng áp)`,
        title: `Giãn nở đẳng áp từ 27°C lên ${t2C}°C (V₁ = ${v1} lít)`,
        prompt: `Khối khí lí tưởng ở $t_1 = 27^\\circ\\text{C}$, thể tích $V_1 = ${v1}\\text{ lít}$ được nung nóng đẳng áp lên $t_2 = ${t2C}^\\circ\\text{C}$. Tính thể tích $V_2$ lúc sau (đơn vị: lít, làm tròn 2 chữ số).`,
        answer: String(v2), acceptedAnswers: [String(v2).replace('.', ',')], unit: 'lít',
        hint: 'BẮT BUỘC đổi sang Kelvin: $T = t + 273$, rồi dùng $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$.',
        solutionSteps: [
          `**Bước 1 (Đổi nhiệt độ sang Kelvin):** $T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = ${t2C} + 273 = ${t2C + 273}\\text{ K}$.`,
          `**Bước 2 (Áp dụng định luật Charles):** $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2} \\implies V_2 = ${v1}\\cdot \\dfrac{${t2C + 273}}{300} = \\mathbf{${v2}\\text{ lít}}$.`,
        ],
        quickTrick: 'Không bao giờ dùng độ C thẳng trong công thức khí lí tưởng — luôn cộng 273!',
      })
    } else {
      const m = 1 + (t % 10)
      const v = 2 + (t % 12) * 2
      const ke = +(0.5 * m * v * v).toFixed(1)
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-1`, topicTitle: `Vật lí ${grade} · Cơ học & Năng lượng`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Vật lí ${grade} · Động năng`,
        title: `Tính động năng vật m = ${m} kg chuyển động với v = ${v} m/s`,
        prompt: `Một vật khối lượng $m = ${m}\\text{ kg}$ chuyển động với tốc độ $v = ${v}\\text{ m/s}$. Tính động năng $W_đ$ của vật (đơn vị: $\\text{J}$).`,
        answer: String(ke), acceptedAnswers: [String(ke).replace('.', ',')], unit: 'J',
        hint: '$W_đ = \\dfrac{1}{2} m v^2$.',
        solutionSteps: [
          `**Bước 1 (Công thức động năng):** $W_đ = \\dfrac{1}{2} m v^2$.`,
          `**Bước 2 (Thay số):** $W_đ = \\dfrac{1}{2}\\cdot ${m}\\cdot ${v}^2 = \\mathbf{${ke}\\text{ J}}$.`,
        ],
        quickTrick: 'Tốc độ tăng gấp đôi thì động năng tăng gấp 4 lần!',
      })
    }
  }

  for (let i = 0; i < 400; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const id = `l${grade}-ly2-${pad3(i + 1)}`
    const code = `L${grade}-LY-${pad3(401 + i)}`
    if (mode === 0) {
      const A = 3 + (t % 10)
      const w = 4 + (t % 10) * 2
      const vmax = A * w
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-2`, topicTitle: `Vật lí ${grade} · Dao động điều hòa`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Vật lí ${grade} · Dao động điều hòa`,
        title: `Tìm tốc độ cực đại dao động điều hòa (A = ${A}cm, ω = ${w})`,
        prompt: `Vật dao động điều hòa theo phương trình $x = ${A}\\cos(${w}t + \\dfrac{\\pi}{4})\\text{ (cm)}$. Tính tốc độ cực đại $v_{\\max}$ (đơn vị: $\\text{cm/s}$).`,
        answer: String(vmax), unit: 'cm/s',
        hint: 'Đọc $A = ' + A + ',\\; \\omega = ' + w + '$ rồi tính $v_{\\max} = \\omega A$.',
        solutionSteps: [
          `**Bước 1 (Đọc thông số từ phương trình):** Biên độ $A = ${A}\\text{ cm}$, tần số góc $\\omega = ${w}\\text{ rad/s}$.`,
          `**Bước 2 (Tính tốc độ cực đại tại VTCB):** $v_{\\max} = \\omega A = ${w}\\cdot ${A} = \\mathbf{${vmax}\\text{ cm/s}}$.`,
        ],
        quickTrick: 'Qua VTCB: $v_{\\max} = \\omega A$; ở 2 biên: $a_{\\max} = \\omega^2 A$.',
      })
    } else if (mode === 1) {
      const lam = +(0.4 + (t % 5) * 0.1).toFixed(1) // um
      const D = 1 + (t % 4) * 0.5 // m
      const a = 0.5 + (t % 4) * 0.5 // mm
      const iMm = +((lam * D) / a).toFixed(2)
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-2`, topicTitle: `Vật lí ${grade} · Giao thoa ánh sáng`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Vật lí ${grade} · Thí nghiệm Young`,
        title: `Tính khoảng vân giao thoa Young (λ = ${lam} μm)`,
        prompt: `Trong thí nghiệm Young có khoảng cách hai khe $a = ${a}\\text{ mm}$, khoảng cách màn $D = ${D}\\text{ m}$ và bước sóng $\\lambda = ${lam}\\,\\mu\\text{m}$. Tính khoảng vân $i$ (đơn vị: $\\text{mm}$, làm tròn 2 chữ số).`,
        answer: String(iMm), acceptedAnswers: [String(iMm).replace('.', ',')], unit: 'mm',
        hint: 'Dùng chuẩn đơn vị $\\lambda(\\mu\\text{m}), D(\\text{m}), a(\\text{mm}) \\implies i = \\dfrac{\\lambda D}{a}\\text{ (mm)}$.',
        solutionSteps: [
          `**Bước 1 (Công thức khoảng vân Young):** $i = \\dfrac{\\lambda D}{a}$.`,
          `**Bước 2 (Thay số chuẩn đơn vị):** $i = \\dfrac{${lam}\\cdot ${D}}{${a}} = \\mathbf{${iMm}\\text{ mm}}$.`,
        ],
        quickTrick: 'Giữ nguyên bộ đơn vị $(\\mu\\text{m}, \\text{m}, \\text{mm})$ ra thẳng $i$ theo $\\text{mm}$ không cần đổi $10^{-6}$!',
      })
    } else if (mode === 2) {
      const B = +(0.1 * (2 + (t % 8))).toFixed(1) // T
      const l = +(0.2 * (1 + (t % 5))).toFixed(1) // m
      const v = 5 + (t % 10) * 2 // m/s
      const ec = +(B * l * v).toFixed(2)
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-2`, topicTitle: `Vật lí ${grade} · Cảm ứng điện từ`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Vật lí ${grade} · Từ trường & Cảm ứng điện từ`,
        title: `Tính suất điện động cảm ứng trên thanh dẫn chuyển động`,
        prompt: `Thanh kim loại dài $l = ${l}\\text{ m}$ chuyển động vuông góc với các đường sức từ trường đều $B = ${B}\\text{ T}$ với tốc độ $v = ${v}\\text{ m/s}$. Tính suất điện động cảm ứng $|e_c|$ (đơn vị: $\\text{V}$, làm tròn 2 chữ số).`,
        answer: String(ec), acceptedAnswers: [String(ec).replace('.', ',')], unit: 'V',
        hint: 'Thanh dẫn chuyển động vuông góc từ trường: $|e_c| = B\\cdot l\\cdot v$.',
        solutionSteps: [
          `**Bước 1 (Công thức suất điện động động điện):** $|e_c| = B l v \\sin 90^\\circ = B l v$.`,
          `**Bước 2 (Thay số):** $|e_c| = ${B}\\cdot ${l}\\cdot ${v} = \\mathbf{${ec}\\text{ V}}$.`,
        ],
        quickTrick: 'Nhớ kiểm tra chiều dài $l$ đã đổi sang mét (m) chưa!',
      })
    } else {
      const m0 = 16 * (1 + (t % 8)) // mg
      const T = 4 + (t % 7) * 2 // ngày
      const k = 2 + (t % 4) // 2, 3, 4, 5 chu kì
      const time = k * T
      const rem = +(m0 / 2 ** k).toFixed(2)
      out.push({
        id, code, grade, subject: 'vat_li', topicId: `ms-l${grade}-ly-2`, topicTitle: `Vật lí ${grade} · Vật lí Hạt nhân`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Vật lí ${grade} · Định luật Phóng xạ`,
        title: `Tính khối lượng chất phóng xạ còn lại sau ${time} ngày`,
        prompt: `Một mẫu chất phóng xạ ban đầu có khối lượng $m_0 = ${m0}\\text{ mg}$, chu kì bán rã $T = ${T}$ ngày. Sau thời gian $t = ${time}$ ngày, khối lượng chất phóng xạ **còn lại** bằng bao nhiêu **mg**?`,
        answer: String(rem), acceptedAnswers: [String(rem).replace('.', ',')], unit: 'mg',
        hint: 'Tính số chu kì $k = t/T$, rồi $m = m_0\\cdot (1/2)^k$.',
        solutionSteps: [
          `**Bước 1 (Tính số chu kì bán rã đã qua):** $k = \\dfrac{t}{T} = \\dfrac{${time}}{${T}} = ${k}$ chu kì.`,
          `**Bước 2 (Tính khối lượng còn lại):** $m = m_0\\cdot \\left(\\dfrac{1}{2}\\right)^k = ${m0}\\cdot \\dfrac{1}{${2 ** k}} = \\mathbf{${rem}\\text{ mg}}$.`,
        ],
        quickTrick: 'Cẩn thận đề hỏi **còn lại** ($m$) hay **đã phân rã** ($m_0 - m$)!',
      })
    }
  }

  // 800 Hóa học (400 Đại cương/Điện hóa + 400 Hữu cơ, 8 diverse templates!)
  for (let i = 0; i < 400; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const id = `l${grade}-hoa1-${pad3(i + 1)}`
    const code = `L${grade}-HO-${pad3(i + 1)}`
    if (mode === 0) {
      const cells = [
        { name: 'Zn – Cu', cat: 'Cu²⁺/Cu (+0,34 V)', an: 'Zn²⁺/Zn (-0,76 V)', emf: '1.1', calc: '0{,}34 - (-0{,}76)' },
        { name: 'Fe – Cu', cat: 'Cu²⁺/Cu (+0,34 V)', an: 'Fe²⁺/Fe (-0,44 V)', emf: '0.78', calc: '0{,}34 - (-0{,}44)' },
        { name: 'Mg – Cu', cat: 'Cu²⁺/Cu (+0,34 V)', an: 'Mg²⁺/Mg (-2,37 V)', emf: '2.71', calc: '0{,}34 - (-2{,}37)' },
        { name: 'Zn – Ag', cat: 'Ag⁺/Ag (+0,80 V)', an: 'Zn²⁺/Zn (-0,76 V)', emf: '1.56', calc: '0{,}80 - (-0{,}76)' },
        { name: 'Cu – Ag', cat: 'Ag⁺/Ag (+0,80 V)', an: 'Cu²⁺/Cu (+0,34 V)', emf: '0.46', calc: '0{,}80 - 0{,}34' },
        { name: 'Fe – Ag', cat: 'Ag⁺/Ag (+0,80 V)', an: 'Fe²⁺/Fe (-0,44 V)', emf: '1.24', calc: '0{,}80 - (-0{,}44)' },
        { name: 'Al – Cu', cat: 'Cu²⁺/Cu (+0,34 V)', an: 'Al³⁺/Al (-1,66 V)', emf: '2', calc: '0{,}34 - (-1{,}66)' },
        { name: 'Ni – Ag', cat: 'Ag⁺/Ag (+0,80 V)', an: 'Ni²⁺/Ni (-0,26 V)', emf: '1.06', calc: '0{,}80 - (-0{,}26)' },
      ]
      const c = cells[t % cells.length]
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-1`, topicTitle: `Hóa học ${grade} · Pin điện hóa`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Hóa học ${grade} · Pin Galvani`,
        title: `Tính sức điện động chuẩn Pin ${c.name} #${i + 1}`,
        prompt: `Tính sức điện động chuẩn $E^\\circ_{\\text{pin}}$ (đơn vị: $\\text{V}$) của pin điện hóa ${c.name}, biết thế điện cực chuẩn ${c.an} và ${c.cat}.`,
        answer: c.emf, acceptedAnswers: [c.emf.replace('.', ',')], unit: 'V',
        hint: '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode (lớn)}} - E^\\circ_{\\text{anode (nhỏ)}}$.',
        solutionSteps: [
          `**Bước 1 (Xác định cực):** Cặp có thế điện cực lớn hơn là Cathode (+), nhỏ hơn là Anode (−).`,
          `**Bước 2 (Tính sức điện động chuẩn):** $E^\\circ_{\\text{pin}} = ${c.calc} = \\mathbf{${c.emf}\\text{ V}}$.`,
        ],
        quickTrick: 'Luôn lấy số thế điện cực LỚN trừ số NHỎ (kết quả luôn dương)!',
      })
    } else if (mode === 1) {
      const amp = 2 + (t % 8) // A
      const k = 1 + (t % 5) // multiples of 965s -> ne = amp * k / 100
      const sec = k * 965
      const ne = (amp * sec) / 96500
      const mCu = +((ne / 2) * 64).toFixed(2)
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-1`, topicTitle: `Hóa học ${grade} · Điện phân Faraday`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Hóa học ${grade} · Định luật Faraday`,
        title: `Điện phân CuSO₄ (I = ${amp}A, t = ${sec}s) tính khối lượng Cu`,
        prompt: `Điện phân dung dịch $\\text{CuSO}_4$ dư bằng điện cực trơ với dòng điện $I = ${amp}\\text{ A}$ trong thời gian $t = ${sec}\\text{ s}$ ($F = 96500$). Tính khối lượng đồng ($\\text{Cu} = 64$) bám ở cathode (đơn vị: $\\text{g}$, làm tròn 2 chữ số).`,
        answer: String(mCu), acceptedAnswers: [String(mCu).replace('.', ',')], unit: 'g',
        hint: 'Tính $n_e = \\dfrac{It}{96500}$, vì $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$ nên $n_{\\text{Cu}} = n_e / 2$.',
        solutionSteps: [
          `**Bước 1 (Tính số mol electron trao đổi):** $n_e = \\dfrac{I\\cdot t}{F} = \\dfrac{${amp}\\cdot ${sec}}{96500} = ${ne.toFixed(3)}\\text{ mol}$.`,
          `**Bước 2 (Tính số mol & khối lượng Cu):** Vì $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$ nên $n_{\\text{Cu}} = \\dfrac{n_e}{2} = ${(ne / 2).toFixed(4)}\\text{ mol} \\implies m_{\\text{Cu}} = ${(ne / 2).toFixed(4)}\\cdot 64 = \\mathbf{${mCu}\\text{ g}}$.`,
        ],
        quickTrick: 'Dùng $n_e = I\\cdot t / 96500$ trước, khỏi nhớ công thức $m = AIt/(nF)$ dễ lộn!',
      })
    } else if (mode === 2) {
      const pVal = 1 + (t % 4) // 1, 2, 3, 4
      const isBase = t % 2 === 1
      const ansPh = isBase ? 14 - pVal : pVal
      const conc = `10^{-${pVal}}`
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-1`, topicTitle: `Hóa học ${grade} · pH & Cân bằng`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Hóa học ${grade} · Tính pH dung dịch`,
        title: `Tính pH dung dịch ${isBase ? 'NaOH' : 'HCl'} nồng độ 10⁻${pVal} M`,
        prompt: `Tính giá trị $\\text{pH}$ của dung dịch ${isBase ? '$\\text{NaOH}$' : '$\\text{HCl}$'} có nồng độ $${conc}\\text{ M}$ ở $25^\\circ\\text{C}$.`,
        answer: String(ansPh),
        hint: isBase ? 'Tính $\\text{pOH} = -\\log[\\text{OH}^-]$, rồi $\\text{pH} = 14 - \\text{pOH}$.' : '$\\text{pH} = -\\log[\\text{H}^+]$.',
        solutionSteps: isBase
          ? [
              `**Bước 1 (Tính $\\text{pOH}$):** Vì $\\text{NaOH}$ là base mạnh phân li hoàn toàn nên $[\\text{OH}^-] = ${conc}\\text{ M} \\implies \\text{pOH} = ${pVal}$.`,
              `**Bước 2 (Tính $\\text{pH}$):** $\\text{pH} = 14 - \\text{pOH} = 14 - ${pVal} = \\mathbf{${ansPh}}$.`,
            ]
          : [
              `**Bước 1 (Xác định $[\\text{H}^+]$):** $\\text{HCl}$ là acid mạnh nên $[\\text{H}^+] = ${conc}\\text{ M}$.`,
              `**Bước 2 (Tính $\\text{pH}$):** $\\text{pH} = -\\log(10^{-${pVal}}) = \\mathbf{${ansPh}}$.`,
            ],
        quickTrick: 'Acid mạnh $\\text{pH} < 7$; Base mạnh nhớ lấy $14 - \\text{pOH}$!',
      })
    } else {
      const vFe = 20 + (t % 5) * 10 // 20..60 mL
      const cKmno4 = [0.02, 0.04, 0.05][t % 3]
      const vKmno4 = 10 + (t % 4) * 5 // 10..25 mL
      const cFe = +((5 * cKmno4 * vKmno4) / vFe).toFixed(3)
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-1`, topicTitle: `Hóa học ${grade} · Chuẩn độ Oxi hóa–Khử`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Hóa học ${grade} · Chuẩn độ FeSO₄ bằng KMnO₄`,
        title: `Chuẩn độ ${vFe} mL FeSO₄ bằng KMnO₄ ${cKmno4} M`,
        prompt: `Chuẩn độ $${vFe}\\text{ mL}$ dung dịch $\\text{FeSO}_4$ trong môi trường $\\text{H}_2\\text{SO}_4$ loãng cần vừa đủ $${vKmno4}\\text{ mL}$ dung dịch $\\text{KMnO}_4\\;${cKmno4}\\text{ M}$. Tính nồng độ mol $C_M$ của $\\text{FeSO}_4$ (làm tròn 3 chữ số).`,
        answer: String(cFe), acceptedAnswers: [String(cFe).replace('.', ',')], unit: 'M',
        hint: 'Bảo toàn e: $n_{\\text{Fe}^{2+}} = 5\\cdot n_{\\text{MnO}_4^-}$ (vì $\\text{Mn}^{+7} + 5e \\to \\text{Mn}^{+2}$).',
        solutionSteps: [
          `**Bước 1 (Áp dụng bảo toàn electron):** $\\text{Fe}^{2+} \\to \\text{Fe}^{3+} + 1e$ và $\\text{Mn}^{+7} + 5e \\to \\text{Mn}^{+2} \\implies n_{\\text{Fe}^{2+}} = 5 n_{\\text{KMnO}_4}$.`,
          `**Bước 2 (Thay $n = C_M\\cdot V$ rút nồng độ):** $C_M\\cdot ${vFe} = 5\\cdot ${cKmno4}\\cdot ${vKmno4} \\implies C_M = \\mathbf{${cFe}\\text{ M}}$.`,
        ],
        quickTrick: 'Tỉ lệ chuẩn độ vàng: $1\\text{ KMnO}_4 \\leftrightarrow 5\\text{ FeSO}_4$!',
      })
    }
  }

  for (let i = 0; i < 400; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const id = `l${grade}-hoa2-${pad3(i + 1)}`
    const code = `L${grade}-HO-${pad3(401 + i)}`
    if (mode === 0) {
      const mol = +(0.05 * (2 + (t % 20))).toFixed(2)
      const mEster = +(mol * 88).toFixed(2)
      const mSalt = +(mol * 82).toFixed(2)
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-2`, topicTitle: `Hóa học ${grade} · Ester – Lipid`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Hóa học ${grade} · Xà phòng hóa Ester`,
        title: `Xà phòng hóa ${mEster} g Ethyl acetate thu muối`,
        prompt: `Đun nóng $${mEster}\\text{ g}$ ethyl acetate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$, $M = 88$) với dung dịch $\\text{NaOH}$ dư đến hoàn toàn. Tính khối lượng muối $\\text{CH}_3\\text{COONa}$ ($M = 82$) thu được (đơn vị: $\\text{g}$).`,
        answer: String(mSalt), acceptedAnswers: [String(mSalt).replace('.', ',')], unit: 'g',
        hint: '$n_{\\text{ester}} = m/88 \\implies n_{\\text{muối}} = n_{\\text{ester}} \\implies m_{\\text{muối}} = n\\cdot 82$.',
        solutionSteps: [
          `**Bước 1 (Tính số mol ester):** $n = \\dfrac{${mEster}}{88} = ${mol}\\text{ mol}$.`,
          `**Bước 2 (Phương trình xà phòng hóa tỉ lệ 1 : 1):** $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\xrightarrow{t^\\circ} \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH} \\implies n_{\\text{muối}} = ${mol}\\text{ mol}$.`,
          `**Bước 3 (Tính khối lượng muối):** $m_{\\text{muối}} = ${mol}\\cdot 82 = \\mathbf{${mSalt}\\text{ g}}$.`,
        ],
        quickTrick: 'Ester đơn chức + $\\text{NaOH}$ luôn theo tỉ lệ 1 : 1!',
      })
    } else if (mode === 1) {
      const mol = +(0.05 * (1 + (t % 18))).toFixed(2)
      const mGlu = +(mol * 180).toFixed(1)
      const mAg = +(mol * 2 * 108).toFixed(1)
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-2`, topicTitle: `Hóa học ${grade} · Carbohydrate`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Hóa học ${grade} · Tráng gương Glucose`,
        title: `Phản ứng tráng gương ${mGlu} g Glucose`,
        prompt: `Cho $${mGlu}\\text{ g}$ glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, $M = 180$) tác dụng hoàn toàn với lượng dư thuốc thử Tollens. Tính khối lượng bạc ($\\text{Ag} = 108$) kết tủa (đơn vị: $\\text{g}$).`,
        answer: String(mAg), acceptedAnswers: [String(mAg).replace('.', ',')], unit: 'g',
        hint: '1 mol Glucose tạo đúng 2 mol Ag.',
        solutionSteps: [
          `**Bước 1 (Tính số mol glucose):** $n_{\\text{glu}} = \\dfrac{${mGlu}}{180} = ${mol}\\text{ mol}$.`,
          `**Bước 2 (Tỉ lệ tráng gương 1 : 2):** $n_{\\text{Ag}} = 2\\cdot ${mol} = ${(mol * 2).toFixed(2)}\\text{ mol} \\implies m_{\\text{Ag}} = ${(mol * 2).toFixed(2)}\\cdot 108 = \\mathbf{${mAg}\\text{ g}}$.`,
        ],
        quickTrick: 'Glucose → 2Ag; Fructose → 2Ag; Saccharose → không tráng bạc trực tiếp!',
      })
    } else if (mode === 2) {
      const mol = +(0.2 * (1 + (t % 10))).toFixed(1)
      const eff = [60, 70, 75, 80, 90][t % 5]
      const mGlu = +(mol * 180).toFixed(1)
      const mEt = +(mol * 2 * 46 * (eff / 100)).toFixed(2)
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-2`, topicTitle: `Hóa học ${grade} · Lên men Ethanol`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Hóa học ${grade} · Lên men rượu có hiệu suất`,
        title: `Lên men ${mGlu} g Glucose (H = ${eff}%) thu Ethanol`,
        prompt: `Lên men $${mGlu}\\text{ g}$ glucose ($M = 180$) với hiệu suất $H = ${eff}\\%$. Tính khối lượng ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$, $M = 46$) thu được (đơn vị: $\\text{g}$, làm tròn 2 chữ số).`,
        answer: String(mEt), acceptedAnswers: [String(mEt).replace('.', ',')], unit: 'g',
        hint: '1 mol Glucose $\\to$ 2 mol Ethanol; tính sản phẩm thì **nhân hiệu suất** $H/100$.',
        solutionSteps: [
          `**Bước 1 (Tính số mol glucose):** $n_{\\text{glu}} = \\dfrac{${mGlu}}{180} = ${mol}\\text{ mol}$.`,
          `**Bước 2 (Tính mol & khối lượng ethanol có hiệu suất):** $n_{\\text{EtOH}} = 2\\cdot ${mol}\\cdot \\dfrac{${eff}}{100} = ${(2 * mol * eff / 100).toFixed(3)}\\text{ mol} \\implies m = \\mathbf{${mEt}\\text{ g}}$.`,
        ],
        quickTrick: 'Quy tắc hiệu suất: Tính xuôi (ra sản phẩm) → NHÂN $H\\%$; tính ngược (ra chất đầu) → CHIA $H\\%$!',
      })
    } else {
      const nPep = +(0.05 * (2 + (t % 16))).toFixed(2)
      const mPep = +(nPep * 146).toFixed(2)
      const nNaoh = +(nPep * 2).toFixed(2)
      out.push({
        id, code, grade, subject: 'hoa_hoc', topicId: `ms-l${grade}-hoa-2`, topicTitle: `Hóa học ${grade} · Amine – Peptide`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Hóa học ${grade} · Thủy phân Peptide`,
        title: `Thủy phân ${mPep} g dipeptide Gly–Ala bằng NaOH`,
        prompt: `Thủy phân hoàn toàn $${mPep}\\text{ g}$ dipeptide Gly–Ala ($M = 146$) bằng dung dịch $\\text{NaOH}$ dư. Tính số mol $\\text{NaOH}$ đã phản ứng (đơn vị: $\\text{mol}$).`,
        answer: String(nNaoh), acceptedAnswers: [String(nNaoh).replace('.', ',')], unit: 'mol',
        hint: 'Dipeptide tạo từ 2 gốc amino acid đơn chức $\\implies$ tác dụng $\\text{NaOH}$ tỉ lệ $1 : 2$.',
        solutionSteps: [
          `**Bước 1 (Tính số mol Gly–Ala):** $n = \\dfrac{${mPep}}{146} = ${nPep}\\text{ mol}$.`,
          `**Bước 2 (Tính số mol NaOH):** Vì Gly–Ala có 2 gốc amino acid (1 nhóm $-\\text{COOH}$) nên $n_{\\text{NaOH}} = 2n = 2\\cdot ${nPep} = \\mathbf{${nNaoh}\\text{ mol}}$.`,
        ],
        quickTrick: 'Peptide mạch hở gồm $k$ gốc Gly/Ala/Val phản ứng với $k\\,\\text{NaOH}$!',
      })
    }
  }

  // 800 Sinh học (400 Phân tử & Phân bào + 400 Mendel, Hoán vị, Hardy-Weinberg, Sinh thái!)
  for (let i = 0; i < 400; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const id = `l${grade}-sinh1-${pad3(i + 1)}`
    const code = `L${grade}-SH-${pad3(i + 1)}`
    if (mode === 0) {
      const codons = 100 + (t % 30) * 15
      const N = codons * 6
      const aa = codons - 2
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-1`, topicTitle: `Sinh học ${grade} · Phiên mã & Dịch mã`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Sinh học ${grade} · Dịch mã Protein`,
        title: `Tính số axit amin chuỗi protein hoàn chỉnh (N = ${N})`,
        prompt: `Một gen có tổng $N = ${N}$ nucleotide tiến hành phiên mã và dịch mã. Tính số axit amin có trong phân tử protein hoàn chỉnh (đã cắt bỏ axit amin mở đầu).`,
        answer: String(aa), unit: 'axit amin',
        hint: 'Số bộ ba trên mARN $= N/6$; bỏ 1 mở đầu và 1 kết thúc $\\implies N/6 - 2$.',
        solutionSteps: [
          `**Bước 1 (Tính tổng số bộ ba trên mARN):** $\\dfrac{N}{6} = \\dfrac{${N}}{6} = ${codons}$ bộ ba.`,
          `**Bước 2 (Tính số axit amin protein hoàn chỉnh):** Trừ 1 mã kết thúc (không mã hóa) và 1 axit amin mở đầu bị cắt bỏ: $${codons} - 2 = \\mathbf{${aa}}$ axit amin.`,
        ],
        quickTrick: 'Môi trường cung cấp $= N/6 - 1$; Protein hoàn chỉnh $= N/6 - 2$!',
      })
    } else if (mode === 1) {
      const N = 1800 + (t % 20) * 150
      const A = Math.round(N * (0.2 + (t % 3) * 0.05))
      const G = N / 2 - A
      const H = 2 * A + 3 * G
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-1`, topicTitle: `Sinh học ${grade} · Cấu trúc ADN`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Sinh học ${grade} · Liên kết Hydrogen ADN`,
        title: `Tính số liên kết Hydrogen của gen (N = ${N}, A = ${A})`,
        prompt: `Một gen có $N = ${N}$ nucleotide và $A = ${A}$. Tính tổng số liên kết hydrogen $H$ của gen.`,
        answer: String(H),
        hint: '$G = N/2 - A$, rồi $H = 2A + 3G$.',
        solutionSteps: [
          `**Bước 1 (Tính số Nu loại $G$):** $G = \\dfrac{N}{2} - A = ${N / 2} - ${A} = ${G}$.`,
          `**Bước 2 (Tính số liên kết Hydrogen):** $H = 2(${A}) + 3(${G}) = \\mathbf{${H}}$.`,
        ],
        quickTrick: 'Mẹo 2 giây: $H = N + G$!',
      })
    } else if (mode === 2) {
      const n2 = [8, 14, 16, 20, 24, 46][t % 6]
      const a = 1 + (t % 4)
      const k = 2 + (t % 4) // 2..5
      const nstCap = a * n2 * (2 ** k - 1)
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-1`, topicTitle: `Sinh học ${grade} · Nguyên phân`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Sinh học ${grade} · NST môi trường cung cấp`,
        title: `Số NST môi trường cung cấp qua ${k} lần nguyên phân (2n = ${n2})`,
        prompt: `Có $${a}$ tế bào sinh dưỡng của loài có bộ NST $2n = ${n2}$ nguyên phân liên tiếp $${k}$ lần. Tính tổng số NST đơn môi trường nội bào cung cấp.`,
        answer: String(nstCap), unit: 'NST',
        hint: 'Công thức: $a\\cdot 2n\\cdot (2^k - 1)$ (trừ tế bào gốc ban đầu!).',
        solutionSteps: [
          `**Bước 1 (Công thức NST môi trường cung cấp):** $\\text{NST}_{\\text{mt}} = a\\cdot 2n\\cdot (2^k - 1)$.`,
          `**Bước 2 (Thay số):** $${a}\\cdot ${n2}\\cdot (2^{${k}} - 1) = ${a * n2}\\cdot ${2 ** k - 1} = \\mathbf{${nstCap}}$ NST.`,
        ],
        quickTrick: 'Tế bào ban đầu đã có sẵn $2n$ NST nên phải trừ $1$: $(2^k - 1)$!',
      })
    } else {
      const k = 2 + (t % 6) // 2..7
      const dnas = 2 ** k
      const newDnas = dnas - 2
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-1`, topicTitle: `Sinh học ${grade} · Nhân đôi ADN`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Sinh học ${grade} · Tái bản bán bảo toàn`,
        title: `Số ADN con hoàn toàn mới sau ${k} lần nhân đôi`,
        prompt: `Một phân tử ADN mạch kép (đánh dấu $^{15}\\text{N}$) nhân đôi liên tiếp $${k}$ lần trong môi trường chỉ chứa $^{14}\\text{N}$. Hỏi tạo ra bao nhiêu phân tử ADN con **chỉ chứa hoàn toàn $^{14}\\text{N}$**?`,
        answer: String(newDnas),
        hint: 'Tổng số ADN con $= 2^k$, luôn có đúng 2 phân tử mang 2 mạch cũ ban đầu $\\implies 2^k - 2$.',
        solutionSteps: [
          `**Bước 1 (Tổng số ADN con tạo thành):** $2^{${k}} = ${dnas}$ phân tử.`,
          `**Bước 2 (Trừ 2 phân tử mang mạch gốc cũ):** Theo nguyên tắc bán bảo toàn, 2 mạch gốc ban đầu đi vào 2 ADN con $\\implies$ số ADN hoàn toàn mới $= ${dnas} - 2 = \\mathbf{${newDnas}}$.`,
        ],
        quickTrick: 'Luôn có đúng **2** phân tử ADN lai mang mạch cũ, phần hoàn toàn mới là $2^k - 2$!',
      })
    }
  }

  for (let i = 0; i < 400; i++) {
    const mode = i % 4
    const t = Math.floor(i / 4)
    const id = `l${grade}-sinh2-${pad3(i + 1)}`
    const code = `L${grade}-SH-${pad3(401 + i)}`
    if (mode === 0) {
      const f = 10 + (t % 19) * 2 // 10..46%
      const askLk = t % 2 === 1
      const ans = askLk ? (100 - f) / 2 : f / 2
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-2`, topicTitle: `Sinh học ${grade} · Hoán vị gen`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Sinh học ${grade} · Tính tỉ lệ giao tử hoán vị`,
        title: `Tính tỉ lệ giao tử ${askLk ? 'liên kết' : 'hoán vị'} (f = ${f}%)`,
        prompt: `Cơ thể có kiểu gen $\\dfrac{AB}{ab}$ giảm phân có hoán vị gen với tần số $f = ${f}\\%$. Tính tỉ lệ phần trăm (%) của loại giao tử **${askLk ? '$\\underline{AB}$ (liên kết)' : '$\\underline{Ab}$ (hoán vị)'}** (chỉ ghi số).`,
        answer: String(ans), unit: '%',
        hint: askLk ? 'Giao tử liên kết $= \\dfrac{100\\% - f}{2}$.' : 'Giao tử hoán vị $= \\dfrac{f}{2}$.',
        solutionSteps: askLk
          ? [
              `**Bước 1 (Công thức giao tử liên kết):** $\\underline{AB} = \\underline{ab} = \\dfrac{100\\% - f}{2}$.`,
              `**Bước 2 (Thay số):** $\\dfrac{100\\% - ${f}\\%}{2} = \\mathbf{${ans}\\%}$.`,
            ]
          : [
              `**Bước 1 (Công thức giao tử hoán vị):** $\\underline{Ab} = \\underline{aB} = \\dfrac{f}{2}$.`,
              `**Bước 2 (Thay số):** $\\dfrac{${f}\\%}{2} = \\mathbf{${ans}\\%}$.`,
            ],
        quickTrick: 'Luôn chia đôi $f$ (hoán vị $= f/2$, liên kết $= 50\\% - f/2$)!',
      })
    } else if (mode === 1) {
      const qList = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]
      const q = qList[t % qList.length]
      const p = +(1 - q).toFixed(1)
      const aaPct = Math.round(q * q * 100)
      const hetPct = Math.round(2 * p * q * 100)
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-2`, topicTitle: `Sinh học ${grade} · Quần thể Hardy–Weinberg`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', isRealExam: grade === 12 && i < 30,
        sourceTag: `Sinh học ${grade} · Cân bằng Hardy–Weinberg`,
        title: `Quần thể cân bằng có ${aaPct}% kiểu hình lặn — Tính tỉ lệ dị hợp Aa`,
        prompt: `Trong một quần thể cân bằng di truyền Hardy–Weinberg, tỉ lệ cá thể mang kiểu hình lặn ($aa$) chiếm $${aaPct}\\%$. Tính tỉ lệ phần trăm (%) cá thể **dị hợp $Aa$** (chỉ ghi số).`,
        answer: String(hetPct), unit: '%',
        hint: 'Tìm $q = \\sqrt{\\text{tỉ lệ } aa}$, suy ra $p = 1 - q$, rồi tính $Aa = 2pq$.',
        solutionSteps: [
          `**Bước 1 (Tính tần số alen lặn $q$):** $q^2 = ${+(aaPct / 100).toFixed(2)} \\implies q = \\sqrt{${+(aaPct / 100).toFixed(2)}} = ${q}$.`,
          `**Bước 2 (Tính $p$ và tỉ lệ dị hợp $2pq$):** $p = 1 - ${q} = ${p} \\implies Aa = 2\\cdot ${p}\\cdot ${q} = ${+(2 * p * q).toFixed(2)} = \\mathbf{${hetPct}\\%}$.`,
        ],
        quickTrick: 'Luôn lấy căn bậc 2 của kiểu hình lặn $aa$ trước!',
      })
    } else if (mode === 2) {
      const genCases = [
        { p: 'AaBb \\times AaBb', kg: 9, kh: 4, detail: 'Aa×Aa (3 KG, 2 KH) × Bb×Bb (3 KG, 2 KH)' },
        { p: 'AaBb \\times Aabb', kg: 6, kh: 4, detail: 'Aa×Aa (3 KG, 2 KH) × Bb×bb (2 KG, 2 KH)' },
        { p: 'AaBbDd \\times AaBbDd', kg: 27, kh: 8, detail: '3 cặp dị hợp tự thụ: 3³ = 27 KG, 2³ = 8 KH' },
        { p: 'AaBbDd \\times aabbdd', kg: 8, kh: 8, detail: 'Lai phân tích 3 cặp: 2³ = 8 KG, 2³ = 8 KH' },
        { p: 'AaBbDd \\times AabbDd', kg: 18, kh: 8, detail: '3 × 2 × 3 = 18 KG; 2 × 2 × 2 = 8 KH' },
      ]
      const c = genCases[t % genCases.length]
      const askKg = t % 2 === 0
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-2`, topicTitle: `Sinh học ${grade} · Quy luật Mendel`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Sinh học ${grade} · Phân li độc lập Mendel`,
        title: `Đếm số loại ${askKg ? 'kiểu gen' : 'kiểu hình'} phép lai ${c.p.replaceAll('\\times', '×')}`,
        prompt: `Cho phép lai các gen phân li độc lập, trội hoàn toàn: $P: ${c.p}$. Hỏi đời con $F_1$ có tối đa bao nhiêu loại **${askKg ? 'kiểu gen' : 'kiểu hình'}**?`,
        answer: String(askKg ? c.kg : c.kh),
        hint: 'Tách riêng từng cặp tính trạng rồi nhân các kết quả với nhau.',
        solutionSteps: [
          `**Bước 1 (Tách riêng từng cặp gen):** ${c.detail}.`,
          `**Bước 2 (Nhân xác suất / số loại):** Kết quả là **${askKg ? c.kg : c.kh}** loại ${askKg ? 'kiểu gen' : 'kiểu hình'}.`,
        ],
        quickTrick: 'Không bao giờ vẽ bảng Punnett lớn — cứ tách từng cặp rồi nhân!',
      })
    } else {
      const nAlen = 2 + (t % 7) // 2..8 alen
      const maxKg = (nAlen * (nAlen + 1)) / 2
      out.push({
        id, code, grade, subject: 'sinh_hoc', topicId: `ms-l${grade}-sinh-2`, topicTitle: `Sinh học ${grade} · Di truyền Quần thể`,
        difficulty: diffForIndex(i, 400), format: 'SHORT_ANSWER', sourceTag: `Sinh học ${grade} · Đếm kiểu gen đa alen`,
        title: `Số kiểu gen tối đa của gen có ${nAlen} alen trên NST thường`,
        prompt: `Một gen nằm trên NST thường có $${nAlen}$ alen khác nhau. Hỏi trong quần thể có tối đa bao nhiêu loại **kiểu gen** về gen này?`,
        answer: String(maxKg), unit: 'kiểu gen',
        hint: 'Công thức chuẩn trên NST thường: $\\dfrac{n(n + 1)}{2}$.',
        solutionSteps: [
          `**Bước 1 (Công thức số kiểu gen trên NST thường):** Gồm $n$ kiểu gen đồng hợp và $C_n^2$ kiểu gen dị hợp, tổng là $\\dfrac{n(n + 1)}{2}$.`,
          `**Bước 2 (Thay $n = ${nAlen}$):** $\\dfrac{${nAlen}\\cdot (${nAlen} + 1)}{2} = \\mathbf{${maxKg}}$ kiểu gen.`,
        ],
        quickTrick: 'Trên NST thường luôn dùng $\\dfrac{n(n+1)}{2}$!',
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
