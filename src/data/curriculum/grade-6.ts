import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_6_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 6 ====================
  {
    id: 'g6-toan-c1',
    grade: 6,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Tập hợp các số tự nhiên · Tính chia hết',
    titleCtst: 'Số tự nhiên · Lũy thừa · ƯCLN và BCNN',
    ctstRef: 'Chương 1 · CTST Toán 6 Tập 1',
    lessons: [
      {
        id: 'g6-toan-1-1',
        lessonNumber: 1,
        titleKntt: 'Lũy thừa với số mũ tự nhiên & Thứ tự thực hiện phép tính',
        titleCtst: 'Lũy thừa với số mũ tự nhiên · Thứ tự phép tính',
        estimatedMinutes: 3,
        summaryBullets: [
          'Lũy thừa bậc $n$ của $a$: $a^n = \\underbrace{a\\cdot a\\cdots a}_{n\\text{ thừa số}}$ (quy ước $a^0 = 1$ với $a \\neq 0$).',
          'Nhân cùng cơ số → **cộng mũ** ($a^m \\cdot a^n = a^{m+n}$). Chia cùng cơ số → **trừ mũ** ($a^m : a^n = a^{m-n}$).',
          'Thứ tự tính: **Trong ngoặc** `() → [] → {}` → **Lũy thừa** → **Nhân, chia** → **Cộng, trừ**.',
        ],
        formulas: [
          { label: 'Nhân lũy thừa', latex: '$a^m \\cdot a^n = a^{m+n}$', note: 'Giữ nguyên cơ số a' },
          { label: 'Chia lũy thừa', latex: '$a^m : a^n = a^{m-n}$', note: 'a ≠ 0, m ≥ n' },
          { label: 'Số mũ 0', latex: '$a^0 = 1\\; (a \\neq 0)$', note: 'Mọi số khác 0 mũ 0 đều bằng 1' },
        ],
        problemTypes: [
          {
            id: 'g6-t1-d1',
            typeName: 'Dạng 1: Tính giá trị biểu thức có lũy thừa & ngoặc',
            methodSteps: [
              'Tính lũy thừa trước, tuyệt đối không cộng trừ trước nhân chia.',
              'Phá lần lượt ngoặc tròn `()`, ngoặc vuông `[]`, ngoặc nhọn `{}`.',
            ],
            examplePromptMd: 'Tính giá trị biểu thức: $A = 120 - [5^2 \\cdot 2 - (18 - 3^2)]$.',
            exampleSolutionMd:
              '$A = 120 - [25 \\cdot 2 - (18 - 9)]$\n$= 120 - [50 - 9] = 120 - 41 = 79$.',
          },
          {
            id: 'g6-t1-d2',
            typeName: 'Dạng 2: Tìm x trong lũy thừa (đưa về cùng cơ số)',
            methodSteps: [
              'Cô lập lũy thừa chứa $x$ về một vế.',
              'Đưa hai vế về cùng cơ số ($a^x = a^k \\Rightarrow x = k$) hoặc cùng số mũ.',
            ],
            examplePromptMd: 'Tìm số tự nhiên $x$ biết: $3^{x+1} - 5 = 22$.',
            exampleSolutionMd:
              '$3^{x+1} = 22 + 5 = 27 = 3^3$\n$\\Rightarrow x + 1 = 3 \\Rightarrow x = 2$.\nVậy $x = 2$.',
          },
        ],
        trick: {
          tag: 'Mẹo tính nhanh Lớp 6',
          title: 'Nhớ nhanh bảng lũy thừa vàng $2^n, 3^n, 5^n$',
          standardTime: '3 phút',
          proTime: '20 giây',
          standardMd: 'Nhân nhẩm từng bước $2\\cdot 2\\cdot 2\\dots$ dễ đếm thiếu một thừa số.',
          proMd: 'Thuộc lòng 3 mốc vàng: $2^5 = 32,\\; 2^6 = 64,\\; 2^{10} = 1024$; $3^3 = 27,\\; 3^4 = 81$; $5^3 = 125$. Gặp $27, 81, 125$ đổi ngay thành lũy thừa!',
          traps: ['Nhầm $2^3 = 2 \\times 3 = 6$ (sai! Đúng là $2 \\times 2 \\times 2 = 8$).'],
        },
        quickChecks: [
          {
            id: 'g6-t1-q1',
            questionMd: 'Kết quả của phép tính $2^3 \\cdot 2^2 + 5^0$ bằng:',
            options: ['$33$', '$32$', '$17$', '$65$'],
            correctIdx: 0,
            explainMd: '$2^3\\cdot 2^2 = 2^5 = 32$; $5^0 = 1 \\Rightarrow 32 + 1 = 33$.',
          },
        ],
      },
      {
        id: 'g6-toan-1-2',
        lessonNumber: 2,
        titleKntt: 'Ước chung lớn nhất (ƯCLN) & Bội chung nhỏ nhất (BCNN)',
        titleCtst: 'Ước chung lớn nhất · Bội chung nhỏ nhất & Toán thực tế',
        estimatedMinutes: 3,
        summaryBullets: [
          'Phân tích mỗi số ra thừa số nguyên tố (VD: $24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2$).',
          '**ƯCLN:** Chọn thừa số nguyên tố **chung** với số mũ **nhỏ nhất**.',
          '**BCNN:** Chọn thừa số nguyên tố **chung và riêng** với số mũ **lớn nhất**.',
        ],
        formulas: [
          { label: 'ƯCLN', latex: '$\\text{Chung} \\rightarrow \\text{Mũ NHỎ nhất}$', note: 'Bài toán chia đều vào nhiều nhóm nhất' },
          { label: 'BCNN', latex: '$\\text{Chung \& Riêng} \\rightarrow \\text{Mũ LỚN nhất}$', note: 'Bài toán xếp hàng, gặp lại nhau sau mấy ngày' },
        ],
        problemTypes: [
          {
            id: 'g6-t12-d1',
            typeName: 'Dạng 1: Toán chia quà nhiều phần nhất (ƯCLN)',
            methodSteps: [
              'Thấy từ khóa *"chia đều", "nhiều nhất"* → gọi số phần là $x$, suy ra $x = \\text{ƯCLN}(a, b)$.',
              'Phân tích ra thừa số nguyên tố → tìm ƯCLN → tính số món trong mỗi phần.',
            ],
            examplePromptMd:
              'Cô giáo có $24$ cây bút và $36$ quyển vở muốn chia đều vào các phần thưởng. Hỏi có thể chia được nhiều nhất bao nhiêu phần thưởng?',
            exampleSolutionMd:
              'Số phần thưởng nhiều nhất là $\\text{ƯCLN}(24, 36)$.\n$24 = 2^3 \\cdot 3$; $36 = 2^2 \\cdot 3^2$.\n$\\Rightarrow \\text{ƯCLN}(24, 36) = 2^2 \\cdot 3 = 12$.\nVậy chia được nhiều nhất $12$ phần thưởng (mỗi phần $2$ bút và $3$ vở).',
          },
          {
            id: 'g6-t12-d2',
            typeName: 'Dạng 2: Toán xếp hàng / lịch trực gặp nhau (BCNN)',
            methodSteps: [
              'Thấy từ khóa *"xếp hàng vừa đủ", "cùng trực lại sau ít nhất bao nhiêu ngày"* → dùng **BCNN**.',
              'Nếu đề cho khoảng số lượng (VD: từ 100 đến 150) thì nhân BCNN với $k = 1, 2, 3...$ để chọn số rơi đúng khoảng.',
            ],
            examplePromptMd:
              'An cứ $6$ ngày đến thư viện một lần, Bình cứ $8$ ngày một lần. Hôm nay hai bạn gặp nhau, hỏi ít nhất sau bao nhiêu ngày hai bạn lại gặp nhau?',
            exampleSolutionMd:
              'Số ngày ít nhất là $\\text{BCNN}(6, 8)$.\n$6 = 2 \\cdot 3$; $8 = 2^3 \\Rightarrow \\text{BCNN}(6, 8) = 2^3 \\cdot 3 = 24$.\nVậy ít nhất sau $24$ ngày hai bạn lại gặp nhau.',
          },
        ],
        trick: {
          tag: 'Mẹo phân biệt ƯCLN vs BCNN',
          title: 'Đọc từ khóa trong 3 giây không bao giờ nhầm',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Đọc đi đọc lại đề mà vẫn phân vân không biết nên tìm ƯCLN hay BCNN.',
          proMd: '**Chia nhỏ ra** (chia quà, cắt giấy thành ô vuông lớn nhất) → **ƯCLN**.\n**Gom lớn lên / Lặp chu kỳ** (xếp hàng vừa đủ, lịch gặp lại) → **BCNN**.',
          traps: ['Quên đối chiếu khoảng điều kiện của bài toán xếp hàng (VD: số học sinh trong khoảng 200 đến 250).'],
        },
        quickChecks: [
          {
            id: 'g6-t12-q1',
            questionMd: 'Tìm $\\text{ƯCLN}(18, 24)$:',
            options: ['$3$', '$6$', '$12$', '$72$'],
            correctIdx: 1,
            explainMd: '$18 = 2\\cdot 3^2$, $24 = 2^3\\cdot 3 \\Rightarrow \\text{ƯCLN} = 2\\cdot 3 = 6$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g6-toan-c2',
    grade: 6,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Số nguyên · Phân số & Hình học trực quan',
    titleCtst: 'Số nguyên · Phân số · Hình phẳng cơ bản',
    ctstRef: 'Chương 2, 5, 6 · CTST Toán 6',
    lessons: [
      {
        id: 'g6-toan-2-1',
        lessonNumber: 1,
        titleKntt: 'Quy tắc dấu ngoặc & Phép tính Số nguyên – Phân số',
        titleCtst: 'Phép cộng trừ số nguyên & Toán phân số thực tế',
        estimatedMinutes: 3,
        summaryBullets: [
          'Trước ngoặc có dấu `+`: bỏ ngoặc **giữ nguyên dấu** các số hạng bên trong.',
          'Trước ngoặc có dấu `-`: bỏ ngoặc phải **đổi dấu toàn bộ** số hạng bên trong (`+` thành `-`, `-` thành `+`).',
          'Nhân/chia hai số nguyên: **Cùng dấu ra Dương (`+`)**, **Khác dấu ra Âm (`-`)**.',
        ],
        formulas: [
          { label: 'Tìm m/n của a', latex: '$a \\cdot \\frac{m}{n}$', note: 'Biết tổng, tìm phần' },
          { label: 'Tìm số biết m/n là b', latex: '$b : \\frac{m}{n}$', note: 'Biết phần, tìm ngược lại tổng' },
        ],
        problemTypes: [
          {
            id: 'g6-t2-d1',
            typeName: 'Dạng 1: Tính hợp lí bằng quy tắc dấu ngoặc & nhóm số đối',
            methodSteps: ['Bỏ ngoặc cẩn thận dấu `-`.', 'Nhóm các cặp số đối nhau hoặc cộng tròn chục/trăm.'],
            examplePromptMd: 'Tính hợp lí: $B = (135 - 78) - (35 - 78)$.',
            exampleSolutionMd: '$B = 135 - 78 - 35 + 78 = (135 - 35) + (-78 + 78) = 100 + 0 = 100$.',
          },
          {
            id: 'g6-t2-d2',
            typeName: 'Dạng 2: Toán thực tế Phân số & Giảm giá phần trăm',
            methodSteps: ['Giảm $p\\%$ nghĩa là giá mới bằng $(100\\% - p\\%)$ giá cũ.', 'Đọc kỹ đề hỏi tìm giá mới (nhân) hay tìm giá cũ (chia).'],
            examplePromptMd: 'Một chiếc cặp giá $300\\,000$đ được giảm $20\\%$. Hỏi giá sau khi giảm là bao nhiêu?',
            exampleSolutionMd: 'Giá sau giảm chiếm $100\\% - 20\\% = 80\\%$.\nSố tiền phải trả: $300\\,000 \\cdot 80\\% = 240\\,000$ (đồng).',
          },
        ],
        trick: {
          tag: 'Mẹo dấu số nguyên',
          title: 'Quy tắc "Nợ – Có" không bao giờ cộng nhầm số âm',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm lẫn giữa $-15 + 8$ thành $-23$ hoặc $+7$.',
          proMd: 'Coi dấu `-` là **đang nợ**, dấu `+` là **đang có**: Nợ $15$ mà trả $8$ → còn nợ $7$ (`-7`). Nợ $15$ lại nợ thêm $8$ → nợ $23$ (`-23`).',
          traps: ['Quên đổi dấu số hạng thứ hai khi trước ngoặc là dấu trừ: $-(a - b) = -a + b$.'],
        },
        quickChecks: [
          {
            id: 'g6-t2-q1',
            questionMd: 'Giá trị của $(-12) + 5 - (-7)$ là:',
            options: ['$0$', '$-14$', '$-10$', '$14$'],
            correctIdx: 0,
            explainMd: '$(-12) + 5 + 7 = (-12) + 12 = 0$.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 6 ====================
  {
    id: 'g6-van-c1',
    grade: 6,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu Truyện dân gian & Viết bài văn Kể lại trải nghiệm',
    titleCtst: 'Lắng nghe lịch sử nước mình · Truyện & Trải nghiệm',
    ctstRef: 'Bài 1–4 · CTST Ngữ văn 6',
    lessons: [
      {
        id: 'g6-van-1-1',
        lessonNumber: 1,
        titleKntt: '4 Biện pháp tu từ cốt lõi & Dàn ý Kể lại một trải nghiệm',
        titleCtst: 'So sánh, Nhân hóa, Ẩn dụ, Hoán dụ & Kể trải nghiệm',
        estimatedMinutes: 3,
        summaryBullets: [
          '**So sánh:** Đối chiếu 2 sự vật có nét tương đồng (thường có từ *như, là, tựa*).',
          '**Nhân hóa:** Gọi hoặc tả vật bằng từ ngữ của con người (*mây cười, gió hát*).',
          '**Ẩn dụ vs Hoán dụ:** Ẩn dụ dựa trên nét **giống nhau** (*người cha mái tóc bạc*); Hoán dụ dựa trên quan hệ **gần gũi/bộ phận – toàn thể** (*áo nâu cùng với áo xanh*).',
        ],
        formulas: [
          { label: 'Trả lời câu Biện pháp tu từ', latex: '$\\text{Gọi tên} + \\text{Chỉ ra từ ngữ} + \\text{Tác dụng (Gợi hình + Gợi cảm)}$', note: 'Đủ 3 bước ăn trọn 1,0đ' },
        ],
        problemTypes: [
          {
            id: 'g6-v1-d1',
            typeName: 'Dạng 1: Nêu tác dụng Biện pháp tu từ (Đọc hiểu)',
            methodSteps: ['Bước 1: Gọi chính xác tên biện pháp.', 'Bước 2: Trích đúng cụm từ.', 'Bước 3: Nêu tác dụng nghệ thuật (sinh động) + nội dung (thể hiện tình cảm gì).'],
            examplePromptMd: 'Chỉ ra và nêu tác dụng biện pháp tu từ trong câu: *"Dòng sông Sài Gòn uốn lượn như một dải lụa mềm ôm lấy thành phố."*',
            exampleSolutionMd:
              '• **Biện pháp:** So sánh (*uốn lượn như một dải lụa mềm*) và Nhân hóa (*ôm lấy thành phố*).\n• **Tác dụng:** Làm cho hình ảnh dòng sông hiện lên mềm mại, dịu dàng và gần gũi như người mẹ che chở thành phố; thể hiện niềm tự hào, yêu mến của tác giả.',
          },
          {
            id: 'g6-v1-d2',
            typeName: 'Dạng 2: Lập dàn ý Kể lại một trải nghiệm đáng nhớ (Ngôi thứ nhất)',
            methodSteps: ['Dùng ngôi thứ nhất (xưng *tôi/em*).', 'Kể theo trình tự thời gian, có ít nhất 1 chi tiết cảm xúc/suy nghĩ nội tâm và bài học rút ra.'],
            examplePromptMd: 'Lập dàn ý nhanh đề: *Kể lại một trải nghiệm khiến em nhớ mãi cùng gia đình.*',
            exampleSolutionMd:
              '• **Mở bài:** Giới thiệu trải nghiệm (thời gian, địa điểm, người cùng tham gia).\n• **Thân bài:** (1) Hoàn cảnh bắt đầu → (2) Diễn biến chính & cao trào bất ngờ → (3) Cảm xúc, suy nghĩ của em lúc đó.\n• **Kết bài:** Bài học/ý nghĩa của kỷ niệm đối với em hôm nay.',
          },
        ],
        trick: {
          tag: 'Mẹo Tiếng Việt 6',
          title: 'Phân biệt Ẩn dụ & Hoán dụ trong 5 giây',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Học thuộc định nghĩa dài dòng rồi vào bài vẫn nhầm 2 biện pháp này.',
          proMd: '**Ẩn dụ = Giống nhau** (thử chèn chữ *"như"* vào thấy hợp nghĩa: *mặt trời trong lăng* = giống mặt trời).\n**Hoán dụ = Đi liền với nhau** (lấy áo chỉ người, lấy bàn tay chỉ người lao động — chèn chữ *"như"* thấy vô lí!).',
          traps: ['Trả lời câu biện pháp tu từ mà chỉ ghi mỗi tên biện pháp, quên viết tác dụng → mất 75% số điểm!'],
        },
        quickChecks: [
          {
            id: 'g6-v1-q1',
            questionMd: 'Câu *"Bàn tay ta làm nên tất cả"* sử dụng biện pháp tu từ nào?',
            options: ['So sánh', 'Hoán dụ', 'Nhân hóa', 'Điệp ngữ'],
            correctIdx: 1,
            explainMd: 'Lấy bộ phận (*bàn tay*) để chỉ toàn thể (*con người lao động*) → **Hoán dụ**.',
          },
        ],
      },
    ],
  },
  // ==================== KHTN 6 ====================
  {
    id: 'g6-khtn-c1',
    grade: 6,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 1,
    titleKntt: 'Đo lường · Lực & Trọng lượng (KHTN 6 · Vật lí)',
    titleCtst: 'Các phép đo · Lực và tác dụng của lực',
    ctstRef: 'Chủ đề 1 & 9 · CTST KHTN 6',
    lessons: [
      {
        id: 'g6-khtn-ly-1',
        lessonNumber: 1,
        titleKntt: 'Đổi đơn vị đo & Công thức Trọng lượng $P = 10m$',
        titleCtst: 'Đo chiều dài, khối lượng & Tính trọng lượng vật',
        estimatedMinutes: 3,
        summaryBullets: [
          'Đơn vị chuẩn SI: Chiều dài ($\text{m}$), Khối lượng ($\text{kg}$), Thời gian ($\text{s}$), Lực ($\text{N}$).',
          'Trọng lực là lực hút của Trái Đất, phương thẳng đứng, chiều hướng về tâm Trái Đất.',
          'Công thức liên hệ trọng lượng $P$ (N) và khối lượng $m$ (kg): $P = 10 \\cdot m$.',
        ],
        formulas: [
          { label: 'Trọng lượng', latex: '$P = 10 \\cdot m$', note: 'm tính bằng kg, P tính bằng Newton (N)' },
          { label: 'Đổi khối lượng', latex: '$1\\text{ tấn} = 1000\\text{ kg};\\; 1\\text{ kg} = 1000\\text{ g}$', note: 'Luôn đổi về kg trước khi tính P' },
        ],
        problemTypes: [
          {
            id: 'g6-ly-d1',
            typeName: 'Dạng 1: Tính trọng lượng & Biểu diễn vectơ lực',
            methodSteps: ['Đổi khối lượng về $\\text{kg}$.', 'Áp dụng $P = 10m$ để tính trọng lượng theo đơn vị $\\text{N}$.'],
            examplePromptMd: 'Một túi táo có khối lượng $750\\text{ g}$. Tính trọng lượng của túi táo đó.',
            exampleSolutionMd: 'Đổi $m = 750\\text{ g} = 0{,}75\\text{ kg}$.\nTrọng lượng túi táo: $P = 10 \\cdot m = 10 \\cdot 0{,}75 = 7{,}5\\text{ N}$.',
          },
        ],
        trick: {
          tag: 'Mẹo KHTN 6',
          title: 'Nhớ nhanh $P = 10m$ và bẫy đơn vị gam',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lấy thẳng $750 \\times 10 = 7500\\text{ N}$ (nặng bằng cả chiếc ô tô!).',
          proMd: 'Nhẩm nhanh: **$100\\text{ g} \\leftrightarrow 1\\text{ N}$**, nên thấy số gam chỉ cần chia $100$ là ra ngay Newton ($750\\text{ g} = 7{,}5\\text{ N}$)!',
          traps: ['Quên đổi gam (`g`) sang kilôgam (`kg`) trước khi nhân 10.'],
        },
        quickChecks: [
          {
            id: 'g6-ly-q1',
            questionMd: 'Một vật có trọng lượng $45\\text{ N}$ thì có khối lượng là:',
            options: ['$450\\text{ kg}$', '$4{,}5\\text{ kg}$', '$45\\text{ g}$', '$0{,}45\\text{ kg}$'],
            correctIdx: 1,
            explainMd: '$m = P / 10 = 45 / 10 = 4{,}5\\text{ kg}$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g6-khtn-c2',
    grade: 6,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 2,
    titleKntt: 'Các thể của chất · Oxygen & Tách chất (KHTN 6 · Hóa)',
    titleCtst: 'Chất quanh ta · Không khí & Hỗn hợp tách chất',
    ctstRef: 'Chủ đề 3, 4, 5 · CTST KHTN 6',
    lessons: [
      {
        id: 'g6-khtn-hoa-1',
        lessonNumber: 1,
        titleKntt: 'Thành phần Không khí (IUPAC) & 3 Phương pháp tách chất',
        titleCtst: 'Oxygen, Không khí & Tách chất ra khỏi hỗn hợp',
        estimatedMinutes: 3,
        summaryBullets: [
          'Thành phần không khí: **$78\\%$ Nitrogen**, **$21\\%$ Oxygen**, **$1\\%$ khí khác** (Carbon dioxide, hơi nước, khí hiếm).',
          '**Lọc:** Tách chất rắn không tan khỏi chất lỏng (cát + nước).',
          '**Cô cạn:** Tách chất rắn tan không bay hơi khỏi nước (muối + nước). **Chiết:** Tách 2 chất lỏng không tan vào nhau (dầu ăn + nước).',
        ],
        formulas: [
          { label: 'Tỉ lệ Không khí', latex: '$78\\%\\;\\ce{N2} + 21\\%\\;\\ce{O2} + 1\\%\\text{ khác}$', note: 'Oxygen duy trì sự sống & sự cháy' },
        ],
        iupacTerms: [
          { formula: 'O₂', iupacName: 'Oxygen', phonetic: '/ˈɒksɪdʒən/', viName: 'Khí oxi (21% không khí)' },
          { formula: 'N₂', iupacName: 'Nitrogen', phonetic: '/ˈnaɪtrədʒən/', viName: 'Khí nitơ (78% không khí)' },
          { formula: 'CO₂', iupacName: 'Carbon dioxide', phonetic: '/ˌkɑːbən daɪˈɒksaɪd/', viName: 'Khí cacbonic' },
        ],
        problemTypes: [
          {
            id: 'g6-hoa-d1',
            typeName: 'Dạng 1: Chọn phương pháp tách chất phù hợp',
            methodSteps: ['Xác định 2 chất là rắn–lỏng hay lỏng–lỏng, có tan vào nhau không.', 'Không tan (rắn+lỏng) → Lọc; Tan (muối+nước) → Cô cạn; Không tan (lỏng+lỏng) → Chiết.'],
            examplePromptMd: 'Trình bày cách tách riêng muối ăn và cát ra khỏi hỗn hợp muối ăn lẫn cát.',
            exampleSolutionMd:
              '1) Hòa hỗn hợp vào nước: muối tan, cát không tan.\n2) Dùng phễu **lọc** thu được cát trên giấy lọc và nước muối chảy xuống.\n3) **Cô cạn** nước muối cho nước bay hơi, thu được muối ăn tinh khiết.',
          },
        ],
        trick: {
          tag: 'Mẹo tách chất 5 giây',
          title: 'Nhớ 3 từ khóa: Lọc (Cát) – Cô (Muối) – Chiết (Dầu)',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Nhầm lẫn giữa phương pháp lọc và cô cạn khi tách muối khỏi nước.',
          proMd: 'Muối tan trong nước nên đi xuyên qua giấy lọc — **không bao giờ lọc được muối**, bắt buộc dùng **Cô cạn**!',
          traps: ['Chọn phương pháp lọc để tách dung dịch muối ăn (sai hoàn toàn).'],
        },
        quickChecks: [
          {
            id: 'g6-hoa-q1',
            questionMd: 'Để tách dầu ăn nổi trên mặt nước, ta dùng phương pháp nào?',
            options: ['Lọc', 'Cô cạn', 'Chiết', 'Sàng'],
            correctIdx: 2,
            explainMd: 'Dầu ăn và nước là hai chất lỏng không tan vào nhau, tách thành 2 lớp → dùng phễu **Chiết**.',
          },
        ],
      },
    ],
  },
  {
    id: 'g6-khtn-c3',
    grade: 6,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 3,
    titleKntt: 'Tế bào & Đa dạng thế giới sống (KHTN 6 · Sinh)',
    titleCtst: 'Tế bào — Đơn vị cơ sở của sự sống & 5 Giới sinh vật',
    ctstRef: 'Chủ đề 6–8 · CTST KHTN 6',
    lessons: [
      {
        id: 'g6-khtn-sinh-1',
        lessonNumber: 1,
        titleKntt: 'Cấu tạo Tế bào (Nhân sơ vs Nhân thực · Thực vật vs Động vật)',
        titleCtst: 'Tế bào thực vật & Tế bào động vật',
        estimatedMinutes: 3,
        summaryBullets: [
          'Mọi tế bào đều có 3 thành phần chính: **Màng tế bào**, **Tế bào chất**, và **Nhân (hoặc vùng nhân)**.',
          'Tế bào **Thực vật** có thêm **Thành tế bào** (cứng cáp), **Lục lạp** (quang hợp) và **Không bào lớn** — tế bào Động vật không có.',
          'Sự lớn lên & sinh sản (phân chia) của tế bào giúp cơ thể sinh vật lớn lên.',
        ],
        formulas: [
          { label: 'Số tế bào sau k lần phân chia', latex: '$N = 2^k$', note: 'Từ 1 tế bào mẹ ban đầu' },
        ],
        problemTypes: [
          {
            id: 'g6-sinh-d1',
            typeName: 'Dạng 1: Tính số tế bào con tạo thành sau k lần phân chia',
            methodSteps: ['Xác định số tế bào ban đầu $a$ và số lần phân chia $k$.', 'Áp dụng $N = a \\cdot 2^k$.'],
            examplePromptMd: 'Một tế bào thực vật phân chia liên tiếp $4$ lần. Tính số tế bào con tạo thành.',
            exampleSolutionMd: 'Số tế bào con tạo thành: $N = 2^4 = 16$ (tế bào).',
          },
        ],
        trick: {
          tag: 'Mẹo Sinh 6',
          title: 'Phân biệt Tế bào Thực vật vs Động vật bằng 2 chữ "Thành – Lục"',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Học thuộc bảng so sánh 8 dòng dễ quên.',
          proMd: 'Cây xanh đứng vững được và quang hợp được nên chỉ Thực vật có **Thành tế bào** + **Lục lạp**!',
          traps: ['Tính nhầm 1 tế bào chia 4 lần thành $2 \\times 4 = 8$ (sai! Phải là $2^4 = 16$).'],
        },
        quickChecks: [
          {
            id: 'g6-sinh-q1',
            questionMd: 'Bào quan nào chỉ có ở tế bào thực vật giúp cây quang hợp?',
            options: ['Màng tế bào', 'Lục lạp', 'Nhân tế bào', 'Ti thể'],
            correctIdx: 1,
            explainMd: '**Lục lạp** chứa chất diệp lục giúp thực vật quang hợp tạo chất hữu cơ.',
          },
        ],
      },
    ],
  },
]
