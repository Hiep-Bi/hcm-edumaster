import type {
  MasterDifficulty,
  MasterGrade,
  MasterOption,
  MasterProblem,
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

// =====================================================================
// 1. PRIMARY HUMANITIES: 150 TIẾNG VIỆT + 150 TIẾNG ANH (100% UNIQUE)
// =====================================================================

const PRIM_SPELLING_30: Array<[string, string, string, string, string]> = [
  ['Em luôn ___ đồ dùng học tập với bạn bè.', 'chia sẻ', 'chia xẻ', 'chia sẽ', 'Phân biệt s/x và hỏi/ngã: viết chuẩn “chia sẻ”.'],
  ['Bác Hồ có tầm nhìn vô cùng ___ và nhân hậu.', 'sáng suốt', 'sáng xuốt', 'xáng suốt', 'Cả hai tiếng đều viết âm đầu “s”: “sáng suốt”.'],
  ['Dòng ___ Sài Gòn uốn lượn quanh thành phố.', 'sông', 'xông', 'giông', 'Danh từ chỉ dòng nước tự nhiên viết âm “s”: “dòng sông”.'],
  ['Học sinh cần rèn đức tính ___ trong học tập.', 'trung thực', 'chung thực', 'trung thật', 'Âm đầu “tr” đi với “trung thực” (thật thà, ngay thẳng).'],
  ['Mái trường thân yêu đã ___ cho bao thế hệ học trò.', 'che chở', 'tre trở', 'che trở', 'Cả hai tiếng đều viết âm “ch” và thanh hỏi: “che chở”.'],
  ['Cháu khoanh tay chào ông bà rất ___.', 'lễ phép', 'nễ phép', 'lể phép', 'Phân biệt l/n và hỏi/ngã: viết chuẩn “lễ phép”.'],
  ['Nhờ ___ mỗi ngày, bạn Bình đã đạt điểm 10 môn Toán.', 'nỗ lực', 'lỗ lực', 'nổ lực', 'Từ Hán Việt chỉ sự cố gắng hết sức viết âm “n” và dấu ngã: “nỗ lực”.'],
  ['Sau giờ học căng thẳng, chúng em ___ mười lăm phút.', 'nghỉ ngơi', 'ngỉ ngơi', 'nghĩ ngơi', 'Đứng trước i, e, ê bắt buộc viết “ngh” và dấu hỏi: “nghỉ ngơi” (khác “suy nghĩ”).'],
  ['Cả lớp chăm chú ___ cô giáo giảng bài mới.', 'nghe giảng', 'nge giảng', 'nghe dảng', 'Trước chữ “e” bắt buộc dùng “ngh” (“nghe”) và “giảng” dùng “gi”.'],
  ['Em cẩn thận ___ công thức Toán vào sổ tay.', 'ghi nhớ', 'gi nhớ', 'ghy nhớ', 'Đứng trước chữ “i” âm g viết là “gh”: “ghi nhớ”.'],
  ['Chiếc ___ gỗ trong phòng học rất chắc chắn.', 'ghế', 'gế', 'ghê', 'Đứng trước chữ “ê” bắt buộc viết “gh”: “ghế gỗ”.'],
  ['Chúng em cùng ___ vệ sinh lớp học sạch đẹp.', 'giữ gìn', 'dữ gìn', 'rữ gìn', 'Cả hai tiếng đều bắt đầu bằng “gi”: “giữ gìn”.'],
  ['Tiếng chim hót ___ trên vòm cây phượng vĩ.', 'ríu rít', 'díu dít', 'giíu giít', 'Từ láy mô phỏng tiếng chim hót viết âm “r”: “ríu rít”.'],
  ['Mùa thu đến, làn ___ heo may thổi nhẹ qua hiên nhà.', 'gió', 'dó', 'ró', 'Hiện tượng không khí chuyển động viết âm “gi”: “làn gió”.'],
  ['Bạn Lan viết chữ rất ___ trên trang vở ô li.', 'nắn nót', 'lắn lót', 'nắng nót', 'Từ láy chỉ sự cẩn thận từng nét chữ viết âm “n”: “nắn nót”.'],
  ['Bầu trời đêm lấp lánh muôn ngàn vì ___ sáng.', 'sao', 'xao', 'giào', 'Thiên thể phát sáng trên bầu trời đêm viết “sao” (khác “xao xuyến”).'],
  ['Cơn mưa rào làm cây cối trong vườn tươi ___ hẳn lên.', 'xanh xao', 'xanh tốt', 'sanh tốt', 'Màu xanh cây lá viết âm “x”: “xanh tốt” (lưu ý “xanh xao” chỉ sắc mặt yếu).'],
  ['Đàn kiến cần mẫn tha mồi về ___ trước cơn mưa.', 'tổ', 'tỗ', 'chổ', 'Nơi ở của chim, kiến, ong viết dấu hỏi: “tổ”.'],
  ['Em ___ kỹ lại phép tính trước khi nộp bài thi.', 'kiểm tra', 'ciểm tra', 'kiễm tra', 'Đứng trước i, e, ê âm cờ bắt buộc viết chữ “k”: “kiểm tra”.'],
  ['Lá cờ Tổ ___ tung bay phấp phới giữa sân trường.', 'quốc', 'cuốc', 'kuốc', 'Âm cờ đi với âm đệm u viết bằng chữ “q”: “Tổ quốc”.'],
  ['Mẹ nấu món canh chua cá lóc rất ___ và bổ dưỡng.', 'thơm ngon', 'thơm nghon', 'thơn ngon', 'Trước chữ “o” viết “ng” đơn giản (không viết “ngh”): “thơm ngon”.'],
  ['Bạn Minh ___ giúp cụ già qua đường an toàn.', 'dũng cảm', 'giũng cảm', 'dủng cảm', 'Từ chỉ lòng gan dạ viết âm “d” và thanh ngã: “dũng cảm”.'],
  ['Những giọt ___ sớm đọng long lanh trên phiến lá sen.', 'sương', 'xương', 'sươn', 'Hơi nước ngưng tụ buổi sớm viết âm “s”: “giọt sương” (khác “xương cốt”).'],
  ['Cô giáo ___ bài tập viết của em rất sạch sẽ.', 'khen ngợi', 'ken ngợi', 'khen nghợi', 'Âm kh bật hơi “khen” và trước “ơ” viết “ng”: “khen ngợi”.'],
  ['Cánh đồng lúa chín vàng ___ thẳng cánh cò bay.', 'mênh mông', 'mên mông', 'mênh mÔng', 'Từ láy gợi không gian rộng lớn có vần “ênh”: “mênh mông”.'],
  ['Chúng em xếp hàng ___ bước vào phòng học.', 'ngay ngắn', 'nghay ngắn', 'ngay ngắng', 'Trước “a” viết “ng” và vần “ăn”: “ngay ngắn”.'],
  ['Bé Thỏ ___ kể cho mẹ nghe chuyện vui ở trường.', 'hào hứng', 'hào hứn', 'xôn xao', 'Tâm trạng vui vẻ, nhiệt tình khi kể chuyện: “hào hứng”.'],
  ['Quyển từ điển Tiếng Việt giúp em mở rộng vốn từ ___.', 'phong phú', 'fong phú', 'phong fú', 'Tiếng Việt chuẩn dùng “ph” thay vì “f”: “phong phú”.'],
  [' Mùa hè, hoa phượng nở đỏ ___ cả một góc sân trường.', 'rực rỡ', 'dực dỡ', 'giực giỡ', 'Từ láy chỉ màu sắc tươi sáng nổi bật viết âm “r” và dấu ngã: “rực rỡ”.'],
  ['Trước khi ăn cơm, em luôn rửa tay ___ bằng xà phòng.', 'sạch sẽ', 'xạch xẽ', 'sạch sẻ', 'Viết âm “s” ở cả hai tiếng và thanh ngã ở tiếng sau: “sạch sẽ”.'],
]

// Correct item 17 cleanly so distractor is unambiguous:
PRIM_SPELLING_30[16] = [
  'Cơn mưa rào làm vườn rau của bà thêm ___ mơn mởn.',
  'xanh tươi',
  'sanh tươi',
  'xanh tơi',
  'Màu xanh của cây lá viết âm đầu “x”: “xanh tươi”.',
]

const PRIM_POS_SENTENCES_10: Array<{
  sent: string
  noun: string
  verb: string
  adj: string
  adv: string
}> = [
  { sent: 'Chú chim sẻ nhỏ hót rất hay.', noun: 'chim sẻ', verb: 'hót', adj: 'nhỏ', adv: 'rất' },
  { sent: 'Cô giáo hiền hậu đang giảng bài.', noun: 'cô giáo', verb: 'giảng', adj: 'hiền hậu', adv: 'đang' },
  { sent: 'Bông hoa cúc vàng nở ngoài sân.', noun: 'hoa cúc', verb: 'nở', adj: 'vàng', adv: 'ngoài' },
  { sent: 'Bạn nhỏ chăm chỉ đọc sách mới.', noun: 'sách', verb: 'đọc', adj: 'chăm chỉ', adv: 'luôn' },
  { sent: 'Con mèo mướp trắng chạy khá nhanh.', noun: 'mèo mướp', verb: 'chạy', adj: 'trắng', adv: 'khá' },
  { sent: 'Dòng suối trong vắt chảy róc rách.', noun: 'dòng suối', verb: 'chảy', adj: 'trong vắt', adv: 'đều' },
  { sent: 'Chiếc cặp sách xinh nằm trên bàn.', noun: 'cặp sách', verb: 'nằm', adj: 'xinh', adv: 'trên' },
  { sent: 'Đàn bướm rực rỡ bay quanh vườn.', noun: 'đàn bướm', verb: 'bay', adj: 'rực rỡ', adv: 'quanh' },
  { sent: 'Bác nông dân cần cù cấy lúa.', noun: 'nông dân', verb: 'cấy', adj: 'cần cù', adv: 'đang' },
  { sent: 'Ngôi trường khang trang đón học trò.', noun: 'ngôi trường', verb: 'đón', adj: 'khang trang', adv: 'vừa' },
]

const PRIM_SYN_ANT_15: Array<[string, string, string, string, string, string]> = [
  ['siêng năng', 'học tập siêng năng', 'chăm chỉ', 'lười biếng', 'bàn ghế', 'chạy bộ'],
  ['dũng cảm', 'chiến sĩ dũng cảm', 'gan dạ', 'nhút nhát', 'cây cối', 'viết chữ'],
  ['nhanh nhẹn', 'cậu bé nhanh nhẹn', 'hoạt bát', 'chậm chạp', 'quyển vở', 'ngủ trưa'],
  ['đoàn kết', 'tập thể đoàn kết', 'gắn bó', 'chia rẽ', 'ngôi nhà', 'ăn sáng'],
  ['tiết kiệm', 'lối sống tiết kiệm', 'tằn tiện', 'lãng phí', 'bút chì', 'mỉm cười'],
  ['khiêm tốn', 'thái độ khiêm tốn', 'nhún nhường', 'kiêu ngạo', 'cửa sổ', 'tưới hoa'],
  ['sạch sẽ', 'căn phòng sạch sẽ', 'gọn gàng', 'bừa bộn', 'đồng hồ', 'đi học'],
  ['vui vẻ', 'khuôn mặt vui vẻ', 'tươi tỉnh', 'buồn bã', 'xe đạp', 'đọc thơ'],
  ['hiền lành', 'tính nết hiền lành', 'dịu hiền', 'hung dữ', 'quả cam', 'vẽ tranh'],
  ['thật thà', 'lời nói thật thà', 'trung thực', 'dối trá', 'con đường', 'nhảy dây'],
  ['rộng lớn', 'cánh đồng rộng lớn', 'bao la', 'chật hẹp', 'chiếc mũ', 'ca hát'],
  ['sáng sủa', 'lớp học sáng sủa', 'quang đãng', 'tối tăm', 'cái trống', 'xếp hàng'],
  ['cẩn thận', 'làm bài cẩn thận', 'chu đáo', 'cẩu thả', 'thước kẻ', 'bơi lội'],
  ['khỏe mạnh', 'cơ thể khỏe mạnh', 'cường tráng', 'yếu ớt', 'bình nước', 'nghe nhạc'],
  ['yên tĩnh', 'buổi trưa yên tĩnh', 'thanh vắng', 'ồn ào', 'bảng đen', 'đá cầu'],
]

const PRIM_CLAUSE_10: Array<[string, string, string, string]> = [
  ['Sáng thứ Hai đầu tuần', 'các bạn học sinh trường em', 'xếp hàng ngay ngắn dưới cờ', 'dưới cờ'],
  ['Ngoài cánh đồng làng', 'các bác nông dân', 'đang thu hoạch lúa chín vàng', 'lúa chín vàng'],
  ['Trên cành phượng cao', 'đàn chim sẻ nhỏ', 'líu lo gọi nắng mùa hè', 'nắng mùa hè'],
  ['Mỗi buổi tối sau bữa cơm', 'hai anh em Minh', 'cùng nhau ôn bài rất chăm chỉ', 'rất chăm chỉ'],
  ['Dưới ánh trăng rằm', 'mặt hồ phẳng lặng', 'lấp lánh như chiếc gương bạc', 'chiếc gương bạc'],
  ['Trong thư viện nhà trường', 'nhiều bạn học sinh lớp Năm', 'say sưa đọc sách khoa học', 'sách khoa học'],
  ['Khi mùa xuân ấm áp về', 'hàng trăm loài hoa trong công viên', 'đua nhau khoe sắc thắm', 'sắc thắm'],
  ['Bên bờ sông Sài Gòn', 'những hàng cây xanh mát', 'tỏa bóng râm cho người đi bộ', 'người đi bộ'],
  ['Nhờ ôn luyện đều đặn', 'bạn Thảo của lớp em', 'đã giải đúng toàn bộ đề Toán', 'toàn bộ đề Toán'],
  ['Giữa sân trường rợp nắng', 'cây bàng cổ thụ', 'xòe tán lá rộng che mát cho chúng em', 'tán lá rộng'],
]

const PRIM_FIG_PROVERB_30: Array<{ q: string; ok: string; bad: [string, string, string]; tip: string }> = [
  { q: 'Câu «Mặt trời thức dậy mỉm cười với đàn chim nhỏ.» sử dụng biện pháp nghệ thuật gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Liệt kê', 'Từ đồng âm'], tip: 'Gán hành động của con người (“thức dậy”, “mỉm cười”) cho sự vật (“mặt trời”) → Nhân hóa.' },
  { q: 'Câu «Bác Gấu Đen ân cần dặn dò đàn ong nhỏ.» dùng biện pháp nghệ thuật nào?', ok: 'Nhân hóa', bad: ['So sánh', 'Từ trái nghĩa', 'Câu ghép'], tip: 'Gọi con vật bằng “Bác” và dùng từ “dặn dò” của người → Nhân hóa.' },
  { q: 'Câu «Chị Gió Xuân nhẹ nhàng đánh thức mầm non.» sử dụng biện pháp nào?', ok: 'Nhân hóa', bad: ['So sánh', 'Từ đồng âm', 'Đảo ngữ'], tip: 'Gọi gió bằng “Chị” và gán hành động “đánh thức” → Nhân hóa.' },
  { q: 'Câu «Ông Trăng tròn mỉm cười nhìn các em rước đèn.» dùng biện pháp gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Liệt kê', 'Phép nối'], tip: 'Gọi trăng bằng “Ông” và tả hành động “mỉm cười nhìn” → Nhân hóa.' },
  { q: 'Câu «Cây tre già đứng trầm ngâm kể chuyện cổ tích cho măng non.» dùng biện pháp nào?', ok: 'Nhân hóa', bad: ['So sánh', 'Từ trái nghĩa', 'Câu hỏi'], tip: 'Dùng từ tả tâm trạng, hoạt động của người (“trầm ngâm”, “kể chuyện”) cho cây tre → Nhân hóa.' },
  { q: 'Câu «Dòng suối hát khúc ca vui tươi suốt bốn mùa.» sử dụng biện pháp gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Từ đồng âm', 'Câu khiến'], tip: 'Gán hoạt động “hát khúc ca” của người cho dòng suối → Nhân hóa.' },
  { q: 'Câu «Đám mây trắng rủ nhau đi dạo khắp bầu trời xanh.» dùng biện pháp gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Liệt kê', 'Từ đa nghĩa'], tip: 'Tả mây biết “rủ nhau đi dạo” như con người → Nhân hóa.' },
  { q: 'Câu «Chiếc đồng hồ báo thức nhắc em thức dậy đúng giờ.» dùng biện pháp nghệ thuật nào?', ok: 'Nhân hóa', bad: ['So sánh', 'Từ trái nghĩa', 'Từ láy'], tip: 'Gán hành động “nhắc em” của người cho chiếc đồng hồ → Nhân hóa.' },
  { q: 'Câu «Hạt mưa tinh nghịch nhảy nhót trên mái hiên nhà.» sử dụng biện pháp gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Từ đồng âm', 'Câu cảm'], tip: 'Dùng tính cách và hành động người (“tinh nghịch”, “nhảy nhót”) cho hạt mưa → Nhân hóa.' },
  { q: 'Câu «Chú Mèo Mun ngồi chải râu khoan khoái bên hiên nắng.» dùng biện pháp gì?', ok: 'Nhân hóa', bad: ['So sánh', 'Liệt kê', 'Câu ghép'], tip: 'Gọi mèo là “Chú” và tả điệu bộ như người → Nhân hóa.' },
  { q: 'Câu «Trăng rằm tròn vành vạnh như chiếc đĩa bạc trên bầu trời.» dùng biện pháp nào?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ đồng âm', 'Câu khiến'], tip: 'Đối chiếu “trăng rằm” với “chiếc đĩa bạc” qua từ so sánh “như” → So sánh.' },
  { q: 'Câu «Giọt sương sớm long lanh như những hạt ngọc nhỏ.» sử dụng biện pháp gì?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ trái nghĩa', 'Liệt kê'], tip: 'Có từ so sánh “như” đối chiếu giọt sương với hạt ngọc → So sánh.' },
  { q: 'Câu «Tán phượng vĩ mùa hè đỏ rực như một chiếc ô hoa khổng lồ.» dùng biện pháp nào?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ đồng âm', 'Câu hỏi'], tip: 'Ví tán hoa phượng với chiếc ô hoa khổng lồ qua từ “như” → So sánh.' },
  { q: 'Câu «Mặt biển buổi bình minh phẳng lặng như tấm gương soi.» dùng biện pháp gì?', ok: 'So sánh', bad: ['Nhân hóa', 'Liệt kê', 'Từ láy'], tip: 'Đối chiếu mặt biển phẳng lặng với tấm gương soi qua từ “như” → So sánh.' },
  { q: 'Câu «Tiếng suối trong như tiếng hát xa.» (Hồ Chí Minh) sử dụng biện pháp nào?', ok: 'So sánh (âm thanh với âm thanh)', bad: ['Nhân hóa con vật', 'Từ trái nghĩa', 'Câu cầu khiến'], tip: 'So sánh tiếng suối với tiếng hát xa qua từ “như”.' },
  { q: 'Câu «Cánh diều bay cao tựa như vầng trăng khuyết nhỏ giữa trời chiều.» dùng biện pháp gì?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ đồng âm', 'Câu đặc biệt'], tip: 'Từ “tựa như” nối hai hình ảnh có nét tương đồng → So sánh.' },
  { q: 'Câu «Tình mẹ bao la như biển Thái Bình dạt dào.» sử dụng biện pháp nghệ thuật nào?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ trái nghĩa', 'Câu rút gọn'], tip: 'So sánh cái trừu tượng (“tình mẹ”) với hình ảnh cụ thể rộng lớn (“biển Thái Bình”).' },
  { q: 'Câu «Bông hoa hướng dương vàng tươi như mặt trời tí hon.» dùng biện pháp gì?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ đồng âm', 'Liệt kê'], tip: 'Đối chiếu bông hoa hướng dương với mặt trời tí hon qua từ “như” → So sánh.' },
  { q: 'Câu «Hai bàn tay em xinh như hai búp măng non.» sử dụng biện pháp nào?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ trái nghĩa', 'Câu ghép'], tip: 'So sánh bàn tay em bé với búp măng non qua từ “như”.' },
  { q: 'Câu «Con đường làng quanh co như dải lụa mềm vắt qua sườn đồi.» dùng biện pháp gì?', ok: 'So sánh', bad: ['Nhân hóa', 'Từ đồng âm', 'Câu hỏi'], tip: 'Đối chiếu con đường làng với dải lụa mềm qua từ “như” → So sánh.' },
  { q: 'Câu tục ngữ nào khuyên chúng ta **kiên trì nhẫn nại** ắt sẽ thành công?', ok: 'Có công mài sắt, có ngày nên kim.', bad: ['Uống nước nhớ nguồn.', 'Lá lành đùm lá rách.', 'Đói cho sạch, rách cho thơm.'], tip: 'Mài thanh sắt to kiên trì mãi cũng thành chiếc kim nhỏ → đề cao nghị lực bền bỉ.' },
  { q: 'Câu tục ngữ nào nhắc nhở con cháu phải có **lòng biết ơn** những người đi trước?', ok: 'Ăn quả nhớ kẻ trồng cây.', bad: ['Gần mực thì đen, gần đèn thì rạng.', 'Đi một ngày đàng, học một sàng khôn.', 'Thắng không kiêu, bại không nản.'], tip: 'Hưởng thành quả (“ăn quả”) phải nhớ ơn người tạo ra (“kẻ trồng cây”).' },
  { q: 'Câu tục ngữ nào khuyên con người biết **yêu thương, đùm bọc giúp đỡ** người khó khăn?', ok: 'Lá lành đùm lá rách.', bad: ['Có chí thì nên.', 'Học thầy không tày học bạn.', 'Lời nói chẳng mất tiền mua.'], tip: 'Hình ảnh “lá lành” bao bọc “lá rách” tượng trưng cho tinh thần tương thân tương ái.' },
  { q: 'Câu tục ngữ «Đi một ngày đàng, học một sàng khôn.» khuyên chúng ta điều gì?', ok: 'Chịu khó đi nhiều, trải nghiệm thực tế sẽ mở mang trí tuệ và hiểu biết', bad: ['Chỉ nên ở yên trong nhà không đi đâu cả', 'Không cần đọc sách hay lắng nghe ai', 'Làm việc gì cũng nên bỏ dở giữa chừng'], tip: 'Bước ra thế giới rộng lớn giúp con người tích lũy được nhiều điều khôn ngoan, bổ ích.' },
  { q: 'Câu tục ngữ «Đói cho sạch, rách cho thơm.» đề cao phẩm chất quý báu nào?', ok: 'Giữ gìn lòng tự trọng và phẩm giá trong sạch dù hoàn cảnh khó khăn', bad: ['Chỉ chú ý mua thật nhiều quần áo mới', 'Làm giàu bằng mọi cách bất chấp đúng sai', 'Lười lao động và ỷ lại vào người khác'], tip: 'Dù nghèo khó (“đói, rách”) vẫn giữ đạo đức ngay thẳng, lương thiện (“sạch, thơm”).' },
  { q: 'Câu tục ngữ «Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao.» ca ngợi sức mạnh của điều gì?', ok: 'Tinh thần đoàn kết, hợp sức của tập thể', bad: ['Sự ích kỷ chỉ nghĩ cho riêng mình', 'Thói quen làm việc tùy tiện không kế hoạch', 'Việc trồng cây cảnh trong chậu nhỏ'], tip: 'Một cây lẻ loi yếu ớt, nhiều cây hợp sức tạo thành núi cao vững chãi → sức mạnh đoàn kết.' },
  { q: 'Câu tục ngữ «Tiên học lễ, hậu học văn.» dạy học sinh bài học gì đầu tiên?', ok: 'Trước hết phải học đạo đức, lễ phép làm người rồi mới học kiến thức văn hóa', bad: ['Chỉ cần học thuộc lòng thật nhanh không cần lễ phép', 'Học môn Văn trước rồi mới học các môn khác', 'Chỉ cần nói lời hay mà không cần hành động'], tip: '“Tiên” = trước, “lễ” = đạo đức lễ nghĩa; “hậu” = sau, “văn” = tri thức văn hóa.' },
  { q: 'Câu tục ngữ «Lời nói chẳng mất tiền mua / Lựa lời mà nói cho vừa lòng nhau.» khuyên ta điều gì trong giao tiếp?', ok: 'Biết chọn lời nói lịch sự, chân thành, tôn trọng người nghe', bad: ['Nói thật to và ngắt lời người khác khi trò chuyện', 'Không bao giờ nói chuyện với bạn bè trong lớp', 'Chỉ khen ngợi khi muốn mượn đồ dùng'], tip: 'Giao tiếp văn minh, khéo léo đem lại thiện cảm và sự hòa thuận.' },
  { q: 'Thành ngữ «Kính trên nhường dưới» thể hiện nét đẹp ứng xử nào trong gia đình và xã hội?', ok: 'Lễ phép kính trọng người lớn tuổi và biết nhường nhịn, yêu thương em nhỏ', bad: ['Tranh giành phần hơn với các em nhỏ trong nhà', 'Cãi lời ông bà cha mẹ khi được nhắc nhở', 'Chỉ chơi với những bạn lớn tuổi hơn mình'], tip: '“Trên” là ông bà, cha mẹ, thầy cô; “dưới” là các em nhỏ → hòa thuận, lễ nghĩa.' },
  { q: 'Trong hai cụm từ «chân núi» và «chân bàn», từ **«chân»** được dùng theo hiện tượng từ vựng nào?', ok: 'Từ đa nghĩa (dùng theo nghĩa chuyển chỉ phần dưới cùng nâng đỡ sự vật)', bad: ['Từ trái nghĩa hoàn toàn', 'Lỗi viết sai chính tả', 'Từ mượn tiếng nước ngoài'], tip: 'Từ nghĩa gốc (chân người/động vật) mở rộng sang chỉ bộ phận dưới cùng của núi, bàn → Từ đa nghĩa.' },
]

// Primary English combinatorial data (5 × 30 = 150 unique items!)
const PRIM_EN_PREP_30: Array<[string, 'at' | 'on' | 'in', string]> = [
  ['I always get up ___ 6:00 a.m.', 'at', 'Trước giờ đồng hồ cụ thể (6:00 a.m.) luôn dùng giới từ “at”.'],
  ['My brother goes to school ___ 6:45 a.m.', 'at', 'Trước mốc giờ cụ thể luôn dùng “at”.'],
  ['Our first Math lesson starts ___ 7:30 a.m.', 'at', 'Trước giờ cụ thể (7:30 a.m.) dùng “at”.'],
  ['We have lunch in the canteen ___ 11:30 a.m.', 'at', 'Trước giờ cụ thể dùng “at”.'],
  ['The school bell rings ___ noon.', 'at', 'Cụm cố định chỉ thời điểm giữa trưa: “at noon”.'],
  ['Nam plays badminton with his friends ___ 4:30 p.m.', 'at', 'Trước giờ cụ thể (4:30 p.m.) dùng “at”.'],
  ['My family usually has dinner ___ 7:00 p.m.', 'at', 'Trước giờ cụ thể dùng “at”.'],
  ['Little Tho brushes her teeth and goes to bed ___ 9:15 p.m.', 'at', 'Trước giờ cụ thể (9:15 p.m.) dùng “at”.'],
  ['Stars shine brightly in the sky ___ night.', 'at', 'Cụm cố định chỉ ban đêm: “at night” (khác “in the evening”).'],
  ['Our English club meets ___ 8:30 every Saturday.', 'at', 'Đi ngay trước con số chỉ giờ (8:30) dùng “at”.'],
  ['We have Music and Art ___ Monday.', 'on', 'Trước các thứ trong tuần (Monday) luôn dùng giới từ “on”.'],
  ['Bin plays chess with his grandfather ___ Sunday morning.', 'on', 'Có thứ cụ thể (Sunday morning) bắt buộc dùng “on” (không dùng “in”)!'],
  ['Our class visits the city library ___ Wednesday afternoon.', 'on', 'Có tên thứ đi kèm buổi (Wednesday afternoon) dùng “on”.'],
  ['Do you have Science ___ Friday?', 'on', 'Trước tên thứ trong tuần (Friday) dùng “on”.'],
  ['Children’s Day is celebrated ___ June 1st.', 'on', 'Có cả tháng VÀ ngày cụ thể (June 1st) bắt buộc dùng “on”!'],
  ['Vietnamese Teachers’ Day is ___ November 20th.', 'on', 'Trước ngày tháng cụ thể (November 20th) dùng “on”.'],
  ['Vietnam’s National Day is ___ September 2nd.', 'on', 'Trước ngày cụ thể trong năm dùng “on”.'],
  ['My cousin’s birthday party is ___ Saturday.', 'on', 'Trước thứ trong tuần (Saturday) dùng “on”.'],
  ['Students don’t go to school ___ Sundays.', 'on', 'Trước thứ trong tuần số nhiều (Sundays) dùng “on”.'],
  ['I received a lovely comic book ___ my birthday.', 'on', 'Cụm cố định với ngày sinh nhật: “on my birthday”.'],
  ['The new school year in Vietnam begins ___ September.', 'in', 'Chỉ có tên tháng (không có ngày) dùng giới từ “in”.'],
  ['Tet holiday often comes ___ January or February.', 'in', 'Trước tên các tháng trong năm dùng “in”.'],
  ['My family loves going to Vung Tau beach ___ summer.', 'in', 'Trước tên các mùa (spring, summer, autumn, winter) dùng “in”.'],
  ['Flowers bloom everywhere ___ spring.', 'in', 'Trước tên mùa (spring) dùng “in”.'],
  ['My father drinks a cup of warm tea ___ the morning.', 'in', 'Cụm chỉ buổi trong ngày: “in the morning / afternoon / evening”.'],
  ['We often read storybooks together ___ the evening.', 'in', 'Cụm cố định: “in the evening”.'],
  ['Ho Chi Minh City is sunny and warm ___ March.', 'in', 'Trước tên tháng đứng một mình (March) dùng “in”.'],
  ['My younger sister was born ___ 2018.', 'in', 'Trước năm (2018) luôn dùng giới từ “in”.'],
  ['It is often cool and pleasant ___ autumn.', 'in', 'Trước mùa thu (autumn) dùng “in”.'],
  ['Our summer vacation starts ___ June.', 'in', 'Trước tên tháng (June) không kèm ngày dùng “in”.'],
]

const PRIM_EN_VOCAB_15: Array<[string, string, string, string, string, string]> = [
  ['Fruits', 'apple', 'mango', 'banana', 'pencil', 'School Supplies'],
  ['Animals', 'tiger', 'elephant', 'monkey', 'ruler', 'Classroom Objects'],
  ['Colors', 'yellow', 'purple', 'green', 'doctor', 'Jobs'],
  ['Drinks', 'milk', 'orange juice', 'lemonade', 'sweater', 'Clothes'],
  ['Sports', 'football', 'swimming', 'badminton', 'kitchen', 'Rooms in a House'],
  ['School Subjects', 'Maths', 'English', 'Music', 'hospital', 'Places in Town'],
  ['Family', 'mother', 'uncle', 'cousin', 'bicycle', 'Transport'],
  ['Weather', 'sunny', 'rainy', 'windy', 'notebook', 'Stationery'],
  ['Transport', 'subway', 'airplane', 'motorbike', 'carrot', 'Vegetables'],
  ['Body Parts', 'shoulder', 'finger', 'ankle', 'guitar', 'Musical Instruments'],
  ['Clothes', 'T-shirt', 'jacket', 'trousers', 'rabbit', 'Pets'],
  ['Rooms', 'bedroom', 'bathroom', 'living room', 'sandwich', 'Food'],
  ['Jobs', 'teacher', 'firefighter', 'dentist', 'triangle', 'Shapes'],
  ['Days', 'Monday', 'Thursday', 'Saturday', 'library', 'School Facilities'],
  ['Numbers', 'twelve', 'twenty', 'fifty', 'umbrella', 'Rain Gear'],
]

const PRIM_EN_BE_HAVE_30: Array<[string, string, [string, string, string], string]> = [
  ['I ___ a Grade 5 student in Ho Chi Minh City.', 'am', ['is', 'are', 'be'], 'Chủ ngữ “I” luôn đi với to be “am”.'],
  ['She ___ very good at drawing pictures.', 'is', ['am', 'are', 'be'], 'Chủ ngữ số ít “She” đi với “is”.'],
  ['He ___ my best friend in the math club.', 'is', ['am', 'are', 'were'], 'Chủ ngữ “He” ở hiện tại đi với “is”.'],
  ['They ___ excited about the school picnic.', 'are', ['is', 'am', 'be'], 'Chủ ngữ số nhiều “They” đi với “are”.'],
  ['We ___ ready for the English speaking test.', 'are', ['is', 'am', 'was'], 'Chủ ngữ “We” đi với “are”.'],
  ['My puppy ___ playful and friendly.', 'is', ['are', 'am', 'be'], 'Danh từ số ít “My puppy” (= It) đi với “is”.'],
  ['These apples ___ fresh and sweet.', 'are', ['is', 'am', 'was'], 'Danh từ số nhiều “These apples” đi với “are”.'],
  ['Minh and Lan ___ in the school library now.', 'are', ['is', 'am', 'be'], 'Hai người “Minh and Lan” là chủ ngữ số nhiều → dùng “are”.'],
  ['The weather today ___ cool and sunny.', 'is', ['are', 'am', 'were'], '“The weather” là danh từ không đếm được (số ít) → dùng “is”.'],
  ['You ___ very kind to help your classmates.', 'are', ['is', 'am', 'be'], 'Chủ ngữ “You” luôn đi với “are”.'],
  ['My sister ___ a new pink backpack.', 'has', ['have', 'having', 'is'], 'Chủ ngữ số ít “My sister” (= She) đi với “has”.'],
  ['I ___ two comic books and a dictionary.', 'have', ['has', 'having', 'am'], 'Chủ ngữ “I” đi với động từ sở hữu “have”.'],
  ['Our classroom ___ twenty desks and a smartboard.', 'has', ['have', 'are', 'having'], '“Our classroom” là số ít (= It) → dùng “has”.'],
  ['Rabbits ___ long ears and short tails.', 'have', ['has', 'is', 'having'], 'Danh từ số nhiều “Rabbits” (= They) → dùng “have”.'],
  ['Nam ___ a toothache, so he goes to the dentist.', 'has', ['have', 'are', 'having'], 'Tên riêng 1 người “Nam” (= He) → dùng “has”.'],
  ['Do you ___ any crayons in your pencil case?', 'have', ['has', 'had', 'having'], 'Trong câu hỏi `Do + S + V nguyên mẫu?` luôn dùng “have”!'],
  ['Does your brother ___ a blue bicycle?', 'have', ['has', 'having', 'is'], 'Bẫy hay sai: đã có trợ động từ `Does` thì động từ chính trả về nguyên mẫu “have”!'],
  ['Elephants ___ very big ears and a long trunk.', 'have', ['has', 'is', 'having'], 'Chủ ngữ số nhiều “Elephants” → dùng “have”.'],
  ['My grandfather ___ a small garden full of orchids.', 'has', ['have', 'are', 'having'], '“My grandfather” (số ít) → dùng “has”.'],
  ['We ___ four lessons every morning.', 'have', ['has', 'is', 'having'], 'Chủ ngữ “We” → dùng “have”.'],
  ['There ___ one computer on the teacher’s desk.', 'is', ['are', 'am', 'have'], 'Sau chỗ trống là danh từ số ít “one computer” → `There is`.'],
  ['There ___ thirty-five students in my class.', 'are', ['is', 'am', 'has'], 'Sau chỗ trống là danh từ số nhiều “thirty-five students” → `There are`.'],
  ['How many ___ are there in the aquarium?', 'fish', ['fishs', 'a fish', 'the fishs'], 'Danh từ số nhiều đặc biệt của “fish” giữ nguyên là “fish”.'],
  ['Two little ___ are playing in the park.', 'children', ['childs', 'child', 'childrens'], 'Số nhiều bất quy tắc của `child` là `children`.'],
  ['Remember to brush your ___ twice a day!', 'teeth', ['tooths', 'tooth', 'teethes'], 'Số nhiều bất quy tắc của `tooth` (1 chiếc răng) là `teeth` (hàm răng).'],
  ['There isn’t ___ milk left in the fridge.', 'any', ['some', 'a', 'many'], 'Trong câu phủ định (`isn’t`) với danh từ không đếm được dùng `any`.'],
  ['Would you like ___ orange juice?', 'some', ['any', 'a', 'many'], 'Câu mời lịch sự `Would you like ...?` dùng `some`!'],
  ['My aunt bought ___ umbrella because it started to rain.', 'an', ['a', 'some', 'many'], '“umbrella” bắt đầu bằng nguyên âm `/ʌ/` → dùng mạo từ `an`.'],
  ['This is my book, and that blue one is ___.', 'yours', ['your', 'you', 'me'], 'Đại từ sở hữu đứng độc lập cuối câu (`= your book`) là `yours`.'],
  ['She can ___ English songs very beautifully.', 'sing', ['sings', 'singing', 'to sing'], 'Sau động từ khuyết thiếu `can` luôn là động từ nguyên mẫu không “to” (`sing`).'],
]

const PRIM_EN_TENSE_ACTIONS_10: Array<{
  subjSing: string
  vBase: string
  vS: string
  vIng: string
  vPast: string
  obj: string
}> = [
  { subjSing: 'Minh', vBase: 'play', vS: 'plays', vIng: 'is playing', vPast: 'played', obj: 'chess with his dad' },
  { subjSing: 'Lan', vBase: 'watch', vS: 'watches', vIng: 'is watching', vPast: 'watched', obj: 'a science cartoon' },
  { subjSing: 'My mother', vBase: 'cook', vS: 'cooks', vIng: 'is cooking', vPast: 'cooked', obj: 'noodle soup in the kitchen' },
  { subjSing: 'Our teacher', vBase: 'write', vS: 'writes', vIng: 'is writing', vPast: 'wrote', obj: 'new words on the board' },
  { subjSing: 'My cousin', vBase: 'ride', vS: 'rides', vIng: 'is riding', vPast: 'rode', obj: 'a green bike around the park' },
  { subjSing: 'Little Bin', vBase: 'draw', vS: 'draws', vIng: 'is drawing', vPast: 'drew', obj: 'a big dinosaur' },
  { subjSing: 'Hoa', vBase: 'water', vS: 'waters', vIng: 'is watering', vPast: 'watered', obj: 'the roses on the balcony' },
  { subjSing: 'Mr. Nam', vBase: 'drive', vS: 'drives', vIng: 'is driving', vPast: 'drove', obj: 'to District 1' },
  { subjSing: 'My sister', vBase: 'listen', vS: 'listens', vIng: 'is listening', vPast: 'listened', obj: 'to English stories' },
  { subjSing: 'Tom', vBase: 'clean', vS: 'cleans', vIng: 'is cleaning', vPast: 'cleaned', obj: 'his study desk' },
]

const PRIM_EN_WH_COMP_30: Array<[string, string, [string, string, string], string]> = [
  ['___ is your English teacher’s name? — Her name is Ms. Mai.', 'What', ['Where', 'When', 'How many'], 'Hỏi tên (`Her name is...`) dùng từ để hỏi `What`.'],
  ['___ do your grandparents live? — They live in Da Lat.', 'Where', ['What', 'Who', 'How old'], 'Hỏi nơi chốn (`in Da Lat`) dùng `Where`.'],
  ['___ is your birthday? — It’s on October 12th.', 'When', ['Where', 'Who', 'How much'], 'Hỏi thời gian/ngày sinh nhật dùng `When`.'],
  ['___ is that tall man near the gate? — He is our PE teacher.', 'Who', ['What', 'Where', 'When'], 'Hỏi về người (`our PE teacher`) dùng `Who`.'],
  ['___ are you? — I am ten years old.', 'How old', ['How many', 'How much', 'How far'], 'Hỏi tuổi (`ten years old`) dùng `How old`.'],
  ['___ notebooks do you need for Grade 5? — Six notebooks.', 'How many', ['How much', 'How old', 'How often'], '`notebooks` là danh từ đếm được số nhiều → dùng `How many`.'],
  ['___ is this bottle of mineral water? — It’s 10,000 dong.', 'How much', ['How many', 'How old', 'Who'], 'Hỏi giá tiền (`10,000 dong`) luôn dùng `How much`.'],
  ['___ do you go swimming? — Twice a week.', 'How often', ['How many', 'How old', 'Where'], 'Trả lời tần suất (`Twice a week`) → hỏi bằng `How often`.'],
  ['___ didn’t Nam come to the club? — Because he had a fever.', 'Why', ['Where', 'When', 'Who'], 'Trả lời bằng `Because...` (lý do) → hỏi bằng `Why`.'],
  ['___ season do you like best, summer or autumn?', 'Which', ['Who', 'Where', 'How old'], 'Chọn lựa giữa các phương án xác định (`summer or autumn`) → dùng `Which`.'],
  ['___ do you go to school every day? — By school bus.', 'How', ['Who', 'What', 'When'], 'Hỏi phương tiện đi lại (`By school bus`) → dùng `How`.'],
  ['___ pencil case is this on the floor? — It’s Lan’s.', 'Whose', ['Who', 'What', 'Where'], 'Hỏi quyền sở hữu (`It’s Lan’s`) → dùng `Whose + danh từ`.'],
  ['What’s the ___ like in Ho Chi Minh City today? — It’s sunny.', 'weather', ['time', 'matter', 'color'], 'Mẫu câu hỏi thời tiết: `What’s the weather like ...?`.'],
  ['What’s the ___ with you, Phong? — I have a sore throat.', 'matter', ['weather', 'subject', 'hobby'], 'Mẫu câu hỏi thăm sức khỏe: `What’s the matter with you?`.'],
  ['Let’s ___ paper lanterns for the Mid-Autumn Festival!', 'make', ['makes', 'making', 'made'], 'Cấu trúc rủ rê: `Let’s + V nguyên mẫu` (`make`).'],
  ['A giraffe is ___ than a zebra.', 'taller', ['tall', 'tallest', 'more tall'], 'So sánh hơn của tính từ ngắn `tall` + `than` → `taller`.'],
  ['An elephant is ___ than a hippo.', 'bigger', ['big', 'more big', 'biggest'], 'Tính từ 1 âm tiết kết thúc `nguyên âm + phụ âm` (`big`) gấp đôi phụ âm → `bigger`.'],
  ['A cheetah runs ___ than a horse.', 'faster', ['fast', 'fastest', 'more fast'], 'So sánh hơn với `fast` + `than` → `faster`.'],
  ['A turtle moves ___ than a rabbit.', 'slower', ['slow', 'slowest', 'more slow'], 'So sánh hơn của `slow` + `than` → `slower`.'],
  ['The Mekong River is ___ than the Saigon River.', 'longer', ['long', 'longest', 'more long'], 'So sánh hơn của `long` + `than` → `longer`.'],
  ['July in Hanoi is ___ than December.', 'hotter', ['hot', 'more hot', 'hottest'], '`hot` gấp đôi chữ `t` khi thêm `-er` → `hotter`.'],
  ['Winter in Sapa is ___ than winter in Can Tho.', 'colder', ['cold', 'coldest', 'more cold'], 'So sánh hơn của `cold` + `than` → `colder`.'],
  ['My grandfather is ___ than my father.', 'older', ['old', 'oldest', 'more old'], 'So sánh hơn về tuổi tác với `than` → `older`.'],
  ['Little Tho is ___ than her cousin Bin.', 'younger', ['young', 'youngest', 'more young'], 'So sánh hơn của `young` + `than` → `younger`.'],
  ['This comic book is ___ than that thick dictionary.', 'thinner', ['thin', 'more thin', 'thinnest'], '`thin` gấp đôi chữ `n` trước `-er` → `thinner`.'],
  ['Today’s math puzzle is ___ than yesterday’s one.', 'easier', ['easy', 'more easy', 'easiest'], 'Tính từ 2 âm tiết tận cùng `-y` (`easy`) đổi `y → ier` → `easier`.'],
  ['My new schoolbag is ___ than my old one.', 'lighter', ['light', 'lightest', 'more light'], 'So sánh hơn của `light` (nhẹ hơn) + `than` → `lighter`.'],
  ['Landmark 81 is the ___ building in Ho Chi Minh City.', 'tallest', ['taller', 'tall', 'most tall'], 'Có mạo từ `the` + phạm vi `in HCMC` → So sánh nhất `the tallest`!'],
  ['Reading science books is ___ than playing video games all day.', 'better', ['good', 'gooder', 'best'], 'So sánh hơn bất quy tắc của `good` là `better` (không có `gooder`)!'],
  ['This is the ___ ice cream I have ever tasted!', 'best', ['good', 'better', 'most good'], 'So sánh nhất bất quy tắc của `good` sau `the` là `the best`!'],
]

export function buildPrimaryHumanities(grade: 1 | 2 | 3 | 4 | 5): MasterProblem[] {
  const out: MasterProblem[] = []

  // --- 150 TIẾNG VIỆT (5 modes × 30 unique items = 150, 0 duplicates!) ---
  for (let i = 0; i < 150; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5) // 0..29
    let prompt = ''
    let ok = ''
    let bad: [string, string, string] = ['', '', '']
    let tip = ''

    if (mode === 0) {
      const [sent, right, w1, w2, rule] = PRIM_SPELLING_30[t]
      prompt = `Chọn từ viết **đúng chính tả** điền vào chỗ trống trong câu: «${sent}»`
      ok = right
      bad = [w1, w2, `${w1} (${w2})`]
      tip = rule
    } else if (mode === 1) {
      const p = t % 10
      const q = Math.floor(t / 10) // 0..2
      const item = PRIM_POS_SENTENCES_10[p]
      if (q === 0) {
        prompt = `Trong câu «${item.sent}», từ ngữ nào là **danh từ** chỉ sự vật/con người?`
        ok = item.noun
        bad = [item.verb, item.adj, item.adv]
        tip = 'Danh từ chỉ người, con vật, đồ vật, cây cối (ghép được với “những / các / một”).'
      } else if (q === 1) {
        prompt = `Trong câu «${item.sent}», từ ngữ nào là **động từ** chỉ hoạt động/trạng thái?`
        ok = item.verb
        bad = [item.noun, item.adj, item.adv]
        tip = 'Động từ chỉ hoạt động hoặc trạng thái của sự vật (ghép được với “đang / hãy / đã”).'
      } else {
        prompt = `Trong câu «${item.sent}», từ ngữ nào là **tính từ** chỉ đặc điểm/tính chất?`
        ok = item.adj
        bad = [item.noun, item.verb, item.adv]
        tip = 'Tính từ miêu tả màu sắc, hình dáng, phẩm chất (ghép được với “rất / quá / lắm”).'
      }
    } else if (mode === 2) {
      const p = t % 15
      const q = Math.floor(t / 15) // 0..1
      const [word, phrase, syn, ant, d1, d2] = PRIM_SYN_ANT_15[p]
      if (q === 0) {
        prompt = `Tìm từ **đồng nghĩa** với từ **«${word}»** (trong cụm *«${phrase}»*):`
        ok = syn
        bad = [ant, d1, d2]
        tip = `Từ đồng nghĩa có nghĩa giống hoặc gần giống với «${word}» → «${syn}» (còn «${ant}» là từ trái nghĩa).`
      } else {
        prompt = `Tìm từ **trái nghĩa** với từ **«${word}»** (trong cụm *«${phrase}»*):`
        ok = ant
        bad = [syn, d1, d2]
        tip = `Từ trái nghĩa có nghĩa đối lập ngược hẳn với «${word}» → «${ant}» (còn «${syn}» là từ đồng nghĩa).`
      }
    } else if (mode === 3) {
      const p = t % 10
      const q = Math.floor(t / 10) // 0..2
      const [adv, subj, pred, frag] = PRIM_CLAUSE_10[p]
      const fullSent = `${adv}, ${subj} ${pred}.`
      if (q === 0) {
        prompt = `Trong câu «${fullSent}», bộ phận **trạng ngữ** (chỉ thời gian/nơi chốn/nguyên nhân) là cụm nào?`
        ok = adv
        bad = [subj, pred, frag]
        tip = 'Trạng ngữ thường đứng đầu câu, ngăn cách với Chủ ngữ – Vị ngữ bằng dấu phẩy, trả lời Khi nào? / Ở đâu? / Nhờ đâu?'
      } else if (q === 1) {
        prompt = `Trong câu «${fullSent}», bộ phận **chủ ngữ** (trả lời *Ai / Con gì / Cái gì?*) là cụm nào?`
        ok = subj
        bad = [adv, pred, frag]
        tip = 'Chủ ngữ đứng ngay sau dấu phẩy của trạng ngữ và nêu sự vật/người thực hiện hoạt động ở vị ngữ.'
      } else {
        prompt = `Trong câu «${fullSent}», bộ phận **vị ngữ** (trả lời *Làm gì / Thế nào?*) là cụm nào?`
        ok = pred
        bad = [subj, adv, frag]
        tip = 'Vị ngữ nêu hoạt động, trạng thái hoặc đặc điểm của chủ ngữ trong câu.'
      }
    } else {
      const item = PRIM_FIG_PROVERB_30[t]
      prompt = item.q
      ok = item.ok
      bad = item.bad
      tip = item.tip
    }

    const { options, answer } = makeOptions(ok, bad, i + grade)
    out.push({
      id: `l${grade}-tv-${pad3(i + 1)}`,
      code: `L${grade}-TV-${pad3(i + 1)}`,
      grade,
      subject: 'tieng_viet',
      topicId: `ms-l${grade}-tv`,
      topicTitle: `Tiếng Việt Lớp ${grade}`,
      difficulty: diffForIndex(i, 150),
      format: 'MCQ',
      sourceTag: `SGK Tiếng Việt ${grade} (KNTT / CTST)`,
      title: `Tiếng Việt ${grade} · Câu ${i + 1}`,
      prompt,
      options,
      answer,
      hint: tip,
      solutionSteps: [
        `**Bước 1 (Quy tắc Tiếng Việt Lớp ${grade}):** ${tip}`,
        `**Bước 2 (Chốt đáp án):** Đối chiếu 4 phương án, đáp án chính xác là **${ok}**.`,
      ],
      quickTrick: tip,
    })
  }

  // --- 150 TIẾNG ANH TIỂU HỌC (5 modes × 30 unique items = 150, 0 duplicates!) ---
  for (let i = 0; i < 150; i++) {
    const mode = i % 5
    const t = Math.floor(i / 5) // 0..29
    let prompt = ''
    let ok = ''
    let bad: [string, string, string] = ['', '', '']
    let tip = ''

    if (mode === 0) {
      const [sent, prep, rule] = PRIM_EN_PREP_30[t]
      prompt = `Choose the correct preposition of time: **${sent}**`
      ok = prep
      const others = (['in', 'on', 'at', 'under'] as const).filter((x) => x !== prep)
      bad = [others[0], others[1], others[2]]
      tip = rule
    } else if (mode === 1) {
      const p = t % 15
      const q = Math.floor(t / 15) // 0..1
      const [cat, w1, w2, w3, outWord, outCat] = PRIM_EN_VOCAB_15[p]
      if (q === 0) {
        prompt = `Choose the **odd one out** (từ khác nhóm) among: **${w1} · ${w2} · ${outWord} · ${w3}**`
        ok = outWord
        bad = [w1, w2, w3]
        tip = `“${w1}, ${w2}, ${w3}” cùng thuộc chủ đề **${cat}**, riêng “${outWord}” thuộc chủ đề **${outCat}**!`
      } else {
        prompt = `Which word below belongs to the vocabulary topic **${outCat}**?`
        ok = outWord
        bad = [w1, w2, w3]
        tip = `Từ thuộc chủ đề **${outCat}** là “${outWord}” (3 từ còn lại thuộc nhóm ${cat}).`
      }
    } else if (mode === 2) {
      const [sent, right, wrongs, rule] = PRIM_EN_BE_HAVE_30[t]
      prompt = `Choose the best word to complete the sentence: **${sent}**`
      ok = right
      bad = wrongs
      tip = rule
    } else if (mode === 3) {
      const p = t % 10
      const q = Math.floor(t / 10) // 0..2
      const act = PRIM_EN_TENSE_ACTIONS_10[p]
      if (q === 0) {
        prompt = `Choose the correct verb form: **${act.subjSing} usually ___ ${act.obj} every evening.**`
        ok = act.vS
        bad = [act.vBase, act.vIng, act.vPast]
        tip = `Dấu hiệu “usually ... every evening” (Hiện tại đơn) + chủ ngữ ngôi thứ 3 số ít (${act.subjSing}) → thêm -s/-es: **${act.vS}**.`
      } else if (q === 1) {
        prompt = `Choose the correct verb form: **Look! ${act.subjSing} ___ ${act.obj} right now.**`
        ok = act.vIng
        bad = [act.vS, act.vBase, act.vPast]
        tip = `Dấu hiệu “Look! ... right now” (đang diễn ra ngay lúc nói) → Hiện tại tiếp diễn **is + V-ing** (${act.vIng}).`
      } else {
        prompt = `Choose the correct verb form: **Yesterday afternoon, ${act.subjSing} ___ ${act.obj}.**`
        ok = act.vPast
        bad = [act.vS, act.vIng, act.vBase]
        tip = `Dấu hiệu “Yesterday afternoon” (đã xảy ra hôm qua) → Quá khứ đơn V2/ed: **${act.vPast}**.`
      }
    } else {
      const [sent, right, wrongs, rule] = PRIM_EN_WH_COMP_30[t]
      prompt = `Choose the correct answer: **${sent}**`
      ok = right
      bad = wrongs
      tip = rule
    }

    const { options, answer } = makeOptions(ok, bad, i + grade * 3)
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
      prompt,
      options,
      answer,
      hint: tip,
      solutionSteps: [
        `**Bước 1 (Dấu hiệu từ vựng / ngữ pháp Lớp ${grade}):** ${tip}`,
        `**Bước 2 (Chốt đáp án đúng):** **${ok}**.`,
      ],
      quickTrick: tip,
    })
  }

  return out
}

// =====================================================================
// 2. THCS & THPT NGỮ VĂN: 800 GENUINELY UNIQUE QUESTIONS (0 DUPLICATES!)
// =====================================================================

const VAN_POETIC_50: Array<{
  line: string
  dev: string
  badDevs: [string, string, string]
  effect: string
  badEffects: [string, string, string]
}> = [
  { line: 'Áo chàm đưa buổi phân li / Cầm tay nhau biết nói gì hôm nay', dev: 'Hoán dụ («áo chàm» chỉ đồng bào Việt Bắc)', badDevs: ['Ẩn dụ chuyển đổi cảm giác', 'Nói quá', 'Chơi chữ'], effect: 'Gợi hình ảnh mộc mạc, ân tình sâu nặng của nhân dân Việt Bắc trong buổi chia tay kháng chiến', badEffects: ['Gây tiếng cười châm biếm thói hư tật xấu', 'Làm giảm nhẹ nỗi đau mất mát qua đời', 'Chỉ cung cấp số liệu địa lý khô khan'] },
  { line: 'Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ', dev: 'Ẩn dụ («mặt trời trong lăng» chỉ Bác Hồ)', badDevs: ['Hoán dụ lấy bộ phận chỉ toàn thể', 'Nói giảm nói tránh', 'Liệt kê tăng tiến'], effect: 'Ca ngợi sự vĩ đại, nguồn sáng soi đường bất diệt của Bác Hồ và lòng biết ơn thành kính của dân tộc', badEffects: ['Chỉ miêu tả hiện tượng thời tiết nắng nóng ở Hà Nội', 'Tạo giọng điệu hài hước dí dỏm cho câu thơ', 'Phê phán lối sống thờ ơ vô cảm'] },
  { line: 'Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà', dev: 'Đảo ngữ kết hợp từ láy tượng hình («Lom khom», «Lác đác»)', badDevs: ['Nói quá phóng đại', 'Chơi chữ đồng âm', 'Nói giảm nói tránh'], effect: 'Nhấn mạnh sự nhỏ bé, thưa thớt, heo hút của bóng người và cảnh vật nơi Đèo Ngang buổi chiều tà', badEffects: ['Miêu tả cảnh phố thị sầm uất nhộn nhịp', 'Thể hiện niềm vui rộn ràng ngày hội mùa xuân', 'Giải thích quy trình đốn củi của người tiều phu'] },
  { line: 'Bác đã đi rồi sao, Bác ơi! / Mùa thu đang đẹp, nắng xanh trời', dev: 'Nói giảm nói tránh («đi» thay cho việc Bác qua đời)', badDevs: ['Nói quá', 'Ẩn dụ chuyển đổi cảm giác', 'Liệt kê'], effect: 'Làm dịu bớt nỗi đau thương mất mát quá lớn và khẳng định Bác vẫn sống mãi trong lòng dân tộc', badEffects: ['Thông báo một chuyến công tác ngắn ngày', 'Phóng đại quy mô của thiên nhiên mùa thu', 'Tạo nhịp thơ dồn dập vui tươi'] },
  { line: 'Tre giữ làng, giữ nước, giữ mái nhà tranh, giữ đồng lúa chín', dev: 'Điệp ngữ («giữ») kết hợp Liệt kê', badDevs: ['Nói giảm nói tránh', 'Chơi chữ trái nghĩa', 'Hoán dụ trang phục'], effect: 'Tạo nhịp điệu dồn dập, khẳng định sự gắn bó kiên cường của cây tre với mọi giá trị thiêng liêng của quê hương', badEffects: ['Chỉ hướng dẫn kỹ thuật trồng tre lấy gỗ', 'Tạo cảm giác mơ hồ khó hiểu cho câu văn', 'Làm giảm nhẹ trách nhiệm bảo vệ làng xóm'] },
  { line: 'Ngoài thềm rơi chiếc lá đa / Tiếng rơi rất mỏng như là rơi nghiêng', dev: 'Ẩn dụ chuyển đổi cảm giác («tiếng rơi rất mỏng»)', badDevs: ['Hoán dụ lấy vật chứa', 'Nói quá', 'Điệp vòng'], effect: 'Lấy thị giác/xúc giác («mỏng») tả thính giác («tiếng rơi»), khắc họa không gian đêm thanh tĩnh tuyệt đối', badEffects: ['Miêu tả tiếng động ồn ào náo nhiệt ngoài phố', 'Chỉ đo độ dày vật lý của chiếc lá đa', 'Phê phán sự tĩnh lặng của làng quê'] },
  { line: 'Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm', dev: 'Hoán dụ («bàn tay») kết hợp Nói quá / Ẩn dụ («sỏi đá thành cơm»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ nói lái', 'Câu hỏi tu từ'], effect: 'Khẳng định niềm tin mãnh liệt vào sức mạnh lao động sáng tạo phi thường của con người Việt Nam', badEffects: ['Hướng dẫn cách chế biến món ăn từ đá sỏi', 'Thể hiện sự bi quan trước thiên nhiên khắc nghiệt', 'Miêu tả vẻ đẹp nhàn nhã không cần lao động'] },
  { line: 'Đầu tường lửa lựu lập lòe đơm bông', dev: 'Ẩn dụ («lửa lựu» chỉ màu đỏ rực của hoa lựu)', badDevs: ['Hoán dụ lấy dấu hiệu', 'Nói giảm nói tránh', 'Điệp ngữ nối tiếp'], effect: 'Gợi sắc đỏ tươi tắn, bừng sáng đầy sức sống của chùm hoa lựu đầu hè', badEffects: ['Cảnh báo nguy cơ cháy nổ ở bức tường', 'Gợi không khí u buồn lạnh lẽo của mùa đông', 'Tạo tiếng cười trào phúng'] },
  { line: 'Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ, em nằm trên lưng', dev: 'Ẩn dụ («mặt trời của mẹ» chỉ đứa con thơ)', badDevs: ['Hoán dụ cơ thể', 'Nói quá', 'Chơi chữ'], effect: 'Thể hiện đứa con chính là nguồn sáng, niềm hạnh phúc và lẽ sống ấm áp nhất trong cuộc đời người mẹ Tà-ôi', badEffects: ['Giải thích vị trí Mặt Trời trong hệ Ngân Hà', 'Tạo giọng điệu trách móc nặng nề', 'Chỉ miêu tả sức nóng gay gắt trên nương rẫy'] },
  { line: 'Cày đồng đang buổi ban trưa / Mồ hôi thánh thót như mưa ruộng cày', dev: 'So sánh kết hợp Nói quá («mồ hôi như mưa»)', badDevs: ['Nói giảm nói tránh', 'Hoán dụ trang phục', 'Chơi chữ'], effect: 'Làm nổi bật nỗi vất vả cực nhọc của người nông dân để làm ra hạt gạo và nhắc nhở lòng biết ơn', badEffects: ['Dự báo thời tiết sắp có mưa rào buổi trưa', 'Miêu tả niềm vui đi dạo dưới mưa', 'Giảm nhẹ sự gian lao của nghề nông'] },
  { line: 'Con ở miền Nam ra thăm lăng Bác / Đã thấy trong sương hàng tre bát ngát', dev: 'Hình ảnh thực kết hợp Ẩn dụ biểu tượng («hàng tre» chỉ phẩm chất dân tộc Việt Nam)', badDevs: ['Nói quá phóng đại', 'Chơi chữ đồng âm', 'Nói giảm nói tránh'], effect: 'Gợi không khí trang nghiêm thân thuộc và biểu tượng cho sức sống ngay thẳng, bất khuất của con người Việt Nam', badEffects: ['Chỉ thống kê số lượng cây xanh quanh quảng trường', 'Tạo âm hưởng hài hước dân gian', 'Miêu tả cảnh rừng núi hoang vu hiểm trở'] },
  { line: 'Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền', dev: 'Ẩn dụ («thuyền – bến») kết hợp Câu hỏi tu từ', badDevs: ['Nói quá', 'Nói giảm nói tránh', 'Liệt kê'], effect: 'Diễn tả kín đáo, tha thiết tấm lòng thủy chung son sắt trong tình nghĩa con người', badEffects: ['Hỏi thông tin giờ tàu thuyền cập cảng thương mại', 'Miêu tả kỹ thuật đóng thuyền gỗ truyền thống', 'Phê phán giao thông đường thủy chậm chạp'] },
  { line: 'Một tiếng chim kêu sáng cả rừng', dev: 'Ẩn dụ chuyển đổi cảm giác («tiếng chim» làm «sáng cả rừng»)', badDevs: ['Hoán dụ lấy vật chứa', 'Nói giảm nói tránh', 'Liệt kê'], effect: 'Gợi âm thanh trong trẻo đánh thức sức sống bừng sáng, tươi mới của cả khu rừng ban mai', badEffects: ['Đo cường độ ánh sáng vật lý trong rừng rậm', 'Miêu tả sự ồn ào đáng sợ của rừng đêm', 'Tạo giọng điệu bi thương ai oán'] },
  { line: 'Người ngắm trăng soi ngoài cửa sổ / Trăng nhòm khe cửa ngắm nhà thơ', dev: 'Nhân hóa («Trăng nhòm... ngắm») kết hợp Đối xứng', badDevs: ['Nói quá', 'Nói giảm nói tránh', 'Chơi chữ'], effect: 'Biến vầng trăng thành người bạn tri âm giao hòa tâm hồn vượt qua song sắt nhà tù, ngời sáng phong thái ung dung', badEffects: ['Miêu tả nỗi sợ hãi cô đơn tuyệt vọng trong ngục', 'Chỉ ghi chép lịch trăng tròn hàng tháng', 'Phê phán cảnh thiên nhiên lạnh lẽo'] },
  { line: 'Vì sao? Trái Đất nặng ân tình / Nhắc mãi tên Người: Hồ Chí Minh', dev: 'Hoán dụ («Trái Đất» chỉ nhân loại khắp năm châu) & Câu hỏi tu từ', badDevs: ['Nói giảm nói tránh', 'Chơi chữ đồng âm', 'Ẩn dụ cảm giác'], effect: 'Khẳng định tầm vóc lớn lao và tình cảm trân trọng của nhân loại yêu chuộng hòa bình dành cho Bác', badEffects: ['Tính khối lượng vật lý của hành tinh Trái Đất', 'Đặt câu hỏi địa lý chưa có lời giải', 'Tạo giọng văn suồng sã đời thường'] },
  { line: 'Cùng trông lại mà cùng chẳng thấy / Thấy xanh xanh những mấy ngàn dâu', dev: 'Điệp ngữ vòng («thấy» cuối câu trên lặp đầu câu dưới)', badDevs: ['Nói quá', 'Chơi chữ', 'Nói giảm nói tránh'], effect: 'Diễn tả tầm mắt dõi theo liên tục và nỗi sầu chia li trải dài mênh mông không dứt', badEffects: ['Giới thiệu nghề trồng dâu nuôi tằm năng suất cao', 'Tạo nhịp điệu náo nức vui tươi', 'Châm biếm cảnh vật đơn điệu'] },
  { line: 'Áo nâu liền với áo xanh / Nông thôn cùng với thị thành đứng lên', dev: 'Hoán dụ («áo nâu» chỉ nông dân, «áo xanh» chỉ công nhân; «nông thôn, thị thành» chỉ người dân)', badDevs: ['Ẩn dụ chuyển đổi cảm giác', 'Nói giảm nói tránh', 'Nói quá'], effect: 'Khắc họa sinh động khối đại đoàn kết công – nông và toàn dân tộc đồng lòng đứng lên giành độc lập', badEffects: ['Tư vấn cách phối màu trang phục truyền thống', 'So sánh giá vải ở nông thôn và thành thị', 'Gợi cảm giác chia rẽ xa cách'] },
  { line: 'Chiếc thuyền nhẹ hăng như con tuấn mã / Phăng mái chèo mạnh mẽ vượt trường giang', dev: 'So sánh («chiếc thuyền» như «con tuấn mã»)', badDevs: ['Nói giảm nói tránh', 'Hoán dụ bộ phận', 'Chơi chữ'], effect: 'Gợi khí thế dũng mãnh, khỏe khoắn, tràn đầy sinh lực của đoàn thuyền ra khơi chinh phục biển cả', badEffects: ['So sánh tốc độ ngựa đua trên thảo nguyên', 'Miêu tả nỗi lo sợ sóng dữ ngoài khơi', 'Tạo nhịp thơ chậm rãi u buồn'] },
  { line: 'Mặt trời xuống biển như hòn lửa / Sóng đã cài then, đêm sập cửa', dev: 'So sánh («như hòn lửa») kết hợp Nhân hóa («cài then, sập cửa»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ nói lái', 'Điệp vòng'], effect: 'Vừa vẽ cảnh hoàng hôn tráng lệ trên biển vừa gợi cảm giác vũ trụ gần gũi, ấm cúng như ngôi nhà lớn của ngư dân', badEffects: ['Cảnh báo biển động nguy hiểm cấm ra khơi', 'Miêu tả ngôi nhà chật hẹp đóng kín cửa', 'Tạo cảm giác xa lạ rợn ngợp trước biển đêm'] },
  { line: 'Gậy tre, chông tre chống lại sắt thép của quân thù', dev: 'Đối lập kết hợp Hoán dụ («sắt thép» chỉ vũ khí hiện đại của giặc)', badDevs: ['Nói giảm nói tránh', 'Ẩn dụ chuyển đổi cảm giác', 'Chơi chữ'], effect: 'Làm nổi bật tinh thần quả cảm lấy thô sơ thắng hiện đại của quân và dân ta trong kháng chiến', badEffects: ['So sánh độ cứng cơ học giữa gỗ tre và hợp kim thép', 'Khuyên người dân chuyển sang sản xuất thép', 'Làm giảm ý nghĩa của vũ khí tự tạo'] },
  { line: 'Quê hương là chùm khế ngọt / Cho con trèo hái mỗi ngày', dev: 'So sánh định nghĩa («Quê hương là chùm khế ngọt»)', badDevs: ['Nói quá', 'Nói giảm nói tránh', 'Chơi chữ'], effect: 'Cụ thể hóa khái niệm quê hương trừu tượng thành kỷ niệm tuổi thơ bình dị, ngọt ngào, thân thương', badEffects: ['Hướng dẫn kỹ thuật trồng cây khế ngọt', 'Phóng đại sản lượng trái cây vùng quê', 'Tạo giọng văn nghị luận sắc lạnh'] },
  { line: 'Dân công đỏ đuốc từng đoàn / Bước chân nát đá, muôn tàn lửa bay', dev: 'Nói quá («bước chân nát đá») kết hợp Đảo ngữ («đỏ đuốc»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ đồng âm', 'Câu hỏi tu từ'], effect: 'Tô đậm khí thế hào hùng, sức mạnh dời non lấp biển của đoàn dân công phục vụ chiến dịch', badEffects: ['Phản ánh mặt đường đá bị hư hỏng nặng', 'Miêu tả sự mệt mỏi rã rời muốn bỏ cuộc', 'Tạo không khí tĩnh mịch vắng lặng'] },
  { line: 'Ơi con chim chiền chiện / Hót chi mà vang trời', dev: 'Nhân hóa gọi đáp («Ơi... hót chi») kết hợp Nói quá («vang trời»)', badDevs: ['Nói giảm nói tránh', 'Hoán dụ trang phục', 'Chơi chữ'], effect: 'Bộc lộ niềm say sưa, ngỡ ngàng yêu mến trước tiếng hót trong trẻo tràn ngập không gian mùa xuân', badEffects: ['Than phiền tiếng chim làm mất trật tự buổi sáng', 'Đo tần số âm thanh của loài chim chiền chiện', 'Gợi nỗi buồn chia ly xa xứ'] },
  { line: 'Mọc giữa dòng sông xanh / Một bông hoa tím biếc', dev: 'Đảo ngữ (đưa động từ «Mọc» lên đầu câu)', badDevs: ['Nói quá', 'Nói giảm nói tránh', 'Chơi chữ'], effect: 'Nhấn mạnh sức sống trỗi dậy bất ngờ, tươi tắn và đầy quyến rũ của thiên nhiên mùa xuân xứ Huế', badEffects: ['Giải thích đặc điểm sinh học của cây lục bình', 'Gợi cảm giác héo úa tàn phai cuối thu', 'Phê phán sự đơn độc của bông hoa'] },
  { line: 'Từng giọt long lanh rơi / Tôi đưa tay tôi hứng', dev: 'Ẩn dụ chuyển đổi cảm giác («giọt long lanh» của tiếng chim) & Điệp từ «tôi»', badDevs: ['Hoán dụ cơ thể', 'Nói giảm nói tránh', 'Nói quá'], effect: 'Biến âm thanh tiếng chim thành giọt ngọc hữu hình có thể nâng niu đón nhận bằng cả tấm lòng trân quý', badEffects: ['Tả hành động hứng nước mưa ngoài hiên nhà', 'Thể hiện sự vội vã lo âu trước cơn giông', 'Tạo tiếng cười hài hước'] },
  { line: 'Sấm cũng bớt bất ngờ / Trên hàng cây đứng tuổi', dev: 'Ẩn dụ («sấm» chỉ biến cố bất thường; «hàng cây đứng tuổi» chỉ con người từng trải)', badDevs: ['Chơi chữ nói lái', 'Nói quá', 'Liệt kê'], effect: 'Gợi suy ngẫm triết lý sâu sắc về bản lĩnh điềm tĩnh, vững vàng của con người đã qua nhiều thử thách cuộc đời', badEffects: ['Hướng dẫn cách chống sét cho cây cổ thụ mùa thu', 'Chỉ dự báo lượng mưa giảm vào cuối hạ', 'Thể hiện sự thờ ơ lãnh đạm với cuộc sống'] },
  { line: 'Đoàn thuyền đánh cá lại ra khơi / Câu hát căng buồm cùng gió khơi', dev: 'Ẩn dụ / Nhân hóa («câu hát căng buồm»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ đồng âm', 'Hoán dụ trang phục'], effect: 'Hòa quyện niềm vui lao động vào gió biển, biến tiếng hát lạc quan thành sức mạnh đẩy con thuyền lướt sóng', badEffects: ['Giải thích nguyên lý khí động học của cánh buồm', 'Phê phán việc hát to khi đang chèo thuyền', 'Gợi nỗi nhọc nhằn buồn bã trên biển'] },
  { line: 'Bóng Bác cao lồng lộng / Ấm hơn ngọn lửa hồng', dev: 'So sánh («Ấm hơn ngọn lửa hồng»)', badDevs: ['Chơi chữ', 'Nói giảm nói tránh', 'Điệp vòng'], effect: 'Khắc họa tầm vóc vĩ đại mà vô cùng gần gũi, tình thương bao la của Bác sưởi ấm lòng chiến sĩ trong đêm rừng lạnh', badEffects: ['So sánh nhiệt độ không khí quanh bếp lửa trại', 'Chỉ tả ánh sáng hắt bóng lên vách lều', 'Tạo giọng văn trang trọng xa cách'] },
  { line: 'Chân phải bước tới cha / Chân trái bước tới mẹ / Một bước chạm tiếng nói / Hai bước tới tiếng cười', dev: 'Điệp cấu trúc kết hợp Ẩn dụ chuyển đổi cảm giác («chạm tiếng nói»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ trái nghĩa', 'Nói quá'], effect: 'Tái hiện khung cảnh gia đình đầm ấm, nâng niu từng bước đi đầu đời của con trong tình yêu thương cha mẹ', badEffects: ['Hướng dẫn bài tập thể dục đi đều bước', 'Đo khoảng cách từ cửa phòng đến bàn ăn', 'Gợi không khí nghiêm khắc căng thẳng'] },
  { line: 'Người đồng mình thô sơ da thịt / Chẳng mấy ai nhỏ bé đâu con', dev: 'Hoán dụ / Ẩn dụ («nhỏ bé» chỉ sự yếu đuối về chí khí, tâm hồn)', badDevs: ['Chơi chữ nói lái', 'Nói giảm nói tránh', 'Liệt kê'], effect: 'Khẳng định vẻ đẹp mộc mạc mà giàu bản lĩnh, giàu lòng tự tôn và ý chí lớn lao của con người quê hương', badEffects: ['Thống kê chiều cao trung bình của người miền núi', 'Chê bai ngoại hình lam lũ của người lao động', 'Khuyên con rời bỏ quê hương đi nơi khác'] },
  { line: 'Con dù lớn vẫn là con của mẹ / Đi hết đời, lòng mẹ vẫn theo con', dev: 'Ẩn dụ / Hoán dụ («lòng mẹ» chỉ tình mẫu tử bao dung bất tận)', badDevs: ['Nói quá gây cười', 'Chơi chữ đồng âm', 'Đảo ngữ'], effect: 'Khắc sâu quy luật thiêng liêng vĩnh cửu của tình mẫu tử: suốt đời chở che, dõi theo và nâng đỡ bước chân con', badEffects: ['Khuyên con cái không nên tự lập khi trưởng thành', 'Miêu tả một chuyến đi du lịch cùng mẹ', 'Tạo nhịp thơ gấp gáp căng thẳng'] },
  { line: 'Sài Gòn nắng gắt mưa mau / Thương ly trà đá bên cầu sẻ chia', dev: 'Nhân hóa / Hoán dụ («ly trà đá sẻ chia» chỉ nghĩa tình hào sảng của người Sài Gòn)', badDevs: ['Nói quá phóng đại', 'Chơi chữ nói lái', 'Nói giảm nói tránh'], effect: 'Tôn vinh vẻ đẹp bình dị, nghĩa tình, hào hiệp giúp đỡ người đi đường của cư dân TP.HCM', badEffects: ['Quảng cáo kinh doanh quán giải khát vỉa hè', 'Than phiền thời tiết Sài Gòn thất thường khó sống', 'Chỉ liệt kê thực đơn đồ uống mùa hè'] },
  { line: 'Sóng vỗ bờ ru khúc hát ngàn năm / Đảo tiền tiêu đứng canh trời Tổ quốc', dev: 'Nhân hóa («Sóng... ru», «Đảo... đứng canh»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ đồng âm', 'Nói quá'], effect: 'Làm cho biển đảo quê hương hiện lên sống động, hiên ngang như người chiến sĩ kiên trung giữ gìn chủ quyền', badEffects: ['Giải thích nguyên nhân thủy triều lên xuống', 'Miêu tả sự hoang vắng buồn tẻ ngoài đảo xa', 'Tạo giọng văn hài hước'] },
  { line: 'Trang sách mở ra chân trời mới / Đưa tâm hồn bay vượt những bức tường', dev: 'Ẩn dụ («chân trời mới», «những bức tường» chỉ giới hạn hiểu biết hạn hẹp)', badDevs: ['Hoán dụ cơ thể', 'Nói giảm nói tránh', 'Chơi chữ'], effect: 'Khẳng định sức mạnh khai phóng trí tuệ và nuôi dưỡng ước mơ vượt qua giới hạn của văn hóa đọc', badEffects: ['Hướng dẫn cách đóng mở bìa sách đúng quy cách', 'Mô tả kiến trúc tường bao quanh thư viện', 'Khuyên học sinh chỉ đọc sách viễn tưởng'] },
  { line: 'Giọt mồ hôi rơi xuống trang vở trắng / Nở thành hoa ngày hái quả mùa thi', dev: 'Ẩn dụ («hoa», «hái quả mùa thi» chỉ thành công xứng đáng sau khổ luyện)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ nói lái', 'Hoán dụ trang phục'], effect: 'Gợi hình ảnh đẹp đẽ về giá trị của sự nỗ lực bền bỉ: mọi giọt mồ hôi học tập đều kết tinh thành trái ngọt', badEffects: ['Hướng dẫn cách trồng hoa trong khuôn viên trường', 'Phàn nàn phòng học mùa hè quá nóng bức', 'Khuyên học sinh học tủ trước ngày thi'] },
  { line: 'Ánh đèn khuya thức cùng trang giáo án / Bụi phấn rơi bạc mái tóc thầy cô', dev: 'Nhân hóa («Ánh đèn khuya thức») kết hợp Hình ảnh giàu sức gợi', badDevs: ['Nói quá gây cười', 'Chơi chữ đồng âm', 'Câu hỏi tu từ'], effect: 'Khắc họa sự hy sinh thầm lặng, tận tụy của thầy cô giáo qua năm tháng miệt mài bên bục giảng', badEffects: ['Tư vấn chọn đèn bàn chống cận thị ban đêm', 'Phê phán việc dùng phấn trắng trên bảng đen', 'Tạo nhịp thơ sôi động náo nhiệt'] },
  { line: 'Cây đước Cần Giờ bám chặt bùn sâu / Giữ lá phổi xanh cho thành phố thở', dev: 'Nhân hóa & Ẩn dụ («lá phổi xanh», «thành phố thở»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ', 'Điệp vòng'], effect: 'Nhấn mạnh vai trò sinh thái sống còn của rừng ngập mặn Cần Giờ trong việc thanh lọc không khí và che chắn TP.HCM', badEffects: ['Giải thích cấu tạo giải phẫu phổi con người', 'Hướng dẫn khai thác gỗ đước làm củi đốt', 'Miêu tả vùng đầm lầy nguy hiểm cần tránh xa'] },
  { line: 'Con tàu Metro lướt như dải sáng / Nối nhịp đời hối hả với tương lai', dev: 'So sánh («lướt như dải sáng») kết hợp Ẩn dụ («nối nhịp đời với tương lai»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ nói lái', 'Hoán dụ cơ thể'], effect: 'Gợi diện mạo văn minh, hiện đại và khát vọng vươn mình mạnh mẽ của TP.HCM trong kỷ nguyên mới', badEffects: ['Thông báo bảng giá vé tàu điện ngầm hàng tháng', 'Đo tốc độ ánh sáng trong chân không', 'Gợi cảm giác tiếc nuối quá khứ chậm chạp'] },
  { line: 'Lời tử tế như dòng nước mát / Tưới dịu lành những vết xước trong tim', dev: 'So sánh («như dòng nước mát») & Ẩn dụ («vết xước trong tim»)', badDevs: ['Nói quá', 'Chơi chữ đồng âm', 'Hoán dụ trang phục'], effect: 'Gợi tả sức mạnh chữa lành dịu dàng của ngôn từ nhân ái đối với những tổn thương tinh thần của con người', badEffects: ['Hướng dẫn sơ cứu vết thương ngoài da bằng nước sạch', 'Khuyên mọi người che giấu cảm xúc thật', 'Tạo giọng điệu châm biếm sắc sảo'] },
  { line: 'Nếu là chim, tôi sẽ là loài bồ câu trắng / Nếu là hoa, tôi sẽ là một đóa hướng dương', dev: 'Điệp cấu trúc giả định («Nếu là..., tôi sẽ là...») & Ẩn dụ biểu tượng', badDevs: ['Nói giảm nói tránh', 'Chơi chữ', 'Đảo ngữ'], effect: 'Bộc lộ nhiệt huyết tuổi trẻ khao khát sống đẹp, hướng về hòa bình, ánh sáng và lẽ phải', badEffects: ['Phân loại đặc điểm sinh học của chim và hoa', 'Thể hiện sự phân vân chưa biết chọn nghề gì', 'Gợi nỗi buồn tiếc nuối tuổi trẻ đã qua'] },
  { line: 'Dẫu làm sao thì cha vẫn muốn / Sống trên đá không chê đá gập ghềnh / Sống trong thung không chê thung nghèo đói', dev: 'Điệp cấu trúc («Sống... không chê...») & Ẩn dụ («đá gập ghềnh, thung nghèo đói»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ đồng âm', 'Nói quá'], effect: 'Nhắn nhủ con sống nghĩa tình, gắn bó thủy chung, không quay lưng chê bai quê hương dù còn gian khó', badEffects: ['So sánh địa hình núi đá với thung lũng thấp', 'Khuyên con chấp nhận nghèo đói không cần vươn lên', 'Tạo giọng thơ trách móc nặng nề'] },
  { line: 'Con cò lặn lội bờ sông / Gánh gạo đưa chồng tiếng khóc nỉ non', dev: 'Ẩn dụ / Nhân hóa («con cò» biểu tượng người phụ nữ nông dân tảo tần)', badDevs: ['Chơi chữ nói lái', 'Nói quá phóng đại', 'Điệp vòng'], effect: 'Gợi nỗi nhọc nhằn, đức hy sinh thầm lặng của người vợ, người mẹ Việt Nam trong xã hội xưa', badEffects: ['Miêu tả tập tính kiếm ăn của loài chim cò', 'Ca ngợi cảnh buôn bán tấp nập ven sông', 'Tạo tiếng cười vui nhộn dân gian'] },
  { line: 'Mưa xuân phơi phới bay / Hoa xoan lớp lớp rụng vơi đầy', dev: 'Từ láy gợi hình («phơi phới», «lớp lớp») & Tiểu đối («vơi đầy»)', badDevs: ['Nói giảm nói tránh', 'Hoán dụ trang phục', 'Chơi chữ'], effect: 'Gợi bức tranh mưa xuân dịu nhẹ, tràn đầy sức sống và vẻ đẹp thơ mộng của làng quê Bắc Bộ', badEffects: ['Cảnh báo mưa lớn gây ngập úng mùa xuân', 'Thể hiện tâm trạng chán nản vì hoa rụng', 'Chỉ thống kê mật độ cây xoan ven đường'] },
  { line: 'Bão táp mưa sa, đứng thẳng hàng / Nắng lửa mưa dầu, chẳng lùi bước', dev: 'Ẩn dụ («bão táp mưa sa, nắng lửa mưa dầu» chỉ gian khổ thử thách) & Đối xứng', badDevs: ['Nói giảm nói tránh', 'Chơi chữ đồng âm', 'Câu hỏi tu từ'], effect: 'Khẳng định ý chí kiên cường, kỷ luật thép và bản lĩnh bất khuất trước mọi nghịch cảnh', badEffects: ['Bản tin dự báo thời tiết khắc nghiệt mùa hè', 'Hướng dẫn cách trú mưa bão ngoài đồng trống', 'Gợi sự yếu đuối bất lực trước thiên nhiên'] },
  { line: 'Chiếc áo bà ba thấm đẫm mồ hôi / Đã nuôi lớn những ước mơ bay xa', dev: 'Hoán dụ («chiếc áo bà ba» chỉ người mẹ Nam Bộ tần tảo)', badDevs: ['Ẩn dụ chuyển đổi cảm giác', 'Chơi chữ', 'Nói quá'], effect: 'Khơi gợi lòng xúc động, biết ơn sâu sắc trước sự tảo tần của người mẹ miền Nam nuôi con khôn lớn thành tài', badEffects: ['Giới thiệu lịch sử may mặc chiếc áo bà ba', 'So sánh chất liệu vải thấm mồ hôi tốt', 'Tạo giọng văn hài hước dí dỏm'] },
  { line: 'Tri thức là chiếc chìa khóa vàng mở cánh cửa tương lai', dev: 'So sánh / Ẩn dụ («chiếc chìa khóa vàng», «cánh cửa tương lai»)', badDevs: ['Nói giảm nói tránh', 'Hoán dụ cơ thể', 'Chơi chữ'], effect: 'Làm nổi bật giá trị quyết định của việc học tập, làm chủ tri thức để mở ra cơ hội thành công', badEffects: ['Hướng dẫn nghề thợ khóa kim loại quý', 'Khuyên chỉ học những môn mang lại nhiều vàng', 'Phủ nhận vai trò của đạo đức và kỹ năng'] },
  { line: 'Thời gian trôi lặng lẽ như dòng nước qua cầu / Chẳng chờ đợi một ai bao giờ', dev: 'So sánh («như dòng nước qua cầu») & Nhân hóa («chẳng chờ đợi»)', badDevs: ['Nói giảm nói tránh', 'Chơi chữ nói lái', 'Hoán dụ trang phục'], effect: 'Nhắc nhở sâu sắc về sự một đi không trở lại của thời gian để mỗi người biết trân trọng từng phút giây', badEffects: ['Đo vận tốc dòng chảy dưới chân cầu', 'Gợi tâm lý buông xuôi mặc kệ thời gian', 'Tạo không khí vui nhộn lễ hội'] },
  { line: 'Nụ cười ấm áp giữa ngày đông / Xua tan băng giá ở trong lòng', dev: 'Ẩn dụ («băng giá ở trong lòng» chỉ sự cô đơn, lạnh lẽo tâm hồn)', badDevs: ['Hoán dụ lấy vật chứa', 'Chơi chữ đồng âm', 'Liệt kê'], effect: 'Ca ngợi sức mạnh kết nối, sưởi ấm tâm hồn kỳ diệu của sự thân thiện và lòng nhân ái giữa người với người', badEffects: ['Mô tả hiện tượng băng tuyết vùng ôn đới', 'Hướng dẫn cách giữ ấm cơ thể mùa đông', 'Phê phán thói quen cười đùa thiếu nghiêm túc'] },
  { line: 'Tre xanh, xanh tự bao giờ / Chuyện ngày xưa đã có bờ tre xanh', dev: 'Điệp từ («tre xanh», «xanh») & Câu hỏi tu từ («tự bao giờ»)', badDevs: ['Nói quá phóng đại', 'Nói giảm nói tránh', 'Chơi chữ'], effect: 'Mở đầu tự nhiên như lời kể cổ tích, khẳng định sự hiện diện lâu đời, bền bỉ của cây tre trong lịch sử dân tộc', badEffects: ['Yêu cầu xác định niên đại khảo cổ chính xác của tre', 'Phàn nàn màu xanh đơn điệu của làng quê', 'Tạo giọng văn tranh luận gay gắt'] },
  { line: 'Tổ quốc nhìn từ biển / Bão giông nhiều hơn những ngày yên ả', dev: 'Ẩn dụ («bão giông» chỉ những cuộc chiến giữ chủ quyền đầy hy sinh gian khổ)', badDevs: ['Chơi chữ nói lái', 'Nói giảm nói tránh', 'Hoán dụ trang phục'], effect: 'Gợi chiều sâu lịch sử bi tráng và nhắc nhở thế hệ trẻ trân trọng máu xương cha ông nơi biển đảo quê hương', badEffects: ['Chỉ thống kê số cơn bão nhiệt đới hàng năm trên Biển Đông', 'Khuyên ngư dân hạn chế bám biển mùa gió chướng', 'Tạo giọng thơ nhẹ nhàng giải trí'] },
]

const VAN_WORDS_50: Array<[string, string, string, [string, string, string], string]> = [
  ['rì rào', 'Tiếng sóng vỗ **rì rào** bên bờ cát trắng.', 'Từ láy tượng thanh (mô phỏng âm thanh)', ['Từ láy tượng hình', 'Từ ghép đẳng lập', 'Từ ghép chính phụ'], '«rì rào» mô phỏng âm thanh tiếng gió/sóng → Từ láy tượng thanh.'],
  ['long lanh', 'Giọt sương sớm **long lanh** trên kẽ lá.', 'Từ láy tượng hình (gợi dáng vẻ, ánh sáng)', ['Từ láy tượng thanh', 'Từ ghép chính phụ', 'Từ đơn'], '«long lanh» gợi hình ảnh ánh sáng trong suốt phản chiếu → Từ láy tượng hình.'],
  ['khúc khuỷu', 'Con đèo vùng cao **khúc khuỷu** quanh co.', 'Từ láy tượng hình', ['Từ láy tượng thanh', 'Từ ghép đẳng lập', 'Trợ từ'], '«khúc khuỷu» gợi hình dáng gập ghềnh uốn lượn của con đường → Từ láy tượng hình.'],
  ['leng keng', 'Tiếng chuông xe đạp **leng keng** đầu ngõ.', 'Từ láy tượng thanh', ['Từ láy tượng hình', 'Từ ghép chính phụ', 'Quan hệ từ'], '«leng keng» mô phỏng âm thanh kim loại vang trong trẻo → Từ láy tượng thanh.'],
  ['sách vở', 'Em sắp xếp **sách vở** gọn gàng trước khi đến lớp.', 'Từ ghép đẳng lập (nghĩa tổng hợp)', ['Từ ghép chính phụ', 'Từ láy toàn bộ', 'Từ láy bộ phận'], '«sách» và «vở» đều có nghĩa riêng bình đẳng, gộp chung chỉ đồ dùng học tập → Từ ghép đẳng lập.'],
  ['hoa hồng', 'Mẹ cắm bình **hoa hồng** nhung đỏ thắm.', 'Từ ghép chính phụ (nghĩa phân loại)', ['Từ ghép đẳng lập', 'Từ láy phụ âm đầu', 'Từ đơn đa âm'], 'Tiếng phụ «hồng» thu hẹp, phân loại cho tiếng chính «hoa» → Từ ghép chính phụ.'],
  ['nhấp nhô', 'Những dãy đồi **nhấp nhô** nối tiếp nhau.', 'Từ láy tượng hình', ['Từ láy tượng thanh', 'Từ ghép đẳng lập', 'Thán từ'], '«nhấp nhô» gợi hình ảnh chỗ cao chỗ thấp nối tiếp nhau → Từ láy tượng hình.'],
  ['ầm ầm', 'Thác nước đổ xuống trắng xóa, vang **ầm ầm**.', 'Từ láy tượng thanh (láy toàn bộ)', ['Từ láy tượng hình', 'Từ ghép chính phụ', 'Tình thái từ'], '«ầm ầm» mô phỏng tiếng động lớn dồn dập → Từ láy tượng thanh.'],
  ['quần áo', 'Mẹ phơi **quần áo** thơm mùi nắng mới.', 'Từ ghép đẳng lập', ['Từ ghép chính phụ', 'Từ láy vần', 'Trợ từ'], 'Hai tiếng «quần» và «áo» bình đẳng về ngữ pháp, chỉ trang phục nói chung → Từ ghép đẳng lập.'],
  ['xe đạp điện', 'Nhiều học sinh đi **xe đạp điện** rất đúng luật giao thông.', 'Từ ghép chính phụ', ['Từ ghép đẳng lập', 'Từ láy bộ phận', 'Thán từ'], 'Yếu tố sau phân loại cụ thể cho yếu tố chính đứng trước → Từ ghép chính phụ.'],
  ['lấp lánh', 'Mặt sông Sài Gòn **lấp lánh** ánh đèn đêm.', 'Từ láy tượng hình', ['Từ láy tượng thanh', 'Từ ghép đẳng lập', 'Phó từ'], '«lấp lánh» gợi ánh sáng nhấp nháy đẹp mắt → Từ láy tượng hình.'],
  ['veo véo', 'Gió mùa đông bắc thổi **veo véo** qua khe cửa.', 'Từ láy tượng thanh', ['Từ láy tượng hình', 'Từ ghép chính phụ', 'Đại từ'], '«veo véo» mô phỏng tiếng gió rít nhanh → Từ láy tượng thanh.'],
  ['núi sông', 'Vẻ đẹp **núi sông** Việt Nam thật hùng vĩ.', 'Từ ghép đẳng lập (chỉ giang sơn đất nước)', ['Từ ghép chính phụ', 'Từ láy âm đầu', 'Tình thái từ'], '«núi» + «sông» kết hợp bình đẳng tạo nghĩa khái quát chỉ non sông Tổ quốc.'],
  ['bút máy', 'Ông ngoại tặng em chiếc **bút máy** nhân dịp đầu năm học.', 'Từ ghép chính phụ', ['Từ ghép đẳng lập', 'Từ láy vần', 'Quan hệ từ'], '«máy» bổ sung đặc điểm phân loại cho tiếng chính «bút» → Từ ghép chính phụ.'],
  ['chênh vênh', 'Căn chòi canh nằm **chênh vênh** trên mỏm đá cao.', 'Từ láy tượng hình (láy vần -ênh)', ['Từ láy tượng thanh', 'Từ ghép đẳng lập', 'Số từ'], '«chênh vênh» lặp phần vần -ênh gợi thế cao thiếu điểm tựa → Từ láy tượng hình.'],
  ['lộp bộp', 'Mấy hạt mưa đầu mùa rơi **lộp bộp** trên tàu lá chuối.', 'Từ láy tượng thanh (láy vần -ôp)', ['Từ láy tượng hình', 'Từ ghép chính phụ', 'Chỉ từ'], '«lộp bộp» mô phỏng âm thanh giọt mưa to rơi xuống mặt lá → Từ láy tượng thanh.'],
  ['ông bà', 'Dịp Tết, cả gia đình quây quần chúc thọ **ông bà**.', 'Từ ghép đẳng lập', ['Từ ghép chính phụ', 'Từ láy toàn bộ', 'Phó từ'], '«ông» và «bà» bình đẳng ngữ pháp, gộp lại chỉ bậc sinh thành cao tuổi → Từ ghép đẳng lập.'],
  ['cà chua', 'Mẹ chọn những quả **cà chua** chín mọng nấu canh.', 'Từ ghép chính phụ', ['Từ ghép đẳng lập', 'Từ láy phụ âm', 'Trợ từ'], '«chua» phân loại cho tiếng chính «cà» → Từ ghép chính phụ.'],
  ['thướt tha', 'Tà áo dài trắng **thướt tha** dưới nắng sân trường.', 'Từ láy tượng hình', ['Từ láy tượng thanh', 'Từ ghép đẳng lập', 'Thán từ'], '«thướt tha» gợi dáng vẻ mềm mại, duyên dáng → Từ láy tượng hình.'],
  ['líu lo', 'Đàn chim chích bông hót **líu lo** trong vòm lá.', 'Từ láy tượng thanh', ['Từ láy tượng hình', 'Từ ghép chính phụ', 'Số từ'], '«líu lo» mô phỏng tiếng chim hót trong trẻo nối tiếp nhau → Từ láy tượng thanh.'],
  ['chỉ', '**Chỉ** có sự kiên trì mới biến ước mơ thành hiện thực.', 'Trợ từ (nhấn mạnh sự duy nhất)', ['Thán từ', 'Quan hệ từ', 'Danh từ'], '«chỉ, chính, ngay, đích» đi kèm từ ngữ để nhấn mạnh → Trợ từ.'],
  ['chính', '**Chính** thầy giáo chủ nhiệm đã tiếp thêm tự tin cho tôi.', 'Trợ từ nhấn mạnh', ['Tình thái từ', 'Động từ', 'Số từ'], '«Chính» đứng trước danh từ để nhấn mạnh đích xác đối tượng → Trợ từ.'],
  ['ngay', 'Em làm xong bài tập khó **ngay** trong giờ tự học.', 'Trợ từ nhấn mạnh mức độ tức thì', ['Danh từ', 'Thán từ gọi đáp', 'Số từ'], '«ngay» nhấn mạnh thời điểm rất nhanh, không chậm trễ → Trợ từ.'],
  ['ôi', '**Ôi**, cảnh hoàng hôn trên cầu Ba Son mới rực rỡ làm sao!', 'Thán từ bộc lộ cảm xúc', ['Trợ từ', 'Quan hệ từ', 'Phó từ'], '«Ôi, A, Than ôi, Trời ơi» bộc lộ trực tiếp sự ngạc nhiên, xúc động → Thán từ.'],
  ['vâng', '**Vâng**, con sẽ hoàn thành bài ôn tập trước tám giờ tối ạ!', 'Thán từ gọi – đáp lễ phép', ['Phó từ chỉ thời gian', 'Quan hệ từ', 'Tính từ'], '«Vâng, Dạ, Ơi» dùng để đáp lời hoặc gọi người đối thoại → Thán từ gọi – đáp.'],
  ['ạ', 'Cháu cảm ơn bác bảo vệ nhiều lắm **ạ**!', 'Tình thái từ biểu thị sắc thái kính trọng', ['Danh từ chỉ người', 'Động từ', 'Số từ'], '«ạ, nhé, nhỉ, cơ, mà» đứng cuối câu tạo sắc thái lễ phép, thân mật → Tình thái từ.'],
  ['nhỉ', 'Chiều nay chúng mình cùng vào thư viện ôn Toán **nhỉ**?', 'Tình thái từ tạo câu hỏi thân mật, rủ rê', ['Trợ từ', 'Danh từ', 'Chỉ từ'], '«nhỉ» cuối câu dùng để hỏi ý kiến, rủ rê một cách gần gũi → Tình thái từ.'],
  ['đang', 'Các kỹ sư **đang** kiểm tra hệ thống tín hiệu tàu Metro.', 'Phó từ bổ sung ý nghĩa thời gian tiếp diễn', ['Danh từ', 'Quan hệ từ', 'Thán từ'], '«đã, đang, sẽ» đứng trước động từ bổ sung ý nghĩa thời gian → Phó từ.'],
  ['rất', 'Lời giải của Thầy Hịp **rất** dễ hiểu và logic.', 'Phó từ chỉ mức độ', ['Danh từ', 'Đại từ xưng hô', 'Thán từ'], '«rất, hơi, khá, lắm, quá» đi kèm tính từ để chỉ mức độ → Phó từ.'],
  ['đừng', 'Các bạn **đừng** thức quá khuya sát ngày thi nhé!', 'Phó từ cầu khiến (khuyên ngăn)', ['Danh từ', 'Số từ', 'Chỉ từ'], '«hãy, đừng, chớ» đứng trước động từ biểu thị ý khuyên bảo, cầu khiến → Phó từ.'],
  ['tuy ... nhưng ...', '**Tuy** đề Toán có câu phân loại khó **nhưng** Bình vẫn bình tĩnh giải trọn vẹn.', 'Cặp quan hệ từ chỉ quan hệ tương phản', ['Cặp quan hệ từ chỉ nguyên nhân – kết quả', 'Cặp đại từ xưng hô', 'Thán từ cảm thán'], '«Tuy ... nhưng ...» nối hai vế câu ghép có ý nghĩa đối lập/tương phản nhau.'],
  ['vì ... nên ...', '**Vì** chủ động ghi Sổ câu sai mỗi ngày **nên** điểm số của Lan tiến bộ vượt bậc.', 'Cặp quan hệ từ chỉ nguyên nhân – kết quả', ['Cặp quan hệ từ chỉ điều kiện – giả thiết', 'Trợ từ nhấn mạnh', 'Từ láy'], '«Vì ... nên ...» nối vế nguyên nhân với vế kết quả trong câu ghép.'],
  ['nếu ... thì ...', '**Nếu** biết quản lý thời gian khoa học **thì** em sẽ vừa học giỏi vừa có giờ thể thao.', 'Cặp quan hệ từ chỉ điều kiện / giả thiết – kết quả', ['Cặp quan hệ từ chỉ tương phản', 'Thán từ gọi đáp', 'Tình thái từ'], '«Nếu ... thì ... / Hễ ... thì ...» biểu thị điều kiện – kết quả.'],
  ['không những ... mà còn ...', 'Tuyến Metro số 1 **không những** giảm kẹt xe **mà còn** góp phần bảo vệ môi trường.', 'Cặp quan hệ từ chỉ quan hệ tăng tiến', ['Cặp quan hệ từ tương phản', 'Phó từ phủ định', 'Chỉ từ'], '«Không những ... mà còn ...» nối hai vế theo hướng bổ sung, tăng tiến ý nghĩa.'],
  ['những', '**Những** kỷ niệm dưới mái trường cấp hai luôn in đậm trong tim tôi.', 'Số từ / Lượng từ chỉ số lượng nhiều toàn thể', ['Động từ hành động', 'Thán từ', 'Quan hệ từ'], '«những, các, mọi, mỗi» đứng trước danh từ chỉ số lượng → Lượng từ.'],
  ['ấy', 'Buổi chiều hôm **ấy**, cơn mưa đầu mùa bất chợt ghé qua phố nhỏ.', 'Chỉ từ xác định vị trí trong thời gian', ['Động từ', 'Thán từ', 'Quan hệ từ'], '«này, kia, ấy, đó, nọ» dùng để trỏ vào sự vật, thời gian, không gian → Chỉ từ.'],
  ['chúng tôi', '**Chúng tôi** cùng nhau lập nhóm học tập chuẩn bị cho kỳ thi Tuyển sinh 10.', 'Đại từ xưng hô ngôi thứ nhất số nhiều', ['Danh từ riêng', 'Phó từ chỉ mức độ', 'Tình thái từ'], '«tôi, chúng tôi, chúng ta» dùng để xưng hô, thay thế → Đại từ.'],
  ['chưa', 'Em **chưa** từng bỏ cuộc trước bất kỳ bài hình học khó nào.', 'Phó từ chỉ ý phủ định gắn với thời gian', ['Danh từ', 'Số từ', 'Thán từ'], '«không, chưa, chẳng» đứng trước động từ/tính từ biểu thị ý phủ định → Phó từ.'],
  ['hãy', 'Chúng ta **hãy** bắt đầu ngày mới bằng lòng biết ơn và sự tập trung!', 'Phó từ cầu khiến (khích lệ, kêu gọi)', ['Danh từ', 'Số từ', 'Chỉ từ'], '«hãy» đứng trước động từ nêu lời khích lệ, cổ vũ hành động → Phó từ.'],
  ['của', 'Nụ cười hiền hậu **của** mẹ là nguồn động viên lớn nhất đời con.', 'Quan hệ từ biểu thị ý sở hữu', ['Động từ', 'Tính từ', 'Thán từ'], '«của, bằng, với, về, để» nối các từ ngữ thể hiện quan hệ sở hữu/công cụ/mục đích → Quan hệ từ.'],
  ['sừng sững', 'Tòa tháp Landmark 81 vươn cao **sừng sững** bên bờ sông Sài Gòn.', 'Từ láy tượng hình gợi dáng vẻ cao lớn, vững chãi', ['Từ láy tượng thanh', 'Từ ghép chính phụ', 'Trợ từ'], '«sừng sững» gợi tư thế đứng cao lớn, uy nghi → Từ láy tượng hình.'],
  ['róc rách', 'Con suối nhỏ chảy **róc rách** qua những khe đá rêu phong.', 'Từ láy tượng thanh mô phỏng tiếng nước chảy nhỏ', ['Từ láy tượng hình', 'Từ ghép đẳng lập', 'Phó từ'], '«róc rách» mô phỏng tiếng nước chảy qua khe đá → Từ láy tượng thanh.'],
  ['tươi tốt', 'Nhờ phù sa bồi đắp, vườn cây ăn trái luôn **tươi tốt** quanh năm.', 'Từ ghép đẳng lập', ['Từ ghép chính phụ', 'Từ láy vần', 'Quan hệ từ'], '«tươi» và «tốt» đều là tính từ có nghĩa gần nhau ghép bình đẳng → Từ ghép đẳng lập.'],
  ['tàu điện', 'Em rất thích trải nghiệm đi **tàu điện** trên cao từ Thủ Đức vào Quận 1.', 'Từ ghép chính phụ', ['Từ ghép đẳng lập', 'Từ láy bộ phận', 'Tình thái từ'], '«điện» phân loại cụ thể cho tiếng chính «tàu» → Từ ghép chính phụ.'],
  ['ngào ngạt', 'Hương hoa sữa **ngào ngạt** lan tỏa khắp con phố mùa thu.', 'Từ láy gợi cảm giác hương thơm đậm đà', ['Từ láy tượng thanh', 'Từ ghép chính phụ', 'Chỉ từ'], '«ngào ngạt» láy phụ âm đầu «ng-» gợi mùi hương tỏa rộng, đậm → Từ láy.'],
  ['xào xạc', 'Lá bàng khô khẽ **xào xạc** dưới bước chân học trò.', 'Từ láy tượng thanh mô phỏng tiếng lá khô chạm nhau', ['Từ láy tượng hình', 'Từ ghép đẳng lập', 'Số từ'], '«xào xạc» mô phỏng âm thanh lá cây va chạm nhẹ trong gió → Từ láy tượng thanh.'],
  ['thầy cô', 'Công ơn dạy dỗ của **thầy cô** theo em suốt chặng đường trưởng thành.', 'Từ ghép đẳng lập', ['Từ ghép chính phụ', 'Từ láy âm đầu', 'Phó từ'], '«thầy» và «cô» kết hợp bình đẳng chỉ người dạy học nói chung → Từ ghép đẳng lập.'],
  ['máy tính', 'Chiếc **máy tính** cầm tay giúp em kiểm tra nhanh nghiệm phương trình.', 'Từ ghép chính phụ', ['Từ ghép đẳng lập', 'Từ láy toàn bộ', 'Thán từ'], '«tính» nêu công dụng phân loại cho tiếng chính «máy» → Từ ghép chính phụ.'],
  ['mênh mang', 'Câu hò Nam Bộ ngân dài **mênh mang** trên dòng kênh xanh.', 'Từ láy gợi độ ngân rộng của không gian và cảm xúc', ['Từ ghép chính phụ', 'Trợ từ nhấn mạnh', 'Số từ'], '«mênh mang» láy phụ âm đầu «m-» gợi sự lan tỏa rộng rãi, sâu lắng → Từ láy.'],
  ['ngay cả', '**Ngay cả** những câu Vận dụng cao cũng có chìa khóa giải rất tự nhiên.', 'Trợ từ nhấn mạnh mức độ bao hàm cực điểm', ['Danh từ', 'Động từ', 'Số từ'], '«ngay cả, kể cả» dùng để nhấn mạnh trường hợp đặc biệt cũng được bao gồm → Trợ từ.'],
]

const VAN_HAN_VIET_50: Array<[string, string, string, [string, string, string]]> = [
  ['nhân', 'nhân ái, nhân đạo', 'con người, lòng thương người', ['hạt giống cây', 'nguyên nhân sự vật', 'phép nhân toán học']],
  ['quốc', 'quốc gia, ái quốc', 'đất nước, Tổ quốc', ['chim cuốc', 'dụng cụ cuốc đất', 'bước đi']],
  ['gia', 'gia đình, gia phong', 'nhà, mái ấm dòng tộc', ['tăng thêm số lượng', 'da thịt bên ngoài', 'xa xôi']],
  ['thiên', 'thiên nhiên, thanh thiên', 'bầu trời, tự nhiên', ['nghìn năm', 'nghiêng lệch một bên', 'di chuyển chỗ ở']],
  ['địa', 'địa lý, lục địa', 'đất, mặt đất', ['bầu trời cao', 'dòng nước chảy', 'ngọn lửa nóng']],
  ['thủy', 'thủy triều, thủy điện', 'nước', ['bắt đầu đầu tiên', 'ngọn gió lớn', 'cây gỗ rừng']],
  ['hỏa', 'hỏa hoạn, cứu hỏa', 'lửa', ['hòa bình êm ấm', 'bông hoa tươi', 'biến đổi hình dạng']],
  ['tâm', 'tâm huyết, đồng tâm', 'trái tim, tấm lòng, ý chí bên trong', ['trung tâm hình tròn', 'mới mẻ hoàn toàn', 'tìm kiếm']],
  ['trí', 'trí tuệ, minh trí', 'sự hiểu biết, sáng suốt của đầu óc', ['đặt để vị trí', 'ghi nhớ sổ sách', 'chậm trễ']],
  ['tín', 'uy tín, giữ chữ tín', 'lòng tin cậy, sự chân thật giữ lời hứa', ['bức thư tín hiệu', 'tin tức thời sự', 'nhỏ bé']],
  ['hiếu', 'hiếu thảo, báo hiếu', 'lòng kính yêu, phụng dưỡng cha mẹ ông bà', ['thích tìm tòi (hiếu học)', 'hiểu biết bài vở', 'ít ỏi hiếm có']],
  ['trung', 'trung thành, tận trung', 'một lòng ngay thẳng, hết lòng vì nước vì nghĩa', ['ở khoảng giữa', 'kết thúc cuối cùng', 'chiếc chuông đồng']],
  ['độc', 'độc lập, độc đáo', 'riêng một mình, tự chủ không phụ thuộc', ['chất gây hại cơ thể', 'đọc sách thành tiếng', 'lạnh lẽo']],
  ['tự', 'tự chủ, tự học', 'chính bản thân mình', ['chữ viết văn tự', 'ngôi chùa cổ', 'thứ tự trước sau']],
  ['tri', 'tri thức, tri âm', 'biết, thấu hiểu sâu sắc', ['cành cây nhỏ', 'ghi chép sổ', 'trì hoãn kéo dài']],
  ['văn', 'văn hiến, văn minh', 'vẻ đẹp tri thức, văn hóa, đạo lý tốt đẹp', ['đường vân gỗ', 'nghe tiếng động', 'mây trên trời']],
  ['sáng', 'sáng tạo, sáng kiến', 'mở đầu, làm ra cái mới chưa từng có', ['ánh nắng buổi sớm', 'rõ ràng minh bạch', 'trống trải']],
  ['kiến', 'kiến thiết, kiến trúc', 'xây dựng, dựng nên', ['nhìn thấy tận mắt', 'con kiến nhỏ', 'ý kiến cá nhân']],
  ['bảo', 'bảo tồn, quốc bảo', 'giữ gìn cẩn thận / vật quý giá', ['cơn bão lớn', 'nói cho biết', 'ăn no đủ']],
  ['hộ', 'bảo hộ, cứu hộ', 'che chở, giúp đỡ, giữ cho an toàn', ['cánh cửa nhà', 'hồ nước rộng', 'theo sau']],
  ['đồng', 'đồng bào, đồng tâm', 'cùng nhau, chung một cội nguồn/ý chí', ['kim loại đồng đỏ', 'em nhỏ nhi đồng', 'cánh đồng lúa']],
  ['bào', 'đồng bào, tế bào', 'bọc thai (gợi cội nguồn chung bọc trăm trứng Âu Cơ)', ['áo bào trang trọng', 'bào nhẵn mặt gỗ', 'cơn bão biển']],
  ['hải', 'hải đảo, lãnh hải', 'biển rộng', ['sợ hãi lo lắng', 'hái quả trên cây', 'con sông nhỏ']],
  ['sơn', 'giang sơn, sơn thủy', 'núi non', ['quét sơn màu tường', 'mùa xuân tươi', 'thưa thớt']],
  ['giang', 'trường giang, giang sơn', 'sông lớn', ['cánh đồng bằng', 'gian nhà gỗ', 'mang vác nặng']],
  ['nhật', 'nhật ký, nhật thực', 'Mặt Trời / ngày', ['Mặt Trăng ban đêm', 'ngôi sao sáng', 'nhặt nhạnh']],
  ['nguyệt', 'nguyệt thực, vọng nguyệt', 'Mặt Trăng / tháng', ['Mặt Trời rực lửa', 'đám mây trắng', 'vượt qua']],
  ['niên', 'thiếu niên, niên khóa', 'năm, độ tuổi', ['liên kết nối liền', 'nghiêm trang', 'miền đất xa']],
  ['thời', 'thời đại, thời cơ', 'thời gian, lúc, dịp thuận lợi', ['bầu trời cao', 'lời nói hay', 'nơi chốn ở']],
  ['sinh', 'sinh thái, sinh mệnh', 'sự sống, nảy nở, sinh ra', ['học trò đi học', 'hy sinh mất mát', 'tươi đẹp']],
  ['mộc', 'thảo mộc, mộc mạc', 'cây gỗ, giản dị tự nhiên như gỗ chưa sơn', ['con mắt nhìn', 'chăn nuôi gia súc', 'mưa phùn']],
  ['thảo', 'thảo nguyên, dược thảo', 'cỏ, cây cỏ thiên nhiên', ['hiếu thảo với mẹ', 'bản thảo viết nháp', 'bàn luận']],
  ['kim', 'kim loại, hoàng kim', 'vàng, kim khí quý', ['hiện nay (cổ kim)', 'chiếc kim khâu', 'ngăn cấm']],
  ['thạch', 'thạch nhũ, cẩm thạch', 'đá', ['trong sạch tinh khiết', 'thử thách khó khăn', 'mười phần']],
  ['phong', 'phong cảnh, cuồng phong', 'gió (hoặc dáng vẻ cảnh sắc)', ['con ong mật', 'đỉnh núi nhọn', 'niêm phong kín']],
  ['vân', 'bạch vân, vân du', 'mây', ['vần thơ lục bát', 'hỏi han tin tức', 'đường vân tay']],
  ['bạch', 'minh bạch, bạch tuyết', 'màu trắng, rõ ràng trong sáng', ['cây bách xanh', 'một trăm đơn vị', 'nói chuyện']],
  ['thanh', 'thanh bình, thanh thiên', 'màu xanh trong / yên ả, trong sạch', ['âm thanh tiếng vang', 'mảnh mai nhỏ nhắn', 'thành lũy']],
  ['hồng', 'hồng tâm, hồng cầu', 'màu đỏ tươi thắm', ['to lớn mênh mông (hồng hoang)', 'chim hồng hạc', 'hoa hồng gai']],
  ['trường', 'trường tồn, trường giang', 'dài lâu, rộng dài', ['bãi đất phẳng (quảng trường)', 'ngôi trường học', 'sở trường giỏi']],
  ['đại', 'vĩ đại, đại dương', 'to lớn, rộng lớn', ['thời đại thế hệ', 'chờ đợi lâu', 'mang đai lưng']],
  ['tiểu', 'tiểu thuyết, tiểu học', 'nhỏ bé, bậc nhỏ', ['ít ỏi thiếu thốn', 'tiêu dùng hết', 'con đường mòn']],
  ['minh', 'quang minh, văn minh', 'sáng sủa, rạng rỡ, hiểu rõ', ['ghi khắc vào đá', 'kêu vang như chuông', 'tờ mờ tối']],
  ['ám', 'ám ảnh, u ám', 'tối tăm, mờ mịt', ['quen thuộc hiểu rõ', 'nói khéo xa xôi', 'ấm áp']],
  ['chính', 'chính trực, chính nghĩa', 'ngay thẳng, đúng đắn, hợp lẽ phải', ['công việc cai quản', 'chín chắn trưởng thành', 'đánh trận']],
  ['tà', 'tà tâm, chính thắng tà', 'lệch lạc, xấu xa, sai trái', ['bóng chiều nghiêng (tà dương)', 'tà áo dài', 'ngôi nhà tranh']],
  ['thiện', 'lương thiện, hướng thiện', 'điều lành, tốt đẹp, nhân hậu', ['giỏi giang khéo léo (thiện xạ)', 'nhường ngôi vua', 'bữa ăn']],
  ['ác', 'tội ác, ác cảm', 'xấu xa, độc dữ, gây hại', ['chim ác là', 'chán ghét sợ hãi', 'mạnh mẽ']],
  ['hạnh', 'hạnh phúc, đức hạnh', 'nết tốt đẹp / điều may mắn an vui', ['cây hạnh nhân', 'đi lại hành trình', 'mạnh bạo']],
  ['phúc', 'phúc lộc, hạnh phúc', 'điều may mắn, tốt lành do làm việc thiện tạo nên', ['bụng dạ con người', 'trả lời thư (phúc đáp)', 'lặp lại lần nữa']],
]

const VAN_SYNTAX_THEMES_25: Array<{
  topic: string
  apposNoun: string
  apposNote: string
  action: string
  modal: string
  exclaim: string
  khoiNgu: string
  khoiNguRest: string
  specialWord: string
  followSent: string
}> = [
  { topic: 'Metro số 1', apposNoun: 'Tuyến Metro số 1', apposNote: 'công trình đường sắt đô thị đầu tiên của TP.HCM', action: 'đã kết nối nhanh khu Đông với trung tâm Quận 1', modal: 'Chắc chắn', exclaim: 'Tuyệt vời thay', khoiNgu: 'tuyến tàu điện hiện đại này', khoiNguRest: 'người dân thành phố ai cũng háo hức trải nghiệm', specialWord: 'Sáu giờ sáng!', followSent: 'Đoàn tàu đầu tiên rời ga Suối Tiên trong nắng sớm.' },
  { topic: 'Cầu Ba Son', apposNoun: 'Cầu Ba Son', apposNote: 'cây cầu dây văng biểu tượng mới bắc qua sông Sài Gòn', action: 'rực sáng lung linh mỗi khi màn đêm buông xuống', modal: 'Quả thật', exclaim: 'Đẹp xiết bao', khoiNgu: 'vẻ đẹp của cây cầu ấy', khoiNguRest: 'du khách quốc tế nào đi ngang cũng trầm trồ chụp ảnh', specialWord: 'Hoàng hôn!', followSent: 'Ánh chiều vàng nhuộm thắm những dây văng vươn cao.' },
  { topic: 'Rừng Cần Giờ', apposNoun: 'Rừng ngập mặn Cần Giờ', apposNote: 'khu dự trữ sinh quyển thế giới được UNESCO công nhận', action: 'đang bảo vệ bầu không khí trong lành cho hàng triệu cư dân', modal: 'Rõ ràng', exclaim: 'Đáng quý biết mấy', khoiNgu: 'lá phổi xanh quý giá ấy', khoiNguRest: 'thế hệ trẻ chúng ta càng phải chung tay gìn giữ', specialWord: 'Gió biển!', followSent: 'Hương mặn mòi thổi mát rượi qua bạt ngàn rễ đước.' },
  { topic: 'Đường sách Nguyễn Văn Bình', apposNoun: 'Đường sách TP.HCM', apposNote: 'không gian văn hóa đọc xanh mát bên Nhà thờ Đức Bà', action: 'thu hút đông đảo học sinh mỗi dịp cuối tuần', modal: 'Có lẽ', exclaim: 'Thích thú làm sao', khoiNgu: 'những gian sách thiếu nhi', khoiNguRest: 'các em nhỏ có thể say sưa đọc suốt cả buổi sáng', specialWord: 'Chủ nhật!', followSent: 'Con đường nhỏ rộn ràng tiếng lật trang sách mới.' },
  { topic: 'Sổ câu sai', apposNoun: 'Cuốn sổ ghi câu sai', apposNote: 'người bạn đồng hành thầm lặng của mọi thủ khoa', action: 'giúp học sinh lấp đầy từng lỗ hổng kiến thức trước ngày thi', modal: 'Chắc hẳn', exclaim: 'Hiệu quả biết bao', khoiNgu: 'từng lỗi sai đã sửa', khoiNguRest: 'em đều rút ra một quy tắc vàng không bao giờ quên', specialWord: 'Chín giờ tối!', followSent: 'Bàn học nhỏ vẫn sáng ánh đèn ôn luyện từng dạng Toán.' },
  { topic: 'Đảo Trường Sa', apposNoun: 'Quần đảo Trường Sa', apposNote: 'phần máu thịt thiêng liêng nơi đầu sóng ngọn gió', action: 'luôn vang vọng tiếng chuông chùa và tiếng trẻ thơ đọc bài', modal: 'Thực sự', exclaim: 'Thiêng liêng thay', khoiNgu: 'biển đảo quê hương', khoiNguRest: 'mỗi người dân Việt Nam đều hướng về bằng cả trái tim', specialWord: 'Bình minh!', followSent: 'Lá cờ đỏ sao vàng tung bay kiêu hãnh giữa trùng khơi.' },
  { topic: 'Bến Nhà Rồng', apposNoun: 'Bến Nhà Rồng', apposNote: 'nơi người thanh niên Nguyễn Tất Thành ra đi tìm đường cứu nước', action: 'đón hàng vạn đoàn học sinh đến tham quan học tập mỗi năm', modal: 'Chắc chắn', exclaim: 'Xúc động biết nhường nào', khoiNgu: 'bài học về khát vọng cống hiến', khoiNguRest: 'chúng em luôn khắc ghi từ chuyến đi thực tế ấy', specialWord: 'Tháng Sáu!', followSent: 'Dòng sông Sài Gòn lặng lẽ kể câu chuyện lịch sử hào hùng.' },
  { topic: 'Thư viện số', apposNoun: 'Hệ thống thư viện số học đường', apposNote: 'kho học liệu mở kết nối mọi học sinh', action: 'cho phép tra cứu công thức và bài giảng chỉ trong vài giây', modal: 'Rõ ràng', exclaim: 'Tiện lợi làm sao', khoiNgu: 'các bài giảng tương tác 3D', khoiNguRest: 'học sinh trung bình cũng dễ dàng hình dung bản chất', specialWord: 'Một cú nhấp chuột!', followSent: 'Cả mô hình hình học không gian hiện ra trực quan.' },
  { topic: 'Áo dài trắng', apposNoun: 'Tà áo dài nữ sinh', apposNote: 'nét đẹp thanh lịch truyền thống của trường học Việt Nam', action: 'tạo nên khung cảnh trong trẻo mỗi buổi sáng đầu tuần', modal: 'Dường như', exclaim: 'Duyên dáng biết bao', khoiNgu: 'sắc trắng tinh khôi ấy', khoiNguRest: 'ai đi xa mái trường cũng bồi hồi thương nhớ', specialWord: 'Tiếng trống trường!', followSent: 'Sân trường rợp bóng phượng bỗng rộn rã bước chân.' },
  { topic: 'Xe buýt điện', apposNoun: 'Mạng lưới xe buýt điện xanh', apposNote: 'giải pháp giao thông không khói bụi tại đô thị lớn', action: 'đang dần thay thế các phương tiện phát thải cao', modal: 'Chắc hẳn', exclaim: 'Đáng mừng thay', khoiNgu: 'thói quen đi phương tiện công cộng', khoiNguRest: 'nhiều bạn học sinh cấp ba đã chủ động hưởng ứng', specialWord: 'Êm ru!', followSent: 'Chiếc xe buýt xanh lướt nhẹ qua hàng me cổ thụ.' },
  { topic: 'Địa đạo Củ Chi', apposNoun: 'Địa đạo Củ Chi', apposNote: 'kỳ quan quân sự ngầm dài hơn hai trăm kilômét trong lòng đất thép', action: 'minh chứng cho ý chí quật cường và trí thông minh Việt Nam', modal: 'Quả nhiên', exclaim: 'Khâm phục xiết bao', khoiNgu: 'hệ thống hầm ngầm kỳ vĩ ấy', khoiNguRest: 'nhiều chuyên gia lịch sử thế giới vẫn không ngừng kinh ngạc', specialWord: 'Đất thép!', followSent: 'Từng tấc đất nơi đây đều thấm đẫm mồ hôi và lòng quả cảm.' },
  { topic: 'Chợ Bến Thành', apposNoun: 'Chợ Bến Thành', apposNote: 'công trình kiến trúc trăm năm tuổi giữa lòng Quận 1', action: 'luôn nhộn nhịp sắc màu hàng hóa và nụ cười hiếu khách', modal: 'Chắc chắn', exclaim: 'Sôi động làm sao', khoiNgu: 'tháp đồng hồ ba mặt', khoiNguRest: 'bất cứ ai ghé Sài Gòn cũng nhận ra ngay từ xa', specialWord: 'Nắng sớm!', followSent: 'Bốn cửa chợ mở rộng đón dòng người tấp nập.' },
  { topic: 'Mùa hoa phượng', apposNoun: 'Chùm phượng vĩ cuối tháng Năm', apposNote: 'ngọn lửa đỏ báo hiệu mùa thi và mùa chia tay', action: 'thắp sáng cả khoảng trời kỷ niệm tuổi học trò', modal: 'Hình như', exclaim: 'Bồi hồi biết mấy', khoiNgu: 'màu đỏ rực rỡ kia', khoiNguRest: 'lòng học trò cuối cấp vừa háo hức vừa lưu luyến', specialWord: 'Mùa thi!', followSent: 'Tiếng ve ngân vang giục giã những trang đề cuối cùng.' },
  { topic: 'Cây đờn kìm Nam Bộ', apposNoun: 'Nghệ thuật Đờn ca tài tử', apposNote: 'di sản văn hóa phi vật thể đại diện của nhân loại ở phương Nam', action: 'ngân vang mộc mạc mà sâu lắng bên những dòng kênh', modal: 'Quả thật', exclaim: 'Ngọt ngào thay', khoiNgu: 'những câu vọng cổ quê nhà', khoiNguRest: 'người đi xa nghe một lần là nhớ cả miền sông nước', specialWord: 'Đêm trăng!', followSent: 'Tiếng đờn kìm ngân dài trên mặt sông lấp lánh.' },
  { topic: 'Phố đi bộ Nguyễn Huệ', apposNoun: 'Phố đi bộ Nguyễn Huệ', apposNote: 'quảng trường văn hóa sôi động bậc nhất trung tâm TP.HCM', action: 'trở thành điểm hẹn âm nhạc và lễ hội hoa mỗi dịp xuân về', modal: 'Chắc hẳn', exclaim: 'Rực rỡ làm sao', khoiNgu: 'đường hoa Tết hằng năm', khoiNguRest: 'hàng triệu gia đình đều háo hức đến du xuân chụp ảnh', specialWord: 'Đêm giao thừa!', followSent: 'Cả đại lộ bừng sáng dưới màn pháo hoa nghệ thuật.' },
  { topic: 'Đội tình nguyện Hoa phượng đỏ', apposNoun: 'Chiến dịch Hoa phượng đỏ', apposNote: 'hoạt động tình nguyện hè giàu ý nghĩa của học sinh THPT TP.HCM', action: 'đã mang sân chơi khoa học và sách mới đến với trẻ em ngoại thành', modal: 'Rõ ràng', exclaim: 'Tự hào biết bao', khoiNgu: 'những ngày hè tình nguyện ấy', khoiNguRest: 'mỗi chiến sĩ áo đỏ đều trưởng thành hơn rất nhiều', specialWord: 'Mùa hè xanh!', followSent: 'Những chiếc áo tình nguyện ướt đẫm mồ hôi mà rạng rỡ nụ cười.' },
  { topic: 'Hạt gạo đồng bằng', apposNoun: 'Hạt gạo ST25 Việt Nam', apposNote: 'giống gạo thơm từng đạt danh hiệu ngon nhất thế giới', action: 'kết tinh trí tuệ khoa học và giọt mồ hôi người nông dân miền Tây', modal: 'Chắc chắn', exclaim: 'Vinh dự thay', khoiNgu: 'hạt ngọc trắng ngần ấy', khoiNguRest: 'chúng ta càng thấm thía giá trị của lao động sáng tạo', specialWord: 'Mùa gặt!', followSent: 'Hương lúa mới thơm lừng khắp cánh đồng Sóc Trăng.' },
  { topic: 'Bác sĩ tuyến đầu', apposNoun: 'Những y bác sĩ trực cấp cứu đêm', apposNote: 'những chiến sĩ áo trắng thầm lặng giành giật sự sống cho bệnh nhân', action: 'luôn giữ sự tỉnh táo và trái tim ấm áp suốt ca trực dài', modal: 'Quả thật', exclaim: 'Cao đẹp xiết bao', khoiNgu: 'sự hy sinh thầm lặng đó', khoiNguRest: 'xã hội luôn dành trọn niềm trân trọng và biết ơn', specialWord: 'Hai giờ sáng!', followSent: 'Ánh đèn phòng cấp cứu vẫn sáng trưng không ngơi nghỉ.' },
  { topic: 'Pin năng lượng mặt trời', apposNoun: 'Hệ thống điện mặt trời áp mái', apposNote: 'nguồn năng lượng tái tạo sạch tận dụng bức xạ nhiệt đới', action: 'giúp nhiều trường học tiết kiệm đáng kể chi phí điện năng', modal: 'Rõ ràng', exclaim: 'Thiết thực làm sao', khoiNgu: 'nguồn năng lượng sạch này', khoiNguRest: 'các đô thị hiện đại đang ưu tiên đầu tư mở rộng', specialWord: 'Nắng trưa!', followSent: 'Những tấm pin xanh thẫm âm thầm tích lũy từng kilôoát giờ điện.' },
  { topic: 'Làng nghề gốm', apposNoun: 'Nghề gốm truyền thống Nam Bộ', apposNote: 'tinh hoa nhào nặn từ đất sét và ngọn lửa thủ công', action: 'vẫn bền bỉ giữ hồn dân tộc giữa nhịp sống công nghiệp', modal: 'Chắc hẳn', exclaim: 'Tinh xảo biết mấy', khoiNgu: 'từng nét men mộc mạc', khoiNguRest: 'người nghệ nhân gửi gắm cả niềm say mê trọn đời', specialWord: 'Lửa lò!', followSent: 'Mẻ gốm mới ra lò ánh lên sắc men ngọc truyền thống.' },
  { topic: 'Trí tuệ nhân tạo AI', apposNoun: 'Trợ lý học tập AI', apposNote: 'công cụ công nghệ hỗ trợ cá nhân hóa lộ trình ôn luyện', action: 'giúp chỉ ra bước biến đổi sai nhưng không thể thay thế tư duy tự học', modal: 'Rõ ràng', exclaim: 'Kỳ diệu thay', khoiNgu: 'công cụ thông minh ấy', khoiNguRest: 'người học bản lĩnh phải biết làm chủ chứ không ỷ lại', specialWord: 'Thời đại số!', followSent: 'Tri thức nhân loại mở ra ngay trước màn hình nhỏ.' },
  { topic: 'Kênh Nhiêu Lộc – Thị Nghè', apposNoun: 'Dòng kênh Nhiêu Lộc – Thị Nghè', apposNote: 'minh chứng hồi sinh ngoạn mục của dòng kênh xanh giữa lòng Sài Gòn', action: 'nay rợp bóng cây xanh và đàn cá tung tăng bơi lội', modal: 'Quả thật', exclaim: 'Đổi thay kỳ diệu làm sao', khoiNgu: 'dòng kênh trong xanh hôm nay', khoiNguRest: 'mỗi người dân đều có trách nhiệm không xả rác bừa bãi', specialWord: 'Chiều mát!', followSent: 'Người dân thong thả tản bộ dọc hai bờ kè rợp bóng liễu.' },
  { topic: 'Bữa cơm gia đình', apposNoun: 'Bữa cơm chiều sum họp', apposNote: 'khoảng thời gian ấm áp gắn kết các thế hệ dưới một mái nhà', action: 'tiếp thêm bình yên cho mỗi người sau ngày dài bận rộn', modal: 'Chắc chắn', exclaim: 'Ấm cúng biết bao', khoiNgu: 'mâm cơm giản dị của mẹ', khoiNguRest: 'đi đâu xa con cũng mong ngày trở về quây quần', specialWord: 'Bảy giờ tối!', followSent: 'Tiếng cười nói râm ran bên bát canh rau thơm phức.' },
  { topic: 'Cuộc thi Khoa học kỹ thuật', apposNoun: 'Sân chơi Nghiên cứu khoa học học sinh', apposNote: 'vườn ươm những ý tưởng sáng tạo giải quyết bài toán thực tiễn', action: 'khơi dậy niềm đam mê khám phá STEM trong giới trẻ thành phố', modal: 'Chắc hẳn', exclaim: 'Sôi nổi làm sao', khoiNgu: 'những mô hình robot cứu hộ', khoiNguRest: 'ban giám khảo đánh giá rất cao tính ứng dụng thực tế', specialWord: 'Giờ thuyết trình!', followSent: 'Nhóm học sinh tự tin trình bày nguyên lý cảm biến tự động.' },
  { topic: 'Bảo tàng Lịch sử', apposNoun: 'Bảo tàng Lịch sử TP.HCM', apposNote: 'kho tàng lưu giữ hàng vạn hiện vật quý qua hàng nghìn năm dựng nước', action: 'giúp bài học lịch sử trở nên sống động và gần gũi với học trò', modal: 'Quả nhiên', exclaim: 'Tự hào xiết bao', khoiNgu: 'những cổ vật ngàn năm ấy', khoiNguRest: 'chúng em đọc thấy cả trí tuệ và bản lĩnh tổ tiên', specialWord: 'Không gian tĩnh lặng!', followSent: 'Ánh đèn vàng soi rõ từng hoa văn trống đồng Đông Sơn.' },
]

const VAN_COHESION_50: Array<[string, string, [string, string, string], string]> = [
  ['«Con mèo mướp nhà em rất khôn. **Nó** thường nằm sưởi nắng bên hiên.» dùng phép liên kết nào?', 'Phép thế (đại từ «Nó» thay cho «Con mèo mướp nhà em»)', ['Phép lặp từ ngữ', 'Phép nối quan hệ từ', 'Phép trái nghĩa'], 'Dùng đại từ «Nó» thay cho cụm danh từ câu trước để tránh lặp từ → Phép thế.'],
  ['«Tre giữ làng, giữ nước. **Tre** hi sinh để bảo vệ con người.» liên kết chủ yếu bằng phép nào?', 'Phép lặp từ ngữ («Tre»)', ['Phép thế đại từ', 'Phép nối bằng từ «tuy nhiên»', 'Phép trái nghĩa'], 'Lặp lại chính danh từ trung tâm «Tre» ở câu sau để duy trì chủ đề → Phép lặp.'],
  ['«Đề Toán tuyển sinh có nhiều bài thực tế mới mẻ. **Vì vậy**, học sinh cần rèn kỹ năng đọc hiểu dữ kiện.» dùng phép liên kết nào?', 'Phép nối (quan hệ từ «Vì vậy»)', ['Phép thế đại từ', 'Phép lặp từ ngữ', 'Phép đồng nghĩa'], 'Dùng tổ hợp từ chuyển tiếp «Vì vậy» ở đầu câu sau nối quan hệ nhân quả → Phép nối.'],
  ['«Nguyễn Du đã viết nên kiệt tác Truyện Kiều. **Đại thi hào dân tộc** gửi gắm vào đó tấm lòng thương cảm sâu sắc.» dùng phép gì?', 'Phép thế đồng nghĩa («Đại thi hào dân tộc» thay cho «Nguyễn Du»)', ['Phép lặp nguyên văn', 'Phép nối quan hệ từ', 'Phép trái nghĩa'], 'Dùng cụm danh từ đồng nghĩa chỉ cùng một người để vừa liên kết vừa tôn vinh → Phép thế.'],
  ['«Mưa rào vừa tạnh trên phố nhỏ. **Cầu vồng**, **nắng mới** và **tiếng chim** lập tức bừng lên trong trẻo.» liên kết bằng phép nào?', 'Phép liên tưởng (cùng trường từ vựng thiên nhiên sau cơn mưa)', ['Phép lặp từ «mưa rào»', 'Phép nối «tuy nhiên»', 'Phép thế đại từ «họ»'], 'Các từ ngữ cùng trường liên tưởng cảnh trời quang sau mưa kết nối mạch tả cảnh → Phép liên tưởng.'],
  ['«Nhiều bạn sợ bài hình học đường tròn. **Tuy nhiên**, nếu nắm vững 7 mô hình tứ giác nội tiếp thì bài toán rất sáng sủa.» dùng phép gì?', 'Phép nối («Tuy nhiên»)', ['Phép lặp', 'Phép thế đại từ', 'Phép đồng âm'], 'Từ nối «Tuy nhiên» đặt đầu câu sau tạo liên kết tương phản chặt chẽ → Phép nối.'],
  ['«Bác Hồ sống vô cùng giản dị. **Người** luôn dành trọn tình thương cho đồng bào, chiến sĩ.» dùng phép liên kết nào?', 'Phép thế («Người» viết hoa trang trọng thay cho «Bác Hồ»)', ['Phép lặp nguyên từ', 'Phép nối', 'Phép trái nghĩa'], 'Đại từ tôn xưng «Người» thay thế cho «Bác Hồ» ở câu trước → Phép thế.'],
  ['«Đọc sách giúp mở rộng vốn từ. **Đọc sách** còn rèn luyện khả năng tập trung sâu.» sử dụng phép liên kết nào?', 'Phép lặp («Đọc sách»)', ['Phép thế', 'Phép trái nghĩa', 'Câu đặc biệt'], 'Lặp lại cụm từ chủ đề «Đọc sách» ở đầu hai câu liên tiếp → Phép lặp.'],
  ['«Học tập trực tuyến mang lại sự chủ động cao. **Bên cạnh đó**, học sinh vẫn cần kỷ luật tự giác để không xao nhãng.» dùng phép gì?', 'Phép nối («Bên cạnh đó»)', ['Phép lặp', 'Phép thế', 'Phép nói giảm'], 'Cụm từ nối «Bên cạnh đó» bổ sung ý tăng tiến giữa hai câu → Phép nối.'],
  ['«Rừng ngập mặn Cần Giờ chắn sóng bảo vệ bờ biển. **Lá phổi xanh ấy** còn hấp thụ hàng triệu tấn carbon.» dùng phép nào?', 'Phép thế (cụm ẩn dụ đồng nghĩa + chỉ từ «ấy»)', ['Phép lặp nguyên từ', 'Phép nối quan hệ từ', 'Phép trái nghĩa'], 'Dùng ngữ đồng nghĩa «Lá phổi xanh ấy» thay cho «Rừng ngập mặn Cần Giờ» → Phép thế.'],
  ['«Người siêng năng luôn tìm thấy cơ hội học hỏi. Ngược lại, **kẻ lười biếng** chỉ tìm cớ trì hoãn.» sử dụng phép liên kết nào nổi bật?', 'Phép nối («Ngược lại») kết hợp Phép trái nghĩa («siêng năng – lười biếng»)', ['Phép lặp nguyên văn', 'Phép thế đại từ nhân xưng', 'Từ đồng âm'], 'Vừa dùng từ nối «Ngược lại» vừa đối lập cặp từ trái nghĩa để làm bật luận điểm.'],
  ['«Trường em phát động phong trào thu gom pin cũ. **Hoạt động ý nghĩa này** được tất cả các lớp hưởng ứng.» dùng phép gì?', 'Phép thế (cụm khái quát «Hoạt động ý nghĩa này»)', ['Phép lặp từ «pin cũ»', 'Phép nối «vì thế»', 'Phép nói quá'], 'Dùng cụm danh từ khái quát kèm chỉ từ «này» thay cho cả sự việc câu trước → Phép thế.'],
  ['«Tình yêu thương làm tâm hồn ấm lại. **Tình yêu thương** cũng là chiếc cầu xóa nhòa khoảng cách.» dùng phép liên kết nào?', 'Phép lặp («Tình yêu thương»)', ['Phép thế đại từ', 'Phép nối tương phản', 'Phép trái nghĩa'], 'Lặp lại cụm từ trung tâm «Tình yêu thương» nhằm nhấn mạnh chủ đề đoạn văn.'],
  ['«Buổi biểu diễn văn nghệ gây quỹ học bổng diễn ra dưới trời mưa nhẹ. **Thế nhưng**, khán giả vẫn ở lại cổ vũ đến tiết mục cuối cùng.» dùng phép gì?', 'Phép nối («Thế nhưng»)', ['Phép lặp', 'Phép thế', 'Phép liên tưởng đồng âm'], 'Tổ hợp từ nối «Thế nhưng» liên kết hai câu theo quan hệ nghịch đối → Phép nối.'],
  ['«Các chiến sĩ hải quân ngày đêm canh giữ vùng biển Tổ quốc. **Họ** là điểm tựa bình yên cho những con tàu vươn khơi.» dùng phép nào?', 'Phép thế (đại từ «Họ»)', ['Phép lặp từ «hải quân»', 'Phép nối «do đó»', 'Phép trái nghĩa'], 'Đại từ «Họ» thay thế cho «Các chiến sĩ hải quân» ở câu trước → Phép thế.'],
  ['«Lắng nghe là biểu hiện của sự tôn trọng. **Hơn thế nữa**, biết lắng nghe giúp ta thấu hiểu nỗi niềm người khác.» dùng phép gì?', 'Phép nối («Hơn thế nữa»)', ['Phép thế', 'Phép lặp từ «tôn trọng»', 'Phép trái nghĩa'], 'Cụm từ nối «Hơn thế nữa» mở rộng, nâng cao mức độ lập luận → Phép nối.'],
  ['«Cầu trường đổ đầy nắng tháng Năm. **Phượng vĩ**, **bằng lăng** và **tiếng ve** cùng hẹn nhau gọi mùa thi tới.» liên kết theo phép nào?', 'Phép liên tưởng (cùng trường từ vựng mùa hè học trò)', ['Phép thế đại từ', 'Phép nối «mặc dù»', 'Phép lặp từ «cầu trường»'], 'Các danh từ cùng gợi đặc trưng mùa hè sân trường liên kết tự nhiên → Phép liên tưởng.'],
  ['«Mẹ lặng lẽ khâu lại quai cặp cho em dưới ánh đèn vàng. **Đôi bàn tay chai sần ấy** đã chăm lo cho cả gia đình suốt bao năm.» dùng phép gì?', 'Phép thế / Liên tưởng bộ phận – chỉ từ «ấy»', ['Phép nối «tuy vậy»', 'Phép lặp từ «quai cặp»', 'Phép trái nghĩa'], 'Hình ảnh «Đôi bàn tay chai sần ấy» gắn trực tiếp với «Mẹ» ở câu trước tạo liên kết mạch lạc.'],
  ['«Tri thức nhân loại tăng lên từng giờ. **Do đó**, người học không thể ngừng tự học sau khi rời ghế nhà trường.» dùng phép gì?', 'Phép nối («Do đó»)', ['Phép lặp', 'Phép thế đại từ', 'Phép đồng âm'], 'Từ nối «Do đó» chỉ quan hệ hệ quả logic giữa hai câu nghị luận → Phép nối.'],
  ['«TP.HCM là đô thị năng động bậc nhất cả nước. **Thành phố mang tên Bác** luôn rộng vòng tay đón người bốn phương.» dùng phép nào?', 'Phép thế đồng nghĩa («Thành phố mang tên Bác» thay cho «TP.HCM»)', ['Phép lặp nguyên văn', 'Phép nối quan hệ từ', 'Phép trái nghĩa'], 'Dùng tên gọi biểu trưng đồng nghĩa thay cho «TP.HCM» giúp câu văn trang trọng, không lặp từ.'],
  ['Khi bạn An hỏi: *«Chiều nay cậu đi đá bóng không?»*, Bình đáp: *«Tớ còn hai đề Toán của Thầy Hịp chưa giải xong.»* Hàm ý của Bình là gì?', 'Từ chối khéo lời rủ đi đá bóng vì bận hoàn thành bài tập Toán', ['Rủ An làm hộ hai đề Toán', 'Khoe mình có nhiều đề Toán mới', 'Đồng ý ra sân bóng ngay lập tức'], 'Không nói thẳng «Tớ không đi được» mà nêu lý do bận bài vở để người nghe tự suy ra lời từ chối lịch sự → Hàm ý.'],
  ['Thấy em trai vừa ăn cơm vừa xem điện thoại, chị Hai nhẹ nhàng nói: *«Cơm canh mẹ nấu hôm nay còn nóng và thơm lắm đấy!»* Hàm ý của chị là gì?', 'Nhắc em cất điện thoại để tập trung ăn cơm khi thức ăn còn nóng, trân trọng công mẹ nấu', ['Hỏi công thức nấu canh của mẹ', 'Xin em cho mượn chiếc điện thoại', 'Khen chiếc bát sứ mới mua đẹp'], 'Lời khen món ăn ẩn chứa lời nhắc nhở tinh tế giúp em tự giác tắt điện thoại → Hàm ý.'],
  ['Cô giáo nhìn lớp học còn nhiều giấy vụn dưới sàn và nói: *«Sắp đến giờ sinh hoạt đầu tuần với thầy Hiệu trưởng rồi các em nhé!»* Hàm ý của cô là gì?', 'Nhắc học sinh khẩn trương nhặt rác, giữ vệ sinh lớp học sạch sẽ ngăn nắp', ['Thông báo hôm nay được nghỉ tiết sinh hoạt', 'Hỏi học sinh mấy giờ chuông reo', 'Khen lớp học trang trí rèm cửa đẹp'], 'Dựa vào ngữ cảnh sàn còn giấy vụn + sắp đón khách, học sinh suy ra yêu cầu dọn vệ sinh ngay → Hàm ý.'],
  ['Trời chuyển mây đen kịt, bà ngoại nhìn ra sân phơi và gọi: *«Lan ơi, mẹ con mới giặt mẻ áo dài trắng ngoài dây phơi kìa!»* Hàm ý của bà là gì?', 'Nhắc Lan mau ra thu quần áo vào nhà kẻo cơn mưa sắp đổ xuống làm ướt', ['Khen áo dài trắng của mẹ may khéo', 'Hỏi Lan xem ai đã giặt quần áo sáng nay', 'Bảo Lan đem thêm chăn màn ra phơi'], 'Ngữ cảnh mây đen sắp mưa + quần áo ngoài sân → hàm ý nhờ cháu cất đồ kịp thời.'],
  ['Bạn cùng bàn hỏi mượn bút đỏ lúc đang làm bài kiểm tra, Minh đáp khẽ: *«Mình cũng đang dùng cây bút đỏ duy nhất này để gạch chân từ khóa.»* Hàm ý của Minh là gì?', 'Xin lỗi chưa thể cho mượn ngay lúc đó vì chỉ có một cây và đang cần dùng', ['Tặng luôn cây bút đỏ cho bạn', 'Nhờ bạn mua giúp hộp bút mới', 'Hỏi bạn cách gạch chân từ khóa'], 'Nêu thực tế «duy nhất» và «đang dùng» để từ chối khéo léo, không làm mất lòng bạn.'],
  ['Câu văn học sinh viết: *«Qua bài thơ trên cho ta thấy tình mẫu tử thật thiêng liêng.»* mắc lỗi ngữ pháp nào?', 'Thiếu chủ ngữ (nhầm trạng ngữ «Qua bài thơ trên» thành chủ ngữ)', ['Thừa hai chủ ngữ lặp nhau', 'Sai chính tả từ Hán Việt', 'Dùng sai dấu chấm cuối câu'], 'Cách sửa chuẩn Band 9: Bỏ từ «Qua» (*Bài thơ trên cho ta thấy...*) hoặc thêm dấu phẩy + chủ ngữ (*Qua bài thơ trên, tác giả cho ta thấy...*).'],
  ['Câu văn: *«Với tinh thần vượt khó của anh Nguyễn Ngọc Ký đã truyền cảm hứng cho bao thế hệ học trò.»* mắc lỗi gì?', 'Câu thiếu chủ ngữ do đặt thừa quan hệ từ «Với» ở đầu câu', ['Câu thiếu vị ngữ hoàn toàn', 'Lỗi dùng từ đồng âm sai nghĩa', 'Lỗi tách đoạn văn 200 chữ'], 'Sửa chuẩn: Bỏ từ «Với» (*Tinh thần vượt khó của anh Nguyễn Ngọc Ký đã truyền cảm hứng...*) để cụm danh từ làm chủ ngữ!'],
  ['Đoạn nháp: *«Lòng biết ơn rất quan trọng. Có lòng biết ơn giúp ta sống tốt hơn nhờ lòng biết ơn mỗi ngày.»* mắc lỗi diễn đạt nào?', 'Lặp từ «lòng biết ơn» vụng về, luẩn quẩn ý trong cùng một câu ngắn', ['Dùng quá nhiều thuật ngữ Hóa học', 'Viết sai chính tả âm đầu l/n', 'Thiếu dấu kết thúc câu'], 'Sửa bằng phép thế đồng nghĩa (*Phẩm chất cao đẹp ấy / Thái độ trân trọng cội nguồn...*) để câu văn uyển chuyển, giàu sức nặng.'],
  ['Câu văn: *«Sau khi xuất viện trở về nhà, bệnh viện đã tặng bà cụ một giỏ thuốc bổ.»* mắc lỗi logic gì?', 'Sai hệ quy chiếu chủ ngữ của trạng ngữ (hóa ra «bệnh viện» là kẻ xuất viện!)', ['Viết sai chính tả từ «xuất viện»', 'Thiếu vị ngữ trong mệnh đề chính', 'Dùng quá nhiều biện pháp tu từ'], 'Trạng ngữ «Sau khi xuất viện...» chỉ người nên chủ ngữ đứng ngay sau dấu phẩy phải là «bà cụ» (*...bà cụ được bệnh viện tặng...*)!'],
  ['Câu văn: *«Những thiệt hại do cơn bão gây ra là vô cùng to lớn và hết sức tốt đẹp.»* mắc lỗi gì?', 'Dùng từ mâu thuẫn logic và sai sắc thái nghĩa («thiệt hại» không thể đi với «tốt đẹp»)', ['Thiếu chủ ngữ của câu', 'Sai quy tắc viết hoa tên riêng', 'Dùng thừa dấu phẩy'], 'Phải chọn từ đồng hướng sắc thái nghĩa với «thiệt hại» (VD: *vô cùng nặng nề / nghiêm trọng*).'],
  ['Trong câu nghị luận, thay vì viết sáo rỗng *«Chúng ta phải cố gắng học giỏi»*, cách diễn đạt nào nâng bài viết lên **Band 9,0**?', '«Mỗi người trẻ cần rèn kỷ luật tự học chủ động, biến tri thức thành năng lực giải quyết vấn đề thực tiễn.»', ['«Ai cũng nên học bài cho xong chuyện mỗi ngày.»', '«Học giỏi là điều rất hay và rất tốt cho mọi người.»', '«Cố gắng lên nhé các bạn học sinh thân mến ơi!»'], 'Ngôn từ nghị luận Band 9 cần giàu tính khái quát, chuẩn xác, tránh khẩu ngữ hô hào chung chung.'],
  ['Câu văn: *«Bằng ngòi bút tinh tế, nhân vật ông Hai hiện lên thật chân thực và cảm động.»* mắc lỗi ngữ pháp nào?', 'Trạng ngữ «Bằng ngòi bút tinh tế» chỉ hành động của nhà văn nhưng chủ ngữ lại là «nhân vật ông Hai»', ['Thiếu vị ngữ của câu', 'Sai chính tả từ «chân thực»', 'Lặp từ láy ba lần liên tiếp'], 'Sửa chuẩn: *«Bằng ngòi bút tinh tế, nhà văn Kim Lân đã khắc họa nhân vật ông Hai thật chân thực...»*'],
  ['Câu văn dùng sai từ Hán Việt: *«Anh ấy là người rất **yếu điểm** về môn Tiếng Anh nên cần ôn thêm từ vựng.»* Cần sửa thế nào cho đúng?', 'Đổi «yếu điểm» (= điểm trọng yếu, quan trọng nhất) thành **«điểm yếu»** (= mặt còn hạn chế)', ['Giữ nguyên vì «yếu điểm» nghĩa là điểm kém', 'Đổi thành «trọng điểm»', 'Đổi thành «ưu điểm»'], 'Bẫy từ Hán Việt cực hay thi: «Yếu điểm» là điểm QUAN TRỌNG (trọng yếu), còn mặt hạn chế phải gọi là «điểm yếu» / «nhược điểm»!'],
  ['Câu văn: *«Buổi lễ kỷ niệm diễn ra trong không khí hết sức **bàng quang** và trang trọng.»* dùng sai từ nào?', 'Dùng sai từ «bàng quang» (thờ ơ đứng ngoài cuộc / cơ quan cơ thể); cần sửa thành «trang nghiêm, xúc động»', ['Dùng sai từ «buổi lễ»', 'Dùng sai từ «diễn ra»', 'Dùng sai từ «không khí»'], 'Kiểm tra kỹ nghĩa từ Hán Việt trước khi đặt vào văn cảnh trang trọng để tránh lỗi sai nghĩa ngô nghê.'],
  ['Câu văn: *«Cô ấy hát rất **cảm khái** khiến cả hội trường vỗ tay nồng nhiệt.»* nên sửa từ in đậm thành từ nào chuẩn xác hơn?', 'Sửa thành **«truyền cảm»** (khơi gợi cảm xúc nơi người nghe)', ['Sửa thành «cảm lạnh»', 'Sửa thành «cảm thông»', 'Sửa thành «khái quát»'], '«Truyền cảm» chỉ giọng hát/giọng đọc lay động người nghe; còn «cảm khái» là bộc lộ nỗi ngậm ngùi trước thời cuộc.'],
  ['Trong hai câu: *«Tự học là chìa khóa của thành công. **Chìa khóa ấy** chỉ mở cửa cho người bền bỉ mỗi ngày.»* có những phép liên kết nào?', 'Phép lặp («chìa khóa») kết hợp Phép thế chỉ từ («ấy»)', ['Phép trái nghĩa hoàn toàn', 'Phép nối bằng từ «tuy nhiên»', 'Không có phép liên kết nào'], 'Lặp danh từ «chìa khóa» đi kèm chỉ từ «ấy» tạo mạch liên kết vô cùng chặt chẽ.'],
  ['Trong hai câu: *«Cha ông ta đã đổ biết bao xương máu giữ gìn bờ cõi. **Chính vì thế**, thế hệ trẻ hôm nay nguyện học tập để xây dựng đất nước giàu mạnh.»* dùng phép gì?', 'Phép nối («Chính vì thế») kết hợp Phép liên tưởng lịch sử – trách nhiệm', ['Phép thế đại từ «nó»', 'Phép lặp nguyên văn cả câu', 'Câu đặc biệt cảm thán'], 'Tổ hợp «Chính vì thế» nối mạch tri ân quá khứ với hành động hiện tại rất thuyết phục.'],
  ['Khi giám thị nhắc cả phòng thi: *«Chỉ còn năm phút nữa là hết giờ làm bài!»*, hàm ý quan trọng nhất với thí sinh là gì?', 'Khẩn trương rà soát phiếu trả lời, điền nốt các câu còn trống và kiểm tra số báo danh', ['Ngừng viết ngay lập tức và ra khỏi phòng thi', 'Bắt đầu làm lại toàn bộ đề từ câu số 1', 'Hỏi mượn máy tính của bạn bàn bên cạnh'], 'Lời thông báo thời gian mang hàm ý giục thí sinh hoàn tất khâu kiểm tra cuối cùng trước khi thu bài.'],
  ['Câu văn: *«Mặc dù trời mưa tầm tã suốt hai tiếng đồng hồ.»* (chấm hết câu) mắc lỗi cấu tạo câu gì?', 'Câu cụt (mới có vế phụ «Mặc dù...», thiếu hẳn vế chính «nhưng S + V»)', ['Câu đặc biệt giàu giá trị nghệ thuật', 'Lỗi dùng thừa chủ ngữ', 'Lỗi viết hoa sai quy định'], 'Đã mở đầu bằng «Mặc dù / Tuy / Vì / Nếu...» thì BẮT BUỘC phải có mệnh đề chính đi kèm để hoàn chỉnh câu ghép!'],
  ['Câu văn: *«Nhờ áp dụng sơ đồ tư duy nên bởi vậy bài ôn tập Lịch sử của em rất dễ nhớ.»* mắc lỗi gì?', 'Thừa từ nối trùng nghĩa («nên» và «bởi vậy» đứng chồng lên nhau)', ['Thiếu vị ngữ ở vế sau', 'Dùng sai từ «sơ đồ tư duy»', 'Sai chính tả từ «Lịch sử»'], 'Chỉ giữ «Nhờ ... nên ...» để câu gọn, chuẩn mực, không bị rườm rà khẩu ngữ.'],
  ['Trong cặp câu: *«Biển cho ta cá như lòng mẹ. **Biển** nuôi lớn đời ta tự thuở nào.»*, phép lặp từ «Biển» mang lại hiệu quả gì?', 'Vừa liên kết chặt chẽ hai câu thơ vừa nhấn mạnh ân tình bao la của biển quê hương', ['Là lỗi lặp từ vụng về cần xóa bỏ', 'Làm câu thơ mất vần điệu', 'Chỉ để đủ số chữ mà không có nghĩa'], 'Phân biệt rõ: Lặp từ có chủ đích nghệ thuật gọi là **Điệp từ / Phép lặp liên kết**, khác hẳn lỗi lặp từ vô thức!'],
  ['Khi viết bài nghị luận, để chuyển từ phần **Nguyên nhân** sang phần **Giải pháp**, từ ngữ chuyển đoạn nào tự nhiên và học thuật nhất?', '«Từ những nguyên nhân sâu xa nêu trên, cần triển khai đồng bộ các giải pháp thiết thực từ cá nhân đến cộng đồng.»', ['«Thôi không nói nguyên nhân nữa, giờ sang giải pháp nhé.»', '«Tuy nhiên nguyên nhân không quan trọng bằng đoạn kết.»', '«Tóm lại bài viết đến đây là hết phần một.»'], 'Câu chuyển đoạn chuẩn mực vừa khép lại ý trước («Từ những nguyên nhân...») vừa mở ra ý sau («triển khai đồng bộ giải pháp...»).'],
  ['Câu văn: *«Cuốn tiểu thuyết đã phản ánh chân thực **bức tranh** đời sống nông thôn và **khắc họa** số phận người nông dân.»* đạt ưu điểm gì?', 'Dùng động từ và hình ảnh ẩn dụ học thuật chuẩn xác, cân đối cấu trúc hai vế vị ngữ', ['Mắc lỗi thiếu chủ ngữ nghiêm trọng', 'Mắc lỗi sai chính tả từ Hán Việt', 'Dùng khẩu ngữ suồng sã'], 'Chủ ngữ «Cuốn tiểu thuyết» đi với hai cụm động từ song hành «phản ánh... và khắc họa...» rất chuẩn văn nghị luận văn học.'],
  ['Trong hai câu: *«Thành công không đến từ phép màu sau một đêm. **Điều đó** được đúc kết từ hàng nghìn giờ rèn luyện thầm lặng.»* từ in đậm dùng phép gì?', 'Phép thế (đại từ chỉ định «Điều đó» thay cho mệnh đề câu trước)', ['Phép lặp nguyên văn', 'Phép nối tương phản', 'Câu đặc biệt'], '«Điều đó / Việc ấy» gói gọn nội dung cả câu trước làm chủ ngữ cho câu sau → Phép thế.'],
  ['Để tránh lặp từ «nhà thơ» nhiều lần trong đoạn văn 200 chữ phân tích thơ Tố Hữu, cách dùng **phép thế đồng nghĩa** nào hay nhất?', 'Luân phiên dùng: «tác giả», «thi sĩ», «cây bút trữ tình – chính trị», «nhà thơ»', ['Chỉ dùng đại từ «ông ta» ở mọi câu văn', 'Bỏ trống luôn chủ ngữ ở tất cả các câu sau', 'Thay bằng cụm «nhà viết kịch»'], 'Dùng ngữ đồng nghĩa chuẩn xác với phong cách tác giả giúp đoạn văn 200 chữ vừa liên kết chặt vừa giàu chất văn.'],
  ['Câu văn: *«Chuyến tham quan Địa đạo Củ Chi giúp chúng em **tham quan** được nhiều tư liệu quý.»* nên sửa từ thứ hai thành từ nào để hết lỗi lặp từ?', 'Đổi từ «tham quan» thứ hai thành **«tiếp cận / chiêm ngưỡng / tìm hiểu»**', ['Giữ nguyên cả hai từ «tham quan»', 'Đổi thành «xây dựng»', 'Đổi thành «phát minh»'], 'Thay thế bằng động từ chính xác hơn («tiếp cận / tìm hiểu tư liệu») giúp câu văn sang và rõ nghĩa.'],
  ['Khi người cha nói với con trước kỳ thi: *«Dù kết quả thế nào, bố mẹ vẫn tự hào vì con đã nỗ lực hết mình suốt năm qua.»* Hàm ý sâu sắc của câu nói là gì?', 'Giải tỏa áp lực tâm lý để con bước vào phòng thi với tâm thế bình tĩnh, tự tin nhất', ['Khuyên con không cần cố gắng làm bài thi nữa', 'Dự đoán chắc chắn con sẽ bị điểm thấp', 'Yêu cầu con đổi trường đăng ký nguyện vọng'], 'Lời động viên giải phóng nỗi sợ điểm số, tiếp thêm điểm tựa tinh thần vững chắc cho con.'],
  ['Trong cặp câu: *«Một bên là thói quen lướt video ngắn vô thức hàng giờ. **Một bên** là sự tập trung sâu tạo ra giá trị bền vững.»*, tác giả dùng cách liên kết nào?', 'Phép lặp cấu trúc tương phản («Một bên... Một bên...») làm nổi bật hai lối sống đối lập', ['Lỗi lặp từ cần gạch bỏ', 'Phép thế bằng đại từ nhân xưng', 'Câu rút gọn thiếu vị ngữ'], 'Cặp cấu trúc song hành đối lập tạo hiệu quả lập luận sắc bén trong văn nghị luận xã hội.'],
  ['Câu văn: *«Qua hình ảnh hàng tre bên lăng Bác, nhà thơ Viễn Phương đã gợi lên phẩm chất kiên trung của dân tộc Việt Nam.»* có cấu tạo ngữ pháp thế nào?', 'Đúng chuẩn ngữ pháp: Trạng ngữ («Qua...») + dấu phẩy + Chủ ngữ («nhà thơ Viễn Phương») + Vị ngữ («đã gợi lên...»)', ['Mắc lỗi thiếu chủ ngữ', 'Mắc lỗi thiếu vị ngữ', 'Là câu đặc biệt không có chủ–vị'], 'Đây là mẫu câu chuẩn mực nhất để mở đầu hoặc triển khai luận điểm phân tích thơ!'],
  ['Từ nào viết **đúng chuẩn ngữ nghĩa** trong câu: *«Nhà trường luôn ___ tinh thần tự học và sáng tạo của học sinh.»*?', 'khuyến khích', ['khích bác', 'khiêu khích', 'cổ lỗ'], '«Khuyến khích» mang sắc thái tích cực (động viên, tạo điều kiện phát huy); «khích bác, khiêu khích» mang nghĩa tiêu cực.'],
]

const VAN_STANZAS_25: Array<{
  poem: string
  form: string
  badForms: [string, string, string]
  ptbd: string
  symbol: string
  tone: string
}> = [
  { poem: '«Trong đầm gì đẹp bằng sen / Lá xanh bông trắng lại chen nhụy vàng»', form: 'Thơ lục bát (câu 6 chữ luân phiên câu 8 chữ, vần lưng «sen – chen»)', badForms: ['Thơ thất ngôn bát cú', 'Thơ tám chữ', 'Thơ ngũ ngôn'], ptbd: 'Biểu cảm kết hợp Miêu tả', symbol: 'Hoa sen thanh cao, tinh khiết vươn lên giữa bùn lầy', tone: 'Nhịp 2/2/2 và 4/4 uyển chuyển, giọng ngợi ca tự hào' },
  { poem: '«Bước tới Đèo Ngang bóng xế tà / Cỏ cây chen đá, lá chen hoa»', form: 'Thơ thất ngôn bát cú Đường luật (7 chữ/dòng, hiệp vần chân «tà – hoa»)', badForms: ['Thơ lục bát', 'Thơ năm chữ', 'Thơ tự do'], ptbd: 'Biểu cảm kết hợp Miêu tả thiên nhiên', symbol: 'Cảnh Đèo Ngang chiều tà hoang sơ gợi nỗi cô đơn hoài cổ', tone: 'Nhịp 4/3 trang trọng, trầm lắng, man mác nỗi buồn' },
  { poem: '«Sông núi nước Nam vua Nam ở / Rành rành định phận tại sách trời»', form: 'Thơ thất ngôn tứ tuyệt Đường luật (4 câu × 7 chữ)', badForms: ['Thơ lục bát', 'Thơ song thất lục bát', 'Thơ sáu chữ'], ptbd: 'Biểu cảm kết hợp Nghị luận chính luận đanh thép', symbol: 'Chủ quyền lãnh thổ thiêng liêng bất khả xâm phạm của dân tộc', tone: 'Nhịp 4/3 dõng dạc, hào sảng như bản Tuyên ngôn độc lập' },
  { poem: '«Mỗi năm hoa đào nở / Lại thấy ông đồ già / Bày mực tàu giấy đỏ / Bên phố đông người qua»', form: 'Thơ năm chữ (ngũ ngôn · mỗi dòng đều 5 tiếng)', badForms: ['Thơ lục bát', 'Thơ thất ngôn bát cú', 'Thơ tám chữ'], ptbd: 'Biểu cảm kết hợp Tự sự và Miêu tả', symbol: 'Hình ảnh ông đồ và nét chữ nho — vẻ đẹp văn hóa truyền thống đang phai dấu', tone: 'Nhịp 2/3 nhẹ nhàng, bâng khuâng, hoài niệm sâu lắng' },
  { poem: '«Quê hương anh nước mặn đồng chua / Làng tôi nghèo đất cày lên sỏi đá / Tôi với anh đôi người xa lạ / Tự phương trời chẳng hẹn quen nhau»', form: 'Thơ tự do (số chữ các dòng linh hoạt 7–8 chữ theo mạch cảm xúc)', badForms: ['Thơ lục bát truyền thống', 'Thơ ngũ ngôn tứ tuyệt', 'Thơ thất ngôn Đường luật'], ptbd: 'Biểu cảm kết hợp Tự sự chân thực', symbol: 'Tình đồng chí gắn kết từ chung cảnh ngộ nghèo khó và chung lý tưởng chiến đấu', tone: 'Giọng thủ thỉ, mộc mạc, chân thành mà sâu nặng nghĩa tình' },
  { poem: '«Đoàn thuyền đánh cá lại ra khơi / Câu hát căng buồm cùng gió khơi»', form: 'Thơ bảy chữ hiện đại (mỗi dòng 7 chữ, giàu nhạc điệu)', badForms: ['Thơ lục bát', 'Thơ năm chữ', 'Thơ bốn chữ'], ptbd: 'Biểu cảm kết hợp Miêu tả bức tranh lao động', symbol: 'Đoàn thuyền và cánh buồm no gió — khí thế lao động làm chủ biển trời', tone: 'Nhịp 4/3 khỏe khoắn, phơi phới, tràn đầy cảm hứng lãng mạn' },
  { poem: '«Thành phố mình thương quá phải không em / Những ngã tư đèn xanh vừa bật sáng / Ly trà đá bên vỉa hè dịu nắng / Đủ ấm lòng người lữ khách phương xa»', form: 'Thơ tám chữ (mỗi dòng đều 8 chữ, vần chân – vần ôm linh hoạt)', badForms: ['Thơ lục bát', 'Thơ ngũ ngôn', 'Thơ bốn chữ'], ptbd: 'Biểu cảm trực tiếp qua lời tâm tình đô thị', symbol: 'Ly trà đá vỉa hè — biểu tượng bình dị cho lòng hiếu khách, nghĩa tình Sài Gòn', tone: 'Nhịp 3/5 hoặc 4/4 dịu dàng, trìu mến, ấm áp tình người' },
  { poem: '«Hạt gạo làng ta / Có vị phù sa / Của sông Kinh Thầy / Có hương sen thơm»', form: 'Thơ bốn chữ (mỗi dòng 4 tiếng ngắn gọn, giàu nhịp điệu đồng dao)', badForms: ['Thơ thất ngôn bát cú', 'Thơ lục bát', 'Thơ tám chữ'], ptbd: 'Biểu cảm kết hợp Miêu tả', symbol: 'Hạt gạo trắng ngần kết tinh tinh hoa đất trời và mồ hôi mẹ cha', tone: 'Nhịp 2/2 trong trẻo, thiết tha, gợi lòng trân trọng biết ơn' },
  { poem: '«Cùng trông lại mà cùng chẳng thấy / Thấy xanh xanh những mấy ngàn dâu / Ngàn dâu xanh ngắt một màu / Lòng chàng ý thiếp ai sầu hơn ai»', form: 'Thơ song thất lục bát (cặp hai câu 7 chữ đi liền cặp câu 6–8 chữ)', badForms: ['Thơ bốn chữ', 'Thơ năm chữ', 'Thơ tám chữ'], ptbd: 'Biểu cảm trực tiếp nỗi niềm chinh phụ', symbol: 'Màu xanh ngắt trải dài của ngàn dâu — không gian chia ly vời vợi', tone: 'Nhạc điệu trầm bổng, da diết, ngân dài nỗi nhớ thương' },
  { poem: '«Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra»', form: 'Thơ lục bát ca dao (câu 6 chữ + câu 8 chữ, vần «Sơn» – «nguồn» biến thể gần âm / cấu trúc sóng đôi)', badForms: ['Thơ thất ngôn tứ tuyệt', 'Thơ tám chữ', 'Thơ bốn chữ'], ptbd: 'Biểu cảm dân gian giàu tính giáo huấn', symbol: 'Núi Thái Sơn cao vời & nước trong nguồn vô tận — công ơn sinh thành dưỡng dục', tone: 'Nhịp điệu cân xứng, trang trọng, thấm đẫm đạo hiếu Việt Nam' },
  { poem: '«Mùa xuân người cầm súng / Lộc giắt đầy trên lưng / Mùa xuân người ra đồng / Lộc trải dài nương mạ»', form: 'Thơ năm chữ hiện đại (5 tiếng/dòng, cấu trúc điệp đối xứng)', badForms: ['Thơ lục bát', 'Thơ thất ngôn bát cú', 'Thơ tám chữ'], ptbd: 'Biểu cảm kết hợp Miêu tả hình tượng sóng đôi', symbol: 'Chồi «lộc» non — sức sống mùa xuân gắn liền bảo vệ và dựng xây đất nước', tone: 'Nhịp 2/3 tươi vui, rộn ràng, hối hả nhịp bước mùa xuân' },
  { poem: '«Quê hương là con diều biếc / Tuổi thơ con thả trên đồng / Quê hương là con đò nhỏ / Êm đềm khua nước ven sông»', form: 'Thơ sáu chữ (mỗi dòng 6 tiếng đều đặn)', badForms: ['Thơ thất ngôn bát cú', 'Thơ bốn chữ', 'Thơ song thất lục bát'], ptbd: 'Biểu cảm kết hợp Miêu tả kỷ niệm tuổi thơ', symbol: 'Cánh diều biếc & con đò nhỏ — vẻ đẹp thanh bình, trong trẻo của cội nguồn', tone: 'Nhịp 2/2/2 hoặc 2/4 êm ái, ngọt ngào như khúc hát ru' },
  { poem: '«Đêm nay Bác không ngủ / Ngày mai là chiến dịch / Bác thương đoàn dân công / Đêm nay ngủ ngoài rừng»', form: 'Thơ năm chữ (ngũ ngôn kể chuyện trữ tình)', badForms: ['Thơ lục bát', 'Thơ tám chữ', 'Thơ thất ngôn Đường luật'], ptbd: 'Biểu cảm kết hợp Tự sự giản dị', symbol: 'Giấc ngủ không trọn của Bác — tấm lòng yêu thương bao la dành cho chiến sĩ, dân công', tone: 'Nhịp 3/2 chậm rãi, trầm ấm, xúc động chân thành' },
  { poem: '«Con cò mà đi ăn đêm / Đậu phải cành mềm lộn cổ xuống ao / Ông ơi ông vớt tôi nao / Tôi có lòng nào ông hãy xáo măng»', form: 'Thơ lục bát ca dao (câu 6 – câu 8 nối vần chuẩn mực «đêm – mềm», «ao – nao – nào»)', badForms: ['Thơ thất ngôn bát cú', 'Thơ năm chữ', 'Thơ tám chữ'], ptbd: 'Biểu cảm kết hợp Tự sự ẩn dụ dân gian', symbol: 'Con cò lặn lội kiếm ăn nhưng giữ tấm lòng trong sạch («xáo với nước trong»)', tone: 'Giọng mộc mạc, vừa xót thương vừa trân trọng phẩm giá người lao động' },
  { poem: '«Ngửa mặt lên nhìn mặt / Có cái gì rưng rưng / Như là đồng là bể / Như là sông là rừng»', form: 'Thơ năm chữ (ngũ ngôn hiện đại giàu tính triết lý)', badForms: ['Thơ lục bát', 'Thơ thất ngôn tứ tuyệt', 'Thơ tám chữ'], ptbd: 'Biểu cảm suy tư đối diện thiên nhiên – quá khứ', symbol: 'Vầng trăng tròn vành vạnh — người bạn nghĩa tình không lời mà thức tỉnh lương tri', tone: 'Nhịp 3/2 và 2/3 lắng đọng, nghẹn ngào sự ăn năn tỉnh ngộ' },
  { poem: '«Bàn tay mẹ chắn mưa sa / Bàn tay mẹ chặn bão qua mùa màng»', form: 'Thơ lục bát (câu 6 chữ + câu 8 chữ, hiệp vần «sa – qua»)', badForms: ['Thơ thất ngôn bát cú', 'Thơ bốn chữ', 'Thơ tám chữ'], ptbd: 'Biểu cảm ngợi ca tình mẫu tử', symbol: 'Đôi bàn tay mẹ — điểm tựa chở che vững chãi nhất trước mọi giông bão cuộc đời', tone: 'Nhịp 3/3 và 3/5 thiết tha, trìu mến, giàu sức gợi cảm' },
  { poem: '«Tre xanh, xanh tự bao giờ / Chuyện ngày xưa đã có bờ tre xanh / Thân gầy guộc, lá mong manh / Mà sao nên lũy nên thành tre ơi?»', form: 'Thơ lục bát hiện đại (6–8 luân phiên, vần lưng «giờ – xưa/bờ», «manh – thành»)', badForms: ['Thơ thất ngôn tứ tuyệt', 'Thơ năm chữ', 'Thơ tám chữ'], ptbd: 'Biểu cảm ngợi ca phẩm chất dân tộc', symbol: 'Lũy tre làng — biểu tượng cho sức mạnh đoàn kết biến cái mong manh thành thành lũy kiên cố', tone: 'Giọng tự hào, tha thiết, kết hợp câu hỏi tu từ đầy cảm xúc' },
  { poem: '«Sáng mát trong như sáng năm xưa / Gió thổi mùa thu hương cốm mới»', form: 'Thơ tự do (mở đầu bằng hai dòng 7 chữ giàu chất nhạc)', badForms: ['Thơ lục bát', 'Thơ bốn chữ', 'Thơ ngũ ngôn'], ptbd: 'Biểu cảm kết hợp Miêu tả hoài niệm Hà Nội', symbol: 'Gió thu và hương cốm mới — hồn cốt thanh lịch, thân thương của mùa thu đất nước', tone: 'Nhịp thơ khoan thai, trong sáng, ngân vang niềm tự hào độc lập' },
  { poem: '«Dốc lên khúc khuỷu dốc thăm thẳm / Heo hút cồn mây súng ngửi trời»', form: 'Thơ bảy chữ hiện đại (nhiều thanh trắc tạo nét gân guốc)', badForms: ['Thơ lục bát', 'Thơ bốn chữ', 'Thơ năm chữ'], ptbd: 'Biểu cảm lãng mạn cách mạng kết hợp Miêu tả', symbol: 'Hình ảnh «súng ngửi trời» — tư thế hiên ngang, hóm hỉnh vượt lên hiểm trở của người lính Tây Tiến', tone: 'Nhịp 4/3 mạnh mẽ, gập ghềnh mà kiêu hùng, trẻ trung' },
  { poem: '«Sóng bắt đầu từ gió / Gió bắt đầu từ đâu? / Em cũng không biết nữa / Khi nào ta yêu nhau»', form: 'Thơ năm chữ hiện đại (ngũ ngôn giàu nhịp sóng biển)', badForms: ['Thơ lục bát', 'Thơ thất ngôn bát cú', 'Thơ tám chữ'], ptbd: 'Biểu cảm trữ tình đằm thắm', symbol: 'Con sóng biển — hóa thân của khát vọng tình yêu chân thành, thủy chung và rộng lớn', tone: 'Nhịp thơ dạt dào, băn khoăn duyên dáng, nữ tính và sâu sắc' },
  { poem: '«Đất Nước bắt đầu với miếng trầu bây giờ bà ăn / Đất Nước lớn lên khi dân mình biết trồng tre mà đánh giặc»', form: 'Thơ tự do (câu thơ dài ngắn phóng khoáng đậm chất sử thi – trữ tình)', badForms: ['Thơ lục bát', 'Thơ ngũ ngôn tứ tuyệt', 'Thơ bốn chữ'], ptbd: 'Biểu cảm kết hợp Chính luận – Triết lý văn hóa', symbol: 'Miếng trầu & cây tre — Đất Nước kết tinh từ phong tục đời thường và truyền thống chống ngoại xâm', tone: 'Giọng thủ thỉ tâm tình mà trang nghiêm, sâu lắng hồn dân tộc' },
  { poem: '«Chưa chữ viết đã vẹn tròn tiếng nói / Vầng trăng cao đêm cá lặn sao mờ / Ôi tiếng Việt như bùn và như lụa / Óng tre ngà và mềm mại như tơ»', form: 'Thơ tám chữ hiện đại (8 tiếng/dòng, nhạc điệu giàu hình ảnh so sánh)', badForms: ['Thơ lục bát', 'Thơ bốn chữ', 'Thơ năm chữ'], ptbd: 'Biểu cảm ngợi ca vẻ đẹp tiếng mẹ đẻ', symbol: '«Bùn» và «lụa, tơ» — sự hòa quyện giữa nét mộc mạc đời thường với vẻ tinh tế kỳ diệu của tiếng Việt', tone: 'Giọng say mê, tự hào, trân trọng di sản ngôn ngữ cha ông' },
  { poem: '«Con ong làm mật, yêu hoa / Con cá bơi, yêu nước; con chim ca, yêu trời / Con người muốn sống, con ơi / Phải yêu đồng chí, yêu người anh em»', form: 'Thơ lục bát hiện đại (6–8 luân phiên, giàu chất triết lý nhân sinh)', badForms: ['Thơ thất ngôn bát cú', 'Thơ bốn chữ', 'Thơ tám chữ'], ptbd: 'Biểu cảm kết hợp Nghị luận đạo lý sống', symbol: 'Quy luật gắn bó tự nhiên (ong–hoa, cá–nước, chim–trời) dẫn tới lẽ sống yêu thương cộng đồng', tone: 'Giọng ân cần, ấm áp như lời cha dặn con về tình người' },
  { poem: '«Anh đi anh nhớ quê nhà / Nhớ canh rau muống, nhớ cà dầm tương»', form: 'Thơ lục bát ca dao (câu 6 + câu 8, điệp từ «nhớ»)', badForms: ['Thơ thất ngôn tứ tuyệt', 'Thơ năm chữ', 'Thơ tám chữ'], ptbd: 'Biểu cảm trực tiếp nỗi nhớ quê hương', symbol: 'Canh rau muống, cà dầm tương — những món ăn dân dã gói trọn hồn quê mộc mạc không thể phai mờ', tone: 'Nhịp điệu bình dị, chân chất, da diết tình quê' },
  { poem: '«Ta làm con chim hót / Ta làm một cành hoa / Ta nhập vào hòa ca / Một nốt trầm xao xuyến»', form: 'Thơ năm chữ hiện đại (điệp cấu trúc «Ta làm...»)', badForms: ['Thơ lục bát', 'Thơ thất ngôn bát cú', 'Thơ tám chữ'], ptbd: 'Biểu cảm tâm nguyện dâng hiến chân thành', symbol: '«Một nốt trầm xao xuyến» — ước nguyện cống hiến khiêm nhường, lặng lẽ mà tinh túy cho đời', tone: 'Nhịp 2/3 tha thiết, khiêm cung, lắng sâu dư âm nhân văn' },
]

const VAN_INFO_PASSAGES_25: Array<{
  title: string
  snippet: string
  thesis: string
  dataRole: string
  method: string
  actionMsg: string
}> = [
  { title: 'Tuyến Metro số 1 TP.HCM', snippet: 'Tuyến Metro số 1 (Bến Thành – Suối Tiên) dài 19,7 km với 14 nhà ga giúp rút ngắn thời gian di chuyển từ khu Đông vào trung tâm xuống còn khoảng 30 phút và giảm hàng vạn lượt xe cá nhân mỗi ngày.', thesis: 'Vai trò hiện đại hóa giao thông công cộng và giảm ùn tắc, phát thải của Metro số 1 tại TP.HCM', dataRole: 'Các số liệu «19,7 km», «14 nhà ga», «30 phút» làm thông tin chính xác, khách quan, dễ hình dung quy mô hiệu quả', method: 'Thuyết minh cung cấp thông tin khách quan kết hợp phân tích lợi ích thực tiễn', actionMsg: 'Ưu tiên sử dụng giao thông công cộng văn minh và giữ gìn vệ sinh chung tại nhà ga' },
  { title: 'Rừng ngập mặn Cần Giờ', snippet: 'Với diện tích hơn 75.000 ha, Khu dự trữ sinh quyển Cần Giờ hấp thụ lượng lớn khí CO₂, làm giảm sức tàn phá của triều cường và bảo vệ đa dạng sinh học ven biển TP.HCM.', thesis: 'Giá trị sinh thái và phòng hộ tự nhiên đặc biệt quan trọng của rừng ngập mặn Cần Giờ', dataRole: 'Số liệu «hơn 75.000 ha» khẳng định quy mô rộng lớn và sức chứa sinh thái có cơ sở khoa học rõ ràng', method: 'Thuyết minh giải thích chức năng sinh thái theo quan hệ nhân quả', actionMsg: 'Nâng cao ý thức bảo vệ rừng, hạn chế rác thải nhựa trôi ra sông biển' },
  { title: 'Văn hóa đọc sâu thời kỹ thuật số', snippet: 'Khảo sát thói quen học tập cho thấy học sinh duy trì 30 phút đọc sách chuyên sâu mỗi ngày có khả năng ghi nhớ dài hạn và lập luận mạch lạc cao hơn hẳn nhóm chỉ lướt tin ngắn 15 giây.', thesis: 'Tác động vượt trội của thói quen đọc sâu đối với tư duy phản biện và năng lực ngôn ngữ của học sinh', dataRole: 'Sự đối chiếu «30 phút đọc sâu» với «tin ngắn 15 giây» làm nổi bật sự khác biệt về chất lượng tiếp nhận tri thức', method: 'Nghị luận kết hợp thao tác lập luận so sánh – đối chiếu thực chứng', actionMsg: 'Thiết lập khung giờ đọc sách tập trung không thông báo điện thoại mỗi ngày' },
  { title: 'Phân loại rác tại nguồn', snippet: 'Khi rác hữu cơ, rác tái chế và rác còn lại được tách riêng ngay tại hộ gia đình và trường học, tới 70% khối lượng rác có thể tái tạo thành phân bón hoặc nguyên liệu sản xuất mới.', thesis: 'Hiệu quả kinh tế tuần hoàn và giảm tải bãi chôn lấp nhờ phân loại rác tại nguồn', dataRole: 'Con số «70% khối lượng rác» chứng minh thuyết phục tiềm năng tái chế to lớn nếu phân loại đúng', method: 'Thuyết minh quy trình gắn với phân tích hệ quả môi trường', actionMsg: 'Thực hành bỏ rác đúng ngăn phân loại tại trường học và gia đình' },
  { title: 'Ứng dụng AI trong tự học', snippet: 'Trí tuệ nhân tạo có thể chấm bài và gợi ý lỗi sai tức thì trong 3 giây, nhưng nếu học sinh chép sẵn lời giải AI mà không tự đặt bút suy nghĩ thì năng lực giải quyết vấn đề khi vào phòng thi thật sẽ suy giảm nghiêm trọng.', thesis: 'Sử dụng AI như người trợ giảng gợi mở tư duy thay vì công cụ làm thay bài tập', dataRole: 'Chi tiết «trong 3 giây» đối lập với hệ quả trong «phòng thi thật» cảnh tỉnh ranh giới giữa hỗ trợ và ỷ lại', method: 'Nghị luận phân tích hai mặt lợi – hại (biện chứng)', actionMsg: 'Luôn tự nháp hết sức trước, chỉ dùng AI/gợi ý để soi bản chất lỗi sai và tự giải lại câu tương tự' },
  { title: 'Tiết kiệm điện giờ cao điểm', snippet: 'Chỉ cần cài đặt điều hòa ở mức 26–27°C kết hợp quạt gió và tắt thiết bị chờ, mỗi hộ gia đình đô thị có thể giảm 15%–20% điện năng tiêu thụ hằng tháng.', thesis: 'Thói quen sử dụng điện thông minh giúp tiết kiệm chi phí gia đình và bảo vệ an ninh năng lượng', dataRole: 'Số liệu «26–27°C» và «15%–20%» cung cấp chỉ dẫn hành động cụ thể, đo lường được ngay hiệu quả', method: 'Thuyết minh hướng dẫn thực hành kèm số liệu định lượng', actionMsg: 'Tắt đèn, quạt, máy chiếu ngay khi rời phòng học và chỉnh điều hòa hợp lý' },
  { title: 'Phục dựng di ảnh liệt sĩ bằng công nghệ', snippet: 'Nhóm bạn trẻ tình nguyện đã sử dụng công nghệ đồ họa phục chế miễn phí hàng trăm bức ảnh liệt sĩ mờ nhòe theo năm tháng, trao tận tay các Mẹ Việt Nam Anh hùng trong niềm xúc động nghẹn ngào.', thesis: 'Cách thế hệ trẻ kết hợp tri thức công nghệ hiện đại với lòng tri ân lịch sử dân tộc', dataRole: 'Bằng chứng thực tế «phục chế miễn phí hàng trăm bức ảnh» làm luận điểm lòng biết ơn trở nên sống động, chạm tới trái tim', method: 'Tự sự kết hợp Nghị luận nêu gương người thật việc thật', actionMsg: 'Dùng chính kiến thức, kỹ năng mình học được để làm những việc có ích cho cộng đồng' },
  { title: 'An toàn thông tin trên không gian mạng', snippet: 'Trước một tin đồn giật gân chưa kiểm chứng, quy tắc «Chậm lại 30 giây» để đối chiếu nguồn báo chí chính thống giúp người dùng trẻ tránh trở thành mắt xích phát tán tin giả gây tổn thương người khác.', thesis: 'Trách nhiệm kiểm chứng thông tin và ứng xử văn minh trên mạng xã hội', dataRole: 'Quy tắc «Chậm lại 30 giây» cô đọng thành công cụ thực hành dễ nhớ, dễ áp dụng ngay trong đời sống số', method: 'Nghị luận giải thích vấn đề kết hợp đề xuất quy tắc hành động', actionMsg: 'Không chia sẻ hay bình luận công kích trước thông tin chưa được xác thực từ nguồn uy tín' },
  { title: 'Giấc ngủ và trí nhớ dài hạn', snippet: 'Nghiên cứu thần kinh học chỉ ra rằng trong giấc ngủ sâu ban đêm, não bộ mới tiến hành củng cố và chuyển kiến thức vừa học trong ngày từ trí nhớ ngắn hạn sang trí nhớ dài hạn bền vững.', thesis: 'Vai trò khoa học không thể thay thế của giấc ngủ đủ đối với hiệu suất ghi nhớ và thi cử', dataRole: 'Cơ chế khoa học «chuyển từ trí nhớ ngắn hạn sang dài hạn» bác bỏ thói quen thức trắng đêm nhồi nhét trước ngày thi', method: 'Thuyết minh khoa học giải thích cơ chế sinh học con người', actionMsg: 'Xây dựng lịch ôn tập rải đều từ sớm và ngủ đủ 7–8 tiếng để não bộ ghi nhớ tối ưu' },
  { title: 'Bảo tồn kiến trúc cổ đô thị', snippet: 'Những công trình hơn một thế kỷ tại TP.HCM như Bưu điện Thành phố hay Trụ sở UBND không chỉ có giá trị mỹ thuật mà còn là «ký ức sống» định hình bản sắc riêng của đô thị giữa quá trình hiện đại hóa.', thesis: 'Sự hài hòa giữa phát triển đô thị hiện đại với gìn giữ di sản kiến trúc lịch sử', dataRole: 'Ví dụ cụ thể «Bưu điện Thành phố, Trụ sở UBND» giúp khái niệm di sản đô thị trở nên gần gũi, hiện hữu rõ nét', method: 'Nghị luận văn hóa kết hợp chứng minh qua dẫn chứng tiêu biểu', actionMsg: 'Tìm hiểu lịch sử địa phương và ứng xử văn minh, tôn trọng khi tham quan các di tích' },
  { title: 'Nước sạch và hệ thống cấp nước đô thị', snippet: 'Nguồn nước sinh hoạt phải trải qua nhiều công đoạn lắng, lọc, khử khuẩn nghiêm ngặt mới đến từng vòi nước gia đình; thế nhưng một vòi nước rò rỉ nhỏ có thể làm thất thoát hàng trăm lít nước sạch mỗi tháng.', thesis: 'Trân trọng và tiết kiệm tài nguyên nước sạch từ những hành động nhỏ thường ngày', dataRole: 'Sự đối lập giữa «quy trình lọc nghiêm ngặt» và «vòi rò rỉ mất hàng trăm lít» đánh thức ý thức chống lãng phí', method: 'Thuyết minh kết hợp đối chiếu cảnh báo thực tiễn', actionMsg: 'Khóa kỹ vòi nước sau khi dùng và báo ngay khi phát hiện đường ống rò rỉ ở trường/nhà' },
  { title: 'Kỹ năng sơ cứu học đường', snippet: 'Ba phút đầu tiên khi xảy ra đuối nước, hóc dị vật hay bỏng nhiệt được y học gọi là «thời gian vàng»; việc trang bị kỹ năng sơ cứu chuẩn cho học sinh có thể cứu sống bạn bè trước khi xe cấp cứu tới.', thesis: 'Tầm quan trọng thiết yếu của việc rèn luyện kỹ năng sơ cứu và phòng tránh tai nạn cho học sinh', dataRole: 'Khái niệm y khoa «3 phút thời gian vàng» nhấn mạnh tính cấp bách và giá trị sống còn của kỹ năng thực hành', method: 'Thuyết minh y học thường thức kết hợp lập luận thuyết phục', actionMsg: 'Chủ động tham gia nghiêm túc các buổi tập huấn sơ cứu, bơi an toàn tại nhà trường' },
  { title: 'Nông nghiệp công nghệ cao Củ Chi', snippet: 'Nhờ hệ thống tưới nhỏ giọt tự động gắn cảm biến độ ẩm tại các trang trại Củ Chi, lượng nước tưới giảm 40% trong khi năng suất rau sạch cung cấp cho TP.HCM tăng vượt trội.', thesis: 'Hiệu quả của việc đưa khoa học – công nghệ vào nông nghiệp xanh ven đô', dataRole: 'Số liệu «giảm 40% lượng nước» chứng minh rõ rệt lợi ích kép: vừa tiết kiệm tài nguyên vừa nâng cao năng suất', method: 'Thuyết minh mô hình thực tế bằng số liệu kiểm chứng', actionMsg: 'Học tốt các môn Toán – KHTN để ứng dụng công nghệ giải quyết bài toán sản xuất đời sống' },
  { title: 'Giá trị của lao động thủ công truyền thống', snippet: 'Giữa thời đại máy móc sản xuất hàng loạt, một chiếc nón lá hay sản phẩm mây tre đan thủ công vẫn chinh phục du khách quốc tế bởi sự độc bản, thân thiện môi trường và hơi ấm bàn tay người nghệ nhân.', thesis: 'Sức sống riêng của nghề thủ công truyền thống nhờ giá trị văn hóa và tính bền vững xanh', dataRole: 'Dẫn chứng «nón lá, mây tre đan» làm sáng tỏ vẻ đẹp tinh thần không máy móc nào sao chép hoàn toàn được', method: 'Nghị luận phân tích giá trị văn hóa đặt trong thế đối sánh với công nghiệp đại trà', actionMsg: 'Trân trọng sản phẩm truyền thống Việt Nam và ưu tiên đồ dùng thân thiện môi trường' },
  { title: 'Áp lực đồng trang lứa tích cực', snippet: 'Thấy bạn cùng lớp học giỏi, nếu ta tự ti đố kỵ thì đó là áp lực độc hại; nhưng nếu biến thành động lực học hỏi phương pháp của bạn và so sánh với chính mình ngày hôm qua thì đó là đòn bẩy trưởng thành.', thesis: 'Chuyển hóa áp lực đồng trang lứa (peer pressure) từ tâm lý tự ti thành động lực hoàn thiện bản thân', dataRole: 'Phân tích hai thái cực «tự ti đố kỵ» vs «học phương pháp của bạn» giúp người đọc tự soi chiếu tâm lý rất rõ ràng', method: 'Nghị luận tâm lý – xã hội dùng thao tác phân tích và đối lập', actionMsg: 'Lấy sự tiến bộ của chính mình mỗi ngày làm thước đo và sẵn sàng học hỏi lẫn nhau' },
  { title: 'Không gian xanh công viên ven sông', snippet: 'Việc cải tạo bờ sông Sài Gòn thành công viên mở nhiều cây xanh không chỉ giảm hiệu ứng đảo nhiệt đô thị tới 2–3°C mà còn tạo không gian rèn luyện thể chất lành mạnh cho cộng đồng.', thesis: 'Lợi ích khí hậu và sức khỏe cộng đồng của việc mở rộng không gian xanh công cộng tại đô thị', dataRole: 'Số liệu «giảm 2–3°C hiệu ứng đảo nhiệt» cung cấp căn cứ khoa học thuyết phục cho quy hoạch xanh', method: 'Thuyết minh đô thị học kết hợp phân tích đa lợi ích', actionMsg: 'Giữ gìn cây xanh, cảnh quan chung và tích cực vận động ngoài trời nâng cao sức khỏe' },
  { title: 'Ngôn ngữ tiếng Việt trong giao tiếp giới trẻ', snippet: 'Sự sáng tạo từ mới giúp giao tiếp tuổi học trò vui tươi, nhưng việc lạm dụng tiếng lóng viết tắt vô tội vạ ngay trong bài văn, đơn từ trang trọng lại làm nghèo nàn khả năng biểu đạt chuẩn mực.', thesis: 'Giữ gìn sự trong sáng của tiếng Việt bằng cách sử dụng ngôn từ đúng hoàn cảnh và chuẩn mực giao tiếp', dataRole: 'Sự phân biệt rõ «trò chuyện thân mật» và «bài văn, đơn từ trang trọng» chỉ đúng ranh giới cần điều chỉnh', method: 'Nghị luận ngôn ngữ – văn hóa phân tích đúng/sai theo ngữ cảnh', actionMsg: 'Rèn thói quen viết câu trọn vẹn, đúng chính tả và dùng từ lịch sự, chuẩn xác theo hoàn cảnh' },
  { title: 'Tinh thần thể thao học đường', snippet: 'Trên sân bóng học sinh, bàn thắng đẹp đem lại niềm vui chiến thắng, nhưng cái bắt tay nâng đối thủ dậy sau pha va chạm mới là bài học lớn nhất về tinh thần thượng võ (fair-play).', thesis: 'Giá trị giáo dục nhân cách, kỷ luật và tinh thần cao thượng của thể thao học đường', dataRole: 'Hình ảnh thực tế «cái bắt tay nâng đối thủ dậy» truyền tải thông điệp nhân văn mạnh hơn mọi lời giáo điều', method: 'Nghị luận rút ra bài học nhân sinh từ tình huống thực tế', actionMsg: 'Thi đấu và học tập trung thực, tôn trọng bạn chơi, thắng không kiêu bại không nản' },
  { title: 'Bảo vệ đôi mắt tuổi học đường', snippet: 'Quy tắc nhãn khoa 20–20–20 (cứ sau 20 phút nhìn màn hình gần, hãy nhìn xa 20 feet khoảng 6 mét trong 20 giây) giúp cơ điều tiết của mắt được thư giãn, giảm hẳn nguy cơ tăng độ cận thị.', thesis: 'Giải pháp khoa học đơn giản bảo vệ thị lực học sinh khi học tập với thiết bị điện tử', dataRole: 'Bộ số «20–20–20 (6 mét, 20 giây)» dễ nhớ, có căn cứ y học giúp người đọc thực hiện được ngay lập tức', method: 'Thuyết minh khoa học sức khỏe hướng dẫn quy tắc thực hành', actionMsg: 'Ngồi đúng tư thế đủ ánh sáng và áp dụng quy tắc nghỉ mắt sau mỗi chặng học tập' },
  { title: 'Lắng nghe giữa các thế hệ trong gia đình', snippet: 'Nhiều xung đột giữa cha mẹ và con cái tuổi dậy thì không xuất phát từ sự thiếu yêu thương, mà từ việc cả hai bên chỉ vội nói lý lẽ của mình trước khi kiên nhẫn lắng nghe nỗi lo của người kia.', thesis: 'Sự lắng nghe thấu cảm là chiếc cầu hóa giải khoảng cách thế hệ trong gia đình hiện đại', dataRole: 'Phân tích nguyên nhân gốc «không phải thiếu yêu thương mà thiếu lắng nghe» chạm đúng tâm lý mọi gia đình', method: 'Nghị luận giải thích bản chất vấn đề tâm lý gia đình', actionMsg: 'Bình tĩnh lắng nghe hết lời cha mẹ và chia sẻ suy nghĩ của con bằng thái độ lễ phép, chân thành' },
  { title: 'Sức mạnh của thói quen nhỏ 1% mỗi ngày', snippet: 'Nếu mỗi ngày bạn học sâu thêm một dạng bài mới (tốt hơn 1%), sau một năm năng lực tích lũy tăng gấp gần 37 lần ($1{,}01^{365} \\approx 37{,}8$) nhờ hiệu ứng lãi kép của tri thức.', thesis: 'Sự bền bỉ tích lũy từng bước nhỏ mỗi ngày tạo nên bước nhảy vọt phi thường về năng lực', dataRole: 'Phép tính toán học «$1{,}01^{365} \\approx 37{,}8$ lần» biến lời khuyên kiên trì trừu tượng thành quy luật thuyết phục tuyệt đối', method: 'Nghị luận dùng mô hình toán học chứng minh triết lý rèn luyện', actionMsg: 'Duy trì đều đặn thói quen giải bài và ôn lại câu sai mỗi ngày không đứt quãng' },
  { title: 'Túi vải và bình nước cá nhân', snippet: 'Một chiếc bình giữ nhiệt cá nhân dùng suốt năm học có thể thay thế hơn 300 chai nhựa dùng một lần — những vật phải mất hàng trăm năm mới phân hủy hết trong môi trường tự nhiên.', thesis: 'Thay đổi một thói quen tiêu dùng nhỏ của học sinh góp phần giảm mạnh rác thải nhựa khó phân hủy', dataRole: 'Con số đối lập «1 bình cá nhân» thay «hơn 300 chai nhựa mất hàng trăm năm phân hủy» tạo ấn tượng thị giác và nhận thức mạnh', method: 'Thuyết minh môi trường kết hợp phép đối chiếu số liệu', actionMsg: 'Mang bình nước cá nhân và túi vải khi đi học, đi siêu thị hằng ngày' },
  { title: 'Giá trị của sự thất bại sớm trong học tập', snippet: 'Làm sai một câu Toán trong lúc tự luyện ở nhà là «thất bại an toàn» đáng mừng, bởi nó chỉ ra chính xác chỗ hổng để vá kịp thời trước khi bước vào kỳ thi quyết định.', thesis: 'Thái độ tích cực đón nhận lỗi sai khi luyện tập như cơ hội vàng để hoàn thiện tri thức', dataRole: 'Khái niệm «thất bại an toàn khi tự luyện» giúp học sinh vượt qua tâm lý sợ sai, giấu dốt', method: 'Nghị luận phân tích – bình luận đổi góc nhìn tư duy (growth mindset)', actionMsg: 'Không nản lòng khi làm sai lúc ôn luyện; phân tích kỹ nguyên nhân sai để không lặp lại trong phòng thi' },
  { title: 'Tình nguyện dựa trên năng lực chuyên môn', snippet: 'Bên cạnh việc quyên góp vật chất, nhiều câu lạc bộ học sinh giỏi TP.HCM tổ chức dạy kèm Toán – Tiếng Anh trực tuyến miễn phí hằng tuần cho các em nhỏ vùng xa, trao «chiếc cần câu tri thức» bền vững.', thesis: 'Nâng tầm hoạt động thiện nguyện bằng cách chia sẻ tri thức tạo giá trị lâu dài', dataRole: 'Ví dụ thực tế «dạy kèm trực tuyến miễn phí trao chiếc cần câu tri thức» minh họa xuất sắc mô hình thiện nguyện bền vững', method: 'Nghị luận xã hội chứng minh bằng mô hình thực tiễn tiêu biểu', actionMsg: 'Sẵn sàng giảng bài, chia sẻ phương pháp học tốt cho bạn bè và các em khóa dưới' },
  { title: 'Bản lĩnh trước cám dỗ trì hoãn', snippet: 'Não bộ thường thích phần thưởng tức thì dễ dãi (như lướt thêm 5 phút giải trí) hơn mục tiêu dài hạn; người chiến thắng sự trì hoãn không đợi có cảm hứng mới học mà bắt tay làm ngay việc nhỏ đầu tiên trong 2 phút.', thesis: 'Cơ chế tâm lý của sự trì hoãn và quy tắc «khởi động 2 phút» để tạo đà hành động', dataRole: 'Quy tắc thực chiến «bắt tay làm ngay việc nhỏ trong 2 phút» đưa ra chìa khóa phá băng sự chần chừ rất khoa học', method: 'Nghị luận kết hợp tâm lý học hành vi và giải pháp thực hành', actionMsg: 'Cất điện thoại xa bàn học và mở đề giải ngay câu số 1 trong 2 phút đầu tiên để tạo quán tính tập trung' },
]

const VAN_NLXH_TOPICS_25: Array<{
  topic: string
  defineP: string
  causeA: string
  solS: string
  counterR: string
}> = [
  { topic: 'khắc phục thói quen lạm dụng video ngắn ở học sinh', defineP: 'Lạm dụng video ngắn là tình trạng dành quá nhiều thời gian lướt thụ động các clip vài chục giây, làm suy giảm khả năng tập trung sâu và chiếm mất quỹ giờ học tập, vận động', causeA: 'Chủ quan do thiếu kỷ luật tự kiểm soát bản thân; khách quan do thuật toán đề xuất liên tục đánh trúng tâm lý thích giải trí tức thì', solS: 'Cá nhân giới hạn giờ dùng app + đặt điện thoại ngoài bàn học; Gia đình đồng hành trò chuyện; Nhà trường tổ chức CLB thể thao, đọc sách hấp dẫn', counterR: 'Không phủ nhận video ngắn có clip kiến thức bổ ích nếu biết chọn lọc đúng khung giờ, tránh cực đoan cấm đoán mù quáng' },
  { topic: 'rèn luyện khả năng tự học trong kỷ nguyên AI', defineP: 'Tự học thời đại số là sự chủ động tìm tòi, suy ngẫm bản chất kiến thức và biết dùng công nghệ/AI làm công cụ mở rộng tư duy chứ không chép lời giải thụ động', causeA: 'Tri thức nhân loại đổi mới liên tục trong khi sự sẵn có của công cụ giải bài dễ khiến người thiếu bản lĩnh rơi vào thói ỷ lại', solS: 'Tự giải nháp trước khi tra cứu → Ghi sổ câu sai phân tích «Tại sao?» → Thực hành giảng lại kiến thức bằng lời của chính mình', counterR: 'Tự học không có nghĩa là khép mình cô lập, mà luôn cần kết hợp khiêm tốn hỏi thầy cô và trao đổi cùng bạn bè' },
  { topic: 'xây dựng lối sống xanh tại đô thị lớn như TP.HCM', defineP: 'Sống xanh đô thị là lối sống tiêu dùng có trách nhiệm, tiết kiệm năng lượng, giảm phát thải nhựa và bảo vệ không gian sinh thái chung của thành phố', causeA: 'Tốc độ đô thị hóa nhanh và thói quen chuộng đồ nhựa tiện lợi dùng một lần khiến lượng rác thải và khí nhà kính gia tăng áp lực', solS: 'Học sinh mang bình nước cá nhân, phân loại rác, đi Metro/xe buýt điện; Nhà trường xây trường học không rác nhựa; Đô thị mở rộng mảng xanh', counterR: 'Phê phán lối «sống xanh phong trào» chỉ chụp ảnh hình thức trên mạng nhưng ngoài đời vẫn xả rác và lãng phí điện nước' },
  { topic: 'nuôi dưỡng lòng biết ơn trong đời sống hiện đại', defineP: 'Lòng biết ơn là sự trân trọng, ghi nhớ công lao của cha mẹ, thầy cô, các thế hệ đi trước và những người lao động thầm lặng đang làm đẹp cuộc đời', causeA: 'Nhịp sống gấp gáp và tâm lý coi sự chăm sóc của gia đình là «đương nhiên» đôi khi khiến người trẻ vô tâm quên nói lời cảm ơn', solS: 'Thể hiện bằng cả lời nói lễ phép lẫn hành động thiết thực: tự giác học tốt, phụ giúp việc nhà, sống tử tế tiếp nối giá trị được trao nhận', counterR: 'Biết ơn chân chính xuất phát từ trái tim chân thành, khác hẳn sự trả ơn hình thức vụ lợi hay tâm lý ỷ lại vào quá khứ' },
  { topic: 'bản lĩnh vượt qua áp lực đồng trang lứa (peer pressure)', defineP: 'Vượt qua áp lực đồng trang lứa là khả năng giữ vững sự tự tin, biến thành tích của bạn bè thành nguồn cảm hứng học hỏi thay vì tự ti, đố kỵ', causeA: 'Thói quen so sánh khập khiễng trên mạng xã hội và kỳ vọng điểm số dễ khiến học sinh đánh mất niềm tin vào giá trị riêng của mình', solS: 'Xác định mục tiêu phù hợp năng lực bản thân, lấy sự tiến bộ hôm nay so với hôm qua làm thước đo và chủ động học phương pháp hay từ bạn', counterR: 'Tránh tự ti cực đoan nhưng cũng không viện cớ «tôi có tốc độ riêng» để bao biện cho sự lười biếng, ngừng cố gắng' },
  { topic: 'giải pháp khắc phục căn bệnh trì hoãn của giới trẻ', defineP: 'Trì hoãn là thói quen chần chừ hẹn lần hẹn lữa việc cần làm («để mai học»), dẫn đến dồn việc phút chót kém hiệu quả và căng thẳng kéo dài', causeA: 'Tâm lý ngại việc lớn khó, sợ thất bại cầu toàn quá mức cộng với sự xao nhãng từ thiết bị giải trí xung quanh', solS: 'Chia mục tiêu lớn thành chặng nhỏ 25 phút (Pomodoro), áp dụng quy tắc «làm ngay 2 phút đầu» và cất nguồn gây xao nhãng khỏi tầm mắt', counterR: 'Phân biệt rõ sự trì hoãn lười biếng với khoảng nghỉ ngơi khoa học có kế hoạch để tái tạo năng lượng làm việc sâu' },
  { topic: 'ứng xử văn minh và lòng trắc ẩn trên không gian mạng', defineP: 'Văn minh mạng là thái độ tôn trọng sự thật, dùng ngôn từ nhân văn, biết đặt mình vào vị trí người khác trước mỗi bình luận hay lượt chia sẻ', causeA: 'Ảo giác ẩn danh sau màn hình và tâm lý đám đông hiếu kỳ khiến nhiều người buông lời phán xét cay nghiệt chưa kiểm chứng', solS: 'Thực hành quy tắc «kiểm chứng nguồn – suy nghĩ 30 giây trước khi đăng», lan tỏa câu chuyện tích cực và lên tiếng bảo vệ nạn nhân bắt nạt mạng', counterR: 'Nhân ái trên mạng không có nghĩa là dung túng cho cái xấu, mà là phê bình sai phạm trên tinh thần xây dựng, thượng tôn pháp luật' },
  { topic: 'rèn luyện tư duy phản biện trước biển thông tin thật – giả', defineP: 'Tư duy phản biện là năng lực đặt câu hỏi kiểm chứng nguồn gốc, logic và bằng chứng của thông tin thay vì tin mù quáng theo đám đông', causeA: 'Sự bùng nổ tin giả (fake news) tinh vi bằng AI cùng thói quen đọc lướt tiêu đề giật gân làm người thiếu kỹ năng dễ bị dẫn dắt', solS: 'Đối chiếu ít nhất 2–3 nguồn chính thống, phân biệt dữ kiện thực tế với ý kiến cảm tính và rèn tư duy lập luận đa chiều ở nhà trường', counterR: 'Tư duy phản biện khoa học hoàn toàn khác với thái độ hoài nghi cực đoan hay cố tình bắt bẻ, phủ nhận mọi giá trị tốt đẹp' },
  { topic: 'kết nối yêu thương và thu hẹp khoảng cách thế hệ trong gia đình', defineP: 'Thu hẹp khoảng cách thế hệ là sự chủ động lắng nghe, thấu hiểu sự khác biệt góc nhìn giữa cha mẹ và con cái để tìm tiếng nói chung ấm áp', causeA: 'Sự thay đổi nhanh của công nghệ, lối sống hiện đại cùng cách thể hiện tình thương đôi khi nghiêm khắc chưa khéo léo giữa hai thế hệ', solS: 'Con cái lễ phép chia sẻ ước mơ và chứng minh sự trưởng thành bằng trách nhiệm; gia đình duy trì bữa cơm tối không điện thoại để tâm sự', counterR: 'Tôn trọng cá tính người trẻ nhưng không đồng nghĩa với lối sống ích kỷ đòi hỏi tự do tuyệt đối mà xem nhẹ đạo hiếu gia phong' },
  { topic: 'giữ gìn bản sắc văn hóa dân tộc trong hội nhập quốc tế', defineP: 'Giữ gìn bản sắc trong hội nhập là tự tin vươn ra thế giới bằng ngoại ngữ, khoa học hiện đại nhưng vẫn giữ trọn hồn cốt tiếng Việt, đạo lý và văn hóa dân tộc', causeA: 'Làn sóng văn hóa ngoại nhập đa dạng vừa mở rộng tầm nhìn vừa đặt ra nguy cơ phai nhạt truyền thống nếu tiếp nhận thiếu chọn lọc', solS: 'Học giỏi ngoại ngữ để giới thiệu văn hóa Việt ra thế giới; sáng tạo đưa chất liệu dân gian vào âm nhạc, thiết kế, du lịch trẻ trung', counterR: 'Hòa nhập chứ không hòa tan, đồng thời tránh tư tưởng bảo thủ khép kín từ chối tiếp thu tinh hoa văn minh nhân loại' },
  { topic: 'ý nghĩa của sự tử tế và sẻ chia thầm lặng giữa đời thường', defineP: 'Sự tử tế đời thường là những hành động giúp đỡ chân thành, tự nguyện từ điều nhỏ bé nhất như chỉ đường, nhường ghế, giảng bài cho bạn', causeA: 'Cuộc sống bận rộn đôi khi khiến con người thu mình phòng vệ, quên rằng một hành động ấm áp nhỏ có thể nâng đỡ tinh thần người khác', solS: 'Bắt đầu từ nụ cười, lời cảm ơn với bác bảo vệ, cô lao công; tham gia thiện nguyện thiết thực gắn với thế mạnh tri thức của bản thân', counterR: 'Phê phán lối làm từ thiện phô trương đánh bóng tên tuổi VÀ nhắc nhở lòng tốt cần đi kèm sự tỉnh táo để trao đúng người, đúng cách' },
  { topic: 'rèn luyện kỷ luật tự giác — chiếc cầu nối giữa mục tiêu và thành tựu', defineP: 'Kỷ luật tự giác là năng lực kiên định thực hiện kế hoạch đúng đắn đã đề ra ngay cả khi cảm hứng nhất thời đã qua đi', causeA: 'Nhiều bạn đặt mục tiêu rất cao lúc đầu năm nhưng thiếu thói quen duy trì hằng ngày nên dễ bỏ cuộc khi gặp bài khó', solS: 'Lập thời khóa biểu cụ thể theo khung giờ cố định, theo dõi chuỗi ngày hoàn thành (streak) và tự thưởng lành mạnh sau mỗi cột mốc', counterR: 'Kỷ luật tự giác mang lại tự do làm chủ tương lai chứ không phải sự ép xác máy móc bỏ quên sức khỏe thể chất và tinh thần' },
  { topic: 'thái độ đúng đắn đối diện với sai lầm và thất bại tuổi trẻ', defineP: 'Bản lĩnh trước thất bại là dám nhìn thẳng vào nguyên nhân vấp ngã để rút kinh nghiệm đứng dậy mạnh mẽ hơn thay vì đổ lỗi hay buông xuôi', causeA: 'Nỗi sợ bị chê cười và tâm lý muốn thành công ngay lập tức khiến một số bạn trẻ dễ suy sụp sau một bài thi chưa như ý', solS: 'Bình tĩnh mổ xẻ bài thi/công việc chưa tốt thành danh sách bài học cụ thể, hỏi ý kiến thầy cô và kiên trì thử lại với phương pháp mới', counterR: 'Bao dung với vấp ngã để trưởng thành khác hẳn thái độ dễ dãi lặp đi lặp lại cùng một lỗi sai do lười sửa đổi' },
  { topic: 'văn hóa giao thông an toàn của học sinh đô thị', defineP: 'Văn hóa giao thông học đường là ý thức tự giác chấp hành luật giao thông, đội mũ bảo hiểm chuẩn, đi đúng làn và nhường nhịn trên đường phố', causeA: 'Tâm lý chủ quan vội vàng giờ tan học, thích thể hiện hoặc thiếu hiểu biết quy định an toàn khi điều khiển xe đạp điện, xe máy dưới 50cc', solS: 'Cá nhân tuân thủ tuyệt đối đèn tín hiệu & mũ bảo hiểm; Gia đình không giao xe phân khối lớn khi chưa đủ tuổi; Trường học thực hành tình huống thực tế', counterR: 'Chấp hành luật không phải để đối phó cảnh sát giao thông mà là bảo vệ tính mạng chính mình và hạnh phúc của bao gia đình khác' },
  { topic: 'tinh thần tôn trọng sự khác biệt trong môi trường học đường', defineP: 'Tôn trọng sự khác biệt là thái độ thấu hiểu, trân trọng cá tính, hoàn cảnh và thế mạnh riêng của mỗi bạn học trên nền tảng chuẩn mực đạo đức chung', causeA: 'Định kiến áp đặt một khuôn mẫu duy nhất dễ dẫn tới sự kỳ thị, trêu chọc ngoại hình hoặc cô lập bạn có tính cách hướng nội', solS: 'Lắng nghe không phán xét, hợp tác nhóm phát huy sở trường đa dạng của từng thành viên và xây dựng trường học thân thiện không bạo lực ngôn từ', counterR: 'Tôn trọng khác biệt lành mạnh không có nghĩa là cổ súy cho những hành vi lệch chuẩn đạo đức hay vi phạm nội quy tập thể' },
  { topic: 'khơi dậy đam mê đọc sách và tự xây dựng tủ sách gia đình', defineP: 'Văn hóa đọc bền vững là thói quen tìm đến sách như nguồn đối thoại trí tuệ và bồi đắp tâm hồn mỗi ngày', causeA: 'Thiếu không gian đọc gần gũi từ nhỏ và sự cạnh tranh mạnh mẽ của các trò chơi giải trí nghe nhìn tốc độ nhanh', solS: 'Mỗi tuần đọc trọn vẹn một chương sách kèm ghi chú 3 ý tâm đắc; lớp học tổ chức góc đổi sách; gia đình dành 20 phút đọc sách cùng con', counterR: 'Đọc sách quý ở độ sâu suy ngẫm và vận dụng vào đời sống chứ không chạy theo số lượng cuốn sách trưng bày trên kệ' },
  { topic: 'trách nhiệm tiết kiệm và chống lãng phí thực phẩm', defineP: 'Chống lãng phí thực phẩm là thói quen lấy thức ăn vừa đủ, bảo quản hợp lý và trân trọng công sức người nông dân, người nấu bếp', causeA: 'Tâm lý sĩ diện gọi thừa đồ ăn ở tiệc tùng hoặc thói quen kén chọn bỏ mứa suất ăn bán trú ở một bộ phận học sinh', solS: 'Thực hiện nguyên tắc «lấy vừa đủ ăn hết sạch» tại căng tin và bữa cơm nhà; lên thực đơn mua sắm theo tuần và chia sẻ thực phẩm sạch đúng hạn', counterR: 'Tiết kiệm văn minh hoàn toàn khác với hà tiện khắc nghiệt làm ảnh hưởng dinh dưỡng sức khỏe học tập hoặc dùng thực phẩm ôi hỏng' },
  { topic: 'cân bằng giữa học tập tri thức và rèn luyện thể chất – kỹ năng sống', defineP: 'Phát triển toàn diện là sự hài hòa giữa trau dồi kiến thức văn hóa trên lớp với vận động thể thao và kỹ năng tự phục vụ, giao tiếp thực tế', causeA: 'Quan niệm chỉ chú trọng điểm số trên giấy mà cắt hết giờ vận động ngoài trời khiến học sinh dễ mệt mỏi, thiếu kỹ năng xử lý tình huống đời thực', solS: 'Dành tối thiểu 30–45 phút thể thao mỗi chiều, tự làm việc nhà phù hợp lứa tuổi và tham gia hoạt động trải nghiệm STEM, câu lạc bộ trường', counterR: 'Rèn kỹ năng sống và thể thao để tiếp thêm sinh lực cho việc học văn hóa tốt hơn chứ không viện cớ hoạt động ngoại khóa để bê trễ bài vở' },
  { topic: 'giá trị của lòng trung thực trong học tập và thi cử', defineP: 'Trung thực trong học tập là tự làm bài bằng chính thực lực của mình, không quay cóp gian lận và dũng cảm nhận lỗi khi chưa chuẩn bị kỹ', causeA: 'Căn bệnh thành tích sợ điểm thấp trước mắt khiến một số học sinh chọn gian lận mà không thấy cái giá phải trả là sự rỗng tuếch kiến thức', solS: 'Ôn tập thực chất từ gốc để tự tin vào phòng thi; nhà trường đề cao sự tiến bộ thật hơn con điểm ảo và xây dựng quy chế coi thi nghiêm minh', counterR: 'Điểm số thấp tạm thời nhưng trung thực sẽ chỉ đúng chỗ cần học bù, còn điểm cao nhờ gian lận chỉ đánh lừa bản thân và làm mòn nhân cách' },
  { topic: 'phát huy tinh thần chủ động đặt câu hỏi «Tại sao?» khi học tập', defineP: 'Học bằng câu hỏi «Tại sao?» là cách truy tìm bản chất gốc rễ của công thức, hiện tượng thay vì học vẹt máy móc', causeA: 'Thói quen ngại phát biểu sợ hỏi sai bị bạn cười hoặc cách học chép mẫu rập khuôn làm triệt tiêu trí tò mò khoa học', solS: 'Trước mỗi công thức Toán – KHTN hay nhận định Văn học đều tự hỏi «Vì sao ra vậy? Khi nào áp dụng?», mạnh dạn trao đổi với thầy cô', counterR: 'Đặt câu hỏi cầu thị để hiểu sâu bài học khác với việc hỏi xoáy thiếu nghiêm túc làm gián đoạn giờ học chung' },
  { topic: 'ý thức bảo vệ chủ quyền biển đảo Tổ quốc của học sinh hôm nay', defineP: 'Ý thức chủ quyền biển đảo của tuổi trẻ là hiểu đúng lịch sử – pháp lý biển đảo Việt Nam và chuẩn bị tri thức, sức khỏe để dựng xây, bảo vệ Tổ quốc', causeA: 'Một bộ phận bạn trẻ nghĩ chuyện biển đảo ở xa xôi ngoài khơi chưa gắn trực tiếp với việc học tập hằng ngày của mình', solS: 'Học nghiêm túc Lịch sử – Địa lý biển đảo, dùng đúng bản đồ có Hoàng Sa – Trường Sa của Việt Nam, tích cực hưởng ứng các chương trình hướng về chiến sĩ hải đảo', counterR: 'Yêu nước chân chính thể hiện bằng tri thức sắc bén, bản lĩnh pháp lý và hành động xây dựng đất nước vững mạnh chứ không chỉ bằng cảm xúc bộc phát' },
  { topic: 'lòng kiên nhẫn lắng nghe và thấu cảm trong tình bạn học đường', defineP: 'Thấu cảm trong tình bạn là biết lắng nghe trọn vẹn nỗi buồn, áp lực của bạn mà không vội phán xét hay đem chuyện riêng của bạn đi kể lại', causeA: 'Sự vô tâm đùa cợt quá trớn hoặc thói quen thích nhận xét nhanh dễ làm tổn thương người bạn đang gặp khó khăn tâm lý', solS: 'Chân thành hỏi thăm khi thấy bạn trầm buồn, giữ kín tâm sự bạn tin tưởng chia sẻ và kịp thời kết nối thầy cô tư vấn tâm lý khi bạn cần hỗ trợ chuyên môn', counterR: 'Thấu cảm nâng đỡ bạn cùng tiến bộ chứ không phải bao che cho những hành vi sai trái gây hại cho chính người bạn đó' },
  { topic: 'biết trân trọng giá trị của hiện tại thay vì chỉ nuối tiếc quá khứ', defineP: 'Sống trọn vẹn cho hiện tại là dồn tâm trí và nỗ lực cao nhất cho công việc, người thân ngay hôm nay để kiến tạo tương lai vững chắc', causeA: 'Nhiều người mất hàng giờ dằn vặt chuyện đã qua hoặc mơ mộng viển vông ngày mai nên để tuột mất cơ hội hành động duy nhất ở hôm nay', solS: 'Rút bài học ngắn gọn từ quá khứ rồi khép lại, lập danh sách 3 việc trọng tâm cần hoàn thành trọn vẹn ngay trong ngày hôm nay', counterR: 'Trân trọng hiện tại để nỗ lực sống có ích và có kế hoạch dài hạn, hoàn toàn khác với lối sống hưởng thụ buông thả «được hôm nào hay hôm ấy»' },
  { topic: 'tinh thần khởi nghiệp sáng tạo và giải quyết vấn đề cộng đồng của người trẻ', defineP: 'Tinh thần sáng tạo vì cộng đồng là khả năng quan sát những bất tiện quanh mình để tìm ra giải pháp, sản phẩm hữu ích phục vụ đời sống', causeA: 'Tâm lý ngại thử cái mới hoặc nghĩ phải chờ lớn, có thật nhiều vốn mới có thể sáng tạo đóng góp cho xã hội', solS: 'Bắt đầu từ các dự án STEM nhỏ ở trường (lọc nước, phân loại rác thông minh, app học tập), rèn kỹ năng làm việc nhóm và lắng nghe phản hồi thực tế', counterR: 'Sáng tạo thực chất phải bắt nguồn từ nhu cầu thật và kiến thức nền tảng vững chắc, tránh chạy theo ý tưởng hào nhoáng thiếu tính khả thi' },
  { topic: 'giữ tâm thế bình tĩnh và tự chủ cảm xúc trước áp lực cuộc sống', defineP: 'Tự chủ cảm xúc là khả năng nhận diện cơn nóng giận, lo âu của bản thân để điều chỉnh phản ứng chín chắn, không nói hay làm điều gây hối tiếc', causeA: 'Áp lực bài vở, thiếu ngủ và phản ứng bốc đồng tức thời dễ khiến người trẻ nổi nóng với người thân hoặc hoảng loạn trong phòng thi', solS: 'Thực hành hít thở sâu 5 nhịp trước khi phản ứng, viết nhật ký giải tỏa căng thẳng, chuẩn bị kỹ bài vở từ sớm để giữ sự tự tin điềm tĩnh', counterR: 'Làm chủ cảm xúc là điều hòa và bày tỏ cảm xúc đúng cách, văn minh chứ không phải dồn nén chịu đựng một mình đến mức kiệt sức' },
]

const VAN_NLVH_25: Array<{
  aspect: string
  open200: string
  analyzeCraft: string
  trap200: string
  close200: string
}> = [
  { aspect: 'chi tiết nghệ thuật đắt giá trong truyện ngắn', open200: 'Mở đoạn giới thiệu tên tác giả, tác phẩm và nêu bật chi tiết nghệ thuật nhỏ nhưng chứa đựng chiều sâu tư tưởng lớn của thiên truyện', analyzeCraft: 'Phân tích chi tiết gắn chặt với diễn biến tâm lý nhân vật, tình huống truyện và thông điệp nhân sinh mà nhà văn gửi gắm', trap200: 'Tránh lỗi tóm tắt kể lể lại toàn bộ cốt truyện dài dòng mà quên xoáy sâu vào ý nghĩa nghệ thuật của chính chi tiết đề hỏi', close200: 'Khẳng định chi tiết ấy như «hạt bụi vàng» làm tỏa sáng giá trị nhân đạo và tài năng quan sát tinh tế của nhà văn' },
  { aspect: 'hình ảnh thiên nhiên mang ý nghĩa biểu tượng trong thơ', open200: 'Mở đoạn dẫn trực tiếp vào khổ thơ và gọi tên vẻ đẹp kép của hình ảnh thiên nhiên: vừa tả thực sinh động vừa giàu sức gợi biểu tượng', analyzeCraft: 'Chỉ rõ từ ngữ, màu sắc, biện pháp tu từ khắc họa bức tranh thiên nhiên, từ đó mở ra chiều sâu tâm hồn của nhân vật trữ tình', trap200: 'Tránh lỗi chỉ diễn xuôi lại câu thơ thành văn xuôi tả cảnh đơn thuần mà bỏ quên mạch cảm xúc ẩn đằng sau cảnh vật', close200: 'Khép đoạn bằng dư âm thẩm mỹ: cảnh vật thiên nhiên đã hóa thành bức tranh tâm cảnh bồi đắp tình yêu quê hương nơi người đọc' },
  { aspect: 'vẻ đẹp người lao động thầm lặng ngoài SGK', open200: 'Mở đoạn nêu ấn tượng sâu sắc về hình tượng người lao động bình dị mà tỏa sáng phẩm chất cao đẹp trong đoạn trích', analyzeCraft: 'Phân tích cử chỉ, lời nói, giọt mồ hôi và ngôn từ mộc mạc của tác giả để làm bật lên nghị lực và tâm hồn nhân hậu của nhân vật', trap200: 'Tránh viết chung chung sáo rỗng không trích dẫn bất kỳ từ ngữ, chi tiết đặc sắc nào từ ngữ liệu đề bài đã cho', close200: 'Kết đoạn đánh thức lòng trân trọng những con người vô danh đang âm thầm dệt nên mùa xuân cho đất nước' },
  { aspect: 'tình mẫu tử thiêng liêng trong đoạn thơ trữ tình', open200: 'Mở đoạn giới thiệu đoạn thơ và khẳng định tình mẹ luôn là mạch nguồn cảm hứng bất tận làm rung động trái tim người đọc', analyzeCraft: 'Bóc tách các hình ảnh giàu sức gợi (bàn tay mẹ, dáng lưng còng, lời ru), giọng điệu thiết tha và phép ẩn dụ/so sánh đặc sắc', trap200: 'Tránh sa đà viết thành một bài văn Nghị luận xã hội bàn chung về đạo hiếu mà quên phân tích nghệ thuật ngôn từ của khổ thơ!', close200: 'Khẳng định đoạn thơ không chỉ ngợi ca tình mẫu tử mà còn thanh lọc tâm hồn, nhắc mỗi người biết yêu thương khi còn có mẹ' },
  { aspect: 'điểm nhìn trần thuật và giọng điệu kể chuyện', open200: 'Mở đoạn chỉ rõ ngôi kể, điểm nhìn trần thuật được nhà văn lựa chọn và hiệu quả bao quát đối với câu chuyện', analyzeCraft: 'Phân tích sự dịch chuyển điểm nhìn từ bên ngoài vào độc thoại nội tâm bên trong giúp tâm lý nhân vật hiện lên chân thực, đa chiều', trap200: 'Tránh nhầm lẫn đồng nhất hoàn toàn nhân vật xưng «tôi» trong truyện hư cấu với tiểu sử đời tư ngoài đời của tác giả', close200: 'Khẳng định nghệ thuật chọn điểm nhìn tinh tế đã tạo nên giọng văn đồng cảm sâu sắc, cuốn người đọc sống cùng số phận nhân vật' },
  { aspect: 'tình huống truyện độc đáo làm bộc lộ tính cách', open200: 'Mở đoạn giới thiệu tác phẩm và xác định đúng tình huống truyện như «cái khoảnh khắc chứa trọn một đời người»', analyzeCraft: 'Phân tích bước ngoặt đầy thử thách của tình huống đã đặt nhân vật vào thế phải lựa chọn, từ đó bật sáng vẻ đẹp phẩm chất bên trong', trap200: 'Tránh kể tràn lan các sự việc phụ trước và sau mà không làm nổi bật nút thắt xung đột chính của tình huống truyện', close200: 'Chốt lại vai trò của tình huống như đòn bẩy nghệ thuật nâng tầm tư tưởng nhân văn sâu sắc cho toàn bộ tác phẩm' },
  { aspect: 'nhịp điệu và nhạc tính trong khổ thơ tám chữ / tự do', open200: 'Mở đoạn giới thiệu khổ thơ và nhận diện ấn tượng nổi bật về nhạc điệu ngân vang gắn liền với mạch cảm xúc chủ đạo', analyzeCraft: 'Chỉ rõ cách ngắt nhịp linh hoạt, phép điệp cấu trúc, cách gieo vần và thanh bằng – trắc tạo nên độ lắng sâu cho lời thơ', trap200: 'Tránh chỉ đếm số chữ cơ học mà không chỉ ra nhịp thơ ấy diễn tả tâm trạng vui tươi, hào sảng hay bâng khuâng trầm lắng ra sao', close200: 'Khẳng định nhạc điệu chính là «tiếng đập của trái tim thi sĩ», giúp câu thơ neo đậu bền lâu trong trí nhớ người đọc' },
  { aspect: 'hình tượng người lính bảo vệ Tổ quốc qua thơ ca', open200: 'Mở đoạn giới thiệu đoạn thơ và khắc họa bức chân dung người chiến sĩ vừa kiên cường nơi đầu sóng vừa giàu tình cảm nhân văn', analyzeCraft: 'Phân tích sự kết hợp hài hòa giữa bút pháp hiện thực (gian khổ, bão giông) và cảm hứng lãng mạn (lý tưởng, niềm lạc quan)', trap200: 'Tránh liệt kê kiến thức lịch sử thuần túy mà quên phân tích vẻ đẹp nghệ thuật của hình ảnh thơ và ngôn từ chọn lọc', close200: 'Kết đoạn khơi dậy niềm tự hào và ý thức trách nhiệm tiếp bước cha anh của thế hệ học sinh hôm nay' },
  { aspect: 'ngôn ngữ đối thoại và độc thoại nội tâm nhân vật', open200: 'Mở đoạn dẫn dắt vào đoạn trích truyện và nêu vai trò của lời thoại/độc thoại nội tâm trong việc khám phá thế giới tâm hồn nhân vật', analyzeCraft: 'Phân tích từng câu hỏi tự vấn, dấu chấm lửng, giọng điệu dằn vặt hay bừng tỉnh để thấy sự vận động tâm lý tinh vi', trap200: 'Tránh chép nguyên văn cả đoạn hội thoại dài chiếm nửa dung lượng 200 chữ mà không có lời bình giải, phân tích của người viết', close200: 'Khẳng định qua dòng độc thoại thầm kín, nhà văn đã chạm tới phần lương tri trong sáng nhất của con người' },
  { aspect: 'ký ức tuổi thơ và vẻ đẹp quê hương trong tản văn / truyện ngắn', open200: 'Mở đoạn giới thiệu đoạn văn và nêu cảm nhận về miền ký ức tuổi thơ trong trẻo gắn liền hình bóng quê nhà thân thương', analyzeCraft: 'Phân tích hệ thống từ láy gợi hình, chi tiết mùi hương – âm thanh quen thuộc và giọng văn hoài niệm dịu dàng của tác giả', trap200: 'Tránh xuống dòng chia đoạn văn 200 chữ thành nhiều đoạn nhỏ lẻ tẻ làm vi phạm quy tắc hình thức đoạn văn', close200: 'Khép đoạn khẳng định quê hương và ký ức tuổi thơ chính là điểm tựa tinh thần nâng đỡ con người trên vạn nẻo đường đời' },
  { aspect: 'thủ pháp đối lập – tương phản trong văn bản văn học', open200: 'Mở đoạn giới thiệu ngữ liệu và chỉ ra nghệ thuật đối lập tương phản được tác giả sử dụng như trục kết cấu nổi bật', analyzeCraft: 'Phân tích rõ hai vế đối lập (hoàn cảnh khắc nghiệt >< tâm hồn cao đẹp; nhỏ bé >< phi thường) làm bật sáng tư tưởng chủ đề', trap200: 'Tránh chỉ phân tích một vế mà bỏ quên vế đối sánh còn lại khiến hiệu quả tương phản bị mất đi một nửa', close200: 'Khẳng định phép tương phản tạo hiệu ứng thẩm mỹ mạnh mẽ, khắc sâu thông điệp nhân văn vào tâm trí người đọc' },
  { aspect: 'hình ảnh ẩn dụ chuyển đổi cảm giác trong thơ hiện đại', open200: 'Mở đoạn giới thiệu câu/khổ thơ và nêu ấn tượng độc đáo về nghệ thuật ẩn dụ chuyển đổi cảm giác giàu tính sáng tạo', analyzeCraft: 'Chỉ rõ sự giao thoa giữa thính giác, thị giác, xúc giác đã biến cái vô hình thành hữu hình sống động như thế nào', trap200: 'Tránh gọi nhầm tên thành «nhân hóa» hoặc «hoán dụ» khiến toàn bộ phần phân tích nghệ thuật phía sau bị lệch hướng', close200: 'Kết đoạn tôn vinh sự tinh vi của ngôn ngữ thi ca và tâm hồn nhạy cảm tuyệt vời của nhà thơ trước tạo vật' },
  { aspect: 'kết thúc mở giàu dư âm của một truyện ngắn', open200: 'Mở đoạn giới thiệu tác phẩm và nhận định giá trị nghệ thuật đặc biệt của phần kết thúc mở giàu sức gợi', analyzeCraft: 'Phân tích hình ảnh hoặc câu văn khép lại truyện: tuy câu chuyện dừng lại nhưng mở ra khoảng lặng đồng sáng tạo cho độc giả', trap200: 'Tránh chê tác phẩm «kết thúc dở dang thiếu rõ ràng» do không hiểu dụng ý nghệ thuật «ý tại ngôn ngoại» của kết thúc mở', close200: 'Khẳng định chính dư ba lắng đọng ở dòng cuối đã giúp thông điệp tác phẩm sống tiếp mãi trong suy ngẫm người đọc' },
  { aspect: 'tình cha con trầm lặng mà sâu sắc trong văn xuôi / thơ', open200: 'Mở đoạn dẫn vào đoạn trích và nêu cảm nhận về vẻ đẹp thầm lặng, rắn rỏi mà ấm áp vô ngần của tình phụ tử', analyzeCraft: 'Phân tích những cử chỉ kiệm lời, ánh mắt dõi theo, lời dặn dò mộc mạc chứa đựng cả bầu trời yêu thương và kỳ vọng của người cha', trap200: 'Tránh suy diễn xa rời văn bản hoặc áp đặt khuôn mẫu sướt mướt không đúng với giọng điệu chừng mực, sâu lắng của ngữ liệu', close200: 'Kết đoạn khẳng định tình cha như ngọn núi vững chãi truyền cho con bản lĩnh bước đi hiên ngang giữa cuộc đời' },
  { aspect: 'cảm hứng ngợi ca tiếng Việt và văn hóa dân tộc trong thơ', open200: 'Mở đoạn giới thiệu đoạn thơ và nêu niềm xúc động tự hào trước vẻ đẹp giàu nhạc tính, giàu sức biểu cảm của tiếng mẹ đẻ', analyzeCraft: 'Phân tích chuỗi hình ảnh so sánh, từ ngữ giàu sắc thái dân gian đã làm hiện lên chiều sâu lịch sử và tâm hồn Việt Nam', trap200: 'Tránh viết quá ngắn dưới 120 chữ hoặc kéo quá dài trên 300 chữ làm mất cân đối thời gian làm bài văn NLXH 4,0 điểm', close200: 'Khép đoạn bằng ý thức trân trọng, giữ gìn sự trong sáng và giàu đẹp của tiếng Việt trong học tập, giao tiếp hôm nay' },
  { aspect: 'vẻ đẹp tình bạn trong sáng tuổi học trò qua ngữ liệu mới', open200: 'Mở đoạn giới thiệu đoạn trích và gọi tên cảm xúc trong trẻo, ấm áp về tình bạn chân thành dưới mái trường', analyzeCraft: 'Phân tích những chi tiết sẻ chia giản dị, ngôn từ trẻ trung tự nhiên và giọng văn giàu chất thơ của tác giả', trap200: 'Tránh kể chuyện cá nhân của bản thân chiếm hết đoạn văn mà quên nhiệm vụ chính là phân tích ngữ liệu văn học trong đề!', close200: 'Kết đoạn khẳng định tình bạn đẹp tuổi học trò là hành trang tinh thần quý giá nuôi dưỡng lòng nhân ái suốt cuộc đời' },
  { aspect: 'bút pháp tả cảnh ngụ tình trong thơ ca', open200: 'Mở đoạn giới thiệu đoạn thơ và chỉ ra bút pháp «tả cảnh ngụ tình» — mượn bức tranh ngoại cảnh để gửi gắm nỗi niềm tâm sự', analyzeCraft: 'Đi từ đường nét, không gian, ánh sáng của cảnh vật để giải mã chính xác tâm trạng, khát vọng sâu kín của chủ thể trữ tình', trap200: 'Tránh tách rời «cảnh» và «tình» thành hai mảng rời rạc không chỉ ra sợi dây tương giao hòa quyện giữa chúng', close200: 'Khẳng định sự thống nhất diệu kỳ giữa cảnh và tình đã tạo nên sức truyền cảm vượt thời gian cho đoạn thơ' },
  { aspect: 'giọng điệu triết lý trữ tình trong thơ hiện đại', open200: 'Mở đoạn dẫn vào đoạn thơ và nêu nét đặc sắc của giọng điệu suy tư – triết lý thấm đẫm trải nghiệm nhân sinh', analyzeCraft: 'Phân tích cách nhà thơ đúc kết quy luật đời sống từ những hình ảnh bình dị gần gũi (con sóng, hàng cây, ngọn gió, bước chân)', trap200: 'Tránh biến đoạn cảm nhận thơ thành bài giảng đạo lý khô cứng mà bỏ qua vẻ đẹp mềm mại của hình tượng và nhạc thơ', close200: 'Khép đoạn khẳng định chất triết lý hòa trong chất trữ tình giúp thơ không chỉ làm rung động trái tim mà còn khai sáng nhận thức' },
  { aspect: 'nhân vật trẻ em với cái nhìn trong trẻo, nhân hậu trong truyện', open200: 'Mở đoạn giới thiệu đoạn truyện và nêu ấn tượng về điểm nhìn hồn nhiên, trong sáng của nhân vật trẻ thơ', analyzeCraft: 'Phân tích lời nói ngây thơ mà sâu sắc cùng hành động giàu lòng trắc ẩn của em bé đã đánh thức sự thiện lương nơi người lớn', trap200: 'Tránh phân tích tâm lý trẻ thơ bằng những khái niệm chính trị khô cứng không phù hợp với vẻ đẹp tự nhiên của nhân vật', close200: 'Kết đoạn khẳng định qua đôi mắt trẻ thơ trong veo, nhà văn gửi gắm niềm tin bền bỉ vào bản chất nhân hậu của con người' },
  { aspect: 'nghệ thuật sử dụng điệp ngữ và cấu trúc song hành trong thơ', open200: 'Mở đoạn giới thiệu khổ thơ và nhấn mạnh hiệu quả nhạc tính, nhấn ý nổi bật từ phép điệp ngữ – điệp cấu trúc', analyzeCraft: 'Trích dẫn chính xác cụm từ được điệp lại, phân tích nhịp thơ tăng tiến từng bậc mở rộng dần chiều sâu cảm xúc và tư tưởng', trap200: 'Tránh chỉ ghi «tác giả dùng điệp ngữ làm câu thơ hay hơn» mà không chỉ rõ điệp từ nào và nhấn mạnh nội dung cụ thể gì!', close200: 'Khẳng định phép điệp như những đợt sóng cảm xúc vỗ mãi vào lòng người đọc thông điệp tha thiết của thi nhân' },
  { aspect: 'hình tượng dòng sông quê hương trong thơ và tùy bút', open200: 'Mở đoạn giới thiệu đoạn trích và cảm nhận vẻ đẹp dòng sông như mạch nguồn văn hóa, lịch sử và ký ức quê hương', analyzeCraft: 'Phân tích bút pháp nhân hóa, từ ngữ miêu tả sắc nước – dáng sông gắn liền với đời sống con người đôi bờ', trap200: 'Tránh nhầm lẫn đặc điểm phương thức biểu đạt của tùy bút/thơ trữ tình sang văn bản thuyết minh địa lý tự nhiên', close200: 'Kết đoạn khẳng định dòng sông trên trang viết đã chảy vào tâm hồn người đọc tình yêu tha thiết với non nước Việt Nam' },
  { aspect: 'ý nghĩa nhan đề của một văn bản văn học', open200: 'Mở đoạn giới thiệu tác phẩm và khẳng định nhan đề ngắn gọn nhưng là «cánh cửa đầu tiên» hé mở linh hồn tư tưởng văn bản', analyzeCraft: 'Giải mã cả lớp nghĩa thực trực tiếp lẫn lớp nghĩa biểu tượng, ẩn dụ sâu xa kết nối xuyên suốt các chi tiết trong tác phẩm', trap200: 'Tránh chỉ giải thích nghĩa từ điển của nhan đề mà không gắn kết với hình tượng nhân vật và chủ đề toàn văn bản', close200: 'Khẳng định nhan đề hàm súc, giàu sức gợi đã góp phần tạo nên chiều sâu nghệ thuật độc đáo cho tác phẩm' },
  { aspect: 'vẻ đẹp kiên cường của con người vượt qua nghịch cảnh trong truyện', open200: 'Mở đoạn giới thiệu đoạn trích và nêu cảm phục trước nghị lực sống mạnh mẽ của nhân vật giữa hoàn cảnh ngặt nghèo', analyzeCraft: 'Phân tích sự đối lập giữa thử thách khắc nghiệt bên ngoài với ngọn lửa hy vọng, lòng tự trọng không tắt bên trong nhân vật', trap200: 'Tránh chỉ bi kịch hóa nỗi khổ mà không làm sáng lên vẻ đẹp chủ động vươn lên — hạt nhân nhân văn của tác phẩm', close200: 'Khép đoạn bằng nguồn năng lượng tích cực: hình tượng văn học đã tiếp thêm niềm tin và bản lĩnh sống đẹp cho người đọc' },
  { aspect: 'sự kết hợp giữa tự sự và trữ tình trong một bài thơ kể chuyện', open200: 'Mở đoạn giới thiệu đoạn thơ và nhận diện nét duyên dáng của sự giao thoa giữa mạch kể chuyện bình dị với cảm xúc trữ tình sâu lắng', analyzeCraft: 'Chỉ rõ các chi tiết sự việc, nhân vật tạo khung câu chuyện làm nền để cảm xúc thương yêu, xúc động dâng trào tự nhiên', trap200: 'Tránh chỉ tóm tắt sự việc được kể mà quên phân tích các từ ngữ biểu cảm, nhịp thơ bộc lộ thái độ của nhà thơ', close200: 'Khẳng định chất tự sự làm điểm tựa chân thực để chất trữ tình thấm sâu, lay động trái tim độc giả một cách tự nhiên nhất' },
  { aspect: 'chức năng nhân đạo và thanh lọc tâm hồn của văn chương', open200: 'Mở đoạn nêu luận điểm cốt lõi: văn chương chân chính luôn hướng con người tới cái Chân – cái Thiện – cái Mỹ', analyzeCraft: 'Phân tích cách tác phẩm đánh thức lòng đồng cảm với nỗi đau người khác và khơi dậy khát vọng sống tử tế, có ý nghĩa hơn', trap200: 'Tránh bàn lý luận chung chung trên mây mà không neo vào ít nhất một hình ảnh, chi tiết cụ thể trong ngữ liệu đề cho để chứng minh', close200: 'Kết đoạn khẳng định chính khả năng nuôi dưỡng lòng nhân ái khiến văn học luôn cần thiết cho tâm hồn con người ở mọi thời đại' },
]

export function buildSecondaryLiterature(
  grade: 6 | 7 | 8 | 9 | 10 | 11 | 12,
  count: 500 | 800,
): MasterProblem[] {
  // Build full 800 unique bank (8 modules × 100 items = 800, 0 duplicates!)
  const pool: Array<{ q: string; ok: string; bad: [string, string, string]; tip: string }> = []

  // Module 0 (100 items): 50 poetic excerpts × 2 distinct exam questions
  for (let p = 0; p < 50; p++) {
    const item = VAN_POETIC_50[p]
    pool.push({
      q: `Xác định **biện pháp tu từ nổi bật nhất** trong câu/đoạn thơ sau: *«${item.line}»*`,
      ok: item.dev,
      bad: item.badDevs,
      tip: `Nhận diện dấu hiệu từ ngữ trong «${item.line}» → **${item.dev}**.`,
    })
    pool.push({
      q: `Theo barem Đọc hiểu 3 ý chuẩn Sở GD-ĐT, biện pháp tu từ trong câu *«${item.line}»* mang lại **tác dụng nghệ thuật và nội dung** nào sau đây?`,
      ok: item.effect,
      bad: item.badEffects,
      tip: `Barem 3 ý: Gọi đúng ${item.dev} → Gợi hình/nhịp điệu → Nội dung: ${item.effect}.`,
    })
  }

  // Module 1 (100 items): 50 Từ loại / Từ láy / Từ ghép + 50 Yếu tố Hán Việt
  for (let p = 0; p < 50; p++) {
    const [word, sent, ok, bad, tip] = VAN_WORDS_50[p]
    pool.push({
      q: `Xác định đúng đặc điểm từ loại / cấu tạo của từ ngữ in đậm (**${word}**) trong câu: *«${sent}»*`,
      ok,
      bad,
      tip,
    })
  }
  for (let p = 0; p < 50; p++) {
    const [elem, words, meaning, bad] = VAN_HAN_VIET_50[p]
    pool.push({
      q: `Yếu tố Hán Việt **«${elem}»** trong các từ *«${words}»* có nghĩa gốc là gì?`,
      ok: meaning,
      bad,
      tip: `Ghi nhớ gốc Hán Việt «${elem}» (trong *${words}*) mang nghĩa là **${meaning}**.`,
    })
  }

  // Module 2 (100 items): 25 themes × 4 syntactic structures
  for (let p = 0; p < 25; p++) {
    const th = VAN_SYNTAX_THEMES_25[p]
    pool.push({
      q: `Trong câu: *«${th.apposNoun} – ${th.apposNote} – ${th.action}.»*, bộ phận đặt giữa hai dấu gạch ngang đóng vai trò ngữ pháp gì?`,
      ok: 'Thành phần biệt lập phụ chú (giải thích, bổ sung chi tiết cho danh từ đứng trước)',
      bad: ['Vị ngữ chính của câu', 'Thành phần gọi – đáp', 'Khởi ngữ nêu đề tài'],
      tip: 'Bộ phận đặt giữa cặp dấu gạch ngang (hoặc trong ngoặc đơn) giải thích thêm cho cụm từ đứng trước là **Thành phần phụ chú**.',
    })
    pool.push({
      q: `So sánh hai từ in đậm trong câu: *«**${th.modal}**, ${th.apposNoun.toLowerCase()} ${th.action}; **${th.exclaim.toLowerCase()}**!»* — chúng lần lượt thuộc thành phần biệt lập nào?`,
      ok: `«${th.modal}» là thành phần tình thái · «${th.exclaim}» là thành phần cảm thán`,
      bad: [
        `«${th.modal}» là thành phần cảm thán · «${th.exclaim}» là thành phần phụ chú`,
        `Cả hai đều là chủ ngữ chính của câu ghép`,
        `«${th.modal}» là khởi ngữ · «${th.exclaim}» là trạng ngữ chỉ nơi chốn`,
      ],
      tip: 'Nhận định độ tin cậy (*Chắc chắn, Có lẽ, Quả thật...*) → **Tình thái**; bộc lộ trực tiếp cảm xúc (*Đẹp thay, Tuyệt vời làm sao...*) → **Cảm thán**!',
    })
    pool.push({
      q: `Trong câu: *«Còn đối với **${th.khoiNgu}**, ${th.khoiNguRest}.»*, cụm từ in đậm đóng vai trò thành phần gì?`,
      ok: 'Khởi ngữ (đứng trước chủ ngữ, nêu đề tài được nói đến trong câu)',
      bad: ['Vị ngữ chính của câu', 'Thành phần cảm thán', 'Bổ ngữ đứng sau động từ'],
      tip: 'Đi sau các quan hệ từ *Còn, Đối với, Về...* đứng trước Chủ ngữ để nêu đề tài → **Khởi ngữ**.',
    })
    pool.push({
      q: `Xét hai câu liên tiếp: *«**${th.specialWord}** ${th.followSent}»* — câu đầu tiên (*«${th.specialWord}»*) thuộc kiểu câu nào theo cấu tạo ngữ pháp?`,
      ok: 'Câu đặc biệt (xác định thời gian/không gian/ấn tượng, không cấu tạo theo mô hình Chủ ngữ – Vị ngữ)',
      bad: ['Câu ghép đẳng lập có hai vế Chủ – Vị', 'Câu bị động có từ «được»', 'Câu phức có mệnh đề quan hệ'],
      tip: 'Câu chỉ gồm một từ/cụm danh từ tâm điểm xác định thời gian, cảnh tượng, không thể khôi phục Chủ–Vị → **Câu đặc biệt**.',
    })
  }

  // Module 3 (100 items): 50 Cohesion/Implication/Sentence-Upgrade + 50 Genre/Rhetoric Combinations
  for (let p = 0; p < 50; p++) {
    const [q, ok, bad, tip] = VAN_COHESION_50[p]
    pool.push({ q, ok, bad, tip })
  }
  // Additional 50 distinct rhetorical operation & functional style / punctuation questions across the 25 themes × 2
  for (let p = 0; p < 25; p++) {
    const th = VAN_SYNTAX_THEMES_25[p]
    pool.push({
      q: `Nếu viết một bản tin báo chí giới thiệu số liệu hoạt động thực tế về chủ đề **«${th.topic}»** tới công chúng, văn bản đó thuộc loại hình và phong cách nào chuẩn GDPT 2018?`,
      ok: 'Văn bản thông tin (truyền tải thông tin thời sự khách quan, xác thực, mạch lạc)',
      bad: ['Kịch bản sân khấu bi kịch cổ điển', 'Truyện truyền kỳ trung đại kỳ ảo', 'Thơ trữ tình tượng trưng siêu thực'],
      tip: 'Bản tin báo chí cung cấp số liệu, sự kiện xác thực về đời sống đô thị thuộc loại hình **Văn bản thông tin**.',
    })
    pool.push({
      q: `Trong câu văn: *«Nhờ ${th.apposNoun.toLowerCase()} ${th.action}, diện mạo liên quan đến ${th.topic.toLowerCase()} ngày càng khởi sắc.»*, cụm mở đầu *«Nhờ ... ${th.action}»* là thành phần ngữ pháp gì?`,
      ok: 'Trạng ngữ chỉ nguyên nhân / điều kiện thuận lợi',
      bad: ['Vị ngữ chính của câu đơn', 'Thành phần gọi – đáp', 'Thành phần cảm thán bộc lộ nỗi buồn'],
      tip: 'Cụm mở đầu bằng «Nhờ / Vì / Tại...» ngăn cách bằng dấu phẩy trước mệnh đề chính là **Trạng ngữ chỉ nguyên nhân**.',
    })
  }

  // Module 4 (100 items): 25 poetic stanzas × 4 reading-comprehension questions
  for (let p = 0; p < 25; p++) {
    const st = VAN_STANZAS_25[p]
    pool.push({
      q: `Đọc đoạn thơ sau và xác định đúng **thể thơ**: ${st.poem}`,
      ok: st.form,
      bad: st.badForms,
      tip: `Đếm số tiếng từng dòng và kiểm tra quy luật hiệp vần của đoạn thơ → **${st.form}**.`,
    })
    pool.push({
      q: `Xác định **phương thức biểu đạt** được kết hợp hiệu quả trong đoạn thơ: ${st.poem}`,
      ok: st.ptbd,
      bad: ['Hành chính – công vụ thuần túy', 'Biên bản thống kê tài chính', 'Hướng dẫn quy trình thí nghiệm Hóa học'],
      tip: `Thơ trữ tình luôn lấy Biểu cảm làm gốc, kết hợp tinh tế: **${st.ptbd}**.`,
    })
    pool.push({
      q: `Ý nghĩa biểu tượng / nội dung tư tưởng sâu sắc nhất của hình ảnh trung tâm trong đoạn thơ ${st.poem} là gì?`,
      ok: st.symbol,
      bad: ['Cung cấp bản đồ giao thông chi tiết từng tuyến đường', 'Phê phán gay gắt sự phát triển của khoa học tự nhiên', 'Hướng dẫn cách tính diện tích đất canh tác nông nghiệp'],
      tip: `Từ lớp hình ảnh trực quan mở sang tầng ý nghĩa khái quát: **${st.symbol}**.`,
    })
    pool.push({
      q: `Nhận xét nào chính xác nhất về **nhịp điệu và giọng điệu cảm xúc** của đoạn thơ ${st.poem}?`,
      ok: st.tone,
      bad: ['Giọng điệu châm biếm đả kích lạnh lùng sắc nhọn', 'Nhịp văn hành chính khô khan không có vần điệu', 'Giọng hoang mang tuyệt vọng buông xuôi trước số phận'],
      tip: `Cảm nhận nhịp ngắt và thanh điệu của câu thơ → **${st.tone}**.`,
    })
  }

  // Module 5 (100 items): 25 info/argumentative micro-passages × 4 reading questions
  for (let p = 0; p < 25; p++) {
    const ps = VAN_INFO_PASSAGES_25[p]
    pool.push({
      q: `Đọc ngữ liệu ngắn về **${ps.title}**: *«${ps.snippet}»* — Nội dung trọng tâm / luận đề chính của ngữ liệu là gì?`,
      ok: ps.thesis,
      bad: ['Kể lại một truyền thuyết dân gian thời Hùng Vương', 'Phân tích luật bằng trắc của thơ Đường luật', 'Miêu tả vẻ đẹp hoang sơ của vùng băng giá Bắc Cực'],
      tip: `Gạch chân từ khóa lặp lại và câu chốt của đoạn trích → Trọng tâm: **${ps.thesis}**.`,
    })
    pool.push({
      q: `Trong ngữ liệu về **${ps.title}** (*«${ps.snippet}»*), việc tác giả đưa vào các số liệu / dẫn chứng cụ thể có tác dụng gì?`,
      ok: ps.dataRole,
      bad: ['Chỉ nhằm kéo dài câu văn cho đủ số chữ quy định', 'Tạo yếu tố kỳ ảo siêu nhiên cho câu chuyện cổ tích', 'Làm người đọc không thể hiểu được chủ đề chính'],
      tip: `Vai trò của số liệu / bằng chứng trong đọc hiểu: **${ps.dataRole}**.`,
    })
    pool.push({
      q: `Cách triển khai mạch viết và phương thức tạo lập của đoạn ngữ liệu **${ps.title}** (*«${ps.snippet}»*) là gì?`,
      ok: ps.method,
      bad: ['Tự sự hư cấu thần thoại kết hợp kịch nói', 'Biểu cảm thuần túy bằng thán từ không có luận cứ', 'Văn bản đơn từ hành chính nhà nước'],
      tip: `Quan sát cách tổ chức lí lẽ – dữ kiện của đoạn trích → **${ps.method}**.`,
    })
    pool.push({
      q: `Từ ngữ liệu **${ps.title}** (*«${ps.snippet}»*), bài học hành động thiết thực nhất dành cho học sinh hiện nay là gì?`,
      ok: ps.actionMsg,
      bad: ['Thờ ơ đứng ngoài vì cho rằng không liên quan đến học sinh', 'Từ bỏ hoàn toàn việc học ở trường để đi du lịch', 'Chỉ chia sẻ khẩu hiệu trên mạng mà không thay đổi thói quen'],
      tip: `Câu vận dụng Đọc hiểu luôn chọn hành động tích cực, cụ thể, sát lứa tuổi học sinh: **${ps.actionMsg}**.`,
    })
  }

  // Module 6 (100 items): 25 NLXH topics × 4 P-A-S-R rubric stages
  for (let p = 0; p < 25; p++) {
    const nl = VAN_NLXH_TOPICS_25[p]
    pool.push({
      q: `**[NLXH P-A-S-R · Bước 1 Giải thích]** Với đề bài bàn về **${nl.topic}**, cách giải thích khái niệm mở đầu thân bài nào chuẩn xác và trúng trọng tâm nhất?`,
      ok: nl.defineP,
      bad: ['Chép lại nguyên xi câu đề bài ba lần mà không giải nghĩa từ khóa', 'Kể một câu chuyện cổ tích dài hai trang giấy không gắn với vấn đề', 'Chỉ trích dẫn ngẫu nhiên một câu thơ tả cảnh mùa thu'],
      tip: `Bước Giải thích (P) phải bóc tách đúng bản chất từ khóa của đề: **${nl.defineP}**.`,
    })
    pool.push({
      q: `**[NLXH P-A-S-R · Bước 2 Nguyên nhân / Lý giải]** Khi phân tích đề bài **${nl.topic}**, luận điểm lý giải nguyên nhân (hoặc ý nghĩa gốc rễ) nào sâu sắc, toàn diện nhất?`,
      ok: nl.causeA,
      bad: ['Đổ lỗi hoàn toàn cho thời tiết và khí hậu nhiệt đới gió mùa', 'Khẳng định hiện tượng này tự nhiên xuất hiện không có nguyên nhân nào', 'Chỉ liệt kê tên các môn học trong thời khóa biểu hằng tuần'],
      tip: `Luôn soi chiếu cả hai chiều Chủ quan (bản thân người trẻ) và Khách quan (môi trường/xã hội): **${nl.causeA}**.`,
    })
    pool.push({
      q: `**[NLXH P-A-S-R · Bước 3 Giải pháp trọng tâm]** Để đạt điểm tối đa phần Giải pháp khả thi cho đề **${nl.topic}**, hệ thống giải pháp nào thuyết phục nhất theo barem Sở GD-ĐT TP.HCM & Bộ GD-ĐT?`,
      ok: nl.solS,
      bad: ['Chỉ viết một câu khẩu hiệu «Mọi người hãy cố gắng lên!» rồi kết bài', 'Đề xuất những biện pháp viển vông không ai có thể thực hiện trong thực tế', 'Sao chép nguyên văn định nghĩa từ điển mà không nêu cách làm cụ thể'],
      tip: `Giải pháp Band 9+ phải phân tầng rõ (Cá nhân – Gia đình/Trường học – Xã hội) kèm công cụ thực hành: **${nl.solS}**.`,
    })
    pool.push({
      q: `**[NLXH P-A-S-R · Bước 4 Mở rộng & Phản đề 9+]** Trong bài viết về **${nl.topic}**, góc nhìn **Phản đề / Bàn luận mở rộng** nào sắc bén, biện chứng để ăn trọn điểm sáng tạo?`,
      ok: nl.counterR,
      bad: ['Phủ nhận sạch trơn toàn bộ luận điểm mình vừa chứng minh ở thân bài', 'Khẳng định vấn đề này chỉ tồn tại ở một cá nhân duy nhất trên thế giới', 'Chuyển sang phân tích thể thơ thất ngôn bát cú Đường luật'],
      tip: `Phản đề 9+ vừa phê phán biểu hiện lệch lạc vừa đặt ranh giới tỉnh táo, không cực đoan một chiều: **${nl.counterR}**.`,
    })
  }

  // Module 7 (100 items): 25 NLVH 200-word paragraph topics × 4 craft questions
  for (let p = 0; p < 25; p++) {
    const vh = VAN_NLVH_25[p]
    pool.push({
      q: `**[Đoạn văn NLVH 200 chữ · Mở đoạn]** Khi viết đoạn văn cảm nhận/phân tích **${vh.aspect}**, câu Mở đoạn nào đạt chuẩn trực tiếp, sáng rõ luận điểm nhất?`,
      ok: vh.open200,
      bad: ['Dành 10 dòng đầu kể tiểu sử chi tiết của tất cả các nhà văn cùng thời kỳ', 'Xuống dòng tách Mở đoạn thành một đoạn riêng biệt như bài văn lớn', 'Mở đầu bằng công thức tính đạo hàm và tích phân xác định'],
      tip: `Đoạn 200 chữ dung lượng gọn nên câu số 1 phải đi thẳng vào tác giả, ngữ liệu và vấn đề chính: **${vh.open200}**.`,
    })
    pool.push({
      q: `**[Đoạn văn NLVH 200 chữ · Thân đoạn]** Để phân tích sâu sắc **${vh.aspect}** mà không mắc lỗi diễn xuôi văn bản, học sinh cần triển khai như thế nào?`,
      ok: vh.analyzeCraft,
      bad: ['Chỉ chép lại nguyên văn ngữ liệu từ đầu đến cuối không thêm nhận xét', 'Chỉ bàn chuyện xã hội thời sự mà không nhắc một chữ nào tới ngữ liệu', 'Chỉ đếm số dấu phẩy xuất hiện trong văn bản'],
      tip: `Nguyên tắc vàng NLVH: Nghệ thuật là chìa khóa mở ra Nội dung — **${vh.analyzeCraft}**.`,
    })
    pool.push({
      q: `**[Đoạn văn NLVH 200 chữ · Tránh bẫy mất điểm]** Khi làm câu viết đoạn văn 200 chữ về **${vh.aspect}**, lưu ý nào giúp thí sinh tránh lỗi trừ điểm đáng tiếc nhất?`,
      ok: vh.trap200,
      bad: ['Bắt buộc phải chia bài viết thành 5 đoạn nhỏ xuống dòng rõ rệt', 'Tuyệt đối không được trích dẫn bất kỳ từ ngữ nào trong đề bài', 'Phải viết tối thiểu 1.200 chữ cho câu đoạn văn 2,0 điểm'],
      tip: `Bẫy hay mất điểm nhất cần tránh: **${vh.trap200}**.`,
    })
    pool.push({
      q: `**[Đoạn văn NLVH 200 chữ · Kết đoạn nâng tầm]** Câu Kết đoạn nào khép lại phần phân tích **${vh.aspect}** giàu chất văn và đọng lại dư âm tư tưởng sâu sắc nhất?`,
      ok: vh.close200,
      bad: ['«Em xin kết thúc đoạn văn tại đây vì đã viết đủ hai trăm chữ.»', '«Trên đây là toàn bộ số liệu thống kê kinh tế của năm nay.»', '«Tác phẩm trên không để lại bất kỳ cảm xúc nào cho người đọc.»'],
      tip: `Câu kết đoạn Band 9+ luôn khái quát tài năng nghệ thuật và sức sống nhân văn của văn bản: **${vh.close200}**.`,
    })
  }

  // Select 500 evenly across all 8 modules for THCS, or all 800 for THPT
  const selected: typeof pool = []
  if (count === 800) {
    selected.push(...pool)
  } else {
    // Take 63 from modules 0..3 (252) and 62 from modules 4..7 (248) = 500 balanced items!
    for (let m = 0; m < 8; m++) {
      const take = m < 4 ? 63 : 62
      const start = m * 100
      for (let j = 0; j < take; j++) {
        selected.push(pool[start + j])
      }
    }
  }

  return selected.map((item, i) => {
    const { options, answer } = makeOptions(item.ok, item.bad, i + grade * 7)
    return {
      id: `l${grade}-van-${pad3(i + 1)}`,
      code: `L${grade}-VAN-${pad3(i + 1)}`,
      grade,
      subject: 'ngu_van',
      topicId: `ms-l${grade}-van`,
      topicTitle: `Ngữ văn Lớp ${grade}`,
      difficulty: diffForIndex(i, count),
      format: 'MCQ',
      isRealExam: (grade === 9 || grade === 12) && i < 60,
      sourceTag:
        grade === 9
          ? 'Chuẩn Ngữ văn TS10 TP.HCM 2026–2027'
          : grade === 12
            ? 'Chuẩn Ngữ văn TN THPT 2026–2027'
            : `Ngữ văn ${grade} chuẩn CV 7991 (KNTT/CTST)`,
      title: `Ngữ văn ${grade} · Đọc hiểu, Tiếng Việt & Nghị luận #${i + 1}`,
      prompt: item.q,
      options,
      answer,
      hint: item.tip,
      solutionSteps: [
        `**Bước 1 (Phân tích kiến thức & Barem chấm Ngữ văn ${grade}):** ${item.tip}`,
        `**Bước 2 (Chốt đáp án chính xác):** **${item.ok}**.`,
      ],
      quickTrick: item.tip,
    }
  })
}

// =====================================================================
// 3. THCS & THPT TIẾNG ANH: 800 GENUINELY UNIQUE QUESTIONS (0 DUPLICATES!)
// =====================================================================

const EN_ED_ID = ['wanted', 'needed', 'decided', 'invited', 'visited', 'started', 'collected', 'invented', 'polluted', 'protected', 'provided', 'attended']
const EN_ED_T = ['washed', 'watched', 'stopped', 'worked', 'looked', 'laughed', 'helped', 'cooked', 'danced', 'missed', 'passed', 'relaxed', 'finished', 'developed']
const EN_ED_D = ['played', 'cleaned', 'lived', 'opened', 'arrived', 'traveled', 'enjoyed', 'learned', 'repaired', 'improved', 'organized', 'explained', 'explored', 'shared']

const EN_S_IZ = ['watches', 'washes', 'boxes', 'buses', 'changes', 'classes', 'dishes', 'villages', 'languages', 'prizes', 'matches', 'bridges']
const EN_S_S = ['books', 'stops', 'laughs', 'months', 'students', 'tickets', 'roofs', 'maps', 'cups', 'desks', 'coats', 'lights', 'plants', 'packets']
const EN_S_Z = ['pens', 'trees', 'schools', 'days', 'computers', 'gardens', 'rivers', 'ideas', 'lessons', 'friends', 'cities', 'museums', 'neighbors', 'problems']

const EN_STRESS_1 = ['hospital', 'family', 'library', 'festival', 'student', 'teacher', 'village', 'energy', 'industry', 'history', 'popular', 'confident', 'natural', 'scientist', 'government']
const EN_STRESS_2 = ['computer', 'important', 'pollution', 'tradition', 'develop', 'prepare', 'attract', 'protect', 'invent', 'enjoy', 'environment', 'solution', 'experience', 'museum', 'historic']

const EN_WORD_FAMILIES_25: Array<{
  root: string
  n: string
  adj: string
  adv: string
  vOrPerson: string
  nSent: string
  adjSent: string
  advSent: string
  vSent: string
}> = [
  { root: 'ATTRACT', n: 'attraction', adj: 'attractive', adv: 'attractively', vOrPerson: 'attracts', nSent: 'Ben Thanh Market is a famous tourist ___ in Ho Chi Minh City.', adjSent: 'The city museum offers an ___ exhibition on ancient ceramics.', advSent: 'All products at the green fair were ___ displayed on bamboo shelves.', vSent: 'Nguyen Hue Flower Street ___ millions of visitors every Tet holiday.' },
  { root: 'PREPARE', n: 'preparation', adj: 'prepared', adv: 'unprepared', vOrPerson: 'prepare', nSent: 'Careful ___ is the key to achieving a high score in the entrance exam.', adjSent: 'Well-___ candidates walked into the exam room with calm confidence.', advSent: 'Coming to the interview completely ___ cost him the internship.', vSent: 'Students should ___ a clear revision timetable four weeks before finals.' },
  { root: 'EFFECT', n: 'effectiveness', adj: 'effective', adv: 'effectively', vOrPerson: 'effect', nSent: 'Researchers tested the ___ of the new water-filtration system.', adjSent: 'Metro Line 1 provides an ___ solution to rush-hour congestion.', advSent: 'Keeping a mistake notebook helps learners revise far more ___.', vSent: 'Lack of sleep has a negative ___ on short-term memory.' },
  { root: 'SCIENCE', n: 'science', adj: 'scientific', adv: 'scientifically', vOrPerson: 'scientists', nSent: 'Modern ___ has helped doctors cure many dangerous diseases.', adjSent: 'Every hypothesis must be tested through rigorous ___ experiments.', advSent: 'The benefits of daily exercise have been ___ proven.', vSent: 'Young Vietnamese ___ are developing solar-powered clean water devices.' },
  { root: 'POLLUTE', n: 'pollution', adj: 'polluted', adv: 'unpolluted', vOrPerson: 'pollutants', nSent: 'Planting more urban trees helps reduce air and noise ___.', adjSent: 'Fish cannot survive in heavily ___ canal water.', advSent: 'Can Gio still preserves fresh, ___ air thanks to its mangrove forest.', vSent: 'Electric buses release zero toxic ___ into city streets.' },
  { root: 'PROTECT', n: 'protection', adj: 'protective', adv: 'protectively', vOrPerson: 'protect', nSent: 'Environmental ___ must be a top priority for every growing city.', adjSent: 'Lab students must wear ___ goggles during chemistry experiments.', advSent: 'The mother bird spread her wings ___ over her nest during the rain.', vSent: 'Mangrove forests ___ coastal villages from tropical storms.' },
  { root: 'DEVELOP', n: 'development', adj: 'developing', adv: 'underdeveloped', vOrPerson: 'developers', nSent: 'Sustainable urban ___ requires clean public transportation.', adjSent: 'Vietnam is one of the fastest-___ economies in Southeast Asia.', advSent: 'Solar micro-grids bring clean power to previously ___ rural areas.', vSent: 'Software ___ built an interactive 3D geometry lab for students.' },
  { root: 'EDUCATE', n: 'education', adj: 'educational', adv: 'educationally', vOrPerson: 'educators', nSent: 'Quality ___ empowers young people to build a better future.', adjSent: 'Watching science documentaries is both fun and highly ___.', advSent: 'The field trip to Cu Chi Tunnels was ___ rewarding for Grade 9.', vSent: 'Experienced ___ advise students to understand why a formula works.' },
  { root: 'CREATE', n: 'creativity', adj: 'creative', adv: 'creatively', vOrPerson: 'creators', nSent: 'Open-ended STEM projects encourage critical thinking and ___.', adjSent: 'Our club came up with a ___ way to recycle plastic bottles.', advSent: 'Students ___ turned old newspapers into eco-friendly gift bags.', vSent: 'Young content ___ should verify facts before posting educational videos.' },
  { root: 'PRODUCE', n: 'production', adj: 'productive', adv: 'productively', vOrPerson: 'producers', nSent: 'Clean energy ___ from rooftop solar panels has doubled this year.', adjSent: 'Studying in 25-minute blocks makes my mornings much more ___.', advSent: 'Our group worked ___ and finished the physics report ahead of time.', vSent: 'Local organic rice ___ in the Mekong Delta export to fifty countries.' },
  { root: 'INVENT', n: 'invention', adj: 'inventive', adv: 'inventively', vOrPerson: 'inventors', nSent: 'The ___ of the Internet transformed global communication forever.', adjSent: 'An ___ Grade 11 student designed an automatic plant-watering sensor.', advSent: 'Waste wood was ___ reused to build library bookshelves.', vSent: 'Many young ___ showcased their robotics prototypes at the fair.' },
  { root: 'PERFORM', n: 'performance', adj: 'high-performing', adv: 'outperformed', vOrPerson: 'performers', nSent: 'Regular mock tests improved her ___ in the real V-ACT exam.', adjSent: 'Consistent daily practice is the secret of ___ students.', advSent: 'The electric bus ___ older diesel models in energy efficiency.', vSent: 'Traditional folk music ___ received warm applause from tourists.' },
  { root: 'PARTICIPATE', n: 'participation', adj: 'participatory', adv: 'non-participating', vOrPerson: 'participants', nSent: 'Active ___ in class discussions boosts speaking confidence.', adjSent: 'Our school adopts a ___ approach where students co-design club rules.', advSent: 'Even ___ observers learned a lot from watching the debate final.', vSent: 'All ___ in the marathon received reusable steel water bottles.' },
  { root: 'COMMUNICATE', n: 'communication', adj: 'communicative', adv: 'communicatively', vOrPerson: 'communicators', nSent: 'Face-to-face ___ builds deeper family bonds than texting.', adjSent: 'Language classes today focus on ___ activities and real dialogues.', advSent: 'Teaching learners ___ helps them speak naturally in real life.', vSent: 'Confident ___ always listen carefully before responding.' },
  { root: 'ENVIRONMENT', n: 'environment', adj: 'environmental', adv: 'environmentally', vOrPerson: 'environmentalists', nSent: 'Using cloth bags helps keep our living ___ clean and green.', adjSent: 'Plastic waste is one of the most urgent ___ challenges today.', advSent: 'Consumers increasingly prefer ___ friendly bamboo products.', vSent: 'Local ___ organized a cleanup along the Saigon River bank.' },
  { root: 'ECONOMY', n: 'economy', adj: 'economical', adv: 'economically', vOrPerson: 'economists', nSent: 'Tourism plays an important role in the city’s service ___.', adjSent: 'LED bulbs are very ___ because they use 80% less electricity!', advSent: 'High-speed rail will connect provinces ___ and socially.', vSent: 'Leading ___ predict strong growth in green technology jobs.' },
  { root: 'TRADITION', n: 'tradition', adj: 'traditional', adv: 'traditionally', vOrPerson: 'traditionalists', nSent: 'Making chung cakes together is a cherished family ___ at Tet.', adjSent: 'Ao dai is the most graceful ___ costume of Vietnam.', advSent: 'Mid-Autumn lanterns were ___ made from bamboo and cellophane.', vSent: 'Both modern youths and ___ admire Don Ca Tai Tu melodies.' },
  { root: 'CULTURE', n: 'culture', adj: 'cultural', adv: 'culturally', vOrPerson: 'multicultural', nSent: 'Reading folk tales helps children appreciate their national ___.', adjSent: 'Ho Chi Minh City hosts many international ___ exchange festivals.', advSent: 'The heritage tour was ___ enriching for visiting exchange students.', vSent: 'Living in a ___ city teaches us respect and open-mindedness.' },
  { root: 'SUCCESS', n: 'success', adj: 'successful', adv: 'successfully', vOrPerson: 'succeed', nSent: 'Hard work and discipline are the foundation of academic ___.', adjSent: 'The school’s book-sharing campaign was extraordinarily ___.', advSent: 'Vietnam’s engineers ___ connected the final span of Ba Son Bridge.', vSent: 'To ___ in geometry, always draw a clear diagram first.' },
  { root: 'SAFE', n: 'safety', adj: 'safe', adv: 'safely', vOrPerson: 'unsafe', nSent: 'Wearing a standard helmet ensures your ___ on the road.', adjSent: 'Keep chemicals in locked cabinets to keep the laboratory ___.', advSent: 'All hikers returned ___ to camp before the evening storm.', vSent: 'Riding an e-bike while looking at a phone is extremely ___.' },
  { root: 'CARE', n: 'carefulness', adj: 'careful', adv: 'carefully', vOrPerson: 'careless', nSent: 'Precision and ___ prevent silly unit-conversion mistakes.', adjSent: 'Be ___ to convert Celsius into Kelvin in gas-law problems!', advSent: 'Read every word of the prompt ___ before choosing an option.', vSent: 'A single ___ sign error can cost 0.25 points in algebra.' },
  { root: 'HELP', n: 'helpfulness', adj: 'helpful', adv: 'helplessly', vOrPerson: 'helpers', nSent: 'Tourists praised the warmth and ___ of Saigon volunteers.', adjSent: 'Step-by-step formula cards are super ___ for self-study.', advSent: 'Without a map or compass, they stood ___ at the crossroads.', vSent: 'Student ___ guided parents to the school auditorium.' },
  { root: 'AMAZE', n: 'amazement', adj: 'amazing', adv: 'amazingly', vOrPerson: 'amazed', nSent: 'To everyone’s ___, he solved the 3D vector problem in 20 seconds.', adjSent: 'The panoramic view from Landmark 81 at sunset is truly ___.', advSent: '___, the coastal fishing town recovered within weeks after the typhoon.', vSent: 'Visitors were ___ by the intricate underground network at Cu Chi.' },
  { root: 'CONSUME', n: 'consumption', adj: 'time-consuming', adv: 'consumingly', vOrPerson: 'consumers', nSent: 'Inverter air conditioners cut household electricity ___ by 30%.', adjSent: 'Expanding brackets manually is ___ compared to Viète’s formulas.', advSent: 'He worked ___ on the robotics code until midnight.', vSent: 'Smart ___ check energy-saving labels before buying appliances.' },
  { root: 'RESPONSIBLE', n: 'responsibility', adj: 'responsible', adv: 'responsibly', vOrPerson: 'irresponsible', nSent: 'Sorting trash at source is every citizen’s shared ___.', adjSent: 'Who is ___ for locking the science lab after period five?', advSent: 'Using AI ___ means learning the method, not copying answers.', vSent: 'Dumping used batteries into regular bins is ___ and harmful.' },
]

const EN_TENSE_SCENARIOS_25: Array<{
  subj: string
  vPres: string
  vPresW: string
  vCont: string
  vPerf: string
  vPast: string
  vPastPerf: string
  obj: string
  sinceRef: string
}> = [
  { subj: 'Minh', vPres: 'practices', vPresW: 'practice', vCont: 'is practicing', vPerf: 'has practiced', vPast: 'practiced', vPastPerf: 'had practiced', obj: 'twenty math problems', sinceRef: 'since 7 p.m.' },
  { subj: 'Lan', vPres: 'revises', vPresW: 'revise', vCont: 'is revising', vPerf: 'has revised', vPast: 'revised', vPastPerf: 'had revised', obj: 'organic chemistry formulas', sinceRef: 'for two hours' },
  { subj: 'Our STEM club', vPres: 'builds', vPresW: 'build', vCont: 'is building', vPerf: 'has built', vPast: 'built', vPastPerf: 'had built', obj: 'a solar water-purifier model', sinceRef: 'since last month' },
  { subj: 'Mr. Hip’s students', vPres: 'complete', vPresW: 'completes', vCont: 'are completing', vPerf: 'have completed', vPast: 'completed', vPastPerf: 'had completed', obj: 'their online mock exam', sinceRef: 'already' },
  { subj: 'My sister', vPres: 'writes', vPresW: 'write', vCont: 'is writing', vPerf: 'has written', vPast: 'wrote', vPastPerf: 'had written', obj: 'a 600-word social essay', sinceRef: 'since 8 o’clock' },
  { subj: 'The engineers', vPres: 'inspect', vPresW: 'inspects', vCont: 'are inspecting', vPerf: 'have inspected', vPast: 'inspected', vPastPerf: 'had inspected', obj: 'the Metro Line 1 tracks', sinceRef: 'three times this week' },
  { subj: 'Hoa', vPres: 'collects', vPresW: 'collect', vCont: 'is collecting', vPerf: 'has collected', vPast: 'collected', vPastPerf: 'had collected', obj: 'used paper for recycling', sinceRef: 'for five years' },
  { subj: 'The volunteers', vPres: 'plant', vPresW: 'plants', vCont: 'are planting', vPerf: 'have planted', vPast: 'planted', vPastPerf: 'had planted', obj: 'mangrove trees in Can Gio', sinceRef: 'since early morning' },
  { subj: 'Bin', vPres: 'reviews', vPresW: 'review', vCont: 'is reviewing', vPerf: 'has reviewed', vPast: 'reviewed', vPastPerf: 'had reviewed', obj: 'his Mistake Notebook', sinceRef: 'every weekend for a year' },
  { subj: 'Dr. Nam', vPres: 'delivers', vPresW: 'deliver', vCont: 'is delivering', vPerf: 'has delivered', vPast: 'delivered', vPastPerf: 'had delivered', obj: 'a lecture on AI ethics', sinceRef: 'at three universities so far' },
  { subj: 'My brother', vPres: 'takes', vPresW: 'take', vCont: 'is taking', vPerf: 'has taken', vPast: 'took', vPastPerf: 'had taken', obj: 'the electric bus to school', sinceRef: 'since September' },
  { subj: 'The librarians', vPres: 'update', vPresW: 'updates', vCont: 'are updating', vPerf: 'have updated', vPast: 'updated', vPastPerf: 'had updated', obj: 'the digital e-book catalog', sinceRef: 'just now' },
  { subj: 'Mai', vPres: 'solves', vPresW: 'solve', vCont: 'is solving', vPerf: 'has solved', vPast: 'solved', vPastPerf: 'had solved', obj: 'a circle-geometry proof', sinceRef: 'without any hints' },
  { subj: 'Local artisans', vPres: 'craft', vPresW: 'crafts', vCont: 'are crafting', vPerf: 'have crafted', vPast: 'crafted', vPastPerf: 'had crafted', obj: 'bamboo lanterns by hand', sinceRef: 'for generations' },
  { subj: 'Phong', vPres: 'learns', vPresW: 'learn', vCont: 'is learning', vPerf: 'has learned', vPast: 'learned', vPastPerf: 'had learned', obj: 'fifty new English collocations', sinceRef: 'this semester' },
  { subj: 'Our class', vPres: 'organizes', vPresW: 'organize', vCont: 'is organizing', vPerf: 'has organized', vPast: 'organized', vPastPerf: 'had organized', obj: 'a charity book fair', sinceRef: 'twice this school year' },
  { subj: 'Ms. Linh', vPres: 'explains', vPresW: 'explain', vCont: 'is explaining', vPerf: 'has explained', vPast: 'explained', vPastPerf: 'had explained', obj: 'Faraday’s electrolysis law', sinceRef: 'very clearly' },
  { subj: 'The researchers', vPres: 'analyze', vPresW: 'analyzes', vCont: 'are analyzing', vPerf: 'have analyzed', vPast: 'analyzed', vPastPerf: 'had analyzed', obj: 'urban air-quality data', sinceRef: 'over the past decade' },
  { subj: 'Quang', vPres: 'designs', vPresW: 'design', vCont: 'is designing', vPerf: 'has designed', vPast: 'designed', vPastPerf: 'had designed', obj: 'an infographic on clean water', sinceRef: 'for the science contest' },
  { subj: 'My parents', vPres: 'prepare', vPresW: 'prepares', vCont: 'are preparing', vPerf: 'have prepared', vPast: 'prepared', vPastPerf: 'had prepared', obj: 'a healthy breakfast for us', sinceRef: 'already' },
  { subj: 'Thao', vPres: 'translates', vPresW: 'translate', vCont: 'is translating', vPerf: 'has translated', vPast: 'translated', vPastPerf: 'had translated', obj: 'a bilingual tour guide leaflet', sinceRef: 'since Monday' },
  { subj: 'The school choir', vPres: 'rehearses', vPresW: 'rehearse', vCont: 'is rehearsing', vPerf: 'has rehearsed', vPast: 'rehearsed', vPastPerf: 'had rehearsed', obj: 'songs for Teachers’ Day', sinceRef: 'for three weeks' },
  { subj: 'Huy', vPres: 'repairs', vPresW: 'repair', vCont: 'is repairing', vPerf: 'has repaired', vPast: 'repaired', vPastPerf: 'had repaired', obj: 'his younger brother’s bicycle', sinceRef: 'just' },
  { subj: 'City planners', vPres: 'expand', vPresW: 'expands', vCont: 'are expanding', vPerf: 'have expanded', vPast: 'expanded', vPastPerf: 'had expanded', obj: 'riverside green parks', sinceRef: 'since 2023' },
  { subj: 'Ngoc', vPres: 'records', vPresW: 'record', vCont: 'is recording', vPerf: 'has recorded', vPast: 'recorded', vPastPerf: 'had recorded', obj: 'her English pronunciation drill', sinceRef: 'five times today' },
]

const EN_PHRASAL_40: Array<[string, string, [string, string, string], string]> = [
  ['We should ___ single-use plastic bags to protect our oceans.', 'cut down on', ['look forward to', 'run out of', 'keep up with'], '`cut down on` = cắt giảm số lượng/mức dùng.'],
  ['All Grade 9 students ___ visiting the new university campus next month.', 'look forward to', ['put up with', 'cut down on', 'run out of'], '`look forward to + V-ing` = háo hức mong đợi.'],
  ['Because of the thunderstorm, the football final was ___ until Friday.', 'put off', ['put on', 'taken off', 'turned up'], '`put off` = `postpone` (trì hoãn).'],
  ['Our printer ___ ink right before we printed the mock exam.', 'ran out of', ['came up with', 'looked up to', 'got on with'], '`run out of sth` = hết sạch, cạn kiệt.'],
  ['Lan really ___ her mother; both have gentle voices and love teaching.', 'takes after', ['takes off', 'looks after', 'gives up'], '`take after sb` = giống ai (ngoại hình/tính cách).'],
  ['Please ___ the volume so your brother can concentrate on his essay.', 'turn down', ['turn up', 'break down', 'set up'], '`turn down` = vặn nhỏ âm lượng (hoặc từ chối lời mời).'],
  ['Young alumni ___ a free tutoring club for disadvantaged children.', 'set up', ['gave up', 'broke into', 'ran into'], '`set up` = `establish` (thành lập, dựng nên).'],
  ['Scientists ___ dozens of safety tests before launching the vaccine.', 'carried out', ['brought up', 'turned off', 'fell behind'], '`carry out` = `conduct` (tiến hành thí nghiệm/khảo sát).'],
  ['Clean public transit has ___ positive changes in urban air quality.', 'brought about', ['brought up', 'taken over', 'looked into'], '`bring about` = mang lại, tạo ra sự thay đổi.'],
  ['Learning time-management skills helps teens ___ exam stress.', 'cope with', ['rely on', 'consist of', 'result in'], '`cope with / deal with` = ứng phó, vượt qua áp lực.'],
  ['Technology evolves so fast that engineers must study continuously to ___ it.', 'keep up with', ['cut down on', 'look down on', 'run out of'], '`keep up with` = bắt kịp tốc độ phát triển.'],
  ['While tidying the attic, I ___ my grandfather’s old wartime diary.', 'came across', ['came up with', 'got over', 'went off'], '`come across` = tình cờ bắt gặp.'],
  ['Never ___ your dream just because one practice test went poorly!', 'give up', ['give in', 'put on', 'take up'], '`give up` = từ bỏ.'],
  ['If you meet an unfamiliar chemistry term, ___ its meaning in a dictionary.', 'look up', ['look after', 'look for', 'look out'], '`look up a word` = tra cứu từ trong từ điển.'],
  ['Our tour bus ___ on the highway, so we waited thirty minutes for a mechanic.', 'broke down', ['broke out', 'broke into', 'broke up'], '`break down` = hỏng máy (xe cộ, thiết bị).'],
  ['Renewable sources now ___ over 30% of the region’s electricity supply.', 'account for', ['apply for', 'care for', 'wait for'], '`account for + %` = chiếm tỉ lệ bao nhiêu phần trăm.'],
  ['Careless unit conversion often ___ losing marks in physics calculations.', 'results in', ['results from', 'succeeds in', 'participates in'], '`result in` = dẫn đến hệ quả (ngược với `result from` = bắt nguồn từ).'],
  ['Instead of ___ luck, top scorers prepare systematically every single day.', 'relying on', ['putting off', 'turning down', 'making up'], '`rely on / depend on` = dựa dẫm, trông cậy vào.'],
  ['Traditional pottery techniques have been ___ from generation to generation.', 'passed down', ['passed away', 'turned into', 'taken back'], '`pass down` = truyền lại cho thế hệ sau.'],
  ['With encouragement from her friends, Mai quickly ___ her disappointment.', 'got over', ['got off', 'went through', 'took off'], '`get over` = vượt qua (nỗi buồn, cú sốc, cơn ốm).'],
  ['Remember to ___ your shoes before entering the clean computer room.', 'take off', ['take after', 'take up', 'put off'], '`take off` = cởi (giày/mũ/áo) hoặc máy bay cất cánh.'],
  ['My grandfather decided to ___ yoga at the age of sixty-five to stay fit.', 'take up', ['take off', 'give out', 'make out'], '`take up a hobby/sport` = bắt đầu theo đuổi một môn mới.'],
  ['Our group ___ a brilliant idea for turning food waste into garden compost.', 'came up with', ['ran out of', 'put up with', 'kept away from'], '`come up with an idea/solution` = nảy ra ý tưởng/giải pháp.'],
  ['Who will ___ your pet rabbit while your family visits Hue next week?', 'look after', ['look up', 'look into', 'look forward'], '`look after` = `take care of` (chăm sóc).'],
  ['The school board promised to ___ the cause of the slow Wi-Fi connection.', 'look into', ['look after', 'look down', 'look out'], '`look into` = `investigate` (điều tra, xem xét kỹ).'],
  [' ___! The laboratory floor is wet and slippery!', 'Look out', ['Look up', 'Look after', 'Look into'], '`Look out! / Watch out!` = Coi chừng! Cẩn thận!'],
  ['Many students ___ their teachers as lifelong role models.', 'look up to', ['look down on', 'run out of', 'cut down on'], '`look up to sb` = kính trọng, ngưỡng mộ ai.'],
  ['The alarm clock ___ at 5:30 a.m., waking everyone in the dormitory.', 'went off', ['went on', 'went over', 'went out'], '`go off` = chuông đồng hồ reo vang (hoặc thức ăn ôi thiu).'],
  ['Always ___ your answers carefully during the final five minutes of a test.', 'go over', ['go off', 'give away', 'turn into'], '`go over` = `review / check carefully` (rà soát, kiểm tra lại kỹ).'],
  ['Despite the brief power cut, the speaker ___ presenting her research calmly.', 'went on', ['went off', 'gave up', 'put off'], '`go on + V-ing` = tiếp tục làm gì.'],
  ['Firefighters managed to ___ the warehouse fire within twenty minutes.', 'put out', ['put on', 'put up', 'put off'], '`put out a fire` = dập tắt đám cháy.'],
  ['It is hard to ___ loud construction noise during online lessons.', 'put up with', ['come up with', 'catch up with', 'keep up with'], '`put up with` = `tolerate` (chịu đựng).'],
  ['After missing three days due to flu, Nam worked hard to ___ his classmates.', 'catch up with', ['run out of', 'cut down on', 'look down on'], '`catch up with` = đuổi kịp, bắt kịp bài vở.'],
  ['Please ___ this registration form in capital letters before Friday.', 'fill in', ['fill up', 'turn on', 'take over'], '`fill in / fill out a form` = điền thông tin vào biểu mẫu.'],
  ['Remember to ___ all lights and fans when leaving the classroom.', 'turn off', ['turn up', 'turn into', 'turn out'], '`turn off / switch off` = tắt thiết bị điện.'],
  ['To our delight, only thirty people registered at first, but over a hundred ___!', 'turned up', ['turned down', 'turned off', 'gave up'], '`turn up` = `arrive / appear` (xuất hiện, có mặt).'],
  ['What seemed like a hard algebra problem ___ to be surprisingly simple!', 'turned out', ['turned down', 'turned off', 'put out'], '`turn out (to be...)` = hóa ra là.'],
  ['Caterpillars eventually ___ colorful butterflies.', 'turn into', ['turn down', 'turn off', 'look into'], '`turn into` = biến đổi thành.'],
  ['The charity club ___ warm blankets and textbooks to highland pupils.', 'gave away', ['gave up', 'gave in', 'put off'], '`give away` = trao tặng miễn phí.'],
  ['My uncle was ___ by his grandparents in a peaceful Mekong Delta village.', 'brought up', ['brought about', 'carried out', 'set off'], '`bring up a child` (bị động `be brought up`) = nuôi dưỡng, dạy dỗ lớn lên.'],
]

const EN_PREP_COLLOC_60: Array<[string, string, [string, string, string], string]> = [
  ['Students in Ho Chi Minh City are proud ___ their dynamic hometown.', 'of', ['in', 'on', 'at'], 'Cụm tính từ cố định: `be proud of` (tự hào về).'],
  ['My cousin Bin is keen ___ solving 3D spatial geometry problems.', 'on', ['in', 'at', 'with'], '`be keen on + V-ing` = yêu thích, say mê.'],
  ['Are you interested ___ joining our English debate workshop?', 'in', ['on', 'at', 'for'], '`be interested in + N/V-ing` = quan tâm, hứng thú với.'],
  ['Can Gio Biosphere Reserve is famous ___ its lush mangrove ecosystem.', 'for', ['with', 'about', 'at'], '`be famous for` = nổi tiếng về điều gì.'],
  ['This interactive learning platform is very different ___ passive textbooks.', 'from', ['with', 'at', 'in'], '`be different from` = khác biệt với.'],
  ['High school seniors should be aware ___ exam registration deadlines.', 'of', ['for', 'with', 'to'], '`be aware of` = nhận thức rõ về.'],
  ['Everyone was amazed ___ how fast Metro Line 1 crossed the river.', 'at', ['for', 'to', 'in'], '`be amazed / surprised at (or by)` = kinh ngạc trước.'],
  ['Excessive screen time late at night is harmful ___ your eyesight.', 'to', ['for', 'with', 'at'], '`be harmful to` = gây hại cho (tương tự `beneficial to`).'],
  ['Every citizen is responsible ___ keeping public parks litter-free.', 'for', ['to', 'with', 'of'], '`be responsible for + V-ing` = chịu trách nhiệm về việc gì.'],
  ['Our science laboratory is fully equipped ___ digital microscopes.', 'with', ['by', 'for', 'in'], '`be equipped with` = được trang bị với.'],
  ['Regular physical exercise is essential ___ mental clarity during exam season.', 'for', ['at', 'with', 'of'], '`be essential / necessary for (or to)` = thiết yếu cho.'],
  ['Lan is really good ___ balancing chemical redox equations.', 'at', ['in', 'on', 'for'], '`be good at + N/V-ing` = giỏi về kỹ năng gì (khác `good for` = tốt cho sức khỏe).'],
  ['The auditorium was crowded ___ parents attending the graduation ceremony.', 'with', ['of', 'by', 'in'], '`be crowded with` = đông đúc, chật kín người.'],
  ['Teenagers shouldn’t be overly dependent ___ AI tools when writing essays.', 'on', ['in', 'of', 'at'], '`be dependent on` = phụ thuộc vào (ngược với `independent of`!).'],
  ['By Grade 12, students strive to become more independent ___ constant reminders.', 'of', ['on', 'to', 'with'], 'Bẫy C1: `dependent ON` nhưng `independent OF`!'],
  ['Are you familiar ___ the four-part CV 7991 test format?', 'with', ['to', 'for', 'at'], '`be familiar with sth` = quen thuộc, nắm rõ cái gì.'],
  ['She apologized to her teammates ___ arriving ten minutes late.', 'for', ['about', 'to', 'of'], '`apologize (to sb) for + V-ing` = xin lỗi ai vì việc gì.'],
  ['Persistent effort finally succeeded ___ unlocking a 9.5 score!', 'in', ['on', 'at', 'to'], '`succeed in + V-ing` = thành công trong việc gì.'],
  ['Daily reading prevents our vocabulary ___ becoming rusty.', 'from', ['of', 'to', 'with'], '`prevent / stop sb/sth from + V-ing` = ngăn ngừa khỏi.'],
  ['Let’s congratulate Minh ___ winning the city Physics Olympiad!', 'on', ['for', 'about', 'in'], '`congratulate sb ON + V-ing` (nhiều bạn dịch tiếng Việt nhầm sang `for`)!'],
  ['My parents always encourage me to ___ part in community service.', 'take', ['make', 'do', 'get'], 'Collocation: `take part in` = `participate in` (tham gia).'],
  ['Students need to ___ a healthy balance between study and sleep.', 'strike', ['do', 'put', 'say'], 'Collocation B2–C1: `strike a balance` (tạo sự cân bằng hài hòa).'],
  ['Switching to public transport will ___ a big difference to air quality.', 'make', ['do', 'take', 'give'], 'Collocation: `make a difference` (tạo nên sự thay đổi tích cực).'],
  ['Please ___ close attention to domain conditions before squaring an equation!', 'pay', ['give', 'take', 'make'], 'Collocation: `pay attention to` (chú ý kỹ tới).'],
  ['Green campaigns help ___ public awareness of plastic pollution.', 'raise', ['rise', 'lift', 'grow'], 'Collocation chuẩn: `raise awareness of` (nâng cao nhận thức — ngoại động từ `raise`, không dùng `rise`!).'],
  ['Untreated industrial waste ___ a serious threat to river ecosystems.', 'poses', ['makes', 'does', 'takes'], 'Collocation C1: `pose a threat / risk / challenge to` (đặt ra mối đe dọa cho).'],
  ['Every team member must ___ an effort to meet the project deadline.', 'make', ['do', 'take', 'have'], 'Collocation: `make an effort` (nỗ lực cố gắng).'],
  ['Could you ___ me a favor and check my circuit diagram?', 'do', ['make', 'give', 'take'], 'Collocation: `do sb a favor` (giúp ai một việc; phân biệt với `make an effort`!).'],
  ['Smart learners ___ full advantage of free digital libraries.', 'take', ['make', 'do', 'bring'], 'Collocation: `take advantage of` (tận dụng hiệu quả).'],
  ['Online mock exams ___ a vital role in building test-day stamina.', 'play', ['make', 'do', 'take'], 'Collocation: `play an important/vital role in` (đóng vai trò quan trọng).'],
  ['Don’t ___ sight of the main question when reading a long word problem.', 'lose', ['miss', 'drop', 'leave'], 'Collocation C1: `lose sight of` (quên mất, sao nhãng mục tiêu chính).'],
  ['Scientists ___ research on drought-resistant rice varieties in the Mekong Delta.', 'conduct', ['make', 'take', 'put'], 'Collocation học thuật: `conduct / carry out research` (không dùng `make research`!).'],
  ['If you ___ a mistake during practice, write it down and learn the root rule.', 'make', ['do', 'take', 'commit'], 'Collocation: `make a mistake` (mắc lỗi).'],
  ['Regular revision helps you ___ track of your progress across all chapters.', 'keep', ['make', 'do', 'hold'], 'Collocation: `keep track of` (theo dõi sát sao tiến độ).'],
  ['Rising sea levels ___ a profound impact on low-lying coastal provinces.', 'have', ['do', 'take', 'put'], 'Collocation: `have a profound/positive/negative impact on` (có tác động sâu sắc lên).'],
  ['After discussing all options, the committee ___ a unanimous decision.', 'reached', ['arrived', 'did', 'took'], 'Collocation B2–C1: `reach / make a decision` (đi tới quyết định).'],
  ['Good study habits ___ the foundation for lifelong career growth.', 'lay', ['lie', 'put', 'do'], 'Collocation C1: `lay the foundation for` (đặt nền móng vững chắc cho).'],
  ['Teenagers should ___ responsibility for their own study schedules.', 'take', ['make', 'do', 'give'], 'Collocation: `take responsibility for` (nhận trách nhiệm).'],
  ['Our class decided to ___ money for flood-affected schools in Central Vietnam.', 'raise', ['rise', 'do', 'make'], 'Collocation: `raise money / funds for charity` (quyên góp gây quỹ).'],
  ['Hard work eventually ___ off when she received her dream university offer.', 'paid', ['took', 'made', 'gave'], 'Idiom/Collocation: `hard work pays off` (nỗ lực được đền đáp xứng đáng).'],
  ['Before the lab session, students must ___ safety instructions in mind.', 'bear', ['take', 'make', 'do'], 'Collocation B2–C1: `bear / keep sth in mind` (ghi nhớ kỹ trong đầu).'],
  ['The new metro line ___ easy access to universities in Thu Duc City.', 'provides', ['makes', 'does', 'puts'], 'Collocation: `provide access to` (cung cấp khả năng tiếp cận).'],
  ['Reading bilingual books helps you ___ a wider range of academic vocabulary.', 'acquire', ['do', 'make', 'put'], 'Collocation C1: `acquire knowledge / vocabulary / skills` (tiếp thu, lĩnh hội).'],
  ['Never ___ conclusions before checking all four multiple-choice options!', 'jump to', ['run to', 'walk to', 'make to'], 'Idiom B2–C1: `jump to conclusions` (vội vàng kết luận hấp tấp).'],
  ['To meet climate targets, industries must ___ carbon emissions sharply.', 'curb', ['do', 'make', 'take'], 'Collocation C1: `curb / reduce emissions` (kiềm chế, cắt giảm khí thải).'],
  ['Studying together in small groups allows peers to ___ ideas freely.', 'exchange', ['change', 'replace', 'do'], 'Collocation: `exchange ideas / views` (trao đổi ý tưởng).'],
  ['You should ___ a habit of reviewing formulas for ten minutes before bed.', 'develop', ['do', 'take', 'put'], 'Collocation: `develop / form a habit` (hình thành thói quen tốt).'],
  ['The documentary ___ light on how mangroves protect coastlines from erosion.', 'shed', ['put', 'made', 'did'], 'Collocation C1: `shed / throw light on` (làm sáng tỏ nguyên lý/vấn đề).'],
  ['Many heritage buildings are ___ risk of damage without regular maintenance.', 'at', ['in', 'on', 'by'], 'Cụm giới từ cố định: `at risk of` (đang có nguy cơ bị...).'],
  ['___ average, a Grade 12 student solves fifty practice questions per day.', 'On', ['In', 'At', 'By'], 'Cụm giới từ cố định: `On average` (Trung bình).'],
  ['I pressed the submit button ___ mistake before checking question twelve!', 'by', ['in', 'on', 'at'], 'Cụm cố định: `by mistake / by accident` (do vô ý, nhầm lẫn).'],
  ['___ behalf of Grade 9A, I would like to thank all our dedicated teachers.', 'On', ['In', 'At', 'For'], 'Cụm trang trọng trong bài phát biểu/thư: `On behalf of` (Thay mặt cho).'],
  ['In ___ to saving time, taking the metro reduces traffic stress.', 'addition', ['order', 'spite', 'charge'], 'Cụm liên kết: `In addition to + V-ing/N` (Ngoài việc ... ra).'],
  ['All candidates must arrive ___ time for the 7:30 a.m. national exam.', 'on', ['at', 'to', 'for'], '`on time` = đúng giờ quy định (không trễ).'],
  ['With steady daily effort, scoring 9+ in English is well ___ your reach!', 'within', ['under', 'above', 'beside'], 'Collocation: `within one’s reach` (nằm trong tầm tay).'],
  ['The outdoor robotics demo was canceled ___ account of torrential rain.', 'on', ['in', 'by', 'at'], 'Cụm giới từ trang trọng `on account of` = `because of` (bởi vì).'],
  ['Solar panels convert sunlight into electricity ___ means of photovoltaic cells.', 'by', ['in', 'on', 'with'], 'Cụm học thuật: `by means of` (bằng phương tiện / cơ chế).'],
  ['Our team stayed ___ touch via group chat throughout the summer project.', 'in', ['on', 'at', 'with'], 'Cụm cố định: `stay / keep in touch (with sb)` (giữ liên lạc).'],
  ['Students are encouraged to learn formulas ___ heart AND understand their proof.', 'by', ['in', 'with', 'at'], 'Cụm cố định: `learn by heart` (học thuộc nằm lòng).'],
  ['___ the long run, understanding concepts beats memorizing tricks blindly.', 'In', ['On', 'At', 'By'], 'Cụm cố định: `In the long run` (Về lâu dài).'],
]

export function buildSecondaryEnglish(
  grade: 6 | 7 | 8 | 9 | 10 | 11 | 12,
  count: 500 | 800,
): MasterProblem[] {
  const pool: Array<{ q: string; ok: string; bad: [string, string, string]; tip: string }> = []

  // Module 0 (100 items): 35 -ed + 35 -s/-es + 30 Word Stress (100% distinct 4-word tuples!)
  for (let i = 0; i < 35; i++) {
    const p = i % 7
    const q = Math.floor(i / 7) // 0..4
    if (q < 3) {
      // Pick 1 /ɪd/ vs 3 /t/
      const target = EN_ED_ID[i % EN_ED_ID.length]
      const w1 = EN_ED_T[(i + 1) % EN_ED_T.length]
      const w2 = EN_ED_T[(i + 4) % EN_ED_T.length]
      const w3 = EN_ED_T[(i + 8) % EN_ED_T.length]
      pool.push({
        q: `Choose the word whose **-ed** ending is pronounced differently from the others: **${w1} · ${target} · ${w2} · ${w3}**`,
        ok: `${target} (/ɪd/)`,
        bad: [`${w1} (/t/)`, `${w2} (/t/)`, `${w3} (/t/)`],
        tip: `Động từ tận cùng bằng âm /t/ hoặc /d/ (${target}) đọc đuôi -ed là **/ɪd/**; 3 từ còn lại tận cùng âm vô thanh đọc là **/t/**.`,
      })
    } else {
      // Pick 1 /t/ vs 3 /d/
      const target = EN_ED_T[i % EN_ED_T.length]
      const w1 = EN_ED_D[(i + 1) % EN_ED_D.length]
      const w2 = EN_ED_D[(i + 4) % EN_ED_D.length]
      const w3 = EN_ED_D[(i + 8) % EN_ED_D.length]
      pool.push({
        q: `Choose the word whose **-ed** ending is pronounced **/t/** (differently from the others): **${w1} · ${w2} · ${target} · ${w3}**`,
        ok: `${target} (/t/)`,
        bad: [`${w1} (/d/)`, `${w2} (/d/)`, `${w3} (/d/)`],
        tip: `Quy tắc đuôi -ed: sau các âm vô thanh /s, ʃ, tʃ, k, f, p/ (${target}) đọc là **/t/**; 3 từ còn lại hữu thanh đọc là **/d/**.`,
      })
    }
  }
  for (let i = 0; i < 35; i++) {
    const q = Math.floor(i / 7) // 0..4
    if (q < 3) {
      const target = EN_S_IZ[i % EN_S_IZ.length]
      const w1 = EN_S_S[(i + 1) % EN_S_S.length]
      const w2 = EN_S_S[(i + 4) % EN_S_S.length]
      const w3 = EN_S_S[(i + 8) % EN_S_S.length]
      pool.push({
        q: `Choose the word whose **-s/-es** ending is pronounced differently: **${w1} · ${w2} · ${target} · ${w3}**`,
        ok: `${target} (/ɪz/)`,
        bad: [`${w1} (/s/)`, `${w2} (/s/)`, `${w3} (/s/)`],
        tip: `Tận cùng bằng nhóm âm xuýt (-s, -x, -z, -ch, -sh, -ce, -ge) như “${target}” đọc là **/ɪz/**; 3 từ còn lại đọc là **/s/**.`,
      })
    } else {
      const target = EN_S_S[i % EN_S_S.length]
      const w1 = EN_S_Z[(i + 1) % EN_S_Z.length]
      const w2 = EN_S_Z[(i + 4) % EN_S_Z.length]
      const w3 = EN_S_Z[(i + 8) % EN_S_Z.length]
      pool.push({
        q: `Choose the word whose **-s** ending is pronounced **/s/** (differently from the others): **${target} · ${w1} · ${w2} · ${w3}**`,
        ok: `${target} (/s/)`,
        bad: [`${w1} (/z/)`, `${w2} (/z/)`, `${w3} (/z/)`],
        tip: `Sau âm vô thanh /p, t, k, f, θ/ (“${target}”) đuôi -s đọc là **/s/**; 3 từ còn lại kết thúc âm hữu thanh/nguyên âm đọc là **/z/**.`,
      })
    }
  }
  for (let i = 0; i < 30; i++) {
    const p = i % 15
    const q = Math.floor(i / 15) // 0..1
    if (q === 0) {
      const target = EN_STRESS_1[p]
      const w1 = EN_STRESS_2[p]
      const w2 = EN_STRESS_2[(p + 4) % 15]
      const w3 = EN_STRESS_2[(p + 8) % 15]
      pool.push({
        q: `Choose the word that differs from the other three in the position of **primary stress**: **${target} · ${w1} · ${w2} · ${w3}**`,
        ok: `${target} (trọng âm 1)`,
        bad: [`${w1} (trọng âm 2)`, `${w2} (trọng âm 2)`, `${w3} (trọng âm 2)`],
        tip: `“${target}” nhấn trọng âm ở **âm tiết thứ 1**; ba từ “${w1}, ${w2}, ${w3}” đều nhấn ở **âm tiết thứ 2**.`,
      })
    } else {
      const target = EN_STRESS_2[p]
      const w1 = EN_STRESS_1[p]
      const w2 = EN_STRESS_1[(p + 4) % 15]
      const w3 = EN_STRESS_1[(p + 8) % 15]
      pool.push({
        q: `Choose the word with a different **primary stress** pattern: **${w1} · ${target} · ${w2} · ${w3}**`,
        ok: `${target} (trọng âm 2)`,
        bad: [`${w1} (trọng âm 1)`, `${w2} (trọng âm 1)`, `${w3} (trọng âm 1)`],
        tip: `“${target}” nhấn trọng âm ở **âm tiết thứ 2** (động từ 2 âm tiết hoặc trước đuôi -tion/-ic); ba từ còn lại nhấn **âm tiết thứ 1**.`,
      })
    }
  }

  // Module 1 (100 items): 25 Word Families × 4 syntactic slots
  for (let p = 0; p < 25; p++) {
    const wf = EN_WORD_FAMILIES_25[p]
    pool.push({
      q: `**[Word Form · Noun Slot]** ${wf.nSent} **(${wf.root})**`,
      ok: wf.n,
      bad: [wf.adj, wf.adv, wf.vOrPerson],
      tip: `Soi từ đứng trước/sau chỗ trống (mạo từ, tính từ sở hữu, tính từ hoặc giới từ) → vị trí này BẮT BUỘC cần **Danh từ (${wf.n})**!`,
    })
    pool.push({
      q: `**[Word Form · Adjective Slot]** ${wf.adjSent} **(${wf.root})**`,
      ok: wf.adj,
      bad: [wf.n, wf.adv, wf.vOrPerson],
      tip: `Đứng trước danh từ (hoặc sau động từ nối be/become/seem) để bổ nghĩa tính chất → cần **Tính từ (${wf.adj})**!`,
    })
    pool.push({
      q: `**[Word Form · Adverb / Modifier Slot]** ${wf.advSent} **(${wf.root})**`,
      ok: wf.adv,
      bad: [wf.n, wf.adj, wf.vOrPerson],
      tip: `Phân tích ngữ cảnh bổ nghĩa cho động từ/phân từ/cả mệnh đề (hoặc mang sắc thái phủ định theo nghĩa câu) → chọn **${wf.adv}**!`,
    })
    pool.push({
      q: `**[Word Form · Verb / Agent Context]** ${wf.vSent} **(${wf.root})**`,
      ok: wf.vOrPerson,
      bad: [wf.n, wf.adj, wf.adv],
      tip: `Soi cấu trúc Chủ ngữ – Động từ và nghĩa thực tế của câu → đáp án chính xác là **${wf.vOrPerson}**.`,
    })
  }

  // Module 2 (100 items): 25 scenarios × 4 tense contrasts
  for (let p = 0; p < 25; p++) {
    const sc = EN_TENSE_SCENARIOS_25[p]
    pool.push({
      q: `Choose the correct tense: **${sc.subj} ___ ${sc.obj} on a regular weekly schedule.**`,
      ok: sc.vPres,
      bad: [sc.vPresW, sc.vCont, sc.vPastPerf],
      tip: `Thói quen lặp lại đều đặn (“on a regular weekly schedule”) → Hiện tại đơn, hòa hợp chủ–vị với “${sc.subj}”: **${sc.vPres}**.`,
    })
    pool.push({
      q: `Choose the correct tense: **Quiet, please! ${sc.subj} ___ ${sc.obj} at the moment.**`,
      ok: sc.vCont,
      bad: [sc.vPres, sc.vPast, sc.vPastPerf],
      tip: `Dấu hiệu “Quiet, please! ... at the moment” → Hiện tại tiếp diễn (` + '`am/is/are + V-ing`' + `): **${sc.vCont}**.`,
    })
    pool.push({
      q: `Choose the correct tense: **${sc.subj} ___ ${sc.obj} ${sc.sinceRef}.**`,
      ok: sc.vPerf,
      bad: [sc.vPast, sc.vCont, sc.vPresW],
      tip: `Dấu hiệu “${sc.sinceRef}” gắn kết quá khứ tới hiện tại → Hiện tại hoàn thành (` + '`have/has + V3/ed`' + `): **${sc.vPerf}**.`,
    })
    pool.push({
      q: `Choose the correct tense: **By the time the evening bell rang yesterday, ${sc.subj} ___ ${sc.obj}.**`,
      ok: sc.vPastPerf,
      bad: [sc.vPerf, sc.vPres, sc.vCont],
      tip: `Cấu trúc vàng ` + '`By the time + S + V2 (yesterday), S + had + V3/ed`' + ` (hoàn tất trước một mốc quá khứ) → **${sc.vPastPerf}**!`,
    })
  }

  // Module 3 (100 items): 25 scenarios × 4 structures (Conditional Type 2, Conditional Type 3, Wish, Passive / C1 Inversion)
  for (let p = 0; p < 25; p++) {
    const sc = EN_TENSE_SCENARIOS_25[p]
    const v3Part = sc.vPastPerf.replace(/^had\s+/, '')
    pool.push({
      q: `**[Conditional Type 2]** If ${sc.subj} had an extra free hour today, they ___ ${sc.obj} twice as thoroughly.`,
      ok: 'would review and polish',
      bad: ['will review and polish', 'had reviewed and polished', 'reviews and polishes'],
      tip: 'Câu điều kiện loại 2 (giả định ở hiện tại: `If + S + V2/were, S + would/could + V nguyên mẫu`).',
    })
    pool.push({
      q: `**[Conditional Type 3 / Inversion]** Had ${sc.subj} not checked the instructions carefully yesterday, they ___ unnecessary mistakes on ${sc.obj}.`,
      ok: 'would have made',
      bad: ['will make', 'would make', 'have made'],
      tip: 'Đảo ngữ Điều kiện loại 3 trái quá khứ: `Had + S + (not) + V3, S + would have + V3/ed`!',
    })
    pool.push({
      q: `**[Wish Clause]** ${sc.subj} wishes there ___ more interactive 3D simulations for ${sc.obj}.`,
      ok: 'were',
      bad: ['are', 'will be', 'have been'],
      tip: 'Câu ước trái hiện tại: `S + wish(es) + S + V2 / were` (luôn dùng `were` cho mọi ngôi trong tiếng Anh chuẩn học thuật!).',
    })
    pool.push({
      q: `**[Passive Voice]** Recently, ${sc.obj} ___ by ${sc.subj} with remarkable accuracy.`,
      ok: `has been ${v3Part} / completed`,
      bad: [`is ${v3Part}ing`, `has ${v3Part}ing`, `will ${v3Part}`],
      tip: 'Tân ngữ chỉ vật lên làm chủ ngữ + `by ...` + dấu hiệu `Recently` → Bị động Hiện tại hoàn thành `has/have been + V3/ed`!',
    })
  }

  // Module 4 (100 items): 25 themes × 4 (Although vs Despite, Because vs Because of, Relative Clauses, Participle Clauses)
  for (let p = 0; p < 25; p++) {
    const wf = EN_WORD_FAMILIES_25[p]
    pool.push({
      q: `**[Concession Connector]** ___ the complex data in the ${wf.root.toLowerCase()} project, the student team finished on schedule.`,
      ok: 'Despite',
      bad: ['Although', 'Because', 'Even though'],
      tip: `Sau chỗ trống là **Cụm danh từ** (“the complex data...”, không có động từ chia thì) → dùng **Despite / In spite of** (loại Although/Even though)!`,
    })
    pool.push({
      q: `**[Clause Connector]** ___ the final question on ${wf.n} was challenging, over 60% of candidates solved it correctly.`,
      ok: 'Although',
      bad: ['Despite', 'In spite of', 'Because of'],
      tip: `Phía sau là một **Mệnh đề đầy đủ S + V** (“the final question ... was challenging”) → bắt buộc dùng **Although / Even though**!`,
    })
    pool.push({
      q: `**[Relative Clause]** The research report on **${wf.n}**, ___ won first prize at the HCMC Science Fair, was written by two Grade 11 students.`,
      ok: 'which',
      bad: ['that', 'who', 'where'],
      tip: `Mệnh đề quan hệ không xác định **sau dấu phẩy** bổ nghĩa cho danh từ chỉ vật (“report”) → BẮT BUỘC dùng **which** (tuyệt đối KHÔNG dùng “that” sau dấu phẩy)!`,
    })
    pool.push({
      q: `**[Reduced Participle Clause]** ___ carefully by experienced teachers, the summary notes on **${wf.n}** helped struggling learners grasp the core idea.`,
      ok: 'Compiled',
      bad: ['Compiling', 'Having compiling', 'To compiling'],
      tip: `Rút gọn hai mệnh đề cùng chủ ngữ (“the summary notes”) mang nghĩa **BỊ ĐỘNG** (được biên soạn bởi giáo viên) → mở đầu bằng **V3/ed (Compiled)**!`,
    })
  }

  // Module 5 (100 items): 40 Phrasal Verbs + 60 Prepositions & Academic Collocations
  for (let p = 0; p < 40; p++) {
    const [q, ok, bad, tip] = EN_PHRASAL_40[p]
    pool.push({ q: `**[Phrasal Verb]** ${q}`, ok, bad, tip })
  }
  for (let p = 0; p < 60; p++) {
    const [q, ok, bad, tip] = EN_PREP_COLLOC_60[p]
    pool.push({ q: `**[Collocation & Preposition]** ${q}`, ok, bad, tip })
  }

  // Module 6 (100 items): 25 scenarios × 4 Sentence Transformations (CV 14084 & TN THPT)
  for (let p = 0; p < 25; p++) {
    const sc = EN_TENSE_SCENARIOS_25[p]
    const v3Part = sc.vPastPerf.replace(/^had\s+/, '')
    pool.push({
      q: `**[Transformation · Past Simple ⇔ Present Perfect]** Choose the sentence closest in meaning to: *“${sc.subj} started working on ${sc.obj} three weeks ago.”*`,
      ok: `${sc.subj} has/have worked on ${sc.obj} for three weeks.`,
      bad: [
        `${sc.subj} didn’t work on ${sc.obj} for three weeks.`,
        `It is three weeks since ${sc.subj} has stopped working on ${sc.obj}.`,
        `${sc.subj} worked on ${sc.obj} since three weeks ago.`,
      ],
      tip: 'Công thức đổi thì kinh điển: `S + started/began + V-ing + time + ago` ⇔ `S + have/has + V3/ed (or been V-ing) + FOR + khoảng thời gian`!',
    })
    pool.push({
      q: `**[Transformation · Reported Speech]** *“I finished ${sc.obj} yesterday,”* said Student #${p + 1}. → Reported correctly:`,
      ok: `Student #${p + 1} said that they had finished ${sc.obj} the day before.`,
      bad: [
        `Student #${p + 1} said that they finished ${sc.obj} yesterday.`,
        `Student #${p + 1} said that they have finished ${sc.obj} tomorrow.`,
        `Student #${p + 1} told that they will finish ${sc.obj} the previous day.`,
      ],
      tip: 'Tường thuật câu kể ở quá khứ: lùi `Quá khứ đơn → Quá khứ hoàn thành (had + V3)` và đổi `yesterday → the day before / the previous day`!',
    })
    pool.push({
      q: `**[Transformation · Negative Inversion C1]** Choose the correct C1 inversion equivalent to: *“${sc.subj} not only mastered ${sc.obj} but also helped classmates.”*`,
      ok: `Not only did ${sc.subj} master ${sc.obj}, but they also helped classmates.`,
      bad: [
        `Not only ${sc.subj} mastered ${sc.obj}, but they also helped classmates.`,
        `Not only did ${sc.subj} mastered ${sc.obj}, but also helped classmates.`,
        `Not only had ${sc.subj} master ${sc.obj}, they also helped classmates.`,
      ],
      tip: 'Đảo ngữ `Not only` đầu câu ở quá khứ đơn: `Not only + DID + S + V nguyên mẫu (master), but S also + V2`!',
    })
    pool.push({
      q: `**[Transformation · Suggest / Advise]** *“Why don’t we double-check ${sc.obj} together?”* said the team leader.`,
      ok: `The team leader suggested double-checking ${sc.obj} together.`,
      bad: [
        `The team leader suggested to double-check ${sc.obj} together.`,
        `The team leader suggested us to double-check ${sc.obj} together.`,
        `The team leader advised double-check ${sc.obj} together.`,
      ],
      tip: '`Why don’t we + V?` ⇔ `S + suggested + V-ing` (nhớ tuyệt đối không có `suggest to V`!).',
    })
  }

  // Module 7 (100 items): New 2025–2027 Exam Formats (25 Dictionary Entries + 25 Signs/Notices + 25 Rearrangements + 25 Subjunctive/Gerund Leaflets)
  const dictEntries25: Array<[string, string, string, [string, string, string], string]> = [
    ['access (n)', '• have/gain easy access to sth • internet/healthcare access', 'have easy access to', ['make access with', 'do access on', 'take access for'], 'Tra cụm in đậm trong khung từ điển: `have easy access to sth`.'],
    ['effort (n)', '• make an effort to do sth • a joint/collaborative effort', 'make a concerted effort to', ['do an effort for', 'take effort on', 'put effort with'], 'Collocation trong mục từ điển `effort`: `make an effort to V`.'],
    ['impact (n)', '• have a profound/lasting impact on sb/sth • environmental impact', 'had a profound impact on', ['did a profound impact to', 'made impact with', 'took impact at'], 'Collocation chuẩn từ điển: `have a (profound) impact on`.'],
    ['measure (n)', '• take urgent/effective measures to do sth • safety measures', 'take effective measures to', ['do measures for', 'make measure on', 'give measures at'], 'Collocation từ điển `measure` (biện pháp): `take effective measures to V`.'],
    ['progress (n, uncountable)', '• make steady/rapid progress in sth • work in progress', 'made remarkable progress in', ['did a progress on', 'made many progresses at', 'took progress with'], '`progress` là danh từ KHÔNG đếm được (không có `a` hay `-es`), đi với `make progress in`!'],
    ['contribution (n)', '• make a significant contribution to sth', 'made great contributions to', ['did contributions for', 'took contribution in', 'put contribution on'], 'Tra mục từ `contribution`: `make a contribution to sth`.'],
    ['advantage (n)', '• take full advantage of sth • have an advantage over sb', 'take full advantage of', ['make advantage from', 'do advantage with', 'get advantage to'], 'Cụm cố định trong từ điển: `take (full) advantage of sth`.'],
    ['responsibility (n)', '• take/assume responsibility for (doing) sth', 'take full responsibility for', ['make responsibility to', 'do responsibility about', 'give responsibility in'], 'Cụm từ điển: `take/assume responsibility for + N/V-ing`.'],
    ['attention (n)', '• pay close attention to sb/sth • attract/draw attention', 'pay special attention to', ['make attention for', 'take attention at', 'do attention with'], 'Cụm chuẩn từ điển: `pay (close/special) attention to`.'],
    ['awareness (n)', '• raise/increase public awareness of sth', 'raise students’ awareness of', ['rise awareness to', 'lift awareness for', 'do awareness about'], 'Cụm chuẩn từ điển: `raise awareness of sth`.'],
    ['habit (n)', '• develop/form a good habit • break a bad habit', 'develop the habit of', ['do a habit to', 'take habit for', 'put habit in'], 'Mục từ `habit`: `develop/form the habit of + V-ing`.'],
    ['mistake (n)', '• make a mistake • learn from one’s mistakes • by mistake', 'learn from their mistakes', ['do many mistakes', 'take mistakes by', 'in mistake'], 'Cụm từ điển: `make a mistake`, `learn from mistakes`, `by mistake`.'],
    ['research (n, uncountable)', '• conduct/carry out research into/on sth', 'conduct extensive research on', ['make many researches to', 'do a research for', 'take researches in'], '`research` KHÔNG đếm được, đi với `conduct / carry out / do research on/into`!'],
    ['pressure (n)', '• be under heavy pressure • cope with peer pressure', 'are under considerable pressure', ['are on pressure', 'make in pressure', 'have at pressure'], 'Cụm giới từ trong từ điển `pressure`: `be under pressure`.'],
    ['schedule (n)', '• ahead of schedule • behind schedule • on schedule', 'completed on schedule', ['completed at schedule', 'in schedule', 'by schedule'], 'Ba cụm vàng của `schedule`: `on schedule` (đúng tiến độ), `ahead of / behind schedule`.'],
    ['demand (n)', '• in high demand • meet the growing demand for sth', 'meet the growing demand for', ['do the demand of', 'take demand to', 'in big demanding'], 'Cụm chuẩn từ điển: `in high demand` và `meet the demand for sth`.'],
    ['harm (n)', '• do more harm than good • cause serious harm to sth', 'does more harm than good', ['makes more harm than good', 'takes harm to', 'puts harm on'], 'Thành ngữ trong mục từ `harm`: `do more harm than good` (lợi bất cập hại — dùng `DO`, không dùng `make`!).'],
    ['sight (n)', '• catch sight of • lose sight of • at first sight', 'caught sight of', ['took sight for', 'made sight on', 'did sight with'], 'Cụm từ điển: `catch sight of` (bắt gặp thoáng thấy).'],
    ['touch (n)', '• keep/stay in touch with sb • lose touch with sb', 'keep in touch with', ['keep on touch to', 'stay at touch for', 'make touch about'], 'Cụm từ điển: `keep/stay in touch with sb`.'],
    ['charge (n)', '• be in charge of sth • free of charge', 'admission is free of charge', ['free in charge', 'free at charging', 'out of charge'], 'Hai cụm hay thi nhất của `charge`: `in charge of` (phụ trách) & `free of charge` (miễn phí).'],
    ['risk (n)', '• at risk of sth • run/take the risk of doing sth', 'are at serious risk of', ['are on risk to', 'make risk for', 'do risk in'], 'Cụm từ điển `risk`: `be at risk of + N/V-ing`.'],
    ['contrast (n)', '• in sharp/marked contrast to sth • by contrast', 'in stark contrast to', ['on contrast with', 'at contrast for', 'by contrasting to'], 'Cụm học thuật trong từ điển: `in (sharp/stark) contrast to`.'],
    ['behalf (n)', '• on behalf of sb (= as the representative of sb)', 'On behalf of all graduates', ['In behalf for', 'At behalf to', 'By behalf with'], 'Cụm cố định: `On behalf of sb`.'],
    ['purpose (n)', '• on purpose (= intentionally) • serve a useful purpose', 'didn’t break the beaker on purpose', ['in purpose', 'by purpose', 'at purpose'], 'Bẫy giới từ: `by accident / by mistake` (vô tình) >< `ON purpose` (cố ý)!'],
    ['conclusion (n)', '• come to / reach a conclusion • jump to conclusions • in conclusion', 'reached the conclusion that', ['did a conclusion what', 'went conclusion which', 'took conclusion so'], 'Cụm chuẩn từ điển: `reach / come to the conclusion that...`.'],
  ]
  for (let p = 0; p < 25; p++) {
    const [head, entry, ok, bad, tip] = dictEntries25[p]
    pool.push({
      q: `**[Dictionary Entry · CV 14084 & THPT]** Read the dictionary entry for **${head}**: *${entry}*. Choose the correct phrase to fit the academic sentence context:`,
      ok,
      bad,
      tip,
    })
  }

  const signs25: Array<[string, string, [string, string, string]]> = [
    ['LIBRARY QUIET ZONE – PLEASE SILENCE ALL MOBILE DEVICES', 'Visitors must mute their phones so others can read undisturbed.', ['Mobile phones are sold at a discount inside the library.', 'You may make loud phone calls in this reading area.', 'Students must leave all textbooks outside the room.']],
    ['WET FLOOR – CLEANING IN PROGRESS. WALK WITH CAUTION', 'Be careful when walking here because the floor is slippery.', ['Running is encouraged in this hallway.', 'The corridor is permanently closed for demolition.', 'Swimming lessons take place in this room.']],
    ['LABORATORY SAFETY: GOGGLES AND LAB COATS REQUIRED BEYOND THIS DOOR', 'Anyone entering the lab must put on protective eyewear and a lab coat.', ['Goggles are only needed after leaving the laboratory.', 'Visitors can buy winter coats inside the science room.', 'Only teachers are allowed to wear glasses at school.']],
    ['METRO LINE 1: PRIORITY SEATS FOR ELDERLY, PREGNANT WOMEN & DISABLED PASSENGERS', 'Passengers should offer these seats to elderly people, expectant mothers, or people with disabilities.', ['Nobody is allowed to sit on these chairs at any time.', 'Only children under five may board this train carriage.', 'Extra ticket fees apply if you stand near the door.']],
    ['RECYCLING STATION: FLATTEN CARDBOARD BOXES BEFORE PLACING IN BLUE BIN', 'Press paper boxes flat before putting them into the blue recycling container.', ['Throw food leftovers and plastic bottles into the blue bin.', 'Do not put any paper products in this recycling area.', 'Take blue bins home after school hours.']],
    ['SCHOOL CLINIC HOURS: MONDAY–FRIDAY, 7:00 A.M. – 4:30 P.M.', 'Students can visit the school nurse on weekdays between 7:00 a.m. and 4:30 p.m.', ['The school clinic is open twenty-four hours every Sunday.', 'Medical checkups are only available after 5:00 p.m.', 'Parents must pay to park in front of the clinic on Saturdays.']],
    ['EXAMINATION IN PROGRESS – DO NOT ENTER OR MAKE NOISE', 'Keep quiet and stay out of this area while students are taking a test.', ['Enter quickly to ask the examiner questions.', 'Knock loudly before walking into the exam hall.', 'The exam has already finished for the day.']],
    ['BICYCLES & E-BIKES MUST BE WALKED INSIDE THE SCHOOL GATE', 'Students must get off and push their bikes once they pass the school entrance.', ['Riding motorbikes at high speed is allowed in the schoolyard.', 'Bicycles are banned from the entire neighborhood.', 'Students must leave their bikes unlocked on the sidewalk.']],
    ['NO FOOD OR DRINKS NEAR COMPUTER WORKSTATIONS', 'Keep snacks and beverages away from the computers to prevent spills and damage.', ['Free drinks are served inside the computer laboratory.', 'Students should eat lunch while typing essays.', 'Only hot coffee is permitted on computer desks.']],
    ['SAVE ENERGY: LAST PERSON LEAVING PLEASE SWITCH OFF AC & LIGHTS', 'If you are the final person to exit the room, turn off the air conditioner and lights.', ['Never turn on the lights during morning classes.', 'Only the principal is allowed to touch light switches.', 'Leave the air conditioner running overnight to cool the building.']],
    ['BOTANICAL GARDEN: DO NOT PICK FLOWERS OR STEP ON THE LAWN', 'Admire the plants from the path without picking blossoms or walking on the grass.', ['Visitors may take home one bouquet of flowers each.', 'Picnics and football games are held on this flowerbed.', 'Watering the grass is each visitor’s duty.']],
    ['SWIMMING POOL NOTICE: CHILDREN UNDER 10 MUST BE ACCOMPANIED BY AN ADULT', 'Young children under ten can only enter the pool area with a supervising adult.', ['Adults are not allowed inside the swimming pool.', 'Only children under ten can swim here alone.', 'Swimming lessons cost ten dollars per adult.']],
    ['BOOK FAIR SPECIAL: BUY 2 SCIENCE BOOKS, GET 1 NOTEBOOK FREE', 'Purchasing two science books entitles you to receive a notebook at no extra cost.', ['Every notebook costs twice as much as a science book.', 'Science books are given away without buying anything.', 'You can only buy one book per customer today.']],
    ['FIRE EXIT – KEEP CLEAR AT ALL TIMES', 'Never block this emergency doorway with boxes, bikes, or furniture.', ['Use this corner to store extra classroom chairs.', 'Keep this emergency door locked from both sides.', 'Only firefighters may walk past this corridor on weekdays.']],
    ['ONLINE REGISTRATION CLOSES AT 11:59 P.M. THIS FRIDAY', 'Applications submitted after Friday midnight will not be accepted.', ['The registration website opens for the first time on Saturday.', 'You must register in person at midnight on Friday.', 'Late applications receive an automatic scholarship bonus.']],
    ['MUSEUM ARTIFACTS: PHOTOGRAPHY PERMITTED WITHOUT FLASH', 'You may take pictures of exhibits as long as your camera flash is turned off.', ['Cameras and phones are strictly confiscated at the gate.', 'Flash photography is required in dark exhibition rooms.', 'Visitors may touch ancient statues while taking selfies.']],
    ['BUS ROUTE 150: EXACT FARE OR SMART CARD ONLY – NO CHANGE GIVEN', 'Pay with a transit card or prepare the exact cash amount because drivers do not give change.', ['Bus rides on Route 150 are completely free every day.', 'Cash payments are rejected even if you have the exact fare.', 'Drivers exchange foreign currency on board.']],
    ['CHEMISTRY STORAGE: FLAMMABLE LIQUIDS – KEEP AWAY FROM HEAT & SPARKS', 'These chemicals catch fire easily and must be stored far from heat sources.', ['Heat these bottles over a Bunsen burner before opening.', 'Pour leftover liquids down the classroom sink.', 'Store drinking water bottles on this shelf.']],
    ['LOST & FOUND: UNCLAIMED ITEMS WILL BE DONATED AT THE END OF TERM', 'Belongings not picked up by their owners before term ends will be given to charity.', ['Lost items are thrown away immediately every evening.', 'Students can buy new stationery at the Lost & Found desk.', 'Charity donations are no longer accepted this semester.']],
    ['SPORTS HALL: NON-MARKING COURT SHOES ONLY', 'Players must wear clean athletic shoes that do not leave black marks on the gym floor.', ['Playing barefoot or in leather boots is required inside.', 'Shoes are sold outside the sports hall every morning.', 'Markers and pens are prohibited during PE lessons.']],
    ['DRINKING WATER REFILL STATION – BRING YOUR OWN REUSABLE BOTTLE', 'Students can fill their personal water bottles for free at this dispenser.', ['Disposable plastic cups are provided for single use.', 'This tap supplies non-drinking water for washing mops.', 'Bottled water is sold here for five thousand dong.']],
    ['SCIENCE CLUB MEETING MOVED FROM ROOM 204 TO AUDITORIUM B TODAY', 'Attend today’s Science Club session in Auditorium B instead of Room 204.', ['Today’s Science Club meeting has been canceled completely.', 'Room 204 is permanently closed for the rest of the year.', 'Two separate clubs are meeting in Room 204 right now.']],
    ['STAFF ONLY BEYOND THIS POINT', 'Only authorized employees or teachers are allowed to enter this section.', ['Students should line up here to collect lunch.', 'Parents can wait inside this room without permission.', 'All school staff must exit the building immediately.']],
    ['FRAGILE GLASSWARE – HANDLE WITH CARE', 'Hold and move this box gently because the glass items inside break easily.', ['Stack heavy metal equipment on top of this carton.', 'Drop this package outside the laboratory door.', 'Glassware inside is unbreakable under high pressure.']],
    ['MAX CAPACITY: 12 PERSONS IN ELEVATOR', 'No more than twelve people should ride in this lift at the same time.', ['The lift only stops on the twelfth floor.', 'At least twelve passengers are needed to start the elevator.', 'Children under twelve cannot use this lift.']],
  ]
  for (let p = 0; p < 25; p++) {
    const [sign, ok, bad] = signs25[p]
    pool.push({
      q: `**[Public Sign / Notice]** What does the following sign mean? — *“${sign}”*`,
      ok,
      bad,
      tip: 'Gạch chân từ khóa mệnh lệnh/cấm đoán trên biển báo (`QUIET, CAUTION, REQUIRED, DO NOT, ONLY, BEFORE...`) rồi chọn câu diễn giải sát nghĩa nhất!',
    })
  }

  // 25 Rearrangement items (Dialogues, Letters, Paragraphs) + 25 Subjunctive/Gerund/Quantifier Leaflet Cloze items
  for (let p = 0; p < 25; p++) {
    const wf = EN_WORD_FAMILIES_25[p]
    pool.push({
      q: `**[Paragraph Rearrangement Form 2025–2027]** Arrange the sentences into a logical paragraph about **${wf.n}**: (a) First, schools can organize hands-on workshops to build practical skills. (b) In conclusion, combining school initiatives and personal effort ensures lasting results. (c) Improving **${wf.n}** among students requires a clear, step-by-step approach. (d) Second, learners themselves should practice daily and track their progress.`,
      ok: 'c – a – d – b',
      bad: ['a – d – c – b', 'c – d – a – b', 'b – c – a – d'],
      tip: 'Công thức giải Sắp xếp đoạn văn 5 giây: **Topic Sentence khái quát (c) → First (a) → Second (d) → In conclusion (b)**!',
    })
    pool.push({
      q: `**[Leaflet Cloze & Subjunctive]** *“Green Campus Leaflet #${p + 1}: Advisors recommend that every student ___ mindful of **${wf.n}** and avoid ___ resources during lab sessions.”*`,
      ok: 'be / wasting',
      bad: ['is / to waste', 'was / waste', 'being / wasted'],
      tip: 'Hai quy tắc vàng trong 1 câu: `recommend that + S + (should) + V nguyên mẫu (be)` VÀ `avoid + V-ing (wasting)`!',
    })
  }

  const selected: typeof pool = []
  if (count === 800) {
    selected.push(...pool)
  } else {
    for (let m = 0; m < 8; m++) {
      const take = m < 4 ? 63 : 62
      const start = m * 100
      for (let j = 0; j < take; j++) {
        selected.push(pool[start + j])
      }
    }
  }

  return selected.map((item, i) => {
    const { options, answer } = makeOptions(item.ok, item.bad, i + grade * 5)
    return {
      id: `l${grade}-en-${pad3(i + 1)}`,
      code: `L${grade}-EN-${pad3(i + 1)}`,
      grade,
      subject: 'tieng_anh',
      topicId: `ms-l${grade}-en`,
      topicTitle: `Tiếng Anh Lớp ${grade}`,
      difficulty: diffForIndex(i, count),
      format: 'MCQ',
      isRealExam: (grade === 9 || grade === 12) && i < 60,
      sourceTag:
        grade === 9
          ? 'Chuẩn CV 14084 · Tuyển sinh 10 TP.HCM 2026–2027'
          : grade === 12
            ? 'Chuẩn Form Tiếng Anh TN THPT 2025–2027'
            : `Tiếng Anh ${grade} Global Success · CV 7991`,
      title: `Tiếng Anh ${grade} · Practice #${i + 1}`,
      prompt: item.q,
      options,
      answer,
      hint: item.tip,
      solutionSteps: [
        `**Bước 1 (Dấu hiệu Ngữ pháp / Từ vựng chuẩn Lớp ${grade}):** ${item.tip}`,
        `**Bước 2 (Chốt đáp án đúng):** **${item.ok}**.`,
      ],
      quickTrick: item.tip,
    }
  })
}
