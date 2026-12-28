import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_7_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 7 ====================
  {
    id: 'g7-toan-c1',
    grade: 7,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Số hữu tỉ · Số thực & Tỉ lệ thức',
    titleCtst: 'Số hữu tỉ · Số thực · Các đại lượng tỉ lệ',
    ctstRef: 'Chương 1, 2 & 6 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-1-1',
        lessonNumber: 1,
        titleKntt: 'Số hữu tỉ, Giá trị tuyệt đối & Căn bậc hai số học',
        titleCtst: 'Số thực, Giá trị tuyệt đối & Phép tính lũy thừa',
        estimatedMinutes: 3,
        summaryBullets: [
          'Giá trị tuyệt đối $|x| \\ge 0$ với mọi $x$: nếu $|x| = a$ ($a > 0$) thì $x = a$ **hoặc** $x = -a$.',
          'Căn bậc hai số học của $a \\ge 0$ là số **không âm** $x$ sao cho $x^2 = a$, kí hiệu $\\sqrt{a}$.',
          'Lũy thừa của lũy thừa: $(x^m)^n = x^{m \\cdot n}$.',
        ],
        formulas: [
          { label: 'Phương trình trị tuyệt đối', latex: '$|A| = m\\; (m > 0) \\Leftrightarrow A = m\\text{ hoặc }A = -m$', note: 'Luôn chia 2 trường hợp!' },
          { label: 'Căn bậc hai số học', latex: '$\\sqrt{a^2} = |a|$', note: 'Không bao giờ ra số âm' },
        ],
        problemTypes: [
          {
            id: 'g7-t1-d1',
            typeName: 'Dạng 1: Tìm x chứa giá trị tuyệt đối',
            methodSteps: ['Cô lập $|A|$ về một vế.', 'Xét $m > 0 \\Rightarrow$ chia 2 trường hợp $A = m$ và $A = -m$.'],
            examplePromptMd: 'Tìm $x$ biết: $|x - \\frac{1}{2}| + \\frac{3}{4} = \\frac{5}{4}$.',
            exampleSolutionMd:
              '$|x - \\frac{1}{2}| = \\frac{5}{4} - \\frac{3}{4} = \\frac{1}{2}$.\n• TH1: $x - \\frac{1}{2} = \\frac{1}{2} \\Rightarrow x = 1$.\n• TH2: $x - \\frac{1}{2} = -\\frac{1}{2} \\Rightarrow x = 0$.\nVậy $x \\in \\{0; 1\\}$.',
          },
          {
            id: 'g7-t1-d2',
            typeName: 'Dạng 2: Toán chia tỉ lệ dùng dãy tỉ số bằng nhau',
            methodSteps: [
              'Đặt 3 đại lượng là $x, y, z$ và lập dãy $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}$.',
              'Áp dụng tính chất dãy tỉ số bằng nhau: $= \\frac{x + y + z}{a + b + c}$.',
            ],
            examplePromptMd:
              'Ba lớp 7A, 7B, 7C quyên góp được tổng cộng $180$ quyển sách tỉ lệ với $2 : 3 : 4$. Tính số sách mỗi lớp.',
            exampleSolutionMd:
              'Gọi số sách 3 lớp là $x, y, z$ ($x,y,z \\in \\mathbb{N}^*$).\nTa có $\\frac{x}{2} = \\frac{y}{3} = \\frac{z}{4} = \\frac{x+y+z}{2+3+4} = \\frac{180}{9} = 20$.\n$\\Rightarrow x = 40,\\; y = 60,\\; z = 80$ (quyển).',
          },
        ],
        trick: {
          tag: 'Mẹo Lớp 7',
          title: 'Phân biệt Tỉ lệ thuận vs Tỉ lệ nghịch trong 5 giây',
          standardTime: '3 phút',
          proTime: '5 giây',
          standardMd: 'Lập nhầm tỉ số $\\frac{x}{a}$ cho bài toán năng suất / số công nhân hoàn thành công việc.',
          proMd: '**Cùng tăng/cùng giảm** (số sách & tiền) → Tỉ lệ thuận ($\\frac{x}{a} = \\frac{y}{b}$).\n**Cái này tăng, cái kia giảm** (nhiều công nhân hơn → ít ngày hơn) → **Tỉ lệ nghịch ($a\\cdot x = b\\cdot y$)**!',
          traps: ['Giải $|x - 2| = 3$ mà chỉ lấy $x = 5$, bỏ quên nghiệm $x = -1$.'],
        },
        quickChecks: [
          {
            id: 'g7-t1-q1',
            questionMd: 'Tìm $x$ biết $\\frac{x}{3} = \\frac{y}{5}$ và $x + y = 32$:',
            options: ['$x = 12$', '$x = 20$', '$x = 15$', '$x = 10$'],
            correctIdx: 0,
            explainMd: '$\\frac{x}{3} = \\frac{y}{5} = \\frac{32}{8} = 4 \\Rightarrow x = 3 \\cdot 4 = 12$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-toan-c2',
    grade: 7,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Góc song song & Các trường hợp bằng nhau của Tam giác',
    titleCtst: 'Đường thẳng song song · Tam giác bằng nhau · Tam giác cân',
    ctstRef: 'Chương 4 & 8 · CTST Toán 7',
    lessons: [
      {
        id: 'g7-toan-2-1',
        lessonNumber: 1,
        titleKntt: '3 Trường hợp bằng nhau của Tam giác (c.c.c · c.g.c · g.c.g)',
        titleCtst: 'Chứng minh hai tam giác bằng nhau & Tam giác cân',
        estimatedMinutes: 3,
        summaryBullets: [
          'Tổng 3 góc trong một tam giác luôn bằng $180^\\circ$; góc ngoài bằng tổng 2 góc trong không kề nó.',
          '3 trường hợp bằng nhau chuẩn: **c.c.c**, **c.g.c** (góc xen giữa 2 cạnh!), **g.c.g** (cạnh xen giữa 2 góc!).',
          'Tam giác vuông có thêm 2 trường hợp đặc biệt: **Cạnh huyền – Góc nhọn** và **Cạnh huyền – Cạnh góc vuông**.',
        ],
        formulas: [
          { label: 'Tổng 3 góc', latex: '$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$', note: 'Áp dụng mọi tam giác' },
          { label: 'Tam giác cân tại A', latex: '$AB = AC \\Leftrightarrow \\widehat{B} = \\widehat{C}$', note: 'Đường cao đồng thời là trung tuyến, phân giác' },
        ],
        problemTypes: [
          {
            id: 'g7-t2-d1',
            typeName: 'Dạng 1: Chứng minh 2 đoạn thẳng / 2 góc bằng nhau qua 2 tam giác bằng nhau',
            methodSteps: [
              'Chọn 2 tam giác chứa 2 đoạn thẳng (hoặc 2 góc) cần chứng minh.',
              'Liệt kê đúng 3 yếu tố (nhớ kiểm tra cạnh/góc xen giữa) → kết luận viết đúng thứ tự đỉnh tương ứng!',
            ],
            examplePromptMd:
              'Cho $\\triangle ABC$ cân tại $A$, $M$ là trung điểm $BC$. Chứng minh $\\triangle ABM = \\triangle ACM$ và $AM \\perp BC$.',
            exampleSolutionMd:
              'Xét $\\triangle ABM$ và $\\triangle ACM$ có:\n• $AB = AC$ ($\\triangle ABC$ cân tại $A$)\n• $BM = CM$ ($M$ là trung điểm $BC$)\n• $AM$ là cạnh chung\n$\\Rightarrow \\triangle ABM = \\triangle ACM$ (c.c.c).\nSuy ra $\\widehat{AMB} = \\widehat{AMC}$ (2 góc tương ứng), mà $\\widehat{AMB} + \\widehat{AMC} = 180^\\circ$ (kề bù) $\\Rightarrow \\widehat{AMB} = 90^\\circ \\Rightarrow AM \\perp BC$.',
          },
        ],
        trick: {
          tag: 'Mẹo Hình 7',
          title: 'Tuyệt chiêu tránh lỗi c.c.g (KHÔNG có trường hợp c.c.g!)',
          standardTime: '4 phút',
          proTime: '15 giây',
          standardMd: 'Thấy 2 cạnh và 1 góc bất kì bằng nhau liền ghi (c.g.c) → sai toàn bộ bài chứng minh.',
          proMd: 'Vẽ đậm 2 cạnh trên hình: góc phải nằm **kẹp giữa đúng 2 cạnh đó** mới là (c.g.c)!',
          traps: ['Viết sai thứ tự đỉnh tương ứng của hai tam giác bằng nhau khiến suy ra sai cạnh tương ứng.'],
        },
        quickChecks: [
          {
            id: 'g7-t2-q1',
            questionMd: 'Tam giác $ABC$ cân tại $A$ có $\\widehat{A} = 40^\\circ$. Số đo góc $\\widehat{B}$ bằng:',
            options: ['$40^\\circ$', '$70^\\circ$', '$100^\\circ$', '$140^\\circ$'],
            correctIdx: 1,
            explainMd: '$\\widehat{B} = \\widehat{C} = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ$.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 7 ====================
  {
    id: 'g7-van-c1',
    grade: 7,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu Thơ 4–5 chữ & Viết bài văn Nghị luận đời sống',
    titleCtst: 'Tiếng nói của vạn vật · Bài văn Nghị luận & Biểu cảm',
    ctstRef: 'Bài 1–5 · CTST Ngữ văn 7',
    lessons: [
      {
        id: 'g7-van-1-1',
        lessonNumber: 1,
        titleKntt: 'Phân biệt Lý lẽ – Bằng chứng & Cách viết Nghị luận Lớp 7',
        titleCtst: 'Cấu trúc bài văn Nghị luận về một vấn đề trong đời sống',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Lý lẽ:** Cách giải thích, lập luận logic của người viết (trả lời câu hỏi *Vì sao?*).',
          '**Bằng chứng:** Nhân vật, sự việc, số liệu có thật trong đời sống để chứng minh lý lẽ là đúng.',
          'Bố cục 3 phần rõ ràng: **Mở bài** (nêu vấn đề + ý kiến) → **Thân bài** (2–3 luận điểm kèm bằng chứng) → **Kết bài** (khẳng định & rút bài học).',
        ],
        formulas: [
          { label: 'Công thức 1 Luận điểm', latex: '$\\text{Câu chủ đề} + \\text{Lý lẽ (Vì sao?)} + \\text{Bằng chứng thật}$', note: 'Không viết luận điểm suông thiếu dẫn chứng' },
        ],
        problemTypes: [
          {
            id: 'g7-v1-d1',
            typeName: 'Dạng 1: Trình bày ý kiến tán thành / phản đối về thói quen học tập',
            methodSteps: ['Nêu rõ thái độ (tán thành hay phản đối) ngay ở mở bài.', 'Đưa ít nhất 2 lý lẽ thuyết phục + 1 dẫn chứng thực tế.'],
            examplePromptMd: 'Lập dàn ý bài văn nghị luận về ý kiến: *"Tự học là chìa khóa quan trọng nhất giúp học sinh tiến bộ."*',
            exampleSolutionMd:
              '• **Mở bài:** Nêu ý kiến và khẳng định hoàn toàn tán thành.\n• **Thân bài:** (1) Giải thích tự học là chủ động tìm tòi, ôn luyện; (2) Lý lẽ 1: Giúp hiểu sâu nhớ lâu (dẫn chứng tự luyện đề); (3) Lý lẽ 2: Rèn tính tự lập, chủ động thời gian; (4) Mở rộng: Phê phán thói quen ỷ lại, chép bài mẫu.\n• **Kết bài:** Khẳng định giá trị và cam kết tự học mỗi ngày.',
          },
        ],
        trick: {
          tag: 'Mẹo Văn 7',
          title: 'Dùng từ nối lập luận để bài văn sắc bén ngay lập tức',
          standardTime: 'Viết rời rạc',
          proTime: 'Mạch lạc 8.5+',
          standardMd: 'Lặp đi lặp lại từ *"Và...", "Ngoài ra..."* đầu mọi đoạn.',
          proMd: 'Dùng bộ từ nối nâng cấp: *"Trước hết...", "Không chỉ dừng lại ở đó...", "Nhìn từ góc độ ngược lại...", "Từ những lí lẽ trên..."*.',
          traps: ['Biến bài nghị luận thành bài kể chuyện dài dòng mà không có lý lẽ phân tích.'],
        },
        quickChecks: [
          {
            id: 'g7-v1-q1',
            questionMd: 'Yếu tố nào dùng để xác thực, chứng minh cho lý lẽ trong bài nghị luận?',
            options: ['Cảm thán', 'Bằng chứng (dẫn chứng)', 'Miêu tả ngoại hình', 'Ngôi kể'],
            correctIdx: 1,
            explainMd: '**Bằng chứng** (sự kiện, số liệu, tấm gương có thật) giúp lý lẽ trở nên thuyết phục.',
          },
        ],
      },
    ],
  },
  // ==================== KHTN 7 ====================
  {
    id: 'g7-khtn-c1',
    grade: 7,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 1,
    titleKntt: 'Tốc độ · Đồ thị s–t & Phản xạ ánh sáng (KHTN 7 · Vật lí)',
    titleCtst: 'Tốc độ chuyển động · Âm thanh & Ánh sáng',
    ctstRef: 'Chủ đề 3–5 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-ly-1',
        lessonNumber: 1,
        titleKntt: 'Công thức Tốc độ $v = s/t$ & Đổi đơn vị $\\text{km/h} \\leftrightarrow \\text{m/s}$',
        titleCtst: 'Tốc độ & Đồ thị quãng đường – thời gian',
        estimatedMinutes: 3,
        summaryBullets: [
          'Công thức: $v = \\frac{s}{t}$ ($s$: quãng đường, $t$: thời gian, $v$: tốc độ).',
          'Đổi đơn vị cực nhanh: $\\text{km/h} \\xrightarrow{: 3{,}6} \\text{m/s}$ và $\\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$.',
          'Trên đồ thị $(s, t)$: đường nằm ngang nghĩa là vật **đứng yên** ($s$ không đổi).',
        ],
        formulas: [
          { label: 'Tốc độ', latex: '$v = \\frac{s}{t};\\; s = v\\cdot t;\\; t = \\frac{s}{v}$', note: 'Tam giác công thức s trên, v-t dưới' },
          { label: 'Đổi tốc độ', latex: '$1\\text{ m/s} = 3{,}6\\text{ km/h}$', note: 'VD: 36 km/h = 10 m/s' },
        ],
        problemTypes: [
          {
            id: 'g7-ly-d1',
            typeName: 'Dạng 1: Tính tốc độ & So sánh chuyển động khác đơn vị',
            methodSteps: ['Đổi cả hai tốc độ về cùng 1 đơn vị ($\\text{m/s}$ hoặc $\\text{km/h}$).', 'So sánh trực tiếp.'],
            examplePromptMd: 'Một xe máy đi quãng đường $18\\text{ km}$ hết $30\\text{ phút}$. Tính tốc độ xe theo $\\text{km/h}$ và $\\text{m/s}$.',
            exampleSolutionMd:
              'Đổi $t = 30\\text{ phút} = 0{,}5\\text{ h}$.\n$v = \\frac{18}{0{,}5} = 36\\text{ km/h} = \\frac{36}{3{,}6} = 10\\text{ m/s}$.',
          },
        ],
        trick: {
          tag: 'Mẹo đổi tốc độ 3 giây',
          title: 'Nhớ hệ số $3{,}6$: Lớn (km/h) → Nhỏ (m/s) thì CHIA $3{,}6$',
          standardTime: '2 phút',
          proTime: '3 giây',
          standardMd: 'Đổi $1\\text{ km} = 1000\\text{ m}$ rồi chia $3600\\text{ s}$ mỗi lần làm bài.',
          proMd: 'Thuộc ngay 3 cặp vàng: $18\\text{ km/h} = 5\\text{ m/s}$; $36\\text{ km/h} = 10\\text{ m/s}$; $72\\text{ km/h} = 20\\text{ m/s}$!',
          traps: ['Lấy $30\\text{ phút}$ thay thẳng vào $t = 30$ khi $s$ đang là $\\text{km}$!'],
        },
        quickChecks: [
          {
            id: 'g7-ly-q1',
            questionMd: 'Tốc độ $54\\text{ km/h}$ đổi sang $\\text{m/s}$ bằng:',
            options: ['$10\\text{ m/s}$', '$15\\text{ m/s}$', '$20\\text{ m/s}$', '$5{,}4\\text{ m/s}$'],
            correctIdx: 1,
            explainMd: '$54 : 3{,}6 = 15\\text{ m/s}$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-khtn-c2',
    grade: 7,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 2,
    titleKntt: 'Nguyên tử · Bảng tuần hoàn & Công thức Hóa học (KHTN 7 · Hóa)',
    titleCtst: 'Nguyên tử, Phân tử, Hóa trị & Lập CTHH (IUPAC)',
    ctstRef: 'Chủ đề 1–2 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-hoa-1',
        lessonNumber: 1,
        titleKntt: 'Quy tắc Hóa trị & Tính Phần trăm nguyên tố (IUPAC)',
        titleCtst: 'Lập Công thức hóa học nhanh theo Quy tắc hóa trị',
        estimatedMinutes: 3,
        summaryBullets: [
          'Nguyên tử gồm **hạt nhân** (proton `+`, neutron không mang điện) và **vỏ** (electron `-`); số $p = $ số $e$.',
          'Quy tắc hóa trị cho hợp chất $A_x^a B_y^b$: $x \\cdot a = y \\cdot b$.',
          'Phần trăm khối lượng nguyên tố $A$: $\\%A = \\frac{x \\cdot \\text{KLNT}(A)}{\\text{KLPT}} \\cdot 100\\%$.',
        ],
        formulas: [
          { label: 'Quy tắc hóa trị', latex: '$x \\cdot a = y \\cdot b \\Rightarrow \\frac{x}{y} = \\frac{b}{a}$', note: 'Đặt chéo hóa trị đã rút gọn' },
        ],
        iupacTerms: [
          { formula: 'Al₂O₃', iupacName: 'Aluminium oxide', phonetic: '/ˌæljʊˈmɪniəm ˈɒksaɪd/', viName: 'Nhôm oxit (Al hóa trị III, O hóa trị II)' },
          { formula: 'CaO', iupacName: 'Calcium oxide', phonetic: '/ˈkælsiəm ˈɒksaɪd/', viName: 'Vôi sống (Ca II, O II)' },
        ],
        problemTypes: [
          {
            id: 'g7-hoa-d1',
            typeName: 'Dạng 1: Lập công thức hóa học khi biết hóa trị',
            methodSteps: ['Viết dạng $A_x B_y$, ghi hóa trị lên đầu.', 'Đổi chéo $x = b, y = a$ rồi rút gọn tối giản.'],
            examplePromptMd: 'Lập CTHH của hợp chất tạo bởi Aluminium (Al, hóa trị III) và Oxygen (O, hóa trị II), tính khối lượng phân tử ($\\text{Al}=27, \\text{O}=16$).',
            exampleSolutionMd:
              'Đặt chéo hóa trị: $\\text{Al}_2\\text{O}_3$.\nKhối lượng phân tử: $2 \\cdot 27 + 3 \\cdot 16 = 54 + 48 = 102\\text{ amu}$.',
          },
        ],
        trick: {
          tag: 'Mẹo Hóa 7',
          title: 'Đặt chéo rút gọn lập CTHH trong 3 giây',
          standardTime: '2 phút',
          proTime: '3 giây',
          standardMd: 'Quên rút gọn tỉ lệ như $\\text{Ca}_2\\text{O}_2$ hoặc $\\text{C}_2\\text{O}_4$.',
          proMd: 'Đặt chéo xong **nhìn xem 2 chỉ số có chia hết cho 2 không**: $\\text{Ca}_2\\text{O}_2 \\to \\text{CaO}$; $\\text{C}_2\\text{O}_4 \\to \\text{CO}_2$!',
          traps: ['Viết nhầm $\\text{Al}_3\\text{O}_2$ do quên đổi chéo hóa trị.'],
        },
        quickChecks: [
          {
            id: 'g7-hoa-q1',
            questionMd: 'Hợp chất tạo bởi Sulfur hóa trị VI và Oxygen (hóa trị II) có CTHH là:',
            options: ['$\\ce{SO2}$', '$\\ce{SO3}$', '$\\ce{S2O6}$', '$\\ce{S3O}$'],
            correctIdx: 1,
            explainMd: 'Đặt chéo $\\text{S}_2\\text{O}_6$, rút gọn cho 2 ra $\\ce{SO3}$ (Sulfur trioxide).',
          },
        ],
      },
    ],
  },
]
