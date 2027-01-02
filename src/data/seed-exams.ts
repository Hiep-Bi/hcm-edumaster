import type { ExamDefinition } from '@/types/exam'
import { THPT_PROGRESSIVE_TF_POINTS } from '@/lib/exam-presets'
import { EXAM_TIENG_ANH_TS10_2027 } from './exam-tieng-anh-ts10'
import { EXAM_TOAN_LOP_5 } from './exam-toan-lop5'
import { GRADE_12_EXAMS_PACK } from './exams-grade12-pack'
import { GRADE_9_EXAMS_PACK } from './exams-grade9-pack'
import { MULTI_SUBJECT_EXAMS_PACK } from './exams-multisubject-pack'
import { PERIODIC_EXAMS_PACK } from './exams-periodic-pack'
import { INTERNET_REAL_EXAMS_PACK } from './exams-vact-internet-pack'
import { DIVERSE_THCS_PRIMARY_EXAMS } from './exams-diverse-thcs-primary'
import { DIVERSE_THPT_DGNL_EXAMS } from './exams-diverse-thpt-dgnl'
import { HCM_MERGED_EXAMS_2026_PACK } from './exams-hcm-merged-2026-pack'

const TF_RULE = {
  mode: 'PROGRESSIVE_TF' as const,
  pointsByCorrectCount: THPT_PROGRESSIVE_TF_POINTS,
}

