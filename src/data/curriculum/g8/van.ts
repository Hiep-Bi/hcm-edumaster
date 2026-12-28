import type { CurriculumChapter } from '@/types/curriculum'

export const G8_VAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 · BÀI 1: CÂU CHUYỆN CỦA LỊCH SỬ ====================
  {
    id: 'g8-van-c1',
    grade: 8,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Bài 1: Câu chuyện của lịch sử',
    titleCtst: 'Bài 1: Những gương mặt thân yêu / Dấu ấn lịch sử',
    ctstRef: 'Chủ điểm Truyện lịch sử · CTST Ngữ văn 8 Tập 1',
    lessons: [
      {
        id: 'g8-van-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Truyện lịch sử (Bối cảnh, nhân vật, chi tiết hư cấu)',
        titleCtst: 'Đọc hiểu Truyện lịch sử – Đặc trưng thể loại',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Truyện lịch sử** tái hiện sự kiện, nhân vật lịch sử có thật kết hợp với **trí tưởng tượng, hư cấu nghệ thuật** của nhà văn.',
          'Các yếu tố cốt lõi cần phân tích: **bối cảnh lịch sử** (thời đại, không gian), **cốt truyện** (sự kiện chính – phụ) và **nhân vật lịch sử** (ngoại hình, hành động, lời nói, nội tâm).',
          'Văn bản tiêu biểu KNTT: *Lá cờ thêu sáu chữ vàng* (Nguyễn Huy Tưởng), *Quang Trung đại phá quân Thanh* (Ngô gia văn phái).',
        ],
        formulas: [
          { label: 'Công thức phân tích nhân vật truyện lịch sử', latex: '$\\text{Bối cảnh} + \\text{Hành động/Lời nói} \\Rightarrow \\text{Phẩm chất} + \\text{Tầm vóc thời đại}$', note: 'Gắn chặt nhân vật với vận mệnh dân tộc' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c1-l1-d1',
            typeName: 'Dạng 1: Nhận diện bối cảnh lịch sử, cốt truyện và nhân vật chính',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định triều đại, địa danh, mốc thời gian được nhắc trong văn bản.',
              'Chỉ ra sự kiện lịch sử có thật và chi tiết tác giả sáng tạo thêm để khắc họa tâm lí.',
            ],
            examplePromptMd: 'Trong trích đoạn *Lá cờ thêu sáu chữ vàng*, chi tiết Trần Quốc Toản bóp nát quả cam thể hiện phẩm chất gì?',
            exampleSolutionMd:
              'Chi tiết cho thấy lòng yêu nước nồng nàn, sự uất ức trước thế giặc Nguyên ngang ngược và khí phách anh hùng "tuổi nhỏ chí lớn" của Hoài Văn Hầu.',
            practiceItems: [
              {
                id: 'g8-van-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phân biệt điểm giống và khác nhau cơ bản giữa **văn bản lịch sử (chính sử)** và **truyện lịch sử**.',
                hintMd: 'So sánh mục đích (ghi chép sự thật khách quan vs tái hiện sinh động có hư cấu nghệ thuật).',
                solutionMd:
                  'Giống: đều lấy đề tài từ sự kiện, nhân vật lịch sử có thật. Khác: chính sử ghi chép khách quan, chính xác tuyệt đối; truyện lịch sử cho phép hư cấu đối thoại, tâm lí, chi tiết phụ để tăng sức hấp dẫn.',
              },
              {
                id: 'g8-van-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nêu hai phẩm chất nổi bật của vua Quang Trung qua cuộc hành quân thần tốc đại phá quân Thanh (Kỷ Dậu 1789).',
                hintMd: 'Chú ý tài quân sự quyết đoán và tầm nhìn chiến lược, ngoại giao.',
                solutionMd:
                  '(1) Trí tuệ sáng suốt, hành động mạnh mẽ, quyết đoán (lên ngôi, định kế hoạch đánh giặc chính xác tới ngày mồng 7 vào Thăng Long); (2) Tài dụng binh như thần và lòng nhân ái với binh sĩ.',
              },
            ],
          },
          {
            id: 'g8-van-c1-l1-d2',
            typeName: 'Dạng 2: Phân tích tác dụng của chi tiết hư cấu & rút ra bài học lịch sử',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ chi tiết nghệ thuật tiêu biểu (lời độc thoại nội tâm, cử chỉ, màu sắc không khí trận đánh).',
              'Liên hệ bài học trách nhiệm của thế hệ trẻ hôm nay với lịch sử dân tộc.',
            ],
            examplePromptMd: 'Vì sao việc khắc họa lời nói và cảm xúc riêng của Trần Quốc Toản lại giúp hình tượng lịch sử trở nên gần gũi với bạn đọc?',
            exampleSolutionMd:
              'Vì lịch sử không còn là những dòng niên biểu khô khan mà hiện lên sống động bằng trái tim nhiệt huyết, giúp người đọc đồng cảm và tự hào về truyền thống yêu nước.',
            practiceItems: [
              {
                id: 'g8-van-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Phân tích ý nghĩa hình ảnh **lá cờ thêu sáu chữ vàng** ("Phá cường địch, báo hoàng ân") trong truyện cùng tên.',
                hintMd: 'Gắn với lý tưởng sống, khát vọng cống hiến của tuổi trẻ thời Trần.',
                solutionMd:
                  'Lá cờ là biểu tượng cho ý chí quyết tâm diệt giặc giữ nước, tinh thần tự nguyện gánh vác sứ mệnh lịch sử và lý tưởng sống cao đẹp của tuổi trẻ Việt Nam.',
              },
              {
                id: 'g8-van-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết đoạn văn 5–7 câu trình bày suy nghĩ của em về câu nói: *"Dân ta phải biết sử ta"* trong bối cảnh học sinh hiện nay.',
                hintMd: 'Nêu vai trò của lịch sử (cội nguồn, bản sắc, bài học kinh nghiệm) và hành động cụ thể của học sinh.',
                solutionMd:
                  'Đoạn văn đảm bảo 3 ý: (1) Giải thích: hiểu sử là hiểu cội nguồn, công lao cha ông; (2) Bàn luận: giúp giữ gìn bản sắc khi hội nhập và nuôi dưỡng lòng tự tôn dân tộc; (3) Liên hệ: tìm đọc truyện lịch sử, tham quan di tích (Dinh Độc Lập, Bảo tàng Lịch sử TP.HCM...).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đọc hiểu Truyện lịch sử',
          title: 'Trục 3 điểm: Bối cảnh thật + Chi tiết hư cấu + Phẩm chất anh hùng',
          standardTime: '10 phút',
          proTime: '2 phút',
          standardMd: 'Kể lại cốt truyện dài dòng mà quên chỉ ra giá trị nghệ thuật và thông điệp.',
          proMd: 'Luôn gạch chân **mốc lịch sử** $\\rightarrow$ chỉ ra **hành động đắt giá** $\\rightarrow$ chốt bằng 2 từ khóa phẩm chất!',
          traps: [
            'Nhầm truyện lịch sử với truyền thuyết (truyền thuyết có yếu tố kì ảo thần linh; truyện lịch sử bám sát hiện thực lịch sử).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c1-l1-q1',
            questionMd: 'Đặc điểm nào sau đây **đúng nhất** về cốt truyện của truyện lịch sử?',
            options: [
              'Hoàn toàn hư cấu, không liên quan đến quá khứ',
              'Dựa trên sự kiện lịch sử có thật kết hợp sáng tạo nghệ thuật',
              'Chỉ liệt kê ngày tháng năm theo trình tự niên biểu',
              'Luôn có các vị thần tiên xuống giúp nhân vật chính',
            ],
            correctIdx: 1,
            explainMd: 'Truyện lịch sử kết hợp cốt lõi sự thật lịch sử với trí tưởng tượng nghệ thuật của nhà văn.',
          },
        ],
      },
      {
        id: 'g8-van-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành tiếng Việt: Biệt ngữ xã hội & Viết bài văn kể lại chuyến đi',
        titleCtst: 'Từ ngữ địa phương, Biệt ngữ xã hội & Kể lại một chuyến đi',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Biệt ngữ xã hội** là từ ngữ chỉ dùng trong một tầng lớp xã hội nhất định (ví dụ: *trẫm, khanh, long bào* thời phong kiến; hoặc ngôn ngữ nhóm nghề nghiệp/tuổi teen).',
          'Trong tác phẩm văn học, biệt ngữ xã hội giúp **tái hiện không khí thời đại** và **khắc họa xuất thân, tính cách nhân vật**; trong giao tiếp đời sống cần dùng đúng hoàn cảnh, tránh lạm dụng.',
          'Viết bài văn **kể lại một chuyến đi / hoạt động xã hội**: dùng ngôi thứ nhất, kết hợp yếu tố **miêu tả** và **biểu cảm**.',
        ],
        formulas: [
          { label: 'Bố cục bài văn kể chuyến đi', latex: '$\\text{Mở bài (Giới thiệu)} \\rightarrow \\text{Thân bài (Hành trình + Miêu tả + Biểu cảm)} \\rightarrow \\text{Kết bài (Cảm nghĩ)}$', note: 'Không kể khô như bản báo cáo' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c1-l2-d1',
            typeName: 'Dạng 1: Nhận diện và giải thích tác dụng của Biệt ngữ xã hội',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm từ ngữ chỉ giới hạn trong một tầng lớp (vua quan, học sinh, nghề nghiệp...).',
              'Giải nghĩa từ theo ngôn ngữ toàn dân và nêu tác dụng tạo màu sắc lịch sử/xã hội.',
            ],
            examplePromptMd: 'Chỉ ra biệt ngữ xã hội trong câu: *"Bệ hạ đã truyền chỉ cho các khanh vào triều nghị sự."* và nêu tác dụng.',
            exampleSolutionMd: 'Biệt ngữ xã hội: *bệ hạ, truyền chỉ, khanh* (tầng lớp vua quan phong kiến). Tác dụng: tái hiện chân thực không khí cung đình xưa.',
            practiceItems: [
              {
                id: 'g8-van-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong các từ *trẫm, ngự giá, ăn cơm, thần dân*, có bao nhiêu từ là biệt ngữ xã hội thời phong kiến?',
                hintMd: 'Loại từ toàn dân *ăn cơm*.',
                expectedAnswer: '3',
                solutionMd: 'Có $3$ từ: *trẫm, ngự giá, thần dân*.',
              },
              {
                id: 'g8-van-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Giải nghĩa biệt ngữ tuổi học trò trong câu: *"Hôm nay cậu có **trúng tủ** bài kiểm tra không?"* và cho biết có nên dùng trong bài văn nghị luận không?',
                hintMd: '"Trúng tủ" = học đúng phần đề thi ra; chỉ nên dùng khi trò chuyện thân mật.',
                solutionMd: '*Trúng tủ*: ôn tập đúng nội dung đề kiểm tra. Không nên dùng trong bài văn nghị luận trang trọng để đảm bảo chuẩn mực ngôn ngữ.',
              },
            ],
          },
          {
            id: 'g8-van-c1-l2-d2',
            typeName: 'Dạng 2: Lập dàn ý và viết đoạn kể chuyến đi kết hợp miêu tả – biểu cảm',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chọn 1 điểm nhấn ấn tượng nhất trong chuyến tham quan (di tích lịch sử, bảo tàng, hoạt động thiện nguyện).',
              'Đan xen ít nhất 2 chi tiết tả cảnh/người và 1 câu bộc lộ cảm xúc chân thành.',
            ],
            examplePromptMd: 'Viết 3–4 câu miêu tả kết hợp biểu cảm khi bước vào Địa đạo Củ Chi (TP.HCM).',
            exampleSolutionMd:
              'Bước xuống lòng địa đạo tối om và chật hẹp, mùi đất ẩm phả vào mặt khiến tôi chợt rùng mình. Chỉ rộng chừng một vòng tay người lớn mà nơi đây từng chở che hàng vạn chiến sĩ suốt những năm tháng khói lửa. Lòng tôi dâng lên niềm khâm phục vô bờ trước ý chí kiên cường của cha ông.',
            practiceItems: [
              {
                id: 'g8-van-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lập dàn ý ngắn (3 phần) cho đề: *Kể lại một chuyến đi tham quan di tích lịch sử để lại cho em nhiều ấn tượng sâu sắc*.',
                hintMd: 'Mở: thời gian, địa điểm, lí do; Thân: diễn biến (chuẩn bị → trên đường → tại di tích → hoạt động chính); Kết: cảm xúc và bài học.',
                solutionMd:
                  'MB: Giới thiệu chuyến thăm Dinh Độc Lập / Bảo tàng Chứng tích Chiến tranh. TB: (1) Không khí háo hức khởi hành; (2) Miêu tả không gian, hiện vật ấn tượng nhất; (3) Nghe thuyết minh và cảm xúc lắng đọng. KB: Khẳng định ý nghĩa chuyến đi và lời hứa học tập tốt.',
              },
              {
                id: 'g8-van-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sửa câu kể khô khan sau thành 2 câu có yếu tố miêu tả và biểu cảm: *"Lớp em đi trồng cây ở công viên rồi về."* ',
                hintMd: 'Thêm hình ảnh ánh nắng, mồ hôi, màu xanh cây non và cảm xúc tự hào.',
                solutionMd:
                  'Dưới nắng sớm dịu nhẹ, từng hàng cây bằng lăng non được bàn tay lấm lem đất cát của chúng tôi vun gốc ngay ngắn. Nhìn những mầm xanh khẽ rung rinh trong gió, ai nấy đều mệt nhoài nhưng lòng tràn ngập niềm vui vì vừa góp thêm màu xanh cho thành phố.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Viết tự sự',
          title: 'Công thức 70–20–10: 70% kể sự việc + 20% miêu tả + 10% biểu cảm',
          standardTime: '45 phút',
          proTime: '30 phút',
          standardMd: 'Kể đều đều "sáng đi... trưa ăn... chiều về" khiến bài văn nhạt nhòa.',
          proMd: 'Dành dung lượng lớn nhất cho **1 khoảnh khắc đắt giá nhất** của chuyến đi rồi phóng to bằng miêu tả ngũ giác!',
          traps: [
            'Nhầm biệt ngữ xã hội với **từ ngữ địa phương** (từ địa phương phân theo vùng miền như *ba/bố, thơm/dứa*; biệt ngữ phân theo tầng lớp xã hội).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c1-l2-q1',
            questionMd: 'Từ nào sau đây là **biệt ngữ xã hội** (không phải từ ngữ địa phương)?',
            options: ['Mè (vừng)', 'Nón (mũ)', 'Long bào', 'Bắp (ngô)'],
            correctIdx: 2,
            explainMd: '*Long bào* chỉ dùng riêng cho tầng lớp vua chúa phong kiến; các từ còn lại là từ địa phương Nam Bộ.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 · BÀI 2: VẺ ĐẸP CỔ ĐIỂN ====================
  {
    id: 'g8-van-c2',
    grade: 8,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Bài 2: Vẻ đẹp cổ điển',
    titleCtst: 'Bài 2: Những bí ẩn của thế giới tự nhiên / Thơ Đường luật',
    ctstRef: 'Chủ điểm Thơ Đường luật · CTST Ngữ văn 8 Tập 1',
    lessons: [
      {
        id: 'g8-van-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Thơ Đường luật (Thất ngôn bát cú và Tứ tuyệt)',
        titleCtst: 'Thơ thất ngôn bát cú và tứ tuyệt Đường luật',
        estimatedMinutes: 16,
        summaryBullets: [
          '**Thất ngôn bát cú Đường luật**: 8 câu × 7 chữ; bố cục 4 phần **Đề – Thực – Luận – Kết**; bắt buộc **đối** ở cặp Thực (câu 3–4) và Luận (câu 5–6); gieo vần chân độc vận ở câu 1, 2, 4, 6, 8.',
          '**Thất ngôn tứ tuyệt Đường luật**: 4 câu × 7 chữ; bố cục **Khai – Thừa – Chuyển – Hợp**; gieo vần ở câu 1, 2, 4 (hoặc 2, 4).',
          'Văn bản tiêu biểu KNTT: *Thu điếu* (Nguyễn Khuyến), *Thiên Trường vãn vọng* (Trần Nhân Tông), *Ca Huế trên sông Hương* / *Qua Đèo Ngang* (Bà Huyện Thanh Quan).',
        ],
        formulas: [
          { label: 'Bố cục Thất ngôn bát cú', latex: '$\\text{Đề (1–2)} \\rightarrow \\text{Thực (3–4, đối)} \\rightarrow \\text{Luận (5–6, đối)} \\rightarrow \\text{Kết (7–8)}$', note: 'Quy tắc nhịp phổ biến: 4/3 hoặc 2/2/3' },
          { label: 'Luật Bằng – Trắc (Nhất tam ngũ bất luận)', latex: '$\\text{Nhị – Tứ – Lục phân minh (chữ 2, 4, 6 bắt buộc đúng luật)}$', note: 'Chữ thứ 2 câu 1 là Bằng $\\rightarrow$ luật Bằng' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c2-l1-d1',
            typeName: 'Dạng 1: Xác định thể thơ, vần, nhịp và phép đối thơ Đường luật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số chữ mỗi câu (7 chữ) và số câu (8 câu hay 4 câu) để gọi đúng tên thể thơ.',
              'Chỉ ra tiếng gieo vần ở cuối câu và cặp từ đối (từ loại, ý nghĩa) ở câu 3–4, 5–6.',
            ],
            examplePromptMd: 'Chỉ ra phép đối trong hai câu thực bài *Thu điếu*: *"Sóng biếc theo làn hơi gợn tí / Lá vàng trước gió khẽ đưa vèo"*.',
            exampleSolutionMd: 'Đối chỉnh từng cặp từ loại và hình ảnh: *Sóng biếc* – *Lá vàng*; *theo làn* – *trước gió*; *hơi gợn tí* – *khẽ đưa vèo*. Tác dụng: gợi bức tranh thu cân đối, thanh tĩnh và chuyển động tinh tế.',
            practiceItems: [
              {
                id: 'g8-van-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài thơ thất ngôn bát cú Đường luật, có tối đa bao nhiêu cặp câu bắt buộc phải **đối** nhau?',
                hintMd: 'Gồm cặp Thực (câu 3–4) và cặp Luận (câu 5–6).',
                expectedAnswer: '2',
                solutionMd: 'Có $2$ cặp câu bắt buộc đối: cặp Thực (câu 3–4) và cặp Luận (câu 5–6).',
              },
              {
                id: 'g8-van-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nêu tên các tiếng gieo vần trong 4 câu đầu *Thu điếu* (*lẽo teo, veo, vèo*) và nhận xét hiệu quả của vần "eo".',
                hintMd: 'Vần "eo" là vần tử vận (khó gieo), gợi không gian nhỏ hẹp, thu nhỏ dần.',
                solutionMd: 'Các tiếng vần: *teo – veo – vèo* (vần "eo"). Hiệu quả: diễn tả sự nhỏ xinh, tĩnh lặng của ao thu đồng bằng Bắc Bộ và tâm trạng u uẩn, thu mình của nhà thơ.',
              },
            ],
          },
          {
            id: 'g8-van-c2-l1-d2',
            typeName: 'Dạng 2: Phân tích bút pháp "lấy động tả tĩnh" & tình cảm tác giả',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tìm chi tiết chuyển động rất nhỏ hoặc âm thanh khẽ (*khẽ đưa vèo*, *cá đâu đớp động dưới chân bèo*).',
              'Giải thích cách chi tiết đó làm nổi bật không gian tĩnh lặng tuyệt đối và chiều sâu tâm trạng tác giả.',
            ],
            examplePromptMd: 'Phân tích nghệ thuật "lấy động tả tĩnh" trong câu kết *Thu điếu*: *"Cá đâu đớp động dưới chân bèo"*.',
            exampleSolutionMd: 'Một tiếng cá đớp mồi rất khẽ và mơ hồ (*cá đâu*) càng nhấn mạnh sự yên ắng tuyệt đối của làng quê, đồng thời khắc sâu nỗi ưu tư thầm kín của Nguyễn Khuyến trước thời cuộc.',
            practiceItems: [
              {
                id: 'g8-van-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong bài *Thiên Trường vãn vọng* (Trần Nhân Tông), hình ảnh *"Mục đồng địch lí quy ngưu tận / Bạch lộ song song phi hạ điền"* gợi lên bức tranh làng quê như thế nào?',
                hintMd: 'Có âm thanh tiếng sáo, màu trắng cò bay, cuộc sống thanh bình.',
                solutionMd: 'Bức tranh làng quê buổi chiều bình yên, thơ mộng, hài hòa giữa con người (trẻ chăn trâu thổi sáo) và thiên nhiên (đôi cò trắng đáp xuống đồng), thể hiện tâm hồn gắn bó với nhân dân của vị vua anh minh.',
              },
              {
                id: 'g8-van-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao nói thơ Đường luật có tính **hàm súc, ý tại ngôn ngoại**? Lấy dẫn chứng 2 câu thơ để chứng minh.',
                hintMd: 'Lời ít ý nhiều, mượn cảnh ngụ tình (tả cảnh thu để gửi gắm nỗi lòng yêu nước).',
                solutionMd: 'Chỉ trong 56 chữ (bát cú) hay 28 chữ (tứ tuyệt), thơ Đường luật vừa vẽ cảnh vừa gửi tình. VD trong *Thu điếu*: câu *"Tựa gối ôm cần lâu chẳng được / Cá đâu đớp động dưới chân bèo"* nói chuyện câu cá nhưng thực chất bộc lộ nỗi lòng thời thế của Nguyễn Khuyến.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thơ Đường luật',
          title: 'Phân tích thơ Đường luật luôn đi theo trục: Cảnh (bề mặt) → Tình (bề sâu)',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Chỉ diễn xuôi nghĩa đen của câu thơ mà quên giải mã tâm sự tác giả.',
          proMd: 'Mỗi cặp câu làm đủ 3 bước: **Chốt từ khóa (từ láy, động từ, phép đối) → Vẽ bức tranh cảnh → Rút ra tâm trạng/nhân cách nhà thơ**!',
          traps: [
            'Quên kiểm tra chữ thứ 2 câu 1 để xác định Luật Bằng hay Luật Trắc.',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c2-l1-q1',
            questionMd: 'Bố cục 4 phần của bài thơ **Thất ngôn bát cú Đường luật** theo đúng thứ tự là:',
            options: [
              'Khai – Thừa – Chuyển – Hợp',
              'Đề – Thực – Luận – Kết',
              'Mở – Thân – Luận – Kết',
              'Đề – Luận – Thực – Kết',
            ],
            correctIdx: 1,
            explainMd: 'Thất ngôn bát cú có bố cục Đề (1–2), Thực (3–4), Luận (5–6), Kết (7–8).',
          },
        ],
      },
      {
        id: 'g8-van-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Từ tượng hình, từ tượng thanh & Viết bài văn phân tích bài thơ Đường luật',
        titleCtst: 'Từ tượng hình, từ tượng thanh & Viết bài phân tích tác phẩm thơ',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Từ tượng hình** gợi tả dáng vẻ, trạng thái của sự vật (*lẽo teo, quanh co, lơ thơ, lom khom*).',
          '**Từ tượng thanh** mô phỏng âm thanh của tự nhiên, con người (*ào ào, rì rào, lóc cóc, vi vu*).',
          'Bài văn phân tích thơ Đường luật có thể triển khai theo **bố cục Đề–Thực–Luận–Kết** hoặc theo **2 phương diện Nội dung – Nghệ thuật**.',
        ],
        formulas: [
          { label: 'Phân biệt nhanh Tượng hình – Tượng thanh', latex: '$\\text{Mắt nhìn thấy} \\rightarrow \\text{Tượng hình}; \\quad \\text{Tai nghe thấy} \\rightarrow \\text{Tượng thanh}$', note: 'Gợi hình ảnh, âm thanh sinh động, tăng giá trị biểu cảm' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c2-l2-d1',
            typeName: 'Dạng 1: Nhận diện và nêu tác dụng của từ tượng hình, từ tượng thanh',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng mẹo giác quan: thấy dáng/vẻ $\\rightarrow$ tượng hình; nghe tiếng $\\rightarrow$ tượng thanh.',
              'Nêu 2 lớp tác dụng: gợi tả cụ thể cảnh vật/âm thanh + thể hiện thái độ, cảm xúc tác giả.',
            ],
            examplePromptMd: 'Xác định từ tượng hình trong hai câu thơ *"Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà"* (*Qua Đèo Ngang*) và nêu tác dụng.',
            exampleSolutionMd: 'Từ tượng hình: *lom khom* (dáng người nhỏ bé, vất vả), *lác đác* (nhà cửa thưa thớt). Tác dụng: khắc họa bức tranh Đèo Ngang hoang sơ, vắng vẻ và gợi nỗi cô đơn man mác.',
            practiceItems: [
              {
                id: 'g8-van-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong dãy từ: *tí tách, chênh vênh, xào xạc, gập ghềnh*, có bao nhiêu **từ tượng thanh**?',
                hintMd: 'Chọn các từ mô phỏng âm thanh tai nghe được.',
                expectedAnswer: '2',
                solutionMd: 'Có $2$ từ tượng thanh: *tí tách* (tiếng mưa rơi), *xào xạc* (tiếng lá khô). Hai từ còn lại là từ tượng hình.',
              },
              {
                id: 'g8-van-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nêu tác dụng của từ tượng thanh *vèo* trong câu thơ *"Lá vàng trước gió khẽ đưa vèo"* (Nguyễn Khuyến).',
                hintMd: 'Gợi vừa chuyển động nhanh nhẹn vừa tiếng gió thoảng rất khẽ của mùa thu.',
                solutionMd: 'Từ *vèo* gợi tả độ rơi nhẹ, nhanh của chiếc lá thu theo làn gió, làm nổi bật nét tinh tế của cảnh vật và sự nhạy cảm trong tâm hồn thi sĩ.',
              },
            ],
          },
          {
            id: 'g8-van-c2-l2-d2',
            typeName: 'Dạng 2: Lập dàn ý và viết đoạn phân tích một cặp câu thơ Đường luật',
            level: 'VAN_DUNG',
            methodSteps: [
              'Trích dẫn chính xác 2 câu thơ cần phân tích.',
              'Chỉ rõ biện pháp nghệ thuật (đối, từ tượng hình/thanh, đảo ngữ) trước khi bình giá trị nội dung.',
            ],
            examplePromptMd: 'Viết câu mở đoạn phân tích hai câu đề bài *Thu điếu*: *"Ao thu lạnh lẽo nước trong veo / Một chiếc thuyền câu bé tẻo teo"*.',
            exampleSolutionMd: 'Mở đầu bài thơ *Thu điếu*, chỉ bằng hai câu đề giản dị với sắc thái từ láy độc đáo, Nguyễn Khuyến đã mở ra không gian mùa thu đồng bằng Bắc Bộ trong trẻo mà nhỏ xinh đến nao lòng.',
            practiceItems: [
              {
                id: 'g8-van-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Sắp xếp trình tự hợp lí cho bài văn phân tích một bài thơ Đường luật: (1) Phân tích từng phần Đề–Thực–Luận–Kết; (2) Giới thiệu tác giả, tác phẩm, ấn tượng chung; (3) Khái quát giá trị nội dung, nghệ thuật và cảm xúc.',
                hintMd: 'Theo bố cục Mở bài – Thân bài – Kết bài.',
                solutionMd: 'Trình tự chuẩn: **(2) → (1) → (3)**.',
              },
              {
                id: 'g8-van-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết đoạn văn 4–5 câu phân tích giá trị của phép đảo ngữ kết hợp từ tượng hình trong *"Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà"*.',
                hintMd: 'Đưa *lom khom, lác đác* lên đầu câu nhấn mạnh sự nhỏ bé, thưa thớt giữa thiên nhiên rộng lớn.',
                solutionMd: 'Bà Huyện Thanh Quan đã khéo léo đưa hai từ tượng hình *lom khom*, *lác đác* lên đầu câu kết hợp phép đối chỉnh tề. Giữa khung cảnh núi non, sông nước mênh mông lúc xế tà, hình bóng con người trở nên nhỏ bé, thưa vắng đến hiu hắt, càng tô đậm nỗi cô đơn của lữ khách xa quê.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Tiếng Việt 8',
          title: 'Đừng nhầm: Không phải từ tượng hình/tượng thanh nào cũng là từ láy!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Chỉ đi tìm các từ láy âm/vần để chọn làm từ tượng hình/tượng thanh.',
          proMd: 'Nhớ các từ đơn/ghép cũng là tượng thanh/tượng hình: *vèo, bốp, ầm* (tượng thanh); *khẳng khiu, khúc khuỷu* (tượng hình)!',
          traps: [
            'Bỏ sót từ tượng thanh 1 tiếng (như *vèo, rầm, oang*).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c2-l2-q1',
            questionMd: 'Từ nào sau đây là **từ tượng hình**?',
            options: ['Ào ào', 'Lẽo teo', 'Rì rào', 'Leng keng'],
            correctIdx: 1,
            explainMd: '*Lẽo teo* gợi tả dáng vẻ nhỏ bé, gầy gò (tượng hình); 3 từ còn lại mô phỏng âm thanh.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 · BÀI 3: LỜI SÔNG NÚI ====================
  {
    id: 'g8-van-c3',
    grade: 8,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 3,
    titleKntt: 'Bài 3: Lời sông núi',
    titleCtst: 'Bài 3: Sự sống thiêng liêng / Văn bản nghị luận',
    ctstRef: 'Chủ điểm Văn bản nghị luận · CTST Ngữ văn 8 Tập 1',
    lessons: [
      {
        id: 'g8-van-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản nghị luận trung đại (Hịch, Cáo, Chiếu)',
        titleCtst: 'Văn bản nghị luận xã hội & Nghị luận trung đại',
        estimatedMinutes: 16,
        summaryBullets: [
          'Cấu trúc văn bản nghị luận gồm: **Luận đề** (vấn đề trung tâm) $\\rightarrow$ **Luận điểm** (ý kiến chính) $\\rightarrow$ **Lí lẽ & Bằng chứng** (sức thuyết phục).',
          'Thể **Hịch** (như *Hịch tướng sĩ* – Trần Quốc Tuấn) dùng để khích lệ, kêu gọi tinh thần chống giặc; thể **Cáo** (*Nước Đại Việt ta* – Nguyễn Trãi) dùng để tuyên bố chủ quyền, trọng sự dân tộc.',
          'Kết hợp hài hòa giữa **lí lẽ sắc bén** và **cảm xúc mãnh liệt** tạo nên áng thiên cổ hùng văn.',
        ],
        formulas: [
          { label: 'Tháp nghị luận chuẩn', latex: '$\\text{Luận đề} \\Rightarrow \\text{Luận điểm} \\Rightarrow \\text{Lí lẽ sắc bén + Bằng chứng xác thực}$', note: 'Mối quan hệ chặt chẽ, không rời rạc' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c3-l1-d1',
            typeName: 'Dạng 1: Xác định Luận đề, Luận điểm, Lí lẽ và Bằng chứng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nhan đề và câu mở/kết đoạn để xác định luận đề trung tâm.',
              'Tách rõ đâu là lí lẽ (lập luận của tác giả) và đâu là bằng chứng (sự kiện, nhân vật lịch sử cụ thể).',
            ],
            examplePromptMd: 'Trong *Nước Đại Việt ta* (Nguyễn Trãi), tác giả dựa vào những yếu tố nào để khẳng định nền độc lập dân tộc?',
            exampleSolutionMd: '5 yếu tố nền tảng: nền văn hiến lâu đời, cương vực lãnh thổ riêng, phong tục tập quán riêng, lịch sử triều đại riêng, và hào kiệt đời nào cũng có.',
            practiceItems: [
              {
                id: 'g8-van-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong *Hịch tướng sĩ*, Trần Quốc Tuấn nêu các tấm gương trung thần nghĩa sĩ (Kỷ Tín, Do Vu, Dự Nhượng...) nhằm mục đích gì?',
                hintMd: 'Đây là hệ thống bằng chứng lịch sử để khơi gợi lòng trung nghĩa của tướng sĩ.',
                solutionMd: 'Làm bằng chứng xác thực thuyết phục tướng sĩ rằng người trung nghĩa sẵn sàng hi sinh vì nước luôn được lưu danh muôn thuở, từ đó khích lệ họ noi theo.',
              },
              {
                id: 'g8-van-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chỉ ra tư tưởng cốt lõi trong hai câu mở đầu *Nước Đại Việt ta*: *"Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo"*.',
                hintMd: 'Gắn chữ "nhân nghĩa" với hạnh phúc của nhân dân và đánh đuổi giặc xâm lược.',
                solutionMd: 'Tư tưởng **lấy dân làm gốc**: nhân nghĩa không trừu tượng mà phải hướng tới bảo vệ cuộc sống bình yên cho dân và tiêu diệt giặc bạo tàn.',
              },
            ],
          },
          {
            id: 'g8-van-c3-l1-d2',
            typeName: 'Dạng 2: Phân tích nghệ thuật lập luận (biền ngẫu, tương phản) & giá trị thời đại',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra câu văn biền ngẫu (đối xứng từng vế), từ ngữ giàu sắc thái biểu cảm (*ta thường tới bữa quên ăn, nửa đêm vỗ gối*).',
              'Đánh giá sức thuyết phục của lập luận đối với người nghe đương thời và hôm nay.',
            ],
            examplePromptMd: 'Phân tích nghệ thuật khắc họa nỗi căm thù giặc của Trần Quốc Tuấn trong đoạn *"Ta thường tới bữa quên ăn..."*.',
            exampleSolutionMd: 'Sử dụng phép liệt kê, phóng đại kết hợp nhịp văn dồn dập (*ruột đau như cắt, nước mắt đầm đìa; dẫu trăm thân này phơi ngoài nội cỏ*) thể hiện lòng yêu nước sâu sắc và quyết tâm xả thân vì Tổ quốc.',
            practiceItems: [
              {
                id: 'g8-van-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao Nguyễn Trãi đặt các triều đại Việt Nam (*Triệu, Đinh, Lí, Trần*) sóng đôi với các triều đại phương Bắc (*Hán, Đường, Tống, Nguyên*)?',
                hintMd: 'Dùng phép đối xứng khẳng định vị thế ngang hàng, tự chủ.',
                solutionMd: 'Nhằm khẳng định mạnh mẽ quyền bình đẳng, tự chủ tuyệt đối của Đại Việt: nước ta có nền độc lập, chủ quyền ngang hàng với các đế chế phương Bắc.',
              },
              {
                id: 'g8-van-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Liên hệ lời nhắc nhở chống thái độ hưởng thụ, thờ ơ trong *Hịch tướng sĩ* với trách nhiệm học tập và rèn luyện của học sinh lớp 8 hiện nay.',
                hintMd: 'Phê phán thói ỷ lại, nghiện game, thờ ơ với cộng đồng; đề xuất hành động rèn trí tuệ – kỉ luật.',
                solutionMd: 'Lời cảnh tỉnh về lối sống ích kỉ, ham vui nhất thời vẫn nguyên giá trị: học sinh hôm nay cần tránh sa đà mạng xã hội, sống có lí tưởng, rèn luyện tri thức và kĩ năng để góp phần bảo vệ, xây dựng đất nước.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Nghị luận Trung đại',
          title: 'Phân biệt nhanh: Hịch (kêu gọi đánh giặc) · Cáo (tuyên bố công việc trọng đại) · Chiếu (mệnh lệnh vua)',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Nhầm lẫn mục đích của các thể văn chính luận cổ.',
          proMd: 'Nhớ 3 động từ: **Hịch = Khích lệ** | **Cáo = Công bố** | **Chiếu = Ban bố mệnh lệnh**!',
          traps: [
            'Lẫn lộn giữa **Luận điểm** (ý kiến khái quát) và **Bằng chứng** (ví dụ cụ thể).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c3-l1-q1',
            questionMd: 'Yếu tố nào là cốt lõi mới mẻ mà Nguyễn Trãi bổ sung vào quan niệm độc lập dân tộc trong *Nước Đại Việt ta*?',
            options: [
              'Chỉ dựa vào sách trời định sẵn',
              'Văn hiến, phong tục tập quán và lịch sử triều đại riêng',
              'Chỉ nhắc đến diện tích lãnh thổ rộng lớn',
              'Dựa vào viện trợ của nước ngoài',
            ],
            correctIdx: 1,
            explainMd: 'Nguyễn Trãi phát triển toàn diện khái niệm quốc gia bằng văn hiến, phong tục, lịch sử và hào kiệt.',
          },
        ],
      },
      {
        id: 'g8-van-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Đoạn văn diễn dịch, quy nạp, song song, phối hợp & Viết bài nghị luận xã hội',
        titleCtst: 'Các kiểu đoạn văn nghị luận & Viết bài nghị luận về một vấn đề đời sống',
        estimatedMinutes: 16,
        summaryBullets: [
          '4 kiểu tổ chức đoạn văn: **Diễn dịch** (câu chủ đề ở đầu), **Quy nạp** (câu chủ đề ở cuối), **Phối hợp** (đầu + cuối đều có câu chủ đề), **Song song** (không có câu chủ đề, các câu ngang hàng cùng làm rõ chủ đề).',
          'Bài văn nghị luận về một vấn đề đời sống cần đảm bảo đủ: **Giải thích $\\rightarrow$ Bàn luận (Lí lẽ + Bằng chứng) $\\rightarrow$ Phản đề/Mở rộng $\\rightarrow$ Bài học nhận thức & hành động**.',
        ],
        formulas: [
          { label: 'Sơ đồ vị trí câu chủ đề', latex: '$\\text{Đầu} \\rightarrow \\text{Diễn dịch} \\;|\\; \\text{Cuối} \\rightarrow \\text{Quy nạp} \\;|\\; \\text{Đầu+Cuối} \\rightarrow \\text{Phối hợp} \\;|\\; \\text{Không có} \\rightarrow \\text{Song song}$', note: 'Mẹo nhận diện trong 3 giây' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c3-l2-d1',
            typeName: 'Dạng 1: Nhận diện và chuyển đổi kiểu đoạn văn (Diễn dịch / Quy nạp / Phối hợp / Song song)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm câu mang ý khái quát bao trùm toàn đoạn (câu chủ đề).',
              'Quan sát vị trí câu chủ đề để gọi tên đúng 1 trong 4 kiểu đoạn văn.',
            ],
            examplePromptMd: 'Xác định kiểu đoạn văn: *"Đọc sách mang lại nhiều lợi ích. Sách mở rộng tri thức khoa học. Sách nuôi dưỡng tâm hồn nhân ái. Sách còn rèn luyện tư duy ngôn ngữ sắc bén."* ',
            exampleSolutionMd: 'Đoạn văn **diễn dịch** vì câu chủ đề nằm ở đầu đoạn (*"Đọc sách mang lại nhiều lợi ích."*), các câu sau triển khai làm rõ.',
            practiceItems: [
              {
                id: 'g8-van-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đoạn văn có câu chủ đề nằm ở **cả đầu đoạn và cuối đoạn** được gọi là đoạn văn kiểu gì?',
                hintMd: 'Kết hợp giữa diễn dịch và quy nạp.',
                solutionMd: 'Đoạn văn **phối hợp** (hay tổng – phân – hợp).',
              },
              {
                id: 'g8-van-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chuyển đoạn văn diễn dịch *"Tự học giúp ta tiến bộ. Tự học rèn tính chủ động. Tự học giúp nhớ kiến thức sâu hơn."* thành đoạn văn **quy nạp**.',
                hintMd: 'Đưa câu khái quát xuống cuối và thêm từ kết luận (*Tóm lại / Vì vậy*).',
                solutionMd: '*"Tự học rèn luyện tính chủ động. Tự học còn giúp ta ghi nhớ kiến thức sâu sắc hơn. Vì vậy, tự học chính là chìa khóa giúp mỗi người tiến bộ bền vững."*',
              },
            ],
          },
          {
            id: 'g8-van-c3-l2-d2',
            typeName: 'Dạng 2: Viết bài nghị luận xã hội về một vấn đề đời sống học đường',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu rõ quan điểm tán thành hay phản đối ngay ở Mở bài.',
              'Mỗi luận điểm Thân bài đi kèm 1 bằng chứng đời sống cụ thể, tránh nói chung chung.',
            ],
            examplePromptMd: 'Nêu 2 luận điểm cho đề: *Con người cần sống có trách nhiệm với môi trường*.',
            exampleSolutionMd: '(1) Bảo vệ môi trường là bảo vệ trực tiếp sức khỏe và sự sống của chính con người; (2) Mỗi hành động nhỏ (phân loại rác, giảm nhựa dùng một lần) đều góp phần giảm biến đổi khí hậu.',
            practiceItems: [
              {
                id: 'g8-van-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 đoạn văn **diễn dịch** (4–5 câu) bàn về tác hại của thói quen trì hoãn trong học tập.',
                hintMd: 'Câu 1 nêu thẳng ý khái quát; các câu sau nêu hệ quả (dồn việc, căng thẳng, giảm kết quả).',
                solutionMd: 'Thói quen trì hoãn là rào cản lớn khiến học sinh đánh mất cơ hội thành công. Khi luôn hẹn "để mai làm", bài tập sẽ chất chồng gây áp lực nặng nề trước kì thi. Lâu dần, ta hình thành tính ỷ lại, làm việc qua loa và đánh mất lòng tin từ thầy cô, bạn bè.',
              },
              {
                id: 'g8-van-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Khi bàn về tinh thần tự lập của tuổi trẻ, hãy viết 2 câu **phản đề / mở rộng** hợp lí.',
                hintMd: 'Phân biệt tự lập với bảo thủ, khước từ sự giúp đỡ chính đáng.',
                solutionMd: 'Tuy nhiên, tự lập không đồng nghĩa với việc cô lập bản thân hay bảo thủ không chịu lắng nghe lời khuyên. Biết chủ động giải quyết vấn đề nhưng vẫn khiêm tốn học hỏi thầy cô, cha mẹ mới là biểu hiện của sự trưởng thành thực sự.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Viết đoạn',
          title: 'Khi đề yêu cầu viết đoạn Diễn dịch / Quy nạp: gạch chân ngay câu chủ đề trong nháp!',
          standardTime: '15 phút',
          proTime: '8 phút',
          standardMd: 'Viết lan man rồi quên đặt câu chủ đề đúng vị trí yêu cầu của đề.',
          proMd: 'Diễn dịch: viết câu khái quát ở **câu số 1**, tuyệt đối không tóm lại ở câu cuối kẻo biến thành đoạn phối hợp!',
          traps: [
            'Viết đoạn diễn dịch nhưng cuối đoạn lại thêm câu *"Tóm lại..."* biến sai thành đoạn phối hợp!',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c3-l2-q1',
            questionMd: 'Đoạn văn không có câu chủ đề, các câu trình bày song hành cùng làm rõ một nội dung chung là đoạn văn:',
            options: ['Diễn dịch', 'Quy nạp', 'Song song', 'Phối hợp'],
            correctIdx: 2,
            explainMd: 'Đoạn văn song song triển khai các ý ngang hàng, không có câu chủ đề thâu tóm.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 · BÀI 4: TIẾNG CƯỜI TRÀO PHÚNG TRONG THƠ ====================
  {
    id: 'g8-van-c4',
    grade: 8,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 4,
    titleKntt: 'Bài 4: Tiếng cười trào phúng trong thơ',
    titleCtst: 'Bài 4: Sắc thái của tiếng cười (Thơ trào phúng)',
    ctstRef: 'Chủ điểm Tiếng cười trào phúng · CTST Ngữ văn 8 Tập 1',
    lessons: [
      {
        id: 'g8-van-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Thơ trào phúng (Đối tượng, thủ pháp châm biếm)',
        titleCtst: 'Đặc trưng Thơ trào phúng – Tú Xương, Hồ Xuân Hương',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Thơ trào phúng** dùng tiếng cười hài hước, mỉa mai, đả kích để phê phán những thói hư tật xấu hoặc hiện tượng lố lăng trong xã hội.',
          'Thủ pháp quen thuộc: **nói quá (phóng đại), nói mỉa, chơi chữ, tương phản – đối lập, sử dụng khẩu ngữ đời thường**.',
          'Văn bản tiêu biểu KNTT: *Lễ xướng danh khoa Đinh Dậu* (Trần Tế Xương), *Lai Tân* (Hồ Chí Minh), *Một số giọng điệu của tiếng cười trong thơ trào phúng*.',
        ],
        formulas: [
          { label: 'Giải mã thơ trào phúng', latex: '$\\text{Đối tượng bị cười} + \\text{Thủ pháp gây cười} \\Rightarrow \\text{Thái độ phê phán / Nỗi đau thời thế}$', note: 'Đằng sau tiếng cười Tú Xương là nước mắt xót xa' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c4-l1-d1',
            typeName: 'Dạng 1: Xác định đối tượng trào phúng và thủ pháp nghệ thuật gây cười',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định ai/sự việc nào đang bị châm biếm (kẻ gian dối, xã hội thực dân nửa phong kiến, quan lại ăn hối lộ...).',
              'Chỉ ra thủ pháp gây cười: đảo ngữ, tương phản, cách gọi tên châm biếm (*ông cử, bà đầm, quan sứ*).',
            ],
            examplePromptMd: 'Trong bài *Lễ xướng danh khoa Đinh Dậu*, hình ảnh *"Lôi thôi sĩ tử vai đeo lọ / Ậm ọe quan trường miệng thét loa"* sử dụng thủ pháp gì?',
            exampleSolutionMd: 'Đảo ngữ kết hợp từ láy gợi hình, gợi thanh (*lôi thôi, ậm ọe*) và phép đối chỉnh, vạch trần sự nhếch nhác, mất hết vẻ tôn nghiêm của kì thi Hán học buổi suy tàn.',
            practiceItems: [
              {
                id: 'g8-van-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chỉ ra nghệ thuật mỉa mai trong câu kết bài *Lai Tân* (Hồ Chí Minh): *"Trời đất Lai Tân vẫn thái bình"*.',
                hintMd: 'Đối lập giữa thực trạng quan lại đánh bạc, ăn hối lộ, hút thuốc phiện với hai chữ "thái bình".',
                solutionMd: 'Sử dụng biện pháp **nói mỉa (phản ngữ)** và tương phản gay gắt: cả bộ máy quan lại thối nát mà vẫn tự nhận là "thái bình", phơi bày bản chất mục ruỗng của chính quyền Tưởng Giới Thạch.',
              },
              {
                id: 'g8-van-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài *Lễ xướng danh khoa Đinh Dậu*, hai câu *"Lọng cắm rợp trời quan sứ đến / Váy lê quét đất mụ đầm ra"* đối lập điều gì?',
                hintMd: 'So sánh cảnh nhếch nhác của sĩ tử Việt với sự phô trương, lố bịch của thực dân.',
                solutionMd: 'Tương phản giữa vẻ nhếch nhác của sĩ tử, quan trường nước mất với sự nghênh ngang, kệch cỡm của bọn thực dân xâm lược (*quan sứ, mụ đầm*), thể hiện nỗi đau mất chủ quyền.',
              },
            ],
          },
          {
            id: 'g8-van-c4-l1-d2',
            typeName: 'Dạng 2: Phân tích hai mặt của tiếng cười trào phúng (Cười mà đau)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân tích tầng nghĩa trào phúng bề mặt (sắc sảo, hóm hỉnh).',
              'Khám phá tầng sâu nhân văn: nỗi đau xót cho văn hóa dân tộc và lòng yêu nước thầm kín.',
            ],
            examplePromptMd: 'Nhận xét sắc thái tình cảm của Tú Xương trong hai câu kết: *"Nhân tài đất Bắc nào ai đó / Ngoảnh cổ mà trông lại nước nhà!"*.',
            exampleSolutionMd: 'Giọng thơ chuyển đột ngột từ châm biếm sang đau đớn, tha thiết, như lời thức tỉnh lương tri nhân tài trước cảnh nước mất nhà tan.',
            practiceItems: [
              {
                id: 'g8-van-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Phân biệt ba cung bậc của tiếng cười trào phúng: **hài hước**, **mỉa mai – châm biếm**, và **đả kích**.',
                hintMd: 'Xếp theo mức độ tăng dần từ nhẹ nhàng vui vẻ đến phê phán gay gắt.',
                solutionMd: '*Hài hước*: cười nhẹ nhàng, vui vẻ, thiện chí; *Châm biếm – mỉa mai*: cười sâu cay, phê phán thói xấu; *Đả kích*: cười dữ dội, vạch trần kẻ thù hoặc thế lực thối nát.',
              },
              {
                id: 'g8-van-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết đoạn văn 4–5 câu giải thích vì sao tiếng cười trong thơ Tú Xương được gọi là *"tiếng cười ra nước mắt"*.',
                hintMd: 'Gắn giữa nụ cười chua cay trước cảnh thi cử suy tàn với tấm lòng ưu thời mẫn thế của nhà nho yêu nước.',
                solutionMd: 'Tiếng cười trong thơ Tú Xương không phải để giải trí mà bật ra từ nỗi đau xót sâu xa trước sự xuống cấp của đạo học và chủ quyền dân tộc. Qua những hình ảnh bi hài như sĩ tử *lôi thôi* bên cạnh *mụ đầm váy lê quét đất*, nhà thơ vừa chế giễu sự lố lăng của thời thế vừa gửi gắm lời kêu gọi tha thiết thức tỉnh nhân tài cứu nước.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thơ Trào phúng',
          title: 'Luôn soi câu kết (câu 7–8 hoặc câu 4): đó là nơi tác giả tung cú "lật mặt" sâu cay nhất!',
          standardTime: '10 phút',
          proTime: '3 phút',
          standardMd: 'Đọc lướt qua câu cuối tưởng tác giả đang khen thật (như "thái bình").',
          proMd: 'Đặt câu cuối cạnh thực tế 3 câu đầu: nếu trái ngược hoàn toàn $\\Rightarrow$ chắc chắn là **nói mỉa (phản ngữ)**!',
          traps: [
            'Hiểu nghĩa đen câu *"Trời đất Lai Tân vẫn thái bình"* thành lời khen chế độ!',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c4-l1-q1',
            questionMd: 'Biện pháp tu từ nổi bật trong câu *"Lôi thôi sĩ tử vai đeo lọ / Ậm ọe quan trường miệng thét loa"* là:',
            options: ['Nhân hóa', 'Đảo ngữ kết hợp đối', 'So sánh', 'Hoán dụ'],
            correctIdx: 1,
            explainMd: 'Đưa từ láy *lôi thôi, ậm ọe* lên đầu câu để nhấn mạnh sự nhếch nhác, lố bịch.',
          },
        ],
      },
      {
        id: 'g8-van-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Nghĩa tường minh và nghĩa hàm ẩn & Viết bài phân tích thơ trào phúng',
        titleCtst: 'Nghĩa tường minh, nghĩa hàm ẩn trong câu & Phân tích thơ trào phúng',
        estimatedMinutes: 14,
        summaryBullets: [
          '**Nghĩa tường minh**: phần thông báo được diễn đạt trực tiếp bằng từ ngữ trong câu.',
          '**Nghĩa hàm ẩn (hàm ý)**: phần thông báo tuy không nói trực tiếp nhưng người nghe/đọc có thể suy ra từ ngữ cảnh và cách diễn đạt.',
          'Thơ trào phúng đặc biệt giàu **nghĩa hàm ẩn** để châm biếm sâu cay mà vẫn kín đáo, tinh tế.',
        ],
        formulas: [
          { label: 'Giải mã nghĩa hàm ẩn', latex: '$\\text{Nghĩa tường minh} + \\text{Ngữ cảnh giao tiếp} \\Rightarrow \\text{Nghĩa hàm ẩn (Ý ngầm)}$', note: 'Phải đặt câu nói vào đúng hoàn cảnh' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c4-l2-d1',
            typeName: 'Dạng 1: Phân biệt nghĩa tường minh và giải mã nghĩa hàm ẩn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nghĩa trực tiếp từng từ ngữ để nêu nghĩa tường minh.',
              'Đặt câu nói vào tình huống giao tiếp để suy ra mục đích thật sự (từ chối, nhắc nhở, châm biếm...).',
            ],
            examplePromptMd: 'Tìm nghĩa hàm ẩn trong lời đáp của B khi A rủ đi chơi: *"Tối nay tớ phải ôn thi môn Toán ngày mai rồi."* ',
            exampleSolutionMd: 'Nghĩa tường minh: B thông báo tối nay phải ôn thi Toán. Nghĩa hàm ẩn: B khéo léo **từ chối** lời rủ đi chơi của A.',
            practiceItems: [
              {
                id: 'g8-van-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mẹ nhìn đồng hồ và nói với con: *"Con ơi, đã bảy giờ rưỡi rồi đấy!"*. Nêu nghĩa tường minh và nghĩa hàm ẩn của câu nói.',
                hintMd: 'Mẹ không chỉ báo giờ mà đang nhắc nhở con làm gì?',
                solutionMd: 'Nghĩa tường minh: thông báo thời gian là 7h30. Nghĩa hàm ẩn: nhắc nhở con nhanh chóng đi học / ngồi vào bàn học kẻo muộn.',
              },
              {
                id: 'g8-van-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chỉ ra nghĩa hàm ẩn trong câu tục ngữ: *"Gần mực thì đen, gần đèn thì rạng."* ',
                hintMd: 'Mượn hình ảnh mực – đèn nói về ảnh hưởng của môi trường và bạn bè.',
                solutionMd: 'Hàm ẩn khuyên con người cần biết chọn bạn tốt, môi trường lành mạnh để học hỏi điều hay và tránh xa thói hư tật xấu.',
              },
            ],
          },
          {
            id: 'g8-van-c4-l2-d2',
            typeName: 'Dạng 2: Vận dụng nghĩa hàm ẩn vào giao tiếp lịch sự và phân tích thơ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng câu chứa hàm ý khi cần từ chối, góp ý tế nhị để giữ hòa khí.',
              'Khi phân tích thơ trào phúng, luôn chỉ ra lớp nghĩa ngầm đằng sau câu chữ tưởng như bình thường.',
            ],
            examplePromptMd: 'Viết 1 câu có nghĩa hàm ẩn để nhắc bạn cùng bàn giữ trật tự trong giờ học một cách lịch sự.',
            exampleSolutionMd: '*"Cậu ơi, mình không nghe rõ lời cô giảng bài rồi!"*',
            practiceItems: [
              {
                id: 'g8-van-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 câu chứa nghĩa hàm ẩn để từ chối khéo lời mời mua hàng rong khi em không có nhu cầu.',
                hintMd: 'Nêu lí do tế nhị (VD: vừa ăn no, không mang đủ tiền...).',
                solutionMd: '*"Dạ cháu cảm ơn cô, nhưng cháu vừa ăn no mất rồi ạ!"*',
              },
              {
                id: 'g8-van-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phân tích nghĩa hàm ẩn trong hai câu *Tự trào* (Tú Xương): *"Một vợ nằm giường lèo / Hai vợ nằm chiếu manh"*. (Gợi ý: nói về sự châm biếm chế độ đa thê/cảnh ngộ).',
                hintMd: 'Bề mặt kể chuyện chỗ nằm, bề sâu mỉa mai sự bất công, lố bịch của thói đời.',
                solutionMd: 'Nghĩa tường minh nói về chỗ ngủ chênh lệch; nghĩa hàm ẩn mỉa mai sự phân biệt đối xử, bất công và cảnh ngộ trớ trêu của xã hội cũ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hàm ẩn',
          title: 'Kiểm tra hàm ý bằng câu hỏi: "Người nói thực sự muốn người nghe LÀM GÌ hoặc HIỂU GÌ?"',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Lặp lại y nguyên câu chữ của đề bài làm nghĩa hàm ẩn.',
          proMd: 'Nghĩa hàm ẩn bắt buộc diễn đạt bằng **ý ngầm không xuất hiện trực tiếp trong câu chữ**!',
          traps: [
            'Trộn lẫn nghĩa tường minh với nghĩa hàm ẩn khi trả lời câu hỏi đọc hiểu.',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c4-l2-q1',
            questionMd: 'Câu nói *"Trời hôm nay lạnh quá, mà cửa sổ vẫn mở toang!"* mang nghĩa hàm ẩn nào?',
            options: [
              'Khen thời tiết mát mẻ',
              'Nhờ người nghe đóng giúp cửa sổ',
              'Thông báo dự báo thời tiết',
              'Hỏi xem ai mở cửa sổ',
            ],
            correctIdx: 1,
            explainMd: 'Người nói gián tiếp đề nghị người nghe đóng cửa sổ lại cho đỡ lạnh.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 · BÀI 5: NHỮNG CÂU CHUYỆN HÀI ====================
  {
    id: 'g8-van-c5',
    grade: 8,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 5,
    titleKntt: 'Bài 5: Những câu chuyện hài',
    titleCtst: 'Bài 5: Những tình huống khôi hài (Hài kịch & Truyện cười)',
    ctstRef: 'Chủ điểm Hài kịch & Truyện cười · CTST Ngữ văn 8 Tập 1',
    lessons: [
      {
        id: 'g8-van-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Hài kịch và Truyện cười (Xung đột, nhân vật, tình huống)',
        titleCtst: 'Hài kịch & Truyện cười – Tiếng cười phê phán thói xấu',
        estimatedMinutes: 16,
        summaryBullets: [
          '**Hài kịch** (như *Trưởng giả học làm sang* – Mô-li-e) dùng **xung đột kịch** (giữa tham vọng lố bịch và bản chất dốt nát), **hành động kịch** và **lời thoại** để phơi bày thói xấu.',
          '**Truyện cười dân gian** (như *Chùm truyện cười dân gian Việt Nam*) ngắn gọn, tạo **tình huống bất ngờ** ở đoạn kết để bật ra tiếng cười châm biếm sâu sắc.',
          'Chú ý **chỉ dẫn sân khấu** (in nghiêng trong ngoặc đơn) giúp hình dung động tác, sắc mặt, không gian diễn xuất của nhân vật hài kịch.',
        ],
        formulas: [
          { label: 'Cơ chế tạo tiếng cười trong Hài kịch', latex: '$\\text{Bản chất xấu/dốt} \\;\\neq\\; \\text{Vẻ ngoài phô trương} \\Rightarrow \\text{Mâu thuẫn vỡ lở} \\Rightarrow \\text{Tiếng cười}$', note: 'Điển hình ở nhân vật ông Giuốc-đanh' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c5-l1-d1',
            typeName: 'Dạng 1: Nhận diện xung đột kịch, lời thoại và chỉ dẫn sân khấu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc phần chữ in nghiêng trong ngoặc để xác định chỉ dẫn sân khấu (cử chỉ, trang phục, biểu cảm).',
              'Xác định mâu thuẫn gây cười giữa lời nói khoác lác/khoe mẽ và hành động ngớ ngẩn của nhân vật.',
            ],
            examplePromptMd: 'Trong đoạn trích *Ông Giuốc-đanh mặc lễ phục* (*Trưởng giả học làm sang*), thói xấu nào của nhân vật bị Mô-li-e phơi bày?',
            exampleSolutionMd: 'Thói **sĩ diện hão, học đòi làm quý tộc** nhưng lại dốt nát, nhẹ dạ, dễ dàng bị bọn thợ may nịnh hót lừa tiền.',
            practiceItems: [
              {
                id: 'g8-van-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chi tiết bác phó may may ngược hoa trên áo lễ phục nhưng nói dối rằng "các nhà quý phái đều mặc thế" khiến ông Giuốc-đanh lập tức hài lòng đã bộc lộ tính cách gì của ông ta?',
                hintMd: 'Sự mê muội mù quáng chạy theo cái mác "quý phái".',
                solutionMd: 'Bộc lộ sự ngu dốt, háo danh mù quáng và dễ bị dắt mũi chỉ cần nghe hai chữ "quý phái".',
              },
              {
                id: 'g8-van-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nêu vai trò của **chỉ dẫn sân khấu** trong văn bản hài kịch.',
                hintMd: 'Giúp đạo diễn, diễn viên và người đọc hình dung cảnh trí, động tác, giọng điệu.',
                solutionMd: 'Chỉ dẫn sân khấu hướng dẫn cách bài trí, trang phục, hành động, thái độ của diễn viên, giúp người đọc hình dung sinh động cảnh diễn hài hước.',
              },
            ],
          },
          {
            id: 'g8-van-c5-l1-d2',
            typeName: 'Dạng 2: Phân tích tình huống gây cười bất ngờ trong Truyện cười',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra sự thật bị che giấu và cú "lật tẩy" ở câu cuối truyện cười.',
              'Rút ra đối tượng phê phán (thói khoác lác, keo kiệt, dốt hay nói chữ...) và ý nghĩa giáo dục.',
            ],
            examplePromptMd: 'Trong truyện cười dân gian *Lợn cưới, áo mới*, chi tiết gây cười đắt giá nhất là gì?',
            exampleSolutionMd: 'Hai anh chàng khoe của đối đáp lạc quẻ (*"con lợn cưới" – "từ lúc mặc chiếc áo mới này"*), phơi bày bản chất thích khoe khoang một cách lố bịch.',
            practiceItems: [
              {
                id: 'g8-van-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra điểm chung về mục đích tiếng cười giữa hài kịch *Trưởng giả học làm sang* và truyện cười dân gian *Treo biển*.',
                hintMd: 'Đều phê phán sự thiếu chủ kiến, nhẹ dạ hoặc háo danh.',
                solutionMd: 'Cả hai đều mượn tiếng cười sảng khoái để phê phán thói nhẹ dạ, thiếu hiểu biết và thiếu chính kiến, nhắc nhở con người cần sống thực chất, tỉnh táo.',
              },
              {
                id: 'g8-van-c5-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Liên hệ hình tượng "ông Giuốc-đanh học làm sang" với hiện tượng "sống ảo, chạy theo hàng hiệu" của một bộ phận giới trẻ hiện nay (viết 4–5 câu).',
                hintMd: 'Phê phán thói sĩ diện bề ngoài, đề cao giá trị tri thức và nhân cách bên trong.',
                solutionMd: 'Hơn ba thế kỉ trôi qua, "căn bệnh Giuốc-đanh" vẫn tái diễn dưới hình thức "sống ảo", đua đòi hàng hiệu vượt khả năng tài chính để đánh bóng tên tuổi. Giá trị thực sự của con người không nằm ở lớp vỏ hào nhoáng bên ngoài mà ở tri thức, đạo đức và sự tự trọng. Học sinh cần rèn bản lĩnh sống chân thực và tiết kiệm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hài kịch',
          title: 'Đọc hài kịch: luôn so sánh Lời thoại (nói ra) với Chỉ dẫn sân khấu (hành động thật)',
          standardTime: '10 phút',
          proTime: '3 phút',
          standardMd: 'Bỏ qua các dòng chữ in nghiêng trong ngoặc đơn.',
          proMd: 'Tiếng cười thường nổ ra đúng chỗ **lời nói một đằng, cử chỉ một nẻo** ghi trong chỉ dẫn sân khấu!',
          traps: [
            'Nhầm hài kịch với truyện ngắn (hài kịch không có người kể chuyện mà chủ yếu triển khai qua đối thoại và hành động nhân vật).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c5-l1-q1',
            questionMd: 'Đặc điểm hình thức giúp nhận biết ngay văn bản **kịch bản hài kịch** là:',
            options: [
              'Chia theo vần điệu 7 chữ',
              'Gồm lời thoại nhân vật và chỉ dẫn sân khấu, không có người kể chuyện',
              'Luôn bắt đầu bằng "Ngày xửa ngày xưa"',
              'Có biểu đồ và số liệu khoa học',
            ],
            correctIdx: 1,
            explainMd: 'Kịch bản sân khấu tổ chức bằng tên nhân vật, lời thoại và chỉ dẫn sân khấu.',
          },
        ],
      },
      {
        id: 'g8-van-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Câu hỏi tu từ & Viết bài nghị luận về một vấn đề đời sống (thói xấu / giá trị sống)',
        titleCtst: 'Câu hỏi tu từ & Viết bài văn nghị luận xã hội',
        estimatedMinutes: 14,
        summaryBullets: [
          '**Câu hỏi tu từ** có hình thức câu nghi vấn (có dấu `?`) nhưng **không nhằm hỏi thông tin**, mà để khẳng định, phủ định, bộc lộ cảm xúc hoặc nhấn mạnh ý tưởng.',
          'Trong văn nghị luận và thơ văn, câu hỏi tu từ giúp **tăng sức biểu cảm, tạo giọng điệu đối thoại, lay động người đọc**.',
        ],
        formulas: [
          { label: 'Nhận diện Câu hỏi tu từ', latex: '$\\text{Hình thức câu hỏi (?)} + \\text{Không cần câu trả lời} \\Rightarrow \\text{Nhấn mạnh ý khẳng/phủ định hoặc cảm xúc}$', note: 'Phân biệt với câu hỏi thông thường' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c5-l2-d1',
            typeName: 'Dạng 1: Phân biệt câu hỏi tu từ với câu hỏi thông thường và nêu tác dụng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem người nói có thực sự chưa biết câu trả lời hay đã ngầm khẳng định/phủ định sẵn rồi.',
              'Chỉ rõ sắc thái biểu cảm (bức xúc, tự hào, châm biếm, day dứt) của câu hỏi tu từ.',
            ],
            examplePromptMd: 'Xác định câu hỏi tu từ trong: *"Chẳng lẽ ta lại khoanh tay đứng nhìn rác thải tràn ngập kênh rạch?"* và nêu tác dụng.',
            exampleSolutionMd: 'Đây là câu hỏi tu từ nhằm **phủ định mạnh mẽ** thái độ thờ ơ, đồng thời kêu gọi hành động bảo vệ môi trường.',
            practiceItems: [
              {
                id: 'g8-van-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong hai câu: (1) *"Mấy giờ rồi cậu nhỉ?"* và (2) *"Có niềm hạnh phúc nào lớn hơn khi thấy cha mẹ mỉm cười?"*, câu nào là **câu hỏi tu từ**?',
                hintMd: 'Câu nào không cần đáp án mà nhằm khẳng định điều hiển nhiên?',
                expectedAnswer: '2',
                solutionMd: 'Câu **(2)** là câu hỏi tu từ nhằm khẳng định không có niềm hạnh phúc nào lớn hơn niềm vui của cha mẹ.',
              },
              {
                id: 'g8-van-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nêu tác dụng của câu hỏi tu từ trong thơ Tú Xương: *"Nhân tài đất Bắc nào ai đó?"* ',
                hintMd: 'Gợi sự trăn trở, day dứt và kêu gọi tinh thần trách nhiệm.',
                solutionMd: 'Không hỏi tìm tên một cá nhân mà cất lên tiếng gọi tha thiết, đầy day dứt nhằm thức tỉnh lương tri của giới trí thức trước vận mệnh dân tộc.',
              },
            ],
          },
          {
            id: 'g8-van-c5-l2-d2',
            typeName: 'Dạng 2: Vận dụng câu hỏi tu từ tăng sức thuyết phục cho bài nghị luận',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt câu hỏi tu từ ở mở đoạn hoặc chuyển ý giữa luận điểm phê phán và lời kêu gọi hành động.',
              'Tránh lạm dụng quá nhiều câu hỏi liên tiếp gây loãng lập luận.',
            ],
            examplePromptMd: 'Viết 2 câu bàn về bệnh sĩ diện có sử dụng 1 câu hỏi tu từ.',
            exampleSolutionMd: 'Liệu một chiếc vỏ bọc hào nhoáng đi vay mượn có thể mang lại sự tôn trọng bền lâu từ người khác không? Chắc chắn là không, chỉ có thực lực và sự chân thành mới tạo nên giá trị đích thực.',
            practiceItems: [
              {
                id: 'g8-van-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chuyển câu khẳng định *"Chúng ta không nên lãng phí thời gian tuổi trẻ vào mạng xã hội vô bổ."* thành một **câu hỏi tu từ** giàu sức thuyết phục.',
                hintMd: 'Bắt đầu bằng *"Lẽ nào..."* hoặc *"Chúng ta có nên..."*.',
                solutionMd: '*"Lẽ nào chúng ta lại đành lòng lãng phí những năm tháng tuổi trẻ quý giá nhất vào những giờ lướt mạng xã hội vô bổ?"*',
              },
              {
                id: 'g8-van-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 hậu quả của thói "vô cảm" ở học sinh và đề xuất 1 giải pháp khắc phục.',
                hintMd: 'Hậu quả: rạn nứt tình bạn, lệch chuẩn đạo đức; giải pháp: tham gia hoạt động thiện nguyện, lắng nghe sẻ chia.',
                solutionMd: 'Hậu quả: (1) Đánh mất sự đồng cảm, tình thương yêu con người; (2) Khiến môi trường học đường lạnh lẽo, bạo lực học đường dễ nảy sinh. Giải pháp: tích cực tham gia hoạt động cộng đồng, thực hành quan tâm giúp đỡ bạn bè từ việc nhỏ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Nghị luận',
          title: 'Thêm 1 câu hỏi tu từ ở Mở bài hoặc Kết bài giúp tăng ngay 0,5 điểm sáng tạo!',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Mở bài bằng câu công thức cứng nhắc *"Trong cuộc sống có rất nhiều vấn đề..."*.',
          proMd: 'Mở bài bằng 1 câu hỏi tu từ đánh thẳng vào tâm lí người đọc rồi tự trả lời để dẫn vào luận đề!',
          traps: [
            'Quên dấu chấm hỏi `?` ở cuối câu hỏi tu từ.',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c5-l2-q1',
            questionMd: 'Mục đích chính của **câu hỏi tu từ** là gì?',
            options: [
              'Hỏi thông tin mà người nói chưa biết',
              'Nhấn mạnh ý khẳng định/phủ định và tăng sắc thái biểu cảm',
              'Kiểm tra kiến thức của người nghe',
              'Bắt buộc người nghe phải trả lời ngay lập tức',
            ],
            correctIdx: 1,
            explainMd: 'Câu hỏi tu từ mượn hình thức nghi vấn để biểu đạt cảm xúc và nhấn mạnh quan điểm.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 · BÀI 6: CHÂN DUNG CUỘC SỐNG ====================
  {
    id: 'g8-van-c6',
    grade: 8,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 6,
    titleKntt: 'Bài 6: Chân dung cuộc sống',
    titleCtst: 'Bài 6: Tình yêu Tổ quốc / Truyện ngắn hiện đại',
    ctstRef: 'Chủ điểm Truyện ngắn · CTST Ngữ văn 8 Tập 2',
    lessons: [
      {
        id: 'g8-van-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Truyện ngắn (Cốt truyện, ngôi kể, chi tiết nghệ thuật)',
        titleCtst: 'Đọc hiểu Truyện ngắn – Khắc họa nhân vật & Chi tiết đắt giá',
        estimatedMinutes: 16,
        summaryBullets: [
          '**Truyện ngắn** phản ánh lát cắt tiêu biểu của đời sống thông qua **tình huống truyện**, **cốt truyện gọn** và **chi tiết nghệ thuật giàu sức gợi**.',
          '**Ngôi kể**: ngôi thứ nhất (*tôi* — chân thực, giàu cảm xúc chủ quan) và ngôi thứ ba (người kể giấu mình — khách quan, bao quát nhiều nhân vật).',
          'Văn bản tiêu biểu KNTT: *Mắt sói* (Đa-ni-en Pen-nắc), *Lặng lẽ Sa Pa* (Nguyễn Thành Long), *Bếp lửa* / *Chiếc lá cuối cùng* (O. Hen-ri).',
        ],
        formulas: [
          { label: 'Tam giác đọc hiểu Truyện ngắn', latex: '$\\text{Tình huống truyện} + \\text{Chi tiết đắt giá} + \\text{Ngôi kể} \\Rightarrow \\text{Chủ đề nhân văn}$', note: 'Chi tiết nhỏ làm nên nhà văn lớn' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c6-l1-d1',
            typeName: 'Dạng 1: Xác định ngôi kể, điểm nhìn và phân tích nhân vật truyện ngắn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định người kể chuyện xưng *tôi* (ngôi thứ nhất) hay gọi tên nhân vật (ngôi thứ ba).',
              'Phân tích nhân vật qua lời nói, hành động, hoàn cảnh sống và cái nhìn của nhân vật khác.',
            ],
            examplePromptMd: 'Trong *Lặng lẽ Sa Pa*, vì sao nhân vật anh thanh niên không có tên riêng mà chỉ được gọi là "anh thanh niên"?',
            exampleSolutionMd: 'Cách gọi phiếm chỉ tạo tính khái quát cao: anh đại diện cho hàng vạn con người lao động bình dị, âm thầm cống hiến cho đất nước ở mọi miền Tổ quốc.',
            practiceItems: [
              {
                id: 'g8-van-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nêu ưu thế của **ngôi kể thứ ba** trong việc xây dựng hình tượng anh thanh niên ở truyện ngắn *Lặng lẽ Sa Pa*.',
                hintMd: 'Cho phép khắc họa nhân vật đa chiều qua con mắt của bác lái xe, ông họa sĩ và cô kĩ sư.',
                solutionMd: 'Ngôi kể thứ ba giúp nhà văn miêu tả khách quan, đặc biệt khắc họa vẻ đẹp anh thanh niên qua nhiều góc nhìn ngưỡng mộ của bác lái xe, ông họa sĩ và cô kĩ sư.',
              },
              {
                id: 'g8-van-c6-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Chỉ ra hai chi tiết thể hiện lối sống đẹp, giàu tình người của anh thanh niên trên đỉnh Yên Sơn cao $2600\\text{ m}$.',
                hintMd: 'Trồng hoa, đọc sách, tặng củ tam thất cho vợ bác lái xe, tặng bó hoa cho cô kĩ sư.',
                solutionMd: '(1) Tự trồng hoa, nuôi gà, đọc sách để làm đẹp cuộc sống cô độc; (2) Chân thành tặng vợ bác lái xe củ tam thất và tặng cô kĩ sư bó hoa tươi thắm.',
              },
            ],
          },
          {
            id: 'g8-van-c6-l1-d2',
            typeName: 'Dạng 2: Phân tích chi tiết nghệ thuật đắt giá & thông điệp nhân sinh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ chi tiết mang tính biểu tượng (như *bức tranh chiếc lá cuối cùng*, *ánh mắt của Sói Lam*, *công việc đo gió đo mưa*).',
              'Giải mã tầng nghĩa ẩn dụ và thông điệp sống đẹp mà tác phẩm gửi gắm.',
            ],
            examplePromptMd: 'Phân tích ý nghĩa chi tiết nghệ thuật "chiếc lá thường xuân vẽ trên tường" trong *Chiếc lá cuối cùng* (O. Hen-ri).',
            exampleSolutionMd: 'Chiếc lá là kiệt tác nghệ thuật được cụ Bơ-men vẽ bằng cả mạng sống trong đêm mưa bão, biểu tượng cho lòng nhân ái, sự hi sinh cao thượng và sức mạnh kì diệu của nghệ thuật vị nhân sinh.',
            practiceItems: [
              {
                id: 'g8-van-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong *Mắt sói*, kiểu cốt truyện **truyện lồng trong truyện** (nhìn vào mắt nhau thấy cả quá khứ) có tác dụng gì?',
                hintMd: 'Giúp xóa nhòa ranh giới giữa người và loài vật, tạo sự thấu cảm sâu sắc.',
                solutionMd: 'Tạo sức hấp dẫn độc đáo, mở rộng chiều sâu không gian – thời gian, đồng thời thể hiện sự đồng cảm kì diệu giữa cậu bé Phi Châu và chú Sói Lam.',
              },
              {
                id: 'g8-van-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Câu nói *"Khi ta làm việc, ta với công việc là đôi, sao gọi là một mình được?"* (*Lặng lẽ Sa Pa*) gợi cho em suy nghĩ gì về thái độ học tập và lao động?',
                hintMd: 'Khi có đam mê và lí tưởng cống hiến, ta luôn tìm thấy niềm vui và ý nghĩa trong công việc.',
                solutionMd: 'Câu nói khẳng định giá trị của niềm đam mê và trách nhiệm: công việc có ích không phải gánh nặng mà là người bạn đồng hành giúp con người vượt qua cô đơn, tìm thấy hạnh phúc khi sống cống hiến.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đọc Truyện ngắn',
          title: 'Gặp câu hỏi phân tích nhân vật: bám 4 góc "Hoàn cảnh – Hành động – Lời nói – Cái nhìn người khác"',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Chỉ tóm tắt lại cốt truyện mà thiếu phân tích phẩm chất.',
          proMd: 'Lấy **1 chi tiết nhỏ** phân tích thật sâu (từ ngữ, hành động, ý nghĩa) ăn điểm cao hơn hẳn việc kể dài cả truyện!',
          traps: [
            'Nhầm ngôi kể thứ nhất với việc có lời thoại nhân vật xưng "tôi" trong ngoặc kép!',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c6-l1-q1',
            questionMd: 'Yếu tố nào sau đây quyết định việc nhận diện **ngôi kể thứ nhất**?',
            options: [
              'Trong truyện có nhân vật xưng "tôi" khi đối thoại',
              'Người kể chuyện trực tiếp xưng "tôi" để dẫn dắt toàn bộ câu chuyện',
              'Truyện chỉ có một nhân vật duy nhất',
              'Truyện viết về quá khứ',
            ],
            correctIdx: 1,
            explainMd: 'Ngôi kể được xác định qua lời của người kể chuyện, không phải lời đối thoại trong dấu ngoặc kép.',
          },
        ],
      },
      {
        id: 'g8-van-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Trợ từ, thán từ & Viết bài văn phân tích một tác phẩm truyện',
        titleCtst: 'Trợ từ, thán từ & Viết bài văn phân tích tác phẩm văn học (Truyện)',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Trợ từ** đi kèm một từ ngữ trong câu để **nhấn mạnh hoặc biểu thị thái độ đánh giá** sự vật/sự việc (*những, có, chính, đích, ngay, cả, chỉ...*).',
          '**Thán từ** dùng để **bộc lộ trực tiếp tình cảm, cảm xúc** (*a, ôi, chao ôi, than ôi*) hoặc **gọi đáp** (*này, ơi, vâng, dạ*), thường đứng đầu câu và tách thành câu đặc biệt.',
          'Bài phân tích tác phẩm truyện cần làm rõ **chủ đề** và **nét đặc sắc nghệ thuật** (cốt truyện, nhân vật, chi tiết tiêu biểu).',
        ],
        formulas: [
          { label: 'Phân biệt Trợ từ vs Thán từ', latex: '$\\text{Trợ từ: đi kèm từ ngữ nhấn mạnh (chính, những, chỉ)} \\;|\\; \\text{Thán từ: bộc lộ cảm xúc/gọi đáp (ôi, này, dạ)}$', note: 'Thử bỏ đi: bỏ trợ từ câu bớt nhấn mạnh nhưng vẫn đủ nghĩa gốc' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c6-l2-d1',
            typeName: 'Dạng 1: Nhận diện trợ từ, thán từ và phân biệt với từ đồng âm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra chức năng từ: *những* trước danh từ có thể là lượng từ (*những quyển sách*) hoặc trợ từ nhấn mạnh số lượng lớn (*ăn những ba bát*).',
              'Với thán từ: chia 2 nhóm bộc lộ cảm xúc (*ôi, trời ơi*) và gọi đáp (*này, ơi, vâng*).',
            ],
            examplePromptMd: 'Xác định trợ từ trong câu: *"Chính anh ấy đã giúp đỡ tôi vượt qua khó khăn."* và nêu tác dụng.',
            exampleSolutionMd: 'Trợ từ: **chính**. Tác dụng: nhấn mạnh đích xác chủ thể thực hiện hành động là *anh ấy*.',
            practiceItems: [
              {
                id: 'g8-van-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong hai câu: (1) *"Nó ăn **những** ba bát cơm."* và (2) *"**Những** bông hoa đang nở rộ."*, từ *những* ở câu nào là **trợ từ**?',
                hintMd: 'Trợ từ nhấn mạnh mức độ nhiều vượt bình thường.',
                expectedAnswer: '1',
                solutionMd: 'Câu **(1)**: *những* là trợ từ nhấn mạnh số lượng ăn nhiều đáng ngạc nhiên. (Ở câu 2, *những* là lượng từ).',
              },
              {
                id: 'g8-van-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tìm **thán từ** trong câu: *"Chao ôi, cảnh bình minh trên biển thật lộng lẫy!"* và cho biết sắc thái cảm xúc.',
                hintMd: 'Từ đứng đầu câu, tách bằng dấu phẩy.',
                solutionMd: 'Thán từ: **Chao ôi** — bộc lộ trực tiếp cảm xúc trầm trồ, ngỡ ngàng, say mê.',
              },
            ],
          },
          {
            id: 'g8-van-c6-l2-d2',
            typeName: 'Dạng 2: Lập dàn ý và viết đoạn phân tích chủ đề, nghệ thuật truyện ngắn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Thân bài tổ chức rõ 2 mảng lớn: (1) Phân tích nội dung/chủ đề (nhân vật, tình huống); (2) Phân tích nghệ thuật (ngôi kể, chi tiết đắt giá, ngôn ngữ).',
              'Trích dẫn bằng chứng ngắn gọn trong tác phẩm rồi bình luận ngay sau đó.',
            ],
            examplePromptMd: 'Viết câu chủ đề cho đoạn văn phân tích nghệ thuật kể chuyện của Nguyễn Thành Long trong *Lặng lẽ Sa Pa*.',
            exampleSolutionMd: 'Sức hấp dẫn dịu dàng của *Lặng lẽ Sa Pa* không đến từ những biến cố kịch tính mà tỏa ra từ chất thơ trong trẻo, cốt truyện giản dị và cách khắc họa nhân vật tinh tế.',
            practiceItems: [
              {
                id: 'g8-van-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Sửa câu sau bằng cách thêm 1 **trợ từ** để nhấn mạnh sự ít ỏi: *"Cậu ấy đọc hai trang sách đã ngủ gật."* ',
                hintMd: 'Thêm *chỉ* hoặc *mới có* trước *hai trang sách*.',
                solutionMd: '*"Cậu ấy đọc **có** hai trang sách đã ngủ gật."* (hoặc *"**chỉ** hai trang sách"*).',
              },
              {
                id: 'g8-van-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 đoạn kết bài (3–4 câu) cho bài văn phân tích một truyện ngắn mang thông điệp yêu thương.',
                hintMd: 'Khẳng định giá trị nhân văn của tác phẩm và nêu sức sống lâu bền trong lòng bạn đọc.',
                solutionMd: 'Khép lại trang truyện, hình ảnh chiếc lá cuối cùng vẫn xanh mãi trong tâm trí người đọc như ngọn lửa ấm áp của tình thương và sự hi sinh thầm lặng. Bằng cốt truyện bất ngờ và trái tim nhân hậu, O. Hen-ri đã gửi gắm bài học sâu sắc về nghị lực sống và lòng nhân ái giữa cuộc đời.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Trợ từ',
          title: 'Test 3 giây phân biệt Trợ từ *có / những / chính* với Động từ / Lượng từ',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Thấy chữ *có* là chọn ngay làm trợ từ (nhầm với động từ "tôi có tiền").',
          proMd: 'Thử xóa từ đó đi: nếu câu vẫn đúng ngữ pháp và giữ nghĩa gốc (chỉ giảm độ nhấn mạnh) $\\Rightarrow$ chắc chắn là **Trợ từ**!',
          traps: [
            'Nhầm động từ *có* (*Tôi có hai quyển vở*) với trợ từ *có* (*Tôi đọc có hai trang*).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c6-l2-q1',
            questionMd: 'Từ in đậm nào sau đây là **thán từ gọi đáp**?',
            options: ['**Ôi**, đẹp quá!', '**Dạ**, cháu nghe rõ rồi ạ.', '**Chính** bạn ấy đã giúp em.', '**Than ôi**, thời oanh liệt nay còn đâu!'],
            correctIdx: 1,
            explainMd: '*Dạ* dùng để đáp lời lễ phép (thán từ gọi đáp).',
          },
        ],
      },
    ],
  },

  // ==================== HK2 · BÀI 7: TIN YÊU VÀ ƯỚC VỌNG ====================
  {
    id: 'g8-van-c7',
    grade: 8,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 7,
    titleKntt: 'Bài 7: Tin yêu và ước vọng',
    titleCtst: 'Bài 7: Yêu thương và hi vọng (Thơ tự do)',
    ctstRef: 'Chủ điểm Thơ tự do · CTST Ngữ văn 8 Tập 2',
    lessons: [
      {
        id: 'g8-van-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Thơ tự do (Mạch cảm xúc, hình ảnh, vần nhịp linh hoạt)',
        titleCtst: 'Thơ tự do – Cấu tứ, mạch cảm xúc & Hình ảnh thơ',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Thơ tự do** không bị gò bó bởi số chữ trong dòng, số dòng trong khổ hay luật bằng trắc; vần và nhịp biến hóa linh hoạt theo dòng cảm xúc.',
          'Khi đọc hiểu thơ tự do cần bám sát: **mạch cảm xúc**, **cảm hứng chủ đạo**, **hình ảnh biểu tượng** và **giọng điệu**.',
          'Văn bản tiêu biểu KNTT: *Đồng chí* (Chính Hữu), *Lá đỏ* (Nguyễn Đình Thi), *Những ngôi sao xa xôi* / *Nắng mới*.',
        ],
        formulas: [
          { label: 'Lộ trình cảm thụ thơ tự do', latex: '$\\text{Nhịp thơ + Hình ảnh} \\rightarrow \\text{Mạch cảm xúc} \\rightarrow \\text{Cảm hứng chủ đạo (Tin yêu / Tự hào)}$', note: 'Chú ý các dòng thơ ngắn đột ngột để tạo điểm nhấn' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c7-l1-d1',
            typeName: 'Dạng 1: Nhận diện đặc điểm thơ tự do và mạch cảm xúc bài thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Quan sát số chữ thay đổi tự do giữa các dòng thơ (ví dụ dòng 2 chữ *"Đồng chí!"* đứng tách riêng).',
              'Chia mạch cảm xúc theo từng chặng (cơ sở hình thành → biểu hiện → biểu tượng kết tinh).',
            ],
            examplePromptMd: 'Dòng thơ đặc biệt *"Đồng chí!"* trong bài thơ cùng tên của Chính Hữu có cấu tạo và ý nghĩa nghệ thuật gì?',
            exampleSolutionMd: 'Chỉ gồm 2 tiếng kèm dấu chấm than, đứng riêng thành một dòng như bản lề khép lại phần cơ sở tình đồng chí và mở ra những biểu hiện sâu sắc của tình đồng đội keo sơn.',
            practiceItems: [
              {
                id: 'g8-van-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chỉ ra biểu tượng nghệ thuật kết thúc bài thơ *Đồng chí* (Chính Hữu) và nêu ý nghĩa.',
                hintMd: 'Hình ảnh *"Đầu súng trăng treo"* kết hợp chất hiện thực và lãng mạn.',
                solutionMd: 'Hình ảnh **"Đầu súng trăng treo"**: *súng* (hiện thực chiến đấu ác liệt) hòa quyện *trăng* (vẻ đẹp hòa bình, lãng mạn), khắc họa tượng đài cao đẹp của người lính cách mạng.',
              },
              {
                id: 'g8-van-c7-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài *Lá đỏ* (Nguyễn Đình Thi), không khí Trường Sơn hiện lên như thế nào qua hình ảnh cô gái tiền phương và đoàn quân?',
                hintMd: 'Khẩn trương, hào hùng nhưng cũng rất trẻ trung, lạc quan.',
                solutionMd: 'Vừa ác liệt, hối hả (*bụi Trường Sơn nhòa trời lửa*) vừa tràn đầy khí thế lạc quan, niềm tin tất thắng hẹn ngày gặp lại ở Sài Gòn giải phóng.',
              },
            ],
          },
          {
            id: 'g8-van-c7-l1-d2',
            typeName: 'Dạng 2: Phân tích hình ảnh thơ giàu sức gợi & cảm hứng chủ đạo',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giải nghĩa từ ngữ tạo hình, biện pháp tu từ (ẩn dụ, hoán dụ, điệp ngữ) trong dòng thơ.',
              'Kết nối hình ảnh với cảm hứng yêu nước, tin yêu cuộc sống và ước vọng hòa bình.',
            ],
            examplePromptMd: 'Phân tích vẻ đẹp bình dị mà sâu nặng của tình đồng chí qua hai câu *"Thương nhau tay nắm lấy bàn tay"* và *"Súng bên súng, đầu sát bên đầu"*.',
            exampleSolutionMd: 'Phép điệp kết hợp cử chỉ mộc mạc không lời (*tay nắm lấy bàn tay*) truyền hơi ấm tinh thần giúp người lính vượt qua giá rét và gian khổ nơi chiến trường.',
            practiceItems: [
              {
                id: 'g8-van-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Phân tích biện pháp hoán dụ trong câu *"Giếng nước gốc đa nhớ người ra lính"* (*Đồng chí*).',
                hintMd: '*Giếng nước gốc đa* thay thế cho quê hương và người thân nơi hậu phương.',
                solutionMd: 'Hoán dụ kết hợp nhân hóa (*nhớ*): mượn hình ảnh quen thuộc của làng quê để gợi nỗi nhớ thương da diết giữa người lính nơi tiền tuyến với gia đình, quê hương.',
              },
              {
                id: 'g8-van-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao thơ tự do đặc biệt phù hợp để diễn tả cảm xúc sôi nổi, phóng khoáng của thời đại kháng chiến và tuổi trẻ?',
                hintMd: 'Không bị bó buộc niêm luật nên dễ đổi nhịp nhanh – chậm theo cung bậc cảm xúc.',
                solutionMd: 'Nhờ thoát khỏi khuôn khổ số chữ và niêm luật chặt chẽ, thơ tự do cho phép nhà thơ linh hoạt kéo dài hoặc rút ngắn dòng thơ, tạo nhịp điệu dồn dập hay lắng đọng sát nhất với hơi thở cuộc sống và cảm xúc chân thực.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thơ tự do',
          title: 'Soi ngay dòng thơ NGẮN NHẤT hoặc DÀI NHẤT trong bài: đó thường là nhãn tự chứa cảm xúc mạnh nhất!',
          standardTime: '10 phút',
          proTime: '2 phút',
          standardMd: 'Đọc đều đều từ đầu đến cuối không thấy điểm nhấn cấu trúc.',
          proMd: 'Dòng thơ tách ngắn bất thường (như *"Đồng chí!"*) luôn là điểm nút xoay chuyển mạch cảm xúc!',
          traps: [
            'Nhầm bài thơ có các câu 7–8 chữ xen kẽ là thơ thất ngôn Đường luật (chỉ cần số chữ không đồng nhất là thơ tự do!).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c7-l1-q1',
            questionMd: 'Đặc điểm nổi bật nhất phân biệt **thơ tự do** với thơ Đường luật là:',
            options: [
              'Không sử dụng biện pháp tu từ',
              'Không quy định cố định số tiếng trong dòng, số dòng trong khổ và luật bằng trắc',
              'Không bao giờ có vần',
              'Chỉ viết về đề tài thiên nhiên',
            ],
            correctIdx: 1,
            explainMd: 'Thơ tự do vẫn có thể gieo vần linh hoạt nhưng không bị ràng buộc số chữ, số câu và niêm luật.',
          },
        ],
      },
      {
        id: 'g8-van-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Đảo ngữ, Biện pháp tu từ & Viết đoạn văn ghi lại cảm nghĩ về bài thơ tự do',
        titleCtst: 'Biện pháp tu từ Đảo ngữ & Viết đoạn văn ghi lại cảm nghĩ về thơ tự do',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Đảo ngữ** là thay đổi trật tự cấu tạo ngữ pháp thông thường của từ ngữ trong câu để **nhấn mạnh đặc điểm, hành động, cảm xúc** và tạo nhạc điệu.',
          'Đoạn văn **ghi lại cảm nghĩ về một bài thơ tự do** viết theo ngôi thứ nhất (*em / tôi*), đảm bảo đủ **Mở đoạn – Thân đoạn (cảm xúc về nội dung & nghệ thuật) – Kết đoạn**.',
        ],
        formulas: [
          { label: 'Cấu trúc Đảo ngữ phổ biến', latex: '$\\text{Vị ngữ / Tính từ / Động từ} \\;\\rightarrow\\; \\text{Chủ ngữ}$', note: 'VD: "Xanh um cổ thụ tròn xoe tán" thay vì "Cổ thụ xanh um"' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c7-l2-d1',
            typeName: 'Dạng 1: Nhận diện và phân tích tác dụng của biện pháp Đảo ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Khôi phục trật tự xuôi bình thường (Chủ ngữ – Vị ngữ) để thấy rõ thành phần bị đảo lên trước.',
              'Nêu 2 tác dụng: (1) Nhấn mạnh hình ảnh/trạng thái ở đầu câu; (2) Tạo âm hưởng giàu nhạc tính.',
            ],
            examplePromptMd: 'Chỉ ra phép đảo ngữ trong câu thơ *"Lác đác bên sông chợ mấy nhà"* và nêu tác dụng.',
            exampleSolutionMd: 'Đảo vị ngữ *lác đác* lên đầu câu trước chủ ngữ *chợ mấy nhà*, nhấn mạnh sự thưa thớt, vắng vẻ đến hoang liêu của cảnh vật.',
            practiceItems: [
              {
                id: 'g8-van-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chỉ ra thành phần bị đảo lên đầu câu trong dòng thơ: *"Xanh um cổ thụ tròn xoe tán"* (Nguyễn Khuyến).',
                hintMd: 'Trật tự xuôi là *"Cổ thụ xanh um, tán tròn xoe"*.',
                solutionMd: 'Đảo các tính từ vị ngữ **xanh um**, **tròn xoe** lên trước chủ ngữ (*cổ thụ*, *tán*), nhấn mạnh sức sống sum suê, tươi tốt của cây cổ thụ.',
              },
              {
                id: 'g8-van-c7-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Viết lại câu *"Sóng biển rì rào vỗ bờ cát trắng."* có sử dụng **biện pháp đảo ngữ** để nhấn mạnh âm thanh.',
                hintMd: 'Đưa từ tượng thanh *rì rào* lên đầu câu.',
                solutionMd: '*"Rì rào sóng biển vỗ bờ cát trắng."*',
              },
            ],
          },
          {
            id: 'g8-van-c7-l2-d2',
            typeName: 'Dạng 2: Viết đoạn văn ghi lại cảm nghĩ về một bài thơ tự do',
            level: 'VAN_DUNG',
            methodSteps: [
              'Mở đoạn: giới thiệu tên bài thơ, tác giả và cảm xúc bao trùm.',
              'Thân đoạn: chọn 2 hình ảnh/biện pháp tu từ tâm đắc nhất, trích ngắn và bộc lộ cảm xúc cá nhân; Kết đoạn: khẳng định dư âm bài thơ.',
            ],
            examplePromptMd: 'Viết câu mở đoạn ghi lại cảm nghĩ về bài thơ *Đồng chí* (Chính Hữu).',
            exampleSolutionMd: 'Bài thơ tự do *Đồng chí* của nhà thơ Chính Hữu đã để lại trong em niềm xúc động sâu sắc và lòng biết ơn vô hạn trước tình đồng đội thiêng liêng của những người lính Cụ Hồ.',
            practiceItems: [
              {
                id: 'g8-van-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Phân biệt yêu cầu hình thức giữa **đoạn văn** và **bài văn** ghi lại cảm nghĩ về bài thơ.',
                hintMd: 'Đoạn văn viết liền mạch 1 khối không xuống dòng; bài văn tách rõ ít nhất 3 phần Mở–Thân–Kết.',
                solutionMd: 'Đoạn văn bắt đầu bằng chữ viết hoa lùi đầu dòng, kết thúc bằng dấu chấm và **không xuống dòng**; bài văn có bố cục nhiều đoạn tách bạch 3 phần Mở – Thân – Kết.',
              },
              {
                id: 'g8-van-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 3–4 câu bộc lộ cảm nghĩ về hình ảnh *"Đầu súng trăng treo"* ở cuối bài *Đồng chí*.',
                hintMd: 'Kết hợp phân tích vẻ đẹp lãng mạn + cảm xúc tự hào, trân trọng hòa bình.',
                solutionMd: 'Em ấn tượng sâu sắc nhất với hình ảnh *"Đầu súng trăng treo"* ở cuối bài thơ. Giữa đêm rừng hoang sương muối giá lạnh, vầng trăng thanh bình như đậu ngay đầu mũi súng của người chiến sĩ gác giặc, hòa quyện chất thép kiên cường với tâm hồn lãng mạn. Hình ảnh ấy nhắc em thêm trân quý nền hòa bình hôm nay.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đoạn văn Cảm nghĩ',
          title: 'Luôn xen từ ngữ biểu cảm cá nhân (*em xúc động, lòng em trào dâng, em ấn tượng*)!',
          standardTime: '15 phút',
          proTime: '10 phút',
          standardMd: 'Viết đoạn cảm nghĩ nhưng lại sa vào phân tích khô khan không có chữ "em/tôi".',
          proMd: 'Giữ tỉ lệ vàng: **1 trích dẫn thơ + 1 phân tích ngắn + 1 câu cảm xúc ngôi thứ nhất**!',
          traps: [
            'Lỡ xuống dòng tách đoạn khi đề chỉ yêu cầu viết **một đoạn văn** (bị trừ điểm hình thức!).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c7-l2-q1',
            questionMd: 'Câu thơ nào sau đây sử dụng biện pháp **đảo ngữ**?',
            options: [
              'Mặt trời xuống biển như hòn lửa',
              'Bàn tay ta làm nên tất cả',
              'Mọc giữa dòng sông xanh / Một bông hoa tím biếc',
              'Tre giữ làng, giữ nước, giữ mái nhà tranh',
            ],
            correctIdx: 2,
            explainMd: 'Động từ *mọc* được đảo lên đầu câu trước chủ ngữ *một bông hoa tím biếc* để nhấn mạnh sức sống mùa xuân.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 · BÀI 8: NHÀ VĂN VÀ TRANG VIẾT ====================
  {
    id: 'g8-van-c8',
    grade: 8,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 8,
    titleKntt: 'Bài 8: Nhà văn và trang viết',
    titleCtst: 'Bài 8: Cánh cửa mở ra thế giới (Nghị luận văn học)',
    ctstRef: 'Chủ điểm Nghị luận văn học · CTST Ngữ văn 8 Tập 2',
    lessons: [
      {
        id: 'g8-van-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản nghị luận văn học (Luận đề, luận điểm, bằng chứng văn học)',
        titleCtst: 'Đọc hiểu Văn bản nghị luận văn học',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Văn bản nghị luận văn học** bàn luận, phân tích, đánh giá giá trị nội dung và nghệ thuật của một tác phẩm, hình tượng hoặc hiện tượng văn học.',
          '**Bằng chứng** trong nghị luận văn học chính là các **trích dẫn thơ văn, chi tiết, nhân vật, biện pháp nghệ thuật** rút trực tiếp từ tác phẩm.',
          'Văn bản tiêu biểu KNTT: *Nhà thơ của quê hương làng cảnh Việt Nam* (Xuân Diệu), *Đọc văn – cuộc chơi tìm ý nghĩa* (Trần Đình Sử).',
        ],
        formulas: [
          { label: 'Mạch lập luận Nghị luận văn học', latex: '$\\text{Nhận định (Luận điểm)} + \\text{Trích dẫn tác phẩm (Bằng chứng)} + \\text{Bình giá nghệ thuật (Lí lẽ)}$', note: 'Không chỉ trích dẫn mà phải phân tích trích dẫn' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c8-l1-d1',
            typeName: 'Dạng 1: Nhận diện luận điểm và bằng chứng trong bài phê bình văn học',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc câu chủ đề mỗi đoạn để rút ra luận điểm đánh giá của nhà phê bình.',
              'Xác định các câu thơ, chi tiết văn học được trích dẫn trong ngoặc kép làm bằng chứng.',
            ],
            examplePromptMd: 'Trong bài *Nhà thơ của quê hương làng cảnh Việt Nam*, Xuân Diệu khẳng định Nguyễn Khuyến nổi tiếng nhất về mảng thơ nào?',
            exampleSolutionMd: 'Xuân Diệu khẳng định Nguyễn Khuyến nổi tiếng bậc nhất về **chùm thơ Nôm viết về mùa thu** (*Thu điếu, Thu ẩm, Thu vịnh*) mang đậm hồn quê đồng bằng Bắc Bộ.',
            practiceItems: [
              {
                id: 'g8-van-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phân biệt **bằng chứng** trong nghị luận xã hội và nghị luận văn học.',
                hintMd: 'Một bên lấy từ đời sống thực tế, lịch sử; một bên lấy từ chính tác phẩm văn học.',
                solutionMd: 'Nghị luận xã hội dùng bằng chứng là người thật, việc thật, số liệu đời sống; nghị luận văn học dùng bằng chứng là câu chữ, hình ảnh, chi tiết, nhân vật trong tác phẩm văn học.',
              },
              {
                id: 'g8-van-c8-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Theo nhà nghiên cứu Trần Đình Sử (*Đọc văn – cuộc chơi tìm ý nghĩa*), người đọc đóng vai trò gì khi tiếp nhận tác phẩm văn học?',
                hintMd: 'Người đọc không thụ động mà đồng sáng tạo, chủ động khám phá ý nghĩa mới.',
                solutionMd: 'Người đọc là người **đồng sáng tạo**, tích cực tưởng tượng, đối thoại với văn bản và liên hệ vốn sống để giải mã tầng sâu ý nghĩa của tác phẩm.',
              },
            ],
          },
          {
            id: 'g8-van-c8-l1-d2',
            typeName: 'Dạng 2: Đánh giá cách lập luận & Vận dụng cách đọc chủ động',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhận xét sự kết hợp giữa lí lẽ sắc sảo và cảm xúc thẩm mĩ tinh tế của nhà phê bình.',
              'Rút ra phương pháp tự đọc và cảm thụ tác phẩm văn học hiệu quả cho bản thân.',
            ],
            examplePromptMd: 'Vì sao khi bình thơ *Thu điếu*, Xuân Diệu lại so sánh sắc xanh của nước ao, bờ tre, bầu trời với nhau?',
            exampleSolutionMd: 'Nhằm chứng minh tài năng phối màu tinh tế của Nguyễn Khuyến: nhiều sắc xanh (*xanh ngắt, trong veo, sóng biếc*) hòa quyện tôn lên một nét vàng duy nhất của chiếc lá thu rơi.',
            practiceItems: [
              {
                id: 'g8-van-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 tiêu chí để một **luận điểm nghị luận văn học** có sức thuyết phục cao.',
                hintMd: 'Phải bám sát văn bản gốc và có bằng chứng phân tích nghệ thuật cụ thể.',
                solutionMd: '(1) Luận điểm rõ ràng, sát nội dung và nghệ thuật tác phẩm; (2) Được chứng minh bằng trích dẫn chính xác kết hợp phân tích sâu từ ngữ, hình ảnh, không suy diễn cảm tính.',
              },
              {
                id: 'g8-van-c8-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Tại sao cùng một tác phẩm văn học nhưng mỗi người đọc ở những độ tuổi khác nhau lại cảm nhận được những tầng ý nghĩa khác nhau?',
                hintMd: 'Vì tác phẩm giàu tính đa nghĩa và phụ thuộc vào vốn sống, trải nghiệm của người đọc.',
                solutionMd: 'Tác phẩm văn học giàu hình tượng và tính đa nghĩa; khi người đọc trưởng thành hơn với vốn sống phong phú hơn, họ sẽ phát hiện ra những chiều sâu triết lí và nhân sinh mà tuổi nhỏ chưa cảm nhận hết.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Nghị luận Văn học',
          title: 'Trích dẫn thông minh: chỉ trích 1–2 dòng đắt giá rồi mổ xẻ 2 từ khóa nghệ thuật!',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Chép lại cả khổ thơ dài nhưng không hề phân tích chữ nào.',
          proMd: 'Áp dụng công thức **"Trích ngắn + Gọi tên nghệ thuật + Giải mã tác dụng"**!',
          traps: [
            'Nhớ sai lời thơ khi trích dẫn (nếu không chắc 100% hãy trích cụm từ khóa trong ngoặc kép thay vì chép sai cả câu!).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c8-l1-q1',
            questionMd: 'Bằng chứng chủ yếu được sử dụng trong văn bản **nghị luận văn học** là:',
            options: [
              'Số liệu thống kê dân số',
              'Trích dẫn câu chữ, hình ảnh, chi tiết nghệ thuật từ tác phẩm',
              'Công thức toán học và vật lí',
              'Tin tức thời sự hằng ngày',
            ],
            correctIdx: 1,
            explainMd: 'Nghị luận văn học lấy chính văn bản tác phẩm (từ ngữ, chi tiết, nhân vật) làm bằng chứng thuyết phục.',
          },
        ],
      },
      {
        id: 'g8-van-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Thành phần biệt lập trong câu & Viết bài phân tích tác phẩm văn học',
        titleCtst: '4 Thành phần biệt lập (Tình thái, Cảm thán, Gọi – đáp, Chêm xen)',
        estimatedMinutes: 16,
        summaryBullets: [
          '**Thành phần biệt lập** là bộ phận **không tham gia diễn đạt nghĩa sự việc của câu** (có thể lược bỏ mà cấu trúc C–V vẫn vẹn nguyên).',
          'Gồm 4 loại: **Tình thái** (đánh giá độ tin cậy: *chắc chắn, có lẽ, hình như*), **Cảm thán** (bộc lộ cảm xúc: *ôi, chao ôi*), **Gọi – đáp** (*thưa cô, này, ơi, vâng*), **Chêm xen / Phụ chú** (bổ sung thông tin, đặt giữa 2 dấu phẩy, gạch ngang hoặc trong ngoặc đơn).',
        ],
        formulas: [
          { label: '4 Thành phần biệt lập', latex: '$\\text{Tình thái (có lẽ)} \\;|\\; \\text{Cảm thán (ôi)} \\;|\\; \\text{Gọi–đáp (này)} \\;|\\; \\text{Chêm xen (– ... – / (...))}$', note: 'Kiến thức trọng tâm thi HK2 & tuyển sinh 10' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c8-l2-d1',
            typeName: 'Dạng 1: Nhận diện và gọi tên đúng 4 thành phần biệt lập',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm bộ phận đứng tách khỏi nòng cốt Chủ ngữ – Vị ngữ (nhờ dấu phẩy, gạch ngang, ngoặc đơn).',
              'Căn cứ ý nghĩa: độ chắc chắn $\\rightarrow$ tình thái; cảm xúc $\\rightarrow$ cảm thán; giao tiếp $\\rightarrow$ gọi – đáp; giải thích thêm $\\rightarrow$ chêm xen.',
            ],
            examplePromptMd: 'Xác định thành phần biệt lập trong câu: *"Có lẽ, chiều nay TP.HCM sẽ có mưa rào."* ',
            exampleSolutionMd: '**Có lẽ** là thành phần **tình thái**, thể hiện độ tin cậy chưa chắc chắn cao của người nói về sự việc.',
            practiceItems: [
              {
                id: 'g8-van-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bộ phận in đậm trong câu *"Nguyễn Khuyến – **nhà thơ của làng cảnh Việt Nam** – để lại nhiều kiệt tác thơ Nôm."* là thành phần biệt lập loại nào?',
                hintMd: 'Đặt giữa hai dấu gạch ngang để giải thích bổ sung cho *Nguyễn Khuyến*.',
                solutionMd: 'Thành phần **chêm xen (phụ chú)**, dùng để bổ sung thông tin giới thiệu về nhà thơ Nguyễn Khuyến.',
              },
              {
                id: 'g8-van-c8-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu *"Thưa thầy, hình như bạn Nam hôm nay bị ốm ạ!"*, có bao nhiêu thành phần biệt lập?',
                hintMd: 'Gồm *Thưa thầy* (gọi – đáp) và *hình như* (tình thái).',
                expectedAnswer: '2',
                solutionMd: 'Có $2$ thành phần biệt lập: *Thưa thầy* (gọi – đáp) và *hình như* (tình thái).',
              },
            ],
          },
          {
            id: 'g8-van-c8-l2-d2',
            typeName: 'Dạng 2: Vận dụng thành phần chêm xen và tình thái trong bài viết phân tích văn học',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng thành phần chêm xen (trong dấu gạch ngang hoặc ngoặc đơn) để giới thiệu nhanh năm sáng tác, danh hiệu tác giả giúp câu văn gọn và giàu thông tin.',
              'Dùng thành phần tình thái (*chắc chắn, có lẽ*) để giọng văn bình luận mềm mại, khách quan hơn.',
            ],
            examplePromptMd: 'Viết 1 câu giới thiệu bài *Thu điếu* có sử dụng thành phần biệt lập chêm xen.',
            exampleSolutionMd: 'Bài thơ *Thu điếu* (một trong ba kiệt tác thơ thu của Nguyễn Khuyến) đã vẽ nên bức tranh mùa thu làng quê Bắc Bộ đẹp đến nao lòng.',
            practiceItems: [
              {
                id: 'g8-van-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết lại câu sau có bổ sung một **thành phần biệt lập tình thái** biểu thị độ chắc chắn cao: *"Tình đồng chí là điểm tựa giúp người lính vượt qua gian khổ."* ',
                hintMd: 'Thêm *Chắc chắn rằng / Chắc hẳn* ở đầu câu.',
                solutionMd: '*"**Chắc chắn**, tình đồng chí chính là điểm tựa tinh thần vững chắc giúp người lính vượt qua mọi gian khổ."*',
              },
              {
                id: 'g8-van-c8-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu sự khác nhau về dấu câu thường dùng giữa **thành phần chêm xen** và **trạng ngữ**.',
                hintMd: 'Chêm xen thường đặt giữa 2 dấu gạch ngang, 2 dấu phẩy hoặc trong ngoặc đơn và bổ sung trực tiếp cho 1 từ ngữ ngay trước nó.',
                solutionMd: 'Trạng ngữ bổ sung thời gian, nơi chốn, nguyên nhân cho cả câu (thường ở đầu câu); thành phần chêm xen giải thích, bổ sung ý kiến cho một từ ngữ cụ thể và thường đặt trong dấu ngoặc đơn hoặc giữa hai dấu gạch ngang.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thành phần Biệt lập',
          title: 'Dấu hiệu nhận diện nhanh nhất: Ngoặc đơn `(...)` hoặc cặp gạch ngang `– ... –` = 99% là Chêm xen!',
          standardTime: '1 phút',
          proTime: '3 giây',
          standardMd: 'Đọc câu dài bối rối không phân biệt được chêm xen với thành phần chính.',
          proMd: 'Thấy dấu ngoặc đơn/cặp gạch ngang $\\rightarrow$ kiểm tra ngay Chêm xen; thấy *có lẽ, hình như, chắc hẳn* $\\rightarrow$ Tình thái!',
          traps: [
            'Nhầm từ *chắc chắn* làm vị ngữ (*Ngôi nhà này rất chắc chắn*) với thành phần tình thái (*Chắc chắn hôm nay trời sẽ nắng*).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c8-l2-q1',
            questionMd: 'Từ in đậm trong câu *"**Hình như** mùa xuân đã về trên những cành mai."* là thành phần biệt lập nào?',
            options: ['Cảm thán', 'Gọi – đáp', 'Tình thái', 'Chêm xen'],
            correctIdx: 2,
            explainMd: '*Hình như* thể hiện cách nhìn nhận phỏng đoán, độ tin cậy chưa cao (thành phần tình thái).',
          },
        ],
      },
    ],
  },

  // ==================== HK2 · BÀI 9: HÔM NAY VÀ NGÀY MAI ====================
  {
    id: 'g8-van-c9',
    grade: 8,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 9,
    titleKntt: 'Bài 9: Hôm nay và ngày mai',
    titleCtst: 'Bài 9: Âm vang của lịch sử / Văn bản thông tin giải thích hiện tượng tự nhiên',
    ctstRef: 'Chủ điểm Văn bản thông tin · CTST Ngữ văn 8 Tập 2',
    lessons: [
      {
        id: 'g8-van-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản thông tin giải thích một hiện tượng tự nhiên',
        titleCtst: 'Văn bản thông tin giải thích hiện tượng tự nhiên',
        estimatedMinutes: 15,
        summaryBullets: [
          '**Văn bản thông tin giải thích hiện tượng tự nhiên** cung cấp tri thức khoa học về nguyên nhân, cơ chế hình thành và tác động của các hiện tượng (bão, cầu vồng, động đất, biến đổi khí hậu...).',
          'Bố cục đặc trưng: **Nhan đề & Sapo $\\rightarrow$ Giới thiệu hiện tượng $\\rightarrow$ Giải thích nguyên nhân/cơ chế theo trình tự lô-gic $\\rightarrow$ Kết luận/Khuyến nghị**.',
          'Kết hợp **phương tiện phi ngôn ngữ** (sơ đồ, biểu đồ, hình ảnh, số liệu) để thông tin trực quan, khách quan và chính xác.',
        ],
        formulas: [
          { label: 'Tiêu chuẩn Văn bản thông tin khoa học', latex: '$\\text{Khách quan + Chính xác (Số liệu/Thuật ngữ)} + \\text{Trực quan (Sơ đồ/Ảnh)}$', note: 'Không dùng hư cấu chủ quan như văn bản văn học' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c9-l1-d1',
            typeName: 'Dạng 1: Xác định thông tin cơ bản, cách trình bày và phương tiện phi ngôn ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nhan đề, đề mục in đậm (tiểu mục) và sapo để nắm ngay thông tin cốt lõi.',
              'Nhận diện cách triển khai thông tin: theo trình tự thời gian, nguyên nhân – kết quả, hay phân loại đối tượng.',
            ],
            examplePromptMd: 'Các đề mục in đậm và hình ảnh minh họa trong văn bản thông tin về hiện tượng biến đổi khí hậu có tác dụng gì?',
            exampleSolutionMd: 'Giúp người đọc nắm bắt nhanh cấu trúc nội dung, trực quan hóa dữ liệu khoa học khô khan và tăng tính thuyết phục khách quan.',
            practiceItems: [
              {
                id: 'g8-van-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nêu 2 đặc điểm ngôn ngữ đặc trưng của văn bản thông tin giải thích hiện tượng tự nhiên.',
                hintMd: 'Chú ý thuật ngữ khoa học, số liệu chính xác, văn phong khách quan.',
                solutionMd: '(1) Sử dụng chính xác thuật ngữ khoa học (khí quyển, bức xạ, mảng kiến tạo...) và số liệu cụ thể; (2) Giọng văn khách quan, rõ ràng, tránh cảm xúc chủ quan quá mức.',
              },
              {
                id: 'g8-van-c9-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cách trình bày thông tin phổ biến nhất khi giải thích hiện tượng **mưa axit** hoặc **hiệu ứng nhà kính** là trình tự nào?',
                hintMd: 'Từ nguyên nhân dẫn đến quá trình hình thành và hậu quả.',
                solutionMd: 'Trình bày theo **quan hệ nhân quả** (nguyên nhân $\\rightarrow$ cơ chế diễn ra $\\rightarrow$ hệ quả/giải pháp).',
              },
            ],
          },
          {
            id: 'g8-van-c9-l1-d2',
            typeName: 'Dạng 2: Tóm tắt thông tin bằng sơ đồ và đề xuất giải pháp thực tiễn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Lọc 3 từ khóa chính cho mỗi phần: Hiện tượng – Nguyên nhân – Tác động.',
              'Liên hệ vấn đề môi trường tại địa phương (ngập triều cường, nắng nóng, rác thải nhựa ở TP.HCM).',
            ],
            examplePromptMd: 'Từ kiến thức về biến đổi khí hậu, nêu 2 việc làm thiết thực học sinh có thể thực hiện ngay tại trường học.',
            exampleSolutionMd: '(1) Tắt đèn, quạt khi ra khỏi lớp để tiết kiệm điện; (2) Mang bình nước cá nhân, hạn chế chai nhựa dùng một lần và trồng thêm cây xanh.',
            practiceItems: [
              {
                id: 'g8-van-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lập sơ đồ chữ 3 bước giải thích ngắn gọn hiện tượng **mưa** trong tự nhiên.',
                hintMd: 'Bốc hơi $\\rightarrow$ Ngưng tụ thành mây $\\rightarrow$ Rơi xuống thành mưa.',
                solutionMd: 'Nước mặt bốc hơi nhờ nhiệt Mặt Trời $\\rightarrow$ Hơi nước lên cao gặp lạnh ngưng tụ thành mây $\\rightarrow$ Các giọt nước kết tụ đủ nặng rơi xuống tạo thành mưa.',
              },
              {
                id: 'g8-van-c9-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao khi viết văn bản thông tin giải thích hiện tượng tự nhiên, người viết cần ghi rõ **nguồn số liệu khoa học**?',
                hintMd: 'Đảm bảo độ tin cậy, tránh thông tin sai lệch hoặc tin giả.',
                solutionMd: 'Ghi nguồn khoa học uy tín (UNESCO, NASA, Bộ Tài nguyên và Môi trường...) giúp đảm bảo tính chính xác, kiểm chứng được, nâng cao uy tín bài viết và rèn tư duy tôn trọng bản quyền.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Văn bản Thông tin',
          title: 'Đọc quét "Nhan đề → Sapo → Đề mục in đậm → Chú thích ảnh" nắm 80% nội dung trong 30 giây!',
          standardTime: '5 phút',
          proTime: '30 giây',
          standardMd: 'Đọc từng chữ từ đầu đến cuối dễ bị ngợp bởi số liệu.',
          proMd: 'Đọc bộ khung cấu trúc trước rồi mới tra ngược chi tiết theo đúng câu hỏi của đề!',
          traps: [
            'Nhầm văn bản thông tin khoa học với văn bản nghị luận (văn bản thông tin chủ yếu **cung cấp tri thức khách quan**, nghị luận chủ yếu **thuyết phục quan điểm**).',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c9-l1-q1',
            questionMd: 'Yếu tố nào sau đây thuộc **phương tiện phi ngôn ngữ** trong văn bản thông tin?',
            options: ['Câu chủ đề', 'Biểu đồ, sơ đồ, hình ảnh minh họa', 'Thành phần biệt lập', 'Biện pháp ẩn dụ'],
            correctIdx: 1,
            explainMd: 'Biểu đồ, sơ đồ, bảng biểu, hình ảnh là các phương tiện phi ngôn ngữ trực quan hóa thông tin.',
          },
        ],
      },
      {
        id: 'g8-van-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Phân loại câu theo mục đích nói (Kể, Hỏi, Khiến, Cảm) & Viết thuyết minh',
        titleCtst: 'Câu kể, câu hỏi, câu khiến, câu cảm & Viết văn bản thuyết minh hiện tượng tự nhiên',
        estimatedMinutes: 15,
        summaryBullets: [
          '4 kiểu câu phân theo mục đích nói: **Câu kể** (trần thuật, kết thúc `.`), **Câu hỏi** (nghi vấn, `?`), **Câu khiến** (cầu khiến: *hãy, đừng, chớ*, `.` hoặc `!`), **Câu cảm** (cảm thán: *ôi, thay, quá, lắm*, `!`).',
          'Chú ý phân biệt **câu khẳng định** và **câu phủ định** (*không, chưa, chẳng, đâu có*).',
          'Bài **thuyết minh giải thích hiện tượng tự nhiên** phải có mở bài (nêu hiện tượng), thân bài (giải thích nguyên nhân + cơ chế + tác động), kết bài (tóm lược/liên hệ).',
        ],
        formulas: [
          { label: 'Nhận diện 4 kiểu câu', latex: '$\\text{Kể (.)} \\;|\\; \\text{Hỏi (?)} \\;|\\; \\text{Khiến (hãy/đừng/chớ)} \\;|\\; \\text{Cảm (ôi/quá/biết bao + !)}$', note: 'Văn bản thuyết minh ưu tiên dùng câu kể khách quan' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c9-l2-d1',
            typeName: 'Dạng 1: Phân loại câu kể, câu hỏi, câu khiến, câu cảm và câu phủ định',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm từ ngữ dấu hiệu đặc trưng (từ nghi vấn, từ cầu khiến, từ cảm thán, từ phủ định) và dấu kết câu.',
              'Xác định đúng mục đích giao tiếp chính của câu trong ngữ cảnh.',
            ],
            examplePromptMd: 'Xác định kiểu câu phân theo mục đích nói: *"Hãy chung tay bảo vệ rừng ngập mặn Cần Giờ!"* ',
            exampleSolutionMd: 'Đây là **câu khiến** (có từ cầu khiến *hãy*, kết thúc bằng dấu `!`, mục đích kêu gọi, đề nghị).',
            practiceItems: [
              {
                id: 'g8-van-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xác định kiểu câu phân theo mục đích nói của câu: *"Thiên nhiên Việt Nam tươi đẹp biết bao!"* ',
                hintMd: 'Có từ cảm thán *biết bao* và dấu chấm than `!`.',
                solutionMd: '**Câu cảm (câu cảm thán)**, dùng để bộc lộ trực tiếp cảm xúc tự hào, ngợi ca.',
              },
              {
                id: 'g8-van-c9-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong 4 câu sau, có bao nhiêu **câu khiến**? (1) Đừng xả rác bừa bãi! (2) Trời hôm nay nóng quá! (3) Em hãy mở cửa sổ ra nhé. (4) Mưa rơi rất to.',
                hintMd: 'Tìm các câu có *đừng, hãy*.',
                expectedAnswer: '2',
                solutionMd: 'Có $2$ câu khiến: (1) có từ *đừng* và (3) có từ *hãy*.',
              },
            ],
          },
          {
            id: 'g8-van-c9-l2-d2',
            typeName: 'Dạng 2: Lập dàn ý và viết đoạn thuyết minh giải thích một hiện tượng tự nhiên',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chọn hiện tượng gần gũi (cầu vồng, sấm sét, thủy triều, nhật thực).',
              'Dùng câu kể rõ ràng, ngắn gọn, kết hợp số liệu hoặc từ nối chỉ trình tự (*trước hết, tiếp theo, kết quả là*).',
            ],
            examplePromptMd: 'Viết 3–4 câu thuyết minh giải thích nguyên nhân hình thành **cầu vồng** sau cơn mưa.',
            exampleSolutionMd: 'Cầu vồng là hiện tượng quang học tuyệt đẹp thường xuất hiện sau cơn mưa rào khi có ánh nắng Mặt Trời. Khi tia sáng trắng chiếu qua hàng triệu giọt nước nhỏ li ti lơ lửng trong không khí, ánh sáng bị khúc xạ và tán sắc thành bảy dải màu rực rỡ từ đỏ đến tím.',
            practiceItems: [
              {
                id: 'g8-van-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chuyển câu khiến *"Không được chặt phá rừng đầu nguồn!"* thành một **câu kể** phù hợp với giọng văn thuyết minh khách quan.',
                hintMd: 'Trình bày dưới dạng thông tin khoa học về tác hại của việc chặt phá rừng.',
                solutionMd: '*"Việc chặt phá rừng đầu nguồn làm mất lớp thảm thực vật giữ nước, trực tiếp làm gia tăng nguy cơ lũ quét và sạt lở đất."*',
              },
              {
                id: 'g8-van-c9-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Lập dàn ý 3 phần ngắn gọn cho bài thuyết minh giải thích hiện tượng **sấm sét**.',
                hintMd: 'MB: giới thiệu hiện tượng; TB: nguyên nhân tích điện đám mây → phóng tia lửa điện (chớp) & sóng âm (sấm) → cách phòng tránh; KB: ý nghĩa hiểu biết khoa học.',
                solutionMd: 'MB: Giới thiệu hiện tượng sấm sét trong mưa giông. TB: (1) Cơ chế tích điện trái dấu trong đám mây giông; (2) Hiện tượng phóng điện tạo tia chớp và âm thanh sấm (ánh sáng nhanh hơn âm thanh nên thấy chớp trước); (3) Quy tắc an toàn phòng tránh sét đánh. KB: Khẳng định vai trò của kiến thức khoa học trong bảo vệ tính mạng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Kiểu câu',
          title: 'Đừng nhìn mỗi dấu chấm than `!` để kết luận Câu cảm: Câu khiến cũng kết thúc bằng `!`!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Thấy dấu `!` ở cuối *"Hãy đứng dậy!"* liền chọn ngay câu cảm.',
          proMd: 'Kiểm tra từ khóa: có *hãy/đừng/chớ/đi/nào* (yêu cầu hành động) $\\rightarrow$ **Câu khiến**; có *ôi/quá/lắm/biết bao* (bộc lộ cảm xúc) $\\rightarrow$ **Câu cảm**!',
          traps: [
            'Nhầm câu khiến có dấu `!` với câu cảm.',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c9-l2-q1',
            questionMd: 'Kiểu câu nào chiếm tỉ lệ lớn nhất trong văn bản thuyết minh giải thích hiện tượng tự nhiên?',
            options: ['Câu cảm', 'Câu kể (trần thuật)', 'Câu khiến', 'Câu hỏi tu từ'],
            correctIdx: 1,
            explainMd: 'Câu kể dùng để trình bày, giải thích tri thức một cách khách quan, chính xác.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 · BÀI 10: SÁCH – NGƯỜI BẠN ĐỒNG HÀNH ====================
  {
    id: 'g8-van-c10',
    grade: 8,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 10,
    titleKntt: 'Bài 10: Sách – Người bạn đồng hành',
    titleCtst: 'Bài 10: Cười mình, cười người / Đọc mở rộng & Giới thiệu sách',
    ctstRef: 'Dự án Đọc mở rộng & Tổng kết · CTST Ngữ văn 8 Tập 2',
    lessons: [
      {
        id: 'g8-van-c10-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc mở rộng, ghi chép nhật kí đọc sách và đánh giá cuốn sách',
        titleCtst: 'Kĩ năng đọc mở rộng & Ghi chép đánh giá sách',
        estimatedMinutes: 12,
        summaryBullets: [
          'Đọc sách có phương pháp gồm 3 chặng: **Trước khi đọc** (xem bìa, mục lục, đặt câu hỏi) $\\rightarrow$ **Trong khi đọc** (ghi chú chi tiết hay, câu nói tâm đắc) $\\rightarrow$ **Sau khi đọc** (tóm tắt, đánh giá, liên hệ bản thân).',
          'Biết lựa chọn sách phù hợp lứa tuổi, kết hợp đọc tác phẩm văn học (tiểu thuyết, truyện ngắn, thơ) với sách khoa học – kĩ năng.',
        ],
        formulas: [
          { label: 'Phiếu đọc sách 4 ô', latex: '$\\text{Thông tin sách} \\rightarrow \\text{Tóm tắt ngắn} \\rightarrow \\text{Trích dẫn đắt giá} \\rightarrow \\text{Bài học rút ra}$', note: 'Ghi nhớ lâu gấp 3 lần so với đọc lướt' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c10-l1-d1',
            typeName: 'Dạng 1: Tóm tắt nội dung và lập phiếu đọc sách khoa học',
            level: 'THONG_HIEU',
            methodSteps: [
              'Ghi đầy đủ thông tin thư mục: tên sách, tác giả, nhà xuất bản, năm xuất bản.',
              'Tóm tắt nội dung chính trong 3–5 câu, không tiết lộ hết kết cục gây mất hứng thú với người đọc mới.',
            ],
            examplePromptMd: 'Liệt kê 4 thông tin bắt buộc cần có trên phần đầu của một **Phiếu đọc sách** chuẩn.',
            exampleSolutionMd: '(1) Nhan đề cuốn sách; (2) Tên tác giả (và dịch giả nếu có); (3) Thể loại; (4) Nhà xuất bản / năm xuất bản.',
            practiceItems: [
              {
                id: 'g8-van-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Vì sao khi viết tóm tắt giới thiệu một cuốn truyện, ta không nên kể chi tiết toàn bộ đoạn kết bất ngờ?',
                hintMd: 'Giữ sự tò mò, hấp dẫn để người đọc tự khám phá cuốn sách.',
                solutionMd: 'Để giữ lại yếu tố hồi hộp, bất ngờ, khơi gợi trí tò mò khiến người đọc muốn tự mình mở sách ra thưởng thức trọn vẹn.',
              },
              {
                id: 'g8-van-c10-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nêu lợi ích của việc ghi lại các **trích dẫn tâm đắc** vào sổ tay đọc sách.',
                hintMd: 'Làm giàu vốn từ, tích lũy dẫn chứng cho bài văn nghị luận.',
                solutionMd: 'Giúp lưu giữ những tư tưởng sâu sắc, làm phong phú vốn từ diễn đạt và tạo kho bằng chứng chất lượng cho các bài viết nghị luận sau này.',
              },
            ],
          },
          {
            id: 'g8-van-c10-l1-d2',
            typeName: 'Dạng 2: Đánh giá giá trị cuốn sách & Xây dựng văn hóa đọc thời đại số',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đánh giá cân bằng trên 2 phương diện: giá trị nội dung (thông điệp) và hình thức trình bày/văn phong.',
              'Đề xuất giải pháp duy trì thói quen đọc sách $15\\text{–}20$ phút mỗi ngày.',
            ],
            examplePromptMd: 'Nêu 2 lí do nên duy trì thói quen đọc sách giấy song song với tìm kiếm thông tin trên Internet.',
            exampleSolutionMd: '(1) Sách giấy giúp rèn khả năng tập trung sâu, không bị xao nhãng bởi thông báo mạng; (2) Kiến thức trong sách đã được biên tập, thẩm định hệ thống và sâu sắc.',
            practiceItems: [
              {
                id: 'g8-van-c10-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Gợi ý 1 kế hoạch đọc sách khả thi trong 1 tháng cho học sinh lớp 8 bận rộn.',
                hintMd: 'Chia nhỏ 15 phút trước khi đi ngủ, mục tiêu 1 cuốn/tháng.',
                solutionMd: 'Chọn 1 cuốn sách yêu thích (~200 trang), đọc đều đặn $15$ phút ($7\\text{–}10$ trang) mỗi tối trước khi ngủ không dùng điện thoại, cuối tuần ghi nhanh 5 dòng cảm nhận vào sổ tay.',
              },
              {
                id: 'g8-van-c10-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Bình luận ngắn (3–4 câu) câu danh ngôn của M. Go-rơ-ki: *"Sách mở rộng trước mắt tôi những chân trời mới."* ',
                hintMd: 'Sách giúp vượt giới hạn không gian – thời gian, mở mang tri thức và tâm hồn.',
                solutionMd: 'Câu danh ngôn khẳng định sức mạnh kì diệu của việc đọc sách. Chỉ qua từng trang giấy, sách đưa con người du hành qua hàng nghìn năm lịch sử, khám phá mọi miền thế giới và thấu hiểu chiều sâu tâm hồn nhân loại, từ đó giúp ta trưởng thành và nhân ái hơn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đọc sách',
          title: 'Quy tắc 3–2–1 sau mỗi chương sách: 3 ý chính – 2 câu trích dẫn – 1 câu hỏi suy ngẫm!',
          standardTime: '30 phút',
          proTime: '5 phút',
          standardMd: 'Đọc xong cả quyển sách rồi gấp lại quên sạch sau 1 tuần.',
          proMd: 'Ghi nhanh 3–2–1 vào giấy nhớ dán ngay trong sách giúp biến kiến thức sách thành vốn riêng!',
          traps: [
            'Đọc quá nhiều nhưng không ghi chép và không liên hệ thực tiễn.',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c10-l1-q1',
            questionMd: 'Bước nào nên thực hiện **đầu tiên** khi cầm trên tay một cuốn sách mới?',
            options: [
              'Đọc ngay trang cuối cùng',
              'Quan sát bìa, lời giới thiệu và mục lục để định hình nội dung',
              'Chép toàn bộ sách vào vở',
              'Đánh giá cuốn sách hay hay dở ngay lập tức',
            ],
            correctIdx: 1,
            explainMd: 'Xem bìa, lời giới thiệu và mục lục giúp nắm bức tranh tổng thể trước khi đọc sâu.',
          },
        ],
      },
      {
        id: 'g8-van-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Viết bài văn giới thiệu một cuốn sách & Tổng kết kĩ năng Ngữ văn 8',
        titleCtst: 'Viết bài giới thiệu một cuốn sách & Ôn tập tổng hợp Ngữ văn 8',
        estimatedMinutes: 15,
        summaryBullets: [
          'Bài văn **giới thiệu một cuốn sách** gồm: **Mở bài** (giới thiệu sách & lí do chọn) $\\rightarrow$ **Thân bài** (thông tin chung, tóm tắt cốt lõi, điểm đặc sắc nội dung – nghệ thuật) $\\rightarrow$ **Kết bài** (khẳng định giá trị & lời khuyến đọc).',
          'Tổng kết 3 trục năng lực Ngữ văn 8 chuẩn bị lên lớp 9: **Đọc hiểu 4 loại văn bản** (Truyện, Thơ, Kịch, Nghị luận/Thông tin) + **Tiếng Việt ứng dụng** + **Viết bài nghị luận/phân tích chặt chẽ**.',
        ],
        formulas: [
          { label: 'Công thức giới thiệu sách hấp dẫn', latex: '$\\text{Giới thiệu (Ai viết? Về gì?)} + \\text{Điểm sáng nhất (Vì sao đáng đọc?)} + \\text{Lời mời đọc}$', note: 'Thể hiện trải nghiệm đọc chân thực của cá nhân' },
        ],
        problemTypes: [
          {
            id: 'g8-van-c10-l2-d1',
            typeName: 'Dạng 1: Lập dàn ý và viết đoạn giới thiệu một cuốn sách yêu thích',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chọn cuốn sách em thực sự đã đọc (VD: *Dế Mèn phiêu lưu kí*, *Tôi thấy hoa vàng trên cỏ xanh*, *Hoàng tử bé*...).',
              'Nêu ít nhất 2 lí do cụ thể thuyết phục bạn bè nên tìm đọc (nhân vật, thông điệp, văn phong).',
            ],
            examplePromptMd: 'Viết đoạn mở bài (3–4 câu) giới thiệu cuốn sách *Tôi thấy hoa vàng trên cỏ xanh* của nhà văn Nguyễn Nhật Ánh.',
            exampleSolutionMd: 'Nếu bạn đang tìm kiếm một tấm vé trở về miền kí ức tuổi thơ trong trẻo, cuốn truyện dài *Tôi thấy hoa vàng trên cỏ xanh* của nhà văn Nguyễn Nhật Ánh chắc chắn là người bạn đồng hành tuyệt vời. Tác phẩm mở ra khung cảnh làng quê nghèo bình dị với những rung động hồn nhiên, ngộ nghĩnh mà sâu lắng về tình anh em, tình bạn.',
            practiceItems: [
              {
                id: 'g8-van-c10-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài văn giới thiệu sách, phần nào giúp thuyết phục bạn đọc tìm mua/mượn sách nhiều nhất?',
                hintMd: 'Phần nêu điểm đặc sắc về nội dung, nghệ thuật và cảm nhận chân thành của người viết.',
                solutionMd: 'Phần **đánh giá điểm đặc sắc nhất** (thông điệp ý nghĩa, nhân vật/chi tiết ấn tượng, giọng văn cuốn hút) kết hợp cảm nhận chân thực của người giới thiệu.',
              },
              {
                id: 'g8-van-c10-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Viết 2–3 câu kết bài gửi **lời khuyến đọc** chân thành cho cuốn sách em yêu thích.',
                hintMd: 'Khẳng định giá trị đọng lại và mời gọi bạn bè tự trải nghiệm.',
                solutionMd: 'Gấp lại trang cuối cùng của *Hoàng tử bé*, ta nhận ra những điều quý giá nhất trên đời chỉ có thể nhìn thấy bằng trái tim. Hãy dành một buổi chiều cuối tuần lật mở cuốn sách nhỏ bé nhưng chứa đựng cả vũ trụ yêu thương này, chắc chắn bạn sẽ tìm thấy chính mình trong đó!',
              },
            ],
          },
          {
            id: 'g8-van-c10-l2-d2',
            typeName: 'Dạng 2: Tổng hợp kĩ năng Tiếng Việt và Viết học kì 2 (Chuẩn bị vào lớp 9)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Hệ thống hóa toàn bộ kiến thức Tiếng Việt 8: biệt ngữ xã hội, từ tượng hình/thanh, nghĩa tường minh/hàm ẩn, câu hỏi tu từ, trợ từ/thán từ, đảo ngữ, thành phần biệt lập, 4 kiểu câu.',
              'Luyện viết đoạn văn tích hợp yêu cầu Tiếng Việt (VD: viết đoạn cảm nghĩ có dùng 1 thành phần biệt lập và 1 phép đảo ngữ).',
            ],
            examplePromptMd: 'Viết 2 câu giới thiệu một cuốn sách có lồng ghép 1 **thành phần biệt lập chêm xen**.',
            exampleSolutionMd: '*Dế Mèn phiêu lưu kí* – kiệt tác văn học thiếu nhi của nhà văn Tô Hoài – đã nuôi dưỡng ước mơ khám phá thế giới của biết bao thế hệ học sinh Việt Nam.',
            practiceItems: [
              {
                id: 'g8-van-c10-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết 2 câu nói về vai trò của sách có sử dụng 1 **câu hỏi tu từ** và 1 **trợ từ**.',
                hintMd: 'Ví dụ dùng *chính* (trợ từ) và câu hỏi mở đầu bằng *Có người bạn nào...*.',
                solutionMd: 'Có người bạn nào kiên nhẫn sẻ chia tri thức và nâng đỡ tâm hồn ta suốt đời như những trang sách hay không? **Chính** sách đã chắp cánh cho những ước mơ đẹp nhất của tuổi trẻ bay cao.',
              },
              {
                id: 'g8-van-c10-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong đề thi học kì 2 Ngữ văn 8 theo GDPT 2018 (ngữ liệu ngoài SGK), học sinh cần làm gì ở phần **Đọc hiểu** để đạt trọn điểm?',
                hintMd: 'Đọc câu hỏi trước khi đọc văn bản; bám sát đặc trưng thể loại; trả lời đúng trọng tâm bằng gạch đầu dòng ngắn gọn.',
                solutionMd: '(1) Đọc kĩ hệ thống câu hỏi trước để định hướng tìm ý; (2) Nhận diện ngay thể loại văn bản (truyện, thơ, nghị luận hay thông tin) để áp dụng đúng kiến thức đặc trưng; (3) Trả lời ngắn gọn, đủ ý, tách ý rõ ràng và luôn liên hệ thực tiễn ở câu vận dụng cuối.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thi Ngữ văn 2018',
          title: 'Đề thi mới dùng ngữ liệu ngoài SGK: Học chắc "Kĩ năng thể loại + Tiếng Việt", KHÔNG học tủ văn mẫu!',
          standardTime: '90 phút',
          proTime: '75 phút',
          standardMd: 'Học thuộc lòng bài văn mẫu các tác phẩm cũ, gặp ngữ liệu lạ liền lúng túng.',
          proMd: 'Nắm vững khung đọc hiểu 4 thể loại và bảng công thức Tiếng Việt 8 $\\Rightarrow$ xử lí gọn mọi văn bản mới!',
          traps: [
            'Quên gạch chân và chú thích rõ đơn vị Tiếng Việt (thành phần biệt lập, trợ từ...) khi đề viết đoạn có yêu cầu tích hợp.',
          ],
        },
        quickChecks: [
          {
            id: 'g8-van-c10-l2-q1',
            questionMd: 'Mục tiêu quan trọng nhất của bài văn **giới thiệu một cuốn sách** là:',
            options: [
              'Kể lại chi tiết từng chương từ đầu đến cuối cuốn sách',
              'Cung cấp thông tin chính, làm nổi bật giá trị cuốn sách và truyền cảm hứng đọc cho người khác',
              'Chê bai toàn bộ những điểm chưa hoàn hảo của tác giả',
              'Chỉ ghi lại mục lục và số trang của cuốn sách',
            ],
            correctIdx: 1,
            explainMd: 'Bài giới thiệu sách cần khơi gợi sự hứng thú và thuyết phục người đọc tìm đến cuốn sách.',
          },
        ],
      },
    ],
  },
]
