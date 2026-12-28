import type { CurriculumChapter } from '@/types/curriculum'

export const G7_ANH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g7-anh-c1',
    grade: 7,
    semester: 1,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 1,
    titleKntt: 'Unit 1–6 (HK1): Past Simple vs Present Simple · Quantifiers · Comparisons',
    titleCtst: 'Friends Plus 7 (HK1): Present vs Past Simple, Quantifiers & Comparisons',
    ctstRef: 'Unit 1–4 · Friends Plus 7 TP.HCM',
    lessons: [
      {
        id: 'g7-anh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Hiện tại đơn vs Quá khứ đơn & Động từ chỉ sở thích (Verbs of Liking + V-ing)',
        titleCtst: 'Present Simple vs Past Simple & Verbs of Liking',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hiện tại đơn vs Quá khứ đơn:** Phân biệt rõ thói quen/sự thật hiện tại (`every week, usually, often`) với sự kiện đã kết thúc trong quá khứ (`yesterday, last month, two days ago, in 2022`).',
          '**Verbs of liking/disliking:** Sau **`like, love, enjoy, hate, dislike`** cộng trực tiếp **`V-ing`** để diễn tả sở thích (VD: *I enjoy collecting stamps*; *She hates getting up early*).',
          '**Câu đơn (Simple Sentences):** Gồm 1 mệnh đề độc lập (`S + V`, `S + V + O`, `S + V + O + A`), tránh lặp thừa chủ ngữ hoặc thiếu động từ chia thì.',
        ],
        formulas: [
          {
            label: 'Động từ chỉ sở thích',
            latex: '$\\text{like / love / enjoy / hate / dislike} + V\\text{-ing}$',
            note: 'Đặc biệt `enjoy` và `dislike` CHỈ đi với `V-ing`, không dùng `to V`!',
          },
          {
            label: 'Đối chiếu HTĐ vs QKĐ',
            latex: '$\\text{HTĐ: } V_0 / V_{s/es} \\;(\\text{every, always}) \\quad\\leftrightarrow\\quad \\text{QKĐ: } V_2/\\text{ed} \\;(\\text{yesterday, last, ago})$',
            note: 'Phủ định: `don\'t/doesn\'t + V0` ↔ `didn\'t + V0`',
          },
        ],
        problemTypes: [
          {
            id: 'g7-anh-c1-l1-d1',
            typeName: 'Dạng 1: Phân biệt Hiện tại đơn và Quá khứ đơn trong bài chia động từ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gạch chân trạng từ thời gian của từng vế câu (một câu ghép có thể chứa cả hai thì!).',
              'Kiểm tra chủ ngữ số ít/nhiều nếu là HTĐ, và kiểm tra quy tắc/bất quy tắc nếu là QKĐ.',
            ],
            examplePromptMd: 'Chia động từ: *Last summer, our school club (donate) ____ 500 books to children in remote areas.*',
            exampleSolutionMd: 'Có **`Last summer`** → Quá khứ đơn; `donate` có quy tắc thêm `-d` → **`donated`**.',
            practiceItems: [
              {
                id: 'g7-anh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc: *We (volunteer) ____ to clean up the local park last Saturday.*',
                hintMd: 'Dấu hiệu `last Saturday` → chia Quá khứ đơn.',
                expectedAnswer: 'volunteered',
                solutionMd: 'Quá khứ đơn của `volunteer` → **`volunteered`**.',
              },
              {
                id: 'g7-anh-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc: *The sun (rise) ____ in the east and sets in the west.*',
                hintMd: 'Sự thật hiển nhiên luôn chia Hiện tại đơn, chủ ngữ `The sun` số ít.',
                expectedAnswer: 'rises',
                solutionMd: 'Hiện tại đơn ngôi 3 số ít → **`rises`**.',
              },
            ],
          },
          {
            id: 'g7-anh-c1-l1-d2',
            typeName: 'Dạng 2: Chia dạng `V-ing` sau Verbs of Liking & Viết câu sở thích',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận diện động từ chỉ sở thích (`enjoy, love, like, hate, dislike`) → đổi động từ kế tiếp sang `V-ing`.',
              'Kiểm tra chính tả khi thêm `-ing`: `make → making`, `swim → swimming`, `ride → riding`.',
            ],
            examplePromptMd: 'Chia động từ: *My brother enjoys (build) ____ dollhouses and (paint) ____ landscapes in his free time.*',
            exampleSolutionMd: 'Sau `enjoys` dùng `V-ing` cho cả 2 động từ nối bằng `and` → **`building`** và **`painting`**.',
            practiceItems: [
              {
                id: 'g7-anh-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc: *Does Mai enjoy (ride) ____ a horse at the weekend?*',
                hintMd: 'Sau `enjoy` luôn là `V-ing` (nhớ bỏ chữ `e` cuối của `ride`).',
                expectedAnswer: 'riding',
                solutionMd: '`ride` bỏ `e` thêm `-ing` → **`riding`**.',
              },
              {
                id: 'g7-anh-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *My grandfather dislikes ____ in noisy places.* (A. stay  B. to stay  C. staying  D. stayed)',
                hintMd: '`dislike` luôn theo sau bởi `V-ing`.',
                expectedAnswer: 'C',
                solutionMd: '`dislike + V-ing` → **`staying`** → Chọn **C**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MẸO NHỚ V-ING',
          title: 'Cứ thấy `enjoy / dislike / mind` là 100% chọn `V-ing` không cần suy nghĩ',
          standardTime: '30 giây',
          proTime: '5 giây',
          standardMd: 'Băn khoăn giữa `enjoy to do` và `enjoy doing`.',
          proMd: 'Trong tiếng Anh, **`enjoy`** và **`dislike`** tuyệt đối chỉ đi với **`V-ing`**, không bao giờ đi với `to V`!',
          traps: [
            'Quên chia thì cho chính động từ `enjoy` (VD: *She enjoy swimming* — thiếu `-s`, phải là **`She enjoys swimming`**).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-anh-c1-l1-q1',
            questionMd: 'Chọn câu đúng ngữ pháp:',
            options: [
              'He loves making pottery in his free time.',
              'He loves make pottery in his free time.',
              'He enjoy making pottery in his free time.',
              'He enjoys to make pottery in his free time.',
            ],
            correctIdx: 0,
            explainMd: 'Chủ ngữ `He` đi với `loves`, theo sau là `V-ing` (`making`).',
          },
        ],
      },
      {
        id: 'g7-anh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Lượng từ (some, any, much, many, a lot of) & Phép so sánh (as...as, different from)',
        titleCtst: 'Quantifiers (Countable/Uncountable) & Comparisons',
        estimatedMinutes: 5,
        summaryBullets: [
          '**`some` vs `any`:** `some` dùng trong câu **khẳng định** và lời mời/đề nghị (*Would you like some tea?*); `any` dùng trong câu **phủ định** và **câu hỏi** (*Is there any milk?*).',
          '**`many` vs `much` vs `a lot of / lots of`:** `many + N đếm được số nhiều` (`many apples`); `much + N không đếm được` (`much sugar, much water`); `a lot of / lots of` dùng được cho **cả hai**!',
          '**So sánh ngang bằng & khác biệt:** **`as + adj/adv + as`** (bằng), **`not as + adj/adv + as`** (không bằng), **`like`** (giống như), **`different from`** (khác với), **`the same (N) as`** (giống hệt).',
        ],
        formulas: [
          {
            label: 'Lượng từ nhanh',
            latex: '$\\text{How many} + N_{\\text{số nhiều}} \\quad|\\quad \\text{How much} + N_{\\text{không đếm được}}$',
            note: 'Danh từ không đếm được hay ra: `water, milk, sugar, flour, salt, bread, music, information`',
          },
          {
            label: 'Cấu trúc So sánh lớp 7',
            latex: '$\\text{(not) as} + \\text{adj} + \\text{as} \\quad|\\quad \\text{different from} \\quad|\\quad \\text{the same as}$',
            note: 'Chú ý giới từ đi kèm: `different FROM`, `the same AS`!',
          },
        ],
        problemTypes: [
          {
            id: 'g7-anh-c1-l2-d1',
            typeName: 'Dạng 1: Chọn đúng lượng từ `some / any / much / many / a lot of`',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra câu là **khẳng định (+)**, **phủ định (-)** hay **nghi vấn (?)** để phân biệt `some` và `any`.',
              'Kiểm tra danh từ phía sau có đuôi số nhiều `-s/-es` hay là danh từ không đếm được để phân biệt `many` và `much`.',
            ],
            examplePromptMd: 'Điền từ thích hợp (`How much` hoặc `How many`): *____ butter do we need to make this pancake?*',
            exampleSolutionMd: '`butter` (bơ) là danh từ không đếm được → **`How much`**.',
            practiceItems: [
              {
                id: 'g7-anh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền **`some`** hoặc **`any`**: *There isn\'t ____ orange juice left in the fridge.*',
                hintMd: 'Câu phủ định có `isn\'t`.',
                expectedAnswer: 'any',
                solutionMd: 'Câu phủ định dùng **`any`**.',
              },
              {
                id: 'g7-anh-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền **`much`** hoặc **`many`**: *How ____ eggs do you need for the omelette?*',
                hintMd: '`eggs` là danh từ đếm được số nhiều.',
                expectedAnswer: 'many',
                solutionMd: '`How many + N số nhiều` (`eggs`) → **`many`**.',
              },
            ],
          },
          {
            id: 'g7-anh-c1-l2-d2',
            typeName: 'Dạng 2: Cấu trúc so sánh `as...as`, `different from`, `like`, `the same as`',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc giới từ neo phía sau: thấy `from` chọn `different`; thấy `as` sau danh từ/tính từ chọn `the same ... as` hoặc `(not) as ... as`.',
              'Khi viết lại câu từ so sánh hơn sang `not as...as`: **đảo vị trí 2 đối tượng** và đưa tính từ về dạng gốc!',
            ],
            examplePromptMd: 'Điền giới từ đúng: *Classical music is not as exciting ____ rock music, and its rhythm is quite different ____ pop music.*',
            exampleSolutionMd: 'Cấu trúc `not as + adj + as` và `different + from` → **`as`** và **`from`**.',
            practiceItems: [
              {
                id: 'g7-anh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền 1 giới từ thích hợp: *Life in the countryside is very different ____ life in a big city.*',
                hintMd: 'Cụm cố định "khác với": `different + ?`.',
                expectedAnswer: 'from',
                solutionMd: '`different from` → **`from`**.',
              },
              {
                id: 'g7-anh-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hoàn thành câu viết lại (4 từ):\n*Gốc:* This painting is more expensive than that one.\n*Viết lại:* That painting is ____ this one.',
                hintMd: 'Dùng so sánh không bằng: `not as + adj gốc + as`.',
                expectedAnswer: 'not as expensive as',
                solutionMd: 'That painting is **`not as expensive as`** this one.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CẶP TỪ ĐÔI KHÔNG TÁCH RỜI',
          title: 'Nhớ nhanh 3 cặp giới từ so sánh: `as—as`, `different—from`, `the same—as`',
          standardTime: '45 giây',
          proTime: '8 giây',
          standardMd: 'Dịch tiếng Việt "khác với" rồi viết nhầm *different with* hoặc *the same with*.',
          proMd: 'Ghim cứng trong đầu: **`different FROM`** (không bao giờ dùng `with`), **`the same AS`** (không dùng `with`), và trong lời mời *Would you like...?* luôn dùng **`some`** thay vì `any`!',
          traps: [
            'Dùng `not as taller as` (sai! Giữa `as ... as` phải là tính từ **nguyên gốc**, không thêm `-er` hay `more`).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-anh-c1-l2-q1',
            questionMd: 'Chọn câu lời mời đúng ngữ pháp:',
            options: [
              'Would you like some apple juice?',
              'Would you like any apple juice?',
              'How many apple juice do you want?',
              'There are much apple juice.',
            ],
            correctIdx: 0,
            explainMd: 'Câu mời lịch sự (`Would you like...?`) dùng **`some`** thay vì `any`.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 2 ====================
  {
    id: 'g7-anh-c2',
    grade: 7,
    semester: 2,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 2,
    titleKntt: 'Unit 7–12 (HK2): Although / However · Should / Shouldn\'t · Future Simple & Possessive Pronouns',
    titleCtst: 'Friends Plus 7 (HK2): Connectors, Modals, Future & Possessive Pronouns',
    ctstRef: 'Unit 5–8 · Friends Plus 7 TP.HCM',
    lessons: [
      {
        id: 'g7-anh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Liên từ nhượng bộ (Although / However) & Lời khuyên (Should / Shouldn\'t · It chỉ khoảng cách)',
        titleCtst: 'Connectors of Contrast (Although/However) & Advice (Should/Shouldn\'t)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**`Although / Though` vs `However`:** Cả hai đều chỉ sự tương phản (*Mặc dù / Tuy nhiên*), nhưng **`Although + S + V`** nối 2 mệnh đề trong cùng 1 câu (KHÔNG đi kèm `but`!), còn **`However,`** đứng sau dấu chấm hoặc dấu chấm phẩy và **có dấu phẩy ngay sau nó**.',
          '**`Should / Shouldn\'t + V0`:** Đưa ra lời khuyên nên hay không nên làm gì (an toàn giao thông, sức khỏe).',
          '**`It` chỉ khoảng cách:** **`It is about + [khoảng cách] + from A to B`** (*It is about 2 km from my house to school*).',
        ],
        formulas: [
          {
            label: 'Phân biệt dấu câu Although vs However',
            latex: '$\\text{Although } S_1 V_1, \\; S_2 V_2 \\quad|\\quad S_1 V_1. \\; \\mathbf{However,} \\; S_2 V_2$',
            note: 'Tuyệt đối KHÔNG dùng cả `Although` lẫn `but` trong cùng một câu!',
          },
        ],
        problemTypes: [
          {
            id: 'g7-anh-c2-l1-d1',
            typeName: 'Dạng 1: Chọn đúng `Although / Though` vs `However` dựa vào dấu câu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhìn ngay sau chỗ trống: nếu có **dấu phẩy `,`** ngay lập tức → chọn **`However`**!',
              'Nếu chỗ trống đứng trước một mệnh đề đầy đủ `S + V` rồi mới có dấu phẩy ngăn vế 2 → chọn **`Although / Though`**.',
            ],
            examplePromptMd: 'Điền `Although` hoặc `However`: *The film had a great cast. ____, its plot was quite boring.*',
            exampleSolutionMd: 'Đứng đầu câu thứ 2 và có **dấu phẩy ngay sau chỗ trống** → **`However`**.',
            practiceItems: [
              {
                id: 'g7-anh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền **`Although`** hoặc **`However`**: *____ the weather was cold, many people still attended the outdoor festival.*',
                hintMd: 'Không có dấu phẩy ngay sau chỗ trống, theo sau là mệnh đề `the weather was cold`.',
                expectedAnswer: 'Although',
                solutionMd: '`Although + S + V, S + V` → **`Although`**.',
              },
              {
                id: 'g7-anh-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền **`Although`** hoặc **`However`**: *He studied very hard for the exam; ____, he felt quite nervous.*',
                hintMd: 'Đứng giữa dấu chấm phẩy `;` và dấu phẩy `,`.',
                expectedAnswer: 'however',
                solutionMd: 'Sau dấu `;` và trước dấu `,` → **`however`**.',
              },
            ],
          },
          {
            id: 'g7-anh-c2-l1-d2',
            typeName: 'Dạng 2: Lời khuyên an toàn giao thông (`Should/Shouldn\'t`) & Khoảng cách (`How far / It is`)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc tình huống giao thông: hành động an toàn → `should + V0`; nguy hiểm/vi phạm → `shouldn\'t + V0`.',
              'Hỏi khoảng cách dùng **`How far is it from ... to ...?`** và trả lời **`It is about ...`**.',
            ],
            examplePromptMd: 'Điền `should` hoặc `shouldn\'t`: *You ____ wear a helmet whenever you ride an electric bike.*',
            exampleSolutionMd: 'Đội mũ bảo hiểm là việc nên làm → **`should`**.',
            practiceItems: [
              {
                id: 'g7-anh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền **`should`** hoặc **`shouldn\'t`**: *Pedestrians ____ cross the street when the traffic light is red.*',
                hintMd: 'Đèn đỏ không được phép băng qua đường.',
                expectedAnswer: 'shouldn\'t',
                solutionMd: 'Không nên vượt đèn đỏ → **`shouldn\'t`**.',
              },
              {
                id: 'g7-anh-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền 2 từ để hoàn thành câu hỏi khoảng cách: *____ is it from your house to the nearest bus stop?* — *It\'s about 500 metres.*',
                hintMd: 'Cụm từ hỏi "bao xa".',
                expectedAnswer: 'How far',
                solutionMd: 'Hỏi khoảng cách: **`How far`** is it from A to B?',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUÉT DẤU PHẨY 3 GIÂY',
          title: 'Thấy `____,` (có dấu phẩy ngay sau ô trống) → Chốt ngay `However`!',
          standardTime: '40 giây',
          proTime: '5 giây',
          standardMd: 'Dịch cả hai câu dài mà vẫn phân vân giữa `Although` và `However` vì nghĩa na ná nhau.',
          proMd: 'Chỉ cần nhìn **dấu câu ngay sau ô trống**: có `,` chọn **`However`**; không có `,` mà có `S + V` chọn **`Although/Though`**.',
          traps: [
            'Viết *Although it rained, but we went out* — dư chữ `but` (sai ngữ pháp kinh điển!).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-anh-c2-l1-q1',
            questionMd: 'Câu nào sau đây viết ĐÚNG ngữ pháp?',
            options: [
              'Although she was tired, she finished her homework.',
              'Although she was tired, but she finished her homework.',
              'However she was tired, she finished her homework.',
              'She was tired, although she finished her homework.',
            ],
            correctIdx: 0,
            explainMd: 'Trong câu dùng `Although` tuyệt đối không thêm `but`; còn `However` phải có dấu phẩy ngay sau nó.',
          },
        ],
      },
      {
        id: 'g7-anh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Thì Tương lai đơn (Future Simple) & Đại từ sở hữu (Possessive Pronouns)',
        titleCtst: 'Future Simple Predictions & Possessive Pronouns (mine, yours, hers...)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Tương lai đơn (`will / won\'t + V0`):** Dự đoán về phương tiện giao thông tương lai, nguồn năng lượng tái tạo (`solar, wind, hydro`) với các cụm `in the future, in 2050, probably, I think`.',
          '**Đại từ sở hữu (Possessive Pronouns):** Dùng **thay thế** cho cụm **`Tính từ sở hữu + Danh từ`** để tránh lặp từ: **`mine, yours, his, hers, ours, theirs`**.',
          'Phân biệt sống còn: **Tính từ sở hữu** (`my, your, her, our, their`) luôn có **Danh từ theo sau** (`my bike`); **Đại từ sở hữu** (`mine, yours, hers, ours, theirs`) đứng **một mình** (KHÔNG có danh từ sau!).',
        ],
        formulas: [
          {
            label: 'Chuyển đổi Tính từ sở hữu → Đại từ sở hữu',
            latex: '$\\text{my} + N = \\mathbf{mine} \\;|\\; \\text{your} + N = \\mathbf{yours} \\;|\\; \\text{her} + N = \\mathbf{hers} \\;|\\; \\text{our} + N = \\mathbf{ours} \\;|\\; \\text{their} + N = \\mathbf{theirs}$',
            note: 'Lưu ý: `his` giữ nguyên, KHÔNG có dấu nháy trên (`yours`, không phải *your\'s*!)',
          },
        ],
        problemTypes: [
          {
            id: 'g7-anh-c2-l2-d1',
            typeName: 'Dạng 1: Phân biệt Tính từ sở hữu và Đại từ sở hữu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhìn **ngay sau chỗ trống**: có Danh từ đi kèm → chọn **Tính từ sở hữu** (`my, her, their`).',
              'Đứng cuối câu hoặc trước động từ `is/are` mà không có Danh từ sau → chọn **Đại từ sở hữu** (`mine, hers, theirs`).',
            ],
            examplePromptMd: 'Chọn từ đúng: *This electric scooter is (my / mine), and that blue one is (her / hers).*',
            exampleSolutionMd: 'Cả hai chỗ trống đều đứng một mình không có danh từ theo sau → **`mine`** và **`hers`**.',
            practiceItems: [
              {
                id: 'g7-anh-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền đại từ sở hữu thích hợp (1 từ): *My backpack is black, while ____ (your backpack) is green.*',
                hintMd: 'Thay thế cho cụm `your backpack` bằng 1 đại từ sở hữu.',
                expectedAnswer: 'yours',
                solutionMd: '`your backpack` → **`yours`**.',
              },
              {
                id: 'g7-anh-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền đại từ sở hữu thích hợp (1 từ): *Their solar car runs faster than ____ (our solar car).*',
                hintMd: 'Thay thế cho cụm `our solar car`.',
                expectedAnswer: 'ours',
                solutionMd: '`our solar car` → **`ours`**.',
              },
            ],
          },
          {
            id: 'g7-anh-c2-l2-d2',
            typeName: 'Dạng 2: Tương lai đơn kết hợp từ vựng Năng lượng & Giao thông tương lai',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận diện ngữ cảnh tương lai (`in 2040, in the future, I think, soon`) → chia `will / won\'t + V0`.',
              'Kiểm tra câu hỏi đảo `Will + S + V0?` và câu trả lời ngắn `Yes, S + will / No, S + won\'t`.',
            ],
            examplePromptMd: 'Chia động từ: *I think people (not use) ____ petrol cars in 2050 because electric vehicles are cleaner.*',
            exampleSolutionMd: 'Phủ định Tương lai đơn → **`won\'t use`** (hoặc `will not use`).',
            practiceItems: [
              {
                id: 'g7-anh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *People (travel) ____ by flying cars in the future.*',
                hintMd: 'Tương lai đơn khẳng định `will + V0`.',
                expectedAnswer: 'will travel',
                solutionMd: 'Tương lai đơn → **`will travel`**.',
              },
              {
                id: 'g7-anh-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *This is ____ notebook, not ____.* (A. my / theirs  B. mine / their  C. my / their  D. mine / theirs)',
                hintMd: 'Ô 1 có danh từ `notebook` sau; ô 2 đứng cuối câu không có danh từ.',
                expectedAnswer: 'A',
                solutionMd: 'Ô 1 dùng tính từ sở hữu `my` (+ `notebook`); ô 2 dùng đại từ sở hữu `theirs` → Chọn **A**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC "CÓ N — KHÔNG N"',
          title: 'Có danh từ phía sau chọn ngắn (`my, our, their`), không có danh từ chọn có `-s` (`ours, theirs, hers`)',
          standardTime: '30 giây',
          proTime: '5 giây',
          standardMd: 'Lẫn lộn giữa `her` và `hers`, `their` và `theirs`.',
          proMd: 'Cứ nhìn ngay chữ kế bên ô trống: có danh từ → dùng nhóm **không `-s`** (`your, her, our, their`); gặp dấu chấm hoặc động từ → dùng nhóm **có `-s`** (`yours, hers, ours, theirs`) và `mine`!',
          traps: [
            'Thêm dấu nháy trên vào đại từ sở hữu (*her\'s, their\'s, our\'s* — SAI chính tả tuyệt đối!).',
          ],
        },
        quickChecks: [
          {
            id: 'g7-anh-c2-l2-q1',
            questionMd: 'Từ nào thay thế đúng cho cụm *"her bicycle"* trong câu *"My bicycle is new, but her bicycle is old."*?',
            options: ['hers', 'she', 'her', 'herself'],
            correctIdx: 0,
            explainMd: 'Đại từ sở hữu thay cho `her + N` là **`hers`** (không có dấu nháy trên).',
          },
        ],
      },
    ],
  },
]
