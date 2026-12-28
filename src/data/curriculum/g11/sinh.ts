import type { CurriculumChapter } from '@/types/curriculum'

export const G11_SINH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g11-sinh-c1',
    grade: 11,
    semester: 1,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
    titleCtst: 'Trao đổi chất và chuyển hóa năng lượng ở thực vật và động vật',
    ctstRef: 'Chương 1 · CTST Sinh học 11',
    lessons: [
      {
        id: 'g11-sinh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Trao đổi nước, khoáng & Quang hợp ($\\text{C}_3 - \\text{C}_4 - \\text{CAM}$) ở thực vật',
        titleCtst: 'Hấp thụ nước – khoáng · Quang hợp & Hô hấp ở thực vật',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Vận chuyển nước & khoáng:** Mạch gỗ (*xylem*) vận chuyển nước + ion khoáng từ rễ lên lá nhờ 3 động lực: áp suất rễ, lực hút do thoát hơi nước ở lá (chủ yếu), lực liên kết phân tử nước. Mạch rây (*phloem*) vận chuyển chất hữu cơ từ lá xuống cơ quan chứa.',
          '**Dinh dưỡng Nitrogen:** Cây hấp thụ trực tiếp hai dạng ion **$\\ce{NH4+}$** và **$\\ce{NO3-}$**; cố định đạm sinh học nhờ vi khuẩn *Rhizobium* cộng sinh ở nốt sần cây họ Đậu.',
          '**Quang hợp (Pha sáng ở thylakoid & Pha tối/Chu trình Calvin ở stroma):** Thực vật $\\text{C}_3$ cố định $\\ce{CO2}$ 1 lần (chất đầu tiên 3C); $\\text{C}_4$ (ngô, mía) cố định 2 lần tách biệt về **không gian** (năng suất cao nhất); $\\text{CAM}$ (xương rồng, dứa) tách biệt về **thời gian** (mở khí khổng ban đêm chống mất nước).',
        ],
        formulas: [
          { label: 'Phương trình tổng quát Quang hợp', latex: '$\\ce{6CO2 + 12H2O ->[Ánh sáng, Diệp lục] C6H12O6 + 6O2 + 6H2O}$', note: 'Khí O₂ giải phóng có nguồn gốc 100% từ nước (H₂O)!' },
          { label: 'Tổng hợp ATP trong hô hấp hiếu khí', latex: '$\\text{1 Glucose} \\xrightarrow{\\text{Hiếu khí}} \\text{30–32 ATP};\\quad \\text{Lên men} \\to \\text{2 ATP}$', note: 'Đường phân (tế bào chất) → Chu trình Krebs & Chuỗi truyền e (ti thể)' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c1-l1-d1',
            typeName: 'Dạng 1: Phân biệt các nhóm thực vật $\\text{C}_3, \\text{C}_4, \\text{CAM}$ & Pha sáng – Pha tối',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh theo 3 trục: không gian/thời gian cố định $\\ce{CO2}$, sản phẩm ổn định đầu tiên (3C hay 4C), hô hấp sáng và năng suất.',
              'Pha sáng tạo $\\text{ATP, NADPH, }\\ce{O2}$ (từ quang phân li nước); Pha tối dùng $\\text{ATP, NADPH}$ khử $\\ce{CO2}$ thành đường.',
            ],
            examplePromptMd: 'So sánh điểm khác nhau cơ bản giữa cố định $\\ce{CO2}$ ở thực vật $\\text{C}_4$ (ngô, mía) và thực vật $\\text{CAM}$ (xương rồng, dứa).',
            exampleSolutionMd:
              'Cả hai đều cố định $\\ce{CO2}$ theo 2 giai đoạn với sản phẩm đầu tiên là hợp chất 4C (OAA), nhưng:\n• **$\\text{C}_4$**: tách biệt về **không gian** (tế bào mô giậu $\\to$ tế bào bao bó mạch), cùng diễn ra ban ngày.\n• **$\\text{CAM}$**: tách biệt về **thời gian** (cố định $\\ce{CO2}$ ban đêm khi khí khổng mở, chu trình Calvin ban ngày) ngay trong cùng 1 tế bào.',
            practiceItems: [
              {
                id: 'g11-sinh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong phương trình quang hợp ở thực vật, nguyên tử Oxygen trong phân tử khí $\\ce{O2}$ giải phóng ra môi trường có nguồn gốc từ chất nào? (Nhập `H2O` hoặc `CO2`)',
                hintMd: 'Khí $\\ce{O2}$ sinh ra từ quá trình quang phân li nước ở pha sáng.',
                expectedAnswer: 'H2O',
                solutionMd: 'Quang phân li nước: $\\ce{2H2O -> 4H+ + 4e- + O2 ^}$ $\\Rightarrow$ nguồn gốc từ **H2O**.',
              },
              {
                id: 'g11-sinh-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nhóm thực vật nào (nhập `C3`, `C4` hoặc `CAM`) mở khí khổng vào **ban đêm** để lấy $\\ce{CO2}$ nhằm tiết kiệm nước ở vùng sa mạc, khô hạn?',
                hintMd: 'Đại diện là xương rồng, dứa, thanh long.',
                expectedAnswer: 'CAM',
                solutionMd: 'Thực vật **CAM** mở khí khổng ban đêm để hạn chế thoát hơi nước ban ngày.',
              },
            ],
          },
          {
            id: 'g11-sinh-c1-l1-d2',
            typeName: 'Dạng 2: Vận dụng thực tiễn về dinh dưỡng khoáng, tưới nước & năng suất cây trồng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giải thích hiện tượng bón phân quá liều gây héo cây bằng áp suất thẩm thấu (dung dịch đất ưu trương hơn dịch tế bào rễ $\\to$ cây không hút được nước).',
              'Xác định yếu tố điều tiết năng suất: diện tích lá, cường độ quang hợp, hệ số kinh tế.',
            ],
            examplePromptMd: 'Vì sao khi bón quá nhiều phân đạm (urea) hoặc phân hóa học cho rau màu mà không tưới đủ nước thì cây lại bị héo?',
            exampleSolutionMd:
              'Nồng độ chất tan trong dung dịch đất cao hơn trong dịch tế bào lông hút (môi trường ưu trương) $\\Rightarrow$ rễ không hút được nước thậm chí bị mất nước ra ngoài theo cơ chế thẩm thấu, làm cây héo.',
            practiceItems: [
              {
                id: 'g11-sinh-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong quá trình lên men (hô hấp kị khí), từ $1$ phân tử glucose tế bào thực vật thu được bao nhiêu phân tử ATP?',
                hintMd: 'Chỉ qua giai đoạn đường phân, không có chu trình Krebs và chuỗi truyền electron.',
                expectedAnswer: '2',
                solutionMd: 'Lên men chỉ tạo được **2** ATP từ 1 phân tử glucose (so với 30–32 ATP khi hô hấp hiếu khí).',
              },
              {
                id: 'g11-sinh-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi trồng lúa nước ngập úng lâu ngày ở cây trồng cạn (như ngô, khoai), rễ cây bị chết thối chủ yếu do thiếu khí nào trong đất? (Nhập `O2` hoặc `N2`)',
                hintMd: 'Nước đẩy không khí ra khỏi khe đất làm rễ không thể hô hấp hiếu khí.',
                expectedAnswer: 'O2',
                solutionMd: 'Thiếu **O2** làm rễ chuyển sang lên men tích tụ ethanol/acid lactic gây độc và chết tế bào lông hút.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Quy tắc "Gỗ lên – Rây xuống" & "C4 Không gian – CAM Thời gian"',
          title: 'Phân biệt nhanh các cơ chế sinh lí thực vật trong 10 giây',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đọc lại toàn bộ sơ đồ cấu tạo thân và chu trình quang hợp.',
          proMd: 'Nhớ 3 cặp đối lập: (1) Mạch **Gỗ** tế bào chết đi **lên** (nước/khoáng), mạch **Rây** tế bào sống đi **xuống** (đường); (2) **$\\text{C}_4$** tách **không gian**, **$\\text{CAM}$** tách **thời gian**; (3) **$\\ce{O2}$** từ **$\\ce{H2O}$**, đường từ **$\\ce{CO2}$**!',
          traps: [
            'Nhầm khí $\\ce{O2}$ quang hợp sinh ra từ $\\ce{CO2}$ (SAI — hoàn toàn từ $\\ce{H2O}$!).',
            'Nhầm cây hấp thụ trực tiếp khí $\\ce{N2}$ trong không khí qua rễ (chỉ hấp thụ dạng $\\ce{NH4+}$ và $\\ce{NO3-}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c1-l1-q1',
            questionMd: 'Động lực **chủ yếu** kéo dòng nước và ion khoáng đi lên trong mạch gỗ ở cây thân cao là:',
            options: ['Áp suất rễ', 'Lực hút do thoát hơi nước ở lá', 'Sự khuếch tán qua biểu bì thân', 'Hoạt động của mạch rây'],
            correctIdx: 1,
            explainMd: 'Thoát hơi nước ở lá tạo ra lực hút đầu trên cực mạnh giúp kéo cột nước liên tục từ rễ lên ngọn cây.',
          },
        ],
      },
      {
        id: 'g11-sinh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Tiêu hóa, Hô hấp, Tuần hoàn, Miễn dịch & Cân bằng nội môi ở động vật',
        titleCtst: 'Dinh dưỡng – Hô hấp – Tuần hoàn – Miễn dịch & Bài tiết (Nội môi)',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Hô hấp & Tuần hoàn:** 4 hình thức trao đổi khí (bề mặt cơ thể, ống khí, mang, phổi). Hệ tuần hoàn hở (chân khớp, thân mềm) vs kín (giun đốt, ĐVCXS); tuần hoàn đơn (cá, tim 2 ngăn) vs kép (lưỡng cư, bò sát, chim, thú — tim 4 ngăn máu không pha ở chim, thú).',
          '**Chu kì tim người ($0{,}8\\text{ s} \\approx 75\\text{ nhịp/phút}$):** Co tâm nhĩ ($0{,}1\\text{ s}$) $\\to$ Co tâm thất ($0{,}3\\text{ s}$) $\\to$ Dãn chung ($0{,}4\\text{ s}$); hệ dẫn truyền tim tự động: nút xoang nhĩ $\\to$ nút nhĩ thất $\\to$ bó His $\\to$ mạng Purkinje.',
          '**Miễn dịch & Cân bằng nội môi:** Miễn dịch không đặc hiệu (da, niêm mạc, đại thực bào) và miễn dịch đặc hiệu (tế bào B tạo kháng thể – dịch thể; tế bào T độc – tế bào). Đường huyết điều hòa bởi **Insulin** (hạ đường huyết) và **Glucagon** (tăng đường huyết).',
        ],
        formulas: [
          { label: 'Chu kì tim & Nhịp tim', latex: '$f_{\\text{tim}} = \\frac{60}{T_{\\text{chu kì}}}\\;\\text{(nhịp/phút)}$', note: 'T = 0,8 s ⇒ 75 nhịp/phút (0,1 + 0,3 + 0,4)' },
          { label: 'Thứ tự Huyết áp & Vận tốc máu', latex: '$\\text{Huyết áp: ĐM} > \\text{MM} > \\text{TM};\\quad \\text{Vận tốc: ĐM} > \\text{TM} > \\text{MM}$', note: 'Mao mạch tổng tiết diện lớn nhất nên vận tốc máu CHẬM NHẤT!' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c1-l2-d1',
            typeName: 'Dạng 1: Tính nhịp tim, chu kì tim & Phân tích biến động Huyết áp – Vận tốc máu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng $T = \\frac{60}{f}$ (s) và tỉ lệ các pha $1 : 3 : 4$ (co nhĩ : co thất : dãn chung).',
              'Huyết áp giảm dần dọc hệ mạch (ĐM $\\to$ MM $\\to$ TM); vận tốc máu tỉ lệ nghịch với tổng tiết diện mạch (nhỏ nhất ở mao mạch để kịp trao đổi chất!).',
            ],
            examplePromptMd: 'Một người trưởng thành có nhịp tim lúc nghỉ là $75\\text{ nhịp/phút}$. Tính thời gian của một chu kì tim và thời gian pha dãn chung (theo tỉ lệ chuẩn $1:3:4$).',
            exampleSolutionMd:
              '$T = \\frac{60}{75} = \\mathbf{0{,}8\\text{ s}}$. Pha dãn chung chiếm $\\frac{4}{8} = \\frac{1}{2}$ chu kì $\\Rightarrow t_{\\text{dãn chung}} = \\mathbf{0{,}4\\text{ s}}$.',
            practiceItems: [
              {
                id: 'g11-sinh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một vận động viên khi nghỉ ngơi có chu kì tim kéo dài $1{,}0\\text{ s}$. Tính nhịp tim của người này (nhịp/phút).',
                hintMd: '$f = \\frac{60}{T}$.',
                expectedAnswer: '60',
                solutionMd: '$f = \\frac{60}{1{,}0} = \\mathbf{60}$ nhịp/phút.',
              },
              {
                id: 'g11-sinh-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Ở người trưởng thành khỏe mạnh có nhịp tim $75\\text{ nhịp/phút}$, nếu tỉ lệ thời gian co nhĩ : co thất : dãn chung là $1 : 3 : 4$ thì trong $1$ chu kì tim, tâm thất được nghỉ ngơi tổng cộng bao nhiêu giây?',
                hintMd: 'Tâm thất chỉ co $0{,}3\\text{ s}$, còn lại ($0{,}8 - 0{,}3$) là thời gian nghỉ.',
                expectedAnswer: '0,5',
                solutionMd: 'Chu kì $T = 0{,}8\\text{ s}$; tâm thất co $0{,}3\\text{ s}$ nên nghỉ $0{,}8 - 0{,}3 = \\mathbf{0{,}5}\\text{ s}$ (giúp tim đập suốt đời không mệt!).',
              },
            ],
          },
          {
            id: 'g11-sinh-c1-l2-d2',
            typeName: 'Dạng 2: Miễn dịch đặc hiệu (Vaccine) & Điều hòa cân bằng nội môi',
            level: 'VAN_DUNG',
            methodSteps: [
              'Cơ chế Vaccine: đưa kháng nguyên đã làm yếu/bất hoạt vào cơ thể $\\to$ tạo **tế bào nhớ** (lympho B, T nhớ) $\\to$ đáp ứng miễn dịch thứ phát cực nhanh và mạnh khi mầm bệnh thật xâm nhập.',
              'Cân bằng đường huyết: đường cao (sau ăn) $\\to$ tụy tiết **Insulin** chuyển glucose thành glycogen ở gan; đường thấp (khi đói) $\\to$ tụy tiết **Glucagon** phân giải glycogen thành glucose.',
            ],
            examplePromptMd: 'Giải thích vì sao sau khi tiêm vaccine phòng bệnh (hoặc đã từng mắc sởi một lần), nếu virus xâm nhập lần sau cơ thể sẽ tiêu diệt nhanh chóng và thường không bị bệnh nặng?',
            exampleSolutionMd:
              'Lần tiếp xúc đầu tạo ra các **tế bào lympho B và T nhớ**. Khi kháng nguyên cũ xâm nhập lần hai, tế bào nhớ phân chia cực nhanh tạo lượng lớn kháng thể và tế bào T độc (đáp ứng miễn dịch thứ phát), tiêu diệt mầm bệnh trước khi kịp phát bệnh.',
            practiceItems: [
              {
                id: 'g11-sinh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Sau bữa ăn giàu tinh bột, nồng độ glucose trong máu tăng cao kích thích tuyến tụy tiết ra hormone nào để chuyển hóa glucose thành glycogen dự trữ ở gan? (Nhập `Insulin` hoặc `Glucagon`)',
                hintMd: 'Hormone làm hạ đường huyết.',
                expectedAnswer: 'Insulin',
                solutionMd: 'Tế bào beta đảo tụy tiết **Insulin** giúp tăng thu nhận glucose vào tế bào và tổng hợp glycogen ở gan, hạ đường huyết về mức cân bằng.',
              },
              {
                id: 'g11-sinh-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong đáp ứng miễn dịch đặc hiệu, loại tế bào bạch cầu lympho nào biệt hóa thành tương bào để sản xuất **kháng thể** (miễn dịch dịch thể)? (Nhập `B` hoặc `T`)',
                hintMd: 'Miễn dịch dịch thể do tế bào lympho B đảm nhận.',
                expectedAnswer: 'B',
                solutionMd: 'Tế bào lympho **B** biệt hóa thành tương bào tiết kháng thể lưu hành trong máu/dịch thể.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 15s · Không nhầm Huyết áp vs Vận tốc máu ở Mao mạch',
          title: 'Mao mạch: Tổng tiết diện LỚN NHẤT $\\Rightarrow$ Vận tốc máu CHẬM NHẤT (nhưng huyết áp vẫn lớn hơn Tĩnh mạch)!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Vẽ lại 3 đường đồ thị tiết diện, huyết áp, vận tốc máu.',
          proMd: 'Nhớ 2 chữ: Huyết áp **giảm đều** ($ĐM > MM > TM$); Vận tốc **võng chữ V** ở giữa ($MM$ thấp nhất để kịp trao đổi chất)!',
          traps: [
            'Nhầm vận tốc máu ở tĩnh mạch chậm nhất (SAI — vận tốc máu nhỏ nhất ở **mao mạch**!).',
            'Nhầm hệ tuần hoàn hở không có mao mạch nên máu chảy với áp lực cao (SAI — áp lực thấp, tốc độ chậm!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c1-l2-q1',
            questionMd: 'Ở cá xương, trao đổi khí qua mang đạt hiệu quả rất cao nhờ cơ chế nào sau đây?',
            options: [
              'Dòng nước chảy cùng chiều với dòng máu trong mao mạch mang',
              'Dòng nước chảy **song song và ngược chiều** với dòng máu trong mao mạch mang',
              'Cá có phổi phụ chứa nhiều phế nang',
              'Tim cá có 4 ngăn bơm máu áp lực rất lớn',
            ],
            correctIdx: 1,
            explainMd: 'Dòng nước và dòng máu chảy song song ngược chiều giúp duy trì sự chênh lệch nồng độ $\\ce{O2}$ liên tục, lấy được tới ~80% $\\ce{O2}$ hòa tan.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g11-sinh-c2',
    grade: 11,
    semester: 1,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 2,
    titleKntt: 'Cảm ứng ở sinh vật',
    titleCtst: 'Cảm ứng ở thực vật và Cảm ứng ở động vật',
    ctstRef: 'Chương 2 · CTST Sinh học 11',
    lessons: [
      {
        id: 'g11-sinh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Cảm ứng ở thực vật – Hướng động & Ứng động',
        titleCtst: 'Khái niệm cảm ứng · Hướng động và Ứng động ở thực vật',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hướng động (vận động định hướng):** Phản ứng sinh trưởng **có định hướng** trước tác nhân kích thích từ một hướng xác định (hướng sáng, hướng trọng lực, hướng hóa, hướng nước, hướng tiếp xúc) nhờ sự phân bố không đều của hormone **Auxin**.',
          '**Cơ chế hướng sáng dương ở thân:** Auxin di chuyển sang phía **tối** $\\Rightarrow$ tế bào phía tối dãn dài nhanh hơn phía sáng $\\Rightarrow$ thân uốn cong về phía có ánh sáng.',
          '**Ứng động (vận động không định hướng):** Phản ứng không phụ thuộc vào hướng tác nhân kích thích; gồm ứng động sinh trưởng (hoa tulip nở theo nhiệt độ) và ứng động không sinh trưởng (cây trinh nữ khép lá, khí khổng đóng mở do thay đổi sức trương nước).',
        ],
        formulas: [
          { label: 'Cơ chế Auxin ở Thân vs Rễ', latex: '$\\text{Auxin cao ở phía tối/dưới}:\\; \\text{Thân } (\\text{kích thích}) \\to \\text{cong lên};\\; \\text{Rễ } (\\text{ức chế}) \\to \\text{cong xuống}$', note: 'Rễ nhạy cảm với Auxin hơn thân rất nhiều!' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c2-l1-d1',
            typeName: 'Dạng 1: Phân biệt các kiểu Hướng động & Ứng động trong tự nhiên',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra tác nhân kích thích có đến từ **một hướng** xác định không: Có $\\to$ Hướng động; Không (nhiệt độ, ánh sáng lan tỏa, va chạm) $\\to$ Ứng động.',
              'Kiểm tra có liên quan đến sự phân chia/dãn dài tế bào không: Không (nhanh, thuận nghịch nhờ sức trương nước) $\\to$ Ứng động không sinh trưởng.',
            ],
            examplePromptMd: 'Phân loại hai hiện tượng sau: (a) Ngọn cây đậu hướng về phía cửa sổ có ánh sáng; (b) Lá cây trinh nữ (xấu hổ) cụp lại ngay khi chạm tay vào.',
            exampleSolutionMd:
              '• (a) **Hướng động** (hướng sáng dương) — có định hướng theo nguồn sáng.\n• (b) **Ứng động không sinh trưởng** — xảy ra nhanh do mất sức trương nước ở thể gối, không phụ thuộc hướng chạm.',
            practiceItems: [
              {
                id: 'g11-sinh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hiện tượng tua cuốn của cây bầu, bí, mướp quấn quanh giàn leo thuộc loại hướng động nào? (Nhập `hướng tiếp xúc` hoặc `ứng động`)',
                hintMd: 'Sự tiếp xúc cơ học ở một phía kích thích mặt đối diện sinh trưởng nhanh hơn.',
                expectedAnswer: 'hướng tiếp xúc',
                solutionMd: 'Tua cuốn leo giàn là ví dụ điển hình của **hướng tiếp xúc**.',
              },
              {
                id: 'g11-sinh-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong hiện tượng hướng sáng dương của thân cây non, hormone Auxin tập trung nhiều hơn ở phía nào của thân? (Nhập `tối` hoặc `sáng`)',
                hintMd: 'Auxin tránh ánh sáng và di chuyển về phía không được chiếu sáng.',
                expectedAnswer: 'tối',
                solutionMd: 'Auxin di chuyển sang phía **tối**, kích thích tế bào phía tối dãn dài mạnh hơn làm ngọn cây uốn cong về phía ánh sáng.',
              },
            ],
          },
          {
            id: 'g11-sinh-c2-l1-d2',
            typeName: 'Dạng 2: Giải thích thí nghiệm đặt cây nằm ngang (Hướng trọng lực)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Khi đặt chậu cây nằm ngang, trọng lực kéo Auxin dồn xuống **mặt dưới** của cả thân và rễ.',
              'Nồng độ Auxin cao ở mặt dưới **kích thích** tế bào thân dãn dài (thân cong lên — hướng trọng lực âm) nhưng **ức chế** tế bào rễ (mặt trên rễ mọc nhanh hơn $\\to$ rễ cong xuống — hướng trọng lực dương).',
            ],
            examplePromptMd: 'Khi đặt một chậu cây non nằm ngang trong bóng tối vài ngày, ngọn thân và rễ sẽ mọc theo hướng nào? Vì sao?',
            exampleSolutionMd:
              'Ngọn thân mọc cong **lên trên** (hướng trọng lực âm), còn rễ mọc cong **xuống dưới** (hướng trọng lực dương) vì cùng nồng độ Auxin dồn xuống mặt dưới nhưng kích thích sinh trưởng ở thân và ức chế sinh trưởng ở rễ.',
            practiceItems: [
              {
                id: 'g11-sinh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khi cây non đặt nằm ngang, rễ mọc hướng xuống đất thuộc kiểu hướng trọng lực dương hay âm? (Nhập `dương` hoặc `âm`)',
                hintMd: 'Mọc về phía tác nhân kích thích (trọng lực) là hướng động dương.',
                expectedAnswer: 'dương',
                solutionMd: 'Rễ mọc về phía trọng lực là hướng trọng lực **dương** (giúp bám đất, hút nước và khoáng).',
              },
              {
                id: 'g11-sinh-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nếu cắt bỏ chóp rễ (nơi cảm nhận trọng lực chứa hạt tinh bột/statolith), rễ cây có còn biểu hiện hướng trọng lực nữa không? (Nhập `có` hoặc `không`)',
                hintMd: 'Chóp rễ là bộ phận tiếp nhận kích thích trọng lực.',
                expectedAnswer: 'không',
                solutionMd: 'Mất chóp rễ làm mất bộ phận tiếp nhận kích thích trọng lực nên rễ **không** còn hướng trọng lực.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Từ khóa phân biệt Hướng động vs Ứng động',
          title: 'Có **1 hướng** cố định $\\to$ Hướng động; Nhanh/theo chu kì ngày đêm $\\to$ Ứng động!',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Đọc kỹ cả 4 phương án để suy luận cơ chế.',
          proMd: 'Nở hoa (tulip, mười giờ, nghệ tây), khép lá trinh nữ, bắt mồi ở cây gọng vó đều là **Ứng động**; ngọn nghiêng sáng, rễ tìm nước/phân bón, tua cuốn bám cọc là **Hướng động**!',
          traps: [
            'Nhầm lá trinh nữ cụp lại là ứng động sinh trưởng (SAI — đó là ứng động **không sinh trưởng** do thay đổi sức trương nước!).',
            'Cho rằng rễ hướng sáng dương (rễ hướng sáng ÂM và hướng trọng lực DƯƠNG!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c2-l1-q1',
            questionMd: 'Hiện tượng hoa mười giờ nở vào buổi sáng và khép lại vào buổi chiều thuộc loại cảm ứng nào?',
            options: ['Hướng sáng dương', 'Hướng hóa', 'Ứng động sinh trưởng', 'Hướng tiếp xúc'],
            correctIdx: 2,
            explainMd: 'Sự nở và khép hoa theo chu kì ánh sáng/nhiệt độ do tốc độ sinh trưởng khác nhau ở mặt trên và mặt dưới cánh hoa là ứng động sinh trưởng.',
          },
        ],
      },
      {
        id: 'g11-sinh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Cảm ứng ở động vật – Điện thế nghỉ/hoạt động, Xináp & Phản xạ',
        titleCtst: 'Hệ thần kinh · Điện thế hoạt động, Truyền tin qua Xináp & Cung phản xạ',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Tiến hóa hệ thần kinh:** Dạng lưới (Ruột khoang) $\\to$ Dạng chuỗi hạch (Giun, Chân khớp) $\\to$ Dạng ống (Động vật có xương sống: Não bộ + Tủy sống).',
          '**Điện thế nghỉ ($\\approx -70\\text{ mV}$) & Điện thế hoạt động:** Lúc nghỉ trong âm – ngoài dương (kênh $\\ce{K+}$ mở). Khi bị kích thích tới ngưỡng: kênh $\\ce{Na+}$ mở $\\to$ $\\ce{Na+}$ ồ ạt vào trong gây **mất phân cực & đảo cực** ($+30\\text{ mV}$); sau đó kênh $\\ce{Na+}$ đóng, kênh $\\ce{K+}$ mở gây **tái phân cực**.',
          '**Truyền tin qua Xináp hóa học:** Chỉ truyền theo **một chiều** từ chùy xináp $\\to$ khe xináp (nhờ $\\ce{Ca^{2+}}$ kích thích túi chất trung gian hóa học như Acetylcholine xuất bào) $\\to$ thụ thể màng sau xináp.',
        ],
        formulas: [
          { label: 'Cung phản xạ 5 khâu', latex: '$\\text{Thụ thể} \\to \\text{Nơron cảm giác} \\to \\text{Trung ương TK} \\to \\text{Nơron vận động} \\to \\text{Cơ quan đáp ứng}$', note: 'Hỏng 1 trong 5 khâu thì phản xạ không thực hiện được!' },
          { label: 'Tốc độ lan truyền xung thần kinh', latex: '$\\text{Sợi có bao myelin (nhảy cóc qua eo Ranvier)} \\gg \\text{Sợi không có bao myelin}$', note: 'Vừa nhanh gấp hàng chục lần, vừa tiết kiệm năng lượng ATP!' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c2-l2-d1',
            typeName: 'Dạng 1: Cơ chế hình thành Điện thế hoạt động & Truyền tin qua Xináp',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gắn 3 giai đoạn điện thế hoạt động với 2 ion: Mất phân cực & Đảo cực $\\to$ **$\\ce{Na+}$ đi vào**; Tái phân cực $\\to$ **$\\ce{K+}$ đi ra**.',
              'Truyền tin qua xináp luôn theo đúng 1 chiều vì chỉ màng trước mới có bóng chứa chất trung gian hóa học và chỉ màng sau mới có thụ thể tương ứng.',
            ],
            examplePromptMd: 'Giải thích vì sao xung thần kinh chỉ truyền theo một chiều qua xináp hóa học (từ màng trước sang màng sau)?',
            exampleSolutionMd:
              'Vì chỉ có **chùy xináp** (màng trước) mới chứa các bóng chất trung gian hóa học (như Acetylcholine) và chỉ có **màng sau xináp** mới có các thụ thể tiếp nhận chất trung gian hóa học đó.',
            practiceItems: [
              {
                id: 'g11-sinh-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong giai đoạn **đảo cực** của điện thế hoạt động, loại ion nào đi ồ ạt từ ngoài vào trong màng tế bào thần kinh? (Nhập `Na+` hoặc `K+`)',
                hintMd: 'Kênh Natri mở ra khi bị kích thích tới ngưỡng.',
                expectedAnswer: 'Na+',
                solutionMd: 'Kênh **Na+** mở làm ion $\\ce{Na+}$ khuếch tán ồ ạt vào trong màng, chuyển điện thế từ $-70\\text{ mV}$ lên $+30\\text{ mV}$.',
              },
              {
                id: 'g11-sinh-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Loại ion nào đi vào chùy xináp khi xung thần kinh truyền tới, kích thích các bóng chứa chất trung gian hóa học hòa nhập vào màng trước xináp? (Nhập `Ca2+` hoặc `Cl-`)',
                hintMd: 'Ion Calcium đóng vai trò kích hoạt quá trình xuất bào chất dẫn truyền thần kinh.',
                expectedAnswer: 'Ca2+',
                solutionMd: 'Ion **Ca2+** đi vào chùy xináp kích thích xuất bào chất trung gian hóa học vào khe xináp.',
              },
            ],
          },
          {
            id: 'g11-sinh-c2-l2-d2',
            typeName: 'Dạng 2: Phản xạ không điều kiện vs Có điều kiện & Ứng dụng bảo vệ hệ thần kinh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phản xạ không điều kiện: bẩm sinh, di truyền, bền vững, đặc trưng loài (VD: rụt tay khi chạm lửa).',
              'Phản xạ có điều kiện: hình thành qua học tập, có sự tham gia của vỏ não, dễ mất nếu không củng cố (VD: dừng xe khi thấy đèn đỏ).',
            ],
            examplePromptMd: 'Vì sao dùng thuốc giảm đau hay chất kích thích thần kinh (như rượu bia, ma túy) làm phản ứng lái xe chậm đi và nguy hiểm?',
            exampleSolutionMd:
              'Các chất này tác động trực tiếp lên quá trình truyền tin qua xináp (ức chế giải phóng hoặc cản trở chất dẫn truyền thần kinh gắn vào thụ thể ở vỏ não), làm kéo dài thời gian xử lí thông tin và rối loạn điều khiển vận động.',
            practiceItems: [
              {
                id: 'g11-sinh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một cung phản xạ đầy đủ gồm bao nhiêu bộ phận (khâu) cơ bản?',
                hintMd: 'Thụ thể $\\to$ Nơron cảm giác $\\to$ Trung ương TK $\\to$ Nơron vận động $\\to$ Cơ quan đáp ứng.',
                expectedAnswer: '5',
                solutionMd: 'Một cung phản xạ gồm **5** khâu cơ bản.',
              },
              {
                id: 'g11-sinh-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trên sợi thần kinh có bao myelin, xung thần kinh lan truyền theo lối nhảy cóc giữa các vị trí không có bao myelin gọi là eo gì? (Nhập `Ranvier`)',
                hintMd: 'Đặt theo tên nhà giải phẫu học Louis-Antoine Ranvier.',
                expectedAnswer: 'Ranvier',
                solutionMd: 'Xung thần kinh nhảy cóc từ eo **Ranvier** này sang eo Ranvier kế tiếp giúp tăng tốc độ dẫn truyền cực nhanh.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Cặp từ khóa Ion Thần kinh',
          title: 'Đảo cực: **Na vào** — Tái phân cực: **K ra** — Xuất bào xináp: **Ca vào**!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm lẫn chiều khuếch tán của $\\ce{Na+}$ và $\\ce{K+}$ trong 3 giai đoạn.',
          proMd: 'Thuộc đúng 6 chữ: **Na vào – K ra – Ca xuất**! Còn tốc độ trên sợi thần kinh thì: **Có myelin (nhảy cóc) > Không myelin > Qua xináp hóa học**!',
          traps: [
            'Nhầm xung thần kinh truyền trên 1 sợi trục là 1 chiều (trên sợi trục nếu kích thích ở giữa thì truyền **2 chiều**, CHỈ qua xináp mới bắt buộc **1 chiều**!).',
            'Nhầm chất trung gian hóa học đi vào trong tế bào sau xináp (chỉ gắn vào thụ thể bề mặt rồi bị enzyme phân giải tái thu hồi!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c2-l2-q1',
            questionMd: 'Đặc điểm nào sau đây là của phản xạ **có điều kiện**?',
            options: ['Bẩm sinh, di truyền', 'Số lượng có hạn', 'Hình thành trong đời sống qua học tập và có thể mất đi nếu không củng cố', 'Trung ương luôn nằm ở tủy sống'],
            correctIdx: 2,
            explainMd: 'Phản xạ có điều kiện hình thành qua rèn luyện (cần vỏ đại não) và dễ tắt dần nếu không củng cố.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 3 ====================
  {
    id: 'g11-sinh-c3',
    grade: 11,
    semester: 2,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 3,
    titleKntt: 'Sinh trưởng và phát triển ở sinh vật',
    titleCtst: 'Sinh trưởng và phát triển ở thực vật và động vật',
    ctstRef: 'Chương 3 · CTST Sinh học 11',
    lessons: [
      {
        id: 'g11-sinh-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Sinh trưởng, Phát triển & Hormone thực vật (Auxin, Gibberellin, Ethylene)',
        titleCtst: 'Mô phân sinh · 5 nhóm Hormone thực vật & Quang chu kì',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Mô phân sinh:** Mô phân sinh đỉnh (ngọn, rễ) làm cây **dài ra** (sinh trưởng sơ cấp); mô phân sinh bên (chỉ có ở cây Hai lá mầm) làm thân, rễ **to ra** (sinh trưởng thứ cấp); mô phân sinh lóng (cây Một lá mầm như tre, lúa) làm dài lóng.',
          '**Hormone kích thích (3 nhóm):** **Auxin (IAA)** kích thích ra rễ giâm cành, ưu thế đỉnh; **Gibberellin (GA)** kéo dài thân, phá ngủ hạt/củ, tạo quả không hạt; **Cytokinin** kích thích phân chia tế bào, nảy chồi bên (đối kháng ưu thế đỉnh với Auxin).',
          '**Hormone ức chế (2 nhóm):** **Ethylene** (dạng khí) kích thích **chín quả**, rụng lá; **Abscisic acid (ABA)** gây trạng thái ngủ của hạt, đóng khí khổng chống hạn.',
        ],
        formulas: [
          { label: 'Tỉ lệ Auxin / Cytokinin trong nuôi cấy mô', latex: '$\\frac{\\text{Auxin}}{\\text{Cytokinin}} > 1 \\to \\text{ra rễ};\\quad \\frac{\\text{Auxin}}{\\text{Cytokinin}} < 1 \\to \\text{ra chồi}$', note: 'Ứng dụng trực tiếp trong nhân giống vô tính in vitro!' },
          { label: 'Quang chu kì ra hoa', latex: '$\\text{Cây ngày ngắn: đêm dài } > \\text{tới hạn};\\quad \\text{Cây ngày dài: đêm ngắn } < \\text{tới hạn}$', note: 'Thực chất cây đo ĐỘ DÀI ĐÊM TỐI liên tục!' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c3-l1-d1',
            typeName: 'Dạng 1: Chọn đúng Hormone thực vật cho từng ứng dụng nông nghiệp',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc mục tiêu nông nghiệp: ra rễ $\\to$ Auxin; kéo dài thân/phá ngủ $\\to$ Gibberellin; nảy chồi $\\to$ Cytokinin; chín quả $\\to$ Ethylene; đóng khí khổng/ngủ hạt $\\to$ ABA.',
              'Liên hệ tỉ lệ Auxin/Cytokinin trong nuôi cấy mô.',
            ],
            examplePromptMd: 'Để làm chín nhanh chuối xanh, xoài xanh sau thu hoạch, nông dân thường dùng quả chín xếp chung hoặc xử lí loại hormone nào?',
            exampleSolutionMd: 'Quả chín giải phóng khí **Ethylene** — hormone thực vật dạng khí kích thích quá trình chín quả đồng loạt.',
            practiceItems: [
              {
                id: 'g11-sinh-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hormone thực vật nào tồn tại ở **thể khí**, có tác dụng thúc đẩy quá trình chín của quả? (Nhập `Ethylene`)',
                hintMd: 'Công thức hóa học là $\\ce{C2H4}$.',
                expectedAnswer: 'Ethylene',
                solutionMd: '**Ethylene** là hormone thực vật duy nhất ở trạng thái khí, kích thích chín quả và rụng lá.',
              },
              {
                id: 'g11-sinh-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Khi giâm cành hoa hồng, người trồng nhúng gốc cành vào dung dịch chứa hormone nào để kích thích nhanh ra rễ phụ? (Nhập `Auxin` hoặc `Ethylene`)',
                hintMd: 'Nhóm hormone điều hòa ưu thế đỉnh và kích thích phát sinh rễ.',
                expectedAnswer: 'Auxin',
                solutionMd: '**Auxin** (như NAA, IBA) kích thích hình thành rễ phụ khi giâm, chiết cành.',
              },
            ],
          },
          {
            id: 'g11-sinh-c3-l1-d2',
            typeName: 'Dạng 2: Giải thích kĩ thuật thắp đèn ban đêm (Quang chu kì) & Bấm ngọn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Thắp đèn ngắt quãng ban đêm phá vỡ độ dài đêm tối liên tục $\\Rightarrow$ kích thích **cây ngày dài** (như thanh long) ra hoa trái vụ, nhưng **ức chế** cây ngày ngắn (như cúc) ra hoa để kéo dài thân.',
              'Bấm ngọn làm mất nguồn sản sinh Auxin ở đỉnh $\\Rightarrow$ phá bỏ ưu thế đỉnh, chồi bên phát triển mạnh tạo nhiều hoa/quả.',
            ],
            examplePromptMd: 'Vì sao nhà vườn ở Bình Thuận, Long An thường thắp đèn chiếu sáng ban đêm cho vườn thanh long vào mùa đông?',
            exampleSolutionMd:
              'Thanh long là **cây ngày dài** (cần đêm ngắn hơn thời gian tới hạn để ra hoa). Mùa đông đêm dài nên thắp đèn ban đêm giúp cắt ngắn đêm tối liên tục, kích thích thanh long ra hoa trái vụ cho giá trị kinh tế cao.',
            practiceItems: [
              {
                id: 'g11-sinh-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hoa cúc là cây **ngày ngắn** (cần đêm dài để ra hoa). Người trồng hoa cúc thắp đèn vào ban đêm nhằm mục đích ngăn cây ra hoa sớm hay ép cây ra hoa ngay? (Nhập `ngăn` hoặc `ép`)',
                hintMd: 'Phá vỡ đêm dài làm cây ngày ngắn không ra hoa được, tập trung tăng chiều cao thân.',
                expectedAnswer: 'ngăn',
                solutionMd: 'Thắp đèn phá vỡ đêm dài giúp **ngăn** hoa cúc ra hoa sớm, giúp cành hoa cao khỏe rồi mới tắt đèn để hoa nở đúng dịp Tết.',
              },
              {
                id: 'g11-sinh-c3-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sinh trưởng thứ cấp (làm thân cây gỗ to dần theo đường kính) chỉ có ở thực vật Hai lá mầm nhờ hoạt động của loại mô phân sinh nào? (Nhập `bên` hoặc `lóng`)',
                hintMd: 'Gồm tầng sinh mạch và tầng sinh bần nằm dọc thân.',
                expectedAnswer: 'bên',
                solutionMd: 'Mô phân sinh **bên** tạo ra sinh trưởng thứ cấp giúp thân cây gỗ lớn dần về bề ngang.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Bảng 5 Hormone thực vật trong 1 câu',
          title: '**A**-rễ · **G**-cao · **C**-chồi · **E**-chín · **ABA**-ngủ!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đọc lại toàn bộ bảng chức năng 5 hormone.',
          proMd: 'Thuộc 5 cặp chữ cái: **A**uxin (ra rễ, đỉnh), **G**ibberellin (cao thân, phá ngủ), **C**ytokinin (nảy chồi), **E**thylene (chín quả), **ABA** (ngủ hạt, chống hạn)!',
          traps: [
            'Nhầm cây Một lá mầm (tre, lúa, dừa) có sinh trưởng thứ cấp (KHÔNG có mô phân sinh bên!).',
            'Lầm tưởng thắp đèn ban đêm làm cây ngày ngắn ra hoa sớm hơn (ngược lại: làm cây ngày ngắn CHẬM/KHÔNG ra hoa!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c3-l1-q1',
            questionMd: 'Loại hormone thực vật nào kích thích sự nảy mầm của hạt, kéo dài thân và tạo quả nho không hạt?',
            options: ['Abscisic acid', 'Ethylene', 'Gibberellin', 'Auxin'],
            correctIdx: 2,
            explainMd: 'Gibberellin (GA) thúc đẩy phân chia, kéo dài tế bào thân, phá trạng thái ngủ của hạt/củ và tạo quả không hạt.',
          },
        ],
      },
      {
        id: 'g11-sinh-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Sinh trưởng, Phát triển qua biến thái & Hormone ở động vật',
        titleCtst: 'Phát triển không/qua biến thái · Hormone điều hòa ở động vật',
        estimatedMinutes: 6,
        summaryBullets: [
          '**3 kiểu phát triển ở động vật:** Không qua biến thái (Người, Thú, Chim, Bò sát, Cá); Biến thái **hoàn toàn** (Bướm, Ruồi, Muỗi, Ếch — ấu trùng khác hẳn trưởng thành); Biến thái **không hoàn toàn** (Châu chấu, Gián, Cào cào — ấu trùng gần giống trưởng thành, lột xác nhiều lần).',
          '**Hormone ở ĐVCXS:** **GH** (tuyến yên — kích thích tăng trưởng xương, cơ: thiếu $\\to$ người bé nhỏ, thừa ở trẻ em $\\to$ khổng lồ); **Thyroxine** (tuyến giáp, chứa Iodine — tăng chuyển hóa, biến thái nòng nọc thành ếch); **Testosterone & Estrogen** (đặc điểm sinh dục thứ cấp tuổi dậy thì).',
          '**Hormone ở Côn trùng:** **Ecdysone** gây lột xác & hóa nhộng/bướm; **Juvenile** ở nồng độ cao giữ trạng thái ấu trùng (chỉ khi Juvenile giảm thấp, Ecdysone mới làm sâu hóa nhộng thành bướm!).',
        ],
        formulas: [
          { label: 'Cặp Hormone Côn trùng', latex: '$\\text{Ecdysone + Juvenile cao} \\to \\text{lột xác thành sâu lớn};\\quad \\text{Juvenile giảm} \\to \\text{hóa nhộng/bướm}$', note: 'Phối hợp hai hormone quyết định thời điểm hóa nhộng' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c3-l2-d1',
            typeName: 'Dạng 1: Phân biệt 3 kiểu phát triển & Chức năng hormone ở động vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra giai đoạn trung gian: có giai đoạn **nhộng** (hoặc nòng nọc sống nước $\\to$ ếch sống cạn) là biến thái hoàn toàn; không có nhộng mà lột xác lớn dần (châu chấu, gián) là biến thái không hoàn toàn.',
              'Gắn bệnh lí với tuyến nội tiết: Bướu cổ/đần độn trẻ em $\\to$ thiếu Iodine/Thyroxine; Lùn cân đối $\\to$ thiếu GH.',
            ],
            examplePromptMd: 'Xếp các loài sau vào 3 nhóm phát triển: Gà, Châu chấu, Bướm, Ếch, Người.',
            exampleSolutionMd:
              '• **Không qua biến thái:** Gà, Người.\n• **Biến thái hoàn toàn:** Bướm, Ếch.\n• **Biến thái không hoàn toàn:** Châu chấu.',
            practiceItems: [
              {
                id: 'g11-sinh-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Thiếu nguyên tố khoáng nào trong khẩu phần ăn dẫn đến tuyến giáp không tổng hợp đủ hormone Thyroxine, gây bệnh bướu cổ? (Nhập `Iodine`)',
                hintMd: 'Thường được bổ sung vào muối ăn hàng ngày.',
                expectedAnswer: 'Iodine',
                solutionMd: '**Iodine** ($\\ce{I2}$) là thành phần cấu tạo bắt buộc của hormone Thyroxine.',
              },
              {
                id: 'g11-sinh-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Phát triển ở châu chấu và gián thuộc kiểu biến thái hoàn toàn hay không hoàn toàn? (Nhập `hoàn toàn` hoặc `không hoàn toàn`)',
                hintMd: 'Châu chấu non có hình dạng gần giống trưởng thành, không qua giai đoạn nhộng.',
                expectedAnswer: 'không hoàn toàn',
                solutionMd: 'Châu chấu và gián phát triển qua biến thái **không hoàn toàn**.',
              },
            ],
          },
          {
            id: 'g11-sinh-c3-l2-d2',
            typeName: 'Dạng 2: Ứng dụng hormone trong chăn nuôi & Phòng trừ sâu hại',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tác động vào giai đoạn sâu bướm phá hoại mùa màng: phun chất tương tự **Juvenile** làm sâu không hóa nhộng thành bướm để sinh sản được.',
              'Tại tuổi dậy thì: Testosterone (nam) và Estrogen (nữ) làm tăng vọt chiều cao và xuất hiện đặc điểm sinh dục thứ cấp.',
            ],
            examplePromptMd: 'Vì sao khi cắt bỏ tuyến giáp của nòng nọc thì nòng nọc cứ lớn mãi mà không biến thái thành ếch được?',
            exampleSolutionMd:
              'Vì tuyến giáp tiết **Thyroxine** — hormone kích thích quá trình tiêu biến đuôi và biến thái của nòng nọc thành ếch. Mất tuyến giáp $\\Rightarrow$ thiếu Thyroxine nên quá trình biến thái dừng lại.',
            practiceItems: [
              {
                id: 'g11-sinh-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hormone tăng trưởng GH (kích thích phân chia tế bào và kéo dài xương ở tuổi dậy thì) do tuyến nội tiết nào tiết ra? (Nhập `tuyến yên` hoặc `tuyến giáp`)',
                hintMd: 'Nằm ở nền sọ, dưới vùng dưới đồi.',
                expectedAnswer: 'tuyến yên',
                solutionMd: 'Hormone GH (Growth Hormone) do thùy trước **tuyến yên** tiết ra.',
              },
              {
                id: 'g11-sinh-c3-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Ở côn trùng, để sâu bướm có thể biến thái thành nhộng và bướm trưởng thành thì nồng độ hormone Juvenile phải tăng cao hay giảm thấp? (Nhập `tăng` hoặc `giảm`)',
                hintMd: 'Juvenile ức chế quá trình biến đổi thành nhộng/bướm.',
                expectedAnswer: 'giảm',
                solutionMd: 'Nồng độ Juvenile phải **giảm** xuống dưới ngưỡng thì Ecdysone mới kích thích sâu hóa nhộng và bướm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Cặp đôi Ecdysone – Juvenile & GH – Thyroxine',
          title: 'Juvenile = "Giữ trẻ" (ức chế hóa bướm); Ecdysone = "Lột xác"!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đọc nhầm vai trò hai hormone côn trùng.',
          proMd: 'Trong tiếng Anh, *Juvenile* nghĩa là "tuổi thiếu niên" $\\Rightarrow$ nồng độ cao thì giữ nguyên làm sâu non; giảm đi mới "lớn" thành nhộng và bướm!',
          traps: [
            'Nhầm Ếch nhái là biến thái không hoàn toàn (Ếch nhái là biến thái **HOÀN TOÀN** vì nòng nọc có mang, đuôi khác hẳn ếch có phổi, 4 chân!).',
            'Nhầm GH do tuyến giáp tiết (GH do **tuyến yên**; Thyroxine mới do tuyến giáp!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c3-l2-q1',
            questionMd: 'Loại hormone nào sau đây kích thích biến thái ở lưỡng cư (nòng nọc thành ếch)?',
            options: ['GH', 'Thyroxine', 'Testosterone', 'Ecdysone'],
            correctIdx: 1,
            explainMd: 'Thyroxine do tuyến giáp tiết ra kích thích sự biến thái của nòng nọc thành ếch.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 4 ====================
  {
    id: 'g11-sinh-c4',
    grade: 11,
    semester: 2,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 4,
    titleKntt: 'Sinh sản ở sinh vật',
    titleCtst: 'Sinh sản ở thực vật và Sinh sản ở động vật',
    ctstRef: 'Chương 4 · CTST Sinh học 11',
    lessons: [
      {
        id: 'g11-sinh-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Sinh sản vô tính & Sinh sản hữu tính (Thụ tinh kép) ở thực vật',
        titleCtst: 'Sinh sản vô tính, Nhân giống · Thụ tinh kép & Hình thành hạt, quả',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Sinh sản vô tính ở thực vật:** Dựa trên nguyên phân $\\to$ con giống hệt mẹ; gồm sinh sản bào tử (rêu, dương xỉ) và sinh sản sinh dưỡng (thân củ, thân rễ, lá; nhân tạo: giâm, chiết, ghép, nuôi cấy mô tế bào — tạo cây sạch bệnh, giữ nguyên đặc tính quý).',
          '**Thụ tinh kép (chỉ có ở Thực vật Hạt kín):** Trong túi phôi có 2 lần thụ tinh đồng thời: (1) Tinh tử 1 ($n$) + Trứng ($n$) $\\to$ **Hợp tử ($2n$)** phát triển thành phôi; (2) Tinh tử 2 ($n$) + Nhân cực ($2n$) $\\to$ **Nội nhũ ($3n$)** nuôi phôi.',
          '**Hình thành hạt và quả:** Noãn đã thụ tinh phát triển thành **hạt**; bầu nhụy phát triển thành **quả** (quả không hạt hình thành khi bầu nhụy phát triển không qua thụ tinh hoặc xử lí Auxin/Gibberellin).',
        ],
        formulas: [
          { label: 'Thụ tinh kép ở Thực vật Hạt kín', latex: '$n + n \\to \\text{Hợp tử } (2n);\\quad n + 2n \\to \\text{Nội nhũ } (3n)$', note: 'Đảm bảo chất dinh dưỡng dự trữ cho phôi phát triển' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c4-l1-d1',
            typeName: 'Dạng 1: So sánh các phương pháp nhân giống vô tính & Thụ tinh kép',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân biệt ưu điểm từng phương pháp: Chiết/ghép nhanh ra quả ở cây ăn quả thân gỗ; Nuôi cấy mô nhân nhanh số lượng cực lớn và sạch virus.',
              'Xác định bộ nhiễm sắc thể trong thụ tinh kép: phôi ($2n$), nội nhũ ($3n$), vỏ hạt ($2n$ của mẹ).',
            ],
            examplePromptMd: 'Một loài thực vật Hạt kín có bộ nhiễm sắc thể lưỡng bội $2n = 24$. Xác định số lượng nhiễm sắc thể trong tế bào phôi và tế bào nội nhũ của hạt.',
            exampleSolutionMd:
              '• Tế bào phôi ($2n$) có **24** nhiễm sắc thể.\n• Tế bào nội nhũ ($3n = 3\\cdot 12$) có **36** nhiễm sắc thể.',
            practiceItems: [
              {
                id: 'g11-sinh-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ở cây lúa có bộ NST $2n = 24$. Tế bào **nội nhũ** ($3n$) được tạo ra từ quá trình thụ tinh kép chứa bao nhiêu nhiễm sắc thể?',
                hintMd: '$n = 12 \\Rightarrow 3n = 3\\cdot 12$.',
                expectedAnswer: '36',
                solutionMd: 'Nội nhũ là thể tam bội $3n = 3\\cdot 12 = \\mathbf{36}$ nhiễm sắc thể.',
              },
              {
                id: 'g11-sinh-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Sau khi thụ tinh ở thực vật có hoa, bộ phận nào của hoa phát triển thành **quả**? (Nhập `bầu nhụy` hoặc `noãn`)',
                hintMd: 'Noãn thành hạt, còn bộ phận bao bọc noãn thành quả.',
                expectedAnswer: 'bầu nhụy',
                solutionMd: '**Bầu nhụy** dày lên chứa chất dinh dưỡng phát triển thành quả (còn noãn phát triển thành hạt).',
              },
            ],
          },
          {
            id: 'g11-sinh-c4-l1-d2',
            typeName: 'Dạng 2: Ứng dụng thực tiễn nhân giống cây trồng (Ghép, Nuôi cấy mô)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Trong phương pháp ghép cành: chọn gốc ghép có bộ rễ khỏe, chống chịu tốt; chọn cành ghép từ cây mẹ cho quả ngon, năng suất cao.',
              'Giải thích cơ sở tế bào học của nuôi cấy mô: **tính toàn năng của tế bào** thực vật + quá trình nguyên phân.',
            ],
            examplePromptMd: 'Vì sao khi nhân giống cây cam, bưởi ngon người ta ưu tiên chiết cành hoặc ghép cành thay vì gieo hạt?',
            exampleSolutionMd:
              'Gieo hạt (sinh sản hữu tính) làm phân li tính trạng (con không giữ nguyên phẩm chất ngon của cây mẹ) và lâu ra quả; còn chiết/ghép (sinh sản vô tính) giữ nguyên 100% đặc tính tốt và rút ngắn thời gian thu hoạch.',
            practiceItems: [
              {
                id: 'g11-sinh-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cơ sở sinh học của phương pháp nuôi cấy mô tế bào thực vật *in vitro* là quá trình nguyên phân và tính gì của tế bào? (Nhập `toàn năng`)',
                hintMd: 'Khả năng một tế bào phát triển thành cơ thể hoàn chỉnh.',
                expectedAnswer: 'toàn năng',
                solutionMd: 'Dựa trên tính **toàn năng** của tế bào thực vật.',
              },
              {
                id: 'g11-sinh-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong quá trình thụ tinh kép ở một noãn của thực vật Hạt kín, có bao nhiêu giao tử đực (tinh tử) cùng tham gia thụ tinh?',
                hintMd: '1 tinh tử kết hợp với trứng, 1 tinh tử kết hợp với nhân cực.',
                expectedAnswer: '2',
                solutionMd: 'Có **2** tinh tử cùng tham gia thụ tinh kép (một tạo hợp tử $2n$, một tạo nội nhũ $3n$).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Cặp ghép chữ "Noãn – Hạt · Bầu – Quả"',
          title: 'Nhớ bộ 3: **Noãn $\\to$ Hạt**, **Bầu nhụy $\\to$ Quả**, **Nội nhũ $= 3n$**!',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Lẫn lộn nguồn gốc của hạt, quả và số NST nội nhũ.',
          proMd: 'Chỉ duy nhất **Thực vật Hạt kín** mới có thụ tinh kép (tạo nội nhũ $3n$); và trong sinh sản vô tính KHÔNG có giảm phân hay thụ tinh nên con giống hệt mẹ!',
          traps: [
            'Cho rằng tế bào nội nhũ là $2n$ (SAI — nội nhũ Hạt kín luôn là **$3n$**!).',
            'Nhầm sinh sản bằng bào tử ở dương xỉ là sinh sản hữu tính (đó là sinh sản VÔ TÍNH!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c4-l1-q1',
            questionMd: 'Thụ tinh kép là đặc trưng **chỉ có** ở nhóm thực vật nào sau đây?',
            options: ['Rêu', 'Dương xỉ', 'Thực vật Hạt trần', 'Thực vật Hạt kín'],
            correctIdx: 3,
            explainMd: 'Thụ tinh kép chỉ có ở Thực vật Hạt kín (thực vật có hoa).',
          },
        ],
      },
      {
        id: 'g11-sinh-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Sinh sản ở động vật & Cơ chế điều hòa sinh tinh – sinh trứng',
        titleCtst: 'Sinh sản vô tính – hữu tính ở động vật & Cơ chế điều hòa nội tiết',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Các hình thức sinh sản ở động vật:** Vô tính (phân đôi, nảy chồi ở thủy tức, phân mảnh ở giun dẹp, trinh sinh ở ong/kiến); Hữu tính (thụ tinh ngoài ở cá/ếch vs thụ tinh trong ở bò sát/chim/thú — hiệu suất thụ tinh cao hơn; đẻ trứng vs đẻ con).',
          '**Cơ chế điều hòa sinh tinh & sinh trứng (Trục Dưới đồi – Tuyến yên – Tuyến sinh dục):** Vùng dưới đồi tiết **GnRH** $\\to$ Tuyến yên tiết **FSH** và **LH**:',
          '• **Ở nam:** FSH kích thích ống sinh tinh sản sinh tinh trùng; LH kích thích tế bào Leydig tiết **Testosterone**. • **Ở nữ:** FSH kích thích nang trứng phát triển tiết **Estrogen**; LH gây **rụng trứng** và tạo **thể vàng** tiết **Progesterone** (cơ chế liên hệ ngược âm khi hormone sinh dục cao!).',
        ],
        formulas: [
          { label: 'Trục điều hòa nội tiết sinh sản', latex: '$\\text{Dưới đồi (GnRH)} \\to \\text{Tuyến yên (FSH, LH)} \\to \\text{Tinh hoàn / Buồng trứng}$', note: 'Testosterone, Estrogen, Progesterone cao sẽ ức chế ngược Dưới đồi & Tuyến yên!' },
        ],
        problemTypes: [
          {
            id: 'g11-sinh-c4-l2-d1',
            typeName: 'Dạng 1: Phân tích trục điều hòa sinh tinh – sinh trứng & Cơ chế tránh thai',
            level: 'THONG_HIEU',
            methodSteps: [
              'Gắn chức năng từng hormone: **FSH** (phát triển ống sinh tinh / nang trứng), **LH** (tiết Testosterone / kích thích rụng trứng + tạo thể vàng), **Progesterone** (dày niêm mạc tử cung giữ thai).',
              'Cơ chế thuốc tránh thai hàng ngày chứa Estrogen + Progesterone nhân tạo: gây **liên hệ ngược âm** ức chế tiết GnRH, FSH, LH $\\Rightarrow$ trứng không chín và không rụng!',
            ],
            examplePromptMd: 'Giải thích cơ chế khoa học của viên thuốc tránh thai hàng ngày (chứa Progesterone và Estrogen).',
            exampleSolutionMd:
              'Nồng độ Progesterone và Estrogen trong máu luôn được duy trì ở mức cao $\\Rightarrow$ gây **liên hệ ngược âm** lên vùng dưới đồi và tuyến yên $\\Rightarrow$ ức chế tiết GnRH, FSH, LH $\\Rightarrow$ nang trứng không phát triển và không rụng trứng nên không thể thụ tinh.',
            practiceItems: [
              {
                id: 'g11-sinh-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hormone nào của tuyến yên đạt đỉnh ở giữa chu kì kinh nguyệt, trực tiếp kích thích **rụng trứng** và hình thành thể vàng? (Nhập `LH` hoặc `FSH`)',
                hintMd: 'Luteinizing Hormone (hormone tạo thể vàng).',
                expectedAnswer: 'LH',
                solutionMd: 'Hormone **LH** tăng vọt kích thích trứng chín rụng khỏi buồng trứng và chuyển vỏ nang thành thể vàng.',
              },
              {
                id: 'g11-sinh-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Thể vàng ở buồng trứng tiết ra hormone chủ yếu nào giúp làm dày niêm mạc tử cung để chuẩn bị đón phôi làm tổ? (Nhập `Progesterone` hoặc `Testosterone`)',
                hintMd: 'Hormone duy trì thai kì.',
                expectedAnswer: 'Progesterone',
                solutionMd: 'Thể vàng tiết **Progesterone** (và Estrogen) làm dày niêm mạc tử cung nuôi phôi.',
              },
            ],
          },
          {
            id: 'g11-sinh-c4-l2-d2',
            typeName: 'Dạng 2: Ứng dụng sinh sản động vật & Sinh sản vô tính (Trinh sinh)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Ở loài ong mật (trinh sinh): trứng không thụ tinh ($n$) phát triển thành **ong đực** ($n$); trứng thụ tinh ($2n$) phát triển thành ong thợ hoặc ong chúa ($2n$).',
              'Thụ tinh trong ống nghiệm (IVF): cho trứng và tinh trùng thụ tinh ngoài cơ thể rồi cấy phôi vào tử cung người mẹ.',
            ],
            examplePromptMd: 'Ở ong mật ($2n = 32$), trứng không được thụ tinh phát triển thành ong đực. Tế bào sinh dưỡng của ong đực có bao nhiêu nhiễm sắc thể?',
            exampleSolutionMd: 'Ong đực hình thành bằng trinh sinh từ trứng đơn bội nên có $n = \\mathbf{16}$ nhiễm sắc thể.',
            practiceItems: [
              {
                id: 'g11-sinh-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ở loài ong mật có $2n = 32$, ong thợ (cái) phát triển từ trứng đã thụ tinh, còn ong đực phát triển từ trứng không thụ tinh. Tế bào cơ thể ong đực có bao nhiêu nhiễm sắc thể?',
                hintMd: 'Ong đực mang bộ đơn bội $n$.',
                expectedAnswer: '16',
                solutionMd: 'Tế bào ong đực đơn bội $n = 32 / 2 = \\mathbf{16}$ nhiễm sắc thể.',
              },
              {
                id: 'g11-sinh-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Ở người, $1$ tế bào sinh trứng trải qua giảm phân bình thường tạo ra bao nhiêu tế bào trứng có khả năng thụ tinh?',
                hintMd: 'Khác với tế bào sinh tinh (tạo 4 tinh trùng), giảm phân ở nữ tạo 1 trứng lớn và 3 thể cực tiêu biến.',
                expectedAnswer: '1',
                solutionMd: '$1$ tế bào sinh trứng giảm phân chỉ tạo **1** tế bào trứng lớn (tập trung tối đa chất dinh dưỡng) và $3$ thể cực.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 10s · Cặp FSH – LH dễ nhớ nhất hành tinh',
          title: '**FSH** = "Phát triển nang trứng / ống sinh tinh"; **LH** = "Làm rụng trứng / Leydig"!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Đọc sơ đồ mũi tên ngược xuôi dễ nhầm lẫn FSH và LH.',
          proMd: 'Nhớ mẹo chữ cái đầu: **L**H tác động lên tế bào **L**eydig (nam) và **L**àm rụng trứng + tạo thể vàng (nữ); **F**SH giúp **F**orm (phát triển) nang trứng và tinh trùng!',
          traps: [
            'Nhầm GnRH do tuyến yên tiết ra (GnRH do **vùng dưới đồi** tiết; tuyến yên tiết FSH và LH!).',
            'Nhầm thụ tinh ngoài có hiệu suất cao hơn thụ tinh trong (thụ tinh trong cao hơn nhiều do ít bị môi trường nước rửa trôi!).',
          ],
        },
        quickChecks: [
          {
            id: 'g11-sinh-c4-l2-q1',
            questionMd: 'Ở nam giới, nếu tiêm bổ sung Testosterone liều cao kéo dài từ bên ngoài sẽ gây hậu quả gì lên trục nội tiết?',
            options: [
              'Kích thích tuyến yên tăng tiết mạnh FSH và LH',
              'Gây ức chế ngược lên vùng dưới đồi và tuyến yên làm giảm FSH, LH và giảm sinh tinh',
              'Không ảnh hưởng đến hoạt động của tuyến yên',
              'Làm tăng kích thước tinh hoàn',
            ],
            correctIdx: 1,
            explainMd: 'Testosterone ngoại sinh cao gây liên hệ ngược âm, ức chế vùng dưới đồi và tuyến yên giảm tiết GnRH, FSH, LH dẫn đến suy giảm sinh tinh.',
          },
        ],
      },
    ],
  },
]
