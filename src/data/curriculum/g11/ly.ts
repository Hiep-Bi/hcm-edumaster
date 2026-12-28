import type { CurriculumChapter } from '@/types/curriculum'

export const G11_LY_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g11-ly-c1',
    grade: 11,
    semester: 1,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 1,
    titleKntt: 'Dao động',
    titleCtst: 'Dao động điều hòa · Năng lượng & Cộng hưởng',
    ctstRef: 'Chương 1 · CTST Vật lí 11',
    lessons: [
      {
        id: 'g11-ly-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Phương trình dao động điều hòa $x = A\\cos(\\omega t + \\varphi)$',
        titleCtst: 'Mô tả & Các đại lượng đặc trưng của dao động điều hòa',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Phương trình dao động điều hòa:** $x = A\\cos(\\omega t + \\varphi)$ (trong đó $A > 0$ là biên độ, $\\omega = \\frac{2\\pi}{T} = 2\\pi f$ là tần số góc, $\\varphi$ là pha ban đầu).',
          '**Vận tốc & Gia tốc:** $v = x\' = -\\omega A\\sin(\\omega t + \\varphi)$ (sớm pha $\\frac{\\pi}{2}$ so với $x$); $a = v\' = -\\omega^2 x$ (ngược pha với $x$, luôn hướng về VTCB).',
          '**Giá trị cực đại:** $v_{\\max} = \\omega A$ (tại VTCB); $a_{\\max} = \\omega^2 A$ (tại hai biên); chiều dài quỹ đạo $L = 2A$.',
        ],
        formulas: [
          { label: 'Liên hệ T, f, ω', latex: '$\\omega = \\frac{2\\pi}{T} = 2\\pi f;\\quad L = 2A$', note: 'Chú ý đổi đơn vị cm ↔ m' },
          { label: 'Vận tốc & Gia tốc cực đại', latex: '$v_{\\max} = \\omega A;\\quad a_{\\max} = \\omega^2 A = \\omega v_{\\max}$', note: 'Từ v_max và a_max suy ra ngay ω = a_max / v_max' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c1-l1-d1',
            typeName: 'Dạng 1: Đọc thông số từ phương trình $x = A\\cos(\\omega t + \\varphi)$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đồng nhất phương trình đề bài với dạng chuẩn $x = A\\cos(\\omega t + \\varphi)$ ($A > 0$).',
              'Tính $T = \\frac{2\\pi}{\\omega}$, $f = \\frac{\\omega}{2\\pi}$, $v_{\\max} = \\omega A$ và $a_{\\max} = \\omega^2 A$.',
            ],
            examplePromptMd: 'Một vật dao động điều hòa với phương trình $x = 6\\cos\\left(4\\pi t - \\frac{\\pi}{3}\\right)\\text{ (cm)}$. Tính chu kì $T$, tần số $f$ và chiều dài quỹ đạo $L$.',
            exampleSolutionMd:
              '$A = 6\\text{ cm} \\Rightarrow L = 2A = \\mathbf{12\\text{ cm}}$.\n$\\omega = 4\\pi\\text{ rad/s} \\Rightarrow T = \\frac{2\\pi}{4\\pi} = \\mathbf{0{,}5\\text{ s}}$, $f = \\frac{1}{T} = \\mathbf{2\\text{ Hz}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Vật dao động điều hòa với $x = 5\\cos\\left(10\\pi t + \\frac{\\pi}{6}\\right)\\text{ (cm)}$. Tính tần số dao động $f$ (Hz).',
                hintMd: '$f = \\frac{\\omega}{2\\pi}$.',
                expectedAnswer: '5',
                solutionMd: '$f = \\frac{10\\pi}{2\\pi} = \\mathbf{5}\\text{ Hz}$.',
              },
              {
                id: 'g11-ly-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một vật dao động điều hòa trên quỹ đạo dài $16\\text{ cm}$ với tần số góc $\\omega = 5\\text{ rad/s}$. Tính tốc độ cực đại $v_{\\max}$ (cm/s).',
                hintMd: '$A = L/2 = 8\\text{ cm}$; $v_{\\max} = \\omega A$.',
                expectedAnswer: '40',
                solutionMd: '$A = 8\\text{ cm} \\Rightarrow v_{\\max} = 5\\cdot 8 = \\mathbf{40}\\text{ cm/s}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c1-l1-d2',
            typeName: 'Dạng 2: Tìm $\\omega, A$ từ $v_{\\max}, a_{\\max}$ và tính li độ, gia tốc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng $\\omega = \\frac{a_{\\max}}{v_{\\max}}$ và $A = \\frac{v_{\\max}^2}{a_{\\max}}$ (nhớ đồng nhất đơn vị m hay cm!).',
              'Dùng $a = -\\omega^2 x$ để liên hệ trực tiếp gia tốc và li độ.',
            ],
            examplePromptMd: 'Vật dao động điều hòa có $v_{\\max} = 20\\text{ cm/s}$ và $a_{\\max} = 100\\text{ cm/s}^2$. Tính $\\omega$ và biên độ $A$.',
            exampleSolutionMd:
              '$\\omega = \\frac{a_{\\max}}{v_{\\max}} = \\frac{100}{20} = \\mathbf{5\\text{ rad/s}}$.\n$A = \\frac{v_{\\max}}{\\omega} = \\frac{20}{5} = \\mathbf{4\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vật dao động điều hòa có $v_{\\max} = 30\\text{ cm/s}$ và $a_{\\max} = 1{,}5\\text{ m/s}^2$. Tính biên độ $A$ (cm).',
                hintMd: 'Đổi $a_{\\max} = 150\\text{ cm/s}^2 \\Rightarrow \\omega = 150/30 = 5\\text{ rad/s}$.',
                expectedAnswer: '6',
                solutionMd: '$\\omega = \\frac{150}{30} = 5\\text{ rad/s} \\Rightarrow A = \\frac{30}{5} = \\mathbf{6}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vật dao động điều hòa với $\\omega = 4\\text{ rad/s}$. Khi vật ở li độ $x = -3\\text{ cm}$ thì gia tốc $a$ bằng bao nhiêu $\\text{cm/s}^2$?',
                hintMd: '$a = -\\omega^2 x$.',
                expectedAnswer: '48',
                solutionMd: '$a = -(4^2)\\cdot(-3) = \\mathbf{48}\\text{ cm/s}^2$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Chữ "L" quỹ đạo và dấu trừ gia tốc',
          title: 'Luôn đổi $a_{\\max}$ sang $\\text{cm/s}^2$ trước khi chia cho $v_{\\max}$ (cm/s)!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Đổi toàn bộ về mét dễ sai số thập phân.',
          proMd: 'Nhớ $1\\text{ m/s}^2 = 100\\text{ cm/s}^2$; còn nếu phương trình có dấu trừ $-A\\cos(\\omega t)$ thì đổi sang $+A\\cos(\\omega t + \\pi)$!',
          traps: [
            'Nhầm chiều dài quỹ đạo $L = 2A$ với biên độ $A$.',
            'Lệch đơn vị giữa $a_{\\max}$ ($\\text{m/s}^2$) và $v_{\\max}$ ($\\text{cm/s}$).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c1-l1-q1',
            questionMd: 'Trong dao động điều hòa, vectơ gia tốc luôn:',
            options: ['Cùng chiều chuyển động', 'Hướng ra xa vị trí cân bằng', 'Hướng về vị trí cân bằng', 'Cùng pha với li độ $x$'],
            correctIdx: 2,
            explainMd: 'Do $a = -\\omega^2 x$ nên $a$ luôn trái dấu $x$, tức là luôn hướng về vị trí cân bằng.',
          },
        ],
      },
      {
        id: 'g11-ly-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Hệ thức độc lập thời gian & Vòng tròn lượng giác',
        titleCtst: 'Hệ thức độc lập $x, v, a$ · Thời gian & Quãng đường dao động',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Hệ thức độc lập thời gian:** $A^2 = x^2 + \\frac{v^2}{\\omega^2}$ và $\\left(\\frac{v}{v_{\\max}}\\right)^2 + \\left(\\frac{a}{a_{\\max}}\\right)^2 = 1$.',
          '**Vòng tròn lượng giác & Trục thời gian:** Góc quét $\\Delta\\varphi = \\omega\\Delta t = \\frac{2\\pi}{T}\\Delta t$; các mốc vàng: $0 \\leftrightarrow \\frac{A}{2}$ mất $\\frac{T}{12}$; $0 \\leftrightarrow \\frac{A\\sqrt{2}}{2}$ mất $\\frac{T}{8}$; $0 \\leftrightarrow \\frac{A\\sqrt{3}}{2}$ mất $\\frac{T}{6}$; $0 \\leftrightarrow A$ mất $\\frac{T}{4}$.',
          '**Quãng đường chuẩn:** Trong $1$ chu kì $T$ vật đi được $S = 4A$; trong nửa chu kì $\\frac{T}{2}$ luôn đi được $S = 2A$.',
        ],
        formulas: [
          { label: 'Hệ thức độc lập (x, v)', latex: '$A^2 = x^2 + \\frac{v^2}{\\omega^2} \\Leftrightarrow |v| = \\omega\\sqrt{A^2 - x^2}$', note: 'Vì x và v vuông pha nhau' },
          { label: 'Thời gian qua góc quét', latex: '$\\Delta t = \\frac{\\Delta\\varphi}{\\omega} = \\frac{\\Delta\\varphi}{2\\pi}\\cdot T$', note: 'Chiều dương ngược chiều kim đồng hồ' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c1-l2-d1',
            typeName: 'Dạng 1: Dùng hệ thức độc lập tính $A, x, v, \\omega$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra cùng đơn vị (cm và cm/s) giữa $x, A$ và $v$.',
              'Áp dụng $A^2 = x^2 + \\frac{v^2}{\\omega^2}$ (với hai thời điểm dùng $\\omega^2 = \\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}$).',
            ],
            examplePromptMd: 'Vật dao động điều hòa với biên độ $A = 5\\text{ cm}$, $\\omega = 4\\text{ rad/s}$. Tính tốc độ của vật khi ở li độ $x = 3\\text{ cm}$.',
            exampleSolutionMd:
              '$|v| = \\omega\\sqrt{A^2 - x^2} = 4\\sqrt{5^2 - 3^2} = 4\\cdot 4 = \\mathbf{16\\text{ cm/s}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Vật dao động điều hòa với $\\omega = 5\\text{ rad/s}$. Khi $x = 6\\text{ cm}$ thì $v = 40\\text{ cm/s}$. Tính biên độ $A$ (cm).',
                hintMd: '$A = \\sqrt{6^2 + (40/5)^2}$.',
                expectedAnswer: '10',
                solutionMd: '$A = \\sqrt{36 + 64} = \\mathbf{10}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vật dao động điều hòa biên độ $A = 10\\text{ cm}$, $\\omega = 2\\text{ rad/s}$. Khi $x = 8\\text{ cm}$ thì tốc độ $|v|$ bằng bao nhiêu cm/s?',
                hintMd: '$|v| = 2\\sqrt{10^2 - 8^2}$.',
                expectedAnswer: '12',
                solutionMd: '$|v| = 2\\cdot 6 = \\mathbf{12}\\text{ cm/s}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c1-l2-d2',
            typeName: 'Dạng 2: Trục thời gian & Quãng đường dao động điều hòa',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng trục thời gian phân bố: $0 \\xrightarrow{T/12} \\frac{A}{2} \\xrightarrow{T/24} \\frac{A\\sqrt{2}}{2} \\xrightarrow{T/24} \\frac{A\\sqrt{3}}{2} \\xrightarrow{T/12} A$.',
              'Tách $\\Delta t = k\\cdot\\frac{T}{2} + t_{\\text{dư}}$: phần $k\\frac{T}{2}$ đi được $2kA$, phần dư tính bằng vòng tròn.',
            ],
            examplePromptMd: 'Vật dao động điều hòa chu kì $T = 1{,}2\\text{ s}$. Tính thời gian ngắn nhất để vật đi từ vị trí cân bằng đến vị trí $x = \\frac{A}{2}$.',
            exampleSolutionMd:
              'Góc quét từ $0$ đến $A/2$ là $\\frac{\\pi}{6} \\Rightarrow \\Delta t = \\frac{T}{12} = \\frac{1{,}2}{12} = \\mathbf{0{,}1\\text{ s}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vật dao động điều hòa chu kì $T = 2{,}4\\text{ s}$. Thời gian ngắn nhất vật đi từ biên dương $A$ đến li độ $x = \\frac{A}{2}$ là bao nhiêu giây?',
                hintMd: 'Từ $A$ đến $A/2$ góc quét $\\frac{\\pi}{3}$ ứng với $\\frac{T}{6}$.',
                expectedAnswer: '0,4',
                solutionMd: '$\\Delta t = \\frac{T}{6} = \\frac{2{,}4}{6} = \\mathbf{0{,}4}\\text{ s}$.',
              },
              {
                id: 'g11-ly-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vật dao động điều hòa biên độ $A = 4\\text{ cm}$, chu kì $T = 1\\text{ s}$. Tính quãng đường vật đi được trong thời gian $\\Delta t = 2{,}5\\text{ s}$ (đơn vị cm).',
                hintMd: '$2{,}5\\text{ s} = 5\\cdot\\frac{T}{2}$, mỗi nửa chu kì đi $2A$.',
                expectedAnswer: '40',
                solutionMd: '$S = 5\\cdot 2A = 10\\cdot 4 = \\mathbf{40}\\text{ cm}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c1-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Quãng đường lớn nhất – nhỏ nhất trong $\\Delta t < \\frac{T}{2}$',
            level: 'NANG_CAO',
            methodSteps: [
              'Tính góc quét $\\Delta\\varphi = \\omega\\Delta t$.',
              '$S_{\\max} = 2A\\sin\\frac{\\Delta\\varphi}{2}$ (đối xứng qua VTCB); $S_{\\min} = 2A\\left(1 - \\cos\\frac{\\Delta\\varphi}{2}\\right)$ (đối xứng qua biên).',
            ],
            examplePromptMd: 'Vật dao động điều hòa biên độ $A = 6\\text{ cm}$. Tính quãng đường lớn nhất vật đi được trong thời gian $\\Delta t = \\frac{T}{3}$.',
            exampleSolutionMd:
              '$\\Delta\\varphi = \\frac{2\\pi}{3} \\Rightarrow S_{\\max} = 2A\\sin\\frac{\\pi}{3} = A\\sqrt{3} = \\mathbf{6\\sqrt{3}\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c1-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Vật dao động điều hòa biên độ $A = 8\\text{ cm}$. Tính quãng đường lớn nhất vật đi được trong khoảng thời gian $\\frac{T}{6}$ (cm).',
                hintMd: '$\\Delta\\varphi = \\frac{\\pi}{3} \\Rightarrow S_{\\max} = 2A\\sin\\frac{\\pi}{6} = A$.',
                expectedAnswer: '8',
                solutionMd: '$S_{\\max} = 2\\cdot 8\\cdot\\frac{1}{2} = \\mathbf{8}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c1-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Vật dao động điều hòa biên độ $A = 6\\text{ cm}$. Tính quãng đường nhỏ nhất vật đi được trong khoảng thời gian $\\frac{T}{3}$ (cm).',
                hintMd: '$\\Delta\\varphi = \\frac{2\\pi}{3} \\Rightarrow S_{\\min} = 2A\\left(1 - \\cos\\frac{\\pi}{3}\\right) = A$.',
                expectedAnswer: '6',
                solutionMd: '$S_{\\min} = 2\\cdot 6\\cdot(1 - 0{,}5) = \\mathbf{6}\\text{ cm}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Cặp bộ ba Pytago quen thuộc',
          title: 'Thuộc bộ $(3-4-5)$ và $(6-8-10)$ cho hệ thức độc lập $x - v/\\omega - A$',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Bình phương số lớn rồi khai căn.',
          proMd: 'Tỉ số $\\frac{|x|}{A} = 0{,}6 \\Rightarrow \\frac{|v|}{v_{\\max}} = 0{,}8$ (và ngược lại); $x = \\frac{A}{2} \\Rightarrow |v| = \\frac{\\sqrt{3}}{2}v_{\\max}$!',
          traps: [
            'Cho rằng trong $T/4$ vật luôn đi được quãng đường $A$ (CHỈ đúng khi xuất phát từ VTCB hoặc biên!).',
            'Lấy nhầm $S_{\\min}$ quanh VTCB (tại VTCB vật đi nhanh nhất nên phải là $S_{\\max}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c1-l2-q1',
            questionMd: 'Thời gian ngắn nhất để vật đi từ li độ $-\\frac{A}{2}$ đến $+\\frac{A}{2}$ là:',
            options: ['$\\frac{T}{12}$', '$\\frac{T}{6}$', '$\\frac{T}{4}$', '$\\frac{T}{3}$'],
            correctIdx: 1,
            explainMd: 'Từ $-A/2 \\to 0$ mất $T/12$, từ $0 \\to A/2$ mất $T/12$, tổng cộng $T/6$.',
          },
        ],
      },
      {
        id: 'g11-ly-c1-l3',
        lessonNumber: 3,
        titleKntt: 'Cơ năng dao động điều hòa · Con lắc & Cộng hưởng',
        titleCtst: 'Động năng, Thế năng · Dao động tắt dần, cưỡng bức & Cộng hưởng',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Năng lượng dao động:** $W_d = \\frac{1}{2}mv^2$, $W_t = \\frac{1}{2}m\\omega^2 x^2$, cơ năng bảo toàn $W = W_d + W_t = \\frac{1}{2}m\\omega^2 A^2 = \\frac{1}{2}kA^2$.',
          '**Con lắc lò xo & Con lắc đơn:** Con lắc lò xo $\\omega = \\sqrt{\\frac{k}{m}}$; con lắc đơn (góc nhỏ) $\\omega = \\sqrt{\\frac{g}{l}},\\; T = 2\\pi\\sqrt{\\frac{l}{g}}$.',
          '**Cộng hưởng cơ:** Xảy ra khi tần số ngoại lực cưỡng bức bằng tần số riêng của hệ ($f_{\\text{cb}} = f_0$), biên độ đạt cực đại.',
        ],
        formulas: [
          { label: 'Cơ năng & Tỉ số W_d / W_t', latex: '$W = \\frac{1}{2}m\\omega^2 A^2;\\quad \\frac{W_d}{W_t} = \\frac{A^2 - x^2}{x^2}$', note: 'Đổi m về kg, A về m để W ra Joule (J)!' },
          { label: 'Tỉ số vị trí W_d = n·W_t', latex: '$|x| = \\frac{A}{\\sqrt{n + 1}}$', note: 'VD: W_d = 3W_t ⇒ |x| = A/2' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c1-l3-d1',
            typeName: 'Dạng 1: Tính cơ năng $W$, động năng $W_d$ và thế năng $W_t$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi khối lượng $m$ sang **kg**, biên độ $A$ sang **m**.',
              'Tính $W = \\frac{1}{2}m\\omega^2 A^2$, $W_t = W\\cdot\\left(\\frac{x}{A}\\right)^2$, $W_d = W - W_t$.',
            ],
            examplePromptMd: 'Con lắc lò xo có $k = 100\\text{ N/m}$ dao động với biên độ $A = 4\\text{ cm}$. Tính cơ năng $W$ (J).',
            exampleSolutionMd: 'Đổi $A = 0{,}04\\text{ m}$. $W = \\frac{1}{2}kA^2 = \\frac{1}{2}\\cdot 100\\cdot(0{,}04)^2 = \\mathbf{0{,}08\\text{ J}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c1-l3-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Vật khối lượng $m = 200\\text{ g}$ dao động điều hòa với $\\omega = 10\\text{ rad/s}$ và biên độ $A = 5\\text{ cm}$. Tính cơ năng $W$ (đơn vị mJ).',
                hintMd: '$m = 0{,}2\\text{ kg}, A = 0{,}05\\text{ m} \\Rightarrow W = 0{,}5\\cdot 0{,}2\\cdot 100\\cdot 0{,}0025 = 0{,}025\\text{ J} = 25\\text{ mJ}$.',
                expectedAnswer: '25',
                solutionMd: '$W = \\frac{1}{2}\\cdot 0{,}2\\cdot 10^2\\cdot(0{,}05)^2 = 0{,}025\\text{ J} = \\mathbf{25}\\text{ mJ}$.',
              },
              {
                id: 'g11-ly-c1-l3-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một vật dao động điều hòa với biên độ $A = 10\\text{ cm}$. Ở li độ $|x|$ bằng bao nhiêu cm thì động năng bằng $3$ lần thế năng?',
                hintMd: 'Dùng $|x| = \\frac{A}{\\sqrt{n + 1}}$ với $n = 3$.',
                expectedAnswer: '5',
                solutionMd: '$W_d = 3W_t \\Rightarrow |x| = \\frac{10}{\\sqrt{3 + 1}} = \\mathbf{5}\\text{ cm}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c1-l3-d2',
            typeName: 'Dạng 2: Chu kì con lắc & Bài toán cộng hưởng cơ học',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính chu kì riêng $T_0 = 2\\pi\\sqrt{\\frac{m}{k}}$ (lò xo) hoặc $T_0 = 2\\pi\\sqrt{\\frac{l}{g}}$ (con lắc đơn).',
              'Điều kiện cộng hưởng: $T_{\\text{ngoại lực}} = T_0 \\Rightarrow v_{\\text{cộng hưởng}} = \\frac{L_{\\text{nhịp}}}{T_0}$.',
            ],
            examplePromptMd: 'Một người xách xô nước đi trên đường có tần số dao động riêng của nước là $f_0 = 2\\text{ Hz}$, mỗi bước dài $0{,}6\\text{ m}$. Hỏi đi với tốc độ bao nhiêu m/s thì nước sóng sánh mạnh nhất?',
            exampleSolutionMd:
              'Cộng hưởng khi chu kì bước chân $T = T_0 = \\frac{1}{f_0} = 0{,}5\\text{ s}$.\nTốc độ: $v = \\frac{s}{T} = \\frac{0{,}6}{0{,}5} = \\mathbf{1{,}2\\text{ m/s}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c1-l3-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Toa tàu có chu kì dao động riêng $T_0 = 1{,}5\\text{ s}$ chạy qua các mối nối ray cách nhau $12\\text{ m}$. Ở tốc độ bao nhiêu m/s thì toa tàu bị xóc mạnh nhất?',
                hintMd: 'Cộng hưởng: $t = \\frac{L}{v} = T_0 \\Rightarrow v = \\frac{12}{1{,}5}$.',
                expectedAnswer: '8',
                solutionMd: '$v = \\frac{12}{1{,}5} = \\mathbf{8}\\text{ m/s}$.',
              },
              {
                id: 'g11-ly-c1-l3-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Con lắc lò xo có $k = 40\\text{ N/m}$, $m = 0{,}1\\text{ kg}$. Tính tần số góc riêng $\\omega_0$ (rad/s).',
                hintMd: '$\\omega_0 = \\sqrt{\\frac{k}{m}}$.',
                expectedAnswer: '20',
                solutionMd: '$\\omega_0 = \\sqrt{\\frac{40}{0{,}1}} = \\sqrt{400} = \\mathbf{20}\\text{ rad/s}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Chu kì Động năng & Thế năng',
          title: 'Động năng và Thế năng biến thiên với tần số $2f$, chu kì $T/2$!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Khai triển $\\cos^2(\\omega t) = \\frac{1 + \\cos 2\\omega t}{2}$ mỗi khi gặp câu hỏi lý thuyết.',
          proMd: 'Nhớ ngay: $x, v, a$ dao động tần số $f$; còn $W_d, W_t$ biến thiên tần số **$2f$** (chu kì $T/2$); riêng cơ năng $W$ là **hằng số**!',
          traps: [
            'Quên đổi biên độ $A$ từ cm sang m khi tính cơ năng $W$ (sai lệch $10^4$ lần!).',
            'Nhầm tần số của dao động cưỡng bức bằng tần số riêng $f_0$ (ĐÚNG: luôn bằng tần số ngoại lực $f_{\\text{cb}}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c1-l3-q1',
            questionMd: 'Khi tăng biên độ dao động điều hòa lên $2$ lần (giữ nguyên tần số) thì cơ năng của vật tăng lên mấy lần?',
            options: ['$2$ lần', '$4$ lần', '$8$ lần', 'Không đổi'],
            correctIdx: 1,
            explainMd: '$W = \\frac{1}{2}m\\omega^2 A^2$ tỉ lệ thuận với $A^2$, nên $A$ tăng $2$ lần thì $W$ tăng $2^2 = 4$ lần.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g11-ly-c2',
    grade: 11,
    semester: 1,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 2,
    titleKntt: 'Sóng',
    titleCtst: 'Sóng cơ · Sóng điện từ · Giao thoa & Sóng dừng',
    ctstRef: 'Chương 2 · CTST Vật lí 11',
    lessons: [
      {
        id: 'g11-ly-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Sóng cơ · Bước sóng $\\lambda = v/f$ & Sóng điện từ',
        titleCtst: 'Mô tả sóng · Sóng ngang, sóng dọc & Thang sóng điện từ',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Bước sóng $\\lambda$:** Quãng đường sóng truyền trong 1 chu kì: $\\lambda = vT = \\frac{v}{f}$ (khoảng cách giữa 2 ngọn sóng liên tiếp là $\\lambda$).',
          '**Độ lệch pha theo khoảng cách:** $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$; cùng pha khi $d = k\\lambda$; ngược pha khi $d = (k + 0{,}5)\\lambda$.',
          '**Sóng điện từ:** Là sóng ngang truyền được trong chân không với $c = 3\\cdot 10^8\\text{ m/s}$; thang sóng theo chiều giảm $\\lambda$: Vô tuyến $\\to$ Hồng ngoại $\\to$ Ánh sáng nhìn thấy ($0{,}38\\text{–}0{,}76\\;\\mu\\text{m}$) $\\to$ Tử ngoại $\\to$ Tia X $\\to$ Tia gamma.',
        ],
        formulas: [
          { label: 'Công thức bước sóng', latex: '$\\lambda = v\\cdot T = \\frac{v}{f}$', note: 'v cùng đơn vị độ dài với λ' },
          { label: 'Độ lệch pha hai điểm trên phương truyền', latex: '$\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$', note: 'N ngọn sóng liên tiếp cách nhau (N-1)λ' },
          { label: 'Sóng điện từ trong chân không', latex: '$\\lambda = \\frac{c}{f}\\quad (c = 3\\cdot 10^8\\text{ m/s})$', note: '1 MHz = 10⁶ Hz; 1 nm = 10⁻⁹ m' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c2-l1-d1',
            typeName: 'Dạng 1: Tính bước sóng $\\lambda$, tốc độ truyền sóng $v$ & Đếm ngọn sóng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chú ý: $N$ ngọn sóng liên tiếp đi qua trong thời gian $t$ ứng với $(N - 1)$ chu kì: $T = \\frac{t}{N - 1}$.',
              'Áp dụng $\\lambda = vT = \\frac{v}{f}$ để tìm đại lượng cần hỏi.',
            ],
            examplePromptMd: 'Một người quan sát thấy $5$ ngọn sóng liên tiếp đi qua trước mặt trong $8\\text{ s}$, khoảng cách giữa hai ngọn sóng liên tiếp là $4\\text{ m}$. Tính tốc độ truyền sóng.',
            exampleSolutionMd:
              '$5$ ngọn sóng ứng với $4$ chu kì $\\Rightarrow T = \\frac{8}{4} = 2\\text{ s}$.\n$\\lambda = 4\\text{ m} \\Rightarrow v = \\frac{\\lambda}{T} = \\frac{4}{2} = \\mathbf{2\\text{ m/s}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Sóng cơ có tần số $f = 25\\text{ Hz}$ truyền với tốc độ $v = 100\\text{ cm/s}$. Tính bước sóng $\\lambda$ (cm).',
                hintMd: '$\\lambda = \\frac{v}{f}$.',
                expectedAnswer: '4',
                solutionMd: '$\\lambda = \\frac{100}{25} = \\mathbf{4}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Quan sát trên mặt hồ thấy $6$ ngọn sóng liên tiếp đi qua một cọc trong $10\\text{ s}$, khoảng cách giữa $2$ ngọn sóng liên tiếp là $3\\text{ m}$. Tính tốc độ truyền sóng (m/s).',
                hintMd: '$6$ ngọn sóng ứng với $5$ chu kì $\\Rightarrow T = 2\\text{ s}$.',
                expectedAnswer: '1,5',
                solutionMd: '$T = \\frac{10}{6 - 1} = 2\\text{ s} \\Rightarrow v = \\frac{\\lambda}{T} = \\frac{3}{2} = \\mathbf{1{,}5}\\text{ m/s}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c2-l1-d2',
            typeName: 'Dạng 2: Sóng điện từ & Độ lệch pha sóng cơ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Với sóng điện từ trong chân không dùng $\\lambda = \\frac{3\\cdot 10^8}{f}$.',
              'Với sóng cơ, dùng $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$.',
            ],
            examplePromptMd: 'Một đài phát thanh FM phát sóng tần số $100\\text{ MHz}$ trong không khí ($c = 3\\cdot 10^8\\text{ m/s}$). Tính bước sóng của sóng này.',
            exampleSolutionMd:
              'Đổi $f = 100\\cdot 10^6 = 10^8\\text{ Hz} \\Rightarrow \\lambda = \\frac{3\\cdot 10^8}{10^8} = \\mathbf{3\\text{ m}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Sóng vô tuyến có tần số $f = 60\\text{ MHz}$ truyền trong chân không với $c = 3\\cdot 10^8\\text{ m/s}$. Tính bước sóng $\\lambda$ (m).',
                hintMd: '$\\lambda = \\frac{3\\cdot 10^8}{60\\cdot 10^6}$.',
                expectedAnswer: '5',
                solutionMd: '$\\lambda = \\frac{300}{60} = \\mathbf{5}\\text{ m}$.',
              },
              {
                id: 'g11-ly-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sóng cơ truyền trên dây có bước sóng $\\lambda = 12\\text{ cm}$. Khoảng cách ngắn nhất giữa hai điểm dao động **ngược pha** trên phương truyền sóng là bao nhiêu cm?',
                hintMd: 'Ngược pha gần nhất cách nhau $d = \\frac{\\lambda}{2}$.',
                expectedAnswer: '6',
                solutionMd: '$d_{\\min} = \\frac{\\lambda}{2} = \\frac{12}{2} = \\mathbf{6}\\text{ cm}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Tránh bẫy $N$ ngọn sóng',
          title: '$N$ ngọn sóng chỉ có $(N - 1)$ khoảng cách bước sóng!',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Vẽ từng đỉnh sóng để đếm số bước sóng.',
          proMd: 'Giống bài toán trồng cây hai đầu đường: $N$ ngọn sóng liên tiếp $\\Rightarrow (N-1)\\lambda$ và $(N-1)T$!',
          traps: [
            'Lấy $T = t/N$ thay vì $t/(N-1)$ khi đếm $N$ ngọn sóng.',
            'Nhầm tốc độ truyền sóng $v$ (hằng số của môi trường) với tốc độ dao động cực đại $\\omega A$ của phần tử!',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c2-l1-q1',
            questionMd: 'Bức xạ điện từ nào sau đây có bước sóng **nhỏ nhất**?',
            options: ['Tia hồng ngoại', 'Ánh sáng tím', 'Tia tử ngoại', 'Tia X'],
            correctIdx: 3,
            explainMd: 'Thứ tự bước sóng giảm dần: Hồng ngoại > Ánh sáng nhìn thấy > Tử ngoại > Tia X > Tia gamma.',
          },
        ],
      },
      {
        id: 'g11-ly-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Giao thoa sóng cơ & Giao thoa ánh sáng (Thí nghiệm Young)',
        titleCtst: 'Giao thoa hai nguồn cùng pha & Giao thoa khe Young',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Giao thoa sóng cơ (2 nguồn cùng pha):** Cực đại khi $d_2 - d_1 = k\\lambda$; cực tiểu khi $d_2 - d_1 = (k + 0{,}5)\\lambda$; hai cực đại liên tiếp trên đoạn nối 2 nguồn cách nhau $\\frac{\\lambda}{2}$.',
          '**Số cực đại trên đoạn nối 2 nguồn $S_1 S_2 = L$:** $-\\frac{L}{\\lambda} < k < \\frac{L}{\\lambda}$ (số cực đại luôn là số lẻ).',
          '**Giao thoa ánh sáng Young:** Khoảng vân $i = \\frac{\\lambda D}{a}$; vị trí vân sáng $x_s = k i$; vị trí vân tối $x_t = (k + 0{,}5)i$.',
        ],
        formulas: [
          { label: 'Cực đại & Cực tiểu sóng cơ', latex: '$d_2 - d_1 = k\\lambda\\text{ (CĐ)};\\quad d_2 - d_1 = (k + 0{,}5)\\lambda\\text{ (CT)}$', note: 'Hai nguồn kết hợp cùng pha' },
          { label: 'Khoảng vân khe Young', latex: '$i = \\frac{\\lambda D}{a};\\quad x_s = ki;\\quad x_t = (k + 0{,}5)i$', note: 'Mẹo đơn vị: λ(μm), D(m), a(mm) ⇒ i ra thẳng mm!' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c2-l2-d1',
            typeName: 'Dạng 1: Xác định cực đại, cực tiểu & Đếm số vân giao thoa sóng cơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $\\lambda = \\frac{v}{f}$ và tỉ số $n = \\frac{d_2 - d_1}{\\lambda}$ (nguyên $\\Rightarrow$ CĐ; bán nguyên $\\Rightarrow$ CT).',
              'Đếm số cực đại giữa hai nguồn bằng $-\\frac{L}{\\lambda} < k < \\frac{L}{\\lambda}$.',
            ],
            examplePromptMd: 'Hai nguồn sóng cùng pha $S_1, S_2$ cách nhau $L = 10\\text{ cm}$, bước sóng $\\lambda = 3\\text{ cm}$. Có bao nhiêu điểm dao động cực đại trên đoạn $S_1 S_2$?',
            exampleSolutionMd:
              '$-\\frac{10}{3} < k < \\frac{10}{3} \\Leftrightarrow -3{,}33 < k < 3{,}33 \\Rightarrow k \\in \\{-3; -2; -1; 0; 1; 2; 3\\}$.\nCó **$7$ cực đại**.',
            practiceItems: [
              {
                id: 'g11-ly-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong giao thoa sóng nước với hai nguồn cùng pha, khoảng cách giữa $2$ cực đại liên tiếp trên đoạn nối $2$ nguồn là $2\\text{ cm}$. Tính bước sóng $\\lambda$ (cm).',
                hintMd: 'Khoảng cách 2 cực đại liên tiếp trên $S_1 S_2$ bằng $\\frac{\\lambda}{2}$.',
                expectedAnswer: '4',
                solutionMd: '$\\frac{\\lambda}{2} = 2 \\Rightarrow \\lambda = \\mathbf{4}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai nguồn sóng kết hợp cùng pha cách nhau $15\\text{ cm}$, bước sóng $\\lambda = 4\\text{ cm}$. Có bao nhiêu điểm cực đại trên đoạn nối hai nguồn?',
                hintMd: '$-\\frac{15}{4} < k < \\frac{15}{4} \\Leftrightarrow -3{,}75 < k < 3{,}75$.',
                expectedAnswer: '7',
                solutionMd: '$k \\in \\{-3; -2; -1; 0; 1; 2; 3\\}$: có **7** cực đại.',
              },
            ],
          },
          {
            id: 'g11-ly-c2-l2-d2',
            typeName: 'Dạng 2: Thí nghiệm Young về giao thoa ánh sáng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi về bộ đơn vị vàng: $\\lambda\\;(\\mu\\text{m}), D\\;(\\text{m}), a\\;(\\text{mm}) \\Rightarrow i = \\frac{\\lambda D}{a}\\;(\\text{mm})$.',
              'Vân sáng bậc $k$: $|x| = k\\cdot i$; vân tối thứ $n$: $|x| = (n - 0{,}5)i$.',
            ],
            examplePromptMd: 'Thí nghiệm Young có $a = 1\\text{ mm}$, $D = 2\\text{ m}$, $\\lambda = 0{,}6\\;\\mu\\text{m}$. Tính khoảng vân $i$ và vị trí vân sáng bậc $3$.',
            exampleSolutionMd:
              '$i = \\frac{0{,}6\\cdot 2}{1} = \\mathbf{1{,}2\\text{ mm}}$.\nVân sáng bậc $3$: $x_3 = 3i = \\mathbf{3{,}6\\text{ mm}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thí nghiệm Young có $a = 1{,}5\\text{ mm}$, $D = 3\\text{ m}$, $\\lambda = 0{,}5\\;\\mu\\text{m}$. Tính khoảng vân $i$ (mm).',
                hintMd: '$i = \\frac{0{,}5\\cdot 3}{1{,}5}$.',
                expectedAnswer: '1',
                solutionMd: '$i = \\frac{0{,}5\\cdot 3}{1{,}5} = \\mathbf{1}\\text{ mm}$.',
              },
              {
                id: 'g11-ly-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong thí nghiệm Young có khoảng vân $i = 0{,}8\\text{ mm}$. Khoảng cách từ vân sáng trung tâm đến **vân tối thứ $3$** là bao nhiêu mm?',
                hintMd: 'Vân tối thứ $3$ cách vân trung tâm $2{,}5i$.',
                expectedAnswer: '2',
                solutionMd: '$x_{t3} = (3 - 0{,}5)i = 2{,}5\\cdot 0{,}8 = \\mathbf{2}\\text{ mm}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Bộ đơn vị vàng Young μm – m – mm',
          title: 'Không cần nhân $10^{-6}, 10^{-3}$ khi tính khoảng vân Young!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đổi tất cả về mét ($10^{-6}, 10^{-3}$) rồi bấm máy tính dễ gõ nhầm mũ.',
          proMd: 'Giữ nguyên $\\lambda\\;(\\mu\\text{m}),\\; D\\;(\\text{m}),\\; a\\;(\\text{mm})$ thì $\\frac{\\lambda D}{a}$ ra thẳng **mm**! Còn số cực đại $S_1 S_2$ là $2\\cdot\\lfloor L/\\lambda \\rfloor + 1$ (nếu chia không hết).',
          traps: [
            'Nhầm vân tối thứ $3$ là $3{,}5i$ (ĐÚNG: vân tối thứ nhất là $0{,}5i$, thứ hai $1{,}5i$, thứ ba **$2{,}5i$**!).',
            'Nhầm khoảng cách giữa 2 cực đại liên tiếp trên $S_1 S_2$ là $\\lambda$ (ĐÚNG là $\\frac{\\lambda}{2}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c2-l2-q1',
            questionMd: 'Trong thí nghiệm Young, khoảng cách giữa $5$ vân sáng liên tiếp bằng:',
            options: ['$5i$', '$4i$', '$4{,}5i$', '$2{,}5i$'],
            correctIdx: 1,
            explainMd: '$5$ vân sáng liên tiếp cách nhau $(5 - 1)i = 4i$.',
          },
        ],
      },
      {
        id: 'g11-ly-c2-l3',
        lessonNumber: 3,
        titleKntt: 'Sóng dừng trên dây',
        titleCtst: 'Sóng dừng hai đầu cố định & Một đầu cố định – một đầu tự do',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Đặc điểm sóng dừng:** Nút sóng là điểm đứng yên; bụng sóng là điểm dao động biên độ cực đại. Hai nút (hoặc hai bụng) liên tiếp cách nhau $\\frac{\\lambda}{2}$; một nút và một bụng kế tiếp cách nhau $\\frac{\\lambda}{4}$.',
          '**Hai đầu cố định:** $l = k\\frac{\\lambda}{2}$ ($k \\in \\mathbb{N}^*$) $\\Rightarrow$ có $k$ bó sóng (bụng) và $(k + 1)$ nút sóng.',
          '**Một đầu cố định, một đầu tự do:** $l = (2k + 1)\\frac{\\lambda}{4} = (n - 0{,}5)\\frac{\\lambda}{2}$ $\\Rightarrow$ số nút $=$ số bụng $= k + 1$.',
        ],
        formulas: [
          { label: 'Hai đầu cố định', latex: '$l = k\\frac{\\lambda}{2} = k\\frac{v}{2f}\\quad (\\text{bụng} = k,\\; \\text{nút} = k + 1)$', note: 'Tần số cơ bản f₁ = v/(2l)' },
          { label: 'Một đầu cố định – một đầu tự do', latex: '$l = (2k + 1)\\frac{\\lambda}{4}\\quad (\\text{nút} = \\text{bụng} = k + 1)$', note: 'Tần số cơ bản f₁ = v/(4l)' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c2-l3-d1',
            typeName: 'Dạng 1: Sóng dừng hai đầu cố định',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định số bó sóng $k = \\text{số bụng} = \\text{số nút} - 1$.',
              'Áp dụng $l = k\\frac{\\lambda}{2} = k\\frac{v}{2f}$ để tìm $l, \\lambda, v$ hoặc $f$.',
            ],
            examplePromptMd: 'Một sợi dây dài $1{,}2\\text{ m}$ hai đầu cố định có sóng dừng với $4$ bụng sóng, tần số $f = 50\\text{ Hz}$. Tính bước sóng và tốc độ truyền sóng.',
            exampleSolutionMd:
              '$4$ bụng $\\Rightarrow k = 4$. $l = 4\\cdot\\frac{\\lambda}{2} = 2\\lambda \\Rightarrow \\lambda = 0{,}6\\text{ m}$.\n$v = \\lambda f = 0{,}6\\cdot 50 = \\mathbf{30\\text{ m/s}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c2-l3-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Sợi dây dài $1\\text{ m}$ hai đầu cố định có sóng dừng với $5$ bụng sóng. Tính bước sóng $\\lambda$ (cm).',
                hintMd: '$l = 100\\text{ cm} = 5\\cdot\\frac{\\lambda}{2}$.',
                expectedAnswer: '40',
                solutionMd: '$\\lambda = \\frac{2l}{k} = \\frac{200}{5} = \\mathbf{40}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c2-l3-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dây đàn dài $60\\text{ cm}$ hai đầu cố định có sóng dừng với $4$ nút sóng (kể cả hai đầu dây) và tốc độ truyền sóng $v = 20\\text{ m/s}$. Tính tần số $f$ (Hz).',
                hintMd: '$4$ nút $\\Rightarrow k = 3$ bó sóng; $f = \\frac{kv}{2l}$ (đổi $l = 0{,}6\\text{ m}$).',
                expectedAnswer: '50',
                solutionMd: '$k = 4 - 1 = 3 \\Rightarrow f = \\frac{3\\cdot 20}{2\\cdot 0{,}6} = \\mathbf{50}\\text{ Hz}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c2-l3-d2',
            typeName: 'Dạng 2: Sóng dừng một đầu cố định – một đầu tự do & Thay đổi tần số',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đếm số bó nguyên $k$ cộng thêm nửa bó ($\\frac{\\lambda}{4}$): $l = (2k + 1)\\frac{\\lambda}{4}$.',
              'Hai tần số liên tiếp cho sóng dừng: $\\Delta f = f_1 = \\frac{v}{2l}$ (2 đầu cố định) hoặc $\\Delta f = 2f_1 = \\frac{v}{2l}$ (1 đầu tự do).',
            ],
            examplePromptMd: 'Dây dài $75\\text{ cm}$ một đầu cố định, một đầu tự do có sóng dừng với $3$ bụng sóng. Tính bước sóng $\\lambda$.',
            exampleSolutionMd:
              '$3$ bụng $\\Rightarrow k + 1 = 3 \\Rightarrow k = 2$, nên $l = 5\\frac{\\lambda}{4} \\Rightarrow \\lambda = \\frac{4\\cdot 75}{5} = \\mathbf{60\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c2-l3-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Dây dài $90\\text{ cm}$ có một đầu cố định, một đầu tự do. Khi có sóng dừng, trên dây có $5$ nút sóng (kể cả đầu cố định). Tính bước sóng $\\lambda$ (cm).',
                hintMd: '$5$ nút $\\Rightarrow k = 4 \\Rightarrow l = (2\\cdot 4 + 1)\\frac{\\lambda}{4} = 9\\frac{\\lambda}{4}$.',
                expectedAnswer: '40',
                solutionMd: '$90 = \\frac{9\\lambda}{4} \\Rightarrow \\lambda = \\mathbf{40}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c2-l3-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trên dây hai đầu cố định, hai tần số gần nhau nhất cùng tạo ra sóng dừng là $150\\text{ Hz}$ và $200\\text{ Hz}$. Tính tần số nhỏ nhất $f_{\\min}$ để có sóng dừng trên dây (Hz).',
                hintMd: 'Hai đầu cố định: $f_{k+1} - f_k = f_1 = f_{\\min}$.',
                expectedAnswer: '50',
                solutionMd: '$f_{\\min} = 200 - 150 = \\mathbf{50}\\text{ Hz}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Hiệu 2 tần số liên tiếp',
          title: 'Dù 2 đầu cố định hay 1 đầu tự do: hiệu 2 tần số liên tiếp LUÔN là $\\frac{v}{2l}$!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lập hệ 2 phương trình cho $f_k$ và $f_{k+1}$.',
          proMd: 'Hai đầu cố định: $f_{\\min} = f_{k+1} - f_k$; Một đầu tự do: $f_{\\min} = \\frac{f_{k+1} - f_k}{2}$!',
          traps: [
            'Đếm nhầm số nút sóng thành số bó sóng $k$ (phải nhớ: 2 đầu cố định thì $k = \\text{số nút} - 1$).',
            'Không đọc kĩ "kể cả hai đầu dây" hay "không kể hai đầu dây".',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c2-l3-q1',
            questionMd: 'Trong sóng dừng trên dây, khoảng cách giữa một nút và một bụng kế tiếp bằng:',
            options: ['$\\lambda$', '$\\frac{\\lambda}{2}$', '$\\frac{\\lambda}{4}$', '$\\frac{\\lambda}{8}$'],
            correctIdx: 2,
            explainMd: 'Hai nút liên tiếp cách nhau $\\lambda/2$, bụng nằm chính giữa nên nút cách bụng kế tiếp $\\lambda/4$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 3 ====================
  {
    id: 'g11-ly-c3',
    grade: 11,
    semester: 2,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 3,
    titleKntt: 'Điện trường',
    titleCtst: 'Điện trường · Điện thế & Tụ điện',
    ctstRef: 'Chương 3 · CTST Vật lí 11',
    lessons: [
      {
        id: 'g11-ly-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Định luật Coulomb & Cường độ điện trường $\\vec{E}$',
        titleCtst: 'Lực tương tác tĩnh điện Coulomb & Cường độ điện trường',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Định luật Coulomb:** $F = k\\frac{|q_1 q_2|}{\\varepsilon r^2}$ với $k = 9\\cdot 10^9\\;\\text{N}\\cdot\\text{m}^2/\\text{C}^2$ (cùng dấu đẩy nhau, trái dấu hút nhau).',
          '**Cường độ điện trường:** $\\vec{E} = \\frac{\\vec{F}}{q}$; do điện tích điểm $Q$ gây ra: $E = k\\frac{|Q|}{\\varepsilon r^2}$ (hướng ra xa nếu $Q > 0$, hướng vào nếu $Q < 0$).',
          '**Nguyên lí chồng chất:** $\\vec{E} = \\vec{E}_1 + \\vec{E}_2$ (cùng chiều cộng, ngược chiều trừ, vuông góc Pytago).',
        ],
        formulas: [
          { label: 'Định luật Coulomb', latex: '$F = k\\frac{|q_1 q_2|}{\\varepsilon r^2}\\quad (k = 9\\cdot 10^9)$', note: 'Đổi r về mét (m), 1 μC = 10⁻⁶ C' },
          { label: 'Cường độ điện trường', latex: '$E = \\frac{F}{|q|} = k\\frac{|Q|}{\\varepsilon r^2}\\;\\text{(V/m)}$', note: 'Lực điện: F = |q|E' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c3-l1-d1',
            typeName: 'Dạng 1: Tính lực tương tác Coulomb & Cường độ điện trường điểm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi đơn vị chuẩn SI: $r\\;(\\text{m})$, $q\\;(\\text{C})$ ($1\\;\\mu\\text{C} = 10^{-6}\\text{ C}$, $1\\text{ nC} = 10^{-9}\\text{ C}$).',
              'Thay vào $F = k\\frac{|q_1 q_2|}{\\varepsilon r^2}$ hoặc $E = k\\frac{|Q|}{\\varepsilon r^2}$.',
            ],
            examplePromptMd: 'Hai điện tích điểm $q_1 = 2\\;\\mu\\text{C}$ và $q_2 = -4\\;\\mu\\text{C}$ đặt cách nhau $3\\text{ cm}$ trong chân không. Tính độ lớn lực hút giữa chúng.',
            exampleSolutionMd:
              '$r = 0{,}03\\text{ m}$. $F = 9\\cdot 10^9\\cdot\\frac{2\\cdot 10^{-6}\\cdot 4\\cdot 10^{-6}}{(0{,}03)^2} = \\frac{72\\cdot 10^{-3}}{9\\cdot 10^{-4}} = \\mathbf{80\\text{ N}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính độ lớn cường độ điện trường (kV/m) do điện tích điểm $Q = 4\\text{ nC}$ gây ra tại điểm cách nó $6\\text{ cm}$ trong chân không.',
                hintMd: '$E = 9\\cdot 10^9\\cdot\\frac{4\\cdot 10^{-9}}{(0{,}06)^2} = 10000\\text{ V/m} = 10\\text{ kV/m}$.',
                expectedAnswer: '10',
                solutionMd: '$E = \\frac{36}{3{,}6\\cdot 10^{-3}} = 10000\\text{ V/m} = \\mathbf{10}\\text{ kV/m}$.',
              },
              {
                id: 'g11-ly-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hai điện tích điểm đặt cách nhau khoảng $r$ trong chân không thì lực đẩy là $36\\text{ N}$. Nếu tăng khoảng cách lên $3r$ (giữ nguyên điện tích) thì lực đẩy còn bao nhiêu N?',
                hintMd: '$F$ tỉ lệ nghịch với $r^2$, nên $r$ tăng $3$ lần thì $F$ giảm $3^2 = 9$ lần.',
                expectedAnswer: '4',
                solutionMd: '$F\' = \\frac{36}{3^2} = \\mathbf{4}\\text{ N}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c3-l1-d2',
            typeName: 'Dạng 2: Nguyên lí chồng chất điện trường & Điểm triệt tiêu $\\vec{E} = \\vec{0}$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Vẽ chiều $\\vec{E}_1, \\vec{E}_2$ tại điểm $M$ ($+$ hướng ra, $-$ hướng vào).',
              'Điểm $M$ có $\\vec{E}_M = \\vec{0}$: nằm **giữa** $AB$ nếu $q_1 q_2 > 0$, nằm **ngoài** gần điện tích nhỏ hơn nếu $q_1 q_2 < 0$, với $\\frac{r_1}{r_2} = \\sqrt{\\frac{|q_1|}{|q_2|}}$.',
            ],
            examplePromptMd: 'Hai điện tích $q_1 = 4\\;\\mu\\text{C}$ và $q_2 = 16\\;\\mu\\text{C}$ đặt tại $A, B$ cách nhau $9\\text{ cm}$. Tìm khoảng cách từ $A$ đến điểm $M$ có $\\vec{E}_M = \\vec{0}$.',
            exampleSolutionMd:
              'Vì $q_1, q_2$ cùng dấu nên $M$ nằm trong đoạn $AB$: $r_1 + r_2 = 9$ và $\\frac{r_1}{r_2} = \\sqrt{\\frac{4}{16}} = \\frac{1}{2} \\Rightarrow r_2 = 2r_1$.\nSuy ra $3r_1 = 9 \\Rightarrow r_1 = \\mathbf{3\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tại $A, B$ cách nhau $12\\text{ cm}$ đặt $q_1 = 1\\;\\mu\\text{C}$ và $q_2 = 9\\;\\mu\\text{C}$. Điểm $M$ có điện trường triệt tiêu cách $A$ bao nhiêu cm?',
                hintMd: '$r_1 + r_2 = 12$ và $\\frac{r_1}{r_2} = \\sqrt{\\frac{1}{9}} = \\frac{1}{3}$.',
                expectedAnswer: '3',
                solutionMd: '$r_2 = 3r_1 \\Rightarrow 4r_1 = 12 \\Rightarrow r_1 = \\mathbf{3}\\text{ cm}$.',
              },
              {
                id: 'g11-ly-c3-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tại điểm $M$, hai điện trường thành phần vuông góc nhau có độ lớn $E_1 = 300\\text{ V/m}$ và $E_2 = 400\\text{ V/m}$. Tính độ lớn cường độ điện trường tổng hợp $E$ (V/m).',
                hintMd: '$E = \\sqrt{E_1^2 + E_2^2}$.',
                expectedAnswer: '500',
                solutionMd: '$E = \\sqrt{300^2 + 400^2} = \\mathbf{500}\\text{ V/m}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Thần chú tìm điểm cân bằng điện trường',
          title: '"Cùng dấu ở TRONG, trái dấu ở NGOÀI, luôn gần điện tích NHỎ hơn!"',
          standardTime: '3 phút',
          proTime: '20 giây',
          standardMd: 'Giải phương trình bậc 2 chứa căn và xét 3 miền vị trí.',
          proMd: 'Lập ngay tỉ lệ $\\frac{r_1}{r_2} = \\sqrt{\\frac{|q_1|}{|q_2|}}$ rồi kết hợp $r_1 + r_2 = AB$ (cùng dấu) hoặc $|r_1 - r_2| = AB$ (trái dấu)!',
          traps: [
            'Quên lấy trị tuyệt đối $|q_1 q_2|$ khi tính độ lớn lực Coulomb dẫn đến ra lực âm.',
            'Quên bình phương khoảng cách $r^2$ hoặc quên đổi cm sang m.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c3-l1-q1',
            questionMd: 'Đặt hai điện tích điểm trong điện môi có hằng số điện môi $\\varepsilon = 2$ (giữ nguyên khoảng cách) thì lực tương tác giữa chúng thay đổi thế nào so với trong chân không?',
            options: ['Tăng $2$ lần', 'Giảm $2$ lần', 'Giảm $4$ lần', 'Không đổi'],
            correctIdx: 1,
            explainMd: '$F = k\\frac{|q_1 q_2|}{\\varepsilon r^2}$ tỉ lệ nghịch với $\\varepsilon$, nên lực giảm $2$ lần.',
          },
        ],
      },
      {
        id: 'g11-ly-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Điện thế, Công lực điện $A = qEd$ & Tụ điện',
        titleCtst: 'Công của lực điện · Hiệu điện thế & Ghép tụ điện',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Công của lực điện trong điện trường đều:** $A_{MN} = qEd = qU_{MN}$ (không phụ thuộc hình dạng đường đi; $d = \\overline{M\'N\'}$ là hình chiếu đại số lên chiều đường sức).',
          '**Tụ điện phẳng:** Điện tích $Q = C\\cdot U$; năng lượng điện trường trong tụ $W = \\frac{1}{2}CU^2 = \\frac{1}{2}QU = \\frac{Q^2}{2C}$.',
          '**Ghép tụ điện:** Song song: $C_b = C_1 + C_2$ ($U$ bằng nhau); Nối tiếp: $\\frac{1}{C_b} = \\frac{1}{C_1} + \\frac{1}{C_2}$ ($Q$ bằng nhau).',
        ],
        formulas: [
          { label: 'Công lực điện & Liên hệ U – E', latex: '$A_{MN} = qEd = qU_{MN};\\quad U = E\\cdot d$', note: 'd tính bằng mét; d < 0 nếu đi ngược chiều đường sức' },
          { label: 'Điện tích & Năng lượng tụ điện', latex: '$Q = C\\cdot U;\\quad W = \\frac{1}{2}CU^2$', note: '1 μF = 10⁻⁶ F; 1 nF = 10⁻⁹ F; 1 pF = 10⁻¹² F' },
          { label: 'Ghép tụ song song & nối tiếp', latex: '$C_{\\parallel} = C_1 + C_2;\\quad C_{\\text{nt}} = \\frac{C_1 C_2}{C_1 + C_2}$', note: 'Ngược hoàn toàn với ghép điện trở!' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c3-l2-d1',
            typeName: 'Dạng 1: Tính công lực điện $A = qEd$ và Hiệu điện thế $U$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính hình chiếu đại số $d = s\\cdot\\cos\\alpha$ (đổi sang mét) với $\\alpha = (\\overrightarrow{MN}, \\vec{E})$.',
              'Thay cả dấu của $q$ và $d$ vào $A = qEd = qU_{MN}$.',
            ],
            examplePromptMd: 'Một điện tích $q = 2\\;\\mu\\text{C}$ di chuyển dọc theo chiều đường sức một đoạn $5\\text{ cm}$ trong điện trường đều $E = 2000\\text{ V/m}$. Tính công lực điện.',
            exampleSolutionMd:
              '$d = 0{,}05\\text{ m} \\Rightarrow A = 2\\cdot 10^{-6}\\cdot 2000\\cdot 0{,}05 = 2\\cdot 10^{-4}\\text{ J} = \\mathbf{0{,}2\\text{ mJ}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hai bản kim loại phẳng song song cách nhau $d = 2\\text{ cm}$ có hiệu điện thế $U = 100\\text{ V}$. Tính cường độ điện trường đều $E$ giữa hai bản (V/m).',
                hintMd: '$E = \\frac{U}{d}$ với $d = 0{,}02\\text{ m}$.',
                expectedAnswer: '5000',
                solutionMd: '$E = \\frac{100}{0{,}02} = \\mathbf{5000}\\text{ V/m}$.',
              },
              {
                id: 'g11-ly-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điện tích $q = 5\\;\\mu\\text{C}$ dịch chuyển giữa hai điểm $M, N$ có $U_{MN} = 200\\text{ V}$. Tính công lực điện $A_{MN}$ (đơn vị mJ).',
                hintMd: '$A = qU = 5\\cdot 10^{-6}\\cdot 200 = 10^{-3}\\text{ J} = 1\\text{ mJ}$.',
                expectedAnswer: '1',
                solutionMd: '$A_{MN} = 5\\cdot 10^{-6}\\cdot 200 = 10^{-3}\\text{ J} = \\mathbf{1}\\text{ mJ}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c3-l2-d2',
            typeName: 'Dạng 2: Tụ điện ghép nối tiếp, song song & Năng lượng tụ điện',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính điện dung tương đương $C_b$: song song cộng trực tiếp; nối tiếp dùng $\\frac{C_1 C_2}{C_1 + C_2}$.',
              'Tính điện tích $Q = C_b U$ và năng lượng $W = \\frac{1}{2}C_b U^2$.',
            ],
            examplePromptMd: 'Hai tụ $C_1 = 6\\;\\mu\\text{F}$ và $C_2 = 3\\;\\mu\\text{F}$ ghép nối tiếp vào nguồn $U = 10\\text{ V}$. Tính $C_b$ và năng lượng bộ tụ.',
            exampleSolutionMd:
              '$C_b = \\frac{6\\cdot 3}{6 + 3} = \\mathbf{2\\;\\mu\\text{F}}$.\n$W = \\frac{1}{2}\\cdot 2\\cdot 10^{-6}\\cdot 10^2 = 10^{-4}\\text{ J} = \\mathbf{0{,}1\\text{ mJ}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hai tụ $C_1 = 12\\;\\mu\\text{F}$ và $C_2 = 4\\;\\mu\\text{F}$ ghép **nối tiếp**. Tính điện dung tương đương $C_b$ (đơn vị $\\mu\\text{F}$).',
                hintMd: '$C_b = \\frac{C_1 C_2}{C_1 + C_2}$.',
                expectedAnswer: '3',
                solutionMd: '$C_b = \\frac{12\\cdot 4}{12 + 4} = \\mathbf{3}\\;\\mu\\text{F}$.',
              },
              {
                id: 'g11-ly-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tụ điện có điện dung $C = 20\\;\\mu\\text{F}$ được tích điện ở hiệu điện thế $U = 100\\text{ V}$. Tính năng lượng của tụ điện (đơn vị mJ).',
                hintMd: '$W = \\frac{1}{2}\\cdot 20\\cdot 10^{-6}\\cdot 100^2 = 0{,}1\\text{ J} = 100\\text{ mJ}$.',
                expectedAnswer: '100',
                solutionMd: '$W = 0{,}5\\cdot 20\\cdot 10^{-6}\\cdot 10^4 = 0{,}1\\text{ J} = \\mathbf{100}\\text{ mJ}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Quy tắc "Anh Quên Em Đi" & Ghép tụ ngược điện trở',
          title: 'Nhớ $A = qEd$ bằng "Anh Quên Em Đi" — Công trên đường kín luôn bằng 0!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm lẫn công thức ghép tụ với ghép điện trở.',
          proMd: 'Ghép **Tụ điện** (C) ngược hẳn với **Điện trở** (R): song song thì CỘNG ($C_1 + C_2$), nối tiếp thì TÍCH CHIA TỔNG! Và lực điện là lực thế nên đi hết 1 vòng kín $A = 0$.',
          traps: [
            'Nhầm công thức ghép nối tiếp tụ điện thành $C_1 + C_2$.',
            'Lấy độ dài đoạn đường $s$ thay vì hình chiếu $d = s\\cos\\alpha$ khi điện tích đi chéo góc với đường sức.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c3-l2-q1',
            questionMd: 'Một điện tích điểm di chuyển theo một đường cong kín trong điện trường tĩnh thì công của lực điện bằng:',
            options: ['Luôn dương', 'Luôn âm', 'Bằng $0$', 'Phụ thuộc chiều dài đường cong'],
            correctIdx: 2,
            explainMd: 'Lực điện là lực thế, công không phụ thuộc hình dạng đường đi mà chỉ phụ thuộc điểm đầu và cuối; điểm đầu trùng điểm cuối nên $A = 0$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 4 ====================
  {
    id: 'g11-ly-c4',
    grade: 11,
    semester: 2,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 4,
    titleKntt: 'Dòng điện · Mạch điện',
    titleCtst: 'Dòng điện không đổi · Định luật Ohm toàn mạch & Công suất',
    ctstRef: 'Chương 4 · CTST Vật lí 11',
    lessons: [
      {
        id: 'g11-ly-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Cường độ dòng điện · Điện trở & Nguồn điện',
        titleCtst: 'Cường độ dòng điện · Suất điện động & Điện năng tiêu thụ',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Cường độ dòng điện không đổi:** $I = \\frac{\\Delta q}{\\Delta t} = S\\cdot n\\cdot v\\cdot |e|$ (số electron dịch chuyển qua tiết diện trong thời gian $t$ là $N = \\frac{I\\cdot t}{1{,}6\\cdot 10^{-19}}$).',
          '**Suất điện động nguồn điện:** $\\mathscr{E} = \\frac{A_{\\text{nguồn}}}{q}$ (V); công nguồn điện $A_{\\text{ng}} = \\mathscr{E}It$; công suất nguồn $P_{\\text{ng}} = \\mathscr{E}I$.',
          '**Điện năng & Công suất đoạn mạch:** $A = UIt$; $P = UI = I^2 R = \\frac{U^2}{R}$; $1\\text{ kWh} = 3{,}6\\cdot 10^6\\text{ J}$.',
        ],
        formulas: [
          { label: 'Cường độ dòng điện & Điện lượng', latex: '$I = \\frac{\\Delta q}{\\Delta t};\\quad N_e = \\frac{\\Delta q}{1{,}6\\cdot 10^{-19}}$', note: 'Đơn vị: q (C), t (s), I (A)' },
          { label: 'Công & Công suất điện', latex: '$P = UI = I^2 R = \\frac{U^2}{R};\\quad A_{\\text{ng}} = \\mathscr{E}It$', note: 'Chú ý điện trở định mức đèn: R = U_đm² / P_đm' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c4-l1-d1',
            typeName: 'Dạng 1: Tính điện lượng $\\Delta q$, cường độ $I$ & số electron dịch chuyển',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi thời gian $t$ sang giây (s).',
              'Tính $\\Delta q = I\\cdot t$ và số electron $N = \\frac{\\Delta q}{1{,}6\\cdot 10^{-19}}$.',
            ],
            examplePromptMd: 'Dòng điện không đổi $I = 2\\text{ A}$ chạy qua dây dẫn trong $10\\text{ s}$. Tính điện lượng chuyển qua tiết diện thẳng của dây.',
            exampleSolutionMd: '$\\Delta q = I\\cdot t = 2\\cdot 10 = \\mathbf{20\\text{ C}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong $1\\text{ phút}$, có một điện lượng $120\\text{ C}$ chuyển qua tiết diện thẳng của dây dẫn. Tính cường độ dòng điện $I$ (A).',
                hintMd: 'Đổi $1\\text{ phút} = 60\\text{ s}$, dùng $I = \\frac{\\Delta q}{t}$.',
                expectedAnswer: '2',
                solutionMd: '$I = \\frac{120}{60} = \\mathbf{2}\\text{ A}$.',
              },
              {
                id: 'g11-ly-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một nguồn điện thực hiện công $36\\text{ J}$ để dịch chuyển điện lượng $3\\text{ C}$ đi qua nguồn. Tính suất điện động $\\mathscr{E}$ của nguồn (V).',
                hintMd: '$\\mathscr{E} = \\frac{A}{q}$.',
                expectedAnswer: '12',
                solutionMd: '$\\mathscr{E} = \\frac{36}{3} = \\mathbf{12}\\text{ V}$.',
              },
            ],
          },
          {
            id: 'g11-ly-c4-l1-d2',
            typeName: 'Dạng 2: Công suất điện & Bóng đèn hoạt động bình thường',
            level: 'VAN_DUNG',
            methodSteps: [
              'Từ số ghi trên đèn ($U_{\\text{đm}} - P_{\\text{đm}}$), tính ngay $R_{\\text{đ}} = \\frac{U_{\\text{đm}}^2}{P_{\\text{đm}}}$ và $I_{\\text{đm}} = \\frac{P_{\\text{đm}}}{U_{\\text{đm}}}$.',
              'Tính nhiệt lượng tỏa ra hoặc tiền điện theo $A\\;(\\text{kWh}) = P\\;(\\text{kW})\\cdot t\\;(\\text{h})$.',
            ],
            examplePromptMd: 'Một bóng đèn ghi $12\\text{ V} - 6\\text{ W}$. Tính điện trở và cường độ dòng điện định mức của đèn.',
            exampleSolutionMd:
              '$R = \\frac{12^2}{6} = \\mathbf{24\\;\\Omega}$; $I_{\\text{đm}} = \\frac{6}{12} = \\mathbf{0{,}5\\text{ A}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một ấm điện ghi $220\\text{ V} - 1100\\text{ W}$. Tính điện trở của ấm điện ($\\Omega$).',
                hintMd: '$R = \\frac{U^2}{P}$.',
                expectedAnswer: '44',
                solutionMd: '$R = \\frac{220^2}{1100} = \\frac{48400}{1100} = \\mathbf{44}\\;\\Omega$.',
              },
              {
                id: 'g11-ly-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một máy lạnh công suất $1{,}5\\text{ kW}$ hoạt động liên tục trong $4\\text{ giờ}$. Tính điện năng tiêu thụ theo đơn vị số điện (kWh).',
                hintMd: '$A = P\\cdot t$.',
                expectedAnswer: '6',
                solutionMd: '$A = 1{,}5 \\cdot 4 = \\mathbf{6}\\text{ kWh}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Đổi kWh sang Joule & Số điện',
          title: 'Tính số điện: giữ nguyên kW và giờ, KHÔNG đổi sang giây!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đổi kW sang W, giờ sang giây tính ra hàng triệu Joule rồi lại chia $3{,}6\\cdot 10^6$.',
          proMd: 'Số điện $= \\text{kWh} = P\\;(\\text{kW}) \\times t\\;(\\text{giờ})$ — nhân trực tiếp trong 3 giây!',
          traps: [
            'Quên đổi phút sang giây khi tính $\\Delta q = It$.',
            'Nhầm điện trở của đèn thay đổi khi đổi nguồn (trong bài toán phổ thông thường coi $R_{\\text{đ}}$ không đổi).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c4-l1-q1',
            questionMd: 'Đại lượng nào sau đây đặc trưng cho khả năng thực hiện công của nguồn điện?',
            options: ['Hiệu điện thế mạch ngoài', 'Điện trở trong $r$', 'Suất điện động $\\mathscr{E}$', 'Cường độ dòng điện $I$'],
            correctIdx: 2,
            explainMd: 'Suất điện động $\\mathscr{E} = A/q$ đặc trưng cho khả năng thực hiện công của nguồn điện.',
          },
        ],
      },
      {
        id: 'g11-ly-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Định luật Ohm toàn mạch $I = \\mathscr{E}/(R + r)$ & Công suất cực đại',
        titleCtst: 'Định luật Ohm đối với toàn mạch · Hiệu suất nguồn & $P_{\\max}$',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Định luật Ohm toàn mạch:** $I = \\frac{\\mathscr{E}}{R_N + r}$; hiệu điện thế mạch ngoài $U_N = I\\cdot R_N = \\mathscr{E} - I\\cdot r$.',
          '**Hiệu suất nguồn điện:** $H = \\frac{U_N}{\\mathscr{E}} = \\frac{R_N}{R_N + r}$ (mạch hở $I = 0 \\Rightarrow U_N = \\mathscr{E}$; đoản mạch $R_N = 0 \\Rightarrow I_{\\text{đm}} = \\frac{\\mathscr{E}}{r}$).',
          '**Công suất mạch ngoài cực đại:** $P_N = I^2 R_N = \\frac{\\mathscr{E}^2 R_N}{(R_N + r)^2}$ đạt cực đại khi **$R_N = r$**, giá trị $P_{\\max} = \\frac{\\mathscr{E}^2}{4r}$.',
        ],
        formulas: [
          { label: 'Định luật Ohm toàn mạch', latex: '$I = \\frac{\\mathscr{E}}{R_N + r};\\quad U_N = \\mathscr{E} - I\\cdot r$', note: 'Chú ý điện trở trong r của nguồn!' },
          { label: 'Hiệu suất nguồn điện', latex: '$H = \\frac{U_N}{\\mathscr{E}} = \\frac{R_N}{R_N + r}\\cdot 100\\%$', note: 'R_N càng lớn so với r thì H càng cao' },
          { label: 'Công suất mạch ngoài cực đại', latex: '$R_N = r \\Rightarrow P_{N\\max} = \\frac{\\mathscr{E}^2}{4r}$', note: 'Hệ quả bất đẳng thức Cauchy' },
        ],
        problemTypes: [
          {
            id: 'g11-ly-c4-l2-d1',
            typeName: 'Dạng 1: Tính $I, U_N$ và hiệu suất $H$ theo định luật Ohm toàn mạch',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính điện trở tương đương mạch ngoài $R_N$.',
              'Tính $I = \\frac{\\mathscr{E}}{R_N + r}$, $U_N = I\\cdot R_N = \\mathscr{E} - Ir$ và $H = \\frac{R_N}{R_N + r}$.',
            ],
            examplePromptMd: 'Nguồn điện có $\\mathscr{E} = 12\\text{ V}, r = 1\\;\\Omega$ mắc với mạch ngoài $R = 5\\;\\Omega$. Tính $I$ và $U_N$.',
            exampleSolutionMd:
              '$I = \\frac{12}{5 + 1} = \\mathbf{2\\text{ A}}$; $U_N = 2\\cdot 5 = \\mathbf{10\\text{ V}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nguồn có $\\mathscr{E} = 9\\text{ V}, r = 1\\;\\Omega$ nối với điện trở mạch ngoài $R = 8\\;\\Omega$. Tính hiệu điện thế hai cực nguồn $U_N$ (V).',
                hintMd: '$I = \\frac{9}{8 + 1} = 1\\text{ A} \\Rightarrow U_N = I\\cdot R$.',
                expectedAnswer: '8',
                solutionMd: '$I = 1\\text{ A} \\Rightarrow U_N = 1\\cdot 8 = \\mathbf{8}\\text{ V}$.',
              },
              {
                id: 'g11-ly-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nguồn có $r = 2\\;\\Omega$ cung cấp cho mạch ngoài $R = 6\\;\\Omega$. Tính hiệu suất nguồn điện (%).',
                hintMd: '$H = \\frac{R}{R + r}\\cdot 100\\%$.',
                expectedAnswer: '75',
                solutionMd: '$H = \\frac{6}{6 + 2}\\cdot 100\\% = \\mathbf{75}\\%$.',
              },
            ],
          },
          {
            id: 'g11-ly-c4-l2-d2',
            typeName: 'Dạng 2 (Nâng cao): Tìm biến trở $R$ để công suất mạch ngoài cực đại $P_{\\max}$',
            level: 'NANG_CAO',
            methodSteps: [
              'Nếu mạch ngoài chỉ có biến trở $R$: $P_R$ cực đại khi $R = r$, $P_{\\max} = \\frac{\\mathscr{E}^2}{4r}$.',
              'Nếu có thêm điện trở phụ $R_0$ nối tiếp với $R$: $P_R$ cực đại khi $R = R_0 + r$; còn $P_{\\text{mạch ngoài}}$ cực đại khi $R + R_0 = r$.',
            ],
            examplePromptMd: 'Nguồn có $\\mathscr{E} = 12\\text{ V}, r = 2\\;\\Omega$ mắc với biến trở $R$. Điều chỉnh $R$ bằng bao nhiêu để công suất tiêu thụ trên $R$ cực đại và tính $P_{\\max}$?',
            exampleSolutionMd:
              'Công suất cực đại khi $R = r = \\mathbf{2\\;\\Omega}$.\n$P_{\\max} = \\frac{\\mathscr{E}^2}{4r} = \\frac{12^2}{4\\cdot 2} = \\mathbf{18\\text{ W}}$.',
            practiceItems: [
              {
                id: 'g11-ly-c4-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Nguồn điện có $\\mathscr{E} = 6\\text{ V}, r = 1{,}5\\;\\Omega$ nối với biến trở $R$. Tính công suất cực đại $P_{\\max}$ trên biến trở (W).',
                hintMd: '$P_{\\max} = \\frac{\\mathscr{E}^2}{4r}$.',
                expectedAnswer: '6',
                solutionMd: '$P_{\\max} = \\frac{36}{4\\cdot 1{,}5} = \\frac{36}{6} = \\mathbf{6}\\text{ W}$.',
              },
              {
                id: 'g11-ly-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một nguồn có $r = 2\\;\\Omega$ mắc với biến trở $R$. Với hai giá trị $R_1 = 1\\;\\Omega$ và $R_2$ thì công suất mạch ngoài như nhau. Tính $R_2$ ($\\Omega$).',
                hintMd: 'Dùng hệ thức Viète nhanh: $R_1\\cdot R_2 = r^2$.',
                expectedAnswer: '4',
                solutionMd: '$R_1 R_2 = r^2 \\Rightarrow 1\\cdot R_2 = 2^2 \\Rightarrow R_2 = \\mathbf{4}\\;\\Omega$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Công thức Viète mạch điện $R_1 R_2 = r^2$',
          title: 'Hai giá trị biến trở cho cùng công suất $P$ luôn thỏa $R_1\\cdot R_2 = r^2$!',
          standardTime: '3 phút',
          proTime: '15 giây',
          standardMd: 'Lập phương trình bậc hai $\\frac{\\mathscr{E}^2 R_1}{(R_1 + r)^2} = \\frac{\\mathscr{E}^2 R_2}{(R_2 + r)^2}$ rồi khai triển dài dòng.',
          proMd: 'Thuộc ngay bộ ba cực trị mạch ngoài: (1) $P_{\\max} \\Leftrightarrow R = r$; (2) $P_{\\max} = \\frac{\\mathscr{E}^2}{4r}$ (khi đó $H = 50\\%$); (3) Cùng công suất $\\Leftrightarrow R_1 R_2 = r^2$!',
          traps: [
            'Quên cộng điện trở trong $r$ ở mẫu số của $I = \\frac{\\mathscr{E}}{R_N + r}$.',
            'Nhầm số chỉ vôn kế mắc hai cực nguồn luôn bằng $\\mathscr{E}$ (chỉ bằng $\\mathscr{E}$ khi mạch HỞ; khi mạch kín $U_N = \\mathscr{E} - Ir < \\mathscr{E}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-ly-c4-l2-q1',
            questionMd: 'Khi công suất tiêu thụ ở mạch ngoài đạt giá trị cực đại ($R_N = r$) thì hiệu suất của nguồn điện bằng:',
            options: ['$25\\%$', '$50\\%$', '$75\\%$', '$100\\%$'],
            correctIdx: 1,
            explainMd: '$H = \\frac{R_N}{R_N + r} = \\frac{r}{2r} = 50\\%$.',
          },
        ],
      },
    ],
  },
]