export const SEED_EXAMS: ExamDefinition[] = [
  // =========================================================================
  // MỚI NHẤT · 15 ĐỀ SỞ GD-ĐT TP.HCM MỞ RỘNG (TP.HCM · BÌNH DƯƠNG · BR-VT) HK1/HK2 & TN THPT SỬ–ĐỊA QĐ 764
  // =========================================================================
  ...HCM_MERGED_EXAMS_2026_PACK,

  // =========================================================================
  // BỘ 24 ĐỀ ĐA MÔN & ĐỀ THẬT 2024–2026 (V-ACT · HSA · TSA · SỞ HCM · CHUYÊN TOÁN · TRẦN ĐẠI NGHĨA · LÝ–HÓA–SINH–VĂN–ANH–KHTN)
  // =========================================================================
  ...INTERNET_REAL_EXAMS_PACK,
  ...DIVERSE_THPT_DGNL_EXAMS,
  ...DIVERSE_THCS_PRIMARY_EXAMS,

  // =========================================================================
  // 0. TOÁN LỚP 5 CUỐI NĂM & ÔN KHẢO SÁT VÀO LỚP 6 TP.HCM (15 CÂU · 45 PHÚT)
  // =========================================================================
  EXAM_TOAN_LOP_5,

  // =========================================================================
  // 1. TOÁN TUYỂN SINH LỚP 10 TP.HCM 2027 (ĐỦ 7 BÀI TỰ LUẬN · 120 PHÚT)
  // =========================================================================
  {
    id: 'exam-toan-ts10-2027',
    slug: 'toan-ts10-hcm-2027',
    title: 'Đề thi thử Toán Tuyển sinh 10 TP.HCM 2027 (Đủ 7 bài)',
    preset: 'HCM_GRADE_10_2027',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    schoolYear: '2026-2027',
    durationMinutes: 120,
    totalScore: 10,
    hcmContextTags: ['Sở GD TP.HCM', 'Metro số 1', '7 Bài Tự Luận'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Bài 1–2 · Parabol & Viète', questionType: 'ESSAY', questionCount: 2, totalPoints: 2.5, scoringNote: '1.5đ Parabol + 1.0đ Viète' },
      { sectionIndex: 2, title: 'Bài 3–6 · Toán Thực Tế TP.HCM', questionType: 'ESSAY', questionCount: 4, totalPoints: 4.5, scoringNote: 'XSTK + Biểu thức x + Hình thực tế + Hệ PT' },
      { sectionIndex: 3, title: 'Bài 7 · Hình Học Phẳng (3 câu)', questionType: 'ESSAY', questionCount: 1, totalPoints: 3.0, scoringNote: 'Tứ giác nội tiếp + hệ thức + nâng cao' },
    ],
    questions: [
      {
        id: 'ts10-m-1',
        examId: 'exam-toan-ts10-2027',
        sectionIndex: 1,
        sectionLabel: 'Bài 1 · Hàm số Parabol (1,5đ)',
        questionOrder: 1,
        questionType: 'ESSAY',
        essayKind: 'STEM_STEP_BY_STEP',
        cognitiveLevel: 'BIET',
        topicTag: 'Parabol y = ax²',
        relatedLessonId: 'les-toan9-parabol-viete',
        promptMd:
          'Cho hàm số $y = \\frac{1}{2}x^2$ có đồ thị là $(P)$.\n\na) Vẽ đồ thị $(P)$ trên hệ trục tọa độ $Oxy$.\n\nb) Tìm tất cả các điểm $M$ thuộc $(P)$ có tung độ bằng $8$.',
        correctAnswer: {
          sampleAnswerMd:
            'a) Lập bảng 5 điểm $(-4;8), (-2;2), (0;0), (2;2), (4;8)$ và vẽ nhánh Parabol đối xứng qua $Oy$.\nb) Thay $y = 8 \\Rightarrow \\frac{1}{2}x^2 = 8 \\Leftrightarrow x^2 = 16 \\Leftrightarrow x = \\pm 4$.\nVậy có 2 điểm $M_1(4; 8)$ và $M_2(-4; 8)$.',
          allowHandwrittenImage: true,
        },
        maxScore: 1.5,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [
          { id: 'r1', label: 'Bảng giá trị & Đồ thị (P)', maxScore: 0.75, description: 'Đủ 5 điểm đối xứng, vẽ mượt qua gốc O.' },
          { id: 'r2', label: 'Tìm đủ 2 điểm M', maxScore: 0.75, description: 'Giải ra cả x = 4 và x = -4, kết luận tọa độ.' },
        ],
        solutionMd:
          'Thay $y = 8$ vào $y = \\frac{1}{2}x^2$: $x^2 = 16 \\Rightarrow x = 4$ hoặc $x = -4$.\nKết luận: $M_1(4; 8)$ và $M_2(-4; 8)$.',
        quickTipMd: 'Bẫy hay mất 0,25đ: chỉ lấy $x = 4$ mà quên nghiệm âm $x = -4$!',
      },
      {
        id: 'ts10-m-2',
        examId: 'exam-toan-ts10-2027',
        sectionIndex: 1,
        sectionLabel: 'Bài 2 · PT bậc hai & Viète (1,0đ)',
        questionOrder: 2,
        questionType: 'ESSAY',
        essayKind: 'STEM_STEP_BY_STEP',
        cognitiveLevel: 'HIEU',
        topicTag: 'Hệ thức Viète',
        relatedLessonId: 'les-toan9-parabol-viete',
        promptMd:
          'Cho phương trình $x^2 - 5x - 3 = 0$ có hai nghiệm phân biệt $x_1, x_2$.\nKhông giải phương trình, hãy tính giá trị biểu thức:\n$$A = x_1^2 + x_2^2 - x_1 x_2$$',
        correctAnswer: {
          sampleAnswerMd:
            'Ta có $a\\cdot c = 1\\cdot(-3) = -3 < 0$ nên phương trình luôn có 2 nghiệm phân biệt $x_1, x_2$.\nTheo định lí Viète: $S = x_1 + x_2 = 5$; $P = x_1 x_2 = -3$.\n$A = (x_1 + x_2)^2 - 3x_1 x_2 = 5^2 - 3(-3) = 25 + 9 = 34$.',
          allowHandwrittenImage: true,
        },
        maxScore: 1.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Điều kiện có nghiệm & Viète', maxScore: 0.5, description: 'Nêu ac < 0 (hoặc Δ > 0) và viết đúng S, P.' },
          { id: 'r2', label: 'Biến đổi & Tính giá trị A', maxScore: 0.5, description: 'Biến đổi đúng thành S² - 3P = 34.' },
        ],
        solutionMd:
          '$S = 5$, $P = -3$. Ta có $x_1^2 + x_2^2 - x_1x_2 = (x_1+x_2)^2 - 3x_1x_2 = 25 - 3(-3) = 34$.',
        quickTipMd: 'Nhớ nhanh: $x_1^2 + x_2^2 - x_1x_2 = S^2 - 3P$ (rất hay nhầm thành $S^2 - P$!).',
      },
      {
        id: 'ts10-m-3',
        examId: 'exam-toan-ts10-2027',
        sectionIndex: 2,
        sectionLabel: 'Bài 3 · Thực tế Xác suất – Thống kê (1,0đ)',
        questionOrder: 3,
        questionType: 'ESSAY',
        essayKind: 'STEM_STEP_BY_STEP',
        cognitiveLevel: 'HIEU',
        topicTag: 'Xác suất – Thống kê THCS',
        relatedLessonId: 'les-toan9-parabol-viete',
        promptMd:
          'Khảo sát phương tiện đến trường của $40$ học sinh lớp 9A tại Quận 1 (TP.HCM): $14$ em đi xe đạp điện, $10$ em đi xe buýt/Metro, $12$ em phụ huynh đưa đón, còn lại đi bộ.\n\na) Tính tần số tương đối của nhóm học sinh đi bộ.\n\nb) Chọn ngẫu nhiên $1$ học sinh lớp 9A. Tính xác suất em đó đi phương tiện công cộng (xe buýt/Metro) hoặc đi bộ.',
        correctAnswer: {
          sampleAnswerMd:
            'a) Số học sinh đi bộ: $40 - (14 + 10 + 12) = 4$ (em). Tần số tương đối: $\\frac{4}{40}\\cdot 100\\% = 10\\%$.\nb) Số kết quả thuận lợi: $10 + 4 = 14$. Xác suất $P = \\frac{14}{40} = \\frac{7}{20} = 0{,}35$.',
          allowHandwrittenImage: true,
        },
        maxScore: 1.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Tần số & tần số tương đối', maxScore: 0.5, description: 'Tìm ra 4 em và 10%.' },
          { id: 'r2', label: 'Tính xác suất rút gọn', maxScore: 0.5, description: 'P = 14/40 = 7/20 = 0.35.' },
        ],
        solutionMd: 'Số em đi bộ $= 4 \\Rightarrow f = 10\\%$. Xác suất $P = \\frac{10 + 4}{40} = 0{,}35$.',
      },
      {
        id: 'ts10-m-4',
        examId: 'exam-toan-ts10-2027',
        sectionIndex: 2,
        sectionLabel: 'Bài 4 · Biểu thức thực tế theo x (1,5đ)',
        questionOrder: 4,
        questionType: 'ESSAY',
        essayKind: 'STEM_STEP_BY_STEP',
        cognitiveLevel: 'HIEU',
        topicTag: 'Toán thực tế Đại số TP.HCM',
        relatedLessonId: 'les-toan9-hinhhoc-thucte',
        promptMd:
          'Tuyến **Metro số 1 (Bến Thành – Suối Tiên)** bán vé lượt không dùng tiền mặt với giá $12\\,000$ đồng/lượt, hoặc vé tháng học sinh trọn gói $150\\,000$ đồng/tháng.\n\na) Viết biểu thức $A$ (đồng) biểu thị tổng tiền đi vé lượt trong một tháng nếu bạn An đi $x$ lượt ($x \\in \\mathbb{N}^*$).\n\nb) Hỏi trong một tháng bạn An cần đi ít nhất bao nhiêu lượt để mua vé tháng học sinh tiết kiệm hơn mua vé lượt?',
        correctAnswer: {
          sampleAnswerMd:
            'a) $A = 12\\,000x$ (đồng).\nb) Để vé tháng tiết kiệm hơn: $12\\,000x > 150\\,000 \\Leftrightarrow x > 12{,}5$. Vì $x \\in \\mathbb{N}^*$ nên An cần đi ít nhất $13$ lượt/tháng.',
          allowHandwrittenImage: true,
        },
        maxScore: 1.5,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [
          { id: 'r1', label: 'Lập biểu thức A theo x', maxScore: 0.75, description: 'Viết đúng A = 12000x và đơn vị đồng.' },
          { id: 'r2', label: 'Giải BPT & làm tròn nguyên', maxScore: 0.75, description: 'x > 12.5 => ít nhất 13 lượt.' },
        ],
        solutionMd: '$A = 12\\,000x$. Giải $12\\,000x > 150\\,000 \\Rightarrow x > 12{,}5 \\Rightarrow x_{\\min} = 13$ lượt.',
        quickTipMd: 'Bẫy TP.HCM: quên điều kiện $x \\in \\mathbb{N}^*$ và kết luận $12{,}5$ lượt là mất ngay 0,25đ!',
      },
      {
        id: 'ts10-m-5',
        examId: 'exam-toan-ts10-2027',
        sectionIndex: 2,
        sectionLabel: 'Bài 5 · Hình học thực tế (1,0đ)',
        questionOrder: 5,
        questionType: 'ESSAY',
        essayKind: 'STEM_STEP_BY_STEP',
        cognitiveLevel: 'HIEU',
        topicTag: '7 Mô hình Hình học 9 TP.HCM',
        relatedLessonId: 'les-toan9-hinhhoc-thucte',
        promptMd:
          'Một ly nước hình trụ có bán kính đáy $R = 4\\text{ cm}$, đang chứa nước ở độ cao $10\\text{ cm}$. Người ta thả chìm hoàn toàn $3$ viên đá hình cầu giống nhau có bán kính $r = 2\\text{ cm}$ vào ly (nước không tràn).\n\nTính chiều cao mực nước dâng thêm (làm tròn đến chữ số thập phân thứ nhất, lấy $\\pi \\approx 3{,}14$).',
        correctAnswer: {
          sampleAnswerMd:
            'Thể tích $3$ viên đá cầu: $V = 3 \\cdot \\frac{4}{3}\\pi r^3 = 4\\pi \\cdot 2^3 = 32\\pi\\text{ (cm}^3\\text{)}$.\nChiều cao nước dâng thêm: $\\Delta h = \\frac{V}{\\pi R^2} = \\frac{32\\pi}{\\pi \\cdot 4^2} = \\frac{32}{16} = 2{,}0\\text{ cm}$.',
          allowHandwrittenImage: true,
        },
        maxScore: 1.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Công thức thể tích 3 hình cầu', maxScore: 0.5, description: 'V = 3 × (4/3)πr³ = 32π cm³.' },
          { id: 'r2', label: 'Tính chiều cao nước dâng Δh', maxScore: 0.5, description: 'Δh = 32π / (16π) = 2.0 cm (có đơn vị).' },
        ],
        solutionMd: 'Triệt tiêu $\\pi$ trước khi bấm máy: $\\Delta h = \\frac{3 \\cdot \\frac{4}{3}\\pi \\cdot 2^3}{\\pi \\cdot 4^2} = 2{,}0\\text{ cm}$.',
        quickTipMd: 'Mẹo 15 giây: Đừng nhân $\\pi = 3{,}14$ sớm! Giữ nguyên $\\pi$ để rút gọn tử và mẫu ra tròn $2{,}0\\text{ cm}$!',
      },
      {
        id: 'ts10-m-6',
        examId: 'exam-toan-ts10-2027',
        sectionIndex: 2,
        sectionLabel: 'Bài 6 · Hệ phương trình thực tế (1,0đ)',
        questionOrder: 6,
        questionType: 'ESSAY',
        essayKind: 'STEM_STEP_BY_STEP',
        cognitiveLevel: 'VAN_DUNG',
        topicTag: 'Hệ phương trình thực tế',
        relatedLessonId: 'les-toan9-hinhhoc-thucte',
        promptMd:
          'Tại một nhà sách ở đường Nguyễn Văn Bình (TP.HCM), tổng giá niêm yết của $1$ bộ SGK Toán 9 và $1$ cuốn Sổ tay công thức là $120\\,000$ đồng. Dịp khai giảng, SGK giảm $10\\%$ và Sổ tay giảm $20\\%$ nên bạn Minh chỉ phải trả $104\\,000$ đồng.\n\nTính giá niêm yết ban đầu của mỗi loại.',
        correctAnswer: {
          sampleAnswerMd:
            'Gọi giá niêm yết SGK là $x$, Sổ tay là $y$ (đồng, $0 < x, y < 120\\,000$).\nTa có hệ: $x + y = 120\\,000$ và $0{,}9x + 0{,}8y = 104\\,000$.\nGiải hệ: $x = 80\\,000$ (đồng), $y = 40\\,000$ (đồng).',
          allowHandwrittenImage: true,
        },
        maxScore: 1.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [
          { id: 'r1', label: 'Gọi ẩn, ĐKXĐ & Lập hệ PT', maxScore: 0.5, description: 'Đúng điều kiện và hệ 2 phương trình.' },
          { id: 'r2', label: 'Giải hệ & Kết luận đơn vị', maxScore: 0.5, description: 'SGK 80.000đ, Sổ tay 40.000đ.' },
        ],
        solutionMd: 'Hệ $\\begin{cases}x+y=120000\\\\0{,}9x+0{,}8y=104000\\end{cases} \\Rightarrow x=80\\,000\\text{đ},\\; y=40\\,000\\text{đ}$.',
      },
      {
        id: 'ts10-m-7',
        examId: 'exam-toan-ts10-2027',
        sectionIndex: 3,
        sectionLabel: 'Bài 7 · Hình học phẳng (3,0đ)',
        questionOrder: 7,
        questionType: 'ESSAY',
        essayKind: 'STEM_STEP_BY_STEP',
        cognitiveLevel: 'VAN_DUNG',
        topicTag: '7 Mô hình Hình học 9 TP.HCM',
        relatedLessonId: 'les-toan9-hinhhoc-thucte',
        promptMd:
          'Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O)$. Hai đường cao $BE, CF$ cắt nhau tại trực tâm $H$.\n\na) Chứng minh tứ giác $BFEC$ nội tiếp đường tròn (xác định tâm và bán kính).\n\nb) Chứng minh $AE \\cdot AC = AF \\cdot AB$ và $\\triangle AEF \\sim \\triangle ABC$.\n\nc) Gọi $M$ là trung điểm $BC$. Chứng minh $ME$ là tiếp tuyến của đường tròn ngoại tiếp $\\triangle AEF$.',
        correctAnswer: {
          sampleAnswerMd:
            'a) $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ$ nên $E, F$ cùng thuộc đường tròn đường kính $BC$, tâm $M$ (trung điểm $BC$).\nb) Xét $\\triangle AEB \\sim \\triangle AFC$ (g.g) $\\Rightarrow AE\\cdot AC = AF\\cdot AB \\Rightarrow \\triangle AEF \\sim \\triangle ABC$ (c.g.c).\nc) Đường tròn ngoại tiếp $\\triangle AEF$ có đường kính $AH$, tâm $I$ là trung điểm $AH$. Chứng minh $\\widehat{IEM} = 90^\\circ$ bằng cộng góc nội tiếp.',
          allowHandwrittenImage: true,
        },
        maxScore: 3.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 3.0 },
        rubric: [
          { id: 'r1', label: 'Câu a · Tứ giác BFEC nội tiếp', maxScore: 1.0, description: 'Chỉ rõ 2 góc 90° cùng nhìn cạnh BC.' },
          { id: 'r2', label: 'Câu b · Hệ thức & Tam giác đồng dạng', maxScore: 1.0, description: 'Chứng minh đủ 2 ý theo đúng thứ tự đỉnh.' },
          { id: 'r3', label: 'Câu c · Tiếp tuyến ME ⊥ IE', maxScore: 1.0, description: 'Xác định tâm I của (AEHF) và chứng minh IE ⊥ ME.' },
        ],
        solutionMd:
          'Đây là **Mô hình Trực tâm – Đường cao kinh điển nhất của đề TP.HCM**: $(BFEC)$ có tâm $M$, $(AEHF)$ có đường kính $AH$ tâm $I$, luôn có $ME \\perp IE$ và $MF \\perp IF$.',
        quickTipMd: 'Mẹo 7 mô hình TP.HCM: Thấy trực tâm $H$ + trung điểm $M$ cạnh $BC$ → nhớ ngay $I$ là trung điểm $AH$ và $ME, MF$ là 2 tiếp tuyến của $(I)$!',
      },
    ],
  },

  // =========================================================================
  // 2. NGỮ VĂN TUYỂN SINH LỚP 10 TP.HCM 2027 (NGOÀI SGK ≤ 1300 CHỮ)
  // =========================================================================
  {
    id: 'exam-van-ts10-2027',
    slug: 'van-ts10-hcm-2027',
    title: 'Đề Ngữ văn Tuyển sinh 10 TP.HCM 2027 (Ngữ liệu ngoài SGK)',
    preset: 'HCM_GRADE_10_2027',
    grade: 9,
    subjectCode: 'NGU_VAN_THCS',
    schoolYear: '2026-2027',
    durationMinutes: 120,
    totalScore: 10,
    hcmContextTags: ['Ngoài SGK ≤ 1300 chữ', 'Rubric TP.HCM', 'NLXH P-A-S-R'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Phần 1 · Đọc hiểu VBVH (3đ) + Đoạn 200 chữ (2đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 5.0, scoringNote: 'Ngữ liệu truyện ngắn ngoài SGK' },
      { sectionIndex: 2, title: 'Phần 2 · Đọc hiểu VBTT (1đ) + Bài văn NLXH (4đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 5.0, scoringNote: 'Vấn đề cần giải quyết của học sinh TP.HCM' },
    ],
    questions: [
      {
        id: 'ts10-v-1',
        examId: 'exam-van-ts10-2027',
        sectionIndex: 1,
        sectionLabel: 'Phần 1 · Đọc hiểu Văn bản văn học (3,0đ)',
        questionOrder: 1,
        questionType: 'ESSAY',
        essayKind: 'LITERATURE_PARAGRAPH',
        cognitiveLevel: 'HIEU',
        topicTag: 'Đọc hiểu Văn bản văn học',
        relatedLessonId: 'les-van-nlxh-pasr',
        stimulusMd:
          '**Đọc đoạn trích sau (ngữ liệu ngoài SGK):**\n*"Mỗi chiều mưa Sài Gòn tầm tã, ông Năm lại mang chiếc đồng hồ quả quýt cũ ra lau bằng tấm khăn nhung đã sờn mép. Kim giây chạy chậm hơn đồng hồ điện tử hai nhịp mỗi phút, nhưng ông vẫn giữ. Ông bảo với thằng Tí: Thành phố này chạy nhanh lắm con ạ, có một thứ chạy chậm lại trong nhà để mình nhớ kịp hỏi nhau hôm nay có mệt không."*',
        promptMd:
          'a) Xác định ngôi kể và chỉ ra một biện pháp tu từ trong câu: *"Thành phố này chạy nhanh lắm con ạ..."* (1,0đ)\n\nb) Theo em, chi tiết *"chiếc đồng hồ chạy chậm hai nhịp"* mang ý nghĩa biểu tượng gì trong đời sống đô thị hôm nay? (2,0đ)',
        correctAnswer: {
          sampleAnswerMd:
            'a) Ngôi kể thứ ba; Biện pháp nhân hóa ("Thành phố này chạy nhanh").\nb) Biểu tượng cho khoảng lặng yêu thương, sự kết nối gia đình giữa nhịp sống hối hả của thành phố.',
          minWords: 60,
          maxWords: 180,
          allowHandwrittenImage: false,
        },
        maxScore: 3.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 3.0 },
        rubric: [
          { id: 'v1', label: 'Ngôi kể & Biện pháp tu từ', maxScore: 1.0, description: 'Nêu đúng ngôi thứ 3 và nhân hóa.' },
          { id: 'v2', label: 'Giải mã biểu tượng sâu sắc', maxScore: 2.0, description: 'Liên hệ nhịp sống nhanh – nhu cầu sẻ chia.' },
        ],
        solutionMd: 'Gọi đúng tên biện pháp tu từ **Nhân hóa** + nêu rõ **tác dụng gợi hình, gợi cảm** để không mất 0,5đ câu Tiếng Việt.',
      },
      {
        id: 'ts10-v-2',
        examId: 'exam-van-ts10-2027',
        sectionIndex: 1,
        sectionLabel: 'Phần 1 · Viết đoạn văn 200 chữ (2,0đ)',
        questionOrder: 2,
        questionType: 'ESSAY',
        essayKind: 'LITERATURE_PARAGRAPH',
        cognitiveLevel: 'VAN_DUNG',
        topicTag: 'Đoạn văn NLVH 200 chữ',
        relatedLessonId: 'les-van-nlxh-pasr',
        promptMd:
          'Viết một đoạn văn khoảng **200 chữ** phân tích nét đặc sắc về nội dung và nghệ thuật của chi tiết chiếc đồng hồ cũ trong đoạn trích trên.',
        correctAnswer: {
          sampleAnswerMd:
            'Đảm bảo đúng hình thức 1 đoạn văn (không xuống dòng), phân tích hình ảnh chiếc đồng hồ chạy chậm tạo sự tương phản nghệ thuật với nhịp sống hối hả, từ đó tôn vinh giá trị sự quan tâm gia đình.',
          minWords: 160,
          maxWords: 250,
          allowHandwrittenImage: false,
        },
        maxScore: 2.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 2.0 },
        rubric: [
          { id: 'r1', label: 'Nội dung phân tích chủ đề & nghệ thuật', maxScore: 1.25, description: 'Phân tích chi tiết + nghệ thuật tương phản.' },
          { id: 'r2', label: 'Hình thức đoạn văn ~200 chữ', maxScore: 0.5, description: 'Đúng 1 đoạn, liên kết chặt.' },
          { id: 'r3', label: 'Diễn đạt & Sáng tạo', maxScore: 0.25, description: 'Giàu cảm xúc, không lỗi chính tả.' },
        ],
        solutionMd: 'Tuyệt đối **không xuống dòng** trong đoạn 200 chữ; mở đoạn nêu thẳng đối tượng, thân đoạn phân tích nghệ thuật tương phản + lời thoại mộc mạc.',
      },
      {
        id: 'ts10-v-3',
        examId: 'exam-van-ts10-2027',
        sectionIndex: 2,
        sectionLabel: 'Phần 2 · Đọc hiểu Văn bản thông tin (1,0đ)',
        questionOrder: 3,
        questionType: 'ESSAY',
        essayKind: 'LITERATURE_PARAGRAPH',
        cognitiveLevel: 'BIET',
        topicTag: 'Đọc hiểu Văn bản thông tin',
        relatedLessonId: 'les-van-nlxh-pasr',
        stimulusMd:
          '**Văn bản thông tin:** Khảo sát năm 2026 trên $1\\,200$ học sinh THCS tại TP.HCM cho thấy trung bình mỗi em dành $2{,}8$ giờ/ngày xem video ngắn dưới 60 giây; $64\\%$ thừa nhận khó tập trung đọc liên tục một trang sách quá 10 phút.',
        promptMd: 'Chỉ ra hai thông tin số liệu nổi bật trong văn bản trên và nêu tác động chính được đề cập.',
        correctAnswer: {
          sampleAnswerMd: 'Hai số liệu: 2,8 giờ/ngày xem video ngắn; 64% khó tập trung đọc sách quá 10 phút → tác động: suy giảm khả năng tập trung sâu.',
          minWords: 30,
          maxWords: 120,
          allowHandwrittenImage: false,
        },
        maxScore: 1.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.0 },
        rubric: [{ id: 'r1', label: 'Trích đúng số liệu & tác động', maxScore: 1.0, description: 'Nêu đủ 2 số liệu và hệ quả mất tập trung.' }],
        solutionMd: 'Trích chính xác con số **2,8 giờ/ngày** và **64%**, sau đó chốt ngắn gọn hệ quả suy giảm tập trung sâu.',
      },
      {
        id: 'ts10-v-4',
        examId: 'exam-van-ts10-2027',
        sectionIndex: 2,
        sectionLabel: 'Phần 2 · Bài văn NLXH Giải quyết vấn đề (4,0đ)',
        questionOrder: 4,
        questionType: 'ESSAY',
        essayKind: 'LITERATURE_ESSAY',
        cognitiveLevel: 'VAN_DUNG',
        topicTag: 'Bài văn NLXH P-A-S-R',
        relatedLessonId: 'les-van-nlxh-pasr',
        promptMd:
          'Từ thực trạng trên, hãy viết bài văn nghị luận (khoảng **500–600 chữ**) trình bày suy nghĩ của em về **cách khắc phục thói quen lạm dụng video ngắn để rèn luyện sự tập trung ở học sinh hiện nay**.',
        correctAnswer: {
          sampleAnswerMd:
            'Triển khai đủ khung P-A-S-R: Thực trạng (2–3 câu) → Nguyên nhân chủ quan/khách quan → Hệ lụy → Giải pháp 3 tầng (Cá nhân: quy tắc Pomodoro/giới hạn app; Gia đình/Nhà trường: không gian đọc sách không màn hình).',
          minWords: 450,
          maxWords: 750,
          allowHandwrittenImage: false,
        },
        maxScore: 4.0,
        scoringRule: { mode: 'RUBRIC_AI', maxPoints: 4.0 },
        rubric: [
          { id: 'r1', label: 'Nội dung & Giải pháp khả thi', maxScore: 2.5, description: 'Phân tích nguyên nhân sâu + giải pháp 3 tầng cụ thể.' },
          { id: 'r2', label: 'Bố cục Mở–Thân–Kết & Lập luận', maxScore: 1.0, description: 'Mạch lạc, chuyển ý mượt, có phản biện.' },
          { id: 'r3', label: 'Diễn đạt, Chính tả & Sáng tạo', maxScore: 0.5, description: 'Dẫn chứng đời sống TP.HCM thuyết phục.' },
        ],
        solutionMd: 'Áp dụng khung **4 bước P-A-S-R**: tránh hô hào chung chung, đưa giải pháp đo được (tắt thông báo, Pomodoro 25 phút, Đường sách Nguyễn Văn Bình).',
        quickTipMd: 'Mẹo ăn 3,5+/4,0đ: Dành hẳn 50% thân bài cho **Giải pháp cụ thể + Dẫn chứng thực tế** thay vì chỉ kể lể tác hại!',
      },
    ],
  },

  // =========================================================================
  // 2B. TIẾNG ANH TUYỂN SINH LỚP 10 TP.HCM 2027 (CHUẨN CV 14084 · 40 CÂU · 90 PHÚT)
  // =========================================================================
  EXAM_TIENG_ANH_TS10_2027,

  // =========================================================================
  // 3. TOÁN TỐT NGHIỆP THPT 2027 (GDPT 2018 · 12 MCQ + 4 TF + 6 SHORT = 10Đ)
  // =========================================================================
  {
    id: 'exam-toan-thpt-2027',
    slug: 'toan-thpt-2027',
    title: 'Đề chuẩn Toán Tốt nghiệp THPT 2027 (12 MCQ · 4 Đúng/Sai · 6 TLN)',
    preset: 'THPT_2027',
    grade: 12,
    subjectCode: 'TOAN_THPT',
    schoolYear: '2026-2027',
    durationMinutes: 90,
    totalScore: 10,
    hcmContextTags: ['GDPT 2018', 'Lũy tiến Phần II', 'Ghép trục & Bayes'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1 (12 câu)', questionType: 'MCQ', questionCount: 12, pointsPerQuestion: 0.25, totalPoints: 3.0, scoringNote: '0,25đ / câu' },
      { sectionIndex: 2, title: 'Phần II · Đúng / Sai lũy tiến (4 câu)', questionType: 'TRUE_FALSE', questionCount: 4, pointsPerQuestion: 1.0, totalPoints: 4.0, scoringNote: '1ý=0.1 · 2ý=0.25 · 3ý=0.5 · 4ý=1.0' },
      { sectionIndex: 3, title: 'Phần III · Trả lời ngắn (6 câu)', questionType: 'SHORT_ANSWER', questionCount: 6, pointsPerQuestion: 0.5, totalPoints: 3.0, scoringNote: '0,5đ / câu' },
    ],
    questions: [
      // Phần I: 12 MCQ (0.25đ each = 3.0đ)
      {
        id: 'thpt-m-1', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 1,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Khảo sát hàm số', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Hàm số $y = x^3 - 3x + 2$ đạt cực tiểu tại điểm nào sau đây?',
        options: [{ key: 'A', textMd: '$x = -1$' }, { key: 'B', textMd: '$x = 1$' }, { key: 'C', textMd: '$x = 0$' }, { key: 'D', textMd: '$x = 2$' }],
        correctAnswer: { key: 'B' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: '$y\' = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$. Vì $a = 1 > 0$ nên $x_{CT} = 1$.',
      },
      {
        id: 'thpt-m-2', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 2,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Tiệm cận đồ thị', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Tiệm cận đứng của đồ thị hàm số $y = \\frac{2x + 1}{x - 3}$ là đường thẳng:',
        options: [{ key: 'A', textMd: '$x = 2$' }, { key: 'B', textMd: '$y = 2$' }, { key: 'C', textMd: '$x = 3$' }, { key: 'D', textMd: '$x = -3$' }],
        correctAnswer: { key: 'C' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: 'Nghiệm mẫu $x - 3 = 0 \\Leftrightarrow x = 3$ không là nghiệm tử nên TCĐ là $x = 3$.',
      },
      {
        id: 'thpt-m-3', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 3,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Nguyên hàm – Tích phân', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Họ nguyên hàm của hàm số $f(x) = e^{2x}$ là:',
        options: [{ key: 'A', textMd: '$2e^{2x} + C$' }, { key: 'B', textMd: '$\\frac{1}{2}e^{2x} + C$' }, { key: 'C', textMd: '$e^{2x} + C$' }, { key: 'D', textMd: '$e^x + C$' }],
        correctAnswer: { key: 'B' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: '$\\int e^{ax}dx = \\frac{1}{a}e^{ax} + C \\Rightarrow \\frac{1}{2}e^{2x} + C$.',
      },
      {
        id: 'thpt-m-4', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 4,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Hình học Oxyz', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Trong không gian $Oxyz$, vectơ pháp tuyến của mặt phẳng $(P): 2x - y + 3z - 5 = 0$ là:',
        options: [{ key: 'A', textMd: '$(2; -1; 3)$' }, { key: 'B', textMd: '$(2; 1; 3)$' }, { key: 'C', textMd: '$(2; -1; -5)$' }, { key: 'D', textMd: '$(-1; 3; -5)$' }],
        correctAnswer: { key: 'A' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: 'Hệ số của $x, y, z$ cho ngay $\\vec{n} = (2; -1; 3)$.',
      },
      {
        id: 'thpt-m-5', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 5,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Thống kê mẫu ghép nhóm', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Khoảng biến thiên $R$ của mẫu số liệu ghép nhóm có đầu mút nhỏ nhất $a_1 = 10$ và lớn nhất $a_{k+1} = 50$ bằng:',
        options: [{ key: 'A', textMd: '$30$' }, { key: 'B', textMd: '$40$' }, { key: 'C', textMd: '$60$' }, { key: 'D', textMd: '$20$' }],
        correctAnswer: { key: 'B' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: '$R = a_{k+1} - a_1 = 50 - 10 = 40$.',
      },
      {
        id: 'thpt-m-6', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 6,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Mũ & Logarit', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Nghiệm của phương trình $\\log_2(x - 1) = 3$ là:',
        options: [{ key: 'A', textMd: '$x = 7$' }, { key: 'B', textMd: '$x = 8$' }, { key: 'C', textMd: '$x = 9$' }, { key: 'D', textMd: '$x = 10$' }],
        correctAnswer: { key: 'C' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: '$x - 1 = 2^3 = 8 \\Rightarrow x = 9$ (thỏa $x > 1$).',
      },
      {
        id: 'thpt-m-7', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 7,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Xác suất Bayes', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Cho hai biến cố $A, B$ có $P(B) = 0{,}5$ và $P(A \\cap B) = 0{,}2$. Tính xác suất có điều kiện $P(A|B)$.',
        options: [{ key: 'A', textMd: '$0{,}1$' }, { key: 'B', textMd: '$0{,}25$' }, { key: 'C', textMd: '$0{,}4$' }, { key: 'D', textMd: '$0{,}7$' }],
        correctAnswer: { key: 'C' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: '$P(A|B) = \\frac{P(A\\cap B)}{P(B)} = \\frac{0{,}2}{0{,}5} = 0{,}4$.',
      },
      {
        id: 'thpt-m-8', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 8,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Nguyên hàm – Tích phân', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Tính tích phân $I = \\int_0^2 (3x^2 - 1)\\,dx$.',
        options: [{ key: 'A', textMd: '$4$' }, { key: 'B', textMd: '$6$' }, { key: 'C', textMd: '$8$' }, { key: 'D', textMd: '$10$' }],
        correctAnswer: { key: 'B' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: '$I = (x^3 - x)\\big|_0^2 = (8 - 2) - 0 = 6$.',
      },
      {
        id: 'thpt-m-9', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 9,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Hình học Oxyz', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Mặt cầu $(S): (x-1)^2 + (y+2)^2 + z^2 = 9$ có tâm $I$ và bán kính $R$ là:',
        options: [{ key: 'A', textMd: '$I(1;-2;0),\\; R=3$' }, { key: 'B', textMd: '$I(-1;2;0),\\; R=3$' }, { key: 'C', textMd: '$I(1;-2;0),\\; R=9$' }, { key: 'D', textMd: '$I(1;2;0),\\; R=3$' }],
        correctAnswer: { key: 'A' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: 'Tâm $I(1; -2; 0)$, bán kính $R = \\sqrt{9} = 3$.',
      },
      {
        id: 'thpt-m-10', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 10,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Cấp số cộng – nhân', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Cho cấp số cộng $(u_n)$ có $u_1 = 3$ và công sai $d = 4$. Giá trị $u_5$ bằng:',
        options: [{ key: 'A', textMd: '$15$' }, { key: 'B', textMd: '$19$' }, { key: 'C', textMd: '$23$' }, { key: 'D', textMd: '$12$' }],
        correctAnswer: { key: 'B' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: '$u_5 = u_1 + 4d = 3 + 4\\cdot 4 = 19$.',
      },
      {
        id: 'thpt-m-11', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 11,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Khảo sát hàm số', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Giá trị lớn nhất của hàm số $y = -x^2 + 4x + 1$ trên đoạn $[0; 3]$ là:',
        options: [{ key: 'A', textMd: '$1$' }, { key: 'B', textMd: '$4$' }, { key: 'C', textMd: '$5$' }, { key: 'D', textMd: '$6$' }],
        correctAnswer: { key: 'C' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: 'Đỉnh Parabol $x = 2 \\in [0;3] \\Rightarrow y(2) = -4 + 8 + 1 = 5$.',
      },
      {
        id: 'thpt-m-12', examId: 'exam-toan-thpt-2027', sectionIndex: 1, sectionLabel: 'Phần I · MCQ', questionOrder: 12,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Ghép trục hàm hợp', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Cho hàm số $f(x)$ có đúng 2 điểm cực trị là $x = -1$ và $x = 2$. Hàm số $g(x) = f(x^2 - 2)$ có bao nhiêu điểm cực trị?',
        options: [{ key: 'A', textMd: '$3$' }, { key: 'B', textMd: '$4$' }, { key: 'C', textMd: '$5$' }, { key: 'D', textMd: '$2$' }],
        correctAnswer: { key: 'C' }, maxScore: 0.25, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.25 },
        solutionMd: 'Ghép trục $u = x^2 - 2 \\ge -2$: $u$ đạt cực tiểu $-2$ tại $x=0$ (1 điểm), đi qua $-1$ hai lần và qua $2$ hai lần $\\Rightarrow 1 + 2 + 2 = 5$ cực trị.',
        quickTipMd: 'Mẹo Ghép trục 20 giây: Đếm số lần $u(x) = x^2 - 2$ cắt $y = -1$ (2) và $y = 2$ (2), cộng thêm 1 cực trị của chính $u(x)$ → 5!',
      },

      // Phần II: 4 True/False (Progressive 0.1 / 0.25 / 0.5 / 1.0 = 4.0đ)
      {
        id: 'thpt-m-13', examId: 'exam-toan-thpt-2027', sectionIndex: 2, sectionLabel: 'Phần II · Đúng / Sai', questionOrder: 13,
        questionType: 'TRUE_FALSE', cognitiveLevel: 'HIEU', topicTag: 'Khảo sát hàm số', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Cho hàm số $y = f(x) = \\frac{x^2 + x - 1}{x - 1}$. Xét tính Đúng / Sai của các mệnh đề sau:',
        options: [
          { key: 'a', textMd: 'Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$.' },
          { key: 'b', textMd: 'Đồ thị hàm số có đường tiệm cận xiên là $y = x + 2$.' },
          { key: 'c', textMd: 'Hàm số nghịch biến trên khoảng $(0; 2)$.' },
          { key: 'd', textMd: 'Tổng giá trị cực đại và cực tiểu của hàm số bằng $6$.' },
        ],
        correctAnswer: { a: true, b: true, c: false, d: true },
        maxScore: 1.0, scoringRule: TF_RULE,
        solutionMd: 'a) Đúng. b) $y = x + 2 + \\frac{1}{x-1} \\Rightarrow$ TCX $y = x+2$ (Đúng). c) Sai vì hàm không xác định tại $x=1 \\in (0;2)$! d) $y\'=0 \\Rightarrow x=0 (y_{CĐ}=1), x=2 (y_{CT}=5) \\Rightarrow 1+5=6$ (Đúng).',
        quickTipMd: 'Bẫy ý c kinh điển: Không bao giờ kết luận đơn điệu trên khoảng chứa điểm gián đoạn $x=1$!',
      },
      {
        id: 'thpt-m-14', examId: 'exam-toan-thpt-2027', sectionIndex: 2, sectionLabel: 'Phần II · Đúng / Sai', questionOrder: 14,
        questionType: 'TRUE_FALSE', cognitiveLevel: 'VAN_DUNG', topicTag: 'Xác suất Bayes', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Một bệnh viện tại TP.HCM dùng bộ kit test nhanh cho một loại virus với tỉ lệ người thực sự nhiễm trong nhóm xét nghiệm là $10\\%$. Kit cho dương tính với $90\\%$ người nhiễm và dương tính giả với $5\\%$ người không nhiễm.',
        options: [
          { key: 'a', textMd: 'Xác suất chọn ngẫu nhiên một người không nhiễm bệnh là $0{,}9$.' },
          { key: 'b', textMd: 'Xác suất người đó vừa nhiễm bệnh vừa có kết quả dương tính là $0{,}09$.' },
          { key: 'c', textMd: 'Xác suất toàn phần để một người có kết quả dương tính là $0{,}135$.' },
          { key: 'd', textMd: 'Biết kết quả dương tính, xác suất người đó thực sự nhiễm bệnh lớn hơn $70\\%$.' },
        ],
        correctAnswer: { a: true, b: true, c: true, d: false },
        maxScore: 1.0, scoringRule: TF_RULE,
        solutionMd: 'a) $1-0{,}1=0{,}9$ (Đúng). b) $0{,}1\\times 0{,}9 = 0{,}09$ (Đúng). c) $P(+) = 0{,}09 + 0{,}9\\times 0{,}05 = 0{,}135$ (Đúng). d) $P(\\text{nhiễm}|+) = \\frac{0{,}09}{0{,}135} = \\frac{2}{3} \\approx 66{,}7\\% < 70\\%$ (Sai).',
        quickTipMd: 'Sơ đồ cây Bayes: Nhánh 1 $= 0{,}09$, Nhánh 2 $= 0{,}045$, Cộng ngang $= 0{,}135$, Chia dọc $= 2/3$.',
      },
      {
        id: 'thpt-m-15', examId: 'exam-toan-thpt-2027', sectionIndex: 2, sectionLabel: 'Phần II · Đúng / Sai', questionOrder: 15,
        questionType: 'TRUE_FALSE', cognitiveLevel: 'HIEU', topicTag: 'Nguyên hàm – Tích phân', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Một đoàn tàu Metro số 1 khởi hành từ ga Bến Thành với vận tốc $v(t) = 2t\\text{ (m/s)}$ trong $10$ giây đầu tiên.',
        options: [
          { key: 'a', textMd: 'Gia tốc của tàu trong $10$ giây đầu là hằng số $2\\text{ m/s}^2$.' },
          { key: 'b', textMd: 'Tại thời điểm $t = 5\\text{ s}$, vận tốc tàu đạt $10\\text{ m/s}$.' },
          { key: 'c', textMd: 'Quãng đường tàu đi được trong $10$ giây đầu là $100\\text{ m}$.' },
          { key: 'd', textMd: 'Quãng đường đi được trong $5$ giây cuối bằng $50\\text{ m}$.' },
        ],
        correctAnswer: { a: true, b: true, c: true, d: false },
        maxScore: 1.0, scoringRule: TF_RULE,
        solutionMd: '$s(0\\to 10) = \\int_0^{10} 2t\\,dt = 100\\text{ m}$. Trong 5s cuối: $\\int_5^{10} 2t\\,dt = 100 - 25 = 75\\text{ m} \\neq 50\\text{ m}$ (d Sai).',
      },
      {
        id: 'thpt-m-16', examId: 'exam-toan-thpt-2027', sectionIndex: 2, sectionLabel: 'Phần II · Đúng / Sai', questionOrder: 16,
        questionType: 'TRUE_FALSE', cognitiveLevel: 'HIEU', topicTag: 'Hình học Oxyz', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Trong không gian $Oxyz$, cho hai điểm $A(1; 0; 2)$ và $B(3; 4; 0)$.',
        options: [
          { key: 'a', textMd: 'Tọa độ vectơ $\\overrightarrow{AB} = (2; 4; -2)$.' },
          { key: 'b', textMd: 'Trung điểm $M$ của đoạn thẳng $AB$ có tọa độ $M(2; 2; 1)$.' },
          { key: 'c', textMd: 'Độ dài đoạn thẳng $AB$ bằng $2\\sqrt{6}$.' },
          { key: 'd', textMd: 'Mặt phẳng trung trực của $AB$ đi qua gốc tọa độ $O(0;0;0)$.' },
        ],
        correctAnswer: { a: true, b: true, c: true, d: false },
        maxScore: 1.0, scoringRule: TF_RULE,
        solutionMd: 'a, b, c Đúng ($AB=\\sqrt{4+16+4}=2\\sqrt{6}$). d) Mặt phẳng trung trực: $x+2y-z-5=0$, thay $O(0;0;0)$ ra $-5 \\neq 0$ (Sai).',
      },

      // Phần III: 6 Short Answer (0.5đ each = 3.0đ)
      {
        id: 'thpt-m-17', examId: 'exam-toan-thpt-2027', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn', questionOrder: 17,
        questionType: 'SHORT_ANSWER', cognitiveLevel: 'HIEU', topicTag: 'Nguyên hàm – Tích phân', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Tính diện tích hình phẳng giới hạn bởi đồ thị $y = x^2$, trục hoành và hai đường thẳng $x = 0,\\; x = 3$.',
        correctAnswer: { accepted: ['9', '9.0', '9,0'], numericValue: 9, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$S = \\int_0^3 x^2\\,dx = \\left.\\frac{x^3}{3}\\right|_0^3 = 9$.',
      },
      {
        id: 'thpt-m-18', examId: 'exam-toan-thpt-2027', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn', questionOrder: 18,
        questionType: 'SHORT_ANSWER', cognitiveLevel: 'HIEU', topicTag: 'Khảo sát hàm số', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Một doanh nghiệp bán sản phẩm với lợi nhuận $L(x) = -x^2 + 40x - 150$ (triệu đồng), với $x$ là số trăm sản phẩm. Tìm giá trị $x$ để lợi nhuận đạt cực đại.',
        correctAnswer: { accepted: ['20'], numericValue: 20, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$L\'(x) = -2x + 40 = 0 \\Leftrightarrow x = 20$.',
      },
      {
        id: 'thpt-m-19', examId: 'exam-toan-thpt-2027', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn', questionOrder: 19,
        questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Xác suất Bayes', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Một xưởng có 2 máy sản xuất: Máy I làm $60\\%$ sản phẩm với tỉ lệ lỗi $2\\%$; Máy II làm $40\\%$ sản phẩm với tỉ lệ lỗi $3\\%$. Chọn ngẫu nhiên $1$ sản phẩm bị lỗi, tính xác suất nó do Máy I sản xuất (làm tròn đến hàng phần trăm).',
        correctAnswer: { accepted: ['0.5', '0,5', '0.50', '0,50'], numericValue: 0.5, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$P(\\text{Lỗi}) = 0{,}6\\cdot 0{,}02 + 0{,}4\\cdot 0{,}03 = 0{,}024 \\Rightarrow P(I|\\text{Lỗi}) = \\frac{0{,}012}{0{,}024} = 0{,}5$.',
      },
      {
        id: 'thpt-m-20', examId: 'exam-toan-thpt-2027', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn', questionOrder: 20,
        questionType: 'SHORT_ANSWER', cognitiveLevel: 'HIEU', topicTag: 'Hình học Oxyz', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Tính khoảng cách từ điểm $M(1; 2; 2)$ đến mặt phẳng $(P): 2x - 2y + z + 5 = 0$.',
        correctAnswer: { accepted: ['1.67', '1,67', '5/3'], numericValue: 1.67, tolerance: 0.02 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.02 },
        solutionMd: '$d(M,(P)) = \\frac{|2(1) - 2(2) + 2 + 5|}{\\sqrt{4 + 4 + 1}} = \\frac{5}{3} \\approx 1{,}67$.',
      },
      {
        id: 'thpt-m-21', examId: 'exam-toan-thpt-2027', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn', questionOrder: 21,
        questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Ghép trục hàm hợp', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Cho hàm số $y = x^3 - 3x^2 + m$. Tìm giá trị $m$ để giá trị cực tiểu của hàm số bằng $1$.',
        correctAnswer: { accepted: ['5'], numericValue: 5, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$y\' = 3x^2 - 6x = 0 \\Rightarrow x_{CT} = 2$. $y(2) = 8 - 12 + m = 1 \\Rightarrow m = 5$.',
      },
      {
        id: 'thpt-m-22', examId: 'exam-toan-thpt-2027', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn', questionOrder: 22,
        questionType: 'SHORT_ANSWER', cognitiveLevel: 'VAN_DUNG', topicTag: 'Thống kê mẫu ghép nhóm', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Điểm kiểm tra của 4 học sinh lần lượt là $6; 8; 8; 10$. Tính phương sai $s^2$ của mẫu số liệu trên.',
        correctAnswer: { accepted: ['2', '2.0', '2,0'], numericValue: 2, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$\\bar{x} = 8$. $s^2 = \\frac{(6-8)^2 + 0 + 0 + (10-8)^2}{4} = \\frac{8}{4} = 2$.',
      },
    ],
  },

  // =========================================================================
  // 4. KHTN LỚP 9 CHUẨN CÔNG VĂN 7991 (4 PHẦN · LÍ / HÓA / SINH · 60 PHÚT)
  // =========================================================================
  {
    id: 'exam-khtn9-7991',
    slug: 'khtn-9-cv7991',
    title: 'Đề Kiểm tra Định kỳ KHTN Lớp 9 (Chuẩn Công văn 7991 · 4 Phần)',
    preset: 'PERIODIC_7991',
    grade: 9,
    subjectCode: 'KHTN',
    schoolYear: '2026-2027',
    durationMinutes: 60,
    totalScore: 10,
    hcmContextTags: ['Công văn 7991', 'Lí · Hóa · Sinh', 'IUPAC'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Phần I · Trắc nghiệm 4 chọn 1 (3,0đ)', questionType: 'MCQ', questionCount: 6, pointsPerQuestion: 0.5, totalPoints: 3.0, scoringNote: 'Gắn tag Vật lí · Hóa học · Sinh học' },
      { sectionIndex: 2, title: 'Phần II · Đúng / Sai 4 ý (2,0đ)', questionType: 'TRUE_FALSE', questionCount: 2, pointsPerQuestion: 1.0, totalPoints: 2.0, scoringNote: 'Lũy tiến 0.1 – 0.25 – 0.5 – 1.0đ' },
      { sectionIndex: 3, title: 'Phần III · Trả lời ngắn (2,0đ)', questionType: 'SHORT_ANSWER', questionCount: 4, pointsPerQuestion: 0.5, totalPoints: 2.0, scoringNote: 'Nhập số chuẩn đơn vị' },
      { sectionIndex: 4, title: 'Phần IV · Tự luận (3,0đ)', questionType: 'ESSAY', questionCount: 2, totalPoints: 3.0, scoringNote: 'Trình bày phương trình & giải thích' },
    ],
    questions: [
      {
        id: 'khtn9-1', examId: 'exam-khtn9-7991', sectionIndex: 1, sectionLabel: 'Phần I · MCQ (Vật lí)', questionOrder: 1,
        questionType: 'MCQ', subDiscipline: 'VAT_LI', cognitiveLevel: 'BIET', topicTag: 'Năng lượng cơ học', relatedLessonId: 'les-ly12-khilituong',
        promptMd: 'Động năng của một vật khối lượng $m = 2\\text{ kg}$ chuyển động với tốc độ $v = 4\\text{ m/s}$ là:',
        options: [{ key: 'A', textMd: '$8\\text{ J}$' }, { key: 'B', textMd: '$16\\text{ J}$' }, { key: 'C', textMd: '$32\\text{ J}$' }, { key: 'D', textMd: '$4\\text{ J}$' }],
        correctAnswer: { key: 'B' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
        solutionMd: '$W_đ = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 2 \\cdot 4^2 = 16\\text{ J}$.',
      },
      {
        id: 'khtn9-2', examId: 'exam-khtn9-7991', sectionIndex: 1, sectionLabel: 'Phần I · MCQ (Hóa học)', questionOrder: 2,
        questionType: 'MCQ', subDiscipline: 'HOA_HOC', cognitiveLevel: 'BIET', topicTag: 'Danh pháp IUPAC', relatedLessonId: 'les-hoa-iupac-ir',
        promptMd: 'Theo danh pháp quốc tế IUPAC, tên gọi đúng của hợp chất $\\ce{Fe2O3}$ là:',
        options: [{ key: 'A', textMd: 'Iron(II) oxide' }, { key: 'B', textMd: 'Iron(III) oxide' }, { key: 'C', textMd: 'Diiron oxide' }, { key: 'D', textMd: 'Ferrous oxide' }],
        correctAnswer: { key: 'B' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
        solutionMd: 'Trong $\\ce{Fe2O3}$, sắt có hóa trị III nên đọc là **Iron(III) oxide**.',
      },
      {
        id: 'khtn9-3', examId: 'exam-khtn9-7991', sectionIndex: 1, sectionLabel: 'Phần I · MCQ (Sinh học)', questionOrder: 3,
        questionType: 'MCQ', subDiscipline: 'SINH_HOC', cognitiveLevel: 'BIET', topicTag: 'Di truyền Mendel', relatedLessonId: 'les-sinh12-phahe',
        promptMd: 'Phép lai nào sau đây cho tỉ lệ kiểu hình $3:1$ ở đời con $F_1$ (trội hoàn toàn)?',
        options: [{ key: 'A', textMd: '$AA \\times aa$' }, { key: 'B', textMd: '$Aa \\times aa$' }, { key: 'C', textMd: '$Aa \\times Aa$' }, { key: 'D', textMd: '$AA \\times Aa$' }],
        correctAnswer: { key: 'C' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
        solutionMd: '$Aa \\times Aa \\to 1AA : 2Aa : 1aa$ (tỉ lệ kiểu hình 3 trội : 1 lặn).',
      },
      {
        id: 'khtn9-4', examId: 'exam-khtn9-7991', sectionIndex: 1, sectionLabel: 'Phần I · MCQ (Vật lí)', questionOrder: 4,
        questionType: 'MCQ', subDiscipline: 'VAT_LI', cognitiveLevel: 'HIEU', topicTag: 'Quang học & Mạch điện', relatedLessonId: 'les-ly12-khilituong',
        promptMd: 'Hai điện trở $R_1 = 6\\,\\Omega$ và $R_2 = 3\\,\\Omega$ mắc song song có điện trở tương đương bằng:',
        options: [{ key: 'A', textMd: '$9\\,\\Omega$' }, { key: 'B', textMd: '$2\\,\\Omega$' }, { key: 'C', textMd: '$4{,}5\\,\\Omega$' }, { key: 'D', textMd: '$1{,}5\\,\\Omega$' }],
        correctAnswer: { key: 'B' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
        solutionMd: '$R_{tđ} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{6\\cdot 3}{6+3} = 2\\,\\Omega$.',
      },
      {
        id: 'khtn9-5', examId: 'exam-khtn9-7991', sectionIndex: 1, sectionLabel: 'Phần I · MCQ (Hóa học)', questionOrder: 5,
        questionType: 'MCQ', subDiscipline: 'HOA_HOC', cognitiveLevel: 'HIEU', topicTag: 'Hợp chất hữu cơ', relatedLessonId: 'les-hoa-iupac-ir',
        promptMd: 'Chất nào sau đây làm mất màu dung dịch nước bromine ($\\ce{Br2}$) ở điều kiện thường?',
        options: [{ key: 'A', textMd: 'Methane ($\\ce{CH4}$)' }, { key: 'B', textMd: 'Ethylene ($\\ce{C2H4}$)' }, { key: 'C', textMd: 'Ethane ($\\ce{C2H6}$)' }, { key: 'D', textMd: 'Carbon dioxide ($\\ce{CO2}$)' }],
        correctAnswer: { key: 'B' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
        solutionMd: 'Ethylene ($\\ce{CH2=CH2}$) có liên kết đôi $\\text{C=C}$ tham gia phản ứng cộng với $\\ce{Br2}$.',
      },
      {
        id: 'khtn9-6', examId: 'exam-khtn9-7991', sectionIndex: 1, sectionLabel: 'Phần I · MCQ (Sinh học)', questionOrder: 6,
        questionType: 'MCQ', subDiscipline: 'SINH_HOC', cognitiveLevel: 'HIEU', topicTag: 'DNA & RNA', relatedLessonId: 'les-sinh12-phahe',
        promptMd: 'Một đoạn mạch đơn DNA có trình tự `5’-A-T-G-C-3’`. Trình tự mạch bổ sung tương ứng là:',
        options: [{ key: 'A', textMd: '`3’-T-A-C-G-5’`' }, { key: 'B', textMd: '`3’-U-A-C-G-5’`' }, { key: 'C', textMd: '`3’-A-T-G-C-5’`' }, { key: 'D', textMd: '`3’-G-C-A-T-5’`' }],
        correctAnswer: { key: 'A' }, maxScore: 0.5, scoringRule: { mode: 'ALL_OR_NOTHING', points: 0.5 },
        solutionMd: 'Theo nguyên tắc bổ sung DNA: $A - T$, $G - C \\Rightarrow$ `3’-T-A-C-G-5’`.',
      },
      // Phần II: 2 True/False
      {
        id: 'khtn9-7', examId: 'exam-khtn9-7991', sectionIndex: 2, sectionLabel: 'Phần II · Đúng/Sai (Hóa học)', questionOrder: 7,
        questionType: 'TRUE_FALSE', subDiscipline: 'HOA_HOC', cognitiveLevel: 'HIEU', topicTag: 'Danh pháp IUPAC', relatedLessonId: 'les-hoa-iupac-ir',
        promptMd: 'Cho lá kẽm ($\\ce{Zn}$) vào dung dịch hydrochloric acid ($\\ce{HCl}$) loãng dư. Xét các nhận định:',
        options: [
          { key: 'a', textMd: 'Có bọt khí không màu thoát ra là khí Hydrogen ($\\ce{H2}$).' },
          { key: 'b', textMd: 'Muối tạo thành có tên IUPAC là Zinc chloride ($\\ce{ZnCl2}$).' },
          { key: 'c', textMd: 'Thay $\\ce{Zn}$ bằng đồng ($\\ce{Cu}$) vẫn thu được khí $\\ce{H2}$.' },
          { key: 'd', textMd: 'Nếu dùng $0{,}1\\text{ mol}$ $\\ce{Zn}$ phản ứng hết thì thu được $2{,}479\\text{ L}$ khí $\\ce{H2}$ (đkc).' },
        ],
        correctAnswer: { a: true, b: true, c: false, d: true },
        maxScore: 1.0, scoringRule: TF_RULE,
        solutionMd: 'a, b Đúng. c) Sai vì $\\ce{Cu}$ đứng sau $\\ce{H}$ nên không phản ứng với $\\ce{HCl}$. d) Ở điều kiện chuẩn GDPT 2018 ($25^\\circ\\text{C}, 1\\text{ bar}$), $1\\text{ mol khí} = 24{,}79\\text{ L} \\Rightarrow 0{,}1\\times 24{,}79 = 2{,}479\\text{ L}$ (Đúng!).',
        quickTipMd: 'Cảnh giác bẫy GDPT 2018: Thể tích mol khí ở điều kiện chuẩn là **$24{,}79\\text{ L}$** (không còn dùng $22{,}4\\text{ L}$ cũ)!',
      },
      {
        id: 'khtn9-8', examId: 'exam-khtn9-7991', sectionIndex: 2, sectionLabel: 'Phần II · Đúng/Sai (Vật lí)', questionOrder: 8,
        questionType: 'TRUE_FALSE', subDiscipline: 'VAT_LI', cognitiveLevel: 'HIEU', topicTag: 'Quang học & Mạch điện', relatedLessonId: 'les-ly12-khilituong',
        promptMd: 'Đặt một bóng đèn ghi $12\\text{ V} - 6\\text{ W}$ vào hiệu điện thế đúng định mức $U = 12\\text{ V}$.',
        options: [
          { key: 'a', textMd: 'Cường độ dòng điện qua đèn là $0{,}5\\text{ A}$.' },
          { key: 'b', textMd: 'Điện trở của đèn khi sáng bình thường là $24\\,\\Omega$.' },
          { key: 'c', textMd: 'Trong $10\\text{ phút}$, điện năng đèn tiêu thụ là $3\\,600\\text{ J}$.' },
          { key: 'd', textMd: 'Nếu đặt vào hiệu điện thế $6\\text{ V}$, đèn vẫn sáng với công suất $6\\text{ W}$.' },
        ],
        correctAnswer: { a: true, b: true, c: true, d: false },
        maxScore: 1.0, scoringRule: TF_RULE,
        solutionMd: '$I = P/U = 0{,}5\\text{ A}$; $R = U/I = 24\\,\\Omega$; $A = P\\cdot t = 6\\times 600 = 3600\\text{ J}$; d Sai vì $U$ giảm một nửa thì $P$ giảm 4 lần.',
      },
      // Phần III: 4 Short Answer (0.5đ each = 2.0đ)
      {
        id: 'khtn9-9', examId: 'exam-khtn9-7991', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn (Vật lí)', questionOrder: 9,
        questionType: 'SHORT_ANSWER', subDiscipline: 'VAT_LI', cognitiveLevel: 'HIEU', topicTag: 'Năng lượng cơ học', relatedLessonId: 'les-ly12-khilituong',
        promptMd: 'Một cần cẩu nâng kiện hàng trọng lượng $5\\,000\\text{ N}$ lên cao $6\\text{ m}$ trong $10\\text{ s}$. Tính công suất cần cẩu theo đơn vị $\\text{kW}$.',
        correctAnswer: { accepted: ['3', '3.0', '3,0'], numericValue: 3, tolerance: 0.01, unit: 'kW' },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$\\mathcal{P} = \\frac{F\\cdot s}{t} = \\frac{5000\\cdot 6}{10} = 3000\\text{ W} = 3\\text{ kW}$.',
      },
      {
        id: 'khtn9-10', examId: 'exam-khtn9-7991', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn (Hóa học)', questionOrder: 10,
        questionType: 'SHORT_ANSWER', subDiscipline: 'HOA_HOC', cognitiveLevel: 'HIEU', topicTag: 'Danh pháp IUPAC', relatedLessonId: 'les-hoa-iupac-ir',
        promptMd: 'Tính khối lượng mol ($\\text{g/mol}$) của Sulfuric acid ($\\ce{H2SO4}$), biết $H=1, S=32, O=16$.',
        correctAnswer: { accepted: ['98'], numericValue: 98, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$M(\\ce{H2SO4}) = 2\\cdot 1 + 32 + 4\\cdot 16 = 98\\text{ g/mol}$.',
      },
      {
        id: 'khtn9-11', examId: 'exam-khtn9-7991', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn (Sinh học)', questionOrder: 11,
        questionType: 'SHORT_ANSWER', subDiscipline: 'SINH_HOC', cognitiveLevel: 'HIEU', topicTag: 'DNA & RNA', relatedLessonId: 'les-sinh12-phahe',
        promptMd: 'Một gen có tổng $1\\,200$ nucleotide, trong đó số nucleotide loại $A = 240$. Tính số nucleotide loại $G$ của gen.',
        correctAnswer: { accepted: ['360'], numericValue: 360, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: '$2A + 2G = 1200 \\Rightarrow A + G = 600 \\Rightarrow G = 600 - 240 = 360$.',
      },
      {
        id: 'khtn9-12', examId: 'exam-khtn9-7991', sectionIndex: 3, sectionLabel: 'Phần III · Trả lời ngắn (Hóa học)', questionOrder: 12,
        questionType: 'SHORT_ANSWER', subDiscipline: 'HOA_HOC', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hợp chất hữu cơ', relatedLessonId: 'les-hoa-iupac-ir',
        promptMd: 'Đốt cháy hoàn toàn $0{,}2\\text{ mol}$ Ethylic alcohol ($\\ce{C2H5OH}$) thu được bao nhiêu mol $\\ce{CO2}$?',
        correctAnswer: { accepted: ['0.4', '0,4'], numericValue: 0.4, tolerance: 0.01 },
        maxScore: 0.5, scoringRule: { mode: 'SHORT_ANSWER_TOLERANCE', points: 0.5, tolerance: 0.01 },
        solutionMd: 'Bảo toàn nguyên tố Carbon: $n_{\\ce{CO2}} = 2 \\cdot n_{\\ce{C2H5OH}} = 2 \\cdot 0{,}2 = 0{,}4\\text{ mol}$.',
      },
      // Phần IV: 2 Essay (3.0đ)
      {
        id: 'khtn9-13', examId: 'exam-khtn9-7991', sectionIndex: 4, sectionLabel: 'Phần IV · Tự luận (Hóa học · 1,5đ)', questionOrder: 13,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', subDiscipline: 'HOA_HOC', cognitiveLevel: 'VAN_DUNG', topicTag: 'Hợp chất hữu cơ', relatedLessonId: 'les-hoa-iupac-ir',
        promptMd: 'Viết phương trình hóa học phản ứng ester hóa giữa Acetic acid ($\\ce{CH3COOH}$) và Ethylic alcohol ($\\ce{C2H5OH}$) (ghi rõ điều kiện xúc tác) và gọi tên sản phẩm theo IUPAC.',
        correctAnswer: { sampleAnswerMd: '$\\ce{CH3COOH + C2H5OH <=>[H2SO4 đ, t^o] CH3COOC2H5 + H2O}$. Tên sản phẩm: Ethyl acetate (hoặc Ethyl ethanoate).', allowHandwrittenImage: true },
        maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [{ id: 'r1', label: 'PTHH thuận nghịch & xúc tác', maxScore: 1.0, description: 'Có mũi tên 2 chiều và H₂SO₄ đặc, t°.' }, { id: 'r2', label: 'Tên IUPAC sản phẩm', maxScore: 0.5, description: 'Ethyl acetate / Ethyl ethanoate.' }],
        solutionMd: '$\\ce{CH3COOH + C2H5OH <=>[H2SO4 đ, t^o] CH3COOC2H5 + H2O}$ (Ethyl acetate).',
      },
      {
        id: 'khtn9-14', examId: 'exam-khtn9-7991', sectionIndex: 4, sectionLabel: 'Phần IV · Tự luận (Sinh học · 1,5đ)', questionOrder: 14,
        questionType: 'ESSAY', essayKind: 'STEM_STEP_BY_STEP', subDiscipline: 'SINH_HOC', cognitiveLevel: 'VAN_DUNG', topicTag: 'Di truyền Mendel', relatedLessonId: 'les-sinh12-phahe',
        promptMd: 'Ở người, mắt nâu ($A$) trội hoàn toàn so với mắt xanh ($a$). Bố mẹ đều mắt nâu sinh ra người con đầu lòng mắt xanh. Xác định kiểu gen của bố mẹ và tính xác suất sinh đứa con thứ hai có mắt nâu.',
        correctAnswer: { sampleAnswerMd: 'Con mắt xanh ($aa$) nhận $a$ từ cả bố và mẹ → Bố mẹ đều có kiểu gen $Aa$. Phép lai $Aa \\times Aa \\to \\frac{3}{4}$ mắt nâu ($75\\%$).', allowHandwrittenImage: true },
        maxScore: 1.5, scoringRule: { mode: 'RUBRIC_AI', maxPoints: 1.5 },
        rubric: [{ id: 'r1', label: 'Lập luận kiểu gen bố mẹ Aa', maxScore: 0.75, description: 'Suy từ con đồng hợp lặn aa.' }, { id: 'r2', label: 'Sơ đồ lai & Xác suất 75%', maxScore: 0.75, description: '3/4 = 75% mắt nâu.' }],
        solutionMd: 'Bố mẹ: $Aa \\times Aa \\Rightarrow$ Xác suất con thứ hai mắt nâu $= \\frac{3}{4} = 75\\%$.',
      },
    ],
  },

  // =========================================================================
  // 5. MINI-TEST ĐGNL ĐHQG-HCM (V-ACT · 20 CÂU ĐỦ 3 PHẦN · MÔ PHỎNG IRT 1200)
  // =========================================================================
  {
    id: 'exam-vact-mini-20',
    slug: 'vact-hcm-mini-20',
    title: 'Mini-Test ĐGNL ĐHQG-HCM (V-ACT · 20 Câu · Quy đổi IRT 1200đ)',
    preset: 'VACT_HCM',
    grade: 12,
    subjectCode: 'VACT_COMBINED',
    schoolYear: '2026-2027',
    durationMinutes: 30,
    totalScore: 1200,
    hcmContextTags: ['ĐHQG-HCM V-ACT', 'Tư duy khoa học', 'Chấm IRT 1200đ'],
    isOfficialSample: true,
    sections: [
      { sectionIndex: 1, title: 'Phần 1 · Sử dụng Ngôn ngữ (6 câu: TV + TA)', questionType: 'MCQ', questionCount: 6, totalPoints: 360, scoringNote: 'Trọng số IRT theo độ khó' },
      { sectionIndex: 2, title: 'Phần 2 · Toán học (6 câu)', questionType: 'MCQ', questionCount: 6, totalPoints: 360, scoringNote: 'Tư duy định lượng & thực tiễn' },
      { sectionIndex: 3, title: 'Phần 3 · Tư duy khoa học (8 câu: Logic–Số liệu + Suy luận KH)', questionType: 'MCQ', questionCount: 8, totalPoints: 480, scoringNote: 'Đọc bảng số liệu & thí nghiệm' },
    ],
    questions: [
      // Phần 1: Ngôn ngữ (6 câu: 3 TV + 3 TA)
      {
        id: 'vact-1', examId: 'exam-vact-mini-20', sectionIndex: 1, sectionLabel: 'Phần 1 · Tiếng Việt', questionOrder: 1,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Ngôn ngữ Tiếng Việt', relatedLessonId: 'les-van-nlxh-pasr',
        promptMd: 'Từ nào sau đây viết **ĐÚNG** chính tả tiếng Việt?',
        options: [{ key: 'A', textMd: 'Chỉnh chu' }, { key: 'B', textMd: 'Chỉn chu' }, { key: 'C', textMd: 'Trỉn chu' }, { key: 'D', textMd: 'Chĩnh chu' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: -0.6 },
        solutionMd: 'Từ chuẩn chính tả là **chỉn chu** (cẩn thận, chu đáo).',
      },
      {
        id: 'vact-2', examId: 'exam-vact-mini-20', sectionIndex: 1, sectionLabel: 'Phần 1 · Tiếng Việt', questionOrder: 2,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Ngôn ngữ Tiếng Việt', relatedLessonId: 'les-van-nlxh-pasr',
        promptMd: 'Câu nào sau đây mắc lỗi **logic – kết hợp từ**?',
        options: [
          { key: 'A', textMd: 'Tuyến Metro số 1 góp phần giảm ùn tắc giao thông khu Đông TP.HCM.' },
          { key: 'B', textMd: 'Nhờ nỗ lực không ngừng, đội tuyển đã đạt thành tích xuất sắc.' },
          { key: 'C', textMd: 'Họ đang khẩn trương cứu hộ những nạn nhân đã thiệt mạng.' },
          { key: 'D', textMd: 'Đọc sách mỗi ngày giúp mở rộng vốn từ và chiều sâu tư duy.' },
        ],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.2 },
        solutionMd: '“Cứu hộ” dùng cho người còn sống/đang gặp nguy hiểm, không kết hợp với “đã thiệt mạng”.',
      },
      {
        id: 'vact-3', examId: 'exam-vact-mini-20', sectionIndex: 1, sectionLabel: 'Phần 1 · Tiếng Việt', questionOrder: 3,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Ngôn ngữ Tiếng Việt', relatedLessonId: 'les-van-nlxh-pasr',
        promptMd: 'Thành ngữ nào đồng nghĩa với *"vô ích, tốn công mà không đem lại kết quả"*?',
        options: [{ key: 'A', textMd: 'Dã tràng xe cát' }, { key: 'B', textMd: 'Nước chảy đá mòn' }, { key: 'C', textMd: 'Góp gió thành bão' }, { key: 'D', textMd: 'Một cây làm chẳng nên non' }],
        correctAnswer: { key: 'A' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: -0.2 },
        solutionMd: '**Dã tràng xe cát** chỉ công việc nhọc nhằn nhưng uổng công vô ích.',
      },
      {
        id: 'vact-4', examId: 'exam-vact-mini-20', sectionIndex: 1, sectionLabel: 'Phần 1 · Tiếng Anh', questionOrder: 4,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Ngôn ngữ Tiếng Anh',
        promptMd: 'Choose the correct option: *Had Ho Chi Minh City expanded its metro network earlier, urban congestion ______ significantly.*',
        options: [{ key: 'A', textMd: 'will decrease' }, { key: 'B', textMd: 'would decrease' }, { key: 'C', textMd: 'would have decreased' }, { key: 'D', textMd: 'decreased' }],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.4 },
        solutionMd: 'Đảo ngữ câu điều kiện loại 3 (*Had + S + V3, S + would have + V3*).',
      },
      {
        id: 'vact-5', examId: 'exam-vact-mini-20', sectionIndex: 1, sectionLabel: 'Phần 1 · Tiếng Anh', questionOrder: 5,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Ngôn ngữ Tiếng Anh',
        promptMd: 'Which word is **CLOSEST** in meaning to *ubiquitous* in *"Smartphones have become ubiquitous among high schoolers"*?',
        options: [{ key: 'A', textMd: 'rare' }, { key: 'B', textMd: 'everywhere' }, { key: 'C', textMd: 'expensive' }, { key: 'D', textMd: 'outdated' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.6 },
        solutionMd: '*Ubiquitous* = có mặt ở khắp mọi nơi (*everywhere*).',
      },
      {
        id: 'vact-6', examId: 'exam-vact-mini-20', sectionIndex: 1, sectionLabel: 'Phần 1 · Tiếng Anh', questionOrder: 6,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Ngôn ngữ Tiếng Anh',
        promptMd: 'Identify the error: *Neither the teacher nor the students **was** aware of the schedule change.*',
        options: [{ key: 'A', textMd: 'Neither' }, { key: 'B', textMd: 'nor' }, { key: 'C', textMd: 'was' }, { key: 'D', textMd: 'aware of' }],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.3 },
        solutionMd: 'Với *Neither A nor B*, động từ chia theo chủ ngữ gần nhất (*students* số nhiều → **were**).',
      },
      // Phần 2: Toán học (6 câu)
      {
        id: 'vact-7', examId: 'exam-vact-mini-20', sectionIndex: 2, sectionLabel: 'Phần 2 · Toán học', questionOrder: 7,
        questionType: 'MCQ', cognitiveLevel: 'BIET', topicTag: 'Tư duy Toán V-ACT', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Giá trị của $x$ thỏa mãn $2^{x+1} = 32$ là:',
        options: [{ key: 'A', textMd: '$3$' }, { key: 'B', textMd: '$4$' }, { key: 'C', textMd: '$5$' }, { key: 'D', textMd: '$6$' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: -0.5 },
        solutionMd: '$2^{x+1} = 2^5 \\Rightarrow x + 1 = 5 \\Rightarrow x = 4$.',
      },
      {
        id: 'vact-8', examId: 'exam-vact-mini-20', sectionIndex: 2, sectionLabel: 'Phần 2 · Toán học', questionOrder: 8,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Tư duy Toán V-ACT', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Một nhóm có $5$ nam và $4$ nữ. Có bao nhiêu cách chọn $3$ học sinh sao cho có **ít nhất $1$ nữ**?',
        options: [{ key: 'A', textMd: '$74$' }, { key: 'B', textMd: '$84$' }, { key: 'C', textMd: '$60$' }, { key: 'D', textMd: '$10$' }],
        correctAnswer: { key: 'A' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.5 },
        solutionMd: 'Phần bù: $C_9^3 - C_5^3 = 84 - 10 = 74$ cách.',
      },
      {
        id: 'vact-9', examId: 'exam-vact-mini-20', sectionIndex: 2, sectionLabel: 'Phần 2 · Toán học', questionOrder: 9,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Tư duy Toán V-ACT', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Gửi tiết kiệm $100$ triệu đồng lãi suất kép $6\\%$/năm. Sau $2$ năm số tiền thu về (cả gốc và lãi) là:',
        options: [{ key: 'A', textMd: '$112$ triệu' }, { key: 'B', textMd: '$112{,}36$ triệu' }, { key: 'C', textMd: '$112{,}6$ triệu' }, { key: 'D', textMd: '$118$ triệu' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.1 },
        solutionMd: '$T = 100(1 + 0{,}06)^2 = 112{,}36$ triệu đồng.',
      },
      {
        id: 'vact-10', examId: 'exam-vact-mini-20', sectionIndex: 2, sectionLabel: 'Phần 2 · Toán học', questionOrder: 10,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Tư duy Toán V-ACT', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Số nghiệm nguyên của bất phương trình $x^2 - 5x + 4 \\le 0$ là:',
        options: [{ key: 'A', textMd: '$2$' }, { key: 'B', textMd: '$3$' }, { key: 'C', textMd: '$4$' }, { key: 'D', textMd: '$5$' }],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.2 },
        solutionMd: '$1 \\le x \\le 4 \\Rightarrow x \\in \\{1; 2; 3; 4\\}$ (4 nghiệm nguyên).',
      },
      {
        id: 'vact-11', examId: 'exam-vact-mini-20', sectionIndex: 2, sectionLabel: 'Phần 2 · Toán học', questionOrder: 11,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Tư duy Toán V-ACT', relatedLessonId: 'les-toan12-bayes',
        promptMd: 'Tung đồng thời $2$ con xúc xắc cân đối. Xác suất để tổng số chấm bằng $8$ là:',
        options: [{ key: 'A', textMd: '$\\frac{1}{6}$' }, { key: 'B', textMd: '$\\frac{5}{36}$' }, { key: 'C', textMd: '$\\frac{1}{9}$' }, { key: 'D', textMd: '$\\frac{1}{12}$' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.7 },
        solutionMd: 'Các cặp có tổng $8$: $(2;6),(3;5),(4;4),(5;3),(6;2)$ → $5/36$.',
      },
      {
        id: 'vact-12', examId: 'exam-vact-mini-20', sectionIndex: 2, sectionLabel: 'Phần 2 · Toán học', questionOrder: 12,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Tư duy Toán V-ACT', relatedLessonId: 'les-toan12-gheptrục',
        promptMd: 'Một hình lập phương có diện tích toàn phần bằng $96\\text{ cm}^2$. Thể tích hình lập phương đó là:',
        options: [{ key: 'A', textMd: '$16\\text{ cm}^3$' }, { key: 'B', textMd: '$32\\text{ cm}^3$' }, { key: 'C', textMd: '$64\\text{ cm}^3$' }, { key: 'D', textMd: '$128\\text{ cm}^3$' }],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.4 },
        solutionMd: '$6a^2 = 96 \\Rightarrow a = 4\\text{ cm} \\Rightarrow V = 4^3 = 64\\text{ cm}^3$.',
      },
      // Phần 3: Tư duy khoa học (8 câu: 4 Logic & Số liệu + 4 Suy luận khoa học)
      {
        id: 'vact-13', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Logic & Số liệu', questionOrder: 13,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Logic – Phân tích số liệu',
        stimulusMd: 'Năm bạn An, Bình, Chi, Dũng, Em xếp hàng một: An đứng trước Bình; Chi đứng ngay sau Dũng; Em đứng cuối hàng; Bình đứng thứ hai.',
        promptMd: 'Hỏi bạn nào đứng ở vị trí **đầu tiên (thứ nhất)**?',
        options: [{ key: 'A', textMd: 'An' }, { key: 'B', textMd: 'Chi' }, { key: 'C', textMd: 'Dũng' }, { key: 'D', textMd: 'Bình' }],
        correctAnswer: { key: 'A' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.6 },
        solutionMd: 'Bình ở vị trí 2, An đứng trước Bình → An bắt buộc ở vị trí 1 (thứ tự: An – Bình – Dũng – Chi – Em).',
      },
      {
        id: 'vact-14', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Logic & Số liệu', questionOrder: 14,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Logic – Phân tích số liệu',
        mediaConfig: {
          type: 'table',
          caption: 'Lượng hành khách Metro số 1 TP.HCM (nghìn lượt/ngày)',
          tableData: {
            headers: ['Quý', 'Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'],
            rows: [['Lượt khách (nghìn)', '80', '100', '125', '150']],
          },
        },
        promptMd: 'Dựa vào bảng số liệu trên, lượng khách Quý 4 tăng bao nhiêu phần trăm so với Quý 2?',
        options: [{ key: 'A', textMd: '$25\\%$' }, { key: 'B', textMd: '$40\\%$' }, { key: 'C', textMd: '$50\\%$' }, { key: 'D', textMd: '$87{,}5\\%$' }],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.5 },
        solutionMd: 'Tăng $\\frac{150 - 100}{100}\\cdot 100\\% = 50\\%$.',
      },
      {
        id: 'vact-15', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Logic & Số liệu', questionOrder: 15,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Logic – Phân tích số liệu',
        promptMd: 'Mệnh đề: *"Nếu trời mưa thì đường trơn"* là đúng. Mệnh đề nào sau đây **CHẮC CHẮN ĐÚNG**?',
        options: [
          { key: 'A', textMd: 'Nếu đường trơn thì trời mưa.' },
          { key: 'B', textMd: 'Nếu trời không mưa thì đường không trơn.' },
          { key: 'C', textMd: 'Nếu đường không trơn thì trời không mưa.' },
          { key: 'D', textMd: 'Đường luôn trơn.' },
        ],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.9 },
        solutionMd: 'Mệnh đề phản đảo: $(P \\Rightarrow Q) \\Leftrightarrow (\\overline{Q} \\Rightarrow \\overline{P})$.',
      },
      {
        id: 'vact-16', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Logic & Số liệu', questionOrder: 16,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Logic – Phân tích số liệu',
        promptMd: 'Số tiếp theo trong dãy quy luật: $2,\\; 6,\\; 12,\\; 20,\\; 30,\\; ?$',
        options: [{ key: 'A', textMd: '$38$' }, { key: 'B', textMd: '$40$' }, { key: 'C', textMd: '$42$' }, { key: 'D', textMd: '$44$' }],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.3 },
        solutionMd: 'Quy luật $n(n+1)$: $1\\cdot 2, 2\\cdot 3, 3\\cdot 4, 4\\cdot 5, 5\\cdot 6 \\Rightarrow 6\\cdot 7 = 42$.',
      },
      {
        id: 'vact-17', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Suy luận Khoa học', questionOrder: 17,
        questionType: 'MCQ', cognitiveLevel: 'HIEU', topicTag: 'Suy luận Khoa học', relatedLessonId: 'les-ly12-khilituong',
        promptMd: 'Nén đẳng nhiệt một khối khí lí tưởng sao cho thể tích giảm một nửa ($V_2 = V_1/2$). Áp suất của khối khí sẽ:',
        options: [{ key: 'A', textMd: 'Giảm một nửa' }, { key: 'B', textMd: 'Tăng gấp đôi' }, { key: 'C', textMd: 'Không đổi' }, { key: 'D', textMd: 'Tăng 4 lần' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.2 },
        solutionMd: 'Định luật Boyle ($pV = \\text{const}$): $V$ giảm $2$ lần thì $p$ tăng $2$ lần.',
      },
      {
        id: 'vact-18', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Suy luận Khoa học', questionOrder: 18,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Suy luận Khoa học', relatedLessonId: 'les-hoa-iupac-ir',
        promptMd: 'Phổ hồng ngoại (IR) của hợp chất hữu cơ $X$ có peak nhọn, mạnh ở $1720\\text{ cm}^{-1}$ và **không** có vùng tù rộng ở $3300\\text{–}3600\\text{ cm}^{-1}$. $X$ có thể là:',
        options: [{ key: 'A', textMd: 'Ethanol ($\\ce{C2H5OH}$)' }, { key: 'B', textMd: 'Acetic acid ($\\ce{CH3COOH}$)' }, { key: 'C', textMd: 'Ethyl acetate ($\\ce{CH3COOC2H5}$)' }, { key: 'D', textMd: 'Methane ($\\ce{CH4}$)' }],
        correctAnswer: { key: 'C' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 1.1 },
        solutionMd: 'Có nhóm $C=O$ ($1720\\text{ cm}^{-1}$) nhưng không có $-OH$ ($3300\\text{–}3600\\text{ cm}^{-1}$) → Ester (**Ethyl acetate**).',
      },
      {
        id: 'vact-19', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Suy luận Khoa học', questionOrder: 19,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Suy luận Khoa học', relatedLessonId: 'les-sinh12-phahe',
        promptMd: 'Trong một phả hệ, cặp vợ chồng đều bình thường sinh ra một người con gái bị bệnh di truyền hiếm gặp. Quy luật di truyền phù hợp nhất là:',
        options: [{ key: 'A', textMd: 'Gen trội trên NST thường' }, { key: 'B', textMd: 'Gen lặn trên NST thường' }, { key: 'C', textMd: 'Gen lặn trên NST X' }, { key: 'D', textMd: 'Gen trên NST Y' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 1.0 },
        solutionMd: 'Bố mẹ bình thường sinh con bệnh → Gen lặn. Bố bình thường sinh con gái bệnh → loại X lặn → **Gen lặn trên NST thường**.',
      },
      {
        id: 'vact-20', examId: 'exam-vact-mini-20', sectionIndex: 3, sectionLabel: 'Phần 3 · Suy luận Khoa học', questionOrder: 20,
        questionType: 'MCQ', cognitiveLevel: 'VAN_DUNG', topicTag: 'Suy luận Khoa học', relatedLessonId: 'les-ly12-khilituong',
        promptMd: 'Đun nóng $1\\text{ kg}$ nước ($c = 4\\,200\\text{ J/(kg}\\cdot\\text{K)}$) từ $25^\\circ\\text{C}$ lên $75^\\circ\\text{C}$. Nhiệt lượng nước thu vào bằng:',
        options: [{ key: 'A', textMd: '$105\\text{ kJ}$' }, { key: 'B', textMd: '$210\\text{ kJ}$' }, { key: 'C', textMd: '$315\\text{ kJ}$' }, { key: 'D', textMd: '$420\\text{ kJ}$' }],
        correctAnswer: { key: 'B' }, maxScore: 60, scoringRule: { mode: 'VACT_IRT', baseWeight: 1, irtDifficulty: 0.4 },
        solutionMd: '$Q = mc\\Delta t = 1 \\cdot 4200 \\cdot (75 - 25) = 210\\,000\\text{ J} = 210\\text{ kJ}$.',
      },
    ],
  },

  // =========================================================================
  // 6. BỘ ĐỀ CHÍNH THỨC TOÁN TS10 TP.HCM 2025 & 2026 (2 ĐỀ ĐỦ 7 BÀI)
  // =========================================================================
  ...GRADE_9_EXAMS_PACK,

  // =========================================================================
  // 7. BỘ 6 ĐỀ TOÁN 12 CHUẨN THẬT (ĐỀ 8, 9, MÃ 101, 102 ĐỀ THẦY HỊP + THPT 2026 + TỔNG ÔN 2027)
  // =========================================================================
  ...GRADE_12_EXAMS_PACK,

  // =========================================================================
  // 8. BỘ 4 ĐỀ ĐA MÔN TN THPT 2027 (VẬT LÍ 12 · HÓA HỌC 12 · SINH HỌC 12 · TIẾNG ANH 12)
  // =========================================================================
  ...MULTI_SUBJECT_EXAMS_PACK,

  // =========================================================================
  // 9. BỘ 60 ĐỀ KIỂM TRA CHƯƠNG · GIỮA KÌ 1 · CUỐI HK1 · GIỮA KÌ 2 · CUỐI HK2 (LỚP 1–12)
  // =========================================================================
  ...PERIODIC_EXAMS_PACK,
]
