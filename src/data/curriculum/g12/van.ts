import type { CurriculumChapter } from '@/types/curriculum'

export const G12_VAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — BÀI 1 ====================
  {
    id: 'g12-van-c1',
    grade: 12,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 1,
    titleKntt: 'Khả năng lớn lao của tiểu thuyết',
    titleCtst: 'Những sắc điệu thi ca & Tiểu thuyết hiện đại',
    ctstRef: 'Bài 1 & 2 · CTST Ngữ văn 12 (Tập 1)',
    lessons: [
      {
        id: 'g12-van-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Tiểu thuyết hiện đại (Điểm nhìn, Ngôn ngữ, Giọng điệu trào phúng)',
        titleCtst: 'Phân tích nhân vật, điểm nhìn & nghệ thuật tự sự trong tiểu thuyết',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Tiểu thuyết hiện đại:** Dung lượng lớn, phản ánh đời sống đa diện, nhân vật đa chiều luôn vận động; nổi bật ở sự **dịch chuyển điểm nhìn** (toàn tri $\\leftrightarrow$ hạn tri, bên ngoài $\\leftrightarrow$ bên trong) và **ngôn ngữ đa thanh**.',
          '**Nghệ thuật trào phúng (vd *Xuân Tóc Đỏ cứu quốc* – Vũ Trọng Phụng):** Xây dựng tình huống phi lí – nghịch lí, tương phản giữa bản chất lưu manh và vỏ bọc "vĩ nhân", ngôn ngữ giễu nhại báo chí thực dân.',
          '**Nỗi buồn chiến tranh (Bảo Ninh):** Dòng ý thức phi tuyến tính, điểm nhìn từ nội tâm nhân vật Kiên, giải thiêng chiến tranh bằng nỗi đau nhân bản sâu sắc.',
        ],
        formulas: [
          {
            label: 'Công thức 4 bước phân tích đoạn trích Tiểu thuyết ngoài SGK',
            latex: '$\\text{Ngôi kể / Điểm nhìn} \\to \\text{Tình huống \& Xung đột} \\to \\text{Nhân vật (Hành động + Tâm lí)} \\to \\text{Thông điệp}$',
            note: 'Đề TN THPT 2027 dùng **100% ngữ liệu ngoài SGK** — nắm chắc kỹ năng đọc thể loại!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c1-l1-d1',
            typeName: 'Dạng 1: Xác định ngôi kể, điểm nhìn trần thuật & hiệu quả nghệ thuật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định ngôi thứ nhất ("tôi") hay ngôi thứ ba, và chỉ rõ điểm nhìn (toàn tri hay gắn với nhân vật cụ thể).',
              'Nêu 2 tác dụng chuẩn: (1) khắc họa chiều sâu nội tâm/tính khách quan; (2) tạo sự đồng cảm hoặc giọng điệu châm biếm.',
            ],
            examplePromptMd: 'Trong một đoạn trích tiểu thuyết ngôi thứ ba nhưng người kể chuyện lại liên tục nhập vào dòng suy nghĩ ám ảnh của nhân vật chính, hãy chỉ ra kiểu điểm nhìn và nêu tác dụng.',
            exampleSolutionMd:
              'Đây là **điểm nhìn bên trong (gắn với ý thức nhân vật)** kết hợp lời nửa trực tiếp.\n**Tác dụng:** Giúp người đọc thâm nhập trực tiếp vào thế giới nội tâm giằng xé, tăng tính chân thực tâm lí và tạo sức lay động sâu sắc.',
            practiceItems: [
              {
                id: 'g12-van-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dấu hiệu nhận biết **lời nửa trực tiếp** trong tiểu thuyết hiện đại là gì?',
                hintMd: 'Lời của người kể chuyện ngôi thứ ba nhưng lại mang nguyên giọng điệu, cảm xúc, câu hỏi tu từ của nhân vật (không có dấu ngoặc kép).',
                solutionMd: 'Lời nửa trực tiếp là sự hòa trộn giữa lời người kể chuyện (ngôi 3) với giọng điệu, ý nghĩ trực tiếp của nhân vật mà không tách bằng dấu hai chấm/ngoặc kép.',
              },
              {
                id: 'g12-van-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phân tích tác dụng của thủ pháp tương phản giữa vỏ bọc hào nhoáng và bản chất rỗng tuếch trong đoạn trích tiểu thuyết trào phúng (viết ngắn 3–4 câu).',
                hintMd: 'Nêu rõ: tạo tiếng cười châm biếm sâu cay, phơi bày sự giả dối của xã hội thượng lưu tư sản và bộc lộ thái độ phê phán của tác giả.',
                solutionMd: 'Thủ pháp tương phản làm bật lên tính chất kệch cỡm, phi lí của thế giới "thượng lưu" nửa mùa, từ đó tạo tiếng cười trào phúng sắc bén và tố cáo sự băng hoại đạo đức xã hội đương thời.',
              },
            ],
          },
          {
            id: 'g12-van-c1-l1-d2',
            typeName: 'Dạng 2: Viết bài văn So sánh, đánh giá hai tác phẩm / đoạn trích truyện – tiểu thuyết',
            level: 'NANG_CAO',
            methodSteps: [
              'Giới thiệu $2$ đoạn trích $\\to$ chỉ ra **điểm tương đồng** (đề tài, giá trị nhân đạo) $\\to$ phân tích sâu **điểm khác biệt** (điểm nhìn, giọng điệu, cách khắc họa nhân vật).',
              'Lí giải nguyên nhân khác biệt (bối cảnh thời đại, phong cách nghệ thuật cá nhân của mỗi nhà văn).',
            ],
            examplePromptMd: 'Lập dàn ý 3 luận điểm chính khi so sánh nghệ thuật kể chuyện của một đoạn trích tiểu thuyết hiện thực phê phán trước 1945 và một đoạn trích tiểu thuyết sau 1975.',
            exampleSolutionMd:
              '**LĐ1 (Tương đồng):** Cùng phản ánh bi kịch con người trước biến động xã hội với tinh thần nhân đạo.\n**LĐ2 (Khác biệt):** Trước 1945 thiên về cốt truyện tuyến tính, điểm nhìn toàn tri, giọng trào phúng/hiện thực; sau 1975 thiên về dòng ý thức phi tuyến tính, điểm nhìn nội tâm đa chiều.\n**LĐ3 (Lí giải):** Do chuyển dịch tư duy nghệ thuật hiện đại và dấu ấn phong cách tác giả.',
            practiceItems: [
              {
                id: 'g12-van-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi viết bài so sánh $2$ tác phẩm truyện, lỗi sai phổ biến nhất khiến bài chỉ đạt điểm trung bình là gì?',
                hintMd: 'Phân tích rời rạc tác phẩm A rồi sang tác phẩm B mà thiếu các tiêu chí đối chiếu song song và thiếu bước lí giải nguyên nhân khác biệt.',
                solutionMd: 'Lỗi phân tích tách rời như hai bài riêng lẻ, không đối chiếu theo tiêu chí rõ ràng và thiếu phần lí giải vì sao có sự khác biệt (thời đại, phong cách).',
              },
              {
                id: 'g12-van-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $1$ câu chủ đề chuyển đoạn kết nối từ điểm giống sang điểm khác giữa hai đoạn trích tiểu thuyết.',
                hintMd: 'Dùng cấu trúc nhượng bộ: "Dù cùng gặp gỡ ở..., song mỗi nhà văn lại khẳng định dấu ấn riêng qua..."',
                solutionMd: '"Dẫu cùng gặp gỡ ở nỗi đau đáu trước thân phận con người, hai nhà văn lại khắc dấu phong cách không trộn lẫn qua cách tổ chức điểm nhìn và giọng điệu trần thuật."',
              },
            ],
          },
        ],
        trick: {
          tag: 'SO SÁNH 3 CỘT',
          title: 'Khung 3 bước ăn trọn điểm bài Nghị luận so sánh $2$ tác phẩm văn học',
          standardTime: '50 phút',
          proTime: '35 phút',
          standardMd: 'Kể tóm tắt hết đoạn A rồi mới sang đoạn B khiến bài lê thê và mất điểm tiêu chí so sánh.',
          proMd: 'Chia thân bài đúng **3 khối**: (1) Khái quát & Điểm tương đồng $\\to$ (2) Đối chiếu khác biệt theo **2–3 tiêu chí** (nội dung + nghệ thuật) $\\to$ (3) Lí giải nguyên nhân & Đánh giá giá trị!',
          traps: [
            'Bẫy đọc hiểu tiểu thuyết: trả lời chung chung "giúp câu chuyện hay hơn, sinh động hơn" — **KHÔNG có điểm**! Phải gọi đúng tên hiệu ứng (tạo giọng trào phúng, khắc sâu bi kịch nội tâm, tăng tính đa thanh...).',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c1-l1-qc1',
            questionMd: 'Đặc trưng nổi bật giúp tiểu thuyết hiện đại khác biệt với truyện trung đại là:',
            options: [
              'Nhân vật đa diện, có sự vận động tâm lí phức tạp và ngôn ngữ đa thanh',
              'Cốt truyện đơn tuyến, nhân vật phân cực thiện – ác cố định',
              'Luôn mở đầu bằng lai lịch quê quán và kết thúc có hậu',
              'Chỉ sử dụng lời kể toàn tri của tác giả',
            ],
            correctIdx: 0,
            explainMd: 'Tiểu thuyết hiện đại chú trọng chiều sâu tâm lí, tính đa diện của nhân vật và sự chuyển dịch điểm nhìn đa thanh.',
          },
        ],
      },
      {
        id: 'g12-van-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Biện pháp tu từ Nói mỉa & Nghịch ngữ · Viết so sánh truyện',
        titleCtst: 'Thực hành tiếng Việt (Nói mỉa, Nghịch ngữ) & Viết bài văn so sánh truyện',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Nói mỉa:** Dùng từ ngữ có nghĩa khen ngợi/tích cực bề mặt nhưng hàm ý châm biếm, mỉa mai sâu cay (thường đi kèm dấu ngoặc kép hoặc ngữ cảnh đối lập, vd: *"bậc vĩ nhân cứu quốc"*).',
          '**Nghịch ngữ:** Đặt cạnh nhau hai từ ngữ có nghĩa trái ngược, tưởng chừng vô lí nhưng lại mở ra tầng nghĩa sâu sắc (vd: *"hạnh phúc của một tang gia"*, *"đám tang vui vẻ"*).',
        ],
        formulas: [
          {
            label: 'Công thức trả lời câu hỏi Biện pháp tu từ (1,0 điểm Đọc hiểu)',
            latex: '$\\text{Gọi tên BPTT} + \\text{Chỉ rõ từ ngữ/hình ảnh} + \\text{Tác dụng nghệ thuật} + \\text{Tác dụng nội dung}$',
            note: 'Thiếu phần "chỉ rõ ngữ liệu" sẽ mất ngay $0{,}25$ điểm theo Rubric Bộ GD!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c1-l2-d1',
            typeName: 'Dạng 1: Nhận diện & Phân tích tác dụng Nói mỉa – Nghịch ngữ trong văn bản',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gọi chính xác tên biện pháp (**nói mỉa** hoặc **nghịch ngữ**) và trích nguyên cụm từ chứa biện pháp.',
              'Giải mã lớp nghĩa đối lập bề mặt – bản chất và nêu thái độ châm biếm/phê phán của người viết.',
            ],
            examplePromptMd: 'Chỉ ra và nêu tác dụng của biện pháp tu từ nghịch ngữ trong nhan đề *"Hạnh phúc của một tang gia"* (Vũ Trọng Phụng).',
            exampleSolutionMd:
              '**Biện pháp:** Nghịch ngữ — đặt cạnh nhau hai khái niệm trái ngược *"hạnh phúc"* (niềm vui) và *"tang gia"* (nỗi đau mất người thân).\n**Tác dụng:** Gây ấn tượng mạnh, kích thích tò mò; phơi bày sự giả dối, bất hiếu, vô đạo đức của đại gia đình tư sản khi mong cụ cố Tổ sớm chết để chia gia tài, qua đó thể hiện tiếng cười châm biếm sắc lạnh.',
            practiceItems: [
              {
                id: 'g12-van-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong câu *"Thật đáng khen cho sự nhiệt tình phá hoại cảnh quan chung của một bộ phận khách du lịch"*, tác giả đã sử dụng biện pháp tu từ nào?',
                hintMd: 'Dùng từ khen ("đáng khen", "nhiệt tình") để phê phán hành vi xấu ("phá hoại").',
                solutionMd: 'Biện pháp **nói mỉa** (kết hợp nghịch ngữ *"nhiệt tình phá hoại"*), tạo sắc thái châm biếm, phê phán gay gắt thói vô ý thức.',
              },
              {
                id: 'g12-van-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu hiệu quả của nghịch ngữ trong cụm từ *"sự im lặng chói tai"* trong một đoạn văn miêu tả không khí căng thẳng.',
                hintMd: 'Phân tích sự kết hợp trái logic giữa "im lặng" (không âm thanh) và "chói tai" (âm thanh gắt).',
                solutionMd: 'Nghịch ngữ *"im lặng chói tai"* diễn tả bầu không khí im ắng đến mức ngột ngạt, căng thẳng tột độ, đè nặng lên tâm lí nhân vật hơn cả tiếng ồn.',
              },
            ],
          },
          {
            id: 'g12-van-c1-l2-d2',
            typeName: 'Dạng 2: Viết đoạn văn Nghị luận văn học 200 chữ phân tích chi tiết/nghệ thuật truyện',
            level: 'VAN_DUNG',
            methodSteps: [
              'Mở đoạn (1–2 câu): giới thiệu tác giả, tác phẩm, đối tượng phân tích.',
              'Thân đoạn (8–10 câu): phân tích $2$ phương diện nội dung + nghệ thuật kèm dẫn chứng ngắn gọn; Kết đoạn (1–2 câu): khái quát giá trị.',
            ],
            examplePromptMd: 'Viết dàn ý đoạn văn khoảng 200 chữ phân tích nghệ thuật trào phúng trong một đoạn trích tiểu thuyết.',
            exampleSolutionMd:
              '1. Mở đoạn: Khẳng định nghệ thuật trào phúng sắc bén là linh hồn của đoạn trích.\n2. Thân đoạn: Tình huống nghịch lí; xây dựng chân dung biếm họa; ngôn ngữ nói mỉa, nghịch ngữ $\\to$ phơi bày bản chất giả dối xã hội.\n3. Kết đoạn: Khẳng định tài năng và thái độ nhân văn ẩn sau tiếng cười của nhà văn.',
            practiceItems: [
              {
                id: 'g12-van-c1-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong đề thi TN THPT 2027, đoạn văn nghị luận $200$ chữ chiếm bao nhiêu điểm trên thang $10$?',
                hintMd: 'Cấu trúc mới: Đọc hiểu $4$đ + Đoạn $200$ chữ $2$đ + Bài $600$ chữ $4$đ.',
                expectedAnswer: '2',
                solutionMd: 'Đoạn văn nghị luận $200$ chữ chiếm **$2{,}0$ điểm**.',
              },
              {
                id: 'g12-van-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đoạn văn $200$ chữ tối ưu nên viết trong khoảng bao nhiêu dòng giấy thi (để vừa đủ sâu sắc vừa không bị loãng, không lố giờ)?',
                hintMd: 'Khoảng $18 - 22$ dòng giấy thi (tương đương $\\approx 200 - 250$ chữ, tuyệt đối KHÔNG xuống dòng tách đoạn!).',
                solutionMd: 'Nên viết gọn trong **$1$ đoạn văn duy nhất dài khoảng $18 - 22$ dòng** giấy thi, tuyệt đối không xuống dòng giữa chừng.',
              },
            ],
          },
        ],
        trick: {
          tag: '4 Ý BPTT FULL 1Đ',
          title: 'Luôn chia đủ 2 lớp tác dụng (Nghệ thuật + Nội dung) cho mọi câu Biện pháp tu từ',
          standardTime: '7 phút',
          proTime: '3 phút',
          standardMd: 'Chỉ gọi tên rồi viết 1 câu cảm tính chung chung, bị trừ nửa số điểm.',
          proMd: 'Trình bày rõ **3 gạch đầu dòng**: (1) Gọi tên + trích dẫn; (2) Về nghệ thuật (tạo nhịp điệu/giọng trào phúng/tính biểu cảm); (3) Về nội dung (nhấn mạnh điều gì + bộc lộ thái độ gì của tác giả)!',
          traps: [
            'Bẫy đoạn văn $200$ chữ nhưng lại xuống dòng chia thành 3 đoạn (Mở – Thân – Kết) $\\Rightarrow$ bị trừ ngay điểm hình thức đoạn văn!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c1-l2-qc1',
            questionMd: 'Cụm từ *"tiếng khóc vui sướng"* hoặc *"hạnh phúc của một tang gia"* là ví dụ điển hình của biện pháp tu từ nào?',
            options: ['Nói giảm nói tránh', 'Nghịch ngữ', 'Hoán dụ', 'Liệt kê'],
            correctIdx: 1,
            explainMd: 'Kết hợp hai yếu tố nghĩa trái ngược nhau trong cùng một cụm từ để tạo sắc thái đặc biệt gọi là nghịch ngữ.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 2 ====================
  {
    id: 'g12-van-c2',
    grade: 12,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 2,
    titleKntt: 'Những thế giới thơ',
    titleCtst: 'Những sắc điệu thi ca (Phong cách cổ điển & lãng mạn)',
    ctstRef: 'Bài 2 · CTST Ngữ văn 12 (Tập 1)',
    lessons: [
      {
        id: 'g12-van-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Phong cách cổ điển, lãng mạn & Yếu tố tượng trưng – siêu thực trong thơ',
        titleCtst: 'Phong cách cổ điển, lãng mạn & Thơ có yếu tố tượng trưng',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Phong cách cổ điển (*Cảm hoài* – Đặng Dung):** Đề cao quy phạm, ước lệ tượng trưng, điển cố, bút pháp tả cảnh ngụ tình, cảm hứng vũ trụ – tráng chí.',
          '**Phong cách lãng mạn (*Tây Tiến* – Quang Dũng):** Giải phóng cái tôi cảm xúc phóng khoáng, trí tưởng tượng bay bổng, bút pháp tương phản (hùng vĩ – thơ mộng, bi tráng – hào hoa).',
          '**Yếu tố tượng trưng & siêu thực (*Đàn ghi ta của Lor-ca* – Thanh Thảo):** Chuyển đổi cảm giác (nhạc – họa – màu sắc), hình ảnh đa nghĩa siêu thực, xóa bỏ dấu câu/cấu trúc logic thông thường để gợi mở tầng sâu tiềm thức.',
        ],
        formulas: [
          {
            label: 'Công thức giải mã Thơ có yếu tố tượng trưng/siêu thực',
            latex: '$\\text{Hình ảnh bề mặt (Thực)} \\xrightarrow{\\text{Liên tưởng / Chuyển đổi cảm giác}} \\text{Tầng nghĩa biểu tượng (Ẩn)}$',
            note: 'Chú ý nhạc tính, khoảng trắng, cấu trúc tự do và biểu tượng xuyên suốt bài thơ!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c2-l1-d1',
            typeName: 'Dạng 1: Nhận diện Phong cách sáng tác & Chủ thể trữ tình, biểu tượng trong thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Quan sát thi liệu: điển cố + ước lệ + niêm luật chặt $\\to$ **Cổ điển**; cái tôi say đắm + thiên nhiên phóng khoáng $\\to$ **Lãng mạn**; hình ảnh kì lạ phi logic + đa nghĩa $\\to$ **Tượng trưng / Siêu thực**.',
              'Chỉ rõ hình thức xuất hiện của chủ thể trữ tình (trực tiếp xưng "tôi/ta" hay ẩn giấu).',
            ],
            examplePromptMd: 'Phân tích yếu tố tượng trưng trong chuỗi hình ảnh *"tiếng đàn bọt nước"* và *"áo choàng đỏ gắt"* (*Đàn ghi ta của Lor-ca* – Thanh Thảo).',
            exampleSolutionMd:
              '**"Tiếng đàn bọt nước":** Chuyển đổi cảm giác (thính giác $\\to$ thị giác), vừa gợi âm thanh tròn đầy lung linh, vừa tượng trưng cho cái đẹp mong manh và số phận bi tráng của nghệ sĩ.\n**"Áo choàng đỏ gắt":** Gợi không gian đấu bò Tây Ban Nha đồng thời biểu tượng cho máu đổ, bạo lực phát xít và khát vọng tự do cháy bỏng.',
            practiceItems: [
              {
                id: 'g12-van-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dấu hiệu dễ thấy nhất của thủ pháp **tương giao (chuyển đổi cảm giác)** trong thơ tượng trưng là gì?',
                hintMd: 'Dùng giác quan này để miêu tả đối tượng vốn thuộc giác quan khác (vd: "tiếng đàn xanh", "giọt âm thanh rơi vỡ").',
                solutionMd: 'Sự hòa trộn nhiều giác quan (nghe thấy màu sắc, nhìn thấy âm thanh, cảm nhận mùi hương thành hình khối) giúp mở rộng biên độ liên tưởng của hình ảnh thơ.',
              },
              {
                id: 'g12-van-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao khi phân tích thơ lãng mạn (như *Tây Tiến*), cần nhấn mạnh sự kết hợp giữa **cảm hứng lãng mạn** và **tinh thần bi tráng**?',
                hintMd: 'Bi tráng = có mất mát hi sinh (bi) nhưng không bi lụy mà vẫn hiên ngang, bất tử hóa bằng vẻ đẹp lí tưởng (tráng).',
                solutionMd: 'Cảm hứng lãng mạn nâng đỡ hiện thực gian khổ, giúp cái chết và mất mát không rơi vào bi lụy mà tỏa sáng khí phách anh hùng, hào hoa bất tử.',
              },
            ],
          },
          {
            id: 'g12-van-c2-l1-d2',
            typeName: 'Dạng 2: Viết bài Nghị luận so sánh, đánh giá hai đoạn thơ',
            level: 'NANG_CAO',
            methodSteps: [
              'Đặt 2 đoạn thơ trong cùng trục đề tài/cảm hứng (vd: nỗi nhớ quê hương, thiên nhiên mùa thu, vẻ đẹp người lính).',
              'So sánh sâu ở **3 tiêu chí**: cảm xúc chủ đạo, hệ thống hình ảnh/biểu tượng, thể thơ – nhạc điệu – ngôn từ.',
            ],
            examplePromptMd: 'Xác định 3 tiêu chí so sánh nhanh hai đoạn thơ viết về mùa thu (1 bài thơ Đường luật trung đại và 1 bài thơ tự do hiện đại).',
            exampleSolutionMd:
              '1. **Tình cảm – cảm hứng:** Nỗi buồn thế sự/hoài cổ (trung đại) vs cảm xúc cái tôi tinh tế, trực tiếp (hiện đại).\n2. **Hình ảnh:** Ước lệ, điển cố (trung đại) vs hình ảnh đời thường, cảm giác mới lạ (hiện đại).\n3. **Thể thơ & Nhịp điệu:** Niêm luật, đối ngẫu chặt chẽ vs vần nhịp tự do linh hoạt theo mạch tâm trạng.',
            practiceItems: [
              {
                id: 'g12-van-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi phân tích một bài thơ tự do ngoài SGK, ngoài hình ảnh và biện pháp tu từ, em nên khai thác thêm yếu tố hình thức nào để bài viết sắc sảo hơn?',
                hintMd: 'Nhịp ngắt câu linh hoạt, vắt dòng, thanh điệu (bằng/trắc), khoảng lặng/cấu trúc khổ thơ.',
                solutionMd: 'Khai thác thêm **thể thơ tự do, cách ngắt nhịp bất thường, kỹ thuật vắt dòng, phối hợp thanh bằng – trắc** làm nổi bật dòng cảm xúc chủ thể trữ tình.',
              },
              {
                id: 'g12-van-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết 2 câu đánh giá giá trị độc đáo của hình thức thơ tượng trưng đối với việc tiếp nhận của độc giả.',
                hintMd: 'Nhấn mạnh tính "đồng sáng tạo": thơ tượng trưng không áp đặt một nghĩa duy nhất mà mời gọi người đọc tự mở khóa tầng nghĩa.',
                solutionMd: 'Bằng hệ thống biểu tượng đa nghĩa và nhịp điệu giàu nhạc tính, thơ tượng trưng mở ra khoảng trống thẩm mĩ rộng lớn, biến người đọc từ kẻ tiếp nhận thụ động thành người đồng sáng tạo cùng thi sĩ.',
              },
            ],
          },
        ],
        trick: {
          tag: '4 TẦNG ĐỌC THƠ',
          title: 'Giải mã mọi bài thơ ngoài SGK trong 3 phút bằng khung 4 tầng',
          standardTime: '15 phút',
          proTime: '4 phút',
          standardMd: 'Diễn xuôi lại từng câu thơ dài dòng mà không chạm được tầng nghệ thuật.',
          proMd: 'Quét đúng **4 tầng**: (1) Thể thơ & Mạch cảm xúc $\\to$ (2) Chủ thể trữ tình $\\to$ (3) Từ khóa/Hình ảnh biểu tượng & BPTT $\\to$ (4) Phong cách & Thông điệp nhân sinh!',
          traps: [
            'Bẫy đọc thơ ngoài SGK hay chép lại nguyên cả khổ thơ dài mà không **tách từ ngữ đắt giá** ("nhãn tự") ra bình giảng!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c2-l1-qc1',
            questionMd: 'Đặc điểm nào sau đây thuộc về **phong cách cổ điển** trong thơ trung đại?',
            options: [
              'Đề cao tính quy phạm, bút pháp ước lệ tượng trưng và điển cố',
              'Phá vỡ hoàn toàn niêm luật, sử dụng hình ảnh siêu thực phi logic',
              'Đề cao cái tôi cá nhân bản năng và cảm giác trực tiếp',
              'Xóa bỏ dấu câu và viết theo dòng ý thức',
            ],
            correctIdx: 0,
            explainMd: 'Phong cách cổ điển tôn trọng chuẩn mực quy phạm, sử dụng thi liệu ước lệ, điển cố và sự hài hòa cân đối.',
          },
        ],
      },
      {
        id: 'g12-van-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Tác dụng của Điệp cấu trúc, Đối & Mở rộng nghĩa từ thơ',
        titleCtst: 'Giữ gìn và phát triển tiếng Việt · Tác dụng của biện pháp tu từ trong thơ',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Phát triển tiếng Việt trong thơ ca:** Nhà thơ sáng tạo kết hợp từ mới lạ, chuyển loại từ (danh từ $\\to$ động từ/tính từ), mở rộng nghĩa ẩn dụ để tăng sức gợi (vd: *"mùa xuân nho nhỏ"*, *"những giọt âm thanh"*).',
          '**Điệp cấu trúc & Phép đối:** Tạo tính nhạc vang vọng, nhấn mạnh cảm xúc dâng trào và khắc sâu sự tương phản/cân xứng của hình tượng thơ.',
        ],
        formulas: [
          {
            label: 'Khung nhận diện sáng tạo ngôn từ thơ',
            latex: '$\\text{Kết hợp từ bất thường / Chuyển loại từ} \\to \\text{Lạ hóa hình ảnh} \\to \\text{Gợi chiều sâu cảm xúc}$',
            note: 'Cực hay xuất hiện ở câu hỏi Thông hiểu 1,0đ đề đọc hiểu thơ THPT!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c2-l2-d1',
            typeName: 'Dạng 1: Phân tích tác dụng của cách kết hợp từ mới lạ & điệp cấu trúc trong thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ ra cụm từ kết hợp lạ hóa (phá vỡ logic thông thường) hoặc mẫu câu lặp lại.',
              'Nêu tác dụng: tạo nhạc điệu + nhấn mạnh cảm xúc + thể hiện cá tính sáng tạo của nhà thơ.',
            ],
            examplePromptMd: 'Nêu hiệu quả thẩm mĩ của cụm từ *"nghe nắng xuống"* hoặc *"mặt trời của bắp thì nằm trên đồi / mặt trời của mẹ em nằm trên lưng"*.',
            exampleSolutionMd:
              'Ẩn dụ kết hợp điệp cấu trúc *"mặt trời của..."* biến đứa con nhỏ bé thành nguồn sáng, nguồn sống thiêng liêng của người mẹ, tạo nhịp điệu êm dịu như lời ru và thấm đẫm tình mẫu tử.',
            practiceItems: [
              {
                id: 'g12-van-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong hai câu thơ *"Dốc lên khúc khuỷu dốc thăm thẳm / Heo hút cồn mây súng ngửi trời"*, cụm từ *"súng ngửi trời"* sử dụng biện pháp tu từ gì và gợi ấn tượng ra sao?',
                hintMd: 'Nhân hóa ("ngửi") kết hợp nói quá, vừa khắc họa đỉnh núi cao chót vót vừa thể hiện nét tinh nghịch, lạc quan của người lính.',
                solutionMd: 'Nhân hóa kết hợp phóng đại: khắc họa độ cao ngất trời của núi rừng Tây Bắc đồng thời toát lên tâm hồn trẻ trung, tinh nghịch, hiên ngang của người lính Tây Tiến.',
              },
              {
                id: 'g12-van-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sự xuất hiện liên tiếp của nhiều thanh trắc ở câu *"Dốc lên khúc khuỷu dốc thăm thẳm"* và toàn thanh bằng ở câu *"Nhà ai Pha Luông mưa xa khơi"* tạo hiệu quả gì?',
                hintMd: 'Tương phản âm hưởng: gập ghềnh, cheo leo vs mênh mông, êm ả, thư thái.',
                solutionMd: 'Thanh trắc dày đặc tạo cảm giác chênh vênh, hiểm trở của dốc núi; câu toàn thanh bằng mở ra không gian mềm mại, bồng bềnh, vơi đi nhọc nhằn hành quân.',
              },
            ],
          },
          {
            id: 'g12-van-c2-l2-d2',
            typeName: 'Dạng 2: Xác định & Bảo vệ sự trong sáng của tiếng Việt (Lỗi dùng từ, pha tạp)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt vay mượn hợp lí (thuật ngữ khoa học chưa có từ thay thế) với lạm dụng tiếng nước ngoài gây khó hiểu.',
            ],
            examplePromptMd: 'Nhận xét hiện tượng pha trộn tiếng Anh tùy tiện trong giao tiếp tiếng Việt đời thường ("Hôm nay mình thấy hơi down mood quá").',
            exampleSolutionMd:
              'Đây là biểu hiện lạm dụng từ ngoại lai khi tiếng Việt đã có sẵn từ tương đương giàu sắc thái (*buồn, chán nản, tụt tâm trạng*), làm mất sự trong sáng và giảm hiệu quả giao tiếp với đa số người nghe.',
            practiceItems: [
              {
                id: 'g12-van-c2-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Từ nào sau đây là vay mượn **hợp lí** cần thiết trong tiếng Việt hiện đại: "internet", "sofa", hay "deadline" khi viết bài văn nghị luận trang trọng?',
                hintMd: '"Internet" đã Việt hóa phổ thông và không có từ thuần Việt thay thế ngắn gọn; trong bài văn trang trọng nên dùng "hạn chót" thay vì "deadline".',
                solutionMd: '"Internet" là từ vay mượn hợp lí đã chuẩn hóa; còn trong bài văn nghị luận trang trọng nên dùng từ thuần Việt như *"hạn chót"* thay cho *"deadline"*.',
              },
              {
                id: 'g12-van-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu 2 việc làm thiết thực của học sinh lớp 12 để giữ gìn và phát triển sự trong sáng của tiếng Việt.',
                hintMd: 'Viết đúng chính tả, dùng từ chuẩn ngữ cảnh (không lạm dụng tiếng lóng/teencode); đọc nhiều tác phẩm văn học và trau dồi vốn từ tiếng Việt.',
                solutionMd: '(1) Viết đúng chuẩn chính tả – ngữ pháp, hạn chế lạm dụng tiếng lóng và pha tạp ngoại ngữ; (2) Đọc sách văn học để làm giàu vốn từ và lan tỏa cách diễn đạt chuẩn mực trên mạng xã hội.',
              },
            ],
          },
        ],
        trick: {
          tag: 'THANH BẰNG / TRẮC',
          title: 'Bình nhạc điệu câu thơ ghi điểm cộng sáng tạo cực dễ',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Chỉ phân tích nghĩa đen của từ mà bỏ qua hoàn toàn âm thanh câu thơ.',
          proMd: 'Đếm nhanh: nhiều thanh **trắc (sắc, hỏi, ngã, nặng)** $\\to$ gập ghềnh, day dứt, mạnh mẽ; nhiều thanh **bằng (ngang, huyền)** $\\to$ êm ái, mênh mang, sâu lắng!',
          traps: [
            'Bẫy nói "Giữ gìn sự trong sáng của tiếng Việt là cấm tuyệt đối mọi từ mượn nước ngoài" — **SAI**! Tiếng Việt phát triển nhờ tiếp thu có chọn lọc từ mượn cần thiết.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c2-l2-qc1',
            questionMd: 'Biện pháp nào góp phần tạo nên nhịp điệu dồn dập, nhấn mạnh cảm xúc mãnh liệt trong một đoạn thơ?',
            options: ['Điệp cấu trúc câu và điệp từ', 'Chú thích nguồn gốc từ vựng', 'Dùng nhiều số liệu thống kê', 'Chuyển sang lối kể biên niên'],
            correctIdx: 0,
            explainMd: 'Điệp cấu trúc và điệp từ tạo tiết tấu trùng điệp, gia tăng sức biểu cảm và nhấn mạnh ý trung tâm.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 3 ====================
  {
    id: 'g12-van-c3',
    grade: 12,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 3,
    titleKntt: 'Lập luận trong văn bản nghị luận',
    titleCtst: 'Những chân trời kí ức & Văn bản nghị luận xã hội',
    ctstRef: 'Bài 3 · CTST Ngữ văn 12 (Tập 1)',
    lessons: [
      {
        id: 'g12-van-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản nghị luận (Luận đề, Luận điểm, Lí lẽ, Bằng chứng & Thao tác lập luận)',
        titleCtst: 'Phân tích hệ thống lập luận trong văn bản nghị luận',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hệ thống lập luận 4 tầng:** **Luận đề** (vấn đề bao trùm toàn bài) $\\to$ **Luận điểm** (các ý lớn triển khai luận đề) $\\to$ **Lí lẽ** (lập luận logic) + **Bằng chứng** (dẫn chứng thực tế/số liệu/trích dẫn).',
          '**6 Thao tác lập luận kinh điển:** Giải thích, Phân tích, Chứng minh, Bình luận, **So sánh**, **Bác bỏ** (cực hay hỏi trong Đọc hiểu!).',
          '**Ngôn ngữ & Giọng điệu nghị luận:** Sắc bén, khách quan nhưng giàu cảm xúc thuyết phục (kết hợp yếu tố biểu cảm, tự sự hoặc câu hỏi tu từ).',
        ],
        formulas: [
          {
            label: 'Sơ đồ đọc ngược tìm Luận đề trong 15 giây',
            latex: '$\\text{Nhan đề} + \\text{Câu chủ đề mở/kết đoạn} \\Longrightarrow \\text{Luận đề chính xác 100\\%}$',
            note: 'Bằng chứng luôn đi sau lí lẽ để xác thực; thiếu một trong hai sẽ giảm sức thuyết phục!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c3-l1-d1',
            typeName: 'Dạng 1: Xác định Luận đề, Mối quan hệ Luận điểm – Lí lẽ – Bằng chứng & Thao tác lập luận',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tách riêng câu nêu ý kiến (luận điểm), câu phân tích nguyên nhân/ý nghĩa (lí lẽ) và chi tiết sự kiện/con số/tên người (bằng chứng).',
              'Nêu rõ tác dụng của bằng chứng: tăng tính chân thực, khách quan và sức thuyết phục cho lập luận.',
            ],
            examplePromptMd: 'Trong một đoạn văn nghị luận, tác giả nêu nhận định *"Đọc sách giúp mở rộng biên giới tư duy"*, sau đó trích dẫn thống kê của UNESCO và câu chuyện tự học của Bill Gates. Hãy phân tích mối quan hệ giữa lí lẽ và bằng chứng.',
            exampleSolutionMd:
              'Lí lẽ định hướng góc nhìn và giải thích giá trị cốt lõi của việc đọc sách; bằng chứng (số liệu UNESCO, Bill Gates) cụ thể hóa và chứng thực cho lí lẽ, giúp lập luận chặt chẽ, khách quan và giàu sức thuyết phục.',
            practiceItems: [
              {
                id: 'g12-van-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi tác giả đưa ra quan điểm sai lệch phổ biến rồi dùng lí lẽ và sự thật để phủ nhận nó, đó là thao tác lập luận nào?',
                hintMd: 'Phủ định ý kiến sai lệch để khẳng định chân lí: thao tác **bác bỏ**.',
                solutionMd: 'Thao tác lập luận **bác bỏ** (giúp lập luận sắc bén, đa chiều và làm nổi bật quan điểm đúng đắn).',
              },
              {
                id: 'g12-van-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu tác dụng của việc kết hợp **yếu tố biểu cảm** (cảm thán, câu hỏi tu từ) trong văn bản nghị luận.',
                hintMd: 'Không chỉ thuyết phục bằng lí trí mà còn tác động mạnh vào tình cảm, đánh thức trách nhiệm người đọc.',
                solutionMd: 'Giúp bài nghị luận bớt khô khan, vừa thuyết phục bằng lí lẽ sắc bén vừa lay động cảm xúc, khơi gợi sự đồng cảm và hành động nơi người đọc.',
              },
            ],
          },
          {
            id: 'g12-van-c3-l1-d2',
            typeName: 'Dạng 2: Trả lời câu hỏi Vận dụng Đọc hiểu ("Anh/Chị có đồng tình với quan điểm...?")',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bước 1: Nêu rõ thái độ dứt khoát (**Đồng tình** / **Không đồng tình** / **Đồng tình một phần**).',
              'Bước 2: Đưa **2–3 lí lẽ thuyết phục** (khuyến khích lập luận hai chiều sâu sắc nếu chọn đồng tình một phần!).',
            ],
            examplePromptMd: 'Anh/Chị có đồng tình với quan điểm *"Thất bại là điều tồi tệ nhất cần tránh bằng mọi giá"* không? Vì sao?',
            exampleSolutionMd:
              '**Không đồng tình.** Vì: (1) Thất bại là một phần tất yếu của quá trình trưởng thành, giúp ta nhận ra giới hạn bản thân; (2) Nếu sợ thất bại đến mức không dám thử sức, con người sẽ đánh mất cơ hội đổi mới và bứt phá.',
            practiceItems: [
              {
                id: 'g12-van-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi trả lời câu hỏi *"Thông điệp nào có ý nghĩa nhất đối với anh/chị?"* (1,0 điểm), cần trình bày mấy phần để ăn trọn điểm?',
                hintMd: '2 phần bắt buộc: (1) Gọi tên 1 thông điệp cụ thể sát văn bản ($0{,}25$đ); (2) Lí giải sâu sắc vì sao nó ý nghĩa với bản thân/thế hệ trẻ bằng 2–3 ý ($0{,}75$đ).',
                solutionMd: 'Cần đủ **2 phần**: (1) Nêu rõ $1$ thông điệp ngắn gọn rút từ văn bản; (2) Lí giải thấu đáo $2-3$ lí do gắn với thực tế người trẻ hiện nay.',
              },
              {
                id: 'g12-van-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao lựa chọn **"Đồng tình một phần"** với các quan điểm có tính cực đoan thường giúp thí sinh ghi điểm cao về tư duy phản biện?',
                hintMd: 'Tránh tư duy nhị nguyên trắng–đen, nhìn nhận được cả mặt hợp lí lẫn giới hạn của vấn đề.',
                solutionMd: 'Vì tư duy phản biện đa chiều giúp thí sinh vừa thừa nhận hạt nhân hợp lí trong phát biểu vừa chỉ ra giới hạn/ngoại lệ trong bối cảnh thực tiễn, thể hiện bản lĩnh lập luận trưởng thành.',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHẢN BIỆN 2 CHIỀU',
          title: 'Bí kíp ăn trọn điểm câu "Đồng tình / Không đồng tình" (1,0 điểm)',
          standardTime: '8 phút',
          proTime: '4 phút',
          standardMd: 'Chỉ viết "Em đồng tình vì câu nói đó rất đúng và có ý nghĩa với cuộc sống" (chỉ được $0{,}25$đ!).',
          proMd: 'Dùng cấu trúc **3 gạch ý**: Chốt quan điểm $\\to$ **Thứ nhất** (về mặt nhận thức/bản thân) $\\to$ **Thứ hai** (về mặt xã hội/nếu không có nó sẽ ra sao — lập luận phản chứng)!',
          traps: [
            'Bẫy đề hỏi *"Theo tác giả / Theo đoạn trích..."* (câu Nhận biết): **PHẢI bám sát nguyên văn đoạn trích**, KHÔNG tự bịa ý ngoài văn bản!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c3-l1-qc1',
            questionMd: 'Thành phần nào đóng vai trò là tư tưởng trung tâm, bao trùm và chi phối toàn bộ văn bản nghị luận?',
            options: ['Bằng chứng', 'Luận đề', 'Câu chuyển đoạn', 'Phép điệp ngữ'],
            correctIdx: 1,
            explainMd: 'Luận đề là vấn đề trung tâm lớn nhất chi phối mọi luận điểm, lí lẽ và bằng chứng trong văn bản.',
          },
        ],
      },
      {
        id: 'g12-van-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Viết bài văn Nghị luận xã hội 600 chữ chuẩn Rubric 4,0 điểm TN THPT 2027',
        titleCtst: 'Viết bài văn nghị luận về một vấn đề liên quan đến tuổi trẻ',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Trọng tâm đề TN THPT 2027 (4,0 điểm):** Viết bài văn nghị luận (~600 chữ) về một vấn đề liên quan đến **tuổi trẻ** (AI & bản lĩnh người trẻ, áp lực đồng trang lứa, bản sắc văn hóa, khởi nghiệp, sống xanh, công dân toàn cầu...).',
          '**Cấu trúc 5 phần ăn trọn Rubric 4,0 điểm:** (1) Mở bài dẫn dắt trực diện; (2) Giải thích khái niệm; (3) Phân tích **2–3 luận điểm** + **bằng chứng mới, đắt giá**; (4) **Bàn luận mở rộng / Phản biện trái chiều** (điểm phân hóa $8+$ lên $9+$!); (5) **Bài học nhận thức & Hành động cụ thể** của tuổi trẻ.',
        ],
        formulas: [
          {
            label: 'Khung 5 Đoạn NLXH 600 chữ (4,0 điểm)',
            latex: '$\\text{Mở (5 dòng)} \\to \\text{Giải thích (6 dòng)} \\to \\text{Bàn luận + DC (25 dòng)} \\to \\text{Phản biện (10 dòng)} \\to \\text{Hành động + Kết (14 dòng)}$',
            note: 'Tổng khoảng $60$ dòng giấy thi (~$600-700$ chữ), viết trong tối đa **$45-50$ phút**!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c3-l2-d1',
            typeName: 'Dạng 1: Chọn bằng chứng thời sự sắc bén & Xây dựng đoạn Phản biện trái chiều',
            level: 'VAN_DUNG',
            methodSteps: [
              'Loại bỏ bằng chứng mòn sáo (Edison, Nick Vujicic lặp lại quá nhiều); thay bằng bằng chứng **thời sự 2023–2026** (nhà khoa học trẻ, vận động viên, dự án cộng đồng Sài Gòn Xanh, ứng dụng AI trong giáo dục/y tế...).',
              'Đoạn phản biện dùng mẫu: *"Tuy nhiên, không ít người lại ngộ nhận rằng... Thực chất..."* để lật ngược vấn đề tinh tế.',
            ],
            examplePromptMd: 'Với đề bài *"Bản lĩnh của người trẻ trong kỉ nguyên Trí tuệ nhân tạo (AI)"*, hãy viết nhanh ý chính cho phần **Phản biện / Trao đổi ý kiến trái chiều**.',
            exampleSolutionMd:
              '**Ý kiến trái chiều:** Có người bi quan cho rằng AI sẽ thay thế hoàn toàn con người nên nỗ lực học tập trở nên vô nghĩa; ngược lại, có bạn trẻ lại ỷ lại, sao chép hoàn toàn từ AI.\n**Phản biện:** AI chỉ thay thế những công việc lặp lại thiếu sáng tạo; bản lĩnh người trẻ là làm chủ công cụ AI nhưng vẫn giữ vững tư duy phản biện, đạo đức và cảm xúc nhân văn — điều máy móc không thể sao chép.',
            practiceItems: [
              {
                id: 'g12-van-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong cấu trúc đề thi TN THPT môn Ngữ văn từ 2025–2027, bài văn nghị luận khoảng $600$ chữ chiếm bao nhiêu điểm?',
                hintMd: 'Đọc hiểu $4$đ + Đoạn $200$ chữ $2$đ + Bài $600$ chữ $4$đ.',
                expectedAnswer: '4',
                solutionMd: 'Bài văn nghị luận $600$ chữ chiếm **$4{,}0$ điểm** ($40\\%$ tổng điểm bài thi!).',
              },
              {
                id: 'g12-van-c3-l2-d1-p2',
                level: 'NANG_CAO',
                promptMd: 'Với đề tài *"Áp lực đồng trang lứa (Peer pressure) của người trẻ hiện nay"*, hãy đề xuất $2$ luận điểm phân tích hai mặt (tiêu cực và tích cực).',
                hintMd: 'Mặt tích cực: động lực tự hoàn thiện nếu biết chuyển hóa đúng; mặt tiêu cực: đánh mất bản sắc, lo âu kéo dài nếu so sánh mù quáng.',
                solutionMd: '**LĐ1:** Khi nhìn nhận đúng đắn, thành công của bạn bè trở thành tấm gương và động lực lành mạnh thúc đẩy ta tiến bộ.\n**LĐ2:** Nếu sa vào so sánh cực đoan trên mạng xã hội, áp lực đồng trang lứa dễ bào mòn lòng tự trọng và khiến người trẻ đánh mất nhịp đi riêng của bản thân.',
              },
            ],
          },
          {
            id: 'g12-van-c3-l2-d2',
            typeName: 'Dạng 2: Viết Mở bài ấn tượng & Bài học hành động "3 cấp độ" (Tránh hô khẩu hiệu)',
            level: 'NANG_CAO',
            methodSteps: [
              'Mở bài đi từ một nghịch lí thời đại, một câu danh ngôn đắt giá hoặc một trải nghiệm gần gũi của thế hệ Gen Z.',
              'Bài học hành động chia cụ thể: (1) Thay đổi nhận thức; (2) Hành động nhỏ hàng ngày của cá nhân; (3) Lan tỏa tới cộng đồng.',
            ],
            examplePromptMd: 'Chuyển câu hô khẩu hiệu chung chung *"Học sinh chúng ta cần chung tay bảo vệ môi trường"* thành một giải pháp hành động cụ thể, thuyết phục cho bài văn 600 chữ.',
            exampleSolutionMd:
              '"Thay vì dừng lại ở những khẩu hiệu trên mạng xã hội, mỗi người trẻ có thể bắt đầu từ việc từ chối đồ nhựa dùng một lần tại căn-tin trường học, phân loại rác tại nguồn và tích cực tham gia các chiến dịch làm sạch kênh rạch địa phương như nhóm Sài Gòn Xanh."',
            practiceItems: [
              {
                id: 'g12-van-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi đưa bằng chứng vào bài NLXH 600 chữ, độ dài tối ưu cho mỗi bằng chứng là bao nhiêu câu để không biến bài nghị luận thành bài kể chuyện?',
                hintMd: 'Chỉ tóm gọn sự kiện trong $2 - 3$ câu rồi dành $2$ câu phân tích móc nối lại luận điểm!',
                solutionMd: 'Mỗi bằng chứng chỉ nên tóm lược tinh gọn trong **$2 - 3$ câu** và phải có câu bình luận kết nối trực tiếp về luận điểm đang chứng minh.',
              },
              {
                id: 'g12-van-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết 1 đoạn mở bài trực diện (~4 câu) cho đề *"Tuổi trẻ với việc giữ gìn bản sắc văn hóa dân tộc trong thời đại hội nhập"*.',
                hintMd: 'Dùng tương phản giữa "toàn cầu hóa/công dân số" và "gốc rễ bản sắc văn hóa".',
                solutionMd: '"Trong dòng chảy phẳng của toàn cầu hóa, khi chỉ một cú chạm màn hình có thể kết nối ta với cả thế giới, câu hỏi *Ta là ai?* lại trở nên cấp thiết hơn bao giờ hết. Hội nhập không đồng nghĩa với hòa tan. Với thế hệ trẻ hôm nay, giữ gìn và làm mới bản sắc văn hóa dân tộc chính là tấm hộ chiếu tinh thần giá trị nhất để bước ra thế giới bằng sự tự tin."',
              },
            ],
          },
        ],
        trick: {
          tag: 'RUBRIC 4Đ NLXH',
          title: 'Bắt buộc có đoạn "Trao đổi ý kiến trái chiều" để vượt ngưỡng 3,25 → 3,75/4,0đ!',
          standardTime: '55 phút',
          proTime: '42 phút',
          standardMd: 'Chỉ ca ngợi một chiều từ đầu đến cuối khiến bài văn thiếu chiều sâu phản biện.',
          proMd: 'Trong Rubric chấm thi TN THPT mới, mục **"trao đổi với ý kiến trái chiều / bàn luận mở rộng"** là tiêu chí bắt buộc cho mức điểm Giỏi! Luôn dành 1 đoạn riêng (~8–10 dòng) bắt đầu bằng *"Tuy nhiên, có ý kiến cho rằng..."*!',
          traps: [
            'Bẫy viết quá dài (hơn 3 mặt giấy) cho bài NLXH 600 chữ làm cháy giờ không kịp hoàn thiện đoạn 200 chữ hoặc đọc hiểu!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c3-l2-qc1',
            questionMd: 'Yếu tố nào sau đây quyết định tính thuyết phục sắc bén và điểm phân hóa cao ($8{,}5 - 9{,}5$) trong bài văn NLXH 600 chữ chuẩn GDPT 2018?',
            options: [
              'Có lập luận phản biện trao đổi ý kiến trái chiều kết hợp bằng chứng thời sự chọn lọc',
              'Chép thật nhiều câu danh ngôn dài ở mở bài và kết bài',
              'Kể lại thật dài chi tiết tiểu sử của một nhân vật nổi tiếng',
              'Chỉ lặp lại các khẩu hiệu đạo đức quen thuộc',
            ],
            correctIdx: 0,
            explainMd: 'Tư duy phản biện đa chiều (trao đổi ý kiến trái chiều) và bằng chứng mới mẻ, phân tích sâu là tiêu chí phân hóa cao nhất của Rubric.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 4 ====================
  {
    id: 'g12-van-c4',
    grade: 12,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 4,
    titleKntt: 'Yếu tố kì ảo trong truyện kể',
    titleCtst: 'Yếu tố kì ảo trong truyện truyền kì & truyện hiện đại',
    ctstRef: 'Bài 1 · CTST Ngữ văn 12 (Tập 1)',
    lessons: [
      {
        id: 'g12-van-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Truyện truyền kì trung đại & Yếu tố kì ảo trong truyện ngắn hiện đại',
        titleCtst: 'Đọc hiểu Truyện truyền kì và Truyện có yếu tố kì ảo',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Truyện truyền kì (*Hải khẩu linh từ* – Đoàn Thị Điểm):** Kết hợp giữa **cái thực** (địa danh, lịch sử, phong tục) và **cái kì ảo** (thần linh, mộng mị, báo ứng) nhằm ca ngợi phẩm hạnh con người và gửi gắm bài học đạo lí, khát vọng công lí.',
          '**Truyện hiện đại có yếu tố kì ảo (*Muối của rừng* – Nguyễn Huy Thiệp):** Không nhằm giải thích siêu nhiên mà dùng yếu tố kì ảo (hoa tử huyền $30$ năm nở một lần mang điềm lành) để **biểu tượng hóa sự thức tỉnh lương tri** và mối giao hòa người – thiên nhiên.',
        ],
        formulas: [
          {
            label: 'Chức năng 3 lớp của Yếu tố kì ảo',
            latex: '$\\text{Tạo sức hấp dẫn cốt truyện} + \\text{Phản ánh hiện thực sâu kín} + \\text{Gửi gắm khát vọng nhân văn}$',
            note: 'Cái kì ảo trong văn học luôn bắt rễ từ hiện thực đời sống con người!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c4-l1-d1',
            typeName: 'Dạng 1: Phân tích vai trò của chi tiết kì ảo trong văn bản truyện',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ chi tiết nào thuộc thế giới thực, chi tiết nào là kì ảo (bất thường, vượt quy luật tự nhiên).',
              'Phân tích ý nghĩa biểu tượng của chi tiết kì ảo đối với nhân vật và chủ đề tác phẩm.',
            ],
            examplePromptMd: 'Nêu ý nghĩa của chi tiết hoa tử huyền (loài hoa trắng muốt ba mươi năm mới nở một lần) nở rộ khi ông Diểu trở về tay trắng trong *Muối của rừng*.',
            exampleSolutionMd:
              'Chi tiết kì ảo mang ý nghĩa **biểu tượng cho sự ban thưởng và bao dung của thiên nhiên** trước sự thức tỉnh lương tri của con người: khi ông Diểu buông bỏ tham lam và cứu khỉ đực, ông nhận lại "muối của rừng" — sự thanh sạch, bình an trong tâm hồn.',
            practiceItems: [
              {
                id: 'g12-van-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điểm khác nhau căn bản về mục đích sử dụng yếu tố kì ảo giữa **truyện cổ tích** và **truyện truyền kì** là gì?',
                hintMd: 'Cổ tích thuộc văn học dân gian, nhân vật phiếm chỉ; truyền kì là văn học viết bác học, gắn với không gian – thời gian lịch sử cụ thể và mang dấu ấn sáng tạo cá nhân của tác giả.',
                solutionMd: 'Truyện truyền kì (văn học viết) đan xen cái kì ảo vào bối cảnh lịch sử – địa danh có thật, nhân vật có tên tuổi cụ thể và thường có lời bình triết lí của tác giả ở cuối truyện.',
              },
              {
                id: 'g12-van-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi gặp câu hỏi đọc hiểu *"Nhận xét mối quan hệ giữa yếu tố thực và yếu tố kì ảo trong đoạn trích"*, em cần nêu những ý nào?',
                hintMd: 'Nêu 2 ý: yếu tố thực tạo nền tảng chân thực, đáng tin cậy; yếu tố kì ảo đan cài tự nhiên làm nổi bật bản chất hiện thực và chiều sâu tư tưởng.',
                solutionMd: 'Yếu tố thực tạo điểm tựa hiện thực gần gũi, đáng tin; yếu tố kì ảo lồng ghép vào cái thực giúp tô đậm tính cách nhân vật, mở rộng chiều sâu triết lí và tăng sức lôi cuốn cho câu chuyện.',
              },
            ],
          },
          {
            id: 'g12-van-c4-l1-d2',
            typeName: 'Dạng 2: Viết bài văn Nghị luận về một vấn đề liên quan đến tuổi trẻ (Từ gợi ý văn bản)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Từ mối quan hệ con người – thiên nhiên trong *Muối của rừng*, mở rộng sang trách nhiệm sống xanh và tôn trọng tự nhiên của giới trẻ.',
            ],
            examplePromptMd: 'Xây dựng $2$ luận điểm cho đề bài *"Ứng xử văn minh của người trẻ với thế giới tự nhiên"*.',
            exampleSolutionMd:
              '**LĐ1:** Thiên nhiên không phải nguồn tài nguyên vô tận để con người khai thác tận diệt mà là ngôi nhà chung gắn chặt với sự sinh tồn của nhân loại.\n**LĐ2:** Ứng xử tử tế với thiên nhiên biểu hiện qua lối sống tối giản, tiêu dùng xanh và dũng cảm lên tiếng trước các hành vi hủy hoại môi trường.',
            practiceItems: [
              {
                id: 'g12-van-c4-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong truyện truyền kì trung đại, phần cuối văn bản thường có lời bình của ai?',
                hintMd: 'Lời bình trực tiếp của chính tác giả (vd: "Lời bình của tác giả..." trong *Truyền kì mạn lục*).',
                solutionMd: 'Lời bình trực tiếp của tác giả nhằm tổng kết bài học đạo lí, phê phán thói hư tật xấu hoặc bày tỏ thái độ ngưỡng mộ nhân vật.',
              },
              {
                id: 'g12-van-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chi tiết "lời bình cuối truyện" trong truyện truyền kì có tác dụng nghệ thuật gì?',
                hintMd: 'Định hướng tư tưởng tiếp nhận, khẳng định trực tiếp quan điểm đạo đức – thẩm mĩ của nhà văn trung đại.',
                solutionMd: 'Thể hiện trực tiếp quan điểm nhân sinh, đạo đức của nhà văn, đồng thời kết nối câu chuyện quá khứ kì ảo với bài học thực tế cho người đọc đương thời.',
              },
            ],
          },
        ],
        trick: {
          tag: 'KÌ ẢO PHỤC VỤ THỰC',
          title: 'Từ khóa vàng giải mã mọi chi tiết kì ảo: "Hiện thực hóa cái vô hình"',
          standardTime: '6 phút',
          proTime: '2 phút',
          standardMd: 'Chỉ nhận xét "chi tiết kì ảo giúp câu chuyện thêm li kì, hấp dẫn" (quá sơ sài!).',
          proMd: 'Luôn gắn thêm vế thứ hai: **"Chi tiết kì ảo là lăng kính để tác giả phóng đại bản chất hiện thực / cụ thể hóa khát vọng công lí hoặc sự thức tỉnh nội tâm của con người!"**',
          traps: [
            'Bẫy đánh đồng yếu tố kì ảo với mê tín dị đoan — trong văn học nghệ thuật, kì ảo là **phương tiện thẩm mĩ** thể hiện khát vọng nhân văn!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c4-l1-qc1',
            questionMd: 'Đặc điểm nổi bật của truyện truyền kì trung đại Việt Nam là:',
            options: [
              'Đan xen giữa hiện thực lịch sử – địa danh có thật với các yếu tố kì ảo',
              'Hoàn toàn ghi chép số liệu khô khan không có hư cấu',
              'Chỉ viết bằng thơ lục bát truyền miệng',
              'Không có nhân vật con người mà chỉ có đồ vật',
            ],
            correctIdx: 0,
            explainMd: 'Truyện truyền kì kết hợp chặt chẽ yếu tố thực (không gian, lịch sử) với yếu tố kì ảo (thần linh, ma quái, biến hóa).',
          },
        ],
      },
      {
        id: 'g12-van-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Nghệ thuật sử dụng Điển cố & Viết bài Nghị luận về vay mượn – cải biến',
        titleCtst: 'Điển cố trong văn học & Viết bài văn nghị luận về một tác phẩm văn học',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Điển cố (điển tích):** Sự việc, câu chuyện, câu thơ văn xưa được dẫn lại ngắn gọn bằng vài từ để tạo hàm súc, trang trọng và tăng chiều sâu văn hóa (vd: *nợ tang bồng*, *mài gươm dưới trăng*, *chém rắn đuổi hươu*).',
          '**Nguyên tắc giải thích điển cố:** Dựa vào chú thích + ngữ cảnh câu văn để giải nghĩa hàm súc, không dịch máy móc từng chữ.',
        ],
        formulas: [
          {
            label: '3 tác dụng cốt lõi của Điển cố',
            latex: '$\\text{Hàm súc (ý tại ngôn ngoại)} + \\text{Trang trọng, cổ kính} + \\text{Tăng sức liên tưởng văn hóa}$',
            note: 'Đặc trưng tiêu biểu của phong cách cổ điển và văn học trung đại!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c4-l2-d1',
            typeName: 'Dạng 1: Nhận diện & Phân tích tác dụng nghệ thuật của Điển cố',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ ra cụm từ chứa điển cố và nêu vắn tắt nguồn gốc/ý nghĩa biểu trưng của nó.',
              'Nêu tác dụng: giúp lời văn cô đọng, giàu sức gợi, tạo sắc thái trang trọng cổ kính.',
            ],
            examplePromptMd: 'Nêu ý nghĩa và tác dụng của điển cố *"lệ rỏ sân Ngô"* hoặc *"cầu Lam"* trong văn học trung đại.',
            exampleSolutionMd:
              'Điển cố giúp gói gọn cả một câu chuyện lịch sử/truyền thuyết vào vài chữ ngắn gọn, tạo tính hàm súc, sắc thái trang trọng cổ điển và khơi gợi đồng cảm sâu sắc nơi người đọc am hiểu văn hóa.',
            practiceItems: [
              {
                id: 'g12-van-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi sử dụng điển cố trong bài viết hiện đại, nếu lạm dụng quá nhiều sẽ dẫn đến hạn chế gì?',
                hintMd: 'Gây khó hiểu, nặng nề, cầu kì, xa rời người đọc phổ thông.',
                solutionMd: 'Lạm dụng điển cố khiến văn bản trở nên tối nghĩa, nặng nề, cầu kì và giảm khả năng tiếp nhận tự nhiên của độc giả hiện đại.',
              },
              {
                id: 'g12-van-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phân biệt nhanh **điển cố** với **thành ngữ** quen thuộc.',
                hintMd: 'Điển cố bắt nguồn từ sách vở/lịch sử/câu chuyện bác học cụ thể; thành ngữ thường có nguồn gốc dân gian, mang tính phổ thông, dễ hiểu trực tiếp hơn.',
                solutionMd: 'Điển cố có nguồn gốc từ sự kiện lịch sử hoặc văn chương bác học đòi hỏi hiểu câu chuyện gốc; thành ngữ chủ yếu xuất phát từ đời sống dân gian, cố định về kết cấu và quen thuộc rộng rãi.',
              },
            ],
          },
          {
            id: 'g12-van-c4-l2-d2',
            typeName: 'Dạng 2: Đánh giá sự vay mượn & cải biến sáng tạo trong văn học',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra yếu tố tiếp thu (cốt truyện, motif cũ) và chỉ ra điểm **cải biến sáng tạo** mang dấu ấn thời đại mới.',
            ],
            examplePromptMd: 'Vì sao trong văn học, việc nhà văn mượn lại cốt truyện xưa (như truyện cổ tích, thần thoại) để viết lại theo góc nhìn mới không bị coi là đạo văn?',
            exampleSolutionMd:
              'Vì tác giả không sao chép cơ học mà **tái tạo chủ đề, đào sâu tâm lí nhân vật và gửi gắm tư tưởng mới** phù hợp với thời đại mình (như Nguyễn Du sáng tạo *Truyện Kiều* từ tiểu thuyết Thanh Tâm Tài Nhân).',
            practiceItems: [
              {
                id: 'g12-van-c4-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Kiệt tác nào của văn học Việt Nam là minh chứng tiêu biểu nhất cho sự tiếp thu cốt truyện nước ngoài và cải biến sáng tạo thành đỉnh cao dân tộc?',
                hintMd: '*Truyện Kiều* của Nguyễn Du (sáng tạo bằng thơ lục bát tiếng Việt từ *Kim Vân Kiều truyện*).',
                solutionMd: '***Truyện Kiều* (Nguyễn Du)**: tiếp thu khung cốt truyện từ *Kim Vân Kiều truyện* nhưng nâng tầm bằng thể thơ lục bát tuyệt đỉnh và tinh thần nhân đạo sâu sắc.',
              },
              {
                id: 'g12-van-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $2$ tiêu chí cốt lõi để đánh giá một tác phẩm cải biến từ chất liệu dân gian có thành công hay không.',
                hintMd: '(1) Giữ được tinh thần/giá trị cốt lõi của nguyên mẫu nhưng không rập khuôn; (2) Mang lại góc nhìn nhân văn mới mẻ, chạm tới cảm xúc độc giả đương đại.',
                solutionMd: '(1) Khai mở được tầng nghĩa hoặc góc nhìn nhân văn mới mẻ; (2) Tạo ra hình thức nghệ thuật độc đáo chạm tới tâm lí người đọc thời đại mới.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHÚ THÍCH LÀ PHAO',
          title: 'Đọc ngay phần chú thích cuối đề khi gặp điển cố lạ',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Hoảng sợ bỏ trống câu hỏi vì thấy từ Hán Việt cổ lạ mắt.',
          proMd: 'Đề thi chuẩn luôn có **chú thích nghĩa gốc** của điển cố ngay dưới ngữ liệu! Chỉ cần đọc chú thích + gắn với mạch cảm xúc đoạn văn là ăn trọn điểm!',
          traps: [
            'Bẫy chỉ chép lại nguyên si lời chú thích của đề bài mà không phân tích **tác dụng biểu đạt** trong ngữ cảnh cụ thể.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c4-l2-qc1',
            questionMd: 'Tác dụng chính của việc sử dụng điển cố trong văn học trung đại là:',
            options: [
              'Tạo sự hàm súc, trang trọng và tăng chiều sâu liên tưởng văn hóa',
              'Làm văn bản dài dòng và giống khẩu ngữ đời thường',
              'Giảm tính biểu cảm của lời văn',
              'Thay thế hoàn toàn cốt truyện',
            ],
            correctIdx: 0,
            explainMd: 'Điển cố giúp diễn đạt cô đọng ("ý tại ngôn ngoại"), trang trọng và giàu sức gợi lịch sử – văn hóa.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 5 ====================
  {
    id: 'g12-van-c5',
    grade: 12,
    semester: 1,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 5,
    titleKntt: 'Tiếng cười của hài kịch',
    titleCtst: 'Tiếng cười trên sân khấu (Hài kịch)',
    ctstRef: 'Bài 4 · CTST Ngữ văn 12 (Tập 1)',
    lessons: [
      {
        id: 'g12-van-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản Hài kịch (Xung đột, Hành động kịch, Nhân vật & Thủ pháp trào phúng)',
        titleCtst: 'Đặc trưng thể loại Hài kịch: Xung đột, lời thoại & tiếng cười châm biếm',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Bản chất Hài kịch:** Dùng **tiếng cười châm biếm, phê phán** để phơi bày thói hư tật xấu, sự kệch cỡm, giả dối (vd *Nhân vật quan trọng* – Gô-gôn, *Giấu của* – Molière, *Bệnh sĩ* – Lưu Quang Vũ).',
          '**Xung đột hài kịch:** Nảy sinh từ sự **vênh lệch giữa cái bên ngoài hào nhoáng và cái bên trong rỗng tuếch**, giữa tham vọng hão huyền và năng lực thực tế.',
          '**4 yếu tố đọc kịch bản:** (1) **Chỉ dẫn sân khấu** (in nghiêng, trong ngoặc đơn); (2) **Lời thoại** (đối thoại, độc thoại, bàng thoại — nói riêng với khán giả); (3) **Tình huống hiểu lầm / cải trang / lật tẩy**; (4) **Nhân vật hài kịch** (thường phóng đại 1 tật xấu cố hữu: hà tiện, háo danh, nịnh hót...).',
        ],
        formulas: [
          {
            label: 'Cơ chế tạo Tiếng cười Hài kịch',
            latex: '$\\text{Nhầm lẫn / Phóng đại tật xấu} \\xrightarrow{\\text{Đẩy mâu thuẫn lên đỉnh điểm}} \\text{Lật tẩy sự thật} \\to \\text{Tiếng cười phê phán}$',
            note: 'Phân biệt **Bàng thoại** (nói riêng cho khán giả nghe, nhân vật khác trên sân khấu giả vờ không nghe thấy)!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c5-l1-d1',
            typeName: 'Dạng 1: Phân tích Xung đột hài kịch, Chỉ dẫn sân khấu & Lời thoại (Đối thoại / Bàng thoại)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ xung đột trung tâm của lớp kịch (ai giấu giếm/sĩ diện, ai hiểu lầm, cái xấu nào bị phơi bày).',
              'Chỉ rõ vai trò của **chỉ dẫn sân khấu** (gợi động tác, nét mặt, điệu bộ lố bịch giúp người đọc hình dung diễn xuất).',
            ],
            examplePromptMd: 'Trong một lớp hài kịch, nhân vật quan chức miệng luôn nói lời đạo đức nhưng liên tục có lời bàng thoại (nói riêng) tính toán tiền đút lót. Thủ pháp lời thoại này có tác dụng gì?',
            exampleSolutionMd:
              'Sự đối lập trực diện giữa **đối thoại giả tạo** và **bàng thoại bộc lộ bản chất thật** tạo nên tiếng cười mỉa mai sắc bén, lật tẩy thói đạo đức giả và tham nhũng của nhân vật ngay trước mắt khán giả.',
            practiceItems: [
              {
                id: 'g12-van-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Lời nhân vật trên sân khấu nói riêng cho khán giả nghe (nhân vật đứng cạnh coi như không nghe thấy) để bộc lộ suy nghĩ thật được gọi là gì?',
                hintMd: 'Gồm 2 tiếng, bắt đầu bằng chữ B: **Bàng thoại**.',
                solutionMd: 'Gọi là **bàng thoại** (nói riêng) — công cụ đắc lực tạo hiệu ứng hài hước và phơi bày tâm địa thật của nhân vật hài kịch.',
              },
              {
                id: 'g12-van-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu vai trò của các **chỉ dẫn sân khấu** (thường in nghiêng trong ngoặc đơn) trong một văn bản hài kịch.',
                hintMd: 'Miêu tả bối cảnh, cử chỉ, giọng điệu, biểu cảm để đạo diễn dàn dựng và giúp người đọc hình dung trực quan chất hài hước của nhân vật.',
                solutionMd: 'Chỉ dẫn sân khấu giúp gợi dựng không gian, điệu bộ, nét mặt và sắc thái giọng nói của nhân vật, làm nổi bật sự lố bịch, kệch cỡm và hỗ trợ trực tiếp cho việc dàn dựng sân khấu.',
              },
            ],
          },
          {
            id: 'g12-van-c5-l1-d2',
            typeName: 'Dạng 2: Đánh giá giá trị nhân văn & tính thời sự đằng sau tiếng cười hài kịch',
            level: 'VAN_DUNG',
            methodSteps: [
              'Khẳng định tiếng cười hài kịch không nhằm mua vui dễ dãi mà là **"liều thuốc thanh lọc xã hội"**, giúp con người tự soi chiếu và từ bỏ thói xấu.',
            ],
            examplePromptMd: 'Từ vở hài kịch *Bệnh sĩ* (Lưu Quang Vũ), hãy nêu thông điệp thời sự còn nguyên giá trị với giới trẻ hôm nay.',
            exampleSolutionMd:
              'Phê phán căn bệnh háo danh, thích phô trương bề ngoài, sống "phông bạt" trên mạng xã hội; nhắc nhở người trẻ trân trọng giá trị thực chất, sống trung thực với năng lực của bản thân.',
            practiceItems: [
              {
                id: 'g12-van-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Sự khác nhau cơ bản giữa **bi kịch** và **hài kịch** nằm ở đối tượng trung tâm và cảm xúc thẩm mĩ mang lại là gì?',
                hintMd: 'Bi kịch viết về cái cao cả bị hủy diệt $\\to$ xót thương, thanh lọc; Hài kịch viết về cái xấu/lố bịch đội lốt cao cả $\\to$ tiếng cười phê phán, phủ định.',
                solutionMd: 'Bi kịch khai thác xung đột của cái cao cả mang lại nỗi xót thương, khâm phục; Hài kịch phơi bày cái xấu, cái rỗng tuếch đội lốt hào nhoáng để tạo tiếng cười châm biếm, phủ định.',
              },
              {
                id: 'g12-van-c5-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết 2 câu kết nối chủ đề hài kịch *Bệnh sĩ* với hiện tượng "sống ảo, phông bạt" của một bộ phận giới trẻ hiện nay.',
                hintMd: 'Nêu sự chuyển hóa hình thức: từ chiếc bảng tên phô trương ở làng quê xưa đến bức ảnh sang chảnh vay mượn trên mạng xã hội nay — chung căn bệnh háo danh.',
                solutionMd: 'Nếu "bệnh sĩ" xưa ẩn mình sau những danh xưng hào nhoáng ở làng quê thì hôm nay nó biến hình thành lối sống "phông bạt" trên mạng xã hội. Tiếng cười sắc lạnh của hài kịch vẫn gióng lên hồi chuông tỉnh thức: giá trị thật của con người chỉ đến từ thực lực chứ không từ lớp vỏ giả tạo.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐỌC KỊCH 3 BƯỚC',
          title: 'Quét nhanh văn bản kịch ngoài SGK bằng "Chỉ dẫn – Bàng thoại – Vênh lệch"',
          standardTime: '10 phút',
          proTime: '3 phút',
          standardMd: 'Đọc lời thoại như văn xuôi bình thường nên không thấy điểm gây cười.',
          proMd: 'Gạch chân ngay **chỉ dẫn sân khấu** (cử chỉ lố bịch) và **câu nói đối lập giữa lời nói & hành động** — đó chính là "mắt bão" tạo ra xung đột hài kịch!',
          traps: [
            'Bẫy quên chỉ rõ **đối tượng phê phán** cụ thể (vd: thói tham tiền, thói nịnh bợ quan trên, bệnh hình thức) mà chỉ viết chung chung "phê phán cái xấu".',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c5-l1-qc1',
            questionMd: 'Xung đột đặc trưng của thể loại hài kịch thường bắt nguồn từ:',
            options: [
              'Sự tương phản giữa cái xấu, cái rỗng tuếch bên trong với lớp vỏ hào nhoáng bên ngoài',
              'Cuộc chiến sinh tử giữa các vị thần và quái vật',
              'Cảm xúc thiên nhiên giao mùa êm đềm',
              'Quá trình ghi chép số liệu điều tra xã hội',
            ],
            correctIdx: 0,
            explainMd: 'Hài kịch khai thác sự vênh lệch kệch cỡm giữa bản chất thấp kém và vỏ bọc cao sang để bật lên tiếng cười.',
          },
        ],
      },
      {
        id: 'g12-van-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Viết Báo cáo kết quả của bài tập dự án & Trình bày tranh luận',
        titleCtst: 'Viết báo cáo kết quả nghiên cứu / dự án học tập',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Báo cáo kết quả bài tập dự án:** Văn bản thông tin – khoa học trình bày có hệ thống mục tiêu, phương pháp, tiến trình thực hiện và kết quả/sản phẩm của dự án.',
          '**4 thành phần bắt buộc của Báo cáo dự án:** (1) Tên dự án & Thông tin nhóm; (2) Mục tiêu & Phạm vi thực hiện; (3) Nội dung, phương pháp & **Kết quả minh họa bằng bảng biểu/số liệu**; (4) Đánh giá, bài học kinh nghiệm & Tài liệu tham khảo.',
        ],
        formulas: [
          {
            label: 'Tiêu chí 3C của Báo cáo dự án chuẩn',
            latex: '$\\text{Chính xác (Số liệu thật)} + \\text{Cấu trúc rõ (Đề mục/Bảng)} + \\text{Cô đọng (Ngôn ngữ khách quan)}$',
            note: 'Sử dụng phương tiện phi ngôn ngữ (biểu đồ, bảng tổng hợp) giúp báo cáo trực quan gấp đôi!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c5-l2-d1',
            typeName: 'Dạng 1: Thiết kế dàn ý Báo cáo kết quả dự án học tập Ngữ văn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định đúng bố cục $4$ phần tiêu chuẩn và chọn cách trình bày số liệu/sản phẩm phù hợp.',
            ],
            examplePromptMd: 'Lập khung đề mục chính cho báo cáo kết quả dự án *"Sân khấu hóa trích đoạn hài kịch trong trường THPT"*.',
            exampleSolutionMd:
              'I. Mục tiêu và ý nghĩa dự án.\nII. Kế hoạch, phân công nhiệm vụ và phương pháp thực hiện.\nIII. Kết quả đạt được (kịch bản chuyển thể, buổi diễn, bảng khảo sát phản hồi $150$ học sinh).\nIV. Tự đánh giá, hạn chế và kiến nghị.',
            practiceItems: [
              {
                id: 'g12-van-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ngôn ngữ sử dụng trong báo cáo kết quả dự án cần đảm bảo phong cách nào?',
                hintMd: 'Khách quan, chuẩn xác, mạch lạc, hạn chế cảm thán chủ quan hay hoa mĩ rườm rà.',
                solutionMd: 'Ngôn ngữ **khoa học – hành chính khách quan, chính xác, cô đọng**, kết hợp tiêu đề đề mục rõ ràng và số liệu minh chứng.',
              },
              {
                id: 'g12-van-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao mục "Tài liệu tham khảo" (trích nguồn chuẩn) là bắt buộc trong báo cáo dự án học tập?',
                hintMd: 'Đảm bảo liêm chính học thuật, chống đạo văn và giúp người đọc kiểm chứng độ tin cậy của dữ liệu.',
                solutionMd: 'Thể hiện sự tôn trọng bản quyền, đảm bảo tính liêm chính học thuật và tăng độ tin cậy khoa học cho báo cáo.',
              },
            ],
          },
          {
            id: 'g12-van-c5-l2-d2',
            typeName: 'Dạng 2: Kĩ năng trình bày báo cáo & Phản biện câu hỏi trước hội đồng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Trình bày theo mô hình $3$ phút: Vấn đề $\\to$ Phát hiện nổi bật nhất $\\to$ Ý nghĩa thực tiễn; lắng nghe và phản hồi lịch sự bằng dẫn chứng.',
            ],
            examplePromptMd: 'Nếu nhận được câu hỏi phản biện chỉ ra điểm hạn chế trong dự án của nhóm, cách ứng xử chuyên nghiệp nhất là gì?',
            exampleSolutionMd:
              'Cảm ơn góp ý, thẳng thắn thừa nhận phần hạn chế khách quan (nếu đúng), giải thích nguyên nhân ngắn gọn và đề xuất hướng khắc phục cho giai đoạn tiếp theo.',
            practiceItems: [
              {
                id: 'g12-van-c5-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Lỗi phổ biến nhất khi thiết kế slide thuyết trình báo cáo dự án là gì?',
                hintMd: 'Sao chép quá nhiều chữ dày đặc lên slide và đứng đọc lại nguyên văn.',
                solutionMd: 'Nhồi nhét quá nhiều văn bản lên slide khiến người nghe rối mắt; nên chỉ để từ khóa, biểu đồ trực quan và tương tác bằng ánh mắt.',
              },
              {
                id: 'g12-van-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi sử dụng bảng khảo sát ý kiến học sinh trong báo cáo dự án, cần ghi rõ thông số nào để đảm bảo tính khoa học?',
                hintMd: 'Cỡ mẫu (số người tham gia khảo sát), thời gian, đối tượng và tỉ lệ phần trăm cụ thể.',
                solutionMd: 'Cần ghi rõ cỡ mẫu ($n$ học sinh), thời gian – địa điểm khảo sát và tỉ lệ phần trăm cụ thể của từng phương án.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẢNG BIỂU GHI ĐIỂM',
          title: 'Biến số liệu rời rạc thành bảng tổng hợp giúp báo cáo chuyên nghiệp tức thì',
          standardTime: '15 phút',
          proTime: '5 phút',
          standardMd: 'Kể lể số liệu dài dòng trong đoạn văn xuôi khiến người chấm khó theo dõi.',
          proMd: 'Gom toàn bộ kết quả định lượng vào **1 bảng 3 cột** (Tiêu chí | Kết quả | Nhận xét) kèm $1$ câu khái quát xu hướng nổi bật nhất!',
          traps: [
            'Bẫy dùng ngôi xưng quá suồng sã ("tụi mình thấy là...") trong văn bản báo cáo khoa học/dự án.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c5-l2-qc1',
            questionMd: 'Yếu tố nào sau đây KHÔNG phù hợp với văn phong của một Báo cáo kết quả bài tập dự án?',
            options: [
              'Đề mục phân cấp rõ ràng, mạch lạc',
              'Bảng số liệu và biểu đồ minh họa kết quả',
              'Hư cấu các chi tiết kì ảo để tăng kịch tính',
              'Danh mục tài liệu tham khảo đầy đủ',
            ],
            correctIdx: 2,
            explainMd: 'Báo cáo dự án đòi hỏi tính trung thực, chính xác khoa học, tuyệt đối không hư cấu.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 6 ====================
  {
    id: 'g12-van-c6',
    grade: 12,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 6,
    titleKntt: 'Hồ Chí Minh – "Văn hóa phải soi đường cho quốc dân đi"',
    titleCtst: 'Tác gia Hồ Chí Minh & Tuyên ngôn Độc lập',
    ctstRef: 'Bài 6 · CTST Ngữ văn 12 (Tập 2)',
    lessons: [
      {
        id: 'g12-van-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Tác gia Hồ Chí Minh: Quan điểm sáng tác & Phong cách nghệ thuật đa dạng, thống nhất',
        titleCtst: 'Hồ Chí Minh – Cuộc đời, sự nghiệp văn học và phong cách nghệ thuật',
        estimatedMinutes: 4,
        summaryBullets: [
          '**3 quan điểm sáng tác cốt lõi của Hồ Chí Minh:** (1) Văn học là **vũ khí chiến đấu** lợi hại phụng sự cách mạng; (2) Chú trọng **tính chân thật và tính dân tộc**; (3) Viết luôn xuất phát từ mục đích và đối tượng: ***"Viết cho ai? Viết để làm gì? Viết cái gì? Viết như thế nào?"***.',
          '**Di sản văn học 3 mảng lớn:** Văn chính luận (*Bản án chế độ thực dân Pháp*, *Tuyên ngôn Độc lập*); Truyện và kí (*Vi hành*, *Những trò lố hay là Va-ren và Phan Bội Châu*); Thơ ca (*Nhật kí trong tù* cổ điển mà hiện đại, thơ tuyên truyền giản dị sâu sắc).',
          '**Phong cách nghệ thuật:** **Đa dạng mà thống nhất** — ngắn gọn, trong sáng, sắc bén, giàu tính dân tộc và đậm chất nhân văn.',
        ],
        formulas: [
          {
            label: '4 câu hỏi vàng khi cầm bút của Hồ Chí Minh',
            latex: '$\\text{Viết cho ai?} \\to \\text{Viết để làm gì?} \\to \\text{Viết cái gì?} \\to \\text{Viết như thế nào?}$',
            note: 'Kim chỉ nam cho cả sáng tác văn học lẫn kỹ năng viết bài nghị luận!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c6-l1-d1',
            typeName: 'Dạng 1: Phân tích vẻ đẹp "Cổ điển mà hiện đại" trong thơ Hồ Chí Minh (*Nhật kí trong tù*)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ **chất cổ điển**: thể thất ngôn tứ tuyệt Đường luật, chữ Hán, thi liệu ước lệ (trăng, hoa, mây, núi), phong thái ung dung tự tại.',
              'Chỉ rõ **chất hiện đại**: tinh thần thép của chiến sĩ cách mạng, luôn hướng về ánh sáng/tương lai, hình ảnh đời thường chân thực (lò than, chông gai, xiềng xích).',
            ],
            examplePromptMd: 'Chỉ ra sự kết hợp giữa chất cổ điển và chất hiện đại trong hai câu cuối bài *Mộ (Chiều tối)*: *"Sơn thôn thiếu nữ ma bao túc / Bao túc ma hoàn lô dĩ hồng"*.',
            exampleSolutionMd:
              '**Chất cổ điển:** Thể tứ tuyệt hàm súc, điệp vòng tạo nhịp tuần hoàn tự nhiên, chữ *"hồng"* làm nhãn tự bừng sáng cả bài thơ.\n**Chất hiện đại:** Đưa hình ảnh người lao động bình dị (cô gái xay ngô) vào trung tâm bức tranh thơ và chuyển vận động hình tượng từ bóng tối hướng về ánh sáng ấm áp, tràn đầy niềm yêu sống.',
            practiceItems: [
              {
                id: 'g12-van-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tác phẩm nào của Hồ Chí Minh được viết trong thời gian Người bị chính quyền Tưởng Giới Thạch giam giữ ở Quảng Tây (1942–1943)?',
                hintMd: 'Tập thơ chữ Hán gồm $133$ bài nổi tiếng thế giới: *Nhật kí trong tù* (*Ngục trung nhật kí*).',
                solutionMd: 'Tập thơ ***Nhật kí trong tù*** (*Ngục trung nhật kí*).',
              },
              {
                id: 'g12-van-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải thích vì sao phong cách văn học Hồ Chí Minh được đánh giá là **"đa dạng mà thống nhất"**.',
                hintMd: 'Đa dạng ở thể loại, bút pháp, giọng điệu tùy đối tượng; thống nhất ở mục đích yêu nước – thương dân và lối viết giản dị, hàm súc, giàu sức chiến đấu.',
                solutionMd: 'Đa dạng vì mỗi thể loại (chính luận sắc bén, truyện kí trào phúng, thơ ca cổ điển – hiện đại) mang sắc thái riêng; thống nhất ở tư tưởng nhân văn, tinh thần cách mạng và ngôn ngữ trong sáng, cô đọng.',
              },
            ],
          },
          {
            id: 'g12-van-c6-l1-d2',
            typeName: 'Dạng 2: Vận dụng quan điểm *"Văn hóa phải soi đường cho quốc dân đi"* vào Nghị luận xã hội',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giải nghĩa hình ảnh ẩn dụ *"soi đường"*: văn hóa định hướng giá trị đạo đức, thẩm mĩ, khơi dậy sức mạnh nội sinh dân tộc.',
            ],
            examplePromptMd: 'Giải thích ngắn gọn ý nghĩa lời dạy của Chủ tịch Hồ Chí Minh: *"Văn hóa phải soi đường cho quốc dân đi"*.',
            exampleSolutionMd:
              'Văn hóa không đứng ngoài đời sống mà giữ vai trò ngọn đuốc dẫn dắt tư tưởng, bồi đắp đạo đức, trí tuệ và bản lĩnh để toàn dân tộc đi đúng hướng tới độc lập, tự do và phát triển bền vững.',
            practiceItems: [
              {
                id: 'g12-van-c6-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Theo Hồ Chí Minh, yếu tố nào quyết định việc lựa chọn cách viết ("Viết như thế nào?")?',
                hintMd: 'Phụ thuộc trực tiếp vào đối tượng tiếp nhận ("Viết cho ai?") và mục đích ("Viết để làm gì?").',
                solutionMd: 'Phụ thuộc vào đối tượng tiếp nhận (*Viết cho ai?*) và mục đích tuyên truyền – giáo dục (*Viết để làm gì?*).',
              },
              {
                id: 'g12-van-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ tư tưởng văn hóa của Hồ Chí Minh, em hãy đề xuất 1 cách để văn hóa ứng xử trên không gian mạng của giới trẻ trở nên văn minh hơn.',
                hintMd: 'Kiểm chứng thông tin trước khi chia sẻ, dùng ngôn từ tôn trọng, lan tỏa câu chuyện tử tế và bảo vệ giá trị văn hóa truyền thống.',
                solutionMd: 'Mỗi bạn trẻ thực hành nguyên tắc "nghĩ trước khi bình luận": tôn trọng sự khác biệt, nói không với bạo lực mạng và chủ động lan tỏa tri thức, câu chuyện đẹp của cộng đồng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CỔ ĐIỂN + HIỆN ĐẠI',
          title: 'Trục đôi "Vận động về phía ánh sáng" trong mọi bài thơ tù của Bác',
          standardTime: '6 phút',
          proTime: '2 phút',
          standardMd: 'Chỉ ca ngợi Bác yêu thiên nhiên mà quên tinh thần thép chiến sĩ.',
          proMd: 'Trong *Nhật kí trong tù*, bức tranh luôn vận động theo quy luật: **Bóng tối $\\to$ Ánh sáng**, **Lạnh lẽo $\\to$ Ấm áp**, **Tù đày $\\to$ Tự do** — đó chính là chất **hiện đại** rực sáng nhất!',
          traps: [
            'Bẫy nói Hồ Chí Minh chỉ viết văn chính luận mà quên mảng truyện ngắn hiện đại sắc sảo bằng tiếng Pháp như *Vi hành*, *Những trò lố hay là Va-ren và Phan Bội Châu*!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c6-l1-qc1',
            questionMd: 'Quan điểm sáng tác nào sau đây thể hiện rõ nhất tư tưởng nghệ thuật của Hồ Chí Minh?',
            options: [
              'Nghệ thuật vị nghệ thuật, thoát li hoàn toàn thực tế xã hội',
              'Văn học là vũ khí chiến đấu lợi hại phụng sự sự nghiệp cách mạng và nhân dân',
              'Chỉ sáng tác dành riêng cho tầng lớp học giả bác học',
              'Chú trọng hình thức cầu kì hơn nội dung chân thật',
            ],
            correctIdx: 1,
            explainMd: 'Hồ Chí Minh coi văn nghệ là một mặt trận, người nghệ sĩ là chiến sĩ trên mặt trận ấy.',
          },
        ],
      },
      {
        id: 'g12-van-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Nghệ thuật lập luận mẫu mực trong *Tuyên ngôn Độc lập* & Văn chính luận',
        titleCtst: 'Đọc hiểu *Tuyên ngôn Độc lập* — Đỉnh cao văn chính luận Việt Nam',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Bố cục 3 phần thép của *Tuyên ngôn Độc lập* (2/9/1945):** (1) **Cơ sở pháp lí** (trích $2$ bản tuyên ngôn Mĩ 1776 & Pháp 1791 $\\to$ **"suy rộng ra"** quyền độc lập các dân tộc — nghệ thuật **"gậy ông đập lưng ông"** cực sắc bén!); (2) **Cơ sở thực tiễn** (điệp cấu trúc *"Chúng..."* vạch trần tội ác thực dân về chính trị, kinh tế; khẳng định công cuộc đứng lên giành chính quyền từ tay Nhật); (3) **Lời tuyên bố độc lập** đanh thép và ý chí quyết tâm bảo vệ nền độc lập.',
          '**Giá trị nghệ thuật:** Lập luận chặt chẽ, lí lẽ đanh thép, bằng chứng không thể chối cãi, ngôn từ hùng hồn kết hợp giọng điệu biến hóa linh hoạt (trang trọng $\\to$ phẫn nộ $\\to$ hào hùng).',
        ],
        formulas: [
          {
            label: 'Sơ đồ lập luận "Gậy ông đập lưng ông" (Mở đầu Tuyên ngôn)',
            latex: '$\\text{Trích Tuyên ngôn Mĩ (1776) \& Pháp (1791)} \\xrightarrow{\\text{Suy rộng ra}} \\text{Quyền dân tộc} \\to \\text{Khóa miệng luận điệu xâm lược}$',
            note: 'Kĩ thuật lập luận đỉnh cao: dùng chính chân lí đối phương thừa nhận làm vũ khí bảo vệ chính nghĩa!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c6-l2-d1',
            typeName: 'Dạng 1: Phân tích nghệ thuật lập luận, điệp ngữ & giọng điệu trong văn chính luận',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ cơ sở pháp lí – thực tiễn, hệ thống từ nối logic (*Thế mà, Tuy vậy, Bởi thế cho nên*).',
              'Phân tích hiệu quả của điệp cấu trúc (*"Chúng lập ra...", "Chúng bóc lột..."*) và phép liệt kê tăng tiến.',
            ],
            examplePromptMd: 'Phân tích tác dụng của nghệ thuật trích dẫn hai bản Tuyên ngôn của Mĩ và Pháp ở phần mở đầu *Tuyên ngôn Độc lập*.',
            exampleSolutionMd:
              '1. Tạo thế **ngang hàng về vị thế** giữa cách mạng Việt Nam với các cuộc cách mạng lớn trên thế giới.\n2. Khéo léo dùng nghệ thuật **"gậy ông đập lưng ông"**: buộc thực dân Pháp và phe Đồng minh không thể phủ nhận quyền tự do của Việt Nam vì điều đó đồng nghĩa phản bội chính chân lí tổ tiên họ đã tuyên bố.',
            practiceItems: [
              {
                id: 'g12-van-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cụm từ *"Suy rộng ra, câu ấy có ý nghĩa là: tất cả các dân tộc trên thế giới đều sinh ra bình đẳng..."* thể hiện đóng góp tư tưởng vĩ đại nào của Hồ Chí Minh?',
                hintMd: 'Nâng từ **quyền con người** (cá nhân) lên **quyền dân tộc** (tập thể các nước thuộc địa bị áp bức).',
                solutionMd: 'Nâng tầm tư tưởng từ **quyền bình đẳng cá nhân** thành **quyền tự quyết và bình đẳng của mọi dân tộc bị áp bức** trên toàn thế giới.',
              },
              {
                id: 'g12-van-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao trong *Tuyên ngôn Độc lập*, Hồ Chí Minh khẳng định *"Dân ta đã lấy lại nước Việt Nam từ tay Nhật, chứ không phải từ tay Pháp"*?',
                hintMd: 'Đập tan luận điệu "bảo hộ" và đòi quyền quay lại Đông Dương của thực dân Pháp (vì Pháp đã hèn nhát bán nước ta hai lần cho Nhật!).',
                solutionMd: 'Nhằm bác bỏ hoàn toàn luận điệu xảo trá của thực dân Pháp đòi "quyền bảo hộ cũ", chứng minh Pháp đã mất mọi tư cách pháp lí khi hai lần dâng Đông Dương cho Nhật.',
              },
            ],
          },
          {
            id: 'g12-van-c6-l2-d2',
            typeName: 'Dạng 2: Học kỹ thuật lập luận văn chính luận áp dụng cho bài NLXH 600 chữ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Học $3$ kỹ thuật của *Tuyên ngôn Độc lập*: (1) Đặt nền tảng chân lí phổ quát; (2) Dùng dẫn chứng cụ thể, có số liệu thật (vd *"hơn hai triệu đồng bào ta bị chết đói"*); (3) Kết bằng lời khẳng định ngắn gọn, dứt khoát.',
            ],
            examplePromptMd: 'Chỉ ra tác dụng của việc kết hợp **số liệu cụ thể** và **cấu trúc điệp tăng tiến** trong văn chính luận.',
            exampleSolutionMd:
              'Số liệu cụ thể tạo bằng chứng thép không thể bác bỏ; cấu trúc điệp tăng tiến dồn nén cảm xúc, tạo âm hưởng hùng hồn và sức thuyết phục tối đa.',
            practiceItems: [
              {
                id: 'g12-van-c6-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đối tượng hướng tới của *Tuyên ngôn Độc lập* (2/9/1945) gồm những ai?',
                hintMd: 'Gồm $2$ nhóm lớn: toàn thể đồng bào Việt Nam và nhân dân/chính phủ các nước trên thế giới (đặc biệt là phe Đồng minh và thực dân Pháp).',
                solutionMd: 'Gồm đồng bào cả nước và dư luận quốc tế (phe Đồng minh, nhân dân thế giới và các thế lực đế quốc đang âm mưu tái xâm lược).',
              },
              {
                id: 'g12-van-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giọng điệu chủ đạo ở phần cuối *Tuyên ngôn Độc lập* (*"Nước Việt Nam có quyền hưởng tự do và độc lập..."*) là gì?',
                hintMd: 'Đanh thép, trang trọng, hùng hồn, khẳng định ý chí sắt đá.',
                solutionMd: 'Giọng điệu **trang trọng, đanh thép, hào hùng**, thể hiện quyết tâm sắt đá bảo vệ chủ quyền bằng cả tinh thần và lực lượng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC CHÍNH LUẬN',
          title: '3 trụ cột phân tích mọi văn bản chính luận: Lí lẽ thép – Bằng chứng sống – Giọng điệu hùng hồn',
          standardTime: '8 phút',
          proTime: '3 phút',
          standardMd: 'Chỉ tóm tắt lại nội dung lịch sử mà bỏ qua nghệ thuật lập luận ngôn từ.',
          proMd: 'Luôn soi $3$ yếu tố nghệ thuật: **(1) Kết cấu logic** (cơ sở pháp lí $\\to$ thực tiễn $\\to$ kết luận); **(2) Điệp cấu trúc + liệt kê + câu phủ định bác bỏ**; **(3) Giọng điệu đa sắc thái**!',
          traps: [
            'Bẫy nói Hồ Chí Minh trích Tuyên ngôn Mĩ – Pháp là để phụ thuộc vào phương Tây — **SAI HOÀN TOÀN**! Đó là chiến thuật ngoại giao đỉnh cao đặt Việt Nam ở vị thế bình đẳng và phản bác luận điệu xâm lược!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c6-l2-qc1',
            questionMd: 'Mục đích chiến lược của việc mở đầu *Tuyên ngôn Độc lập* bằng lời trích dẫn Tuyên ngôn của Mĩ (1776) và Pháp (1791) là:',
            options: [
              'Tạo cơ sở pháp lí vững chắc không thể chối cãi để khẳng định quyền độc lập dân tộc',
              'Chứng minh Việt Nam học theo thể chế quân chủ phương Tây',
              'Giới thiệu lịch sử thế giới cận đại cho người nghe',
              'Kéo dài dung lượng mở bài của văn bản',
            ],
            correctIdx: 0,
            explainMd: 'Hồ Chí Minh dùng chính những tuyên ngôn nhân quyền nổi tiếng của Mĩ và Pháp làm cơ sở pháp lí buộc các nước lớn phải tôn trọng nền độc lập của Việt Nam.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 7 ====================
  {
    id: 'g12-van-c7',
    grade: 12,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 7,
    titleKntt: 'Sự thật trong tác phẩm kí',
    titleCtst: 'Sự thật trong tác phẩm kí (Phóng sự, Nhật kí, Hồi kí)',
    ctstRef: 'Bài 7 · CTST Ngữ văn 12 (Tập 2)',
    lessons: [
      {
        id: 'g12-van-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Phóng sự, Nhật kí & Hồi kí (Tính phi hư cấu & Thủ pháp nghệ thuật)',
        titleCtst: 'Phóng sự, Hồi kí và Nhật kí: Sự kết hợp giữa phi hư cấu và thẩm mĩ',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Đặc trưng cốt lõi của Kí:** **Tính phi hư cấu (tôn trọng sự thật)** — sự kiện, con người, thời gian, địa điểm, số liệu đều có thật ngoài đời (khác với truyện ngắn/tiểu thuyết hư cấu!).',
          '**Phân biệt 3 tiểu loại kí:** **Phóng sự** (*Nghệ thuật băm thịt gà* – Ngô Tất Tố): điều tra, phơi bày một vấn đề xã hội nóng bỏng qua mắt người trong cuộc; **Hồi kí** (*Bước vào đời* – Đào Duy Anh): hồi tưởng lại chặng đường đã qua bằng độ lùi thời gian; **Nhật kí** (*Nhật kí Đặng Thùy Trâm*): ghi chép tức thời theo từng ngày, đậm chất tự bạch chân thành.',
          '**Sự kết hợp phi hư cấu và nghệ thuật:** Dù trung thành sự thật nhưng tác giả kí vẫn dùng miêu tả chi tiết đắt giá, liên tưởng, giọng điệu trào phúng/trữ tình để tác phẩm giàu giá trị văn học.',
        ],
        formulas: [
          {
            label: 'Công thức nhận diện tác phẩm Kí trong Đọc hiểu',
            latex: '$\\text{Phi hư cấu (Sự thật + Thời gian/Địa điểm cụ thể)} + \\text{Cái tôi người viết chứng kiến}$',
            note: 'Phóng sự = điều tra nóng hổi; Hồi kí = hồi tưởng quá khứ; Nhật kí = ghi chép từng ngày!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c7-l1-d1',
            typeName: 'Dạng 1: Phân biệt chi tiết Phi hư cấu vs Thủ pháp nghệ thuật trong Phóng sự / Hồi kí',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chi tiết **phi hư cấu**: tên người thật, địa danh, ngày tháng, con số, lời thoại ghi chép trực tiếp.',
              'Chi tiết **nghệ thuật**: cách chọn góc nhìn, so sánh/ẩn dụ, giọng điệu châm biếm hoặc giàu cảm xúc.',
            ],
            examplePromptMd: 'Trong phóng sự *Nghệ thuật băm thịt gà* (Ngô Tất Tố), chỉ ra sự kết hợp giữa tính phi hư cấu và giọng điệu châm biếm.',
            exampleSolutionMd:
              '**Phi hư cấu:** Ghi chép tỉ mỉ từng động tác chia phần xôi thịt, hủ tục đình đám có thật ở nông thôn Việt Nam trước 1945.\n**Nghệ thuật:** Dùng từ *"nghệ thuật"* (nói mỉa) gọi một công việc vụn vặt để châm biếm sâu cay hủ tục ăn uống, ngôi thứ nặng nề thời xưa.',
            practiceItems: [
              {
                id: 'g12-van-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đặc điểm nào giúp phân biệt rõ nhất thể loại **Phóng sự / Hồi kí** với thể loại **Truyện ngắn**?',
                hintMd: 'Tính **phi hư cấu**: nhân vật, sự kiện, thời gian, địa điểm trong kí đều có thật, có thể kiểm chứng.',
                solutionMd: 'Tính **phi hư cấu** (trung thành với người thật, việc thật, địa danh – thời gian xác thực), trong khi truyện ngắn cho phép hư cấu tự do cốt truyện và nhân vật.',
              },
              {
                id: 'g12-van-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu điểm khác nhau về **điểm nhìn thời gian** giữa **Nhật kí** và **Hồi kí**.',
                hintMd: 'Nhật kí ghi ngay tại thời điểm sự việc đang diễn ra (tính tức thời); Hồi kí nhìn lại quá khứ sau một khoảng thời gian dài (có độ lùi chiêm nghiệm).',
                solutionMd: 'Nhật kí ghi lại cảm xúc, sự kiện ngay lúc đang xảy ra nên giàu tính tức thời, tươi nguyên; Hồi kí kể lại chuyện xưa với độ lùi thời gian nên giàu tính tổng kết, suy ngẫm sâu lắng.',
              },
            ],
          },
          {
            id: 'g12-van-c7-l1-d2',
            typeName: 'Dạng 2: Đánh giá ý nghĩa xã hội và giá trị nhân văn của trang viết phi hư cấu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kết nối sự thật lịch sử/xã hội trong trang kí với bài học nhân sinh và trách nhiệm công dân hôm nay.',
            ],
            examplePromptMd: 'Vì sao những trang *Nhật kí Đặng Thùy Trâm* viết nơi chiến trường khốc liệt vẫn có sức lay động mãnh liệt tới thế hệ Gen Z ngày nay?',
            exampleSolutionMd:
              'Vì sự chân thành tuyệt đối không tô vẽ: ta thấy ở đó một trái tim rất đời thường biết nhớ mẹ, yêu hòa bình nhưng sẵn sàng dâng hiến tuổi xuân cho Tổ quốc — tạo cảm hứng sống đẹp, sống có lí tưởng cho giới trẻ.',
            practiceItems: [
              {
                id: 'g12-van-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vai trò của **"cái tôi tác giả"** trong một bài phóng sự điều tra là gì?',
                hintMd: 'Vừa là nhân chứng trực tiếp tăng độ xác thực, vừa dẫn dắt góc nhìn phê phán hoặc cảm thông đầy trách nhiệm.',
                solutionMd: 'Cái tôi tác giả đóng vai trò nhân chứng trực tiếp xác thực sự kiện, đồng thời định hướng thái độ phê phán cái xấu hoặc bênh vực lẽ phải một cách thuyết phục.',
              },
              {
                id: 'g12-van-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong tác phẩm kí, nếu tác giả chỉ ghi chép sự thật như một biên bản khô khan thì sẽ thiếu đi yếu tố nào để trở thành tác phẩm văn học?',
                hintMd: 'Thiếu giá trị thẩm mĩ: cách tổ chức chi tiết chọn lọc, ngôn từ giàu hình ảnh và chiều sâu cảm xúc, tư tưởng của người viết.',
                solutionMd: 'Thiếu đi phẩm chất nghệ thuật – thẩm mĩ (nghệ thuật chọn lọc chi tiết đắt giá, ngôn ngữ biểu cảm và dấu ấn tư tưởng, cảm xúc cá nhân của nhà văn).',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHI HƯ CẤU + THẨM MĨ',
          title: 'Cặp từ khóa vàng ăn trọn điểm câu đọc hiểu Kí',
          standardTime: '6 phút',
          proTime: '2 phút',
          standardMd: 'Lẫn lộn phân tích phóng sự như phân tích truyện ngắn hư cấu.',
          proMd: 'Trong bài viết về Kí, luôn nhắc đúng $2$ vế song hành: **tính phi hư cấu xác thực** (tăng độ tin cậy, sức tố cáo/xúc động) + **bút pháp văn học tinh tế** (tạo sức sống vượt thời gian)!',
          traps: [
            'Bẫy khẳng định "Tác phẩm kí hoàn toàn không có cảm xúc chủ quan của tác giả" — **SAI**! Kí tôn trọng sự thật nhưng vẫn giàu cảm xúc và thái độ rõ ràng của cái tôi người viết!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c7-l1-qc1',
            questionMd: 'Thể loại kí nào thiên về điều tra, ghi chép sinh động một vấn đề xã hội nóng hổi mang tính thời sự?',
            options: ['Phóng sự', 'Thần thoại', 'Truyền thuyết', 'Sử thi'],
            correctIdx: 0,
            explainMd: 'Phóng sự là thể loại kí kết hợp báo chí và văn học, chuyên điều tra phản ánh kịp thời các vấn đề xã hội nổi bật.',
          },
        ],
      },
      {
        id: 'g12-van-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Ngôn ngữ trang trọng & Ngôn ngữ thân mật · Viết thư trao đổi công việc',
        titleCtst: 'Ngôn ngữ trang trọng – thân mật & Viết thư trao đổi công việc',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Ngôn ngữ trang trọng:** Dùng trong giao tiếp công vụ, hội nghị, bài thi, thư gửi thầy cô/đối tác (từ ngữ chuẩn mực, xưng hô lịch sự, câu đầy đủ thành phần, không viết tắt/tiếng lóng).',
          '**Ngôn ngữ thân mật:** Dùng với bạn bè, người thân trong sinh hoạt hằng ngày (từ ngữ gần gũi, khẩu ngữ, câu rút gọn, từ cảm thán tự nhiên).',
          '**Viết thư trao đổi công việc (Email chuyên nghiệp):** Đủ $5$ mục: Tiêu đề rõ ràng $\\to$ Lời chào trang trọng $\\to$ Mục đích & Nội dung trọng tâm (gạch đầu dòng) $\\to$ Đề nghị/Hạn phản hồi $\\to$ Lời cảm ơn & Chữ kí.',
        ],
        formulas: [
          {
            label: 'Cấu trúc Email / Thư công việc chuẩn',
            latex: '$\\text{Tiêu đề} \\to \\text{Kính gửi} \\to \\text{Lí do \& Nội dung chính} \\to \\text{Mong phản hồi} \\to \\text{Trân trọng + Chữ kí}$',
            note: 'Tuyệt đối tránh gửi email trống tiêu đề hoặc dùng ngôn ngữ chat thân mật với nhà tuyển dụng/thầy cô!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c7-l2-d1',
            typeName: 'Dạng 1: Phân biệt & Chuyển đổi giữa Ngôn ngữ trang trọng và Ngôn ngữ thân mật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Soi $3$ dấu hiệu: đại từ xưng hô, lớp từ vựng (Hán Việt/chuẩn mực vs khẩu ngữ/lóng), cấu trúc câu (đủ chủ–vị vs rút gọn).',
            ],
            examplePromptMd: 'Chuyển câu nói thân mật *"Thầy ơi, em bận đột xuất quá nên xin nghỉ buổi học chiều nay nhé, cảm ơn thầy nhiều!"* sang ngôn ngữ trang trọng trong email xin phép.',
            exampleSolutionMd:
              '"Kính gửi thầy [Tên], em tên là [Họ tên], học sinh lớp 12A. Do có việc gia đình đột xuất, em viết thư này kính xin phép thầy cho em nghỉ buổi học chiều nay. Em xin cam kết sẽ chép bài và hoàn thành đầy đủ bài tập. Trân trọng cảm ơn thầy!"',
            practiceItems: [
              {
                id: 'g12-van-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong bài văn nghị luận kì thi TN THPT, thí sinh cần sử dụng phong cách ngôn ngữ nào: trang trọng hay thân mật?',
                hintMd: 'Bài thi quốc gia là tình huống giao tiếp học thuật chính thức $\\Rightarrow$ ngôn ngữ **trang trọng**.',
                solutionMd: 'Bắt buộc sử dụng **ngôn ngữ trang trọng**, chuẩn mực, tránh từ lóng mạng xã hội hoặc câu cụt thiếu chủ ngữ.',
              },
              {
                id: 'g12-van-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra $2$ lỗi giao tiếp trong dòng tiêu đề email: *"Thầy xem hộ em bài này với ạ!!!"*.',
                hintMd: '(1) Thiếu thông tin cụ thể (tên học sinh, lớp, tên bài/mục đích); (2) Dùng khẩu ngữ ("hộ", "ạ") và quá nhiều dấu chấm than thiếu trang trọng.',
                solutionMd: '(1) Tiêu đề mơ hồ không ghi rõ tên người gửi, lớp và nội dung đính kèm; (2) Dùng nhiều dấu chấm than và khẩu ngữ thiếu chuyên nghiệp. Nên sửa: *"[12A1 - Nguyễn Văn A] Nộp bài báo cáo dự án Ngữ văn"*.',
              },
            ],
          },
          {
            id: 'g12-van-c7-l2-d2',
            typeName: 'Dạng 2: Thực hành viết Thư trao đổi về một vấn đề đáng quan tâm',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định rõ người nhận (Ban giám hiệu, ban biên tập báo, tổ chức tình nguyện...) để chọn tông giọng trang trọng và giải pháp khả thi.',
            ],
            examplePromptMd: 'Lập dàn ý thư gửi Ban giám hiệu đề xuất xây dựng "Không gian đọc sách xanh" tại sân trường.',
            exampleSolutionMd:
              '1. Lời chào & giới thiệu tư cách học sinh.\n2. Nêu thực trạng nhu cầu đọc sách và không gian thư giãn giờ ra chơi.\n3. Đề xuất cụ thể $3$ hạng mục (tủ sách trao đổi, ghế đọc dưới tán cây, lịch trực CLB Sách).\n4. Cam kết đồng hành của học sinh & lời cảm ơn trân trọng.',
            practiceItems: [
              {
                id: 'g12-van-c7-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi gửi email trao đổi công việc có tệp đính kèm, em cần kiểm tra điều gì trước khi nhấn Gửi?',
                hintMd: 'Kiểm tra đã đính kèm đúng tệp (đặt tên file khoa học không dấu/rõ nội dung), đúng địa chỉ người nhận và không sai chính tả.',
                solutionMd: 'Kiểm tra đã đính kèm đúng file, đặt tên file rõ ràng, kiểm tra chính tả, tiêu đề và địa chỉ người nhận.',
              },
              {
                id: 'g12-van-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi nào việc sử dụng **ngôn ngữ thân mật** lại phát huy hiệu quả tốt hơn ngôn ngữ trang trọng?',
                hintMd: 'Trong trò chuyện gia đình, bạn bè, tâm sự chia sẻ giúp tạo sự gần gũi, ấm áp và phá vỡ khoảng cách tâm lí.',
                solutionMd: 'Trong giao tiếp đời thường giữa bạn bè, người thân hoặc thư thăm hỏi cá nhân, ngôn ngữ thân mật tạo sự gần gũi, chân tình và tự nhiên hơn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC ĐÚNG NGỮ CẢNH',
          title: 'Không có ngôn ngữ nào "tốt hơn", chỉ có ngôn ngữ **phù hợp hoàn cảnh giao tiếp**!',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Nhầm lẫn rằng ngôn ngữ trang trọng luôn tốt hơn ngôn ngữ thân mật trong mọi tình huống.',
          proMd: 'Chốt đúng nguyên tắc: **Trang trọng** cho môi trường học thuật/công vụ; **Thân mật** cho đời sống gần gũi. Lệch ngữ cảnh (nói suồng sã khi thi/xin việc hoặc nói như đọc văn bản hành chính với bạn thân) đều gây phản cảm!',
          traps: [
            'Bẫy đưa teencode hoặc tiếng lóng trend TikTok vào bài văn NLXH 600 chữ mà không đặt trong ngoặc kép hoặc giải thích!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c7-l2-qc1',
            questionMd: 'Đặc điểm nào sau đây thuộc về **ngôn ngữ trang trọng**?',
            options: [
              'Từ ngữ chuẩn mực, câu đầy đủ thành phần, thái độ lịch sự, khách quan',
              'Dùng nhiều tiếng lóng, từ viết tắt và câu cảm thán suồng sã',
              'Thường xuyên lược bỏ chủ ngữ và vị ngữ',
              'Chỉ dùng trong tin nhắn với bạn bè thân thiết',
            ],
            correctIdx: 0,
            explainMd: 'Ngôn ngữ trang trọng đảm bảo tính chuẩn mực, lịch sự, chính xác và mạch lạc trong giao tiếp chính thức.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 8 ====================
  {
    id: 'g12-van-c8',
    grade: 12,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 8,
    titleKntt: 'Dữ liệu trong văn bản thông tin',
    titleCtst: 'Văn bản thông tin & Dữ liệu trong thời đại số',
    ctstRef: 'Bài 8 · CTST Ngữ văn 12 (Tập 2)',
    lessons: [
      {
        id: 'g12-van-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản thông tin: Dữ liệu sơ cấp/thứ cấp, Bố cục & Phương tiện phi ngôn ngữ',
        titleCtst: 'Phân tích dữ liệu, tính cập nhật & phương tiện phi ngôn ngữ trong văn bản thông tin',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Phân loại dữ liệu:** **Dữ liệu sơ cấp** (tác giả tự điều tra, đo đạc, phỏng vấn trực tiếp — gốc); **Dữ liệu thứ cấp** (tổng hợp lại từ báo cáo, nghiên cứu, thống kê đã công bố của tổ chức uy tín như UNESCO, WHO, Tổng cục Thống kê).',
          '**Đánh giá độ tin cậy của thông tin:** Kiểm tra **3 tiêu chí**: (1) Nguồn phát hành có uy tín không? (2) Thời gian có tính **cập nhật** không? (3) Có khách quan, tách bạch sự kiện với ý kiến cá nhân không?',
          '**Phương tiện phi ngôn ngữ:** Biểu đồ, bảng số liệu, infographic, sơ đồ, hình ảnh chú thích — giúp trực quan hóa dữ liệu phức tạp, tăng sức thuyết phục và hỗ trợ đọc quét nhanh.',
        ],
        formulas: [
          {
            label: 'Bộ lọc 3T kiểm chứng Dữ liệu thông tin',
            latex: '$\\text{Tin cậy (Nguồn uy tín)} + \\text{Thời sự (Cập nhật)} + \\text{Trực quan (Biểu đồ/Số liệu khớp lời)}$',
            note: 'Cực hot trong phần Đọc hiểu Văn bản thông tin (AI, biến đổi khí hậu, kinh tế xanh) THPT 2027!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c8-l1-d1',
            typeName: 'Dạng 1: Phân biệt Dữ liệu sơ cấp – thứ cấp & Tác dụng của Phương tiện phi ngôn ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nguồn số liệu: tự khảo sát/thí nghiệm $\\to$ **sơ cấp**; trích dẫn từ báo cáo có sẵn $\\to$ **thứ cấp**.',
              'Nêu $2$ tác dụng của biểu đồ/bảng biểu: trực quan hóa thông tin giúp người đọc dễ so sánh + tăng độ xác thực, khách quan.',
            ],
            examplePromptMd: 'Một bài báo khoa học về biến đổi khí hậu tại Đồng bằng sông Cửu Long dẫn lại số liệu mực nước biển dâng từ báo cáo của Bộ Tài nguyên và Môi trường kèm $1$ biểu đồ cột. Hãy xác định loại dữ liệu và nêu tác dụng của biểu đồ.',
            exampleSolutionMd:
              '**Loại dữ liệu:** Dữ liệu **thứ cấp** (trích dẫn từ nguồn cơ quan chuyên môn uy tín).\n**Tác dụng biểu đồ:** Giúp trực quan hóa xu hướng biến động mực nước theo từng giai đoạn, hỗ trợ người đọc đối chiếu nhanh và tăng độ tin cậy khoa học cho bài viết.',
            practiceItems: [
              {
                id: 'g12-van-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Thông tin nào sau đây là **dữ liệu sơ cấp**: (1) Kết quả khảo sát trực tiếp $200$ học sinh trường em do nhóm em thực hiện; (2) Số liệu GDP trích từ trang Tổng cục Thống kê? (Nhập 1 hoặc 2).',
                hintMd: 'Dữ liệu do chính người viết thu thập trực tiếp lần đầu là sơ cấp.',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (dữ liệu sơ cấp tự thu thập trực tiếp).',
              },
              {
                id: 'g12-van-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu tác dụng của **sa-pô** (đoạn in đậm ngay dưới nhan đề) và các **tiêu đề phụ (đề mục)** trong một văn bản thông tin báo chí.',
                hintMd: 'Sa-pô tóm tắt ý cốt lõi thu hút sự chú ý; tiêu đề phụ chia nhỏ mạch thông tin giúp người đọc theo dõi logic và tra cứu nhanh.',
                solutionMd: 'Sa-pô khái quát nhanh thông điệp trung tâm tạo sự lôi cuốn; hệ thống tiêu đề phụ phân tách mạch lạc các nội dung giúp người đọc nắm bắt cấu trúc và tìm thông tin dễ dàng.',
              },
            ],
          },
          {
            id: 'g12-van-c8-l1-d2',
            typeName: 'Dạng 2: Phân tích thái độ/quan điểm tác giả & Đánh giá tính khách quan của Văn bản thông tin',
            level: 'VAN_DUNG',
            methodSteps: [
              'Soi các từ ngữ biểu thị đánh giá (vd *"đáng báo động", "bước ngoặt tích cực"*) và cách lựa chọn dữ liệu để nhận ra quan điểm ẩn sau lớp thông tin khách quan.',
            ],
            examplePromptMd: 'Một văn bản thông tin về rác thải nhựa đại dương đưa ra hàng loạt số liệu về sinh vật biển chết ngạt kèm ảnh chụp rùa biển mắc lưới nhựa. Quan điểm và mục đích của tác giả là gì?',
            exampleSolutionMd:
              'Không chỉ cung cấp kiến thức khoa học, tác giả còn bày tỏ nỗi **lo âu, cảnh báo khẩn thiết** về mức độ tàn phá của rác thải nhựa và **kêu gọi cộng đồng hành động** giảm tiêu dùng nhựa dùng một lần.',
            practiceItems: [
              {
                id: 'g12-van-c8-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong văn bản thông tin, dấu hiệu nào cho thấy một bài viết trên mạng xã hội có nguy cơ là **tin giả (fake news)**?',
                hintMd: 'Giật tít câu view cảm tính, không nêu nguồn dữ liệu/tác giả rõ ràng, số liệu mơ hồ và không được báo chí chính thống kiểm chứng.',
                solutionMd: 'Thiếu nguồn trích dẫn uy tín, giật tít cực đoan kích động cảm xúc, hình ảnh cắt ghép và mâu thuẫn với thông tin từ các cơ quan chuyên môn chính thống.',
              },
              {
                id: 'g12-van-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đề xuất $2$ bước kiểm chứng nhanh mà học sinh lớp 12 nên làm trước khi chia sẻ một bài viết thống kê gây sốc trên mạng.',
                hintMd: '(1) Kiểm tra nguồn gốc tổ chức/thời gian công bố; (2) Đối chiếu chéo ít nhất $2$ kênh báo chí/khoa học chính thống.',
                solutionMd: '(1) Kiểm tra nguồn phát hành, tác giả và năm công bố dữ liệu; (2) Đối chiếu chéo với tối thiểu $2$ nguồn báo chí hoặc trang khoa học chính thống.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐỌC QUÉT 60s',
          title: 'Đọc văn bản thông tin dài 1 trang trong 60 giây bằng kỹ thuật "Nhan đề – Sa-pô – Đề mục – Số liệu"',
          standardTime: '10 phút',
          proTime: '3 phút',
          standardMd: 'Đọc chậm từ chữ đầu đến chữ cuối khiến bị ngợp bởi hàng chục con số.',
          proMd: 'Khoanh tròn ngay **Nhan đề + Sa-pô + các Đề mục in đậm + Biểu đồ**, sau đó đọc câu hỏi rồi mới quay lại định vị chính xác số liệu cần trích!',
          traps: [
            'Bẫy nói "Văn bản thông tin không bao giờ có quan điểm/thái độ của tác giả" — **SAI**! Thông qua cách chọn dữ liệu, đặt nhan đề và kết bài, tác giả vẫn gửi gắm thông điệp cảnh báo hoặc khuyến nghị rõ ràng!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c8-l1-qc1',
            questionMd: 'Yếu tố nào sau đây KHÔNG thuộc phương tiện phi ngôn ngữ trong văn bản thông tin?',
            options: ['Biểu đồ hình tròn', 'Bảng thống kê số liệu', 'Sơ đồ quy trình', 'Biện pháp tu từ nhân hóa trong đoạn văn'],
            correctIdx: 3,
            explainMd: 'Nhân hóa là biện pháp thuộc phương tiện ngôn ngữ (từ ngữ), không phải phương tiện phi ngôn ngữ.',
          },
        ],
      },
      {
        id: 'g12-van-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành Tiếng Việt: Tôn trọng quyền sở hữu trí tuệ & Viết bài phát biểu lễ phát động',
        titleCtst: 'Quyền sở hữu trí tuệ trong học tập & Viết bài thuyết minh / phát biểu',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Tôn trọng & bảo vệ quyền sở hữu trí tuệ:** Khi trích dẫn ý tưởng, số liệu, hình ảnh của người khác phải **đặt trích dẫn nguyên văn trong ngoặc kép** và **ghi rõ nguồn (tác giả, tên tài liệu, năm xuất bản/link)** — tuyệt đối không đạo văn hay sao chép sản phẩm AI mà không kiểm chứng!',
          '**Viết bài phát biểu trong lễ phát động phong trào/hoạt động xã hội:** Đủ $3$ phần: (1) Lời chào trang trọng + nêu ý nghĩa buổi lễ; (2) Thực trạng ngắn gọn + Mục tiêu + Các hành động cụ thể kêu gọi hưởng ứng; (3) Lời chúc & Lời hiệu triệu giàu cảm hứng.',
        ],
        formulas: [
          {
            label: '2 hình thức trích dẫn hợp pháp',
            latex: '$\\text{Trích dẫn trực tiếp (trong "..." + nguồn)};\\qquad \\text{Trích dẫn gián tiếp (diễn đạt lại + nguồn)}$',
            note: 'Dù diễn đạt lại ý của người khác vẫn PHẢI ghi nguồn để không vi phạm đạo văn!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c8-l2-d1',
            typeName: 'Dạng 1: Nhận diện vi phạm bản quyền / đạo văn & Cách trích dẫn nguồn chuẩn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem văn bản có sao chép nguyên ý/hình ảnh/số liệu mà không ghi tên tác giả nguồn hay không.',
              'Chuyển sang cách trích dẫn chuẩn kèm dấu ngoặc kép và chú thích nguồn.',
            ],
            examplePromptMd: 'Một học sinh chép lại toàn bộ đoạn phân tích từ một bài báo mạng vào bài báo cáo nghiên cứu của mình rồi đổi vài từ nối nhưng không ghi nguồn. Hành vi này có vi phạm quyền sở hữu trí tuệ không?',
            exampleSolutionMd:
              '**Có vi phạm (hành vi đạo văn / xâm phạm quyền tác giả).** Muốn sử dụng hợp lí, học sinh phải tóm lược bằng ngôn ngữ của mình (hoặc để nguyên trong ngoặc kép) và **ghi rõ nguồn tác giả, tên bài báo, năm công bố**.',
            practiceItems: [
              {
                id: 'g12-van-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi sử dụng hình ảnh minh họa tải từ Internet để làm slide thuyết trình, việc làm tối thiểu để tôn trọng bản quyền là gì?',
                hintMd: 'Chọn ảnh có giấy phép miễn phí (Creative Commons) và luôn ghi dòng *"Nguồn: ..."* dưới hình ảnh.',
                solutionMd: 'Ưu tiên nguồn ảnh mở/miễn phí bản quyền và ghi rõ dòng chú thích nguồn ảnh, tên tác giả ngay bên dưới hình.',
              },
              {
                id: 'g12-van-c8-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đưa ra $1$ lí do thuyết phục vì sao tôn trọng bản quyền trí tuệ là động lực thúc đẩy sáng tạo xã hội.',
                hintMd: 'Bảo vệ công sức và thu nhập chính đáng của người sáng tạo để họ tiếp tục đầu tư tạo ra tri thức, tác phẩm chất lượng mới.',
                solutionMd: 'Tôn trọng bản quyền bảo vệ quyền lợi tinh thần và vật chất chính đáng của tác giả, tạo môi trường công bằng khuyến khích nghiên cứu khoa học và sáng tạo nghệ thuật.',
              },
            ],
          },
          {
            id: 'g12-van-c8-l2-d2',
            typeName: 'Dạng 2: Lập dàn ý Bài phát biểu trong lễ phát động phong trào tuổi trẻ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đảm bảo tông giọng nhiệt huyết, gần gũi nhưng trang trọng, sử dụng câu hỏi tu từ và điệp cấu trúc kêu gọi hành động.',
            ],
            examplePromptMd: 'Viết lời kết (3–4 câu) giàu cảm hứng cho bài phát biểu phát động phong trào *"Nói không với rác thải nhựa dùng một lần trong trường học"*.',
            exampleSolutionMd:
              '"Một chiếc bình nước cá nhân, một túi vải thay cho túi nilon — hành động tuy nhỏ nhưng khi hàng nghìn học sinh cùng chung tay sẽ tạo nên sức mạnh thay đổi lớn lao. Hãy bắt đầu hành động ngay từ hôm nay, ngay tại ngôi trường thân yêu của chúng ta. Xin trân trọng cảm ơn và chúc lễ phát động thành công tốt đẹp!"',
            practiceItems: [
              {
                id: 'g12-van-c8-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khác với bài báo cáo khô khan, bài phát biểu lễ phát động cần tăng cường yếu tố nào để khơi dậy tinh thần hưởng ứng của người nghe?',
                hintMd: 'Yếu tố **biểu cảm – kêu gọi**: câu cảm thán, điệp cấu trúc, đại từ gắn kết (*"chúng ta"*) và khẩu hiệu hành động ngắn gọn.',
                solutionMd: 'Tăng cường sắc thái biểu cảm, đại từ gắn kết *"chúng ta"*, các câu hiệu triệu ngắn gọn, giàu nhịp điệu và những việc làm cụ thể dễ thực hiện ngay.',
              },
              {
                id: 'g12-van-c8-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sắp xếp đúng thứ tự 3 phần mở đầu của bài phát biểu tại trường THPT: (A) Nêu lí do – mục đích lễ phát động; (B) Lời chào đại biểu, thầy cô, bạn học; (C) Tự giới thiệu tư cách người phát biểu.',
                hintMd: 'Chuẩn nghi thức: Chào hỏi (B) $\\to$ Giới thiệu bản thân (C) $\\to$ Nêu lí do (A).',
                solutionMd: 'Thứ tự chuẩn: **B $\\to$ C $\\to$ A** (Chào hỏi trang trọng $\\to$ Giới thiệu tư cách $\\to$ Nêu ý nghĩa buổi lễ).',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHECKLIST TRÍCH NGUỒN',
          title: 'Quy tắc "Có mượn có ghi" tránh đạo văn 100%',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Tưởng rằng đổi vài chữ của người khác là đã thành của mình.',
          proMd: 'Hễ ý tưởng, số liệu hoặc hình ảnh **không phải do mình tự nghĩ/tự đo**, hãy luôn kẹp thêm tên tác giả/tổ chức nguồn — vừa chuẩn đạo đức học thuật vừa làm bài viết đáng tin cậy hơn hẳn!',
          traps: [
            'Bẫy trích dẫn câu nói nổi tiếng sai tên tác giả (gán đại câu mạng xã hội cho Einstein, Bill Gates!) — cực dễ mất điểm uy tín trong bài thi!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c8-l2-qc1',
            questionMd: 'Hành vi nào sau đây tuân thủ đúng quy định về tôn trọng quyền sở hữu trí tuệ khi viết bài nghiên cứu?',
            options: [
              'Đặt đoạn trích nguyên văn trong ngoặc kép và ghi rõ tác giả, tên nguồn tài liệu',
              'Sao chép nguyên văn từ Wikipedia và xóa tên nguồn để bài gọn hơn',
              'Dùng ảnh chụp của nhiếp ảnh gia khác và đóng dấu tên mình lên ảnh',
              'Thay đổi trật tự vài từ trong bài báo người khác mà không ghi nguồn',
            ],
            correctIdx: 0,
            explainMd: 'Trích dẫn minh bạch trong ngoặc kép kèm đầy đủ thông tin nguồn là nguyên tắc chuẩn mực của liêm chính học thuật.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 9 ====================
  {
    id: 'g12-van-c9',
    grade: 12,
    semester: 2,
    subjectCode: 'NGU_VAN_THPT',
    chapterNumber: 9,
    titleKntt: 'Văn học và cuộc đời',
    titleCtst: 'Văn học và cuộc sống · Tổng ôn chiến thuật thi TN THPT 2027',
    ctstRef: 'Bài 9 · CTST Ngữ văn 12 (Tập 2)',
    lessons: [
      {
        id: 'g12-van-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Vai trò của Văn học với đời sống & Đọc hiểu tác phẩm kinh điển thế giới (*Vội vàng*, *Ông già và biển cả*, *Con đường không chọn*)',
        titleCtst: 'Văn học và cuộc sống: Khát vọng nhân sinh & Bản lĩnh vượt lên thử thách',
        estimatedMinutes: 5,
        summaryBullets: [
          '**3 chức năng lớn của Văn học:** Nhận thức (hiểu đời, hiểu người), Giáo dục (hướng thiện, bồi đắp nhân cách) và Thẩm mĩ (nuôi dưỡng cảm xúc đẹp, khả năng đồng cảm).',
          '***Ông già và biển cả* (E. Hemingway) & Nguyên lí "Tảng băng trôi":** Chỉ nổi $1/8$ bề mặt câu chữ giản dị nhưng ẩn $7/8$ chiều sâu tư tưởng — tôn vinh **bản lĩnh con người** *"Con người có thể bị hủy diệt nhưng không thể bị đánh bại"*!',
          '***Con đường không chọn* (Robert Frost):** Biểu tượng ngã rẽ cuộc đời và trách nhiệm lựa chọn lối đi riêng đầy bản lĩnh của mỗi cá nhân.',
        ],
        formulas: [
          {
            label: 'Nguyên lí "Tảng băng trôi" (Hemingway)',
            latex: '$\\frac{1}{8}\\text{ Bề nổi (Chi tiết tả thực giản dị)} \\;\\longleftrightarrow\\; \\frac{7}{8}\\text{ Phần chìm (Biểu tượng \& Triết lí nhân sinh)}$',
            note: 'Áp dụng tuyệt vời khi giải mã hình ảnh ẩn dụ trong truyện và thơ hiện đại ngoài SGK!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c9-l1-d1',
            typeName: 'Dạng 1: Giải mã biểu tượng đa nghĩa trong văn học hiện đại (*Ông già và biển cả*, *Con đường không chọn*)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nghĩa đen (con cá kiếm, bầy cá mập, ngã rẽ rừng vàng) $\\to$ mở rộng sang nghĩa biểu tượng nhân sinh (ước mơ lớn lao, nghịch cảnh cuộc đời, lựa chọn số phận).',
            ],
            examplePromptMd: 'Giải mã ý nghĩa biểu tượng của **con cá kiếm khổng lồ** và **bộ xương cá** ông lão Xan-ti-a-gô kéo về bờ trong *Ông già và biển cả*.',
            exampleSolutionMd:
              '**Con cá kiếm:** Biểu tượng cho khát vọng chinh phục lí tưởng lớn lao, vẻ đẹp kiêu hãnh của tự nhiên.\n**Bộ xương cá:** Dù thành quả vật chất bị bầy cá mập tước mất, bộ xương khổng lồ vẫn là **chứng tích chiến thắng tinh thần bất khuất** của con người không đầu hàng nghịch cảnh.',
            practiceItems: [
              {
                id: 'g12-van-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Câu nói nổi tiếng *"Con người có thể bị hủy diệt chứ không thể bị đánh bại"* gắn liền với tác phẩm nào?',
                hintMd: 'Tiểu thuyết ngắn đoạt giải Pulitzer & Nobel của Ernest Hemingway.',
                solutionMd: 'Tác phẩm ***Ông già và biển cả*** (Ernest Hemingway).',
              },
              {
                id: 'g12-van-c9-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong bài thơ *Con đường không chọn* (Robert Frost), hình ảnh *"hai lối rẽ trong khu rừng vàng"* tượng trưng cho điều gì trong cuộc đời tuổi trẻ?',
                hintMd: 'Những ngã rẽ lựa chọn quan trọng (ngành học, nghề nghiệp, lí tưởng sống) buộc con người phải dũng cảm quyết định và chịu trách nhiệm.',
                solutionMd: 'Tượng trưng cho những **bước ngoặt lựa chọn** mà mỗi con người (đặc biệt là tuổi trẻ lớp 12) phải đối mặt, tự quyết định lối đi riêng và dũng cảm chịu trách nhiệm với lựa chọn ấy.',
              },
            ],
          },
          {
            id: 'g12-van-c9-l1-d2',
            typeName: 'Dạng 2: Viết Nghị luận về giá trị của Văn học & Bài học lựa chọn con đường của tuổi trẻ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kết nối tinh thần nhân văn của văn học với kỉ nguyên số: công nghệ giải quyết tốc độ, còn văn học giữ gìn **trái tim biết yêu thương và thấu cảm**.',
            ],
            examplePromptMd: 'Lập 2 luận điểm cho đề bài *"Giá trị của việc đọc sách văn học trong kỉ nguyên Trí tuệ nhân tạo"*.',
            exampleSolutionMd:
              '**LĐ1:** Văn học nuôi dưỡng năng lực thấu cảm, trí tưởng tượng và đời sống tinh thần sâu sắc — những giá trị cốt lõi tạo nên bản sắc con người trước máy móc.\n**LĐ2:** Văn học rèn luyện tư duy phản biện, ngôn ngữ tinh tế và giúp người trẻ sống chậm lại để lắng nghe chính mình giữa cơn bão thông tin ngắn.',
            practiceItems: [
              {
                id: 'g12-van-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi bình về giá trị của một tác phẩm văn học, cần kết hợp đánh giá cả hai phương diện nào?',
                hintMd: 'Giá trị **nội dung/tư tưởng** (nhân đạo, hiện thực, triết lí) và giá trị **nghệ thuật** (thể loại, ngôn từ, xây dựng hình tượng).',
                solutionMd: 'Phải đánh giá hài hòa cả **giá trị tư tưởng – nội dung** lẫn **giá trị hình thức – nghệ thuật** (cái hay của câu chữ, kết cấu, hình tượng).',
              },
              {
                id: 'g12-van-c9-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $2$ câu liên hệ tinh thần *"chọn con đường ít người đi"* của Robert Frost với quyết định chọn ngành nghề của học sinh lớp 12.',
                hintMd: 'Không chạy theo đám đông mù quáng mà lắng nghe năng lực, đam mê thật sự của bản thân.',
                solutionMd: 'Trước ngưỡng cửa đại học, chọn "con đường ít người đi" không phải là cố tỏ ra khác biệt cực đoan, mà là bản lĩnh từ chối chạy theo trào lưu đám đông để lắng nghe năng lực và đam mê đích thực của chính mình.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TẢNG BĂNG TRÔI',
          title: 'Đặt câu hỏi "Ngoài nghĩa đen, hình ảnh này ẩn dụ cho điều gì của phận người?"',
          standardTime: '6 phút',
          proTime: '2 phút',
          standardMd: 'Đọc *Ông già và biển cả* chỉ thấy chuyện đi câu cá ngoài biển.',
          proMd: 'Với mọi hình tượng thiên nhiên/vật thể trong văn học hiện đại, luôn mở thêm **tầng nghĩa biểu tượng về số phận, khát vọng hoặc thử thách của con người** — điểm bài viết tự động bật lên mức $8{,}5+$!',
          traps: [
            'Bẫy suy diễn biểu tượng quá đà, xa rời hoàn toàn ngữ cảnh văn bản gốc!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c9-l1-qc1',
            questionMd: 'Nguyên lí sáng tác nổi tiếng gắn liền với nhà văn Ernest Hemingway và tác phẩm *Ông già và biển cả* là:',
            options: ['Nguyên lí "Tảng băng trôi"', 'Bút pháp ước lệ cổ điển', 'Lối kể chương hồi trung đại', 'Chủ nghĩa vị lai'],
            correctIdx: 0,
            explainMd: 'Hemingway nổi tiếng với nguyên lí "Tảng băng trôi": $1/8$ bề nổi câu chữ cô đọng gợi mở $7/8$ chiều sâu ẩn dụ phía dưới.',
          },
        ],
      },
      {
        id: 'g12-van-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Chiến thuật 120 phút chinh phục đề TN THPT 2027 (Đọc hiểu 4đ + Đoạn 200 chữ 2đ + Bài 600 chữ 4đ)',
        titleCtst: 'Tổng hợp kĩ năng làm bài thi Tốt nghiệp THPT môn Ngữ văn (120 phút)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Phân bổ thời gian vàng 120 phút:** Đọc hiểu $4{,}0$đ (**25–30 phút**); Đoạn văn $200$ chữ $2{,}0$đ (**25 phút**); Bài văn $600$ chữ $4{,}0$đ (**55–60 phút**); Đọc soát lỗi chính tả & diễn đạt (**5–10 phút**).',
          '**Cấu trúc chéo đặc trưng đề thi mới (GDPT 2018):** Nếu ngữ liệu Đọc hiểu là **Văn học** (Thơ/Truyện/Kịch/Kí) $\\to$ Đoạn $200$ chữ là **NLVH** (gắn ngữ liệu) và Bài $600$ chữ là **NLXH** (vấn đề tuổi trẻ); hoặc ngược lại!',
          '**4 nguyên tắc không mất điểm oan:** Trả lời Đọc hiểu đúng trọng tâm theo gạch đầu dòng; Đoạn $200$ chữ viết liền **1 đoạn duy nhất**; Bài $600$ chữ bắt buộc có **bằng chứng mới + phản biện trái chiều**; trình bày sạch đẹp, chia đoạn rõ ràng.',
        ],
        formulas: [
          {
            label: 'Đồng hồ chiến thuật 120 phút đạt 8,5 – 9,5 điểm',
            latex: '$\\text{Đọc hiểu 4đ (30p)} \\;+\\; \\text{Đoạn 200 chữ 2đ (25p)} \\;+\\; \\text{Bài 600 chữ 4đ (55p)} \\;+\\; \\text{Soát lỗi (10p)}$',
            note: 'Tuyệt đối không dành quá $35$ phút cho Đọc hiểu kẻo không kịp viết kết bài 600 chữ!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-van-c9-l2-d1',
            typeName: 'Dạng 1: Checklist xử lí 5 câu Đọc hiểu (4,0 điểm) theo 3 mức Nhận biết – Thông hiểu – Vận dụng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Câu 1–2 (Nhận biết, $0{,}5$đ/câu): Trả lời ngắn gọn, trúng phóc từ khóa từ ngữ liệu (thể thơ, ngôi kể, chi tiết...).',
              'Câu 3–4 (Thông hiểu, $1{,}0$đ/câu): Chia rõ gạch ý (tên BPTT + dẫn chứng + tác dụng nghệ thuật + tác dụng nội dung). Câu 5 (Vận dụng, $1{,}0$đ): Nêu quan điểm/thông điệp + lí giải sâu $2-3$ ý.',
            ],
            examplePromptMd: 'Trong 5 câu Đọc hiểu (tổng 4,0 điểm), nếu câu 1 chỉ hỏi *"Xác định thể thơ của văn bản"* (0,5 điểm), thí sinh nên viết dài hay ngắn?',
            exampleSolutionMd:
              'Trả lời **ngắn gọn 1 dòng duy nhất, chính xác tuyệt đối** (vd: *"Thể thơ của văn bản là: Thể thơ tự do."*), tuyệt đối không giải thích dài dòng làm tốn thời gian của câu $1{,}0$ điểm và bài viết!',
            practiceItems: [
              {
                id: 'g12-van-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tổng số điểm của phần Đọc hiểu trong đề thi Tốt nghiệp THPT môn Ngữ văn chuẩn GDPT 2018 là bao nhiêu điểm?',
                hintMd: 'Gồm 5 câu: $0{,}5 + 0{,}5 + 1{,}0 + 1{,}0 + 1{,}0$.',
                expectedAnswer: '4',
                solutionMd: 'Phần Đọc hiểu chiếm **$4{,}0$ điểm** (tăng từ $3{,}0$đ của chương trình cũ lên $4{,}0$đ!).',
              },
              {
                id: 'g12-van-c9-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nếu chỉ còn $15$ phút cuối giờ mà bài văn $600$ chữ mới viết xong phần phân tích luận điểm chính, thí sinh nên xử lí thế nào để bảo toàn tối đa điểm Rubric?',
                hintMd: 'Dành $8$ phút viết nhanh đoạn Phản biện/Mở rộng + Bài học hành động, $4$ phút viết Kết bài trọn vẹn và $3$ phút soát lỗi — KHÔNG để bài bị cụt kết bài!',
                solutionMd: 'Chuyển ngay sang đoạn phản biện – bài học hành động (khoảng $8-10$ dòng) và viết kết bài chỉn chu trọn ý, tránh tuyệt đối lỗi bỏ dở bài mất điểm cấu trúc!',
              },
            ],
          },
          {
            id: 'g12-van-c9-l2-d2',
            typeName: 'Dạng 2: Tránh 5 lỗi mất điểm oan phổ biến nhất phòng thi Ngữ văn THPT',
            level: 'NANG_CAO',
            methodSteps: [
              'Kiểm tra nhanh 5 lỗi: (1) Lạc thể loại ngữ liệu ngoài SGK; (2) Xuống dòng trong đoạn 200 chữ; (3) Thiếu phản biện trong bài 600 chữ; (4) Chép dài không phân tích; (5) Viết tắt/sai chính tả.',
            ],
            examplePromptMd: 'Đề yêu cầu viết đoạn văn 200 chữ *"Phân tích hình tượng người mẹ trong đoạn thơ ở phần Đọc hiểu"*. Nếu thí sinh phân tích lan man cả những khổ thơ không nằm trong ngữ liệu thì bị lỗi gì?',
            exampleSolutionMd:
              'Bị lỗi **lạc phạm vi dẫn chứng**. Chỉ phân tích trực tiếp hình ảnh, ngôn từ có trong ngữ liệu đề cho (chỉ được liên hệ mở rộng $1-2$ câu ngắn để nâng tầm cuối đoạn).',
            practiceItems: [
              {
                id: 'g12-van-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thời gian làm bài thi môn Ngữ văn kì thi Tốt nghiệp THPT là bao nhiêu phút?',
                hintMd: '2 tiếng đồng hồ $= 120$ phút.',
                expectedAnswer: '120',
                solutionMd: 'Thời gian làm bài là **$120$ phút** (hình thức tự luận $100\\%$).',
              },
              {
                id: 'g12-van-c9-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Để đạt điểm tối đa mục **"Sáng tạo"** ($0{,}5$đ trong Rubric bài $600$ chữ), thí sinh nên tạo dấu ấn ở những vị trí nào trong bài văn?',
                hintMd: 'Mở bài ấn tượng, góc nhìn phản biện mới mẻ, bằng chứng thời sự đắt giá không mòn sáo và câu kết giàu sức gợi.',
                solutionMd: 'Tạo điểm nhấn ở **Mở bài độc đáo**, **luận điểm phản biện sâu sắc**, **bằng chứng mới mẻ thời sự** và **giọng văn giàu hình ảnh, cảm xúc chân thành**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUẢN TRỊ 120 PHÚT',
          title: 'Lập dàn ý 3 phút ra nháp trước khi đặt bút viết bài 600 chữ',
          standardTime: '65 phút (dễ cháy giờ)',
          proTime: '55 phút (trọn vẹn 100%)',
          standardMd: 'Đặt bút viết ngay theo cảm hứng khiến thân bài lan man $4$ mặt giấy, thiếu phản biện và cụt kết bài.',
          proMd: 'Dành đúng **3 phút gạch 5 dòng khung dàn ý** ra giấy nháp (Giải thích $\\to$ 2 Luận điểm + 2 Bằng chứng $\\to$ Phản biện $\\to$ Hành động) rồi mới viết — mạch văn siêu sắc bén và kiểm soát đồng hồ chuẩn từng phút!',
          traps: [
            'Bẫy tâm lí sợ đề "ngữ liệu ngoài SGK" — hãy nhớ ngữ liệu hoàn toàn mới giúp tất cả thí sinh bình đẳng, ai nắm chắc **kĩ năng thể loại & cấu trúc lập luận** người đó thắng áp đảo!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-van-c9-l2-qc1',
            questionMd: 'Cấu trúc phân bổ điểm chuẩn của đề thi Tốt nghiệp THPT môn Ngữ văn theo chương trình GDPT 2018 là:',
            options: [
              'Đọc hiểu $4{,}0$đ — Viết đoạn $200$ chữ $2{,}0$đ — Viết bài $600$ chữ $4{,}0$đ',
              'Đọc hiểu $3{,}0$đ — Viết đoạn $200$ chữ $2{,}0$đ — Viết bài $5{,}0$đ',
              'Trắc nghiệm $5{,}0$đ — Tự luận $5{,}0$đ',
              'Đọc hiểu $2{,}0$đ — Viết đoạn $4{,}0$đ — Viết bài $4{,}0$đ',
            ],
            correctIdx: 0,
            explainMd: 'Theo cấu trúc minh họa từ 2025–2027 của Bộ GD&ĐT: Đọc hiểu $4{,}0$đ, Viết đoạn $200$ chữ $2{,}0$đ và Viết bài $600$ chữ $4{,}0$đ.',
          },
        ],
      },
    ],
  },
]
