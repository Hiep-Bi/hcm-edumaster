import type {
  MasterDifficulty,
  MasterGrade,
  MasterOption,
  MasterProblem,
  MasterTopicMeta,
} from '@/types/master-bank'

function pad3(n: number): string {
  return String(n).padStart(3, '0')
}

function diffForIndex(idx: number, total: number): MasterDifficulty {
  const ratio = idx / Math.max(1, total)
  if (ratio < 0.25) return 'NHAN_BIET'
  if (ratio < 0.6) return 'THONG_HIEU'
  if (ratio < 0.88) return 'VAN_DUNG'
  return 'VAN_DUNG_CAO'
}

function fmt(n: number, dec = 1): string {
  return String(Number(n.toFixed(dec)))
}

function acc(val: string): string[] {
  return val.includes('.') ? [val.replace('.', ',')] : []
}

function rotOptions(
  correct: string,
  wrongs: [string, string, string],
  seed: number,
): { options: MasterOption[]; answer: 'A' | 'B' | 'C' | 'D' } {
  const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D']
  const arr = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const pos = ((seed % 4) + 4) % 4
  const rotated = [0, 1, 2, 3].map((i) => arr[(i - pos + 4) % 4])
  return {
    options: keys.map((k, idx) => ({ key: k, text: rotated[idx] })),
    answer: keys[pos],
  }
}

export const HIST_GEO_COUNTS: Partial<Record<MasterGrade, { lich_su: number; dia_li: number }>> = {
  6: { lich_su: 200, dia_li: 200 },
  7: { lich_su: 200, dia_li: 200 },
  8: { lich_su: 200, dia_li: 200 },
  9: { lich_su: 200, dia_li: 200 },
  10: { lich_su: 200, dia_li: 200 },
  11: { lich_su: 200, dia_li: 200 },
  12: { lich_su: 350, dia_li: 350 },
}

export function getHistGeoTopics(grade: MasterGrade): MasterTopicMeta[] {
  if (grade < 6) return []
  const c = HIST_GEO_COUNTS[grade]!
  const suDesc: Record<number, string> = {
    6: 'Cách tính thời gian TCN–CN, Xã hội cổ đại, Văn Lang – Âu Lạc, Bắc thuộc & Ngô Quyền 938.',
    7: 'Phát kiến địa lí, Phục hưng, Đại Việt Lý–Trần (3 lần chống Mông–Nguyên) & Lam Sơn – Lê sơ.',
    8: 'Cách mạng tư sản, CMCN 1.0, Phủ Gia Định 1698, Quang Trung 1789, Chống Pháp 1858–1911.',
    9: 'Đảng ra đời 1930, CM Tháng Tám 1945, Điện Biên Phủ 1954, Đại thắng 30/4/1975 & Đổi mới 1986.',
    10: 'Hiện thực vs Nhận thức lịch sử, Văn minh Thế giới, CMCN 1.0–4.0 & 3 Văn minh cổ Việt Nam.',
    11: 'CNTB hiện đại, CNXH từ 1917, Đông Nam Á, Cải cách Minh Mạng & Chủ quyền Biển Đông.',
    12: 'LHQ – Trật tự Đa cực, ASEAN, Kháng chiến 1945–1979, Đổi mới – Đối ngoại & Hồ Chí Minh (QĐ 764).',
  }
  const diaDesc: Record<number, string> = {
    6: 'Tỉ lệ bản đồ, Giờ múi quốc tế, Tính nhiệt độ theo độ cao (0,6°C/100m) & Thủy quyển.',
    7: 'Châu Âu – EU, Châu Á, Châu Phi – Mỹ (gia tăng tự nhiên), Châu Đại Dương & Nam Cực.',
    8: 'Lãnh thổ Việt Nam, Biên độ nhiệt 3 miền, 3 nhóm đất & Biển đảo UNCLOS 1982 (hải lí ↔ km).',
    9: 'Dân cư – Đô thị hóa, Năng suất lúa, Cán cân XNK & Đông Nam Bộ mới (TP.HCM–BD–BRVT) – ĐBSCL.',
    10: 'Góc nhập xạ, Hiệu ứng Phơn 2 sườn núi, Gia tăng dân số thực tế & GDP/GNI bình quân.',
    11: 'HDI – Toàn cầu hóa, EU – ASEAN, Hoa Kỳ – Nga, Nhật Bản – Trung Quốc – Ô-xtrây-li-a.',
    12: 'Thiên nhiên 3 đai cao, Đông Nam Bộ mở rộng, ĐBSCL & 6 công thức Trả lời ngắn (không dùng Atlat).',
  }

  return [
    {
      id: `hg-l${grade}-su`,
      grade,
      subject: 'lich_su',
      title: `Lịch sử Lớp ${grade} · Trục Thời gian, Sự kiện & Tư liệu gốc`,
      shortLabel: 'Lịch sử',
      badge: `${c.lich_su} bài`,
      description: suDesc[grade],
    },
    {
      id: `hg-l${grade}-dia`,
      grade,
      subject: 'dia_li',
      title: `Địa lí Lớp ${grade} · Số liệu, Công thức & Phân hóa Không gian`,
      shortLabel: 'Địa lí',
      badge: `${c.dia_li} bài`,
      description: diaDesc[grade],
    },
  ]
}

interface HistFact {
  year: number
  isBce?: boolean
  event: string
  actor: string
  place: string
  significance: string
  period: string
  wrongActors: [string, string, string]
  wrongSig: [string, string, string]
}

