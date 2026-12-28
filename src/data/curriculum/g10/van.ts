import type { CurriculumChapter } from '@/types/curriculum'

export const G10_VAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== BÀI 1 (HK1) ====================
  {
    id: 'g10-van-c1',
    grade: 10,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Bài 1: Sức hấp dẫn của truyện kể',
    titleCtst: 'Bài 1: Tạo lập thế giới (Thần thoại) & Bài 4: Những di sản văn hóa',
    ctstRef: 'Bài 1 · CTST Ngữ văn 10 Tập 1',
    lessons: [
      {
        id: 'g10-van-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Thần thoại & Truyện ngắn: Không gian, Thời gian, Ngôi kể và Điểm nhìn',
        titleCtst: 'Thần thoại (Thần Trụ Trời, Prô-mê-tê) & Chữ người tử tù',
        estimatedMinutes: 18,
        summaryBullets: [
          'Thần thoại (như *Truyện về các vị thần sáng tạo thế giới*) có không gian vũ trụ sơ khai, thời gian phiếm chỉ, nhân vật là vị thần mang sức mạnh siêu nhiên nhằm giải thích nguồn gốc tự nhiên và khát vọng chinh phục thế giới.',
          'Trong truyện ngắn (*Chữ người tử tù* – Nguyễn Tuân, *Tản viên từ phán sự lục* – Nguyễn Dữ): phân biệt rõ **ngôi kể** (ngôi thứ nhất xưng "tôi" vs ngôi thứ ba giấu mình) và **điểm nhìn** (bên ngoài, bên trong/tâm lí, dịch chuyển điểm nhìn).',
          'Tình huống truyện là "cái lõi" thúc đẩy xung đột và bộc lộ bản chất nhân vật (VD: cuộc hội ngộ éo le giữa Huấn Cao – tử tù tài hoa khí phách và Quản ngục – người giữ tù có thiên lương trong sạch).',
        ],
        formulas: [
          { label: 'Phân tích Truyện kể', latex: '$\\text{Tình huống truyện} \\to \\text{Ngôi kể / Điểm nhìn} \\to \\text{Nhân vật} \\to \\text{Chủ đề}$', note: '4 trục vàng ăn trọn điểm đọc hiểu truyện THPT 2018' },
          { label: 'Đặt câu nhận diện', latex: '$\\text{Ngôi 3} + \\text{Điểm nhìn toàn tri / hạn tri} \\Rightarrow \\text{Khách quan nhưng sâu sắc tâm lí}$', note: 'Tránh nhầm ngôi kể (hình thức) với điểm nhìn (góc quan sát)' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c1-l1-d1',
            typeName: 'Dạng 1: Xác định ngôi kể, điểm nhìn và tác dụng nghệ thuật trong Đọc hiểu truyện',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định ngôi kể (thứ nhất hay thứ ba) và điểm nhìn chủ đạo (toàn tri hay gắn với nhân vật cụ thể).',
              'Nêu 2 tác dụng chuẩn: giúp câu chuyện chân thực/khách quan hơn VÀ soi chiếu tinh tế diễn biến nội tâm nhân vật, làm nổi bật chủ đề.',
            ],
            examplePromptMd: 'Nêu tác dụng của việc sử dụng ngôi kể thứ ba với điểm nhìn linh hoạt trong cảnh cho chữ của *Chữ người tử tù* (Nguyễn Tuân).',
            exampleSolutionMd: '• **Ngôi kể:** ngôi thứ ba (người kể chuyện giấu mình) kết hợp điểm nhìn di chuyển từ không gian ngục tù sang từng cử chỉ của Huấn Cao và Quản ngục.\n• **Tác dụng:** tạo cái nhìn bao quát, khách quan để tô đậm vẻ đẹp tương phản kì vĩ của "cảnh tượng xưa nay chưa từng có" — nơi cái Đẹp, cái Thiện chiến thắng sự tăm tối, bạo tàn.',
            practiceItems: [
              {
                id: 'g10-van-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Thể loại tự sự dân gian kể về các vị thần sáng tạo thế giới, giải thích hiện tượng tự nhiên với thời gian cổ sơ phiếm chỉ được gọi là gì? (Ghi 2 chữ)',
                hintMd: 'Ví dụ: Thần Trụ Trời, Thần Sét, Thần Gió.',
                expectedAnswer: 'Thần thoại',
                solutionMd: 'Đó là thể loại **Thần thoại**.',
              },
              {
                id: 'g10-van-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong truyện ngắn *Chữ người tử tù*, tác giả Nguyễn Tuân đã xây dựng tình huống gặp gỡ kì lạ giữa hai nhân vật nào? Nêu ngắn gọn ý nghĩa của tình huống đó.',
                hintMd: 'Gặp gỡ trong nhà lao giữa người tử tù tài hoa (Huấn Cao) và viên quan coi ngục yêu cái đẹp (Quản ngục).',
                solutionMd: 'Tình huống gặp gỡ éo le trong chốn lao tù giữa **Huấn Cao** (kẻ tử tù nổi loạn nhưng viết chữ đẹp, khí phách hiên ngang) và **viên Quản ngục** (đại diện bộ máy thống trị nhưng có "tấm lòng biệt nhỡn liên tài"). Ý nghĩa: làm bừng sáng thiên lương con người và tôn vinh sự bất tử của cái Đẹp.',
              },
            ],
          },
          {
            id: 'g10-van-c1-l1-d2',
            typeName: 'Dạng 2: Viết bài văn nghị luận phân tích, đánh giá một tác phẩm truyện (chủ đề & nghệ thuật)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Mở bài: giới thiệu tác giả, tác phẩm, nêu nhận định khái quát về sức hấp dẫn của truyện.',
              'Thân bài triển khai 2 luận điểm lớn: **(1) Giá trị nội dung/chủ đề** (tình huống, hệ thống nhân vật) và **(2) Đặc sắc nghệ thuật kể chuyện** (ngôi kể, điểm nhìn, chi tiết đắt giá, ngôn ngữ).',
            ],
            examplePromptMd: 'Lập dàn ý ngắn phân tích chi tiết "cảnh cho chữ" cuối truyện *Chữ người tử tù*.',
            exampleSolutionMd: '1. **Không gian – thời gian đối lập:** buồng giam chật hẹp, ẩm ướt, mạng nhện >< tấm lụa trắng tinh, mùi mực thơm, ánh đuốc đỏ rực.\n2. **Vị thế đảo ngược kì diệu:** kẻ tử tù cổ đeo gông nhưng uy nghiêm ban phát cái đẹp; viên quản ngục khúm núm lĩnh nhận từng nét chữ.\n3. **Lời khuyên của Huấn Cao:** khẳng định cái Đẹp không thể sống chung với cái xấu xa, cái Đẹp phải gắn liền với cái Thiện (thiên lương).',
            practiceItems: [
              {
                id: 'g10-van-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $2$ yếu tố hình thức nghệ thuật quan trọng nhất cần phân tích khi làm bài nghị luận về một truyện ngắn (theo chuẩn đề thi Ngữ văn THPT mới).',
                hintMd: 'Cốt truyện/tình huống truyện, ngôi kể – điểm nhìn, nghệ thuật xây dựng nhân vật, chi tiết nghệ thuật.',
                solutionMd: 'Cần tập trung phân tích ít nhất $2$ yếu tố: **(1) Tình huống truyện & cốt truyện**; **(2) Ngôi kể, điểm nhìn và nghệ thuật xây dựng nhân vật/chi tiết tiêu biểu** (tránh chỉ tóm tắt lại nội dung truyện!).',
              },
              {
                id: 'g10-van-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $1$ đoạn mở bài trực tiếp (3–4 câu) phân tích vẻ đẹp nhân vật Tử Văn trong *Chuyện chức phán sự đền Tản Viên* (Nguyễn Dữ).',
                hintMd: 'Giới thiệu Nguyễn Dữ – *Truyền kì mạn lục* – nhân vật Ngô Tử Văn khảng khái, nóng nảy, thấy sự gian tà không chịu được.',
                solutionMd: 'Nguyễn Dữ là gương mặt tiêu biểu của văn xuôi chữ Hán trung đại Việt Nam với kiệt tác *Truyền kì mạn lục*. Nổi bật trong tác phẩm là *Chuyện chức phán sự đền Tản Viên*, khắc họa thành công hình tượng trí thức Ngô Tử Văn cương trực, dũng cảm đốt đền tà để trừ hại cho dân. Qua yếu tố kì ảo kết hợp cốt truyện kịch tính, tác phẩm ngợi ca khí phách người quân tử và niềm tin tất thắng của công lí.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TRÁNH LỖI KỂ LẠI TRUYỆN',
          title: 'Công thức 3 bước phân tích chi tiết truyện đạt điểm tuyệt đối',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Kể lể dài dòng "rồi nhân vật làm thế này, sau đó làm thế kia" nên chỉ được nửa số điểm.',
          proMd: 'Mỗi khi nhắc $1$ chi tiết, luôn nối ngay theo cấu trúc: **[Trích chi tiết ngắn]** $\\to$ **[Chỉ ra thủ pháp: tương phản / ẩn dụ / miêu tả tâm lí]** $\\to$ **[Bình giá trị nhân đạo / tư tưởng]**!',
          traps: [
            'Đồng nhất ngôi kể thứ ba với điểm nhìn bên ngoài (ngôi thứ ba vẫn có thể đặt điểm nhìn bên trong tâm lí nhân vật!).',
            'Kể lại cốt truyện thay vì phân tích đặc sắc nghệ thuật và chủ đề.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c1-l1-qc1',
            questionMd: 'Đặc trưng nổi bật nhất của không gian và thời gian trong thần thoại là:',
            options: [
              'Không gian sinh hoạt đời thường, thời gian lịch sử cụ thể',
              'Không gian vũ trụ sơ khai đang hình thành, thời gian cổ sơ phiếm chỉ',
              'Không gian chiến trường lịch sử, thời gian hiện tại',
              'Không gian cung đình, thời gian xác định theo triều đại',
            ],
            correctIdx: 1,
            explainMd: 'Thần thoại diễn ra trong không gian vũ trụ sơ khai, thời gian cổ sơ không xác định cụ thể.',
          },
        ],
      },
      {
        id: 'g10-van-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Sử dụng từ Hán Việt & Viết bài phân tích tác phẩm truyện',
        titleCtst: 'Lỗi dùng từ · Viết văn bản nghị luận phân tích, đánh giá một truyện kể',
        estimatedMinutes: 14,
        summaryBullets: [
          'Từ Hán Việt tạo sắc thái **trang trọng, cổ kính, hàm súc** (VD: *thiên lương, biệt nhỡn liên tài, khảng khái*), cần hiểu đúng nghĩa từng yếu tố Hán Việt để tránh dùng sai ngữ cảnh hoặc lặp thừa nghĩa (như "tái phạm lại", "độc nhất vô nhị duy nhất").',
          'Bố cục chuẩn bài Nghị luận đánh giá $1$ truyện kể (ngoài SGK theo định hướng đề thi mới): Mở bài (giới thiệu + nêu luận đề) $\\to$ Thân bài (Tóm tắt ngắn + Phân tích chủ đề + Phân tích 2–3 nét nghệ thuật + Đánh giá chung) $\\to$ Kết bài.',
        ],
        formulas: [
          { label: 'Chữa lỗi từ Hán Việt', latex: '$\\text{Tách yếu tố gốc} \\to \\text{Kiểm tra lặp nghĩa / sai sắc thái}$', note: 'VD: "bàng quan" (đứng ngoài xem) ≠ "bàng quang" (bọng đái)' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c1-l2-d1',
            typeName: 'Dạng 1: Phát hiện và sửa lỗi dùng từ Hán Việt (sai nghĩa, lặp nghĩa, sai sắc thái)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc câu văn, tách nghĩa từng tiếng Hán Việt (VD: *yếu điểm* = điểm quan trọng, khác *điểm yếu*; *cứu cánh* = mục đích cuối cùng, khác *cứu giúp*).',
              'Gạch bỏ từ thuần Việt thừa nghĩa đi kèm hoặc thay bằng từ chính xác về sắc thái biểu cảm.',
            ],
            examplePromptMd: 'Tìm và sửa lỗi dùng từ trong câu: "Anh ta đã nhiều lần **tái phạm lại** lỗi cũ nên bị phê bình."',
            exampleSolutionMd: '• **Lỗi:** thừa/lặp nghĩa ("tái" trong tiếng Hán đã có nghĩa là "lại").\n• **Sửa:** "Anh ta đã nhiều lần **tái phạm** lỗi cũ nên bị phê bình."',
            practiceItems: [
              {
                id: 'g10-van-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu "Đây là **yếu điểm** giúp đội bóng giành chiến thắng", từ "yếu điểm" mang nghĩa là "điểm quan trọng" hay "nhược điểm"? (Ghi: điểm quan trọng / nhược điểm)',
                hintMd: '"Yếu" trong "trọng yếu, thiết yếu" nghĩa là quan trọng.',
                expectedAnswer: 'điểm quan trọng',
                solutionMd: '"Yếu điểm" có nghĩa là **điểm quan trọng** (còn khuyết điểm phải dùng "điểm yếu").',
              },
              {
                id: 'g10-van-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra và sửa lỗi dùng từ Hán Việt trong câu: "Nhờ được các bác sĩ tận tình cứu chữa, bệnh nhân đã tìm thấy cứu cánh kịp thời."',
                hintMd: '"Cứu cánh" có nghĩa là mục đích cuối cùng, không phải "cứu giúp".',
                solutionMd: 'Sai nghĩa từ Hán Việt: "cứu cánh" nghĩa là mục đích cuối cùng. Sửa thành: "...bệnh nhân đã được **cứu sống / qua cơn nguy kịch** kịp thời."',
              },
            ],
          },
          {
            id: 'g10-van-c1-l2-d2',
            typeName: 'Dạng 2: Lập luận đánh giá giá trị nhân văn của một truyện kể ngoài SGK',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc ngữ liệu truyện mới $\\to$ gạch chân **xung đột chính** và **sự thay đổi nhận thức của nhân vật**.',
              'Kết nối thông điệp của truyện với đời sống đương đại (ý nghĩa giáo dục, thức tỉnh lòng trắc ẩn).',
            ],
            examplePromptMd: 'Nếu gặp một truyện ngắn mới ngoài SGK kể về một người cha âm thầm nhường chiếc áo ấm cho con trong đêm mưa lạnh, em triển khai $2$ luận điểm chính nào cho thân bài?',
            exampleSolutionMd: '• **Luận điểm 1 (Nội dung/Chủ đề):** Ca ngợi tình phụ tử thiêng liêng, đức hi sinh thầm lặng thông qua hành động và tâm lí nhân vật người cha.\n• **Luận điểm 2 (Nghệ thuật):** Phân tích tình huống đêm mưa lạnh, chi tiết đắt giá (chiếc áo ấm), ngôi kể và ngôn ngữ giàu cảm xúc.',
            practiceItems: [
              {
                id: 'g10-van-c1-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi tóm tắt nội dung một truyện ngắn trong phần đầu thân bài nghị luận văn học, độ dài hợp lí nhất là khoảng bao nhiêu câu? (Ghi: 2-4 câu / cả trang giấy)',
                hintMd: 'Tóm tắt chỉ để dẫn dắt, không được chiếm dung lượng phân tích.',
                expectedAnswer: '2-4 câu',
                solutionMd: 'Chỉ nên tóm tắt ngắn gọn trong **2-4 câu** để dành dung lượng chính cho phân tích chủ đề và nghệ thuật.',
              },
              {
                id: 'g10-van-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $2$ câu chuyển đoạn mượt mà từ luận điểm phân tích nội dung sang luận điểm phân tích nghệ thuật trong bài nghị luận về một truyện ngắn.',
                hintMd: 'Cấu trúc: "Sức hấp dẫn của câu chuyện không chỉ nằm ở chiều sâu chủ đề mà còn tỏa sáng qua những nét đặc sắc về nghệ thuật tự sự..."',
                solutionMd: '"Sức lay động của tác phẩm không chỉ bắt nguồn từ thông điệp nhân văn sâu sắc mà còn kết tinh qua tài năng nghệ thuật tự sự độc đáo của nhà văn. Trước hết, cách lựa chọn ngôi kể và điểm nhìn trần thuật đã góp phần soi chiếu tinh tế thế giới nội tâm nhân vật."',
              },
            ],
          },
        ],
        trick: {
          tag: 'CẶP TỪ HÁN VIỆT HAY BẪY',
          title: 'Thuộc $4$ cặp từ Hán Việt dễ dùng sai nhất đề thi TP.HCM',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Đọc lướt qua thấy quen tai nên tưởng câu đúng ngữ pháp.',
          proMd: '1) **Yếu điểm** (quan trọng) $\\neq$ **Điểm yếu** (hạn chế). 2) **Cứu cánh** (mục đích cuối) $\\neq$ **Cứu giúp**. 3) **Tri thức** (kiến thức) $\\neq$ **Trí thức** (người lao động trí óc). 4) **Vô hình trung** (không cố ý mà thành) — không viết "vô hình chung"!',
          traps: [
            'Lẫn lộn "tri thức" với "trí thức" trong bài nghị luận xã hội.',
            'Viết sai chính tả "xán lạn" thành "sáng lạn", "chỉnh chu" thay vì "chỉn chu".',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c1-l2-qc1',
            questionMd: 'Câu văn nào dưới đây mắc lỗi dùng từ lặp/thừa nghĩa?',
            options: [
              'Tác phẩm mang giá trị nhân văn sâu sắc.',
              'Chúng ta cần bảo vệ môi trường sinh thái.',
              'Ngôi nhà cổ này có giá trị lịch sử lâu đời từ ngàn xưa để lại.',
              'Cậu ấy là một học sinh thông minh và khiêm tốn.',
            ],
            correctIdx: 2,
            explainMd: '"lâu đời" và "từ ngàn xưa để lại" bị lặp nghĩa rườm rà.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 2 (HK1) ====================
  {
    id: 'g10-van-c2',
    grade: 10,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 2,
    titleKntt: 'Bài 2: Vẻ đẹp của thơ ca',
    titleCtst: 'Bài 3: Giao cảm với thiên nhiên (Thơ)',
    ctstRef: 'Bài 3 · CTST Ngữ văn 10 Tập 1',
    lessons: [
      {
        id: 'g10-van-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Thơ Hai-cư, Thơ Đường luật và Thơ mới (Chủ thể trữ tình, Vần, Nhịp, Tứ thơ)',
        titleCtst: 'Thơ Đường luật (Thu hứng) · Thơ Hai-cư · Thơ mới (Mùa xuân chín)',
        estimatedMinutes: 18,
        summaryBullets: [
          'Thơ Hai-cư Nhật Bản (Ba-sô, Bu-son, Ít-sa): thể thơ cực ngắn ($5 - 7 - 5$ âm tiết), hàm súc, có **quý ngữ** (từ chỉ mùa), gợi khoảnh khắc bừng ngộ trước thiên nhiên.',
          'Thơ Đường luật (*Thu hứng* – Đỗ Phủ): thất ngôn bát cú ($8$ câu $\\times 7$ chữ), bố cục **Đề – Thực – Luận – Kết**, phép **đối** nghiêm ngặt ở cặp Thực ($3-4$) và cặp Luận ($5-6$), bút pháp tả cảnh ngụ tình.',
          'Thơ mới (*Mùa xuân chín* – Hàn Mặc Tử): giải phóng niêm luật chặt chẽ, cái "tôi" cá nhân trữ tình giàu cảm xúc, nhạc điệu uyển chuyển, hình ảnh táo bạo, ẩn dụ chuyển đổi cảm giác.',
        ],
        formulas: [
          { label: 'Bố cục Đường luật', latex: '$\\text{Đề (1-2)} \\to \\text{Thực (3-4, đối)} \\to \\text{Luận (5-6, đối)} \\to \\text{Kết (7-8)}$', note: 'Thất ngôn bát cú gieo vần chân ở cuối câu 1, 2, 4, 6, 8' },
          { label: '4 trục phân tích Thơ', latex: '$\\text{Chủ thể trữ tình} + \\text{Hình ảnh/Từ ngữ} + \\text{Nhịp điệu/Vần} + \\text{Biện pháp tu từ}$', note: 'Cắt nghĩa từng chữ "nhãn tự" (chữ đắt) trong câu thơ' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c2-l1-d1',
            typeName: 'Dạng 1: Phân tích đặc trưng thể thơ, phép đối và biện pháp tu từ trong bài thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gọi đúng tên thể thơ (tự do, 7 chữ, thất ngôn bát cú, lục bát, hai-cư), xác định nhân vật/chủ thể trữ tình (xuất hiện trực tiếp hay ẩn danh).',
              'Chỉ rõ biện pháp tu từ (ẩn dụ, nhân hóa, đối, điệp ngữ, đảo ngữ) kèm từ ngữ minh họa $\\to$ nêu hiệu quả nghệ thuật (gợi hình, gợi cảm, nhấn mạnh tâm trạng).',
            ],
            examplePromptMd: 'Phân tích tác dụng của phép đối và hình ảnh kì vĩ trong hai câu thực bài *Thu hứng* (Đỗ Phủ): "Lưng trời sóng rợn lòng sông thẳm / Mặt đất mây đùn cửa ải xa".',
            exampleSolutionMd: '• **Phép đối chỉnh:** *lưng trời* // *mặt đất*, *sóng rợn* // *mây đùn*, *lòng sông thẳm* // *cửa ải xa*.\n• **Tác dụng:** mở ra không gian thu tráng lệ, dữ dội, chuyển động mạnh theo hai chiều cao – sâu, xa – rộng, qua đó phản chiếu nỗi buồn thời thế và tâm trạng chao đảo, nhớ quê da diết của thi nhân.',
            practiceItems: [
              {
                id: 'g10-van-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài thơ thất ngôn bát cú Đường luật, phép đối bắt buộc phải xuất hiện ở $2$ cặp câu nào? (Ghi: 3-4 và 5-6)',
                hintMd: 'Cặp Thực (câu 3–4) và cặp Luận (câu 5–6).',
                expectedAnswer: '3-4 và 5-6',
                solutionMd: 'Phép đối xuất hiện bắt buộc ở hai cặp câu **3-4 và 5-6** (Thực và Luận).',
              },
              {
                id: 'g10-van-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra biện pháp tu từ nổi bật trong cụm từ "Mùa xuân chín" và "tiếng ca vắt vẻo lưng chừng núi" (Hàn Mặc Tử) và nêu ngắn gọn tác dụng.',
                hintMd: 'Ẩn dụ chuyển đổi cảm giác ("mùa xuân" trừu tượng cảm nhận như trái cây đang độ chín; "tiếng ca" thính giác được hình dung bằng thị giác "vắt vẻo").',
                solutionMd: 'Biện pháp **ẩn dụ chuyển đổi cảm giác**: cụ thể hóa vẻ đẹp căng tràn, viên mãn nhất của mùa xuân ("chín") và biến âm thanh vô hình ("tiếng ca") thành hình khối sinh động, ngân vang ("vắt vẻo"), thể hiện niềm khát sống mãnh liệt của thi sĩ.',
              },
            ],
          },
          {
            id: 'g10-van-c2-l1-d2',
            typeName: 'Dạng 2: Cảm nhận một khổ thơ / bài thơ ngắn ngoài SGK',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc toàn bài thơ tìm **mạch cảm xúc** (từ ngoại cảnh $\\to$ tâm cảnh) và **từ ngữ đắt giá** (động từ mạnh, tính từ màu sắc, từ láy).',
              'Triển khai theo từng khổ hoặc từng lớp hình ảnh, tuyệt đối không diễn xuôi thô cứng lời thơ.',
            ],
            examplePromptMd: 'Khi gặp đề yêu cầu phân tích một bài thơ hai-cư $3$ dòng (VD: "Trên cành khô / Cánh quạ đậu / Chiều thu" – Ba-sô), cần bám vào những điểm nào để viết được đoạn văn sâu sắc?',
            exampleSolutionMd: '1) Nhận diện **quý ngữ** ("chiều thu") gợi thời khắc tàn tạ, tĩnh lặng.\n2) Phân tích **tương phản kích thước – màu sắc**: cánh quạ đen nhỏ bé trên cành khô >< bầu trời chiều thu mênh mông.\n3) Rút ra **vẻ đẹp u huyền, tĩnh tại (Sabi)** của triết lí thiền và tình yêu thiên nhiên giản dị.',
            practiceItems: [
              {
                id: 'g10-van-c2-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Từ ngữ chỉ mùa (như hoa anh đào, chiều thu, tuyết rơi...) đặc trưng không thể thiếu trong thơ Hai-cư truyền thống Nhật Bản được gọi là gì? (Ghi 2 chữ)',
                hintMd: 'Quý (mùa) + ngữ (từ ngữ).',
                expectedAnswer: 'Quý ngữ',
                solutionMd: 'Đó là **Quý ngữ** (kigo).',
              },
              {
                id: 'g10-van-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Phân tích $2$ nét độc đáo về hình ảnh và cảm xúc ở khổ kết *Mùa xuân chín*: "Khách xa gặp lúc mùa xuân chín / Lòng trí bâng khuâng sực nhớ làng / — Chị ấy, năm nay còn gánh thóc / Dọc bờ sông trắng nắng chang chang?"',
                hintMd: 'Sự chuyển mạch từ hiện tại sang hoài niệm kí ức, câu hỏi tu từ chan chứa thương nhớ, hình ảnh "bờ sông trắng nắng chang chang" tinh khiết mà chói chang.',
                solutionMd: 'Khổ kết chuyển mạch từ say sưa ngoại cảnh sang nỗi **bâng khuâng hoài niệm** của người "khách xa" nhớ về quê hương. Câu hỏi tu từ đằm thắm gắn với hình ảnh lao động giản dị ("chị ấy... gánh thóc") trên nền không gian "bờ sông trắng nắng chang chang" vừa trong trẻo, vừa phảng phất nỗi tiếc nuối thời gian trôi mau.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BÓC TÁCH NHÃN TỰ',
          title: 'Gạch chân 3 "từ đắt" (động từ, tính từ, từ láy) trong khổ thơ để viết không bao giờ bí ý!',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Diễn xuôi lại câu thơ bằng văn xuôi khiến bài văn nhạt nhẽo, không có chiều sâu.',
          proMd: 'Trong mỗi khổ thơ, luôn khoanh tròn $2-3$ từ đắt nhất (như *rợn, đùn, chín, vắt vẻo, chang chang*) rồi đặt câu hỏi: **"Tại sao tác giả chọn từ này mà không chọn từ đồng nghĩa khác?"** — trả lời được câu đó là có ngay đoạn bình thơ xuất sắc!',
          traps: [
            'Nhầm thể thơ Đường luật (thất ngôn bát cú $8$ câu) với thơ tự do hoặc thơ $7$ chữ hiện đại.',
            'Nêu tên biện pháp tu từ mà quên trích dẫn từ ngữ chứa biện pháp đó trong thơ.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c2-l1-qc1',
            questionMd: 'Thơ Hai-cư truyền thống Nhật Bản có cấu trúc số âm tiết tiêu chuẩn ở $3$ dòng là:',
            options: ['$7 - 7 - 7$', '$5 - 7 - 5$', '$6 - 8 - 6$', '$5 - 5 - 7$'],
            correctIdx: 1,
            explainMd: 'Thơ Hai-cư truyền thống gồm $3$ dòng với $17$ âm tiết xếp theo cấu trúc $5 - 7 - 5$.',
          },
        ],
      },
      {
        id: 'g10-van-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Lỗi dùng từ, lỗi trật tự từ & Viết bài đánh giá tác phẩm thơ',
        titleCtst: 'Lỗi về trật tự từ · Viết văn bản nghị luận phân tích, đánh giá một bài thơ',
        estimatedMinutes: 14,
        summaryBullets: [
          'Lỗi trật tự từ thường gặp: sắp xếp sai quan hệ chính – phụ, gây hiểu lầm về nghĩa hoặc làm hỏng logic thời gian/nguyên nhân – kết quả (VD: "Anh ấy là một cầu thủ bóng đá chơi rất hay" vs đảo trật tự gây tối nghĩa).',
          'Trong thơ, **đảo ngữ** (cố ý đảo trật tự từ, như "Lom khom dưới núi tiều vài chú") là **biện pháp tu từ có chủ đích nghệ thuật**, khác hoàn toàn với lỗi sắp xếp trật tự từ trong văn xuôi!',
          'Bài nghị luận phân tích, đánh giá một tác phẩm thơ luôn phải kết hợp hài hòa hai bình diện: **mạch cảm xúc/chủ đề** và **hình thức nghệ thuật** (thể thơ, vần nhịp, hình ảnh, tứ thơ, biện pháp tu từ).',
        ],
        formulas: [
          { label: 'Phân biệt Đảo ngữ vs Lỗi', latex: '$\\text{Có chủ đích nhấn mạnh (Thơ/Văn)} = \\text{Đảo ngữ} \\;|\\; \\text{Gây mơ hồ/sai logic} = \\text{Lỗi trật tự từ}$', note: 'Luôn kiểm tra ý nghĩa câu sau khi sắp xếp lại từ ngữ' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c2-l2-d1',
            typeName: 'Dạng 1: Phát hiện và sửa lỗi trật tự từ, lỗi lặp từ trong câu văn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc to câu văn để phát hiện cụm từ đặt sai vị trí bổ nghĩa hoặc sai trình tự thời gian/mức độ.',
              'Sắp xếp lại theo đúng cấu trúc ngữ pháp tiếng Việt (Danh từ chính đứng trước định ngữ; sự việc xảy ra trước nêu trước).',
            ],
            examplePromptMd: 'Phát hiện và sửa lỗi trật tự từ trong câu: "Họ đã bán những chiếc áo sơ mi cho nam giới dài tay màu trắng."',
            exampleSolutionMd: '• **Lỗi:** đặt cụm "dài tay màu trắng" sau "nam giới" gây hiểu nhầm là nam giới dài tay màu trắng.\n• **Sửa:** "Họ đã bán những chiếc **áo sơ mi dài tay màu trắng** cho nam giới."',
            practiceItems: [
              {
                id: 'g10-van-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu thơ "Lác đác bên sông chợ mấy nhà" (Bà Huyện Thanh Quan), việc đưa từ láy "lác đác" lên đầu câu là lỗi trật tự từ hay biện pháp tu từ đảo ngữ? (Ghi: lỗi trật tự từ / đảo ngữ)',
                hintMd: 'Tác giả cố ý nhấn mạnh sự thưa thớt, vắng vẻ của cảnh vật.',
                expectedAnswer: 'đảo ngữ',
                solutionMd: 'Đó là biện pháp tu từ **đảo ngữ** có chủ đích nhấn mạnh vẻ hoang vắng, thưa thớt.',
              },
              {
                id: 'g10-van-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sửa lỗi trật tự từ trong câu sau cho rõ nghĩa: "Các bạn học sinh đã hào hứng tham gia buổi lao động vệ sinh trường học và nghe thầy hiệu trưởng phát biểu khai mạc."',
                hintMd: 'Phát biểu khai mạc phải diễn ra TRƯỚC khi bắt đầu lao động vệ sinh.',
                solutionMd: 'Sai trình tự thời gian. Sửa lại: "Các bạn học sinh đã **nghe thầy hiệu trưởng phát biểu khai mạc rồi hào hứng tham gia buổi lao động vệ sinh trường học**."',
              },
            ],
          },
          {
            id: 'g10-van-c2-l2-d2',
            typeName: 'Dạng 2: Xây dựng hệ thống luận điểm phân tích một bài thơ hoàn chỉnh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chia bố cục bài thơ theo mạch cảm xúc (hoặc theo $2$ phương diện Nội dung – Nghệ thuật).',
              'Mỗi đoạn văn thân bài phải có **câu chủ đề**, **trích dẫn thơ ngắn chính xác**, **phân tích tín hiệu nghệ thuật** và **tiểu kết**.',
            ],
            examplePromptMd: 'Khi phân tích một bài thơ 4 khổ về tình yêu thiên nhiên, em chọn cách bổ dọc (theo từng khổ thơ) hay bổ ngang (Nội dung riêng – Nghệ thuật riêng) sẽ hay hơn?',
            exampleSolutionMd: 'Nên ưu tiên **bổ dọc theo mạch cảm xúc từng khổ/đoạn thơ** (vừa trích thơ vừa phân tích song song cả nội dung lẫn nghệ thuật của từng câu), sau đó dành $1$ đoạn đánh giá khái quát đặc sắc nghệ thuật chung của cả bài để bài viết liền mạch, không bị lặp ý.',
            practiceItems: [
              {
                id: 'g10-van-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khái niệm nào dùng để chỉ ý tưởng trung tâm xuyên suốt, gắn kết toàn bộ hình ảnh và cảm xúc của một bài thơ? (Ghi 2 chữ)',
                hintMd: 'Tứ ...',
                expectedAnswer: 'Tứ thơ',
                solutionMd: 'Đó là **Tứ thơ** (xương sống kiến tạo nên bài thơ).',
              },
              {
                id: 'g10-van-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $1$ đoạn kết bài (3–4 câu) đánh giá giá trị tư tưởng và nghệ thuật của bài thơ *Thu hứng* (Đỗ Phủ).',
                hintMd: 'Khẳng định tài năng ngôn từ điêu luyện (bút pháp tả cảnh ngụ tình) và tấm lòng yêu quê hương, ưu thời mẫn thế vượt thời gian của Thi thánh Đỗ Phủ.',
                solutionMd: 'Bằng bút pháp tả cảnh ngụ tình bậc thầy cùng kết cấu đối ngẫu chặt chẽ, *Thu hứng* đã dựng lên bức tranh mùa thu vừa hùng tráng vừa thấm đẫm bi thương. Ẩn sau từng con chữ hàm súc là tấm lòng nặng trĩu âu lo cho vận nước và nỗi nhớ cố hương da diết của Đỗ Phủ. Hơn một thiên niên kỉ trôi qua, khúc thu ca ấy vẫn ngân vang, đánh thức trong lòng người đọc tình yêu cội nguồn sâu thẳm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BỔ DỌC KÈM TỔNG KẾT',
          title: 'Bí quyết viết Nghị luận Thơ không bao giờ bị trùng lặp ý',
          standardTime: '45 phút',
          proTime: '30 phút',
          standardMd: 'Tách riêng phần Nội dung (phân tích hết bài) rồi xuống phần Nghệ thuật lại trích lại đúng các câu thơ cũ.',
          proMd: 'Đi theo **mạch cảm xúc từng khổ thơ** (tới câu nào chỉ luôn vần, nhịp, tu từ câu đó), cuối thân bài chốt $1$ đoạn ngắn $5-7$ dòng tổng hợp về **thể thơ, giọng điệu, tứ thơ** — vừa mạch lạc vừa ghi trọn điểm sáng tạo!',
          traps: [
            'Trích sai thơ hoặc chép nguyên cả bài thơ dài vào thân bài mà không chia nhỏ ra phân tích.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c2-l2-qc1',
            questionMd: 'Yếu tố nào dưới đây KHÔNG thuộc phương diện hình thức nghệ thuật của một bài thơ?',
            options: ['Thể thơ, vần và nhịp điệu', 'Hệ thống biện pháp tu từ', 'Thông điệp tư tưởng và cảm hứng chủ đạo', 'Cách tổ chức hình ảnh và từ ngữ'],
            correctIdx: 2,
            explainMd: 'Thông điệp tư tưởng và cảm hứng chủ đạo thuộc phương diện nội dung, không phải hình thức nghệ thuật.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 3 (HK1) ====================
  {
    id: 'g10-van-c3',
    grade: 10,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 3,
    titleKntt: 'Bài 3: Nghệ thuật thuyết phục trong văn nghị luận',
    titleCtst: 'Bài 6: Nâng niu kỉ niệm & Bài 7: Anh hùng và nghệ sĩ (Văn nghị luận)',
    ctstRef: 'Bài 7 · CTST Ngữ văn 10 Tập 2',
    lessons: [
      {
        id: 'g10-van-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản nghị luận (Hiền tài là nguyên khí của quốc gia · Bình Ngô đại cáo)',
        titleCtst: 'Hiền tài là nguyên khí của quốc gia · Bình Ngô đại cáo (Nguyễn Trãi)',
        estimatedMinutes: 20,
        summaryBullets: [
          'Cấu trúc cốt lõi của văn nghị luận: **Luận đề** (vấn đề trung tâm) $\\to$ **Luận điểm** (các ý chính triển khai luận đề) $\\to$ **Lí lẽ** (lập luận sắc bén) và **Bằng chứng** (dẫn chứng xác thực).',
          '*Hiền tài là nguyên khí của quốc gia* (Thân Nhân Trung): khẳng định vai trò sống còn của nhân tài ("nguyên khí thịnh thì thế nước mạnh, nguyên khí suy thì thế nước yếu") và ý nghĩa khắc bia Tiến sĩ khuyến khích nhân tài, răn đe kẻ ác.',
          '*Bình Ngô đại cáo* (Nguyễn Trãi): bản tuyên ngôn độc lập thứ hai của dân tộc với lập luận đanh thép ($5$ yếu tố chủ quyền: văn hiến, cương vực, phong tục, lịch sử, hào kiệt), tư tưởng **nhân nghĩa** ("yên dân – trừ bạo") và khí thế hào hùng.',
        ],
        formulas: [
          { label: 'Sơ đồ Văn nghị luận', latex: '$\\text{Luận đề} \\longrightarrow \\text{Luận điểm} \\longrightarrow \\text{Lí lẽ + Bằng chứng} \\longrightarrow \\text{Thuyết phục}$', note: 'Nghị luận cổ kết hợp nhuần nhuyễn lí trí sắc bén và cảm xúc nồng nhiệt' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c3-l1-d1',
            typeName: 'Dạng 1: Xác định luận đề, hệ thống luận điểm, lí lẽ và bằng chứng trong văn bản nghị luận',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nhan đề và câu mở đầu/kết thúc để chốt **luận đề** (1 cụm danh từ khái quát).',
              'Phân tách từng đoạn văn tìm câu chủ đề (**luận điểm**), chỉ rõ lí lẽ phân tích và dẫn chứng lịch sử/đời sống đi kèm.',
            ],
            examplePromptMd: 'Trong đoạn mở đầu *Bình Ngô đại cáo*, Nguyễn Trãi đã dựa vào những yếu tố nào để khẳng định nền độc lập chủ quyền vững chắc của nước Đại Việt?',
            exampleSolutionMd: 'Nguyễn Trãi khẳng định $5$ yếu tố toàn diện: **(1) Nền văn hiến lâu đời**, **(2) Cương vực lãnh thổ riêng** (núi sông bờ cõi đã chia), **(3) Phong tục tập quán riêng** (Bắc Nam cũng khác), **(4) Lịch sử các triều đại độc lập song song phương Bắc** (Triệu, Đinh, Lí, Trần sánh ngang Hán, Đường, Tống, Nguyên), và **(5) Hào kiệt đời nào cũng có**.',
            practiceItems: [
              {
                id: 'g10-van-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Theo Nguyễn Trãi trong *Bình Ngô đại cáo*, cốt lõi của tư tưởng "nhân nghĩa" là "yên dân" và mục tiêu trước hết của quân điếu phạt là gì? (Ghi 2 chữ)',
                hintMd: '"Quân điếu phạt trước lo..."',
                expectedAnswer: 'trừ bạo',
                solutionMd: 'Cốt lõi nhân nghĩa là "yên dân" và việc trước hết là **trừ bạo** (tiêu diệt giặc Minh bạo ngược).',
              },
              {
                id: 'g10-van-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải thích ý nghĩa hình ảnh ẩn dụ "Hiền tài là nguyên khí của quốc gia" của Thân Nhân Trung.',
                hintMd: '"Hiền tài" = người vừa có đức (hiền) vừa có tài; "nguyên khí" = khí chất ban đầu, sức sống cốt lõi tạo nên sự tồn vong của đất nước.',
                solutionMd: 'So sánh **hiền tài** (người có đức độ và tài năng vượt trội) với **nguyên khí** (nguồn sống căn bản của cơ thể/đất nước) nhằm khẳng định nhân tài quyết định trực tiếp sự hưng thịnh hay suy vong của một quốc gia.',
              },
            ],
          },
          {
            id: 'g10-van-c3-l1-d2',
            typeName: 'Dạng 2: Phân tích sức thuyết phục (biện pháp tu từ, giọng điệu, thao tác lập luận) của văn nghị luận',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra thao tác lập luận nổi bật: **so sánh – đối chiếu**, **bác bỏ**, **chứng minh**, **phân tích**.',
              'Chỉ ra nghệ thuật tạo sức nặng: câu văn biền ngẫu (đối xứng nhịp nhàng), điệp cấu trúc, câu hỏi tu từ, giọng điệu đanh thép/tha thiết.',
            ],
            examplePromptMd: 'Phân tích tác dụng của việc đặt song song các triều đại Việt Nam và Trung Hoa trong câu "Từ Triệu, Đinh, Lí, Trần bao đời gây nền độc lập / Cùng Hán, Đường, Tống, Nguyên mỗi bên xưng đế một phương".',
            exampleSolutionMd: 'Phép **đối xứng ngang hàng** kết hợp cách gọi **"xưng đế"** (không phải xưng vương chư hầu) thể hiện niềm tự hào dân tộc sâu sắc, khẳng định tư thế độc lập bình đẳng, ngang hàng tuyệt đối giữa Đại Việt với các đế chế phương Bắc.',
            practiceItems: [
              {
                id: 'g10-van-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thể văn cổ có kết cấu cân xứng, đối ngẫu từng cặp câu nhịp nhàng như trong *Bình Ngô đại cáo* được gọi là văn gì? (Ghi 2 chữ)',
                hintMd: 'Văn biền ...',
                expectedAnswer: 'biền ngẫu',
                solutionMd: 'Đó là lối văn **biền ngẫu** (tạo âm hưởng đanh thép, hào sảng).',
              },
              {
                id: 'g10-van-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu $2$ bài học thiết thực cho học sinh hôm nay rút ra từ tư tưởng trọng dụng hiền tài của Thân Nhân Trung.',
                hintMd: 'Gắn giữa "hiền" (đạo đức, trách nhiệm) và "tài" (tri thức, năng lực sáng tạo) để cống hiến cho đất nước.',
                solutionMd: '1) Không ngừng trau dồi đồng thời cả **đức (hiền)** và **năng lực chuyên môn (tài)** để trở thành công dân có ích.\n2) Biết trân trọng tri thức, nuôi dưỡng khát vọng cống hiến trí tuệ xây dựng đất nước giàu mạnh.',
              },
            ],
          },
        ],
        trick: {
          tag: '4 YẾU TỐ NGHỊ LUẬN',
          title: 'Phân biệt nhanh Luận điểm – Lí lẽ – Bằng chứng không bao giờ lẫn!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Chép cả đoạn dài vào câu trả lời "xác định luận điểm" làm mất điểm vì không cô đọng.',
          proMd: '• **Luận điểm** = khẳng định chính (câu chủ đề ngắn gọn).\n• **Lí lẽ** = giải thích *"vì sao?"* (dùng tư duy logic).\n• **Bằng chứng** = dẫn chứng thực tế *"có thật không?"* (số liệu, nhân vật, sự kiện lịch sử)!',
          traps: [
            'Nhầm "Luận đề" (vấn đề bao trùm toàn bài) với "Luận điểm" (ý nhỏ của từng đoạn).',
            'Phân tích văn nghị luận mà bỏ quên giọng điệu và các biện pháp tu từ (đối, điệp, câu hỏi tu từ).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c3-l1-qc1',
            questionMd: 'Thể loại "Cáo" (như *Bình Ngô đại cáo*) trong văn học trung đại có chức năng chính là:',
            options: [
              'Bày tỏ nỗi buồn riêng tư của cá nhân',
              'Ban bố chủ trương hoặc công bố kết quả một sự nghiệp lớn trước toàn dân',
              'Kể lại các câu chuyện kì ảo dân gian',
              'Ghi chép nhật kí du lịch',
            ],
            correctIdx: 1,
            explainMd: 'Cáo là thể văn nghị luận cổ dùng để vua chúa/thủ lĩnh trình bày chủ trương hoặc công bố chiến thắng lớn cho thiên hạ biết.',
          },
        ],
      },
      {
        id: 'g10-van-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Viết bài luận thuyết phục người khác từ bỏ một thói quen hay một quan niệm & Lỗi liên kết đoạn',
        titleCtst: 'Viết bài luận thuyết phục người khác từ bỏ một thói quen hay quan niệm',
        estimatedMinutes: 16,
        summaryBullets: [
          'Bài luận thuyết phục từ bỏ thói quen/quan niệm (VD: trì hoãn, nghiện mạng xã hội, học tủ, định kiến giới): cần thái độ **tôn trọng, đồng cảm, không lên lớp phán xét** để người nghe dễ tiếp nhận.',
          'Bố cục thuyết phục 4 bước: **(1) Nêu thói quen/quan niệm** và sự phổ biến $\\to$ **(2) Phân tích tác hại cụ thể** (kèm dẫn chứng thực tế) $\\to$ **(3) Chỉ ra lợi ích khi từ bỏ & giải pháp khả thi từng bước** $\\to$ **(4) Dự đoán phản biện/rào cản và khích lệ thay đổi**.',
          'Lỗi liên kết đoạn: câu/đoạn bị **lạc chủ đề** hoặc **thiếu phương tiện liên kết** (phép lặp, phép thế, phép nối như *tuy nhiên, hơn thế nữa, trái lại*).',
        ],
        formulas: [
          { label: 'Khung bài Thuyết phục', latex: '$\\text{Đồng cảm} \\to \\text{Tác hại (Lí lẽ + DC)} \\to \\text{Lợi ích + Giải pháp} \\to \\text{Khích lệ}$', note: 'Có yếu tố đối thoại/phản biện giúp bài văn tăng gấp đôi sức thuyết phục' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c3-l2-d1',
            typeName: 'Dạng 1: Lập dàn ý và viết đoạn văn thuyết phục từ bỏ thói quen xấu (trì hoãn, lạm dụng điện thoại...)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Mở bằng sự thấu hiểu (vì sao nhiều người dễ mắc thói quen đó) thay vì chỉ trích gay gắt.',
              'Đưa ra ít nhất $2$ tác hại rõ rệt và $2$ giải pháp nhỏ dễ thực hiện ngay (như quy tắc 5 phút, Pomodoro 25 phút).',
            ],
            examplePromptMd: 'Nêu $2$ lí lẽ thuyết phục và $2$ giải pháp cụ thể để khuyên bạn bè từ bỏ thói quen trì hoãn việc học.',
            exampleSolutionMd: '• **Lí lẽ tác hại:** (1) Đánh cắp thời gian và chất lượng học tập (nước đến chân mới nhảy gây căng thẳng, học đối phó); (2) Bào mòn sự tự tin và uy tín cá nhân.\n• **Giải pháp khả thi:** (1) Chia nhỏ bài tập lớn thành các nhiệm vụ 15–20 phút (Pomodoro); (2) Cất điện thoại xa bàn học và tự thưởng nhỏ sau khi hoàn thành mục tiêu.',
            practiceItems: [
              {
                id: 'g10-van-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài luận thuyết phục người khác từ bỏ một thói quen xấu, giọng điệu nào đem lại hiệu quả cao nhất? (Ghi: chân thành, tôn trọng / gay gắt, phê phán)',
                hintMd: 'Sự đồng cảm mở cửa trái tim người nghe; sự phán xét gây tâm lí phòng thủ.',
                expectedAnswer: 'chân thành, tôn trọng',
                solutionMd: 'Giọng điệu **chân thành, tôn trọng** và giàu tinh thần đồng hành sẽ thuyết phục tốt nhất.',
              },
              {
                id: 'g10-van-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đề xuất $2$ giải pháp thực tế giúp học sinh lớp 10 từ bỏ thói quen thức khuya lướt mạng xã hội.',
                hintMd: 'Thiết lập khung giờ ngắt màn hình trước ngủ 30 phút, thay bằng đọc sách giấy hoặc đặt điện thoại ngoài tầm với.',
                solutionMd: '1) Thiết lập chế độ "Không làm phiền" / giới hạn ứng dụng từ 22h30 và đặt điện thoại xa giường ngủ.\n2) Tạo nghi thức thư giãn thay thế trước ngủ như đọc $5$ trang sách giấy hoặc viết kế hoạch ngày mai.',
              },
            ],
          },
          {
            id: 'g10-van-c3-l2-d2',
            typeName: 'Dạng 2: Phát hiện và sửa lỗi mạch lạc, liên kết trong đoạn văn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra từng câu xem có cùng phục vụ câu chủ đề không (gạch bỏ câu lạc đề).',
              'Bổ sung hoặc thay thế đúng quan hệ từ/từ nối logic (*tuy nhiên* cho đối lập, *do đó* cho kết quả, *không những... mà còn* cho tăng tiến).',
            ],
            examplePromptMd: 'Chỉ ra và sửa lỗi liên kết trong hai câu sau: "Đọc sách mang lại rất nhiều tri thức bổ ích. **Tuy nhiên**, mỗi học sinh nên dành ít nhất 20 phút đọc sách mỗi ngày."',
            exampleSolutionMd: '• **Lỗi:** dùng sai từ nối "Tuy nhiên" (chỉ quan hệ tương phản) giữa nguyên nhân và kết quả.\n• **Sửa:** thay "Tuy nhiên" bằng **"Vì vậy"** hoặc **"Do đó"**.',
            practiceItems: [
              {
                id: 'g10-van-c3-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Từ nối "Tuy nhiên" dùng để liên kết hai câu có quan hệ tương phản hay quan hệ nguyên nhân – kết quả? (Ghi: tương phản / nguyên nhân – kết quả)',
                hintMd: 'Tương đương với "nhưng, song".',
                expectedAnswer: 'tương phản',
                solutionMd: '"Tuy nhiên" biểu thị quan hệ **tương phản** (đối lập).',
              },
              {
                id: 'g10-van-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Xác định lỗi liên kết và sửa lại đoạn ngắn: "Cây xanh giúp lọc sạch không khí và giảm nhiệt độ đô thị. **Mặc dù vậy**, chúng ta cần tích cực trồng thêm nhiều cây xanh."',
                hintMd: 'Câu 2 là hệ quả thuận chiều của câu 1.',
                solutionMd: 'Dùng sai phương tiện nối tương phản ("Mặc dù vậy"). Sửa thành: "**Chính vì thế / Do vậy**, chúng ta cần tích cực trồng thêm nhiều cây xanh."',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHIÊU PHẢN BIỆN ĂN ĐIỂM',
          title: 'Thêm đoạn "Bạn có thể nghĩ rằng..." để bài nghị luận sắc bén vượt trội!',
          standardTime: '35 phút',
          proTime: '25 phút',
          standardMd: 'Chỉ nói một chiều về tác hại nên bài viết mang tính giáo điều, thiếu chiều sâu.',
          proMd: 'Dành $1$ đoạn ngắn **giả định lí do của người đọc** ("Có thể bạn nghĩ thức khuya là lúc yên tĩnh nhất để làm bài, nhưng...") rồi nhẹ nhàng hóa giải bằng bằng chứng khoa học về giấc ngủ — giám khảo chấm điểm lập luận cực cao!',
          traps: [
            'Quên đưa ra giải pháp cụ thể (chỉ chê thói quen xấu mà không chỉ cách bỏ thì không thuyết phục được ai).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c3-l2-qc1',
            questionMd: 'Yếu tố nào giúp bài luận thuyết phục từ bỏ một thói quen trở nên khả thi và chạm tới người đọc nhất?',
            options: [
              'Chỉ trích gay gắt người mắc thói quen xấu',
              'Đưa ra giải pháp từng bước thực tế kết hợp sự đồng cảm',
              'Kể chuyện hư cấu hoàn toàn không liên quan',
              'Chỉ liệt kê định nghĩa từ điển',
            ],
            correctIdx: 1,
            explainMd: 'Sự đồng cảm cùng giải pháp thực tế giúp người đọc thấy mình có thể thay đổi ngay.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 4 (HK1) ====================
  {
    id: 'g10-van-c4',
    grade: 10,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 4,
    titleKntt: 'Bài 4: Sức sống của sử thi',
    titleCtst: 'Bài 2: Sống cùng kí ức của cộng đồng (Sử thi)',
    ctstRef: 'Bài 2 · CTST Ngữ văn 10 Tập 1',
    lessons: [
      {
        id: 'g10-van-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Sử thi (Héc-to từ biệt Ăng-đrô-mác · Đăm Săn đi bắt Nữ Thần Mặt Trời)',
        titleCtst: 'Đăm Săn chiến thắng Mtao Mxây · Gặp Ka-ríp và Xi-la (Ô-đi-xê)',
        estimatedMinutes: 18,
        summaryBullets: [
          'Sử thi (anh hùng ca) là tác phẩm tự sự dân gian quy mô lớn, kể về những **biến cố trọng đại liên quan đến vận mệnh toàn thể cộng đồng** (chiến tranh, mở đất, chinh phục thiên nhiên).',
          'Nhân vật anh hùng sử thi (Đăm Săn, Héc-to, Ô-đi-xê) kết tinh **sức mạnh phi thường, lòng dũng cảm, khát vọng danh dự** và luôn đặt lợi ích cộng đồng lên trên hạnh phúc riêng tư.',
          'Nghệ thuật đặc trưng: **so sánh trùng điệp – phóng đại (ngoa dụ)** kì vĩ, không gian rộng lớn mang tầm vóc vũ trụ, lời kể trang trọng, chậm rãi, giàu tính lặp lại.',
        ],
        formulas: [
          { label: 'Đặc trưng Sử thi', latex: '$\\text{Biến cố cộng đồng} + \\text{Anh hùng lí tưởng} + \\text{So sánh phóng đại kì vĩ}$', note: 'Đặt nhân vật trong xung đột giữa bổn phận cộng đồng và tình cảm riêng' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c4-l1-d1',
            typeName: 'Dạng 1: Phân tích vẻ đẹp hình tượng người anh hùng sử thi & Nghệ thuật phóng đại',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ động cơ hành động của người anh hùng (vì danh dự, sự phồn vinh của buôn làng / thành bang).',
              'Phân tích các hình ảnh so sánh phóng đại lấy thiên nhiên kì vĩ làm chuẩn mực (núi, rừng, sấm sét, mặt trời) để tôn vinh tầm vóc phi thường.',
            ],
            examplePromptMd: 'Phân tích vẻ đẹp của nhân vật Héc-to trong đoạn trích *Héc-to từ biệt Ăng-đrô-mác* (*I-li-át* – Hô-me-rơ).',
            exampleSolutionMd: 'Héc-to hiện lên trọn vẹn ở $2$ phương diện hòa quyện: **(1) Người anh hùng dũng cảm, trọng danh dự**, biết trước hiểm nguy vẫn kiên quyết ra trận bảo vệ thành Tơ-roa; **(2) Người chồng, người cha giàu tình yêu thương** (cởi chiếc mũ trụ gắn bờm ngựa để con trai khỏi sợ, âu yếm an ủi vợ). Đó là vẻ đẹp nhân văn bất tử của sử thi Hy Lạp.',
            practiceItems: [
              {
                id: 'g10-van-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Sử thi *Đăm Săn* là kiệt tác văn học dân gian của dân tộc anh em nào ở Tây Nguyên? (Ghi tên dân tộc)',
                hintMd: 'Dân tộc Ê-...',
                expectedAnswer: 'Ê-đê',
                solutionMd: 'Sử thi *Đăm Săn* là sáng tạo kiệt xuất của đồng bào dân tộc **Ê-đê**.',
              },
              {
                id: 'g10-van-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu ý nghĩa biểu tượng của hành trình Đăm Săn đi bắt Nữ Thần Mặt Trời (hoặc chiến thắng Mtao Mxây).',
                hintMd: 'Khát vọng chinh phục thiên nhiên, mở rộng thanh danh và khẳng định ý chí bất khuất của cộng đồng Tây Nguyên cổ đại.',
                solutionMd: 'Thể hiện khát vọng lớn lao, táo bạo của người anh hùng và cộng đồng Ê-đê muốn **chinh phục thiên nhiên, khẳng định tầm vóc và mang lại ánh sáng, danh dự, sự giàu mạnh cho buôn làng** (dù thất bại nhưng vẫn tỏa sáng vẻ đẹp bi tráng).',
              },
            ],
          },
          {
            id: 'g10-van-c4-l1-d2',
            typeName: 'Dạng 2: Đọc hiểu văn bản sử thi mới & Liên hệ giá trị lịch sử – văn hóa',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận diện không gian, lễ hội, tập tục cộng đồng ẩn sau chi tiết sử thi (nhà dài, cồng chiêng, rượu cần ở Tây Nguyên; chiến xa, thành lũy ở Hy Lạp).',
              'So sánh phẩm chất anh hùng xưa với lí tưởng sống của thanh niên hiện đại.',
            ],
            examplePromptMd: 'Chi tiết những người dân buôn làng đi theo Đăm Săn đông như "bầy cà tong, như bầy thiêu thân" thể hiện điều gì?',
            exampleSolutionMd: 'Thể hiện **uy tín tuyệt đối của người tù trưởng** và **sự gắn kết bền chặt, đồng lòng giữa cá nhân anh hùng với cả cộng đồng**.',
            practiceItems: [
              {
                id: 'g10-van-c4-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hai bộ sử thi lừng danh của Hy Lạp cổ đại (*I-li-át* và *Ô-đi-xê*) gắn liền với tên tuổi của thi hào mù nào?',
                hintMd: 'Hô-me-...',
                expectedAnswer: 'Hô-me-rơ',
                solutionMd: 'Đó là nhà thơ mù huyền thoại **Hô-me-rơ** (Homer).',
              },
              {
                id: 'g10-van-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu điểm khác biệt cơ bản nhất giữa nhân vật chính của Thần thoại và nhân vật chính của Sử thi.',
                hintMd: 'Thần thoại là vị thần siêu nhiên kiến tạo thế giới; Sử thi là **con người anh hùng** (dù phi thường) đại diện cộng đồng lịch sử.',
                solutionMd: 'Nhân vật thần thoại là **vị thần** mang năng lực siêu nhiên giải thích nguồn gốc vũ trụ; còn nhân vật sử thi là **người anh hùng (con người)** mang sức mạnh phi thường, gắn bó mật thiết với cộng đồng bộ tộc/thành bang trong các biến cố lịch sử.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC SỬ THI',
          title: 'Bắt trọn $2$ vế của người anh hùng sử thi: "Tầm vóc cộng đồng + Trái tim con người"',
          standardTime: '3 phút',
          proTime: '20 giây',
          standardMd: 'Chỉ khen nhân vật "rất khỏe, rất dũng cảm" mà bỏ sót chiều sâu tâm lí đời thường.',
          proMd: 'Khi phân tích Héc-to hay Đăm Săn, luôn mở bằng **tầm vóc cộng đồng** (bổn phận, danh dự, phóng đại kì vĩ) rồi chốt bằng **tính nhân bản đời thường** (tình chồng vợ, cha con, khát vọng sống tự do) — bài phân tích sâu sắc hơn hẳn!',
          traps: [
            'Nhầm sử thi với truyện cổ tích (cổ tích xoay quanh số phận cá nhân đời thường, sử thi gắn với **vận mệnh toàn cộng đồng**!).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c4-l1-qc1',
            questionMd: 'Biện pháp nghệ thuật tiêu biểu nhất dùng để miêu tả tầm vóc và chiến công của người anh hùng sử thi là:',
            options: [
              'Châm biếm, trào phúng',
              'So sánh trùng điệp, phóng đại (ngoa dụ)',
              'Độc thoại nội tâm dòng ý thức',
              'Tả thực chi tiết vụn vặt',
            ],
            correctIdx: 1,
            explainMd: 'Sử thi đặc trưng bởi nghệ thuật so sánh, phóng đại kì vĩ lấy thiên nhiên lớn lao làm thước đo.',
          },
        ],
      },
      {
        id: 'g10-van-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Sử dụng trích dẫn, cước chú & Viết báo cáo nghiên cứu',
        titleCtst: 'Sử dụng trích dẫn, chú thích · Viết báo cáo kết quả nghiên cứu về một vấn đề',
        estimatedMinutes: 16,
        summaryBullets: [
          'Báo cáo nghiên cứu văn học/văn hóa gồm $4$ phần chuẩn: **Đặt vấn đề (lí do, mục tiêu, phương pháp)** $\\to$ **Giải quyết vấn đề (kết quả nghiên cứu theo các đề mục nhỏ)** $\\to$ **Kết luận** $\\to$ **Tài liệu tham khảo**.',
          'Trích dẫn có $2$ cách: **trích dẫn trực tiếp** (chép nguyên văn đặt trong dấu ngoặc kép `"..."`) và **trích dẫn gián tiếp** (diễn đạt lại ý bằng lời của mình, không dùng ngoặc kép nhưng **vẫn phải ghi nguồn** để tránh đạo văn!).',
          'Cước chú (chú thích cuối trang) dùng để giải thích thuật ngữ, từ cổ hoặc dẫn nguồn tài liệu một cách gọn gàng, minh bạch.',
        ],
        formulas: [
          { label: 'Chống đạo văn', latex: '$\\text{Trích trực tiếp: } \\text{"..."} + \\text{Nguồn} \\quad|\\quad \\text{Trích gián tiếp: Diễn đạt lại} + \\text{Nguồn}$', note: 'Cả hai cách đều BẮT BUỘC ghi rõ nguồn tác giả/tác phẩm' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c4-l2-d1',
            typeName: 'Dạng 1: Phân biệt trích dẫn trực tiếp/gián tiếp & Ghi tài liệu tham khảo chuẩn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem đoạn trích có chép nguyên văn không $\\to$ nguyên văn phải đặt trong `"..."` và đánh số cước chú.',
              'Trình bày tài liệu tham khảo theo trật tự: **Tên tác giả (năm xuất bản), *Tên tác phẩm in nghiêng*, Nhà xuất bản, nơi xuất bản**.',
            ],
            examplePromptMd: 'Chuyển trích dẫn trực tiếp sau thành trích dẫn gián tiếp (vẫn đảm bảo trung thực nguồn): Theo tác giả Phan Đăng Nhật, *"Sử thi Tây Nguyên là bách khoa toàn thư sống động về đời sống cổ xưa của các dân tộc Tây Nguyên."*',
            exampleSolutionMd: 'Trích dẫn gián tiếp: Theo nhà nghiên cứu Phan Đăng Nhật, sử thi Tây Nguyên giống như một bộ bách khoa toàn thư phản ánh sinh động đời sống lịch sử và văn hóa cổ xưa của đồng bào Tây Nguyên.',
            practiceItems: [
              {
                id: 'g10-van-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi trích dẫn gián tiếp ý tưởng của một nhà nghiên cứu vào báo cáo của mình, ta có cần ghi nguồn tác giả không? (Ghi: Có / Không)',
                hintMd: 'Không ghi nguồn dù viết lại bằng lời của mình vẫn là đạo văn!',
                expectedAnswer: 'Có',
                solutionMd: '**Có** — cả trích dẫn trực tiếp và gián tiếp đều bắt buộc ghi rõ nguồn để đảm bảo liêm chính học thuật.',
              },
              {
                id: 'g10-van-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong văn bản nghiên cứu, phần chú thích ngắn được đặt ở cuối trang giấy (đánh số 1, 2, 3...) gọi là gì? (Ghi 2 chữ)',
                hintMd: 'Cước (chân trang) + chú (chú thích).',
                expectedAnswer: 'Cước chú',
                solutionMd: 'Chú thích đặt ở chân trang gọi là **Cước chú**.',
              },
            ],
          },
          {
            id: 'g10-van-c4-l2-d2',
            typeName: 'Dạng 2: Lập đề cương báo cáo nghiên cứu một vấn đề văn học dân gian',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt tên đề tài cụ thể, thu hẹp phạm vi (VD: *"Nghệ thuật so sánh phóng đại trong sử thi Đăm Săn"* thay vì *"Tìm hiểu văn học dân gian"* quá rộng).',
              'Xác định $2-3$ câu hỏi nghiên cứu và lập hệ thống đề mục tương ứng kèm bảng thống kê/sơ đồ minh họa.',
            ],
            examplePromptMd: 'Xây dựng $3$ đề mục nội dung chính cho báo cáo nghiên cứu: *"Hình tượng người phụ nữ trong sử thi Tây Nguyên qua Đăm Săn"*.',
            exampleSolutionMd: '1. Khái quát vị trí người phụ nữ trong xã hội mẫu hệ Ê-đê.\n2. Vẻ đẹp và vai trò của Hơ Nhị, Hơ Bhị trong sử thi *Đăm Săn*.\n3. Ý nghĩa văn hóa – xã hội của hình tượng người phụ nữ trong sử thi Tây Nguyên.',
            practiceItems: [
              {
                id: 'g10-van-c4-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Việc sao chép nguyên văn đoạn văn của người khác vào bài báo cáo nghiên cứu mà không đặt trong ngoặc kép và không ghi nguồn bị coi là lỗi gì? (Ghi 2 chữ)',
                hintMd: 'Đạo ...',
                expectedAnswer: 'Đạo văn',
                solutionMd: 'Đó là hành vi **Đạo văn** (vi phạm đạo đức nghiên cứu).',
              },
              {
                id: 'g10-van-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong hai tên đề tài sau, tên nào phù hợp hơn cho báo cáo nghiên cứu học sinh lớp 10? (Ghi A hoặc B)\nA. Tìm hiểu về văn học thế giới.\nB. Nghệ thuật miêu tả cảnh chiến đấu trong sử thi Đăm Săn.',
                hintMd: 'Tên đề tài nghiên cứu phải hẹp, cụ thể và đo lường/khảo sát được.',
                expectedAnswer: 'B',
                solutionMd: 'Chọn **B** vì có đối tượng (nghệ thuật miêu tả cảnh chiến đấu) và phạm vi khảo sát (*Đăm Săn*) rõ ràng, vừa sức.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC 3 RÕ',
          title: 'Báo cáo nghiên cứu ăn điểm cao: Đề tài hẹp – Có số liệu thống kê – Trích nguồn sạch!',
          standardTime: '10 phút',
          proTime: '3 phút',
          standardMd: 'Viết báo cáo nghiên cứu giống hệt bài văn cảm thụ chung chung, không có đề mục hay bảng biểu.',
          proMd: 'Đưa vào **1 bảng thống kê nhỏ** (VD: đếm số lần xuất hiện phép so sánh thiên nhiên trong đoạn trích) và **hệ thống đánh số $1.1, 1.2, 2.1$** — bài báo cáo lập tức mang phong cách khoa học chuyên nghiệp!',
          traps: [
            'Quên mục "Tài liệu tham khảo" ở cuối báo cáo nghiên cứu.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c4-l2-qc1',
            questionMd: 'Đặc điểm nào sau đây là bắt buộc đối với ngôn ngữ của một báo cáo kết quả nghiên cứu?',
            options: [
              'Giàu hư cấu, bay bổng, giàu cảm thán',
              'Khách quan, chính xác, mạch lạc, có dẫn chứng và nguồn trích dẫn rõ ràng',
              'Sử dụng nhiều khẩu ngữ đời thường',
              'Không cần phân chia đề mục',
            ],
            correctIdx: 1,
            explainMd: 'Ngôn ngữ báo cáo nghiên cứu mang phong cách khoa học: khách quan, chính xác, rõ nguồn trích dẫn.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 5 (HK1) ====================
  {
    id: 'g10-van-c5',
    grade: 10,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 5,
    titleKntt: 'Bài 5: Tích trò sân khấu dân gian',
    titleCtst: 'Bài 5: Nghệ thuật truyền thống (Chèo – Tuồng)',
    ctstRef: 'Bài 5 · CTST Ngữ văn 10 Tập 1',
    lessons: [
      {
        id: 'g10-van-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Kịch bản Chèo và Tuồng (Xúy Vân giả dại · Huyện Trìa xử án)',
        titleCtst: 'Thị Mầu lên chùa · Huyện Trìa, Đề Hầu, Thầy Nghêu mắc lỡm Thị Hến',
        estimatedMinutes: 18,
        summaryBullets: [
          '**Chèo** là sân khấu dân gian vùng đồng bằng Bắc Bộ: phản ánh đời sống bình dị của nông dân, ca ngợi tình nghĩa, khát vọng hạnh phúc lứa đôi, châm biếm thói hư tật xấu; ngôn ngữ giàu ca dao, tục ngữ, làn điệu (như *Quá giang, Con gà rừng, Sa lệch*).',
          '**Tuồng** (hát bội) gồm **tuồng thầy** (đề tài cung đình, trung quân ái quốc, bi tráng) và **tuồng đồ** (như *Nghêu, Sò, Ốc, Hến*: hài hước, châm biếm tầng lớp quan lại tham nhũng, dốt nát ở làng quê).',
          'Đọc kịch bản sân khấu cần đặc biệt chú ý **3 yếu tố**: **Lời chỉ dẫn sân khấu** (in nghiêng, trong ngoặc đơn), **Lời thoại** (đối thoại, độc thoại, bàng thoại — nói riêng với khán giả), và **Xung đột kịch**.',
        ],
        formulas: [
          { label: 'Đọc Kịch bản sân khấu', latex: '$\\text{Chỉ dẫn sân khấu} + \\text{Lời thoại (Đối/Độc/Bàng)} + \\text{Xung đột} \\to \\text{Tính cách nhân vật}$', note: 'Bàng thoại: nhân vật nói riêng với khán giả (các nhân vật khác trên sân khấu giả vờ không nghe!)' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c5-l1-d1',
            typeName: 'Dạng 1: Phân tích tâm lí nhân vật Chèo (*Xúy Vân giả dại*) & Tiếng cười châm biếm Tuồng đồ (*Nghêu, Sò, Ốc, Hến*)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ **mâu thuẫn bi kịch** (ở Xúy Vân: khát vọng hạnh phúc gia đình ấm êm >< cuộc hôn nhân cô đơn và cám dỗ lầm lạc) hoặc **mâu thuẫn trào phúng** (ở Huyện Trìa: vẻ ngoài quan phụ mẫu uy nghiêm >< bản chất tham ăn, háo sắc, xử án lố bịch).',
              'Phân tích điệu hát, lời xưng danh, lời bàng thoại để thấy rõ nghệ thuật tự bộc lộ nhân vật.',
            ],
            examplePromptMd: 'Vì sao tiếng hát "Con gà rừng ăn lẫn với công / Đắng cay chẳng chịu được, ức lòng phải đi" lại cho thấy Xúy Vân thực chất **không hề điên**?',
            exampleSolutionMd: 'Vì qua hình ảnh ẩn dụ dân gian (*gà rừng* sánh đôi *chim công* không hợp lứa, *đắng cay – ức lòng*), Xúy Vân bộc lộ vô cùng tỉnh táo nỗi **cô đơn, uất ức trong hôn nhân không hạnh phúc** và nỗi **đau đớn, dằn vặt** của một người phụ nữ khao khát tình yêu đích thực.',
            practiceItems: [
              {
                id: 'g10-van-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong nghệ thuật sân khấu Chèo và Tuồng, lời nhân vật quay ra nói riêng với khán giả để bộc lộ suy nghĩ thật (trong khi các nhân vật khác trên sân khấu xem như không nghe thấy) gọi là gì? (Ghi 2 chữ)',
                hintMd: 'Đối thoại, độc thoại và ... thoại.',
                expectedAnswer: 'Bàng thoại',
                solutionMd: 'Đó là lời **Bàng thoại** (rất phổ biến trong tuồng đồ để gây tiếng cười châm biếm).',
              },
              {
                id: 'g10-van-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vở tuồng *Nghêu, Sò, Ốc, Hến* thuộc dòng tuồng thầy (cung đình bi tráng) hay tuồng đồ (dân gian hài hước châm biếm)? (Ghi: tuồng thầy / tuồng đồ)',
                hintMd: 'Vở tuồng châm biếm Huyện Trìa, Trùm Sò, Đề Hầu bằng tiếng cười trào phúng.',
                expectedAnswer: 'tuồng đồ',
                solutionMd: '*Nghêu, Sò, Ốc, Hến* là kiệt tác của dòng **tuồng đồ**.',
              },
            ],
          },
          {
            id: 'g10-van-c5-l1-d2',
            typeName: 'Dạng 2: Phân tích vai trò của lời chỉ dẫn sân khấu & tính ước lệ, cách điệu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc phần in nghiêng (hành động, điệu bộ, âm thanh trống mõ, điệu hát) để hình dung động tác biểu diễn trên chiếu chèo/sân khấu.',
              'Giải thích tính **ước lệ**: một mái chèo tượng trưng cả dòng sông, một chiếc roi ngựa tượng trưng cả con ngựa phi.',
            ],
            examplePromptMd: 'Chỉ ra tác dụng của lời chỉ dẫn sân khấu *(điệu con gà rừng, múa bắt nhện, xe tơ, dệt cửi)* trong lớp chèo *Xúy Vân giả dại*.',
            exampleSolutionMd: 'Gợi tả trực quan nỗi **khao khát cuộc sống gia đình bình dị, yên ấm** (xe tơ, dệt cửi) ẩn sau vỏ bọc điên dại; tạo nên sức lay động bi thương sâu sắc giữa điệu múa tươi đẹp và bi kịch tan vỡ.',
            practiceItems: [
              {
                id: 'g10-van-c5-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong kịch bản sân khấu, phần chữ in nghiêng đặt trong ngoặc đơn hướng dẫn động tác, điệu bộ, âm nhạc của diễn viên được gọi là gì? (Ghi: chỉ dẫn sân khấu)',
                hintMd: 'Chỉ dẫn ...',
                expectedAnswer: 'chỉ dẫn sân khấu',
                solutionMd: 'Đó là **chỉ dẫn sân khấu**.',
              },
              {
                id: 'g10-van-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $1$ thủ pháp gây cười sắc sảo của nhân vật Huyện Trìa trong lớp *Huyện Trìa xử án* (trích *Nghêu, Sò, Ốc, Hến*).',
                hintMd: 'Màn tự xưng danh khoe mẽ quyền uy nhưng thực chất toàn ham ăn đút lót, thiên vị gái đẹp Thị Hến.',
                solutionMd: 'Thủ pháp **tự bộc lộ qua lời xưng danh và bàng thoại**: Huyện Trìa tự khoe khoang quyền lực quan phụ mẫu nhưng lại hồn nhiên để lộ sự tham lam, dốt nát và háo sắc khi bênh chằm chặp Thị Hến, tạo tiếng cười mỉa mai sâu cay.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHÈO vs TUỒNG',
          title: 'Phân biệt Chèo và Tuồng trong 10 giây!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lẫn lộn đặc trưng vùng miền và tính chất của Chèo với Tuồng.',
          proMd: '• **Chèo** (Bắc Bộ): gần gũi chiếu làng, trữ tình – sâu lắng – giàu ca dao, nổi tiếng vai **đào thương (Xúy Vân), đào lệch (Thị Mầu), hề chèo**.\n• **Tuồng** (Trung – Nam Bộ): hóa trang vẽ mặt ước lệ mạnh, tiếng trống kèn rộn rã, gồm **tuồng thầy** (bi tráng trung nghĩa) và **tuồng đồ** (trào phúng hóm hỉnh như *Nghêu, Sò, Ốc, Hến*)!',
          traps: [
            'Bỏ qua không đọc phần chữ in nghiêng (chỉ dẫn sân khấu) khi làm câu hỏi đọc hiểu kịch bản.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c5-l1-qc1',
            questionMd: 'Đặc trưng nổi bật của nghệ thuật biểu diễn Chèo và Tuồng cổ truyền là:',
            options: [
              'Tả thực tuyệt đối như phim điện ảnh',
              'Tính ước lệ, cách điệu cao kết hợp ca, múa, nhạc và lời thoại',
              'Chỉ có lời thoại, không có âm nhạc và vũ đạo',
              'Diễn viên không được giao tiếp với khán giả',
            ],
            correctIdx: 1,
            explainMd: 'Sân khấu dân gian Việt Nam mang tính ước lệ, cách điệu tổng hợp giữa hát, múa, âm nhạc và diễn xuất.',
          },
        ],
      },
      {
        id: 'g10-van-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Viết báo cáo nghiên cứu về một vấn đề văn hóa truyền thống Việt Nam',
        titleCtst: 'Viết bản nội quy / hướng dẫn nơi công cộng & Bảo tồn sân khấu dân gian',
        estimatedMinutes: 14,
        summaryBullets: [
          'Đề tài văn hóa truyền thống (Chèo, Tuồng, Múa rối nước, Đờn ca tài tử Nam Bộ...): kết hợp khảo sát tài liệu sách báo, video biểu diễn và phỏng vấn/trải nghiệm thực tế.',
          'Kết hợp **phương tiện giao tiếp phi ngôn ngữ** (hình ảnh mặt nạ tuồng, bảng so sánh, biểu đồ mức độ quan tâm của giới trẻ) để bài báo cáo trực quan, sinh động.',
          'Đề xuất giải pháp bảo tồn gắn với đời sống hiện đại: đưa sân khấu dân gian vào trường học, sáng tạo nội dung ngắn trên nền tảng số, kết hợp du lịch văn hóa.',
        ],
        formulas: [
          { label: 'Báo cáo Văn hóa', latex: '$\\text{Nguồn gốc/Giá trị} \\to \\text{Thực trạng hiện nay} \\to \\text{Giải pháp bảo tồn trẻ hóa}$', note: 'Luôn gắn bảo tồn di sản với trách nhiệm của thế hệ Gen Z' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c5-l2-d1',
            typeName: 'Dạng 1: Thiết kế nội dung nghiên cứu & Đề xuất giải pháp bảo tồn di sản sân khấu dân gian',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ giá trị nghệ thuật độc đáo của loại hình di sản (VD: Đờn ca tài tử Nam Bộ hay Múa rối nước).',
              'Nêu thực trạng mai một và đề xuất giải pháp thực tế phù hợp lứa tuổi học sinh THPT.',
            ],
            examplePromptMd: 'Đề xuất $2$ giải pháp sáng tạo giúp nghệ thuật Chèo/Tuồng/Cải lương đến gần hơn với học sinh TP.HCM hiện nay.',
            exampleSolutionMd: '1) Tổ chức chuyên đề **sân khấu hóa tác phẩm văn học** ngay tại trường học kết hợp giao lưu nghệ sĩ.\n2) Xây dựng chuỗi video ngắn (TikTok/YouTube Shorts) giải mã thú vị về nghệ thuật vẽ mặt Tuồng, điệu múa Chèo và lồng ghép âm hưởng dân gian vào âm nhạc đương đại.',
            practiceItems: [
              {
                id: 'g10-van-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Loại hình nghệ thuật sân khấu dân gian độc đáo của Việt Nam sử dụng mặt nước làm sân khấu biểu diễn là gì? (Ghi 3 chữ)',
                hintMd: 'Múa rối ...',
                expectedAnswer: 'Múa rối nước',
                solutionMd: 'Đó là nghệ thuật **Múa rối nước** (di sản đặc sắc của nền văn minh lúa nước Việt Nam).',
              },
              {
                id: 'g10-van-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong báo cáo nghiên cứu văn hóa, các hình ảnh, sơ đồ, bảng biểu minh họa được gọi là phương tiện giao tiếp ngôn ngữ hay phi ngôn ngữ? (Ghi: ngôn ngữ / phi ngôn ngữ)',
                hintMd: 'Không dùng chữ viết đơn thuần.',
                expectedAnswer: 'phi ngôn ngữ',
                solutionMd: 'Hình ảnh, bảng biểu, sơ đồ là các phương tiện giao tiếp **phi ngôn ngữ**.',
              },
            ],
          },
          {
            id: 'g10-van-c5-l2-d2',
            typeName: 'Dạng 2: Viết bản hướng dẫn tham quan/trải nghiệm không gian văn hóa (tích hợp CTST)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Trình bày rõ ràng bằng gạch đầu dòng, câu mệnh lệnh lịch sự, ngắn gọn, dễ quét mắt.',
              'Đầy đủ thông tin: quy định chung, những việc nên làm và không nên làm tại nhà hát/bảo tàng.',
            ],
            examplePromptMd: 'Viết $3$ quy định ngắn gọn, lịch sự cho bản nội quy xem biểu diễn nghệ thuật truyền thống tại nhà hát.',
            exampleSolutionMd: '1. Đến trước giờ mở màn ít nhất $15$ phút và ổn định đúng số ghế.\n2. Chuyển điện thoại sang chế độ im lặng; không quay phim có đèn flash làm ảnh hưởng diễn viên.\n3. Giữ trật tự trong suốt vở diễn và vỗ tay cổ vũ nghệ sĩ vào các thời điểm phù hợp.',
            practiceItems: [
              {
                id: 'g10-van-c5-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ngôn ngữ của một bản nội quy hoặc hướng dẫn nơi công cộng cần ưu tiên đặc điểm nào: ngắn gọn – rõ ràng – khách quan hay hoa mĩ – ẩn dụ? (Ghi: ngắn gọn – rõ ràng)',
                hintMd: 'Để mọi người đọc hiểu và tuân thủ ngay lập tức.',
                expectedAnswer: 'ngắn gọn – rõ ràng',
                solutionMd: 'Bản nội quy/hướng dẫn phải **ngắn gọn – rõ ràng**, chuẩn xác và dễ thực hiện.',
              },
              {
                id: 'g10-van-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $1$ lời kêu gọi ngắn (2 câu) cuối bài báo cáo nhằm khuyến khích giới trẻ tìm hiểu và gìn giữ nghệ thuật sân khấu dân gian.',
                hintMd: 'Gắn di sản truyền thống với bản sắc cá nhân trong thời đại hội nhập toàn cầu.',
                solutionMd: 'Gìn giữ Chèo, Tuồng hay Đờn ca tài tử không phải là quay lưng với hiện đại, mà là giữ gìn chiếc "căn cước văn hóa" để người trẻ Việt tự tin bước ra thế giới. Hãy bắt đầu từ một lần đến rạp hát hoặc chia sẻ một làn điệu cổ truyền đầy tự hào ngay hôm nay!',
              },
            ],
          },
        ],
        trick: {
          tag: 'DẪN CHỨNG GEN Z',
          title: 'Ghi điểm tuyệt đối bằng dẫn chứng thực tế "trẻ hóa di sản" tại Việt Nam',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Chỉ hô hào chung chung "cần phải bảo tồn văn hóa dân tộc" thiếu sức thuyết phục.',
          proMd: 'Nêu ngay những ví dụ sống động ngoài đời: chương trình **Sân khấu học đường ở TP.HCM**, hay việc các nghệ sĩ trẻ lồng ghép chất liệu Chèo, Tuồng, Quan họ, Đờn ca tài tử vào âm nhạc hiện đại gây sốt trên mạng xã hội!',
          traps: [
            'Sử dụng văn phong cảm tính dài dòng khi viết bản nội quy/hướng dẫn thực tế.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c5-l2-qc1',
            questionMd: 'Mục đích chính của việc chèn bảng biểu, hình ảnh vào báo cáo nghiên cứu văn hóa là:',
            options: [
              'Cho đủ số trang quy định',
              'Trực quan hóa dữ liệu, tăng sức thuyết phục và giúp người đọc dễ theo dõi',
              'Thay thế hoàn toàn phần phân tích bằng chữ viết',
              'Thể hiện năng khiếu hội họa',
            ],
            correctIdx: 1,
            explainMd: 'Phương tiện phi ngôn ngữ giúp dữ liệu sinh động, trực quan và tăng tính thuyết phục khoa học.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 6 (HK2) ====================
  {
    id: 'g10-van-c6',
    grade: 10,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 6,
    titleKntt: 'Bài 6: Nguyễn Trãi – "Dành còn để trợ dân này"',
    titleCtst: 'Bài 7: Anh hùng và nghệ sĩ (Tác gia Nguyễn Trãi)',
    ctstRef: 'Bài 7 · CTST Ngữ văn 10 Tập 2',
    lessons: [
      {
        id: 'g10-van-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Tác gia Nguyễn Trãi – Cuộc đời, Sự nghiệp và Tư tưởng nhân nghĩa yêu nước',
        titleCtst: 'Tác gia Nguyễn Trãi · Bình Ngô đại cáo',
        estimatedMinutes: 18,
        summaryBullets: [
          'Nguyễn Trãi (1380–1442, hiệu Ức Trai): anh hùng dân tộc, **Danh nhân văn hóa thế giới** (UNESCO vinh danh năm 1980), cuộc đời đầy cống hiến vẻ vang nhưng cũng chịu nỗi oan nghiệt thảm khốc (vụ án Lệ Chi Viên).',
          'Sự nghiệp sáng tác đồ sộ song ngữ: chữ Hán (*Quân trung từ mệnh tập, Bình Ngô đại cáo, Ức Trai thi tập*) và chữ Nôm (*Quốc âm thi tập* — tập thơ Nôm cổ nhất còn lưu giữ, đặt nền móng cho văn học tiếng Việt!).',
          'Hai cảm hứng lớn xuyên suốt: **(1) Yêu nước, thương dân, tư tưởng nhân nghĩa** ("đem đại nghĩa thắng hung tàn") và **(2) Tình yêu thiên nhiên tinh tế, nhân cách thanh cao, nỗi đau nhân thế**.',
        ],
        formulas: [
          { label: 'Chân dung Nguyễn Trãi', latex: '$\\text{Anh hùng cứu nước (Chính luận sắc bén)} + \\text{Nghệ sĩ tài hoa (Thơ Nôm giàu nhạc điệu)}$', note: 'Ghi nhớ: Quốc âm thi tập có 254 bài thơ Nôm sáng tạo thể thơ thất ngôn xen lục ngôn' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c6-l1-d1',
            typeName: 'Dạng 1: Hệ thống hóa sự nghiệp văn học và đóng góp của tác gia Nguyễn Trãi',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân tách rạch ròi $2$ mảng sáng tác: **Văn chính luận** (vũ khí chiến đấu "có sức mạnh của mười vạn quân") và **Thơ trữ tình** (tâm hồn nghệ sĩ yêu thiên nhiên, thương dân).',
              'Khẳng định vị trí mở đường của *Quốc âm thi tập* trong tiến trình văn học chữ Nôm Việt Nam.',
            ],
            examplePromptMd: 'Vì sao nói Nguyễn Trãi là sự kết hợp kì diệu giữa "người anh hùng" và "người nghệ sĩ"?',
            exampleSolutionMd: '• **Người anh hùng:** dâng *Bình Ngô sách*, dùng văn chương làm vũ khí địch vận, viết *Bình Ngô đại cáo* khẳng định độc lập dân tộc, cả đời lo cho dân ("lo trước thiên hạ, vui sau thiên hạ").\n• **Người nghệ sĩ:** sở hữu tâm hồn nhạy cảm tinh tế trước cỏ cây hoa lá (*Cảnh ngày hè, Dục Thúy sơn*), tiên phong Việt hóa thơ Đường luật bằng câu thơ 6 chữ (lục ngôn) giàu chất dân tộc.',
            practiceItems: [
              {
                id: 'g10-van-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tập thơ chữ Nôm gồm 254 bài của Nguyễn Trãi — được xem là tập thơ Nôm sớm nhất còn lại của văn học Việt Nam — có tên là gì? (Ghi 4 chữ)',
                hintMd: 'Quốc âm ...',
                expectedAnswer: 'Quốc âm thi tập',
                solutionMd: 'Đó là **Quốc âm thi tập**.',
              },
              {
                id: 'g10-van-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nguyễn Trãi được tổ chức UNESCO công nhận là Danh nhân văn hóa thế giới vào năm nào?',
                hintMd: 'Kỉ niệm 600 năm ngày sinh của ông ($1380 + 600$).',
                expectedAnswer: '1980',
                solutionMd: 'Năm **1980**, nhân kỉ niệm 600 năm ngày sinh, Nguyễn Trãi được UNESCO vinh danh là Danh nhân văn hóa thế giới.',
              },
            ],
          },
          {
            id: 'g10-van-c6-l1-d2',
            typeName: 'Dạng 2: Liên hệ tư tưởng "yêu nước gắn liền với thương dân" trong thơ văn Nguyễn Trãi',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu điểm đột phá tư tưởng của Nguyễn Trãi so với Nho giáo truyền thống: nhân nghĩa không chỉ là trung quân mà trước hết là **yên dân** ("lật thuyền mới biết dân như nước").',
              'Dẫn chứng tiêu biểu từ *Bình Ngô đại cáo* và *Bảo kính cảnh giới (bài 43)*.',
            ],
            examplePromptMd: 'Trích dẫn và giải thích ngắn gọn hai câu cuối bài *Bảo kính cảnh giới số 43*: "Dẽ có Ngu cầm đàn một tiếng / Dân giàu đủ khắp đòi phương".',
            exampleSolutionMd: 'Trong phút giây thảnh thơi ngắm cảnh mùa hè rực rỡ, ước mơ cháy bỏng nhất của Nguyễn Trãi không phải hưởng lạc cho riêng mình mà là có cây đàn vua Thuấn để gảy khúc nam phong mang lại cuộc sống **ấm no, giàu đủ cho nhân dân khắp mọi phương** — biểu hiện cao đẹp nhất của tấm lòng "ưu ái cũ".',
            practiceItems: [
              {
                id: 'g10-van-c6-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu thơ "Dẽ có Ngu cầm đàn một tiếng", điển tích "Ngu cầm" nhắc tới cây đàn của vị vua hiền nào thời cổ đại?',
                hintMd: 'Vua Ngu Thuấn (vị vua gảy đàn cầu mưa thuận gió hòa, dân giàu nước mạnh).',
                expectedAnswer: 'Vua Thuấn',
                solutionMd: '"Ngu cầm" là cây đàn của **Vua Thuấn** (Ngu Thuấn), tượng trưng cho triều đại thái bình, thịnh trị.',
              },
              {
                id: 'g10-van-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao Nguyễn Trãi sử dụng câu $6$ chữ (lục ngôn) kết bài *Bảo kính cảnh giới số 43* ("Dân giàu đủ khắp đòi phương") trong thể thơ thất ngôn bát cú?',
                hintMd: 'Câu 6 chữ ngắt nhịp dồn nén, rắn rỏi, tạo điểm nhấn tư tưởng và mang âm điệu thuần Việt tự nhiên.',
                solutionMd: 'Việc sáng tạo câu **lục ngôn** (6 chữ) ở câu kết phá vỡ khuôn sáo Đường luật, tạo âm điệu chắc khỏe, dồn nén cảm xúc để khắc sâu lí tưởng cao đẹp nhất đời ông: khát vọng hạnh phúc cho muôn dân.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHẬN DIỆN THƠ NÔM Ức TRAI',
          title: 'Dấu ấn sáng tạo lớn nhất của thơ Nôm Nguyễn Trãi: Câu 6 chữ xen câu 7 chữ!',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Lúng túng khi thấy bài thơ Đường luật 8 câu lại có câu chỉ 6 chữ tưởng chép thiếu.',
          proMd: 'Đó chính là thể **thất ngôn xen lục ngôn** — sáng tạo Việt hóa độc đáo nhất của Nguyễn Trãi trong *Quốc âm thi tập*! Hễ thấy câu 6 chữ trong bài thơ Nôm 8 câu, hãy phân tích ngay tác dụng **dồn nén cảm xúc, tạo giọng điệu mộc mạc, gần gũi lời ăn tiếng nói dân tộc**!',
          traps: [
            'Nhầm *Bình Ngô đại cáo* viết bằng chữ Nôm (tác phẩm viết bằng **chữ Hán**; còn *Quốc âm thi tập* mới là chữ Nôm!).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c6-l1-qc1',
            questionMd: 'Tác phẩm nào sau đây của Nguyễn Trãi được viết bằng chữ Nôm?',
            options: ['*Bình Ngô đại cáo*', '*Quân trung từ mệnh tập*', '*Quốc âm thi tập*', '*Dục Thúy sơn*'],
            correctIdx: 2,
            explainMd: '*Quốc âm thi tập* là tập thơ chữ Nôm tiêu biểu của Nguyễn Trãi; 3 tác phẩm kia viết bằng chữ Hán.',
          },
        ],
      },
      {
        id: 'g10-van-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Đọc hiểu Thơ Nguyễn Trãi (*Bảo kính cảnh giới 43* · *Dục Thúy sơn*) & Điển cố, Điển tích',
        titleCtst: 'Cảnh ngày hè (Bảo kính cảnh giới 43) · Thực hành tiếng Việt: Biện pháp tu từ & Điển tích',
        estimatedMinutes: 18,
        summaryBullets: [
          '*Bảo kính cảnh giới bài 43* (*Cảnh ngày hè*): bức tranh thiên nhiên mùa hè tràn đầy sức sống (hòe lục **đùn đùn**, thạch lựu **phun** đỏ, hồng liên **tiễn** mùi hương) kết hợp âm thanh rộn rã đời thường (chợ cá lao xao, ve dắng dỏi) $\\to$ tấm lòng yêu đời, thương dân sâu sắc.',
          '*Dục Thúy sơn* (Thơ chữ Hán ngũ ngôn luật): vẻ đẹp kì ảo, thanh thoát của núi Dục Thúy ("như hoa sen nổi trên mặt nước", bóng tháp như trâm ngọc) và nỗi hoài niệm bậc hiền tài Trương Hán Siêu.',
          'Tiếng Việt: **Điển cố / Điển tích** (VD: *Ngu cầm*, *cây trâm ngọc*, *nằm gai nếm mật*) giúp câu thơ hàm súc, sâu sắc, giàu liên tưởng văn hóa.',
        ],
        formulas: [
          { label: 'Động từ mạnh Cảnh ngày hè', latex: '$\\text{Đùn đùn (hòe)} \\cdot \\text{Phun (lựu)} \\cdot \\text{Tiễn (sen)} \\Rightarrow \\text{Sức sống mãnh liệt từ bên trong}$', note: 'Thiên nhiên không tĩnh tại ước lệ mà đang trào dâng nhựa sống!' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c6-l2-d1',
            typeName: 'Dạng 1: Phân tích hệ thống động từ mạnh, hình ảnh và cảm nhận đa giác quan trong *Bảo kính cảnh giới 43*',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ ra sự huy động đồng thời nhiều giác quan: thị giác (xanh hòe, đỏ lựu, hồng sen), khứu giác (hương sen), thính giác (lao xao chợ cá, dắng dỏi tiếng ve).',
              'Cắt nghĩa các động từ mạnh *đùn đùn, giương, phun, tiễn* và nhịp thơ $1/2/3$ ở câu mở đầu ("Rồi / hóng mát / thuở ngày trường").',
            ],
            examplePromptMd: 'Phân tích giá trị biểu đạt của các động từ *đùn đùn, phun, tiễn* trong $3$ câu thơ tả cảnh mùa hè của Nguyễn Trãi.',
            exampleSolutionMd: 'Thay vì dùng tính từ tĩnh, Nguyễn Trãi chọn $3$ động từ cực mạnh (*đùn đùn*: sức xanh tầng tầng lớp lớp trỗi dậy; *phun*: sắc đỏ hoa lựu bật tung như có nội lực bên trong; *tiễn*: hương sen tỏa ngát), khiến bức tranh mùa hè như một sinh thể căng tràn nhựa sống, phản ánh tâm hồn yêu thiên nhiên tha thiết của thi nhân.',
            practiceItems: [
              {
                id: 'g10-van-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu "Lao xao chợ cá làng ngư phủ / Dắng dỏi cầm ve lầu tịch dương", hai từ láy tượng thanh nào đã được đặt lên đầu câu bằng phép đảo ngữ? (Ghi: Lao xao, Dắng dỏi)',
                hintMd: 'Hai từ láy mở đầu câu 5 và câu 6.',
                expectedAnswer: 'Lao xao, Dắng dỏi',
                solutionMd: 'Hai từ láy **Lao xao, Dắng dỏi** đảo lên đầu câu làm nổi bật nhịp sống sinh hoạt thanh bình, rộn rã của làng quê.',
              },
              {
                id: 'g10-van-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nghĩa của từ cổ "Rồi" trong câu mở đầu "Rồi hóng mát thuở ngày trường" là gì? (Ghi: rảnh rỗi / sau đó)',
                hintMd: 'Hoàn cảnh hiếm hoi cả đời bận rộn việc nước mới có lúc nhàn nhã.',
                expectedAnswer: 'rảnh rỗi',
                solutionMd: '"Rồi" là từ cổ mang nghĩa **rảnh rỗi, nhàn rỗi** (cho thấy cả đời Nguyễn Trãi luôn tất bật lo việc nước, hiếm lắm mới có phút rảnh tay).',
              },
            ],
          },
          {
            id: 'g10-van-c6-l2-d2',
            typeName: 'Dạng 2: Giải mã tác dụng của điển cố, điển tích trong văn học trung đại',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giải thích nghĩa gốc của điển tích (câu chuyện/nhân vật lịch sử nào).',
              'Nêu tác dụng biểu đạt trong ngữ cảnh bài thơ: cô đọng tư tưởng, tạo vẻ trang nhã, uyên bác.',
            ],
            examplePromptMd: 'Nêu tác dụng của điển cố "Nằm gai nếm mật" (Việt Vương Câu Tiễn) trong *Bình Ngô đại cáo*.',
            exampleSolutionMd: 'Gợi nhắc điển tích vua Việt Vương Câu Tiễn nếm mật nằm gai nuôi chí phục quốc $\\Rightarrow$ khắc họa cô đọng ý chí bền bỉ, quyết tâm nung nấu và nghị lực phi thường của Lê Lợi và nghĩa quân Lam Sơn trước ngày khởi nghĩa.',
            practiceItems: [
              {
                id: 'g10-van-c6-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài thơ *Dục Thúy sơn*, Nguyễn Trãi so sánh ngọn núi Dục Thúy nổi lên giữa mặt nước giống hình ảnh nào? (Ghi 2 chữ)',
                hintMd: '"Liên hoa phù thủy thượng" — hoa ...',
                expectedAnswer: 'Hoa sen',
                solutionMd: 'Núi Dục Thúy được ví như **Hoa sen** nổi trên mặt nước (rất thanh khiết, mĩ lệ).',
              },
              {
                id: 'g10-van-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $2$ tác dụng nghệ thuật cơ bản của việc sử dụng điển tích, điển cố trong thơ văn trung đại.',
                hintMd: 'Tính hàm súc (ý tại ngôn ngoại) và chiều sâu văn hóa, trang trọng.',
                solutionMd: '1) Giúp lời văn **hàm súc, cô đọng** (dùng vài chữ gợi cả một câu chuyện lớn).\n2) Tăng **tính uyên bác, trang trọng và sức gợi liên tưởng** sâu sắc cho tác phẩm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CẢNH HÈ KHÔNG TĨNH',
          title: 'Điểm khác biệt của *Cảnh ngày hè* so với thơ cổ điển thông thường',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Chỉ nhận xét chung chung "cảnh thiên nhiên đẹp và yên bình".',
          proMd: 'Thơ trung đại hay chuộng cảnh thu tĩnh lặng, thanh đạm; riêng Nguyễn Trãi chọn **mùa hè rực rỡ, chói chang** với toàn **động từ bùng nổ (*đùn đùn, phun, tiễn*)** và âm thanh **chợ cá đời thường** $\\Rightarrow$ cho thấy một tâm hồn cực kì gần dân và tràn trề sức sống!',
          traps: [
            'Hiểu nhầm từ "Rồi" trong "Rồi hóng mát" là "sau đó" (nghĩa đúng là **rảnh rỗi**!).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c6-l2-qc1',
            questionMd: 'Bức tranh thiên nhiên trong *Bảo kính cảnh giới (bài 43)* của Nguyễn Trãi được cảm nhận bằng những giác quan nào?',
            options: [
              'Chỉ có thị giác',
              'Thị giác và thính giác',
              'Thị giác, thính giác, khứu giác và cảm nhận tinh tế của tâm hồn',
              'Chỉ có thính giác',
            ],
            correctIdx: 2,
            explainMd: 'Tác giả huy động tổng hòa thị giác (hòe, lựu, sen), khứu giác (hương sen), thính giác (chợ cá, tiếng ve) và tấm lòng yêu đời sâu sắc.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 7 (HK2) ====================
  {
    id: 'g10-van-c7',
    grade: 10,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 7,
    titleKntt: 'Bài 7: Quyền năng của người kể chuyện',
    titleCtst: 'Bài 8: Đất nước và con người (Truyện ngắn hiện đại)',
    ctstRef: 'Bài 8 · CTST Ngữ văn 10 Tập 2',
    lessons: [
      {
        id: 'g10-van-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Truyện ngắn hiện đại (Người cầm quyền khôi phục uy quyền · Dưới bóng hoàng lan · Một chuyện đùa nho nhỏ)',
        titleCtst: 'Đất rừng phương Nam · Giang · Xuân về (Ngôi kể & Lời người kể chuyện – Lời nhân vật)',
        estimatedMinutes: 20,
        summaryBullets: [
          'Phân biệt $2$ loại người kể chuyện phổ biến: **Người kể chuyện toàn tri** (ngôi thứ ba, biết hết mọi việc quá khứ–tương lai và ý nghĩ thầm kín của mọi nhân vật, như V. Huy-gô trong *Những người khốn khổ*) và **Người kể chuyện hạn tri** (ngôi thứ nhất xưng "tôi" hoặc ngôi ba gắn vào điểm nhìn $1$ nhân vật, như *Dưới bóng hoàng lan* – Thạch Lam).',
          'Trong truyện ngắn hiện đại, **lời người kể chuyện** và **lời nhân vật** (đối thoại, độc thoại nội tâm, lời nửa trực tiếp) thường đan xen hòa quyện để soi chiếu chiều sâu tâm lí tinh tế.',
          '*Dưới bóng hoàng lan* (Thạch Lam): cốt truyện không có biến cố gay cấn ("truyện không có cốt truyện"), sức hấp dẫn đến từ dòng cảm xúc nhẹ nhàng, trong trẻo về tình bà cháu, mùi hương hoàng lan kí ức và tình cảm chớm nở giữa Thanh với Nga.',
        ],
        formulas: [
          { label: 'Phân biệt Lời văn tự sự', latex: '$\\text{Lời người kể chuyện (Dẫn dắt, bình luận)} \\;\\leftrightarrow\\; \\text{Lời nhân vật (Đối thoại, Độc thoại nội tâm)}$', note: 'Lời nửa trực tiếp: nằm trong lời người kể nhưng mang giọng điệu, cảm xúc của nhân vật' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c7-l1-d1',
            typeName: 'Dạng 1: Phân biệt người kể chuyện toàn tri vs hạn tri & Phân tích lời người kể – lời nhân vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra phạm vi hiểu biết của người kể: biết suy nghĩ của nhiều nhân vật & bình luận trực tiếp $\\to$ **toàn tri**; chỉ nhìn thế giới qua con mắt $1$ nhân vật $\\to$ **hạn tri**.',
              'Chỉ rõ sự giao thoa giữa lời kể khách quan và dòng tâm trạng nhân vật (đặc biệt ở Thạch Lam, Sê-khốp).',
            ],
            examplePromptMd: 'Trong *Dưới bóng hoàng lan* (Thạch Lam), việc đặt điểm nhìn chủ yếu vào nhân vật Thanh (ngôi kể thứ ba hạn tri) tạo ra hiệu quả nghệ thuật gì?',
            exampleSolutionMd: 'Giúp người đọc trực tiếp **đồng cảm và hòa mình vào dòng hồi ức ấm áp, yên bình** của Thanh khi trở về ngôi nhà xưa; mọi chi tiết (bóng mát vườn cây, mái tóc bạc của bà, hương hoa hoàng lan, ánh mắt Nga) đều thấm đẫm vẻ đẹp thơ mộng, dịu dàng.',
            practiceItems: [
              {
                id: 'g10-van-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Người kể chuyện ngôi thứ ba biết rõ mọi diễn biến sự việc ở nhiều không gian và thấu hiểu suy nghĩ sâu kín của tất cả các nhân vật được gọi là người kể chuyện toàn tri hay hạn tri? (Ghi: toàn tri / hạn tri)',
                hintMd: '"Toàn" = tất cả, "tri" = biết.',
                expectedAnswer: 'toàn tri',
                solutionMd: 'Đó là người kể chuyện **toàn tri**.',
              },
              {
                id: 'g10-van-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong đoạn trích *Người cầm quyền khôi phục uy quyền* (V. Huy-gô), cuộc đối đầu giữa Giăng Van-giăng và thanh tra Gia-ve đại diện cho xung đột giữa hai sức mạnh nào?',
                hintMd: 'Lòng nhân ái, tình thương cứu rỗi >< quyền lực pháp luật cứng nhắc, vô cảm.',
                solutionMd: 'Đó là xung đột quyết liệt giữa **sức mạnh của tình yêu thương, lòng nhân ái cao cả** (Giăng Van-giăng) với **quyền lực tàn nhẫn, máy móc, vô cảm** (thanh tra Gia-ve) — và cuối cùng chính ánh sáng nhân đạo mới là quyền năng chiến thắng.',
              },
            ],
          },
          {
            id: 'g10-van-c7-l1-d2',
            typeName: 'Dạng 2: Phân tích "truyện không có cốt truyện" (Truyện tâm lí giàu chất thơ)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Không đi tìm xung đột dữ dội; thay vào đó hãy lần theo **mạch cảm giác, kí ức và các biểu tượng** (như mùi hương hoàng lan, bàn chân nhỏ bé in trên cát).',
              'Nhấn mạnh giọng văn nhẹ nhàng, tinh tế, giàu chất thơ và thông điệp nâng niu những điều bình dị.',
            ],
            examplePromptMd: 'Hình ảnh "mùi hương hoa hoàng lan" lặp đi lặp lại trong truyện ngắn Thạch Lam mang ý nghĩa biểu tượng gì?',
            exampleSolutionMd: 'Mùi hương hoàng lan là **sợi dây kết nối quá khứ và hiện tại**, biểu tượng cho sự dịu dàng, thủy chung của tình thân gia đình, tình yêu đầu đời trong sáng và chốn bình yên nuôi dưỡng tâm hồn con người giữa bộn bề cuộc sống.',
            practiceItems: [
              {
                id: 'g10-van-c7-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong truyện ngắn *Một chuyện đùa nho nhỏ* (Sê-khốp), nhân vật "tôi" đã nói câu gì với Na-đi-a khi hai người trượt tuyết xuống dốc? (Ghi 4 chữ)',
                hintMd: 'Câu tỏ tình bằng giọng đùa cợt theo tiếng gió: "Na-đi-a, anh ...!"',
                expectedAnswer: 'anh yêu em',
                solutionMd: 'Nhân vật "tôi" thì thầm câu **"Na-đi-a, anh yêu em"** — câu đùa tưởng nhỏ nhưng lại gieo mầm thương nhớ sâu sắc và trở thành kỉ niệm đẹp nhất đời Na-đi-a.',
              },
              {
                id: 'g10-van-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu thông điệp nhân sinh sâu sắc rút ra từ *Một chuyện đùa nho nhỏ* của A. Sê-khốp.',
                hintMd: 'Đừng đùa cợt với tình cảm chân thành của người khác; hãy dũng cảm sống thật với trái tim và trân trọng hạnh phúc khi còn kịp.',
                solutionMd: 'Tác phẩm nhắc nhở con người **không nên đùa giỡn với tình cảm chân thành**, cần dũng cảm vượt qua sự hèn nhát, ích kỉ để bày tỏ yêu thương và biết trân trọng những khoảnh khắc hạnh phúc giản dị kẻo ân hận khi thời gian qua đi.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẮT LỜI NỬA TRỰC TIẾP',
          title: 'Phân biệt nhanh $3$ dạng lời trong truyện ngắn hiện đại',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Nhầm tất cả câu không có ngoặc kép đều là lời khách quan của tác giả.',
          proMd: '• Có dấu ngoặc kép / gạch đầu dòng $\\to$ **Lời trực tiếp của nhân vật**.\n• Kể khách quan hành động bên ngoài $\\to$ **Lời người kể chuyện**.\n• Không có ngoặc kép nhưng ngập tràn câu cảm thán, câu hỏi băn khoăn của nhân vật $\\to$ **Lời nửa trực tiếp** (giọng nhân vật hòa tan vào lời người kể)!',
          traps: [
            'Cho rằng *Dưới bóng hoàng lan* nhạt nhẽo vì "không có cao trào đánh nhau" (giá trị truyện Thạch Lam nằm ở chiều sâu cảm giác và chất thơ!).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c7-l1-qc1',
            questionMd: 'Đặc điểm nổi bật nhất trong phong cách truyện ngắn của Thạch Lam qua *Dưới bóng hoàng lan* là:',
            options: [
              'Cốt truyện trinh thám li kì, gay cấn',
              'Ngôn ngữ châm biếm, đả kích dữ dội',
              'Cốt truyện giản dị, giàu chất thơ, đi sâu vào những rung động tâm lí tinh tế',
              'Đậm yếu tố kì ảo, thần thoại',
            ],
            correctIdx: 2,
            explainMd: 'Truyện ngắn Thạch Lam nổi tiếng giàu chất thơ, khai thác tinh tế thế giới nội tâm trong trẻo của con người.',
          },
        ],
      },
      {
        id: 'g10-van-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Biện pháp tu từ Chêm xen, Liệt kê & Viết bài phân tích nghệ thuật trần thuật',
        titleCtst: 'Biện pháp chêm xen, liệt kê · Viết bài văn nghị luận phân tích một tác phẩm văn học (chú trọng chủ đề & nhân vật)',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Biện pháp chêm xen (thành phần phụ chú)**: xen thêm một cụm từ/câu vào giữa câu (thường đặt trong **dấu ngoặc đơn `(...)`, giữa hai dấu gạch ngang `— ... —` hoặc hai dấu phẩy**) nhằm bổ sung thông tin, nhấn mạnh sắc thái cảm xúc hoặc lời bình luận của người kể.',
          '**Biện pháp liệt kê**: sắp xếp nối tiếp các từ/cụm từ cùng loại để diễn tả đầy đủ, sinh động, tăng nhịp điệu biểu cảm.',
          'Khi phân tích **nghệ thuật trần thuật** của $1$ truyện ngắn, tập trung vào $3$ mũi nhọn: **(1) Ngôi kể & dịch chuyển điểm nhìn**, **(2) Giọng điệu kể chuyện**, **(3) Cách tổ chức lời kể – lời nhân vật và chi tiết nghệ thuật**.',
        ],
        formulas: [
          { label: 'Nhận diện Chêm xen', latex: '$\\text{Dấu hiệu hình thức: } (\\dots) \\;\\text{hoặc}\\; \\text{— } \\dots \\text{ —} \\;\\text{hoặc}\\; , \\dots ,$', note: 'Chêm xen vừa bổ sung thông tin vừa thể hiện thái độ chủ quan của người viết' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c7-l2-d1',
            typeName: 'Dạng 1: Nhận diện và nêu tác dụng của biện pháp tu từ Chêm xen và Liệt kê',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm thành phần đặt trong dấu ngoặc đơn hoặc giữa hai dấu gạch ngang (chêm xen); tìm chuỗi từ ngữ cùng loại nối nhau bằng dấu phẩy (liệt kê).',
              'Nêu $2$ lớp tác dụng: về nội dung (bổ sung thông tin/diễn tả trọn vẹn điều gì) và về nghệ thuật (tạo nhịp điệu, giọng điệu thân mật/xúc động/mỉa mai).',
            ],
            examplePromptMd: 'Chỉ ra thành phần chêm xen và nêu tác dụng trong câu: *"Cô bé nhà bên (có ai ngờ) / Cũng vào du kích!"* (Giang Nam).',
            exampleSolutionMd: '• **Thành phần chêm xen:** *(có ai ngờ)*.\n• **Tác dụng:** bộc lộ trực tiếp cảm xúc ngạc nhiên, xúc động và niềm tự hào dịu dàng của nhân vật trữ tình trước sự trưởng thành bất ngờ của người bạn thuở nhỏ.',
            practiceItems: [
              {
                id: 'g10-van-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu *"Làng quê tôi — nơi chôn nhau cắt rốn của bao thế hệ — luôn xanh mát bóng tre"*, cụm từ nào là thành phần chêm xen? (Ghi ngắn gọn 4 chữ đầu)',
                hintMd: 'Cụm từ nằm giữa hai dấu gạch ngang.',
                expectedAnswer: 'nơi chôn nhau cắt',
                solutionMd: 'Thành phần chêm xen là **"nơi chôn nhau cắt rốn của bao thế hệ"**, giúp nhấn mạnh sự gắn bó thiêng liêng với quê hương.',
              },
              {
                id: 'g10-van-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra biện pháp tu từ và tác dụng trong câu: "Cảnh vật vẫn y nguyên như thuở nào: mái ngói rêu phong, bậc thềm đá mòn, giàn thiên lí thơm dịu và bóng hoàng lan rợp mát."',
                hintMd: 'Biện pháp liệt kê chuỗi hình ảnh thân thương của ngôi nhà xưa.',
                solutionMd: 'Biện pháp **liệt kê** (*mái ngói rêu phong, bậc thềm đá mòn, giàn thiên lí, bóng hoàng lan*): tái hiện đầy đủ, sinh động không gian kỉ niệm bình yên, giàu sức gợi thương nhớ.',
              },
            ],
          },
          {
            id: 'g10-van-c7-l2-d2',
            typeName: 'Dạng 2: Viết đoạn văn phân tích tác dụng của nghệ thuật trần thuật trong một đoạn trích truyện',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định đúng ngôi kể, điểm nhìn và giọng điệu chủ đạo (trầm lắng, xót thương, hào hùng hay giễu nhại).',
              'Trích dẫn $1-2$ câu văn có sự kết hợp lời kể và lời nhân vật để chứng minh tài năng kể chuyện.',
            ],
            examplePromptMd: 'Viết $3-4$ câu phân tích giọng điệu trần thuật của Thạch Lam trong *Dưới bóng hoàng lan*.',
            exampleSolutionMd: 'Giọng điệu trần thuật trong *Dưới bóng hoàng lan* chậm rãi, thủ thỉ và thấm đẫm chất trữ tình. Nhà văn không dùng những câu văn gay gắt hay kịch tính mà ưu tiên câu văn giàu nhịp điệu êm ái, xen lẫn những lời cảm nhận tinh tế từ điểm nhìn của nhân vật Thanh. Chính giọng kể dịu dàng ấy đã biến một câu chuyện đời thường giản dị thành khúc nhạc êm đềm về tình thân và kỉ niệm.',
            practiceItems: [
              {
                id: 'g10-van-c7-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu văn: "Mùa xuân đến mang theo hoa đào, hoa mai, hoa mận và tiếng chim ríu rít", tác giả sử dụng biện pháp tu từ nào là chủ yếu? (Ghi 2 chữ)',
                hintMd: 'Kể nối tiếp hàng loạt hình ảnh mùa xuân.',
                expectedAnswer: 'Liệt kê',
                solutionMd: 'Đó là biện pháp **Liệt kê**.',
              },
              {
                id: 'g10-van-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đặt $1$ câu văn có sử dụng biện pháp tu từ **chêm xen** (dùng dấu gạch ngang hoặc ngoặc đơn) nói về tầm quan trọng của việc đọc sách.',
                hintMd: 'VD: Sách — người thầy lặng lẽ và kiên nhẫn nhất của nhân loại — mở ra trước mắt ta muôn vàn chân trời tri thức.',
                solutionMd: 'Ví dụ chuẩn: *"Sách — người thầy lặng lẽ mà bao dung nhất của nhân loại — luôn sẵn sàng mở ra trước mắt ta những chân trời tri thức vô tận."*',
              },
            ],
          },
        ],
        trick: {
          tag: 'DẤU HIỆU CHÊM XEN',
          title: 'Thấy dấu `(...)` hoặc cặp `— ... —` trong đề Đọc hiểu → nghĩ ngay đến Chêm xen!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Đọc câu có ngoặc đơn mà không nhận ra đó là biện pháp tu từ chêm xen.',
          proMd: 'Nếu bỏ phần nằm trong `(...)` hay `— ... —` đi mà câu văn **vẫn trọn vẹn cấu trúc chủ – vị**, thì phần đó chắc chắn là **biện pháp chêm xen** dùng để bổ sung thông tin hoặc bộc lộ thái độ tinh tế của tác giả!',
          traps: [
            'Nhầm thành phần chêm xen với thành phần giải thích bắt buộc của câu.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c7-l2-qc1',
            questionMd: 'Biện pháp tu từ chêm xen thường được đánh dấu bằng dấu câu nào sau đây?',
            options: [
              'Dấu chấm hỏi và dấu chấm than',
              'Dấu ngoặc đơn, hai dấu gạch ngang hoặc hai dấu phẩy',
              'Dấu hai chấm và dấu chấm lửng',
              'Dấu chấm phẩy',
            ],
            correctIdx: 1,
            explainMd: 'Thành phần chêm xen thường tách biệt bằng dấu ngoặc đơn, cặp dấu gạch ngang hoặc cặp dấu phẩy.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 8 (HK2) ====================
  {
    id: 'g10-van-c8',
    grade: 10,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 8,
    titleKntt: 'Bài 8: Thế giới đa dạng của thông tin',
    titleCtst: 'Bài 4: Những di sản văn hóa (Văn bản thông tin)',
    ctstRef: 'Bài 4 · CTST Ngữ văn 10 Tập 1',
    lessons: [
      {
        id: 'g10-van-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản thông tin tổng hợp (Bản tin, Infographic, Phóng sự văn hóa)',
        titleCtst: 'Đọc văn bản thông tin có lồng ghép miêu tả, tự sự, biểu cảm & phương tiện phi ngôn ngữ',
        estimatedMinutes: 16,
        summaryBullets: [
          'Văn bản thông tin tổng hợp (như *Sự sống và cái chết*, *Nghệ thuật truyền thống của người Việt*, *Phục hồi tầng ozone*) kết hợp **thông tin khách quan** với các yếu tố **miêu tả, tự sự, biểu cảm, nghị luận** để tăng sức hấp dẫn.',
          'Cấu trúc bản tin chuẩn (hình tháp ngược): **Sa-pô** (đoạn tóm tắt nổi bật ngay dưới nhan đề) $\\to$ **Thông tin cốt lõi (5W1H: Ai, Cái gì, Ở đâu, Khi nào, Tại sao, Như thế nào)** $\\to$ **Chi tiết mở rộng**.',
          'Phương tiện phi ngôn ngữ (biểu đồ, sơ đồ, hình ảnh, số liệu, màu sắc, cỡ chữ) giúp **trực quan hóa thông tin phức tạp**, tăng độ tin cậy và tốc độ tiếp nhận.',
        ],
        formulas: [
          { label: 'Đọc VB Thông tin', latex: '$\\text{Nhan đề + Sa-pô} \\to \\text{5W1H + Dữ liệu} \\to \\text{Yếu tố lồng ghép & Phi ngôn ngữ} \\to \\text{Thái độ tác giả}$', note: 'Phân biệt rõ Dữ liệu khách quan (Fact) vs Quan điểm chủ quan (Opinion)!' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c8-l1-d1',
            typeName: 'Dạng 1: Phân tích cấu trúc văn bản thông tin, tác dụng của sa-pô, đề mục và phương tiện phi ngôn ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ chức năng từng thành phần hình thức: **Nhan đề** (gọi tên đề tài), **Sa-pô** (tóm tắt dẫn dắt, kích thích tò mò), **Đề mục** (phân tầng mạch thông tin), **Hình ảnh/Biểu đồ** (minh họa trực quan).',
              'Xác định thái độ, quan điểm ngầm của người viết thể hiện qua cách lựa chọn dữ liệu và từ ngữ đánh giá.',
            ],
            examplePromptMd: 'Nêu tác dụng của việc kết hợp **số liệu thống kê** và **biểu đồ** trong một văn bản thông tin về tình trạng ô nhiễm rác thải nhựa đại dương.',
            exampleSolutionMd: '• **Về nội dung:** cung cấp bằng chứng định lượng chính xác, khách quan về quy mô nghiêm trọng của ô nhiễm rác thải nhựa.\n• **Về hình thức/thuyết phục:** trực quan hóa con số khô khan, giúp người đọc dễ hình dung xu hướng biến động và nâng cao ý thức hành động bảo vệ môi trường.',
            practiceItems: [
              {
                id: 'g10-van-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đoạn văn ngắn in đậm nằm ngay dưới nhan đề bài báo nhằm tóm tắt thông tin trọng tâm và thu hút người đọc được gọi là gì? (Ghi 2 chữ có gạch nối)',
                hintMd: 'Thuật ngữ báo chí gốc Pháp: Sa-...',
                expectedAnswer: 'Sa-pô',
                solutionMd: 'Đoạn tóm tắt dẫn nhập dưới nhan đề báo chí gọi là **Sa-pô** (chapeau).',
              },
              {
                id: 'g10-van-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Việc lồng ghép yếu tố **miêu tả** và **tự sự** vào văn bản thông tin giới thiệu một lễ hội truyền thống mang lại tác dụng gì?',
                hintMd: 'Giúp thông tin không khô khan, tái hiện sống động không khí lễ hội và khơi gợi cảm xúc trân trọng di sản.',
                solutionMd: 'Giúp văn bản thông tin bớt khô khan, tái hiện **sinh động không gian, màu sắc và diễn biến lễ hội**, đồng thời khơi gợi niềm tự hào và tình yêu văn hóa dân tộc ở người đọc.',
              },
            ],
          },
          {
            id: 'g10-van-c8-l1-d2',
            typeName: 'Dạng 2: Đánh giá độ tin cậy của thông tin & Phân biệt Sự thật (Fact) vs Ý kiến (Opinion)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kiểm tra nguồn dẫn (cơ quan khoa học, báo chính thống, thời điểm cập nhật) để đánh giá độ tin cậy.',
              'Tách biệt **sự thật kiểm chứng được** (số liệu, ngày tháng, sự kiện) với **ý kiến/nhận xét cá nhân** (có từ ngữ đánh giá như *tuyệt vời, đáng lo ngại, nên làm*).',
            ],
            examplePromptMd: 'Trong hai câu sau, câu nào là dữ liệu khách quan, câu nào là quan điểm chủ quan?\n(1) Năm 2023, lượng rác thải nhựa thải ra biển toàn cầu vượt mức 10 triệu tấn.\n(2) Mỗi bạn trẻ nên nói không với ống hút nhựa dùng một lần để cứu đại dương.',
            exampleSolutionMd: '• Câu (1) là **dữ liệu khách quan** (con số thực tế có thể kiểm chứng).\n• Câu (2) là **quan điểm/lời kêu gọi chủ quan** của tác giả.',
            practiceItems: [
              {
                id: 'g10-van-c8-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu "Nghị định thư Montreal ký năm 1987 đã giúp thu hẹp đáng kể lỗ thủng tầng ozone", chi tiết "ký năm 1987" là thông tin khách quan hay ý kiến chủ quan? (Ghi: khách quan / chủ quan)',
                hintMd: 'Mốc thời gian lịch sử xác thực, không phụ thuộc cảm xúc người viết.',
                expectedAnswer: 'khách quan',
                solutionMd: 'Mốc thời gian lịch sử "năm 1987" là thông tin **khách quan**.',
              },
              {
                id: 'g10-van-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $2$ tiêu chí quan trọng nhất giúp học sinh kiểm chứng một tin tức trên mạng xã hội trước khi chia sẻ (tránh tin giả).',
                hintMd: 'Kiểm tra nguồn đăng tải chính thống, đối chiếu nhiều nguồn độc lập, kiểm tra thời gian và số liệu gốc.',
                solutionMd: '1) **Kiểm tra nguồn phát hành** (có phải cơ quan báo chí/tổ chức uy tín không).\n2) **Đối chiếu chéo** với ít nhất $2$ nguồn chính thống khác và kiểm tra ngày đăng, ngữ cảnh gốc của hình ảnh/số liệu.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC 5W1H',
          title: 'Tóm tắt bất kì văn bản thông tin dài nào trong 30 giây bằng 5W1H',
          standardTime: '5 phút',
          proTime: '30 giây',
          standardMd: 'Đọc lan man hết bài rồi không biết thông tin chính nằm ở đâu.',
          proMd: 'Quét mắt tìm ngay bộ khung **5W1H**: **What** (Chuyện gì?) – **Who** (Ai?) – **Where** (Ở đâu?) – **When** (Khi nào?) – **Why** (Vì sao?) – **How** (Diễn ra thế nào?)! Đủ 6 câu trả lời là tóm gọn $100\\%$ thông tin văn bản!',
          traps: [
            'Nhầm văn bản thông tin chỉ có thể cung cấp dữ liệu khô khan (văn bản thông tin tổng hợp hoàn toàn có thể lồng ghép yếu tố biểu cảm, nghị luận!).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c8-l1-qc1',
            questionMd: 'Mục đích chính của văn bản thông tin là:',
            options: [
              'Hư cấu thế giới tưởng tượng để giải trí',
              'Cung cấp tri thức, dữ liệu khách quan, chính xác về sự vật, hiện tượng',
              'Bày tỏ cảm xúc riêng tư bằng vần điệu',
              'Kể lại câu chuyện thần thoại cổ xưa',
            ],
            correctIdx: 1,
            explainMd: 'Mục đích cốt lõi của văn bản thông tin là truyền đạt thông tin chính xác, hữu ích cho người đọc.',
          },
        ],
      },
      {
        id: 'g10-van-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Sử dụng phương tiện phi ngôn ngữ & Viết bản nội quy / hướng dẫn nơi công cộng',
        titleCtst: 'Sử dụng phương tiện giao tiếp phi ngôn ngữ · Viết văn bản thông tin tổng hợp',
        estimatedMinutes: 14,
        summaryBullets: [
          'Các phương tiện phi ngôn ngữ phổ biến: **hình ảnh minh họa, biểu đồ cột/tròn/đường, sơ đồ tư duy, bảng biểu, kí hiệu mũi tên, in đậm/màu sắc**.',
          'Chọn đúng loại biểu đồ: **biểu đồ tròn** (thể hiện cơ cấu tỉ lệ %), **biểu đồ đường** (thể hiện xu hướng tăng/giảm theo thời gian), **biểu đồ cột** (so sánh độ lớn giữa các đối tượng).',
          'Viết văn bản hướng dẫn nơi công cộng hoặc infographic truyền thông: phân cấp tiêu đề rõ ràng, câu ngắn, dùng động từ hành động mạnh, kết hợp icon/hình ảnh trực quan.',
        ],
        formulas: [
          { label: 'Chọn chuẩn Biểu đồ', latex: '$\\text{Cơ cấu (\\%): Tròn} \\;|\\; \\text{Xu hướng thời gian: Đường} \\;|\\; \\text{So sánh độ lớn: Cột}$', note: 'Tránh nhầm lẫn loại biểu đồ khi thiết kế bài thuyết trình & infographic' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c8-l2-d1',
            typeName: 'Dạng 1: Lựa chọn phương tiện phi ngôn ngữ phù hợp mục đích trình bày thông tin',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc loại dữ liệu đề bài cho (tỉ lệ phần trăm, diễn biến qua nhiều năm, quy trình các bước hay so sánh danh mục).',
              'Chọn phương tiện tương ứng (biểu đồ tròn, biểu đồ đường, sơ đồ quy trình, bảng so sánh) và giải thích ngắn gọn lí do.',
            ],
            examplePromptMd: 'Để thể hiện tỉ lệ phần trăm các nguồn năng lượng (thủy điện, điện mặt trời, nhiệt điện, điện gió) trong tổng sản lượng điện Việt Nam năm 2025, nên chọn loại biểu đồ nào?',
            exampleSolutionMd: 'Nên chọn **biểu đồ tròn** vì dữ liệu thể hiện **cơ cấu tỉ lệ phần trăm** (tổng $100\\%$) của các thành phần trong một tổng thể tại một thời điểm.',
            practiceItems: [
              {
                id: 'g10-van-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Để biểu diễn sự tăng trưởng nhiệt độ trung bình toàn cầu liên tục từ năm 1950 đến năm 2025, loại biểu đồ nào trực quan nhất? (Ghi: biểu đồ đường / biểu đồ tròn)',
                hintMd: 'Diễn biến xu hướng liên tục theo chuỗi thời gian.',
                expectedAnswer: 'biểu đồ đường',
                solutionMd: 'Chọn **biểu đồ đường** để thể hiện rõ xu hướng tăng dần qua các năm.',
              },
              {
                id: 'g10-van-c8-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Để hướng dẫn học sinh mới $4$ bước mượn sách tại thư viện trường, em nên dùng phương tiện phi ngôn ngữ nào (sơ đồ quy trình mũi tên hay biểu đồ tròn)? Giải thích ngắn gọn.',
                hintMd: 'Các bước nối tiếp nhau theo trình tự thời gian.',
                solutionMd: 'Nên dùng **sơ đồ quy trình có mũi tên đánh số (Bước 1 $\\to$ Bước 4)** vì thể hiện rõ trình tự các thao tác nối tiếp nhau, dễ nhìn và dễ thực hiện ngay.',
              },
            ],
          },
          {
            id: 'g10-van-c8-l2-d2',
            typeName: 'Dạng 2: Chuyển hóa văn bản chữ thành cấu trúc Infographic / Bản hướng dẫn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tách thông tin thành $3-4$ cụm ngắn (Tiêu đề lớn $\\to$ Con số nổi bật $\\to$ Các bước hành động $\\to$ Lời nhắn chốt).',
              'Cắt bỏ từ thừa, mỗi mục tối đa $1-2$ dòng ngắn gọn kèm gợi ý biểu tượng minh họa.',
            ],
            examplePromptMd: 'Thiết kế khung nội dung (3 mục ngắn) cho tờ rơi tuyên truyền "Trường học không rác thải nhựa".',
            exampleSolutionMd: '• **Mục 1 (Con số cảnh báo):** $1$ chai nhựa mất $450$ năm để phân hủy trong tự nhiên.\n• **Mục 2 (3 hành động xanh):** Mang bình nước cá nhân $\\to$ Dùng túi vải/hộp cơm nhiều lần $\\to$ Phân loại rác tại nguồn.\n• **Mục 3 (Thông điệp):** "Hành động nhỏ hôm nay – Trái Đất xanh ngày mai!"',
            practiceItems: [
              {
                id: 'g10-van-c8-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nguyên tắc vàng về văn bản khi thiết kế một Infographic là câu chữ dài chi tiết hay cô đọng – phân cấp rõ ràng? (Ghi: cô đọng – phân cấp rõ ràng)',
                hintMd: 'Infographic ưu tiên khả năng nắm bắt thông tin trong vài giây.',
                expectedAnswer: 'cô đọng – phân cấp rõ ràng',
                solutionMd: 'Văn bản trên Infographic cần **cô đọng – phân cấp rõ ràng** kết hợp hình ảnh/số liệu nổi bật.',
              },
              {
                id: 'g10-van-c8-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $3$ gạch đầu dòng hướng dẫn học sinh sử dụng phòng thí nghiệm an toàn (dạng ngắn gọn, dùng động từ mệnh lệnh tích cực).',
                hintMd: 'Đeo kính/găng tay bảo hộ, đọc kĩ nhãn hóa chất, tắt nguồn điện/nước sau khi xong.',
                solutionMd: '1. Trang bị đầy đủ áo blouse, kính và găng tay bảo hộ trước khi thao tác.\n2. Đọc kĩ nhãn hóa chất và tuân thủ đúng hướng dẫn của giáo viên.\n3. Vệ sinh dụng cụ, khóa van nước và ngắt nguồn điện sau khi kết thúc thí nghiệm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NGUYÊN TẮC 3 GIÂY',
          title: 'Kiểm tra chất lượng bản hướng dẫn bằng bài test "liếc 3 giây"',
          standardTime: '5 phút',
          proTime: '30 giây',
          standardMd: 'Viết bản hướng dẫn thành một khối chữ dày đặc không xuống dòng, không đánh số.',
          proMd: 'Đưa bản hướng dẫn cho người khác nhìn trong **3 giây**: nếu họ nắm được ngay **Tiêu đề – Số bước – Các từ khóa in đậm** thì văn bản của em đã đạt chuẩn truyền thông hiện đại!',
          traps: [
            'Dùng biểu đồ tròn cho các số liệu không phải cơ cấu tỉ lệ (tổng không bằng $100\\%$).',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c8-l2-qc1',
            questionMd: 'Loại biểu đồ thích hợp nhất để so sánh số lượng sách mượn của $5$ lớp khác nhau trong tháng 10 là:',
            options: ['Biểu đồ tròn', 'Biểu đồ cột', 'Sơ đồ Venn', 'Bản đồ địa lí'],
            correctIdx: 1,
            explainMd: 'Biểu đồ cột giúp so sánh trực tiếp độ lớn (số lượng sách) giữa các nhóm đối tượng độc lập.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 9 (HK2) ====================
  {
    id: 'g10-van-c9',
    grade: 10,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 9,
    titleKntt: 'Bài 9: Hành trang cuộc sống',
    titleCtst: 'Bài 9: Khát vọng độc lập và tự do (Nghị luận xã hội)',
    ctstRef: 'Bài 9 · CTST Ngữ văn 10 Tập 2',
    lessons: [
      {
        id: 'g10-van-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản nghị luận xã hội (*Về chính chúng ta* · *Con đường không chọn* · *Một đời như kẻ tìm đường*)',
        titleCtst: 'Nghị luận về một vấn đề xã hội · Bản lĩnh lựa chọn và thái độ sống của tuổi trẻ',
        estimatedMinutes: 18,
        summaryBullets: [
          'Chủ đề xuyên suốt của Bài 9 là **hành trang tinh thần của người trẻ**: sự tự nhận thức bản thân, lòng dũng cảm trước những ngã rẽ cuộc đời (*Con đường không chọn* – Robert Frost), và tinh thần học hỏi không ngừng (*Một đời như kẻ tìm đường* – Phan Văn Trường).',
          'Trong bài thơ triết lí *Con đường không chọn*, hình ảnh **"hai ngã rẽ trong khu rừng vàng"** ẩn dụ cho những lựa chọn khó khăn của đời người; ta chỉ được đi một lối và chính lựa chọn táo bạo, có trách nhiệm sẽ làm nên khác biệt.',
          'Đọc hiểu văn bản nghị luận xã hội cần nắm chắc **luận đề**, **tính đối thoại đa chiều**, và **bài học nhận thức – hành động** rút ra cho bản thân.',
        ],
        formulas: [
          { label: 'Ẩn dụ Hành trang', latex: '$\\text{Tự nhận thức} + \\text{Bản lĩnh lựa chọn} + \\text{Học hỏi suốt đời} = \\text{Trưởng thành}$', note: 'Kết nối tự nhiên giữa ngữ liệu văn học và bài viết NLXH' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c9-l1-d1',
            typeName: 'Dạng 1: Giải mã ẩn dụ triết lí & Thông điệp sống trong ngữ liệu nghị luận/thơ triết lí',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ nghĩa đen của hình ảnh biểu tượng $\\to$ giải mã tầng nghĩa ẩn dụ về cuộc đời con người.',
              'Trình bày quan điểm cá nhân (đồng tình / đồng tình một phần / phản biện) với lí lẽ rõ ràng, văn minh.',
            ],
            examplePromptMd: 'Giải thích ý nghĩa ẩn dụ của hình ảnh "lối đi ít có dấu chân người" trong bài thơ *Con đường không chọn* (Robert Frost).',
            exampleSolutionMd: '"Lối đi ít có dấu chân người" ẩn dụ cho **sự lựa chọn dũng cảm, khác biệt, không đi theo lối mòn đám đông** — nơi đầy thử thách và bất định nhưng lại mở ra cơ hội khám phá bản thân và kiến tạo dấu ấn riêng cho cuộc đời.',
            practiceItems: [
              {
                id: 'g10-van-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài thơ *Con đường không chọn* của Robert Frost, nhân vật trữ tình đứng phân vân trước mấy ngã rẽ trong khu rừng mùa thu?',
                hintMd: '"Hai con đường chia ngả trong rừng vàng..."',
                expectedAnswer: '2',
                solutionMd: 'Nhân vật đứng trước **$2$** ngã rẽ (biểu tượng cho những quyết định quan trọng của đời người).',
              },
              {
                id: 'g10-van-c9-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Theo tinh thần văn bản *Một đời như kẻ tìm đường* (Phan Văn Trường), vì sao cuộc đời mỗi người lại được ví như hành trình "tìm đường" chứ không phải đi trên con đường trải sẵn?',
                hintMd: 'Mỗi cá nhân có năng lực, hoàn cảnh khác nhau; tự tìm đường giúp ta chủ động, trưởng thành qua vấp ngã và sống trọn vẹn ý nghĩa riêng.',
                solutionMd: 'Vì không có công thức thành công chung cho tất cả mọi người; chỉ khi **chủ động dấn thân, thử nghiệm và tự chịu trách nhiệm tìm lối đi riêng**, con người mới khám phá hết tiềm năng và sống một cuộc đời đích thực.',
              },
            ],
          },
          {
            id: 'g10-van-c9-l1-d2',
            typeName: 'Dạng 2: Trả lời câu hỏi bày tỏ quan điểm cá nhân ("Anh/Chị có đồng tình không? Vì sao?")',
            level: 'VAN_DUNG',
            methodSteps: [
              '**Chốt lập trường ngay câu 1:** Em đồng tình / Em đồng tình một phần với quan điểm trên.',
              '**Đưa 2–3 lí lẽ ngắn, sắc nét** (tránh nói nước đôi mơ hồ) kèm 1 liên hệ thực tế bản thân.',
            ],
            examplePromptMd: 'Em có đồng tình với ý kiến: *"Thất bại ở tuổi trẻ là món quà đắt giá giúp ta trưởng thành"* không? Vì sao? (Viết 4–5 dòng)',
            exampleSolutionMd: 'Em **đồng tình** với ý kiến này. Thứ nhất, thất bại giúp người trẻ nhìn thẳng vào điểm yếu của mình để điều chỉnh phương pháp thay vì ảo tưởng. Thứ hai, vấp ngã sớm giúp ta rèn luyện bản lĩnh chịu áp lực và sự kiên cường — những phẩm chất không sách vở nào dạy hết được. Tuy nhiên, thất bại chỉ thật sự là "món quà" khi ta biết rút ra bài học và đứng dậy bước tiếp.',
            practiceItems: [
              {
                id: 'g10-van-c9-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi trả lời câu hỏi Đọc hiểu "Anh/Chị có đồng tình với quan điểm... không? Vì sao?", bước đầu tiên bắt buộc phải viết ở câu mở đầu là gì? (Ghi: Khẳng định quan điểm)',
                hintMd: 'Nêu rõ đồng tình / không đồng tình / đồng tình một phần trước khi giải thích.',
                expectedAnswer: 'Khẳng định quan điểm',
                solutionMd: 'Bắt buộc phải **Khẳng định quan điểm** (đồng tình / không đồng tình / đồng tình một phần) ngay câu đầu tiên để lấy trọn điểm định hướng.',
              },
              {
                id: 'g10-van-c9-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $3-4$ câu nêu quan điểm của em trước ý kiến: *"Chọn nghề theo đam mê luôn tốt hơn chọn nghề theo nhu cầu xã hội."*',
                hintMd: 'Góc nhìn đa chiều (đồng tình một phần): đam mê tạo động lực bền bỉ nhưng cần kết hợp năng lực bản thân và nhu cầu xã hội để phát triển bền vững.',
                solutionMd: 'Em **chỉ đồng tình một phần** với ý kiến trên. Đam mê là ngọn lửa giúp ta gắn bó và sáng tạo lâu dài với công việc, nhưng nếu đam mê tách rời năng lực thực tế và nhu cầu xã hội thì rất dễ rơi vào bế tắc kinh tế. Lí tưởng nhất với người trẻ là tìm điểm giao thoa giữa **điều mình thích, điều mình giỏi và điều xã hội cần**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TƯ DUY ĐA CHIỀU',
          title: 'Chìa khóa "Đồng tình có điều kiện" ăn trọn điểm câu vận dụng cao Đọc hiểu!',
          standardTime: '5 phút',
          proTime: '2 phút',
          standardMd: 'Chỉ khen một chiều hoặc bác bỏ cực đoan khiến lập luận dễ bị sơ hở.',
          proMd: 'Với các nhận định có từ tuyệt đối (*luôn luôn, tất cả, chỉ cần*), hãy dùng công thức vàng: **Khẳng định mặt đúng cốt lõi $\\to$ Bổ sung điều kiện/giới hạn thực tế ("Tuy nhiên...")** — thể hiện tư duy phản biện cực kì chín chắn!',
          traps: [
            'Quên trả lời trực tiếp "Có đồng tình hay không" mà nhảy thẳng vào giải thích.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c9-l1-qc1',
            questionMd: 'Hình ảnh "hai con đường chia ngả trong khu rừng vàng" trong thơ Robert Frost tượng trưng cho:',
            options: [
              'Cảnh đẹp du lịch mùa thu nước Mỹ',
              'Những ngã rẽ và sự lựa chọn quan trọng trong cuộc đời con người',
              'Sự lạc đường trong rừng sâu',
              'Nỗi sợ hãi trước thiên nhiên',
            ],
            correctIdx: 1,
            explainMd: 'Hai ngã rẽ là hình ảnh ẩn dụ giàu tính triết lí cho những lựa chọn mang tính bước ngoặt của đời người.',
          },
        ],
      },
      {
        id: 'g10-van-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Viết bài luận về bản thân & Viết bài Nghị luận xã hội về một vấn đề đời sống',
        titleCtst: 'Viết bài luận về bản thân (Hồ sơ học bổng / Định hướng tương lai) · NLXH',
        estimatedMinutes: 18,
        summaryBullets: [
          '**Bài luận về bản thân** (Personal Statement — rất hữu ích khi xin học bổng, ứng tuyển CLB, du học): không liệt kê thành tích khô khan như CV mà kể **1 câu chuyện/trải nghiệm chân thực** làm nổi bật cá tính, giá trị sống, sự trưởng thành và khát vọng tương lai.',
          '**Bài văn Nghị luận xã hội 600 chữ** (chuẩn thi THPT 2025+): Mở bài (dẫn + nêu vấn đề) $\\to$ Thân bài (**Giải thích** ngắn $\\to$ **Bàn luận/Phân tích** vai trò/biểu hiện + **Dẫn chứng thời sự mới** $\\to$ **Phản biện/Mở rộng** $\\to$ **Bài học nhận thức & hành động**) $\\to$ Kết bài (khẳng định & lan tỏa thông điệp).',
          'Dẫn chứng NLXH điểm cao phải **xác thực, mới mẻ, phân tích ngắn gắn với luận điểm** (tránh dẫn chứng sáo mòn hoặc kể lể dài dòng).',
        ],
        formulas: [
          { label: 'Khung 5 bước NLXH', latex: '$\\text{Giải thích} \\to \\text{Bàn luận + Dẫn chứng} \\to \\text{Phản biện} \\to \\text{Bài học hành động}$', note: 'Đừng quên đoạn Phản biện (bàn mở rộng) — đây là yếu tố phân loại điểm 8+ và 9+!' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c9-l2-d1',
            typeName: 'Dạng 1: Lập dàn ý và viết bài văn Nghị luận xã hội về hành trang tuổi trẻ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giải thích ngắn gọn từ khóa trung tâm trong $2-3$ câu.',
              'Triển khai $2$ luận điểm phân tích (tại sao cần thiết? tác động tích cực gì?), đưa $1-2$ dẫn chứng thực tế tiêu biểu, thêm $1$ đoạn phản biện các biểu hiện lệch lạc và chốt bài học hành động cụ thể của Gen Z.',
            ],
            examplePromptMd: 'Lập dàn ý nhanh cho đề NLXH: *"Suy nghĩ về vai trò của tinh thần tự học đối với học sinh trong kỉ nguyên trí tuệ nhân tạo (AI)."*',
            exampleSolutionMd: '1. **Giải thích:** Tự học là chủ động tìm tòi, chiếm lĩnh và vận dụng tri thức không thụ động chờ nhắc nhở.\n2. **Bàn luận:** (a) Tri thức nhân loại biến đổi từng ngày, AI có thể hỗ trợ nhưng không thay thế tư duy phản biện của người biết tự học; (b) Tự học giúp làm chủ công nghệ, phát triển năng lực suốt đời (DC: các bạn trẻ Việt tự học lập trình, ngoại ngữ đạt giải quốc tế).\n3. **Phản biện:** Phê phán thói ỷ lại AI làm hộ bài, sao chép thụ động.\n4. **Bài học:** Rèn phương pháp tự học có kế hoạch, biến AI thành trợ lí học tập thông minh.',
            practiceItems: [
              {
                id: 'g10-van-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong cấu trúc bài văn Nghị luận xã hội chuẩn, phần nào giúp thể hiện tư duy sâu sắc, đa chiều bằng cách lật ngược vấn đề hoặc phê phán biểu hiện lệch lạc? (Ghi 2 chữ)',
                hintMd: 'Phản ... (hoặc Mở rộng).',
                expectedAnswer: 'Phản biện',
                solutionMd: 'Đó là phần **Phản biện** (bàn luận mở rộng).',
              },
              {
                id: 'g10-van-c9-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $1$ đoạn phản biện ngắn (3–4 câu) cho đề tài *"Sống cống hiến của tuổi trẻ hôm nay"*.',
                hintMd: 'Phê phán lối sống ích kỉ, thờ ơ ("đèn nhà ai nấy rạng"), đồng thời nhắc nhở cống hiến phải xuất phát từ thực lực chứ không phải phô trương hình thức.',
                solutionMd: 'Bên cạnh những tấm gương trẻ miệt mài cống hiến, vẫn còn một bộ phận sống thờ ơ, thực dụng, chỉ thu mình trong vùng an toàn cá nhân. Mặt khác, sống cống hiến cũng cần phân biệt với lối làm màu, chạy theo thành tích ảo trên mạng xã hội. Cống hiến đích thực luôn bắt đầu từ sự tử tế âm thầm và năng lực làm việc nghiêm túc mỗi ngày.',
              },
            ],
          },
          {
            id: 'g10-van-c9-l2-d2',
            typeName: 'Dạng 2: Viết bài luận về bản thân (Personal Essay) chân thực, ấn tượng',
            level: 'NANG_CAO',
            methodSteps: [
              'Mở bằng $1$ khoảnh khắc/hình ảnh cụ thể gắn với bước ngoặt của bản thân (thay vì câu sáo "Xin chào, tên em là...").',
              'Triển khai theo vòng cung: **Thử thách từng gặp $\\to$ Cách em vượt qua & điều học được $\\to$ Giá trị em sẽ đóng góp cho cộng đồng/tổ chức**.',
            ],
            examplePromptMd: 'So sánh hai câu mở đầu cho bài luận ứng tuyển Câu lạc bộ Tranh biện và chọn câu ấn tượng hơn:\n(A) Em tên là Minh, học lớp 10A, em thích nói chuyện nên xin vào CLB.\n(B) Ba năm trước, tôi từng run đến mức đánh rơi tờ giấy phát biểu trước lớp — nhưng chính khoảnh khắc lúng túng ấy lại khởi đầu hành trình chinh phục nghệ thuật lập luận của tôi.',
            exampleSolutionMd: 'Câu **(B)** ấn tượng hơn hẳn vì sử dụng kĩ thuật **"mở bài bằng câu chuyện có xung đột"**, lập tức gợi tò mò và cho thấy hành trình nỗ lực trưởng thành chân thực của người viết.',
            practiceItems: [
              {
                id: 'g10-van-c9-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mục tiêu quan trọng nhất của một bài luận về bản thân (khi ứng tuyển CLB hoặc học bổng) là khoe thật nhiều giải thưởng hay thể hiện chân thực bản sắc, sự trưởng thành và động lực đóng góp? (Ghi: bản sắc và sự trưởng thành)',
                hintMd: 'Giải thưởng đã có trong CV; bài luận là nơi bộc lộ con người thật.',
                expectedAnswer: 'bản sắc và sự trưởng thành',
                solutionMd: 'Bài luận bản thân nhằm thể hiện chân thực **bản sắc và sự trưởng thành** cùng khát vọng cống hiến.',
              },
              {
                id: 'g10-van-c9-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $3-4$ câu mở đầu cho bài luận về bản thân theo chủ đề *"Một thói quen nhỏ đã thay đổi cách tôi nhìn cuộc sống"*.',
                hintMd: 'Bắt đầu từ một chi tiết đời thực (chạy bộ buổi sáng, viết nhật kí 5 phút, đọc sách trước ngủ...) và sự chuyển biến bên trong.',
                solutionMd: 'Chiếc đồng hồ báo thức lúc 5 giờ 30 sáng từng là "kẻ thù" lớn nhất của tôi suốt những năm cấp hai. Thế nhưng từ ngày kiên trì chạy bộ 20 phút mỗi sáng quanh công viên gần nhà, tôi không chỉ thấy cơ thể khỏe khoắn hơn mà còn học được bài học quý giá về tính kỉ luật. Hóa ra, chiến thắng bản thân vào đầu ngày là cách tốt nhất để sẵn sàng cho mọi thử thách phía trước.',
              },
            ],
          },
        ],
        trick: {
          tag: 'DẪN CHỨNG 2 CÂU',
          title: 'Kĩ thuật đưa dẫn chứng NLXH gọn sắc: "1 câu sự kiện + 1 câu bình luận"!',
          standardTime: '10 phút',
          proTime: '2 phút',
          standardMd: 'Kể tiểu sử nhân vật dẫn chứng dài nửa trang giấy biến bài NLXH thành bài kể chuyện.',
          proMd: 'Dẫn chứng chỉ cần tối đa **$2-3$ câu**: Câu 1 nêu tên nhân vật/sự kiện chính xác; Câu 2 **chốt ngay bài học gắn với từ khóa đề bài**! Dành thời gian cho lí lẽ sắc bén và đoạn phản biện!',
          traps: [
            'Dùng dẫn chứng quá chung chung kiểu "có rất nhiều người thành công trên thế giới" (không có tên tuổi, sự kiện cụ thể!).',
            'Nhầm lẫn bài luận về bản thân với sơ yếu lí lịch liệt kê thành tích.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c9-l2-qc1',
            questionMd: 'Yếu tố nào giúp bài luận về bản thân tạo được sức thuyết phục cao nhất với ban tuyển chọn?',
            options: [
              'Phóng đại những thành tích chưa từng đạt được',
              'Sao chép bài mẫu nổi tiếng trên mạng',
              'Kể lại chân thực trải nghiệm cá nhân gắn với bài học trưởng thành và mục tiêu rõ ràng',
              'Dùng thật nhiều từ ngữ hàn lâm khó hiểu',
            ],
            correctIdx: 2,
            explainMd: 'Sự chân thực, câu chuyện cá nhân độc đáo và bài học trưởng thành là linh hồn của bài luận về bản thân.',
          },
        ],
      },
    ],
  },

  // ==================== BÀI 10 (HK2) ====================
  {
    id: 'g10-van-c10',
    grade: 10,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 10,
    titleKntt: 'Bài 10: Trang sách và cuộc sống',
    titleCtst: 'Ôn tập tổng hợp HK2 & Dự án đọc sách – Khám phá văn hóa đọc',
    ctstRef: 'Ôn tập cuối năm · CTST Ngữ văn 10 Tập 2',
    lessons: [
      {
        id: 'g10-van-c10-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc sách hiệu quả, Viết bài giới thiệu / đánh giá một cuốn sách và Dự án văn hóa đọc',
        titleCtst: 'Phương pháp đọc chủ động · Giới thiệu và đánh giá một cuốn sách yêu thích',
        estimatedMinutes: 16,
        summaryBullets: [
          'Đọc sách chủ động ($3$ bước): **Trước khi đọc** (xem bìa, mục lục, đặt câu hỏi kì vọng) $\\to$ **Trong khi đọc** (ghi chú bên lề, gạch ý chính, đối thoại với tác giả) $\\to$ **Sau khi đọc** (tóm tắt bằng sơ đồ tư duy, liên hệ thực tế cuộc sống).',
          'Bài giới thiệu / đánh giá một cuốn sách (Book Review) gồm: **Thông tin cơ bản** (tên sách, tác giả, thể loại) $\\to$ **Tóm tắt ngắn không tiết lộ hết kết cục (no-spoiler)** $\\to$ **Đánh giá điểm sáng (nội dung, nghệ thuật, câu trích đắt giá)** $\\to$ **Đối tượng khuyên đọc & cảm nhận cá nhân**.',
          'Kết nối trang sách với cuộc sống: văn học và tri thức sách vở giúp ta sống thêm nhiều cuộc đời, mở rộng lòng thấu cảm và hoàn thiện nhân cách.',
        ],
        formulas: [
          { label: 'Cấu trúc Book Review', latex: '$\\text{Thông tin sách} \\to \\text{Tóm tắt ngắn} \\to \\text{Đánh giá + Trích dẫn hay} \\to \\text{Khuyến nghị đọc}$', note: 'Trích dẫn 1–2 câu văn tâm đắc nhất tạo điểm nhấn cho bài giới thiệu sách' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c10-l1-d1',
            typeName: 'Dạng 1: Viết bài giới thiệu/đánh giá một cuốn sách (Book Review) lôi cuốn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Mở đầu bằng $1$ câu hỏi gợi tò mò hoặc $1$ câu trích dẫn hay nhất trong cuốn sách.',
              'Đánh giá khách quan ít nhất $2$ điểm ấn tượng (cốt truyện/tư tưởng, văn phong) và gợi ý đối tượng phù hợp đọc cuốn sách đó.',
            ],
            examplePromptMd: 'Lập dàn ý $4$ ý chính cho bài giới thiệu cuốn sách *"Tuổi trẻ đáng giá bao nhiêu"* (Rosie Nguyễn) hoặc *"Tôi thấy hoa vàng trên cỏ xanh"* (Nguyễn Nhật Ánh).',
            exampleSolutionMd: 'Ví dụ với *Tôi thấy hoa vàng trên cỏ xanh*:\n1. **Giới thiệu:** Tác giả Nguyễn Nhật Ánh, tiểu thuyết tuổi thơ đậm chất miền Trung.\n2. **Nội dung cốt lõi:** Kí ức hồn nhiên xen lẫn day dứt của hai anh em Thiều – Tường nơi làng quê nghèo.\n3. **Điểm sáng nghệ thuật:** Giọng kể ngôi thứ nhất chân thực, ngôn ngữ dung dị, thấm đẫm tình anh em và bài học bao dung.\n4. **Lời khuyên đọc:** Dành cho bất kì ai muốn tìm lại chiếc vé trở về tuổi thơ trong trẻo.',
            practiceItems: [
              {
                id: 'g10-van-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi viết bài giới thiệu một cuốn tiểu thuyết trinh thám hoặc truyện dài cho người chưa đọc, ta có nên kể hết bí mật đoạn kết không? (Ghi: Có / Không)',
                hintMd: 'Kể hết đoạn kết (spoil) sẽ làm mất hứng thú khám phá của người đọc.',
                expectedAnswer: 'Không',
                solutionMd: '**Không** — chỉ nên hé lộ tình huống hấp dẫn và xung đột chính để khơi gợi tò mò cho người đọc.',
              },
              {
                id: 'g10-van-c10-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $2$ phương pháp ghi chép chủ động giúp nhớ lâu và áp dụng hiệu quả nội dung một cuốn sách kĩ năng/khoa học.',
                hintMd: 'Sơ đồ tư duy (Mindmap), nhật kí đọc sách (ghi ý chính + câu trích dẫn + liên hệ bản thân).',
                solutionMd: '1) **Lập nhật kí đọc sách** gồm 3 cột: Ý chính tác giả – Trích dẫn đắt giá – Hành động áp dụng của bản thân.\n2) **Tóm tắt bằng sơ đồ tư duy (Mindmap)** sau mỗi chương để hệ thống hóa mạch tri thức.',
              },
            ],
          },
          {
            id: 'g10-van-c10-l1-d2',
            typeName: 'Dạng 2: Trình bày thuyết trình giới thiệu sách trước lớp (Kĩ năng Nói và Nghe)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chuẩn bị kịch bản nói $3$ phần: Mở đầu tạo tương tác $\\to$ Trình bày 2–3 điểm đắt nhất kèm cầm trực tiếp cuốn sách/slide ảnh $\\to$ Kết bằng thông điệp truyền cảm hứng.',
              'Chú ý ngôn ngữ cơ thể: giao tiếp ánh mắt, tốc độ nói vừa phải, nhấn giọng ở câu trích dẫn.',
            ],
            examplePromptMd: 'Viết $2$ câu mở đầu tương tác thu hút khán giả cho bài nói giới thiệu một cuốn sách về kĩ năng quản lí thời gian.',
            exampleSolutionMd: '"Các bạn trong lớp mình có ai từng tự nhủ *chỉ lướt điện thoại 5 phút thôi* rồi giật mình thấy đã 12 giờ đêm chưa? Hôm nay, mình muốn giới thiệu một cuốn sách nhỏ đã giúp mình thoát khỏi cái bẫy thời gian quen thuộc đó!"',
            practiceItems: [
              {
                id: 'g10-van-c10-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong phần Nói và Nghe giới thiệu sách, việc giao tiếp bằng ánh mắt, cử chỉ tay và ngữ điệu giọng nói thuộc kĩ năng phi ngôn ngữ hay văn bản viết? (Ghi: phi ngôn ngữ)',
                hintMd: 'Biểu đạt ngoài ngôn từ chữ viết.',
                expectedAnswer: 'phi ngôn ngữ',
                solutionMd: 'Ánh mắt, cử chỉ, tư thế và ngữ điệu thuộc các yếu tố **phi ngôn ngữ** giúp bài nói sinh động, cuốn hút.',
              },
              {
                id: 'g10-van-c10-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nếu trong lúc thuyết trình có bạn đặt câu hỏi phản biện: "Đọc sách giấy tốn thời gian, xem video tóm tắt 5 phút trên mạng nhanh hơn nhiều!", em sẽ đáp lại thế nào cho thuyết phục?',
                hintMd: 'Thừa nhận ưu điểm nhanh của video tóm tắt, nhưng chỉ ra đọc sách trọn vẹn giúp rèn khả năng tập trung sâu, cảm thụ trọn vẹn văn phong và tư duy độc lập.',
                solutionMd: 'Video tóm tắt giúp nắm ý nhanh, nhưng giống như xem thực đơn thay vì thưởng thức món ăn; đọc trọn cuốn sách giúp ta rèn **khả năng tập trung sâu**, nắm được mạch lập luận chặt chẽ, thưởng thức vẻ đẹp ngôn từ và hình thành tư duy độc lập không bị dẫn dắt bởi góc nhìn người tóm tắt.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC 3 ĐIỂM CHẠM',
          title: 'Viết Book Review chất lượng chỉ với $3$ yếu tố: Cốt lõi – Trích dẫn – Thay đổi',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Tóm tắt dài dòng từng chương một khiến bài giới thiệu sách nhàm chán.',
          proMd: 'Chỉ cần trả lời đúng $3$ câu hỏi: **(1) Cuốn sách nói về điều gì cốt lõi nhất? (2) Câu trích nào khiến mình phải dừng lại suy ngẫm? (3) Sau khi gấp sách lại, mình thay đổi góc nhìn hay hành động gì?**',
          traps: [
            'Tóm tắt quá dài và làm lộ hết tình tiết bất ngờ cuối truyện.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c10-l1-qc1',
            questionMd: 'Thói quen nào sau đây giúp việc đọc sách đạt hiệu quả cao nhất?',
            options: [
              'Đọc lướt thật nhanh cho xong số trang mà không suy ngẫm',
              'Đọc chủ động: ghi chú ý hay, đặt câu hỏi phản biện và liên hệ thực tế',
              'Chỉ đọc lời giới thiệu ở bìa sau',
              'Không bao giờ đọc lại những đoạn khó hiểu',
            ],
            correctIdx: 1,
            explainMd: 'Đọc chủ động (ghi chú, đặt câu hỏi, liên hệ bản thân) giúp biến tri thức trong sách thành vốn sống của chính mình.',
          },
        ],
      },
      {
        id: 'g10-van-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Tổng ôn Chiến thuật thi HK2 Ngữ văn 10 (Đề mới không dùng ngữ liệu SGK)',
        titleCtst: 'Tổng ôn kĩ năng Đọc hiểu (Thơ, Truyện, Nghị luận, Thông tin) & Viết NLVH – NLXH',
        estimatedMinutes: 20,
        summaryBullets: [
          'Cấu trúc đề kiểm tra chuẩn GDPT 2018 (CV 7991 / định hướng THPT 2025+): **Phần I. Đọc hiểu (4,0 điểm — 5 câu từ Nhận biết $\\to$ Thông hiểu $\\to$ Vận dụng)** với ngữ liệu hoàn toàn **ngoài SGK**; **Phần II. Viết (6,0 điểm)**: 1 đoạn văn (2,0đ) + 1 bài văn (4,0đ).',
          'Hệ thống lại $5$ trục thể loại lớp 10: **Thần thoại – Sử thi** (không gian vũ trụ/cộng đồng), **Truyện ngắn** (tình huống, ngôi kể, điểm nhìn), **Thơ** (chủ thể trữ tình, tứ thơ, vần nhịp, tu từ), **Nghị luận** (luận đề, lí lẽ, bằng chứng), **Thông tin** (sa-pô, 5W1H, phi ngôn ngữ).',
          'Phân bổ thời gian vàng cho bài thi $90$ phút: **25 phút Đọc hiểu** (trả lời thẳng trọng tâm, gạch đầu dòng rõ ý) + **20 phút Đoạn văn 200 chữ** + **40 phút Bài văn 600 chữ** + **5 phút soát lỗi**.',
        ],
        formulas: [
          { label: 'Phân bổ 90 phút thi', latex: '$25\\text{p (Đọc hiểu 4đ)} + 20\\text{p (Đoạn 2đ)} + 40\\text{p (Bài 4đ)} + 5\\text{p (Soát lỗi)}$', note: 'Tuyệt đối không sa đà quá 30 phút cho Đọc hiểu làm thiếu giờ Bài văn!' },
        ],
        problemTypes: [
          {
            id: 'g10-van-c10-l2-d1',
            typeName: 'Dạng 1: Công thức ăn trọn $4,0/4,0$ điểm phần Đọc hiểu ngữ liệu mới',
            level: 'THONG_HIEU',
            methodSteps: [
              'Câu Nhận biết (1–2): trả lời **ngắn gọn, trực diện đúng từ khóa** (thể thơ, ngôi kể, phương thức biểu đạt, chi tiết trích đúng nguyên văn).',
              'Câu Thông hiểu (3–4): giải thích nghĩa hình ảnh hoặc tác dụng tu từ theo mô hình **2 lớp (Nghệ thuật + Nội dung)**; Câu Vận dụng (5): bày tỏ quan điểm + rút thông điệp thực tế trong $5-7$ dòng.',
            ],
            examplePromptMd: 'Nêu công thức chuẩn $3$ ý để trả lời trọn điểm câu hỏi Đọc hiểu: *"Nêu tác dụng của biện pháp tu từ X trong hai dòng thơ/câu văn trên"* (1,0 điểm).',
            exampleSolutionMd: '1. **Gọi tên & chỉ rõ ngữ liệu:** Biện pháp [tên BPTT] được thể hiện qua từ ngữ "[trích ngắn]".\n2. **Tác dụng nghệ thuật:** giúp câu thơ/văn thêm sinh động, giàu hình ảnh, tăng nhạc điệu/sức nhấn mạnh.\n3. **Tác dụng nội dung:** khắc họa rõ [hình ảnh/vẻ đẹp gì] và bộc lộ [tình cảm, thái độ nào của tác giả].',
            practiceItems: [
              {
                id: 'g10-van-c10-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong đề thi Ngữ văn theo định hướng GDPT 2018 (từ lớp 10 đến thi tốt nghiệp THPT), ngữ liệu đọc hiểu được lấy từ trong SGK hay ngoài SGK? (Ghi: ngoài SGK)',
                hintMd: 'Đánh giá năng lực đọc hiểu thực chất, chống học tủ văn mẫu.',
                expectedAnswer: 'ngoài SGK',
                solutionMd: 'Ngữ liệu đề thi chuẩn GDPT 2018 được lấy **ngoài SGK** (cùng thể loại đã học để đánh giá kĩ năng đọc hiểu thực chất).',
              },
              {
                id: 'g10-van-c10-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi trả lời câu hỏi Thông hiểu về tác dụng của một biện pháp tu từ, ngoài việc nêu tác dụng về hình thức nghệ thuật (gợi hình, gợi cảm, tạo nhịp điệu), bắt buộc phải nêu thêm khía cạnh nào để không bị mất nửa số điểm?',
                hintMd: 'Tác dụng về nội dung biểu đạt và tình cảm/thái độ của tác giả.',
                solutionMd: 'Bắt buộc phải nêu rõ **tác dụng về nội dung** (nhấn mạnh/làm nổi bật điều gì) và **tình cảm, thái độ của tác giả** gửi gắm qua biện pháp đó.',
              },
            ],
          },
          {
            id: 'g10-van-c10-l2-d2',
            typeName: 'Dạng 2: So sánh nhanh kĩ năng viết Đoạn văn 200 chữ vs Bài văn 600 chữ',
            level: 'NANG_CAO',
            methodSteps: [
              '**Đoạn văn 200 chữ (2,0đ):** tuyệt đối **KHÔNG xuống dòng tách đoạn**, triển khai $1$ khía cạnh duy nhất tập trung (câu mở đoạn nêu luận điểm $\\to$ phân tích + dẫn chứng $\\to$ câu kết đoạn).',
              '**Bài văn 600 chữ (4,0đ):** đầy đủ $3$ phần Mở – Thân (chia rõ 3–4 đoạn theo hệ thống luận điểm) – Kết, đảm bảo có cả phân tích sâu lẫn phản biện/đánh giá.',
            ],
            examplePromptMd: 'Một học sinh viết câu 2,0 điểm yêu cầu *"Viết đoạn văn (khoảng 200 chữ)"* nhưng lại chia thành $3$ đoạn Mở – Thân – Kết riêng biệt. Lỗi này ảnh hưởng thế nào đến điểm số?',
            exampleSolutionMd: 'Vi phạm yêu cầu về **hình thức đoạn văn** (bị trừ điểm cấu trúc, thường $0,25 - 0,5$ điểm). Đoạn văn bắt buộc bắt đầu bằng chữ viết hoa lùi đầu dòng và kết thúc bằng dấu chấm xuống dòng **duy nhất một lần**!',
            practiceItems: [
              {
                id: 'g10-van-c10-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi đề yêu cầu viết một **đoạn văn** khoảng 200 chữ, bài viết được phép xuống dòng tách thành mấy đoạn? (Ghi số)',
                hintMd: 'Chỉ duy nhất 1 khối đoạn văn liền mạch!',
                expectedAnswer: '1',
                solutionMd: 'Chỉ được viết thành duy nhất **$1$** đoạn văn liền mạch (không xuống dòng tách thành Mở – Thân – Kết).',
              },
              {
                id: 'g10-van-c10-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu $3$ tiêu chí quan trọng nhất giúp bài viết NLVH phân tích một bài thơ/truyện ngắn ngoài SGK đạt mức điểm Giỏi (8,5+).',
                hintMd: 'Bám sát đặc trưng thể loại, kết hợp hài hòa nội dung – nghệ thuật, diễn đạt giàu cảm xúc và có so sánh/đánh giá sâu.',
                solutionMd: '1) **Đúng đặc trưng thể loại** (thơ phân tích vần nhịp, hình ảnh, tứ thơ; truyện phân tích tình huống, ngôi kể, điểm nhìn, chi tiết).\n2) **Không kể lể/diễn xuôi**, luôn cắt nghĩa tín hiệu nghệ thuật gắn với chủ đề.\n3) **Diễn đạt mạch lạc, giàu cảm xúc** và có đoạn đánh giá khái quát giá trị nhân văn sâu sắc.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHIẾN THUẬT PHÒNG THI',
          title: 'Đọc câu hỏi Đọc hiểu TRƯỚC khi đọc văn bản để quét đáp án siêu nhanh!',
          standardTime: '35 phút',
          proTime: '20 phút',
          standardMd: 'Đọc văn bản dài từ đầu đến cuối rồi mới đọc câu hỏi, sau đó lại phải dò lại từ đầu.',
          proMd: 'Lướt nhanh $5$ câu hỏi Đọc hiểu trong $30$ giây đầu tiên, cầm bút chì **gạch chân thẳng trên đề** các từ khóa tương ứng khi đọc văn bản $\\Rightarrow$ tiết kiệm ngay $10$ phút vàng cho bài nghị luận $4,0$ điểm!',
          traps: [
            'Xuống dòng tách đoạn trong câu yêu cầu viết **đoạn văn 200 chữ**.',
            'Trả lời câu Đọc hiểu quá dài dòng như viết văn khiến thiếu giờ cho phần Viết.',
          ],
        },
        quickChecks: [
          {
            id: 'g10-van-c10-l2-qc1',
            questionMd: 'Để làm tốt phần Đọc hiểu ngữ liệu ngoài SGK, điều quan trọng nhất học sinh cần nắm vững là:',
            options: [
              'Học thuộc lòng bài văn mẫu các tác phẩm trong SGK',
              'Nắm vững đặc trưng từng thể loại (Thơ, Truyện, Nghị luận, Thông tin, Kịch) và kĩ năng phân tích',
              'Chỉ cần thuộc tiểu sử tác giả',
              'Đoán ý tác giả mà không cần căn cứ vào văn bản',
            ],
            correctIdx: 1,
            explainMd: 'Chương trình GDPT 2018 kiểm tra năng lực đọc hiểu theo **đặc trưng thể loại**, nên nắm vững phương pháp đọc từng thể loại là chìa khóa thành công.',
          },
        ],
      },
    ],
  },
]
