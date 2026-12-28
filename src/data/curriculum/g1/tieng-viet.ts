import type { CurriculumChapter } from '../../../types/curriculum'

export const G1_TV_CHAPTERS: CurriculumChapter[] = [
  // =========================================================================
  // HỌC KÌ 1
  // =========================================================================
  {
    id: 'g1-tv-c1',
    grade: 1,
    semester: 1,
    subjectCode: 'TIENG_VIET',
    chapterNumber: 1,
    titleKntt: 'Bảng chữ cái, nguyên âm – phụ âm & 6 dấu thanh',
    titleCtst: 'Chủ đề 1 – 2: Những bài học đầu tiên & Bé và bà',
    ctstRef: 'Chủ đề 1 – 2 (SGK Tiếng Việt 1 CTST)',
    lessons: [
      {
        id: 'g1-tv-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Bảng chữ cái tiếng Việt — Nguyên âm đơn & phụ âm cơ bản',
        titleCtst: 'Làm quen chữ cái, nguyên âm & phụ âm đầu',
        estimatedMinutes: 15,
        summaryBullets: [
          'Bảng chữ cái tiếng Việt có **$29$ chữ cái**, chia thành **$12$ nguyên âm đơn** (`a, ă, â, e, ê, i, o, ô, ơ, u, ư, y`) và **$17$ phụ âm đơn**.',
          'Ngoài ra tiếng Việt còn có các **phụ âm ghép** rất hay dùng: `ch, gh, gi, kh, ng, ngh, nh, ph, qu, th, tr`.',
          'Khi đánh vần tiếng đơn giản: ghép **Âm đầu + Nguyên âm** (ví dụ: `b` + `a` = `ba`, `m` + `e` = `me`).',
        ],
        formulas: [
          {
            label: 'Cấu tạo tiếng cơ bản',
            latex: '\\text{Tiếng} = \\text{Âm đầu} + \\text{Vần} + \\text{Thanh điệu}',
            note: 'Ví dụ: tiếng "cá" = âm đầu c + vần a + thanh sắc',
          },
          {
            label: '12 nguyên âm đơn tiếng Việt',
            latex: 'a, \\text{ ă}, \\text{ â}, e, \\text{ ê}, i, o, \\text{ ô}, \\text{ ơ}, u, \\text{ ư}, y',
            note: 'Mỗi tiếng tiếng Việt bắt buộc phải có ít nhất 1 nguyên âm',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c1-l1-d1',
            typeName: 'Dạng 1: Phân biệt nguyên âm, phụ âm & phân tích cấu tạo tiếng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc to tiếng cần phân tích để nghe rõ âm đầu và phần vần.',
              'Bước 2: Tách riêng âm đầu (phụ âm đứng trước) và nguyên âm đứng sau.',
            ],
            examplePromptMd: 'Phân tích cấu tạo tiếng **"mẹ"** (âm đầu, nguyên âm, thanh điệu).',
            exampleSolutionMd:
              'Tiếng **"mẹ"** gồm: âm đầu **`m`**, nguyên âm **`e`**, và thanh **nặng** (dấu chấm dưới chữ `e`).',
            practiceItems: [
              {
                id: 'g1-tv-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bảng chữ cái tiếng Việt có tất cả bao nhiêu chữ cái?',
                hintMd: 'Gồm $12$ nguyên âm đơn và $17$ phụ âm đơn ($12 + 17$).',
                expectedAnswer: '29',
                solutionMd: 'Bảng chữ cái tiếng Việt có tất cả **$29$** chữ cái.',
              },
              {
                id: 'g1-tv-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong tiếng **"bố"**, chữ cái nào là âm đầu?',
                hintMd: 'Âm đầu là phụ âm đứng ở đầu tiếng.',
                expectedAnswer: 'b',
                solutionMd: 'Tiếng "bố" gồm âm đầu **`b`**, nguyên âm `ô` và thanh sắc. Vậy âm đầu là **`b`**.',
              },
            ],
          },
          {
            id: 'g1-tv-c1-l1-d2',
            typeName: 'Dạng 2: Ghép âm đầu, vần tạo tiếng có nghĩa',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Đọc ghép âm đầu với nguyên âm cho sẵn.',
              'Bước 2: Kiểm tra xem tiếng tạo thành có nghĩa quen thuộc trong cuộc sống không.',
            ],
            examplePromptMd: 'Ghép âm đầu `c` với nguyên âm `ô` được tiếng gì?',
            exampleSolutionMd:
              'Ghép `c` + `ô` = **`cô`** (cô giáo, cô chú).',
            practiceItems: [
              {
                id: 'g1-tv-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ghép âm đầu `th` với nguyên âm `ỏ` (thanh hỏi) ta được tiếng gì chỉ một con vật tai dài?',
                hintMd: 'Đánh vần: `thờ - o - tho - hỏi - ...`',
                expectedAnswer: 'thỏ',
                solutionMd: 'Ghép `th` + `o` + thanh hỏi ta được tiếng **`thỏ`** (con thỏ).',
              },
              {
                id: 'g1-tv-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong tiếng **"nhà"**, phụ âm ghép làm âm đầu là chữ gì?',
                hintMd: 'Phụ âm ghép gồm hai chữ cái đứng trước nguyên âm `a`.',
                expectedAnswer: 'nh',
                solutionMd: 'Tiếng "nhà" có âm đầu là phụ âm ghép **`nh`** (ghép với `a` và thanh huyền).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Câu Nhớ 5 Họ Nguyên Âm',
          title: 'Thuộc làu 12 nguyên âm chỉ bằng 5 chữ "UỂ OẢI"',
          standardTime: '30 giây',
          proTime: '5 giây',
          standardMd: 'Đọc dò từng chữ từ A đến Y để tìm xem chữ nào là nguyên âm nên rất hay bỏ sót `ă, â, ơ, ư`.',
          proMd:
            'Nhớ 2 tiếng **"UỂ OẢI"** (`u, e, o, a, i`) rồi gắn thêm mũ/râu của chúng (`ư, ê, ô, ơ, ă, â` và bạn `y`) → đủ sạch $12$ nguyên âm!',
          traps: [
            'Nhầm `d` và `đ`, hoặc nhầm chữ `b` (bụng bên phải) với chữ `d` (bụng bên trái) khi mới tập đọc.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c1-l1-qc1',
            questionMd: 'Chữ cái nào sau đây là **nguyên âm**?',
            options: ['`b`', '`ê`', '`m`', '`t`'],
            correctIdx: 1,
            explainMd: '`ê` nằm trong nhóm $12$ nguyên âm đơn; `b, m, t` là các phụ âm.',
          },
          {
            id: 'g1-tv-c1-l1-qc2',
            questionMd: 'Tiếng **"chợ"** có âm đầu là phụ âm ghép nào?',
            options: ['`c`', '`h`', '`ch`', '`ơ`'],
            correctIdx: 2,
            explainMd: 'Tiếng "chợ" gồm âm đầu `ch`, nguyên âm `ơ` và thanh nặng.',
          },
        ],
      },
      {
        id: 'g1-tv-c1-l2',
        lessonNumber: 2,
        titleKntt: '6 dấu thanh tiếng Việt & vị trí đặt dấu thanh đúng',
        titleCtst: 'Các dấu thanh: huyền, sắc, hỏi, ngã, nặng',
        estimatedMinutes: 15,
        summaryBullets: [
          'Tiếng Việt có **$6$ thanh điệu**: thanh **ngang** (không có dấu), thanh **huyền** (`\\`), thanh **sắc** (`/`), thanh **hỏi** (`?`), thanh **ngã** (`~`), thanh **nặng** (`.`).',
          'Chỉ có **$5$ dấu thanh** được viết lên chữ (vì thanh ngang không viết dấu).',
          '**Vị trí đặt dấu**: dấu huyền, sắc, hỏi, ngã đặt **trên đầu nguyên âm chính**; riêng dấu nặng đặt **ngay dưới nguyên âm chính**.',
        ],
        formulas: [
          {
            label: '6 thanh điệu tiếng Việt',
            latex: '\\text{ba (ngang)} \\;|\\; \\text{bà (huyền)} \\;|\\; \\text{bá (sắc)} \\;|\\; \\text{bả (hỏi)} \\;|\\; \\text{bã (ngã)} \\;|\\; \\text{bạ (nặng)}',
            note: 'Chỉ cần đổi dấu thanh là nghĩa của tiếng thay đổi hoàn toàn!',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c1-l2-d1',
            typeName: 'Dạng 1: Nhận diện thanh điệu & thêm dấu thanh tạo từ có nghĩa',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc rõ tiếng để phân biệt giọng đi xuống (huyền), đi lên (sắc), uốn (hỏi/ngã) hay ngắn chắc (nặng).',
              'Bước 2: Đặt dấu thanh đúng vị trí trên hoặc dưới nguyên âm.',
            ],
            examplePromptMd: 'Thêm dấu thanh vào tiếng `ca` để tạo tên một loài vật sống dưới nước.',
            exampleSolutionMd:
              'Thêm thanh sắc lên chữ `a` ta được tiếng **`cá`** (con cá).',
            practiceItems: [
              {
                id: 'g1-tv-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tiếng **"bà"** mang thanh điệu gì? (viết tên thanh: `ngang`, `huyền`, `sắc`, `hỏi`, `ngã` hoặc `nặng`)',
                hintMd: 'Dấu gạch nghiêng từ trái xuống phải gọi là dấu gì?',
                expectedAnswer: 'huyền',
                solutionMd: 'Tiếng "bà" có dấu gạch xuôi xuống là thanh **`huyền`**.',
              },
              {
                id: 'g1-tv-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Thêm dấu thanh thích hợp vào tiếng `me` để được từ chỉ người sinh ra em.',
                hintMd: 'Đặt dấu chấm nặng ở dưới chữ `e`.',
                expectedAnswer: 'mẹ',
                solutionMd: 'Thêm thanh nặng vào tiếng `me` ta được tiếng **`mẹ`**.',
              },
            ],
          },
          {
            id: 'g1-tv-c1-l2-d2',
            typeName: 'Dạng 2: Phân biệt dấu hỏi (?) và dấu ngã (~) trong từ quen thuộc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Đọc chuẩn giọng: thanh hỏi kéo dài nhẹ nhàng; thanh ngã có độ gãy, nhấn giọng lên cao.',
              'Bước 2: Gắn tiếng vào từ ghép quen thuộc (ví dụ: *cái mũ, quyển vở, chữ vẽ*) để không viết sai.',
            ],
            examplePromptMd: 'Chọn tiếng đúng chính tả: "quyển **vở**" hay "quyển **vỡ**"?',
            exampleSolutionMd:
              'Đồ dùng học tập để viết là **quyển vở** (dấu hỏi); còn "vỡ" (dấu ngã) là làm bể cốc chén.',
            practiceItems: [
              {
                id: 'g1-tv-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết tiếng đúng chính tả thay cho dấu `(...)`: "cái `(...)` bảo hiểm" (`mủ` hay `mũ`).',
                hintMd: 'Đồ đội trên đầu dùng dấu ngã.',
                expectedAnswer: 'mũ',
                solutionMd: 'Từ đúng là "cái **`mũ`** bảo hiểm" (còn "mủ" là nhựa cây).',
              },
              {
                id: 'g1-tv-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết tiếng đúng chính tả thay cho dấu `(...)`: "em tập `(...)` tranh" (`vẻ` hay `vẽ`).',
                hintMd: 'Hoạt động dùng bút màu tạo hình dùng dấu ngã.',
                expectedAnswer: 'vẽ',
                solutionMd: 'Từ đúng là "em tập **`vẽ`** tranh".',
              },
            ],
          },
        ],
        trick: {
          tag: 'Tay Vẽ Dấu Huyền — Sắc',
          title: 'Không bao giờ viết nhầm dấu huyền và dấu sắc',
          standardTime: '15 giây',
          proTime: '3 giây',
          standardMd: 'Hay viết ngược nét nghiêng dấu sắc thành dấu huyền ("bá" thành "bà").',
          proMd:
            'Nhớ mẹo: **Dấu sắc leo dốc đi lên** (từ dưới trái lên trên phải `/`, giọng đọc cao lên); **Dấu huyền trượt cầu trượt đi xuống** (từ trên trái xuống dưới phải `\\`, giọng trầm xuống)!',
          traps: [
            'Đặt nhầm dấu thanh lên đầu phụ âm (ví dụ đặt dấu trên chữ `b` thay vì chữ `a`).',
            'Nhầm số thanh điệu ($6$ thanh) với số dấu thanh viết ra ($5$ dấu).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c1-l2-qc1',
            questionMd: 'Tiếng Việt có tất cả bao nhiêu thanh điệu?',
            options: ['$4$ thanh', '$5$ thanh', '$6$ thanh', '$7$ thanh'],
            correctIdx: 2,
            explainMd: 'Gồm $6$ thanh: ngang, huyền, sắc, hỏi, ngã, nặng.',
          },
          {
            id: 'g1-tv-c1-l2-qc2',
            questionMd: 'Dấu thanh nào luôn được viết **ở phía dưới** nguyên âm?',
            options: ['Dấu huyền', 'Dấu hỏi', 'Dấu ngã', 'Dấu nặng'],
            correctIdx: 3,
            explainMd: 'Chỉ có dấu nặng (`.`) viết dưới nguyên âm, $4$ dấu còn lại viết phía trên.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-tv-c2',
    grade: 1,
    semester: 1,
    subjectCode: 'TIENG_VIET',
    chapterNumber: 2,
    titleKntt: 'Quy tắc chính tả vàng Lớp 1: c/k, g/gh, ng/ngh',
    titleCtst: 'Chủ đề 3 – 4: Đi chợ & Kì nghỉ (Luật chính tả e, ê, i)',
    ctstRef: 'Chủ đề 3 – 4 (SGK Tiếng Việt 1 CTST)',
    lessons: [
      {
        id: 'g1-tv-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Quy tắc viết c / k và g / gh (bộ ba thần kì e, ê, i)',
        titleCtst: 'Luật chính tả c/k và g/gh',
        estimatedMinutes: 15,
        summaryBullets: [
          'Chữ **`k`** và **`gh`** CHỈ đi cùng $3$ nguyên âm thân thiết: **`e, ê, i`** (ví dụ: *kẻ, kể, kì, ghẹ, ghế, ghi*).',
          'Chữ **`c`** và **`g`** đi với tất cả các nguyên âm còn lại: `a, ă, â, o, ô, ơ, u, ư` (ví dụ: *cá, cỏ, gà, gỗ*).',
          'Đọc giống nhau nhưng viết khác nhau — nhớ đúng bộ ba `e, ê, i` là bé không bao giờ sai chính tả!',
        ],
        formulas: [
          {
            label: 'Luật vàng c / k',
            latex: 'k + \\{e, \\text{ ê}, i\\} \\quad | \\quad c + \\{a, \\text{ ă}, \\text{ â}, o, \\text{ ô}, \\text{ ơ}, u, \\text{ ư}\\}',
            note: 'Ví dụ: kẹo, kênh, kính — cá, cơm, cúc',
          },
          {
            label: 'Luật vàng g / gh',
            latex: 'gh + \\{e, \\text{ ê}, i\\} \\quad | \\quad g + \\{a, \\text{ ă}, \\text{ â}, o, \\text{ ô}, \\text{ ơ}, u, \\text{ ư}\\}',
            note: 'Ví dụ: ghẹ, ghế, ghi — gà, gỗ, gấu',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c2-l1-d1',
            typeName: 'Dạng 1: Điền c hay k vào chỗ trống',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Nhìn ngay chữ cái đứng sau chỗ trống.',
              'Bước 2: Nếu là `e, ê, i` thì điền **`k`**; các nguyên âm khác điền **`c`**.',
            ],
            examplePromptMd: 'Điền `c` hay `k`: `...ẻ vở`, `...á vàng`.',
            exampleSolutionMd:
              '• Sau chỗ trống là `e` → điền **`k`**: **kẻ vở**.\n\n• Sau chỗ trống là `a` → điền **`c`**: **cá vàng**.',
            practiceItems: [
              {
                id: 'g1-tv-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền `c` hay `k` vào chỗ chấm: `...ể chuyện`.',
                hintMd: 'Đứng sau chỗ chấm là nguyên âm `ê`, nằm trong bộ ba `e, ê, i`!',
                expectedAnswer: 'k',
                solutionMd: 'Vì đứng trước `ê` nên ta điền **`k`** → **kể chuyện**.',
              },
              {
                id: 'g1-tv-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền `c` hay `k` vào chỗ chấm: `con ...ò`.',
                hintMd: 'Đứng sau chỗ chấm là nguyên âm `o`, không phải `e, ê, i`.',
                expectedAnswer: 'c',
                solutionMd: 'Vì đứng trước `o` nên ta điền **`c`** → **con cò**.',
              },
            ],
          },
          {
            id: 'g1-tv-c2-l1-d2',
            typeName: 'Dạng 2: Điền g hay gh vào chỗ trống',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Quan sát chữ cái ngay sau chỗ trống (nhớ bỏ qua dấu thanh).',
              'Bước 2: Gặp `e, ê, i` điền **`gh`**; còn lại điền **`g`**.',
            ],
            examplePromptMd: 'Điền `g` hay `gh`: `cái ...ế gỗ`.',
            exampleSolutionMd:
              'Đứng sau chỗ trống là chữ `ế` (họ `ê`) → điền **`gh`**: **cái ghế gỗ**.',
            practiceItems: [
              {
                id: 'g1-tv-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền `g` hay `gh` vào chỗ chấm: `...i chép`.',
                hintMd: 'Đứng sau chỗ chấm là nguyên âm `i`!',
                expectedAnswer: 'gh',
                solutionMd: 'Vì đứng trước `i` nên ta điền **`gh`** → **ghi chép**.',
              },
              {
                id: 'g1-tv-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền `g` hay `gh` vào chỗ chấm: `con ...à trống`.',
                hintMd: 'Đứng sau chỗ chấm là nguyên âm `a`.',
                expectedAnswer: 'g',
                solutionMd: 'Vì đứng trước `a` nên ta điền **`g`** → **con gà trống**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Câu Thần Chú E - Ê - I',
          title: 'Thuộc luật chính tả suốt 12 năm học chỉ bằng 1 câu vè',
          standardTime: '20 giây',
          proTime: '2 giây',
          standardMd: 'Đoán mò theo thói quen nên hay viết sai thành "gế", "cẻ", "gi chép".',
          proMd:
            'Đọc to: **"K, gh, ngh — chỉ chơi với bé E, Ê, I!"** Cứ nhìn thấy chữ `e, ê, i` là tự động bật **`k`** hoặc **`gh`** ngay lập tức!',
          traps: [
            'Viết sai "con gẹ" (đúng là **ghẹ**), "cái gế" (đúng là **ghế**), "con ciến" (đúng là **kiến**).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c2-l1-qc1',
            questionMd: 'Từ nào dưới đây viết **đúng** chính tả?',
            options: ['cái gế', 'kả nhà', 'cây kéo', 'gi bài'],
            correctIdx: 2,
            explainMd: '"kéo" có `k` đứng trước `e` là đúng (các từ kia phải là: ghế, cả, ghi).',
          },
          {
            id: 'g1-tv-c2-l1-qc2',
            questionMd: 'Âm đầu `gh` chỉ đứng trước nhóm nguyên âm nào?',
            options: ['`a, o, u`', '`e, ê, i`', '`ă, â, ô`', '`o, ô, ơ`'],
            correctIdx: 1,
            explainMd: 'Theo luật chính tả, `gh` chỉ ghép với `e, ê, i`.',
          },
        ],
      },
      {
        id: 'g1-tv-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Quy tắc viết ng / ngh & tổng ôn chính tả vàng Lớp 1',
        titleCtst: 'Luật chính tả ng/ngh & Ôn tập tổng hợp',
        estimatedMinutes: 15,
        summaryBullets: [
          'Cũng theo luật bộ ba `e, ê, i`: **`ngh`** CHỈ đi với **`e, ê, i`** (ví dụ: *nghe, nghé, nghệ, nghỉ*).',
          '**`ng`** đi với tất cả các nguyên âm còn lại: `a, ă, â, o, ô, ơ, u, ư` (ví dụ: *ngà, ngô, ngủ, ngựa*).',
          'Nhớ trọn bộ 3 cặp vàng Lớp 1: **`k / gh / ngh` đi với `e, ê, i`** — **`c / g / ng` đi với phần còn lại**!',
        ],
        formulas: [
          {
            label: 'Tổng hợp 3 cặp chính tả vàng',
            latex: '\\{k,\\; gh,\\; ngh\\} + \\{e, \\text{ ê}, i\\} \\quad \\Big| \\quad \\{c,\\; g,\\; ng\\} + \\text{còn lại}',
            note: 'Luật bất di bất dịch trong toàn bộ tiếng Việt',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c2-l2-d1',
            typeName: 'Dạng 1: Điền ng hay ngh vào từ, câu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Kiểm tra nguyên âm ngay sau chỗ trống.',
              'Bước 2: Thấy `e, ê, i` thì chọn **`ngh`** (3 chữ cái); còn lại chọn **`ng`** (2 chữ cái).',
            ],
            examplePromptMd: 'Điền `ng` hay `ngh`: `...ỉ hè`, `bắp ...ô`.',
            exampleSolutionMd:
              '• Trước `ỉ` (họ `i`) → điền **`ngh`**: **nghỉ hè**.\n\n• Trước `ô` → điền **`ng`**: **bắp ngô**.',
            practiceItems: [
              {
                id: 'g1-tv-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền `ng` hay `ngh` vào chỗ chấm: `lắng ...e`.',
                hintMd: 'Sau chỗ chấm là nguyên âm `e`!',
                expectedAnswer: 'ngh',
                solutionMd: 'Đứng trước `e` phải dùng **`ngh`** → **lắng nghe**.',
              },
              {
                id: 'g1-tv-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền `ng` hay `ngh` vào chỗ chấm: `con ...ựa`.',
                hintMd: 'Sau chỗ chấm là nguyên âm `ư` (không thuộc `e, ê, i`).',
                expectedAnswer: 'ng',
                solutionMd: 'Đứng trước `ư` dùng **`ng`** → **con ngựa**.',
              },
            ],
          },
          {
            id: 'g1-tv-c2-l2-d2',
            typeName: 'Dạng 2: Tìm và sửa lỗi sai chính tả tổng hợp (c/k, g/gh, ng/ngh)',
            level: 'NANG_CAO',
            methodSteps: [
              'Bước 1: Quét qua từng tiếng trong câu có chứa `c, k, g, gh, ng, ngh`.',
              'Bước 2: Soi nguyên âm ngay sau nó theo luật `e, ê, i` để phát hiện tiếng viết sai và sửa lại.',
            ],
            examplePromptMd: 'Tìm và sửa tiếng viết sai trong câu: *"Bé ngồi trên gế nghe cô kể chuyện."*',
            exampleSolutionMd:
              'Tiếng **"gế"** sai vì `g` không đi với `ê`. Sửa lại thành **`ghế`**.',
            practiceItems: [
              {
                id: 'g1-tv-c2-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Viết lại cho đúng tiếng bị sai chính tả trong câu: *"Em đi học về, cất cặp rồi đi ngỉ trưa."*',
                hintMd: 'Soi chữ `ngỉ` — đứng trước `i` phải dùng `ng` hay `ngh`?',
                expectedAnswer: 'nghỉ',
                solutionMd: 'Vì đứng trước `i` phải dùng `ngh`, nên sửa "ngỉ" thành **`nghỉ`**.',
              },
              {
                id: 'g1-tv-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết lại cho đúng tiếng bị sai chính tả trong cụm từ: *"củ gừng và củ ngệ"*.',
                hintMd: 'Soi tiếng "ngệ" — đứng trước `ê` phải viết thế nào?',
                expectedAnswer: 'nghệ',
                solutionMd: 'Đứng trước `ê` dùng `ngh`, nên sửa "ngệ" thành **`nghệ`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Chữ Dài Đi Với E-Ê-I',
          title: 'Mẹo hình ảnh nhớ `gh`, `ngh` không bao giờ lộn',
          standardTime: '20 giây',
          proTime: '3 giây',
          standardMd: 'Nhớ rời rạc từng từ "ghế, nghe, nghệ, nghỉ" rất dễ quên khi gặp từ lạ.',
          proMd:
            'So sánh độ dài: `gh` dài hơn `g`, `ngh` dài hơn `ng` → **"Anh dài (có thêm chữ `h`) luôn đi bảo vệ 3 em nhỏ `e, ê, i`!"**',
          traps: [
            'Nhầm `nghi` (nghĩ ngợi) với `ngy` hoặc viết thiếu chữ `h` thành "ngĩ", "ngệ".',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c2-l2-qc1',
            questionMd: 'Từ nào dưới đây viết **đúng** chính tả?',
            options: ['con ngé', 'củ nghô', 'nghỉ ngơi', 'ngồi nghế'],
            correctIdx: 2,
            explainMd: '"nghỉ ngơi" viết đúng vì `ngh` đi với `i` và `ng` đi với `ơ`.',
          },
          {
            id: 'g1-tv-c2-l2-qc2',
            questionMd: 'Dòng nào gồm toàn các từ viết **đúng** chính tả?',
            options: [
              'kì nghỉ, cái ghế, củ nghệ',
              'cì nghỉ, cái ghế, củ nghệ',
              'kì ngỉ, cái gế, củ nghệ',
              'kì nghỉ, cái ghế, củ ngệ',
            ],
            correctIdx: 0,
            explainMd: 'Cả 3 từ "kì nghỉ, cái ghế, củ nghệ" đều tuân thủ đúng luật `k, gh, ngh` đi với `e, ê, i`.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-tv-c3',
    grade: 1,
    semester: 1,
    subjectCode: 'TIENG_VIET',
    chapterNumber: 3,
    titleKntt: 'Ghép vần cơ bản & Vần có âm cuối (an/ang, ăt/ăc, ôn/ông, uôn/uông)',
    titleCtst: 'Chủ đề 7 – 14: Vần có âm cuối n/ng và t/c',
    ctstRef: 'Chủ đề 7 – 14 (SGK Tiếng Việt 1 CTST)',
    lessons: [
      {
        id: 'g1-tv-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Ghép vần có âm cuối n / ng (an/ang, ôn/ông, uôn/uông)',
        titleCtst: 'Phân biệt vần kết thúc bằng n và ng',
        estimatedMinutes: 15,
        summaryBullets: [
          'Vần kết thúc bằng **`n`** (`an, ăn, ân, ôn, uôn`): khi đọc xong, **đầu lưỡi chạm nhẹ lên chân răng trên** (ví dụ: *bàn, khăn, sân, chồn, chuồn*).',
          'Vần kết thúc bằng **`ng`** (`ang, ăng, âng, ông, uông`): khi đọc xong, **miệng mở rộng hơn và âm vang ở cuống họng** (ví dụ: *bảng, trăng, bông, chuông*).',
          'Vần kết thúc bằng `n` và `ng` đi được với cả **$6$ thanh điệu**.',
        ],
        formulas: [
          {
            label: 'Cặp vần âm cuối n / ng hay nhầm',
            latex: '\\text{an / ang} \\quad ; \\quad \\text{ôn / ông} \\quad ; \\quad \\text{uôn / uông}',
            note: 'Đặc biệt lưu ý với học sinh miền Nam rất hay đọc lẫn n và ng!',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c3-l1-d1',
            typeName: 'Dạng 1: Phân biệt và điền vần an/ang, ôn/ông',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc to từ, chú ý vị trí đầu lưỡi (`n` khép lưỡi chạm răng, `ng` mở rộng vang).',
              'Bước 2: Nhớ nghĩa của từ ghép để chọn đúng vần.',
            ],
            examplePromptMd: 'Điền `an` hay `ang`: `cái b... học`, `tấm b... đen`.',
            exampleSolutionMd:
              '• `cái bàn học` (vần **`an`**).\n\n• `tấm bảng đen` (vần **`ang`**).',
            practiceItems: [
              {
                id: 'g1-tv-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền `an` hay `ang` vào chỗ chấm: `màu v...` (màu của nắng, hoa mai).',
                hintMd: 'Màu của hoa mai là "màu vàng".',
                expectedAnswer: 'ang',
                solutionMd: 'Từ đúng là "màu v**àng**" → điền vần **`ang`**.',
              },
              {
                id: 'g1-tv-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền `ôn` hay `ông` vào chỗ chấm: `b... hoa`.',
                hintMd: 'Đọc rõ "bông hoa", miệng mở vang nên là `ông`.',
                expectedAnswer: 'ông',
                solutionMd: 'Từ đúng là "b**ông** hoa" → điền vần **`ông`**.',
              },
            ],
          },
          {
            id: 'g1-tv-c3-l1-d2',
            typeName: 'Dạng 2: Phân biệt vần khó uôn / uông & đặt dấu thanh đúng chỗ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Nhận diện cặp `uôn` (chuồn chuồn, buồn, cuốn vở) và `uông` (chuông, vuông, ruộng).',
              'Bước 2: Trong vần có âm cuối `uôn, uông`, dấu thanh luôn đặt trên chữ **`ô`**!',
            ],
            examplePromptMd: 'Điền `uôn` hay `uông`: `hình v...`, `con ch... ch...`.',
            exampleSolutionMd:
              '• `hình vuông` (vần **`uông`**).\n\n• `con chuồn chuồn` (vần **`uôn`**).',
            practiceItems: [
              {
                id: 'g1-tv-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền `uôn` hay `uông` vào chỗ chấm: `cái ch... cửa` (kêu leng keng).',
                hintMd: 'Tiếng kêu vang ngân dài nên dùng vần kết thúc bằng `ng` (`chuông`).',
                expectedAnswer: 'uông',
                solutionMd: 'Từ đúng là "cái ch**uông** cửa" → điền **`uông`**.',
              },
              {
                id: 'g1-tv-c3-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong tiếng **"cuốn"** (cuốn sách), dấu sắc được đặt trên chữ cái nào?',
                hintMd: 'Trong vần `uôn`, nguyên âm chính có mũ là chữ `ô`.',
                expectedAnswer: 'ô',
                solutionMd: 'Trong vần `uôn` có âm cuối `n`, dấu thanh luôn đặt trên chữ **`ô`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Cắn Nhẹ Đầu Lưỡi',
          title: 'Phân biệt n / ng chuẩn cho học sinh TP.HCM',
          standardTime: '20 giây',
          proTime: '5 giây',
          standardMd: 'Đọc lướt "bàn" và "bàng" giống hệt nhau nên viết chính tả rất hay lẫn lộn.',
          proMd:
            'Tập mẹo **gương soi**: đọc `an, ôn, uôn` thấy **đầu lưỡi chạm sát răng trên** (cái bàn, cuốn sách); đọc `ang, ông, uông` thấy **họng rung vang** (tấm bảng, cái chuông)!',
          traps: [
            'Viết sai "hình vuôn" (đúng là **vuông**), "con chuồng chuồng" (đúng là **chuồn chuồn**).',
            'Đặt nhầm dấu thanh lên chữ `u` thay vì chữ `ô` trong `cuốn`, `ruộng`.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c3-l1-qc1',
            questionMd: 'Từ nào dưới đây viết **đúng** chính tả?',
            options: ['hình vuôn', 'bông hoa', 'cái chuôn', 'cánh đồng lú'],
            correctIdx: 1,
            explainMd: '"bông hoa" viết đúng vần `ông`. Các từ đúng phải là: hình vuông, cái chuông.',
          },
          {
            id: 'g1-tv-c3-l1-qc2',
            questionMd: 'Cặp từ nào viết đúng cả hai từ?',
            options: ['cái bàn – tấm bảng', 'cái bàng – tấm bản', 'con chuồng – cái chuôn', 'bông hoa – con chông'],
            correctIdx: 0,
            explainMd: 'Cái bàn (`an`) để ngồi học, tấm bảng (`ang`) để cô viết phấn.',
          },
        ],
      },
      {
        id: 'g1-tv-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Phân biệt vần có âm cuối t / c (ăt/ăc, at/ac, ôt/ôc)',
        titleCtst: 'Vần kết thúc bằng t và c',
        estimatedMinutes: 15,
        summaryBullets: [
          'Các vần kết thúc bằng **`t`** (`at, ăt, ât, ôt`) và **`c`** (`ac, ăc, âc, ôc`) CHỈ đi với **$2$ dấu thanh**: thanh **sắc** (`/`) và thanh **nặng** (`.`)!',
          'Mẹo phân biệt âm cuối: đọc `t` đầu lưỡi chạm răng trên gọn gàng (*mặt trời, cắt giấy*); đọc `c` gốc lưỡi nâng ở cuống họng (*mặc áo, sắc màu*).',
          'Không bao giờ có tiếng kết thúc bằng `t` hay `c` mà mang thanh ngang, huyền, hỏi, ngã!',
        ],
        formulas: [
          {
            label: 'Quy tắc thanh điệu của vần cuối t / c',
            latex: '\\text{Vần kết thúc } t, c \\implies \\text{CHỈ đi với thanh Sắc (/) hoặc Nặng (.)}',
            note: 'Ví dụ: mắt, mặt, mặc, bắc, hót, cột, ốc, cốc',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c3-l2-d1',
            typeName: 'Dạng 1: Phân biệt cặp vần ăt / ăc và at / ac',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc rõ nghĩa của từ (ví dụ: *đôi mắt* khác *mắc áo*; *ca hát* khác *con hạc*).',
              'Bước 2: Điền đúng vần có âm cuối `t` hay `c` kèm dấu sắc hoặc nặng.',
            ],
            examplePromptMd: 'Điền `ăt` hay `ăc`: `đôi m...`, `m... áo ấm`.',
            exampleSolutionMd:
              '• `đôi mắt` (vần **`ăt`**, thanh sắc).\n\n• `mặc áo ấm` (vần **`ăc`**, thanh nặng).',
            practiceItems: [
              {
                id: 'g1-tv-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền `ăt` hay `ăc` vào chỗ chấm (chưa cần dấu thanh): `m... trời`.',
                hintMd: '"mặt trời" kết thúc bằng âm `t` giống khuôn mặt.',
                expectedAnswer: 'ăt',
                solutionMd: 'Từ đúng là "**mặt** trời" → vần **`ăt`** (thêm dấu nặng).',
              },
              {
                id: 'g1-tv-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền `at` hay `ac` vào chỗ chấm (chưa cần dấu thanh): `chim h...` (chim ca hát líu lo).',
                hintMd: '"ca hát" dùng vần `at`.',
                expectedAnswer: 'at',
                solutionMd: 'Từ đúng là "chim **hát**" → vần **`at`** (thêm dấu sắc).',
              },
            ],
          },
          {
            id: 'g1-tv-c3-l2-d2',
            typeName: 'Dạng 2: Phân biệt ôt / ôc & sửa lỗi chính tả t / c',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Phân biệt các từ quen thuộc dùng `ôt` (*cột cờ, tốt bụng, cà rốt*) và `ôc` (*cái cốc, con ốc, gốc cây*).',
              'Bước 2: Kiểm tra dấu thanh chắc chắn là dấu sắc hoặc nặng.',
            ],
            examplePromptMd: 'Điền `ôt` hay `ôc`: `củ cà r...`, `g... cây đa`.',
            exampleSolutionMd:
              '• `củ cà rốt` (vần **`ôt`**).\n\n• `gốc cây đa` (vần **`ôc`**).',
            practiceItems: [
              {
                id: 'g1-tv-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết tiếng đúng chính tả thay cho dấu `(...)`: "con `(...)` sên" (`ốt` hay `ốc`).',
                hintMd: 'Con vật có vỏ xoắn trên lưng là "ốc sên".',
                expectedAnswer: 'ốc',
                solutionMd: 'Từ đúng là "con **`ốc`** sên" (vần `ôc`, thanh sắc).',
              },
              {
                id: 'g1-tv-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết tiếng đúng chính tả thay cho dấu `(...)`: "kéo `(...)` giấy" (`cắt` hay `cắc`).',
                hintMd: 'Dùng kéo cắt giấy mang vần `ăt`.',
                expectedAnswer: 'cắt',
                solutionMd: 'Từ đúng là "kéo **`cắt`** giấy" (vần `ăt`, thanh sắc).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Cặp Đôi Sắc — Nặng',
          title: 'Kiểm tra vần t/c siêu nhanh bằng 2 dấu thanh',
          standardTime: '20 giây',
          proTime: '5 giây',
          standardMd: 'Đôi khi viết thiếu dấu thanh ("con oc", "mat troi") mà không nhận ra ngay.',
          proMd:
            'Cứ thấy cuối chữ là **`t` hoặc `c`** thì mắt soi ngay xem đã có **dấu sắc (`/`) hoặc dấu nặng (`.`)** chưa — nếu chưa có dấu là chắc chắn viết thiếu!',
          traps: [
            'Nhầm lẫn "mặt áo" (sai) với **mặc áo** (đúng); "đôi mắc" (sai) với **đôi mắt** (đúng).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c3-l2-qc1',
            questionMd: 'Vần kết thúc bằng `t` hoặc `c` chỉ có thể mang những dấu thanh nào?',
            options: ['Huyền và sắc', 'Sắc và nặng', 'Hỏi và ngã', 'Cả 6 thanh'],
            correctIdx: 1,
            explainMd: 'Mọi tiếng có âm cuối `t, c` (và `p, ch`) chỉ đi với thanh sắc hoặc thanh nặng.',
          },
          {
            id: 'g1-tv-c3-l2-qc2',
            questionMd: 'Từ nào dưới đây viết **đúng** chính tả?',
            options: ['củ cà rốc', 'gốt cây', 'mặc áo mới', 'đôi mắc đẹp'],
            correctIdx: 2,
            explainMd: '"mặc áo mới" viết đúng; các từ kia phải sửa thành: cà rốt, gốc cây, đôi mắt.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // HỌC KÌ 2
  // =========================================================================
  {
    id: 'g1-tv-c4',
    grade: 1,
    semester: 2,
    subjectCode: 'TIENG_VIET',
    chapterNumber: 4,
    titleKntt: 'Vần khó có âm đệm (oa, oe, uy, uân, uyên) & Âm đầu dễ nhầm (l/n, s/x, ch/tr)',
    titleCtst: 'Chủ đề 15 – 18: Vần tròn môi & Luyện chính tả âm đầu',
    ctstRef: 'Chủ đề 15 – 18 (SGK Tiếng Việt 1 CTST)',
    lessons: [
      {
        id: 'g1-tv-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc – viết vần có âm đệm (oa, oe, uy, uân, uyên) & đặt dấu thanh',
        titleCtst: 'Vần có âm đệm o, u (oa, oe, uy, uân, uyên)',
        estimatedMinutes: 15,
        summaryBullets: [
          'Khi đọc các vần có âm đệm `o, u` (`oa, oe, uy, uân, uyên`), môi bé **tròn lại** (ví dụ: *bông hoa, chim chích chòe, thủy tinh, mùa xuân, bóng chuyền*).',
          '**Quy tắc đặt dấu thanh**: đặt vào **nguyên âm chính** (chữ đứng sau âm đệm `o, u`), ví dụ: *hòa, khỏe, quý, tuần, truyện* (không đặt trên chữ `u` trong `uân, uyên`).',
          'Vần `uyên` có $4$ chữ cái (`u-y-ê-n`), khi đánh vần ghép rõ `uy + ên` (ví dụ: *thuyền, quyển, luyện*).',
        ],
        formulas: [
          {
            label: 'Vị trí dấu thanh ở vần có âm đệm',
            latex: '\\text{o}\\underline{\\text{á}},\\; \\text{o}\\underline{\\text{ẻ}},\\; \\text{u}\\underline{\\text{ý}},\\; \\text{u}\\underline{\\text{ầ}}\\text{n},\\; \\text{uy}\\underline{\\text{ệ}}\\text{n}',
            note: 'Luôn đặt dấu thanh vào nguyên âm chính (chữ gạch chân)!',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c4-l1-d1',
            typeName: 'Dạng 1: Ghép và điền vần tròn môi oa, oe, uy, uân, uyên',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc to từ, nghe xem môi có tròn lại ở đầu vần không.',
              'Bước 2: Xác định đúng nguyên âm chính (`a, e, y, â, ê`) để chọn vần phù hợp.',
            ],
            examplePromptMd: 'Điền `oa` hay `oe`: `bông h...`, `chích ch...`.',
            exampleSolutionMd:
              '• `bông hoa` (vần **`oa`**).\n\n• `chích chòe` (vần **`oe`**, thanh huyền).',
            practiceItems: [
              {
                id: 'g1-tv-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền `uân` hay `uyên` vào chỗ chấm: `mùa x...` (mùa có Tết Nguyên Đán và hoa mai nở).',
                hintMd: 'Đọc rõ "mùa xuân" — có nguyên âm `â`.',
                expectedAnswer: 'uân',
                solutionMd: 'Từ đúng là "mùa x**uân**" → điền vần **`uân`**.',
              },
              {
                id: 'g1-tv-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền `uân` hay `uyên` vào chỗ chấm: `con th...` (chạy trên sông, biển).',
                hintMd: '"con thuyền" kết thúc bằng âm `ên`.',
                expectedAnswer: 'uyên',
                solutionMd: 'Từ đúng là "con th**uyền**" → điền vần **`uyên`** (thêm dấu huyền).',
              },
            ],
          },
          {
            id: 'g1-tv-c4-l1-d2',
            typeName: 'Dạng 2: Đặt dấu thanh chuẩn trong vần khó uân, uyên, oa, oe',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Tìm nguyên âm có dấu mũ (`â, ê`) — nếu có thì dấu thanh LUÔN đặt trên chữ có mũ đó.',
              'Bước 2: Với `oa, oe, uy`, chuẩn SGK hiện đại đặt dấu vào chữ thứ hai (`a, e, y`): *hòa, khỏe, thúy*.',
            ],
            examplePromptMd: 'Trong tiếng **"quyển"** (quyển sách), dấu hỏi đặt trên chữ cái nào?',
            exampleSolutionMd:
              'Vần `uyên` có chữ `ê` là nguyên âm chính (có mũ) nên dấu hỏi đặt trên chữ **`ê`**.',
            practiceItems: [
              {
                id: 'g1-tv-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong tiếng **"tuần"** (một tuần lễ), dấu huyền được đặt trên chữ cái nào?',
                hintMd: 'Chữ cái có dấu mũ trong vần `uân` là chữ gì?',
                expectedAnswer: 'â',
                solutionMd: 'Dấu huyền đặt trên nguyên âm chính **`â`** → **tuần**.',
              },
              {
                id: 'g1-tv-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết tiếng đúng chính tả cho từ chỉ quyển sách có hình vẽ và câu chuyện: `... tranh` (`truyện` hay `truyên`).',
                hintMd: 'Tiếng "truyện" có thanh nặng đặt dưới chữ `ê`.',
                expectedAnswer: 'truyện',
                solutionMd: 'Từ đúng là "**`truyện`** tranh".',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mũ Ở Đâu — Dấu Ở Đó',
          title: 'Đặt dấu thanh vần khó chuẩn 100% không cần suy nghĩ',
          standardTime: '15 giây',
          proTime: '2 giây',
          standardMd: 'Đặt bừa dấu thanh lên chữ `u` hoặc `y` trong `tuần, quyển, chuyện`.',
          proMd:
            'Ghi nhớ quy tắc siêu ngắn: **"Chữ nào đội mũ (`â, ê, ô`) thì gánh luôn dấu thanh!"** Ví dụ: `tuần` (trên `â`), `thuyền` (trên `ê`), `cuốn` (trên `ô`).',
          traps: [
            'Viết thiếu chữ `y` trong vần `uyên` (viết sai "thuyền" thành "thuền", "quyển" thành "quển").',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c4-l1-qc1',
            questionMd: 'Từ nào dưới đây viết **đúng** chính tả?',
            options: ['con thuền', 'quyển vở', 'mùa xuên', 'bông hỏa'],
            correctIdx: 1,
            explainMd: '"quyển vở" viết đúng vần `uyên` và đặt dấu hỏi trên chữ `ê`.',
          },
          {
            id: 'g1-tv-c4-l1-qc2',
            questionMd: 'Tiếng **"khỏe"** trong "khỏe mạnh" chứa vần nào?',
            options: ['`oa`', '`oe`', '`uy`', '`uê`'],
            correctIdx: 1,
            explainMd: 'Tiếng "khỏe" gồm âm đầu `kh`, vần `oe` và thanh hỏi.',
          },
        ],
      },
      {
        id: 'g1-tv-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Phân biệt âm đầu dễ nhầm: l / n, s / x, ch / tr',
        titleCtst: 'Luyện chính tả phân biệt l/n, s/x, ch/tr',
        estimatedMinutes: 15,
        summaryBullets: [
          '**`l / n`**: chữ **`l`** đứng được trước vần có âm đệm (`loa, loe, luyện`), còn **`n`** hầu như không đi với vần có âm đệm!',
          '**`s / x`**: đọc **`s`** uốn lưỡi lên (như *ngôi sao, con sóc, dòng sông*); đọc **`x`** nhẹ nhàng không uốn lưỡi (như *màu xanh, xe đạp, mùa xuân*).',
          '**`ch / tr`**: **`tr`** đọc uốn lưỡi (*con trâu, mặt trời, cây tre*); **`ch`** đọc nhẹ đầu lưỡi (*con chó, cái chổi, chăm chỉ*).',
        ],
        formulas: [
          {
            label: 'Mẹo loại trừ với vần âm đệm',
            latex: '\\text{Vần âm đệm (oa, oe, uy, uân, uyên)} \\implies \\text{Dùng } l,\\; x,\\; ch \\text{ (hiếm khi } n,\\; s,\\; tr)',
            note: 'Ví dụ: cái loa, mùa xuân, chuyện kể, xoay tròn',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c4-l2-d1',
            typeName: 'Dạng 1: Phân biệt l / n và s / x qua từ ngữ quen thuộc',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc kỹ cả cụm từ để hiểu nghĩa (ví dụ: *nắng ấm* khác *lắng nghe*; *ngôi sao* khác *xôn xao*).',
              'Bước 2: Áp dụng mẹo âm đệm: trước `oa, oe, uân, uyên` ưu tiên chọn `l` và `x`.',
            ],
            examplePromptMd: 'Điền `s` hay `x`: `ngôi ...ao`, `mùa ...uân`.',
            exampleSolutionMd:
              '• `ngôi sao` (âm đầu **`s`**).\n\n• `mùa xuân` (vần `uân` có âm đệm → âm đầu **`x`**).',
            practiceItems: [
              {
                id: 'g1-tv-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền `l` hay `n` vào chỗ chấm: `cái ...oa phát thanh`.',
                hintMd: 'Vần `oa` có âm đệm nên chỉ đi với `l`!',
                expectedAnswer: 'l',
                solutionMd: 'Vì đứng trước vần `oa` có âm đệm nên ta điền **`l`** → **cái loa**.',
              },
              {
                id: 'g1-tv-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền `s` hay `x` vào chỗ chấm: `...e đạp`.',
                hintMd: 'Phương tiện hai bánh đạp bằng chân viết bằng chữ `x`.',
                expectedAnswer: 'x',
                solutionMd: 'Từ đúng là "**xe** đạp" → điền **`x`**.',
              },
            ],
          },
          {
            id: 'g1-tv-c4-l2-d2',
            typeName: 'Dạng 2: Phân biệt ch / tr theo chủ đề (đồ dùng, gia đình, thiên nhiên)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Ghi nhớ mẹo hay: tên **đồ dùng trong nhà** và **người thân** phần lớn viết bằng **`ch`** (*chăn, chiếu, chổi, chén, cha, chú, chị, cháu*).',
              'Bước 2: Nhiều từ chỉ **cây cối, bầu trời, vị trí** dùng **`tr`** (*tre, trúc, trăng, trời, trên, trong, trước*).',
            ],
            examplePromptMd: 'Điền `ch` hay `tr`: `mặt ...ời`, `cái ...ổi`.',
            exampleSolutionMd:
              '• `mặt trời` (thiên nhiên → **`tr`**).\n\n• `cái chổi` (đồ dùng trong nhà → **`ch`**).',
            practiceItems: [
              {
                id: 'g1-tv-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền `ch` hay `tr` vào chỗ chấm: `vầng ...ăng sáng`.',
                hintMd: 'Từ chỉ bầu trời, thiên nhiên dùng `tr`.',
                expectedAnswer: 'tr',
                solutionMd: 'Từ đúng là "vầng **trăng** sáng" → điền **`tr`**.',
              },
              {
                id: 'g1-tv-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền `ch` hay `tr` vào chỗ chấm: `cái ...én` (dùng để ăn cơm).',
                hintMd: 'Đồ dùng quen thuộc trong gia đình thường dùng `ch`!',
                expectedAnswer: 'ch',
                solutionMd: 'Từ đúng là "cái **chén**" → điền **`ch`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Đồ Dùng Gia Đình = CH',
          title: 'Phân biệt ch / tr đúng ngay 9/10 từ quen thuộc',
          standardTime: '25 giây',
          proTime: '5 giây',
          standardMd: 'Đọc "tr" và "ch" giống nhau nên lúc viết chính tả phải đoán may rủi.',
          proMd:
            'Nhớ 2 nhóm vàng:\n• **Người thân & Đồ dùng trong nhà** → **`ch`**: *cha, chú, chị, cháu, chăn, chiếu, chổi, chén, chảo, chai*.\n• **Bầu trời & Cây tre** → **`tr`**: *trời, trăng, trưa, tre, trúc, trắng, tròn*.',
          traps: [
            'Nhầm "quyển truyện" (`tr` — câu chuyện đọc) với "nói chuyện" (`ch` — trò chuyện).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c4-l2-qc1',
            questionMd: 'Từ nào dưới đây viết **đúng** chính tả?',
            options: ['ngôi xao', 'cây che', 'mùa xuân', 'cái noa'],
            correctIdx: 2,
            explainMd: '"mùa xuân" viết đúng `x`; các từ kia phải là: ngôi sao, cây tre, cái loa.',
          },
          {
            id: 'g1-tv-c4-l2-qc2',
            questionMd: 'Nhóm từ nào viết đúng tất cả âm đầu `ch / tr`?',
            options: [
              'mặt trời, cái chổi, chăm chỉ',
              'mặt chời, cái chổi, chăm chỉ',
              'mặt trời, cái trổi, trăm chỉ',
              'mặt chời, cái trổi, chăm chỉ',
            ],
            correctIdx: 0,
            explainMd: '"mặt trời" dùng `tr`; "cái chổi, chăm chỉ" dùng `ch`.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-tv-c5',
    grade: 1,
    semester: 2,
    subjectCode: 'TIENG_VIET',
    chapterNumber: 5,
    titleKntt: 'Đọc hiểu đoạn văn ngắn & Quy tắc viết hoa, dấu chấm – chấm hỏi',
    titleCtst: 'Chủ đề 23 – 28: Tập đọc hiểu & Chính tả câu văn',
    ctstRef: 'Chủ đề 23 – 28 (SGK Tiếng Việt 1 CTST)',
    lessons: [
      {
        id: 'g1-tv-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu đoạn văn ngắn — Tìm chi tiết & trả lời câu hỏi',
        titleCtst: 'Đọc hiểu bài văn, bài thơ ngắn',
        estimatedMinutes: 15,
        summaryBullets: [
          'Đọc bài ít nhất **$2$ lần**: lần $1$ đọc thành tiếng ngắt nghỉ đúng dấu phẩy (`,`) và dấu chấm (`.`); lần $2$ tìm ý chính.',
          'Muốn trả lời câu hỏi đọc hiểu chính xác, hãy **tìm câu có chứa từ khóa giống câu hỏi** ngay trong đoạn văn.',
          'Khi trả lời câu hỏi tự luận, nên trả lời **tròn câu** (đủ chủ ngữ, vị ngữ), tránh trả lời cụt lủn một từ.',
        ],
        formulas: [
          {
            label: '3 bước đọc hiểu nhanh',
            latex: '\\text{Đọc kỹ đoạn} \\to \\text{Gạch chân từ khóa câu hỏi} \\to \\text{Trích thông tin \& Trả lời tròn câu}',
            note: 'Mọi câu trả lời Lớp 1 đều nằm ngay trong đoạn văn!',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c5-l1-d1',
            typeName: 'Dạng 1: Tìm thông tin trực tiếp trong đoạn văn ngắn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc câu hỏi xem hỏi **Ai? Con gì? Làm gì? Ở đâu? Khi nào?**',
              'Bước 2: Dò ngược lên đoạn văn để tìm đúng chi tiết trả lời.',
            ],
            examplePromptMd:
              'Đọc đoạn văn:\n*"Sáng sớm, bé Na ra sân tưới hoa cùng bà. Những bông hoa hồng đỏ thắm rung rinh trong nắng mai."*\nHỏi: Bé Na ra sân làm gì cùng bà?',
            exampleSolutionMd:
              'Dò câu $1$: "Sáng sớm, bé Na ra sân **tưới hoa** cùng bà."\n\nTrả lời: Bé Na ra sân **tưới hoa** cùng bà.',
            practiceItems: [
              {
                id: 'g1-tv-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Đọc đoạn văn: *"Chú mèo Mướp có bộ lông màu vàng sọc nâu. Mỗi buổi trưa, Mướp thường nằm sưởi nắng ngoài hiên nhà."* Hỏi: Chú mèo tên là gì?',
                hintMd: 'Nhìn ngay $3$ chữ đầu tiên của đoạn văn.',
                expectedAnswer: 'Mướp',
                solutionMd: 'Theo câu đầu tiên, chú mèo tên là **`Mướp`**.',
              },
              {
                id: 'g1-tv-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Vẫn đoạn văn về mèo Mướp ở trên: Đoạn văn trên có tất cả bao nhiêu câu?',
                hintMd: 'Đếm số dấu chấm kết thúc câu trong đoạn văn.',
                expectedAnswer: '2',
                solutionMd: 'Đoạn văn có $2$ dấu chấm kết thúc câu nên gồm **$2$** câu.',
              },
            ],
          },
          {
            id: 'g1-tv-c5-l1-d2',
            typeName: 'Dạng 2: Hiểu ý nghĩa, cảm xúc & tìm tiếng cùng vần trong bài đọc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Đọc kĩ hành động của nhân vật để rút ra đức tính (chăm chỉ, hiếu thảo, yêu thiên nhiên...).',
              'Bước 2: Khi tìm tiếng có vần cho trước, soi lần lượt từng tiếng từ đầu đến cuối đoạn.',
            ],
            examplePromptMd:
              'Đọc câu: *"Sáng nào Minh cũng tự gấp chăn gọn gàng rồi mới đánh răng rửa mặt."* Minh là cậu bé như thế nào?',
            exampleSolutionMd:
              'Minh tự gấp chăn gọn gàng mỗi sáng → Minh là cậu bé **chăm chỉ, tự giác và ngăn nắp**.',
            practiceItems: [
              {
                id: 'g1-tv-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Tìm tiếng có chứa vần **`an`** trong câu sau: *"Sân trường em có hàng bàng tỏa bóng mát và nhiều bạn nhỏ vui chơi."*',
                hintMd: 'Soi kĩ tiếng "bàng" (`ang`) và tiếng "bạn" (`an`)!',
                expectedAnswer: 'bạn',
                solutionMd: 'Tiếng chứa vần `an` là **`bạn`** (còn "hàng, bàng" chứa vần `ang`).',
              },
              {
                id: 'g1-tv-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Tìm tiếng có chứa vần **`oa`** trong câu: *"Bé Lan rất thích vẽ những bông hoa rực rỡ sắc màu."*',
                hintMd: 'Tìm tiếng có ghép hai nguyên âm `o` và `a` đứng cạnh nhau.',
                expectedAnswer: 'hoa',
                solutionMd: 'Tiếng chứa vần `oa` trong câu là **`hoa`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Dò Từ Khóa Trong Bài',
          title: 'Trả lời đọc hiểu đúng 100% không bị sót chi tiết',
          standardTime: '60 giây',
          proTime: '20 giây',
          standardMd: 'Đọc qua một lần rồi đoán theo trí nhớ nên hay bỏ sót chữ hoặc trả lời sai.',
          proMd:
            'Đặt ngón tay trỏ lên từng dòng để **tìm chữ giống hệt câu hỏi**, gạch chân ngay chỗ đó rồi chép gọn lại thành câu trả lời tròn ý!',
          traps: [
            'Nhầm số dòng với số câu: $1$ câu dài có thể xuống dòng, phải đếm theo **dấu kết thúc câu** (`.`, `?`, `!`).',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c5-l1-qc1',
            questionMd: 'Khi đọc gặp dấu chấm (`.`), em cần làm gì?',
            options: ['Đọc thật nhanh lướt qua', 'Ngừng nghỉ hơi dài hơn dấu phẩy', 'Đọc nhỏ lại như thì thầm', 'Không cần nghỉ hơi'],
            correctIdx: 1,
            explainMd: 'Gặp dấu phẩy (`,`) nghỉ hơi ngắn; gặp dấu chấm (`.`) nghỉ hơi dài hơn để tách rõ câu.',
          },
          {
            id: 'g1-tv-c5-l1-qc2',
            questionMd: 'Đoạn văn: *"Trời mưa lất phất. Các bạn chim ríu rít tìm chỗ trú. Mấy chiếc lá xanh rung rinh."* có mấy câu?',
            options: ['$1$ câu', '$2$ câu', '$3$ câu', '$4$ câu'],
            correctIdx: 2,
            explainMd: 'Đoạn văn có $3$ dấu chấm kết thúc nên có đúng $3$ câu.',
          },
        ],
      },
      {
        id: 'g1-tv-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Quy tắc viết hoa đầu câu, tên riêng & dùng dấu chấm (.), chấm hỏi (?)',
        titleCtst: 'Chính tả viết hoa & Dấu câu cơ bản',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Viết hoa bắt buộc ở 2 chỗ**: (1) Chữ cái đầu tiên của mỗi câu (đầu đoạn và ngay sau dấu `.`, `?`, `!`); (2) **Tên riêng** của người, con vật đặt tên, địa danh (ví dụ: *Lan, Minh, Hà Nội, Thành phố Hồ Chí Minh*).',
          '**Dấu chấm (`.`)**: đặt ở cuối **câu kể** (giới thiệu, tả, kể lại sự việc).',
          '**Dấu chấm hỏi (`?`)**: đặt ở cuối **câu hỏi** (thường có các từ *ai, gì, nào, ở đâu, khi nào, bao nhiêu, không, nhé?*).',
        ],
        formulas: [
          {
            label: 'Quy tắc dấu câu & viết hoa',
            latex: '\\text{Câu kể } \\to \\text{ dấu (.)} \\quad | \\quad \\text{Câu hỏi } \\to \\text{ dấu (?)} \\quad | \\quad \\text{Đầu câu \& Tên riêng } \\to \\text{ Viết HOA}',
            note: 'Viết xong một câu luôn kiểm tra: đầu có HOA chưa, cuối có DẤU chưa?',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c5-l2-d1',
            typeName: 'Dạng 1: Điền dấu chấm (.) hay dấu chấm hỏi (?) vào cuối câu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Đọc câu xem có phải đang hỏi người khác không (tìm từ khóa *gì, ở đâu, không, mấy, ai*).',
              'Bước 2: Câu hỏi điền **`?`**; câu kể bình thường điền **`.`**.',
            ],
            examplePromptMd: 'Điền dấu `.` hay `?`: *"Hôm nay em đi học có vui không..."*',
            exampleSolutionMd:
              'Câu có từ "có ... không" dùng để hỏi nên cuối câu điền dấu **`?`**.',
            practiceItems: [
              {
                id: 'g1-tv-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền dấu `.` hoặc `?` vào cuối câu sau: *"Bạn thích đọc quyển truyện nào nhất..."*',
                hintMd: 'Câu có từ để hỏi "nào nhất".',
                expectedAnswer: '?',
                solutionMd: 'Đây là câu hỏi (có từ "nào nhất") nên điền dấu **`?`**.',
              },
              {
                id: 'g1-tv-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền dấu `.` hoặc `?` vào cuối câu sau: *"Em rất yêu quý cô giáo chủ nhiệm lớp Một..."*',
                hintMd: 'Câu kể lại tình cảm của em, không hỏi ai cả.',
                expectedAnswer: '.',
                solutionMd: 'Đây là câu kể nên cuối câu điền dấu **`.`**.',
              },
            ],
          },
          {
            id: 'g1-tv-c5-l2-d2',
            typeName: 'Dạng 2: Tìm lỗi viết hoa đầu câu và tên riêng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Soi chữ cái đầu câu xem đã viết hoa chưa.',
              'Bước 2: Soi tất cả tên riêng (tên người, tên tỉnh/thành phố) xem đã viết hoa chữ cái đầu mỗi tiếng chưa.',
            ],
            examplePromptMd: 'Trong câu *"Chủ nhật, bé nam được bố đưa đi thảo cầm viên."*, tên riêng nào cần viết hoa?',
            exampleSolutionMd:
              'Tên riêng của bạn nhỏ là **"nam"** cần sửa viết hoa thành **`Nam`**.',
            practiceItems: [
              {
                id: 'g1-tv-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm và viết lại cho đúng tên riêng bị viết sai trong câu: *"Bạn mai là tổ trưởng tổ Một."*',
                hintMd: 'Tên riêng của bạn học sinh phải viết hoa chữ cái đầu.',
                expectedAnswer: 'Mai',
                solutionMd: 'Tên riêng "mai" phải viết hoa thành **`Mai`**.',
              },
              {
                id: 'g1-tv-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong câu *"Hôm nay trời nắng đẹp. em cùng bạn đi công viên."*, chữ nào sau dấu chấm cần sửa viết hoa?',
                hintMd: 'Ngay sau dấu chấm (`.`) là bắt đầu một câu mới.',
                expectedAnswer: 'Em',
                solutionMd: 'Chữ "em" đứng đầu câu thứ hai (sau dấu chấm) nên phải viết hoa thành **`Em`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Đầu Hoa — Cuối Dấu',
          title: 'Kiểm tra 100% câu văn trong 3 giây trước khi nộp bài',
          standardTime: '20 giây',
          proTime: '3 giây',
          standardMd: 'Viết xong bài hay quên dấu chấm cuối câu hoặc quên viết hoa chữ ngay sau dấu chấm.',
          proMd:
            'Đọc thầm quy tắc **"Đầu Hoa — Cuối Dấu — Tên Riêng Hoa"**: chỉ tay vào chữ đầu câu (đã hoa chưa?), chỉ tay vào cuối câu (có `.` hay `?` chưa?), rồi quét tên bạn bè!',
          traps: [
            'Chỉ viết hoa họ mà quên viết hoa tên (ví dụ viết "Nguyễn minh" thay vì **Nguyễn Minh**).',
            'Dùng nhầm dấu chấm (`.`) cho câu hỏi có từ "không, mấy, ở đâu".',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c5-l2-qc1',
            questionMd: 'Câu nào dưới đây cần đặt **dấu chấm hỏi (`?`)** ở cuối câu?',
            options: [
              'Mẹ mua cho em quyển vở mới',
              'Cặp sách của em màu xanh dương',
              'Cậu đang vẽ bức tranh gì thế',
              'Sáng nay trời nắng rất đẹp',
            ],
            correctIdx: 2,
            explainMd: 'Câu "Cậu đang vẽ bức tranh gì thế?" có từ để hỏi "gì thế" nên dùng dấu `?`.',
          },
          {
            id: 'g1-tv-c5-l2-qc2',
            questionMd: 'Cách viết tên riêng nào sau đây là **đúng** quy tắc viết hoa?',
            options: ['trần bảo an', 'Trần bảo an', 'Trần Bảo an', 'Trần Bảo An'],
            correctIdx: 3,
            explainMd: 'Tên riêng người Việt phải viết hoa chữ cái đầu của tất cả các tiếng: **Trần Bảo An**.',
          },
        ],
      },
    ],
  },
  {
    id: 'g1-tv-c6',
    grade: 1,
    semester: 2,
    subjectCode: 'TIENG_VIET',
    chapterNumber: 6,
    titleKntt: 'Tập đặt câu & Viết đoạn 2–3 câu kể về gia đình, trường lớp, đồ vật',
    titleCtst: 'Chủ đề 29 – 35: Tập viết câu & Đoạn văn ngắn cuối năm',
    ctstRef: 'Chủ đề 29 – 35 (SGK Tiếng Việt 1 CTST)',
    lessons: [
      {
        id: 'g1-tv-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Sắp xếp từ thành câu đúng & đặt câu giới thiệu, kể chuyện',
        titleCtst: 'Xếp từ ngữ thành câu — Đặt câu theo tranh',
        estimatedMinutes: 15,
        summaryBullets: [
          'Một câu văn hoàn chỉnh cần diễn đạt **trọn ý**, gồm $2$ phần chính: **Ai / Con gì / Cái gì?** và **Là gì / Làm gì / Thế nào?**',
          'Khi sắp xếp các từ bị xáo trộn thành câu: tìm **từ chỉ người/vật** đặt lên đầu câu (viết hoa), rồi ghép tiếp phần **hoạt động/đặc điểm**, cuối câu thêm dấu `.` hoặc `?`.',
          'Đọc lại câu vừa xếp xem có xuôi tai, rõ nghĩa và dùng đủ hết các từ đề bài cho chưa.',
        ],
        formulas: [
          {
            label: '3 mẫu câu vàng Lớp 1',
            latex: '\\text{1. Ai là gì?} \\quad | \\quad \\text{2. Ai làm gì?} \\quad | \\quad \\text{3. Cái gì thế nào?}',
            note: 'Ví dụ: Em là học sinh lớp Một. / Bé tưới cây. / Bông hoa rất đẹp.',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c6-l1-d1',
            typeName: 'Dạng 1: Sắp xếp các từ ngữ cho sẵn thành câu có nghĩa',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Chọn cụm từ chỉ người/vật làm chủ ngữ đặt ở đầu câu (nhớ viết hoa chữ đầu).',
              'Bước 2: Ghép tiếp từ chỉ hoạt động hoặc đặc điểm, đặt dấu chấm (`.`) ở cuối câu.',
            ],
            examplePromptMd: 'Sắp xếp các từ sau thành câu hoàn chỉnh: `học bài / em / chăm chỉ`.',
            exampleSolutionMd:
              'Chủ ngữ là "Em", hoạt động là "học bài chăm chỉ".\n\nCâu hoàn chỉnh: **Em học bài chăm chỉ.**',
            practiceItems: [
              {
                id: 'g1-tv-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Sắp xếp các từ sau thành câu đúng (nhớ viết hoa đầu câu và có dấu chấm cuối câu): `rất / bông hoa / đẹp`.',
                hintMd: 'Đưa "Bông hoa" lên đầu, theo mẫu "Cái gì + rất + thế nào?".',
                expectedAnswer: 'Bông hoa rất đẹp.',
                solutionMd: 'Câu hoàn chỉnh: **`Bông hoa rất đẹp.`**',
              },
              {
                id: 'g1-tv-c6-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Sắp xếp các từ sau thành câu đúng: `đang / chú mèo / bắt chuột`.',
                hintMd: 'Đưa con vật ("Chú mèo") lên đầu câu, rồi đến hành động "đang bắt chuột".',
                expectedAnswer: 'Chú mèo đang bắt chuột.',
                solutionMd: 'Câu hoàn chỉnh: **`Chú mèo đang bắt chuột.`**',
              },
            ],
          },
          {
            id: 'g1-tv-c6-l1-d2',
            typeName: 'Dạng 2: Điền từ thích hợp hoàn thiện câu văn & đặt câu theo mẫu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Đọc vế câu đã cho để xem còn thiếu **từ chỉ hoạt động** hay **từ chỉ đặc điểm**.',
              'Bước 2: Chọn từ hay, phù hợp với ngữ cảnh rồi đọc lại cả câu cho tự nhiên.',
            ],
            examplePromptMd: 'Điền từ chỉ hoạt động phù hợp: *"Cô giáo đang ... bài trên bảng."*',
            exampleSolutionMd:
              'Hoạt động của cô giáo trên bảng là **giảng** bài hoặc **viết** bài → *"Cô giáo đang **giảng** bài trên bảng."*',
            practiceItems: [
              {
                id: 'g1-tv-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chọn từ phù hợp nhất điền vào chỗ trống (`hót`, `bơi`, `chạy`): *"Trên cành cây cao, chim sơn ca đang ... líu lo."*',
                hintMd: 'Hoạt động phát ra tiếng kêu hay của loài chim là gì?',
                expectedAnswer: 'hót',
                solutionMd: 'Chim trên cành cây thì **`hót`** líu lo → *"Trên cành cây cao, chim sơn ca đang hót líu lo."*',
              },
              {
                id: 'g1-tv-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn từ chỉ đặc điểm phù hợp nhất điền vào chỗ trống (`xanh mướt`, `ngọt ngào`, `ồn ào`): *"Giọng hát của cô giáo thật ..."*',
                hintMd: 'Giọng hát êm ái, dễ nghe được tả bằng từ nào?',
                expectedAnswer: 'ngọt ngào',
                solutionMd: 'Giọng hát hay dùng từ **`ngọt ngào`** → *"Giọng hát của cô giáo thật ngọt ngào."*',
              },
            ],
          },
        ],
        trick: {
          tag: 'Công Thức Ai — Làm Gì',
          title: 'Xếp từ thành câu trong 10 giây không bao giờ bị ngược nghĩa',
          standardTime: '35 giây',
          proTime: '10 giây',
          standardMd: 'Thử ghép lộn xộn các từ nên câu đọc lên nghe trúc trắc hoặc bị thừa/thiếu mất $1$ từ.',
          proMd:
            'Bước 1 tìm **"Nhân vật chính"** (Em, Mẹ, Chú mèo, Bông hoa) đặt lên đầu tiên → Bước 2 ghép **"Hành động/Đặc điểm"** → Bước 3 **đếm lại số từ** xem đủ sạch các từ đề cho chưa!',
          traps: [
            'Xếp đúng từ nhưng quên viết hoa chữ cái đầu hoặc quên đặt dấu chấm cuối câu.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c6-l1-qc1',
            questionMd: 'Câu nào dưới đây được xếp theo đúng trật tự từ ngữ tiếng Việt?',
            options: [
              'Đọc sách em rất thích.',
              'Em rất thích đọc sách.',
              'Thích em rất đọc sách.',
              'Rất em thích sách đọc.',
            ],
            correctIdx: 1,
            explainMd: 'Câu "Em rất thích đọc sách." đúng cấu trúc Ai (Em) + Thế nào/Làm gì (rất thích đọc sách).',
          },
          {
            id: 'g1-tv-c6-l1-qc2',
            questionMd: 'Câu *"Bố em là bác sĩ."* thuộc mẫu câu nào?',
            options: ['Ai làm gì?', 'Ai thế nào?', 'Ai là gì?', 'Câu hỏi'],
            correctIdx: 2,
            explainMd: 'Câu có chữ "là" giới thiệu nghề nghiệp nên thuộc mẫu câu "Ai là gì?".',
          },
        ],
      },
      {
        id: 'g1-tv-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Viết đoạn văn ngắn 2–3 câu về gia đình, trường lớp, đồ vật yêu thích',
        titleCtst: 'Luyện viết đoạn văn ngắn 2–3 câu theo gợi ý',
        estimatedMinutes: 20,
        summaryBullets: [
          'Một đoạn văn ngắn Lớp 1 chuẩn đẹp chỉ cần **$2$ đến $3$ câu** viết liền mạch, không xuống dòng tùy tiện giữa chừng.',
          'Công thức $3$ câu dễ viết nhất: **Câu 1 (Giới thiệu)** → **Câu 2 (Tả đặc điểm / Hoạt động)** → **Câu 3 (Nêu tình cảm của em)**.',
          'Chú ý trình bày: chữ đầu đoạn lùi vào $1$ ô ly và viết hoa, giữa các câu có dấu chấm (`.`).',
        ],
        formulas: [
          {
            label: 'Khung 3 câu viết đoạn văn Lớp 1',
            latex: '\\text{Câu 1: Giới thiệu} \\;\\to\\; \\text{Câu 2: Tả hình dáng / Việc làm} \\;\\to\\; \\text{Câu 3: Tình cảm của em}',
            note: 'Áp dụng được cho MỌI đề: gia đình, trường lớp, đồ vật, con vật!',
          },
        ],
        problemTypes: [
          {
            id: 'g1-tv-c6-l2-d1',
            typeName: 'Dạng 1: Sắp xếp các câu thành đoạn văn 3 câu mạch lạc',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bước 1: Tìm **Câu giới thiệu** (nói chung về đối tượng) đặt ở vị trí số 1.',
              'Bước 2: Đặt **Câu tả chi tiết / việc làm** ở giữa (số 2), và **Câu nêu tình cảm** (yêu quý, giữ gìn) ở cuối cùng (số 3).',
            ],
            examplePromptMd:
              'Sắp xếp $3$ câu sau thành đoạn văn hợp lí:\n(1) Em rất yêu quý chiếc cặp sách của mình.\n(2) Đầu năm học, mẹ mua cho em một chiếc cặp sách mới.\n(3) Chiếc cặp màu xanh dương, có in hình siêu nhân rất đẹp.',
            exampleSolutionMd:
              '• Câu $1$ (Giới thiệu): **(2)**\n• Câu $2$ (Tả hình dáng): **(3)**\n• Câu $3$ (Tình cảm): **(1)**\n\nThứ tự đúng: **2 - 3 - 1**.',
            practiceItems: [
              {
                id: 'g1-tv-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Sắp xếp $3$ câu sau thành thứ tự hợp lí (ghi dạng `a-b-c`, ví dụ `2-3-1`):\n(1) Em rất yêu gia đình của em.\n(2) Nhà em có bốn người: bố, mẹ, chị gái và em.\n(3) Buổi tối, cả nhà thường quây quần ăn cơm và trò chuyện rất vui vẻ.',
                hintMd: 'Giới thiệu số người (2) → Kể sinh hoạt chung (3) → Nêu tình cảm (1).',
                expectedAnswer: '2-3-1',
                solutionMd: 'Thứ tự hợp lí theo khung Giới thiệu → Kể hoạt động → Tình cảm là **`2-3-1`**.',
              },
              {
                id: 'g1-tv-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Đoạn văn: *"Trường em có sân chơi rộng rãi và nhiều cây xanh. Giờ ra chơi, chúng em cùng nhau nhảy dây và đá cầu. Em rất thích mỗi ngày được đến trường."* có mấy câu?',
                hintMd: 'Đếm số dấu chấm kết thúc câu trong đoạn văn.',
                expectedAnswer: '3',
                solutionMd: 'Đoạn văn có đúng **$3$** câu trọn vẹn (Giới thiệu → Hoạt động → Tình cảm).',
              },
            ],
          },
          {
            id: 'g1-tv-c6-l2-d2',
            typeName: 'Dạng 2: Tập viết đoạn văn 2–3 câu theo gợi ý cho sẵn',
            level: 'NANG_CAO',
            methodSteps: [
              'Bước 1: Trả lời lần lượt từng câu hỏi gợi ý thành $1$ câu văn đầy đủ.',
              'Bước 2: Ghép $3$ câu lại thành $1$ đoạn văn, kiểm tra chính tả, viết hoa đầu câu và dấu chấm.',
            ],
            examplePromptMd:
              'Viết đoạn văn $3$ câu kể về **người mẹ** của em theo gợi ý:\n- Mẹ em làm nghề gì?\n- Ở nhà mẹ thường làm gì cho em?\n- Em có tình cảm gì với mẹ?',
            exampleSolutionMd:
              '**Đoạn văn mẫu tham khảo:**\n*"Mẹ em là giáo viên tiểu học. Hằng ngày, mẹ nấu những bữa cơm thật ngon và dạy em học bài. Em rất yêu thương mẹ và hứa sẽ luôn chăm ngoan."*',
            practiceItems: [
              {
                id: 'g1-tv-c6-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Viết một đoạn văn ngắn $3$ câu kể về **đồ dùng học tập** mà em thích nhất (gợi ý: đó là đồ vật gì? có màu sắc, hình dáng ra sao? em giữ gìn nó thế nào?).',
                hintMd: 'Áp dụng khung $3$ câu: Câu 1 giới thiệu (hộp bút / chiếc cặp / thước kẻ), Câu 2 tả màu sắc và công dụng, Câu 3 nêu cách giữ gìn.',
                solutionMd:
                  '**Đoạn văn mẫu tham khảo:**\n*"Đồ dùng học tập em thích nhất là chiếc hộp bút do bố tặng. Hộp bút màu hồng nhạt, có hình chú mèo nhỏ rất đáng yêu và đựng được đủ bút chì, tẩy, thước kẻ. Em luôn giữ gìn hộp bút sạch sẽ để dùng thật lâu."*',
              },
              {
                id: 'g1-tv-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Viết một đoạn văn ngắn $3$ câu kể về **lớp học hoặc trường học** của em (gợi ý: lớp em tên gì? lớp học có gì đẹp? em yêu thích điều gì ở lớp?).',
                hintMd: 'Câu 1: giới thiệu lớp 1 của em; Câu 2: tả bàn ghế, bảng đen, cửa sổ hoặc thầy cô bạn bè; Câu 3: nêu cảm xúc khi đến lớp.',
                solutionMd:
                  '**Đoạn văn mẫu tham khảo:**\n*"Em là học sinh lớp 1A trường Tiểu học Nguyễn Du. Lớp học của em rất thoáng mát, bàn ghế luôn được xếp ngay ngắn và góc bảng có bình hoa tươi thắm. Em rất yêu cô giáo và các bạn thân thiết trong lớp."*',
              },
            ],
          },
        ],
        trick: {
          tag: 'Công Thức 3 Ngón Tay',
          title: 'Bé lớp 1 tự viết đoạn văn 3 câu cực mượt không bí ý',
          standardTime: '5 phút',
          proTime: '2 phút',
          standardMd: 'Ngồi suy nghĩ mãi không biết viết câu tiếp theo gì, hoặc chỉ viết đúng $1$ câu rồi dừng.',
          proMd:
            'Xòe **$3$ ngón tay** tương ứng $3$ câu:\n• Ngón 1: **Là ai / Cái gì?**\n• Ngón 2: **Đẹp thế nào / Làm việc gì?**\n• Ngón 3: **Em yêu quý / giữ gìn ra sao?**\nCứ lần lượt gập từng ngón là xong ngay đoạn văn đạt điểm tối đa!',
          traps: [
            'Viết mỗi câu lại xuống dòng gạch đầu dòng (sai hình thức đoạn văn — các câu trong đoạn phải viết nối tiếp nhau sau dấu chấm).',
            'Lặp từ "và... và... và..." liên tục trong cùng một câu thay vì ngắt bằng dấu chấm để sang câu mới.',
          ],
        },
        quickChecks: [
          {
            id: 'g1-tv-c6-l2-qc1',
            questionMd: 'Khi viết một đoạn văn ngắn $3$ câu, ta nên trình bày như thế nào?',
            options: [
              'Xuống dòng sau mỗi câu và gạch đầu dòng',
              'Viết liền mạch các câu, đầu đoạn lùi vào $1$ ô, kết thúc mỗi câu có dấu chấm',
              'Không cần dùng dấu chấm, chỉ viết liền một mạch',
              'Không cần viết hoa chữ đầu câu thứ hai và thứ ba',
            ],
            correctIdx: 1,
            explainMd: 'Đoạn văn được viết liền mạch, đầu đoạn lùi vào $1$ ô ly, mỗi câu đều viết hoa chữ đầu và có dấu kết thúc câu.',
          },
          {
            id: 'g1-tv-c6-l2-qc2',
            questionMd: 'Câu cuối cùng của đoạn văn $3$ câu kể về gia đình, đồ vật thường dùng để làm gì?',
            options: [
              'Đặt một câu hỏi khó',
              'Nêu tình cảm, sự yêu quý hoặc lời hứa giữ gìn của em',
              'Giới thiệu lại từ đầu',
              'Kể tên một đồ vật khác không liên quan',
            ],
            correctIdx: 1,
            explainMd: 'Câu kết đoạn thường bộc lộ tình cảm yêu mến hoặc ý thức giữ gìn của học sinh.',
          },
        ],
      },
    ],
  },
]
