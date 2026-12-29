export type VactExamIndex = 0 | 1 | 2 | 3 | 4

export interface VactFull120Meta {
  examIdx: VactExamIndex
  id: string
  slug: string
  title: string
  shortBadge: string
  subtitle: string
  tags: string[]
}

export const VACT_FULL_120_META: VactFull120Meta[] = [
  {
    examIdx: 0,
    id: 'exam-vact-full-120-de-1',
    slug: 'vact-full-120-de-1',
    title: 'Đề thi thử ĐGNL ĐHQG-HCM (V-ACT) Chuẩn Cấu Trúc Mới — Đề Full 01 (120 câu)',
    shortBadge: 'Đề Full 01 · Đợt 1 Mẫu Chuẩn',
    subtitle:
      'Đảo nhiệt đô thị · Sponge Cities · Toán Kinh tế & Oxyz · Sóng cơ · Động học Hóa · CM Tháng Tám · ĐBSCL · Cung–Cầu',
    tags: ['ĐHQG-HCM V-ACT', 'Full 120 Câu · 150 Phút', 'Đề 01 · Chuẩn Đợt 1'],
  },
  {
    examIdx: 1,
    id: 'exam-vact-full-120-de-2',
    slug: 'vact-full-120-de-2',
    title: 'Đề thi thử ĐGNL ĐHQG-HCM (V-ACT) Chuẩn Cấu Trúc Mới — Đề Full 02 (120 câu)',
    shortBadge: 'Đề Full 02 · Carbon Xanh & C4',
    subtitle:
      'Rừng ngập mặn Cần Giờ · Mycorrhizal Network · Khí lí tưởng · Cân bằng Haber · Quang hợp C3/C4 · Điện Biên Phủ · Tín chỉ Carbon',
    tags: ['ĐHQG-HCM V-ACT', 'Full 120 Câu · 150 Phút', 'Đề 02 · Thực chiến'],
  },
  {
    examIdx: 2,
    id: 'exam-vact-full-120-de-3',
    slug: 'vact-full-120-de-3',
    title: 'Đề thi thử ĐGNL ĐHQG-HCM (V-ACT) Chuẩn Cấu Trúc Mới — Đề Full 03 (120 câu)',
    shortBadge: 'Đề Full 03 · AI RAG & Hardy-Weinberg',
    subtitle:
      'AI tạo sinh & RAG · Brine Mining · Cảm ứng Faraday · Pin Galvani · Di truyền Hardy-Weinberg · Đổi mới 1986 · Năng lượng sạch',
    tags: ['ĐHQG-HCM V-ACT', 'Full 120 Câu · 150 Phút', 'Đề 03 · Đợt 2 Nâng cao'],
  },
  {
    examIdx: 3,
    id: 'exam-vact-full-120-de-4',
    slug: 'vact-full-120-de-4',
    title: 'Đề thi thử ĐGNL ĐHQG-HCM (V-ACT) Chuẩn Cấu Trúc Mới — Đề Full 04 (120 câu)',
    shortBadge: 'Đề Full 04 · Tuần Hoàn Pin & Hạt Nhân',
    subtitle:
      'Tuần hoàn Pin Lithium · Citizen Science · Phóng xạ I-131 · Chuẩn độ Acid–Base · Lưới thức ăn · ASEAN · Lạm phát & Lãi suất thực',
    tags: ['ĐHQG-HCM V-ACT', 'Full 120 Câu · 150 Phút', 'Đề 04 · Toàn diện'],
  },
  {
    examIdx: 4,
    id: 'exam-vact-full-120-de-5',
    slug: 'vact-full-120-de-5',
    title: 'Đề thi thử ĐGNL ĐHQG-HCM (V-ACT) Chuẩn Cấu Trúc Mới — Đề Full 05 (120 câu)',
    shortBadge: 'Đề Full 05 · Bứt Phá 1000+ Điểm',
    subtitle:
      'Nhịp sinh học Circadian · Mass Timber CLT · Nhiệt lượng kế · Phổ IR/MS Ester · Operon Lac · Xuân 1975 · Kinh tế biển & EVFTA',
    tags: ['ĐHQG-HCM V-ACT', 'Full 120 Câu · 150 Phút', 'Đề 05 · Chinh phục 1000+'],
  },
]
