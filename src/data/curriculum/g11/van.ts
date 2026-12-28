import type { CurriculumChapter } from '@/types/curriculum'

export const G11_VAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — BÀI 1 ====================
  {
    id: 'g11-van-c1',
    grade: 11,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Bài 1: Câu chuyện và điểm nhìn trong truyện kể',
    titleCtst: 'Thông điệp từ thiên nhiên & Hành trang vào tương lai (Truyện ngắn hiện đại)',
    ctstRef: 'Bài 2 & 3 · CTST Ngữ văn 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-van-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Điểm nhìn nghệ thuật, Lời người kể chuyện & Lời nhân vật',
        titleCtst: 'Phân tích ngôi kể, điểm nhìn trần thuật & diễn biến tâm lí truyện ngắn',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Phân biệt Câu chuyện vs Truyện kể:** *Câu chuyện* là chuỗi sự kiện theo trật tự thời gian tự nhiên; *Truyện kể* là cách nhà văn tổ chức, đảo mạch thời gian, chọn điểm nhìn để kể lại câu chuyện ấy.',
          '**Dịch chuyển điểm nhìn (Ngôi thứ ba hạn tri / toàn tri):** Điểm nhìn bên ngoài (quan sát hành động) kết hợp điểm nhìn bên trong (nhập vào nội tâm nhân vật — như bà cụ Tứ trong *Vợ nhặt*, Chí Phèo sau bát cháo hành) tạo tính **đa thanh** sâu sắc.',
          '**Lời nửa trực tiếp:** Sự hòa quyện giữa giọng người kể chuyện và suy nghĩ, cảm xúc thầm kín của nhân vật (không đặt trong ngoặc kép).',
        ],
        formulas: [
          { label: 'Công thức trả lời câu hỏi Điểm nhìn (Đọc hiểu 1,0đ)', latex: '$\\text{Gọi tên điểm nhìn} + \\text{Bằng chứng ngữ liệu} + \\text{Tác dụng (khách quan / đào sâu tâm lí)}$', note: 'Nêu rõ có sự dịch chuyển điểm nhìn hay không!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c1-l1-d1',
            typeName: 'Dạng 1: Xác định ngôi kể, điểm nhìn trần thuật & tác dụng dịch chuyển điểm nhìn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định ngôi kể (ngôi 1 xưng "tôi" hay ngôi 3 giấu mình) và vị trí quan sát (bên ngoài hay bên trong tâm lí nhân vật).',
              'Nêu 2 tác dụng nghệ thuật: (1) giúp câu chuyện khách quan, đa chiều; (2) soi chiếu sâu sắc thế giới nội tâm và thái độ nhân đạo của tác giả.',
            ],
            examplePromptMd: 'Trong đoạn bà cụ Tứ nhìn con dâu mới (*Vợ nhặt* – Kim Lân), điểm nhìn có sự dịch chuyển thế nào và tác dụng ra sao?',
            exampleSolutionMd:
              '• **Dịch chuyển:** Từ điểm nhìn **bên ngoài** (người kể tả dáng vẻ lọng khọng, ngạc nhiên) sang điểm nhìn **bên trong** (nỗi tủi cực, thương con và niềm hi vọng thầm lặng của bà cụ Tứ).\n• **Tác dụng:** Khắc họa sống động tình mẫu tử sâu nặng và vẻ đẹp nhân bản trong nạn đói 1945.',
            practiceItems: [
              {
                id: 'g11-van-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong *Chí Phèo* (Nam Cao), khi người kể chuyện viết: "Hắn thấy lòng mơ hồ buồn... Chao ôi là buồn!", tác giả đang sử dụng điểm nhìn bên trong hay bên ngoài? (Nhập `bên trong` hoặc `bên ngoài`)',
                hintMd: 'Miêu tả trực tiếp cảm xúc nội tâm thầm kín của nhân vật.',
                expectedAnswer: 'bên trong',
                solutionMd: 'Tác giả sử dụng điểm nhìn **bên trong** (kết hợp lời nửa trực tiếp) để bộc lộ sự thức tỉnh nhân tính của Chí Phèo.',
              },
              {
                id: 'g11-van-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 tác dụng của việc kết hợp lời người kể chuyện và lời nhân vật (độc thoại nội tâm) trong truyện ngắn hiện đại.',
                hintMd: 'Gợi ý: (1) khắc họa tính cách/tâm lí đa chiều; (2) tạo giọng điệu đa thanh, sinh động.',
                solutionMd: '(1) Phơi bày trực tiếp diễn biến tâm lí phức tạp, mâu thuẫn nội tâm của nhân vật; (2) Tạo giọng điệu trần thuật đa thanh, chân thực, xóa nhòa khoảng cách giữa người đọc và nhân vật.',
              },
            ],
          },
          {
            id: 'g11-van-c1-l1-d2',
            typeName: 'Dạng 2: Phân tích tình huống truyện độc đáo & Chi tiết nghệ thuật đắt giá',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gọi tên tình huống (nghịch lí / éo le / nhận thức) và chỉ ra sự đối lập làm bật chủ đề.',
              'Bám 1–2 chi tiết trung tâm (bát cháo hành, nồi chè khoán, lá cờ đỏ) để giải mã ý nghĩa tư tưởng – nhân đạo.',
            ],
            examplePromptMd: 'Phân tích ngắn gọn ý nghĩa chi tiết "bát cháo hành" Thị Nở nấu cho Chí Phèo.',
            exampleSolutionMd:
              'Bát cháo hành là biểu tượng của tình yêu thương mộc mạc, lần đầu Chí được cho mà không phải cướp giật $\\Rightarrow$ đánh thức phần người lương thiện, khơi dậy khát khao hoàn lương và đẩy bi kịch bị từ chối quyền làm người lên đỉnh điểm.',
            practiceItems: [
              {
                id: 'g11-van-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tình huống anh Tràng "nhặt" được vợ chỉ bằng bốn bát bánh đúc giữa nạn đói 1945 trong *Vợ nhặt* chứa đựng nghịch lí giữa cái đói/cái chết với điều gì?',
                hintMd: 'Nghĩ về khát vọng sống, tình người và hạnh phúc gia đình.',
                solutionMd: 'Chứa đựng nghịch lí giữa thảm cảnh đói khát, cái chết cận kề với **khát vọng sống, khát vọng hạnh phúc và tình người đùm bọc** mãnh liệt của người lao động nghèo.',
              },
              {
                id: 'g11-van-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao việc mở đầu truyện *Chí Phèo* bằng tiếng chửi (đảo trật tự thời gian) lại hấp dẫn hơn cách kể tuần tự từ lúc Chí mới sinh?',
                hintMd: 'Nhấn mạnh ngay hậu quả bi kịch, kích thích tò mò về nguyên nhân.',
                solutionMd: 'Mở đầu trực diện bằng tiếng chửi bất thường tạo ấn tượng mạnh về bi kịch bị cự tuyệt giao tiếp, kích thích người đọc truy tìm nguyên nhân xã hội đã biến người nông dân hiền lành thành "con quỷ dữ".',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 45s · Khung đọc hiểu Truyện mới ngoài SGK',
          title: 'Soi ngay 4 chốt: Ngôi kể – Điểm nhìn – Tình huống – Chi tiết chốt!',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Tóm tắt lại toàn bộ cốt truyện dài dòng mà không chạm tới nghệ thuật trần thuật.',
          proMd: 'Trong đề thi GDPT 2018 ngữ liệu hoàn toàn mới, chấm điểm cực cao cho từ khóa **điểm nhìn bên trong/bên ngoài**, **dịch chuyển điểm nhìn**, **lời nửa trực tiếp** và **chi tiết nghệ thuật**!',
          traps: [
            'Kể lể cốt truyện thay vì phân tích nghệ thuật tổ chức điểm nhìn.',
            'Nhầm ngôi thứ ba toàn tri (biết tuốt mọi nhân vật) với ngôi thứ ba hạn tri (chỉ đi theo điểm nhìn 1 nhân vật).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c1-l1-q1',
            questionMd: 'Yếu tố nào sau đây thuộc phạm trù **truyện kể** (cách tổ chức nghệ thuật) chứ không phải **câu chuyện** thuần túy?',
            options: ['Nhân vật chính', 'Sự kiện xảy ra theo thứ tự thời gian tự nhiên', 'Sự đảo mạch thời gian và dịch chuyển điểm nhìn trần thuật', 'Bối cảnh lịch sử ngoài đời thực'],
            correctIdx: 2,
            explainMd: 'Truyện kể là nghệ thuật trần thuật, thể hiện qua trật tự kể, ngôi kể, điểm nhìn và giọng điệu.',
          },
        ],
      },
      {
        id: 'g11-van-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Nghị luận phân tích, đánh giá một tác phẩm truyện',
        titleCtst: 'Viết văn bản nghị luận về một tác phẩm truyện (Chủ đề & Nghệ thuật kể chuyện)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Trọng tâm NLVH truyện 11:** Không chỉ phân tích nhân vật mà phải gắn chặt **chủ đề** với **đặc sắc nghệ thuật kể chuyện** (tình huống, điểm nhìn, ngôi kể, ngôn ngữ trần thuật).',
          '**Cấu trúc Thân bài 4 đoạn sắc nét:** (1) Khái quát cốt truyện & tình huống; (2) Phân tích hệ thống nhân vật / chủ đề qua dẫn chứng tinh; (3) Đánh giá nghệ thuật trần thuật (điểm nhìn, giọng điệu, chi tiết); (4) Khẳng định giá trị tư tưởng & liên hệ.',
        ],
        formulas: [
          { label: 'Công thức 1 đoạn phân tích NLVH (PEEL)', latex: '$\\text{Luận điểm (P)} \\to \\text{Dẫn chứng tinh (E)} \\to \\text{Phân tích nghệ thuật (E)} \\to \\text{Chốt chủ đề (L)}$', note: 'Tránh diễn xuôi cốt truyện!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c1-l2-d1',
            typeName: 'Dạng 1: Lập dàn ý và viết đoạn phân tích chủ đề – nghệ thuật truyện ngắn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Mở bài trực tiếp giới thiệu tác giả, tác phẩm và vấn đề nghị luận (2–3 câu gọn sắc).',
              'Mỗi luận điểm thân bài chọn 2–3 chi tiết/câu văn đắt nhất để "mổ xẻ" từ ngữ và điểm nhìn.',
            ],
            examplePromptMd: 'Viết câu chủ đề (luận điểm) cho đoạn văn phân tích nghệ thuật trần thuật trong một truyện ngắn viết về người lao động nghèo.',
            exampleSolutionMd:
              '*"Không chỉ lay động người đọc ở cốt truyện giàu tính nhân bản, sức ám ảnh của tác phẩm còn bắt nguồn từ nghệ thuật trần thuật tinh tế với sự dịch chuyển linh hoạt giữa điểm nhìn bên ngoài và điểm nhìn bên trong."*',
            practiceItems: [
              {
                id: 'g11-van-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài NLVH phân tích tác phẩm truyện, ngoài việc phân tích nhân vật và chủ đề, yếu tố hình thức nào bắt buộc phải đánh giá để đạt điểm tối đa?',
                hintMd: 'Gắn với đặc trưng thể loại truyện kể lớp 11.',
                solutionMd: 'Phải đánh giá **nghệ thuật kể chuyện**: tình huống truyện, ngôi kể, điểm nhìn trần thuật, cách xây dựng chi tiết tiêu biểu và ngôn ngữ đối thoại/độc thoại nội tâm.',
              },
              {
                id: 'g11-van-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 đoạn ngắn (3–4 câu) phân tích tác dụng của một chi tiết nhỏ bất ngờ ở cuối truyện ngắn (ví dụ: hình ảnh lá cờ đỏ bay phấp phới cuối *Vợ nhặt*).',
                hintMd: 'Nêu chi tiết $\\to$ giá trị biểu tượng $\\to$ chiều sâu tư tưởng lạc quan.',
                solutionMd: 'Chi tiết "đám người đói và lá cờ đỏ bay phấp phới" khép lại *Vợ nhặt* tạo nên một kết thúc mở đầy ám ảnh. Từ bóng tối nạn đói, ánh sáng cách mạng và niềm tin đổi đời bừng lên trong tâm trí anh Tràng. Nhờ chi tiết đắt giá ấy, tác phẩm vượt khỏi bức tranh bi thảm để ngân vang giá trị nhân đạo mới mẻ.',
              },
            ],
          },
          {
            id: 'g11-van-c1-l2-d2',
            typeName: 'Dạng 2: Đánh giá thông điệp & Liên hệ mở rộng (Nâng cao điểm sáng tạo)',
            level: 'NANG_CAO',
            methodSteps: [
              'Đặt tác phẩm trong bối cảnh thời đại ra đời và soi chiếu với giá trị nhân sinh hôm nay.',
              'So sánh nhanh (2–3 câu) với 1 tác phẩm cùng đề tài để làm bật phong cách riêng của nhà văn.',
            ],
            examplePromptMd: 'Viết 3 câu liên hệ nâng cao khi kết thúc phần phân tích vẻ đẹp tình người trong nạn đói (*Vợ nhặt*).',
            exampleSolutionMd:
              'Nếu Nam Cao nhìn thấy nỗi đau bị hủy hoại nhân hình trong bóng tối thực dân, thì Kim Lân lại phát hiện ánh sáng tình người lấp lánh ngay trên bờ vực cái chết. Tác phẩm nhắc nhở thế hệ trẻ hôm nay rằng trong mọi nghịch cảnh, lòng trắc ẩn và khát vọng hướng về ánh sáng luôn là điểm tựa bền vững nhất của con người.',
            practiceItems: [
              {
                id: 'g11-van-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hãy nêu 1 câu dẫn dắt chuyển đoạn mượt mà từ phần phân tích nội dung nhân vật sang phần đánh giá nghệ thuật trần thuật.',
                hintMd: 'Dùng cặp quan hệ "Không chỉ... mà còn..." hoặc khẳng định nội dung tỏa sáng nhờ hình thức.',
                solutionMd: '*"Chiều sâu nhân đạo của câu chuyện sẽ khó chạm tới trái tim bạn đọc trọn vẹn đến thế nếu thiếu đi tài năng tổ chức điểm nhìn và ngôn ngữ trần thuật giàu sức gợi của tác giả."*',
              },
              {
                id: 'g11-van-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một lỗi sai kinh điển khiến bài NLVH truyện chỉ đạt mức trung bình (5–6 điểm) là gì? Nêu cách khắc phục.',
                hintMd: 'Liên quan đến việc tóm tắt lại cốt truyện.',
                solutionMd: 'Lỗi **diễn xuôi/kể lại cốt truyện** mà thiếu phân tích nghệ thuật. Cách khắc phục: mỗi lần trích 1 chi tiết phải dừng lại hỏi "Tác giả dùng từ gì, điểm nhìn nào, nhằm bộc lộ nỗi niềm/chủ đề gì?".',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 45s · Công thức "Trích ít – Bình sâu"',
          title: 'Trích dẫn tối đa 1 câu/cụm từ đắt rồi "bổ dọc" ngôn từ, điểm nhìn!',
          standardTime: '45 phút',
          proTime: '25 phút',
          standardMd: 'Chép nguyên đoạn văn dài 5–6 dòng rồi chỉ nhận xét chung chung "rất hay, rất cảm động".',
          proMd: 'Lồng ghép trích dẫn ngắn trong ngoặc kép vào ngay câu văn của mình, nhấn mạnh từ khóa **nghệ thuật trần thuật, điểm nhìn, chi tiết biểu tượng**!',
          traps: [
            'Mở bài dài dòng lan man không giới thiệu tên tác phẩm và yêu cầu của đề.',
            'Quên đoạn đánh giá khái quát nghệ thuật trước khi kết bài.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c1-l2-q1',
            questionMd: 'Mục tiêu quan trọng nhất của bài văn nghị luận phân tích một tác phẩm truyện là:',
            options: [
              'Kể lại thật đầy đủ mọi sự việc trong truyện từ đầu đến cuối',
              'Làm sáng tỏ chủ đề, giá trị tư tưởng gắn liền với đặc sắc nghệ thuật kể chuyện',
              'Viết lại tiểu sử cuộc đời tác giả thật chi tiết',
              'Chỉ nêu cảm xúc cá nhân mà không cần dẫn chứng từ văn bản',
            ],
            correctIdx: 1,
            explainMd: 'NLVH truyện cần kết hợp hài hòa giữa phân tích nội dung chủ đề và đánh giá đặc sắc nghệ thuật trần thuật dựa trên dẫn chứng xác thực.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 2 ====================
  {
    id: 'g11-van-c2',
    grade: 11,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 2,
    titleKntt: 'Bài 2: Cấu tứ và hình ảnh trong thơ trữ tình',
    titleCtst: 'Cấu tứ, hình ảnh và yếu tố tượng trưng trong thơ trữ tình',
    ctstRef: 'Bài 6 · CTST Ngữ văn 11 (Tập 2)',
    lessons: [
      {
        id: 'g11-van-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Cấu tứ, Hình ảnh & Yếu tố tượng trưng trong thơ',
        titleCtst: 'Nhận diện cấu tứ, mạch cảm xúc & hình ảnh biểu tượng trong thơ trữ tình',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Cấu tứ trong thơ:** Cách triển khai, tổ chức mạch cảm xúc và hệ thống hình ảnh độc đáo làm xương sống cho toàn bài thơ (VD: cấu tứ tương ứng giữa tiếng hò ngoài đồng và nỗi nhớ trong tù ở *Nhớ đồng*; cấu tứ cổ điển–hiện đại trước dòng sông mênh mông ở *Tràng giang*).',
          '**Yếu tố tượng trưng:** Hình ảnh cụ thể (củi một cành khô, khói hoàng hôn, cánh chim nghiêng bóng) mang ý nghĩa gợi mở đa tầng về thân phận con người, vũ trụ và nỗi cô đơn hiện hữu.',
          '**Thủ pháp nghệ thuật thơ:** Đối lập, điệp từ, từ láy tượng thanh/tượng hình, lấy động tả tĩnh, câu hỏi tu từ, gieo vần và ngắt nhịp.',
        ],
        formulas: [
          { label: 'Công thức giải mã Hình ảnh tượng trưng', latex: '$\\text{Nghĩa tả thực (bề mặt)} + \\text{Nghĩa biểu tượng (chiều sâu tâm trạng)} + \\text{Tác dụng thẩm mĩ}$', note: 'Luôn phân tích đủ 2 tầng nghĩa!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c2-l1-d1',
            typeName: 'Dạng 1: Xác định thể thơ, mạch cảm xúc, cấu tứ & hình ảnh biểu tượng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số tiếng/dòng để gọi đúng thể thơ (thất ngôn, ngũ ngôn, lục bát, tự do) và xác định chủ thể trữ tình (ẩn hay lộ diện).',
              'Truy tìm sợi dây liên kết các khổ thơ (tương đồng, đối lập, vận động không gian–thời gian) để gọi tên cấu tứ.',
            ],
            examplePromptMd: 'Chỉ ra 2 tầng nghĩa của hình ảnh *"Củi một cành khô lạc mấy dòng"* (*Tràng giang* – Huy Cận).',
            exampleSolutionMd:
              '• **Nghĩa tả thực:** Một cành củi khô nhỏ bé trôi dạt vô định trên mặt sông rộng lớn.\n• **Nghĩa tượng trưng:** Thân phận con người nhỏ bé, cô đơn, bơ vơ giữa dòng đời mênh mông trước Cách mạng tháng Tám.',
            practiceItems: [
              {
                id: 'g11-van-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bài thơ *Tràng giang* của Huy Cận được viết theo thể thơ nào? (Nhập `bảy chữ` hoặc `lục bát`)',
                hintMd: 'Mỗi dòng gồm 7 tiếng, chia thành 4 khổ thơ.',
                expectedAnswer: 'bảy chữ',
                solutionMd: '*Tràng giang* viết theo thể thơ **bảy chữ** (thất ngôn hiện đại).',
              },
              {
                id: 'g11-van-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu tác dụng của cặp từ láy *"điệp điệp"* và *"song song"* trong khổ 1 *Tràng giang* ("Sóng gợn tràng giang buồn điệp điệp / Con thuyền xuôi mái nước song song").',
                hintMd: 'Phân tích cả giá trị gợi hình, nhạc điệu và tâm trạng.',
                solutionMd: 'Tạo nhạc điệu trầm buồn, mênh mang; gợi hình ảnh sóng nối tiếp vô tận và hai đường nước song song không bao giờ gặp gỡ, qua đó khắc sâu nỗi buồn sầu chia lìa, cô đơn trùng điệp.',
              },
            ],
          },
          {
            id: 'g11-van-c2-l1-d2',
            typeName: 'Dạng 2: Phân tích biện pháp tu từ & Giọng điệu trữ tình',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gọi đúng tên biện pháp tu từ và chỉ rõ từ ngữ biểu hiện trong câu thơ.',
              'Tách 2 ý tác dụng: (1) Nghệ thuật (tăng tính biểu cảm, nhịp điệu, sinh động); (2) Nội dung (khắc họa cảnh vật/tâm trạng nào của tác giả).',
            ],
            examplePromptMd: 'Phân tích tác dụng của biện pháp điệp cấu trúc *"Đâu những..."* trong bài *Nhớ đồng* (Tố Hữu).',
            exampleSolutionMd:
              'Điệp cấu trúc kết hợp câu hỏi tu từ tạo nhịp điệu da diết, khắc khoải; diễn tả nỗi nhớ quay quắt đồng quê, con người lao động và khát khao tự do cháy bỏng của người chiến sĩ trẻ trong lao tù.',
            practiceItems: [
              {
                id: 'g11-van-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi phân tích tác dụng của một biện pháp tu từ trong bài thi Đọc hiểu Ngữ văn, cần đảm bảo tối thiểu mấy phương diện tác dụng (nghệ thuật và nội dung)?',
                hintMd: 'Luôn trả lời đủ cả tác dụng về hình thức nghệ thuật và ý nghĩa nội dung.',
                expectedAnswer: '2',
                solutionMd: 'Cần nêu đủ **2** phương diện: tác dụng nghệ thuật (tạo nhịp điệu, tăng sức gợi hình/gợi cảm) và tác dụng nội dung (làm nổi bật cảnh sắc, tình cảm, tư tưởng).',
              },
              {
                id: 'g11-van-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Giải thích vì sao câu thơ *"Không khói hoàng hôn cũng nhớ nhà"* (*Tràng giang*) vừa mang màu sắc Đường thi cổ điển vừa mang nét hiện đại.',
                hintMd: 'Liên hệ bài *Hoàng Hạc lâu* của Thôi Hiệu.',
                solutionMd: 'Huy Cận vận dụng thi liệu cổ điển của Thôi Hiệu (*Yên ba giang thượng sử nhân sầu*) nhưng nâng lên một bậc cảm xúc: không cần khói sóng gợi nhắc, nỗi nhớ quê hương đất nước vẫn thường trực sâu thẳm trong lòng cái tôi Thơ mới hiện đại.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 30s · Bóc tách thơ bằng 3 lớp "Thanh – Hình – Tình"',
          title: 'Phân tích thơ không bao giờ bí ý nhờ trục Thanh điệu – Hình ảnh – Tâm tình!',
          standardTime: '15 phút',
          proTime: '4 phút',
          standardMd: 'Diễn xuôi từng dòng thơ thành văn xuôi khiến bài viết nhạt nhẽo.',
          proMd: 'Nhìn 1 khổ thơ, quét ngay 3 điểm: (1) **Thanh/Nhịp** (nhịp chẵn/lẻ, từ láy, điệp âm); (2) **Hình** (hình ảnh thực + biểu tượng, tương phản sáng–tối/lớn–nhỏ); (3) **Tình** (tâm trạng và tư tưởng nhân văn)!',
          traps: [
            'Nhầm thể thơ 7 chữ hiện đại với thơ thất ngôn bát cú Đường luật (phải kiểm tra luật bằng trắc và cấu trúc 8 câu!).',
            'Chỉ gọi tên biện pháp tu từ mà quên chỉ rõ từ ngữ mang biện pháp đó.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c2-l1-q1',
            questionMd: 'Khái niệm **cấu tứ** trong thơ trữ tình dùng để chỉ:',
            options: [
              'Số chữ trên mỗi dòng thơ',
              'Cách tổ chức, triển khai mạch cảm xúc và hệ thống hình ảnh độc đáo xuyên suốt bài thơ',
              'Tên các biện pháp tu từ so sánh, ẩn dụ',
              'Hoàn cảnh ra đời của tác phẩm',
            ],
            correctIdx: 1,
            explainMd: 'Cấu tứ là ý đồ nghệ thuật chi phối cách xây dựng mạch cảm xúc, hình ảnh và bố cục toàn bài thơ.',
          },
        ],
      },
      {
        id: 'g11-van-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Nghị luận phân tích, đánh giá một tác phẩm thơ (Cấu tứ & Hình ảnh)',
        titleCtst: 'Viết bài văn nghị luận phân tích cấu tứ và hình ảnh bài thơ trữ tình',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Lối đi chuẩn đề THPT 2025–2027:** Phân tích bài thơ/đoạn thơ (ngữ liệu ngoài SGK) theo mạch **cấu tứ – hình ảnh – ngôn từ – cảm xúc**, không tách rời nội dung và hình thức.',
          '**Kĩ năng "bổ ngang" vs "bổ dọc":** Bài thơ ngắn (3–4 khổ) nên bổ dọc theo mạch cảm xúc từng khổ kết hợp chốt 1 đoạn tổng đánh giá cấu tứ & ngôn ngữ nghệ thuật.',
        ],
        formulas: [
          { label: 'Dàn ý NLVH Thơ 5 bước chuẩn', latex: '$\\text{MB} \\to \\text{1. Cấu tứ chung} \\to \\text{2. Mạch hình ảnh & cảm xúc} \\to \\text{3. Đặc sắc ngôn từ/nhịp} \\to \\text{KB}$', note: 'Đan xen trích thơ ngắn vào từng câu bình!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c2-l2-d1',
            typeName: 'Dạng 1: Viết mở bài và đoạn phân tích hình ảnh thơ giàu chất tượng trưng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Mở bài dẫn từ đặc trưng thơ trữ tình (tiếng nói của cảm xúc và hình ảnh) $\\to$ giới thiệu tác phẩm và trọng tâm đề.',
              'Trong mỗi đoạn phân tích, chỉ ra từ ngữ tạo hình (động từ, tính từ, từ láy) trước khi bình luận tâm trạng.',
            ],
            examplePromptMd: 'Viết đoạn mở bài ngắn (3 câu) cho đề phân tích cấu tứ và hình ảnh bài thơ *Tràng giang* (Huy Cận).',
            exampleSolutionMd:
              'Thơ ca đích thực luôn bắt đầu từ những rung động sâu thẳm trước thiên nhiên và kiếp người. Với *Tràng giang*, Huy Cận đã kiến tạo một cấu tứ độc đáo giao hòa giữa cổ điển Đường thi và nỗi sầu vạn cổ của cái tôi Thơ mới. Hệ thống hình ảnh giàu sức gợi của bài thơ đã vẽ nên bức tranh sông nước mênh mông ẩn chứa tình yêu quê hương thiết tha.',
            practiceItems: [
              {
                id: 'g11-van-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi phân tích một đoạn thơ 4 câu, cách trích dẫn nào đạt hiệu quả thẩm mĩ cao nhất: chép cả 4 câu một lượt rồi bình chung, hay trích từng cụm từ đắt lồng vào phân tích?',
                hintMd: 'Gắn chặt từng từ ngữ đặc sắc với giá trị biểu đạt.',
                solutionMd: 'Nên giới thiệu tổng quát đoạn thơ rồi **trích lồng ghép từng từ ngữ, hình ảnh đắt giá** vào câu văn phân tích để "chạm" đúng mạch nghệ thuật của câu thơ.',
              },
              {
                id: 'g11-van-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 3–4 câu phân tích hình ảnh tương phản giữa cái nhỏ bé và cái vô cùng trong thơ trữ tình.',
                hintMd: 'Lấy ví dụ cánh chim nhỏ / cành củi khô giữa bầu trời, dòng sông rộng.',
                solutionMd: 'Bằng thủ pháp đối lập quy mô, nhà thơ đặt hình ảnh nhỏ nhoi, mong manh của sự vật cạnh không gian sông nước, bầu trời vô tận. Sự tương phản ấy không chỉ mở rộng biên độ bức tranh thiên nhiên mà còn làm nổi bật cảm giác bé nhỏ, cô đơn nhưng khao khát giao cảm của con người trước vũ trụ.',
              },
            ],
          },
          {
            id: 'g11-van-c2-l2-d2',
            typeName: 'Dạng 2: Viết đoạn đánh giá cấu tứ & Thông điệp nhân văn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Khái quát sự độc đáo trong cách tổ chức cấu tứ (mạch đối xứng, tương ứng, hay vòng tròn).',
              'Khẳng định giá trị bồi đắp tâm hồn của bài thơ với người đọc hôm nay.',
            ],
            examplePromptMd: 'Viết 3 câu đánh giá thành công nghệ thuật của cấu tứ thơ.',
            exampleSolutionMd:
              'Sức sống bền bỉ của thi phẩm trước hết đến từ cấu tứ chặt chẽ mà phóng khoáng, đưa cảm xúc đi từ ngoại cảnh đến chiều sâu nội tâm. Ngôn ngữ thơ cô đọng, giàu nhạc tính và hình ảnh mang tính tượng trưng đa nghĩa đã biến nỗi niềm riêng tư thành tiếng lòng đồng điệu của nhiều thế hệ.',
            practiceItems: [
              {
                id: 'g11-van-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 tiêu chí quan trọng để nhận xét về **ngôn ngữ thơ** trong đoạn đánh giá nghệ thuật.',
                hintMd: 'Chú ý tính cô đọng, nhạc điệu, hình ảnh gợi cảm.',
                solutionMd: '(1) Tính hàm súc, giàu sức tạo hình và biểu tượng; (2) Giàu nhạc tính thể hiện qua vần, nhịp, thanh điệu và từ láy.',
              },
              {
                id: 'g11-van-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Làm thế nào để mở rộng, nâng cao phần kết bài NLVH thơ mà không bị sáo rỗng?',
                hintMd: 'Gắn tiếng thơ với đời sống tinh thần người đọc hoặc trích 1 nhận định lí luận văn học ngắn.',
                solutionMd: 'Khẳng định lại vẻ đẹp cấu tứ và hình ảnh, đồng thời nêu tác động thanh lọc tâm hồn của bài thơ (gợi nhớ nhận định: *"Thơ là tiếng nói của tâm hồn đi tìm những tâm hồn đồng điệu"*).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 30s · 3 câu lí luận văn học về Thơ dễ áp dụng mọi đề',
          title: 'Bỏ túi câu dẫn về Thơ để mở bài và kết bài ăn trọn điểm sáng tạo!',
          standardTime: '45 phút',
          proTime: '25 phút',
          standardMd: 'Mở bài kiểu mòn cũ: "Trong nền văn học Việt Nam, nhà thơ X là một nhà thơ nổi tiếng...".',
          proMd: 'Dẫn ngắn từ bản chất thơ (*"Thơ là sự kết tinh của cảm xúc và hình ảnh biểu tượng"* – hoặc *"Cấu tứ là đôi cánh đưa hình ảnh thơ chạm tới chiều sâu nhân sinh"*) rồi vào thẳng tác phẩm!',
          traps: [
            'Chép sai lời thơ khi trích dẫn (cần đối chiếu kĩ ngữ liệu đề cho!).',
            'Bình luận tràn lan ngoài văn bản mà không bám hệ thống hình ảnh của bài thơ.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c2-l2-q1',
            questionMd: 'Yếu tố nào giúp đoạn văn phân tích thơ tránh được lỗi **diễn xuôi**?',
            options: [
              'Kể lại nội dung từng dòng thơ bằng ngôn ngữ thường ngày',
              'Chỉ ra và giải mã tín hiệu nghệ thuật (từ ngữ, nhịp điệu, hình ảnh, biện pháp tu từ)',
              'Viết thật dài trên 2 trang giấy',
              'Tránh trích dẫn bất kì từ nào trong bài thơ',
            ],
            correctIdx: 1,
            explainMd: 'Bám sát tín hiệu nghệ thuật (từ đắt, nhịp, thanh, tu từ) là chìa khóa để bình thơ sâu sắc.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 3 ====================
  {
    id: 'g11-van-c3',
    grade: 11,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 3,
    titleKntt: 'Bài 3: Cấu trúc của văn bản nghị luận',
    titleCtst: 'Nghị luận xã hội & Nghị luận văn học (Cấu trúc lập luận)',
    ctstRef: 'Bài 4 · CTST Ngữ văn 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-van-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Luận đề, Luận điểm, Lí lẽ – Bằng chứng & Yếu tố biểu cảm',
        titleCtst: 'Cấu trúc văn bản nghị luận (*Cầu hiền chiếu*, *Tôi có một ước mơ*, *Một thời đại trong thi ca*)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Cấu trúc 3 tầng văn bản nghị luận:** **Luận đề** (vấn đề trung tâm bao trùm) $\\to$ **Luận điểm** (các ý kiến chính triển khai luận đề) $\\to$ **Lí lẽ & Bằng chứng** (căn cứ thuyết phục).',
          '**Yếu tố bổ trợ trong nghị luận:** Biểu cảm, tự sự, miêu tả giúp bài nghị luận không khô khan mà lay động lòng người (như giọng thiết tha của Ngô Thì Nhậm trong *Cầu hiền chiếu*, điệp khúc *"Tôi có một ước mơ"* của Martin Luther King).',
          '**Cách tổ chức lập luận:** Diễn dịch, quy nạp, tổng–phân–hợp, kết hợp **lập luận bác bỏ / phản đề** để tăng sức thuyết phục.',
        ],
        formulas: [
          { label: 'Sơ đồ cấu trúc Văn bản Nghị luận', latex: '$\\text{Luận đề} \\Rightarrow \\text{Hệ thống Luận điểm} \\Rightarrow \\text{Lí lẽ (chặt)} + \\text{Bằng chứng (xác thực)}$', note: 'Phân biệt rõ Lí lẽ (suy luận) với Bằng chứng (sự kiện, số liệu, trích dẫn)' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c3-l1-d1',
            typeName: 'Dạng 1: Nhận diện Luận đề, Luận điểm, Lí lẽ – Bằng chứng & Thao tác lập luận',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nhan đề và câu đầu/cuối đoạn để chốt chính xác **Luận đề** và **Luận điểm**.',
              'Phân tách đâu là **lí lẽ** (lập luận giải thích "vì sao") và đâu là **bằng chứng** (tên người, con số, sự việc có thật).',
            ],
            examplePromptMd: 'Xác định luận đề và tác dụng của điệp ngữ *"Tôi có một ước mơ"* trong diễn văn của Martin Luther King.',
            exampleSolutionMd:
              '• **Luận đề:** Khát vọng tự do, bình đẳng sắc tộc và quyền con người cho người da đen ở nước Mỹ.\n• **Tác dụng điệp ngữ:** Tạo âm hưởng hào hùng, truyền cảm hứng mạnh mẽ và khắc sâu niềm tin không lay chuyển vào công lí.',
            practiceItems: [
              {
                id: 'g11-van-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong cấu trúc một văn bản nghị luận, vấn đề tư tưởng trung tâm xuyên suốt toàn bài được gọi là gì? (Nhập `luận đề` hoặc `bằng chứng`)',
                hintMd: 'Cấp độ cao nhất bao trùm tất cả các luận điểm.',
                expectedAnswer: 'luận đề',
                solutionMd: 'Vấn đề trung tâm bao trùm toàn bài gọi là **luận đề**.',
              },
              {
                id: 'g11-van-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu vai trò của yếu tố biểu cảm (cảm thán, điệp ngữ, câu hỏi tu từ) trong văn bản nghị luận.',
                hintMd: 'Tác động đồng thời tới lí trí và tình cảm người đọc.',
                solutionMd: 'Giúp lập luận không khô cứng mà giàu sức truyền cảm, khơi gợi sự đồng cảm sâu sắc, tăng sức thuyết phục cả về lí trí lẫn cảm xúc.',
              },
            ],
          },
          {
            id: 'g11-van-c3-l1-d2',
            typeName: 'Dạng 2: Đánh giá tính thuyết phục & Quan điểm cá nhân (Câu 1,0đ Đọc hiểu)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Khẳng định rõ thái độ: Đồng tình / Không đồng tình / Đồng tình một phần.',
              'Đưa ra 2–3 lí lẽ sắc bén, hợp đạo đức và thực tiễn đời sống (tránh trả lời chung chung "vì nó rất đúng").',
            ],
            examplePromptMd: 'Trong *Cầu hiền chiếu*, quan niệm "người hiền tài là nguyên khí quốc gia, cần được trọng dụng để giúp đời" còn giá trị với giới trẻ hôm nay không? Vì sao?',
            exampleSolutionMd:
              'Hoàn toàn còn nguyên giá trị vì: (1) Trong kỉ nguyên tri thức và công nghệ, nhân tài là động lực cốt lõi phát triển đất nước; (2) Mỗi người trẻ cần không ngừng rèn đức, luyện tài và sẵn sàng cống hiến thay vì "ẩn dật" thờ ơ với cộng đồng.',
            practiceItems: [
              {
                id: 'g11-van-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi đề hỏi *"Anh/chị có đồng tình với quan điểm... không? Vì sao?"*, để đạt điểm tối đa cần trả lời mấy ý rõ ràng?',
                hintMd: 'Gồm khẳng định quan điểm + tối thiểu 2 lí lẽ thuyết phục.',
                solutionMd: 'Cần nêu rõ **quan điểm cá nhân** (đồng tình/không đồng tình/đồng tình một phần) kèm **ít nhất 2–3 lí lẽ** chặt chẽ, cụ thể và nhân văn.',
              },
              {
                id: 'g11-van-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong *Một thời đại trong thi ca*, Hoài Thanh đã dùng hình ảnh so sánh nào để khái quát tinh thần Thơ mới so với thơ cũ?',
                hintMd: 'So sánh giữa chữ "ta" (cộng đồng) và chữ "tôi" (cá nhân).',
                solutionMd: 'Hoài Thanh khái quát tinh thần Thơ mới bằng sự xuất hiện của **chữ "Tôi"** với nghĩa tuyệt đối của nó, tách khỏi **chữ "Ta"** chung của cộng đồng trong thơ trung đại.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 30s · Phân biệt Lí lẽ vs Bằng chứng không bao giờ nhầm',
          title: 'Bằng chứng luôn gắn với **Tên riêng / Con số / Sự kiện cụ thể**!',
          standardTime: '10 phút',
          proTime: '2 phút',
          standardMd: 'Chép cả đoạn văn dài khi đề chỉ yêu cầu chỉ ra bằng chứng.',
          proMd: 'Quét mắt tìm danh từ riêng, mốc năm, số liệu, câu trích dẫn trong ngoặc kép $\\to$ đó là **Bằng chứng**; phần phân tích "vì... nên..." đứng cạnh nó là **Lí lẽ**!',
          traps: [
            'Nhầm thao tác lập luận *bác bỏ* với *so sánh*.',
            'Trả lời câu hỏi bày tỏ quan điểm nhưng chỉ nói "Em đồng tình" mà không giải thích lí do.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c3-l1-q1',
            questionMd: 'Đoạn văn có câu chủ đề đặt ở **đầu đoạn**, các câu sau triển khai lí lẽ và dẫn chứng cụ thể được trình bày theo cách nào?',
            options: ['Quy nạp', 'Diễn dịch', 'Song hành', 'Móc xích'],
            correctIdx: 1,
            explainMd: 'Câu chủ đề ở đầu đoạn, các câu sau cụ thể hóa là cách trình bày diễn dịch.',
          },
        ],
      },
      {
        id: 'g11-van-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Nghị luận xã hội & Kĩ thuật Phản đề 3 câu sắc bén',
        titleCtst: 'Viết bài văn nghị luận về một vấn đề xã hội (Tư duy phản biện)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Khung NLXH 600 chữ (5 bước):** (1) Giải thích khái niệm; (2) Bàn luận – Chứng minh (ý nghĩa, biểu hiện, dẫn chứng mới 2020–2026); (3) **Phản đề 3 câu** (lật ngược vấn đề, phê phán biểu hiện lệch lạc); (4) Bài học nhận thức & hành động cụ thể của người trẻ.',
          '**Công thức Phản đề 3 câu ăn điểm tư duy phản biện:** Câu 1: Đặt giả thiết trái chiều / phê phán thái cực cực đoan; Câu 2: Chỉ rõ hậu quả hoặc giới hạn của vấn đề; Câu 3: Chốt lại thái độ cân bằng, đúng đắn.',
        ],
        formulas: [
          { label: 'Công thức Phản đề 3 câu (0,5–1,0đ sáng tạo)', latex: '$\\text{1. Tuy nhiên/Mặt khác...} \\to \\text{2. Hậu quả/Ranh giới sai lệch} \\to \\text{3. Cân bằng cốt lõi}$', note: 'Giúp bài NLXH thoát khỏi lối viết một chiều!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c3-l2-d1',
            typeName: 'Dạng 1: Xây dựng hệ thống luận điểm & Chọn dẫn chứng NLXH đắt giá',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đặt 3 câu hỏi cho đề bài: Là gì? Vì sao quan trọng? Làm thế nào trong bối cảnh hiện đại?',
              'Chọn 1–2 dẫn chứng tiêu biểu, mới mẻ, có thật (khoa học, giáo dục, thể thao, cộng đồng), phân tích ngắn gọn 2–3 câu chứ không kể tiểu sử.',
            ],
            examplePromptMd: 'Lập 3 luận điểm chính cho đề NLXH: *"Suy nghĩ của anh/chị về bản lĩnh giữ vững bản sắc cá nhân trong thời đại mạng xã hội"*.',
            exampleSolutionMd:
              '• **LĐ1 (Giải thích):** Bản sắc cá nhân là giá trị riêng, tư duy độc lập không bị hòa tan bởi trào lưu đám đông.\n• **LĐ2 (Ý nghĩa):** Giúp người trẻ tự tin phát huy thế mạnh, sáng tạo giá trị thật và tránh hội chứng FOMO.\n• **LĐ3 (Phản đề & Hành động):** Phân biệt bản sắc với lập dị bảo thủ; rèn tư duy phản biện và tiếp thu có chọn lọc.',
            practiceItems: [
              {
                id: 'g11-van-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài NLXH 600 chữ, nên sử dụng khoảng mấy dẫn chứng tiêu biểu và phân tích sâu thay vì liệt kê tràn lan?',
                hintMd: 'Ít nhưng chất lượng, phân tích gắn thẳng vào luận điểm.',
                expectedAnswer: '2',
                solutionMd: 'Lí tưởng là **2** dẫn chứng tiêu biểu, xác thực, hiện đại (mỗi dẫn chứng phân tích gọn 2–3 câu gắn chặt vấn đề).',
              },
              {
                id: 'g11-van-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 đoạn giải thích ngắn (2–3 câu) cho vấn đề *"Lòng tự trọng của người trẻ"*.',
                hintMd: 'Giải thích từ khóa "tự trọng" + biểu hiện cốt lõi.',
                solutionMd: 'Lòng tự trọng là ý thức coi trọng và giữ gìn phẩm giá, danh dự của bản thân trước chính mình và cộng đồng. Người có tự trọng biết sống trung thực, chịu trách nhiệm với lời nói, việc làm và không đánh đổi giá trị đạo đức lấy lợi ích tầm thường.',
              },
            ],
          },
          {
            id: 'g11-van-c3-l2-d2',
            typeName: 'Dạng 2 (Nâng cao): Viết đoạn Phản đề 3 câu sắc sảo',
            level: 'NANG_CAO',
            methodSteps: [
              'Tìm mặt trái hoặc thái cực biến tướng của giá trị đang bàn (VD: tự tin $\\leftrightarrow$ tự cao; lắng nghe $\\leftrightarrow$ ba phải; sống chậm $\\leftrightarrow$ trì trệ).',
              'Viết gọn trong 3 câu sắc bén có từ nối phản biện (*Tuy nhiên, Song, Cần phân biệt rạch ròi...*).',
            ],
            examplePromptMd: 'Viết đoạn Phản đề 3 câu cho đề tài *"Tinh thần cầu tiến và khát vọng thành công của tuổi trẻ"*.',
            exampleSolutionMd:
              '(1) Tuy nhiên, khát vọng thành công cần được phân biệt rạch ròi với tham vọng mù quáng hay căn bệnh thành tích độc hại. (2) Nếu chạy đua bằng mọi giá mà đánh mất sức khỏe tinh thần và đạo đức, thành công chỉ còn là chiếc vỏ rỗng gây tổn thương chính mình và xã hội. (3) Vì vậy, cầu tiến đích thực phải đi đôi với sự tử tế và niềm hạnh phúc trên từng bước trưởng thành.',
            practiceItems: [
              {
                id: 'g11-van-c3-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Viết đoạn Phản đề 3 câu cho đề tài *"Sự tự tin của người trẻ"*.',
                hintMd: 'Phân biệt tự tin với tự mãn/ngạo mạn.',
                solutionMd: '(1) Song, tự tin hoàn toàn không đồng nghĩa với thái độ tự mãn, bảo thủ hay coi thường người khác. (2) Khi niềm tin vào bản thân vượt quá năng lực thực tế, con người dễ ngừng học hỏi và sớm vấp ngã trước biến động của đời sống. (3) Bởi thế, sự tự tin bền vững nhất luôn song hành cùng tinh thần khiêm tốn và cầu thị.',
              },
              {
                id: 'g11-van-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 2 câu bài học hành động cụ thể của học sinh THPT cho đề tài *"Tư duy phản biện trước tin giả trên mạng xã hội"*.',
                hintMd: 'Đưa ra hành động đo lường được thay vì hô khẩu hiệu chung chung.',
                solutionMd: 'Trước mỗi thông tin gây sốc trên mạng, học sinh cần tập thói quen "dừng lại 10 giây" để kiểm chứng nguồn tin chính thống trước khi bấm chia sẻ. Đồng thời, chúng ta hãy chủ động lan tỏa tri thức đúng đắn và giữ thái độ tranh luận văn minh trên không gian mạng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 45s · Cặp đôi đối cực mở khóa Phản đề mọi đề NLXH',
          title: 'Hễ bàn về phẩm chất $X$, hỏi ngay: "Quá đà thành gì? Thiếu đi thành gì?"',
          standardTime: '35 phút',
          proTime: '20 phút',
          standardMd: 'Viết mãi phần ngợi ca một chiều nên bị cụt ý ở giữa bài.',
          proMd: 'Áp dụng cặp đối cực: Tự tin $\\leftrightarrow$ tự cao/tự ti; Dũng cảm $\\leftrightarrow$ liều lĩnh/hèn nhát; Trung thực $\\leftrightarrow$ vô duyên/giả dối $\\Rightarrow$ ra ngay đoạn Phản đề 3 câu cực sâu!',
          traps: [
            'Lấy dẫn chứng cũ mòn, sai tên nhân vật hoặc bịa số liệu.',
            'Viết bài học hành động kiểu khẩu hiệu sáo rỗng ("Là học sinh em cần cố gắng học tốt...").',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c3-l2-q1',
            questionMd: 'Mục đích chính của đoạn **phản đề / mở rộng vấn đề** trong bài văn NLXH là:',
            options: [
              'Phủ nhận hoàn toàn luận điểm chính mình vừa viết ở trên',
              'Thể hiện tư duy đa chiều, phản biện sắc bén và tránh nhìn nhận cực đoan',
              'Làm bài viết dài thêm cho đủ số chữ',
              'Thay thế hoàn toàn cho phần dẫn chứng',
            ],
            correctIdx: 1,
            explainMd: 'Phản đề giúp nhìn vấn đề toàn diện, phân biệt ranh giới giữa tích cực và thái cực lệch lạc.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 4 ====================
  {
    id: 'g11-van-c4',
    grade: 11,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 4,
    titleKntt: 'Bài 4: Tự sự trong truyện thơ dân gian và trong thơ trữ tình',
    titleCtst: 'Khát vọng đoàn tụ (Truyện thơ dân gian & Truyện thơ Nôm)',
    ctstRef: 'Bài 1 & 4 · CTST Ngữ văn 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-van-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Truyện thơ dân gian (*Lời tiễn dặn*)',
        titleCtst: 'Cốt truyện, nhân vật & nghệ thuật dân gian trong truyện thơ dân tộc thiểu số',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Truyện thơ dân gian:** Kết hợp hai yếu tố **tự sự** (cốt truyện, nhân vật, sự kiện theo mô hình: Gặp gỡ – Tai biến – Đoàn tụ) và **trữ tình** (giãi bày tình cảm sâu nặng, đậm chất dân ca các dân tộc miền núi).',
          '**Đoạn trích *Lời tiễn dặn* (*Tiễn dặn người yêu* – dân tộc Thái):** Thể hiện tình yêu thủy chung, đau xót và khát vọng tự do hôn nhân mãnh liệt của chàng trai khi tiễn cô gái về nhà chồng.',
          '**Nghệ thuật đặc sắc:** So sánh trùng điệp giàu hình ảnh núi rừng (chết thành sông, thành đôi chim, thành cây), kết cấu lặp vòng đầy ám ảnh (*"Chết ba năm hình còn treo đó..."*).',
        ],
        formulas: [
          { label: 'Bản chất Truyện thơ dân gian', latex: '$\\text{Tự sự (cốt truyện, biến cố)} + \\text{Trữ tình (cảm xúc, tiếng hát dân ca)}$', note: 'Phản ánh khát vọng tự do yêu đương & lên án tập tục hôn nhân cưỡng ép' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c4-l1-d1',
            typeName: 'Dạng 1: Nhận diện đặc trưng truyện thơ dân gian & Phân tích tâm trạng nhân vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ sự việc tự sự đang diễn ra (tiễn đưa, chăm sóc khi bị đánh) và mạch cảm xúc trữ tình của nhân vật.',
              'Giải mã hệ thống hình ảnh so sánh, ẩn dụ mang màu sắc văn hóa miền núi Tây Bắc.',
            ],
            examplePromptMd: 'Phân tích ý nghĩa câu thơ *"Không lấy được nhau mùa hạ, ta sẽ lấy nhau mùa đông / Không lấy được nhau thời trẻ, ta sẽ lấy nhau khi goá bụa về già"* (*Lời tiễn dặn*).',
            exampleSolutionMd:
              'Điệp cấu trúc kết hợp các cặp đối lập thời gian (hạ–đông, trẻ–về già) nhấn mạnh tình yêu sắt son, bền bỉ vượt qua mọi rào cản thời gian và hủ tục, khẳng định khát vọng đoàn tụ không gì dập tắt nổi.',
            practiceItems: [
              {
                id: 'g11-van-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Truyện thơ *Tiễn dặn người yêu* (*Xống chụ xon xao*) là kiệt tác truyện thơ dân gian của dân tộc nào ở Việt Nam? (Nhập `Thái`)',
                hintMd: 'Một dân tộc lớn ở vùng Tây Bắc Việt Nam.',
                expectedAnswer: 'Thái',
                solutionMd: '*Tiễn dặn người yêu* là truyện thơ dân gian tiêu biểu của dân tộc **Thái**.',
              },
              {
                id: 'g11-van-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra giá trị nhân đạo toát lên từ cử chỉ chàng trai nâng niu, chải tóc và bôi thuốc cho cô gái khi cô bị nhà chồng đánh đập trong *Lời tiễn dặn*.',
                hintMd: 'Gắn với lòng thương cảm, trân trọng nhân phẩm phụ nữ và lên án tập tục lạc hậu.',
                solutionMd: 'Khẳng định tình yêu thương cao thượng, thủy chung vượt lên lễ giáo; đồng thời tố cáo hủ tục hôn nhân gả bán chà đạp quyền sống và hạnh phúc của người phụ nữ.',
              },
            ],
          },
          {
            id: 'g11-van-c4-l1-d2',
            typeName: 'Dạng 2: Vai trò của yếu tố tự sự kết hợp trữ tình trong truyện thơ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ phần kể việc (hành động, cử chỉ) làm nền cho phần bộc lộ cảm xúc (lời dặn dò, thề nguyền).',
              'Đánh giá hiệu quả thẩm mĩ: vừa có sức hút câu chuyện vừa ngân vang dư âm thơ ca.',
            ],
            examplePromptMd: 'Vì sao chi tiết cô gái cứ "ngoảnh lại, ngoái trông" trên đường về nhà chồng lại tạo sức lay động lớn?',
            exampleSolutionMd:
              'Chi tiết tự sự lặp đi lặp lại kết hợp cảnh vật núi rừng (rừng ớt, rừng cà, rừng lá ngón) vừa cụ thể hóa bước chân nặng trĩu đau khổ, vừa khắc họa tâm trạng quyến luyến, tuyệt vọng đến tột cùng.',
            practiceItems: [
              {
                id: 'g11-van-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cốt truyện của đa số truyện thơ dân gian và truyện thơ Nôm thường vận động theo mô hình 3 chặng kinh điển nào?',
                hintMd: 'Gặp gỡ – ... – Đoàn tụ.',
                solutionMd: 'Thường theo mô hình 3 chặng: **Gặp gỡ (đính ước) – Tai biến (chia lìa, thử thách) – Đoàn tụ**.',
              },
              {
                id: 'g11-van-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu điểm khác biệt cơ bản giữa truyện thơ dân gian (như *Tiễn dặn người yêu*) và truyện thơ Nôm bác học (như *Truyện Kiều*).',
                hintMd: 'So sánh về tác giả, hình thức ngôn ngữ và tính truyền miệng.',
                solutionMd: 'Truyện thơ dân gian do tập thể nhân dân sáng tác, lưu truyền miệng, ngôn ngữ mộc mạc giàu chất dân ca địa phương; truyện thơ Nôm bác học có tác giả xác định (như Nguyễn Du), viết bằng chữ Nôm trau chuốt, giàu điển cố và chiều sâu tâm lí.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Nhìn ra chất "Tự sự" trong thơ',
          title: 'Hễ thấy nhân vật, lời thoại, hành động nối tiếp nhau trong bài thơ $\\to$ đó là yếu tố **Tự sự**!',
          standardTime: '10 phút',
          proTime: '2 phút',
          standardMd: 'Phân tích truyện thơ như thơ trữ tình thuần túy mà quên vai trò cốt truyện và hành động nhân vật.',
          proMd: 'Luôn chỉ ra sự nâng đỡ hai chiều: **Sự kiện** (tự sự) đẩy **Cảm xúc** (trữ tình) lên cao trào, và cảm xúc làm sự kiện thấm đẫm chất thơ!',
          traps: [
            'Nhầm *Tiễn dặn người yêu* là truyện thơ Nôm (đây là truyện thơ **dân gian** của dân tộc Thái).',
            'Bỏ qua sắc thái văn hóa bản địa khi phân tích hình ảnh núi rừng Tây Bắc.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c4-l1-q1',
            questionMd: 'Chủ đề nổi bật nhất của đoạn trích *Lời tiễn dặn* là:',
            options: [
              'Ca ngợi chiến công chống ngoại xâm',
              'Ca ngợi tình yêu thủy chung và khát vọng tự do hôn nhân, chống tập tục gả bán',
              'Miêu tả phong tục lễ hội mùa xuân',
              'Châm biếm thói hư tật xấu chốn quan trường',
            ],
            correctIdx: 1,
            explainMd: 'Tác phẩm ngợi ca tình yêu son sắt vượt lên hủ tục hôn nhân cưỡng ép.',
          },
        ],
      },
      {
        id: 'g11-van-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Đọc hiểu & Viết: Yếu tố tự sự trong thơ trữ tình (*Dương phụ hành*, *Thuyền và biển*)',
        titleCtst: 'Phân tích yếu tố tự sự trong thơ trữ tình & Viết NLVH về tác phẩm thơ có yếu tố tự sự',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Yếu tố tự sự trong thơ trữ tình:** Không nhằm kể trọn một cốt truyện dài, mà chỉ điểm xuyết một câu chuyện/cuộc gặp gỡ/cử chỉ làm **điểm tựa** bộc lộ cảm xúc, suy tư triết lí (VD: câu chuyện thuyền – biển trong thơ Xuân Quỳnh; cảnh vợ chồng người phương Tây trên thuyền trong *Dương phụ hành* của Cao Bá Quát).',
          '**Cảm hứng trong *Thuyền và biển* (Xuân Quỳnh):** Mượn câu chuyện cổ tích ẩn dụ giữa thuyền và biển để diễn tả vẻ đẹp tình yêu nồng nàn, thủy chung, đầy khát vọng thấu hiểu và nỗi lo âu trước chia xa.',
        ],
        formulas: [
          { label: 'Chức năng Tự sự trong Thơ trữ tình', latex: '$\\text{Cốt truyện phác họa (cái cớ)} \\xrightarrow{\\text{nâng đỡ}} \\text{Cảm xúc & Triết lí trữ tình (mục đích chính)}$', note: 'Tự sự là phương tiện, trữ tình mới là đích đến!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c4-l2-d1',
            typeName: 'Dạng 1: Chỉ ra và phân tích tác dụng yếu tố tự sự trong thơ trữ tình',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ dấu hiệu tự sự trong bài thơ (nhân vật, lời kể *"Em sẽ kể anh nghe..."*, chuỗi hành động).',
              'Phân tích tác dụng: giúp cảm xúc trở nên cụ thể, sinh động, có quá trình phát triển tự nhiên và giàu sức gợi liên tưởng.',
            ],
            examplePromptMd: 'Chỉ ra yếu tố tự sự ở khổ đầu bài thơ *Thuyền và biển* (Xuân Quỳnh) và nêu tác dụng.',
            exampleSolutionMd:
              '• **Yếu tố tự sự:** Lời mở đầu mang dáng dấp kể chuyện (*"Em sẽ kể anh nghe / Chuyện con thuyền và biển"*), nhân hóa thuyền và biển như hai nhân vật có gặp gỡ, ra khơi, thương nhớ.\n• **Tác dụng:** Tạo giọng điệu tâm tình gần gũi, cụ thể hóa những cung bậc trừu tượng của tình yêu đôi lứa.',
            practiceItems: [
              {
                id: 'g11-van-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài thơ *Thuyền và biển* của Xuân Quỳnh, hình ảnh "thuyền" và "biển" được xây dựng chủ yếu bằng biện pháp nghệ thuật nào? (Nhập `ẩn dụ` hoặc `nói quá`)',
                hintMd: 'Gợi liên tưởng ngầm tới người con trai và người con gái trong tình yêu.',
                expectedAnswer: 'ẩn dụ',
                solutionMd: 'Biện pháp **ẩn dụ** (kết hợp nhân hóa) để biểu đạt tình yêu đôi lứa sâu sắc, thủy chung.',
              },
              {
                id: 'g11-van-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu điểm khác nhau về vai trò của yếu tố tự sự trong **truyện thơ** và trong **thơ trữ tình có yếu tố tự sự**.',
                hintMd: 'Một bên có cốt truyện hoàn chỉnh, một bên chỉ là cái cớ để bộc lộ tình cảm.',
                solutionMd: 'Trong truyện thơ, tự sự là khung xương hoàn chỉnh với cốt truyện nhiều biến cố và hệ thống nhân vật đầy đủ; trong thơ trữ tình, tự sự chỉ là những nét phác họa câu chuyện làm điểm tựa khơi nguồn cảm xúc và suy tư.',
              },
            ],
          },
          {
            id: 'g11-van-c4-l2-d2',
            typeName: 'Dạng 2: Phân tích tư tưởng nhân văn qua hình tượng thơ hiện đại & trung đại',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt hình tượng trong mạch cảm xúc toàn bài và bối cảnh lịch sử – văn hóa của tác giả.',
              'Chốt thông điệp nhân văn (khát vọng đồng cảm, cái nhìn cởi mở tôn trọng sự khác biệt văn hóa ở Cao Bá Quát).',
            ],
            examplePromptMd: 'Bức chân dung người phụ nữ phương Tây trong *Dương phụ hành* (Cao Bá Quát) cho thấy cái nhìn tiến bộ nào của nhà thơ thế kỉ XIX?',
            exampleSolutionMd:
              'Khác với thái độ bài ngoại bảo thủ thời phong kiến, Cao Bá Quát quan sát tinh tế, cởi mở và đầy thiện cảm trước vẻ đẹp tự nhiên, tình cảm vợ chồng nồng ấm của người phương Tây.',
            practiceItems: [
              {
                id: 'g11-van-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Phân tích hai dòng thơ *"Nếu từ giã thuyền rồi / Biển chỉ còn sóng gió"* (*Thuyền và biển*).',
                hintMd: 'Giả thiết chia xa nhấn mạnh sự gắn bó sống còn và nỗi đau khi thiếu vắng nhau.',
                solutionMd: 'Câu điều kiện giả định nhấn mạnh tình yêu mãnh liệt và sự gắn bó không thể tách rời: nếu mất nhau, tâm hồn chỉ còn lại giông bão và nỗi đau cô đơn khôn nguôi.',
              },
              {
                id: 'g11-van-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao giọng thơ Xuân Quỳnh trong *Thuyền và biển* mang nét nữ tính đặc trưng khó trộn lẫn?',
                hintMd: 'Sự hòa quyện giữa hồn nhiên đằm thắm, chủ động dâng hiến và dự cảm âu lo tinh tế.',
                solutionMd: 'Bởi sự kết hợp hài hòa giữa vẻ hồn nhiên chân thành, khát vọng yêu thương mãnh liệt, vị tha và cả những trăn trở, dự cảm mong manh rất thật của trái tim người phụ nữ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Trả lời câu hỏi "Yếu tố tự sự có tác dụng gì trong bài thơ?"',
          title: 'Luôn gắn 3 từ khóa: **Cụ thể hóa cảm xúc – Tạo mạch phát triển – Tăng sức thuyết phục**!',
          standardTime: '10 phút',
          proTime: '2 phút',
          standardMd: 'Chỉ trả lời chung chung "giúp bài thơ hay hơn, hấp dẫn hơn".',
          proMd: 'Chốt đúng 3 vế: (1) Làm nền/cái cớ dẫn dắt cảm xúc tự nhiên; (2) Cụ thể hóa những trạng thái tâm hồn trừu tượng; (3) Làm tăng chiều sâu suy tư triết lí!',
          traps: [
            'Tóm tắt bài thơ trữ tình như một truyện ngắn, bỏ quên nhịp điệu và cảm xúc trữ tình.',
            'Đồng nhất *Thuyền và biển* với thể loại truyện thơ dân gian.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c4-l2-q1',
            questionMd: 'Mục đích cuối cùng của việc đưa yếu tố tự sự vào bài thơ trữ tình là:',
            options: [
              'Tường thuật tin tức thời sự chính xác',
              'Làm điểm tựa để bộc lộ cảm xúc, tâm trạng và suy tư của chủ thể trữ tình',
              'Xây dựng cốt truyện dài hàng nghìn câu',
              'Loại bỏ hoàn toàn các biện pháp tu từ',
            ],
            correctIdx: 1,
            explainMd: 'Trong thơ trữ tình, yếu tố tự sự phục vụ trực tiếp cho việc biểu đạt cảm xúc và tư tưởng trữ tình.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 5 ====================
  {
    id: 'g11-van-c5',
    grade: 11,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 5,
    titleKntt: 'Bài 5: Nhân vật và xung đột trong bi kịch',
    titleCtst: 'Nhân vật, hành động và xung đột trong bi kịch',
    ctstRef: 'Bài 5 · CTST Ngữ văn 11 (Tập 1)',
    lessons: [
      {
        id: 'g11-van-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Xung đột bi kịch & Nhân vật bi kịch (*Hamlet*, *Vũ Như Tô*)',
        titleCtst: 'Xung đột, Lời thoại (Độc thoại/Đối thoại) & Hiệu ứng thanh lọc (Katharsis)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Bản chất Bi kịch:** Phản ánh **xung đột không thể hòa giải** giữa khát vọng cao đẹp, lí tưởng lớn lao của con người với thực tại tàn khốc hoặc giới hạn của chính bản thân nhân vật, thường kết thúc bằng sự hủy diệt/sụp đổ bi tráng.',
          '**Hai kiệt tác tiêu biểu:** *Sống, hay không sống – đó là vấn đề* (*Hamlet* – W. Shakespeare: xung đột nội tâm giữa cam chịu nhục nhã hay vùng lên đấu tranh chống cái ác); *Vĩnh biệt Cửu Trùng Đài* (*Vũ Như Tô* – Nguyễn Huy Tưởng: xung đột giữa **khát vọng nghệ thuật cao siêu** của Vũ Như Tô với **lợi ích sống còn của nhân dân lao động**).',
          '**Hiệu ứng thanh lọc (*Katharsis*):** Cái kết bi thảm không gây bi quan tuyệt vọng mà khơi dậy lòng thương cảm, nỗi sợ hãi cao cả giúp **thanh lọc tâm hồn**, nâng con người lên tầm nhận thức nhân bản hơn.',
        ],
        formulas: [
          { label: 'Trục phân tích Văn bản Bi kịch', latex: '$\\text{Xung đột cốt lõi} \\to \\text{Hành động & Lời thoại (độc thoại)} \\to \\text{Vẻ đẹp bi tráng & Thanh lọc}$', note: 'Chú ý cả chỉ dẫn sân khấu (chữ in nghiêng trong ngoặc đơn)!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c5-l1-d1',
            typeName: 'Dạng 1: Xác định xung đột bi kịch, chỉ dẫn sân khấu & lời độc thoại nội tâm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ hai vế đối lập không thể dung hòa tạo nên xung đột (bên ngoài giữa các lực lượng hoặc bên trong nội tâm nhân vật).',
              'Phân tích tác dụng của chỉ dẫn sân khấu (gợi không khí, hành động) và lời độc thoại (bộc lộ giằng xé tư tưởng).',
            ],
            examplePromptMd: 'Xác định xung đột cơ bản đẩy Vũ Như Tô và Cửu Trùng Đài tới kết cục bi thảm trong *Vĩnh biệt Cửu Trùng Đài*.',
            exampleSolutionMd:
              'Gồm 2 mâu thuẫn đan xen: (1) Mâu thuẫn giữa **nhân dân lao động** lầm than với **triều đình Lê Tương Dực** ăn chơi bạo ngược; (2) Mâu thuẫn mang tầm bi kịch giữa **lí tưởng nghệ thuật thuần túy cao siêu** của Vũ Như Tô với **quyền sống thiết thân của nhân dân**.',
            practiceItems: [
              {
                id: 'g11-van-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hiệu ứng cảm xúc đặc trưng của bi kịch — khơi gợi nỗi thương cảm để gột rửa, nâng cao tâm hồn khán giả (theo Aristotle) — gọi là hiệu ứng gì? (Nhập `thanh lọc`)',
                hintMd: 'Thuật ngữ tiếng Hy Lạp là *katharsis*.',
                expectedAnswer: 'thanh lọc',
                solutionMd: 'Đó là hiệu ứng **thanh lọc** (*katharsis*), giúp người xem hướng tới giá trị chân – thiện – mĩ.',
              },
              {
                id: 'g11-van-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Câu hỏi *"Sống, hay không sống – đó là vấn đề"* trong độc thoại của Hamlet đặt ra lựa chọn giữa hai thái độ sống nào?',
                hintMd: 'Cam chịu bất công hay dũng cảm đấu tranh chống lại cái ác.',
                solutionMd: 'Đặt ra cuộc đấu tranh nội tâm dữ dội giữa việc **cam chịu, im lặng trước số phận và tội ác** hay **dũng cảm vùng lên chống lại thế lực gian tà** dù phải đánh đổi cả mạng sống.',
              },
            ],
          },
          {
            id: 'g11-van-c5-l1-d2',
            typeName: 'Dạng 2: Đánh giá tính hai mặt & Bi kịch nhận thức của nhân vật',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nhìn nhân vật bi kịch ở cả hai chiều: **vẻ đẹp cao cả** (tài năng, khát vọng, nhân cách) và **lầm lạc bi kịch** (ảo tưởng, xa rời thực tế).',
              'Tránh kết án một chiều; rút ra thông điệp sâu sắc về mối quan hệ giữa nghệ thuật và cuộc đời.',
            ],
            examplePromptMd: 'Vì sao cuối hồi V, khi Cửu Trùng Đài bốc cháy, Vũ Như Tô vẫn kêu lên *"Đốt thực rồi! Ôi mộng lớn!"* và chọn chết cùng đài?',
            exampleSolutionMd:
              'Với Vũ Như Tô, Cửu Trùng Đài là toàn bộ sinh mệnh và lí tưởng nghệ thuật. Sự sụp đổ của đài vừa cho thấy bi kịch ảo tưởng thoát li nhân dân, vừa khẳng định nhân cách nghệ sĩ trọn đời trung thành với cái Đẹp, không ham sống sợ chết.',
            practiceItems: [
              {
                id: 'g11-van-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nhân vật Đan Thiềm trong *Vĩnh biệt Cửu Trùng Đài* đại diện cho kiểu người như thế nào đối với nghệ sĩ Vũ Như Tô?',
                hintMd: 'Người tri âm biết trân trọng cái tài, cái đẹp và tỉnh táo khuyên Vũ trốn đi.',
                solutionMd: 'Đan Thiềm là người tri âm, tri kỉ say mê cái Đẹp và trân trọng tài năng chân chính; bà tỉnh táo nhận ra cơn bão phẫn nộ của dân chúng và sẵn sàng hi sinh để bảo vệ tính mạng người nghệ sĩ.',
              },
              {
                id: 'g11-van-c5-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vở kịch *Vũ Như Tô* để lại bài học sâu sắc gì về mối quan hệ giữa **Nghệ thuật** và **Đời sống nhân dân**?',
                hintMd: 'Nghệ thuật vị nghệ thuật vs Nghệ thuật vị nhân sinh.',
                solutionMd: 'Nghệ thuật chân chính dù cao siêu đến đâu cũng phải bắt nguồn từ đời sống và phục vụ hạnh phúc con người; nếu cái Đẹp được xây dựng trên máu và nước mắt nhân dân thì tất yếu sẽ rơi vào bi kịch sụp đổ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Phân tích nhân vật Bi kịch chuẩn điểm cao',
          title: 'Luôn soi 2 mặt: **Phẩm chất cao cả** + **Lầm lạc/Giới hạn** $\\to$ **Chất bi tráng**!',
          standardTime: '15 phút',
          proTime: '3 phút',
          standardMd: 'Đánh giá Vũ Như Tô hoàn toàn là "người có tội" hoặc hoàn toàn là "anh hùng không tì vết".',
          proMd: 'Nhân vật bi kịch ĐÍCH THỰC không phải kẻ xấu mà là người **cao cả vướng vào sai lầm/nghịch cảnh không lối thoát** — phân tích trọn vẹn mâu thuẫn ấy sẽ ăn trọn điểm tối đa!',
          traps: [
            'Bỏ qua các dòng **chỉ dẫn sân khấu** in nghiêng (vốn chứa thông tin cực quan trọng về bối cảnh, sắc mặt, cao trào kịch).',
            'Nhầm bi kịch với câu chuyện buồn bã, bi lụy thông thường (bi kịch luôn mang tầm vóc lí tưởng cao đẹp và hiệu ứng thanh lọc!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c5-l1-q1',
            questionMd: 'Đâu là đặc điểm **cốt lõi** làm nên bản chất của thể loại Bi kịch?',
            options: [
              'Có nhiều tiếng cười châm biếm nhẹ nhàng',
              'Xung đột gay gắt không thể hòa giải giữa khát vọng cao đẹp với thực tại nghiệt ngã',
              'Chỉ có lời kể của tác giả, không có lời thoại nhân vật',
              'Luôn kết thúc có hậu để làm vui lòng khán giả',
            ],
            correctIdx: 1,
            explainMd: 'Xung đột gay gắt không thể dung hòa dẫn đến kết cục bi tráng và hiệu ứng thanh lọc là đặc trưng cốt lõi của bi kịch.',
          },
        ],
      },
      {
        id: 'g11-van-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Báo cáo nghiên cứu về một vấn đề tự nhiên hoặc xã hội',
        titleCtst: 'Viết báo cáo kết quả nghiên cứu có sử dụng trích dẫn, cước chú & phương tiện hỗ trợ',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Cấu trúc chuẩn Báo cáo nghiên cứu:** (1) Nhan đề (ngắn gọn, chứa từ khóa); (2) Tóm tắt & Đặt vấn đề (lí do, mục tiêu, phương pháp); (3) Kết quả nghiên cứu (trình bày hệ thống bằng luận điểm, số liệu, bảng biểu/biểu đồ); (4) Kết luận & Kiến nghị; (5) Tài liệu tham khảo.',
          '**Nguyên tắc học thuật bắt buộc:** Trích dẫn trung thực (trực tiếp trong ngoặc kép hoặc gián tiếp), ghi rõ **cước chú (footnote)** và danh mục **tài liệu tham khảo** theo chuẩn (Tên tác giả, Năm, *Tên tài liệu*, NXB) để chống đạo văn.',
        ],
        formulas: [
          { label: 'Công thức chuẩn trích nguồn tài liệu', latex: '$\\text{Họ tên tác giả (Năm), } \\textit{Tên sách/bài báo}\\text{, NXB/Tạp chí, trang.}$', note: 'Liệt kê Tài liệu tham khảo theo thứ tự bảng chữ cái A–Z' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c5-l2-d1',
            typeName: 'Dạng 1: Xác định đề tài, câu hỏi nghiên cứu & Bố cục báo cáo',
            level: 'THONG_HIEU',
            methodSteps: [
              'Thu hẹp đề tài sao cho cụ thể, có phạm vi không gian – đối tượng rõ ràng (tránh quá rộng kiểu "Nghiên cứu về văn học Việt Nam").',
              'Đặt 2–3 câu hỏi nghiên cứu tương ứng với các đề mục trong phần Kết quả nghiên cứu.',
            ],
            examplePromptMd: 'Hãy thu hẹp đề tài rộng *"Nghiên cứu về bi kịch"* thành một tên đề tài báo cáo nghiên cứu phù hợp với học sinh lớp 11.',
            exampleSolutionMd:
              'Ví dụ: *"Xung đột giữa khát vọng nghệ thuật và thực tại xã hội trong vở kịch Vũ Như Tô của Nguyễn Huy Tưởng"*.',
            practiceItems: [
              {
                id: 'g11-van-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phần ghi chú ngắn ở chân trang để giải thích thuật ngữ hoặc dẫn nguồn trích dẫn trong báo cáo nghiên cứu gọi là gì? (Nhập `cước chú`)',
                hintMd: 'Tương ứng với *footnote* trong tiếng Anh.',
                expectedAnswer: 'cước chú',
                solutionMd: 'Gọi là **cước chú** (chú thích ở chân trang).',
              },
              {
                id: 'g11-van-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 mục đích của việc sử dụng bảng biểu, sơ đồ hoặc biểu đồ trong một báo cáo nghiên cứu khoa học.',
                hintMd: 'Gắn với tính trực quan và khả năng so sánh dữ liệu.',
                solutionMd: '(1) Trực quan hóa dữ liệu, giúp người đọc nắm bắt xu hướng nhanh chóng; (2) Tăng tính khách quan, khoa học và thuyết phục cho kết quả nghiên cứu.',
              },
            ],
          },
          {
            id: 'g11-van-c5-l2-d2',
            typeName: 'Dạng 2: Viết phần Đặt vấn đề & Sử dụng trích dẫn học thuật chuẩn mực',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt vấn đề nêu đủ 3 ý: Tính cấp thiết $\\to$ Mục tiêu/Đối tượng nghiên cứu $\\to$ Phương pháp nghiên cứu.',
              'Ngôn ngữ khách quan, chính xác, hạn chế dùng đại từ cảm tính ("em thấy rất hay").',
            ],
            examplePromptMd: 'Viết 3 câu mở đầu (Đặt vấn đề) cho báo cáo nghiên cứu: *"Thực trạng và giải pháp nâng cao thói quen đọc sách giấy của học sinh THPT tại TP.HCM"*.',
            exampleSolutionMd:
              'Trong bối cảnh thiết bị số phát triển mạnh mẽ, tỉ lệ học sinh duy trì thói quen đọc sách giấy đang có dấu hiệu suy giảm đáng kể. Nghiên cứu này nhằm khảo sát thực trạng, tìm hiểu nguyên nhân và đề xuất các giải pháp thiết thực nhằm lan tỏa văn hóa đọc trong trường THPT. Đề tài sử dụng kết hợp phương pháp điều tra bảng hỏi và phân tích thống kê dữ liệu.',
            practiceItems: [
              {
                id: 'g11-van-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao việc trích dẫn nguyên văn ý tưởng của người khác mà không ghi rõ nguồn lại bị coi là vi phạm nghiêm trọng trong nghiên cứu?',
                hintMd: 'Liên quan đến đạo đức khoa học và bản quyền (đạo văn).',
                solutionMd: 'Đó là hành vi **đạo văn** (vi phạm bản quyền và liêm chính học thuật), làm mất độ tin cậy khoa học của toàn bộ báo cáo.',
              },
              {
                id: 'g11-van-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Kể tên 2 phương pháp nghiên cứu phổ biến phù hợp với báo cáo về vấn đề xã hội ở lứa tuổi học sinh.',
                hintMd: 'Khảo sát bảng hỏi, phỏng vấn, phân tích tổng hợp tài liệu...',
                solutionMd: 'Có thể sử dụng: (1) Phương pháp điều tra bằng phiếu khảo sát/bảng hỏi; (2) Phương pháp tổng hợp – phân tích tài liệu thứ cấp (hoặc phỏng vấn sâu).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 30s · Quy tắc "3 KHÔNG" khi viết Báo cáo nghiên cứu',
          title: 'KHÔNG cảm tính – KHÔNG thiếu nguồn – KHÔNG đề tài quá rộng!',
          standardTime: '20 phút',
          proTime: '5 phút',
          standardMd: 'Viết báo cáo nghiên cứu giống như bài văn nghị luận giàu cảm xúc chủ quan.',
          proMd: 'Dùng văn phong **khách quan, có đề mục đánh số (1., 1.1., 2.)**, có trích nguồn rõ ràng và dữ liệu minh họa cụ thể!',
          traps: [
            'Đặt tên đề tài quá chung chung, không xác định được đối tượng khảo sát.',
            'Liệt kê tài liệu tham khảo nhưng không thống nhất quy chuẩn ghi nguồn.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c5-l2-q1',
            questionMd: 'Mục nào sau đây **bắt buộc** phải có ở cuối một báo cáo nghiên cứu khoa học chuẩn mực?',
            options: ['Bài thơ cảm nhận cá nhân', 'Danh mục Tài liệu tham khảo', 'Lời thoại nhân vật kịch', 'Câu đố vui'],
            correctIdx: 1,
            explainMd: 'Tài liệu tham khảo chứng minh cơ sở khoa học và đảm bảo tính liêm chính học thuật của báo cáo.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 6 ====================
  {
    id: 'g11-van-c6',
    grade: 11,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 6,
    titleKntt: 'Bài 6: Nguyễn Du – "Những điều trông thấy mà đau đớn lòng"',
    titleCtst: 'Tác gia Nguyễn Du & Truyện Kiều',
    ctstRef: 'Bài 7 · CTST Ngữ văn 11 (Tập 2)',
    lessons: [
      {
        id: 'g11-van-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Tác gia Nguyễn Du & Nghệ thuật tâm lí trong *Trao duyên* (*Truyện Kiều*)',
        titleCtst: 'Cuộc đời, sự nghiệp Nguyễn Du & Diễn biến tâm trạng Thúy Kiều (*Trao duyên*)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Đại thi hào Nguyễn Du (1765–1820):** Từng trải qua biến cố lịch sử bão táp cuối thế kỉ XVIII – đầu XIX; kết tinh chủ nghĩa nhân đạo sâu sắc: xót thương thân phận tài hoa bạc mệnh, khẳng định quyền sống và tình yêu tự do.',
          '**Đoạn trích *Trao duyên* (*Truyện Kiều*):** Tái hiện bi kịch tình yêu tan vỡ đau đớn khi Kiều bán mình chuộc cha và nhờ em gái Thúy Vân thay mình nối duyên với Kim Trọng.',
          '**Diễn biến tâm trạng 3 chặng tinh vi:** (1) Cậy nhờ tha thiết bằng ngôn từ trang trọng (*cậy, chịu, lạy, thưa*); (2) Trao kỉ vật (*chiếc vành, bức tờ mây, phím đàn*) trong sự giằng xé *"của chung"*; (3) Hướng về cõi chết và gọi tên Kim Trọng trong tiếng nấc nghẹn ngào (*"Ôi Kim Lang! Hỡi Kim Lang!"*).',
        ],
        formulas: [
          { label: 'Nghệ thuật đỉnh cao của Nguyễn Du', latex: '$\\text{Ngôn ngữ dân tộc (lục bát)} + \\text{Bút pháp tả cảnh ngụ tình} + \\text{Độc thoại nội tâm}$', note: 'Đặc biệt chú ý từ đắt: cậy, chịu, của chung, mệnh bạc' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c6-l1-d1',
            typeName: 'Dạng 1: Phân tích ngôn từ đắt giá & Diễn biến tâm lí trong *Trao duyên*',
            level: 'THONG_HIEU',
            methodSteps: [
              'Soi từng nhãn tự (*cậy* thay vì *nhờ*; *chịu* thay vì *nhận*; *của chung* vừa thuộc về Vân vừa không nỡ rời Kiều).',
              'Chỉ rõ sự chuyển dịch từ đối thoại với Thúy Vân sang độc thoại nội tâm hướng về chính mình và Kim Trọng.',
            ],
            examplePromptMd: 'Vì sao Nguyễn Du dùng từ *"cậy"* và *"chịu"* trong câu mở đầu *"Cậy em em có chịu lời / Ngồi lên cho chị lạy rồi sẽ thưa"* thay vì *"nhờ"* và *"nhận"*?',
            exampleSolutionMd:
              '• **Cậy** (thanh trắc, nặng nề) hàm chứa sự gửi gắm tin tưởng tuyệt đối, không còn chỗ nào khác để trông cậy.\n• **Chịu** mang sắc thái nài ép, nhận lấy thiệt thòi vì thương chị. Hai chữ ấy đặt Thúy Vân vào tình thế không thể chối từ đồng thời bộc lộ nỗi đau đớn, khó xử tột cùng của Thúy Kiều.',
            practiceItems: [
              {
                id: 'g11-van-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: '*Truyện Kiều* của Nguyễn Du gồm bao nhiêu câu thơ lục bát chữ Nôm? (Nhập `3254`)',
                hintMd: 'Kiệt tác văn học trung đại Việt Nam với hơn 3200 câu lục bát.',
                expectedAnswer: '3254',
                solutionMd: '*Truyện Kiều* gồm đúng **3254** câu thơ lục bát.',
              },
              {
                id: 'g11-van-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải mã mâu thuẫn tâm lí sâu kín của Thúy Kiều trong cụm từ *"của chung"* (*"Duyên này thì giữ vật này của chung"*).',
                hintMd: 'Kiều trao duyên nhưng trái tim vẫn khắc sâu tình yêu với Kim Trọng.',
                solutionMd: 'Kiều chấp nhận trao "duyên" (phận vợ chồng) cho em nhưng kỉ vật thiêng liêng chỉ dám coi là "của chung" — của Vân, của Kim Trọng và vẫn còn một phần thuộc về Kiều. Đó là đỉnh điểm của nỗi giằng xé: lí trí trao đi nhưng trái tim không thể nào buông bỏ tình yêu.',
              },
            ],
          },
          {
            id: 'g11-van-c6-l1-d2',
            typeName: 'Dạng 2: Phân tích giá trị nhân đạo của Nguyễn Du',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra 3 phương diện nhân đạo: (1) Trân trọng tài năng, nhân phẩm; (2) Cảm thông sâu sắc với bi kịch tình yêu, thân phận; (3) Lên án thế lực đồng tiền và xã hội phong kiến chà đạp con người.',
              'Gắn trực tiếp với dẫn chứng cụ thể trong *Truyện Kiều*.',
            ],
            examplePromptMd: 'Tại sao lúc đau khổ tột cùng ở cuối *Trao duyên*, Kiều lại quên đi nỗi đau bản thân để tự nhận mình *"phụ chàng"*?',
            exampleSolutionMd:
              'Dù là nạn nhân của biến cố gia đình, Kiều vẫn đau đáu nỗi mặc cảm có lỗi với Kim Trọng. Điều đó tỏa sáng vẻ đẹp nhân cách vị tha, chung thủy tuyệt đối của nàng và tấm lòng nhân đạo trân trọng con người của Nguyễn Du.',
            practiceItems: [
              {
                id: 'g11-van-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong hai dòng cuối *Trao duyên*: *"Ôi Kim Lang! Hỡi Kim Lang! / Thôi thôi thiếp đã phụ chàng từ đây!"*, cách ngắt nhịp $3/3$ ở câu 6 có tác dụng nghệ thuật gì?',
                hintMd: 'Gợi tiếng nấc nghẹn ngào, đứt quãng của tâm trạng vỡ òa.',
                solutionMd: 'Nhịp $3/3$ dồn dập kết hợp hai thán từ *"Ôi... Hỡi..."* như tiếng nấc nghẹn ngào, xé lòng; Kiều hoàn toàn chìm vào độc thoại tuyệt vọng, quên hẳn sự hiện diện của Thúy Vân.',
              },
              {
                id: 'g11-van-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu 2 đóng góp lớn nhất về phương diện nghệ thuật của *Truyện Kiều* đối với văn học dân tộc.',
                hintMd: 'Thể thơ lục bát + ngôn ngữ tiếng Việt + nghệ thuật miêu tả nội tâm.',
                solutionMd: '(1) Đưa ngôn ngữ văn học tiếng Việt và thể thơ lục bát dân tộc đạt tới đỉnh cao điêu luyện; (2) Sáng tạo bậc thầy về nghệ thuật khắc họa tâm lí nhân vật (độc thoại nội tâm, tả cảnh ngụ tình).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · 3 nấc tâm lí Kiều trong *Trao duyên*',
          title: 'Nhớ trục: **Trao duyên (Lí trí) $\\to$ Trao kỉ vật (Giằng xé) $\\to$ Gọi Kim Lang (Vỡ òa)**!',
          standardTime: '15 phút',
          proTime: '3 phút',
          standardMd: 'Phân tích đều đều từng cặp câu lục bát thiếu điểm nhấn.',
          proMd: 'Chia đúng 3 chặng chuyển biến của **lí trí** và **tình cảm**: càng về cuối lí trí càng yếu đi, tình cảm càng trỗi dậy mãnh liệt đến ngất lịm!',
          traps: [
            'Nhầm *Truyện Kiều* viết bằng chữ Hán (viết bằng **chữ Nôm**; còn *Độc Tiểu Thanh kí* mới viết bằng chữ Hán!).',
            'Cho rằng Kiều hết yêu Kim Trọng nên mới trao duyên (trái lại: trao duyên chính là vì yêu và giữ chữ hiếu trọn vẹn!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c6-l1-q1',
            questionMd: 'Thủ pháp nghệ thuật nổi bật nhất giúp Nguyễn Du khắc họa nỗi đau đớn của Thúy Kiều ở phần cuối đoạn trích *Trao duyên* là:',
            options: ['Châm biếm trào phúng', 'Độc thoại nội tâm kết hợp từ ngữ cảm thán', 'Tả thực khách quan bên ngoài', 'Nghị luận bác bỏ'],
            correctIdx: 1,
            explainMd: 'Nửa sau đoạn trích chuyển hẳn sang lời độc thoại nội tâm với những tiếng gọi đứt ruột hướng về cõi chết và Kim Trọng.',
          },
        ],
      },
      {
        id: 'g11-van-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Đọc hiểu *Độc Tiểu Thanh kí* & Viết bài giới thiệu tác phẩm Nguyễn Du',
        titleCtst: 'Thơ chữ Hán Nguyễn Du (*Độc Tiểu Thanh kí*) & Thuyết minh/NLVH về tác giả, tác phẩm',
        estimatedMinutes: 5,
        summaryBullets: [
          '***Độc Tiểu Thanh kí* (Thất ngôn bát cú Đường luật chữ Hán):** Cảm hứng thương xót người tài nữ bạc mệnh Tiểu Thanh cách mình 300 năm, từ đó khái quát thành bi kịch chung *"Cổ kim hận sự thiên nan vấn"* và tự thương cho chính mình qua câu hỏi gửi hậu thế: *"Bất tri tam bách dư niên hậu / Thiên hạ hà nhân khấp Tố Như?"*.',
          '**Cấu trúc thơ Đường luật 4 phần:** Đề (tây hồ hóa gò hoang, viếng Tiểu Thanh qua tập thơ sót lại) $\\to$ Thực (son phấn có thần, văn chương không mệnh) $\\to$ Luận (mối hận cổ kim, tự nhận cùng hội mắc án phong lưu) $\\to$ Kết (nỗi cô đơn khao khát tri âm 300 năm sau).',
        ],
        formulas: [
          { label: 'Mạch cảm xúc Độc Tiểu Thanh kí', latex: '$\\text{Khóc Tiểu Thanh (người xưa)} \\to \\text{Khóc người tài hoa (cổ kim)} \\to \\text{Tự khóc Tố Như (chính mình)}$', note: 'Cảm hứng nhân đạo nâng lên tầm triết lí nhân sinh sâu thẳm!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c6-l2-d1',
            typeName: 'Dạng 1: Giải mã hình ảnh biểu tượng & Phép đối trong *Độc Tiểu Thanh kí*',
            level: 'THONG_HIEU',
            methodSteps: [
              'Giải thích ý nghĩa biểu tượng của *son phấn* (nhan sắc) và *văn chương* (tài năng) ở hai câu Thực.',
              'Phân tích hai câu Kết để thấy khát vọng tri âm xuyên thời gian của Nguyễn Du.',
            ],
            examplePromptMd: 'Phân tích hai câu Thực: *"Chi phấn hữu thần liên tử hậu / Văn chương vô mệnh lụy phần dư"* (*Độc Tiểu Thanh kí*).',
            exampleSolutionMd:
              'Phép đối chỉnh tề giữa *chi phấn* (son phấn – vẻ đẹp) và *văn chương* (tài năng), *hữu thần* và *vô mệnh* thể hiện nỗi đau xót trước nghịch lí: cái Đẹp và tài hoa bị vùi dập, đốt cháy oan nghiệt, để lại mối thương cảm khôn nguôi sau khi người đã khuất.',
            practiceItems: [
              {
                id: 'g11-van-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bài thơ *Độc Tiểu Thanh kí* của Nguyễn Du được sáng tác bằng chữ Hán theo thể thơ Đường luật nào? (Nhập `thất ngôn bát cú`)',
                hintMd: 'Gồm 8 câu, mỗi câu 7 chữ.',
                expectedAnswer: 'thất ngôn bát cú',
                solutionMd: 'Viết theo thể **thất ngôn bát cú** Đường luật.',
              },
              {
                id: 'g11-van-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong hai câu kết *"Chẳng biết ba trăm năm lẻ nữa / Người đời ai khóc Tố Như chăng?"*, Nguyễn Du gửi gắm khát vọng sâu thẳm gì?',
                hintMd: 'Tố Như là tên chữ của Nguyễn Du; ông đang tìm kiếm điều gì ở hậu thế?',
                solutionMd: 'Thể hiện nỗi cô đơn tột cùng giữa thực tại và **khát vọng tri âm, đồng cảm** tha thiết hướng về những tâm hồn nhân hậu ở tương lai ba trăm năm sau.',
              },
            ],
          },
          {
            id: 'g11-van-c6-l2-d2',
            typeName: 'Dạng 2: Viết đoạn thuyết minh / đánh giá tầm vóc Đại thi hào Nguyễn Du',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kết hợp thông tin tiểu sử – thời đại với giá trị nhân đạo và nghệ thuật đỉnh cao.',
              'Dẫn 1–2 câu thơ tiêu biểu từ *Truyện Kiều* hoặc *Độc Tiểu Thanh kí* làm minh chứng.',
            ],
            examplePromptMd: 'Viết 3–4 câu lí giải vì sao câu thơ *"Trải qua một cuộc bể dâu / Những điều trông thấy mà đau đớn lòng"* lại được chọn làm tinh thần bao trùm sự nghiệp Nguyễn Du.',
            exampleSolutionMd:
              'Sống giữa thời đại phong kiến khủng hoảng dữ dội, Nguyễn Du không đứng ngoài quan sát lạnh lùng mà nhìn đời bằng "con mắt trông thấu cả sáu cõi, tấm lòng nghĩ suốt cả nghìn đời" (Mộng Liên Đường Chủ Nhân). Nỗi "đau đớn lòng" ấy là cội nguồn của chủ nghĩa nhân đạo sâu sắc, khiến tiếng thơ ông sống mãi cùng dân tộc và nhân loại.',
            practiceItems: [
              {
                id: 'g11-van-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nêu tên 2 tập thơ chữ Hán nổi tiếng của Nguyễn Du (ngoài *Truyện Kiều* chữ Nôm).',
                hintMd: 'Gồm *Thanh Hiên thi tập*, *Nam trung tạp ngâm*, *Bắc hành tạp lục*.',
                solutionMd: 'Nguyễn Du có 3 tập thơ chữ Hán lớn: **Thanh Hiên thi tập**, **Nam trung tạp ngâm** và **Bắc hành tạp lục**.',
              },
              {
                id: 'g11-van-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Câu hỏi tu từ khép lại *Độc Tiểu Thanh kí* có còn là tiếng khóc riêng cho một nàng Tiểu Thanh hay không? Vì sao?',
                hintMd: 'Từ khóc người đến tự khóc mình và khóc chung cho kiếp tài hoa.',
                solutionMd: 'Không còn là tiếng khóc riêng cho Tiểu Thanh mà mở rộng thành tiếng lòng tự thương cho chính Nguyễn Du và cho mọi kiếp người tài hoa, giàu tâm huyết chịu bất công trong xã hội cũ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Nhớ trọn 4 cặp câu Đường luật *Độc Tiểu Thanh kí*',
          title: '**Đề (Cảnh hoang) – Thực (Tài sắc bị vùi) – Luận (Hận cổ kim) – Kết (Tìm tri âm)**!',
          standardTime: '15 phút',
          proTime: '3 phút',
          standardMd: 'Chỉ bám bản dịch thơ mà bỏ qua sắc thái nguyên tác phiên âm chữ Hán.',
          proMd: 'Luôn đối chiếu nhanh **bản phiên âm/dịch nghĩa** với bản dịch thơ để không mất những chữ đắt như *vô mệnh* (không có số mệnh), *cô phần* (nấm mồ cô độc), *Tố Như*!',
          traps: [
            'Dịch nhầm *Tố Như* là tên nhân vật khác (Tố Như chính là tên chữ của Nguyễn Du!).',
            'Chỉ dùng bản dịch thơ mà quên kiểm tra sự chênh lệch nghĩa so với nguyên tác chữ Hán.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c6-l2-q1',
            questionMd: 'Từ **"Tố Như"** trong câu cuối bài *Độc Tiểu Thanh kí* chỉ ai?',
            options: ['Tên em gái Tiểu Thanh', 'Tên chữ của chính nhà thơ Nguyễn Du', 'Một vị vua nhà Minh', 'Tên dòng sông bên Tây Hồ'],
            correctIdx: 1,
            explainMd: 'Tố Như là tên chữ của Nguyễn Du; tự gọi tên mình thể hiện nỗi tự thương sâu sắc.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 7 ====================
  {
    id: 'g11-van-c7',
    grade: 11,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 7,
    titleKntt: 'Bài 7: Ghi chép và tưởng tượng trong kí',
    titleCtst: 'Bút kí, Tùy bút & Tản văn (Sự thực và cái tôi trữ tình)',
    ctstRef: 'Bài 2 & 8 · CTST Ngữ văn 11',
    lessons: [
      {
        id: 'g11-van-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Bút kí, Tùy bút & Tản văn (*Ai đã đặt tên cho dòng sông?*)',
        titleCtst: 'Sự kết hợp giữa ghi chép xác thực và cái tôi trữ tình tài hoa trong kí',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Bản chất thể loại Kí (Tùy bút, Tản văn, Bút kí):** Luôn có sự song hành giữa **tính xác thực** (ghi chép sự việc, địa danh, lịch sử, văn hóa có thật) và **cái tôi trữ tình – trí tưởng tượng phong phú** (cảm xúc, liên tưởng nghệ thuật độc đáo của tác giả).',
          '***Ai đã đặt tên cho dòng sông?* (Hoàng Phủ Ngọc Tường):** Dòng sông Hương hiện lên đa diện qua 3 thủy trình: (1) Thượng nguồn (*bản trường ca rừng già*, *cô gái Di-gan phóng khoáng*); (2) Ngoại vi & thành phố Huế (*người gái đẹp nằm ngủ mơ màng*, *điệu slow tình cảm dành riêng cho Huế*); (3) Chiều sâu lịch sử, âm nhạc và thi ca.',
          '**Cái tôi Hoàng Phủ Ngọc Tường:** Tài hoa, uyên bác (địa lí, lịch sử, âm nhạc, văn học) và thấm đẫm tình yêu xứ Huế tha thiết.',
        ],
        formulas: [
          { label: 'Công thức giải mã Văn bản Kí', latex: '$\\text{Chất liệu xác thực (ghi chép)} + \\text{Cái tôi trữ tình (liên tưởng, ngôn từ)} \\Rightarrow \\text{Cảm hứng văn hóa}$', note: 'Phân biệt Tùy bút (phóng khoáng, giàu chất thơ) với Phóng sự (chú trọng điều tra sự kiện)' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c7-l1-d1',
            typeName: 'Dạng 1: Phân biệt yếu tố "ghi chép xác thực" và yếu tố "tưởng tượng/trữ tình" trong kí',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ chi tiết thực (tên sông, địa danh địa lí, mốc lịch sử, phong tục có thật).',
              'Chỉ rõ chi tiết tưởng tượng, nhân hóa, so sánh giàu chất thơ do cái tôi tác giả sáng tạo và nêu tác dụng làm sống động đối tượng.',
            ],
            examplePromptMd: 'Chỉ ra sự kết hợp giữa ghi chép địa lí và trí tưởng tượng nghệ thuật khi Hoàng Phủ Ngọc Tường tả sông Hương chảy qua thành phố Huế.',
            exampleSolutionMd:
              '• **Ghi chép xác thực:** Dòng chảy uốn lượn chậm rãi qua cầu Tràng Tiền, Cồn Hến, mang theo những chi lưu ôm lấy phố phường Huế.\n• **Tưởng tượng nghệ thuật:** So sánh với *"điệu slow tình cảm dành riêng cho Huế"*, như *"người tình dịu dàng và chung thủy"* bịn rịn quay lại trước khi ra biển.',
            practiceItems: [
              {
                id: 'g11-van-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tác phẩm *Ai đã đặt tên cho dòng sông?* của Hoàng Phủ Ngọc Tường viết về vẻ đẹp của dòng sông nổi tiếng nào ở xứ Huế? (Nhập `sông Hương`)',
                hintMd: 'Dòng sông gắn với kinh đô Huế và cầu Tràng Tiền.',
                expectedAnswer: 'sông Hương',
                solutionMd: 'Tác phẩm khắc họa vẻ đẹp toàn diện của **sông Hương**.',
              },
              {
                id: 'g11-van-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tác dụng của việc dùng liên tiếp các phép nhân hóa và so sánh sông Hương với "cô gái Di-gan" ở thượng nguồn và "người tình dịu dàng" khi vào Huế là gì?',
                hintMd: 'Làm bật hai nét tính cách đối lập nhưng hài hòa của dòng sông.',
                solutionMd: 'Biến một dòng sông tự nhiên thành một sinh thể có linh hồn và tính cách phong phú: vừa hoang dại, mãnh liệt nơi đại ngàn vừa dịu dàng, sâu lắng, thủy chung khi hòa vào văn hóa cố đô.',
              },
            ],
          },
          {
            id: 'g11-van-c7-l1-d2',
            typeName: 'Dạng 2: Phân tích "cái tôi tác giả" trong Tùy bút và Tản văn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gọi tên các phẩm chất nổi bật của cái tôi tác giả (tài hoa, uyên bác, nhạy cảm, gắn bó sâu nặng với quê hương).',
              'Chứng minh qua vốn tri thức liên ngành và giọng văn giàu chất thơ.',
            ],
            examplePromptMd: 'Qua đoạn trích *Ai đã đặt tên cho dòng sông?*, hãy nêu 3 tính từ chính xác nhất để khái quát cái tôi của Hoàng Phủ Ngọc Tường.',
            exampleSolutionMd:
              'Đó là một cái tôi **tài hoa** (giàu liên tưởng, ngôn từ hoa mĩ), **uyên bác** (am hiểu sâu rộng địa lí, lịch sử, văn hóa, âm nhạc) và **tha thiết yêu quê hương xứ Huế**.',
            practiceItems: [
              {
                id: 'g11-van-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'So sánh điểm khác nhau ngắn gọn giữa **tùy bút** và **tản văn**.',
                hintMd: 'Tùy bút giàu chất thơ, phóng khoáng dài hơi; tản văn ngắn gọn, đời thường, giàu suy ngẫm.',
                solutionMd: 'Tùy bút có dung lượng linh hoạt, dòng liên tưởng phóng khoáng, giàu chất trữ tình và tri thức văn hóa; tản văn thường ngắn gọn, mộc mạc, khai thác chi tiết đời thường để gợi suy ngẫm nhân sinh sâu lắng.',
              },
              {
                id: 'g11-van-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao yếu tố **tự sự** và **trữ tình** trong tùy bút *Ai đã đặt tên cho dòng sông?* lại tạo nên sức hút khác hẳn một bài thuyết minh địa lí thuần túy?',
                hintMd: 'Văn bản địa lí chỉ cung cấp thông tin khách quan, còn kí thổi hồn văn hóa và cảm xúc.',
                solutionMd: 'Bởi kí không chỉ cung cấp số liệu địa lí khô khan mà thổi vào cảnh vật linh hồn, cảm xúc cá nhân, liên tưởng thẩm mĩ và chiều sâu trầm tích văn hóa, đánh thức tình yêu quê hương nơi người đọc.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Đọc hiểu Kí ngoài SGK không sợ lạ',
          title: 'Luôn chia đôi bảng nháp: Cột 1 "Sự thực ghi chép" – Cột 2 "Cái tôi & Liên tưởng"!',
          standardTime: '15 phút',
          proTime: '3 phút',
          standardMd: 'Đọc văn bản tùy bút/tản văn mới nhưng phân tích giống truyện ngắn (đi tìm cốt truyện, xung đột).',
          proMd: 'Nhớ đặc trưng kí KHÔNG có cốt truyện kịch tính mà tỏa sáng ở **chất xác thực + cái tôi trữ tình + ngôn ngữ giàu chất thơ/văn hóa**!',
          traps: [
            'Nhầm tùy bút là văn bản thông tin thuần túy (tùy bút là thể loại **văn học** giàu chất trữ tình!).',
            'Đi tìm nhân vật chính và tình huống truyện giống truyện ngắn.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c7-l1-q1',
            questionMd: 'Đặc trưng quan trọng nhất phân biệt **tùy bút/tản văn** với **truyện ngắn** là:',
            options: [
              'Không sử dụng bất kì biện pháp tu từ nào',
              'Không dựa trên cốt truyện hư cấu mà lấy sự thực đời sống và cái tôi trữ tình của tác giả làm trung tâm',
              'Luôn viết bằng thơ lục bát',
              'Chỉ viết về các nhân vật tưởng tượng',
            ],
            correctIdx: 1,
            explainMd: 'Kí lấy sự thực xác thực kết hợp cảm xúc, suy tưởng của cái tôi tác giả làm trục chính.',
          },
        ],
      },
      {
        id: 'g11-van-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Văn bản thuyết minh có lồng ghép miêu tả, tự sự, biểu cảm',
        titleCtst: 'Kĩ năng viết văn bản thuyết minh tổng hợp (Đa yếu tố sinh động)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Bản chất thuyết minh có lồng ghép:** Mục đích chính vẫn là **cung cấp tri thức khách quan, chính xác** về đối tượng (di tích, lễ hội, tác phẩm, món ăn, hiện tượng tự nhiên); các yếu tố miêu tả, tự sự, biểu cảm, nghị luận chỉ đóng vai trò **bổ trợ** giúp bài viết sinh động, hấp dẫn.',
          '**Tỉ lệ vàng:** Khoảng $70\\%$ tri thức thuyết minh xác thực + $30\\%$ miêu tả, kể câu chuyện nhỏ, bày tỏ cảm xúc/nhận định hợp lí.',
        ],
        formulas: [
          { label: 'Bố cục Thuyết minh lồng ghép', latex: '$\\text{Giới thiệu đối tượng} \\to \\text{Nguồn gốc/Cấu tạo (thuyết minh)} + \\text{Vẻ đẹp (miêu tả/tự sự)} \\to \\text{Giá trị (biểu cảm)}$', note: 'Tuyệt đối không để yếu tố kể/tả lấn át mất mục đích cung cấp thông tin!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c7-l2-d1',
            typeName: 'Dạng 1: Xác định vai trò các yếu tố lồng ghép & Viết đoạn thuyết minh sinh động',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đưa thông tin chính xác trước (thời gian, vị trí, đặc điểm cấu tạo/quy trình).',
              'Chèn 1–2 câu miêu tả bằng giác quan hoặc 1 giai thoại ngắn để bài thuyết minh có hồn.',
            ],
            examplePromptMd: 'Viết 4 câu thuyết minh về *Áo dài Việt Nam* có lồng ghép yếu tố miêu tả và biểu cảm.',
            exampleSolutionMd:
              'Áo dài là trang phục truyền thống tiêu biểu của Việt Nam, gồm phần thân ôm sát tôn dáng và hai tà dài xẻ từ eo xuống qua gối, thường kết hợp với quần ống rộng. Khi người mặc bước đi, hai tà lụa mềm mại khẽ bay trong gió như nét chấm phá dịu dàng giữa phố phường hiện đại *(miêu tả)*. Nhìn tà áo dài thướt tha trong mỗi dịp lễ Tết, lòng mỗi người con đất Việt lại dâng lên niềm tự hào sâu sắc về bản sắc văn hóa dân tộc *(biểu cảm)*.',
            practiceItems: [
              {
                id: 'g11-van-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong một bài văn thuyết minh có lồng ghép miêu tả, tự sự, biểu cảm, yếu tố nào giữ vai trò **chủ đạo** xuyên suốt bài viết? (Nhập `thuyết minh`)',
                hintMd: 'Mục đích chính vẫn là cung cấp tri thức khách quan.',
                expectedAnswer: 'thuyết minh',
                solutionMd: 'Yếu tố **thuyết minh** giữ vai trò chủ đạo; miêu tả, tự sự, biểu cảm chỉ là yếu tố bổ trợ.',
              },
              {
                id: 'g11-van-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 3–4 câu thuyết minh về một món ăn truyền thống (như Bánh chưng hoặc Phở) có lồng ghép 1 câu miêu tả hương vị/màu sắc.',
                hintMd: 'Nêu nguyên liệu chính xác trước, sau đó tả màu sắc, hương thơm.',
                solutionMd: 'Bánh chưng là món ăn biểu tượng ngày Tết cổ truyền của người Việt, được gói bằng lá dong xanh với nguyên liệu gạo nếp cái hoa vàng, đậu xanh bùi và thịt ba chỉ ướp tiêu. Khi cắt bánh, lớp nếp dẻo thơm xanh mướt bao bọc nhân đậu vàng ươm hòa quyện cùng vị béo ngậy của thịt tạo nên hương vị ấm áp khó quên của sum vầy.',
              },
            ],
          },
          {
            id: 'g11-van-c7-l2-d2',
            typeName: 'Dạng 2: Lập dàn ý thuyết minh một di tích/lễ hội hoặc hiện tượng đời sống',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chia mạch trình bày logic: Khái quát $\\to$ Lịch sử/Nguồn gốc $\\to$ Đặc điểm nổi bật (kết hợp tả/kể) $\\to$ Ý nghĩa bảo tồn.',
              'Dùng tiêu đề phụ hoặc câu chuyển ý mạch lạc để người đọc dễ theo dõi.',
            ],
            examplePromptMd: 'Lập 4 ý chính cho bài thuyết minh về *Chợ Bến Thành (TP.HCM)* có lồng ghép yếu tố tự sự, miêu tả.',
            exampleSolutionMd:
              '(1) Giới thiệu vị trí trung tâm Quận 1 và biểu tượng tháp đồng hồ cửa Nam; (2) Lịch sử hình thành từ thế kỉ XIX đến công trình 1914 (tự sự); (3) Kiến trúc 4 cửa chính & không khí giao thương, ẩm thực rộn ràng (miêu tả); (4) Giá trị văn hóa – du lịch và niềm tự hào của người Sài Gòn (biểu cảm).',
            practiceItems: [
              {
                id: 'g11-van-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 1 lỗi thường gặp khiến bài văn thuyết minh lồng ghép bị lạc sang thể loại kể chuyện hoặc biểu cảm thuần túy.',
                hintMd: 'Liên quan đến việc thiếu số liệu, thông tin khách quan.',
                solutionMd: 'Lạm dụng kể chuyện cá nhân và cảm thán tràn lan mà thiếu tri thức xác thực (nguồn gốc, cấu tạo, quy trình, số liệu) về đối tượng.',
              },
              {
                id: 'g11-van-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi lồng ghép yếu tố **nghị luận** vào cuối bài thuyết minh về một di tích lịch sử, em nên bàn về vấn đề gì?',
                hintMd: 'Gắn với trách nhiệm gìn giữ di sản của thế hệ trẻ.',
                solutionMd: 'Bàn về tầm quan trọng của việc bảo tồn di tích trước quá trình đô thị hóa và trách nhiệm quảng bá văn hóa văn minh của giới trẻ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 30s · Quy tắc "Thông tin làm khung – Miêu tả làm màu"',
          title: 'Mỗi đoạn thuyết minh: 2 câu thông tin chuẩn + 1 câu tả/kể đắt!',
          standardTime: '35 phút',
          proTime: '20 phút',
          standardMd: 'Chép thông tin khô khan như từ điển Wikipedia.',
          proMd: 'Giữ vững khung số liệu/sự kiện chuẩn xác, cài cắm đúng 1 câu miêu tả giác quan hoặc 1 câu chuyện nguồn gốc ở mỗi luận điểm là bài vừa chuẩn học thuật vừa giàu cảm xúc!',
          traps: [
            'Bịa đặt thông tin lịch sử, số liệu sai sự thật.',
            'Viết cả bài chỉ toàn cảm xúc chủ quan mà không cung cấp được kiến thức mới cho người đọc.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c7-l2-q1',
            questionMd: 'Yêu cầu **quan trọng nhất** của thông tin đưa vào bài văn thuyết minh là:',
            options: ['Hư cấu thật li kì, bất ngờ', 'Chính xác, khách quan và xác thực', 'Giàu vần điệu như thơ', 'Chỉ dựa trên suy đoán cá nhân'],
            correctIdx: 1,
            explainMd: 'Tính chính xác, khách quan là nguyên tắc hàng đầu của văn bản thuyết minh.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 8 ====================
  {
    id: 'g11-van-c8',
    grade: 11,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 8,
    titleKntt: 'Bài 8: Cấu trúc của văn bản thông tin',
    titleCtst: 'Văn bản thông tin tổng hợp & Dữ liệu phi ngôn ngữ',
    ctstRef: 'Bài 4 & 8 · CTST Ngữ văn 11',
    lessons: [
      {
        id: 'g11-van-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Bố cục, Nhan đề – Sa-pô & Phương tiện phi ngôn ngữ',
        titleCtst: 'Phân tích cấu trúc văn bản thông tin (*Nữ phóng viên đầu tiên*, *Trí thông minh nhân tạo*)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Các thành phần hình thức của VB thông tin:** **Nhan đề** (tóm gọn chủ đề, thu hút), **Sa-pô** (đoạn in đậm đầu bài tóm lược thông tin cốt lõi), **Đề mục** (phân tầng thông tin), **Phương tiện phi ngôn ngữ** (hình ảnh, biểu đồ, infographic, số liệu, bảng biểu).',
          '**Cách trình bày dữ liệu & thông tin:** Theo trật tự thời gian, trật tự nhân quả, mức độ quan trọng (hình tháp ngược báo chí), phân loại đối tượng hoặc so sánh đối chiếu.',
          '**Thái độ, quan điểm người viết:** Dù khách quan, người viết vẫn gửi gắm thái độ (trân trọng, cảnh báo, khuyến nghị) thông qua cách chọn số liệu, đặt nhan đề và từ ngữ đánh giá.',
        ],
        formulas: [
          { label: 'Công thức trả lời tác dụng Phương tiện phi ngôn ngữ', latex: '$\\text{Chỉ rõ loại PT (ảnh/biểu đồ/số liệu)} + \\text{Trực quan hóa thông tin} + \\text{Tăng tính xác thực, hấp dẫn}$', note: 'Đừng quên liên kết cụ thể với nội dung bài đọc!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c8-l1-d1',
            typeName: 'Dạng 1: Phân tích vai trò Nhan đề, Sa-pô, Đề mục & Phương tiện phi ngôn ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ hình thức trực quan trong ngữ liệu (sa-pô, đề mục in đậm, bảng số liệu, hình ảnh).',
              'Nêu tác dụng kép: giúp bố cục khoa học/dễ tra cứu và tăng sức thuyết phục, sinh động cho thông tin.',
            ],
            examplePromptMd: 'Nêu tác dụng của phần **sa-pô** (đoạn văn ngắn in đậm ngay dưới nhan đề) trong một bài báo thông tin.',
            exampleSolutionMd:
              'Tóm lược nhanh những thông tin cốt lõi nhất của bài viết, định hướng tiếp nhận cho người đọc và kích thích sự tò mò để đọc tiếp nội dung chi tiết.',
            practiceItems: [
              {
                id: 'g11-van-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đoạn văn ngắn thường in đậm đặt ngay dưới nhan đề của một bài báo thông tin nhằm tóm tắt nội dung chính gọi là gì? (Nhập `sa-pô`)',
                hintMd: 'Từ vay mượn tiếng Pháp (*chapeau*).',
                expectedAnswer: 'sa-pô',
                solutionMd: 'Gọi là **sa-pô** (đoạn dẫn nhập tóm lược thông tin cốt lõi).',
              },
              {
                id: 'g11-van-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 tác dụng của việc đưa số liệu thống kê cụ thể và biểu đồ vào bài viết về *"Trí thông minh nhân tạo (AI)"*.',
                hintMd: 'Gắn với tính tin cậy, khách quan và khả năng hình dung tốc độ phát triển.',
                solutionMd: '(1) Chứng minh tốc độ phát triển và mức độ ảnh hưởng của AI một cách khách quan, đáng tin cậy; (2) Giúp người đọc hình dung trực quan, dễ so sánh xu hướng hơn là chỉ đọc chữ.',
              },
            ],
          },
          {
            id: 'g11-van-c8-l1-d2',
            typeName: 'Dạng 2: Xác định cách triển khai thông tin & Thái độ của tác giả',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc mạch chuyển ý giữa các đoạn để gọi tên cách triển khai (thời gian, nhân – quả, phân loại hay so sánh).',
              'Phát hiện quan điểm của tác giả ẩn sau cách chọn từ ngữ và kết luận của văn bản.',
            ],
            examplePromptMd: 'Trong văn bản *Trí thông minh nhân tạo* (R. Kurzweil), tác giả thể hiện thái độ lạc quan hay cảnh giác trước tương lai AI?',
            exampleSolutionMd:
              'Tác giả vừa **lạc quan** trước tiềm năng bứt phá phi thường của AI giúp nâng cao năng lực con người, vừa giữ thái độ **tỉnh táo, cảnh giác** về các thách thức đạo đức và kiểm soát công nghệ.',
            practiceItems: [
              {
                id: 'g11-van-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Văn bản *Nữ phóng viên đầu tiên* kể lại sự nghiệp tiên phong của nhà báo Phan Thị Bạch Vân theo các mốc năm tháng từ đầu đến cuối là cách triển khai thông tin theo trật tự nào? (Nhập `thời gian`)',
                hintMd: 'Đi theo dòng lịch sử trước – sau.',
                expectedAnswer: 'thời gian',
                solutionMd: 'Triển khai thông tin theo trật tự **thời gian** (biên niên lịch sử).',
              },
              {
                id: 'g11-van-c8-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Đề xuất 2 cách học sinh THPT sử dụng Trí thông minh nhân tạo (AI) có trách nhiệm trong học tập.',
                hintMd: 'Dùng AI làm trợ lí gợi ý/phản biện thay vì sao chép nguyên văn.',
                solutionMd: '(1) Dùng AI để tra cứu ý tưởng, giải thích khái niệm khó hoặc góp ý sửa lỗi bài làm của chính mình; (2) Luôn kiểm chứng lại thông tin từ nguồn chính thống và không gian lận sao chép bài làm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Quét nhanh VB Thông tin bằng "3 điểm chạm"',
          title: 'Đọc **Nhan đề $\\to$ Sa-pô $\\to$ Các đề mục in đậm** là nắm 80% cấu trúc bài!',
          standardTime: '10 phút',
          proTime: '2 phút',
          standardMd: 'Đọc lướt từng chữ từ đầu tới cuối dễ rối giữa nhiều số liệu.',
          proMd: 'Quét 3 điểm chạm trên trước để dựng "bản đồ thông tin", rồi mới trả lời các câu hỏi chi tiết về cách triển khai và phương tiện phi ngôn ngữ!',
          traps: [
            'Nhầm phương tiện phi ngôn ngữ (hình ảnh, bảng biểu, đồ thị, sơ đồ) với biện pháp tu từ ngôn ngữ.',
            'Cho rằng văn bản thông tin hoàn toàn không thể hiện thái độ hay thông điệp của người viết.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c8-l1-q1',
            questionMd: 'Yếu tố nào sau đây là **phương tiện phi ngôn ngữ** trong văn bản thông tin?',
            options: ['Biện pháp điệp ngữ', 'Biểu đồ hình tròn và hình ảnh minh họa', 'Câu hỏi tu từ', 'Lối kể ngôi thứ nhất'],
            correctIdx: 1,
            explainMd: 'Biểu đồ, hình ảnh, sơ đồ, kí hiệu trực quan là phương tiện phi ngôn ngữ hỗ trợ truyền tải thông tin.',
          },
        ],
      },
      {
        id: 'g11-van-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Thuyết minh về một hiện tượng tự nhiên hoặc vấn đề công nghệ – xã hội',
        titleCtst: 'Thiết kế cấu trúc văn bản thông tin có đề mục, số liệu và giải pháp thực tiễn',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Kĩ năng tổ chức văn bản thông tin hiện đại:** Đặt nhan đề trúng đích, viết sa-pô cô đọng (2–3 câu), phân tách rõ các **đề mục con** (Khái niệm – Cơ chế/Thực trạng – Tác động – Giải pháp).',
          '**Đảm bảo tính minh bạch dữ liệu:** Dẫn nguồn tin cậy (WHO, UNESCO, Bộ GD&ĐT...), trình bày ngắn gọn, rõ ràng, tránh câu văn rườm rà cảm tính.',
        ],
        formulas: [
          { label: 'Khung VB thông tin chuẩn báo chí khoa học', latex: '$\\text{Nhan đề} \\to \\text{Sa-pô} \\to \\text{Đề mục 1 (Là gì?)} \\to \\text{Đề mục 2 (Tác động)} \\to \\text{Đề mục 3 (Hành động)}$', note: 'Mỗi đề mục tập trung 1 trục thông tin duy nhất' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c8-l2-d1',
            typeName: 'Dạng 1: Viết Nhan đề và Sa-pô thu hút, chính xác cho văn bản thông tin',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhan đề ngắn gọn ($\\le 15$ chữ), nêu trực diện đối tượng và góc tiếp cận.',
              'Sa-pô trả lời nhanh câu hỏi *Cái gì? Tại sao đáng quan tâm?* trong 2 câu.',
            ],
            examplePromptMd: 'Viết nhan đề và sa-pô cho văn bản thông tin về hiện tượng *Rác thải nhựa đại dương*.',
            exampleSolutionMd:
              '• **Nhan đề:** *Rác thải nhựa đại dương: Hiểm họa thầm lặng và hành trình giải cứu biển xanh*\n• **Sa-pô:** Hàng triệu tấn nhựa đang trôi nổi trên các đại dương mỗi năm, đe dọa trực tiếp hệ sinh thái biển và chuỗi thức ăn của con người. Hiểu rõ cơ chế ô nhiễm vi nhựa là bước đầu tiên để thay đổi thói quen tiêu dùng hôm nay.',
            practiceItems: [
              {
                id: 'g11-van-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một nhan đề tốt cho văn bản thông tin cần đảm bảo hai tiêu chí cơ bản nào?',
                hintMd: 'Chính xác về chủ đề + ngắn gọn, thu hút người đọc.',
                solutionMd: '(1) Phản ánh chính xác, cô đọng nội dung cốt lõi của văn bản; (2) Ngắn gọn, rõ ràng và có sức thu hút chú ý.',
              },
              {
                id: 'g11-van-c8-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết 1 đoạn sa-pô (2 câu) cho bài thông tin về *"Hội chứng nghiện video ngắn ở giới trẻ"*.',
                hintMd: 'Nêu thực trạng phổ biến + hệ quả đáng chú ý đối với khả năng tập trung.',
                solutionMd: 'Những video ngắn vài chục giây đang chiếm trọn thời gian rảnh của hàng triệu học sinh nhờ thuật toán gợi ý cuốn hút. Tuy nhiên, việc tiêu thụ nội dung quá nhanh và liên tục đang âm thầm làm suy giảm khả năng tập trung sâu và chất lượng giấc ngủ của giới trẻ.',
              },
            ],
          },
          {
            id: 'g11-van-c8-l2-d2',
            typeName: 'Dạng 2: Chuyển hóa dữ liệu thành đoạn văn thông tin mạch lạc (Nhân – Quả)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Sắp xếp các dữ kiện rời rạc theo trục Nguyên nhân $\\to$ Diễn biến $\\to$ Hệ quả.',
              'Dùng từ ngữ liên kết logic (*Do đó, Kết quả là, Theo thống kê...*).',
            ],
            examplePromptMd: 'Triển khai ý theo quan hệ nhân – quả về tác hại của ô nhiễm bụi mịn PM2.5 tại các đô thị lớn.',
            exampleSolutionMd:
              'Khí thải từ mật độ phương tiện giao thông dày đặc kết hợp hoạt động xây dựng tạo ra nồng độ bụi mịn PM2.5 cao. Do kích thước siêu nhỏ (nhỏ hơn $2{,}5\\;\\mu\\text{m}$), hạt bụi dễ dàng xâm nhập sâu vào phế nang và máu, làm gia tăng nguy cơ mắc các bệnh hô hấp và tim mạch.',
            practiceItems: [
              {
                id: 'g11-van-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao khi trình bày một hiện tượng khoa học phức tạp, người viết thường chia bài thành các **đề mục ngắn**?',
                hintMd: 'Giúp cấu trúc mạch lạc, giảm tải nhận thức khi đọc.',
                solutionMd: 'Giúp phân tách rõ ràng từng khía cạnh thông tin, tạo bố cục trực quan giúp người đọc dễ quét ý chính và ghi nhớ lâu hơn.',
              },
              {
                id: 'g11-van-c8-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nếu thiết kế 1 phương tiện phi ngôn ngữ đi kèm bài viết về *Lộ trình giảm rác thải nhựa trường học*, em sẽ chọn loại nào (infographic, sơ đồ quy trình hay bảng so sánh)? Vì sao?',
                hintMd: 'Chọn loại trực quan hóa các bước hành động rõ nhất.',
                solutionMd: 'Chọn **Infographic** hoặc **sơ đồ quy trình 3R (Reduce – Reuse – Recycle)** vì dễ treo bảng tin, màu sắc bắt mắt và giúp học sinh nắm ngay các bước phân loại rác trong 10 giây.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Mô hình "Tháp ngược" của văn bản thông tin',
          title: 'Thông tin QUAN TRỌNG NHẤT đặt ở trên cùng, chi tiết mở rộng đặt phía dưới!',
          standardTime: '30 phút',
          proTime: '15 phút',
          standardMd: 'Vòng vo dẫn dắt mãi đến cuối bài mới nói sự kiện chính.',
          proMd: 'Áp dụng nguyên tắc **tháp ngược**: Nhan đề + Sa-pô chốt ngay trọng tâm, sau đó triển khai 3 đề mục ngắn (Thực trạng – Nguyên nhân/Cơ chế – Giải pháp)!',
          traps: [
            'Quên ngắt đoạn, viết liền một khối chữ dày đặc không có đề mục.',
            'Dùng quá nhiều ngôn từ hoa mĩ, mơ hồ làm mất tính chính xác khoa học.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c8-l2-q1',
            questionMd: 'Cách sắp xếp thông tin từ quan trọng nhất đến chi tiết bổ sung trong văn bản báo chí/thông tin được gọi là mô hình gì?',
            options: ['Hình tháp ngược', 'Kết cấu vòng tròn', 'Đầu cuối tương ứng', 'Dòng ý thức'],
            correctIdx: 0,
            explainMd: 'Mô hình hình tháp ngược đưa thông tin cốt lõi lên đầu giúp người đọc nắm bắt nhanh chóng.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 9 ====================
  {
    id: 'g11-van-c9',
    grade: 11,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 9,
    titleKntt: 'Bài 9: Lựa chọn và hành động',
    titleCtst: 'Lí tưởng sống, Bản lĩnh cá nhân & Nghị luận so sánh hai văn bản',
    ctstRef: 'Bài 9 · CTST Ngữ văn 11 (Tập 2)',
    lessons: [
      {
        id: 'g11-van-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu: Bản lĩnh cá nhân & Trách nhiệm cộng đồng (*Bài ca ngất ngưởng*, *Văn tế nghĩa sĩ Cần Giuộc*)',
        titleCtst: 'Phân tích lí tưởng sống trong thơ hát nói & văn tế trung đại',
        estimatedMinutes: 6,
        summaryBullets: [
          '***Bài ca ngất ngưởng* (Nguyễn Công Trứ – thể Hát nói):** Khẳng định bản lĩnh **cá nhân tài hoa, tự do, không gò bó** bởi khuôn phép tầm thường (*"Đạc ngựa bò vàng đeo ngất ngưởng"*), nhưng cái "ngất ngưởng" ấy đặt trên nền tảng **trách nhiệm và công danh cống hiến** (*"Đã mang tiếng ở trong trời đất / Phải có danh gì với núi sông"*).',
          '***Văn tế nghĩa sĩ Cần Giuộc* (Nguyễn Đình Chiểu):** Tượng đài bi tráng bất tử về người nông dân Nam Bộ áo vải lần đầu tiên bước vào lịch sử chống thực dân Pháp với lòng yêu nước tự nguyện, hào hùng (*"Hỏa mai đánh bằng rơm con cúi..."*, *"Sống đánh giặc, thác cũng đánh giặc"*).',
          '**Điểm gặp gỡ tư tưởng:** Dù là bậc đại thần tài hoa hay người nông dân chân lấm tay bùn, giá trị con người đều được đo bằng **sự lựa chọn dũng cảm và hành động vì cộng đồng, đất nước**.',
        ],
        formulas: [
          { label: 'Bố cục Văn tế cổ điển (4 phần)', latex: '$\\text{Lung khởi} \\to \\text{Thích thực (hồi tưởng công đức)} \\to \\text{Ai vãn (tiếc thương)} \\to \\text{Kết (lời mời hưởng tế)}$', note: 'Văn biền ngẫu giàu phép đối và âm hưởng bi tráng' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c9-l1-d1',
            typeName: 'Dạng 1: Giải mã hình tượng "kẻ ngất ngưởng" & Người nông dân nghĩa sĩ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ biểu hiện tính cách qua hành động, ngôn từ đặc sắc (từ láy *ngất ngưởng* lặp 4 lần; từ ngữ Nam Bộ mộc mạc trong văn Nguyễn Đình Chiểu).',
              'Khẳng định cốt lõi tư tưởng: sống có bản lĩnh, trách nhiệm và khát vọng cống hiến.',
            ],
            examplePromptMd: 'Phân tích ý nghĩa sự đối lập giữa trang bị thô sơ và khí phách anh hùng của nghĩa sĩ Cần Giuộc trong *Văn tế nghĩa sĩ Cần Giuộc*.',
            exampleSolutionMd:
              'Họ chỉ có *"manh áo vải"*, *"ngọn tầm vông"*, *"rơm con cúi"*, đối đầu với tàu đồng, súng đạn tối tân của giặc Pháp; nhưng bằng lòng yêu nước nồng nàn, họ *"đạp rào lướt tới"*, *"đâm ngang, chém ngược"*. Sự tương phản ấy tô đậm vẻ đẹp **bi tráng** phi thường của những anh hùng vô danh.',
            practiceItems: [
              {
                id: 'g11-van-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: '*Bài ca ngất ngưởng* của Nguyễn Công Trứ được sáng tác theo thể loại văn học thuần Việt nào kết hợp chặt chẽ với âm nhạc ca trù? (Nhập `hát nói`)',
                hintMd: 'Còn gọi là ca trù, phóng khoáng về số câu và số chữ.',
                expectedAnswer: 'hát nói',
                solutionMd: 'Sáng tác theo thể **hát nói** — thể loại phóng khoáng, cực kì phù hợp để bộc lộ cá tính tự do.',
              },
              {
                id: 'g11-van-c9-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cái "ngất ngưởng" của Nguyễn Công Trứ có phải là lối sống buông thả, vô trách nhiệm hay không? Vì sao?',
                hintMd: 'Nhìn vào sự nghiệp lúc làm quan và đạo lí "trung hiếu" ông giữ trọn.',
                solutionMd: 'Hoàn toàn không: Nguyễn Công Trứ chỉ "ngất ngưởng" (sống phóng khoáng vượt lễ giáo hình thức) sau khi đã tận tâm làm tròn trách nhiệm kinh bang tế thế và giữ vẹn đạo lí trung hiếu với dân với nước.',
              },
            ],
          },
          {
            id: 'g11-van-c9-l1-d2',
            typeName: 'Dạng 2: Phân tích giọng điệu bi tráng & Ngôn ngữ đậm bản sắc Nam Bộ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giải thích cặp từ **bi** (đau thương, mất mát) và **tráng** (hào hùng, lẫm liệt) hòa quyện trong *Văn tế nghĩa sĩ Cần Giuộc*.',
              'Chỉ ra sức sống của khẩu ngữ Nam Bộ (*mùi tinh chiên, bòng bong, côi cút*) trong việc xây dựng tượng đài nghệ thuật.',
            ],
            examplePromptMd: 'Vì sao nói tiếng khóc trong *Văn tế nghĩa sĩ Cần Giuộc* là tiếng khóc **bi tráng** chứ không hề bi lụy?',
            exampleSolutionMd:
              'Tác phẩm thấm đẫm nỗi đau mất mát (mẹ già ngồi khóc trẻ, vợ yếu chạy tìm chồng), nhưng cái chết của nghĩa sĩ là cái chết chủ động vì nghĩa lớn (*"Thác mà trả nước non rồi nợ"*), nên nỗi đau hóa thành niềm tự hào, bất khuất tiếp sức cho thế hệ sau.',
            practiceItems: [
              {
                id: 'g11-van-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Biện pháp tu từ nổi bật nhất trong nghệ thuật viết văn biền ngẫu ở *Văn tế nghĩa sĩ Cần Giuộc* là gì? (Nhập `đối` hoặc `nói giảm`)',
                hintMd: 'Hai vế sóng đôi cân xứng nhau về thanh điệu và ý nghĩa.',
                expectedAnswer: 'đối',
                solutionMd: 'Phép **đối** (cân xứng từng vế của thể văn biền ngẫu) tạo âm hưởng trang trọng, hào hùng và xúc động.',
              },
              {
                id: 'g11-van-c9-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Liên hệ thông điệp "Lựa chọn và hành động" từ hai tác phẩm trên với định hướng sống của học sinh THPT hôm nay.',
                hintMd: 'Hài hòa giữa phát triển bản sắc cá nhân và trách nhiệm đóng góp cho xã hội.',
                solutionMd: 'Người trẻ hôm nay vừa cần bản lĩnh khẳng định giá trị cá nhân tự tin như Nguyễn Công Trứ, vừa cần tinh thần dấn thân, trách nhiệm trước vận mệnh cộng đồng như các nghĩa sĩ Cần Giuộc.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 20s · Bộ đôi từ khóa cho Bài 9',
          title: 'Nguyễn Công Trứ = **Bản lĩnh tự do + Trách nhiệm**; Nguyễn Đình Chiểu = **Nông dân áo vải + Bi tráng**!',
          standardTime: '15 phút',
          proTime: '3 phút',
          standardMd: 'Chỉ ca ngợi chung chung lòng yêu nước hoặc cá tính mà không chạm tới nét riêng nghệ thuật.',
          proMd: 'Chốt ngay dấu ấn thể loại: **Hát nói phóng khoáng** cho cá tính ngất ngưởng; **Văn tế biền ngẫu + khẩu ngữ Nam Bộ** cho tượng đài nghĩa sĩ!',
          traps: [
            'Hiểu sai nghĩa từ "ngất ngưởng" thành kiêu ngạo, ngông cuồng vô lối.',
            'Tách rời hai vế "bi" và "tráng" khi phân tích *Văn tế nghĩa sĩ Cần Giuộc*.',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c9-l1-q1',
            questionMd: 'Hình tượng trung tâm lần đầu tiên xuất hiện với tư thế anh hùng bi tráng trong văn học Việt Nam qua *Văn tế nghĩa sĩ Cần Giuộc* là:',
            options: ['Bậc đế vương khai quốc', 'Người nông dân áo vải yêu nước chống ngoại xâm', 'Tầng lớp thương nhân thành thị', 'Bậc ẩn sĩ lánh đời'],
            correctIdx: 1,
            explainMd: 'Nguyễn Đình Chiểu là người đầu tiên dựng nên bức tượng đài nghệ thuật bất tử về người nông dân nghĩa sĩ.',
          },
        ],
      },
      {
        id: 'g11-van-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Viết: Nghị luận so sánh, đánh giá hai tác phẩm văn học & NLXH chiều sâu',
        titleCtst: 'Kĩ năng làm bài Nghị luận so sánh hai văn bản (Cấu trúc trọng tâm thi THPT)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Dạng đề mũi nhọn thi THPT mới:** So sánh, đánh giá hai tác phẩm (hai bài thơ hoặc hai đoạn truyện ngắn) cùng đề tài/chủ đề nhưng khác phong cách, thời đại hoặc góc nhìn.',
          '**Cấu trúc Thân bài 4 bước chuẩn điểm cao:** (1) Giới thiệu khái quát 2 văn bản; (2) **Điểm tương đồng** (đề tài, cảm hứng, tư tưởng nhân văn); (3) **Điểm khác biệt** (hình tượng, cấu tứ/điểm nhìn, giọng điệu, ngôn ngữ — đây là phần ăn điểm lớn nhất!); (4) **Lí giải nguyên nhân khác biệt** (thời đại, cá tính sáng tạo) & Đánh giá đóng góp của mỗi tác phẩm.',
        ],
        formulas: [
          { label: 'Công thức Nghị luận So sánh 2 văn bản', latex: '$\\text{Tương đồng (nền chung)} \\to \\text{Khác biệt (nội dung + nghệ thuật)} \\to \\text{Lí giải (Thời đại + Phong cách)}$', note: 'TUYỆT ĐỐI không phân tích riêng rẽ 2 bài rồi bỏ lửng không đối chiếu!' },
        ],
        problemTypes: [
          {
            id: 'g11-van-c9-l2-d1',
            typeName: 'Dạng 1: Lập bảng so sánh Tương đồng – Khác biệt giữa hai văn bản văn học',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kẻ nháp 2 cột song song so sánh theo 3 tiêu chí: (a) Hình tượng/Cảm xúc; (b) Nghệ thuật (thể loại, điểm nhìn, ngôn từ); (c) Thông điệp.',
              'Ưu tiên viết theo **cách so sánh nối tiếp kết hợp song hành** (nêu điểm giống trước, rồi đối chiếu từng khía cạnh khác nhau).',
            ],
            examplePromptMd: 'Lập khung so sánh nhanh quan niệm sống của Nguyễn Công Trứ (*Bài ca ngất ngưởng*) và người nông dân trong *Văn tế nghĩa sĩ Cần Giuộc* (Nguyễn Đình Chiểu).',
            exampleSolutionMd:
              '• **Tương đồng:** Đều đề cao trách nhiệm công dân, khí phách hiên ngang và lựa chọn hành động có ích cho non sông.\n• **Khác biệt:** Nguyễn Công Trứ thể hiện lí tưởng qua tâm thế nhà nho tài tử, cá tính tự do bằng thể *hát nói* phóng khoáng; Nguyễn Đình Chiểu khắc họa lòng yêu nước mộc mạc, bi tráng của tập thể nông dân vô danh qua thể *văn tế* biền ngẫu giàu âm hưởng Nam Bộ.\n• **Lí giải:** Khác biệt về địa vị xã hội, hoàn cảnh lịch sử (thời bình xây dựng công danh vs lúc thực dân xâm lược) và phong cách nghệ thuật.',
            practiceItems: [
              {
                id: 'g11-van-c9-l2-d1-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong bài văn nghị luận so sánh hai tác phẩm văn học, sau khi chỉ ra các điểm tương đồng và khác biệt, bước nào giúp bài viết đạt chiều sâu lí luận và điểm sáng tạo?',
                hintMd: 'Trả lời câu hỏi "Vì sao lại có sự tương đồng và khác biệt ấy?".',
                solutionMd: 'Bước **lí giải nguyên nhân** của sự tương đồng (quy luật nhân bản chung, truyền thống văn học) và sự khác biệt (bối cảnh thời đại, đặc trưng thể loại và cá tính sáng tạo độc đáo của mỗi nhà văn).',
              },
              {
                id: 'g11-van-c9-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nếu chỉ phân tích hết tác phẩm A ở nửa đầu, rồi phân tích hết tác phẩm B ở nửa sau mà không đối chiếu trực tiếp thì bài so sánh mắc lỗi gì?',
                hintMd: 'Biến bài so sánh thành 2 bài phân tích rời rạc.',
                solutionMd: 'Mắc lỗi **phân tích tách rời cơ học**, thiếu tính đối chiếu xuyên suốt; cần có ít nhất 2 đoạn so sánh trực tiếp (tương đồng & khác biệt) theo các tiêu chí rõ ràng.',
              },
            ],
          },
          {
            id: 'g11-van-c9-l2-d2',
            typeName: 'Dạng 2 (Nâng cao): Viết đoạn lí giải & Đánh giá giá trị song hành của hai tác phẩm',
            level: 'NANG_CAO',
            methodSteps: [
              'Đặt hai tác phẩm bình đẳng, không hạ thấp tác phẩm này để nâng tác phẩm kia.',
              'Dùng mệnh đề so sánh linh hoạt (*Nếu tác phẩm A... thì tác phẩm B lại...; Cả hai cùng gặp gỡ ở... nhưng rẽ sang hai ngả nghệ thuật riêng biệt*).',
            ],
            examplePromptMd: 'Viết 3 câu lí giải sự khác biệt giữa hai tác phẩm cùng viết về mùa thu hoặc tình yêu quê hương.',
            exampleSolutionMd:
              'Sự khác biệt ấy trước hết bắt nguồn từ bối cảnh thời đại in dấu lên tâm thức mỗi thế hệ cầm bút. Quan trọng hơn, văn học là lĩnh vực của cái độc đáo: mỗi nhà thơ nhìn thế giới qua một lăng kính thẩm mĩ riêng, tạo nên hai giọng điệu bổ sung làm giàu thêm bức tranh tinh thần của dân tộc.',
            practiceItems: [
              {
                id: 'g11-van-c9-l2-d2-p1',
                level: 'NANG_CAO',
                promptMd: 'Viết 1 câu chuyển ý sử dụng cấu trúc đối chiếu *"Nếu... thì..."* để so sánh giọng điệu hai văn bản.',
                hintMd: 'Nêu đặc sắc giọng điệu văn bản 1 rồi chuyển sang sắc thái riêng của văn bản 2.',
                solutionMd: '*"Nếu tác phẩm thứ nhất chinh phục người đọc bằng giọng điệu phóng khoáng, tự tin đậm dấu ấn cá nhân, thì tác phẩm thứ hai lại gây xúc động sâu xa bởi âm hưởng bi tráng, thiết tha hướng về cộng đồng."*',
              },
              {
                id: 'g11-van-c9-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong phần đánh giá cuối bài nghị luận so sánh 2 tác phẩm, thái độ đúng đắn nhất là chọn 1 tác phẩm "hay hơn" hay khẳng định giá trị riêng bổ sung cho nhau?',
                hintMd: 'Mỗi tác phẩm là một thế giới nghệ thuật độc lập có đóng góp riêng.',
                solutionMd: 'Không xếp hạng hay hạ thấp tác phẩm nào, mà **khẳng định vẻ đẹp và đóng góp riêng độc đáo** của mỗi tác phẩm trong việc làm phong phú bức tranh văn học.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 45s · Từ khóa vàng ăn điểm Nghị luận So sánh',
          title: 'Dùng cặp liên từ **"Cùng... nhưng..."** và **"Nếu A... thì B..."** xuyên suốt bài!',
          standardTime: '50 phút',
          proTime: '30 phút',
          standardMd: 'Viết lan man 2 bài độc lập rồi thêm 2 dòng kết luận vội vàng ở cuối.',
          proMd: 'Bám sát 3 tầng: (1) **Gặp gỡ** ở chủ đề/nhân đạo; (2) **Rẽ nhánh** ở hình tượng & bút pháp nghệ thuật; (3) **Lí giải** bằng thời đại & cá tính sáng tạo — chuẩn 100% barem thi THPT 2025–2027!',
          traps: [
            'Phân tích lệch dung lượng quá lớn (tác phẩm A viết 2 trang, tác phẩm B viết 5 dòng).',
            'Quên so sánh phương diện **nghệ thuật** (thể loại, điểm nhìn, ngôn ngữ, giọng điệu).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-van-c9-l2-q1',
            questionMd: 'Nguyên nhân sâu xa nhất tạo nên **sự khác biệt** giữa hai tác phẩm văn học cùng viết về một đề tài là:',
            options: [
              'Độ dài ngắn của số trang sách',
              'Bối cảnh thời đại, đặc trưng thể loại và cá tính sáng tạo (phong cách) của mỗi tác giả',
              'Tên nhân vật khác nhau',
              'Nhà xuất bản khác nhau',
            ],
            correctIdx: 1,
            explainMd: 'Thời đại, thể loại và phong cách cá nhân của nghệ sĩ quyết định diện mạo riêng độc đáo của mỗi tác phẩm.',
          },
        ],
      },
    ],
  },
]
