import type { ExamDefinition } from '@/types/exam'

const EXAM_ID = 'exam-tieng-anh-ts10-2027'

const MCQ_RULE = {
  mode: 'ALL_OR_NOTHING' as const,
  points: 0.25,
}

const SHORT_RULE = {
  mode: 'SHORT_ANSWER_TOLERANCE' as const,
  points: 0.25,
  tolerance: 0,
}

const METRO_CLOZE_PASSAGE = `**Read the following passage and choose the best word or phrase (A, B, C, or D) to fit each numbered blank (Questions 17–22):**

Since Metro Line 1 opened between Ben Thanh and Suoi Tien, daily commuting in Ho Chi Minh City has become much more **(17) ______**. Every morning, thousands of office workers and students take the electric train instead of motorbikes, which helps **(18) ______** air pollution and traffic jams. **(19) ______** the trains are quiet and air-conditioned, passengers can read books or review lessons on the way. Tickets are bought **(20) ______** via cashless QR codes or smart cards. City planners hope this green transport system will **(21) ______** residents to adopt cleaner habits for a **(22) ______** future.`

const STUDY_READING_PASSAGE = `**Read the following passage carefully and answer Questions 23–28:**

For many Vietnamese ninth-graders preparing for the high school entrance exam, smartphones are both a useful study tool and a major distraction. While educational apps and online flashcards help students review vocabulary anywhere, constant social media notifications often break their concentration. A recent survey of 800 secondary students in Ho Chi Minh City revealed that teens who checked their phones every ten minutes needed nearly twice as long to finish homework compared to those who kept devices in another room.

To build healthier digital balance, learning experts recommend two practical strategies. First, students should try the Pomodoro technique: focus deeply on one subject for 25 minutes, then take a 5-minute break away from screens. Walking around, stretching, or drinking water refreshes the brain far better than scrolling through short videos. Second, families can create a "phone-free desk" rule after 8 p.m. and turn off non-essential alerts during revision hours.

Good study habits do not require giving up technology completely. Instead, successful learners treat their devices as helpful assistants rather than bosses. When teenagers control their screen time wisely, they not only achieve higher test scores but also sleep better and feel less stressed before important exams.`

const DICTIONARY_ENTRY_DECISION = `**DICTIONARY ENTRY (Questions 35–36)**
**decision** \`/dɪˈsɪʒn/\` (noun, countable)

**1.** a choice or judgement that you make after thinking carefully about what is best to do
• **make a decision** (about sth): "We need to **make a decision** about which high school to choose."
• **reach a decision**: "After a long discussion, the team finally **reached a decision**."

**2.** a result or judgement in an important or difficult situation
• **final decision**: "The school board's **final decision** will be announced on Monday."
• **tough decision**: "Choosing between two dream schools was a **tough decision** for Nam."`

