import type { CurriculumChapter } from '@/types/curriculum'

export const G12_ANH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g12-anh-c1',
    grade: 12,
    semester: 1,
    subjectCode: 'TIENG_ANH_THPT',
    chapterNumber: 1,
    titleKntt: 'Unit 1–5 (HK1): Past Tenses · Articles · Sentential Relative `, which` · Inversion & TN THPT 2027 Cloze/Arrangement',
    titleCtst: 'Friends Global 12 (HK1): Advanced Grammar & New TN THPT 2027 Exam Formats',
    ctstRef: 'Unit 1–4 · Friends Global 12 & Đề minh họa TN THPT 2027',
    lessons: [
      {
        id: 'g12-anh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Quá khứ tiếp diễn/đơn · Mạo từ · MĐQH thay cả mệnh đề (`, which`) & Đảo ngữ (Inversion)',
        titleCtst: 'Past Tenses, Articles, Sentential Relative Clauses & Inversion',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Mệnh đề quan hệ thay thế cả mệnh đề trước (`, which`):** Đứng sau **dấu phẩy** và dùng duy nhất **`which`** (CẤM dùng `that` hay `what`!), động từ đi sau **`which` luôn chia SỐ ÍT** (*More young people are cycling to work, **which helps** reduce carbon emissions.*).',
          '**Đảo ngữ nâng cao (Inversion):** Khi đưa trạng từ phủ định/hạn chế lên đầu câu, bắt buộc **đảo trợ động từ lên trước chủ ngữ**: **`Not only + Aux + S + V, but S also...`**, **`Hardly / Scarcely + had + S + V3 + when + S + V2`**, **`No sooner + had + S + V3 + than + S + V2`**, **`Never / Rarely / Seldom / Little + Aux + S + V`**.',
          '**Mạo từ nâng cao & Quá khứ:** Phân biệt `the` trước danh từ địa lí (dãy núi, sông, đại dương: *the Mekong River, the Alps*) vs `Ø` (hồ đơn, ngọn núi đơn, quốc gia không có số nhiều: *Mount Fansipan, Vietnam*); kết hợp Past Continuous cắt ngang Past Simple.',
        ],
        formulas: [
          {
            label: 'Mệnh đề quan hệ thay cả câu',
            latex: '$S_1 + V_1, \\; \\mathbf{which} + V_{\\text{số ít}}$',
            note: 'Nghĩa là "điều mà..." — động từ theo sau luôn chia ở ngôi 3 số ít!',
          },
          {
            label: 'Cặp đảo ngữ vừa mới... thì đã...',
            latex: '$\\mathbf{No\\ sooner} + \\text{had } S\\ V_3 + \\mathbf{than} + S\\ V_2 \\quad|\\quad \\mathbf{Hardly} + \\text{had } S\\ V_3 + \\mathbf{when} + S\\ V_2$',
            note: 'Nhớ cặp đôi: `No sooner ... THAN` và `Hardly / Scarcely ... WHEN`',
          },
        ],
        problemTypes: [
          {
            id: 'g12-anh-c1-l1-d1',
            typeName: 'Dạng 1: Mệnh đề quan hệ `, which` & Mạo từ nâng cao',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nếu thấy dấu phẩy và phần sau nhận xét/nêu kết quả của **cả sự việc phía trước** → chọn ngay **`, which`** và chia động từ số ít.',
              'Mạo từ địa danh: sông/biển/dãy núi/quốc gia có `United/Republic/số nhiều` dùng **`the`**; thành phố/quốc gia đơn/ngọn núi đơn dùng **`Ø`**.',
            ],
            examplePromptMd: 'Chọn đáp án đúng: *She won a full scholarship to a top university, ____ made her parents extremely proud.* (A. that  B. what  C. which  D. who)',
            exampleSolutionMd: 'Thay thế cả mệnh đề phía trước sau dấu phẩy → Chọn **C. which**.',
            practiceItems: [
              {
                id: 'g12-anh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *The city upgraded its electric bus network, which ____ air quality significantly.* (A. improve  B. improves  C. are improving  D. have improved)',
                hintMd: '`, which` thay cho cả mệnh đề trước luôn đi với động từ chia **số ít**.',
                expectedAnswer: 'B',
                solutionMd: 'Động từ chia số ít → **`improves`** → Chọn **B**.',
              },
              {
                id: 'g12-anh-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *____ Mekong River flows through ____ Vietnam before emptying into the East Sea.* (A. The / Ø  B. Ø / the  C. The / the  D. A / Ø)',
                hintMd: 'Tên sông dùng `the`, tên quốc gia đơn (`Vietnam`) không dùng mạo từ (`Ø`).',
                expectedAnswer: 'A',
                solutionMd: '`The Mekong River` + `Ø Vietnam` → Chọn **A**.',
              },
            ],
          },
          {
            id: 'g12-anh-c1-l1-d2',
            typeName: 'Dạng 2: Đảo ngữ (Inversion) với `Not only`, `No sooner`, `Hardly`, `Only after`',
            level: 'NANG_CAO',
            methodSteps: [
              'Xác định từ đảo ngữ đầu câu (`Not only, Never, Seldom, Hardly, No sooner, Only by/after`).',
              'Đảo trợ động từ lên trước chủ ngữ (`did/does/had/can/is + S + V`); với `Only after / Only when + MĐ phụ`, **đảo ngữ ở MỆNH ĐỀ CHÍNH phía sau**!',
            ],
            examplePromptMd: 'Chọn đáp án đúng: *Not only ____ fluently, but she also writes outstanding academic essays.* (A. she speaks English  B. does she speak English  C. speaks she English  D. she does speak English)',
            exampleSolutionMd: 'Đảo trợ động từ Hiện tại đơn `does` lên trước chủ ngữ `she` + `V0` → Chọn **B. does she speak English**.',
            practiceItems: [
              {
                id: 'g12-anh-c1-l1-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *No sooner ____ the stadium than it began to pour with rain.* (A. had we left  B. we had left  C. did we left  D. we left)',
                hintMd: 'Cấu trúc `No sooner + had + S + V3 + than + S + V2`.',
                expectedAnswer: 'A',
                solutionMd: 'Đảo `had` lên trước `we` → **`had we left`** → Chọn **A**.',
              },
              {
                id: 'g12-anh-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Điền 1 từ còn thiếu cho cặp đảo ngữ chuẩn:\n*Hardly had the plane taken off ____ the captain announced turbulence.*',
                hintMd: 'Cặp cố định `Hardly ... ?` (phân biệt với `No sooner ... than`).',
                expectedAnswer: 'when',
                solutionMd: '`Hardly + had + S + V3 + when + S + V2` → **`when`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MẸO ĐẢO NGỮ ONLY AFTER',
          title: 'Với `Only after / Only when`, KHÔNG đảo ở vế ngay sau nó — hãy đảo ở vế CHÍNH!',
          standardTime: '1 phút',
          proTime: '12 giây',
          standardMd: 'Thấy `Only after` đầu câu liền đảo ngay vế 1 (*Only after did he graduate...* — SAI!).',
          proMd: 'Ghim mẫu chuẩn: *Only after **he graduated** (giữ nguyên) **did he realize** (đảo ở đây!) the value of soft skills.*',
          traps: [
            'Trộn cặp `No sooner ... when` hoặc `Hardly ... than` (SAI cặp chuẩn!).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-anh-c1-l1-q1',
            questionMd: 'Câu đảo ngữ nào sau đây ĐÚNG ngữ pháp?',
            options: [
              'Rarely have I seen such an inspiring documentary.',
              'Rarely I have seen such an inspiring documentary.',
              'Rarely have I saw such an inspiring documentary.',
              'Rarely did I seen such an inspiring documentary.',
            ],
            correctIdx: 0,
            explainMd: 'Đảo trợ động từ `have` lên trước chủ ngữ `I` + giữ nguyên quá khứ phân từ `seen`.',
          },
        ],
      },
      {
        id: 'g12-anh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Chiến thuật TN THPT 2027: Điền khuyết Quảng cáo/Tờ rơi (Cloze) & Sắp xếp Đoạn văn (Arrangement)',
        titleCtst: 'TN THPT 2027 Format: Leaflet/Announcement Cloze & Conversation/Paragraph Arrangement',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Cấu trúc đề TN THPT 2027 (40 câu · 50 phút):** Loại bỏ hoàn toàn câu phát âm/trọng âm rời rạc; thay bằng **2 bài Cloze Quảng cáo & Tờ rơi (12 câu)**, **5 câu Sắp xếp Hội thoại / Thư / Đoạn văn**, **1 bài Cloze Cấu trúc 5 câu** và **2 bài Đọc hiểu (8 câu + 10 câu)**.',
          '**Chiến thuật Leaflet/Announcement Cloze:** Tập trung 6 điểm ngữ pháp–từ vựng tủ: **(1) Trật tự cụm danh từ (`OSASCOMP` / `adj + N + N`)**, **(2) Rút gọn MĐQH (`V-ing / V3`)**, **(3) Giới từ cố định**, **(4) Lượng từ (`other, another, much, many, a number of`)**, **(5) Phrasal Verbs**, **(6) Từ vựng ngữ cảnh/Collocation**.',
          '**Chiến thuật Sắp xếp (Arrangement · 5 câu):** Tìm **cặp neo liên kết** trước khi đọc toàn bộ: câu mở đề (`Hi / Dear`, giới thiệu chủ đề chung) → **đại từ tham chiếu (`this, these, such, they`)** → **từ nối trình tự (`First / Second / Moreover / Finally / In conclusion`)** → câu kết (`Best regards / Overall`).',
        ],
        formulas: [
          {
            label: 'Cặp neo giải nhanh bài Sắp xếp 5 câu',
            latex: '$\\text{Câu mở (Chung)} \\to \\text{Cặp Neo (Danh từ} \\to \\text{This/They)} \\to \\text{Từ nối (First} \\to \\text{Furthermore} \\to \\text{Finally)}$',
            note: 'Chỉ cần xác định đúng câu đầu + 1 cặp neo là loại ngay 3/4 đáp án trong 20 giây!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-anh-c1-l2-d1',
            typeName: 'Dạng 1 (TN THPT 2027): Điền khuyết Tờ rơi / Thông báo (Trật tự cụm N & Rút gọn MĐQH)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Trật tự cụm danh từ: **Tính từ miêu tả → Danh từ bổ nghĩa → Danh từ chính** (VD: `an exciting green technology workshop`, không phải `a technology green exciting workshop`).',
              'Rút gọn MĐQH trong tờ rơi: nếu câu đã có **1 động từ chính chia thì rồi**, chỗ trống bổ nghĩa danh từ phải là **`V-ing`** (chủ động) hoặc **`V3/ed`** (bị động)!',
            ],
            examplePromptMd:
              'Trích tờ rơi: *"Join our ____ this weekend to learn practical ways to save energy!"*\nA. interactive green workshop  B. workshop green interactive  C. green interactive workshop  D. interactive workshop green',
            exampleSolutionMd:
              'Danh từ chính `workshop` đứng cuối; tính từ quan điểm (`interactive`) đứng trước tính từ phân loại/màu sắc (`green`) → Chọn **A. interactive green workshop**.',
            practiceItems: [
              {
                id: 'g12-anh-c1-l2-d1-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Trích thông báo: *"All participants ____ in the marathon will receive a recycled eco-medal."* (A. registering  B. registered  C. register  D. are registering)',
                hintMd: 'Câu đã có động từ chính `will receive`! Người tham gia **tự đăng kí** (hoặc dùng rút gọn chủ động `who register`).',
                expectedAnswer: 'A',
                solutionMd: 'Rút gọn mệnh đề quan hệ chủ động (`who register`) → **`registering`** → Chọn **A**.',
              },
              {
                id: 'g12-anh-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Trích tờ rơi: *"____ plastic waste, bring your own reusable water bottle to the event."* (A. In view of  B. Instead of  C. To cut down on  D. Because of)',
                hintMd: 'Cụm chỉ mục đích ("Để cắt giảm rác thải nhựa") kết hợp Phrasal Verb `cut down on`.',
                expectedAnswer: 'C',
                solutionMd: '`To cut down on` = để cắt giảm → Chọn **C**.',
              },
            ],
          },
          {
            id: 'g12-anh-c1-l2-d2',
            typeName: 'Dạng 2 (TN THPT 2027): Sắp xếp Hội thoại, Thư & Đoạn văn (Arrangement)',
            level: 'NANG_CAO',
            methodSteps: [
              'Nhìn 4 đáp án A, B, C, D trước để xem có bao nhiêu câu mở đầu ứng viên (thường chỉ 2 ứng viên!).',
              'Ghép cặp logic `A → B` dựa vào **từ nối** (`First → Second → Finally`) hoặc **chữ lặp từ vựng** (`urbanization` → `this rapid growth`).',
            ],
            examplePromptMd:
              'Sắp xếp đoạn văn:\na. Finally, expanding public green spaces makes cities healthier for everyone.\nb. Rapid urbanization brings both opportunities and environmental challenges.\nc. First, investing in electric metro lines can significantly reduce traffic congestion.\nd. To address these challenges, city planners are adopting sustainable solutions.\nChọn thứ tự đúng: A. b-d-c-a  B. c-b-d-a  C. b-c-a-d  D. d-b-c-a',
            exampleSolutionMd:
              '`b` nêu vấn đề chung (`environmental challenges`) → `d` nối trực tiếp cụm **`these challenges`** → `c` (`First`) → `a` (`Finally`) → **b-d-c-a** → Chọn **A**.',
            practiceItems: [
              {
                id: 'g12-anh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Sắp xếp đoạn hội thoại (chọn A, B, C hoặc D):\na. Minh: Really? I should sign up for it too!\nb. Lan: Have you heard about the free AI workshop at our school this Saturday?\nc. Lan: Yes, it teaches students how to use AI ethically for studying.\nA. b-a-c  B. b-c-a  C. a-b-c  D. c-b-a',
                hintMd: '`b` đặt câu hỏi mở đầu → `c` giải thích thêm hay `a` phản hồi? Chú ý `a` có câu chốt `I should sign up for it too!`.',
                expectedAnswer: 'B',
                solutionMd: '`b` (hỏi mở đầu) → `c` (giới thiệu nội dung workshop) → `a` (hào hứng muốn đăng kí) → **b-c-a** → Chọn **B**.',
              },
              {
                id: 'g12-anh-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Sắp xếp bức thư (chọn A, B, C hoặc D):\na. I look forward to hearing from you soon. Best wishes, Mai.\nb. Dear Anna, I hope you are doing well in London!\nc. Next month, our city is hosting a Cultural Heritage Festival, and I\'d love to invite you.\nd. There will be traditional music performances and street food stalls along the river.\nA. b-d-c-a  B. b-c-d-a  C. c-b-d-a  D. b-c-a-d',
                hintMd: 'Thư luôn mở bằng `Dear...` (`b`), giới thiệu sự kiện (`c`) trước khi mô tả chi tiết hoạt động trong sự kiện đó (`d`), kết bằng `Best wishes` (`a`).',
                expectedAnswer: 'B',
                solutionMd: 'Trình tự chuẩn: `b` (mở thư) → `c` (nêu sự kiện) → `d` (chi tiết hoạt động) → `a` (kết thư) → **b-c-d-a** → Chọn **B**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'LOẠI TRỪ 15 GIÂY BÀI SẮP XẾP',
          title: 'Khóa câu ĐẦU + câu CUỐI trước, không cần đọc đi đọc lại cả 5 câu!',
          standardTime: '2 phút / câu',
          proTime: '30 giây / câu',
          standardMd: 'Đọc lần lượt từng câu a–e rồi tự sắp xếp trong đầu từ con số 0.',
          proMd: 'Nhìn vào 4 phương án trắc nghiệm: chốt ngay **câu mở đầu** (không bao giờ bắt đầu bằng `However, Therefore, This, Finally`) và **câu kết luận** (`In short, Overall, Best regards`) → 80% bài sắp xếp lộ ngay đáp án duy nhất!',
          traps: [
            'Đặt câu chứa từ thay thế (`these solutions`, `this trend`) lên trước câu giới thiệu danh từ gốc!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-anh-c1-l2-q1',
            questionMd: 'Câu nào KHÔNG THỂ đứng ở vị trí đầu tiên của một đoạn văn nghị luận trong bài Arrangement?',
            options: [
              'Furthermore, this approach saves both time and money for commuters.',
              'Public transport plays a vital role in modern megacities.',
              'In recent years, renewable energy has gained worldwide popularity.',
              'Lifelong learning is essential in the age of artificial intelligence.',
            ],
            correctIdx: 0,
            explainMd: 'Câu có từ nối bổ sung **`Furthermore`** và từ tham chiếu **`this approach`** bắt buộc phải đứng sau một ý đã nêu trước đó.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 2 ====================
  {
    id: 'g12-anh-c2',
    grade: 12,
    semester: 2,
    subjectCode: 'TIENG_ANH_THPT',
    chapterNumber: 2,
    titleKntt: 'Unit 6–10 (HK2): Causatives · Adverbial Clauses & Chiến thuật Đọc hiểu 10 câu TN THPT 2027 + V-ACT',
    titleCtst: 'Friends Global 12 (HK2): Causatives, Adverbial Clauses & Reading / V-ACT Mastery',
    ctstRef: 'Unit 5–8 · Friends Global 12, TN THPT 2027 & ĐGNL V-ACT ĐHQG-HCM',
    lessons: [
      {
        id: 'g12-anh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Thể truyền khiến (Active/Passive Causatives) & Mệnh đề trạng ngữ (Cách thức, Điều kiện, Kết quả)',
        titleCtst: 'Active & Passive Causatives + Adverbial Clauses of Manner, Condition & Result',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Thể truyền khiến Chủ động (Nhờ AI làm gì):** **`have + sb + V0`** vs **`get + sb + to V`** (*I had a technician update my software* = *I got a technician **to** update my software*).',
          '**Thể truyền khiến Bị động (Có CÁI GÌ được làm bởi ai):** **`have / get + sth + V3/ed`** (*We had our solar panels installed last week* = *We got our solar panels installed*).',
          '**Mệnh đề trạng ngữ lớp 12:** **Cách thức** (`as if / as though` + QKĐ/were cho giả định không có thật, `like`); **Điều kiện** (`unless`, `provided that / as long as`, `in case`); **Kết quả** (`so + adj/adv + that`, `such + (a/an) + adj + N + that`).',
        ],
        formulas: [
          {
            label: 'Bộ 3 công thức Thể truyền khiến (Causatives)',
            latex: '$\\text{have } sb\\ + V_0 \\quad|\\quad \\text{get } sb\\ + \\mathbf{to\\ V} \\quad|\\quad \\text{have / get } sth\\ + \\mathbf{V_3/\\text{ed}}$',
            note: 'Chủ động: `have` không `to`, `get` có `to`; Bị động vật: cả hai đều `+ V3/ed`!',
          },
          {
            label: 'Mệnh đề trạng ngữ Cách thức & Điều kiện',
            latex: '$\\text{as if / as though} + S + V_2/\\text{were} \\;(\\text{giả định}) \\quad|\\quad \\text{provided that / as long as} = \\text{miễn là}$',
            note: 'VD: *The AI chatbot talks as if it were a real human.*',
          },
        ],
        problemTypes: [
          {
            id: 'g12-anh-c2-l1-d1',
            typeName: 'Dạng 1: Chia động từ Thể truyền khiến Chủ động & Bị động (`have / get`)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra tân ngữ đứng sau `have / get` là **NGƯỜI** (chủ động) hay **VẬT** (bị động).',
              'Nếu là NGƯỜI: `have + V0`, `get + to V`. Nếu là VẬT: cả `have` lẫn `get` đều dùng **`V3/ed`**!',
            ],
            examplePromptMd: 'Chia động từ: *Yesterday, Minh had his broken laptop (repair) ____ at a shop, while Lan got her brother (fix) ____ her bike.*',
            exampleSolutionMd: 'Ô 1 tân ngữ vật (`his broken laptop`) → **`repaired`**; ô 2 tân ngữ người sau `got` (`her brother`) → **`to fix`**.',
            practiceItems: [
              {
                id: 'g12-anh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chia động từ trong ngoặc (1 từ): *The company is going to have a new AI security system (install) ____ next month.*',
                hintMd: 'Tân ngữ sau `have` là vật (`a new AI security system`) → Thể truyền khiến bị động `V3/ed`.',
                expectedAnswer: 'installed',
                solutionMd: '`have + sth + V3/ed` → **`installed`**.',
              },
              {
                id: 'g12-anh-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chia động từ trong ngoặc (2 từ): *Our teacher got all students (design) ____ a digital poster about wildlife conservation.*',
                hintMd: 'Cấu trúc chủ động với `get + sb + ?`.',
                expectedAnswer: 'to design',
                solutionMd: '`get + sb + to V` → **`to design`**.',
              },
            ],
          },
          {
            id: 'g12-anh-c2-l1-d2',
            typeName: 'Dạng 2: Mệnh đề trạng ngữ Cách thức (`as if`), Điều kiện (`provided that`) & Kết quả (`so/such...that`)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận diện tính chất giả định sau `as if / as though` (không có thật ở hiện tại → lùi về Quá khứ đơn / `were`).',
              'Phân biệt `provided that / as long as` (miễn là — điều kiện tích cực), `unless` (trừ khi), `in case` (phòng khi).',
            ],
            examplePromptMd: 'Chọn đáp án đúng: *The virtual assistant responds so naturally ____ it were a human tutor.* (A. as if  B. unless  C. although  D. in case)',
            exampleSolutionMd: 'Giả định cách thức không có thật ("như thể nó là gia sư thật") + `were` → Chọn **A. as if**.',
            practiceItems: [
              {
                id: 'g12-anh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *You can borrow my tablet ____ you promise to handle it carefully.* (A. unless  B. as long as  C. as though  D. despite)',
                hintMd: 'Nghĩa là "miễn là bạn hứa giữ gìn cẩn thận".',
                expectedAnswer: 'B',
                solutionMd: '`as long as` (= provided that = miễn là) → Chọn **B**.',
              },
              {
                id: 'g12-anh-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn đáp án đúng (A, B, C hoặc D): *Artificial intelligence is developing at ____ a rapid pace that many traditional jobs are transforming.* (A. so  B. such  C. too  D. very)',
                hintMd: 'Sau chỗ trống có cụm danh từ `a rapid pace` + `that`.',
                expectedAnswer: 'B',
                solutionMd: '`such + a/an + adj + N + that` → Chọn **B**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUÉT NGƯỜI / VẬT 3 GIÂY',
          title: 'Sau `have/get` thấy VẬT → 100% chọn `V3/ed`; thấy NGƯỜI → `have V0` vs `get to-V`',
          standardTime: '45 giây',
          proTime: '5 giây',
          standardMd: 'Lẫn lộn giữa `have sb to V` (sai!) và `get sb V0` (sai!).',
          proMd: 'Ghim mẹo vui: chữ **`get`** có chữ **`t`** ở cuối nên đi với **`to V`** (`get sb to V`); chữ **`have`** không có `t` nên đi với **`V0`** (`have sb V0`); còn gặp VẬT thì cả hai đều là **`V3/ed`**!',
          traps: [
            'Nhầm `so many/much/few/little + N + that` vẫn dùng **`so`** chứ KHÔNG dùng `such` (*so many apps that...*).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-anh-c2-l1-q1',
            questionMd: 'Chọn câu viết đúng thể truyền khiến bị động:',
            options: [
              'She had her hair cut before the graduation ceremony.',
              'She had her hair to cut before the graduation ceremony.',
              'She got her hair cutting before the graduation ceremony.',
              'She made her hair cut before the graduation ceremony.',
            ],
            correctIdx: 0,
            explainMd: '`have + sth (her hair) + V3 (cut)` diễn tả việc đi cắt tóc (nhờ thợ cắt).',
          },
        ],
      },
      {
        id: 'g12-anh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Chiến thuật Đọc hiểu 10 câu TN THPT 2027 (Paraphrase · Chèn câu · Tóm tắt) & 30 câu Tiếng Anh V-ACT',
        titleCtst: '10-Question Reading Comprehension (TN THPT 2027) & 30-Question V-ACT English Strategy',
        estimatedMinutes: 6,
        summaryBullets: [
          '**3 dạng câu hỏi phân loại 9+ trong bài Đọc hiểu 10 câu TN THPT 2027:** **(1) Chèn câu vào vị trí `[I], [II], [III], [IV]`** (dựa vào đại từ `this/these/such`, từ nối `However/Therefore` và mạch nhân–quả), **(2) Paraphrase câu gạch chân** (so khớp đúng **chủ ngữ + quan hệ logic + mức độ**), và **(3) Tóm tắt đoạn / toàn bài (Summary)** (đủ ý chính, không chứa chi tiết sai hoặc quá hẹp).',
          '**Cấu trúc 30 câu Tiếng Anh V-ACT ĐHQG-HCM (thuộc Phần 1 · 60 câu Ngôn ngữ):** Gồm 5 phần cố định: **Hoàn thành câu ngữ pháp–từ vựng (5 câu)**, **Tìm lỗi sai (5 câu — hòa hợp S–V, cấu trúc song song, từ dễ nhầm)**, **Câu đồng nghĩa / Kết hợp câu (10 câu)**, và **2 bài Đọc hiểu học thuật (10 câu)**.',
          '**Chiến thuật quản trị tốc độ:** Bài TN THPT 2027 chỉ có **50 phút cho 40 câu** (~1,25 phút/câu) → làm nhanh nhóm Cloze & Arrangement trong **18–20 phút**, dành trọn **25–28 phút** cho 2 bài Đọc hiểu và **3 phút** soát phiếu tô!',
        ],
        formulas: [
          {
            label: 'Công thức 3 bước Chèn câu [I]–[IV] (Insert Sentence)',
            latex: '$\\text{Gạch từ nối / Đại từ trong câu cần chèn} \\to \\text{Tìm danh từ neo ở câu TRƯỚC} \\to \\text{Kiểm tra mạch câu SAU}$',
            note: 'VD: Câu cần chèn có `"However, this technology..."` → PHẢI đứng ngay sau câu khen một công nghệ cụ thể!',
          },
          {
            label: 'Phân bổ 50 phút chuẩn TN THPT 2027',
            latex: '$10\\text{p (2 Cloze 12 câu)} + 5\\text{p (5 Sắp xếp)} + 7\\text{p (Cloze 5 câu)} + 25\\text{p (2 Đọc hiểu 18 câu)} + 3\\text{p (Soát)} = 50\\text{p}$',
            note: 'Trong V-ACT: giới hạn tối đa **25–28 phút** cho trọn bộ 30 câu Tiếng Anh!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-anh-c2-l2-d1',
            typeName: 'Dạng 1 (TN THPT 2027): Chèn câu `[I]–[IV]` & Paraphrase câu học thuật',
            level: 'VAN_DUNG',
            methodSteps: [
              'Với **Insert Sentence**: tìm manh mối liên kết ngay trong câu đề cho (`this shift`, `nevertheless`, `as a result`, `they`) để khớp chính xác điểm nối giữa câu trước và câu sau.',
              'Với **Paraphrase**: loại ngay đáp án **đảo ngược quan hệ nhân–quả**, **bỏ sót 1 vế quan trọng** hoặc **thay đổi mức độ** (`may → must`, `some → all`).',
            ],
            examplePromptMd:
              'Câu cần chèn: *"However, these digital tools cannot completely replace the empathy of a human teacher."*\nĐoạn văn: *[I] AI tutoring platforms are helping students personalize their study schedules. [II] They provide instant feedback on essays and math problems. [III] For this reason, schools should adopt a balanced approach combining AI and mentorship. [IV]*\nNên chèn vào vị trí nào? (A. [I]  B. [II]  C. [III]  D. [IV])',
            exampleSolutionMd:
              'Câu chèn bắt đầu bằng **`However`** + **`these digital tools`** (phải đứng sau khi đã khen các công cụ AI ở [I]–[II]), và câu sau [III] nói **`For this reason, schools should adopt a balanced approach`** (kết hợp cả AI và giáo viên) → khớp hoàn hảo tại **[III]** → Chọn **C**.',
            practiceItems: [
              {
                id: 'g12-anh-c2-l2-d1-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn câu **Paraphrase** sát nghĩa nhất với câu gốc (A, B, C hoặc D):\n*"Lifelong learning is no longer a luxury; it has become a necessity in a rapidly changing job market."*\nA. People only need to keep learning if they want a luxury lifestyle.\nB. Continuous learning is now essential rather than optional due to fast-evolving careers.\nC. The job market rarely changes, so lifelong learning is unnecessary.\nD. Workers should stop studying once they graduate from university.',
                hintMd: 'Đối chiếu cặp đồng nghĩa: `no longer a luxury = rather than optional`, `necessity = essential`, `rapidly changing = fast-evolving`.',
                expectedAnswer: 'B',
                solutionMd: 'Đáp án B giữ trọn đủ 2 vế ý nghĩa bằng từ đồng nghĩa học thuật chuẩn xác → Chọn **B**.',
              },
              {
                id: 'g12-anh-c2-l2-d1-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Câu cần chèn: *"As a result, many young graduates are moving to satellite cities for more affordable housing."*\nĐoạn văn: *[I] Major metropolises attract millions of workers with high salaries. [II] Living costs and apartment prices in city centers have skyrocketed over the past decade. [III] These emerging suburbs now offer modern metro links back to downtown. [IV]*\nChọn vị trí chèn đúng nhất (A. [I]  B. [II]  C. [III]  D. [IV]):',
                hintMd: 'Cụm `As a result` nối trực tiếp với nguyên nhân giá nhà tăng vọt (`apartment prices ... skyrocketed`), còn câu sau [III] nhắc lại `These emerging suburbs` (= satellite cities)!',
                expectedAnswer: 'C',
                solutionMd: 'Khớp cả vế nguyên nhân phía trước (`skyrocketed`) lẫn từ tham chiếu phía sau (`These emerging suburbs` = `satellite cities`) → vị trí **[III]** → Chọn **C**.',
              },
            ],
          },
          {
            id: 'g12-anh-c2-l2-d2',
            typeName: 'Dạng 2 (V-ACT ĐHQG-HCM): Tìm lỗi sai học thuật (Hòa hợp S–V · Cấu trúc song song · Từ dễ nhầm)',
            level: 'NANG_CAO',
            methodSteps: [
              'Quét 4 bẫy kinh điển của V-ACT: **(1) Hòa hợp S–V** (`The number of + N số nhiều + V số ít` vs `A number of + N số nhiều + V số nhiều`; `Neither A nor B + V theo B`), **(2) Cấu trúc song song** (`both A and B`, `not only A but also B`), **(3) Từ dễ nhầm** (`economic/economical`, `considerable/considerate`, `affect/effect`), **(4) Đại từ quy chiếu sai số ít/nhiều**.',
              'Đọc lướt 4 phần gạch chân, khoanh ngay phần chứa cấu trúc ngữ pháp đặc thù trước khi dịch nghĩa.',
            ],
            examplePromptMd:
              'Tìm phần gạch chân SAI (V-ACT): *The number of (A) students participating in (B) green volunteer projects (C) **have** increased (D) dramatically this year.*',
            exampleSolutionMd:
              'Cấu trúc **`The number of + N số nhiều`** đi với động từ chia **SỐ ÍT** → `have` phải sửa thành **`has`** → Chọn **C**.',
            practiceItems: [
              {
                id: 'g12-anh-c2-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Tìm lỗi sai (chọn A, B, C hoặc D): *The new electric ferry is not only (A) fast and (B) comfortable, but also very (C) **economic** to operate (D).*',
                hintMd: 'Phân biệt `economic` (thuộc kinh tế) và `economical` (tiết kiệm chi phí/nhiên liệu).',
                expectedAnswer: 'C',
                solutionMd: 'Tiết kiệm chi phí vận hành phải dùng **`economical`**, không phải `economic` → Chọn **C**.',
              },
              {
                id: 'g12-anh-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Tìm lỗi sai (chọn A, B, C hoặc D): *To succeed in the digital economy, young workers need (A) strong analytical skills, (B) creative thinking, and (C) **adapting quickly** (D) to change.*',
                hintMd: 'Kiểm tra **cấu trúc song song** trong chuỗi liệt kê: `Adj + N`, `Adj + N`, and `...` (phải cùng là cụm danh từ `quick adaptation`!).',
                expectedAnswer: 'C',
                solutionMd: 'Lỗi bất song song: 2 vế đầu là cụm danh từ (`analytical skills`, `creative thinking`), vế 3 lại là `V-ing` (`adapting quickly` → phải sửa thành `quick adaptation`) → Chọn **C**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUÉT 3 BẪY PARAPHRASE & V-ACT',
          title: 'Kiểm tra nhanh "Mức độ – Phủ định – Số ít/Nhiều" để hạ gục câu 9–10 điểm',
          standardTime: '2 phút / câu',
          proTime: '40 giây / câu',
          standardMd: 'Đọc đi đọc lại cả 4 đáp án Paraphrase dài 3 dòng rồi bị hoa mắt vì câu nào cũng có từ giống bài.',
          proMd: 'Đáp án **bẫy** thường chép lại nguyên si từ khóa câu gốc nhưng **bẻ cong logic** (`must` thay `might`, `always` thay `often`, đảo nhân quả); còn đáp án **đúng** dùng **từ đồng nghĩa mới** nhưng giữ nguyên 100% quan hệ logic!',
          traps: [
            'Nhầm `affect` (động từ = tác động) với `effect` (danh từ = tác động) trong bài tìm lỗi sai V-ACT.',
            'Nhầm `The number of` (+ V số ít) với `A number of` (+ V số nhiều).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-anh-c2-l2-q1',
            questionMd: 'Trong bài Tìm lỗi sai V-ACT ĐHQG-HCM, câu nào sau đây chia động từ **ĐÚNG**?',
            options: [
              'A large number of candidates are preparing for the V-ACT exam.',
              'The number of electric buses in the city have doubled.',
              'Neither the teacher nor the students was late for the seminar.',
              'Every student in these three classes have submitted the form.',
            ],
            correctIdx: 0,
            explainMd: '`A (large) number of + N số nhiều` đi với động từ số nhiều **`are`**; còn `The number of` và `Every + N` phải đi với động từ số ít, `Neither...nor` chia theo chủ ngữ gần nhất (`students → were`).',
          },
        ],
      },
    ],
  },
]
