import type { CurriculumChapter } from '@/types/curriculum'

export const G6_ANH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g6-anh-c1',
    grade: 6,
    semester: 1,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 1,
    titleKntt: 'Unit 1–6 (HK1): Present Simple & Continuous · Prepositions of Place · Adjectives',
    titleCtst: 'Friends Plus 6 (HK1): Present Tenses, Places & Describing People',
    ctstRef: 'Starter & Unit 1–4 · Friends Plus 6 TP.HCM',
    lessons: [
      {
        id: 'g6-anh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Thì Hiện tại đơn (Present Simple) & Hiện tại tiếp diễn (Present Continuous)',
        titleCtst: 'Present Simple (Habits) vs Present Continuous (Actions Now)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hiện tại đơn (`S + V(s/es)`):** Diễn tả thói quen, lịch trình hằng ngày, sự thật hiển nhiên. Dấu hiệu: `every day, always, usually, often, sometimes, never`.',
          '**Hiện tại tiếp diễn (`S + am/is/are + V-ing`):** Diễn tả hành động đang diễn ra ngay lúc nói. Dấu hiệu: `now, right now, at the moment, Look!, Listen!`.',
          'Lưu ý ngôi thứ 3 số ít (`he, she, it`): thêm **`-es`** sau động từ tận cùng `o, s, ch, sh, x, z` (`goes, watches, washes`) và dùng trợ động từ **`does / doesn\'t`**.',
        ],
        formulas: [
          {
            label: 'Hiện tại đơn (Present Simple)',
            latex: '$S + V_0 / V_{s/es} \\quad|\\quad S + \\text{don\'t / doesn\'t} + V_0$',
            note: 'Trạng từ tần suất đứng TRƯỚC động từ thường, SAU động từ `to be`',
          },
          {
            label: 'Hiện tại tiếp diễn (Present Continuous)',
            latex: '$S + \\text{am / is / are} + V\\text{-ing}$',
            note: 'VD: *Look! The bus is coming.*',
          },
        ],
        problemTypes: [
          {
            id: 'g6-anh-c1-l1-d1',
            typeName: 'Dạng 1: Chia động từ Hiện tại đơn & Vị trí trạng từ tần suất',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định chủ ngữ số ít (`he/she/it/Lan`) hay số nhiều (`I/you/we/they/students`).',
              'Đặt trạng từ tần suất (`always, usually, often`) **trước động từ thường** nhưng **sau `am/is/are`**.',
            ],
            examplePromptMd: 'Chia động từ trong ngoặc: *My sister usually (watch) ____ English cartoons after dinner.*',
            exampleSolutionMd: 'Chủ ngữ `My sister` là ngôi thứ 3 số ít + `usually` (Hiện tại đơn); động từ `watch` tận cùng `-ch` → **`watches`**.',
            practiceItems: [
              {
                id: 'g6-anh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc (Hiện tại đơn): *Nam (go) ____ to school by bicycle every morning.*',
                hintMd: '`Nam` là ngôi 3 số ít, động từ `go` tận cùng bằng `-o`.',
                expectedAnswer: 'goes',
                solutionMd: 'Thêm `-es` vào `go` → **`goes`**.',
              },
              {
                id: 'g6-anh-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc (Hiện tại đơn): *They (not play) ____ video games on weekdays.*',
                hintMd: 'Chủ ngữ `They` (số nhiều) dùng trợ động từ phủ định `don\'t + V0`.',
                expectedAnswer: 'don\'t play',
                solutionMd: 'Phủ định ngôi số nhiều → **`don\'t play`** (hoặc `do not play`).',
              },
            ],
          },
          {
            id: 'g6-anh-c1-l1-d2',
            typeName: 'Dạng 2: Phân biệt Hiện tại đơn và Hiện tại tiếp diễn trong ngữ cảnh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tìm từ khóa dấu hiệu: thói quen (`every day, on Sundays`) → Hiện tại đơn; đang xảy ra (`now, at present, Listen!`) → Hiện tại tiếp diễn.',
              'Chú ý quy tắc thêm `-ing`: bỏ `e` câm (`write → writing`), gấp đôi phụ âm cuối (`swim → swimming, run → running`).',
            ],
            examplePromptMd: 'Chia động từ: *Be quiet! The baby (sleep) ____ in the bedroom right now.*',
            exampleSolutionMd: 'Có câu mệnh lệnh **`Be quiet!`** và **`right now`** → Hiện tại tiếp diễn → **`is sleeping`**.',
            practiceItems: [
              {
                id: 'g6-anh-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc: *Look! Minh and Khoa (swim) ____ in the school pool at the moment.*',
                hintMd: 'Chủ ngữ số nhiều (`Minh and Khoa`) + `Look! / at the moment` → `are + V-ing` (nhớ gấp đôi chữ `m`).',
                expectedAnswer: 'are swimming',
                solutionMd: 'Gấp đôi phụ âm `m` trong `swim` → **`are swimming`**.',
              },
              {
                id: 'g6-anh-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *She ____ her homework every evening, but today she ____ a book.* (A. does / is reading  B. is doing / reads  C. do / reads  D. does / reads)',
                hintMd: 'Vế 1 có `every evening` (HTĐ); vế 2 có `today` đối lập thói quen (HTTD).',
                expectedAnswer: 'A',
                solutionMd: '`every evening` → `does`; `today` đang diễn ra → `is reading` → Chọn **A**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'DẤU HIỆU 2 GIÂY',
          title: 'Thấy dấu chấm than (`Look!`, `Listen!`, `Be quiet!`) → Chia ngay `am/is/are + V-ing`',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Đọc cả câu dài rồi băn khoăn không biết sự việc là thói quen hay đang diễn ra.',
          proMd: 'Quét 2 đầu câu: thấy **`!`** (`Look!`, `Listen!`, `Keep silent!`) hoặc **`now / at the moment`** → chốt ngay `am/is/are + V-ing`; thấy **`every / always / usually`** → chốt ngay HTĐ!',
          traps: [
            'Quên `to be` khi chia Hiện tại tiếp diễn (viết *He swimming* thay vì **`He is swimming`**).',
            'Sau `doesn\'t` vẫn thêm `-s/-es` vào động từ chính (viết *doesn\'t goes* — SAI, phải là **`doesn\'t go`**!).',
          ],
        },
        quickChecks: [
          {
            id: 'g6-anh-c1-l1-q1',
            questionMd: 'Câu nào sau đây đặt đúng vị trí trạng từ tần suất **`always`**?',
            options: [
              'He is always on time for class.',
              'He always is on time for class.',
              'He goes never late to school.',
              'Always he is on time.',
            ],
            correctIdx: 0,
            explainMd: 'Trạng từ tần suất đứng **sau động từ `to be`** (`is always`) và trước động từ thường.',
          },
        ],
      },
      {
        id: 'g6-anh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Giới từ chỉ nơi chốn (Prepositions of Place) & Tính từ miêu tả / So sánh hơn',
        titleCtst: 'Prepositions of Place, Personality Adjectives & Comparatives',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Giới từ chỉ vị trí:** `in` (bên trong), `on` (trên bề mặt), `under` (dưới), `next to / beside` (bên cạnh), `behind` (đằng sau), `in front of` (phía trước), `between ... and ...` (ở giữa 2 vật).',
          '**Cấu trúc miêu tả ngoại hình & tính cách:** Dùng **`be + Adj`** (`She is friendly / tall`) và **`have/has + (adj) + N`** (`He has short black hair / big blue eyes`).',
          '**Tính từ so sánh hơn:** Tính từ ngắn thêm **`-er + than`** (`taller than, bigger than, noisier than`); tính từ dài thêm **`more + adj + than`** (`more modern than, more peaceful than`).',
        ],
        formulas: [
          {
            label: 'So sánh hơn Tính từ ngắn & dài',
            latex: '$\\text{Adj ngắn: } \\text{adj-er} + \\text{than} \\quad|\\quad \\text{Adj dài: more} + \\text{adj} + \\text{than}$',
            note: 'Bất quy tắc: `good → better`, `bad → worse`, `far → farther/further`',
          },
        ],
        problemTypes: [
          {
            id: 'g6-anh-c1-l2-d1',
            typeName: 'Dạng 1: Dùng đúng Giới từ chỉ vị trí & Cấu trúc There is / There are',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định vị trí không gian giữa 2 vật (trong, trên, dưới, giữa 2 vật cần `between ... and`).',
              'Dùng `There is + N số ít / không đếm được` và `There are + N số nhiều`.',
            ],
            examplePromptMd: 'Điền giới từ thích hợp: *The bookstore is ____ the bakery and the post office.*',
            exampleSolutionMd: 'Phía sau có 2 địa điểm nối bằng **`and`** → dùng **`between`**.',
            practiceItems: [
              {
                id: 'g6-anh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điền giới từ thích hợp (1 từ): *The cat is sleeping ____ the table because it is cool down there.*',
                hintMd: 'Ở phía bên dưới cái bàn (`down there`).',
                expectedAnswer: 'under',
                solutionMd: 'Bên dưới cái bàn → **`under`**.',
              },
              {
                id: 'g6-anh-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *There ____ two lamps and a big clock in my living room.* (A. is  B. are  C. has  D. have)',
                hintMd: 'Danh từ đứng ngay sau chỗ trống là `two lamps` (số nhiều).',
                expectedAnswer: 'B',
                solutionMd: '`There are + N số nhiều` (`two lamps`) → Chọn **B**.',
              },
            ],
          },
          {
            id: 'g6-anh-c1-l2-d2',
            typeName: 'Dạng 2: Miêu tả người với `be / have` & Tính từ so sánh hơn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đứng trước danh từ bộ phận cơ thể (`hair, eyes, face`) dùng **`have/has`**; đứng trước tính từ độc lập (`tall, kind, clever`) dùng **`am/is/are`**.',
              'So sánh hơn: gấp đôi phụ âm cuối với từ 1 âm tiết `C-V-C` (`big → bigger`, `hot → hotter`), đổi `y → ier` (`noisy → noisier`).',
            ],
            examplePromptMd: 'Chia dạng so sánh hơn: *Living in the city is (noisy) ____ than living in the countryside.*',
            exampleSolutionMd: '`noisy` có 2 âm tiết tận cùng `-y` → đổi `y → ier` → **`noisier`**.',
            practiceItems: [
              {
                id: 'g6-anh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết dạng so sánh hơn của tính từ trong ngoặc: *My new classroom is (big) ____ than my old one.*',
                hintMd: '`big` là tính từ 1 âm tiết dạng phụ âm–nguyên âm–phụ âm → gấp đôi chữ `g` trước khi thêm `-er`.',
                expectedAnswer: 'bigger',
                solutionMd: '`big` → **`bigger`**.',
              },
              {
                id: 'g6-anh-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết dạng so sánh hơn của tính từ trong ngoặc: *This museum is (modern) ____ than the old library.*',
                hintMd: '`modern` là tính từ dài 2 âm tiết không tận cùng `-y`.',
                expectedAnswer: 'more modern',
                solutionMd: 'Tính từ dài thêm `more` phía trước → **`more modern`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHÂN BIỆT BE / HAVE',
          title: 'Thấy chữ `hair / eyes / nose` ở cuối cụm → Chọn ngay `have / has`',
          standardTime: '45 giây',
          proTime: '10 giây',
          standardMd: 'Dịch tiếng Việt "Tóc cô ấy dài" rồi viết nhầm *She is long hair*.',
          proMd: 'Nếu chủ ngữ là người (`She/He`): có danh từ bộ phận (`long hair, round face`) dùng **`has`**; chỉ có tính từ (`tall, sporty, creative`) dùng **`is`**.',
          traps: [
            'Viết *more better* hoặc *more bigger* (dùng thừa cả `more` lẫn `-er`!).',
          ],
        },
        quickChecks: [
          {
            id: 'g6-anh-c1-l2-q1',
            questionMd: 'Dạng so sánh hơn đúng của tính từ **`good`** là:',
            options: ['better', 'gooder', 'more good', 'best'],
            correctIdx: 0,
            explainMd: '`good` là tính từ bất quy tắc: so sánh hơn là **`better`**, so sánh nhất là `the best`.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 2 ====================
  {
    id: 'g6-anh-c2',
    grade: 6,
    semester: 2,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 2,
    titleKntt: 'Unit 7–12 (HK2): Past Simple · Imperatives · Future will/might · Conditional Type 1',
    titleCtst: 'Friends Plus 6 (HK2): Past Simple, Imperatives, Future & Real Conditions',
    ctstRef: 'Unit 5–8 · Friends Plus 6 TP.HCM',
    lessons: [
      {
        id: 'g6-anh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Thì Quá khứ đơn (Past Simple) & Câu mệnh lệnh (Imperatives)',
        titleCtst: 'Past Simple Tense & Positive/Negative Imperatives',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Quá khứ đơn (`S + V2/ed` hoặc `was/were`):** Diễn tả hành động đã xảy ra và chấm dứt hoàn toàn trong quá khứ. Dấu hiệu: `yesterday, last week/year, ... ago, in 2020`.',
          'Trong câu phủ định (`didn\'t + V0`) và câu hỏi (`Did + S + V0?`), động từ chính **trở về nguyên mẫu** (`Did you go...?`, không dùng `Did you went`).',
          '**Câu mệnh lệnh (Imperatives):** Bắt đầu trực tiếp bằng **`V0`** (khuyên/yêu cầu làm: *Save water!*) hoặc **`Don\'t + V0`** (cấm/ngăn cản: *Don\'t litter!*).',
        ],
        formulas: [
          {
            label: 'Quá khứ đơn (Past Simple)',
            latex: '$S + V_2/\\text{ed} \\quad|\\quad S + \\text{didn\'t} + V_0 \\quad|\\quad \\text{Did} + S + V_0?$',
            note: 'Với `to be`: `I/He/She/It + was`; `You/We/They + were`',
          },
          {
            label: 'Câu mệnh lệnh (Imperatives)',
            latex: '$V_0 + \\dots \\quad|\\quad \\text{Don\'t} + V_0 + \\dots$',
            note: 'Không có chủ ngữ đứng đầu câu',
          },
        ],
        problemTypes: [
          {
            id: 'g6-anh-c2-l1-d1',
            typeName: 'Dạng 1: Chia động từ Quá khứ đơn (có quy tắc & bất quy tắc)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định từ dấu hiệu quá khứ (`yesterday, last night, ago`).',
              'Nhớ các động từ bất quy tắc quen thuộc lớp 6: `go→went, see→saw, buy→bought, eat→ate, win→won, take→took, have→had`.',
            ],
            examplePromptMd: 'Chia động từ trong ngoặc: *Last Sunday, my family (visit) ____ the War Remnants Museum and (take) ____ many photos.*',
            exampleSolutionMd: 'Dấu hiệu `Last Sunday` → Quá khứ đơn: `visit` có quy tắc → **`visited`**; `take` bất quy tắc → **`took`**.',
            practiceItems: [
              {
                id: 'g6-anh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc (Quá khứ đơn): *Our class (win) ____ the school football match yesterday.*',
                hintMd: 'Động từ bất quy tắc cột 2 của `win`.',
                expectedAnswer: 'won',
                solutionMd: 'Quá khứ của `win` là **`won`**.',
              },
              {
                id: 'g6-anh-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc: *Did you (see) ____ the new cartoon on TV last night?*',
                hintMd: 'Đã có trợ động từ `Did` ở đầu câu hỏi!',
                expectedAnswer: 'see',
                solutionMd: 'Sau `Did + S` động từ giữ nguyên mẫu → **`see`**.',
              },
            ],
          },
          {
            id: 'g6-anh-c2-l1-d2',
            typeName: 'Dạng 2: Dùng Câu mệnh lệnh trong tình huống đời sống & thể thao',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc ngữ cảnh xem là hành động **nên làm** (`V0`) hay **không nên làm** (`Don\'t + V0`).',
              'Không thêm `-s, -ed, -ing` hay `to` vào động từ mệnh lệnh.',
            ],
            examplePromptMd: 'Hoàn thành câu mệnh lệnh: *It is raining outside. ____ (forget) to take your umbrella!*',
            exampleSolutionMd: 'Trời đang mưa → "Đừng quên mang ô" → **`Don\'t forget`**.',
            practiceItems: [
              {
                id: 'g6-anh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hoàn thành câu mệnh lệnh (2 từ): *The floor is wet. ____ (run) in the hallway!*',
                hintMd: 'Sàn ướt → cảnh báo "Đừng chạy!" (`Don\'t + V0`).',
                expectedAnswer: 'Don\'t run',
                solutionMd: 'Câu mệnh lệnh phủ định → **`Don\'t run`**.',
              },
              {
                id: 'g6-anh-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hoàn thành câu mệnh lệnh (1 từ): *____ (turn) off the tap while brushing your teeth to save water.*',
                hintMd: 'Hành động tích cực bảo vệ nước → dùng động từ nguyên mẫu viết hoa chữ cái đầu.',
                expectedAnswer: 'Turn',
                solutionMd: 'Câu mệnh lệnh khẳng định → **`Turn`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY TRỢ ĐỘNG TỪ DID',
          title: 'Thấy `Did` hoặc `didn\'t` là động từ chính "trở về số 0" ngay lập tức',
          standardTime: '30 giây',
          proTime: '5 giây',
          standardMd: 'Thấy `yesterday` trong câu hỏi nên chia vội *Did you went...?*.',
          proMd: 'Trong một câu Quá khứ đơn chỉ chia quá khứ **1 lần duy nhất**: đã có `Did/didn\'t` gánh quá khứ rồi thì động từ phía sau luôn là **`V0`**!',
          traps: [
            'Chia `didn\'t was` thay vì **`wasn\'t / weren\'t`** (với `to be` tuyệt đối không mượn trợ động từ `did`).',
          ],
        },
        quickChecks: [
          {
            id: 'g6-anh-c2-l1-q1',
            questionMd: 'Câu nào sau đây đúng ngữ pháp thì Quá khứ đơn?',
            options: [
              'She didn\'t buy any souvenirs last weekend.',
              'She didn\'t bought any souvenirs last weekend.',
              'She wasn\'t buy any souvenirs last weekend.',
              'Did she bought any souvenirs last weekend?',
            ],
            correctIdx: 0,
            explainMd: 'Sau `didn\'t` phải dùng động từ nguyên mẫu **`buy`**.',
          },
        ],
      },
      {
        id: 'g6-anh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Tương lai đơn (will / might) & Câu điều kiện loại 1 (First Conditional)',
        titleCtst: 'Future Simple (will), Possibility (might) & First Conditional',
        estimatedMinutes: 5,
        summaryBullets: [
          '**`will / won\'t + V0`:** Dự đoán chắc chắn hơn về tương lai (VD: *Robots will help us do housework*).',
          '**`might / might not + V0`:** Diễn tả khả năng có thể xảy ra trong tương lai nhưng **chưa chắc chắn** (khoảng 50%: *We might live on the Moon one day*).',
          '**Câu điều kiện loại 1:** Diễn tả sự việc có thật, có thể xảy ra ở hiện tại/tương lai: **`If + S + V(s/es) [HTĐ], S + will/won\'t + V0`**.',
        ],
        formulas: [
          {
            label: 'Tương lai & Khả năng',
            latex: '$S + \\text{will / won\'t / might} + V_0$',
            note: 'Sau `will / might` luôn là động từ nguyên mẫu `V0`',
          },
          {
            label: 'Câu điều kiện loại 1 (First Conditional)',
            latex: '$\\text{If} + S + V_{\\text{HTĐ}}, \\; S + \\text{will / won\'t} + V_0$',
            note: 'KHÔNG dùng `will` ngay trong mệnh đề `If`!',
          },
        ],
        problemTypes: [
          {
            id: 'g6-anh-c2-l2-d1',
            typeName: 'Dạng 1: Sử dụng `will / won\'t` và `might` cho dự đoán tương lai',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chú ý từ khóa không chắc chắn (`maybe, perhaps, I\'m not sure`) → ưu tiên **`might`**.',
              'Giữ nguyên mẫu động từ (`V0`) ngay sau `will, won\'t, might, might not`.',
            ],
            examplePromptMd: 'Chọn từ đúng: *I\'m not sure, so we ____ visit Da Lat next summer.* (A. might  B. did  C. are  D. were)',
            exampleSolutionMd: 'Cụm **`I\'m not sure`** (không chắc chắn) + `visit` ($V_0$) → dùng **`might`** → Chọn **A**.',
            practiceItems: [
              {
                id: 'g6-anh-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *In the future, smart robots ____ help doctors take care of patients.* (A. will  B. does  C. did  D. were)',
                hintMd: 'Dự đoán tương lai (`In the future`) + động từ nguyên mẫu `help`.',
                expectedAnswer: 'A',
                solutionMd: 'Tương lai đơn **`will + V0`** → Chọn **A**.',
              },
              {
                id: 'g6-anh-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *Take a raincoat! I\'m not sure, but it ____ rain this afternoon.* (A. might  B. was  C. does  D. has)',
                hintMd: 'Khả năng chưa chắc chắn (`I\'m not sure`) + `rain` ($V_0$).',
                expectedAnswer: 'A',
                solutionMd: 'Dùng **`might`** diễn tả khả năng chưa chắc chắn → Chọn **A**.',
              },
            ],
          },
          {
            id: 'g6-anh-c2-l2-d2',
            typeName: 'Dạng 2: Chia động từ & Ghép câu Điều kiện loại 1 (Chủ đề Môi trường 3Rs)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định đâu là **mệnh đề `If`** (luôn chia Hiện tại đơn!) và đâu là **mệnh đề chính** (chia `will/won\'t + V0`).',
              'Nếu `If` đứng giữa câu thì **không cần dấu phẩy** ngăn cách hai vế.',
            ],
            examplePromptMd: 'Chia động từ trong ngoặc: *If we (plant) ____ more trees, the air (be) ____ fresher.*',
            exampleSolutionMd: 'Vế `If`: HTĐ (`plant`); vế chính: Tương lai đơn (`will be`) → **`plant` / `will be`**.',
            practiceItems: [
              {
                id: 'g6-anh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc: *If Minh (recycle) ____ plastic bottles, he will help protect the environment.*',
                hintMd: 'Mệnh đề `If` chia Hiện tại đơn với chủ ngữ ngôi 3 số ít `Minh`.',
                expectedAnswer: 'recycles',
                solutionMd: 'Chủ ngữ `Minh` (số ít) ở Hiện tại đơn → **`recycles`**.',
              },
              {
                id: 'g6-anh-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *We (save) ____ a lot of electricity if we turn off unused lights.*',
                hintMd: 'Vế `We ____` là mệnh đề chính (không chứa `if`), nên chia `will + V0`.',
                expectedAnswer: 'will save',
                solutionMd: 'Mệnh đề chính câu điều kiện loại 1 → **`will save`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC "IF GHÉT WILL"',
          title: 'Tuyệt đối không đặt `will` ở cùng vế với `If`!',
          standardTime: '45 giây',
          proTime: '10 giây',
          standardMd: 'Dịch tiếng Việt "Nếu trời SẼ mưa" rồi chia nhầm *If it will rain...*.',
          proMd: 'Nhớ câu thần chú: **"`If` đi với Hiện tại, vế còn lại đi với `will`"** — dù `If` đứng đầu câu hay giữa câu vẫn luôn giữ đúng nguyên tắc này!',
          traps: [
            'Quên thêm `-s/-es` ở mệnh đề `If` khi chủ ngữ là `he / she / it` (*If it rains*, không phải *If it rain*).',
          ],
        },
        quickChecks: [
          {
            id: 'g6-anh-c2-l2-q1',
            questionMd: 'Chọn cặp động từ đúng cho câu: *If it ____ tomorrow, we ____ the picnic.*',
            options: ['rains / will cancel', 'will rain / cancel', 'rained / will cancel', 'rains / cancel will'],
            correctIdx: 0,
            explainMd: 'Mệnh đề `If` chia Hiện tại đơn (`rains`), mệnh đề chính chia `will + V0` (`will cancel`).',
          },
        ],
      },
    ],
  },
]
