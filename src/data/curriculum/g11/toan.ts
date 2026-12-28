import type { CurriculumChapter } from '@/types/curriculum'

export const G11_TOAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g11-toan-c1',
    grade: 11,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Hàm số lượng giác và Phương trình lượng giác',
    titleCtst: 'Hàm số lượng giác và Phương trình lượng giác',
    ctstRef: 'Chương 1 · CTST Toán 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-toan-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Góc lượng giác · Giá trị lượng giác & Công thức lượng giác',
        titleCtst: 'Góc lượng giác · Công thức cộng, nhân đôi & biến đổi',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Quy đổi độ – radian:** $180^\\circ = \\pi\\text{ rad}$; độ dài cung tròn $l = R\\cdot|\\alpha|$ ($\\alpha$ tính bằng radian).',
          '**Hệ thức cơ bản:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$; dấu của $\\sin, \\cos$ xác định theo góc phần tư.',
          '**Công thức cộng & nhân đôi:** $\\sin(a\\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$; $\\cos 2a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.',
        ],
        formulas: [
          { label: 'Độ dài cung & Hệ thức cơ bản', latex: '$l = R\\alpha;\\quad \\sin^2\\alpha + \\cos^2\\alpha = 1$', note: 'α đo bằng radian' },
          { label: 'Công thức nhân đôi', latex: '$\\sin 2a = 2\\sin a\\cos a;\\quad \\cos 2a = 1 - 2\\sin^2 a = 2\\cos^2 a - 1$', note: 'Suy ra công thức hạ bậc cực nhanh' },
          { label: 'Bất đẳng thức Bunyakovsky lượng giác', latex: '$|a\\sin x + b\\cos x| \\le \\sqrt{a^2 + b^2}$', note: 'Dùng tìm GTLN/GTNN trong 3 giây' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c1-l1-d1',
            typeName: 'Dạng 1: Đổi radian – độ, độ dài cung & tính giá trị lượng giác',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định góc phần tư của $\\alpha$ để chọn đúng dấu $+$ hoặc $-$ cho $\\sin\\alpha, \\cos\\alpha$.',
              'Dùng $\\sin^2\\alpha + \\cos^2\\alpha = 1$ và $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ để tính các giá trị còn lại.',
            ],
            examplePromptMd: 'Cho $\\sin\\alpha = \\frac{3}{5}$ với $\\frac{\\pi}{2} < \\alpha < \\pi$. Tính $\\cos\\alpha$ và $\\tan\\alpha$.',
            exampleSolutionMd:
              'Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư II) nên $\\cos\\alpha < 0$.\n$\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5}$.\n$\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\mathbf{-\\frac{3}{4}}$.',
            practiceItems: [
              {
                id: 'g11-toan-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một đường tròn có bán kính $R = 6\\text{ cm}$. Tính độ dài cung tròn có số đo $\\alpha = 2\\text{ rad}$ (đơn vị cm).',
                hintMd: 'Áp dụng công thức $l = R\\cdot\\alpha$.',
                expectedAnswer: '12',
                solutionMd: '$l = R\\alpha = 6 \\cdot 2 = \\mathbf{12}\\text{ cm}$.',
              },
              {
                id: 'g11-toan-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\cos\\alpha = \\frac{5}{13}$ với $0 < \\alpha < \\frac{\\pi}{2}$. Tính giá trị biểu thức $P = 13\\sin\\alpha$.',
                hintMd: 'Góc phần tư I nên $\\sin\\alpha = \\sqrt{1 - (5/13)^2} = 12/13$.',
                expectedAnswer: '12',
                solutionMd: '$\\sin\\alpha = \\sqrt{1 - \\frac{25}{169}} = \\frac{12}{13} \\Rightarrow P = 13\\cdot\\frac{12}{13} = \\mathbf{12}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c1-l1-d2',
            typeName: 'Dạng 2: Vận dụng công thức cộng và công thức nhân đôi',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chọn dạng $\\cos 2a$ phù hợp dữ kiện: biết $\\sin a$ dùng $1 - 2\\sin^2 a$; biết $\\cos a$ dùng $2\\cos^2 a - 1$.',
              'Với $\\tan 2a$, áp dụng $\\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a}$.',
            ],
            examplePromptMd: 'Cho $\\sin a = \\frac{1}{3}$. Tính $\\cos 2a$.',
            exampleSolutionMd:
              'Áp dụng công thức nhân đôi: $\\cos 2a = 1 - 2\\sin^2 a = 1 - 2\\left(\\frac{1}{3}\\right)^2 = 1 - \\frac{2}{9} = \\mathbf{\\frac{7}{9}}$.',
            practiceItems: [
              {
                id: 'g11-toan-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\tan a = 2$. Tính giá trị biểu thức $T = 3\\tan 2a$.',
                hintMd: '$\\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a} = \\frac{4}{1 - 4} = -\\frac{4}{3}$.',
                expectedAnswer: '-4',
                solutionMd: '$\\tan 2a = \\frac{2\\cdot 2}{1 - 4} = -\\frac{4}{3} \\Rightarrow T = 3\\cdot\\left(-\\frac{4}{3}\\right) = \\mathbf{-4}$.',
              },
              {
                id: 'g11-toan-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\cos x = \\frac{3}{5}$. Tính giá trị biểu thức $Q = 25\\cos 2x$.',
                hintMd: '$\\cos 2x = 2\\cos^2 x - 1 = 2\\cdot\\frac{9}{25} - 1 = -\\frac{7}{25}$.',
                expectedAnswer: '-7',
                solutionMd: '$\\cos 2x = 2\\left(\\frac{3}{5}\\right)^2 - 1 = -\\frac{7}{25} \\Rightarrow Q = 25\\cdot\\left(-\\frac{7}{25}\\right) = \\mathbf{-7}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c1-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Rút gọn công thức biến đổi & Tìm GTLN, GTNN',
            level: 'NANG_CAO',
            methodSteps: [
              'Đưa biểu thức về dạng $a\\sin u + b\\cos u + c$ hoặc bậc hai theo $\\sin x, \\cos x$.',
              'Dùng $-\\sqrt{a^2 + b^2} \\le a\\sin u + b\\cos u \\le \\sqrt{a^2 + b^2}$ hoặc $0 \\le \\sin^2 x \\le 1$.',
            ],
            examplePromptMd: 'Tìm giá trị lớn nhất của hàm số $y = 3\\sin 2x + 4\\cos 2x + 1$.',
            exampleSolutionMd:
              'Ta có $|3\\sin 2x + 4\\cos 2x| \\le \\sqrt{3^2 + 4^2} = 5$.\nSuy ra $y \\le 5 + 1 = \\mathbf{6}$. Vậy $\\max y = \\mathbf{6}$.',
            practiceItems: [
              {
                id: 'g11-toan-c1-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tìm giá trị lớn nhất của hàm số $y = 6\\sin x + 8\\cos x - 3$.',
                hintMd: '$\\max(6\\sin x + 8\\cos x) = \\sqrt{6^2 + 8^2} = 10$.',
                expectedAnswer: '7',
                solutionMd: '$6\\sin x + 8\\cos x \\le \\sqrt{36 + 64} = 10 \\Rightarrow y \\le 10 - 3 = \\mathbf{7}$.',
              },
              {
                id: 'g11-toan-c1-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm giá trị nhỏ nhất của hàm số $y = 2\\sin^2 x + 5$.',
                hintMd: 'Vì $\\sin^2 x \\ge 0$ với mọi $x \\in \\mathbb{R}$.',
                expectedAnswer: '5',
                solutionMd: '$\\sin^2 x \\ge 0 \\Rightarrow y = 2\\sin^2 x + 5 \\ge \\mathbf{5}$ (đạt tại $\\sin x = 0$).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Thần chú góc phần tư',
          title: 'Nhớ dấu lượng giác bằng câu "Nhất cả, Nhì sin, Tam tan, Tứ cos"',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Vẽ đường tròn lượng giác rồi chiếu từng trục $Ox, Oy$ để suy dấu.',
          proMd: 'Góc I: tất cả $+$; Góc II: chỉ $\\sin +$; Góc III: chỉ $\\tan, \\cot +$; Góc IV: chỉ $\\cos +$.',
          traps: [
            'Quên dấu âm của $\\cos\\alpha$ ở góc phần tư II và III.',
            'Nhầm máy tính đang để chế độ DEG thay vì RAD khi bấm góc có $\\pi$.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c1-l1-q1',
            questionMd: 'Với mọi góc $\\alpha$, công thức nào sau đây **SAI**?',
            options: [
              '$\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$',
              '$\\cos 2\\alpha = 2\\cos^2\\alpha - 1$',
              '$\\cos 2\\alpha = 2\\sin^2\\alpha - 1$',
              '$\\cos 2\\alpha = 1 - 2\\sin^2\\alpha$',
            ],
            correctIdx: 2,
            explainMd: 'Đúng phải là $\\cos 2\\alpha = 1 - 2\\sin^2\\alpha$, không phải $2\\sin^2\\alpha - 1$.',
          },
        ],
      },
      {
        id: 'g11-toan-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Hàm số lượng giác & Phương trình lượng giác cơ bản',
        titleCtst: 'Hàm số lượng giác · Giải & đếm nghiệm phương trình lượng giác',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Tính chẵn lẻ & Chu kì:** $y = \\cos x$ là hàm chẵn; $y = \\sin x, \\tan x, \\cot x$ là hàm lẻ. Hàm $\\sin(ax+b), \\cos(ax+b)$ có chu kì $T = \\frac{2\\pi}{|a|}$.',
          '**PT lượng giác cơ bản:** $\\sin u = \\sin\\alpha \\Leftrightarrow u = \\alpha + k2\\pi$ hoặc $u = \\pi - \\alpha + k2\\pi$; $\\cos u = \\cos\\alpha \\Leftrightarrow u = \\pm\\alpha + k2\\pi$ ($k \\in \\mathbb{Z}$).',
          '**Điều kiện có nghiệm:** $\\sin u = m$ hoặc $\\cos u = m$ có nghiệm khi và chỉ khi $-1 \\le m \\le 1$.',
        ],
        formulas: [
          { label: 'Chu kì tuần hoàn', latex: '$T_{\\sin(ax+b)} = T_{\\cos(ax+b)} = \\frac{2\\pi}{|a|};\\quad T_{\\tan(ax+b)} = \\frac{\\pi}{|a|}$', note: 'a ≠ 0' },
          { label: 'Họ nghiệm sin & cos', latex: '$\\sin u = \\sin\\alpha \\Leftrightarrow \\left[\\begin{array}{l} u = \\alpha + k2\\pi \\\\ u = \\pi - \\alpha + k2\\pi \\end{array}\\right.$', note: 'cos u = cos α ⇔ u = ±α + k2π' },
          { label: 'Họ nghiệm đặc biệt', latex: '$\\sin u = 0 \\Leftrightarrow u = k\\pi;\\quad \\cos u = 0 \\Leftrightarrow u = \\frac{\\pi}{2} + k\\pi$', note: 'Chu kì rút gọn còn kπ' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c1-l2-d1',
            typeName: 'Dạng 1: Chu kì tuần hoàn & Tập giá trị hàm số lượng giác',
            level: 'THONG_HIEU',
            methodSteps: [
              'Áp dụng công thức chu kì $T = \\frac{2\\pi}{|a|}$ (với sin, cos) hoặc $T = \\frac{\\pi}{|a|}$ (với tan, cot).',
              'Dùng $-1 \\le \\sin u \\le 1$ và $-1 \\le \\cos u \\le 1$ để suy ra tập giá trị.',
            ],
            examplePromptMd: 'Tìm chu kì tuần hoàn $T$ của hàm số $y = \\sin\\left(2x + \\frac{\\pi}{3}\\right)$.',
            exampleSolutionMd: 'Ta có $a = 2 \\Rightarrow T = \\frac{2\\pi}{|2|} = \\mathbf{\\pi}$.',
            practiceItems: [
              {
                id: 'g11-toan-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm số dương $a$ biết hàm số $y = \\cos(ax)$ tuần hoàn với chu kì $T = \\frac{\\pi}{2}$.',
                hintMd: '$T = \\frac{2\\pi}{a} = \\frac{\\pi}{2}$.',
                expectedAnswer: '4',
                solutionMd: '$\\frac{2\\pi}{a} = \\frac{\\pi}{2} \\Rightarrow a = \\mathbf{4}$.',
              },
              {
                id: 'g11-toan-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tìm giá trị nhỏ nhất của hàm số $y = 3\\sin x - 2$.',
                hintMd: 'Vì $\\sin x \\ge -1$ nên $3\\sin x - 2 \\ge 3(-1) - 2$.',
                expectedAnswer: '-5',
                solutionMd: '$\\min y = 3(-1) - 2 = \\mathbf{-5}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c1-l2-d2',
            typeName: 'Dạng 2: Giải phương trình lượng giác cơ bản & Đếm nghiệm trên đoạn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đưa về dạng $\\sin u = \\sin\\alpha$, $\\cos u = \\cos\\alpha$ hoặc $\\tan u = \\tan\\alpha$ và viết họ nghiệm theo $k \\in \\mathbb{Z}$.',
              'Chặn $x$ trong khoảng/đoạn đề cho để tìm các giá trị nguyên $k$ tương ứng.',
            ],
            examplePromptMd: 'Giải phương trình $\\sin\\left(2x - \\frac{\\pi}{6}\\right) = \\frac{1}{2}$.',
            exampleSolutionMd:
              '$\\sin\\left(2x - \\frac{\\pi}{6}\\right) = \\sin\\frac{\\pi}{6} \\Leftrightarrow \\left[\\begin{array}{l} 2x - \\frac{\\pi}{6} = \\frac{\\pi}{6} + k2\\pi \\\\ 2x - \\frac{\\pi}{6} = \\frac{5\\pi}{6} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\frac{\\pi}{6} + k\\pi \\\\ x = \\frac{\\pi}{2} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$.',
            practiceItems: [
              {
                id: 'g11-toan-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Phương trình $\\sin x = \\frac{1}{2}$ có bao nhiêu nghiệm trên đoạn $[0; 2\\pi]$?',
                hintMd: 'Liệt kê các họ nghiệm $x = \\frac{\\pi}{6} + k2\\pi$ và $x = \\frac{5\\pi}{6} + k2\\pi$ thuộc $[0; 2\\pi]$.',
                expectedAnswer: '2',
                solutionMd: 'Trên $[0; 2\\pi]$ có 2 nghiệm là $x = \\frac{\\pi}{6}$ và $x = \\frac{5\\pi}{6}$. Đáp số: **2**.',
              },
              {
                id: 'g11-toan-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phương trình $\\cos 2x = 0$ có bao nhiêu nghiệm trên khoảng $(0; \\pi)$?',
                hintMd: '$\\cos 2x = 0 \\Leftrightarrow 2x = \\frac{\\pi}{2} + k\\pi \\Leftrightarrow x = \\frac{\\pi}{4} + k\\frac{\\pi}{2}$.',
                expectedAnswer: '2',
                solutionMd: '$0 < \\frac{\\pi}{4} + k\\frac{\\pi}{2} < \\pi \\Leftrightarrow -0{,}5 < k < 1{,}5 \\Rightarrow k \\in \\{0; 1\\}$. Có **2** nghiệm.',
              },
            ],
          },
          {
            id: 'g11-toan-c1-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Tham số $m$ để phương trình lượng giác có nghiệm',
            level: 'NANG_CAO',
            methodSteps: [
              'Cô lập $\\sin u = f(m)$ hoặc $\\cos u = f(m)$.',
              'Đặt điều kiện $-1 \\le f(m) \\le 1$ để giải bất phương trình tìm $m$.',
            ],
            examplePromptMd: 'Tìm $m$ để phương trình $2\\sin x - m + 3 = 0$ có nghiệm.',
            exampleSolutionMd:
              'PT $\\Leftrightarrow \\sin x = \\frac{m - 3}{2}$. Có nghiệm $\\Leftrightarrow -1 \\le \\frac{m - 3}{2} \\le 1 \\Leftrightarrow -2 \\le m - 3 \\le 2 \\Leftrightarrow \\mathbf{1 \\le m \\le 5}$.',
            practiceItems: [
              {
                id: 'g11-toan-c1-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Có bao nhiêu giá trị nguyên của tham số $m$ để phương trình $\\cos x = \\frac{m - 1}{2}$ có nghiệm?',
                hintMd: '$-1 \\le \\frac{m - 1}{2} \\le 1 \\Leftrightarrow -1 \\le m \\le 3$.',
                expectedAnswer: '5',
                solutionMd: '$-2 \\le m - 1 \\le 2 \\Leftrightarrow -1 \\le m \\le 3 \\Rightarrow m \\in \\{-1; 0; 1; 2; 3\\}$: có **5** giá trị nguyên.',
              },
              {
                id: 'g11-toan-c1-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Phương trình $\\sin 3x = 0$ có bao nhiêu nghiệm trên đoạn $[0; \\pi]$?',
                hintMd: '$3x = k\\pi \\Leftrightarrow x = \\frac{k\\pi}{3} \\in [0; \\pi] \\Leftrightarrow 0 \\le k \\le 3$.',
                expectedAnswer: '4',
                solutionMd: '$k \\in \\{0; 1; 2; 3\\}$ ứng với $x \\in \\left\\{0; \\frac{\\pi}{3}; \\frac{2\\pi}{3}; \\pi\\right\\}$: có **4** nghiệm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 30s · Chặn k không vẽ đường tròn',
          title: 'Đếm nghiệm trên $[a; b]$ bằng bất đẳng thức kẹp $k$',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Vẽ đường tròn lượng giác và xoay nhiều vòng rất dễ đếm sót mút biên.',
          proMd: 'Cho $a \\le x_0 + kT \\le b \\Rightarrow \\frac{a - x_0}{T} \\le k \\le \\frac{b - x_0}{T}$, đếm số nguyên $k$ trong đoạn ngay lập tức!',
          traps: [
            'Lấy lẫn đơn vị độ và radian trong cùng một họ nghiệm (VD: $x = 30^\\circ + k2\\pi$ là SAI).',
            'Nhầm ngoặc tròn $(a;b)$ với ngoặc vuông $[a;b]$ khi đếm giá trị $k$ nguyên.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c1-l2-q1',
            questionMd: 'Nghiệm của phương trình $\\cos x = 1$ là:',
            options: ['$x = k\\pi$', '$x = k2\\pi$', '$x = \\frac{\\pi}{2} + k2\\pi$', '$x = \\pi + k2\\pi$'],
            correctIdx: 1,
            explainMd: '$\\cos x = 1$ chỉ có một điểm biểu diễn trên đường tròn lượng giác tại $0$, nên $x = k2\\pi$ ($k \\in \\mathbb{Z}$).',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g11-toan-c2',
    grade: 11,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 2,
    titleKntt: 'Dãy số · Cấp số cộng và Cấp số nhân',
    titleCtst: 'Dãy số · Cấp số cộng · Cấp số nhân',
    ctstRef: 'Chương 2 · CTST Toán 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-toan-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Dãy số & Cấp số cộng (CSC)',
        titleCtst: 'Dãy số tăng/giảm & Cấp số cộng',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Định nghĩa CSC:** $u_{n+1} = u_n + d$ với công sai $d$ không đổi.',
          '**Số hạng tổng quát:** $u_n = u_1 + (n-1)d$ và tính chất $u_k = \\frac{u_{k-1} + u_{k+1}}{2}$.',
          '**Tổng $n$ số hạng đầu:** $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}$.',
        ],
        formulas: [
          { label: 'Công sai nhanh', latex: '$d = \\frac{u_m - u_n}{m - n}$', note: 'Tìm d từ 2 số hạng bất kì' },
          { label: 'Số hạng tổng quát CSC', latex: '$u_n = u_1 + (n - 1)d$', note: 'n ≥ 1' },
          { label: 'Tổng n số hạng đầu CSC', latex: '$S_n = \\frac{n[2u_1 + (n-1)d]}{2}$', note: 'Dùng cho bài toán xếp ghế, tăng lương' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c2-l1-d1',
            typeName: 'Dạng 1: Tìm $u_1$, công sai $d$ và số hạng $u_n$ của CSC',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính công sai $d = \\frac{u_m - u_n}{m - n}$ (hoặc lập hệ 2 ẩn $u_1, d$).',
              'Suy ra $u_1 = u_n - (n-1)d$ và tính $u_k$ theo yêu cầu.',
            ],
            examplePromptMd: 'Cho CSC $(u_n)$ biết $u_2 = 7$ và $u_5 = 16$. Tính $d$, $u_1$ và $u_{10}$.',
            exampleSolutionMd:
              '$d = \\frac{u_5 - u_2}{5 - 2} = \\frac{16 - 7}{3} = 3 \\Rightarrow u_1 = u_2 - d = 4$.\n$u_{10} = 4 + 9\\cdot 3 = \\mathbf{31}$.',
            practiceItems: [
              {
                id: 'g11-toan-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho CSC $(u_n)$ có $u_1 = 3$ và công sai $d = 5$. Tính $u_{12}$.',
                hintMd: '$u_{12} = u_1 + 11d$.',
                expectedAnswer: '58',
                solutionMd: '$u_{12} = 3 + 11\\cdot 5 = \\mathbf{58}$.',
              },
              {
                id: 'g11-toan-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho CSC $(u_n)$ biết $u_3 = 10$ và $u_7 = 26$. Tính công sai $d$.',
                hintMd: '$d = \\frac{u_7 - u_3}{7 - 3}$.',
                expectedAnswer: '4',
                solutionMd: '$d = \\frac{26 - 10}{4} = \\mathbf{4}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c2-l1-d2',
            typeName: 'Dạng 2: Tính tổng $S_n$ và ứng dụng thực tế CSC',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định đúng số hạng đầu $u_1$, công sai $d$ và số phần tử $n$ từ đề bài thực tế.',
              'Thay vào công thức $S_n = \\frac{n[2u_1 + (n-1)d]}{2}$.',
            ],
            examplePromptMd: 'Một rạp hát có $10$ hàng ghế, hàng đầu có $15$ ghế, mỗi hàng sau tăng thêm $3$ ghế. Tính tổng số ghế trong rạp.',
            exampleSolutionMd:
              'Đây là CSC với $u_1 = 15, d = 3, n = 10$.\n$S_{10} = \\frac{10(2\\cdot 15 + 9\\cdot 3)}{2} = 5\\cdot 57 = \\mathbf{285}$ ghế.',
            practiceItems: [
              {
                id: 'g11-toan-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho CSC $(u_n)$ có $u_1 = 2$ và $d = 4$. Tính tổng $10$ số hạng đầu $S_{10}$.',
                hintMd: '$S_{10} = \\frac{10(2\\cdot 2 + 9\\cdot 4)}{2}$.',
                expectedAnswer: '200',
                solutionMd: '$S_{10} = 5\\cdot(4 + 36) = \\mathbf{200}$.',
              },
              {
                id: 'g11-toan-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một nhân viên có mức lương năm đầu là $120$ triệu đồng, mỗi năm sau tăng thêm $15$ triệu đồng. Tính tổng tiền lương nhận được sau $5$ năm (triệu đồng).',
                hintMd: 'CSC với $u_1 = 120, d = 15, n = 5$.',
                expectedAnswer: '750',
                solutionMd: '$S_5 = \\frac{5(2\\cdot 120 + 4\\cdot 15)}{2} = \\frac{5\\cdot 300}{2} = \\mathbf{750}$ triệu đồng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Tổng đối xứng CSC',
          title: 'Nhẩm tổng nhanh nhờ cặp $u_1 + u_n = u_2 + u_{n-1}$',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Giải hệ tìm $u_1, d$ rồi mới tính tổng $S_n$.',
          proMd: 'Nếu biết $u_2 + u_9 = 40$ thì $u_1 + u_{10} = 40 \\Rightarrow S_{10} = \\frac{10 \\cdot 40}{2} = 200$ không cần tìm $u_1, d$!',
          traps: [
            'Nhầm $u_n = u_1 + nd$ (thừa 1 lần $d$, đúng phải là $(n-1)d$).',
            'Nhầm bài toán tăng theo phần trăm (CSN) với tăng số tiền cố định (CSC).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c2-l1-q1',
            questionMd: 'Ba số $2; x; 10$ theo thứ tự lập thành một cấp số cộng. Giá trị của $x$ là:',
            options: ['$4$', '$5$', '$6$', '$8$'],
            correctIdx: 2,
            explainMd: 'Tính chất CSC: $x = \\frac{2 + 10}{2} = 6$.',
          },
        ],
      },
      {
        id: 'g11-toan-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Cấp số nhân (CSN) & Bài toán lãi suất – tăng trưởng',
        titleCtst: 'Cấp số nhân · Tổng $S_n$ & Ứng dụng lãi kép',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Định nghĩa CSN:** $u_{n+1} = u_n \\cdot q$ với công bội $q$ không đổi.',
          '**Số hạng tổng quát & Tổng:** $u_n = u_1\\cdot q^{n-1}$; $S_n = u_1\\cdot\\frac{1 - q^n}{1 - q}$ ($q \\neq 1$).',
          '**Lãi kép & Tăng trưởng:** $T_n = T_0(1 + r)^n$ là một cấp số nhân công bội $q = 1 + r$.',
        ],
        formulas: [
          { label: 'Số hạng tổng quát CSN', latex: '$u_n = u_1 \\cdot q^{n-1};\\quad u_k^2 = u_{k-1}\\cdot u_{k+1}$', note: 'q = u₂ / u₁' },
          { label: 'Tổng n số hạng đầu CSN', latex: '$S_n = u_1\\cdot\\frac{q^n - 1}{q - 1}\\quad (q \\neq 1)$', note: 'Nếu q = 1 thì Sₙ = n·u₁' },
          { label: 'Công thức lãi kép', latex: '$T_n = T_0(1 + r)^n$', note: 'r: lãi suất mỗi kì, n: số kì' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c2-l2-d1',
            typeName: 'Dạng 1: Tìm $u_n$, công bội $q$ và tổng $S_n$ của CSN',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng $q^{m-n} = \\frac{u_m}{u_n}$ để tìm công bội $q$.',
              'Tính $u_n = u_1 q^{n-1}$ và $S_n = u_1\\frac{q^n - 1}{q - 1}$.',
            ],
            examplePromptMd: 'Cho CSN $(u_n)$ có $u_1 = 2$ và công bội $q = 3$. Tính $u_4$ và $S_5$.',
            exampleSolutionMd:
              '$u_4 = 2\\cdot 3^3 = \\mathbf{54}$.\n$S_5 = 2\\cdot\\frac{3^5 - 1}{3 - 1} = 243 - 1 = \\mathbf{242}$.',
            practiceItems: [
              {
                id: 'g11-toan-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho CSN $(u_n)$ có $u_1 = 3$ và $q = 2$. Tính $u_6$.',
                hintMd: '$u_6 = u_1 \\cdot q^5 = 3 \\cdot 2^5$.',
                expectedAnswer: '96',
                solutionMd: '$u_6 = 3 \\cdot 32 = \\mathbf{96}$.',
              },
              {
                id: 'g11-toan-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho CSN $(u_n)$ có $u_1 = 1$ và $q = 3$. Tính tổng $4$ số hạng đầu $S_4$.',
                hintMd: '$S_4 = 1\\cdot\\frac{3^4 - 1}{3 - 1}$.',
                expectedAnswer: '40',
                solutionMd: '$S_4 = \\frac{81 - 1}{2} = \\mathbf{40}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c2-l2-d2',
            typeName: 'Dạng 2: Bài toán thực tế tăng trưởng, nhân đôi tế bào & lãi kép',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định số kì $n$ và công bội $q$ ($q = 2$ nếu nhân đôi; $q = 1 + r$ nếu tăng $r\\%$).',
              'Áp dụng $N_n = N_0 \\cdot q^n$ (chú ý phân biệt $N_0$ lúc ban đầu với $u_1$).',
            ],
            examplePromptMd: 'Gửi tiết kiệm $100$ triệu đồng với lãi suất kép $6\\%$/năm. Hỏi sau $3$ năm thu được bao nhiêu triệu đồng (làm tròn 1 chữ số thập phân)?',
            exampleSolutionMd:
              '$T_3 = 100(1 + 0{,}06)^3 = 100 \\cdot 1{,}191016 \\approx \\mathbf{119{,}1}$ triệu đồng.',
            practiceItems: [
              {
                id: 'g11-toan-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một quần thể ban đầu có $500$ vi khuẩn, cứ sau $20$ phút lại nhân đôi một lần. Hỏi sau $1$ giờ có bao nhiêu vi khuẩn?',
                hintMd: '$1$ giờ $= 60$ phút $= 3$ chu kì, nên $N = 500 \\cdot 2^3$.',
                expectedAnswer: '4000',
                solutionMd: 'Số chu kì $n = 60/20 = 3 \\Rightarrow N = 500\\cdot 2^3 = \\mathbf{4000}$ vi khuẩn.',
              },
              {
                id: 'g11-toan-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho CSN $(u_n)$ có $u_2 = 6$ và $u_5 = 48$. Tính công bội $q$.',
                hintMd: '$q^3 = \\frac{u_5}{u_2} = 8$.',
                expectedAnswer: '2',
                solutionMd: '$q^{5-2} = \\frac{48}{6} = 8 \\Rightarrow q = \\mathbf{2}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c2-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Tìm điều kiện lập thành CSN & Tìm $n$ từ $S_n$',
            level: 'NANG_CAO',
            methodSteps: [
              'Ba số $a, b, c$ lập thành CSN $\\Leftrightarrow b^2 = ac$.',
              'Giải phương trình mũ $q^n = M$ để tìm $n$.',
            ],
            examplePromptMd: 'Tìm $x$ để ba số $x;\\; x + 4;\\; x + 12$ theo thứ tự lập thành một cấp số nhân.',
            exampleSolutionMd:
              '$(x + 4)^2 = x(x + 12) \\Leftrightarrow x^2 + 8x + 16 = x^2 + 12x \\Leftrightarrow 4x = 16 \\Leftrightarrow x = \\mathbf{4}$.',
            practiceItems: [
              {
                id: 'g11-toan-c2-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tìm $x$ để ba số $x - 1;\\; x + 1;\\; x + 5$ theo thứ tự lập thành một cấp số nhân.',
                hintMd: 'Giải $(x + 1)^2 = (x - 1)(x + 5)$.',
                expectedAnswer: '3',
                solutionMd: '$x^2 + 2x + 1 = x^2 + 4x - 5 \\Leftrightarrow 2x = 6 \\Leftrightarrow x = \\mathbf{3}$.',
              },
              {
                id: 'g11-toan-c2-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho CSN $(u_n)$ có $u_1 = 1, q = 2$. Tìm số nguyên dương $n$ biết $S_n = 127$.',
                hintMd: '$S_n = 1\\cdot\\frac{2^n - 1}{2 - 1} = 2^n - 1 = 127$.',
                expectedAnswer: '7',
                solutionMd: '$2^n - 1 = 127 \\Leftrightarrow 2^n = 128 = 2^7 \\Rightarrow n = \\mathbf{7}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Phân biệt mũ n vs n-1',
          title: 'Khi nào mũ $n$, khi nào mũ $n - 1$?',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Liệt kê từng năm rất dễ lệch 1 kì.',
          proMd: 'Nếu mốc đầu là $u_1$ (thứ tự đếm từ 1) $\\Rightarrow q^{n-1}$. Nếu mốc đầu là $T_0$ (lúc $t = 0$) $\\Rightarrow q^n$!',
          traps: [
            'Quên nghiệm âm $q < 0$ khi giải $q^2 = 4$ (phải xét xem đề có cho CSN các số dương không).',
            'Áp dụng công thức $S_n = u_1\\frac{1-q^n}{1-q}$ khi $q = 1$ (mẫu bằng 0!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c2-l2-q1',
            questionMd: 'Dãy số nào sau đây là cấp số nhân với công bội $q = -2$?',
            options: ['$1; 2; 4; 8$', '$1; -2; 4; -8$', '$2; 0; -2; -4$', '$1; -1; 1; -1$'],
            correctIdx: 1,
            explainMd: 'Ta có $\\frac{-2}{1} = \\frac{4}{-2} = \\frac{-8}{4} = -2$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 3 ====================
  {
    id: 'g11-toan-c3',
    grade: 11,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 3,
    titleKntt: 'Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm',
    titleCtst: 'Các số đặc trưng đo xu thế trung tâm cho mẫu số liệu ghép nhóm',
    ctstRef: 'Chương 5 · CTST Toán 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-toan-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Mẫu số liệu ghép nhóm · Số trung bình & Mốt ($M_o$)',
        titleCtst: 'Số trung bình và Mốt của mẫu số liệu ghép nhóm',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Giá trị đại diện:** Nhóm $[a_i; a_{i+1})$ có giá trị đại diện $c_i = \\frac{a_i + a_{i+1}}{2}$.',
          '**Số trung bình cộng:** $\\overline{x} = \\frac{m_1 c_1 + m_2 c_2 + \\dots + m_k c_k}{n}$ với $n = m_1 + \\dots + m_k$.',
          '**Mốt ($M_o$):** Nằm trong nhóm có tần số lớn nhất $n_m$: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}\\cdot(u_{m+1} - u_m)$.',
        ],
        formulas: [
          { label: 'Số trung bình ghép nhóm', latex: '$\\overline{x} = \\frac{1}{n}\\sum_{i=1}^k m_i c_i$', note: 'cᵢ = (aᵢ + aᵢ₊₁)/2' },
          { label: 'Mốt mẫu ghép nhóm', latex: '$M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}\\cdot h$', note: 'h = uₘ₊₁ - uₘ là độ dài nhóm' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c3-l1-d1',
            typeName: 'Dạng 1: Tính số trung bình cộng $\\overline{x}$ của mẫu ghép nhóm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính giá trị đại diện $c_i = \\frac{a_i + a_{i+1}}{2}$ cho từng nhóm.',
              'Tính $\\overline{x} = \\frac{\\sum m_i c_i}{n}$ (có thể bấm chế độ thống kê STAT 1-Var trên máy tính).',
            ],
            examplePromptMd: 'Tính số trung bình của mẫu số liệu: $[0;10): 2$, $[10;20): 5$, $[20;30): 3$.',
            exampleSolutionMd:
              'Giá trị đại diện: $c_1 = 5, c_2 = 15, c_3 = 25$; cỡ mẫu $n = 2 + 5 + 3 = 10$.\n$\\overline{x} = \\frac{2\\cdot 5 + 5\\cdot 15 + 3\\cdot 25}{10} = \\frac{160}{10} = \\mathbf{16}$.',
            practiceItems: [
              {
                id: 'g11-toan-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính số trung bình $\\overline{x}$ của mẫu ghép nhóm: $[10; 20)$ có $4$ giá trị; $[20; 30)$ có $6$ giá trị.',
                hintMd: '$c_1 = 15, c_2 = 25, n = 10$.',
                expectedAnswer: '21',
                solutionMd: '$\\overline{x} = \\frac{4\\cdot 15 + 6\\cdot 25}{10} = \\frac{210}{10} = \\mathbf{21}$.',
              },
              {
                id: 'g11-toan-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính $\\overline{x}$ của mẫu: $[0;4): 3$, $[4;8): 5$, $[8;12): 2$.',
                hintMd: '$c_1 = 2, c_2 = 6, c_3 = 10, n = 10$.',
                expectedAnswer: '5,6',
                solutionMd: '$\\overline{x} = \\frac{3\\cdot 2 + 5\\cdot 6 + 2\\cdot 10}{10} = \\frac{56}{10} = \\mathbf{5{,}6}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c3-l1-d2',
            typeName: 'Dạng 2: Xác định nhóm chứa mốt và tính Mốt $M_o$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tìm nhóm $[u_m; u_{m+1})$ có tần số lớn nhất $n_m$ (nếu nhóm đầu thì $n_{m-1} = 0$; nhóm cuối thì $n_{m+1} = 0$).',
              'Đặt $d_1 = n_m - n_{m-1}$, $d_2 = n_m - n_{m+1}$ rồi tính $M_o = u_m + \\frac{d_1}{d_1 + d_2}\\cdot h$.',
            ],
            examplePromptMd: 'Nhóm chứa mốt là $[10; 20)$ có tần số $12$, nhóm liền trước có tần số $6$, nhóm liền sau có tần số $9$. Tính $M_o$ (làm tròn 2 chữ số thập phân).',
            exampleSolutionMd:
              '$d_1 = 12 - 6 = 6$, $d_2 = 12 - 9 = 3$, $h = 10$.\n$M_o = 10 + \\frac{6}{6 + 3}\\cdot 10 = 10 + 6{,}67 = \\mathbf{16{,}67}$.',
            practiceItems: [
              {
                id: 'g11-toan-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nhóm chứa mốt là $[20; 30)$ có tần số $10$, hai nhóm kề trước và sau đều có tần số $6$. Tính mốt $M_o$.',
                hintMd: '$d_1 = d_2 = 4 \\Rightarrow M_o$ nằm chính giữa nhóm $[20;30)$.',
                expectedAnswer: '25',
                solutionMd: '$M_o = 20 + \\frac{4}{4 + 4}\\cdot 10 = \\mathbf{25}$.',
              },
              {
                id: 'g11-toan-c3-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nhóm chứa mốt là $[40; 50)$ có tần số $15$, nhóm liền trước có tần số $9$, nhóm liền sau có tần số $11$. Tính $M_o$.',
                hintMd: '$d_1 = 6, d_2 = 4, h = 10$.',
                expectedAnswer: '46',
                solutionMd: '$M_o = 40 + \\frac{6}{6 + 4}\\cdot 10 = 40 + 6 = \\mathbf{46}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Nhớ công thức Mốt không nhầm',
          title: 'Quy tắc $d_1 / (d_1 + d_2)$ kéo Mốt về phía cột cao hơn',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Học thuộc công thức dài với nhiều chỉ số $n_m, n_{m-1}, n_{m+1}$.',
          proMd: 'Gọi $d_1 = \\text{chênh trái}$, $d_2 = \\text{chênh phải}$ $\\Rightarrow M_o = u_m + \\frac{d_1}{d_1 + d_2}\\cdot h$. Kiểm tra nhanh: $M_o$ luôn nằm trong $[u_m; u_{m+1})$!',
          traps: [
            'Nếu bảng cho khoảng rời kiểu $[1;5], [6;10]$ phải hiệu chỉnh về nửa khoảng liên tiếp $[0{,}5; 5{,}5), [5{,}5; 10{,}5)$ trước khi tính.',
            'Quên nhân với độ dài nhóm $h = u_{m+1} - u_m$.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c3-l1-q1',
            questionMd: 'Giá trị đại diện của nhóm $[15; 25)$ là:',
            options: ['$10$', '$15$', '$20$', '$25$'],
            correctIdx: 2,
            explainMd: '$c = \\frac{15 + 25}{2} = 20$.',
          },
        ],
      },
      {
        id: 'g11-toan-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Trung vị ($M_e$) và Tứ phân vị ($Q_1, Q_2, Q_3$)',
        titleCtst: 'Trung vị và Tứ phân vị của mẫu số liệu ghép nhóm',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Trung vị ($M_e = Q_2$):** Chia mẫu số liệu thành 2 phần bằng nhau (mỗi phần $50\\%$); tìm nhóm đầu tiên có tần số tích lũy $\\ge \\frac{n}{2}$.',
          '**Tứ phân vị $Q_1, Q_3$:** Dùng cùng một công thức nội suy tuyến tính, chỉ thay mốc $\\frac{n}{2}$ bằng $\\frac{n}{4}$ (cho $Q_1$) và $\\frac{3n}{4}$ (cho $Q_3$).',
          '**Ý nghĩa:** Trung vị và tứ phân vị ít bị ảnh hưởng bởi các giá trị ngoại lệ (quá lớn hoặc quá bé) hơn số trung bình.',
        ],
        formulas: [
          { label: 'Trung vị (Q₂)', latex: '$M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m}\\cdot(u_{m+1} - u_m)$', note: 'C là tổng tần số các nhóm đứng trước' },
          { label: 'Tứ phân vị thứ nhất & thứ ba', latex: '$Q_1 = u_p + \\frac{\\frac{n}{4} - C_1}{n_p}\\cdot h;\\quad Q_3 = u_q + \\frac{\\frac{3n}{4} - C_3}{n_q}\\cdot h$', note: 'Cùng cấu trúc nội suy như Mₑ' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c3-l2-d1',
            typeName: 'Dạng 1: Tính trung vị $M_e$ của mẫu số liệu ghép nhóm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Lập dòng tần số tích lũy và tìm nhóm đầu tiên có tích lũy $\\ge \\frac{n}{2}$.',
              'Xác định $u_m, C, n_m, h$ rồi thay vào công thức $M_e$.',
            ],
            examplePromptMd: 'Cho mẫu $n = 40$: $[0;10): 8$, $[10;20): 16$, $[20;30): 16$. Tính trung vị $M_e$.',
            exampleSolutionMd:
              '$\\frac{n}{2} = 20$. Tích lũy: $8 \\to 24 \\to 40 \\Rightarrow$ nhóm chứa $M_e$ là $[10;20)$ với $C = 8, n_m = 16, h = 10$.\n$M_e = 10 + \\frac{20 - 8}{16}\\cdot 10 = 10 + 7{,}5 = \\mathbf{17{,}5}$.',
            practiceItems: [
              {
                id: 'g11-toan-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho mẫu $n = 20$: $[0;10): 6$, $[10;20): 8$, $[20;30): 6$. Tính trung vị $M_e$.',
                hintMd: '$n/2 = 10$, nhóm $[10;20)$ có $C = 6, n_m = 8$.',
                expectedAnswer: '15',
                solutionMd: '$M_e = 10 + \\frac{10 - 6}{8}\\cdot 10 = 10 + 5 = \\mathbf{15}$.',
              },
              {
                id: 'g11-toan-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho mẫu $n = 40$: $[10;20): 10$, $[20;30): 20$, $[30;40): 10$. Tính trung vị $M_e$.',
                hintMd: '$n/2 = 20$, nhóm $[20;30)$ có $C = 10, n_m = 20$.',
                expectedAnswer: '25',
                solutionMd: '$M_e = 20 + \\frac{20 - 10}{20}\\cdot 10 = 20 + 5 = \\mathbf{25}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c3-l2-d2',
            typeName: 'Dạng 2: Tính tứ phân vị $Q_1, Q_3$ của mẫu ghép nhóm',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $\\frac{n}{4}$ (cho $Q_1$) và $\\frac{3n}{4}$ (cho $Q_3$) rồi tra bảng tích lũy tìm nhóm chứa tương ứng.',
              'Thay vào công thức nội suy tuyến tính cho từng nhóm.',
            ],
            examplePromptMd: 'Mẫu $n = 40$: $[0;10): 5$, $[10;20): 15$, $[20;30): 12$, $[30;40): 8$. Tính $Q_1$ (làm tròn 2 chữ số thập phân).',
            exampleSolutionMd:
              '$\\frac{n}{4} = 10$. Tích lũy: $5 \\to 20 \\Rightarrow$ nhóm $[10;20)$ với $C_1 = 5, n_p = 15$.\n$Q_1 = 10 + \\frac{10 - 5}{15}\\cdot 10 \\approx \\mathbf{13{,}33}$.',
            practiceItems: [
              {
                id: 'g11-toan-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho mẫu $n = 40$: $[0;10): 6$, $[10;20): 8$, $[20;30): 16$, $[30;40): 10$. Tính tứ phân vị thứ nhất $Q_1$.',
                hintMd: '$n/4 = 10$, tích lũy $6 \\to 14 \\Rightarrow$ nhóm $[10;20)$, $C_1 = 6, n_p = 8$.',
                expectedAnswer: '15',
                solutionMd: '$Q_1 = 10 + \\frac{10 - 6}{8}\\cdot 10 = \\mathbf{15}$.',
              },
              {
                id: 'g11-toan-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Với cùng mẫu số liệu trên ($n = 40$: $[0;10): 6$, $[10;20): 8$, $[20;30): 16$, $[30;40): 10$), tính tứ phân vị thứ ba $Q_3$.',
                hintMd: '$3n/4 = 30$, tích lũy $6 \\to 14 \\to 30 \\Rightarrow$ nhóm $[20;30)$, $C_3 = 14, n_q = 16$.',
                expectedAnswer: '30',
                solutionMd: '$Q_3 = 20 + \\frac{30 - 14}{16}\\cdot 10 = 20 + 10 = \\mathbf{30}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Một công thức cho 3 đại lượng',
          title: 'Gom $Q_1, M_e, Q_3$ thành 1 công thức duy nhất',
          standardTime: '3 phút',
          proTime: '45 giây',
          standardMd: 'Học riêng 3 công thức $M_e, Q_1, Q_3$ dễ nhầm lẫn ký hiệu.',
          proMd: 'Chỉ nhớ đúng 1 công thức: $\\text{Đầu nhóm} + \\frac{\\text{Mốc} - \\text{Tích lũy trước}}{\\text{Tần số nhóm}}\\cdot h$, với Mốc lần lượt là $0{,}25n$, $0{,}5n$, $0{,}75n$!',
          traps: [
            'Lấy nhầm $C$ là tích lũy của chính nhóm đang xét (phải là tích lũy các nhóm ĐỨNG TRƯỚC).',
            'Xác định sai nhóm chứa $Q_3$ vì không cộng dồn tần số.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c3-l2-q1',
            questionMd: 'Trong mẫu số liệu ghép nhóm, tứ phân vị thứ hai $Q_2$ luôn bằng đại lượng nào?',
            options: ['Số trung bình $\\overline{x}$', 'Mốt $M_o$', 'Trung vị $M_e$', 'Khoảng biến thiên $R$'],
            correctIdx: 2,
            explainMd: 'Mốc $2n/4 = n/2$ nên $Q_2$ chính là trung vị $M_e$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 4 ====================
  {
    id: 'g11-toan-c4',
    grade: 11,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 4,
    titleKntt: 'Quan hệ song song trong không gian',
    titleCtst: 'Đường thẳng và Mặt phẳng · Quan hệ song song trong không gian',
    ctstRef: 'Chương 4 · CTST Toán 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-toan-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đường thẳng, Mặt phẳng & Giao tuyến hai mặt phẳng',
        titleCtst: 'Tìm giao tuyến, giao điểm và hai đường thẳng song song',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Tìm giao tuyến $(P) \\cap (Q)$:** Tìm 2 điểm chung phân biệt, HOẶC tìm 1 điểm chung và dùng định lí giao tuyến song song.',
          '**Định lí 3 đường giao tuyến:** Hai mặt phẳng chứa hai đường thẳng song song thì giao tuyến (nếu có) song song hoặc trùng với hai đường thẳng đó.',
          '**Tìm giao điểm $d \\cap (P)$:** Chọn mặt phẳng phụ $(Q) \\supset d$, tìm giao tuyến $\\Delta = (Q) \\cap (P)$, khi đó $I = d \\cap \\Delta$.',
        ],
        formulas: [
          { label: 'Giao tuyến song song', latex: '$a \\subset (P),\\; b \\subset (Q),\\; a \\parallel b,\\; S \\in (P)\\cap(Q) \\Rightarrow (P)\\cap(Q) = Sx \\parallel a \\parallel b$', note: 'Cực hay gặp ở hình chóp đáy thang/bình hành' },
          { label: 'Đường trung bình & Trọng tâm', latex: '$G_1, G_2 \\text{ là trọng tâm } \\triangle ABC, \\triangle ACD \\Rightarrow G_1 G_2 \\parallel BD,\\; G_1 G_2 = \\frac{1}{3}BD$', note: 'Dùng định lí Thales tam giác' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c4-l1-d1',
            typeName: 'Dạng 1: Tìm giao tuyến hai mặt phẳng trong hình chóp & tứ diện',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm điểm chung thứ nhất (thường là đỉnh chung $S$).',
              'Tìm điểm chung thứ hai ở mặt đáy (giao của hai cạnh không song song) hoặc dùng quan hệ song song ở đáy.',
            ],
            examplePromptMd: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AB \\parallel CD$). Tìm giao tuyến của $(SAB)$ và $(SCD)$.',
            exampleSolutionMd:
              'Ta có $S \\in (SAB) \\cap (SCD)$, $AB \\subset (SAB)$, $CD \\subset (SCD)$ và $AB \\parallel CD$.\nSuy ra $(SAB) \\cap (SCD) = Sx$ đi qua $S$ và **$Sx \\parallel AB \\parallel CD$**.',
            practiceItems: [
              {
                id: 'g11-toan-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O = AC \\cap BD$. Giao tuyến của $(SAC)$ và $(SBD)$ là đường thẳng nào?',
                hintMd: 'Tìm 2 điểm chung của $(SAC)$ và $(SBD)$.',
                expectedAnswer: 'SO',
                solutionMd: '$S$ và $O = AC \\cap BD$ đều thuộc cả hai mặt phẳng nên giao tuyến là **$SO$**.',
              },
              {
                id: 'g11-toan-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho hình chóp $S.ABCD$ có $AD \\parallel BC$ ($AD = 2BC$). Giao tuyến $(SAD) \\cap (SBC)$ đi qua $S$ và song song với cạnh đáy ngắn hơn nào?',
                hintMd: 'Hai mặt phẳng lần lượt chứa $AD$ và $BC$ song song với nhau.',
                expectedAnswer: 'BC',
                solutionMd: 'Giao tuyến là đường thẳng $Sx \\parallel AD \\parallel \\mathbf{BC}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c4-l1-d2',
            typeName: 'Dạng 2: Chứng minh song song và tính tỉ số đoạn thẳng trong không gian',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đưa hai đoạn thẳng về cùng một mặt phẳng chứa một tam giác hoặc hình thang.',
              'Vận dụng tính chất đường trung bình hoặc định lí Thales để tính tỉ số.',
            ],
            examplePromptMd: 'Cho tứ diện $ABCD$, $M, N$ là trung điểm $AB, AC$. Chứng minh $MN \\parallel BC$ và tính tỉ số $\\frac{MN}{BC}$.',
            exampleSolutionMd:
              'Trong $\\triangle ABC$, $MN$ là đường trung bình nên $MN \\parallel BC$ và $\\frac{MN}{BC} = \\mathbf{\\frac{1}{2}}$.',
            practiceItems: [
              {
                id: 'g11-toan-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho tứ diện $ABCD$. Gọi $G_1, G_2$ lần lượt là trọng tâm các tam giác $ABC$ và $ACD$. Tính tỉ số $\\frac{G_1 G_2}{BD}$ (viết dạng phân số).',
                hintMd: 'Gọi $M, N$ là trung điểm $BC, CD$: $\\frac{AG_1}{AM} = \\frac{AG_2}{AN} = \\frac{2}{3}$, còn $MN = \\frac{1}{2}BD$.',
                expectedAnswer: '1/3',
                solutionMd: '$G_1 G_2 = \\frac{2}{3}MN = \\frac{2}{3}\\cdot\\frac{1}{2}BD = \\frac{1}{3}BD \\Rightarrow \\mathbf{1/3}$.',
              },
              {
                id: 'g11-toan-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho hình chóp $S.ABCD$ đáy hình bình hành, $M, N$ là trung điểm $SA, SB$. Tính tỉ số $\\frac{MN}{CD}$ (viết dạng phân số).',
                hintMd: '$MN = \\frac{1}{2}AB$ và $AB = CD$.',
                expectedAnswer: '1/2',
                solutionMd: '$MN$ là đường trung bình $\\triangle SAB \\Rightarrow MN = \\frac{1}{2}AB = \\frac{1}{2}CD \\Rightarrow \\mathbf{1/2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 30s · Quy tắc "4 chữ trùng mặt"',
          title: 'Chỉ được cho 2 đường thẳng cắt nhau khi chúng ĐỒNG PHẲNG!',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Vẽ hình 2D rồi tưởng tượng hai nét cắt nhau là có giao điểm.',
          proMd: 'Trước khi viết $I = AB \\cap CD$, kiểm tra 4 điểm $A, B, C, D$ có cùng nằm trong 1 mặt phẳng (thường là mặt đáy hoặc mặt bên) hay không!',
          traps: [
            'Ngộ nhận hai đường thẳng chéo nhau (như $SA$ và $BC$ trong hình chóp) cắt nhau trên hình vẽ 2D.',
            'Quên chứng minh hai đường thẳng song song khi áp dụng định lí giao tuyến song song.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c4-l1-q1',
            questionMd: 'Hai đường thẳng không có điểm chung trong không gian thì chúng:',
            options: ['Chắc chắn song song', 'Chắc chắn chéo nhau', 'Song song hoặc chéo nhau', 'Vuông góc với nhau'],
            correctIdx: 2,
            explainMd: 'Không có điểm chung có thể đồng phẳng (song song) hoặc không đồng phẳng (chéo nhau).',
          },
        ],
      },
      {
        id: 'g11-toan-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Đường song song mặt · Hai mặt phẳng song song & Phép chiếu song song',
        titleCtst: 'Đường thẳng // Mặt phẳng · Hai mặt phẳng // · Phép chiếu song song',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Đường song song mặt:** $d \\not\\subset (P)$ và $d \\parallel a \\subset (P) \\Rightarrow d \\parallel (P)$.',
          '**Hai mặt phẳng song song:** $(P)$ chứa hai đường thẳng cắt nhau $a, b$ cùng song song với $(Q) \\Rightarrow (P) \\parallel (Q)$.',
          '**Định lí Thales & Phép chiếu song song:** Ba mặt phẳng song song chắn trên hai cát tuyến những đoạn thẳng tương ứng tỉ lệ; phép chiếu song song bảo toàn tính song song và tỉ số đoạn thẳng cùng phương.',
        ],
        formulas: [
          { label: 'Chứng minh (P) // (Q)', latex: '$a, b \\subset (P),\\; a \\cap b = I,\\; a \\parallel (Q),\\; b \\parallel (Q) \\Rightarrow (P) \\parallel (Q)$', note: 'Bắt buộc có điều kiện a cắt b!' },
          { label: 'Định lí Thales không gian', latex: '$\\frac{AB}{A\'B\'} = \\frac{BC}{B\'C\'} = \\frac{AC}{A\'C\'}$', note: 'Khi (P) // (Q) // (R) cắt 2 cát tuyến' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c4-l2-d1',
            typeName: 'Dạng 1: Chứng minh $d \\parallel (P)$ và $(P) \\parallel (Q)$ trong chóp, lăng trụ, hình hộp',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm đường thẳng $a \\subset (P)$ sao cho $d \\parallel a$ (thường qua đường trung bình hoặc hình bình hành).',
              'Với hai mặt phẳng, chỉ ra 2 cặp đường thẳng cắt nhau tương ứng song song.',
            ],
            examplePromptMd: 'Cho hình chóp $S.ABCD$ đáy bình hành, $M, N$ là trung điểm $SA, SD$. Chứng minh $MN \\parallel (SBC)$.',
            exampleSolutionMd:
              '$MN$ là đường trung bình $\\triangle SAD \\Rightarrow MN \\parallel AD$. Mà $AD \\parallel BC \\Rightarrow MN \\parallel BC$.\nLại có $BC \\subset (SBC)$ và $MN \\not\\subset (SBC) \\Rightarrow \\mathbf{MN \\parallel (SBC)}$.',
            practiceItems: [
              {
                id: 'g11-toan-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hình lăng trụ tam giác $ABC.A\'B\'C\'$ có bao nhiêu mặt bên là hình bình hành?',
                hintMd: 'Đáy là tam giác có $3$ cạnh.',
                expectedAnswer: '3',
                solutionMd: 'Lăng trụ tam giác có **3** mặt bên là hình bình hành: $ABB\'A\'$, $BCC\'B\'$, $CAA\'C\'$.',
              },
              {
                id: 'g11-toan-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong hình hộp $ABCD.A\'B\'C\'D\'$, mặt phẳng $(AB\'D\')$ song song với mặt phẳng nào tạo bởi ba đỉnh $B, C\', D$? (Viết dạng `(XYZ)`)',
                hintMd: 'Ta có $AB\' \\parallel DC\'$ và $AD\' \\parallel BC\'$.',
                expectedAnswer: '(BC\'D)',
                solutionMd: 'Vì $AB\' \\parallel DC\'$ và $B\'D\' \\parallel BD$ nên $(AB\'D\') \\parallel \\mathbf{(BC\'D)}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c4-l2-d2',
            typeName: 'Dạng 2: Định lí Thales trong không gian & Phép chiếu song song',
            level: 'VAN_DUNG',
            methodSteps: [
              'Lập tỉ số đoạn thẳng tương ứng trên hai cát tuyến theo định lí Thales.',
              'Dùng tính chất bảo toàn tỉ số trung điểm/chia đoạn của phép chiếu song song.',
            ],
            examplePromptMd: 'Ba mặt phẳng song song cắt hai cát tuyến tại $A, B, C$ và $A\', B\', C\'$. Biết $AB = 4, BC = 6, A\'B\' = 6$. Tính $B\'C\'$.',
            exampleSolutionMd:
              'Theo định lí Thales: $\\frac{AB}{BC} = \\frac{A\'B\'}{B\'C\'} \\Rightarrow B\'C\' = \\frac{6 \\cdot 6}{4} = \\mathbf{9}$.',
            practiceItems: [
              {
                id: 'g11-toan-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ba mặt phẳng song song cắt hai cát tuyến tại $A, B, C$ và $A\', B\', C\'$. Biết $AB = 3, BC = 9, A\'B\' = 4$. Tính $B\'C\'$.',
                hintMd: '$\\frac{3}{9} = \\frac{4}{B\'C\'}$.',
                expectedAnswer: '12',
                solutionMd: '$B\'C\' = \\frac{4\\cdot 9}{3} = \\mathbf{12}$.',
              },
              {
                id: 'g11-toan-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phép chiếu song song biến tam giác $ABC$ thành tam giác $A\'B\'C\'$ và trung điểm $M$ của $BC$ thành $M\'$ trên $B\'C\'$. Tính tỉ số $\\frac{B\'M\'}{B\'C\'}$ (dạng phân số).',
                hintMd: 'Phép chiếu song song bảo toàn tỉ số đoạn thẳng trên cùng một đường thẳng.',
                expectedAnswer: '1/2',
                solutionMd: '$\\frac{B\'M\'}{B\'C\'} = \\frac{BM}{BC} = \\mathbf{1/2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Bộ đôi mặt phẳng song song trong hình hộp',
          title: 'Ghi nhớ cặp $(AB\'D\') \\parallel (BC\'D)$ kinh điển trong hình hộp',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Xét từng cặp đường chéo mặt bên của hình hộp.',
          proMd: 'Trong hình hộp, 2 tam giác nối 3 đỉnh kề $A\'$ là $(AB\'D\')$ và 3 đỉnh kề $C$ là $(BC\'D)$ luôn song song và chia đường chéo $A\'C$ thành 3 đoạn bằng nhau!',
          traps: [
            'Quên ghi điều kiện $d \\not\\subset (P)$ khi chứng minh $d \\parallel (P)$.',
            'Lầm tưởng phép chiếu song song bảo toàn góc vuông hoặc độ dài đoạn thẳng (chỉ bảo toàn tính song song và tỉ số cùng phương!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c4-l2-q1',
            questionMd: 'Hình chiếu song song của hình vuông có thể là hình nào sau đây?',
            options: ['Hình bình hành', 'Hình thang cân (không phải hình bình hành)', 'Hình ngũ giác', 'Đường tròn'],
            correctIdx: 0,
            explainMd: 'Phép chiếu song song bảo toàn tính song song giữa các cặp cạnh đối, nên hình vuông chiếu thành hình bình hành (hoặc đoạn thẳng nếu mặt phẳng vuông góc phương chiếu).',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 5 ====================
  {
    id: 'g11-toan-c5',
    grade: 11,
    semester: 1,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 5,
    titleKntt: 'Giới hạn · Hàm số liên tục',
    titleCtst: 'Giới hạn · Hàm số liên tục',
    ctstRef: 'Chương 3 · CTST Toán 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-toan-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Giới hạn của dãy số & Giới hạn của hàm số',
        titleCtst: 'Giới hạn dãy số · Giới hạn hàm số dạng $0/0, \\infty/\\infty$',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Giới hạn dãy số hữu tỉ:** Chia cả tử và mẫu cho $n^k$ bậc cao nhất; tổng CSN lùi vô hạn ($|q|<1$) là $S = \\frac{u_1}{1 - q}$.',
          '**Dạng vô định $\\frac{0}{0}$:** Phân tích nhân tử $(x - x_0)$ (định lí Bézout/Hoocne) hoặc nhân liên hợp khi có căn thức.',
          '**Dạng $\\infty/\\infty$ khi $x \\to -\\infty$:** Chú ý $\\sqrt{x^2} = |x| = -x$ khi $x < 0$!',
        ],
        formulas: [
          { label: 'Tổng CSN lùi vô hạn', latex: '$S = \\frac{u_1}{1 - q}\\quad (|q| < 1)$', note: 'u₁ + u₁q + u₁q² + ...' },
          { label: 'Dạng bậc bằng nhau ở vô cực', latex: '$\\lim \\frac{a_k n^k + \\dots}{b_k n^k + \\dots} = \\frac{a_k}{b_k}$', note: 'Lấy tỉ số hệ số bậc cao nhất' },
          { label: 'Liên hợp căn bậc hai', latex: '$\\sqrt{A} - B = \\frac{A - B^2}{\\sqrt{A} + B}$', note: 'Khử dạng 0/0 và ∞ - ∞' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c5-l1-d1',
            typeName: 'Dạng 1: Giới hạn dãy số hữu tỉ & Tổng CSN lùi vô hạn',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh bậc tử và bậc mẫu: bằng nhau $\\to$ tỉ số hệ số đầu; bậc tử nhỏ hơn $\\to 0$.',
              'Với tổng CSN lùi vô hạn, tìm $u_1, q$ ($|q|<1$) và tính $S = \\frac{u_1}{1-q}$.',
            ],
            examplePromptMd: 'Tính $L = \\lim \\frac{3n^2 - n + 1}{2n^2 + 5}$ và $S = 1 + \\frac{1}{2} + \\frac{1}{4} + \\dots$.',
            exampleSolutionMd:
              '$L = \\lim \\frac{3 - \\frac{1}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n^2}} = \\mathbf{\\frac{3}{2}}$.\n$S = \\frac{1}{1 - \\frac{1}{2}} = \\mathbf{2}$.',
            practiceItems: [
              {
                id: 'g11-toan-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giới hạn $L = \\lim \\frac{4n^2 + 3n - 1}{2n^2 + 7}$.',
                hintMd: 'Tử và mẫu cùng bậc 2: lấy tỉ số $4/2$.',
                expectedAnswer: '2',
                solutionMd: '$L = \\frac{4}{2} = \\mathbf{2}$.',
              },
              {
                id: 'g11-toan-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính tổng cấp số nhân lùi vô hạn $S = 3 + 1 + \\frac{1}{3} + \\frac{1}{9} + \\dots$.',
                hintMd: '$u_1 = 3, q = \\frac{1}{3} \\Rightarrow S = \\frac{3}{1 - 1/3}$.',
                expectedAnswer: '4,5',
                solutionMd: '$S = \\frac{3}{2/3} = \\frac{9}{2} = \\mathbf{4{,}5}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c5-l1-d2',
            typeName: 'Dạng 2: Giới hạn hàm số dạng vô định $\\frac{0}{0}$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân tích đa thức chứa nhân tử $(x - x_0)$ hoặc nhân liên hợp để xuất hiện $(x - x_0)$.',
              'Rút gọn $(x - x_0)$ ở tử và mẫu rồi thay $x = x_0$.',
            ],
            examplePromptMd: 'Tính $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$.',
            exampleSolutionMd:
              '$\\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2}(x + 2) = \\mathbf{4}$.',
            practiceItems: [
              {
                id: 'g11-toan-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tính giới hạn $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
                hintMd: 'Phân tích $x^2 - 9 = (x - 3)(x + 3)$.',
                expectedAnswer: '6',
                solutionMd: '$\\lim_{x \\to 3}(x + 3) = \\mathbf{6}$.',
              },
              {
                id: 'g11-toan-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính giới hạn $\\lim_{x \\to 0} \\frac{\\sqrt{x + 4} - 2}{x}$.',
                hintMd: 'Nhân liên hợp $\\sqrt{x + 4} + 2$: tử thành $x + 4 - 4 = x$.',
                expectedAnswer: '0,25',
                solutionMd: '$\\lim_{x \\to 0}\\frac{1}{\\sqrt{x + 4} + 2} = \\frac{1}{2 + 2} = \\mathbf{0{,}25}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c5-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Giới hạn vô cực $\\infty - \\infty$ và $x \\to -\\infty$ chứa căn',
            level: 'NANG_CAO',
            methodSteps: [
              'Với $\\sqrt{x^2 + bx + c} - x$ khi $x \\to +\\infty$: nhân liên hợp rồi chia cho $x$, kết quả nhanh bằng $\\frac{b}{2}$.',
              'Khi $x \\to -\\infty$, đưa $x^2$ ra khỏi căn phải viết $\\sqrt{x^2} = -x$!',
            ],
            examplePromptMd: 'Tính $\\lim_{x \\to +\\infty}\\left(\\sqrt{x^2 + 4x} - x\\right)$.',
            exampleSolutionMd:
              '$\\lim_{x \\to +\\infty} \\frac{4x}{\\sqrt{x^2 + 4x} + x} = \\lim_{x \\to +\\infty} \\frac{4}{\\sqrt{1 + \\frac{4}{x}} + 1} = \\frac{4}{2} = \\mathbf{2}$.',
            practiceItems: [
              {
                id: 'g11-toan-c5-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tính giới hạn $\\lim_{x \\to +\\infty}\\left(\\sqrt{x^2 + 6x + 1} - x\\right)$.',
                hintMd: 'Nhân liên hợp được $\\frac{6x + 1}{\\sqrt{x^2 + 6x + 1} + x}$.',
                expectedAnswer: '3',
                solutionMd: '$\\lim_{x \\to +\\infty}\\frac{6 + 1/x}{\\sqrt{1 + 6/x + 1/x^2} + 1} = \\frac{6}{2} = \\mathbf{3}$.',
              },
              {
                id: 'g11-toan-c5-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tính giới hạn $\\lim_{x \\to -\\infty}\\frac{\\sqrt{4x^2 + 1}}{x - 1}$.',
                hintMd: 'Khi $x \\to -\\infty$ thì $\\sqrt{4x^2 + 1} = -x\\sqrt{4 + 1/x^2}$.',
                expectedAnswer: '-2',
                solutionMd: '$\\lim_{x \\to -\\infty}\\frac{-x\\sqrt{4 + 1/x^2}}{x(1 - 1/x)} = \\mathbf{-2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · CASIO CALC kiểm tra giới hạn',
          title: 'Nhẩm $\\lim_{x \\to +\\infty}(\\sqrt{a^2 x^2 + bx + c} - ax) = \\frac{b}{2a}$ & CALC $x_0 + 10^{-6}$',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Nhân liên hợp, rút gọn nhiều bước dễ nhầm dấu.',
          proMd: 'Nhập biểu thức vào CASIO, bấm CALC $x = x_0 + 10^{-6}$ (cho $x \\to x_0$) hoặc $x = 10^6$ (cho $x \\to +\\infty$) để kiểm tra đáp số trong 5 giây!',
          traps: [
            'Quên đổi dấu thành $-x$ khi đưa $x^2$ ra khỏi căn lúc $x \\to -\\infty$.',
            'Nhầm $\\lim_{x \\to 0^+} \\frac{1}{x} = +\\infty$ với $\\lim_{x \\to 0^-} \\frac{1}{x} = -\\infty$.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c5-l1-q1',
            questionMd: 'Giá trị của $\\lim \\frac{2n - 1}{n + 3}$ bằng:',
            options: ['$-\\frac{1}{3}$', '$0$', '$1$', '$2$'],
            correctIdx: 3,
            explainMd: 'Tử và mẫu cùng bậc 1 nên giới hạn bằng tỉ số hệ số cao nhất $\\frac{2}{1} = 2$.',
          },
        ],
      },
      {
        id: 'g11-toan-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Hàm số liên tục & Chứng minh phương trình có nghiệm',
        titleCtst: 'Hàm số liên tục tại một điểm, trên khoảng & Định lí giá trị trung gian',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Liên tục tại $x_0$:** $\\lim_{x \\to x_0} f(x) = f(x_0)$ (với hàm chia nhánh $<, >$ thì $\\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = f(x_0)$).',
          '**Định lí tồn tại nghiệm:** Nếu $f(x)$ liên tục trên $[a; b]$ và $f(a)\\cdot f(b) < 0$ thì phương trình $f(x) = 0$ có ít nhất một nghiệm thuộc $(a; b)$.',
        ],
        formulas: [
          { label: 'Điều kiện liên tục tại x₀', latex: '$\\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = f(x_0)$', note: 'Ba giá trị hữu hạn và bằng nhau' },
          { label: 'Chứng minh có nghiệm', latex: '$f \\text{ liên tục trên } [a;b],\\; f(a)\\cdot f(b) < 0 \\Rightarrow \\exists c \\in (a;b): f(c) = 0$', note: 'Chứng minh có k nghiệm: tìm k khoảng rời nhau đổi dấu' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c5-l2-d1',
            typeName: 'Dạng 1: Tìm tham số $m$ để hàm số liên tục tại $x_0$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $f(x_0)$ theo nhánh có dấu $=$ và tính $\\lim_{x \\to x_0} f(x)$ (hoặc giới hạn trái/phải).',
              'Giải phương trình $\\lim_{x \\to x_0} f(x) = f(x_0)$ để tìm $m$.',
            ],
            examplePromptMd: 'Tìm $m$ để $f(x) = \\begin{cases} \\frac{x^2 - 1}{x - 1} & \\text{khi } x \\neq 1 \\\\ m & \\text{khi } x = 1 \\end{cases}$ liên tục tại $x = 1$.',
            exampleSolutionMd:
              '$\\lim_{x \\to 1} f(x) = \\lim_{x \\to 1}(x + 1) = 2$; $f(1) = m$.\nĐể hàm liên tục tại $x = 1$ thì $m = \\mathbf{2}$.',
            practiceItems: [
              {
                id: 'g11-toan-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm $m$ để hàm số $f(x) = \\frac{x^2 - 4}{x - 2}$ khi $x \\neq 2$ và $f(2) = 2m$ liên tục tại $x = 2$.',
                hintMd: '$\\lim_{x \\to 2}(x + 2) = 4 = 2m$.',
                expectedAnswer: '2',
                solutionMd: '$\\lim_{x \\to 2} f(x) = 4$. Liên tục tại $x = 2 \\Leftrightarrow 2m = 4 \\Leftrightarrow m = \\mathbf{2}$.',
              },
              {
                id: 'g11-toan-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $a$ để hàm số $f(x) = x + 3$ (khi $x \\ge 1$) và $f(x) = ax^2 + 1$ (khi $x < 1$) liên tục tại $x = 1$.',
                hintMd: 'Cho giới hạn phải $f(1) = 4$ bằng giới hạn trái $a\\cdot 1^2 + 1$.',
                expectedAnswer: '3',
                solutionMd: '$\\lim_{x \\to 1^+} f(x) = f(1) = 4$; $\\lim_{x \\to 1^-} f(x) = a + 1$. Suy ra $a + 1 = 4 \\Rightarrow a = \\mathbf{3}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c5-l2-d2',
            typeName: 'Dạng 2: Chứng minh phương trình có nghiệm bằng tính liên tục',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt $f(x) = \\text{VT} - \\text{VP}$ và nêu rõ $f(x)$ là hàm đa thức nên liên tục trên $\\mathbb{R}$.',
              'Chọn các mốc $a, b$ phù hợp sao cho $f(a)\\cdot f(b) < 0$ rồi kết luận.',
            ],
            examplePromptMd: 'Chứng minh phương trình $x^3 - 3x + 1 = 0$ có ít nhất một nghiệm thuộc $(0; 1)$.',
            exampleSolutionMd:
              'Đặt $f(x) = x^3 - 3x + 1$ liên tục trên $[0; 1]$.\nTa có $f(0) = 1 > 0$, $f(1) = -1 < 0 \\Rightarrow f(0)\\cdot f(1) = -1 < 0$.\nVậy phương trình có ít nhất 1 nghiệm thuộc $(0; 1)$.',
            practiceItems: [
              {
                id: 'g11-toan-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $f(x) = x^3 - 3x + 1$. Tính tích $f(0)\\cdot f(1)$ để kiểm tra dấu trên $[0; 1]$.',
                hintMd: 'Tính $f(0) = 1$ và $f(1) = 1 - 3 + 1 = -1$.',
                expectedAnswer: '-1',
                solutionMd: '$f(0)\\cdot f(1) = 1\\cdot(-1) = \\mathbf{-1} < 0$.',
              },
              {
                id: 'g11-toan-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $f(x) = x^5 + x - 1$. Tính tích $f(0)\\cdot f(1)$.',
                hintMd: '$f(0) = -1$ và $f(1) = 1$.',
                expectedAnswer: '-1',
                solutionMd: '$f(0)\\cdot f(1) = (-1)\\cdot 1 = \\mathbf{-1} < 0$, suy ra PT có nghiệm trong $(0;1)$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Dùng TABLE dò khoảng đổi dấu',
          title: 'Bấm TABLE bước nhảy $0{,}5$ để tìm ngay khoảng $(a; b)$ trái dấu',
          standardTime: '3 phút',
          proTime: '20 giây',
          standardMd: 'Thử mò từng giá trị $x$ dễ tốn thời gian khi chứng minh có 3 nghiệm phân biệt.',
          proMd: 'Vào MODE TABLE nhập $f(x)$, quét từ $-3$ đến $3$, thấy cặp $f(a), f(b)$ đổi dấu là chốt ngay khoảng chứa nghiệm!',
          traps: [
            'Quên khẳng định câu "Hàm số $f(x)$ liên tục trên đoạn $[a; b]$" — bị trừ điểm tự luận.',
            'Hàm có mẫu triệt tiêu tại $x_0$ nằm trong $(a; b)$ thì KHÔNG liên tục trên $[a; b]$, không được áp dụng định lí!',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c5-l2-q1',
            questionMd: 'Hàm số $y = \\frac{x + 1}{x - 2}$ gián đoạn tại điểm nào?',
            options: ['$x = -1$', '$x = 0$', '$x = 1$', '$x = 2$'],
            correctIdx: 3,
            explainMd: 'Hàm phân thức hữu tỉ liên tục trên từng khoảng xác định $\\mathbb{R}\\setminus\\{2\\}$, nên gián đoạn tại $x = 2$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 6 ====================
  {
    id: 'g11-toan-c6',
    grade: 11,
    semester: 2,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 6,
    titleKntt: 'Hàm số Mũ và Hàm số Lôgarit',
    titleCtst: 'Hàm số Mũ và Hàm số Lôgarit',
    ctstRef: 'Chương 6 · CTST Toán 11 (Tập 2)',
    lessons: [
      {
        id: 'g11-toan-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Lũy thừa với số mũ thực & Phép tính Lôgarit',
        titleCtst: 'Phép tính Lũy thừa · Phép tính Lôgarit & Tập xác định',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Lũy thừa:** $a^m \\cdot a^n = a^{m+n}$; $(a^m)^n = a^{mn}$; $\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$ ($a > 0$).',
          '**Quy tắc Lôgarit ($0 < a \\neq 1; b, c > 0$):** $\\log_a(bc) = \\log_a b + \\log_a c$; $\\log_a\\frac{b}{c} = \\log_a b - \\log_a c$; $\\log_{a^\\alpha} b^\\beta = \\frac{\\beta}{\\alpha}\\log_a b$.',
          '**Hàm số Mũ & Logarit:** $y = a^x$ đồng biến khi $a > 1$, nghịch biến khi $0 < a < 1$; $y = \\log_a f(x)$ xác định khi $f(x) > 0$.',
        ],
        formulas: [
          { label: 'Lôgarit tích – thương – mũ', latex: '$\\log_a(bc) = \\log_a b + \\log_a c;\\quad \\log_{a^\\alpha} b^\\beta = \\frac{\\beta}{\\alpha}\\log_a b$', note: 'Chú ý mũ ở cơ số đưa ra ngoài là 1/α' },
          { label: 'Đổi cơ số Lôgarit', latex: '$\\log_a b = \\frac{\\log_c b}{\\log_c a} = \\frac{1}{\\log_b a}$', note: 'Quy tắc nối đuôi: logₐb · log_b c = logₐc' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c6-l1-d1',
            typeName: 'Dạng 1: Tính giá trị và rút gọn biểu thức Lũy thừa – Lôgarit',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đưa các số về dạng lũy thừa cùng cơ số nguyên tố ($2, 3, 5$).',
              'Áp dụng công thức $\\log_a(a^k) = k$ và tách tích/thương thành tổng/hiệu.',
            ],
            examplePromptMd: 'Tính giá trị biểu thức $P = \\log_2 16 + \\log_3 27 - \\log_5 1$.',
            exampleSolutionMd: '$P = \\log_2(2^4) + \\log_3(3^3) - 0 = 4 + 3 = \\mathbf{7}$.',
            practiceItems: [
              {
                id: 'g11-toan-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị $A = \\log_2 8 + \\log_3 9$.',
                hintMd: '$8 = 2^3, 9 = 3^2$.',
                expectedAnswer: '5',
                solutionMd: '$A = 3 + 2 = \\mathbf{5}$.',
              },
              {
                id: 'g11-toan-c6-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $a > 0$ thỏa mãn $\\log_2 a = 5$. Tính $B = \\log_2(4a^2)$.',
                hintMd: '$\\log_2(4a^2) = \\log_2 4 + 2\\log_2 a$.',
                expectedAnswer: '12',
                solutionMd: '$B = 2 + 2\\cdot 5 = \\mathbf{12}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c6-l1-d2',
            typeName: 'Dạng 2: Biểu diễn Lôgarit & Tập xác định hàm số Mũ – Lôgarit',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân tích số trong logarit thành tích các thừa số nguyên tố để tách theo ẩn $a, b$.',
              'Với $y = \\log_a f(x)$, đặt điều kiện $f(x) > 0$.',
            ],
            examplePromptMd: 'Đặt $a = \\log_2 3$. Hãy biểu diễn $\\log_2 12$ theo $a$.',
            exampleSolutionMd: '$\\log_2 12 = \\log_2(4 \\cdot 3) = \\log_2 4 + \\log_2 3 = \\mathbf{2 + a}$.',
            practiceItems: [
              {
                id: 'g11-toan-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số nguyên nhỏ nhất thuộc tập xác định của hàm số $y = \\log_2(x - 3)$.',
                hintMd: 'ĐKXĐ: $x - 3 > 0 \\Leftrightarrow x > 3$.',
                expectedAnswer: '4',
                solutionMd: 'Tập xác định $D = (3; +\\infty)$, số nguyên nhỏ nhất là **4**.',
              },
              {
                id: 'g11-toan-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\log_3 5 = a$. Tính giá trị biểu thức $P = \\log_3 45 - a$.',
                hintMd: '$45 = 9 \\cdot 5 \\Rightarrow \\log_3 45 = \\log_3 9 + \\log_3 5$.',
                expectedAnswer: '2',
                solutionMd: '$P = (2 + a) - a = \\mathbf{2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Gán biến STO trên CASIO',
          title: 'Kiểm tra biểu thức rút gọn Lôgarit bằng gán số ngẫu nhiên',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Biến đổi đổi cơ số nhiều bước dễ nhầm nghịch đảo.',
          proMd: 'Gán $a = 2{,}3$, bấm $\\text{Đề bài} - \\text{Đáp án}$ nếu ra $0$ là chính xác 100%!',
          traps: [
            'Viết sai $\\log_a(b + c) = \\log_a b + \\log_a c$ (CHỈ đúng cho tích $bc$, không đúng cho tổng!).',
            'Quên điều kiện $b > 0$ khi tách $\\log_2(x^2) = 2\\log_2|x|$.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c6-l1-q1',
            questionMd: 'Với $a > 0, a \\neq 1$, giá trị của $\\log_{a^2} a^6$ bằng:',
            options: ['$2$', '$3$', '$4$', '$12$'],
            correctIdx: 1,
            explainMd: '$\\log_{a^2} a^6 = \\frac{6}{2}\\log_a a = 3$.',
          },
        ],
      },
      {
        id: 'g11-toan-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Phương trình & Bất phương trình Mũ – Lôgarit',
        titleCtst: 'Phương trình, Bất phương trình Mũ – Lôgarit (Đổi chiều & Đặt ẩn phụ)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**PT cơ bản:** $a^{f(x)} = b \\Leftrightarrow f(x) = \\log_a b$ ($b > 0$); $\\log_a f(x) = b \\Leftrightarrow f(x) = a^b$ (nhớ ĐKXĐ $f(x) > 0$).',
          '**BPT đổi chiều:** Cơ số $a > 1$ **GIỮ CHIỀU**; cơ số $0 < a < 1$ **ĐỔI CHIỀU** và với logarit phải **chặn dưới $0$**.',
          '**Đặt ẩn phụ:** $t = a^x$ (luôn có điều kiện **$t > 0$**); $t = \\log_a x$ ($t \\in \\mathbb{R}$).',
        ],
        formulas: [
          { label: 'BPT Lôgarit cơ số 0 < a < 1', latex: '$\\log_a f(x) > b \\Leftrightarrow 0 < f(x) < a^b$', note: 'Vừa đổi chiều vừa chặn dưới 0!' },
          { label: 'Đặt ẩn phụ & Viète nhanh', latex: '$a^{2x} + pa^x + q = 0 \\Rightarrow x_1 + x_2 = \\log_a q\\; (q > 0)$', note: 'Với log²: x₁·x₂ = a^(t₁+t₂)' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c6-l2-d1',
            typeName: 'Dạng 1: Phương trình Mũ – Lôgarit cơ bản cùng cơ số',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đặt ĐKXĐ cho biểu thức trong logarit ($> 0$).',
              'Đưa về cùng cơ số hoặc mũ hóa hai vế rồi đối chiếu ĐKXĐ.',
            ],
            examplePromptMd: 'Giải phương trình $\\log_2(2x - 3) = 3$.',
            exampleSolutionMd:
              'ĐKXĐ: $x > \\frac{3}{2}$. PT $\\Leftrightarrow 2x - 3 = 2^3 = 8 \\Leftrightarrow x = \\mathbf{5{,}5}$ (thỏa mãn).',
            practiceItems: [
              {
                id: 'g11-toan-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Giải phương trình $3^{2x - 1} = 27$. Tìm nghiệm $x$.',
                hintMd: '$27 = 3^3 \\Rightarrow 2x - 1 = 3$.',
                expectedAnswer: '2',
                solutionMd: '$2x - 1 = 3 \\Leftrightarrow x = \\mathbf{2}$.',
              },
              {
                id: 'g11-toan-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Giải phương trình $\\log_3(x + 1) = 2$. Tìm nghiệm $x$.',
                hintMd: '$x + 1 = 3^2 = 9$.',
                expectedAnswer: '8',
                solutionMd: 'ĐKXĐ: $x > -1$. $x + 1 = 9 \\Leftrightarrow x = \\mathbf{8}$ (nhận).',
              },
            ],
          },
          {
            id: 'g11-toan-c6-l2-d2',
            typeName: 'Dạng 2: Bất phương trình Mũ – Lôgarit đổi chiều cơ số $0 < a < 1$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kiểm tra cơ số $a$: nếu $0 < a < 1$ thì đổi chiều bất đẳng thức.',
              'Kết hợp điều kiện $f(x) > 0$ đối với bất phương trình logarit.',
            ],
            examplePromptMd: 'Giải bất phương trình $\\log_{0,5}(x - 1) \\ge -2$.',
            exampleSolutionMd:
              'Vì $0 < 0{,}5 < 1$ nên đổi chiều và chặn dưới $0$: $0 < x - 1 \\le (0{,}5)^{-2} = 4 \\Leftrightarrow \\mathbf{1 < x \\le 5}$.',
            practiceItems: [
              {
                id: 'g11-toan-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Có bao nhiêu nghiệm nguyên của bất phương trình $\\log_{\\frac{1}{3}}(x - 2) > -2$?',
                hintMd: '$0 < x - 2 < (1/3)^{-2} = 9 \\Leftrightarrow 2 < x < 11$.',
                expectedAnswer: '8',
                solutionMd: '$2 < x < 11 \\Rightarrow x \\in \\{3; 4; 5; 6; 7; 8; 9; 10\\}$: có **8** nghiệm nguyên.',
              },
              {
                id: 'g11-toan-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm nghiệm nguyên nhỏ nhất của bất phương trình $(0{,}5)^{x - 1} < \\frac{1}{8}$.',
                hintMd: '$\\frac{1}{8} = (0{,}5)^3$; cơ số $0{,}5 < 1$ nên đổi chiều: $x - 1 > 3$.',
                expectedAnswer: '5',
                solutionMd: '$x - 1 > 3 \\Leftrightarrow x > 4 \\Rightarrow$ nghiệm nguyên nhỏ nhất là **5**.',
              },
            ],
          },
          {
            id: 'g11-toan-c6-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Đặt ẩn phụ giải Phương trình Mũ – Lôgarit',
            level: 'NANG_CAO',
            methodSteps: [
              'Đặt $t = a^x > 0$ hoặc $t = \\log_a x$, đưa về phương trình bậc hai theo $t$.',
              'Giải tìm $t$ (loại $t \\le 0$ với phương trình mũ) hoặc áp dụng Viète tính nhanh tổng/tích nghiệm $x$.',
            ],
            examplePromptMd: 'Giải phương trình $4^x - 5\\cdot 2^x + 4 = 0$.',
            exampleSolutionMd:
              'Đặt $t = 2^x > 0 \\Rightarrow t^2 - 5t + 4 = 0 \\Leftrightarrow t = 1$ hoặc $t = 4$ (nhận).\nSuy ra $x = 0$ hoặc $x = 2$. Vậy $S = \\mathbf{\\{0; 2\\}}$.',
            practiceItems: [
              {
                id: 'g11-toan-c6-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tính tích các nghiệm của phương trình $\\log_2^2 x - 5\\log_2 x + 6 = 0$.',
                hintMd: '$t_1 + t_2 = 5 \\Rightarrow x_1 x_2 = 2^{t_1 + t_2} = 2^5$.',
                expectedAnswer: '32',
                solutionMd: '$t \\in \\{2; 3\\} \\Rightarrow x \\in \\{4; 8\\}$. Tích các nghiệm $= 4\\cdot 8 = \\mathbf{32}$.',
              },
              {
                id: 'g11-toan-c6-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tính tổng các nghiệm của phương trình $9^x - 4\\cdot 3^x + 3 = 0$.',
                hintMd: 'Đặt $t = 3^x > 0 \\Rightarrow t = 1$ hoặc $t = 3$.',
                expectedAnswer: '1',
                solutionMd: '$t = 1 \\Rightarrow x = 0$; $t = 3 \\Rightarrow x = 1$. Tổng nghiệm $= 0 + 1 = \\mathbf{1}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Công thức Viète Mũ & Logarit',
          title: 'Tổng nghiệm Mũ = $\\log_a(c/a)$; Tích nghiệm Log = $a^{-b/a}$',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Giải nghiệm lẻ $t_1, t_2$ chứa căn rồi bấm logarit cộng lại.',
          proMd: 'Nếu $a^{2x} + pa^x + q = 0$ có 2 nghiệm dương $t_1, t_2$ thì $x_1 + x_2 = \\log_a(t_1 t_2) = \\log_a q$. Với $\\log_a^2 x + p\\log_a x + q = 0$ thì $x_1 x_2 = a^{t_1 + t_2} = a^{-p}$!',
          traps: [
            'Quên chặn dưới $f(x) > 0$ khi giải bất phương trình $\\log_{0,5} f(x) > b$, dẫn đến nhận vô số nghiệm âm!',
            'Quên điều kiện $t > 0$ khi đặt $t = a^x$.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c6-l2-q1',
            questionMd: 'Tập nghiệm của bất phương trình $\\left(\\frac{1}{2}\\right)^x > 4$ là:',
            options: ['$(-2; +\\infty)$', '$(-\\infty; -2)$', '$(2; +\\infty)$', '$(-\\infty; 2)$'],
            correctIdx: 1,
            explainMd: '$4 = (1/2)^{-2}$, cơ số $1/2 < 1$ nên đổi chiều: $x < -2$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 7 ====================
  {
    id: 'g11-toan-c7',
    grade: 11,
    semester: 2,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 7,
    titleKntt: 'Quan hệ vuông góc trong không gian',
    titleCtst: 'Quan hệ vuông góc trong không gian · Khoảng cách & Thể tích',
    ctstRef: 'Chương 8 · CTST Toán 11 (Tập 2)',
    lessons: [
      {
        id: 'g11-toan-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đường vuông góc mặt · Góc đường–mặt & Góc nhị diện',
        titleCtst: 'Đường thẳng $\\perp$ Mặt phẳng · Góc đường–mặt & Góc nhị diện',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Đường vuông góc mặt:** $d \\perp a, d \\perp b$ ($a, b$ cắt nhau trong $(P)$) $\\Rightarrow d \\perp (P)$, suy ra $d$ vuông góc với mọi đường nằm trong $(P)$.',
          '**Góc đường thẳng $d$ và mặt phẳng $(P)$:** Là góc nhọn giữa $d$ và hình chiếu $d\'$ của $d$ trên $(P)$: $\\sin\\varphi = \\frac{h}{\\text{cạnh bên}}$, $\\tan\\varphi = \\frac{h}{\\text{hình chiếu}}$.',
          '**Góc nhị diện $[P, d, Q]$:** Là góc $\\widehat{xOy}$ với $Ox \\subset (P), Oy \\subset (Q)$ cùng vuông góc cạnh $d$ tại $O$ (số đo từ $0^\\circ$ đến $180^\\circ$).',
        ],
        formulas: [
          { label: 'Góc đường – mặt (SA ⊥ đáy)', latex: '$\\tan\\widehat{(SM, (\\text{đáy}))} = \\frac{SA}{AM}$', note: 'A là chân đường cao, M là giao điểm với đáy' },
          { label: 'Góc nhị diện [S, BC, A]', latex: '$\\text{Kẻ } AH \\perp BC \\Rightarrow [S, BC, A] = \\widehat{SHA},\\; \\tan\\widehat{SHA} = \\frac{SA}{AH}$', note: 'Định lí 3 đường vuông góc: SH ⊥ BC' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c7-l1-d1',
            typeName: 'Dạng 1: Tính góc giữa đường thẳng và mặt phẳng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm giao điểm $M = d \\cap (P)$ và hình chiếu vuông góc $H$ của điểm $S \\in d$ lên $(P)$.',
              'Xét tam giác vuông $SHM$ tính $\\tan\\widehat{SMH} = \\frac{SH}{HM}$.',
            ],
            examplePromptMd: 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = a\\sqrt{3}$ và $AB = a$. Tính góc giữa $SB$ và $(ABC)$.',
            exampleSolutionMd:
              'Hình chiếu của $SB$ trên $(ABC)$ là $AB \\Rightarrow (SB, (ABC)) = \\widehat{SBA}$.\n$\\tan\\widehat{SBA} = \\frac{SA}{AB} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = \\mathbf{60^\\circ}$.',
            practiceItems: [
              {
                id: 'g11-toan-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho hình chóp $S.ABCD$ đáy là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Góc giữa $SB$ và $(ABCD)$ bằng bao nhiêu độ?',
                hintMd: '$\\tan\\widehat{SBA} = \\frac{SA}{AB} = 1$.',
                expectedAnswer: '45',
                solutionMd: '$\\tan\\widehat{SBA} = \\frac{a}{a} = 1 \\Rightarrow \\widehat{SBA} = \\mathbf{45^\\circ}$.',
              },
              {
                id: 'g11-toan-c7-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho hình chóp $S.ABCD$ đáy là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{2}$. Góc giữa $SC$ và $(ABCD)$ bằng bao nhiêu độ?',
                hintMd: 'Hình chiếu của $SC$ là $AC = a\\sqrt{2}$.',
                expectedAnswer: '45',
                solutionMd: '$\\tan\\widehat{SCA} = \\frac{SA}{AC} = \\frac{a\\sqrt{2}}{a\\sqrt{2}} = 1 \\Rightarrow \\mathbf{45^\\circ}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c7-l1-d2',
            typeName: 'Dạng 2: Xác định và tính góc nhị diện $[S, \\Delta, A]$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Từ chân đường cao $A$, kẻ $AH \\perp \\Delta$ (cạnh giao tuyến dưới đáy).',
              'Nối $SH$ (khi đó $SH \\perp \\Delta$ theo định lí 3 đường vuông góc) $\\Rightarrow$ góc phẳng nhị diện là $\\widehat{SHA}$.',
            ],
            examplePromptMd: 'Cho hình chóp $S.ABCD$ đáy là hình vuông cạnh $a$, $SA \\perp (ABCD)$, $SA = a\\sqrt{3}$. Tính số đo góc nhị diện $[S, BC, A]$.',
            exampleSolutionMd:
              'Ta có $AB \\perp BC$ và $SB \\perp BC$ (vì $BC \\perp (SAB)$) nên $[S, BC, A] = \\widehat{SBA}$.\n$\\tan\\widehat{SBA} = \\frac{SA}{AB} = \\sqrt{3} \\Rightarrow \\mathbf{60^\\circ}$.',
            practiceItems: [
              {
                id: 'g11-toan-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho hình chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA \\perp (ABCD)$, $SA = a$. Số đo góc nhị diện $[S, CD, A]$ bằng bao nhiêu độ?',
                hintMd: '$AD \\perp CD$ và $SD \\perp CD$ nên góc phẳng nhị diện là $\\widehat{SDA}$.',
                expectedAnswer: '45',
                solutionMd: '$\\tan\\widehat{SDA} = \\frac{SA}{AD} = 1 \\Rightarrow \\mathbf{45^\\circ}$.',
              },
              {
                id: 'g11-toan-c7-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho hình chóp $S.ABC$ đáy $\\triangle ABC$ vuông cân tại $B$ ($AB = BC = a$), $SA \\perp (ABC)$, $SA = a\\sqrt{3}$. Số đo góc nhị diện $[S, BC, A]$ bằng bao nhiêu độ?',
                hintMd: '$AB \\perp BC$ và $SB \\perp BC \\Rightarrow$ góc phẳng nhị diện là $\\widehat{SBA}$.',
                expectedAnswer: '60',
                solutionMd: '$\\tan\\widehat{SBA} = \\frac{SA}{AB} = \\sqrt{3} \\Rightarrow \\mathbf{60^\\circ}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Quy tắc "Từ chân kẻ vuông góc giao tuyến"',
          title: 'Dựng góc nhị diện $[S, \\Delta, H]$ chỉ bằng 2 nét kẻ',
          standardTime: '3 phút',
          proTime: '20 giây',
          standardMd: 'Đi tìm đường vuông góc chung trên mặt nghiêng trước rất dễ nhầm.',
          proMd: 'Luôn xuất phát từ **chân đường cao $H$**: (1) kẻ $HI \\perp \\Delta$; (2) nối $SI$ $\\Rightarrow$ góc $\\widehat{SIH}$ chính là góc phẳng nhị diện!',
          traps: [
            'Nhầm góc nhị diện (có thể là góc tù $0^\\circ < \\alpha < 180^\\circ$) với góc giữa hai mặt phẳng (luôn $\\le 90^\\circ$).',
            'Lấy nhầm cạnh bên không vuông góc với giao tuyến làm góc nhị diện.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c7-l1-q1',
            questionMd: 'Cho hình chóp $S.ABCD$ đáy hình vuông, $SA \\perp (ABCD)$. Đường thẳng $BC$ vuông góc với mặt phẳng nào?',
            options: ['$(SAC)$', '$(SAB)$', '$(SAD)$', '$(SBD)$'],
            correctIdx: 1,
            explainMd: '$BC \\perp AB$ (hình vuông) và $BC \\perp SA$ ($SA \\perp$ đáy) $\\Rightarrow BC \\perp (SAB)$.',
          },
        ],
      },
      {
        id: 'g11-toan-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Khoảng cách (3 nét kẻ & Tứ diện vuông) · Thể tích chóp & lăng trụ',
        titleCtst: 'Khoảng cách trong không gian · Thể tích khối chóp & lăng trụ',
        estimatedMinutes: 6,
        summaryBullets: [
          '**3 nét kẻ khoảng cách từ chân $H$ tới $(S\\Delta)$:** (1) Kẻ $HI \\perp \\Delta$; (2) Nối $SI$; (3) Kẻ $HK \\perp SI \\Rightarrow d = HK$ với $\\frac{1}{HK^2} = \\frac{1}{SH^2} + \\frac{1}{HI^2}$.',
          '**Tứ diện vuông $O.ABC$:** $OA, OB, OC$ đôi một vuông góc $\\Rightarrow \\frac{1}{d(O,(ABC))^2} = \\frac{1}{OA^2} + \\frac{1}{OB^2} + \\frac{1}{OC^2}$ và $V = \\frac{1}{6}OA\\cdot OB\\cdot OC$.',
          '**Thể tích:** Khối chóp $V = \\frac{1}{3}B\\cdot h$; khối lăng trụ $V = B\\cdot h$.',
        ],
        formulas: [
          { label: 'Thể tích chóp & lăng trụ', latex: '$V_{\\text{chóp}} = \\frac{1}{3}B\\cdot h;\\quad V_{\\text{lăng trụ}} = B\\cdot h$', note: 'Chóp có 1/3, lăng trụ KHÔNG có 1/3' },
          { label: 'Khoảng cách 3 nét kẻ', latex: '$\\frac{1}{d^2} = \\frac{1}{h^2} + \\frac{1}{HI^2} \\Rightarrow d = \\frac{h\\cdot HI}{\\sqrt{h^2 + HI^2}}$', note: 'Từ chân đường cao tới mặt bên' },
          { label: 'Tứ diện vuông O.ABC', latex: '$\\frac{1}{d^2} = \\frac{1}{OA^2} + \\frac{1}{OB^2} + \\frac{1}{OC^2};\\quad V = \\frac{1}{6}OA\\cdot OB\\cdot OC$', note: 'Cực nhanh cho chóp có cạnh bên ⊥ đáy vuông' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c7-l2-d1',
            typeName: 'Dạng 1: Tính thể tích khối chóp và khối lăng trụ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính diện tích đáy $B$ (tam giác vuông, tam giác đều $\\frac{a^2\\sqrt{3}}{4}$, hình vuông, chữ nhật).',
              'Xác định chiều cao $h$ rồi thay vào $V_{\\text{chóp}} = \\frac{1}{3}Bh$ hoặc $V_{\\text{lăng trụ}} = Bh$.',
            ],
            examplePromptMd: 'Cho hình chóp $S.ABCD$ đáy vuông cạnh $3$, $SA \\perp (ABCD)$ và $SA = 4$. Tính thể tích khối chóp.',
            exampleSolutionMd: '$B = 3^2 = 9$; $h = SA = 4 \\Rightarrow V = \\frac{1}{3}\\cdot 9\\cdot 4 = \\mathbf{12}$.',
            practiceItems: [
              {
                id: 'g11-toan-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính thể tích khối chóp có đáy là hình chữ nhật kích thước $3 \\times 4$ và chiều cao $h = 5$.',
                hintMd: '$V = \\frac{1}{3}\\cdot (3\\cdot 4)\\cdot 5$.',
                expectedAnswer: '20',
                solutionMd: '$V = \\frac{1}{3}\\cdot 12\\cdot 5 = \\mathbf{20}$.',
              },
              {
                id: 'g11-toan-c7-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính thể tích lăng trụ đứng có đáy là tam giác vuông hai cạnh góc vuông bằng $3$ và $4$, chiều cao $h = 5$.',
                hintMd: '$B = \\frac{1}{2}\\cdot 3\\cdot 4 = 6$ và $V = B\\cdot h$.',
                expectedAnswer: '30',
                solutionMd: '$V = 6\\cdot 5 = \\mathbf{30}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c7-l2-d2',
            typeName: 'Dạng 2: Khoảng cách 3 nét kẻ & Tứ diện vuông',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận diện góc tam diện vuông tại $O$ (hoặc tại $A$) để áp dụng công thức nghịch đảo bình phương.',
              'Hoặc kẻ 3 nét từ chân đường cao $H$ tới mặt bên $(S\\Delta)$.',
            ],
            examplePromptMd: 'Cho tứ diện vuông $O.ABC$ có $OA = 2, OB = 3, OC = 6$. Tính thể tích $V$ và khoảng cách $h = d(O, (ABC))$.',
            exampleSolutionMd:
              '$V = \\frac{1}{6}\\cdot 2\\cdot 3\\cdot 6 = \\mathbf{6}$.\n$\\frac{1}{h^2} = \\frac{1}{4} + \\frac{1}{9} + \\frac{1}{36} = \\frac{14}{36} = \\frac{7}{18} \\Rightarrow h = \\mathbf{\\frac{3\\sqrt{14}}{7}}$.',
            practiceItems: [
              {
                id: 'g11-toan-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho tứ diện vuông $O.ABC$ có $OA = 3, OB = 4, OC = 5$. Tính thể tích $V$ của tứ diện.',
                hintMd: '$V = \\frac{1}{6}\\cdot OA\\cdot OB\\cdot OC$.',
                expectedAnswer: '10',
                solutionMd: '$V = \\frac{1}{6}\\cdot 3\\cdot 4\\cdot 5 = \\mathbf{10}$.',
              },
              {
                id: 'g11-toan-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho tứ diện vuông $O.ABC$ có $OA = OB = OC = 3$. Gọi $d = d(O, (ABC))$. Tính giá trị của $d^2$.',
                hintMd: '$\\frac{1}{d^2} = \\frac{1}{9} + \\frac{1}{9} + \\frac{1}{9} = \\frac{1}{3}$.',
                expectedAnswer: '3',
                solutionMd: '$\\frac{1}{d^2} = \\frac{3}{9} = \\frac{1}{3} \\Rightarrow d^2 = \\mathbf{3}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c7-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Đổi điểm tính khoảng cách & Khoảng cách 2 đường chéo nhau',
            level: 'NANG_CAO',
            methodSteps: [
              'Đưa điểm bất kì $M$ về chân đường cao $H$ bằng tỉ số cắt mặt phẳng $\\frac{d(M, (P))}{d(H, (P))} = \\frac{MI}{HI}$.',
              'Với hai đường chéo nhau $a, b$: dựng mặt phẳng $(P)$ chứa $b$ và song song $a$, quy về $d(a, (P))$.',
            ],
            examplePromptMd: 'Cho hình chóp $S.ABCD$ đáy vuông cạnh $a$, $SA \\perp (ABCD)$, $SA = a$. Tính $d(C, (SBD))$.',
            exampleSolutionMd:
              'Vì $AC \\cap (SBD) = O$ là trung điểm $AC$ nên $d(C, (SBD)) = d(A, (SBD))$.\nTứ diện $A.SBD$ vuông tại $A$ nên $\\frac{1}{d^2} = \\frac{1}{a^2} + \\frac{1}{a^2} + \\frac{1}{a^2} = \\frac{3}{a^2} \\Rightarrow d = \\mathbf{\\frac{a\\sqrt{3}}{3}}$.',
            practiceItems: [
              {
                id: 'g11-toan-c7-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $4$. Gọi $d = d(AA\', BD)$. Tính $d^2$.',
                hintMd: 'Đoạn vuông góc chung của $AA\'$ và $BD$ là $AO = \\frac{1}{2}AC = 2\\sqrt{2}$.',
                expectedAnswer: '8',
                solutionMd: '$AO \\perp AA\'$ và $AO \\perp BD \\Rightarrow d = AO = 2\\sqrt{2} \\Rightarrow d^2 = \\mathbf{8}$.',
              },
              {
                id: 'g11-toan-c7-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho hình chóp $S.ABCD$ đáy vuông cạnh $6$, $SA \\perp (ABCD)$, $SA = 8$. Tính khoảng cách $d(A, (SBC))$.',
                hintMd: 'Vì $BC \\perp (SAB)$ nên $d(A, (SBC)) = AH$ là đường cao $\\triangle SAB$ vuông tại $A$.',
                expectedAnswer: '4,8',
                solutionMd: '$d = \\frac{SA\\cdot AB}{\\sqrt{SA^2 + AB^2}} = \\frac{8\\cdot 6}{10} = \\mathbf{4{,}8}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · 3 nét kẻ quy về chân đường cao',
          title: 'Luôn chuyển điểm về chân đường cao $H$ trước khi dựng khoảng cách!',
          standardTime: '5 phút',
          proTime: '45 giây',
          standardMd: 'Cố hạ vuông góc trực tiếp từ điểm $C$ hoặc trung điểm $M$ lên mặt nghiêng rất khó tính.',
          proMd: 'Nếu $CM \\parallel (P) \\Rightarrow d(C) = d(M)$; nếu $CH \\cap (P) = I \\Rightarrow \\frac{d(C)}{d(H)} = \\frac{CI}{HI}$. Sau đó bấm $d(H) = \\frac{h\\cdot HI}{\\sqrt{h^2 + HI^2}}$!',
          traps: [
            'Quên hệ số $\\frac{1}{3}$ khi tính thể tích khối chóp (hoặc thêm nhầm $\\frac{1}{3}$ vào khối lăng trụ!).',
            'Nhầm đường cao của hình chóp nghiêng với độ dài cạnh bên.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c7-l2-q1',
            questionMd: 'Thể tích khối chóp có diện tích đáy $B = 12$ và chiều cao $h = 5$ là:',
            options: ['$60$', '$30$', '$20$', '$15$'],
            correctIdx: 2,
            explainMd: '$V = \\frac{1}{3}Bh = \\frac{1}{3}\\cdot 12\\cdot 5 = 20$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 8 ====================
  {
    id: 'g11-toan-c8',
    grade: 11,
    semester: 2,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 8,
    titleKntt: 'Các quy tắc tính xác suất',
    titleCtst: 'Các quy tắc tính xác suất',
    ctstRef: 'Chương 7 · CTST Toán 11 (Tập 2)',
    lessons: [
      {
        id: 'g11-toan-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Biến cố hợp & Quy tắc cộng xác suất',
        titleCtst: 'Biến cố hợp · Biến cố xung khắc & Quy tắc cộng xác suất',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Biến cố hợp $A \\cup B$:** Xảy ra khi có **ít nhất một** trong hai biến cố $A, B$ xảy ra.',
          '**Quy tắc cộng tổng quát:** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
          '**Hai biến cố xung khắc ($A \\cap B = \\emptyset$):** $P(A \\cup B) = P(A) + P(B)$.',
        ],
        formulas: [
          { label: 'Quy tắc cộng tổng quát', latex: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', note: 'Luôn trừ phần giao để tránh đếm trùng!' },
          { label: 'Hai biến cố xung khắc', latex: '$A \\cap B = \\emptyset \\Rightarrow P(A \\cup B) = P(A) + P(B)$', note: 'Không thể đồng thời xảy ra' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c8-l1-d1',
            typeName: 'Dạng 1: Tính xác suất biến cố hợp bằng quy tắc cộng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem $A$ và $B$ có xung khắc không.',
              'Áp dụng $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
            ],
            examplePromptMd: 'Cho $P(A) = 0{,}4$, $P(B) = 0{,}5$ và $P(A \\cap B) = 0{,}2$. Tính $P(A \\cup B)$.',
            exampleSolutionMd: '$P(A \\cup B) = 0{,}4 + 0{,}5 - 0{,}2 = \\mathbf{0{,}7}$.',
            practiceItems: [
              {
                id: 'g11-toan-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho hai biến cố xung khắc $A, B$ biết $P(A) = 0{,}25$ và $P(B) = 0{,}35$. Tính $P(A \\cup B)$.',
                hintMd: 'Xung khắc nên $P(A \\cap B) = 0$.',
                expectedAnswer: '0,6',
                solutionMd: '$P(A \\cup B) = 0{,}25 + 0{,}35 = \\mathbf{0{,}6}$.',
              },
              {
                id: 'g11-toan-c8-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $P(A) = 0{,}6$, $P(B) = 0{,}5$, $P(A \\cap B) = 0{,}3$. Tính $P(A \\cup B)$.',
                hintMd: 'Áp dụng quy tắc cộng tổng quát.',
                expectedAnswer: '0,8',
                solutionMd: '$P(A \\cup B) = 0{,}6 + 0{,}5 - 0{,}3 = \\mathbf{0{,}8}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c8-l1-d2',
            typeName: 'Dạng 2: Bài toán thực tế khảo sát & rút thẻ (Biểu đồ Venn)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gọi biến cố $A, B$ và đếm số phần tử $n(A), n(B), n(A \\cap B)$.',
              'Tính $P(A \\cup B) = \\frac{n(A) + n(B) - n(A \\cap B)}{n(\\Omega)}$.',
            ],
            examplePromptMd: 'Một lớp có $40$ học sinh, trong đó $25$ em thích Toán, $20$ em thích Tiếng Anh và $10$ em thích cả hai. Tính xác suất chọn $1$ em thích ít nhất một trong hai môn.',
            exampleSolutionMd:
              '$P(A \\cup B) = \\frac{25 + 20 - 10}{40} = \\frac{35}{40} = \\mathbf{0{,}875}$.',
            practiceItems: [
              {
                id: 'g11-toan-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lớp có $50$ học sinh: $30$ em thích Bóng đá, $25$ em thích Cầu lông, $15$ em thích cả hai. Chọn ngẫu nhiên $1$ học sinh, tính xác suất chọn được em thích ít nhất một trong hai môn.',
                hintMd: '$P = \\frac{30 + 25 - 15}{50}$.',
                expectedAnswer: '0,8',
                solutionMd: '$P(A \\cup B) = \\frac{40}{50} = \\mathbf{0{,}8}$.',
              },
              {
                id: 'g11-toan-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Rút ngẫu nhiên $1$ thẻ từ $20$ thẻ đánh số từ $1$ đến $20$. Tính xác suất rút được số chia hết cho $4$ hoặc chia hết cho $5$.',
                hintMd: 'Chia hết $4$: $5$ số; chia hết $5$: $4$ số; chia hết cả $4$ và $5$ (chia hết $20$): $1$ số.',
                expectedAnswer: '0,4',
                solutionMd: '$n(A \\cup B) = 5 + 4 - 1 = 8 \\Rightarrow P = \\frac{8}{20} = \\mathbf{0{,}4}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Biểu đồ Venn không bao giờ đếm trùng',
          title: 'Vẽ 2 vòng tròn giao nhau: điền phần GIAO trước!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Cộng trực tiếp dễ quên trừ phần giao dẫn tới xác suất lớn hơn 1.',
          proMd: 'Điền số lượng phần giao $n(A \\cap B)$ ở giữa trước, rồi trừ ra hai cánh; tổng 3 vùng chia cho $n(\\Omega)$ ra ngay $P(A \\cup B)$!',
          traps: [
            'Nhầm lẫn "xung khắc" ($A \\cap B = \\emptyset$) với "độc lập" ($P(AB) = P(A)P(B)$).',
            'Quên trừ $P(A \\cap B)$ khi hai biến cố không xung khắc.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c8-l1-q1',
            questionMd: 'Cho $A, B$ là hai biến cố bất kì. Khẳng định nào luôn ĐÚNG?',
            options: [
              '$P(A \\cup B) = P(A) + P(B)$',
              '$P(A \\cup B) = P(A) + P(B) - P(AB)$',
              '$P(A \\cup B) = P(A)\\cdot P(B)$',
              '$P(A \\cup B) = 1 - P(AB)$',
            ],
            correctIdx: 1,
            explainMd: 'Quy tắc cộng tổng quát đúng cho mọi cặp biến cố là $P(A \\cup B) = P(A) + P(B) - P(AB)$.',
          },
        ],
      },
      {
        id: 'g11-toan-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Biến cố độc lập & Quy tắc nhân xác suất',
        titleCtst: 'Biến cố giao · Biến cố độc lập & Quy tắc nhân xác suất',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hai biến cố độc lập:** Việc xảy ra hay không xảy ra của $A$ không ảnh hưởng đến xác suất của $B$.',
          '**Quy tắc nhân:** Nếu $A, B$ độc lập thì $P(AB) = P(A)\\cdot P(B)$ (và các cặp $\\overline{A}, B$; $A, \\overline{B}$; $\\overline{A}, \\overline{B}$ cũng độc lập!).',
          '**Kĩ thuật biến cố đối:** $P(\\text{ít nhất một xảy ra}) = 1 - P(\\text{không có cái nào xảy ra}) = 1 - P(\\overline{A})P(\\overline{B})$.',
        ],
        formulas: [
          { label: 'Quy tắc nhân độc lập', latex: '$P(A \\cap B) = P(A)\\cdot P(B)$', note: 'Chỉ áp dụng khi A, B độc lập' },
          { label: 'Ít nhất một biến cố xảy ra', latex: '$P(A \\cup B) = 1 - P(\\overline{A})\\cdot P(\\overline{B})$', note: 'Cực gọn cho bài toán 2–3 xạ thủ, thiết bị' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c8-l2-d1',
            typeName: 'Dạng 1: Áp dụng trực tiếp quy tắc nhân hai biến cố độc lập',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định tính độc lập của hai biến cố $A, B$.',
              'Tính $P(AB) = P(A)\\cdot P(B)$ hoặc $P(\\overline{A}\\overline{B}) = (1 - P(A))(1 - P(B))$.',
            ],
            examplePromptMd: 'Hai xạ thủ bắn độc lập vào bia với xác suất trúng lần lượt là $0{,}7$ và $0{,}8$. Tính xác suất cả hai cùng bắn trúng.',
            exampleSolutionMd: 'Vì độc lập nên $P(AB) = 0{,}7 \\cdot 0{,}8 = \\mathbf{0{,}56}$.',
            practiceItems: [
              {
                id: 'g11-toan-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho hai biến cố độc lập $A, B$ có $P(A) = 0{,}5$ và $P(B) = 0{,}4$. Tính $P(AB)$.',
                hintMd: '$P(AB) = P(A)\\cdot P(B)$.',
                expectedAnswer: '0,2',
                solutionMd: '$P(AB) = 0{,}5 \\cdot 0{,}4 = \\mathbf{0{,}2}$.',
              },
              {
                id: 'g11-toan-c8-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hai xạ thủ độc lập có xác suất bắn trượt lần lượt là $0{,}2$ và $0{,}3$. Tính xác suất cả hai cùng bắn trượt.',
                hintMd: 'Nhân hai xác suất bắn trượt.',
                expectedAnswer: '0,06',
                solutionMd: '$P = 0{,}2 \\cdot 0{,}3 = \\mathbf{0{,}06}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c8-l2-d2',
            typeName: 'Dạng 2: Biến cố đối "Ít nhất một..." & Kết hợp quy tắc cộng – nhân',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gặp cụm từ "có ít nhất một...", luôn lập biến cố đối "không có cái nào...".',
              'Tính $P = 1 - P(\\overline{A})P(\\overline{B})$ (tránh chia nhiều trường hợp dễ sót).',
            ],
            examplePromptMd: 'Hai xạ thủ độc lập có xác suất trúng là $0{,}7$ và $0{,}8$. Tính xác suất có ít nhất một người bắn trúng.',
            exampleSolutionMd:
              'Biến cố đối là cả hai cùng trượt: $P(\\overline{A}\\overline{B}) = 0{,}3\\cdot 0{,}2 = 0{,}06$.\nSuy ra $P = 1 - 0{,}06 = \\mathbf{0{,}94}$.',
            practiceItems: [
              {
                id: 'g11-toan-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hai máy hoạt động độc lập, xác suất bị hỏng trong ngày của mỗi máy đều là $0{,}1$. Tính xác suất cả hai máy đều hoạt động tốt trong ngày.',
                hintMd: 'Xác suất hoạt động tốt của mỗi máy là $1 - 0{,}1 = 0{,}9$.',
                expectedAnswer: '0,81',
                solutionMd: '$P = 0{,}9 \\cdot 0{,}9 = \\mathbf{0{,}81}$.',
              },
              {
                id: 'g11-toan-c8-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai xạ thủ bắn độc lập với xác suất trúng lần lượt là $0{,}6$ và $0{,}8$. Tính xác suất có **ít nhất một** người bắn trúng.',
                hintMd: 'Lấy $1 - (1 - 0{,}6)(1 - 0{,}8)$.',
                expectedAnswer: '0,92',
                solutionMd: '$P = 1 - 0{,}4\\cdot 0{,}2 = 1 - 0{,}08 = \\mathbf{0{,}92}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Công thức "Đúng 1 người trúng"',
          title: 'Xác suất đúng 1 trong 2 người trúng: $P = P(A)(1-P(B)) + (1-P(A))P(B)$',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Vẽ cây xác suất dài dòng cho từng nhánh.',
          proMd: 'Chia nhanh 2 biến cố xung khắc: $A\\overline{B}$ và $\\overline{A}B$. Còn "ít nhất 1 trúng" thì lấy $1 - P(\\overline{A})P(\\overline{B})$ ngay!',
          traps: [
            'Lấy $P(A \\cup B) = P(A) + P(B) = 0{,}6 + 0{,}8 = 1{,}4$ (vô lí vì 2 biến cố độc lập KHÔNG xung khắc!).',
            'Áp dụng quy tắc nhân khi hai lần rút KHÔNG hoàn lại (không độc lập).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c8-l2-q1',
            questionMd: 'Tung đồng xu cân đối 2 lần độc lập. Xác suất cả 2 lần đều ra mặt sấp là:',
            options: ['$0{,}25$', '$0{,}5$', '$0{,}75$', '$1$'],
            correctIdx: 0,
            explainMd: '$P = 0{,}5 \\cdot 0{,}5 = 0{,}25$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 9 ====================
  {
    id: 'g11-toan-c9',
    grade: 11,
    semester: 2,
    subjectCode: 'TOAN_THPT',
    chapterNumber: 9,
    titleKntt: 'Đạo hàm',
    titleCtst: 'Đạo hàm',
    ctstRef: 'Chương 9 · CTST Toán 11 (Tập 2)',
    lessons: [
      {
        id: 'g11-toan-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Quy tắc tính đạo hàm & Đạo hàm hàm hợp',
        titleCtst: 'Đạo hàm hàm sơ cấp · Quy tắc tính & Đạo hàm hàm hợp',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Bảng đạo hàm cơ bản:** $(x^n)\' = nx^{n-1}$; $(\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}$; $(\\sin x)\' = \\cos x$; $(\\cos x)\' = -\\sin x$; $(e^x)\' = e^x$; $(\\ln x)\' = \\frac{1}{x}$.',
          '**Quy tắc tích & thương:** $(uv)\' = u\'v + uv\'$; $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$; riêng $\\left(\\frac{ax+b}{cx+d}\\right)\' = \\frac{ad - bc}{(cx+d)^2}$.',
          '**Đạo hàm hàm hợp:** $[f(u(x))]\' = f\'(u)\\cdot u\'(x)$ — luôn nhớ **nhân thêm $u\'$**!',
        ],
        formulas: [
          { label: 'Đạo hàm phân thức bậc 1/1', latex: '$\\left(\\frac{ax + b}{cx + d}\\right)\' = \\frac{ad - bc}{(cx + d)^2}$', note: 'Quy tắc đường chéo huyền - sắc' },
          { label: 'Đạo hàm hàm hợp quan trọng', latex: '$(u^n)\' = n u^{n-1} u\';\\quad (e^u)\' = u\' e^u;\\quad (\\ln u)\' = \\frac{u\'}{u}$', note: 'Mọi công thức cơ bản thay x bằng u đều nhân u\'' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c9-l1-d1',
            typeName: 'Dạng 1: Tính đạo hàm đa thức, phân thức và giá trị $f\'(x_0)$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Áp dụng công thức đạo hàm đa thức hoặc đường chéo $\\frac{ad - bc}{(cx+d)^2}$.',
              'Thay $x = x_0$ vào biểu thức đạo hàm vừa tìm.',
            ],
            examplePromptMd: 'Cho $f(x) = x^3 - 3x^2 + 5$. Tính $f\'(x)$ và $f\'(2)$.',
            exampleSolutionMd: '$f\'(x) = 3x^2 - 6x \\Rightarrow f\'(2) = 3\\cdot 4 - 6\\cdot 2 = \\mathbf{0}$.',
            practiceItems: [
              {
                id: 'g11-toan-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $f(x) = x^3 - 2x^2 + 5x - 1$. Tính $f\'(1)$.',
                hintMd: '$f\'(x) = 3x^2 - 4x + 5$.',
                expectedAnswer: '4',
                solutionMd: '$f\'(1) = 3 - 4 + 5 = \\mathbf{4}$.',
              },
              {
                id: 'g11-toan-c9-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $y = \\frac{2x + 1}{x - 1}$. Tính $y\'(2)$.',
                hintMd: '$y\' = \\frac{2(-1) - 1\\cdot 1}{(x - 1)^2} = \\frac{-3}{(x - 1)^2}$.',
                expectedAnswer: '-3',
                solutionMd: '$y\'(2) = \\frac{-3}{(2 - 1)^2} = \\mathbf{-3}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c9-l1-d2',
            typeName: 'Dạng 2: Đạo hàm hàm hợp (Lũy thừa, Mũ, Lôgarit, Lượng giác)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định lõi hàm bên trong $u(x)$ và hàm vỏ bên ngoài $f(u)$.',
              'Lấy đạo hàm hàm vỏ theo $u$ rồi nhân thêm $u\'(x)$.',
            ],
            examplePromptMd: 'Tính đạo hàm của hàm số $y = e^{2x} + \\sin 3x$.',
            exampleSolutionMd: '$y\' = (2x)\' e^{2x} + (3x)\'\\cos 3x = \\mathbf{2e^{2x} + 3\\cos 3x}$.',
            practiceItems: [
              {
                id: 'g11-toan-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $f(x) = \\ln(3x - 2)$. Tính $f\'(1)$.',
                hintMd: '$f\'(x) = \\frac{3}{3x - 2}$.',
                expectedAnswer: '3',
                solutionMd: '$f\'(1) = \\frac{3}{3\\cdot 1 - 2} = \\mathbf{3}$.',
              },
              {
                id: 'g11-toan-c9-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $y = (2x - 1)^3$. Tính $y\'(1)$.',
                hintMd: '$y\' = 3(2x - 1)^2 \\cdot 2 = 6(2x - 1)^2$.',
                expectedAnswer: '6',
                solutionMd: '$y\'(1) = 6(2 - 1)^2 = \\mathbf{6}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Phím d/dx trên máy tính bỏ túi',
          title: 'Kiểm tra đạo hàm tức thì bằng phím $\\frac{d}{dx}\\Big|_{x = x_0}$',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Khai triển $(u/v)\'$ nhiều dấu trừ dễ sai.',
          proMd: 'Bấm `SHIFT` + `∫` (chức năng $\\frac{d}{dx}$) nhập $f(x)$ tại $x = 1{,}5$ rồi so với đáp số đạo hàm tại $x = 1{,}5$ — chính xác tuyệt đối!',
          traps: [
            'Quên nhân thêm $u\'$ khi đạo hàm hàm hợp (VD: viết $(\\sin 2x)\' = \\cos 2x$ thiếu số $2$!).',
            'Nhầm dấu: $(\\cos x)\' = -\\sin x$ có dấu TRỪ!',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c9-l1-q1',
            questionMd: 'Đạo hàm của hàm số $y = 2^x$ là:',
            options: ['$x\\cdot 2^{x-1}$', '$2^x \\ln 2$', '$\\frac{2^x}{\\ln 2}$', '$2^x$'],
            correctIdx: 1,
            explainMd: 'Theo công thức $(a^x)\' = a^x \\ln a$, ta có $(2^x)\' = 2^x \\ln 2$.',
          },
        ],
      },
      {
        id: 'g11-toan-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Phương trình tiếp tuyến & Đạo hàm cấp hai (Vận tốc – Gia tốc)',
        titleCtst: 'Ý nghĩa hình học, vật lí của đạo hàm & Đạo hàm cấp hai',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Phương trình tiếp tuyến tại $M(x_0; y_0)$:** $y = f\'(x_0)(x - x_0) + y_0$, trong đó $k = f\'(x_0)$ là hệ số góc.',
          '**Quan hệ song song – vuông góc:** Tiếp tuyến $\\parallel (d): y = ax + b \\Rightarrow k = a$; tiếp tuyến $\\perp (d) \\Rightarrow k\\cdot a = -1$.',
          '**Ý nghĩa vật lí:** Vận tốc tức thời $v(t) = s\'(t)$; gia tốc tức thời $a(t) = v\'(t) = s\'\'(t)$.',
        ],
        formulas: [
          { label: 'Phương trình tiếp tuyến', latex: '$y = f\'(x_0)(x - x_0) + f(x_0)$', note: 'Cần đủ 3 số: x₀, y₀, k = f\'(x₀)' },
          { label: 'Vận tốc & Gia tốc tức thời', latex: '$v(t) = s\'(t);\\quad a(t) = v\'(t) = s\'\'(t)$', note: 'Ứng dụng trực tiếp sang Vật lí 11' },
        ],
        problemTypes: [
          {
            id: 'g11-toan-c9-l2-d1',
            typeName: 'Dạng 1: Viết phương trình tiếp tuyến tại điểm $M(x_0; y_0)$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $y_0 = f(x_0)$ và hệ số góc $k = f\'(x_0)$.',
              'Thay vào $y = k(x - x_0) + y_0$ rồi rút gọn về dạng $y = ax + b$.',
            ],
            examplePromptMd: 'Viết phương trình tiếp tuyến của đồ thị $y = x^3 - 3x + 2$ tại điểm có hoành độ $x_0 = 2$.',
            exampleSolutionMd:
              '$y_0 = 2^3 - 6 + 2 = 4$; $y\' = 3x^2 - 3 \\Rightarrow k = y\'(2) = 9$.\nTiếp tuyến: $y = 9(x - 2) + 4 \\Leftrightarrow \\mathbf{y = 9x - 14}$.',
            practiceItems: [
              {
                id: 'g11-toan-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính hệ số góc tiếp tuyến của đồ thị hàm số $y = x^2 - 4x + 5$ tại điểm có hoành độ $x_0 = 3$.',
                hintMd: '$k = y\'(3)$ với $y\' = 2x - 4$.',
                expectedAnswer: '2',
                solutionMd: '$k = 2\\cdot 3 - 4 = \\mathbf{2}$.',
              },
              {
                id: 'g11-toan-c9-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tiếp tuyến của đồ thị $y = x^3 + 1$ tại điểm $M(1; 2)$ có dạng $y = ax + b$. Tính $a + b$.',
                hintMd: '$k = 3(1)^2 = 3 \\Rightarrow y = 3(x - 1) + 2 = 3x - 1$.',
                expectedAnswer: '2',
                solutionMd: '$y = 3x - 1 \\Rightarrow a = 3, b = -1 \\Rightarrow a + b = \\mathbf{2}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c9-l2-d2',
            typeName: 'Dạng 2: Bài toán vận tốc $v = s\'(t)$ và gia tốc $a = s\'\'(t)$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Lấy đạo hàm cấp 1 để tìm vận tốc $v(t) = s\'(t)$.',
              'Lấy đạo hàm cấp 2 để tìm gia tốc $a(t) = s\'\'(t)$, rồi thay $t$ hoặc giải phương trình theo yêu cầu.',
            ],
            examplePromptMd: 'Một chất điểm chuyển động theo phương trình $s(t) = t^3 - 3t^2 + 5t$ (m). Tính vận tốc và gia tốc tại $t = 2\\text{ s}$.',
            exampleSolutionMd:
              '$v(t) = 3t^2 - 6t + 5 \\Rightarrow v(2) = \\mathbf{5\\text{ m/s}}$.\n$a(t) = 6t - 6 \\Rightarrow a(2) = \\mathbf{6\\text{ m/s}^2}$.',
            practiceItems: [
              {
                id: 'g11-toan-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một vật chuyển động theo phương trình $s(t) = 2t^3 - 3t^2 + 4t$ (m). Tính vận tốc của vật tại thời điểm $t = 2\\text{ s}$ (đơn vị m/s).',
                hintMd: '$v(t) = 6t^2 - 6t + 4$.',
                expectedAnswer: '16',
                solutionMd: '$v(2) = 6(4) - 6(2) + 4 = \\mathbf{16}\\text{ m/s}$.',
              },
              {
                id: 'g11-toan-c9-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vật chuyển động theo phương trình $s(t) = t^3 - 6t^2 + 9t$ (m). Tại thời điểm $t$ (giây) nào thì gia tốc của vật triệt tiêu ($a(t) = 0$)?',
                hintMd: '$v(t) = 3t^2 - 12t + 9 \\Rightarrow a(t) = 6t - 12$.',
                expectedAnswer: '2',
                solutionMd: '$a(t) = 6t - 12 = 0 \\Leftrightarrow t = \\mathbf{2}\\text{ s}$.',
              },
            ],
          },
          {
            id: 'g11-toan-c9-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Tiếp tuyến biết hệ số góc $k$ (song song / vuông góc)',
            level: 'NANG_CAO',
            methodSteps: [
              'Suy ra hệ số góc $k$ từ giả thiết song song ($k = a$) hoặc vuông góc ($k = -1/a$).',
              'Giải phương trình $f\'(x_0) = k$ tìm hoành độ tiếp điểm $x_0$, kiểm tra loại nghiệm trùng nếu có.',
            ],
            examplePromptMd: 'Tìm hoành độ tiếp điểm các tiếp tuyến của đồ thị $y = x^3 - 3x$ song song với đường thẳng $y = 9x + 1$.',
            exampleSolutionMd:
              '$y\'(x_0) = 9 \\Leftrightarrow 3x_0^2 - 3 = 9 \\Leftrightarrow x_0^2 = 4 \\Leftrightarrow x_0 = \\mathbf{\\pm 2}$ (cả 2 tiếp tuyến đều không trùng đường thẳng đã cho).',
            practiceItems: [
              {
                id: 'g11-toan-c9-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Có bao nhiêu tiếp tuyến của đồ thị $y = \\frac{x + 1}{x - 1}$ có hệ số góc $k = -2$?',
                hintMd: 'Giải $y\'(x_0) = \\frac{-2}{(x_0 - 1)^2} = -2 \\Leftrightarrow (x_0 - 1)^2 = 1$.',
                expectedAnswer: '2',
                solutionMd: '$(x_0 - 1)^2 = 1 \\Leftrightarrow x_0 = 0$ hoặc $x_0 = 2$. Có **2** tiếp tuyến.',
              },
              {
                id: 'g11-toan-c9-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tiếp tuyến của đồ thị $y = x^2 + 2x$ vuông góc với đường thẳng $y = -\\frac{1}{4}x + 1$ có hoành độ tiếp điểm $x_0$ bằng bao nhiêu?',
                hintMd: 'Vuông góc nên $k = 4$; giải $2x_0 + 2 = 4$.',
                expectedAnswer: '1',
                solutionMd: '$k\\cdot\\left(-\\frac{1}{4}\\right) = -1 \\Rightarrow k = 4 \\Rightarrow 2x_0 + 2 = 4 \\Leftrightarrow x_0 = \\mathbf{1}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Kiểm tra tiếp tuyến song song bị trùng',
          title: 'Viết xong tiếp tuyến song song $y = ax + b$, nhớ soi hệ số tự do!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Giải xong $f\'(x_0) = a$ rồi kết luận ngay có 2 tiếp tuyến.',
          proMd: 'Nếu phương trình tiếp tuyến tìm được có hệ số tự do bằng đúng $b$ của đường thẳng đề cho thì bị **TRÙNG** (phải loại nghiệm đó đi!).',
          traps: [
            'Nhầm "tiếp tuyến tại điểm $M$" ($M$ là tiếp điểm) với "tiếp tuyến đi qua điểm $A$" ($A$ không nhất thiết là tiếp điểm).',
            'Nhầm vận tốc cực đại (tại $a(t) = 0$) với thời điểm dừng lại ($v(t) = 0$).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-toan-c9-l2-q1',
            questionMd: 'Cho $f(x) = \\sin 2x$. Đạo hàm cấp hai $f\'\'(x)$ là:',
            options: ['$4\\sin 2x$', '$-4\\sin 2x$', '$2\\cos 2x$', '$-2\\sin 2x$'],
            correctIdx: 1,
            explainMd: '$f\'(x) = 2\\cos 2x \\Rightarrow f\'\'(x) = -4\\sin 2x$.',
          },
        ],
      },
    ],
  },
]
