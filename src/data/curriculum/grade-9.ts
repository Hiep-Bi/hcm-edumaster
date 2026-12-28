import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_9_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 9 (TRỌNG ĐIỂM TUYỂN SINH 10 TP.HCM 2027) ====================
  {
    id: 'g9-toan-c1',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Hệ phương trình · Căn bậc hai & Toán thực tế (Bài 4 & Bài 6 TP.HCM)',
    titleCtst: 'Phương trình, Hệ phương trình & Căn bậc hai (CTST Tập 1)',
    ctstRef: 'Chương 1–3 · CTST Toán 9 Tập 1',
    lessons: [
      {
        id: 'g9-toan-1-1',
        lessonNumber: 1,
        titleKntt: 'Giải bài toán thực tế bằng Hệ phương trình & Biểu thức theo ẩn x',
        titleCtst: 'Hệ phương trình bậc nhất hai ẩn & Toán thực tế TP.HCM',
        estimatedMinutes: 3,
        summaryBullets: [
          'Bám sát **Bài 4 (1,5đ)** và **Bài 6 (1,0đ)** cấu trúc Tuyển sinh 10 TP.HCM 2027.',
          'Quy trình 4 bước chuẩn barem Sở GD-ĐT TP.HCM: **(1) Gọi ẩn + ĐKXĐ + đơn vị** → **(2) Lập biểu thức / hệ PT** → **(3) Giải chính xác** → **(4) Đối chiếu ĐKXĐ & Kết luận có đơn vị**.',
          'Lưu ý bài giảm giá/tăng giá $p\\%$: giá mới $= (100\\% \\pm p\\%)$ giá cũ.',
        ],
        formulas: [
          { label: 'Giảm giá p%', latex: '$\\text{Giá mới} = \\text{Giá cũ} \\cdot (1 - \\frac{p}{100})$', note: 'VD: Giảm 10% → nhân 0,9' },
          { label: 'Lãi kép / Tăng liên tiếp', latex: '$A = A_0 (1 + r)^n$', note: 'Bài gửi tiết kiệm, dân số' },
        ],
        problemTypes: [
          {
            id: 'g9-t1-d1',
            typeName: 'Dạng 1 (Bài 4 TS10): Lập biểu thức thực tế theo x (Metro / Cước taxi)',
            methodSteps: [
              'Đặt $x$ là số lượt / số km ($x \\in \\mathbb{N}^*$ hoặc $x > 0$).',
              'Lập biểu thức $A$ theo $x$, sau đó giải PT hoặc BPT theo yêu cầu đề.',
            ],
            examplePromptMd:
              'Tuyến Metro số 1 bán vé lượt $12\\,000$đ/lượt, vé tháng học sinh $150\\,000$đ. Viết biểu thức $A$ tiền đi $x$ lượt và tìm số lượt tối thiểu để vé tháng tiết kiệm hơn.',
            exampleSolutionMd:
              'a) Biểu thức tiền vé lượt: $A = 12\\,000x$ (đồng, $x \\in \\mathbb{N}^*$).\nb) Để vé tháng rẻ hơn: $12\\,000x > 150\\,000 \\Leftrightarrow x > 12{,}5$.\nVì $x \\in \\mathbb{N}^*$ nên cần đi ít nhất **$13$ lượt/tháng**.',
          },
          {
            id: 'g9-t1-d2',
            typeName: 'Dạng 2 (Bài 6 TS10): Giải bài toán thực tế bằng Hệ phương trình 2 ẩn',
            methodSteps: ['Gọi 2 ẩn $x, y$ kèm điều kiện chặt ($0 < x, y < \\text{Tổng}$).', 'Lập 2 phương trình từ dữ kiện tổng ban đầu & tổng sau khuyến mãi/thay đổi.'],
            examplePromptMd:
              'Tổng giá niêm yết $1$ bộ SGK và $1$ sổ tay là $120\\,000$đ. Khi SGK giảm $10\\%$, sổ tay giảm $20\\%$ thì tổng tiền còn $104\\,000$đ. Tính giá niêm yết mỗi loại.',
            exampleSolutionMd:
              'Gọi giá SGK là $x$, sổ tay là $y$ (đồng; $0 < x, y < 120\\,000$).\nHệ PT: $\\begin{cases} x + y = 120\\,000 \\\\ 0{,}9x + 0{,}8y = 104\\,000 \\end{cases} \\Leftrightarrow \\begin{cases} x = 80\\,000 \\\\ y = 40\\,000 \\end{cases}$ (thỏa ĐK).\nVậy SGK giá $80\\,000$đ, sổ tay giá $40\\,000$đ.',
          },
        ],
        trick: {
          tag: 'Bẫy Barem TP.HCM',
          title: '3 lỗi làm học sinh giỏi vẫn mất oan 0,5đ ở Bài 4 & Bài 6',
          standardTime: 'Mất 0,5đ oan',
          proTime: 'Trọn 2,5đ',
          standardMd: 'Giải đúng hết số nhưng quên viết $x \\in \\mathbb{N}^*$, quên đơn vị hoặc kết luận $12{,}5$ lượt.',
          proMd: 'Trước khi chuyển bài, rà nhanh bộ 3 **"ĐK – Đơn vị – Kết luận"** trong 5 giây!',
          traps: ['Giảm $10\\%$ rồi giảm thêm $10\\%$ trên giá mới là nhân $0{,}9 \\times 0{,}9 = 0{,}81$ (giảm $19\\%$, KHÔNG phải giảm $20\\%$!).'],
        },
        quickChecks: [
          {
            id: 'g9-t1-q1',
            questionMd: 'Một món hàng giá $500\\,000$đ giảm $10\\%$, sau đó giảm tiếp $10\\%$ trên giá đã giảm. Giá cuối cùng là:',
            options: ['$400\\,000$đ', '$405\\,000$đ', '$450\\,000$đ', '$410\\,000$đ'],
            correctIdx: 1,
            explainMd: '$500\\,000 \\times 0{,}9 \\times 0{,}9 = 405\\,000$đ.',
          },
        ],
      },
    ],
  },
  {
    id: 'g9-toan-c2',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Parabol $y = ax^2$ & Phương trình bậc hai – Hệ thức Viète (Bài 1 & 2 TP.HCM)',
    titleCtst: 'Hàm số $y = ax^2$ & Định lí Viète (CTST Tập 2)',
    ctstRef: 'Chương 6 · CTST Toán 9 Tập 2',
    lessons: [
      {
        id: 'les-toan9-parabol-viete',
        lessonNumber: 1,
        titleKntt: 'Vẽ Parabol $(P)$ & Công thức vàng Hệ thức Viète (2,5đ)',
        titleCtst: 'Đồ thị Parabol & Ứng dụng Viète không giải phương trình',
        estimatedMinutes: 3,
        summaryBullets: [
          'Đồ thị $(P): y = ax^2$ luôn lập bảng **5 điểm đối xứng** qua $x = 0$, vẽ cong trơn qua đỉnh $O(0;0)$.',
          'Kiểm tra nhanh PT $ax^2 + bx + c = 0$ có 2 nghiệm phân biệt: $a\\cdot c < 0$ (nhanh nhất) hoặc $\\Delta = b^2 - 4ac > 0$.',
          'Định lí Viète: $S = x_1 + x_2 = -\\frac{b}{a}$; $P = x_1 x_2 = \\frac{c}{a}$.',
        ],
        formulas: [
          { label: 'Tổng & Tích', latex: '$S = -\\frac{b}{a};\\quad P = \\frac{c}{a}$', note: 'Viết ngay sau khi chứng minh có nghiệm' },
          { label: 'Biểu thức vàng 1', latex: '$x_1^2 + x_2^2 = S^2 - 2P$', note: 'Cực kỳ hay ra' },
          { label: 'Biểu thức vàng 2', latex: '$x_1^2 + x_2^2 - x_1x_2 = S^2 - 3P$', note: 'Tránh nhầm thành S² - P' },
        ],
        problemTypes: [
          {
            id: 'g9-t2-d1',
            typeName: 'Dạng 1 (Bài 1 TS10): Vẽ (P) & Tìm điểm thuộc (P) thỏa điều kiện',
            methodSteps: ['Lập bảng 5 điểm đẹp ($x$ chia hết mẫu nếu $a$ là phân số).', 'Thay điều kiện đề (VD: tung độ $= 8$ hoặc tung độ gấp đôi hoành độ) để giải PT tìm $x$, nhớ lấy ĐỦ cả 2 nghiệm!'],
            examplePromptMd: 'Cho $(P): y = \\frac{1}{2}x^2$. Tìm các điểm $M \\in (P)$ có tung độ bằng $8$.',
            exampleSolutionMd: 'Thay $y = 8 \\Rightarrow \\frac{1}{2}x^2 = 8 \\Leftrightarrow x^2 = 16 \\Leftrightarrow x = \\pm 4$.\nVậy có 2 điểm $M_1(4; 8)$ và $M_2(-4; 8)$.',
          },
          {
            id: 'g9-t2-d2',
            typeName: 'Dạng 2 (Bài 2 TS10): Tính biểu thức Viète (cả đối xứng & không đối xứng)',
            methodSteps: ['Nêu rõ $ac < 0$ (hoặc $\\Delta > 0$) → ghi $S, P$.', 'Biến đổi biểu thức về $S, P$; nếu gặp $x_1^2$ riêng lẻ thì hạ bậc bằng chính phương trình $ax_1^2 = -bx_1 - c$!'],
            examplePromptMd: 'Cho PT $x^2 - 5x - 3 = 0$ có 2 nghiệm $x_1, x_2$. Không giải PT, tính $A = x_1^2 + x_2^2 - x_1 x_2$.',
            exampleSolutionMd: '$ac = -3 < 0 \\Rightarrow$ PT có 2 nghiệm phân biệt.\n$S = 5,\\; P = -3$.\n$A = S^2 - 3P = 5^2 - 3(-3) = 34$.',
          },
        ],
        trick: {
          tag: 'Mẹo Viète 30 giây',
          title: 'Chiêu hạ bậc xử lý biểu thức không đối xứng (VD: $x_1^2 + 5x_2$)',
          standardTime: '5 phút',
          proTime: '35 giây',
          standardMd: 'Lúng túng không đưa được $x_1^2 + 5x_2$ về tổng và tích.',
          proMd: 'Vì $x_1$ là nghiệm của $x^2 - 5x - 3 = 0$ nên thay ngay **$x_1^2 = 5x_1 + 3$** → $x_1^2 + 5x_2 = 5(x_1 + x_2) + 3 = 5S + 3$ xong trong 2 dòng!',
          traps: ['Quên chứng minh PT có nghiệm trước khi viết "Theo hệ thức Viète" → bị trừ 0,25đ.'],
        },
        quickChecks: [
          {
            id: 'g9-t2-q1',
            questionMd: 'Cho $x^2 - 4x - 2 = 0$. Giá trị $x_1^2 + x_2^2$ bằng:',
            options: ['$12$', '$16$', '$20$', '$18$'],
            correctIdx: 2,
            explainMd: '$S = 4,\\; P = -2 \\Rightarrow S^2 - 2P = 16 - 2(-2) = 20$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g9-toan-c3',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 3,
    titleKntt: '7 Mô hình Hình học Thực tế & Tứ giác nội tiếp (Bài 5 & Bài 7 TP.HCM)',
    titleCtst: 'Lượng giác · Hình Trụ–Nón–Cầu & Đường tròn (CTST Tập 2)',
    ctstRef: 'Chương 4, 9 & 10 · CTST Toán 9',
    lessons: [
      {
        id: 'les-toan9-hinhhoc-thucte',
        lessonNumber: 1,
        titleKntt: 'Trụ – Nón – Cầu thực tế (Bài 5) & Mô hình Trực tâm Tứ giác nội tiếp (Bài 7)',
        titleCtst: 'Hình học không gian thực tế & Chứng minh Tứ giác nội tiếp',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Bài 5 (1,0đ):** Xoay quanh 4 khối cơ bản: Trụ ($V = \\pi R^2 h$), Nón ($V = \\frac{1}{3}\\pi R^2 h$), Cầu ($V = \\frac{4}{3}\\pi R^3$), và tam giác vuông góc nâng/góc hạ ($\\tan\\alpha$).',
          '**Bài 7 (3,0đ):** 4 dấu hiệu nhận biết tứ giác nội tiếp hay ra nhất: (1) Tổng 2 góc đối $= 180^\\circ$ (hay gặp 2 góc $90^\\circ$ đối nhau), (2) Hai đỉnh kề cùng nhìn 1 cạnh dưới góc $90^\\circ$.',
          '**Mô hình trực tâm kinh điển TP.HCM:** $\\triangle ABC$ có 2 đường cao $BE, CF$ cắt nhau tại $H$, $M$ trung điểm $BC$, $I$ trung điểm $AH$ ⇒ $BFEC$ nội tiếp tâm $M$; $AEHF$ nội tiếp tâm $I$; $ME, MF$ là tiếp tuyến của $(I)$.',
        ],
        formulas: [
          { label: 'Trụ & Nón', latex: '$V_{\\text{trụ}} = \\pi R^2 h;\\quad V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h$', note: 'Nón bằng 1/3 trụ cùng đáy & chiều cao' },
          { label: 'Hình cầu', latex: '$V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3;\\quad S = 4\\pi R^2$', note: 'Giữ nguyên π để rút gọn trước khi bấm máy' },
        ],
        problemTypes: [
          {
            id: 'g9-t3-d1',
            typeName: 'Dạng 1 (Bài 5 TS10): Thả bi cầu vào ly nước hình trụ',
            methodSteps: ['Tính thể tích bi cầu $V = n\\cdot\\frac{4}{3}\\pi r^3$.', 'Chiều cao nước dâng $\\Delta h = \\frac{V}{\\pi R^2} = \\frac{4nr^3}{3R^2}$ (rút gọn $\\pi$!).'],
            examplePromptMd: 'Thả $3$ viên bi cầu bán kính $r = 2\\text{ cm}$ chìm hoàn toàn vào ly trụ bán kính $R = 4\\text{ cm}$. Tính độ cao nước dâng thêm.',
            exampleSolutionMd: '$\\Delta h = \\frac{3 \\cdot \\frac{4}{3}\\pi \\cdot 2^3}{\\pi \\cdot 4^2} = \\frac{32\\pi}{16\\pi} = 2{,}0\\text{ cm}$.',
          },
          {
            id: 'g9-t3-d2',
            typeName: 'Dạng 2 (Bài 7 TS10): Chứng minh Tứ giác nội tiếp & Hệ thức tích',
            methodSteps: ['Câu a: Chỉ rõ 2 góc $90^\\circ$ đối nhau hoặc cùng nhìn 1 cạnh.', 'Câu b: Ghép 2 tam giác đồng dạng (g.g) từ các góc nội tiếp cùng chắn 1 cung → suy ra đẳng thức tích.'],
            examplePromptMd: 'Cho $\\triangle ABC$ nhọn, hai đường cao $BE, CF$ cắt nhau tại $H$. Chứng minh $BFEC$ nội tiếp và $AE\\cdot AC = AF\\cdot AB$.',
            exampleSolutionMd:
              'a) $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ \\Rightarrow E, F$ cùng thuộc đường tròn đường kính $BC \\Rightarrow BFEC$ nội tiếp.\nb) Xét $\\triangle AEB$ và $\\triangle AFC$ có $\\widehat{A}$ chung, $\\widehat{AEB} = \\widehat{AFC} = 90^\\circ \\Rightarrow \\triangle AEB \\sim \\triangle AFC$ (g.g) $\\Rightarrow \\frac{AE}{AF} = \\frac{AB}{AC} \\Rightarrow AE\\cdot AC = AF\\cdot AB$.',
          },
        ],
        trick: {
          tag: 'Mẹo 7 mô hình TP.HCM',
          title: 'Nhìn hình Bài 7 trong 10 giây đọc ra ngay 6 tứ giác nội tiếp',
          standardTime: '15 phút',
          proTime: '2 phút',
          standardMd: 'Loay hoay tìm góc bằng nhau trên hình rối.',
          proMd: 'Gặp $\\triangle ABC$ có 3 đường cao $AD, BE, CF$ trực tâm $H$: thuộc luôn **3 tứ giác có 2 góc $90^\\circ$ đối nhau** ($AEHF, BDHF, CDHE$) và **3 tứ giác có 2 góc $90^\\circ$ kề nhau** ($BFEC, AFDC, ABDE$)!',
          traps: ['Đề cho đường kính $d = 8\\text{ cm}$ nhưng thế $R = 8$ thay vì $R = 4$.'],
        },
        quickChecks: [
          {
            id: 'g9-t3-q1',
            questionMd: 'Thể tích hình nón có bán kính đáy $R = 3\\text{ cm}$, chiều cao $h = 4\\text{ cm}$ là:',
            options: ['$12\\pi\\text{ cm}^3$', '$36\\pi\\text{ cm}^3$', '$9\\pi\\text{ cm}^3$', '$16\\pi\\text{ cm}^3$'],
            correctIdx: 0,
            explainMd: '$V = \\frac{1}{3}\\pi R^2 h = \\frac{1}{3}\\pi \\cdot 9 \\cdot 4 = 12\\pi\\text{ cm}^3$.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 9 ====================
  {
    id: 'g9-van-c1',
    grade: 9,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu ngoài SGK · Đoạn 200 chữ & Bài văn NLXH TP.HCM (10đ)',
    titleCtst: 'Chinh phục đề Ngữ văn Tuyển sinh 10 TP.HCM 2027 (Rubric)',
    ctstRef: 'Tổng ôn Ngữ văn 9 · Chuẩn Sở GD TP.HCM',
    lessons: [
      {
        id: 'les-van-nlxh-pasr',
        lessonNumber: 1,
        titleKntt: 'Công thức P-A-S-R viết bài NLXH Giải quyết vấn đề đạt 8.5–9.5',
        titleCtst: 'Kỹ thuật viết Đoạn 200 chữ (2đ) & Bài văn NLXH (4đ)',
        estimatedMinutes: 3,
        summaryBullets: [
          'Cấu trúc Ngữ văn TS 10 TP.HCM (120p, ngữ liệu ngoài SGK ≤ 1.300 chữ): **Phần 1 (5đ)** = Đọc hiểu VBVH (3đ) + Đoạn 200 chữ (2đ); **Phần 2 (5đ)** = Đọc hiểu VBNL/TT (1đ) + Bài văn NLXH (4đ).',
          'Khung **P-A-S-R** cho Bài văn NLXH (4đ): **P**roblem (Thực trạng 2–3 câu) → **A**nalysis (Nguyên nhân chủ/khách quan + Hệ lụy) → **S**olutions (**Giải pháp 3 tầng** Cá nhân – Gia đình – Nhà trường/Xã hội) → **R**eflection (Phản đề + Liên hệ).',
        ],
        formulas: [
          { label: 'Đoạn 200 chữ (2,0đ)', latex: '$1{,}25\\text{đ Nội dung} + 0{,}5\\text{đ Hình thức} + 0{,}25\\text{đ Sáng tạo}$', note: 'Viết liền 1 đoạn, KHÔNG xuống dòng!' },
          { label: 'Bài văn NLXH (4,0đ)', latex: '$2{,}5\\text{đ Nội dung} + 1{,}0\\text{đ Lập luận} + 0{,}5\\text{đ Diễn đạt}$', note: 'Dành 50% thân bài cho Giải pháp khả thi' },
        ],
        problemTypes: [
          {
            id: 'g9-v1-d1',
            typeName: 'Dạng 1 (Phần 1): Viết đoạn văn 200 chữ phân tích chi tiết nghệ thuật',
            methodSteps: ['Viết đúng 1 đoạn duy nhất (lùi đầu dòng 1 lần).', 'Câu 1 nêu thẳng chi tiết & chủ đề → 5–7 câu phân tích nghệ thuật + ý nghĩa → Câu chốt thông điệp.'],
            examplePromptMd: 'Viết đoạn 200 chữ phân tích chi tiết "chiếc đồng hồ chạy chậm hai nhịp" trong ngữ liệu ngoài SGK.',
            exampleSolutionMd: 'Mở đoạn giới thiệu biểu tượng "chiếc đồng hồ chạy chậm" → phân tích phép tương phản với thành phố hiện đại → lời thoại mộc mạc của ông Năm → khẳng định giá trị sự sẻ chia gia đình.',
          },
          {
            id: 'g9-v1-d2',
            typeName: 'Dạng 2 (Phần 2): Bài văn NLXH Giải quyết vấn đề đời sống học sinh',
            methodSteps: ['Không kể lể tác hại quá dài.', 'Đưa giải pháp **đo được, làm được ngay** kèm dẫn chứng thực tế TP.HCM.'],
            examplePromptMd: 'Viết bài văn bàn về cách khắc phục thói quen lạm dụng video ngắn ở học sinh TP.HCM.',
            exampleSolutionMd: 'Áp dụng đủ 4 chặng P-A-S-R: Thực trạng (2,8h/ngày) → Nguyên nhân → Giải pháp 3 tầng (Pomodoro 25p, giới hạn app, Đường sách Nguyễn Văn Bình, CLB trường học) → Phản đề & bài học.',
          },
        ],
        trick: {
          tag: 'Khung P-A-S-R 9.0',
          title: 'Biến câu khẩu hiệu sáo rỗng thành lập luận sắc bén',
          standardTime: 'Lan man 6,5đ',
          proTime: 'Sắc nét 9,0đ',
          standardMd: '*"Mỗi chúng ta cần phải cố gắng hơn nữa để trở thành người có ích cho xã hội."* → bị trừ điểm sáo rỗng!',
          proMd: '*"Thay vì cấm đoán cực đoan, học sinh có thể thiết lập khung 25 phút học sâu không thông báo và thay 30 phút lướt màn hình bằng sách giấy."*',
          traps: ['Tách đoạn khi đề hỏi "Viết đoạn văn khoảng 200 chữ" → mất ngay 0,5đ hình thức.'],
        },
        quickChecks: [
          {
            id: 'g9-v1-q1',
            questionMd: 'Tổng độ dài ngữ liệu ngoài SGK trong đề Ngữ văn Tuyển sinh 10 TP.HCM được quy định tối đa là:',
            options: ['500 chữ', '1.300 chữ', '2.500 chữ', 'Không giới hạn'],
            correctIdx: 1,
            explainMd: 'Sở GD&ĐT TP.HCM quy định tổng ngữ liệu ngoài SGK không quá **1.300 chữ**.',
          },
        ],
      },
    ],
  },
  // ==================== KHTN 9 ====================
  {
    id: 'g9-khtn-c1',
    grade: 9,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 1,
    titleKntt: 'Hợp chất Hữu cơ · Alkane, Alkene, Alcohol, Acid & Ester (KHTN 9 · Hóa)',
    titleCtst: 'Hydrocarbon & Dẫn xuất (Danh pháp IUPAC · CV 7991)',
    ctstRef: 'Chủ đề 7–9 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-hoa-1',
        lessonNumber: 1,
        titleKntt: 'Phản ứng cộng Alkene, Ester hóa & Danh pháp IUPAC lớp 9',
        titleCtst: 'Ethylene, Ethylic alcohol, Acetic acid & Phản ứng Ester hóa',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Alkane** ($\\ce{CH4}$): chỉ có liên kết đơn → phản ứng **thế** với $\\ce{Cl2}$ (ánh sáng), KHÔNG làm mất màu $\\ce{Br2}$.',
          '**Alkene** ($\\ce{C2H4}$): có liên kết đôi $\\text{C=C}$ → **làm mất màu dung dịch nước Bromine ($\\ce{Br2}$)**.',
          '**Ester hóa:** $\\ce{CH3COOH + C2H5OH <=>[H2SO4 đ, t^o] CH3COOC2H5 + H2O}$ (tạo Ethyl acetate mùi thơm trái cây).',
        ],
        formulas: [
          { label: 'Phản ứng cộng Br₂', latex: '$\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$', note: 'Nhận biết Ethylene' },
          { label: 'Ester hóa', latex: '$\\ce{CH3COOH + C2H5OH <=>[H2SO4, t^o] CH3COOC2H5 + H2O}$', note: 'Mũi tên 2 chiều thuận nghịch' },
        ],
        iupacTerms: [
          { formula: 'C₂H₄', iupacName: 'Ethylene', phonetic: '/ˈeθɪliːn/', viName: 'Etilen (Alkene)' },
          { formula: 'C₂H₅OH', iupacName: 'Ethanol', phonetic: '/ˈeθənɒl/', viName: 'Rượu etylic (Ethylic alcohol)' },
          { formula: 'CH₃COOH', iupacName: 'Acetic acid', phonetic: '/əˈsiːtɪk ˈæsɪd/', viName: 'Axit axetic (giấm ăn 2–5%)' },
          { formula: 'CH₃COOC₂H₅', iupacName: 'Ethyl acetate', phonetic: '/ˈeθɪl ˈæsɪteɪt/', viName: 'Etyl axetat (Ester)' },
        ],
        problemTypes: [
          {
            id: 'g9-hoa-d1',
            typeName: 'Dạng 1: Nhận biết các khí / chất lỏng hữu cơ mất nhãn',
            methodSteps: ['Dùng quỳ tím nhận biết Acetic acid (hóa đỏ).', 'Dùng $\\ce{Na}$ nhận biết Ethanol (sủi bọt khí $\\ce{H2}$).', 'Dùng nước $\\ce{Br2}$ phân biệt $\\ce{C2H4}$ (mất màu) với $\\ce{CH4}$.'],
            examplePromptMd: 'Trình bày cách nhận biết 3 lọ mất nhãn đựng: Ethanol ($\\ce{C2H5OH}$), Acetic acid ($\\ce{CH3COOH}$) và Ethyl acetate.',
            exampleSolutionMd:
              '1) Cho quỳ tím: hóa đỏ là **Acetic acid**.\n2) Cho mẫu $\\ce{Na}$ vào 2 lọ còn lại: có khí $\\ce{H2}$ thoát ra là **Ethanol**, không hiện tượng là **Ethyl acetate**.',
          },
        ],
        trick: {
          tag: 'Mẹo Hóa 9',
          title: 'Bảo toàn Carbon tính nhanh $\\ce{CO2}$ không cần cân bằng PTHH cháy',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Cân bằng nguyên phương trình đốt cháy $\\ce{C2H5OH + 3O2 -> 2CO2 + 3H2O}$.',
          proMd: 'Nhìn số nguyên tử $C$ trong công thức: $1$ phân tử $\\ce{C2H5OH}$ có $2C \\Rightarrow n_{\\ce{CO2}} = 2 \\cdot n_{\\ce{C2H5OH}}$ ngay lập tức!',
          traps: ['Quên điều kiện $H_2SO_4$ đặc, đun nóng và mũi tên hai chiều trong phản ứng ester hóa.'],
        },
        quickChecks: [
          {
            id: 'g9-hoa-q1',
            questionMd: 'Đốt cháy hoàn toàn $0{,}3\\text{ mol}$ $\\ce{C2H5OH}$ thu được bao nhiêu mol $\\ce{CO2}$?',
            options: ['$0{,}3\\text{ mol}$', '$0{,}6\\text{ mol}$', '$0{,}9\\text{ mol}$', '$1{,}2\\text{ mol}$'],
            correctIdx: 1,
            explainMd: 'Bảo toàn C: $n_{\\ce{CO2}} = 2 \\cdot 0{,}3 = 0{,}6\\text{ mol}$.',
          },
        ],
      },
    ],
  },
]
