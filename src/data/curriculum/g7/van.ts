import type { CurriculumChapter } from '@/types/curriculum'

export const G7_VAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 ====================
  {
    id: 'g7-van-c1',
    grade: 7,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Bài 1: Bầu trời tuổi thơ',
    titleCtst: 'Tiếng nói của vạn vật & Thế giới tuổi thơ',
    ctstRef: 'Bài 1 & 3 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu truyện (Bầy chim chìa vôi, Đi lấy mật) & Mở rộng trạng ngữ',
        titleCtst: 'Đặc trưng truyện ngắn & Mở rộng trạng ngữ bằng cụm từ',
        estimatedMinutes: 3,
        summaryBullets: [
          'Nhân vật trong truyện được khắc họa qua **ngoại hình, hành động, lời nói, ý nghĩ** và mối quan hệ với nhân vật khác; **đề tài** là phạm vi đời sống, **chủ đề** là vấn đề chính nhà văn gửi gắm.',
          '**Mở rộng trạng ngữ bằng cụm từ** (cụm danh từ, cụm động từ, cụm tính từ) giúp bổ sung thông tin cụ thể hơn về thời gian, nơi chốn, nguyên nhân, cách thức.',
          'Phân tích chi tiết tiêu biểu luôn gắn với câu hỏi: *Chi tiết ấy cho thấy phẩm chất / tâm trạng gì của nhân vật?*',
        ],
        formulas: [
          { label: 'Công thức phân tích nhân vật', latex: '$\\text{Chi tiết (hành động/lời nói)} \\to \\text{Tâm trạng} \\to \\text{Phẩm chất/Thông điệp}$', note: 'Tránh kể lại cốt truyện suông' },
          { label: 'Mở rộng trạng ngữ', latex: '$\\text{Trạng ngữ đơn (từ)} \\xrightarrow{\\text{+ định ngữ/bổ ngữ}} \\text{Cụm từ giàu hình ảnh}$', note: 'VD: Đêm qua → Trong đêm mưa tầm tã hôm qua,' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c1-l1-d1',
            typeName: 'Dạng 1: Nhận diện đề tài, ngôi kể & chi tiết khắc họa nhân vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định ngôi kể (ngôi thứ nhất xưng "tôi" hay ngôi thứ ba giấu mình) và nhân vật chính.',
              'Chỉ ra 2 chi tiết tiêu biểu (hành động, lời nói hoặc suy nghĩ) làm nổi bật tính cách nhân vật.',
            ],
            examplePromptMd: 'Trong truyện *Bầy chim chìa vôi* (Nguyễn Quang Thiều), chi tiết hai anh em Mên và Mon chèo đò trong đêm mưa bão ra bãi cát giữa sông để cứu tổ chim non thể hiện phẩm chất gì?',
            exampleSolutionMd:
              'Chi tiết hành động chèo đò giữa đêm mưa lớn thể hiện **tấm lòng nhân hậu, tình yêu thương loài vật tha thiết** và **sự dũng cảm, gắn bó** của hai đứa trẻ trước thiên nhiên.',
            practiceItems: [
              {
                id: 'g7-van-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đoạn trích *Đi lấy mật* (trích *Đất rừng phương Nam* — Đoàn Giỏi) được kể theo ngôi thứ mấy? (Nhập `1` hoặc `3`)',
                hintMd: 'Nhân vật An trực tiếp xưng "tôi" kể lại chuyến đi rừng cùng tía nuôi và thằng Cò.',
                expectedAnswer: '1',
                solutionMd: 'Truyện được kể theo ngôi thứ `1` (người kể chuyện xưng "tôi" là nhân vật An), giúp lời kể chân thật và giàu cảm xúc tuổi thơ.',
              },
              {
                id: 'g7-van-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu sự khác biệt trong cách lấy mật ong của người dân U Minh (qua lời má nuôi An) với những nơi khác, từ đó rút ra thông điệp về thiên nhiên.',
                hintMd: 'Người U Minh không phá tổ, không giết ong mà biết gác kèo, thuần hóa và giữ gìn nguồn mật lâu dài.',
                solutionMd: 'Người dân U Minh không dùng khói xông tận diệt tổ ong mà chọn cây, gác kèo đúng hướng nắng gió để đàn ong tự đến làm tổ — thể hiện lối sống **hài hòa, tôn trọng và bảo vệ thiên nhiên**.',
              },
            ],
          },
          {
            id: 'g7-van-c1-l1-d2',
            typeName: 'Dạng 2: Mở rộng trạng ngữ bằng cụm từ & phân tích tác dụng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định trạng ngữ gốc (thường đứng đầu câu, ngăn cách với nòng cốt câu bằng dấu phẩy).',
              'Mở rộng trạng ngữ thành cụm danh từ / cụm động từ / cụm tính từ mà không làm sai nghĩa câu gốc.',
            ],
            examplePromptMd: 'Mở rộng trạng ngữ trong câu: *"Sáng sớm, đàn chim cất cánh bay lên."* và nêu tác dụng.',
            exampleSolutionMd:
              'Câu mở rộng: *"Vào buổi sáng sớm tinh mơ khi mặt trời vừa ló rạng trên mặt sông, đàn chim cất cánh bay lên."* — Tác dụng: cụ thể hóa thời gian và gợi khung cảnh thiên nhiên sống động, tươi sáng hơn.',
            practiceItems: [
              {
                id: 'g7-van-c1-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xác định bộ phận trạng ngữ trong câu: *"Trong khu rừng U Minh bạt ngàn cây tràm, tiếng ong vo ve vang khắp không gian."* (Ghi phần trước dấu phẩy)',
                hintMd: 'Trạng ngữ chỉ nơi chốn mở đầu câu.',
                solutionMd: 'Trạng ngữ là: *"Trong khu rừng U Minh bạt ngàn cây tràm"* (cụm giới từ – danh từ chỉ địa điểm).',
              },
              {
                id: 'g7-van-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Mở rộng trạng ngữ *"Hôm nay"* trong câu *"Hôm nay, em rất vui."* thành một cụm từ giàu sắc thái.',
                hintMd: 'Thêm thời điểm cụ thể + lý do hoặc khung cảnh.',
                solutionMd: 'Gợi ý: *"Trong ngày khai giảng rộn rã tiếng trống trường hôm nay, em rất vui."* (Mở rộng bằng cụm danh từ xác định rõ dịp đặc biệt).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Văn 7',
          title: 'Kiểm tra trạng ngữ: thử lược bỏ, câu còn lại vẫn đủ Chủ – Vị!',
          standardTime: 'Hay nhầm trạng ngữ với chủ ngữ',
          proTime: '5 giây',
          standardMd: 'Thấy cụm từ đầu câu liền gọi là chủ ngữ.',
          proMd: 'Nếu có giới từ (*trong, trên, vào, bằng, vì...*) đứng đầu và ngăn bằng dấu phẩy → $99\\%$ là **trạng ngữ**!',
          traps: ['Nhầm lẫn trạng ngữ chỉ nơi chốn ("Trên mặt sông...") với chủ ngữ của câu.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c1-l1-q1',
            questionMd: 'Tác dụng chính của việc mở rộng trạng ngữ bằng cụm từ là:',
            options: ['Làm câu dài hơn một cách không cần thiết', 'Cung cấp thông tin cụ thể, chi tiết và giàu sức gợi hơn cho câu', 'Thay thế hoàn toàn chủ ngữ', 'Biến câu kể thành câu hỏi'],
            correctIdx: 1,
            explainMd: 'Mở rộng trạng ngữ giúp xác định rõ hơn thời gian, địa điểm, nguyên nhân, cách thức của sự việc.',
          },
        ],
      },
      {
        id: 'g7-van-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Tóm tắt văn bản theo những yêu cầu khác nhau về độ dài',
        titleCtst: 'Tóm tắt văn bản theo yêu cầu độ dài',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Tóm tắt văn bản** là dùng lời văn của mình trình bày ngắn gọn nội dung chính (sự việc tiêu biểu, nhân vật chính), trung thành tuyệt đối với văn bản gốc.',
          'Có 2 mức độ phổ biến: **tóm tắt ngắn** (3–5 câu, chỉ giữ khung sự việc cốt lõi) và **tóm tắt chi tiết hơn** (1–2 đoạn, giữ thêm bối cảnh và diễn biến tâm lí quan trọng).',
          'Tuyệt đối **không thêm ý kiến bình luận cá nhân** hay chi tiết hư cấu không có trong nguyên tác.',
        ],
        formulas: [
          { label: 'Khung 4 bước tóm tắt', latex: '$\\text{Nhân vật/Bối cảnh} \\to \\text{Sự việc khởi đầu} \\to \\text{Cao trào} \\to \\text{Kết thúc}$', note: 'Áp dụng được cho mọi truyện ngắn' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c1-l2-d1',
            typeName: 'Dạng 1: Lọc sự việc chính & loại bỏ chi tiết phụ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc lướt toàn văn bản, gạch chân 4–5 mốc sự việc theo trình tự thời gian.',
              'Loại bỏ các đoạn miêu tả rườm rà, đối thoại dài dòng để giữ đúng xương sống cốt truyện.',
            ],
            examplePromptMd: 'Liệt kê 4 sự việc cốt lõi để tóm tắt truyện *Bầy chim chìa vôi*.',
            exampleSolutionMd:
              '(1) Hai anh em Mên và Mon thao thức giữa đêm mưa lo tổ chim chìa vôi ngoài bãi sông bị ngập. (2) Hai em lén bố mẹ chèo đò ra bãi cát cứu chim. (3) Bình minh lên, bầy chim non kịp tung cánh bay lên khỏi dòng nước. (4) Hai anh em xúc động bật khóc vì vui sướng.',
            practiceItems: [
              {
                id: 'g7-van-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi tóm tắt văn bản tự sự, yếu tố nào sau đây KHÔNG nên đưa vào: nhân vật chính, sự việc cao trào, nhận xét bình phẩm của người tóm tắt?',
                hintMd: 'Tóm tắt phải khách quan, trung thành với văn bản gốc.',
                solutionMd: '**Không đưa nhận xét bình phẩm của người tóm tắt** vào bản tóm tắt (chỉ trình bày lại khách quan nội dung chính của văn bản gốc).',
              },
              {
                id: 'g7-van-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết bản tóm tắt ngắn (đúng 3 câu) cho đoạn trích *Đi lấy mật* (Đoàn Giỏi).',
                hintMd: 'Câu 1: ai đi đâu; Câu 2: diễn biến khám phá rừng U Minh và lấy mật; Câu 3: cảm xúc của An.',
                solutionMd: 'Gợi ý: An theo tía nuôi và thằng Cò vào rừng U Minh đi lấy mật ong. Trên đường đi, An được chiêm ngưỡng vẻ đẹp kì thú của thiên nhiên phương Nam và học cách gác kèo, lấy mật độc đáo của người dân bản địa. Chuyến đi để lại trong lòng cậu bé niềm say mê và tình yêu tha thiết với mảnh đất rừng phương Nam.',
              },
            ],
          },
          {
            id: 'g7-van-c1-l2-d2',
            typeName: 'Dạng 2: Điều chỉnh bản tóm tắt theo yêu cầu số câu / số chữ',
            level: 'NANG_CAO',
            methodSteps: [
              'Nếu cần rút gọn: gộp 2 sự việc gần nhau bằng câu ghép và bỏ từ láy miêu tả.',
              'Nếu cần mở rộng độ dài: bổ sung nguyên nhân, kết quả giữa các sự việc và 1–2 chi tiết tâm lí đắt giá.',
            ],
            examplePromptMd: 'Rút gọn đoạn tóm tắt 6 câu thành 2 câu súc tích cho một truyện cổ tích (*Thánh Gióng*).',
            exampleSolutionMd:
              'Gióng là cậu bé kì lạ lên ba tuổi vẫn chưa biết nói cười, nhưng khi nghe sứ giả rao tìm người cứu nước đã lớn nhanh như thổi, cưỡi ngựa sắt đánh tan giặc Ân. Giặc tan, Gióng bay về trời, để lại dấu tích thiêng liêng về sức mạnh và lòng yêu nước của dân tộc.',
            practiceItems: [
              {
                id: 'g7-van-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi đề yêu cầu tóm tắt một văn bản trong khoảng $80$ chữ nhưng bản nháp của em dài $140$ chữ, em nên xử lí thế nào?',
                hintMd: 'Rà soát lời thoại, tính từ miêu tả và gộp các câu có cùng chủ ngữ.',
                solutionMd: 'Lược bỏ lời thoại trực tiếp chuyển sang lời kể gián tiếp ngắn gọn, bỏ chi tiết miêu tả phụ và gộp các sự việc nhỏ thành 1 câu khái quát.',
              },
              {
                id: 'g7-van-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'So sánh mục đích của bản tóm tắt cực ngắn (1–2 câu) với bản tóm tắt chi tiết (1 đoạn văn).',
                hintMd: 'Bản cực ngắn dùng giới thiệu nhanh (như bìa sách); bản chi tiết giúp nắm trọn mạch diễn biến để ôn tập/phân tích.',
                solutionMd: 'Bản tóm tắt cực ngắn chỉ nêu đề tài và cốt lõi để giới thiệu nhanh; bản tóm tắt chi tiết giữ đủ hệ thống sự việc theo trình tự, giúp người đọc nắm rõ diễn biến nội dung mà không cần đọc toàn văn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Tóm tắt 7',
          title: 'Quy tắc `5W` rút gọn: Ai – Ở đâu – Gặp chuyện gì – Làm gì – Kết quả ra sao?',
          standardTime: 'Lan man dài dòng',
          proTime: 'Đủ ý trong 3 phút',
          standardMd: 'Chép lại nguyên xi từng đoạn ngắn của văn bản gốc.',
          proMd: 'Trả lời đúng 5 câu hỏi khung rồi nối lại bằng từ nối thời gian (*Ban đầu..., Sau đó..., Cuối cùng...*) là đạt điểm tuyệt đối!',
          traps: ['Chép lại nguyên văn lời thoại nhân vật làm bản tóm tắt dài lê thê.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c1-l2-q1',
            questionMd: 'Yêu cầu quan trọng nhất của một văn bản tóm tắt là:',
            options: ['Có nhiều biện pháp tu từ hoa mĩ', 'Trung thành với nội dung chính của văn bản gốc và đáp ứng yêu cầu độ dài', 'Thêm nhiều lời bình cá nhân', 'Thay đổi kết thúc cho hấp dẫn hơn'],
            correctIdx: 1,
            explainMd: 'Tóm tắt phải ngắn gọn, đúng độ dài và trung thành với văn bản gốc.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c2',
    grade: 7,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Bài 2: Khúc nhạc tâm hồn',
    titleCtst: 'Bài học cuộc sống & Quà tặng của thiên nhiên (Thơ 4–5 chữ)',
    ctstRef: 'Bài 1 & 4 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu thơ bốn chữ, năm chữ & Biện pháp tu từ (Nói giảm nói tránh, Điệp ngữ)',
        titleCtst: 'Thơ 4 chữ, 5 chữ & Biện pháp tu từ',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Thơ bốn chữ** thường ngắt nhịp `2/2`, **thơ năm chữ** thường ngắt nhịp `3/2` hoặc `2/3`; vần gồm **vần chân** (cuối dòng) và **vần lưng** (giữa dòng), chia thành vần liền và vần cách.',
          '**Nói giảm nói tránh**: diễn đạt tế nhị, uyển chuyển để tránh gây cảm giác đau buồn, ghê sợ hoặc thô tục (VD: *"Anh không về nữa"* trong *Đồng dao mùa xuân*).',
          '**Điệp ngữ**: lặp lại từ ngữ hoặc cả câu để nhấn mạnh ý, tạo nhịp điệu âm nhạc sâu lắng.',
        ],
        formulas: [
          { label: 'Phân tích biện pháp tu từ', latex: '$\\text{Gọi tên BPTT} + \\text{Chỉ rõ từ ngữ} + \\text{Tác dụng nghệ thuật & nội dung}$', note: 'Đủ 3 vế mới ăn trọn 1.0 điểm!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c2-l1-d1',
            typeName: 'Dạng 1: Xác định thể thơ, vần, nhịp & mạch cảm xúc thơ 4–5 chữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số tiếng mỗi dòng để chốt thể thơ 4 chữ hay 5 chữ.',
              'Đọc ngắt hơi tự nhiên để ghi nhịp (`2/2`, `2/3`, `3/2`) và tìm cặp tiếng hiệp vần cuối dòng.',
            ],
            examplePromptMd: 'Xác định thể thơ và cách ngắt nhịp chủ yếu của khổ thơ *Đồng dao mùa xuân* (Nguyễn Khoa Điềm): *"Có một người lính / Đi vào núi xanh / Những năm máu lửa."*',
            exampleSolutionMd:
              'Thể thơ **4 chữ**, ngắt nhịp chủ yếu `2/2` (gợi âm điệu đồng dao trong trẻo, trang nghiêm nhưng gần gũi).',
            practiceItems: [
              {
                id: 'g7-van-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bài thơ *Gặp lá cơm nếp* (Thanh Thảo) được sáng tác theo thể thơ mấy chữ? (Nhập một số)',
                hintMd: 'Đếm số tiếng trong câu: *"Xa nhà đã mấy năm / Thèm bát xôi mùa gặt"*.',
                expectedAnswer: '5',
                solutionMd: 'Mỗi dòng có 5 tiếng → thể thơ **5 chữ**.',
              },
              {
                id: 'g7-van-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hình ảnh *"Mùi vị quê hương / Mẹ già và đất nước"* trong *Gặp lá cơm nếp* gửi gắm tình cảm gì của người lính?',
                hintMd: 'Tình yêu gia đình hòa quyện với tình yêu Tổ quốc.',
                solutionMd: 'Từ mùi hương lá cơm nếp bình dị nơi rừng Trường Sơn, người lính nhớ thương mẹ già và nhận ra **tình mẫu tử thiêng liêng gắn bó chặt chẽ với tình yêu quê hương, đất nước**.',
              },
            ],
          },
          {
            id: 'g7-van-c2-l1-d2',
            typeName: 'Dạng 2: Nhận diện & phân tích tác dụng Nói giảm nói tránh, Điệp ngữ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gọi tên đúng biện pháp tu từ và trích chính xác từ ngữ mang biện pháp đó.',
              'Nêu 2 tầng tác dụng: tạo nhịp điệu/sắc thái biểu đạt (nghệ thuật) + làm nổi bật tình cảm/nội dung gì.',
            ],
            examplePromptMd: 'Phân tích tác dụng của biện pháp nói giảm nói tránh trong câu thơ: *"Anh không về nữa / Anh vẫn một mình / Trường Sơn núi cũ"* (*Đồng dao mùa xuân*).',
            exampleSolutionMd:
              'Cụm từ *"Anh không về nữa"* sử dụng biện pháp **nói giảm nói tránh** thay cho sự hi sinh của người lính. Tác dụng: làm dịu nỗi đau mất mát, đồng thời thể hiện sự trân trọng, bất tử hóa hình ảnh người chiến sĩ mãi tuổi đôi mươi nơi Trường Sơn.',
            practiceItems: [
              {
                id: 'g7-van-c2-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xác định biện pháp tu từ nổi bật trong hai câu: *"Anh ngồi lặng lẽ / Dưới cội mai vàng"* lặp lại từ *"Anh"* đầu nhiều dòng thơ.',
                hintMd: 'Lặp từ có chủ ý để nhấn mạnh hình tượng người lính.',
                solutionMd: 'Biện pháp **điệp ngữ** (điệp từ *"Anh"*), giúp nhấn mạnh hình tượng người lính trẻ trung, hiên ngang và tạo âm hưởng lắng đọng, xúc động.',
              },
              {
                id: 'g7-van-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết lại câu *"Ông nội em đã chết cách đây hai năm."* bằng biện pháp nói giảm nói tránh cho trang trọng, giàu tình cảm.',
                hintMd: 'Thay từ *"chết"* bằng *"đi xa"*, *"qua đời"*, *"về với tổ tiên"*.',
                solutionMd: 'Gợi ý: *"Ông nội em đã qua đời (hoặc: đã về với tổ tiên) cách đây hai năm."* — Cách nói giảm bớt sự đau buồn, thể hiện lòng kính trọng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thơ 7',
          title: 'Phân tích biện pháp tu từ không bao giờ thiếu ý nhờ "2 nhánh tác dụng"',
          standardTime: 'Hay bị trừ nửa điểm',
          proTime: 'Trọn điểm 100%',
          standardMd: 'Chỉ viết "nhấn mạnh nội dung câu thơ" chung chung.',
          proMd: 'Luôn viết đủ 2 câu: **(1) Về nghệ thuật**: tạo nhịp điệu / gợi hình gợi cảm / giảm nỗi đau; **(2) Về nội dung**: làm nổi bật cụ thể tình cảm gì của tác giả!',
          traps: ['Chỉ gọi tên biện pháp tu từ mà quên trích dẫn từ ngữ minh họa trong văn bản.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c2-l1-q1',
            questionMd: 'Câu nào sau đây sử dụng biện pháp nói giảm nói tránh?',
            options: ['Bác đã đi rồi sao, Bác ơi!', 'Mặt trời xuống biển như hòn lửa.', 'Tre giữ làng, giữ nước, giữ mái nhà tranh.', 'Cười nghiêng ngả cả đất trời.'],
            correctIdx: 0,
            explainMd: 'Từ *"đi"* dùng để nói giảm nói tránh về sự ra đi của Bác Hồ.',
          },
        ],
      },
      {
        id: 'g7-van-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Tập làm thơ 4–5 chữ & Đoạn văn ghi lại cảm xúc về bài thơ',
        titleCtst: 'Làm thơ 4–5 chữ & Viết đoạn văn ghi lại cảm xúc về bài thơ',
        estimatedMinutes: 3,
        summaryBullets: [
          'Làm thơ 4–5 chữ cần giữ đúng **số tiếng**, **gieo vần cuối dòng** (vần liền hoặc vần cách) và có hình ảnh gợi cảm.',
          '**Đoạn văn ghi lại cảm xúc** dùng ngôi thứ nhất (*em/tôi*), cấu trúc 3 phần rõ ràng trong **1 đoạn văn duy nhất** (không xuống dòng tùy tiện): Mở đoạn – Thân đoạn – Kết đoạn.',
          'Thân đoạn phải kết hợp trích dẫn **từ ngữ/hình ảnh thơ đặc sắc** với **cảm xúc chân thật** của bản thân.',
        ],
        formulas: [
          { label: 'Bố cục đoạn văn cảm xúc', latex: '$\\text{Mở đoạn (tên bài, tác giả, ấn tượng)} \\to \\text{Thân đoạn (nội dung + nghệ thuật)} \\to \\text{Kết đoạn (bài học/dư âm)}$', note: 'Lùi đầu dòng 1 lần duy nhất!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c2-l2-d1',
            typeName: 'Dạng 1: Gieo vần & hoàn chỉnh khổ thơ 4–5 chữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định vần ở dòng trên (vần bằng hay trắc) và chủ đề khổ thơ.',
              'Điền dòng thơ đúng số tiếng và bắt vần tự nhiên.',
            ],
            examplePromptMd: 'Điền 1 dòng thơ 4 chữ vào chỗ trống để hoàn thành khổ thơ vần cách (dòng 2 hiệp vần dòng 4): *"Nắng vàng rực rỡ / Nở rộ phượng hồng / Ve kêu rộn rã / ..."*',
            exampleSolutionMd:
              'Gợi ý: *"Gọi hè mênh mông."* (4 tiếng, chữ *"mông"* hiệp vần bằng `ông` với *"hồng"*).',
            practiceItems: [
              {
                id: 'g7-van-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chọn tiếng phù hợp điền vào chỗ trống trong 2 câu thơ 5 chữ sau để hiệp vần: *"Mẹ ngồi bên bếp lửa / Khói bay vương mái ..."* (`nhà` hay `tranh`?)',
                hintMd: 'Xét sự hài hòa âm thanh và ý nghĩa ấm áp gia đình (hoặc vần cách với câu 4).',
                solutionMd: 'Điền *"nhà"* (hoặc *"tranh"* tùy vần câu 4), nhưng *"mái nhà"* mở ra vần mở `a` dễ gieo vần với *"cha", "xa", "qua"* ở dòng tiếp theo.',
              },
              {
                id: 'g7-van-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tự sáng tác 1 khổ thơ 4 chữ (4 dòng) về chủ đề mùa thu hoặc mái trường có ít nhất 1 cặp vần chân.',
                hintMd: 'Mỗi dòng đúng 4 tiếng, gieo vần cuối dòng 2 và dòng 4.',
                solutionMd: 'Gợi ý: *"Thu về nhẹ bước / Lá đổ sân trường / Tiếng cười rộn rã / Đầy ắp yêu thương."* (vần chân `ương`: trường – thương).',
              },
            ],
          },
          {
            id: 'g7-van-c2-l2-d2',
            typeName: 'Dạng 2: Viết đoạn văn ghi lại cảm xúc sau khi đọc một bài thơ 4–5 chữ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Câu chủ đề giới thiệu bài thơ, tác giả và cảm xúc bao trùm.',
              'Phân tích 2–3 hình ảnh thơ đắt giá + 1 biện pháp nghệ thuật rồi chốt lại ý nghĩa với bản thân.',
            ],
            examplePromptMd: 'Viết câu mở đoạn và câu kết đoạn cho đoạn văn ghi lại cảm xúc về bài thơ *Gặp lá cơm nếp* (Thanh Thảo).',
            exampleSolutionMd:
              '• Mở đoạn: *Đọc bài thơ năm chữ "Gặp lá cơm nếp" của nhà thơ Thanh Thảo, lòng em trào dâng niềm xúc động sâu sắc trước tình mẫu tử hòa quyện cùng tình yêu Tổ quốc.*\n• Kết đoạn: *Khép lại trang thơ, hương xôi nếp bình dị ấy nhắc nhở em luôn biết trân quý gia đình và sống xứng đáng với những hi sinh thầm lặng của cha anh.*',
            practiceItems: [
              {
                id: 'g7-van-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết 3 câu thân đoạn nêu cảm xúc của em về hình ảnh *"mùi xôi mùa gặt"* trong *Gặp lá cơm nếp*.',
                hintMd: 'Trích hình ảnh thơ → liên hệ bàn tay tần tảo của mẹ → nêu cảm xúc của em.',
                solutionMd: 'Gợi ý: Chỉ từ một chiếc lá cơm nếp tình cờ bên đường hành quân, kí ức về *"bát xôi mùa gặt"* nóng hổi nơi quê nhà bỗng ùa về trong tâm trí người lính. Hình ảnh giản dị ấy gợi lên dáng mẹ tảo tần bên bếp lửa, khiến người đọc thấm thía nỗi nhớ nhà da diết mà ấm áp. Qua đó, em càng hiểu thêm tình yêu nước luôn bắt nguồn từ những điều thân thuộc nhất.',
              },
              {
                id: 'g7-van-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chỉ ra lỗi hình thức phổ biến nhất khiến học sinh bị trừ $0{,}5$ điểm khi viết *đoạn văn* ghi lại cảm xúc.',
                hintMd: 'Phân biệt **đoạn văn** với **bài văn**.',
                solutionMd: 'Lỗi phổ biến nhất là **tách xuống dòng thành 3 đoạn (Mở – Thân – Kết như bài văn)** hoặc quên xưng ngôi thứ nhất bộc lộ cảm xúc cá nhân.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Viết đoạn 7',
          title: 'Đoạn văn = 1 khối liền mạch, tuyệt đối KHÔNG xuống dòng giữa chừng!',
          standardTime: 'Mất điểm hình thức',
          proTime: 'Đạt tối đa 0.5đ hình thức',
          standardMd: 'Tách Mở đoạn – Thân đoạn – Kết đoạn thành 3 đoạn riêng.',
          proMd: 'Lùi đầu dòng **1 lần duy nhất** ở câu đầu, kết thúc bằng dấu chấm ở câu cuối; dài khoảng 8–12 câu là đẹp nhất!',
          traps: ['Diễn xuôi lại toàn bộ bài thơ mà thiếu từ ngữ biểu đạt cảm xúc (*xúc động, bồi hồi, tự hào, thấm thía...*).'],
        },
        quickChecks: [
          {
            id: 'g7-van-c2-l2-q1',
            questionMd: 'Khi viết đoạn văn ghi lại cảm xúc về một bài thơ, người viết nên sử dụng ngôi nào?',
            options: ['Ngôi thứ nhất (em/tôi)', 'Ngôi thứ hai', 'Chỉ dùng ngôi thứ ba', 'Không cần người viết xuất hiện'],
            correctIdx: 0,
            explainMd: 'Ngôi thứ nhất giúp trực tiếp bộc lộ cảm xúc chân thành của người đọc.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c3',
    grade: 7,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 3,
    titleKntt: 'Bài 3: Cội nguồn yêu thương',
    titleCtst: 'Những góc nhìn cuộc sống & Tình yêu thương',
    ctstRef: 'Bài 3 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu truyện (Vừa nhắm mắt vừa mở cửa sổ, Người thầy đầu tiên) & Số từ, Phó từ',
        titleCtst: 'Phân tích nhân vật truyện & Số từ, Phó từ',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Số từ**: chỉ số lượng (đứng trước danh từ: *ba bông hoa, một khu vườn*) hoặc chỉ thứ tự (đứng sau danh từ: *lớp bảy, người thầy đầu tiên*).',
          '**Phó từ**: chuyên đi kèm động từ, tính từ (hoặc danh từ chỉ thời gian/mức độ) để bổ sung ý nghĩa thời gian (*đã, đang, sẽ*), mức độ (*rất, quá, lắm*), phủ định (*không, chưa, chẳng*), cầu khiến (*hãy, đừng, chớ*).',
          'Trong *Người thầy đầu tiên* (Ai-ma-tốp), hình tượng thầy Đuy-sen hiện lên qua lời kể đan xen giàu xúc động về lòng tận tụy, yêu thương học trò nghèo.',
        ],
        formulas: [
          { label: 'Phân biệt Số từ', latex: '$\\text{Số từ + Danh từ (số lượng)} \\quad|\\quad \\text{Danh từ + Số từ (thứ tự)}$', note: 'VD: hai bạn (SL) ≠ bạn thứ hai (TT)' },
          { label: 'Nhận diện Phó từ', latex: '$\\text{Phó từ} + \\text{Động từ / Tính từ}$', note: 'đã, đang, sẽ, vẫn, cứ, rất, lắm, không, chưa, hãy...' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c3-l1-d1',
            typeName: 'Dạng 1: Nhận diện & phân loại Số từ, Phó từ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm từ chỉ số lượng / thứ tự đứng cạnh danh từ → chốt **Số từ** (phân biệt với danh từ chỉ đơn vị như *đôi, cặp, chục*).',
              'Tìm từ phụ đi kèm động từ/tính từ → chốt **Phó từ** và nêu ý nghĩa bổ sung (thời gian, mức độ, phủ định...).',
            ],
            examplePromptMd: 'Tìm số từ và phó từ trong câu: *"Bố tôi đã trồng hai cây ổi rất sai quả ở góc vườn."*',
            exampleSolutionMd:
              '• Số từ: *"hai"* (chỉ số lượng).\n• Phó từ: *"đã"* (bổ sung ý nghĩa thời gian quá khứ cho động từ *"trồng"*); *"rất"* (bổ sung ý nghĩa mức độ cho tính từ *"sai"*).',
            practiceItems: [
              {
                id: 'g7-van-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đếm số lượng phó từ trong câu: *"Thầy Đuy-sen vẫn đang cõng các em nhỏ qua dòng suối rất lạnh."* (Nhập 1 chữ số)',
                hintMd: 'Gồm: *"vẫn"*, *"đang"*, *"rất"*.',
                expectedAnswer: '3',
                solutionMd: 'Có `3` phó từ: *"vẫn"* (tiếp diễn), *"đang"* (thời gian hiện tại), *"rất"* (mức độ).',
              },
              {
                id: 'g7-van-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong cụm từ *"bàn ba"* và *"ba cái bàn"*, từ *"ba"* nào là số từ chỉ thứ tự?',
                hintMd: 'Số từ chỉ thứ tự đứng SAU danh từ.',
                solutionMd: 'Trong *"bàn ba"*, từ *"ba"* đứng sau danh từ nên là **số từ chỉ thứ tự**; còn trong *"ba cái bàn"*, *"ba"* là số từ chỉ số lượng.',
              },
            ],
          },
          {
            id: 'g7-van-c3-l1-d2',
            typeName: 'Dạng 2: Phân tích chi tiết nghệ thuật & ý nghĩa nhan đề',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giải thích nghĩa đen (hành động thực tế trong truyện) của nhan đề/hình ảnh.',
              'Mở rộng nghĩa bóng (thông điệp về cách cảm nhận cuộc sống và tình yêu thương).',
            ],
            examplePromptMd: 'Giải thích ý nghĩa nhan đề *Vừa nhắm mắt vừa mở cửa sổ* (Nguyễn Ngọc Thuần).',
            exampleSolutionMd:
              '• Nghĩa đen: Trò chơi bố dạy cậu bé nhắm mắt đoán tên loài hoa, cảm nhận khu vườn bằng khứu giác, thính giác, xúc giác.\n• Nghĩa bóng: Mở rộng tâm hồn để lắng nghe, trân trọng vẻ đẹp tinh tế của thiên nhiên và tình yêu thương gia đình quanh ta.',
            practiceItems: [
              {
                id: 'g7-van-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao khi nói *"món quà nào cũng đẹp"*, nhân vật người bố trong *Vừa nhắm mắt vừa mở cửa sổ* muốn dạy con điều gì?',
                hintMd: 'Giá trị món quà không nằm ở vật chất đắt rẻ mà ở tấm lòng người tặng.',
                solutionMd: 'Người bố muốn dạy con biết trân trọng **tấm lòng và tình cảm** gửi gắm trong mỗi món quà; cách ta nhận quà cũng thể hiện nhân cách và lòng biết ơn.',
              },
              {
                id: 'g7-van-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Chi tiết thầy Đuy-sen tự tay đắp những ụ đất đá giữa suối lạnh và cõng từng em nhỏ qua suối trong *Người thầy đầu tiên* khắc họa vẻ đẹp nào của người thầy?',
                hintMd: 'Tình thương vô bờ bến, sự hi sinh thầm lặng và khát vọng gieo con chữ cho trẻ em nghèo.',
                solutionMd: 'Hành động ấy khắc họa vẻ đẹp **nhân hậu, tận tụy, giàu đức hi sinh** của thầy Đuy-sen — người không chỉ dạy chữ mà còn sưởi ấm, nâng đỡ ước mơ cho những đứa trẻ mồ côi, nghèo khổ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Tiếng Việt 7',
          title: 'Đừng nhầm *"một đôi, một chục, một tá"* là Số từ!',
          standardTime: 'Hay chọn sai trắc nghiệm',
          proTime: '5 giây',
          standardMd: 'Thấy chỉ số lượng liền xếp *"đôi, chục, cặp"* vào số từ.',
          proMd: '*"Đôi, cặp, chục, tá"* là **danh từ chỉ đơn vị** (vì đứng trước chúng vẫn thêm được số từ: *hai đôi, ba chục*)!',
          traps: ['Nhầm danh từ chỉ đơn vị (*đôi, chục*) hoặc lượng từ (*những, các, mọi*) là số từ.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c3-l1-q1',
            questionMd: 'Từ nào dưới đây là phó từ chỉ mức độ?',
            options: ['Đã', 'Đang', 'Vô cùng', 'Hãy'],
            correctIdx: 2,
            explainMd: '*"Vô cùng"* (cùng với *rất, quá, lắm*) bổ sung ý nghĩa mức độ cho tính từ/động từ.',
          },
        ],
      },
      {
        id: 'g7-van-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Bài văn phân tích đặc điểm nhân vật trong một tác phẩm văn học',
        titleCtst: 'Viết bài văn phân tích đặc điểm nhân vật',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Bố cục 3 phần**: Mở bài (giới thiệu tác phẩm, nhân vật, ấn tượng chung) → Thân bài (lần lượt phân tích 2–3 đặc điểm nổi bật kèm dẫn chứng từ truyện + đánh giá nghệ thuật xây dựng nhân vật) → Kết bài (khẳng định giá trị nhân vật & cảm nghĩ).',
          'Mỗi luận điểm thân bài tập trung vào **1 phẩm chất rõ ràng** (VD: thầy Đuy-sen giàu lòng yêu thương; thầy có ý chí kiên trì vượt khó).',
          'Không kể lể lại toàn bộ cốt truyện — chỉ trích chọn lọc chi tiết đắt giá để phân tích.',
        ],
        formulas: [
          { label: 'Cấu trúc 1 đoạn thân bài', latex: '$\\text{Câu luận điểm (phẩm chất)} \\to \\text{Dẫn chứng (chi tiết)} \\to \\text{Phân tích ý nghĩa} \\to \\text{Chốt lại}$', note: 'Thân bài gồm 2–3 đoạn luận điểm + 1 đoạn nghệ thuật' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c3-l2-d1',
            typeName: 'Dạng 1: Xây dựng hệ thống luận điểm phân tích nhân vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đặt câu hỏi: Nhân vật có những nét tính cách/phẩm chất tiêu biểu nào?',
              'Gắn mỗi phẩm chất với 1–2 chi tiết cụ thể trong truyện để tránh nói suông.',
            ],
            examplePromptMd: 'Lập 2 luận điểm chính phân tích nhân vật thầy Đuy-sen trong *Người thầy đầu tiên*.',
            exampleSolutionMd:
              '• Luận điểm 1: Thầy Đuy-sen là người giàu lòng yêu thương, ân cần che chở học trò (chi tiết thầy cõng trò qua suối băng giá, khích lệ An-tư-nai).\n• Luận điểm 2: Thầy có ý chí bền bỉ, tận tâm với sự nghiệp gieo chữ (tự sửa chuồng ngựa cũ thành trường học, vượt qua sự chế giễu của người làng).',
            practiceItems: [
              {
                id: 'g7-van-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nêu 2 phẩm chất nổi bật của nhân vật người bố trong truyện *Vừa nhắm mắt vừa mở cửa sổ*.',
                hintMd: 'Gắn với tình yêu thiên nhiên và cách giáo dục con đầy tinh tế.',
                solutionMd: '(1) Yêu thiên nhiên sâu sắc, nâng niu từng nhành hoa khu vườn. (2) Là người cha giàu tình yêu thương và có phương pháp dạy con tinh tế, sâu sắc.',
              },
              {
                id: 'g7-van-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Ngoài các đoạn phân tích phẩm chất, phần Thân bài của bài văn phân tích nhân vật cần thêm 1 đoạn ngắn nhận xét về yếu tố nào để đạt điểm $8.5+$?',
                hintMd: 'Cách nhà văn khắc họa nhân vật (ngôi kể, chi tiết hành động, ngôn ngữ đối thoại...).',
                solutionMd: 'Cần có 1 đoạn đánh giá về **nghệ thuật xây dựng nhân vật** (ngôi kể linh hoạt, miêu tả tâm lí tinh tế, ngôn ngữ giàu hình ảnh, đặt nhân vật vào tình huống thử thách).',
              },
            ],
          },
          {
            id: 'g7-van-c3-l2-d2',
            typeName: 'Dạng 2: Viết đoạn phân tích nhân vật kết hợp lí lẽ & dẫn chứng',
            level: 'NANG_CAO',
            methodSteps: [
              'Mở đầu bằng câu luận điểm ngắn gọn, sắc nét.',
              'Lồng ghép chi tiết trong dấu ngoặc kép rồi phân tích cảm xúc, tránh sa đà kể chuyện.',
            ],
            examplePromptMd: 'Viết 1 đoạn (4–5 câu) phân tích lòng nhân hậu của hai anh em Mên và Mon trong *Bầy chim chìa vôi*.',
            exampleSolutionMd:
              'Vẻ đẹp đáng quý nhất ở hai anh em Mên và Mon là tấm lòng nhân hậu, biết rung động trước sinh mệnh bé nhỏ của thiên nhiên. Giữa đêm mưa bão dữ dội, thay vì chìm vào giấc ngủ yên bình, hai em lại thao thức lo cho tổ chim chìa vôi ngoài bãi cát giữa sông. Bất chấp nguy hiểm, hai anh em quyết định đẩy đò ra dòng nước xiết để cứu bầy chim non. Hành động dũng cảm ấy chứng tỏ tình yêu thương loài vật thuần khiết đã trở thành sức mạnh lớn lao trong tâm hồn tuổi thơ.',
            practiceItems: [
              {
                id: 'g7-van-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết phần Mở bài (3–4 câu) cho bài văn phân tích nhân vật thầy Đuy-sen (*Người thầy đầu tiên*).',
                hintMd: 'Dẫn dắt từ hình ảnh người thầy → giới thiệu tác giả Ai-ma-tốp, tác phẩm → nêu ấn tượng chung về thầy Đuy-sen.',
                solutionMd: 'Gợi ý: Trong cuộc đời mỗi con người, hình ảnh người thầy đầu tiên luôn để lại dấu ấn thiêng liêng khó phai. Nhà văn Ai-ma-tốp đã khắc họa thật cảm động vẻ đẹp ấy qua truyện ngắn *"Người thầy đầu tiên"*. Nổi bật giữa tác phẩm là nhân vật thầy Đuy-sen — hiện thân của lòng yêu thương, sự tận tụy và khát vọng gieo mầm tri thức cho trẻ em nghèo.',
              },
              {
                id: 'g7-van-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao khi phân tích nhân vật văn học không nên dùng các từ nối kể chuyện liên tiếp như *"Sau đó...", "Rồi thì...", "Tiếp theo..."*?',
                hintMd: 'Các từ đó biến bài phân tích thành bài kể lại truyện.',
                solutionMd: 'Dùng liên tiếp từ nối trình tự thời gian sẽ khiến bài viết biến thành **kể lể cốt truyện** thay vì phân tích đặc điểm. Cần thay bằng từ nối lập luận như *"Trước hết...", "Không chỉ vậy...", "Chi tiết ấy cho thấy..."*.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Phân tích 7',
          title: 'Biến câu kể thành câu phân tích bằng cụm khóa: *"Chi tiết ấy hé lộ..."*',
          standardTime: 'Dễ bị phê "sa đà kể chuyện"',
          proTime: 'Chuẩn nghị luận 9+',
          standardMd: 'Kể hết việc 1 sang việc 2 rồi chấm hết đoạn.',
          proMd: 'Cứ sau mỗi 1–2 câu nêu chi tiết truyện, BẮT BUỘC nối ngay câu bình giá bằng *"Qua hành động ấy, ta thấy..."* hoặc *"Chi tiết đó tỏa sáng phẩm chất..."*!',
          traps: ['Quên đoạn đánh giá nghệ thuật xây dựng nhân vật ở cuối Thân bài.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c3-l2-q1',
            questionMd: 'Trọng tâm của bài văn phân tích đặc điểm nhân vật là:',
            options: ['Kể lại toàn bộ diễn biến truyện thật chi tiết', 'Làm sáng tỏ các đặc điểm, phẩm chất nhân vật qua dẫn chứng và nghệ thuật xây dựng', 'Viết tiểu sử của tác giả', 'Tưởng tượng ra cái kết mới'],
            correctIdx: 1,
            explainMd: 'Bài phân tích phải tập trung làm nổi bật đặc điểm nhân vật dựa trên bằng chứng từ tác phẩm.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c4',
    grade: 7,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 4,
    titleKntt: 'Bài 4: Giai điệu đất nước',
    titleCtst: 'Quà tặng của thiên nhiên & Tình yêu quê hương',
    ctstRef: 'Bài 4 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu thơ (Mùa xuân nho nhỏ, Gò Me) & Nghĩa của từ ngữ trong ngữ cảnh',
        titleCtst: 'Thơ trữ tình quê hương & Ngữ cảnh hiểu nghĩa từ',
        estimatedMinutes: 3,
        summaryBullets: [
          '*Mùa xuân nho nhỏ* (Thanh Hải): đi từ **mùa xuân thiên nhiên** xứ Huế → **mùa xuân đất nước** → **khát vọng cống hiến** (*"Một mùa xuân nho nhỏ / Lặng lẽ dâng cho đời"*).',
          'Biện pháp **ẩn dụ chuyển đổi cảm giác** đặc sắc: *"Từng giọt long lanh rơi / Tôi đưa tay tôi hứng"* (âm thanh tiếng chim chuyển sang hình ảnh, xúc giác).',
          'Hiểu **nghĩa của từ ngữ theo ngữ cảnh** (nghĩa gốc, nghĩa chuyển, sắc thái biểu cảm) giúp cảm thụ chính xác dụng ý nghệ thuật của nhà thơ.',
        ],
        formulas: [
          { label: 'Mạch cảm xúc Mùa xuân nho nhỏ', latex: '$\\text{Mùa xuân thiên nhiên} \\to \\text{Mùa xuân đất nước} \\to \\text{Ước nguyện cống hiến} \\to \\text{Lời ngợi ca quê hương}$', note: 'Tác phẩm trọng tâm thi HK1 Lớp 7!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c4-l1-d1',
            typeName: 'Dạng 1: Giải nghĩa từ theo ngữ cảnh & phân tích từ láy, hình ảnh thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc cả khổ thơ chứa từ cần giải thích để nắm ngữ cảnh.',
              'Xác định từ dùng theo nghĩa gốc hay nghĩa chuyển (ẩn dụ/hoán dụ) và nêu sắc thái biểu cảm.',
            ],
            examplePromptMd: 'Giải thích ý nghĩa cụm từ *"mùa xuân nho nhỏ"* trong bài thơ cùng tên của Thanh Hải.',
            exampleSolutionMd:
              '*"Mùa xuân nho nhỏ"* là hình ảnh **ẩn dụ** độc đáo, chỉ phần tinh túy, tươi đẹp, tràn đầy sức sống nhất của mỗi con người khiêm nhường tự nguyện đóng góp vào mùa xuân lớn của đất nước.',
            practiceItems: [
              {
                id: 'g7-van-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hai câu thơ *"Từng giọt long lanh rơi / Tôi đưa tay tôi hứng"* trong *Mùa xuân nho nhỏ* sử dụng biện pháp tu từ đặc sắc nào?',
                hintMd: 'Tiếng chim (thính giác) được cảm nhận như giọt sương/ngọc long lanh có thể đưa tay hứng (thị giác + xúc giác).',
                solutionMd: 'Biện pháp **ẩn dụ chuyển đổi cảm giác**, thể hiện sự say mê, nâng niu trọn vẹn vẻ đẹp mùa xuân xứ Huế của tác giả.',
              },
              {
                id: 'g7-van-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ *"xôn xao"* trong câu thơ *"Đất nước bốn nghìn năm / Vất vả và gian lao / Đất nước như vì sao / Cứ đi lên phía trước"* kết hợp với từ *"lộc"* ở khổ trước mang lại âm hưởng gì?',
                hintMd: 'Từ *"lộc"* gợi sức sống mùa xuân và niềm tin tương lai; so sánh *"như vì sao"* gợi vẻ đẹp rạng ngời, vĩnh cửu.',
                solutionMd: 'Hình ảnh *"lộc"* vừa mang nghĩa thực (chồi non mùa xuân) vừa mang nghĩa chuyển (sức sống, niềm tin chiến thắng), kết hợp phép so sánh *"như vì sao"* tạo âm hưởng hào hùng, tự hào về sức sống bất diệt của dân tộc.',
              },
            ],
          },
          {
            id: 'g7-van-c4-l1-d2',
            typeName: 'Dạng 2: Phân tích cấu tứ, điệp ngữ & ước nguyện cống hiến',
            level: 'NANG_CAO',
            methodSteps: [
              'Chỉ ra sự chuyển đổi đại từ xưng hô từ *"tôi"* (cá nhân) sang *"ta"* (cộng đồng).',
              'Phân tích điệp ngữ *"Ta làm..."* gắn với các hình ảnh bình dị (*con chim, cành hoa, nốt trầm*).',
            ],
            examplePromptMd: 'Vì sao ở khổ 1 Thanh Hải xưng *"tôi"* nhưng sang khổ 4 lại đổi thành *"ta"* (*"Ta làm con chim hót / Ta làm một cành hoa"*)?',
            exampleSolutionMd:
              'Chữ *"tôi"* ở khổ đầu diễn tả cảm xúc riêng tư tinh tế trước mùa xuân; chuyển sang *"ta"* vừa mang sắc thái trang trọng, vừa hòa cái tôi cá nhân vào khát vọng cống hiến chung của nhiều thế hệ con người Việt Nam.',
            practiceItems: [
              {
                id: 'g7-van-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hình ảnh *"một nốt trầm xao xuyến"* trong *Mùa xuân nho nhỏ* thể hiện thái độ cống hiến như thế nào?',
                hintMd: 'Nốt trầm không ồn ào phô trương nhưng không thể thiếu trong bản hòa ca.',
                solutionMd: 'Thể hiện khát vọng cống hiến **khiêm nhường, lặng lẽ nhưng sâu sắc và thiết thực** cho bản hòa ca chung của cuộc đời.',
              },
              {
                id: 'g7-van-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong bài thơ *Gò Me* (Hoàng Tố Nguyên), âm thanh nào của quê hương Nam Bộ vang vọng xuyên suốt kí ức người xa quê?',
                hintMd: 'Tiếng sáo diều, tiếng lá me reo và đặc biệt là điệu hò (câu hò *"Ới... ơ..."*) ngọt ngào.',
                solutionMd: 'Âm thanh điệu **hò Nam Bộ** ngân vang hòa cùng tiếng gió lá me rì rào — biểu tượng cho hồn quê mộc mạc, kiên cường và nỗi nhớ da diết của tác giả.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Cảm thụ 7',
          title: 'Gặp từ nhiều nghĩa trong thơ → luôn phân tích cả nghĩa thực + nghĩa chuyển!',
          standardTime: 'Dễ bỏ sót tầng nghĩa sâu',
          proTime: 'Ăn trọn điểm cảm thụ',
          standardMd: 'Chỉ giải thích *"lộc"* là chồi non trên cành.',
          proMd: 'Giải thích 2 tầng: (1) Nghĩa thực: chồi non mơn mởn mùa xuân trên cành ngụy trang/ruộng đồng; (2) Nghĩa ẩn dụ: sức sống, niềm hi vọng và tương lai tươi sáng!',
          traps: ['Quên liên hệ hoàn cảnh sáng tác *Mùa xuân nho nhỏ* (11/1980, khi nhà thơ Thanh Hải nằm trên giường bệnh trước lúc qua đời).'],
        },
        quickChecks: [
          {
            id: 'g7-van-c4-l1-q1',
            questionMd: 'Bài thơ *Mùa xuân nho nhỏ* của Thanh Hải được sáng tác vào thời điểm nào?',
            options: ['Năm 1945', 'Năm 1975', 'Tháng 11/1980 khi nhà thơ đang lâm bệnh nặng', 'Năm 1990'],
            correctIdx: 2,
            explainMd: 'Tác phẩm ra đời tháng 11/1980 khi tác giả nằm trên giường bệnh, làm sáng ngời thêm khát vọng cống hiến đến phút cuối đời.',
          },
        ],
      },
      {
        id: 'g7-van-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Bài văn biểu cảm về con người hoặc sự việc',
        titleCtst: 'Viết bài văn biểu cảm về con người, sự việc',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Văn biểu cảm** bộc lộ tình cảm, cảm xúc chân thành của người viết (ngôi thứ nhất *em/tôi*) đối với một người thân yêu hoặc một sự việc đáng nhớ.',
          'Bộc lộ cảm xúc kết hợp khéo léo yếu tố **tự sự** (kể 1–2 kỉ niệm tiêu biểu) và **miêu tả** (ánh mắt, bàn tay, nụ cười, khung cảnh) làm điểm tựa cho cảm xúc.',
          'Tránh kể chuyện dài dòng như văn tự sự thuần túy hoặc hô hào cảm xúc sáo rỗng thiếu chi tiết thực.',
        ],
        formulas: [
          { label: 'Công thức vàng văn biểu cảm', latex: '$\\text{Miêu tả / Kể ngắn kỉ niệm (30\\%)} + \\text{Bộc lộ cảm xúc, suy ngẫm (70\\%)}$', note: 'Tự sự và miêu tả chỉ là cái cớ để bộc lộ tình cảm!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c4-l2-d1',
            typeName: 'Dạng 1: Lập dàn ý bài văn biểu cảm về người thân / thầy cô',
            level: 'THONG_HIEU',
            methodSteps: [
              'Mở bài: giới thiệu đối tượng và cảm xúc bao trùm.',
              'Thân bài: cảm xúc về ngoại hình/tính cách → cảm xúc qua 1–2 kỉ niệm sâu sắc → vai trò của người ấy với em; Kết bài: khẳng định tình cảm và lời hứa.',
            ],
            examplePromptMd: 'Lập dàn ý 3 ý chính phần Thân bài cho đề: *Biểu cảm về người mẹ (hoặc người bà) của em*.',
            exampleSolutionMd:
              '1. Cảm xúc trước vẻ đẹp tần tảo của mẹ (bàn tay chai sạn, ánh mắt dịu hiền).\n2. Cảm xúc xúc động qua một kỉ niệm khó quên (đêm em bị sốt, mẹ thức trắng chăm sóc).\n3. Suy ngẫm về tình mẫu tử thiêng liêng và lòng biết ơn sâu nặng.',
            practiceItems: [
              {
                id: 'g7-van-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài văn biểu cảm về một người thân, yếu tố miêu tả và tự sự giữ vai trò gì?',
                hintMd: 'Không phải mục đích chính mà làm chỗ dựa để cảm xúc tự nhiên, chân thật.',
                solutionMd: 'Miêu tả và tự sự giữ vai trò **phương tiện hỗ trợ**, tạo tình huống và chi tiết cụ thể để tình cảm của người viết bộc lộ chân thật, sâu lắng.',
              },
              {
                id: 'g7-van-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 4 câu biểu cảm kết hợp miêu tả đôi bàn tay của người thân yêu.',
                hintMd: 'Gọi hình ảnh đôi bàn tay → gắn với công việc vất vả → bộc lộ niềm thương yêu, biết ơn.',
                solutionMd: 'Gợi ý: Đôi bàn tay mẹ không còn mịn màng mà đã hằn sâu những vết chai sần năm tháng. Chính bàn tay ấy đã sớm hôm tần tảo nấu từng bữa cơm ngon, nhẹ nhàng đặt lên trán mỗi khi em ốm. Nhìn bàn tay gầy guộc của mẹ, lòng em dâng lên niềm thương yêu pha lẫn xót xa khó tả. Em chỉ mong mình mau trưởng thành để đỡ đần cho mẹ vơi bớt nhọc nhằn.',
              },
            ],
          },
          {
            id: 'g7-van-c4-l2-d2',
            typeName: 'Dạng 2: Biểu cảm về một sự việc đáng nhớ & sử dụng biện pháp tu từ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gợi lại khoảnh khắc ấn tượng nhất của sự việc (lễ khai giảng, chuyến thiện nguyện, lần vấp ngã trưởng thành...).',
              'Dùng câu cảm thán, điệp ngữ, so sánh để tăng sức truyền cảm.',
            ],
            examplePromptMd: 'Chuyển câu kể khô khan *"Hôm đó em đạt giải thưởng nên em rất vui."* thành câu văn biểu cảm giàu hình ảnh.',
            exampleSolutionMd:
              '*Khoảnh khắc tên mình vang lên giữa sân trường đầy nắng, trái tim em như vỡ òa trong niềm hạnh phúc và tự hào khôn xiết!*',
            practiceItems: [
              {
                id: 'g7-van-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết lại câu *"Em rất nhớ ngày chia tay trường tiểu học."* có sử dụng 1 biện pháp tu từ (so sánh hoặc nhân hóa).',
                hintMd: 'So sánh nỗi nhớ hoặc nhân hóa hàng phượng/tiếng trống trường.',
                solutionMd: 'Gợi ý: *Kí ức ngày chia tay mái trường tiểu học vẫn ngân vang trong lòng em như một bản nhạc dịu êm mà rưng rưng thương nhớ.*',
              },
              {
                id: 'g7-van-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Phân biệt nhanh bài văn *kể về một kỉ niệm* (tự sự) với bài văn *biểu cảm về một sự việc*.',
                hintMd: 'Tự sự trọng tâm là diễn biến sự việc; biểu cảm trọng tâm là dòng cảm xúc, suy ngẫm.',
                solutionMd: 'Văn tự sự tập trung tái hiện đầy đủ diễn biến cốt truyện (mở đầu – cao trào – kết thúc); còn văn biểu cảm chỉ chọn lọc vài khoảnh khắc đắt giá nhất để **bộc lộ sâu sắc cung bậc cảm xúc và bài học tâm hồn**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Biểu cảm 7',
          title: 'Tránh lặp chữ *"rất vui, rất buồn, rất yêu"* bằng kho từ vựng cảm xúc',
          standardTime: 'Lời văn đơn điệu',
          proTime: 'Giàu cảm xúc 9+',
          standardMd: 'Mỗi đoạn đều chốt bằng "Em rất yêu mẹ".',
          proMd: 'Dùng từ giàu sắc thái: *bồi hồi, rưng rưng, xao xuyến, nghẹn ngào, ấm áp, vỡ òa, khắc khoải, trân quý*!',
          traps: ['Kể lể từ sáng đến tối như nhật kí khiến bài lạc sang văn tự sự.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c4-l2-q1',
            questionMd: 'Mục đích chính của bài văn biểu cảm là:',
            options: ['Trình bày quy tắc trò chơi', 'Bộc lộ trực tiếp hoặc gián tiếp tình cảm, cảm xúc của người viết', 'Chứng minh một định lí toán học', 'Tường trình sự việc vi phạm'],
            correctIdx: 1,
            explainMd: 'Văn biểu cảm hướng tới việc chia sẻ tình cảm, cảm xúc chân thành với người đọc.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c5',
    grade: 7,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 5,
    titleKntt: 'Bài 5: Màu sắc trăm miền',
    titleCtst: 'Từng bước hoàn thiện bản thân & Hương sắc quê hương (Tùy bút/Tản văn)',
    ctstRef: 'Bài 5 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Tùy bút, Tản văn & Mở rộng thành phần chính (Chủ ngữ – Vị ngữ)',
        titleCtst: 'Tùy bút, Tản văn & Mở rộng thành phần chính của câu',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Tùy bút** và **Tản văn** là thể loại văn xuôi trữ tình giàu **chất trữ tình**, **cái tôi** của tác giả, ngôn ngữ tinh tế, giàu hình ảnh (VD: *Tháng Giêng, mơ về trăng non rét ngọt* — Vũ Bằng; *Chuyện cơm hến* — Hoàng Phủ Ngọc Tường).',
          '**Mở rộng thành phần chính** là biến chủ ngữ hoặc vị ngữ vốn là 1 từ thành **cụm từ** (cụm danh từ, cụm động từ, cụm tính từ) giúp câu cụ thể, sinh động hơn.',
          'Khi phân tích tản văn về ẩm thực/mùa quê hương, luôn gắn **vẻ đẹp văn hóa vùng miền** với **tình yêu quê hương** của tác giả.',
        ],
        formulas: [
          { label: 'Mở rộng Chủ – Vị', latex: '$\\text{CN (từ)} \\to \\text{CN (cụm DT)};\\quad \\text{VN (từ)} \\to \\text{VN (cụm ĐT/TT)}$', note: 'VD: Mưa rơi → Những hạt mưa xuân lất phất rơi nhẹ trên cành đào.' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c5-l1-d1',
            typeName: 'Dạng 1: Nhận diện đặc trưng Tùy bút, Tản văn & cảm xúc cái tôi tác giả',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định đối tượng miêu tả (mùa xuân Hà Nội, món cơm hến xứ Huế...).',
              'Chỉ ra những từ ngữ thể hiện trực tiếp cảm xúc say mê, nhớ nhung (cái tôi trữ tình) của tác giả.',
            ],
            examplePromptMd: 'Trong tùy bút *Tháng Giêng, mơ về trăng non rét ngọt* (Vũ Bằng), tình cảm bao trùm của tác giả đối với mùa xuân Bắc Việt là gì?',
            exampleSolutionMd:
              'Tác giả bộc lộ nỗi **nhớ thương da diết, tình yêu say đắm và niềm trân trọng** đối với vẻ đẹp thiên nhiên, không khí đoàn tụ ấm áp của mùa xuân miền Bắc từ nỗi lòng người xa quê.',
            practiceItems: [
              {
                id: 'g7-van-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tác phẩm *Chuyện cơm hến* của Hoàng Phủ Ngọc Tường ca ngợi nét đẹp văn hóa ẩm thực của vùng đất nào?',
                hintMd: 'Gắn với dòng sông Hương, cồn Hến và vị cay nồng đặc trưng.',
                expectedAnswer: 'Huế',
                solutionMd: 'Tác phẩm ca ngợi món cơm hến dân dã mà tinh tế của **Huế** (xứ Huế).',
              },
              {
                id: 'g7-van-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Điểm chung nổi bật giữa *Tùy bút* và *Tản văn* so với *Truyện ngắn* là gì?',
                hintMd: 'Chú ý yếu tố cốt truyện và yếu tố cảm xúc cá nhân.',
                solutionMd: 'Khác với truyện ngắn (lấy cốt truyện, nhân vật làm trung tâm), tùy bút và tản văn **không chú trọng cốt truyện** mà giàu **chất trữ tình**, bộc lộ trực tiếp **cái tôi cảm xúc, suy ngẫm** của tác giả.',
              },
            ],
          },
          {
            id: 'g7-van-c5-l1-d2',
            typeName: 'Dạng 2: Mở rộng Chủ ngữ, Vị ngữ bằng cụm từ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tách rõ ranh giới Chủ ngữ (CN) và Vị ngữ (VN) của câu gốc.',
              'Thêm thành phần phụ trước/sau cho CN hoặc VN để tạo cụm từ giàu sức gợi.',
            ],
            examplePromptMd: 'Mở rộng cả chủ ngữ và vị ngữ cho câu: *"Gió thổi."* và phân tích tác dụng.',
            exampleSolutionMd:
              'Câu mở rộng: *"Những cơn gió xuân mơn man (CN) / thổi nhè nhẹ qua từng kẽ lá non (VN)."* — Giúp hình dung rõ tính chất dịu êm của gió và khung cảnh mùa xuân tươi mới.',
            practiceItems: [
              {
                id: 'g7-van-c5-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mở rộng chủ ngữ trong câu *"Cơm hến rất ngon."* thành cụm danh từ.',
                hintMd: 'Thêm định ngữ chỉ xuất xứ hoặc đặc điểm cho *"cơm hến"*.',
                solutionMd: 'Gợi ý: *"Món cơm hến dân dã mang hương vị cay nồng của xứ Huế / rất ngon."*',
              },
              {
                id: 'g7-van-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Mở rộng vị ngữ trong câu *"Hoa đào nở."* thành cụm động từ sinh động.',
                hintMd: 'Thêm trạng thái, màu sắc, không gian nở.',
                solutionMd: 'Gợi ý: *"Hoa đào / đang đua nhau bung nở thắm hồng rực rỡ khắp sườn đồi."*',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Mở rộng câu 7',
          title: 'Phân biệt mở rộng Trạng ngữ vs mở rộng Chủ – Vị bằng dấu phẩy',
          standardTime: 'Hay mở rộng nhầm thành phần',
          proTime: '5 giây',
          standardMd: 'Đề yêu cầu mở rộng chủ ngữ lại đi thêm cụm chỉ thời gian đầu câu.',
          proMd: 'Mở rộng **chủ ngữ** phải gắn định ngữ trực tiếp vào danh từ trung tâm CN (VD: *Mùa xuân* → *Mùa xuân ấm áp của miền Bắc*), KHÔNG thêm trạng ngữ tách bởi dấu phẩy!',
          traps: ['Đề yêu cầu mở rộng vị ngữ nhưng học sinh lại mở rộng trạng ngữ.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c5-l1-q1',
            questionMd: 'Yếu tố nào là linh hồn tạo nên sức hấp dẫn đặc trưng của tùy bút và tản văn?',
            options: ['Hệ thống xung đột kịch tính', 'Cái tôi trữ tình tinh tế và cảm xúc chân thành của tác giả', 'Số liệu thống kê khoa học', 'Các nhân vật siêu nhiên'],
            correctIdx: 1,
            explainMd: 'Tùy bút và tản văn hấp dẫn nhờ cái tôi trữ tình giàu cảm xúc và ngôn ngữ tài hoa.',
          },
        ],
      },
      {
        id: 'g7-van-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Văn bản tường trình',
        titleCtst: 'Viết văn bản tường trình',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Văn bản tường trình** là văn bản hành chính trình bày trung thực, khách quan về một sự việc đã xảy ra có liên quan đến trách nhiệm của người viết.',
          'Bắt buộc đủ **3 phần quy chuẩn**: Phần mở đầu (Quốc hiệu, tiêu ngữ; địa điểm, ngày tháng; tên văn bản `BẢN TƯỜNG TRÌNH`; người/cơ quan nhận `Kính gửi: ...`), Phần nội dung (thông tin người viết + diễn biến sự việc trung thực + nhận trách nhiệm/cam kết), Phần kết thúc (chữ kí và họ tên).',
          'Ngôn ngữ hành chính: **ngắn gọn, rõ ràng, trung thực**, không dùng lối văn bay bổng, cảm thán hoa mĩ.',
        ],
        formulas: [
          { label: 'Thể thức tường trình chuẩn', latex: '$\\text{Quốc hiệu/Tiêu ngữ} \\to \\text{Tên VB + Kính gửi} \\to \\text{Diễn biến sự việc + Trách nhiệm} \\to \\text{Kí tên}$', note: 'Thiếu Quốc hiệu hoặc Kính gửi bị trừ ngay điểm thể thức!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c5-l2-d1',
            typeName: 'Dạng 1: Nhận diện tình huống viết tường trình & kiểm lỗi thể thức',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra tình huống: sự việc đã xảy ra gây hậu quả/cần làm rõ trách nhiệm → dùng tường trình.',
              'Rà soát đủ các mục bắt buộc: Quốc hiệu, Tiêu ngữ, ngày tháng, `Kính gửi`, thời gian/địa điểm/diễn biến sự việc, chữ kí.',
            ],
            examplePromptMd: 'Trong 2 tình huống sau, tình huống nào cần viết *bản tường trình*: (A) Xin nghỉ học 1 ngày vì bị ốm; (B) Làm vỡ tấm kính cửa sổ lớp học trong giờ ra chơi?',
            exampleSolutionMd:
              'Tình huống **(B)** cần viết *bản tường trình* để báo cáo rõ nguyên nhân, diễn biến và nhận trách nhiệm khắc phục. (Tình huống A viết *đơn xin phép*).',
            practiceItems: [
              {
                id: 'g7-van-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dòng Quốc hiệu và Tiêu ngữ trong văn bản tường trình được đặt ở vị trí nào trên trang giấy?',
                hintMd: 'Trên cùng, căn giữa.',
                solutionMd: 'Đặt ở **trên cùng, chính giữa trang giấy**: `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` (chữ in hoa) và dòng dưới `Độc lập - Tự do - Hạnh phúc` (có gạch chân).',
              },
              {
                id: 'g7-van-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một bạn học sinh viết tường trình về việc đi học muộn nhưng lại viết *"Sáng nay sương mờ giăng lối khiến lòng em buồn man mác..."*. Lỗi sai ở đây là gì?',
                hintMd: 'Phong cách ngôn ngữ văn bản hành chính cần sự chính xác, khách quan.',
                solutionMd: 'Sai về **phong cách ngôn ngữ**: tường trình là văn bản hành chính nên phải trình bày ngắn gọn, rõ ràng, trung thực về thời gian và lí do, không dùng lời văn trữ tình bay bổng.',
              },
            ],
          },
          {
            id: 'g7-van-c5-l2-d2',
            typeName: 'Dạng 2: Soạn thảo phần nội dung chính của bản tường trình',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu rõ họ tên, lớp, thời gian, địa điểm xảy ra sự việc.',
              'Kể trung thực nguyên nhân, diễn biến, hậu quả và lời cam kết/đề xuất khắc phục.',
            ],
            examplePromptMd: 'Viết phần nội dung tường trình (5–6 dòng) gửi cô giáo chủ nhiệm về việc em vô tình làm mất cuốn sách mượn ở thư viện trường.',
            exampleSolutionMd:
              '*Em tên là..., học sinh lớp 7A. Ngày..., em có mượn cuốn sách... tại thư viện trường. Trên đường đi học về gặp mưa lớn, cặp sách bị bung khóa nên em đã đánh rơi cuốn sách và tìm lại không thấy. Em xin nhận hoàn toàn trách nhiệm và cam kết mua đúng bản sách mới để hoàn trả thư viện trong tuần này. Em xin chân thành cảm ơn cô.*',
            practiceItems: [
              {
                id: 'g7-van-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 4 thông tin bắt buộc phải có khi tường thuật lại sự việc trong bản tường trình.',
                hintMd: 'Thời gian, địa điểm, người liên quan và diễn biến/nguyên nhân.',
                solutionMd: '4 thông tin bắt buộc: **(1) Thời gian**, **(2) Địa điểm**, **(3) Những người liên quan**, **(4) Nguyên nhân, diễn biến và hậu quả sự việc**.',
              },
              {
                id: 'g7-van-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết lời cam đoan cuối nội dung một bản tường trình cho chuẩn mực.',
                hintMd: 'Khẳng định sự trung thực và xin chịu trách nhiệm.',
                solutionMd: 'Gợi ý: *"Em xin cam đoan những điều trình bày trên là hoàn toàn đúng sự thật và xin chịu trách nhiệm về sự việc của mình."*',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Tường trình 7',
          title: 'Checklist 6 mục không thể thiếu của Bản tường trình',
          standardTime: 'Hay quên mục',
          proTime: 'Chuẩn 100%',
          standardMd: 'Viết thẳng vào nội dung như kể chuyện, quên Quốc hiệu hoặc lời cam đoan.',
          proMd: 'Đếm đủ 6 đầu mục: `1. Quốc hiệu/Tiêu ngữ → 2. Ngày tháng → 3. Tên VB → 4. Kính gửi → 5. Diễn biến + Cam đoan → 6. Người viết kí tên`!',
          traps: ['Nhầm lẫn giữa *Bản tường trình* (trình bày sự việc đã xảy ra) với *Đơn đề nghị / Đơn xin phép* (đề đạt nguyện vọng).'],
        },
        quickChecks: [
          {
            id: 'g7-van-c5-l2-q1',
            questionMd: 'Đặc điểm ngôn ngữ của văn bản tường trình là:',
            options: ['Giàu hình ảnh, nhiều ẩn dụ', 'Chính xác, khách quan, ngắn gọn, rõ ràng', 'Hài hước, châm biếm', 'Có vần điệu như thơ'],
            correctIdx: 1,
            explainMd: 'Tường trình thuộc loại văn bản hành chính nên đòi hỏi tính chính xác, khách quan và rõ ràng.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 ====================
  {
    id: 'g7-van-c6',
    grade: 7,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 6,
    titleKntt: 'Bài 6: Bài học cuộc sống',
    titleCtst: 'Bài học cuộc sống & Hành trình tri thức (Truyện ngụ ngôn, Tục ngữ)',
    ctstRef: 'Bài 2 & 6 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Truyện ngụ ngôn & Tục ngữ · Biện pháp tu từ Nói quá & Thành ngữ',
        titleCtst: 'Truyện ngụ ngôn, Tục ngữ & Biện pháp nói quá',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Truyện ngụ ngôn** (*Đẽo cày giữa đường*, *Ếch ngồi đáy giếng*): ngắn gọn, mượn chuyện loài vật/con người để răn dạy **bài học đạo lí, kinh nghiệm ứng xử** sâu sắc.',
          '**Tục ngữ**: câu nói dân gian ngắn gọn, có vần điệu, đúc kết kinh nghiệm về thiên nhiên, lao động và đạo đức (VD: *Đêm tháng Năm chưa nằm đã sáng...*).',
          '**Nói quá** (phóng đại): phóng đại mức độ, quy mô, tính chất của sự vật/hiện tượng để nhấn mạnh, gây ấn tượng (KHÁC với nói khoác dối trá!).',
        ],
        formulas: [
          { label: 'Phân biệt Thành ngữ vs Tục ngữ', latex: '$\\text{Thành ngữ = Cụm từ (chưa thành câu)} \\quad|\\quad \\text{Tục ngữ = Câu trọn vẹn (nêu bài học)}$', note: 'VD: Ếch ngồi đáy giếng (TN) ≠ Đi một ngày đàng học một sàng khôn (Tục ngữ)' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c6-l1-d1',
            typeName: 'Dạng 1: Rút ra bài học từ Truyện ngụ ngôn & Tục ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tóm tắt tình huống sai lầm của nhân vật ngụ ngôn.',
              'Lật ngược sai lầm đó để chốt bài học ứng xử tích cực trong đời sống hôm nay.',
            ],
            examplePromptMd: 'Nêu bài học sâu sắc từ truyện ngụ ngôn *Đẽo cày giữa đường*.',
            exampleSolutionMd:
              'Cần giữ vững **chính kiến, lập trường** của bản thân; khi lắng nghe góp ý của người khác phải biết **chọn lọc, suy xét** phù hợp với mục đích của mình, không a dua mù quáng.',
            practiceItems: [
              {
                id: 'g7-van-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Truyện *Ếch ngồi đáy giếng* phê phán thói xấu nào của con người?',
                hintMd: 'Hiểu biết hạn hẹp nhưng lại tự cao, coi thường tất cả.',
                solutionMd: 'Phê phán những kẻ **hiểu biết nông cạn, hạn hẹp nhưng lại huênh hoang, kiêu ngạo**, khuyên ta phải không ngừng mở rộng tầm nhìn và khiêm tốn học hỏi.',
              },
              {
                id: 'g7-van-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải thích câu tục ngữ: *"Đi một ngày đàng, học một sàng khôn."*',
                hintMd: 'Kết hợp nghĩa đen (đi ra ngoài) và nghĩa bóng (trải nghiệm thực tế giúp mở mang tri thức).',
                solutionMd: 'Câu tục ngữ khuyên con người nên mạnh dạn đi ra ngoài thế giới, trải nghiệm thực tế và giao lưu học hỏi để tích lũy vốn sống, mở rộng hiểu biết.',
              },
            ],
          },
          {
            id: 'g7-van-c6-l1-d2',
            typeName: 'Dạng 2: Nhận diện & phân tích biện pháp Nói quá trong tục ngữ, ca dao',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra chi tiết được phóng đại vượt mức thực tế.',
              'Nêu tác dụng: nhấn mạnh tính chất/mức độ và tạo sắc thái ấn tượng, hài hước hoặc xúc động.',
            ],
            examplePromptMd: 'Phân tích biện pháp nói quá trong câu tục ngữ: *"Đêm tháng Năm chưa nằm đã sáng / Ngày tháng Mười chưa cười đã tối."*',
            exampleSolutionMd:
              'Phóng đại độ ngắn của đêm tháng Năm (*"chưa nằm đã sáng"*) và ngày tháng Mười (*"chưa cười đã tối"*), nhấn mạnh quy luật tự nhiên mùa hè đêm ngắn ngày dài, mùa đông ngày ngắn đêm dài để nhắc nhở người dân biết quý trọng và sắp xếp thời gian lao động hợp lí.',
            practiceItems: [
              {
                id: 'g7-van-c6-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xác định cụm từ mang biện pháp nói quá trong câu ca dao: *"Cày đồng đang buổi ban trưa / Mồ hôi thánh thót như mưa ruộng cày."*',
                hintMd: 'So sánh phóng đại lượng mồ hôi với mưa.',
                solutionMd: 'Cụm từ *"Mồ hôi thánh thót như mưa"* — nhấn mạnh nỗi vất vả, cực nhọc của người nông dân làm ra hạt gạo.',
              },
              {
                id: 'g7-van-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Phân biệt **nói quá** (biện pháp tu từ) với **nói khoác** (thói xấu giao tiếp).',
                hintMd: 'Khác nhau ở mục đích: nhấn mạnh sự thật/biểu cảm hay lừa dối đánh bóng bản thân.',
                solutionMd: '**Nói quá** phóng đại dựa trên cơ sở sự thật nhằm mục đích nghệ thuật, nhấn mạnh ý và ai nghe cũng hiểu dụng ý; còn **nói khoác** nhằm mục đích lừa dối, khoe khoang sai sự thật.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Ngụ ngôn 7',
          title: 'Phân biệt Thành ngữ – Tục ngữ trong 3 giây: có đủ Chủ – Vị không?',
          standardTime: 'Hay nhầm lẫn',
          proTime: '3 giây',
          standardMd: 'Đọc cảm tính thấy câu nào ngắn cũng gọi là thành ngữ.',
          proMd: '**Thành ngữ** chỉ là 1 cụm từ (chưa trọn câu, VD: *ếch ngồi đáy giếng, nước đổ đầu vịt*); **Tục ngữ** là 1 câu hoàn chỉnh nêu trọn vẹn kinh nghiệm/bài học!',
          traps: ['Nhầm nói quá trong văn chương là nói dối.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c6-l1-q1',
            questionMd: 'Câu nào sau đây là **tục ngữ** (chứ không phải thành ngữ)?',
            options: ['Chân lấm tay bùn', 'Ếch ngồi đáy giếng', 'Có công mài sắt, có ngày nên kim', 'Một nắng hai sương'],
            correctIdx: 2,
            explainMd: '*"Có công mài sắt, có ngày nên kim"* là một câu trọn vẹn đúc kết bài học về sự kiên trì.',
          },
        ],
      },
      {
        id: 'g7-van-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Bài văn nghị luận về một vấn đề trong đời sống (Ý kiến tán thành)',
        titleCtst: 'Viết bài văn nghị luận về một vấn đề trong đời sống',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Nghị luận trình bày ý kiến tán thành**: người viết khẳng định rõ ràng sự đồng tình với một quan điểm/hiện tượng tích cực, rồi thuyết phục người đọc bằng **lí lẽ sắc bén** và **bằng chứng xác thực**.',
          'Bố cục chuẩn: Mở bài (nêu vấn đề + khẳng định tán thành) → Thân bài (Giải thích → 2–3 lí lẽ kèm bằng chứng đời thực → Mở rộng/Phê phán mặt trái) → Kết bài (khẳng định lại + bài học hành động).',
          'Mỗi lí lẽ phải đi kèm ít nhất 1 **bằng chứng thực tế** cụ thể, đáng tin cậy.',
        ],
        formulas: [
          { label: 'Công thức Nghị luận 5 bước', latex: '$\\text{Nêu quan điểm} \\to \\text{Giải thích} \\to \\text{Lí lẽ 1, 2 + Bằng chứng} \\to \\text{Phản đề} \\to \\text{Bài học}$', note: 'Khung xương đạt 8.5–9.5 điểm thi HK2!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c6-l2-d1',
            typeName: 'Dạng 1: Xác định lí lẽ và bằng chứng cho ý kiến tán thành',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đặt câu hỏi *"Vì sao ý kiến này đúng / có ích?"* để tìm 2–3 lí lẽ cốt lõi.',
              'Gắn mỗi lí lẽ với 1 ví dụ cụ thể trong học tập, gia đình hoặc xã hội.',
            ],
            examplePromptMd: 'Tìm 2 lí lẽ + 1 bằng chứng tán thành ý kiến: *"Tự học là chìa khóa giúp học sinh tiến bộ bền vững."*',
            exampleSolutionMd:
              '• Lí lẽ 1: Tự học giúp đào sâu bản chất kiến thức, biến tri thức của thầy cô thành của riêng mình.\n• Lí lẽ 2: Rèn luyện tính tự lập, chủ động quản lí thời gian cho tương lai.\n• Bằng chứng: Thầy Nguyễn Ngọc Ký kiên trì tự luyện viết bằng chân, hay nhiều học sinh vùng sâu tự học vẫn đạt thủ khoa kì thi lớn.',
            practiceItems: [
              {
                id: 'g7-van-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nêu 2 lí lẽ ủng hộ quan điểm: *"Học sinh THCS nên rèn luyện thói quen đọc sách giấy mỗi ngày."*',
                hintMd: 'Gắn lợi ích cho ngôn ngữ/tư duy và lợi ích giảm áp lực màn hình điện tử.',
                solutionMd: '(1) Đọc sách mở rộng vốn từ, tri thức và nuôi dưỡng khả năng tư duy sâu sắc. (2) Giúp rèn sự tập trung, thư giãn tinh thần và giảm thời gian lệ thuộc vào điện thoại.',
              },
              {
                id: 'g7-van-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm 1 bằng chứng thực tế thuyết phục cho ý kiến *"Lòng trung thực là nền tảng tạo nên uy tín của mỗi người."*',
                hintMd: 'Lấy dẫn chứng trong thi cử, đời sống học đường hoặc nhân vật lịch sử (như Chu Văn An, Tô Hiến Thành).',
                solutionMd: 'Gợi ý: Trong môi trường học đường, một bạn học sinh luôn trung thực trong kiểm tra sẽ nhận được sự tin tưởng của thầy cô, bạn bè và nhìn rõ điểm yếu của mình để tiến bộ thực chất (hoặc tấm gương trung thực của danh nhân Tô Hiến Thành trong lịch sử).',
              },
            ],
          },
          {
            id: 'g7-van-c6-l2-d2',
            typeName: 'Dạng 2: Viết đoạn văn nghị luận hoàn chỉnh có phản đề',
            level: 'VAN_DUNG',
            methodSteps: [
              'Trình bày lí lẽ rõ ràng bằng các từ nối học thuật (*Trước hết, Bên cạnh đó, Thực tế cho thấy...*).',
              'Thêm 1 câu mở rộng phê phán nhẹ nhàng biểu hiện trái ngược để bài viết sâu sắc, chặt chẽ.',
            ],
            examplePromptMd: 'Viết 1 đoạn phản đề (3–4 câu) cho đề nghị luận tán thành ý kiến *"Biết lắng nghe là một kĩ năng quan trọng trong giao tiếp"*.',
            exampleSolutionMd:
              'Tuy nhiên, trong cuộc sống vẫn còn không ít người bảo thủ, chỉ thích áp đặt ý kiến cá nhân mà phớt lờ lời góp ý xung quanh. Thói quen ấy không chỉ làm rạn nứt các mối quan hệ mà còn khiến họ đánh mất nhiều cơ hội hoàn thiện bản thân. Biết lắng nghe không đồng nghĩa với ba phải, mà là tiếp thu có chọn lọc để trưởng thành hơn.',
            practiceItems: [
              {
                id: 'g7-van-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 đoạn 5 câu trình bày lí lẽ + bằng chứng ủng hộ ý kiến: *"Học sinh nên tham gia hoạt động thể dục thể thao đều đặn."*',
                hintMd: 'Câu chủ đề → Lí lẽ sức khỏe & tinh thần → Dẫn chứng thực tế → Chốt.',
                solutionMd: 'Gợi ý: Trước hết, rèn luyện thể thao đều đặn mang lại sức khỏe dẻo dai và tinh thần minh mẫn cho học sinh. Sau những giờ học căng thẳng, vận động giúp giải phóng năng lượng tiêu cực, cải thiện trí nhớ và khả năng tập trung. Thực tế ở trường học, nhiều học sinh duy trì chơi bơi lội, cầu lông $3$ buổi/tuần luôn giữ phong độ học tập rất ổn định. Vì vậy, thể thao chính là người bạn đồng hành thiết yếu của tuổi học trò.',
              },
              {
                id: 'g7-van-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao trong bài nghị luận tán thành nên thêm 1 đoạn mở rộng (phê phán biểu hiện trái ngược)?',
                hintMd: 'Giúp lập luận đa chiều, chặt chẽ và thể hiện tư duy trưởng thành.',
                solutionMd: 'Đoạn mở rộng giúp góc nhìn **toàn diện, khách quan**, làm nổi bật thêm giá trị đúng đắn của quan điểm ta đang bảo vệ và tránh lối viết một chiều.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Nghị luận 7',
          title: 'Dùng bộ từ nối học thuật nâng hạng bài văn lên $8.5+$',
          standardTime: 'Rời rạc',
          proTime: 'Mạch lạc',
          standardMd: 'Lặp đi lặp lại *"Và...", "Ngoài ra...", "Còn nữa..."*.',
          proMd: 'Thay bằng: *"Trước hết...", "Không chỉ dừng lại ở đó...", "Minh chứng rõ nét là...", "Tuy nhiên, cần phân biệt..."*!',
          traps: ['Đưa bằng chứng chung chung (*"Có rất nhiều người..."*) thiếu thuyết phục thay vì ví dụ cụ thể.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c6-l2-q1',
            questionMd: 'Hai yếu tố cốt lõi tạo nên sức thuyết phục của bài văn nghị luận là:',
            options: ['Nhân vật và cốt truyện', 'Lí lẽ và bằng chứng', 'Vần và nhịp', 'Cước chú và phụ lục'],
            correctIdx: 1,
            explainMd: 'Nghị luận thuyết phục người đọc bằng hệ thống lí lẽ sắc bén kết hợp bằng chứng xác thực.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c7',
    grade: 7,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 7,
    titleKntt: 'Bài 7: Thế giới viễn tưởng',
    titleCtst: 'Trí tuệ dân gian & Thế giới viễn tưởng',
    ctstRef: 'Bài 7 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Truyện khoa học viễn tưởng & Mạch lạc, Liên kết trong văn bản',
        titleCtst: 'Truyện khoa học viễn tưởng & Mạch lạc, Liên kết',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Truyện khoa học viễn tưởng** (*Cuộc chạm trán trên đại dương* — Giuyn Véc-nơ; *Đường vào trung tâm vũ trụ*): viết về thế giới tương lai/kì ảo **dựa trên nền tảng tri thức khoa học** (tàu ngầm No-ti-lớt chạy điện, bước nhảy không gian...), khác với truyện cổ tích dùng phép màu thuần túy.',
          '**Mạch lạc**: các câu, các đoạn trong văn bản cùng hướng về một **chủ đề chung** và sắp xếp theo trình tự hợp lí.',
          '**Liên kết**: thể hiện sự gắn bó hình thức giữa các câu qua **phép lặp** (lặp từ ngữ), **phép thế** (dùng đại từ/từ đồng nghĩa thay thế) và **phép nối** (dùng quan hệ từ: *nhưng, vì vậy, tuy nhiên...*).',
        ],
        formulas: [
          { label: '3 phép liên kết câu hay thi', latex: '$\\text{Phép lặp (lặp từ)} \\;|\\; \\text{Phép thế (nó, họ, việc ấy)} \\;|\\; \\text{Phép nối (vì vậy, tuy nhiên)}$', note: 'Nhận diện ngay trong 10 giây!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c7-l1-d1',
            typeName: 'Dạng 1: Phân biệt yếu tố khoa học & yếu tố viễn tưởng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm chi tiết gắn với kiến thức vật lí, sinh học, thiên văn, kĩ thuật → cơ sở khoa học.',
              'Tìm chi tiết vượt xa trình độ công nghệ ở thời điểm sáng tác → trí tưởng tượng viễn tưởng.',
            ],
            examplePromptMd: 'Trong *Cuộc chạm trán trên đại dương* (trích *Hai vạn dặm dưới đáy biển*), hình ảnh chiếc tàu ngầm No-ti-lớt mang yếu tố khoa học và yếu tố viễn tưởng ở điểm nào?',
            exampleSolutionMd:
              '• Cơ sở khoa học: thiết kế khí động học hình thoi, vỏ thép vững chắc, vận hành bằng năng lượng điện.\n• Yếu tố viễn tưởng (thế kỉ XIX): tàu lặn sâu hàng vạn dặm, tốc độ vượt trội khiến con người lầm tưởng là "quái vật biển" khổng lồ.',
            practiceItems: [
              {
                id: 'g7-van-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điểm khác biệt cốt lõi giữa truyện **khoa học viễn tưởng** và truyện **cổ tích kì ảo** là gì?',
                hintMd: 'Cơ sở tạo nên điều kì diệu: tri thức khoa học hay phép màu siêu nhiên?',
                solutionMd: 'Truyện khoa học viễn tưởng xây dựng trí tưởng tượng dựa trên **nền tảng tri thức và giả thuyết khoa học**, còn truyện cổ tích dựa vào **phép màu thần kì, lực lượng siêu nhiên**.',
              },
              {
                id: 'g7-van-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong *Đường vào trung tâm vũ trụ*, khát vọng nào của con người được nhà văn gửi gắm qua hành trình của các nhân vật nhỏ tuổi?',
                hintMd: 'Khát vọng khám phá vũ trụ, tri thức khoa học và bảo tồn sự sống.',
                solutionMd: 'Thể hiện khát vọng **chinh phục không gian, đam mê khám phá khoa học** và tinh thần dũng cảm, yêu thương thiên nhiên của tuổi trẻ.',
              },
            ],
          },
          {
            id: 'g7-van-c7-l1-d2',
            typeName: 'Dạng 2: Nhận diện & vận dụng các phép liên kết câu',
            level: 'VAN_DUNG',
            methodSteps: [
              'So sánh câu sau với câu trước xem có từ ngữ nào lặp lại, thay thế bằng đại từ hay mở đầu bằng từ nối không.',
              'Gọi đúng tên phép liên kết (lặp / thế / nối) và chỉ rõ từ ngữ thực hiện liên kết.',
            ],
            examplePromptMd: 'Chỉ ra phép liên kết giữa hai câu: *"Chiếc tàu ngầm lao vút trong lòng đại dương. Nó phát ra thứ ánh sáng xanh kì lạ."*',
            exampleSolutionMd:
              'Sử dụng **phép thế**: đại từ *"Nó"* ở câu 2 thay thế cho cụm danh từ *"Chiếc tàu ngầm"* ở câu 1.',
            practiceItems: [
              {
                id: 'g7-van-c7-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xác định phép liên kết chính giữa hai câu: *"Con tàu gặp cơn bão lớn. Tuy nhiên, thủy thủ đoàn vẫn giữ vững tay lái."* (Phép lặp, phép thế hay phép nối?)',
                hintMd: 'Chú ý cụm từ quan hệ *"Tuy nhiên"* đầu câu 2.',
                expectedAnswer: 'Phép nối',
                solutionMd: '**Phép nối** (dùng quan hệ từ *"Tuy nhiên"* liên kết ý tương phản giữa hai câu).',
              },
              {
                id: 'g7-van-c7-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sửa đoạn văn bị lặp từ vụng về sau bằng **phép thế**: *"Giuyn Véc-nơ là nhà văn Pháp nổi tiếng. Giuyn Véc-nơ đã tiên đoán nhiều phát minh khoa học vĩ đại."*',
                hintMd: 'Thay tên riêng ở câu 2 bằng *"Ông"* hoặc *"Nhà văn tài ba ấy"*.',
                solutionMd: 'Gợi ý: *"Giuyn Véc-nơ là nhà văn Pháp nổi tiếng. **Ông** đã tiên đoán nhiều phát minh khoa học vĩ đại."*',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Liên kết 7',
          title: 'Kiểm tra phép liên kết theo thứ tự: Nối → Thế → Lặp',
          standardTime: 'Dễ bỏ sót',
          proTime: '5 giây',
          standardMd: 'Đọc cả đoạn dài rồi đoán bừa.',
          proMd: 'Nhìn ngay **đầu câu sau**: có *nhưng, vì vậy, tuy nhiên* → **Phép nối**; có *nó, họ, ông ấy, điều đó* → **Phép thế**; thấy từ khóa câu trước xuất hiện lại → **Phép lặp**!',
          traps: ['Gọi tên phép liên kết mà quên chỉ ra **từ ngữ cụ thể** dùng để liên kết giữa hai câu.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c7-l1-q1',
            questionMd: 'Hai câu *"Khoa học giúp con người bay vào vũ trụ. Khoa học cũng giúp ta hiểu rõ hơn về đại dương."* liên kết với nhau bằng:',
            options: ['Phép thế', 'Phép lặp', 'Phép nối', 'Không liên kết'],
            correctIdx: 1,
            explainMd: 'Lặp từ *"Khoa học"* ở cả hai câu là phép lặp từ ngữ.',
          },
        ],
      },
      {
        id: 'g7-van-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Bài văn kể lại sự việc có thật liên quan đến nhân vật hoặc sự kiện lịch sử',
        titleCtst: 'Viết bài văn kể lại sự việc có thật liên quan đến lịch sử',
        estimatedMinutes: 3,
        summaryBullets: [
          'Kể lại **sự việc có thật** (dựa trên tư liệu lịch sử, di tích, nhân chứng), tuyệt đối không bịa đặt làm sai lệch lịch sử.',
          'Kết hợp mạch kể trình tự thời gian với yếu tố **miêu tả không gian, di tích, chân dung** và **biểu cảm tự hào, biết ơn**.',
          'Bố cục: Mở bài (giới thiệu sự việc/nhân vật lịch sử) → Thân bài (bối cảnh, diễn biến chính, dấu tích còn lại hôm nay) → Kết bài (ý nghĩa lịch sử và cảm nghĩ của bản thân).',
        ],
        formulas: [
          { label: 'Công thức Kể sự việc lịch sử', latex: '$\\text{Bối cảnh (Thời gian/Địa điểm)} \\to \\text{Diễn biến xác thực} \\to \\text{Dấu tích & Ý nghĩa hôm nay}$', note: 'Phải có tư liệu, mốc thời gian chính xác!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c7-l2-d1',
            typeName: 'Dạng 1: Chọn lọc tư liệu lịch sử & lập dàn ý bài kể',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định nhân vật/sự kiện lịch sử gần gũi (VD: chiến thắng Bạch Đằng, anh hùng Võ Thị Sáu, chiến dịch Điện Biên Phủ, ngày 30/4/1975 tại Dinh Độc Lập TP.HCM).',
              'Chuẩn bị đúng mốc thời gian, địa điểm và 3 sự việc chính.',
            ],
            examplePromptMd: 'Lập dàn ý Thân bài kể về sự kiện lịch sử ngày 30/4/1975 tại Dinh Độc Lập (TP.HCM).',
            exampleSolutionMd:
              '1. Bối cảnh: Trưa ngày 30/4/1975, các cánh quân tiến vào trung tâm Sài Gòn trong chiến dịch Hồ Chí Minh lịch sử.\n2. Diễn biến: Xe tăng 390 húc đổ cổng chính Dinh Độc Lập; lá cờ giải phóng tung bay trên nóc dinh lúc 11 giờ 30 phút.\n3. Ý nghĩa & dấu tích: Đất nước thống nhất non sông thu về một mối; hôm nay Dinh Độc Lập là Di tích lịch sử quốc gia đặc biệt giữa lòng TP.HCM.',
            practiceItems: [
              {
                id: 'g7-van-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi kể lại một sự việc có thật liên quan đến nhân vật lịch sử, người viết có được tự ý thay đổi mốc năm lịch sử để câu chuyện hấp dẫn hơn không?',
                hintMd: 'Yêu cầu cốt lõi là tôn trọng sự thật lịch sử.',
                solutionMd: '**Tuyệt đối không được** thay đổi mốc thời gian hay bóp méo sự thật lịch sử; chỉ được kết hợp miêu tả không khí và bộc lộ cảm xúc chân thành.',
              },
              {
                id: 'g7-van-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết Mở bài (3–4 câu) cho bài văn kể về chiến thắng Bạch Đằng năm 938 của Ngô Quyền.',
                hintMd: 'Dẫn từ truyền thống giữ nước → giới thiệu trận Bạch Đằng năm 938 và Ngô Quyền.',
                solutionMd: 'Gợi ý: Trong trang sử vàng chống giặc ngoại xâm của dân tộc Việt Nam, chiến thắng Bạch Đằng năm 938 luôn tỏa sáng như một bản anh hùng ca bất diệt. Dưới sự chỉ huy tài tình của vị anh hùng Ngô Quyền, quân dân ta đã đánh tan quân Nam Hán, chấm dứt hơn một nghìn năm Bắc thuộc và mở ra kỉ nguyên độc lập tự chủ lâu dài cho đất nước.',
              },
            ],
          },
          {
            id: 'g7-van-c7-l2-d2',
            typeName: 'Dạng 2: Kết hợp yếu tố miêu tả & dấu tích hiện tại trong bài kể',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đưa hình ảnh di tích, tượng đài, bảo tàng còn lưu giữ đến ngày nay để kết nối quá khứ với hiện tại.',
              'Chốt bài bằng trách nhiệm học tập, gìn giữ truyền thống của thế hệ trẻ.',
            ],
            examplePromptMd: 'Viết 3–4 câu kết nối sự kiện lịch sử trận Bạch Đằng với dấu tích hiện tại.',
            exampleSolutionMd:
              'Hơn một nghìn năm đã trôi qua, nhưng bãi cọc Bạch Đằng vẫn còn lưu dấu tích trong lòng đất và các khu di tích lịch sử ở Quảng Ninh, Hải Phòng. Mỗi lần ngắm nhìn những chiếc cọc gỗ lim sẫm màu thời gian, thế hệ trẻ hôm nay lại càng thêm tự hào về trí tuệ và lòng quả cảm của cha ông.',
            practiceItems: [
              {
                id: 'g7-van-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nếu kể về nữ anh hùng Võ Thị Sáu (hoặc Nguyễn Tất Thành ra đi tìm đường cứu nước tại Bến Nhà Rồng TP.HCM), em có thể nhắc đến địa điểm di tích nào hôm nay?',
                hintMd: 'Bến Nhà Rồng (Bảo tàng Hồ Chí Minh – Chi nhánh TP.HCM) hoặc nghĩa trang Hàng Dương (Côn Đảo).',
                solutionMd: 'Với sự kiện ngày 5/6/1911, nhắc đến **Bến Nhà Rồng (TP.HCM)**; với chị Võ Thị Sáu, nhắc đến **di tích nhà tù Côn Đảo và nghĩa trang Hàng Dương** — giúp bài kể chân thực, giàu sức lay động.',
              },
              {
                id: 'g7-van-c7-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu 2 điểm cần lưu ý để bài kể sự việc lịch sử không khô khan như một trang chép sử giáo khoa.',
                hintMd: 'Lồng ghép yếu tố miêu tả khung cảnh/con người và bộc lộ cảm xúc, suy ngẫm cá nhân.',
                solutionMd: '(1) Đan xen chi tiết **miêu tả sống động** không khí trận đánh, chân dung nhân vật hoặc không gian di tích. (2) Lồng ghép **cảm xúc tự hào, biết ơn** và bài học cho thế hệ hôm nay.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Kể lịch sử 7',
          title: 'Kiểm tra bộ 3 mốc vàng: Thời gian chính xác – Nhân vật chuẩn tên – Địa danh đúng thực tế',
          standardTime: 'Hay nhầm số năm',
          proTime: 'Chuẩn tư liệu',
          standardMd: 'Kể chung chung *"Ngày xưa có một trận đánh lớn..."*.',
          proMd: 'Nêu rõ mốc ngày/năm cụ thể + 1 di tích thực tế hôm nay (như Bến Nhà Rồng, Dinh Độc Lập) → bài viết giàu sức thuyết phục hẳn!',
          traps: ['Thêm chi tiết thần kì hư cấu vào bài kể sự việc lịch sử có thật.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c7-l2-q1',
            questionMd: 'Yếu tố nào KHÔNG phù hợp khi viết bài văn kể lại sự việc lịch sử có thật?',
            options: ['Mốc thời gian chính xác', 'Tư liệu di tích thực tế', 'Chi tiết phép thuật hư cấu', 'Cảm xúc tự hào, biết ơn'],
            correctIdx: 2,
            explainMd: 'Bài kể sự việc có thật phải tôn trọng sự thật lịch sử, không hư cấu phép thuật.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c8',
    grade: 7,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 8,
    titleKntt: 'Bài 8: Trải nghiệm để trưởng thành',
    titleCtst: 'Nét đẹp văn hóa Việt & Nghị luận xã hội',
    ctstRef: 'Bài 8 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản nghị luận (Bản đồ dẫn đường, Hãy cầm lấy và đọc) & Thuật ngữ',
        titleCtst: 'Văn bản nghị luận & Thuật ngữ khoa học',
        estimatedMinutes: 3,
        summaryBullets: [
          'Cấu trúc văn bản nghị luận gồm 3 tầng chặt chẽ: **Ý kiến (Luận điểm)** → **Lí lẽ** → **Bằng chứng**.',
          'Trong *Bản đồ dẫn đường* (Đa-ni-en Gốt-li-ép), hình ảnh ẩn dụ *"bản đồ"* tượng trưng cho cách nhìn nhận cuộc đời và chính mình — mỗi người phải tự vẽ bản đồ riêng qua trải nghiệm.',
          '**Thuật ngữ**: từ ngữ biểu thị **khái niệm khoa học, công nghệ**, thường chỉ có **1 nghĩa duy nhất** trong một lĩnh vực chuyên môn và không có sắc thái biểu cảm (VD: *phân tử, lực hấp dẫn, ẩn dụ, tam giác cân*).',
        ],
        formulas: [
          { label: 'Tam giác Nghị luận', latex: '$\\text{Ý kiến (Luận điểm)} \\xleftarrow{\\text{chứng minh}} \\text{Lí lẽ} + \\text{Bằng chứng}$', note: 'Mọi câu đọc hiểu nghị luận đều xoay quanh 3 yếu tố này!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c8-l1-d1',
            typeName: 'Dạng 1: Xác định Ý kiến, Lí lẽ, Bằng chứng trong văn bản nghị luận',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc câu chủ đề của mỗi đoạn để tìm **ý kiến (luận điểm)**.',
              'Phân tách phần phân tích nguyên nhân/ý nghĩa (**lí lẽ**) và phần nêu sự việc/nhân vật/trích dẫn thực tế (**bằng chứng**).',
            ],
            examplePromptMd: 'Trong *Bản đồ dẫn đường*, câu chuyện về người đàn ông tìm chìa khóa dưới ánh đèn đường (dù đánh rơi ở trong bóng tối) là yếu tố nào của văn bản nghị luận và nhằm chứng minh điều gì?',
            exampleSolutionMd:
              'Đó là **bằng chứng** (câu chuyện ngụ ngôn minh họa), nhằm chứng minh rằng nếu chỉ tìm kiếm câu trả lời ở nơi "dễ dàng, quen thuộc" bên ngoài mà né tránh nhìn sâu vào bản thân thì ta sẽ không bao giờ tìm thấy hướng đi đúng.',
            practiceItems: [
              {
                id: 'g7-van-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong văn bản *Hãy cầm lấy và đọc* (Huỳnh Như Phương), tác giả khuyên người đọc làm gì trước kho tàng sách vở?',
                hintMd: 'Chủ động tiếp cận, đọc trực tiếp bằng tâm trí mình thay vì chỉ nghe kể lại.',
                solutionMd: 'Khuyên mỗi người hãy chủ động **tự cầm sách lên và đọc bằng trải nghiệm, tư duy riêng của chính mình**, bởi sách mở ra tri thức và nuôi dưỡng nhân cách.',
              },
              {
                id: 'g7-van-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Theo văn bản *Bản đồ dẫn đường*, vì sao *"tấm bản đồ"* cuộc đời của mỗi người không thể sao chép y nguyên từ người khác?',
                hintMd: 'Mỗi người có hoàn cảnh, tính cách, ước mơ và trải nghiệm riêng.',
                solutionMd: 'Vì mỗi cá nhân có hoàn cảnh sống, điểm mạnh, khát vọng và bài học trải nghiệm khác nhau; lời khuyên của người đi trước chỉ mang tính tham khảo, còn bản đồ đích thực phải do chính ta tự vẽ nên.',
              },
            ],
          },
          {
            id: 'g7-van-c8-l1-d2',
            typeName: 'Dạng 2: Nhận diện Thuật ngữ & phân biệt với từ ngữ thông thường',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kiểm tra xem từ ngữ đó có biểu thị khái niệm chính xác của một ngành khoa học (Toán, Lí, Hóa, Sinh, Văn, Sử, Địa...) không.',
              'Chú ý cùng một vỏ âm thanh có thể là từ thông thường trong giao tiếp hằng ngày nhưng là **thuật ngữ** trong văn bản khoa học (VD: từ *"muối"* trong bữa ăn vs *"muối"* trong Hóa học).',
            ],
            examplePromptMd: 'Từ *"nước"* trong câu nào là thuật ngữ khoa học: (1) *"Cho em xin cốc nước mát."*; (2) *"Nước là hợp chất của hydrogen và oxygen có công thức $\\ce{H2O}$."*?',
            exampleSolutionMd:
              'Câu **(2)** dùng từ *"nước"* như một **thuật ngữ Hóa học** (định nghĩa chính xác thành phần hóa học, trung tính, không biểu cảm).',
            practiceItems: [
              {
                id: 'g7-van-c8-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Các từ *"ẩn dụ, điệp ngữ, trạng ngữ, cốt truyện"* là thuật ngữ thuộc lĩnh vực khoa học nào?',
                hintMd: 'Thuộc bộ môn em đang học đây!',
                expectedAnswer: 'Ngữ văn',
                solutionMd: 'Thuộc lĩnh vực **Ngữ văn** (Ngôn ngữ học / Văn học).',
              },
              {
                id: 'g7-van-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 đặc điểm cơ bản giúp nhận diện một thuật ngữ khoa học.',
                hintMd: 'Tính một nghĩa (chính xác) và không có sắc thái biểu cảm.',
                solutionMd: '(1) Trong một lĩnh vực khoa học nhất định, mỗi thuật ngữ thường chỉ biểu thị **một khái niệm chính xác duy nhất**. (2) Thuật ngữ **không có tính biểu cảm**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thuật ngữ 7',
          title: 'Phân biệt nhanh thuật ngữ: Đặt vào câu định nghĩa `... là ...` của SGK khoa học!',
          standardTime: 'Hay lẫn từ thông thường',
          proTime: '5 giây',
          standardMd: 'Thấy từ lạ liền cho là thuật ngữ.',
          proMd: 'Thuật ngữ có thể định nghĩa chính xác theo chuyên ngành (Toán, KHTN, Văn, Địa...) và hoàn toàn trung tính (không khen/chê)!',
          traps: ['Nhầm các từ Hán Việt giàu sắc thái cảm xúc (*hi sinh, thiêng liêng*) là thuật ngữ khoa học.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c8-l1-q1',
            questionMd: 'Đặc điểm nào sau đây ĐÚNG với thuật ngữ?',
            options: ['Có nhiều nghĩa bóng giàu cảm xúc', 'Biểu thị khái niệm khoa học, công nghệ và không có tính biểu cảm', 'Chỉ dùng trong thơ ca', 'Chỉ dùng trong giao tiếp hằng ngày'],
            correctIdx: 1,
            explainMd: 'Thuật ngữ có tính chính xác, đơn nghĩa trong lĩnh vực chuyên môn và không mang sắc thái biểu cảm.',
          },
        ],
      },
      {
        id: 'g7-van-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Bài văn nghị luận về một vấn đề trong đời sống (Ý kiến phản đối)',
        titleCtst: 'Viết bài văn nghị luận trình bày ý kiến phản đối',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Nghị luận trình bày ý kiến phản đối**: người viết thể hiện rõ thái độ **không đồng tình** với một quan điểm sai lệch hoặc thói quen xấu (VD: học tủ học vẹt, xả rác bừa bãi, nói tục, nghiện game...).',
          'Thái độ phản biện phải **khách quan, văn minh, có lí có tình** — bác bỏ dựa trên **tác hại thực tế và lí lẽ xác đáng**, không công kích gay gắt vô căn cứ.',
          'Kết hợp đề xuất **giải pháp / quan điểm đúng đắn thay thế** để bài viết mang tính xây dựng cao.',
        ],
        formulas: [
          { label: 'Khung Nghị luận phản đối', latex: '$\\text{Nêu ý kiến & Phản đối} \\to \\text{Phân tích 2–3 tác hại/điểm sai + Bằng chứng} \\to \\text{Đề xuất hướng đúng}$', note: 'Phản biện văn minh + đề xuất giải pháp = điểm 9+!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c8-l2-d1',
            typeName: 'Dạng 1: Lập dàn ý phản đối một quan điểm sai lệch học đường',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ hạt nhân bất hợp lí của quan điểm đề bài đưa ra.',
              'Trình bày 2–3 lí lẽ phân tích tác hại kèm dẫn chứng rồi đề xuất cách nghĩ đúng.',
            ],
            examplePromptMd: 'Lập dàn ý Thân bài phản đối ý kiến: *"Chỉ cần học giỏi các môn chính Toán – Văn – Anh, các môn còn lại không quan trọng."*',
            exampleSolutionMd:
              '1. Khẳng định quan điểm trên là **phiến diện, sai lệch**.\n2. Lí lẽ 1: Mỗi môn học rèn một năng lực thiết yếu (KHTN giải thích thế giới, Sử – Địa bồi đắp lòng yêu nước, GDTC nâng sức khỏe, Nghệ thuật nuôi tâm hồn).\n3. Lí lẽ 2: Học lệch khiến thiếu hụt kĩ năng sống và khó thích nghi trong xã hội hiện đại đòi hỏi tư duy liên môn.\n4. Đề xuất: Cần học toàn diện các môn kết hợp phát huy sâu thế mạnh riêng.',
            practiceItems: [
              {
                id: 'g7-van-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nêu 2 lí lẽ phản đối thói quen *"học vẹt, học tủ trước ngày kiểm tra"*.',
                hintMd: 'Phân tích tác hại lên khả năng hiểu bản chất và áp lực tâm lí.',
                solutionMd: '(1) Học vẹt khiến học sinh không hiểu bản chất kiến thức, quên ngay sau kì thi và bó tay trước dạng bài vận dụng. (2) Tạo thói quen ỷ lại, đối phó và gây căng thẳng mất ngủ sát ngày thi.',
              },
              {
                id: 'g7-van-c8-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đề xuất 2 giải pháp tích cực thay thế cho hành vi *"lạm dụng điện thoại thông minh nhiều giờ liền ở lứa tuổi THCS"*.',
                hintMd: 'Quản lí khung giờ dùng thiết bị và thay bằng hoạt động thực tế.',
                solutionMd: '(1) Quy định khung giờ rõ ràng sử dụng điện thoại cho mục đích học tập, tắt thông báo khi học bài. (2) Dành thời gian rảnh chơi thể thao, đọc sách và trò chuyện trực tiếp cùng gia đình, bạn bè.',
              },
            ],
          },
          {
            id: 'g7-van-c8-l2-d2',
            typeName: 'Dạng 2: Viết đoạn văn phản biện sắc bén, văn minh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng cụm từ chuyển ý phản biện chuẩn mực: *"Quan điểm ấy tưởng chừng hợp lí nhưng thực chất..."*, *"Thực tế lại chứng minh điều ngược lại..."*.',
              'Đưa 1 dẫn chứng cụ thể minh họa hậu quả của quan điểm sai.',
            ],
            examplePromptMd: 'Viết 1 đoạn (4–5 câu) phản đối ý kiến *"Có mạng Internet rồi thì không cần đọc sách nữa."*',
            exampleSolutionMd:
              'Ý kiến cho rằng Internet có thể thay thế hoàn toàn sách vở là một nhận định thiếu toàn diện. Quả thực mạng Internet cung cấp thông tin rất nhanh, nhưng lượng tin tức ngắn và chưa kiểm chứng tràn lan dễ khiến người đọc tiếp nhận kiến thức hời hợt, rời rạc. Ngược lại, một cuốn sách chất lượng được biên soạn có hệ thống, thẩm định nghiêm ngặt giúp ta rèn luyện tư duy sâu và sự kiên nhẫn. Vì thế, học sinh thông minh cần biết kết hợp hài hòa cả sách truyền thống lẫn công cụ tìm kiếm số.',
            practiceItems: [
              {
                id: 'g7-van-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết câu Mở bài trực tiếp bày tỏ thái độ phản đối hành vi *"vô cảm trước khó khăn của người khác"*.',
                hintMd: 'Nêu hiện tượng + khẳng định rõ quan điểm không đồng tình.',
                solutionMd: 'Gợi ý: Trong nhịp sống hiện đại, lối sống thờ ơ, vô cảm trước khó khăn của người xung quanh đang trở thành hiện tượng đáng lo ngại mà mỗi chúng ta cần kiên quyết phê phán và bài trừ.',
              },
              {
                id: 'g7-van-c8-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong bài văn phản đối, kỹ thuật *"nhượng bộ một phần rồi bác bỏ"* (VD: *"Quả thực..., nhưng..."*) có tác dụng gì?',
                hintMd: 'Thể hiện sự công tâm, khách quan khiến lập luận bác bỏ càng sắc bén và thuyết phục hơn.',
                solutionMd: 'Thừa nhận điểm nhỏ hợp lí (nếu có) trước khi chỉ ra sai lầm cốt lõi giúp người viết tỏ ra **khách quan, thấu đáo**, khiến người đối diện dễ tiếp thu và tăng mạnh sức thuyết phục của lập luận.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Phản biện 7',
          title: 'Dùng cấu trúc nhượng bộ *"Đúng là..., tuy nhiên..."* để lập luận đạt đẳng cấp cao!',
          standardTime: 'Dễ bị chê cực đoan',
          proTime: 'Thuyết phục 9.5+',
          standardMd: 'Chỉ trích gay gắt *"Ý kiến này hoàn toàn ngu ngốc..."*.',
          proMd: 'Công nhận khía cạnh nhỏ rồi bác bỏ bản chất: *"Đúng là Internet giúp tra cứu nhanh, tuy nhiên nó không thể thay thế chiều sâu hệ thống của sách..."*!',
          traps: ['Dùng lời lẽ mỉa mai, công kích cá nhân làm mất tính văn minh của văn nghị luận.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c8-l2-q1',
            questionMd: 'Thái độ cần có khi viết bài văn nghị luận trình bày ý kiến phản đối là:',
            options: ['Gay gắt, chỉ trích nặng nề', 'Khách quan, văn minh, lập luận chặt chẽ trên tinh thần xây dựng', 'Nước đôi, không nêu rõ quan điểm', 'Tránh đưa dẫn chứng'],
            correctIdx: 1,
            explainMd: 'Phản biện hiệu quả đòi hỏi thái độ tôn trọng, khách quan và dựa vào lí lẽ, bằng chứng xác thực.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c9',
    grade: 7,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 9,
    titleKntt: 'Bài 9: Hòa điệu với tự nhiên',
    titleCtst: 'Trong thế giới viễn tưởng & Văn bản thông tin',
    ctstRef: 'Bài 9 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản thông tin (Thủy tiên tháng Một, Lễ rửa làng) & Cước chú, Tài liệu tham khảo',
        titleCtst: 'Văn bản thông tin giới thiệu quy tắc/hiện tượng & Cước chú',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Văn bản thông tin** cung cấp tri thức khách quan về hiện tượng tự nhiên, văn hóa, luật lệ qua hệ thống **nhan đề, sa-pô, đề mục, số liệu và phương tiện phi ngôn ngữ** (hình ảnh, sơ đồ, bảng biểu).',
          '**Cước chú** (chú thích ở chân trang): giải thích từ ngữ khó, thuật ngữ, tên riêng hoặc nguồn trích dẫn giúp người đọc hiểu ngay mà không làm gián đoạn mạch văn.',
          '**Tài liệu tham khảo** (cuối văn bản): liệt kê nguồn sách/bài báo tác giả đã tham khảo, bảo đảm tính **khoa học, tin cậy và tôn trọng bản quyền**.',
        ],
        formulas: [
          { label: 'Cấu trúc Văn bản thông tin', latex: '$\\text{Nhan đề + Sa-pô} \\to \\text{Các đề mục (Thông tin cốt lõi)} \\to \\text{Phương tiện phi ngôn ngữ + Cước chú}$', note: 'Triển khai theo trình tự thời gian, nguyên nhân–kết quả hoặc phân loại' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c9-l1-d1',
            typeName: 'Dạng 1: Khai thác thông tin, cách triển khai & phương tiện phi ngôn ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nhan đề, đề mục in đậm để nắm nhanh cấu trúc thông tin.',
              'Xác định cách triển khai (theo trình tự thời gian, trình tự hoạt động, hay mức độ quan trọng) và vai trò hình ảnh/số liệu.',
            ],
            examplePromptMd: 'Văn bản *Lễ rửa làng của người Lô Lô* triển khai thông tin theo trình tự nào và gửi gắm ý nghĩa văn hóa gì?',
            exampleSolutionMd:
              'Triển khai theo **trình tự thời gian của lễ hội** (chuẩn bị lễ vật → các nghi thức cúng tế, đi khắp bản làng → kết thúc và liên hoan), thể hiện nét đẹp tín ngưỡng cầu bình an, gắn kết cộng đồng và sống hài hòa với thiên nhiên của người Lô Lô.',
            practiceItems: [
              {
                id: 'g7-van-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Văn bản *Thủy tiên tháng Một* cảnh báo hiện tượng tự nhiên bất thường nào đang diễn ra trên Trái Đất?',
                hintMd: 'Hoa thủy tiên vốn nở vào mùa xuân nhưng lại nở sớm ngay giữa tháng Một mùa đông.',
                solutionMd: 'Cảnh báo hiện tượng **biến đổi khí hậu và sự nóng lên toàn cầu** làm đảo lộn chu kì sinh học tự nhiên của các loài sinh vật.',
              },
              {
                id: 'g7-van-c9-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu tác dụng của hình ảnh minh họa, bảng số liệu (phương tiện phi ngôn ngữ) trong văn bản thông tin.',
                hintMd: 'Giúp thông tin trực quan, sinh động, dễ nhớ và tăng độ tin cậy.',
                solutionMd: 'Giúp cụ thể hóa số liệu và quy trình một cách **trực quan, sinh động, dễ tiếp nhận**, đồng thời tăng tính thuyết phục và độ tin cậy cho văn bản.',
              },
            ],
          },
          {
            id: 'g7-van-c9-l1-d2',
            typeName: 'Dạng 2: Nhận diện & sử dụng Cước chú, Tài liệu tham khảo',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt vị trí: **cước chú** nằm ở cuối trang (gắn kí hiệu số `1, 2...` hoặc dấu `*`), còn **tài liệu tham khảo** nằm ở cuối toàn văn bản.',
              'Trình bày tài liệu tham khảo chuẩn gồm: Tên tác giả, (năm xuất bản), *Tên sách/bài viết*, Nhà xuất bản.',
            ],
            examplePromptMd: 'Vì sao các văn bản thông tin khoa học thường đặt giải thích từ khó ở **cước chú** thay vì viết dài ngay trong thân bài?',
            exampleSolutionMd:
              'Đặt ở cước chú giúp giải thích rõ nghĩa thuật ngữ cho người cần tra cứu mà **không làm đứt mạch văn chính**, giữ văn bản gọn gàng, khoa học.',
            practiceItems: [
              {
                id: 'g7-van-c9-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mục liệt kê danh sách các nguồn sách, bài báo đã sử dụng đặt ở cuối văn bản thông tin gọi là gì?',
                hintMd: 'Gồm 4 tiếng: Tài liệu ...',
                expectedAnswer: 'Tài liệu tham khảo',
                solutionMd: 'Gọi là **Tài liệu tham khảo**.',
              },
              {
                id: 'g7-van-c9-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 ý nghĩa quan trọng của việc ghi rõ *Tài liệu tham khảo* cuối một bài nghiên cứu hoặc văn bản thông tin.',
                hintMd: 'Độ tin cậy thông tin và đạo đức tôn trọng tác giả gốc.',
                solutionMd: '(1) Khẳng định tính **khách quan, độ tin cậy** của số liệu và giúp người đọc dễ tìm đọc mở rộng. (2) Thể hiện **tinh thần trung thực học thuật, tôn trọng bản quyền** tác giả khác.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo VB Thông tin 7',
          title: 'Đọc nhanh Văn bản thông tin bằng chiến thuật `Nhan đề → Đề mục → Số liệu`',
          standardTime: 'Đọc lan man',
          proTime: '30 giây nắm trọn ý',
          standardMd: 'Đọc từng dòng từ đầu đến cuối rồi quên mất cấu trúc.',
          proMd: 'Quét các **đề mục in đậm** trước để thấy ngay khung bài, sau đó khoanh tròn các mốc thời gian và số liệu nổi bật!',
          traps: ['Nhầm lẫn vị trí và chức năng giữa *Cước chú* (chân trang) và *Tài liệu tham khảo* (cuối bài).'],
        },
        quickChecks: [
          {
            id: 'g7-van-c9-l1-q1',
            questionMd: 'Cước chú trong văn bản thông tin thường được đặt ở đâu?',
            options: ['Ngay trước nhan đề', 'Ở chân trang (cuối trang viết)', 'Bìa sau cuốn sách', 'Trong mục lục'],
            correctIdx: 1,
            explainMd: 'Cước chú ("cước" = chân) là phần chú thích đặt ở cuối chân trang.',
          },
        ],
      },
      {
        id: 'g7-van-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Bài văn thuyết minh về quy tắc hoặc luật lệ trong trò chơi hay hoạt động',
        titleCtst: 'Viết văn bản thuyết minh về một quy tắc hay luật lệ',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Thuyết minh quy tắc/luật lệ**: giới thiệu rõ ràng, chính xác cách tổ chức và luật chơi của một trò chơi dân gian (kéo co, ô ăn quan, bịt mắt bắt dê...) hoặc một hoạt động tập thể (hội trại, phân loại rác tại trường...).',
          'Bố cục chuẩn 3 phần: Mở bài (giới thiệu tên trò chơi/hoạt động & mục đích) → Thân bài (**1. Chuẩn bị** → **2. Cách thức tiến hành** → **3. Quy tắc, luật lệ & cách tính thắng thua**) → Kết bài (ý nghĩa, giá trị tinh thần).',
          'Nên dùng **đề mục đánh số `1, 2, 3`** hoặc gạch đầu dòng khoa học để người đọc nắm luật chơi ngay lập tức.',
        ],
        formulas: [
          { label: 'Khung Thuyết minh luật lệ', latex: '$\\text{1. Chuẩn bị (người/dụng cụ)} \\to \\text{2. Cách chơi} \\to \\text{3. Luật lệ (được/cấm/tính điểm)}$', note: 'Ngôn ngữ chính xác, mạch lạc, dùng câu mệnh lệnh/hướng dẫn rõ ràng!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c9-l2-d1',
            typeName: 'Dạng 1: Thiết kế dàn ý thuyết minh trò chơi dân gian',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tách bạch 3 mục: Chuẩn bị (số người, sân bãi, dụng cụ) – Cách chơi – Luật phạm quy & phân định thắng thua.',
              'Dùng động từ chỉ hành động chính xác, dễ hiểu.',
            ],
            examplePromptMd: 'Lập dàn ý Thân bài thuyết minh luật chơi trò **Kéo co** dân gian.',
            exampleSolutionMd:
              '1. Chuẩn bị: Hai đội có số người bằng nhau (thường 8–10 người/đội), 1 dây thừng chắc chắn buộc khăn đỏ ở chính giữa, kẻ vạch ranh giới giữa sân.\n2. Cách chơi: Khi trọng tài hô hiệu lệnh, hai đội dùng sức kéo dây về phía mình.\n3. Luật lệ & thắng thua: Đội nào kéo được khăn đỏ vượt qua vạch ranh giới về phía sân mình là thắng; cấm buông dây đột ngột gây nguy hiểm hoặc dùng giày đinh.',
            practiceItems: [
              {
                id: 'g7-van-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi thuyết minh trò chơi *Ô ăn quan*, mục **Chuẩn bị** cần nêu rõ những dụng cụ và số người chơi nào?',
                hintMd: '2 người chơi, bàn vẽ 10 ô vuông + 2 ô bán nguyệt (ô quan), 50 viên sỏi nhỏ (dân) và 2 viên sỏi lớn (quan).',
                solutionMd: 'Gồm $2$ người chơi; kẻ bảng gồm $10$ ô dân hình chữ nhật chia đều 2 hàng và $2$ ô quan hình bán nguyệt ở hai đầu; chuẩn bị $50$ quân dân (mỗi ô 5 quân) và $2$ quân quan.',
              },
              {
                id: 'g7-van-c9-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết mục **Quy định cần tuân thủ** (3 gạch đầu dòng ngắn gọn) cho hoạt động *"Ngày hội phân loại rác tái chế tại trường"*.',
                hintMd: 'Quy định rõ từng loại rác, làm sạch chai nhựa, không vứt lẫn rác hữu cơ.',
                solutionMd: 'Gợi ý:\n• Rác tái chế (giấy, chai nhựa, lon kim loại) phải được làm sạch, ép gọn trước khi bỏ vào thùng xanh.\n• Rác hữu cơ và rác thải còn lại bỏ đúng thùng phân loại theo biển chỉ dẫn.\n• Tuyệt đối không bỏ pin cũ, thủy tinh vỡ chung với rác sinh hoạt thường.',
              },
            ],
          },
          {
            id: 'g7-van-c9-l2-d2',
            typeName: 'Dạng 2: Chỉnh sửa ngôn ngữ thuyết minh cho chính xác, dễ áp dụng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Loại bỏ các từ mơ hồ (*"chừng vài người", "đại khái là..."*) thay bằng số liệu/quy chuẩn rõ ràng.',
              'Bổ sung câu chỉ rõ điều kiện thắng – thua hoặc trường hợp phạm luật.',
            ],
            examplePromptMd: 'Sửa câu thuyết minh mơ hồ sau cho chính xác: *"Chơi kéo co thì hai bên cứ đứng cầm dây rồi kéo thật mạnh, bên nào kéo giỏi hơn là thắng."*',
            exampleSolutionMd:
              'Câu sửa chuẩn: *"Hai đội có số thành viên bằng nhau đứng đối diện qua vạch ranh giới; khi có hiệu lệnh, cả hai đội đồng loạt kéo dây về phía mình, đội nào kéo được dấu mốc giữa dây vượt qua vạch quy định của đội mình sẽ giành chiến thắng."*',
            practiceItems: [
              {
                id: 'g7-van-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết phần Kết bài (3 câu) nêu ý nghĩa của trò chơi dân gian *Kéo co* trong đời sống học đường.',
                hintMd: 'Rèn sức khỏe, tinh thần đoàn kết và giữ gìn bản sắc văn hóa dân tộc.',
                solutionMd: 'Gợi ý: Không chỉ là một trò chơi vận động rèn luyện thể lực, kéo co còn là sợi dây gắn kết tinh thần tập thể và ý chí đồng lòng giữa các thành viên. Việc duy trì trò chơi này trong các hội thao học đường giúp chúng em giải tỏa căng thẳng và thêm tự hào về nét đẹp văn hóa dân gian Việt Nam.',
              },
              {
                id: 'g7-van-c9-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao trong bài thuyết minh luật lệ nên sử dụng các đề mục in đậm và sơ đồ minh họa (nếu có)?',
                hintMd: 'Phù hợp đặc trưng văn bản thông tin, giúp tra cứu luật chơi nhanh và tránh nhầm lẫn.',
                solutionMd: 'Đề mục và sơ đồ giúp cấu trúc thông tin **mạch lạc, trực quan**, người đọc dễ dàng tra cứu từng bước chuẩn bị và luật lệ để áp dụng ngay vào thực tế.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thuyết minh 7',
          title: 'Trình bày Thân bài theo 3 tiểu mục đánh số `1. Chuẩn bị · 2. Cách chơi · 3. Luật lệ`',
          standardTime: 'Viết dính chùm khó đọc',
          proTime: 'Sạch đẹp, dễ đạt 9+',
          standardMd: 'Viết liền 1 khối chữ không phân mục, lẫn lộn dụng cụ với luật phạt.',
          proMd: 'Chia rõ 3 mục có tiêu đề nhỏ in đậm — đúng chuẩn văn bản thông tin và giám khảo chấm ý cực nhanh!',
          traps: ['Quên nêu quy định **phạm luật** và cách **phân định thắng thua** khiến luật chơi chưa hoàn chỉnh.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c9-l2-q1',
            questionMd: 'Phần trọng tâm nhất của bài thuyết minh về một trò chơi là:',
            options: ['Kể kỉ niệm cá nhân khi thua trò chơi', 'Giới thiệu rõ ràng cách chơi, quy tắc và luật thắng – thua', 'Miêu tả thời tiết hôm tổ chức', 'Bình luận các bài thơ liên quan'],
            correctIdx: 1,
            explainMd: 'Mục tiêu cốt lõi là giúp người đọc hiểu và tổ chức/tham gia đúng luật lệ của trò chơi.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-van-c10',
    grade: 7,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 10,
    titleKntt: 'Bài 10: Trang sách và cuộc sống',
    titleCtst: 'Lắng nghe trái tim mình & Hành trình đọc sách',
    ctstRef: 'Bài 10 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-c10-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc mở rộng & Hệ thống kiến thức đọc hiểu, tiếng Việt Ngữ văn 7',
        titleCtst: 'Tổng hợp kĩ năng đọc hiểu thể loại & thực hành tiếng Việt 7',
        estimatedMinutes: 4,
        summaryBullets: [
          'Tổng hợp 4 nhóm thể loại trọng tâm Lớp 7: **Truyện** (ngắn, ngụ ngôn, khoa học viễn tưởng), **Thơ** (4–5 chữ, trữ tình), **Tùy bút/Tản văn**, **Văn bản nghị luận & Thông tin**.',
          'Tổng hợp kiến thức Tiếng Việt 7 cốt lõi: **Mở rộng trạng ngữ & chủ–vị**, **Số từ – Phó từ**, **Nói giảm nói tránh – Nói quá – Điệp ngữ**, **Mạch lạc & Liên kết**, **Thuật ngữ – Cước chú**.',
          'Đọc sách hiệu quả gắn với kĩ năng **ghi chép nhật kí đọc sách**: ghi tên sách, nhân vật ấn tượng, trích dẫn hay và bài học rút ra cho cuộc sống.',
        ],
        formulas: [
          { label: '4 câu hỏi vàng đọc hiểu mọi đề thi', latex: '$\\text{1. Thể loại/Phương thức} \\to \\text{2. Chi tiết/Thông tin} \\to \\text{3. Biện pháp tu từ/Tiếng Việt} \\to \\text{4. Thông điệp cá nhân}$', note: 'Cấu trúc chuẩn đề kiểm tra định kì 7991 TP.HCM!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c10-l1-d1',
            typeName: 'Dạng 1: Tổng ôn nhận diện nhanh Tiếng Việt 7 trong ngữ liệu mới',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc kĩ yêu cầu lệnh câu hỏi (tìm phó từ / phép liên kết / biện pháp tu từ / thuật ngữ).',
              'Trả lời trực tiếp bằng từ ngữ trích chính xác từ ngữ liệu, sau đó giải thích ngắn gọn tác dụng.',
            ],
            examplePromptMd: 'Cho 2 câu: *"Sách là người bạn trung thành luôn ở bên ta. Nó không bao giờ quay lưng khi ta gặp khó khăn."* Chỉ ra 1 biện pháp tu từ và 1 phép liên kết câu.',
            exampleSolutionMd:
              '• Biện pháp tu từ: **So sánh** (*"Sách là người bạn trung thành"*) và **nhân hóa** (*"không bao giờ quay lưng"*).\n• Phép liên kết: **Phép thế** (đại từ *"Nó"* ở câu 2 thay thế cho *"Sách"* ở câu 1).',
            practiceItems: [
              {
                id: 'g7-van-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tìm phó từ trong câu: *"Mỗi trang sách hay đều mở ra một chân trời mới."* (Nhập 1 từ)',
                hintMd: 'Phó từ đi kèm trước động từ *"mở ra"* chỉ ý nghĩa đồng loạt.',
                expectedAnswer: 'đều',
                solutionMd: 'Phó từ là *"đều"* (bổ sung ý nghĩa chỉ sự giống nhau, đồng loạt cho động từ *"mở ra"*).',
              },
              {
                id: 'g7-van-c10-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Xác định biện pháp tu từ và nêu tác dụng trong câu: *"Đọc sách là trò chuyện với những bộ óc vĩ đại nhất của nhân loại."*',
                hintMd: 'So sánh + hoán dụ (*"những bộ óc"* chỉ các bậc hiền tài, nhà khoa học, nhà văn).',
                solutionMd: 'Sử dụng **so sánh** kết hợp **hoán dụ** (*"những bộ óc"* chỉ những con người tài năng, trí tuệ), làm nổi bật giá trị lớn lao của việc đọc sách trong việc tiếp thu tinh hoa tri thức nhân loại.',
              },
            ],
          },
          {
            id: 'g7-van-c10-l1-d2',
            typeName: 'Dạng 2: Trả lời câu hỏi thông điệp & kết nối cuộc sống (Đọc hiểu 1.0đ)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu rõ **1 thông điệp ý nghĩa nhất** bằng 1 câu trọn vẹn.',
              'Giải thích **vì sao** thông điệp ấy có ý nghĩa với bản thân (2–3 câu liên hệ hành động cụ thể).',
            ],
            examplePromptMd: 'Từ chặng đường đọc các tác phẩm lớp 7, hãy nêu một thông điệp ý nghĩa nhất về giá trị của sách đối với tuổi học trò và lí giải trong 3 câu.',
            exampleSolutionMd:
              'Thông điệp ý nghĩa nhất là: **Mỗi trang sách hay là một người thầy thầm lặng giúp ta trưởng thành**. Bởi sách không chỉ bồi đắp kiến thức khoa học mà còn dạy ta biết yêu thương, chia sẻ và sống có trách nhiệm hơn. Em sẽ duy trì thói quen đọc ít nhất 20 phút mỗi tối để làm giàu tâm hồn mình.',
            practiceItems: [
              {
                id: 'g7-van-c10-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Để làm tốt câu hỏi đọc hiểu *"Em có đồng tình với quan điểm... không? Vì sao?"*, cần trình bày tối thiểu mấy ý?',
                hintMd: 'Khẳng định quan điểm + ít nhất 2 lí lẽ ngắn gọn giải thích vì sao.',
                solutionMd: 'Cần trình bày đủ 2 phần: **(1) Nêu rõ lập trường** (*Em đồng tình / không đồng tình / đồng tình một phần*) và **(2) Đưa ra 2 lí lẽ thuyết phục** giải thích vì sao.',
              },
              {
                id: 'g7-van-c10-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Ghi mẫu 1 phiếu *"Nhật kí đọc sách"* ngắn (4 gạch đầu dòng) cho một cuốn sách em yêu thích (VD: *Dế Mèn phiêu lưu kí* hoặc *Đất rừng phương Nam*).',
                hintMd: 'Gồm: Tên sách & tác giả – Nhân vật ấn tượng – 1 chi tiết/câu văn hay – Bài học cho bản thân.',
                solutionMd: 'Gợi ý (*Đất rừng phương Nam* — Đoàn Giỏi):\n• Nhân vật ấn tượng: cậu bé An thông minh, giàu tình cảm và tía nuôi nhân hậu.\n• Chi tiết đắt giá: chuyến đi lấy mật ong giữa rừng U Minh đầy sức sống.\n• Bài học: trân trọng vẻ đẹp thiên nhiên quê hương và tình người hào sảng phương Nam.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đọc hiểu 7',
          title: 'Trả lời đọc hiểu bằng câu đầy đủ Chủ – Vị, tuyệt đối không viết cộc lốc!',
          standardTime: 'Bị trừ điểm trình bày',
          proTime: 'Trọn điểm 4/4đ Đọc hiểu',
          standardMd: 'Câu hỏi thông điệp chỉ ghi vỏn vẹn 3 chữ *"Hãy yêu thương"*.',
          proMd: 'Luôn viết đủ cấu trúc: *"Thông điệp có ý nghĩa nhất với em là... Bởi vì... Từ đó, em nhận thấy mình cần..."*!',
          traps: ['Trả lời câu hỏi *"Em có đồng tình không? Vì sao?"* mà quên ghi câu khẳng định lập trường ở dòng đầu.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c10-l1-q1',
            questionMd: 'Ngữ liệu đọc hiểu trong đề kiểm tra định kì theo Chương trình GDPT 2018 có đặc điểm nào?',
            options: ['Bắt buộc chép nguyên văn từ SGK', 'Là ngữ liệu mới ngoài SGK nhưng cùng thể loại đã học', 'Chỉ ra thơ Đường luật', 'Không có câu hỏi tiếng Việt'],
            correctIdx: 1,
            explainMd: 'GDPT 2018 đánh giá năng lực đọc hiểu trên ngữ liệu mới tương đương thể loại đã học, tránh học thuộc lòng văn mẫu.',
          },
        ],
      },
      {
        id: 'g7-van-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Tổng ôn kiểu bài Nghị luận xã hội & Phân tích nhân vật về trang sách yêu thích',
        titleCtst: 'Viết bài cảm nhận / nghị luận về sách và cuộc sống',
        estimatedMinutes: 4,
        summaryBullets: [
          'Hai kiểu bài làm văn trọng tâm nhất cuối năm Lớp 7: **(1) Nghị luận về một vấn đề đời sống** (tán thành/phản đối) và **(2) Phân tích đặc điểm nhân vật văn học**.',
          'Bài viết đạt điểm cao luôn hội tụ 3 tiêu chí: **Đúng kiểu bài & đủ bố cục**, **Lí lẽ – dẫn chứng sắc nét**, **Diễn đạt mạch lạc, giàu cảm xúc cá nhân**.',
          'Luôn dành 5 phút cuối giờ đọc lại soát lỗi chính tả, dấu câu và kiểm tra liên kết giữa các đoạn.',
        ],
        formulas: [
          { label: 'Thang phân bổ thời gian bài thi 90 phút', latex: '$\\text{Đọc hiểu (25p)} + \\text{Lập dàn ý (5p)} + \\text{Viết bài (55p)} + \\text{Soát lỗi (5p)}$', note: 'Không bao giờ viết mà không lập dàn ý 5 phút!' },
        ],
        problemTypes: [
          {
            id: 'g7-van-c10-l2-d1',
            typeName: 'Dạng 1: Chọn đúng kiểu bài & lập dàn ý nhanh trong 5 phút',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gạch chân từ khóa đề bài: *"tán thành/phản đối"* → Nghị luận đời sống; *"phân tích đặc điểm nhân vật"* → Nghị luận văn học; *"biểu cảm"* → Văn biểu cảm.',
              'Ghi nhanh 3 luận điểm chính + 2 dẫn chứng ra giấy nháp trước khi đặt bút viết.',
            ],
            examplePromptMd: 'Xác định kiểu bài và lập nhanh 3 ý Thân bài cho đề: *"Trình bày ý kiến của em về vai trò của việc đọc sách đối với học sinh hiện nay."*',
            exampleSolutionMd:
              'Kiểu bài: **Nghị luận xã hội (tán thành vai trò to lớn của việc đọc sách)**.\n• Ý 1: Giải thích đọc sách là gì và vì sao sách là kho tàng tri thức.\n• Ý 2: Phân tích 2 lợi ích (mở mang trí tuệ + bồi dưỡng tâm hồn) kèm dẫn chứng.\n• Ý 3: Phê phán thói lười đọc, lệ thuộc video ngắn và đề xuất thói quen đọc sách khoa học.',
            practiceItems: [
              {
                id: 'g7-van-c10-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đề bài *"Viết bài văn phân tích đặc điểm nhân vật Dế Mèn trong đoạn trích Bài học đường đời đầu tiên"* thuộc kiểu bài nào?',
                hintMd: 'Phân tích đặc điểm nhân vật trong tác phẩm văn học.',
                solutionMd: 'Thuộc kiểu bài **Nghị luận văn học — Phân tích đặc điểm nhân vật trong một tác phẩm văn học**.',
              },
              {
                id: 'g7-van-c10-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu sự khác nhau về **dẫn chứng** giữa bài *Phân tích nhân vật văn học* và bài *Nghị luận về vấn đề đời sống*.',
                hintMd: 'Một bên lấy chi tiết từ tác phẩm; một bên lấy sự việc, con người từ đời thực.',
                solutionMd: 'Bài *Phân tích nhân vật* lấy dẫn chứng là **chi tiết, lời nói, hành động trong tác phẩm văn học**; còn bài *Nghị luận đời sống* lấy bằng chứng từ **thực tế cuộc sống, lịch sử, xã hội**.',
              },
            ],
          },
          {
            id: 'g7-van-c10-l2-d2',
            typeName: 'Dạng 2: Nâng cấp Mở bài gián tiếp & Kết bài mở rộng ấn tượng',
            level: 'NANG_CAO',
            methodSteps: [
              'Mở bài gián tiếp: dẫn từ một câu danh ngôn, một hình ảnh ẩn dụ hoặc thực tế đời sống rồi nối mượt vào vấn đề.',
              'Kết bài mở rộng: khẳng định lại luận đề + gửi gắm thông điệp hành động tích cực cho bản thân và mọi người.',
            ],
            examplePromptMd: 'Viết Mở bài gián tiếp (3–4 câu) cho bài nghị luận về giá trị của việc đọc sách.',
            exampleSolutionMd:
              'Nhà văn M. Go-rơ-ki từng khẳng định: *"Sách mở rộng trước mắt tôi những chân trời mới."* Thật vậy, giữa kỉ nguyên số đầy biến động, việc giữ gìn thói quen đọc sách vẫn mang giá trị vô cùng to lớn đối với mỗi học sinh. Em hoàn toàn tán thành quan điểm cho rằng đọc sách chính là chiếc chìa khóa bền vững giúp tuổi trẻ mở mang tri thức và hoàn thiện nhân cách.',
            practiceItems: [
              {
                id: 'g7-van-c10-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 Kết bài mở rộng (3 câu) cho bài nghị luận về thói quen đọc sách của học sinh lớp 7.',
                hintMd: 'Khẳng định lại giá trị sách + lời kêu gọi hành động thiết thực.',
                solutionMd: 'Gợi ý: Tóm lại, sách mãi là người bạn đồng hành tin cậy nuôi dưỡng trí tuệ và tâm hồn con người. Ngay từ hôm nay, mỗi học sinh hãy tắt bớt màn hình giải trí vô bổ, dành những phút giây tĩnh lặng bên trang sách hay. Chắc chắn những hạt mầm tri thức ấy sẽ nở hoa rực rỡ trên hành trình trưởng thành của chúng ta.',
              },
              {
                id: 'g7-van-c10-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao trích dẫn 1 câu danh ngôn ngắn gọn, chính xác (như câu nói của M. Go-rơ-ki hoặc Lênin) ở Mở bài giúp bài nghị luận gây thiện cảm ngay từ dòng đầu?',
                hintMd: 'Tăng chiều sâu văn hóa, tạo độ tin cậy và dẫn dắt tự nhiên vào luận điểm.',
                solutionMd: 'Trích dẫn danh ngôn chuẩn xác giúp mở bài **tự nhiên, giàu chiều sâu văn hóa**, đồng thời tạo điểm tựa uy tín cho quan điểm người viết sắp triển khai.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thi HK2 Văn 7',
          title: 'Dành 5 phút lập dàn ý xương sống — viết nhanh hơn, không bao giờ lạc đề!',
          standardTime: 'Viết lan man rồi thiếu giờ',
          proTime: 'Đủ ý, chặt chẽ 9+',
          standardMd: 'Đọc đề xong đặt bút viết ngay → giữa bài hết ý hoặc quên Kết bài.',
          proMd: 'Gạch nháp 4 dòng (MB – 2/3 luận điểm TB – KB) trong 5 phút, căn giờ viết mỗi phần đều tay và chừa 5 phút soát lỗi chính tả!',
          traps: ['Chép văn mẫu học thuộc không khớp yêu cầu cụ thể của đề thi mới.'],
        },
        quickChecks: [
          {
            id: 'g7-van-c10-l2-q1',
            questionMd: 'Bước nào nên thực hiện NGAY SAU KHI đọc kĩ đề bài làm văn?',
            options: ['Viết luôn Mở bài thật dài', 'Xác định kiểu bài, vấn đề nghị luận và lập dàn ý ngắn ra nháp', 'Nộp bài sớm', 'Đếm số dòng giấy thi'],
            correctIdx: 1,
            explainMd: 'Phân tích đề và lập dàn ý ngắn giúp bài viết đúng trọng tâm, đủ ý và bố cục chặt chẽ.',
          },
        ],
      },
    ],
  },
]
