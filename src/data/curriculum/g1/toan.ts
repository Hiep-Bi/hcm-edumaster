import type { CurriculumChapter } from '../../../types/curriculum'

export const G1_TOAN_CHAPTERS: CurriculumChapter[] = [
  // =========================================================================
  // HỌC KÌ 1
  // =========================================================================
  {
    id: 'g1-toan-c1',
    grade: 1,
    semester: 1,
    subjectCode: 'TOAN_TH',
    chapterNumber: 1,
    titleKntt: 'Các số từ 0 đến 10',
    titleCtst: 'Các số đến 10',
    ctstRef: 'Chủ đề 2 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Đếm, đọc, viết và so sánh các số từ 0 đến 10',
        titleCtst: 'Các số 0 đến 10 — Bằng nhau, nhiều hơn, ít hơn',
        estimatedMinutes: 15,
        summaryBullets: [
          'Dãy số từ bé đến lớn: $0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10$. Số $0$ là số bé nhất.',
          'So sánh hai số bằng các dấu: lớn hơn ($>$), bé hơn ($<$), bằng nhau ($=$).',
          'Khi đếm đồ vật, chỉ tay từng vật từ trái sang phải hoặc từ trên xuống dưới để không đếm sót.',
        ],
        formulas: [
          {
            label: 'Thứ tự tăng dần 0 → 10',
            latex: '0 < 1 < 2 < 3 < 4 < 5 < 6 < 7 < 8 < 9 < 10',
            note: 'Số đứng sau luôn lớn hơn số đứng trước 1 đơn vị',
          },
          {
            label: 'Mẹo nhớ dấu so sánh',
            latex: '\\text{Miệng cá sấu } (>, <) \\text{ luôn há về phía số lớn hơn}',
            note: 'Ví dụ: 8 > 5 và 3 < 7',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c1-l1-d1',
            typeName: 'Dạng 1: Đếm số lượng và so sánh bằng dấu >, <, =',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Xác định vị trí hai số trên dãy số $0, 1, 2, \\dots, 10$.',
              'Bước 2: Số đứng sau lớn hơn số đứng trước; cho đầu nhọn của dấu chỉ vào số bé hơn.',
            ],
            examplePromptMd: 'Điền dấu thích hợp ($>, <, =$) vào chỗ chấm: $7 \\dots 9$.',
            exampleSolutionMd:
              'Trên dãy số $0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10$, số $7$ đứng trước số $9$ nên $7$ bé hơn $9$.\n\nTa điền dấu $<$: **$7 < 9$**.',
            practiceItems: [
              {
                id: 'g1-toan-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền dấu thích hợp (`>`, `<` hoặc `=`) vào chỗ chấm: $8 \\dots 5$.',
                hintMd: 'Số $8$ đứng sau số $5$ trên dãy số nên $8$ lớn hơn $5$.',
                expectedAnswer: '>',
                solutionMd: 'Vì $8$ lớn hơn $5$ nên ta điền dấu **`>`** ($8 > 5$).',
              },
              {
                id: 'g1-toan-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tìm số **lớn nhất** trong các số sau: $4, 9, 2, 7$.',
                hintMd: 'So sánh vị trí từng số trên dãy từ $0$ đến $10$, số đứng xa nhất về bên phải là số lớn nhất.',
                expectedAnswer: '9',
                solutionMd: 'Sắp xếp từ bé đến lớn: $2 < 4 < 7 < 9$. Vậy số lớn nhất là **$9$**.',
              },
            ],
          },
          {
            id: 'g1-toan-c1-l1-d2',
            typeName: 'Dạng 2: Tìm số liền trước, liền sau và đếm số trong khoảng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Số liền trước bé hơn $1$ đơn vị; số liền sau lớn hơn $1$ đơn vị.',
              'Bước 2: Muốn tìm các số nằm giữa hai số, liệt kê lần lượt theo thứ tự tăng dần rồi đếm.',
            ],
            examplePromptMd: 'Số liền sau của số $6$ là số nào?',
            exampleSolutionMd:
              'Đếm tiếp sau $6$ là $7$.\n\nVậy số liền sau của $6$ là **$7$**.',
            practiceItems: [
              {
                id: 'g1-toan-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Số liền trước của số $10$ là số nào?',
                hintMd: 'Đếm lùi $1$ bước từ số $10$.',
                expectedAnswer: '9',
                solutionMd: 'Đếm lùi từ $10$ một đơn vị ta được số **$9$**.',
              },
              {
                id: 'g1-toan-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Có bao nhiêu số lớn hơn $3$ và bé hơn $8$?',
                hintMd: 'Liệt kê các số nằm giữa $3$ và $8$ trên dãy số.',
                expectedAnswer: '4',
                solutionMd:
                  'Các số lớn hơn $3$ và bé hơn $8$ là: $4, 5, 6, 7$. Đếm được tất cả **$4$** số.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Cá Sấu Tham Ăn',
          title: 'Không bao giờ viết ngược dấu > và <',
          standardTime: '30 giây',
          proTime: '5 giây',
          standardMd: 'Đọc thành lời "bảy bé hơn chín", rồi cố nhớ ký hiệu nào là dấu bé hơn.',
          proMd:
            'Tưởng tượng dấu $>$ và $<$ là **miệng cá sấu**: cá sấu tham ăn nên luôn **há miệng về phía số lớn hơn** (ví dụ $9 > 4$, $3 < 8$).',
          traps: [
            'Nhầm lẫn số $0$ lớn hơn số $1$: nhớ số $0$ nghĩa là không có gì, luôn bé nhất.',
            'Khi đề hỏi "lớn hơn $3$ và bé hơn $8$", không được tính cả số $3$ và số $8$.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c1-l1-qc1',
            questionMd: 'Số bé nhất trong các số từ $0$ đến $10$ là số nào?',
            options: ['$0$', '$1$', '$2$', '$10$'],
            correctIdx: 0,
            explainMd: 'Số $0$ đứng đầu tiên trong dãy số nên là số bé nhất.',
          },
          {
            id: 'g1-toan-c1-l1-qc2',
            questionMd: 'Dãy số nào được sắp xếp theo thứ tự từ **bé đến lớn**?',
            options: ['$6, 4, 2, 9$', '$2, 4, 6, 9$', '$9, 6, 4, 2$', '$2, 6, 4, 9$'],
            correctIdx: 1,
            explainMd: 'Vì $2 < 4 < 6 < 9$ nên thứ tự từ bé đến lớn là $2, 4, 6, 9$.',
          },
        ],
      },
      {
        id: 'g1-toan-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Tách – gộp số trong phạm vi 10',
        titleCtst: 'Tách – gộp số',
        estimatedMinutes: 15,
        summaryBullets: [
          'Tách số là chia một nhóm đồ vật thành hai nhóm nhỏ hơn (ví dụ: $8$ gồm $3$ và $5$).',
          'Gộp số là gom hai nhóm nhỏ lại thành một nhóm lớn hơn (ví dụ: gộp $4$ và $6$ được $10$).',
          'Thuộc bảng tách – gộp số đến $10$ giúp bé cộng trừ nhẩm cực nhanh mà không cần đếm ngón tay.',
        ],
        formulas: [
          {
            label: 'Sơ đồ tách – gộp',
            latex: '\\text{Gộp } a \\text{ và } b \\text{ được } c \\iff \\text{Tách } c \\text{ gồm } a \\text{ và } b',
            note: 'Nền tảng trực tiếp cho phép cộng và phép trừ',
          },
          {
            label: '5 cặp bạn thân gộp thành 10',
            latex: '(1,9),\\; (2,8),\\; (3,7),\\; (4,6),\\; (5,5)',
            note: 'Học thuộc 5 cặp này giúp tính nhẩm siêu tốc!',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c1-l2-d1',
            typeName: 'Dạng 1: Tách và gộp số theo sơ đồ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Xác định đề yêu cầu **gộp** (tìm số lớn) hay **tách** (tìm phần còn lại).',
              'Bước 2: Dùng ngón tay hoặc nhớ cặp số thân thuộc để điền số còn thiếu.',
            ],
            examplePromptMd: 'Tách $8$ gồm $3$ và mấy?',
            exampleSolutionMd:
              'Xòe $8$ ngón tay, gập bớt $3$ ngón tay, còn lại $5$ ngón tay.\n\nVậy tách $8$ gồm $3$ và **$5$**.',
            practiceItems: [
              {
                id: 'g1-toan-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Gộp $6$ và $4$ được số mấy?',
                hintMd: 'Nhớ cặp bạn thân của số $6$ để tạo thành $10$.',
                expectedAnswer: '10',
                solutionMd: 'Gộp $6$ và $4$ ta được **$10$** ($6 + 4 = 10$).',
              },
              {
                id: 'g1-toan-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tách $9$ gồm $2$ và mấy?',
                hintMd: 'Từ $2$ đếm thêm mấy bước nữa thì đến $9$?',
                expectedAnswer: '7',
                solutionMd: 'Vì $2$ và $7$ gộp lại bằng $9$ nên tách $9$ gồm $2$ và **$7$**.',
              },
            ],
          },
          {
            id: 'g1-toan-c1-l2-d2',
            typeName: 'Dạng 2: Tách số theo điều kiện (bằng nhau, hơn kém)',
            level: 'NANG_CAO',
            methodSteps: [
              'Bước 1: Liệt kê nhanh các cách tách số đã cho thành 2 phần.',
              'Bước 2: Chọn cặp thỏa mãn đúng yêu cầu (hai phần bằng nhau hoặc hơn kém nhau $1$ đơn vị).',
            ],
            examplePromptMd: 'Tách $10$ thành hai số giống nhau. Mỗi số là mấy?',
            exampleSolutionMd:
              'Các cách tách $10$ gồm: $(1,9), (2,8), (3,7), (4,6), (5,5)$.\n\nHai số giống nhau là $5$ và $5$. Vậy mỗi số là **$5$**.',
            practiceItems: [
              {
                id: 'g1-toan-c1-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Tách $8$ thành hai số bằng nhau. Mỗi số là mấy?',
                hintMd: 'Chia đều $8$ viên kẹo cho $2$ bạn, mỗi bạn được mấy viên?',
                expectedAnswer: '4',
                solutionMd: 'Vì gộp $4$ và $4$ được $8$ nên mỗi số là **$4$**.',
              },
              {
                id: 'g1-toan-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Tách $7$ thành hai số sao cho một số lớn hơn số kia $1$ đơn vị. Hỏi số lớn hơn là số mấy?',
                hintMd: 'Thử các cặp tách $7$: $(1,6), (2,5), (3,4)$. Cặp nào hơn kém nhau $1$?',
                expectedAnswer: '4',
                solutionMd:
                  'Tách $7$ gồm $4$ và $3$. Ta thấy $4$ lớn hơn $3$ đúng $1$ đơn vị. Vậy số lớn hơn là **$4$**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bài Thơ Bạn Thân 10',
          title: 'Thuộc 5 cặp gộp thành 10 chỉ trong 10 giây',
          standardTime: '40 giây',
          proTime: '5 giây',
          standardMd: 'Mỗi lần tách $10$ lại xòe cả hai bàn tay ra đếm từng ngón từ $1$ đến $10$.',
          proMd:
            'Đọc vè vui: *"Một đi với chín, hai dính với tám, ba bám với bảy, bốn nhảy với sáu, năm nấu với năm"* — gặp số nào bật ngay bạn thân của nó!',
          traps: [
            'Nhầm tách $9$ với tách $10$: ví dụ nhầm $9$ gồm $3$ và $7$ (thực ra $3$ và $7$ là $10$, còn $9$ là $3$ và $6$).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c1-l2-qc1',
            questionMd: 'Gộp $3$ và $7$ ta được số mấy?',
            options: ['$8$', '$9$', '$10$', '$4$'],
            correctIdx: 2,
            explainMd: '$3$ và $7$ là cặp bạn thân gộp thành $10$.',
          },
          {
            id: 'g1-toan-c1-l2-qc2',
            questionMd: 'Tách $6$ gồm $4$ và mấy?',
            options: ['$2$', '$3$', '$1$', '$10$'],
            correctIdx: 0,
            explainMd: 'Gộp $4$ và $2$ được $6$, nên tách $6$ gồm $4$ và $2$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-toan-c2',
    grade: 1,
    semester: 1,
    subjectCode: 'TOAN_TH',
    chapterNumber: 2,
    titleKntt: 'Phép cộng, phép trừ trong phạm vi 10',
    titleCtst: 'Phép cộng, phép trừ trong phạm vi 10',
    ctstRef: 'Chủ đề 3 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Phép cộng trong phạm vi 10 & viết phép cộng từ tình huống',
        titleCtst: 'Phép cộng — Phép cộng trong phạm vi 10',
        estimatedMinutes: 15,
        summaryBullets: [
          'Phép cộng ($+$) dùng khi ta **gộp lại** hoặc **thêm vào** (ví dụ: có $4$ quả, thêm $3$ quả thành $4 + 3 = 7$).',
          'Đổi chỗ hai số trong phép cộng thì kết quả không đổi: $3 + 5 = 5 + 3 = 8$.',
          'Bất kì số nào cộng với $0$ cũng bằng chính số đó: $a + 0 = 0 + a = a$.',
        ],
        formulas: [
          {
            label: 'Tính chất đổi chỗ',
            latex: 'a + b = b + a',
            note: 'Luôn lấy số lớn cộng số bé cho dễ đếm thêm',
          },
          {
            label: 'Cộng với số 0',
            latex: 'a + 0 = 0 + a = a',
            note: 'Không thêm gì thì số lượng giữ nguyên',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c2-l1-d1',
            typeName: 'Dạng 1: Tính nhẩm phép cộng trong phạm vi 10',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Giữ số lớn hơn ở trong đầu.',
              'Bước 2: Đếm thêm theo số bé hơn (hoặc nhớ bảng gộp số).',
            ],
            examplePromptMd: 'Tính nhẩm: $3 + 6$.',
            exampleSolutionMd:
              'Đổi chỗ thành $6 + 3$. Giữ $6$ trong đầu, đếm thêm $3$ bước: $7, 8, 9$.\n\nVậy $3 + 6 = \\mathbf{9}$.',
            practiceItems: [
              {
                id: 'g1-toan-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính nhẩm: $6 + 3 = ?$',
                hintMd: 'Giữ $6$ trong đầu, đếm thêm $3$ bước: $7, 8, 9$.',
                expectedAnswer: '9',
                solutionMd: 'Ta có $6 + 3 = \\mathbf{9}$.',
              },
              {
                id: 'g1-toan-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính nhẩm: $4 + 6 = ?$',
                hintMd: 'Nhớ cặp bạn thân $4$ và $6$.',
                expectedAnswer: '10',
                solutionMd: 'Ta có $4 + 6 = \\mathbf{10}$.',
              },
            ],
          },
          {
            id: 'g1-toan-c2-l1-d2',
            typeName: 'Dạng 2: Viết phép cộng từ tình huống & cộng liên tiếp 3 số',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Tìm từ khóa "thêm", "cả hai", "tất cả" để xác định phép cộng.',
              'Bước 2: Với phép cộng $3$ số, tính lần lượt từ trái sang phải.',
            ],
            examplePromptMd: 'Trên bàn có $4$ quả táo, mẹ đặt thêm $3$ quả táo. Hỏi có tất cả bao nhiêu quả táo?',
            exampleSolutionMd:
              'Viết phép tính cộng: $4 + 3 = 7$.\n\nVậy có tất cả **$7$** quả táo.',
            practiceItems: [
              {
                id: 'g1-toan-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lan có $5$ cái bút chì, mẹ mua thêm $4$ cái bút chì nữa. Hỏi Lan có tất cả bao nhiêu cái bút chì?',
                hintMd: 'Có từ "thêm" và "tất cả" nên ta làm phép cộng $5 + 4$.',
                expectedAnswer: '9',
                solutionMd: 'Số bút chì Lan có tất cả là: $5 + 4 = \\mathbf{9}$ (cái).',
              },
              {
                id: 'g1-toan-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính: $2 + 3 + 4 = ?$',
                hintMd: 'Tính từ trái sang phải: lấy $2 + 3$ trước rồi cộng tiếp với $4$.',
                expectedAnswer: '9',
                solutionMd: 'Ta có $2 + 3 = 5$, sau đó $5 + 4 = \\mathbf{9}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Đếm Thêm Từ Số Lớn',
          title: 'Cộng nhanh gấp đôi nhờ đổi chỗ',
          standardTime: '20 giây',
          proTime: '5 giây',
          standardMd: 'Gặp $2 + 7$, xòe $2$ ngón rồi cố đếm thêm $7$ ngón rất lâu và dễ nhầm.',
          proMd:
            'Đổi thành $7 + 2$: **giữ số lớn $7$ trong đầu**, chỉ cần bật $2$ ngón tay đếm tiếp "$8, 9$" là ra ngay!',
          traps: [
            'Đếm luôn cả số ban đầu khi đếm thêm: $7 + 2$ phải đếm "$8, 9$", không được đếm "$7, 8$".',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c2-l1-qc1',
            questionMd: 'Kết quả của phép tính $7 + 0$ là bao nhiêu?',
            options: ['$0$', '$7$', '$8$', '$6$'],
            correctIdx: 1,
            explainMd: 'Mọi số cộng với $0$ đều bằng chính nó: $7 + 0 = 7$.',
          },
          {
            id: 'g1-toan-c2-l1-qc2',
            questionMd: 'Phép tính nào sau đây có kết quả bằng $10$?',
            options: ['$5 + 4$', '$3 + 6$', '$6 + 4$', '$2 + 7$'],
            correctIdx: 2,
            explainMd: 'Ta có $6 + 4 = 10$ (các phép tính còn lại đều bằng $9$).',
          },
        ],
      },
      {
        id: 'g1-toan-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Phép trừ trong phạm vi 10 & mối quan hệ cộng – trừ',
        titleCtst: 'Phép trừ — Phép trừ trong phạm vi 10',
        estimatedMinutes: 15,
        summaryBullets: [
          'Phép trừ ($-$) dùng khi ta **bớt đi, ăn hết, bay đi, cho đi** để tìm phần còn lại.',
          'Một số trừ đi $0$ bằng chính nó ($a - 0 = a$); một số trừ đi chính nó bằng $0$ ($a - a = 0$).',
          'Từ $1$ phép cộng ($3 + 6 = 9$), ta viết ngay được $2$ phép trừ tương ứng ($9 - 3 = 6$ và $9 - 6 = 3$).',
        ],
        formulas: [
          {
            label: 'Hai phép trừ đặc biệt',
            latex: 'a - 0 = a \\quad ; \\quad a - a = 0',
            note: 'Trừ 0 giữ nguyên, trừ chính mình còn 0',
          },
          {
            label: 'Gia đình phép tính cộng – trừ',
            latex: 'a + b = c \\Rightarrow c - a = b \\;\\text{ và }\\; c - b = a',
            note: 'Dùng phép cộng ngược để kiểm tra kết quả phép trừ',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c2-l2-d1',
            typeName: 'Dạng 1: Tính nhẩm phép trừ trong phạm vi 10',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Nhớ bảng tách số (ví dụ $10$ gồm $3$ và $7$) hoặc đếm lùi.',
              'Bước 2: Thử lại bằng cách lấy kết quả cộng số bị trừ đi xem có ra số ban đầu không.',
            ],
            examplePromptMd: 'Tính nhẩm: $9 - 4$.',
            exampleSolutionMd:
              'Tách $9$ gồm $4$ và $5$.\n\nVậy $9 - 4 = \\mathbf{5}$ (kiểm tra: $5 + 4 = 9$, đúng!).',
            practiceItems: [
              {
                id: 'g1-toan-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính nhẩm: $10 - 3 = ?$',
                hintMd: 'Bạn thân của $3$ để gộp thành $10$ là số mấy?',
                expectedAnswer: '7',
                solutionMd: 'Vì $3 + 7 = 10$ nên $10 - 3 = \\mathbf{7}$.',
              },
              {
                id: 'g1-toan-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính nhẩm: $8 - 5 = ?$',
                hintMd: 'Tách $8$ gồm $5$ và mấy?',
                expectedAnswer: '3',
                solutionMd: 'Vì $5 + 3 = 8$ nên $8 - 5 = \\mathbf{3}$.',
              },
            ],
          },
          {
            id: 'g1-toan-c2-l2-d2',
            typeName: 'Dạng 2: Tình huống thực tế & dãy phép tính cộng trừ kết hợp',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Đọc kỹ tình huống: "bay đi / cho đi / bớt đi" là trừ, "bay tới / thêm vào" là cộng.',
              'Bước 2: Với dãy $2$ phép tính, luôn tính từ trái sang phải.',
            ],
            examplePromptMd: 'Tính: $8 - 3 + 4$.',
            exampleSolutionMd:
              'Tính lần lượt từ trái sang phải: $8 - 3 = 5$, rồi $5 + 4 = \\mathbf{9}$.',
            practiceItems: [
              {
                id: 'g1-toan-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trên cành có $9$ con chim, sau đó $4$ con bay đi. Hỏi trên cành còn lại bao nhiêu con chim?',
                hintMd: 'Có $4$ con bay đi nên làm phép trừ $9 - 4$.',
                expectedAnswer: '5',
                solutionMd: 'Số con chim còn lại là: $9 - 4 = \\mathbf{5}$ (con).',
              },
              {
                id: 'g1-toan-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính: $10 - 4 + 2 = ?$',
                hintMd: 'Tính $10 - 4$ trước, rồi lấy kết quả cộng thêm $2$.',
                expectedAnswer: '8',
                solutionMd: 'Ta có $10 - 4 = 6$, sau đó $6 + 2 = \\mathbf{8}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Cộng Ngược Soi Trừ',
          title: 'Kiểm tra phép trừ sai hay đúng trong 3 giây',
          standardTime: '25 giây',
          proTime: '5 giây',
          standardMd: 'Làm xong $9 - 6 = 4$ mà không kiểm tra lại nên mất điểm oan.',
          proMd:
            'Lấy **kết quả vừa tính + số trừ**: nếu bằng số đầu tiên là chuẩn! Ví dụ $10 - 4 = 6$, nhẩm $6 + 4 = 10$ → chắc chắn đúng.',
          traps: [
            'Tính sai thứ tự trong dãy $10 - 4 + 2$: KHÔNG được lấy $4 + 2 = 6$ trước rồi trừ; phải tính từ trái sang phải!',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c2-l2-qc1',
            questionMd: 'Kết quả của phép tính $9 - 9$ bằng bao nhiêu?',
            options: ['$0$', '$1$', '$9$', '$10$'],
            correctIdx: 0,
            explainMd: 'Một số trừ đi chính nó luôn bằng $0$: $9 - 9 = 0$.',
          },
          {
            id: 'g1-toan-c2-l2-qc2',
            questionMd: 'Kết quả đúng của dãy phép tính $8 - 2 - 3$ là:',
            options: ['$2$', '$3$', '$4$', '$5$'],
            correctIdx: 1,
            explainMd: 'Tính từ trái sang phải: $8 - 2 = 6$, tiếp theo $6 - 3 = 3$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-toan-c3',
    grade: 1,
    semester: 1,
    subjectCode: 'TOAN_TH',
    chapterNumber: 3,
    titleKntt: 'Làm quen với một số hình phẳng & hình khối',
    titleCtst: 'Làm quen với một số hình',
    ctstRef: 'Chủ đề 1 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Nhận biết hình tròn, hình vuông, hình tam giác, hình chữ nhật',
        titleCtst: 'Hình tròn — Hình tam giác — Hình vuông — Hình chữ nhật',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Hình tròn** có đường viền cong khép kín, không có cạnh thẳng, không có góc nhọn (giống cái đĩa, bánh xe).',
          '**Hình tam giác** có đúng $3$ cạnh thẳng và $3$ góc (giống chiếc khăn quàng, cờ đuôi nheo).',
          '**Hình vuông** có $4$ cạnh dài bằng nhau; **hình chữ nhật** có $4$ cạnh gồm $2$ cạnh dài và $2$ cạnh ngắn (giống bảng đen, quyển vở).',
        ],
        formulas: [
          {
            label: 'Số cạnh các hình phẳng',
            latex: '\\text{Tròn: } 0 \\;|\\; \\text{Tam giác: } 3 \\;|\\; \\text{Vuông \& Chữ nhật: } 4',
            note: 'Phân biệt vuông và chữ nhật bằng độ dài 4 cạnh',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c3-l1-d1',
            typeName: 'Dạng 1: Nhận diện đặc điểm hình phẳng qua đồ vật thực tế',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Quan sát đường viền (cong hay thẳng) và đếm số cạnh.',
              'Bước 2: Nếu có $4$ cạnh, kiểm tra xem $4$ cạnh có bằng nhau không (bằng nhau là hình vuông, có dài – ngắn là hình chữ nhật).',
            ],
            examplePromptMd: 'Mặt cái bảng lớp học và mặt chiếc bánh chưng vuông lần lượt có dạng hình gì?',
            exampleSolutionMd:
              'Mặt bảng lớp học có $2$ cạnh dài, $2$ cạnh ngắn nên là **hình chữ nhật**.\n\nMặt chiếc bánh chưng vuông có $4$ cạnh bằng nhau nên là **hình vuông**.',
            practiceItems: [
              {
                id: 'g1-toan-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mỗi hình tam giác có mấy cạnh thẳng?',
                hintMd: '"Tam" có nghĩa là ba!',
                expectedAnswer: '3',
                solutionMd: 'Hình tam giác luôn có đúng **$3$** cạnh thẳng.',
              },
              {
                id: 'g1-toan-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hình tròn có bao nhiêu cạnh thẳng?',
                hintMd: 'Đường viền hình tròn là đường cong khép kín, không có cạnh thẳng.',
                expectedAnswer: '0',
                solutionMd: 'Hình tròn không có cạnh thẳng nào, vậy số cạnh thẳng là **$0$**.',
              },
            ],
          },
          {
            id: 'g1-toan-c3-l1-d2',
            typeName: 'Dạng 2: Đếm số hình phẳng ghép lồng nhau',
            level: 'NANG_CAO',
            methodSteps: [
              'Bước 1: Đếm các **hình đơn** (hình nhỏ) trước và đánh số $1, 2, 3, \\dots$ vào từng mảnh.',
              'Bước 2: Ghép $2$ mảnh, $3$ mảnh liền nhau xem có tạo thành thêm **hình lớn** nào không rồi cộng lại.',
            ],
            examplePromptMd: 'Một hình chữ nhật được kẻ $1$ đoạn thẳng chia thành $2$ hình chữ nhật nhỏ. Hỏi có tất cả bao nhiêu hình chữ nhật?',
            exampleSolutionMd:
              'Có $2$ hình chữ nhật nhỏ (hình 1 và hình 2), và ghép cả hai lại được $1$ hình chữ nhật lớn.\n\nTổng cộng có $2 + 1 = \\mathbf{3}$ hình chữ nhật.',
            practiceItems: [
              {
                id: 'g1-toan-c3-l1-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Ghép $2$ hình vuông nhỏ sát cạnh nhau thành $1$ hình chữ nhật lớn. Hỏi trong hình vẽ đó có tất cả bao nhiêu hình vuông?',
                hintMd: 'Ghép $2$ hình vuông chỉ tạo thành hình chữ nhật (dài hơn rộng), không tạo thêm hình vuông lớn.',
                expectedAnswer: '2',
                solutionMd: 'Chỉ có đúng **$2$** hình vuông nhỏ ban đầu (hình lớn là hình chữ nhật).',
              },
              {
                id: 'g1-toan-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một hình tam giác lớn được kẻ $1$ đoạn thẳng từ đỉnh xuống cạnh đáy, chia thành $2$ hình tam giác nhỏ. Hỏi có tất cả bao nhiêu hình tam giác?',
                hintMd: 'Đừng quên đếm cả hình tam giác lớn bao ngoài cùng!',
                expectedAnswer: '3',
                solutionMd: 'Gồm $2$ hình tam giác nhỏ và $1$ hình tam giác lớn. Tổng cộng: $2 + 1 = \\mathbf{3}$ hình tam giác.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Đánh Số Đếm Hình',
          title: 'Đếm hình lồng nhau không bao giờ sót hình lớn',
          standardTime: '45 giây',
          proTime: '15 giây',
          standardMd: 'Chỉ nhìn lướt rồi đếm các hình nhỏ bên trong, quên mất hình lớn ghép từ các hình nhỏ.',
          proMd:
            'Ghi số `1`, `2`, `3` vào từng ô nhỏ → Đếm **hình 1 mảnh** trước, sau đó đếm **hình ghép 2 mảnh**, rồi **hình to nhất** bao ngoài.',
          traps: [
            'Hình vuông bị xoay nghiêng (như hình thoi) vẫn là **hình vuông** nếu $4$ cạnh bằng nhau và có $4$ góc vuông!',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c3-l1-qc1',
            questionMd: 'Hình phẳng nào có $4$ cạnh dài bằng nhau?',
            options: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật có cạnh dài và cạnh ngắn'],
            correctIdx: 1,
            explainMd: 'Hình vuông có $4$ cạnh đều dài bằng nhau.',
          },
          {
            id: 'g1-toan-c3-l1-qc2',
            questionMd: 'Trang giấy trong quyển vở học sinh thường có dạng hình gì?',
            options: ['Hình tròn', 'Hình tam giác', 'Hình vuông', 'Hình chữ nhật'],
            correctIdx: 3,
            explainMd: 'Trang vở có $2$ cạnh dài và $2$ cạnh ngắn nên có dạng hình chữ nhật.',
          },
        ],
      },
      {
        id: 'g1-toan-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Khối lập phương, khối hộp chữ nhật & xếp ghép hình',
        titleCtst: 'Khối hộp chữ nhật — Khối lập phương',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Khối lập phương** có $6$ mặt đều là hình vuông bằng nhau (ví dụ: con xúc xắc, khối rubik).',
          '**Khối hộp chữ nhật** có $6$ mặt, thường có mặt là hình chữ nhật (ví dụ: hộp sữa tươi, viên gạch, hộp bút).',
          'Hình phẳng thì dẹt (nằm trên mặt giấy), còn hình khối thì nổi lên và cầm nắm được trong tay.',
        ],
        formulas: [
          {
            label: 'Đặc điểm hình khối Lớp 1',
            latex: '\\text{Khối lập phương: } 6 \\text{ mặt vuông} \\quad | \\quad \\text{Khối hộp chữ nhật: } 6 \\text{ mặt hộp}',
            note: 'Cả hai đều có 6 mặt phẳng nên xếp chồng lên nhau rất vững',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c3-l2-d1',
            typeName: 'Dạng 1: Phân biệt khối lập phương và khối hộp chữ nhật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Quan sát các mặt của đồ vật xem tất cả có vuông đều như nhau không.',
              'Bước 2: Tất cả $6$ mặt vuông đều là **khối lập phương**; có mặt dài hơn là **khối hộp chữ nhật**.',
            ],
            examplePromptMd: 'Con xúc xắc và hộp sữa tươi có dạng khối gì?',
            exampleSolutionMd:
              'Con xúc xắc có $6$ mặt vuông bằng nhau nên là **khối lập phương**.\n\nHộp sữa tươi có mặt hình chữ nhật nên là **khối hộp chữ nhật**.',
            practiceItems: [
              {
                id: 'g1-toan-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mỗi khối lập phương có bao nhiêu mặt hình vuông?',
                hintMd: 'Gồm $4$ mặt xung quanh, $1$ mặt trên và $1$ mặt dưới.',
                expectedAnswer: '6',
                solutionMd: 'Mỗi khối lập phương có đúng **$6$** mặt hình vuông bằng nhau.',
              },
              {
                id: 'g1-toan-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Mỗi khối hộp chữ nhật có tất cả bao nhiêu mặt?',
                hintMd: 'Giống chiếc hộp quà gồm mặt trên, mặt dưới và $4$ mặt xung quanh.',
                expectedAnswer: '6',
                solutionMd: 'Mỗi khối hộp chữ nhật cũng có tất cả **$6$** mặt.',
              },
            ],
          },
          {
            id: 'g1-toan-c3-l2-d2',
            typeName: 'Dạng 2: Đếm số khối lập phương trong hình xếp chồng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Đếm số khối theo **từng tầng** (tầng trên trước, tầng dưới sau) hoặc theo từng cột.',
              'Bước 2: Lưu ý khối ở tầng trên phải có khối đỡ ngay bên dưới nó (dù bị khuất).',
            ],
            examplePromptMd: 'Bé xếp một tòa tháp gồm tầng dưới có $4$ khối lập phương, tầng trên có $2$ khối lập phương. Hỏi bé dùng tất cả mấy khối?',
            exampleSolutionMd:
              'Cộng số khối ở hai tầng: $4 + 2 = \\mathbf{6}$ khối lập phương.',
            practiceItems: [
              {
                id: 'g1-toan-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nam xếp $3$ khối lập phương ở hàng dưới và đặt $2$ khối chồng lên ở hàng trên. Hỏi Nam đã dùng tất cả bao nhiêu khối lập phương?',
                hintMd: 'Cộng số khối hàng dưới với số khối hàng trên.',
                expectedAnswer: '5',
                solutionMd: 'Tổng số khối lập phương Nam đã dùng là: $3 + 2 = \\mathbf{5}$ (khối).',
              },
              {
                id: 'g1-toan-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Để xếp thành một khối lập phương lớn gồm $2$ tầng, mỗi tầng có $4$ khối lập phương nhỏ, cần tất cả bao nhiêu khối nhỏ?',
                hintMd: 'Lấy số khối tầng dưới cộng với số khối tầng trên: $4 + 4$.',
                expectedAnswer: '8',
                solutionMd: 'Cần tất cả: $4 + 4 = \\mathbf{8}$ khối lập phương nhỏ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Đếm Khối Theo Tầng',
          title: 'Không bao giờ quên khối bị che khuất',
          standardTime: '40 giây',
          proTime: '15 giây',
          standardMd: 'Chỉ đếm những khối nhìn thấy bằng mắt thường nên hay thiếu khối nằm lót bên dưới.',
          proMd:
            'Nhớ quy tắc **"Không bay lơ lửng"**: cứ thấy $1$ khối ở tầng $2$ thì chắc chắn ngay dưới chân nó có $1$ khối ở tầng $1$ đỡ lên!',
          traps: [
            'Nhầm tên gọi giữa **hình vuông** (phẳng) và **khối lập phương** (khối 3D).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c3-l2-qc1',
            questionMd: 'Đồ vật nào sau đây có dạng **khối lập phương**?',
            options: ['Con xúc xắc (khối rubik)', 'Quả bóng đá', 'Viên gạch xây nhà', 'Cái bánh xe'],
            correctIdx: 0,
            explainMd: 'Con xúc xắc và khối rubik có $6$ mặt đều là hình vuông nên là khối lập phương.',
          },
          {
            id: 'g1-toan-c3-l2-qc2',
            questionMd: 'Hộp sữa tươi (dạng hộp giấy chữ nhật) có dạng hình khối nào?',
            options: ['Hình chữ nhật', 'Khối lập phương', 'Khối hộp chữ nhật', 'Hình tròn'],
            correctIdx: 2,
            explainMd: 'Hộp sữa cầm nắm được (dạng 3D) và có các mặt hình chữ nhật nên là khối hộp chữ nhật.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-toan-c4',
    grade: 1,
    semester: 1,
    subjectCode: 'TOAN_TH',
    chapterNumber: 4,
    titleKntt: 'Ôn tập & Toán tư duy Học kì 1',
    titleCtst: 'Ôn tập học kì 1',
    ctstRef: 'Ôn tập cuối học kì 1 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Ôn tập tính nhẩm, điền số vào ô trống & so sánh biểu thức',
        titleCtst: 'Ôn tập phép cộng, phép trừ trong phạm vi 10',
        estimatedMinutes: 15,
        summaryBullets: [
          'Muốn tìm số trong ô trống $a + \\Box = c$, ta tách $c$ gồm $a$ và số cần tìm (hoặc lấy $c - a$).',
          'Muốn so sánh hai phép tính (ví dụ $4 + 5$ và $10 - 2$), ta tính kết quả từng bên trước rồi mới điền dấu $>, <, =$.',
          'Kiểm tra lại bằng cách thay số vừa tìm vào ô trống xem phép tính có đúng không.',
        ],
        formulas: [
          {
            label: 'Tìm số còn thiếu',
            latex: 'a + \\Box = c \\Rightarrow \\Box = c - a \\quad ; \\quad \\Box - a = b \\Rightarrow \\Box = a + b',
            note: 'Thay lại số vào ô trống để chắc chắn đúng 100%',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c4-l1-d1',
            typeName: 'Dạng 1: Điền số thích hợp vào ô trống',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Nhẩm bảng tách – gộp số để tìm số điền vào $\\Box$.',
              'Bước 2: Thay số đó vào phép tính ban đầu để kiểm tra lại.',
            ],
            examplePromptMd: 'Điền số thích hợp vào ô trống: $4 + \\Box = 9$.',
            exampleSolutionMd:
              'Tách $9$ gồm $4$ và $5$.\n\nThử lại: $4 + 5 = 9$ (đúng). Vậy số cần điền là **$5$**.',
            practiceItems: [
              {
                id: 'g1-toan-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền số thích hợp vào ô trống: $3 + \\Box = 10$.',
                hintMd: 'Nhớ cặp bạn thân của $3$ để gộp thành $10$.',
                expectedAnswer: '7',
                solutionMd: 'Vì $3 + 7 = 10$ nên số cần điền là **$7$**.',
              },
              {
                id: 'g1-toan-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền số thích hợp vào ô trống: $9 - \\Box = 4$.',
                hintMd: 'Tách $9$ gồm $4$ và mấy?',
                expectedAnswer: '5',
                solutionMd: 'Vì $9 - 5 = 4$ nên số cần điền là **$5$**.',
              },
            ],
          },
          {
            id: 'g1-toan-c4-l1-d2',
            typeName: 'Dạng 2: So sánh hai biểu thức & tìm số thỏa mãn bất đẳng thức',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Tính kết quả vế trái và vế phải rồi viết nhỏ bằng bút chì bên dưới.',
              'Bước 2: So sánh hai kết quả đó để điền dấu hoặc chọn số thích hợp.',
            ],
            examplePromptMd: 'Điền dấu thích hợp ($>, <, =$) vào chỗ chấm: $5 + 3 \\dots 10 - 1$.',
            exampleSolutionMd:
              'Vế trái: $5 + 3 = 8$. Vế phải: $10 - 1 = 9$.\n\nVì $8 < 9$ nên ta điền dấu **`<`** ($5 + 3 < 10 - 1$).',
            practiceItems: [
              {
                id: 'g1-toan-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền dấu (`>`, `<` hoặc `=`) vào chỗ chấm: $4 + 5 \\dots 10 - 2$.',
                hintMd: 'Tính riêng $4 + 5$ và $10 - 2$ rồi so sánh hai số vừa tính.',
                expectedAnswer: '>',
                solutionMd: 'Ta có $4 + 5 = 9$ và $10 - 2 = 8$. Vì $9 > 8$ nên điền dấu **`>`**.',
              },
              {
                id: 'g1-toan-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số **lớn nhất** điền vào ô trống sao cho $6 + \\Box < 10$.',
                hintMd: 'Số lớn nhất bé hơn $10$ là $9$. Vậy cần $6 + \\Box = 9$.',
                expectedAnswer: '3',
                solutionMd:
                  'Để $6 + \\Box < 10$ thì $6 + \\Box$ lớn nhất là $9$. Vì $6 + 3 = 9 < 10$ nên số lớn nhất cần tìm là **$3$**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Ghi Kết Quả Nhỏ Dưới Chân',
          title: 'So sánh phép tính chuẩn 100%, không nhầm lẫn trong đầu',
          standardTime: '30 giây',
          proTime: '10 giây',
          standardMd: 'Nhẩm cùng lúc cả hai phép tính trong đầu nên tính xong bên phải lại quên mất kết quả bên trái.',
          proMd:
            'Dùng bút chì **viết nhẹ kết quả ngay dưới mỗi phép tính** (ví dụ viết $9$ dưới $4+5$, viết $8$ dưới $10-2$), rồi chỉ việc so sánh $9$ và $8$!',
          traps: [
            'Gặp $\\Box - 3 = 6$ rất dễ lấy nhầm $6 - 3 = 3$. Luôn nhớ: số đứng đầu phép trừ là số lớn nhất nên phải gộp $6 + 3 = 9$!',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c4-l1-qc1',
            questionMd: 'Số cần điền vào ô trống của phép tính $\\Box - 3 = 6$ là:',
            options: ['$3$', '$4$', '$8$', '$9$'],
            correctIdx: 3,
            explainMd: 'Thử lại: $9 - 3 = 6$. Vậy ô trống là $9$.',
          },
          {
            id: 'g1-toan-c4-l1-qc2',
            questionMd: 'Điền dấu đúng vào chỗ chấm: $7 + 2 \\dots 9 - 0$.',
            options: ['$>$', '$<$', '$=$', 'Không so sánh được'],
            correctIdx: 2,
            explainMd: 'Ta có $7 + 2 = 9$ và $9 - 0 = 9$, nên điền dấu $=$.',
          },
        ],
      },
      {
        id: 'g1-toan-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Toán tư duy: Dãy số quy luật, cân bằng & xếp hàng',
        titleCtst: 'Em vui học Toán — Tư duy logic HK1',
        estimatedMinutes: 20,
        summaryBullets: [
          'Dãy số quy luật thường tăng đều (cộng thêm $1$, cộng thêm $2$) hoặc giảm đều (bớt đi $1$, bớt đi $2$).',
          'Bài toán xếp hàng: nhớ **cộng thêm $1$** là chính bản thân bạn ở giữa!',
          'Bài toán cân bằng hai bên: tổng bên trái phải bằng tổng bên phải.',
        ],
        formulas: [
          {
            label: 'Công thức bài toán xếp hàng',
            latex: '\\text{Tổng số bạn} = \\text{Số bạn trước} + 1 + \\text{Số bạn sau}',
            note: 'Số 1 chính là bản thân bạn đang đứng trong hàng',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c4-l2-d1',
            typeName: 'Dạng 1: Tìm số còn thiếu trong dãy số quy luật',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: So sánh hai số đứng liền nhau xem tăng thêm mấy hay giảm đi mấy.',
              'Bước 2: Áp dụng đúng quy luật đó để tính số tiếp theo.',
            ],
            examplePromptMd: 'Tìm số tiếp theo của dãy số: $0, 2, 4, 6, \\dots$',
            exampleSolutionMd:
              'Ta thấy: $0 + 2 = 2$; $2 + 2 = 4$; $4 + 2 = 6$. Quy luật là mỗi số sau hơn số trước $2$ đơn vị.\n\nVậy số tiếp theo là $6 + 2 = \\mathbf{8}$.',
            practiceItems: [
              {
                id: 'g1-toan-c4-l2-d1-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số tiếp theo của dãy số lẻ: $1, 3, 5, 7, \\dots$',
                hintMd: 'Mỗi số đứng sau lớn hơn số đứng trước mấy đơn vị?',
                expectedAnswer: '9',
                solutionMd: 'Quy luật cộng thêm $2$: $7 + 2 = \\mathbf{9}$.',
              },
              {
                id: 'g1-toan-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số còn thiếu trong dãy số giảm dần: $10, 8, 6, \\dots, 2$.',
                hintMd: 'Mỗi số giảm đi $2$ đơn vị: $10 - 2 = 8$, $8 - 2 = 6$, tiếp theo là $6 - 2$.',
                expectedAnswer: '4',
                solutionMd: 'Quy luật trừ đi $2$: $6 - 2 = \\mathbf{4}$ (kiểm tra: $4 - 2 = 2$, đúng!).',
              },
            ],
          },
          {
            id: 'g1-toan-c4-l2-d2',
            typeName: 'Dạng 2: Toán tư duy xếp hàng & cân bằng hai bên',
            level: 'NANG_CAO',
            methodSteps: [
              'Bước 1: Vẽ sơ đồ bằng các chấm tròn nhỏ để hình dung rõ ràng.',
              'Bước 2: Đếm tổng hoặc cân bằng sao cho hai vế có tổng bằng nhau.',
            ],
            examplePromptMd: 'Trong hàng có $2$ bạn đứng trước An và $3$ bạn đứng sau An. Hỏi cả hàng có mấy bạn?',
            exampleSolutionMd:
              'Cả hàng gồm $2$ bạn trước An, chính bạn An ($1$ bạn), và $3$ bạn sau An.\n\nTổng cộng: $2 + 1 + 3 = \\mathbf{6}$ bạn.',
            practiceItems: [
              {
                id: 'g1-toan-c4-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Xếp hàng vào lớp, trước Minh có $3$ bạn, sau Minh có $4$ bạn. Hỏi hàng đó có tất cả bao nhiêu bạn?',
                hintMd: 'Đừng quên tính cả bạn Minh: $3 + 1 + 4$.',
                expectedAnswer: '8',
                solutionMd: 'Tổng số bạn trong hàng là: $3 + 1 + 4 = \\mathbf{8}$ (bạn).',
              },
              {
                id: 'g1-toan-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Hai chiếc đĩa cần có số kẹo bằng nhau. Đĩa trái có $4 + 3$ cái kẹo, đĩa phải đang có $5$ cái kẹo. Hỏi cần thêm mấy cái kẹo vào đĩa phải?',
                hintMd: 'Tính tổng kẹo đĩa trái ($4 + 3 = 7$), rồi xem $5$ thêm mấy thì bằng $7$.',
                expectedAnswer: '2',
                solutionMd: 'Đĩa trái có $4 + 3 = 7$ cái kẹo. Đĩa phải cần thêm: $7 - 5 = \\mathbf{2}$ cái kẹo.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Vẽ Chấm Tròn Thần Kì',
          title: 'Giải toán xếp hàng chỉ trong 10 giây không bao giờ thiếu mình',
          standardTime: '45 giây',
          proTime: '10 giây',
          standardMd: 'Lấy ngay $3 + 4 = 7$ bạn mà quên mất bạn Minh đứng giữa!',
          proMd:
            'Vẽ ngay $3$ chấm tròn, **1 ngôi sao (bạn Minh)**, rồi $4$ chấm tròn: `o o o ★ o o o o` → Đếm một lượt ra ngay $8$ bạn, không bao giờ sai!',
          traps: [
            'Quên cộng thêm $1$ (bản thân người đứng ở giữa) trong bài toán xếp hàng.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c4-l2-qc1',
            questionMd: 'Quy luật của dãy số $2, 4, 6, 8, 10$ là gì?',
            options: [
              'Mỗi số sau lớn hơn số trước $1$ đơn vị',
              'Mỗi số sau lớn hơn số trước $2$ đơn vị',
              'Mỗi số sau bé hơn số trước $2$ đơn vị',
              'Mỗi số sau lớn hơn số trước $3$ đơn vị',
            ],
            correctIdx: 1,
            explainMd: 'Ta có $2 + 2 = 4$, $4 + 2 = 6$, $6 + 2 = 8$, $8 + 2 = 10$.',
          },
          {
            id: 'g1-toan-c4-l2-qc2',
            questionMd: 'Trước Mai có $1$ bạn, sau Mai có $5$ bạn. Hàng đó có tất cả mấy bạn?',
            options: ['$5$', '$6$', '$7$', '$8$'],
            correctIdx: 2,
            explainMd: 'Tính cả Mai: $1 + 1 + 5 = 7$ bạn.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // HỌC KÌ 2
  // =========================================================================
  {
    id: 'g1-toan-c5',
    grade: 1,
    semester: 2,
    subjectCode: 'TOAN_TH',
    chapterNumber: 5,
    titleKntt: 'Các số đến 20',
    titleCtst: 'Các số đến 20',
    ctstRef: 'Chủ đề 4 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Chục và đơn vị — Đọc, viết các số từ 11 đến 20',
        titleCtst: 'Chục — Đơn vị & Các số đến 20',
        estimatedMinutes: 15,
        summaryBullets: [
          'Cứ $10$ đơn vị gộp lại thành **$1$ chục** ($10$ cái que tính = $1$ bó $1$ chục).',
          'Các số từ $11$ đến $19$ đều gồm **$1$ chục** và một số đơn vị (ví dụ $16$ gồm $1$ chục và $6$ đơn vị).',
          'Chú ý cách đọc: $15$ đọc là **"mười lăm"** (không đọc "mười năm"); $20$ đọc là **"hai mươi"** ($2$ chục và $0$ đơn vị).',
        ],
        formulas: [
          {
            label: 'Cấu tạo số từ 11 đến 19',
            latex: '10 + a = \\overline{1a} \\quad (a \\in \\{1, 2, \\dots, 9\\})',
            note: 'Chữ số bên trái chỉ chục, chữ số bên phải chỉ đơn vị',
          },
          {
            label: 'Đổi chục sang đơn vị',
            latex: '1\\text{ chục} = 10\\text{ đơn vị} \\quad ; \\quad 2\\text{ chục} = 20\\text{ đơn vị}',
            note: '20 gồm 2 chục và 0 đơn vị',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c5-l1-d1',
            typeName: 'Dạng 1: Đọc, viết số từ chục và đơn vị (11 đến 20)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Viết chữ số hàng chục ở bên trái.',
              'Bước 2: Viết chữ số hàng đơn vị ngay bên phải.',
            ],
            examplePromptMd: 'Viết và đọc số gồm $1$ chục và $6$ đơn vị.',
            exampleSolutionMd:
              'Hàng chục là $1$, hàng đơn vị là $6$ nên ta viết số **$16$**, đọc là **"mười sáu"**.',
            practiceItems: [
              {
                id: 'g1-toan-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Số gồm $1$ chục và $8$ đơn vị là số nào?',
                hintMd: 'Viết chữ số $1$ bên trái, chữ số $8$ bên phải.',
                expectedAnswer: '18',
                solutionMd: 'Số gồm $1$ chục và $8$ đơn vị là **$18$** (đọc là mười tám).',
              },
              {
                id: 'g1-toan-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Số $20$ gồm mấy chục và $0$ đơn vị?',
                hintMd: 'Chữ số hàng chục của $20$ là chữ số đứng bên trái.',
                expectedAnswer: '2',
                solutionMd: 'Số $20$ gồm **$2$** chục và $0$ đơn vị.',
              },
            ],
          },
          {
            id: 'g1-toan-c5-l1-d2',
            typeName: 'Dạng 2: Phép cộng chục với đơn vị & tìm số theo mô tả',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Nhớ quy tắc $10 + a$ chỉ việc thay chữ số $0$ bằng chữ số $a$.',
              'Bước 2: Đọc kỹ dữ kiện về hàng chục và hàng đơn vị để ghép thành số đúng.',
            ],
            examplePromptMd: 'Tính nhẩm: $10 + 5$.',
            exampleSolutionMd:
              '$1$ chục thêm $5$ đơn vị là **$15$** ($10 + 5 = 15$).',
            practiceItems: [
              {
                id: 'g1-toan-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tính nhẩm: $10 + 7 = ?$',
                hintMd: '$1$ chục và $7$ đơn vị viết thành số mấy?',
                expectedAnswer: '17',
                solutionMd: 'Ta có $10 + 7 = \\mathbf{17}$.',
              },
              {
                id: 'g1-toan-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số có hai chữ số biết chữ số hàng chục là $1$ và chữ số hàng đơn vị là số lớn nhất có một chữ số.',
                hintMd: 'Số lớn nhất có một chữ số là $9$. Ghép hàng chục $1$ với hàng đơn vị $9$.',
                expectedAnswer: '19',
                solutionMd: 'Chữ số hàng chục là $1$, hàng đơn vị là $9$ nên số cần tìm là **$19$**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Chục Trái — Đơn Vị Phải',
          title: 'Không bao giờ viết ngược hàng chục và hàng đơn vị',
          standardTime: '20 giây',
          proTime: '5 giây',
          standardMd: 'Nghe "$1$ chục và $4$ đơn vị" lại nhầm thành $41$ hoặc $104$.',
          proMd:
            'Đọc câu thần chú: **"Chục đứng trước (bên trái), đơn vị đi sau (bên phải)"**. $1$ chục + $4$ đơn vị = `1` rồi `4` → **$14$**!',
          traps: [
            'Viết sai "$1$ chục và $5$ đơn vị" thành $105$ (thừa chữ số $0$ ở giữa).',
            'Đọc sai số $15$ thành "mười năm" (đúng là **"mười lăm"**).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c5-l1-qc1',
            questionMd: 'Số "mười lăm" được viết là:',
            options: ['$51$', '$15$', '$105$', '$14$'],
            correctIdx: 1,
            explainMd: 'Mười lăm gồm $1$ chục và $5$ đơn vị, viết là $15$.',
          },
          {
            id: 'g1-toan-c5-l1-qc2',
            questionMd: 'Số $14$ gồm mấy chục và mấy đơn vị?',
            options: ['$1$ chục và $4$ đơn vị', '$4$ chục và $1$ đơn vị', '$10$ chục và $4$ đơn vị', '$1$ chục và $0$ đơn vị'],
            correctIdx: 0,
            explainMd: 'Số $14$ có chữ số hàng chục là $1$, hàng đơn vị là $4$.',
          },
        ],
      },
      {
        id: 'g1-toan-c5-l2',
        lessonNumber: 2,
        titleKntt: 'So sánh, sắp xếp thứ tự và cấu tạo số đến 20',
        titleCtst: 'So sánh các số trong phạm vi 20',
        estimatedMinutes: 15,
        summaryBullets: [
          'Số có $2$ chữ số luôn lớn hơn số có $1$ chữ số (ví dụ $11 > 9$).',
          'So sánh hai số từ $10$ đến $20$: so hàng chục trước; nếu cùng là $1$ chục thì so hàng đơn vị (ví dụ $14 < 17$ vì $4 < 7$).',
          'Số $20$ là số lớn nhất trong các số từ $0$ đến $20$.',
        ],
        formulas: [
          {
            label: 'So sánh cùng hàng chục',
            latex: '\\overline{1a} < \\overline{1b} \\iff a < b',
            note: 'Ví dụ: 13 < 18 vì hàng đơn vị 3 < 8',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c5-l2-d1',
            typeName: 'Dạng 1: So sánh & tìm số liền trước, liền sau đến 20',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: So sánh hàng chục trước ($2$ chục luôn lớn hơn $1$ chục).',
              'Bước 2: Nếu cùng $1$ chục, so sánh chữ số hàng đơn vị.',
            ],
            examplePromptMd: 'Số liền trước của số $20$ là số nào?',
            exampleSolutionMd:
              'Đếm lùi $1$ đơn vị từ $20$ ta được số **$19$**.',
            practiceItems: [
              {
                id: 'g1-toan-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Số liền sau của số $15$ là số nào?',
                hintMd: 'Đếm thêm $1$ bước sau số $15$.',
                expectedAnswer: '16',
                solutionMd: 'Đếm tiếp sau $15$ là **$16$**.',
              },
              {
                id: 'g1-toan-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong các số $12, 19, 15, 20$, số **bé nhất** là số nào?',
                hintMd: 'Cùng có $1$ chục thì số nào có hàng đơn vị bé nhất sẽ bé nhất.',
                expectedAnswer: '12',
                solutionMd: 'Ta có $12 < 15 < 19 < 20$. Vậy số bé nhất là **$12$**.',
              },
            ],
          },
          {
            id: 'g1-toan-c5-l2-d2',
            typeName: 'Dạng 2: Đếm số trong khoảng & lập số từ thẻ chữ số',
            level: 'NANG_CAO',
            methodSteps: [
              'Bước 1: Liệt kê các số nằm giữa hai mốc đề bài cho theo thứ tự tăng dần.',
              'Bước 2: Đếm số lượng hoặc chọn số lớn nhất/bé nhất theo điều kiện.',
            ],
            examplePromptMd: 'Có bao nhiêu số lớn hơn $13$ và bé hơn $17$?',
            exampleSolutionMd:
              'Các số lớn hơn $13$ và bé hơn $17$ là: $14, 15, 16$. Đếm được **$3$** số.',
            practiceItems: [
              {
                id: 'g1-toan-c5-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Có bao nhiêu số lớn hơn $14$ và bé hơn $19$?',
                hintMd: 'Liệt kê các số nằm giữa $14$ và $19$.',
                expectedAnswer: '4',
                solutionMd: 'Các số đó là $15, 16, 17, 18$. Có tất cả **$4$** số.',
              },
              {
                id: 'g1-toan-c5-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $3$ thẻ chữ số `1`, `0`, `2`. Số lớn nhất không vượt quá $20$ lập được từ $2$ thẻ khác nhau là số nào?',
                hintMd: 'Muốn số lớn nhất không quá $20$, chọn chữ số $2$ đứng hàng chục.',
                expectedAnswer: '20',
                solutionMd: 'Ghép thẻ `2` ở hàng chục và `0` ở hàng đơn vị được số lớn nhất là **$20$**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'So Chục Trước — Đơn Vị Sau',
          title: 'Xếp thứ tự 4 số trong 5 giây không bị sót số',
          standardTime: '35 giây',
          proTime: '10 giây',
          standardMd: 'Nhìn qua lại $4$ số rồi viết ra nên hay bị thiếu hoặc lặp lại $1$ số.',
          proMd:
            'Viết xong số nào thì **gạch nhẹ bút chì số đó trên đề**, cuối cùng đếm lại xem đủ $4$ số chưa là chắc ăn 100%!',
          traps: [
            'Đọc nhầm đề yêu cầu "từ **lớn đến bé**" thành "từ bé đến lớn" — luôn gạch chân từ khóa lớn/bé trước khi xếp!',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c5-l2-qc1',
            questionMd: 'Dãy số nào được sắp xếp theo thứ tự từ **lớn đến bé**?',
            options: ['$11, 15, 18, 20$', '$20, 15, 18, 11$', '$20, 18, 15, 11$', '$18, 20, 15, 11$'],
            correctIdx: 2,
            explainMd: 'Vì $20 > 18 > 15 > 11$ nên thứ tự từ lớn đến bé là $20, 18, 15, 11$.',
          },
          {
            id: 'g1-toan-c5-l2-qc2',
            questionMd: 'Số liền trước của số $11$ là số nào?',
            options: ['$10$', '$12$', '$9$', '$1$'],
            correctIdx: 0,
            explainMd: 'Đếm lùi $1$ đơn vị từ $11$ ta được $10$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-toan-c6',
    grade: 1,
    semester: 2,
    subjectCode: 'TOAN_TH',
    chapterNumber: 6,
    titleKntt: 'Phép cộng, phép trừ trong phạm vi 20',
    titleCtst: 'Phép cộng, phép trừ trong phạm vi 20',
    ctstRef: 'Chủ đề 4 – 5 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Cộng, trừ không nhớ trong phạm vi 20 (dạng 14 + 3, 17 - 5)',
        titleCtst: 'Phép cộng dạng 14 + 3 — Phép trừ dạng 17 - 5',
        estimatedMinutes: 15,
        summaryBullets: [
          'Cộng dạng $14 + 3$: giữ nguyên **$1$ chục**, chỉ cộng hàng đơn vị $4 + 3 = 7 \\Rightarrow 14 + 3 = 17$.',
          'Trừ dạng $17 - 5$: giữ nguyên **$1$ chục**, chỉ trừ hàng đơn vị $7 - 5 = 2 \\Rightarrow 17 - 5 = 12$.',
          'Đặc biệt: lấy số có $2$ chữ số trừ đi đúng phần đơn vị sẽ còn tròn $10$ (ví dụ $16 - 6 = 10$).',
        ],
        formulas: [
          {
            label: 'Cộng không nhớ dạng 14 + 3',
            latex: '\\overline{1a} + b = 10 + (a + b) \\quad (a + b < 10)',
            note: 'Giữ nguyên 1 chục, cộng phần đơn vị',
          },
          {
            label: 'Trừ không nhớ dạng 17 - 5',
            latex: '\\overline{1a} - b = 10 + (a - b) \\quad (a \\ge b)',
            note: 'Giữ nguyên 1 chục, trừ phần đơn vị',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c6-l1-d1',
            typeName: 'Dạng 1: Tính nhẩm cộng, trừ không nhớ dạng 14 + 3 và 17 - 5',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Giữ nguyên chữ số $1$ ở hàng chục.',
              'Bước 2: Cộng hoặc trừ hai chữ số hàng đơn vị rồi ghép sau chữ số $1$.',
            ],
            examplePromptMd: 'Tính nhẩm: $14 + 3$ và $17 - 5$.',
            exampleSolutionMd:
              '• $14 + 3$: lấy $4 + 3 = 7$, ghép $1$ chục được **$17$**.\n\n• $17 - 5$: lấy $7 - 5 = 2$, ghép $1$ chục được **$12$**.',
            practiceItems: [
              {
                id: 'g1-toan-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính nhẩm: $13 + 6 = ?$',
                hintMd: 'Giữ nguyên $1$ chục, tính $3 + 6 = 9$.',
                expectedAnswer: '19',
                solutionMd: 'Lấy $3 + 6 = 9$, ghép $1$ chục ta được $13 + 6 = \\mathbf{19}$.',
              },
              {
                id: 'g1-toan-c6-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính nhẩm: $18 - 5 = ?$',
                hintMd: 'Giữ nguyên $1$ chục, tính $8 - 5 = 3$.',
                expectedAnswer: '13',
                solutionMd: 'Lấy $8 - 5 = 3$, ghép $1$ chục ta được $18 - 5 = \\mathbf{13}$.',
              },
            ],
          },
          {
            id: 'g1-toan-c6-l1-d2',
            typeName: 'Dạng 2: Dãy phép tính & điền số trong phạm vi 20',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Tính lần lượt từng phép tính từ trái sang phải.',
              'Bước 2: Với bài điền ô trống $19 - \\Box = 12$, chỉ cần xem $9$ trừ mấy bằng $2$.',
            ],
            examplePromptMd: 'Tính: $12 + 5 - 3$.',
            exampleSolutionMd:
              'Tính từ trái sang phải: $12 + 5 = 17$, sau đó $17 - 3 = \\mathbf{14}$.',
            practiceItems: [
              {
                id: 'g1-toan-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tính: $11 + 7 - 4 = ?$',
                hintMd: 'Tính $11 + 7 = 18$, rồi lấy $18 - 4$.',
                expectedAnswer: '14',
                solutionMd: 'Ta có $11 + 7 = 18$, tiếp theo $18 - 4 = \\mathbf{14}$.',
              },
              {
                id: 'g1-toan-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền số thích hợp vào ô trống: $19 - \\Box = 12$.',
                hintMd: 'Cả hai số đều có $1$ chục, chỉ cần tìm $9 - \\Box = 2$.',
                expectedAnswer: '7',
                solutionMd: 'Vì $9 - 7 = 2$ nên $19 - 7 = 12$. Số cần điền là **$7$**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Che Chữ Số 1',
          title: 'Biến phép tính phạm vi 20 thành phép tính lớp Mầm trong 2 giây',
          standardTime: '20 giây',
          proTime: '4 giây',
          standardMd: 'Đếm tiếp từng bước từ $13$ lên $14, 15, 16, 17, 18, 19$ vừa chậm vừa dễ đếm nhầm.',
          proMd:
            'Lấy ngón tay **che chữ số $1$ ở hàng chục lại**, chỉ tính hàng đơn vị ($3 + 6 = 9$), rồi thả ngón tay ra ghép $1$ vào trước → **$19$**!',
          traps: [
            'Lấy chữ số $1$ cộng nhầm với $3$ trong $14 + 3$ thành $44$! Nhớ $3$ là hàng đơn vị nên chỉ cộng với $4$.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c6-l1-qc1',
            questionMd: 'Kết quả của phép tính $15 + 4$ là:',
            options: ['$11$', '$18$', '$55$', '$19$'],
            correctIdx: 3,
            explainMd: 'Lấy $5 + 4 = 9$, giữ nguyên $1$ chục ta được $19$.',
          },
          {
            id: 'g1-toan-c6-l1-qc2',
            questionMd: 'Kết quả của phép tính $16 - 6$ là:',
            options: ['$1$', '$10$', '$0$', '$12$'],
            correctIdx: 1,
            explainMd: 'Lấy $6 - 6 = 0$, giữ nguyên $1$ chục ta được $10$.',
          },
        ],
      },
      {
        id: 'g1-toan-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Giải bài toán có lời văn đơn giản trong phạm vi 20',
        titleCtst: 'Bài toán có lời văn',
        estimatedMinutes: 20,
        summaryBullets: [
          'Bước quan trọng nhất: đọc kỹ đề để biết **bài toán cho biết gì** và **bài toán hỏi gì**.',
          'Từ khóa phép cộng ($+$): *thêm, mua thêm, cho thêm, bay tới, cả hai, tất cả*.',
          'Từ khóa phép trừ ($-$): *bớt, cho đi, ăn hết, bay đi, đã bán, còn lại*.',
        ],
        formulas: [
          {
            label: 'Khung 3 dòng giải toán có lời văn',
            latex: '\\text{1. Câu lời giải} \\to \\text{2. Phép tính (đơn vị)} \\to \\text{3. Đáp số}',
            note: 'Đơn vị đặt trong ngoặc đơn ở phép tính, bỏ ngoặc ở Đáp số',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c6-l2-d1',
            typeName: 'Dạng 1: Bài toán có lời văn dùng phép cộng (thêm vào / tất cả)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Gạch chân các số và từ khóa "thêm / tất cả".',
              'Bước 2: Viết phép cộng, tính kết quả và kiểm tra đúng đơn vị câu hỏi.',
            ],
            examplePromptMd: 'Lan có $12$ chiếc nhãn vở, chị cho Lan thêm $5$ chiếc nhãn vở. Hỏi Lan có tất cả bao nhiêu chiếc nhãn vở?',
            exampleSolutionMd:
              'Số chiếc nhãn vở Lan có tất cả là:\n$12 + 5 = 17$ (chiếc)\n\nĐáp số: **$17$** chiếc nhãn vở.',
            practiceItems: [
              {
                id: 'g1-toan-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tổ Một có $11$ học sinh, có thêm $6$ bạn mới chuyển tới. Hỏi Tổ Một có tất cả bao nhiêu học sinh?',
                hintMd: 'Có từ "thêm" và "tất cả" nên dùng phép cộng $11 + 6$.',
                expectedAnswer: '17',
                solutionMd: 'Số học sinh Tổ Một có tất cả là: $11 + 6 = \\mathbf{17}$ (học sinh).',
              },
              {
                id: 'g1-toan-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong vườn nhà bà có $14$ cây cam và $5$ cây bưởi. Hỏi trong vườn có tất cả bao nhiêu cây cam và bưởi?',
                hintMd: 'Hỏi "tất cả" hai loại cây nên cộng $14 + 5$.',
                expectedAnswer: '19',
                solutionMd: 'Số cây có tất cả là: $14 + 5 = \\mathbf{19}$ (cây).',
              },
            ],
          },
          {
            id: 'g1-toan-c6-l2-d2',
            typeName: 'Dạng 2: Bài toán có lời văn dùng phép trừ (bớt đi / còn lại)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Gạch chân số ban đầu và phần bị bớt đi (đã bán, đã ăn, cho đi).',
              'Bước 2: Viết phép trừ (lấy số ban đầu trừ phần bớt đi) và trình bày đủ 3 dòng.',
            ],
            examplePromptMd: 'Có $18$ quả bóng bay, Nam tặng các bạn $6$ quả. Hỏi Nam còn lại bao nhiêu quả bóng bay?',
            exampleSolutionMd:
              'Số quả bóng bay Nam còn lại là:\n$18 - 6 = 12$ (quả)\n\nĐáp số: **$12$** quả bóng bay.',
            practiceItems: [
              {
                id: 'g1-toan-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Mẹ mua $16$ quả trứng, mẹ đã rán $4$ quả cho bữa sáng. Hỏi mẹ còn lại bao nhiêu quả trứng?',
                hintMd: 'Đã rán mất $4$ quả nên lấy $16 - 4$.',
                expectedAnswer: '12',
                solutionMd: 'Số quả trứng còn lại là: $16 - 4 = \\mathbf{12}$ (quả).',
              },
              {
                id: 'g1-toan-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Minh có $19$ viên bi. Minh cho em $5$ viên bi rồi lại cho bạn $2$ viên bi. Hỏi Minh còn lại bao nhiêu viên bi?',
                hintMd: 'Minh cho đi $2$ lần nên thực hiện trừ liên tiếp: $19 - 5 - 2$.',
                expectedAnswer: '12',
                solutionMd: 'Số viên bi Minh còn lại là: $19 - 5 - 2 = 14 - 2 = \\mathbf{12}$ (viên bi).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bỏ "Hỏi — Bao Nhiêu"',
          title: 'Viết câu lời giải chuẩn đẹp không cần nghĩ lâu',
          standardTime: '60 giây',
          proTime: '15 giây',
          standardMd: 'Lúng túng không biết bắt đầu câu lời giải bằng từ gì nên bỏ trống hoặc viết cụt lủn.',
          proMd:
            'Nhìn ngay câu hỏi của đề: **bỏ chữ "Hỏi"**, thay chữ **"bao nhiêu"** bằng chữ **"số"** (đưa lên đầu) và thay dấu `?` bằng **"là:"**! Ví dụ: *"Hỏi mẹ còn lại bao nhiêu quả trứng?"* → **"Số quả trứng mẹ còn lại là:"**.',
          traps: [
            'Quên viết đơn vị trong ngoặc đơn sau phép tính hoặc quên dòng "Đáp số:" ở cuối bài.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c6-l2-qc1',
            questionMd: 'Khi bài toán có từ "cho đi", "bay đi", "ăn hết" và hỏi "còn lại", ta thường làm phép tính gì?',
            options: ['Phép cộng', 'Phép trừ', 'So sánh', 'Đếm xuôi'],
            correctIdx: 1,
            explainMd: 'Số lượng giảm đi so với ban đầu nên dùng phép trừ.',
          },
          {
            id: 'g1-toan-c6-l2-qc2',
            questionMd: 'Bình có $15$ bông hoa, Bình hái thêm $4$ bông hoa. Phép tính tìm số bông hoa Bình có tất cả là:',
            options: ['$15 + 4 = 19$', '$15 - 4 = 11$', '$15 + 4 = 18$', '$19 - 4 = 15$'],
            correctIdx: 0,
            explainMd: 'Hái thêm nên dùng phép cộng: $15 + 4 = 19$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-toan-c7',
    grade: 1,
    semester: 2,
    subjectCode: 'TOAN_TH',
    chapterNumber: 7,
    titleKntt: 'Độ dài (xăng-ti-mét) & Xem giờ đúng, ngày trong tuần',
    titleCtst: 'Đo độ dài & Thời gian',
    ctstRef: 'Chủ đề 5 – 6 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đo độ dài bằng xăng-ti-mét (cm) & tính toán độ dài',
        titleCtst: 'Xăng-ti-mét — Đơn vị đo độ dài',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Xăng-ti-mét** là đơn vị đo độ dài phổ biến, viết tắt là **`cm`** (khoảng bằng bề ngang $1$ đốt ngón tay trỏ của bé).',
          'Cách đo chuẩn bằng thước thẳng: đặt mép thước sát vật, **vạch số $0$ trùng khít với một đầu của vật**, đầu kia chỉ vạch số mấy thì vật dài bấy nhiêu `cm`.',
          'Khi cộng, trừ các số đo cùng đơn vị `cm`, ta cộng trừ phần số rồi viết kèm chữ `cm` phía sau.',
        ],
        formulas: [
          {
            label: 'Cộng, trừ số đo độ dài',
            latex: 'a\\text{ cm} + b\\text{ cm} = (a + b)\\text{ cm} \\quad ; \\quad a\\text{ cm} - b\\text{ cm} = (a - b)\\text{ cm}',
            note: 'Luôn ghi đủ đơn vị cm sau kết quả!',
          },
          {
            label: 'Đo khi thước bị gãy đầu vạch 0',
            latex: '\\text{Độ dài} = \\text{Vạch cuối} - \\text{Vạch đầu}',
            note: 'Ví dụ đặt từ vạch 2 đến vạch 9 thì dài 9 - 2 = 7 cm',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c7-l1-d1',
            typeName: 'Dạng 1: Đọc số đo trên thước & cộng trừ đơn vị cm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Kiểm tra đầu trái đã đặt đúng vạch $0$ chưa, rồi đọc số ở đầu phải.',
              'Bước 2: Khi tính $12\\text{ cm} + 5\\text{ cm}$, tính $12 + 5 = 17$ rồi gắn thêm đơn vị `cm`.',
            ],
            examplePromptMd: 'Một chiếc bút chì đặt từ vạch $0$ đến vạch $14$ trên thước xăng-ti-mét. Chiếc bút dài bao nhiêu xăng-ti-mét?',
            exampleSolutionMd:
              'Đầu trái ở vạch $0$, đầu phải ở vạch $14$ nên chiếc bút dài **$14$ cm**.',
            practiceItems: [
              {
                id: 'g1-toan-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một chiếc bút sáp đặt sát thước kẻ từ vạch $0$ đến vạch $9$. Hỏi chiếc bút sáp dài bao nhiêu xăng-ti-mét?',
                hintMd: 'Đầu trái đã trùng vạch $0$ nên độ dài chính là số ở vạch cuối.',
                expectedAnswer: '9',
                solutionMd: 'Chiếc bút sáp dài **$9$** cm.',
              },
              {
                id: 'g1-toan-c7-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính: $12\\text{ cm} + 5\\text{ cm}$ bằng bao nhiêu xăng-ti-mét?',
                hintMd: 'Tính $12 + 5$ rồi giữ nguyên đơn vị xăng-ti-mét.',
                expectedAnswer: '17',
                solutionMd: 'Ta có $12\\text{ cm} + 5\\text{ cm} = \\mathbf{17}\\text{ cm}$.',
              },
            ],
          },
          {
            id: 'g1-toan-c7-l1-d2',
            typeName: 'Dạng 2: Đo khi không bắt đầu từ vạch 0 & bài toán cắt dây',
            level: 'NANG_CAO',
            methodSteps: [
              'Bước 1: Nếu vật đặt từ vạch $a$ đến vạch $b$, lấy $b - a$ để ra độ dài thật.',
              'Bước 2: Nếu cắt bỏ bớt dây thì làm phép trừ; nối thêm dây thì làm phép cộng.',
            ],
            examplePromptMd: 'Một chiếc kẹp giấy đặt từ vạch $2\\text{ cm}$ đến vạch $6\\text{ cm}$. Chiếc kẹp giấy dài bao nhiêu xăng-ti-mét?',
            exampleSolutionMd:
              'Độ dài chiếc kẹp giấy là: $6 - 2 = \\mathbf{4}$ cm.',
            practiceItems: [
              {
                id: 'g1-toan-c7-l1-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Một cục tẩy đặt từ vạch $3\\text{ cm}$ đến vạch $8\\text{ cm}$ trên thước thẳng. Hỏi cục tẩy dài bao nhiêu xăng-ti-mét?',
                hintMd: 'Lấy vạch cuối trừ vạch đầu: $8 - 3$.',
                expectedAnswer: '5',
                solutionMd: 'Độ dài cục tẩy là: $8 - 3 = \\mathbf{5}$ (cm).',
              },
              {
                id: 'g1-toan-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một sợi dây ruy-băng dài $18\\text{ cm}$, mẹ cắt đi $6\\text{ cm}$ để buộc quà. Hỏi đoạn dây còn lại dài bao nhiêu xăng-ti-mét?',
                hintMd: 'Cắt bớt đi nên thực hiện phép trừ $18 - 6$.',
                expectedAnswer: '12',
                solutionMd: 'Đoạn dây còn lại dài: $18 - 6 = \\mathbf{12}$ (cm).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bắt Đầu Từ Vạch 0',
          title: 'Đo chính xác ngay lần đầu, không nhầm mép nhựa của thước',
          standardTime: '30 giây',
          proTime: '8 giây',
          standardMd: 'Đặt đầu vật trùng với mép nhựa ngoài cùng của thước hoặc trùng vạch số $1$ nên đo bị sai lệch $1\\text{ cm}$.',
          proMd:
            'Nhớ câu: **"Không đặt mép, không đặt 1 — Đặt đúng vạch 0 mới là chuẩn nhất!"** Nếu thước bị gãy đầu $0$, cứ lấy **Vạch cuối − Vạch đầu**.',
          traps: [
            'Quên viết đơn vị `cm` khi tính $12\\text{ cm} + 5\\text{ cm} = 17\\text{ cm}$.',
            'Nhìn vật đặt từ vạch $3$ đến vạch $8$ mà kết luận ngay dài $8\\text{ cm}$ (sai, phải là $8 - 3 = 5\\text{ cm}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c7-l1-qc1',
            questionMd: 'Đơn vị xăng-ti-mét được viết tắt là gì?',
            options: ['`cm`', '`m`', '`kg`', '`dm`'],
            correctIdx: 0,
            explainMd: 'Xăng-ti-mét viết tắt bằng hai chữ cái thường là `cm`.',
          },
          {
            id: 'g1-toan-c7-l1-qc2',
            questionMd: 'Khi đo độ dài bằng thước thẳng, ta nên đặt đầu bên trái của vật trùng với vạch nào để đọc nhanh nhất?',
            options: ['Vạch số $1$', 'Vạch số $0$', 'Mép ngoài cùng của thước', 'Vạch số $10$'],
            correctIdx: 1,
            explainMd: 'Đặt trùng vạch số $0$ giúp đọc ngay độ dài tại đầu còn lại.',
          },
        ],
      },
      {
        id: 'g1-toan-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Xem giờ đúng trên đồng hồ & Các ngày trong tuần',
        titleCtst: 'Các ngày trong tuần — Xem giờ đúng',
        estimatedMinutes: 15,
        summaryBullets: [
          'Đồng hồ có **kim ngắn chỉ giờ**, **kim dài chỉ phút**. Khi **kim dài chỉ đúng số $12$** thì đó là **giờ đúng**.',
          'Một tuần lễ có **$7$ ngày**: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy và Chủ Nhật.',
          'Hôm qua là ngày đứng liền trước hôm nay; ngày mai là ngày đứng liền sau hôm nay.',
        ],
        formulas: [
          {
            label: 'Quy tắc xem giờ đúng',
            latex: '\\text{Kim dài chỉ } 12 \\;\\text{ và kim ngắn chỉ } k \\implies k \\text{ giờ đúng}',
            note: 'Ví dụ: kim ngắn chỉ 8, kim dài chỉ 12 là 8 giờ',
          },
          {
            label: 'Chu kì 7 ngày trong tuần',
            latex: '\\text{T2} \\to \\text{T3} \\to \\text{T4} \\to \\text{T5} \\to \\text{T6} \\to \\text{T7} \\to \\text{CN}',
            note: 'Hết Chủ Nhật lại quay vòng sang Thứ Hai tuần mới',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c7-l2-d1',
            typeName: 'Dạng 1: Đọc giờ đúng trên mặt đồng hồ kim',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Kiểm tra xem kim dài (kim phút) có đang chỉ thẳng vào số $12$ không.',
              'Bước 2: Nhìn xem kim ngắn (kim giờ) chỉ số mấy → đọc ngay số giờ đó.',
            ],
            examplePromptMd: 'Đồng hồ có kim ngắn chỉ số $8$, kim dài chỉ số $12$. Đồng hồ đang chỉ mấy giờ?',
            exampleSolutionMd:
              'Kim dài chỉ số $12$ và kim ngắn chỉ số $8$ nên đồng hồ đang chỉ **$8$ giờ**.',
            practiceItems: [
              {
                id: 'g1-toan-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Buổi sáng bé đi học lúc kim ngắn chỉ số $7$, kim dài chỉ số $12$. Hỏi đồng hồ chỉ mấy giờ?',
                hintMd: 'Kim dài chỉ số $12$ là giờ đúng; đọc số mà kim ngắn đang chỉ.',
                expectedAnswer: '7',
                solutionMd: 'Đồng hồ đang chỉ **$7$** giờ.',
              },
              {
                id: 'g1-toan-c7-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Khi kim ngắn và kim dài chập nhau cùng chỉ thẳng vào số $12$, đồng hồ đang chỉ mấy giờ?',
                hintMd: 'Kim ngắn cũng đang chỉ số $12$!',
                expectedAnswer: '12',
                solutionMd: 'Cả hai kim cùng chỉ số $12$ nên đồng hồ chỉ **$12$** giờ (trưa hoặc đêm).',
              },
            ],
          },
          {
            id: 'g1-toan-c7-l2-d2',
            typeName: 'Dạng 2: Các ngày trong tuần & tính ngày hôm qua, ngày mai',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Đọc thuộc thứ tự $7$ ngày từ Thứ Hai đến Chủ Nhật.',
              'Bước 2: "Hôm qua" thì lùi $1$ ngày (trừ $1$); "ngày mai" thì tiến $1$ ngày (cộng $1$).',
            ],
            examplePromptMd: 'Hôm nay là Thứ Ba, ngày $14$. Hỏi ngày mai là Thứ mấy, ngày mấy?',
            exampleSolutionMd:
              'Sau Thứ Ba là **Thứ Tư**, sau ngày $14$ là ngày $14 + 1 = \\mathbf{15}$. Vậy ngày mai là Thứ Tư, ngày $15$.',
            practiceItems: [
              {
                id: 'g1-toan-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một tuần lễ có tất cả bao nhiêu ngày?',
                hintMd: 'Đếm từ Thứ Hai đến Chủ Nhật.',
                expectedAnswer: '7',
                solutionMd: 'Một tuần lễ có **$7$** ngày (Thứ Hai đến Chủ Nhật).',
              },
              {
                id: 'g1-toan-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hôm nay là Thứ Năm, ngày $10$. Hỏi ngày **hôm qua** là ngày mấy?',
                hintMd: 'Hôm qua là ngày trước hôm nay $1$ ngày: $10 - 1$.',
                expectedAnswer: '9',
                solutionMd: 'Ngày hôm qua là Thứ Tư, ngày $10 - 1 = \\mathbf{9}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Ngắn Giờ — Dài 12',
          title: 'Nhìn kim ngắn đọc giờ đúng trong 2 giây',
          standardTime: '20 giây',
          proTime: '3 giây',
          standardMd: 'Lẫn lộn giữa kim ngắn và kim dài nên khi đồng hồ chỉ $3$ giờ lại đọc nhầm thành $12$ giờ.',
          proMd:
            'Nhớ mẹo: chữ **"giờ"** ngắn hơn chữ **"phút"** → **Kim ngắn chỉ giờ**! Cứ thấy kim dài đứng nghiêm ở số $12$, nhìn mỗi kim ngắn là đọc trúng phóc.',
          traps: [
            'Nhầm "hôm qua" thành cộng $1$, "ngày mai" thành trừ $1$: nhớ **hôm qua đã qua (bé hơn 1)**, **ngày mai sắp tới (lớn hơn 1)**.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c7-l2-qc1',
            questionMd: 'Khi đồng hồ chỉ $9$ giờ đúng, kim dài chỉ vào số mấy?',
            options: ['Số $9$', 'Số $3$', 'Số $6$', 'Số $12$'],
            correctIdx: 3,
            explainMd: 'Ở mọi giờ đúng, kim dài luôn chỉ thẳng vào số $12$.',
          },
          {
            id: 'g1-toan-c7-l2-qc2',
            questionMd: 'Hôm nay là Thứ Bảy. Hỏi ngày mai là ngày nào trong tuần?',
            options: ['Thứ Sáu', 'Thứ Hai', 'Chủ Nhật', 'Thứ Năm'],
            correctIdx: 2,
            explainMd: 'Sau Thứ Bảy là ngày Chủ Nhật.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-toan-c8',
    grade: 1,
    semester: 2,
    subjectCode: 'TOAN_TH',
    chapterNumber: 8,
    titleKntt: 'Các số đến 100 & Phép cộng, trừ không nhớ trong phạm vi 100',
    titleCtst: 'Các số đến 100 & Phép cộng, phép trừ trong phạm vi 100',
    ctstRef: 'Chủ đề 5 – 6 (SGK Toán 1 CTST)',
    lessons: [
      {
        id: 'g1-toan-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Các số có hai chữ số đến 100 — Chục, đơn vị và so sánh',
        titleCtst: 'Các số đến 100 — So sánh các số trong phạm vi 100',
        estimatedMinutes: 15,
        summaryBullets: [
          'Các số tròn chục: $10, 20, 30, 40, 50, 60, 70, 80, 90$. Số $100$ gồm $10$ chục (là số bé nhất có $3$ chữ số).',
          'Chú ý cách đọc: hàng đơn vị là $1$ (từ $21$ trở đi) đọc là **"mốt"** ($31$: ba mươi mốt); là $5$ đọc là **"lăm"** ($45$: bốn mươi lăm); là $4$ thường đọc **"tư"** hoặc "bốn".',
          'So sánh hai số có hai chữ số: so **hàng chục trước**; nếu hàng chục bằng nhau mới so **hàng đơn vị**.',
        ],
        formulas: [
          {
            label: 'Cấu tạo số có 2 chữ số',
            latex: '\\overline{ab} = a\\text{ chục} + b\\text{ đơn vị} = a \\times 10 + b',
            note: 'Ví dụ: 57 = 5 chục + 7 đơn vị = 50 + 7',
          },
          {
            label: 'Các mốc đặc biệt đến 100',
            latex: '\\text{Bé nhất 2 chữ số: } 10 \\;|\\; \\text{Lớn nhất 2 chữ số: } 99 \\;|\\; 10\\text{ chục} = 100',
            note: 'Hay xuất hiện trong đề thi cuối học kì 2',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c8-l1-d1',
            typeName: 'Dạng 1: Đọc, viết và phân tích cấu tạo số đến 100',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Xác định rõ chữ số hàng chục (đứng trước) và hàng đơn vị (đứng sau).',
              'Bước 2: Đọc chuẩn âm "mốt", "lăm" khi hàng chục từ $2$ trở lên.',
            ],
            examplePromptMd: 'Số $57$ gồm mấy chục và mấy đơn vị? Đọc số đó.',
            exampleSolutionMd:
              'Số $57$ gồm **$5$ chục** và **$7$ đơn vị**, đọc là **"năm mươi bảy"**.',
            practiceItems: [
              {
                id: 'g1-toan-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Số gồm $6$ chục và $4$ đơn vị là số nào?',
                hintMd: 'Viết chữ số $6$ ở hàng chục (bên trái), chữ số $4$ ở hàng đơn vị (bên phải).',
                expectedAnswer: '64',
                solutionMd: 'Số gồm $6$ chục và $4$ đơn vị là **$64$** (sáu mươi tư).',
              },
              {
                id: 'g1-toan-c8-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Số tròn chục **lớn nhất** có hai chữ số là số nào?',
                hintMd: 'Dãy số tròn chục có hai chữ số: $10, 20, 30, 40, 50, 60, 70, 80, 90$.',
                expectedAnswer: '90',
                solutionMd: 'Số tròn chục lớn nhất có hai chữ số là **$90$** (chín mươi).',
              },
            ],
          },
          {
            id: 'g1-toan-c8-l1-d2',
            typeName: 'Dạng 2: So sánh & tìm số lớn nhất, bé nhất có hai chữ số',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Nhìn chữ số hàng chục trước — số nào có hàng chục lớn hơn thì lớn hơn ngay.',
              'Bước 2: Nếu hàng chục giống nhau, nhìn tiếp sang chữ số hàng đơn vị.',
            ],
            examplePromptMd: 'So sánh $48$ và $52$.',
            exampleSolutionMd:
              'So sánh hàng chục: $4 < 5$. Vậy **$48 < 52$** (không cần quan tâm $8 > 2$).',
            practiceItems: [
              {
                id: 'g1-toan-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm số **lớn nhất** trong các số sau: $39, 81, 79, 85$.',
                hintMd: 'So hàng chục lớn nhất là $8$ (gồm $81$ và $85$), sau đó so hàng đơn vị $1$ và $5$.',
                expectedAnswer: '85',
                solutionMd: 'Vì $39 < 79 < 81 < 85$ nên số lớn nhất là **$85$**.',
              },
              {
                id: 'g1-toan-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Số **lớn nhất** có hai chữ số là số nào?',
                hintMd: 'Chọn chữ số lớn nhất ($9$) cho cả hàng chục và hàng đơn vị.',
                expectedAnswer: '99',
                solutionMd: 'Số lớn nhất có hai chữ số là **$99$** (vì số liền sau là $100$ đã có ba chữ số).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Chục Thắng Là Xong',
          title: 'So sánh số 2 chữ số trong 2 giây không bị số 9 đánh lừa',
          standardTime: '20 giây',
          proTime: '3 giây',
          standardMd: 'Thấy số $79$ có chữ số $9$ to hơn số $1$ trong $81$ nên tưởng nhầm $79 > 81$.',
          proMd:
            'Gạch chân **chữ số hàng chục** trước: $7 < 8 \\Rightarrow 79 < 81$ ngay lập tức, không cần liếc chữ số $9$!',
          traps: [
            'Nhầm số lớn nhất có hai chữ số là $100$ (sai vì $100$ có **ba** chữ số; đúng là **$99$**).',
            'Đọc sai $21$ thành "hai mươi một" (đúng là **"hai mươi mốt"**).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c8-l1-qc1',
            questionMd: 'Số "bảy mươi tư" được viết là:',
            options: ['$47$', '$74$', '$704$', '$75$'],
            correctIdx: 1,
            explainMd: 'Bảy mươi tư gồm $7$ chục và $4$ đơn vị, viết là $74$.',
          },
          {
            id: 'g1-toan-c8-l1-qc2',
            questionMd: 'Trong số $83$, chữ số hàng chục là số mấy?',
            options: ['$3$', '$80$', '$8$', '$38$'],
            correctIdx: 2,
            explainMd: 'Chữ số đứng bên trái là hàng chục, nên chữ số hàng chục của $83$ là $8$.',
          },
        ],
      },
      {
        id: 'g1-toan-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Đặt tính rồi tính cộng, trừ không nhớ trong phạm vi 100 & giải toán thực tế',
        titleCtst: 'Phép cộng, phép trừ không nhớ trong phạm vi 100',
        estimatedMinutes: 20,
        summaryBullets: [
          '**Quy tắc đặt tính thẳng cột**: hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục.',
          '**Quy tắc tính từ phải sang trái**: cộng (hoặc trừ) hàng đơn vị trước, rồi mới đến hàng chục.',
          'Với phép tính có số $1$ chữ số (như $53 + 6$), chữ số $6$ phải đặt **thẳng cột hàng đơn vị** (dưới chữ số $3$).',
        ],
        formulas: [
          {
            label: 'Nguyên tắc đặt tính 2 chữ số',
            latex: '\\text{Thẳng cột (Đơn vị — Đơn vị, Chục — Chục)} \\;\\&\\; \\text{Tính Phải } \\to \\text{ Trái}',
            note: 'Áp dụng cho cả phép cộng và phép trừ không nhớ',
          },
        ],
        problemTypes: [
          {
            id: 'g1-toan-c8-l2-d1',
            typeName: 'Dạng 1: Đặt tính rồi tính cộng, trừ không nhớ trong phạm vi 100',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đặt tính thẳng hàng đơn vị và hàng chục, kẻ gạch ngang gọn gàng.',
              'Bước 2: Tính cột đơn vị (bên phải) trước, sau đó tính cột chục (bên trái).',
            ],
            examplePromptMd: 'Đặt tính rồi tính: $42 + 35$ và $86 - 24$.',
            exampleSolutionMd:
              '• $42 + 35$: cột đơn vị $2 + 5 = 7$; cột chục $4 + 3 = 7 \\Rightarrow \\mathbf{77}$.\n\n• $86 - 24$: cột đơn vị $6 - 4 = 2$; cột chục $8 - 2 = 6 \\Rightarrow \\mathbf{62}$.',
            practiceItems: [
              {
                id: 'g1-toan-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đặt tính rồi tính: $34 + 52 = ?$',
                hintMd: 'Cột đơn vị: $4 + 2 = 6$; cột chục: $3 + 5 = 8$.',
                expectedAnswer: '86',
                solutionMd: 'Tính từ phải sang trái: $4 + 2 = 6$, $3 + 5 = 8$. Vậy $34 + 52 = \\mathbf{86}$.',
              },
              {
                id: 'g1-toan-c8-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Đặt tính rồi tính: $78 - 35 = ?$',
                hintMd: 'Cột đơn vị: $8 - 5 = 3$; cột chục: $7 - 3 = 4$.',
                expectedAnswer: '43',
                solutionMd: 'Tính từ phải sang trái: $8 - 5 = 3$, $7 - 3 = 4$. Vậy $78 - 35 = \\mathbf{43}$.',
              },
            ],
          },
          {
            id: 'g1-toan-c8-l2-d2',
            typeName: 'Dạng 2: Giải bài toán có lời văn thực tế trong phạm vi 100',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Xác định phép tính cộng hay trừ dựa vào từ khóa ("tất cả", "cả hai", "đã bán", "còn lại").',
              'Bước 2: Đặt tính ra giấy nháp thật thẳng cột để tính kết quả chính xác, rồi viết đủ lời giải – phép tính – đáp số.',
            ],
            examplePromptMd: 'Lớp 1A có $32$ học sinh, lớp 1B có $35$ học sinh. Hỏi cả hai lớp có tất cả bao nhiêu học sinh?',
            exampleSolutionMd:
              'Số học sinh cả hai lớp có tất cả là:\n$32 + 35 = 67$ (học sinh)\n\nĐáp số: **$67$** học sinh.',
            practiceItems: [
              {
                id: 'g1-toan-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một cửa hàng có $68$ quyển vở, đã bán đi $25$ quyển vở. Hỏi cửa hàng còn lại bao nhiêu quyển vở?',
                hintMd: 'Đã bán đi nên làm phép trừ $68 - 25$.',
                expectedAnswer: '43',
                solutionMd: 'Số quyển vở cửa hàng còn lại là: $68 - 25 = \\mathbf{43}$ (quyển vở).',
              },
              {
                id: 'g1-toan-c8-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Thùng thứ nhất có $41$ quả cam, thùng thứ hai có $36$ quả cam. Hỏi cả hai thùng có tất cả bao nhiêu quả cam?',
                hintMd: 'Hỏi "cả hai thùng có tất cả" nên làm phép cộng $41 + 36$.',
                expectedAnswer: '77',
                solutionMd: 'Số quả cam cả hai thùng có tất cả là: $41 + 36 = \\mathbf{77}$ (quả cam).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Thẳng Cột Phải Trước',
          title: 'Không bao giờ đặt lệch cột khi cộng số có 1 chữ số',
          standardTime: '30 giây',
          proTime: '10 giây',
          standardMd: 'Đặt tính $53 + 6$ lại viết số $6$ dưới số $5$, tính thành $113$ sai hoàn toàn!',
          proMd:
            'Cứ nhớ **căn lề bên phải sát tường**: chữ số ngoài cùng bên phải luôn thẳng cột với nhau → $6$ đứng thẳng dưới $3$, tính $3 + 6 = 9$, hạ $5$ được **$59$**!',
          traps: [
            'Đặt lệch số có $1$ chữ số sang cột hàng chục (ví dụ $42 + 5$ viết $5$ dưới $4$).',
            'Nhìn nhầm dấu $+$ và dấu $-$ khi làm nhiều phép tính liên tiếp trong bài kiểm tra.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-toan-c8-l2-qc1',
            questionMd: 'Khi đặt tính $53 + 6$, chữ số $6$ phải viết thẳng cột với chữ số nào?',
            options: ['Chữ số $5$ (hàng chục)', 'Chữ số $3$ (hàng đơn vị)', 'Viết ở giữa $5$ và $3$', 'Viết sang bên trái $5$'],
            correctIdx: 1,
            explainMd: 'Số $6$ là $6$ đơn vị nên phải đặt thẳng cột với chữ số $3$ ở hàng đơn vị.',
          },
          {
            id: 'g1-toan-c8-l2-qc2',
            questionMd: 'Kết quả của phép tính $95 - 40$ bằng bao nhiêu?',
            options: ['$55$', '$50$', '$45$', '$91$'],
            correctIdx: 0,
            explainMd: 'Cột đơn vị: $5 - 0 = 5$; cột chục: $9 - 4 = 5$. Kết quả là $55$.',
          },
        ],
      },
    ],
  },
]
