export type VactDomainId =
  | 'tieng_viet'
  | 'tieng_anh'
  | 'toan_thpt'
  | 'logic_solieu'
  | 'vat_li'
  | 'hoa_hoc'
  | 'sinh_hoc'
  | 'su_dia_ktpl'

export interface VactDomainMeta {
  id: VactDomainId
  label: string
  shortLabel: string
  examShare: string
  colorClass: string
  overview: string
}

export interface VactEncyclopediaModule {
  id: string
  domain: VactDomainId
  code: string
  title: string
  frequency: string
  coreTheoryMd: string
  formulas: Array<{ label: string; latex: string; note: string }>
  proTips: string[]
  commonTraps: string[]
  workedExample: {
    promptMd: string
    solutionMd: string
  }
}

export interface VactDomainDrillQuestion {
  id: string
  domain: VactDomainId
  moduleTitle: string
  difficulty: 'THONG_HIEU' | 'VAN_DUNG' | 'VAN_DUNG_CAO'
  promptMd: string
  options: Array<{ key: 'A' | 'B' | 'C' | 'D'; text: string }>
  answer: 'A' | 'B' | 'C' | 'D'
  hintMd: string
  solutionMd: string
}

export const VACT_DOMAIN_LIST: VactDomainMeta[] = [
  {
    id: 'tieng_viet',
    label: '1. Tiếng Việt & Văn học',
    shortLabel: 'Tiếng Việt',
    examShare: '30 câu · 25% đề',
    colorClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900',
    overview: 'Yếu tố Hán Việt, Thành ngữ bẫy, 6 loại lỗi câu, Liên kết văn bản, Biện pháp tu từ & Văn học Việt Nam – Thế giới.',
  },
  {
    id: 'tieng_anh',
    label: '2. Tiếng Anh Học thuật',
    shortLabel: 'Tiếng Anh',
    examShare: '30 câu · 25% đề',
    colorClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-900',
    overview: 'Ngữ pháp nâng cao (Đảo ngữ, Giả định, Phân từ), Error Identification, Sentence Transformation & Academic Reading.',
  },
  {
    id: 'toan_thpt',
    label: '3. Toán THPT ĐGNL',
    shortLabel: 'Toán THPT',
    examShare: '30 câu · 25% đề',
    colorClass: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-900',
    overview: 'Hàm số – Tiệm cận xiên – Tối ưu, Mũ–Logarit–Lãi kép, Tích phân, Oxyz 3D, Tổ hợp–Bayes & Thống kê ghép nhóm.',
  },
  {
    id: 'logic_solieu',
    label: '4. Logic & Phân tích Số liệu',
    shortLabel: 'Logic & Số liệu',
    examShare: '12 câu · 10% đề',
    colorClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-900',
    overview: 'Suy luận mệnh đề, Phản đảo – De Morgan, Sắp xếp bàn tròn/lịch, Nguyên lí Dirichlet & 4 bẫy Đọc bảng/biểu đồ số liệu.',
  },
  {
    id: 'vat_li',
    label: '5. Suy luận Vật lí',
    shortLabel: 'Vật lí',
    examShare: 'Cụm KH · 3–6 câu',
    colorClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
    overview: 'Cơ–Sóng–Giao thoa, Vật lí Nhiệt & Khí lí tưởng, Điện từ Faraday–Mạch điện, Hạt nhân phóng xạ & Sai số thực nghiệm.',
  },
  {
    id: 'hoa_hoc',
    label: '6. Suy luận Hóa học',
    shortLabel: 'Hóa học',
    examShare: 'Cụm KH · 3–6 câu',
    colorClass: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-900',
    overview: 'Động học – Cân bằng Kc, Chuẩn độ pH – Pin Galvani – Điện phân, Phổ IR/MS & Hữu cơ trọng tâm, Hóa môi trường.',
  },
  {
    id: 'sinh_hoc',
    label: '7. Suy luận Sinh học',
    shortLabel: 'Sinh học',
    examShare: 'Cụm KH · 3–6 câu',
    colorClass: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/60 dark:text-pink-300 dark:border-pink-900',
    overview: 'DNA–Operon Lac, Quang hợp C3/C4/CAM & Sinh lí, Phả hệ – Hardy-Weinberg & Sinh thái – Khuếch đại sinh học.',
  },
  {
    id: 'su_dia_ktpl',
    label: '8. Sử · Địa · Kinh tế & Pháp luật',
    shortLabel: 'Sử·Địa·KTPL',
    examShare: 'Cụm KH · 6–9 câu',
    colorClass: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-900',
    overview: 'Giải mã Tư liệu Sử, Công thức Địa lí không Atlat, Kinh tế Cung–Cầu/Lạm phát/Tín chỉ Carbon & Pháp luật Dân sự–Thuế.',
  },
]

