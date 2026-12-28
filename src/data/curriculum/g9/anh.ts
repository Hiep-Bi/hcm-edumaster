import type { CurriculumChapter } from '@/types/curriculum'

export const G9_ANH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1: PHẦN 1 NGỮ ÂM (CÂU 1–4 TS10) ====================
  {
    id: 'g9-anh-c1',
    grade: 9,
    semester: 1,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 1,
    titleKntt: 'Phần 1 · Ngữ âm (Pronunciation & Word Stress — Câu 1–4 TS10 CV 14084)',
    titleCtst: 'Friends Plus 9 · Pronunciation & Stress Patterns (Câu 1–4 TS10)',
    ctstRef: 'Pronunciation Focus · Friends Plus 9 & CV 14084 TP.HCM',
    lessons: [
      {
        id: 'g9-anh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Phát âm đuôi -ed, -s/-es & Nguyên âm / Phụ âm cơ bản (Câu 1–2 TS10)',
        titleCtst: 'Final -ed, -s/-es Sounds & Vowel/Consonant Distinction',
        estimatedMinutes: 5,
        summaryBullets: [
          'Theo **CV 14084/SGDĐT-QLCL**, Câu 1–2 (0,5đ) kiểm tra nhận biết và thông hiểu phát âm đuôi **`-ed`**, **`-s/-es`**, nguyên âm (`ea, oo, ou, a, i, u`) và phụ âm (`ch, th, s, c, ed`).',
          'Quy tắc đuôi **`-ed`**: `/ɪd/` sau **`t, d`** (Tiền Đô); `/t/` sau âm vô thanh **`/p, k, f, s, ʃ, tʃ/`** (Khi Sang Sông Phải Chờ Thu Phí); còn lại là **`/d/`**.',
          'Quy tắc đuôi **`-s/-es`**: `/ɪz/` sau **`s, ss, ch, sh, x, z, ge, ce`** (Sóng Giờ Chưa Xô Sát Ghế); `/s/` sau **`p, k, t, f, θ`** (Thời Phong Kiến Phương Tây); còn lại là **`/z/`**.',
        ],
        formulas: [
          {
            label: 'Thần chú đuôi -ed',
            latex: '$\\text{/id/: } t, d \\quad|\\quad \\text{/t/: } p, k, f, s, sh, ch \\quad|\\quad \\text{/d/: còn lại}$',
            note: 'Xét theo ÂM cuối (VD: laugh /f/ → /t/, watched /tʃ/ → /t/)',
          },
          {
            label: 'Thần chú đuôi -s/-es',
            latex: '$\\text{/iz/: } s, z, sh, ch, x, ge \\quad|\\quad \\text{/s/: } p, t, k, f, th \\quad|\\quad \\text{/z/: còn lại}$',
            note: 'Chú ý: laughs /s/, washes /ɪz/, plays /z/',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c1-l1-d1',
            typeName: 'Dạng 1 (NB · Câu 1 TS10): Phân biệt phát âm đuôi -ed và -s/-es',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bỏ đuôi `-ed` hoặc `-s/-es` để xác định **âm cuối gốc** (không chỉ nhìn mặt chữ!).',
              'Xếp từng từ vào đúng 1 trong 3 nhóm âm, chọn từ duy nhất khác nhóm.',
            ],
            examplePromptMd:
              'Chọn từ có phần gạch chân phát âm khác: A. work**ed**  B. stopp**ed**  C. watch**ed**  D. play**ed**',
            exampleSolutionMd:
              '• work**ed** `/k/ → /t/`, stopp**ed** `/p/ → /t/`, watch**ed** `/tʃ/ → /t/`.\n• play**ed** tận cùng nguyên âm `/eɪ/` (hữu thanh) → `/d/`.\n→ Chọn **D. played**.',
            practiceItems: [
              {
                id: 'g9-anh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có đuôi **-ed** phát âm khác: A. want**ed**  B. decid**ed**  C. need**ed**  D. liv**ed**',
                hintMd: 'Kiểm tra âm cuối trước `-ed`: nhóm `/t, d/` đọc `/ɪd/`.',
                expectedAnswer: 'D',
                solutionMd: 'wanted, decided, needed đều kết thúc bằng `/t, d/` nên đọc `/ɪd/`; **lived** kết thúc bằng `/v/` nên đọc `/d/` → Chọn **D**.',
              },
              {
                id: 'g9-anh-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có đuôi **-s/-es** phát âm khác: A. book**s**  B. cat**s**  C. map**s**  D. bag**s**',
                hintMd: 'Áp dụng nhóm vô thanh `/p, t, k, f/` đọc `/s/`.',
                expectedAnswer: 'D',
                solutionMd: 'books `/k/`, cats `/t/`, maps `/p/` đều đọc `/s/`; **bags** kết thúc `/g/` (hữu thanh) đọc `/z/` → Chọn **D**.',
              },
            ],
          },
          {
            id: 'g9-anh-c1-l1-d2',
            typeName: 'Dạng 2 (TH · Câu 2 TS10): Nguyên âm ghép (ea, oo, ou) & Phụ âm (ch, th)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc thầm từng từ theo chuẩn IPA, tập trung vào tổ hợp chữ hay đánh lừa: `ch` (`/tʃ/` vs `/k/` vs `/ʃ/`), `ea` (`/iː/` vs `/e/` vs `/eɪ/`), `oo` (`/uː/` vs `/ʊ/`).',
              'Ghép cặp 2 từ chắc chắn giống nhau trước để loại trừ nhanh.',
            ],
            examplePromptMd:
              'Chọn từ có phần gạch chân phát âm khác: A. **ch**air  B. **ch**ild  C. **ch**emistry  D. **ch**ange',
            exampleSolutionMd:
              '• **ch**air, **ch**ild, **ch**ange đọc `/tʃ/`.\n• **ch**emistry (từ gốc Hy Lạp) đọc `/k/`.\n→ Chọn **C. chemistry**.',
            practiceItems: [
              {
                id: 'g9-anh-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có phần gạch chân phát âm khác: A. br**ea**d  B. h**ea**d  C. w**ea**ther  D. t**ea**cher',
                hintMd: 'So sánh âm ngắn `/e/` với âm dài `/iː/`.',
                expectedAnswer: 'D',
                solutionMd: 'bread, head, weather đọc `/e/`; **teacher** đọc `/iː/` → Chọn **D**.',
              },
              {
                id: 'g9-anh-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có phần gạch chân phát âm khác: A. **th**ink  B. **th**anks  C. **th**ree  D. **th**ose',
                hintMd: 'Phân biệt âm vô thanh `/θ/` và âm hữu thanh `/ð/` (đại từ chỉ định).',
                expectedAnswer: 'D',
                solutionMd: 'think, thanks, three đọc `/θ/`; **those** đọc `/ð/` → Chọn **D**.',
              },
            ],
          },
          {
            id: 'g9-anh-c1-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Ngoại lệ tính từ -ed `/ɪd/` & Phụ âm câm (h, k, w, gh)',
            level: 'NANG_CAO',
            methodSteps: [
              'Thuộc lòng nhóm tính từ bất quy tắc đuôi `-ed` luôn đọc `/ɪd/`: **naked, wicked, sacred, learned (uyên bác), aged (cao tuổi), beloved**.',
              'Chú ý chữ **`h` câm** trong: **hour, honest, honor, heir, exhaust** và chữ **`gh` đọc `/f/`** trong **laugh, cough, enough, rough**.',
            ],
            examplePromptMd:
              'Chọn từ có phần gạch chân phát âm khác: A. **h**our  B. **h**onest  C. **h**onor  D. **h**abit',
            exampleSolutionMd:
              '• **h**our, **h**onest, **h**onor có chữ `h` câm.\n• **h**abit phát âm `/h/` rõ ràng.\n→ Chọn **D. habit**.',
            practiceItems: [
              {
                id: 'g9-anh-c1-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có đuôi **-ed** phát âm khác: A. nak**ed**  B. wick**ed**  C. sacr**ed**  D. bak**ed**',
                hintMd: '3 tính từ đặc biệt đọc `/ɪd/`, còn động từ *bake* kết thúc `/k/`.',
                expectedAnswer: 'D',
                solutionMd: 'naked, wicked, sacred là tính từ ngoại lệ đọc `/ɪd/`; **baked** `/beɪkt/` đọc `/t/` → Chọn **D**.',
              },
              {
                id: 'g9-anh-c1-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có phần gạch chân phát âm khác: A. lau**gh**  B. enou**gh**  C. cou**gh**  D. thou**gh**',
                hintMd: '3 từ đọc `gh` là `/f/`, từ còn lại `gh` câm.',
                expectedAnswer: 'D',
                solutionMd: 'laugh, enough, cough phát âm `gh` là `/f/`; **though** `/ðəʊ/` có `gh` câm → Chọn **D**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUÉT PHÁT ÂM 10 GIÂY',
          title: 'Quy tắc "Đọc âm cuối, không nhìn chữ cái cuối"',
          standardTime: '1 phút',
          proTime: '15 giây',
          standardMd: 'Thấy chữ `e` cuối trong *washed/laughed/hoped* hoặc *houses* rồi đoán nhầm nhóm âm.',
          proMd: 'Luôn bỏ chữ `e` câm trước khi xét: *hope* tận cùng âm `/p/` → `hoped /t/`; *laugh* tận cùng âm `/f/` → `laughed /t/`; *face* tận cùng âm `/s/` → `faces /ɪz/`.',
          traps: [
            'Nhầm `houses` đọc `/sɪz/` — thực tế `houses` đọc là **`/ˈhaʊ.zɪz/`** (phần `s` giữa đổi thành `/z/`!).',
            'Nhầm `machine, chef, brochure` (`ch` đọc `/ʃ/`) với `school, stomach, chemistry` (`ch` đọc `/k/`).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c1-l1-q1',
            questionMd: 'Từ nào sau đây có đuôi **-ed** được phát âm là `/t/`?',
            options: ['laughed', 'cleaned', 'visited', 'opened'],
            correctIdx: 0,
            explainMd: '*laugh* kết thúc bằng âm vô thanh `/f/` nên `laughed` phát âm `/t/`.',
          },
          {
            id: 'g9-anh-c1-l1-q2',
            questionMd: 'Từ nào sau đây có đuôi **-es** được phát âm là `/ɪz/`?',
            options: ['watches', 'goes', 'plays', 'stops'],
            correctIdx: 0,
            explainMd: '*watch* kết thúc bằng âm `/tʃ/` nên `watches` đọc `/ɪz/`.',
          },
        ],
      },
      {
        id: 'g9-anh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Quy tắc Trọng âm 2–3 âm tiết & Hậu tố -tion, -ic, -ity, -y (Câu 3–4 TS10)',
        titleCtst: 'Word Stress Rules for 2–3 Syllables & Suffixes',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Từ 2 âm tiết:** Đa số **Danh từ & Tính từ** nhấn âm **1** (`\'table, \'happy, \'famous`); đa số **Động từ** nhấn âm **2** (`be\'gin, de\'cide, re\'lax`).',
          '**Hậu tố kéo trọng âm rơi NGAY TRƯỚC nó:** `-tion/-sion, -ic, -ical, -ian, -ious, -ial` (VD: `in-for-\'ma-tion`, `e-co-\'no-mic`, `mu-\'si-cian`).',
          '**Hậu tố kéo trọng âm cách 2 âm tính từ cuối (âm thứ 3 từ phải sang):** `-y, -ty/-ity, -cy, -phy, -gy, -ate, -ize` (VD: `\'fa-mi-ly`, `u-ni-\'ver-si-ty`, `bi-\'o-lo-gy`).',
        ],
        formulas: [
          {
            label: 'Nhấn NGAY TRƯỚC hậu tố',
            latex: '$\\text{Trước } \\texttt{-tion, -sion, -ic, -ical, -ian, -ious}$',
            note: 'VD: na\'tion, fan\'tastic, his\'torical',
          },
          {
            label: 'Nhấn âm thứ 3 từ cuối lên',
            latex: '$\\text{Âm thứ 3 từ phải sang với } \\texttt{-ity, -cy, -phy, -gy, -ate}$',
            note: 'VD: a\'bility, ge\'ography, \'celebrate',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c1-l2-d1',
            typeName: 'Dạng 1 (NB · Câu 3 TS10): Trọng âm từ 2 âm tiết (Danh/Tính vs Động từ)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định từ loại (N/Adj thường nhấn âm 1; V thường nhấn âm 2).',
              'Kiểm tra âm yếu `/ə/` hoặc nguyên âm dài/đôi (trọng âm **không** bao giờ rơi vào âm `/ə/`!).',
            ],
            examplePromptMd:
              'Chọn từ có trọng âm khác: A. teacher  B. student  C. doctor  D. advice',
            exampleSolutionMd:
              '• \'teacher (1), \'student (1), \'doctor (1).\n• ad\'vice (2 — âm đầu `/əd/` chứa `/ə/` yếu).\n→ Chọn **D. advice**.',
            practiceItems: [
              {
                id: 'g9-anh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có trọng âm khác: A. enjoy  B. collect  C. decide  D. visit',
                hintMd: '3 động từ nhấn âm 2, động từ nào tận cùng `-it` nhấn âm 1?',
                expectedAnswer: 'D',
                solutionMd: 'en\'joy (2), col\'lect (2), de\'cide (2); **\'visit** (1) → Chọn **D**.',
              },
              {
                id: 'g9-anh-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có trọng âm khác: A. happy  B. clever  C. polite  D. modern',
                hintMd: 'Tìm tính từ có nguyên âm đôi `/aɪ/` ở âm tiết thứ hai.',
                expectedAnswer: 'C',
                solutionMd: '\'happy (1), \'clever (1), \'modern (1); **po\'lite** (2) → Chọn **C**.',
              },
            ],
          },
          {
            id: 'g9-anh-c1-l2-d2',
            typeName: 'Dạng 2 (TH · Câu 4 TS10): Từ 3+ âm tiết có hậu tố -tion, -ic, -ity, -y',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhìn đuôi từ trước tiên: thấy `-tion/-ic` chấm ngay âm liền trước; thấy `-ity/-gy/-phy` đếm ngược 3 âm từ cuối.',
              'Hậu tố/tiền tố **không làm đổi trọng âm gốc**: `-ful, -less, -ment, -ness, -ly, -er, -ing, un-, im-, dis-` (VD: `\'beauty → \'beautiful`).',
            ],
            examplePromptMd:
              'Chọn từ có trọng âm khác: A. historic  B. pollution  C. tradition  D. national',
            exampleSolutionMd:
              '• his\'toric (2), pol\'lution (2), tra\'dition (2).\n• \'national (1 — gốc `\'nation` + `-al` không đổi trọng âm).\n→ Chọn **D. national**.',
            practiceItems: [
              {
                id: 'g9-anh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có trọng âm khác: A. activity  B. community  C. ability  D. celebrate',
                hintMd: 'Cả 4 từ đều áp dụng quy tắc đếm ngược 3 âm từ cuối! Đếm số âm tiết của mỗi từ.',
                expectedAnswer: 'D',
                solutionMd: 'ac-\'ti-vi-ty (2), com-\'mu-ni-ty (2), a-\'bi-li-ty (2); **\'ce-le-brate** (1) → Chọn **D**.',
              },
              {
                id: 'g9-anh-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có trọng âm khác: A. economic  B. scientific  C. historic  D. electronic',
                hintMd: 'Cả 4 đều nhấn ngay trước `-ic`, hãy đếm âm tiết đó nằm ở vị trí thứ mấy từ đầu!',
                expectedAnswer: 'C',
                solutionMd: 'e-co-\'no-mic (3), sci-en-\'ti-fic (3), e-lec-\'tro-nic (3); **his-\'to-ric** (2) → Chọn **C**.',
              },
            ],
          },
          {
            id: 'g9-anh-c1-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Hậu tố nhận trọng âm (-ee, -eer, -ese) & Ngoại lệ tủ TP.HCM',
            level: 'NANG_CAO',
            methodSteps: [
              'Nhấn **CHÍNH NÓ** với các đuôi: `-ee, -eer, -ese, -ette, -oo, -oon, -ique` (`volun\'teer, Vietna\'mese, bam\'boo, u\'nique`).',
              'Thuộc bảng ngoại lệ cực hay ra ở TP.HCM: Danh từ nhấn âm 2 (`ma\'chine, ho\'tel, po\'lice, re\'sult, ad\'vice, de\'sign, ba\'lloon`); Động từ nhấn âm 1 (`\'answer, \'happen, \'open, \'listen, \'offer, \'promise`).',
            ],
            examplePromptMd:
              'Chọn từ có trọng âm khác: A. engineer  B. volunteer  C. Vietnamese  D. committee',
            exampleSolutionMd:
              '• engi\'neer (3), volun\'teer (3), Vietna\'mese (3).\n• com\'mittee (2 — ngoại lệ đặc biệt của đuôi `-ee`!).\n→ Chọn **D. committee**.',
            practiceItems: [
              {
                id: 'g9-anh-c1-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có trọng âm khác: A. machine  B. hotel  C. police  D. market',
                hintMd: '3 danh từ ngoại lệ nhấn âm 2, danh từ còn lại theo quy tắc chuẩn âm 1.',
                expectedAnswer: 'D',
                solutionMd: 'ma\'chine (2), ho\'tel (2), po\'lice (2); **\'market** (1) → Chọn **D**.',
              },
              {
                id: 'g9-anh-c1-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D) có trọng âm khác: A. answer  B. happen  C. open  D. begin',
                hintMd: '3 động từ kết thúc `-er/-en` nhấn âm 1, từ nào nhấn âm 2?',
                expectedAnswer: 'D',
                solutionMd: '\'answer (1), \'happen (1), \'open (1); **be\'gin** (2) → Chọn **D**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MẸO ĐÁNH DẤU SẮC – HUYỀN',
          title: 'Thêm dấu SẮC vào âm nhấn, dấu HUYỀN vào âm còn lại để nghe ra ngay!',
          standardTime: '1 phút',
          proTime: '12 giây',
          standardMd: 'Đọc đều đều không ngữ điệu nên cả 4 đáp án nghe giống hệt nhau.',
          proMd: 'Thử đọc to trong đầu hai kiểu: *pô-lít* (po\'lice ✓) vs *pó-lịt* (✗); *tê-lê-ví-sần* vs *té-lơ-vi-giần* (\'television ✓). Kết hợp quy tắc đuôi `-tion/-ic/-ity` bảo đảm đúng 100% Câu 3–4!',
          traps: [
            'Quên 2 ngoại lệ của đuôi `-ee`: **`\'coffee`** (1) và **`com\'mittee`** (2) không nhấn vào `-ee`!',
            'Nhầm số thứ tự trọng âm khi cùng đuôi `-ic` nhưng khác tổng số âm tiết (`his\'toric` = âm 2 vs `eco\'nomic` = âm 3).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c1-l2-q1',
            questionMd: 'Trọng âm của từ **`environment`** rơi vào âm tiết thứ mấy?',
            options: ['Âm tiết thứ 2 (`en-\'vi-ron-ment`)', 'Âm tiết thứ 1', 'Âm tiết thứ 3', 'Âm tiết thứ 4'],
            correctIdx: 0,
            explainMd: 'Gốc là `en\'viron` + hậu tố `-ment` (không đổi trọng âm) → `en-\'vi-ron-ment` (âm 2).',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2: PHẦN 2 TỪ VỰNG, NGỮ PHÁP & GIAO TIẾP (CÂU 5–16 TS10) ====================
  {
    id: 'g9-anh-c2',
    grade: 9,
    semester: 1,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 2,
    titleKntt: 'Phần 2 · Từ vựng, Ngữ pháp & Giao tiếp thực tế (Câu 5–16 TS10 CV 14084)',
    titleCtst: 'Friends Plus 9 · Use of English, Signs & Communication (Câu 5–16 TS10)',
    ctstRef: 'Language Focus · Unit 1–8 Friends Plus 9 TP.HCM',
    lessons: [
      {
        id: 'les-anh9-ts10-nguphap',
        lessonNumber: 1,
        titleKntt: 'Thì · Câu bị động · Câu điều kiện · Mệnh đề quan hệ · Although/Despite · Used to/Wish',
        titleCtst: 'Core Grammar Mastery for HCM Grade 10 Entrance Exam (CV 14084)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Thì trọng tâm:** Hiện tại hoàn thành (`since + mốc`, `for + khoảng`), Quá khứ tiếp diễn cắt ngang Quá khứ đơn (`While + was/were V-ing, S + V2/ed`), và cấu trúc **`used to + V0`** (đã từng) vs **`be/get used to + V-ing`** (quen với).',
          '**Câu điều kiện & Wish:** Loại 1 (`If + HTĐ, S + will/can + V0`); Loại 2 trái hiện tại (`If + QKĐ/were, S + would/could + V0`); **`S + wish + S + V2/ed (were) / would V0`**.',
          '**Mệnh đề quan hệ & Liên từ:** Không dùng **`that`** sau dấu phẩy hoặc giới từ; **`Although / Though / Even though + S + V`** ≠ **`Despite / In spite of + N / V-ing`**.',
        ],
        formulas: [
          {
            label: 'Nhượng bộ & Nguyên nhân',
            latex: '$\\text{Although/Because} + S + V \\quad\\neq\\quad \\text{Despite/Because of} + N / V\\text{-ing}$',
            note: 'Cặp bẫy ra gần như 100% mỗi năm ở Câu 5–12 TP.HCM',
          },
          {
            label: 'Mệnh đề quan hệ không xác định',
            latex: '$\\text{Tên riêng / sở hữu}, \\; \\mathbf{who / which / whose} \\; (\\text{CẤM dùng } \\mathbf{that})$',
            note: 'Có dấu phẩy tuyệt đối loại ngay đáp án `that`',
          },
          {
            label: 'Used to vs Be used to',
            latex: '$\\text{used to} + V_0 \\quad\\neq\\quad \\text{be / get used to} + V\\text{-ing} / N$',
            note: 'Còn `be used to + V0` mang nghĩa bị động "được dùng để"',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c2-l1-d1',
            typeName: 'Dạng 1 (NB–TH): Thì động từ, Used to / Be used to & Câu ước Wish',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gạch chân ngay **từ dấu hiệu thời gian** (`since, for, ago, yesterday, while, at 8 p.m. last night, now`).',
              'Với `wish` ở hiện tại luôn lùi 1 thì (chia `V2/ed`, `were`, `could + V0`).',
            ],
            examplePromptMd:
              'Chọn đáp án đúng: *My father ____ smoke a lot, but now he has given it up.* (A. is used to  B. used to  C. uses to  D. was used to)',
            exampleSolutionMd:
              'Sau chỗ trống là động từ nguyên mẫu **`smoke` ($V_0$)** và nghĩa "đã từng làm trong quá khứ, nay bỏ rồi" → dùng **`used to`**.\n→ Chọn **B. used to**.',
            practiceItems: [
              {
                id: 'g9-anh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *While we ____ dinner last night, the lights suddenly went out.* (A. have  B. had  C. were having  D. are having)',
                hintMd: 'Hành động đang diễn ra trong quá khứ bị hành động khác (`went out`) cắt ngang.',
                expectedAnswer: 'C',
                solutionMd: 'Dùng Quá khứ tiếp diễn **`were having`** với `while` → Chọn **C**.',
              },
              {
                id: 'g9-anh-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *Lan wishes she ____ taller so she could join the school volleyball team.* (A. is  B. was being  C. were  D. will be)',
                hintMd: 'Câu ước trái với hiện tại dùng quá khứ giả định `were`.',
                expectedAnswer: 'C',
                solutionMd: 'Cấu trúc `S + wish + S + were` cho ước muốn trái hiện tại → Chọn **C**.',
              },
            ],
          },
          {
            id: 'g9-anh-c2-l1-d2',
            typeName: 'Dạng 2 (TH–VD): Câu bị động, Điều kiện loại 1–2 & Mệnh đề quan hệ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bị động: kiểm tra chủ ngữ là **vật/người chịu tác động** và chọn đủ **`be + V3/ed`** đúng thì.',
              'Mệnh đề quan hệ: nhìn từ **ngay trước** (người/vật/có dấu phẩy?) và từ **ngay sau** (`V` → who/which; `N` sở hữu → whose; `S+V` đủ → where/when).',
            ],
            examplePromptMd:
              'Chọn đáp án đúng: *Ho Chi Minh City, ____ is the largest economic hub in Vietnam, attracts millions of tourists.* (A. that  B. which  C. where  D. what)',
            exampleSolutionMd:
              'Có **dấu phẩy** (cấm `that`), thay cho danh từ chỉ vật/địa điểm và ngay sau là **động từ `is`** (cần chủ ngữ, không phải trạng từ `where`) → Chọn **B. which**.',
            practiceItems: [
              {
                id: 'g9-anh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *If I ____ you, I would spend more time practicing listening skills.* (A. am  B. were  C. will be  D. have been)',
                hintMd: 'Vế chính có `would spend` → Câu điều kiện loại 2.',
                expectedAnswer: 'B',
                solutionMd: 'Câu điều kiện loại 2 (`If I were you, S + would V0`) → Chọn **B**.',
              },
              {
                id: 'g9-anh-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *The Metro Line 1 ____ by thousands of commuters in Ho Chi Minh City every day.* (A. uses  B. used  C. is used  D. was using)',
                hintMd: 'Chủ ngữ vật (`Metro Line 1`) + `by` + `every day` → Bị động Hiện tại đơn.',
                expectedAnswer: 'C',
                solutionMd: 'Bị động hiện tại đơn: `is/am/are + V3/ed` → **`is used`** → Chọn **C**.',
              },
            ],
          },
          {
            id: 'g9-anh-c2-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Although/Despite, Because/Because of & Bẫy Câu hỏi đuôi',
            level: 'NANG_CAO',
            methodSteps: [
              'Đếm ngay sau chỗ trống xem có **động từ chia thì ($S + V$)** hay chỉ là **cụm danh từ / `V-ing`**.',
              'Câu hỏi đuôi: chú ý các bẫy đặc biệt: `I am → aren\'t I?`, `Let\'s → shall we?`, `never/seldom/hardly → đuôi khẳng định`, `Nobody/Everyone → đại từ they`.',
            ],
            examplePromptMd:
              'Chọn đáp án đúng: *____ the heavy rain, all students arrived at the exam hall on time.* (A. Although  B. Even though  C. Despite  D. Because of)',
            exampleSolutionMd:
              'Sau chỗ trống là cụm danh từ **`the heavy rain`** (loại A, B). Xét nghĩa tương phản ("mưa to — vẫn đến đúng giờ") → loại `Because of`, chọn **C. Despite**.',
            practiceItems: [
              {
                id: 'g9-anh-c2-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *She rarely misses a morning jog in Tao Dan Park, ____?* (A. doesn\'t she  B. does she  C. isn\'t she  D. did she)',
                hintMd: 'Từ `rarely` mang nghĩa phủ định → câu hỏi đuôi phải ở dạng khẳng định!',
                expectedAnswer: 'B',
                solutionMd: '`rarely` mang nghĩa phủ định + động từ thường HTĐ `misses` → đuôi khẳng định **`does she`** → Chọn **B**.',
              },
              {
                id: 'g9-anh-c2-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *The boy ____ bicycle was stolen yesterday reported it to the police.* (A. who  B. whom  C. which  D. whose)',
                hintMd: 'Ngay sau chỗ trống là danh từ `bicycle` thuộc quyền sở hữu của `The boy`.',
                expectedAnswer: 'D',
                solutionMd: 'Chỉ sở hữu (*chiếc xe đạp của cậu bé*) → **`whose + N`** → Chọn **D**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'LOẠI TRỪ NGỮ PHÁP 5 GIÂY',
          title: 'Kiểm tra Dấu phẩy + Động từ chia thì trước khi dịch nghĩa',
          standardTime: '1 phút / câu',
          proTime: '15 giây / câu',
          standardMd: 'Dịch cả câu dài sang tiếng Việt rồi chọn theo cảm giác "nghe xuôi tai".',
          proMd: 'Nhìn cấu trúc trong 3 giây: thấy dấu phẩy loại ngay `that`; thấy cụm N loại ngay `Although/Because`; thấy `where` mà sau chỗ trống là động từ `is/was` → loại ngay `where`, chọn `which`!',
          traps: [
            'Thấy danh từ chỉ nơi chốn (*Ho Chi Minh City, the school*) là chọn vội `where` mà không nhìn phía sau có động từ `is/has` (lúc đó phải dùng **`which`**!).',
            'Nhầm `Despite of` (SAI ngữ pháp! Chỉ có **`Despite`** hoặc **`In spite of`**).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c2-l1-q1',
            questionMd: 'Chọn từ thích hợp: *____ it was raining heavily, they continued the outdoor match.*',
            options: ['Although', 'Despite', 'In spite of', 'Because of'],
            correctIdx: 0,
            explainMd: 'Sau chỗ trống là mệnh đề `it was raining` ($S + V$) và hai vế tương phản → dùng **`Although`**.',
          },
        ],
      },
      {
        id: 'g9-anh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Cụm động từ (Phrasal Verbs), Biển báo thực tế TP.HCM & Giao tiếp (Câu 13–16 TS10)',
        titleCtst: 'Phrasal Verbs, Public Signs & Everyday Exchanges',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Top Phrasal Verbs tủ lớp 9:** `turn on/off/down/up`, `look after` (chăm sóc), `look for` (tìm kiếm), `look up` (tra cứu), `look forward to + V-ing` (mong đợi), `put off` (trì hoãn), `give up` (từ bỏ), `go on` (tiếp tục), `run out of` (hết sạch), `set up` (thành lập), `pass down` (truyền lại).',
          '**Biển báo & Thông báo (Câu 15–16 TS10):** Luôn phân biệt 3 nhóm ý chính: **Cấm (`must not / prohibited / No + V-ing`)**, **Bắt buộc (`must / required`)**, và **Cảnh báo/Hướng dẫn (`be careful / watch out / only for...`)**.',
          '**Giao tiếp tình huống:** Đáp lại lời khen (`Thank you. That\'s very nice of you`), lời cảm ơn (`You\'re welcome / Don\'t mention it`), lời xin lỗi (`Never mind / That\'s all right`), lời đề nghị (`Yes, I\'d love to / That\'s a great idea`).',
        ],
        formulas: [
          {
            label: 'Nhận diện Biển báo giao thông / công cộng',
            latex: '$\\text{Gạch chéo đỏ} \\to \\text{Prohibited / Mustn\'t} \\quad|\\quad \\text{Tam giác vàng} \\to \\text{Warning / Watch out}$',
            note: 'Đọc kĩ từ phủ định `not / only / except` trong 4 đáp án A, B, C, D',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c2-l2-d1',
            typeName: 'Dạng 1 (TH): Cụm động từ (Phrasal Verbs) thường xuất hiện trong đề TP.HCM',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc từ khóa ngữ cảnh xung quanh (VD: `dictionary` → `look up`; `energy/lights` → `turn off`; `smoking` → `give up`).',
              'Phân biệt các cụm có cùng động từ gốc như `look after / look for / look up / look forward to`.',
            ],
            examplePromptMd:
              'Chọn đáp án đúng: *Remember to ____ the lights before leaving the classroom to save electricity.* (A. turn on  B. turn off  C. look after  D. go on)',
            exampleSolutionMd:
              'Ngữ cảnh **`save electricity`** (tiết kiệm điện) + **`leaving the classroom`** → tắt đèn **`turn off`**.\n→ Chọn **B. turn off**.',
            practiceItems: [
              {
                id: 'g9-anh-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *If you don\'t know the meaning of a new word, you can ____ it ____ in a dictionary.* (A. look / after  B. look / up  C. turn / down  D. put / off)',
                hintMd: 'Tra cứu từ mới trong từ điển dùng cụm nào?',
                expectedAnswer: 'B',
                solutionMd: '`look up` = tra cứu (từ điển, thông tin) → Chọn **B**.',
              },
              {
                id: 'g9-anh-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *The football match was ____ until next Sunday because of the storm.* (A. put off  B. turned on  C. gone on  D. taken off)',
                hintMd: 'Cụm động từ đồng nghĩa với `postponed / delayed` (hoãn lại).',
                expectedAnswer: 'A',
                solutionMd: '`put off` = trì hoãn (= postpone) → Chọn **A**.',
              },
            ],
          },
          {
            id: 'g9-anh-c2-l2-d2',
            typeName: 'Dạng 2 (VD · Câu 15–16 TS10): Đọc hiểu Biển báo & Thông báo thực tế TP.HCM',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định đối tượng áp dụng (người đi bộ, xe máy, hành khách Metro, học sinh) và mức độ bắt buộc (`must / mustn\'t / can / should`).',
              'Đối chiếu từng chữ trên biển báo với từ đồng nghĩa ở đáp án (`litter = drop trash`, `pedestrians = people walking`, `authorized = permitted`).',
            ],
            examplePromptMd:
              'Biển báo tại ga Metro ghi: **"NO FOOD OR DRINK ON THE TRAIN"**. Ý nghĩa đúng nhất là gì?\nA. You can buy snacks inside the train.\nB. Eating and drinking are not allowed on the train.\nC. Food and drink are free for passengers.\nD. You must bring your own water on the train.',
            exampleSolutionMd:
              '`NO FOOD OR DRINK` = không được ăn uống = **`not allowed`** → Chọn **B**.',
            practiceItems: [
              {
                id: 'g9-anh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Biển cảnh báo ghi: **"CAUTION: WET FLOOR"**. Chọn đáp án đúng nhất (A, B, C hoặc D):\nA. You must wash the floor here.\nB. You should walk carefully because the floor is slippery.\nC. Swimming is allowed in this area.\nD. Nobody is allowed to enter the building.',
                hintMd: '`CAUTION` = cẩn thận; `WET FLOOR` = sàn ướt dễ trơn trượt.',
                expectedAnswer: 'B',
                solutionMd: 'Biển cảnh báo sàn ướt nhắc mọi người đi cẩn thận vì trơn trượt (`slippery`) → Chọn **B**.',
              },
              {
                id: 'g9-anh-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Thông báo ghi: **"STAFF ONLY — AUTHORIZED PERSONNEL"**. Chọn đáp án đúng nhất (A, B, C hoặc D):\nA. Customers can enter at any time.\nB. Only employees are allowed to enter this area.\nC. All visitors must buy a ticket first.\nD. The shop is closed for lunch.',
                hintMd: '`STAFF ONLY` = chỉ dành cho nhân viên (`employees`).',
                expectedAnswer: 'B',
                solutionMd: 'Chỉ nhân viên được phép vào khu vực này → Chọn **B**.',
              },
            ],
          },
          {
            id: 'g9-anh-c2-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Giao tiếp lịch sự & Bẫy văn hóa Anh–Việt',
            level: 'NANG_CAO',
            methodSteps: [
              'Đọc rõ lời thoại trước (lời khen, lời mời, câu hỏi xin phép `Would you mind...?`) để chọn phản hồi tự nhiên theo chuẩn tiếng Anh.',
              'Đặc biệt lưu ý **`Would you mind + V-ing / if I...`** muốn đồng ý giúp phải trả lời **PHỦ ĐỊNH** (`No, not at all / Of course not` = không phiền đâu!).',
            ],
            examplePromptMd:
              'Minh: *"Would you mind opening the window? It\'s quite hot in here."* — Hoa: *"____"*\nA. Yes, I would.  B. Not at all. I\'ll do it right away.  C. Yes, please.  D. Never mind.',
            exampleSolutionMd:
              'Câu hỏi "Bạn có phiền mở cửa sổ không?" → đồng ý giúp phải nói "Không phiền chút nào" (**`Not at all`**) → Chọn **B**.',
            practiceItems: [
              {
                id: 'g9-anh-c2-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): Nam: *"Congratulations on winning first prize in the English contest!"* — Mai: *"____"*\nA. You\'re welcome.  B. That\'s very kind of you. Thank you!  C. Never mind.  D. Don\'t mention it.',
                hintMd: 'Khi nhận lời chúc mừng/khen ngợi, ta cảm ơn lịch sự chứ không nói *You\'re welcome*.',
                expectedAnswer: 'B',
                solutionMd: 'Đáp lại lời chúc mừng: **`That\'s very kind of you. Thank you!`** → Chọn **B**.',
              },
              {
                id: 'g9-anh-c2-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): Lan: *"Why don\'t we organize a clean-up day at our school?"* — Tuan: *"____"*\nA. That\'s a great idea!  B. Yes, I do.  C. You\'re welcome.  D. Not at all.',
                hintMd: '`Why don\'t we...` là lời đề nghị/gợi ý (= Let\'s...).',
                expectedAnswer: 'A',
                solutionMd: 'Tán thành lời gợi ý: **`That\'s a great idea!`** → Chọn **A**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY GIAO TIẾP KINH ĐIỂN',
          title: 'Tránh 3 câu trả lời sai do dịch từng chữ từ tiếng Việt',
          standardTime: '45 giây',
          proTime: '10 giây',
          standardMd: 'Thấy lời khen *What a nice dress!* lại chọn *"No, it\'s cheap"* (khiêm tốn kiểu Việt) hoặc thấy *Would you mind...?* chọn *"Yes, I do"*.',
          proMd: 'Nhớ 3 cặp bất di bất dịch: (1) **Khen/Chúc mừng** → `Thank you. I\'m glad you like it`; (2) **Would you mind...?** → `Not at all / Of course not`; (3) **Thank you** → `You\'re welcome / My pleasure` (KHÔNG dùng `Never mind`!).',
          traps: [
            'Nhầm `Never mind` (dùng đáp lời XIN LỖI) với `Don\'t mention it` (dùng đáp lời CẢM ƠN).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c2-l2-q1',
            questionMd: 'Cụm động từ nào có nghĩa là **"chăm sóc"** (bằng nghĩa `take care of`)?',
            options: ['look after', 'look for', 'look up', 'look out'],
            correctIdx: 0,
            explainMd: '`look after` = take care of (chăm sóc); `look for` = tìm kiếm; `look up` = tra cứu; `look out` = coi chừng.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 3: PHẦN 4 ĐỌC HIỂU (CÂU 17–28 TS10) ====================
  {
    id: 'g9-anh-c3',
    grade: 9,
    semester: 2,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 3,
    titleKntt: 'Phần 4 · Đọc hiểu (Guided Cloze 80–100 chữ & Reading 180–200 chữ — Câu 17–28 TS10)',
    titleCtst: 'Friends Plus 9 · Guided Cloze & Reading Comprehension (Câu 17–28 TS10)',
    ctstRef: 'Reading Skills · CV 14084/SGDĐT-QLCL TP.HCM',
    lessons: [
      {
        id: 'les-anh9-ts10-dochieu',
        lessonNumber: 1,
        titleKntt: 'Chiến thuật điền từ Guided Cloze 80–100 chữ (Câu 17–22 TS10)',
        titleCtst: 'Guided Cloze Test Mastery (80–100 Words · 6 Questions)',
        estimatedMinutes: 5,
        summaryBullets: [
          'Theo **CV 14084**, bài Guided Cloze dài **80–100 chữ** gồm **6 câu (Câu 17–22 · 1,5đ)** kiểm tra xen kẽ: **ngữ pháp** (giới từ, đại từ quan hệ, liên từ, lượng từ) và **từ vựng/collocation** theo ngữ cảnh.',
          'Quy trình 3 bước chuẩn: **(1) Đọc lướt 15 giây lấy chủ đề chung** → **(2) Khoanh tròn 2–3 chữ ngay trước và ngay sau ô trống** → **(3) Chọn theo ngữ pháp trước, rồi kiểm tra sắc thái nghĩa cả câu**.',
          'Đừng bao giờ dịch từng từ quá chậm; hãy săn ngay các cụm cố định (**collocations**): `take part in, make a decision, pay attention to, have an impact on, be aware of, protect ... from`.',
        ],
        formulas: [
          {
            label: 'Khung quét 3 chữ quanh ô trống',
            latex: '$\\text{[Từ trước ô trống]} + \\underline{\\text{ ? }} + \\text{[Giới từ / Danh từ / Động từ sau ô trống]}$',
            note: '70% đáp án Cloze lộ diện ngay nhờ giới từ đứng sau (VD: `____ in` → participate/take part)',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c3-l1-d1',
            typeName: 'Dạng 1 (NB–TH): Điền Giới từ, Liên từ & Đại từ quan hệ trong đoạn Cloze',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhìn 4 đáp án trước: nếu là 4 liên từ (`and, but, however, because`) → đọc 2 vế câu để xem quan hệ **bổ sung, tương phản hay nhân quả**.',
              'Nếu là 4 giới từ (`in, on, at, for, to, with`) → kiểm tra động từ/tính từ đi kèm phía trước.',
            ],
            examplePromptMd:
              'Đoạn Cloze: *"Solar energy is clean and renewable; (17) ____, installing solar panels can be quite expensive at first."* (A. therefore  B. however  C. because  D. moreover)',
            exampleSolutionMd:
              'Vế 1 khen ưu điểm (`clean and renewable`), vế 2 nêu nhược điểm (`expensive`), lại đứng giữa dấu `;` và dấu `,` → liên từ tương phản **`however`**.\n→ Chọn **B. however**.',
            practiceItems: [
              {
                id: 'g9-anh-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Điền từ vào chỗ trống (A, B, C hoặc D): *"Students should take part ____ volunteer activities to help their local community."* (A. on  B. at  C. in  D. with)',
                hintMd: 'Cụm cố định mang nghĩa "tham gia vào": `take part + ?`.',
                expectedAnswer: 'C',
                solutionMd: '`take part in` = participate in (tham gia) → Chọn **C**.',
              },
              {
                id: 'g9-anh-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Điền từ vào chỗ trống (A, B, C hoặc D): *"Cycling is a healthy habit ____ helps reduce air pollution in big cities."* (A. who  B. which  C. where  D. whose)',
                hintMd: 'Thay thế cho danh từ chỉ vật (`a healthy habit`) và làm chủ ngữ cho `helps`.',
                expectedAnswer: 'B',
                solutionMd: 'Đại từ quan hệ chỉ vật làm chủ ngữ → **`which`** → Chọn **B**.',
              },
            ],
          },
          {
            id: 'g9-anh-c3-l1-d2',
            typeName: 'Dạng 2 (VD): Điền Từ vựng theo ngữ cảnh & Collocations phổ biến',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định chủ đề bài đọc (Môi trường, Công nghệ, Du lịch TP.HCM, Sức khỏe, Giáo dục) để loại từ lạc chủ đề.',
              'Ghép từng đáp án với danh từ phía sau để kiểm tra xem có tạo thành cụm tự nhiên không (VD: `save energy`, `reduce waste`, `raise awareness`).',
            ],
            examplePromptMd:
              'Đoạn Cloze: *"The city launched a green campaign to ____ public awareness of plastic waste."* (A. rise  B. raise  C. lift  D. grow)',
            exampleSolutionMd:
              'Collocation chuẩn: **`raise awareness (of)`** = nâng cao nhận thức (ngoại động từ, khác `rise` là nội động từ).\n→ Chọn **B. raise**.',
            practiceItems: [
              {
                id: 'g9-anh-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *"Using public transport can ____ a big difference to reducing traffic jams."* (A. do  B. make  C. take  D. get)',
                hintMd: 'Collocation chuẩn "tạo ra sự khác biệt": `____ a difference`.',
                expectedAnswer: 'B',
                solutionMd: '`make a difference` = tạo ra sự khác biệt → Chọn **B**.',
              },
              {
                id: 'g9-anh-c3-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *"Teenagers should ____ attention to getting enough sleep before exams."* (A. pay  B. give  C. spend  D. put)',
                hintMd: 'Collocation chuẩn "chú ý tới": `____ attention to`.',
                expectedAnswer: 'A',
                solutionMd: '`pay attention to` = chú ý đến → Chọn **A**.',
              },
            ],
          },
          {
            id: 'g9-anh-c3-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Phân biệt lượng từ & từ dễ nhầm (other/another, spend/take, few/little)',
            level: 'NANG_CAO',
            methodSteps: [
              'Kiểm tra danh từ sau chỗ trống là **đếm được số ít**, **đếm được số nhiều**, hay **không đếm được**.',
              'Nhớ cặp công thức: `another + N số ít`, `other + N số nhiều/không đếm được`; `many/a few + N số nhiều`, `much/a little + N không đếm được`; `spend + time + V-ing` vs `It takes + time + to V`.',
            ],
            examplePromptMd:
              'Đoạn Cloze: *"Many young people ____ hours every day scrolling through short videos on social media."* (A. take  B. spend  C. cost  D. use)',
            exampleSolutionMd:
              'Chủ ngữ là người (`Many young people`) + khoảng thời gian (`hours`) + **`V-ing` (`scrolling`)** → dùng **`spend`**.\n→ Chọn **B. spend**.',
            practiceItems: [
              {
                id: 'g9-anh-c3-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *"Besides English, students can learn ____ foreign languages such as Japanese or French."* (A. another  B. other  C. others  D. the other)',
                hintMd: 'Sau chỗ trống là danh từ số nhiều `foreign languages`.',
                expectedAnswer: 'B',
                solutionMd: '`other + N số nhiều` (`other foreign languages`); `another` chỉ đi với N số ít → Chọn **B**.',
              },
              {
                id: 'g9-anh-c3-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Chọn đáp án (A, B, C hoặc D): *"There is very ____ water left in the bottle, so we need to buy some more."* (A. few  B. many  C. little  D. several)',
                hintMd: '`water` là danh từ không đếm được.',
                expectedAnswer: 'C',
                solutionMd: '`little` đi với danh từ không đếm được (`water`) mang nghĩa "rất ít, gần như không đủ" → Chọn **C**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC CỬA SỔ 5 TỪ',
          title: 'Giải quyết 4/6 câu Guided Cloze không cần dịch hết bài',
          standardTime: '8 phút',
          proTime: '4 phút',
          standardMd: 'Ngồi dịch từng câu trong đoạn 100 chữ từ đầu đến cuối rồi mới quay lại chọn đáp án.',
          proMd: 'Làm các câu **ngữ pháp/giới từ/đại từ quan hệ** trước bằng cách nhìn đúng 2 từ trước + 2 từ sau ô trống; sau đó mới dành thời gian đọc nối mạch câu cho 2 câu từ vựng/liên từ.',
          traps: [
            'Chọn `however` khi không có dấu phẩy và nối 2 mệnh đề trực tiếp (lúc đó phải dùng **`but`**!).',
            'Chọn `another` trước danh từ số nhiều (sai! `another` chỉ đi với danh từ số ít).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c3-l1-q1',
            questionMd: 'Cụm từ nào sau đây đúng chuẩn collocation tiếng Anh?',
            options: ['make a decision', 'do a decision', 'take a decision on doing nothing', 'have a decide'],
            correctIdx: 0,
            explainMd: 'Cụm cố định chuẩn là **`make a decision`** (= decide).',
          },
        ],
      },
      {
        id: 'g9-anh-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Đọc hiểu True/False & Ý chính / Từ tham chiếu đoạn 180–200 chữ (Câu 23–28 TS10)',
        titleCtst: 'Reading Comprehension (180–200 Words · True/False & MCQ)',
        estimatedMinutes: 5,
        summaryBullets: [
          'Cấu trúc chuẩn **CV 14084 TP.HCM** cho đoạn văn **180–200 chữ (6 câu · 1,5đ)**: **4 câu True/False (Câu 23–26)** + **2 câu Trắc nghiệm 4 chọn 1 (Câu 27–28)** hỏi về ý chính (`main idea`), chi tiết suy luận hoặc từ tham chiếu (`it/they/this`).',
          'Bí quyết làm **True/False**: Gạch chân từ khóa đặc biệt (tên riêng, năm, con số, từ cực đoan `only, all, never, always, most`), quét tìm đúng câu chứa thông tin trong bài rồi so **Paraphrase** (cùng nghĩa → TRUE; trái nghĩa/sai số liệu → FALSE).',
          'Với câu hỏi **Ý chính (Main Idea)**: Đọc câu đầu tiên của đoạn 1 + câu chủ đề các đoạn giữa; **loại ngay đáp án quá hẹp** (chỉ nói 1 chi tiết nhỏ) hoặc **quá rộng** (không có trong bài).',
        ],
        formulas: [
          {
            label: 'Công thức kiểm tra True / False không bị lừa',
            latex: '$\\text{Từ khóa câu hỏi} \\xrightarrow{\\text{Scan}} \\text{Câu gốc trong bài} \\xrightarrow{\\text{So sánh nghĩa + từ phủ định}} \\text{TRUE / FALSE}$',
            note: 'Cẩn thận các cặp từ trái nghĩa ngầm: `cheap ≠ expensive`, `increase ≠ reduce`, `rarely ≠ often`',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c3-l2-d1',
            typeName: 'Dạng 1 (TH · Câu 23–26 TS10): Kỹ thuật Scanning xử lí True / False',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc câu phát biểu True/False trước, gạch chân danh từ riêng, số liệu, động từ chính.',
              'Quét mắt dọc theo bài đọc tìm đúng câu chứa từ khóa đó hoặc từ đồng nghĩa, đối chiếu 1-1 để kết luận `TRUE` hay `FALSE`.',
            ],
            examplePromptMd:
              'Đoạn văn: *"Opened in late 2024, Ho Chi Minh City\'s Metro Line 1 connects Ben Thanh Market in the city center with Suoi Tien Theme Park, covering nearly 20 kilometers with 14 stations."*\nPhát biểu: *Metro Line 1 has forty stations in total.* → **TRUE hay FALSE?**',
            exampleSolutionMd:
              'Bài viết ghi **`14 stations`** (fourteen), phát biểu ghi **`forty`** (40) → sai số liệu → **FALSE**.',
            practiceItems: [
              {
                id: 'g9-anh-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Đọc trích đoạn: *"Regular exercise not only strengthens the heart but also improves students\' concentration and sleep quality."*\nPhát biểu: *Doing exercise regularly can help students focus better and sleep well.* Trả lời **TRUE** hoặc **FALSE**:',
                hintMd: 'So sánh cặp đồng nghĩa: `improves concentration = focus better`, `sleep quality = sleep well`.',
                expectedAnswer: 'TRUE',
                solutionMd: 'Cả hai ý đều khớp hoàn toàn bằng cách diễn đạt đồng nghĩa (paraphrase) → **TRUE**.',
              },
              {
                id: 'g9-anh-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Đọc trích đoạn: *"Although paper bags are more eco-friendly than plastic ones, producing them still requires a large amount of water and trees."*\nPhát biểu: *Making paper bags uses no natural resources at all.* Trả lời **TRUE** hoặc **FALSE**:',
                hintMd: 'Chú ý cụm `requires a large amount of water and trees` đối lập với `no natural resources`.',
                expectedAnswer: 'FALSE',
                solutionMd: 'Sản xuất túi giấy vẫn cần rất nhiều nước và cây cối → phát biểu nói không tốn tài nguyên là **FALSE**.',
              },
            ],
          },
          {
            id: 'g9-anh-c3-l2-d2',
            typeName: 'Dạng 2 (VD · Câu 27 TS10): Câu hỏi Từ tham chiếu (Reference) & Từ đồng nghĩa',
            level: 'VAN_DUNG',
            methodSteps: [
              'Với câu hỏi *"The word **they/it/this** in line X refers to..."*: đọc **câu ngay trước nó** (hoặc vế trước cùng câu), kiểm tra số ít (`it/this`) hay số nhiều (`they/them/these`).',
              'Thay thử từng đáp án vào vị trí đại từ đó: câu nào có nghĩa logic nhất là đáp án đúng.',
            ],
            examplePromptMd:
              'Trích đoạn: *"Many urban parks in Ho Chi Minh City have planted hundreds of new trees. **They** help lower street temperatures during hot months."*\nTừ **"They"** ám chỉ gì? (A. urban parks  B. new trees  C. street temperatures  D. hot months)',
            exampleSolutionMd:
              'Chủ thể trực tiếp giúp hạ nhiệt độ đường phố là **`hundreds of new trees`** (đứng ngay cuối câu trước, số nhiều) → Chọn **B. new trees**.',
            practiceItems: [
              {
                id: 'g9-anh-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Trích đoạn: *"Teenagers love using smartphones to connect with friends, yet spending too much time on **them** may harm their eyesight."*\nTừ **"them"** chỉ đối tượng nào? (A. teenagers  B. friends  C. smartphones  D. eyesight)',
                hintMd: 'Hành động `spending too much time on ____` (dành quá nhiều thời gian trên thiết bị nào?).',
                expectedAnswer: 'C',
                solutionMd: 'Dành quá nhiều thời gian sử dụng **smartphones** gây hại mắt → Chọn **C**.',
              },
              {
                id: 'g9-anh-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Trích đoạn: *"To protect the environment, citizens are encouraged to **reduce** single-use plastics."*\nTừ **"reduce"** gần nghĩa nhất với từ nào? (A. increase  B. cut down on  C. throw away  D. produce)',
                hintMd: '`reduce` = cắt giảm, làm ít đi.',
                expectedAnswer: 'B',
                solutionMd: '`reduce` = **`cut down on`** (cắt giảm) → Chọn **B**.',
              },
            ],
          },
          {
            id: 'g9-anh-c3-l2-d3',
            typeName: 'Dạng 3 (Nâng cao · Câu 28 TS10): Câu hỏi Ý chính (Main Idea) & Bẫy từ cực đoan',
            level: 'NANG_CAO',
            methodSteps: [
              'Tìm từ khóa lặp lại xuyên suốt cả 2–3 đoạn văn để chốt **chủ đề bao quát** (`What is the passage mainly about?`).',
              'Cảnh giác cao độ với các đáp án chứa từ tuyệt đối hóa **`only, never, all, must always, completely`** — 85% là đáp án bẫy!',
            ],
            examplePromptMd:
              'Đoạn văn nói về việc học sinh dùng AI để tra cứu từ vựng, luyện phát âm, nhưng cảnh báo không nên chép nguyên bài làm mà cần tư duy độc lập.\nTiêu đề phù hợp nhất là gì?\nA. AI Should Be Banned Completely in Schools\nB. The History of Computer Science\nC. Using AI Wisely in Student Learning\nD. How to Build an AI Chatbot',
            exampleSolutionMd:
              'A quá cực đoan (`Banned Completely`), B & D lạc đề. C bao quát đủ 2 mặt lợi ích + cách dùng thông minh → Chọn **C**.',
            practiceItems: [
              {
                id: 'g9-anh-c3-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Trích đoạn: *"Community libraries are no longer just quiet rooms full of printed books. Today, many libraries also offer free Wi-Fi, coding workshops, and group study spaces for local residents."*\nÝ chính của đoạn văn là gì (A, B, C hoặc D)?\nA. Printed books are disappearing completely.\nB. Modern community libraries provide diverse services beyond books.\nC. Free Wi-Fi is expensive for libraries.\nD. Only students can visit community libraries.',
                hintMd: 'Loại đáp án chứa từ cực đoan (`completely`, `Only`) và chi tiết không có trong bài.',
                expectedAnswer: 'B',
                solutionMd: 'Đoạn văn nhấn mạnh thư viện hiện đại mở rộng nhiều dịch vụ đa dạng ngoài sách giấy → Chọn **B**.',
              },
              {
                id: 'g9-anh-c3-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Từ trích đoạn thư viện ở câu trên, câu nào sau đây **KHÔNG ĐÚNG (NOT mentioned / NOT true)**? (A, B, C hoặc D):\nA. Some libraries offer coding workshops.\nB. Local residents can use group study spaces.\nC. Libraries still only allow people to read printed books in silence.\nD. Free Wi-Fi is available in many libraries today.',
                hintMd: 'Tìm câu mâu thuẫn trực tiếp với cụm `no longer just quiet rooms full of printed books`.',
                expectedAnswer: 'C',
                solutionMd: 'Bài nói thư viện **không còn chỉ là** phòng im lặng đọc sách giấy → câu C nói `still only allow` là sai → Chọn **C**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHIẾN THUẬT ĐỌC NGƯỢC',
          title: 'Đọc 4 câu True/False trước khi đọc bài — Giảm 50% thời gian đọc hiểu',
          standardTime: '10 phút',
          proTime: '5 phút',
          standardMd: 'Đọc từ đầu đến cuối bài 200 chữ rồi đọc câu hỏi lại quên sạch, phải dò lại từ dòng 1.',
          proMd: 'Đọc Câu 23–26 trước, gạch từ khóa → đọc bài văn từ trên xuống và **trả lời cuốn chiếu từng câu** (đề TP.HCM thường sắp xếp Câu 23→26 đúng theo thứ tự từ đầu đến cuối đoạn văn!). Làm Câu 28 (Ý chính) sau cùng khi đã nắm trọn toàn bài.',
          traps: [
            'Suy diễn theo kiến thức ngoài đời thay vì căn cứ 100% vào thông tin trong đoạn văn.',
            'Sập bẫy từ đổi nghĩa nhỏ như `few` (ít) vs `a lot of`, `before` vs `after`, `more than` vs `less than`.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c3-l2-q1',
            questionMd: 'Khi gặp câu hỏi *"What is the best title for the passage?"*, thời điểm làm tối ưu nhất là:',
            options: [
              'Làm sau cùng, sau khi đã hoàn thành các câu chi tiết True/False',
              'Đoán ngay trước khi đọc đoạn văn',
              'Chỉ đọc duy nhất câu cuối cùng của bài',
              'Chọn đáp án dài nhất có chứa từ "always"',
            ],
            correctIdx: 0,
            explainMd: 'Sau khi giải quyết các câu chi tiết, bạn đã hiểu trọn vẹn cấu trúc bài nên chọn Ý chính chuẩn xác nhất.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 4: PHẦN 3 VIẾT (CÂU 29–40 · 3,0đ TS10) ====================
  {
    id: 'g9-anh-c4',
    grade: 9,
    semester: 2,
    subjectCode: 'TIENG_ANH_THCS',
    chapterNumber: 4,
    titleKntt: 'Phần 3 · Viết (Word Form · Tra từ điển Câu 35–36 · Viết lại câu Câu 37–40 — 3,0đ TS10)',
    titleCtst: 'Writing Mastery: Word Formation, Dictionary Entry & Sentence Transformation',
    ctstRef: 'Writing Skills · Đặc sản CV 14084/SGDĐT-QLCL TP.HCM',
    lessons: [
      {
        id: 'les-anh9-ts10-viet',
        lessonNumber: 1,
        titleKntt: 'Kỹ thuật Word Form nhìn từ loại trong 3 giây (Câu 29–34) & Mẹo Tra từ điển Câu 35–36 TP.HCM',
        titleCtst: 'Word Form 3-Second Rules & Dictionary Entry (Câu 29–36 TS10)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Word Form (Câu 29–34 · 1,5đ):** Xác định **4 vị trí vàng** trong 3 giây: **Danh từ (N)** sau `a/an/the, tính từ sở hữu, giới từ, adj`; **Tính từ (Adj)** trước N và sau `be/seem/become/look/make + O`; **Trạng từ (Adv)** bổ nghĩa động từ thường, đứng đầu câu trước dấu phẩy hoặc trước Adj; **Động từ (V)** sau chủ ngữ / `to` / `modal verb`.',
          '**Kiểm tra 3 lớp trước khi chốt đáp án Word Form:** (1) Đúng từ loại → (2) Nghĩa khẳng định hay **phủ định** (`un-, im-, in-, dis-, -less`) → (3) Danh từ **số ít/nhiều (`-s/-es`)** hay Động từ chia đúng **thì (`-s, -ed, V3`)**.',
          '**Đặc sản Câu 35–36 TS10 TP.HCM (Tra từ điển · 0,5đ):** Đề cho ảnh/khung mục từ từ điển (Oxford/Cambridge) và yêu cầu **điền 2 hoặc 3 từ đúng từ khung đó** vào 2 câu cho sẵn. Không tự sáng tạo từ ngoài khung — chỉ săn **cụm in đậm (collocations / idioms / prepositions)** trong khung!',
        ],
        formulas: [
          {
            label: 'Ma trận 4 vị trí Word Form 3 giây',
            latex: '$\\text{a/an/the/my} + \\mathbf{Adj} + \\mathbf{N} \\quad|\\quad \\mathbf{Adv} + \\mathbf{Adj} \\quad|\\quad V_{\\text{thường}} + \\mathbf{Adv}$',
            note: 'Luôn kiểm tra dấu hiệu số nhiều (`many, several, these, are`) và nghĩa phủ định!',
          },
          {
            label: 'Quy trình Câu 35–36 Từ điển TP.HCM',
            latex: '$\\text{Đọc đề (tìm giới từ/động từ neo)} \\to \\text{Quét dòng in đậm trong khung từ điển} \\to \\text{Chép đúng 2–3 từ}$',
            note: 'Chú ý viết đúng chính tả & giới hạn số từ đề yêu cầu (thường "two or three words")',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c4-l1-d1',
            typeName: 'Dạng 1 (NB–TH · Câu 29–32 TS10): Word Form 4 vị trí vàng (N / V / Adj / Adv)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhìn ngay 1 từ đứng trước và 1 từ đứng sau ô trống để chốt từ loại cần điền (`N`, `Adj`, `Adv`, `V`).',
              'Biến đổi từ gốc trong ngoặc bằng hậu tố chuẩn: N (`-tion, -ment, -ness, -ity, -er/-or`), Adj (`-ful, -al, -ous, -ive, -able`), Adv (`-ly`).',
            ],
            examplePromptMd:
              'Chia dạng đúng của từ trong ngoặc: *The local government is taking action to protect the ____ beauty of the area.* (**NATURE**)',
            exampleSolutionMd:
              'Trước ô trống là `the`, sau ô trống là danh từ **`beauty`** → cần **Tính từ (Adj)** đứng trước danh từ → **`natural`**.',
            practiceItems: [
              {
                id: 'g9-anh-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Viết dạng đúng của từ trong ngoặc: *Air ____ is a serious problem in many crowded cities.* (**POLLUTE**)',
                hintMd: 'Đứng trước động từ `is`, ghép với `Air` tạo cụm danh từ chủ ngữ.',
                expectedAnswer: 'pollution',
                solutionMd: 'Cần Danh từ chỉ sự ô nhiễm → **`pollution`** (*Air pollution* = ô nhiễm không khí).',
              },
              {
                id: 'g9-anh-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Viết dạng đúng của từ trong ngoặc: *The tour guide explained the history of Saigon very ____.* (**CLEAR**)',
                hintMd: 'Bổ nghĩa cho động từ thường `explained`, đứng sau `very` → cần Trạng từ.',
                expectedAnswer: 'clearly',
                solutionMd: 'Cần Trạng từ (Adv) bổ nghĩa cho động từ `explained` → **`clearly`**.',
              },
            ],
          },
          {
            id: 'g9-anh-c4-l1-d2',
            typeName: 'Dạng 2 (VD · Câu 33–34 TS10): Word Form bẫy Phủ định, Số nhiều & Phân từ (-ing/-ed)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc trọn cả câu để bắt tín hiệu đối lập (`but, however, unfortunately, never, not`) → thêm tiền tố phủ định (`un-, in-, im-, dis-`) hoặc đuôi `-less`.',
              'Nếu cần Danh từ đếm được sau `many, several, some, one of the` hoặc không có `a/an` → bắt buộc thêm số nhiều **`-s/-es`**! Với tính từ cảm xúc: vật/bản chất dùng **`-ing`**, cảm giác người dùng **`-ed`**.',
            ],
            examplePromptMd:
              'Chia dạng đúng của từ trong ngoặc: *It is ____ to ride a motorbike without wearing a helmet.* (**SAFE**)',
            exampleSolutionMd:
              'Cấu trúc `It is + Adj + to V`. Dịch nghĩa: chạy xe máy **không đội mũ bảo hiểm** là **KHÔNG an toàn** → **`unsafe`** (nhiều bạn mất điểm vì chỉ điền `safe`!).',
            practiceItems: [
              {
                id: 'g9-anh-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Viết dạng đúng của từ trong ngoặc: *____, the outdoor concert had to be canceled due to heavy rain.* (**FORTUNATE**)',
                hintMd: 'Đứng đầu câu trước dấu phẩy (cần Trạng từ) + sự kiện bị hủy vì mưa (nghĩa đáng tiếc, phủ định!).',
                expectedAnswer: 'Unfortunately',
                solutionMd: 'Cần Trạng từ mang nghĩa phủ định đứng đầu câu → **`Unfortunately`**.',
              },
              {
                id: 'g9-anh-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Viết dạng đúng của từ trong ngoặc: *Many ____ from around the world visit Ben Thanh Market every year.* (**TOUR**)',
                hintMd: 'Sau `Many` cần Danh từ chỉ NGƯỜI ở dạng **số nhiều**.',
                expectedAnswer: 'tourists',
                solutionMd: 'Danh từ chỉ du khách số nhiều sau `Many` → **`tourists`**.',
              },
            ],
          },
          {
            id: 'g9-anh-c4-l1-d3',
            typeName: 'Dạng 3 (Đặc sản Câu 35–36 TS10 TP.HCM): Khai thác khung Từ điển (Dictionary Entry)',
            level: 'NANG_CAO',
            methodSteps: [
              'Đọc câu đề bài trước để xác định **từ neo** ngay trước/sau ô trống (VD: động từ, giới từ, danh từ) và số từ tối đa cho phép (**2 hoặc 3 từ**).',
              'Quét nhanh các dòng ví dụ và **cụm từ in đậm** trong khung từ điển, chọn đúng cụm khớp nghĩa & ngữ pháp (nhớ chia thì động từ hoặc giữ nguyên dạng nếu cần).',
            ],
            examplePromptMd:
              'Khung từ điển mục từ **access** *(noun)*:\n• **have access to sth**: *Students now have easy access to online libraries.*\n• **gain access to sth**: *Only staff can gain access to the lab.*\n• **internet access**: *Free internet access is available in the café.*\nĐiền **2 hoặc 3 từ** từ khung từ điển: *This coffee shop is popular with students because it offers free ____.*',
            exampleSolutionMd:
              'Trước ô trống có **`free`** → khớp chính xác cụm in đậm **`internet access`** trong ví dụ 3!\n→ Đáp án: **`internet access`**.',
            practiceItems: [
              {
                id: 'g9-anh-c4-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Dùng khung từ điển mục từ **access** ở ví dụ trên, điền **3 từ** thích hợp vào chỗ trống:\n*Thanks to smartphones, people in remote areas can now ____ useful information easily.*',
                hintMd: 'Sau `can` cần cụm bắt đầu bằng động từ nguyên mẫu + `access` + giới từ `to`.',
                expectedAnswer: 'have access to',
                solutionMd: 'Khớp cấu trúc **`have access to`** (hoặc `gain access to`) trong khung từ điển → **`have access to`**.',
              },
              {
                id: 'g9-anh-c4-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Khung từ điển mục từ **effort** *(noun)*:\n• **make an effort (to do sth)**: *She made a great effort to finish the project.*\n• **put effort into sth**: *He put a lot of effort into his studies.*\n• **joint effort**: *Saving the river requires a joint effort from everyone.*\nĐiền **2 từ** từ khung từ điển: *Protecting our green city requires a ____ from both citizens and the government.*',
                hintMd: 'Trước ô trống có mạo từ `a`, sau là `from both citizens and the government` (nỗ lực chung).',
                expectedAnswer: 'joint effort',
                solutionMd: 'Khớp chính xác cụm danh từ in đậm **`joint effort`** (nỗ lực chung) → **`joint effort`**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHECKLIST 3 LỚP WORD FORM',
          title: 'Không bao giờ mất 0,25đ oan vì quên `-s` hoặc tiền tố phủ định',
          standardTime: '6 phút',
          proTime: '3 phút',
          standardMd: 'Nhìn thấy cần Danh từ là viết vội *tourist* hoặc thấy cần Tính từ là viết *safe* mà không đọc nghĩa câu.',
          proMd: 'Áp dụng công thức **3 bước tự kiểm tra** sau khi điền mỗi ô Word Form: **(1) Từ loại đúng chưa?** → **(2) Câu có ý ngược/tiêu cực cần `un-/in-/im-/-less` không?** → **(3) Danh từ đếm được có cần `-s/-es` không?** Riêng Câu 35–36 chỉ việc "săn chữ in đậm" trong khung từ điển!',
          traps: [
            'Viết sai chính tả các từ tủ cực hay ra: `environment`, `convenient`, `disappointed`, `traditional`, `effectively`, `unfortunately`.',
            'Ở Câu 35–36, điền thừa quá số từ quy định (đề ghi *two or three words* mà viết 4 từ là mất trọn điểm!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c4-l1-q1',
            questionMd: 'Điền Word Form đúng: *Ao Dai is the ____ dress of Vietnamese women.* (**TRADITION**)',
            options: ['traditional', 'traditionally', 'traditions', 'traditionalist'],
            correctIdx: 0,
            explainMd: 'Trước danh từ `dress` và sau `the` cần Tính từ → **`traditional`**.',
          },
        ],
      },
      {
        id: 'g9-anh-c4-l2',
        lessonNumber: 2,
        titleKntt: '10 Cấu trúc Viết lại câu tủ nhất (Câu 37–40 · 1,0đ TS10 TP.HCM)',
        titleCtst: 'Top 10 Sentence Transformation Patterns (Câu 37–40 TS10)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Nhóm 1 (Thì & Thói quen):** `S + started/began + V-ing + ... ago` ↔ `S + have/has + V3/ed + for/since...`; `The last time S + V2/ed was...` ↔ `S + haven\'t/hasn\'t + V3/ed + for/since...`; `often + V2/ed` ↔ `used to + V0`.',
          '**Nhóm 2 (Nhượng bộ · Nguyên nhân · Kết quả · Gợi ý):** `Although + S+V` ↔ `Despite + N/V-ing`; `Because + S+V` ↔ `Because of + N/V-ing`; `so + adj/adv + that` ↔ `such + (a/an) + adj + N + that`; `Let\'s / Why don\'t we / How about` ↔ `S + suggest + V-ing / (that) S + (should) V0`.',
          '**Nhóm 3 (Gián tiếp · Bị động · Điều kiện · Wish · So sánh):** Tường thuật lùi 1 thì + đổi đại từ/trạng từ; Bị động `be + V3/ed`; `If...not` ↔ `Unless`; `It\'s a pity / I\'m sorry` ↔ `S + wish + S + V2/ed (were)`; So sánh bằng/hơn/nhất.',
        ],
        formulas: [
          {
            label: 'Started / Last time ↔ Hiện tại hoàn thành',
            latex: '$\\text{started } V\\text{-ing } + \\text{time ago} \\iff \\text{have/has } V_3/\\text{ed} + \\text{for } \\text{time}$',
            note: 'Bỏ `started/began` và bỏ `ago`, đổi thành `for` (khoảng) hoặc `since` (mốc)',
          },
          {
            label: 'So...that ↔ Such...that',
            latex: '$\\text{so} + \\text{adj/adv} + \\text{that} \\iff \\text{such} + (\\text{a/an}) + \\text{adj} + N + \\text{that}$',
            note: 'Nhớ mạo từ `a/an` nếu danh từ đếm được số ít!',
          },
          {
            label: 'Suggest (Câu đề nghị)',
            latex: '$\\text{suggest} + V\\text{-ing} \\quad\\text{hoặc}\\quad \\text{suggest (that)} + S + (\\text{should}) + V_0$',
            note: 'Tuyệt đối KHÔNG viết `suggest to V`!',
          },
        ],
        problemTypes: [
          {
            id: 'g9-anh-c4-l2-d1',
            typeName: 'Dạng 1 (TH): Since/For ↔ Started/Last time · Suggest · Comparison · Used to',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định đúng khung công thức gợi ý đầu câu viết lại (VD: `He has...`, `She suggested...`, `No other...`).',
              'Xóa các từ thừa của câu gốc (`ago`, `started`, `last`) và kiểm tra chia động từ đúng chủ ngữ.',
            ],
            examplePromptMd:
              'Viết lại câu không đổi nghĩa: *Nam started learning English five years ago.*\n→ *Nam has _____________________________________.',
            exampleSolutionMd:
              'Bỏ `started` và `ago`, chuyển động từ chính `learn` sang HTHT `has learned/learnt`, thêm `for` trước `five years`.\n→ **`Nam has learned English for five years.`** (hoặc `has been learning`).',
            practiceItems: [
              {
                id: 'g9-anh-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd:
                  'Hoàn thành phần còn thiếu của câu viết lại:\n*Gốc:* "Let\'s go to the library after school," Minh said.\n*Viết lại:* Minh suggested ____ to the library after school.',
                hintMd: 'Sau `suggested` dùng dạng động từ nào (`go` → ?)?',
                expectedAnswer: 'going',
                solutionMd: '`suggest + V-ing` → Minh suggested **`going`** to the library after school.',
              },
              {
                id: 'g9-anh-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd:
                  'Hoàn thành phần còn thiếu của câu viết lại:\n*Gốc:* I haven\'t seen my primary school teacher for three years.\n*Viết lại:* The last time I ____ my primary school teacher was three years ago.',
                hintMd: 'Trong cấu trúc `The last time + S + V2/ed`, quá khứ của `see` là gì?',
                expectedAnswer: 'saw',
                solutionMd: '`The last time I saw ... was three years ago` → **`saw`**.',
              },
            ],
          },
          {
            id: 'g9-anh-c4-l2-d2',
            typeName: 'Dạng 2 (VD): So...that ↔ Such...that · Although ↔ Despite · Because ↔ Because of',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi mệnh đề `S + be + adj` thành cụm danh từ: lấy tính từ đặt trước danh từ (VD: `the weather was bad` → `the bad weather`; `he was tired` → `his tiredness` hoặc `being tired` khi cùng chủ ngữ).',
              'Đổi `so + adj + that` sang `such + a/an + adj + N + that`: đặt danh từ sau tính từ và thêm `a/an` nếu N số ít đếm được.',
            ],
            examplePromptMd:
              'Viết lại câu: *The film was so interesting that we watched it twice.*\n→ *It was _____________________________________.',
            exampleSolutionMd:
              'Đưa `interesting` + `film` (số ít, bắt đầu nguyên âm `i` → `an`) vào khung `such ... that`.\n→ **`It was such an interesting film that we watched it twice.`**',
            practiceItems: [
              {
                id: 'g9-anh-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd:
                  'Điền 3 từ còn thiếu vào câu viết lại:\n*Gốc:* Although the traffic was heavy, we arrived on time.\n*Viết lại:* Despite ____, we arrived on time.',
                hintMd: 'Biến mệnh đề `the traffic was heavy` thành cụm danh từ `the + adj + N`.',
                expectedAnswer: 'the heavy traffic',
                solutionMd: 'Despite **`the heavy traffic`**, we arrived on time.',
              },
              {
                id: 'g9-anh-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd:
                  'Điền 4 từ còn thiếu vào câu viết lại:\n*Gốc:* The suitcase was so heavy that the boy couldn\'t lift it.\n*Viết lại:* It was ____ that the boy couldn\'t lift it.',
                hintMd: 'Cấu trúc `such + a + adj + N` (`suitcase` số ít).',
                expectedAnswer: 'such a heavy suitcase',
                solutionMd: 'It was **`such a heavy suitcase`** that the boy couldn\'t lift it.',
              },
            ],
          },
          {
            id: 'g9-anh-c4-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Reported Speech · Passive Voice · Conditional / Unless · Wish',
            level: 'NANG_CAO',
            methodSteps: [
              '**Tường thuật câu hỏi:** Đổi về trật tự trần thuật **`S + V` (KHÔNG đảo trợ động từ!)**, thêm `if/whether` cho câu hỏi Yes/No, lùi 1 thì và đổi `this→that, today→that day, tomorrow→the next day`.',
              '**Điều kiện & Wish:** Xác định câu gốc ở Hiện tại → viết Điều kiện loại 2 hoặc `Wish + V2/ed`, nhớ **ĐẢO NGƯỢC** khẳng định ↔ phủ định!',
            ],
            examplePromptMd:
              'Viết lại câu: *"Do you live near the Metro station?" Hoa asked me.*\n→ *Hoa asked me _____________________________________.',
            exampleSolutionMd:
              'Câu hỏi Yes/No → thêm `if/whether`, bỏ `Do`, đổi `you → I`, lùi `live → lived`.\n→ **`Hoa asked me if I lived near the Metro station.`**',
            practiceItems: [
              {
                id: 'g9-anh-c4-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd:
                  'Điền 3 từ còn thiếu vào câu viết lại:\n*Gốc:* If you don\'t study harder, you will fail the test.\n*Viết lại:* Unless ____, you will fail the test.',
                hintMd: '`Unless = If ... not`, bỏ `don\'t` và giữ nguyên động từ khẳng định.',
                expectedAnswer: 'you study harder',
                solutionMd: 'Unless **`you study harder`**, you will fail the test.',
              },
              {
                id: 'g9-anh-c4-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd:
                  'Điền 2 từ còn thiếu vào câu viết lại:\n*Gốc:* People speak English all over the world.\n*Viết lại:* English ____ all over the world.',
                hintMd: 'Bị động Hiện tại đơn của `speak` (`is/are + V3`, bỏ `by people`).',
                expectedAnswer: 'is spoken',
                solutionMd: 'Bị động Hiện tại đơn (`is + V3` của `speak` = `spoken`) → English **`is spoken`** all over the world.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC 4 KIỂM TRA VIẾT CÂU',
          title: 'Kiểm tra 4 điểm trước khi nộp Câu 37–40 để ăn trọn 1,0đ',
          standardTime: '8 phút',
          proTime: '4 phút',
          standardMd: 'Viết xong câu rồi bỏ qua ngay, bị trừ sạch điểm vì lỗi nhỏ như giữ nguyên dấu `?` trong câu gián tiếp hay quên đảo dấu câu Wish.',
          proMd: 'Dành 30 giây soát 4 mục: **(1) Câu gián tiếp đã bỏ dấu `?` và đưa về `S+V` chưa?** **(2) Câu Wish/If loại 2 đã đảo khẳng định ↔ phủ định chưa?** **(3) Câu bị động có đúng thì câu gốc chưa?** **(4) Dấu chấm cuối câu & chính tả động từ bất quy tắc (`spoken, written, built, taught`) chuẩn chưa?**',
          traps: [
            'Viết `Hoa asked me if did I live...` (sai vì vẫn giữ trợ động từ `did` trong câu gián tiếp!).',
            'Viết `Unless you don\'t hurry...` (dư phủ định! Sau `Unless` phải là vế khẳng định).',
            'Quên bỏ `by people / by someone / by them` trong câu bị động.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-anh-c4-l2-q1',
            questionMd: 'Câu viết lại nào sau đây ĐÚNG từ câu gốc: *"I don\'t have a laptop to practice online."*?',
            options: [
              'I wish I had a laptop to practice online.',
              'I wish I have a laptop to practice online.',
              'I wish I didn\'t have a laptop to practice online.',
              'I wish I would had a laptop to practice online.',
            ],
            correctIdx: 0,
            explainMd: 'Ước trái hiện tại: bỏ phủ định `don\'t` và lùi thì `have` → **`had`**.',
          },
        ],
      },
    ],
  },
]
