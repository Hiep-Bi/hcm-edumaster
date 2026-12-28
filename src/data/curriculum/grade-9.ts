import type { CurriculumChapter } from '@/types/curriculum'

export const GRADE_9_CURRICULUM: CurriculumChapter[] = [
  // ==================== TOÁN 9 (TRỌNG ĐIỂM TUYỂN SINH 10 TP.HCM 2027) ====================
  {
    id: 'g9-toan-c1',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Căn bậc hai · Hệ phương trình & Toán thực tế (Bài 4 & Bài 6 TP.HCM)',
    titleCtst: 'Phương trình, Hệ phương trình · BPT & Căn bậc hai (CTST Tập 1)',
    ctstRef: 'Chương 1–3 · CTST Toán 9 Tập 1',
    lessons: [
      {
        id: 'g9-toan-1-1',
        lessonNumber: 1,
        titleKntt: 'Căn thức · Biểu thức theo ẩn x · Hệ phương trình & BPT thực tế TP.HCM',
        titleCtst: 'Rút gọn căn thức · Hệ PT 2 ẩn & Bất phương trình thực tế',
        estimatedMinutes: 4,
        summaryBullets: [
          'Bám sát **Bài 4 (1,5đ)** và **Bài 6 (1,0đ)** cấu trúc Tuyển sinh 10 TP.HCM 2027.',
          'Quy trình 4 bước chuẩn barem Sở GD-ĐT TP.HCM: **(1) Gọi ẩn + ĐKXĐ + đơn vị** → **(2) Lập biểu thức / hệ PT** → **(3) Giải chính xác** → **(4) Đối chiếu ĐKXĐ & Kết luận có đơn vị**.',
          'Hằng đẳng thức căn bậc hai: $\\sqrt{A^2} = |A|$; trục căn ở mẫu dùng lượng liên hợp $(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b$.',
        ],
        formulas: [
          { label: 'Giảm giá p%', latex: '$\\text{Giá mới} = \\text{Giá cũ} \\cdot \\left(1 - \\frac{p}{100}\\right)$', note: 'VD: Giảm 10% → nhân 0,9' },
          { label: 'Hằng đẳng thức căn', latex: '$\\sqrt{A^2} = |A| = \\begin{cases} A & (A \\ge 0) \\\\ -A & (A < 0) \\end{cases}$', note: 'Cẩn thận khi A < 0!' },
          { label: 'Lãi kép / Tăng liên tiếp', latex: '$A = A_0 (1 + r)^n$', note: 'Bài gửi tiết kiệm, dân số, tăng trưởng' },
        ],
        problemTypes: [
          {
            id: 'g9-t1-d0',
            typeName: 'Dạng 1: Rút gọn biểu thức chứa căn bậc hai & Trục căn thức ở mẫu',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đưa thừa số ra ngoài dấu căn ($\\sqrt{a^2b} = |a|\\sqrt{b}$) hoặc tách thành hằng đẳng thức $(\\sqrt{a} \\pm \\sqrt{b})^2$.',
              'Nhân tử và mẫu với biểu thức liên hợp để khử căn ở mẫu, sau đó gom các căn đồng dạng.',
            ],
            examplePromptMd:
              'Rút gọn biểu thức: $P = \\sqrt{18} - 2\\sqrt{8} + \\frac{4}{\\sqrt{2} - 1} - \\sqrt{(2 - \\sqrt{2})^2}$.',
            exampleSolutionMd:
              '• $\\sqrt{18} = 3\\sqrt{2}$; $2\\sqrt{8} = 4\\sqrt{2}$.\n• $\\frac{4}{\\sqrt{2}-1} = \\frac{4(\\sqrt{2}+1)}{2-1} = 4\\sqrt{2} + 4$.\n• $\\sqrt{(2 - \\sqrt{2})^2} = |2 - \\sqrt{2}| = 2 - \\sqrt{2}$ (vì $2 > \\sqrt{2}$).\n• $P = 3\\sqrt{2} - 4\\sqrt{2} + 4\\sqrt{2} + 4 - (2 - \\sqrt{2}) = \\mathbf{4\\sqrt{2} + 2}$.',
            practiceItems: [
              {
                id: 'g9-t1-d0-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính giá trị rút gọn của $A = 2\\sqrt{12} - \\sqrt{27} + \\sqrt{48} - 5\\sqrt{3}$.',
                hintMd: 'Đưa toàn bộ về căn đồng dạng $\\sqrt{3}$: $\\sqrt{12} = 2\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\sqrt{48} = 4\\sqrt{3}$.',
                expectedAnswer: '0',
                solutionMd: '$A = 4\\sqrt{3} - 3\\sqrt{3} + 4\\sqrt{3} - 5\\sqrt{3} = (4 - 3 + 4 - 5)\\sqrt{3} = \\mathbf{0}$.',
              },
              {
                id: 'g9-t1-d0-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính giá trị $B = \\sqrt{7 - 4\\sqrt{3}} + \\frac{2}{2 + \\sqrt{3}}$.',
                hintMd: 'Viết $7 - 4\\sqrt{3} = (2 - \\sqrt{3})^2$ và trục căn ở mẫu $\\frac{2}{2+\\sqrt{3}} = 2(2 - \\sqrt{3})$.',
                expectedAnswer: '6 - 3sqrt(3)',
                solutionMd: '$\\sqrt{(2-\\sqrt{3})^2} = 2 - \\sqrt{3}$.\n$\\frac{2(2-\\sqrt{3})}{4-3} = 4 - 2\\sqrt{3}$.\nVậy $B = (2 - \\sqrt{3}) + (4 - 2\\sqrt{3}) = \\mathbf{6 - 3\\sqrt{3}}$.',
              },
            ],
          },
          {
            id: 'g9-t1-d1',
            typeName: 'Dạng 2 (Bài 4 TS10): Lập biểu thức thực tế theo x (Metro / Cước điện – nước)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đặt $x$ là số lượt / số kWh / số $m^3$ ($x \\in \\mathbb{N}^*$ hoặc $x > 0$).',
              'Lập biểu thức bậc nhất (hoặc chia theo từng bậc thang) rồi thay giá trị cụ thể hoặc giải bất phương trình.',
            ],
            examplePromptMd:
              'Tuyến Metro số 1 bán vé lượt $12\\,000$đ/lượt, vé tháng học sinh $150\\,000$đ. Viết biểu thức $A$ tiền đi $x$ lượt và tìm số lượt tối thiểu để vé tháng tiết kiệm hơn.',
            exampleSolutionMd:
              'a) Biểu thức tiền vé lượt: $A = 12\\,000x$ (đồng, $x \\in \\mathbb{N}^*$).\nb) Để vé tháng rẻ hơn: $12\\,000x > 150\\,000 \\Leftrightarrow x > 12{,}5$.\nVì $x \\in \\mathbb{N}^*$ nên cần đi ít nhất **$13$ lượt/tháng**.',
            practiceItems: [
              {
                id: 'g9-t1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cước taxi điện tính $20\\,000$đ mở cửa cho $1\\text{ km}$ đầu tiên và $14\\,000$đ cho mỗi km tiếp theo. Tính số tiền phải trả (nghìn đồng) khi đi quãng đường $x = 11\\text{ km}$.',
                hintMd: 'Biểu thức $T(x) = 20 + 14(x - 1)$ (nghìn đồng) với $x \\ge 1$.',
                expectedAnswer: '160',
                solutionMd: 'Với $x = 11\\text{ km}$: $T(11) = 20 + 14(11 - 1) = 20 + 140 = \\mathbf{160}$ (nghìn đồng, tức $160\\,000$đ).',
              },
              {
                id: 'g9-t1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hóa đơn nước SAWACO tính $6\\,700$đ/$\\text{m}^3$ cho $16\\text{ m}^3$ đầu và $12\\,900$đ/$\\text{m}^3$ cho phần vượt $16\\text{ m}^3$ (chưa gồm $15\\%$ thuế + phí môi trường). Hộ gia đình dùng $20\\text{ m}^3$ phải trả bao nhiêu nghìn đồng (làm tròn 1 chữ số thập phân)?',
                hintMd: 'Tính tiền nước gốc $= 16\\cdot 6{,}7 + 4\\cdot 12{,}9$, sau đó nhân thêm $1{,}15$ (gồm $15\\%$ thuế & phí).',
                expectedAnswer: '182.6',
                solutionMd: 'Tiền nước gốc: $16 \\cdot 6{,}7 + (20 - 16)\\cdot 12{,}9 = 107{,}2 + 51{,}6 = 158{,}8$ (nghìn đồng).\nTổng tiền sau $15\\%$ thuế phí: $158{,}8 \\times 1{,}15 = 182{,}62 \\approx \\mathbf{182{,}6}$ nghìn đồng.',
              },
            ],
          },
          {
            id: 'g9-t1-d2',
            typeName: 'Dạng 3 (Bài 6 TS10): Giải bài toán thực tế bằng Hệ phương trình 2 ẩn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gọi 2 ẩn $x, y$ kèm điều kiện chặt ($0 < x, y < \\text{Tổng}$ hoặc $x, y \\in \\mathbb{N}^*$).',
              'Lập 2 phương trình từ dữ kiện tổng ban đầu & tổng sau khuyến mãi / năng suất / chuyển động.',
            ],
            examplePromptMd:
              'Tổng giá niêm yết $1$ bộ SGK và $1$ sổ tay là $120\\,000$đ. Khi SGK giảm $10\\%$, sổ tay giảm $20\\%$ thì tổng tiền còn $104\\,000$đ. Tính giá niêm yết mỗi loại.',
            exampleSolutionMd:
              'Gọi giá SGK là $x$, sổ tay là $y$ (đồng; $0 < x, y < 120\\,000$).\nHệ PT: $\\begin{cases} x + y = 120\\,000 \\\\ 0{,}9x + 0{,}8y = 104\\,000 \\end{cases} \\Leftrightarrow \\begin{cases} x = 80\\,000 \\\\ y = 40\\,000 \\end{cases}$ (thỏa ĐK).\nVậy SGK giá $80\\,000$đ, sổ tay giá $40\\,000$đ.',
            practiceItems: [
              {
                id: 'g9-t1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một rạp chiếu phim bán $200$ vé gồm vé người lớn ($90\\,000$đ) và vé học sinh ($60\\,000$đ), thu được $15\\,600\\,000$đ. Hỏi có bao nhiêu vé học sinh đã bán?',
                hintMd: 'Lập hệ $x + y = 200$ và $90x + 60y = 15\\,600$ (với $y$ là số vé học sinh).',
                expectedAnswer: '80',
                solutionMd: 'Gọi $x, y \\in \\mathbb{N}^*$ là số vé người lớn và học sinh.\n$\\begin{cases} x + y = 200 \\\\ 90x + 60y = 15\\,600 \\end{cases} \\Leftrightarrow \\begin{cases} x = 120 \\\\ y = 80 \\end{cases}$.\nVậy có **$80$ vé học sinh**.',
              },
              {
                id: 'g9-t1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai đội công nhân cùng sửa một đoạn đường Metro trong $6$ ngày thì xong. Nếu đội 1 làm riêng $3$ ngày và đội 2 làm riêng $4$ ngày thì xong $\\frac{7}{12}$ công việc. Hỏi đội 1 làm một mình mất bao nhiêu ngày?',
                hintMd: 'Đặt $u = \\frac{1}{x}, v = \\frac{1}{y}$ là phần việc mỗi đội làm trong $1$ ngày. Hệ: $6u + 6v = 1$ và $3u + 4v = \\frac{7}{12}$.',
                expectedAnswer: '12',
                solutionMd: 'Ta có $\\begin{cases} u + v = \\frac{1}{6} \\\\ 3u + 4v = \\frac{7}{12} \\end{cases} \\Leftrightarrow \\begin{cases} v = \\frac{1}{12} \\\\ u = \\frac{1}{12} \\end{cases}$.\nVậy $x = \\frac{1}{u} = \\mathbf{12}$ ngày.',
              },
              {
                id: 'g9-t1-d2-p3',
                level: 'NANG_CAO',
                promptMd: 'Một ca nô chạy xuôi dòng $60\\text{ km}$ rồi ngược dòng $48\\text{ km}$ hết tổng cộng $6$ giờ. Biết vận tốc dòng nước là $2\\text{ km/h}$. Tìm vận tốc thực của ca nô khi nước yên lặng ($\\text{km/h}$).',
                hintMd: 'Gọi vận tốc thực là $x > 2$. Ta có PT $\\frac{60}{x+2} + \\frac{48}{x-2} = 6$. Chia hai vế cho $6$ trước cho gọn!',
                expectedAnswer: '18',
                solutionMd: 'Chia 2 vế cho $6$: $\\frac{10}{x+2} + \\frac{8}{x-2} = 1 \\Leftrightarrow 10(x-2) + 8(x+2) = x^2 - 4$\n$\\Leftrightarrow x^2 - 18x = 0 \\Leftrightarrow x = 18$ (nhận) hoặc $x = 0$ (loại).\nVậy vận tốc thực ca nô là **$18\\text{ km/h}$**.',
              },
            ],
          },
          {
            id: 'g9-t1-d3',
            typeName: 'Dạng 4 (Nâng cao): Bất phương trình tối ưu chi phí / pha trộn dung dịch',
            level: 'NANG_CAO',
            methodSteps: [
              'Biểu diễn mục tiêu (chi phí, lợi nhuận, điểm số, nồng độ) theo $1$ ẩn $x$.',
              'Giải bất phương trình, sau đó chọn số nguyên $x$ nhỏ nhất/lớn nhất thỏa ràng buộc thực tế.',
            ],
            examplePromptMd:
              'Kỳ thi gồm $30$ câu trắc nghiệm: mỗi câu đúng $+4$ điểm, mỗi câu sai $-1$ điểm, bỏ trống $0$ điểm. An đã bỏ trống $2$ câu. Hỏi An cần làm đúng tối thiểu bao nhiêu câu để đạt ít nhất $85$ điểm?',
            exampleSolutionMd:
              'Gọi số câu đúng là $x$ ($x \\in \\mathbb{N},\\; 0 \\le x \\le 28$). Số câu sai là $28 - x$.\nTổng điểm: $4x - (28 - x) \\ge 85 \\Leftrightarrow 5x \\ge 113 \\Leftrightarrow x \\ge 22{,}6$.\nVì $x \\in \\mathbb{N}$ nên An cần làm đúng ít nhất **$23$ câu**.',
            practiceItems: [
              {
                id: 'g9-t1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Minh có $1\\,500\\,000$đ và muốn mua $1$ balo giá $420\\,000$đ cùng $x$ quyển sách tham khảo giá $85\\,000$đ/quyển. Minh có thể mua tối đa bao nhiêu quyển sách?',
                hintMd: 'Giải BPT $420 + 85x \\le 1500$ với $x \\in \\mathbb{N}$.',
                expectedAnswer: '12',
                solutionMd: '$85x \\le 1080 \\Leftrightarrow x \\le 12{,}7$. Vì $x \\in \\mathbb{N}$ nên mua tối đa **$12$ quyển**.',
              },
              {
                id: 'g9-t1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cần trộn bao nhiêu gam dung dịch muối $10\\%$ với $300\\text{ g}$ dung dịch muối $25\\%$ để thu được dung dịch muối $15\\%$?',
                hintMd: 'Khối lượng muối nguyên chất không đổi: $0{,}1x + 0{,}25\\cdot 300 = 0{,}15(x + 300)$.',
                expectedAnswer: '600',
                solutionMd: 'Gọi $x > 0$ (g) là khối lượng dung dịch $10\\%$.\n$0{,}1x + 75 = 0{,}15x + 45 \\Leftrightarrow 0{,}05x = 30 \\Leftrightarrow x = \\mathbf{600\\text{ g}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Barem TP.HCM',
          title: '3 lỗi làm học sinh giỏi vẫn mất oan 0,5đ ở Bài 4 & Bài 6',
          standardTime: 'Mất 0,5đ oan',
          proTime: 'Trọn 2,5đ',
          standardMd: 'Giải đúng hết số nhưng quên viết $x \\in \\mathbb{N}^*$, quên đơn vị hoặc kết luận $12{,}5$ lượt.',
          proMd: 'Trước khi chuyển bài, rà nhanh bộ 3 **"ĐK – Đơn vị – Kết luận"** trong 5 giây!',
          traps: [
            'Giảm $10\\%$ rồi giảm thêm $10\\%$ trên giá mới là nhân $0{,}9 \\times 0{,}9 = 0{,}81$ (giảm $19\\%$, KHÔNG phải giảm $20\\%$!).',
            'Quên dấu trị tuyệt đối khi đưa $\\sqrt{(1 - \\sqrt{3})^2} = \\sqrt{3} - 1$ (không phải $1 - \\sqrt{3}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-t1-q1',
            questionMd: 'Một món hàng giá $500\\,000$đ giảm $10\\%$, sau đó giảm tiếp $10\\%$ trên giá đã giảm. Giá cuối cùng là:',
            options: ['$400\\,000$đ', '$405\\,000$đ', '$450\\,000$đ', '$410\\,000$đ'],
            correctIdx: 1,
            explainMd: '$500\\,000 \\times 0{,}9 \\times 0{,}9 = 405\\,000$đ.',
          },
          {
            id: 'g9-t1-q2',
            questionMd: 'Giá trị của $\\sqrt{(1 - \\sqrt{5})^2}$ là:',
            options: ['$1 - \\sqrt{5}$', '$\\sqrt{5} - 1$', '$6 - 2\\sqrt{5}$', '$4$'],
            correctIdx: 1,
            explainMd: 'Vì $1 < \\sqrt{5}$ nên $|1 - \\sqrt{5}| = \\sqrt{5} - 1$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g9-toan-c2',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 2,
    titleKntt: 'Parabol $y = ax^2$ & Phương trình bậc hai – Hệ thức Viète (Bài 1 & 2 TP.HCM)',
    titleCtst: 'Hàm số $y = ax^2$ & Định lí Viète (CTST Tập 2)',
    ctstRef: 'Chương 6 · CTST Toán 9 Tập 2',
    lessons: [
      {
        id: 'les-toan9-parabol-viete',
        lessonNumber: 1,
        titleKntt: 'Vẽ Parabol $(P)$ · Viète đối xứng · Viète hạ bậc & Tương giao tham số m',
        titleCtst: 'Đồ thị Parabol & 4 dạng bài Viète từ Thông hiểu đến Nâng cao',
        estimatedMinutes: 4,
        summaryBullets: [
          'Đồ thị $(P): y = ax^2$ luôn lập bảng **5 điểm đối xứng** qua $x = 0$, vẽ cong trơn qua đỉnh $O(0;0)$.',
          'Kiểm tra nhanh PT $ax^2 + bx + c = 0$ có 2 nghiệm phân biệt: $a\\cdot c < 0$ (nhanh nhất) hoặc $\\Delta = b^2 - 4ac > 0$.',
          'Định lí Viète: $S = x_1 + x_2 = -\\frac{b}{a}$; $P = x_1 x_2 = \\frac{c}{a}$. Luôn chứng minh có nghiệm TRƯỚC khi viết Viète!',
        ],
        formulas: [
          { label: 'Tổng & Tích', latex: '$S = -\\frac{b}{a};\\quad P = \\frac{c}{a}$', note: 'Viết ngay sau khi chứng minh có nghiệm' },
          { label: 'Biểu thức vàng 1', latex: '$x_1^2 + x_2^2 = S^2 - 2P$', note: 'Cực kỳ hay ra' },
          { label: 'Biểu thức vàng 2', latex: '$x_1^2 + x_2^2 - x_1x_2 = S^2 - 3P$', note: 'Tránh nhầm thành S² - P' },
          { label: 'Bình phương hiệu', latex: '$(x_1 - x_2)^2 = S^2 - 4P$', note: 'Dùng khi tính |x₁ - x₂|' },
        ],
        problemTypes: [
          {
            id: 'g9-t2-d1',
            typeName: 'Dạng 1 (Bài 1 TS10): Vẽ (P) & Tìm điểm thuộc (P) thỏa điều kiện',
            level: 'THONG_HIEU',
            methodSteps: [
              'Lập bảng 5 điểm đẹp ($x$ chia hết mẫu nếu $a$ là phân số).',
              'Thay điều kiện đề (VD: tung độ $= 8$ hoặc tung độ bằng $2$ lần hoành độ) để giải PT tìm $x$, nhớ lấy ĐỦ các nghiệm!',
            ],
            examplePromptMd: 'Cho $(P): y = \\frac{1}{2}x^2$. Tìm các điểm $M \\in (P)$ có tung độ bằng $8$.',
            exampleSolutionMd: 'Thay $y = 8 \\Rightarrow \\frac{1}{2}x^2 = 8 \\Leftrightarrow x^2 = 16 \\Leftrightarrow x = \\pm 4$.\nVậy có 2 điểm $M_1(4; 8)$ và $M_2(-4; 8)$.',
            practiceItems: [
              {
                id: 'g9-t2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $(P): y = -\\frac{1}{4}x^2$. Tìm hoành độ dương của điểm $A \\in (P)$ có tung độ $y = -9$.',
                hintMd: 'Thay $y = -9$ vào $y = -\\frac{1}{4}x^2$ rồi giải $x^2 = 36$.',
                expectedAnswer: '6',
                solutionMd: '$-\\frac{1}{4}x^2 = -9 \\Leftrightarrow x^2 = 36 \\Leftrightarrow x = \\pm 6$. Hoành độ dương là **$6$**.',
              },
              {
                id: 'g9-t2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tìm tọa độ điểm $M \\in (P): y = \\frac{1}{2}x^2$ (khác gốc $O$) sao cho tung độ gấp $3$ lần hoành độ.',
                hintMd: 'Thay $y = 3x$ vào $y = \\frac{1}{2}x^2$, loại nghiệm $x = 0$.',
                expectedAnswer: '(6; 18)',
                solutionMd: '$\\frac{1}{2}x^2 = 3x \\Leftrightarrow x(x - 6) = 0$. Vì $M \\neq O \\Rightarrow x = 6 \\Rightarrow y = 18$.\nVậy $M\\mathbf{(6; 18)}$.',
              },
            ],
          },
          {
            id: 'g9-t2-d2',
            typeName: 'Dạng 2 (Bài 2 TS10): Tính biểu thức Viète đối xứng (phân thức, bình phương, trị tuyệt đối)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu rõ $ac < 0$ (hoặc $\\Delta > 0$) → ghi $S = -\\frac{b}{a},\\; P = \\frac{c}{a}$.',
              'Quy đồng mẫu hoặc dùng hằng đẳng thức đưa hoàn toàn về $S$ và $P$.',
            ],
            examplePromptMd: 'Cho PT $x^2 - 5x - 3 = 0$ có 2 nghiệm $x_1, x_2$. Không giải PT, tính $A = x_1^2 + x_2^2 - x_1 x_2$.',
            exampleSolutionMd: '$ac = -3 < 0 \\Rightarrow$ PT có 2 nghiệm phân biệt.\n$S = 5,\\; P = -3$.\n$A = S^2 - 3P = 5^2 - 3(-3) = \\mathbf{34}$.',
            practiceItems: [
              {
                id: 'g9-t2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $x^2 - 6x + 2 = 0$ có 2 nghiệm $x_1, x_2$. Không giải PT, tính $M = \\frac{1}{x_1} + \\frac{1}{x_2}$.',
                hintMd: 'Quy đồng $\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1 x_2} = \\frac{S}{P}$.',
                expectedAnswer: '3',
                solutionMd: '$\\Delta\' = 9 - 2 = 7 > 0$. Viète: $S = 6, P = 2$.\n$M = \\frac{S}{P} = \\frac{6}{2} = \\mathbf{3}$.',
              },
              {
                id: 'g9-t2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $2x^2 - 5x - 1 = 0$ có 2 nghiệm $x_1, x_2$. Tính $K = \\frac{x_1}{x_2} + \\frac{x_2}{x_1}$.',
                hintMd: 'Quy đồng $K = \\frac{x_1^2 + x_2^2}{x_1 x_2} = \\frac{S^2 - 2P}{P}$ với $S = \\frac{5}{2}, P = -\\frac{1}{2}$.',
                expectedAnswer: '-14.5',
                solutionMd: '$ac = -2 < 0$. $S = \\frac{5}{2},\\; P = -\\frac{1}{2}$.\n$x_1^2 + x_2^2 = \\frac{25}{4} - 2\\left(-\\frac{1}{2}\\right) = \\frac{29}{4}$.\n$K = \\frac{29/4}{-1/2} = -\\frac{29}{2} = \\mathbf{-14{,}5}$.',
              },
            ],
          },
          {
            id: 'g9-t2-d3',
            typeName: 'Dạng 3 (Bài 2 TS10 Nâng cao): Biểu thức Viète không đối xứng — Chiêu Hạ Bậc',
            level: 'NANG_CAO',
            methodSteps: [
              'Vì $x_1$ là nghiệm nên $ax_1^2 + bx_1 + c = 0 \\Rightarrow ax_1^2 = -bx_1 - c$.',
              'Thế $x_1^2$ (hoặc $x_1^3$) để hạ bậc biểu thức về dạng đối xứng theo $S, P$ trong 2 dòng!',
            ],
            examplePromptMd: 'Cho PT $x^2 - 5x - 3 = 0$ có 2 nghiệm $x_1, x_2$. Không giải PT, tính $B = x_1^2 + 5x_2 - 2x_1 x_2$.',
            exampleSolutionMd:
              'Vì $x_1$ là nghiệm nên $x_1^2 - 5x_1 - 3 = 0 \\Rightarrow x_1^2 = 5x_1 + 3$.\nThay vào $B$: $B = (5x_1 + 3) + 5x_2 - 2x_1x_2 = 5(x_1 + x_2) + 3 - 2x_1x_2$.\nVới $S = 5, P = -3 \\Rightarrow B = 5(5) + 3 - 2(-3) = 25 + 3 + 6 = \\mathbf{34}$.',
            practiceItems: [
              {
                id: 'g9-t2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $x^2 - 4x - 7 = 0$ có 2 nghiệm $x_1, x_2$. Tính $C = x_1^2 + 4x_2$.',
                hintMd: 'Hạ bậc $x_1^2 = 4x_1 + 7$, thế vào $C = 4(x_1 + x_2) + 7$.',
                expectedAnswer: '23',
                solutionMd: '$x_1^2 = 4x_1 + 7 \\Rightarrow C = 4(x_1 + x_2) + 7 = 4\\cdot 4 + 7 = \\mathbf{23}$.',
              },
              {
                id: 'g9-t2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho $x^2 - 3x - 2 = 0$ có 2 nghiệm $x_1, x_2$. Tính $D = x_1^2 + 3x_2 + 2x_1 x_2$.',
                hintMd: 'Thế $x_1^2 = 3x_1 + 2$, suy ra $D = 3S + 2 + 2P$ với $S = 3, P = -2$.',
                expectedAnswer: '7',
                solutionMd: '$x_1^2 = 3x_1 + 2 \\Rightarrow D = 3(x_1 + x_2) + 2 + 2x_1x_2 = 3(3) + 2 + 2(-2) = \\mathbf{7}$.',
              },
            ],
          },
          {
            id: 'g9-t2-d4',
            typeName: 'Dạng 4 (Nâng cao): Tương giao $(d)$ và $(P)$ — Tìm tham số $m$ thỏa hệ thức Viète',
            level: 'NANG_CAO',
            methodSteps: [
              'Lập phương trình hoành độ giao điểm của $(P)$ và $(d)$ → đưa về dạng $ax^2 + bx + c = 0$.',
              'Đặt điều kiện cắt tại 2 điểm phân biệt ($\\Delta > 0$), áp dụng Viète giải tìm $m$ rồi **đối chiếu $\\Delta > 0$**!',
            ],
            examplePromptMd: 'Cho $(P): y = x^2$ và $(d): y = 2x + m$. Tìm $m$ để $(d)$ cắt $(P)$ tại 2 điểm phân biệt có hoành độ $x_1, x_2$ thỏa $x_1^2 + x_2^2 = 10$.',
            exampleSolutionMd:
              'PT hoành độ giao điểm: $x^2 - 2x - m = 0$.\nĐiều kiện cắt tại 2 điểm phân biệt: $\\Delta\' = 1 + m > 0 \\Leftrightarrow m > -1$.\nTheo Viète: $S = 2,\\; P = -m$.\n$x_1^2 + x_2^2 = 10 \\Leftrightarrow S^2 - 2P = 10 \\Leftrightarrow 4 + 2m = 10 \\Leftrightarrow m = 3$ (thỏa $m > -1$).',
            practiceItems: [
              {
                id: 'g9-t2-d4-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tìm $m$ để $(d): y = 4x - m$ cắt $(P): y = x^2$ tại 2 điểm phân biệt có hoành độ $x_1, x_2$ thỏa $x_1^2 + x_2^2 = 12$.',
                hintMd: 'PT: $x^2 - 4x + m = 0$. ĐK: $\\Delta\' = 4 - m > 0 \\Leftrightarrow m < 4$. Dùng $S^2 - 2P = 12$.',
                expectedAnswer: '2',
                solutionMd: '$S = 4, P = m$. $16 - 2m = 12 \\Leftrightarrow m = \\mathbf{2}$ (thỏa $m < 4$).',
              },
              {
                id: 'g9-t2-d4-p2',
                level: 'NANG_CAO',
                promptMd: 'Tìm $m$ để phương trình $x^2 - 2(m+1)x + m^2 = 0$ có 2 nghiệm phân biệt $x_1, x_2$ thỏa $x_1 + x_2 = x_1 x_2 + 3$.',
                hintMd: 'ĐK $\\Delta\' = 2m + 1 > 0 \\Leftrightarrow m > -\\frac{1}{2}$. Thay $S = 2m + 2,\\; P = m^2$ vào $S = P + 3$.',
                expectedAnswer: '1',
                solutionMd: '$2m + 2 = m^2 + 3 \\Leftrightarrow m^2 - 2m + 1 = 0 \\Leftrightarrow (m - 1)^2 = 0 \\Leftrightarrow m = \\mathbf{1}$ (thỏa $m > -\\frac{1}{2}$).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Viète 30 giây',
          title: 'Chiêu hạ bậc xử lý mọi biểu thức không đối xứng trong 2 dòng',
          standardTime: '5 phút',
          proTime: '35 giây',
          standardMd: 'Lúng túng không đưa được $x_1^2 + 5x_2$ về tổng và tích rồi thử giải căn thức cực rối.',
          proMd: 'Vì $x_1$ là nghiệm của $x^2 - 5x - 3 = 0$ nên thay ngay **$x_1^2 = 5x_1 + 3$** → $x_1^2 + 5x_2 = 5(x_1 + x_2) + 3 = 5S + 3$ xong ngay!',
          traps: ['Quên chứng minh PT có nghiệm ($ac < 0$ hoặc $\\Delta > 0$) trước khi viết "Theo hệ thức Viète" → bị trừ 0,25đ.'],
        },
        quickChecks: [
          {
            id: 'g9-t2-q1',
            questionMd: 'Cho $x^2 - 4x - 2 = 0$. Giá trị $x_1^2 + x_2^2$ bằng:',
            options: ['$12$', '$16$', '$20$', '$18$'],
            correctIdx: 2,
            explainMd: '$S = 4,\\; P = -2 \\Rightarrow S^2 - 2P = 16 - 2(-2) = 20$.',
          },
        ],
      },
    ],
  },
  {
    id: 'g9-toan-c3',
    grade: 9,
    subjectCode: 'TOAN_THCS',
    chapterNumber: 3,
    titleKntt: '7 Mô hình Hình học Thực tế & Tứ giác nội tiếp (Bài 5 & Bài 7 TP.HCM)',
    titleCtst: 'Lượng giác · Hình Trụ–Nón–Cầu & Đường tròn (CTST Tập 2)',
    ctstRef: 'Chương 4, 9 & 10 · CTST Toán 9',
    lessons: [
      {
        id: 'les-toan9-hinhhoc-thucte',
        lessonNumber: 1,
        titleKntt: 'Góc nâng/hạ · Trụ–Nón–Cầu (Bài 5) & Tứ giác nội tiếp – Tiếp tuyến (Bài 7)',
        titleCtst: 'Hình học không gian thực tế & Mô hình Trực tâm bài 7a–b–c',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Bài 5 (1,0đ):** Xoay quanh 4 khối cơ bản: Trụ ($V = \\pi R^2 h$), Nón ($V = \\frac{1}{3}\\pi R^2 h$), Cầu ($V = \\frac{4}{3}\\pi R^3$), và tam giác vuông góc nâng/góc hạ ($\\tan\\alpha$).',
          '**Bài 7 (3,0đ):** 4 dấu hiệu nhận biết tứ giác nội tiếp hay ra nhất: (1) Tổng 2 góc đối $= 180^\\circ$ (2 góc $90^\\circ$ đối nhau), (2) Hai đỉnh kề cùng nhìn 1 cạnh dưới góc $90^\\circ$.',
          '**Mô hình trực tâm kinh điển TP.HCM:** $\\triangle ABC$ có 2 đường cao $BE, CF$ cắt nhau tại $H$, $M$ trung điểm $BC$, $I$ trung điểm $AH$ ⇒ $BFEC$ nội tiếp tâm $M$; $AEHF$ nội tiếp tâm $I$; $ME, MF$ là tiếp tuyến của $(I)$.',
        ],
        formulas: [
          { label: 'Trụ & Nón', latex: '$V_{\\text{trụ}} = \\pi R^2 h;\\quad V_{\\text{nón}} = \\frac{1}{3}\\pi R^2 h$', note: 'Nón bằng 1/3 trụ cùng đáy & chiều cao' },
          { label: 'Hình cầu', latex: '$V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3;\\quad S = 4\\pi R^2$', note: 'Giữ nguyên π để rút gọn trước khi bấm máy' },
          { label: 'Đo chiều cao 2 điểm', latex: '$h = \\frac{d}{\\cot\\alpha - \\cot\\beta}$', note: 'Góc nâng α < β cách nhau đoạn d' },
        ],
        problemTypes: [
          {
            id: 'g9-t3-d0',
            typeName: 'Dạng 1 (Bài 5 TS10): Lượng giác góc nâng – góc hạ đo chiều cao thực tế',
            level: 'THONG_HIEU',
            methodSteps: [
              'Vẽ tam giác vuông mô hình hóa vị trí mắt người quan sát (nhớ cộng thêm chiều cao mắt nếu đề cho!).',
              'Dùng $\\tan\\alpha = \\frac{\\text{đối}}{\\text{kề}}$ tính chiều cao hoặc khoảng cách.',
            ],
            examplePromptMd: 'Từ điểm $A$ cách chân cột cờ $20\\text{ m}$, góc nâng lên đỉnh cột là $35^\\circ$ (bỏ qua chiều cao mắt). Tính chiều cao cột cờ (làm tròn $0{,}1\\text{ m}$).',
            exampleSolutionMd: 'Xét tam giác vuông tại chân cột: $h = 20\\cdot\\tan 35^\\circ \\approx 20 \\cdot 0{,}7002 \\approx \\mathbf{14{,}0\\text{ m}}$.',
            practiceItems: [
              {
                id: 'g9-t3-d0-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một chiếc thang dài $5\\text{ m}$ tựa vào tường tạo với mặt đất góc $60^\\circ$. Tính chiều cao chân tường đến đầu thang (làm tròn 1 chữ số thập phân, m).',
                hintMd: 'Dùng $\\sin 60^\\circ = \\frac{h}{5} \\Rightarrow h = 5\\cdot\\frac{\\sqrt{3}}{2}$.',
                expectedAnswer: '4.3',
                solutionMd: '$h = 5\\sin 60^\\circ = 2{,}5\\sqrt{3} \\approx \\mathbf{4{,}3\\text{ m}}$.',
              },
              {
                id: 'g9-t3-d0-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai vị trí $A, B$ thẳng hàng với chân tháp $H$ cách nhau $AB = 50\\text{ m}$ nhìn đỉnh tháp dưới góc nâng $30^\\circ$ và $45^\\circ$. Tính chiều cao $h$ của tháp (làm tròn 1 chữ số thập phân, m).',
                hintMd: '$AH = h\\cot 30^\\circ = h\\sqrt{3}$, $BH = h\\cot 45^\\circ = h$. Suy ra $h(\\sqrt{3} - 1) = 50$.',
                expectedAnswer: '68.3',
                solutionMd: '$AB = AH - BH = h(\\sqrt{3} - 1) = 50 \\Rightarrow h = \\frac{50}{\\sqrt{3}-1} \\approx \\mathbf{68{,}3\\text{ m}}$.',
              },
            ],
          },
          {
            id: 'g9-t3-d1',
            typeName: 'Dạng 2 (Bài 5 TS10): Hình Trụ – Nón – Cầu thực tế (thả bi cầu, rót nước)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính thể tích vật chìm hoặc thể tích khối chứa ($V_{\\text{trụ}}, V_{\\text{nón}}, V_{\\text{cầu}}$).',
              'Giữ nguyên $\\pi$ khi chia tỉ số để kết quả chính xác tuyệt đối rồi mới bấm máy!',
            ],
            examplePromptMd: 'Thả $3$ viên bi cầu bán kính $r = 2\\text{ cm}$ chìm hoàn toàn vào ly trụ bán kính $R = 4\\text{ cm}$. Tính độ cao nước dâng thêm.',
            exampleSolutionMd: '$\\Delta h = \\frac{3 \\cdot \\frac{4}{3}\\pi \\cdot 2^3}{\\pi \\cdot 4^2} = \\frac{32\\pi}{16\\pi} = \\mathbf{2{,}0\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g9-t3-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một lon nước ngọt hình trụ có đường kính đáy $d = 6\\text{ cm}$ và chiều cao $h = 12\\text{ cm}$. Tính thể tích lon theo $\\pi$ (nhập hệ số của $\\pi$, VD: 108).',
                hintMd: 'Bán kính $R = d/2 = 3\\text{ cm}$! Đừng thay nhầm $R = 6$.',
                expectedAnswer: '108',
                solutionMd: '$R = 3\\text{ cm} \\Rightarrow V = \\pi R^2 h = \\pi \\cdot 3^2 \\cdot 12 = \\mathbf{108}\\pi\\text{ cm}^3$.',
              },
              {
                id: 'g9-t3-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dùng một cốc hình nón bán kính đáy $R = 3\\text{ cm}$, chiều cao $h = 9\\text{ cm}$ để múc đầy nước đổ vào bình hình trụ cùng bán kính đáy $R = 3\\text{ cm}$, chiều cao $18\\text{ cm}$. Cần đổ đúng bao nhiêu cốc nón để đầy bình trụ?',
                hintMd: 'Tính tỉ số $\\frac{V_{\\text{trụ}}}{V_{\\text{nón}}} = \\frac{\\pi R^2 \\cdot 18}{\\frac{1}{3}\\pi R^2 \\cdot 9}$.',
                expectedAnswer: '6',
                solutionMd: 'Số cốc $= \\frac{18}{\\frac{1}{3}\\cdot 9} = \\frac{18}{3} = \\mathbf{6}$ cốc.',
              },
            ],
          },
          {
            id: 'g9-t3-d2',
            typeName: 'Dạng 3 (Bài 7a–b TS10): Chứng minh Tứ giác nội tiếp & Hệ thức tích',
            level: 'VAN_DUNG',
            methodSteps: [
              'Câu a: Chỉ rõ 2 góc $90^\\circ$ đối nhau hoặc cùng nhìn 1 cạnh dưới góc $90^\\circ$.',
              'Câu b: Ghép 2 tam giác đồng dạng (g.g) từ góc chung + cặp góc nội tiếp cùng chắn cung → suy ra đẳng thức tích.',
            ],
            examplePromptMd: 'Cho $\\triangle ABC$ nhọn, hai đường cao $BE, CF$ cắt nhau tại $H$. Chứng minh $BFEC$ nội tiếp và $AE\\cdot AC = AF\\cdot AB$.',
            exampleSolutionMd:
              'a) $\\widehat{BFC} = \\widehat{BEC} = 90^\\circ \\Rightarrow E, F$ cùng thuộc đường tròn đường kính $BC \\Rightarrow BFEC$ nội tiếp.\nb) Xét $\\triangle AEB$ và $\\triangle AFC$ có $\\widehat{A}$ chung, $\\widehat{AEB} = \\widehat{AFC} = 90^\\circ \\Rightarrow \\triangle AEB \\sim \\triangle AFC$ (g.g) $\\Rightarrow \\frac{AE}{AF} = \\frac{AB}{AC} \\Rightarrow AE\\cdot AC = AF\\cdot AB$.',
            practiceItems: [
              {
                id: 'g9-t3-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Từ điểm $M$ ngoài $(O)$ kẻ 2 tiếp tuyến $MA, MB$ ($A, B$ là tiếp điểm). Chứng minh tứ giác $MAOB$ nội tiếp và xác định tâm đường tròn ngoại tiếp.',
                hintMd: 'Góc $\\widehat{MAO} = \\widehat{MBO} = 90^\\circ$ ở vị trí đối nhau; tâm là trung điểm cạnh huyền chung $MO$.',
                solutionMd: 'Vì $MA, MB$ là tiếp tuyến nên $\\widehat{MAO} = \\widehat{MBO} = 90^\\circ \\Rightarrow \\widehat{MAO} + \\widehat{MBO} = 180^\\circ$.\nVậy $MAOB$ nội tiếp đường tròn đường kính $MO$ (tâm là trung điểm $MO$).',
              },
              {
                id: 'g9-t3-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Từ $M$ ngoài $(O)$ kẻ tiếp tuyến $MA$ và cát tuyến $MBC$ ($B$ nằm giữa $M$ và $C$). Chứng minh $MA^2 = MB\\cdot MC$.',
                hintMd: 'Chứng minh $\\triangle MAB \\sim \\triangle MCA$ (g.g): $\\widehat{M}$ chung và $\\widehat{MAB} = \\widehat{MCA}$ (góc tạo bởi tiếp tuyến – dây cung và góc nội tiếp cùng chắn cung $AB$).',
                solutionMd: 'Xét $\\triangle MAB$ và $\\triangle MCA$: $\\widehat{M}$ chung; $\\widehat{MAB} = \\widehat{MCA}$ (cùng chắn cung nhỏ $AB$).\nSuy ra $\\triangle MAB \\sim \\triangle MCA$ (g.g) $\\Rightarrow \\frac{MA}{MC} = \\frac{MB}{MA} \\Rightarrow MA^2 = MB\\cdot MC$.',
              },
            ],
          },
          {
            id: 'g9-t3-d3',
            typeName: 'Dạng 4 (Bài 7c Phân loại 9–10đ): Tiếp tuyến đường tròn phụ & Ba điểm thẳng hàng',
            level: 'NANG_CAO',
            methodSteps: [
              'Muốn chứng minh $ME$ là tiếp tuyến của đường tròn $(I)$ tâm $I$ trung điểm $AH$: chứng minh $\\widehat{MEI} = 90^\\circ$ bằng cộng 2 góc nhọn từ 2 tam giác cân $MBC$ (có $ME = MC$) và $IAE$ (có $IE = IA$).',
              'Muốn chứng minh 3 điểm thẳng hàng: dùng 2 tia cùng vuông góc 1 đường thẳng hoặc định lí đường thẳng Euler / đối xứng.',
            ],
            examplePromptMd: 'Trong mô hình $\\triangle ABC$ nhọn, đường cao $BE, CF$ cắt nhau tại $H$, $M$ trung điểm $BC$, $I$ trung điểm $AH$. Chứng minh $ME$ là tiếp tuyến của đường tròn ngoại tiếp tứ giác $AEHF$.',
            exampleSolutionMd:
              'Tứ giác $AEHF$ nội tiếp đường tròn $(I)$ đường kính $AH$ nên $IE = IA \\Rightarrow \\triangle IAE$ cân tại $I \\Rightarrow \\widehat{IEA} = \\widehat{IAE}$.\nTam giác $BEC$ vuông tại $E$ có trung tuyến $EM = MC \\Rightarrow \\widehat{MEC} = \\widehat{MCE}$.\nSuy ra $\\widehat{IEH} + \\widehat{HEC}$ hay $\\widehat{IEM} = \\widehat{IEB} + \\dots$: cụ thể $\\widehat{AEI} + \\widehat{MEC} = \\widehat{HAE} + \\widehat{ECB} = 90^\\circ$ (do $AH \\perp BC$).\nSuy ra $\\widehat{IEM} = 180^\\circ - 90^\\circ = 90^\\circ \\Rightarrow ME \\perp IE$ tại $E \\in (I)$ nên $ME$ là tiếp tuyến của $(I)$.',
            practiceItems: [
              {
                id: 'g9-t3-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cũng trong mô hình trên (kẻ thêm đường kính $AK$ của đường tròn $(O)$ ngoại tiếp $\\triangle ABC$), chứng minh tứ giác $BHCK$ là hình bình hành và $H, M, K$ thẳng hàng.',
                hintMd: 'Chứng minh $BH \\parallel CK$ (cùng vuông góc $AC$) và $CH \\parallel BK$ (cùng vuông góc $AB$). Khi đó trung điểm $M$ của $BC$ cũng là trung điểm $HK$.',
                solutionMd: 'Vì $AK$ là đường kính $(O)$ nên $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ \\Rightarrow BK \\perp AB, CK \\perp AC$.\nMà $CH \\perp AB, BH \\perp AC \\Rightarrow BH \\parallel CK$ và $CH \\parallel BK \\Rightarrow BHCK$ là hình bình hành.\nHai đường chéo $BC, HK$ cắt nhau tại trung điểm mỗi đường nên $M$ là trung điểm $HK \\Rightarrow H, M, K$ thẳng hàng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo 7 mô hình TP.HCM',
          title: 'Nhìn hình Bài 7 trong 10 giây đọc ra ngay 6 tứ giác nội tiếp',
          standardTime: '15 phút',
          proTime: '2 phút',
          standardMd: 'Loay hoay tìm góc bằng nhau trên hình rối.',
          proMd: 'Gặp $\\triangle ABC$ có 3 đường cao $AD, BE, CF$ trực tâm $H$: thuộc luôn **3 tứ giác có 2 góc $90^\\circ$ đối nhau** ($AEHF, BDHF, CDHE$) và **3 tứ giác có 2 góc $90^\\circ$ kề nhau** ($BFEC, AFDC, ABDE$)!',
          traps: ['Đề cho đường kính $d = 8\\text{ cm}$ nhưng thế $R = 8$ thay vì $R = 4$.'],
        },
        quickChecks: [
          {
            id: 'g9-t3-q1',
            questionMd: 'Thể tích hình nón có bán kính đáy $R = 3\\text{ cm}$, chiều cao $h = 4\\text{ cm}$ là:',
            options: ['$12\\pi\\text{ cm}^3$', '$36\\pi\\text{ cm}^3$', '$9\\pi\\text{ cm}^3$', '$16\\pi\\text{ cm}^3$'],
            correctIdx: 0,
            explainMd: '$V = \\frac{1}{3}\\pi R^2 h = \\frac{1}{3}\\pi \\cdot 9 \\cdot 4 = 12\\pi\\text{ cm}^3$.',
          },
        ],
      },
    ],
  },
  // ==================== NGỮ VĂN 9 ====================
  {
    id: 'g9-van-c1',
    grade: 9,
    subjectCode: 'NGU_VAN_THCS',
    chapterNumber: 1,
    titleKntt: 'Đọc hiểu ngoài SGK · Đoạn 200 chữ & Bài văn NLXH TP.HCM (10đ)',
    titleCtst: 'Chinh phục đề Ngữ văn Tuyển sinh 10 TP.HCM 2027 (Rubric)',
    ctstRef: 'Tổng ôn Ngữ văn 9 · Chuẩn Sở GD TP.HCM',
    lessons: [
      {
        id: 'les-van-nlxh-pasr',
        lessonNumber: 1,
        titleKntt: 'Đọc hiểu Tiếng Việt · Đoạn 200 chữ & Công thức P-A-S-R viết NLXH 9.0+',
        titleCtst: 'Kỹ thuật Đọc hiểu, Đoạn 200 chữ (2đ) & Bài văn NLXH (4đ)',
        estimatedMinutes: 4,
        summaryBullets: [
          'Cấu trúc Ngữ văn TS 10 TP.HCM (120p, ngữ liệu ngoài SGK ≤ 1.300 chữ): **Phần 1 (5đ)** = Đọc hiểu VBVH (3đ, có 1 câu Tiếng Việt) + Đoạn 200 chữ (2đ); **Phần 2 (5đ)** = Đọc hiểu VBNL/TT (1đ) + Bài văn NLXH (4đ).',
          'Khung **P-A-S-R** cho Bài văn NLXH (4đ): **P**roblem (Thực trạng) → **A**nalysis (Nguyên nhân + Hệ lụy) → **S**olutions (**Giải pháp 3 tầng**) → **R**eflection (Phản đề + Liên hệ).',
        ],
        formulas: [
          { label: 'Đoạn 200 chữ (2,0đ)', latex: '$1{,}25\\text{đ Nội dung} + 0{,}5\\text{đ Hình thức} + 0{,}25\\text{đ Sáng tạo}$', note: 'Viết liền 1 đoạn, KHÔNG xuống dòng!' },
          { label: 'Bài văn NLXH (4,0đ)', latex: '$2{,}5\\text{đ Nội dung} + 1{,}0\\text{đ Lập luận} + 0{,}5\\text{đ Diễn đạt}$', note: 'Dành 50% thân bài cho Giải pháp khả thi' },
        ],
        problemTypes: [
          {
            id: 'g9-v1-d0',
            typeName: 'Dạng 1 (Phần 1 – 3đ): Đọc hiểu VBVH ngoài SGK & Câu hỏi Tiếng Việt',
            level: 'THONG_HIEU',
            methodSteps: [
              'Câu Tiếng Việt (biện pháp tu từ / thành phần biệt lập / lời dẫn trực tiếp–gián tiếp): Gọi đúng tên → Trích dẫn từ ngữ → Nêu 2 tầng tác dụng (Nghệ thuật + Nội dung).',
              'Câu phân tích chi tiết / thông điệp: Trình bày thành 2–3 gạch đầu dòng rõ ràng, bám sát ngữ liệu.',
            ],
            examplePromptMd: 'Chỉ ra và nêu tác dụng biện pháp tu từ trong câu: *"Con hẻm nhỏ thở dài dưới ánh đèn vàng nhạt."*',
            exampleSolutionMd: '• **Biện pháp tu từ:** Nhân hóa (*"con hẻm nhỏ thở dài"*).\n• **Tác dụng nghệ thuật:** Làm câu văn sinh động, giàu hình ảnh và gợi cảm xúc sâu lắng.\n• **Tác dụng nội dung:** Diễn tả nỗi buồn tĩnh lặng, vắng vẻ của xóm lao động khi đêm về và sự đồng cảm của tác giả.',
            practiceItems: [
              {
                id: 'g9-v1-d0-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xác định thành phần biệt lập trong câu: *"Có lẽ, chuyến tàu chiều nay sẽ đến muộn vì cơn mưa lớn."* và nêu công dụng.',
                hintMd: 'Chú ý cụm từ *"Có lẽ"* thể hiện độ tin cậy chưa chắc chắn của người nói.',
                solutionMd: 'Thành phần biệt lập **tình thái**: *"Có lẽ"* — dùng để thể hiện cách nhìn, mức độ phỏng đoán chưa chắc chắn của người nói đối với sự việc.',
              },
              {
                id: 'g9-v1-d0-p2',
                level: 'VAN_DUNG',
                promptMd: 'Chuyển câu lời dẫn trực tiếp sau sang lời dẫn gián tiếp: *Mẹ dặn tôi: "Con nhớ mang áo mưa vì chiều Sài Gòn hay mưa bất chợt."*',
                hintMd: 'Bỏ dấu ngoặc kép, đổi đại từ *"Con"* → *"tôi"* sao cho giữ nguyên ý nghĩa.',
                solutionMd: '*Mẹ dặn tôi nhớ mang theo áo mưa vì chiều Sài Gòn hay mưa bất chợt.*',
              },
            ],
          },
          {
            id: 'g9-v1-d1',
            typeName: 'Dạng 2 (Phần 1 – 2đ): Viết đoạn văn 200 chữ phân tích chi tiết nghệ thuật',
            level: 'VAN_DUNG',
            methodSteps: [
              'Viết đúng 1 đoạn duy nhất (lùi đầu dòng 1 lần, khoảng 180–230 chữ).',
              'Câu 1 nêu thẳng chi tiết & chủ đề → 5–7 câu phân tích nghệ thuật + ý nghĩa → Câu chốt thông điệp.',
            ],
            examplePromptMd: 'Viết đoạn 200 chữ phân tích chi tiết "chiếc đồng hồ chạy chậm hai nhịp" trong ngữ liệu ngoài SGK.',
            exampleSolutionMd: 'Mở đoạn giới thiệu biểu tượng "chiếc đồng hồ chạy chậm" → phân tích phép tương phản với nhịp sống vội vã của thành phố → lời thoại mộc mạc của ông Năm → khẳng định giá trị sự sẻ chia gia đình.',
            practiceItems: [
              {
                id: 'g9-v1-d1-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lập dàn ý 3 phần (Mở – Thân – Kết) cho đoạn văn 200 chữ phân tích cảm xúc của nhân vật trữ tình trước hình ảnh "dòng sông quê mùa nước nổi" trong một bài thơ ngoài SGK.',
                hintMd: 'Mở: nêu hình ảnh & cảm xúc chủ đạo; Thân: phân tích từ láy/ẩn dụ/nhịp thơ; Kết: khẳng định tình yêu quê hương.',
                solutionMd: '• **Câu mở:** Giới thiệu hình ảnh dòng sông mùa nước nổi khơi gợi nỗi nhớ quê da diết.\n• **Các câu thân:** Phân tích từ ngữ giàu sức gợi, biện pháp nhân hóa/điệp ngữ và âm điệu tha thiết.\n• **Câu kết:** Khẳng định sức sống bền bỉ của ký ức quê hương trong tâm hồn người xa xứ.',
              },
            ],
          },
          {
            id: 'g9-v1-d2',
            typeName: 'Dạng 3 (Phần 2 – 4đ): Bài văn NLXH Giải quyết vấn đề theo khung P-A-S-R',
            level: 'NANG_CAO',
            methodSteps: [
              'Dành 50% thân bài cho **Giải pháp 3 tầng** (Cá nhân – Gia đình – Nhà trường/Xã hội) đo được, làm được ngay.',
              'Chèn **1 đoạn phản đề (R)** sắc bén + 1 dẫn chứng thực tế TP.HCM (Đường sách, CLB STEM, chiến dịch xanh...).',
            ],
            examplePromptMd: 'Viết bài văn bàn về cách khắc phục thói quen lạm dụng video ngắn ở học sinh TP.HCM.',
            exampleSolutionMd: 'Áp dụng đủ 4 chặng P-A-S-R: Thực trạng (2,8h/ngày) → Nguyên nhân (thuật toán dopamine, thiếu sân chơi) → Giải pháp 3 tầng (Pomodoro 25p, giới hạn app, Đường sách Nguyễn Văn Bình, CLB trường học) → Phản đề & bài học.',
            practiceItems: [
              {
                id: 'g9-v1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Viết 3 giải pháp cụ thể (không khẩu hiệu sáo rỗng) cho đề bài: *"Học sinh cần làm gì để vượt qua áp lực điểm số trước kỳ thi Tuyển sinh lớp 10?"*',
                hintMd: 'Gắn hành động cụ thể: chia nhỏ mục tiêu tuần, sổ ghi lỗi sai, vận động 20 phút/ngày, đối thoại cởi mở với ba mẹ.',
                solutionMd: '1) **Cá nhân:** Lập kế hoạch ôn theo từng dạng bài yếu + áp dụng chu kỳ học 45p nghỉ 10p.\n2) **Gia đình:** Cha mẹ đồng hành lắng nghe thay vì so sánh điểm số với "con nhà người ta".\n3) **Nhà trường:** Tổ chức nhóm học đôi bạn cùng tiến & tư vấn tâm lí định kỳ trước kỳ thi.',
              },
              {
                id: 'g9-v1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Viết 1 đoạn phản đề (3–4 câu) nâng band 9.0 cho đề bài *"Sống chậm giữa thành phố hiện đại"*.',
                hintMd: 'Phân biệt rõ "sống chậm" (sống sâu sắc, có chủ đích) với "trì trệ, lười biếng, tụt hậu".',
                solutionMd: 'Tuy nhiên, sống chậm không đồng nghĩa với thái độ trì trệ hay né tránh áp lực học tập và cống hiến. Giữa nhịp sống năng động của TP.HCM, người trẻ vẫn cần sự nhanh nhạy trong tư duy và kỷ luật trong hành động. Điều cốt lõi của sống chậm là biết dành những khoảng lặng chất lượng để lắng nghe bản thân và kết nối chân thành với người thân.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Khung P-A-S-R 9.0',
          title: 'Biến câu khẩu hiệu sáo rỗng thành lập luận sắc bén',
          standardTime: 'Lan man 6,5đ',
          proTime: 'Sắc nét 9,0đ',
          standardMd: '*"Mỗi chúng ta cần phải cố gắng hơn nữa để trở thành người có ích cho xã hội."* → bị trừ điểm sáo rỗng!',
          proMd: '*"Thay vì cấm đoán cực đoan, học sinh có thể thiết lập khung 25 phút học sâu không thông báo và thay 30 phút lướt màn hình bằng sách giấy."*',
          traps: ['Tách đoạn khi đề hỏi "Viết đoạn văn khoảng 200 chữ" → mất ngay 0,5đ hình thức.'],
        },
        quickChecks: [
          {
            id: 'g9-v1-q1',
            questionMd: 'Tổng độ dài ngữ liệu ngoài SGK trong đề Ngữ văn Tuyển sinh 10 TP.HCM được quy định tối đa là:',
            options: ['500 chữ', '1.300 chữ', '2.500 chữ', 'Không giới hạn'],
            correctIdx: 1,
            explainMd: 'Sở GD&ĐT TP.HCM quy định tổng ngữ liệu ngoài SGK không quá **1.300 chữ**.',
          },
        ],
      },
    ],
  },
  // ==================== KHTN 9 (HÓA HỌC) ====================
  {
    id: 'g9-khtn-c1',
    grade: 9,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 1,
    titleKntt: 'Hợp chất Hữu cơ · Alkane, Alkene, Alcohol, Acid & Ester (KHTN 9 · Hóa)',
    titleCtst: 'Hydrocarbon & Dẫn xuất (Danh pháp IUPAC · CV 7991)',
    ctstRef: 'Chủ đề 7–9 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-hoa-1',
        lessonNumber: 1,
        titleKntt: 'Alkene · Độ rượu · Acetic acid & Phản ứng Ester hóa có hiệu suất',
        titleCtst: 'Ethylene, Ethanol, Acetic acid & Bài toán Ester hóa (IUPAC)',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Alkane** ($\\ce{CH4}$): chỉ có liên kết đơn → phản ứng **thế** với $\\ce{Cl2}$ (ánh sáng), KHÔNG làm mất màu $\\ce{Br2}$.',
          '**Alkene** ($\\ce{C2H4}$): có liên kết đôi $\\text{C=C}$ → **làm mất màu dung dịch nước Bromine ($\\ce{Br2}$)**.',
          '**Độ cồn (độ rượu):** $\\text{Độ cồn} = \\frac{V_{\\text{Ethanol nguyên chất}}}{V_{\\text{dung dịch}}} \\times 100$.',
          '**Ester hóa:** $\\ce{CH3COOH + C2H5OH <=>[H2SO4 đ, t^o] CH3COOC2H5 + H2O}$ (Ethyl acetate $M = 88$).',
        ],
        formulas: [
          { label: 'Phản ứng cộng Br₂', latex: '$\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$', note: 'Nhận biết Ethylene' },
          { label: 'Độ cồn & Hiệu suất', latex: '$V_{\\text{rượu}} = \\frac{V_{\\text{dd}} \\cdot \\text{Độ}}{100};\\quad H = \\frac{m_{\\text{TT}}}{m_{\\text{LT}}}\\cdot 100\\%$', note: 'Tính theo chất hết!' },
          { label: 'Ester hóa', latex: '$\\ce{CH3COOH + C2H5OH <=>[H2SO4, t^o] CH3COOC2H5 + H2O}$', note: 'Mũi tên 2 chiều thuận nghịch' },
        ],
        iupacTerms: [
          { formula: 'C₂H₄', iupacName: 'Ethylene', phonetic: '/ˈeθɪliːn/', viName: 'Etilen (Alkene)' },
          { formula: 'C₂H₅OH', iupacName: 'Ethanol', phonetic: '/ˈeθənɒl/', viName: 'Rượu etylic (Ethylic alcohol)' },
          { formula: 'CH₃COOH', iupacName: 'Acetic acid', phonetic: '/əˈsiːtɪk ˈæsɪd/', viName: 'Axit axetic (giấm ăn 2–5%)' },
          { formula: 'CH₃COOC₂H₅', iupacName: 'Ethyl acetate', phonetic: '/ˈeθɪl ˈæsɪteɪt/', viName: 'Etyl axetat (Ester)' },
        ],
        problemTypes: [
          {
            id: 'g9-hoa-d1',
            typeName: 'Dạng 1: Nhận biết các khí / chất lỏng hữu cơ mất nhãn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng quỳ tím nhận biết Acetic acid (hóa đỏ).',
              'Dùng $\\ce{Na}$ nhận biết Ethanol (sủi bọt khí $\\ce{H2}$); dùng nước $\\ce{Br2}$ phân biệt $\\ce{C2H4}$ (mất màu) với $\\ce{CH4}$.',
            ],
            examplePromptMd: 'Trình bày cách nhận biết 3 lọ mất nhãn đựng: Ethanol ($\\ce{C2H5OH}$), Acetic acid ($\\ce{CH3COOH}$) và Ethyl acetate.',
            exampleSolutionMd:
              '1) Cho quỳ tím: hóa đỏ là **Acetic acid**.\n2) Cho mẫu $\\ce{Na}$ vào 2 lọ còn lại: có khí $\\ce{H2}$ thoát ra là **Ethanol**, không hiện tượng là **Ethyl acetate**.',
            practiceItems: [
              {
                id: 'g9-hoa-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dẫn hỗn hợp khí $\\ce{CH4}$ và $\\ce{C2H4}$ qua bình đựng dung dịch nước $\\ce{Br2}$ dư. Khí nào thoát ra ngoài và vì sao?',
                hintMd: 'Chỉ Alkene có liên kết đôi $\\text{C=C}$ mới phản ứng cộng với $\\ce{Br2}$.',
                solutionMd: 'Khí thoát ra là **Methane ($\\ce{CH4}$)** vì $\\ce{C2H4}$ bị giữ lại hoàn toàn do phản ứng cộng: $\\ce{C2H4 + Br2 -> C2H4Br2}$.',
              },
            ],
          },
          {
            id: 'g9-hoa-d2',
            typeName: 'Dạng 2: Tính toán Độ cồn & Phản ứng đốt cháy theo đkc ($24{,}79\\text{ L/mol}$)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $V_{\\text{C2H5OH nguyên chất}} = \\frac{V_{\\text{dd}} \\cdot \\text{Độ}}{100}$, đổi sang khối lượng $m = V \\cdot D$ ($D = 0{,}8\\text{ g/mL}$).',
              'Áp dụng bảo toàn nguyên tố C để tính nhanh thể tích $\\ce{CO2}$ ở đkc: $V = n \\cdot 24{,}79$.',
            ],
            examplePromptMd: 'Tính khối lượng Ethanol nguyên chất có trong $250\\text{ mL}$ cồn y tế $70^\\circ$ (biết khối lượng riêng Ethanol là $D = 0{,}8\\text{ g/mL}$).',
            exampleSolutionMd: '$V_{\\text{Ethanol}} = 250 \\cdot \\frac{70}{100} = 175\\text{ mL}$.\n$m_{\\text{Ethanol}} = 175 \\cdot 0{,}8 = \\mathbf{140\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-hoa-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong $500\\text{ mL}$ cồn $40^\\circ$ có bao nhiêu mL Ethanol nguyên chất?',
                hintMd: '$V = 500 \\times 40 / 100$.',
                expectedAnswer: '200',
                solutionMd: '$V_{\\text{Ethanol}} = 500 \\cdot 0{,}4 = \\mathbf{200\\text{ mL}}$.',
              },
              {
                id: 'g9-hoa-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đốt cháy hoàn toàn $9{,}2\\text{ g}$ $\\ce{C2H5OH}$ ($M = 46$). Tính thể tích khí $\\ce{CO2}$ thu được ở đkc ($24{,}79\\text{ L/mol}$, làm tròn 2 chữ số thập phân).',
                hintMd: '$n_{\\ce{C2H5OH}} = 9{,}2/46 = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 0{,}4\\text{ mol}$.',
                expectedAnswer: '9.92',
                solutionMd: '$n_{\\ce{C2H5OH}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 2\\cdot 0{,}2 = 0{,}4\\text{ mol}$.\n$V_{\\ce{CO2}} = 0{,}4 \\times 24{,}79 = 9{,}916 \\approx \\mathbf{9{,}92\\text{ L}}$.',
              },
            ],
          },
          {
            id: 'g9-hoa-d3',
            typeName: 'Dạng 3 (Nâng cao): Phản ứng Ester hóa có chất dư & Hiệu suất $H\\%$',
            level: 'NANG_CAO',
            methodSteps: [
              'Tính số mol cả 2 chất đầu ($n_{\\text{acid}}, n_{\\text{alcohol}}$) → **so sánh chọn số mol NHỎ HƠN** để tính theo chất hết!',
              'Tính khối lượng ester thực tế: $m_{\\text{ester}} = n_{\\text{nhỏ}} \\cdot 88 \\cdot \\frac{H}{100}$.',
            ],
            examplePromptMd: 'Đun nóng $12\\text{ g}$ $\\ce{CH3COOH}$ ($M=60$) với $13{,}8\\text{ g}$ $\\ce{C2H5OH}$ ($M=46$), xúc tác $\\ce{H2SO4}$ đặc, hiệu suất $H = 75\\%$. Tính khối lượng Ethyl acetate thu được.',
            exampleSolutionMd:
              '$n_{\\text{acid}} = \\frac{12}{60} = 0{,}2\\text{ mol}$; $n_{\\text{alcohol}} = \\frac{13{,}8}{46} = 0{,}3\\text{ mol}$.\nVì $0{,}2 < 0{,}3$ nên tính theo **acid** ($0{,}2\\text{ mol}$).\n$m_{\\text{ester}} = 0{,}2 \\cdot 88 \\cdot 75\\% = \\mathbf{13{,}2\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-hoa-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Đun $0{,}5\\text{ mol}$ $\\ce{CH3COOH}$ với $0{,}4\\text{ mol}$ $\\ce{C2H5OH}$ đạt hiệu suất $80\\%$. Tính khối lượng Ethyl acetate ($M = 88$) tạo thành (g).',
                hintMd: 'Chọn số mol nhỏ hơn là $0{,}4\\text{ mol}$! Nhân $88 \\times 0{,}8$.',
                expectedAnswer: '28.16',
                solutionMd: 'Tính theo $\\ce{C2H5OH}$ ($0{,}4 < 0{,}5$): $m = 0{,}4 \\cdot 88 \\cdot 0{,}8 = \\mathbf{28{,}16\\text{ g}}$.',
              },
              {
                id: 'g9-hoa-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Thực hiện phản ứng ester hóa giữa $6\\text{ g}$ $\\ce{CH3COOH}$ và $6{,}9\\text{ g}$ $\\ce{C2H5OH}$ thu được $6{,}16\\text{ g}$ Ethyl acetate. Tính hiệu suất phản ứng ($\\%$).',
                hintMd: '$n_{\\text{acid}} = 0{,}1\\text{ mol} < n_{\\text{alcohol}} = 0{,}15\\text{ mol}$. $n_{\\text{ester}} = 6{,}16 / 88 = 0{,}07\\text{ mol}$.',
                expectedAnswer: '70',
                solutionMd: '$n_{\\text{acid}} = 0{,}1 < n_{\\text{alcohol}} = 0{,}15 \\Rightarrow$ tính theo acid.\n$n_{\\text{ester}} = \\frac{6{,}16}{88} = 0{,}07\\text{ mol} \\Rightarrow H = \\frac{0{,}07}{0{,}1}\\cdot 100\\% = \\mathbf{70\\%}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hóa 9',
          title: 'Bảo toàn Carbon tính nhanh $\\ce{CO2}$ không cần cân bằng PTHH cháy',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Cân bằng nguyên phương trình đốt cháy $\\ce{C2H5OH + 3O2 -> 2CO2 + 3H2O}$.',
          proMd: 'Nhìn số nguyên tử $C$ trong công thức: $1$ phân tử $\\ce{C2H5OH}$ có $2C \\Rightarrow n_{\\ce{CO2}} = 2 \\cdot n_{\\ce{C2H5OH}}$ ngay lập tức!',
          traps: ['Quên điều kiện $\\ce{H2SO4}$ đặc, đun nóng và mũi tên hai chiều trong phản ứng ester hóa; quên chọn số mol chất hết khi tính hiệu suất!'],
        },
        quickChecks: [
          {
            id: 'g9-hoa-q1',
            questionMd: 'Đốt cháy hoàn toàn $0{,}3\\text{ mol}$ $\\ce{C2H5OH}$ thu được bao nhiêu mol $\\ce{CO2}$?',
            options: ['$0{,}3\\text{ mol}$', '$0{,}6\\text{ mol}$', '$0{,}9\\text{ mol}$', '$1{,}2\\text{ mol}$'],
            correctIdx: 1,
            explainMd: 'Bảo toàn C: $n_{\\ce{CO2}} = 2 \\cdot 0{,}3 = 0{,}6\\text{ mol}$.',
          },
        ],
      },
    ],
  },
  // ==================== KHTN 9 (VẬT LÍ) ====================
  {
    id: 'g9-khtn-c2',
    grade: 9,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 2,
    titleKntt: 'Điện học (Định luật Ohm, Công suất điện) & Quang học (KHTN 9 · Vật lí)',
    titleCtst: 'Mạch nối tiếp – song song · Công suất điện & Thấu kính (CTST)',
    ctstRef: 'Chủ đề 2–4 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-ly-1',
        lessonNumber: 1,
        titleKntt: 'Định luật Ohm · Mạch điện hỗn hợp & Công suất tiêu thụ điện',
        titleCtst: 'Giải mạch điện nối tiếp, song song, hỗn hợp & Tính tiền điện',
        estimatedMinutes: 4,
        summaryBullets: [
          'Định luật Ohm: $I = \\frac{U}{R}$ ($I$: A, $U$: V, $R$: $\\Omega$).',
          'Mạch nối tiếp: $R_{\\text{tđ}} = R_1 + R_2$; $I = I_1 = I_2$. Mạch song song: $R_{\\text{tđ}} = \\frac{R_1 R_2}{R_1 + R_2}$; $U = U_1 = U_2$.',
          'Công suất điện: $P = U\\cdot I = I^2 R = \\frac{U^2}{R}$ (W). Điện năng: $A = P\\cdot t$ ($1\\text{ kWh} = 3{,}6\\cdot 10^6\\text{ J}$).',
        ],
        formulas: [
          { label: 'Định luật Ohm', latex: '$I = \\frac{U}{R};\\quad R_{//}=\\frac{R_1R_2}{R_1+R_2}$', note: 'Song song: tích chia tổng' },
          { label: 'Công suất & Điện năng', latex: '$P = U\\cdot I = I^2R = \\frac{U^2}{R};\\quad A = P\\cdot t$', note: 'Đổi kW và giờ để ra kWh (số điện)' },
        ],
        problemTypes: [
          {
            id: 'g9-ly-d1',
            typeName: 'Dạng 1: Tính điện trở tương đương & Cường độ dòng điện mạch cơ bản',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định cách mắc (nối tiếp hay song song).',
              'Tính $R_{\\text{tđ}} \\to I_{\\text{mạch}} = \\frac{U}{R_{\\text{tđ}}} \\to$ chia $U$ (nối tiếp) hoặc chia $I$ (song song).',
            ],
            examplePromptMd: 'Cho $R_1 = 6\\,\\Omega$ mắc song song với $R_2 = 12\\,\\Omega$ vào hiệu điện thế $U = 12\\text{ V}$. Tính $R_{\\text{tđ}}$ và cường độ dòng điện mạch chính.',
            exampleSolutionMd: '$R_{\\text{tđ}} = \\frac{6\\cdot 12}{6 + 12} = 4\\,\\Omega$.\n$I = \\frac{U}{R_{\\text{tđ}}} = \\frac{12}{4} = \\mathbf{3\\text{ A}}$.',
            practiceItems: [
              {
                id: 'g9-ly-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Mắc nối tiếp $R_1 = 8\\,\\Omega$ và $R_2 = 12\\,\\Omega$ vào nguồn $U = 40\\text{ V}$. Tính hiệu điện thế hai đầu $R_2$ (V).',
                hintMd: '$R_{\\text{tđ}} = 20\\,\\Omega \\Rightarrow I = 2\\text{ A} \\Rightarrow U_2 = I\\cdot R_2$.',
                expectedAnswer: '24',
                solutionMd: '$R_{\\text{tđ}} = 8 + 12 = 20\\,\\Omega \\Rightarrow I = \\frac{40}{20} = 2\\text{ A} \\Rightarrow U_2 = 2\\cdot 12 = \\mathbf{24\\text{ V}}$.',
              },
            ],
          },
          {
            id: 'g9-ly-d2',
            typeName: 'Dạng 2: Tính Công suất điện, Điện năng tiêu thụ (kWh) & Tiền điện thực tế',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi công suất $P$ từ W sang kW (chia $1000$) và thời gian $t$ sang giờ (h).',
              'Số chữ điện (kWh) $= P(\\text{kW}) \\times t(\\text{h})$.',
            ],
            examplePromptMd: 'Một máy lạnh công suất $1200\\text{ W}$ chạy $5$ giờ mỗi ngày trong $30$ ngày. Tính số điện (kWh) tiêu thụ trong tháng.',
            exampleSolutionMd: '$P = 1{,}2\\text{ kW}$; tổng thời gian $t = 5 \\cdot 30 = 150\\text{ h}$.\n$A = 1{,}2 \\cdot 150 = \\mathbf{180\\text{ kWh}}$.',
            practiceItems: [
              {
                id: 'g9-ly-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một bếp điện ghi $220\\text{ V} - 1100\\text{ W}$ dùng đúng hiệu điện thế $220\\text{ V}$ trong $30$ phút mỗi ngày. Tính điện năng tiêu thụ (kWh) trong $20$ ngày.',
                hintMd: '$1100\\text{ W} = 1{,}1\\text{ kW}$, $30$ phút $= 0{,}5\\text{ h}$.',
                expectedAnswer: '11',
                solutionMd: '$A = 1{,}1 \\times 0{,}5 \\times 20 = \\mathbf{11\\text{ kWh}}$.',
              },
            ],
          },
          {
            id: 'g9-ly-d3',
            typeName: 'Dạng 3 (Nâng cao): Mạch hỗn hợp có biến trở — Đèn sáng bình thường',
            level: 'NANG_CAO',
            methodSteps: [
              'Từ số ghi trên đèn ($U_{\\text{đm}} - P_{\\text{đm}}$), tính $I_{\\text{đm}} = \\frac{P_{\\text{đm}}}{U_{\\text{đm}}}$ và $R_Đ = \\frac{U_{\\text{đm}}^2}{P_{\\text{đm}}}$.',
              'Để đèn sáng bình thường: $I_Đ = I_{\\text{đm}}$ và $U_Đ = U_{\\text{đm}}$ → suy ra giá trị biến trở $R_b$.',
            ],
            examplePromptMd: 'Đèn ghi $6\\text{ V} - 3\\text{ W}$ mắc nối tiếp với biến trở $R_b$ vào nguồn $U = 9\\text{ V}$. Tìm $R_b$ để đèn sáng bình thường.',
            exampleSolutionMd: 'Đèn sáng bình thường: $I = I_{\\text{đm}} = \\frac{3}{6} = 0{,}5\\text{ A}$; $U_Đ = 6\\text{ V}$.\n$U_b = U - U_Đ = 9 - 6 = 3\\text{ V} \\Rightarrow R_b = \\frac{3}{0{,}5} = \\mathbf{6\\,\\Omega}$.',
            practiceItems: [
              {
                id: 'g9-ly-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Cho mạch $R_1 = 4\\,\\Omega$ nối tiếp với cụm $(R_2 = 6\\,\\Omega \\parallel R_x)$ mắc vào $U = 12\\text{ V}$. Biết cường độ dòng điện mạch chính $I = 1{,}5\\text{ A}$. Tìm $R_x$ ($\\Omega$).',
                hintMd: 'Tính $R_{\\text{tđ}} = U/I = 8\\,\\Omega \\Rightarrow R_{2x} = 8 - 4 = 4\\,\\Omega$. Giải $\\frac{6R_x}{6+R_x} = 4$.',
                expectedAnswer: '12',
                solutionMd: '$R_{\\text{tđ}} = \\frac{12}{1{,}5} = 8\\,\\Omega \\Rightarrow R_{2x} = 8 - 4 = 4\\,\\Omega$.\n$\\frac{6R_x}{6 + R_x} = 4 \\Leftrightarrow 6R_x = 24 + 4R_x \\Leftrightarrow R_x = \\mathbf{12\\,\\Omega}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Điện 9',
          title: '2 điện trở giống nhau mắc song song → chia đôi ngay ($R_{//}=R/2$)',
          standardTime: '1 phút',
          proTime: '3 giây',
          standardMd: 'Bấm phân số $\\frac{1}{R} = \\frac{1}{10} + \\frac{1}{10}$ rồi nghịch đảo.',
          proMd: 'Có $n$ điện trở giống hệt nhau $R$ mắc song song thì $R_{\\text{tđ}} = \\frac{R}{n}$ ngay lập tức!',
          traps: ['Quên nghịch đảo lại sau khi tính $\\frac{1}{R_{\\text{tđ}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$.'],
        },
        quickChecks: [
          {
            id: 'g9-ly-q1',
            questionMd: 'Hai điện trở $10\\,\\Omega$ mắc song song có điện trở tương đương là:',
            options: ['$20\\,\\Omega$', '$5\\,\\Omega$', '$10\\,\\Omega$', '$0{,}2\\,\\Omega$'],
            correctIdx: 1,
            explainMd: '$R_{\\text{tđ}} = 10 / 2 = 5\\,\\Omega$.',
          },
        ],
      },
    ],
  },
]