export const VACT_ENCYCLOPEDIA_MODULES: VactEncyclopediaModule[] = [
  // ======================== 1. TIẾNG VIỆT & VĂN HỌC (4 MODULES) ========================
  {
    id: 've-tv-1', domain: 'tieng_viet', code: 'TV-01',
    title: 'Giải mã Yếu tố Hán Việt, Chính tả vàng & 30 Thành ngữ hay bẫy',
    frequency: 'Xuất hiện 6–8 câu/đề',
    coreTheoryMd: 'Đề V-ACT Phần 1 kiểm tra cực sâu lỗi **dùng sai nghĩa từ Hán Việt** (như *yếu điểm* = điểm quan trọng ≠ *điểm yếu*; *cứu cánh* = mục đích cuối cùng ≠ cứu giúp; *khả dĩ* = có thể được) và **lỗi chính tả phụ âm/dấu thanh** (`s/x`, `ch/tr`, `d/gi/r`, `n/l`, hỏi/ngã).',
    formulas: [
      { label: 'Bẫy từ Hán Việt kinh điển', latex: '\\text{Yếu điểm} = \\text{Điểm trọng yếu} \\; ; \\; \\text{Cứu cánh} = \\text{Mục đích cuối} \\; ; \\; \\text{Tối hậu} = \\text{Cuối cùng}', note: 'Đừng bao giờ dịch máy móc "yếu điểm" thành "nhược điểm"!' },
      { label: 'Quy tắc Láy âm Hỏi / Ngã (Mẹ Ngã – Em Ngã)', latex: '\\text{M, N, Nh, Ng, L, V, D} \\to \\text{Dấu Ngã (~)} \\quad ; \\quad \\text{Âm còn lại} \\to \\text{Dấu Hỏi (?)}', note: 'Ví dụ: *mãn nhãn, lững lờ, vẫy vùng, dễ dãi* (ngã) vs *hỏi han, sạch sẽ, rảnh rỗi*.' },
    ],
    proTips: [
      'Gặp câu hỏi chọn từ viết ĐÚNG chính tả: kiểm tra từng cặp `chẩn đoán` (không phải chuẩn đoán), `xán lạn` (không phải sáng lạng), `tham quan` (không phải thăm quan), `bàng quan` (đứng ngoài thờ ơ) vs `bàng quang` (cơ quan bài tiết)!',
      'Khi gặp từ Hán Việt lạ, tách từng tiếng ra ghép với từ quen (VD: `bất khả kháng` → `khả` = có thể, `kháng` = chống lại).',
    ],
    commonTraps: [
      'Nhầm `sáp nhập` (đúng) thành `xác nhập` (sai) — từ khóa siêu hot thời sự 2025–2027!',
      'Nhầm `chín chắn` / `chín muồi` (đúng) với `chính chắn` (sai).',
    ],
    workedExample: {
      promptMd: 'Chọn câu sử dụng từ Hán Việt **CHÍNH XÁC** nhất: A. Đây là yếu điểm lớn nhất khiến đội bóng thất bại. B. Sự kiện này là cứu cánh cuối cùng của dự án. C. Mục đích cứu cánh của giáo dục là phát triển con người. D. Bạn ấy có nhiều nhược điểm cần khắc phục nhưng yếu điểm quan trọng nhất của bài luận này lại nằm ở mở bài.',
      solutionMd: 'Chọn **D** (hoặc hiểu rõ: `yếu điểm` = điểm quan trọng; câu A dùng sai nghĩa thành điểm yếu; câu C thừa chữ vì "cứu cánh" đã mang nghĩa mục đích cuối cùng!).',
    },
  },
  {
    id: 've-tv-2', domain: 'tieng_viet', code: 'TV-02',
    title: 'Giải phẫu 6 Lỗi Sai Câu Kinh Điển (Thiếu CN–VN · Sai Logic · Tương hợp)',
    frequency: 'Xuất hiện 5–7 câu/đề',
    coreTheoryMd: 'Dạng tìm câu **mắc lỗi ngữ pháp / logic** chiếm tỉ trọng lớn trong Phần 1 Tiếng Việt V-ACT. Gồm 6 nhóm lỗi: (1) **Thiếu Chủ ngữ** (lạm dụng *Qua..., Với..., Bằng...* biến CN thành trạng ngữ), (2) **Thiếu Vị ngữ**, (3) **Thiếu cả CN–VN**, (4) **Sai logic / Quy chiếu** (chủ ngữ hai vế không khớp), (5) **Mơ hồ cấu trúc**, (6) **Dùng sai quan hệ từ**.',
    formulas: [
      { label: 'Bẫy Thiếu Chủ Ngữ kinh điển số 1', latex: '\\text{"Qua/Với/Bằng + Cụm N"} + \\text{", đã/đang + Động từ..."} \\implies \\textbf{THIẾU CHỦ NGỮ!}', note: 'Muốn đúng phải bỏ từ "Qua/Với" HOẶC thêm chủ ngữ ngay sau dấu phẩy!' },
      { label: 'Bẫy Sai Quy chiếu chủ thể', latex: '\\text{"Vừa bước vào nhà, chú chó đã chạy ra sủa."} \\implies \\text{Ai vừa bước vào? (Lệch chủ ngữ!)}', note: 'Chủ ngữ ngầm của vế đầu (tôi) khác chủ ngữ vế sau (chú chó)!' },
    ],
    proTips: [
      'Gặp câu mở đầu bằng **"Qua...", "Với...", "Trong...", "Nhờ..."**: lập tức chạy mắt ngay tới sau dấu phẩy xem có **Chủ ngữ thực** hay nhảy thẳng vào động từ (`đã giúp, đã cho thấy`)!',
      'Kiểm tra cặp quan hệ từ logic: `Tuy... nhưng...` (tương phản), `Vì... nên...` (nhân quả), `Không những... mà còn...` (tăng tiến) — cấm viết `Tuy... nhưng vẫn chưa hề không...`!',
    ],
    commonTraps: [
      'Thấy câu dài có nhiều mệnh đề phụ tưởng đã đủ CN–VN, nhưng thực chất đó chỉ là **cụm danh từ mở rộng** (VD: *"Hình ảnh người chiến sĩ đã chiến đấu anh dũng bảo vệ biên cương."* → thiếu hẳn Vị ngữ!).',
    ],
    workedExample: {
      promptMd: 'Câu: *"Qua tác phẩm Truyện Kiều của Nguyễn Du đã phản ánh sâu sắc nỗi đau của người phụ nữ phong kiến."* mắc lỗi gì?',
      solutionMd: 'Mắc lỗi **Thiếu Chủ ngữ** vì từ *"Qua"* biến *"tác phẩm Truyện Kiều của Nguyễn Du"* thành Trạng ngữ, phía sau nhảy thẳng vào Vị ngữ *"đã phản ánh..."*!',
    },
  },
  {
    id: 've-tv-3', domain: 'tieng_viet', code: 'TV-03',
    title: 'Hệ thống Văn học Việt Nam (Dân gian → Trung đại → Hiện đại) & Biện pháp Tu từ',
    frequency: 'Xuất hiện 5–7 câu/đề',
    coreTheoryMd: 'Nắm trọn dòng chảy Văn học Việt Nam: **Dân gian** (Thần thoại, Sử thi Đăm Săn, Truyền thuyết, Cổ tích, Ca dao), **Trung đại** (Chữ Hán – Chữ Nôm, thơ Đường luật thất ngôn bát cú/tứ tuyệt, truyện thơ Nôm *Truyện Kiều*, văn chính luận *Bình Ngô đại cáo*), **Hiện đại** (Thơ Mới 1932–1945, Tự lực văn đoàn, Hiện thực phê phán Ngô Tất Tố – Nam Cao – Vũ Trọng Phụng, Văn học kháng chiến 1945–1975 & Đổi mới sau 1986).',
    formulas: [
      { label: 'Phân biệt nhanh Ẩn dụ vs Hoán dụ', latex: '\\text{Ẩn dụ: Liên tưởng TƯƠNG ĐỒNG (giống nhau)} \\;\\neq\\; \\text{Hoán dụ: Liên tưởng TƯƠNG CẬN (gần gũi/bộ phận–toàn thể)}', note: 'VD: "Thuyền về có nhớ bến" = Ẩn dụ · "Áo nâu liền với áo xanh" = Hoán dụ (trang phục chỉ người)!' },
      { label: '4 Bút pháp & Thể loại chủ lực', latex: '\\text{Thất ngôn bát cú (8×7)} \\cdot \\text{Lục bát (6–8)} \\cdot \\text{Song thất lục bát (7–7–6–8)} \\cdot \\text{Thơ tự do}', note: 'Kiểm tra vần lưng chữ thứ 6 trong câu lục bát để chốt thể thơ trong 2 giây!' },
    ],
    proTips: [
      'Nhớ nhanh 3 bộ đôi trào lưu 1930–1945: **Lãng mạn** (Thơ Mới: Xuân Diệu, Huy Cận, Hàn Mặc Tử) · **Hiện thực phê phán** (Nam Cao *Chí Phèo*, Ngô Tất Tố *Tắt đèn*, Vũ Trọng Phụng *Số đỏ*) · **Cách mạng** (Hồ Chí Minh, Tố Hữu).',
    ],
    commonTraps: [
      'Nhầm *Chinh phụ ngâm* và *Cung oán ngâm khúc* viết bằng lục bát (cả hai đều là thể **song thất lục bát**!).',
    ],
    workedExample: {
      promptMd: 'Hai câu *"Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm"* sử dụng hai biện pháp tu từ nào?',
      solutionMd: '**Hoán dụ** ("Bàn tay" – bộ phận chỉ con người lao động) và **Nói quá / Ẩn dụ** ("sỏi đá cũng thành cơm" – khẳng định sức lao động phi thường).',
    },
  },
  {
    id: 've-tv-4', domain: 'tieng_viet', code: 'TV-04',
    title: 'Kỹ thuật Đọc hiểu nhanh Văn bản Thông tin – Văn học (Quét Từ khóa 90 giây)',
    frequency: 'Xuất hiện 10–12 câu/đề (2 bài đọc)',
    coreTheoryMd: 'Đề V-ACT Phần 1 có 2 ngữ liệu đọc hiểu dài ($300$–$500$ chữ/bài), mỗi bài $5$ câu hỏi xoay quanh: **Phong cách ngôn ngữ**, **Phương thức biểu đạt chính**, **Ý chính / Nhan đề**, **Suy luận thông tin chi tiết** và **Thao tác lập luận**.',
    formulas: [
      { label: '5 Bước Skimming–Scanning bài đọc 5 câu', latex: '\\text{B1: Đọc câu hỏi trước} \\to \\text{B2: Gạch từ khóa} \\to \\text{B3: Định vị đoạn} \\to \\text{B4: Soi từ cực đoan} \\to \\text{B5: Chốt ý chính (Đầu/Cuối đoạn)}', note: 'Tiết kiệm tới 40% thời gian đọc so với đọc hết bài từ đầu đến cuối!' },
    ],
    proTips: [
      'Với câu hỏi **Ý chính / Nhan đề**: luôn đọc kỹ **câu mở đầu đoạn 1** và **câu kết luận đoạn cuối**, loại các đáp án quá hẹp (chỉ nói 1 chi tiết) hoặc quá rộng (suy diễn ngoài văn bản).',
      'Với câu **Thao tác lập luận**: giải thích (làm rõ khái niệm "là gì"), chứng minh (dẫn số liệu/ví dụ thật), bình luận (đánh giá đúng/sai, hay/dở), bác bỏ (phản bác ý kiến sai).',
    ],
    commonTraps: [
      'Tự suy diễn bằng kiến thức bên ngoài thay vì bám sát 100% thông tin tác giả viết trong ngữ liệu!',
    ],
    workedExample: {
      promptMd: 'Một văn bản báo chí đưa số liệu tăng trưởng khách Metro số 1 TP.HCM và trích phỏng vấn hành khách thuộc **Phương thức biểu đạt chính** nào?',
      solutionMd: '**Thuyết minh** (cung cấp thông tin khách quan, chính xác) và **Phong cách ngôn ngữ Báo chí**.',
    },
  },

  // ======================== 2. TIẾNG ANH HỌC THUẬT (4 MODULES) ========================
  {
    id: 've-en-1', domain: 'tieng_anh', code: 'EN-01',
    title: 'Đảo ngữ · Câu Giả định · Rút gọn Mệnh đề Phân từ & Hòa hợp Chủ – Vị',
    frequency: 'Xuất hiện 6–8 câu/đề',
    coreTheoryMd: 'Ngữ pháp V-ACT Tiếng Anh tập trung mạnh vào các cấu trúc học thuật B2–C1: **Đảo ngữ** (`Not only / Seldom / Little / Only after / Had + S + V3 / Were + S + to V`), **Subjunctive** (`suggest/insist/vital that + S + V₀`), **Rút gọn phân từ** (`V-ing` chủ động / `V3-ed` bị động / `Having + V3` xảy ra trước) và **Subject–Verb Agreement**.',
    formulas: [
      { label: '4 Công thức Đảo ngữ hay ra nhất V-ACT', latex: '\\text{Not only / Rarely / No sooner} + \\text{Aux} + S + V \\quad ; \\quad \\text{No sooner ... than} \\; ; \\; \\text{Hardly ... when}', note: 'Kiểm tra cặp nối: `No sooner` đi với `than`, `Hardly/Scarcely` đi với `when`!' },
      { label: 'Hòa hợp Chủ – Vị hay bẫy nhất', latex: '\\text{The number of + N(s)} \\to V_{\\text{số ít}} \\quad ; \\quad \\text{A number of + N(s)} \\to V_{\\text{số nhiều}}', note: '`Neither A nor B / Either A or B / Not only A but also B` luôn chia theo **B** (gần V nhất)!' },
    ],
    proTips: [
      'Gặp `As well as / Along with / Together with` nối $S_1$ và $S_2$: chia động từ theo **$S_1$ (chủ ngữ đầu)**!',
      'Gặp `It is essential / imperative / recommended that + S + ___`: chọn ngay **động từ nguyên mẫu không `to` (hoặc `be + V3`)** bất kể chủ ngữ số ít hay thì quá khứ!',
    ],
    commonTraps: [
      'Dangling Participle (Phân từ treo): `"Walking down the street, the trees looked green"` → SAI vì cây không biết đi! Chủ ngữ ngay sau dấu phẩy phải là người thực hiện hành động `Walking`!',
    ],
    workedExample: {
      promptMd: 'Chọn đáp án đúng: `Only after the bridge opened ___ noticeably.` (A. did traffic improve B. traffic improved C. improved traffic D. has traffic improve)',
      solutionMd: 'Chọn **A** (`did traffic improve`): `Only after + mệnh đề` đứng đầu câu → đảo ngữ ở **mệnh đề chính phía sau**!',
    },
  },
  {
    id: 've-en-2', domain: 'tieng_anh', code: 'EN-02',
    title: 'Chiến thuật Săn lỗi sai (Error Identification) & 30 Cặp Từ dễ nhầm C1',
    frequency: 'Xuất hiện 5 câu/đề',
    coreTheoryMd: 'Phần **Tìm lỗi sai** V-ACT kiểm tra 5 bẫy chính: (1) **Hòa hợp Chủ–Vị**, (2) **Cấu trúc song song (`Parallelism`)**, (3) **So sánh khập khiễng thiếu `that of / those of`**, (4) **Đại từ quy chiếu sai số ít/nhiều (`it/its` vs `they/their`)**, và (5) **Từ dễ nhầm (Confusable Words)**.',
    formulas: [
      { label: 'Bẫy So sánh khập khiễng (Parallel Comparison)', latex: '\\text{The climate of Da Lat is cooler than } \\mathbf{\\text{that of}} \\text{ Ho Chi Minh City.}', note: 'Nếu bỏ `that of` là so sánh khí hậu Đà Lạt với... bản thân TP.HCM → SAI ngữ pháp học thuật!' },
      { label: 'Top cặp từ dễ nhầm V-ACT', latex: '\\text{economic (kinh tế)} \\neq \\text{economical (tiết kiệm)} \\; ; \\; \\text{considerate (chu đáo)} \\neq \\text{considerable (đáng kể)}', note: 'Nhớ thêm: `historic` (lịch sử nổi tiếng) ≠ `historical` (thuộc sử học); `compliment` (khen) ≠ `complement` (bổ sung)!' },
    ],
    proTips: [
      'Gặp liệt kê có `and / or / both...and / not only...but also`: soi ngay dạng từ hai bên xem đã đồng dạng (`N – N`, `V-ing – V-ing`, `Adj – Adj`) chưa!',
      'Soi kỹ đại từ `it/its/they/their/which`: kiểm tra danh từ nó thay thế ở phía trước là số ít hay số nhiều!',
    ],
    commonTraps: [
      'Nhầm `affect` (động từ: tác động) với `effect` (danh từ: hiệu quả/tác động) và `rise` (nội động từ, không tân ngữ) với `raise` (ngoại động từ, cần tân ngữ)!',
    ],
    workedExample: {
      promptMd: 'Tìm lỗi sai: `The (A) number of electric buses (B) operating in the city (C) have doubled (D) since 2024.`',
      solutionMd: 'Sai ở **(C) `have`** → sửa thành **`has`** vì chủ ngữ là `The number of + N(s)` luôn chia động từ **số ít**!',
    },
  },
  {
    id: 've-en-3', domain: 'tieng_anh', code: 'EN-03',
    title: 'Viết lại câu & Ghép câu (Sentence Transformation & Combination)',
    frequency: 'Xuất hiện 5 câu/đề',
    coreTheoryMd: 'Đề cho 1 câu gốc (hoặc 2 câu đơn) yêu cầu chọn câu **đồng nghĩa nhất** hoặc **ghép câu đúng nhất**, thường rơi vào: Câu điều kiện (loại 2, 3, hỗn hợp, `But for / Without`), So sánh bằng ↔ hơn ↔ nhất, Câu bị động đặc biệt (`It is reported that...`), Modal Verbs quá khứ (`must have V3 / should have V3 / can’t have V3`).',
    formulas: [
      { label: 'Modal Verbs Quá khứ (Chắc chắn ra V-ACT)', latex: '\\text{must have V3 (chắc hẳn đã)} \\cdot \\text{can\'t have V3 (chắc chắn không)} \\cdot \\text{should have V3 (lẽ ra nên làm nhưng không làm)}', note: '`needn’t have V3` = lẽ ra không cần làm (nhưng đã lỡ làm)!' },
      { label: 'Bẫy Điều kiện Hỗn hợp (Mixed Conditional)', latex: '\\text{If + S + had V3 (quá khứ), S + would V0 + now (hiện tại)}', note: 'Thấy dấu hiệu `now / today` ở vế kết quả trong khi nguyên nhân đã xảy ra trong quá khứ!' },
    ],
    proTips: [
      'Gặp câu gốc có `"It was wrong of you to..."` / `"regret"` → tìm ngay **`should have V3`** / **`shouldn’t have V3`**!',
      'Gặp 2 câu có quan hệ nhượng bộ + đảo ngữ → kiểm tra `Adj/Adv + as/though + S + V` (VD: `Hard as he tried, ...`).',
    ],
    commonTraps: [
      'Đọc lướt câu đồng nghĩa có đảo ngược chủ ngữ – tân ngữ hoặc phủ định kép khiến nghĩa bị lật ngược 180°!',
    ],
    workedExample: {
      promptMd: 'Chọn câu gần nghĩa nhất với: `"Perhaps Nam left his calculator at school."`',
      solutionMd: '`Nam may / might have left his calculator at school.` (Phỏng đoán không chắc chắn trong quá khứ dùng `may/might have V3`!).',
    },
  },
  {
    id: 've-en-4', domain: 'tieng_anh', code: 'EN-04',
    title: 'Đọc hiểu Học thuật (Academic Reading · Inference · Main Idea · Reference)',
    frequency: 'Xuất hiện 10 câu/đề (2 bài đọc)',
    coreTheoryMd: 'Hai bài đọc học thuật V-ACT dài $350$–$450$ từ (chủ đề Khoa học môi trường, Kinh tế số, Tâm lí học, Đô thị thông minh) hỏi đủ 6 dạng: **Main Idea**, **Detail / NOT mentioned**, **Vocabulary in Context**, **Pronoun Reference**, **Inference (Suy luận)** và **Author’s Tone**.',
    formulas: [
      { label: 'Công thức Paraphrase V-ACT Reading', latex: '\\text{Đáp án ĐÚNG} = \\text{Paraphrase (đồng nghĩa khác từ)} \\quad ; \\quad \\text{Bẫy SAI} = \\text{Chép nguyên từ gốc nhưng đổi quan hệ / thêm từ cực đoan}', note: 'Cẩn thận các từ cực đoan: `only, always, never, all, completely`!' },
    ],
    proTips: [
      'Câu **Vocabulary in Context**: thay ngược 4 đáp án vào câu gốc trong bài đọc để chọn nghĩa hợp ngữ cảnh nhất (đừng chỉ chọn nghĩa quen thuộc nhất ngoài đời!).',
      'Câu **Pronoun Reference** (`it/they/this/those`): luôn đọc câu ĐỨNG NGAY TRƯỚC nó và kiểm tra khớp số ít/số nhiều.',
    ],
    commonTraps: [
      'Câu `Which of the following is NOT true?`: nhớ gạch chữ **NOT** thật đậm để không chọn nhầm câu ĐÚNG đầu tiên!',
    ],
    workedExample: {
      promptMd: 'Trong câu *"While solar panels require significant upfront capital, their long-term operational costs are negligible"*, từ `negligible` gần nghĩa nhất với từ nào?',
      solutionMd: 'Mệnh đề nhượng bộ `While` đối lập `significant` (lớn, đáng kể) với `negligible` → chọn **`insignificant / minimal / tiny`** (không đáng kể)!',
    },
  },

  // ======================== 3. TOÁN THPT ĐGNL (6 MODULES) ========================
  {
    id: 've-toan-1', domain: 'toan_thpt', code: 'TO-01',
    title: 'Hàm số · Cực trị Hàm hợp (Ghép trục) · Tiệm cận xiên & Bài toán Tối ưu Thực tế',
    frequency: 'Xuất hiện 6–7 câu/đề',
    coreTheoryMd: 'Trọng tâm số 1 của 30 câu Toán V-ACT: xét đơn điệu/cực trị hàm bậc 3, hàm phân thức bậc 2/bậc 1 (tiệm cận xiên $y = ax + b$), **kỹ thuật Ghép trục** giải cực trị $f(u(x))$ trong 45 giây và lập hàm tối ưu diện tích/chi phí/lợi nhuận.',
    formulas: [
      { label: 'Tiệm cận xiên & Công thức cực trị hàm bậc 3', latex: 'y = ax + b + \\dfrac{r}{x - x_0} \\implies \\text{TCX: } y = ax + b \\quad ; \\quad \\text{Hàm bậc 3 có 2 cực trị} \\iff b^2 - 3ac > 0', note: 'Chia nhanh đa thức bằng lược đồ Horner ra ngay TCX trong 5 giây!' },
      { label: 'Quy tắc 3 bước Ghép trục hàm hợp f(u(x))', latex: '\\text{Dòng 1: } x \\to \\text{Dòng 2: Chiều biến thiên } u(x) \\to \\text{Dòng 3: Chèn cực trị của } f(t) \\text{ vào từng khoảng } u', note: 'Đếm số điểm đổi chiều ở Dòng 3 là ra ngay số cực trị hoặc số nghiệm $f(u(x)) = m$!' },
    ],
    proTips: [
      'Bài tối ưu hình chữ nhật/hộp/máng nước trong V-ACT: luôn biểu diễn hàm mục tiêu theo 1 ẩn $x$, kẹp chặt miền xác định $x \\in (a; b)$ rồi bấm Casio Table kiểm chứng lại nghiệm đạo hàm!',
    ],
    commonTraps: [
      'Quên cộng thêm số điểm cực trị của hàm lõi $u(x)$ khi đếm cực trị $g(x) = f(u(x))$!',
    ],
    workedExample: {
      promptMd: 'Hàm số $y = \\dfrac{2x^2 + x + 3}{x - 1}$ có đường tiệm cận xiên đi qua điểm nào: $(0; 3)$ hay $(0; 1)$?',
      solutionMd: 'Chia tử cho mẫu: $2x^2 + x + 3 = (2x + 3)(x - 1) + 6 \\implies$ TCX $y = 2x + 3$, đi qua **$(0; 3)$**.',
    },
  },
  {
    id: 've-toan-2', domain: 'toan_thpt', code: 'TO-02',
    title: 'Mũ – Logarit · Bài toán Lãi kép – Trả góp – Tăng trưởng Dân số & Cấp số',
    frequency: 'Xuất hiện 5–6 câu/đề',
    coreTheoryMd: 'ĐGNL ĐHQG-HCM cực chuộng bài toán thực tế áp dụng Mũ – Logarit (lãi suất ngân hàng, gửi góp hàng tháng, tăng trưởng vi khuẩn/dân số, độ pH, cường độ âm Decibel, thang Richter) kết hợp Cấp số cộng – Cấp số nhân.',
    formulas: [
      { label: 'Lãi kép & Gửi góp đều đặn đầu kì', latex: 'T_n = A(1 + r)^n \\quad ; \\quad T_{\\text{góp}} = \\dfrac{A(1+r)}{r}\\left[(1+r)^n - 1\\right]', note: 'Với bài toán hỏi thời gian $n$ để đạt số tiền $T$: dùng logarit $n = \\log_{1+r}(T/A)$!' },
      { label: 'Độ pH & Thang Richter – Decibel', latex: '\\text{pH} = -\\log[\\text{H}^+] \\quad ; \\quad L(\\text{dB}) = 10\\log\\dfrac{I}{I_0} \\quad ; \\quad M = \\log\\dfrac{A}{A_0}', note: 'Động đất mạnh hơn $1$ độ Richter thì biên độ sóng địa chấn lớn gấp **$10$ lần**!' },
    ],
    proTips: [
      'Gặp bài toán trả góp mua nhà/xe $A$ triệu đồng, lãi $r$/tháng, trả đều $m$ triệu cuối mỗi tháng trong $n$ tháng: $m = \\dfrac{A\\cdot r(1+r)^n}{(1+r)^n - 1}$!',
    ],
    commonTraps: [
      'Nhầm lãi suất **năm** với lãi suất **tháng/quý** (nhớ chia $12$ nếu ghép lãi theo tháng, chia $4$ nếu ghép lãi theo quý)!',
    ],
    workedExample: {
      promptMd: 'Gửi tiết kiệm $100$ triệu đồng lãi kép $6\\%$/năm. Sau ít nhất bao nhiêu năm số tiền vượt quá $200$ triệu đồng?',
      solutionMd: '$100(1{,}06)^n > 200 \\Leftrightarrow n > \\log_{1{,}06} 2 \\approx 11{,}89 \\implies$ ít nhất **$12$ năm** (Mẹo quy tắc 72: $72 / 6 = 12$ năm!).',
    },
  },
  {
    id: 've-toan-3', domain: 'toan_thpt', code: 'TO-03',
    title: 'Nguyên hàm – Tích phân · Diện tích Hình phẳng – Thể tích Tròn xoay & Chuyển động',
    frequency: 'Xuất hiện 4–5 câu/đề',
    coreTheoryMd: 'Ứng dụng Tích phân giải quyết 3 lớp bài toán V-ACT: (1) Quãng đường vật chuyển động biến đổi $S = \\int_{t_1}^{t_2} v(t)\\,dt$, (2) Diện tích cổng Parabol / cánh hoa / logo $S = \\int_a^b |f(x)-g(x)|\\,dx$, (3) Thể tích bồn chứa / trống đồng / vật thể cắt lát $V = \\int_a^b S(x)\\,dx$.',
    formulas: [
      { label: 'Diện tích cung Parabol & Thể tích tròn xoay', latex: 'S_{\\text{Parabol}} = \\dfrac{2}{3}bh \\quad ; \\quad V_{Ox} = \\pi\\int_a^b [f(x)]^2\\,dx \\quad ; \\quad V_{\\text{cắt lát}} = \\int_a^b S(x)\\,dx', note: 'Thể tích cắt lát tổng quát $V = \\int_a^b S(x)\\,dx$ KHÔNG nhân thêm $\\pi$ (trừ khi $S(x)$ tự chứa $\\pi$ hình tròn)!' },
    ],
    proTips: [
      'Gặp đồ thị $v(t)$ là các đoạn thẳng (hình thang, tam giác): tính thẳng **diện tích hình học** trên đồ thị nhanh gấp 5 lần lập hàm tích phân!',
    ],
    commonTraps: [
      'Quên dấu $\\pi$ trong thể tích tròn xoay quanh $Ox$, hoặc quên lấy trị tuyệt đối khi hai đồ thị cắt nhau ở giữa đoạn $[a; b]$!',
    ],
    workedExample: {
      promptMd: 'Một vật có đồ thị vận tốc $v(t) = 3t^2 + 2\\text{ (m/s)}$. Quãng đường vật đi trong giây thứ $3$ (từ $t = 2$ đến $t = 3$) bằng bao nhiêu mét?',
      solutionMd: '$S = \\int_2^3 (3t^2 + 2)\\,dt = (t^3 + 2t)\\big|_2^3 = 33 - 12 = \\mathbf{21\\text{ m}}$.',
    },
  },
  {
    id: 've-toan-4', domain: 'toan_thpt', code: 'TO-04',
    title: 'Hình học Không gian Cổ điển & Tọa độ Oxyz 3D (Góc · Khoảng cách · Radar – Drone)',
    frequency: 'Xuất hiện 5–6 câu/đề',
    coreTheoryMd: 'Kết hợp Hình không gian 11 (Thể tích chóp $V = \\frac{1}{3}Bh$, lăng trụ $V = Bh$, góc & khoảng cách chéo nhau) với **tọa độ hóa Oxyz** để xử lí siêu tốc bài toán thực tế 3D (trạm thu phát 5G, radar hàng không, đường bay drone, góc mái nhà).',
    formulas: [
      { label: 'Khoảng cách & Góc Oxyz chuẩn', latex: 'd(M,(P)) = \\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}} \\quad ; \\quad \\sin(d,(P)) = \\dfrac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}', note: 'Chú ý: Góc giữa **Đường thẳng và Mặt phẳng** dùng **$\\sin$**, còn 2 đường hoặc 2 mặt dùng **$\\cos$**!' },
      { label: 'Tỉ số thể tích Simson (Chóp tam giác)', latex: '\\dfrac{V_{S.A\'B\'C\'}}{V_{S.ABC}} = \\dfrac{SA\'}{SA}\\cdot\\dfrac{SB\'}{SB}\\cdot\\dfrac{SC\'}{SC}', note: 'Chỉ dùng cho chóp đáy **TAM GIÁC** (đáy tứ giác phải cắt làm 2 tam giác trước)!' },
    ],
    proTips: [
      'Gặp hình chóp/lăng trụ có cạnh vuông góc đáy ở đề V-ACT: đặt ngay gốc $O$ tại chân đường cao và tọa độ hóa $Oxyz$ giúp giải cả góc lẫn khoảng cách 2 đường chéo nhau trong 40 giây!',
    ],
    commonTraps: [
      'Nhầm $\\cos$ thành $\\sin$ khi tính góc giữa đường thẳng và mặt phẳng!',
    ],
    workedExample: {
      promptMd: 'Tính khoảng cách giữa hai mặt phẳng song song $(P): 2x - y + 2z - 3 = 0$ và $(Q): 2x - y + 2z + 9 = 0$.',
      solutionMd: '$d((P),(Q)) = \\dfrac{|D_1 - D_2|}{\\sqrt{2^2+(-1)^2+2^2}} = \\dfrac{|-3 - 9|}{3} = \\mathbf{4}$.',
    },
  },
  {
    id: 've-toan-5', domain: 'toan_thpt', code: 'TO-05',
    title: 'Tổ hợp – Nhị thức Newton – Xác suất Cổ điển & Công thức Bayes (Sơ đồ cây)',
    frequency: 'Xuất hiện 4–5 câu/đề',
    coreTheoryMd: 'Mảng phân hóa mạnh trong 30 câu Toán V-ACT: quy tắc cộng/nhân, chỉnh hợp $A_n^k$, tổ hợp $C_n^k$, bài toán xếp người (cạnh nhau / xen kẽ / bàn tròn $(n-1)!$), xác suất có điều kiện và **công thức Bayes**.',
    formulas: [
      { label: 'Xác suất toàn phần & Công thức Bayes', latex: 'P(B) = P(A)P(B|A) + P(\\overline{A})P(B|\\overline{A}) \\quad ; \\quad P(A|B) = \\dfrac{P(A)P(B|A)}{P(B)}', note: 'Vẽ sơ đồ cây 2 tầng: Tầng 1 là Nguyên nhân ($A, \\overline{A}$), Tầng 2 là Kết quả ($B, \\overline{B}$)!' },
      { label: 'Hoán vị vòng tròn & Xếp kề nhau', latex: '\\text{Bàn tròn } n \\text{ người: } (n - 1)! \\quad ; \\quad \\text{2 người kề nhau: Gộp thành 1 khối } \\times 2!', note: 'Bài toán "không kề nhau": xếp nhóm kia trước rồi nhét vào các khe trống!' },
    ],
    proTips: [
      'Gặp bài xác suất có từ **"ít nhất 1..."**: LUÔN tính bằng **biến cố đối** $1 - P(\\text{không có cái nào})$!',
    ],
    commonTraps: [
      'Đảo ngược $P(A|B)$ và $P(B|A)$ trong bài xét nghiệm y tế hoặc kiểm định sản phẩm!',
    ],
    workedExample: {
      promptMd: 'Xếp $5$ học sinh ngồi quanh một bàn tròn có $5$ ghế giống nhau. Có bao nhiêu cách xếp (không tính phép quay)?',
      solutionMd: 'Hoán vị vòng tròn của $5$ phần tử: $(5 - 1)! = 4! = \\mathbf{24}$ cách.',
    },
  },
  {
    id: 've-toan-6', domain: 'toan_thpt', code: 'TO-06',
    title: 'Thống kê Mẫu Ghép nhóm ($\\Delta_Q, s^2, s$) & Quy hoạch Tuyến tính (Toán 10–12)',
    frequency: 'Xuất hiện 3–4 câu/đề',
    coreTheoryMd: 'Hai chuyên đề cực mới của GDPT 2018 xuất hiện đều đặn trong V-ACT 2025–2027: tính **số trung bình, trung vị, tứ phân vị, khoảng tứ phân vị $\\Delta_Q$, phương sai $s^2$, độ lệch chuẩn $s$** của mẫu ghép nhóm và tìm **GTLN/GTNN hàm mục tiêu $F(x, y) = ax + by$** trên miền đa giác nghiệm của hệ BPT bậc nhất 2 ẩn.',
    formulas: [
      { label: 'Tứ phân vị $Q_k$ & Độ lệch chuẩn ghép nhóm', latex: 'Q_k = u_m + \\dfrac{\\frac{kn}{4} - C}{n_m}(u_{m+1}-u_m) \\quad ; \\quad s = \\sqrt{\\dfrac{1}{n}\\sum n_i(c_i - \\bar{x})^2}', note: 'Dùng chế độ `STAT` (Menu 6 trên Casio 580VNX, bật Frequency) bấm 1 phát ra cả $\\bar{x}$ và $\\sigma_x = s$!' },
      { label: 'Định lí Quy hoạch Tuyến tính', latex: 'F(x,y) = ax + by \\text{ đạt Max/Min tại một trong các } \\textbf{ĐỈNH} \\text{ của miền đa giác nghiệm!}', note: 'Chỉ cần tìm tọa độ các đỉnh đa giác rồi thay vào $F(x,y)$ so sánh!' },
    ],
    proTips: [
      'Trên Casio 580VNX, nhớ dùng $\\sigma_x$ (chia cho $n$) cho độ lệch chuẩn mẫu ghép nhóm theo SGK GDPT 2018!',
    ],
    commonTraps: [
      'Quên bật cột tần số `Frequency = ON` trên máy tính hoặc lấy nhầm $s_x$ (chia $n-1$) thay vì $\\sigma_x$ (chia $n$)!',
    ],
    workedExample: {
      promptMd: 'Miền nghiệm hệ BPT là tam giác $OAB$ với $O(0;0), A(4;0), B(2;5)$. GTLN của $F = 3x + 2y$ bằng bao nhiêu?',
      solutionMd: 'Tính tại 3 đỉnh: $F(O) = 0,\\; F(A) = 12,\\; F(B) = 3(2) + 2(5) = \\mathbf{16} \\implies \\max F = 16$.',
    },
  },

  // ======================== 4. LOGIC & PHÂN TÍCH SỐ LIỆU (4 MODULES BỔ SUNG) ========================
  {
    id: 've-lg-1', domain: 'logic_solieu', code: 'LG-01',
    title: 'Mệnh đề Phản đảo · Luật De Morgan & Suy luận Tam đoạn luận (Sơ đồ Venn)',
    frequency: 'Xuất hiện 3–4 câu/đề',
    coreTheoryMd: 'Nền tảng tuyệt đối của cụm Logic Phần 3 V-ACT: quy tắc tương đương **$P \\Rightarrow Q \\equiv \\overline{Q} \\Rightarrow \\overline{P}$**, định luật **De Morgan** lật dấu `VÀ ↔ HOẶC`, và vẽ nhanh **sơ đồ Venn** kiểm chứng câu *"Tất cả / Một số / Không có ... nào"*.',
    formulas: [
      { label: 'Bộ 3 Quy tắc Vàng Logic Mệnh đề', latex: '(P \\Rightarrow Q) \\equiv (\\overline{Q} \\Rightarrow \\overline{P}) \\quad ; \\quad \\overline{P \\land Q} \\equiv \\overline{P} \\lor \\overline{Q} \\quad ; \\quad \\overline{P \\lor Q} \\equiv \\overline{P} \\land \\overline{Q}', note: 'Cấm suy ngược $Q \\Rightarrow P$ hoặc phủ định hai vế $\\overline{P} \\Rightarrow \\overline{Q}$!' },
    ],
    proTips: [
      'Gặp chuỗi kéo theo $A \\Rightarrow B \\Rightarrow C$: viết nhanh dây phản đảo ngược lại $\\overline{C} \\Rightarrow \\overline{B} \\Rightarrow \\overline{A}$ là quét sạch mọi câu hỏi suy luận!',
    ],
    commonTraps: [
      'Phủ định câu *"Mọi học sinh đều giỏi Toán"* là *"Có ít nhất một học sinh KHÔNG giỏi Toán"* (KHÔNG PHẢI "Mọi học sinh đều không giỏi Toán"!).',
    ],
    workedExample: {
      promptMd: 'Biết: *"Nếu trời mưa và kẹt xe thì Nam đi học trễ"*. Hôm nay Nam đi học **đúng giờ**. Suy ra chắc chắn điều gì?',
      solutionMd: 'Phản đảo + De Morgan: Nam không trễ $\\implies$ **Trời KHÔNG mưa HOẶC đường KHÔNG kẹt xe**!',
    },
  },
  {
    id: 've-lg-2', domain: 'logic_solieu', code: 'LG-02',
    title: 'Kỹ thuật Giải Cụm Sắp xếp Vị trí (Hàng ngang · Bàn tròn · Lịch trình · Chia nhóm)',
    frequency: 'Xuất hiện 3–4 câu/đề (1 cụm lớn)',
    coreTheoryMd: 'Cụm Logic khó nhất trong V-ACT cho $5$–$7$ đối tượng kèm $4$–$5$ ràng buộc rồi hỏi $3$–$4$ câu liên tiếp. Bí quyết đạt $100\\%$ trong $3$ phút là **kí hiệu hóa khối cố định** (`AB`, `C _ D`, `E ở vị trí 1 hoặc 5`) và chọn **biến neo (Anchor)** có nhiều ràng buộc nhất để rẽ nhánh!',
    formulas: [
      { label: 'Bộ Kí hiệu tốc kí Sắp xếp Logic', latex: '\\text{Kề nhau: } [AB] \\text{ hoặc } [BA] \\; ; \\; \\text{Đứng trước: } A < B \\; ; \\; \\text{Không kề: } A \\not\\sim B', note: 'Nếu 2 phần tử bị cấm kề nhau, chỉ cần vẽ khung ô trống rồi đặt khối cố định lớn nhất vào trước!' },
    ],
    proTips: [
      'Với câu *"Điều nào sau đây CÓ THỂ ĐÚNG?"*: chỉ cần dựng được $1$ phương án hợp lệ là chốt ngay · Với câu *"BẮT BUỘC ĐÚNG?"*: phải đúng trong MỌI nhánh hợp lệ!',
    ],
    commonTraps: [
      'Quên trường hợp đảo thứ tự của cụm "A và B ngồi cạnh nhau" (phải xét cả `AB` lẫn `BA`)!',
    ],
    workedExample: {
      promptMd: '5 người A, B, C, D, E xếp hàng 1–5. A ở vị trí 2, B kề C, D đứng ngay sau E. Nếu B ở vị trí 1 thì ai ở vị trí 3?',
      solutionMd: 'B ở 1 mà B kề C, trong khi 2 đã là A → **mâu thuẫn** (loại nhánh B=1 ngay)! Vậy B và C chỉ có thể nằm ở $\{3,4,5\}$ cùng khối $[ED]$!',
    },
  },
  {
    id: 've-lg-3', domain: 'logic_solieu', code: 'LG-03',
    title: 'Kỹ thuật Đọc Bảng & Biểu đồ Số liệu (4 Bẫy Tính nhanh trong 30 giây)',
    frequency: 'Xuất hiện 6 câu/đề (2 cụm số liệu)',
    coreTheoryMd: 'Cụm Phân tích Số liệu cho bảng thống kê hoặc biểu đồ tròn/cột/đường (GDP, xuất khẩu, cơ cấu năng lượng, doanh thu) và hỏi **tăng bao nhiêu %**, **tăng thêm bao nhiêu điểm %**, **trung bình năm** và **tỉ số gấp mấy lần**.',
    formulas: [
      { label: 'Phân biệt 3 Công thức Số liệu (Không bao giờ nhầm!)', latex: '\\text{Tăng thêm (\\%)} = \\dfrac{B - A}{A}\\cdot 100\\% \\; ; \\; \\text{Tăng điểm (\\%)} = B\\% - A\\% \\; ; \\; \\text{Gấp mấy lần} = \\dfrac{B}{A}', note: 'Tỉ trọng tăng từ $20\\%$ lên $30\\%$ là tăng **$10$ điểm %**, nhưng tăng tới **$(30-20)/20 = 50\\%$** về giá trị tương đối!' },
    ],
    proTips: [
      'Kỹ thuật ước lượng nhanh: muốn tính $34{,}7\\%$ của $2890$, nhẩm ngay $1/3$ của $2900 \\approx 967$, cộng thêm $1{,}4\\% \\approx 40 \\implies \\approx 1003$ để khoanh đáp án trong 5 giây!',
    ],
    commonTraps: [
      'Đọc nhầm **trục tung bên trái** (Cột – tỉ USD) với **trục tung bên phải** (Đường – %) trong biểu đồ kết hợp!',
    ],
    workedExample: {
      promptMd: 'Thị phần công ty X tăng từ $25\\%$ (2023) lên $30\\%$ (2024). Hỏi thị phần tăng thêm bao nhiêu **%** (tương đối) và bao nhiêu **điểm %**?',
      solutionMd: 'Tăng **$5$ điểm %** ($30 - 25$), tương ứng tốc độ tăng tương đối là $\\dfrac{30 - 25}{25}\\times 100\\% = \\mathbf{20\\%}$!',
    },
  },
  {
    id: 've-lg-4', domain: 'logic_solieu', code: 'LG-04',
    title: 'Nguyên lí Dirichlet (Chuồng Bồ câu) · Trò chơi Nói thật/Nói dối & Quy luật Dãy số',
    frequency: 'Xuất hiện 2–3 câu/đề',
    coreTheoryMd: 'Các bài toán tư duy kinh điển hay gài điểm 1000+ V-ACT: tìm **số lượng tối thiểu phải rút** để chắc chắn đạt điều kiện (Nguyên lí Dirichlet — luôn xét **trường hợp xui xẻo nhất rồi $+ 1$**!) và bài toán **Đảo Hiệp sĩ (nói thật) – Kẻ gian (nói dối)**.',
    formulas: [
      { label: 'Thần chú Nguyên lí Dirichlet', latex: 'N_{\\text{tối thiểu}} = (\\text{Trường hợp xấu nhất chưa thỏa điều kiện}) + 1', note: 'VD: Hộp có 5 bi đỏ, 6 bi xanh, 7 bi vàng. Rút ít nhất bao nhiêu viên để chắc chắn có 3 viên cùng màu? Xấu nhất: $2+2+2 = 6 \\implies 6 + 1 = 7$ viên!' },
    ],
    proTips: [
      'Bài Nói thật – Nói dối: giả sử **A nói thật** → kiểm tra xem có mâu thuẫn số lượng người nói thật/dối không; nếu mâu thuẫn lập tức kết luận **A nói dối**!',
    ],
    commonTraps: [
      'Quên cộng $+1$ sau khi đếm xong trường hợp xấu nhất!',
    ],
    workedExample: {
      promptMd: 'Một túi có $10$ tất trắng, $8$ tất đen, $6$ tất xám. Rút ngẫu nhiên trong bóng tối ít nhất bao nhiêu chiếc để chắc chắn có **2 đôi khác màu**? (Hoặc 1 đôi cùng màu?)',
      solutionMd: 'Để chắc chắn có **1 đôi cùng màu** (2 chiếc cùng màu): xấu nhất rút $1$ trắng + $1$ đen + $1$ xám = $3$ chiếc $\\implies$ cần rút ít nhất $3 + 1 = \\mathbf{4}$ chiếc!',
    },
  },

  // ======================== 5. SUY LUẬN VẬT LÍ (4 MODULES) ========================
  {
    id: 've-ly-1', domain: 'vat_li', code: 'VL-01',
    title: 'Dao động Điều hòa · Sóng cơ – Sóng dừng & Giao thoa Ánh sáng Young',
    frequency: 'Cụm Suy luận Vật lí · Tần suất cao',
    coreTheoryMd: 'Các cụm thực nghiệm Vật lí V-ACT thường cho đồ thị $x(t)$ hoặc thí nghiệm khe Young / sóng dừng rồi yêu cầu đọc chu kì $T$, tần số $f$, bước sóng $\\lambda = v/f$, khoảng vân $i = \\lambda D / a$ và dự đoán thay đổi khi tăng/giảm tham số thí nghiệm.',
    formulas: [
      { label: 'Bộ công thức Sóng & Giao thoa', latex: '\\lambda = \\dfrac{v}{f} = vT \\quad ; \\quad i = \\dfrac{\\lambda D}{a} \\quad ; \\quad \\text{Sóng dừng 2 đầu cố định: } \\ell = k\\dfrac{\\lambda}{2}', note: 'Tăng khoảng cách $D$ từ khe đến màn $\\to$ khoảng vân $i$ tăng tỉ lệ thuận; tăng khoảng cách 2 khe $a$ $\\to i$ giảm!' },
    ],
    proTips: [
      'Đọc đồ thị sóng/dao động trong 3 giây: tìm khoảng cách giữa **2 đỉnh liên tiếp** $\\to$ đúng bằng $1$ chu kì $T$ (trục $t$) hoặc $1$ bước sóng $\\lambda$ (trục $x$)!',
    ],
    commonTraps: [
      'Đổi sai đơn vị khe Young: $\\lambda$ (μm), $a$ (mm), $D$ (m) $\\implies$ bấm thẳng $i(\\text{mm}) = \\dfrac{\\lambda(\\mu\\text{m})\\cdot D(\\text{m})}{a(\\text{mm})}$ không cần đổi $10^{-6}$!',
    ],
    workedExample: {
      promptMd: 'Thí nghiệm Young có $a = 1\\text{ mm}, D = 2\\text{ m}, \\lambda = 0{,}6\\,\\mu\\text{m}$. Khoảng vân $i$ bằng bao nhiêu mm?',
      solutionMd: 'Dùng mẹo đơn vị chuẩn: $i = \\dfrac{0{,}6 \\times 2}{1} = \\mathbf{1{,}2\\text{ mm}}$.',
    },
  },
  {
    id: 've-ly-2', domain: 'vat_li', code: 'VL-02',
    title: 'Vật lí Nhiệt · Khí lí tưởng (Đồ thị p–V–T) & Chu trình Nhiệt động lực học',
    frequency: 'Trọng tâm mới GDPT 2018 · Rất hay ra',
    coreTheoryMd: 'Cụm thí nghiệm đo nhiệt nóng chảy riêng $\\lambda$, nhiệt hóa hơi riêng $L$, kiểm chứng định luật Boyle/Charles qua bảng số liệu $(p, V, T)$ và phân tích **Nguyên lí I Nhiệt động lực học** $\\Delta U = Q + A$.',
    formulas: [
      { label: 'Clapeyron & Quy tắc đọc Đồ thị p–V–T', latex: 'pV = nRT \\; (T = t + 273) \\quad ; \\quad \\Delta U = Q + A \\quad ; \\quad \\eta_{\\text{Carnot}} = 1 - \\dfrac{T_2}{T_1}', note: 'Trên đồ thị $(p, T)$, đường thẳng kéo dài đi qua gốc $O$ là **đẳng tích** — đường nào dốc hơn thì thể tích $V$ **NHỎ hơn**!' },
    ],
    proTips: [
      'Đọc đồ thị nhiệt độ theo thời gian đun nóng: đoạn nằm ngang ứng với **chuyển thể** (nóng chảy hoặc sôi, nhiệt độ không đổi, toàn bộ nhiệt dùng phá vỡ liên kết phân tử)!',
    ],
    commonTraps: [
      'Quên đổi °C sang Kelvin ($+273$) khi tính tỉ số áp suất hoặc hiệu suất Carnot!',
    ],
    workedExample: {
      promptMd: 'Động cơ nhiệt lí tưởng làm việc giữa nguồn nóng $227^\\circ\\text{C}$ và nguồn lạnh $27^\\circ\\text{C}$ có hiệu suất tối đa bằng bao nhiêu %?',
      solutionMd: '$T_1 = 500\\text{ K},\\; T_2 = 300\\text{ K} \\implies \\eta = 1 - \\dfrac{300}{500} = 0{,}4 = \\mathbf{40\\%}$.',
    },
  },
  {
    id: 've-ly-3', domain: 'vat_li', code: 'VL-03',
    title: 'Điện từ học · Cảm ứng Điện từ Faraday – Lenz & Dòng điện Xoay chiều – Truyền tải Điện',
    frequency: 'Xuất hiện thường xuyên ở cụm KH',
    coreTheoryMd: 'Từ thông $\\Phi = NBS\\cos\\alpha$, suất điện động cảm ứng $e_c = -\\dfrac{\\Delta \\Phi}{\\Delta t}$, lực từ tác dụng lên dây dẫn $F = BIL\\sin\\theta$, máy biến áp $\\dfrac{U_1}{U_2} = \\dfrac{N_1}{N_2}$ và bài toán giảm hao phí điện năng $\\Delta P = \\dfrac{P^2 R}{U^2}$.',
    formulas: [
      { label: 'Faraday · Máy biến áp · Hao phí truyền tải', latex: '|e_c| = N\\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right| \\quad ; \\quad \\dfrac{U_1}{U_2} = \\dfrac{N_1}{N_2} \\quad ; \\quad \\Delta P = \\dfrac{P^2 R}{U^2}', note: 'Tăng điện áp truyền tải lên **$k$ lần** thì công suất hao phí tỏa nhiệt trên đường dây giảm đi **$k^2$ lần**!' },
    ],
    proTips: [
      'Định luật Lenz chốt chiều dòng điện cảm ứng trong 3 giây: từ thông TĂNG → cảm ứng từ $\\vec{B}_c$ **ngược chiều** $\\vec{B}$ để chống lại; từ thông GIẢM → $\\vec{B}_c$ **cùng chiều** $\\vec{B}$!',
    ],
    commonTraps: [
      'Nhầm góc $\\alpha$ trong $\\Phi = BS\\cos\\alpha$ là góc giữa $\\vec{B}$ và mặt phẳng khung (đúng phải là góc giữa $\\vec{B}$ và **pháp tuyến $\\vec{n}$**)!',
    ],
    workedExample: {
      promptMd: 'Nếu tăng điện áp truyền tải từ $110\\text{ kV}$ lên $550\\text{ kV}$ (tăng 5 lần) với cùng công suất phát, công suất hao phí trên dây giảm đi bao nhiêu lần?',
      solutionMd: 'Vì $\\Delta P \\propto 1/U^2$ nên khi $U$ tăng $5$ lần thì $\\Delta P$ giảm $5^2 = \\mathbf{25}$ lần!',
    },
  },
  {
    id: 've-ly-4', domain: 'vat_li', code: 'VL-04',
    title: 'Vật lí Hạt nhân (Phóng xạ · Tuổi Cổ vật Carbon-14) & Xử lí Sai số Thực nghiệm',
    frequency: 'Xuất hiện rất hay ở V-ACT',
    coreTheoryMd: 'Ứng dụng định luật phóng xạ $N(t) = N_0 \\cdot 2^{-t/T}$ để xác định tuổi cổ vật ($^{14}\\text{C}$ có $T \\approx 5730$ năm), năng lượng liên kết riêng $E_{\\text{lkr}} = \\dfrac{\\Delta m\\cdot c^2}{A}$ đánh giá độ bền vững hạt nhân, và tính sai số tuyệt đối/tương đối của phép đo.',
    formulas: [
      { label: 'Phóng xạ & Định tuổi Cổ vật', latex: 'N(t) = N_0\\cdot 2^{-t/T} \\quad ; \\quad \\Delta N = N_0(1 - 2^{-t/T}) \\quad ; \\quad \\delta = \\dfrac{\\Delta A}{\\overline{A}}\\cdot 100\\%', note: 'Tỉ số số hạt đã phân rã trên số hạt còn lại: $\\dfrac{\\Delta N}{N} = 2^{t/T} - 1$!' },
    ],
    proTips: [
      'Hạt nhân bền vững nhất có số khối trung bình ($50 < A < 70$, tiêu biểu là Sắt $^{56}_{26}\\text{Fe}$), với **năng lượng liên kết riêng lớn nhất**!',
    ],
    commonTraps: [
      'Nhầm "lượng chất **còn lại**" ($2^{-t/T}$) với "lượng chất **đã bị phân rã**" ($1 - 2^{-t/T}$)!',
    ],
    workedExample: {
      promptMd: 'Một mẫu gỗ cổ có tỉ lệ $^{14}\\text{C}$ chỉ còn bằng $25\\%$ ($1/4$) so với cây tươi cùng loại ($T = 5730$ năm). Tuổi mẫu gỗ khoảng bao nhiêu năm?',
      solutionMd: '$2^{-t/T} = 1/4 = 2^{-2} \\implies t = 2T = 2\\cdot 5730 = \\mathbf{11\\,460}$ năm.',
    },
  },

  // ======================== 6. SUY LUẬN HÓA HỌC (4 MODULES) ========================
  {
    id: 've-hoa-1', domain: 'hoa_hoc', code: 'HH-01',
    title: 'Động học Phản ứng (Bậc – Hệ số Van’t Hoff) & Cân bằng Hóa học (Le Chatelier)',
    frequency: 'Cụm Suy luận Hóa học · Tần suất cao',
    coreTheoryMd: 'Đề V-ACT hay cho bảng dữ liệu thực nghiệm đo tốc độ phản ứng theo nồng độ $[A], [B]$ và nhiệt độ $t$, hoặc bài toán chuyển dịch cân bằng **tổng hợp ammonia Haber–Bosch** ($\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3,\\; \\Delta_r H^\\circ < 0$).',
    formulas: [
      { label: 'Quy tắc Van’t Hoff & Hằng số cân bằng $K_c$', latex: '\\dfrac{v_2}{v_1} = \\gamma^{\\frac{T_2 - T_1}{10}} \\quad ; \\quad K_c = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b} \\; (\\text{bỏ chất rắn!})', note: 'Chất xúc tác làm **tăng tốc độ cả chiều thuận và nghịch như nhau** nên KHÔNG làm chuyển dịch cân bằng!' },
    ],
    proTips: [
      'Nguyên lí Le Chatelier 3 giây: Tăng nhiệt độ → chuyển theo chiều **thu nhiệt ($\\Delta H > 0$)** · Tăng áp suất → chuyển về phía có **ÍT mol khí hơn**!',
    ],
    commonTraps: [
      'Đưa nồng độ chất rắn (như $\\text{C}, \\text{CaCO}_3$) vào biểu thức $K_c$ — chất rắn tinh khiết KHÔNG xuất hiện trong $K_c$!',
    ],
    workedExample: {
      promptMd: 'Phản ứng có hệ số nhiệt độ $\\gamma = 2$. Khi tăng nhiệt độ từ $20^\\circ\\text{C}$ lên $50^\\circ\\text{C}$, tốc độ phản ứng tăng bao nhiêu lần?',
      solutionMd: '$\\dfrac{v_2}{v_1} = 2^{(50-20)/10} = 2^3 = \\mathbf{8}$ lần.',
    },
  },
  {
    id: 've-hoa-2', domain: 'hoa_hoc', code: 'HH-02',
    title: 'Chuẩn độ Acid–Base (pH) · Pin Galvani & Điện phân Định luật Faraday',
    frequency: 'Trọng tâm Hóa 11–12 · Rất hay ra',
    coreTheoryMd: 'Các cụm thí nghiệm chuẩn độ dung dịch $\\text{FeSO}_4$ bằng thuốc tím $\\text{KMnO}_4$, chuẩn độ acid–base xác định nồng độ giấm ăn, thiết lập pin Galvani $E^\\circ_{\\text{pin}}$ và tính toán mạ điện/điện phân theo Faraday.',
    formulas: [
      { label: 'Chuẩn độ · Pin Galvani · Faraday', latex: 'C_1 V_1 = C_2 V_2 \\; (\\text{1:1}) \\quad ; \\quad E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} \\quad ; \\quad n_e = \\dfrac{I\\cdot t}{96\\,500}', note: 'Chuẩn độ $\\text{Fe}^{2+}$ bằng $\\text{KMnO}_4/\\text{H}^+$: bảo toàn e có ngay **$n_{\\text{Fe}^{2+}} = 5\\cdot n_{\\text{KMnO}_4}$**!' },
    ],
    proTips: [
      'Cầu muối trong Pin Galvani có 2 nhiệm vụ: **khép kín mạch điện** và **trung hòa điện tích** hai dung dịch (anion chạy về anode, cation chạy về cathode)!',
    ],
    commonTraps: [
      'Quên đổi phút sang giây ($\\times 60$) trong công thức Faraday $n_e = It/96500$!',
    ],
    workedExample: {
      promptMd: 'Chuẩn độ $20\\text{ mL}$ dung dịch $\\text{FeSO}_4$ cần vừa đủ $10\\text{ mL}$ dung dịch $\\text{KMnO}_4\\; 0{,}02\\text{ M}$ (trong $\\text{H}_2\\text{SO}_4$). Tính $C_M(\\text{FeSO}_4)$.',
      solutionMd: '$n_{\\text{Fe}^{2+}} = 5\\cdot n_{\\text{KMnO}_4} \\implies C_M\\cdot 20 = 5\\cdot 0{,}02\\cdot 10 \\implies C_M = \\mathbf{0{,}05\\text{ M}}$.',
    },
  },
  {
    id: 've-hoa-3', domain: 'hoa_hoc', code: 'HH-03',
    title: 'Đọc nhanh Phổ Hồng ngoại (IR), Phổ Khối lượng (MS) & Hữu cơ Trọng tâm',
    frequency: 'Cụm thực nghiệm Hóa 11–12 mới',
    coreTheoryMd: 'Đề V-ACT GDPT 2018 hay cho phổ đồ **MS** (đọc peak ion phân tử $M^+$ có $m/z$ lớn nhất = phân tử khối $M$) kết hợp **phổ IR** (xác định nhóm chức: tù rộng $3200$–$3600\\text{ cm}^{-1}$ là $-\\text{OH}$; sắc nhọn mạnh $1700$–$1750\\text{ cm}^{-1}$ là $\\text{C=O}$).',
    formulas: [
      { label: 'Bảng soi nhanh Phổ IR & MS trong 10 giây', latex: '\\text{MS: } m/z_{\\max} = M \\quad ; \\quad \\text{IR: } 3300\\text{ cm}^{-1}\\,(-\\text{OH}) \\cdot 1715\\text{ cm}^{-1}\\,(\\text{C=O}) \\cdot 2750\\text{ cm}^{-1}\\,(-\\text{CHO})', note: 'Có cả peak tù rộng $-\\text{OH}$ ($2500$–$3300$) lẫn peak mạnh $\\text{C=O}$ ($1715$) $\\to$ chốt ngay **Carboxylic acid ($-\\text{COOH}$)**!' },
    ],
    proTips: [
      'Không có peak $-\\text{OH}$ ở vùng $>3200\\text{ cm}^{-1}$ nhưng có peak nhọn $\\text{C=O}$ ở $1740\\text{ cm}^{-1}$ $\\to$ chốt ngay **Ester** hoặc **Ketone**!',
    ],
    commonTraps: [
      'Đọc nhầm peak cao nhất (base peak) trên phổ MS thành phân tử khối $M$ (phân tử khối $M$ là peak nằm **ngoài cùng bên PHẢI** $m/z$ lớn nhất)!',
    ],
    workedExample: {
      promptMd: 'Hợp chất hữu cơ X có peak $M^+$ trên phổ MS tại $m/z = 60$, phổ IR có peak mạnh ở $1715\\text{ cm}^{-1}$ và peak tù rộng ở $2500$–$3200\\text{ cm}^{-1}$. X là chất nào?',
      solutionMd: 'Có nhóm $-\\text{COOH}$ và $M = 60 \\implies$ **Acetic acid ($\\text{CH}_3\\text{COOH}$)**!',
    },
  },
  {
    id: 've-hoa-4', domain: 'hoa_hoc', code: 'HH-04',
    title: 'Phức chất Kim loại chuyển tiếp · Độ cứng Nước & Hóa học Môi trường (Mưa acid · Hiệu ứng nhà kính)',
    frequency: 'Xuất hiện trong Cụm liên môn Hóa–Môi trường',
    coreTheoryMd: 'Các câu thực tiễn Hóa 12: số phối trí & phối tử của phức chất ($[\\text{Cu(NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ màu xanh lam đậm), làm mềm nước cứng (tạm thời chứa $\\text{HCO}_3^-$, vĩnh cửu chứa $\\text{Cl}^-, \\text{SO}_4^{2-}$ dùng $\\text{Na}_2\\text{CO}_3$ hoặc $\\text{Na}_3\\text{PO}_4$), mưa acid ($\\text{SO}_2, \\text{NO}_x$) và phú dưỡng nguồn nước.',
    formulas: [
      { label: 'Chốt nhanh Tác nhân Môi trường & Nước cứng', latex: '\\text{Mưa acid: } \\text{SO}_2, \\text{NO}_x \\; ; \\; \\text{Nhà kính: } \\text{CO}_2, \\text{CH}_4 \\; ; \\; \\text{Làm mềm mọi nước cứng: } \\text{Na}_2\\text{CO}_3, \\text{Na}_3\\text{PO}_4', note: 'Nước cứng chứa nhiều ion $\\text{Ca}^{2+}$ và $\\text{Mg}^{2+}$!' },
    ],
    proTips: [
      'Đun sôi chỉ làm mềm được **nước cứng tạm thời** (phân hủy $\\text{Ca(HCO}_3)_2 \\to \\text{CaCO}_3\\downarrow$), KHÔNG làm mềm được nước cứng vĩnh cửu!',
    ],
    commonTraps: [
      'Nhầm khí gây thủng tầng ozone (**CFCs**) với khí chính gây mưa acid (**$\\text{SO}_2, \\text{NO}_x$**)!',
    ],
    workedExample: {
      promptMd: 'Chất nào sau đây có thể làm mềm đồng thời cả nước cứng tạm thời, nước cứng vĩnh cửu và nước cứng toàn phần?',
      solutionMd: '**$\\text{Na}_2\\text{CO}_3$** (hoặc $\\text{Na}_3\\text{PO}_4$) vì ion $\\text{CO}_3^{2-}$ kết tủa sạch cả $\\text{Ca}^{2+}$ và $\\text{Mg}^{2+}$!',
    },
  },

  // ======================== 7. SUY LUẬN SINH HỌC (4 MODULES) ========================
  {
    id: 've-sinh-1', domain: 'sinh_hoc', code: 'SH-01',
    title: 'Cơ chế Di truyền Phân tử (DNA · RNA · Dịch mã) & Điều hòa Operon Lac',
    frequency: 'Cụm Suy luận Sinh học · Tần suất cao nhất',
    coreTheoryMd: 'Phân tích dữ liệu đột biến trên các vùng của **Operon Lac** ($R, P, O, Z, Y, A$) — dự đoán xem khi mất vùng $O$ hoặc đột biến gen điều hòa $R$, vi khuẩn *E. coli* có tổng hợp enzyme phân giải lactose khi KHÔNG có lactose hay không!',
    formulas: [
      { label: 'Bảng chốt Đột biến Operon Lac (Mẹo V-ACT)', latex: '\\text{Hỏng } O \\text{ hoặc hỏng } R \\implies \\text{Phiên mã LIÊN TỤC (kể cả không có lactose)} \\quad ; \\quad \\text{Hỏng } P \\implies \\text{KHÔNG phiên mã!}', note: 'Gen điều hòa $R$ nằm NGOÀI cụm Operon Lac (chỉ gồm $P, O, Z, Y, A$)!' },
    ],
    proTips: [
      'Nhớ công thức nền DNA: $N = 2A + 2G$, $H = 2A + 3G \\implies G = H - N$, $L = (N/2)\\cdot 3{,}4\\,\\text{\\AA}$.',
    ],
    commonTraps: [
      'Tưởng gen điều hòa $R$ chỉ phiên mã khi có lactose (thực tế gen $R$ tổng hợp protein ức chế **cả khi có lẫn không có lactose**)!',
    ],
    workedExample: {
      promptMd: 'Nếu đột biến làm vùng vận hành $O$ của Operon Lac mất khả năng gắn kết với protein ức chế thì điều gì xảy ra khi môi trường KHÔNG có lactose?',
      solutionMd: 'RNA polymerase tự do trượt qua $P, O$ nên các gen cấu trúc $Z, Y, A$ vẫn **phiên mã liên tục** tạo enzyme!',
    },
  },
  {
    id: 've-sinh-2', domain: 'sinh_hoc', code: 'SH-02',
    title: 'Sinh lí Thực vật ($C_3$ · $C_4$ · CAM) & Sinh lí Động vật (Tuần hoàn · Hô hấp · Miễn dịch)',
    frequency: 'Cụm thực nghiệm Sinh 11 · Rất hay ra',
    coreTheoryMd: 'Đề V-ACT cực thích so sánh biểu đồ quang hợp thực vật **$C_3$** (lúa, khoai — có hô hấp sáng, điểm bão hòa ánh sáng thấp), **$C_4$** (ngô, mía — năng suất cao, không hô hấp sáng) và **CAM** (xương rồng, dứa — đóng khí khổng ban ngày, mở ban đêm cố định $\\text{CO}_2$ chống mất nước!).',
    formulas: [
      { label: 'So sánh 3 nhóm thực vật C₃ · C₄ · CAM', latex: '\\text{Năng suất: } C_4 > C_3 > \\text{CAM} \\quad ; \\quad \\text{Khí khổng mở ban đêm: Duy nhất CAM}', note: 'Sản phẩm ổn định đầu tiên: $C_3$ là APG (3C); $C_4$ và CAM là OAA (4C)!' },
    ],
    proTips: [
      'Miễn dịch đặc hiệu ở người (Sinh 11 mới): **Tế bào B** tạo **kháng thể** (miễn dịch dịch thể); **Tế bào T độc** tiêu diệt trực tiếp tế bào nhiễm virus (miễn dịch tế bào); **Vaccine** tạo miễn dịch chủ động nhân tạo nhờ tế bào nhớ!',
    ],
    commonTraps: [
      'Nhầm thực vật CAM quang hợp vào ban đêm (ban đêm CAM chỉ **cố định sơ bộ $\\text{CO}_2$**, còn pha sáng và chu trình Calvin tạo đường vẫn diễn ra **ban ngày** khi có ánh sáng)!',
    ],
    workedExample: {
      promptMd: 'Ở điều kiện nhiệt độ cao và ánh sáng mạnh vùng nhiệt đới, vì sao cây mía ($C_4$) có năng suất sinh học cao hơn hẳn cây lúa ($C_3$)?',
      solutionMd: 'Vì thực vật $C_4$ có điểm bão hòa ánh sáng cao, điểm bù $\\text{CO}_2$ thấp và **không có hô hấp sáng** làm hao hụt sản phẩm quang hợp!',
    },
  },
  {
    id: 've-sinh-3', domain: 'sinh_hoc', code: 'SH-03',
    title: 'Quy luật Di truyền · Phả hệ Y học & Di truyền Quần thể (Hardy – Weinberg)',
    frequency: 'Xuất hiện rất đều ở V-ACT',
    coreTheoryMd: 'Giải nhanh bài tập phả hệ 3 thế hệ (xác định trội/lặn, NST thường/X, tính xác suất cặp vợ chồng sinh con không bệnh) và kiểm tra cân bằng di truyền Hardy–Weinberg $p^2 AA + 2pq Aa + q^2 aa = 1$.',
    formulas: [
      { label: '3 Dấu hiệu đọc Phả hệ trong 10 giây', latex: '\\text{Bố mẹ bình thường sinh con bệnh} \\Rightarrow \\text{Gen LẶN} \\; ; \\; \\text{Bố bệnh sinh con gái bình thường} \\Rightarrow \\text{KHÔNG phải Trội trên X}', note: 'Bố mẹ bình thường sinh **con gái bị bệnh** $\\Rightarrow$ chắc chắn 100% **gen lặn trên NST thường**!' },
    ],
    proTips: [
      'Kiểm tra nhanh quần thể $x AA + y Aa + z aa = 1$ có cân bằng Hardy–Weinberg không: bấm $\\sqrt{x} + \\sqrt{z} = 1$ là cân bằng (hoặc $y = 2\\sqrt{xz}$)!',
    ],
    commonTraps: [
      'Quên nhân xác suất sinh con trai/con gái ($1/2$) khi đề hỏi cụ thể "sinh con **trai** không bị bệnh"!',
    ],
    workedExample: {
      promptMd: 'Quần thể có cấu trúc $0{,}25 AA : 0{,}50 Aa : 0{,}25 aa$ có đang cân bằng di truyền không?',
      solutionMd: 'Kiểm tra: $\\sqrt{0{,}25} + \\sqrt{0{,}25} = 0{,}5 + 0{,}5 = 1 \\implies$ **Đang cân bằng Hardy–Weinberg**!',
    },
  },
  {
    id: 've-sinh-4', domain: 'sinh_hoc', code: 'SH-04',
    title: 'Sinh thái học · Chuỗi Thức ăn · Hiệu suất Sinh thái & Khuếch đại Sinh học',
    frequency: 'Cụm liên môn Sinh – Môi trường',
    coreTheoryMd: 'Phân tích lưới thức ăn, dự đoán biến động quần thể khi loại bỏ một loài mắt xích, tính hiệu suất truyền năng lượng giữa các bậc dinh dưỡng (~$10\\%$/bậc) và hiện tượng **khuếch đại sinh học (Biomagnification)** — chất độc khó phân hủy (DDT, thủy ngân) tích tụ nồng độ **CAO NHẤT ở sinh vật tiêu thụ bậc cao nhất**!',
    formulas: [
      { label: 'Hiệu suất Sinh thái & Quy luật 10%', latex: 'H = \\dfrac{E_{n+1}}{E_n}\\cdot 100\\% \\approx 10\\% \\quad ; \\quad \\text{Nồng độ chất độc DDT: Bậc 1} \\ll \\text{Bậc 2} \\ll \\text{Bậc đỉnh!}', note: 'Năng lượng **giảm mạnh** lên bậc trên, nhưng độc tố khó phân hủy lại **tăng vọt** lên bậc trên!' },
    ],
    proTips: [
      'Trong lưới thức ăn, loài có **mũi tên đi ra nhiều nhất** ở đáy là sinh vật sản xuất; loại bỏ **loài chủ chốt (keystone species)** gây sụp đổ đa dạng sinh học toàn hệ sinh thái!',
    ],
    commonTraps: [
      'Nhầm rằng sinh vật sản xuất (bậc 1) tích tụ nồng độ chất độc thủy ngân/DDT cao nhất — ngược lại, **sinh vật ăn thịt đầu bảng** mới nhiễm độc nặng nhất!',
    ],
    workedExample: {
      promptMd: 'Chuỗi thức ăn: Tảo → Cá nhỏ → Cá lớn → Chim ưng. Biết hiệu suất mỗi bậc là $10\\%$ và tảo tích lũy $10^6\\text{ kcal}$. Năng lượng lên tới chim ưng (bậc 4) là bao nhiêu kcal?',
      solutionMd: 'Qua 3 bậc chuyển tiếp: $10^6 \\times (0{,}1)^3 = \\mathbf{1000\\text{ kcal}}$.',
    },
  },

  // ======================== 8. LỊCH SỬ · ĐỊA LÍ · KINH TẾ & PHÁP LUẬT (4 MODULES) ========================
  {
    id: 've-xh-1', domain: 'su_dia_ktpl', code: 'XH-01',
    title: 'Giải mã Tư liệu Lịch sử Việt Nam & Thế giới (Trật tự Đa cực · ASEAN · Đổi mới 1986)',
    frequency: 'Cụm Suy luận Lịch sử · 3 câu/đề',
    coreTheoryMd: 'Đề V-ACT Lịch sử theo chương trình GDPT 2018 cho một đoạn trích tư liệu (Nghị quyết, Hiến chương, Tuyên ngôn, Hồi kí) gắn với **Trật tự thế giới sau 1945**, **ASEAN**, **Kháng chiến 1945–1975**, **Bảo vệ biên giới & Biển Đông** và **Công cuộc Đổi mới từ 1986**.',
    formulas: [
      { label: 'Trục Thời gian Vàng Lịch sử V-ACT', latex: '\\text{1945 (LHQ · CM T8)} \\to \\text{1954 (ĐBP)} \\to \\text{1967 (ASEAN)} \\to \\text{1975 (30/4)} \\to \\text{1986 (Đổi mới)} \\to \\text{1991 (Đa cực)} \\to \\text{1995 (VN–ASEAN)}', note: 'Nắm trục 7 mốc này định vị được 90% đoạn tư liệu lịch sử hiện đại!' },
    ],
    proTips: [
      'Luôn phân biệt **thông tin trực tiếp trong đoạn trích** (chọn đúng ý tác giả viết) vs **kiến thức suy luận mở rộng** (đánh giá bản chất/ý nghĩa).',
    ],
    commonTraps: [
      'Sập bẫy nhầm mốc **Hiệp định Giơ-ne-vơ ($1954$, vĩ tuyến 17, chống Pháp)** với **Hiệp định Pa-ri ($1973$, rút quân Mỹ, chống Mỹ)**!',
    ],
    workedExample: {
      promptMd: 'Đoạn trích nhấn mạnh *"giải quyết tranh chấp bằng biện pháp hòa bình, tôn trọng độc lập chủ quyền và không can thiệp công việc nội bộ của nhau"* là tinh thần cốt lõi của văn kiện nào của ASEAN năm 1976?',
      solutionMd: '**Hiệp ước Thân thiện và Hợp tác ở Đông Nam Á (Hiệp ước Ba-li, tháng 2/1976)**!',
    },
  },
  {
    id: 've-xh-2', domain: 'su_dia_ktpl', code: 'XH-02',
    title: 'Địa lí Kinh tế – Tự nhiên Việt Nam & 6 Công thức Số liệu (Đông Nam Bộ Mở Rộng · ĐBSCL)',
    frequency: 'Cụm Suy luận Địa lí · 3 câu/đề',
    coreTheoryMd: 'Cụm Địa lí V-ACT không cho dùng Atlat, kiểm tra tư duy hệ thống về **phân hóa 3 chiều thiên nhiên**, **thế mạnh 6 vùng kinh tế** (nhất là siêu vùng **Đông Nam Bộ mở rộng TP.HCM – Bình Dương – BR-VT** và **ĐBSCL thích ứng BĐKH**) và 6 công thức số liệu Địa lí.',
    formulas: [
      { label: '6 Công thức vàng Địa lí V-ACT', latex: 'D = \\frac{P}{S} \\; ; \\; T_g = \\frac{S-T}{10} \\; ; \\; \\text{Cán cân} = \\text{XK}-\\text{NK} \\; ; \\; \\text{NS} = \\frac{\\text{SL}\\cdot 10}{S} \\; ; \\; \\bar{l} = \\frac{\\text{LC}}{\\text{VC}} \\; ; \\; \\text{Phơn: } +0{,}4^\\circ\\text{C}/100\\text{m}', note: 'Thuộc bộ công thức này giải sạch cả Địa 12 TN THPT lẫn cụm Địa lí V-ACT!' },
    ],
    proTips: [
      'Nhớ cặp ranh giới thiên nhiên số 1: **Dãy Bạch Mã ($16^\\circ\\text{B}$)** chia miền Bắc (có mùa đông lạnh) – miền Nam (cận xích đạo nóng quanh năm); **Dãy Trường Sơn** tạo đối lập mùa mưa Tây Nguyên ↔ Duyên hải Nam Trung Bộ!',
    ],
    commonTraps: [
      'Nhầm mật độ dân số cao nhất (**ĐB sông Hồng**) với tỉ lệ dân thành thị cao nhất (**Đông Nam Bộ**)!',
    ],
    workedExample: {
      promptMd: 'Xuất khẩu $405{,}5$ tỉ USD, nhập khẩu $380{,}7$ tỉ USD. Việt Nam đang ở trạng thái thương mại nào và giá trị bao nhiêu?',
      solutionMd: 'Xuất khẩu $>$ Nhập khẩu $\\implies$ **Xuất siêu $24{,}8$ tỉ USD**!',
    },
  },
  {
    id: 've-xh-3', domain: 'su_dia_ktpl', code: 'XH-03',
    title: 'Kinh tế học Vi mô & Vĩ mô (Cung–Cầu · Lạm phát · GDP · Tín chỉ Carbon & CBAM)',
    frequency: 'Môn MỚI cực hot trong V-ACT 2025–2027 (3 câu)',
    coreTheoryMd: 'Giáo dục Kinh tế & Pháp luật (KTPL) là mảnh ghép mới cực hay xuất hiện ở Phần 3 V-ACT: quy luật **Cung – Cầu** (giá tăng → cầu giảm, cung tăng), **Lạm phát & Lãi suất thực (Phương trình Fisher)**, **Chính sách Tài khóa (Thuế/Chi ngân sách)** vs **Chính sách Tiền tệ (Lãi suất/Cung tiền Ngân hàng Nhà nước)**, và kinh tế xanh (**CBAM của EU, Tín chỉ Carbon, FTA EVFTA/CPTPP**).',
    formulas: [
      { label: 'Lãi suất thực (Fisher) & Chỉ số Giá CPI', latex: 'r_{\\text{thực}} \\approx r_{\\text{danh nghĩa}} - \\pi_{\\text{(lạm phát)}} \\quad ; \\quad \\text{Lạm phát (\\%)} = \\dfrac{\\text{CPI}_t - \\text{CPI}_{t-1}}{\\text{CPI}_{t-1}}\\cdot 100\\%', note: 'Nếu lãi gửi ngân hàng là $6\\%$/năm mà lạm phát $4\\%$/năm thì lãi suất thực nhận chỉ còn khoảng **$2\\%$/năm**!' },
    ],
    proTips: [
      'Khi kinh tế suy thoái cần kích cầu → Chính phủ dùng **Tài khóa mở rộng** (giảm thuế, tăng đầu tư công) và Ngân hàng Trung ương dùng **Tiền tệ nới lỏng** (hạ lãi suất). Khi lạm phát cao → làm ngược lại (**thắt chặt**: tăng lãi suất)!',
    ],
    commonTraps: [
      'Nhầm **Chính sách Tài khóa** (do Chính phủ / Bộ Tài chính điều hành qua Thuế & Chi tiêu công) với **Chính sách Tiền tệ** (do Ngân hàng Nhà nước điều hành qua Lãi suất & Tỉ lệ dự trữ bắt buộc)!',
    ],
    workedExample: {
      promptMd: 'Cơ chế điều chỉnh biên giới carbon (**CBAM**) của Liên minh châu Âu tác động trực tiếp nhất tới ngành xuất khẩu nào của Việt Nam?',
      solutionMd: 'Các ngành phát thải lớn như **thép, xi măng, nhôm, phân bón, điện** — buộc doanh nghiệp Việt phải xanh hóa sản xuất và đo kiểm phát thải khí nhà kính!',
    },
  },
  {
    id: 've-xh-4', domain: 'su_dia_ktpl', code: 'XH-04',
    title: 'Pháp luật Thực tiễn (Hiến pháp · Thuế · Quyền Sở hữu · Hợp đồng & Bảo vệ Người tiêu dùng)',
    frequency: 'Xuất hiện cùng Cụm KTPL V-ACT',
    coreTheoryMd: 'Các tình huống pháp lí đời sống trong V-ACT kiểm tra phân biệt **4 loại vi phạm pháp luật** (Hình sự · Hành chính · Dân sự · Kỉ luật), **Thuế trực thu** (Thuế TNCN, Thuế TNDN — người nộp đồng thời chịu thuế) vs **Thuế gián thu** (Thuế GTGT/VAT, Thuế tiêu thụ đặc biệt — cộng vào giá hàng hóa người tiêu dùng chịu), và quyền – nghĩa vụ công dân theo Hiến pháp 2013.',
    formulas: [
      { label: 'Phân biệt nhanh 2 Nhóm Thuế & 4 Vi phạm Pháp luật', latex: '\\text{Trực thu: TNCN, TNDN} \\;\\neq\\; \\text{Gián thu: VAT (GTGT), TTĐB, XNK}', note: 'Vi phạm hợp đồng mua bán/thuê nhà → **Dân sự** · Vượt đèn đỏ/không đội mũ → **Hành chính** · Trộm cắp nguy hiểm → **Hình sự**!' },
    ],
    proTips: [
      'Nguyên tắc bảo vệ quyền sở hữu trí tuệ: sao chép phần mềm, đăng lại sách bản quyền để bán thu lợi bất chính là hành vi **xâm phạm quyền tác giả** (có thể bị xử phạt hành chính, bồi thường dân sự hoặc truy cứu hình sự tùy mức độ)!',
    ],
    commonTraps: [
      'Nhầm thuế VAT $8\\%$–$10\\%$ trên hóa đơn siêu thị là thuế trực thu (VAT là **thuế gián thu** vì doanh nghiệp thu hộ và người mua hàng cuối cùng mới là người gánh chịu)!',
    ],
    workedExample: {
      promptMd: 'Anh A điều khiển xe máy vượt đèn đỏ bị CSGT lập biên bản phạt tiền. Hành vi của anh A thuộc loại vi phạm pháp luật nào?',
      solutionMd: '**Vi phạm Hành chính** (xâm phạm quy tắc quản lí nhà nước về trật tự an toàn giao thông, chưa đến mức cấu thành tội phạm hình sự).',
    },
  },
]

