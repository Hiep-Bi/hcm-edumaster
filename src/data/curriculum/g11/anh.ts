import type { CurriculumChapter } from '@/types/curriculum'

export const G11_ANH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g11-anh-c1',
    grade: 11,
    semester: 1,
    subjectCode: 'TIENG_ANH_THPT',
    chapterNumber: 1,
    titleKntt: 'Unit 1–5 (HK1): Past Simple vs Present Perfect · Modal Verbs · Participle Clauses',
    titleCtst: 'Friends Global 11 (HK1): Past vs Present Perfect, Modals & Participle Clauses',
    ctstRef: 'Unit 1–4 · Friends Global 11 TP.HCM',
    lessons: [
      {
        id: 'g11-anh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Quá khứ đơn vs Hiện tại hoàn thành & Động từ khuyết thiếu (`must / have to / should`)',
        titleCtst: 'Past Simple vs Present Perfect & Modal Verbs of Obligation/Advice',
        estimatedMinutes: 5,
        summaryBullets: [
          '**`must` vs `have to`:** **`must`** diễn tả sự bắt buộc xuất phát từ **ý chí chủ quan của người nói** (*I must work harder*); **`have to`** diễn tả sự bắt buộc từ **quy định, hoàn cảnh bên ngoài** (*Students have to wear uniforms*).',
          '**Cặp phủ định trái nghĩa hoàn toàn:** **`mustn\'t + V0`** = **CẤM ĐOÁN** (không được phép); **`don\'t/doesn\'t have to + V0`** = **KHÔNG CẦN THIẾT** (làm cũng được, không làm cũng không sao = `needn\'t`).',
          '**`should / ought to + V0`:** Đưa ra lời khuyên nhẹ nhàng hơn `must/have to`. Kết hợp viết lại câu kinh điển giữa **Past Simple** (`started / last`) và **Present Perfect** (`since / for`).',
        ],
        formulas: [
          {
            label: 'Phân biệt cực quan trọng: mustn\'t vs don\'t have to',
            latex: '$\\mathbf{mustn\'t} = \\text{Cấm (prohibited)} \\quad\\neq\\quad \\mathbf{don\'t\\ have\\ to} = \\text{Không cần thiết (not necessary)}$',
            note: 'Cặp bẫy số 1 ở bài kiểm tra HK1 Lớp 11 và TN THPT!',
          },
        ],
        problemTypes: [
          {
            id: 'g11-anh-c1-l1-d1',
            typeName: 'Dạng 1: Phân biệt `must, have to, mustn\'t, don\'t have to, should`',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định câu nói mang sắc thái **Cấm tuyệt đối** (`mustn\'t`), **Không bắt buộc** (`don\'t have to`), **Quy định chung** (`have to`) hay **Lời khuyên** (`should`).',
              'Đọc từ khóa gợi ý: `forbidden/prohibited/against the law → mustn\'t`; `not necessary/optional/free → don\'t have to`.',
            ],
            examplePromptMd: 'Chọn đáp án đúng: *Entrance to the museum is free on Sundays, so visitors ____ buy tickets.* (A. mustn\'t  B. don\'t have to  C. must  D. shouldn\'t)',
            exampleSolutionMd: 'Vào cửa miễn phí → **không cần thiết** phải mua vé → Chọn **B. don\'t have to**.',
            practiceItems: [
              {
                id: 'g11-anh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án (A, B, C hoặc D): *You ____ use your mobile phone while driving; it is strictly against the law.* (A. don\'t have to  B. mustn\'t  C. needn\'t  D. might not)',
                hintMd: '`strictly against the law` = bị pháp luật nghiêm cấm.',
                expectedAnswer: 'B',
                solutionMd: 'Cấm đoán tuyệt đối → **`mustn\'t`** → Chọn **B**.',
              },
              {
                id: 'g11-anh-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án (A, B, C hoặc D): *In my school, all students ____ follow the dress code on weekdays.* (A. have to  B. mustn\'t  C. ought  D. shouldn\'t)',
                hintMd: 'Nội quy khách quan của nhà trường (`follow the dress code`).',
                expectedAnswer: 'A',
                solutionMd: 'Quy định bên ngoài → **`have to`** → Chọn **A**.',
              },
            ],
          },
          {
            id: 'g11-anh-c1-l1-d2',
            typeName: 'Dạng 2: Chuyển đổi Past Simple ↔ Present Perfect (Chủ đề Health & Generation Gap)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Ghi nhớ 3 cặp chuyển đổi: `S + started/began + V-ing + ago` ↔ `S + have/has + V3 + for`; `S + last + V2 + ago` ↔ `S + haven\'t/hasn\'t + V3 + for`; `This is the first time S + have/has + V3` ↔ `S + have/has never + V3 + before`.',
              'Kiểm tra thì Quá khứ đơn sau `since` (`since I moved here`, `since 2020`).',
            ],
            examplePromptMd: 'Chia động từ: *Since Minh (start) ____ jogging every morning, his health (improve) ____ significantly.*',
            exampleSolutionMd: 'Sau `Since` chia Quá khứ đơn (`started`), mệnh đề chính chia Hiện tại hoàn thành (`has improved`).',
            practiceItems: [
              {
                id: 'g11-anh-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *My parents (live) ____ in Thu Duc City since they got married in 2005.*',
                hintMd: 'Chủ ngữ số nhiều `My parents` + `since + QKĐ` → Hiện tại hoàn thành.',
                expectedAnswer: 'have lived',
                solutionMd: '`have + V3/ed` → **`have lived`**.',
              },
              {
                id: 'g11-anh-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền 3 từ còn thiếu:\n*Gốc:* This is the first time I have ever tried yoga.\n*Viết lại:* I ____ yoga before.',
                hintMd: 'Dùng Hiện tại hoàn thành với `never` (`have never tried`).',
                expectedAnswer: 'have never tried',
                solutionMd: 'I **`have never tried`** yoga before.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC SINCE',
          title: 'Nhớ trục cố định: `HTHT + since + QKĐ` (Không bao giờ chia ngược!)',
          standardTime: '45 giây',
          proTime: '8 giây',
          standardMd: 'Thấy chữ `since` rồi chia luôn Hiện tại hoàn thành cho cả hai vế.',
          proMd: 'Ngay sau `since` (khi là mệnh đề) **100% chia Quá khứ đơn** (`since he graduated`), còn vế chính (trước hoặc sau dấu phẩy) **100% chia Hiện tại hoàn thành** (`he has worked`)!',
          traps: [
            'Nhầm `mustn\'t` (cấm) với `don\'t have to` (không cần thiết) khi viết lại câu từ *"It is not necessary for you to..."*.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-anh-c1-l1-q1',
            questionMd: 'Câu nào đồng nghĩa với *"It is not necessary for you to bring a laptop to the workshop."*?',
            options: [
              'You don\'t have to bring a laptop to the workshop.',
              'You mustn\'t bring a laptop to the workshop.',
              'You shouldn\'t have brought a laptop to the workshop.',
              'You must bring a laptop to the workshop.',
            ],
            correctIdx: 0,
            explainMd: '`not necessary` = **`don\'t have to`** (không cần thiết).',
          },
        ],
      },
      {
        id: 'g11-anh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Mệnh đề phân từ hiện tại (`V-ing`) & quá khứ (`V3/ed`) (Participle Clauses)',
        titleCtst: 'Present & Past Participle Clauses (Global Warming & ASEAN)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Điều kiện dùng Mệnh đề phân từ:** Hai mệnh đề phải có **CÙNG MỘT CHỦ NGỮ** để rút gọn mệnh đề phụ thành cụm phân từ đặt đầu câu (tách bởi dấu phẩy).',
          '**Hiện tại phân từ (`V-ing ... , S + V`):** Dùng khi chủ ngữ chính thực hiện hành động (**CHỦ ĐỘNG**), diễn tả nguyên nhân hoặc hành động xảy ra đồng thời (*Knowing the risks, residents evacuated early*).',
          '**Quá khứ phân từ (`V3/ed ... , S + V`):** Dùng khi chủ ngữ chính **CHỊU TÁC ĐỘNG (BỊ ĐỘNG)** (*Burned for energy, fossil fuels release carbon dioxide*; *Built in 1880, Notre-Dame Cathedral is a symbol of Saigon*).',
        ],
        formulas: [
          {
            label: 'Rút gọn đồng chủ ngữ (Participle Clauses)',
            latex: '$\\text{Chủ động: } \\mathbf{V\\text{-ing}} \\dots, \\; S + V \\quad|\\quad \\text{Bị động: } \\mathbf{V_3/\\text{ed}} \\dots, \\; S + V$',
            note: 'LUÔN đối chiếu với **Chủ ngữ đứng ngay sau dấu phẩy** để xét Chủ động hay Bị động!',
          },
        ],
        problemTypes: [
          {
            id: 'g11-anh-c1-l2-d1',
            typeName: 'Dạng 1: Chọn đúng Phân từ hiện tại (`V-ing`) hay Phân từ quá khứ (`V3/ed`)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc ngay **chủ ngữ đứng sau dấu phẩy** (VD: `fossil fuels`, `the volunteers`, `the historic temple`).',
              'Tự hỏi: Chủ ngữ này **tự làm** hành động đầu câu (→ `V-ing`) hay **bị/được làm** (→ `V3/ed`)?',
            ],
            examplePromptMd: 'Chia dạng phân từ: *(Trap) ____ in the atmosphere, greenhouse gases cause global temperatures to rise.*',
            exampleSolutionMd: 'Chủ ngữ sau dấu phẩy là **`greenhouse gases`** — bị giữ lại trong khí quyển (**Bị động**) → **`Trapped`**.',
            practiceItems: [
              {
                id: 'g11-anh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia dạng phân từ (1 từ): *(Walk) ____ along Nguyen Hue Street, tourists can admire many colonial buildings.*',
                hintMd: 'Chủ ngữ sau dấu phẩy là `tourists` — tự đi bộ (**Chủ động**).',
                expectedAnswer: 'Walking',
                solutionMd: 'Chủ động → Hiện tại phân từ **`Walking`**.',
              },
              {
                id: 'g11-anh-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chia dạng phân từ (1 từ): *(Build) ____ in the 19th century, Ben Thanh Market has become an iconic landmark.*',
                hintMd: 'Chủ ngữ sau dấu phẩy là `Ben Thanh Market` — **được xây dựng** (**Bị động**).',
                expectedAnswer: 'Built',
                solutionMd: 'Bị động → Quá khứ phân từ **`Built`**.',
              },
            ],
          },
          {
            id: 'g11-anh-c1-l2-d2',
            typeName: 'Dạng 2: Phát hiện lỗi sai Chủ ngữ lơ lửng (Dangling Participle) & Viết lại câu',
            level: 'NANG_CAO',
            methodSteps: [
              'Kiểm tra xem danh từ đứng ngay sau dấu phẩy có thực sự là chủ thể của hành động phân từ đầu câu không.',
              'Nếu không khớp chủ ngữ → câu sai logic ngữ pháp (cực hay ra trong đề TN THPT & V-ACT!).',
            ],
            examplePromptMd: 'Chọn câu đúng ngữ pháp:\nA. Walking through the forest, the trees looked enormous.\nB. Walking through the forest, we saw enormous trees.',
            exampleSolutionMd: 'Cây cối (`the trees`) không thể đi bộ (`Walking`) → A sai chủ ngữ lơ lửng; B có chủ ngữ `we` khớp hoàn hảo → Chọn **B**.',
            practiceItems: [
              {
                id: 'g11-anh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *____ by human activities, deforestation accelerates climate change.* (A. Causing  B. Caused  C. Cause  D. To cause)',
                hintMd: 'Có dấu hiệu bị động `by human activities` + `deforestation` bị gây ra.',
                expectedAnswer: 'B',
                solutionMd: 'Bị động (`by human activities`) → Quá khứ phân từ **`Caused`** → Chọn **B**.',
              },
              {
                id: 'g11-anh-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *____ too much plastic waste, the ocean ecosystem is now in serious danger.* (A. Polluting  B. Polluted by  C. Being pollute  D. Having polluted)',
                hintMd: 'Chủ ngữ sau dấu phẩy là `the ocean ecosystem` (hệ sinh thái đại dương) — bị ô nhiễm bởi rác nhựa.',
                expectedAnswer: 'B',
                solutionMd: 'Bị động với chủ ngữ `the ocean ecosystem` → **`Polluted by`** → Chọn **B**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUÉT CHỦ NGỮ SAU DẤU PHẨY',
          title: 'Gặp câu mở đầu bằng `____ ..., S + V` → Nhảy thẳng đến `S` sau dấu phẩy!',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Đọc mỗi vế đầu câu rồi đoán bừa `V-ing` hay `V3/ed`.',
          proMd: 'Đưa mắt nhảy ngay tới chủ ngữ `S` sau dấu phẩy, ghép nhẩm "`S` tự làm (`V-ing`) hay `S` bị/được làm (`V3/ed`)?" — chuẩn xác 100% trong cả đề TN THPT 2027!',
          traps: [
            'Thấy sau chỗ trống không có tân ngữ mà lại có `by / in / from` → 90% là **Bị động (`V3/ed`)**!',
          ],
        },
        quickChecks: [
          {
            id: 'g11-anh-c1-l2-q1',
            questionMd: 'Chọn đáp án đúng: *____ in 1967, ASEAN now consists of ten member states.*',
            options: ['Founded', 'Founding', 'Found', 'To found'],
            correctIdx: 0,
            explainMd: 'ASEAN **được thành lập** năm 1967 (Bị động) → Quá khứ phân từ **`Founded`**.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 2 ====================
  {
    id: 'g11-anh-c2',
    grade: 11,
    semester: 2,
    subjectCode: 'TIENG_ANH_THPT',
    chapterNumber: 2,
    titleKntt: 'Unit 6–10 (HK2): Cleft Sentences · Perfect Gerunds & Participles · Linking Words',
    titleCtst: 'Friends Global 11 (HK2): Cleft Sentences, Perfect Participles & Discourse Markers',
    ctstRef: 'Unit 5–8 · Friends Global 11 TP.HCM',
    lessons: [
      {
        id: 'g11-anh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Câu chẻ nhấn mạnh (Cleft Sentences: `It is/was...that`) & Mệnh đề `To-infinitive`',
        titleCtst: 'Cleft Sentences (It is/was...that) & To-Infinitive Clauses',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Câu chẻ (Cleft Sentences):** Dùng để **nhấn mạnh** một thành phần cụ thể (Chủ ngữ, Tân ngữ hoặc Trạng ngữ): **`It is / was + [Thành phần nhấn mạnh] + that / who + [Phần còn lại]`**.',
          'Chọn **`is`** khi câu gốc ở Hiện tại, chọn **`was`** khi câu gốc ở Quá khứ; đại từ **`that`** dùng được cho **MỌI thành phần** (người, vật, thời gian, nơi chốn — KHÔNG dùng `when/where` trong câu chẻ!).',
          '**Mệnh đề `To-infinitive`:** Dùng để diễn tả **mục đích** (*She studied hard to win a scholarship*) hoặc rút gọn mệnh đề quan hệ sau **`the first, the second, the last, the only` + so sánh nhất** (*She was the first Vietnamese student to win the prize*).',
        ],
        formulas: [
          {
            label: 'Cấu trúc Câu chẻ (Cleft Sentence)',
            latex: '$\\text{It } \\mathbf{is / was} + \\text{[Chủ ngữ / Tân ngữ / Trạng ngữ]} + \\mathbf{that} + \\dots$',
            note: 'Tuyệt đối dùng `that` kể cả khi nhấn mạnh nơi chốn/thời gian (*It was in Hue THAT...*)',
          },
          {
            label: 'Rút gọn MĐQH bằng To-V',
            latex: '$\\text{the first / second / last / only / so sánh nhất} + (N) + \\mathbf{to\\ V}$',
            note: 'Bị động dùng `to be + V3/ed`',
          },
        ],
        problemTypes: [
          {
            id: 'g11-anh-c2-l1-d1',
            typeName: 'Dạng 1: Thành lập & Nhận diện Câu chẻ (`It is/was ... that`)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra thì của động từ gốc để chọn **`It is`** (HTĐ/HTHT) hay **`It was`** (QKĐ).',
              'Đặt cụm cần nhấn mạnh ngay sau `It is/was`, nối phần còn lại bằng **`that`** (hoặc `who` nếu nhấn mạnh chủ ngữ người).',
            ],
            examplePromptMd: 'Viết câu chẻ nhấn mạnh phần in đậm: *My grandfather taught me how to play chess **in this garden**.*\n→ *It was in this garden that my grandfather taught me how to play chess.*',
            exampleSolutionMd: 'Câu gốc Quá khứ đơn (`taught`) → dùng **`It was`** + cụm trạng ngữ `in this garden` + **`that`** (không dùng `where`!).',
            practiceItems: [
              {
                id: 'g11-anh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *It was in 1993 ____ the Complex of Hue Monuments was recognized by UNESCO.* (A. when  B. where  C. that  D. which)',
                hintMd: 'Trong câu chẻ nhấn mạnh thời gian (`in 1993`), luôn dùng từ nối nào?',
                expectedAnswer: 'C',
                solutionMd: 'Câu chẻ `It was + [thời gian] + that` → Chọn **C**.',
              },
              {
                id: 'g11-anh-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền 4 từ còn thiếu để nhấn mạnh tân ngữ **independent skills**:\n*Gốc:* Teenagers need **independent skills** for university life.\n*Câu chẻ:* ____ that teenagers need for university life.',
                hintMd: 'Câu gốc ở Hiện tại đơn (`need`) → `It is + [cụm nhấn mạnh]`.',
                expectedAnswer: 'It is independent skills',
                solutionMd: '**`It is independent skills`** that teenagers need for university life.',
              },
            ],
          },
          {
            id: 'g11-anh-c2-l1-d2',
            typeName: 'Dạng 2: Mệnh đề `To-infinitive` sau `the first / last / only` & chỉ mục đích',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tìm từ dấu hiệu **`the first / second / last / only / best`** trước danh từ → chia động từ rút gọn thành **`to V`** (chủ động) hoặc **`to be V3/ed`** (bị động).',
              'Tránh nhầm lẫn với rút gọn `V-ing` thông thường (chỉ dùng `V-ing` khi KHÔNG có số thứ tự `first/last/only`).',
            ],
            examplePromptMd: 'Chia động từ: *Hoi An Ancient Town is one of the best places (explore) ____ traditional Vietnamese architecture.*',
            exampleSolutionMd: 'Sau so sánh nhất **`the best places`** → dùng **`to explore`**.',
            practiceItems: [
              {
                id: 'g11-anh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *Minh was the last student in our class (submit) ____ the history assignment.*',
                hintMd: 'Có dấu hiệu `the last student` + hành động chủ động.',
                expectedAnswer: 'to submit',
                solutionMd: 'Sau `the last + N` dùng `to V` → **`to submit`**.',
              },
              {
                id: 'g11-anh-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *The Imperial Citadel of Thang Long was the only site in Hanoi ____ to the list that year.* (A. adding  B. to add  C. to be added  D. added)',
                hintMd: 'Có `the only site` (phải dùng `to V`) + di tích **được thêm vào** danh sách (**Bị động**!).',
                expectedAnswer: 'C',
                solutionMd: '`the only + N` + Bị động → **`to be added`** → Chọn **C**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY CÂU CHẺ THỜI GIAN / NƠI CHỐN',
          title: 'Thấy `It is / It was ...` đầu câu → GẠCH BỎ ngay `when / where / which`, chọn `that`!',
          standardTime: '45 giây',
          proTime: '5 giây',
          standardMd: 'Thấy `It was in Da Lat ____` liền chọn nhầm `where`, hoặc thấy `It was in 2020 ____` chọn nhầm `when`.',
          proMd: 'Trong câu chẻ chuẩn tiếng Anh, thành phần trạng ngữ đã có sẵn giới từ (`in Da Lat, in 2020`) nên từ nối phía sau **100% là `that`**!',
          traps: [
            'Quên đổi `It is` sang `It was` khi động từ câu gốc ở thì quá khứ.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-anh-c2-l1-q1',
            questionMd: 'Chọn câu đúng chuẩn cấu trúc câu chẻ nhấn mạnh trạng ngữ nơi chốn:',
            options: [
              'It was at the school library that we prepared the presentation.',
              'It was at the school library where we prepared the presentation.',
              'It is at the school library when we prepared the presentation.',
              'It was at the school library which we prepared the presentation.',
            ],
            correctIdx: 0,
            explainMd: 'Câu chẻ luôn dùng **`that`** sau cụm trạng ngữ nhấn mạnh.',
          },
        ],
      },
      {
        id: 'g11-anh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Danh động từ hoàn thành (`having V3`), Phân từ hoàn thành & Từ nối (Linking Words)',
        titleCtst: 'Perfect Gerunds, Perfect Participle Clauses & Linking Words',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Danh động từ hoàn thành (`having + V3/ed`):** Đứng sau động từ/giới từ (`admit, deny, regret, apologize for, thank sb for, accuse sb of`) để nhấn mạnh hành động **đã xảy ra TRƯỚC** hành động chính (*He apologized for having broken the vase*).',
          '**Phân từ hoàn thành (`Having + V3/ed, S + V`):** Rút gọn mệnh đề cùng chủ ngữ khi hành động 1 **hoàn tất xong xuôi trước** rồi hành động 2 mới xảy ra (*Having finished high school, she applied to a vocational college*).',
          '**Hệ thống Linking Words học thuật (TN THPT & V-ACT):** Bổ sung (`Moreover, Furthermore, In addition, Besides`), Tương phản (`However, Nevertheless, Although / Despite`), Nguyên nhân–Kết quả (`Therefore, As a result, Because / Because of`).',
        ],
        formulas: [
          {
            label: 'Phân từ hoàn thành (Xảy ra TRƯỚC)',
            latex: '$\\text{Chủ động: } \\mathbf{Having + V_3/\\text{ed}}, \\; S + V \\quad|\\quad \\text{Bị động: } \\mathbf{Having\\ been + V_3/\\text{ed}}, \\; S + V$',
            note: 'Phủ định thêm `Not` lên đầu: `Not having studied hard, he failed.`',
          },
        ],
        problemTypes: [
          {
            id: 'g11-anh-c2-l2-d1',
            typeName: 'Dạng 1: Sử dụng Perfect Gerund & Perfect Participle (`Having + V3/ed`)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định thứ tự thời gian: hành động nào xảy ra **trước** (thường có `after, already, had + V3`) → chuyển thành **`Having + V3/ed`**.',
              'Với Perfect Gerund, đặt `having + V3/ed` sau các động từ `admit, deny, regret, recall` hoặc giới từ `for, of, about`.',
            ],
            examplePromptMd: 'Viết lại bằng Phân từ hoàn thành: *After she had saved enough money, Linh opened a small eco-friendly shop.*\n→ *Having saved enough money, Linh opened a small eco-friendly shop.*',
            exampleSolutionMd: 'Bỏ `After she had`, chuyển `saved` thành **`Having saved`** + dấu phẩy + vế chính giữ nguyên.',
            practiceItems: [
              {
                id: 'g11-anh-c2-l2-d1-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền 2 từ (`Having + V3/ed`) để hoàn thành câu:\n*____ (complete) his vocational training, Nam quickly found a well-paid job.*',
                hintMd: 'Hành động hoàn thành khóa học xảy ra **trước** khi tìm việc (Chủ động).',
                expectedAnswer: 'Having completed',
                solutionMd: 'Phân từ hoàn thành chủ động → **`Having completed`**.',
              },
              {
                id: 'g11-anh-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ dạng Danh động từ hoàn thành (2 từ): *The boy denied (break) ____ the classroom window yesterday.*',
                hintMd: '`deny + having + V3` (phủ nhận đã làm gì trước đó).',
                expectedAnswer: 'having broken',
                solutionMd: 'Quá khứ phân từ của `break` là `broken` → **`having broken`**.',
              },
            ],
          },
          {
            id: 'g11-anh-c2-l2-d2',
            typeName: 'Dạng 2: Chọn đúng Linking Words học thuật trong đoạn văn nghị luận',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc câu trước và câu sau chỗ trống để phân loại quan hệ: **Thêm ý (+)**, **Ngược ý (↔)** hay **Hệ quả (→)**.',
              'Kiểm tra cấu trúc theo sau: có dấu phẩy `,` → trạng từ liên kết (`Moreover, However, Therefore`); theo sau là cụm danh từ → giới từ (`In spite of, Because of, In addition to`).',
            ],
            examplePromptMd: 'Chọn từ nối đúng: *Cyberbullying can harm teenagers\' mental health. ____, it often lowers their academic performance.* (A. However  B. Moreover  C. Therefore  D. Although)',
            exampleSolutionMd: 'Câu 2 bổ sung thêm một tác hại nữa cùng chiều với câu 1 → Chọn **B. Moreover**.',
            practiceItems: [
              {
                id: 'g11-anh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *Peer pressure can sometimes motivate teens to study harder. ____, it can also lead to unhealthy habits.* (A. Furthermore  B. Therefore  C. However  D. In addition)',
                hintMd: 'Câu 1 nêu mặt tích cực, câu 2 nêu mặt tiêu cực đối lập.',
                expectedAnswer: 'C',
                solutionMd: 'Chuyển ý tương phản có dấu phẩy → **`However`** → Chọn **C**.',
              },
              {
                id: 'g11-anh-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *____ the strict anti-bullying rules, the school also provides free psychological counseling.* (A. In addition  B. In addition to  C. Moreover  D. Because)',
                hintMd: 'Sau chỗ trống là cụm danh từ `the strict anti-bullying rules` (không có dấu phẩy ngay sau ô trống!).',
                expectedAnswer: 'B',
                solutionMd: '`In addition to + N/V-ing` (bên cạnh...); còn `In addition,` phải đứng trước dấu phẩy → Chọn **B**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHÂN BIỆT IN ADDITION vs IN ADDITION TO',
          title: 'Có dấu phẩy chọn không `to` (`In addition,`), có danh từ chọn có `to` (`In addition to + N`)',
          standardTime: '45 giây',
          proTime: '5 giây',
          standardMd: 'Đều dịch là "ngoài ra / thêm vào đó" nên hay chọn nhầm giữa `Moreover`, `In addition` và `In addition to`.',
          proMd: 'Ghim cứng 2 cặp song sinh: **`In addition, + S + V`** ≠ **`In addition to + N/V-ing`**; **`Despite / In spite of + N/V-ing`** ≠ **`However, + S + V`**!',
          traps: [
            'Quên thêm `been` trong Phân từ hoàn thành bị động: **`Having been warned`** (đã được cảnh báo), không phải *Having warned*!',
          ],
        },
        quickChecks: [
          {
            id: 'g11-anh-c2-l2-q1',
            questionMd: 'Chọn đáp án đúng: *____ about the dangers of cyberbullying, students became much more cautious online.*',
            options: ['Having been informed', 'Having informed', 'Informing', 'To inform'],
            correctIdx: 0,
            explainMd: 'Học sinh **đã được thông báo** trước (Bị động + xảy ra trước) → **`Having been informed`**.',
          },
        ],
      },
    ],
  },
]
