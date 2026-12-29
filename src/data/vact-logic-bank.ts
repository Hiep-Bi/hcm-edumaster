export interface VactSectionBlueprint {
  part: string
  title: string
  questionCount: number
  maxPoints: number
  recommendedMinutes: number
  breakdown: string[]
  strategy: string
}

export interface VactLogicTopic {
  id: string
  order: number
  title: string
  shortTitle: string
  frequencyTag: string
  painPoint: string
  coreMethod: string
  formulas: string[]
  steps: string[]
  trapWarning: string
  quickExample: {
    prompt: string
    solution: string
  }
}

export interface VactDrillQuestion {
  id: string
  code: string
  clusterId: string
  topicId: string
  topicLabel: string
  difficulty: 'THONG_HIEU' | 'VAN_DUNG' | 'VAN_DUNG_CAO'
  prompt: string
  options: Array<{ key: 'A' | 'B' | 'C' | 'D'; text: string }>
  answer: 'A' | 'B' | 'C' | 'D'
  hint: string
  steps: string[]
  quickTrick: string
}

export interface VactDrillCluster {
  id: string
  title: string
  subtitle: string
  topicId: string
  contextMd: string
  dataTable?: {
    caption: string
    headers: string[]
    rows: string[][]
  }
  questions: VactDrillQuestion[]
}

/**
 * Cấu trúc chính thức Kỳ thi Đánh giá năng lực ĐHQG-HCM (V-ACT) áp dụng 2025–2027
 * Tổng hợp chuẩn theo thông báo Trung tâm Khảo thí ĐHQG-HCM (120 câu / 150 phút / 1.200 điểm IRT)
 */
export const VACT_2027_BLUEPRINT: VactSectionBlueprint[] = [
  {
    part: 'Phần 1',
    title: 'Sử dụng ngôn ngữ (Tiếng Việt & Tiếng Anh)',
    questionCount: 60,
    maxPoints: 600,
    recommendedMinutes: 55,
    breakdown: [
      '30 câu Tiếng Việt: Đọc hiểu văn bản, từ vựng, lỗi ngữ pháp, phong cách ngôn ngữ, kiến thức văn học.',
      '30 câu Tiếng Anh: Ngữ pháp – cấu trúc, tìm lỗi sai, viết lại câu tương đương, đọc hiểu học thuật.',
    ],
    strategy: 'Làm gọn trong 50–55 phút (~50 giây/câu) để dành quỹ thời gian lớn cho Phần 2 Toán và chùm Logic Phần 3.',
  },
  {
    part: 'Phần 2',
    title: 'Toán học',
    questionCount: 30,
    maxPoints: 300,
    recommendedMinutes: 45,
    breakdown: [
      'Giải tích & Đại số: Hàm số, Mũ – Logarit, Nguyên hàm – Tích phân, Phương trình – Hệ PT, Số phức/Tổ hợp.',
      'Hình học & Xác suất – Thống kê: Oxyz, Hình không gian, Xác suất có điều kiện Bayes, Mẫu số liệu ghép nhóm.',
    ],
    strategy: 'Ưu tiên giải nhanh 22 câu mức Thông hiểu bằng công thức nhanh & Casio, đánh dấu 6–8 câu vận dụng quay lại xử lý sau.',
  },
  {
    part: 'Phần 3',
    title: 'Tư duy khoa học (Logic, Phân tích số liệu & Suy luận khoa học)',
    questionCount: 30,
    maxPoints: 300,
    recommendedMinutes: 50,
    breakdown: [
      '12 câu Logic & Phân tích số liệu: Câu hỏi chùm 3–4 câu (sắp xếp thứ tự, phân công nhóm, bàn tròn, mệnh đề) + đọc bảng/biểu đồ tăng trưởng %.',
      '18 câu Suy luận khoa học: Đọc ngữ cảnh thí nghiệm/thực tế thuộc Vật lí, Hóa học, Sinh học, Lịch sử, Địa lí, Kinh tế – Pháp luật rồi suy luận quy luật.',
    ],
    strategy: 'Không học vẹt dữ kiện rời rạc: luôn ký hiệu hóa ràng buộc Logic ra giấy nháp và kiểm tra đơn vị / năm gốc trong bảng số liệu trước khi bấm máy.',
  },
]

/**
 * 7 Chuyên đề cốt lõi Toán Logic & Phân tích số liệu V-ACT ĐHQG-HCM
 */
