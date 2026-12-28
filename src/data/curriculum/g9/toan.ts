import type { CurriculumChapter } from '@/types/curriculum'

export const G9_TOAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g9-toan-c1',
    grade: 9,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Phương trình và Hệ hai phương trình bậc nhất hai ẩn',
    titleCtst: 'Phương trình và Hệ phương trình bậc nhất hai ẩn',
    ctstRef: 'Chương 1 · CTST Toán 9 Tập 1',
    lessons: [
      {
        id: 'g9-toan-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Giải hệ hai phương trình bậc nhất hai ẩn (Thế & Cộng đại số)',
        titleCtst: 'Giải hệ hai phương trình bậc nhất hai ẩn',
        estimatedMinutes: 5,
        summaryBullets: [
          'Hệ PT bậc nhất hai ẩn có dạng $\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$; nghiệm là cặp số $(x_0; y_0)$ thỏa đồng thời cả hai phương trình.',
          'Hai phương pháp chuẩn: **Thế** (khi có hệ số $\\pm 1$) và **Cộng đại số** (nhân hệ số để triệt tiêu một ẩn).',
          'Với hệ chứa phân thức, căn thức hoặc trị tuyệt đối: **đặt ẩn phụ** kèm điều kiện chặt để đưa về hệ bậc nhất.',
        ],
        formulas: [
          {
            label: 'Hệ bậc nhất hai ẩn',
            latex: '$\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$',
            note: 'Nghiệm duy nhất khi $\\frac{a}{a\'} \\neq \\frac{b}{b\'}$',
          },
          {
            label: 'Kiểm tra nhanh bằng Casio',
            latex: '$\\text{MENU } 9 \\to 1 \\to 2$',
            note: 'Dùng Casio 580VNX bấm nghiệm đối chiếu sau khi trình bày tự luận',
          },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c1-l1-d1',
            typeName: 'Dạng 1: Giải hệ phương trình bằng phương pháp thế / cộng đại số',
            level: 'THONG_HIEU',
            methodSteps: [
              'Quan sát hệ số: nếu hai hệ số của một ẩn đối nhau/bằng nhau thì cộng/trừ vế theo vế ngay.',
              'Tìm một ẩn, thế ngược lại tìm ẩn còn lại và kết luận nghiệm dạng cặp $(x; y)$.',
            ],
            examplePromptMd: 'Giải hệ phương trình: $\\begin{cases} 2x + y = 5 \\\\ 3x - y = 5 \\end{cases}$.',
            exampleSolutionMd:
              'Cộng vế theo vế hai phương trình: $(2x + 3x) + (y - y) = 5 + 5 \\Leftrightarrow 5x = 10 \\Leftrightarrow x = 2$.\nThế $x = 2$ vào phương trình đầu: $2\\cdot 2 + y = 5 \\Leftrightarrow y = 1$.\nVậy hệ có nghiệm duy nhất $(x; y) = \\mathbf{(2; 1)}$.',
            practiceItems: [
              {
                id: 'g9-toan-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Giải hệ $\\begin{cases} x + 2y = 7 \\\\ x - y = 1 \\end{cases}$ rồi tính tổng $x + y$.',
                hintMd: 'Trừ phương trình trên cho phương trình dưới để khử $x$: $3y = 6$.',
                expectedAnswer: '5',
                solutionMd: 'Trừ hai PT: $3y = 6 \\Rightarrow y = 2$. Thay vào PT (2): $x = 1 + 2 = 3$. Vậy $x + y = \\mathbf{5}$.',
              },
              {
                id: 'g9-toan-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải hệ $\\begin{cases} 3x + 2y = 12 \\\\ 2x - 3y = -5 \\end{cases}$ rồi tính tích $x \\cdot y$.',
                hintMd: 'Nhân PT (1) với $3$, PT (2) với $2$ để hệ số của $y$ là $+6$ và $-6$.',
                expectedAnswer: '6',
                solutionMd:
                  'Hệ $\\Leftrightarrow \\begin{cases} 9x + 6y = 36 \\\\ 4x - 6y = -10 \\end{cases} \\Rightarrow 13x = 26 \\Rightarrow x = 2$.\nThế vào PT (1): $6 + 2y = 12 \\Rightarrow y = 3$. Vậy $x\\cdot y = \\mathbf{6}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c1-l1-d2',
            typeName: 'Dạng 2: Giải hệ quy về bậc nhất bằng phương pháp đặt ẩn phụ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt ĐKXĐ (mẫu $\\neq 0$, trong căn $\\ge 0$), rồi đặt ẩn phụ $u, v$ cho cụm biểu thức lặp lại.',
              'Giải hệ theo $u, v$, suy ngược lại $x, y$ và đối chiếu ĐKXĐ.',
            ],
            examplePromptMd: 'Giải hệ phương trình: $\\begin{cases} \\frac{1}{x} + \\frac{1}{y} = \\frac{5}{6} \\\\ \\frac{2}{x} - \\frac{1}{y} = \\frac{2}{3} \\end{cases}$.',
            exampleSolutionMd:
              'ĐKXĐ: $x \\neq 0, y \\neq 0$. Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$.\nHệ trở thành $\\begin{cases} u + v = \\frac{5}{6} \\\\ 2u - v = \\frac{2}{3} \\end{cases} \\Rightarrow 3u = \\frac{9}{6} = \\frac{3}{2} \\Rightarrow u = \\frac{1}{2}$; $v = \\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3}$.\nSuy ra $x = 2, y = 3$ (thỏa ĐK). Vậy nghiệm là $\\mathbf{(2; 3)}$.',
            practiceItems: [
              {
                id: 'g9-toan-c1-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Giải hệ $\\begin{cases} \\frac{2}{x-1} + \\frac{1}{y+2} = 3 \\\\ \\frac{1}{x-1} - \\frac{1}{y+2} = 0 \\end{cases}$ và tính $x - y$.',
                hintMd: 'Đặt $u = \\frac{1}{x-1}, v = \\frac{1}{y+2}$, cộng hai phương trình được $3u = 3$.',
                expectedAnswer: '3',
                solutionMd: 'Cộng 2 PT: $3u = 3 \\Rightarrow u = 1 \\Rightarrow v = 1$. Do đó $x - 1 = 1 \\Rightarrow x = 2$; $y + 2 = 1 \\Rightarrow y = -1$. Vậy $x - y = 2 - (-1) = \\mathbf{3}$.',
              },
              {
                id: 'g9-toan-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải hệ $\\begin{cases} 2|x| + \\sqrt{y} = 7 \\\\ |x| - \\sqrt{y} = -1 \\end{cases}$ ($y \\ge 0$). Tìm giá trị của $y$.',
                hintMd: 'Cộng hai phương trình theo vế để khử $\\sqrt{y}$, tìm $|x|$ rồi thế tìm $\\sqrt{y}$.',
                expectedAnswer: '9',
                solutionMd: 'Cộng hai PT: $3|x| = 6 \\Rightarrow |x| = 2 \\Rightarrow x = \\pm 2$. Thế vào PT (2): $\\sqrt{y} = 2 + 1 = 3 \\Rightarrow y = \\mathbf{9}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c1-l1-d3',
            typeName: 'Dạng 3: Tìm tham số m để hệ có nghiệm thỏa điều kiện nguyên / hệ thức',
            level: 'NANG_CAO',
            methodSteps: [
              'Giải hệ tìm nghiệm $(x; y)$ theo tham số $m$ (chú ý điều kiện mẫu khác $0$ để có nghiệm duy nhất).',
              'Thế $x, y$ vào điều kiện đề bài (biểu thức đại số hoặc điều kiện ước số nguyên) để tìm $m$.',
            ],
            examplePromptMd: 'Tìm $m \\in \\mathbb{Z}$ để hệ $\\begin{cases} mx + y = 2 \\\\ x + my = 2 \\end{cases}$ có nghiệm duy nhất $(x; y)$ đều là số nguyên.',
            exampleSolutionMd:
              'Điều kiện nghiệm duy nhất: $m^2 \\neq 1 \\Leftrightarrow m \\neq \\pm 1$.\nTrừ hai PT: $(m-1)(x-y) = 0 \\Rightarrow x = y$. Thế vào PT đầu: $(m+1)x = 2 \\Rightarrow x = y = \\frac{2}{m+1}$.\nĐể $x, y \\in \\mathbb{Z}$ thì $m + 1 \\in \\text{Ư}(2) = \\{\\pm 1; \\pm 2\\} \\Rightarrow m \\in \\{-3; -2; 0; 1\\}$. Đối chiếu $m \\neq \\pm 1$ nhận $m \\in \\mathbf{\\{-3; -2; 0\\}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c1-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho hệ $\\begin{cases} x + y = m + 1 \\\\ 2x - y = 2m - 4 \\end{cases}$. Tìm giá trị dương của $m$ để $x^2 + y^2 = 13$.',
                hintMd: 'Cộng hai PT được $3x = 3m - 3 \\Rightarrow x = m - 1$, suy ra $y = 2$.',
                expectedAnswer: '4',
                solutionMd: 'Ta có $x = m - 1$ và $y = (m+1) - (m-1) = 2$.\n$x^2 + y^2 = 13 \\Leftrightarrow (m-1)^2 + 4 = 13 \\Leftrightarrow (m-1)^2 = 9 \\Rightarrow m = 4$ hoặc $m = -2$. Giá trị dương là $\\mathbf{4}$.',
              },
              {
                id: 'g9-toan-c1-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm số nguyên $m$ lớn nhất để hệ $\\begin{cases} mx - y = 2 \\\\ x + y = 4 \\end{cases}$ có nghiệm duy nhất $(x; y)$ nguyên.',
                hintMd: 'Cộng hai PT được $(m+1)x = 6 \\Rightarrow x = \\frac{6}{m+1}$ nguyên khi $m+1 \\in \\text{Ư}(6)$.',
                expectedAnswer: '5',
                solutionMd: 'Điều kiện nghiệm duy nhất: $m \\neq -1$. $x = \\frac{6}{m+1}, y = 4 - x$. Để $x, y \\in \\mathbb{Z}$ thì $m+1$ là ước của $6$. Giá trị lớn nhất của $m+1$ là $6 \\Rightarrow m = \\mathbf{5}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CASIO CHECK 10 GIÂY',
          title: 'Trình bày tự luận 4 dòng + Bấm Casio 580VNX kiểm chứng 100%',
          standardTime: '3 phút',
          proTime: '45 giây',
          standardMd: 'Giải tay xong dễ sai dấu ở phép trừ vế theo vế hoặc quy đồng mẫu âm.',
          proMd: 'Luôn chuyển về dạng chuẩn $ax + by = c$, bấm `MENU 9 → 1 → 2` trên Casio 580VNX để biết trước đáp số chính xác, sau đó viết 3–4 bước biến đổi tương đương sạch đẹp.',
          traps: [
            'Quên đặt ĐKXĐ khi gặp hệ chứa ẩn ở mẫu hoặc căn bậc hai.',
            'Viết sai dấu ngoặc khi trừ phương trình trên cho phương trình dưới: $-(-y) = +y$.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c1-l1-q1',
            questionMd: 'Cặp số $(2; -1)$ là nghiệm của hệ phương trình nào sau đây?',
            options: [
              '$\\begin{cases} x + y = 1 \\\\ 2x - y = 5 \\end{cases}$',
              '$\\begin{cases} x - y = 1 \\\\ x + 2y = 0 \\end{cases}$',
              '$\\begin{cases} 2x + y = 5 \\\\ x - y = 3 \\end{cases}$',
              '$\\begin{cases} x + y = 3 \\\\ 2x + y = 3 \\end{cases}$',
            ],
            correctIdx: 0,
            explainMd: 'Thay $x = 2, y = -1$ vào phương án A: $2 + (-1) = 1$ và $2(2) - (-1) = 5$ (đúng cả hai PT).',
          },
          {
            id: 'g9-toan-c1-l1-q2',
            questionMd: 'Hệ phương trình $\\begin{cases} 2x - y = 3 \\\\ 4x - 2y = 5 \\end{cases}$ có bao nhiêu nghiệm?',
            options: ['Vô nghiệm', '1 nghiệm duy nhất', '2 nghiệm', 'Vô số nghiệm'],
            correctIdx: 0,
            explainMd: 'Ta có $\\frac{2}{4} = \\frac{-1}{-2} \\neq \\frac{3}{5}$ nên hai đường thẳng song song, hệ vô nghiệm.',
          },
        ],
      },
      {
        id: 'g9-toan-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Giải bài toán bằng cách lập hệ phương trình (Bài 6 TS10 TP.HCM)',
        titleCtst: 'Giải bài toán bằng cách lập hệ hai phương trình bậc nhất hai ẩn',
        estimatedMinutes: 6,
        summaryBullets: [
          'Đây là trọng điểm **Bài 6 (1,0 điểm)** trong đề Tuyển sinh lớp 10 TP.HCM: giảm giá khuyến mãi, năng suất, chuyển động.',
          'Barem Sở GD-ĐT TP.HCM chấm chặt **4 bước**: (1) Gọi 2 ẩn + đơn vị + ĐK chặt → (2) Lập hệ PT từ câu chữ đề bài → (3) Giải hệ → (4) So ĐK & Kết luận đầy đủ đơn vị.',
          'Công thức giảm giá $p\\%$: nhân với $\\left(1 - \\frac{p}{100}\\right)$; tăng/vượt mức $p\\%$: nhân với $\\left(1 + \\frac{p}{100}\\right)$.',
        ],
        formulas: [
          { label: 'Giảm giá p%', latex: '$\\text{Giá mới} = \\text{Giá cũ}\\left(1 - \\frac{p}{100}\\right)$', note: 'VD: Giảm 15% → nhân $0{,}85$' },
          { label: 'Làm chung 1 ngày', latex: '$\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{T_{\\text{chung}}}$', note: '$x, y > T_{\\text{chung}}$' },
          { label: 'Canô xuôi – ngược dòng', latex: '$v_{\\text{xuôi}} = v_{\\text{thực}} + v_{\\text{nước}},\\; v_{\\text{ngược}} = v_{\\text{thực}} - v_{\\text{nước}}$', note: '$v_{\\text{thực}} > v_{\\text{nước}} > 0$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c1-l2-d1',
            typeName: 'Dạng 1 (Bài 6 TS10): Bài toán giảm giá, mua sắm & doanh thu vé',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gọi $x, y$ là giá niêm yết hoặc số lượng từng loại (kèm điều kiện $0 < x, y < \\text{Tổng}$ hoặc $x, y \\in \\mathbb{N}^*$).',
              'Lập PT (1) từ tổng ban đầu và PT (2) từ tổng tiền sau giảm giá / doanh thu.',
            ],
            examplePromptMd:
              'Tổng giá niêm yết $1$ bộ SGK và $1$ sổ tay là $120\\,000$đ. Khi SGK giảm $10\\%$, sổ tay giảm $20\\%$ thì tổng tiền còn $104\\,000$đ. Tính giá niêm yết mỗi loại.',
            exampleSolutionMd:
              'Gọi giá niêm yết SGK là $x$, sổ tay là $y$ (đồng; $0 < x, y < 120\\,000$).\nTa có hệ: $\\begin{cases} x + y = 120\\,000 \\\\ 0{,}9x + 0{,}8y = 104\\,000 \\end{cases} \\Leftrightarrow \\begin{cases} x = 80\\,000 \\\\ y = 40\\,000 \\end{cases}$ (nhận).\nVậy SGK giá **$80\\,000$đ**, sổ tay giá **$40\\,000$đ**.',
            practiceItems: [
              {
                id: 'g9-toan-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một rạp chiếu phim bán $200$ vé gồm vé người lớn ($90\\,000$đ) và vé học sinh ($60\\,000$đ), thu $15\\,600\\,000$đ. Hỏi có bao nhiêu vé học sinh?',
                hintMd: 'Lập hệ $x + y = 200$ và $90x + 60y = 15\\,600$ (với $y$ là số vé học sinh).',
                expectedAnswer: '80',
                solutionMd: 'Giải hệ $\\begin{cases} x + y = 200 \\\\ 90x + 60y = 15\\,600 \\end{cases} \\Rightarrow x = 120, y = 80$. Vậy có **$80$ vé học sinh**.',
              },
              {
                id: 'g9-toan-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tổng giá niêm yết hai mặt hàng A và B là $500$ nghìn đồng. Giảm $20\\%$ cho A và $10\\%$ cho B thì tổng tiền còn $420$ nghìn đồng. Giá niêm yết mặt hàng A (nghìn đồng) là bao nhiêu?',
                hintMd: 'Hệ: $x + y = 500$ và $0{,}8x + 0{,}9y = 420$.',
                expectedAnswer: '300',
                solutionMd: 'Từ $y = 500 - x$, thế vào PT (2): $0{,}8x + 0{,}9(500 - x) = 420 \\Leftrightarrow 450 - 0{,}1x = 420 \\Rightarrow x = \\mathbf{300}$ (nghìn đồng).',
              },
            ],
          },
          {
            id: 'g9-toan-c1-l2-d2',
            typeName: 'Dạng 2: Bài toán năng suất — Làm chung, làm riêng & Vượt kế hoạch',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bài làm chung: đặt ẩn phụ $u = \\frac{1}{x}, v = \\frac{1}{y}$ là phần công việc làm trong $1$ đơn vị thời gian.',
              'Bài vượt kế hoạch: lập PT tổng sản phẩm kế hoạch và PT phần sản phẩm tăng thêm (dễ tính hơn).',
            ],
            examplePromptMd:
              'Hai đội công nhân cùng sửa đoạn đường trong $6$ ngày thì xong. Nếu đội 1 làm $3$ ngày rồi đội 2 làm $4$ ngày thì xong $\\frac{7}{12}$ công việc. Hỏi mỗi đội làm riêng mất bao lâu?',
            exampleSolutionMd:
              'Gọi thời gian làm riêng của hai đội là $x, y$ (ngày; $x, y > 6$). Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$.\nHệ: $\\begin{cases} u + v = \\frac{1}{6} \\\\ 3u + 4v = \\frac{7}{12} \\end{cases} \\Leftrightarrow \\begin{cases} v = \\frac{1}{12} \\\\ u = \\frac{1}{12} \\end{cases} \\Rightarrow x = y = 12$ (thỏa ĐK).\nVậy mỗi đội làm riêng hết **$12$ ngày**.',
            practiceItems: [
              {
                id: 'g9-toan-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hai vòi nước cùng chảy trong $4$ giờ đầy bể. Mở vòi 1 trong $2$ giờ rồi mở vòi 2 trong $3$ giờ được $\\frac{7}{12}$ bể. Hỏi vòi 1 chảy riêng mấy giờ đầy bể?',
                hintMd: 'Lập hệ $u + v = \\frac{1}{4}$ và $2u + 3v = \\frac{7}{12}$, suy ra $v = \\frac{1}{12}$ rồi tìm $u = \\frac{1}{x}$.',
                expectedAnswer: '6',
                solutionMd: 'Nhân PT (1) với $2$: $2u + 2v = \\frac{1}{2}$. Trừ PT (2) cho PT này: $v = \\frac{7}{12} - \\frac{6}{12} = \\frac{1}{12} \\Rightarrow u = \\frac{1}{4} - \\frac{1}{12} = \\frac{1}{6} \\Rightarrow x = \\mathbf{6}$ giờ.',
              },
              {
                id: 'g9-toan-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai tổ sản xuất theo kế hoạch làm $600$ sản phẩm. Thực tế tổ 1 vượt $10\\%$, tổ 2 vượt $20\\%$ nên làm được $685$ sản phẩm. Kế hoạch tổ 1 phải làm bao nhiêu sản phẩm?',
                hintMd: 'Lập $x + y = 600$ và phương trình phần vượt mức $0{,}1x + 0{,}2y = 85$.',
                expectedAnswer: '350',
                solutionMd: 'Nhân PT phần vượt với $10$: $x + 2y = 850$. Trừ $x + y = 600$ được $y = 250 \\Rightarrow x = \\mathbf{350}$ sản phẩm.',
              },
            ],
          },
          {
            id: 'g9-toan-c1-l2-d3',
            typeName: 'Dạng 3: Bài toán chuyển động ngược chiều & Canô xuôi – ngược dòng',
            level: 'NANG_CAO',
            methodSteps: [
              'Kẻ bảng 3 cột $S - v - t$, đổi toàn bộ thời gian về đơn vị giờ.',
              'Với bài canô, đặt $u = \\frac{1}{v + v_n}, w = \\frac{1}{v - v_n}$ để tránh giải phương trình bậc hai phức tạp.',
            ],
            examplePromptMd:
              'Một canô chạy xuôi dòng $50\\text{ km}$ và ngược dòng $30\\text{ km}$ hết $4$ giờ. Cũng trên sông đó, canô xuôi $25\\text{ km}$ và ngược $45\\text{ km}$ cũng hết $4$ giờ. Tính vận tốc riêng của canô và vận tốc dòng nước.',
            exampleSolutionMd:
              'Đặt $u = \\frac{1}{v_{\\text{xuôi}}}, w = \\frac{1}{v_{\\text{ngược}}}$. Hệ: $\\begin{cases} 50u + 30w = 4 \\\\ 25u + 45w = 4 \\end{cases} \\Leftrightarrow \\begin{cases} u = \\frac{1}{25} \\\\ w = \\frac{1}{15} \\end{cases}$.\nSuy ra $v_{\\text{xuôi}} = 25\\text{ km/h}, v_{\\text{ngược}} = 15\\text{ km/h}$.\nVậy $v_{\\text{canô}} = \\frac{25+15}{2} = \\mathbf{20\\text{ km/h}}$, $v_{\\text{nước}} = \\frac{25-15}{2} = \\mathbf{5\\text{ km/h}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c1-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Một canô xuôi dòng $48\\text{ km}$ và ngược dòng $48\\text{ km}$ hết $5$ giờ; xuôi $72\\text{ km}$ và ngược $32\\text{ km}$ cũng hết $5$ giờ. Tính vận tốc dòng nước (km/h).',
                hintMd: 'Đặt $u = \\frac{1}{v_x}, w = \\frac{1}{v_n}$, giải hệ $48u + 48w = 5$ và $72u + 32w = 5$.',
                expectedAnswer: '4',
                solutionMd: 'Giải hệ được $u = \\frac{1}{24} \\Rightarrow v_x = 24\\text{ km/h}$, $w = \\frac{1}{16} \\Rightarrow v_n = 16\\text{ km/h}$.\nVận tốc dòng nước $= \\frac{24 - 16}{2} = \\mathbf{4}$ km/h.',
              },
              {
                id: 'g9-toan-c1-l2-d3-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hai xe xuất phát cùng lúc đi ngược chiều từ A và B cách nhau $180\\text{ km}$ và gặp nhau sau $2$ giờ. Biết xe A đi nhanh hơn xe B là $10\\text{ km/h}$. Tính vận tốc xe A (km/h).',
                hintMd: 'Tổng vận tốc là $180 : 2 = 90\\text{ km/h}$ và hiệu vận tốc là $10\\text{ km/h}$.',
                expectedAnswer: '50',
                solutionMd: 'Hệ $\\begin{cases} x + y = 90 \\\\ x - y = 10 \\end{cases} \\Rightarrow 2x = 100 \\Rightarrow x = \\mathbf{50}$ km/h.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BAREM TP.HCM',
          title: 'Khung 4 bước chống mất điểm oan Bài 6 Tuyển sinh 10',
          standardTime: '7 phút',
          proTime: '3 phút',
          standardMd: 'Đặt ẩn thiếu điều kiện (ví dụ chỉ ghi $x > 0$ mà quên $x \\in \\mathbb{N}^*$ hoặc $x < \\text{tổng}$) bị trừ ngay $0{,}25$đ.',
          proMd: 'Nhẩm công thức vàng: **Gọi ẩn + ĐV + ĐK chặt → PT1 (cũ) & PT2 (mới) → Bấm Casio chốt số → Kết luận đủ ĐV**. Với bài vượt kế hoạch, viết PT phần vượt ($0{,}1x + 0{,}2y = 85$) gọn hơn nhiều so với $1{,}1x + 1{,}2y = 685$.',
          traps: [
            'Nhầm lẫn giảm $20\\%$ với còn $20\\%$ (phải nhân $0{,}8$, không phải $0{,}2$).',
            'Quên đổi phút sang giờ ở bài chuyển động ($45\\text{ phút} = \\frac{3}{4}\\text{ giờ}$).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c1-l2-q1',
            questionMd: 'Một chiếc áo giá niêm yết $x$ đồng được giảm giá $15\\%$, sau đó lại giảm tiếp $10\\%$ trên giá đã giảm. Giá cuối cùng là:',
            options: ['$0{,}765x$', '$0{,}75x$', '$0{,}25x$', '$0{,}85x$'],
            correctIdx: 0,
            explainMd: 'Giảm liên tiếp phải nhân dồn: $x \\cdot (1 - 0{,}15)\\cdot (1 - 0{,}10) = x \\cdot 0{,}85 \\cdot 0{,}9 = 0{,}765x$ (không phải giảm $25\\%$).',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g9-toan-c2',
    grade: 9,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Phương trình và Bất phương trình bậc nhất một ẩn',
    titleCtst: 'Bất đẳng thức · Bất phương trình bậc nhất một ẩn',
    ctstRef: 'Chương 2 · CTST Toán 9 Tập 1',
    lessons: [
      {
        id: 'g9-toan-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Phương trình quy về phương trình bậc nhất một ẩn (PT tích & Chứa ẩn ở mẫu)',
        titleCtst: 'Phương trình quy về phương trình bậc nhất một ẩn',
        estimatedMinutes: 4,
        summaryBullets: [
          'Phương trình tích $A(x)\\cdot B(x) = 0 \\Leftrightarrow A(x) = 0$ hoặc $B(x) = 0$. Thường đưa về vế phải bằng $0$ rồi phân tích thành nhân tử.',
          'Phương trình chứa ẩn ở mẫu bắt buộc qua 4 bước: **(1) Tìm ĐKXĐ** → **(2) Quy đồng & khử mẫu (dùng dấu $\\Rightarrow$)** → **(3) Giải PT** → **(4) Đối chiếu ĐKXĐ loại nghiệm ngoại lai**.',
        ],
        formulas: [
          { label: 'Phương trình tích', latex: '$A(x)\\cdot B(x) = 0 \\Leftrightarrow \\left[\\begin{array}{l} A(x) = 0 \\\\ B(x) = 0 \\end{array}\\right.$', note: 'Nhóm nhân tử chung hoặc hằng đẳng thức' },
          { label: 'ĐKXĐ phân thức', latex: '$\\frac{A(x)}{B(x)} \\text{ xác định} \\Leftrightarrow B(x) \\neq 0$', note: 'Luôn kiểm tra nghiệm cuối với ĐKXĐ!' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c2-l1-d1',
            typeName: 'Dạng 1: Giải phương trình tích bằng phân tích đa thức thành nhân tử',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chuyển toàn bộ các hạng tử sang vế trái (vế phải $= 0$), đặt nhân tử chung hoặc dùng $A^2 - B^2 = (A-B)(A+B)$.',
              'Giải từng nhân tử bằng $0$ và kết luận tập nghiệm.',
            ],
            examplePromptMd: 'Giải phương trình: $(2x - 6)(x + 5) = 0$.',
            exampleSolutionMd:
              '$(2x - 6)(x + 5) = 0 \\Leftrightarrow 2x - 6 = 0$ hoặc $x + 5 = 0 \\Leftrightarrow x = 3$ hoặc $x = -5$.\nVậy phương trình có hai nghiệm $x = 3$ và $x = -5$.',
            practiceItems: [
              {
                id: 'g9-toan-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm nghiệm thực duy nhất của phương trình $(3x - 9)(x^2 + 4) = 0$.',
                hintMd: 'Lưu ý $x^2 + 4 \\ge 4 > 0$ với mọi $x \\in \\mathbb{R}$ nên vô nghiệm.',
                expectedAnswer: '3',
                solutionMd: 'Vì $x^2 + 4 > 0$ mọi $x$ nên PT $\\Leftrightarrow 3x - 9 = 0 \\Leftrightarrow x = \\mathbf{3}$.',
              },
              {
                id: 'g9-toan-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính tổng các nghiệm của phương trình $x^2 - 4 + (x - 2)(2x + 1) = 0$.',
                hintMd: 'Tách $x^2 - 4 = (x-2)(x+2)$ rồi đặt $(x-2)$ làm nhân tử chung.',
                expectedAnswer: '1',
                solutionMd: 'PT $\\Leftrightarrow (x-2)(x+2+2x+1) = 0 \\Leftrightarrow (x-2)(3x+3)=0 \\Rightarrow x=2$ hoặc $x=-1$. Tổng hai nghiệm là $2 + (-1) = \\mathbf{1}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c2-l1-d2',
            typeName: 'Dạng 2: Giải phương trình chứa ẩn ở mẫu (Nhận diện nghiệm ngoại lai)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân tích các mẫu thành nhân tử, ghi ĐKXĐ cho tất cả các nhân tử khác $0$.',
              'Quy đồng mẫu chung, khử mẫu bằng dấu suy ra ($\\Rightarrow$), giải và loại nghiệm vi phạm ĐKXĐ.',
            ],
            examplePromptMd: 'Giải phương trình: $\\frac{x+2}{x-2} - \\frac{1}{x} = \\frac{2}{x(x-2)}$.',
            exampleSolutionMd:
              'ĐKXĐ: $x \\neq 0$ và $x \\neq 2$.\nQuy đồng khử mẫu: $x(x+2) - (x-2) = 2 \\Leftrightarrow x^2 + x + 2 = 2 \\Leftrightarrow x(x+1) = 0$.\nSuy ra $x = 0$ (loại do ĐKXĐ) hoặc $x = -1$ (nhận). Vậy $x = \\mathbf{-1}$.',
            practiceItems: [
              {
                id: 'g9-toan-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Giải phương trình $\\frac{2}{x-1} + \\frac{1}{x+1} = \\frac{10}{x^2-1}$.',
                hintMd: 'ĐKXĐ $x \\neq \\pm 1$. Mẫu chung là $(x-1)(x+1)$.',
                expectedAnswer: '3',
                solutionMd: 'ĐKXĐ: $x \\neq \\pm 1$. Khử mẫu: $2(x+1) + (x-1) = 10 \\Leftrightarrow 3x + 1 = 10 \\Leftrightarrow x = \\mathbf{3}$ (thỏa ĐKXĐ).',
              },
              {
                id: 'g9-toan-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm nghiệm của phương trình $\\frac{x+1}{x-2} - \\frac{x-1}{x+2} = \\frac{18}{x^2-4}$.',
                hintMd: 'ĐKXĐ $x \\neq \\pm 2$. Cẩn thận dấu trừ trước $(x-1)(x-2)$.',
                expectedAnswer: '3',
                solutionMd: 'Khử mẫu: $(x+1)(x+2) - (x-1)(x-2) = 18 \\Leftrightarrow (x^2+3x+2) - (x^2-3x+2) = 18 \\Leftrightarrow 6x = 18 \\Rightarrow x = \\mathbf{3}$ (nhận).',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHỐNG MẤT ĐIỂM',
          title: 'Quy tắc "ĐKXĐ trước – Dấu ngoặc sau" cho PT chứa mẫu',
          standardTime: '3 phút',
          proTime: '1 phút',
          standardMd: 'Thường quên đóng ngoặc khi phá dấu trừ trước phân thức, dẫn tới sai dấu toàn bài.',
          proMd: 'Luôn đóng ngoặc tử số sau dấu trừ: $-\\frac{x-1}{x+2} \\to -(x-1)(x-2)$ và ghi **nhận / loại** ngay cạnh mỗi nghiệm vừa tìm.',
          traps: [
            'Dùng dấu tương đương ($\\Leftrightarrow$) khi khử mẫu thay vì dấu suy ra ($\\Rightarrow$).',
            'Nhận nhầm nghiệm làm mẫu bằng $0$ vì quên đối chiếu ĐKXĐ.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c2-l1-q1',
            questionMd: 'Điều kiện xác định của phương trình $\\frac{2x}{x-3} + \\frac{1}{x^2-9} = 1$ là:',
            options: ['$x \\neq 3$ và $x \\neq -3$', '$x \\neq 3$', '$x \\neq 9$', '$x \\neq 0$'],
            correctIdx: 0,
            explainMd: 'Mẫu $x^2 - 9 = (x-3)(x+3) \\neq 0 \\Leftrightarrow x \\neq 3$ và $x \\neq -3$.',
          },
        ],
      },
      {
        id: 'g9-toan-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Bất đẳng thức & Bất phương trình bậc nhất một ẩn (Bài 4 TS10 TP.HCM)',
        titleCtst: 'Bất đẳng thức & Bất phương trình bậc nhất một ẩn',
        estimatedMinutes: 5,
        summaryBullets: [
          'Nhân hoặc chia hai vế bất đẳng thức với **số âm** thì phải **đổi chiều** bất đẳng thức.',
          'Ứng dụng trực tiếp vào **Bài 4 TS10 TP.HCM (1,5đ)**: lập biểu thức chi phí theo $x$ (Metro, taxi, nước SAWACO, tiền điện bậc thang) và giải BPT tìm số nguyên nhỏ nhất/lớn nhất.',
          'Bất đẳng thức Cauchy (AM-GM) cho 2 số không âm: $a + b \\ge 2\\sqrt{ab}$, dấu bằng xảy ra khi $a = b$.',
        ],
        formulas: [
          { label: 'BPT bậc nhất', latex: '$ax + b > 0 \\; (a \\neq 0)$', note: 'Chia $a < 0$ nhớ đổi chiều!' },
          { label: 'AM-GM (Cauchy)', latex: '$a + b \\ge 2\\sqrt{ab} \\; (a, b \\ge 0)$', note: 'Dấu "=" khi $a = b$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c2-l2-d1',
            typeName: 'Dạng 1: Giải bất phương trình bậc nhất một ẩn & Tìm nghiệm nguyên',
            level: 'THONG_HIEU',
            methodSteps: [
              'Quy đồng mẫu dương (nếu có mẫu số), chuyển hạng tử chứa $x$ sang trái, hằng số sang phải.',
              'Chia hai vế cho hệ số của $x$ (đổi chiều nếu hệ số âm), rồi lấy số nguyên theo yêu cầu.',
            ],
            examplePromptMd: 'Giải bất phương trình: $3 - 2x \\le 9$.',
            exampleSolutionMd:
              '$3 - 2x \\le 9 \\Leftrightarrow -2x \\le 6 \\Leftrightarrow x \\ge -3$ (chia cho $-2 < 0$ nên đổi chiều $\\le$ thành $\\ge$).',
            practiceItems: [
              {
                id: 'g9-toan-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm nghiệm nguyên nhỏ nhất của bất phương trình $5 - 3x < 2x - 10$.',
                hintMd: 'Chuyển vế được $-5x < -15 \\Leftrightarrow x > 3$.',
                expectedAnswer: '4',
                solutionMd: '$5 - 3x < 2x - 10 \\Leftrightarrow -5x < -15 \\Leftrightarrow x > 3$. Nghiệm nguyên nhỏ nhất là $\\mathbf{4}$.',
              },
              {
                id: 'g9-toan-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm nghiệm nguyên lớn nhất của $\\frac{2x-1}{3} \\le \\frac{x+2}{2}$.',
                hintMd: 'Nhân hai vế với $6 > 0$: $2(2x-1) \\le 3(x+2)$.',
                expectedAnswer: '8',
                solutionMd: '$4x - 2 \\le 3x + 6 \\Leftrightarrow x \\le 8$. Nghiệm nguyên lớn nhất là $\\mathbf{8}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c2-l2-d2',
            typeName: 'Dạng 2 (Bài 4 TS10): Biểu thức thực tế Metro / Taxi / Hóa đơn SAWACO',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc kỹ mốc bậc thang (ví dụ $1\\text{ km}$ đầu, $16\\text{ m}^3$ đầu) để viết đúng biểu thức $T(x)$.',
              'Nếu đề có thuế VAT + phí môi trường (VD $15\\%$), nhân tổng tiền gốc với $1{,}15$ ở bước cuối.',
            ],
            examplePromptMd:
              'Tuyến Metro số 1 bán vé lượt $12\\,000$đ/lượt, vé tháng học sinh $150\\,000$đ. Viết biểu thức tiền đi $x$ lượt và tìm số lượt tối thiểu để vé tháng tiết kiệm hơn.',
            exampleSolutionMd:
              'Biểu thức tiền vé lượt: $A = 12\\,000x$ (đồng, $x \\in \\mathbb{N}^*$).\nĐể vé tháng tiết kiệm hơn: $12\\,000x > 150\\,000 \\Leftrightarrow x > 12{,}5$.\nVì $x \\in \\mathbb{N}^*$ nên cần đi tối thiểu **$13$ lượt/tháng**.',
            practiceItems: [
              {
                id: 'g9-toan-c2-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Taxi điện tính $20\\,000$đ cho $1\\text{ km}$ đầu và $14\\,000$đ mỗi km tiếp theo. Đi $11\\text{ km}$ trả bao nhiêu nghìn đồng?',
                hintMd: 'Công thức $T(x) = 20 + 14(x - 1)$ nghìn đồng.',
                expectedAnswer: '160',
                solutionMd: '$T(11) = 20 + 14(11 - 1) = 20 + 140 = \\mathbf{160}$ (nghìn đồng).',
              },
              {
                id: 'g9-toan-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hóa đơn nước SAWACO tính $6\\,700$đ/$\\text{m}^3$ cho $16\\text{ m}^3$ đầu và $12\\,900$đ/$\\text{m}^3$ cho phần vượt (chưa gồm $15\\%$ thuế & phí). Hộ dùng $20\\text{ m}^3$ phải trả bao nhiêu nghìn đồng (làm tròn 1 chữ số thập phân)?',
                hintMd: 'Tiền gốc $= 16\\cdot 6{,}7 + 4\\cdot 12{,}9$, sau đó nhân thêm $1{,}15$.',
                expectedAnswer: '182.6',
                solutionMd: 'Tiền gốc: $16\\cdot 6{,}7 + 4\\cdot 12{,}9 = 158{,}8$ (nghìn đồng). Sau thuế phí: $158{,}8 \\times 1{,}15 = 182{,}62 \\approx \\mathbf{182{,}6}$ nghìn đồng.',
              },
            ],
          },
          {
            id: 'g9-toan-c2-l2-d3',
            typeName: 'Dạng 3: Bất phương trình điểm số tối ưu & Bất đẳng thức AM-GM',
            level: 'NANG_CAO',
            methodSteps: [
              'Bài điểm số: đặt $x$ là số câu đúng, suy ra số câu sai $= N - x$, lập BPT tổng điểm $\\ge$ mức chuẩn.',
              'Bài GTNN dạng $ax + \\frac{b}{x}$ ($x > 0$): áp dụng AM-GM sao cho $x$ triệt tiêu hoàn toàn.',
            ],
            examplePromptMd:
              'Bài thi $30$ câu trắc nghiệm: đúng $+5$đ, sai/bỏ $-2$đ. Để đạt ít nhất $110$đ cần trả lời đúng tối thiểu bao nhiêu câu?',
            exampleSolutionMd:
              'Gọi số câu đúng là $x$ ($x \\in \\mathbb{N}, x \\le 30$). Số câu sai là $30 - x$.\nTa có $5x - 2(30 - x) \\ge 110 \\Leftrightarrow 7x \\ge 170 \\Leftrightarrow x \\ge 24{,}29$.\nVậy cần đúng ít nhất **$25$ câu**.',
            practiceItems: [
              {
                id: 'g9-toan-c2-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Bài thi $25$ câu: đúng $+4$đ, sai $-1$đ (làm đủ $25$ câu). Cần đúng tối thiểu bao nhiêu câu để đạt ít nhất $80$ điểm?',
                hintMd: 'Giải $4x - (25 - x) \\ge 80$.',
                expectedAnswer: '21',
                solutionMd: '$5x - 25 \\ge 80 \\Leftrightarrow 5x \\ge 105 \\Leftrightarrow x \\ge 21$. Cần đúng ít nhất $\\mathbf{21}$ câu.',
              },
              {
                id: 'g9-toan-c2-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm giá trị nhỏ nhất của biểu thức $A = x + \\frac{9}{x}$ với $x > 0$.',
                hintMd: 'Áp dụng AM-GM cho hai số dương $x$ và $\\frac{9}{x}$.',
                expectedAnswer: '6',
                solutionMd: 'Với $x > 0$, theo AM-GM: $A = x + \\frac{9}{x} \\ge 2\\sqrt{x \\cdot \\frac{9}{x}} = 6$. Dấu "=" xảy ra khi $x = 3$. Vậy $\\min A = \\mathbf{6}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MẸO CHỌN SỐ NGUYÊN',
          title: 'Quy tắc làm tròn LÊN / XUỐNG trong bài toán BPT thực tế',
          standardTime: '4 phút',
          proTime: '1 phút',
          standardMd: 'Giải ra $x > 12{,}1$ lại làm tròn theo quy tắc gần nhất thành $12$ → sai bản chất BPT!',
          proMd: 'Nếu $x \\ge 12{,}1$ (ít nhất) → **làm tròn LÊN** thành $13$. Nếu $x \\le 12{,}9$ (tối đa) → **làm tròn XUỐNG** thành $12$. Luôn thử lại số nguyên đó vào đề bài!',
          traps: [
            'Quên đổi chiều bất phương trình khi chia hai vế cho hệ số âm.',
            'Quên trừ $1\\text{ km}$ đầu tiên trong bài cước taxi bậc thang ($x - 1$).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c2-l2-q1',
            questionMd: 'Cho $a < b$, bất đẳng thức nào sau đây **SAI**?',
            options: ['$a + 3 < b + 3$', '$2a < 2b$', '$-3a < -3b$', '$a - 5 < b - 5$'],
            correctIdx: 2,
            explainMd: 'Nhân hai vế với $-3 < 0$ phải đổi chiều thành $-3a > -3b$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 3 ====================
  {
    id: 'g9-toan-c3',
    grade: 9,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 3,
    titleKntt: 'Căn bậc hai và Căn bậc ba',
    titleCtst: 'Căn thức bậc hai và Căn thức bậc ba',
    ctstRef: 'Chương 3 · CTST Toán 9 Tập 1',
    lessons: [
      {
        id: 'g9-toan-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Căn bậc hai, Biến đổi đơn giản & Trục căn thức ở mẫu',
        titleCtst: 'Căn bậc hai & Biến đổi biểu thức chứa căn bậc hai',
        estimatedMinutes: 5,
        summaryBullets: [
          '$\\sqrt{A}$ có nghĩa khi $A \\ge 0$; hằng đẳng thức $\\sqrt{A^2} = |A|$ (nhớ xét dấu $A$ trước khi phá trị tuyệt đối!).',
          'Đưa thừa số ra ngoài dấu căn: $\\sqrt{A^2 B} = |A|\\sqrt{B}$ ($B \\ge 0$).',
          'Trục căn ở mẫu dùng lượng liên hợp: $(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b$.',
        ],
        formulas: [
          { label: 'Hằng đẳng thức căn', latex: '$\\sqrt{A^2} = |A| = \\begin{cases} A & (A \\ge 0) \\\\ -A & (A < 0) \\end{cases}$', note: 'VD: $\\sqrt{(1-\\sqrt{2})^2} = \\sqrt{2} - 1$' },
          { label: 'Trục căn liên hợp', latex: '$\\frac{m}{\\sqrt{a} \\pm \\sqrt{b}} = \\frac{m(\\sqrt{a} \\mp \\sqrt{b})}{a - b}$', note: 'Với $a, b \\ge 0; a \\neq b$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c3-l1-d1',
            typeName: 'Dạng 1: Tìm ĐKXĐ & Rút gọn căn số đồng dạng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đưa toàn bộ các căn về cùng một căn tối giản (VD $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$).',
              'Cộng/trừ hệ số các căn đồng dạng và cẩn thận dấu khi bỏ dấu giá trị tuyệt đối.',
            ],
            examplePromptMd: 'Rút gọn: $P = \\sqrt{18} - 2\\sqrt{8} + \\frac{4}{\\sqrt{2}-1} - \\sqrt{(2-\\sqrt{2})^2}$.',
            exampleSolutionMd:
              '• $\\sqrt{18} = 3\\sqrt{2}$, $2\\sqrt{8} = 4\\sqrt{2}$, $\\frac{4}{\\sqrt{2}-1} = 4(\\sqrt{2}+1) = 4\\sqrt{2}+4$.\n• $\\sqrt{(2-\\sqrt{2})^2} = |2-\\sqrt{2}| = 2-\\sqrt{2}$ (vì $2 > \\sqrt{2}$).\n• $P = 3\\sqrt{2} - 4\\sqrt{2} + 4\\sqrt{2} + 4 - 2 + \\sqrt{2} = \\mathbf{4\\sqrt{2} + 2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị $A = 2\\sqrt{12} - \\sqrt{27} + \\sqrt{48} - 5\\sqrt{3}$.',
                hintMd: 'Đưa tất cả về bội của $\\sqrt{3}$: $\\sqrt{12}=2\\sqrt{3}, \\sqrt{27}=3\\sqrt{3}, \\sqrt{48}=4\\sqrt{3}$.',
                expectedAnswer: '0',
                solutionMd: '$A = 4\\sqrt{3} - 3\\sqrt{3} + 4\\sqrt{3} - 5\\sqrt{3} = \\mathbf{0}$.',
              },
              {
                id: 'g9-toan-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tìm số nguyên $x$ nhỏ nhất để căn thức $\\sqrt{2x - 5}$ xác định.',
                hintMd: 'Giải $2x - 5 \\ge 0 \\Leftrightarrow x \\ge 2{,}5$.',
                expectedAnswer: '3',
                solutionMd: '$2x - 5 \\ge 0 \\Leftrightarrow x \\ge 2{,}5$. Số nguyên nhỏ nhất là $\\mathbf{3}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c3-l1-d2',
            typeName: 'Dạng 2: Khai căn dạng $\\sqrt{a \\pm 2\\sqrt{b}}$ & Tổng liên hợp triệt tiêu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tách $a \\pm 2\\sqrt{b} = (\\sqrt{m} \\pm \\sqrt{n})^2$ sao cho $m + n = a$ và $m\\cdot n = b$.',
              'Trục căn các phân thức có mẫu liên tiếp để xuất hiện tổng sai phân triệt tiêu nhau.',
            ],
            examplePromptMd: 'Tính giá trị $M = \\sqrt{9 - 4\\sqrt{5}} + \\frac{1}{\\sqrt{5} - 2}$.',
            exampleSolutionMd:
              'Ta có $9 - 4\\sqrt{5} = 5 - 2\\cdot 2\\sqrt{5} + 4 = (\\sqrt{5} - 2)^2 \\Rightarrow \\sqrt{9-4\\sqrt{5}} = \\sqrt{5} - 2$ (vì $\\sqrt{5} > 2$).\nTrục căn: $\\frac{1}{\\sqrt{5}-2} = \\frac{\\sqrt{5}+2}{5-4} = \\sqrt{5}+2$.\nVậy $M = (\\sqrt{5}-2) + (\\sqrt{5}+2) = \\mathbf{2\\sqrt{5}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tính giá trị $B = \\sqrt{7 - 4\\sqrt{3}} + \\sqrt{7 + 4\\sqrt{3}}$.',
                hintMd: 'Viết $7 \\pm 4\\sqrt{3} = (2 \\pm \\sqrt{3})^2$ và lưu ý $2 > \\sqrt{3}$.',
                expectedAnswer: '4',
                solutionMd: '$B = |2 - \\sqrt{3}| + |2 + \\sqrt{3}| = (2 - \\sqrt{3}) + (2 + \\sqrt{3}) = \\mathbf{4}$.',
              },
              {
                id: 'g9-toan-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Tính giá trị $C = \\frac{1}{\\sqrt{2}+1} + \\frac{1}{\\sqrt{3}+\\sqrt{2}} + \\frac{1}{2+\\sqrt{3}}$.',
                hintMd: 'Trục căn từng phân thức sẽ được $(\\sqrt{2}-1) + (\\sqrt{3}-\\sqrt{2}) + (2-\\sqrt{3})$.',
                expectedAnswer: '1',
                solutionMd: '$C = (\\sqrt{2}-1) + (\\sqrt{3}-\\sqrt{2}) + (2-\\sqrt{3}) = 2 - 1 = \\mathbf{1}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CASIO TÁCH HĐT',
          title: 'Dùng PT bậc hai $X^2 - aX + b = 0$ tách nhanh $\\sqrt{a \\pm 2\\sqrt{b}}$',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Đoán mò hai số $m, n$ sao cho $m+n=a, mn=b$ dễ bị rối khi $a, b$ lớn.',
          proMd: 'Bấm giải PT bậc hai $X^2 - aX + b = 0$ (ví dụ $\\sqrt{9-4\\sqrt{5}} = \\sqrt{9-2\\sqrt{20}}$ bấm $X^2 - 9X + 20 = 0$ ra $5$ và $4$) → viết ngay $(\\sqrt{5} - 2)^2$.',
          traps: [
            'Quên so sánh $\\sqrt{m}$ và $\\sqrt{n}$ khi phá trị tuyệt đối, viết $\\sqrt{(1-\\sqrt{2})^2} = 1 - \\sqrt{2}$ (sai vì âm!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c3-l1-q1',
            questionMd: 'Giá trị của biểu thức $\\sqrt{(3 - \\sqrt{10})^2}$ là:',
            options: ['$\\sqrt{10} - 3$', '$3 - \\sqrt{10}$', '$10 - 3$', '$3 + \\sqrt{10}$'],
            correctIdx: 0,
            explainMd: 'Vì $3 = \\sqrt{9} < \\sqrt{10}$ nên $3 - \\sqrt{10} < 0$, do đó $|3 - \\sqrt{10}| = \\sqrt{10} - 3$.',
          },
        ],
      },
      {
        id: 'g9-toan-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Căn bậc ba & Rút gọn biểu thức chứa biến nâng cao',
        titleCtst: 'Căn bậc ba & Biến đổi biểu thức chứa căn thức',
        estimatedMinutes: 5,
        summaryBullets: [
          'Mọi số thực $a$ (kể cả số âm!) đều có duy nhất một **căn bậc ba** $\\sqrt[3]{a}$; đặc biệt $\\sqrt[3]{-a} = -\\sqrt[3]{a}$ và $(\\sqrt[3]{a})^3 = \\sqrt[3]{a^3} = a$.',
          'Khi rút gọn biểu thức chứa $\\sqrt{x}$: luôn phân tích $x - a = (\\sqrt{x} - \\sqrt{a})(\\sqrt{x} + \\sqrt{a})$ để tìm mẫu chung gọn nhất.',
          'Bài nâng cao tìm $x \\in \\mathbb{Z}$ để $P \\in \\mathbb{Z}$: chia tử cho mẫu để tách phần nguyên $P = k + \\frac{c}{\\sqrt{x} + d}$.',
        ],
        formulas: [
          { label: 'Căn bậc ba', latex: '$\\sqrt[3]{A^3} = A;\\; \\sqrt[3]{-A} = -\\sqrt[3]{A}$', note: 'Xác định với mọi $A \\in \\mathbb{R}$' },
          { label: 'Hằng đẳng thức căn', latex: '$x - 1 = (\\sqrt{x}-1)(\\sqrt{x}+1);\\; x\\sqrt{x} \\pm 1 = (\\sqrt{x} \\pm 1)(x \\mp \\sqrt{x} + 1)$', note: 'Dùng nhiều nhất khi quy đồng' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c3-l2-d1',
            typeName: 'Dạng 1: Tính giá trị & Giải phương trình căn bậc ba',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhớ các lập phương cơ bản: $2^3=8, 3^3=27, 4^3=64, 5^3=125$.',
              'Lập phương hai vế phương trình $\\sqrt[3]{A} = B \\Leftrightarrow A = B^3$ (không cần ĐKXĐ).',
            ],
            examplePromptMd: 'Tính giá trị: $A = \\sqrt[3]{27} - \\sqrt[3]{-8} + 2\\sqrt[3]{64}$.',
            exampleSolutionMd: '$A = 3 - (-2) + 2\\cdot 4 = 3 + 2 + 8 = \\mathbf{13}$.',
            practiceItems: [
              {
                id: 'g9-toan-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị $K = \\sqrt[3]{125} + \\sqrt[3]{-27} - \\sqrt[3]{8}$.',
                hintMd: 'Lưu ý $\\sqrt[3]{-27} = -3$.',
                expectedAnswer: '0',
                solutionMd: '$K = 5 + (-3) - 2 = \\mathbf{0}$.',
              },
              {
                id: 'g9-toan-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Giải phương trình $\\sqrt[3]{2x - 1} = 3$.',
                hintMd: 'Lập phương hai vế được $2x - 1 = 27$.',
                expectedAnswer: '14',
                solutionMd: '$2x - 1 = 3^3 = 27 \\Leftrightarrow 2x = 28 \\Leftrightarrow x = \\mathbf{14}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c3-l2-d2',
            typeName: 'Dạng 2: Rút gọn biểu thức chứa $\\sqrt{x}$ & Tính giá trị',
            level: 'VAN_DUNG',
            methodSteps: [
              'Quy đồng trong ngoặc theo mẫu chung $(x - a^2) = (\\sqrt{x}-a)(\\sqrt{x}+a)$.',
              'Thực hiện phép nhân/chia phân thức và triệt tiêu nhân tử chung ở tử và mẫu.',
            ],
            examplePromptMd: 'Rút gọn $Q = \\left(\\frac{\\sqrt{x}}{\\sqrt{x}-2} - \\frac{2}{\\sqrt{x}+2}\\right) \\cdot \\frac{\\sqrt{x}-2}{x+4}$ với $x \\ge 0, x \\neq 4$.',
            exampleSolutionMd:
              'Trong ngoặc: $\\frac{\\sqrt{x}(\\sqrt{x}+2) - 2(\\sqrt{x}-2)}{x - 4} = \\frac{x + 2\\sqrt{x} - 2\\sqrt{x} + 4}{(\\sqrt{x}-2)(\\sqrt{x}+2)} = \\frac{x + 4}{(\\sqrt{x}-2)(\\sqrt{x}+2)}$.\nNhân tiếp $\\frac{\\sqrt{x}-2}{x+4}$ ta được $Q = \\mathbf{\\frac{1}{\\sqrt{x}+2}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c3-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $P = \\frac{\\sqrt{x}+3}{\\sqrt{x}-1}$ ($x \\ge 0, x \\neq 1$). Tính giá trị $P$ khi $x = 9$.',
                hintMd: 'Thay $\\sqrt{9} = 3$ trực tiếp vào biểu thức.',
                expectedAnswer: '3',
                solutionMd: '$P = \\frac{3 + 3}{3 - 1} = \\frac{6}{2} = \\mathbf{3}$.',
              },
              {
                id: 'g9-toan-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x \\ge 0$ để biểu thức $Q = \\frac{\\sqrt{x}+5}{\\sqrt{x}+1} = 2$.',
                hintMd: 'Nhân chéo: $\\sqrt{x} + 5 = 2(\\sqrt{x} + 1)$.',
                expectedAnswer: '9',
                solutionMd: '$\\sqrt{x} + 5 = 2\\sqrt{x} + 2 \\Leftrightarrow \\sqrt{x} = 3 \\Leftrightarrow x = \\mathbf{9}$ (nhận).',
              },
            ],
          },
          {
            id: 'g9-toan-c3-l2-d3',
            typeName: 'Dạng 3: Tìm $x$ nguyên để $P$ nguyên & Tìm GTLN / GTNN',
            level: 'NANG_CAO',
            methodSteps: [
              'Tách phần nguyên $P = k + \\frac{c}{\\sqrt{x} + d}$, suy ra $\\sqrt{x} + d \\in \\text{Ư}(c)$ (lưu ý $\\sqrt{x} \\ge 0$).',
              'Đánh giá $\\sqrt{x} \\ge 0 \\Rightarrow$ mẫu $\\ge d > 0 \\Rightarrow$ phân số đạt GTLN khi $x = 0$.',
            ],
            examplePromptMd: 'Tìm tất cả các số nguyên $x$ ($x \\ge 0, x \\neq 1$) để $P = \\frac{\\sqrt{x}+3}{\\sqrt{x}-1}$ nhận giá trị nguyên.',
            exampleSolutionMd:
              'Tách $P = 1 + \\frac{4}{\\sqrt{x}-1}$. Để $P \\in \\mathbb{Z}$ thì $\\sqrt{x} - 1 \\in \\text{Ư}(4) = \\{\\pm 1; \\pm 2; \\pm 4\\}$.\nVì $\\sqrt{x} \\ge 0 \\Rightarrow \\sqrt{x} - 1 \\ge -1$, nên $\\sqrt{x}-1 \\in \\{-1; 1; 2; 4\\} \\Rightarrow \\sqrt{x} \\in \\{0; 2; 3; 5\\} \\Rightarrow x \\in \\mathbf{\\{0; 4; 9; 25\\}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c3-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tìm số nguyên $x$ lớn nhất ($x \\ge 0, x \\neq 4$) để $M = \\frac{2\\sqrt{x}+5}{\\sqrt{x}-2}$ nhận giá trị nguyên.',
                hintMd: 'Tách $M = 2 + \\frac{9}{\\sqrt{x}-2}$. Để $x$ lớn nhất thì $\\sqrt{x}-2$ nhận ước lớn nhất của $9$.',
                expectedAnswer: '121',
                solutionMd: '$M = 2 + \\frac{9}{\\sqrt{x}-2}$. Ước lớn nhất của $9$ là $9 \\Rightarrow \\sqrt{x} - 2 = 9 \\Rightarrow \\sqrt{x} = 11 \\Rightarrow x = \\mathbf{121}$.',
              },
              {
                id: 'g9-toan-c3-l2-d3-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm giá trị lớn nhất của biểu thức $N = \\frac{6}{\\sqrt{x} + 2}$ với $x \\ge 0$.',
                hintMd: 'Do $\\sqrt{x} \\ge 0$ nên mẫu $\\sqrt{x} + 2 \\ge 2$.',
                expectedAnswer: '3',
                solutionMd: 'Vì $\\sqrt{x} \\ge 0 \\Rightarrow \\sqrt{x} + 2 \\ge 2 \\Rightarrow N = \\frac{6}{\\sqrt{x}+2} \\le \\frac{6}{2} = 3$. Dấu "=" khi $x = 0$. Vậy $\\max N = \\mathbf{3}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CASIO CALC CHECK',
          title: 'Thử $x = 9$ kiểm tra rút gọn đúng 100% trong 10 giây',
          standardTime: '4 phút',
          proTime: '30 giây',
          standardMd: 'Biến đổi dài dòng dễ sai dấu cộng/trừ mà không phát hiện ra.',
          proMd: 'Nhập biểu thức ban đầu trừ biểu thức đã rút gọn vào Casio, bấm `CALC x = 9` (hoặc `x = 2.5` thỏa ĐK). Nếu kết quả $= 0$ là rút gọn chuẩn xác tuyệt đối!',
          traps: [
            'Quên điều kiện $\\sqrt{x} \\ge 0$ khi lọc ước âm trong bài tìm $x$ nguyên.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c3-l2-q1',
            questionMd: 'Giá trị của $\\sqrt[3]{-64}$ là:',
            options: ['$-4$', '$4$', '$-8$', 'Không tồn tại'],
            correctIdx: 0,
            explainMd: 'Vì $(-4)^3 = -64$ nên $\\sqrt[3]{-64} = -4$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 4 ====================
  {
    id: 'g9-toan-c4',
    grade: 9,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 4,
    titleKntt: 'Hệ thức lượng trong tam giác vuông',
    titleCtst: 'Hệ thức lượng trong tam giác vuông',
    ctstRef: 'Chương 4 · CTST Toán 9 Tập 1',
    lessons: [
      {
        id: 'g9-toan-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Tỉ số lượng giác của góc nhọn ($\\sin, \\cos, \\tan, \\cot$)',
        titleCtst: 'Tỉ số lượng giác của góc nhọn',
        estimatedMinutes: 4,
        summaryBullets: [
          'Thần chú bất bại: **Sin đi học ($\\frac{\\text{Đối}}{\\text{Huyền}}$), Cos không hư ($\\frac{\\text{Kề}}{\\text{Huyền}}$), Tan đoàn kết ($\\frac{\\text{Đối}}{\\text{Kề}}$), Cot kết đoàn ($\\frac{\\text{Kề}}{\\text{Đối}}$)**.',
          'Hai góc phụ nhau ($\\alpha + \\beta = 90^\\circ$): $\\sin\\alpha = \\cos\\beta$, $\\tan\\alpha = \\cot\\beta$.',
          'Hệ thức cơ bản: $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\tan\\alpha \\cdot \\cot\\alpha = 1$; $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$.',
        ],
        formulas: [
          { label: 'Bốn tỉ số lượng giác', latex: '$\\sin\\alpha = \\frac{\\text{Đối}}{\\text{Huyền}},\\; \\cos\\alpha = \\frac{\\text{Kề}}{\\text{Huyền}},\\; \\tan\\alpha = \\frac{\\text{Đối}}{\\text{Kề}},\\; \\cot\\alpha = \\frac{\\text{Kề}}{\\text{Đối}}$', note: 'Áp dụng trong tam giác vuông' },
          { label: 'Hệ thức liên hệ', latex: '$\\sin^2\\alpha + \\cos^2\\alpha = 1;\\quad \\tan\\alpha\\cdot\\cot\\alpha = 1$', note: 'Góc phụ: $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c4-l1-d1',
            typeName: 'Dạng 1: Tính tỉ số lượng giác & Rút gọn bằng góc phụ nhau',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng định lí Pythagore tính cạnh còn thiếu, xác định đúng cạnh đối – cạnh kề của góc cần tính.',
              'Ghép cặp hai góc có tổng $90^\\circ$ để đổi $\\sin \\leftrightarrow \\cos$ và $\\tan \\leftrightarrow \\cot$.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ vuông tại $A$ có $AB = 6\\text{ cm}, AC = 8\\text{ cm}$. Tính $\\sin B, \\cos B, \\tan B, \\cot B$.',
            exampleSolutionMd:
              'Pythagore: $BC = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$.\nVới góc $B$: cạnh đối $AC = 8$, kề $AB = 6$, huyền $BC = 10$.\nVậy $\\sin B = \\frac{8}{10} = 0{,}8$; $\\cos B = 0{,}6$; $\\tan B = \\frac{4}{3}$; $\\cot B = \\frac{3}{4}$.',
            practiceItems: [
              {
                id: 'g9-toan-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị biểu thức $A = \\sin^2 25^\\circ + \\sin^2 65^\\circ + \\tan 32^\\circ \\cdot \\tan 58^\\circ$.',
                hintMd: 'Đổi $\\sin 65^\\circ = \\cos 25^\\circ$ và $\\tan 58^\\circ = \\cot 32^\\circ$.',
                expectedAnswer: '2',
                solutionMd: '$A = (\\sin^2 25^\\circ + \\cos^2 25^\\circ) + \\tan 32^\\circ \\cdot \\cot 32^\\circ = 1 + 1 = \\mathbf{2}$.',
              },
              {
                id: 'g9-toan-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho góc nhọn $\\alpha$ biết $\\sin\\alpha = \\frac{5}{13}$. Tính $\\tan\\alpha$ (viết phân số dạng `a/b`).',
                hintMd: 'Tính $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\frac{12}{13}$, rồi lấy $\\frac{\\sin\\alpha}{\\cos\\alpha}$.',
                expectedAnswer: '5/12',
                solutionMd: '$\\cos\\alpha = \\sqrt{1 - \\frac{25}{169}} = \\frac{12}{13} \\Rightarrow \\tan\\alpha = \\frac{5/13}{12/13} = \\mathbf{5/12}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c4-l1-d2',
            typeName: 'Dạng 2: Tính cạnh bằng tỉ số lượng giác & Biểu thức đồng bậc $\\sin, \\cos$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Sử dụng giá trị đặc biệt $30^\\circ, 45^\\circ, 60^\\circ$ để tính nhanh cạnh tam giác vuông.',
              'Gặp phân thức đồng bậc theo $\\sin\\alpha, \\cos\\alpha$: chia cả tử và mẫu cho $\\cos\\alpha$ để xuất hiện $\\tan\\alpha$.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ vuông tại $A$, $BC = 12\\text{ cm}, \\widehat{B} = 30^\\circ$. Tính $AB, AC$.',
            exampleSolutionMd:
              '$AC = BC\\cdot\\sin 30^\\circ = 12 \\cdot \\frac{1}{2} = \\mathbf{6\\text{ cm}}$;\n$AB = BC\\cdot\\cos 30^\\circ = 12 \\cdot \\frac{\\sqrt{3}}{2} = \\mathbf{6\\sqrt{3}\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c4-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ vuông tại $A$ có $AB = 10\\text{ cm}, \\widehat{C} = 30^\\circ$. Tính độ dài cạnh huyền $BC$ (cm).',
                hintMd: '$\\sin C = \\frac{AB}{BC} \\Rightarrow BC = \\frac{AB}{\\sin 30^\\circ}$.',
                expectedAnswer: '20',
                solutionMd: '$BC = \\frac{10}{\\sin 30^\\circ} = \\frac{10}{0{,}5} = \\mathbf{20}$ cm.',
              },
              {
                id: 'g9-toan-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Biết $\\tan\\alpha = 2$, tính giá trị $P = \\frac{\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}$.',
                hintMd: 'Chia cả tử và mẫu cho $\\cos\\alpha > 0$ để đưa về $\\tan\\alpha$.',
                expectedAnswer: '3',
                solutionMd: '$P = \\frac{\\tan\\alpha + 1}{\\tan\\alpha - 1} = \\frac{2 + 1}{2 - 1} = \\mathbf{3}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẢNG GÓC ĐẶC BIỆT',
          title: 'Quy tắc $\\frac{\\sqrt{1}, \\sqrt{2}, \\sqrt{3}}{2}$ nhớ bảng $30^\\circ - 45^\\circ - 60^\\circ$ trong 5 giây',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Hay nhầm lẫn giữa $\\sin 30^\\circ = \\frac{1}{2}$ và $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.',
          proMd: 'Góc tăng $30^\\circ, 45^\\circ, 60^\\circ$ thì $\\sin$ tăng dần: $\\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}$; còn $\\cos$ đi ngược lại: $\\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{1}}{2}$.',
          traps: [
            'Để máy tính Casio ở chế độ Radian (`R`) thay vì Degree (`D`) khi bấm $\\sin, \\cos, \\tan$.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c4-l1-q1',
            questionMd: 'Giá trị của $\\tan 45^\\circ + \\cos 60^\\circ$ bằng:',
            options: ['$1{,}5$', '$1$', '$0{,}5$', '$2$'],
            correctIdx: 0,
            explainMd: '$\\tan 45^\\circ = 1$ và $\\cos 60^\\circ = 0{,}5$, nên tổng bằng $1{,}5$.',
          },
        ],
      },
      {
        id: 'g9-toan-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Giải tam giác vuông & Bài toán đo chiều cao 2 vị trí (Bài 5 TS10)',
        titleCtst: 'Hệ thức giữa cạnh và góc của tam giác vuông · Ứng dụng thực tế',
        estimatedMinutes: 6,
        summaryBullets: [
          'Cạnh góc vuông $= \\text{Huyền} \\cdot \\sin(\\text{góc đối}) = \\text{Huyền} \\cdot \\cos(\\text{góc kề}) = \\text{CGV kia} \\cdot \\tan(\\text{góc đối})$.',
          'Mô hình **Bài 5 TS10 TP.HCM**: đo chiều cao tháp / Landmark 81 từ $2$ vị trí thẳng hàng cách nhau $d$ với góc nâng $\\alpha < \\beta$: $h = \\frac{d}{\\cot\\alpha - \\cot\\beta}$.',
          'Chú ý cộng thêm chiều cao tầm mắt người quan sát (nếu đề cho chiều cao mắt $1{,}6\\text{ m}$) và giữ chính xác trung gian, chỉ làm tròn ở kết quả cuối.',
        ],
        formulas: [
          { label: 'Chiều cao 2 vị trí (cùng phía)', latex: '$h = \\frac{d}{\\cot\\alpha - \\cot\\beta} \\; (\\alpha < \\beta)$', note: 'Trong bài tự luận trình bày $AB = AH - BH$' },
          { label: 'Diện tích tam giác thường', latex: '$S_{\\triangle ABC} = \\frac{1}{2}ab\\sin C$', note: 'Kẻ đường cao $h_a = b\\sin C$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c4-l2-d1',
            typeName: 'Dạng 1: Giải tam giác vuông & Đo chiều cao từ 1 vị trí',
            level: 'THONG_HIEU',
            methodSteps: [
              'Vẽ mô hình tam giác vuông, ghi rõ cạnh đã biết và góc nâng/góc hạ (so le trong với phương ngang).',
              'Dùng $\\tan$ liên hệ chiều cao – khoảng cách ngang; cộng chiều cao mắt (nếu có).',
            ],
            examplePromptMd: 'Bóng của một cột đèn trên mặt đất dài $12\\text{ m}$ khi tia nắng mặt trời tạo với mặt đất góc $45^\\circ$. Tính chiều cao cột đèn.',
            exampleSolutionMd: 'Chiều cao cột đèn: $h = 12 \\cdot \\tan 45^\\circ = 12 \\cdot 1 = \\mathbf{12\\text{ m}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một chiếc thang dài $5\\text{ m}$ tựa vào tường tạo với mặt đất góc $60^\\circ$. Hỏi chân thang cách tường bao nhiêu mét?',
                hintMd: 'Khoảng cách chân thang là cạnh kề góc $60^\\circ$: $d = 5\\cos 60^\\circ$.',
                expectedAnswer: '2.5',
                solutionMd: '$d = 5\\cdot\\cos 60^\\circ = 5 \\cdot 0{,}5 = \\mathbf{2{,}5}$ m.',
              },
              {
                id: 'g9-toan-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Người đứng cách chân cột cờ $20\\text{ m}$ nhìn đỉnh cột dưới góc nâng $35^\\circ$ (mắt cao $1{,}6\\text{ m}$). Tính chiều cao cột cờ (m, làm tròn 1 chữ số thập phân, lấy $\\tan 35^\\circ \\approx 0{,}700$).',
                hintMd: '$H = h_{\\text{mắt}} + 20\\cdot\\tan 35^\\circ$.',
                expectedAnswer: '15.6',
                solutionMd: '$H = 1{,}6 + 20\\cdot 0{,}700 = 1{,}6 + 14 = \\mathbf{15{,}6}$ m.',
              },
            ],
          },
          {
            id: 'g9-toan-c4-l2-d2',
            typeName: 'Dạng 2 (Bài 5 TS10): Đo chiều cao tháp từ 2 vị trí (Góc nâng / Góc hạ)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Biểu diễn $AH = h\\cot\\alpha$ và $BH = h\\cot\\beta$ trong hai tam giác vuông cùng đỉnh tháp.',
              'Dùng $AB = AH - BH = h(\\cot\\alpha - \\cot\\beta)$ (cùng phía) hoặc $AH + BH$ (khác phía) để suy ra $h$.',
            ],
            examplePromptMd:
              'Từ hai điểm $A, B$ thẳng hàng cùng phía chân tháp $H$ cách nhau $50\\text{ m}$, người ta đo góc nâng tới đỉnh tháp lần lượt là $30^\\circ$ và $45^\\circ$. Tính chiều cao $h$ của tháp (làm tròn 1 chữ số thập phân).',
            exampleSolutionMd:
              'Ta có $AH = h\\cot 30^\\circ = h\\sqrt{3}$ và $BH = h\\cot 45^\\circ = h$.\n$AB = AH - BH \\Leftrightarrow h(\\sqrt{3} - 1) = 50 \\Rightarrow h = \\frac{50}{\\sqrt{3}-1} = 25(\\sqrt{3}+1) \\approx \\mathbf{68{,}3\\text{ m}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hai vị trí $A, B$ cùng phía chân tháp cách nhau $d = 40\\text{ m}$, có góc nâng $\\alpha = 30^\\circ$ và $\\beta = 60^\\circ$. Tính chiều cao tháp (m, làm tròn 1 chữ số thập phân, $\\sqrt{3} \\approx 1{,}732$).',
                hintMd: '$h = \\frac{40}{\\cot 30^\\circ - \\cot 60^\\circ} = \\frac{40}{\\sqrt{3} - \\frac{\\sqrt{3}}{3}} = 20\\sqrt{3}$.',
                expectedAnswer: '34.6',
                solutionMd: '$h = \\frac{40}{\\frac{2\\sqrt{3}}{3}} = 20\\sqrt{3} \\approx 20 \\cdot 1{,}732 = 34{,}64 \\approx \\mathbf{34{,}6}$ m.',
              },
              {
                id: 'g9-toan-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ đỉnh hải đăng cao $30\\text{ m}$, góc hạ tới hai tàu $A, B$ thẳng hàng cùng phía chân hải đăng lần lượt là $30^\\circ$ và $45^\\circ$. Tính khoảng cách $AB$ (m, làm tròn đến hàng đơn vị, $\\sqrt{3} \\approx 1{,}732$).',
                hintMd: 'Góc hạ bằng góc nâng (so le trong): $AB = 30(\\cot 30^\\circ - \\cot 45^\\circ)$.',
                expectedAnswer: '22',
                solutionMd: '$AB = 30(\\sqrt{3} - 1) \\approx 30 \\cdot 0{,}732 = 21{,}96 \\approx \\mathbf{22}$ m.',
              },
            ],
          },
          {
            id: 'g9-toan-c4-l2-d3',
            typeName: 'Dạng 3: Diện tích tam giác thường & Tàu vượt sông lệch hướng',
            level: 'NANG_CAO',
            methodSteps: [
              'Kẻ đường cao phụ để tạo tam giác vuông, áp dụng $S = \\frac{1}{2}ab\\sin C$.',
              'Trong bài vượt sông lệch góc $\\varphi$ so với phương vuông góc bờ: quãng đường thực $s = \\frac{\\text{bề rộng sông}}{\\cos\\varphi}$.',
            ],
            examplePromptMd: 'Tính diện tích $\\triangle ABC$ có $AB = 8\\text{ cm}, AC = 10\\text{ cm}, \\widehat{A} = 60^\\circ$.',
            exampleSolutionMd: 'Kẻ đường cao $BH \\perp AC \\Rightarrow BH = AB\\sin 60^\\circ = 4\\sqrt{3}\\text{ cm}$.\n$S_{\\triangle ABC} = \\frac{1}{2}\\cdot AC \\cdot BH = \\frac{1}{2}\\cdot 10 \\cdot 4\\sqrt{3} = \\mathbf{20\\sqrt{3}\\text{ cm}^2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c4-l2-d3-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính diện tích $\\triangle ABC$ ($\\text{cm}^2$) biết $AB = 6\\text{ cm}, AC = 10\\text{ cm}, \\widehat{A} = 30^\\circ$.',
                hintMd: 'Dùng $S = \\frac{1}{2}AB\\cdot AC\\cdot\\sin 30^\\circ$.',
                expectedAnswer: '15',
                solutionMd: '$S = \\frac{1}{2}\\cdot 6\\cdot 10 \\cdot 0{,}5 = \\mathbf{15}\\text{ cm}^2$.',
              },
              {
                id: 'g9-toan-c4-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một tàu vượt sông rộng $240\\text{ m}$ bị dòng nước đẩy lệch góc $30^\\circ$ so với phương vuông góc bờ. Tính quãng đường thực tế tàu đi (m, làm tròn hàng đơn vị, $\\cos 30^\\circ \\approx 0{,}866$).',
                hintMd: 'Bề rộng sông là cạnh kề góc $30^\\circ$, quãng đường thực là cạnh huyền: $s = \\frac{240}{\\cos 30^\\circ}$.',
                expectedAnswer: '277',
                solutionMd: '$s = \\frac{240}{\\cos 30^\\circ} \\approx \\frac{240}{0{,}866} \\approx 277{,}1 \\approx \\mathbf{277}$ m.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHUẨN BẤM CASIO',
          title: 'Bấm trực tiếp $\\frac{1}{\\tan}$ thay cho $\\cot$ và không làm tròn trung gian',
          standardTime: '5 phút',
          proTime: '2 phút',
          standardMd: 'Làm tròn sớm $AH \\approx 1{,}73h$ gây sai số $0{,}2\\text{ m}$ ở đáp số cuối.',
          proMd: 'Giữ nguyên biểu thức phân số $h = \\frac{d}{\\frac{1}{\\tan\\alpha} - \\frac{1}{\\tan\\beta}}$, bấm một mạch trên Casio rồi mới làm tròn đúng số chữ số thập phân đề yêu cầu.',
          traps: [
            'Quên cộng chiều cao mắt người đo vào chiều cao tòa nhà / cột cờ.',
            'Nhầm góc hạ là góc hợp với phương thẳng đứng thay vì phương nằm ngang.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c4-l2-q1',
            questionMd: 'Cho $\\triangle ABC$ vuông tại $A$. Hệ thức nào sau đây đúng?',
            options: ['$AB = BC\\cdot\\sin C$', '$AB = BC\\cdot\\cos C$', '$AB = AC\\cdot\\cos C$', '$AC = BC\\cdot\\sin C$'],
            correctIdx: 0,
            explainMd: 'Cạnh góc vuông $AB$ đối diện góc $C$ nên $AB = BC\\cdot\\sin C$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 5 ====================
  {
    id: 'g9-toan-c5',
    grade: 9,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 5,
    titleKntt: 'Đường tròn',
    titleCtst: 'Đường tròn',
    ctstRef: 'Chương 5 · CTST Toán 9 Tập 1',
    lessons: [
      {
        id: 'g9-toan-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Dây và đường kính · Tiếp tuyến & Hai tiếp tuyến cắt nhau',
        titleCtst: 'Dây cung, Vị trí tương đối & Tính chất hai tiếp tuyến cắt nhau',
        estimatedMinutes: 5,
        summaryBullets: [
          'Trong một đường tròn, đường kính là dây lớn nhất; đường kính vuông góc với dây thì đi qua trung điểm dây ấy ($OH \\perp AB \\Rightarrow HA = HB$).',
          'Tiếp tuyến $MA$ vuông góc với bán kính $OA$ tại tiếp điểm $A$ ($OA \\perp MA$).',
          'Hai tiếp tuyến $MA, MB$ cắt nhau tại $M$ cho 4 kết luận vàng: $MA = MB$, $MO$ là phân giác $\\widehat{AMB}$, $OM$ là phân giác $\\widehat{AOB}$, và **$OM \\perp AB$ tại trung điểm $H$ của $AB$**.',
        ],
        formulas: [
          { label: 'Pythagore dây cung', latex: '$R^2 = OH^2 + \\left(\\frac{AB}{2}\\right)^2$', note: '$OH \\perp AB$' },
          { label: 'Hai tiếp tuyến cắt nhau', latex: '$MA = MB,\\; OM \\perp AB \\text{ tại trung điểm } H$', note: 'Suy ra $OA^2 = OH\\cdot OM$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c5-l1-d1',
            typeName: 'Dạng 1: Liên hệ bán kính, độ dài dây và khoảng cách đến tâm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kẻ $OH \\perp AB$ tại $H \\Rightarrow H$ là trung điểm $AB$ ($HA = \\frac{AB}{2}$).',
              'Áp dụng định lí Pythagore trong $\\triangle OHA$ vuông tại $H$.',
            ],
            examplePromptMd: 'Cho đường tròn $(O; 5\\text{ cm})$ và dây $AB = 8\\text{ cm}$. Tính khoảng cách từ tâm $O$ đến dây $AB$.',
            exampleSolutionMd: 'Kẻ $OH \\perp AB \\Rightarrow HA = 4\\text{ cm}$. Trong $\\triangle OHA$ vuông tại $H$: $OH = \\sqrt{OA^2 - HA^2} = \\sqrt{5^2 - 4^2} = \\mathbf{3\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $(O; 13\\text{ cm})$ và dây $MN = 24\\text{ cm}$. Tính khoảng cách $OH$ từ $O$ đến $MN$ (cm).',
                hintMd: '$HM = 12\\text{ cm}$, dùng Pythagore với cạnh huyền $13\\text{ cm}$.',
                expectedAnswer: '5',
                solutionMd: '$OH = \\sqrt{13^2 - 12^2} = \\sqrt{25} = \\mathbf{5}$ cm.',
              },
              {
                id: 'g9-toan-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $(O; 10\\text{ cm})$, dây $AB$ cách tâm $O$ một khoảng $6\\text{ cm}$. Tính độ dài dây $AB$ (cm).',
                hintMd: 'Tính $HA = \\sqrt{10^2 - 6^2} = 8$, rồi nhân đôi ra $AB$.',
                expectedAnswer: '16',
                solutionMd: '$HA = \\sqrt{100 - 36} = 8\\text{ cm} \\Rightarrow AB = 2HA = \\mathbf{16}$ cm.',
              },
            ],
          },
          {
            id: 'g9-toan-c5-l1-d2',
            typeName: 'Dạng 2: Mô hình hai tiếp tuyến cắt nhau (Nền tảng Bài 7 TS10)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Sử dụng $\\triangle OAM$ vuông tại $A$ để tính độ dài tiếp tuyến $MA$ và góc $\\widehat{OMA}$.',
              'Khai thác $OM$ là trung trực của $AB$ để tính $AB = 2AH = 2\\frac{OA\\cdot MA}{OM}$.',
            ],
            examplePromptMd: 'Từ điểm $M$ ngoài $(O; 6\\text{ cm})$ với $OM = 10\\text{ cm}$, kẻ hai tiếp tuyến $MA, MB$. Tính $MA$ và dây $AB$.',
            exampleSolutionMd:
              'Trong $\\triangle OAM$ vuông tại $A$: $MA = \\sqrt{10^2 - 6^2} = \\mathbf{8\\text{ cm}}$.\nGọi $H = OM \\cap AB \\Rightarrow OM \\perp AB$ tại trung điểm $H$.\n$AH = \\frac{OA\\cdot MA}{OM} = \\frac{6\\cdot 8}{10} = 4{,}8\\text{ cm} \\Rightarrow AB = 2AH = \\mathbf{9{,}6\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c5-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $(O; 3\\text{ cm})$, điểm $M$ cách $O$ là $5\\text{ cm}$, kẻ tiếp tuyến $MA$. Tính độ dài $MA$ (cm).',
                hintMd: '$\\triangle OAM$ vuông tại $A$.',
                expectedAnswer: '4',
                solutionMd: '$MA = \\sqrt{5^2 - 3^2} = \\mathbf{4}$ cm.',
              },
              {
                id: 'g9-toan-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ $M$ ngoài $(O; 6\\text{ cm})$ kẻ hai tiếp tuyến $MA, MB$ tạo với nhau góc $\\widehat{AMB} = 60^\\circ$. Tính độ dài $OM$ (cm).',
                hintMd: '$MO$ là phân giác $\\widehat{AMB}$ nên $\\widehat{OMA} = 30^\\circ$.',
                expectedAnswer: '12',
                solutionMd: 'Trong $\\triangle OAM$ vuông tại $A$ có $\\widehat{OMA} = 30^\\circ \\Rightarrow OM = \\frac{OA}{\\sin 30^\\circ} = \\frac{6}{0{,}5} = \\mathbf{12}$ cm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BỘ 3 PYTHAGORE',
          title: 'Nhẩm nhanh bộ 3 cạnh vuông kinh điển & Mẹo $OM \\perp AB$',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Bấm căn bậc hai rườm rà và quên chứng minh $OM$ là trung trực $AB$.',
          proMd: 'Thuộc bộ $(3,4,5)$, $(6,8,10)$, $(5,12,13)$ để nhẩm ngay độ dài dây/tiếp tuyến; hễ thấy 2 tiếp tuyến $MA, MB$ là ghi ngay $OA = OB, MA = MB \\Rightarrow OM$ là trung trực $AB$.',
          traps: [
            'Quên nhân đôi $HA$ khi đề hỏi độ dài cả dây $AB$.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c5-l1-q1',
            questionMd: 'Hai đường tròn $(O; 5\\text{ cm})$ và $(O\'; 3\\text{ cm})$ có $OO\' = 8\\text{ cm}$ thì chúng ở vị trí nào?',
            options: ['Tiếp xúc ngoài', 'Tiếp xúc trong', 'Cắt nhau', 'Ở ngoài nhau'],
            correctIdx: 0,
            explainMd: 'Vì $OO\' = R + r = 5 + 3 = 8\\text{ cm}$ nên hai đường tròn tiếp xúc ngoài.',
          },
        ],
      },
      {
        id: 'g9-toan-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Góc ở tâm · Góc nội tiếp · Độ dài cung & Diện tích hình quạt tròn',
        titleCtst: 'Góc ở tâm, Góc nội tiếp & Độ dài cung, Diện tích hình quạt tròn',
        estimatedMinutes: 5,
        summaryBullets: [
          'Số đo góc ở tâm bằng số đo cung bị chắn; số đo **góc nội tiếp bằng nửa số đo cung bị chắn** (và bằng nửa góc ở tâm cùng chắn một cung); góc nội tiếp chắn nửa đường tròn bằng **$90^\\circ$**.',
          'Chuẩn **Bài 5 Hình học thực tế (CV 14084 TP.HCM)**: nắm trọn bộ 3 hình phẳng gắn với đường tròn: **hình quạt tròn** ($S_q = \\frac{\\pi R^2 n}{360} = \\frac{l\\cdot R}{2}$), **hình viên phân** ($S_{\\text{vp}} = S_q - S_{\\triangle OAB}$), và **hình vành khăn / vành khuyên** ($S = \\pi(R^2 - r^2)$).',
          'Độ dài cung tròn $n^\\circ$: $l = \\frac{\\pi R n}{180}$ (với góc $60^\\circ, 90^\\circ, 120^\\circ$ dễ tính trực tiếp diện tích tam giác đều/vuông cân khi trừ ra hình viên phân).',
        ],
        formulas: [
          { label: 'Độ dài cung & Hình quạt tròn', latex: '$l = \\frac{\\pi R n}{180};\\quad S_q = \\frac{\\pi R^2 n}{360} = \\frac{l \\cdot R}{2}$', note: 'Cả đường tròn ($n=360^\\circ$): $C = 2\\pi R$' },
          { label: 'Hình viên phân & Hình vành khăn', latex: '$S_{\\text{viên phân}} = S_q - S_{\\triangle OAB};\\quad S_{\\text{vành khăn}} = \\pi(R^2 - r^2)$', note: 'Trọng tâm Bài 5 thực tế theo CV 14084/SGDĐT-QLCL' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c5-l2-d1',
            typeName: 'Dạng 1: Tính góc bằng quan hệ góc ở tâm & góc nội tiếp',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định rõ cung bị chắn của góc ở tâm và góc nội tiếp (cung nhỏ hay cung lớn).',
              'Dùng $\\widehat{\\text{nội tiếp}} = \\frac{1}{2}\\widehat{\\text{ở tâm}}$ cùng chắn 1 cung và tính chất góc chắn đường kính $= 90^\\circ$.',
            ],
            examplePromptMd: 'Cho $A, B, C$ thuộc $(O)$ sao cho góc ở tâm $\\widehat{AOB} = 110^\\circ$ ($C$ thuộc cung lớn $AB$). Tính $\\widehat{ACB}$.',
            exampleSolutionMd: 'Góc nội tiếp $\\widehat{ACB}$ và góc ở tâm $\\widehat{AOB}$ cùng chắn cung nhỏ $AB$ nên $\\widehat{ACB} = \\frac{1}{2}\\widehat{AOB} = \\mathbf{55^\\circ}$.',
            practiceItems: [
              {
                id: 'g9-toan-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ nội tiếp $(O)$ với đường kính $BC$ và $\\widehat{B} = 35^\\circ$. Tính số đo $\\widehat{C}$ (độ).',
                hintMd: '$\\widehat{BAC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn).',
                expectedAnswer: '55',
                solutionMd: 'Vì $BC$ là đường kính nên $\\widehat{A} = 90^\\circ \\Rightarrow \\widehat{C} = 90^\\circ - 35^\\circ = \\mathbf{55^\\circ}$.',
              },
              {
                id: 'g9-toan-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trên $(O)$, cung nhỏ $AB$ có số đo $80^\\circ$. Điểm $M$ nằm trên cung lớn $AB$. Tính số đo $\\widehat{AMB}$ (độ).',
                hintMd: 'Góc nội tiếp bằng nửa số đo cung bị chắn.',
                expectedAnswer: '40',
                solutionMd: '$\\widehat{AMB} = \\frac{1}{2}\\text{sđ}\\overset{\\frown}{AB} = \\frac{80^\\circ}{2} = \\mathbf{40^\\circ}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c5-l2-d2',
            typeName: 'Dạng 2: Độ dài cung, diện tích hình quạt & vành khuyên thực tế',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc đúng bán kính $R$ (tránh nhầm với đường kính $d = 2R$) và góc ở tâm $n^\\circ$.',
              'Thay công thức $l = \\frac{\\pi R n}{180}$ hoặc $S_q = \\frac{\\pi R^2 n}{360}$, chú ý giá trị $\\pi$ đề bài yêu cầu.',
            ],
            examplePromptMd: 'Một chiếc quạt giấy mở ra thành hình quạt bán kính $R = 20\\text{ cm}$, góc ở tâm $120^\\circ$. Tính diện tích phần giấy quạt ($\\pi \\approx 3{,}14$, làm tròn 1 chữ số thập phân).',
            exampleSolutionMd: '$S_q = \\frac{\\pi R^2 n}{360} = \\frac{3{,}14 \\cdot 20^2 \\cdot 120}{360} = \\frac{1256}{3} \\approx \\mathbf{418{,}7\\text{ cm}^2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c5-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính diện tích hình quạt tròn ($\\text{cm}^2$, lấy $\\pi \\approx 3{,}14$, làm tròn 1 chữ số thập phân) có bán kính $R = 6\\text{ cm}$, góc ở tâm $60^\\circ$.',
                hintMd: '$S_q = \\frac{3{,}14 \\cdot 6^2 \\cdot 60}{360}$.',
                expectedAnswer: '18.8',
                solutionMd: '$S_q = 3{,}14 \\cdot 6 = 18{,}84 \\approx \\mathbf{18{,}8}\\text{ cm}^2$.',
              },
              {
                id: 'g9-toan-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính diện tích hình vành khuyên ($\\text{cm}^2$, lấy $\\pi \\approx 3{,}14$, làm tròn 1 chữ số thập phân) giới hạn bởi hai đường tròn đồng tâm $R = 5\\text{ cm}$ và $r = 3\\text{ cm}$.',
                hintMd: '$S = \\pi(R^2 - r^2) = 16\\pi$.',
                expectedAnswer: '50.2',
                solutionMd: '$S = 3{,}14 \\cdot (25 - 9) = 3{,}14 \\cdot 16 = 50{,}24 \\approx \\mathbf{50{,}2}\\text{ cm}^2$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TỈ LỆ GÓC',
          title: 'Nhẩm nhanh hình quạt là $\\frac{1}{k}$ hình tròn',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Thay số cồng kềnh vào $\\frac{\\pi R^2 n}{360}$ dễ nhân chia nhầm.',
          proMd: 'Nhẩm ngay: $60^\\circ = \\frac{1}{6}$, $90^\\circ = \\frac{1}{4}$, $120^\\circ = \\frac{1}{3}$, $180^\\circ = \\frac{1}{2}$ hình tròn → tính $\\pi R^2$ rồi chia cho $6, 4, 3, 2$ cực nhanh!',
          traps: [
            'Nhầm mẫu $180$ (công thức độ dài cung $l$) với mẫu $360$ (công thức diện tích quạt $S_q$).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c5-l2-q1',
            questionMd: 'Độ dài cung $90^\\circ$ của đường tròn bán kính $R = 4\\text{ cm}$ là:',
            options: ['$2\\pi\\text{ cm}$', '$4\\pi\\text{ cm}$', '$\\pi\\text{ cm}$', '$8\\pi\\text{ cm}$'],
            correctIdx: 0,
            explainMd: '$l = \\frac{\\pi \\cdot 4 \\cdot 90}{180} = 2\\pi\\text{ cm}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 6 (TRỌNG ĐIỂM BÀI 1 & 2 TS10) ====================
  {
    id: 'g9-toan-c6',
    grade: 9,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 6,
    titleKntt: 'Hàm số $y = ax^2$ ($a \\neq 0$) · Phương trình bậc hai một ẩn & Định lí Viète',
    titleCtst: 'Hàm số $y = ax^2$ · Phương trình bậc hai một ẩn & Định lí Viète',
    ctstRef: 'Chương 6 · CTST Toán 9 Tập 2',
    lessons: [
      {
        id: 'les-toan9-parabol-viete',
        lessonNumber: 1,
        titleKntt: 'Hàm số $y = ax^2$ (Bài 1 TS10) & Phương trình bậc hai một ẩn',
        titleCtst: 'Vẽ Parabol $y = ax^2$ · Công thức nghiệm phương trình bậc hai',
        estimatedMinutes: 6,
        summaryBullets: [
          'Trọng điểm **Bài 1 (1,5đ)** Tuyển sinh 10 TP.HCM: lập bảng giá trị **5 điểm đối xứng** qua trục $Oy$ ($x = -2, -1, 0, 1, 2$ hoặc bội của mẫu số), vẽ Parabol $(P)$ trơn mượt đi qua gốc $O(0;0)$.',
          'Đồ thị $(P): y = ax^2$ quay bề lõm lên trên nếu $a > 0$, quay xuống dưới nếu $a < 0$.',
          'Phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\neq 0$): $\\Delta = b^2 - 4ac$ (hoặc $\\Delta\' = b\'^2 - ac$ với $b\' = \\frac{b}{2}$). Nếu $a\\cdot c < 0$ thì PT luôn có 2 nghiệm trái dấu!',
        ],
        formulas: [
          { label: 'Parabol chuẩn', latex: '$y = ax^2 \\; (a \\neq 0)$', note: 'Nhận trục $Oy$ làm trục đối xứng, đỉnh $O(0;0)$' },
          { label: 'Công thức nghiệm thu gọn', latex: '$\\Delta\' = b\'^2 - ac,\\; x_{1,2} = \\frac{-b\' \\pm \\sqrt{\\Delta\'}}{a}$', note: '$b\' = \\frac{b}{2}$ (dùng khi $b$ chẵn)' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c6-l1-d1',
            typeName: 'Dạng 1 (Bài 1 TS10): Vẽ Parabol $(P): y = ax^2$ & Tìm giao điểm $(P)$ với $(d)$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chọn 5 giá trị $x$ đối xứng sao cho $y$ nguyên đẹp (VD $a = \\frac{1}{2}$ chọn $x \\in \\{-4, -2, 0, 2, 4\\}$).',
              'Lập PT hoành độ giao điểm $ax^2 = mx + n$, giải tìm $x$ rồi thế lại vào $(P)$ hoặc $(d)$ tìm tung độ $y$.',
            ],
            examplePromptMd: 'Tìm tọa độ giao điểm của Parabol $(P): y = \\frac{1}{2}x^2$ và đường thẳng $(d): y = x + 4$.',
            exampleSolutionMd:
              'PT hoành độ giao điểm: $\\frac{1}{2}x^2 = x + 4 \\Leftrightarrow x^2 - 2x - 8 = 0 \\Leftrightarrow (x-4)(x+2) = 0$.\n• Với $x = 4 \\Rightarrow y = 4 + 4 = 8$.\n• Với $x = -2 \\Rightarrow y = -2 + 4 = 2$.\nVậy $(P)$ cắt $(d)$ tại hai điểm $\\mathbf{(4; 8)}$ và $\\mathbf{(-2; 2)}$.',
            practiceItems: [
              {
                id: 'g9-toan-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho Parabol $(P): y = -2x^2$. Điểm $M(m; -8)$ thuộc $(P)$ với $m > 0$. Tìm giá trị của $m$.',
                hintMd: 'Thay $x = m, y = -8$ vào $y = -2x^2$.',
                expectedAnswer: '2',
                solutionMd: '$-2m^2 = -8 \\Leftrightarrow m^2 = 4$. Do $m > 0$ nên $m = \\mathbf{2}$.',
              },
              {
                id: 'g9-toan-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính tổng hoành độ các giao điểm của $(P): y = x^2$ và đường thẳng $(d): y = 3x + 4$.',
                hintMd: 'Lập PT hoành độ $x^2 - 3x - 4 = 0$, giải ra hai nghiệm hoặc dùng $x_1 + x_2 = -b/a$.',
                expectedAnswer: '3',
                solutionMd: 'PT hoành độ $x^2 - 3x - 4 = 0$ có $x_1 = 4, x_2 = -1$. Tổng hoành độ là $4 + (-1) = \\mathbf{3}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c6-l1-d2',
            typeName: 'Dạng 2: Giải PT bậc hai & Bài toán thực tế cổng vòm Parabol',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhẩm nghiệm đặc biệt trước ($a+b+c=0 \\Rightarrow x=1, c/a$; $a-b+c=0 \\Rightarrow x=-1, -c/a$), nếu không thì tính $\\Delta$ hoặc $\\Delta\'$.',
              'Bài cổng Parabol: đặt gốc $O(0;0)$ tại đỉnh cổng, dùng tọa độ chân cổng tìm hệ số $a$.',
            ],
            examplePromptMd: 'Một cổng hình Parabol có bề rộng chân cổng $8\\text{ m}$ và chiều cao $4\\text{ m}$. Chọn hệ trục có gốc $O$ tại đỉnh cổng, trục $Oy$ hướng lên. Hỏi tại vị trí cách trục đối xứng $2\\text{ m}$, chiều cao cổng là bao nhiêu?',
            exampleSolutionMd:
              'Parabol $y = ax^2$ đi qua chân cổng $(4; -4) \\Rightarrow -4 = a\\cdot 4^2 \\Rightarrow a = -\\frac{1}{4}$.\nTại $x = 2$: $y = -\\frac{1}{4}\\cdot 2^2 = -1$.\nChiều cao tính từ mặt đất ($y = -4$): $h = 4 - |-1| = \\mathbf{3\\text{ m}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c6-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Giải phương trình $x^2 - 5x + 6 = 0$ rồi tính tích hai nghiệm.',
                hintMd: '$\\Delta = 25 - 24 = 1$, hai nghiệm là $2$ và $3$.',
                expectedAnswer: '6',
                solutionMd: 'PT có hai nghiệm $x_1 = 2, x_2 = 3$. Tích hai nghiệm là $\\mathbf{6}$.',
              },
              {
                id: 'g9-toan-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một cổng Parabol có phương trình $y = -\\frac{1}{2}x^2$ (đỉnh $O(0;0)$ là đỉnh cổng, mặt đất là đường thẳng $y = -8$). Tính bề rộng chân cổng (mét).',
                hintMd: 'Thay $y = -8$ tìm $x = \\pm x_0$, bề rộng là $2x_0$.',
                expectedAnswer: '8',
                solutionMd: '$-\\frac{1}{2}x^2 = -8 \\Leftrightarrow x^2 = 16 \\Leftrightarrow x = \\pm 4$. Bề rộng chân cổng là $4 - (-4) = \\mathbf{8}$ m.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TRỌNG ĐIỂM BÀI 1 TS10',
          title: 'Quy tắc "5 điểm nguyên + Đầu nhọn 0 điểm" khi vẽ Parabol TP.HCM',
          standardTime: '6 phút',
          proTime: '2 phút',
          standardMd: 'Vẽ Parabol bị nhọn chữ V ở gốc $O(0;0)$ hoặc chọn điểm lẻ làm lệch hình, mất $0{,}25$đ trình bày.',
          proMd: 'Nếu $a = \\pm\\frac{1}{4}$ chọn $x \\in \\{-4,-2,0,2,4\\}$; đặt thước Parabol (hoặc uốn cong tròn đều đáy chữ U tại $O(0;0)$), ghi đủ mũi tên $x, y$, gốc $O$ và tên $(P)$ trên đồ thị.',
          traps: [
            'Tìm giao điểm $(P)$ và $(d)$ xong chỉ kết luận $x_1, x_2$ mà quên tính tung độ $y_1, y_2$ và viết tọa độ điểm $(x; y)$.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c6-l1-q1',
            questionMd: 'Phương trình $3x^2 - 5x + 2 = 0$ có hai nghiệm là:',
            options: ['$x_1 = 1,\\; x_2 = \\frac{2}{3}$', '$x_1 = -1,\\; x_2 = -\\frac{2}{3}$', '$x_1 = 1,\\; x_2 = -\\frac{2}{3}$', '$x_1 = 2,\\; x_2 = \\frac{1}{3}$'],
            correctIdx: 0,
            explainMd: 'Vì $a + b + c = 3 - 5 + 2 = 0$ nên $x_1 = 1$ và $x_2 = \\frac{c}{a} = \\frac{2}{3}$.',
          },
        ],
      },
      {
        id: 'g9-toan-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Định lí Viète (Bài 2 TS10) — Đối xứng, Hạ bậc không đối xứng & Tham số $m$',
        titleCtst: 'Định lí Viète và Ứng dụng trong Bài 2 Tuyển sinh 10 TP.HCM',
        estimatedMinutes: 7,
        summaryBullets: [
          'Trọng điểm **Bài 2 (1,0đ)** Tuyển sinh 10 TP.HCM: **KHÔNG giải phương trình**, tính giá trị biểu thức theo $x_1, x_2$.',
          'Bắt buộc chứng minh phương trình **có hai nghiệm** trước ($\\Delta \\ge 0$ hoặc $a\\cdot c < 0$) rồi mới viết $S = x_1 + x_2 = -\\frac{b}{a}$, $P = x_1 x_2 = \\frac{c}{a}$.',
          'Biểu thức **không đối xứng** (VD $x_1^2 + 3x_2$): dùng kỹ thuật **HẠ BẬC** từ chính phương trình ban đầu $ax_1^2 = -bx_1 - c$ để biến về biểu thức đối xứng!',
        ],
        formulas: [
          { label: 'Định lí Viète', latex: '$S = x_1 + x_2 = -\\frac{b}{a},\\quad P = x_1 x_2 = \\frac{c}{a}$', note: 'Điều kiện bắt buộc: $\\Delta \\ge 0$' },
          { label: 'Biểu thức đối xứng vàng', latex: '$x_1^2 + x_2^2 = S^2 - 2P;\\quad (x_1 - x_2)^2 = S^2 - 4P;\\quad x_1^3 + x_2^3 = S^3 - 3SP$', note: 'Học thuộc để triển khai trong 10 giây' },
          { label: 'Kỹ thuật Hạ Bậc', latex: '$ax_1^2 + bx_1 + c = 0 \\Rightarrow x_1^2 = -\\frac{b}{a}x_1 - \\frac{c}{a}$', note: 'Chìa khóa phá đảo Bài 2 TS10 TP.HCM!' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c6-l2-d1',
            typeName: 'Dạng 1: Tính biểu thức đối xứng KHÔNG giải phương trình',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra $\\Delta > 0$ (hoặc $ac < 0$) để khẳng định PT có hai nghiệm $x_1, x_2$, rồi ghi $S, P$.',
              'Biến đổi biểu thức về $S = x_1 + x_2$ và $P = x_1 x_2$ rồi thay số.',
            ],
            examplePromptMd: 'Không giải phương trình $x^2 - 5x + 3 = 0$, hãy tính $A = x_1^2 + x_2^2 - x_1 x_2$.',
            exampleSolutionMd:
              'Ta có $\\Delta = (-5)^2 - 4\\cdot 1\\cdot 3 = 13 > 0 \\Rightarrow$ PT có 2 nghiệm phân biệt.\nTheo Viète: $S = x_1 + x_2 = 5$, $P = x_1 x_2 = 3$.\n$A = (x_1 + x_2)^2 - 3x_1 x_2 = 5^2 - 3\\cdot 3 = 25 - 9 = \\mathbf{16}$.',
            practiceItems: [
              {
                id: 'g9-toan-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho phương trình $x^2 - 6x + 2 = 0$ có 2 nghiệm $x_1, x_2$. Không giải PT, tính $A = x_1^2 + x_2^2$.',
                hintMd: 'Dùng $S = 6, P = 2$ và $A = S^2 - 2P$.',
                expectedAnswer: '32',
                solutionMd: '$\\Delta\' = 9 - 2 = 7 > 0$. $S = 6, P = 2 \\Rightarrow A = 6^2 - 2\\cdot 2 = \\mathbf{32}$.',
              },
              {
                id: 'g9-toan-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho phương trình $2x^2 - 5x - 1 = 0$ có 2 nghiệm $x_1, x_2$. Không giải PT, tính $B = \\frac{1}{x_1} + \\frac{1}{x_2}$.',
                hintMd: 'Quy đồng $B = \\frac{x_1 + x_2}{x_1 x_2} = \\frac{S}{P}$ với $S = \\frac{5}{2}, P = -\\frac{1}{2}$.',
                expectedAnswer: '-5',
                solutionMd: 'Vì $ac = -2 < 0$ nên PT có 2 nghiệm trái dấu khác $0$. $S = \\frac{5}{2}, P = -\\frac{1}{2} \\Rightarrow B = \\frac{5/2}{-1/2} = \\mathbf{-5}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c6-l2-d2',
            typeName: 'Dạng 2 (Trúng tủ Bài 2 TS10 TP.HCM): Viète KHÔNG đối xứng bằng kỹ thuật HẠ BẬC',
            level: 'VAN_DUNG',
            methodSteps: [
              'Vì $x_1$ là nghiệm nên $ax_1^2 + bx_1 + c = 0 \\Rightarrow$ rút $x_1^2$ theo bậc nhất $x_1$.',
              'Thay vào biểu thức cần tính để ghép thành $k(x_1 + x_2)$ hoặc triệt tiêu thành hằng số rồi áp dụng Viète.',
            ],
            examplePromptMd: 'Cho phương trình $x^2 - 3x - 5 = 0$ có hai nghiệm $x_1, x_2$. Không giải PT, tính $M = x_1^2 + 3x_2 - 1$.',
            exampleSolutionMd:
              'Vì $ac = -5 < 0$ nên PT có 2 nghiệm phân biệt; theo Viète: $x_1 + x_2 = 3, x_1 x_2 = -5$.\nVì $x_1$ là nghiệm nên $x_1^2 - 3x_1 - 5 = 0 \\Rightarrow x_1^2 = 3x_1 + 5$.\nThay vào $M$: $M = (3x_1 + 5) + 3x_2 - 1 = 3(x_1 + x_2) + 4 = 3\\cdot 3 + 4 = \\mathbf{13}$.',
            practiceItems: [
              {
                id: 'g9-toan-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $x^2 - 4x - 2 = 0$ có 2 nghiệm $x_1, x_2$. Không giải PT, tính $K = x_1^2 + 4x_2$.',
                hintMd: 'Hạ bậc: $x_1^2 = 4x_1 + 2$, thay vào $K$ để tạo $4(x_1 + x_2) + 2$.',
                expectedAnswer: '18',
                solutionMd: 'Từ $x_1^2 = 4x_1 + 2$ ta có $K = 4(x_1 + x_2) + 2 = 4\\cdot 4 + 2 = \\mathbf{18}$.',
              },
              {
                id: 'g9-toan-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $x^2 - 5x + 2 = 0$ có 2 nghiệm $x_1, x_2$. Tính $Q = \\frac{x_1^2 - 5x_1 + 6}{x_2} + \\frac{x_2^2 - 5x_2 + 6}{x_1}$.',
                hintMd: 'Thay $x_1^2 - 5x_1 = -2$ và $x_2^2 - 5x_2 = -2$ ngay trên tử số!',
                expectedAnswer: '10',
                solutionMd: 'Vì $x_i^2 - 5x_i = -2$ nên mỗi tử số đều bằng $-2 + 6 = 4$.\n$Q = 4\\left(\\frac{1}{x_2} + \\frac{1}{x_1}\\right) = 4\\cdot\\frac{S}{P} = 4\\cdot\\frac{5}{2} = \\mathbf{10}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c6-l2-d3',
            typeName: 'Dạng 3: Tìm tham số $m$ thỏa điều kiện nghiệm / Tương giao $(P)$ và $(d)$',
            level: 'NANG_CAO',
            methodSteps: [
              'Tìm điều kiện $m$ để $\\Delta > 0$ (2 nghiệm phân biệt) hoặc $\\Delta = 0$ (tiếp xúc).',
              'Biểu diễn hệ thức đề cho theo $S(m), P(m)$, giải tìm $m$ và **đối chiếu lại điều kiện $\\Delta$**.',
            ],
            examplePromptMd: 'Tìm $m$ để phương trình $x^2 - 2mx + m^2 - 1 = 0$ có 2 nghiệm phân biệt thỏa $x_1^2 + x_2^2 = 10$.',
            exampleSolutionMd:
              '$\\Delta\' = m^2 - (m^2 - 1) = 1 > 0$ với mọi $m$.\nTheo Viète: $S = 2m, P = m^2 - 1$.\n$x_1^2 + x_2^2 = 10 \\Leftrightarrow S^2 - 2P = 10 \\Leftrightarrow 4m^2 - 2(m^2 - 1) = 10 \\Leftrightarrow 2m^2 = 8 \\Leftrightarrow m = \\mathbf{\\pm 2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c6-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $m$ để đường thẳng $(d): y = 2x + m$ tiếp xúc với Parabol $(P): y = x^2$.',
                hintMd: 'PT hoành độ $x^2 - 2x - m = 0$ có nghiệm kép $\\Leftrightarrow \\Delta\' = 0$.',
                expectedAnswer: '-1',
                solutionMd: '$\\Delta\' = (-1)^2 - 1\\cdot(-m) = 1 + m = 0 \\Leftrightarrow m = \\mathbf{-1}$.',
              },
              {
                id: 'g9-toan-c6-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm $m > 0$ để phương trình $x^2 - 2x + m - 3 = 0$ có 2 nghiệm phân biệt thỏa $x_1^2 + x_2^2 = 8$.',
                hintMd: 'Điều kiện $\\Delta\' = 4 - m > 0 \\Leftrightarrow m < 4$. Dùng $S^2 - 2P = 8$.',
                expectedAnswer: '1',
                solutionMd: 'Điều kiện $m < 4$. $S = 2, P = m - 3$.\n$4 - 2(m - 3) = 8 \\Leftrightarrow 10 - 2m = 8 \\Leftrightarrow m = \\mathbf{1}$ (thỏa $0 < m < 4$).',
              },
            ],
          },
        ],
        trick: {
          tag: 'CASIO STO A, B',
          title: 'Lưu 2 nghiệm vào A, B trên Casio 580VNX để kiểm chứng Viète 100%',
          standardTime: '5 phút',
          proTime: '45 giây',
          standardMd: 'Biến đổi đại số xong dễ sai dấu ở $-\\frac{b}{a}$ hoặc quên bình phương hệ số.',
          proMd: 'Giải PT trên Casio `MENU 9 → 2 → 2`, bấm `STO A` cho $x_1$, `STO B` cho $x_2$, thoát ra bấm trực tiếp biểu thức cần tính theo `A, B` để đối chiếu đáp số 100% trước khi nộp bài!',
          traps: [
            'Quên chứng minh $\\Delta \\ge 0$ (hoặc $ac < 0$) trước khi áp dụng định lí Viète — bị trừ ngay $0{,}25$đ trong barem Sở TP.HCM!',
            'Lấy nhầm $S = \\frac{b}{a}$ (quên dấu trừ!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c6-l2-q1',
            questionMd: 'Với phương trình $3x^2 + 6x - 2 = 0$, giá trị $S = x_1 + x_2$ và $P = x_1 x_2$ lần lượt là:',
            options: ['$S = -2,\\; P = -\\frac{2}{3}$', '$S = 2,\\; P = -\\frac{2}{3}$', '$S = -6,\\; P = -2$', '$S = -2,\\; P = \\frac{2}{3}$'],
            correctIdx: 0,
            explainMd: '$S = -\\frac{6}{3} = -2$ và $P = \\frac{-2}{3} = -\\frac{2}{3}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 7 (BÀI 3 TS10) ====================
  {
    id: 'g9-toan-c7',
    grade: 9,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 7,
    titleKntt: 'Tần số và Tần số tương đối',
    titleCtst: 'Một số yếu tố thống kê (Bảng & Biểu đồ tần số)',
    ctstRef: 'Chương 7 · CTST Toán 9 Tập 2',
    lessons: [
      {
        id: 'g9-toan-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Bảng tần số, Tần số tương đối & Biểu đồ (Bài 3 TS10)',
        titleCtst: 'Bảng tần số và Biểu đồ tần số, Tần số tương đối',
        estimatedMinutes: 4,
        summaryBullets: [
          'Tần số $m_i$ là số lần xuất hiện của giá trị $x_i$; cỡ mẫu $N = m_1 + m_2 + \\dots + m_k$.',
          'Tần số tương đối: $f_i = \\frac{m_i}{N} \\cdot 100\\%$; tổng mọi tần số tương đối luôn bằng **$100\\%$**.',
          'Trên biểu đồ hình quạt tròn: góc ở tâm ứng với $f_i\\%$ là $\\alpha_i = \\frac{f_i}{100} \\cdot 360^\\circ$.',
        ],
        formulas: [
          { label: 'Tần số tương đối', latex: '$f_i = \\frac{m_i}{N}\\cdot 100\\%$', note: '$\\sum f_i = 100\\%$' },
          { label: 'Góc quạt tròn', latex: '$\\alpha_i = \\frac{m_i}{N}\\cdot 360^\\circ$', note: 'Tổng các góc ở tâm bằng $360^\\circ$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c7-l1-d1',
            typeName: 'Dạng 1: Tính tần số tương đối & Góc quạt tròn từ bảng/biểu đồ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Cộng tổng tần số tìm cỡ mẫu $N$ (nếu đề chưa cho sẵn).',
              'Áp dụng $f_i = \\frac{m_i}{N}\\cdot 100\\%$ hoặc suy ngược $m_i = \\frac{\\alpha_i}{360^\\circ}\\cdot N$.',
            ],
            examplePromptMd: 'Lớp 9A có $40$ học sinh, trong đó $10$ học sinh đạt điểm $9$. Tính tần số tương đối và góc ở tâm trên biểu đồ hình quạt tròn của nhóm điểm $9$.',
            exampleSolutionMd: 'Tần số tương đối: $f = \\frac{10}{40}\\cdot 100\\% = \\mathbf{25\\%}$.\nGóc ở tâm: $\\alpha = 25\\% \\cdot 360^\\circ = \\mathbf{90^\\circ}$.',
            practiceItems: [
              {
                id: 'g9-toan-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khảo sát $50$ học sinh, có $15$ bạn đi xe buýt. Tính tần số tương đối (%) của học sinh đi xe buýt.',
                hintMd: 'Tính $\\frac{15}{50}\\cdot 100$.',
                expectedAnswer: '30',
                solutionMd: '$f = \\frac{15}{50}\\cdot 100\\% = \\mathbf{30}\\%$.',
              },
              {
                id: 'g9-toan-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Biểu đồ hình quạt biểu diễn $200$ học sinh khối 9, nhóm Giỏi chiếm góc ở tâm $72^\\circ$. Có bao nhiêu học sinh Giỏi?',
                hintMd: 'Số HS Giỏi $= \\frac{72}{360}\\cdot 200$.',
                expectedAnswer: '40',
                solutionMd: 'Tỉ lệ $= \\frac{72}{360} = 20\\% \\Rightarrow$ số HS Giỏi $= 20\\% \\cdot 200 = \\mathbf{40}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c7-l1-d2',
            typeName: 'Dạng 2 (Bài 3 TS10): Khôi phục bảng tần số khuyết số liệu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng quan hệ $N = \\frac{m_i}{f_i\\%}$ để tìm cỡ mẫu tổng $N$ trước (nếu ẩn $N$).',
              'Dùng tổng tần số $= N$ và tổng phần trăm $= 100\\%$ để điền các ô còn thiếu.',
            ],
            examplePromptMd: 'Bảng thống kê $80$ HS gồm 4 mức A, B, C, D: mức A chiếm $15\\%$, mức B có $28$ em, mức C chiếm $30\\%$. Tính số HS mức D.',
            exampleSolutionMd: 'Số HS mức A: $15\\%\\cdot 80 = 12$; mức C: $30\\%\\cdot 80 = 24$.\nSố HS mức D: $80 - (12 + 28 + 24) = \\mathbf{16}$ học sinh.',
            practiceItems: [
              {
                id: 'g9-toan-c7-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Lớp có $40$ HS: điểm $10$ chiếm $10\\%$, điểm $9$ chiếm $25\\%$, điểm $8$ có $14$ HS, còn lại là điểm $7$. Có bao nhiêu HS đạt điểm $7$?',
                hintMd: 'Tính số HS điểm 10 ($4$) và điểm 9 ($10$), rồi lấy $40$ trừ tổng.',
                expectedAnswer: '12',
                solutionMd: 'Số HS điểm 7 $= 40 - (4 + 10 + 14) = \\mathbf{12}$.',
              },
              {
                id: 'g9-toan-c7-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong một khảo sát, có $18$ người chọn phương án X, chiếm $36\\%$ tổng số người tham gia. Hỏi tổng số người được khảo sát là bao nhiêu?',
                hintMd: '$N = \\frac{18}{0{,}36}$.',
                expectedAnswer: '50',
                solutionMd: '$N = 18 : 36\\% = \\mathbf{50}$ người.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHECK TỔNG 100%',
          title: 'Kiểm tra ngược $\\sum m_i = N$ và $\\sum f_i = 100\\%$',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Tính nhầm một ô trong bảng tần số dẫn tới sai dây chuyền câu hỏi xác suất phía sau.',
          proMd: 'Vừa lập xong bảng tần số/tần số tương đối, cộng ngay cột tần số xem có đúng $N$ và cột tỉ lệ có tròn $100\\%$ không — phát hiện sai sót tức thì!',
          traps: [
            'Quên ghi ký hiệu `%` ở bảng tần số tương đối hoặc nhầm độ sang phần trăm.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c7-l1-q1',
            questionMd: 'Tổng tất cả các tần số tương đối của một mẫu dữ liệu luôn bằng:',
            options: ['$100\\%$', '$N$', '$360^\\circ$', '$50\\%$'],
            correctIdx: 0,
            explainMd: '$\\sum f_i = \\frac{\\sum m_i}{N}\\cdot 100\\% = \\frac{N}{N}\\cdot 100\\% = 100\\%$.',
          },
        ],
      },
      {
        id: 'g9-toan-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Bảng tần số ghép nhóm & Biểu đồ tần số tương đối ghép nhóm',
        titleCtst: 'Bảng tần số ghép nhóm & Biểu đồ tần số tương đối ghép nhóm',
        estimatedMinutes: 4,
        summaryBullets: [
          'Nhóm số liệu dạng nửa khoảng $[a; b)$ bao gồm các giá trị $a \\le x < b$ (lấy đầu mút trái $a$, KHÔNG lấy đầu mút phải $b$).',
          'Độ rộng nhóm $L = b - a$; **giá trị đại diện** của nhóm $[a; b)$ là trung bình cộng $c = \\frac{a + b}{2}$.',
          'Ước lượng số trung bình mẫu ghép nhóm: $\\bar{x} = \\frac{m_1 c_1 + m_2 c_2 + \\dots + m_k c_k}{N}$.',
        ],
        formulas: [
          { label: 'Giá trị đại diện nhóm $[a;b)$', latex: '$c_i = \\frac{a + b}{2}$', note: 'Dùng tính số trung bình xấp xỉ' },
          { label: 'Số trung bình ghép nhóm', latex: '$\\bar{x} = \\frac{1}{N}\\sum_{i=1}^{k} m_i c_i$', note: '$N = \\sum m_i$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c7-l2-d1',
            typeName: 'Dạng 1: Đọc bảng ghép nhóm & Tính tần số tương đối tích lũy',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định đúng các nhóm thỏa điều kiện "từ $a$ trở lên" hay "dưới $b$" (nhớ $[a; b)$ không chứa $b$).',
              'Cộng tần số các nhóm thỏa mãn rồi chia cho cỡ mẫu $N$.',
            ],
            examplePromptMd: 'Chiều cao $40$ HS chia 4 nhóm: $[150;155): 8$; $[155;160): 12$; $[160;165): 14$; $[165;170): 6$. Tính tỉ lệ HS cao từ $160\\text{ cm}$ trở lên.',
            exampleSolutionMd: 'Số HS cao từ $160\\text{ cm}$ trở lên gồm 2 nhóm cuối: $14 + 6 = 20$ em.\nTỉ lệ: $\\frac{20}{40}\\cdot 100\\% = \\mathbf{50\\%}$.',
            practiceItems: [
              {
                id: 'g9-toan-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm giá trị đại diện của nhóm số liệu $[155; 165)$.',
                hintMd: 'Lấy trung bình cộng hai đầu mút $\\frac{155 + 165}{2}$.',
                expectedAnswer: '160',
                solutionMd: '$c = \\frac{155 + 165}{2} = \\mathbf{160}$.',
              },
              {
                id: 'g9-toan-c7-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Khối lượng $50$ sản phẩm: $[200;210)$ có $12$, $[210;220)$ có $18$, còn lại ở $[220;230)$. Tần số tương đối (%) của nhóm $[220;230)$ là bao nhiêu?',
                hintMd: 'Tần số nhóm cuối $= 50 - 12 - 18 = 20$.',
                expectedAnswer: '40',
                solutionMd: 'Tần số $= 20 \\Rightarrow f = \\frac{20}{50}\\cdot 100\\% = \\mathbf{40}\\%$.',
              },
            ],
          },
          {
            id: 'g9-toan-c7-l2-d2',
            typeName: 'Dạng 2: Ước lượng số trung bình & Phân tích biểu đồ ghép nhóm',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính giá trị đại diện $c_i$ cho từng nhóm $[a_i; b_i)$.',
              'Nhân $m_i \\cdot c_i$, cộng tổng rồi chia cho $N$.',
            ],
            examplePromptMd: 'Điểm kiểm tra $20$ HS: $[4;6): 4$; $[6;8): 10$; $[8;10): 6$. Tính điểm trung bình ước lượng.',
            exampleSolutionMd: 'Giá trị đại diện: $5, 7, 9$.\n$\\bar{x} = \\frac{4\\cdot 5 + 10\\cdot 7 + 6\\cdot 9}{20} = \\frac{144}{20} = \\mathbf{7{,}2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thời gian chạy $100\\text{ m}$ (giây) của $20$ HS: $[10;12)$ có $5$ HS, $[12;14)$ có $15$ HS. Tính thời gian trung bình ước lượng (giây).',
                hintMd: 'Giá trị đại diện là $11$ và $13$.',
                expectedAnswer: '12.5',
                solutionMd: '$\\bar{x} = \\frac{5\\cdot 11 + 15\\cdot 13}{20} = \\frac{250}{20} = \\mathbf{12{,}5}$ giây.',
              },
              {
                id: 'g9-toan-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Lớp có $40$ HS, biểu đồ tần số tương đối ghép nhóm cho thấy nhóm điểm $[8;10)$ chiếm $35\\%$, nhóm $[6;8)$ chiếm $45\\%$, còn lại dưới $6$. Có bao nhiêu HS đạt từ $6$ điểm trở lên?',
                hintMd: 'Tổng tỉ lệ từ $6$ điểm trở lên là $35\\% + 45\\% = 80\\%$.',
                expectedAnswer: '32',
                solutionMd: 'Số HS đạt từ $6$ trở lên: $80\\% \\cdot 40 = \\mathbf{32}$ học sinh.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC NGOẶC VUÔNG',
          title: 'Phân loại chính xác giá trị nằm đúng mốc ranh giới',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Đếm nhầm số liệu bằng đúng đầu mút $160$ vào nhóm $[155; 160)$.',
          proMd: 'Nhớ câu thần chú: **"Vuông lấy, Tròn bỏ"** — số $160$ thuộc $[160; 165)$, KHÔNG thuộc $[155; 160)$.',
          traps: [
            'Vẽ biểu đồ tần số ghép nhóm các cột bị tách rời nhau (đúng chuẩn phải vẽ các cột **liền kề nhau**).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c7-l2-q1',
            questionMd: 'Giá trị $x = 160$ thuộc nhóm số liệu nào dưới đây?',
            options: ['$[160; 165)$', '$[155; 160)$', '$[150; 155)$', 'Thuộc cả hai nhóm $[155;160)$ và $[160;165)$'],
            correctIdx: 0,
            explainMd: 'Nửa khoảng $[155; 160)$ gồm $155 \\le x < 160$; còn $[160; 165)$ gồm $160 \\le x < 165$, nên $160 \\in [160; 165)$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 8 (BÀI 3b TS10) ====================
  {
    id: 'g9-toan-c8',
    grade: 9,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 8,
    titleKntt: 'Xác suất của biến cố trong một số mô hình đơn giản',
    titleCtst: 'Một số yếu tố xác suất (Phép thử ngẫu nhiên & Không gian mẫu)',
    ctstRef: 'Chương 8 · CTST Toán 9 Tập 2',
    lessons: [
      {
        id: 'g9-toan-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Phép thử ngẫu nhiên & Không gian mẫu $\\Omega$',
        titleCtst: 'Không gian mẫu và Biến cố',
        estimatedMinutes: 4,
        summaryBullets: [
          'Không gian mẫu $\\Omega$ là tập hợp tất cả các kết quả có thể xảy ra của phép thử ngẫu nhiên; số phần tử kí hiệu $n(\\Omega)$.',
          'Khi gieo 2 lần / chọn lần lượt (có thứ tự): dùng bảng 2 chiều hoặc sơ đồ cây, $(a; b) \\neq (b; a)$.',
          'Khi rút **đồng thời 2 vật** (không kể thứ tự) từ $n$ vật phân biệt: số cặp là $n(\\Omega) = \\frac{n(n-1)}{2}$.',
        ],
        formulas: [
          { label: 'Chọn có thứ tự (có lặp)', latex: '$n(\\Omega) = n_1 \\cdot n_2$', note: 'VD: Gieo 2 xúc xắc $\\Rightarrow 6\\cdot 6 = 36$' },
          { label: 'Rút đồng thời 2 từ n vật', latex: '$n(\\Omega) = \\frac{n(n-1)}{2}$', note: 'Không phân biệt thứ tự $\\{a,b\\} = \\{b,a\\}$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c8-l1-d1',
            typeName: 'Dạng 1: Liệt kê không gian mẫu & Đếm $n(\\Omega)$ có thứ tự',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định phép thử gồm mấy bước độc lập và số khả năng của mỗi bước.',
              'Liệt kê theo thứ tự từ điển hoặc kẻ bảng hai chiều để không sót, không trùng.',
            ],
            examplePromptMd: 'Gieo một đồng xu cân đối $2$ lần liên tiếp. Viết không gian mẫu $\\Omega$ và tìm $n(\\Omega)$.',
            exampleSolutionMd: '$\\Omega = \\{SS;\\; SN;\\; NS;\\; NN\\} \\Rightarrow n(\\Omega) = \\mathbf{4}$.',
            practiceItems: [
              {
                id: 'g9-toan-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Gieo một con xúc xắc cân đối $2$ lần liên tiếp. Số phần tử không gian mẫu $n(\\Omega)$ là bao nhiêu?',
                hintMd: 'Mỗi lần gieo có $6$ kết quả độc lập.',
                expectedAnswer: '36',
                solutionMd: '$n(\\Omega) = 6 \\times 6 = \\mathbf{36}$.',
              },
              {
                id: 'g9-toan-c8-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chọn ngẫu nhiên một số tự nhiên có $2$ chữ số từ $10$ đến $99$. Tìm số phần tử không gian mẫu $n(\\Omega)$.',
                hintMd: 'Công thức đếm số nguyên từ $a$ đến $b$: $b - a + 1$.',
                expectedAnswer: '90',
                solutionMd: '$n(\\Omega) = 99 - 10 + 1 = \\mathbf{90}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c8-l1-d2',
            typeName: 'Dạng 2: Phân biệt rút đồng thời vs rút lần lượt',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc kỹ từ khóa: **"đồng thời / cùng lúc"** (không thứ tự: $\\{1,2\\}$) vs **"lần lượt"** (có thứ tự: $(1;2) \\neq (2;1)$).',
              'Liệt kê cặp $(i, j)$ với $i < j$ khi rút đồng thời để tuyệt đối không trùng lặp.',
            ],
            examplePromptMd: 'Hộp có $3$ thẻ ghi số $1, 2, 3$. So sánh $n(\\Omega)$ khi rút đồng thời $2$ thẻ và khi rút lần lượt $2$ thẻ không hoàn lại.',
            exampleSolutionMd:
              '• Rút đồng thời: $\\Omega_1 = \\{\\{1,2\\}; \\{1,3\\}; \\{2,3\\}\\} \\Rightarrow n(\\Omega_1) = 3$.\n• Rút lần lượt không hoàn lại: $\\Omega_2 = \\{(1;2), (2;1), (1;3), (3;1), (2;3), (3;2)\\} \\Rightarrow n(\\Omega_2) = 6$.',
            practiceItems: [
              {
                id: 'g9-toan-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hộp có $4$ viên bi khác màu (Đỏ, Xanh, Vàng, Trắng). Rút đồng thời $2$ viên bi. Tìm $n(\\Omega)$.',
                hintMd: 'Dùng $\\frac{4\\cdot 3}{2}$ hoặc liệt kê các cặp không thứ tự.',
                expectedAnswer: '6',
                solutionMd: '$n(\\Omega) = \\frac{4 \\cdot 3}{2} = \\mathbf{6}$ cặp.',
              },
              {
                id: 'g9-toan-c8-l1-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Gieo đồng thời $1$ đồng xu và $1$ con xúc xắc. Số phần tử không gian mẫu là bao nhiêu?',
                hintMd: 'Đồng xu có $2$ khả năng, xúc xắc có $6$ khả năng.',
                expectedAnswer: '12',
                solutionMd: '$n(\\Omega) = 2 \\times 6 = \\mathbf{12}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'LIỆT KÊ KHÔNG SÓT',
          title: 'Quy tắc $i < j$ khi liệt kê chọn đồng thời 2 phần tử',
          standardTime: '2 phút',
          proTime: '30 giây',
          standardMd: 'Liệt kê lộn xộn dễ bị đếm trùng $(2;3)$ và $(3;2)$ khi bài toán là rút đồng thời.',
          proMd: 'Luôn cố định phần tử nhỏ đứng trước: $(1,2), (1,3), (1,4), (2,3), (2,4), (3,4)$ và kiểm chứng lại bằng công thức $\\frac{n(n-1)}{2}$.',
          traps: [
            'Nhầm "lần lượt có hoàn lại" ($n^2$) với "lần lượt không hoàn lại" ($n(n-1)$).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c8-l1-q1',
            questionMd: 'Gieo đồng thời $3$ đồng xu cân đối. Số phần tử của không gian mẫu là:',
            options: ['$8$', '$6$', '$3$', '$9$'],
            correctIdx: 0,
            explainMd: '$n(\\Omega) = 2 \\times 2 \\times 2 = 2^3 = 8$.',
          },
        ],
      },
      {
        id: 'g9-toan-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Tính xác suất của biến cố (Bài 3b TS10 TP.HCM)',
        titleCtst: 'Xác suất của biến cố',
        estimatedMinutes: 5,
        summaryBullets: [
          'Khi các kết quả trong $\\Omega$ đồng khả năng, xác suất biến cố $A$ là $P(A) = \\frac{n(A)}{n(\\Omega)}$ ($0 \\le P(A) \\le 1$).',
          'Mẹo mạnh cho câu chứa **"ít nhất 1"**: tính xác suất biến cố đối $\\overline{A}$ rồi lấy $P(A) = 1 - P(\\overline{A})$.',
          'Trong bài thi TS10 TP.HCM, cần trình bày rõ: **(1) Mô tả / đếm $n(\\Omega)$** → **(2) Liệt kê kết quả thuận lợi & đếm $n(A)$** → **(3) Tính $P(A)$ tối giản**.',
        ],
        formulas: [
          { label: 'Xác suất cổ điển', latex: '$P(A) = \\frac{n(A)}{n(\\Omega)}$', note: 'Luôn rút gọn phân số tối giản' },
          { label: 'Biến cố đối', latex: '$P(A) = 1 - P(\\overline{A})$', note: 'Dùng khi gặp từ khóa "ít nhất 1"' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c8-l2-d1',
            typeName: 'Dạng 1: Xác suất xúc xắc, đồng xu & thẻ số',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $n(\\Omega)$ và khẳng định các kết quả là đồng khả năng.',
              'Liệt kê đầy đủ các kết quả thuận lợi cho biến cố $A$, đếm $n(A)$ và tính $\\frac{n(A)}{n(\\Omega)}$.',
            ],
            examplePromptMd: 'Gieo $2$ con xúc xắc cân đối. Tính xác suất của biến cố $A$: "Tổng số chấm trên hai mặt bằng $7$".',
            exampleSolutionMd:
              '$n(\\Omega) = 36$. Các cặp có tổng bằng $7$: $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1) \\Rightarrow n(A) = 6$.\nVậy $P(A) = \\frac{6}{36} = \\mathbf{\\frac{1}{6}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Gieo $2$ con xúc xắc cân đối. Tính xác suất tổng số chấm bằng $9$ (viết phân số tối giản `a/b`).',
                hintMd: 'Liệt kê các cặp tổng bằng $9$: $(3;6), (4;5), (5;4), (6;3)$.',
                expectedAnswer: '1/9',
                solutionMd: '$n(\\Omega) = 36$, $n(A) = 4 \\Rightarrow P(A) = \\frac{4}{36} = \\mathbf{1/9}$.',
              },
              {
                id: 'g9-toan-c8-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Rút ngẫu nhiên $1$ thẻ từ hộp gồm $20$ thẻ đánh số $1$ đến $20$. Tính xác suất rút được số chia hết cho $4$ (viết phân số `a/b`).',
                hintMd: 'Các số chia hết cho $4$ là $4, 8, 12, 16, 20$.',
                expectedAnswer: '1/4',
                solutionMd: '$n(\\Omega) = 20, n(A) = 5 \\Rightarrow P(A) = \\frac{5}{20} = \\mathbf{1/4}$.',
              },
            ],
          },
          {
            id: 'g9-toan-c8-l2-d2',
            typeName: 'Dạng 2 (Bài 3b TS10): Rút 2 thẻ đồng thời & Biến cố đối "ít nhất 1"',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $n(\\Omega)$ theo đúng bản chất đồng thời hay lần lượt.',
              'Với biến cố "ít nhất 1" hoặc "tích chẵn", đếm phần bù (không có cái nào / tích lẻ) rồi lấy $1 - P(\\overline{A})$.',
            ],
            examplePromptMd: 'Hộp có $4$ thẻ ghi số $1, 2, 3, 4$. Rút đồng thời $2$ thẻ. Tính xác suất để tích hai số là số chẵn.',
            exampleSolutionMd:
              '$n(\\Omega) = \\frac{4\\cdot 3}{2} = 6$. Tích lẻ chỉ khi cả hai thẻ đều lẻ: chỉ có cặp $\\{1; 3\\}$ ($1$ kết quả).\nVậy $n(A) = 6 - 1 = 5 \\Rightarrow P(A) = \\mathbf{\\frac{5}{6}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Túi có $5$ thẻ đánh số $1, 2, 3, 4, 5$. Rút đồng thời $2$ thẻ. Tính xác suất tổng hai số trên thẻ là số lẻ (phân số `a/b`).',
                hintMd: '$n(\\Omega) = 10$. Tổng lẻ khi rút $1$ số lẻ ($\\{1,3,5\\}$) và $1$ số chẵn ($\\{2,4\\}$): $3\\cdot 2 = 6$ cặp.',
                expectedAnswer: '3/5',
                solutionMd: '$n(\\Omega) = \\frac{5\\cdot 4}{2} = 10$; $n(A) = 3\\cdot 2 = 6 \\Rightarrow P(A) = \\frac{6}{10} = \\mathbf{3/5}$.',
              },
              {
                id: 'g9-toan-c8-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Gieo $3$ đồng xu cân đối. Tính xác suất để có **ít nhất $1$ mặt sấp** (phân số `a/b`).',
                hintMd: 'Biến cố đối là cả $3$ đồng xu đều ngửa ($NNN$), chỉ có $1$ kết quả trên $8$.',
                expectedAnswer: '7/8',
                solutionMd: '$n(\\Omega) = 8$. Biến cố đối $\\overline{A} = \\{NNN\\} \\Rightarrow P(\\overline{A}) = \\frac{1}{8} \\Rightarrow P(A) = 1 - \\frac{1}{8} = \\mathbf{7/8}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MẸO XÚC XẮC',
          title: 'Quy tắc đối xứng tổng 2 xúc xắc ($2 \\to 12$)',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Liệt kê từng cặp trên $36$ ô tốn thời gian và dễ đếm thiếu.',
          proMd: 'Số cách ra tổng $S = 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12$ tăng giảm đều như hình tháp: **$1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1$** (đỉnh tại tổng $7$ có $6$ cách)!',
          traps: [
            'Quên câu khẳng định các kết quả có cùng khả năng xảy ra khi trình bày tự luận.',
            'Viết kết quả xác suất lớn hơn $1$ (luôn kiểm tra $0 \\le P(A) \\le 1$).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c8-l2-q1',
            questionMd: 'Xác suất của biến cố chắc chắn và biến cố không thể lần lượt là:',
            options: ['$1$ và $0$', '$0$ và $1$', '$100$ và $0$', '$0{,}5$ và $0$'],
            correctIdx: 0,
            explainMd: 'Biến cố chắc chắn có $P = 1$, biến cố không thể có $P = 0$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 9 (BÀI 7 TS10 TP.HCM) ====================
  {
    id: 'g9-toan-c9',
    grade: 9,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 9,
    titleKntt: 'Đường tròn ngoại tiếp và Đường tròn nội tiếp · Tứ giác nội tiếp',
    titleCtst: 'Tứ giác nội tiếp · Đa giác đều (Trọng điểm Bài 7 TS10)',
    ctstRef: 'Chương 9 · CTST Toán 9 Tập 2',
    lessons: [
      {
        id: 'g9-toan-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Đường tròn ngoại tiếp, Đường tròn nội tiếp tam giác & Đa giác đều',
        titleCtst: 'Đường tròn ngoại tiếp, nội tiếp & Đa giác đều, Phép quay',
        estimatedMinutes: 5,
        summaryBullets: [
          'Tâm đường tròn ngoại tiếp là giao 3 đường **trung trực**; tâm đường tròn nội tiếp là giao 3 đường **phân giác trong**.',
          'Tam giác vuông cạnh huyền $c$, hai cạnh góc vuông $a, b$: $R = \\frac{c}{2}$ và $r = \\frac{a + b - c}{2}$.',
          'Đa giác đều $n$ cạnh nội tiếp $(O; R)$ luôn bất biến qua phép quay tâm $O$ góc $\\frac{360^\\circ}{n}$; lục giác đều có cạnh bằng đúng bán kính $a = R$.',
        ],
        formulas: [
          { label: 'Tam giác đều cạnh $a$', latex: '$R = \\frac{a\\sqrt{3}}{3},\\quad r = \\frac{a\\sqrt{3}}{6}$', note: '$R = 2r$' },
          { label: 'Tam giác vuông ($c$ huyền)', latex: '$R = \\frac{c}{2},\\quad r = \\frac{a + b - c}{2}$', note: 'Diện tích $S = p\\cdot r$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c9-l1-d1',
            typeName: 'Dạng 1: Tính bán kính $R, r$ của tam giác vuông và tam giác đều',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhận diện dạng tam giác đặc biệt (vuông hoặc đều) để chọn công thức nhanh.',
              'Với tam giác bất kỳ có diện tích $S$ và nửa chu vi $p$: dùng $r = \\frac{S}{p}$.',
            ],
            examplePromptMd: 'Tính bán kính đường tròn ngoại tiếp $R$ và nội tiếp $r$ của tam giác đều cạnh $a = 6\\text{ cm}$.',
            exampleSolutionMd: '$R = \\frac{6\\sqrt{3}}{3} = \\mathbf{2\\sqrt{3}\\text{ cm}}$; $r = \\frac{6\\sqrt{3}}{6} = \\mathbf{\\sqrt{3}\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ vuông tại $A$ có $AB = 6\\text{ cm}, AC = 8\\text{ cm}$. Tính bán kính đường tròn ngoại tiếp $R$ (cm).',
                hintMd: 'Tính cạnh huyền $BC$ theo Pythagore rồi chia đôi.',
                expectedAnswer: '5',
                solutionMd: '$BC = \\sqrt{6^2 + 8^2} = 10\\text{ cm} \\Rightarrow R = \\frac{10}{2} = \\mathbf{5}$ cm.',
              },
              {
                id: 'g9-toan-c9-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\triangle ABC$ vuông tại $A$ có $AB = 6\\text{ cm}, AC = 8\\text{ cm}$. Tính bán kính đường tròn nội tiếp $r$ (cm).',
                hintMd: 'Dùng $r = \\frac{AB + AC - BC}{2}$ (hoặc $r = \\frac{S}{p}$).',
                expectedAnswer: '2',
                solutionMd: '$r = \\frac{6 + 8 - 10}{2} = \\mathbf{2}$ cm.',
              },
            ],
          },
          {
            id: 'g9-toan-c9-l1-d2',
            typeName: 'Dạng 2: Đa giác đều nội tiếp & Phép quay giữ nguyên hình',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chia đa giác đều $n$ cạnh thành $n$ tam giác cân đỉnh $O$ có góc ở đỉnh $\\frac{360^\\circ}{n}$.',
              'Hình vuông nội tiếp $(O; R)$ có cạnh $a = R\\sqrt{2}$; lục giác đều có cạnh $a = R$.',
            ],
            examplePromptMd: 'Tính diện tích lục giác đều nội tiếp đường tròn $(O; 4\\text{ cm})$.',
            exampleSolutionMd: 'Lục giác đều chia thành $6$ tam giác đều cạnh $R = 4\\text{ cm}$.\n$S = 6\\cdot \\frac{4^2\\sqrt{3}}{4} = \\mathbf{24\\sqrt{3}\\text{ cm}^2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c9-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một hình vuông nội tiếp đường tròn bán kính $R = 5\\sqrt{2}\\text{ cm}$. Tính độ dài cạnh hình vuông (cm).',
                hintMd: 'Đường chéo hình vuông bằng đường kính $2R$, nên cạnh $a = R\\sqrt{2}$.',
                expectedAnswer: '10',
                solutionMd: '$a = R\\sqrt{2} = 5\\sqrt{2}\\cdot\\sqrt{2} = \\mathbf{10}$ cm.',
              },
              {
                id: 'g9-toan-c9-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Góc quay nhỏ nhất (độ, lớn hơn $0^\\circ$) quanh tâm $O$ biến ngũ giác đều thành chính nó là bao nhiêu độ?',
                hintMd: 'Chia $360^\\circ$ cho số đỉnh $n = 5$.',
                expectedAnswer: '72',
                solutionMd: '$\\alpha = \\frac{360^\\circ}{5} = \\mathbf{72^\\circ}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHỚ NHANH $R$ VÀ $r$',
          title: 'Cặp công thức vàng cho 3 hình kinh điển',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Vẽ thêm hình phụ dài dòng để tìm bán kính đường tròn nội/ngoại tiếp.',
          proMd: 'Thuộc 3 tỉ số: Tam giác đều $R = \\frac{a\\sqrt{3}}{3} = 2r$; Hình vuông $a = R\\sqrt{2}$; Lục giác đều $a = R$.',
          traps: [
            'Nhầm tâm ngoại tiếp (giao trung trực) với tâm nội tiếp (giao phân giác).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c9-l1-q1',
            questionMd: 'Tâm đường tròn nội tiếp một tam giác là giao điểm của ba đường nào?',
            options: ['Ba đường phân giác trong', 'Ba đường trung trực', 'Ba đường cao', 'Ba đường trung tuyến'],
            correctIdx: 0,
            explainMd: 'Giao điểm ba đường phân giác trong cách đều ba cạnh nên là tâm đường tròn nội tiếp.',
          },
        ],
      },
      {
        id: 'g9-toan-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Tứ giác nội tiếp & Chiến thuật Bài 7a–b–c Tuyển sinh 10 TP.HCM',
        titleCtst: 'Tứ giác nội tiếp · Hệ thức tích & Chứng minh 3 điểm thẳng hàng',
        estimatedMinutes: 7,
        summaryBullets: [
          'Trọng điểm **Bài 7 (3,0đ · CV 14084)** Tuyển sinh 10 TP.HCM: **7a** (tứ giác nội tiếp / 4 điểm thuộc đường tròn / song song–vuông góc [1,0đ]), **7b** (hệ thức tích / đồng dạng / 3 điểm thẳng hàng [1,0đ]), **7c** (**tính độ dài, chu vi, diện tích hoặc số đo góc** & tiếp tuyến phụ phân loại 9,5–10đ [1,0đ]).',
          'Bốn dấu hiệu chứng minh tứ giác nội tiếp: **(1)** Tổng 2 góc đối $= 180^\\circ$ (hay dùng $90^\\circ + 90^\\circ$); **(2)** Hai đỉnh kề cùng nhìn 1 cạnh dưới góc bằng nhau; **(3)** Góc ngoài bằng góc trong đối diện; **(4)** 4 đỉnh cách đều 1 điểm.',
          'Mô hình **Trực tâm $\\triangle ABC$ nhọn** (3 đường cao $AD, BE, CF$ cắt tại $H$) chứa sẵn **6 tứ giác nội tiếp**: $AEHF, BDHF, CDHE$ (tổng $180^\\circ$) và $BFEC, AFDC, AEDB$ (cùng nhìn cạnh dưới góc $90^\\circ$).',
        ],
        formulas: [
          { label: 'Phương tích tiếp tuyến', latex: '$MA^2 = MB \\cdot MC$', note: 'Từ $\\triangle MAB \\sim \\triangle MCA$ (g.g)' },
          { label: 'Trực tâm & Đường kính $AK$', latex: '$BHCK \\text{ là hình bình hành};\\; AH = 2OM$', note: '$H, M, K$ thẳng hàng ($M$ trung điểm $BC$)' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c9-l2-d1',
            typeName: 'Dạng 1 (Bài 7a TS10): Chứng minh Tứ giác nội tiếp & Tính góc',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm ngay các góc vuông $90^\\circ$ từ đường cao, tiếp tuyến hoặc góc nội tiếp chắn đường kính.',
              'Nếu 2 góc vuông ở hai đỉnh đối $\\Rightarrow$ tổng $= 180^\\circ$; nếu ở hai đỉnh kề $\\Rightarrow$ cùng nhìn cạnh còn lại dưới $90^\\circ$.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ nhọn có hai đường cao $BE, CF$ cắt nhau tại $H$. Chứng minh $AEHF$ và $BFEC$ nội tiếp.',
            exampleSolutionMd:
              '• Xét tứ giác $AEHF$: $\\widehat{AEH} + \\widehat{AFH} = 90^\\circ + 90^\\circ = 180^\\circ \\Rightarrow AEHF$ nội tiếp đường tròn đường kính $AH$.\n• Xét tứ giác $BFEC$: $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ$ cùng nhìn cạnh $BC \\Rightarrow BFEC$ nội tiếp đường tròn đường kính $BC$.',
            practiceItems: [
              {
                id: 'g9-toan-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tứ giác $ABCD$ nội tiếp đường tròn $(O)$ biết $\\widehat{A} = 115^\\circ$. Tính số đo góc $\\widehat{C}$ (độ).',
                hintMd: 'Tổng hai góc đối tứ giác nội tiếp bằng $180^\\circ$.',
                expectedAnswer: '65',
                solutionMd: '$\\widehat{C} = 180^\\circ - 115^\\circ = \\mathbf{65^\\circ}$.',
              },
              {
                id: 'g9-toan-c9-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tứ giác $MNPQ$ nội tiếp $(O)$ biết $\\widehat{MNQ} = 38^\\circ$. Tính số đo $\\widehat{MPQ}$ (độ).',
                hintMd: 'Hai góc nội tiếp cùng chắn cung $MQ$.',
                expectedAnswer: '38',
                solutionMd: '$\\widehat{MPQ} = \\widehat{MNQ} = \\mathbf{38^\\circ}$ (cùng chắn cung $MQ$).',
              },
            ],
          },
          {
            id: 'g9-toan-c9-l2-d2',
            typeName: 'Dạng 2 (Bài 7b TS10): Chứng minh hệ thức tích bằng tam giác đồng dạng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi hệ thức tích $MA^2 = MB\\cdot MC$ thành tỉ lệ $\\frac{MA}{MB} = \\frac{MC}{MA}$ rồi chọn cặp tam giác ghép theo hàng ngang/dọc.',
              'Chứng minh đồng dạng (g.g) nhờ góc chung và hai góc nội tiếp cùng chắn 1 cung (hoặc góc tạo bởi tia tiếp tuyến và dây).',
            ],
            examplePromptMd: 'Từ điểm $M$ ngoài $(O)$, kẻ tiếp tuyến $MA$ và cát tuyến $MBC$. Chứng minh $MA^2 = MB\\cdot MC$.',
            exampleSolutionMd:
              'Xét $\\triangle MAB$ và $\\triangle MCA$: có $\\widehat{M}$ chung và $\\widehat{MAB} = \\widehat{MCA}$ (cùng chắn cung nhỏ $AB$).\nSuy ra $\\triangle MAB \\sim \\triangle MCA$ (g.g) $\\Rightarrow \\frac{MA}{MC} = \\frac{MB}{MA} \\Rightarrow MA^2 = MB\\cdot MC$.',
            practiceItems: [
              {
                id: 'g9-toan-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA = 6\\text{ cm}$ và cát tuyến $MBC$ với $MB = 4\\text{ cm}$. Tính độ dài $MC$ (cm).',
                hintMd: 'Áp dụng hệ thức $MA^2 = MB\\cdot MC$.',
                expectedAnswer: '9',
                solutionMd: '$MC = \\frac{MA^2}{MB} = \\frac{36}{4} = \\mathbf{9}$ cm.',
              },
              {
                id: 'g9-toan-c9-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai dây $AB, CD$ cắt nhau tại $I$ bên trong $(O)$ biết $IA = 3\\text{ cm}, IB = 8\\text{ cm}, IC = 4\\text{ cm}$. Tính $ID$ (cm).',
                hintMd: '$\\triangle IAC \\sim \\triangle IDB$ (g.g) $\\Rightarrow IA\\cdot IB = IC\\cdot ID$.',
                expectedAnswer: '6',
                solutionMd: '$IA\\cdot IB = IC\\cdot ID \\Rightarrow ID = \\frac{3\\cdot 8}{4} = \\mathbf{6}$ cm.',
              },
            ],
          },
          {
            id: 'g9-toan-c9-l2-d3',
            typeName: 'Dạng 3 (Bài 7c CV 14084 — Phân loại 9,5–10đ): Tính độ dài / chu vi / diện tích / góc · Trực tâm & 3 điểm thẳng hàng',
            level: 'NANG_CAO',
            methodSteps: [
              'Kẻ đường kính $AK$ của $(O)$: ta có $BH \\parallel CK$ (cùng $\\perp AC$) và $CH \\parallel BK$ (cùng $\\perp AB$) $\\Rightarrow BHCK$ là hình bình hành.',
              'Suy ra đường chéo $HK$ đi qua trung điểm $M$ của $BC$ ($H, M, K$ thẳng hàng) và $OM$ là đường trung bình $\\triangle AHK \\Rightarrow AH = 2OM$.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, trực tâm $H$, đường kính $AK$ và $M$ là trung điểm $BC$. Chứng minh $H, M, K$ thẳng hàng và $AH = 2OM$.',
            exampleSolutionMd:
              'Vì $AK$ là đường kính nên $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ \\Rightarrow BK \\perp AB$ và $CK \\perp AC$.\nMà $CH \\perp AB, BH \\perp AC \\Rightarrow BH \\parallel CK$ và $CH \\parallel BK \\Rightarrow BHCK$ là hình bình hành.\nDo $M$ là trung điểm $BC$ nên $M$ cũng là trung điểm $HK \\Rightarrow \\mathbf{H, M, K \\text{ thẳng hàng}}$.\nTrong $\\triangle AHK$, $O, M$ là trung điểm $AK, HK$ nên $OM$ là đường trung bình $\\Rightarrow \\mathbf{AH = 2OM}$.',
            practiceItems: [
              {
                id: 'g9-toan-c9-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\triangle ABC$ nhọn nội tiếp $(O)$ có trực tâm $H$, $M$ là trung điểm $BC$. Biết $OM = 3\\text{ cm}$, tính độ dài $AH$ (cm).',
                hintMd: 'Dùng tính chất $AH = 2OM$ từ mô hình đường kính $AK$.',
                expectedAnswer: '6',
                solutionMd: 'Theo mô hình đường kính $AK$: $AH = 2OM = 2\\cdot 3 = \\mathbf{6}$ cm.',
              },
              {
                id: 'g9-toan-c9-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ nhọn có 3 đường cao $AD, BE, CF$; tia $EF$ cắt tia $CB$ tại $S$. Biết $SB = 4\\text{ cm}, SC = 9\\text{ cm}$, tính tích $SE\\cdot SF$ ($\\text{cm}^2$).',
                hintMd: 'Tứ giác $BFEC$ nội tiếp nên $\\triangle SBF \\sim \\triangle SEC$ (g.g).',
                expectedAnswer: '36',
                solutionMd: 'Do $BFEC$ nội tiếp nên $\\widehat{SFB} = \\widehat{SCE}$ (cùng bù $\\widehat{BFE}$). Suy ra $\\triangle SBF \\sim \\triangle SEC \\Rightarrow SE\\cdot SF = SB\\cdot SC = 4\\cdot 9 = \\mathbf{36}\\text{ cm}^2$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHIẾN THUẬT BÀI 7 TS10',
          title: 'Khai thác câu trước để mở khóa câu sau (7a → 7b → 7c)',
          standardTime: '18 phút',
          proTime: '10 phút',
          standardMd: 'Đọc câu 7c rồi loay hoay kẻ thêm quá nhiều đường phụ làm rối hình.',
          proMd: 'Trong đề TP.HCM, kết quả câu 7a (tứ giác nội tiếp) luôn dùng để suy ra cặp góc bằng nhau cho 7b, và hệ thức tích ở 7b (như $MA^2 = MB\\cdot MC = MH\\cdot MO$) chính là cầu nối chứng minh tứ giác nội tiếp mới ở câu 7c!',
          traps: [
            'Vẽ hình $\\triangle ABC$ quá cân hoặc quá vuông làm ngộ nhận các tính chất không có trong đề.',
            'Quên giải thích vì sao hai góc bằng nhau (phải ghi rõ: cùng chắn cung..., hoặc góc nội tiếp tứ giác nội tiếp...).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c9-l2-q1',
            questionMd: 'Hình bình hành nội tiếp được trong một đường tròn thì nó bắt buộc là hình gì?',
            options: ['Hình chữ nhật', 'Hình thoi', 'Hình thang cân', 'Hình vuông'],
            correctIdx: 0,
            explainMd: 'Hình bình hành có hai góc đối bằng nhau; để tổng chúng bằng $180^\\circ$ thì mỗi góc phải bằng $90^\\circ$ (hình chữ nhật).',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 10 (BÀI 5 HÌNH KHỐI TS10) ====================
  {
    id: 'g9-toan-c10',
    grade: 9,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 10,
    titleKntt: 'Một số hình khối trong thực tiễn (Hình Trụ · Hình Nón · Hình Cầu)',
    titleCtst: 'Các hình khối trong thực tiễn (Trụ · Nón · Cầu)',
    ctstRef: 'Chương 10 · CTST Toán 9 Tập 2',
    lessons: [
      {
        id: 'les-toan9-hinhhoc-thucte',
        lessonNumber: 1,
        titleKntt: 'Hình Trụ & Hình Nón — Bài toán thực tế Bài 5 TS10 TP.HCM',
        titleCtst: 'Diện tích xung quanh & Thể tích Hình Trụ, Hình Nón',
        estimatedMinutes: 6,
        summaryBullets: [
          'Trọng điểm **Bài 5 (1,0đ · CV 14084)** Tuyển sinh 10 TP.HCM: kết hợp **hình phẳng thực tế** (**hình quạt tròn**, **hình viên phân**, **hình vành khăn**) và **hình khối** (Trụ – Nón – Cầu) tính diện tích sơn/vật liệu và thể tích chứa nước.',
          'Hình trụ $(R, h)$: $S_{xq} = 2\\pi Rh$, $S_{tp} = 2\\pi Rh + 2\\pi R^2$, $V = \\pi R^2 h$.',
          'Hình nón $(R, h, l)$: đường sinh $l = \\sqrt{R^2 + h^2}$, $S_{xq} = \\pi R l$, $V = \\frac{1}{3}\\pi R^2 h$ (bằng $\\frac{1}{3}$ hình trụ cùng đáy, cùng chiều cao!).',
        ],
        formulas: [
          { label: 'Hình Trụ', latex: '$S_{xq} = 2\\pi Rh;\\quad V = \\pi R^2 h$', note: 'Không nắp chỉ cộng $1$ đáy $\\pi R^2$' },
          { label: 'Hình Nón', latex: '$l = \\sqrt{R^2 + h^2};\\quad S_{xq} = \\pi R l;\\quad V = \\frac{1}{3}\\pi R^2 h$', note: '$1\\text{ lít} = 1\\text{ dm}^3 = 1000\\text{ cm}^3$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c10-l1-d1',
            typeName: 'Dạng 1: Diện tích xung quanh, toàn phần & Thể tích Hình Trụ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc kỹ đề cho **bán kính $R$** hay **đường kính $d$** (nếu cho $d$ phải chia $2$ ngay!), và đồng nhất đơn vị.',
              'Xác định hộp có $2$ nắp ($+2\\pi R^2$), $1$ đáy không nắp ($+\\pi R^2$) hay ống trụ rỗng hai đầu (chỉ $S_{xq}$).',
            ],
            examplePromptMd: 'Một lon sữa hình trụ có bán kính đáy $R = 4\\text{ cm}$, chiều cao $h = 10\\text{ cm}$. Tính diện tích nhãn dán quanh thân lon và thể tích lon ($\\pi \\approx 3{,}14$).',
            exampleSolutionMd:
              '$S_{xq} = 2\\pi Rh = 2\\cdot 3{,}14 \\cdot 4 \\cdot 10 = \\mathbf{251{,}2\\text{ cm}^2}$.\n$V = \\pi R^2 h = 3{,}14 \\cdot 16 \\cdot 10 = \\mathbf{502{,}4\\text{ cm}^3}$.',
            practiceItems: [
              {
                id: 'g9-toan-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một bể nước hình trụ có bán kính đáy $R = 2\\text{ m}$, chiều cao $h = 3\\text{ m}$. Tính thể tích bể ($\\text{m}^3$, lấy $\\pi \\approx 3{,}14$, làm tròn 1 chữ số thập phân).',
                hintMd: 'Dùng $V = \\pi R^2 h = 3{,}14 \\cdot 4 \\cdot 3$.',
                expectedAnswer: '37.7',
                solutionMd: '$V = 3{,}14 \\cdot 2^2 \\cdot 3 = 37{,}68 \\approx \\mathbf{37{,}7}\\text{ m}^3$.',
              },
              {
                id: 'g9-toan-c10-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một thùng rác hình trụ **không nắp** có $R = 5\\text{ cm}, h = 10\\text{ cm}$. Tính diện tích tôn cần dùng ($\\text{cm}^2$, lấy $\\pi \\approx 3{,}14$, bỏ qua mép gấp).',
                hintMd: 'Không nắp nên $S = 2\\pi Rh + \\pi R^2 = 125\\pi$.',
                expectedAnswer: '392.5',
                solutionMd: '$S = 2\\pi(5)(10) + \\pi(5^2) = 125\\pi = 125 \\cdot 3{,}14 = \\mathbf{392{,}5}\\text{ cm}^2$.',
              },
            ],
          },
          {
            id: 'g9-toan-c10-l1-d2',
            typeName: 'Dạng 2: Hình Nón & Bài toán rót nước giữa ly Nón và cốc Trụ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính đường sinh $l = \\sqrt{R^2 + h^2}$ trước khi tính $S_{xq} = \\pi Rl$.',
              'Bài rót nước: bảo toàn thể tích $V_{\\text{nước không đổi}}$, rút gọn $\\pi$ ở hai vế trước khi tính!',
            ],
            examplePromptMd: 'Một chiếc nón lá hình nón có bán kính đáy $R = 20\\text{ cm}$, chiều cao $h = 15\\text{ cm}$. Tính diện tích lá cần lợp ($\\pi \\approx 3{,}14$).',
            exampleSolutionMd: 'Đường sinh $l = \\sqrt{20^2 + 15^2} = 25\\text{ cm}$.\n$S_{xq} = \\pi R l = 3{,}14 \\cdot 20 \\cdot 25 = \\mathbf{1570\\text{ cm}^2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c10-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hình nón có bán kính đáy $R = 3\\text{ cm}$, chiều cao $h = 4\\text{ cm}$. Tính diện tích xung quanh ($\\text{cm}^2$, lấy $\\pi \\approx 3{,}14$).',
                hintMd: 'Tính $l = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$, rồi $S_{xq} = \\pi Rl$.',
                expectedAnswer: '47.1',
                solutionMd: '$l = 5\\text{ cm} \\Rightarrow S_{xq} = 3{,}14 \\cdot 3 \\cdot 5 = \\mathbf{47{,}1}\\text{ cm}^2$.',
              },
              {
                id: 'g9-toan-c10-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Rót đầy nước từ một ly hình nón ($R = 3\\text{ cm}, h = 9\\text{ cm}$) sang cốc hình trụ cùng bán kính đáy $R = 3\\text{ cm}$. Mực nước trong cốc trụ cao bao nhiêu cm?',
                hintMd: 'Cân bằng thể tích: $\\pi R^2 h_{\\text{trụ}} = \\frac{1}{3}\\pi R^2 h_{\\text{nón}}$.',
                expectedAnswer: '3',
                solutionMd: '$h_{\\text{trụ}} = \\frac{1}{3}h_{\\text{nón}} = \\frac{9}{3} = \\mathbf{3}$ cm.',
              },
            ],
          },
          {
            id: 'g9-toan-c10-l1-d3',
            typeName: 'Dạng 3 (Bài 5 TS10): Khối ghép Trụ + Nón & Cuộn hình quạt thành Nón',
            level: 'NANG_CAO',
            methodSteps: [
              'Khối ghép đồng bán kính $R$: gom nhân tử chung $V = \\pi R^2\\left(h_{\\text{trụ}} + \\frac{1}{3}h_{\\text{nón}}\\right)$.',
              'Cuộn hình quạt $(l, n^\\circ)$ thành nón: độ dài cung quạt bằng chu vi đáy nón ($2\\pi R = \\frac{\\pi l n}{180}$).',
            ],
            examplePromptMd: 'Một chi tiết máy gồm trụ ($R = 3\\text{ cm}, h_1 = 4\\text{ cm}$) ghép với nón ($R = 3\\text{ cm}, h_2 = 4\\text{ cm}$). Tính thể tích tổng theo $\\pi$.',
            exampleSolutionMd: '$V = \\pi R^2 h_1 + \\frac{1}{3}\\pi R^2 h_2 = \\pi\\cdot 9\\cdot\\left(4 + \\frac{4}{3}\\right) = \\mathbf{48\\pi\\text{ cm}^3}$.',
            practiceItems: [
              {
                id: 'g9-toan-c10-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một silô gồm phần dưới hình trụ cao $5\\text{ m}$ và phần trên hình nón cao $3\\text{ m}$, cùng bán kính $R = 2\\text{ m}$. Tính thể tích silô ($\\text{m}^3$, lấy $\\pi \\approx 3{,}14$, làm tròn 1 chữ số thập phân).',
                hintMd: '$V = \\pi R^2\\left(5 + \\frac{1}{3}\\cdot 3\\right) = 6\\pi R^2$.',
                expectedAnswer: '75.4',
                solutionMd: '$V = 3{,}14 \\cdot 4 \\cdot (5 + 1) = 75{,}36 \\approx \\mathbf{75{,}4}\\text{ m}^3$.',
              },
              {
                id: 'g9-toan-c10-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cắt một hình quạt tròn bán kính $l = 10\\text{ cm}$, góc ở tâm $216^\\circ$ để cuộn thành mặt xung quanh hình nón. Tính bán kính đáy $R$ (cm) của hình nón.',
                hintMd: 'Chu vi đáy nón bằng độ dài cung quạt: $2\\pi R = \\frac{\\pi \\cdot 10 \\cdot 216}{180}$.',
                expectedAnswer: '6',
                solutionMd: '$2\\pi R = 12\\pi \\Rightarrow R = \\mathbf{6}$ cm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'RÚT GỌN $\\pi$ TRƯỚC',
          title: 'Giữ nguyên $\\pi$ đến bước cuối cùng để tránh sai số làm tròn',
          standardTime: '5 phút',
          proTime: '2 phút',
          standardMd: 'Thay $\\pi \\approx 3{,}14$ ngay từ đầu ở cả 2 hình rồi chia nhau gây sai số đáng tiếc.',
          proMd: 'Trong mọi bài rót nước, thả bi, ghép khối: **giữ nguyên chữ $\\pi$** để triệt tiêu sạch sẽ ở hai vế, chỉ bấm giá trị $\\pi$ duy nhất 1 lần ở dòng kết luận!',
          traps: [
            'Lấy thẳng đường kính $d$ thế vào chỗ bán kính $R$ làm kết quả lớn gấp $4$ lần!',
            'Quên hệ số $\\frac{1}{3}$ trong thể tích hình nón.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c10-l1-q1',
            questionMd: 'Một hình trụ và một hình nón có cùng bán kính đáy và cùng chiều cao. Tỉ số thể tích $\\frac{V_{\\text{trụ}}}{V_{\\text{nón}}}$ bằng:',
            options: ['$3$', '$\\frac{1}{3}$', '$2$', '$6$'],
            correctIdx: 0,
            explainMd: '$V_{\\text{trụ}} = \\pi R^2 h$ gấp $3$ lần $V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h$.',
          },
        ],
      },
      {
        id: 'g9-toan-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Hình Cầu & Bài toán thả bi cầu vào bình trụ (Đặc sản TS10 TP.HCM)',
        titleCtst: 'Diện tích mặt cầu, Thể tích hình cầu & Bài toán thực tế',
        estimatedMinutes: 5,
        summaryBullets: [
          'Hình cầu bán kính $R$: diện tích mặt cầu $S = 4\\pi R^2$, thể tích hình cầu $V = \\frac{4}{3}\\pi R^3$.',
          'Khi bán kính tăng $k$ lần: diện tích mặt cầu tăng $k^2$ lần, thể tích hình cầu tăng **$k^3$ lần**.',
          'Bài toán **thả $n$ viên bi cầu** bán kính $r$ chìm hoàn toàn vào bình trụ bán kính $R$ (chưa tràn): mực nước dâng thêm $\\Delta h = \\frac{n \\cdot \\frac{4}{3}\\pi r^3}{\\pi R^2} = \\frac{4 n r^3}{3 R^2}$ (triệt tiêu hoàn toàn $\\pi$!).',
        ],
        formulas: [
          { label: 'Mặt cầu & Hình cầu', latex: '$S = 4\\pi R^2;\\quad V = \\frac{4}{3}\\pi R^3$', note: 'Chú ý mũ $2$ cho diện tích, mũ $3$ cho thể tích' },
          { label: 'Mực nước dâng khi thả $n$ bi cầu', latex: '$\\Delta h = \\frac{4 n r^3}{3 R^2}$', note: 'Điều kiện không tràn: $h_0 + \\Delta h \\le H_{\\text{cốc}}$' },
        ],
        problemTypes: [
          {
            id: 'g9-toan-c10-l2-d1',
            typeName: 'Dạng 1: Diện tích mặt cầu, Thể tích hình cầu & Tỉ lệ đồng dạng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định đúng bán kính $R = \\frac{d}{2}$ và đơn vị độ dài.',
              'Thay vào $S = 4\\pi R^2$ hoặc $V = \\frac{4}{3}\\pi R^3$; nếu so sánh 2 hình cầu thì lập tỉ số $\\left(\\frac{R_1}{R_2}\\right)^3$.',
            ],
            examplePromptMd: 'Tính diện tích da cần dùng để khâu một quả bóng đá hình cầu bán kính $R = 11\\text{ cm}$ ($\\pi \\approx 3{,}14$, làm tròn 1 chữ số thập phân).',
            exampleSolutionMd: '$S = 4\\pi R^2 = 4\\cdot 3{,}14 \\cdot 11^2 = 484 \\cdot 3{,}14 = 1519{,}76 \\approx \\mathbf{1519{,}8\\text{ cm}^2}$.',
            practiceItems: [
              {
                id: 'g9-toan-c10-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính thể tích hình cầu bán kính $R = 3\\text{ cm}$ ($\\text{cm}^3$, lấy $\\pi \\approx 3{,}14$, làm tròn hàng đơn vị).',
                hintMd: '$V = \\frac{4}{3}\\cdot 3{,}14 \\cdot 27 = 36 \\cdot 3{,}14$.',
                expectedAnswer: '113',
                solutionMd: '$V = \\frac{4}{3}\\cdot 3{,}14 \\cdot 27 = 113{,}04 \\approx \\mathbf{113}\\text{ cm}^3$.',
              },
              {
                id: 'g9-toan-c10-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nếu tăng bán kính của một hình cầu lên gấp $2$ lần thì thể tích của nó tăng gấp mấy lần?',
                hintMd: 'Thể tích tỉ lệ với $R^3$: $(2R)^3 = 8R^3$.',
                expectedAnswer: '8',
                solutionMd: 'Thể tích mới: $V\' = \\frac{4}{3}\\pi(2R)^3 = 8\\left(\\frac{4}{3}\\pi R^3\\right) = 8V$. Tăng gấp $\\mathbf{8}$ lần.',
              },
            ],
          },
          {
            id: 'g9-toan-c10-l2-d2',
            typeName: 'Dạng 2 (Đặc sản TS10 TP.HCM): Thả viên bi cầu vào cốc trụ — Độ dâng & Số bi tối đa không tràn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nguyên lí Archimedes: thể tích phần nước dâng lên bằng tổng thể tích các viên bi chìm: $\\pi R^2 \\Delta h = n \\cdot \\frac{4}{3}\\pi r^3$.',
              'Tìm số bi tối đa không tràn: $n \\cdot V_{\\text{bi}} \\le V_{\\text{trống}} = \\pi R^2 (H - h_0)$ rồi làm tròn **XUỐNG** số nguyên!',
            ],
            examplePromptMd: 'Một cốc trụ bán kính $R = 6\\text{ cm}$ chứa nước. Thả chìm hoàn toàn $3$ viên bi cầu bán kính $r = 3\\text{ cm}$ (nước không tràn). Hỏi mực nước dâng thêm bao nhiêu cm?',
            exampleSolutionMd:
              'Thể tích $3$ viên bi: $V_{\\text{bi}} = 3 \\cdot \\frac{4}{3}\\pi\\cdot 3^3 = 108\\pi\\text{ cm}^3$.\nĐộ dâng mực nước: $\\Delta h = \\frac{108\\pi}{\\pi\\cdot 6^2} = \\frac{108}{36} = \\mathbf{3\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g9-toan-c10-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Bình trụ bán kính $R = 4\\text{ cm}$ đang chứa nước. Thả chìm $1$ viên bi cầu bán kính $r = 3\\text{ cm}$ (không tràn). Mực nước dâng thêm bao nhiêu cm (viết số thập phân)?',
                hintMd: '$\\Delta h = \\frac{4\\cdot 3^3}{3\\cdot 4^2} = \\frac{36}{16}$.',
                expectedAnswer: '2.25',
                solutionMd: '$\\Delta h = \\frac{\\frac{4}{3}\\pi\\cdot 27}{\\pi\\cdot 16} = \\frac{36}{16} = \\mathbf{2{,}25}$ cm.',
              },
              {
                id: 'g9-toan-c10-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cốc hình trụ bán kính $R = 5\\text{ cm}$, cao $12\\text{ cm}$, mực nước đang cao $10\\text{ cm}$. Hỏi thả tối đa bao nhiêu viên bi cầu bán kính $r = 2\\text{ cm}$ để nước **không bị tràn** ra ngoài?',
                hintMd: 'Phần trống cao $2\\text{ cm}$ có $V_{\\text{trống}} = 50\\pi$; mỗi bi có $V_{\\text{bi}} = \\frac{32}{3}\\pi$. Chia rồi làm tròn xuống.',
                expectedAnswer: '4',
                solutionMd: '$V_{\\text{trống}} = \\pi\\cdot 5^2\\cdot (12 - 10) = 50\\pi$. Mỗi bi: $V_{\\text{bi}} = \\frac{4}{3}\\pi\\cdot 2^3 = \\frac{32}{3}\\pi$.\nSố bi $n \\le \\frac{50\\pi}{\\frac{32}{3}\\pi} = \\frac{150}{32} = 4{,}6875 \\Rightarrow$ tối đa $\\mathbf{4}$ viên.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC 10 GIÂY',
          title: 'Triệt tiêu $\\pi$ ngay lập tức trong bài thả bi cầu & kiểm tra tràn nước',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Nhân $3{,}14$ vào cả $V_{\\text{bi}}$ lẫn $V_{\\text{trống}}$ rồi mới chia nhau, vừa dài vừa lệch số thập phân.',
          proMd: 'Ghi $\\Delta h = \\frac{4nr^3}{3R^2}$ (vẫn trình bày đủ bước $V_{\\text{dâng}} = V_{\\text{bi}}$ để ăn trọn điểm tự luận), và nhớ câu "tối đa để không tràn" luôn **làm tròn XUỐNG** ($4{,}68 \\to 4$).',
          traps: [
            'Làm tròn $4{,}68$ lên $5$ viên khiến viên thứ $5$ làm tràn nước!',
            'Nhầm công thức thể tích hình cầu thành $\\frac{4}{3}\\pi R^2$ (thiếu mũ $3$).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-toan-c10-l2-q1',
            questionMd: 'Thể tích của một hình cầu có đường kính $d = 6\\text{ cm}$ là:',
            options: ['$36\\pi\\text{ cm}^3$', '$288\\pi\\text{ cm}^3$', '$12\\pi\\text{ cm}^3$', '$108\\pi\\text{ cm}^3$'],
            correctIdx: 0,
            explainMd: 'Đường kính $d = 6\\text{ cm} \\Rightarrow$ bán kính $R = 3\\text{ cm} \\Rightarrow V = \\frac{4}{3}\\pi\\cdot 3^3 = 36\\pi\\text{ cm}^3$.',
          },
        ],
      },
    ],
  },
]