const HIST_FACTS_BY_GRADE: Record<6 | 7 | 8 | 9 | 10 | 11 | 12, HistFact[]> = {
  6: [
    { year: 208, isBce: true, event: 'An Dương Vương xây dựng thành Cổ Loa và lập nước Âu Lạc', actor: 'An Dương Vương (Thục Phán)', place: 'Cổ Loa (Đông Anh, Hà Nội)', significance: 'đưa trung tâm đất nước xuống vùng đồng bằng sông Hồng và xây thành lũy quân sự kiên cố', period: 'Thời đại dựng nước đầu tiên', wrongActors: ['Lý Bí', 'Ngô Quyền', 'Đinh Bộ Lĩnh'], wrongSig: ['chấm dứt thời kì Bắc thuộc', 'mở đầu công cuộc Đổi mới', 'đánh tan quân Mông – Nguyên'] },
    { year: 40, event: 'Khởi nghĩa Hai Bà Trưng bùng nổ tại Hát Môn', actor: 'Trưng Trắc và Trưng Nhị', place: 'Hát Môn – Mê Linh', significance: 'mở đầu truyền thống anh hùng bất khuất chống ách đô hộ phương Bắc của dân tộc', period: 'Thời kì Bắc thuộc', wrongActors: ['Bà Triệu', 'Lý Bí', 'Phùng Hưng'], wrongSig: ['đánh bại đế quốc Mông – Nguyên', 'lập nên nhà nước Đại Việt', 'kí Hiệp định Giơ-ne-vơ'] },
    { year: 248, event: 'Khởi nghĩa Bà Triệu bùng nổ chống quân Ngô', actor: 'Triệu Thị Trinh (Bà Triệu)', place: 'Núi Nưa – Cửu Chân (Thanh Hóa)', significance: 'làm rung chuyển chính quyền đô hộ nhà Ngô và khẳng định ý chí tự chủ mạnh mẽ', period: 'Thời kì Bắc thuộc', wrongActors: ['Trưng Trắc', 'Mai Thúc Loan', 'Khúc Thừa Dụ'], wrongSig: ['đánh tan quân Nam Hán', 'dựng thành Cổ Loa', 'khởi xướng phong trào Cần vương'] },
    { year: 544, event: 'Lý Bí lên ngôi Lý Nam Đế dựng nhà nước Vạn Xuân', actor: 'Lý Bí (Lý Nam Đế)', place: 'Cửa sông Tô Lịch (Hà Nội)', significance: 'khẳng định ý chí độc lập trường tồn và chủ quyền ngang hàng với phương Bắc', period: 'Thời kì Bắc thuộc', wrongActors: ['Ngô Quyền', 'Dương Đình Nghệ', 'Lê Hoàn'], wrongSig: ['lập phủ Gia Định', 'đánh bại quân Thanh', 'mở đầu thời đại Phục hưng'] },
    { year: 722, event: 'Khởi nghĩa Mai Thúc Loan chống ách đô hộ nhà Đường', actor: 'Mai Thúc Loan (Mai Hắc Đế)', place: 'Hoan Châu (Nghệ An – Hà Tĩnh)', significance: 'liên kết rộng rãi lực lượng từ Chăm-pa, Chân Lạp đánh chiếm thành Tống Bình', period: 'Thời kì Bắc thuộc', wrongActors: ['Lý Bí', 'Phùng Hưng', 'Khúc Hạo'], wrongSig: ['đánh bại quân Nam Hán trên sông Bạch Đằng', 'lập nhà nước Văn Lang', 'phát minh la bàn'] },
    { year: 905, event: 'Khúc Thừa Dụ đánh chiếm Tống Bình tự xưng Tiết độ sứ', actor: 'Khúc Thừa Dụ', place: 'Tống Bình (Hà Nội)', significance: 'mở đầu thời kì xây dựng nền tự chủ cho dân tộc Việt Nam', period: 'Bước ngoặt đầu thế kỉ X', wrongActors: ['Ngô Quyền', 'Lý Công Uẩn', 'Trần Quốc Tuấn'], wrongSig: ['chấm dứt hoàn toàn chế độ phong kiến', 'xây dựng Văn Miếu', 'ban hành Luật Hồng Đức'] },
    { year: 938, event: 'Chiến thắng Bạch Đằng đánh tan quân Nam Hán', actor: 'Ngô Quyền', place: 'Sông Bạch Đằng', significance: 'chấm dứt hoàn toàn hơn 1000 năm Bắc thuộc, mở ra kỉ nguyên độc lập tự chủ lâu dài', period: 'Bước ngoặt đầu thế kỉ X', wrongActors: ['Lê Hoàn', 'Lý Thường Kiệt', 'Trần Quốc Tuấn'], wrongSig: ['đánh tan 29 vạn quân Thanh', 'đánh bại quân Minh xâm lược', 'bắt đầu thời kì Bắc thuộc'] },
    { year: 776, isBce: true, event: 'Đại hội thể thao Ô-lim-pích đầu tiên tổ chức tại Hy Lạp', actor: 'Người Hy Lạp cổ đại', place: 'Ô-lim-pi-a (Hy Lạp)', significance: 'khởi nguồn phong trào thể thao hòa bình và tinh thần nhân văn Olympic của nhân loại', period: 'Thế giới cổ đại', wrongActors: ['Người Ai Cập cổ đại', 'Người Lưỡng Hà', 'Người Phù Nam'], wrongSig: ['phát minh ra giấy từ vỏ cây', 'sáng tạo chữ số 0', 'xây dựng Vạn Lý Trường Thành'] },
    { year: 931, event: 'Dương Đình Nghệ đánh đuổi quân Nam Hán giành lại quyền tự chủ', actor: 'Dương Đình Nghệ', place: 'Thành Đại La', significance: 'củng cố nền tự chủ và tạo thế trận chuẩn bị cho chiến thắng Bạch Đằng 938', period: 'Bước ngoặt đầu thế kỉ X', wrongActors: ['An Dương Vương', 'Lý Bí', 'Hồ Quý Ly'], wrongSig: ['dời đô về Thăng Long', 'đặt quốc hiệu Đại Cồ Việt', 'đánh bại quân Xiêm'] },
    { year: 939, event: 'Ngô Quyền bỏ chức Tiết độ sứ, xưng Vương và lập triều đình mới', actor: 'Ngô Quyền', place: 'Kinh đô Cổ Loa', significance: 'khẳng định dứt khoát nền độc lập chủ quyền hoàn toàn của đất nước', period: 'Nhà Ngô', wrongActors: ['Khúc Thừa Dụ', 'Đinh Bộ Lĩnh', 'Lê Lợi'], wrongSig: ['đổi quốc hiệu thành Đại Việt', 'lập phủ Gia Định', 'chia nước thành 30 tỉnh'] },
  ],
  7: [
    { year: 968, event: 'Đinh Bộ Lĩnh dẹp loạn 12 sứ quân, lập nước Đại Cồ Việt', actor: 'Đinh Bộ Lĩnh (Đinh Tiên Hoàng)', place: 'Hoa Lư (Ninh Bình)', significance: 'thống nhất đất nước và xây dựng nhà nước phong kiến tập quyền đầu tiên', period: 'Thời Đinh – Tiền Lê', wrongActors: ['Ngô Quyền', 'Lý Công Uẩn', 'Lê Hoàn'], wrongSig: ['dời đô ra Thăng Long', 'đánh tan quân Mông – Nguyên', 'ban hành Luật Hồng Đức'] },
    { year: 981, event: 'Kháng chiến chống Tống lần thứ nhất thắng lợi trên sông Bạch Đằng và Chi Lăng', actor: 'Lê Hoàn (Lê Đại Hành)', place: 'Bạch Đằng – Chi Lăng', significance: 'đập tan mưu đồ xâm lược của nhà Tống, bảo vệ vững chắc nền độc lập non trẻ', period: 'Thời Tiền Lê', wrongActors: ['Lý Thường Kiệt', 'Trần Quốc Tuấn', 'Ngô Quyền'], wrongSig: ['chấm dứt 1000 năm Bắc thuộc', 'đánh tan quân Minh', 'đánh tan quân Thanh'] },
    { year: 1010, event: 'Lý Công Uẩn ban Chiếu dời đô về thành Đại La đổi tên là Thăng Long', actor: 'Lý Thái Tổ (Lý Công Uẩn)', place: 'Thăng Long (Hà Nội)', significance: 'mở ra kỉ nguyên phát triển rực rỡ của văn minh Đại Việt với kinh đô trung tâm đất nước', period: 'Thời Lý', wrongActors: ['Đinh Bộ Lĩnh', 'Trần Thái Tông', 'Lê Thái Tổ'], wrongSig: ['đánh bại quân Xiêm', 'lập nước Vạn Xuân', 'chia nước thành 30 tỉnh'] },
    { year: 1077, event: 'Chiến thắng trên phòng tuyến sông Như Nguyệt kết thúc kháng chiến chống Tống', actor: 'Lý Thường Kiệt', place: 'Sông Như Nguyệt (sông Cầu)', significance: 'bảo vệ toàn vẹn lãnh thổ Đại Việt cùng bản tuyên ngôn bất hủ Nam quốc sơn hà', period: 'Thời Lý', wrongActors: ['Trần Quốc Tuấn', 'Lê Lợi', 'Quang Trung'], wrongSig: ['đánh tan quân Nam Hán', 'đánh bại quân Mông – Nguyên', 'mở đầu khởi nghĩa Lam Sơn'] },
    { year: 1258, event: 'Quân dân nhà Trần đánh tan cuộc xâm lược Mông Cổ lần thứ nhất tại Đông Bộ Đầu', actor: 'Trần Thái Tông – Trần Thủ Độ', place: 'Bình Lệ Nguyên – Đông Bộ Đầu', significance: 'chặn đứng vó ngựa Mông Cổ bất khả chiến bại bằng chiến thuật vườn không nhà trống', period: 'Thời Trần', wrongActors: ['Lý Thường Kiệt', 'Lê Lợi', 'Nguyễn Huệ'], wrongSig: ['đánh tan quân Tống', 'lập nhà nước Đại Cồ Việt', 'lập phủ Gia Định'] },
    { year: 1285, event: 'Hội nghị Diên Hồng và đại thắng Chương Dương, Hàm Tử, Tây Kết đánh tan 50 vạn quân Nguyên', actor: 'Trần Quốc Tuấn – Trần Nhân Tông', place: 'Thăng Long – Sông Hồng', significance: 'thể hiện sức mạnh đại đoàn kết toàn dân và nghệ thuật phản công thần tốc', period: 'Thời Trần', wrongActors: ['Lê Hoàn', 'Nguyễn Trãi', 'Hồ Quý Ly'], wrongSig: ['chấm dứt thời Bắc thuộc', 'mở đầu thời Lê sơ', 'bắt đầu cuộc Phát kiến địa lí'] },
    { year: 1288, event: 'Chiến thắng Bạch Đằng lần 3 tiêu diệt hoàn toàn thủy quân Nguyên do Ô Mã Nhi chỉ huy', actor: 'Trần Quốc Tuấn (Hưng Đạo Đại vương)', place: 'Sông Bạch Đằng', significance: 'đập tan hoàn toàn ý chí xâm lược Đại Việt của đế quốc Mông – Nguyên', period: 'Thời Trần', wrongActors: ['Ngô Quyền', 'Lý Thường Kiệt', 'Quang Trung'], wrongSig: ['kết thúc khởi nghĩa Lam Sơn', 'đánh bại quân Xiêm', 'đánh bại thực dân Pháp'] },
    { year: 1427, event: 'Chiến thắng Chi Lăng – Xương Giang kết thúc 10 năm khởi nghĩa Lam Sơn', actor: 'Lê Lợi và Nguyễn Trãi', place: 'Chi Lăng – Xương Giang', significance: 'quét sạch quân Minh, khôi phục hoàn toàn nền độc lập và lập ra triều Lê sơ', period: 'Khởi nghĩa Lam Sơn', wrongActors: ['Hồ Quý Ly', 'Trần Quốc Tuấn', 'Lý Thái Tổ'], wrongSig: ['đánh tan quân Thanh', 'lập nhà nước Vạn Xuân', 'phát hiện ra châu Mỹ'] },
    { year: 1483, event: 'Ban hành Quốc triều hình luật (Bộ luật Hồng Đức)', actor: 'Vua Lê Thánh Tông', place: 'Kinh đô Thăng Long', significance: 'đỉnh cao pháp luật phong kiến Việt Nam với điểm tiến bộ bảo vệ phụ nữ và chủ quyền lãnh thổ', period: 'Thời Lê sơ', wrongActors: ['Vua Lý Thái Tông', 'Vua Minh Mạng', 'Vua Gia Long'], wrongSig: ['phát hành tiền giấy đầu tiên', 'chia nước thành 30 tỉnh', 'xây thành Cổ Loa'] },
    { year: 1492, event: 'Hải trình vượt Đại Tây Dương tìm ra châu Mỹ', actor: 'C. Cô-lôm-bô', place: 'Châu Mỹ', significance: 'mở đầu làn sóng phát kiến địa lí kết nối giao thương các châu lục trên thế giới', period: 'Phát kiến địa lí', wrongActors: ['F. Ma-gien-lăng', 'Mác-tin Lu-thơ', 'Giêm Oát'], wrongSig: ['chứng minh thuyết Nhật tâm', 'khởi phát Cách mạng công nghiệp', 'thành lập Liên hợp quốc'] },
  ],
  8: [
    { year: 1698, event: 'Thiết lập phủ Gia Định gồm hai huyện Phước Long và Tân Bình', actor: 'Lễ Thành Hầu Nguyễn Hữu Cảnh', place: 'Sài Gòn – Gia Định (TP.HCM)', significance: 'đánh dấu mốc hình thành bộ máy hành chính chính thức khai sinh Sài Gòn – TP.HCM', period: 'Khai phá Nam Bộ', wrongActors: ['Nguyễn Huệ', 'Trương Định', 'Nguyễn Trung Trực'], wrongSig: ['đánh tan 29 vạn quân Thanh', 'kí Hiệp ước Pa-tơ-nốt', 'phá ngục Ba-xti'] },
    { year: 1776, event: 'Công bố Tuyên ngôn Độc lập của Hợp chúng quốc Hoa Kỳ (4/7)', actor: 'Tô-mát Giép-phéc-xơn & Đại hội 13 bang', place: 'Phi-la-đen-phi-a (Hoa Kỳ)', significance: 'khẳng định quyền bình đẳng tự nhiên của con người và thành lập nhà nước Cộng hòa Mỹ', period: 'Cách mạng Tư sản', wrongActors: ['Rô-be-xpi-e', 'Giêm Oát', 'Na-pô-lê-ông'], wrongSig: ['mở đầu CMCN lần 1', 'chấm dứt Chiến tranh lạnh', 'thành lập EU'] },
    { year: 1784, event: 'Chế tạo thành công máy hơi nước hoàn chỉnh có thể dùng mọi nơi', actor: 'Giêm Oát (James Watt)', place: 'Nước Anh', significance: 'tạo bước nhảy vọt quyết định của Cách mạng công nghiệp lần thứ nhất (cơ khí hóa)', period: 'Cách mạng Công nghiệp 1.0', wrongActors: ['Tô-mát Ê-đi-xơn', 'Anh em nhà Rai', 'C. Cô-lôm-bô'], wrongSig: ['mở đầu kỉ nguyên điện khí hóa 2.0', 'phát minh Internet', 'lật đổ chế độ phong kiến Pháp'] },
    { year: 1785, event: 'Chiến thắng Rạch Gầm – Xoài Mút đánh tan 5 vạn quân Xiêm', actor: 'Nguyễn Huệ (Tây Sơn)', place: 'Sông Tiền (Tiền Giang)', significance: 'đập tan âm mưu xâm lược của quân Xiêm, bảo vệ vững chắc vùng đất Nam Bộ', period: 'Phong trào Tây Sơn', wrongActors: ['Nguyễn Hữu Cảnh', 'Trương Định', 'Lê Lợi'], wrongSig: ['đánh tan 29 vạn quân Thanh', 'đánh tan quân Nam Hán', 'chấm dứt Bắc thuộc'] },
    { year: 1789, event: 'Đại thắng Ngọc Hồi – Đống Đa (Tết Kỷ Dậu) đánh tan 29 vạn quân Thanh', actor: 'Hoàng đế Quang Trung (Nguyễn Huệ)', place: 'Thăng Long (Hà Nội)', significance: 'bảo vệ vững chắc nền độc lập dân tộc bằng cuộc hành quân thần tốc vĩ đại', period: 'Phong trào Tây Sơn', wrongActors: ['Lý Thường Kiệt', 'Trần Quốc Tuấn', 'Lê Hoàn'], wrongSig: ['lập phủ Gia Định', 'đánh tan quân Nguyên', 'kí Hiệp ước Giơ-ne-vơ'] },
    { year: 1858, event: 'Liên quân Pháp – Tây Ban Nha nổ súng xâm lược Việt Nam ngày 1/9', actor: 'Quân dân Đà Nẵng – Nguyễn Tri Phương', place: 'Bán đảo Sơn Trà (Đà Nẵng)', significance: 'mở đầu quá trình thực dân Pháp xâm lược nước ta và làm phá sản kế hoạch đánh nhanh thắng nhanh', period: 'Chống Pháp 1858–1884', wrongActors: ['Phan Đình Phùng', 'Hoàng Hoa Thám', 'Nguyễn Ái Quốc'], wrongSig: ['hoàn thành thống nhất đất nước', 'chấm dứt ách đô hộ Pháp', 'thành lập Mặt trận Việt Minh'] },
    { year: 1861, event: 'Chiến thắng vàm Nhật Tảo đốt cháy tàu chiến Ét-pê-răng của thực dân Pháp', actor: 'Nguyễn Trung Trực', place: 'Sông Vàm Cỏ Đông (Long An)', significance: 'cổ vũ mạnh mẽ tinh thần kháng chiến bất khuất của nhân dân Nam Kì', period: 'Kháng chiến Nam Kì', wrongActors: ['Trương Định', 'Phan Bội Châu', 'Nguyễn Trường Tộ'], wrongSig: ['giải phóng Thăng Long', 'giải phóng Đà Nẵng', 'thành lập Đảng Cộng sản'] },
    { year: 1884, event: 'Triều đình Huế kí Hiệp ước Pa-tơ-nốt ngày 6/6', actor: 'Triều đình nhà Nguyễn và thực dân Pháp', place: 'Kinh thành Huế', significance: 'đánh dấu thực dân Pháp cơ bản hoàn thành cuộc xâm lược, biến Việt Nam thành thuộc địa nửa phong kiến', period: 'Chống Pháp 1858–1884', wrongActors: ['Vua Quang Trung', 'Vua Minh Mạng', 'Chính phủ VNDCCH'], wrongSig: ['khôi phục hoàn toàn độc lập dân tộc', 'giải phóng miền Bắc', 'kết thúc kháng chiến chống Mỹ'] },
    { year: 1885, event: 'Ban Chiếu Cần vương và bùng nổ khởi nghĩa Hương Khê kéo dài 10 năm', actor: 'Vua Hàm Nghi, Tôn Thất Thuyết & Phan Đình Phùng', place: 'Miền Trung – Hà Tĩnh', significance: 'thổi bùng phong trào yêu nước chống Pháp sâu rộng cuối thế kỉ XIX theo ngọn cờ phong kiến', period: 'Phong trào Cần vương', wrongActors: ['Hoàng Hoa Thám', 'Phan Châu Trinh', 'Nguyễn Hữu Cảnh'], wrongSig: ['thắng lợi giải phóng hoàn toàn đất nước', 'lập chính quyền Xô viết', 'mở đầu công cuộc Đổi mới'] },
    { year: 1911, event: 'Người thanh niên Nguyễn Tất Thành rời Bến Nhà Rồng ra đi tìm đường cứu nước (5/6)', actor: 'Nguyễn Tất Thành (Văn Ba)', place: 'Bến cảng Nhà Rồng (Sài Gòn)', significance: 'mở ra hướng đi hoàn toàn mới — sang phương Tây tìm con đường giải phóng dân tộc triệt để', period: 'Đầu thế kỉ XX', wrongActors: ['Phan Bội Châu', 'Phan Châu Trinh', 'Hoàng Hoa Thám'], wrongSig: ['thành lập tổ chức Đông Du tại Nhật', 'lãnh đạo khởi nghĩa Yên Thế', 'ban hành Chiếu Cần vương'] },
  ],
  9: [
    { year: 1920, event: 'Nguyễn Ái Quốc đọc Sơ thảo Luận cương Lê-nin về vấn đề dân tộc và thuộc địa (7/1920)', actor: 'Nguyễn Ái Quốc', place: 'Pa-ri (Pháp)', significance: 'tìm thấy con đường cứu nước đúng đắn duy nhất cho dân tộc Việt Nam — con đường cách mạng vô sản', period: 'Chuẩn bị lập Đảng', wrongActors: ['Phan Bội Châu', 'Phan Châu Trinh', 'Nguyễn Thái Học'], wrongSig: ['kí Hiệp định Sơ bộ', 'tuyên bố Độc lập', 'lập Mặt trận Việt Minh'] },
    { year: 1930, event: 'Hội nghị hợp nhất 3 tổ chức cộng sản thành lập Đảng Cộng sản Việt Nam (3/2)', actor: 'Nguyễn Ái Quốc', place: 'Cửu Long (Hương Cảng)', significance: 'chấm dứt hoàn toàn cuộc khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo cách mạng Việt Nam', period: 'Đảng ra đời', wrongActors: ['Võ Nguyên Giáp', 'Trường Chinh', 'Phan Đình Phùng'], wrongSig: ['giành chính quyền trên cả nước', 'kết thúc kháng chiến chống Pháp', 'khởi xướng Đổi mới'] },
    { year: 1941, event: 'Hội nghị Trung ương 8 quyết định đặt giải phóng dân tộc lên hàng đầu và lập Mặt trận Việt Minh', actor: 'Nguyễn Ái Quốc và Trung ương Đảng', place: 'Pác Bó (Cao Bằng)', significance: 'hoàn chỉnh chuyển hướng chỉ đạo chiến lược, tập hợp khối đại đoàn kết toàn dân chuẩn bị Tổng khởi nghĩa', period: '1939–1945', wrongActors: ['Vua Bảo Đại', 'Hội đồng Bảo an LHQ', 'Liên minh châu Âu'], wrongSig: ['đánh thắng quân Mỹ', 'gia nhập ASEAN', 'mở chiến dịch Điện Biên Phủ'] },
    { year: 1945, event: 'Tổng khởi nghĩa Tháng Tám thành công (Sài Gòn 25/8) và Tuyên ngôn Độc lập ngày 2/9', actor: 'Chủ tịch Hồ Chí Minh và toàn dân tộc', place: 'Quảng trường Ba Đình – Cả nước', significance: 'lật đổ ách phát xít – thực dân – phong kiến, khai sinh nước Việt Nam Dân chủ Cộng hòa', period: 'Cách mạng Tháng Tám', wrongActors: ['Vua Quang Trung', 'Trần Quốc Tuấn', 'Phan Bội Châu'], wrongSig: ['kết thúc kháng chiến chống Mỹ', 'kí Hiệp định Pa-ri', 'gia nhập WTO'] },
    { year: 1950, event: 'Chiến dịch Biên giới thu – đông toàn thắng khai thông tuyến biên giới Việt – Trung', actor: 'Quân đội nhân dân Việt Nam', place: 'Cao Bằng – Lạng Sơn (Đông Khê)', significance: 'đánh dấu bước ngoặt quân ta giành quyền chủ động chiến lược trên chiến trường chính Bắc Bộ', period: 'Kháng chiến chống Pháp', wrongActors: ['Quân giải phóng miền Nam', 'Nghĩa quân Lam Sơn', 'Quân Tây Sơn'], wrongSig: ['phá tan kế hoạch Na-va', 'giải phóng hoàn toàn Sài Gòn', 'mở đầu ngày Nam Bộ kháng chiến'] },
    { year: 1954, event: 'Chiến thắng Điện Biên Phủ (7/5) và kí Hiệp định Giơ-ne-vơ (21/7)', actor: 'Đại tướng Võ Nguyên Giáp và toàn dân', place: 'Điện Biên Phủ – Giơ-ne-vơ', significance: 'đập tan kế hoạch Na-va, chấm dứt ách xâm lược của thực dân Pháp và giải phóng hoàn toàn miền Bắc', period: 'Kháng chiến chống Pháp', wrongActors: ['Nguyễn Hữu Cảnh', 'Lý Thường Kiệt', 'Trương Định'], wrongSig: ['buộc Mỹ rút quân về nước', 'thống nhất hoàn toàn hai miền Nam – Bắc', 'khởi xướng Đổi mới'] },
    { year: 1960, event: 'Phong trào Đồng khởi thắng lợi và thành lập Mặt trận Dân tộc giải phóng miền Nam VN (20/12)', actor: 'Nhân dân Bến Tre và toàn miền Nam', place: 'Mỏ Cày (Bến Tre) – Miền Nam', significance: 'đưa cách mạng miền Nam từ thế giữ gìn lực lượng chuyển hẳn sang thế tiến công chiến lược', period: 'Kháng chiến chống Mỹ', wrongActors: ['Nghĩa quân Yên Thế', 'Quân dân Điện Biên Phủ', 'Hải đội Hoàng Sa'], wrongSig: ['đánh bại Chiến tranh cục bộ', 'giải phóng hoàn toàn Sài Gòn', 'gia nhập Liên hợp quốc'] },
    { year: 1973, event: 'Kí Hiệp định Pa-ri (27/1) sau chiến thắng "Điện Biên Phủ trên không" tháng 12/1972', actor: 'Phái đoàn Việt Nam và Hoa Kỳ', place: 'Pa-ri (Pháp)', significance: 'buộc Mỹ rút hết quân viễn chinh về nước ("đánh cho Mỹ cút"), tạo thời cơ giải phóng miền Nam', period: 'Kháng chiến chống Mỹ', wrongActors: ['Triều đình Huế và Pháp', 'Liên Xô và Đức', 'ASEAN và EU'], wrongSig: ['chia cắt nước ta ở vĩ tuyến 17', 'mở đầu kháng chiến chống Pháp', 'thành lập Cộng đồng ASEAN'] },
    { year: 1975, event: 'Tổng tiến công Mùa Xuân với đỉnh cao Chiến dịch Hồ Chí Minh toàn thắng (30/4)', actor: 'Quân và dân cả nước', place: 'Tây Nguyên → Huế–Đà Nẵng → Sài Gòn', significance: 'giải phóng hoàn toàn miền Nam, kết thúc 21 năm chống Mỹ và thống nhất đất nước', period: 'Đại thắng Mùa Xuân 1975', wrongActors: ['Nghĩa quân Tây Sơn', 'Quân dân nhà Trần', 'Hội Việt Nam CM Thanh niên'], wrongSig: ['mở đầu Chiến tranh lạnh', 'chia cắt đất nước', 'phát động phong trào Đồng khởi'] },
    { year: 1986, event: 'Đại hội VI của Đảng khởi xướng công cuộc Đổi mới toàn diện đất nước (12/1986)', actor: 'Đảng Cộng sản Việt Nam', place: 'Hà Nội – Toàn quốc', significance: 'xóa bỏ cơ chế bao cấp, phát triển kinh tế thị trường định hướng XHCN và hội nhập sâu rộng quốc tế', period: 'Thời kì Đổi mới', wrongActors: ['Liên minh châu Âu', 'Triều đình nhà Nguyễn', 'Khối NATO'], wrongSig: ['bắt đầu Chiến tranh lạnh', 'kí Hiệp định Giơ-ne-vơ', 'giành chính quyền tháng 8'] },
  ],
  10: [
    { year: 1946, event: 'Ra đời máy tính điện tử đa năng ENIAC mở màn Cách mạng công nghiệp lần thứ 3', actor: 'Các nhà khoa học Hoa Kỳ', place: 'Hoa Kỳ', significance: 'mở đầu kỉ nguyên số hóa, tự động hóa sản xuất và công nghệ thông tin toàn cầu', period: 'CMCN 3.0', wrongActors: ['Giêm Oát', 'C. Cô-lôm-bô', 'N. Cô-péc-ních'], wrongSig: ['mở đầu cơ khí hóa bằng hơi nước', 'phát minh chữ cái La-tinh', 'lập nhà nước Văn Lang'] },
    { year: 1969, event: 'Mạng tiền thân ARPANET kết nối thành công và tàu Apollo 11 đưa người lên Mặt Trăng', actor: 'Các nhà khoa học thời CMCN 3.0', place: 'Hoa Kỳ – Vũ trụ', significance: 'đặt nền móng cho mạng Internet toàn cầu và kỉ nguyên chinh phục không gian', period: 'CMCN 3.0', wrongActors: ['Anh em nhà Rai', 'Khổng Tử', 'Ác-si-mét'], wrongSig: ['phát minh máy kéo sợi Gien-ni', 'lập nền văn minh Ai Cập', 'khởi phát phong trào Phục hưng'] },
    { year: 1903, event: 'Chế tạo và bay thử thành công chiếc máy bay đầu tiên có động cơ', actor: 'Anh em nhà Rai (Wright)', place: 'Hoa Kỳ', significance: 'mở ra ngành giao thông hàng không hiện đại trong Cách mạng công nghiệp lần thứ 2', period: 'CMCN 2.0', wrongActors: ['Giêm Oát', 'Ma-gien-lăng', 'Ga-li-lê'], wrongSig: ['tạo ra Trí tuệ nhân tạo AI', 'phát minh thuốc súng', 'xây dựng Đấu trường La Mã'] },
    { year: 1543, event: 'Công bố thuyết Nhật tâm chứng minh Trái Đất quay quanh Mặt Trời', actor: 'Ni-cô-lai Cô-péc-ních', place: 'Châu Âu thời Phục hưng', significance: 'đánh đổ quan niệm thần học sai lầm suốt Trung cổ, mở đường cho thiên văn học hiện đại', period: 'Văn minh Phục hưng', wrongActors: ['Hê-rô-đốt', 'Tô-mát Ê-đi-xơn', 'Khổng Tử'], wrongSig: ['sáng lập Nho giáo', 'phát minh máy hơi nước', 'xây dựng thánh địa Mỹ Sơn'] },
    { year: 1879, event: 'Phát minh bóng đèn sợi đốt thương mại mở kỉ nguyên chiếu sáng bằng điện', actor: 'Tô-mát Ê-đi-xơn', place: 'Hoa Kỳ', significance: 'đưa điện năng đi sâu vào đời sống và sản xuất của Cách mạng công nghiệp lần thứ 2', period: 'CMCN 2.0', wrongActors: ['Giêm Oát', 'Ơ-clít', 'Lê-ô-na đơ Vanh-xi'], wrongSig: ['phát minh in 3D và AI', 'sáng tạo chữ Nôm', 'lập nhà nước Phù Nam'] },
    { year: 2011, event: 'Thuật ngữ Công nghiệp 4.0 (Industry 4.0) lần đầu được công bố chính thức', actor: 'Các nhà khoa học và Chính phủ Đức', place: 'Hội chợ Hannover (Đức)', significance: 'định hình làn sóng kết hợp AI, IoT, dữ liệu lớn và sản xuất thông minh toàn cầu', period: 'CMCN 4.0', wrongActors: ['Giêm Oát', 'Vua Lê Thánh Tông', 'Hồ Quý Ly'], wrongSig: ['mở đầu cơ khí hóa ngành dệt', 'phát minh la bàn', 'chấm dứt thời nguyên thủy'] },
    { year: 1076, event: 'Xây dựng Quốc Tử Giám ngay cạnh Văn Miếu Thăng Long', actor: 'Triều đại nhà Lý', place: 'Kinh đô Thăng Long', significance: 'thành lập trường đại học đầu tiên trong lịch sử giáo dục Văn minh Đại Việt', period: 'Văn minh Đại Việt', wrongActors: ['Vương quốc Phù Nam', 'Vương quốc Chăm-pa', 'Nhà nước Âu Lạc'], wrongSig: ['lập ra chữ cái La-tinh', 'khởi phát CMCN lần 1', 'phát hiện ra châu Mỹ'] },
    { year: 1484, event: 'Dựng tấm bia Tiến sĩ đầu tiên khắc tên người đỗ đạt khoa thi đình', actor: 'Vua Lê Thánh Tông', place: 'Văn Miếu – Quốc Tử Giám', significance: 'tôn vinh truyền thống hiếu học và trọng dụng hiền tài ("Hiền tài là nguyên khí của quốc gia")', period: 'Văn minh Đại Việt', wrongActors: ['An Dương Vương', 'Vua Hùng', 'Ngô Quyền'], wrongSig: ['lập vương quốc Chăm-pa', 'tạo ra trống đồng Đông Sơn', 'sáng tạo chữ tượng hình'] },
    { year: 1999, event: 'Thánh địa Mỹ Sơn và Đô thị cổ Hội An được UNESCO công nhận Di sản văn hóa thế giới', actor: 'UNESCO và Việt Nam', place: 'Quảng Nam', significance: 'khẳng định giá trị toàn cầu của Văn minh Chăm-pa và giao thương Văn minh Đại Việt', period: 'Di sản Văn minh VN', wrongActors: ['Tổ chức WTO', 'Khối NATO', 'Ngân hàng Thế giới'], wrongSig: ['khởi phát Cách mạng công nghiệp 4.0', 'thành lập Liên hợp quốc', 'xây dựng thành Cổ Loa'] },
    { year: 2010, event: 'Khu trung tâm Hoàng thành Thăng Long được UNESCO ghi danh Di sản văn hóa thế giới', actor: 'UNESCO và Việt Nam', place: 'Thủ đô Hà Nội', significance: 'minh chứng sống động cho hơn 13 thế kỉ liên tục của Văn minh Đại Việt và Việt Nam', period: 'Di sản Văn minh VN', wrongActors: ['Đế quốc La Mã', 'Vương quốc Phù Nam', 'Triều Mô-gôn'], wrongSig: ['mở đầu văn minh Ai Cập', 'chấm dứt thời nguyên thủy', 'thành lập khối EU'] },
  ],
  11: [
    { year: 1917, event: 'Cách mạng tháng Mười Nga thắng lợi thiết lập chính quyền Xô viết', actor: 'V.I. Lê-nin và Đảng Bôn-sê-vích', place: 'Pê-tơ-rô-grát (Nga)', significance: 'đưa Chủ nghĩa xã hội từ học thuyết khoa học trở thành hiện thực đầu tiên trên thế giới', period: 'CNXH từ 1917', wrongActors: ['Mác-tin Lu-thơ', 'Rô-be-xpi-e', 'Tô-mát Giép-phéc-xơn'], wrongSig: ['xác lập CNTB độc quyền', 'thành lập Liên minh châu Âu', 'mở đầu Phát kiến địa lí'] },
    { year: 1922, event: 'Thành lập Liên bang Cộng hòa XHCN Xô viết (Liên Xô) ngày 30/12', actor: 'Đại hội Xô viết toàn Liên bang', place: 'Mát-xcơ-va (Liên Xô)', significance: 'tạo nên liên minh bình đẳng giữa các dân tộc Xô viết và sức mạnh bảo vệ thành quả CNXH', period: 'Sự ra đời Liên Xô', wrongActors: ['Hội nghị Ianta', 'Hiệp hội ASEAN', 'Tổ chức WTO'], wrongSig: ['chấm dứt Chiến tranh lạnh', 'mở đầu Cải cách Minh Mạng', 'thành lập Hợp chúng quốc Hoa Kỳ'] },
    { year: 1949, event: 'Thành lập nước Cộng hòa Nhân dân Trung Hoa ngày 1/10', actor: 'Chủ tịch Mao Trạch Đông và Đảng CS Trung Quốc', place: 'Bắc Kinh (Trung Quốc)', significance: 'nối liền hệ thống Chủ nghĩa xã hội từ châu Âu sang châu Á và cổ vũ phong trào giải phóng dân tộc', period: 'CNXH sau 1945', wrongActors: ['Đặng Tiểu Bình', 'V.I. Lê-nin', 'Phi-đen Ca-xtơ-rô'], wrongSig: ['mở đầu Cải cách – Mở cửa', 'chấm dứt trật tự Ianta', 'thành lập khối ASEAN'] },
    { year: 1959, event: 'Cách mạng Cu-ba thắng lợi ngày 1/1 lật đổ chế độ độc tài Ba-ti-xta', actor: 'Lãnh tụ Phi-đen Ca-xtơ-rô', place: 'La Ha-ba-na (Cu-ba)', significance: 'đưa lá cờ độc lập và Chủ nghĩa xã hội hiện diện ngay tại khu vực Mỹ La-tinh', period: 'CNXH mở rộng', wrongActors: ['Mao Trạch Đông', 'C. Cô-lôm-bô', 'Vua Ra-ma V'], wrongSig: ['giải phóng toàn bộ châu Phi', 'thành lập khối EU', 'kết thúc Chiến tranh thế giới II'] },
    { year: 1978, event: 'Trung Quốc khởi xướng đường lối Cải cách – Mở cửa tháng 12/1978', actor: 'Đặng Tiểu Bình và Trung ương ĐCS Trung Quốc', place: 'Trung Quốc', significance: 'lấy phát triển kinh tế làm trọng tâm, đưa Trung Quốc bứt phá thành nền kinh tế lớn thứ 2 thế giới', period: 'CNXH cải cách', wrongActors: ['Mao Trạch Đông', 'Vua Minh Mạng', 'Hồ Quý Ly'], wrongSig: ['thành lập Liên Xô', 'mở đầu Chiến tranh lạnh', 'thành lập Cộng đồng ASEAN'] },
    { year: 1831, event: 'Tiến hành cuộc cải cách hành chính quy mô lớn chia cả nước thành 30 tỉnh', actor: 'Vua Minh Mạng (triều Nguyễn)', place: 'Kinh đô Huế – Toàn quốc', significance: 'hoàn thiện bộ máy nhà nước thống nhất từ Trung ương đến địa phương, đặt nền móng đơn vị hành chính Tỉnh', period: 'Cải cách lịch sử VN', wrongActors: ['Vua Lê Thánh Tông', 'Hồ Quý Ly', 'Khúc Hạo'], wrongSig: ['phát hành tiền giấy Thông bảo hội sao', 'dời đô về Thăng Long', 'ban hành Luật Hồng Đức'] },
    { year: 1396, event: 'Phát hành đồng tiền giấy đầu tiên Thông bảo hội sao cùng chính sách hạn điền', actor: 'Hồ Quý Ly', place: 'Đại Việt – Tây Đô', significance: 'thực hiện cải cách táo bạo nhằm hạn chế thế lực quý tộc và tập trung nguồn lực cho nhà nước', period: 'Cải cách lịch sử VN', wrongActors: ['Vua Minh Mạng', 'Vua Gia Long', 'Lý Công Uẩn'], wrongSig: ['chia cả nước thành 30 tỉnh', 'xây dựng Quốc Tử Giám', 'đánh tan quân Thanh'] },
    { year: 1776, event: 'Hoàn thành tác phẩm Phủ biên tạp lục ghi chép chi tiết hoạt động Đội Hoàng Sa', actor: 'Nhà bác học Lê Quý Đôn', place: 'Thuận Hóa – Phú Xuân', significance: 'cung cấp tư liệu lịch sử xác thực chứng minh chúa Nguyễn thực thi chủ quyền liên tục tại Hoàng Sa – Trường Sa', period: 'Chủ quyền Biển Đông', wrongActors: ['Ngô Sĩ Liên', 'Nguyễn Trãi', 'Lê Văn Hưu'], wrongSig: ['tổng kết khởi nghĩa Lam Sơn', 'soạn thảo Hiến chương LHQ', 'lãnh đạo khởi nghĩa Yên Thế'] },
    { year: 1982, event: 'Thông qua Công ước Liên hợp quốc về Luật Biển (UNCLOS 1982)', actor: 'Liên hợp quốc và cộng đồng quốc tế', place: 'Môn-tê-gô Bây (Gia-mai-ca)', significance: 'thiết lập cơ sở pháp lí quốc tế quan trọng nhất để bảo vệ chủ quyền và quyền tài phán trên Biển Đông', period: 'Chủ quyền Biển Đông', wrongActors: ['Hội nghị Ianta', 'Khối SEATO', 'Hiệp ước Pa-tơ-nốt'], wrongSig: ['kết thúc Chiến tranh thế giới I', 'chia cắt bán đảo Triều Tiên', 'lập Liên bang Xô viết'] },
    { year: 1967, event: 'Thành lập Hiệp hội các quốc gia Đông Nam Á (ASEAN) ngày 8/8 với 5 nước sáng lập', actor: 'In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan', place: 'Băng Cốc (Thái Lan)', significance: 'tạo khuôn khổ hợp tác khu vực vì hòa bình, ổn định và phát triển kinh tế Đông Nam Á', period: 'Đông Nam Á hiện đại', wrongActors: ['Việt Nam, Lào, Cam-pu-chia', 'Mỹ, Anh, Pháp', 'Nga, Trung Quốc, Ấn Độ'], wrongSig: ['thành lập liên minh quân sự Đông Nam Á', 'ban hành đồng tiền chung Euro', 'chấm dứt Chiến tranh lạnh'] },
  ],
  12: [
    { year: 1945, event: 'Hội nghị Ianta (2/1945) và Hiến chương Liên hợp quốc có hiệu lực (24/10/1945)', actor: 'Liên Xô, Mỹ, Anh và 50 nước sáng lập LHQ', place: 'Ianta (Liên Xô) – Xan Phran-xi-xcô', significance: 'định hình Trật tự hai cực Ianta và thiết lập tổ chức duy trì hòa bình, an ninh toàn cầu', period: 'Trật tự Thế giới sau 1945', wrongActors: ['Tổ chức ASEAN', 'Liên minh châu Âu EU', 'Khối BRICS'], wrongSig: ['mở ra xu thế đa cực', 'thành lập Cộng đồng ASEAN', 'khởi xướng Đổi mới ở Việt Nam'] },
    { year: 1991, event: 'Liên Xô tan rã chấm dứt hoàn toàn Trật tự hai cực Ianta (12/1991)', actor: 'Liên bang Xô viết', place: 'Liên Xô – Toàn cầu', significance: 'kết thúc cục diện Chiến tranh lạnh, mở ra thời kì hình thành trật tự thế giới đa cực và phát triển kinh tế là trọng tâm', period: 'Thế giới sau Chiến tranh lạnh', wrongActors: ['Liên hợp quốc', 'Tổ chức WTO', 'Cộng đồng ASEAN'], wrongSig: ['xác lập trật tự đơn cực vĩnh viễn', 'bắt đầu Chiến tranh lạnh', 'mở đầu kháng chiến chống Mỹ'] },
    { year: 1976, event: 'Các nước ASEAN kí Hiệp ước Thân thiện và Hợp tác (Hiệp ước Ba-li)', actor: 'Các nhà lãnh đạo ASEAN', place: 'Đảo Ba-li (In-đô-nê-xi-a)', significance: 'tạo bước ngoặt xác lập các nguyên tắc cơ bản về tôn trọng chủ quyền, không can thiệp và giải quyết hòa bình', period: 'Hành trình ASEAN', wrongActors: ['Hội đồng Bảo an LHQ', 'Phái đoàn Hội nghị Pa-ri', 'Các nước châu Âu'], wrongSig: ['chính thức thành lập Cộng đồng ASEAN', 'kết nạp Việt Nam vào ASEAN', 'ban hành Hiến chương LHQ'] },
    { year: 1995, event: 'Việt Nam gia nhập ASEAN (28/7) và bình thường hóa quan hệ ngoại giao với Hoa Kỳ (11/7)', actor: 'Nhà nước CHXHCN Việt Nam', place: 'Bru-nây – Hà Nội – Oa-sinh-tơn', significance: 'phá vỡ hoàn toàn thế bị bao vây cấm vận, mở ra kỉ nguyên hội nhập khu vực và quốc tế mạnh mẽ', period: 'Đối ngoại Đổi mới', wrongActors: ['Chính quyền Sài Gòn cũ', 'Triều đình Huế', 'Khối NATO'], wrongSig: ['chính thức gia nhập WTO', 'tham gia Hội đồng Bảo an LHQ', 'kí Hiệp định Sơ bộ'] },
    { year: 2007, event: 'ASEAN kí Hiến chương ASEAN (11/2007) và Việt Nam chính thức gia nhập WTO (1/2007)', actor: 'ASEAN & Việt Nam', place: 'Xin-ga-po – Giơ-ne-vơ', significance: 'trao tư cách pháp nhân cho ASEAN đồng thời đưa Việt Nam hội nhập sâu vào chuỗi thương mại toàn cầu', period: 'Hội nhập sâu rộng', wrongActors: ['Liên Xô cũ', 'Hội nghị Ianta', 'Khối Vác-sa-va'], wrongSig: ['thành lập tổ chức ASEAN', 'khởi xướng công cuộc Đổi mới', 'kết thúc kháng chiến chống Pháp'] },
    { year: 2015, event: 'Chính thức thành lập Cộng đồng ASEAN (AC) ngày 31/12 với 3 trụ cột', actor: '10 quốc gia thành viên ASEAN', place: 'Kua-la Lăm-pơ (Ma-lai-xi-a)', significance: 'đưa liên kết Đông Nam Á lên tầm cao mới trên 3 trụ cột Chính trị–An ninh, Kinh tế và Văn hóa–Xã hội', period: 'Cộng đồng ASEAN', wrongActors: ['Liên minh châu Âu EU', 'Hội đồng Bảo an LHQ', 'Nhóm G7'], wrongSig: ['thành lập khối quân sự chung ASEAN', 'xóa bỏ chủ quyền từng nước', 'thay thế Liên hợp quốc'] },
    { year: 1946, event: 'Chủ tịch Hồ Chí Minh kí Hiệp định Sơ bộ (6/3) và Tạm ước (14/9) với Pháp', actor: 'Chủ tịch Hồ Chí Minh và Chính phủ VNDCCH', place: 'Hà Nội – Pa-ri', significance: 'vận dụng xuất sắc sách lược "hòa để tiến", đuổi 20 vạn quân Tưởng và tranh thủ thời gian chuẩn bị kháng chiến', period: 'Đối ngoại 1945–1946', wrongActors: ['Triều đình nhà Nguyễn', 'Đoàn đàm phán Pa-ri 1973', 'Tổ chức ASEAN'], wrongSig: ['buộc Mỹ rút quân về nước', 'giải phóng hoàn toàn miền Nam', 'kết thúc kháng chiến chống Pháp'] },
    { year: 1979, event: 'Chiến thắng bảo vệ biên giới Tây Nam (7/1) và cuộc chiến đấu bảo vệ biên giới phía Bắc (17/2)', actor: 'Quân đội và nhân dân Việt Nam', place: 'Biên giới Tây Nam & 6 tỉnh biên giới phía Bắc', significance: 'bảo vệ toàn vẹn độc lập chủ quyền lãnh thổ và làm tròn nghĩa vụ quốc tế cứu nhân dân Cam-pu-chia khỏi diệt chủng', period: 'Bảo vệ Tổ quốc sau 1975', wrongActors: ['Quân đội thực dân Pháp', 'Quân viễn chinh Mỹ', 'Nghĩa quân Cần vương'], wrongSig: ['mở đầu kháng chiến chống Pháp', 'khởi xướng công cuộc Đổi mới', 'thành lập Mặt trận Việt Minh'] },
    { year: 1987, event: 'Đại hội đồng UNESCO ra Nghị quyết 24C/18.65 vinh danh Chủ tịch Hồ Chí Minh', actor: 'Tổ chức Giáo dục, Khoa học và Văn hóa LHQ (UNESCO)', place: 'Pa-ri (Pháp)', significance: 'ghi nhận toàn cầu Chủ tịch Hồ Chí Minh là Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam', period: 'Hồ Chí Minh trong lịch sử', wrongActors: ['Tổ chức WTO', 'Khối quân sự NATO', 'Hiệp hội bóng đá FIFA'], wrongSig: ['kết nạp Việt Nam vào LHQ', 'thành lập Đảng Cộng sản Việt Nam', 'ban hành Hiến chương ASEAN'] },
    { year: 1988, event: 'Cuộc chiến đấu anh dũng bảo vệ chủ quyền tại đảo Gạc Ma (14/3)', actor: '64 chiến sĩ Hải quân nhân dân Việt Nam', place: 'Quần đảo Trường Sa (Khánh Hòa)', significance: 'khẳng định ý chí sắt đá sẵn sàng hi sinh để bảo vệ từng tấc đảo thiêng liêng của Tổ quốc trên Biển Đông', period: 'Bảo vệ chủ quyền Biển Đông', wrongActors: ['Hải đội Hoàng Sa thế kỉ XVII', 'Nghĩa quân Tây Sơn', 'Quân dân Điện Biên Phủ'], wrongSig: ['chấm dứt chiến tranh chống Mỹ', 'kí Hiệp ước Ba-li', 'gia nhập APEC'] },
  ],
}

