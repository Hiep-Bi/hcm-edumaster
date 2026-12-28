import type { CurriculumChapter } from '@/types/curriculum'

export const G8_ANH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g8-anh-c1',
    grade: 8,
    semester: 1,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 1,
    titleKntt: 'Unit 1–6 (HK1): Verbs of Liking (+ V-ing/to-V) · Comparative Adverbs · Simple & Compound Sentences',
    titleCtst: 'Friends Plus 8 (HK1): Leisure Verbs, Adverbs & Sentence Structures',
    ctstRef: 'Unit 1–4 · Friends Plus 8 TP.HCM',
    lessons: [
      {
        id: 'g8-anh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Verbs of Liking/Disliking (+ V-ing / to-V) & So sánh hơn của Trạng từ (Comparative Adverbs)',
        titleCtst: 'Verbs of Liking & Comparative Forms of Adverbs',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Nhóm CHỈ đi với `V-ing`:** `detest, fancy, dislike, enjoy, adore` và cụm **`be fond of / be keen on / be interested in / be crazy about + V-ing`**.',
          '**Nhóm đi được CẢ `V-ing` lẫn `to-V`:** `like, love, hate, prefer` (VD: *I love cycling / to cycle*).',
          '**So sánh hơn Trạng từ:** Trạng từ ngắn 1 âm tiết thêm **`-er`** (`faster, harder, earlier, later`); trạng từ đuôi **`-ly`** thêm **`more`** (`more carefully, more fluently`); bất quy tắc: **`well → better`, `badly → worse`, `far → farther/further`**.',
        ],
        formulas: [
          {
            label: 'Nhóm chỉ + V-ing vs Cả 2 dạng',
            latex: '$\\text{fancy / detest / enjoy / fond of} + V\\text{-ing} \\quad|\\quad \\text{like / love / hate / prefer} + V\\text{-ing / to-}V$',
            note: 'Sau mọi giới từ (`of, on, in, about`) luôn là `V-ing`!',
          },
          {
            label: 'So sánh hơn Trạng từ',
            latex: '$V_{\\text{thường}} + \\text{adv-er / more adv} + \\text{than}$',
            note: 'Chú ý: `early → earlier` (ngoại lệ dù có đuôi `-ly`, KHÔNG viết `more early`!)',
          },
        ],
        problemTypes: [
          {
            id: 'g8-anh-c1-l1-d1',
            typeName: 'Dạng 1: Chia động từ sau Verbs of Liking & Cụm tính từ sở thích',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem trước chỗ trống là động từ nhóm chỉ `V-ing` (`detest, fancy, enjoy`) hay có giới từ (`fond of, keen on, into`).',
              'Đổi động từ trong ngoặc sang `V-ing` chuẩn chính tả.',
            ],
            examplePromptMd: 'Chia động từ: *Teenagers nowadays are very keen on (make) ____ DIY crafts and (hang) ____ out with friends.*',
            exampleSolutionMd: 'Sau giới từ **`on`** trong `keen on` luôn dùng `V-ing` → **`making`** và **`hanging`**.',
            practiceItems: [
              {
                id: 'g8-anh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc: *My cousin detests (do) ____ housework on Sunday mornings.*',
                hintMd: '`detest` (cực ghét) chỉ đi với `V-ing`.',
                expectedAnswer: 'doing',
                solutionMd: '`detest + V-ing` → **`doing`**.',
              },
              {
                id: 'g8-anh-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Điền 1 giới từ thích hợp: *Lan is really fond ____ folding origami paper in her leisure time.*',
                hintMd: 'Cụm tính từ "yêu thích": `be fond + ? + V-ing`.',
                expectedAnswer: 'of',
                solutionMd: '`be fond of + V-ing` → **`of`**.',
              },
            ],
          },
          {
            id: 'g8-anh-c1-l1-d2',
            typeName: 'Dạng 2: Thành lập & Sử dụng So sánh hơn của Trạng từ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt câu dùng `to be` (cần **Tính từ**) với câu dùng động từ thường (`drives, speaks, works` → cần **Trạng từ**).',
              'Đổi tính từ sang trạng từ (`careful → carefully`) rồi chia so sánh hơn (`more carefully`), chú ý 3 bẫy: `fast → faster`, `hard → harder`, `early → earlier`, `well → better`.',
            ],
            examplePromptMd: 'Chia dạng so sánh hơn của trạng từ: *Farmers in the Mekong Delta get up (early) ____ than city dwellers.*',
            exampleSolutionMd: '`early` vừa là tính từ vừa là trạng từ, đổi `y → ier` → **`earlier`**.',
            practiceItems: [
              {
                id: 'g8-anh-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết dạng so sánh hơn của trạng từ trong ngoặc: *Minh speaks English (fluently) ____ than he did last year.*',
                hintMd: 'Trạng từ đuôi `-ly` dài → thêm `more` phía trước.',
                expectedAnswer: 'more fluently',
                solutionMd: '`fluently` → **`more fluently`**.',
              },
              {
                id: 'g8-anh-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết dạng so sánh hơn của trạng từ trong ngoặc: *Our team played much (well) ____ in the second half.*',
                hintMd: 'So sánh hơn bất quy tắc của `well`.',
                expectedAnswer: 'better',
                solutionMd: '`well` → **`better`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY TRẠNG TỪ HARD / FAST',
          title: 'KHÔNG thêm `-ly` vào `fast`, `hard`, `late`, `early`!',
          standardTime: '45 giây',
          proTime: '10 giây',
          standardMd: 'Thấy động từ `run` hoặc `study` liền viết nhầm *more fastly* hay *more hardly*.',
          proMd: 'Thuộc bộ 4 trạng từ đặc biệt: `fast → faster`, `hard → harder`, `late → later`, `early → earlier` (`hardly` nghĩa là "hầu như không", hoàn toàn khác `hard`!).',
          traps: [
            'Viết *more better* hoặc *more earlier* (dư chữ `more`).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-anh-c1-l1-q1',
            questionMd: 'Chọn đáp án đúng: *She drives ____ than her brother, so she has never had an accident.*',
            options: ['more carefully', 'more careful', 'carefuller', 'carefully'],
            correctIdx: 0,
            explainMd: 'Bổ nghĩa cho động từ thường `drives` cần trạng từ so sánh hơn → **`more carefully`**.',
          },
        ],
      },
      {
        id: 'g8-anh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Câu đơn & Câu ghép (Simple & Compound Sentences) · Mạo từ (a, an, the, Ø)',
        titleCtst: 'Simple vs Compound Sentences (Conjunctions) & Articles',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Câu ghép (Compound Sentence):** Ghép 2 mệnh đề độc lập bằng **liên từ kết hợp FANBOYS** (`for, and, nor, but, or, yet, so` — có dấu phẩy phía trước) hoặc **trạng từ liên kết** (`; however,`, `; therefore,`, `; otherwise,`).',
          'Phân biệt nghĩa 4 từ nối hay ra nhất: **`so / therefore`** (do đó — kết quả), **`but / however`** (tuy nhiên — tương phản), **`otherwise`** (nếu không thì — cảnh báo hậu quả), **`for`** (bởi vì).',
          '**Mạo từ Ø (Zero article):** Không dùng `a/an/the` trước danh từ số nhiều nói chung, bữa ăn (`have breakfast`), môn học (`Maths`), tên đường/quốc gia (`Vietnam`), phương tiện đi với `by` (`by bus`).',
        ],
        formulas: [
          {
            label: 'Hai kiểu dấu câu Câu ghép',
            latex: '$\\text{MĐ1, } \\mathbf{and/but/so/or} \\text{ MĐ2} \\quad|\\quad \\text{MĐ1; } \\mathbf{however/therefore/otherwise,} \\text{ MĐ2}$',
            note: '`otherwise` = "nếu không thì" (VD: *Hurry up; otherwise, we\'ll miss the bus.*)',
          },
        ],
        problemTypes: [
          {
            id: 'g8-anh-c1-l2-d1',
            typeName: 'Dạng 1: Nối câu ghép với `and, but, so, or, however, therefore, otherwise`',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định quan hệ logic giữa 2 vế (bổ sung, tương phản, nguyên nhân–kết quả, điều kiện ngược).',
              'Kiểm tra dấu câu: chỉ có `,` chọn nhóm `FANBOYS` (`but, so, or`); có `; ____,` chọn nhóm trạng từ liên kết (`however, therefore, otherwise`).',
            ],
            examplePromptMd: 'Chọn từ nối đúng: *You must review your lessons carefully; ____, you may fail the final test.* (A. therefore  B. however  C. otherwise  D. so)',
            exampleSolutionMd: 'Vế 2 là hậu quả xấu nếu không làm vế 1 ("nếu không thì") + khung `; ____,` → Chọn **C. otherwise**.',
            practiceItems: [
              {
                id: 'g8-anh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *The exam was difficult, ____ most students in our class passed it.* (A. so  B. but  C. or  D. for)',
                hintMd: 'Hai vế tương phản ("đề khó — nhưng hầu hết học sinh đều đậu") và chỉ có dấu `,`.',
                expectedAnswer: 'B',
                solutionMd: 'Quan hệ tương phản sau dấu phẩy → **`but`** → Chọn **B**.',
              },
              {
                id: 'g8-anh-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền 1 trạng từ liên kết (`however`, `therefore`, hoặc `otherwise`): *She practiced speaking English every day; ____, her pronunciation improved rapidly.*',
                hintMd: 'Vế 2 là kết quả tích cực của vế 1 ("vì vậy / do đó").',
                expectedAnswer: 'therefore',
                solutionMd: 'Quan hệ nhân quả trong khung `; ____,` → **`therefore`**.',
              },
            ],
          },
          {
            id: 'g8-anh-c1-l2-d2',
            typeName: 'Dạng 2: Sử dụng đúng Mạo từ `a / an / the / Ø`',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng `a/an` theo **âm đầu** (`an hour`, `a university`), dùng `the` với vật duy nhất, so sánh nhất, nhạc cụ (`play the piano`).',
              'Dùng **Ø (không mạo từ)** với môn thể thao (`play football`), bữa ăn (`eat lunch`), phương tiện (`by train`), danh từ chung chung.',
            ],
            examplePromptMd: 'Điền `a, an, the` hoặc `Ø`: *Nam plays ____ guitar very well, and he usually goes to ____ school by ____ bus.*',
            exampleSolutionMd: 'Nhạc cụ dùng `the` (`play the guitar`); `go to school` và `by bus` không dùng mạo từ → **`the` / `Ø` / `Ø`**.',
            practiceItems: [
              {
                id: 'g8-anh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *It took us ____ hour to reach the museum by ____ underground.* (A. a / the  B. an / Ø  C. an / the  D. a / Ø)',
                hintMd: '`hour` có chữ `h` câm (âm nguyên âm `/aʊ/`) → `an`; `by + phương tiện` dùng `Ø`.',
                expectedAnswer: 'B',
                solutionMd: '`an hour` + `by Ø underground` → Chọn **B**.',
              },
              {
                id: 'g8-anh-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *My sister wants to study at ____ university in Ho Chi Minh City.* (A. an  B. a  C. the  D. Ø)',
                hintMd: '`university` bắt đầu bằng âm phụ âm `/j/` (`/ˌjuːnɪˈvɜːrsəti/`).',
                expectedAnswer: 'B',
                solutionMd: 'Bắt đầu bằng âm `/j/` nên dùng **`a university`** → Chọn **B**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY ÂM ĐẦU A / AN',
          title: 'Cặp ngược cực hay bẫy: `an hour / an honest boy` vs `a university / a uniform`',
          standardTime: '30 giây',
          proTime: '5 giây',
          standardMd: 'Thấy chữ `u` trong *university* là chọn vội `an`.',
          proMd: 'Xét **phiên âm** chứ không xét chữ cái: `u` đọc `/juː/` (`university, uniform, useful`) → dùng **`a`**; `h` câm (`hour, honest, honor`) → dùng **`an`**!',
          traps: [
            'Nhầm `play the football` (sai! Thể thao KHÔNG dùng `the`, chỉ **nhạc cụ** mới dùng `play the piano/guitar`).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-anh-c1-l2-q1',
            questionMd: 'Từ nối nào điền đúng vào khung dấu câu: *Study hard; ____, you won\'t get a good score.*? ',
            options: ['otherwise', 'but', 'and', 'so'],
            correctIdx: 0,
            explainMd: 'Khung `; ____,` với nghĩa "nếu không thì" chỉ đi với **`otherwise`**.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 2 ====================
  {
    id: 'g8-anh-c2',
    grade: 8,
    semester: 2,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 2,
    titleKntt: 'Unit 7–12 (HK2): Past Continuous · Reported Speech (Statements) · Prepositions of Time/Place',
    titleCtst: 'Friends Plus 8 (HK2): Past Continuous, Reported Statements & Prepositions',
    ctstRef: 'Unit 5–8 · Friends Plus 8 TP.HCM',
    lessons: [
      {
        id: 'g8-anh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Thì Quá khứ tiếp diễn (Past Continuous) & Mệnh đề trạng ngữ chỉ thời gian',
        titleCtst: 'Past Continuous (when/while) & Adverbial Clauses of Time',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Quá khứ tiếp diễn (`S + was/were + V-ing`):** Diễn tả hành động đang diễn ra tại **một thời điểm xác định trong quá khứ** (`at 8 p.m. yesterday`, `at this time last week`).',
          '**Kết hợp `when / while`:** Hành động **đang kéo dài** chia Quá khứ tiếp diễn (`was/were + V-ing`), hành động **bất ngờ cắt ngang** chia Quá khứ đơn (`V2/ed`). Hai hành động song song cùng lúc dùng `while` + cả 2 vế QKTD.',
          '**Mệnh đề trạng ngữ thời gian tương lai:** Sau **`when, while, before, after, until, as soon as`** chia **Hiện tại đơn** (KHÔNG dùng `will`!), vế chính chia `will + V0`.',
        ],
        formulas: [
          {
            label: 'Cắt ngang trong quá khứ',
            latex: '$\\text{While } S + \\text{was/were } V\\text{-ing}, \\; S + V_2/\\text{ed} \\quad|\\quad \\text{When } S + V_2/\\text{ed}, \\; S + \\text{was/were } V\\text{-ing}$',
            note: 'Hành động dài → `was/were + V-ing`; hành động ngắn cắt ngang → `V2/ed`',
          },
        ],
        problemTypes: [
          {
            id: 'g8-anh-c2-l1-d1',
            typeName: 'Dạng 1: Chia động từ Quá khứ tiếp diễn & Quá khứ đơn với `when / while`',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định có mốc giờ cụ thể trong quá khứ (`at 9 o\'clock last night`) hay có hai hành động dài–ngắn.',
              'Chia `was` cho `I/he/she/it`, `were` cho `you/we/they`.',
            ],
            examplePromptMd: 'Chia động từ: *At 7 p.m. yesterday, the residents (prepare) ____ for the storm.*',
            exampleSolutionMd: 'Có mốc giờ cụ thể trong quá khứ **`At 7 p.m. yesterday`** + chủ ngữ số nhiều `the residents` → **`were preparing`**.',
            practiceItems: [
              {
                id: 'g8-anh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc: *When the earthquake (hit) ____ the town, people were sleeping peacefully.*',
                hintMd: 'Hành động bất ngờ cắt ngang sau `When` chia Quá khứ đơn (`hit` là động từ bất quy tắc đặc biệt!).',
                expectedAnswer: 'hit',
                solutionMd: 'Quá khứ đơn của `hit` vẫn là **`hit`** (`hit – hit – hit`).',
              },
              {
                id: 'g8-anh-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *My mother (cook) ____ dinner while my father was watering the plants.*',
                hintMd: 'Hai hành động diễn ra song song cùng lúc trong quá khứ (`while`).',
                expectedAnswer: 'was cooking',
                solutionMd: 'Hai hành động song song → cả hai vế chia Quá khứ tiếp diễn → **`was cooking`**.',
              },
            ],
          },
          {
            id: 'g8-anh-c2-l1-d2',
            typeName: 'Dạng 2: Mệnh đề thời gian tương lai (`before, after, as soon as, until`)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tìm liên từ thời gian (`before, after, when, until, as soon as`).',
              'Mệnh đề chứa liên từ chia **Hiện tại đơn**; mệnh đề chính chia **Tương lai đơn (`will + V0`)**.',
            ],
            examplePromptMd: 'Chia động từ: *I will call you as soon as I (arrive) ____ at Tan Son Nhat Airport.*',
            exampleSolutionMd: 'Sau `as soon as` chia Hiện tại đơn (không dùng `will`) → **`arrive`**.',
            practiceItems: [
              {
                id: 'g8-anh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc: *Don\'t leave the room until the teacher (finish) ____ speaking.*',
                hintMd: 'Sau `until` chia Hiện tại đơn với chủ ngữ ngôi 3 số ít `the teacher`.',
                expectedAnswer: 'finishes',
                solutionMd: 'Hiện tại đơn ngôi 3 số ít → **`finishes`**.',
              },
              {
                id: 'g8-anh-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *Before we ____ to the supermarket, we will make a shopping list.* (A. go  B. will go  C. went  D. going)',
                hintMd: 'Sau `Before` trong câu có vế chính `will make` → chia Hiện tại đơn.',
                expectedAnswer: 'A',
                solutionMd: 'Mệnh đề thời gian không dùng `will`, chia HTĐ **`go`** → Chọn **A**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC THỜI GIAN TƯƠNG LAI',
          title: 'Sau `when, before, after, until, as soon as` KHÔNG bao giờ dùng `will`!',
          standardTime: '40 giây',
          proTime: '8 giây',
          standardMd: 'Thấy vế chính có `will` nên chia luôn `will` ở vế `as soon as / before`.',
          proMd: 'Giống hệt `If`, mọi mệnh đề trạng ngữ thời gian hướng tới tương lai đều chia **Hiện tại đơn** (`as soon as he arrives`, `until it stops raining`)!',
          traps: [
            'Nhầm `at 8 p.m. yesterday` (chia Quá khứ tiếp diễn) với `yesterday` đứng một mình (chia Quá khứ đơn).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-anh-c2-l1-q1',
            questionMd: 'Chọn cặp động từ đúng: *While I ____ to school, I ____ an old friend.*',
            options: ['was walking / met', 'walked / was meeting', 'was walking / was meeting', 'walk / met'],
            correctIdx: 0,
            explainMd: 'Hành động đang đi bộ (`was walking`) bị hành động gặp bạn (`met`) cắt ngang.',
          },
        ],
      },
      {
        id: 'g8-anh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Câu tường thuật Trần thuật (Reported Speech: Statements) & Giới từ thời gian/nơi chốn',
        titleCtst: 'Reported Statements & Prepositions of Time and Place',
        estimatedMinutes: 5,
        summaryBullets: [
          '**3 bước chuyển Câu tường thuật (Statements):** **(1) Lùi 1 thì** (`HTĐ → QKĐ`, `HTTD → QKTD`, `will → would`, `can → could`); **(2) Đổi đại từ/sở hữu** theo người nói & người nghe (`I → he/she`, `my → his/her`); **(3) Đổi trạng từ thời gian/nơi chốn** (`now → then`, `today → that day`, `tomorrow → the next day`, `here → there`).',
          'Phân biệt **`said (that)`** (không có tân ngữ người nghe) vs **`told + O + (that)`** (bắt buộc có tân ngữ người nghe, VD: *He told me that...*).',
          '**Giới từ thời gian nâng cao lớp 8:** **`by + mốc thời gian`** (trước/muộn nhất là lúc đó), **`for + khoảng thời gian`** (trong suốt), **`in + khoảng thời gian tương lai`** (`in 10 years` = 10 năm nữa).',
        ],
        formulas: [
          {
            label: 'Bảng lùi thì Câu tường thuật',
            latex: '$\\text{am/is/are} \\to \\text{was/were} \\;|\\; V_0/V_s \\to V_2/\\text{ed} \\;|\\; \\text{will/can} \\to \\text{would/could}$',
            note: 'Trạng từ: `now → then`, `this → that`, `tomorrow → the following day`',
          },
        ],
        problemTypes: [
          {
            id: 'g8-anh-c2-l2-d1',
            typeName: 'Dạng 1: Chuyển câu trực tiếp sang Câu tường thuật (Statements)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng khung `S + said (that) / told + O + (that)` và bỏ dấu ngoặc kép.',
              'Thực hiện đủ 3 phép đổi: **Đại từ → Lùi thì → Trạng từ**.',
            ],
            examplePromptMd: 'Chuyển sang câu gián tiếp: *Minh said, "I am working on a science project now."*\n→ *Minh said that __________________________________.*',
            exampleSolutionMd: 'Đổi `I → he`, lùi `am working → was working`, đổi `now → then`.\n→ **`Minh said that he was working on a science project then.`**',
            practiceItems: [
              {
                id: 'g8-anh-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Điền 2 từ còn thiếu để hoàn thành câu tường thuật:\n*Gốc:* Lan said to me, "I will buy a new robot tomorrow."\n*Gián tiếp:* Lan told me that she ____ a new robot the next day.',
                hintMd: 'Lùi thì `will buy` → `?`.',
                expectedAnswer: 'would buy',
                solutionMd: '`will` lùi thành `would` → **`would buy`**.',
              },
              {
                id: 'g8-anh-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Điền 2 từ còn thiếu để hoàn thành câu tường thuật:\n*Gốc:* Tom said, "My father works in a tech company here."\n*Gián tiếp:* Tom said that ____ father worked in a tech company ____.',
                hintMd: 'Ô 1 đổi `My` (của Tom), ô 2 đổi `here` (viết 2 từ cách nhau bằng dấu phẩy hoặc khoảng trắng — hãy viết `his, there`).',
                expectedAnswer: 'his, there',
                solutionMd: '`My → his` và `here → there` → **`his, there`**.',
              },
            ],
          },
          {
            id: 'g8-anh-c2-l2-d2',
            typeName: 'Dạng 2: Giới từ thời gian (`in, on, at, for, by`) & Vị trí (`opposite, in front of`)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhớ tam giác giới từ thời gian: **`at`** (giờ chính xác, `at night, at noon`), **`on`** (ngày/thứ/ngày lễ có `Day`), **`in`** (tháng/mùa/năm/buổi trong ngày/tương lai `in 5 minutes`).',
              'Phân biệt **`by`** (chậm nhất trước mốc giờ: *by 5 p.m.*) với **`for`** (khoảng thời gian kéo dài: *for 2 hours*).',
            ],
            examplePromptMd: 'Điền giới từ (`by`, `for`, `at`): *We have to submit our science report ____ Friday afternoon.*',
            exampleSolutionMd: 'Hạn chót muộn nhất vào chiều thứ Sáu → **`by`** (hoặc `on` nếu chỉ đúng ngày nộp).',
            practiceItems: [
              {
                id: 'g8-anh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điền 1 giới từ thích hợp (`in`, `on`, `at`, `for`): *The online meeting will start ____ 8:30 a.m. tomorrow.*',
                hintMd: 'Trước giờ cụ thể dùng giới từ nào?',
                expectedAnswer: 'at',
                solutionMd: 'Trước giờ chính xác dùng **`at`** (`at 8:30 a.m.`).',
              },
              {
                id: 'g8-anh-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điền 1 giới từ thích hợp (`in`, `on`, `by`, `for`): *Scientists think humans will live on Mars ____ 50 years.*',
                hintMd: 'Chỉ khoảng thời gian kể từ hiện tại đến tương lai ("trong vòng 50 năm nữa").',
                expectedAnswer: 'in',
                solutionMd: '`in + khoảng thời gian` = ... nữa trong tương lai → **`in`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHECKLIST 3 ĐỔI TƯỜNG THUẬT',
          title: 'Kiểm tra đủ bộ 3 "Đại – Thì – Trạng" trong 10 giây',
          standardTime: '1 phút',
          proTime: '15 giây',
          standardMd: 'Lùi thì xong quên đổi `now → then` hoặc dùng nhầm *He told that...* (thiếu tân ngữ).',
          proMd: 'Đếm 3 ngón tay: **(1) Đổi Đại từ/Sở hữu?** **(2) Lùi 1 thì?** **(3) Đổi Trạng từ (`today/tomorrow/now/here/this`)?** Và nhớ **`told + NGƯỜI`** ≠ **`said + (to người)`**!',
          traps: [
            'Viết *He said me that...* (SAI — phải là **`He told me that...`** hoặc **`He said to me that...`**).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-anh-c2-l2-q1',
            questionMd: 'Chuyển câu *"I can speak three languages," Anna said.* sang câu tường thuật:',
            options: [
              'Anna said that she could speak three languages.',
              'Anna told that she could speak three languages.',
              'Anna said that I could speak three languages.',
              'Anna said that she can speak three languages.',
            ],
            correctIdx: 0,
            explainMd: 'Dùng `said that` (không có tân ngữ), đổi `I → she`, lùi `can → could`.',
          },
        ],
      },
    ],
  },
]