export const VACT_LOGIC_TOPICS: VactLogicTopic[] = [
  {
    id: 'logic-menh-de',
    order: 1,
    title: 'Logic Mệnh đề, Phản đảo & Định luật De Morgan',
    shortTitle: 'Mệnh đề & De Morgan',
    frequencyTag: 'Xuất hiện 100% các đợt thi',
    painPoint: 'Học sinh rất hay nhầm giữa mệnh đề ĐẢO ($Q \\Rightarrow P$, KHÔNG tương đương) với mệnh đề PHẢN ĐẢO ($\\overline{Q} \\Rightarrow \\overline{P}$, TƯƠNG ĐƯƠNG), và quên đổi "VÀ" thành "HOẶC" khi phủ định.',
    coreMethod: 'Chuyển câu chữ tiếng Việt thành ký hiệu $P \\Rightarrow Q$, sau đó áp dụng đúng 2 quy tắc thép: Phản đảo và De Morgan.',
    formulas: [
      'Mệnh đề gốc tương đương Phản đảo: $(P \\Rightarrow Q) \\equiv (\\overline{Q} \\Rightarrow \\overline{P})$',
      'Phủ định của "VÀ": $\\overline{P \\land Q} \\equiv \\overline{P} \\lor \\overline{Q}$ (đổi VÀ thành HOẶC)',
      'Phủ định của "HOẶC": $\\overline{P \\lor Q} \\equiv \\overline{P} \\land \\overline{Q}$ (đổi HOẶC thành VÀ)',
      'Mệnh đề $P \\Rightarrow Q$ CHỈ SAI khi $P$ đúng mà $Q$ sai.',
    ],
    steps: [
      'Tách câu thành 2 vế $P$ (sau chữ "Nếu") và $Q$ (sau chữ "thì").',
      'Để tìm mệnh đề tương đương: lật ngược 2 vế và phủ định cả hai ($\\overline{Q} \\Rightarrow \\overline{P}$).',
      'Nếu trong $P$ hoặc $Q$ có chữ "và" / "hoặc", nhớ lật "và ↔ hoặc" theo De Morgan.',
    ],
    trapWarning: 'Bẫy phổ biến nhất: "Nếu $P$ thì $Q$" KHÔNG suy ra "Nếu không $P$ thì không $Q$" (đó là mệnh đề nghịch đảo, KHÔNG tương đương!).',
    quickExample: {
      prompt: 'Cho: "Nếu trời mưa ($P$) thì đường trơn ($Q$)." Mệnh đề nào tương đương?',
      solution: 'Phản đảo $\\overline{Q} \\Rightarrow \\overline{P}$: "Nếu đường KHÔNG trơn thì trời KHÔNG mưa."',
    },
  },
  {
    id: 'logic-sap-xep',
    order: 2,
    title: 'Sắp xếp thứ tự tuyến tính (Chùm 4 câu kinh điển)',
    shortTitle: 'Sắp xếp thứ tự',
    frequencyTag: '3–4 câu/đề (Chùm câu hỏi)',
    painPoint: 'Đọc đi đọc lại đoạn văn dài dễ sót ràng buộc, hoặc cố liệt kê hết mọi hoán vị thay vì dùng điều kiện cố định để khóa vị trí.',
    coreMethod: 'Kẻ ngay dãy ô trống `1 — 2 — 3 — 4 — 5`, ký hiệu hóa từng ràng buộc rồi giải theo thứ tự: Khóa ô cố định → Xử lý khối dính liền → Loại trừ 4 đáp án.',
    formulas: [
      'Thứ hạng cao hơn (đứng trước): $R \\prec M$ (chỉ số của $R$ nhỏ hơn $M$).',
      'Đứng kề nhau (không rõ thứ tự): $[A \\mid B]$ (có 2 dạng $AB$ hoặc $BA$).',
      'Cách đúng $k$ bậc: $\\text{vị trí}(B) = \\text{vị trí}(A) + k$.',
      'Loại trừ câu 1: lấy từng ràng buộc chiếu thẳng vào 4 đáp án A, B, C, D.',
    ],
    steps: [
      'Ký hiệu hóa toàn bộ dữ kiện gốc trong 20 giây đầu tiên.',
      'Ở câu 1 ("Thứ tự nào hợp lệ?"), KHÔNG tự xếp — hãy dùng từng ràng buộc gạch loại đáp án sai.',
      'Ở câu 2–4 (có thêm "Nếu..."), điền ngay giả thiết mới vào dãy ô rồi rút ra phản ứng dây chuyền.',
    ],
    trapWarning: 'Phân biệt cực kỹ câu hỏi "CHẮC CHẮN ĐÚNG" (đúng trong MỌI phương án hợp lệ) với "CÓ THỂ ĐÚNG" (chỉ cần tồn tại 1 phương án thỏa mãn).',
    quickExample: {
      prompt: '5 bạn $M,N,P,Q,R$: $N$ hoặc $Q$ hạng 4; $R$ trước $M$; $P \\neq 3$. Nếu $M$ hạng 2 thì ai hạng 5?',
      solution: 'Vì $R < M = 2 \\implies R = 1$. Hạng 4 là $N/Q$. Do $P \\neq 3$ nên $P$ chỉ còn duy nhất hạng 5!',
    },
  },
  {
    id: 'logic-phan-nhom',
    order: 3,
    title: 'Phân chia nhóm & Lập lịch phân công (Grouping)',
    shortTitle: 'Phân nhóm & Lịch',
    frequencyTag: '3–4 câu/đề (Chùm câu hỏi)',
    painPoint: 'Bị rối khi kết hợp điều kiện số lượng (mỗi nhóm đủ 3 người) với điều kiện kéo theo ("Nếu A vào nhóm 1 thì B vào nhóm 2").',
    coreMethod: 'Kẻ bảng cột Nhóm 1 | Nhóm 2, luôn ghi rõ cả mệnh đề kéo theo lẫn PHẢN ĐẢO của nó, và tận dụng kích thước cặp đi chung (ví dụ $C, D$ luôn cùng nhóm chiếm 2 chỗ!).',
    formulas: [
      'Khối đi chung 2 người ($C = D$): nếu nhóm chỉ còn 1 chỗ trống $\\implies$ cả cặp bắt buộc sang nhóm kia!',
      'Cặp xung khắc ($B \\neq E$): trong bài 2 nhóm, biết 1 người ở nhóm này $\\implies$ người kia lập tức sang nhóm kia.',
      'Đừng quên Phản đảo: $A \\in N_1 \\Rightarrow B \\in N_2$ đồng nghĩa $B \\in N_1 \\Rightarrow A \\in N_2$!',
    ],
    steps: [
      'Ghi rõ sức chứa từng nhóm (ví dụ: Sáng = 3 ô, Chiều = 3 ô).',
      'Đặt các cặp xung khắc ($B / E$) và khối đi chung ($CD$) lên bảng trước.',
      'Mỗi khi 1 nhóm đủ sức chứa, đẩy toàn bộ người còn lại sang nhóm kia ngay lập tức.',
    ],
    trapWarning: 'Học sinh hay quên: điều kiện "Nếu $A$ ở nhóm 1 thì $B$ ở nhóm 2" KHÔNG cấm $A$ và $B$ cùng ở nhóm 2!',
    quickExample: {
      prompt: 'Chia 6 người vào 2 ca (3–3). $A \\in S \\Rightarrow B \\in C$; $C,D$ cùng ca; $B,E$ khác ca. Nếu $A \\in S$, Ca Sáng gồm ai?',
      solution: '$A \\in S \\Rightarrow B \\in C \\Rightarrow E \\in S$. Sáng còn 1 chỗ nên cặp $C,D$ phải sang Chiều $\\implies$ Sáng = `{A, E, F}`.',
    },
  },
  {
    id: 'logic-ban-tron',
    order: 4,
    title: 'Sắp xếp Bàn tròn & Vị trí Đối diện',
    shortTitle: 'Bàn tròn 4–6 ghế',
    frequencyTag: 'Xuất hiện thường xuyên',
    painPoint: 'Nhầm hướng trái/phải quanh bàn tròn và quên công thức số cách xếp $(n-1)!$ khi xoay vòng.',
    coreMethod: 'Vẽ vòng tròn đánh số ghế $1 \\to n$ theo chiều kim đồng hồ, cố định ngay người có nhiều ràng buộc nhất ở ghế số 1 (đỉnh trên cùng).',
    formulas: [
      'Bàn tròn $n$ ghế đều nhau ($n$ chẵn): hai ghế đối diện cách nhau đúng $\\dfrac{n}{2}$ vị trí.',
      'Với bàn 6 ghế ($1..6$): các cặp đối diện là $(1, 4)$, $(2, 5)$, $(3, 6)$.',
      'Số cách xếp $n$ người khác nhau quanh bàn tròn (không phân biệt ghế): $(n - 1)!$.',
    ],
    steps: [
      'Vẽ nhanh vòng tròn 4 hoặc 6 điểm đánh số theo chiều kim đồng hồ.',
      'Cố định cặp đối diện trước (vì ràng buộc đối diện khóa cùng lúc 2 vị trí!).',
      'Điền ràng buộc kề nhau, cuối cùng dùng ràng buộc "không ngồi cạnh" để chốt vị trí còn lại.',
    ],
    trapWarning: 'Với người ngồi quay mặt vào tâm bàn tròn: "bên phải của người ngồi ở đỉnh trên (12h)" là hướng 9h (ngược chiều kim đồng hồ), cần đọc kỹ quy ước chiều của đề!',
    quickExample: {
      prompt: '6 ghế $1..6$ theo chiều kim đồng hồ: $A=1$ đối diện $D$, $B=2$ đối diện $E$, $C$ không ngồi cạnh $D$. $C$ ngồi ghế nào?',
      solution: '$A=1, D=4, B=2, E=5$. Còn ghế 3 và 6; vì $C$ không cạnh $D(4)$ nên $C \\neq 3 \\implies C = 6$!',
    },
  },
  {
    id: 'logic-noi-that-doi',
    order: 5,
    title: 'Suy luận Chân lý (Ai nói thật – Ai nói dối)',
    shortTitle: 'Nói thật – Nói dối',
    frequencyTag: 'Câu phân loại 900–1000đ',
    painPoint: 'Thử mò từng người một cách rời rạc làm tốn thời gian và dễ bỏ sót trường hợp thứ 2 hợp lệ.',
    coreMethod: 'Tìm ngay **cặp phát biểu mâu thuẫn** (1 đúng – 1 sai) hoặc **phản chứng** (giả sử $X$ nói thật → kéo theo chuỗi hệ quả → kiểm tra có tự mâu thuẫn không!).',
    formulas: [
      'Quy tắc vàng: Bất kỳ ai (dù thật hay dối) cũng sẽ tự nhận "Tôi là người nói thật".',
      'Nếu $X$ nói "$Y$ nói dối" $\\implies X$ và $Y$ LUÔN trái ngược nhau (đúng 1 thật, 1 dối).',
      'Nếu đề cho "chỉ có đúng 1 người nói thật" mà thấy 2 câu mâu thuẫn nhau $\\implies$ người nói thật chắc chắn nằm trong 2 người đó, tất cả những người còn lại đều NÓI DỐI!',
    ],
    steps: [
      'Tìm hai phát biểu phủ định trực tiếp nhau trước.',
      'Nếu không có, chia 2 nhánh (Giả sử $A$ nói thật / Giả sử $A$ nói dối) và lập bảng chân trị 3 dòng.',
      'Nhánh nào không gây mâu thuẫn là phương án hợp lệ; đối chiếu cả 2 nhánh để rút kết luận CHẮC CHẮN ĐÚNG.',
    ],
    trapWarning: 'Đừng dừng lại sau khi tìm thấy 1 trường hợp thỏa mãn! Hãy kiểm tra nốt trường hợp còn lại để chắc chắn kết luận đúng trong MỌI trường hợp.',
    quickExample: {
      prompt: '$X$: "$Y$ nói dối". $Y$: "$X$ và $Z$ cùng kiểu". $Z$: "Tôi nói thật". Ai chắc chắn nói dối?',
      solution: 'Cả 2 nhánh ($X$ Thật $\\to Y$ Dối $\\to Z$ Dối; $X$ Dối $\\to Y$ Thật $\\to Z$ Dối) đều cho $Z$ nói dối!',
    },
  },
  {
    id: 'logic-venn',
    order: 6,
    title: 'Biểu đồ Venn 2 & 3 Tập hợp (Nguyên lí Bù trừ)',
    shortTitle: 'Biểu đồ Venn',
    frequencyTag: '2–3 câu Toán & Logic',
    painPoint: 'Cộng trực tiếp 3 tập hợp mà quên trừ phần giao trùng lặp, hoặc nhầm giữa "học Anh và Trung" với "CHỈ học Anh và Trung".',
    coreMethod: 'Vẽ 3 vòng tròn giao nhau và **điền số từ LÕI TRUNG TÂM (giao 3 tập) lan dần ra ngoài** — triệt tiêu 100% lỗi tính trùng!',
    formulas: [
      '2 tập hợp: $|A \\cup B| = |A| + |B| - |A \\cap B|$',
      '3 tập hợp: $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |B \\cap C| - |C \\cap A| + |A \\cap B \\cap C|$',
      'Chỉ thuộc $A$ và $B$ (không thuộc $C$): $|A \\cap B| - |A \\cap B \\cap C|$',
    ],
    steps: [
      'Điền ngay phần lõi giao cả 3 tập ($x = |A \\cap B \\cap C|$) vào giữa.',
      'Trừ đi $x$ để tìm 3 vùng "chỉ giao đúng 2 tập".',
      'Lấy tổng từng vòng tròn trừ đi 3 vùng giao nằm bên trong nó để ra vùng "chỉ đúng 1 tập".',
    ],
    trapWarning: 'Cẩn thận câu hỏi cho tổng số thành viên CLB có bao gồm nhóm "không tham gia môn nào" — phải trừ nhóm đó trước khi áp dụng công thức $|A \\cup B \\cup C|$!',
    quickExample: {
      prompt: '40 HS: 25 thích Toán, 20 thích Văn, 5 không thích cả hai. Bao nhiêu HS thích cả hai môn?',
      solution: 'Số HS thích ít nhất 1 môn $= 40 - 5 = 35$. Vậy $|T \\cap V| = 25 + 20 - 35 = 10$ HS.',
    },
  },
  {
    id: 'phan-tich-so-lieu',
    order: 7,
    title: 'Phân tích Số liệu, Biểu đồ & Tăng trưởng Phần trăm',
    shortTitle: 'Phân tích số liệu',
    frequencyTag: '4–6 câu/đề (Chắc chắn có!)',
    painPoint: 'Nhầm mẫu số năm gốc $B$, nhầm giữa "tăng thêm %" (tốc độ tăng trưởng) với "tăng thêm điểm phần trăm", và bỏ sót đơn vị ở tiêu đề bảng (nghìn tấn / tỉ đồng).',
    coreMethod: 'Soi tiêu đề & đơn vị bảng trước → Khoanh đúng năm gốc $B$ làm mẫu số → Áp dụng công thức chuẩn và làm tròn ước lượng để chốt đáp án trong 20 giây.',
    formulas: [
      'Tốc độ tăng trưởng (%): $\\dfrac{A - B}{B} \\times 100\\%$ ($B$ là năm gốc đứng sau chữ "so với")',
      'Mức tăng tuyệt đối: $A - B$ (giữ nguyên đơn vị gốc của bảng)',
      'Điểm phần trăm (khi dữ liệu là tỉ trọng %): $\\%A - \\%B$ (KHÔNG chia cho $\\%B$!)',
      'Tỉ trọng đóng góp vào tăng trưởng: $\\dfrac{\\Delta(\\text{thành phần})}{\\Delta(\\text{tổng})} \\times 100\\%$',
      'Tăng trưởng kép bình quân năm (CAGR): $\\left(\\dfrac{A_{\\text{cuối}}}{A_{\\text{đầu}}}\\right)^{1/n} - 1$',
    ],
    steps: [
      'Đọc câu hỏi trước để biết chính xác cần tra cột nào, dòng nào trong bảng/biểu đồ.',
      'Gạch chân cụm "so với năm X" → đặt giá trị năm X xuống mẫu số.',
      'Ước lượng nhanh (làm tròn 2–3 chữ số có nghĩa) để loại ngay 2–3 đáp án lệch xa.',
    ],
    trapWarning: 'Bẫy kinh điển ĐGNL: Tỉ trọng tăng từ $40\\%$ lên $50\\%$ là tăng **$10$ điểm phần trăm** (nhưng tốc độ tăng của tỉ trọng đó là $25\\%$). Đọc kỹ đơn vị ở đáp án!',
    quickExample: {
      prompt: 'Doanh thu tăng từ $400$ tỉ (2021) lên $500$ tỉ (2022). Tính tốc độ tăng trưởng (%).',
      solution: 'Năm gốc $B = 400 \\implies \\dfrac{500 - 400}{400} \\times 100\\% = 25\\%$.',
    },
  },
]

