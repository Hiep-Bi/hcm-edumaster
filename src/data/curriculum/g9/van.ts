import type { CurriculumChapter } from '@/types/curriculum'

export const G9_VAN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — BÀI 1 ====================
  {
    id: 'g9-van-c1',
    grade: 9,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Bài 1: Thế giới kì ảo (Truyện truyền kì · Điển tích, điển cố)',
    titleCtst: 'Bài 1: Thương nhớ quê hương & Truyện truyền kì (CTST Tập 1)',
    ctstRef: 'Bài 2 · CTST Ngữ văn 9 Tập 1',
    lessons: [
      {
        id: 'g9-van-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Truyện truyền kì (Chuyện người con gái Nam Xương)',
        titleCtst: 'Đặc trưng Truyện truyền kì & Yếu tố kì ảo',
        estimatedMinutes: 5,
        summaryBullets: [
          'Truyện truyền kì kết hợp giữa **hiện thực đời sống** và **yếu tố kì ảo** (cõi âm, thủy cung, bóng đèn, hiện về trên bến Hoàng Giang) để gửi gắm tư tưởng nhân đạo.',
          'Trong *Chuyện người con gái Nam Xương* (Nguyễn Dữ), bi kịch Vũ Nương bắt nguồn từ **chiếc bóng trên tường** (nguyên nhân trực tiếp) và **chế độ phụ quyền trọng nam khinh nữ + chiến tranh phi nghĩa** (nguyên nhân sâu xa).',
          'Yếu tố kì ảo ở cuối truyện vừa **minh oan cho phẩm giá Vũ Nương**, vừa tạo **dư âm bi kịch** (nàng chỉ hiện về chốc lát rồi biến mất vĩnh viễn).',
        ],
        formulas: [
          {
            label: 'Công thức phân tích yếu tố kì ảo',
            latex: '$\\text{Chỉ ra chi tiết kì ảo} \\to \\text{Ý nghĩa nghệ thuật (hấp dẫn)} \\to \\text{Ý nghĩa nội dung (nhân đạo / phê phán)}$',
            note: 'Luôn gắn kì ảo với hiện thực mới đạt tối đa điểm',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c1-l1-d1',
            typeName: 'Dạng 1: Nhận diện đặc trưng truyện truyền kì & Vai trò chi tiết nghệ thuật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ không gian – thời gian giao thoa (trần gian ↔ thủy cung) và chi tiết thắt nút/mở nút.',
              'Phân tích tác dụng hai mặt: thúc đẩy cốt truyện và tô đậm số phận/phẩm chất nhân vật.',
            ],
            examplePromptMd: 'Phân tích ý nghĩa của chi tiết "chiếc bóng" trong *Chuyện người con gái Nam Xương*.',
            exampleSolutionMd:
              '• **Thắt nút bi kịch:** Vũ Nương chỉ chiếc bóng nói đùa là cha Đản để dỗ con → vô tình khơi dậy cơn ghen mù quáng của Trương Sinh.\n• **Mở nút minh oan:** Chính chiếc bóng trên vách đêm khuya khiến bé Đản thốt lên sự thật, giúp Trương Sinh nhận ra nỗi oan thấu trời của vợ.\n• **Ý nghĩa biểu tượng:** Hạnh phúc người phụ nữ dưới chế độ phong kiến mong manh như chiếc bóng, dễ tan vỡ chỉ vì một lời ngây thơ.',
            practiceItems: [
              {
                id: 'g9-van-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nêu $2$ nguyên nhân sâu xa dẫn đến bi kịch của Vũ Nương (ngoài chi tiết chiếc bóng).',
                hintMd: 'Gắn với bối cảnh xã hội phong kiến và chiến tranh thời bấy giờ.',
                solutionMd: '1) **Chế độ phong kiến nam quyền bất công** (Trương Sinh đa nghi, độc đoán, không nghe lời giải thích của vợ).\n2) **Chiến tranh phong kiến phi nghĩa** chia cắt gia đình, đẩy người phụ nữ vào cảnh cô đơn.',
              },
              {
                id: 'g9-van-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $3$–$4$ câu nêu ý nghĩa chi tiết Vũ Nương hiện về trên bến Hoàng Giang nhưng không trở về trần gian.',
                hintMd: 'Nêu hai mặt: thỏa ước mơ công lí của nhân dân và khẳng định tính hiện thực không thể hàn gắn của bi kịch.',
                solutionMd: 'Chi tiết Vũ Nương hiện về rực rỡ trên bến Hoàng Giang thể hiện khát vọng minh oan và công lí của nhân dân cho người phụ nữ đức hạnh. Tuy nhiên, việc nàng chỉ đứng giữa dòng nói lời tạ từ rồi biến mất khẳng định bi kịch tan vỡ là vĩnh viễn, tố cáo sâu sắc xã hội phong kiến đã hủy diệt hạnh phúc con người.',
              },
            ],
          },
          {
            id: 'g9-van-c1-l1-d2',
            typeName: 'Dạng 2: Viết bài văn kể lại câu chuyện sáng tạo (thay đổi ngôi kể / kết thúc)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giữ nguyên mạch sự kiện cốt lõi và tư tưởng nhân văn, không bóp méo giá trị tác phẩm.',
              'Bổ sung miêu tả nội tâm, đối thoại và góc nhìn mới (VD ngôi thứ nhất của Trương Sinh hoặc bé Đản).',
            ],
            examplePromptMd: 'Lập dàn ý ngắn kể lại cảnh giải oan trên bến Hoàng Giang theo ngôi thứ nhất (lời Trương Sinh).',
            exampleSolutionMd:
              '• **Mở bài:** Ta là Trương Sinh, suốt những đêm dài sau ngày vợ mất luôn day dứt trước chiếc bóng trên tường.\n• **Thân bài:** Gặp Phan Lang, lập đàn giải oan ba ngày đêm → sững sờ thấy kiệu hoa giữa dòng, gọi tên nàng trong ân hận → nghe lời tạ từ đau xót khi bóng nàng tan vào sương khói.\n• **Kết bài:** Bài học muộn màng về niềm tin và sự trân trọng người thân khi còn có thể.',
            practiceItems: [
              {
                id: 'g9-van-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết câu mở đầu ($2$ câu) nhập vai Vũ Nương kể lại đêm chỉ chiếc bóng dỗ con.',
                hintMd: 'Dùng đại từ "tôi/ta", miêu tả ánh đèn dầu leo lét và nỗi nhớ chồng.',
                solutionMd: 'Đêm nào cũng vậy, bên ngọn đèn dầu hiu hắt, tôi lại chỉ lên vách tường bảo bé Đản rằng đó là cha nó để con bớt tủi thân. Tôi nào ngờ trò đùa thấm đẫm nỗi nhớ thương ấy lại trở thành lưỡi dao định mệnh chia lìa mẹ con tôi mãi mãi.',
              },
              {
                id: 'g9-van-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'So sánh nhanh tác dụng của yếu tố kì ảo trong *Truyện truyền kì* và *Truyện cổ tích* ($2$ điểm khác biệt cốt lõi).',
                hintMd: 'Xét tác giả (cá nhân trí thức vs dân gian) và kết thúc (bi kịch/chiêm nghiệm vs có hậu tuyệt đối).',
                solutionMd: '1) **Truyện cổ tích** do nhân dân sáng tác, yếu tố kì ảo thường đem lại kết thúc có hậu trọn vẹn (ở hiền gặp lành).\n2) **Truyện truyền kì** do trí thức Nho học viết bằng chữ Hán, yếu tố kì ảo đan xen hiện thực sắc lạnh, kết thúc vẫn giữ dư âm bi kịch để phản ánh sâu sắc thân phận con người.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TRÁNH SA ĐÀ KỂ LẠI',
          title: 'Công thức 3 lớp khi phân tích chi tiết kì ảo (không bị mất điểm tóm tắt)',
          standardTime: '10 phút',
          proTime: '4 phút',
          standardMd: 'Kể lể dài dòng chuyện Vũ Nương xuống thủy cung rồi kết luận cụt ngủn "rất hay".',
          proMd: 'Đi thẳng 3 lớp: **(1) Gọi tên chi tiết kì ảo** → **(2) Tác dụng tạo sức hấp dẫn & hoàn thiện vẻ đẹp nhân vật** → **(3) Tác dụng hiện thực/nhân đạo (tố cáo bất công + ước mơ công lí)**.',
          traps: [
            'Lầm tưởng kết thúc *Chuyện người con gái Nam Xương* là "có hậu hoàn toàn" (thực tế vẫn là bi kịch vì Vũ Nương không thể về bên con!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c1-l1-q1',
            questionMd: 'Tác phẩm *Chuyện người con gái Nam Xương* trích trong tập truyện nào của Nguyễn Dữ?',
            options: ['*Truyền kì mạn lục*', '*Thánh Tông di thảo*', '*Lĩnh Nam chích quái*', '*Vũ trung tùy bút*'],
            correctIdx: 0,
            explainMd: '*Chuyện người con gái Nam Xương* là truyện thứ 16 trong tập *Truyền kì mạn lục* viết bằng chữ Hán của Nguyễn Dữ (thế kỉ XVI).',
          },
        ],
      },
      {
        id: 'g9-van-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành tiếng Việt: Điển tích, điển cố',
        titleCtst: 'Điển tích, điển cố & Chức năng biểu đạt trong văn bản',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Điển tích, điển cố** là những câu chuyện cũ, sự việc hoặc câu chữ trong sách xưa được dẫn gợi ngắn gọn trong tác phẩm văn học (1 trong **6 mảng Tiếng Việt trọng tâm** theo **CV 14084/SGDĐT-QLCL** TP.HCM).',
          '**6 mảng Tiếng Việt chính thức (CV 14084 · Câu 1 Đọc hiểu VBVH):** (1) Điển tích, điển cố & nghĩa của từ; (2) Biện pháp tu từ (chơi chữ, điệp thanh, điệp vần...); (3) Cách dẫn trực tiếp & gián tiếp; (4) Câu rút gọn & câu đặc biệt; (5) Câu đơn & câu ghép; (6) Phép liên kết, trích dẫn & phương tiện phi ngôn ngữ.',
          'Tác dụng điển tích, điển cố: giúp câu văn **hàm súc, cô đọng, giàu sức gợi, trang nhã** (VD: *tái ông thất mã*, *ngọc Mị Nương, cỏ Ngu Mĩ*).',
        ],
        formulas: [
          {
            label: 'Phân tích điển tích / điển cố',
            latex: '$\\text{Chỉ ra từ ngữ chứa điển} \\to \\text{Giải nghĩa gốc} \\to \\text{Nghĩa hàm ẩn trong ngữ cảnh}$',
            note: 'Chú ý đọc cước chú (chú thích) để giải mã chính xác',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c1-l2-d1',
            typeName: 'Dạng 1: Nhận diện và giải nghĩa điển tích, điển cố trong văn bản trung đại',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm các cụm từ Hán – Việt ngắn gọn gợi nhắc nhân vật, địa danh hay câu chuyện xưa.',
              'Giải thích nghĩa gốc câu chuyện rồi suy ra thông điệp tác giả muốn gửi gắm.',
            ],
            examplePromptMd: 'Giải thích điển cố "ngọc Mị Nương, cỏ Ngu Mĩ" trong lời Vũ Nương nói với Phan Lang.',
            exampleSolutionMd:
              '• *Ngọc Mị Nương*: truyền thuyết Mị Nương chết vì tương tư hóa thành ngọc trong tim.\n• *Cỏ Ngu Mĩ*: Ngu Cơ tự vẫn theo Hạng Vũ, trên mộ mọc thứ cỏ lay động theo điệu múa.\n→ Hàm ý: Vũ Nương khẳng định nỗi oan khuất và tấm lòng thủy chung son sắt đến chết không phai.',
            practiceItems: [
              {
                id: 'g9-van-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điển tích *"Tái ông thất mã"* thường được dùng để khuyên con người điều gì trong cuộc sống?',
                hintMd: 'Gắn với câu chuyện ông lão mất ngựa lại được ngựa hay, con gãy chân lại tránh được ra trận.',
                solutionMd: 'Khuyên con người **bình tĩnh, lạc quan** trước biến cố: trong cái rủi có thể ẩn chứa cái may ("trong họa có phúc"), không nên quá bi quan hay chủ quan.',
              },
              {
                id: 'g9-van-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu tác dụng nghệ thuật của việc dùng điển cố trong văn học trung đại ($2$ ý ngắn gọn).',
                hintMd: 'Xét dung lượng ngôn từ (cô đọng) và sắc thái biểu cảm (trang trọng, sâu sắc).',
                solutionMd: '1) Giúp diễn đạt **hàm súc, cô đọng** (vài chữ gợi cả một câu chuyện).\n2) Tăng tính **trang nhã, uyên bác** và chiều sâu liên tưởng cho văn bản.',
              },
            ],
          },
          {
            id: 'g9-van-c1-l2-d2',
            typeName: 'Dạng 2: Vận dụng điển tích phù hợp vào đoạn văn nghị luận xã hội',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chọn điển tích quen thuộc, dễ hiểu với người đọc hiện đại (VD: *tái ông thất mã*, *ếch ngồi đáy giếng*, *nằm gai nếm mật*).',
              'Đặt đúng ngữ cảnh và giải thích ngắn gọn ý nghĩa để bài viết giàu sức thuyết phục.',
            ],
            examplePromptMd: 'Đặt $1$ câu văn nghị luận về ý chí vượt khó có sử dụng điển cố *"nằm gai nếm mật"*.',
            exampleSolutionMd: 'Để chạm tới đỉnh vinh quang, người trẻ không thể chờ đợi may mắn mà phải bền bỉ *"nằm gai nếm mật"*, rèn luyện ý chí qua từng thất bại nhỏ mỗi ngày.',
            practiceItems: [
              {
                id: 'g9-van-c1-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Thành ngữ / điển tích nào chỉ người có tầm nhìn hạn hẹp nhưng lại kiêu ngạo: *"ếch ngồi đáy giếng"* hay *"nước chảy đá mòn"*?',
                hintMd: 'Liên tưởng con vật nhìn bầu trời chỉ bé bằng cái vung.',
                expectedAnswer: 'ếch ngồi đáy giếng',
                solutionMd: 'Đáp án: **"ếch ngồi đáy giếng"**.',
              },
              {
                id: 'g9-van-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $1$ câu văn sử dụng điển cố *"Bá Nha – Tử Kì"* nói về tình bạn tri kỉ.',
                hintMd: 'Gắn với hình ảnh hiểu nhau qua tiếng đàn, trân quý người tri âm.',
                solutionMd: 'Giữa thế giới số ồn ào, tìm được một người bạn thấu hiểu tâm hồn như tình tri âm *Bá Nha – Tử Kì* là món quà quý giá nhất của tuổi trẻ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHÂN BIỆT NHANH',
          title: 'Phân biệt Điển tích – Điển cố với Thành ngữ thông thường',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Lúng túng không biết từ nào là điển cố khi đọc đề ngoài SGK.',
          proMd: 'Điển tích/điển cố luôn **gắn với tên nhân vật, địa danh hoặc câu chuyện lịch sử/thần thoại cụ thể** (Mị Nương, Ngu Cơ, Tái Ông, Bá Nha...) và thường có chú thích ngay dưới văn bản đề thi!',
          traps: [
            'Lạm dụng điển cố quá khó hiểu trong bài NLXH làm văn phong trở nên cầu kì, xa rời thực tế.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c1-l2-q1',
            questionMd: 'Đặc điểm nổi bật nhất của điển tích, điển cố trong tác phẩm văn học là gì?',
            options: [
              'Hàm súc, cô đọng, gợi nhắc câu chuyện/sự việc xưa để tăng chiều sâu ý nghĩa',
              'Dùng tiếng địa phương để tạo màu sắc vùng miền',
              'Lặp lại âm đầu để tạo nhạc điệu vui tươi',
              'Thay thế toàn bộ các từ thuần Việt bằng từ mượn',
            ],
            correctIdx: 0,
            explainMd: 'Điển tích, điển cố gói gọn một tích truyện xưa vào vài chữ, giúp câu văn hàm súc và sâu sắc.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 2 ====================
  {
    id: 'g9-van-c2',
    grade: 9,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Bài 2: Những cung bậc tâm trạng (Thơ song thất lục bát · Chơi chữ, điệp thanh)',
    titleCtst: 'Bài 2: Đọc hiểu Thơ song thất lục bát (CTST Tập 1)',
    ctstRef: 'Bài 1 · CTST Ngữ văn 9 Tập 1',
    lessons: [
      {
        id: 'g9-van-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Thơ song thất lục bát (Nỗi niềm chinh phụ — Chinh phụ ngâm)',
        titleCtst: 'Đặc điểm hình thức & Cảm hứng nhân văn của Thơ song thất lục bát',
        estimatedMinutes: 5,
        summaryBullets: [
          'Thơ **song thất lục bát** là thể thơ truyền thống Việt Nam, mỗi khổ 4 dòng gồm cặp **7–7** (song thất) nối với cặp **6–8** (lục bát).',
          'Cách gieo vần đặc trưng: tiếng cuối câu 7 (1) vần **trắc** với tiếng thứ 5 câu 7 (2); tiếng cuối câu 7 (2) vần **bằng** với tiếng cuối câu 6; tiếng cuối câu 6 vần **bằng** với tiếng thứ 6 câu 8.',
          'Nhịp cặp 7–7 thường ngắt **3/4** (lẻ, dồn dập, khắc khoải) kết hợp cặp 6–8 mềm mại (2/2/2 hoặc 4/4) → cực kì phù hợp giãi bày tâm trạng bi ai, sầu muộn (*Chinh phụ ngâm*, *Cung oán ngâm khúc*).',
        ],
        formulas: [
          {
            label: 'Mô hình 1 khổ Song thất lục bát',
            latex: '$7\\text{ (T)} - 7\\text{ (B)} - 6\\text{ (B)} - 8\\text{ (B)}$',
            note: 'Vần trắc (cặp 7-7) xen vần bằng (cặp 6-8) tạo âm điệu trầm buồn',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c2-l1-d1',
            typeName: 'Dạng 1: Xác định thể thơ, vần, nhịp & Thanh điệu thơ song thất lục bát',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số tiếng từng dòng (7–7–6–8 lặp lại) để khẳng định thể thơ song thất lục bát.',
              'Chỉ rõ cặp vần trắc (chữ 7 dòng 1 – chữ 5 dòng 2) và chuỗi vần bằng (chữ 7 dòng 2 – chữ 6 dòng 3 – chữ 6 dòng 4).',
            ],
            examplePromptMd: 'Xác định cách gieo vần và ngắt nhịp trong khổ thơ:\n*"Dạo hiên vắng thầm gieo từng bước / Ngồi rèm thưa rủ thác đòi phen / Ngoài rèm thước chẳng mách tin / Trong rèm, dường đã có đèn biết chăng?"*',
            exampleSolutionMd:
              '• **Thể thơ:** Song thất lục bát (7–7–6–8).\n• **Gieo vần:** Vần trắc *bước – thác* (vần thông); vần bằng *phen – tin* (lệch nhẹ)/ *đèn*.\n• **Ngắt nhịp:** Hai câu 7 ngắt **3/4** (*Dạo hiên vắng / thầm gieo từng bước*), gợi bước chân lẻ loi, buồn bã, mòn mỏi chờ tin chồng.',
            practiceItems: [
              {
                id: 'g9-van-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong một khổ thơ song thất lục bát chuẩn, tổng số tiếng của cả 4 dòng là bao nhiêu?',
                hintMd: 'Cộng $7 + 7 + 6 + 8$.',
                expectedAnswer: '28',
                solutionMd: '$7 + 7 + 6 + 8 = \\mathbf{28}$ tiếng.',
              },
              {
                id: 'g9-van-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao thể thơ song thất lục bát rất thích hợp để viết các khúc ngâm giãi bày tâm trạng cô đơn như *Chinh phụ ngâm*?',
                hintMd: 'Nêu sự kết hợp giữa nhịp 3/4 khắc khoải của cặp thất và âm điệu ngân nga của cặp lục bát.',
                solutionMd: 'Nhịp 3/4 cùng vần trắc ở hai câu thất tạo cảm giác trắc trở, dồn nén, khắc khoải; sau đó chuyển sang hai câu lục bát vần bằng trải dài như tiếng thở dài buồn bã, diễn tả trọn vẹn mọi cung bậc sầu thương.',
              },
            ],
          },
          {
            id: 'g9-van-c2-l1-d2',
            typeName: 'Dạng 2: Phân tích nghệ thuật tả cảnh ngụ tình trong đoạn trích ngâm khúc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ hình ảnh ngoại cảnh (ngọn đèn, tiếng gà, bóng hoa, sương mù) và thủ pháp đối lập/điệp từ.',
              'Khẳng định ngoại cảnh chính là tấm gương soi chiếu nỗi cô đơn và khát vọng hạnh phúc lứa đôi của nhân vật trữ tình.',
            ],
            examplePromptMd: 'Phân tích hình ảnh **"ngọn đèn"** trong câu *"Đèn có biết dường bằng chẳng biết / Lòng thiếp riêng bi thiết mà thôi"*.',
            exampleSolutionMd:
              'Ngọn đèn khuya là hình ảnh biểu tượng cho đêm dài cô quạnh: người chinh phụ đối diện với ngọn đèn vô tri để giãi bày nỗi nhớ chồng. Điệp ngữ *"biết – chẳng biết"* cùng từ láy *"bi thiết"* khắc họa nỗi cô đơn tuyệt đối không thể sẻ chia cùng ai.',
            practiceItems: [
              {
                id: 'g9-van-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra $1$ biện pháp tu từ trong câu *"Gà eo óc gáy sương năm trống / Hòe phất phơ rủ bóng bốn bên"* và nêu tác dụng.',
                hintMd: 'Chú ý nghệ thuật đối, từ láy tượng thanh/tượng hình và số từ năm trống – bốn bên.',
                solutionMd: '• **Biện pháp:** Nghệ thuật đối kết hợp từ láy *"eo óc"*, *"phất phơ"*. \n• **Tác dụng:** Lấy cái động nhỏ bé (tiếng gà gáy, bóng cây đung đưa) để tô đậm không gian vắng lặng và thời gian đằng đẵng, khắc họa nỗi cô đơn sâu thẳm.',
              },
              {
                id: 'g9-van-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Rút ra giá trị nhân đạo cốt lõi của *Nỗi niềm chinh phụ* ($2$ câu).',
                hintMd: 'Gắn với thái độ cảm thông phụ nữ và thái độ lên án chiến tranh phi nghĩa.',
                solutionMd: 'Đoạn trích bày tỏ niềm cảm thương sâu sắc với nỗi cô đơn và tuổi xuân tàn phai của người phụ nữ có chồng ra trận, đồng thời gián tiếp lên án chiến tranh phong kiến phi nghĩa và trân trọng khát vọng hạnh phúc lứa đôi chính đáng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHẬN DIỆN 5 GIÂY',
          title: 'Kiểm tra cặp số tiếng `7–7–6–8` để không nhầm với Thất ngôn tứ tuyệt hay Lục bát',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Chỉ nhìn 2 dòng đầu 7 chữ rồi vội ghi nhầm thể thơ "Thất ngôn"!',
          proMd: 'Luôn đếm đủ **4 dòng đầu tiên**: nếu ra `7-7-6-8` thì chắc chắn 100% là **Song thất lục bát**.',
          traps: [
            'Nhầm tên tác giả nguyên tác chữ Hán (*Đặng Trần Côn*) với dịch giả bản Nôm (*Đoàn Thị Điểm / Phan Huy Ích*).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c2-l1-q1',
            questionMd: 'Số tiếng lần lượt của $4$ dòng trong một khổ thơ song thất lục bát là:',
            options: ['$7 - 7 - 6 - 8$', '$7 - 7 - 7 - 7$', '$6 - 8 - 6 - 8$', '$8 - 8 - 6 - 7$'],
            correctIdx: 0,
            explainMd: 'Song thất (hai câu 7 tiếng) nối liền lục bát (một câu 6, một câu 8).',
          },
        ],
      },
      {
        id: 'g9-van-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành tiếng Việt: Biện pháp tu từ Chơi chữ, Điệp thanh & Điệp vần',
        titleCtst: 'Chơi chữ, Điệp thanh & Điệp vần trong thơ ca',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Chơi chữ:** lợi dụng đặc sắc về âm, nghĩa của từ (đồng âm, nói lái, gần âm, đồng nghĩa/trái nghĩa) để tạo sắc thái dí dỏm, hài hước hoặc châm biếm sâu cay.',
          '**Điệp thanh:** lặp lại liên tiếp thanh bằng (không dấu, huyền) tạo cảm giác **êm ái, mênh mang, buồn lắng**; hoặc lặp thanh trắc (sắc, hỏi, ngã, nặng) tạo cảm giác **gập ghềnh, dồn dập, dữ dội**.',
          '**Điệp vần:** lặp lại âm tiết có phần vần giống nhau trong cùng dòng/khổ thơ để tăng tính nhạc và nhấn mạnh ấn tượng thị giác/thính giác.',
        ],
        formulas: [
          {
            label: 'Công thức trả lời câu Biện pháp tu từ (1,0đ)',
            latex: '$\\text{Gọi đúng tên} + \\text{Chỉ rõ từ ngữ} + \\text{Tác dụng nghệ thuật (nhạc điệu/hình ảnh)} + \\text{Tác dụng nội dung (cảm xúc)}$',
            note: 'Thiếu trích dẫn từ ngữ bị trừ ngay 0,25–0,5đ!',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c2-l2-d1',
            typeName: 'Dạng 1: Phân tích tác dụng Điệp thanh & Điệp vần trong câu thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra hệ thống thanh điệu (toàn thanh bằng hay dồn thanh trắc) hoặc phần vần lặp lại.',
              'Liên hệ âm hưởng đó với cảnh vật và cảm xúc tác giả biểu đạt.',
            ],
            examplePromptMd: 'Phân tích tác dụng của biện pháp điệp thanh trong câu thơ: *"Tài cao phận thấp chí khí uất / Giang hồ mê chơi quên quê hương"* (hoặc *"Dốc lên khúc khuỷu dốc thăm thẳm"*).',
            exampleSolutionMd:
              'Trong *"Dốc lên khúc khuỷu dốc thăm thẳm"*: sử dụng **điệp thanh trắc** dày đặc (*dốc, khúc, khuỷu, dốc, thẳm* — 5/7 tiếng thanh trắc) kết hợp từ láy tạo âm hưởng gập ghềnh, trúc trắc, diễn tả sinh động độ dốc hiểm trở của núi rừng Tây Bắc.',
            practiceItems: [
              {
                id: 'g9-van-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Câu thơ *"Sương nương theo trăng ngừng lưng trời"* (Xuân Diệu) sử dụng biện pháp tu từ ngữ âm nào là chủ yếu?',
                hintMd: 'Chú ý phần vần *"ương – ưng"* lặp lại ở nhiều tiếng trong cùng một câu.',
                expectedAnswer: 'điệp vần',
                solutionMd: 'Sử dụng **điệp vần** (vần *ương/ưng* trong *sương – nương – ngừng – lưng*) kết hợp thanh bằng tạo cảm giác làn sương mỏng manh, lơ lửng, êm dịu.',
              },
              {
                id: 'g9-van-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phân tích nhanh hiệu quả của việc dùng toàn thanh bằng trong câu *"Nhà ai Pha Luông mưa xa khơi"* (Quang Dũng).',
                hintMd: 'Đếm số thanh bằng (7/7 tiếng) và gắn với không gian mưa rừng mênh mông.',
                solutionMd: 'Câu thơ gồm **7 tiếng toàn thanh bằng** (điệp thanh bằng), tạo âm điệu êm ái, nhẹ nhàng, trải rộng, mở ra khung cảnh mưa rừng mênh mang và cảm giác thư thái của người lính sau chặng hành quân gian khổ.',
              },
            ],
          },
          {
            id: 'g9-van-c2-l2-d2',
            typeName: 'Dạng 2: Nhận diện các lối Chơi chữ (đồng âm, nói lái, tách từ)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra cặp từ đồng âm, gần âm hoặc cặp từ nói lái trong ngữ liệu.',
              'Giải mã lớp nghĩa thứ hai ẩn sau câu chữ để thấy sự hóm hỉnh hoặc hàm ý phê phán.',
            ],
            examplePromptMd: 'Phân tích lối chơi chữ trong câu ca dao: *"Bà già đi chợ Cầu Đông / Bói xem một quẻ lấy chồng lợi chăng? / Thầy bói xem quẻ nói rằng / Lợi thì có lợi nhưng răng chẳng còn!"*',
            exampleSolutionMd:
              '• **Lối chơi chữ:** Dùng từ đồng âm **"lợi"** (lợi ích ↔ phần lợi trong miệng) kết hợp trường từ vựng **"răng"**. \n• **Tác dụng:** Tạo tiếng cười dí dỏm, hóm hỉnh, châm biếm nhẹ nhàng sự hài hước của tình huống.',
            practiceItems: [
              {
                id: 'g9-van-c2-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Câu *"Con cá đối nằm trong cối đá"* sử dụng lối chơi chữ nào (nói lái / đồng âm / trái nghĩa)?',
                hintMd: 'Đổi âm đầu giữa *"cá đối"* và *"cối đá"*.',
                expectedAnswer: 'nói lái',
                solutionMd: 'Sử dụng lối chơi chữ **nói lái** (*cá đối* ↔ *cối đá*), tạo sự thú vị và nhịp điệu vui tai.',
              },
              {
                id: 'g9-van-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra cách chơi chữ trong câu: *"Mênh mông muôn mẫu một màu mưa"*.',
                hintMd: 'Chú ý phụ âm đầu của cả 7 tiếng và liên hệ cảm giác mênh mông của cơn mưa.',
                solutionMd: 'Sử dụng **điệp âm đầu `m`** kết hợp thanh bằng (6/7 tiếng), gợi không gian mưa giăng dày đặc, trải dài bất tận.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MẸO ĐẾM THANH',
          title: 'Quy tắc "Huyền – Ngang là Bằng; Sắc – Hỏi – Ngã – Nặng là Trắc"',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Đôi khi nhầm thanh hỏi/ngã vào thanh bằng.',
          proMd: 'Nhớ mẹo 2 chữ **"Không – Huyền"** là Bằng (B); 4 dấu còn lại là Trắc (T). Thấy cả câu 6–7 tiếng toàn B → êm ả/mênh mang; dày đặc T → trắc trở/dữ dội!',
          traps: [
            'Chỉ nêu tên biện pháp "điệp thanh" mà không trích rõ những từ nào mang thanh bằng/thanh trắc.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c2-l2-q1',
            questionMd: 'Nhóm dấu thanh nào sau đây thuộc hệ thống **thanh trắc** trong tiếng Việt?',
            options: ['Sắc, hỏi, ngã, nặng', 'Ngang, huyền', 'Huyền, hỏi, ngã', 'Ngang, sắc, nặng'],
            correctIdx: 0,
            explainMd: 'Thanh bằng gồm thanh ngang (không dấu) và thanh huyền; thanh trắc gồm sắc, hỏi, ngã, nặng.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 3 ====================
  {
    id: 'g9-van-c3',
    grade: 9,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 3,
    titleKntt: 'Bài 3: Hồn nước nằm trong tiếng mẹ cha (Truyện thơ Nôm · Lời dẫn trực tiếp & gián tiếp)',
    titleCtst: 'Bài 3: Truyện thơ Nôm (Truyện Kiều · Lục Vân Tiên)',
    ctstRef: 'Bài 3 · CTST Ngữ văn 9 Tập 1',
    lessons: [
      {
        id: 'g9-van-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Truyện thơ Nôm (Truyện Kiều — Nguyễn Du & Lục Vân Tiên — Nguyễn Đình Chiểu)',
        titleCtst: 'Đọc hiểu Truyện thơ Nôm bác học & bình dân',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Truyện thơ Nôm** kết hợp tự sự (cốt truyện 3 chặng: *Gặp gỡ – Tai biến – Đoàn tụ*) với trữ tình bằng thể thơ lục bát chữ Nôm.',
          '*Truyện Kiều* (Nguyễn Du) là đỉnh cao truyện thơ Nôm **bác học**: nghệ thuật tả cảnh ngụ tình bậc thầy, miêu tả nội tâm tinh tế, ngôn ngữ trau chuốt (*Kiều ở lầu Ngưng Bích*, *Kim – Kiều gặp gỡ*).',
          '*Lục Vân Tiên* (Nguyễn Đình Chiểu) là tiêu biểu truyện thơ Nôm **bình dân Nam Bộ**: ngôn ngữ mộc mạc, giàu khẩu ngữ, ca ngợi đạo nghĩa *"Nhớ câu kiến nghĩa bất vi / Làm người thế ấy cũng phi anh hùng"*.',
        ],
        formulas: [
          {
            label: 'Mô hình cốt truyện Truyện thơ Nôm',
            latex: '$\\text{Gặp gỡ (đính ước)} \\to \\text{Tai biến (thử thách)} \\to \\text{Đoàn tụ (công lí)}$',
            note: 'Phản ánh khát vọng tình yêu tự do và công lí của nhân dân',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c3-l1-d1',
            typeName: 'Dạng 1: Phân tích nghệ thuật tả cảnh ngụ tình trong *Truyện Kiều*',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tách lớp nghĩa **tả cảnh** (không gian, màu sắc, âm thanh, từ láy) và lớp nghĩa **ngụ tình** (nỗi nhớ, dự cảm giông bão).',
              'Nhấn mạnh sự đồng điệu tuyệt đối giữa ngoại cảnh và tâm cảnh (*"Người buồn cảnh có vui đâu bao giờ"*).',
            ],
            examplePromptMd: 'Phân tích ngắn nghệ thuật tả cảnh ngụ tình ở $2$ câu thơ: *"Buồn trông cửa bể chiều hôm / Thuyền ai thấp thoáng cánh buồm xa xa?"*',
            exampleSolutionMd:
              'Điệp ngữ *"buồn trông"* mở ra nỗi sầu lan tỏa; không gian cửa bể chiều hôm mênh mông cùng từ láy *"thấp thoáng", "xa xa"* gợi hình ảnh cánh buồm nhỏ bé lẻ loi giữa biển rộng — ẩn dụ cho thân phận trôi dạt, nỗi nhớ quê hương tha thiết và sự bơ vơ tuyệt đối của Thúy Kiều.',
            practiceItems: [
              {
                id: 'g9-van-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chỉ ra biện pháp tu từ nổi bật trong $8$ câu cuối *Kiều ở lầu Ngưng Bích* (lặp cụm *"Buồn trông..."*) và nêu tác dụng.',
                hintMd: 'Gọi tên điệp ngữ kết hợp hệ thống từ láy tượng hình/tượng thanh và tăng tiến cảm xúc.',
                solutionMd: 'Điệp ngữ nối tiếp **"Buồn trông"** lặp lại $4$ lần tạo âm hưởng trầm buồn, tăng tiến dần từ nỗi nhớ nhà, thân phận lênh đênh đến nỗi hãi hùng trước giông bão số phận đang ập tới.',
              },
              {
                id: 'g9-van-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'So sánh nhanh vẻ đẹp ngôn ngữ của *Truyện Kiều* (Nguyễn Du) và *Lục Vân Tiên* (Nguyễn Đình Chiểu).',
                hintMd: 'Đối chiếu tính bác học – trau chuốt với tính mộc mạc – kể chuyện Nam Bộ.',
                solutionMd: '*Truyện Kiều* mang vẻ đẹp **bác học, tinh luyện**, giàu ước lệ và miêu tả tâm lí sâu sắc; *Lục Vân Tiên* mang phong vị **bình dân Nam Bộ, mộc mạc, hào sảng**, thiên về kể hành động và đề cao đạo lí nghĩa hiệp.',
              },
            ],
          },
          {
            id: 'g9-van-c3-l1-d2',
            typeName: 'Dạng 2: Phân tích vẻ đẹp lý tưởng anh hùng nghĩa hiệp trong *Lục Vân Tiên*',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân tích hành động dứt khoát (*bẻ cây làm gậy*, *tả đột hữu xung*) và thái độ không màng báo đáp.',
              'Liên hệ giá trị sống tử tế, dũng cảm bảo vệ lẽ phải của thanh niên ngày nay.',
            ],
            examplePromptMd: 'Ý nghĩa của câu nói Lục Vân Tiên: *"Làm ơn há dễ trông người trả ơn"*?',
            exampleSolutionMd: 'Khẳng định cốt cách cao thượng của người quân tử: giúp đời xuất phát từ lòng nhân ái tự nhiên và lẽ công bằng, hoàn toàn vô tư, không vụ lợi hay chờ đền đáp.',
            practiceItems: [
              {
                id: 'g9-van-c3-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tác giả *Truyện Lục Vân Tiên* là nhà thơ yêu nước nào của vùng đất Nam Bộ?',
                hintMd: 'Nhà thơ mù đất Gia Định thế kỉ XIX.',
                expectedAnswer: 'Nguyễn Đình Chiểu',
                solutionMd: 'Tác giả là **Nguyễn Đình Chiểu** (1822–1888).',
              },
              {
                id: 'g9-van-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $3$ câu liên hệ tinh thần *"Kiến nghĩa bất vi vô dũng dã"* của Lục Vân Tiên với thái độ ứng xử của học sinh trước bạo lực học đường.',
                hintMd: 'Nêu sự dũng cảm lên tiếng, báo thầy cô/nhà trường thay vì thờ ơ quay clip.',
                solutionMd: 'Tinh thần *"thấy việc nghĩa không làm thì không phải người dũng cảm"* của Lục Vân Tiên vẫn còn nguyên giá trị với thế hệ học sinh hôm nay. Trước bạo lực học đường, thay vì vô cảm đứng xem hay quay video câu lượt thích, mỗi chúng ta cần dũng cảm can ngăn đúng cách và báo ngay cho thầy cô, gia đình để bảo vệ bạn bè.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHỐT Ý NHÂN VẬT',
          title: 'Khung 3 từ khóa vàng cho Truyện Kiều & Lục Vân Tiên',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Lẫn lộn phong cách hai tác phẩm khi liên hệ mở rộng.',
          proMd: 'Nhớ nhanh: **Truyện Kiều** = *Tài sắc + Hiếu nghĩa + Tả cảnh ngụ tình*; **Lục Vân Tiên** = *Trượng nghĩa + Vô tư + Ngôn ngữ kể mộc mạc Nam Bộ*.',
          traps: [
            'Diễn xuôi lại thơ lục bát mà quên phân tích từ láy, hình ảnh ước lệ, bút pháp nghệ thuật.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c3-l1-q1',
            questionMd: 'Thể thơ được sử dụng trong cả *Truyện Kiều* và *Lục Vân Tiên* là:',
            options: ['Lục bát', 'Song thất lục bát', 'Thất ngôn bát cú', 'Thơ tự do'],
            correctIdx: 0,
            explainMd: 'Hầu hết truyện thơ Nôm Việt Nam đều được sáng tác bằng thể thơ lục bát truyền thống.',
          },
        ],
      },
      {
        id: 'g9-van-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành tiếng Việt: Cách dẫn trực tiếp và Cách dẫn gián tiếp',
        titleCtst: 'Lời dẫn trực tiếp, Lời dẫn gián tiếp & Cách chuyển đổi',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Dẫn trực tiếp:** nhắc lại **nguyên văn** lời nói/ý nghĩ của nhân vật, đặt trong **dấu ngoặc kép** `"..."` (hoặc sau dấu gạch đầu dòng), thường có dấu hai chấm đứng trước.',
          '**Dẫn gián tiếp:** **thuật lại** lời nói/ý nghĩ có điều chỉnh ngôi xưng, từ chỉ thời gian/nơi chốn, **KHÔNG dùng dấu ngoặc kép**, thường đi kèm từ *"rằng", "là"*.',
          'Khi chuyển trực tiếp → gián tiếp: bỏ dấu ngoặc kép, đổi đại từ nhân xưng (VD *"tôi" → "anh ấy/cô ấy"*, *"anh" → "tôi"*) và bỏ các từ cảm thán/hô gọi.',
        ],
        formulas: [
          {
            label: 'Chuyển Trực tiếp → Gián tiếp',
            latex: '$\\text{Bỏ dấu ngoặc kép} + \\text{Thêm "rằng/là"} + \\text{Đổi ngôi xưng & từ chỉ trỏ}$',
            note: 'Giữ nguyên ý chính, tuyệt đối không làm sai lệch nội dung gốc',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c3-l2-d1',
            typeName: 'Dạng 1: Nhận diện lời dẫn trực tiếp và lời dẫn gián tiếp',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra dấu hiệu hình thức: có dấu ngoặc kép trích nguyên lời nói/ý nghĩ hay không.',
              'Phân biệt dấu ngoặc kép dùng để dẫn trực tiếp với dấu ngoặc kép dùng để đánh dấu tên tác phẩm / nghĩa mỉa mai.',
            ],
            examplePromptMd: 'Xác định cách dẫn trong câu: *Lục Vân Tiên nói với Kiều Nguyệt Nga rằng làm ơn há dễ trông người trả ơn.*',
            exampleSolutionMd: 'Đây là **cách dẫn gián tiếp** vì thuật lại lời Lục Vân Tiên qua từ *"rằng"*, không đặt trong dấu ngoặc kép.',
            practiceItems: [
              {
                id: 'g9-van-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Câu *Chủ tịch Hồ Chí Minh từng khẳng định: "Không có gì quý hơn độc lập, tự do."* sử dụng cách dẫn trực tiếp hay gián tiếp?',
                hintMd: 'Quan sát dấu hai chấm và dấu ngoặc kép trích nguyên văn.',
                expectedAnswer: 'trực tiếp',
                solutionMd: 'Sử dụng cách dẫn **trực tiếp** (trích nguyên văn trong dấu ngoặc kép sau dấu hai chấm).',
              },
              {
                id: 'g9-van-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chuyển câu sau sang cách dẫn gián tiếp: *Minh nói với Lan: "Ngày mai tớ sẽ trả cậu cuốn sách này."*',
                hintMd: 'Bỏ dấu ngoặc kép, đổi *"tớ" → "bạn ấy/cậu ấy"*, *"cậu" → "Lan"*, *"này" → "ấy"*.',
                solutionMd: 'Minh nói với Lan rằng ngày hôm sau bạn ấy sẽ trả Lan cuốn sách ấy.',
              },
            ],
          },
          {
            id: 'g9-van-c3-l2-d2',
            typeName: 'Dạng 2: Chuyển đổi linh hoạt & Trích dẫn dẫn chứng vào bài văn nghị luận',
            level: 'VAN_DUNG',
            methodSteps: [
              'Khi trích dẫn câu nói nổi tiếng nguyên văn → dùng dẫn trực tiếp để tăng tính trang trọng, xác thực.',
              'Khi tóm lược ý kiến dài hoặc nội dung nghiên cứu → dùng dẫn gián tiếp cho mạch văn mượt mà.',
            ],
            examplePromptMd: 'Chuyển câu dẫn gián tiếp sau thành dẫn trực tiếp: *Cô giáo dặn chúng em rằng phải đọc kĩ đề trước khi làm bài.*',
            exampleSolutionMd: 'Cô giáo dặn chúng em: *"Các em phải đọc kĩ đề trước khi làm bài!"*',
            practiceItems: [
              {
                id: 'g9-van-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chuyển sang dẫn gián tiếp: *Nam thầm nghĩ: "Mình nhất định phải đỗ nguyện vọng 1."* ',
                hintMd: 'Đây là dẫn ý nghĩ trực tiếp; bỏ ngoặc kép và đổi *"Mình"* thành *"mình/cậu ấy"*.',
                solutionMd: 'Nam thầm nghĩ rằng cậu ấy nhất định phải đỗ nguyện vọng 1.',
              },
              {
                id: 'g9-van-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong bài thi Văn TS10, khi trích một câu thơ hoặc nhận định phê bình vào bài nghị luận mà quên $1$ vài chữ, nên dùng cách dẫn nào để tránh sai kiến thức?',
                hintMd: 'Dẫn trực tiếp bắt buộc chính xác từng chữ.',
                solutionMd: 'Nên dùng **cách dẫn gián tiếp** (diễn đạt lại trung thực ý tác giả, không đóng ngoặc kép) để tuyệt đối tránh lỗi trích sai nguyên văn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC 3 ĐỔI',
          title: 'Kiểm tra đủ 3 thứ khi chuyển Trực tiếp → Gián tiếp',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Bỏ dấu ngoặc kép nhưng quên đổi từ *"tôi/tớ"* hoặc *"hôm nay/này"* khiến câu bị sai ngữ pháp.',
          proMd: 'Soát nhanh 3 điểm: **(1) Bỏ ngoặc kép + hai chấm**, **(2) Đổi đại từ nhân xưng**, **(3) Đổi từ chỉ thời gian/địa điểm** (*này → ấy, đây → đó, hôm nay → hôm đó*).',
          traps: [
            'Nhầm lẫn trích dẫn gián tiếp nhưng vẫn để nguyên dấu ngoặc kép.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c3-l2-q1',
            questionMd: 'Khi chuyển lời dẫn trực tiếp sang lời dẫn gián tiếp, thao tác nào là **bắt buộc**?',
            options: [
              'Bỏ dấu ngoặc kép và điều chỉnh ngôi xưng cho phù hợp',
              'Giữ nguyên dấu ngoặc kép và thêm dấu chấm than',
              'Đổi toàn bộ câu sang thể bị động',
              'Thêm dấu gạch đầu dòng trước câu dẫn',
            ],
            correctIdx: 0,
            explainMd: 'Lời dẫn gián tiếp không đặt trong dấu ngoặc kép và phải điều chỉnh ngôi xưng, từ chỉ trỏ theo người thuật lại.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 4 ====================
  {
    id: 'g9-van-c4',
    grade: 9,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 4,
    titleKntt: 'Bài 4: Khám phá vẻ đẹp văn chương (Nghị luận văn học · Tham khảo & Trích dẫn)',
    titleCtst: 'Bài 4: Văn bản nghị luận phân tích tác phẩm văn học',
    ctstRef: 'Bài 4 · CTST Ngữ văn 9 Tập 1',
    lessons: [
      {
        id: 'g9-van-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản nghị luận văn học (Luận đề – Luận điểm – Lí lẽ – Bằng chứng)',
        titleCtst: 'Cấu trúc lập luận của Văn bản nghị luận văn học',
        estimatedMinutes: 5,
        summaryBullets: [
          'Hệ thống lập luận gồm 4 tầng: **Luận đề** (vấn đề bao trùm toàn bài) → **Luận điểm** (các ý lớn triển khai luận đề) → **Lí lẽ** (phân tích, diễn giải) → **Bằng chứng** (chi tiết, câu thơ, nhân vật trích từ tác phẩm).',
          'Đọc hiểu nghị luận văn học cần trả lời trúng: bài viết bàn về tác phẩm/khía cạnh gì, bố cục mấy luận điểm, bằng chứng có xác thực và làm sáng tỏ lí lẽ không.',
          'Bài văn **phân tích một tác phẩm văn học** (truyện/thơ) luôn đi từ **nội dung chủ đề** kết hợp **đặc sắc nghệ thuật** (không tách rời khô cứng).',
        ],
        formulas: [
          {
            label: 'Sơ đồ cây Nghị luận văn học',
            latex: '$\\text{Luận đề} \\to \\text{Luận điểm } 1, 2, 3 \\to \\text{Lí lẽ} + \\text{Bằng chứng (chi tiết/từ ngữ)}$',
            note: 'Mỗi đoạn thân bài nên có câu chủ đề mang rõ 1 luận điểm',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c4-l1-d1',
            typeName: 'Dạng 1: Xác định luận đề, luận điểm & Mối quan hệ lí lẽ – bằng chứng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc nhan đề, đoạn mở đầu và đoạn kết để chốt chính xác **luận đề**.',
              'Tìm câu chủ đề đầu/cuối mỗi đoạn thân bài để liệt kê đủ các **luận điểm**.',
            ],
            examplePromptMd: 'Trong một bài nghị luận bàn về vẻ đẹp nhân vật Vũ Nương, câu *"Trước hết, Vũ Nương hiện lên là người phụ nữ thủy chung, hiếu thảo trọn vẹn"* giữ vai trò gì?',
            exampleSolutionMd: 'Giữ vai trò **câu chủ đề nêu luận điểm 1** của bài nghị luận, định hướng cho các lí lẽ và dẫn chứng phía sau (chăm sóc mẹ chồng ốm đau, lo ma chay chu tất, giữ gìn khuôn phép).',
            practiceItems: [
              {
                id: 'g9-van-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phân biệt nhanh **lí lẽ** và **bằng chứng** trong bài nghị luận văn học.',
                hintMd: 'Một bên là lập luận phân tích của người viết, một bên là chi tiết lấy từ tác phẩm.',
                solutionMd: '**Lí lẽ** là những phân tích, suy luận, đánh giá của người viết; **bằng chứng** là những câu thơ, chi tiết, hình ảnh, lời thoại cụ thể được trích dẫn từ tác phẩm để chứng minh lí lẽ.',
              },
              {
                id: 'g9-van-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đề xuất $2$ luận điểm chính cho đề bài: *Phân tích đặc sắc nội dung và nghệ thuật của một bài thơ về tình mẹ*.',
                hintMd: 'Luận điểm 1 tập trung mạch cảm xúc/hình tượng người mẹ; luận điểm 2 tập trung thể thơ, ngôn ngữ, biện pháp tu từ.',
                solutionMd: '• **Luận điểm 1:** Vẻ đẹp tần tảo, đức hi sinh thầm lặng của người mẹ và lòng biết ơn sâu nặng của người con.\n• **Luận điểm 2:** Những nét đặc sắc nghệ thuật (thể thơ giàu nhạc điệu, hình ảnh ẩn dụ giản dị, biện pháp điệp ngữ) góp phần khắc sâu cảm xúc.',
              },
            ],
          },
          {
            id: 'g9-van-c4-l1-d2',
            typeName: 'Dạng 2: Liên kết nghệ thuật với nội dung khi viết đoạn phân tích văn học',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đặt tín hiệu nghệ thuật (từ láy, ẩn dụ, đối lập, góc nhìn) làm đòn bẩy để mở ra tầng nghĩa nội dung.',
              'Tránh kiểu viết liệt kê khô khan: "Tác giả dùng ẩn dụ. Tác giả dùng điệp ngữ."',
            ],
            examplePromptMd: 'Sửa câu phân tích khô khan *"Tác giả dùng từ láy thấp thoáng để tả cánh buồm"* thành $1$ câu bình sâu có hồn.',
            exampleSolutionMd: 'Từ láy giàu sức gợi *"thấp thoáng"* đặt giữa không gian biển chiều mênh mang đã vẽ nên cánh buồm lúc ẩn lúc hiện, gợi lên nỗi chơi vơi và khát vọng trở về xa vời của người con xa xứ.',
            practiceItems: [
              {
                id: 'g9-van-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết $2$ câu phân tích câu thơ *"Áo anh rách vai / Quần tôi có vài mảnh vá"* (Chính Hữu) theo hướng kết hợp nghệ thuật và nội dung.',
                hintMd: 'Chú ý phép đối (áo anh – quần tôi) và chi tiết tả thực gợi sự sẻ chia gian khổ.',
                solutionMd: 'Bằng nghệ thuật đối xứng giản dị giữa *"áo anh"* và *"quần tôi"* cùng những chi tiết tả thực mộc mạc, câu thơ không chỉ phản ánh hiện thực kháng chiến thiếu thốn mà còn làm sáng bừng tình đồng chí keo sơn, đồng cam cộng khổ.',
              },
              {
                id: 'g9-van-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao khi phân tích truyện ngắn, người viết cần chú ý đến **ngôi kể và điểm nhìn trần thuật**?',
                hintMd: 'Ngôi kể quyết định mức độ chân thực (ngôi 1) hay khách quan bao quát (ngôi 3).',
                solutionMd: 'Ngôi kể và điểm nhìn quyết định cách hiện thực được soi chiếu: ngôi thứ nhất tăng độ chân thực và chiều sâu tự thú nội tâm, trong khi ngôi thứ ba linh hoạt giúp bao quát nhiều số phận và gửi gắm thái độ đánh giá kín đáo của nhà văn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC BÌNH SÂU',
          title: 'Mẫu câu "Nhờ [Nghệ thuật] + [Trích từ], tác giả đã khắc họa [Nội dung/Cảm xúc]"',
          standardTime: '6 phút',
          proTime: '2 phút',
          standardMd: 'Tách riêng đoạn nội dung kể lể dài dòng, đến đoạn nghệ thuật chỉ gạch đầu dòng 2 câu cụt lủn.',
          proMd: 'Lồng ghép nghệ thuật ngay trong lúc phân tích nội dung bằng khung **"Bằng/Nhờ [BPTT + trích chữ], nhà thơ đã làm hiện lên [hình ảnh], qua đó gửi gắm [tình cảm]"** — ăn trọn điểm cảm thụ!',
          traps: [
            'Nhầm lẫn giữa luận đề (1 vấn đề duy nhất của toàn bài) và luận điểm (nhiều ý triển khai).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c4-l1-q1',
            questionMd: 'Yếu tố nào bao trùm và chi phối toàn bộ nội dung của một văn bản nghị luận?',
            options: ['Luận đề', 'Bằng chứng', 'Câu chuyển đoạn', 'Chú thích cuối trang'],
            correctIdx: 0,
            explainMd: 'Luận đề là vấn đề trung tâm xuyên suốt toàn bài; mọi luận điểm, lí lẽ và bằng chứng đều phục vụ làm sáng tỏ luận đề.',
          },
        ],
      },
      {
        id: 'g9-van-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành tiếng Việt: Cách tham khảo, trích dẫn tài liệu & Tránh đạo văn',
        titleCtst: 'Trích dẫn tài liệu tham khảo & Trung thực học thuật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Đạo văn** là sao chép nguyên văn hoặc mượn ý tưởng, số liệu của người khác đưa vào bài mình mà **không trích dẫn nguồn**.',
          'Hai cách trích dẫn hợp lệ: **Trích dẫn trực tiếp** (đặt trong ngoặc kép + ghi tên tác giả/tác phẩm) và **Trích dẫn gián tiếp** (diễn đạt lại bằng lời mình + vẫn ghi tên tác giả/nguồn).',
          'Danh mục tài liệu tham khảo chuẩn tối thiểu gồm: **Tên tác giả – Năm xuất bản – Tên tác phẩm (in nghiêng) – Nhà xuất bản**.',
        ],
        formulas: [
          {
            label: 'Chuẩn trích dẫn trong bài viết',
            latex: '$\\text{"Nguyên văn"} + (\\text{Tác giả, Tác phẩm})$',
            note: 'Dùng dấu `[...]` nếu lược bớt một đoạn không cần thiết trong câu trích',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c4-l2-d1',
            typeName: 'Dạng 1: Nhận diện hành vi đạo văn & Sửa trích dẫn đúng chuẩn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem câu văn có chép nguyên ý/chữ của nguồn khác mà thiếu dấu ngoặc kép hoặc thiếu tên tác giả không.',
              'Bổ sung cụm dẫn nguồn (*Theo nhà phê bình Hoài Thanh...*) và dấu ngoặc kép nếu giữ nguyên văn.',
            ],
            examplePromptMd: 'Một học sinh chép nguyên câu *"Nguồn gốc cốt yếu của văn chương là lòng thương người"* vào bài mà không ghi tên Hoài Thanh và không đóng ngoặc kép. Đây có phải đạo văn không? Sửa lại cho đúng.',
            exampleSolutionMd:
              '• **Có**, đây là hành vi đạo văn (sử dụng nguyên văn không ghi nguồn).\n• **Sửa đúng:** Nhà phê bình Hoài Thanh từng khẳng định: *"Nguồn gốc cốt yếu của văn chương là lòng thương người"* (*Ý nghĩa văn chương*).',
            practiceItems: [
              {
                id: 'g9-van-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nếu em diễn đạt lại ý tưởng của một nhà nghiên cứu bằng lời văn của mình, em có cần ghi tên tác giả nguồn không?',
                hintMd: 'Phân biệt giữa việc dùng từ ngữ và việc mượn ý tưởng trí tuệ.',
                expectedAnswer: 'Có',
                solutionMd: '**Có**. Dù diễn đạt lại (trích dẫn gián tiếp), vẫn bắt buộc ghi rõ nguồn/tác giả của ý tưởng để tôn trọng bản quyền và tránh đạo văn.',
              },
              {
                id: 'g9-van-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dấu `[...]` đặt ở giữa một đoạn trích trực tiếp trong dấu ngoặc kép có ý nghĩa gì?',
                hintMd: 'Dùng khi câu gốc quá dài và ta chỉ cần phần đầu + phần cuối.',
                solutionMd: 'Báo hiệu người viết đã **lược bớt một phần câu chữ** không cần thiết ở giữa nguyên văn nhưng vẫn bảo toàn ý chính của đoạn trích.',
              },
            ],
          },
          {
            id: 'g9-van-c4-l2-d2',
            typeName: 'Dạng 2: Ứng dụng trích dẫn nhận định văn học nâng tầm bài nghị luận',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chọn nhận định ngắn gọn, chính xác (VD: Hoài Thanh, Xuân Diệu, Nam Cao, Lê Ngọc Trà).',
              'Đặt ở phần mở bài (dẫn dắt) hoặc cuối thân bài (nâng cao, đánh giá sức sống tác phẩm).',
            ],
            examplePromptMd: 'Kết hợp nhận định của Xuân Diệu *"Thơ hay là hay cả hồn lẫn xác"* vào $1$ câu đánh giá một bài thơ.',
            exampleSolutionMd: 'Đúng như Xuân Diệu từng tâm niệm, *"thơ hay là hay cả hồn lẫn xác"*: bài thơ không chỉ lay động lòng người bằng tình cảm chân thành mà còn ở thể thơ giàu nhạc điệu và ngôn từ tinh tế.',
            practiceItems: [
              {
                id: 'g9-van-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết $1$ câu trích dẫn gián tiếp ý kiến của Nam Cao về yêu cầu sáng tạo trong văn chương (*"khơi những nguồn chưa ai khơi"*).',
                hintMd: 'Không dùng ngoặc kép, diễn đạt bằng lời mình có ghi tên Nam Cao.',
                solutionMd: 'Nhà văn Nam Cao từng đề cao bản lĩnh sáng tạo của người nghệ sĩ khi cho rằng tác phẩm có giá trị phải tìm tòi những hướng đi mới mẻ mà chưa ai từng khai phá.',
              },
              {
                id: 'g9-van-c4-l2-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Sắp xếp đúng thứ tự $3$ yếu tố cơ bản khi ghi tài liệu tham khảo: Tên sách – Tác giả – Nhà xuất bản.',
                hintMd: 'Tác giả luôn đứng đầu tiên.',
                solutionMd: 'Thứ tự chuẩn: **Tên tác giả** → **Tên sách (in nghiêng)** → **Nhà xuất bản (và năm xuất bản)**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NÂNG BAND VĂN',
          title: 'Thuộc 3 nhận định ngắn gọn "vạn năng" dùng được cho mọi đề Văn',
          standardTime: '5 phút',
          proTime: '30 giây',
          standardMd: 'Nhớ nhầm nhận định dài dẫn đến trích sai chữ.',
          proMd: 'Thuộc lòng 3 câu siêu ngắn: (1) *"Văn học là nhân học"* (M. Gorki), (2) *"Thơ là tiếng nói đầu tiên, tiếng nói thứ nhất của tâm hồn"* (Nguyễn Đình Thi), (3) *"Văn chương gây cho ta những tình cảm ta không có..."* (Hoài Thanh).',
          traps: [
            'Gán nhầm câu nói của tác giả này sang tên tác giả khác (mất điểm kiến thức nghiêm trọng!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c4-l2-q1',
            questionMd: 'Hành vi nào sau đây là **đúng chuẩn mực** trung thực học thuật khi trích dẫn?',
            options: [
              'Đặt nguyên văn trong ngoặc kép và ghi rõ tên tác giả, tên tài liệu',
              'Chép nguyên đoạn từ mạng và thay đổi 1–2 từ đồng nghĩa',
              'Dùng số liệu nghiên cứu nhưng không cần ghi nguồn',
              'Tự bịa tên tác giả cho câu danh ngôn nghe hay hơn',
            ],
            correctIdx: 0,
            explainMd: 'Trích dẫn trung thực đòi hỏi ghi rõ nguồn tác giả/tài liệu và đặt nguyên văn trong ngoặc kép.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — BÀI 5 ====================
  {
    id: 'g9-van-c5',
    grade: 9,
    semester: 1,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 5,
    titleKntt: 'Bài 5: Đối diện với nỗi đau (Bi kịch · Câu rút gọn & Câu đặc biệt)',
    titleCtst: 'Bài 5: Khát vọng công lí — Đọc hiểu Bi kịch (CTST Tập 1)',
    ctstRef: 'Bài 5 · CTST Ngữ văn 9 Tập 1',
    lessons: [
      {
        id: 'g9-van-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Bi kịch (Rô-mê-ô và Giu-li-ét · Vũ Như Tô)',
        titleCtst: 'Đặc trưng Bi kịch: Xung đột, Nhân vật bi kịch & Lời thoại',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Bi kịch** là thể loại kịch phản ánh **xung đột không thể hòa giải** giữa khát vọng cao đẹp của con người với hoàn cảnh/thế lực thù địch hoặc mâu thuẫn nội tâm giằng xé, thường kết thúc bằng cái chết/sự hủy diệt nhưng **khẳng định vẻ đẹp tinh thần bất diệt**.',
          'Trong *Rô-mê-ô và Giu-li-ét* (W. Shakespeare): xung đột giữa **tình yêu trong sáng, tự do** với **mối thù truyền kiếp** giữa hai dòng họ Môn-ta-ghiu và Ca-piu-lét.',
          'Ngôn ngữ kịch gồm **lời đối thoại**, **lời độc thoại** (bộc lộ nội tâm trực tiếp) và **chỉ dẫn sân khấu** (chữ in nghiêng trong ngoặc đơn).',
        ],
        formulas: [
          {
            label: '3 yếu tố cốt lõi của Bi kịch',
            latex: '$\\text{Xung đột gay gắt} + \\text{Nhân vật lí tưởng cao đẹp} + \\text{Hiệu ứng thanh lọc tâm hồn}$',
            note: 'Bi kịch không gây tuyệt vọng mà nâng cao nhân phẩm con người',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c5-l1-d1',
            typeName: 'Dạng 1: Xác định xung đột kịch, lời thoại & chỉ dẫn sân khấu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc phần chữ in nghiêng trong ngoặc đơn để nắm bối cảnh, hành động, sắc thái cảm xúc (chỉ dẫn sân khấu).',
              'Xác định hai lực lượng/giá trị đối đầu nhau tạo nên căng thẳng kịch.',
            ],
            examplePromptMd: 'Xác định xung đột trung tâm trong cảnh vườn nhà Ca-piu-lét (*Rô-mê-ô và Giu-li-ét*).',
            exampleSolutionMd: 'Xung đột giữa **khát vọng tình yêu vượt lên thù hận** của đôi trẻ Rô-mê-ô – Giu-li-ét với **mối thù dòng tộc phong kiến** tàn khốc đe dọa tính mạng họ từng giây phút.',
            practiceItems: [
              {
                id: 'g9-van-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong kịch bản văn học, phần chữ in nghiêng đặt trong ngoặc đơn mô tả bối cảnh, cử chỉ, giọng điệu nhân vật gọi là gì?',
                hintMd: 'Gồm $4$ chữ, hướng dẫn diễn viên và đạo diễn dàn dựng.',
                expectedAnswer: 'chỉ dẫn sân khấu',
                solutionMd: 'Gọi là **chỉ dẫn sân khấu**.',
              },
              {
                id: 'g9-van-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu sự khác nhau cơ bản giữa **đối thoại** và **độc thoại** trong văn bản kịch.',
                hintMd: 'Xét số lượng người giao tiếp và tác dụng bộc lộ nội tâm.',
                solutionMd: '**Đối thoại** là lời trao đổi qua lại giữa hai hay nhiều nhân vật nhằm đẩy xung đột phát triển; **độc thoại** là lời nhân vật tự nói với chính mình để phơi bày trực tiếp tâm trạng, suy tư sâu kín.',
              },
            ],
          },
          {
            id: 'g9-van-c5-l1-d2',
            typeName: 'Dạng 2: Phân tích vẻ đẹp nhân vật bi kịch & Thông điệp nhân văn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ sự dũng cảm sẵn sàng đối mặt hiểm nguy vì lí tưởng/tình yêu chân chính của nhân vật.',
              'Khẳng định thông điệp vượt thời đại của vở bi kịch.',
            ],
            examplePromptMd: 'Lời thoại *"Chỉ có tên họ chàng là thù địch của em thôi... Bông hồng kia giá có gọi bằng tên khác thì hương thơm vẫn ngạt ngào"* thể hiện tư tưởng gì của Giu-li-ét?',
            exampleSolutionMd: 'Thể hiện tinh thần nhân văn thời Phục hưng: coi trọng **bản chất con người thực sự** hơn danh xưng dòng họ hay định kiến xã hội, dám bảo vệ tình yêu tự do vượt lên hận thù mù quáng.',
            practiceItems: [
              {
                id: 'g9-van-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Bi kịch của kiến trúc sư Vũ Như Tô (*Vĩnh biệt Cửu Trùng Đài* — Nguyễn Huy Tưởng) bắt nguồn từ mâu thuẫn nào?',
                hintMd: 'Mâu thuẫn giữa khát vọng nghệ thuật cao siêu với đời sống lầm than của nhân dân.',
                solutionMd: 'Mâu thuẫn giữa **khát vọng sáng tạo nghệ thuật vĩ đại** (*Cửu Trùng Đài*) với **lợi ích thiết thực và nỗi thống khổ của nhân dân** dưới triều vua bạo ngược Lê Tương Dực.',
              },
              {
                id: 'g9-van-c5-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao cái kết bi thương trong bi kịch lại tạo nên hiệu ứng "thanh lọc" tâm hồn người đọc/người xem?',
                hintMd: 'Khơi dậy lòng trắc ẩn, sự ngưỡng mộ cái đẹp và bài học thức tỉnh.',
                solutionMd: 'Cái chết của nhân vật bi kịch khơi gợi niềm thương xót và sự kính trọng trước vẻ đẹp nhân cách kiên trung, giúp người xem gột rửa sự ích kỉ, hận thù để sống nhân ái và cao thượng hơn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐỌC KỊCH NHANH',
          title: 'Đọc chỉ dẫn sân khấu trước để nắm ngay bối cảnh và cảm xúc',
          standardTime: '4 phút',
          proTime: '1 phút',
          standardMd: 'Bỏ qua các dòng in nghiêng trong ngoặc đơn khiến không hiểu nhân vật đang nói với ai hay nói một mình.',
          proMd: 'Đánh dấu ngay các cụm `(nói riêng)`, `(nhìn lên ban công)`, `(bàng hoàng)` — đó là manh mối vàng chỉ rõ lời độc thoại và cao trào xung đột!',
          traps: [
            'Đồng nhất bi kịch với "chuyện buồn thảm thông thường" (bi kịch đòi hỏi xung đột cao độ và nhân vật mang khát vọng lớn lao).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c5-l1-q1',
            questionMd: 'Tác giả của vở bi kịch nổi tiếng thế giới *Rô-mê-ô và Giu-li-ét* là ai?',
            options: ['William Shakespeare', 'Victor Hugo', 'Molière', 'Honoré de Balzac'],
            correctIdx: 0,
            explainMd: 'William Shakespeare (1564–1616) là đại văn hào, nhà soạn kịch vĩ đại người Anh thời Phục hưng.',
          },
        ],
      },
      {
        id: 'g9-van-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành tiếng Việt: Câu rút gọn và Câu đặc biệt',
        titleCtst: 'Phân biệt Câu rút gọn & Câu đặc biệt trong giao tiếp và văn học',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Câu rút gọn:** là câu bị lược bỏ một số thành phần (thường là chủ ngữ hoặc vị ngữ) để câu gọn hơn, tránh lặp từ — nhưng **CÓ THỂ khôi phục chính xác** thành phần bị lược nhờ ngữ cảnh!',
          '**Câu đặc biệt:** là câu **không cấu tạo theo mô hình Chủ ngữ – Vị ngữ** và **KHÔNG THỂ khôi phục** thành phần bị thiếu (VD: *"Gió."*, *"Ôi, đẹp quá!"*, *"Một đêm mùa đông."*).',
          'Tác dụng của câu đặc biệt: xác định thời gian/nơi chốn, liệt kê thông báo sự tồn tại, bộc lộ cảm xúc mạnh hoặc gọi – đáp.',
        ],
        formulas: [
          {
            label: 'Mẹo test phân biệt 3 giây',
            latex: '$\\text{Khôi phục được CN/VN từ câu trước?} \\begin{cases} \\text{Có} \\Rightarrow \\text{Câu rút gọn} \\\\ \\text{Không} \\Rightarrow \\text{Câu đặc biệt} \\end{cases}$',
            note: 'Phép thử chính xác 100% trong đề đọc hiểu!',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c5-l2-d1',
            typeName: 'Dạng 1: Phân biệt câu rút gọn và câu đặc biệt trong ngữ liệu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc liền câu đứng trước để thử khôi phục Chủ ngữ / Vị ngữ cho câu đang xét.',
              'Nếu khôi phục được tự nhiên → câu rút gọn; nếu không thể xác định CN–VN → câu đặc biệt.',
            ],
            examplePromptMd: 'Phân biệt kiểu câu in đậm trong $2$ trường hợp:\n(a) *– Cậu đi đâu đấy? – **Đi học.***\n(b) ***Đêm khuya.** Phố xá im lìm.*',
            exampleSolutionMd:
              '• (a) **"Đi học."** là **câu rút gọn** (rút gọn chủ ngữ *"Tớ"*, khôi phục được: *"Tớ đi học."*).\n• (b) **"Đêm khuya."** là **câu đặc biệt** (không theo mô hình C–V, dùng để xác định thời gian).',
            practiceItems: [
              {
                id: 'g9-van-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Câu *"Uống nước nhớ nguồn."* là câu rút gọn hay câu đặc biệt?',
                hintMd: 'Có thể khôi phục chủ ngữ chung *"Chúng ta / Mọi người"* không?',
                expectedAnswer: 'câu rút gọn',
                solutionMd: 'Là **câu rút gọn** (rút gọn chủ ngữ *"Chúng ta / Mọi người"* để lời khuyên mang tính khái quát cho tất cả mọi người).',
              },
              {
                id: 'g9-van-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Câu *"Mưa!"* đứng độc lập đầu đoạn văn có tác dụng gì và thuộc kiểu câu nào?',
                hintMd: 'Không có mô hình C–V, báo hiệu hiện tượng xuất hiện đột ngột.',
                solutionMd: 'Thuộc kiểu **câu đặc biệt**, có tác dụng thông báo sự xuất hiện bất ngờ của cơn mưa và tạo nhịp điệu dồn dập.',
              },
            ],
          },
          {
            id: 'g9-van-c5-l2-d2',
            typeName: 'Dạng 2: Phân tích giá trị tu từ của câu đặc biệt & câu rút gọn trong văn chương',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ câu đặc biệt/câu rút gọn trong trích đoạn.',
              'Nêu hiệu quả tạo nhịp văn ngắn – dồn dập, nhấn mạnh ấn tượng thị giác hoặc cảm xúc dâng trào.',
            ],
            examplePromptMd: 'Phân tích hiệu quả của chuỗi câu đặc biệt: *"Gió. Mưa. Chớp giật liên hồi."* ',
            exampleSolutionMd: 'Chuỗi câu đặc biệt ngắn gọn liên tiếp tạo nhịp điệu gấp gáp, dồn dập, tái hiện trực tiếp sức mạnh dữ dội của cơn bão đang ập đến.',
            practiceItems: [
              {
                id: 'g9-van-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi dùng câu rút gọn trong giao tiếp với người lớn tuổi (VD trả lời *"Không!"*), cần lưu ý điều gì để tránh bị coi là cộc lốc, thiếu lễ phép?',
                hintMd: 'Bổ sung từ hô gọi/tình thái lịch sự (*Dạ, thưa, ạ*).',
                solutionMd: 'Cần thêm từ ngữ lễ phép (như *"Dạ, thưa bác, không ạ!"*) hoặc trả lời đầy đủ chủ – vị để thể hiện sự tôn trọng.',
              },
              {
                id: 'g9-van-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $2$ câu mở đoạn tả buổi sáng trước cổng trường, trong đó câu thứ nhất là **câu đặc biệt** chỉ thời gian.',
                hintMd: 'VD: *"Sáu giờ sáng."* hoặc *"Một sáng đầu thu trong trẻo."*',
                solutionMd: '*Một sáng đầu thu trong trẻo.* Cổng trường rộn ràng tiếng cười nói của học sinh lớp 9 chuẩn bị bước vào tuần học mới.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TRÁNH BẪY TỤC NGỮ',
          title: 'Tục ngữ kiểu "Ăn quả nhớ kẻ trồng cây" LUÔN là câu rút gọn (không phải câu đặc biệt!)',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Thấy thiếu chủ ngữ lại xếp nhầm tục ngữ vào nhóm câu đặc biệt.',
          proMd: 'Nhớ quy tắc: Tục ngữ khuyên răn luôn ẩn chủ ngữ chung **"chúng ta / ai cũng phải"** → luôn là **câu rút gọn chủ ngữ**!',
          traps: [
            'Ghi nhầm câu đặc biệt là "câu thiếu chủ ngữ" (câu đặc biệt vốn không có cấu tạo C–V nên không gọi là "thiếu").',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c5-l2-q1',
            questionMd: 'Câu nào sau đây là **câu đặc biệt**?',
            options: [
              '*Trời ơi!*',
              '*Học ăn, học nói, học gói, học mở.*',
              '*– Cậu ăn cơm chưa? – Rồi.*',
              '*Gió thổi rất mạnh.*',
            ],
            correctIdx: 0,
            explainMd: '*"Trời ơi!"* không cấu tạo theo mô hình C–V, dùng để bộc lộ cảm xúc trực tiếp nên là câu đặc biệt.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 6 ====================
  {
    id: 'g9-van-c6',
    grade: 9,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 6,
    titleKntt: 'Bài 6: Giải mã những bí ẩn (Truyện trinh thám · Câu đơn & Câu ghép)',
    titleCtst: 'Bài 6: Hành trình khám phá — Truyện trinh thám (CTST Tập 2)',
    ctstRef: 'Bài 6 · CTST Ngữ văn 9 Tập 2',
    lessons: [
      {
        id: 'g9-van-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Truyện trinh thám (Ba chàng sinh viên — A. Conan Doyle)',
        titleCtst: 'Đặc trưng Truyện trinh thám: Vụ án, Manh mối & Suy luận logic',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Truyện trinh thám** xoay quanh quá trình điều tra một vụ án/bí ẩn bằng **quan sát tinh tường và suy luận logic** chặt chẽ của nhân vật thám tử (như Sherlock Holmes).',
          'Các yếu tố đặc trưng: **Không gian – thời gian hiện trường**, **dấu vết/manh mối vật chứng** (mẩu đất sét, vết rách bàn, phoi bút chì), **người bị tình nghi** và **màn phá án bất ngờ**.',
          'Ngôi kể thường là **ngôi thứ nhất của người bạn đồng hành** (bác sĩ Watson) để giữ nguyên sự hồi hộp, tò mò cho người đọc cho đến phút chót.',
        ],
        formulas: [
          {
            label: 'Mạch cốt truyện Trinh thám',
            latex: '$\\text{Bí ẩn/Vụ án} \\to \\text{Khám nghiệm manh mối} \\to \\text{Loại trừ nghi phạm} \\to \\text{Phá án logic}$',
            note: 'Mọi chi tiết nhỏ đều là "mắt xích" suy luận',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c6-l1-d1',
            typeName: 'Dạng 1: Phân tích chuỗi manh mối & Lập luận phá án của thám tử',
            level: 'THONG_HIEU',
            methodSteps: [
              'Liệt kê đầy đủ các vật chứng tại hiện trường (chú ý kích thước, vị trí, chất liệu).',
              'Nối từng vật chứng với kết luận suy diễn tương ứng của thám tử.',
            ],
            examplePromptMd: 'Trong *Ba chàng sinh viên*, vì sao Sherlock Holmes nhận ra kẻ chép trộm đề thi là vận động viên nhảy xa Gilchrist?',
            exampleSolutionMd:
              'Từ 3 manh mối khớp nhau tuyệt đối: (1) Mẩu đất sét đen dính mùn cưa đặc trưng của sân nhảy xa; (2) Vết rách trên bàn do đinh giày thể thao gây ra; (3) Chỉ người cao như Gilchrist mới nhìn thấy tập đề thi từ cửa sổ ngoài hành lang.',
            practiceItems: [
              {
                id: 'g9-van-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Vì sao Conan Doyle để bác sĩ Watson (người bạn đi cùng) kể chuyện thay vì để chính Sherlock Holmes kể ở ngôi thứ nhất?',
                hintMd: 'Nếu thám tử tự kể, mọi suy luận sẽ lộ sớm làm mất kịch tính.',
                solutionMd: 'Để bác sĩ Watson kể giúp **giữ bí mật mạch suy luận** của Holmes, tạo sự hồi hộp, tò mò tối đa cho độc giả và làm nổi bật tài trí phi thường của nhà thám tử ở màn phá án cuối cùng.',
              },
              {
                id: 'g9-van-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đọc kết thúc *Ba chàng sinh viên* (Gilchrist hối hận, xin rút thi và sửa sai), em rút ra giá trị nhân văn gì đằng sau một truyện trinh thám?',
                hintMd: 'Truyện không chỉ tìm thủ phạm mà còn thức tỉnh lương tri con người.',
                solutionMd: 'Truyện khẳng định sự trung thực và lòng tự trọng quan trọng hơn thành tích giả dối; đồng thời thể hiện sự bao dung, tạo cơ hội cho người biết ăn năn sửa lỗi làm lại cuộc đời.',
              },
            ],
          },
          {
            id: 'g9-van-c6-l1-d2',
            typeName: 'Dạng 2: Kĩ năng viết truyện kể sáng tạo yếu tố trinh thám / bí ẩn học đường',
            level: 'VAN_DUNG',
            methodSteps: [
              'Thiết kế $1$ bí ẩn gần gũi (VD mất chiếc cúp lớp, bức thư nặc danh), gài sẵn $2$–$3$ manh mối hợp lí.',
              'Dẫn dắt bất ngờ hợp logic rồi khép lại bằng thông điệp tích cực.',
            ],
            examplePromptMd: 'Đề xuất $2$ manh mối hợp lí cho truyện ngắn trinh thám học đường *"Ai đã để quên cuốn nhật kí trong thư viện?"*.',
            exampleSolutionMd: '1) Kẹp trang bằng vé xe buýt tuyến số 08 đi qua quận Thủ Đức.\n2) Góc trang có vết mực xanh tím của loại bút máy nét nhỏ cùng hình vẽ nháp sân bóng rổ.',
            practiceItems: [
              {
                id: 'g9-van-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Điểm khác nhau cốt lõi giữa yếu tố "bí ẩn" trong *Truyện trinh thám* và *Truyện truyền kì* là gì?',
                hintMd: 'Một bên giải thích bằng khoa học – logic thực tế; một bên bằng siêu nhiên.',
                solutionMd: 'Trong *truyện truyền kì*, bí ẩn thuộc về thế giới **siêu nhiên, kì ảo**; còn trong *truyện trinh thám*, mọi bí ẩn đều được giải mã hoàn toàn bằng **logic khoa học và bằng chứng hiện thực**.',
              },
              {
                id: 'g9-van-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $2$ câu mở đầu giàu kịch tính cho một truyện ngắn trinh thám học đường.',
                hintMd: 'Đặt ngay tình huống bất thường kèm thời gian cụ thể.',
                solutionMd: 'Bảy giờ sáng thứ Hai, cánh cửa phòng truyền thống mở toang dù tối qua thầy bảo vệ đã khóa hai lớp ổ khóa. Trên mặt bàn kính phủ bụi, chiếc cúp vô địch biến mất không dấu vết, chỉ còn lại một chiếc cúc áo màu bạc nằm sát khung cửa sổ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐỌC NHANH TRINH THÁM',
          title: 'Gạch chân 3 yếu tố: Vật chứng – Thời gian – Phản ứng nghi phạm',
          standardTime: '5 phút',
          proTime: '2 phút',
          standardMd: 'Đọc lướt như truyện tâm lí nên bỏ sót chi tiết nhỏ là mấu chốt phá án.',
          proMd: 'Khi đọc đề ngữ liệu trinh thám, khoanh tròn ngay mọi **đồ vật nhỏ bị dịch chuyển**, **mốc giờ** và **lời nói mâu thuẫn** — câu hỏi đọc hiểu luôn xoáy đúng vào đó!',
          traps: [
            'Chỉ kể lại cốt truyện phá án mà quên nhận xét nghệ thuật xây dựng tình huống gay cấn và cách tạo bất ngờ.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c6-l1-q1',
            questionMd: 'Yếu tố nào giữ vai trò quyết định để thám tử phá án trong truyện trinh thám cổ điển?',
            options: [
              'Quan sát tỉ mỉ các dấu vết vật chứng và suy luận logic',
              'Nhờ phép màu của các vị thần trong giấc mơ',
              'Dựa hoàn toàn vào sự trùng hợp ngẫu nhiên',
              'Hỏi ý kiến tất cả người đi đường',
            ],
            correctIdx: 0,
            explainMd: 'Đặc trưng cốt lõi của truyện trinh thám là quá trình điều tra dựa trên chứng cứ và tư duy logic sắc bén.',
          },
        ],
      },
      {
        id: 'g9-van-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Thực hành tiếng Việt: Câu đơn và Câu ghép',
        titleCtst: 'Cấu tạo & Quan hệ ý nghĩa giữa các vế trong Câu ghép',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Câu đơn:** chỉ có **1 cụm Chủ – Vị (C–V) nòng cốt** (dù có thể có thêm trạng ngữ dài hoặc nhiều từ đồng chức năng).',
          '**Câu ghép:** có từ **2 cụm C–V nòng cốt trở lên** không bao chứa nhau; nối nhau trực tiếp bằng dấu câu (phẩy, chấm phẩy, hai chấm) hoặc bằng **quan hệ từ / cặp quan hệ từ** (*vì... nên..., tuy... nhưng..., nếu... thì..., không những... mà còn...*).',
          'Phân biệt kĩ **câu ghép** với **câu đơn mở rộng thành phần** (cụm C–V nhỏ nằm lọt trong chủ ngữ/vị ngữ của cụm C–V lớn).',
        ],
        formulas: [
          {
            label: 'Sơ đồ phân biệt Câu đơn vs Câu ghép',
            latex: '$\\text{Câu đơn: } [C - V] \\quad | \\quad \\text{Câu ghép: } [C_1 - V_1] \\;\\text{(QHT / dấu)}\\; [C_2 - V_2]$',
            note: 'Hai cụm C–V trong câu ghép độc lập, KHÔNG bao chứa nhau',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c6-l2-d1',
            typeName: 'Dạng 1: Phân tích cấu tạo C–V để phân biệt câu đơn và câu ghép',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tách trạng ngữ (nếu có) trước, sau đó gạch chéo `/` phân tách Chủ ngữ – Vị ngữ.',
              'Đếm số cụm C–V độc lập ngang hàng nhau: 1 cụm → câu đơn; $\\ge 2$ cụm → câu ghép.',
            ],
            examplePromptMd: 'Xác định câu đơn hay câu ghép:\n(a) *Vì trời mưa to nên đường phố ngập sâu.*\n(b) *Vì trời mưa to, tôi đi học muộn.*',
            exampleSolutionMd:
              '• (a) **Câu ghép** (quan hệ nguyên nhân – kết quả): $C_1$: *trời* / $V_1$: *mưa to*; $C_2$: *đường phố* / $V_2$: *ngập sâu*.\n• (b) **Câu ghép** (dùng cặp QHT ẩn *nên*): $C_1$: *trời* / $V_1$: *mưa to*; $C_2$: *tôi* / $V_2$: *đi học muộn*.',
            practiceItems: [
              {
                id: 'g9-van-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Câu *"Lan hát rất hay và múa rất dẻo."* là câu đơn hay câu ghép?',
                hintMd: 'Kiểm tra xem có mấy chủ ngữ: chỉ có 1 chủ ngữ *"Lan"* với 2 vị ngữ đồng chức năng.',
                expectedAnswer: 'câu đơn',
                solutionMd: 'Là **câu đơn** (có $1$ chủ ngữ *"Lan"* làm chung cho hai vị ngữ nối với nhau bằng *"và"*).',
              },
              {
                id: 'g9-van-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Xác định quan hệ ý nghĩa giữa hai vế trong câu ghép: *"Tuy kỳ thi vào lớp 10 rất áp lực nhưng chúng em vẫn giữ vững tinh thần lạc quan."*',
                hintMd: 'Nhìn cặp quan hệ từ *"Tuy... nhưng..."*.',
                expectedAnswer: 'tương phản',
                solutionMd: 'Quan hệ **tương phản** (nhượng bộ – đối lập), đánh dấu bằng cặp quan hệ từ *"Tuy... nhưng..."*.',
              },
            ],
          },
          {
            id: 'g9-van-c6-l2-d2',
            typeName: 'Dạng 2: Chuyển đổi câu đơn ↔ câu ghép & Viết câu ghép sắc sảo cho bài văn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gộp 2 câu đơn cùng chủ đề bằng cặp quan hệ từ phù hợp (tăng tiến, nhân quả, tương phản) để câu văn chặt chẽ hơn.',
              'Tránh lỗi viết câu ghép thiếu vế (VD có *"Tuy..."* nhưng quên vế *"nhưng..."*).',
            ],
            examplePromptMd: 'Gộp hai câu đơn sau thành $1$ câu ghép quan hệ tăng tiến: *Đọc sách mở rộng tri thức. Đọc sách bồi dưỡng tâm hồn con người.*',
            exampleSolutionMd: 'Đọc sách **không những** mở rộng kho tàng tri thức **mà** nó **còn** bồi dưỡng sâu sắc tâm hồn con người.',
            practiceItems: [
              {
                id: 'g9-van-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Sửa câu sai ngữ pháp sau thành câu ghép hoàn chỉnh: *"Mặc dù bạn Minh học rất chăm chỉ."* ',
                hintMd: 'Thiếu vế kết quả tương phản đi kèm *"Mặc dù..."*.',
                solutionMd: 'Sửa: *"Mặc dù bạn Minh học rất chăm chỉ **nhưng bạn ấy vẫn không ngừng khiêm tốn học hỏi bạn bè**."*',
              },
              {
                id: 'g9-van-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Câu *"Việc Nam đạt giải Nhất khiến cả lớp vui mừng."* là câu đơn hay câu ghép? Giải thích ngắn.',
                hintMd: 'Cụm C–V *"Nam đạt giải Nhất"* nằm trong cụm danh từ làm Chủ ngữ cho vị ngữ *"khiến cả lớp vui mừng"*.',
                solutionMd: 'Là **câu đơn** (mở rộng thành phần chủ ngữ bằng cụm C–V *"Nam đạt giải Nhất"*), vì chỉ có $1$ kết cấu C–V nòng cốt bao trùm cả câu.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY CÂU ĐƠN 2 VỊ NGỮ',
          title: 'Đừng thấy chữ "và" mà vội kết luận là Câu ghép!',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Thấy câu dài có chữ *"và"* liền ghi là câu ghép → mất điểm oan.',
          proMd: 'Kiểm tra ngay phía sau chữ *"và"* có **chủ ngữ riêng** không: *"Lan học Toán và vẽ tranh"* (1 chủ ngữ → **Câu đơn**); *"Lan học Toán và Minh vẽ tranh"* (2 chủ ngữ → **Câu ghép**)!',
          traps: [
            'Gọi nhầm câu ghép đẳng lập (nối bằng dấu phẩy) là câu đơn.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c6-l2-q1',
            questionMd: 'Câu nào sau đây là **câu ghép**?',
            options: [
              '*Trời vừa hửng nắng, lũ trẻ đã ùa ra sân chơi.*',
              '*Mùa xuân, hoa đào và hoa mai đua nhau khoe sắc.*',
              '*Bạn ấy vừa học giỏi vừa chơi thể thao rất cừ.*',
              '*Trên bầu trời xanh thẳm, những đám mây trắng trôi lững lờ.*',
            ],
            correctIdx: 0,
            explainMd: 'Phương án A có 2 cụm C–V độc lập: *Trời / vừa hửng nắng* và *lũ trẻ / đã ùa ra sân chơi*.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 7 (TRỌNG ĐIỂM ĐOẠN 200 CHỮ TS10) ====================
  {
    id: 'g9-van-c7',
    grade: 9,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 7,
    titleKntt: 'Bài 7: Hồn thơ muôn thuở (Thơ 8 chữ · Đoạn văn 200 chữ Phần 1 TS10 TP.HCM)',
    titleCtst: 'Bài 7: Thơ tám chữ & Viết đoạn văn phân tích thơ/truyện (CTST Tập 2)',
    ctstRef: 'Bài 7 · CTST Ngữ văn 9 Tập 2',
    lessons: [
      {
        id: 'g9-van-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Thơ tám chữ & Thơ tự do hiện đại',
        titleCtst: 'Bố cục, Mạch cảm xúc & Hình ảnh biểu tượng trong Thơ hiện đại',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Thơ tám chữ** (nở rộ từ phong trào Thơ mới 1932–1945 như *Quê hương* — Tế Hanh, *Nhớ rừng* — Thế Lữ): mỗi dòng 8 tiếng, ngắt nhịp linh hoạt (3/2/3, 3/5, 4/4), gieo vần chân liền hoặc vần chéo, diễn tả phóng khoáng cảm xúc hiện đại.',
          'Khi đọc hiểu bài thơ ngoài SGK trong đề TP.HCM: nắm vững **4 trục**: (1) Thể thơ & vần nhịp → (2) Nhân vật trữ tình & mạch cảm xúc → (3) Hình ảnh trung tâm + BPTT → (4) Thông điệp/chủ đề.',
        ],
        formulas: [
          {
            label: '4 trục Đọc hiểu Thơ ngoài SGK',
            latex: '$\\text{Thể thơ} \\to \\text{Mạch cảm xúc} \\to \\text{Hình ảnh + BPTT} \\to \\text{Thông điệp}$',
            note: 'Chủ đề thơ luôn gắn với cảm xúc cốt lõi + thái độ của nhà thơ',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c7-l1-d1',
            typeName: 'Dạng 1: Xác định thể thơ, vần nhịp & Mạch cảm xúc bài thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số chữ mỗi dòng của 2 khổ đầu: đều 8 chữ → thơ tám chữ; số chữ thay đổi tự do → thơ tự do.',
              'Tóm lược sự vận động tâm trạng từ khổ đầu đến khổ cuối thành một mạch thống nhất.',
            ],
            examplePromptMd: 'Xác định thể thơ và hình ảnh trung tâm trong khổ thơ *Quê hương* (Tế Hanh): *"Chiếc thuyền nhẹ hăng như con tuấn mã / Phăng mái chèo mạnh mẽ vượt trường giang / Cánh buồm giương to như mảnh hồn làng / Rướn thân trắng bao la thâu góp gió..."*',
            exampleSolutionMd:
              '• **Thể thơ:** Tám chữ (mỗi dòng $8$ tiếng).\n• **Hình ảnh trung tâm:** Con thuyền và cánh buồm ra khơi (so sánh với *"con tuấn mã"* và *"mảnh hồn làng"*), biểu tượng cho sức sống mãnh liệt và tâm hồn người dân chài.',
            practiceItems: [
              {
                id: 'g9-van-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phân tích ngắn tác dụng phép so sánh *"Cánh buồm giương to như mảnh hồn làng"* (Tế Hanh).',
                hintMd: 'So sánh vật cụ thể (*cánh buồm*) với khái niệm trừu tượng thiêng liêng (*mảnh hồn làng*).',
                solutionMd: 'Biến hình ảnh cánh buồm quen thuộc thành biểu tượng thiêng liêng mang hơi thở, niềm tin và khát vọng của cả làng chài; thể hiện tình yêu quê hương thiết tha của nhà thơ.',
              },
              {
                id: 'g9-van-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chỉ ra tác dụng của các động từ mạnh *"hăng, phăng, vượt, rướn"* trong $4$ câu thơ trên.',
                hintMd: 'Gợi khí thế lao động khỏe khoắn, làm chủ thiên nhiên.',
                solutionMd: 'Chuỗi động từ mạnh liên tiếp tạo nhịp điệu khỏe khoắn, dứt khoát, khắc họa khí thế hăng say ra khơi và tư thế làm chủ biển cả của ngư dân.',
              },
            ],
          },
          {
            id: 'g9-van-c7-l1-d2',
            typeName: 'Dạng 2: Trả lời câu hỏi đọc hiểu vận dụng (Thông điệp / Liên hệ cá nhân)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu rõ $1$ thông điệp ý nghĩa nhất từ văn bản thơ bằng câu khẳng định ngắn gọn.',
              'Lí giải bằng $2$ lí do thực tế gắn với bản thân hoặc thế hệ trẻ.',
            ],
            examplePromptMd: 'Từ bài thơ viết về tình yêu quê hương, hãy nêu $1$ thông điệp có ý nghĩa nhất đối với em và giải thích ngắn gọn ($3$–$4$ dòng).',
            exampleSolutionMd: 'Thông điệp ý nghĩa nhất là **hãy luôn trân trọng và hướng về nguồn cội**. Quê hương không chỉ là nơi nuôi dưỡng tuổi thơ mà còn là điểm tựa tinh thần vững chắc giúp ta không lạc lối giữa những biến động cuộc đời, thôi thúc mỗi người trẻ nỗ lực học tập để dựng xây đất nước.',
            practiceItems: [
              {
                id: 'g9-van-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao khi đọc một bài thơ tự do, người đọc cần đặc biệt chú ý đến **cách xuống dòng và dấu câu**?',
                hintMd: 'Thơ tự do không ràng buộc số chữ nên xuống dòng chính là nhịp điệu cảm xúc.',
                solutionMd: 'Trong thơ tự do, việc ngắt dòng ngắn/dài và dấu câu (dấu chấm lửng, dấu chấm than) tạo nên nhịp điệu riêng, nhấn mạnh từ khóa cảm xúc và khoảng lặng suy tư của tác giả.',
              },
              {
                id: 'g9-van-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trình bày điểm gặp gỡ giữa hình ảnh *"mùi nồng mặn"* trong *Quê hương* và kí ức tuổi thơ trong thơ hiện đại ($2$–$3$ câu).',
                hintMd: 'Kí ức quê hương thường kết tinh qua giác quan (mùi hương, âm thanh, màu sắc) chứ không trừu tượng.',
                solutionMd: 'Tình yêu quê hương trong thơ hiện đại không phải khẩu hiệu trừu tượng mà kết tinh sống động qua kí ức giác quan chân thực như *"mùi nồng mặn"* của biển cả. Chính những hương vị bình dị ấy neo đậu bền chặt nhất trong tâm hồn người đi xa.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHỐT THỂ THƠ',
          title: 'Kiểm tra nhanh Thơ 8 chữ vs Thơ tự do trong 5 giây',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Thấy một vài dòng 8 chữ liền ghi thơ 8 chữ, bỏ quên dòng có 6 hoặc 10 chữ.',
          proMd: 'Đếm số chữ của ít nhất **4–6 dòng liên tiếp**: tất cả đều bằng 8 → **Thơ 8 chữ**; chỉ cần có dòng 5, 7, 9, 10 xen kẽ không theo luật lục bát/song thất → **Thơ tự do**!',
          traps: [
            'Gọi tên thể thơ là "Thơ mới" thay vì "Thơ tám chữ" / "Thơ tự do" (Thơ mới là phong trào văn học, không phải tên thể thơ!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c7-l1-q1',
            questionMd: 'Tên gọi nào sau đây **KHÔNG PHẢI** là tên một thể thơ?',
            options: ['Thơ mới', 'Thơ tám chữ', 'Thơ tự do', 'Song thất lục bát'],
            correctIdx: 0,
            explainMd: '*Thơ mới* là tên gọi một phong trào thơ ca (1932–1945), không phải tên thể thơ.',
          },
        ],
      },
      {
        id: 'g9-van-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Kĩ năng viết Đoạn văn 200 chữ phân tích thơ / truyện (Trọng điểm Phần 1 TS10 TP.HCM)',
        titleCtst: 'Viết đoạn văn 200 chữ cảm nhận khổ thơ / chi tiết truyện chuẩn barem TP.HCM',
        estimatedMinutes: 6,
        summaryBullets: [
          'Trong đề TS10 TP.HCM (GDPT 2018), câu viết đoạn văn nghị luận văn học (~**200 chữ**, chiếm **2,0 điểm**) yêu cầu phân tích một khổ thơ, hình ảnh hoặc đặc sắc nhân vật ngay từ ngữ liệu đọc hiểu.',
          '**Hình thức đoạn văn bắt buộc:** chỉ viết **1 đoạn duy nhất** (lùi đầu dòng 1 lần, **TUYỆT ĐỐI không xuống dòng giữa chừng**), độ dài chuẩn $18$–$24$ dòng giấy thi (~$180$–$250$ chữ).',
          'Cấu trúc **4 bước ăn trọn 2,0 điểm**: (1) Câu mở đoạn nêu tác phẩm, tác giả, vấn đề → (2) Phân tích 2–3 tín hiệu nghệ thuật + nội dung (trích từ khóa trong ngoặc kép) → (3) Đánh giá tài năng & thông điệp → (4) Câu kết đoạn lắng đọng.',
        ],
        formulas: [
          {
            label: 'Công thức Đoạn văn 200 chữ (2,0đ TS10)',
            latex: '$\\text{Mở (1–2 câu)} + \\text{Phân tích 2–3 cụm từ/BPTT (8–10 câu)} + \\text{Đánh giá & Kết (2 câu)}$',
            note: '1 đoạn liền mạch, không xuống dòng; viết trong 20–25 phút',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c7-l2-d1',
            typeName: 'Dạng 1: Viết đoạn 200 chữ phân tích một khổ thơ / hình ảnh thơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Trích dẫn khéo léo các từ ngữ đắt giá trong ngoặc kép (không chép lại nguyên khổ thơ tốn dòng).',
              'Mổ xẻ ít nhất $2$ yếu tố nghệ thuật (BPTT, từ láy, nhịp điệu, hình ảnh) gắn chặt với cảm xúc chủ đạo.',
            ],
            examplePromptMd: 'Lập khung dàn ý cho đoạn văn $200$ chữ phân tích vẻ đẹp hình ảnh *"cánh buồm"* và *"con thuyền"* trong khổ thơ ra khơi (*Quê hương* — Tế Hanh).',
            exampleSolutionMd:
              '• **Mở đoạn:** Giới thiệu Tế Hanh, bài thơ *Quê hương* và vẻ đẹp hào hùng, lãng mạn của hình ảnh con thuyền – cánh buồm ra khơi.\n• **Thân đoạn:** (1) So sánh con thuyền như *"con tuấn mã"* + động từ mạnh *"phăng, vượt"* → khí thế lao động khỏe khoắn; (2) So sánh cánh buồm như *"mảnh hồn làng"* + *"rướn thân trắng"* → biểu tượng thiêng liêng của tâm hồn quê hương; (3) Thể thơ 8 chữ, nhịp điệu dồn dập giàu sức sống.\n• **Kết đoạn:** Khẳng định tài năng quan sát tinh tế và tình yêu quê hương máu thịt của nhà thơ.',
            practiceItems: [
              {
                id: 'g9-van-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Viết câu **mở đoạn** ($1$–$2$ câu) cho yêu cầu: *Viết đoạn văn khoảng 200 chữ phân tích tình cảm gia đình trong khổ thơ cuối của văn bản vừa đọc (giả sử tác giả Nguyễn Khoa Điềm)*.',
                hintMd: 'Gồm đủ: tên tác giả + ngữ liệu + vấn đề nghị luận (tình cảm gia đình sâu nặng).',
                solutionMd: 'Khổ thơ cuối trong trích đoạn của nhà thơ Nguyễn Khoa Điềm đã để lại dư âm sâu lắng khi khắc họa tình cảm gia đình thiêng liêng, ấm áp qua những hình ảnh bình dị mà giàu sức gợi.',
              },
              {
                id: 'g9-van-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi đề yêu cầu viết **"một đoạn văn khoảng 200 chữ"**, nếu học sinh tách thành 3 đoạn (Mở – Thân – Kết) thì sẽ bị trừ điểm ở tiêu chí nào?',
                hintMd: 'Xét tiêu chí hình thức đoạn văn trong barem chấm thi.',
                solutionMd: 'Bị trừ điểm **yêu cầu hình thức đoạn văn** (từ $0{,}25$–$0{,}5$đ) vì đoạn văn bắt buộc bắt đầu bằng chữ viết hoa lùi đầu dòng và chỉ kết thúc bằng một dấu chấm xuống dòng duy nhất.',
              },
            ],
          },
          {
            id: 'g9-van-c7-l2-d2',
            typeName: 'Dạng 2: Viết đoạn 200 chữ phân tích một chi tiết / vẻ đẹp nhân vật truyện ngắn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu ngắn gọn hoàn cảnh xuất hiện chi tiết/nhân vật (tối đa 1–2 câu, không tóm tắt cả truyện).',
              'Phân tích hành động, lời nói, diễn biến tâm lí + nghệ thuật xây dựng tình huống truyện rồi chốt giá trị nhân văn.',
            ],
            examplePromptMd: 'Chỉ ra $3$ ý cần có khi viết đoạn $200$ chữ phân tích vẻ đẹp nhân vật người cha trong một truyện ngắn gia đình.',
            exampleSolutionMd: '1) Tình yêu thương con thầm lặng thể hiện qua hành động/cử chỉ cụ thể.\n2) Sự hi sinh, bao dung được làm nổi bật qua tình huống truyện và ngôn ngữ đối thoại giản dị.\n3) Thông điệp thức tỉnh mỗi người con biết trân quý gia đình khi còn kịp.',
            practiceItems: [
              {
                id: 'g9-van-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $2$ lỗi phổ biến nhất khiến học sinh chỉ đạt $1{,}0/2{,}0$đ ở câu viết đoạn văn $200$ chữ NLVH.',
                hintMd: 'Lỗi kể lại/diễn xuôi và lỗi quên nghệ thuật.',
                solutionMd: '1) **Diễn xuôi thơ hoặc tóm tắt lại cốt truyện** thay vì phân tích.\n2) **Bỏ quên yếu tố nghệ thuật** (BPTT, chi tiết, ngôn từ, điểm nhìn) hoặc viết lan man quá dài ($400$–$500$ chữ) làm hết giờ cho bài NLXH 4 điểm.',
              },
              {
                id: 'g9-van-c7-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $2$ câu **kết đoạn** nâng band điểm sáng tạo cho đoạn văn phân tích một bài thơ về lòng biết ơn.',
                hintMd: 'Gắn giá trị bài thơ với sự rung động của tâm hồn người đọc hôm nay.',
                solutionMd: 'Khép lại trang thơ, âm vang của những vần chữ mộc mạc vẫn ngân dài như một lời nhắc nhở dịu dàng về lòng biết ơn. Bởi văn chương chân chính luôn bắt đầu từ những rung động nhỏ bé nhất để nuôi lớn nhân cách con người.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC 20 DÒNG',
          title: 'Canh chuẩn 200 chữ = 20 dòng giấy thi trong đúng 20 phút',
          standardTime: '35 phút',
          proTime: '20 phút',
          standardMd: 'Sa đà viết đoạn 200 chữ lên tới 2 trang giấy làm thiếu thời gian viết bài NLXH 4,0 điểm.',
          proMd: 'Trung bình $1$ dòng giấy thi có ~$10$ chữ → $200$ chữ tương đương **$18$–$24$ dòng** (khoảng $2/3$ trang giấy). Viết cô đọng, sắc bén, xong đúng mốc $20$ phút chuyển ngay sang bài NLXH!',
          traps: [
            'Xuống dòng tách đoạn giữa chừng (vi phạm hình thức đoạn văn!).',
            'Chép nguyên xi khổ thơ dài 8 dòng vào đoạn văn làm mất dung lượng phân tích.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c7-l2-q1',
            questionMd: 'Độ dài hợp lí nhất trên giấy thi (khoảng 10 chữ/dòng) cho một đoạn văn nghị luận khoảng $200$ chữ là:',
            options: ['Khoảng $18$–$25$ dòng (viết liền $1$ đoạn)', 'Khoảng $5$ dòng ngắn gọn', 'Khoảng $2$ trang giấy chia $4$ đoạn', 'Gạch $5$ đầu dòng ý chính'],
            correctIdx: 0,
            explainMd: 'Khoảng $200$ chữ dao động chuẩn trong mức $180$–$250$ chữ ($\\approx 18$–$25$ dòng) và bắt buộc viết liền một đoạn duy nhất.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 8 (TRỌNG ĐIỂM NLXH P-A-S-R 4đ TS10 TP.HCM) ====================
  {
    id: 'g9-van-c8',
    grade: 9,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 8,
    titleKntt: 'Bài 8: Tiếp bước cha anh (Nghị luận xã hội — Khung P-A-S-R 4đ TS10 TP.HCM)',
    titleCtst: 'Bài 8: Bài văn nghị luận về một vấn đề cần giải quyết (CTST Tập 2)',
    ctstRef: 'Bài 8 · CTST Ngữ văn 9 Tập 2',
    lessons: [
      {
        id: 'les-van-nlxh-pasr',
        lessonNumber: 1,
        titleKntt: 'Nghị luận xã hội về một vấn đề cần giải quyết — Khung P-A-S-R & Phản đề 9.0+ TP.HCM',
        titleCtst: 'Viết bài văn NLXH (4,0đ TS10 TP.HCM): Giải quyết vấn đề thực tiễn của tuổi trẻ',
        estimatedMinutes: 7,
        summaryBullets: [
          'Đây là phần chiếm trọng số lớn nhất (**4,0/10 điểm**) trong đề thi Tuyển sinh 10 TP.HCM: viết bài văn nghị luận (~$500$–$600$ chữ) về một vấn đề xã hội gần gũi với học sinh (AI & học tập, áp lực đồng trang lứa, rác thải nhựa, lối sống xanh, sống ảo, tinh thần tiếp bước cha anh...).',
          'Áp dụng chiến thuật **P–A–S–R chuẩn Sở GD-ĐT TP.HCM**: **P**roblem (Giải thích & Thực trạng) → **A**nalysis (Nguyên nhân – Hậu quả/Ý nghĩa + **Phản đề / Đối thoại quan điểm trái chiều**) → **S**olutions (Giải pháp 3 tầng khả thi: Cá nhân – Gia đình/Nhà trường – Xã hội) → **R**eflection (Bài học nhận thức & Hành động của chính mình).',
          'Bí quyết bật lên **Band 8.5–9.0+**: có **dẫn chứng thời sự tươi mới (2024–2026)**, **đoạn phản đề sắc sảo** (nhìn đa chiều tránh cực đoan) và **giải pháp cụ thể, làm được ngay** chứ không hô khẩu hiệu chung chung!',
        ],
        formulas: [
          {
            label: 'Khung P–A–S–R ăn trọn 4,0đ TS10',
            latex: '$\\mathbf{P}\\text{ (Đặt vấn đề)} \\to \\mathbf{A}\\text{ (Phân tích + Phản đề)} \\to \\mathbf{S}\\text{ (Giải pháp 3 tầng)} \\to \\mathbf{R}\\text{ (Liên hệ bản thân)}$',
            note: 'Dành 55–60 phút; độ dài chuẩn 1,5 – 2 trang giấy thi',
          },
          {
            label: 'Công thức Phản đề bật Band 9.0',
            latex: '$\\text{"Tuy nhiên, cần phân biệt rạch ròi giữa [tích cực] và [cực đoan]..."} $',
            note: 'Thể hiện tư duy phản biện sắc bén — tiêu chí sáng tạo của Sở TP.HCM',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c8-l1-d1',
            typeName: 'Dạng 1 (P & A): Mở bài trực diện, Giải thích – Thực trạng – Nguyên nhân – Ý nghĩa/Hậu quả',
            level: 'THONG_HIEU',
            methodSteps: [
              'Mở bài đi từ tình huống thực tiễn/số liệu thời sự/câu hỏi gợi suy ngẫm (3–4 câu) dẫn thẳng vào vấn đề.',
              'Giải thích ngắn gọn từ khóa (2–3 câu), nêu thực trạng xác thực rồi tách rõ nguyên nhân chủ quan (bản thân) và khách quan (môi trường, mạng xã hội).',
            ],
            examplePromptMd: 'Lập ý phần **P (Giải thích – Thực trạng)** và **A (Nguyên nhân – Hậu quả)** cho đề bài: *"Giải quyết tình trạng học sinh lạm dụng trí tuệ nhân tạo (AI) để làm bài hộ"*.',
            exampleSolutionMd:
              '• **P (Giải thích & Thực trạng):** Lạm dụng AI là việc sao chép trọn vẹn bài giải của ChatGPT/AI mà không tự tư duy. Thực tế hiện nay, nhiều học sinh dùng AI viết hộ bài văn, giải bài tập về nhà chỉ trong vài giây.\n• **A (Nguyên nhân & Hậu quả):** Nguyên nhân từ tâm lí lười suy nghĩ, áp lực điểm số và sự tiện lợi quá mức của công nghệ. Hậu quả: bào mòn tư duy độc lập, hình thành thói quen gian dối học thuật và thụ động khi bước vào phòng thi thực tế.',
            practiceItems: [
              {
                id: 'g9-van-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Viết một **mở bài** ($3$–$4$ câu) ấn tượng cho đề NLXH: *Bàn về cách vượt qua áp lực đồng trang lứa (peer pressure) ở tuổi học sinh*.',
                hintMd: 'Dẫn từ hình ảnh mạng xã hội tràn ngập thành tích bạn bè, rồi đặt thẳng vấn đề cần giải quyết.',
                solutionMd: 'Mỗi lần lướt mạng xã hội và thấy bạn bè khoe bảng điểm xuất sắc hay giải thưởng lớn, không ít học sinh lớp 9 lại chạnh lòng lo âu về bản thân. Hiện tượng ấy gọi là áp lực đồng trang lứa — một thách thức tâm lí phổ biến của thế hệ Gen Z. Nhận diện đúng bản chất và tìm cách chuyển hóa áp lực này thành động lực phát triển là bài toán cần thiết với mỗi người trẻ hôm nay.',
              },
              {
                id: 'g9-van-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chọn $1$ dẫn chứng thực tế tiêu biểu (người thật – việc thật, gọn trong $2$ câu) để chứng minh tinh thần sống xanh / bảo vệ môi trường của giới trẻ Việt Nam.',
                hintMd: 'VD: Cộng đồng *Sài Gòn Xanh* dọn kênh rạch TP.HCM hoặc phong trào đổi rác tái chế lấy cây xanh.',
                solutionMd: 'Nhóm bạn trẻ *Sài Gòn Xanh* tại TP.HCM đã không ngại lội xuống những dòng kênh đen đặc rác thải để vớt hàng trăm tấn rác, trả lại dòng chảy trong lành cho thành phố. Hành động bền bỉ ấy đã lan tỏa mạnh mẽ cảm hứng sống xanh đến hàng nghìn học sinh, sinh viên trên cả nước.',
              },
            ],
          },
          {
            id: 'g9-van-c8-l1-d2',
            typeName: 'Dạng 2 (S & R): Đề xuất Giải pháp 3 tầng khả thi & Liên hệ bản thân sâu sắc',
            level: 'VAN_DUNG',
            methodSteps: [
              'Viết giải pháp theo cấu trúc **Ai làm? → Làm cụ thể việc gì? → Kết quả mang lại?** (tránh khẩu hiệu chung chung "cần nâng cao ý thức").',
              'Phần **R** nêu $1$–$2$ hành động thật em bắt đầu ngay hôm nay trong học tập/đời sống.',
            ],
            examplePromptMd: 'Viết $2$ giải pháp cụ thể, khả thi cho vấn đề *"học sinh lạm dụng AI"*.',
            exampleSolutionMd:
              '• **Về phía học sinh (trọng tâm):** Áp dụng nguyên tắc **"Tự làm trước – Hỏi AI sau"**: chỉ dùng AI để kiểm tra lỗi sai, gợi ý dàn ý hoặc giải thích khái niệm khó sau khi đã tự nháp bài.\n• **Về phía nhà trường & gia đình:** Thiết kế các bài tập gắn với trải nghiệm thực tế cá nhân, thuyết trình vấn đáp để đánh giá đúng năng lực thật thay vì chỉ chấm bài viết về nhà.',
            practiceItems: [
              {
                id: 'g9-van-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Biến câu giải pháp chung chung *"Học sinh cần nâng cao ý thức bảo vệ môi trường"* thành $1$ giải pháp cụ thể, đo lường được.',
                hintMd: 'Gắn với hành động hằng ngày ở trường học (bình nước cá nhân, phân loại rác, tắt điện quạt).',
                solutionMd: 'Mỗi học sinh có thể bắt đầu ngay từ những thói quen nhỏ: mang bình nước cá nhân thay vì mua chai nhựa dùng một lần ở căn tin, phân loại rác đúng thùng quy định và tắt toàn bộ đèn, quạt lớp học trước khi ra về.',
              },
              {
                id: 'g9-van-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Viết $3$ câu **Liên hệ bản thân (R)** cho đề bài về *bản lĩnh vượt qua thất bại của tuổi trẻ*.',
                hintMd: 'Chân thành kể lại cách bản thân đối diện một điểm kém/thất bại và bước tiếp.',
                solutionMd: 'Là một học sinh lớp 9 đang đứng trước ngưỡng cửa kì thi Tuyển sinh 10, em hiểu rằng những bài kiểm tra chưa như ý không phải dấu chấm hết mà là tấm gương chỉ ra lỗ hổng kiến thức. Em chọn cách bình tĩnh rà soát từng lỗi sai, lập lại kế hoạch ôn tập và kiên trì tiến bộ $1\\%$ mỗi ngày.',
              },
            ],
          },
          {
            id: 'g9-van-c8-l1-d3',
            typeName: 'Dạng 3 (Bật Band 9.0+): Viết đoạn Phản đề / Đối thoại quan điểm trái chiều sắc sảo',
            level: 'NANG_CAO',
            methodSteps: [
              'Đặt ra $1$ ý kiến trái chiều hoặc góc nhìn cực đoan thường gặp (*"Có ý kiến cho rằng..."*).',
              'Dùng lập luận sắc bén để phản biện và cân bằng hai mặt của vấn đề.',
            ],
            examplePromptMd: 'Viết $1$ đoạn phản đề ($3$–$4$ câu) cho đề bài *"Lạm dụng AI trong học tập"*.',
            exampleSolutionMd:
              'Tuy nhiên, phê phán việc lạm dụng AI không có nghĩa là bài trừ hay cấm đoán công nghệ trong trường học. Trong kỉ nguyên số, AI là công cụ hỗ trợ đắc lực giúp cá nhân hóa việc học nếu con người giữ vai trò làm chủ. Ranh giới giữa "công cụ thông minh" và "cái nạng tư duy" nằm ở chính bản lĩnh trung thực và mục đích sử dụng của người học.',
            practiceItems: [
              {
                id: 'g9-van-c8-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Viết $2$–$3$ câu phản đề cho chủ đề: *"Khiêm tốn là đức tính quý báu"*.',
                hintMd: 'Phân biệt giữa **khiêm tốn** và **tự ti, rụt rè, che giấu năng lực**.',
                solutionMd: 'Tuy nhiên, cần phân biệt rạch ròi giữa sự khiêm tốn đúng mực với tâm lí tự ti, thu mình. Khiêm tốn là hiểu rõ giới hạn để không ngừng học hỏi, chứ không phải chối bỏ năng lực hay đánh mất cơ hội tỏa sáng khi tập thể cần ta lên tiếng.',
              },
              {
                id: 'g9-van-c8-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $2$–$3$ câu đối thoại với ý kiến trái chiều: *"Nhiều người cho rằng áp lực đồng trang lứa là hoàn toàn có hại nên cần tránh xa những người bạn giỏi hơn mình."*',
                hintMd: 'Bác bỏ phần tiêu cực (tránh xa người giỏi) và khẳng định mặt tích cực khi biết chuyển hóa.',
                solutionMd: 'Quan niệm tránh xa người giỏi để khỏi áp lực thực chất là sự trốn chạy khiến ta giậm chân tại chỗ. Áp lực đồng trang lứa chỉ trở nên độc hại khi biến thành sự đố kị; ngược lại, nếu biết quan sát và học hỏi điểm mạnh từ bạn bè, nó sẽ trở thành "lực đẩy" tuyệt vời giúp ta bứt phá.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BÍ KÍP 4.0/4.0Đ TP.HCM',
          title: 'Quy tắc "P-A-S-R + 1 Phản đề + 1 Dẫn chứng mới 2024–2026"',
          standardTime: '75 phút',
          proTime: '55 phút',
          standardMd: 'Lập luận một chiều, chỉ nêu hậu quả mà quên giải pháp cụ thể, lấy mãi dẫn chứng cũ (Thomas Edison, Nick Vujicic) khiến bài thiếu sức sống.',
          proMd: 'Dành $5$ phút lập dàn ý **P–A–S–R** ra giấy nháp; bắt buộc cài **1 đoạn phản đề 3–4 câu** (lật ngược vấn đề) và **1–2 dẫn chứng Việt Nam hiện đại** (Sài Gòn Xanh, đội tuyển Olympic, kình ngư Ánh Viên, dự án cộng đồng trẻ...) để chinh phục trọn điểm sáng tạo!',
          traps: [
            'Lạc đề sang bài văn "tư tưởng đạo lí" mà quên nhấn mạnh hệ thống **giải pháp thực tế** (chiếm 1,0–1,5đ trong đề "vấn đề cần giải quyết").',
            'Liệt kê dẫn chứng dài như bài kể chuyện ($10$ dòng) mà không rút ra phân tích.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c8-l1-q1',
            questionMd: 'Trong bài văn NLXH về một vấn đề cần giải quyết (CT GDPT 2018), phần nào đóng vai trò trọng tâm và thường có tỉ trọng điểm cao nhất?',
            options: [
              'Đề xuất hệ thống giải pháp cụ thể, khả thi kèm phân tích & đối thoại trái chiều',
              'Giải thích nghĩa từng từ theo từ điển dài 1 trang',
              'Kể lại chi tiết tiểu sử của 3 nhân vật nổi tiếng',
              'Chỉ phê phán thực trạng mà không cần giải pháp',
            ],
            correctIdx: 0,
            explainMd: 'Trọng tâm của kiểu bài "vấn đề cần giải quyết" là phân tích thấu đáo, đối thoại đa chiều và đề xuất giải pháp khả thi.',
          },
        ],
      },
      {
        id: 'g9-van-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Đọc hiểu Văn bản nghị luận xã hội (*Đấu tranh cho một thế giới hòa bình*, *Tuyên ngôn*)',
        titleCtst: 'Nghệ thuật lập luận chặt chẽ & Ngôn ngữ giàu sức thuyết phục trong NLXH',
        estimatedMinutes: 4,
        summaryBullets: [
          'Văn bản nghị luận xã hội mẫu mực kết hợp **tư duy logic sắc bén** (số liệu đối chiếu, phép so sánh trực quan) với **cảm xúc tha thiết, trách nhiệm công dân**.',
          'Trong *Đấu tranh cho một thế giới hòa bình* (G. G. Márquez): dùng phép so sánh đối lập gây chấn động giữa **chi phí vũ khí hạt nhân** với **chi phí cứu trẻ em, xóa mù chữ và nước sạch** toàn cầu.',
          'Thao tác lập luận thường gặp: giải thích, chứng minh bằng số liệu, so sánh – đối chiếu, bác bỏ.',
        ],
        formulas: [
          {
            label: 'Đánh giá sức thuyết phục của bằng chứng số liệu',
            latex: '$\\text{Số liệu xác thực} + \\text{So sánh tương phản} \\Rightarrow \\text{Tác động mạnh vào lí trí & cảm xúc}$',
            note: 'Chứng minh tính cấp bách không thể chối cãi của vấn đề',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c8-l2-d1',
            typeName: 'Dạng 1: Phân tích tác dụng của bằng chứng số liệu & phép so sánh đối lập',
            level: 'THONG_HIEU',
            methodSteps: [
              'Chỉ rõ cặp số liệu/hình ảnh tác giả đặt cạnh nhau.',
              'Nêu hai tác dụng: tăng độ tin cậy khách quan và đánh động mạnh mẽ lương tri người đọc.',
            ],
            examplePromptMd: 'Nêu tác dụng việc Márquez so sánh chi phí $100$ máy bay ném bom chiến lược B-1B đủ cứu sống $500$ triệu trẻ em nghèo.',
            exampleSolutionMd: 'Phép so sánh tương phản bằng số liệu cụ thể vạch trần sự phi lí, tốn kém khủng khiếp của cuộc chạy đua vũ trang hạt nhân, gây chấn động nhận thức và thôi thúc nhân loại hành động vì hòa bình.',
            practiceItems: [
              {
                id: 'g9-van-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bằng chứng số liệu trong văn bản nghị luận xã hội có ưu thế gì so với nhận định cảm tính?',
                hintMd: 'Xét tính khách quan, độ tin cậy và sức thuyết phục.',
                solutionMd: 'Số liệu xác thực tăng **tính khách quan, độ tin cậy khoa học** và làm nổi bật quy mô, mức độ cấp bách của vấn đề khiến người đọc khó bác bỏ.',
              },
              {
                id: 'g9-van-c8-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ tinh thần *"Tiếp bước cha anh"*, nêu $2$ cách thiết thực để thế hệ trẻ hôm nay thể hiện lòng yêu nước trong thời bình.',
                hintMd: 'Gắn với học tập làm chủ tri thức, giữ gìn bản sắc văn hóa và bảo vệ môi trường/chủ quyền trên không gian mạng.',
                solutionMd: '1) Nỗ lực học tập, làm chủ khoa học – công nghệ để xây dựng đất nước hùng cường.\n2) Giữ gìn bản sắc văn hóa dân tộc, sống tử tế và ứng xử văn minh, tỉnh táo trước thông tin xấu độc trên không gian mạng.',
              },
            ],
          },
          {
            id: 'g9-van-c8-l2-d2',
            typeName: 'Dạng 2: Nhận diện & Phân tích thao tác bác bỏ trong văn bản nghị luận',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ ra quan điểm sai lầm/lệch lạc mà tác giả đưa ra để phản bác.',
              'Phân tích lí lẽ sắc bén tác giả dùng để phủ định quan điểm đó.',
            ],
            examplePromptMd: 'Thao tác bác bỏ trong bài văn nghị luận giúp bài viết đạt được hiệu quả gì?',
            exampleSolutionMd: 'Giúp khẳng định vững chắc hơn quan điểm đúng đắn, thể hiện tầm nhìn đa chiều, bản lĩnh tư duy phản biện của người viết và tăng sức thuyết phục gấp nhiều lần.',
            practiceItems: [
              {
                id: 'g9-van-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết $2$ câu dùng thao tác bác bỏ quan điểm *"Học sinh chỉ cần học giỏi kiến thức sách vở, không cần tham gia hoạt động cộng đồng"*.',
                hintMd: 'Chỉ ra hạn chế của việc thiếu kĩ năng sống, thiếu sự đồng cảm xã hội.',
                solutionMd: 'Quan niệm học sinh chỉ cần vùi đầu vào sách vở mà bỏ qua hoạt động cộng đồng là cái nhìn phiến diện. Tri thức chỉ thực sự tỏa sáng khi gắn liền với kĩ năng giao tiếp, tinh thần sẻ chia và trách nhiệm xã hội được tôi luyện qua trải nghiệm thực tế.',
              },
              {
                id: 'g9-van-c8-l2-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cụm từ liên kết nào thường báo hiệu câu văn chuẩn bị chuyển sang hướng phản biện/đối lập (*Tuy nhiên, Trái lại* hay *Hơn nữa, Bên cạnh đó*)?',
                hintMd: 'Chọn cặp từ mang sắc thái tương phản.',
                expectedAnswer: 'Tuy nhiên, Trái lại',
                solutionMd: 'Các từ nối **Tuy nhiên, Trái lại, Song, Ngược lại** báo hiệu lập luận đối lập/phản biện.',
              },
            ],
          },
        ],
        trick: {
          tag: 'LIÊN KẾT MẠCH LẠC',
          title: 'Dùng từ nối báo hiệu từng chặng lập luận để giám khảo chấm điểm dễ dàng',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Các đoạn thân bài rời rạc, giám khảo khó thấy ranh giới giữa phân tích và giải pháp.',
          proMd: 'Mở đầu mỗi đoạn bằng tín hiệu rõ ràng: *"Trước hết..."* → *"Đằng sau thực trạng ấy..."* → *"Tuy nhiên, nhìn từ góc độ khác..."* → *"Để tháo gỡ bài toán này..."*.',
          traps: [
            'Bịa số liệu thống kê vô căn cứ trong bài NLXH (nếu không nhớ con số chính xác, hãy dùng cụm *"hàng triệu"*, *"phần lớn"*, *"theo nhiều khảo sát giáo dục"*).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c8-l2-q1',
            questionMd: 'Tác phẩm *Đấu tranh cho một thế giới hòa bình* của G. G. Márquez hướng đến mục tiêu lớn nào?',
            options: [
              'Cảnh báo hiểm họa chiến tranh hạt nhân và kêu gọi bảo vệ hòa bình nhân loại',
              'Giới thiệu lịch sử phát triển ngành hàng không',
              'Bình luận về nghệ thuật viết tiểu thuyết hiện đại',
              'Miêu tả thiên nhiên vùng Mỹ Latinh',
            ],
            correctIdx: 0,
            explainMd: 'Văn bản vạch rõ nguy cơ hủy diệt của kho vũ khí hạt nhân và kêu gọi hành động vì một thế giới hòa bình, công bằng.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 9 ====================
  {
    id: 'g9-van-c9',
    grade: 9,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 9,
    titleKntt: 'Bài 9: Đi tới tương lai (Văn bản thông tin & Đọc hiểu ngữ liệu ngoài SGK ≤ 1300 chữ)',
    titleCtst: 'Bài 9: Văn bản thông tin giới thiệu danh lam thắng cảnh / di tích lịch sử',
    ctstRef: 'Bài 9 · CTST Ngữ văn 9 Tập 2',
    lessons: [
      {
        id: 'g9-van-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Văn bản thông tin (Sa pô, Đề mục, Phương tiện phi ngôn ngữ)',
        titleCtst: 'Đặc điểm hình thức & Cách triển khai Văn bản thông tin',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Văn bản thông tin** cung cấp tri thức khách quan, chính xác về danh lam thắng cảnh, di tích lịch sử hoặc vấn đề khoa học – công nghệ.',
          'Các yếu tố hình thức đặc trưng: **Nhan đề**, **Sa pô** (đoạn in đậm ngắn ngay dưới nhan đề tóm lược nội dung chính), **Đề mục** (chia phần rõ ràng), và **Phương tiện phi ngôn ngữ** (hình ảnh, biểu đồ, bảng số liệu, sơ đồ).',
          'Cách triển khai thông tin phổ biến: theo trật tự thời gian, không gian, quan hệ nhân quả hoặc mức độ quan trọng.',
        ],
        formulas: [
          {
            label: 'Tác dụng Phương tiện phi ngôn ngữ',
            latex: '$\\text{Trực quan, sinh động} + \\text{Cụ thể hóa số liệu} + \\text{Tăng tính thuyết phục & dễ ghi nhớ}$',
            note: 'Công thức trả lời chắc điểm 0,5–1,0đ câu hỏi Đọc hiểu VB thông tin',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c9-l1-d1',
            typeName: 'Dạng 1: Nhận diện sa pô, đề mục & Tác dụng phương tiện phi ngôn ngữ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định đúng vị trí từng thành phần: sa pô (ngay dưới nhan đề), đề mục (tiêu đề từng phần nhỏ), bảng/biểu đồ/ảnh.',
              'Nêu tác dụng cả về **tiếp nhận thông tin** (rõ ràng, trực quan) lẫn **thẩm mĩ** (thu hút người đọc).',
            ],
            examplePromptMd: 'Nêu vai trò của hệ thống **đề mục** và **hình ảnh minh họa** trong một bài viết giới thiệu Dinh Độc Lập TP.HCM.',
            exampleSolutionMd:
              '• **Đề mục:** Phân chia mạch thông tin khoa học (lịch sử hình thành, kiến trúc độc đáo, giá trị văn hóa), giúp người đọc định vị nội dung nhanh chóng.\n• **Hình ảnh minh họa:** Trực quan hóa kiến trúc công trình, làm văn bản sinh động, hấp dẫn và tăng độ xác thực.',
            practiceItems: [
              {
                id: 'g9-van-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đoạn văn ngắn in đậm nằm ngay dưới nhan đề bài báo/văn bản thông tin có tác dụng tóm tắt ý cốt lõi và dẫn dắt người đọc gọi là gì?',
                hintMd: 'Từ mượn tiếng Pháp gồm 2 tiếng (*chapeau*).',
                expectedAnswer: 'sa pô',
                solutionMd: 'Gọi là **sa pô** (sapo).',
              },
              {
                id: 'g9-van-c9-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Phân biệt nhanh mục đích chính của **văn bản thông tin** và **văn bản nghị luận**.',
                hintMd: 'Một bên truyền đạt tri thức khách quan, một bên thuyết phục bằng quan điểm cá nhân.',
                solutionMd: '**Văn bản thông tin** nhằm cung cấp thông tin khách quan, chính xác về sự vật/hiện tượng; còn **văn bản nghị luận** nhằm trình bày quan điểm, đánh giá và thuyết phục người đọc đồng tình với lập trường tác giả.',
              },
            ],
          },
          {
            id: 'g9-van-c9-l1-d2',
            typeName: 'Dạng 2: Viết bài thuyết minh giới thiệu danh lam thắng cảnh / di tích lịch sử',
            level: 'VAN_DUNG',
            methodSteps: [
              'Sắp xếp thông tin theo trình tự hợp lí: vị trí địa lí → lịch sử hình thành → đặc điểm kiến trúc/cảnh quan → giá trị văn hóa & lời mời tham quan.',
              'Kết hợp số liệu chính xác với yếu tố miêu tả nhẹ nhàng để bài viết không khô cứng.',
            ],
            examplePromptMd: 'Lập $4$ đề mục cho bài thuyết minh giới thiệu **Bưu điện Trung tâm TP.HCM**.',
            exampleSolutionMd: '1) Dấu ấn lịch sử hơn một thế kỉ giữa lòng Sài Gòn.\n2) Kiến trúc giao thoa Đông – Tây độc đáo.\n3) Không gian lưu giữ kí ức văn hóa đô thị.\n4) Điểm hẹn du lịch không thể bỏ lỡ.',
            practiceItems: [
              {
                id: 'g9-van-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết $1$ đoạn **sa pô** ($2$ câu) cho bài giới thiệu *Tuyến Metro số 1 Bến Thành – Suối Tiên*.',
                hintMd: 'Tóm lược ý nghĩa cột mốc giao thông hiện đại và trải nghiệm kết nối TP.HCM.',
                solutionMd: 'Là tuyến đường sắt đô thị đầu tiên của Thành phố Hồ Chí Minh, Metro số 1 Bến Thành – Suối Tiên đánh dấu bước chuyển mình mạnh mẽ hướng tới giao thông xanh, hiện đại. Không chỉ rút ngắn khoảng cách di chuyển, tuyến tàu còn mở ra hành trình khám phá diện mạo năng động của thành phố trẻ.',
              },
              {
                id: 'g9-van-c9-l1-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Ngôn ngữ trong văn bản thuyết minh di tích lịch sử cần đảm bảo yêu cầu nào quan trọng nhất: *chính xác – khách quan* hay *giàu hư cấu kì ảo*?',
                hintMd: 'Thuyết minh truyền tải sự thật lịch sử và khoa học.',
                expectedAnswer: 'chính xác – khách quan',
                solutionMd: 'Yêu cầu quan trọng nhất là **chính xác – khách quan**, rõ ràng, khoa học.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUÉT NHANH VB THÔNG TIN',
          title: 'Đọc theo đường chữ Z: Nhan đề → Sa pô → Các Đề mục → Bảng/Ảnh',
          standardTime: '5 phút',
          proTime: '1 phút',
          standardMd: 'Đọc từ chữ đầu đến chữ cuối một lượt dài dễ bị ngợp số liệu.',
          proMd: 'Quét nhanh Nhan đề + Sa pô + Đề mục trước để vẽ bản đồ toàn bài trong đầu, sau đó đọc câu hỏi rồi quay lại đúng đề mục tương ứng để trích đáp án chính xác 100%!',
          traps: [
            'Bỏ quên phần chú thích dưới ảnh/biểu đồ trong đề thi (thường chứa số liệu đáp án cho câu hỏi đọc hiểu!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c9-l1-q1',
            questionMd: 'Yếu tố nào sau đây là **phương tiện phi ngôn ngữ** trong văn bản thông tin?',
            options: ['Biểu đồ, bảng số liệu, sơ đồ, hình ảnh', 'Câu ghép và câu đơn', 'Điển tích, điển cố', 'Biện pháp tu từ điệp thanh'],
            correctIdx: 0,
            explainMd: 'Phương tiện phi ngôn ngữ bao gồm hình ảnh, bảng biểu, sơ đồ, kí hiệu, đồ thị hỗ trợ truyền tải thông tin trực quan.',
          },
        ],
      },
      {
        id: 'g9-van-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Chiến thuật Đọc hiểu ngữ liệu ngoài SGK ($\\le 1300$ chữ) chuẩn Sở GD-ĐT TP.HCM',
        titleCtst: 'Xử lí 4 câu Đọc hiểu (3,0–4,0đ) ngữ liệu mới hoàn toàn theo Công văn 7991',
        estimatedMinutes: 5,
        summaryBullets: [
          'Theo **CV 14084/SGDĐT-QLCL (28/12/2026)** của Sở GD-ĐT TP.HCM, **100% ngữ liệu đề thi TS10 là văn bản ngoài SGK** với tổng độ dài $\\le 1300$ chữ (20% Nhận biết · 40% Thông hiểu · 40% Vận dụng).',
          'Trong **Phần 1 · Câu 1 (3,0đ Đọc hiểu VBVH)** luôn có **01 câu Tiếng Việt** rơi vào đúng **6 chuyên đề chính thức**: (1) Điển tích, điển cố & nghĩa của từ; (2) Biện pháp tu từ (chơi chữ, điệp thanh, điệp vần, ẩn dụ, hoán dụ...); (3) Lời dẫn trực tiếp & gián tiếp; (4) Câu rút gọn & câu đặc biệt; (5) Câu đơn & câu ghép; (6) Phép liên kết, trích dẫn & yếu tố phi ngôn ngữ.',
          'Nguyên tắc vàng: **Trả lời trực diện, gạch đầu dòng rõ ý, có trích dẫn từ khóa từ văn bản** — không viết lan man dài dòng mất thời gian.',
        ],
        formulas: [
          {
            label: 'Mẫu trả lời câu Vận dụng "Em có đồng tình không?"',
            latex: '$\\text{Khẳng định lập trường (Đồng tình / Không / Đồng tình một phần)} + \\text{2–3 lí lẽ thuyết phục}$',
            note: 'Bắt buộc có câu chốt lập trường ở dòng đầu tiên!',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c9-l2-d1',
            typeName: 'Dạng 1: Trả lời tuyệt đối chính xác câu Nhận biết & Thông hiểu (ăn chắc 100% điểm)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Với câu *"Theo văn bản..."*: tìm đúng đoạn chứa từ khóa và **trích nguyên vẹn ý trong văn bản**, không tự bịa thêm ý ngoài.',
              'Với câu *"Em hiểu như thế nào về câu nói..."*: giải thích từ ngữ trọng tâm (nghĩa đen → nghĩa bóng) rồi chốt ý khái quát cả câu.',
            ],
            examplePromptMd: 'Gặp câu hỏi *"Theo tác giả, đâu là hai nguyên nhân khiến người trẻ dễ mất tập trung?"*, học sinh cần làm thế nào để ăn trọn $0{,}5$đ?',
            exampleSolutionMd: 'Tìm đúng câu văn chứa từ *"nguyên nhân"* hoặc *"bởi vì"* trong ngữ liệu, gạch $2$ đầu dòng trích sát ý tác giả (không lược sót ý thứ hai).',
            practiceItems: [
              {
                id: 'g9-van-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi đề hỏi *"Chỉ ra $1$ biện pháp tu từ trong câu văn/thơ X và nêu tác dụng"*, cần trình bày tối thiểu mấy ý để không bị trừ điểm?',
                hintMd: 'Gồm: (1) Gọi tên + chỉ rõ từ ngữ; (2) Tác dụng nghệ thuật; (3) Tác dụng nội dung.',
                expectedAnswer: '3',
                solutionMd: 'Cần đủ **$3$ ý**: (1) Gọi tên BPTT + trích từ ngữ thể hiện; (2) Tác dụng hình thức/nghệ thuật (sinh động, nhấn mạnh, tăng nhịp điệu...); (3) Tác dụng nội dung (làm nổi bật đối tượng & tình cảm tác giả).',
              },
              {
                id: 'g9-van-c9-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu cách trả lời câu hỏi *"Em hiểu thế nào về câu nói: Người gieo hạt hôm nay chưa chắc là người hái quả, nhưng bóng mát vẫn thuộc về cuộc đời"*?',
                hintMd: 'Giải mã ẩn dụ *"gieo hạt"* (cống hiến thầm lặng), *"bóng mát"* (giá trị để lại cho cộng đồng).',
                solutionMd: '• *"Gieo hạt"*: những hành động tử tế, sự cống hiến âm thầm ở hiện tại.\n• *"Bóng mát thuộc về cuộc đời"*: giá trị tốt đẹp lan tỏa lâu dài cho xã hội và thế hệ mai sau.\n→ Cả câu đề cao lối sống **cống hiến vô tư, không vụ lợi**, biết vì lợi ích chung của cộng đồng.',
              },
            ],
          },
          {
            id: 'g9-van-c9-l2-d2',
            typeName: 'Dạng 2: Xử lí câu hỏi Vận dụng (Bày tỏ quan điểm & Rút ra bài học)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đưa ra lập trường rõ ràng ngay câu 1 (có thể chọn *"Đồng tình một phần"* nếu câu nói mang tính hai mặt để thể hiện tư duy sâu sắc).',
              'Trình bày $2$–$3$ lí giải chặt chẽ, mạch lạc trong $4$–$6$ dòng.',
            ],
            examplePromptMd: 'Trả lời câu hỏi: *"Em có đồng tình với ý kiến: Thất bại là thước đo chính xác nhất của bản lĩnh con người không? Vì sao?"*',
            exampleSolutionMd:
              '• **Lập trường:** Em **đồng tình** với ý kiến trên.\n• **Lí giải:** (1) Khi thuận lợi ai cũng dễ tỏ ra tự tin, chỉ khi vấp ngã mới bộc lộ rõ nghị lực, sự bình tĩnh và khả năng đứng dậy; (2) Cách con người đối diện sai lầm và rút kinh nghiệm quyết định sự trưởng thành lâu dài.',
            practiceItems: [
              {
                id: 'g9-van-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nếu đề hỏi *"Từ văn bản trên, hãy rút ra $1$ bài học ý nghĩa nhất đối với bản thân"*, nên trình bày theo công thức nào?',
                hintMd: 'Nêu tên bài học (1 câu) + Lí giải vì sao quan trọng với mình (2 câu) + Hành động cụ thể (1 câu).',
                solutionMd: 'Công thức 3 bước: **(1) Gọi tên bài học ngắn gọn** → **(2) Giải thích ý nghĩa của bài học** → **(3) Nêu $1$ hành động cụ thể áp dụng vào cuộc sống của bản thân**.',
              },
              {
                id: 'g9-van-c9-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Khi nào nên chọn lập trường **"Đồng tình một phần"** trong câu hỏi đọc hiểu vận dụng?',
                hintMd: 'Khi nhận định chứa từ tuyệt đối hóa (*duy nhất, hoàn toàn, luôn luôn, không bao giờ*).',
                solutionMd: 'Khi ý kiến trong đề mang tính **tuyệt đối hóa** (VD: *"Tiền bạc là yếu tố duy nhất tạo nên hạnh phúc"* hoặc *"Áp lực luôn có hại"*), chọn đồng tình một phần giúp phân tích thấu đáo cả mặt đúng lẫn phần hạn chế.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUẢN TRỊ 30 PHÚT ĐỌC HIỂU',
          title: 'Đọc câu hỏi trước – Đọc văn bản sau để khoanh trúng đáp án trong 1 lần đọc',
          standardTime: '45 phút',
          proTime: '25–30 phút',
          standardMd: 'Đọc văn bản 2–3 lần mà chưa xem câu hỏi, đến lúc làm câu 1 lại phải dò lại từ đầu.',
          proMd: 'Đọc lướt $4$ câu hỏi trước ($1$ phút) → cầm bút chì đọc văn bản và **gạch chân thẳng chỗ chứa đáp án** → viết câu trả lời gọn sắc bằng gạch đầu dòng trong đúng $25$–$30$ phút!',
          traps: [
            'Câu hỏi có 2 vế (*"Chỉ ra BPTT và phân tích tác dụng"*) nhưng vội vàng chỉ làm vế đầu, mất một nửa số điểm.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c9-l2-q1',
            questionMd: 'Với câu hỏi đọc hiểu bắt đầu bằng cụm *"Theo văn bản..."*, nguyên tắc trả lời chuẩn nhất là:',
            options: [
              'Tìm và trích sát thông tin trực tiếp từ chính văn bản đề bài cung cấp',
              'Bỏ qua văn bản và trả lời theo kiến thức ngoài cuộc sống',
              'Viết một bài văn dài 2 trang phân tích toàn bộ tác phẩm',
              'Chỉ ghi "Đúng" hoặc "Sai"',
            ],
            correctIdx: 0,
            explainMd: 'Câu hỏi *"Theo văn bản..."* kiểm tra năng lực nhận biết thông tin trực tiếp có sẵn trong ngữ liệu.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — BÀI 10 (TỔNG ÔN RUBRIC 10đ TS10 TP.HCM) ====================
  {
    id: 'g9-van-c10',
    grade: 9,
    semester: 2,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 10,
    titleKntt: 'Bài 10: Văn học – Lịch sử tâm hồn (Tổng ôn Rubric 10đ TS10 TP.HCM)',
    titleCtst: 'Tổng kết Ngữ văn 9 & Chiến lược đạt 8.5–9.5+ Tuyển sinh 10 TP.HCM',
    ctstRef: 'Bài 10 · Tổng ôn CTST Ngữ văn 9 Tập 2',
    lessons: [
      {
        id: 'g9-van-c10-l1',
        lessonNumber: 1,
        titleKntt: 'Giải mã Cấu trúc đề & Phân bổ 120 phút thi Tuyển sinh 10 TP.HCM',
        titleCtst: 'Ma trận 10 điểm Ngữ văn TS10 TP.HCM 2027 & Quản trị thời gian',
        estimatedMinutes: 5,
        summaryBullets: [
          'Cấu trúc đề Ngữ văn TS10 TP.HCM (GDPT 2018, **120 phút**): **Phần I. Đọc hiểu (3,0–4,0đ)** + **Phần II. Viết (6,0–7,0đ)** gồm **Câu 1: Đoạn văn 200 chữ NLVH (2,0đ)** và **Câu 2: Bài văn NLXH giải quyết vấn đề (4,0đ)**.',
          'Phân bổ thời gian vàng **120 phút**: Đọc đề & Đọc hiểu (**30 phút**) → Đoạn văn 200 chữ (**25 phút**) → Bài văn NLXH 4,0đ (**55 phút**: 5 phút dàn ý + 50 phút viết) → Rà soát lỗi chính tả, câu chữ (**10 phút**).',
          'Barem Sở TP.HCM chấm điểm cao cho **chính kiến riêng chân thực, tư duy mạch lạc, không sao chép văn mẫu sáo rỗng**.',
        ],
        formulas: [
          {
            label: 'Đồng hồ vàng 120 phút Ngữ văn TS10',
            latex: '$30\\text{p (Đọc hiểu)} + 25\\text{p (Đoạn 200 chữ)} + 55\\text{p (NLXH 4đ)} + 10\\text{p (Soát lỗi)} = 120\\text{p}$',
            note: 'Tuyệt đối không để quá phút 60 mới bắt đầu viết bài NLXH!',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c10-l1-d1',
            typeName: 'Dạng 1: Rà soát Rubric 10 điểm & Tránh 4 lỗi mất điểm oan phòng thi',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra đủ 3 thành phần bắt buộc của đề: Phần Đọc hiểu + Đoạn 200 chữ (1 đoạn liền) + Bài NLXH (đủ Mở – Thân – Kết).',
              'Soát kĩ các từ dễ sai chính tả, dấu câu, lỗi lặp từ và đảm bảo trình bày sạch sẽ, dễ đọc.',
            ],
            examplePromptMd: 'Một thí sinh viết đoạn 200 chữ hết $50$ phút (dài 2 trang) nên chỉ còn $25$ phút cho bài NLXH $4{,}0$ điểm và không kịp viết Kết bài. Phân tích thiệt hại điểm số.',
            exampleSolutionMd:
              '• Đoạn $200$ chữ dù viết $2$ trang vẫn tối đa $2{,}0$đ (thậm chí bị trừ điểm quá dung lượng/lan man).\n• Bài NLXH $4{,}0$đ bị thiếu giải pháp + thiếu Kết bài sẽ mất ít nhất $1{,}5$–$2{,}0$đ → mất cân đối chiến thuật nghiêm trọng!',
            practiceItems: [
              {
                id: 'g9-van-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong thời lượng $120$ phút thi Ngữ văn TS10 TP.HCM, thời gian khuyến nghị cho bài văn **NLXH $4{,}0$ điểm** là khoảng bao nhiêu phút?',
                hintMd: 'Chiếm $40\%$ tổng điểm nên cần gần một nửa thời gian làm bài.',
                expectedAnswer: '55',
                solutionMd: 'Khoảng **$55$ phút** (gồm $5$ phút lập dàn ý P–A–S–R và $50$ phút viết).',
              },
              {
                id: 'g9-van-c10-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $2$ dấu hiệu giúp nhận biết một bài văn "học tủ văn mẫu" dễ bị giám khảo TP.HCM đánh giá thấp.',
                hintMd: 'Xét sự ăn khớp với ngữ liệu mới và giọng điệu chân thực.',
                solutionMd: '1) Mở bài/kết bài sáo rỗng, trích dẫn không ăn nhập với yêu cầu cụ thể của đề.\n2) Lập luận khô cứng, thiếu trải nghiệm cá nhân và dùng mãi những dẫn chứng cũ mòn không gắn với ngữ cảnh hiện đại.',
              },
            ],
          },
          {
            id: 'g9-van-c10-l1-d2',
            typeName: 'Dạng 2: Lập dàn ý thần tốc 5 phút cho cả 2 câu Viết trước khi đặt bút',
            level: 'VAN_DUNG',
            methodSteps: [
              'Ghi 4–5 từ khóa vào giấy nháp theo khung **P–A–S–R** cho NLXH và **3 tín hiệu nghệ thuật** cho NLVH.',
              'Chốt sẵn $1$ dẫn chứng thời sự và $1$ ý phản đề trước khi viết để không bao giờ bị "bí chữ giữa chừng".',
            ],
            examplePromptMd: 'Lập dàn ý siêu gọn trong $4$ gạch đầu dòng cho đề: *Bàn về cách người trẻ giữ gìn bản sắc văn hóa dân tộc trong thời đại hội nhập*.',
            exampleSolutionMd:
              '• **P:** Bản sắc văn hóa là nét riêng truyền thống; thực trạng giới trẻ chuộng ngoại lai nhưng cũng nhiều dự án sáng tạo Việt tỏa sáng.\n• **A (+Phản đề):** Hội nhập giúp tiếp thu tinh hoa nhưng không được đánh mất gốc rễ (phân biệt *giữ gìn* với *bảo thủ, bài ngoại*).\n• **S:** Tìm hiểu lịch sử/nghệ thuật dân tộc; sáng tạo nội dung số quảng bá văn hóa Việt (áo dài, ẩm thực, nhạc dân gian kết hợp hiện đại).\n• **R:** Tự hào nói tiếng Việt chuẩn đẹp, ứng xử văn minh khi giao lưu quốc tế.',
            practiceItems: [
              {
                id: 'g9-van-c10-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nếu chỉ còn $5$ phút cuối giờ mà bài văn NLXH vẫn đang ở phần giải pháp, em cần xử lí thế nào để bảo toàn tối đa điểm số?',
                hintMd: 'Đảm bảo đủ cấu trúc 3 phần (Mở – Thân – Kết) quan trọng hơn viết thêm 1 giải pháp dài.',
                solutionMd: 'Chốt gọn giải pháp đang viết trong $2$ câu, xuống dòng viết ngay **Kết bài ngắn gọn ($3$ câu)** khẳng định lại thông điệp + liên hệ bản thân để tuyệt đối không bị trừ điểm thiếu bố cục.',
              },
              {
                id: 'g9-van-c10-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết $1$ kết bài mở ($3$ câu) ấn tượng theo kiểu "đầu cuối tương ứng" cho chủ đề *Giữ gìn bản sắc văn hóa dân tộc*.',
                hintMd: 'Dùng hình ảnh cây xanh (rễ sâu mới vươn cành cao) để khép lại dư âm.',
                solutionMd: 'Một cái cây chỉ có thể vươn tán rộng ra thế giới khi bộ rễ của nó bám thật sâu vào lòng đất mẹ. Giữ gìn bản sắc văn hóa không làm chậm bước hội nhập, mà chính là tấm hộ chiếu giá trị nhất định vị bản lĩnh Việt Nam trên trường quốc tế. Và hành trình ấy bắt đầu từ tình yêu văn hóa của chính thế hệ trẻ chúng ta hôm nay.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC 10 PHÚT CUỐI',
          title: 'Rà soát chính tả & từ lặp trong 10 phút cuối có thể cứu ngay 0,5 điểm',
          standardTime: '0 phút',
          proTime: '10 phút',
          standardMd: 'Viết đến sát tiếng trống thu bài khiến bài đầy lỗi thiếu chữ, sai dấu ngã/hỏi, câu cụt.',
          proMd: 'Dừng viết ở phút 110, đọc ngược từng câu để sửa lỗi chính tả (`d/gi`, `s/x`, `ch/tr`), kiểm tra đủ dấu ngoặc kép trích dẫn và không bỏ sót ý phụ của câu đọc hiểu!',
          traps: [
            'Bỏ trống hoàn toàn $1$ câu đọc hiểu vì nghĩ "khó quá" (hãy cứ viết ý hiểu gần nhất — barem vẫn cho điểm từng ý!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c10-l1-q1',
            questionMd: 'Tổng thời gian làm bài môn Ngữ văn kì thi Tuyển sinh lớp 10 TP.HCM là:',
            options: ['$120$ phút', '$90$ phút', '$60$ phút', '$150$ phút'],
            correctIdx: 0,
            explainMd: 'Môn Ngữ văn và Toán Tuyển sinh 10 TP.HCM đều có thời gian làm bài là $120$ phút.',
          },
        ],
      },
      {
        id: 'g9-van-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Kĩ thuật nâng cấp câu văn & Ăn trọn 0,5đ Sáng tạo trong đề Ngữ văn TS10',
        titleCtst: 'Diễn đạt giàu hình ảnh, Tư duy sâu sắc & Liên hệ văn học – đời sống',
        estimatedMinutes: 5,
        summaryBullets: [
          'Tiêu chí **Sáng tạo ($0{,}5$đ)** trong barem chấm thi không đòi hỏi câu chữ hoa mĩ cầu kì, mà đánh giá cao: **(1) Góc nhìn riêng tinh tế**, **(2) Câu văn giàu nhịp điệu – hình ảnh ẩn dụ tự nhiên**, và **(3) Sự kết nối giữa văn học với đời sống đương đại**.',
          'Thay thế các từ ngữ nhạt, lặp (*rất hay, rất đẹp, rất tốt, rất quan trọng*) bằng hệ thống động từ/tính từ giàu sức gợi (*lay động, khắc sâu, bền bỉ, tỏa sáng, điểm tựa, la bàn tinh thần*).',
          'Mỗi bài viết nên có **2–3 câu văn chốt đắt giá** (dùng phép đối xứng hoặc ẩn dụ ngắn) ở đầu đoạn và cuối bài để gây ấn tượng mạnh với giám khảo.',
        ],
        formulas: [
          {
            label: 'Công thức nâng cấp câu văn đắt giá',
            latex: '$\\text{Khái niệm trừu tượng} + \\text{Hình ảnh ẩn dụ đời sống} + \\text{Cấu trúc đối xứng}$',
            note: 'VD: "Kỉ luật không phải chiếc lồng giam tự do, mà là đôi cánh đưa ước mơ bay xa"',
          },
        ],
        problemTypes: [
          {
            id: 'g9-van-c10-l2-d1',
            typeName: 'Dạng 1: Nâng cấp câu văn diễn đạt nhạt thành câu văn giàu hình ảnh & nhịp điệu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gạch bỏ các từ "rất, lắm, vô cùng" lặp lại; thay bằng tính từ/động từ có sắc thái biểu cảm cao.',
              'Dùng cấu trúc song hành *"Không chỉ... mà còn..."* hoặc đối lập *"Không phải... mà là..."* để tạo nhạc điệu chắc khỏe.',
            ],
            examplePromptMd: 'Nâng cấp câu văn nhạt: *"Đọc sách rất tốt cho học sinh vì nó cho ta nhiều kiến thức và giúp ta sống tốt hơn."*',
            exampleSolutionMd: 'Mỗi trang sách mở ra không chỉ là **cánh cửa dẫn tới kho tàng tri thức nhân loại**, mà còn là **dòng suối mát âm thầm nuôi dưỡng lòng nhân ái** trong tâm hồn người trẻ.',
            practiceItems: [
              {
                id: 'g9-van-c10-l2-d1-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nâng cấp câu văn sau bằng hình ảnh ẩn dụ: *"Sự kiên trì rất quan trọng để thành công."*',
                hintMd: 'So sánh sự kiên trì với *nhịp cầu, ngọn hải đăng, những bước chân bền bỉ* hoặc *giọt nước xuyên đá*.',
                solutionMd: 'Tài năng có thể mở ra cánh cửa cơ hội, nhưng chính **sự kiên trì bền bỉ mới là nhịp cầu vững chắc nhất** đưa con người chạm tới đỉnh cao thành công.',
              },
              {
                id: 'g9-van-c10-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nâng cấp câu bình thơ khô khan: *"Bài thơ thể hiện tình yêu quê hương rất sâu sắc của tác giả."*',
                hintMd: 'Dùng động từ gợi cảm xúc (*thấm đẫm, ngân vang, kết tinh*) thay cho *"thể hiện rất sâu sắc"*.',
                solutionMd: 'Từng vần thơ mộc mạc như kết tinh trọn vẹn tình yêu quê hương sâu nặng, ngân vang trong lòng người đọc niềm thương nhớ khôn nguôi về mảnh đất nguồn cội.',
              },
            ],
          },
          {
            id: 'g9-van-c10-l2-d2',
            typeName: 'Dạng 2: Kết nối Văn học với Đời sống (Chiều sâu "Văn học – Lịch sử tâm hồn")',
            level: 'NANG_CAO',
            methodSteps: [
              'Đặt tác phẩm văn học trong dòng chảy tâm hồn con người qua nhiều thế hệ.',
              'Chỉ ra bài học thẩm mĩ – nhân sinh mà tác phẩm bồi đắp cho người trẻ giữa thời đại số.',
            ],
            examplePromptMd: 'Viết $3$ câu lí giải vì sao giữa thời đại trí tuệ nhân tạo phát triển mạnh mẽ, con người vẫn cần đến văn học.',
            exampleSolutionMd: 'Trí tuệ nhân tạo có thể tổng hợp hàng tỉ dữ liệu trong chớp mắt, nhưng không thể thay con người rung động trước một giọt nước mắt hay một chiều quê lặng lẽ. Văn học giữ gìn phần "người" ấm áp nhất trong mỗi chúng ta — khả năng đồng cảm, yêu thương và lắng nghe tiếng nói tâm hồn. Nhờ văn học, con người không bị hòa tan thành những cỗ máy vô cảm giữa thời đại công nghệ.',
            practiceItems: [
              {
                id: 'g9-van-c10-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Liên hệ nhanh *Chuyện người con gái Nam Xương* với bài học giao tiếp trong gia đình hiện đại ($2$ câu).',
                hintMd: 'Gắn với sự lắng nghe, tin tưởng và đối thoại thẳng thắn để không tạo hiểu lầm.',
                solutionMd: 'Bi kịch chiếc bóng của Vũ Nương nhắc nhở mỗi gia đình hôm nay về giá trị của sự lắng nghe và niềm tin. Đừng để sự nóng vội hay thiếu đối thoại làm tổn thương những người thân yêu nhất bên cạnh mình.',
              },
              {
                id: 'g9-van-c10-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao nói *"Văn học là lịch sử tâm hồn của nhân loại"* ($2$–$3$ câu)?',
                hintMd: 'Sử học ghi lại sự kiện, cột mốc; văn học lưu giữ buồn vui, khát vọng và vẻ đẹp tinh thần của con người mọi thời đại.',
                solutionMd: 'Nếu lịch sử ghi lại những biến cố, triều đại và con số, thì văn học lưu giữ những rung động thầm kín nhất của trái tim con người qua bao thế kỉ. Đọc văn chương chính là đối thoại với niềm vui, nỗi đau và khát vọng bất diệt của cha ông để thấu hiểu sâu sắc hơn chính bản thân mình.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHỐT ĐIỂM SÁNG TẠO',
          title: 'Mỗi bài văn chỉ cần 3 "câu đinh" ở Mở bài – Phản đề – Kết bài',
          standardTime: '15 phút',
          proTime: '3 phút',
          standardMd: 'Cố viết câu nào cũng bay bổng cầu kì khiến bài văn trở nên nặng nề, gượng gạo.',
          proMd: 'Giữ thân bài rõ ràng, mạch lạc, dễ hiểu; chỉ tập trung trau chuốt **3 câu đinh** thật đắt ở Mở bài, đoạn Phản đề và Kết bài — đủ sức ghi trọn điểm sáng tạo!',
          traps: [
            'Dùng hình ảnh ẩn dụ sáo mòn hoặc tối nghĩa, sai logic ngữ nghĩa.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-van-c10-l2-q1',
            questionMd: 'Yếu tố nào giúp bài văn nghị luận dễ dàng chinh phục điểm **sáng tạo** trong kì thi Tuyển sinh 10 TP.HCM?',
            options: [
              'Tư duy đa chiều sắc bén, diễn đạt giàu sức gợi và dẫn chứng thực tế tươi mới',
              'Viết thật dài trên 4 trang giấy dù ý lặp lại nhiều lần',
              'Chép thuộc lòng nguyên văn một bài văn mẫu trên mạng',
              'Dùng nhiều từ tiếng Anh chêm vào câu tiếng Việt',
            ],
            correctIdx: 0,
            explainMd: 'Giám khảo đánh giá cao góc nhìn sâu sắc, chân thực, lập luận sắc bén và dẫn chứng cập nhật thực tiễn.',
          },
        ],
      },
    ],
  },
]
