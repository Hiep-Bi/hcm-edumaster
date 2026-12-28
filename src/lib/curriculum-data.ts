import type { ExamPreset, Grade, SubjectDefinition } from '@/types/domain'

export const GRADES: Grade[] = [6, 7, 8, 9, 10, 11, 12]

export const SUBJECT_CATALOG: SubjectDefinition[] = [
  // ==================== THCS (Lớp 6 - 9) ====================
  {
    id: 'sub-toan-thcs',
    code: 'TOAN_THCS',
    name: 'Toán học THCS',
    shortName: 'Toán',
    level: 'THCS',
    grades: [6, 7, 8, 9],
    hasSubDisciplines: false,
    accentColor: '#2563eb',
    tagline: 'Đại số thực tế · Parabol & Viète · 7 mô hình Hình học 9 TP.HCM',
    sampleChapters: [
      {
        chapterNumber: 6,
        titleKntt: 'Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn',
        titleCtst: 'Hàm số y = ax² (a ≠ 0) và Phương trình bậc hai một ẩn',
        ctstRef: 'Chương 6 · CTST Tập 2',
        examWeightNote: 'Chắc chắn ra Bài 1 (1.5đ) & Bài 2 (1.0đ) TS 10 TP.HCM',
        featuredTrick: 'Mẹo thử nhanh nghiệm Viète & bẫy dấu biểu thức không đối xứng',
      },
      {
        chapterNumber: 7,
        titleKntt: 'Tần số và tần số tương đối · Xác suất biến cố',
        titleCtst: 'Một số yếu tố thống kê và xác suất',
        ctstRef: 'Chương 7 & 8 · CTST Tập 2',
        examWeightNote: 'Bài 3 Toán thực tế Xác suất–Thống kê (1.0đ) TS 10 TP.HCM',
        featuredTrick: 'Đếm không gian mẫu bằng sơ đồ cây trong 30 giây',
      },
      {
        chapterNumber: 9,
        titleKntt: 'Đường tròn ngoại tiếp và đường tròn nội tiếp',
        titleCtst: 'Đường tròn ngoại tiếp – Tứ giác nội tiếp',
        ctstRef: 'Chương 9 · CTST Tập 2',
        examWeightNote: 'Trọng tâm Bài 7 Hình học phẳng (3.0đ) TS 10 TP.HCM',
        featuredTrick: '7 mô hình Tứ giác nội tiếp & điểm cố định hay ra tại TP.HCM',
      },
    ],
  },
  {
    id: 'sub-van-thcs',
    code: 'NGU_VAN_THCS',
    name: 'Ngữ văn THCS',
    shortName: 'Ngữ văn',
    level: 'THCS',
    grades: [6, 7, 8, 9],
    hasSubDisciplines: false,
    accentColor: '#e11d48',
    tagline: 'Đọc hiểu ngữ liệu ngoài SGK ≤ 1300 chữ · NLXH vấn đề cần giải quyết',
    sampleChapters: [
      {
        chapterNumber: 1,
        titleKntt: 'Thế giới kì ảo & Đọc hiểu Văn bản văn học ngoài SGK',
        titleCtst: 'Thương nhớ quê hương · Đọc hiểu Truyện & Thơ hiện đại',
        ctstRef: 'Bài 1–4 · CTST Tập 1',
        examWeightNote: 'Phần 1 TS 10 TP.HCM: Đọc hiểu VBVH (3đ) + Đoạn 200 chữ (2đ)',
        featuredTrick: 'Công thức 4 bước phân tích chi tiết nghệ thuật ăn trọn 2.0đ đoạn văn',
      },
      {
        chapterNumber: 2,
        titleKntt: 'Viết bài văn Nghị luận về một vấn đề cần giải quyết',
        titleCtst: 'Nghị luận xã hội · Giải quyết vấn đề đời sống giới trẻ',
        ctstRef: 'Bài 6–8 · CTST Tập 2',
        examWeightNote: 'Phần 2 TS 10 TP.HCM: Đọc hiểu VBNL/TT (1đ) + Bài văn NLXH (4đ)',
        featuredTrick: 'Khung P-A-S-R viết NLXH sắc bén, dẫn chứng đời sống TP.HCM',
      },
    ],
  },
  {
    id: 'sub-khtn',
    code: 'KHTN',
    name: 'Khoa học tự nhiên (Lí · Hóa · Sinh)',
    shortName: 'KHTN',
    level: 'THCS',
    grades: [6, 7, 8, 9],
    hasSubDisciplines: true,
    subDisciplines: ['VAT_LI', 'HOA_HOC', 'SINH_HOC'],
    accentColor: '#0d9488',
    tagline: 'Tích hợp 3 phân môn chuẩn Công văn 7991 · Bấm lọc nhanh Lí / Hóa / Sinh',
    sampleChapters: [
      {
        chapterNumber: 1,
        subDiscipline: 'VAT_LI',
        titleKntt: 'Năng lượng cơ học · Quang học · Điện từ học',
        titleCtst: 'Năng lượng cơ học · Khúc xạ ánh sáng · Mạch điện',
        ctstRef: 'Chủ đề 1–4 · CTST KHTN 9',
        examWeightNote: 'Chiếm ~35% đề kiểm tra định kỳ KHTN chuẩn CV 7991',
        featuredTrick: 'Đọc nhanh ảnh qua thấu kính hội tụ & mạch nối tiếp/song song trong 10 giây',
      },
      {
        chapterNumber: 2,
        subDiscipline: 'HOA_HOC',
        titleKntt: 'Kim loại · Hợp chất hữu cơ · Alkane – Alkene – Ethylic alcohol',
        titleCtst: 'Dãy hoạt động hóa học · Hydrocarbon & Dẫn xuất',
        ctstRef: 'Chủ đề 6–9 · CTST KHTN 9',
        examWeightNote: 'Chiếm ~35% đề KHTN · Bắt buộc dùng danh pháp IUPAC tiếng Anh',
        featuredTrick: 'Đọc tên IUPAC + bảo toàn khối lượng không cần lập hệ phương trình',
      },
      {
        chapterNumber: 3,
        subDiscipline: 'SINH_HOC',
        titleKntt: 'Di truyền học Mendel · DNA, RNA và Đột biến',
        titleCtst: 'Di truyền học · Cơ sở phân tử của hiện tượng di truyền',
        ctstRef: 'Chủ đề 11–12 · CTST KHTN 9',
        examWeightNote: 'Chiếm ~30% đề KHTN · Hay ra Phần II Đúng/Sai',
        featuredTrick: 'Nhìn tỉ lệ kiểu hình F2 đọc ngay kiểu gen P trong 5 giây',
      },
    ],
  },

  // ==================== THPT (Lớp 10 - 12) ====================
  {
    id: 'sub-toan-thpt',
    code: 'TOAN_THPT',
    name: 'Toán học THPT',
    shortName: 'Toán',
    level: 'THPT',
    grades: [10, 11, 12],
    hasSubDisciplines: false,
    accentColor: '#2563eb',
    tagline: 'Khảo sát hàm số · Xác suất có điều kiện Bayes · Oxyz thực tế · V-ACT',
    sampleChapters: [
      {
        chapterNumber: 1,
        titleKntt: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số',
        titleCtst: 'Ứng dụng đạo hàm để khảo sát hàm số',
        ctstRef: 'Chương 1 · CTST Toán 12 Tập 1',
        examWeightNote: 'Trọng tâm Phần I, II, III đề TN THPT 2027 (~3.0đ)',
        featuredTrick: 'Ghép trục tìm cực trị hàm hợp trong 45 giây (so với 5 phút đạo hàm tay)',
      },
      {
        chapterNumber: 6,
        titleKntt: 'Xác suất có điều kiện & Công thức Bayes',
        titleCtst: 'Xác suất có điều kiện · Công thức xác suất toàn phần',
        ctstRef: 'Chương 6 · CTST Toán 12 Tập 2',
        examWeightNote: 'Mảng mới GDPT 2018 · Chắc chắn xuất hiện ở Phần II & III THPT 2027',
        featuredTrick: 'Sơ đồ cây Bayes 2 nhánh tránh 100% bẫy đảo điều kiện P(A|B) vs P(B|A)',
      },
    ],
  },
  {
    id: 'sub-van-thpt',
    code: 'NGU_VAN_THPT',
    name: 'Ngữ văn THPT',
    shortName: 'Ngữ văn',
    level: 'THPT',
    grades: [10, 11, 12],
    hasSubDisciplines: false,
    accentColor: '#e11d48',
    tagline: 'Đọc hiểu 4đ · Đoạn 200 chữ + Bài 600 chữ · AI Chấm Rubric band 8.5–9.5',
    sampleChapters: [
      {
        chapterNumber: 1,
        titleKntt: 'Khả năng lớn lao của tiểu thuyết & Thơ trữ tình hiện đại',
        titleCtst: 'Những sắc điệu thi ca · Đọc hiểu ngữ liệu ngoài SGK',
        ctstRef: 'Bài 1–5 · CTST Ngữ văn 12',
        examWeightNote: 'TN THPT 2027: Đọc hiểu (4đ) + Viết đoạn 200 chữ (2đ) + Bài 600 chữ (4đ)',
        featuredTrick: 'Công thức triển khai luận điểm so sánh hai ngữ liệu không bị kể lể',
      },
    ],
  },
  {
    id: 'sub-ly-thpt',
    code: 'VAT_LI_THPT',
    name: 'Vật lí THPT',
    shortName: 'Vật lí',
    level: 'THPT',
    grades: [10, 11, 12],
    hasSubDisciplines: false,
    accentColor: '#7c3aed',
    tagline: 'Vật lí nhiệt · Khí lí tưởng · Từ trường · Hạt nhân (Đề 50 phút THPT 2027)',
    sampleChapters: [
      {
        chapterNumber: 1,
        titleKntt: 'Vật lí nhiệt & Khí lí tưởng',
        titleCtst: 'Vật lí nhiệt · Khí lí tưởng',
        ctstRef: 'Chương 1–2 · CTST Vật lí 12',
        examWeightNote: 'Mảng kiến thức mới GDPT 2018 · Hay ra đồ thị p–V, p–T ở Phần II',
        featuredTrick: 'Đọc đồ thị đẳng quá trình p–V–T trong 3 giây bằng đường thẳng đi qua gốc O',
      },
    ],
  },
  {
    id: 'sub-hoa-thpt',
    code: 'HOA_HOC_THPT',
    name: 'Hóa học THPT',
    shortName: 'Hóa học',
    level: 'THPT',
    grades: [10, 11, 12],
    hasSubDisciplines: false,
    accentColor: '#059669',
    tagline: 'Ester – Lipid · Pin điện hóa · Phức chất · Danh pháp IUPAC phát âm chuẩn',
    sampleChapters: [
      {
        chapterNumber: 1,
        titleKntt: 'Ester – Lipid · Carbohydrate · Hợp chất chứa Nitrogen',
        titleCtst: 'Ester – Lipid · Carbohydrate · Amine – Amino acid – Peptide',
        ctstRef: 'Chương 1–3 · CTST Hóa học 12',
        examWeightNote: 'Trọng tâm hữu cơ TN THPT 2027 + đọc phổ hồng ngoại IR/MS',
        featuredTrick: 'Đọc nhanh phổ IR & MS xác định nhóm chức −OH, −COOH, −COO− trong 15 giây',
      },
    ],
  },
  {
    id: 'sub-sinh-thpt',
    code: 'SINH_HOC_THPT',
    name: 'Sinh học THPT',
    shortName: 'Sinh học',
    level: 'THPT',
    grades: [10, 11, 12],
    hasSubDisciplines: false,
    accentColor: '#d97706',
    tagline: 'Di truyền phân tử · Quy luật di truyền · Tiến hóa · Sinh thái học',
    sampleChapters: [
      {
        chapterNumber: 1,
        titleKntt: 'Di truyền phân tử và di truyền nhiễm sắc thể',
        titleCtst: 'Cơ sở phân tử của sự di truyền và biến dị',
        ctstRef: 'Chương 1–2 · CTST Sinh học 12',
        examWeightNote: 'Chiếm 40% câu hỏi vận dụng & Đúng/Sai trong đề TN THPT 2027',
        featuredTrick: 'Xác định nhanh quy luật phả hệ & xác suất sinh con mang bệnh trong 40 giây',
      },
    ],
  },
]

export function getSubjectsForGrade(grade: Grade): SubjectDefinition[] {
  return SUBJECT_CATALOG.filter((s) => s.grades.includes(grade))
}

export function getRecommendedPresetForGrade(grade: Grade): ExamPreset {
  if (grade === 9) return 'HCM_GRADE_10_2027'
  if (grade === 12) return 'THPT_2027'
  if (grade === 11) return 'VACT_HCM'
  return 'PERIODIC_7991'
}