function buildHistoryBank(grade: 6 | 7 | 8 | 9 | 10 | 11 | 12, count: number): MasterProblem[] {
  const facts = HIST_FACTS_BY_GRADE[grade]
  const out: MasterProblem[] = []
  const topicId = `hg-l${grade}-su`
  const topicTitle = `Lịch sử Lớp ${grade} · Trục Thời gian, Sự kiện & Tư liệu gốc`

  const qTemplates = [
    'Sự kiện lịch sử trọng đại nào diễn ra vào năm',
    'Chủ thể / nhân vật lãnh đạo trực tiếp sự kiện',
    'Ý nghĩa lịch sử cốt lõi nhất của sự kiện',
    'Địa danh / không gian gắn liền với sự kiện',
    'Soi tư liệu lịch sử: nhận định nào ĐÚNG về sự kiện',
    'Phân tích bối cảnh giai đoạn lịch sử của sự kiện',
    'Tác động trực tiếp đến tiến trình lịch sử của sự kiện',
    'Nhận diện sự kiện tương ứng với ý nghĩa lịch sử',
    'Kiểm tra mốc năm chính xác của sự kiện',
    'Đánh giá bài học lịch sử rút ra từ sự kiện',
  ]

  for (let i = 0; i < count; i++) {
    const f = facts[i % facts.length]
    const variant = Math.floor(i / facts.length) // 0..19 (or 0..34 for grade 12)
    const mode = variant % 5
    const round = Math.floor(variant / 5) + 1
    const yearLabel = f.isBce ? `năm ${f.year} TCN` : `năm ${f.year}`
    const id = `hg-g${grade}-su-${pad3(i + 1)}`
    const code = `SU${grade}-${pad3(i + 1)}`
    const difficulty = diffForIndex(i, count)
    const other1 = facts[(i + 1) % facts.length]
    const other2 = facts[(i + 3) % facts.length]
    const other3 = facts[(i + 5) % facts.length]
    const tagPrefix = `[Đợt ôn #${round} · ${f.period}]`

    if (mode === 0) {
      // Event -> Significance MCQ
      const { options, answer } = rotOptions(
        f.significance.charAt(0).toUpperCase() + f.significance.slice(1),
        [
          other1.significance.charAt(0).toUpperCase() + other1.significance.slice(1),
          f.wrongSig[0].charAt(0).toUpperCase() + f.wrongSig[0].slice(1),
          f.wrongSig[1].charAt(0).toUpperCase() + f.wrongSig[1].slice(1),
        ],
        i * 7 + round,
      )
      out.push({
        id, code, grade, subject: 'lich_su', topicId, topicTitle, difficulty,
        format: 'MCQ', isRealExam: i < 20,
        sourceTag: `Lịch sử ${grade} · ${f.period}`,
        title: `Ý nghĩa sự kiện ${yearLabel} (#${i + 1})`,
        prompt: `${tagPrefix} ${qTemplates[variant % qTemplates.length]} **${f.event}** (${yearLabel}) là gì?`,
        options, answer,
        hint: `Gắn sự kiện với chủ thể **${f.actor}** và giai đoạn **${f.period}**.`,
        solutionSteps: [
          `**Bước 1 (Định vị bối cảnh):** Sự kiện *${f.event}* diễn ra vào **${yearLabel}** tại **${f.place}** (giai đoạn ${f.period}).`,
          `**Bước 2 (Chốt ý nghĩa cốt lõi):** Sự kiện này đã **${f.significance}** → Chọn đáp án **${answer}**.`,
        ],
        quickTrick: `Luôn khoanh mốc **${yearLabel}** và địa danh **${f.place}** để loại ngay 3 phương án đánh tráo giai đoạn!`,
      })
    } else if (mode === 1) {
      // Event -> Actor MCQ
      const { options, answer } = rotOptions(f.actor, f.wrongActors, i * 11 + round)
      out.push({
        id, code, grade, subject: 'lich_su', topicId, topicTitle, difficulty,
        format: 'MCQ', isRealExam: i < 20,
        sourceTag: `Lịch sử ${grade} · Nhân vật & Chủ thể`,
        title: `Chủ thể lịch sử ${yearLabel} (#${i + 1})`,
        prompt: `${tagPrefix} Trong giai đoạn **${f.period}**, ai / lực lượng nào gắn liền trực tiếp với sự kiện **${f.event}** (${yearLabel}) tại ${f.place}?`,
        options, answer,
        hint: `Nhớ cặp khóa không tách rời: **${yearLabel} ↔ ${f.place}**.`,
        solutionSteps: [
          `**Bước 1 (Nhận diện sự kiện):** ${f.event} (${yearLabel}, ${f.place}).`,
          `**Bước 2 (Chốt chủ thể):** Gắn trực tiếp với **${f.actor}** → Đáp án **${answer}**.`,
        ],
        quickTrick: `Đừng nhầm lẫn nhân vật cùng thời kì — ghép ngay **${f.actor}** với **${f.place} (${yearLabel})**!`,
      })
    } else if (mode === 2) {
      // Year / Timeline SHORT_ANSWER or MCQ with unique reference year math!
      const refYear = 2020 + round * 2 // 2022, 2024, 2026, 2028...
      const delta = f.isBce ? f.year + refYear : refYear - f.year
      if (delta > 0 && !f.isBce && round === 1) {
        out.push({
          id, code, grade, subject: 'lich_su', topicId, topicTitle, difficulty,
          format: 'SHORT_ANSWER', isRealExam: i < 25,
          sourceTag: `Lịch sử ${grade} · Mốc năm cốt lõi`,
          title: `Xác định năm diễn ra sự kiện (${f.place})`,
          prompt: `Điền **năm** (4 chữ số hoặc số tự nhiên) diễn ra sự kiện lịch sử tiêu biểu giai đoạn *${f.period}*: **${f.event}** (gắn với ${f.actor} tại ${f.place}).`,
          answer: String(f.year),
          hint: `Sự kiện thuộc giai đoạn **${f.period}** (gần mốc thế kỉ ${Math.floor((f.year - 1) / 100) + 1}).`,
          solutionSteps: [
            `**Bước 1 (Xác định giai đoạn):** ${f.period} gắn với ${f.actor}.`,
            `**Bước 2 (Chốt mốc năm):** Sự kiện diễn ra chính xác vào năm **${f.year}**.`,
          ],
          quickTrick: `Ghi nhớ theo cặp móc nối: **${f.year} = ${f.actor} · ${f.place}**!`,
        })
      } else {
        out.push({
          id, code, grade, subject: 'lich_su', topicId, topicTitle, difficulty,
          format: 'SHORT_ANSWER',
          sourceTag: `Lịch sử ${grade} · Trục thời gian lịch sử`,
          title: `Tính khoảng cách thời gian tới năm ${refYear} (#${i + 1})`,
          prompt: `Tính đến năm **${refYear}**, sự kiện **${f.event}** (${yearLabel}, gắn với ${f.actor}) đã diễn ra cách đó bao nhiêu **năm** (tính theo công thức phổ thông)?`,
          answer: String(delta), unit: 'năm',
          hint: f.isBce ? `Khác phía Công nguyên → cộng ${f.year} + ${refYear}.` : `Cùng Công nguyên → trừ ${refYear} - ${f.year}.`,
          solutionSteps: [
            `**Bước 1 (Xác định mốc năm sự kiện):** Sự kiện diễn ra vào **${yearLabel}**.`,
            `**Bước 2 (Tính khoảng cách đến ${refYear}):** ${f.isBce ? `${f.year} + ${refYear}` : `${refYear} - ${f.year}`} = **${delta} năm**.`,
          ],
          quickTrick: 'Cùng phía Công nguyên (CN–CN) lấy năm lớn trừ năm nhỏ; khác phía (TCN–CN) thì cộng hai số lại!',
        })
      }
    } else if (mode === 3) {
      // Significance -> Event MCQ
      const { options, answer } = rotOptions(
        `${f.event} (${yearLabel})`,
        [
          `${other1.event} (${other1.isBce ? `${other1.year} TCN` : other1.year})`,
          `${other2.event} (${other2.isBce ? `${other2.year} TCN` : other2.year})`,
          `${other3.event} (${other3.isBce ? `${other3.year} TCN` : other3.year})`,
        ],
        i * 13 + round,
      )
      out.push({
        id, code, grade, subject: 'lich_su', topicId, topicTitle, difficulty,
        format: 'MCQ', isRealExam: i < 20,
        sourceTag: `Lịch sử ${grade} · Đọc hiểu Tư liệu (QĐ 764)`,
        title: `Truy ngược Sự kiện từ Tư liệu #${round}.${(i % facts.length) + 1}`,
        prompt: `${tagPrefix} Đoạn tư liệu tổng kết: *"Thắng lợi/chuyển biến này đã **${f.significance}**"*. Nhận định trên đang trực tiếp nói về sự kiện lịch sử nào?`,
        options, answer,
        hint: `Soi cụm từ khóa ý nghĩa và đối chiếu với giai đoạn **${f.period}**.`,
        solutionSteps: [
          `**Bước 1 (Gạch chân từ khóa tư liệu):** "${f.significance}".`,
          `**Bước 2 (Khớp sự kiện gốc):** Chính là sự kiện **${f.event}** (${yearLabel}) → Chọn **${answer}**.`,
        ],
        quickTrick: 'Khi làm câu hỏi tư liệu gốc chuẩn QĐ 764, luôn gạch chân đúng 1 cụm động từ trọng tâm trong ngoặc kép!',
      })
    } else {
      // Place / Context verification MCQ
      const { options, answer } = rotOptions(
        `${f.place} · Giai đoạn ${f.period}`,
        [
          `${other1.place} · Giai đoạn ${other2.period}`,
          `${other2.place} · Giai đoạn ${other3.period}`,
          `${other3.place} · Giai đoạn ${other1.period}`,
        ],
        i * 5 + round * 3,
      )
      out.push({
        id, code, grade, subject: 'lich_su', topicId, topicTitle, difficulty,
        format: 'MCQ',
        sourceTag: `Lịch sử ${grade} · Không gian & Bối cảnh`,
        title: `Không gian – Bối cảnh sự kiện ${yearLabel} (#${i + 1})`,
        prompt: `${tagPrefix} Sự kiện **${f.event}** (${yearLabel}) do ${f.actor} gắn liền với địa danh và giai đoạn lịch sử nào sau đây?`,
        options, answer,
        hint: `Loại trừ các phương án ghép lệch địa danh với giai đoạn.`,
        solutionSteps: [
          `**Bước 1 (Định vị không gian):** Diễn ra tại **${f.place}**.`,
          `**Bước 2 (Định vị thời kì):** Thuộc giai đoạn **${f.period}** → Chọn **${answer}**.`,
        ],
        quickTrick: 'Kiểm tra đồng thời cả 2 vế (Địa danh + Giai đoạn) để không sập bẫy "đúng vế đầu, sai vế sau"!',
      })
    }
  }
  return out
}

