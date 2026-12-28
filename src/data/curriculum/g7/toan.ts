import type { CurriculumChapter } from '@/types/curriculum'

export const G7_TOAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 ====================
  {
    id: 'g7-toan-c1',
    grade: 7,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Số hữu tỉ',
    titleCtst: 'Số hữu tỉ',
    ctstRef: 'Chương 1 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Tập hợp số hữu tỉ & Cộng, trừ, nhân, chia số hữu tỉ',
        titleCtst: 'Tập hợp Q & Các phép tính với số hữu tỉ',
        estimatedMinutes: 4,
        summaryBullets: [
          'Số hữu tỉ là số viết được dưới dạng phân số $\\frac{a}{b}$ với $a, b \\in \\mathbb{Z},\\; b \\neq 0$; kí hiệu tập hợp $\\mathbb{Q}$.',
          'Thứ tự thực hiện phép tính: Ngoặc `() → [] → {}` rồi Lũy thừa → Nhân, chia → Cộng, trừ; vận dụng tính chất phân phối để tính hợp lí.',
          'Quy tắc chuyển vế: khi chuyển một số hạng từ vế này sang vế kia của đẳng thức phải **đổi dấu** (`+` thành `-`, `-` thành `+`).',
        ],
        formulas: [
          { label: 'Số hữu tỉ', latex: '$\\mathbb{Q} = \\left\\{\\frac{a}{b} \\mid a, b \\in \\mathbb{Z},\\; b \\neq 0\\right\\}$', note: 'Mọi số nguyên, số thập phân hữu hạn đều là số hữu tỉ' },
          { label: 'Tính chất phân phối', latex: '$a\\cdot b + a\\cdot c = a\\cdot(b + c)$', note: 'Đặt thừa số chung tính nhanh' },
          { label: 'Tách phân số quy luật', latex: '$\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$', note: 'Khử liên tiếp dạng nâng cao' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c1-l1-d1',
            typeName: 'Dạng 1: Tính hợp lí biểu thức số hữu tỉ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi số thập phân, hỗn số về phân số tối giản và nhóm các phân số cùng mẫu hoặc có thừa số chung.',
              'Áp dụng tính chất giao hoán, kết hợp, phân phối để tính nhanh tránh quy đồng mẫu lớn.',
            ],
            examplePromptMd: 'Tính hợp lí: $A = \\frac{3}{7} \\cdot \\frac{5}{9} + \\frac{3}{7} \\cdot \\frac{4}{9} - 1\\frac{3}{7}$.',
            exampleSolutionMd:
              '$A = \\frac{3}{7}\\left(\\frac{5}{9} + \\frac{4}{9}\\right) - \\left(1 + \\frac{3}{7}\\right) = \\frac{3}{7} \\cdot 1 - 1 - \\frac{3}{7} = -1$.',
            practiceItems: [
              {
                id: 'g7-toan-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính hợp lí: $B = \\frac{5}{11} \\cdot \\frac{7}{13} + \\frac{5}{11} \\cdot \\frac{6}{13} + \\frac{6}{11}$.',
                hintMd: 'Đặt $\\frac{5}{11}$ làm thừa số chung cho 2 tích đầu: $\\frac{7}{13} + \\frac{6}{13} = 1$.',
                expectedAnswer: '1',
                solutionMd: '$B = \\frac{5}{11}\\left(\\frac{7}{13} + \\frac{6}{13}\\right) + \\frac{6}{11} = \\frac{5}{11} \\cdot 1 + \\frac{6}{11} = \\frac{11}{11} = 1$.',
              },
              {
                id: 'g7-toan-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính nhanh: $C = \\left(-\\frac{2}{5} + \\frac{3}{8}\\right) + \\left(-\\frac{3}{5} + \\frac{5}{8}\\right) + 2$.',
                hintMd: 'Nhóm các phân số cùng mẫu $5$ và cùng mẫu $8$.',
                expectedAnswer: '2',
                solutionMd: '$C = \\left(-\\frac{2}{5} - \\frac{3}{5}\\right) + \\left(\\frac{3}{8} + \\frac{5}{8}\\right) + 2 = (-1) + 1 + 2 = 2$.',
              },
            ],
          },
          {
            id: 'g7-toan-c1-l1-d2',
            typeName: 'Dạng 2: Tìm x bằng quy tắc chuyển vế và dấu ngoặc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chuyển các hạng tử không chứa $x$ sang vế phải (nhớ đổi dấu) để cô lập biểu thức chứa $x$.',
              'Thực hiện phép chia (nhân nghịch đảo) tìm $x$ và thử lại.',
            ],
            examplePromptMd: 'Tìm $x$ biết: $\\frac{2}{3}x - \\frac{1}{4} = \\frac{5}{12}$.',
            exampleSolutionMd:
              '$\\frac{2}{3}x = \\frac{5}{12} + \\frac{1}{4} = \\frac{5}{12} + \\frac{3}{12} = \\frac{8}{12} = \\frac{2}{3} \\Rightarrow x = \\frac{2}{3} : \\frac{2}{3} = 1$.',
            practiceItems: [
              {
                id: 'g7-toan-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x$ biết: $\\frac{3}{4}x + \\frac{1}{2} = 2$.',
                hintMd: 'Chuyển $\\frac{1}{2}$ sang vế phải: $\\frac{3}{4}x = \\frac{3}{2}$.',
                expectedAnswer: '2',
                solutionMd: '$\\frac{3}{4}x = 2 - \\frac{1}{2} = \\frac{3}{2} \\Rightarrow x = \\frac{3}{2} : \\frac{3}{4} = \\frac{3}{2} \\cdot \\frac{4}{3} = 2$.',
              },
              {
                id: 'g7-toan-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x$ biết: $\\frac{5}{6} - \\left(x - \\frac{1}{3}\\right) = \\frac{1}{2}$. (Nhập dạng phân số tối giản `a/b`)',
                hintMd: 'Phá ngoặc có dấu trừ trước ngoặc: $\\frac{5}{6} - x + \\frac{1}{3} = \\frac{1}{2}$.',
                expectedAnswer: '2/3',
                solutionMd: '$x - \\frac{1}{3} = \\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3} \\Rightarrow x = \\frac{1}{3} + \\frac{1}{3} = \\frac{2}{3}$.',
              },
            ],
          },
          {
            id: 'g7-toan-c1-l1-d3',
            typeName: 'Dạng 3: Tổng dãy phân số viết theo quy luật (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Kiểm tra hiệu hai thừa số ở mẫu: nếu mẫu là $n(n+k)$ thì tách $\\frac{k}{n(n+k)} = \\frac{1}{n} - \\frac{1}{n+k}$.',
              'Khử liên tiếp các số hạng đối nhau, chỉ còn số hạng đầu trừ số hạng cuối.',
            ],
            examplePromptMd: 'Tính nhanh: $S = \\frac{1}{1\\cdot 2} + \\frac{1}{2\\cdot 3} + \\frac{1}{3\\cdot 4} + \\dots + \\frac{1}{9\\cdot 10}$.',
            exampleSolutionMd:
              '$S = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{9} - \\frac{1}{10}\\right) = 1 - \\frac{1}{10} = \\frac{9}{10}$.',
            practiceItems: [
              {
                id: 'g7-toan-c1-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tính tổng: $M = \\frac{1}{1\\cdot 2} + \\frac{1}{2\\cdot 3} + \\dots + \\frac{1}{4\\cdot 5}$. (Nhập phân số tối giản `a/b`)',
                hintMd: 'Khử liên tiếp chỉ còn $1 - \\frac{1}{5}$.',
                expectedAnswer: '4/5',
                solutionMd: '$M = 1 - \\frac{1}{2} + \\frac{1}{2} - \\frac{1}{3} + \\frac{1}{3} - \\frac{1}{4} + \\frac{1}{4} - \\frac{1}{5} = 1 - \\frac{1}{5} = \\frac{4}{5}$.',
              },
              {
                id: 'g7-toan-c1-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tính tổng: $N = \\frac{2}{1\\cdot 3} + \\frac{2}{3\\cdot 5} + \\frac{2}{5\\cdot 7} + \\frac{2}{7\\cdot 9}$. (Nhập phân số `a/b`)',
                hintMd: 'Vì $3 - 1 = 2$ nên $\\frac{2}{n(n+2)} = \\frac{1}{n} - \\frac{1}{n+2}$.',
                expectedAnswer: '8/9',
                solutionMd: '$N = \\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\left(\\frac{1}{5} - \\frac{1}{7}\\right) + \\left(\\frac{1}{7} - \\frac{1}{9}\\right) = 1 - \\frac{1}{9} = \\frac{8}{9}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Lớp 7',
          title: 'Bỏ ngoặc có dấu `−` phía trước: đổi dấu TOÀN BỘ số hạng trong ngoặc',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Quy đồng ngay biểu thức trong ngoặc dù ngoài ngoặc đã có phân số cùng mẫu.',
          proMd: 'Phá ngoặc trước (nhớ đổi dấu nếu trước ngoặc là `−`) rồi gom cặp cùng mẫu triệt tiêu thành số nguyên!',
          traps: [
            'Quên đổi dấu số hạng thứ hai khi phá ngoặc: $a - (b - c) = a - b + c$ (KHÔNG phải $a - b - c$).',
            'Nhầm lẫn thứ tự: thực hiện cộng/trừ trước nhân/chia.',
          ],
        },
        quickChecks: [
          {
            id: 'g7-toan-c1-l1-q1',
            questionMd: 'Kết quả của phép tính $\\frac{3}{5} - \\left(\\frac{3}{5} - \\frac{2}{7}\\right)$ là:',
            options: ['$-\\frac{2}{7}$', '$\\frac{2}{7}$', '$\\frac{6}{5}$', '$0$'],
            correctIdx: 1,
            explainMd: '$\\frac{3}{5} - \\frac{3}{5} + \\frac{2}{7} = \\frac{2}{7}$.',
          },
          {
            id: 'g7-toan-c1-l1-q2',
            questionMd: 'Số đối của $-\\frac{4}{9}$ là:',
            options: ['$-\\frac{9}{4}$', '$\\frac{9}{4}$', '$\\frac{4}{9}$', '$-\\frac{4}{9}$'],
            correctIdx: 2,
            explainMd: 'Hai số đối nhau có tổng bằng $0$, nên số đối của $-\\frac{4}{9}$ là $\\frac{4}{9}$.',
          },
        ],
      },
      {
        id: 'g7-toan-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Lũy thừa với số mũ tự nhiên của một số hữu tỉ',
        titleCtst: 'Lũy thừa của một số hữu tỉ',
        estimatedMinutes: 4,
        summaryBullets: [
          'Nhân cùng cơ số: $x^m \\cdot x^n = x^{m+n}$; Chia cùng cơ số: $x^m : x^n = x^{m-n}\\;(x \\neq 0,\\; m \\ge n)$.',
          'Lũy thừa của lũy thừa: $(x^m)^n = x^{m\\cdot n}$; Lũy thừa của tích/thương: $(x\\cdot y)^n = x^n y^n$, $\\left(\\frac{x}{y}\\right)^n = \\frac{x^n}{y^n}$.',
          'Quy ước: $x^0 = 1\\;(x \\neq 0)$; số âm mũ chẵn ra dương, mũ lẻ ra âm: $(-1)^{2k} = 1,\\; (-1)^{2k+1} = -1$.',
        ],
        formulas: [
          { label: 'Lũy thừa của lũy thừa', latex: '$(x^m)^n = x^{m\\cdot n}$', note: 'Đưa về cùng cơ số hoặc cùng số mũ' },
          { label: 'Cùng số mũ', latex: '$x^n \\cdot y^n = (x\\cdot y)^n;\\quad \\frac{x^n}{y^n} = \\left(\\frac{x}{y}\\right)^n$', note: 'Ghép cặp tính siêu nhanh' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c1-l2-d1',
            typeName: 'Dạng 1: Rút gọn & Tính giá trị biểu thức lũy thừa',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân tích các cơ số hợp số ($4=2^2, 8=2^3, 9=3^2, 27=3^3, 6=2\\cdot 3$) về thừa số nguyên tố.',
              'Thu gọn tử và mẫu theo quy tắc nhân/chia lũy thừa cùng cơ số.',
            ],
            examplePromptMd: 'Tính giá trị: $A = \\frac{4^3 \\cdot 9^2}{6^4}$.',
            exampleSolutionMd:
              '$A = \\frac{(2^2)^3 \\cdot (3^2)^2}{(2\\cdot 3)^4} = \\frac{2^6 \\cdot 3^4}{2^4 \\cdot 3^4} = 2^{6-4} = 2^2 = 4$.',
            practiceItems: [
              {
                id: 'g7-toan-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị biểu thức: $B = \\frac{8^2 \\cdot 9^3}{6^5}$.',
                hintMd: 'Đưa về cơ số $2$ và $3$: $8^2 = 2^6,\\; 9^3 = 3^6,\\; 6^5 = 2^5 \\cdot 3^5$.',
                expectedAnswer: '6',
                solutionMd: '$B = \\frac{2^6 \\cdot 3^6}{2^5 \\cdot 3^5} = 2^1 \\cdot 3^1 = 6$.',
              },
              {
                id: 'g7-toan-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính: $C = \\left(-\\frac{1}{2}\\right)^3 \\cdot 8 + 2027^0$.',
                hintMd: '$\\left(-\\frac{1}{2}\\right)^3 = -\\frac{1}{8}$ và $2027^0 = 1$.',
                expectedAnswer: '0',
                solutionMd: '$C = -\\frac{1}{8} \\cdot 8 + 1 = -1 + 1 = 0$.',
              },
            ],
          },
          {
            id: 'g7-toan-c1-l2-d2',
            typeName: 'Dạng 2: Tìm x ở cơ số hoặc số mũ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nếu $x$ ở số mũ: đưa 2 vế về cùng cơ số $a^{f(x)} = a^k \\Rightarrow f(x) = k$.',
              'Nếu $x$ ở cơ số: đưa về $A^n = b^n$; chú ý $n$ chẵn cho 2 nghiệm $A = \\pm b$, còn $n$ lẻ chỉ có 1 nghiệm $A = b$.',
            ],
            examplePromptMd: 'Tìm $x$ biết: $2^{x+1} = 32$.',
            exampleSolutionMd:
              '$2^{x+1} = 2^5 \\Rightarrow x + 1 = 5 \\Rightarrow x = 4$.',
            practiceItems: [
              {
                id: 'g7-toan-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x$ biết: $3^{2x - 1} = 27$.',
                hintMd: 'Viết $27 = 3^3$, sau đó giải $2x - 1 = 3$.',
                expectedAnswer: '2',
                solutionMd: '$3^{2x-1} = 3^3 \\Rightarrow 2x - 1 = 3 \\Rightarrow 2x = 4 \\Rightarrow x = 2$.',
              },
              {
                id: 'g7-toan-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x > 0$ biết: $(x - 1)^2 = 16$.',
                hintMd: 'Vì mũ chẵn: $x - 1 = 4$ hoặc $x - 1 = -4$; chọn nghiệm $x > 0$.',
                expectedAnswer: '5',
                solutionMd: '$(x - 1)^2 = 4^2 \\Rightarrow x - 1 = 4 \\Rightarrow x = 5$ hoặc $x - 1 = -4 \\Rightarrow x = -3$ (loại vì $x > 0$). Vậy $x = 5$.',
              },
            ],
          },
          {
            id: 'g7-toan-c1-l2-d3',
            typeName: 'Dạng 3: So sánh lũy thừa & Chứng minh chia hết (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Đưa hai lũy thừa về cùng số mũ bằng cách tìm $\\text{ƯCLN}$ của hai số mũ: $a^{k\\cdot d} = (a^k)^d$.',
              'Với bài chia hết tổng lũy thừa, đặt lũy thừa nhỏ nhất làm nhân tử chung.',
            ],
            examplePromptMd: 'So sánh $2^{300}$ và $3^{200}$.',
            exampleSolutionMd:
              '$2^{300} = (2^3)^{100} = 8^{100}$; $3^{200} = (3^2)^{100} = 9^{100}$. Vì $8 < 9$ nên $8^{100} < 9^{100}$, tức là $2^{300} < 3^{200}$.',
            practiceItems: [
              {
                id: 'g7-toan-c1-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Chứng minh $A = 5^{10} + 5^9 + 5^8$ chia hết cho $31$. Tính giá trị biểu thức trong ngoặc khi đặt $5^8$ ra ngoài.',
                hintMd: '$A = 5^8(5^2 + 5 + 1)$.',
                expectedAnswer: '31',
                solutionMd: '$A = 5^8(5^2 + 5^1 + 1) = 5^8(25 + 5 + 1) = 5^8 \\cdot 31 \\;\\vdots\\; 31$.',
              },
              {
                id: 'g7-toan-c1-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm số tự nhiên $n$ biết $2^n + 2^{n+2} = 40$.',
                hintMd: 'Đặt $2^n$ làm nhân tử chung: $2^n(1 + 2^2) = 40$.',
                expectedAnswer: '3',
                solutionMd: '$2^n(1 + 4) = 40 \\Rightarrow 5 \\cdot 2^n = 40 \\Rightarrow 2^n = 8 = 2^3 \\Rightarrow n = 3$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Lũy thừa 7',
          title: 'So sánh lũy thừa khổng lồ bằng $\\text{ƯCLN}$ số mũ',
          standardTime: '4 phút',
          proTime: '15 giây',
          standardMd: 'Nhân thử nhiều lần hoặc bấm máy tính báo tràn bộ nhớ (Math ERROR).',
          proMd: 'Tìm $\\text{ƯCLN}$ của số mũ: $2^{300} = (2^3)^{100} = 8^{100}$ và $3^{200} = (3^2)^{100} = 9^{100}$ → chốt ngay $8 < 9$!',
          traps: [
            'Nhầm $(x^m)^n = x^{m+n}$ (đúng là $x^{m\\cdot n}$).',
            'Giải $x^2 = 9$ chỉ lấy $x = 3$ mà quên nghiệm $x = -3$.',
          ],
        },
        quickChecks: [
          {
            id: 'g7-toan-c1-l2-q1',
            questionMd: 'Viết tích $9^4 \\cdot 3^2$ dưới dạng một lũy thừa của $3$:',
            options: ['$3^6$', '$3^8$', '$3^{10}$', '$3^{12}$'],
            correctIdx: 2,
            explainMd: '$9^4 \\cdot 3^2 = (3^2)^4 \\cdot 3^2 = 3^8 \\cdot 3^2 = 3^{10}$.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c2',
    grade: 7,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Số thực',
    titleCtst: 'Số thực',
    ctstRef: 'Chương 2 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Số vô tỉ, Căn bậc hai số học & Tập hợp số thực',
        titleCtst: 'Số vô tỉ, Căn bậc hai số học & Số thực',
        estimatedMinutes: 3,
        summaryBullets: [
          'Số thập phân vô hạn không tuần hoàn là **số vô tỉ** (tập hợp $\\mathbb{I}$); tập hợp **số thực** $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$.',
          '**Căn bậc hai số học** của số $a \\ge 0$ là số **không âm** $x$ sao cho $x^2 = a$, kí hiệu $x = \\sqrt{a}$.',
          'Với mọi $a, b \\ge 0$: $a < b \\Leftrightarrow \\sqrt{a} < \\sqrt{b}$ và $(\\sqrt{a})^2 = a$.',
        ],
        formulas: [
          { label: 'Căn bậc hai số học', latex: '$x = \\sqrt{a} \\Leftrightarrow \\begin{cases} x \\ge 0 \\\\ x^2 = a \\end{cases}$', note: 'Luôn không âm: √9 = 3 (KHÔNG phải ±3!)' },
          { label: 'So sánh căn', latex: '$0 \\le a < b \\Leftrightarrow \\sqrt{a} < \\sqrt{b}$', note: 'Dùng bình phương để so sánh' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c2-l1-d1',
            typeName: 'Dạng 1: Tính căn bậc hai số học & Làm tròn số thực',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đưa số trong căn về dạng bình phương đúng $a = k^2\\;(k \\ge 0)$ để rút ra $\\sqrt{a} = k$.',
              'Thực hiện phép tính theo thứ tự: căn bậc hai trước, sau đó nhân/chia rồi cộng/trừ.',
            ],
            examplePromptMd: 'Tính giá trị: $A = \\sqrt{49} - 2\\sqrt{9} + \\sqrt{\\frac{16}{25}}$.',
            exampleSolutionMd:
              '$A = 7 - 2 \\cdot 3 + \\frac{4}{5} = 7 - 6 + 0{,}8 = 1{,}8$.',
            practiceItems: [
              {
                id: 'g7-toan-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị: $B = \\sqrt{64} + \\sqrt{36} - \\sqrt{100}$.',
                hintMd: '$\\sqrt{64} = 8,\\; \\sqrt{36} = 6,\\; \\sqrt{100} = 10$.',
                expectedAnswer: '4',
                solutionMd: '$B = 8 + 6 - 10 = 4$.',
              },
              {
                id: 'g7-toan-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một mảnh vườn hình vuông có diện tích $144\\text{ m}^2$. Tính chu vi mảnh vườn (đơn vị mét).',
                hintMd: 'Cạnh hình vuông là $a = \\sqrt{144}$, sau đó chu vi $C = 4a$.',
                expectedAnswer: '48',
                solutionMd: 'Cạnh hình vuông là $a = \\sqrt{144} = 12\\text{ m}$. Chu vi mảnh vườn: $4 \\cdot 12 = 48\\text{ m}$.',
              },
            ],
          },
          {
            id: 'g7-toan-c2-l1-d2',
            typeName: 'Dạng 2: Tìm x chứa căn bậc hai số học & So sánh số thực',
            level: 'VAN_DUNG',
            methodSteps: [
              'Cô lập $\\sqrt{x}$ về một vế: $\\sqrt{x} = m$ (điều kiện $m \\ge 0$), sau đó bình phương 2 vế được $x = m^2$.',
              'Khi so sánh số nguyên $k$ với $\\sqrt{a}$, viết $k = \\sqrt{k^2}$ rồi so sánh $k^2$ với $a$.',
            ],
            examplePromptMd: 'Tìm $x \\ge 0$ biết: $3\\sqrt{x} - 5 = 7$.',
            exampleSolutionMd:
              '$3\\sqrt{x} = 12 \\Rightarrow \\sqrt{x} = 4 \\Rightarrow x = 4^2 = 16$.',
            practiceItems: [
              {
                id: 'g7-toan-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x \\ge 0$ biết: $2\\sqrt{x} + 1 = 11$.',
                hintMd: 'Suy ra $\\sqrt{x} = 5$, rồi bình phương 2 vế.',
                expectedAnswer: '25',
                solutionMd: '$2\\sqrt{x} = 10 \\Rightarrow \\sqrt{x} = 5 \\Rightarrow x = 25$.',
              },
              {
                id: 'g7-toan-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm số nguyên $n$ lớn nhất thỏa mãn $n < \\sqrt{50}$.',
                hintMd: 'So sánh $50$ với các số chính phương lân cận $7^2 = 49$ và $8^2 = 64$.',
                expectedAnswer: '7',
                solutionMd: 'Vì $49 < 50 < 64$ nên $\\sqrt{49} < \\sqrt{50} < \\sqrt{64} \\Leftrightarrow 7 < \\sqrt{50} < 8$. Vậy $n = 7$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Lớp 7',
          title: 'Phân biệt $\\sqrt{16} = 4$ với phương trình $x^2 = 16 \\Rightarrow x = \\pm 4$',
          standardTime: 'Hay mất điểm',
          proTime: 'Chuẩn 100%',
          standardMd: 'Ghi nhầm $\\sqrt{16} = \\pm 4$ do nhầm với tìm $x$ trong $x^2 = 16$.',
          proMd: 'Kí hiệu $\\sqrt{a}$ LUÔN không âm ($\\sqrt{16} = 4$); chỉ khi giải $x^2 = 16$ mới có 2 giá trị $x = 4$ và $x = -4$.',
          traps: [
            'Viết $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$ (SAI! Ví dụ $\\sqrt{9 + 16} = 5 \\neq 3 + 4 = 7$).',
            'Nhầm $\\sqrt{(-3)^2} = -3$ (đúng là $|-3| = 3$).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-toan-c2-l1-q1',
            questionMd: 'Giá trị của $\\sqrt{9 + 16}$ bằng:',
            options: ['$7$', '$5$', '$25$', '$\\pm 5$'],
            correctIdx: 1,
            explainMd: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$.',
          },
        ],
      },
      {
        id: 'g7-toan-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Giá trị tuyệt đối của một số thực & Phương trình $|A| = B$',
        titleCtst: 'Giá trị tuyệt đối & Bài toán cực trị trị tuyệt đối',
        estimatedMinutes: 4,
        summaryBullets: [
          'Giá trị tuyệt đối $|x|$ là khoảng cách từ điểm $x$ đến điểm $0$ trên trục số: $|x| = x$ nếu $x \\ge 0$; $|x| = -x$ nếu $x < 0$.',
          'Tính chất nền tảng: $|A| \\ge 0$ với mọi $A$; phương trình $|A| = m\\;(m > 0) \\Leftrightarrow A = m$ hoặc $A = -m$.',
          'Bất đẳng thức trị tuyệt đối (Nâng cao): $|A| + |B| \\ge |A + B|$, dấu `=` xảy ra khi $A\\cdot B \\ge 0$.',
        ],
        formulas: [
          { label: 'Giải trị tuyệt đối', latex: '$|A| = m\\;(m > 0) \\Leftrightarrow A = m \\text{ hoặc } A = -m$', note: 'Nếu m < 0 thì vô nghiệm' },
          { label: 'Tổng hai số không âm', latex: '$|A| + |B| = 0 \\Leftrightarrow A = 0 \\text{ và } B = 0$', note: 'Tương tự cho A² + |B| = 0' },
          { label: 'BĐT trị tuyệt đối', latex: '$|A| + |B| \\ge |A + B|$', note: 'Tìm GTNN điểm 10 Lớp 7' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c2-l2-d1',
            typeName: 'Dạng 1: Giải phương trình cơ bản $|A| = m$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chuyển vế cô lập $|A|$ về một vế: $|A| = m$.',
              'Nếu $m > 0$ chia 2 trường hợp $A = m$ và $A = -m$; nếu $m = 0$ thì $A = 0$; nếu $m < 0$ kết luận vô nghiệm.',
            ],
            examplePromptMd: 'Tìm $x$ biết: $|x - 2| + \\frac{1}{3} = \\frac{7}{3}$.',
            exampleSolutionMd:
              '$|x - 2| = \\frac{7}{3} - \\frac{1}{3} = 2$. Chia 2 TH: $x - 2 = 2 \\Rightarrow x = 4$ hoặc $x - 2 = -2 \\Rightarrow x = 0$. Vậy $x \\in \\{0; 4\\}$.',
            practiceItems: [
              {
                id: 'g7-toan-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm $x$ biết: $|2x - 5| = 7$. (Nhập nghiệm lớn hơn)',
                hintMd: 'Chia 2 TH: $2x - 5 = 7$ và $2x - 5 = -7$.',
                expectedAnswer: '6',
                solutionMd: 'TH1: $2x - 5 = 7 \\Rightarrow x = 6$. TH2: $2x - 5 = -7 \\Rightarrow x = -1$. Nghiệm lớn hơn là $6$.',
              },
              {
                id: 'g7-toan-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính tổng tất cả các giá trị $x$ thỏa mãn $|x + 3| - 4 = 1$.',
                hintMd: '$|x + 3| = 5 \\Rightarrow x = 2$ hoặc $x = -8$.',
                expectedAnswer: '-6',
                solutionMd: '$|x + 3| = 5 \\Rightarrow x + 3 = 5 \\;(x = 2)$ hoặc $x + 3 = -5 \\;(x = -8)$. Tổng là $2 + (-8) = -6$.',
              },
            ],
          },
          {
            id: 'g7-toan-c2-l2-d2',
            typeName: 'Dạng 2: Phương trình $|A| = |B|$ & Tổng các biểu thức không âm bằng 0',
            level: 'VAN_DUNG',
            methodSteps: [
              'Với $|A| = |B|$: chia 2 trường hợp $A = B$ hoặc $A = -B$.',
              'Với $|A| + |B| = 0$ (hoặc $|A| + B^2 = 0$): do mỗi hạng tử $\\ge 0$ nên đồng thời $A = 0$ và $B = 0$.',
            ],
            examplePromptMd: 'Tìm $x, y$ biết $|x - 3| + (y + 2)^2 = 0$.',
            exampleSolutionMd:
              'Vì $|x - 3| \\ge 0$ và $(y + 2)^2 \\ge 0$ nên tổng bằng $0$ khi $x - 3 = 0$ và $y + 2 = 0 \\Rightarrow x = 3,\\; y = -2$.',
            practiceItems: [
              {
                id: 'g7-toan-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x + y$ biết $|2x - 6| + |y + 4| = 0$.',
                hintMd: 'Cho đồng thời $2x - 6 = 0$ và $y + 4 = 0$.',
                expectedAnswer: '-1',
                solutionMd: '$2x - 6 = 0 \\Rightarrow x = 3$; $y + 4 = 0 \\Rightarrow y = -4$. Vậy $x + y = 3 + (-4) = -1$.',
              },
              {
                id: 'g7-toan-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm nghiệm nguyên của phương trình $|x + 2| = |3x - 4|$.',
                hintMd: 'Xét $x + 2 = 3x - 4$ và $x + 2 = -(3x - 4)$.',
                expectedAnswer: '3',
                solutionMd: 'TH1: $x + 2 = 3x - 4 \\Rightarrow 2x = 6 \\Rightarrow x = 3$. TH2: $x + 2 = 4 - 3x \\Rightarrow 4x = 2 \\Rightarrow x = \\frac{1}{2}$. Nghiệm nguyên là $x = 3$.',
              },
            ],
          },
          {
            id: 'g7-toan-c2-l2-d3',
            typeName: 'Dạng 3: Tìm GTNN của $P = |x - a| + |x - b|$ (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Đổi dấu một trị tuyệt đối: $|x - b| = |b - x|$ để khi cộng lại khử sạch biến $x$.',
              'Áp dụng $|x - a| + |b - x| \\ge |(x - a) + (b - x)| = |b - a|$, dấu `=` xảy ra khi $a \\le x \\le b$.',
            ],
            examplePromptMd: 'Tìm giá trị nhỏ nhất của $P = |x - 3| + |x - 10|$.',
            exampleSolutionMd:
              '$P = |x - 3| + |10 - x| \\ge |(x - 3) + (10 - x)| = 7$. Vậy $P_{\\min} = 7$ khi $3 \\le x \\le 10$.',
            practiceItems: [
              {
                id: 'g7-toan-c2-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tìm giá trị nhỏ nhất của $Q = |x - 2| + |x - 11| + 5$.',
                hintMd: '$|x - 2| + |11 - x| \\ge 9$, rồi cộng thêm $5$.',
                expectedAnswer: '14',
                solutionMd: '$Q = |x - 2| + |11 - x| + 5 \\ge 9 + 5 = 14$ khi $2 \\le x \\le 11$.',
              },
              {
                id: 'g7-toan-c2-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm giá trị lớn nhất của $K = 12 - |2x + 1|$.',
                hintMd: 'Vì $|2x + 1| \\ge 0$ nên $-|2x + 1| \\le 0$.',
                expectedAnswer: '12',
                solutionMd: 'Vì $|2x + 1| \\ge 0 \\Rightarrow K = 12 - |2x + 1| \\le 12$. Vậy $K_{\\max} = 12$ khi $x = -\\frac{1}{2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Cực trị 7',
          title: 'Khử biến $x$ trong $|x - a| + |x - b|$ trong 5 giây',
          standardTime: '5 phút (xét 3 khoảng)',
          proTime: '15 giây',
          standardMd: 'Lập bảng xét dấu chia trục số thành 3 khoảng $x < a$, $a \\le x \\le b$, $x > b$.',
          proMd: 'Đổi $|x - b| = |b - x|$ rồi cộng thẳng bên trong: $|(x-a)+(b-x)| = |b - a|$ là chốt ngay GTNN!',
          traps: [
            'Quên kiểm tra $m \\ge 0$ trong $|A| = m$ (nếu $m < 0$ mà vẫn chia 2 TH là sai hoàn toàn!).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-toan-c2-l2-q1',
            questionMd: 'Số nghiệm của phương trình $|x - 5| = -2$ là:',
            options: ['$0$', '$1$', '$2$', 'Vô số'],
            correctIdx: 0,
            explainMd: 'Vì $|x - 5| \\ge 0 > -2$ nên phương trình vô nghiệm ($0$ nghiệm).',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c3',
    grade: 7,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 3,
    titleKntt: 'Góc và đường thẳng song song',
    titleCtst: 'Góc và đường thẳng song song',
    ctstRef: 'Chương 4 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Góc ở vị trí đặc biệt & Tia phân giác của một góc',
        titleCtst: 'Các góc ở vị trí đặc biệt & Tia phân giác',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Hai góc kề bù** vừa kề nhau vừa bù nhau nên có tổng bằng $180^\\circ$.',
          '**Hai góc đối đỉnh** có mỗi cạnh của góc này là tia đối của một cạnh góc kia và **bằng nhau**.',
          '**Tia phân giác** của $\\widehat{xOy}$ nằm giữa hai tia $Ox, Oy$ và chia góc thành hai góc bằng nhau: $\\widehat{xOz} = \\widehat{zOy} = \\frac{1}{2}\\widehat{xOy}$.',
        ],
        formulas: [
          { label: 'Góc kề bù', latex: '$\\widehat{xOz} + \\widehat{zOy} = 180^\\circ$', note: 'Ox, Oy là hai tia đối nhau' },
          { label: 'Tia phân giác Oz', latex: '$\\widehat{xOz} = \\widehat{zOy} = \\frac{\\widehat{xOy}}{2}$', note: 'Hai tia phân giác của hai góc kề bù luôn vuông góc nhau!' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c3-l1-d1',
            typeName: 'Dạng 1: Tính góc kề bù & góc đối đỉnh',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định cặp góc kề bù (tổng $180^\\circ$) và cặp góc đối đỉnh (bằng nhau).',
              'Lập hệ thức tìm số đo góc còn lại.',
            ],
            examplePromptMd: 'Hai đường thẳng $xy$ và $zt$ cắt nhau tại $O$ tạo thành $\\widehat{xOz} = 65^\\circ$. Tính $\\widehat{yOt}$ và $\\widehat{xOt}$.',
            exampleSolutionMd:
              '$\\widehat{yOt} = \\widehat{xOz} = 65^\\circ$ (đối đỉnh). $\\widehat{xOt} = 180^\\circ - 65^\\circ = 115^\\circ$ (kề bù với $\\widehat{xOz}$).',
            practiceItems: [
              {
                id: 'g7-toan-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho hai góc kề bù $\\widehat{AOB}$ và $\\widehat{BOC}$ biết $\\widehat{AOB} = 52^\\circ$. Tính số đo $\\widehat{BOC}$ (độ).',
                hintMd: 'Lấy $180^\\circ - 52^\\circ$.',
                expectedAnswer: '128',
                solutionMd: '$\\widehat{BOC} = 180^\\circ - 52^\\circ = 128^\\circ$.',
              },
              {
                id: 'g7-toan-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho hai góc kề bù $\\widehat{xOz}$ và $\\widehat{zOy}$ sao cho $\\widehat{xOz} = 3\\widehat{zOy}$. Tính $\\widehat{zOy}$ (độ).',
                hintMd: '$3\\widehat{zOy} + \\widehat{zOy} = 180^\\circ \\Rightarrow 4\\widehat{zOy} = 180^\\circ$.',
                expectedAnswer: '45',
                solutionMd: '$4\\widehat{zOy} = 180^\\circ \\Rightarrow \\widehat{zOy} = 45^\\circ$ (và $\\widehat{xOz} = 135^\\circ$).',
              },
            ],
          },
          {
            id: 'g7-toan-c3-l1-d2',
            typeName: 'Dạng 2: Bài toán tia phân giác & Góc giữa hai tia phân giác',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính mỗi nửa góc bằng tính chất tia phân giác.',
              'Cộng hai góc kề nhau để tìm góc tạo bởi hai tia phân giác.',
            ],
            examplePromptMd: 'Cho hai góc kề bù $\\widehat{xOy} = 70^\\circ$ và $\\widehat{yOz}$. Gọi $Om, On$ lần lượt là tia phân giác của $\\widehat{xOy}$ và $\\widehat{yOz}$. Tính $\\widehat{mOn}$.',
            exampleSolutionMd:
              '$\\widehat{mOy} = \\frac{70^\\circ}{2} = 35^\\circ$; $\\widehat{yOz} = 180^\\circ - 70^\\circ = 110^\\circ \\Rightarrow \\widehat{yOn} = 55^\\circ$. Vậy $\\widehat{mOn} = 35^\\circ + 55^\\circ = 90^\\circ$.',
            practiceItems: [
              {
                id: 'g7-toan-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\widehat{xOy} = 120^\\circ$, tia $Oz$ nằm giữa hai tia $Ox, Oy$ sao cho $\\widehat{xOz} = 40^\\circ$. Gọi $Om$ là tia phân giác của $\\widehat{zOy}$. Tính $\\widehat{xOm}$ (độ).',
                hintMd: 'Tính $\\widehat{zOy} = 80^\\circ$, suy ra $\\widehat{zOm} = 40^\\circ$, rồi cộng $\\widehat{xOz} + \\widehat{zOm}$.',
                expectedAnswer: '80',
                solutionMd: '$\\widehat{zOy} = 120^\\circ - 40^\\circ = 80^\\circ \\Rightarrow \\widehat{zOm} = 40^\\circ \\Rightarrow \\widehat{xOm} = 40^\\circ + 40^\\circ = 80^\\circ$.',
              },
              {
                id: 'g7-toan-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Hai đường thẳng $AB$ và $CD$ cắt nhau tại $O$ có $\\widehat{AOC} = 50^\\circ$. Gọi $Om$ là tia phân giác $\\widehat{AOC}$ và $On$ là tia đối của tia $Om$. Tính $\\widehat{BOn}$ (độ).',
                hintMd: 'Hai góc đối đỉnh $\\widehat{BOn}$ và $\\widehat{AOm}$ bằng nhau.',
                expectedAnswer: '25',
                solutionMd: '$\\widehat{AOm} = \\frac{50^\\circ}{2} = 25^\\circ$. Vì $On$ là tia đối của $Om$ và $OB$ là tia đối của $OA$ nên $\\widehat{BOn} = \\widehat{AOm} = 25^\\circ$ (đối đỉnh).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hình 7',
          title: 'Hai tia phân giác của 2 góc kề bù LUÔN tạo góc $90^\\circ$',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Tính lẻ từng góc rồi cộng lại.',
          proMd: 'Góc giữa 2 tia phân giác $= \\frac{1}{2}(\\widehat{A} + \\widehat{B}) = \\frac{1}{2} \\cdot 180^\\circ = 90^\\circ$ bất kể số đo góc ban đầu!',
          traps: ['Thấy 2 góc bằng nhau liền kết luận đối đỉnh (sai nếu hai cạnh không phải tia đối nhau!).'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c3-l1-q1',
            questionMd: 'Hai tia phân giác của hai góc kề bù tạo với nhau một góc bằng:',
            options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'],
            correctIdx: 2,
            explainMd: 'Tổng hai nửa góc kề bù bằng $\\frac{180^\\circ}{2} = 90^\\circ$.',
          },
        ],
      },
      {
        id: 'g7-toan-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Hai đường thẳng song song, Dấu hiệu nhận biết & Tiên đề Euclid',
        titleCtst: 'Hai đường thẳng song song & Định lí',
        estimatedMinutes: 4,
        summaryBullets: [
          'Nếu đường thẳng $c$ cắt $a, b$ tạo ra một cặp góc **so le trong bằng nhau** hoặc **đồng vị bằng nhau** (hoặc **trong cùng phía bù nhau**) thì $a \\parallel b$.',
          '**Tiên đề Euclid**: Qua một điểm ở ngoài một đường thẳng, chỉ có **một** đường thẳng song song với đường thẳng đó.',
          'Tính chất song song: nếu $a \\parallel b$ thì cặp góc so le trong bằng nhau, đồng vị bằng nhau, trong cùng phía có tổng $180^\\circ$.',
        ],
        formulas: [
          { label: 'Song song → Góc', latex: '$a \\parallel b \\Rightarrow \\begin{cases} \\text{So le trong bằng nhau} \\\\ \\text{Đồng vị bằng nhau} \\\\ \\text{Trong cùng phía} = 180^\\circ \\end{cases}$', note: 'Ba công cụ tính góc cực mạnh' },
          { label: 'Quan hệ vuông góc – song song', latex: '$a \\perp c,\\; b \\perp c \\Rightarrow a \\parallel b$', note: 'Từ vuông góc đến song song' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c3-l2-d1',
            typeName: 'Dạng 1: Tính số đo góc khi biết $a \\parallel b$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhận diện vị trí tương đối giữa góc đã biết và góc cần tìm (so le trong / đồng vị / trong cùng phía).',
              'Áp dụng tính chất hai đường thẳng song song để tính góc.',
            ],
            examplePromptMd: 'Cho $a \\parallel b$, đường thẳng $c$ cắt $a$ tại $A$, cắt $b$ tại $B$ sao cho $\\widehat{A_1} = 110^\\circ$. Tính góc $\\widehat{B_1}$ đồng vị với $\\widehat{A_1}$ và góc $\\widehat{B_2}$ trong cùng phía với $\\widehat{A_1}$.',
            exampleSolutionMd:
              'Vì $a \\parallel b$ nên $\\widehat{B_1} = \\widehat{A_1} = 110^\\circ$ (đồng vị) và $\\widehat{B_2} = 180^\\circ - 110^\\circ = 70^\\circ$ (trong cùng phía).',
            practiceItems: [
              {
                id: 'g7-toan-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $a \\parallel b$, đường thẳng $c$ cắt $a, b$ tạo ra cặp góc trong cùng phía $\\widehat{A_1}$ và $\\widehat{B_1}$. Biết $\\widehat{A_1} = 72^\\circ$, tính $\\widehat{B_1}$ (độ).',
                hintMd: 'Hai góc trong cùng phía bù nhau: tổng bằng $180^\\circ$.',
                expectedAnswer: '108',
                solutionMd: '$\\widehat{B_1} = 180^\\circ - 72^\\circ = 108^\\circ$.',
              },
              {
                id: 'g7-toan-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $a \\parallel b$, góc $\\widehat{A_1}$ và $\\widehat{B_2}$ ở vị trí so le trong. Biết $\\widehat{A_1} = 2x + 10^\\circ$ và $\\widehat{B_2} = 70^\\circ$. Tìm $x$ (độ).',
                hintMd: 'Cho $2x + 10 = 70$.',
                expectedAnswer: '30',
                solutionMd: 'Vì so le trong bằng nhau: $2x + 10 = 70 \\Rightarrow 2x = 60 \\Rightarrow x = 30^\\circ$.',
              },
            ],
          },
          {
            id: 'g7-toan-c3-l2-d2',
            typeName: 'Dạng 2: Chứng minh hai đường thẳng song song hoặc vuông góc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra 1 cặp góc so le trong bằng nhau (hoặc đồng vị bằng nhau, hoặc cùng vuông góc đường thứ ba).',
              'Kết luận $a \\parallel b$ và suy tiếp tính vuông góc nếu có.',
            ],
            examplePromptMd: 'Cho hình có $a \\perp c$ tại $A$, $b \\perp c$ tại $B$; đường thẳng $d$ cắt $a$ tạo góc $60^\\circ$. Chứng minh $a \\parallel b$ và tính góc tù tạo bởi $d$ và $b$.',
            exampleSolutionMd:
              'Vì $a \\perp c$ và $b \\perp c$ nên $a \\parallel b$. Suy ra góc tù tạo bởi $d$ và $b$ bù với góc nhọn $60^\\circ$ nên bằng $180^\\circ - 60^\\circ = 120^\\circ$.',
            practiceItems: [
              {
                id: 'g7-toan-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $Ax \\parallel By$, đường thẳng $c$ cắt $Ax$ tại $A$ và $By$ tại $B$ có hai góc trong cùng phía là $\\widehat{xAB}$ và $\\widehat{ABy}$. Gọi $Am, Bn$ là tia phân giác của hai góc đó, cắt nhau tại $I$. Tính $\\widehat{AIB}$ (độ).',
                hintMd: '$\\widehat{mAB} + \\widehat{ABn} = \\frac{1}{2}(\\widehat{xAB} + \\widehat{ABy}) = 90^\\circ$.',
                expectedAnswer: '90',
                solutionMd: 'Vì $Ax \\parallel By$ nên $\\widehat{xAB} + \\widehat{ABy} = 180^\\circ \\Rightarrow \\widehat{mAB} + \\widehat{ABn} = 90^\\circ \\Rightarrow \\widehat{AIB} = 180^\\circ - 90^\\circ = 90^\\circ$.',
              },
              {
                id: 'g7-toan-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $a \\parallel b$ và $b \\parallel c$. Biết đường thẳng $d \\perp a$. Hỏi góc tạo bởi $d$ và $c$ bằng bao nhiêu độ?',
                hintMd: '$a \\parallel b$ và $b \\parallel c \\Rightarrow a \\parallel c$; mà $d \\perp a$ nên $d \\perp c$.',
                expectedAnswer: '90',
                solutionMd: 'Vì $a \\parallel c$ và $d \\perp a$ nên $d \\perp c$, vậy góc giữa $d$ và $c$ bằng $90^\\circ$.',
              },
            ],
          },
          {
            id: 'g7-toan-c3-l2-d3',
            typeName: 'Dạng 3: Bài toán đường gấp khúc – Kẻ tia song song phụ (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Qua đỉnh gấp khúc $O$, kẻ tia phụ $Oz \\parallel Ax$ (suy ra $Oz \\parallel By$ vì $Ax \\parallel By$).',
              'Tách $\\widehat{AOB} = \\widehat{AOz} + \\widehat{zOB}$ và tính từng phần nhờ góc so le trong hoặc trong cùng phía.',
            ],
            examplePromptMd: 'Cho $Ax \\parallel By$, điểm $O$ nằm giữa hai đường thẳng sao cho $\\widehat{xAO} = 35^\\circ$ và $\\widehat{yBO} = 45^\\circ$ (tia $Ax, By$ cùng phía đối với $AB$). Tính $\\widehat{AOB}$.',
            exampleSolutionMd:
              'Qua $O$ kẻ tia $Oz \\parallel Ax$ (cùng chiều $Ax$), suy ra $Oz \\parallel By$. Ta có $\\widehat{AOz} = \\widehat{xAO} = 35^\\circ$ và $\\widehat{zOB} = \\widehat{yBO} = 45^\\circ$ (so le trong). Vậy $\\widehat{AOB} = 35^\\circ + 45^\\circ = 80^\\circ$.',
            practiceItems: [
              {
                id: 'g7-toan-c3-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho $Ax \\parallel By$, điểm $M$ nằm trong khoảng giữa tạo góc so le $\\widehat{xAM} = 42^\\circ$ và $\\widehat{yBM} = 53^\\circ$ (hình chữ M). Tính $\\widehat{AMB}$ (độ).',
                hintMd: 'Kẻ tia $Mz \\parallel Ax$ nằm giữa $MA, MB$: $\\widehat{AMB} = 42^\\circ + 53^\\circ$.',
                expectedAnswer: '95',
                solutionMd: 'Kẻ $Mz \\parallel Ax \\parallel By$ ta có $\\widehat{AMz} = 42^\\circ$, $\\widehat{zMB} = 53^\\circ$ (so le trong) $\\Rightarrow \\widehat{AMB} = 42^\\circ + 53^\\circ = 95^\\circ$.',
              },
              {
                id: 'g7-toan-c3-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $Ax \\parallel By$, điểm $O$ nằm giữa hai đường thẳng sao cho $\\widehat{xAO} = 130^\\circ$ và $\\widehat{yBO} = 140^\\circ$ (hình chữ C mở). Tính $\\widehat{AOB}$ (độ).',
                hintMd: 'Kẻ $Oz \\parallel Ax$ cùng chiều với $Ax, By$ → dùng cặp góc trong cùng phía: $(180^\\circ - 130^\\circ) + (180^\\circ - 140^\\circ)$.',
                expectedAnswer: '90',
                solutionMd: 'Kẻ $Oz \\parallel Ax \\parallel By$: $\\widehat{AOz} = 180^\\circ - 130^\\circ = 50^\\circ$; $\\widehat{zOB} = 180^\\circ - 140^\\circ = 40^\\circ \\Rightarrow \\widehat{AOB} = 50^\\circ + 40^\\circ = 90^\\circ$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Kẻ hình phụ 7',
          title: 'Gặp đường gấp khúc chữ M/C giữa 2 đường song song → Kẻ ngay tia phụ song song qua đỉnh gãy!',
          standardTime: '4 phút',
          proTime: '20 giây',
          standardMd: 'Kéo dài đoạn thẳng cắt sang đường đối diện làm rối hình.',
          proMd: 'Kẻ 1 tia phụ $Oz \\parallel Ax$ qua đỉnh gãy $O$: góc cần tìm tách ngay thành tổng 2 góc so le trong (chữ M) hoặc 2 góc bù (chữ C)!',
          traps: ['Quên giải thích $Oz \\parallel By$ (phải nêu vì $Oz \\parallel Ax$ và $Ax \\parallel By$).'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c3-l2-q1',
            questionMd: 'Theo Tiên đề Euclid, qua điểm $M$ nằm ngoài đường thẳng $a$, có bao nhiêu đường thẳng song song với $a$?',
            options: ['Vô số', '2', 'Chỉ có 1', '0'],
            correctIdx: 2,
            explainMd: 'Tiên đề Euclid khẳng định chỉ có **duy nhất 1** đường thẳng song song với $a$ đi qua $M$.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c4',
    grade: 7,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 4,
    titleKntt: 'Tam giác bằng nhau',
    titleCtst: 'Tam giác (HK2 CTST)',
    ctstRef: 'Chương 8 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Tổng ba góc trong tam giác & Ba trường hợp bằng nhau (c.c.c, c.g.c, g.c.g)',
        titleCtst: 'Tổng các góc của tam giác & Các trường hợp bằng nhau của tam giác',
        estimatedMinutes: 4,
        summaryBullets: [
          'Tổng 3 góc trong một tam giác bằng $180^\\circ$; **góc ngoài** của tam giác bằng tổng hai góc trong không kề với nó.',
          '3 trường hợp bằng nhau của tam giác thường: **c.c.c**, **c.g.c** (góc xen giữa hai cạnh!), **g.c.g** (cạnh xen giữa hai góc!).',
          'Với tam giác vuông có thêm trường hợp đặc biệt: **cạnh huyền – góc nhọn** và **cạnh huyền – cạnh góc vuông**.',
        ],
        formulas: [
          { label: 'Tổng 3 góc tam giác', latex: '$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$', note: 'Góc ngoài tại C: C_ngoài = Â + B̂' },
          { label: 'Kí hiệu bằng nhau', latex: '$\\triangle ABC = \\triangle DEF \\Rightarrow AB=DE,\\; \\widehat{A}=\\widehat{D},\\dots$', note: 'Bắt buộc ghi ĐÚNG thứ tự đỉnh tương ứng!' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c4-l1-d1',
            typeName: 'Dạng 1: Tính góc tam giác & góc ngoài tam giác',
            level: 'THONG_HIEU',
            methodSteps: [
              'Áp dụng $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$ (hoặc tam giác vuông: tổng hai góc nhọn $= 90^\\circ$).',
              'Dùng định lí góc ngoài để tính nhanh mà không cần qua góc trong kề bù.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ có $\\widehat{A} = 55^\\circ,\\; \\widehat{B} = 65^\\circ$. Tính $\\widehat{C}$ và góc ngoài tại đỉnh $C$.',
            exampleSolutionMd:
              '$\\widehat{C} = 180^\\circ - (55^\\circ + 65^\\circ) = 60^\\circ$. Góc ngoài tại đỉnh $C$ bằng $\\widehat{A} + \\widehat{B} = 55^\\circ + 65^\\circ = 120^\\circ$.',
            practiceItems: [
              {
                id: 'g7-toan-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ vuông tại $A$ có $\\widehat{B} = 37^\\circ$. Tính $\\widehat{C}$ (độ).',
                hintMd: 'Trong tam giác vuông, hai góc nhọn phụ nhau: $\\widehat{B} + \\widehat{C} = 90^\\circ$.',
                expectedAnswer: '53',
                solutionMd: '$\\widehat{C} = 90^\\circ - 37^\\circ = 53^\\circ$.',
              },
              {
                id: 'g7-toan-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ biết $\\widehat{A} : \\widehat{B} : \\widehat{C} = 2 : 3 : 4$. Tính số đo góc lớn nhất (độ).',
                hintMd: '$2k + 3k + 4k = 180^\\circ \\Rightarrow k = 20^\\circ$.',
                expectedAnswer: '80',
                solutionMd: '$9k = 180^\\circ \\Rightarrow k = 20^\\circ \\Rightarrow \\widehat{C} = 4 \\cdot 20^\\circ = 80^\\circ$.',
              },
            ],
          },
          {
            id: 'g7-toan-c4-l1-d2',
            typeName: 'Dạng 2: Chứng minh hai tam giác bằng nhau (c.c.c, c.g.c, g.c.g)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đánh dấu các cạnh/góc bằng nhau từ giả thiết, tìm yếu tố chung (cạnh chung, góc chung, góc đối đỉnh, góc so le trong).',
              'Trình bày đủ 3 yếu tố theo đúng thứ tự đỉnh tương ứng rồi suy ra cặp cạnh hoặc cặp góc tương ứng bằng nhau.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ có $AB = AC$, $M$ là trung điểm $BC$. Chứng minh $\\triangle ABM = \\triangle ACM$ và $AM \\perp BC$.',
            exampleSolutionMd:
              'Xét $\\triangle ABM$ và $\\triangle ACM$ có: $AB = AC$ (gt), $BM = CM$ ($M$ là trung điểm), $AM$ chung $\\Rightarrow \\triangle ABM = \\triangle ACM$ (c.c.c). Suy ra $\\widehat{AMB} = \\widehat{AMC}$; mà hai góc kề bù nên $\\widehat{AMB} = 90^\\circ \\Rightarrow AM \\perp BC$.',
            practiceItems: [
              {
                id: 'g7-toan-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\triangle ABC = \\triangle DEF$ biết $AB = 5\\text{ cm},\\; BC = 7\\text{ cm},\\; DF = 6\\text{ cm}$. Tính chu vi $\\triangle DEF$ (cm).',
                hintMd: 'Suy ra $DE = AB = 5,\\; EF = BC = 7$.',
                expectedAnswer: '18',
                solutionMd: 'Chu vi $\\triangle DEF = DE + EF + DF = 5 + 7 + 6 = 18\\text{ cm}$.',
              },
              {
                id: 'g7-toan-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai đoạn thẳng $AB$ và $CD$ cắt nhau tại trung điểm $O$ của mỗi đoạn. Chứng minh $AC \\parallel BD$. Nêu trường hợp bằng nhau dùng cho $\\triangle OAC$ và $\\triangle OBD$.',
                hintMd: 'Có $OA = OB,\\; OC = OD$ và $\\widehat{AOC} = \\widehat{BOD}$ (đối đỉnh).',
                expectedAnswer: 'c.g.c',
                solutionMd: '$\\triangle OAC = \\triangle OBD$ (c.g.c) $\\Rightarrow \\widehat{OAC} = \\widehat{OBD}$ (hai góc so le trong bằng nhau) $\\Rightarrow AC \\parallel BD$.',
              },
            ],
          },
          {
            id: 'g7-toan-c4-l1-d3',
            typeName: 'Dạng 3: Dùng tam giác bằng nhau chứng minh 3 điểm thẳng hàng / phân giác (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Ghép nối 2 cặp tam giác bằng nhau liên tiếp (chứng minh cặp phụ trước để tạo dữ kiện cho cặp chính).',
              'Để chứng minh $E, M, F$ thẳng hàng: chứng minh $\\widehat{EMA} + \\widehat{AMF} = 180^\\circ$ hoặc $\\widehat{EMB} = \\widehat{FMC}$ (đối đỉnh).',
            ],
            examplePromptMd: 'Cho $\\widehat{xOy}$, lấy $OA = OB$ trên $Ox, Oy$; lấy $OC = OD$ ($OC > OA$) trên $Ox, Oy$. Gọi $I$ là giao điểm của $AD$ và $BC$. Chứng minh $OI$ là tia phân giác $\\widehat{xOy}$.',
            exampleSolutionMd:
              'Bước 1: $\\triangle OAD = \\triangle OBC$ (c.g.c: $OA=OB$, $\\widehat{O}$ chung, $OD=OC$) $\\Rightarrow \\widehat{ODA} = \\widehat{OCB}$ và $AD = BC$.\nBước 2: Xét $\\triangle IAC$ và $\\triangle IBD$ có $AC=BD$, $\\widehat{ICA} = \\widehat{IDB}$, $\\widehat{IAC} = \\widehat{IBD}$ (kề bù với 2 góc bằng nhau) $\\Rightarrow \\triangle IAC = \\triangle IBD$ (g.c.g) $\\Rightarrow IC = ID$.\nBước 3: $\\triangle OIC = \\triangle OID$ (c.c.c) $\\Rightarrow \\widehat{COI} = \\widehat{DOI}$, nên $OI$ là tia phân giác.',
            practiceItems: [
              {
                id: 'g7-toan-c4-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ có $M$ là trung điểm $BC$. Trên tia đối tia $MA$ lấy $D$ sao cho $MD = MA$. Biết $\\widehat{ABC} = 50^\\circ,\\; \\widehat{ACB} = 70^\\circ$, tính $\\widehat{ACD}$ (độ).',
                hintMd: '$\\triangle MAB = \\triangle MDC$ (c.g.c) $\\Rightarrow \\widehat{MCD} = \\widehat{MBA} = 50^\\circ$. Cộng với $\\widehat{ACB}$.',
                expectedAnswer: '120',
                solutionMd: '$\\triangle MAB = \\triangle MDC$ (c.g.c) $\\Rightarrow \\widehat{BCD} = \\widehat{ABC} = 50^\\circ$. Vậy $\\widehat{ACD} = \\widehat{ACB} + \\widehat{BCD} = 70^\\circ + 50^\\circ = 120^\\circ$.',
              },
              {
                id: 'g7-toan-c4-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ nhọn. Vẽ ra phía ngoài các tam giác vuông cân tại $A$ là $\\triangle ABD$ và $\\triangle ACE$. Chứng minh $BE = CD$ bằng cách chọn đúng cặp tam giác bằng nhau.',
                hintMd: 'Xét $\\triangle ABE$ và $\\triangle ADC$: có $AB=AD$, $AE=AC$, và $\\widehat{BAE} = \\widehat{DAC} = \\widehat{BAC} + 90^\\circ$.',
                solutionMd: 'Ta có $\\widehat{BAE} = \\widehat{BAC} + 90^\\circ = \\widehat{DAC}$. Kết hợp $AB = AD,\\; AE = AC$ suy ra $\\triangle ABE = \\triangle ADC$ (c.g.c) $\\Rightarrow BE = CD$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Hình 7',
          title: 'KHÔNG có trường hợp `c.c.g` (góc không xen giữa)!',
          standardTime: 'Mất sạch điểm hình',
          proTime: 'Chuẩn tuyệt đối',
          standardMd: 'Thấy 2 cạnh bằng nhau và 1 góc bất kì bằng nhau liền ghi `(c.g.c)` → sai hoàn toàn!',
          proMd: 'Kiểm tra nhanh chữ cái: nếu dùng $AB, AC$ thì góc xen giữa BẮT BUỘC là đỉnh lặp lại $\\widehat{A}$!',
          traps: [
            'Ghi sai thứ tự đỉnh tương ứng khi viết $\\triangle ABC = \\triangle DEF$.',
            'Nhầm trường hợp cạnh – cạnh – góc (c.c.g) không tồn tại cho tam giác thường.',
          ],
        },
        quickChecks: [
          {
            id: 'g7-toan-c4-l1-q1',
            questionMd: 'Để $\\triangle ABC = \\triangle MNP$ theo trường hợp (c.g.c) khi đã có $AB = MN$ và $BC = NP$, cần thêm điều kiện:',
            options: ['$\\widehat{A} = \\widehat{M}$', '$\\widehat{B} = \\widehat{N}$', '$\\widehat{C} = \\widehat{P}$', '$AC = MP$'],
            correctIdx: 1,
            explainMd: 'Góc xen giữa hai cạnh $AB, BC$ là $\\widehat{B}$; giữa $MN, NP$ là $\\widehat{N}$.',
          },
        ],
      },
      {
        id: 'g7-toan-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Tam giác cân & Đường trung trực của một đoạn thẳng',
        titleCtst: 'Tam giác cân & Tính chất đường trung trực',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Tam giác cân** tại $A$ có 2 cạnh bên $AB = AC$ và 2 góc ở đáy $\\widehat{B} = \\widehat{C}$. Ngược lại, tam giác có 2 góc bằng nhau là tam giác cân.',
          '**Tam giác đều** có 3 cạnh bằng nhau và 3 góc đều bằng $60^\\circ$ (tam giác cân có 1 góc $60^\\circ$ là tam giác đều).',
          '**Đường trung trực** của đoạn thẳng $AB$ vuông góc với $AB$ tại trung điểm; mọi điểm nằm trên đường trung trực đều **cách đều** hai mút $A, B$ ($MA = MB$).',
        ],
        formulas: [
          { label: 'Góc ở tam giác cân tại A', latex: '$\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - \\widehat{A}}{2}$', note: 'Biết 1 góc suy ra ngay 2 góc còn lại!' },
          { label: 'Đường trung trực d của AB', latex: '$M \\in d \\Leftrightarrow MA = MB$', note: 'Chứng minh trung trực: chỉ cần 2 điểm cùng cách đều A và B!' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c4-l2-d1',
            typeName: 'Dạng 1: Tính góc tam giác cân & tam giác vuông cân',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định rõ đỉnh cân của tam giác để biết cặp góc đáy bằng nhau.',
              'Nếu bài không nói rõ góc cho là góc ở đỉnh hay ở đáy thì phải xét 2 trường hợp.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ cân tại $A$ có $\\widehat{A} = 40^\\circ$. Tính $\\widehat{B}$ và $\\widehat{C}$.',
            exampleSolutionMd:
              '$\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ$.',
            practiceItems: [
              {
                id: 'g7-toan-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ cân tại $A$ có góc ở đáy $\\widehat{B} = 65^\\circ$. Tính góc ở đỉnh $\\widehat{A}$ (độ).',
                hintMd: '$\\widehat{A} = 180^\\circ - 2\\widehat{B}$.',
                expectedAnswer: '50',
                solutionMd: '$\\widehat{C} = \\widehat{B} = 65^\\circ \\Rightarrow \\widehat{A} = 180^\\circ - 2 \\cdot 65^\\circ = 50^\\circ$.',
              },
              {
                id: 'g7-toan-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\triangle ABC$ cân tại $A$ có $\\widehat{A} = 100^\\circ$. Trên cạnh $BC$ lấy $D$ sao cho $BD = BA$. Tính $\\widehat{ADC}$ (độ).',
                hintMd: 'Tính $\\widehat{B} = 40^\\circ$. Vì $\\triangle BAD$ cân tại $B$ nên $\\widehat{BDA} = 70^\\circ$, rồi lấy góc kề bù.',
                expectedAnswer: '110',
                solutionMd: '$\\widehat{B} = \\frac{180^\\circ - 100^\\circ}{2} = 40^\\circ$. Trong $\\triangle BAD$ cân tại $B$: $\\widehat{BDA} = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ \\Rightarrow \\widehat{ADC} = 180^\\circ - 70^\\circ = 110^\\circ$.',
              },
            ],
          },
          {
            id: 'g7-toan-c4-l2-d2',
            typeName: 'Dạng 2: Vận dụng tính chất đường trung trực để tính chu vi & chứng minh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Mọi điểm $M$ thuộc trung trực của $BC$ cho ta ngay $MB = MC$ (tạo ra $\\triangle MBC$ cân tại $M$).',
              'Để chứng minh đường thẳng $PQ$ là trung trực của $AB$, chỉ cần chứng minh $PA = PB$ và $QA = QB$.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ có $AB = 5\\text{ cm},\\; AC = 9\\text{ cm}$. Đường trung trực của $BC$ cắt $AC$ tại $M$. Tính chu vi $\\triangle ABM$.',
            exampleSolutionMd:
              'Vì $M$ thuộc trung trực $BC$ nên $MB = MC$. Do đó chu vi $\\triangle ABM = AB + AM + MB = AB + AM + MC = AB + AC = 5 + 9 = 14\\text{ cm}$.',
            practiceItems: [
              {
                id: 'g7-toan-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\triangle ABC$ có $AB = 6\\text{ cm},\\; AC = 10\\text{ cm}$. Đường trung trực của $BC$ cắt cạnh $AC$ tại $D$. Tính chu vi $\\triangle ABD$ (cm).',
                hintMd: 'Dùng $DB = DC$ để chuyển $AD + DB = AC$.',
                expectedAnswer: '16',
                solutionMd: 'Vì $D$ thuộc trung trực $BC$ nên $DB = DC$. Chu vi $\\triangle ABD = AB + AD + DB = AB + AC = 6 + 10 = 16\\text{ cm}$.',
              },
              {
                id: 'g7-toan-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ có $\\widehat{B} = 70^\\circ,\\; \\widehat{C} = 30^\\circ$. Đường trung trực của $BC$ cắt $AC$ tại $M$. Tính $\\widehat{ABM}$ (độ).',
                hintMd: '$M$ thuộc trung trực $BC$ nên $\\triangle MBC$ cân tại $M \\Rightarrow \\widehat{MBC} = \\widehat{C} = 30^\\circ$.',
                expectedAnswer: '40',
                solutionMd: 'Ta có $MB = MC \\Rightarrow \\widehat{MBC} = \\widehat{C} = 30^\\circ$. Vậy $\\widehat{ABM} = \\widehat{ABC} - \\widehat{MBC} = 70^\\circ - 30^\\circ = 40^\\circ$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Trung trực 7',
          title: 'Chứng minh đường trung trực siêu nhanh bằng "2 điểm cách đều"',
          standardTime: '5 phút (chứng minh 2 cặp tam giác)',
          proTime: '20 giây',
          standardMd: 'Đi chứng minh vuông góc VÀ đi qua trung điểm rất dài.',
          proMd: 'Chỉ cần chỉ ra $PA = PB$ và $QA = QB \\Rightarrow PQ$ chính là đường trung trực của $AB$!',
          traps: ['Quên trường hợp góc tù trong tam giác cân: góc tù CHẮC CHẮN là góc ở đỉnh (không thể là góc ở đáy!).'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c4-l2-q1',
            questionMd: 'Tam giác cân có một góc bằng $110^\\circ$ thì mỗi góc ở đáy bằng:',
            options: ['$110^\\circ$', '$70^\\circ$', '$35^\\circ$', '$55^\\circ$'],
            correctIdx: 2,
            explainMd: 'Góc tù $110^\\circ$ bắt buộc là góc ở đỉnh, nên mỗi góc đáy $= (180^\\circ - 110^\\circ)/2 = 35^\\circ$.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c5',
    grade: 7,
    semester: 1,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 5,
    titleKntt: 'Thu thập và biểu diễn dữ liệu',
    titleCtst: 'Một số yếu tố thống kê',
    ctstRef: 'Chương 5 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Thu thập, phân loại dữ liệu & Biểu đồ hình quạt tròn',
        titleCtst: 'Thu thập dữ liệu & Biểu đồ hình quạt tròn',
        estimatedMinutes: 3,
        summaryBullets: [
          'Dữ liệu gồm **dữ liệu là số** (số liệu) và **dữ liệu không là số** (có thể sắp thứ tự hoặc không); tính đại diện của mẫu thống kê rất quan trọng.',
          '**Biểu đồ hình quạt tròn** biểu diễn tỉ lệ phần trăm các thành phần trong tổng thể ($100\\%$ tương ứng cả hình tròn $360^\\circ$).',
          'Mỗi $1\\%$ ứng với góc ở tâm $3{,}6^\\circ$; giá trị thành phần $= \\text{Tổng} \\times \\text{Tỉ lệ \\%}$.',
        ],
        formulas: [
          { label: 'Góc ở tâm hình quạt', latex: '$\\alpha = \\frac{p}{100} \\cdot 360^\\circ = 3{,}6^\\circ \\cdot p$', note: 'p là tỉ lệ phần trăm (%)' },
          { label: 'Giá trị thành phần', latex: '$n_i = N \\cdot \\frac{p_i}{100}$', note: 'N là tổng số đối tượng khảo sát' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c5-l1-d1',
            typeName: 'Dạng 1: Đọc biểu đồ hình quạt tròn & Tính số liệu thành phần',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra tổng các tỉ lệ phần trăm trên biểu đồ phải đúng $100\\%$ (tìm phần bị thiếu nếu có).',
              'Nhân tổng số lượng $N$ với tỉ lệ phần trăm để ra số lượng từng nhóm.',
            ],
            examplePromptMd: 'Khảo sát $200$ học sinh lớp 7 về môn thể thao yêu thích: Bóng đá $45\\%$, Cầu lông $30\\%$, Bơi lội $15\\%$, còn lại là Bóng rổ. Tính số học sinh thích Bóng rổ.',
            exampleSolutionMd:
              'Tỉ lệ thích Bóng rổ là $100\\% - (45\\% + 30\\% + 15\\%) = 10\\%$. Số học sinh thích Bóng rổ: $200 \\cdot 10\\% = 20$ (học sinh).',
            practiceItems: [
              {
                id: 'g7-toan-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một trường có $600$ học sinh khối 7. Biểu đồ quạt tròn cho thấy tỉ lệ học sinh xếp loại Tốt là $35\\%$. Có bao nhiêu học sinh xếp loại Tốt?',
                hintMd: 'Tính $600 \\cdot 35\\%$.',
                expectedAnswer: '210',
                solutionMd: 'Số học sinh xếp loại Tốt là $600 \\cdot \\frac{35}{100} = 210$ (học sinh).',
              },
              {
                id: 'g7-toan-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Biết trên biểu đồ quạt tròn, nhóm học sinh đi xe đạp chiếm $25\\%$ tương ứng với $45$ bạn. Tính tổng số học sinh được khảo sát.',
                hintMd: 'Lấy $45 : 25\\% = 45 \\cdot 4$.',
                expectedAnswer: '180',
                solutionMd: 'Tổng số học sinh là $45 : \\frac{25}{100} = 180$ (học sinh).',
              },
            ],
          },
          {
            id: 'g7-toan-c5-l1-d2',
            typeName: 'Dạng 2: Đổi giữa góc ở tâm ($^\\circ$) và tỉ lệ phần trăm ($\\%$)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi từ $\\%$ sang độ: nhân với $3{,}6^\\circ$.',
              'Đổi từ độ sang $\\%$: chia cho $3{,}6^\\circ$ (hoặc lấy $\\frac{\\alpha}{360^\\circ} \\cdot 100\\%$).',
            ],
            examplePromptMd: 'Trên biểu đồ hình quạt tròn, hình quạt biểu diễn tỉ lệ học sinh giỏi Toán có góc ở tâm là $72^\\circ$. Hỏi nhóm này chiếm bao nhiêu phần trăm?',
            exampleSolutionMd:
              'Tỉ lệ phần trăm: $\\frac{72^\\circ}{360^\\circ} \\cdot 100\\% = 20\\%$.',
            practiceItems: [
              {
                id: 'g7-toan-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một thành phần chiếm $15\\%$ trên biểu đồ hình quạt tròn sẽ có góc ở tâm bằng bao nhiêu độ?',
                hintMd: 'Tính $15 \\cdot 3{,}6^\\circ$.',
                expectedAnswer: '54',
                solutionMd: 'Góc ở tâm $\\alpha = 15 \\cdot 3{,}6^\\circ = 54^\\circ$.',
              },
              {
                id: 'g7-toan-c5-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Biểu đồ quạt tròn khảo sát $360$ người cho thấy nhóm chọn phương án A có góc ở tâm $126^\\circ$, nhóm B chiếm $20\\%$. Nhóm A nhiều hơn nhóm B bao nhiêu người?',
                hintMd: 'Vì tổng là $360$ người nên $1^\\circ$ ứng với đúng $1$ người! Nhóm B ứng với $20\\% \\cdot 360 = 72$ người.',
                expectedAnswer: '54',
                solutionMd: 'Số người chọn A là $360 \\cdot \\frac{126}{360} = 126$ người. Số người chọn B là $360 \\cdot 20\\% = 72$ người. Chênh lệch: $126 - 72 = 54$ người.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thống kê 7',
          title: 'Nhớ nhanh mốc vàng: $25\\% = 90^\\circ$, $10\\% = 36^\\circ$, $5\\% = 18^\\circ$',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Nhân chia $\\frac{p \\cdot 360}{100}$ nhiều bước.',
          proMd: 'Cứ $10\\%$ là $36^\\circ$ → $15\\% = 36^\\circ + 18^\\circ = 54^\\circ$, $35\\% = 90^\\circ + 36^\\circ = 126^\\circ$!',
          traps: ['Kết luận mẫu khảo sát đại diện cho cả trường khi chỉ hỏi 10 bạn ở câu lạc bộ bóng đá (thiếu tính đại diện!).'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c5-l1-q1',
            questionMd: 'Hình quạt có góc ở tâm $90^\\circ$ biểu diễn tỉ lệ:',
            options: ['$20\\%$', '$25\\%$', '$30\\%$', '$90\\%$'],
            correctIdx: 1,
            explainMd: '$\\frac{90^\\circ}{360^\\circ} \\cdot 100\\% = 25\\%$.',
          },
        ],
      },
      {
        id: 'g7-toan-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Biểu đồ đoạn thẳng & Phân tích xu thế dữ liệu',
        titleCtst: 'Biểu đồ đoạn thẳng',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Biểu đồ đoạn thẳng** dùng để biểu diễn sự thay đổi của một đại lượng **theo thời gian** (trục ngang ghi thời gian, trục đứng ghi giá trị).',
          'Đoạn thẳng đi lên biểu thị xu thế tăng, đi xuống biểu thị xu thế giảm, càng dốc tốc độ thay đổi càng nhanh.',
          'Tỉ số phần trăm tăng/giảm từ $A$ sang $B$: $\\frac{|B - A|}{A} \\cdot 100\\%$.',
        ],
        formulas: [
          { label: 'Phần trăm thay đổi', latex: '$\\Delta\\% = \\frac{|\\text{Mới} - \\text{Cũ}|}{\\text{Cũ}} \\cdot 100\\%$', note: 'Mẫu số LUÔN là giá trị mốc so sánh ("so với...")' },
          { label: 'Trung bình cộng', latex: '$\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}$', note: 'Tính sản lượng / nhiệt độ trung bình' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c5-l2-d1',
            typeName: 'Dạng 1: Đọc biểu đồ đoạn thẳng & Tính trung bình, chênh lệch',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc đúng tọa độ từng điểm mốc trên trục thời gian và trục giá trị.',
              'Tính tổng, trung bình cộng hoặc hiệu giữa giá trị lớn nhất và nhỏ nhất.',
            ],
            examplePromptMd: 'Nhiệt độ TP.HCM lúc 6h, 9h, 12h, 15h, 18h lần lượt là $26^\\circ\\text{C},\\; 30^\\circ\\text{C},\\; 35^\\circ\\text{C},\\; 33^\\circ\\text{C},\\; 28^\\circ\\text{C}$. Tìm biên độ nhiệt trong ngày và khoảng thời gian nhiệt độ tăng mạnh nhất.',
            exampleSolutionMd:
              'Biên độ nhiệt: $35 - 26 = 9^\\circ\\text{C}$. Nhiệt độ tăng mạnh nhất từ 9h đến 12h (tăng $35 - 30 = 5^\\circ\\text{C}$).',
            practiceItems: [
              {
                id: 'g7-toan-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Doanh thu 4 quý của một cửa hàng lần lượt là $120,\\; 150,\\; 140,\\; 190$ triệu đồng. Tính doanh thu trung bình mỗi quý (triệu đồng).',
                hintMd: 'Cộng 4 số rồi chia cho $4$.',
                expectedAnswer: '150',
                solutionMd: '$\\frac{120 + 150 + 140 + 190}{4} = \\frac{600}{4} = 150$ triệu đồng.',
              },
              {
                id: 'g7-toan-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Từ dữ liệu doanh thu 4 quý ($120, 150, 140, 190$ triệu đồng), quý IV tăng bao nhiêu triệu đồng so với quý III?',
                hintMd: 'Lấy $190 - 140$.',
                expectedAnswer: '50',
                solutionMd: '$190 - 140 = 50$ triệu đồng.',
              },
            ],
          },
          {
            id: 'g7-toan-c5-l2-d2',
            typeName: 'Dạng 2: Tính tỉ số phần trăm tăng trưởng & Phân tích xu thế',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định rõ đại lượng mốc đứng sau chữ "so với..." để đặt làm mẫu số.',
              'Tính $\\frac{\\text{Chênh lệch}}{\\text{Giá trị mốc}} \\cdot 100\\%$.',
            ],
            examplePromptMd: 'Số lượt khách tham quan bảo tàng tháng 6 là $4000$ lượt, tháng 7 là $5000$ lượt. Hỏi tháng 7 tăng bao nhiêu phần trăm so với tháng 6?',
            exampleSolutionMd:
              'Tỉ lệ tăng: $\\frac{5000 - 4000}{4000} \\cdot 100\\% = 25\\%$.',
            practiceItems: [
              {
                id: 'g7-toan-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lượng sách bán ra tháng 8 là $250$ cuốn, tháng 9 là $300$ cuốn. Tháng 9 tăng bao nhiêu phần trăm so với tháng 8?',
                hintMd: '$\\frac{300 - 250}{250} \\cdot 100\\%$.',
                expectedAnswer: '20',
                solutionMd: '$\\frac{50}{250} \\cdot 100\\% = 20\\%$.',
              },
              {
                id: 'g7-toan-c5-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Sản lượng điện tiêu thụ tháng 4 là $400\\text{ kWh}$, tháng 5 tăng $15\\%$ so với tháng 4, tháng 6 giảm $10\\%$ so với tháng 5. Tính sản lượng tháng 6 (kWh).',
                hintMd: 'Tháng 5: $400 \\cdot 1{,}15 = 460$; tháng 6: $460 \\cdot 0{,}9$.',
                expectedAnswer: '414',
                solutionMd: 'Tháng 5: $400 \\cdot 1{,}15 = 460\\text{ kWh}$. Tháng 6: $460 \\cdot (1 - 0{,}1) = 414\\text{ kWh}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Phần trăm 7',
          title: 'Tăng $10\\%$ rồi giảm $10\\%$ KHÔNG quay về số cũ!',
          standardTime: 'Dễ chọn nhầm',
          proTime: '5 giây',
          standardMd: 'Tưởng $+10\\% - 10\\% = 0\\%$ nên giữ nguyên giá trị ban đầu.',
          proMd: 'Nhân liên tiếp hệ số: $1{,}1 \\times 0{,}9 = 0{,}99$ (giảm đi $1\\%$)! Luôn nhân với $(1 \\pm r)$ theo từng giai đoạn.',
          traps: ['Đặt nhầm mẫu số khi tính phần trăm tăng/giảm (phải chia cho giá trị CŨ đứng sau chữ "so với").'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c5-l2-q1',
            questionMd: 'Loại biểu đồ phù hợp nhất để biểu diễn sự thay đổi nhiệt độ TP.HCM theo các tháng trong năm là:',
            options: ['Biểu đồ hình quạt tròn', 'Biểu đồ đoạn thẳng', 'Biểu đồ tranh', 'Bảng chữ cái'],
            correctIdx: 1,
            explainMd: 'Biểu đồ đoạn thẳng chuyên dùng thể hiện xu thế thay đổi theo thời gian.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 ====================
  {
    id: 'g7-toan-c6',
    grade: 7,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 6,
    titleKntt: 'Tỉ lệ thức và đại lượng tỉ lệ',
    titleCtst: 'Các đại lượng tỉ lệ',
    ctstRef: 'Chương 6 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Tỉ lệ thức & Tính chất của dãy tỉ số bằng nhau',
        titleCtst: 'Tỉ lệ thức – Dãy tỉ số bằng nhau',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Tỉ lệ thức** $\\frac{a}{b} = \\frac{c}{d} \\Leftrightarrow a\\cdot d = b\\cdot c$ (tích trung tỉ bằng tích ngoại tỉ).',
          '**Tính chất dãy tỉ số bằng nhau**: $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{x+y+z}{a+b+c} = \\frac{kx + my}{ka + mb}$ (với các mẫu khác $0$).',
          'Khi có 2 tỉ lệ thức rời nhau chung biến $y$ (như $\\frac{x}{2}=\\frac{y}{3}$ và $\\frac{y}{4}=\\frac{z}{5}$), quy đồng mẫu của $y$ về $\\text{BCNN}(3,4)=12$ để ghép thành 1 dãy!',
        ],
        formulas: [
          { label: 'Nhân chéo tỉ lệ thức', latex: '$\\frac{a}{b} = \\frac{c}{d} \\Leftrightarrow a\\cdot d = b\\cdot c$', note: 'Từ a·d = b·c lập được 4 tỉ lệ thức' },
          { label: 'Dãy tỉ số mở rộng', latex: '$\\frac{x}{a} = \\frac{y}{b} = \\frac{kx + my}{ka + mb}$', note: 'Nhân cả tử và mẫu với hệ số k, m' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c6-l1-d1',
            typeName: 'Dạng 1: Tìm x trong tỉ lệ thức',
            level: 'THONG_HIEU',
            methodSteps: [
              'Áp dụng tích chéo $a\\cdot d = b\\cdot c$.',
              'Giải phương trình bậc nhất hoặc $x^2 = k^2$ tìm $x$.',
            ],
            examplePromptMd: 'Tìm $x$ biết: $\\frac{x - 1}{6} = \\frac{2}{3}$.',
            exampleSolutionMd:
              '$3(x - 1) = 12 \\Rightarrow x - 1 = 4 \\Rightarrow x = 5$.',
            practiceItems: [
              {
                id: 'g7-toan-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm $x$ biết: $\\frac{x + 2}{5} = \\frac{6}{10}$.',
                hintMd: 'Rút gọn $\\frac{6}{10} = \\frac{3}{5}$ để nhìn ra ngay $x + 2 = 3$.',
                expectedAnswer: '1',
                solutionMd: '$\\frac{x+2}{5} = \\frac{3}{5} \\Rightarrow x + 2 = 3 \\Rightarrow x = 1$.',
              },
              {
                id: 'g7-toan-c6-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tìm $x > 0$ biết: $\\frac{x}{4} = \\frac{9}{x}$.',
                hintMd: 'Nhân chéo được $x^2 = 36$.',
                expectedAnswer: '6',
                solutionMd: '$x^2 = 4 \\cdot 9 = 36 \\Rightarrow x = 6$ (vì $x > 0$).',
              },
            ],
          },
          {
            id: 'g7-toan-c6-l1-d2',
            typeName: 'Dạng 2: Tìm x, y, z bằng tính chất dãy tỉ số bằng nhau',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhân cả tử và mẫu mỗi tỉ số với hệ số khớp với giả thiết (ví dụ $2x - y$).',
              'Áp dụng tính chất dãy tỉ số bằng nhau tìm giá trị chung $k$, rồi suy ra $x, y, z$.',
            ],
            examplePromptMd: 'Tìm $x, y$ biết $\\frac{x}{3} = \\frac{y}{5}$ và $2x + y = 33$.',
            exampleSolutionMd:
              '$\\frac{x}{3} = \\frac{2x}{6} = \\frac{y}{5} = \\frac{2x + y}{6 + 5} = \\frac{33}{11} = 3$. Vậy $x = 9,\\; y = 15$.',
            practiceItems: [
              {
                id: 'g7-toan-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x$ biết $\\frac{x}{4} = \\frac{y}{7}$ và $y - x = 15$.',
                hintMd: '$\\frac{y - x}{7 - 4} = \\frac{15}{3} = 5$.',
                expectedAnswer: '20',
                solutionMd: '$\\frac{x}{4} = \\frac{y}{7} = \\frac{y - x}{7 - 4} = \\frac{15}{3} = 5 \\Rightarrow x = 20$.',
              },
              {
                id: 'g7-toan-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $y$ biết $\\frac{x}{2} = \\frac{y}{5} = \\frac{z}{3}$ và $x + 2y - z = 27$.',
                hintMd: 'Viết $\\frac{2y}{10}$, suy ra mẫu tổng là $2 + 10 - 3 = 9$.',
                expectedAnswer: '15',
                solutionMd: '$\\frac{x}{2} = \\frac{2y}{10} = \\frac{z}{3} = \\frac{x + 2y - z}{2 + 10 - 3} = \\frac{27}{9} = 3 \\Rightarrow y = 5 \\cdot 3 = 15$.',
              },
            ],
          },
          {
            id: 'g7-toan-c6-l1-d3',
            typeName: 'Dạng 3: Ghép dãy tỉ số trung gian & Đặt ẩn phụ $k$ với tích $x\\cdot y$ (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Nếu có 2 tỉ lệ thức chung $y$: nhân mẫu để mẫu của $y$ bằng $\\text{BCNN}$.',
              'Nếu giả thiết cho **tích** $x\\cdot y = m$ (KHÔNG ĐƯỢC nhân tử với nhau trong dãy tỉ số!): hãy đặt $\\frac{x}{a} = \\frac{y}{b} = k \\Rightarrow x = ak, y = bk$ rồi thay vào $x\\cdot y = m$!',
            ],
            examplePromptMd: 'Tìm $x, y > 0$ biết $\\frac{x}{3} = \\frac{y}{4}$ và $x\\cdot y = 48$.',
            exampleSolutionMd:
              'Đặt $\\frac{x}{3} = \\frac{y}{4} = k \\Rightarrow x = 3k,\\; y = 4k$. Ta có $3k \\cdot 4k = 48 \\Rightarrow 12k^2 = 48 \\Rightarrow k^2 = 4 \\Rightarrow k = 2$ (vì $x, y > 0$). Vậy $x = 6,\\; y = 8$.',
            practiceItems: [
              {
                id: 'g7-toan-c6-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\frac{x}{2} = \\frac{y}{3}$ và $\\frac{y}{4} = \\frac{z}{5}$ với $x + y + z = 70$. Tìm $z$.',
                hintMd: 'Quy đồng mẫu của $y$ về $12$: $\\frac{x}{8} = \\frac{y}{12} = \\frac{z}{15}$.',
                expectedAnswer: '30',
                solutionMd: '$\\frac{x}{8} = \\frac{y}{12} = \\frac{z}{15} = \\frac{70}{35} = 2 \\Rightarrow z = 15 \\cdot 2 = 30$.',
              },
              {
                id: 'g7-toan-c6-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm $x > 0$ biết $\\frac{x}{2} = \\frac{y}{5}$ và $x\\cdot y = 90$.',
                hintMd: 'Đặt $x = 2k, y = 5k \\Rightarrow 10k^2 = 90 \\Rightarrow k = 3$.',
                expectedAnswer: '6',
                solutionMd: 'Đặt $x = 2k,\\; y = 5k \\Rightarrow 10k^2 = 90 \\Rightarrow k^2 = 9 \\Rightarrow k = 3$ (vì $x > 0$). Vậy $x = 6$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Dãy tỉ số 7',
          title: 'Gặp tích $x\\cdot y$ hay tổng bình phương $x^2 + y^2$ → BẮT BUỘC đặt ẩn phụ $k$!',
          standardTime: 'Sai bẫy 80%',
          proTime: '20 giây',
          standardMd: 'Viết sai $\\frac{x}{3} = \\frac{y}{4} = \\frac{x\\cdot y}{3\\cdot 4}$ (SAI NGHIÊM TRỌNG! Phải bằng $k^2$, không phải $k$).',
          proMd: 'Đặt $x = 3k,\\; y = 4k$ thay thẳng vào $x\\cdot y$ hoặc $x^2 + y^2$ — an toàn tuyệt đối và không bao giờ mất nghiệm âm!',
          traps: ['Áp dụng dãy tỉ số bằng nhau cho phép nhân $x\\cdot y$ mà quên bình phương $k^2$.'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c6-l1-q1',
            questionMd: 'Từ đẳng thức $2\\cdot 9 = 3\\cdot 6$, tỉ lệ thức nào sau đây là ĐÚNG?',
            options: ['$\\frac{2}{9} = \\frac{3}{6}$', '$\\frac{2}{3} = \\frac{6}{9}$', '$\\frac{2}{6} = \\frac{9}{3}$', '$\\frac{3}{2} = \\frac{6}{9}$'],
            correctIdx: 1,
            explainMd: 'Kiểm tra tích chéo: $2\\cdot 9 = 3\\cdot 6 = 18$ chỉ đúng ở $\\frac{2}{3} = \\frac{6}{9}$.',
          },
        ],
      },
      {
        id: 'g7-toan-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Đại lượng tỉ lệ thuận & Đại lượng tỉ lệ nghịch trong thực tế',
        titleCtst: 'Đại lượng tỉ lệ thuận & Đại lượng tỉ lệ nghịch',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Tỉ lệ thuận**: $y = k\\cdot x\\;(k \\neq 0) \\Rightarrow \\frac{y_1}{x_1} = \\frac{y_2}{x_2} = k$ (cùng tăng hoặc cùng giảm cùng số lần).',
          '**Tỉ lệ nghịch**: $y = \\frac{a}{x}\\;(a \\neq 0) \\Rightarrow x_1 y_1 = x_2 y_2 = a$ (đại lượng này tăng bao nhiêu lần thì đại lượng kia giảm bấy nhiêu lần).',
          'Mẹo giải tỉ lệ nghịch 3 đại lượng $ax = by = cz$: chia cả 3 vế cho $\\text{BCNN}(a, b, c)$ để biến về dãy tỉ số bằng nhau cực đẹp.',
        ],
        formulas: [
          { label: 'Tỉ lệ thuận', latex: '$y = kx \\Rightarrow \\frac{x_1}{a_1} = \\frac{x_2}{a_2} = \\frac{x_3}{a_3}$', note: 'Chia thưởng, số cây trồng tỉ lệ với số HS' },
          { label: 'Tỉ lệ nghịch', latex: '$a_1 x_1 = a_2 x_2 = a_3 x_3$', note: 'Cùng quãng đường (v và t) hoặc cùng công việc (số máy và số ngày)' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c6-l2-d1',
            typeName: 'Dạng 1: Xác định hệ số tỉ lệ & Tính giá trị tương ứng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nếu tỉ lệ thuận $y = kx$: tìm $k = y/x$; nếu tỉ lệ nghịch $x\\cdot y = a$: tìm $a = x\\cdot y$.',
              'Thay giá trị mới vào công thức để tính đại lượng còn lại.',
            ],
            examplePromptMd: 'Cho $y$ tỉ lệ nghịch với $x$ biết khi $x = 4$ thì $y = 6$. Tính $y$ khi $x = 8$.',
            exampleSolutionMd:
              'Hệ số tỉ lệ $a = x\\cdot y = 4\\cdot 6 = 24$. Khi $x = 8$ thì $y = \\frac{24}{8} = 3$.',
            practiceItems: [
              {
                id: 'g7-toan-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Biết $y$ tỉ lệ thuận với $x$ và khi $x = 3$ thì $y = -12$. Tính $y$ khi $x = -5$.',
                hintMd: 'Tìm $k = \\frac{-12}{3} = -4$, rồi tính $y = -4 \\cdot (-5)$.',
                expectedAnswer: '20',
                solutionMd: '$k = \\frac{-12}{3} = -4 \\Rightarrow y = -4x$. Khi $x = -5$: $y = (-4)\\cdot(-5) = 20$.',
              },
              {
                id: 'g7-toan-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Biết $10$ công nhân làm xong một công việc trong $12$ ngày. Hỏi $15$ công nhân (cùng năng suất) làm xong công việc đó trong mấy ngày?',
                hintMd: 'Số công nhân và số ngày tỉ lệ nghịch: $10 \\cdot 12 = 15 \\cdot x$.',
                expectedAnswer: '8',
                solutionMd: '$15x = 10 \\cdot 12 = 120 \\Rightarrow x = 8$ (ngày).',
              },
            ],
          },
          {
            id: 'g7-toan-c6-l2-d2',
            typeName: 'Dạng 2: Bài toán chia tỉ lệ thuận thực tế',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gọi các ẩn $x, y, z$ và lập dãy tỉ số thuận $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}$.',
              'Áp dụng tính chất dãy tỉ số bằng nhau với điều kiện tổng hoặc hiệu đề bài cho.',
            ],
            examplePromptMd: 'Ba lớp 7A, 7B, 7C quyên góp tổng cộng $180$ quyển sách tỉ lệ với $4; 5; 6$. Tính số sách lớp 7C quyên góp.',
            exampleSolutionMd:
              '$\\frac{x}{4} = \\frac{y}{5} = \\frac{z}{6} = \\frac{180}{15} = 12$. Vậy lớp 7C góp $z = 6 \\cdot 12 = 72$ quyển.',
            practiceItems: [
              {
                id: 'g7-toan-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ba cạnh của một tam giác tỉ lệ với $3; 4; 5$ và chu vi bằng $60\\text{ cm}$. Tính độ dài cạnh lớn nhất (cm).',
                hintMd: '$\\frac{a}{3} = \\frac{b}{4} = \\frac{c}{5} = \\frac{60}{12} = 5$.',
                expectedAnswer: '25',
                solutionMd: '$\\frac{c}{5} = \\frac{60}{3+4+5} = 5 \\Rightarrow c = 25\\text{ cm}$.',
              },
              {
                id: 'g7-toan-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Số học sinh giỏi của 3 tổ tỉ lệ với $2; 3; 5$, biết tổ 3 nhiều hơn tổ 1 là $9$ học sinh. Tính số học sinh giỏi tổ 2.',
                hintMd: '$\\frac{z - x}{5 - 2} = \\frac{9}{3} = 3$.',
                expectedAnswer: '9',
                solutionMd: '$\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{5} = \\frac{z-x}{5-2} = \\frac{9}{3} = 3 \\Rightarrow y = 3\\cdot 3 = 9$ học sinh.',
              },
            ],
          },
          {
            id: 'g7-toan-c6-l2-d3',
            typeName: 'Dạng 3: Bài toán 3 đội năng suất tỉ lệ nghịch dùng mẹo chia BCNN (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Lập đẳng thức tỉ lệ nghịch $a\\cdot x = b\\cdot y = c\\cdot z$.',
              'Chia cả 3 vế cho $\\text{BCNN}(a, b, c)$ để chuyển về dãy tỉ số bằng nhau nguyên rồi giải.',
            ],
            examplePromptMd: 'Ba đội máy san đất làm 3 khối lượng công việc như nhau lần lượt trong $4, 6, 8$ ngày. Biết đội 1 nhiều hơn đội 2 là $2$ máy. Tính số máy đội 3.',
            exampleSolutionMd:
              'Số máy và số ngày tỉ lệ nghịch: $4x = 6y = 8z$. Chia cả 3 vế cho $\\text{BCNN}(4,6,8) = 24$ ta được $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3} = \\frac{x - y}{6 - 4} = \\frac{2}{2} = 1$. Vậy đội 3 có $z = 3$ máy.',
            practiceItems: [
              {
                id: 'g7-toan-c6-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Ba đội máy cày làm cùng diện tích đất trong $3, 4, 6$ ngày. Tổng số máy của 3 đội là $27$ máy (năng suất như nhau). Tính số máy đội 1.',
                hintMd: 'Chia $3x = 4y = 6z$ cho $12$ được $\\frac{x}{4} = \\frac{y}{3} = \\frac{z}{2} = \\frac{27}{9} = 3$.',
                expectedAnswer: '12',
                solutionMd: '$3x = 4y = 6z \\Rightarrow \\frac{x}{4} = \\frac{y}{3} = \\frac{z}{2} = \\frac{27}{9} = 3 \\Rightarrow x = 12$ máy.',
              },
              {
                id: 'g7-toan-c6-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Ba xe ô tô đi cùng quãng đường AB với vận tốc $40, 50, 60\\text{ km/h}$. Biết tổng thời gian đi của 3 xe là $7{,}4$ giờ. Tính thời gian đi của xe chạy nhanh nhất (giờ).',
                hintMd: '$40t_1 = 50t_2 = 60t_3 \\Leftrightarrow 4t_1 = 5t_2 = 6t_3$; chia cho $60$ được $\\frac{t_1}{15} = \\frac{t_2}{12} = \\frac{t_3}{10}$.',
                expectedAnswer: '2',
                solutionMd: '$\\frac{t_1}{15} = \\frac{t_2}{12} = \\frac{t_3}{10} = \\frac{7{,}4}{37} = 0{,}2 \\Rightarrow t_3 = 10 \\cdot 0{,}2 = 2$ giờ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Tỉ lệ nghịch 7',
          title: 'Biến $4x = 6y = 8z$ thành số nguyên trong 5 giây bằng phép chia cho BCNN = 24',
          standardTime: '3 phút (cộng phân số 1/4 + 1/6 + 1/8)',
          proTime: '15 giây',
          standardMd: 'Viết $\\frac{x}{1/4} = \\frac{y}{1/6} = \\frac{z}{1/8}$ rồi quy đồng phân số ở mẫu rất dễ sai.',
          proMd: 'Chia cả 3 vế cho $\\text{BCNN}(4,6,8) = 24$ → ra ngay $\\frac{x}{6} = \\frac{y}{4} = \\frac{z}{3}$ toàn số nguyên!',
          traps: ['Nhầm lẫn tỉ lệ thuận và tỉ lệ nghịch trong bài toán thời gian – vận tốc hoặc số máy – số ngày.'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c6-l2-q1',
            questionMd: 'Cho $3x = 5y$ ($x, y \\neq 0$). Khi đó $x$ và $y$ tỉ lệ thuận với hai số nào?',
            options: ['$3$ và $5$', '$5$ và $3$', '$3$ và $-5$', '$15$ và $1$'],
            correctIdx: 1,
            explainMd: '$3x = 5y \\Rightarrow \\frac{x}{5} = \\frac{y}{3}$, nên $x, y$ tỉ lệ thuận với $5$ và $3$.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c7',
    grade: 7,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 7,
    titleKntt: 'Biểu thức đại số và đa thức một biến',
    titleCtst: 'Biểu thức đại số',
    ctstRef: 'Chương 7 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đa thức một biến, Bậc, Hệ số & Nghiệm của đa thức',
        titleCtst: 'Đa thức một biến & Nghiệm của đa thức một biến',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Đa thức một biến** thu gọn không còn hai hạng tử nào cùng bậc; **bậc** là số mũ lớn nhất của biến có hệ số khác $0$.',
          '**Hệ số cao nhất** đi kèm lũy thừa bậc cao nhất; **hệ số tự do** là hạng tử bậc $0$ (chính bằng $P(0)$).',
          'Số $a$ là **nghiệm** của đa thức $P(x)$ nếu $P(a) = 0$. Tổng tất cả các hệ số của $P(x)$ bằng $P(1)$.',
        ],
        formulas: [
          { label: 'Nghiệm của đa thức', latex: '$x = a \\text{ là nghiệm của } P(x) \\Leftrightarrow P(a) = 0$', note: 'Đa thức bậc n có tối đa n nghiệm' },
          { label: 'Chứng minh vô nghiệm', latex: '$x^{2k} + c > 0\\;(\\forall x,\\; c > 0)$', note: 'Biểu thức luôn dương ⇒ không có nghiệm!' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c7-l1-d1',
            typeName: 'Dạng 1: Thu gọn, sắp xếp, xác định bậc & hệ số đa thức',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhóm các đơn thức đồng dạng (cùng số mũ của $x$) rồi cộng/trừ hệ số.',
              'Sắp xếp theo lũy thừa giảm dần của $x$, sau đó đọc bậc, hệ số cao nhất và hệ số tự do.',
            ],
            examplePromptMd: 'Thu gọn $P(x) = 3x^3 - 2x + 5x^2 - 3x^3 + 4x - 7$ rồi tìm bậc và hệ số cao nhất.',
            exampleSolutionMd:
              '$P(x) = (3x^3 - 3x^3) + 5x^2 + (-2x + 4x) - 7 = 5x^2 + 2x - 7$. Vậy bậc là $2$, hệ số cao nhất là $5$, hệ số tự do là $-7$.',
            practiceItems: [
              {
                id: 'g7-toan-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm bậc của đa thức $A(x) = 4x^4 - 2x^3 + 7x - 4x^4 + 1$.',
                hintMd: 'Chú ý $4x^4 - 4x^4 = 0$ bị triệt tiêu trước khi xác định bậc!',
                expectedAnswer: '3',
                solutionMd: 'Thu gọn: $A(x) = -2x^3 + 7x + 1$, nên bậc của $A(x)$ là $3$.',
              },
              {
                id: 'g7-toan-c7-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị $P(-2)$ biết $P(x) = 2x^2 - 3x + 1$.',
                hintMd: 'Nhớ $(-2)^2 = 4$ và $-3\\cdot(-2) = +6$.',
                expectedAnswer: '15',
                solutionMd: '$P(-2) = 2(-2)^2 - 3(-2) + 1 = 8 + 6 + 1 = 15$.',
              },
            ],
          },
          {
            id: 'g7-toan-c7-l1-d2',
            typeName: 'Dạng 2: Tìm nghiệm của đa thức một biến',
            level: 'VAN_DUNG',
            methodSteps: [
              'Cho $P(x) = 0$ rồi giải tìm $x$.',
              'Nếu đa thức có dạng tích $A(x)\\cdot B(x) = 0$ thì chia trường hợp $A(x) = 0$ hoặc $B(x) = 0$.',
            ],
            examplePromptMd: 'Tìm nghiệm của đa thức $Q(x) = 2x^2 - 8x$.',
            exampleSolutionMd:
              '$2x^2 - 8x = 0 \\Leftrightarrow 2x(x - 4) = 0 \\Leftrightarrow x = 0$ hoặc $x = 4$.',
            practiceItems: [
              {
                id: 'g7-toan-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm nghiệm của đa thức $M(x) = 3x - 12$.',
                hintMd: 'Giải $3x - 12 = 0$.',
                expectedAnswer: '4',
                solutionMd: '$3x - 12 = 0 \\Rightarrow x = 4$.',
              },
              {
                id: 'g7-toan-c7-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm nghiệm dương của đa thức $N(x) = x^2 - 25$.',
                hintMd: '$x^2 = 25 \\Rightarrow x = 5$ hoặc $x = -5$.',
                expectedAnswer: '5',
                solutionMd: '$x^2 - 25 = 0 \\Rightarrow x = \\pm 5$. Nghiệm dương là $5$.',
              },
            ],
          },
          {
            id: 'g7-toan-c7-l1-d3',
            typeName: 'Dạng 3: Tìm tham số m từ nghiệm & Chứng minh đa thức vô nghiệm (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Nếu $x = a$ là nghiệm của $P(x)$, thay thẳng $x = a$ vào $P(a) = 0$ để tìm tham số $m$.',
              'Để chứng minh vô nghiệm, đánh giá $P(x) \\ge c > 0$ (hoặc $\\le -c < 0$) với mọi $x$.',
            ],
            examplePromptMd: 'Tìm $m$ để đa thức $P(x) = 2x^2 + mx - 6$ nhận $x = 2$ là nghiệm.',
            exampleSolutionMd:
              'Vì $x = 2$ là nghiệm nên $P(2) = 0 \\Leftrightarrow 2\\cdot 2^2 + 2m - 6 = 0 \\Leftrightarrow 2 + 2m = 0 \\Leftrightarrow m = -1$.',
            practiceItems: [
              {
                id: 'g7-toan-c7-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tìm hệ số $a$ để đa thức $f(x) = ax^2 + 3x - 10$ có một nghiệm là $x = -2$.',
                hintMd: 'Thay $x = -2$ vào $f(-2) = 0$: $4a - 6 - 10 = 0$.',
                expectedAnswer: '4',
                solutionMd: '$f(-2) = a(-2)^2 + 3(-2) - 10 = 0 \\Rightarrow 4a - 16 = 0 \\Rightarrow a = 4$.',
              },
              {
                id: 'g7-toan-c7-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $P(x) = x^2 + 4x + 7$. Chứng minh $P(x)$ không có nghiệm bằng cách tách thành $(x + 2)^2 + c$. Tìm giá trị $c$.',
                hintMd: '$(x + 2)^2 = x^2 + 4x + 4$, vậy còn thừa bao nhiêu từ $7$?',
                expectedAnswer: '3',
                solutionMd: '$P(x) = (x^2 + 4x + 4) + 3 = (x + 2)^2 + 3 \\ge 3 > 0\\;\\forall x$, nên $P(x)$ vô nghiệm. Giá trị $c = 3$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đa thức 7',
          title: 'Kiểm tra nhanh nghiệm $x = 1$ và $x = -1$ bằng tổng hệ số',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Thay số phức tạp vào từng lũy thừa.',
          proMd: 'Nếu tổng tất cả các hệ số $= 0$ thì chắc chắn có nghiệm $x = 1$; nếu tổng hệ số bậc chẵn = tổng hệ số bậc lẻ thì có nghiệm $x = -1$!',
          traps: [
            'Xác định bậc đa thức khi CHƯA thu gọn (bỏ sót hạng tử bậc cao tự triệt tiêu).',
            'Nhầm hệ số cao nhất là số lớn nhất trong đa thức (sai! Phải là hệ số của lũy thừa BẬC cao nhất).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-toan-c7-l1-q1',
            questionMd: 'Hệ số cao nhất của đa thức $P(x) = 9x^2 - 2x^4 + 5x + 1$ là:',
            options: ['$9$', '$2$', '$-2$', '$4$'],
            correctIdx: 2,
            explainMd: 'Hạng tử bậc cao nhất là $-2x^4$, nên hệ số cao nhất là $-2$.',
          },
        ],
      },
      {
        id: 'g7-toan-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Cộng, trừ, nhân, chia đa thức một biến',
        titleCtst: 'Các phép tính với đa thức một biến',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Cộng/trừ đa thức**: viết hai đa thức thu gọn cùng chiều lũy thừa, đặt thẳng cột các hạng tử đồng dạng (hoặc nhóm ngang; chú ý đổi dấu khi trừ!).',
          '**Nhân đa thức**: nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích lại.',
          '**Chia đa thức một biến**: đặt tính chia như chia số tự nhiên theo lũy thừa giảm dần của $x$: $A(x) = B(x)\\cdot Q(x) + R(x)$ với bậc $R(x) <$ bậc $B(x)$.',
        ],
        formulas: [
          { label: 'Nhân hai đa thức', latex: '$(A + B)(C + D) = AC + AD + BC + BD$', note: 'Chú ý dấu của từng hạng tử' },
          { label: 'Phép chia có dư', latex: '$A(x) = B(x)\\cdot Q(x) + R(x)$', note: 'Chia hết khi đa thức dư R(x) = 0' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c7-l2-d1',
            typeName: 'Dạng 1: Cộng & trừ hai đa thức một biến',
            level: 'THONG_HIEU',
            methodSteps: [
              'Thu gọn và sắp xếp cả $P(x)$ và $Q(x)$ theo lũy thừa giảm dần (bậc nào khuyết để trống cột).',
              'Cộng hoặc trừ hệ số các cột cùng bậc; kiểm tra kỹ dấu trừ trước số âm.',
            ],
            examplePromptMd: 'Cho $P(x) = 2x^2 - 3x + 5$ và $Q(x) = x^2 + 4x - 2$. Tính $P(x) - Q(x)$.',
            exampleSolutionMd:
              '$P(x) - Q(x) = (2x^2 - x^2) + (-3x - 4x) + (5 - (-2)) = x^2 - 7x + 7$.',
            practiceItems: [
              {
                id: 'g7-toan-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $A(x) = 3x^2 - 5x + 4$ và $B(x) = -x^2 + 5x + 6$. Tính giá trị của $A(x) + B(x)$ tại $x = 2$.',
                hintMd: 'Cộng trước cho gọn: $A(x) + B(x) = 2x^2 + 10$.',
                expectedAnswer: '18',
                solutionMd: '$A(x) + B(x) = 2x^2 + 10$. Tại $x = 2$: $2\\cdot 2^2 + 10 = 18$.',
              },
              {
                id: 'g7-toan-c7-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tìm hệ số tự do của đa thức $H(x) = P(x) - Q(x)$ biết $P(x) = 4x^2 + x - 3$ và $Q(x) = 2x^2 - 3x - 8$.',
                hintMd: 'Lấy hệ số tự do của $P$ trừ hệ số tự do của $Q$: $-3 - (-8)$.',
                expectedAnswer: '5',
                solutionMd: '$H(x) = 2x^2 + 4x + 5$, hệ số tự do bằng $5$.',
              },
            ],
          },
          {
            id: 'g7-toan-c7-l2-d2',
            typeName: 'Dạng 2: Nhân đa thức rút gọn & Tìm x',
            level: 'VAN_DUNG',
            methodSteps: [
              'Khai triển từng tích đơn thức × đa thức hoặc đa thức × đa thức (giữ ngoặc nếu trước tích có dấu `−`!).',
              'Thu gọn các hạng tử bậc hai (thường tự triệt tiêu) rồi giải tìm $x$.',
            ],
            examplePromptMd: 'Tìm $x$ biết: $2x(x - 3) - (2x + 1)(x - 2) = 5$.',
            exampleSolutionMd:
              '$2x^2 - 6x - (2x^2 - 3x - 2) = 5 \\Leftrightarrow -3x + 2 = 5 \\Leftrightarrow -3x = 3 \\Leftrightarrow x = -1$.',
            practiceItems: [
              {
                id: 'g7-toan-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $x$ biết: $(x + 2)(x + 3) - x(x + 1) = 18$.',
                hintMd: 'Khai triển $(x+2)(x+3) = x^2 + 5x + 6$, trừ đi $x^2 + x$ còn $4x + 6 = 18$.',
                expectedAnswer: '3',
                solutionMd: '$(x^2 + 5x + 6) - (x^2 + x) = 18 \\Rightarrow 4x + 6 = 18 \\Rightarrow 4x = 12 \\Rightarrow x = 3$.',
              },
              {
                id: 'g7-toan-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Thu gọn biểu thức $M = (x - 4)(x + 4) - x^2 + 20$. Giá trị của $M$ không phụ thuộc vào $x$ và bằng bao nhiêu?',
                hintMd: '$(x - 4)(x + 4) = x^2 - 16$.',
                expectedAnswer: '4',
                solutionMd: '$M = x^2 - 16 - x^2 + 20 = 4$.',
              },
            ],
          },
          {
            id: 'g7-toan-c7-l2-d3',
            typeName: 'Dạng 3: Phép chia đa thức một biến & Tìm $a$ để chia hết (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Đặt phép chia đa thức theo cột dọc (nhớ chừa cột cho hạng tử bị khuyết) đến khi bậc số dư nhỏ hơn bậc đa thức chia.',
              'Mẹo siêu nhanh (Định lí Bézout): $P(x)$ chia hết cho $(x - c) \\Leftrightarrow P(c) = 0$!',
            ],
            examplePromptMd: 'Tìm $a$ để đa thức $P(x) = x^2 - 5x + a$ chia hết cho $x - 2$.',
            exampleSolutionMd:
              'Đặt chia được thương $x - 3$ và dư $a - 6$. Để chia hết thì $a - 6 = 0 \\Rightarrow a = 6$. (Kiểm nhanh: $P(2) = 4 - 10 + a = 0 \\Rightarrow a = 6$).',
            practiceItems: [
              {
                id: 'g7-toan-c7-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Tìm $a$ để đa thức $A(x) = 2x^2 - 3x + a$ chia hết cho $x - 3$.',
                hintMd: 'Đặt chia hoặc thay $x = 3$ vào $A(3) = 0$: $2\\cdot 9 - 9 + a = 0$.',
                expectedAnswer: '-9',
                solutionMd: 'Đặt chia $2x^2 - 3x + a$ cho $x - 3$ được thương $2x + 3$, dư $a + 9$. Để chia hết thì $a + 9 = 0 \\Rightarrow a = -9$.',
              },
              {
                id: 'g7-toan-c7-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm số dư $r$ khi chia đa thức $B(x) = x^3 - 2x + 5$ cho $x - 2$.',
                hintMd: 'Đặt tính chia (chú ý khuyết hạng tử $0x^2$) hoặc kiểm tra bằng $B(2) = 2^3 - 4 + 5$.',
                expectedAnswer: '9',
                solutionMd: 'Chia $x^3 + 0x^2 - 2x + 5$ cho $x - 2$ được thương $x^2 + 2x + 2$ và dư $r = 9$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Chia đa thức 7',
          title: 'Kiểm tra phép chia cho $(x - c)$ trong 5 giây: Dư $r = P(c)$',
          standardTime: '3 phút đặt tính chia',
          proTime: '10 giây',
          standardMd: 'Đặt chia dễ nhầm dấu ở bước trừ cột dọc.',
          proMd: 'Để tự kiểm tra đáp số dư $r$ khi chia $P(x)$ cho $(x - c)$: chỉ cần thay $x = c$ vào $P(x)$! Nếu $P(c) = 0$ là chia hết!',
          traps: ['Quên giữ ngoặc khi nhân 2 đa thức có dấu trừ đứng trước: `− (2x+1)(x−2)` → sai dấu hàng loạt!'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c7-l2-q1',
            questionMd: 'Thương của phép chia $(x^2 - 9) : (x - 3)$ là:',
            options: ['$x - 3$', '$x + 3$', '$x + 9$', '$x - 6$'],
            correctIdx: 1,
            explainMd: 'Vì $(x - 3)(x + 3) = x^2 - 9$ nên thương là $x + 3$.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c8',
    grade: 7,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 8,
    titleKntt: 'Làm quen với biến cố và xác suất của biến cố',
    titleCtst: 'Một số yếu tố xác suất',
    ctstRef: 'Chương 9 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Làm quen với biến cố (Chắc chắn · Không thể · Ngẫu nhiên)',
        titleCtst: 'Làm quen với biến cố ngẫu nhiên',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Biến cố chắc chắn**: luôn xảy ra khi thực hiện phép thử (xác suất bằng $1$).',
          '**Biến cố không thể**: không bao giờ xảy ra khi thực hiện phép thử (xác suất bằng $0$).',
          '**Biến cố ngẫu nhiên**: có thể xảy ra hoặc không xảy ra tùy kết quả phép thử ($0 < P < 1$).',
        ],
        formulas: [
          { label: 'Khoảng xác suất', latex: '$0 \\le P(A) \\le 1$', note: 'P = 0 (không thể); P = 1 (chắc chắn)' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c8-l1-d1',
            typeName: 'Dạng 1: Phân loại biến cố chắc chắn, không thể, ngẫu nhiên',
            level: 'THONG_HIEU',
            methodSteps: [
              'Liệt kê tập hợp các kết quả có thể xảy ra của phép thử.',
              'So sánh điều kiện biến cố với tập kết quả: luôn đúng → chắc chắn; không bao giờ đúng → không thể; có lúc đúng có lúc sai → ngẫu nhiên.',
            ],
            examplePromptMd: 'Gieo một con xúc xắc 6 mặt cân đối ($1$ đến $6$). Xác định loại biến cố: A = "Số chấm nhỏ hơn 7"; B = "Số chấm bằng 8"; C = "Số chấm là số chẵn".',
            exampleSolutionMd:
              'A là **biến cố chắc chắn** (mọi số $1..6$ đều $< 7$). B là **biến cố không thể**. C là **biến cố ngẫu nhiên** (xảy ra khi ra $2, 4, 6$).',
            practiceItems: [
              {
                id: 'g7-toan-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong hộp có $5$ quả bóng đánh số $2, 4, 6, 8, 10$. Rút ngẫu nhiên 1 quả bóng. Biến cố "Rút được số chẵn" có xác suất bằng bao nhiêu?',
                hintMd: 'Cả 5 số đều là số chẵn → biến cố chắc chắn!',
                expectedAnswer: '1',
                solutionMd: 'Mọi quả bóng trong hộp đều ghi số chẵn nên đây là biến cố chắc chắn, xác suất bằng $1$.',
              },
              {
                id: 'g7-toan-c8-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Gieo đồng thời 2 con xúc xắc 6 mặt. Biến cố "Tổng số chấm hai mặt bằng $1$" có xác suất bằng bao nhiêu?',
                hintMd: 'Tổng số chấm nhỏ nhất của 2 xúc xắc là $1 + 1 = 2$.',
                expectedAnswer: '0',
                solutionMd: 'Tổng số chấm luôn $\\ge 2$, nên tổng bằng $1$ là biến cố không thể, xác suất bằng $0$.',
              },
            ],
          },
          {
            id: 'g7-toan-c8-l1-d2',
            typeName: 'Dạng 2: Đếm kết quả thuận lợi & So sánh khả năng xảy ra',
            level: 'VAN_DUNG',
            methodSteps: [
              'Liệt kê đầy đủ các kết quả đồng khả năng và đếm số kết quả thuận lợi cho mỗi biến cố.',
              'Biến cố nào có nhiều kết quả thuận lợi hơn thì có khả năng xảy ra cao hơn.',
            ],
            examplePromptMd: 'Gieo một con xúc xắc cân đối. So sánh khả năng xảy ra của biến cố A: "Ra số nguyên tố" và B: "Ra số chia hết cho 3".',
            exampleSolutionMd:
              'A thuận lợi với $\\{2; 3; 5\\}$ ($3$ kết quả). B thuận lợi với $\\{3; 6\\}$ ($2$ kết quả). Vậy biến cố A có khả năng xảy ra cao hơn B.',
            practiceItems: [
              {
                id: 'g7-toan-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Rút ngẫu nhiên 1 thẻ từ bộ thẻ đánh số từ $1$ đến $20$. Có bao nhiêu kết quả thuận lợi cho biến cố "Số trên thẻ là số chia hết cho $4$"?',
                hintMd: 'Liệt kê các bội của $4$ từ $1$ đến $20$: $4, 8, 12, 16, 20$.',
                expectedAnswer: '5',
                solutionMd: 'Các số thỏa mãn: $4, 8, 12, 16, 20$ → có $5$ kết quả thuận lợi.',
              },
              {
                id: 'g7-toan-c8-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Rút ngẫu nhiên 1 thẻ từ các số $1$ đến $15$. Có bao nhiêu kết quả thuận lợi cho biến cố "Số trên thẻ là số nguyên tố"?',
                hintMd: 'Cẩn thận: số $1$ KHÔNG phải số nguyên tố; số $2$ LÀ số nguyên tố!',
                expectedAnswer: '6',
                solutionMd: 'Các số nguyên tố từ $1$ đến $15$ là: $2, 3, 5, 7, 11, 13$ → có $6$ kết quả thuận lợi.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Xác suất 7',
          title: 'Cẩn thận số `1` và số `2` khi đếm số nguyên tố!',
          standardTime: 'Hay đếm thừa/thiếu 1 số',
          proTime: 'Chuẩn 100%',
          standardMd: 'Đếm nhầm số `1` là số nguyên tố hoặc bỏ quên số `2`.',
          proMd: 'Thuộc nằm lòng dãy nguyên tố nhỏ: `2, 3, 5, 7, 11, 13, 17, 19` (số 1 KHÔNG phải nguyên tố, số 2 là nguyên tố chẵn duy nhất!).',
          traps: ['Nhầm $1$ là số nguyên tố hoặc $9, 15$ là số nguyên tố.'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c8-l1-q1',
            questionMd: 'Gieo một con xúc xắc 6 mặt. Biến cố nào sau đây là biến cố chắc chắn?',
            options: ['Số chấm lớn hơn 1', 'Số chấm nhỏ hơn 7', 'Số chấm là số lẻ', 'Số chấm chia hết cho 2'],
            correctIdx: 1,
            explainMd: 'Mọi mặt của xúc xắc ($1..6$) đều nhỏ hơn $7$.',
          },
        ],
      },
      {
        id: 'g7-toan-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Làm quen với xác suất của biến cố ngẫu nhiên',
        titleCtst: 'Xác suất của biến cố trong một số trò chơi đơn giản',
        estimatedMinutes: 3,
        summaryBullets: [
          'Trong phép thử có $n$ kết quả **đồng khả năng**, nếu có $k$ kết quả thuận lợi cho biến cố $A$ thì xác suất của $A$ là $P(A) = \\frac{k}{n}$.',
          'Xác suất luôn viết dưới dạng phân số tối giản (hoặc số thập phân / phần trăm) nằm trong đoạn $[0; 1]$.',
          'Hai biến cố đối nhau $A$ và $\\overline{A}$ thỏa mãn $P(A) + P(\\overline{A}) = 1$.',
        ],
        formulas: [
          { label: 'Công thức xác suất cổ điển', latex: '$P(A) = \\frac{k}{n}$', note: 'k: số kết quả thuận lợi; n: tổng số kết quả đồng khả năng' },
          { label: 'Biến cố đối', latex: '$P(\\overline{A}) = 1 - P(A)$', note: 'Tính phần bù khi đếm trực tiếp dài' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c8-l2-d1',
            typeName: 'Dạng 1: Tính xác suất rút thẻ, lấy bóng, gieo xúc xắc',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định tổng số kết quả đồng khả năng $n$.',
              'Đếm số kết quả thuận lợi $k$ rồi rút gọn phân số $\\frac{k}{n}$.',
            ],
            examplePromptMd: 'Trong hộp có $4$ bóng đỏ, $6$ bóng xanh và $2$ bóng vàng cùng kích thước. Lấy ngẫu nhiên 1 bóng. Tính xác suất lấy được bóng đỏ.',
            exampleSolutionMd:
              'Tổng số bóng $n = 4 + 6 + 2 = 12$. Số kết quả thuận lợi $k = 4$. Vậy $P = \\frac{4}{12} = \\frac{1}{3}$.',
            practiceItems: [
              {
                id: 'g7-toan-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Gieo một con xúc xắc cân đối. Tính xác suất để xuất hiện mặt có số chấm lớn hơn $4$. (Nhập phân số tối giản `a/b`)',
                hintMd: 'Các mặt lớn hơn $4$ là $5, 6$ ($2$ kết quả trên $6$).',
                expectedAnswer: '1/3',
                solutionMd: 'Có $2$ kết quả thuận lợi là $5, 6$ trong tổng số $6$ kết quả. Vậy $P = \\frac{2}{6} = \\frac{1}{3}$.',
              },
              {
                id: 'g7-toan-c8-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hộp có $10$ thẻ ghi số từ $1$ đến $10$. Rút ngẫu nhiên 1 thẻ. Tính xác suất rút được số chia hết cho $5$. (Nhập phân số `a/b`)',
                hintMd: 'Các số chia hết cho $5$ là $5$ và $10$.',
                expectedAnswer: '1/5',
                solutionMd: 'Có $2$ kết quả thuận lợi ($5; 10$) trong $10$ kết quả. $P = \\frac{2}{10} = \\frac{1}{5}$.',
              },
            ],
          },
          {
            id: 'g7-toan-c8-l2-d2',
            typeName: 'Dạng 2: Xác suất kết hợp điều kiện số học & Bài toán tìm số bóng (Nâng cao)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc kỹ điều kiện số học (ước, bội, số chính phương, chia hết cho cả $2$ và $3$...) để đếm chính xác $k$.',
              'Với bài toán ngược cho trước xác suất $P$, lập phương trình $\\frac{k}{n} = P$ để tìm số lượng ẩn.',
            ],
            examplePromptMd: 'Một túi có $6$ bi trắng và một số bi đen. Lấy ngẫu nhiên 1 bi thấy xác suất lấy được bi trắng là $\\frac{2}{5}$. Hỏi trong túi có bao nhiêu bi đen?',
            exampleSolutionMd:
              'Gọi số bi đen là $x$. Ta có $\\frac{6}{6 + x} = \\frac{2}{5} \\Rightarrow 6 + x = 15 \\Rightarrow x = 9$ (bi đen).',
            practiceItems: [
              {
                id: 'g7-toan-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chọn ngẫu nhiên 1 số từ $1$ đến $12$. Tính xác suất chọn được số là ước của $12$. (Nhập phân số tối giản `a/b`)',
                hintMd: 'Các ước dương của $12$ là $1, 2, 3, 4, 6, 12$ ($6$ số).',
                expectedAnswer: '1/2',
                solutionMd: 'Tập ước của $12$ gồm $6$ số $\\{1; 2; 3; 4; 6; 12\\}$. Vậy $P = \\frac{6}{12} = \\frac{1}{2}$.',
              },
              {
                id: 'g7-toan-c8-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Hộp có $8$ quả cầu đỏ và $x$ quả cầu xanh. Biết xác suất lấy ngẫu nhiên 1 quả cầu đỏ là $\\frac{2}{7}$. Tính số quả cầu xanh $x$.',
                hintMd: 'Giải tỉ lệ thức $\\frac{8}{8 + x} = \\frac{2}{7}$.',
                expectedAnswer: '20',
                solutionMd: '$\\frac{8}{8 + x} = \\frac{2}{7} \\Rightarrow 2(8 + x) = 56 \\Rightarrow 8 + x = 28 \\Rightarrow x = 20$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Xác suất 7',
          title: 'Dùng xác suất phần bù khi gặp từ "KHÔNG..." hoặc "ÍT NHẤT..."',
          standardTime: '2 phút đếm từng trường hợp',
          proTime: '10 giây',
          standardMd: 'Đếm trực tiếp tất cả số không chia hết cho 3 từ 1 đến 12.',
          proMd: 'Đếm số chia hết cho 3 là $4$ số ($3,6,9,12$) $\\Rightarrow P(\\text{không chia hết}) = 1 - \\frac{4}{12} = \\frac{2}{3}$!',
          traps: ['Quên rút gọn phân số xác suất hoặc tính nhầm mẫu $n$ bằng số bóng còn lại thay vì TỔNG số bóng.'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c8-l2-q1',
            questionMd: 'Xác suất chọn ngẫu nhiên 1 chữ cái là nguyên âm (A, E, I, O, U) trong từ `TOANHOC` ($7$ chữ cái) là:',
            options: ['$\\frac{2}{7}$', '$\\frac{3}{7}$', '$\\frac{4}{7}$', '$\\frac{1}{7}$'],
            correctIdx: 1,
            explainMd: 'Trong `T-O-A-N-H-O-C` có $3$ nguyên âm là `O, A, O` nên xác suất là $\\frac{3}{7}$.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c9',
    grade: 7,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 9,
    titleKntt: 'Quan hệ giữa các yếu tố trong một tam giác',
    titleCtst: 'Tam giác – Quan hệ góc cạnh & 4 đường đồng quy',
    ctstRef: 'Chương 8 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Quan hệ góc – cạnh, Đường vuông góc – Đường xiên & Bất đẳng thức tam giác',
        titleCtst: 'Quan hệ giữa góc và cạnh · Bất đẳng thức tam giác',
        estimatedMinutes: 4,
        summaryBullets: [
          'Trong một tam giác: **góc đối diện với cạnh lớn hơn là góc lớn hơn** và ngược lại ($AB > AC \\Leftrightarrow \\widehat{C} > \\widehat{B}$).',
          'Từ một điểm ngoài đường thẳng, **đường vuông góc luôn ngắn hơn mọi đường xiên**.',
          '**Bất đẳng thức tam giác**: hiệu hai cạnh nhỏ hơn cạnh thứ ba và nhỏ hơn tổng hai cạnh: $|b - c| < a < b + c$.',
        ],
        formulas: [
          { label: 'Quan hệ góc – cạnh', latex: '$AB > AC \\Leftrightarrow \\widehat{C} > \\widehat{B}$', note: 'Trong tam giác tù/vuông, cạnh đối diện góc tù/vuông là lớn nhất!' },
          { label: 'Bất đẳng thức tam giác', latex: '$|b - c| < a < b + c$', note: 'Kiểm nhanh: chỉ cần tổng 2 cạnh NHỎ > cạnh LỚN NHẤT!' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c9-l1-d1',
            typeName: 'Dạng 1: So sánh các góc hoặc các cạnh trong tam giác',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính đủ số đo 3 góc (nếu mới cho 2 góc).',
              'Ghép đúng mỗi góc với cạnh đối diện (góc $\\widehat{A}$ đối diện cạnh $BC$, góc $\\widehat{B}$ đối diện cạnh $AC$, góc $\\widehat{C}$ đối diện cạnh $AB$).',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ có $\\widehat{A} = 50^\\circ,\\; \\widehat{B} = 70^\\circ$. So sánh độ dài 3 cạnh của tam giác.',
            exampleSolutionMd:
              '$\\widehat{C} = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$. Vì $\\widehat{A} < \\widehat{C} < \\widehat{B}$ ($50^\\circ < 60^\\circ < 70^\\circ$) nên $BC < AB < AC$.',
            practiceItems: [
              {
                id: 'g7-toan-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle MNP$ có $MN = 5\\text{ cm},\\; NP = 8\\text{ cm},\\; MP = 6\\text{ cm}$. Góc lớn nhất của tam giác là góc ở đỉnh nào? (Nhập 1 chữ cái: M, N hoặc P)',
                hintMd: 'Cạnh lớn nhất là $NP = 8\\text{ cm}$, đối diện với đỉnh nào?',
                expectedAnswer: 'M',
                solutionMd: 'Cạnh lớn nhất là $NP = 8\\text{ cm}$ đối diện với $\\widehat{M}$, nên $\\widehat{M}$ là góc lớn nhất.',
              },
              {
                id: 'g7-toan-c9-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ có $\\widehat{A} = 105^\\circ,\\; \\widehat{B} = 40^\\circ$. Cạnh nhỏ nhất của tam giác là cạnh nào? (Nhập 2 chữ cái, ví dụ AB)',
                hintMd: 'Tính $\\widehat{C} = 35^\\circ$ là góc nhỏ nhất, đối diện cạnh $AB$.',
                expectedAnswer: 'AB',
                solutionMd: '$\\widehat{C} = 180^\\circ - 105^\\circ - 40^\\circ = 35^\\circ < \\widehat{B} < \\widehat{A}$ nên cạnh đối diện $\\widehat{C}$ là $AB$ nhỏ nhất.',
              },
            ],
          },
          {
            id: 'g7-toan-c9-l1-d2',
            typeName: 'Dạng 2: Kiểm tra bộ 3 cạnh & Tìm độ dài nguyên cạnh thứ ba',
            level: 'VAN_DUNG',
            methodSteps: [
              'Áp dụng $|b - c| < a < b + c$ để chặn khoảng của cạnh thứ ba $a$.',
              'Nếu là tam giác cân cho 2 cạnh $a, b$: thử cả 2 trường hợp cạnh bên bằng $a$ hoặc bằng $b$, kiểm tra điều kiện bất đẳng thức tam giác.',
            ],
            examplePromptMd: 'Cho tam giác cân có hai cạnh dài $3\\text{ cm}$ và $7\\text{ cm}$. Tính chu vi tam giác.',
            exampleSolutionMd:
              'Cạnh còn lại không thể là $3\\text{ cm}$ vì $3 + 3 = 6 < 7$ (vô lí). Vậy cạnh còn lại là $7\\text{ cm}$. Chu vi $= 7 + 7 + 3 = 17\\text{ cm}$.',
            practiceItems: [
              {
                id: 'g7-toan-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một tam giác cân có độ dài hai cạnh là $4\\text{ cm}$ và $9\\text{ cm}$. Tính chu vi tam giác đó (cm).',
                hintMd: 'Vì $4 + 4 < 9$ nên cạnh thứ ba bắt buộc là $9\\text{ cm}$.',
                expectedAnswer: '22',
                solutionMd: 'Cạnh thứ ba là $9\\text{ cm}$ (vì $4 + 4 = 8 < 9$ loại). Chu vi $= 9 + 9 + 4 = 22\\text{ cm}$.',
              },
              {
                id: 'g7-toan-c9-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho tam giác có hai cạnh dài $5\\text{ cm}$ và $8\\text{ cm}$. Độ dài cạnh thứ ba là một số nguyên tố lớn nhất có thể. Tính độ dài cạnh thứ ba (cm).',
                hintMd: 'Ta có $8 - 5 < a < 8 + 5 \\Rightarrow 3 < a < 13$. Tìm số nguyên tố lớn nhất trong khoảng đó.',
                expectedAnswer: '11',
                solutionMd: '$3 < a < 13$. Số nguyên tố lớn nhất nhỏ hơn $13$ là $11\\text{ cm}$.',
              },
            ],
          },
          {
            id: 'g7-toan-c9-l1-d3',
            typeName: 'Dạng 3: Chứng minh bất đẳng thức độ dài trong tam giác (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Tách hình thành các tam giác con chứa các đoạn thẳng cần so sánh rồi cộng vế theo vế các bất đẳng thức tam giác.',
              'Với điểm $O$ nằm trong $\\triangle ABC$, luôn có $\\frac{AB + BC + CA}{2} < OA + OB + OC < AB + BC + CA$.',
            ],
            examplePromptMd: 'Cho điểm $O$ nằm trong $\\triangle ABC$. Chứng minh $OA + OB + OC > \\frac{AB + BC + CA}{2}$.',
            exampleSolutionMd:
              'Áp dụng BĐT tam giác cho 3 tam giác $OAB, OBC, OCA$: $OA + OB > AB$; $OB + OC > BC$; $OC + OA > CA$. Cộng vế theo vế: $2(OA + OB + OC) > AB + BC + CA \\Rightarrow OA + OB + OC > \\frac{AB + BC + CA}{2}$.',
            practiceItems: [
              {
                id: 'g7-toan-c9-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ có chu vi $24\\text{ cm}$ và điểm $M$ nằm trong tam giác. Giá trị nguyên nhỏ nhất có thể của tổng $MA + MB + MC$ là bao nhiêu (cm)?',
                hintMd: '$MA + MB + MC > \\frac{24}{2} = 12$.',
                expectedAnswer: '13',
                solutionMd: 'Theo BĐT tam giác: $MA + MB + MC > \\frac{24}{2} = 12$. Vì là số nguyên nên nhỏ nhất bằng $13\\text{ cm}$.',
              },
              {
                id: 'g7-toan-c9-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ có trung tuyến $AM$. Kéo dài $AM$ thêm đoạn $MD = MA$. Chứng minh $AM < \\frac{AB + AC}{2}$.',
                hintMd: 'Chứng minh $CD = AB$ (nhờ $\\triangle MAB = \\triangle MDC$), rồi áp BĐT tam giác cho $\\triangle ACD$: $AD < AC + CD$.',
                solutionMd: '$\\triangle MAB = \\triangle MDC$ (c.g.c) $\\Rightarrow CD = AB$. Trong $\\triangle ACD$: $AD < AC + CD \\Rightarrow 2AM < AC + AB \\Rightarrow AM < \\frac{AB + AC}{2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo BĐT Tam giác 7',
          title: 'Kiểm tra bộ 3 cạnh chỉ trong 3 giây: Tổng 2 cạnh NHỎ > Cạnh LỚN NHẤT',
          standardTime: '1 phút thử đủ 3 BĐT',
          proTime: '3 giây',
          standardMd: 'Kiểm tra lần lượt cả $a+b>c,\\; b+c>a,\\; c+a>b$.',
          proMd: 'Chỉ cần lấy 2 số nhỏ nhất cộng lại so với số lớn nhất (ví dụ `3, 4, 7`: $3 + 4 = 7$ không lớn hơn $7$ → loại ngay!).',
          traps: ['Quên dấu `<` nghiêm ngặt trong bất đẳng thức tam giác (khi $a + b = c$ thì 3 điểm thẳng hàng, KHÔNG tạo thành tam giác!).'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c9-l1-q1',
            questionMd: 'Bộ ba độ dài nào sau đây tạo thành một tam giác?',
            options: ['$2\\text{ cm}; 3\\text{ cm}; 5\\text{ cm}$', '$3\\text{ cm}; 4\\text{ cm}; 8\\text{ cm}$', '$4\\text{ cm}; 5\\text{ cm}; 7\\text{ cm}$', '$1\\text{ cm}; 2\\text{ cm}; 4\\text{ cm}$'],
            correctIdx: 2,
            explainMd: 'Chỉ có $4 + 5 = 9 > 7$ thỏa mãn bất đẳng thức tam giác.',
          },
        ],
      },
      {
        id: 'g7-toan-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Bốn đường đồng quy: Trung tuyến · Phân giác · Trung trực · Đường cao',
        titleCtst: 'Tính chất 3 đường trung tuyến, phân giác, trung trực, đường cao',
        estimatedMinutes: 4,
        summaryBullets: [
          '**3 đường trung tuyến** đồng quy tại **Trọng tâm $G$**: $AG = \\frac{2}{3}AM,\\; GM = \\frac{1}{3}AM,\\; AG = 2GM$.',
          '**3 đường phân giác** đồng quy tại điểm $I$ **cách đều 3 cạnh** của tam giác.',
          '**3 đường trung trực** đồng quy tại điểm $O$ **cách đều 3 đỉnh** ($OA = OB = OC$); **3 đường cao** đồng quy tại **Trực tâm $H$**.',
        ],
        formulas: [
          { label: 'Tỉ lệ Trọng tâm G', latex: '$\\frac{AG}{AM} = \\frac{2}{3};\\quad \\frac{GM}{AM} = \\frac{1}{3};\\quad AG = 2GM$', note: 'Cực hay thi HK2 Lớp 7!' },
          { label: 'Phân biệt nhanh 4 tâm', latex: '$G\\text{ (tỉ lệ }\\tfrac{2}{3}\\text{)};\\; I\\text{ (cách đều 3 cạnh)};\\; O\\text{ (cách đều 3 đỉnh)};\\; H\\text{ (vuông góc)}$', note: 'Trong tam giác cân tại A, 4 đường từ A trùng nhau!' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c9-l2-d1',
            typeName: 'Dạng 1: Tính độ dài đoạn thẳng theo tính chất Trọng tâm $G$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định trung tuyến $AM$ (nối đỉnh $A$ với trung điểm $M$ cạnh đối diện) và trọng tâm $G$.',
              'Áp dụng tỉ lệ: $AG$ chiếm $2$ phần, $GM$ chiếm $1$ phần, cả trung tuyến $AM$ chiếm $3$ phần.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ có hai trung tuyến $BM, CN$ cắt nhau tại $G$. Biết $BM = 12\\text{ cm}$, tính $BG$ và $GM$.',
            exampleSolutionMd:
              '$G$ là trọng tâm nên $BG = \\frac{2}{3}BM = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}$; $GM = 12 - 8 = 4\\text{ cm}$.',
            practiceItems: [
              {
                id: 'g7-toan-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ có trọng tâm $G$ và trung tuyến $AM$. Biết $GM = 3{,}5\\text{ cm}$, tính độ dài trung tuyến $AM$ (cm).',
                hintMd: '$AM = 3 \\cdot GM$.',
                expectedAnswer: '10.5',
                solutionMd: 'Vì $GM = \\frac{1}{3}AM \\Rightarrow AM = 3 \\cdot 3{,}5 = 10{,}5\\text{ cm}$.',
              },
              {
                id: 'g7-toan-c9-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $\\triangle ABC$ có trọng tâm $G$, trung tuyến $AD = 15\\text{ cm}$. Tính hiệu $AG - GD$ (cm).',
                hintMd: '$AG = 10\\text{ cm},\\; GD = 5\\text{ cm}$.',
                expectedAnswer: '5',
                solutionMd: '$AG = \\frac{2}{3} \\cdot 15 = 10\\text{ cm}$; $GD = 5\\text{ cm} \\Rightarrow AG - GD = 5\\text{ cm}$.',
              },
            ],
          },
          {
            id: 'g7-toan-c9-l2-d2',
            typeName: 'Dạng 2: Vận dụng giao điểm 3 đường phân giác & 3 đường trung trực',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nếu điểm $I$ là giao 2 phân giác góc $B$ và $C$ thì tia $AI$ tự động là phân giác góc $A$ (không cần chứng minh lại!).',
              'Nếu $O$ là giao 2 trung trực của $AB, AC$ thì $OA = OB = OC$ và $O$ thuộc trung trực $BC$.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ có $\\widehat{A} = 70^\\circ$. Hai tia phân giác góc $B$ và góc $C$ cắt nhau tại $I$. Tính $\\widehat{BIC}$.',
            exampleSolutionMd:
              '$\\widehat{B} + \\widehat{C} = 180^\\circ - 70^\\circ = 110^\\circ \\Rightarrow \\widehat{IBC} + \\widehat{ICB} = \\frac{110^\\circ}{2} = 55^\\circ \\Rightarrow \\widehat{BIC} = 180^\\circ - 55^\\circ = 125^\\circ$.',
            practiceItems: [
              {
                id: 'g7-toan-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\triangle ABC$ có $\\widehat{A} = 80^\\circ$. Hai phân giác trong của $\\widehat{B}$ và $\\widehat{C}$ cắt nhau tại $I$. Tính $\\widehat{BIC}$ (độ).',
                hintMd: 'Dùng công thức nhanh: $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$.',
                expectedAnswer: '130',
                solutionMd: '$\\widehat{B} + \\widehat{C} = 100^\\circ \\Rightarrow \\widehat{IBC} + \\widehat{ICB} = 50^\\circ \\Rightarrow \\widehat{BIC} = 180^\\circ - 50^\\circ = 130^\\circ$.',
              },
              {
                id: 'g7-toan-c9-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $\\triangle ABC$ vuông tại $A$ có $BC = 10\\text{ cm}$. Biết giao điểm $O$ của 3 đường trung trực chính là trung điểm cạnh huyền $BC$. Tính $OA$ (cm).',
                hintMd: 'Vì $O$ cách đều 3 đỉnh nên $OA = OB = OC = \\frac{BC}{2}$.',
                expectedAnswer: '5',
                solutionMd: '$OA = OB = OC = \\frac{BC}{2} = \\frac{10}{2} = 5\\text{ cm}$.',
              },
            ],
          },
          {
            id: 'g7-toan-c9-l2-d3',
            typeName: 'Dạng 3: Chứng minh vuông góc bằng Trực tâm $H$ & 3 điểm thẳng hàng (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Để chứng minh $AH \\perp BC$: chỉ ra $H$ là giao điểm của **hai đường cao** còn lại ($BD \\perp AC$ và $CE \\perp AB$) $\\Rightarrow H$ là trực tâm $\\triangle ABC \\Rightarrow AH \\perp BC$!',
              'Trong $\\triangle ABC$ cân tại $A$: đường cao / trung tuyến / phân giác / trung trực xuất phát từ $A$ trùng nhau, nên các điểm $G, I, O, H$ thẳng hàng.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ nhọn, hai đường cao $BD$ và $CE$ cắt nhau tại $H$. Chứng minh $AH \\perp BC$.',
            exampleSolutionMd:
              'Trong $\\triangle ABC$ có $BD \\perp AC$, $CE \\perp AB$ và $BD$ cắt $CE$ tại $H$, nên $H$ là trực tâm của $\\triangle ABC$. Suy ra $AH$ là đường cao thứ ba, tức là $AH \\perp BC$.',
            practiceItems: [
              {
                id: 'g7-toan-c9-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ nhọn có hai đường cao $BD$ và $CE$ cắt nhau tại $H$, biết $\\widehat{BAC} = 65^\\circ$. Tính $\\widehat{BHC}$ (độ).',
                hintMd: 'Trong tứ giác $ADHE$ có 2 góc vuông tại $D, E$ nên $\\widehat{DHE} = 180^\\circ - 65^\\circ$, mà $\\widehat{BHC} = \\widehat{DHE}$ (đối đỉnh).',
                expectedAnswer: '115',
                solutionMd: 'Trong $\\triangle ABD$ vuông tại $D$: $\\widehat{ABD} = 90^\\circ - 65^\\circ = 25^\\circ$. Trong $\\triangle BEH$ vuông tại $E$: $\\widehat{BHE} = 65^\\circ \\Rightarrow \\widehat{BHC} = 180^\\circ - 65^\\circ = 115^\\circ$.',
              },
              {
                id: 'g7-toan-c9-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $\\triangle ABC$ cân tại $A$ có đường trung tuyến $AM$ và đường phân giác $BD$ cắt nhau tại $I$. Chứng minh $CI$ là phân giác của $\\widehat{ACB}$.',
                hintMd: 'Trong tam giác cân tại $A$, trung tuyến $AM$ đồng thời là phân giác $\\widehat{A}$, nên $I$ là giao 2 phân giác.',
                solutionMd: 'Vì $\\triangle ABC$ cân tại $A$ nên trung tuyến $AM$ đồng thời là phân giác $\\widehat{A}$. Giao điểm $I$ của $AM$ và $BD$ là giao điểm 3 đường phân giác $\\Rightarrow CI$ là tia phân giác $\\widehat{ACB}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 4 đường đồng quy 7',
          title: 'Công thức bấm máy 3 giây cho góc phân giác: $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Lập nhiều dòng tính tổng góc rồi chia đôi.',
          proMd: 'Kiểm tra nhanh đáp số trắc nghiệm: $\\widehat{A} = 80^\\circ \\Rightarrow \\widehat{BIC} = 90^\\circ + 40^\\circ = 130^\\circ$!',
          traps: [
            'Nhầm lẫn giữa **tâm đường tròn nội tiếp $I$** (giao 3 phân giác — cách đều 3 CẠNH) và **tâm ngoại tiếp $O$** (giao 3 trung trực — cách đều 3 ĐỈNH).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-toan-c9-l2-q1',
            questionMd: 'Điểm cách đều 3 đỉnh của một tam giác là giao điểm của ba đường:',
            options: ['Trung tuyến', 'Phân giác', 'Trung trực', 'Đường cao'],
            correctIdx: 2,
            explainMd: 'Giao điểm 3 đường trung trực cách đều 3 đỉnh ($OA = OB = OC$).',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-toan-c10',
    grade: 7,
    semester: 2,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 10,
    titleKntt: 'Một số hình khối trong thực tiễn',
    titleCtst: 'Các hình khối trong thực tiễn (HK1 CTST)',
    ctstRef: 'Chương 3 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-c10-l1',
        lessonNumber: 1,
        titleKntt: 'Hình hộp chữ nhật & Hình lập phương ($S_{xq}, S_{tp}, V$)',
        titleCtst: 'Hình hộp chữ nhật – Hình lập phương',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Hình hộp chữ nhật** kích thước $a, b, h$ có $6$ mặt hình chữ nhật, $8$ đỉnh, $12$ cạnh: $S_{xq} = 2(a+b)h$, $V = a\\cdot b\\cdot h$.',
          '**Hình lập phương** cạnh $a$ có $6$ mặt hình vuông bằng nhau: $S_{xq} = 4a^2$, $S_{tp} = 6a^2$, $V = a^3$.',
          'Đổi đơn vị thể tích nước cực hay thi: $1\\text{ dm}^3 = 1\\text{ lít}$, $1\\text{ m}^3 = 1000\\text{ lít}$.',
        ],
        formulas: [
          { label: 'Hình hộp chữ nhật', latex: '$S_{xq} = 2(a+b)h;\\quad V = a\\cdot b\\cdot h$', note: 'Cẩn thận khi phòng không sơn mặt sàn hoặc trừ cửa!' },
          { label: 'Hình lập phương', latex: '$S_{xq} = 4a^2;\\quad S_{tp} = 6a^2;\\quad V = a^3$', note: 'Cạnh tăng k lần ⇒ S tăng k² lần, V tăng k³ lần' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c10-l1-d1',
            typeName: 'Dạng 1: Tính $S_{xq}, S_{tp}, V$ của hình hộp chữ nhật & lập phương',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi tất cả kích thước $a, b, h$ về **cùng một đơn vị đo** trước khi thế công thức.',
              'Áp dụng công thức $S_{xq}, S_{tp}, V$ và ghi đúng đơn vị ($\\text{cm}^2,\\; \\text{cm}^3,\\; \\text{lít}$).',
            ],
            examplePromptMd: 'Một bể cá hình hộp chữ nhật có kích thước dài $80\\text{ cm}$, rộng $50\\text{ cm}$, cao $40\\text{ cm}$. Tính thể tích bể theo đơn vị lít.',
            exampleSolutionMd:
              'Đổi về $\\text{dm}$: $8\\text{ dm},\\; 5\\text{ dm},\\; 4\\text{ dm}$. Thể tích $V = 8 \\cdot 5 \\cdot 4 = 160\\text{ dm}^3 = 160\\text{ lít}$.',
            practiceItems: [
              {
                id: 'g7-toan-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính diện tích toàn phần của hình lập phương có cạnh $5\\text{ cm}$ (đơn vị $\\text{cm}^2$).',
                hintMd: '$S_{tp} = 6a^2 = 6 \\cdot 25$.',
                expectedAnswer: '150',
                solutionMd: '$S_{tp} = 6 \\cdot 5^2 = 150\\text{ cm}^2$.',
              },
              {
                id: 'g7-toan-c10-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một hình hộp chữ nhật có chiều dài $6\\text{ m}$, chiều rộng $4\\text{ m}$, chiều cao $3\\text{ m}$. Tính diện tích xung quanh ($\\text{m}^2$).',
                hintMd: '$S_{xq} = 2(6 + 4) \\cdot 3$.',
                expectedAnswer: '60',
                solutionMd: '$S_{xq} = 2(6 + 4) \\cdot 3 = 60\\text{ m}^2$.',
              },
            ],
          },
          {
            id: 'g7-toan-c10-l1-d2',
            typeName: 'Dạng 2: Bài toán thực tế sơn tường & thả vật vào bể nước',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bài sơn phòng: $S_{\\text{sơn}} = S_{xq} + S_{\\text{trần}} - S_{\\text{cửa}}$ (không sơn nền nhà!).',
              'Bài thả vật chìm hoàn toàn vào bể: $V_{\\text{vật}} = S_{\\text{đáy}} \\cdot \\Delta h$ (mực nước dâng thêm $\\Delta h$).',
            ],
            examplePromptMd: 'Một căn phòng dài $6\\text{ m}$, rộng $4\\text{ m}$, cao $3{,}5\\text{ m}$. Người ta sơn 4 bức tường xung quanh và trần nhà, trừ diện tích cửa $10\\text{ m}^2$. Tính diện tích cần sơn.',
            exampleSolutionMd:
              '$S_{xq} = 2(6 + 4) \\cdot 3{,}5 = 70\\text{ m}^2$; $S_{\\text{trần}} = 6 \\cdot 4 = 24\\text{ m}^2$. Diện tích cần sơn: $70 + 24 - 10 = 84\\text{ m}^2$.',
            practiceItems: [
              {
                id: 'g7-toan-c10-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một bể nước hình hộp chữ nhật có đáy dài $5\\text{ dm}$, rộng $4\\text{ dm}$. Khi thả chìm hoàn toàn một hòn đá vào bể, mực nước dâng thêm $1{,}5\\text{ dm}$ (không tràn). Tính thể tích hòn đá ($\\text{dm}^3$).',
                hintMd: '$V_{\\text{đá}} = 5 \\cdot 4 \\cdot 1{,}5$.',
                expectedAnswer: '30',
                solutionMd: 'Thể tích hòn đá bằng thể tích phần nước dâng lên: $V = 5 \\cdot 4 \\cdot 1{,}5 = 30\\text{ dm}^3$.',
              },
              {
                id: 'g7-toan-c10-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nếu tăng độ dài mỗi cạnh của hình lập phương lên $3$ lần thì thể tích của nó tăng lên bao nhiêu lần?',
                hintMd: '$V_{\\text{mới}} = (3a)^3 = 27a^3$.',
                expectedAnswer: '27',
                solutionMd: '$V_{\\text{mới}} = (3a)^3 = 27a^3 = 27V$, nên thể tích tăng $27$ lần.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thực tế 7',
          title: 'Đổi sẵn kích thước bể nước về đề-xi-mét (`dm`) để ra thẳng `lít`!',
          standardTime: 'Dễ chia nhầm 1000',
          proTime: '5 giây',
          standardMd: 'Nhân theo $\\text{cm}^3$ ra số hàng trăm nghìn rồi dễ quên chia $1000$.',
          proMd: 'Đổi ngay $80\\text{ cm} = 8\\text{ dm}$ từ dòng đầu → tích $a\\cdot b\\cdot h$ ra luôn số **lít**!',
          traps: ['Tính nhầm diện tích sơn phòng bằng $S_{tp}$ (quên bỏ diện tích nền nhà!).'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c10-l1-q1',
            questionMd: 'Hình hộp chữ nhật có tổng số đỉnh, cạnh và mặt là:',
            options: ['$24$', '$26$', '$20$', '$28$'],
            correctIdx: 1,
            explainMd: '$8$ đỉnh $+ 12$ cạnh $+ 6$ mặt $= 26$.',
          },
        ],
      },
      {
        id: 'g7-toan-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Hình lăng trụ đứng tam giác & Hình lăng trụ đứng tứ giác',
        titleCtst: 'Hình lăng trụ đứng tam giác – Hình lăng trụ đứng tứ giác',
        estimatedMinutes: 3,
        summaryBullets: [
          'Hình lăng trụ đứng có **hai mặt đáy song song và bằng nhau**, các **mặt bên đều là hình chữ nhật** vuông góc với hai mặt đáy.',
          'Công thức chung cho mọi lăng trụ đứng: $S_{xq} = C_{\\text{đáy}} \\cdot h$ và $V = S_{\\text{đáy}} \\cdot h$.',
          'Phân biệt đúng **mặt đáy** (tam giác / hình thang) và **chiều cao lăng trụ $h$** (độ dài cạnh bên, dù hình có thể đặt nằm ngang như lều trại!).',
        ],
        formulas: [
          { label: 'Diện tích xung quanh', latex: '$S_{xq} = C_{\\text{đáy}} \\cdot h$', note: 'C_đáy là chu vi mặt đáy; h là chiều cao (cạnh bên)' },
          { label: 'Thể tích lăng trụ đứng', latex: '$V = S_{\\text{đáy}} \\cdot h$', note: 'Đáy tam giác vuông: S = (1/2)ab; Đáy hình thang: S = (a+b)h_đ/2' },
        ],
        problemTypes: [
          {
            id: 'g7-toan-c10-l2-d1',
            typeName: 'Dạng 1: Tính $S_{xq}$ và $V$ của lăng trụ đứng tam giác',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính chu vi đáy $C_{\\text{đáy}}$ và diện tích đáy $S_{\\text{đáy}}$.',
              'Nhân với chiều cao lăng trụ $h$ để tính $S_{xq}$ và $V$.',
            ],
            examplePromptMd: 'Cho lăng trụ đứng tam giác có đáy là tam giác vuông với hai cạnh góc vuông $3\\text{ cm},\\; 4\\text{ cm}$, cạnh huyền $5\\text{ cm}$, chiều cao lăng trụ $10\\text{ cm}$. Tính $S_{xq}$ và $V$.',
            exampleSolutionMd:
              '$C_{\\text{đáy}} = 3 + 4 + 5 = 12\\text{ cm} \\Rightarrow S_{xq} = 12 \\cdot 10 = 120\\text{ cm}^2$.\n$S_{\\text{đáy}} = \\frac{1}{2} \\cdot 3 \\cdot 4 = 6\\text{ cm}^2 \\Rightarrow V = 6 \\cdot 10 = 60\\text{ cm}^3$.',
            practiceItems: [
              {
                id: 'g7-toan-c10-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một lăng trụ đứng có đáy là tam giác vuông có hai cạnh góc vuông $6\\text{ cm}$ và $8\\text{ cm}$, chiều cao lăng trụ $12\\text{ cm}$. Tính thể tích lăng trụ ($\\text{cm}^3$).',
                hintMd: '$S_{\\text{đáy}} = \\frac{1}{2} \\cdot 6 \\cdot 8 = 24\\text{ cm}^2$, sau đó nhân với $12$.',
                expectedAnswer: '288',
                solutionMd: '$S_{\\text{đáy}} = 24\\text{ cm}^2 \\Rightarrow V = 24 \\cdot 12 = 288\\text{ cm}^3$.',
              },
              {
                id: 'g7-toan-c10-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính diện tích xung quanh ($\\text{cm}^2$) của lăng trụ đứng đáy tam giác có 3 cạnh đáy $5\\text{ cm},\\; 6\\text{ cm},\\; 7\\text{ cm}$ và chiều cao $10\\text{ cm}$.',
                hintMd: '$C_{\\text{đáy}} = 5 + 6 + 7 = 18$, nhân chiều cao $10$.',
                expectedAnswer: '180',
                solutionMd: '$S_{xq} = (5 + 6 + 7) \\cdot 10 = 180\\text{ cm}^2$.',
              },
            ],
          },
          {
            id: 'g7-toan-c10-l2-d2',
            typeName: 'Dạng 2: Bài toán thực tế lều trại & mương dẫn nước đáy hình thang',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận diện mặt đáy hình tam giác (lều trại) hoặc hình thang (con đê, mương nước) dù khối đặt nằm ngang.',
              'Chú ý phần thực tế cần tính (ví dụ lều vải thường không tính mặt đáy tiếp xúc đất, hoặc tính đủ 2 mái + 2 cửa).',
            ],
            examplePromptMd: 'Một con mương dẫn nước có dạng lăng trụ đứng đáy hình thang (đáy lớn $4\\text{ m}$, đáy nhỏ $2\\text{ m}$, chiều cao mặt cắt $1{,}5\\text{ m}$), chiều dài mương $50\\text{ m}$. Tính thể tích nước tối đa chứa trong mương.',
            exampleSolutionMd:
              '$S_{\\text{đáy}} = \\frac{(4 + 2) \\cdot 1{,}5}{2} = 4{,}5\\text{ m}^2$. Thể tích mương: $V = 4{,}5 \\cdot 50 = 225\\text{ m}^3$.',
            practiceItems: [
              {
                id: 'g7-toan-c10-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một lều trại dạng lăng trụ đứng tam giác nằm ngang có mặt trước là tam giác đáy $3\\text{ m}$, cao $2\\text{ m}$, chiều dài lều $4\\text{ m}$. Tính thể tích không gian bên trong lều ($\\text{m}^3$).',
                hintMd: '$S_{\\text{đáy}} = \\frac{1}{2} \\cdot 3 \\cdot 2 = 3\\text{ m}^2$, chiều cao lăng trụ là chiều dài lều $4\\text{ m}$.',
                expectedAnswer: '12',
                solutionMd: '$V = \\left(\\frac{1}{2} \\cdot 3 \\cdot 2\\right) \\cdot 4 = 12\\text{ m}^3$.',
              },
              {
                id: 'g7-toan-c10-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một khối gỗ lăng trụ đứng đáy hình thang có hai đáy $5\\text{ cm}$ và $9\\text{ cm}$, chiều cao hình thang $4\\text{ cm}$. Biết thể tích khối gỗ là $280\\text{ cm}^3$, tính chiều cao lăng trụ (cm).',
                hintMd: 'Tính $S_{\\text{đáy}} = \\frac{(5+9)\\cdot 4}{2} = 28\\text{ cm}^2$, rồi lấy $h = V / S_{\\text{đáy}}$.',
                expectedAnswer: '10',
                solutionMd: '$S_{\\text{đáy}} = \\frac{(5+9)\\cdot 4}{2} = 28\\text{ cm}^2 \\Rightarrow h = \\frac{280}{28} = 10\\text{ cm}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Lăng trụ 7',
          title: 'Lều trại đặt nằm ngang: mặt đáy LÀ TAM GIÁC (dù nó đứng thẳng!), chiều cao lăng trụ là CHIỀU DÀI lều!',
          standardTime: 'Hay nhầm đáy với mặt nằm dưới đất',
          proTime: '5 giây',
          standardMd: 'Thấy mặt chữ nhật nằm dưới đất liền lấy làm mặt đáy → sai hoàn toàn công thức $V = S_{\\text{đáy}}\\cdot h$!',
          proMd: 'Hai mặt song song và bằng nhau (2 tam giác trước/sau của lều) MỚI LÀ HAI MẶT ĐÁY!',
          traps: ['Quên chia $2$ khi tính diện tích đáy tam giác hoặc hình thang.'],
        },
        quickChecks: [
          {
            id: 'g7-toan-c10-l2-q1',
            questionMd: 'Các mặt bên của hình lăng trụ đứng tam giác đều là hình:',
            options: ['Tam giác', 'Hình chữ nhật', 'Hình thang', 'Hình bình hành bất kì'],
            correctIdx: 1,
            explainMd: 'Mọi mặt bên của hình lăng trụ đứng đều là hình chữ nhật.',
          },
        ],
      },
    ],
  },
]