export const EXAM_TIENG_ANH_TS10_2027: ExamDefinition = {
  id: EXAM_ID,
  slug: 'tieng-anh-ts10-hcm-2027',
  title: 'Đề thi thử Tiếng Anh Tuyển sinh 10 TP.HCM 2027 (Chuẩn CV 14084 · 40 câu)',
  preset: 'HCM_GRADE_10_2027',
  grade: 9,
  subjectCode: 'TIENG_ANH_THCS',
  schoolYear: '2026-2027',
  durationMinutes: 90,
  totalScore: 10,
  hcmContextTags: [
    'CV 14084/SGDĐT-QLCL',
    'Môn thi thứ 3',
    '40 Câu · 90 Phút',
    'Tự chấm 100%',
  ],
  isOfficialSample: true,
  sections: [
    {
      sectionIndex: 1,
      title: 'Phần 1 · Ngữ âm (Câu 1 → 4)',
      questionType: 'MCQ',
      questionCount: 4,
      pointsPerQuestion: 0.25,
      totalPoints: 1.0,
      scoringNote: 'Phát âm & Trọng âm · 2 NB (Câu 1,3) + 2 TH (Câu 2,4)',
    },
    {
      sectionIndex: 2,
      title: 'Phần 2 · Từ vựng, Ngữ pháp, Giao tiếp (Câu 5 → 16)',
      questionType: 'MCQ',
      questionCount: 12,
      pointsPerQuestion: 0.25,
      totalPoints: 3.0,
      scoringNote: '2 NB (6,7) · 6 TH (5,8–12) · 4 VD (13–16)',
    },
    {
      sectionIndex: 3,
      title: 'Phần 4 · Đọc hiểu (Câu 17 → 28)',
      questionType: 'MCQ',
      questionCount: 12,
      pointsPerQuestion: 0.25,
      totalPoints: 3.0,
      scoringNote: 'Điền từ 85–100 chữ (17–22) + Đọc hiểu 185–200 chữ (23–28)',
    },
    {
      sectionIndex: 4,
      title: 'Phần 3 · Viết (Câu 29 → 40)',
      questionType: 'SHORT_ANSWER',
      questionCount: 12,
      pointsPerQuestion: 0.25,
      totalPoints: 3.0,
      scoringNote: 'Word Form (29–34) + Cụm từ Từ điển (35–36) + Viết lại câu (37–40)',
    },
  ],
  questions: [
    // =========================================================================
    // PHẦN 1 · NGỮ ÂM (CÂU 1 → 4 · 1,0đ · 2 BIET + 2 HIEU)
    // =========================================================================
    {
      id: 'ts10-en-1',
      examId: EXAM_ID,
      sectionIndex: 1,
      sectionLabel: 'Phần 1 · Ngữ âm (Câu 1–4)',
      questionOrder: 1,
      questionType: 'MCQ',
      cognitiveLevel: 'BIET',
      topicTag: 'Ngữ âm & Trọng âm',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Choose the word whose highlighted part is pronounced differently from that of the others.',
      options: [
        { key: 'A', textMd: 'watch`ed`' },
        { key: 'B', textMd: 'wash`ed`' },
        { key: 'C', textMd: 'look`ed`' },
        { key: 'D', textMd: 'play`ed`' },
      ],
      correctAnswer: { key: 'D' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Đuôi **-ed** trong **watched** `/wɒtʃt/`, **washed** `/wɒʃt/`, **looked** `/lʊkt/` phát âm là `/t/` (sau phụ âm vô thanh `/tʃ/, /ʃ/, /k/`). Riêng **played** `/pleɪd/` phát âm là `/d/` (sau nguyên âm). Đáp án **D**.',
      quickTipMd:
        'Mẹo đuôi -ed 10 giây: `/ɪd/` sau **t, d** (tiền đô); `/t/` sau **ch, sh, k, p, f, s, x** (chính phủ phát sách không xem); còn lại `/d/`.',
    },
    {
      id: 'ts10-en-2',
      examId: EXAM_ID,
      sectionIndex: 1,
      sectionLabel: 'Phần 1 · Ngữ âm (Câu 1–4)',
      questionOrder: 2,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Ngữ âm & Trọng âm',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Choose the word whose highlighted part is pronounced differently from that of the others.',
      options: [
        { key: 'A', textMd: 'cl`ea`n' },
        { key: 'B', textMd: 'gr`ea`t' },
        { key: 'C', textMd: 'sp`ea`k' },
        { key: 'D', textMd: 't`ea`ch' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Cụm **ea** trong **clean** `/kliːn/`, **speak** `/spiːk/`, **teach** `/tiːtʃ/` phát âm là `/iː/`. Riêng **great** `/ɡreɪt/` phát âm là `/eɪ/`. Đáp án **B**.',
      quickTipMd:
        'Ghi nhớ bộ 3 từ ngoại lệ **ea → /eɪ/** cực hay ra đề TP.HCM: **great – break – steak**!',
    },
    {
      id: 'ts10-en-3',
      examId: EXAM_ID,
      sectionIndex: 1,
      sectionLabel: 'Phần 1 · Ngữ âm (Câu 1–4)',
      questionOrder: 3,
      questionType: 'MCQ',
      cognitiveLevel: 'BIET',
      topicTag: 'Ngữ âm & Trọng âm',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Choose the word that has a different primary stress pattern from that of the others.',
      options: [
        { key: 'A', textMd: 'student' },
        { key: 'B', textMd: 'visit' },
        { key: 'C', textMd: 'reduce' },
        { key: 'D', textMd: 'climate' },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        '**student** `/ˈstjuːdənt/`, **visit** `/ˈvɪzɪt/`, **climate** `/ˈklaɪmət/` đều nhấn âm **1**. Riêng động từ **reduce** `/rɪˈdjuːs/` nhấn âm **2**. Đáp án **C**.',
      quickTipMd:
        'Quy tắc 2 âm tiết: Danh từ/tính từ thường nhấn âm 1; động từ có tiền tố **re-, de-, con-, pro-** thường nhấn âm 2.',
    },
    {
      id: 'ts10-en-4',
      examId: EXAM_ID,
      sectionIndex: 1,
      sectionLabel: 'Phần 1 · Ngữ âm (Câu 1–4)',
      questionOrder: 4,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Ngữ âm & Trọng âm',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Choose the word that has a different primary stress pattern from that of the others.',
      options: [
        { key: 'A', textMd: 'beautiful' },
        { key: 'B', textMd: 'festival' },
        { key: 'C', textMd: 'pollution' },
        { key: 'D', textMd: 'energy' },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        '**beautiful** `/ˈbjuːtɪfl/`, **festival** `/ˈfestɪvl/`, **energy** `/ˈenədʒi/` nhấn âm **1**. Riêng **pollution** `/pəˈluːʃn/` nhấn âm **2** (trước đuôi **-tion**). Đáp án **C**.',
      quickTipMd:
        'Thấy đuôi **-tion / -sion / -ic** → trọng âm luôn rơi ngay vào **âm tiết đứng liền trước nó** (`pol-LU-tion`).',
    },

    // =========================================================================
    // PHẦN 2 · TỪ VỰNG, NGỮ PHÁP & GIAO TIẾP (CÂU 5 → 16 · 3,0đ)
    // Exact levels: Q5(H), Q6(B), Q7(B), Q8-12(H), Q13-16(VD)
    // =========================================================================
    {
      id: 'ts10-en-5',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 5,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Many Grade 9 students in Ho Chi Minh City take part ______ volunteer clean-up campaigns along the Nhieu Loc canal.',
      options: [
        { key: 'A', textMd: 'on' },
        { key: 'B', textMd: 'in' },
        { key: 'C', textMd: 'at' },
        { key: 'D', textMd: 'for' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Cụm cố định **take part in** (= participate in): tham gia vào hoạt động nào đó. Đáp án **B**.',
      quickTipMd:
        'Học thuộc cặp đồng nghĩa: **take part in = participate in = join** (lưu ý: `join` không đi với `in`!).',
    },
    {
      id: 'ts10-en-6',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 6,
      questionType: 'MCQ',
      cognitiveLevel: 'BIET',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        '______ it rained heavily in District 1 yesterday afternoon, thousands of visitors still attended the Book Street festival.',
      options: [
        { key: 'A', textMd: 'Because' },
        { key: 'B', textMd: 'Although' },
        { key: 'C', textMd: 'Despite' },
        { key: 'D', textMd: 'However' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Hai vế mang nghĩa tương phản (mưa to >< vẫn tham dự) và theo sau chỗ trống là một mệnh đề (`it rained heavily`) → dùng **Although**. (`Despite` đi với cụm danh từ/V-ing). Đáp án **B**.',
      quickTipMd:
        'Kiểm tra ngay sau chỗ trống: có **S + V** chọn **Although / Though**; chỉ có **N / V-ing** chọn **Despite / In spite of**.',
    },
    {
      id: 'ts10-en-7',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 7,
      questionType: 'MCQ',
      cognitiveLevel: 'BIET',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'The Ben Thanh – Suoi Tien Metro Line, ______ connects downtown Ho Chi Minh City with Thu Duc City, has reduced traffic congestion significantly.',
      options: [
        { key: 'A', textMd: 'who' },
        { key: 'B', textMd: 'whom' },
        { key: 'C', textMd: 'which' },
        { key: 'D', textMd: 'that' },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Danh từ chỉ vật (**The Ben Thanh – Suoi Tien Metro Line**) và nằm trong mệnh đề quan hệ không xác định (có dấu phẩy) → bắt buộc dùng **which** (không dùng **that** sau dấu phẩy). Đáp án **C**.',
      quickTipMd:
        'Thấy **dấu phẩy ( , )** trước đại từ quan hệ → loại ngay **that**! Chỉ vật chọn **which**, chỉ người làm chủ ngữ chọn **who**.',
    },
    {
      id: 'ts10-en-8',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 8,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Our school ______ a solar-powered water station in the courtyard since the beginning of this semester.',
      options: [
        { key: 'A', textMd: 'installs' },
        { key: 'B', textMd: 'installed' },
        { key: 'C', textMd: 'has installed' },
        { key: 'D', textMd: 'will install' },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Dấu hiệu **since + mốc thời gian** (`since the beginning of this semester`) → chia thì Hiện tại hoàn thành (**has/have + V3/ed**). Chủ ngữ số ít `Our school` → **has installed**. Đáp án **C**.',
      quickTipMd:
        'Nhận diện nhanh Hiện tại hoàn thành: **since, for, yet, already, just, recently, so far**.',
    },
    {
      id: 'ts10-en-9',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 9,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'The Youth Union suggested ______ reusable bottles to cut down on plastic waste at school.',
      options: [
        { key: 'A', textMd: 'use' },
        { key: 'B', textMd: 'to use' },
        { key: 'C', textMd: 'using' },
        { key: 'D', textMd: 'used' },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Cấu trúc đề nghị: **suggest + V-ing** (không có chủ ngữ thứ hai sau `suggest`). Do đó chọn **using**. Đáp án **C**.',
      quickTipMd:
        'Phân biệt 2 cấu trúc của **suggest**: `suggest + V-ing` vs `suggest + (that) + S + (should) + V0`. Tuyệt đối không có `suggest + to V`!',
    },
    {
      id: 'ts10-en-10',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 10,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'If teenagers ______ less time scrolling through short videos at night, they would feel much fresher in morning classes.',
      options: [
        { key: 'A', textMd: 'spend' },
        { key: 'B', textMd: 'spent' },
        { key: 'C', textMd: 'will spend' },
        { key: 'D', textMd: 'have spent' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Vế chính có **would feel** (`would + V0`) → câu điều kiện **loại 2** (giả định trái thực tế ở hiện tại). Mệnh đề `If` chia Quá khứ đơn (**V2/ed**) → **spent**. Đáp án **B**.',
      quickTipMd:
        'Đọc vế đã cho trước: thấy **would/could + V0** → vế `If` lập tức chọn **V2/ed** (hoặc **were**).',
    },
    {
      id: 'ts10-en-11',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 11,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'In order to protect the mangrove forest in Can Gio, local residents are encouraged to choose ______ tourism activities.',
      options: [
        { key: 'A', textMd: 'eco-friendly' },
        { key: 'B', textMd: 'crowded' },
        { key: 'C', textMd: 'careless' },
        { key: 'D', textMd: 'noisy' },
      ],
      correctAnswer: { key: 'A' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Ngữ cảnh bảo vệ rừng ngập mặn Cần Giờ (`protect the mangrove forest`) phù hợp với tính từ **eco-friendly** (thân thiện với môi trường). Các đáp án B (đông đúc), C (bất cẩn), D (ồn ào) không hợp nghĩa. Đáp án **A**.',
      quickTipMd:
        'Bám từ khóa ngữ cảnh tích cực (**protect, green, clean**) để loại nhanh các tính từ nghĩa tiêu cực.',
    },
    {
      id: 'ts10-en-12',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 12,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Remember to ______ all the lights and fans before leaving the classroom to save electricity.',
      options: [
        { key: 'A', textMd: 'turn on' },
        { key: 'B', textMd: 'turn off' },
        { key: 'C', textMd: 'look after' },
        { key: 'D', textMd: 'go on' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Để tiết kiệm điện (`save electricity`) trước khi rời lớp học, cần **turn off** (tắt) đèn và quạt. (`turn on`: bật; `look after`: chăm sóc; `go on`: tiếp tục). Đáp án **B**.',
      quickTipMd:
        'Cụm động từ tủ lớp 9: **turn off** (tắt), **turn on** (bật), **look after** (chăm sóc), **go on** (tiếp tục).',
    },
    {
      id: 'ts10-en-13',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 13,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'Regular physical exercise not only keeps students fit but also helps them ______ exam stress more effectively.',
      options: [
        { key: 'A', textMd: 'cope with' },
        { key: 'B', textMd: 'run out of' },
        { key: 'C', textMd: 'keep up' },
        { key: 'D', textMd: 'get off' },
      ],
      correctAnswer: { key: 'A' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        '**cope with** (= deal with): đối phó, kiểm soát, vượt qua (áp lực, căng thẳng). Các lựa chọn khác: `run out of` (hết sạch), `keep up` (thiếu `with`), `get off` (xuống xe). Đáp án **A**.',
      quickTipMd:
        'Bộ đôi hay đi với **stress / pressure / difficulties**: **cope with** và **deal with**.',
    },
    {
      id: 'ts10-en-14',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 14,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        'After moving to Thu Duc City, Minh quickly ______ taking Metro Line 1 to his high school every morning.',
      options: [
        { key: 'A', textMd: 'used to' },
        { key: 'B', textMd: 'got used to' },
        { key: 'C', textMd: 'is use to' },
        { key: 'D', textMd: 'use to' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Sau chỗ trống là **taking** (**V-ing**) → dùng cấu trúc **be / get used to + V-ing** (quen với việc gì). Câu kể chuyện quá khứ (`After moving...`) → chọn **got used to**. Đáp án **B**.',
      quickTipMd:
        'Bẫy kinh điển đề TP.HCM: **used to + V0** (đã từng làm) khác hoàn toàn **be/get used to + V-ing** (quen với việc làm)!',
    },
    {
      id: 'ts10-en-15',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 15,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      stimulusMd:
        '**METRO LINE 1 · STATION NOTICE**\n• Please stand behind the yellow safety line until the train comes to a complete stop.\n• Priority seats near the doors are reserved for elderly passengers, pregnant women, and people with disabilities.\n• Eating, drinking, and bringing bulky luggage on board are strictly prohibited.',
      promptMd: 'What does the notice at the Metro station say?',
      options: [
        {
          key: 'A',
          textMd: 'Passengers are allowed to eat snacks if they sit near the doors.',
        },
        {
          key: 'B',
          textMd:
            'Passengers must wait behind the yellow line until the train stops completely.',
        },
        {
          key: 'C',
          textMd: 'Priority seats are only for students travelling during rush hour.',
        },
        {
          key: 'D',
          textMd: 'Bulky luggage can be placed next to the priority seats.',
        },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Thông báo nêu rõ: "Please stand behind the yellow safety line until the train comes to a complete stop" = Hành khách phải đứng sau vạch an toàn màu vàng cho đến khi tàu dừng hẳn. Các câu A, C, D đều sai với thông báo (`strictly prohibited` = bị nghiêm cấm). Đáp án **B**.',
      quickTipMd:
        'Dạng biển báo TP.HCM: chú ý các từ khóa cấm đoán (**prohibited, forbidden, not allowed**) và đối chiếu từng chi tiết nhỏ.',
    },
    {
      id: 'ts10-en-16',
      examId: EXAM_ID,
      sectionIndex: 2,
      sectionLabel: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp (Câu 5–16)',
      questionOrder: 16,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Từ vựng – Ngữ pháp – Giao tiếp',
      relatedLessonId: 'les-anh9-ts10-nguphap',
      promptMd:
        '**Lan:** "Thank you so much for lending me your English revision notes for the Grade 10 entrance exam!"\n**Minh:** "______"',
      options: [
        { key: 'A', textMd: 'That\'s a great idea.' },
        { key: 'B', textMd: 'You\'re welcome. Good luck with your revision!' },
        { key: 'C', textMd: 'Never mind, I\'ll buy a new one.' },
        { key: 'D', textMd: 'Yes, I\'d love to go with you.' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Lan nói lời cảm ơn (`Thank you so much...`), Minh đáp lại lịch sự bằng **You\'re welcome. Good luck with your revision!** (Không có gì. Chúc bạn ôn tập tốt nhé!). Đáp án **B**.',
      quickTipMd:
        'Xác định chức năng giao tiếp ngay câu đầu: **Cảm ơn** → đáp bằng `You\'re welcome / Don\'t mention it / My pleasure`; **Xin lỗi** → `Never mind / That\'s okay`.',
    },

    // =========================================================================
    // PHẦN 4 · ĐỌC HIỂU (CÂU 17 → 28 · 3,0đ)
    // Guided Cloze Q17–22: Q17(B), Q18(VD), Q19(VD), Q20(VD), Q21(VD), Q22(B)
    // Reading Comprehension Q23–28: Q23–26(H, True/False), Q27–28(VD, 4-option)
    // =========================================================================
    {
      id: 'ts10-en-17',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Cloze (Câu 17–22)',
      questionOrder: 17,
      questionType: 'MCQ',
      cognitiveLevel: 'BIET',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: METRO_CLOZE_PASSAGE,
      promptMd: 'Choose the best option for blank **(17)**.',
      options: [
        { key: 'A', textMd: 'convenient' },
        { key: 'B', textMd: 'convenience' },
        { key: 'C', textMd: 'conveniently' },
        { key: 'D', textMd: 'inconvenience' },
      ],
      correctAnswer: { key: 'A' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Sau động từ nối **has become much more** cần một **tính từ** (so sánh hơn của tính từ dài) → **convenient** (thuận tiện). Đáp án **A**.',
      quickTipMd:
        'Nhớ công thức động từ nối: **be / become / get / seem + (more) + Tính từ**.',
    },
    {
      id: 'ts10-en-18',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Cloze (Câu 17–22)',
      questionOrder: 18,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: METRO_CLOZE_PASSAGE,
      promptMd: 'Choose the best option for blank **(18)**.',
      options: [
        { key: 'A', textMd: 'produce' },
        { key: 'B', textMd: 'increase' },
        { key: 'C', textMd: 'reduce' },
        { key: 'D', textMd: 'waste' },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Đi tàu điện thay xe máy giúp **giảm** (`reduce`) ô nhiễm không khí và kẹt xe (`air pollution and traffic jams`). Các động từ `produce` (tạo ra), `increase` (tăng), `waste` (lãng phí) sai nghĩa. Đáp án **C**.',
      quickTipMd:
        'Với câu điền từ vựng trong Cloze Test, luôn đọc cụm danh từ đứng liền sau chỗ trống (`air pollution and traffic jams`) để bắt collocation.',
    },
    {
      id: 'ts10-en-19',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Cloze (Câu 17–22)',
      questionOrder: 19,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: METRO_CLOZE_PASSAGE,
      promptMd: 'Choose the best option for blank **(19)**.',
      options: [
        { key: 'A', textMd: 'Although' },
        { key: 'B', textMd: 'Because' },
        { key: 'C', textMd: 'Unless' },
        { key: 'D', textMd: 'However' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Quan hệ **nguyên nhân – kết quả**: **Vì** (`Because`) tàu êm và có máy lạnh, hành khách có thể đọc sách hoặc ôn bài trên đường đi. Đáp án **B**.',
      quickTipMd:
        'Kiểm tra logic 2 vế câu trước khi chọn liên từ: thuận chiều nguyên nhân–kết quả chọn **Because/Since**, trái chiều chọn **Although**.',
    },
    {
      id: 'ts10-en-20',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Cloze (Câu 17–22)',
      questionOrder: 20,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: METRO_CLOZE_PASSAGE,
      promptMd: 'Choose the best option for blank **(20)**.',
      options: [
        { key: 'A', textMd: 'easily' },
        { key: 'B', textMd: 'easy' },
        { key: 'C', textMd: 'ease' },
        { key: 'D', textMd: 'easier' },
      ],
      correctAnswer: { key: 'A' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Cần một **trạng từ** bổ nghĩa cho động từ bị động `are bought` (được mua một cách dễ dàng) → **easily**. Đáp án **A**.',
      quickTipMd:
        'Bổ nghĩa cho **động từ thường** (kể cả dạng bị động `be + V3`) luôn dùng **Trạng từ (-ly)**.',
    },
    {
      id: 'ts10-en-21',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Cloze (Câu 17–22)',
      questionOrder: 21,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: METRO_CLOZE_PASSAGE,
      promptMd: 'Choose the best option for blank **(21)**.',
      options: [
        { key: 'A', textMd: 'prevent' },
        { key: 'B', textMd: 'refuse' },
        { key: 'C', textMd: 'encourage' },
        { key: 'D', textMd: 'stop' },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Cấu trúc **encourage + O + to V** (khuyến khích ai làm gì): khuyến khích cư dân xây dựng thói quen sống xanh hơn. (`prevent/stop + O + from V-ing`; `refuse + to V`). Đáp án **C**.',
      quickTipMd:
        'Nhìn phía sau chỗ trống có **residents + to adopt (`O + to V`)** → chọn ngay **encourage**!',
    },
    {
      id: 'ts10-en-22',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Cloze (Câu 17–22)',
      questionOrder: 22,
      questionType: 'MCQ',
      cognitiveLevel: 'BIET',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: METRO_CLOZE_PASSAGE,
      promptMd: 'Choose the best option for blank **(22)**.',
      options: [
        { key: 'A', textMd: 'polluted' },
        { key: 'B', textMd: 'greener' },
        { key: 'C', textMd: 'heavier' },
        { key: 'D', textMd: 'slower' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Ngữ cảnh giao thông xanh và thói quen sạch hơn hướng tới một tương lai **xanh hơn** (`a greener future`). Đáp án **B**.',
      quickTipMd:
        'Chú ý tính song song về sắc thái nghĩa trong câu: `green transport system` + `cleaner habits` → `greener future`.',
    },

    // Reading Comprehension: Q23–Q26 (HIEU · True/False MCQ)
    {
      id: 'ts10-en-23',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · True / False (Câu 23–26)',
      questionOrder: 23,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: STUDY_READING_PASSAGE,
      promptMd:
        'Decide whether the following statement is **True** or **False**:\n\n"According to the Ho Chi Minh City survey, checking phones every ten minutes helped students finish homework faster."',
      options: [
        { key: 'A', textMd: 'True' },
        { key: 'B', textMd: 'False' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Đoạn 1 nêu: "teens who checked their phones every ten minutes needed **nearly twice as long** to finish homework" (tốn thời gian gần gấp đôi, không phải nhanh hơn). Do đó phát biểu **False (B)**.',
      quickTipMd:
        'Luôn gạch chân từ so sánh ngược nghĩa (`faster` vs `nearly twice as long`) khi làm dạng True/False.',
    },
    {
      id: 'ts10-en-24',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · True / False (Câu 23–26)',
      questionOrder: 24,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: STUDY_READING_PASSAGE,
      promptMd:
        'Decide whether the following statement is **True** or **False**:\n\n"In the Pomodoro technique, students study one subject for 25 minutes before taking a short screen-free break."',
      options: [
        { key: 'A', textMd: 'True' },
        { key: 'B', textMd: 'False' },
      ],
      correctAnswer: { key: 'A' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Đoạn 2 nêu chính xác: "focus deeply on one subject for 25 minutes, then take a 5-minute break away from screens" (`away from screens` = `screen-free`). Do đó phát biểu **True (A)**.',
      quickTipMd:
        'Đề TP.HCM thường paraphrase nhẹ từ vựng: **away from screens = screen-free**, **5-minute break = short break**.',
    },
    {
      id: 'ts10-en-25',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · True / False (Câu 23–26)',
      questionOrder: 25,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: STUDY_READING_PASSAGE,
      promptMd:
        'Decide whether the following statement is **True** or **False**:\n\n"Scrolling through short videos during breaks refreshes the brain better than stretching or drinking water."',
      options: [
        { key: 'A', textMd: 'True' },
        { key: 'B', textMd: 'False' },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Đoạn 2 viết ngược lại: "Walking around, stretching, or drinking water refreshes the brain **far better than** scrolling through short videos." Do đó phát biểu **False (B)**.',
      quickTipMd:
        'Cẩn thận bẫy đảo vế A–B trong câu so sánh `A is better than B` thành `B is better than A`!',
    },
    {
      id: 'ts10-en-26',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · True / False (Câu 23–26)',
      questionOrder: 26,
      questionType: 'MCQ',
      cognitiveLevel: 'HIEU',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: STUDY_READING_PASSAGE,
      promptMd:
        'Decide whether the following statement is **True** or **False**:\n\n"Managing screen time wisely helps teenagers improve both their exam results and their sleep quality."',
      options: [
        { key: 'A', textMd: 'True' },
        { key: 'B', textMd: 'False' },
      ],
      correctAnswer: { key: 'A' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Câu cuối đoạn 3 nêu: "When teenagers control their screen time wisely, they **not only achieve higher test scores but also sleep better**...". Do đó phát biểu **True (A)**.',
      quickTipMd:
        'Nhận diện cặp đồng nghĩa cấu trúc: **not only ... but also ... = both ... and ...**.',
    },

    // Reading Comprehension: Q27–Q28 (VAN_DUNG · 4-option MCQ)
    {
      id: 'ts10-en-27',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Câu hỏi suy luận (Câu 27–28)',
      questionOrder: 27,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: STUDY_READING_PASSAGE,
      promptMd: 'What is the main idea of the passage?',
      options: [
        {
          key: 'A',
          textMd: 'Why smartphones should be banned in all Vietnamese schools.',
        },
        {
          key: 'B',
          textMd:
            'Practical ways for teenagers to balance smartphone use and effective study habits.',
        },
        {
          key: 'C',
          textMd:
            'How to design educational apps and online flashcards for Grade 9 exams.',
        },
        {
          key: 'D',
          textMd: 'The history of the Pomodoro technique in Ho Chi Minh City.',
        },
      ],
      correctAnswer: { key: 'B' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Toàn bài nêu thực trạng xao nhãng vì điện thoại (Đoạn 1), đề xuất 2 giải pháp cân bằng số thực tế (Đoạn 2) và lợi ích của việc làm chủ công nghệ khi học (Đoạn 3). Vì vậy ý chính là **B**. Đáp án A cực đoan (`banned`), C và D không có trong bài.',
      quickTipMd:
        'Mẹo tìm Main Idea: đọc **câu đầu mỗi đoạn + đoạn kết**, loại ngay các đáp án quá hẹp hoặc quá cực đoan (`all, banned, never`).',
    },
    {
      id: 'ts10-en-28',
      examId: EXAM_ID,
      sectionIndex: 3,
      sectionLabel: 'Phần 4 · Đọc hiểu · Câu hỏi suy luận (Câu 27–28)',
      questionOrder: 28,
      questionType: 'MCQ',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Đọc hiểu & Cloze',
      relatedLessonId: 'les-anh9-ts10-dochieu',
      stimulusMd: STUDY_READING_PASSAGE,
      promptMd:
        'What does the writer mean by saying successful learners treat devices as **"helpful assistants rather than bosses"**?',
      options: [
        {
          key: 'A',
          textMd: 'Students should let phone notifications decide when to stop studying.',
        },
        {
          key: 'B',
          textMd: 'Students should buy more expensive phones to support their learning.',
        },
        {
          key: 'C',
          textMd:
            'Students should actively manage technology to support learning instead of being controlled by it.',
        },
        {
          key: 'D',
          textMd: 'Students should ask their parents to do homework using educational apps.',
        },
      ],
      correctAnswer: { key: 'C' },
      maxScore: 0.25,
      scoringRule: MCQ_RULE,
      solutionMd:
        'Ẩn dụ **"helpful assistants rather than bosses"** (trợ lý hữu ích thay vì ông chủ) mang nghĩa học sinh cần **chủ động làm chủ thiết bị để phục vụ việc học**, thay vì bị thông báo điện thoại điều khiển. Đáp án **C**.',
      quickTipMd:
        'Với câu hỏi giải nghĩa ẩn dụ/suy luận, đọc ngay **câu đứng liền sau** (`When teenagers control their screen time wisely...`) để chốt nghĩa chuẩn.',
    },

    // =========================================================================
    // PHẦN 3 · VIẾT (CÂU 29 → 40 · 3,0đ · SHORT_ANSWER · TỰ CHẤM 100%)
    // Word Form Q29-34: Q29(H), Q30(VD), Q31(VD), Q32(VD), Q33(H), Q34(VD)
    // Dictionary Entry Q35-36: Q35(B), Q36(B)
    // Sentence Transformation Q37-40: Q37(H), Q38(VD), Q39(H), Q40(VD)
    // =========================================================================
    {
      id: 'ts10-en-29',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Word Form (Câu 29–34)',
      questionOrder: 29,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'HIEU',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Use the correct form of the word given in parentheses to complete the sentence:\n\nMany students join community clubs to raise ______ awareness about plastic waste. **(ENVIRONMENT)**',
      correctAnswer: {
        accepted: ['environmental'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Trước danh từ **awareness** (nhận thức) cần một **tính từ** → **environmental** (thuộc về môi trường).',
      quickTipMd:
        'Xác định từ loại qua vị trí: `động từ + [tính từ] + danh từ` (`raise environmental awareness`).',
    },
    {
      id: 'ts10-en-30',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Word Form (Câu 29–34)',
      questionOrder: 30,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Use the correct form of the word given in parentheses to complete the sentence:\n\nThe new pedestrian bridge across the Saigon River has become a popular tourist ______. **(ATTRACT)**',
      correctAnswer: {
        accepted: ['attraction'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Sau mạo từ **a** và cụm bổ nghĩa **popular tourist** cần một **danh từ đếm được số ít** → **attraction** (`tourist attraction`: điểm thu hút du lịch).',
      quickTipMd:
        'Kiểm tra số ít/số nhiều ngay khi điền danh từ: thấy mạo từ **a / an** ở đầu cụm → bắt buộc số ít (**attraction**)!',
    },
    {
      id: 'ts10-en-31',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Word Form (Câu 29–34)',
      questionOrder: 31,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Use the correct form of the word given in parentheses to complete the sentence:\n\nWith better public transport, people can travel across the city more ______ than before. **(COMFORT)**',
      correctAnswer: {
        accepted: ['comfortably'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Cần một **trạng từ** bổ nghĩa cho động từ thường **travel** (di chuyển một cách thoải mái hơn) → **comfortably** (lưu ý bỏ `e` trong `comfortable` rồi thêm `y`).',
      quickTipMd:
        'Bẫy chính tả hay mất điểm: `comfortable` → **comfortably** (KHÔNG viết `comfortablely`!).',
    },
    {
      id: 'ts10-en-32',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Word Form (Câu 29–34)',
      questionOrder: 32,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Use the correct form of the word given in parentheses to complete the sentence:\n\nLearning time management early helps Grade 9 students become more ______ in their studies. **(DEPEND)**',
      correctAnswer: {
        accepted: ['independent'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Sau `become more` cần **tính từ**; theo ngữ cảnh tích cực (học quản lý thời gian sớm giúp học sinh **tự lập** hơn) → phải thêm tiền tố phủ định **in-**: **independent**.',
      quickTipMd:
        'Đặc sản câu Word Form phân loại TP.HCM: luôn kiểm tra **nghĩa khẳng định hay phủ định** (`dependent` = phụ thuộc vs `independent` = tự lập)!',
    },
    {
      id: 'ts10-en-33',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Word Form (Câu 29–34)',
      questionOrder: 33,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'HIEU',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Use the correct form of the word given in parentheses to complete the sentence:\n\nAo Dai is widely admired as a ______ Vietnamese costume during Lunar New Year. **(TRADITION)**',
      correctAnswer: {
        accepted: ['traditional'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Trước cụm danh từ **Vietnamese costume** cần **tính từ** → **traditional** (truyền thống).',
      quickTipMd:
        'Đuôi **-al** là đuôi tính từ cực phổ biến: `tradition → traditional`, `nation → national`, `culture → cultural`.',
    },
    {
      id: 'ts10-en-34',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Word Form (Câu 29–34)',
      questionOrder: 34,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Use the correct form of the word given in parentheses to complete the sentence:\n\nThe rapid ______ of urban green parks has improved the quality of life in Thu Duc City. **(DEVELOP)**',
      correctAnswer: {
        accepted: ['development'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Sau `The + tính từ (rapid)` và trước giới từ `of` cần một **danh từ** làm chủ ngữ → **development** (sự phát triển). Lưu ý động từ `has improved` chia số ít nên dùng danh từ không đếm được **development**.',
      quickTipMd:
        'Gặp khung **The + Adj + ______ + of** → 99% điền **Danh từ**!',
    },

    // Dictionary Entry (Q35–Q36 · BIET · đặc sản TP.HCM)
    {
      id: 'ts10-en-35',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Tra từ điển (Câu 35–36)',
      questionOrder: 35,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'BIET',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      stimulusMd: DICTIONARY_ENTRY_DECISION,
      promptMd:
        'Look at the entry of the word **decision** in the dictionary above. Use what you can get from the entry to complete the sentence with **TWO or THREE words**:\n\nBefore registering for Grade 10, students should talk to their parents to ______ about their three school choices.',
      correctAnswer: {
        accepted: ['make a decision', 'reach a decision'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Trong mục nghĩa **1** của từ điển có cụm cố định **make a decision (about sth)** (đưa ra quyết định về việc gì). Sau `to` dùng động từ nguyên mẫu → **make a decision** (hoặc **reach a decision**).',
      quickTipMd:
        'Dạng Dictionary Entry ăn trọn 0,5đ trong 30 giây: soi **giới từ liền sau chỗ trống** (`about`) và khớp thẳng với cụm in đậm trong từ điển!',
    },
    {
      id: 'ts10-en-36',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Tra từ điển (Câu 35–36)',
      questionOrder: 36,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'BIET',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      stimulusMd: DICTIONARY_ENTRY_DECISION,
      promptMd:
        'Look at the entry of the word **decision** in the dictionary above. Use what you can get from the entry to complete the sentence with **TWO words**:\n\nMoving to a new city while preparing for an important exam was a ______ for her whole family.',
      correctAnswer: {
        accepted: ['tough decision'],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Mục nghĩa **2** có cụm **tough decision** (một quyết định khó khăn), khớp hoàn hảo sau mạo từ `a` và ngữ cảnh chuyển thành phố ngay lúc ôn thi quan trọng → **tough decision**.',
      quickTipMd:
        'Chú ý số lượng từ đề yêu cầu (**TWO words**) và nhớ KHÔNG lặp lại mạo từ `a` đã có sẵn trước chỗ trống!',
    },

    // Sentence Transformation (Q37–Q40 · Q37(H), Q38(VD), Q39(H), Q40(VD))
    {
      id: 'ts10-en-37',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Viết lại câu (Câu 37–40)',
      questionOrder: 37,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'HIEU',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Rewrite the following sentence so that it means almost the same as the sentence printed before it. (Em có thể nhập **phần viết tiếp** hoặc **cả câu hoàn chỉnh**):\n\n"I last visited Can Gio Biosphere Reserve two years ago."\n→ **I haven\'t** ______',
      correctAnswer: {
        accepted: [
          'visited Can Gio Biosphere Reserve for two years',
          "I haven't visited Can Gio Biosphere Reserve for two years",
          'I have not visited Can Gio Biosphere Reserve for two years',
        ],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Chuyển từ Quá khứ đơn (`S + last + V2 ... + khoảng thời gian + ago`) sang Hiện tại hoàn thành phủ định (`S + haven\'t/hasn\'t + V3/ed ... + for + khoảng thời gian`):\n→ **I haven\'t visited Can Gio Biosphere Reserve for two years.**',
      quickTipMd:
        'Nhớ đổi **ago → for** (bỏ `last` và giữ nguyên tên riêng `Can Gio Biosphere Reserve`)!',
    },
    {
      id: 'ts10-en-38',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Viết lại câu (Câu 37–40)',
      questionOrder: 38,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Rewrite the following sentence so that it means almost the same as the sentence printed before it. (Em có thể nhập **phần viết tiếp** hoặc **cả câu hoàn chỉnh**):\n\n"Although the traffic was heavy, we arrived at the exam venue on time."\n→ **In spite of** ______',
      correctAnswer: {
        accepted: [
          'the heavy traffic, we arrived at the exam venue on time',
          'In spite of the heavy traffic, we arrived at the exam venue on time',
          'the heavy traffic we arrived at the exam venue on time',
          'In spite of the heavy traffic we arrived at the exam venue on time',
          'heavy traffic, we arrived at the exam venue on time',
          'In spite of heavy traffic, we arrived at the exam venue on time',
          'the fact that the traffic was heavy, we arrived at the exam venue on time',
          'In spite of the fact that the traffic was heavy, we arrived at the exam venue on time',
        ],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Đổi mệnh đề `the traffic was heavy` thành cụm danh từ **the heavy traffic** sau **In spite of**:\n→ **In spite of the heavy traffic, we arrived at the exam venue on time.** (Cũng chấp nhận cấu trúc `In spite of the fact that the traffic was heavy, ...`).',
      quickTipMd:
        'Công thức rút gọn siêu nhanh: `the + N + be + Adj` → **the + Adj + N** (`the traffic was heavy` → `the heavy traffic`).',
    },
    {
      id: 'ts10-en-39',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Viết lại câu (Câu 37–40)',
      questionOrder: 39,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'HIEU',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Rewrite the following sentence so that it means almost the same as the sentence printed before it. (Em có thể nhập **phần viết tiếp** hoặc **cả câu hoàn chỉnh**):\n\n"I will take the Metro to school tomorrow," Lan said.\n→ **Lan said that** ______',
      correctAnswer: {
        accepted: [
          'she would take the Metro to school the next day',
          'she would take the Metro to school the following day',
          'Lan said that she would take the Metro to school the next day',
          'Lan said that she would take the Metro to school the following day',
          'Lan said she would take the Metro to school the next day',
          'Lan said she would take the Metro to school the following day',
        ],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Câu tường thuật dạng kể phải đổi đủ 3 yếu tố: ngôi **I → she**, lùi thì **will → would**, trạng từ thời gian **tomorrow → the next day / the following day**:\n→ **Lan said that she would take the Metro to school the next day.**',
      quickTipMd:
        'Checklist 3 bước câu tường thuật không bao giờ sót: **Đổi ngôi – Lùi thì – Đổi trạng từ thời gian**!',
    },
    {
      id: 'ts10-en-40',
      examId: EXAM_ID,
      sectionIndex: 4,
      sectionLabel: 'Phần 3 · Viết · Viết lại câu (Câu 37–40)',
      questionOrder: 40,
      questionType: 'SHORT_ANSWER',
      cognitiveLevel: 'VAN_DUNG',
      topicTag: 'Viết: Word Form – Từ điển – Viết câu',
      relatedLessonId: 'les-anh9-ts10-viet',
      promptMd:
        'Rewrite the following sentence so that it means almost the same as the sentence printed before it. (Em có thể nhập **phần viết tiếp** hoặc **cả câu hoàn chỉnh**):\n\n"Minh spent forty minutes revising English grammar every evening."\n→ **It took Minh** ______',
      correctAnswer: {
        accepted: [
          'forty minutes to revise English grammar every evening',
          '40 minutes to revise English grammar every evening',
          'It took Minh forty minutes to revise English grammar every evening',
          'It took Minh 40 minutes to revise English grammar every evening',
        ],
      },
      maxScore: 0.25,
      scoringRule: SHORT_RULE,
      solutionMd:
        'Cấu trúc tương đương: **S + spent + thời gian + V-ing** ↔ **It took + O + thời gian + to V0**:\n→ **It took Minh forty minutes to revise English grammar every evening.**',
      quickTipMd:
        'Nhớ đổi **V-ing (`revising`) → to V0 (`to revise`)** khi chuyển từ `spend` sang `It took`!',
    },
  ],
}