function buildGeographyBank(grade: 6 | 7 | 8 | 9 | 10 | 11 | 12, count: number): MasterProblem[] {
  const out: MasterProblem[] = []
  const topicId = `hg-l${grade}-dia`
  const topicTitle = `Địa lí Lớp ${grade} · Số liệu, Công thức & Phân hóa Không gian`

  const regionsVN = [
    'Đông Nam Bộ mở rộng (TP.HCM – Bình Dương – BR-VT)',
    'Đồng bằng sông Cửu Long',
    'Đồng bằng sông Hồng',
    'Duyên hải Nam Trung Bộ',
    'Tây Nguyên',
    'Bắc Trung Bộ',
    'Trung du và miền núi Bắc Bộ',
  ]
  const stations = [
    { name: 'TP.HCM', tMaxBase: 29.0, tMinBase: 25.4 },
    { name: 'Hà Nội', tMaxBase: 29.2, tMinBase: 16.2 },
    { name: 'Đà Nẵng', tMaxBase: 29.4, tMinBase: 21.1 },
    { name: 'Cần Thơ', tMaxBase: 28.8, tMinBase: 25.0 },
    { name: 'Đà Lạt', tMaxBase: 20.2, tMinBase: 15.6 },
    { name: 'Vũng Tàu', tMaxBase: 29.1, tMinBase: 25.3 },
    { name: 'Thủ Dầu Một (Bình Dương)', tMaxBase: 29.3, tMinBase: 25.2 },
  ]

  for (let i = 0; i < count; i++) {
    const id = `hg-g${grade}-dia-${pad3(i + 1)}`
    const code = `DL${grade}-${pad3(i + 1)}`
    const difficulty = diffForIndex(i, count)
    const mode = i % 7
    const k = Math.floor(i / 7) // 0..28 (or 0..49 for grade 12) — guarantees 100% unique numbers!
    const reg = regionsVN[i % regionsVN.length]

    if (mode === 0) {
      // Mật độ dân số D = P / S (Grade 6-12)
      const areaKm2 = 1800 + k * 240 + grade * 50
      const targetD = 180 + (k % 15) * 65 + grade * 12
      const pop = areaKm2 * targetD
      const popMil = Number((pop / 1_000_000).toFixed(4))
      const exactD = Math.round((popMil * 1_000_000) / areaKm2)
      out.push({
        id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
        format: 'SHORT_ANSWER', isRealExam: i < 25,
        sourceTag: `Địa lí ${grade} · Phần III Tính mật độ dân số`,
        title: `Mật độ dân số khu vực ${reg} (S = ${areaKm2} km²)`,
        prompt: `Một khu vực thuộc **${reg}** có diện tích tự nhiên là $${areaKm2}\\text{ km}^2$ và dân số đạt $${popMil}$ triệu người. Tính **mật độ dân số** trung bình (đơn vị: **người/$\\text{km}^2$**, làm tròn đến hàng đơn vị).`,
        answer: String(exactD), unit: 'người/km²',
        hint: 'Đổi triệu người ra người ($\\times 1\\,000\\,000$) rồi chia cho diện tích ($\\text{km}^2$).',
        solutionSteps: [
          `**Bước 1 (Công thức mật độ dân số):** $D = \\dfrac{\\text{Dân số (người)}}{\\text{Diện tích (km}^2\\text{)}}$.`,
          `**Bước 2 (Thay số & làm tròn):** $D = \\dfrac{${popMil}\\times 10^6}{${areaKm2}} \\approx \\mathbf{${exactD}}$ người/$\\text{km}^2$.`,
        ],
        quickTrick: 'Luôn kiểm tra đơn vị: triệu người chia $\\text{km}^2$ phải nhân $1\\,000\\,000$ (hoặc nghìn người chia nghìn $\\text{km}^2$ chia thẳng)!',
      })
    } else if (mode === 1) {
      // Nhiệt độ theo độ cao (0.6°C/100m) hoặc Hiệu ứng Phơn (Grade 10+)
      if (grade >= 10) {
        const tBase = 22 + (k % 9) + (grade - 10) * 0.5
        const hM = 800 + Math.floor(k / 3) * 100 + (k % 3) * 50
        const tLee = Number((tBase + (hM / 100) * 0.4).toFixed(1))
        const tPeak = Number((tBase - (hM / 100) * 0.6).toFixed(1))
        const ansStr = fmt(tLee, 1)
        out.push({
          id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
          format: 'SHORT_ANSWER', isRealExam: i < 25,
          sourceTag: `Địa lí ${grade} · Hiệu ứng Phơn 2 sườn núi`,
          title: `Tính nhiệt độ chân sườn khuất gió (đỉnh ${hM} m, t₀ = ${tBase}°C)`,
          prompt: `Một khối khí ẩm bắt đầu leo lên sườn đón gió từ chân núi (độ cao $0\\text{ m}$) có nhiệt độ $${tBase}^\\circ\\text{C}$, vượt qua đỉnh núi cao $${hM}\\text{ m}$ rồi giáng xuống chân núi sườn khuất gió (độ cao $0\\text{ m}$). Biết lên cao sườn đón gió giảm $0{,}6^\\circ\\text{C}/100\\text{ m}$, xuống sườn khuất gió tăng $1{,}0^\\circ\\text{C}/100\\text{ m}$. Tính nhiệt độ tại chân núi sườn khuất gió (đơn vị: **°C**, làm tròn 1 chữ số thập phân).`,
          answer: ansStr, acceptedAnswers: acc(ansStr), unit: '°C',
          hint: `Tính nhiệt độ đỉnh núi ($${tBase} - ${hM}/100\\times 0{,}6$) rồi cộng $${hM}/100\\times 1{,}0$ (hoặc mẹo cộng thẳng $0{,}4^\\circ\\text{C}/100\\text{ m}$)!`,
          solutionSteps: [
            `**Bước 1 (Nhiệt độ tại đỉnh ${hM} m):** $t_{\\text{đỉnh}} = ${tBase} - \\dfrac{${hM}}{100}\\cdot 0{,}6 = ${tPeak}^\\circ\\text{C}$.`,
            `**Bước 2 (Nhiệt độ chân sườn khuất gió):** $t_{\\text{khuất}} = ${tPeak} + \\dfrac{${hM}}{100}\\cdot 1{,}0 = \\mathbf{${ansStr}^\\circ\\text{C}}$.`,
          ],
          quickTrick: 'Cùng chân núi $0\\text{ m}$: chân sườn khuất gió luôn nóng hơn chân sườn đón gió đúng $\\dfrac{h}{100}\\times 0{,}4^\\circ\\text{C}$!',
        })
      } else {
        const tBase = 26 + (k % 8) + grade * 0.2
        const hM = 500 + k * 100
        const tPeak = Number((tBase - (hM / 100) * 0.6).toFixed(1))
        const ansStr = fmt(tPeak, 1)
        out.push({
          id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
          format: 'SHORT_ANSWER', isRealExam: i < 25,
          sourceTag: `Địa lí ${grade} · Nhiệt độ theo độ cao`,
          title: `Tính nhiệt độ ở độ cao ${hM} m (chân núi ${fmt(tBase, 1)}°C)`,
          prompt: `Tại chân một ngọn núi ở độ cao $0\\text{ m}$, nhiệt độ không khí đo được là $${fmt(tBase, 1)}^\\circ\\text{C}$. Biết càng lên cao $100\\text{ m}$ nhiệt độ giảm $0{,}6^\\circ\\text{C}$, tính nhiệt độ không khí ở độ cao $${hM}\\text{ m}$ (đơn vị: **°C**, làm tròn 1 chữ số thập phân).`,
          answer: ansStr, acceptedAnswers: acc(ansStr), unit: '°C',
          hint: `Áp dụng $t = t_0 - \\dfrac{h}{100}\\times 0{,}6$.`,
          solutionSteps: [
            `**Bước 1 (Công thức biến thiên nhiệt theo độ cao):** $t = t_{\\text{chân}} - \\dfrac{h}{100}\\cdot 0{,}6^\\circ\\text{C}$.`,
            `**Bước 2 (Thay số):** $t = ${fmt(tBase, 1)} - \\dfrac{${hM}}{100}\\cdot 0{,}6 = \\mathbf{${ansStr}^\\circ\\text{C}}$.`,
          ],
          quickTrick: 'Cứ lên cao $1000\\text{ m}$ nhiệt độ giảm đúng $6^\\circ\\text{C}$!',
        })
      }
    } else if (mode === 2) {
      // Cán cân Xuất – Nhập khẩu & Tỉ trọng xuất khẩu
      const xk = 120 + k * 9 + grade * 7
      const nk = 102 + k * 8 + grade * 5
      const bal = xk - nk
      out.push({
        id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
        format: 'SHORT_ANSWER', isRealExam: i < 25,
        sourceTag: `Địa lí ${grade} · Cán cân Xuất – Nhập khẩu`,
        title: `Tính cán cân XNK (XK ${xk} tỉ USD · NK ${nk} tỉ USD)`,
        prompt: `Trong một năm báo cáo thương mại gắn với **${reg}**, kim ngạch xuất khẩu đạt $${xk}$ tỉ USD và kim ngạch nhập khẩu đạt $${nk}$ tỉ USD. Tính **cán cân xuất nhập khẩu** (đơn vị: **tỉ USD**).`,
        answer: String(bal), unit: 'tỉ USD',
        hint: 'Cán cân XNK = Giá trị Xuất khẩu − Giá trị Nhập khẩu.',
        solutionSteps: [
          '**Bước 1 (Công thức):** $\\text{Cán cân XNK} = \\text{Xuất khẩu} - \\text{Nhập khẩu}$.',
          `**Bước 2 (Thay số):** $${xk} - ${nk} = \\mathbf{${bal}}$ tỉ USD (${bal >= 0 ? 'xuất siêu' : 'nhập siêu'}).`,
        ],
        quickTrick: 'Phân biệt rõ: **Tổng XNK** thì CỘNG ($\\text{XK} + \\text{NK}$), còn **Cán cân XNK** thì TRỪ ($\\text{XK} - \\text{NK}$)!',
      })
    } else if (mode === 3) {
      // Năng suất lúa (tạ/ha) = Sản lượng (triệu tấn) * 10 / Diện tích (triệu ha)
      const areaHa = Number((1.5 + (k % 12) * 0.25 + grade * 0.1).toFixed(2))
      const yieldTa = 52 + (k % 16) + Math.floor(k / 16) * 2
      const prodTon = Number(((areaHa * yieldTa) / 10).toFixed(3))
      const exactYield = Number(((prodTon * 10) / areaHa).toFixed(1))
      const ansStr = fmt(exactYield, 1)
      out.push({
        id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
        format: 'SHORT_ANSWER', isRealExam: i < 25,
        sourceTag: `Địa lí ${grade} · Năng suất cây trồng (Không Atlat)`,
        title: `Năng suất lúa vùng ${reg} (${prodTon} triệu tấn / ${areaHa} triệu ha)`,
        prompt: `Số liệu nông nghiệp năm báo cáo tại **${reg}** ghi nhận diện tích gieo trồng lúa là $${areaHa}$ triệu ha và sản lượng lúa thu hoạch đạt $${prodTon}$ triệu tấn. Tính **năng suất lúa** (đơn vị: **tạ/ha**, làm tròn 1 chữ số thập phân).`,
        answer: ansStr, acceptedAnswers: acc(ansStr), unit: 'tạ/ha',
        hint: 'Đổi tấn ra tạ bằng cách nhân $10$: $\\text{Năng suất} = \\dfrac{\\text{Sản lượng} \\times 10}{\\text{Diện tích}}$.',
        solutionSteps: [
          '**Bước 1 (Công thức đổi tấn → tạ):** $\\text{Năng suất (tạ/ha)} = \\dfrac{\\text{Sản lượng (triệu tấn)}\\times 10}{\\text{Diện tích (triệu ha)}}$.',
          `**Bước 2 (Thay số):** $\\dfrac{${prodTon}\\times 10}{${areaHa}} = \\mathbf{${ansStr}}$ tạ/ha.`,
        ],
        quickTrick: 'Luôn nhớ $1\\text{ tấn} = 10\\text{ tạ}$ — quên nhân $10$ là mất điểm câu Trả lời ngắn Địa lí ngay!',
      })
    } else if (mode === 4) {
      // Tỉ suất gia tăng dân số tự nhiên (%) = (S - T) / 10
      const birth = Number((14.2 + (k % 14) * 0.6 + (grade % 4) * 0.3).toFixed(1))
      const death = Number((5.2 + (k % 7) * 0.4 + Math.floor(k / 14) * 0.3).toFixed(1))
      const tg = Number(((birth - death) / 10).toFixed(2))
      const ansStr = fmt(tg, 2)
      out.push({
        id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
        format: 'SHORT_ANSWER', isRealExam: i < 20,
        sourceTag: `Địa lí ${grade} · Gia tăng dân số tự nhiên`,
        title: `Tính tỉ suất gia tăng tự nhiên (S = ${birth}‰, T = ${death}‰)`,
        prompt: `Một địa phương (mẫu số liệu #${k + 1}, lớp ${grade}) có tỉ suất sinh thô $S = ${birth}\\text{‰}$ và tỉ suất tử thô $T = ${death}\\text{‰}$. Tính **tỉ suất gia tăng dân số tự nhiên** (đơn vị: **%**, làm tròn 2 chữ số thập phân).`,
        answer: ansStr, acceptedAnswers: acc(ansStr), unit: '%',
        hint: 'Đề cho phần nghìn ($\\text{‰}$) hỏi phần trăm ($\\%$) $\\to$ lấy $(S - T) : 10$.',
        solutionSteps: [
          '**Bước 1 (Công thức):** $T_g(\\%) = \\dfrac{S(\\text{‰}) - T(\\text{‰})}{10}$.',
          `**Bước 2 (Thay số):** $T_g = \\dfrac{${birth} - ${death}}{10} = \\mathbf{${ansStr}\\%}$.`,
        ],
        quickTrick: 'Trừ xong BẮT BUỘC chia $10$ để đổi từ $\\text{‰}$ sang $\\%$!',
      })
    } else if (mode === 5) {
      // Biên độ nhiệt năm hoặc Cự li vận chuyển trung bình
      if (grade >= 11) {
        const vol = 12 + k * 3 + grade
        const dist = 180 + (k % 15) * 45 + grade * 10
        const turnBil = Number(((vol * dist) / 1000).toFixed(3))
        const exactDist = Math.round((turnBil * 1000) / vol)
        out.push({
          id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
          format: 'SHORT_ANSWER', isRealExam: i < 25,
          sourceTag: `Địa lí ${grade} · Phần III Cự li vận chuyển TB`,
          title: `Cự li vận chuyển trung bình (${vol} triệu tấn · ${turnBil} tỉ tấn.km)`,
          prompt: `Ngành giao thông vận tải hàng hóa tại **${reg}** (mẫu #${k + 1}) có khối lượng vận chuyển đạt $${vol}$ triệu tấn và khối lượng luân chuyển đạt $${turnBil}$ tỉ tấn.km. Tính **cự li vận chuyển trung bình** (đơn vị: **km**, làm tròn hàng đơn vị).`,
          answer: String(exactDist), unit: 'km',
          hint: 'Đổi tỉ tấn.km ra triệu tấn.km ($\\times 1000$) rồi chia cho khối lượng vận chuyển (triệu tấn).',
          solutionSteps: [
            '**Bước 1 (Công thức):** $\\bar{l} = \\dfrac{\\text{Khối lượng luân chuyển (triệu tấn.km)}}{\\text{Khối lượng vận chuyển (triệu tấn)}}$.',
            `**Bước 2 (Thay số):** $\\bar{l} = \\dfrac{${turnBil}\\times 1000}{${vol}} = \\mathbf{${exactDist}\\text{ km}}$.`,
          ],
          quickTrick: 'Gặp **tỉ tấn.km** chia **triệu tấn** $\\to$ luôn nhân $1000$ trên tử số!',
        })
      } else {
        const st = stations[k % stations.length]
        const tMax = Number((st.tMaxBase + (Math.floor(k / 7) * 0.3)).toFixed(1))
        const tMin = Number((st.tMinBase - (Math.floor(k / 7) * 0.2)).toFixed(1))
        const amp = Number((tMax - tMin).toFixed(1))
        const ansStr = fmt(amp, 1)
        out.push({
          id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
          format: 'SHORT_ANSWER',
          sourceTag: `Địa lí ${grade} · Biên độ nhiệt khí hậu`,
          title: `Biên độ nhiệt năm trạm ${st.name} (mẫu #${k + 1})`,
          prompt: `Số liệu khí tượng năm đo #${k + 1} tại trạm **${st.name}** ghi nhận nhiệt độ trung bình tháng cao nhất là $${tMax}^\\circ\\text{C}$ và tháng thấp nhất là $${tMin}^\\circ\\text{C}$. Tính **biên độ nhiệt năm** (đơn vị: **°C**).`,
          answer: ansStr, acceptedAnswers: acc(ansStr), unit: '°C',
          hint: 'Biên độ nhiệt = Nhiệt độ cao nhất − Nhiệt độ thấp nhất.',
          solutionSteps: [
            '**Bước 1 (Công thức):** $A = t_{\\max} - t_{\\min}$.',
            `**Bước 2 (Thay số):** $A = ${tMax} - ${tMin} = \\mathbf{${ansStr}^\\circ\\text{C}}$.`,
          ],
          quickTrick: 'Biên độ nhiệt miền Bắc lớn ($> 11^\\circ\\text{C}$) do mùa đông lạnh; miền Nam nhỏ ($3$–$4^\\circ\\text{C}$) do nóng quanh năm!',
        })
      }
    } else {
      // Tốc độ tăng trưởng (%) & Chọn Biểu đồ chuẩn TN THPT
      const v0 = 40 + k * 4 + grade * 3
      const pctTarget = 112 + (k % 18) * 3
      const v1 = Number(((v0 * pctTarget) / 100).toFixed(2))
      const exactPct = Number(((v1 / v0) * 100).toFixed(1))
      const ansStr = fmt(exactPct, 1)
      out.push({
        id, code, grade, subject: 'dia_li', topicId, topicTitle, difficulty,
        format: 'SHORT_ANSWER', isRealExam: i < 20,
        sourceTag: `Địa lí ${grade} · Tốc độ tăng trưởng (%)`,
        title: `Tốc độ tăng trưởng GRDP / Sản lượng (${v0} → ${v1})`,
        prompt: `Giá trị sản xuất công nghiệp – dịch vụ tại **${reg}** tăng từ $${v0}$ nghìn tỉ đồng (năm gốc) lên $${v1}$ nghìn tỉ đồng (năm báo cáo). Tính **tốc độ tăng trưởng** năm báo cáo so với năm gốc ($= 100\\%$) (đơn vị: **%**, làm tròn 1 chữ số thập phân).`,
        answer: ansStr, acceptedAnswers: acc(ansStr), unit: '%',
        hint: 'Tốc độ tăng trưởng = (Năm sau / Năm gốc) × 100%.',
        solutionSteps: [
          '**Bước 1 (Công thức):** $T(\\%) = \\dfrac{\\text{Giá trị năm sau}}{\\text{Giá trị năm gốc}}\\times 100\\%$.',
          `**Bước 2 (Thay số):** $T = \\dfrac{${v1}}{${v0}}\\times 100\\% = \\mathbf{${ansStr}\\%}$.`,
        ],
        quickTrick: 'Khi vẽ biểu đồ thể hiện **tốc độ tăng trưởng** qua nhiều năm, luôn chọn **Biểu đồ Đường**!',
      })
    }
  }
  return out
}

const HG_CACHE: Partial<Record<MasterGrade, MasterProblem[]>> = {}

export function getHistoryGeographyBank(grade: MasterGrade): MasterProblem[] {
  if (grade < 6) return []
  if (HG_CACHE[grade]) return HG_CACHE[grade]!
  const g = grade as 6 | 7 | 8 | 9 | 10 | 11 | 12
  const c = HIST_GEO_COUNTS[g]!
  const res = [
    ...buildHistoryBank(g, c.lich_su),
    ...buildGeographyBank(g, c.dia_li),
  ]
  HG_CACHE[grade] = res
  return res
}
