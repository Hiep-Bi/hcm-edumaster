import type { CurriculumChapter } from '@/types/curriculum'

export const G10_ANH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g10-anh-c1',
    grade: 10,
    semester: 1,
    subjectCode: 'TIENG_ANH_THPT',
    chapterNumber: 1,
    titleKntt: 'Unit 1–5 (HK1): Present/Past/Future Tenses · Passive Voice · Gerunds & Infinitives',
    titleCtst: 'Friends Global 10 (HK1): Tenses, Passive Voice & Verb Patterns',
    ctstRef: 'Unit 1–4 · Friends Global 10 TP.HCM',
    lessons: [
      {
        id: 'g10-anh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Các thì cốt lõi (`will` vs `be going to`, QKĐ–HTHT) & Câu bị động (Passive Voice)',
        titleCtst: 'Future Forms (will vs be going to), Past/Perfect Tenses & Passive Voice',
        estimatedMinutes: 5,
        summaryBullets: [
          '**`will` vs `be going to`:** Dùng **`will + V0`** cho quyết định tức thì ngay lúc nói, lời hứa, dự đoán không có bằng chứng; dùng **`be going to + V0`** cho **kế hoạch đã định sẵn** hoặc dự đoán có **bằng chứng rõ rệt** (*Look at those dark clouds! It is going to rain.*).',
          '**Hiện tại hoàn thành (`have/has + V3/ed`) vs Quá khứ đơn (`V2/ed`):** HTHT nhấn mạnh kết quả hiện tại hoặc kéo dài đến nay (`since, for, yet, already, just, so far`); QKĐ gắn với mốc quá khứ đã khép lại (`yesterday, in 2021, ago`).',
          '**Câu bị động (Passive Voice):** Công thức lõi **`be + V3/ed`** (chia `be` đúng theo thì của câu chủ động: `is/are V3`, `was/were V3`, `will be V3`, `has/have been V3`, `is/are being V3`).',
        ],
        formulas: [
          {
            label: 'Công thức tổng quát Câu bị động',
            latex: '$S_{\\text{bị động}} + \\mathbf{be}\\;(\\text{chia theo thì}) + V_3/\\text{ed} + (\\text{by } O)$',
            note: 'Bị động tiếp diễn thêm `being`; bị động hoàn thành thêm `been`; bị động modal `modal + be + V3`',
          },
          {
            label: 'Phân biệt will vs be going to',
            latex: '$\\text{Quyết định tại chỗ / lời hứa} \\to \\mathbf{will} \\quad|\\quad \\text{Kế hoạch / bằng chứng} \\to \\mathbf{be\\ going\\ to}$',
            note: 'Thấy `Look at...!` + dấu hiệu trực quan → `be going to`',
          },
        ],
        problemTypes: [
          {
            id: 'g10-anh-c1-l1-d1',
            typeName: 'Dạng 1: Phân biệt `will` vs `be going to` & Thì HTHT / QKĐ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc tín hiệu bối cảnh: dự định đã mua vé/lên lịch hoặc bằng chứng trước mắt → `be going to`; phản xạ tức thì (`I\'ll answer the phone`) → `will`.',
              'Với HTHT vs QKĐ: thấy mốc thời gian chết (`in 2019, last week`) → QKĐ; thấy `since / for / recently / never` → HTHT.',
            ],
            examplePromptMd: 'Chọn đáp án đúng: *Look at the heavy black clouds! It ____ heavily soon.* (A. will rain  B. is going to rain  C. rained  D. rains)',
            exampleSolutionMd: 'Có **bằng chứng trực quan** (`heavy black clouds`) → dùng **`is going to rain`** → Chọn **B**.',
            practiceItems: [
              {
                id: 'g10-anh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án (A, B, C hoặc D): *"The phone is ringing!" — "Don\'t worry, I ____ it."* (A. am going to answer  B. will answer  C. answered  D. have answered)',
                hintMd: 'Quyết định tức thì ngay lúc nói.',
                expectedAnswer: 'B',
                solutionMd: 'Quyết định tức thì dùng **`will answer`** → Chọn **B**.',
              },
              {
                id: 'g10-anh-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *Our school (build) ____ a modern STEM lab since 2024.*',
                hintMd: 'Có dấu hiệu `since 2024` + chủ ngữ số ít `Our school` → Hiện tại hoàn thành (`has + V3`).',
                expectedAnswer: 'has built',
                solutionMd: 'Quá khứ phân từ của `build` là `built` → **`has built`**.',
              },
            ],
          },
          {
            id: 'g10-anh-c1-l1-d2',
            typeName: 'Dạng 2: Chia động từ & Chuyển đổi Câu bị động đa thì',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định chủ ngữ là đối tượng **bị/được tác động** (thường là vật/dự án/bài hát).',
              'Nhận diện thì của câu gốc để chia đúng trợ động từ `be` + quá khứ phân từ `V3/ed`.',
            ],
            examplePromptMd: 'Chuyển sang câu bị động: *The students will organize a green campaign next Sunday.*\n→ *A green campaign _____________________________________.',
            exampleSolutionMd: 'Tương lai đơn bị động: `will + be + V3/ed` → **`A green campaign will be organized by the students next Sunday.`**',
            practiceItems: [
              {
                id: 'g10-anh-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ ở thể bị động (3 từ): *More trees (plant) ____ in this urban park at the moment.*',
                hintMd: 'Dấu hiệu `at the moment` (Hiện tại tiếp diễn) + chủ ngữ số nhiều `More trees` → `are + being + V3/ed`.',
                expectedAnswer: 'are being planted',
                solutionMd: 'Bị động Hiện tại tiếp diễn → **`are being planted`**.',
              },
              {
                id: 'g10-anh-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ ở thể bị động (2 từ): *The first smartphone (invent) ____ in the late 20th century.*',
                hintMd: 'Mốc quá khứ (`in the late 20th century`) + chủ ngữ số ít → `was + V3/ed`.',
                expectedAnswer: 'was invented',
                solutionMd: 'Bị động Quá khứ đơn → **`was invented`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC VỊ TRÍ BY + O',
          title: 'Trạng từ nơi chốn đứng TRƯỚC `by O`, trạng từ thời gian đứng SAU `by O`!',
          standardTime: '1 phút',
          proTime: '15 giây',
          standardMd: 'Viết lộn thứ tự *by the students in the hall yesterday* hoặc *yesterday by the students*.',
          proMd: 'Thuộc thứ tự vàng **"Nơi → By → Thời"**: *The concert will be held **in the school yard** (Nơi) **by Grade 10 students** (By) **next Friday** (Thời)*.',
          traps: [
            'Quên `being` trong bị động tiếp diễn (viết *is planted now* thay vì **`is being planted now`**).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-anh-c1-l1-q1',
            questionMd: 'Chọn đáp án đúng: *A new bridge ____ across the Saigon River since last year.*',
            options: ['has been built', 'has built', 'was built', 'is building'],
            correctIdx: 0,
            explainMd: 'Chủ ngữ vật (`A new bridge`) + `since last year` → Bị động Hiện tại hoàn thành **`has been built`**.',
          },
        ],
      },
      {
        id: 'g10-anh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Danh động từ (Gerunds), Động từ nguyên mẫu có `to` (`to-V`) & Không `to` (`V0`)',
        titleCtst: 'Gerunds (V-ing), To-Infinitives & Bare Infinitives',
        estimatedMinutes: 5,
        summaryBullets: [
          '**`to-Infinitive (to V)`:** Sau `decide, plan, hope, promise, agree, refuse, want, expect, manage, afford, allow/encourage/advise + O + to V`, và sau tính từ (`It is easy to learn...`).',
          '**`Gerund (V-ing)`:** Làm chủ ngữ câu (*Reading books widens our knowledge*), sau mọi giới từ (`interested in, look forward to, apologize for`), và sau `avoid, enjoy, mind, suggest, finish, keep, practice, postpone, spend time`.',
          '**`Bare Infinitive (V0)`:** Sau động từ khuyết thiếu (`can, should, must`), **`make / let + O + V0`**, và động từ tri giác (`see, hear, watch, notice + O + V0` — chứng kiến toàn bộ hành động).',
        ],
        formulas: [
          {
            label: 'Bộ 3 dạng động từ (Verb Patterns)',
            latex: '$\\text{decide/hope/expect} + \\mathbf{to\\ V} \\;|\\; \\text{avoid/mind/suggest} + \\mathbf{V\\text{-ing}} \\;|\\; \\text{make/let} + O + \\mathbf{V_0}$',
            note: 'Bị động của `make` phải thêm `to`: `be made + TO V`!',
          },
        ],
        problemTypes: [
          {
            id: 'g10-anh-c1-l2-d1',
            typeName: 'Dạng 1: Nhận diện nhóm `to-V`, `V-ing` và `Bare-V` cơ bản',
            level: 'THONG_HIEU',
            methodSteps: [
              'Khoanh tròn động từ hoặc giới từ đứng **ngay trước** chỗ trống.',
              'Đối chiếu vào 3 nhóm: `to-V` (mục đích/dự định), `V-ing` (sau giới từ/thói quen/tránh né), `V0` (sau `make/let/modal`).',
            ],
            examplePromptMd: 'Chia động từ: *The strict coach made the players (practice) ____ for three hours, though they avoided (complain) ____.*',
            exampleSolutionMd: '`make + O + V0` → **`practice`**; `avoid + V-ing` → **`complaining`**.',
            practiceItems: [
              {
                id: 'g10-anh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc: *My parents didn\'t let me (stay) ____ out after 10 p.m.*',
                hintMd: 'Cấu trúc `let + O + V0`.',
                expectedAnswer: 'stay',
                solutionMd: 'Sau `let + O` dùng động từ nguyên mẫu không `to` → **`stay`**.',
              },
              {
                id: 'g10-anh-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *We decided (join) ____ the school Robotics Club this semester.*',
                hintMd: 'Sau `decide` dùng `to-V`.',
                expectedAnswer: 'to join',
                solutionMd: '`decide + to V` → **`to join`**.',
              },
            ],
          },
          {
            id: 'g10-anh-c1-l2-d2',
            typeName: 'Dạng 2: Động từ đổi nghĩa (`stop, remember, forget, try + to-V` vs `V-ing`) & Bị động `be made to V`',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt cặp đổi nghĩa: **`remember/forget + to V`** (nhớ/quên **phải làm** việc gì) vs **`+ V-ing`** (nhớ/quên **đã làm** trong quá khứ); **`stop + V-ing`** (dừng hẳn) vs **`stop + to V`** (dừng lại để làm việc khác).',
              'Kiểm tra câu chủ động (`made him clean`) vs bị động (`was made TO clean`).',
            ],
            examplePromptMd: 'Chia động từ: *He stopped (smoke) ____ five years ago to improve his health.*',
            exampleSolutionMd: 'Dừng hẳn thói quen hút thuốc → `stop + V-ing` → **`smoking`**.',
            practiceItems: [
              {
                id: 'g10-anh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *Please remember (lock) ____ the front door before you leave.*',
                hintMd: 'Nhắc nhở nhiệm vụ cần phải làm (chưa làm) → `remember + to V`.',
                expectedAnswer: 'to lock',
                solutionMd: '`remember + to V` (nhớ phải làm gì) → **`to lock`**.',
              },
              {
                id: 'g10-anh-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *All students were made (wear) ____ uniforms during the ceremony.*',
                hintMd: 'Chú ý đây là thể **Bị động** của `make`: `be made + ?`.',
                expectedAnswer: 'to wear',
                solutionMd: 'Thể bị động của `make` buộc có `to`: `be made to V` → **`to wear`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MẸO NHỚ TO-V vs V-ING',
          title: '`to-V` hướng về TƯƠNG LAI (chưa làm), `V-ing` hướng về QUÁ KHỨ / HIỆN TẠI (đã/đang làm)',
          standardTime: '1 phút',
          proTime: '12 giây',
          standardMd: 'Học vẹt rời rạc nghĩa của `remember, forget, regret, stop` rồi vẫn hay lẫn.',
          proMd: 'Áp dụng trục thời gian: *Remember **to send** the email* (chưa gửi → `to V`); *I remember **meeting** her in 2022* (đã gặp → `V-ing`) — đúng 99% mọi câu bẫy!',
          traps: [
            'Nhầm `look forward to + V0` — SAI! Chữ `to` ở đây là giới từ nên phải là **`look forward to + V-ing`**.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-anh-c1-l2-q1',
            questionMd: 'Chọn đáp án đúng: *On the way home, she stopped ____ some fresh fruit at the market.*',
            options: ['to buy', 'buying', 'buy', 'bought'],
            correctIdx: 0,
            explainMd: 'Dừng lại trên đường **để** mua trái cây → `stop + to V` (`to buy`).',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 2 ====================
  {
    id: 'g10-anh-c2',
    grade: 10,
    semester: 2,
    subjectCode: 'TIENG_ANH_THPT',
    chapterNumber: 2,
    titleKntt: 'Unit 6–10 (HK2): Relative Clauses · Reported Speech · Conditional Type 1 & 2',
    titleCtst: 'Friends Global 10 (HK2): Relative Clauses, Reported Speech & Conditionals',
    ctstRef: 'Unit 5–8 · Friends Global 10 TP.HCM',
    lessons: [
      {
        id: 'g10-anh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Mệnh đề quan hệ xác định & không xác định (Relative Clauses) · So sánh nâng cao',
        titleCtst: 'Defining vs Non-Defining Relative Clauses & Comparisons',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Mệnh đề quan hệ xác định (Defining):** Cung cấp thông tin thiết yếu để nhận diện danh từ, **không có dấu phẩy**, có thể dùng **`that`** thay cho `who/which`, và có thể **lược bỏ** đại từ khi làm tân ngữ.',
          '**Mệnh đề quan hệ không xác định (Non-defining):** Bổ sung thông tin phụ sau **tên riêng, `this/that/these/those`, tính từ sở hữu (`my father`)**, bắt buộc tách bởi **dấu phẩy**, **CẤM dùng `that`** và **KHÔNG được lược bỏ** đại từ.',
          '**Đại từ quan hệ theo sau giới từ:** Chỉ dùng **`whom`** (người) và **`which`** (vật) ngay sau giới từ (`the hotel in which we stayed`, không viết `in that` hay `in who`!).',
        ],
        formulas: [
          {
            label: 'Quy tắc vàng Mệnh đề quan hệ',
            latex: '$\\text{Dấu phẩy (,) / Giới từ} \\implies \\mathbf{\\text{CẤM dùng that}} \\quad|\\quad \\text{whose} + N_{\\text{sở hữu}}$',
            note: 'Phân biệt: `where = in/on/at + which` (sau `where` phải là mệnh đề đủ `S + V`)',
          },
        ],
        problemTypes: [
          {
            id: 'g10-anh-c2-l1-d1',
            typeName: 'Dạng 1: Chọn đại từ / trạng từ quan hệ (`who, whom, which, whose, that, where`)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra danh từ tiền ngữ (người/vật/nơi chốn) và kiểm tra xem có **dấu phẩy** hay **giới từ** đứng trước chỗ trống không.',
              'Kiểm tra thành phần ngay sau chỗ trống (`V` → chủ ngữ `who/which`; `N` sở hữu → `whose`; `S + V` đầy đủ → `where/when`).',
            ],
            examplePromptMd: 'Chọn đáp án đúng: *Blended learning, ____ combines online and face-to-face classes, is increasingly popular.* (A. that  B. which  C. who  D. where)',
            exampleSolutionMd: 'Có dấu phẩy (cấm `that`), thay cho danh từ chỉ sự vật (`Blended learning`), ngay sau là động từ `combines` → Chọn **B. which**.',
            practiceItems: [
              {
                id: 'g10-anh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án (A, B, C hoặc D): *The woman ____ laptop was repaired yesterday thanked the technician warmly.* (A. who  B. whom  C. whose  D. which)',
                hintMd: 'Sau chỗ trống là danh từ `laptop` thuộc sở hữu của `The woman`.',
                expectedAnswer: 'C',
                solutionMd: 'Chỉ sở hữu (`whose + N`) → Chọn **C**.',
              },
              {
                id: 'g10-anh-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án (A, B, C hoặc D): *Can Gio Mangrove Forest is an eco-tourism site ____ visitors can observe wild monkeys.* (A. which  B. where  C. who  D. whose)',
                hintMd: 'Sau chỗ trống có đầy đủ `S + V + O` (`visitors can observe wild monkeys`) → cần trạng từ chỉ nơi chốn (`= in which`).',
                expectedAnswer: 'B',
                solutionMd: 'Trạng từ quan hệ chỉ nơi chốn → **`where`** → Chọn **B**.',
              },
            ],
          },
          {
            id: 'g10-anh-c2-l1-d2',
            typeName: 'Dạng 2: Ghép câu bằng Mệnh đề quan hệ không xác định & Giới từ + whom/which',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tìm danh từ/đại từ trùng lặp giữa 2 câu (`Marie Curie ... She` → `Marie Curie, who...,`).',
              'Đặt mệnh đề quan hệ **ngay sau danh từ nó bổ nghĩa**, đóng mở đủ 2 dấu phẩy nếu nằm giữa câu!',
            ],
            examplePromptMd: 'Ghép 2 câu: *Professor Minh is a leading AI scientist. I learned a lot from him.*\n→ *Professor Minh, from ____ I learned a lot, is a leading AI scientist.*',
            exampleSolutionMd: 'Sau giới từ **`from`** chỉ người bắt buộc dùng **`whom`** → **`whom`**.',
            practiceItems: [
              {
                id: 'g10-anh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền 1 đại từ quan hệ thích hợp: *The charity organization for ____ she volunteers helps underprivileged children.*',
                hintMd: 'Đứng ngay sau giới từ `for`, thay cho vật/tổ chức (`The charity organization`).',
                expectedAnswer: 'which',
                solutionMd: 'Giới từ + vật → **`which`** (`for which`).',
              },
              {
                id: 'g10-anh-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án (A, B, C hoặc D): *Da Lat, ____ is famous for its cool climate, welcomes millions of eco-tourists.* (A. where  B. that  C. which  D. what)',
                hintMd: 'Có dấu phẩy (loại `that`) và ngay sau là động từ `is` (cần chủ ngữ, loại `where`!).',
                expectedAnswer: 'C',
                solutionMd: 'Cần đại từ làm chủ ngữ cho `is` sau dấu phẩy → **`which`** → Chọn **C**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TEST ĐỘNG TỪ NGAY SAU',
          title: 'Phân biệt `which` và `where` trong 2 giây cho danh từ địa điểm',
          standardTime: '45 giây',
          proTime: '5 giây',
          standardMd: 'Thấy tên thành phố/địa điểm (*Da Lat, the hotel, the park*) liền chọn máy móc `where`.',
          proMd: 'Nhìn chữ kế bên ô trống: nếu là **động từ** (`is, has, attracts`) hoặc câu thiếu tân ngữ (`which I visited`) → chọn **`which`**; chỉ khi câu sau đã **đủ S–V–O** (thiếu *in/at it*) mới chọn **`where`**!',
          traps: [
            'Dùng `where` trong *The city where I visited last year* (sai! `visit` cần tân ngữ trực tiếp, phải dùng **`which / that`**!).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-anh-c2-l1-q1',
            questionMd: 'Câu nào sau đây sử dụng mệnh đề quan hệ **SAI**?',
            options: [
              'My uncle, that lives in District 3, is a doctor.',
              'The book that you lent me is fascinating.',
              'This is the student whose essay won first prize.',
              'The resort in which we stayed uses solar energy.',
            ],
            correctIdx: 0,
            explainMd: 'Mệnh đề quan hệ không xác định (có dấu phẩy sau `My uncle`) **tuyệt đối không dùng `that`** — phải sửa thành `who`.',
          },
        ],
      },
      {
        id: 'g10-anh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Câu tường thuật (Statements & Questions) & Câu điều kiện loại 1–2',
        titleCtst: 'Reported Speech (All Types) & Conditional Sentences Type 1 & 2',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Tường thuật Câu hỏi Yes/No:** `S + asked (+ O) + if / whether + S + V (lùi thì)`.',
          '**Tường thuật Câu hỏi Wh-:** `S + asked (+ O) + Wh-word + S + V (lùi thì)` — tuyệt đối **không đảo trợ động từ** `do/does/did/is/will` lên trước chủ ngữ!',
          '**Câu điều kiện loại 1 vs Loại 2:** Loại 1 có thật ở hiện tại/tương lai (`If + HTĐ, S + will/can/may + V0`); Loại 2 **giả định trái sự thật ở hiện tại** (`If + QKĐ / were, S + would/could/might + V0`).',
        ],
        formulas: [
          {
            label: 'Tường thuật Câu hỏi',
            latex: '$S + \\text{asked } (O) + \\mathbf{if/whether/Wh\\text{-}} + S + V_{\\text{lùi thì}}$',
            note: 'Bỏ dấu chấm hỏi `?`, bỏ `do/does/did` trong câu khẳng định',
          },
          {
            label: 'Điều kiện Loại 1 vs Loại 2',
            latex: '$\\text{Loại 1: If } V_{\\text{HTĐ}}, \\; \\text{will } V_0 \\quad|\\quad \\text{Loại 2: If } V_2/\\text{were}, \\; \\text{would/could } V_0$',
            note: 'Trong Loại 2 dùng `were` cho tất cả các ngôi trong văn viết chuẩn',
          },
        ],
        problemTypes: [
          {
            id: 'g10-anh-c2-l2-d1',
            typeName: 'Dạng 1: Tường thuật Câu hỏi Yes/No và Wh-Questions',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhận diện câu hỏi có từ để hỏi (`Where, What, How long`) hay không (`Do, Did, Are, Will` → dùng `if/whether`).',
              'Đưa về trật tự trần thuật **`S + V`** rồi lùi 1 thì và đổi đại từ/trạng từ.',
            ],
            examplePromptMd: 'Viết lại sang gián tiếp: *"Where are you going to spend your holiday?" Phong asked Mai.*\n→ *Phong asked Mai _____________________________________.',
            exampleSolutionMd: 'Giữ `where`, đổi `you → she`, chuyển `are going` về sau chủ ngữ và lùi thành `was going`, đổi `your → her`.\n→ **`Phong asked Mai where she was going to spend her holiday.`**',
            practiceItems: [
              {
                id: 'g10-anh-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Điền 4 từ còn thiếu (bắt đầu bằng `if`) để hoàn thành câu tường thuật:\n*Gốc:* "Have you finished the ecotourism report?" the teacher asked Nam.\n*Gián tiếp:* The teacher asked Nam ____ the ecotourism report.',
                hintMd: 'Câu hỏi Yes/No → `if` + `he` + lùi thì `Have finished` → `had finished`.',
                expectedAnswer: 'if he had finished',
                solutionMd: 'Lùi Hiện tại hoàn thành (`have finished`) → Quá khứ hoàn thành (`had finished`): **`if he had finished`**.',
              },
              {
                id: 'g10-anh-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án đúng (A, B, C hoặc D): *She asked me ____.*\nA. what time did the eco-tour start\nB. what time the eco-tour started\nC. what time does the eco-tour start\nD. what time started the eco-tour',
                hintMd: 'Không đảo trợ động từ `did`, trật tự chuẩn `Wh- + S + V (lùi thì)`.',
                expectedAnswer: 'B',
                solutionMd: 'Trật tự trần thuật + lùi thì → **`what time the eco-tour started`** → Chọn **B**.',
              },
            ],
          },
          {
            id: 'g10-anh-c2-l2-d2',
            typeName: 'Dạng 2: Phân biệt & Viết lại Câu điều kiện loại 1 và loại 2',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc ngữ cảnh: khả năng có thật → Loại 1; giả định trái thực tế hiện tại (`don\'t have`, `is too far`, `can\'t`) → Loại 2.',
              'Khi viết câu điều kiện loại 2 từ tình huống hiện tại: **đảo ngược thể khẳng định ↔ phủ định** ở cả 2 vế!',
            ],
            examplePromptMd: 'Viết lại bằng Câu điều kiện loại 2: *Tourists throw plastic waste here, so the beach is polluted.*\n→ *If tourists didn\'t throw plastic waste here, the beach wouldn\'t be polluted.*',
            exampleSolutionMd: 'Tình huống hiện tại khẳng định (`throw`, `is`) → đổi sang phủ định ở Điều kiện loại 2 (`didn\'t throw`, `wouldn\'t be`).',
            practiceItems: [
              {
                id: 'g10-anh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc (1 từ): *If humans (stop) ____ cutting down rainforests, fewer wild animals would lose their habitats.*',
                hintMd: 'Vế chính có `would lose` → Điều kiện loại 2, vế `If` chia Quá khứ đơn (nhớ gấp đôi chữ `p` của `stop`).',
                expectedAnswer: 'stopped',
                solutionMd: 'Quá khứ đơn của `stop` → **`stopped`**.',
              },
              {
                id: 'g10-anh-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Điền 2 từ còn thiếu vào câu điều kiện loại 2:\n*Gốc:* I don\'t know her phone number, so I can\'t call her.\n*Viết lại:* If I knew her phone number, I ____ her.',
                hintMd: 'Đảo phủ định `can\'t call` thành khẳng định quá khứ `could + V0`.',
                expectedAnswer: 'could call',
                solutionMd: 'Đảo `can\'t call` → **`could call`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC "BỎ TRỢ, LÙI THÌ"',
          title: 'Xử lí câu hỏi gián tiếp trong 5 giây: giữ `Wh-` (hoặc thêm `if`), rồi viết như câu kể!',
          standardTime: '1 phút',
          proTime: '15 giây',
          standardMd: 'Vẫn giữ nguyên `did / does / are` trước chủ ngữ theo thói quen đặt câu hỏi.',
          proMd: 'Trong câu tường thuật KHÔNG còn là câu hỏi nữa — hễ thấy phương án nào có `did S V` hay `was S V-ing` đứng sau `asked` là **gạch bỏ ngay lập tức**!',
          traps: [
            'Quên lùi thì khi viết `yesterday → the day before / the previous day` hoặc `ago → before`.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-anh-c2-l2-q1',
            questionMd: 'Chọn đáp án đúng: *If there ____ less plastic waste in the ocean, marine life would be much safer.*',
            options: ['were', 'is', 'will be', 'has been'],
            correctIdx: 0,
            explainMd: 'Vế chính có `would be` → Điều kiện loại 2 → dùng **`were`**.',
          },
        ],
      },
    ],
  },
]