// 32 Interactive Domain Drill Questions (4 high-yield questions per domain × 8 domains!)
// Combined with 18 Logic drills from VACT_DRILL_CLUSTERS = 50 instant drills + 5 Full 120-Q V-ACT Exams (600 Qs) = 650 V-ACT Qs!
export const VACT_DOMAIN_DRILLS: VactDomainDrillQuestion[] = [
  // 1. Tiếng Việt (4)
  {
    id: 'vd-tv-1', domain: 'tieng_viet', moduleTitle: 'TV-01 · Hán Việt & Chính tả', difficulty: 'THONG_HIEU',
    promptMd: 'Chọn từ viết **ĐÚNG** chính tả và thường dùng chuẩn mực trong văn bản tiếng Việt:',
    options: [
      { key: 'A', text: 'sáp nhập, chẩn đoán, xán lạn' },
      { key: 'B', text: 'xác nhập, chuẩn đoán, sáng lạng' },
      { key: 'C', text: 'sát nhập, chẩn đoán, xáng lạng' },
      { key: 'D', text: 'sáp nhập, chuẩn đoán, xán lạn' },
    ],
    answer: 'A', hintMd: 'Kiểm tra cặp `sáp nhập` (gộp lại), `chẩn đoán` (khám bệnh) và `xán lạn` (rực rỡ).',
    solutionMd: 'Cả 3 từ đều viết chuẩn: **sáp nhập**, **chẩn đoán** (y khoa), **xán lạn** (rực rỡ tươi sáng).',
  },
  {
    id: 'vd-tv-2', domain: 'tieng_viet', moduleTitle: 'TV-02 · 6 Lỗi Sai Câu', difficulty: 'VAN_DUNG',
    promptMd: 'Câu văn: *"Với những cải tiến đột phá của hệ thống giao thông công cộng TP.HCM đã giúp người dân tiết kiệm nhiều thời gian di chuyển."* mắc lỗi ngữ pháp nào?',
    options: [
      { key: 'A', text: 'Thiếu thành phần Chủ ngữ' },
      { key: 'B', text: 'Thiếu thành phần Vị ngữ' },
      { key: 'C', text: 'Sai chính tả' },
      { key: 'D', text: 'Không mắc lỗi nào' },
    ],
    answer: 'A', hintMd: 'Từ "Với..." đầu câu biến cụm danh từ phía sau thành Trạng ngữ!',
    solutionMd: 'Lạm dụng quan hệ từ **"Với"** biến chủ ngữ thành trạng ngữ dẫn đến câu nhảy thẳng sang vị ngữ *"đã giúp..."* → **Thiếu Chủ ngữ**. Sửa bằng cách bỏ chữ *"Với"*.',
  },
  {
    id: 'vd-tv-3', domain: 'tieng_viet', moduleTitle: 'TV-03 · Biện pháp Tu từ', difficulty: 'THONG_HIEU',
    promptMd: 'Trong câu *"Cả hội trường đồng loạt đứng dậy vỗ tay vang dội"*, từ **"hội trường"** sử dụng biện pháp tu từ nào?',
    options: [
      { key: 'A', text: 'Hoán dụ (lấy vật chứa đựng gọi vật bị chứa đựng)' },
      { key: 'B', text: 'Ẩn dụ chuyển đổi cảm giác' },
      { key: 'C', text: 'Nhân hóa' },
      { key: 'D', text: 'So sánh ngang bằng' },
    ],
    answer: 'A', hintMd: 'Hội trường là không gian chứa đựng tất cả khán giả bên trong.',
    solutionMd: 'Dùng địa điểm chứa đựng (**hội trường**) để chỉ **những người có mặt trong hội trường** → **Hoán dụ**.',
  },
  {
    id: 'vd-tv-4', domain: 'tieng_viet', moduleTitle: 'TV-04 · Ngữ nghĩa Hán Việt', difficulty: 'VAN_DUNG_CAO',
    promptMd: 'Từ **"cứu cánh"** trong câu văn học thuật mang nghĩa chính xác nào sau đây?',
    options: [
      { key: 'A', text: 'Mục đích cuối cùng, đích đến tối hậu' },
      { key: 'B', text: 'Phao cứu sinh khi gặp hoạn nạn' },
      { key: 'C', text: 'Sự giúp đỡ tạm thời lúc khó khăn' },
      { key: 'D', text: 'Giải pháp tình thế ngắn hạn' },
    ],
    answer: 'A', hintMd: 'Cứu = truy đến cùng; Cánh = chỗ rốt ráo cuối cùng.',
    solutionMd: '**Cứu cánh** (từ gốc Hán – Phật học) nghĩa là **mục đích cuối cùng**, KHÔNG phải "cứu giúp/phao cứu sinh"!',
  },

  // 2. Tiếng Anh (4)
  {
    id: 'vd-en-1', domain: 'tieng_anh', moduleTitle: 'EN-01 · Đảo ngữ & Giả định', difficulty: 'VAN_DUNG',
    promptMd: 'Hardly ___ at the station when the express train departed.',
    options: [
      { key: 'A', text: 'had we arrived' },
      { key: 'B', text: 'we had arrived' },
      { key: 'C', text: 'did we arrived' },
      { key: 'D', text: 'we arrived' },
    ],
    answer: 'A', hintMd: 'Cấu trúc đảo ngữ `Hardly + had + S + V3 + when + S + V2/ed`.',
    solutionMd: '**Hardly had we arrived ... when ...** (Vừa mới đến ga thì tàu rời bến).',
  },
  {
    id: 'vd-en-2', domain: 'tieng_anh', moduleTitle: 'EN-02 · Error Identification', difficulty: 'VAN_DUNG',
    promptMd: 'Identify the error: `The average salary (A) in the software sector (B) is significantly higher (C) than (D) traditional industries.`',
    options: [
      { key: 'A', text: '(D) traditional industries → that of traditional industries' },
      { key: 'B', text: '(A) average salary' },
      { key: 'C', text: '(B) software sector' },
      { key: 'D', text: '(C) significantly higher' },
    ],
    answer: 'A', hintMd: 'Đang so sánh "mức lương" với "các ngành truyền thống" → so sánh khập khiễng!',
    solutionMd: 'Thiếu đại từ so sánh **`that of`** (thay cho danh từ số ít `the average salary`).',
  },
  {
    id: 'vd-en-3', domain: 'tieng_anh', moduleTitle: 'EN-03 · Modal Verbs Quá khứ', difficulty: 'VAN_DUNG',
    promptMd: 'The streets are completely flooded this morning. It ___ heavily all night.',
    options: [
      { key: 'A', text: 'must have rained' },
      { key: 'B', text: 'should have rained' },
      { key: 'C', text: 'needn’t have rained' },
      { key: 'D', text: 'can’t have rained' },
    ],
    answer: 'A', hintMd: 'Suy luận chắc chắn về một sự việc đã xảy ra trong quá khứ dựa trên bằng chứng hiện tại.',
    solutionMd: 'Đường ngập hết sáng nay → chắc hẳn đêm qua đã mưa rất to → **`must have rained`**!',
  },
  {
    id: 'vd-en-4', domain: 'tieng_anh', moduleTitle: 'EN-04 · Academic Vocabulary', difficulty: 'VAN_DUNG_CAO',
    promptMd: 'Choose the sentence that uses the underlined word **INCORRECTLY**:',
    options: [
      { key: 'A', text: 'Buying a fuel-efficient electric scooter is a very economic decision for daily commuters.' },
      { key: 'B', text: 'The country achieved rapid economic growth last year.' },
      { key: 'C', text: 'She was very considerate to bring warm coats for everyone.' },
      { key: 'D', text: 'The project requires a considerable amount of funding.' },
    ],
    answer: 'A', hintMd: 'Phân biệt `economic` (thuộc kinh tế) với `economical` (tiết kiệm chi phí)!',
    solutionMd: 'Câu A nói về sự **tiết kiệm** khi đi xe máy điện → phải dùng **`economical`**, không phải `economic`!',
  },

  // 3. Toán THPT ĐGNL (4)
  {
    id: 'vd-to-1', domain: 'toan_thpt', moduleTitle: 'TO-01 · Tiệm cận xiên', difficulty: 'THONG_HIEU',
    promptMd: 'Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{3x^2 - x + 4}{x + 1}$ có phương trình là:',
    options: [
      { key: 'A', text: '$y = 3x - 4$' },
      { key: 'B', text: '$y = 3x + 2$' },
      { key: 'C', text: '$y = 3x - 1$' },
      { key: 'D', text: '$y = x - 4$' },
    ],
    answer: 'A', hintMd: 'Chia đa thức $(3x^2 - x + 4) : (x + 1)$.',
    solutionMd: '$3x^2 - x + 4 = (3x - 4)(x + 1) + 8 \\implies y = 3x - 4 + \\dfrac{8}{x + 1} \\implies$ TCX: **$y = 3x - 4$**.',
  },
  {
    id: 'vd-to-2', domain: 'toan_thpt', moduleTitle: 'TO-02 · Lãi kép – Tăng trưởng', difficulty: 'VAN_DUNG',
    promptMd: 'Một quần thể vi khuẩn ban đầu có $500$ tế bào và cứ sau mỗi $20$ phút lại nhân đôi. Sau đúng $2$ giờ số vi khuẩn trong quần thể là:',
    options: [
      { key: 'A', text: '$32\\,000$' },
      { key: 'B', text: '$16\\,000$' },
      { key: 'C', text: '$64\\,000$' },
      { key: 'D', text: '$6\\,000$' },
    ],
    answer: 'A', hintMd: '$2$ giờ $= 120$ phút $\\implies$ có $120/20 = 6$ chu kì nhân đôi.',
    solutionMd: '$N = 500 \\cdot 2^6 = 500 \\cdot 64 = \\mathbf{32\\,000}$ tế bào.',
  },
  {
    id: 'vd-to-3', domain: 'toan_thpt', moduleTitle: 'TO-05 · Xác suất Bayes', difficulty: 'VAN_DUNG_CAO',
    promptMd: 'Hai hộp bi: Hộp I có $3$ bi đỏ, $2$ bi xanh; Hộp II có $1$ bi đỏ, $4$ bi xanh. Chọn ngẫu nhiên $1$ hộp (xác suất như nhau) rồi rút $1$ viên bi. Xác suất rút được viên **bi đỏ** bằng:',
    options: [
      { key: 'A', text: '$0{,}4$' },
      { key: 'B', text: '$0{,}6$' },
      { key: 'C', text: '$0{,}5$' },
      { key: 'D', text: '$0{,}3$' },
    ],
    answer: 'A', hintMd: 'Công thức xác suất toàn phần: $P(Đ) = 0{,}5\\cdot \\frac{3}{5} + 0{,}5\\cdot \\frac{1}{5}$.',
    solutionMd: '$P(Đ) = 0{,}5\\cdot 0{,}6 + 0{,}5\\cdot 0{,}2 = 0{,}3 + 0{,}1 = \\mathbf{0{,}4}$.',
  },
  {
    id: 'vd-to-4', domain: 'toan_thpt', moduleTitle: 'TO-06 · Quy hoạch tuyến tính', difficulty: 'VAN_DUNG',
    promptMd: 'Trên miền đa giác nghiệm có 4 đỉnh $O(0;0), A(5;0), B(3;4), C(0;6)$, giá trị lớn nhất của hàm lợi nhuận $F(x, y) = 4x + 5y$ bằng:',
    options: [
      { key: 'A', text: '$32$' },
      { key: 'B', text: '$30$' },
      { key: 'C', text: '$20$' },
      { key: 'D', text: '$36$' },
    ],
    answer: 'A', hintMd: 'Thay lần lượt 4 đỉnh vào $F = 4x + 5y$.',
    solutionMd: '$F(O)=0,\\; F(A)=20,\\; F(B)=12+20=\\mathbf{32},\\; F(C)=30 \\implies \\max F = 32$.',
  },

  // 4. Logic & Phân tích Số liệu (4)
  {
    id: 'vd-lg-1', domain: 'logic_solieu', moduleTitle: 'LG-01 · Phản đảo & De Morgan', difficulty: 'THONG_HIEU',
    promptMd: 'Cho mệnh đề đúng: *"Nếu sinh viên đạt IELTS 7.0 hoặc có giải Học sinh giỏi Quốc gia thì được cộng điểm ưu tiên."* Biết Minh **KHÔNG** được cộng điểm ưu tiên. Kết luận nào chắc chắn đúng?',
    options: [
      { key: 'A', text: 'Minh KHÔNG đạt IELTS 7.0 VÀ KHÔNG có giải Học sinh giỏi Quốc gia' },
      { key: 'B', text: 'Minh KHÔNG đạt IELTS 7.0 HOẶC KHÔNG có giải HSG Quốc gia' },
      { key: 'C', text: 'Minh đạt IELTS 7.0 nhưng không có giải HSG Quốc gia' },
      { key: 'D', text: 'Không đủ dữ kiện để kết luận gì về Minh' },
    ],
    answer: 'A', hintMd: 'Phủ định của "HOẶC" theo De Morgan là "VÀ"!',
    solutionMd: '$(P \\lor Q) \\Rightarrow R \\equiv \\overline{R} \\Rightarrow (\\overline{P} \\land \\overline{Q})$ → Cả hai điều kiện đều KHÔNG xảy ra!',
  },
  {
    id: 'vd-lg-2', domain: 'logic_solieu', moduleTitle: 'LG-03 · Phân tích Số liệu', difficulty: 'VAN_DUNG',
    promptMd: 'Doanh thu xuất khẩu của một doanh nghiệp tăng từ $80$ tỉ đồng (2024) lên $100$ tỉ đồng (2025). Hỏi năm 2025 doanh thu tăng thêm bao nhiêu **%** so với năm 2024?',
    options: [
      { key: 'A', text: '$25\\%$' },
      { key: 'B', text: '$20\\%$' },
      { key: 'C', text: '$125\\%$' },
      { key: 'D', text: '$80\\%$' },
    ],
    answer: 'A', hintMd: 'Chia cho năm gốc **2024 ($80$)**, KHÔNG chia cho $100$!',
    solutionMd: '$\\dfrac{100 - 80}{80}\\times 100\\% = \\dfrac{20}{80}\\times 100\\% = \\mathbf{25\\%}$.',
  },
  {
    id: 'vd-lg-3', domain: 'logic_solieu', moduleTitle: 'LG-04 · Nguyên lí Dirichlet', difficulty: 'VAN_DUNG',
    promptMd: 'Trong hộp tối có $7$ bi đỏ, $5$ bi xanh và $4$ bi vàng. Cần lấy ngẫu nhiên ít nhất bao nhiêu viên bi để **chắc chắn** có ít nhất $3$ viên bi **cùng màu**?',
    options: [
      { key: 'A', text: '$7$ viên' },
      { key: 'B', text: '$6$ viên' },
      { key: 'C', text: '$9$ viên' },
      { key: 'D', text: '$10$ viên' },
    ],
    answer: 'A', hintMd: 'Trường hợp xấu nhất: mỗi màu mới chỉ có 2 viên ($2+2+2 = 6$).',
    solutionMd: 'Xấu nhất rút $2$ đỏ + $2$ xanh + $2$ vàng = $6$ viên. Viên thứ **$7$** chắc chắn tạo thành bộ $3$ viên cùng màu!',
  },
  {
    id: 'vd-lg-4', domain: 'logic_solieu', moduleTitle: 'LG-02 · Suy luận Bàn tròn', difficulty: 'VAN_DUNG_CAO',
    promptMd: '4 bạn An, Bình, Chi, Dũng ngồi quanh bàn tròn 4 ghế đối diện từng đôi. Biết An ngồi đối diện Chi, và Bình ngồi ngay bên tay phải của An. Vậy Dũng ngồi ở vị trí nào so với An?',
    options: [
      { key: 'A', text: 'Ngay bên tay trái của An (và đối diện Bình)' },
      { key: 'B', text: 'Đối diện An' },
      { key: 'C', text: 'Ngay bên tay phải của An' },
      { key: 'D', text: 'Không xác định được' },
    ],
    answer: 'A', hintMd: 'Trên bàn 4 ghế, đối diện An là Chi → 2 ghế còn lại là trái và phải An.',
    solutionMd: 'Đối diện An là Chi, phải An là Bình → ghế còn lại là **bên trái An** (và đối diện Bình) thuộc về **Dũng**.',
  },

  // 5. Vật lí Thực nghiệm (4)
  {
    id: 'vd-ly-1', domain: 'vat_li', moduleTitle: 'VL-01 · Giao thoa Young', difficulty: 'THONG_HIEU',
    promptMd: 'Trong thí nghiệm Young về giao thoa ánh sáng, nếu tăng khoảng cách $D$ từ hai khe đến màn lên gấp đôi và giữ nguyên $\\lambda, a$ thì khoảng vân $i$ thay đổi thế nào?',
    options: [
      { key: 'A', text: 'Tăng gấp $2$ lần' },
      { key: 'B', text: 'Giảm đi $2$ lần' },
      { key: 'C', text: 'Tăng $4$ lần' },
      { key: 'D', text: 'Không đổi' },
    ],
    answer: 'A', hintMd: 'Công thức $i = \\lambda D / a$.',
    solutionMd: '$i$ tỉ lệ thuận với $D$ nên $D$ tăng $2$ lần $\\implies i$ **tăng gấp $2$ lần**.',
  },
  {
    id: 'vd-ly-2', domain: 'vat_li', moduleTitle: 'VL-02 · Khí lí tưởng', difficulty: 'VAN_DUNG',
    promptMd: 'Nén đẳng nhiệt một khối khí lí tưởng sao cho thể tích giảm từ $9\\text{ lít}$ xuống $3\\text{ lít}$, áp suất tăng thêm $4\\text{ atm}$. Áp suất ban đầu $p_1$ của khối khí bằng:',
    options: [
      { key: 'A', text: '$2\\text{ atm}$' },
      { key: 'B', text: '$4\\text{ atm}$' },
      { key: 'C', text: '$6\\text{ atm}$' },
      { key: 'D', text: '$1{,}5\\text{ atm}$' },
    ],
    answer: 'A', hintMd: '$V$ giảm 3 lần $\\implies p_2 = 3p_1$; mà $p_2 - p_1 = 4$.',
    solutionMd: '$p_2 = 3p_1 \\implies 3p_1 - p_1 = 4 \\Leftrightarrow 2p_1 = 4 \\Leftrightarrow p_1 = \\mathbf{2\\text{ atm}}$.',
  },
  {
    id: 'vd-ly-3', domain: 'vat_li', moduleTitle: 'VL-03 · Truyền tải điện', difficulty: 'VAN_DUNG',
    promptMd: 'Để giảm công suất hao phí tỏa nhiệt trên đường dây truyền tải điện đi $16$ lần (với cùng công suất phát và dây dẫn), cần dùng máy tăng áp nâng điện áp truyền tải lên:',
    options: [
      { key: 'A', text: '$4$ lần' },
      { key: 'B', text: '$16$ lần' },
      { key: 'C', text: '$8$ lần' },
      { key: 'D', text: '$2$ lần' },
    ],
    answer: 'A', hintMd: '$\\Delta P = P^2 R / U^2$.',
    solutionMd: '$\\Delta P$ tỉ lệ nghịch $U^2 \\implies$ muốn giảm $16$ lần thì tăng $U$ lên $\\sqrt{16} = \\mathbf{4}$ lần!',
  },
  {
    id: 'vd-ly-4', domain: 'vat_li', moduleTitle: 'VL-04 · Phóng xạ', difficulty: 'VAN_DUNG',
    promptMd: 'Một đồng vị phóng xạ có chu kì bán rã $T = 10$ ngày. Sau $30$ ngày, phần trăm số hạt nhân ban đầu **đã bị phân rã** bằng:',
    options: [
      { key: 'A', text: '$87{,}5\\%$' },
      { key: 'B', text: '$12{,}5\\%$' },
      { key: 'C', text: '$75\\%$' },
      { key: 'D', text: '$25\\%$' },
    ],
    answer: 'A', hintMd: '$30$ ngày $= 3T \\implies$ còn lại $1/8 = 12{,}5\\%$; đã phân rã $= 1 - 12{,}5\\%$.',
    solutionMd: 'Đề hỏi lượng **đã phân rã**: $1 - 2^{-3} = 7/8 = \\mathbf{87{,}5\\%}$ (cẩn thận bẫy $12{,}5\\%$ là lượng còn lại!).',
  },

  // 6. Hóa học Thực nghiệm (4)
  {
    id: 'vd-hh-1', domain: 'hoa_hoc', moduleTitle: 'HH-01 · Cân bằng Hóa học', difficulty: 'THONG_HIEU',
    promptMd: 'Cho cân bằng tổng hợp ammonia: $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)\\;(\\Delta_r H^\\circ = -92\\text{ kJ})$. Yếu tố nào KHÔNG làm chuyển dịch cân bằng?',
    options: [
      { key: 'A', text: 'Thêm chất xúc tác bột sắt ($\\text{Fe}$)' },
      { key: 'B', text: 'Tăng áp suất chung của hệ' },
      { key: 'C', text: 'Hạ nhiệt độ của hệ' },
      { key: 'D', text: 'Hóa lỏng tách bớt khí $\\text{NH}_3$' },
    ],
    answer: 'A', hintMd: 'Chất xúc tác chỉ giúp hệ nhanh đạt trạng thái cân bằng hơn.',
    solutionMd: '**Chất xúc tác** tăng tốc độ phản ứng thuận và nghịch như nhau nên **không làm chuyển dịch cân bằng**!',
  },
  {
    id: 'vd-hh-2', domain: 'hoa_hoc', moduleTitle: 'HH-02 · Pin Galvani', difficulty: 'VAN_DUNG',
    promptMd: 'Trong pin Galvani $\\text{Zn–Cu}$ ($E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0{,}76\\text{ V};\\; E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}34\\text{ V}$), dòng electron di chuyển ở mạch ngoài theo chiều nào?',
    options: [
      { key: 'A', text: 'Từ cực âm (anode $\\text{Zn}$) sang cực dương (cathode $\\text{Cu}$)' },
      { key: 'B', text: 'Từ cực đồng sang cực kẽm' },
      { key: 'C', text: 'Đi qua cầu muối từ $\\text{Cu}$ sang $\\text{Zn}$' },
      { key: 'D', text: 'Không có dòng electron' },
    ],
    answer: 'A', hintMd: 'Kim loại mạnh hơn ($\\text{Zn}$) bị oxi hóa nhường electron ở anode.',
    solutionMd: '$\\text{Zn} \\to \\text{Zn}^{2+} + 2e$ tại cực âm $\\implies$ electron đi theo dây dẫn ngoài **từ $\\text{Zn}$ sang $\\text{Cu}$**.',
  },
  {
    id: 'vd-hh-3', domain: 'hoa_hoc', moduleTitle: 'HH-03 · Phổ IR & MS', difficulty: 'VAN_DUNG',
    promptMd: 'Hợp chất hữu cơ $Y$ có peak ion phân tử $M^+$ trên phổ MS bằng $74$, không có peak hấp thụ ở vùng $3200$–$3600\\text{ cm}^{-1}$ nhưng có peak mạnh ở $1740\\text{ cm}^{-1}$ trên phổ IR. $Y$ có thể là:',
    options: [
      { key: 'A', text: 'Methyl acetate ($\\text{CH}_3\\text{COOCH}_3$)' },
      { key: 'B', text: 'Propanoic acid ($\\text{C}_2\\text{H}_5\\text{COOH}$)' },
      { key: 'C', text: 'Butan-1-ol ($\\text{C}_4\\text{H}_9\\text{OH}$)' },
      { key: 'D', text: 'Ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)' },
    ],
    answer: 'A', hintMd: 'Không có $-\\text{OH}$ (loại acid và alcohol), có $\\text{C=O}$ ester ($1740$) và $M = 74$.',
    solutionMd: 'Chỉ **Methyl acetate ($\\text{C}_3\\text{H}_6\\text{O}_2, M = 74$)** là ester không có nhóm $-\\text{OH}$ nhưng có nhóm $\\text{C=O}$!',
  },
  {
    id: 'vd-hh-4', domain: 'hoa_hoc', moduleTitle: 'HH-04 · Hóa Môi trường', difficulty: 'THONG_HIEU',
    promptMd: 'Hai tác nhân khí thải công nghiệp chủ yếu gây ra hiện tượng **mưa acid** ($\\text{pH} < 5{,}6$) là:',
    options: [
      { key: 'A', text: '$\\text{SO}_2$ và các oxide của nitrogen ($\\text{NO}_x$)' },
      { key: 'B', text: '$\\text{O}_2$ và $\\text{N}_2$' },
      { key: 'C', text: '$\\text{CH}_4$ và $\\text{H}_2$' },
      { key: 'D', text: '$\\text{He}$ và $\\text{Ar}$' },
    ],
    answer: 'A', hintMd: 'Tạo thành $\\text{H}_2\\text{SO}_4$ và $\\text{HNO}_3$ trong nước mưa.',
    solutionMd: '**$\\text{SO}_2$ và $\\text{NO}_x$** phản ứng với hơi nước và oxygen trong khí quyển tạo mưa acid.',
  },

  // 7. Sinh học Thực nghiệm (4)
  {
    id: 'vd-sh-1', domain: 'sinh_hoc', moduleTitle: 'SH-01 · Operon Lac', difficulty: 'VAN_DUNG',
    promptMd: 'Thành phần nào sau đây **KHÔNG** nằm trong cấu trúc của một Operon Lac ở vi khuẩn *E. coli*?',
    options: [
      { key: 'A', text: 'Gen điều hòa $R$ (lacI)' },
      { key: 'B', text: 'Vùng khởi động $P$' },
      { key: 'C', text: 'Vùng vận hành $O$' },
      { key: 'D', text: 'Nhóm gen cấu trúc $Z, Y, A$' },
    ],
    answer: 'A', hintMd: 'Gen điều hòa nằm phía trước nhưng tách biệt khỏi Operon Lac.',
    solutionMd: 'Operon Lac chỉ gồm $P, O, Z, Y, A$; **gen điều hòa $R$** nằm ngoài Operon nhưng kiểm soát hoạt động của Operon!',
  },
  {
    id: 'vd-sh-2', domain: 'sinh_hoc', moduleTitle: 'SH-02 · Quang hợp CAM', difficulty: 'THONG_HIEU',
    promptMd: 'Đặc điểm thích nghi độc đáo giúp thực vật CAM (xương rồng, dứa) sống tốt ở vùng khô hạn là:',
    options: [
      { key: 'A', text: 'Đóng khí khổng ban ngày để chống mất nước, mở khí khổng ban đêm để lấy $\\text{CO}_2$' },
      { key: 'B', text: 'Không cần ánh sáng Mặt Trời để tổng hợp đường' },
      { key: 'C', text: 'Chỉ hấp thụ nước qua hoa' },
      { key: 'D', text: 'Không có lục lạp trong tế bào' },
    ],
    answer: 'A', hintMd: 'Tách biệt thời gian cố định $\\text{CO}_2$ (ban đêm) và chu trình Calvin (ban ngày).',
    solutionMd: 'Thực vật CAM mở khí khổng vào **ban đêm** (khi trời mát ít bay hơi nước) để dự trữ $\\text{CO}_2$ dưới dạng acid malic.',
  },
  {
    id: 'vd-sh-3', domain: 'sinh_hoc', moduleTitle: 'SH-03 · Hardy–Weinberg', difficulty: 'VAN_DUNG',
    promptMd: 'Quần thể cân bằng Hardy–Weinberg có tần số kiểu hình lặn ($aa$) chiếm $4\\%$. Tỉ lệ cá thể có kiểu gen dị hợp $Aa$ trong quần thể là:',
    options: [
      { key: 'A', text: '$32\\%$' },
      { key: 'B', text: '$64\\%$' },
      { key: 'C', text: '$16\\%$' },
      { key: 'D', text: '$48\\%$' },
    ],
    answer: 'A', hintMd: '$q = \\sqrt{0{,}04} = 0{,}2 \\implies p = 0{,}8 \\implies 2pq = ?$',
    solutionMd: '$2pq = 2\\cdot 0{,}8\\cdot 0{,}2 = 0{,}32 = \\mathbf{32\\%}$.',
  },
  {
    id: 'vd-sh-4', domain: 'sinh_hoc', moduleTitle: 'SH-04 · Khuếch đại Sinh học', difficulty: 'VAN_DUNG',
    promptMd: 'Khi một vùng biển bị ô nhiễm kim loại nặng thủy ngân khó phân hủy, nhóm sinh vật nào trong chuỗi thức ăn *Thực vật phù du → Tôm → Cá trích → Cá ngừ đại dương* có nồng độ thủy ngân tích lũy trên mỗi kg cơ thể CAO NHẤT?',
    options: [
      { key: 'A', text: 'Cá ngừ đại dương (sinh vật tiêu thụ bậc cao nhất)' },
      { key: 'B', text: 'Thực vật phù du' },
      { key: 'C', text: 'Tôm' },
      { key: 'D', text: 'Tất cả bằng nhau' },
    ],
    answer: 'A', hintMd: 'Hiện tượng khuếch đại sinh học (Biomagnification).',
    solutionMd: 'Độc tố không phân hủy bị dồn tích qua mỗi bậc dinh dưỡng nên cao nhất ở **cá ngừ đại dương**!',
  },

  // 8. Sử · Địa · Kinh tế & Pháp luật (4)
  {
    id: 'vd-xh-1', domain: 'su_dia_ktpl', moduleTitle: 'XH-01 · Tư liệu Lịch sử', difficulty: 'THONG_HIEU',
    promptMd: 'Điểm khác biệt căn bản về trọng tâm giữa công cuộc Đổi mới của Việt Nam (từ 1986) và công cuộc Cải tổ của Liên Xô (1985–1991) là:',
    options: [
      { key: 'A', text: 'Việt Nam lấy đổi mới kinh tế làm trọng tâm gắn với giữ vững ổn định chính trị' },
      { key: 'B', text: 'Việt Nam xóa bỏ hoàn toàn kinh tế nhà nước ngay lập tức' },
      { key: 'C', text: 'Việt Nam đóng cửa không tham gia các tổ chức quốc tế' },
      { key: 'D', text: 'Cả hai đều thực hiện đa nguyên đa đảng ngay từ đầu' },
    ],
    answer: 'A', hintMd: 'Bài học sống còn giúp Việt Nam vượt khủng hoảng thành công.',
    solutionMd: 'Việt Nam ưu tiên **đổi mới kinh tế làm trọng tâm**, ổn định chính trị để mở đường cho phát triển bền vững.',
  },
  {
    id: 'vd-xh-2', domain: 'su_dia_ktpl', moduleTitle: 'XH-02 · Địa lí Số liệu', difficulty: 'VAN_DUNG',
    promptMd: 'Khi khối khí ẩm từ biển vượt qua dãy núi cao $2000\\text{ m}$ (sườn đón gió chân núi $0\\text{ m}$ có nhiệt độ $27^\\circ\\text{C}$), nhiệt độ tại chân núi sườn khuất gió ($0\\text{ m}$) chịu hiệu ứng Phơn bằng bao nhiêu?',
    options: [
      { key: 'A', text: '$35^\\circ\\text{C}$' },
      { key: 'B', text: '$27^\\circ\\text{C}$' },
      { key: 'C', text: '$15^\\circ\\text{C}$' },
      { key: 'D', text: '$31^\\circ\\text{C}$' },
    ],
    answer: 'A', hintMd: 'Mẹo Phơn: cứ $1000\\text{ m}$ chiều cao dãy núi thì sườn khuất gió nóng hơn $+4^\\circ\\text{C}$!',
    solutionMd: 'Đỉnh núi: $27 - 20\\cdot 0{,}6 = 15^\\circ\\text{C}$; xuống chân khuất gió: $15 + 20\\cdot 1{,}0 = \\mathbf{35^\\circ\\text{C}}$!',
  },
  {
    id: 'vd-xh-3', domain: 'su_dia_ktpl', moduleTitle: 'XH-03 · Kinh tế học Vĩ mô', difficulty: 'VAN_DUNG',
    promptMd: 'Một người gửi tiết kiệm kì hạn $1$ năm với lãi suất danh nghĩa $6{,}5\\%$/năm. Nếu tỉ lệ lạm phát (CPI) trong năm đó là $4{,}0\\%$, thì lãi suất thực dương người đó nhận được xấp xỉ:',
    options: [
      { key: 'A', text: '$2{,}5\\%$/năm' },
      { key: 'B', text: '$10{,}5\\%$/năm' },
      { key: 'C', text: '$6{,}5\\%$/năm' },
      { key: 'D', text: '$-2{,}5\\%$/năm' },
    ],
    answer: 'A', hintMd: 'Phương trình Fisher: $r_{\\text{thực}} \\approx r_{\\text{danh nghĩa}} - \\pi$.',
    solutionMd: '$r_{\\text{thực}} \\approx 6{,}5\\% - 4{,}0\\% = \\mathbf{2{,}5\\%}$/năm.',
  },
  {
    id: 'vd-xh-4', domain: 'su_dia_ktpl', moduleTitle: 'XH-04 · Pháp luật & Thuế', difficulty: 'THONG_HIEU',
    promptMd: 'Loại thuế nào sau đây là **thuế gián thu** (được cộng vào giá bán hàng hóa, dịch vụ và người tiêu dùng cuối cùng là người chịu thuế)?',
    options: [
      { key: 'A', text: 'Thuế giá trị gia tăng (VAT / GTGT)' },
      { key: 'B', text: 'Thuế thu nhập cá nhân (TNCN)' },
      { key: 'C', text: 'Thuế thu nhập doanh nghiệp (TNDN)' },
      { key: 'D', text: 'Thuế sử dụng đất phi nông nghiệp' },
    ],
    answer: 'A', hintMd: 'Loại thuế $8\\%$ hoặc $10\\%$ in ngay trên hóa đơn siêu thị/nhà hàng.',
    solutionMd: '**Thuế GTGT (VAT)** là thuế gián thu tiêu biểu nhất (TNCN và TNDN là thuế trực thu).',
  },
]
