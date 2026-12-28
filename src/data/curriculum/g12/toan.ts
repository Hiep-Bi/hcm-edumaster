import type { CurriculumChapter } from '@/types/curriculum'

export const G12_TOAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g12-toan-c1',
    grade: 12,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số',
    titleCtst: 'Ứng dụng đạo hàm để khảo sát hàm số',
    ctstRef: 'Chương 1 · CTST Toán 12 (Tập 1)',
    lessons: [
      {
        id: 'les-toan12-gheptrục',
        lessonNumber: 1,
        titleKntt: 'Đơn điệu, Cực trị, Tiệm cận xiên & Ghép trục 3 dòng',
        titleCtst: 'Tính đơn điệu, cực trị & Đường tiệm cận của đồ thị hàm số',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Đơn điệu & Cực trị:** Hàm số đồng biến khi $y\' \\ge 0$ (chỉ bằng $0$ tại hữu hạn điểm); điểm cực trị là nơi $y\'$ đổi dấu qua nghiệm bội lẻ.',
          '**Tiệm cận xiên (GDPT 2018):** Hàm phân thức $y = \\frac{ax^2+bx+c}{dx+e}$ chia đa thức ra $y = mx + n + \\frac{k}{dx+e} \\Rightarrow$ TCX là $y = mx + n$.',
          '**Ghép trục 3 dòng:** Dòng 1 ($x$) $\\rightarrow$ Dòng 2 ($u(x)$ chèn cực trị của $f$) $\\rightarrow$ Dòng 3 ($f(u)$) xử lý cực trị hàm hợp trong 45 giây.',
        ],
        formulas: [
          {
            label: 'Tiệm cận xiên',
            latex: '$a = \\lim_{x \\to \\pm\\infty}\\frac{f(x)}{x};\\quad b = \\lim_{x \\to \\pm\\infty}[f(x) - ax]$',
            note: 'Với phân thức bậc 2/bậc 1 chỉ cần chia đa thức lấy thương bậc nhất',
          },
          {
            label: 'Đạo hàm hàm bậc 2/bậc 1',
            latex: '$\\left(\\frac{ax^2+bx+c}{dx+e}\\right)\' = \\frac{adx^2 + 2aex + be - cd}{(dx+e)^2}$',
            note: 'Quy tắc định thức nhanh không cần nháp dài',
          },
          {
            label: 'Sơ đồ Ghép trục 3 dòng',
            latex: '$x \\longrightarrow u(x) \\longrightarrow f(u)$',
            note: 'Đếm số lần đổi chiều trên dòng 3 = số điểm cực trị',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c1-l1-d1',
            typeName: 'Dạng 1: Xác định Tiệm cận đứng, Tiệm cận ngang & Tiệm cận xiên',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm nghiệm mẫu $dx + e = 0$ (không làm tử bằng $0$) $\\Rightarrow$ Tiệm cận đứng $x = x_0$.',
              'Chia đa thức tử cho mẫu: $y = mx + n + \\frac{k}{dx+e} \\Rightarrow$ Tiệm cận xiên $y = mx + n$.',
            ],
            examplePromptMd: 'Tìm tiệm cận đứng và tiệm cận xiên của đồ thị hàm số $y = \\frac{x^2 + x - 1}{x - 1}$.',
            exampleSolutionMd:
              'Mẫu $x - 1 = 0 \\Leftrightarrow x = 1$ (tử tại $x = 1$ bằng $1 \\neq 0$) $\\Rightarrow$ TCĐ: **$x = 1$**.\nChia đa thức: $y = \\frac{(x - 1)(x + 2) + 1}{x - 1} = x + 2 + \\frac{1}{x - 1}$.\nVậy tiệm cận xiên là **$y = x + 2$**.',
            practiceItems: [
              {
                id: 'g12-toan-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đồ thị hàm số $y = \\frac{2x^2 - 3x + 5}{x - 2}$ có tiệm cận xiên $y = ax + b$. Tính giá trị $a + b$.',
                hintMd: 'Chia $(2x^2 - 3x + 5) : (x - 2) = 2x + 1$ dư $7$.',
                expectedAnswer: '3',
                solutionMd: '$y = 2x + 1 + \\frac{7}{x - 2} \\Rightarrow a = 2,\\; b = 1 \\Rightarrow a + b = \\mathbf{3}$.',
              },
              {
                id: 'g12-toan-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Gọi $I(x_0; y_0)$ là giao điểm của tiệm cận đứng và tiệm cận xiên của đồ thị $y = \\frac{x^2 - 4x + 7}{x - 1}$. Tính $x_0 + y_0$.',
                hintMd: 'TCĐ là $x = 1$; chia đa thức ra $y = x - 3 + \\frac{4}{x - 1}$ nên TCX là $y = x - 3$. Thay $x = 1$ vào TCX.',
                expectedAnswer: '-1',
                solutionMd: 'TCĐ $x = 1$, TCX $y = x - 3 \\Rightarrow I(1; -2) \\Rightarrow x_0 + y_0 = 1 + (-2) = \\mathbf{-1}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c1-l1-d2',
            typeName: 'Dạng 2: Tìm khoảng đơn điệu & Cực trị hàm bậc 3 và phân thức bậc 2/bậc 1',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $y\'$, tìm tập xác định và giải $y\' = 0$.',
              'Xét dấu $y\'$ (hoặc dùng bảng biến thiên) để xác định điểm cực đại, cực tiểu và khoảng đồng biến/nghịch biến.',
            ],
            examplePromptMd: 'Tìm điểm cực tiểu của hàm số $y = \\frac{x^2 - 2x + 4}{x - 2}$.',
            exampleSolutionMd:
              'TXĐ: $D = \\mathbb{R} \\setminus \\{2\\}$. Viết lại $y = x + \\frac{4}{x - 2}$.\n$y\' = 1 - \\frac{4}{(x - 2)^2} = 0 \\Leftrightarrow (x - 2)^2 = 4 \\Leftrightarrow x = 0$ hoặc $x = 4$.\nXét dấu: trên $(2; 4)$ có $y\' < 0$, trên $(4; +\\infty)$ có $y\' > 0$. Vậy hàm số đạt cực tiểu tại **$x = 4$**.',
            practiceItems: [
              {
                id: 'g12-toan-c1-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hàm số $y = x^3 - 3x^2 - 9x + 2$ đạt cực đại tại $x$ bằng bao nhiêu?',
                hintMd: 'Tính $y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$. Với $a > 0$, cực đại ở bên trái.',
                expectedAnswer: '-1',
                solutionMd: '$y\' = 3(x + 1)(x - 3) = 0$. Dấu $y\'$ đổi từ $+$ sang $-$ qua $x = -1 \\Rightarrow x_{\\text{CĐ}} = \\mathbf{-1}$.',
              },
              {
                id: 'g12-toan-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Có bao nhiêu giá trị nguyên của $m$ để hàm số $y = \\frac{1}{3}x^3 - mx^2 + (m + 6)x - 1$ đồng biến trên $\\mathbb{R}$?',
                hintMd: 'Điều kiện $y\' = x^2 - 2mx + m + 6 \\ge 0\\;\\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta\' = m^2 - m - 6 \\le 0$.',
                expectedAnswer: '6',
                solutionMd: '$\\Delta\' = m^2 - m - 6 \\le 0 \\Leftrightarrow -2 \\le m \\le 3 \\Rightarrow m \\in \\{-2;-1;0;1;2;3\\}$ gồm **$6$** giá trị nguyên.',
              },
            ],
          },
          {
            id: 'g12-toan-c1-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Đếm cực trị & Tương giao hàm hợp $g(x) = f(u(x))$ bằng Ghép trục',
            level: 'NANG_CAO',
            methodSteps: [
              'Tìm các điểm cực trị của ruột $u(x)$ và vẽ chiều biến thiên của $u(x)$ ở dòng 2.',
              'Chèn các điểm cực trị của $f(t)$ nằm trong từng khoảng biến thiên của $u$, rồi đếm số lần đổi chiều của $f(u)$.',
            ],
            examplePromptMd: 'Cho hàm số $f(t)$ có đúng $2$ điểm cực trị là $t = -1$ và $t = 2$. Tìm số điểm cực trị của hàm số $g(x) = f(x^2 - 2)$.',
            exampleSolutionMd:
              'Xét $u(x) = x^2 - 2 \\Rightarrow u\'(x) = 2x = 0 \\Leftrightarrow x = 0$, $u(0) = -2$.\nDòng 2: $+\\infty \\searrow -2 \\nearrow +\\infty$. Mỗi nhánh đi qua cả $-1$ và $2$.\nSố điểm cực trị $= 1$ (tại $x = 0$) $+ 2$ (cắt $-1$) $+ 2$ (cắt $2$) $= \\mathbf{5}$.',
            practiceItems: [
              {
                id: 'g12-toan-c1-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $f(t)$ có đúng $2$ điểm cực trị là $t = -3$ và $t = 1$. Hàm số $g(x) = f(x^2 - 2)$ có bao nhiêu điểm cực trị?',
                hintMd: '$u(x) = x^2 - 2 \\ge -2$ nên không đi qua $-3$, chỉ cắt $1$ hai lần cộng với cực trị tại $x = 0$.',
                expectedAnswer: '3',
                solutionMd: 'Hai nhánh $+\\infty \\searrow -2 \\nearrow +\\infty$ không qua $-3$, mỗi nhánh qua $1$ một lần $\\Rightarrow 1 + 2 = \\mathbf{3}$ điểm cực trị.',
              },
              {
                id: 'g12-toan-c1-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $f(t)$ có $3$ điểm cực trị tại $t \\in \\{-1; 0; 2\\}$. Tìm số điểm cực trị của $h(x) = f(x^2 - 2x)$.',
                hintMd: '$u(x) = x^2 - 2x$ có cực tiểu $u(1) = -1$ trùng với điểm cực trị $t = -1$ của $f$ nên không tạo thêm điểm ngoài $x = 1$.',
                expectedAnswer: '5',
                solutionMd: 'Tại $x = 1$, $u(1) = -1$ là $1$ cực trị (không chèn thêm $-1$). Hai nhánh $(-1; +\\infty)$ mỗi nhánh cắt $0$ và $2$ $\\Rightarrow 1 + 2 + 2 = \\mathbf{5}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'GHÉP TRỤC 45s',
          title: 'Đếm cực trị hàm hợp không cần đạo hàm dây chuyền',
          standardTime: '3 phút 30 giây',
          proTime: '45 giây',
          standardMd: 'Tính $g\'(x) = u\'(x)\\cdot f\'(u(x)) = 0$, lập bảng xét dấu phức tạp và dễ nhầm nghiệm bội chẵn tại điểm tiếp xúc.',
          proMd: 'Vẽ đúng **3 dòng**: $x \\to u(x) \\to f(u)$. Hễ $u$ đi qua điểm cực trị của $f$ thì đánh dấu $1$ bước ngoặt; cực trị $u$ trùng cực trị $f$ chỉ tính **1 lần**!',
          traps: [
            'Bẫy quên loại nghiệm $x_0$ của mẫu khi tử cũng bằng $0$ $\\Rightarrow$ mất tiệm cận đứng!',
            'Bẫy hàm phân thức bậc 1/bậc 1 không có tiệm cận xiên mà chỉ có tiệm cận ngang.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c1-l1-qc1',
            questionMd: 'Đồ thị hàm số $y = \\frac{x^2 + 3x + 5}{x + 1}$ có đường tiệm cận xiên là:',
            options: ['$y = x + 2$', '$y = x + 3$', '$y = x + 4$', '$y = 2x + 1$'],
            correctIdx: 0,
            explainMd: 'Chia đa thức: $y = \\frac{(x+1)(x+2) + 3}{x+1} = x + 2 + \\frac{3}{x+1} \\Rightarrow$ TCX là $y = x + 2$.',
          },
          {
            id: 'g12-toan-c1-l1-qc2',
            questionMd: 'Hàm số $y = f(x)$ có đạo hàm $f\'(x) = x(x - 1)^2(x + 2)$. Số điểm cực trị của hàm số là:',
            options: ['$1$', '$2$', '$3$', '$4$'],
            correctIdx: 1,
            explainMd: '$x = 1$ là nghiệm bội chẵn nên $f\'(x)$ không đổi dấu. Chỉ có $x = 0$ và $x = -2$ là $2$ điểm cực trị.',
          },
        ],
      },
      {
        id: 'g12-toan-c1-l2',
        lessonNumber: 2,
        titleKntt: 'GTLN – GTNN & Bài toán Tối ưu thực tế (Trả lời ngắn THPT 2027)',
        titleCtst: 'Giá trị lớn nhất, giá trị nhỏ nhất & Khảo sát hàm số ứng dụng thực tiễn',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Quy tắc tìm GTLN–GTNN trên $[a; b]$:** Giải $f\'(x) = 0$ lấy nghiệm $x_i \\in (a; b)$, rồi so sánh $f(a),\\; f(b),\\; f(x_i)$.',
          '**Bài toán Tối ưu thực tế:** Chiếm trọng số cao ở Phần III (Trả lời ngắn $0{,}5$đ) đề THPT 2027: tối ưu thể tích hộp, diện tích rào, chi phí vật liệu, doanh thu/lợi nhuận.',
          '**Khảo sát nhanh đồ thị:** Nhận diện dấu $a, b, c, d$ từ nhánh phải ($x \\to +\\infty$), giao $Oy$ ($x = 0$), cực trị và tâm đối xứng.',
        ],
        formulas: [
          {
            label: 'Hàm doanh thu & lợi nhuận',
            latex: '$R(x) = x \\cdot p(x);\\quad L(x) = R(x) - C(x)$',
            note: '$x$: sản lượng, $p(x)$: giá bán, $C(x)$: tổng chi phí',
          },
          {
            label: 'Mẹo hộp không nắp vuông cạnh a',
            latex: '$x_{\\text{tối ưu}} = \\frac{a}{6};\\quad V_{\\max} = \\frac{2a^3}{27}$',
            note: 'Cắt 4 góc hình vuông cạnh $x$ từ bìa vuông cạnh $a$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c1-l2-d1',
            typeName: 'Dạng 1: Tìm GTLN – GTNN của hàm số trên đoạn $[a; b]$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $f\'(x)$ và chỉ giữ các nghiệm $x_i \\in (a; b)$.',
              'Tính giá trị hàm số tại $a,\\; b$ và các $x_i$, chọn số lớn nhất/nhỏ nhất.',
            ],
            examplePromptMd: 'Tìm giá trị lớn nhất của hàm số $y = x^3 - 3x^2 - 9x + 35$ trên đoạn $[-4; 4]$.',
            exampleSolutionMd:
              '$y\' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1 \\in (-4; 4)$ hoặc $x = 3 \\in (-4; 4)$.\nTính giá trị: $y(-4) = -41$, $y(-1) = 40$, $y(3) = 8$, $y(4) = 15$.\nVậy $\\max_{[-4; 4]} y = \\mathbf{40}$ tại $x = -1$.',
            practiceItems: [
              {
                id: 'g12-toan-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm giá trị nhỏ nhất của hàm số $y = x + \\frac{4}{x}$ trên đoạn $[1; 4]$.',
                hintMd: '$y\' = 1 - \\frac{4}{x^2} = 0 \\Leftrightarrow x = 2 \\in (1; 4)$. So sánh $y(1), y(2), y(4)$.',
                expectedAnswer: '4',
                solutionMd: '$y(1) = 5$, $y(2) = 4$, $y(4) = 5 \\Rightarrow \\min_{[1; 4]} y = \\mathbf{4}$.',
              },
              {
                id: 'g12-toan-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Gọi $M, m$ lần lượt là GTLN và GTNN của $y = \\frac{2x + 1}{x - 1}$ trên đoạn $[2; 5]$. Tính $M + 2m$.',
                hintMd: 'Hàm phân thức bậc 1/bậc 1 luôn đơn điệu trên $[2; 5]$ nên chỉ cần tính $y(2)$ và $y(5)$.',
                expectedAnswer: '10.5',
                solutionMd: '$y(2) = 5$, $y(5) = \\frac{11}{4} = 2{,}75 \\Rightarrow M = 5,\\; m = 2{,}75 \\Rightarrow M + 2m = 5 + 5{,}5 = \\mathbf{10{,}5}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c1-l2-d2',
            typeName: 'Dạng 2: Tối ưu hình học thực tế (Hộp không nắp, Rào vườn, Bể chứa)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt $1$ ẩn $x$ kèm điều kiện $(a; b)$ và biểu diễn đại lượng cần tối ưu thành $f(x)$.',
              'Giải $f\'(x) = 0$ và đối chiếu điều kiện để kết luận GTLN/GTNN.',
            ],
            examplePromptMd: 'Một hộ dân dùng $40\\text{ m}$ lưới rào thành mảnh vườn chữ nhật sát bức tường thẳng (chỉ rào $3$ mặt). Tìm diện tích lớn nhất của mảnh vườn.',
            exampleSolutionMd:
              'Gọi cạnh vuông góc tường là $x$ ($0 < x < 20$), cạnh song song tường là $40 - 2x$.\n$S(x) = x(40 - 2x) = -2x^2 + 40x \\Rightarrow S\'(x) = -4x + 40 = 0 \\Leftrightarrow x = 10$.\nVậy $S_{\\max} = 10 \\cdot 20 = \\mathbf{200\\text{ m}^2}$.',
            practiceItems: [
              {
                id: 'g12-toan-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cắt $4$ góc tấm bìa hình vuông cạnh $30\\text{ cm}$ bốn hình vuông nhỏ cạnh $x$ rồi gấp thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu $\\text{cm}^3$?',
                hintMd: '$V(x) = x(30 - 2x)^2$ đạt max tại $x = a/6 = 5\\text{ cm}$.',
                expectedAnswer: '2000',
                solutionMd: '$x = 5\\text{ cm}$, cạnh đáy $= 30 - 10 = 20\\text{ cm} \\Rightarrow V_{\\max} = 5 \\cdot 20^2 = \\mathbf{2000\\text{ cm}^3}$.',
              },
              {
                id: 'g12-toan-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Thiết kế bể hình hộp chữ nhật không nắp đáy vuông có thể tích $32\\text{ m}^3$. Tìm cạnh đáy $x$ (mét) để tổng diện tích vật liệu xây đáy và $4$ mặt bên nhỏ nhất.',
                hintMd: 'Chiều cao $h = \\frac{32}{x^2}$. Diện tích toàn phần $S(x) = x^2 + 4xh = x^2 + \\frac{128}{x}$. Giải $S\'(x) = 0$.',
                expectedAnswer: '4',
                solutionMd: '$S\'(x) = 2x - \\frac{128}{x^2} = 0 \\Leftrightarrow x^3 = 64 \\Leftrightarrow x = \\mathbf{4\\text{ m}}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c1-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Bài toán Tối ưu Lợi nhuận – Chi phí kinh tế',
            level: 'NANG_CAO',
            methodSteps: [
              'Lập hàm giá bán $p(x)$ theo lượng cầu $x$ (hoặc theo mức giảm giá $k$) rồi viết $L(x) = R(x) - C(x)$.',
              'Tìm cực đại của $L(x)$ bằng $L\'(x) = 0$ và kiểm tra nghiệm nguyên nếu đề yêu cầu.',
            ],
            examplePromptMd: 'Một rạp chiếu phim bán vé $100$ nghìn đồng thì có $200$ khán giả. Cứ giảm $5$ nghìn đồng giá vé thì thêm $20$ khán giả. Hỏi bán giá bao nhiêu nghìn đồng để doanh thu lớn nhất?',
            exampleSolutionMd:
              'Gọi số lần giảm $5$ nghìn là $x$. Giá vé: $100 - 5x$; lượng khách: $200 + 20x$.\nDoanh thu $R(x) = (100 - 5x)(200 + 20x) = -100x^2 + 1000x + 20000$.\n$R\'(x) = -200x + 1000 = 0 \\Leftrightarrow x = 5 \\Rightarrow$ Giá vé $= 100 - 25 = \\mathbf{75}$ nghìn đồng.',
            practiceItems: [
              {
                id: 'g12-toan-c1-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một doanh nghiệp sản xuất $x$ sản phẩm với tổng doanh thu $R(x) = 120x - x^2$ và tổng chi phí $C(x) = 20x + 400$ (triệu đồng). Cần sản xuất bao nhiêu sản phẩm để lợi nhuận lớn nhất?',
                hintMd: 'Lợi nhuận $L(x) = R(x) - C(x) = -x^2 + 100x - 400$. Giải $L\'(x) = 0$.',
                expectedAnswer: '50',
                solutionMd: '$L\'(x) = -2x + 100 = 0 \\Leftrightarrow x = \\mathbf{50}$ sản phẩm.',
              },
              {
                id: 'g12-toan-c1-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một xưởng may bán mỗi áo giá $200$ nghìn đồng thì tiêu thụ $300$ áo/tháng. Cứ tăng giá $10$ nghìn đồng thì lượng bán giảm $10$ áo. Giá vốn mỗi áo là $100$ nghìn đồng. Để lợi nhuận lớn nhất, xưởng nên bán mỗi áo bao nhiêu nghìn đồng?',
                hintMd: 'Gọi mức tăng là $10x$ nghìn: lãi mỗi áo $100 + 10x$, số áo $300 - 10x$. Tối ưu $L(x) = (100 + 10x)(300 - 10x)$.',
                expectedAnswer: '300',
                solutionMd: '$L(x) = -100x^2 + 2000x + 30000 \\Rightarrow L\'(x) = -200x + 2000 = 0 \\Leftrightarrow x = 10$. Giá bán $= 200 + 100 = \\mathbf{300}$ nghìn đồng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CASIO TABLE 20s',
          title: 'Dò GTLN–GTNN & kiểm chứng bài Tối ưu bằng TABLE',
          standardTime: '3 phút',
          proTime: '40 giây',
          standardMd: 'Đạo hàm biểu thức chứa căn/phân thức phức tạp rồi giải phương trình dễ sai số học.',
          proMd: 'Với bài trắc nghiệm/kiểm tra lại Trả lời ngắn: bấm `MODE 8` (fx-580VNX) nhập $f(x)$, `Start = a`, `End = b`, `Step = (b-a)/20` để khóa khoảng chứa cực trị cực nhanh!',
          traps: [
            'Bẫy tối ưu hóa nhưng quên điều kiện miền giá trị $x > 0$ hoặc cạnh $a - 2x > 0$.',
            'Bẫy đề hỏi **giá bán** nhưng lại điền kết quả **số lần giảm giá $x$** vào phiếu Trả lời ngắn!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c1-l2-qc1',
            questionMd: 'Giá trị lớn nhất của hàm số $y = -x^4 + 2x^2 + 3$ trên đoạn $[0; 2]$ là:',
            options: ['$3$', '$4$', '$5$', '$-5$'],
            correctIdx: 1,
            explainMd: '$y\' = -4x^3 + 4x = 0 \\Leftrightarrow x = 0$ hoặc $x = 1$. Ta có $y(0) = 3,\\; y(1) = 4,\\; y(2) = -5 \\Rightarrow M = 4$.',
          },
          {
            id: 'g12-toan-c1-l2-qc2',
            questionMd: 'Nếu $L(x) = R(x) - C(x)$ đạt cực đại tại $x_0$ thì tại $x_0$ luôn có:',
            options: ['$R(x_0) = C(x_0)$', '$R\'(x_0) = C\'(x_0)$', '$R\'(x_0) = 0$', '$C\'(x_0) = 0$'],
            correctIdx: 1,
            explainMd: '$L\'(x_0) = 0 \\Leftrightarrow R\'(x_0) - C\'(x_0) = 0 \\Leftrightarrow R\'(x_0) = C\'(x_0)$ (doanh thu biên bằng chi phí biên).',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g12-toan-c2',
    grade: 12,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 2,
    titleKntt: 'Vectơ và hệ trục tọa độ trong không gian',
    titleCtst: 'Vectơ và hệ tọa độ trong không gian',
    ctstRef: 'Chương 2 · CTST Toán 12 (Tập 1)',
    lessons: [
      {
        id: 'g12-toan-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Vectơ và các phép toán vectơ trong không gian',
        titleCtst: 'Vectơ và các phép toán trong không gian',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Quy tắc hình hộp:** Với hình hộp $ABCD.A\'B\'C\'D\'$, ta luôn có $\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$.',
          '**Quy tắc trọng tâm tứ diện $ABCD$:** $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}$ và $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 4\\overrightarrow{OG}$.',
          '**Tích vô hướng:** $\\vec{u} \\cdot \\vec{v} = |\\vec{u}|\\cdot|\\vec{v}|\\cdot\\cos(\\vec{u}, \\vec{v})$, dùng tính góc và chứng minh vuông góc trong không gian.',
        ],
        formulas: [
          {
            label: 'Quy tắc hình hộp',
            latex: '$\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$',
            note: '3 cạnh xuất phát từ cùng một đỉnh cộng lại thành đường chéo hình hộp',
          },
          {
            label: 'Công thức góc giữa hai vectơ',
            latex: '$\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|}$',
            note: 'Nếu $\\vec{u}\\cdot\\vec{v} = 0$ thì $\\vec{u} \\perp \\vec{v}$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c2-l1-d1',
            typeName: 'Dạng 1: Biến đổi & Biểu diễn vectơ theo 3 vectơ cơ sở (Hình hộp, Tứ diện)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Áp dụng quy tắc 3 điểm (chèn đỉnh) hoặc quy tắc hình hộp để quy về $3$ vectơ cạnh chung gốc.',
              'Dùng hệ thức trung điểm $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$ và trọng tâm.',
            ],
            examplePromptMd: 'Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của $AB$ và $CD$. Biểu diễn $\\overrightarrow{MN}$ theo $\\overrightarrow{AC}$ và $\\overrightarrow{BD}$.',
            exampleSolutionMd:
              'Ta có $\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AC} + \\overrightarrow{CN}$ và $\\overrightarrow{MN} = \\overrightarrow{MB} + \\overrightarrow{BD} + \\overrightarrow{DN}$.\nCộng vế theo vế (vì $\\overrightarrow{MA}+\\overrightarrow{MB}=\\vec{0}$ và $\\overrightarrow{CN}+\\overrightarrow{DN}=\\vec{0}$): $2\\overrightarrow{MN} = \\overrightarrow{AC} + \\overrightarrow{BD} \\Rightarrow \\overrightarrow{MN} = \\mathbf{\\frac{1}{2}(\\overrightarrow{AC} + \\overrightarrow{BD})}$.',
            practiceItems: [
              {
                id: 'g12-toan-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a = 2$. Tính độ dài vectơ $\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$ (làm tròn đến hàng phần trăm).',
                hintMd: 'Theo quy tắc hình hộp, $\\vec{u} = \\overrightarrow{AC\'}$, độ dài đường chéo lập phương là $a\\sqrt{3}$.',
                expectedAnswer: '3.46',
                solutionMd: '$|\\vec{u}| = AC\' = a\\sqrt{3} = 2\\sqrt{3} \\approx \\mathbf{3{,}46}$.',
              },
              {
                id: 'g12-toan-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho tứ diện $ABCD$ có $G$ là trọng tâm tam giác $BCD$. Biết $\\overrightarrow{AG} = x\\overrightarrow{AB} + y\\overrightarrow{AC} + z\\overrightarrow{AD}$. Tính $x + y + z$.',
                hintMd: 'Vì $G$ là trọng tâm $\\triangle BCD$ nên $\\overrightarrow{AG} = \\frac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$.',
                expectedAnswer: '1',
                solutionMd: '$x = y = z = \\frac{1}{3} \\Rightarrow x + y + z = \\mathbf{1}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c2-l1-d2',
            typeName: 'Dạng 2: Tính tích vô hướng, góc & Bài toán hợp lực 3 chiều thực tế',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đưa hai vectơ về chung gốc để xác định góc chính xác (tránh nhầm góc bù $180^\\circ - \\alpha$).',
              'Với bài hợp lực: tính $|\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3|^2$ bằng bình phương vô hướng.',
            ],
            examplePromptMd: 'Cho tứ diện đều $ABCD$ cạnh $a = 4$. Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.',
            exampleSolutionMd:
              'Tam giác $ABC$ đều nên $\\widehat{BAC} = 60^\\circ$.\n$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos 60^\\circ = 4 \\cdot 4 \\cdot \\frac{1}{2} = \\mathbf{8}$.',
            practiceItems: [
              {
                id: 'g12-toan-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ba lực $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$ đôi một vuông góc cùng tác dụng vào một vật tại điểm $O$ có độ lớn lần lượt là $3\\text{ N},\\; 4\\text{ N},\\; 12\\text{ N}$. Độ lớn hợp lực bằng bao nhiêu Newton?',
                hintMd: 'Do đôi một vuông góc nên $|\\vec{F}| = \\sqrt{F_1^2 + F_2^2 + F_3^2}$.',
                expectedAnswer: '13',
                solutionMd: '$F = \\sqrt{3^2 + 4^2 + 12^2} = \\sqrt{169} = \\mathbf{13\\text{ N}}$.',
              },
              {
                id: 'g12-toan-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một đèn chùm nặng $30\\text{ N}$ được treo cân bằng bởi $3$ dây cáp giống nhau tạo với phương thẳng đứng góc $60^\\circ$ và chiếu lên mặt ngang tạo $3$ góc $120^\\circ$. Tính lực căng mỗi dây cáp (N).',
                hintMd: 'Chiếu lên phương thẳng đứng: $3T\\cos 60^\\circ = P = 30$.',
                expectedAnswer: '20',
                solutionMd: '$3T \\cdot \\frac{1}{2} = 30 \\Rightarrow T = \\mathbf{20\\text{ N}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC HÌNH HỘP',
          title: 'Gắn hệ trục nhanh thay vì biến đổi vectơ hình học thuần',
          standardTime: '3 phút',
          proTime: '50 giây',
          standardMd: 'Chèn nhiều điểm trung gian dễ rối dấu khi tính góc giữa hai đường thẳng chéo nhau trong lập phương/hình hộp.',
          proMd: 'Với hình lập phương hoặc hình hộp chữ nhật, đặt ngay đỉnh $A(0;0;0)$ và các cạnh dọc theo $Ox, Oy, Oz$ để tính tích vô hướng bằng tọa độ trong 20 giây!',
          traps: [
            'Bẫy góc $(\\overrightarrow{AB}, \\overrightarrow{BC})$: không chung gốc nên góc là $180^\\circ - \\widehat{ABC}$ chứ không phải $\\widehat{ABC}$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c2-l1-qc1',
            questionMd: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{A\'C\'}$ bằng:',
            options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            correctIdx: 1,
            explainMd: 'Vì $\\overrightarrow{A\'C\'} = \\overrightarrow{AC}$ nên $(\\overrightarrow{AB}, \\overrightarrow{A\'C\'}) = \\widehat{BAC} = 45^\\circ$.',
          },
        ],
      },
      {
        id: 'g12-toan-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Hệ trục tọa độ Oxyz · Biểu thức tọa độ các phép toán vectơ',
        titleCtst: 'Tọa độ của vectơ & Biểu thức tọa độ các phép toán vectơ',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hệ trục $Oxyz$:** $\\vec{u} = (x; y; z) \\Leftrightarrow \\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$; $\\overrightarrow{AB} = (x_B - x_A;\\; y_B - y_A;\\; z_B - z_A)$.',
          '**Tích vô hướng & Tích có hướng:** $\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2 + z_1z_2$; tích có hướng $[\\vec{u}, \\vec{v}]$ vuông góc với cả $\\vec{u}$ và $\\vec{v}$.',
          '**Mô hình hóa 3D thực tế:** Đặt gốc tọa độ cho bài toán flycam, cần cẩu, cảm biến khói, mái nhà nghiêng (cực hot đề THPT 2027).',
        ],
        formulas: [
          {
            label: 'Độ dài & Tích vô hướng',
            latex: '$|\\vec{u}| = \\sqrt{x^2+y^2+z^2};\\quad \\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2 + z_1z_2$',
            note: 'Dùng tính khoảng cách và góc giữa 2 vectơ nhanh gọn',
          },
          {
            label: 'Tích có hướng (Tọa độ pháp tuyến)',
            latex: '$[\\vec{u},\\vec{v}] = \\left(y_1z_2-z_1y_2;\\; z_1x_2-x_1z_2;\\; x_1y_2-y_1x_2\\right)$',
            note: 'Diện tích tam giác $S_{\\triangle ABC} = \\frac{1}{2}|[\\overrightarrow{AB}, \\overrightarrow{AC}]|$',
          },
          {
            label: 'Hình chiếu vuông góc lên trục/mặt tọa độ',
            latex: '$M(a;b;c) \\xrightarrow{\\text{chiếu }(Oxy)} (a;b;0);\\quad M \\xrightarrow{\\text{chiếu }Oz} (0;0;c)$',
            note: 'Thiếu trục nào thì cho tọa độ trục đó bằng $0$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c2-l2-d1',
            typeName: 'Dạng 1: Tìm tọa độ điểm, hình chiếu, trung điểm, đỉnh hình bình hành',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đỉnh thứ 4 của hình bình hành $ABCD$: dùng $\\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow D = A + C - B$.',
              'Trọng tâm tam giác $ABC$: $G = \\frac{A + B + C}{3}$.',
            ],
            examplePromptMd: 'Trong không gian $Oxyz$, cho $A(1; 2; -1),\\; B(3; 0; 2),\\; C(2; -1; 4)$. Tìm tọa độ đỉnh $D$ để $ABCD$ là hình bình hành.',
            exampleSolutionMd:
              '$D = A + C - B = (1 + 2 - 3;\\; 2 - 1 - 0;\\; -1 + 4 - 2) = \\mathbf{(0; 1; 1)}$.',
            practiceItems: [
              {
                id: 'g12-toan-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $A(2; -1; 3),\\; B(4; 5; -1),\\; C(0; 2; 4)$. Gọi $G(a; b; c)$ là trọng tâm tam giác $ABC$. Tính $a + b + c$.',
                hintMd: '$G = \\frac{A+B+C}{3} = (2; 2; 2)$.',
                expectedAnswer: '6',
                solutionMd: '$a = \\frac{2+4+0}{3}=2,\\; b = \\frac{-1+5+2}{3}=2,\\; c = \\frac{3-1+4}{3}=2 \\Rightarrow a + b + c = \\mathbf{6}$.',
              },
              {
                id: 'g12-toan-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong $Oxyz$, cho $M(3; -4; 5)$. Khoảng cách từ $M$ đến trục $Ox$ bằng bao nhiêu (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Hình chiếu của $M$ lên $Ox$ là $H(3; 0; 0) \\Rightarrow MH = \\sqrt{(-4)^2 + 5^2}$.',
                expectedAnswer: '6.40',
                solutionMd: '$d(M, Ox) = \\sqrt{y_M^2 + z_M^2} = \\sqrt{16 + 25} = \\sqrt{41} \\approx \\mathbf{6{,}40}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c2-l2-d2',
            typeName: 'Dạng 2: Tính góc giữa hai vectơ & Diện tích tam giác trong $Oxyz$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$.',
              'Dùng tích có hướng $[\\overrightarrow{AB}, \\overrightarrow{AC}]$ để tính diện tích $\\triangle ABC$.',
            ],
            examplePromptMd: 'Cho $\\vec{u} = (1; 2; -2)$ và $\\vec{v} = (2; -1; 0)$. Tính $\\cos(\\vec{u}, \\vec{v})$.',
            exampleSolutionMd:
              '$\\vec{u}\\cdot\\vec{v} = 1\\cdot 2 + 2(-1) + (-2)\\cdot 0 = 0 \\Rightarrow \\cos(\\vec{u}, \\vec{v}) = \\mathbf{0}$ (hai vectơ vuông góc).',
            practiceItems: [
              {
                id: 'g12-toan-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $A(1; 0; 0),\\; B(0; 2; 0),\\; C(0; 0; 2)$. Tính diện tích tam giác $ABC$.',
                hintMd: '$\\overrightarrow{AB}=(-1;2;0),\\; \\overrightarrow{AC}=(-1;0;2) \\Rightarrow [\\overrightarrow{AB},\\overrightarrow{AC}]=(4;2;2)$.',
                expectedAnswer: '2.45',
                solutionMd: '$S = \\frac{1}{2}\\sqrt{4^2 + 2^2 + 2^2} = \\frac{1}{2}\\sqrt{24} = \\sqrt{6} \\approx \\mathbf{2{,}45}$.',
              },
              {
                id: 'g12-toan-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $m$ để $\\vec{a} = (2; m; -1)$ vuông góc với $\\vec{b} = (3; -2; 4)$.',
                hintMd: 'Giải $\\vec{a}\\cdot\\vec{b} = 2\\cdot 3 - 2m - 4 = 0$.',
                expectedAnswer: '1',
                solutionMd: '$6 - 2m - 4 = 0 \\Leftrightarrow 2m = 2 \\Leftrightarrow m = \\mathbf{1}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c2-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Bài toán tọa độ hóa thực tế (Flycam, Drone, Trạm phát sóng)',
            level: 'NANG_CAO',
            methodSteps: [
              'Đọc kỹ vị trí gốc $O$ và chiều dương 3 trục $Ox$ (Đông/Nam), $Oy$, $Oz$ (độ cao) để viết tọa độ chính xác.',
              'Tính khoảng cách $AB = |\\overrightarrow{AB}|$ hoặc tìm điểm $M$ thuộc trục/mặt phẳng tối ưu khoảng cách.',
            ],
            examplePromptMd: 'Một máy bay không người lái (UAV) bay thẳng đều từ $A(10; 20; 5)$ đến $B(70; 100; 5)$ trong $10$ giây (đơn vị mét). Tính tốc độ bay của UAV (m/s).',
            exampleSolutionMd:
              'Quãng đường $AB = \\sqrt{(70-10)^2 + (100-20)^2 + 0^2} = \\sqrt{60^2 + 80^2} = 100\\text{ m}$.\nTốc độ $v = \\frac{100}{10} = \\mathbf{10\\text{ m/s}}$.',
            practiceItems: [
              {
                id: 'g12-toan-c2-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hai drone xuất phát cùng lúc từ $O(0;0;0)$ đến hai vị trí $A(30; 40; 12)$ và $B(30; 0; 12)$ (đơn vị mét). Khi đến nơi, khoảng cách giữa hai drone bằng bao nhiêu mét?',
                hintMd: 'Tính $AB = \\sqrt{(30-30)^2 + (0-40)^2 + (12-12)^2}$.',
                expectedAnswer: '40',
                solutionMd: '$\\overrightarrow{AB} = (0; -40; 0) \\Rightarrow AB = \\mathbf{40\\text{ m}}$.',
              },
              {
                id: 'g12-toan-c2-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong $Oxyz$, một trạm thu phát đặt tại điểm $M(x; 0; 0)$ trên mặt đường $Ox$ để cách đều hai tòa nhà ở $A(1; 2; 2)$ và $B(5; 0; 4)$. Tìm hoành độ $x$ của $M$.',
                hintMd: 'Giải $MA^2 = MB^2 \\Leftrightarrow (x-1)^2 + 4 + 4 = (x-5)^2 + 0 + 16$.',
                expectedAnswer: '4',
                solutionMd: '$x^2 - 2x + 9 = x^2 - 10x + 41 \\Leftrightarrow 8x = 32 \\Leftrightarrow x = \\mathbf{4}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CASIO VECTƠ 15s',
          title: 'Dùng chế độ VECTOR (MODE 5) bấm tích vô hướng & tích có hướng',
          standardTime: '2 phút',
          proTime: '25 giây',
          standardMd: 'Tính tay 3 định thức con của tích có hướng $[\\vec{u}, \\vec{v}]$ rất hay sai dấu ở tung độ $y$ giữa.',
          proMd: 'Trên fx-580VNX: `MENU 5` $\\rightarrow$ nhập `VctA`, `VctB` $\\rightarrow$ bấm `VctA × VctB` ra ngay tích có hướng chuẩn không lệch dấu!',
          traps: [
            'Bẫy hình chiếu lên $(Oxy)$ thì $z = 0$, nhưng **đối xứng** qua $(Oxy)$ thì phải đổi dấu $z \\to -z$!',
            'Bẫy viết sai thứ tự đỉnh hình bình hành $ABCD$: $D = A + C - B$ (hai đỉnh đối cộng nhau trừ đỉnh còn lại).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c2-l2-qc1',
            questionMd: 'Hình chiếu vuông góc của điểm $M(2; -3; 5)$ trên mặt phẳng $(Oxz)$ có tọa độ là:',
            options: ['$(2; 0; 5)$', '$(0; -3; 0)$', '$(2; 3; 5)$', '$(2; -3; 0)$'],
            correctIdx: 0,
            explainMd: 'Mặt phẳng $(Oxz)$ khuyết $y$ nên cho $y = 0 \\Rightarrow (2; 0; 5)$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 3 ====================
  {
    id: 'g12-toan-c3',
    grade: 12,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 3,
    titleKntt: 'Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
    titleCtst: 'Các số đặc trưng đo mức độ phân tán cho mẫu số liệu ghép nhóm',
    ctstRef: 'Chương 3 · CTST Toán 12 (Tập 1)',
    lessons: [
      {
        id: 'g12-toan-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Khoảng biến thiên & Khoảng tứ phân vị $\\Delta_Q$ mẫu ghép nhóm',
        titleCtst: 'Khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Khoảng biến thiên $R$:** $R = u_{k+1} - u_1$ (đầu mút phải nhóm cuối có tần số $>0$ trừ đầu mút trái nhóm đầu có tần số $>0$).',
          '**Tứ phân vị $Q_1, Q_3$:** Xác định nhóm chứa $\\frac{n}{4}$ và $\\frac{3n}{4}$ dựa vào tần số tích lũy $cf$, rồi áp công thức nội suy tuyến tính.',
          '**Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$:** Đo độ phân tán của $50\\%$ số liệu trung tâm, không bị ảnh hưởng bởi giá trị ngoại lệ.',
        ],
        formulas: [
          {
            label: 'Khoảng biến thiên & Tứ phân vị',
            latex: '$R = u_{k+1} - u_1;\\qquad \\Delta_Q = Q_3 - Q_1$',
            note: 'Nhớ bỏ nhóm rỗng (tần số $0$) ở hai đầu nếu có',
          },
          {
            label: 'Nội suy tứ phân vị thứ r (r = 1, 2, 3)',
            latex: '$Q_r = u_m + \\frac{\\frac{rn}{4} - C}{n_m}\\cdot (u_{m+1} - u_m)$',
            note: '$C$: tần số tích lũy các nhóm trước nhóm $m$; $n_m$: tần số nhóm $m$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c3-l1-d1',
            typeName: 'Dạng 1: Tính Khoảng biến thiên $R$ & Tìm nhóm chứa $Q_1, Q_3$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính tổng cỡ mẫu $n = \\sum n_i$ và lập hàng tần số tích lũy $cf$.',
              'Nhóm đầu tiên có $cf \\ge \\frac{n}{4}$ chứa $Q_1$; nhóm đầu tiên có $cf \\ge \\frac{3n}{4}$ chứa $Q_3$.',
            ],
            examplePromptMd: 'Mẫu số liệu ghép nhóm về thời gian chạy $100\\text{ m}$ gồm $4$ nhóm $[11;12): 4$, $[12;13): 12$, $[13;14): 16$, $[14;15): 8$. Tìm $R$ và nhóm chứa $Q_1$.',
            exampleSolutionMd:
              '$R = 15 - 11 = \\mathbf{4}$. Cỡ mẫu $n = 4 + 12 + 16 + 8 = 40 \\Rightarrow \\frac{n}{4} = 10$.\nTần số tích lũy: $4,\\; 16,\\; 32,\\; 40$. Vì $4 < 10 \\le 16$ nên $Q_1$ thuộc nhóm **$[12; 13)$**.',
            practiceItems: [
              {
                id: 'g12-toan-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bảng điểm ghép nhóm gồm $[4;6): 0$, $[6;8): 15$, $[8;10): 25$. Khoảng biến thiên $R$ của mẫu số liệu bằng bao nhiêu?',
                hintMd: 'Nhóm $[4;6)$ có tần số bằng $0$ nên nhóm đầu thực sự là $[6;8)$!',
                expectedAnswer: '4',
                solutionMd: 'Bỏ nhóm tần số $0$: nhóm đầu $[6;8)$, nhóm cuối $[8;10) \\Rightarrow R = 10 - 6 = \\mathbf{4}$.',
              },
              {
                id: 'g12-toan-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Với bảng $[11;12): 4$, $[12;13): 12$, $[13;14): 16$, $[14;15): 8$ (cỡ mẫu $n = 40$), tính $Q_1$.',
                hintMd: '$Q_1 \\in [12;13)$, $C = 4$, $n_m = 12$, độ dài nhóm $h = 1$.',
                expectedAnswer: '12.5',
                solutionMd: '$Q_1 = 12 + \\frac{10 - 4}{12}\\cdot 1 = 12 + 0{,}5 = \\mathbf{12{,}5}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c3-l1-d2',
            typeName: 'Dạng 2: Tính Khoảng tứ phân vị $\\Delta_Q$ & So sánh độ phân tán 2 mẫu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính chính xác $Q_1$ và $Q_3$ bằng công thức nội suy.',
              'Tính $\\Delta_Q = Q_3 - Q_1$; mẫu nào có $\\Delta_Q$ nhỏ hơn thì phân tán ít hơn (đồng đều hơn).',
            ],
            examplePromptMd: 'Tiếp tục mẫu trên ($[11;12): 4,\\; [12;13): 12,\\; [13;14): 16,\\; [14;15): 8$), tính khoảng tứ phân vị $\\Delta_Q$.',
            exampleSolutionMd:
              'Ta đã có $Q_1 = 12{,}5$. Với $\\frac{3n}{4} = 30$: $16 < 30 \\le 32 \\Rightarrow Q_3 \\in [13; 14)$.\n$Q_3 = 13 + \\frac{30 - 16}{16}\\cdot 1 = 13{,}875$.\nVậy $\\Delta_Q = 13{,}875 - 12{,}5 = \\mathbf{1{,}375}$.',
            practiceItems: [
              {
                id: 'g12-toan-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Mẫu chiều cao (cm) của $20$ cây: $[10;20): 5$, $[20;30): 10$, $[30;40): 5$. Tính khoảng tứ phân vị $\\Delta_Q$.',
                hintMd: '$n = 20 \\Rightarrow n/4 = 5$ (ngay biên $20$ nên $Q_1 = 20$), $3n/4 = 15$ (ngay biên $30$ nên $Q_3 = 30$).',
                expectedAnswer: '10',
                solutionMd: '$Q_1 = 10 + \\frac{5-0}{5}\\cdot 10 = 20$; $Q_3 = 20 + \\frac{15-5}{10}\\cdot 10 = 30 \\Rightarrow \\Delta_Q = 30 - 20 = \\mathbf{10}$.',
              },
              {
                id: 'g12-toan-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho mẫu số liệu ghép nhóm có $Q_1 = 12$ và $Q_3 = 20$. Một giá trị $x$ được gọi là ngoại lệ trên nếu $x > Q_3 + 1{,}5\\Delta_Q$. Giá trị ngưỡng ngoại lệ trên bằng bao nhiêu?',
                hintMd: 'Tính $\\Delta_Q = 20 - 12 = 8$, rồi tính $20 + 1{,}5 \\cdot 8$.',
                expectedAnswer: '32',
                solutionMd: '$\\Delta_Q = 8 \\Rightarrow Q_3 + 1{,}5\\Delta_Q = 20 + 12 = \\mathbf{32}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NỘI SUY 30s',
          title: 'Kiểm tra nhanh biên giới $Q_1, Q_3$ tránh tính nhầm nhóm',
          standardTime: '2 phút 30 giây',
          proTime: '45 giây',
          standardMd: 'Lập bảng phụ dài dòng rồi hay lấy nhầm $C$ là tần số của nhóm liền trước thay vì **tổng tích lũy**.',
          proMd: 'Luôn viết dòng **tích lũy $cf$** ngay dưới hàng tần số! Hễ $\\frac{rn}{4}$ vừa chạm đúng một số $cf_k$ thì $Q_r$ chính là đầu mút phải $u_{k+1}$ khỏi cần bấm công thức!',
          traps: [
            'Bẫy lấy $C$ bằng tần số nhóm trước ($n_{m-1}$) thay vì **tổng tần số tất cả các nhóm trước**!',
            'Bẫy quên trừ độ rộng nhóm $h = u_{m+1} - u_m$ (ví dụ nhóm $[10; 15)$ có $h = 5$ chứ không phải $1$).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c3-l1-qc1',
            questionMd: 'Đặc trưng nào sau đây KHÔNG bị ảnh hưởng nhiều bởi các giá trị bất thường (ngoại lệ) ở hai đầu mẫu?',
            options: ['Khoảng biến thiên $R$', 'Khoảng tứ phân vị $\\Delta_Q$', 'Số trung bình $\\bar{x}$', 'Giá trị lớn nhất'],
            correctIdx: 1,
            explainMd: '$\\Delta_Q = Q_3 - Q_1$ chỉ phụ thuộc $50\\%$ số liệu ở giữa nên chống nhiễu ngoại lệ tốt.',
          },
        ],
      },
      {
        id: 'g12-toan-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Phương sai $s^2$ & Độ lệch chuẩn $s$ của mẫu số liệu ghép nhóm',
        titleCtst: 'Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Giá trị đại diện $c_i$:** Trung bình cộng hai đầu mút của nhóm $[u_i; u_{i+1})$ là $c_i = \\frac{u_i + u_{i+1}}{2}$.',
          '**Phương sai $s^2$ & Độ lệch chuẩn $s$:** $s^2 = \\frac{1}{n}\\sum n_i c_i^2 - \\bar{x}^2$, và $s = \\sqrt{s^2}$ (có cùng đơn vị với dữ liệu gốc!).',
          '**Ý nghĩa thực tiễn:** Độ lệch chuẩn $s$ càng nhỏ thì dữ liệu càng tập trung quanh số trung bình (ổn định/ít rủi ro hơn).',
        ],
        formulas: [
          {
            label: 'Số trung bình ghép nhóm',
            latex: '$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k n_i c_i$',
            note: '$c_i = \\frac{u_i + u_{i+1}}{2}$ là giá trị đại diện nhóm $i$',
          },
          {
            label: 'Phương sai & Độ lệch chuẩn (SGK 2018)',
            latex: '$s^2 = \\frac{1}{n}\\sum_{i=1}^k n_i c_i^2 - \\bar{x}^2;\\qquad s = \\sqrt{s^2}$',
            note: 'Trên máy tính Casio fx-580VNX đọc đúng dòng $\\sigma^2 x$ và $\\sigma x$!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c3-l2-d1',
            typeName: 'Dạng 1: Tính Số trung bình, Phương sai $s^2$ & Độ lệch chuẩn $s$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính giá trị đại diện $c_i$ của từng nhóm.',
              'Dùng công thức rút gọn $s^2 = \\frac{1}{n}\\sum n_i c_i^2 - \\bar{x}^2$ (hoặc bật chế độ Frequency trên Casio).',
            ],
            examplePromptMd: 'Cho mẫu số liệu ghép nhóm $[0; 2): 2$, $[2; 4): 6$, $[4; 6): 2$. Tính phương sai $s^2$ và độ lệch chuẩn $s$.',
            exampleSolutionMd:
              'Giá trị đại diện: $c_1 = 1,\\; c_2 = 3,\\; c_3 = 5$; $n = 10$.\n$\\bar{x} = \\frac{2\\cdot 1 + 6\\cdot 3 + 2\\cdot 5}{10} = 3$.\n$s^2 = \\frac{2\\cdot 1^2 + 6\\cdot 3^2 + 2\\cdot 5^2}{10} - 3^2 = \\frac{106}{10} - 9 = \\mathbf{1{,}6} \\Rightarrow s = \\sqrt{1{,}6} \\approx \\mathbf{1{,}26}$.',
            practiceItems: [
              {
                id: 'g12-toan-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mẫu ghép nhóm $[2;4): 5$, $[4;6): 10$, $[6;8): 5$ có phương sai $s^2$ bằng bao nhiêu?',
                hintMd: '$c_i \\in \\{3; 5; 7\\}$, tính đối xứng cho ngay $\\bar{x} = 5$. Dùng $\\frac{1}{20}\\sum n_i(c_i - 5)^2$.',
                expectedAnswer: '2',
                solutionMd: '$s^2 = \\frac{5(-2)^2 + 10\\cdot 0^2 + 5\\cdot 2^2}{20} = \\frac{40}{20} = \\mathbf{2}$.',
              },
              {
                id: 'g12-toan-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một mẫu số liệu ghép nhóm có phương sai $s^2 = 2{,}25$. Nếu nhân tất cả các đầu mút nhóm lên $2$ lần (giữ nguyên tần số), độ lệch chuẩn mới bằng bao nhiêu?',
                hintMd: 'Khi nhân dữ liệu với $k > 0$, độ lệch chuẩn mới bằng $k\\cdot s$.',
                expectedAnswer: '3',
                solutionMd: '$s = \\sqrt{2{,}25} = 1{,}5 \\Rightarrow s_{\\text{mới}} = 2 \\cdot 1{,}5 = \\mathbf{3}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c3-l2-d2',
            typeName: 'Dạng 2: Đánh giá rủi ro đầu tư / Độ ổn định năng suất bằng độ lệch chuẩn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $\\bar{x}$ và $s$ cho từng phương án $A$ và $B$.',
              'Kết luận: phương án có $s$ nhỏ hơn ổn định/ít rủi ro hơn.',
            ],
            examplePromptMd: 'Cổ phiếu $A$ có lợi suất trung bình $8\\%$ và độ lệch chuẩn $s_A = 1{,}5\\%$. Cổ phiếu $B$ có lợi suất trung bình $8\\%$ và phương sai $s_B^2 = 4(\\%)^2$. Cổ phiếu nào rủi ro thấp hơn?',
            exampleSolutionMd:
              'Độ lệch chuẩn của $B$ là $s_B = \\sqrt{4} = 2\\% > s_A = 1{,}5\\%$. Vậy cổ phiếu **$A$** rủi ro thấp hơn.',
            practiceItems: [
              {
                id: 'g12-toan-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hai máy đóng gói cùng khối lượng trung bình $500\\text{ g}$. Máy I có $s_1^2 = 16$, máy II có $s_2 = 3{,}5$. Hiệu $|s_1 - s_2|$ bằng bao nhiêu?',
                hintMd: 'Tính $s_1 = \\sqrt{16} = 4$ rồi trừ $3{,}5$.',
                expectedAnswer: '0.5',
                solutionMd: '$s_1 = 4 \\Rightarrow |4 - 3{,}5| = \\mathbf{0{,}5}$.',
              },
              {
                id: 'g12-toan-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho bảng $[0;10): 4$, $[10;20): x$, $[20;30): 4$. Biết phương sai $s^2 = 50$, tìm $x$.',
                hintMd: 'Do đối xứng nên $\\bar{x} = 15$. Ta có $s^2 = \\frac{4(-10)^2 + x\\cdot 0 + 4(10)^2}{8 + x} = 50$.',
                expectedAnswer: '8',
                solutionMd: '$\\frac{800}{8 + x} = 50 \\Leftrightarrow 8 + x = 16 \\Leftrightarrow x = \\mathbf{8}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CASIO STAT 20s',
          title: 'Đọc đúng $\\sigma^2 x$ (KHÔNG đọc $s^2 x$) trên Casio fx-580VNX!',
          standardTime: '3 phút',
          proTime: '25 giây',
          standardMd: 'Tính tay $\\sum n_i(c_i - \\bar{x})^2$ với số thập phân lẻ dễ sai làm tròn.',
          proMd: 'Bật tần số (`SHIFT MENU` $\\downarrow$ `3: Stat` $\\to$ `On`), vào `MENU 6` $\\to$ `1-Var`, nhập cột $x = c_i$, cột `Freq` $= n_i$. Đọc ngay **$\\sigma^2 x$** (chia $n$) và **$\\sigma x$** theo đúng SGK GDPT 2018!',
          traps: [
            'Bẫy CHẾT NGƯỜI: Đọc nhầm dòng $s^2 x$ (chia $n-1$) trên Casio thay vì $\\sigma^2 x$ (chia $n$) của SGK THPT Việt Nam!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c3-l2-qc1',
            questionMd: 'Trên máy tính Casio fx-580VNX, ký hiệu nào tương ứng với phương sai $s^2 = \\frac{1}{n}\\sum n_i(c_i - \\bar{x})^2$ trong SGK Toán 12?',
            options: ['$s^2 x$', '$\\sigma^2 x$', '$\\sum x^2$', '$sx$'],
            correctIdx: 1,
            explainMd: 'SGK Toán 12 chia cho $n$ (phương sai tổng thể/mẫu không hiệu chỉnh), ứng với $\\sigma^2 x$ trên máy tính.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 4 ====================
  {
    id: 'g12-toan-c4',
    grade: 12,
    semester: 2,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 4,
    titleKntt: 'Nguyên hàm và tích phân',
    titleCtst: 'Nguyên hàm. Tích phân',
    ctstRef: 'Chương 4 · CTST Toán 12 (Tập 2)',
    lessons: [
      {
        id: 'g12-toan-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Nguyên hàm cơ bản & Tính chất Tích phân xác định',
        titleCtst: 'Nguyên hàm & Tích phân',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Định nghĩa:** $F(x)$ là nguyên hàm của $f(x)$ nếu $F\'(x) = f(x)$; họ nguyên hàm là $\\int f(x)\\,dx = F(x) + C$.',
          '**Công thức Newton–Leibniz:** $\\int_a^b f(x)\\,dx = F(b) - F(a)$ không phụ thuộc tên biến tích phân.',
          '**Hàm bậc nhất $ax + b$:** Khi thay $x$ bởi $ax + b$, luôn nhớ nhân thêm hệ số $\\frac{1}{a}$ ở phía trước!',
        ],
        formulas: [
          {
            label: 'Nguyên hàm lũy thừa & mũ',
            latex: '$\\int x^\\alpha\\,dx = \\frac{x^{\\alpha+1}}{\\alpha+1}+C;\\quad \\int \\frac{dx}{x} = \\ln|x|+C;\\quad \\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b}+C$',
            note: 'Với $\\alpha \\neq -1$; nhớ dấu giá trị tuyệt đối trong $\\ln|x|$',
          },
          {
            label: 'Nguyên hàm lượng giác chuẩn',
            latex: '$\\int \\cos x\\,dx = \\sin x+C;\\quad \\int \\sin x\\,dx = -\\cos x+C;\\quad \\int \\frac{dx}{\\cos^2 x} = \\tan x+C$',
            note: 'Đạo hàm ngược lại để tự kiểm tra dấu +/-',
          },
          {
            label: 'Tính chất cộng cận tích phân',
            latex: '$\\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx = \\int_a^c f(x)\\,dx$',
            note: 'Dùng tách hàm trị tuyệt đối và tính tích phân hàm ẩn',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c4-l1-d1',
            typeName: 'Dạng 1: Tìm họ nguyên hàm & Nguyên hàm thỏa mãn điều kiện $F(x_0) = y_0$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tách biểu thức thành tổng các hàm cơ bản rồi lấy nguyên hàm kèm hằng số $+C$.',
              'Thay $x = x_0$ giải phương trình tìm $C$.',
            ],
            examplePromptMd: 'Tìm nguyên hàm $F(x)$ của $f(x) = 3x^2 - 2x + 1$ biết $F(1) = 5$.',
            exampleSolutionMd:
              '$F(x) = x^3 - x^2 + x + C$.\nTừ $F(1) = 5 \\Leftrightarrow 1 - 1 + 1 + C = 5 \\Leftrightarrow C = 4$.\nVậy $F(x) = \\mathbf{x^3 - x^2 + x + 4}$.',
            practiceItems: [
              {
                id: 'g12-toan-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $F(x)$ là một nguyên hàm của $f(x) = 4x^3 + 2x$ thỏa mãn $F(0) = 3$. Tính $F(2)$.',
                hintMd: '$F(x) = x^4 + x^2 + C$; $F(0) = 3 \\Rightarrow C = 3$.',
                expectedAnswer: '23',
                solutionMd: '$F(x) = x^4 + x^2 + 3 \\Rightarrow F(2) = 16 + 4 + 3 = \\mathbf{23}$.',
              },
              {
                id: 'g12-toan-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Biết $F(x)$ là nguyên hàm của $f(x) = \\frac{1}{2x - 1}$ trên $(\\frac{1}{2}; +\\infty)$ thỏa mãn $F(1) = 2$. Tính $F\\left(\\frac{e + 1}{2}\\right)$ (viết dạng số thập phân).',
                hintMd: '$F(x) = \\frac{1}{2}\\ln(2x - 1) + C$. Tại $x = 1$, $\\ln 1 = 0 \\Rightarrow C = 2$. Khi $x = \\frac{e+1}{2}$ thì $2x - 1 = e$.',
                expectedAnswer: '2.5',
                solutionMd: '$F(x) = \\frac{1}{2}\\ln(2x - 1) + 2 \\Rightarrow F\\left(\\frac{e+1}{2}\\right) = \\frac{1}{2}\\ln e + 2 = 0{,}5 + 2 = \\mathbf{2{,}5}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c4-l1-d2',
            typeName: 'Dạng 2: Tính tích phân bằng tính chất tuyến tính & Cộng cận',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đưa hằng số ra ngoài, tách tổng/hiệu và dùng $\\int_a^b = -\\int_b^a$.',
              'Với hàm cho bởi nhiều công thức (hoặc $|x - c|$), tách cận tại điểm chuyển công thức.',
            ],
            examplePromptMd: 'Cho $\\int_0^3 f(x)\\,dx = 6$ và $\\int_0^3 g(x)\\,dx = -2$. Tính $I = \\int_0^3 [2f(x) - 3g(x) + 1]\\,dx$.',
            exampleSolutionMd:
              '$I = 2\\cdot 6 - 3(-2) + \\int_0^3 1\\,dx = 12 + 6 + 3 = \\mathbf{21}$.',
            practiceItems: [
              {
                id: 'g12-toan-c4-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Biết $\\int_1^4 f(x)\\,dx = 10$ và $\\int_1^2 f(x)\\,dx = 3$. Tính $\\int_2^4 f(x)\\,dx$.',
                hintMd: 'Dùng $\\int_1^4 = \\int_1^2 + \\int_2^4$.',
                expectedAnswer: '7',
                solutionMd: '$\\int_2^4 f(x)\\,dx = 10 - 3 = \\mathbf{7}$.',
              },
              {
                id: 'g12-toan-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính tích phân $I = \\int_0^3 |x - 1|\\,dx$.',
                hintMd: 'Tách cận tại $x = 1$: $\\int_0^1 (1 - x)\\,dx + \\int_1^3 (x - 1)\\,dx$.',
                expectedAnswer: '2.5',
                solutionMd: '$I = \\frac{1}{2} + 2 = \\mathbf{2{,}5}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c4-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Tính tích phân hàm ẩn & Tìm tham số trong tích phân',
            level: 'NANG_CAO',
            methodSteps: [
              'Áp dụng định lý $\\int_a^b f\'(x)\\,dx = f(b) - f(a)$.',
              'Hoặc đổi biến tuyến tính $t = kx$: $\\int_a^b f(kx)\\,dx = \\frac{1}{k}\\int_{ka}^{kb} f(t)\\,dt$.',
            ],
            examplePromptMd: 'Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $\\int_0^6 f(x)\\,dx = 18$. Tính $J = \\int_0^2 f(3x)\\,dx$.',
            exampleSolutionMd:
              'Đặt $t = 3x \\Rightarrow dt = 3\\,dx$. Khi $x = 0 \\Rightarrow t = 0$; $x = 2 \\Rightarrow t = 6$.\n$J = \\frac{1}{3}\\int_0^6 f(t)\\,dt = \\frac{18}{3} = \\mathbf{6}$.',
            practiceItems: [
              {
                id: 'g12-toan-c4-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho hàm số $f(x)$ có đạo hàm liên tục thỏa $f(1) = 4$ và $\\int_1^5 f\'(x)\\,dx = 11$. Tính $f(5)$.',
                hintMd: '$\\int_1^5 f\'(x)\\,dx = f(5) - f(1)$.',
                expectedAnswer: '15',
                solutionMd: '$f(5) - 4 = 11 \\Rightarrow f(5) = \\mathbf{15}$.',
              },
              {
                id: 'g12-toan-c4-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $f(x) = \\begin{cases} 2x + 1 & (x \\ge 1) \\\\ 3x^2 & (x < 1) \\end{cases}$. Tính $I = \\int_0^2 f(x)\\,dx$.',
                hintMd: 'Tách thành $\\int_0^1 3x^2\\,dx + \\int_1^2 (2x + 1)\\,dx$.',
                expectedAnswer: '5',
                solutionMd: '$\\int_0^1 3x^2\\,dx = 1$; $\\int_1^2 (2x+1)\\,dx = (x^2+x)\\big|_1^2 = 6 - 2 = 4 \\Rightarrow I = 1 + 4 = \\mathbf{5}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐẠO HÀM NGƯỢC',
          title: 'Kiểm tra đáp án nguyên hàm trong 10 giây bằng phím $d/dx$',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Biến đổi lượng giác/mũ phức tạp dễ nhầm dấu trừ ở $\\int \\sin x\\,dx = -\\cos x + C$.',
          proMd: 'Với trắc nghiệm tìm nguyên hàm $F(x)$ của $f(x)$: bấm Casio $\\frac{d}{dx}[F(x)]_{x=1{,}23} - f(1{,}23)$, đáp án đúng cho kết quả $= 0$ tuyệt đối!',
          traps: [
            'Bẫy quên nhân $\\frac{1}{a}$ khi lấy nguyên hàm của $f(ax + b)$ (vd: $\\int \\cos 2x\\,dx = \\frac{1}{2}\\sin 2x + C$).',
            'Bẫy quên cộng $\\int_a^b k\\,dx = k(b - a)$ khi tách tích phân tổng $[f(x) + k]$.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c4-l1-qc1',
            questionMd: 'Họ nguyên hàm của hàm số $f(x) = e^{2x} + \\sin x$ là:',
            options: [
              '$\\frac{1}{2}e^{2x} - \\cos x + C$',
              '$2e^{2x} - \\cos x + C$',
              '$\\frac{1}{2}e^{2x} + \\cos x + C$',
              '$e^{2x} - \\cos x + C$',
            ],
            correctIdx: 0,
            explainMd: '$\\int e^{2x}\\,dx = \\frac{1}{2}e^{2x}$ và $\\int \\sin x\\,dx = -\\cos x$.',
          },
        ],
      },
      {
        id: 'g12-toan-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Ứng dụng Hình học & Vật lí của Tích phân (Quãng đường, Diện tích, Thể tích)',
        titleCtst: 'Ứng dụng hình học của tích phân',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Ứng dụng Vật lí:** Quãng đường $S = \\int_{t_1}^{t_2} v(t)\\,dt$; vận tốc $v(t) = \\int a(t)\\,dt$.',
          '**Diện tích hình phẳng:** $S = \\int_a^b |f(x) - g(x)|\\,dx$ (giới hạn bởi hai đồ thị và hai đường thẳng $x = a,\\; x = b$).',
          '**Thể tích khối tròn xoay & Thiết diện:** Quay quanh $Ox$: $V = \\pi\\int_a^b f^2(x)\\,dx$; vật thể có thiết diện $S(x)$: $V = \\int_a^b S(x)\\,dx$ (KHÔNG có $\\pi$!).',
        ],
        formulas: [
          {
            label: 'Diện tích & Thể tích tròn xoay',
            latex: '$S = \\int_a^b |f(x)-g(x)|\\,dx;\\qquad V_{\\text{tròn xoay}} = \\pi\\int_a^b f^2(x)\\,dx$',
            note: 'Phân biệt rõ: thiết diện $V = \\int_a^b S(x)\\,dx$ không nhân thêm $\\pi$',
          },
          {
            label: 'Mẹo nhanh diện tích Parabol & Đường thẳng',
            latex: '$S_{\\text{Parabol}} = \\frac{|a|\\cdot (x_2 - x_1)^3}{6} = \\frac{2}{3}b_{\\text{đáy}}\\cdot h$',
            note: 'Cực nhanh cho bài toán cổng chào, vòm cầu, bồn hoa Parabol!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c4-l2-d1',
            typeName: 'Dạng 1: Tính Diện tích hình phẳng giới hạn bởi các đường cong',
            level: 'THONG_HIEU',
            methodSteps: [
              'Giải phương trình hoành độ giao điểm $f(x) = g(x)$ tìm các cận $a, b$.',
              'Tính $S = \\int_a^b |f(x) - g(x)|\\,dx$.',
            ],
            examplePromptMd: 'Tính diện tích hình phẳng giới hạn bởi $y = x^2$ và $y = 2x$.',
            exampleSolutionMd:
              'Giao điểm: $x^2 = 2x \\Leftrightarrow x = 0$ hoặc $x = 2$.\n$S = \\int_0^2 (2x - x^2)\\,dx = \\left(x^2 - \\frac{x^3}{3}\\right)\\Big|_0^2 = 4 - \\frac{8}{3} = \\mathbf{\\frac{4}{3}}$.',
            practiceItems: [
              {
                id: 'g12-toan-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính diện tích hình phẳng giới hạn bởi parabol $y = 4 - x^2$ và trục hoành $Ox$ (làm tròn 2 chữ số thập phân).',
                hintMd: 'Giao $Ox$ tại $x = \\pm 2$. Dùng công thức Parabol: $S = \\frac{1\\cdot (2 - (-2))^3}{6} = \\frac{32}{3}$.',
                expectedAnswer: '10.67',
                solutionMd: '$S = \\int_{-2}^2 (4 - x^2)\\,dx = \\frac{32}{3} \\approx \\mathbf{10{,}67}$.',
              },
              {
                id: 'g12-toan-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một cổng chào hình parabol có chiều rộng chân cổng $6\\text{ m}$ và chiều cao $4\\text{ m}$. Diện tích mặt cổng bằng bao nhiêu $\\text{m}^2$?',
                hintMd: 'Áp dụng công thức diện tích vòm parabol $S = \\frac{2}{3}\\cdot \\text{đáy} \\cdot \\text{cao}$.',
                expectedAnswer: '16',
                solutionMd: '$S = \\frac{2}{3} \\cdot 6 \\cdot 4 = \\mathbf{16\\text{ m}^2}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c4-l2-d2',
            typeName: 'Dạng 2: Tính Thể tích khối tròn xoay & Vật thể theo thiết diện',
            level: 'VAN_DUNG',
            methodSteps: [
              'Quay quanh $Ox$: áp dụng $V = \\pi\\int_a^b f^2(x)\\,dx$ (hoặc $\\pi\\int_a^b |f^2 - g^2|\\,dx$ với hình phẳng giữa 2 đường cùng phía).',
              'Biết diện tích thiết diện $S(x)$: áp dụng $V = \\int_a^b S(x)\\,dx$.',
            ],
            examplePromptMd: 'Tính thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y = \\sqrt{x}$, $Ox$, $x = 0$, $x = 4$ quanh trục $Ox$.',
            exampleSolutionMd:
              '$V = \\pi\\int_0^4 (\\sqrt{x})^2\\,dx = \\pi\\int_0^4 x\\,dx = \\pi\\cdot\\frac{x^2}{2}\\Big|_0^4 = \\mathbf{8\\pi}$.',
            practiceItems: [
              {
                id: 'g12-toan-c4-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cắt một vật thể nằm giữa hai mặt phẳng $x = 0$ và $x = 3$ bởi mặt phẳng vuông góc $Ox$ ta được thiết diện hình vuông cạnh $\\sqrt{2x}$. Thể tích vật thể bằng bao nhiêu?',
                hintMd: 'Diện tích thiết diện $S(x) = (\\sqrt{2x})^2 = 2x$. Tính $V = \\int_0^3 2x\\,dx$ (không có $\\pi$!).',
                expectedAnswer: '9',
                solutionMd: '$V = \\int_0^3 2x\\,dx = x^2\\Big|_0^3 = \\mathbf{9}$.',
              },
              {
                id: 'g12-toan-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Quay hình phẳng giới hạn bởi $y = x$, $Ox$, $x = 0$, $x = 3$ quanh trục $Ox$ tạo ra khối nón có thể tích $V = k\\pi$. Tìm $k$.',
                hintMd: '$V = \\pi\\int_0^3 x^2\\,dx = \\pi \\cdot 9$.',
                expectedAnswer: '9',
                solutionMd: '$V = \\pi\\cdot\\frac{x^3}{3}\\Big|_0^3 = 9\\pi \\Rightarrow k = \\mathbf{9}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c4-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Bài toán Chuyển động biến đổi (Hãm phanh, Tăng tốc, Tốc độ chảy)',
            level: 'NANG_CAO',
            methodSteps: [
              'Nếu cho gia tốc $a(t)$: tìm $v(t) = \\int a(t)\\,dt$ kèm điều kiện vận tốc đầu $v(0) = v_0$.',
              'Nếu xe hãm phanh đến khi dừng hẳn: giải $v(t_0) = 0$ tìm $t_0$, rồi tính $S = \\int_0^{t_0} v(t)\\,dt$.',
            ],
            examplePromptMd: 'Ô tô đang chạy thì đạp phanh, vận tốc giảm theo quy luật $v(t) = 20 - 4t$ (m/s). Tính quãng đường ô tô đi được từ lúc đạp phanh đến khi dừng hẳn.',
            exampleSolutionMd:
              'Xe dừng khi $v(t) = 0 \\Leftrightarrow t = 5\\text{ s}$.\n$S = \\int_0^5 (20 - 4t)\\,dt = (20t - 2t^2)\\Big|_0^5 = 100 - 50 = \\mathbf{50\\text{ m}}$.',
            practiceItems: [
              {
                id: 'g12-toan-c4-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một xe máy đang chạy với vận tốc $15\\text{ m/s}$ thì hãm phanh chậm dần đều với gia tốc $a = -3\\text{ m/s}^2$. Tính quãng đường xe đi được từ lúc hãm phanh đến khi dừng hẳn (mét).',
                hintMd: '$v(t) = 15 - 3t = 0 \\Leftrightarrow t = 5\\text{ s}$. Tính $S = \\int_0^5 (15 - 3t)\\,dt$.',
                expectedAnswer: '37.5',
                solutionMd: '$S = \\left(15t - 1{,}5t^2\\right)\\Big|_0^5 = 75 - 37{,}5 = \\mathbf{37{,}5\\text{ m}}$.',
              },
              {
                id: 'g12-toan-c4-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một vật bắt đầu chuyển động từ trạng thái đứng yên với gia tốc $a(t) = 6t$ ($\\text{m/s}^2$). Quãng đường vật đi được trong $4$ giây đầu tiên là bao nhiêu mét?',
                hintMd: '$v(t) = \\int 6t\\,dt = 3t^2$ (do $v(0) = 0$). Rồi tính $S = \\int_0^4 3t^2\\,dt$.',
                expectedAnswer: '64',
                solutionMd: '$v(t) = 3t^2 \\Rightarrow S = \\int_0^4 3t^2\\,dt = t^3\\Big|_0^4 = \\mathbf{64\\text{ m}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'VÒM PARABOL 5s',
          title: 'Công thức $S = \\frac{2}{3}b\\cdot h$ giải vòm cổng/chi phí trang trí trong 5 giây',
          standardTime: '3 phút',
          proTime: '15 giây',
          standardMd: 'Gắn hệ trục $Oxy$, tìm phương trình parabol $y = ax^2 + c$, tính tích phân rồi nhân đơn giá.',
          proMd: 'Mọi hình parabol đối xứng rộng đáy $b$, cao $h$ luôn có diện tích **$S = \\frac{2}{3}bh$** (và phần chừa lại 2 bên là $\\frac{1}{3}bh$)! Khỏi cần tìm phương trình parabol!',
          traps: [
            'Bẫy quên nhân $\\pi$ ở thể tích tròn xoay, hoặc nhân thừa $\\pi$ ở thể tích vật thể biết thiết diện $S(x)$!',
            'Bẫy xe hãm phanh hỏi quãng đường trong $6\\text{ s}$ nhưng xe đã dừng ở $t = 5\\text{ s}$: chỉ lấy tích phân từ $0$ đến $5$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c4-l2-qc1',
            questionMd: 'Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi $y = f(x)$ liên tục, $y = 0$, $x = a$, $x = b$ quanh trục $Ox$ là:',
            options: [
              '$\\int_a^b f^2(x)\\,dx$',
              '$\\pi\\int_a^b f^2(x)\\,dx$',
              '$\\pi\\int_a^b |f(x)|\\,dx$',
              '$2\\pi\\int_a^b f^2(x)\\,dx$',
            ],
            correctIdx: 1,
            explainMd: 'Mặt cắt vuông góc $Ox$ là hình tròn bán kính $|f(x)|$ nên $S(x) = \\pi f^2(x) \\Rightarrow V = \\pi\\int_a^b f^2(x)\\,dx$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 5 ====================
  {
    id: 'g12-toan-c5',
    grade: 12,
    semester: 2,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 5,
    titleKntt: 'Phương pháp tọa độ trong không gian',
    titleCtst: 'Phương trình mặt phẳng, đường thẳng, mặt cầu',
    ctstRef: 'Chương 5 · CTST Toán 12 (Tập 2)',
    lessons: [
      {
        id: 'g12-toan-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Phương trình Mặt phẳng, Khoảng cách & Phương trình Đường thẳng – Góc',
        titleCtst: 'Phương trình mặt phẳng & Phương trình đường thẳng trong không gian',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Mặt phẳng $(P)$:** $Ax + By + Cz + D = 0$ có VTPT $\\vec{n} = (A; B; C)$. Khoảng cách $d(M_0,(P)) = \\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.',
          '**Đường thẳng $d$:** Qua $M_0(x_0; y_0; z_0)$ với VTCP $\\vec{u} = (a; b; c)$ viết dạng tham số hoặc chính tắc $\\frac{x-x_0}{a} = \\frac{y-y_0}{b} = \\frac{z-z_0}{c}$.',
          '**Công thức 3 loại góc:** Đường–Đường dùng $\\cos$; Mặt–Mặt dùng $\\cos$; riêng **Đường–Mặt** dùng **$\\sin$**!',
        ],
        formulas: [
          {
            label: 'Khoảng cách điểm đến mặt phẳng',
            latex: '$d(M_0, (P)) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$',
            note: 'Mặt phẳng chắn 3 trục: $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$',
          },
          {
            label: 'Góc giữa Đường thẳng & Mặt phẳng',
            latex: '$\\sin(d, (P)) = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d|\\cdot |\\vec{n}_P|}$',
            note: 'Cùng loại (đường–đường, mặt–mặt) dùng $\\cos$; khác loại (đường–mặt) dùng $\\sin$!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c5-l1-d1',
            typeName: 'Dạng 1: Viết phương trình Mặt phẳng & Tính khoảng cách',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định điểm đi qua $M_0$ và VTPT $\\vec{n}$ (nếu biết 2 VTCP thì lấy $\\vec{n} = [\\vec{u}_1, \\vec{u}_2]$).',
              'Áp công thức $A(x-x_0) + B(y-y_0) + C(z-z_0) = 0$.',
            ],
            examplePromptMd: 'Tính khoảng cách từ điểm $M(1; -2; 3)$ đến mặt phẳng $(P): 2x - y + 2z - 4 = 0$.',
            exampleSolutionMd:
              '$d(M, (P)) = \\frac{|2\\cdot 1 - (-2) + 2\\cdot 3 - 4|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|2 + 2 + 6 - 4|}{3} = \\frac{6}{3} = \\mathbf{2}$.',
            practiceItems: [
              {
                id: 'g12-toan-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính khoảng cách giữa hai mặt phẳng song song $(P): 2x - 2y + z - 3 = 0$ và $(Q): 2x - 2y + z + 6 = 0$.',
                hintMd: 'Do cùng hệ số $(2; -2; 1)$, dùng $d = \\frac{|D_1 - D_2|}{\\sqrt{A^2 + B^2 + C^2}}$.',
                expectedAnswer: '3',
                solutionMd: '$d = \\frac{|-3 - 6|}{\\sqrt{4 + 4 + 1}} = \\frac{9}{3} = \\mathbf{3}$.',
              },
              {
                id: 'g12-toan-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Mặt phẳng $(P)$ đi qua $A(2; 0; 0),\\; B(0; 3; 0),\\; C(0; 0; 6)$ có phương trình $ax + by + z + d = 0$. Tính $a + b + d$.',
                hintMd: 'Viết phương trình đoạn chắn $\\frac{x}{2} + \\frac{y}{3} + \\frac{z}{6} = 1$, nhân cả hai vế với $6$.',
                expectedAnswer: '-1',
                solutionMd: '$3x + 2y + z - 6 = 0 \\Rightarrow a = 3,\\; b = 2,\\; d = -6 \\Rightarrow a + b + d = \\mathbf{-1}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c5-l1-d2',
            typeName: 'Dạng 2: Tìm giao điểm Đường thẳng – Mặt phẳng & Tính góc trong $Oxyz$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đưa đường thẳng về dạng tham số $x(t), y(t), z(t)$ rồi thế vào phương trình mặt phẳng để giải $t$.',
              'Tính góc bằng tích vô hướng và nhớ trị tuyệt đối ở tử số.',
            ],
            examplePromptMd: 'Tìm giao điểm của đường thẳng $d: \\frac{x-1}{2} = \\frac{y+1}{-1} = \\frac{z}{1}$ và mặt phẳng $(P): x + y + z - 3 = 0$.',
            exampleSolutionMd:
              'Tham số hóa $d$: $x = 1 + 2t,\\; y = -1 - t,\\; z = t$.\nThế vào $(P)$: $(1+2t) + (-1-t) + t - 3 = 0 \\Leftrightarrow 2t = 3 \\Leftrightarrow t = 1{,}5$.\nGiao điểm là **$(4; -2{,}5; 1{,}5)$**.',
            practiceItems: [
              {
                id: 'g12-toan-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Đường thẳng $d$ có VTCP $\\vec{u} = (1; 0; 1)$ và mặt phẳng $(P)$ có VTPT $\\vec{n} = (0; 1; 1)$. Góc giữa $d$ và $(P)$ bằng bao nhiêu độ?',
                hintMd: 'Tính $\\sin\\varphi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|} = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}$.',
                expectedAnswer: '30',
                solutionMd: '$\\sin\\varphi = \\frac{1}{2} \\Rightarrow \\varphi = \\mathbf{30^\\circ}$.',
              },
              {
                id: 'g12-toan-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đường thẳng $d: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3 + 2t \\end{cases}$ cắt mặt phẳng $(Oxy)$ tại điểm $M(a; b; 0)$. Tính $a + b$.',
                hintMd: 'Trên $(Oxy)$ có $z = 0 \\Leftrightarrow 3 + 2t = 0 \\Leftrightarrow t = -1{,}5$.',
                expectedAnswer: '3',
                solutionMd: '$a + b = (1 + t) + (2 - t) = \\mathbf{3}$ (thậm chí triệt tiêu luôn $t$!).',
              },
            ],
          },
          {
            id: 'g12-toan-c5-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Khoảng cách hai đường thẳng chéo nhau & Đường hạ cánh máy bay',
            level: 'NANG_CAO',
            methodSteps: [
              'Khoảng cách 2 đường chéo nhau: $d(d_1, d_2) = \\frac{|[\\vec{u}_1, \\vec{u}_2] \\cdot \\overrightarrow{M_1 M_2}|}{|[\\vec{u}_1, \\vec{u}_2]|}$.',
              'Hình chiếu của $A$ lên đường thẳng $d$: tham số hóa $H(t) \\in d$ rồi giải $\\overrightarrow{AH}\\cdot\\vec{u}_d = 0$.',
            ],
            examplePromptMd: 'Trong $Oxyz$, tìm khoảng cách từ điểm $A(1; 2; 0)$ đến đường thẳng $d: \\begin{cases} x = t \\\\ y = 1 + t \\\\ z = 2 \\end{cases}$.',
            exampleSolutionMd:
              'Gọi $H(t; 1+t; 2) \\in d \\Rightarrow \\overrightarrow{AH} = (t-1; t-1; 2)$. VTCP $\\vec{u} = (1; 1; 0)$.\n$\\overrightarrow{AH}\\cdot\\vec{u} = (t-1) + (t-1) = 0 \\Leftrightarrow t = 1 \\Rightarrow \\overrightarrow{AH} = (0; 0; 2) \\Rightarrow d(A, d) = \\mathbf{2}$.',
            practiceItems: [
              {
                id: 'g12-toan-c5-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $A(2; 1; 4)$ và mặt phẳng $(P): x + 2y + 2z - 3 = 0$. Gọi $H(x_0; y_0; z_0)$ là hình chiếu vuông góc của $A$ lên $(P)$. Tính độ dài $AH$.',
                hintMd: 'Độ dài $AH$ chính là khoảng cách $d(A, (P))$.',
                expectedAnswer: '3',
                solutionMd: '$AH = d(A,(P)) = \\frac{|2 + 2 + 8 - 3|}{\\sqrt{1+4+4}} = \\frac{9}{3} = \\mathbf{3}$.',
              },
              {
                id: 'g12-toan-c5-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một máy bay đang bay theo đường thẳng $d: \\frac{x-10}{2} = \\frac{y-20}{1} = \\frac{z-5}{-1}$ hướng xuống mặt đất $(Oxy)$ (đơn vị km). Tính góc hạ cánh (góc giữa $d$ và $(Oxy)$, làm tròn đến hàng đơn vị độ).',
                hintMd: 'VTPT mặt đất là $\\vec{k} = (0; 0; 1)$. Tính $\\sin\\varphi = \\frac{|-1|}{\\sqrt{4+1+1}\\cdot 1} = \\frac{1}{\\sqrt{6}}$.',
                expectedAnswer: '24',
                solutionMd: '$\\sin\\varphi = \\frac{1}{\\sqrt{6}} \\approx 0{,}4082 \\Rightarrow \\varphi \\approx \\mathbf{24^\\circ}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÙNG COS · KHÁC SIN',
          title: 'Không bao giờ nhầm $\\sin$ và $\\cos$ góc trong $Oxyz$',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Vẽ hình chiếu vuông góc đường thẳng lên mặt phẳng rồi tìm góc phụ $90^\\circ - \\alpha$ dễ nhầm.',
          proMd: 'Thuộc câu thần chú: **"Cùng loại dùng COS, Khác loại dùng SIN"** (Đường–Đường & Mặt–Mặt $\\to \\cos$; Đường–Mặt $\\to \\sin$) và tử số luôn có trị tuyệt đối!',
          traps: [
            'Bẫy hai mặt phẳng song song khác hệ số $(2x - 2y + z - 3 = 0$ và $4x - 4y + 2z + 12 = 0)$: phải chia cho $2$ đồng nhất $(A; B; C)$ trước khi trừ $D_1 - D_2$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c5-l1-qc1',
            questionMd: 'Vectơ nào sau đây là một vectơ pháp tuyến của mặt phẳng $(P): 2x - 3z + 5 = 0$?',
            options: ['$(2; -3; 5)$', '$(2; 0; -3)$', '$(2; -3; 0)$', '$(0; 2; -3)$'],
            correctIdx: 1,
            explainMd: 'Phương trình khuyết $y$ nên hệ số của $y$ là $0 \\Rightarrow \\vec{n} = (2; 0; -3)$.',
          },
        ],
      },
      {
        id: 'g12-toan-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Phương trình Mặt cầu & Bài toán Radar / UAV thực tế',
        titleCtst: 'Phương trình mặt cầu trong không gian',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Dạng chính tắc:** $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$ có tâm $I(a; b; c)$, bán kính $R$.',
          '**Dạng khai triển:** $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ có tâm $I(a; b; c)$ (chia hệ số $x,y,z$ cho $-2$) và $R = \\sqrt{a^2 + b^2 + c^2 - d}$.',
          '**Vị trí tương đối:** Mặt phẳng cắt mặt cầu theo đường tròn bán kính $r = \\sqrt{R^2 - d^2(I, (P))}$; vùng phủ sóng radar/trạm BTS là khối cầu $(x-a)^2+(y-b)^2+(z-c)^2 \\le R^2$.',
        ],
        formulas: [
          {
            label: 'Tâm & Bán kính dạng khai triển',
            latex: '$I(a; b; c);\\qquad R = \\sqrt{a^2 + b^2 + c^2 - d}$',
            note: 'Điều kiện tồn tại mặt cầu: $a^2 + b^2 + c^2 - d > 0$',
          },
          {
            label: 'Giao tuyến Mặt cầu – Mặt phẳng & Đường thẳng',
            latex: '$r^2 + d^2(I, (P)) = R^2;\\qquad \\left(\\frac{AB}{2}\\right)^2 + d^2(I, \\Delta) = R^2$',
            note: 'Pythagore vuông góc siêu kinh điển trong bài Radar/UAV!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c5-l2-d1',
            typeName: 'Dạng 1: Tìm tâm, bán kính & Viết phương trình mặt cầu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chia hệ số $x, y, z$ cho $-2$ để đọc nhanh tâm $I(a; b; c)$.',
              'Nếu mặt cầu đường kính $AB$: tâm $I$ là trung điểm $AB$, bán kính $R = \\frac{AB}{2}$.',
            ],
            examplePromptMd: 'Tìm tâm và bán kính mặt cầu $(S): x^2 + y^2 + z^2 - 4x + 6y - 2z + 5 = 0$.',
            exampleSolutionMd:
              'Tâm $I(2; -3; 1)$.\nBán kính $R = \\sqrt{2^2 + (-3)^2 + 1^2 - 5} = \\sqrt{4 + 9 + 1 - 5} = \\sqrt{9} = \\mathbf{3}$.',
            practiceItems: [
              {
                id: 'g12-toan-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mặt cầu $(S)$ có đường kính $AB$ với $A(1; 2; -1)$ và $B(5; 2; 7)$. Tính bán kính $R$ của mặt cầu $(S)$ (làm tròn 2 chữ số thập phân).',
                hintMd: 'Tính $AB = \\sqrt{4^2 + 0^2 + 8^2} = \\sqrt{80}$ rồi chia $2$.',
                expectedAnswer: '4.47',
                solutionMd: '$R = \\frac{AB}{2} = \\frac{\\sqrt{80}}{2} = \\sqrt{20} = 2\\sqrt{5} \\approx \\mathbf{4{,}47}$.',
              },
              {
                id: 'g12-toan-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số giá trị nguyên dương của $m$ để $x^2 + y^2 + z^2 - 2x + 4y - 4z + m = 0$ là phương trình một mặt cầu.',
                hintMd: 'Điều kiện $a^2 + b^2 + c^2 - m > 0 \\Leftrightarrow 1 + 4 + 4 - m > 0$.',
                expectedAnswer: '8',
                solutionMd: '$9 - m > 0 \\Leftrightarrow m < 9$. Vì $m \\in \\mathbb{Z}^+$ nên $m \\in \\{1; 2; \\dots; 8\\}$, có **$8$** giá trị.',
              },
            ],
          },
          {
            id: 'g12-toan-c5-l2-d2',
            typeName: 'Dạng 2: Giao tuyến Mặt cầu – Mặt phẳng & Tiếp diện',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính khoảng cách $d = d(I, (P))$.',
              'Nếu tiếp xúc: $R = d$. Nếu cắt theo đường tròn: $r = \\sqrt{R^2 - d^2}$.',
            ],
            examplePromptMd: 'Mặt cầu $(S)$ tâm $I(1; 2; -1)$ bán kính $R = 5$ bị mặt phẳng $(P): 2x - y + 2z + 11 = 0$ cắt theo đường tròn giao tuyến có bán kính $r$ bằng bao nhiêu?',
            exampleSolutionMd:
              '$d(I, (P)) = \\frac{|2(1) - 2 + 2(-1) + 11|}{3} = \\frac{9}{3} = 3$.\nBán kính đường tròn giao tuyến $r = \\sqrt{5^2 - 3^2} = \\mathbf{4}$.',
            practiceItems: [
              {
                id: 'g12-toan-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Mặt cầu $(S)$ tâm $I(2; -1; 3)$ tiếp xúc với mặt phẳng $(P): x - 2y + 2z - 1 = 0$. Tính bán kính $R$ của mặt cầu $(S)$.',
                hintMd: 'Tiếp xúc nên $R = d(I, (P))$.',
                expectedAnswer: '3',
                solutionMd: '$R = \\frac{|2 - 2(-1) + 2(3) - 1|}{\\sqrt{1 + 4 + 4}} = \\frac{9}{3} = \\mathbf{3}$.',
              },
              {
                id: 'g12-toan-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Mặt cầu $(S): (x-1)^2 + (y-2)^2 + (z-3)^2 = 25$ cắt mặt phẳng $(Oxy)$ theo đường tròn có bán kính bằng bao nhiêu?',
                hintMd: 'Khoảng cách từ $I(1;2;3)$ đến $(Oxy)$ là $|z_I| = 3$.',
                expectedAnswer: '4',
                solutionMd: '$r = \\sqrt{R^2 - z_I^2} = \\sqrt{25 - 9} = \\mathbf{4}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c5-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Bài toán Radar, Trạm BTS & Thời gian UAV bay trong vùng kiểm soát',
            level: 'NANG_CAO',
            methodSteps: [
              'Lập phương trình mặt cầu phủ sóng $(S)$ tâm $I$, bán kính $R$ và đường thẳng quỹ đạo bay $d$ của máy bay/UAV.',
              'Tính đoạn dây cung $AB = 2\\sqrt{R^2 - d^2(I, d)}$ (hoặc thay $d(t)$ vào $(S)$ giải $t_1, t_2$) $\\Rightarrow$ Thời gian bay trong vùng radar $\\Delta t = \\frac{AB}{v}$.',
            ],
            examplePromptMd: 'Một trạm radar đặt tại $O(0; 0; 0)$ có bán kính quét $R = 50\\text{ km}$. Một máy bay bay thẳng đều theo đường thẳng $d$ cách $O$ một khoảng $30\\text{ km}$ với tốc độ $800\\text{ km/h}$. Hỏi máy bay nằm trong vùng quét radar trong bao nhiêu phút?',
            exampleSolutionMd:
              'Độ dài đoạn đường nằm trong vùng radar: $AB = 2\\sqrt{R^2 - d^2} = 2\\sqrt{50^2 - 30^2} = 2 \\cdot 40 = 80\\text{ km}$.\nThời gian bay trong vùng quét: $t = \\frac{80}{800} = 0{,}1\\text{ giờ} = \\mathbf{6\\text{ phút}}$.',
            practiceItems: [
              {
                id: 'g12-toan-c5-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một trạm kiểm soát không lưu tại $I(0; 0; 0)$ có tầm phủ sóng $R = 100\\text{ km}$. Máy bay ở vị trí $M(60; 80; 10)$ có nằm trong tầm phủ sóng không? Khoảng cách $IM$ bằng bao nhiêu km (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Tính $IM = \\sqrt{60^2 + 80^2 + 10^2} = \\sqrt{10100} > 100$ (ngoài vùng phủ sóng).',
                expectedAnswer: '100.50',
                solutionMd: '$IM = \\sqrt{3600 + 6400 + 100} = \\sqrt{10100} \\approx \\mathbf{100{,}50\\text{ km}} > 100\\text{ km}$ (ngoài vùng phủ sóng).',
              },
              {
                id: 'g12-toan-c5-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một trạm radar tại $O(0; 0; 0)$ có bán kính quét $10\\text{ km}$. UAV bay thẳng với vận tốc $12\\text{ km/h}$ theo đường $x = t,\\; y = 6,\\; z = 0$ (km). Thời gian UAV nằm trong vùng quét radar là bao nhiêu phút?',
                hintMd: 'Khoảng cách từ $O$ tới đường $y = 6, z = 0$ là $d = 6\\text{ km} \\Rightarrow AB = 2\\sqrt{10^2 - 6^2} = 16\\text{ km}$.',
                expectedAnswer: '80',
                solutionMd: '$AB = 16\\text{ km} \\Rightarrow t = \\frac{16}{12}\\text{ giờ} = \\frac{4}{3}\\cdot 60 = \\mathbf{80\\text{ phút}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'DÂY CUNG RADAR 30s',
          title: 'Dùng Pythagore $AB = 2\\sqrt{R^2 - d^2}$ thay vì giải phương trình bậc hai tìm giao điểm',
          standardTime: '3 phút',
          proTime: '35 giây',
          standardMd: 'Thế phương trình tham số $d$ vào mặt cầu $(S)$, giải phương trình bậc hai số to tìm $A, B$ rồi mới tính độ dài $AB$.',
          proMd: 'Nếu bài chỉ hỏi **quãng đường hoặc thời gian trong vùng radar**, tính thẳng $d = d(I, d)$ rồi bấm $AB = 2\\sqrt{R^2 - d^2}$!',
          traps: [
            'Bẫy quên đổi đơn vị giờ $\\leftrightarrow$ phút hoặc km $\\leftrightarrow$ m ở bài toán Radar/UAV Trả lời ngắn.',
            'Bẫy chia hệ số $x, y, z$ cho $2$ thay vì **$-2$** khi đọc tâm mặt cầu dạng khai triển!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c5-l2-qc1',
            questionMd: 'Mặt cầu $(S): x^2 + y^2 + z^2 + 2x - 4y + 6z - 2 = 0$ có tâm $I$ và bán kính $R$ là:',
            options: [
              '$I(-1; 2; -3),\\; R = 4$',
              '$I(1; -2; 3),\\; R = 4$',
              '$I(-1; 2; -3),\\; R = 16$',
              '$I(1; -2; 3),\\; R = \\sqrt{12}$',
            ],
            correctIdx: 0,
            explainMd: 'Tâm $I(-1; 2; -3)$ và $R = \\sqrt{1 + 4 + 9 - (-2)} = \\sqrt{16} = 4$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 6 ====================
  {
    id: 'g12-toan-c6',
    grade: 12,
    semester: 2,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 6,
    titleKntt: 'Xác suất có điều kiện',
    titleCtst: 'Xác suất có điều kiện',
    ctstRef: 'Chương 6 · CTST Toán 12 (Tập 2)',
    lessons: [
      {
        id: 'les-toan12-bayes',
        lessonNumber: 1,
        titleKntt: 'Xác suất có điều kiện $P(A|B)$ & Công thức Xác suất toàn phần',
        titleCtst: 'Xác suất có điều kiện & Công thức xác suất toàn phần',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Xác suất có điều kiện:** $P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}$ — là xác suất của $A$ khi thu hẹp không gian mẫu về đúng biến cố $B$.',
          '**Quy tắc nhân xác suất:** $P(A \\cap B) = P(B)\\cdot P(A|B) = P(A)\\cdot P(B|A)$.',
          '**Xác suất toàn phần:** Vẽ sơ đồ cây 2 tầng $A / \\bar{A} \\longrightarrow B$: $P(B) = P(A)\\cdot P(B|A) + P(\\bar{A})\\cdot P(B|\\bar{A})$.',
        ],
        formulas: [
          {
            label: 'Định nghĩa xác suất có điều kiện',
            latex: '$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{n(A \\cap B)}{n(B)}$',
            note: 'Biến cố sau gạch đứng "|" là điều kiện đã xảy ra (nằm ở mẫu số)',
          },
          {
            label: 'Công thức Xác suất toàn phần',
            latex: '$P(B) = P(A)\\cdot P(B|A) + P(\\bar{A})\\cdot P(B|\\bar{A})$',
            note: 'Tổng tích các nhánh dẫn tới kết quả $B$ trên sơ đồ cây',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c6-l1-d1',
            typeName: 'Dạng 1: Tính $P(A|B)$ từ bảng số liệu 2 chiều hoặc thu hẹp không gian mẫu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc kỹ mệnh đề "biết rằng..." để xác định biến cố điều kiện $B$.',
              'Đếm $n(B)$ làm mẫu số và đếm $n(A \\cap B)$ làm tử số.',
            ],
            examplePromptMd: 'Một lớp có $40$ học sinh, trong đó có $24$ nữ. Có $18$ học sinh giỏi, gồm $12$ nữ và $6$ nam. Chọn ngẫu nhiên $1$ học sinh, biết bạn đó là nữ, tính xác suất bạn đó là học sinh giỏi.',
            exampleSolutionMd:
              'Thu hẹp không gian mẫu về nhóm nữ: $n(\\text{Nữ}) = 24$, trong đó nữ giỏi $n(\\text{Giỏi} \\cap \\text{Nữ}) = 12$.\n$P(\\text{Giỏi}|\\text{Nữ}) = \\frac{12}{24} = \\mathbf{0{,}5}$.',
            practiceItems: [
              {
                id: 'g12-toan-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Gieo một con xúc xắc cân đối. Biết kết quả ra số chẵn, tính xác suất xuất hiện mặt $6$ chấm (làm tròn 2 chữ số thập phân).',
                hintMd: 'Không gian mẫu thu hẹp $B = \\{2; 4; 6\\}$ có $3$ phần tử.',
                expectedAnswer: '0.33',
                solutionMd: '$P(6|\\text{Chẵn}) = \\frac{1}{3} \\approx \\mathbf{0{,}33}$.',
              },
              {
                id: 'g12-toan-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $P(A) = 0{,}6$, $P(B) = 0{,}5$ và $P(A \\cap B) = 0{,}3$. Tính $P(A|B)$.',
                hintMd: 'Áp công thức $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$.',
                expectedAnswer: '0.6',
                solutionMd: '$P(A|B) = \\frac{0{,}3}{0{,}5} = \\mathbf{0{,}6}$ (đồng thời thấy $A, B$ độc lập!).',
              },
            ],
          },
          {
            id: 'g12-toan-c6-l1-d2',
            typeName: 'Dạng 2: Sơ đồ cây 2 tầng & Tính Xác suất toàn phần $P(B)$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tầng 1: chia trường hợp gốc $A$ và $\\bar{A}$ (tổng xác suất $= 1$).',
              'Tầng 2: gắn xác suất có điều kiện dẫn đến $B$, rồi nhân dọc từng nhánh và cộng lại.',
            ],
            examplePromptMd: 'Một nhà máy có 2 phân xưởng: Phân xưởng I làm $60\\%$ sản lượng (tỉ lệ phế phẩm $2\\%$); Phân xưởng II làm $40\\%$ sản lượng (tỉ lệ phế phẩm $5\\%$). Chọn ngẫu nhiên $1$ sản phẩm, tính xác suất nó là phế phẩm.',
            exampleSolutionMd:
              '$P(H) = 0{,}6 \\cdot 0{,}02 + 0{,}4 \\cdot 0{,}05 = 0{,}012 + 0{,}02 = \\mathbf{0{,}032}$ (tức $3{,}2\\%$).',
            practiceItems: [
              {
                id: 'g12-toan-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hộp I có $3$ bi đỏ, $2$ bi xanh. Hộp II có $1$ bi đỏ, $4$ bi xanh. Chọn ngẫu nhiên $1$ hộp (xác suất bằng nhau) rồi lấy $1$ bi. Tính xác suất lấy được bi đỏ.',
                hintMd: '$P(\\text{Đỏ}) = 0{,}5 \\cdot \\frac{3}{5} + 0{,}5 \\cdot \\frac{1}{5}$.',
                expectedAnswer: '0.4',
                solutionMd: '$P(\\text{Đỏ}) = 0{,}5(0{,}6 + 0{,}2) = \\mathbf{0{,}4}$.',
              },
              {
                id: 'g12-toan-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một xạ thủ bắn 2 phát đạn: xác suất trúng phát 1 là $0{,}8$. Nếu phát 1 trúng thì xác suất trúng phát 2 là $0{,}9$; nếu phát 1 trượt thì xác suất trúng phát 2 là $0{,}5$. Tính xác suất phát 2 trúng.',
                hintMd: 'Dùng xác suất toàn phần: $0{,}8 \\cdot 0{,}9 + 0{,}2 \\cdot 0{,}5$.',
                expectedAnswer: '0.82',
                solutionMd: '$P(A_2) = 0{,}8 \\cdot 0{,}9 + 0{,}2 \\cdot 0{,}5 = 0{,}72 + 0{,}10 = \\mathbf{0{,}82}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c6-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Rút không hoàn lại 2 lượt bằng sơ đồ cây',
            level: 'NANG_CAO',
            methodSteps: [
              'Xét 2 trường hợp kết quả lượt 1 ($A_1$ hoặc $\\bar{A}_1$).',
              'Cập nhật số lượng bóng/thẻ còn lại cho lượt 2 rồi cộng hai nhánh.',
            ],
            examplePromptMd: 'Một hộp có $4$ bi trắng và $6$ bi đen. Lấy lần lượt không hoàn lại $2$ bi. Tính xác suất bi thứ hai là bi trắng.',
            exampleSolutionMd:
              '$P(T_2) = P(T_1)P(T_2|T_1) + P(D_1)P(T_2|D_1) = \\frac{4}{10}\\cdot\\frac{3}{9} + \\frac{6}{10}\\cdot\\frac{4}{9} = \\frac{12 + 24}{90} = \\frac{36}{90} = \\mathbf{0{,}4}$.',
            practiceItems: [
              {
                id: 'g12-toan-c6-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Túi có $5$ phiếu trúng thưởng và $15$ phiếu trượt. An rút trước $1$ phiếu không hoàn lại, sau đó Bình rút $1$ phiếu. Xác suất Bình rút trúng thưởng bằng bao nhiêu?',
                hintMd: 'Bất biến rút thăm: xác suất người thứ 2 luôn bằng người thứ 1 $= 5/20$.',
                expectedAnswer: '0.25',
                solutionMd: '$P(B) = \\frac{5}{20}\\cdot\\frac{4}{19} + \\frac{15}{20}\\cdot\\frac{5}{19} = \\frac{95}{380} = \\mathbf{0{,}25}$.',
              },
              {
                id: 'g12-toan-c6-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Hộp I có $2$ bi đỏ, $3$ bi xanh; Hộp II có $4$ bi đỏ, $1$ bi xanh. Chuyển ngẫu nhiên $1$ bi từ Hộp I sang Hộp II, rồi rút $1$ bi từ Hộp II. Tính xác suất bi rút ra ở Hộp II màu đỏ (làm tròn 2 chữ số thập phân).',
                hintMd: 'Nếu chuyển đỏ ($2/5$) thì Hộp II có $5$ đỏ/$6$ bi; nếu chuyển xanh ($3/5$) thì Hộp II có $4$ đỏ/$6$ bi.',
                expectedAnswer: '0.73',
                solutionMd: '$P = \\frac{2}{5}\\cdot\\frac{5}{6} + \\frac{3}{5}\\cdot\\frac{4}{6} = \\frac{10+12}{30} = \\frac{22}{30} \\approx \\mathbf{0{,}73}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÂY 2 TẦNG 30s',
          title: 'Sơ đồ cây 2 nhánh chống nhầm lẫn hoàn toàn câu hỏi Đúng/Sai THPT 2027',
          standardTime: '3 phút',
          proTime: '40 giây',
          standardMd: 'Đặt ký hiệu $A, B, \\bar{A}, \\bar{B}$ dài dòng dễ lộn ngược $P(A|B)$ với $P(B|A)$.',
          proMd: 'Vẽ nhanh **cây 2 tầng** bên lề giấy nháp: đi **dọc nhánh thì NHÂN**, gộp **các nhánh cùng đích thì CỘNG**! Kiểm tra ngay tổng 2 nhánh cùng gốc phải luôn bằng $1$.',
          traps: [
            'Bẫy kinh điển: nhầm $P(A|B)$ (biết $B$ tìm $A$) với $P(B|A)$ (biết $A$ tìm $B$) — hai số này thường khác nhau hoàn toàn!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c6-l1-qc1',
            questionMd: 'Cho hai biến cố $A, B$ với $P(B) > 0$. Khẳng định nào sau đây ĐÚNG?',
            options: [
              '$P(A|B) = \\frac{P(A\\cap B)}{P(A)}$',
              '$P(A\\cap B) = P(B)\\cdot P(A|B)$',
              '$P(A|B) = P(B|A)$ luôn đúng',
              '$P(A|B) + P(B|A) = 1$',
            ],
            correctIdx: 1,
            explainMd: 'Theo công thức nhân xác suất, $P(A \\cap B) = P(B)\\cdot P(A|B)$.',
          },
        ],
      },
      {
        id: 'g12-toan-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Công thức Bayes & Ứng dụng Y khoa – Kiểm định chất lượng THPT 2027',
        titleCtst: 'Công thức xác suất toàn phần và công thức Bayes',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Công thức Bayes (lật ngược nhánh cây):** $P(A|B) = \\frac{P(A)\\cdot P(B|A)}{P(A)\\cdot P(B|A) + P(\\bar{A})\\cdot P(B|\\bar{A})}$.',
          '**Tư duy "Nhánh thuận / Tổng nhánh":** Tử số là tích của đúng nhánh mục tiêu; mẫu số là xác suất toàn phần $P(B)$.',
          '**Trọng tâm Trả lời ngắn & Đúng/Sai THPT 2027:** Xét nghiệm bệnh (độ nhạy, dương tính giả), lọc email spam, truy nguồn phế phẩm giữa 2–3 nhà máy.',
        ],
        formulas: [
          {
            label: 'Công thức Bayes kinh điển',
            latex: '$P(A|B) = \\frac{P(A)\\cdot P(B|A)}{P(B)} = \\frac{P(A)\\cdot P(B|A)}{P(A)\\cdot P(B|A) + P(\\bar{A})\\cdot P(B|\\bar{A})}$',
            note: 'Biết kết quả $B$ ở tầng 2, tính ngược xác suất nguyên nhân $A$ ở tầng 1!',
          },
          {
            label: 'Dạng bảng 10.000 người (Siêu trực quan)',
            latex: '$P(\\text{Bệnh}|+) = \\frac{\\text{Dương tính thật}}{\\text{Dương tính thật} + \\text{Dương tính giả}}$',
            note: 'Quy về số người cụ thể không bao giờ sai dấu phẩy thập phân',
          },
        ],
        problemTypes: [
          {
            id: 'g12-toan-c6-l2-d1',
            typeName: 'Dạng 1: Bài toán Y khoa – Xét nghiệm nhanh (Độ nhạy & Dương tính giả)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tách 2 nhánh: Bệnh ($p$) $\\to$ Dương tính ($\\text{độ nhạy}$); Không bệnh ($1-p$) $\\to$ Dương tính giả.',
              'Lấy nhánh **Bệnh & Dương tính** chia cho **Tổng dương tính**.',
            ],
            examplePromptMd: 'Tỉ lệ mắc bệnh $X$ trong cộng đồng là $1\\%$. Bộ test cho kết quả dương tính đúng $95\\%$ ở người bệnh và dương tính giả $5\\%$ ở người khỏe. Một người test dương tính, tính xác suất người đó thực sự mắc bệnh (làm tròn 2 chữ số thập phân).',
            exampleSolutionMd:
              'Nhánh bệnh & dương tính: $0{,}01 \\cdot 0{,}95 = 0{,}0095$.\nNhánh khỏe & dương tính giả: $0{,}99 \\cdot 0{,}05 = 0{,}0495$.\n$P(\\text{Bệnh}|+) = \\frac{0{,}0095}{0{,}0095 + 0{,}0495} = \\frac{95}{590} \\approx \\mathbf{0{,}16}$ (chỉ khoảng $16\\%$!).',
            practiceItems: [
              {
                id: 'g12-toan-c6-l2-d1-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tỉ lệ bệnh là $2\\%$. Test có độ nhạy $90\\%$ (bệnh $\\to +$) và dương tính giả $10\\%$ (khỏe $\\to +$). Nếu một người test ra dương tính, xác suất người đó thực sự mắc bệnh là bao nhiêu (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Tử $= 0{,}02 \\cdot 0{,}90 = 0{,}018$; Mẫu $= 0{,}018 + 0{,}98 \\cdot 0{,}10 = 0{,}116$.',
                expectedAnswer: '0.16',
                solutionMd: '$P = \\frac{0{,}018}{0{,}018 + 0{,}098} = \\frac{18}{116} \\approx \\mathbf{0{,}16}$.',
              },
              {
                id: 'g12-toan-c6-l2-d1-p2',
                level: 'NANG_CAO',
                promptMd: 'Với dữ kiện bài trên (bệnh $2\\%$, độ nhạy $90\\%$, độ đặc hiệu $90\\%$), nếu một người test ra **âm tính**, xác suất người đó thực sự khỏe mạnh là bao nhiêu phần trăm (làm tròn 1 chữ số thập phân)?',
                hintMd: 'Âm tính thật: $0{,}98 \\cdot 0{,}90 = 0{,}882$; Âm tính giả: $0{,}02 \\cdot 0{,}10 = 0{,}002$.',
                expectedAnswer: '99.8',
                solutionMd: '$P(\\text{Khỏe}|-) = \\frac{0{,}882}{0{,}882 + 0{,}002} = \\frac{882}{884} \\approx 0{,}9977 = \\mathbf{99{,}8\\%}$.',
              },
            ],
          },
          {
            id: 'g12-toan-c6-l2-d2',
            typeName: 'Dạng 2: Bayes truy nguồn phế phẩm / Bộ lọc Email Spam (2–3 nguồn)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính xác suất toàn phần sản phẩm lỗi (hoặc bị gắn nhãn Spam) từ tất cả các nguồn.',
              'Chia nhánh nguồn cần hỏi cho tổng xác suất toàn phần.',
            ],
            examplePromptMd: 'Phân xưởng I sản xuất $60\\%$ hàng (lỗi $2\\%$); Phân xưởng II sản xuất $40\\%$ hàng (lỗi $5\\%$). Lấy ngẫu nhiên $1$ sản phẩm thấy bị lỗi. Tính xác suất sản phẩm đó do Phân xưởng II làm.',
            exampleSolutionMd:
              '$P(II|\\text{Lỗi}) = \\frac{0{,}4 \\cdot 0{,}05}{0{,}6 \\cdot 0{,}02 + 0{,}4 \\cdot 0{,}05} = \\frac{0{,}02}{0{,}032} = \\mathbf{0{,}625}$.',
            practiceItems: [
              {
                id: 'g12-toan-c6-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong hộp thư có $30\\%$ thư rác. Từ khóa "Khuyến mãi" xuất hiện trong $80\\%$ thư rác và $10\\%$ thư thường. Nếu $1$ email chứa từ "Khuyến mãi", xác suất nó là thư rác là bao nhiêu (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Tử $= 0{,}3 \\cdot 0{,}8 = 0{,}24$; Mẫu $= 0{,}24 + 0{,}7 \\cdot 0{,}1 = 0{,}31$.',
                expectedAnswer: '0.77',
                solutionMd: '$P(\\text{Rác}|\\text{KM}) = \\frac{0{,}24}{0{,}31} \\approx \\mathbf{0{,}77}$.',
              },
              {
                id: 'g12-toan-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Ba máy A, B, C sản xuất tương ứng $50\\%,\\; 30\\%,\\; 20\\%$ sản phẩm với tỉ lệ lỗi lần lượt $1\\%,\\; 2\\%,\\; 4\\%$. Chọn được $1$ sản phẩm lỗi, tính xác suất nó do máy C sản xuất (làm tròn 2 chữ số thập phân).',
                hintMd: 'Tử $= 0{,}2 \\cdot 0{,}04 = 0{,}008$; Mẫu $= 0{,}5(0{,}01) + 0{,}3(0{,}02) + 0{,}2(0{,}04) = 0{,}019$.',
                expectedAnswer: '0.42',
                solutionMd: '$P(C|\\text{Lỗi}) = \\frac{0{,}008}{0{,}005 + 0{,}006 + 0{,}008} = \\frac{8}{19} \\approx \\mathbf{0{,}42}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY 10.000 NGƯỜI',
          title: 'Đổi xác suất sang bảng 10.000 người xử lý Bayes không bao giờ sai',
          standardTime: '3 phút',
          proTime: '40 giây',
          standardMd: 'Nhân nhiều số thập phân $0{,}0095 / (0{,}0095 + 0{,}0495)$ dễ thừa/thiếu số $0$ sau dấu phẩy.',
          proMd: 'Giả sử dân số có **$10\\,000$ người**: $1\\%$ bệnh $= 100$ người ($95$ dương tính), $99\\%$ khỏe $= 9\\,900$ người ($5\\%$ dương tính giả $= 495$). Lấy ngay $\\frac{95}{95 + 495}$ — trực quan 100%!',
          traps: [
            'Bẫy đề cho **độ đặc hiệu** (khỏe $\\to$ âm tính $= 95\\%$) thì dương tính giả phải lấy $100\\% - 95\\% = 5\\%$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-toan-c6-l2-qc1',
            questionMd: 'Bản chất của công thức Bayes $P(A|B) = \\frac{P(A)P(B|A)}{P(B)}$ dùng để tính:',
            options: [
              'Xác suất nguyên nhân $A$ sau khi đã quan sát thấy kết quả $B$',
              'Xác suất hai biến cố độc lập cùng xảy ra',
              'Xác suất biến cố $B$ không phụ thuộc vào $A$',
              'Số phần tử của không gian mẫu $\\Omega$',
            ],
            correctIdx: 0,
            explainMd: 'Bayes cập nhật xác suất hậu nghiệm của nguyên nhân $A$ khi biết bằng chứng/kết quả $B$ đã xảy ra.',
          },
        ],
      },
    ],
  },
]