/**
 * 18 Câu hỏi Luyện tập Logic & Phân tích số liệu V-ACT ĐHQG-HCM (4 Chùm thực chiến + 3 Câu kinh điển)
 */
export const VACT_DRILL_CLUSTERS: VactDrillCluster[] = [
  {
    id: 'cluster-ordering',
    title: 'Chùm 1 · Sắp xếp thứ tự Olympic (4 câu chuẩn Đề minh họa ĐHQG-HCM)',
    subtitle: 'Dạng Linear Ordering kinh điển — luyện kỹ năng khóa ô cố định & loại trừ 15 giây',
    topicId: 'logic-sap-xep',
    contextMd:
      'Trong một kỳ thi Olympic học sinh giỏi, 5 giải thưởng cao nhất (từ hạng 1 đến hạng 5, không có đồng hạng) được trao cho 5 học sinh **M, N, P, Q, R**. Biết các ràng buộc sau:\n• (1) **N** hoặc **Q** đạt hạng 4.\n• (2) **R** xếp hạng cao hơn **M** (tức số thứ tự của R nhỏ hơn M).\n• (3) **P** không đạt hạng 3.',
    questions: [
      {
        id: 'vact-q1',
        code: 'VACT-LG01',
        clusterId: 'cluster-ordering',
        topicId: 'logic-sap-xep',
        topicLabel: 'Sắp xếp thứ tự',
        difficulty: 'THONG_HIEU',
        prompt: 'Danh sách nào sau đây có thể là thứ tự xếp hạng hợp lệ từ **hạng 1 đến hạng 5**?',
        options: [
          { key: 'A', text: 'M, P, R, Q, N' },
          { key: 'B', text: 'R, N, P, Q, M' },
          { key: 'C', text: 'R, Q, M, P, N' },
          { key: 'D', text: 'P, R, M, N, Q' },
        ],
        answer: 'D',
        hint: 'Chiếu từng ràng buộc (1), (2), (3) thẳng vào 4 đáp án để gạch loại trong 10 giây.',
        steps: [
          '**Bước 1 (Kiểm tra ĐK 2: R đứng trước M):** Đáp án **A** có M(1) đứng trước R(3) → **LOẠI A**.',
          '**Bước 2 (Kiểm tra ĐK 3: P ≠ hạng 3):** Đáp án **B** có P đứng đúng vị trí 3 → **LOẠI B**.',
          '**Bước 3 (Kiểm tra ĐK 1: hạng 4 là N hoặc Q):** Đáp án **C** có vị trí 4 là P → **LOẠI C**.',
          '**Bước 4 (Kiểm chứng đáp án D — P, R, M, N, Q):** Hạng 4 là N (thỏa ĐK1), R(2) trước M(3) (thỏa ĐK2), P ở hạng 1 ≠ 3 (thỏa ĐK3) → **Chọn D**.',
        ],
        quickTrick: 'Câu 1 của mọi chùm sắp xếp LUÔN giải bằng cách quét từng ràng buộc loại 3 đáp án sai — không bao giờ tự ngồi liệt kê!',
      },
      {
        id: 'vact-q2',
        code: 'VACT-LG02',
        clusterId: 'cluster-ordering',
        topicId: 'logic-sap-xep',
        topicLabel: 'Sắp xếp thứ tự',
        difficulty: 'VAN_DUNG',
        prompt: 'Nếu **Q đạt hạng 5** và **R đạt hạng 2** thì **M** chắc chắn đạt hạng mấy?',
        options: [
          { key: 'A', text: 'Hạng 1' },
          { key: 'B', text: 'Hạng 3' },
          { key: 'C', text: 'Hạng 4' },
          { key: 'D', text: 'Không đủ dữ kiện xác định' },
        ],
        answer: 'B',
        hint: 'Khóa ngay Q = 5 vào ĐK (1) để suy ra N = 4, sau đó đặt R = 2 và xét vị trí còn lại sau R cho M.',
        steps: [
          '**Bước 1 (Khóa hạng 4 từ ĐK1):** ĐK1 buộc hạng 4 là N hoặc Q. Do giả thiết cho Q = 5 nên **N chắc chắn ở hạng 4**.',
          '**Bước 2 (Đặt các vị trí đã cố định lên dãy 5 ô):** `[ 1: ? ] — [ 2: R ] — [ 3: ? ] — [ 4: N ] — [ 5: Q ]`.',
          '**Bước 3 (Dùng ĐK2: R đứng trước M):** Vì R ở vị trí 2 nên M chỉ có thể ở vị trí 3, 4 hoặc 5. Nhưng 4 và 5 đã bị N và Q chiếm → **M bắt buộc ở hạng 3**! (Còn P ở hạng 1, thỏa P ≠ 3).',
        ],
        quickTrick: 'Mỗi giả thiết phụ ở câu 2–4 là chìa khóa khóa cứng ít nhất 2 ô — điền ngay vào 5 ô trống là đáp án hiện ra tức thì.',
      },
      {
        id: 'vact-q3',
        code: 'VACT-LG03',
        clusterId: 'cluster-ordering',
        topicId: 'logic-sap-xep',
        topicLabel: 'Sắp xếp thứ tự',
        difficulty: 'VAN_DUNG_CAO',
        prompt: 'Nếu **M đạt hạng 2** thì khẳng định nào sau đây **CHẮC CHẮN ĐÚNG**?',
        options: [
          { key: 'A', text: 'N đạt hạng 4' },
          { key: 'B', text: 'Q đạt hạng 3' },
          { key: 'C', text: 'R đạt hạng 1 và P đạt hạng 5' },
          { key: 'D', text: 'P đạt hạng 1 và R đạt hạng 3' },
        ],
        answer: 'C',
        hint: 'M = 2 kéo theo R bắt buộc ở trước M (chỉ còn hạng 1!). Sau đó xét xem P còn đứng được ở ô nào khi ô 4 thuộc về N/Q và P ≠ 3.',
        steps: [
          '**Bước 1 (Khóa R):** Do R xếp cao hơn M mà M = 2, trước vị trí 2 chỉ còn duy nhất vị trí 1 → **R chắc chắn hạng 1**.',
          '**Bước 2 (Khóa ô 4 và loại ô 3 của P):** Hiện có `[1: R] — [2: M] — [3: ?] — [4: N/Q] — [5: ?]`. Còn lại P, N, Q xếp vào 3, 4, 5.',
          '**Bước 3 (Chốt vị trí của P):** Vì P ≠ 3 (ĐK3) và P ≠ 4 (ô 4 dành cho N hoặc Q), nên **P bắt buộc ở hạng 5**! (Còn N và Q có thể hoán đổi cho nhau ở hạng 3 và 4 nên A, B không chắc chắn đúng).',
          '**Bước 4 (Kết luận):** Khẳng định chắc chắn đúng là **R đạt hạng 1 và P đạt hạng 5 → Chọn C**.',
        ],
        quickTrick: 'Khi thấy biến bị chặn ở 2 ô (`P ≠ 3` và `ô 4 = N/Q`), biến đó lập tức bị đẩy dồn về ô duy nhất còn lại!',
      },
      {
        id: 'vact-q4',
        code: 'VACT-LG04',
        clusterId: 'cluster-ordering',
        topicId: 'logic-sap-xep',
        topicLabel: 'Sắp xếp thứ tự',
        difficulty: 'VAN_DUNG_CAO',
        prompt: 'Nếu **P xếp cao hơn N đúng 2 bậc** và **Q đạt hạng 5** thì ai chắc chắn đạt **hạng nhất**?',
        options: [
          { key: 'A', text: 'P' },
          { key: 'B', text: 'R' },
          { key: 'C', text: 'M' },
          { key: 'D', text: 'N' },
        ],
        answer: 'B',
        hint: 'Q = 5 ⇒ N = 4 ⇒ P cao hơn N đúng 2 bậc thì P = 2. Còn ô 1 và 3 cho R và M.',
        steps: [
          '**Bước 1 (Khóa N từ Q = 5):** Vì Q = 5 nên theo ĐK1, **N chắc chắn hạng 4**.',
          '**Bước 2 (Khóa P):** P xếp cao hơn N đúng 2 bậc $\\implies \\text{hạng}(P) = 4 - 2 = 2$ (thỏa mãn ĐK3: $P \\neq 3$).',
          '**Bước 3 (Xếp 2 người còn lại R và M):** Dãy hiện là `[1: ?] — [2: P] — [3: ?] — [4: N] — [5: Q]`. Còn đúng 2 vị trí 1 và 3 cho R và M. Vì R cao hơn M (ĐK2) nên **R = 1** và **M = 3** → **Chọn B**.',
        ],
        quickTrick: 'Biểu diễn "cao hơn đúng 2 bậc" bằng phép trừ trực tiếp `vị trí(P) = vị trí(N) − 2` để không bị đếm nhầm số khoảng giữa!',
      },
    ],
  },
  {
    id: 'cluster-grouping',
    title: 'Chùm 2 · Phân công ca trực 6 kỹ sư (4 câu · Phản đảo & Khối đi chung)',
    subtitle: 'Dạng Grouping kinh điển — luyện kết hợp điều kiện kéo theo $P \\Rightarrow Q$ với sức chứa nhóm',
    topicId: 'logic-phan-nhom',
    contextMd:
      'Một trung tâm điều hành phân công 6 kỹ sư **A, B, C, D, E, F** vào 2 ca trực: **Ca Sáng (đúng 3 người)** và **Ca Chiều (đúng 3 người)**. Các quy tắc bắt buộc:\n• (1) Nếu **A** trực Ca Sáng thì **B** trực Ca Chiều ($A \\in S \\Rightarrow B \\in C$).\n• (2) **C** và **D** luôn trực **cùng một ca**.\n• (3) **E** không bao giờ trực cùng ca với **B** (B và E luôn khác ca).',
    questions: [
      {
        id: 'vact-q5',
        code: 'VACT-LG05',
        clusterId: 'cluster-grouping',
        topicId: 'logic-phan-nhom',
        topicLabel: 'Phân nhóm & Lịch',
        difficulty: 'THONG_HIEU',
        prompt: 'Tập hợp 3 kỹ sư nào sau đây có thể là danh sách hợp lệ của **Ca Sáng**?',
        options: [
          { key: 'A', text: 'A, B, E' },
          { key: 'B', text: 'A, C, E' },
          { key: 'C', text: 'C, D, E' },
          { key: 'D', text: 'A, C, D' },
        ],
        answer: 'C',
        hint: 'Kiểm tra đồng thời cả Ca Sáng và phần bù (3 người còn lại ở Ca Chiều) với ĐK2 (C, D cùng ca) và ĐK3 (B, E khác ca).',
        steps: [
          '**Bước 1 (Loại A):** A, B, E cùng Ca Sáng vi phạm cả ĐK1 (A Sáng thì B phải Chiều) lẫn ĐK3 (B và E không cùng ca) → **LOẠI A**.',
          '**Bước 2 (Loại B):** Nếu Sáng = `{A, C, E}` thì Chiều = `{B, D, F}` → C và D bị tách ra 2 ca khác nhau (vi phạm ĐK2) → **LOẠI B**.',
          '**Bước 3 (Loại D):** Nếu Sáng = `{A, C, D}` thì Chiều = `{B, E, F}` → B và E cùng ở Ca Chiều (vi phạm ĐK3) → **LOẠI D**.',
          '**Bước 4 (Kiểm chứng C):** Sáng = `{C, D, E}`, Chiều = `{A, B, F}`. ĐK1 tự động thỏa (A không ở Sáng), ĐK2 thỏa (C, D cùng Sáng), ĐK3 thỏa (E Sáng, B Chiều) → **Chọn C**.',
        ],
        quickTrick: 'Luôn kiểm tra **cả 3 người còn lại ở nhóm kia**! Đáp án D nhìn Ca Sáng `{A, C, D}` tưởng đúng nhưng Ca Chiều `{B, E, F}` lại vi phạm ĐK3!',
      },
      {
        id: 'vact-q6',
        code: 'VACT-LG06',
        clusterId: 'cluster-grouping',
        topicId: 'logic-phan-nhom',
        topicLabel: 'Phân nhóm & Lịch',
        difficulty: 'VAN_DUNG',
        prompt: 'Nếu **A trực Ca Sáng** thì 3 người trực Ca Sáng CHẮC CHẮN là ai?',
        options: [
          { key: 'A', text: 'A, C, D' },
          { key: 'B', text: 'A, E, F' },
          { key: 'C', text: 'A, B, F' },
          { key: 'D', text: 'A, D, E' },
        ],
        answer: 'B',
        hint: 'Từ A Sáng ⇒ B Chiều ⇒ E Sáng. Ca Sáng đã có 2 người nên chỉ còn 1 chỗ trống → cặp (C, D) không thể vào Ca Sáng!',
        steps: [
          '**Bước 1 (Chuỗi suy luận từ A ∈ Sáng):** Theo ĐK1, $A \\in S \\implies B \\in C$. Theo ĐK3 (B và E khác ca), $B \\in C \\implies E \\in S$.',
          '**Bước 2 (Dùng ràng buộc sức chứa 3 người với cặp CD):** Ca Sáng đã có 2 người `{A, E}`, chỉ còn đúng **1 chỗ trống**. Vì cặp `C, D` phải đi chung (2 người) nên không thể xếp vào Ca Sáng $\\implies C, D$ bắt buộc sang Ca Chiều!',
          '**Bước 3 (Chốt cả 2 ca):** Ca Chiều đủ 3 người `{B, C, D}`, người còn lại là F bắt buộc vào Ca Sáng $\\implies$ Ca Sáng chắc chắn là **`{A, E, F}` → Chọn B**.',
        ],
        quickTrick: 'Gặp cặp đi chung 2 người (`C = D`) trong bài chia nhóm 3–3: hễ một nhóm đã có 2 người khác thì cặp `C, D` lập tức bị đẩy sang nhóm còn lại!',
      },
      {
        id: 'vact-q7',
        code: 'VACT-LG07',
        clusterId: 'cluster-grouping',
        topicId: 'logic-phan-nhom',
        topicLabel: 'Phân nhóm & Lịch',
        difficulty: 'THONG_HIEU',
        prompt: 'Nếu **B và C cùng trực Ca Sáng** thì hai người nào chắc chắn trực cùng ca với **A**?',
        options: [
          { key: 'A', text: 'D và E' },
          { key: 'B', text: 'C và F' },
          { key: 'C', text: 'E và F' },
          { key: 'D', text: 'B và D' },
        ],
        answer: 'C',
        hint: 'B, C trực Ca Sáng kéo theo D cũng phải trực Ca Sáng → Ca Sáng đủ ngay 3 người!',
        steps: [
          '**Bước 1 (Khóa Ca Sáng):** Vì $B, C \\in S$ và C luôn đi chung với D (ĐK2) nên $D \\in S$.',
          '**Bước 2 (Suy ra toàn bộ Ca Chiều):** Ca Sáng đã đủ 3 người `{B, C, D}` $\\implies$ 3 người còn lại là **`{A, E, F}`** bắt buộc trực Ca Chiều (kiểm tra ĐK1 & ĐK3 đều thỏa!).',
          '**Bước 3 (Kết luận):** Hai người trực cùng ca với A là **E và F → Chọn C**.',
        ],
        quickTrick: 'Mỗi khi một nhóm đủ 3 người, phần bù 3 người còn lại tự động bị khóa cứng!',
      },
      {
        id: 'vact-q8',
        code: 'VACT-LG08',
        clusterId: 'cluster-grouping',
        topicId: 'logic-phan-nhom',
        topicLabel: 'Phân nhóm & Lịch',
        difficulty: 'VAN_DUNG_CAO',
        prompt: 'Nếu **E và F cùng trực Ca Chiều** thì khẳng định nào sau đây **CHẮC CHẮN ĐÚNG**?',
        options: [
          { key: 'A', text: 'A trực Ca Sáng' },
          { key: 'B', text: 'C và D trực Ca Sáng' },
          { key: 'C', text: 'B trực Ca Chiều' },
          { key: 'D', text: 'C và D trực Ca Chiều' },
        ],
        answer: 'B',
        hint: 'Từ E ở Chiều ⇒ B ở Sáng. Áp dụng MỆNH ĐỀ PHẢN ĐẢO của ĐK1: nếu B ở Sáng thì A bắt buộc ở Chiều!',
        steps: [
          '**Bước 1 (Khóa B từ E ∈ Chiều):** Vì B và E khác ca (ĐK3) mà $E \\in C \\implies B \\in S$.',
          '**Bước 2 (Áp dụng Phản đảo của ĐK1 — Cực hay ra thi!):** ĐK1: $A \\in S \\Rightarrow B \\in C$. Mệnh đề phản đảo tương đương là: **$B \\notin C \\Rightarrow A \\notin S$**, tức **$B \\in S \\Rightarrow A \\in C$**! Vậy A chắc chắn trực Ca Chiều.',
          '**Bước 3 (Chốt 2 ca):** Ca Chiều đã đủ 3 người `{A, E, F}` $\\implies$ Ca Sáng chắc chắn là `{B, C, D}` → **C và D trực Ca Sáng → Chọn B**.',
        ],
        quickTrick: 'Luôn viết sẵn mệnh đề phản đảo ngay bên cạnh điều kiện kéo theo: thấy $A \\in S \\Rightarrow B \\in C$ viết ngay cặp song sinh $B \\in S \\Rightarrow A \\in C$!',
      },
    ],
  },
  {
    id: 'cluster-circular',
    title: 'Chùm 3 · Sắp xếp Bàn tròn 6 ghế (3 câu · Đối diện & Kề bên)',
    subtitle: 'Dạng Circular Seating — cố định mốc ghế 1 và khóa nhanh 3 cặp đối diện (1–4, 2–5, 3–6)',
    topicId: 'logic-ban-tron',
    contextMd:
      'Sáu bạn **A, B, C, D, E, F** ngồi quanh một bàn tròn có 6 ghế cách đều nhau, đánh số từ **1 đến 6 theo chiều kim đồng hồ** (các cặp ghế đối diện là $1-4$, $2-5$, $3-6$). Biết:\n• (1) **A** ngồi ở ghế số 1 và ngồi đối diện **D**.\n• (2) **B** ngồi ngay kế bên A theo chiều kim đồng hồ (ghế số 2).\n• (3) **C** không ngồi cạnh **D**.',
    questions: [
      {
        id: 'vact-q9',
        code: 'VACT-LG09',
        clusterId: 'cluster-circular',
        topicId: 'logic-ban-tron',
        topicLabel: 'Bàn tròn 6 ghế',
        difficulty: 'THONG_HIEU',
        prompt: 'Với 3 điều kiện trên, **C** chắc chắn ngồi ở ghế số mấy?',
        options: [
          { key: 'A', text: 'Ghế số 3' },
          { key: 'B', text: 'Ghế số 5' },
          { key: 'C', text: 'Ghế số 6' },
          { key: 'D', text: 'Ghế số 3 hoặc số 6' },
        ],
        answer: 'C',
        hint: 'Đánh dấu A = 1, B = 2, D = 4. Hai ghế cạnh D là ghế 3 và ghế 5 đều bị cấm với C!',
        steps: [
          '**Bước 1 (Khóa các ghế cố định):** Theo ĐK1 và ĐK2: $A = 1$, $D = 4$ (đối diện 1), $B = 2$. Các ghế còn trống là **3, 5, 6**.',
          '**Bước 2 (Áp dụng ĐK3 — C không ngồi cạnh D):** Hai ghế ngay hai bên cạnh $D(4)$ là ghế **3** và ghế **5** $\\implies C \\neq 3$ và $C \\neq 5$.',
          '**Bước 3 (Chốt ghế của C):** Trong 3 ghế trống `{3, 5, 6}`, loại 3 và 5 → **C chắc chắn ngồi ghế số 6 → Chọn C**.',
        ],
        quickTrick: 'Trong bàn tròn 6 ghế, hễ cố định 1 người (D = 4) là 2 ghế bên cạnh (3 và 5) lập tức bị chặn với người có ràng buộc "không ngồi cạnh"!',
      },
      {
        id: 'vact-q10',
        code: 'VACT-LG10',
        clusterId: 'cluster-circular',
        topicId: 'logic-ban-tron',
        topicLabel: 'Bàn tròn 6 ghế',
        difficulty: 'THONG_HIEU',
        prompt: 'Nếu bổ sung thêm điều kiện **E ngồi đối diện B** thì ai ngồi đối diện **C**?',
        options: [
          { key: 'A', text: 'E' },
          { key: 'B', text: 'F' },
          { key: 'C', text: 'B' },
          { key: 'D', text: 'D' },
        ],
        answer: 'B',
        hint: 'B = 2 ⇒ E đối diện B là ghế 5. Còn duy nhất ghế 3 (đối diện C = 6) dành cho F!',
        steps: [
          '**Bước 1 (Khóa E):** Vì $B = 2$ nên ghế đối diện B là $2 + 3 = 5 \\implies E = 5$.',
          '**Bước 2 (Khóa F):** Từ câu trước ta đã có $A=1, B=2, D=4, C=6$, nay thêm $E=5$ nên **F bắt buộc ngồi ghế số 3**.',
          '**Bước 3 (Tìm người đối diện C):** C ở ghế 6, ghế đối diện 6 là $6 - 3 = 3$ → chính là **F → Chọn B**.',
        ],
        quickTrick: 'Tận dụng kết quả đã chứng minh chắc chắn ở câu trước (`C = 6`) giúp giải câu sau chỉ trong 5 giây!',
      },
      {
        id: 'vact-q11',
        code: 'VACT-LG11',
        clusterId: 'cluster-circular',
        topicId: 'logic-ban-tron',
        topicLabel: 'Bàn tròn 6 ghế',
        difficulty: 'VAN_DUNG',
        prompt: 'Chỉ giữ nguyên 3 điều kiện gốc (không có thêm điều kiện của câu trước), có tối đa bao nhiêu cách sắp xếp hợp lệ cho cả 6 người?',
        options: [
          { key: 'A', text: '1 cách' },
          { key: 'B', text: '2 cách' },
          { key: 'C', text: '4 cách' },
          { key: 'D', text: '6 cách' },
        ],
        answer: 'B',
        hint: 'A=1, B=2, D=4 và C=6 đã bị khóa cứng; chỉ còn E và F đổi chỗ cho nhau ở ghế 3 và 5!',
        steps: [
          '**Bước 1 (Liệt kê các vị trí đã khóa cứng):** Từ 3 điều kiện gốc, 4 người đã cố định duy nhất: $A = 1, B = 2, D = 4, C = 6$.',
          '**Bước 2 (Đếm số cách xếp 2 người còn lại):** Còn lại 2 người $E, F$ xếp vào 2 ghế trống là 3 và 5 mà không có thêm ràng buộc nào → có đúng $2! = 2$ cách: $(E=3, F=5)$ hoặc $(E=5, F=3)$ → **Chọn B**.',
        ],
        quickTrick: 'Nhớ tách bạch các giả thiết phụ của từng câu: giả thiết phụ ở câu trước KHÔNG được mang sang câu sau!',
      },
    ],
  },
  {
    id: 'cluster-data',
    title: 'Chùm 4 · Phân tích Bảng số liệu Doanh thu Công nghệ TP.HCM 2021–2025 (4 câu)',
    subtitle: 'Đủ 4 dạng hỏi cốt lõi: Tốc độ tăng trưởng %, Bẫy điểm phần trăm, Tỉ trọng đóng góp & So sánh tốc độ năm',
    topicId: 'phan-tich-so-lieu',
    contextMd:
      'Bảng thống kê dưới đây ghi nhận doanh thu của một doanh nghiệp công nghệ tại TP.HCM giai đoạn 2021–2025 (Đơn vị: **tỉ đồng**). Dựa vào bảng số liệu để trả lời 4 câu hỏi sau:',
    dataTable: {
      caption: 'Doanh thu theo mảng kinh doanh giai đoạn 2021–2025 (Đơn vị: tỉ đồng)',
      headers: ['Năm', 'Phần mềm', 'Phần cứng', 'Tổng doanh thu'],
      rows: [
        ['2021', '400', '600', '1.000'],
        ['2022', '500', '700', '1.200'],
        ['2023', '650', '650', '1.300'],
        ['2024', '840', '760', '1.600'],
        ['2025', '1.050', '950', '2.000'],
      ],
    },
    questions: [
      {
        id: 'vact-q12',
        code: 'VACT-DL01',
        clusterId: 'cluster-data',
        topicId: 'phan-tich-so-lieu',
        topicLabel: 'Phân tích số liệu',
        difficulty: 'THONG_HIEU',
        prompt: 'So với năm 2021, doanh thu mảng **Phần mềm** năm 2022 tăng bao nhiêu phần trăm?',
        options: [
          { key: 'A', text: '20%' },
          { key: 'B', text: '25%' },
          { key: 'C', text: '100%' },
          { key: 'D', text: '125%' },
        ],
        answer: 'B',
        hint: 'Đặt năm gốc 2021 ($B = 400$) xuống mẫu số: $\\frac{500 - 400}{400} \\times 100\\%$.',
        steps: [
          '**Bước 1 (Tra bảng & Chọn đúng năm gốc):** Năm 2021 (gốc): $B = 400$ tỉ; Năm 2022: $A = 500$ tỉ.',
          '**Bước 2 (Áp dụng công thức tốc độ tăng trưởng):** $$\\text{Tốc độ tăng} = \\dfrac{A - B}{B} \\times 100\\% = \\dfrac{500 - 400}{400} \\times 100\\% = \\dfrac{100}{400} \\times 100\\% = 25\\%$$',
          '**Bước 3 (Tránh bẫy nhiễu):** Đáp án A ($20\\%$) là sai do chia nhầm cho năm 2022 ($100/500$); đáp án D ($125\\%$) là tỉ số $A/B$ chưa trừ $100\\%$ → **Chọn B**.',
        ],
        quickTrick: 'Luôn nhớ quy tắc: chữ đứng ngay sau cụm **"so với ..."** là **MẪU SỐ**!',
      },
      {
        id: 'vact-q13',
        code: 'VACT-DL02',
        clusterId: 'cluster-data',
        topicId: 'phan-tich-so-lieu',
        topicLabel: 'Phân tích số liệu',
        difficulty: 'VAN_DUNG',
        prompt: 'Tỉ trọng doanh thu mảng **Phần mềm** trong tổng doanh thu năm 2023 so với năm 2021 tăng thêm bao nhiêu **điểm phần trăm**?',
        options: [
          { key: 'A', text: '10 điểm phần trăm' },
          { key: 'B', text: '20 điểm phần trăm' },
          { key: 'C', text: '25 điểm phần trăm' },
          { key: 'D', text: '62,5 điểm phần trăm' },
        ],
        answer: 'A',
        hint: 'Tính tỉ trọng Phần mềm năm 2021 ($400/1000 = 40\\%$) và năm 2023 ($650/1300 = 50\\%$), rồi lấy HIỆU trực tiếp!',
        steps: [
          '**Bước 1 (Tính tỉ trọng Phần mềm từng năm):**\n• Năm 2021: $\\dfrac{400}{1000} \\times 100\\% = 40\\%$.\n• Năm 2023: $\\dfrac{650}{1300} \\times 100\\% = 50\\%$.',
          '**Bước 2 (Tính chênh lệch điểm phần trăm):** Khi đề hỏi **"điểm phần trăm"**, lấy 2 con số % trừ thẳng cho nhau: $50\\% - 40\\% = 10$ điểm phần trăm.',
          '**Bước 3 (Cảnh báo bẫy đáp án C):** Đáp án C ($25$) là kết quả của $(50 - 40)/40 = 25\\%$ (tốc độ tăng của tỉ trọng, KHÔNG phải điểm phần trăm!) → **Chọn A**.',
        ],
        quickTrick: 'Thấy đơn vị **"điểm phần trăm"**: chỉ làm phép TRỪ ($\%A - \%B$), tuyệt đối không chia cho $\%B$!',
      },
      {
        id: 'vact-q14',
        code: 'VACT-DL03',
        clusterId: 'cluster-data',
        topicId: 'phan-tich-so-lieu',
        topicLabel: 'Phân tích số liệu',
        difficulty: 'VAN_DUNG',
        prompt: 'Trong giai đoạn 2021–2025, mảng **Phần mềm** đóng góp bao nhiêu phần trăm vào **tổng mức tăng trưởng doanh thu** của doanh nghiệp?',
        options: [
          { key: 'A', text: '52,5%' },
          { key: 'B', text: '60,0%' },
          { key: 'C', text: '65,0%' },
          { key: 'D', text: '162,5%' },
        ],
        answer: 'C',
        hint: 'Tính mức tăng tuyệt đối của Phần mềm ($1050 - 400$) chia cho mức tăng tuyệt đối của Tổng doanh thu ($2000 - 1000$).',
        steps: [
          '**Bước 1 (Tính mức tăng tuyệt đối 2021 → 2025):**\n• Tổng doanh thu tăng thêm: $\\Delta_{\\text{Tổng}} = 2000 - 1000 = 1000$ tỉ đồng.\n• Doanh thu Phần mềm tăng thêm: $\\Delta_{\\text{PM}} = 1050 - 400 = 650$ tỉ đồng.',
          '**Bước 2 (Tính tỉ trọng đóng góp vào mức tăng chung):** $$\\text{Tỉ trọng đóng góp} = \\dfrac{\\Delta_{\\text{PM}}}{\\Delta_{\\text{Tổng}}} \\times 100\\% = \\dfrac{650}{1000} \\times 100\\% = 65\\%$$',
          '**Bước 3 (Loại bẫy A):** $52{,}5\\%$ là tỉ trọng Phần mềm trong năm 2025 ($1050/2000$), không phải tỉ trọng đóng góp vào mức tăng trưởng → **Chọn C**.',
        ],
        quickTrick: 'Cụm **"đóng góp vào mức tăng trưởng"** luôn dùng công thức $\\dfrac{\\Delta(\\text{thành phần})}{\\Delta(\\text{tổng})} \\times 100\\%$!',
      },
      {
        id: 'vact-q15',
        code: 'VACT-DL04',
        clusterId: 'cluster-data',
        topicId: 'phan-tich-so-lieu',
        topicLabel: 'Phân tích số liệu',
        difficulty: 'VAN_DUNG_CAO',
        prompt: 'Năm nào có **tốc độ tăng trưởng Tổng doanh thu** (so với năm liền trước) cao nhất?',
        options: [
          { key: 'A', text: 'Năm 2022' },
          { key: 'B', text: 'Năm 2023' },
          { key: 'C', text: 'Năm 2024' },
          { key: 'D', text: 'Năm 2025' },
        ],
        answer: 'D',
        hint: 'Tính nhanh 4 phân số $\\frac{\\Delta}{\\text{năm trước}}$: $200/1000$, $100/1200$, $300/1300$, $400/1600$.',
        steps: [
          '**Bước 1 (Tính tốc độ tăng trưởng từng năm so với năm liền trước):**\n• Năm 2022: $\\dfrac{1200 - 1000}{1000} = 20\\%$.\n• Năm 2023: $\\dfrac{1300 - 1200}{1200} \\approx 8{,}33\\%$.\n• Năm 2024: $\\dfrac{1600 - 1300}{1300} = \\dfrac{300}{1300} \\approx 23{,}08\\%$.\n• Năm 2025: $\\dfrac{2000 - 1600}{1600} = \\dfrac{400}{1600} = 25\\%$.',
          '**Bước 2 (So sánh chốt đáp án):** Tốc độ tăng cao nhất là $25\\%$ vào **Năm 2025 → Chọn D**.',
        ],
        quickTrick: 'So sánh nhanh phân số mà không cần bấm máy: $\\frac{400}{1600} = \\frac{1}{4} = 25\\%$, còn $\\frac{300}{1300} < \\frac{300}{1200} = 25\\%$ → chốt ngay 2025!',
      },
    ],
  },
  {
    id: 'cluster-standalone',
    title: 'Bộ 3 Câu Độc Lập Kinh Điển · Phản Đảo De Morgan, Nói Thật–Nói Dối & Venn 3 Vòng',
    subtitle: '3 dạng câu hay gặp ở mức phân loại 900–1.050 điểm V-ACT',
    topicId: 'logic-menh-de',
    contextMd:
      'Ba câu hỏi suy luận độc lập đại diện cho 3 chuyên đề ăn điểm cao: **Logic mệnh đề (De Morgan)**, **Suy luận chân lý** và **Biểu đồ Venn 3 tập hợp**.',
    questions: [
      {
        id: 'vact-q16',
        code: 'VACT-LG16',
        clusterId: 'cluster-standalone',
        topicId: 'logic-menh-de',
        topicLabel: 'Mệnh đề & De Morgan',
        difficulty: 'VAN_DUNG',
        prompt: 'Mệnh đề: *"Nếu học sinh ôn kỹ Logic và phân bổ thời gian hợp lí thì sẽ đạt trên 900 điểm V-ACT"* tương đương logic với mệnh đề nào sau đây?',
        options: [
          { key: 'A', text: 'Nếu học sinh không ôn kỹ Logic hoặc không phân bổ thời gian hợp lí thì không đạt trên 900 điểm.' },
          { key: 'B', text: 'Nếu học sinh không đạt trên 900 điểm thì học sinh không ôn kỹ Logic và không phân bổ thời gian hợp lí.' },
          { key: 'C', text: 'Nếu học sinh không đạt trên 900 điểm thì học sinh không ôn kỹ Logic hoặc không phân bổ thời gian hợp lí.' },
          { key: 'D', text: 'Nếu học sinh đạt trên 900 điểm thì học sinh đã ôn kỹ Logic và phân bổ thời gian hợp lí.' },
        ],
        answer: 'C',
        hint: 'Phản đảo của $(P \\land Q) \\Rightarrow R$ là $\\overline{R} \\Rightarrow \\overline{P \\land Q}$; sau đó áp dụng De Morgan đổi "VÀ" thành "HOẶC"!',
        steps: [
          '**Bước 1 (Ký hiệu hóa mệnh đề gốc):** Đặt $P$: "ôn kỹ Logic", $Q$: "phân bổ thời gian hợp lí", $R$: "đạt trên 900 điểm". Mệnh đề gốc là $(P \\land Q) \\Rightarrow R$.',
          '**Bước 2 (Lấy mệnh đề phản đảo tương đương):** $(P \\land Q) \\Rightarrow R \\equiv \\overline{R} \\Rightarrow \\overline{P \\land Q}$.',
          '**Bước 3 (Áp dụng định luật De Morgan):** $\\overline{P \\land Q} \\equiv \\overline{P} \\lor \\overline{Q}$ (phải đổi chữ **"và"** thành **"hoặc"**!).',
          '**Bước 4 (Dịch ngược sang tiếng Việt):** "Nếu KHÔNG đạt trên 900 điểm thì học sinh KHÔNG ôn kỹ Logic **hoặc** KHÔNG phân bổ thời gian hợp lí" → **Chọn C** *(Loại B vì quên đổi "và" thành "hoặc", loại A vì là nghịch đảo, loại D vì là đảo)*.',
        ],
        quickTrick: 'Thấy chữ "và" trong giả thiết $P \\land Q$: mệnh đề phản đảo BẮT BUỘC phải đổi thành chữ **"hoặc"**!',
      },
      {
        id: 'vact-q17',
        code: 'VACT-LG17',
        clusterId: 'cluster-standalone',
        topicId: 'logic-noi-that-doi',
        topicLabel: 'Nói thật – Nói dối',
        difficulty: 'VAN_DUNG_CAO',
        prompt: 'Ba người X, Y, Z mỗi người chỉ luôn nói thật hoặc luôn nói dối. Họ phát biểu như sau:\n• X nói: *"Y là người nói dối."*\n• Y nói: *"X và Z là hai người cùng kiểu (cùng nói thật hoặc cùng nói dối)."*\n• Z nói: *"Tôi là người nói thật."*\nKết luận nào sau đây **CHẮC CHẮN ĐÚNG**?',
        options: [
          { key: 'A', text: 'X nói thật và Z nói thật' },
          { key: 'B', text: 'Z chắc chắn là người nói dối' },
          { key: 'C', text: 'Cả X và Y đều là người nói dối' },
          { key: 'D', text: 'Y chắc chắn là người nói thật' },
        ],
        answer: 'B',
        hint: 'Xét đủ 2 trường hợp (X nói thật và X nói dối) rồi kiểm tra vai trò của Z trong cả hai trường hợp!',
        steps: [
          '**Bước 1 (Phân tích phát biểu của Z):** Dù là người nói thật hay kẻ nói dối thì họ đều tự nhận "Tôi nói thật", nên phát biểu của Z luôn tự nhất quán.',
          '**Bước 2 (Trường hợp 1 — Giả sử X nói THẬT):** Vì X thật nên lời X đúng $\\implies$ **Y nói DỐI**. Vì Y dối nên lời Y ("X và Z cùng kiểu") bị SAI $\\implies$ X và Z khác kiểu $\\implies$ **Z nói DỐI**. (Hợp lệ: `X Thật, Y Dối, Z Dối`).',
          '**Bước 3 (Trường hợp 2 — Giả sử X nói DỐI):** Vì X dối nên lời X sai $\\implies$ **Y nói THẬT**. Vì Y thật nên lời Y đúng $\\implies$ X và Z cùng kiểu $\\implies$ **Z nói DỐI**. (Hợp lệ: `X Dối, Y Thật, Z Dối`).',
          '**Bước 4 (Tổng hợp cả 2 trường hợp hợp lệ):** Trong MỌI trường hợp, X và Y luôn trái ngược nhau (nên không biết chắc ai thật), nhưng **Z LUÔN LÀ NGƯỜI NÓI DỐI → Chọn B**.',
        ],
        quickTrick: 'Không bao giờ vội kết luận khi mới kiểm tra 1 trường hợp — luôn thử nốt trường hợp đảo ngược để lọc ra điều **CHẮC CHẮN ĐÚNG**!',
      },
      {
        id: 'vact-q18',
        code: 'VACT-LG18',
        clusterId: 'cluster-standalone',
        topicId: 'logic-venn',
        topicLabel: 'Biểu đồ Venn 3 tập',
        difficulty: 'VAN_DUNG',
        prompt: 'Một câu lạc bộ ngoại ngữ có 55 thành viên (ai cũng học ít nhất 1 thứ tiếng): **30** người học tiếng Anh, **25** người học tiếng Trung, **20** người học tiếng Nhật. Biết có **10** người học cả Anh và Trung, **8** người học cả Anh và Nhật, **5** người học cả Trung và Nhật, và **3** người học cả 3 thứ tiếng. Hỏi có bao nhiêu thành viên **chỉ học đúng 1 ngoại ngữ**?',
        options: [
          { key: 'A', text: '32 người' },
          { key: 'B', text: '35 người' },
          { key: 'C', text: '38 người' },
          { key: 'D', text: '41 người' },
        ],
        answer: 'C',
        hint: 'Điền biểu đồ Venn từ lõi trung tâm (3 người học cả 3 môn) ra 3 vùng giao 2 môn (7, 5, 2), rồi trừ ra 3 vùng chỉ 1 môn!',
        steps: [
          '**Bước 1 (Điền lõi giao 3 tập):** Số người học cả 3 thứ tiếng $= 3$.',
          '**Bước 2 (Tính 3 vùng "CHỈ học đúng 2 thứ tiếng"):**\n• Chỉ Anh & Trung: $10 - 3 = 7$ người.\n• Chỉ Anh & Nhật: $8 - 3 = 5$ người.\n• Chỉ Trung & Nhật: $5 - 3 = 2$ người.',
          '**Bước 3 (Tính 3 vùng "CHỈ học đúng 1 thứ tiếng"):**\n• Chỉ tiếng Anh: $30 - (7 + 5 + 3) = 15$ người.\n• Chỉ tiếng Trung: $25 - (7 + 2 + 3) = 13$ người.\n• Chỉ tiếng Nhật: $20 - (5 + 2 + 3) = 10$ người.',
          '**Bước 4 (Cộng tổng chốt đáp án):** Số thành viên chỉ học đúng 1 ngoại ngữ $= 15 + 13 + 10 = 38$ người *(Kiểm tra tổng CLB: $38 + (7+5+2) + 3 = 55$ khớp hoàn toàn!)* → **Chọn C**.',
        ],
        quickTrick: 'Điền sơ đồ Venn luôn đi **từ trong lõi ra ngoài**: lõi 3 vòng → 3 cánh giao 2 vòng → 3 phần rìa chỉ 1 vòng!',
      },
    ],
  },
]
