import type { CurriculumChapter } from '@/types/curriculum'

export const G9_KHTN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 (VẬT LÍ) ====================
  {
    id: 'g9-khtn-c1',
    grade: 9,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 1,
    titleKntt: 'Chương 1: Năng lượng cơ học',
    titleCtst: 'Chủ đề 1: Năng lượng cơ học (Động năng · Thế năng · Công · Công suất)',
    ctstRef: 'Chủ đề 1 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Động năng, Thế năng trọng trường và Cơ năng',
        titleCtst: 'Động năng, Thế năng và Sự chuyển hóa cơ năng',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Động năng** là năng lượng vật có được do chuyển động: $W_{\\text{đ}} = \\frac{1}{2}mv^2$ (đơn vị: $\\text{J}$, nhớ đổi $v$ sang $\\text{m/s}$ bằng cách chia $3{,}6$).',
          '**Thế năng trọng trường** phụ thuộc trọng lượng $P = 10m$ và độ cao $h$ so với mốc chọn: $W_t = P\\cdot h = 10mh$.',
          '**Cơ năng** bằng tổng động năng và thế năng: $W = W_{\\text{đ}} + W_t$. Khi bỏ qua ma sát/lực cản không khí, cơ năng được **bảo toàn** (chuyển hóa qua lại giữa $W_{\\text{đ}}$ và $W_t$).',
        ],
        formulas: [
          { label: 'Động năng', latex: '$W_{\\text{đ}} = \\frac{1}{2}mv^2$', note: '$m$ (kg), $v$ (m/s), $W_{\\text{đ}}$ (J)' },
          { label: 'Thế năng trọng trường', latex: '$W_t = P\\cdot h = 10mh$', note: '$h$ (m) tính từ mốc thế năng' },
          { label: 'Cơ năng', latex: '$W = W_{\\text{đ}} + W_t = \\text{hằng số}$', note: 'Khi bỏ qua lực cản, ma sát' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c1-l1-d1',
            typeName: 'Dạng 1: Tính Động năng, Thế năng & Cơ năng của vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi toàn bộ đại lượng về chuẩn SI: $m$ (kg), $v$ (m/s = $\\text{km/h} : 3{,}6$), $h$ (m).',
              'Thay vào $W_{\\text{đ}} = \\frac{1}{2}mv^2$, $W_t = 10mh$ và cộng lại ra cơ năng $W$.',
            ],
            examplePromptMd: 'Một vật khối lượng $m = 2\\text{ kg}$ đang bay ở độ cao $h = 5\\text{ m}$ với tốc độ $v = 4\\text{ m/s}$ (mốc thế năng ở mặt đất). Tính động năng, thế năng và cơ năng của vật.',
            exampleSolutionMd:
              '• Động năng: $W_{\\text{đ}} = \\frac{1}{2}\\cdot 2\\cdot 4^2 = \\mathbf{16\\text{ J}}$.\n• Thế năng: $W_t = 10\\cdot 2\\cdot 5 = \\mathbf{100\\text{ J}}$.\n• Cơ năng: $W = 16 + 100 = \\mathbf{116\\text{ J}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính động năng (J) của một quả bóng khối lượng $0{,}5\\text{ kg}$ đang bay với tốc độ $6\\text{ m/s}$.',
                hintMd: 'Dùng $W_{\\text{đ}} = \\frac{1}{2}mv^2$.',
                expectedAnswer: '9',
                solutionMd: '$W_{\\text{đ}} = \\frac{1}{2}\\cdot 0{,}5 \\cdot 6^2 = \\mathbf{9}$ J.',
              },
              {
                id: 'g9-khtn-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính thế năng trọng trường (J) của vật khối lượng $4\\text{ kg}$ ở độ cao $5\\text{ m}$ so với mặt đất (lấy $P = 10m$).',
                hintMd: '$W_t = 10mh$.',
                expectedAnswer: '200',
                solutionMd: '$W_t = 10 \\cdot 4 \\cdot 5 = \\mathbf{200}$ J.',
              },
            ],
          },
          {
            id: 'g9-khtn-c1-l1-d2',
            typeName: 'Dạng 2: Chuyển hóa và Bảo toàn cơ năng khi rơi tự do / ném lên',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính cơ năng toàn phần tại vị trí biết đủ dữ kiện (VD thả rơi từ $h$: $W = W_{t0} = 10mh$).',
              'Tại vị trí mới, dùng $W_{\\text{đ}}' + ' + W_t\' = W$ để tìm động năng hoặc tốc độ $v = \\sqrt{20h}$ khi chạm đất.',
            ],
            examplePromptMd: 'Thả rơi tự do một hòn đá từ độ cao $h = 20\\text{ m}$ (bỏ qua sức cản không khí). Tính tốc độ của hòn đá ngay trước khi chạm đất.',
            exampleSolutionMd:
              'Theo bảo toàn cơ năng, khi chạm đất ($h\' = 0$) toàn bộ thế năng chuyển thành động năng:\n$\\frac{1}{2}mv^2 = 10mh \\Rightarrow v = \\sqrt{20h} = \\sqrt{20\\cdot 20} = \\mathbf{20\\text{ m/s}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thả rơi một vật từ độ cao $5\\text{ m}$ (bỏ qua lực cản). Tính tốc độ vật ngay trước khi chạm đất (m/s).',
                hintMd: 'Dùng công thức rút ra từ bảo toàn cơ năng: $v = \\sqrt{20h}$.',
                expectedAnswer: '10',
                solutionMd: '$v = \\sqrt{20 \\cdot 5} = \\sqrt{100} = \\mathbf{10}$ m/s.',
              },
              {
                id: 'g9-khtn-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vật khối lượng $1\\text{ kg}$ thả rơi từ độ cao $10\\text{ m}$ (bỏ qua sức cản). Tính động năng (J) của vật khi rơi tới độ cao $4\\text{ m}$.',
                hintMd: 'Cơ năng không đổi $W = 100\\text{ J}$; tại $h\' = 4\\text{ m}$ có $W_t\' = 40\\text{ J}$.',
                expectedAnswer: '60',
                solutionMd: '$W = 10\\cdot 1\\cdot 10 = 100\\text{ J}$. Tại $h\' = 4\\text{ m}$: $W_t\' = 40\\text{ J} \\Rightarrow W_{\\text{đ}}\' = 100 - 40 = \\mathbf{60}$ J.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐỔI ĐƠN VỊ TỐC ĐỘ',
          title: 'Quy tắc chia $3{,}6$ đổi $\\text{km/h} \\to \\text{m/s}$ & Khử khối lượng $m$',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Thay thẳng $v = 36\\text{ km/h}$ vào $\\frac{1}{2}mv^2$ làm động năng sai lớn gấp $12{,}96$ lần!',
          proMd: 'Nhớ $36\\text{ km/h} = 10\\text{ m/s}$, $54\\text{ km/h} = 15\\text{ m/s}$, $72\\text{ km/h} = 20\\text{ m/s}$. Khi thả rơi bảo toàn cơ năng, khối lượng $m$ tự triệt tiêu hai vế nên $v = \\sqrt{20h}$ không phụ thuộc nặng nhẹ!',
          traps: [
            'Quên bình phương $v$ trong $\\frac{1}{2}mv^2$ hoặc quên đổi gam sang kilôgam.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c1-l1-q1',
            questionMd: 'Khi tốc độ của một ô tô tăng lên gấp $2$ lần (khối lượng không đổi), động năng của nó tăng gấp mấy lần?',
            options: ['$4$ lần', '$2$ lần', '$8$ lần', 'Không đổi'],
            correctIdx: 0,
            explainMd: 'Vì $W_{\\text{đ}} = \\frac{1}{2}mv^2$ tỉ lệ với $v^2$ nên $v$ tăng $2$ lần thì $W_{\\text{đ}}$ tăng $2^2 = 4$ lần.',
          },
        ],
      },
      {
        id: 'g9-khtn-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Công cơ học và Công suất ($A = F\\cdot s,\\; \\mathcal{P} = A/t$)',
        titleCtst: 'Công và Công suất cơ học',
        estimatedMinutes: 5,
        summaryBullets: [
          'Lực $F$ sinh công cơ học khi làm vật dịch chuyển quãng đường $s$ theo hướng của lực: $A = F\\cdot s$ ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$; $1\\text{ kJ} = 1000\\text{ J}$).',
          'Nếu lực **vuông góc** với phương dịch chuyển (VD trọng lực khi vật trượt ngang) hoặc vật đứng yên thì **công bằng $0$**.',
          '**Công suất** đặc trưng cho tốc độ thực hiện công: $\\mathcal{P} = \\frac{A}{t} = F\\cdot v$ (đơn vị: Watt $\\text{W} = \\text{J/s}$; $1\\text{ kW} = 1000\\text{ W}$).',
        ],
        formulas: [
          { label: 'Công cơ học', latex: '$A = F\\cdot s$', note: 'Nâng thẳng đứng: $A = P\\cdot h = 10mh$' },
          { label: 'Công suất', latex: '$\\mathcal{P} = \\frac{A}{t} = F\\cdot v$', note: 'Hiệu suất: $H = \\frac{A_{\\text{ích}}}{A_{\\text{tp}}}\\cdot 100\\%$' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c1-l2-d1',
            typeName: 'Dạng 1: Tính Công cơ học & Công suất động cơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định lực kéo $F$ (hoặc trọng lượng $P = 10m$), quãng đường $s$ (m) và thời gian $t$ (giây).',
              'Tính $A = F\\cdot s$ rồi $\\mathcal{P} = \\frac{A}{t}$, hoặc dùng trực tiếp $\\mathcal{P} = F\\cdot v$ khi chuyển động đều.',
            ],
            examplePromptMd: 'Một người kéo xe bằng lực $F = 150\\text{ N}$ đi quãng đường $20\\text{ m}$ trong $10\\text{ s}$. Tính công và công suất kéo.',
            exampleSolutionMd:
              'Công thực hiện: $A = 150\\cdot 20 = \\mathbf{3000\\text{ J}}$.\nCông suất: $\\mathcal{P} = \\frac{3000}{10} = \\mathbf{300\\text{ W}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nâng đều một bao gạo khối lượng $50\\text{ kg}$ lên cao $4\\text{ m}$ trong $10\\text{ s}$. Tính công suất nâng (W).',
                hintMd: '$P = 500\\text{ N} \\Rightarrow A = 500\\cdot 4 = 2000\\text{ J}$.',
                expectedAnswer: '200',
                solutionMd: '$A = 10\\cdot 50\\cdot 4 = 2000\\text{ J} \\Rightarrow \\mathcal{P} = \\frac{2000}{10} = \\mathbf{200}$ W.',
              },
              {
                id: 'g9-khtn-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một đầu máy kéo xe bằng lực $F = 2000\\text{ N}$ chạy đều với tốc độ $15\\text{ m/s}$. Tính công suất đầu máy theo đơn vị kW.',
                hintMd: '$\\mathcal{P} = F\\cdot v$ (W), rồi chia $1000$ đổi sang kW.',
                expectedAnswer: '30',
                solutionMd: '$\\mathcal{P} = 2000\\cdot 15 = 30\\,000\\text{ W} = \\mathbf{30}$ kW.',
              },
            ],
          },
          {
            id: 'g9-khtn-c1-l2-d2',
            typeName: 'Dạng 2: Hiệu suất máy cơ đơn giản & Bài toán cần cẩu / máy bơm',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính công có ích $A_{\\text{ích}} = P\\cdot h$ và công toàn phần $A_{\\text{tp}} = F\\cdot l$ (hoặc $\\mathcal{P}\\cdot t$).',
              'Áp dụng $H = \\frac{A_{\\text{ích}}}{A_{\\text{tp}}}\\cdot 100\\%$ để tìm hiệu suất hoặc khối lượng nâng được.',
            ],
            examplePromptMd: 'Một máy bơm công suất $1000\\text{ W}$, hiệu suất $80\\%$, bơm nước lên độ cao $10\\text{ m}$ trong $100\\text{ s}$. Tính khối lượng nước bơm được.',
            exampleSolutionMd:
              'Công toàn phần: $A_{\\text{tp}} = 1000\\cdot 100 = 100\\,000\\text{ J}$.\nCông có ích: $A_{\\text{ích}} = 80\\%\\cdot 100\\,000 = 80\\,000\\text{ J} = 10mh \\Rightarrow m = \\frac{80\\,000}{10\\cdot 10} = \\mathbf{800\\text{ kg}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Kéo vật khối lượng $40\\text{ kg}$ lên cao $3\\text{ m}$ bằng mặt phẳng nghiêng dài $6\\text{ m}$ với lực kéo $250\\text{ N}$. Tính hiệu suất (%) của mặt phẳng nghiêng.',
                hintMd: '$A_{\\text{ích}} = 400\\cdot 3 = 1200\\text{ J}$, $A_{\\text{tp}} = 250\\cdot 6 = 1500\\text{ J}$.',
                expectedAnswer: '80',
                solutionMd: '$H = \\frac{1200}{1500}\\cdot 100\\% = \\mathbf{80}\\%$.',
              },
              {
                id: 'g9-khtn-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một cần cẩu công suất $5\\text{ kW}$ nâng đều vật $1000\\text{ kg}$ lên cao $12\\text{ m}$ (bỏ qua hao phí). Tính thời gian nâng (giây).',
                hintMd: 'Đổi $5\\text{ kW} = 5000\\text{ W}$, tính $A = 10mh = 120\\,000\\text{ J}$ rồi $t = A / \\mathcal{P}$.',
                expectedAnswer: '24',
                solutionMd: '$t = \\frac{10\\cdot 1000\\cdot 12}{5000} = \\mathbf{24}$ giây.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC MỞ RỘNG',
          title: 'Dùng ngay $\\mathcal{P} = F\\cdot v$ tiết kiệm 50% phép tính bài chuyển động đều',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Đặt ẩn thời gian $t$, tính $s = vt$, rồi lại chia cho $t$ rất rườm rà.',
          proMd: 'Khi vật chuyển động đều với vận tốc $v$ (m/s), dùng thẳng $\\mathcal{P} = F\\cdot v$ ra ngay kết quả trong $1$ phép nhân!',
          traps: [
            'Quên đổi phút sang giây hoặc kW sang W khi tính $A = \\mathcal{P}\\cdot t$.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c1-l2-q1',
            questionMd: 'Trường hợp nào sau đây **KHÔNG** có công cơ học thực hiện lên vật?',
            options: [
              'Người lực sĩ giữ yên quả tạ trên cao suốt $5$ giây',
              'Cần cẩu nâng thùng hàng từ mặt đất lên xe tải',
              'Đầu máy kéo đoàn tàu chạy trên đường ray',
              'Quả táo rơi từ cành cây xuống mặt đất',
            ],
            correctIdx: 0,
            explainMd: 'Khi giữ yên quả tạ, quãng đường dịch chuyển $s = 0$ nên công cơ học bằng $0$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 (VẬT LÍ) ====================
  {
    id: 'g9-khtn-c2',
    grade: 9,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 2,
    titleKntt: 'Chương 2: Ánh sáng',
    titleCtst: 'Chủ đề 2: Ánh sáng (Khúc xạ · Phản xạ toàn phần · Lăng kính · Thấu kính)',
    ctstRef: 'Chủ đề 2 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Khúc xạ ánh sáng, Phản xạ toàn phần & Sự tán sắc qua Lăng kính',
        titleCtst: 'Định luật khúc xạ ánh sáng · Phản xạ toàn phần · Lăng kính',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Định luật khúc xạ ánh sáng:** $n_1\\sin i = n_2\\sin r$ (từ không khí $n_1 = 1$ vào môi trường chiết suất $n$: $\\frac{\\sin i}{\\sin r} = n$, góc khúc xạ $r < i$).',
          'Chiết suất tuyệt đối $n = \\frac{c}{v} \\ge 1$ ($c = 3\\cdot 10^8\\text{ m/s}$ là tốc độ ánh sáng trong chân không).',
          '**Phản xạ toàn phần** xảy ra khi thỏa đồng thời **2 điều kiện**: (1) Ánh sáng truyền từ môi trường chiết quang hơn sang kém hơn ($n_1 > n_2$); (2) Góc tới $i \\ge i_{\\text{th}}$ với $\\sin i_{\\text{th}} = \\frac{n_2}{n_1}$. Ứng dụng: **cáp quang** truyền internet.',
          '**Lăng kính** tách chùm ánh sáng trắng thành dải màu liên tục từ **Đỏ → Cam → Vàng → Lục → Lam → Chàm → Tím** (tia đỏ lệch ít nhất, tia tím lệch nhiều nhất).',
        ],
        formulas: [
          { label: 'Định luật khúc xạ', latex: '$n_1 \\sin i = n_2 \\sin r$', note: 'Góc $i, r$ luôn đo so với **pháp tuyến**!' },
          { label: 'Góc tới hạn PXTP', latex: '$\\sin i_{\\text{th}} = \\frac{n_2}{n_1} \\; (n_1 > n_2)$', note: 'Chiết suất: $n = \\frac{c}{v}$' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c2-l1-d1',
            typeName: 'Dạng 1: Vận dụng định luật khúc xạ ánh sáng & Chiết suất môi trường',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra góc đề cho là góc tới $i$ (hợp với pháp tuyến) hay góc hợp với mặt phân cách ($i = 90^\\circ - \\alpha$).',
              'Áp dụng $n_1\\sin i = n_2\\sin r$ hoặc $v = \\frac{c}{n}$.',
            ],
            examplePromptMd: 'Chiếu tia sáng từ không khí ($n_1 = 1$) vào khối thủy tinh chiết suất $n_2 = \\sqrt{2}$ với góc tới $i = 45^\\circ$. Tính góc khúc xạ $r$.',
            exampleSolutionMd: '$\\sin r = \\frac{n_1\\sin i}{n_2} = \\frac{1\\cdot \\frac{\\sqrt{2}}{2}}{\\sqrt{2}} = \\frac{1}{2} \\Rightarrow r = \\mathbf{30^\\circ}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Chiếu tia sáng từ không khí vào nước (chiết suất $n = \\frac{4}{3}$) với $\\sin i = 0{,}8$. Tính $\\sin r$ (viết số thập phân).',
                hintMd: '$\\sin r = \\frac{\\sin i}{n}$.',
                expectedAnswer: '0.6',
                solutionMd: '$\\sin r = \\frac{0{,}8}{4/3} = 0{,}8 \\cdot \\frac{3}{4} = \\mathbf{0{,}6}$.',
              },
              {
                id: 'g9-khtn-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tốc độ ánh sáng trong chân không $c = 3\\cdot 10^8\\text{ m/s}$, chiết suất thủy tinh $n = 1{,}5$. Tính tốc độ ánh sáng trong thủy tinh theo đơn vị $10^8\\text{ m/s}$.',
                hintMd: '$v = \\frac{c}{n}$.',
                expectedAnswer: '2',
                solutionMd: '$v = \\frac{3\\cdot 10^8}{1{,}5} = \\mathbf{2}\\cdot 10^8\\text{ m/s}$.',
              },
            ],
          },
          {
            id: 'g9-khtn-c2-l1-d2',
            typeName: 'Dạng 2: Điều kiện Phản xạ toàn phần & Góc tới hạn $i_{\\text{th}}$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kiểm tra điều kiện $n_1 > n_2$ (nếu truyền từ không khí vào nước thì KHÔNG BAO GIỜ có PXTP!).',
              'Tính $\\sin i_{\\text{th}} = \\frac{n_2}{n_1}$ rồi so sánh góc tới $i$ với $i_{\\text{th}}$.',
            ],
            examplePromptMd: 'Tính góc tới hạn phản xạ toàn phần khi ánh sáng truyền từ thủy tinh ($n_1 = \\sqrt{2}$) ra không khí ($n_2 = 1$).',
            exampleSolutionMd: '$\\sin i_{\\text{th}} = \\frac{1}{\\sqrt{2}} \\Rightarrow i_{\\text{th}} = \\mathbf{45^\\circ}$. Nếu chiếu với $i \\ge 45^\\circ$ sẽ xảy ra phản xạ toàn phần.',
            practiceItems: [
              {
                id: 'g9-khtn-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ánh sáng truyền từ môi trường trong suốt chiết suất $n_1 = 2$ ra không khí ($n_2 = 1$). Tính góc tới hạn $i_{\\text{th}}$ (độ).',
                hintMd: '$\\sin i_{\\text{th}} = \\frac{1}{2}$.',
                expectedAnswer: '30',
                solutionMd: '$\\sin i_{\\text{th}} = \\frac{1}{2} \\Rightarrow i_{\\text{th}} = \\mathbf{30^\\circ}$.',
              },
              {
                id: 'g9-khtn-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tia sáng truyền từ thủy tinh ($n_1 = 1{,}5$) sang nước ($n_2 = 1{,}2$). Tính $\\sin i_{\\text{th}}$ (viết số thập phân).',
                hintMd: '$\\sin i_{\\text{th}} = \\frac{n_2}{n_1}$.',
                expectedAnswer: '0.8',
                solutionMd: '$\\sin i_{\\text{th}} = \\frac{1{,}2}{1{,}5} = \\mathbf{0{,}8}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TRÁNH BẪY GÓC TỚI',
          title: 'Luôn kiểm tra "góc với pháp tuyến" hay "góc với mặt nước"',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Thấy đề cho "tia tới hợp với mặt nước góc $30^\\circ$" liền thế $i = 30^\\circ$ → sai hoàn toàn!',
          proMd: 'Góc tới $i$ luôn tính từ **pháp tuyến vuông góc mặt phân cách**: nếu hợp với mặt nước $30^\\circ$ thì $i = 90^\\circ - 30^\\circ = 60^\\circ$!',
          traps: [
            'Quên kiểm tra chiều truyền ($n_1 > n_2$) trong câu hỏi trắc nghiệm phản xạ toàn phần.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c2-l1-q1',
            questionMd: 'Khi chiếu chùm ánh sáng trắng hẹp qua lăng kính thủy tinh, tia sáng màu nào bị lệch nhiều nhất về phía đáy lăng kính?',
            options: ['Tia màu tím', 'Tia màu đỏ', 'Tia màu vàng', 'Tia màu lục'],
            correctIdx: 0,
            explainMd: 'Chiết suất thủy tinh với ánh sáng tím lớn nhất nên tia tím bị khúc xạ (lệch) nhiều nhất, tia đỏ lệch ít nhất.',
          },
        ],
      },
      {
        id: 'g9-khtn-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Thấu kính hội tụ, Thấu kính phân kì và Kính lúp',
        titleCtst: 'Sự tạo ảnh qua Thấu kính & Ứng dụng Kính lúp',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Hai tia sáng đặc biệt** vẽ ảnh nhanh qua thấu kính: (1) Tia qua quang tâm $O$ **truyền thẳng**; (2) Tia song song trục chính cho tia ló qua tiêu điểm $F\'$ (TKHT) hoặc có đường kéo dài qua tiêu điểm $F$ (TKPK).',
          '**Thấu kính hội tụ ($f$):** vật ngoài $F$ ($d > f$) cho **ảnh thật, ngược chiều**; vật trong $F$ ($d < f$) cho **ảnh ảo, cùng chiều, lớn hơn vật** (nguyên lí **Kính lúp**).',
          '**Thấu kính phân kì:** vật ở mọi vị trí luôn cho **ảnh ảo, cùng chiều, nhỏ hơn vật** và nằm trong khoảng tiêu cự.',
          '**Kính lúp:** là TKHT tiêu cự ngắn ($f < 25\\text{ cm}$), số bội giác $G = \\frac{25}{f}$ (với $f$ tính bằng cm).',
        ],
        formulas: [
          { label: 'Liên hệ ảnh – vật (TKHT, ảnh thật)', latex: '$\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d\'};\\quad \\frac{h\'}{h} = \\frac{d\'}{d}$', note: 'Chứng minh nhanh bằng 2 cặp tam giác đồng dạng' },
          { label: 'TKPK (ảnh ảo) & Kính lúp', latex: '$\\frac{1}{f} = \\frac{1}{d\'} - \\frac{1}{d}\\; (\\text{TKPK});\\quad G = \\frac{25}{f\\text{ (cm)}}$', note: 'Ảnh ảo TKHT: $\\frac{1}{f} = \\frac{1}{d} - \\frac{1}{d\'}$' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c2-l2-d1',
            typeName: 'Dạng 1: Xác định tính chất, vị trí & kích thước ảnh qua Thấu kính hội tụ',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh $d$ với $f$ và $2f$: $d > 2f$ (thật, nhỏ hơn); $d = 2f$ (thật, bằng vật); $f < d < 2f$ (thật, lớn hơn); $d < f$ (ảo, lớn hơn).',
              'Dùng đồng dạng tam giác (hoặc $\\frac{1}{f} = \\frac{1}{d} + \\frac{1}{d\'}$) tính $d\'$ và $h\' = h\\cdot\\frac{d\'}{d}$.',
            ],
            examplePromptMd: 'Vật $AB = 2\\text{ cm}$ đặt vuông góc trục chính TKHT tiêu cự $f = 10\\text{ cm}$, cách thấu kính $d = 15\\text{ cm}$. Tính khoảng cách từ ảnh đến thấu kính và chiều cao ảnh.',
            exampleSolutionMd:
              'Vì $f < d < 2f$ nên ảnh là ảnh thật, ngược chiều, lớn hơn vật.\n$\\frac{1}{d\'} = \\frac{1}{f} - \\frac{1}{d} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30} \\Rightarrow d\' = \\mathbf{30\\text{ cm}}$.\nChiều cao ảnh: $h\' = h\\cdot\\frac{d\'}{d} = 2\\cdot\\frac{30}{15} = \\mathbf{4\\text{ cm}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đặt vật sáng trước TKHT tiêu cự $f = 12\\text{ cm}$ một khoảng $d = 24\\text{ cm}$. Ảnh thật cách thấu kính bao nhiêu cm?',
                hintMd: 'Khi $d = 2f$, ảnh đối xứng nên $d\' = 2f$.',
                expectedAnswer: '24',
                solutionMd: '$\\frac{1}{d\'} = \\frac{1}{12} - \\frac{1}{24} = \\frac{1}{24} \\Rightarrow d\' = \\mathbf{24}$ cm.',
              },
              {
                id: 'g9-khtn-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vật $AB = 3\\text{ cm}$ đặt cách TKHT ($f = 10\\text{ cm}$) một khoảng $d = 15\\text{ cm}$. Tính chiều cao ảnh $A\'B\'$ (cm).',
                hintMd: 'Tính $d\' = 30\\text{ cm}$ rồi suy ra $h\' = 3\\cdot \\frac{30}{15}$.',
                expectedAnswer: '6',
                solutionMd: '$d\' = 30\\text{ cm} \\Rightarrow h\' = 3\\cdot \\frac{30}{15} = \\mathbf{6}$ cm.',
              },
            ],
          },
          {
            id: 'g9-khtn-c2-l2-d2',
            typeName: 'Dạng 2: Bài toán Thấu kính phân kì & Số bội giác Kính lúp',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kính lúp: dùng $G = \\frac{25}{f}$ tìm tiêu cự $f$; phải đặt vật trong khoảng $d < f$ để soi được ảnh ảo phóng đại.',
              'TKPK: dùng $\\frac{1}{d\'} = \\frac{1}{d} + \\frac{1}{f}$ (vì $d\' < f$ và $d\' < d$ luôn đúng!).',
            ],
            examplePromptMd: 'Trên vành một kính lúp có ghi $5\\times$. Tính tiêu cự kính lúp và cho biết cần đặt vật trong khoảng nào trước kính?',
            exampleSolutionMd: 'Tiêu cự: $f = \\frac{25}{G} = \\frac{25}{5} = \\mathbf{5\\text{ cm}}$. Cần đặt vật cách kính nhỏ hơn $5\\text{ cm}$ ($d < 5\\text{ cm}$) để quan sát ảnh ảo cùng chiều, lớn hơn vật.',
            practiceItems: [
              {
                id: 'g9-khtn-c2-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một kính lúp có ghi $10\\times$. Tiêu cự $f$ của kính lúp bằng bao nhiêu cm?',
                hintMd: '$f = \\frac{25}{G}$.',
                expectedAnswer: '2.5',
                solutionMd: '$f = \\frac{25}{10} = \\mathbf{2{,}5}$ cm.',
              },
              {
                id: 'g9-khtn-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Đặt vật sáng cách thấu kính phân kì (tiêu cự $f = 12\\text{ cm}$) một khoảng $d = 12\\text{ cm}$. Ảnh ảo cách thấu kính bao nhiêu cm?',
                hintMd: 'Với TKPK: $\\frac{1}{d\'} = \\frac{1}{d} + \\frac{1}{f} = \\frac{1}{12} + \\frac{1}{12}$.',
                expectedAnswer: '6',
                solutionMd: '$\\frac{1}{d\'} = \\frac{2}{12} = \\frac{1}{6} \\Rightarrow d\' = \\mathbf{6}$ cm (ảnh ảo bằng nửa vật).',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHÂN BIỆT NHANH ẢNH ẢO',
          title: 'Ảo LỚN là Hội tụ — Ảo NHỎ là Phân kì',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Lúng túng khi đề cho ảnh cùng chiều vật nhưng không nói rõ là loại thấu kính nào.',
          proMd: 'Cả hai thấu kính đều tạo được ảnh ảo cùng chiều, nhưng **ảnh ảo LỚN hơn vật 100% là TKHT**, còn **ảnh ảo NHỎ hơn vật 100% là TKPK**!',
          traps: [
            'Quên ghi mũi tên chỉ chiều truyền tia sáng và vẽ tia ảo bằng nét liền thay vì nét đứt.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c2-l2-q1',
            questionMd: 'Đặc điểm ảnh của một vật thật tạo bởi **thấu kính phân kì** là:',
            options: [
              'Luôn là ảnh ảo, cùng chiều và nhỏ hơn vật',
              'Luôn là ảnh ảo, cùng chiều và lớn hơn vật',
              'Luôn là ảnh thật, ngược chiều với vật',
              'Tùy vị trí có thể thật hoặc ảo',
            ],
            correctIdx: 0,
            explainMd: 'Thấu kính phân kì luôn cho ảnh ảo, cùng chiều, nhỏ hơn vật và nằm trong khoảng tiêu cự.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 3 (VẬT LÍ) ====================
  {
    id: 'g9-khtn-c3',
    grade: 9,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 3,
    titleKntt: 'Chương 3: Điện',
    titleCtst: 'Chủ đề 3: Điện (Định luật Ohm · Đoạn mạch nối tiếp – song song · Công suất điện)',
    ctstRef: 'Chủ đề 3 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Định luật Ohm, Điện trở dây dẫn & Mạch nối tiếp – song song – hỗn hợp',
        titleCtst: 'Định luật Ohm và Đoạn mạch nối tiếp, song song',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Định luật Ohm:** $I = \\frac{U}{R}$; điện trở dây dẫn phụ thuộc vật liệu, chiều dài, tiết diện: $R = \\rho\\frac{l}{S}$.',
          '**Mạch nối tiếp:** $I = I_1 = I_2$; $U = U_1 + U_2$; $R_{\\text{tđ}} = R_1 + R_2$.',
          '**Mạch song song:** $U = U_1 = U_2$; $I = I_1 + I_2$; $\\frac{1}{R_{\\text{tđ}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\Rightarrow R_{\\text{tđ}} = \\frac{R_1 R_2}{R_1 + R_2}$.',
        ],
        formulas: [
          { label: 'Định luật Ohm & Điện trở dây', latex: '$I = \\frac{U}{R};\\quad R = \\rho\\frac{l}{S}$', note: '$1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$' },
          { label: 'Nối tiếp & Song song', latex: '$R_{\\text{nt}} = R_1 + R_2;\\quad R_{\\text{ss}} = \\frac{R_1 R_2}{R_1 + R_2}$', note: '$R_{\\text{ss}}$ luôn nhỏ hơn từng điện trở thành phần' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c3-l1-d1',
            typeName: 'Dạng 1: Tính điện trở tương đương, cường độ dòng điện & hiệu điện thế',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc sơ đồ mạch để phân biệt nối tiếp hay song song, tính $R_{\\text{tđ}}$ trước.',
              'Tính $I = \\frac{U}{R_{\\text{tđ}}}$ rồi tách ngược ra từng nhánh bằng $I$ chung (nối tiếp) hay $U$ chung (song song).',
            ],
            examplePromptMd: 'Hai điện trở $R_1 = 6\\,\\Omega$ và $R_2 = 12\\,\\Omega$ mắc nối tiếp vào hiệu điện thế $U = 18\\text{ V}$. Tính $R_{\\text{tđ}}, I, U_1, U_2$.',
            exampleSolutionMd: '$R_{\\text{tđ}} = 6 + 12 = \\mathbf{18\\,\\Omega}$; $I = \\frac{18}{18} = \\mathbf{1\\text{ A}}$; $U_1 = 1\\cdot 6 = \\mathbf{6\\text{ V}}$; $U_2 = 1\\cdot 12 = \\mathbf{12\\text{ V}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính điện trở tương đương ($\\Omega$) của hai điện trở $R_1 = 10\\,\\Omega$ và $R_2 = 15\\,\\Omega$ mắc **song song**.',
                hintMd: '$R_{\\text{tđ}} = \\frac{10\\cdot 15}{10 + 15}$.',
                expectedAnswer: '6',
                solutionMd: '$R_{\\text{tđ}} = \\frac{150}{25} = \\mathbf{6}\\,\\Omega$.',
              },
              {
                id: 'g9-khtn-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Đặt $U = 12\\text{ V}$ vào mạch gồm $R_1 = 4\\,\\Omega$ nối tiếp $R_2 = 8\\,\\Omega$. Tính cường độ dòng điện mạch chính (A).',
                hintMd: '$R_{\\text{tđ}} = 12\\,\\Omega$, áp dụng $I = U/R_{\\text{tđ}}$.',
                expectedAnswer: '1',
                solutionMd: '$I = \\frac{12}{4 + 8} = \\mathbf{1}$ A.',
              },
            ],
          },
          {
            id: 'g9-khtn-c3-l1-d2',
            typeName: 'Dạng 2: Mạch hỗn hợp & Công thức điện trở dây dẫn $R = \\rho l/S$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Mạch hỗn hợp $R_1 \\text{ nt } (R_2 \\parallel R_3)$: gom cụm song song $R_{23}$ trước, rồi cộng $R_1$ ra $R_{\\text{tđ}}$.',
              'Bài dây dẫn: đổi tiết diện $\\text{mm}^2 \\to \\times 10^{-6}\\text{ m}^2$ trước khi bấm máy.',
            ],
            examplePromptMd: 'Mạch gồm $R_1 = 4\\,\\Omega$ nối tiếp cụm $(R_2 = 6\\,\\Omega \\parallel R_3 = 12\\,\\Omega)$ mắc vào $U = 24\\text{ V}$. Tính $I$ mạch chính và $I_2, I_3$.',
            exampleSolutionMd:
              '$R_{23} = \\frac{6\\cdot 12}{18} = 4\\,\\Omega \\Rightarrow R_{\\text{tđ}} = 4 + 4 = 8\\,\\Omega \\Rightarrow I = \\frac{24}{8} = \\mathbf{3\\text{ A}}$.\n$U_{23} = I\\cdot R_{23} = 3\\cdot 4 = 12\\text{ V} \\Rightarrow I_2 = \\frac{12}{6} = \\mathbf{2\\text{ A}}$, $I_3 = \\frac{12}{12} = \\mathbf{1\\text{ A}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Mạch gồm $R_1 = 5\\,\\Omega$ nối tiếp $(R_2 = 10\\,\\Omega \\parallel R_3 = 10\\,\\Omega)$ mắc vào $U = 20\\text{ V}$. Tính cường độ dòng điện mạch chính (A).',
                hintMd: '$R_{23} = 5\\,\\Omega \\Rightarrow R_{\\text{tđ}} = 10\\,\\Omega$.',
                expectedAnswer: '2',
                solutionMd: '$R_{23} = \\frac{10}{2} = 5\\,\\Omega \\Rightarrow R_{\\text{tđ}} = 5 + 5 = 10\\,\\Omega \\Rightarrow I = \\frac{20}{10} = \\mathbf{2}$ A.',
              },
              {
                id: 'g9-khtn-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một dây dẫn dài $l = 10\\text{ m}$, tiết diện $S = 0{,}2\\text{ mm}^2$, điện trở suất $\\rho = 1{,}6\\cdot 10^{-8}\\,\\Omega\\cdot\\text{m}$. Tính điện trở dây ($\\Omega$).',
                hintMd: 'Đổi $S = 0{,}2\\cdot 10^{-6}\\text{ m}^2 = 2\\cdot 10^{-7}\\text{ m}^2$.',
                expectedAnswer: '0.8',
                solutionMd: '$R = \\frac{1{,}6\\cdot 10^{-8}\\cdot 10}{2\\cdot 10^{-7}} = \\mathbf{0{,}8}\\,\\Omega$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHẨM NHANH SONG SONG',
          title: '$n$ điện trở bằng nhau mắc song song thì $R_{\\text{tđ}} = \\frac{R}{n}$',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Bấm $\\frac{1}{10} + \\frac{1}{10}$ rồi quên nghịch đảo lại ở bước cuối!',
          proMd: 'Hai điện trở giống nhau $10\\,\\Omega \\parallel 10\\,\\Omega \\to 5\\,\\Omega$; khác nhau luôn dùng thẳng tích trên tổng $\\frac{R_1 R_2}{R_1 + R_2}$ để không bao giờ quên nghịch đảo!',
          traps: [
            'Quên nghịch đảo kết quả khi tính $\\frac{1}{R_{\\text{tđ}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$.',
            'Quên đổi $\\text{mm}^2$ sang $\\text{m}^2$ (lệch $10^6$ lần!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c3-l1-q1',
            questionMd: 'Khi tăng hiệu điện thế đặt vào hai đầu một điện trở $R$ lên gấp $3$ lần thì điện trở $R$ thay đổi thế nào?',
            options: ['Không đổi', 'Tăng $3$ lần', 'Giảm $3$ lần', 'Tăng $9$ lần'],
            correctIdx: 0,
            explainMd: 'Điện trở $R$ chỉ phụ thuộc vật liệu, chiều dài, tiết diện dây dẫn — KHÔNG phụ thuộc vào $U$ và $I$!',
          },
        ],
      },
      {
        id: 'g9-khtn-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Năng lượng điện, Công suất điện & Tính tiền điện sinh hoạt',
        titleCtst: 'Năng lượng dòng điện & Công suất điện',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Năng lượng điện (điện năng tiêu thụ):** $W = U\\cdot I\\cdot t = \\mathcal{P}\\cdot t$ (Joule $\\text{J}$ hoặc $\\text{kWh}$ với $1\\text{ kWh} = 1\\text{ số điện} = 3{,}6\\cdot 10^6\\text{ J}$).',
          '**Công suất điện:** $\\mathcal{P} = U\\cdot I = I^2 R = \\frac{U^2}{R}$ (Watt $\\text{W}$).',
          'Số ghi trên thiết bị (VD **$220\\text{ V} - 1100\\text{ W}$**): hiệu điện thế định mức $U_{\\text{đm}}$ và công suất định mức $\\mathcal{P}_{\\text{đm}}$; từ đó tính được $R = \\frac{U_{\\text{đm}}^2}{\\mathcal{P}_{\\text{đm}}}$.',
        ],
        formulas: [
          { label: 'Công suất điện', latex: '$\\mathcal{P} = U\\cdot I = I^2 R = \\frac{U^2}{R}$', note: 'Định mức: $R = \\frac{U_{\\text{đm}}^2}{\\mathcal{P}_{\\text{đm}}}$' },
          { label: 'Điện năng & Số điện', latex: '$W = \\mathcal{P}\\cdot t;\\quad 1\\text{ kWh} = 3{,}6\\cdot 10^6\\text{ J}$', note: 'Đổi $\\mathcal{P}$ sang kW, $t$ sang giờ ra ngay số kWh' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c3-l2-d1',
            typeName: 'Dạng 1: Đọc số liệu định mức & Tính công suất tỏa nhiệt',
            level: 'THONG_HIEU',
            methodSteps: [
              'Từ nhãn ghi $U_{\\text{đm}} - \\mathcal{P}_{\\text{đm}}$: tính $I_{\\text{đm}} = \\frac{\\mathcal{P}_{\\text{đm}}}{U_{\\text{đm}}}$ và $R = \\frac{U_{\\text{đm}}^2}{\\mathcal{P}_{\\text{đm}}}$.',
              'Nếu mắc vào mạch có $I$ hoặc $U$ khác định mức: coi $R$ không đổi rồi dùng $\\mathcal{P} = I^2 R$ hoặc $\\frac{U^2}{R}$.',
            ],
            examplePromptMd: 'Một bóng đèn ghi $220\\text{ V} - 44\\text{ W}$ hoạt động bình thường ở $220\\text{ V}$. Tính cường độ dòng điện qua đèn và điện trở đèn.',
            exampleSolutionMd: '$I = \\frac{44}{220} = \\mathbf{0{,}2\\text{ A}}$; $R = \\frac{220^2}{44} = \\mathbf{1100\\,\\Omega}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một ấm đun siêu tốc ghi $220\\text{ V} - 1100\\text{ W}$ hoạt động bình thường. Tính cường độ dòng điện (A) chạy qua ấm.',
                hintMd: '$I = \\frac{\\mathcal{P}}{U}$.',
                expectedAnswer: '5',
                solutionMd: '$I = \\frac{1100}{220} = \\mathbf{5}$ A.',
              },
              {
                id: 'g9-khtn-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Dòng điện $I = 2\\text{ A}$ chạy qua điện trở $R = 20\\,\\Omega$. Tính công suất tỏa nhiệt (W) trên điện trở.',
                hintMd: 'Dùng $\\mathcal{P} = I^2 R$.',
                expectedAnswer: '80',
                solutionMd: '$\\mathcal{P} = 2^2 \\cdot 20 = \\mathbf{80}$ W.',
              },
            ],
          },
          {
            id: 'g9-khtn-c3-l2-d2',
            typeName: 'Dạng 2: Tính số điện (kWh), tiền điện & Công suất khi thay đổi hiệu điện thế',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi công suất sang $\\text{kW}$ (chia $1000$) và thời gian sang **giờ**, nhân nhau ra ngay số kWh.',
              'Khi hiệu điện thế giảm $k$ lần (điện trở không đổi), công suất giảm **$k^2$ lần**.',
            ],
            examplePromptMd: 'Một máy lạnh công suất $1500\\text{ W}$ hoạt động $4$ giờ mỗi ngày trong $30$ ngày. Tính tiền điện phải trả biết giá trung bình $2500$đ/kWh.',
            exampleSolutionMd:
              'Điện năng tiêu thụ: $W = 1{,}5\\text{ kW} \\times 4\\text{ h} \\times 30 = 180\\text{ kWh}$.\nTiền điện: $180 \\times 2500 = \\mathbf{450\\,000\\text{ đồng}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c3-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một bếp điện công suất $2000\\text{ W}$ sử dụng liên tục trong $1{,}5$ giờ tiêu thụ bao nhiêu kWh (số điện)?',
                hintMd: '$2000\\text{ W} = 2\\text{ kW}$, nhân với $1{,}5$ giờ.',
                expectedAnswer: '3',
                solutionMd: '$W = 2 \\times 1{,}5 = \\mathbf{3}$ kWh.',
              },
              {
                id: 'g9-khtn-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Mắc một bóng đèn ghi $220\\text{ V} - 100\\text{ W}$ vào hiệu điện thế $110\\text{ V}$ (coi điện trở không đổi). Công suất thực tế (W) của đèn là bao nhiêu?',
                hintMd: '$U$ giảm $2$ lần nên $\\mathcal{P} = \\frac{U^2}{R}$ giảm $2^2 = 4$ lần.',
                expectedAnswer: '25',
                solutionMd: '$\\mathcal{P}\' = \\mathcal{P}_{\\text{đm}}\\left(\\frac{110}{220}\\right)^2 = 100\\cdot \\frac{1}{4} = \\mathbf{25}$ W.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TỈ LỆ BÌNH PHƯƠNG',
          title: 'Dùng $\\frac{\\mathcal{P}\'}{\\mathcal{P}_{\\text{đm}}} = \\left(\\frac{U\'}{U_{\\text{đm}}}\\right)^2$ giải bài đèn sáng mờ trong 5 giây',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Tính $R = 220^2/100 = 484\\,\\Omega$ rồi lại lấy $110^2 / 484$ tốn nhiều bước dễ bấm nhầm.',
          proMd: 'Lập tỉ số $\\left(\\frac{U\'}{U_{\\text{đm}}}\\right)^2$ rút gọn trực tiếp: $U$ giảm một nửa $\\Rightarrow \\mathcal{P}$ giảm $4$ lần ngay lập tức!',
          traps: [
            'Quên đổi Watt sang kW khi tính số điện kWh.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c3-l2-q1',
            questionMd: '$1\\text{ kWh}$ (1 số điện) tương ứng với bao nhiêu Joule?',
            options: ['$3\\,600\\,000\\text{ J}$', '$1000\\text{ J}$', '$3600\\text{ J}$', '$60\\,000\\text{ J}$'],
            correctIdx: 0,
            explainMd: '$1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3\\,600\\,000\\text{ J} = 3{,}6\\cdot 10^6\\text{ J}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 4 (VẬT LÍ) ====================
  {
    id: 'g9-khtn-c4',
    grade: 9,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 4,
    titleKntt: 'Chương 4: Điện từ',
    titleCtst: 'Chủ đề 4: Điện từ (Cảm ứng điện từ · Dòng điện xoay chiều)',
    ctstRef: 'Chủ đề 4 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Hiện tượng Cảm ứng điện từ & Điều kiện xuất hiện dòng điện cảm ứng',
        titleCtst: 'Cảm ứng điện từ — Nguyên tắc tạo ra dòng điện',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Hiện tượng cảm ứng điện từ:** sự xuất hiện dòng điện trong cuộn dây dẫn kín khi đặt trong từ trường biến thiên.',
          '**Điều kiện cốt lõi:** **số đường sức từ xuyên qua tiết diện $S$ của cuộn dây dẫn kín phải BIẾN THIÊN** (tăng lên hoặc giảm đi liên tục).',
          'Nếu nam châm và cuộn dây đứng yên đối với nhau (số đường sức từ không đổi, dù mạnh đến đâu) thì **KHÔNG có dòng điện cảm ứng**.',
        ],
        formulas: [
          { label: 'Điều kiện Cảm ứng điện từ', latex: '$\\text{Cuộn dây kín} + \\text{Số đường sức từ xuyên qua } S \\text{ biến thiên} \\Rightarrow I_{\\text{cảm ứng}} \\neq 0$', note: 'Chuyển hóa Cơ năng → Điện năng' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c4-l1-d1',
            typeName: 'Dạng 1: Xác định trường hợp xuất hiện dòng điện cảm ứng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra cuộn dây có kín mạch không.',
              'Xét số đường sức từ xuyên qua lòng cuộn dây có thay đổi (tăng/giảm) trong quá trình đó không.',
            ],
            examplePromptMd: 'Đưa cực Bắc của thanh nam châm lại gần rồi giữ đứng yên trong lòng cuộn dây kín. Hỏi kim điện kế phản ứng ra sao?',
            exampleSolutionMd: '• Khi đưa lại gần: số đường sức từ xuyên qua cuộn dây tăng $\\Rightarrow$ **xuất hiện dòng điện cảm ứng**, kim điện kế lệch.\n• Khi giữ đứng yên: số đường sức từ không đổi $\\Rightarrow$ **không có dòng điện cảm ứng**, kim trở về vạch $0$.',
            practiceItems: [
              {
                id: 'g9-khtn-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đặt một cuộn dây kín gần nam châm điện. Khi đóng hoặc ngắt công tắc nam châm điện thì trong cuộn dây kín có dòng điện cảm ứng không?',
                hintMd: 'Đóng/ngắt dòng điện làm từ trường của nam châm điện tăng lên hoặc mất đi đột ngột.',
                expectedAnswer: 'Có',
                solutionMd: '**Có**, vì khi đóng/ngắt mạch, từ trường của nam châm điện thay đổi làm số đường sức từ xuyên qua cuộn dây biến thiên.',
              },
              {
                id: 'g9-khtn-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tại sao khi quay nam châm trước cuộn dây kín (như trong đinamô xe đạp) thì bóng đèn sáng liên tục?',
                hintMd: 'Quay liên tục làm số đường sức từ xuyên qua cuộn dây luân phiên tăng – giảm liên tục.',
                solutionMd: 'Khi nam châm quay đều, các cực N – S lần lượt lại gần và ra xa cuộn dây khiến số đường sức từ xuyên qua tiết diện cuộn dây biến thiên liên tục, duy trì dòng điện cảm ứng làm đèn sáng.',
              },
            ],
          },
          {
            id: 'g9-khtn-c4-l1-d2',
            typeName: 'Dạng 2: Chuyển hóa năng lượng & Ứng dụng cảm ứng điện từ trong đời sống',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ dạng năng lượng đầu vào (cơ năng từ gió, nước, bàn đạp) chuyển hóa thành điện năng.',
              'Liên hệ thực tế: máy phát điện, đinamô xe đạp, bếp từ, sạc không dây.',
            ],
            examplePromptMd: 'Bếp từ đun nóng đáy nồi kim loại nhưng mặt kính bếp không tự nóng lên trực tiếp dựa trên hiện tượng vật lí nào?',
            exampleSolutionMd: 'Dựa trên **hiện tượng cảm ứng điện từ**: cuộn dây dưới mặt kính tạo từ trường biến thiên sinh dòng điện cảm ứng (dòng Foucault) ngay trong đáy nồi sắt từ làm nồi tự tỏa nhiệt.',
            practiceItems: [
              {
                id: 'g9-khtn-c4-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong đinamô xe đạp, dạng năng lượng nào đã chuyển hóa thành điện năng?',
                hintMd: 'Bánh xe quay kéo núm đinamô quay theo.',
                expectedAnswer: 'cơ năng',
                solutionMd: '**Cơ năng** (động năng quay của bánh xe) chuyển hóa thành điện năng.',
              },
              {
                id: 'g9-khtn-c4-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đưa nam châm lại gần cuộn dây nhanh hơn thì cường độ dòng điện cảm ứng mạnh hơn hay yếu hơn? Vì sao?',
                hintMd: 'Xét tốc độ biến thiên của số đường sức từ.',
                solutionMd: '**Mạnh hơn**, vì đưa nhanh làm tốc độ biến thiên số đường sức từ qua cuộn dây lớn hơn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TỪ KHÓA VÀNG',
          title: 'Hễ thấy chữ "biến thiên" (tăng/giảm) là có dòng điện cảm ứng!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm lẫn rằng chỉ cần đặt cuộn dây trong từ trường rất mạnh là tự có điện.',
          proMd: 'Từ trường cực mạnh mà **đứng yên** vẫn $= 0$ dòng điện! Phải có sự **thay đổi (biến thiên)** số đường sức từ xuyên qua cuộn dây kín.',
          traps: [
            'Quên điều kiện mạch phải **kín** (mạch hở không có dòng điện chạy qua).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c4-l1-q1',
            questionMd: 'Điều kiện để xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là:',
            options: [
              'Số đường sức từ xuyên qua tiết diện cuộn dây biến thiên',
              'Cuộn dây đặt yên trong từ trường thật mạnh',
              'Cuộn dây nối với một viên pin một chiều',
              'Nam châm và cuộn dây cùng chuyển động thẳng đều với vận tốc bằng nhau',
            ],
            correctIdx: 0,
            explainMd: 'Khi nam châm và cuộn dây chuyển động cùng vận tốc (đứng yên tương đối với nhau), số đường sức từ không đổi nên không có dòng cảm ứng.',
          },
        ],
      },
      {
        id: 'g9-khtn-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Dòng điện xoay chiều, Các tác dụng & Ứng dụng thực tế',
        titleCtst: 'Nguyên tắc tạo ra dòng điện xoay chiều & Các tác dụng của dòng xoay chiều',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Dòng điện xoay chiều (AC)** là dòng điện cảm ứng có chiều **luân phiên thay đổi** theo thời gian (khác dòng một chiều DC của pin/ắc quy có chiều không đổi).',
          'Mạng điện dân dụng Việt Nam có hiệu điện thế hiệu dụng **$220\\text{ V}$** và tần số **$50\\text{ Hz}$** (nghĩa là trong $1$ giây dòng điện đổi chiều **$100$ lần**!).',
          'Dòng điện xoay chiều có **4 tác dụng** chính: **Nhiệt** (bếp điện, bàn là), **Phát sáng** (đèn LED, huỳnh quang), **Từ** (động cơ điện, quạt, chuông điện — chú ý lực từ đổi chiều theo dòng), và **Sinh lí** (châm cứu, cảnh báo nguy hiểm giật điện!).',
        ],
        formulas: [
          { label: 'Số lần đổi chiều trong 1 giây', latex: '$N_{\\text{đổi chiều/s}} = 2f$', note: 'Với $f = 50\\text{ Hz} \\Rightarrow$ đổi chiều $100$ lần/giây' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c4-l2-d1',
            typeName: 'Dạng 1: Phân biệt dòng một chiều (DC) – xoay chiều (AC) & Tần số đổi chiều',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra nguồn cấp: pin, ắc quy, pin mặt trời → DC; ổ cắm điện lưới, máy phát xoay chiều → AC.',
              'Tính số lần đổi chiều trong $t$ giây: $N = 2\\cdot f\\cdot t$.',
            ],
            examplePromptMd: 'Mạng điện sinh hoạt ở nước ta có tần số $50\\text{ Hz}$. Hỏi trong $1$ giây và trong $1$ phút, dòng điện đổi chiều bao nhiêu lần?',
            exampleSolutionMd: '• Trong $1$ giây: $2 \\times 50 = \\mathbf{100}$ lần.\n• Trong $1$ phút ($60\\text{ s}$): $100 \\times 60 = \\mathbf{6000}$ lần.',
            practiceItems: [
              {
                id: 'g9-khtn-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dòng điện xoay chiều ở Nhật Bản (khu vực Tây Nhật Bản) có tần số $60\\text{ Hz}$. Trong $1$ giây dòng điện đổi chiều bao nhiêu lần?',
                hintMd: 'Mỗi chu kì dòng điện đổi chiều $2$ lần: $2f$.',
                expectedAnswer: '120',
                solutionMd: '$N = 2 \\times 60 = \\mathbf{120}$ lần.',
              },
              {
                id: 'g9-khtn-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Dùng nguồn điện xoay chiều trực tiếp để **mạ điện / nạp ắc quy** có được không? Vì sao?',
                hintMd: 'Mạ điện và nạp ắc quy đòi hỏi dòng điện có chiều cố định (tác dụng hóa học).',
                expectedAnswer: 'Không',
                solutionMd: '**Không**, vì dòng điện xoay chiều liên tục đổi chiều nên không thể mạ điện hay nạp trực tiếp ắc quy (phải qua bộ chỉnh lưu đổi sang dòng điện một chiều DC).',
              },
            ],
          },
          {
            id: 'g9-khtn-c4-l2-d2',
            typeName: 'Dạng 2: Nhận diện tác dụng dòng xoay chiều & An toàn điện gia đình',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gắn từng thiết bị điện gia dụng với tác dụng vật lí chủ yếu của nó.',
              'Nêu lí do truyền tải điện năng đi xa ưu tiên dòng xoay chiều (dễ tăng/hạ áp bằng máy biến áp để giảm hao phí nhiệt $P_{\\text{hp}} = \\frac{\\mathcal{P}^2 R}{U^2}$).',
            ],
            examplePromptMd: 'Kể tên $2$ thiết bị ứng dụng tác dụng từ và $2$ thiết bị ứng dụng tác dụng nhiệt của dòng điện xoay chiều.',
            exampleSolutionMd: '• **Tác dụng từ:** Quạt điện, máy bơm nước, loa điện.\n• **Tác dụng nhiệt:** Bàn là (bàn ủi), ấm siêu tốc, nồi cơm điện.',
            practiceItems: [
              {
                id: 'g9-khtn-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao điện lưới quốc gia sử dụng **dòng điện xoay chiều** để truyền tải điện năng đi xa hàng nghìn km?',
                hintMd: 'Liên hệ vai trò của máy biến áp (chỉ hoạt động với dòng xoay chiều) giúp nâng cao hiệu điện thế $U$ giảm hao phí.',
                solutionMd: 'Vì dòng điện xoay chiều dễ dàng tăng hoặc giảm hiệu điện thế nhờ **máy biến áp** (dựa trên cảm ứng điện từ), giúp giảm mạnh công suất hao phí tỏa nhiệt trên đường dây khi truyền tải đi xa.',
              },
              {
                id: 'g9-khtn-c4-l2-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Đo hiệu điện thế mạng điện xoay chiều $220\\text{ V}$ trong nhà bằng vôn kế có kí hiệu nào (`AC / ~` hay `DC / =`)?',
                hintMd: 'Kí hiệu sóng ngã biểu thị dòng xoay chiều.',
                expectedAnswer: 'AC',
                solutionMd: 'Phải dùng vôn kế xoay chiều có kí hiệu **`AC`** (hoặc dấu **`~`**).',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHỚ 4 TÁC DỤNG',
          title: 'Dòng AC có đủ Nhiệt – Sáng – Từ – Sinh lí (nhưng KHÔNG dùng trực tiếp mạ điện!)',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm tưởng dòng xoay chiều cũng có tác dụng hóa học giống pin một chiều.',
          proMd: 'Pin/ắc quy (DC) nạp điện – mạ điện được; còn dòng xoay chiều (AC) đổi chiều $100$ lần/giây nên bộ sạc điện thoại luôn có **cục adapter chỉnh lưu AC → DC**!',
          traps: [
            'Trả lời nhầm dòng $50\\text{ Hz}$ đổi chiều $50$ lần/giây (đúng phải là $100$ lần/giây!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c4-l2-q1',
            questionMd: 'Thiết bị nào sau đây hoạt động chủ yếu dựa trên **tác dụng từ** của dòng điện xoay chiều?',
            options: ['Quạt điện và máy bơm nước', 'Bàn là điện', 'Bếp hồng ngoại', 'Ấm đun siêu tốc'],
            correctIdx: 0,
            explainMd: 'Động cơ trong quạt điện và máy bơm hoạt động nhờ tác dụng từ của dòng điện xoay chiều.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 5 (VẬT LÍ) ====================
  {
    id: 'g9-khtn-c5',
    grade: 9,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 5,
    titleKntt: 'Chương 5: Năng lượng với cuộc sống',
    titleCtst: 'Chủ đề 5: Năng lượng với cuộc sống (Hóa thạch & Tái tạo)',
    ctstRef: 'Chủ đề 5 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Vòng năng lượng trên Trái Đất & Năng lượng hóa thạch',
        titleCtst: 'Vòng năng lượng & Ưu nhược điểm của Năng lượng hóa thạch',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Mặt Trời** là nguồn gốc cung cấp năng lượng chủ yếu duy trì sự sống và các vòng tuần hoàn (nước, gió, quang hợp, năng lượng hóa thạch) trên Trái Đất.',
          '**Nhiên liệu hóa thạch** (than đá, dầu mỏ, khí thiên nhiên) hình thành từ xác sinh vật chôn vùi hàng trăm triệu năm: **không tái tạo** trong thời gian ngắn.',
          '**Ưu điểm:** mật độ năng lượng cao, dễ khai thác, vận chuyển, chi phí đầu tư ban đầu thấp. **Nhược điểm:** cạn kiệt dần, phát thải khí nhà kính ($\\ce{CO2}, \\ce{SO2}, \\ce{NO_x}$) gây **hiệu ứng nhà kính, biến đổi khí hậu và mưa acid**.',
        ],
        formulas: [
          { label: 'Chuỗi chuyển hóa Nhiệt điện than', latex: '$\\text{Hóa năng} \\to \\text{Nhiệt năng} \\to \\text{Cơ năng (tua-bin)} \\to \\text{Điện năng}$', note: 'Hiệu suất thường đạt $30\\% - 40\\%$' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c5-l1-d1',
            typeName: 'Dạng 1: Phân tích vòng năng lượng & Tác động môi trường của nhiên liệu hóa thạch',
            level: 'THONG_HIEU',
            methodSteps: [
              'Lần ngược chuỗi chuyển hóa năng lượng từ Mặt Trời → thực vật/nước/gió → điện năng.',
              'Đánh giá hai mặt kinh tế – môi trường của nhiên liệu hóa thạch.',
            ],
            examplePromptMd: 'Giải thích vì sao có thể nói năng lượng từ **than đá** và **thủy điện** đều bắt nguồn gián tiếp từ năng lượng Mặt Trời.',
            exampleSolutionMd: '• **Than đá:** hình thành từ thực vật cổ đại quang hợp tích lũy quang năng Mặt Trời thành hóa năng.\n• **Thủy điện:** nhiệt năng Mặt Trời làm nước biển bay hơi tạo mưa trên vùng núi cao, tích lũy thế năng dòng nước.',
            practiceItems: [
              {
                id: 'g9-khtn-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khí nhà kính chính phát thải khi đốt cháy than đá, xăng dầu làm Trái Đất nóng lên là khí nào (ghi công thức hóa học)?',
                hintMd: 'Carbon dioxide.',
                expectedAnswer: 'CO2',
                solutionMd: 'Khí nhà kính chủ yếu là **Carbon dioxide ($\\ce{CO2}$)**.',
              },
              {
                id: 'g9-khtn-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một nhà máy nhiệt điện đốt than cung cấp $1000\\text{ MJ}$ nhiệt năng nhưng chỉ tạo ra $350\\text{ MJ}$ điện năng. Tính hiệu suất (%) của nhà máy.',
                hintMd: '$H = \\frac{350}{1000}\\cdot 100\\%$.',
                expectedAnswer: '35',
                solutionMd: '$H = \\frac{350}{1000}\\cdot 100\\% = \\mathbf{35}\\%$.',
              },
            ],
          },
          {
            id: 'g9-khtn-c5-l1-d2',
            typeName: 'Dạng 2: Đề xuất giải pháp sử dụng năng lượng tiết kiệm & hiệu quả',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ nguyên tắc: giảm tổn thất nhiệt, dùng thiết bị dán nhãn năng lượng 5 sao, chuyển dịch sang giao thông xanh.',
              'Tính toán lượng điện hoặc chi phí tiết kiệm được trong bài toán thực tiễn.',
            ],
            examplePromptMd: 'Thay $10$ bóng đèn sợi đốt $60\\text{ W}$ bằng $10$ bóng LED $10\\text{ W}$ cùng độ sáng, bật $5$ giờ/ngày. Tính số điện (kWh) tiết kiệm được trong $30$ ngày.',
            exampleSolutionMd: 'Công suất giảm: $10\\cdot (60 - 10) = 500\\text{ W} = 0{,}5\\text{ kW}$.\nĐiện năng tiết kiệm: $0{,}5 \\times 5 \\times 30 = \\mathbf{75\\text{ kWh}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một gia đình thay $5$ bóng đèn $40\\text{ W}$ bằng $5$ bóng LED $8\\text{ W}$, dùng $5$ giờ mỗi ngày trong $30$ ngày. Tiết kiệm được bao nhiêu kWh?',
                hintMd: 'Công suất giảm $= 5\\cdot (40 - 8) = 160\\text{ W} = 0{,}16\\text{ kW}$, nhân với $5\\cdot 30 = 150$ giờ.',
                expectedAnswer: '24',
                solutionMd: '$\\Delta W = 0{,}16 \\times 150 = \\mathbf{24}$ kWh.',
              },
              {
                id: 'g9-khtn-c5-l1-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong 3 nguồn năng lượng: *Khí thiên nhiên, Địa nhiệt, Dầu mỏ*, nguồn nào **không phải** năng lượng hóa thạch?',
                hintMd: 'Nhiệt từ lòng Trái Đất là năng lượng tái tạo.',
                expectedAnswer: 'Địa nhiệt',
                solutionMd: '**Địa nhiệt** là nguồn năng lượng tái tạo từ lòng Trái Đất, không phải nhiên liệu hóa thạch.',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHÂN LOẠI NHANH',
          title: 'Bộ ba Hóa thạch kinh điển: Than – Dầu – Khí thiên nhiên',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Đôi khi nhầm năng lượng sinh khối (củi, biogas) là năng lượng hóa thạch.',
          proMd: 'Hóa thạch chỉ có **3 đại diện chính** (than đá, dầu mỏ, khí thiên nhiên) mất hàng trăm triệu năm hình thành; còn **sinh khối** (gỗ, rơm rạ, biogas) tái tạo nhanh nên thuộc nhóm tái tạo!',
          traps: [
            'Nhầm thủy điện là năng lượng không tái tạo.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c5-l1-q1',
            questionMd: 'Chi phí thực tế ẩn lớn nhất khi sử dụng quá nhiều nhiên liệu hóa thạch là gì?',
            options: [
              'Chi phí xử lí ô nhiễm môi trường, biến đổi khí hậu và sức khỏe cộng đồng',
              'Không thể vận chuyển đi xa',
              'Không tạo ra được điện năng',
              'Chỉ hoạt động được vào ban ngày',
            ],
            correctIdx: 0,
            explainMd: 'Nhiên liệu hóa thạch gây phát thải khí nhà kính và ô nhiễm không khí, để lại chi phí môi trường – y tế rất lớn.',
          },
        ],
      },
      {
        id: 'g9-khtn-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Năng lượng tái tạo (Mặt Trời, Gió, Thủy điện, Sinh khối)',
        titleCtst: 'Khai thác và Ưu – nhược điểm của các nguồn Năng lượng tái tạo',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Năng lượng tái tạo** là các nguồn liên tục được tự nhiên bổ sung trong thời gian ngắn: **Mặt Trời, Gió, Nước chảy (thủy điện), Thủy triều, Sóng biển, Địa nhiệt, Sinh khối**.',
          '**Ưu điểm chung:** hầu như không cạn kiệt, **không hoặc rất ít phát thải khí nhà kính** (thân thiện môi trường).',
          '**Nhược điểm:** phụ thuộc mạnh vào thời tiết/địa lí (Mặt Trời không có ban đêm, gió không ổn định), chi phí đầu tư thiết bị và pin lưu trữ ban đầu cao.',
        ],
        formulas: [
          { label: 'Công suất pin Mặt Trời', latex: '$\\mathcal{P}_{\\text{điện}} = H \\cdot I_{\\text{bức xạ}} \\cdot S$', note: '$H$: hiệu suất pin (~$15\\% - 22\\%$), $S$: diện tích tấm pin ($\\text{m}^2$)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c5-l2-d1',
            typeName: 'Dạng 1: Phân tích ưu – nhược điểm & Lựa chọn nguồn năng lượng tái tạo theo vùng miền',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xét đặc điểm tự nhiên vùng địa lí (nắng nhiều ở Ninh Thuận/TP.HCM, gió mạnh ven biển Bạc Liêu, sông dốc vùng Tây Bắc).',
              'Chỉ ra ưu điểm nổi bật và giải pháp khắc phục nhược điểm (hệ thống pin lưu trữ, hòa lưới điện quốc gia).',
            ],
            examplePromptMd: 'Vì sao vùng Duyên hải Nam Trung Bộ (Ninh Thuận, Bình Thuận) rất thuận lợi phát triển điện gió và điện Mặt Trời?',
            exampleSolutionMd: 'Vì khu vực này có số giờ nắng cao quanh năm (bức xạ Mặt Trời lớn) và gió biển thổi mạnh, ổn định, ít bão lớn hơn miền Trung phía Bắc.',
            practiceItems: [
              {
                id: 'g9-khtn-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Pin Mặt Trời (tế bào quang điện) chuyển hóa trực tiếp dạng năng lượng nào thành điện năng?',
                hintMd: 'Ánh sáng Mặt Trời mang quang năng.',
                expectedAnswer: 'quang năng',
                solutionMd: 'Chuyển hóa trực tiếp **quang năng** (năng lượng ánh sáng) thành điện năng.',
              },
              {
                id: 'g9-khtn-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $1$ nhược điểm lớn về môi trường khi xây dựng các đập thủy điện cỡ lớn.',
                hintMd: 'Gắn với diện tích rừng ngập nước, dòng chảy hạ lưu và sinh kế người dân.',
                solutionMd: 'Làm ngập diện tích lớn rừng và đất canh tác, thay đổi hệ sinh thái dòng sông và giảm lượng phù sa tự nhiên về đồng bằng hạ lưu.',
              },
            ],
          },
          {
            id: 'g9-khtn-c5-l2-d2',
            typeName: 'Dạng 2: Bài toán tính công suất & sản lượng hệ thống điện Mặt Trời áp mái',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính công suất bức xạ chiếu lên tấm pin: $\\mathcal{P}_{\\text{nhận}} = I \\cdot S$.',
              'Nhân hiệu suất $H$ để ra công suất điện thực tế $\\mathcal{P}_{\\text{điện}}$, rồi nhân số giờ nắng ra kWh.',
            ],
            examplePromptMd: 'Một tấm pin Mặt Trời diện tích $2\\text{ m}^2$, hiệu suất $20\\%$, nhận cường độ bức xạ $500\\text{ W/m}^2$. Tính công suất điện tấm pin tạo ra.',
            exampleSolutionMd: 'Công suất nhận: $500\\cdot 2 = 1000\\text{ W}$.\nCông suất điện: $\\mathcal{P} = 1000\\cdot 20\\% = \\mathbf{200\\text{ W}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Hệ thống pin Mặt Trời áp mái diện tích $10\\text{ m}^2$, hiệu suất $18\\%$, nhận bức xạ $800\\text{ W/m}^2$. Tính công suất điện tạo ra (W).',
                hintMd: '$\\mathcal{P} = 0{,}18 \\times 800 \\times 10$.',
                expectedAnswer: '1440',
                solutionMd: '$\\mathcal{P} = 0{,}18 \\times 800 \\times 10 = \\mathbf{1440}$ W ($1{,}44\\text{ kW}$).',
              },
              {
                id: 'g9-khtn-c5-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một tua-bin điện gió phát công suất trung bình $2\\text{ MW}$ ($2000\\text{ kW}$) hoạt động $10$ giờ mỗi ngày. Tính sản lượng điện tạo ra trong $1$ ngày (nghìn kWh).',
                hintMd: '$W = 2000\\text{ kW} \\times 10\\text{ h} = 20\\,000\\text{ kWh}$.',
                expectedAnswer: '20',
                solutionMd: '$W = 2000 \\times 10 = 20\\,000\\text{ kWh} = \\mathbf{20}$ nghìn kWh.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TƯ DUY CÂN BẰNG',
          title: 'Luôn kết hợp đa dạng nguồn (Mặt Trời + Gió + Lưu trữ) khi trả lời câu vận dụng',
          standardTime: '2 phút',
          proTime: '20 giây',
          standardMd: 'Đề xuất bỏ ngay 100% nguồn truyền thống mà quên tính bất ổn định của thời tiết.',
          proMd: 'Trong câu hỏi thực tiễn chuyển dịch xanh, luôn nêu 2 ý: tăng tỉ trọng năng lượng tái tạo **kèm hệ thống pin tích trữ và sử dụng điện tiết kiệm**.',
          traps: [
            'Quên nhân hiệu suất $H$ khi tính công suất điện của pin Mặt Trời.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c5-l2-q1',
            questionMd: 'Nhóm nào sau đây gồm **toàn** các nguồn năng lượng tái tạo?',
            options: [
              'Mặt Trời, gió, sinh khối, địa nhiệt',
              'Than đá, gió, Mặt Trời',
              'Dầu mỏ, khí thiên nhiên, thủy điện',
              'Than bùn, xăng sinh học, dầu thô',
            ],
            correctIdx: 0,
            explainMd: 'Mặt Trời, gió, sinh khối và địa nhiệt đều liên tục được tự nhiên bổ sung nên là năng lượng tái tạo.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 6 (HÓA HỌC — 100% IUPAC, đkc 24,79 L/mol) ====================
  {
    id: 'g9-khtn-c6',
    grade: 9,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 6,
    titleKntt: 'Chương 6: Kim loại · Sự khác nhau cơ bản giữa Phi kim và Kim loại',
    titleCtst: 'Chủ đề 6: Kim loại và Phi kim (Dãy hoạt động hóa học · Tách kim loại)',
    ctstRef: 'Chủ đề 6 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Tính chất chung của Kim loại & Dãy hoạt động hóa học',
        titleCtst: 'Tính chất vật lí, hóa học của Kim loại & Dãy hoạt động hóa học',
        estimatedMinutes: 6,
        summaryBullets: [
          'Tính chất vật lí chung của kim loại: tính dẻo (Au dẻo nhất), dẫn điện (Ag tốt nhất > Cu > Au > Al), dẫn nhiệt và ánh kim.',
          '**Dãy hoạt động hóa học (MOET 2018):** $\\ce{K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au}$.',
          '**4 ý nghĩa vàng:** (1) Mức độ hoạt động giảm dần từ trái sang phải; (2) Kim loại trước $\\ce{Mg}$ ($\\ce{K, Na, Ca}$) tác dụng nước ở nhiệt độ thường tạo base + $\\ce{H2}$; (3) Kim loại đứng **trước (H)** tác dụng dung dịch acid loãng ($\\ce{HCl}, \\ce{H2SO4}$) giải phóng $\\ce{H2}$ (đkc $24{,}79\\text{ L/mol}$); (4) Kim loại từ $\\ce{Mg}$ trở đi đẩy kim loại đứng sau ra khỏi dung dịch muối.',
        ],
        formulas: [
          { label: 'Thể tích khí ở đkc (25°C, 1 bar)', latex: '$V = n \\cdot 24{,}79\\text{ (L)}$', note: 'Chuẩn GDPT 2018 (KHÔNG dùng 22,4!)' },
          { label: 'Phản ứng đẩy muối', latex: '$\\ce{Fe + CuSO4 -> FeSO4 + Cu v}$', note: 'Chỉ áp dụng cho kim loại không tan trong nước (từ $\\ce{Mg}$ trở đi)' },
        ],
        iupacTerms: [
          { formula: 'Fe', iupacName: 'Iron', phonetic: '/ˈaɪ.ən/', viName: 'Sắt' },
          { formula: 'Cu', iupacName: 'Copper', phonetic: '/ˈkɒp.ər/', viName: 'Đồng' },
          { formula: 'Zn', iupacName: 'Zinc', phonetic: '/zɪŋk/', viName: 'Kẽm' },
          { formula: 'HCl', iupacName: 'Hydrochloric acid', phonetic: '/ˌhaɪ.drəˈklɒr.ɪk ˈæs.ɪd/', viName: 'Axit clohiđric' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c6-l1-d1',
            typeName: 'Dạng 1: Kim loại tác dụng dung dịch Acid loãng & Dung dịch Muối',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra vị trí kim loại trong dãy hoạt động: đứng trước $(\\ce{H})$ mới phản ứng $\\ce{HCl}/\\ce{H2SO4}$ loãng; chú ý $\\ce{Fe}$ chỉ lên muối Iron(II) ($\\ce{FeCl2}$).',
              'Tính số mol $n = \\frac{m}{M}$, viết PTHH cân bằng và tính thể tích khí theo $V = n\\cdot 24{,}79\\text{ L}$.',
            ],
            examplePromptMd: 'Cho $5{,}6\\text{ g}$ Iron ($\\ce{Fe}, M = 56$) tác dụng hoàn toàn với dung dịch Hydrochloric acid ($\\ce{HCl}$) dư. Tính thể tích khí Hydrogen ($\\ce{H2}$) thu được ở đkc ($24{,}79\\text{ L/mol}$).',
            exampleSolutionMd:
              '$n_{\\ce{Fe}} = \\frac{5{,}6}{56} = 0{,}1\\text{ mol}$.\nPTHH: $\\ce{Fe + 2HCl -> FeCl2 + H2 ^}$.\n$n_{\\ce{H2}} = n_{\\ce{Fe}} = 0{,}1\\text{ mol} \\Rightarrow V_{\\ce{H2}} = 0{,}1 \\cdot 24{,}79 = \\mathbf{2{,}479\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $6{,}5\\text{ g}$ Zinc ($\\ce{Zn}, M = 65$) tác dụng với dung dịch $\\ce{HCl}$ dư. Tính thể tích khí $\\ce{H2}$ thu được ở đkc (L, viết chính xác 3 chữ số thập phân).',
                hintMd: '$\\ce{Zn + 2HCl -> ZnCl2 + H2}$; $n_{\\ce{H2}} = n_{\\ce{Zn}} = 0{,}1\\text{ mol}$, nhân $24{,}79$.',
                expectedAnswer: '2.479',
                solutionMd: '$n_{\\ce{Zn}} = \\frac{6{,}5}{65} = 0{,}1\\text{ mol} \\Rightarrow V_{\\ce{H2}} = 0{,}1\\cdot 24{,}79 = \\mathbf{2{,}479}$ L.',
              },
              {
                id: 'g9-khtn-c6-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Ngâm $5{,}6\\text{ g}$ bột Iron ($\\ce{Fe}, M = 56$) vào dung dịch Copper(II) sulfate ($\\ce{CuSO4}$) dư. Tính khối lượng Copper ($\\ce{Cu}, M = 64$) tạo thành (g).',
                hintMd: '$\\ce{Fe + CuSO4 -> FeSO4 + Cu}$; $n_{\\ce{Cu}} = n_{\\ce{Fe}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '6.4',
                solutionMd: '$n_{\\ce{Cu}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\ce{Cu}} = 0{,}1 \\cdot 64 = \\mathbf{6{,}4}$ g.',
              },
            ],
          },
          {
            id: 'g9-khtn-c6-l1-d2',
            typeName: 'Dạng 2: Hỗn hợp 2 kim loại (1 phản ứng, 1 không) & Tăng giảm khối lượng thanh kim loại',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định kim loại đứng sau $(\\ce{H})$ ($\\ce{Cu, Ag, Au}$) không tan trong $\\ce{HCl}$, chỉ tính mol kim loại đứng trước $(\\ce{H})$ từ $n_{\\ce{H2}}$.',
              'Bài thanh kim loại nhúng vào dung dịch muối: $\\Delta m_{\\text{thanh}} = m_{\\text{kim loại bám}} - m_{\\text{kim loại tan}}$.',
            ],
            examplePromptMd: 'Cho $12\\text{ g}$ hỗn hợp bột Iron ($\\ce{Fe}$) và Copper ($\\ce{Cu}$) vào dung dịch $\\ce{HCl}$ dư thu được $2{,}479\\text{ L}$ khí $\\ce{H2}$ (đkc). Tính khối lượng mỗi kim loại.',
            exampleSolutionMd:
              'Chỉ có $\\ce{Fe}$ phản ứng: $n_{\\ce{Fe}} = n_{\\ce{H2}} = \\frac{2{,}479}{24{,}79} = 0{,}1\\text{ mol}$.\n$m_{\\ce{Fe}} = 0{,}1\\cdot 56 = \\mathbf{5{,}6\\text{ g}}$; $m_{\\ce{Cu}} = 12 - 5{,}6 = \\mathbf{6{,}4\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho $10\\text{ g}$ hỗn hợp Magnesium ($\\ce{Mg}, M = 24$) và Silver ($\\ce{Ag}$) vào dung dịch $\\ce{HCl}$ dư thu được $2{,}479\\text{ L}$ $\\ce{H2}$ (đkc). Tính khối lượng Silver (g) trong hỗn hợp.',
                hintMd: '$\\ce{Ag}$ đứng sau $(\\ce{H})$ không phản ứng; $n_{\\ce{Mg}} = n_{\\ce{H2}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '7.6',
                solutionMd: '$m_{\\ce{Mg}} = 0{,}1\\cdot 24 = 2{,}4\\text{ g} \\Rightarrow m_{\\ce{Ag}} = 10 - 2{,}4 = \\mathbf{7{,}6}$ g.',
              },
              {
                id: 'g9-khtn-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nhúng thanh Zinc ($\\ce{Zn}, M = 65$) vào dung dịch $\\ce{CuSO4}$ thấy có $0{,}1\\text{ mol}$ $\\ce{Zn}$ tan ra và toàn bộ $\\ce{Cu}$ ($M = 64$) sinh ra bám lên thanh. Hỏi khối lượng thanh kẽm giảm đi bao nhiêu gam?',
                hintMd: '$\\Delta m = m_{\\ce{Zn tan}} - m_{\\ce{Cu bám}} = 0{,}1\\cdot (65 - 64)$.',
                expectedAnswer: '0.1',
                solutionMd: 'Khối lượng giảm $= 0{,}1\\cdot 65 - 0{,}1\\cdot 64 = \\mathbf{0{,}1}$ g.',
              },
            ],
          },
        ],
        trick: {
          tag: 'THẦN CHÚ DÃY HOẠT ĐỘNG',
          title: 'Khi Nào Cần May Áo Záp Sắt Phải (Hỏi) Cửa Hàng Á Âu',
          standardTime: '2 phút',
          proTime: '5 giây',
          standardMd: 'Lẫn lộn thứ tự $\\ce{Zn, Fe, Cu}$ khi dự đoán phản ứng đẩy muối.',
          proMd: 'Thuộc câu thần chú: **K – Na – Ca – Mg – Al – Zn – Fe – Pb – (H) – Cu – Ag – Au**. Và nhớ bẫy kinh điển: thả $\\ce{Na}$ vào dung dịch $\\ce{CuSO4}$ thì $\\ce{Na}$ tác dụng **nước trước** tạo $\\ce{NaOH + H2}$, rồi $\\ce{NaOH}$ tạo kết tủa xanh $\\ce{Cu(OH)2}$ (KHÔNG đẩy ra kim loại $\\ce{Cu}$)!',
          traps: [
            'Viết $\\ce{Fe + HCl -> FeCl3}$ (sai hóa trị! Phải là $\\ce{FeCl2}$).',
            'Dùng $22{,}4$ thay cho chuẩn đkc $24{,}79\\text{ L/mol}$.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c6-l1-q1',
            questionMd: 'Kim loại nào sau đây **KHÔNG** phản ứng với dung dịch Hydrochloric acid ($\\ce{HCl}$)?',
            options: ['Copper ($\\ce{Cu}$)', 'Zinc ($\\ce{Zn}$)', 'Iron ($\\ce{Fe}$)', 'Magnesium ($\\ce{Mg}$)'],
            correctIdx: 0,
            explainMd: 'Copper ($\\ce{Cu}$) đứng sau Hydrogen trong dãy hoạt động hóa học nên không phản ứng với $\\ce{HCl}$.',
          },
        ],
      },
      {
        id: 'g9-khtn-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Tách kim loại, Hợp kim (Gang, Thép) & So sánh Phi kim với Kim loại',
        titleCtst: 'Phương pháp tách kim loại, Hợp kim & Tính chất cơ bản của Phi kim',
        estimatedMinutes: 5,
        summaryBullets: [
          '**3 phương pháp tách kim loại** theo mức độ hoạt động: (1) **Điện phân nóng chảy** cho kim loại mạnh ($\\ce{K, Na, Ca, Mg, Al}$ — VD điện phân nóng chảy $\\ce{Al2O3}$); (2) **Nhiệt luyện** dùng chất khử $\\ce{C, CO, H2}$ cho kim loại trung bình ($\\ce{Zn, Fe, Pb, Cu}$); (3) Kim loại kém hoạt động ($\\ce{Au, Ag}$) tồn tại dạng đơn chất tự nhiên.',
          '**Hợp kim** (vật liệu kim loại chứa kim loại cơ bản + nguyên tố khác) thường cứng hơn, bền hơn và chịu ăn mòn tốt hơn kim loại nguyên chất: **Gang** (chứa $2\\% - 5\\%$ Carbon, cứng giòn), **Thép** (chứa $< 2\\%$ Carbon, đàn hồi bền chắc), **Inox** (thép không gỉ chứa $\\ce{Cr, Ni}$).',
          '**Phi kim** ($\\ce{C, S, Cl2, O2}$): thường không dẫn điện (trừ than chì), nhiệt độ nóng chảy thấp hơn kim loại, tạo **acidic oxide** ($\\ce{CO2, SO2}$) và thường nhận electron thành ion âm.',
        ],
        formulas: [
          { label: 'Luyện Iron từ quặng Hematite', latex: '$\\ce{Fe2O3 + 3CO ->[t^\\circ] 2Fe + 3CO2}$', note: 'Phương pháp nhiệt luyện trong lò cao' },
          { label: 'Sản xuất Aluminium từ Bauxite', latex: '$\\ce{2Al2O3 ->[\\text{đpnc, criolit}] 4Al + 3O2 ^}$', note: 'Kim loại mạnh không khử được bằng $\\ce{CO}$' },
        ],
        iupacTerms: [
          { formula: 'Al2O3', iupacName: 'Aluminium oxide', phonetic: '/ˌæl.jəˈmɪn.i.əm ˈɒk.saɪd/', viName: 'Nhôm oxit (quặng boxit)' },
          { formula: 'Cl2', iupacName: 'Chlorine', phonetic: '/ˈklɔː.riːn/', viName: 'Khí clo' },
          { formula: 'S', iupacName: 'Sulfur', phonetic: '/ˈsʌl.fər/', viName: 'Lưu huỳnh' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c6-l2-d1',
            typeName: 'Dạng 1: Chọn phương pháp tách kim loại & Tính toán phản ứng nhiệt luyện',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tra vị trí kim loại: từ $\\ce{Al}$ trở về trước → điện phân nóng chảy; sau $\\ce{Al}$ → nhiệt luyện khử oxide bằng $\\ce{C/CO/H2}$.',
              'Cân bằng PTHH khử oxide ($\\ce{Fe2O3, CuO, ZnO}$) rồi tính khối lượng kim loại thu được.',
            ],
            examplePromptMd: 'Khử hoàn toàn $8\\text{ g}$ Copper(II) oxide ($\\ce{CuO}, M = 80$) bằng khí $\\ce{H2}$ dư ở nhiệt độ cao. Tính khối lượng Copper thu được.',
            exampleSolutionMd: '$n_{\\ce{CuO}} = \\frac{8}{80} = 0{,}1\\text{ mol}$. $\\ce{CuO + H2 ->[t^\\circ] Cu + H2O} \\Rightarrow m_{\\ce{Cu}} = 0{,}1\\cdot 64 = \\mathbf{6{,}4\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khử hoàn toàn $16\\text{ g}$ Iron(III) oxide ($\\ce{Fe2O3}, M = 160$) bằng khí $\\ce{CO}$ dư ở nhiệt độ cao thu được bao nhiêu gam Iron ($\\ce{Fe}, M = 56$)?',
                hintMd: '$\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$; $n_{\\ce{Fe}} = 2 n_{\\ce{Fe2O3}} = 0{,}2\\text{ mol}$.',
                expectedAnswer: '11.2',
                solutionMd: '$n_{\\ce{Fe2O3}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{Fe}} = 0{,}2\\text{ mol} \\Rightarrow m_{\\ce{Fe}} = 0{,}2 \\cdot 56 = \\mathbf{11{,}2}$ g.',
              },
              {
                id: 'g9-khtn-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong $200\\text{ kg}$ một loại thép có chứa $1{,}5\\%$ Carbon (theo khối lượng). Khối lượng Carbon (kg) trong khối thép đó là bao nhiêu?',
                hintMd: 'Tính $200 \\times 1{,}5\\%$.',
                expectedAnswer: '3',
                solutionMd: '$m_{\\ce{C}} = 200 \\cdot \\frac{1{,}5}{100} = \\mathbf{3}$ kg.',
              },
            ],
          },
          {
            id: 'g9-khtn-c6-l2-d2',
            typeName: 'Dạng 2: Ứng dụng Hợp kim & Tính chất đặc trưng của Phi kim ($\\ce{C, S, Cl2}$)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt hàm lượng Carbon giữa Gang ($2\\% - 5\\%$) và Thép ($< 2\\%$).',
              'Nhớ ứng dụng thực tiễn của phi kim: Carbon hoạt tính lọc nước/khẩu trang; Chlorine khử trùng nước sinh hoạt; Sulfur sản xuất Sulfuric acid ($\\ce{H2SO4}$) và lưu hóa cao su.',
            ],
            examplePromptMd: 'Vì sao dùng **hợp kim Duralumin** (Al–Cu–Mg) để chế tạo vỏ máy bay thay vì dùng Aluminium nguyên chất?',
            exampleSolutionMd: 'Vì Aluminium nguyên chất khá mềm, còn hợp kim Duralumin vừa giữ được khối lượng riêng nhẹ của Aluminium, vừa có độ bền cơ học và độ cứng cao hơn gấp nhiều lần.',
            practiceItems: [
              {
                id: 'g9-khtn-c6-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phi kim nào được sục với lượng nhỏ vào nước máy sinh hoạt để khử trùng diệt khuẩn (ghi tên IUPAC tiếng Anh)?',
                hintMd: 'Công thức $\\ce{Cl2}$.',
                expectedAnswer: 'Chlorine',
                solutionMd: 'Khí **Chlorine** ($\\ce{Cl2}$).',
              },
              {
                id: 'g9-khtn-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải thích vì sao không thể tách Aluminium ($\\ce{Al}$) từ $\\ce{Al2O3}$ bằng cách nung với Carbon hay khí $\\ce{CO}$ như tách Iron.',
                hintMd: 'Aluminium là kim loại hoạt động hóa học mạnh, oxide rất bền nhiệt.',
                solutionMd: 'Vì Aluminium là kim loại hoạt động hóa học rất mạnh, $\\ce{Al2O3}$ cực kì bền vững nên $\\ce{C}$ và $\\ce{CO}$ không đủ mạnh để khử; bắt buộc phải dùng phương pháp **điện phân nóng chảy**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'MỐC RANH GIỚI Al',
          title: 'Từ Al về trước: Điện phân nóng chảy — Sau Al: Nhiệt luyện ($\\ce{CO, C, H2}$)',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Hay nhầm dùng khí $\\ce{CO}$ khử được cả $\\ce{MgO}$ và $\\ce{Al2O3}$.',
          proMd: 'Vạch ranh giới ngay sau **Al** trong dãy hoạt động: trước và gồm $\\ce{Al}$ chỉ điện phân nóng chảy; từ $\\ce{Zn, Fe, Cu}$ trở về sau khử dễ dàng bằng $\\ce{C, CO, H2}$!',
          traps: [
            'Nhầm lẫn hàm lượng Carbon: **Gang nhiều C hơn (2–5%) nên giòn**, **Thép ít C hơn (<2%) nên dẻo bền**.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c6-l2-q1',
            questionMd: 'Kim loại nào sau đây được sản xuất trong công nghiệp bằng phương pháp **điện phân nóng chảy** oxide của nó?',
            options: ['Aluminium ($\\ce{Al}$)', 'Iron ($\\ce{Fe}$)', 'Copper ($\\ce{Cu}$)', 'Zinc ($\\ce{Zn}$)'],
            correctIdx: 0,
            explainMd: 'Aluminium được tách từ quặng Bauxite ($\\ce{Al2O3}$) bằng phương pháp điện phân nóng chảy.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 7 (HÓA HỌC — 100% IUPAC) ====================
  {
    id: 'g9-khtn-c7',
    grade: 9,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 7,
    titleKntt: 'Chương 7: Giới thiệu về Chất hữu cơ · Hydrocarbon và Nguồn nhiên liệu',
    titleCtst: 'Chủ đề 7: Hợp chất hữu cơ · Alkane · Alkene & Nhiên liệu',
    ctstRef: 'Chủ đề 7 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Hợp chất hữu cơ & Alkane (Methane $\\ce{CH4}$)',
        titleCtst: 'Khái niệm hợp chất hữu cơ, Công thức cấu tạo & Alkane',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hợp chất hữu cơ** là hợp chất của Carbon (trừ $\\ce{CO, CO2}$, muối carbonate $\\ce{CO3^{2-}}$, cyanide, carbide). Trong hợp chất hữu cơ, Carbon luôn có hóa trị **IV**, Hydrogen hóa trị **I**, Oxygen hóa trị **II**.',
          '**Hydrocarbon** chỉ gồm $2$ nguyên tố $\\ce{C}$ và $\\ce{H}$; **Alkane** là hydrocarbon mạch hở chỉ chứa **liên kết đơn** ($\\ce{C-C}, \\ce{C-H}$), công thức chung **$\\ce{C_nH_{2n+2}}$ ($n \\ge 1$)**.',
          'Tiêu biểu: **Methane ($\\ce{CH4}$)**, Ethane ($\\ce{C2H6}$), Propane ($\\ce{C3H8}$), Butane ($\\ce{C4H10}$ — gas bật lửa/bếp gas). Phản ứng đặc trưng: **cháy tỏa nhiều nhiệt** ($\\ce{CH4 + 2O2 ->[t^\\circ] CO2 + 2H2O}$) và phản ứng thế với $\\ce{Cl2}$ ngoài ánh sáng.',
        ],
        formulas: [
          { label: 'Công thức chung Alkane', latex: '$\\ce{C_nH_{2n+2}} \\; (n \\ge 1)$', note: 'Đốt cháy Alkane luôn thu $n_{\\ce{H2O}} > n_{\\ce{CO2}}$' },
          { label: 'Đốt cháy Methane', latex: '$\\ce{CH4 + 2O2 ->[t^\\circ] CO2 + 2H2O}$', note: 'Hỗn hợp $1 V_{\\ce{CH4}} : 2 V_{\\ce{O2}}$ gây nổ mạnh nhất!' },
        ],
        iupacTerms: [
          { formula: 'CH4', iupacName: 'Methane', phonetic: '/ˈmiː.θeɪn/', viName: 'Khí metan (khí bùn ao, biogas)' },
          { formula: 'C3H8', iupacName: 'Propane', phonetic: '/ˈprəʊ.peɪn/', viName: 'Propan (thành phần khí gas)' },
          { formula: 'C4H10', iupacName: 'Butane', phonetic: '/ˈbjuː.teɪn/', viName: 'Butan (thành phần khí gas)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c7-l1-d1',
            typeName: 'Dạng 1: Phân loại hợp chất hữu cơ, viết CTCT & Đốt cháy Alkane',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân biệt Hydrocarbon (chỉ C, H) với Dẫn xuất của hydrocarbon (có thêm O, N, Cl...) và loại các chất vô cơ ($\\ce{CO2, Na2CO3}$).',
              'Cân bằng phản ứng cháy Alkane rồi tính $V_{\\ce{CO2}}, V_{\\ce{O2}}$ ở đkc ($24{,}79\\text{ L/mol}$).',
            ],
            examplePromptMd: 'Phân loại các chất sau thành Hydrocarbon, Dẫn xuất hydrocarbon và Chất vô cơ: $\\ce{CH4, C2H5OH, CaCO3, C3H8, CH3COOH, CO2}$.',
            exampleSolutionMd:
              '• **Hydrocarbon:** $\\ce{CH4, C3H8}$.\n• **Dẫn xuất hydrocarbon:** $\\ce{C2H5OH, CH3COOH}$.\n• **Chất vô cơ:** $\\ce{CaCO3, CO2}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đốt cháy hoàn toàn $0{,}2\\text{ mol}$ Methane ($\\ce{CH4}$). Tính thể tích khí $\\ce{CO2}$ sinh ra ở đkc (L, viết chính xác 3 chữ số thập phân).',
                hintMd: '$n_{\\ce{CO2}} = n_{\\ce{CH4}} = 0{,}2\\text{ mol}$, nhân $24{,}79$.',
                expectedAnswer: '4.958',
                solutionMd: '$V_{\\ce{CO2}} = 0{,}2 \\cdot 24{,}79 = \\mathbf{4{,}958}$ L.',
              },
              {
                id: 'g9-khtn-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Đốt cháy hoàn toàn $0{,}1\\text{ mol}$ Methane ($\\ce{CH4}$) cần bao nhiêu lít khí Oxygen ($\\ce{O2}$) ở đkc (viết chính xác 3 chữ số thập phân)?',
                hintMd: 'Theo PTHH $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$, $n_{\\ce{O2}} = 2n_{\\ce{CH4}} = 0{,}2\\text{ mol}$.',
                expectedAnswer: '4.958',
                solutionMd: '$n_{\\ce{O2}} = 0{,}2\\text{ mol} \\Rightarrow V_{\\ce{O2}} = 0{,}2 \\cdot 24{,}79 = \\mathbf{4{,}958}$ L.',
              },
            ],
          },
          {
            id: 'g9-khtn-c7-l1-d2',
            typeName: 'Dạng 2: Tìm công thức Alkane từ sản phẩm cháy ($n_{\\ce{CO2}}, n_{\\ce{H2O}}$)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đốt Alkane $\\ce{C_nH_{2n+2}}$: luôn có $n_{\\text{Alkane}} = n_{\\ce{H2O}} - n_{\\ce{CO2}}$.',
              'Số nguyên tử Carbon $n = \\frac{n_{\\ce{CO2}}}{n_{\\text{Alkane}}}$ (rất nhanh!).',
            ],
            examplePromptMd: 'Đốt cháy hoàn toàn một Alkane X thu được $0{,}3\\text{ mol}$ $\\ce{CO2}$ và $0{,}4\\text{ mol}$ $\\ce{H2O}$. Tìm CTPT và tên IUPAC của X.',
            exampleSolutionMd: '$n_X = n_{\\ce{H2O}} - n_{\\ce{CO2}} = 0{,}4 - 0{,}3 = 0{,}1\\text{ mol}$.\n$n = \\frac{0{,}3}{0{,}1} = 3 \\Rightarrow$ CTPT là **$\\ce{C3H8}$ (Propane)**.',
            practiceItems: [
              {
                id: 'g9-khtn-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Đốt cháy hoàn toàn một Alkane Y thu được $0{,}4\\text{ mol}$ $\\ce{CO2}$ và $0{,}5\\text{ mol}$ $\\ce{H2O}$. Số nguyên tử Carbon trong phân tử Y là bao nhiêu?',
                hintMd: '$n_Y = 0{,}5 - 0{,}4 = 0{,}1\\text{ mol}$; $n = n_{\\ce{CO2}} / n_Y$.',
                expectedAnswer: '4',
                solutionMd: '$n_Y = 0{,}1\\text{ mol} \\Rightarrow n = \\frac{0{,}4}{0{,}1} = \\mathbf{4}$ ($\\ce{C4H10}$ — Butane).',
              },
              {
                id: 'g9-khtn-c7-l1-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Khí Methane ($\\ce{CH4}$) có làm mất màu dung dịch nước Bromine ($\\ce{Br2}$) ở điều kiện thường không?',
                hintMd: 'Alkane chỉ có liên kết đơn bền vững nên không có phản ứng cộng.',
                expectedAnswer: 'Không',
                solutionMd: '**Không**, vì phân tử $\\ce{CH4}$ chỉ gồm các liên kết đơn bền vững.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC NHANH ALKANE',
          title: '$n_{\\text{Alkane}} = n_{\\ce{H2O}} - n_{\\ce{CO2}}$ giải bài tìm CTPT trong 10 giây',
          standardTime: '3 phút',
          proTime: '15 giây',
          standardMd: 'Lập tỉ lệ $\\frac{n}{n+1} = \\frac{n_{\\ce{CO2}}}{n_{\\ce{H2O}}}$ nhân chéo dài dòng.',
          proMd: 'Lấy ngay hiệu $n_{\\ce{H2O}} - n_{\\ce{CO2}} = n_{\\text{Alkane}}$, sau đó chia $n_{\\ce{CO2}}$ cho $n_{\\text{Alkane}}$ ra ngay chỉ số $n$!',
          traps: [
            'Xếp nhầm $\\ce{CO2, NaHCO3, CaCO3}$ vào hợp chất hữu cơ chỉ vì có chữ C.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c7-l1-q1',
            questionMd: 'Chất nào sau đây là **Alkane**?',
            options: ['$\\ce{C3H8}$', '$\\ce{C2H4}$', '$\\ce{C2H2}$', '$\\ce{C2H5OH}$'],
            correctIdx: 0,
            explainMd: '$\\ce{C3H8}$ (Propane) thỏa công thức chung Alkane $\\ce{C_nH_{2n+2}}$ với $n = 3$.',
          },
        ],
      },
      {
        id: 'g9-khtn-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Alkene (Ethylene $\\ce{C2H4}$ cộng $\\ce{Br2}$) & Nguồn nhiên liệu',
        titleCtst: 'Ethylene, Phản ứng cộng – trùng hợp & Khai thác nhiên liệu hiệu quả',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Alkene** là hydrocarbon mạch hở có **1 liên kết đôi $\\ce{C=C}$**, công thức chung **$\\ce{C_nH_{2n}}$ ($n \\ge 2$)**; tiêu biểu là **Ethylene ($\\ce{CH2=CH2}$)**.',
          'Do có liên kết đôi kém bền, Ethylene có **3 phản ứng đặc trưng**: (1) **Phản ứng cộng Bromine** làm **mất màu nâu đỏ** dung dịch $\\ce{Br2}$ ($\\ce{C2H4 + Br2 -> C2H4Br2}$ — thuốc thử nhận biết Alkene vs Alkane!); (2) **Trùng hợp** tạo nhựa Polyethylene (PE); (3) **Đốt cháy** tạo $n_{\\ce{CO2}} = n_{\\ce{H2O}}$.',
          'Ethylene còn có ứng dụng kích thích trái cây mau chín; dầu mỏ chưng cất phân đoạn cho khí gas, xăng, dầu diesel, nhựa đường.',
        ],
        formulas: [
          { label: 'Cộng nước Bromine (nhận biết)', latex: '$\\ce{CH2=CH2 + Br2 -> CH2Br-CH2Br}$', note: 'Dung dịch $\\ce{Br2}$ mất màu; $\\Delta m_{\\text{bình tăng}} = m_{\\ce{C2H4}}$' },
          { label: 'Trùng hợp tạo nhựa PE', latex: '$n\\ce{CH2=CH2 ->[t^\\circ, p, xt] (-CH2-CH2-)_n}$', note: 'Polyethylene (PE)' },
        ],
        iupacTerms: [
          { formula: 'C2H4', iupacName: 'Ethylene (Ethene)', phonetic: '/ˈeθ.ɪ.liːn/', viName: 'Etilen' },
          { formula: 'Br2', iupacName: 'Bromine', phonetic: '/ˈbrəʊ.miːn/', viName: 'Brom' },
          { formula: '(-CH2-CH2-)n', iupacName: 'Polyethylene', phonetic: '/ˌpɒl.iˈeθ.ɪ.liːn/', viName: 'Nhựa PE' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c7-l2-d1',
            typeName: 'Dạng 1: Nhận biết Methane – Ethylene & Tính toán phản ứng cộng $\\ce{Br2}$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dẫn hỗn hợp $\\ce{CH4}$ và $\\ce{C2H4}$ qua dung dịch $\\ce{Br2}$ dư: chỉ $\\ce{C2H4}$ bị giữ lại và làm mất màu $\\ce{Br2}$; $\\ce{CH4}$ thoát ra ngoài.',
              'Nhớ hệ thức vàng: **khối lượng bình Bromine tăng = khối lượng Ethylene bị hấp thụ** ($\\Delta m = m_{\\ce{C2H4}}$) và $n_{\\ce{Br2}} = n_{\\ce{C2H4}}$.',
            ],
            examplePromptMd: 'Dẫn $4{,}958\\text{ L}$ (đkc) hỗn hợp $\\ce{CH4}$ và $\\ce{C2H4}$ qua bình nước Bromine dư thấy bình tăng $2{,}8\\text{ g}$. Tính phần trăm thể tích mỗi khí.',
            exampleSolutionMd:
              '$n_{\\text{hh}} = \\frac{4{,}958}{24{,}79} = 0{,}2\\text{ mol}$.\nKhối lượng bình tăng là $m_{\\ce{C2H4}} = 2{,}8\\text{ g} \\Rightarrow n_{\\ce{C2H4}} = \\frac{2{,}8}{28} = 0{,}1\\text{ mol}$.\nVậy $\\%V_{\\ce{C2H4}} = \\frac{0{,}1}{0{,}2}\\cdot 100\\% = \\mathbf{50\\%}$, $\\%V_{\\ce{CH4}} = \\mathbf{50\\%}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Dẫn $2{,}479\\text{ L}$ khí Ethylene ($\\ce{C2H4}$, đkc) lội từ từ qua dung dịch Bromine ($\\ce{Br2}, M = 160$) dư. Tính khối lượng $\\ce{Br2}$ đã phản ứng (g).',
                hintMd: '$n_{\\ce{Br2}} = n_{\\ce{C2H4}} = 0{,}1\\text{ mol}$.',
                expectedAnswer: '16',
                solutionMd: '$n_{\\ce{C2H4}} = 0{,}1\\text{ mol} \\Rightarrow m_{\\ce{Br2}} = 0{,}1 \\cdot 160 = \\mathbf{16}$ g.',
              },
              {
                id: 'g9-khtn-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dẫn $4{,}958\\text{ L}$ hỗn hợp $\\ce{CH4}$ và $\\ce{C2H4}$ (đkc) qua bình nước Bromine dư thấy bình tăng $2{,}8\\text{ g}$. Phần trăm thể tích $\\ce{C2H4}$ (%) là bao nhiêu?',
                hintMd: '$n_{\\text{hh}} = 0{,}2\\text{ mol}$; $n_{\\ce{C2H4}} = 2{,}8 / 28 = 0{,}1\\text{ mol}$.',
                expectedAnswer: '50',
                solutionMd: '$\\frac{0{,}1}{0{,}2}\\cdot 100\\% = \\mathbf{50}\\%$.',
              },
            ],
          },
          {
            id: 'g9-khtn-c7-l2-d2',
            typeName: 'Dạng 2: Sử dụng nhiên liệu an toàn, hiệu quả & Xử lí sự cố cháy xăng dầu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Để nhiên liệu cháy hoàn toàn (tăng hiệu suất, tránh khí độc $\\ce{CO}$): cung cấp đủ không khí/Oxygen, tăng diện tích tiếp xúc (chẻ củi nhỏ, phun tơi dầu).',
              'Tuyệt đối KHÔNG dùng nước dập đám cháy xăng dầu vì xăng dầu nhẹ hơn nước, không tan trong nước sẽ nổi lên lan rộng đám cháy!',
            ],
            examplePromptMd: 'Khi bếp gas bị ngọn lửa màu vàng và tạo nhiều muội đen dưới đáy nồi, nguyên nhân là gì và xử lí thế nào?',
            exampleSolutionMd: 'Nguyên nhân do **thiếu Oxygen** làm nhiên liệu cháy không hoàn toàn tạo muội Carbon và khí độc $\\ce{CO}$. Xử lí: vệ sinh đầu đốt và điều chỉnh khe lấy gió để tăng lượng không khí vào, ngọn lửa sẽ xanh và tỏa nhiệt tối đa.',
            practiceItems: [
              {
                id: 'g9-khtn-c7-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi đun nấu bằng than tổ ong trong phòng kín dễ gây tử vong do hít phải khí độc không màu, không mùi nào (ghi CTHH)?',
                hintMd: 'Carbon monoxide sinh ra do cháy thiếu Oxygen.',
                expectedAnswer: 'CO',
                solutionMd: 'Khí độc **Carbon monoxide ($\\ce{CO}$)**.',
              },
              {
                id: 'g9-khtn-c7-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Để dập tắt đám cháy xăng dầu nhỏ, nên dùng cát/chăn ướt phủ kín hay phun vòi nước trực tiếp? Giải thích ngắn.',
                hintMd: 'Xăng dầu nhẹ hơn nước và không tan trong nước.',
                solutionMd: 'Phải dùng **cát, bình chữa cháy bột/$\\ce{CO2}$ hoặc chăn ướt dày** để ngăn tiếp xúc Oxygen; **không phun nước** vì xăng dầu nhẹ hơn nước sẽ nổi lên trên làm đám cháy lan rộng nguy hiểm hơn.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHẬN BIẾT 3 KHÍ',
          title: 'Sơ đồ 2 bước tách nhận $\\ce{CO2}$, $\\ce{C2H4}$ và $\\ce{CH4}$',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Đốt cháy thử trước làm mất dấu nhận biết nhanh.',
          proMd: 'Bước 1: Sục qua nước vôi trong $\\ce{Ca(OH)2}$ → đục là $\\ce{CO2}$. Bước 2: Sục qua dung dịch $\\ce{Br2}$ → mất màu là $\\ce{C2H4}$; còn lại không hiện tượng là $\\ce{CH4}$!',
          traps: [
            'Nhầm khối lượng bình Bromine tăng với khối lượng kết tủa (bình tăng chính bằng khối lượng khí $\\ce{C2H4}$ bị hấp thụ).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c7-l2-q1',
            questionMd: 'Thuốc thử đặc trưng nhất để phân biệt hai khí không màu Methane ($\\ce{CH4}$) và Ethylene ($\\ce{C2H4}$) là:',
            options: ['Dung dịch nước Bromine ($\\ce{Br2}$)', 'Quỳ tím ẩm', 'Nước vôi trong $\\ce{Ca(OH)2}$', 'Dung dịch $\\ce{NaCl}$'],
            correctIdx: 0,
            explainMd: 'Ethylene có liên kết đôi $\\ce{C=C}$ làm mất màu nâu đỏ của dung dịch $\\ce{Br2}$, còn Methane thì không.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 8 (HÓA HỌC — 100% IUPAC) ====================
  {
    id: 'g9-khtn-c8',
    grade: 9,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 8,
    titleKntt: 'Chương 8: Ethylic alcohol và Acetic acid',
    titleCtst: 'Chủ đề 8: Ethylic alcohol ($\\ce{C2H5OH}$) · Acetic acid ($\\ce{CH3COOH}$) & Phản ứng Ester hóa',
    ctstRef: 'Chủ đề 8 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Ethylic alcohol ($\\ce{C2H5OH}$) và Độ cồn',
        titleCtst: 'Tính chất, Ứng dụng của Ethylic alcohol & Bài toán Độ cồn',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Ethylic alcohol (Ethanol):** CTCT $\\ce{CH3-CH2-OH}$ ($M = 46$), chất lỏng không màu, tan vô hạn trong nước, sôi ở $78{,}3^\\circ\\text{C}$.',
          '**Độ cồn ($^\\circ$):** số mL Ethylic alcohol nguyên chất có trong $100\\text{ mL}$ dung dịch alcohol ($\\text{Độ cồn} = \\frac{V_{\\text{alcohol}}}{V_{\\text{dd}}}\\cdot 100$).',
          'Tính chất hóa học đặc trưng nhờ nhóm $\\ce{-OH}$: (1) Tác dụng kim loại kiềm $\\ce{Na, K}$ giải phóng $\\ce{H2}$ ($\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^}$); (2) Cháy tỏa nhiều nhiệt (làm xăng sinh học **E5** chứa $5\\%$ Ethanol); (3) Lên men giấm tạo Acetic acid.',
        ],
        formulas: [
          { label: 'Độ cồn', latex: '$\\text{Độ cồn} = \\frac{V_{\\ce{C2H5OH}}}{V_{\\text{dung dịch}}}\\cdot 100$', note: 'Khối lượng nguyên chất: $m = V\\cdot D$ ($D_{\\text{alcohol}} \\approx 0{,}8\\text{ g/mL}$)' },
          { label: 'Tác dụng Sodium', latex: '$\\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2 ^}$', note: '$n_{\\ce{H2}} = \\frac{1}{2}n_{\\ce{C2H5OH}}$' },
        ],
        iupacTerms: [
          { formula: 'C2H5OH', iupacName: 'Ethylic alcohol (Ethanol)', phonetic: '/ˈeθ.ə.nɒl/', viName: 'Rượu etylic (cồn)' },
          { formula: 'C2H5ONa', iupacName: 'Sodium ethoxide', phonetic: '/ˈsəʊ.di.əm ɪˈθɒk.saɪd/', viName: 'Natri etylat' },
          { formula: 'Na', iupacName: 'Sodium', phonetic: '/ˈsəʊ.di.əm/', viName: 'Natri' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c8-l1-d1',
            typeName: 'Dạng 1: Bài toán Độ cồn, Pha loãng cồn & Phản ứng với Sodium',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính thể tích $\\ce{C2H5OH}$ nguyên chất: $V_{\\text{nc}} = \\frac{V_{\\text{dd}} \\cdot \\text{Độ cồn}}{100}$.',
              'Với bài $\\ce{Na}$ tác dụng alcohol nguyên chất: $n_{\\ce{H2}} = \\frac{1}{2}n_{\\ce{C2H5OH}}$, rồi $V_{\\ce{H2}} = n_{\\ce{H2}} \\cdot 24{,}79\\text{ L}$ (đkc).',
            ],
            examplePromptMd: 'Để pha chế $500\\text{ mL}$ cồn sát khuẩn $70^\\circ$ từ Ethylic alcohol nguyên chất và nước cất, cần dùng bao nhiêu mL $\\ce{C2H5OH}$ nguyên chất?',
            exampleSolutionMd: '$V_{\\ce{C2H5OH}} = \\frac{500 \\cdot 70}{100} = \\mathbf{350\\text{ mL}}$ (phần còn lại là nước cất vừa đủ $500\\text{ mL}$).',
            practiceItems: [
              {
                id: 'g9-khtn-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong $250\\text{ mL}$ dung dịch Ethylic alcohol $40^\\circ$ có chứa bao nhiêu mL $\\ce{C2H5OH}$ nguyên chất?',
                hintMd: '$V_{\\text{nc}} = \\frac{250 \\cdot 40}{100}$.',
                expectedAnswer: '100',
                solutionMd: '$V_{\\ce{C2H5OH}} = \\frac{250 \\cdot 40}{100} = \\mathbf{100}$ mL.',
              },
              {
                id: 'g9-khtn-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cho $9{,}2\\text{ g}$ Ethylic alcohol nguyên chất ($M = 46$) tác dụng với Sodium ($\\ce{Na}$) dư. Tính thể tích khí $\\ce{H2}$ thoát ra ở đkc (L, viết chính xác 3 chữ số thập phân).',
                hintMd: '$n_{\\ce{C2H5OH}} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0{,}1\\text{ mol}$, nhân $24{,}79$.',
                expectedAnswer: '2.479',
                solutionMd: '$n_{\\ce{C2H5OH}} = \\frac{9{,}2}{46} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{H2}} = 0{,}1\\text{ mol} \\Rightarrow V_{\\ce{H2}} = 0{,}1\\cdot 24{,}79 = \\mathbf{2{,}479}$ L.',
              },
            ],
          },
          {
            id: 'g9-khtn-c8-l1-d2',
            typeName: 'Dạng 2: Điều chế Ethanol từ Tinh bột / Glucose & Tác hại lạm dụng rượu bia',
            level: 'VAN_DUNG',
            methodSteps: [
              'Sơ đồ lên men: $\\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2}$.',
              'Kết hợp độ cồn và khối lượng riêng $D = 0{,}8\\text{ g/mL}$ để đổi giữa $m_{\\text{alcohol}}$ và $V_{\\text{dd}}$.',
            ],
            examplePromptMd: 'Từ $80\\text{ mL}$ Ethylic alcohol nguyên chất ($D = 0{,}8\\text{ g/mL}$) pha được bao nhiêu mL cồn $40^\\circ$? Tính khối lượng $\\ce{C2H5OH}$ trong đó.',
            exampleSolutionMd: 'Thể tích dung dịch cồn $40^\\circ$: $V_{\\text{dd}} = \\frac{80 \\cdot 100}{40} = \\mathbf{200\\text{ mL}}$.\nKhối lượng $\\ce{C2H5OH}$: $m = 80 \\cdot 0{,}8 = \\mathbf{64\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c8-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xăng sinh học E5 chứa $5\\%$ thể tích Ethylic alcohol. Trong $40\\text{ lít}$ xăng E5 có bao nhiêu lít Ethylic alcohol?',
                hintMd: '$40 \\times 5\\%$.',
                expectedAnswer: '2',
                solutionMd: '$V_{\\ce{C2H5OH}} = 40 \\cdot 5\\% = \\mathbf{2}$ lít.',
              },
              {
                id: 'g9-khtn-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao khi cho mẫu $\\ce{Na}$ vào cốc chứa cồn $70^\\circ$, lượng khí $\\ce{H2}$ thu được lại nhiều hơn dự đoán nếu chỉ tính từ $\\ce{C2H5OH}$?',
                hintMd: 'Trong cồn $70^\\circ$ còn có $30\\%$ là nước ($\\ce{H2O}$)!',
                solutionMd: 'Vì trong dung dịch cồn $70^\\circ$ có cả **nước ($\\ce{H2O}$)**, và $\\ce{Na}$ tác dụng mạnh với cả $\\ce{H2O}$ ($\\ce{2Na + 2H2O -> 2NaOH + H2}$) lẫn $\\ce{C2H5OH}$ để giải phóng $\\ce{H2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY CỒN CÓ NƯỚC',
          title: 'Kiểm tra kỹ "alcohol nguyên chất" hay "dung dịch cồn $X^\\circ$" trước khi cho tác dụng Na',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Chỉ viết 1 phương trình với $\\ce{C2H5OH}$ mà quên nước trong cồn cũng phản ứng với $\\ce{Na}$!',
          proMd: 'Nếu đề cho **dung dịch cồn $X^\\circ$ + Na**, nhớ viết **2 phương trình** (với $\\ce{C2H5OH}$ và với $\\ce{H2O}$); còn nếu đề ghi rõ **Ethylic alcohol khan / nguyên chất** thì chỉ có 1 phương trình!',
          traps: [
            'Nhầm $n_{\\ce{H2}} = n_{\\ce{C2H5OH}}$ (đúng phải chia đôi: $n_{\\ce{H2}} = \\frac{1}{2}n_{\\ce{C2H5OH}}$!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c8-l1-q1',
            questionMd: 'Chất nào sau đây tác dụng được với kim loại Sodium ($\\ce{Na}$) giải phóng khí Hydrogen?',
            options: ['Ethylic alcohol ($\\ce{C2H5OH}$)', 'Methane ($\\ce{CH4}$)', 'Ethylene ($\\ce{C2H4}$)', 'Propane ($\\ce{C3H8}$)'],
            correctIdx: 0,
            explainMd: 'Ethylic alcohol có nhóm chức $\\ce{-OH}$ nên phản ứng với $\\ce{Na}$ giải phóng khí $\\ce{H2}$.',
          },
        ],
      },
      {
        id: 'g9-khtn-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Acetic acid ($\\ce{CH3COOH}$) & Phản ứng Ester hóa có hiệu suất $H\\%$',
        titleCtst: 'Tính chất hóa học của Acetic acid & Bài toán Hiệu suất Ester hóa',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Acetic acid ($\\ce{CH3COOH}, M = 60$):** chất lỏng không màu, vị chua (giấm ăn chứa $2\\% - 5\\%$ Acetic acid), chứa nhóm chức carboxyl $\\ce{-COOH}$.',
          '**Tính chất acid đầy đủ:** làm quỳ tím hóa **đỏ**, tác dụng base ($\\ce{NaOH}$), basic oxide ($\\ce{CuO}$), kim loại trước (H) ($\\ce{Zn, Mg, Fe}$), muối carbonate ($\\ce{CaCO3, Na2CO3}$ sủi bọt khí $\\ce{CO2}$ — tẩy cặn ấm đun!).',
          '**Phản ứng Ester hóa** (thuận nghịch, xúc tác $\\ce{H2SO4}$ đặc, đun nóng): $\\ce{CH3COOH + C2H5OH <=>[\\ce{H2SO4}\\text{ đặc}, t^\\circ] CH3COOC2H5 + H2O}$ tạo **Ethyl acetate ($M = 88$)** mùi thơm trái cây, nhẹ hơn nước và không tan trong nước.',
        ],
        formulas: [
          { label: 'Phản ứng Ester hóa', latex: '$\\ce{CH3COOH + C2H5OH <=>[\\ce{H2SO4}\\text{ đặc}, t^\\circ] CH3COOC2H5 + H2O}$', note: '$M(\\text{Ethyl acetate}) = 88$' },
          { label: 'Hiệu suất phản ứng $H\\%$', latex: '$H = \\frac{m_{\\text{thực tế}}}{m_{\\text{lí thuyết}}}\\cdot 100\\%$', note: 'Luôn tính lí thuyết theo **chất hết** (số mol nhỏ hơn)!' },
        ],
        iupacTerms: [
          { formula: 'CH3COOH', iupacName: 'Acetic acid (Ethanoic acid)', phonetic: '/əˈsiː.tɪk ˈæs.ɪd/', viName: 'Axit axetic (giấm ăn)' },
          { formula: 'CH3COOC2H5', iupacName: 'Ethyl acetate', phonetic: '/ˈeθ.əl ˈæs.ɪ.teɪt/', viName: 'Etyl axetat (ester mùi thơm)' },
          { formula: 'H2SO4', iupacName: 'Sulfuric acid', phonetic: '/sʌlˈfjʊə.rɪk ˈæs.ɪd/', viName: 'Axit sunfuric' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c8-l2-d1',
            typeName: 'Dạng 1: Tính chất acid của Acetic acid & Nhận biết dung dịch hữu cơ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhận biết bộ ba lỏng không màu $\\ce{CH3COOH}$, $\\ce{C2H5OH}$, $\\ce{H2O}$: dùng quỳ tím (đỏ → $\\ce{CH3COOH}$), đốt hoặc dùng $\\ce{Na}$/khả năng cháy ($\\ce{C2H5OH}$ cháy ngọn lửa xanh, $\\ce{H2O}$ không cháy).',
              'Cân bằng đúng PTHH với $\\ce{CaCO3}$ ($2\\ce{CH3COOH + CaCO3 -> (CH3COO)2Ca + CO2 ^ + H2O}$).',
            ],
            examplePromptMd: 'Trung hòa $100\\text{ mL}$ dung dịch Acetic acid $1\\text{ M}$ bằng dung dịch $\\ce{NaOH}$ $1\\text{ M}$. Tính thể tích dung dịch $\\ce{NaOH}$ cần dùng và khối lượng muối Sodium acetate ($\\ce{CH3COONa}, M = 82$) tạo thành.',
            exampleSolutionMd:
              '$n_{\\ce{CH3COOH}} = 0{,}1\\cdot 1 = 0{,}1\\text{ mol}$.\n$\\ce{CH3COOH + NaOH -> CH3COONa + H2O} \\Rightarrow n_{\\ce{NaOH}} = n_{\\text{muối}} = 0{,}1\\text{ mol}$.\n$V_{\\ce{NaOH}} = 0{,}1\\text{ L} = \\mathbf{100\\text{ mL}}$; $m_{\\text{muối}} = 0{,}1\\cdot 82 = \\mathbf{8{,}2\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho $12\\text{ g}$ Acetic acid ($M = 60$) tác dụng hết với đá vôi $\\ce{CaCO3}$ dư. Tính số mol khí $\\ce{CO2}$ thoát ra.',
                hintMd: '$n_{\\ce{CH3COOH}} = 0{,}2\\text{ mol}$, theo PTHH $n_{\\ce{CO2}} = \\frac{1}{2}n_{\\ce{CH3COOH}}$.',
                expectedAnswer: '0.1',
                solutionMd: '$n_{\\ce{CH3COOH}} = \\frac{12}{60} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = \\mathbf{0{,}1}$ mol.',
              },
              {
                id: 'g9-khtn-c8-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Dùng giấm ăn để tẩy cặn trắng ($\\ce{CaCO3}$) bám dưới đáy ấm đun nước là ứng dụng phản ứng của Acetic acid với nhóm chất nào?',
                hintMd: '$\\ce{CaCO3}$ thuộc loại hợp chất muối của acid yếu hơn.',
                solutionMd: 'Ứng dụng phản ứng của **Acetic acid với muối carbonate** ($\\ce{CaCO3}$) tạo muối tan Calcium acetate và khí $\\ce{CO2}$, giúp hòa tan sạch lớp cặn.',
              },
            ],
          },
          {
            id: 'g9-khtn-c8-l2-d2',
            typeName: 'Dạng 2: Bài toán Phản ứng Ester hóa có hiệu suất $H\\%$ (Trọng điểm thi HK2)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính $n_{\\ce{CH3COOH}}$ và $n_{\\ce{C2H5OH}}$; vì tỉ lệ $1:1$ nên **chất nào có số mol nhỏ hơn là chất hết** (tính hiệu suất theo chất đó!).',
              'Áp dụng quy tắc **"Phải nhân – Trái chia"**: tính sản phẩm thực tế (vế phải) thì **nhân** $\\frac{H}{100}$; tính chất tham gia cần dùng (vế trái) thì **chia** $\\frac{H}{100}$.',
            ],
            examplePromptMd: 'Đun nóng $6\\text{ g}$ Acetic acid ($M = 60$) với $6{,}9\\text{ g}$ Ethylic alcohol ($M = 46$), xúc tác $\\ce{H2SO4}$ đặc, hiệu suất $H = 80\\%$. Tính khối lượng Ethyl acetate ($M = 88$) thu được.',
            exampleSolutionMd:
              '$n_{\\ce{CH3COOH}} = \\frac{6}{60} = 0{,}1\\text{ mol}$; $n_{\\ce{C2H5OH}} = \\frac{6{,}9}{46} = 0{,}15\\text{ mol}$ (dư) $\\Rightarrow$ tính theo $\\ce{CH3COOH}$.\n$m_{\\text{ester}} = 0{,}1 \\cdot 88 \\cdot 80\\% = \\mathbf{7{,}04\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Đun $12\\text{ g}$ Acetic acid ($M = 60$) với lượng dư Ethylic alcohol (xúc tác $\\ce{H2SO4}$ đặc), hiệu suất $75\\%$. Tính khối lượng Ethyl acetate ($M = 88$) thu được (g).',
                hintMd: '$n_{\\ce{CH3COOH}} = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{ester}} = 0{,}2 \\cdot 88 \\cdot 0{,}75$.',
                expectedAnswer: '13.2',
                solutionMd: '$m_{\\ce{CH3COOC2H5}} = 0{,}2 \\cdot 88 \\cdot 75\\% = \\mathbf{13{,}2}$ g.',
              },
              {
                id: 'g9-khtn-c8-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Đun $6\\text{ g}$ Acetic acid ($0{,}1\\text{ mol}$) với $4{,}6\\text{ g}$ Ethylic alcohol ($0{,}1\\text{ mol}$) thu được $5{,}28\\text{ g}$ Ethyl acetate ($M = 88$). Tính hiệu suất (%) phản ứng ester hóa.',
                hintMd: '$n_{\\text{ester thực tế}} = \\frac{5{,}28}{88} = 0{,}06\\text{ mol}$, chia cho lí thuyết $0{,}1\\text{ mol}$.',
                expectedAnswer: '60',
                solutionMd: '$H = \\frac{0{,}06}{0{,}1}\\cdot 100\\% = \\mathbf{60}\\%$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC HIỆU SUẤT',
          title: '"Phải nhân – Trái chia" và Chọn chất có số mol nhỏ hơn trong Ester hóa',
          standardTime: '3 phút',
          proTime: '30 giây',
          standardMd: 'Lấy nhầm chất dư để tính hiệu suất hoặc nhân ngược hiệu suất khi tính chất đầu.',
          proMd: 'Ester hóa tỉ lệ $1:1$ nên luôn chọn $\\min(n_{\\text{acid}}, n_{\\text{alcohol}})$; tính khối lượng Ester (bên phải mũi tên) thì **NHÂN** $H\\%$, tính lượng Acid/Alcohol cần lấy (bên trái) thì **CHIA** $H\\%$!',
          traps: [
            'Quên vai trò hai mặt của $\\ce{H2SO4}$ đặc: vừa làm **chất xúc tác**, vừa **hút nước** để đẩy cân bằng tạo nhiều ester hơn.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c8-l2-q1',
            questionMd: 'Sản phẩm hữu cơ tạo thành khi đun nóng Acetic acid với Ethylic alcohol có mặt $\\ce{H2SO4}$ đặc là:',
            options: ['Ethyl acetate ($\\ce{CH3COOC2H5}$)', 'Sodium acetate ($\\ce{CH3COONa}$)', 'Ethylene ($\\ce{C2H4}$)', 'Glucose ($\\ce{C6H12O6}$)'],
            correctIdx: 0,
            explainMd: 'Phản ứng ester hóa tạo ra Ethyl acetate ($\\ce{CH3COOC2H5}$) có mùi thơm dễ chịu và nước.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 9 (HÓA HỌC — 100% IUPAC) ====================
  {
    id: 'g9-khtn-c9',
    grade: 9,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 9,
    titleKntt: 'Chương 9: Lipid · Carbohydrate · Protein · Polymer',
    titleCtst: 'Chủ đề 9: Chất béo · Glucose · Saccharose · Tinh bột · Cellulose · Protein · Polymer',
    ctstRef: 'Chủ đề 9 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Lipid (Chất béo) & Carbohydrate (Glucose, Saccharose, Tinh bột, Cellulose)',
        titleCtst: 'Chất béo và Các loại Carbohydrate tiêu biểu',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Chất béo (Lipid):** là triester của Glycerol và các acid béo ($\\ce{(RCOO)3C3H5}$), nhẹ hơn nước, không tan trong nước. Phản ứng **xà phòng hóa** với kiềm ($\\ce{NaOH, KOH}$) tạo **xà phòng (muối sodium/potassium của acid béo) + Glycerol**.',
          '**Glucose ($\\ce{C6H12O6}, M = 180$):** đường nho, có trong máu người ($\\approx 0{,}1\\%$); phản ứng **tráng bạc** với $\\ce{AgNO3/NH3}$ tạo $2\\ce{Ag}$ và **lên men rượu** tạo $2\\ce{C2H5OH + 2CO2}$.',
          '**Saccharose ($\\ce{C12H22O11}, M = 342$):** đường mía, **KHÔNG tráng bạc**, thủy phân trong môi trường acid tạo Glucose + Fructose.',
          '**Tinh bột & Cellulose ($\\ce{(C6H10O5)_n}$, mắt xích $M = 162$):** đều thủy phân ra Glucose; **Tinh bột** tác dụng dung dịch **Iodine ($\\ce{I2}$)** tạo màu **xanh tím** đặc trưng (nhận biết tinh bột!).',
        ],
        formulas: [
          { label: 'Tráng bạc & Lên men Glucose', latex: '$\\ce{C6H12O6 ->[\\ce{AgNO3/NH3}] 2Ag v};\\quad \\ce{C6H12O6 ->[\\text{enzyme}] 2C2H5OH + 2CO2 ^}$', note: 'Hệ số $2$ cực quan trọng!' },
          { label: 'Xà phòng hóa & Thủy phân', latex: '$\\text{Chất béo} + 3\\ce{NaOH} \\xrightarrow{t^\\circ} \\text{Muối (xà phòng)} + \\text{Glycerol}$', note: 'Thủy phân tinh bột: $\\ce{(C6H10O5)_n + nH2O -> nC6H12O6}$' },
        ],
        iupacTerms: [
          { formula: 'C6H12O6', iupacName: 'Glucose', phonetic: '/ˈɡluː.kəʊs/', viName: 'Đường glucozơ (đường nho)' },
          { formula: 'C12H22O11', iupacName: 'Saccharose (Sucrose)', phonetic: '/ˈsæk.ə.rəʊs/', viName: 'Đường saccarozơ (đường mía)' },
          { formula: 'I2', iupacName: 'Iodine', phonetic: '/ˈaɪ.ə.diːn/', viName: 'Iot (nhận biết tinh bột)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c9-l1-d1',
            typeName: 'Dạng 1: Phân biệt các Carbohydrate & Tính toán lên men / tráng bạc Glucose',
            level: 'THONG_HIEU',
            methodSteps: [
              'Sơ đồ nhận biết 3 dung dịch/hồ: dùng $\\ce{I2}$ (xanh tím → Tinh bột) → dùng $\\ce{AgNO3/NH3}$ đun nóng (kết tủa bạc sáng → Glucose; không hiện tượng → Saccharose).',
              'Bài tính toán: đổi $n_{\\text{Glucose}} = \\frac{m}{180}$, nhân $2$ ra $n_{\\ce{Ag}}$ hoặc $n_{\\ce{C2H5OH}}$ rồi nhân thêm hiệu suất $H\\%$ (nếu có).',
            ],
            examplePromptMd: 'Lên men hoàn toàn $36\\text{ g}$ Glucose ($M = 180$) thu được bao nhiêu lít khí $\\ce{CO2}$ (đkc)?',
            exampleSolutionMd: '$n_{\\text{Glucose}} = \\frac{36}{180} = 0{,}2\\text{ mol} \\Rightarrow n_{\\ce{CO2}} = 2\\cdot 0{,}2 = 0{,}4\\text{ mol} \\Rightarrow V_{\\ce{CO2}} = 0{,}4\\cdot 24{,}79 = \\mathbf{9{,}916\\text{ L}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c9-l1-d1-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lên men $18\\text{ g}$ Glucose ($M = 180$) với hiệu suất $80\\%$. Tính khối lượng Ethylic alcohol ($M = 46$) thu được (g).',
                hintMd: '$n_{\\text{Glucose}} = 0{,}1\\text{ mol} \\Rightarrow n_{\\ce{C2H5OH}} = 0{,}2 \\cdot 0{,}8 = 0{,}16\\text{ mol}$.',
                expectedAnswer: '7.36',
                solutionMd: '$m_{\\ce{C2H5OH}} = 2\\cdot \\frac{18}{180}\\cdot 46\\cdot 80\\% = 0{,}16\\cdot 46 = \\mathbf{7{,}36}$ g.',
              },
              {
                id: 'g9-khtn-c9-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cho $9\\text{ g}$ Glucose ($M = 180$) tham gia phản ứng tráng bạc hoàn toàn với lượng dư $\\ce{AgNO3/NH3}$. Tính khối lượng Silver ($\\ce{Ag}, M = 108$) tạo thành (g).',
                hintMd: '$n_{\\text{Glucose}} = 0{,}05\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 2\\cdot 0{,}05 = 0{,}1\\text{ mol}$.',
                expectedAnswer: '10.8',
                solutionMd: '$m_{\\ce{Ag}} = 0{,}1 \\cdot 108 = \\mathbf{10{,}8}$ g.',
              },
            ],
          },
          {
            id: 'g9-khtn-c9-l1-d2',
            typeName: 'Dạng 2: Thủy phân Tinh bột & Ứng dụng dinh dưỡng của Lipid, Carbohydrate',
            level: 'VAN_DUNG',
            methodSteps: [
              'Thủy phân tinh bột bỏ qua hệ số $n$: dùng sơ đồ 1 mắt xích $\\ce{C6H10O5 (162) -> C6H12O6 (180)}$.',
              'Giải thích hiện tượng đời sống: nhai kĩ cơm thấy ngọt (enzyme amylase thủy phân tinh bột → đường maltose/glucose), ăn cân bằng chất béo động/thực vật.',
            ],
            examplePromptMd: 'Thủy phân hoàn toàn $32{,}4\\text{ g}$ tinh bột (hiệu suất $100\\%$) thu được bao nhiêu gam Glucose?',
            exampleSolutionMd: '$n_{\\text{mắt xích}} = \\frac{32{,}4}{162} = 0{,}2\\text{ mol} \\Rightarrow m_{\\text{Glucose}} = 0{,}2\\cdot 180 = \\mathbf{36\\text{ g}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thủy phân $32{,}4\\text{ g}$ tinh bột ($M_{\\text{mắt xích}} = 162$) với hiệu suất $100\\%$ thu được bao nhiêu gam Glucose ($M = 180$)?',
                hintMd: 'Số mol Glucose bằng số mol mắt xích tinh bột $= 0{,}2\\text{ mol}$.',
                expectedAnswer: '36',
                solutionMd: '$m_{\\text{Glucose}} = \\frac{32{,}4}{162}\\cdot 180 = \\mathbf{36}$ g.',
              },
              {
                id: 'g9-khtn-c9-l1-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nhỏ vài giọt dung dịch Iodine ($\\ce{I2}$) lên mặt cắt củ khoai lang thấy xuất hiện màu gì?',
                hintMd: 'Khoai lang giàu tinh bột.',
                expectedAnswer: 'xanh tím',
                solutionMd: 'Xuất hiện màu **xanh tím** đặc trưng do tinh bột hấp phụ Iodine.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BỎ CHỮ n KHI TÍNH',
          title: 'Dùng mắt xích $162 \\to 180$ giải siêu tốc bài thủy phân Tinh bột – Cellulose',
          standardTime: '3 phút',
          proTime: '20 giây',
          standardMd: 'Lúng túng không biết giá trị $n$ bằng bao nhiêu trong công thức $\\ce{(C6H10O5)_n}$.',
          proMd: 'Coi $n = 1$: cứ $162\\text{ g}$ tinh bột thủy phân hoàn toàn cho đúng $180\\text{ g}$ Glucose (tăng thêm đúng $1$ phân tử nước $18\\text{ g}$)!',
          traps: [
            'Nhầm Saccharose có phản ứng tráng bạc (Saccharose KHÔNG tráng bạc trực tiếp, chỉ sau khi thủy phân mới có sản phẩm tráng bạc!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c9-l1-q1',
            questionMd: 'Đun nóng chất béo với dung dịch $\\ce{NaOH}$ thu được xà phòng và sản phẩm nào sau đây?',
            options: ['Glycerol', 'Ethylic alcohol', 'Glucose', 'Acetic acid'],
            correctIdx: 0,
            explainMd: 'Phản ứng xà phòng hóa chất béo luôn tạo muối sodium của acid béo (xà phòng) và Glycerol.',
          },
        ],
      },
      {
        id: 'g9-khtn-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Protein và Polymer (Chất dẻo, Tơ, Cao su & Giảm rác thải nhựa)',
        titleCtst: 'Cấu tạo, Tính chất của Protein và Vật liệu Polymer',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Protein:** là hợp chất cao phân tử cấu tạo từ các đơn vị **amino acid** (luôn chứa $\\ce{C, H, O, N}$...). Tính chất đặc trưng: **thủy phân** thành amino acid; **đông tụ** khi đun nóng (luộc trứng) hoặc gặp acid/base; **cháy có mùi khét như tóc cháy** (phân biệt tơ tằm/len tự nhiên với sợi nylon/bông!).',
          '**Polymer:** là hợp chất có phân tử khối rất lớn do nhiều **mắt xích (monomer)** liên kết tạo thành: Polymer thiên nhiên (tinh bột, cellulose, tơ tằm, cao su thiên nhiên) và Polymer tổng hợp (**PE, PP, PVC**, tơ nylon, cao su buna).',
          'Nhựa tổng hợp rất **khó phân hủy sinh học** (tồn tại hàng trăm năm) → cần thực hành nguyên tắc **3R (Reduce – Reuse – Recycle)** và hạn chế đốt nhựa PVC (sinh khí độc $\\ce{HCl}$, dioxin).',
        ],
        formulas: [
          { label: 'Hệ số trùng hợp $n$', latex: '$n = \\frac{M_{\\text{polymer}}}{M_{\\text{mắt xích}}}$', note: 'VD: PE $\\ce{(-CH2-CH2-)_n}$ có $M_{\\text{mắt xích}} = 28$; PVC $\\ce{(-CH2-CHCl-)_n}$ có $M = 62{,}5$' },
        ],
        iupacTerms: [
          { formula: '(-CH2-CHCl-)n', iupacName: 'Poly(vinyl chloride) (PVC)', phonetic: '/ˌpɒl.iˌvaɪ.nəl ˈklɔː.raɪd/', viName: 'Nhựa PVC (ống dẫn nước)' },
          { formula: '(-CH2-CH(CH3)-)n', iupacName: 'Polypropylene (PP)', phonetic: '/ˌpɒl.iˈprəʊ.pɪ.liːn/', viName: 'Nhựa PP (hộp thực phẩm chịu nhiệt)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c9-l2-d1',
            typeName: 'Dạng 1: Tính chất nhận biết Protein & Phân loại Polymer thiên nhiên – tổng hợp',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân biệt vải lụa tơ tằm (Protein) và vải cotton (Cellulose): đốt mẫu nhỏ → mùi khét tóc cháy, tro vón giòn là tơ tằm; mùi giấy cháy, tro mịn là cotton.',
              'Tính hệ số trùng hợp $n = \\frac{M_{\\text{polymer}}}{M_{\\text{mắt xích}}}$.',
            ],
            examplePromptMd: 'Một đoạn mạch nhựa PVC $\\ce{(-CH2-CHCl-)_n}$ có phân tử khối $62\\,500\\text{ amu}$. Tính số mắt xích $n$ (biết $\\ce{Cl} = 35{,}5$).',
            exampleSolutionMd: '$M_{\\text{mắt xích}} = 2\\cdot 12 + 3\\cdot 1 + 35{,}5 = 62{,}5$.\nHệ số trùng hợp: $n = \\frac{62\\,500}{62{,}5} = \\mathbf{1000}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một phân tử Polyethylene $\\ce{(-CH2-CH2-)_n}$ có phân tử khối $28\\,000\\text{ amu}$ ($M_{\\text{mắt xích}} = 28$). Tính hệ số trùng hợp $n$.',
                hintMd: 'Chia $28\\,000$ cho $28$.',
                expectedAnswer: '1000',
                solutionMd: '$n = \\frac{28\\,000}{28} = \\mathbf{1000}$.',
              },
              {
                id: 'g9-khtn-c9-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Khi nấu canh cua, thịt cua nổi lên thành từng mảng là biểu hiện của tính chất nào của Protein?',
                hintMd: 'Protein bị biến đổi cấu trúc tạo khối rắn dưới tác dụng của nhiệt độ.',
                expectedAnswer: 'đông tụ',
                solutionMd: 'Sự **đông tụ Protein** dưới tác dụng của nhiệt độ.',
              },
            ],
          },
          {
            id: 'g9-khtn-c9-l2-d2',
            typeName: 'Dạng 2: Ứng dụng vật liệu Polymer & Giải pháp giảm thiểu ô nhiễm rác thải nhựa',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc kí hiệu tái chế dưới đáy chai nhựa (PET số 1 dùng 1 lần, PP số 5 an toàn đựng thực phẩm/lò vi sóng).',
              'Phân tích tác hại vi nhựa và đề xuất biện pháp giảm thiểu theo 3R.',
            ],
            examplePromptMd: 'Tại sao không nên đốt rác thải nhựa (đặc biệt là ống nhựa PVC) ngoài trời?',
            exampleSolutionMd: 'Vì đốt nhựa PVC giải phóng khí độc **$\\ce{HCl}$**, khí **$\\ce{CO}$**, muội than và các hợp chất độc hại cực nguy hiểm (dioxin, furan) gây ô nhiễm không khí nặng và ung thư.',
            practiceItems: [
              {
                id: 'g9-khtn-c9-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong 4 vật liệu: *Cellulose, Tơ tằm, Nhựa PE, Tinh bột*, chất nào là **polymer tổng hợp**?',
                hintMd: 'Ba chất còn lại có sẵn trong tự nhiên.',
                expectedAnswer: 'Nhựa PE',
                solutionMd: '**Nhựa PE** (Polyethylene) là polymer tổng hợp do con người điều chế từ Ethylene.',
              },
              {
                id: 'g9-khtn-c9-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải thích vì sao khi bị ngộ độc muối kim loại nặng (như muối chì, thủy ngân), biện pháp sơ cứu tạm thời là uống lòng trắng trứng sống hoặc sữa tươi?',
                hintMd: 'Protein kết hợp với ion kim loại nặng tạo kết tủa đông tụ không tan.',
                solutionMd: 'Protein trong lòng trắng trứng/sữa sẽ **đông tụ kết tủa** với ion kim loại nặng trong dạ dày, ngăn không cho chất độc ngấm vào máu trong lúc chờ cấp cứu y tế.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHỚ 3 MÙI ĐỐT VẢI',
          title: 'Đốt sợi phân biệt ngay Tơ tằm – Cotton – Nylon',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Lẫn lộn giữa cellulose (bông) và protein (tơ tằm) khi nhận biết vải.',
          proMd: '**Tơ tằm/Len** (Protein) → mùi **tóc cháy**; **Bông/Cotton** (Cellulose) → mùi **giấy cháy**; **Nylon/Polyester** (tổng hợp) → chảy nhựa vón cục cứng!',
          traps: [
            'Nhầm chất béo (lipid) là polymer (chất béo có $M \\approx 800 - 900$, KHÔNG phải polymer!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c9-l2-q1',
            questionMd: 'Chất nào sau đây **KHÔNG PHẢI** là polymer?',
            options: ['Chất béo (Lipid)', 'Tinh bột', 'Cellulose', 'Poly(vinyl chloride) (PVC)'],
            correctIdx: 0,
            explainMd: 'Chất béo chỉ có phân tử khối trung bình (~800–900 amu), không cấu tạo từ hàng trăm mắt xích lặp lại nên không phải polymer.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 10 (HÓA HỌC — 100% IUPAC) ====================
  {
    id: 'g9-khtn-c10',
    grade: 9,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 10,
    titleKntt: 'Chương 10: Khai thác tài nguyên từ vỏ Trái Đất',
    titleCtst: 'Chủ đề 10: Khai thác tài nguyên từ vỏ Trái Đất (Đá vôi · Silicate · Chu trình Carbon)',
    ctstRef: 'Chủ đề 10 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c10-l1',
        lessonNumber: 1,
        titleKntt: 'Khai thác đá vôi & Công nghiệp Silicate (Gốm, Thủy tinh, Xi măng)',
        titleCtst: 'Ứng dụng của Đá vôi và Công nghiệp Silicate',
        estimatedMinutes: 4,
        summaryBullets: [
          'Thành phần chính của **đá vôi** là **Calcium carbonate ($\\ce{CaCO3}, M = 100$)**: nung ở $900^\\circ\\text{C} - 1000^\\circ\\text{C}$ thu **vôi sống ($\\ce{CaO}$)** và khí $\\ce{CO2}$; tôi vôi tạo **vôi tôi ($\\ce{Ca(OH)2}$)** dùng khử chua đất trồng, xây dựng.',
          '**Công nghiệp Silicate** sản xuất $3$ nhóm vật liệu thiết yếu từ nguồn cát trắng ($\\ce{SiO2}$), đất sét ($\\ce{Al2O3\\cdot 2SiO2\\cdot 2H2O}$) và đá vôi ($\\ce{CaCO3}$): **Đồ gốm – sứ**, **Thủy tinh** và **Xi măng**.',
          'Thủy tinh thường nấu từ hỗn hợp cát trắng ($\\ce{SiO2}$), đá vôi ($\\ce{CaCO3}$) và soda ($\\ce{Na2CO3}$) ở ~$1400^\\circ\\text{C}$.',
        ],
        formulas: [
          { label: 'Nung đá vôi', latex: '$\\ce{CaCO3 ->[t^\\circ] CaO + CO2 ^}$', note: '$100\\text{ g } \\ce{CaCO3} \\to 56\\text{ g } \\ce{CaO} + 44\\text{ g } \\ce{CO2}$' },
        ],
        iupacTerms: [
          { formula: 'CaCO3', iupacName: 'Calcium carbonate', phonetic: '/ˈkæl.si.əm ˈkɑː.bə.neɪt/', viName: 'Đá vôi (Canxi cacbonat)' },
          { formula: 'SiO2', iupacName: 'Silicon dioxide', phonetic: '/ˈsɪl.ɪ.kən daɪˈɒk.saɪd/', viName: 'Cát thạch anh (Silic đioxit)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c10-l1-d1',
            typeName: 'Dạng 1: Bài toán nung đá vôi có tạp chất & hiệu suất',
            level: 'THONG_HIEU',
            methodSteps: [
              'Lọc lấy khối lượng $\\ce{CaCO3}$ nguyên chất: $m_{\\ce{CaCO3}} = m_{\\text{đá vôi}} \\cdot \\%\\text{tinh khiết}$.',
              'Tính $n_{\\ce{CaO}} = n_{\\ce{CaCO3}} \\cdot H\\%$ rồi nhân $56$ ra khối lượng vôi sống.',
            ],
            examplePromptMd: 'Nung $100\\text{ kg}$ đá vôi chứa $80\\%$ $\\ce{CaCO3}$ với hiệu suất $90\\%$. Tính khối lượng $\\ce{CaO}$ thu được.',
            exampleSolutionMd:
              '$m_{\\ce{CaCO3}} = 100\\cdot 80\\% = 80\\text{ kg}$ ($0{,}8\\text{ kmol}$).\n$m_{\\ce{CaO}} = 0{,}8 \\cdot 56 \\cdot 90\\% = \\mathbf{40{,}32\\text{ kg}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nung hoàn toàn $200\\text{ kg}$ đá vôi chứa $90\\%$ $\\ce{CaCO3}$ ($M = 100$) thu được bao nhiêu kg vôi sống $\\ce{CaO}$ ($M = 56$)?',
                hintMd: '$m_{\\ce{CaCO3}} = 180\\text{ kg} = 1{,}8\\text{ kmol}$, nhân với $56$.',
                expectedAnswer: '100.8',
                solutionMd: '$m_{\\ce{CaO}} = 1{,}8 \\cdot 56 = \\mathbf{100{,}8}$ kg.',
              },
              {
                id: 'g9-khtn-c10-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nguyên liệu chính cung cấp Silicon dioxide ($\\ce{SiO2}$) trong sản xuất thủy tinh là gì?',
                hintMd: 'Có nhiều ở bãi biển, đồi cát trắng.',
                expectedAnswer: 'cát trắng',
                solutionMd: '**Cát trắng** (cát thạch anh giàu $\\ce{SiO2}$).',
              },
            ],
          },
          {
            id: 'g9-khtn-c10-l1-d2',
            typeName: 'Dạng 2: Giải thích ứng dụng vật liệu Silicate & Bảo vệ tài nguyên khoáng sản',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gắn từng sản phẩm (gốm, sứ, thủy tinh, xi măng) với nguyên liệu đầu vào chính xác.',
              'Nêu tác động môi trường của khai thác đá vôi, lò nung vôi/xi măng (bụi mịn, $\\ce{CO2}$, sạt lở) và giải pháp công nghệ xanh.',
            ],
            examplePromptMd: 'Vì sao không được để xi măng ở nơi ẩm ướt trước khi sử dụng?',
            exampleSolutionMd: 'Vì xi măng khi gặp ẩm sẽ phản ứng thủy hóa với nước và đông cứng lại thành tảng đá rắn, mất khả năng kết dính khi trộn vữa xây dựng.',
            practiceItems: [
              {
                id: 'g9-khtn-c10-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nguyên liệu chính để sản xuất **xi măng** gồm đá vôi và nguyên liệu nào sau đây (*đất sét* hay *muối ăn*)?',
                hintMd: 'Đất sét cung cấp silicate và aluminium.',
                expectedAnswer: 'đất sét',
                solutionMd: 'Nguyên liệu chính là đá vôi và **đất sét** (cùng một lượng nhỏ thạch cao).',
              },
              {
                id: 'g9-khtn-c10-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nêu $1$ lợi ích kép khi thu gom và tái chế chai lọ thủy tinh cũ thay vì sản xuất hoàn toàn từ cát mới.',
                hintMd: 'Gắn với tiết kiệm năng lượng nung và giảm khai thác cát/rác thải.',
                solutionMd: 'Giảm nhiệt độ nấu chảy (tiết kiệm nhiên liệu và giảm phát thải $\\ce{CO2}$), đồng thời bảo vệ tài nguyên cát tự nhiên và giảm rác thải khó phân hủy.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BỘ 3 SILICATE',
          title: 'Nhớ công thức nguyên liệu: Gốm (Đất sét) · Thủy tinh (Cát+Đá vôi+Soda) · Xi măng (Đá vôi+Đất sét)',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Hay nhầm nguyên liệu sản xuất thủy tinh với xi măng.',
          proMd: 'Thủy tinh trong suốt cần **Cát trắng + Soda**; Xi măng màu xám cần **Đất sét + Đá vôi**; Gốm sứ chủ yếu từ **Đất sét tinh lọc**!',
          traps: [
            'Quên nhân phần trăm tinh khiết của đá vôi trước khi tính số mol $\\ce{CaCO3}$.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c10-l1-q1',
            questionMd: 'Hỗn hợp nguyên liệu chính để nấu **thủy tinh thông thường** là:',
            options: [
              'Cát trắng ($\\ce{SiO2}$), đá vôi ($\\ce{CaCO3}$) và soda ($\\ce{Na2CO3}$)',
              'Đất sét, đá vôi và thạch cao',
              'Quặng sắt, than cốc và đá vôi',
              'Cát đen, muối ăn và vôi tôi',
            ],
            correctIdx: 0,
            explainMd: 'Thủy tinh thường nấu từ cát trắng ($\\ce{SiO2}$), đá vôi ($\\ce{CaCO3}$) và soda ($\\ce{Na2CO3}$).',
          },
        ],
      },
      {
        id: 'g9-khtn-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Khai thác nhiên liệu hóa thạch & Chu trình Carbon — Sự ấm lên toàn cầu',
        titleCtst: 'Chu trình Carbon trong tự nhiên & Giảm phát thải khí nhà kính',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Chu trình Carbon** là sự trao đổi liên tục của nguyên tố Carbon giữa **khí quyển ($\\ce{CO2}$)**, **sinh quyển (quang hợp & hô hấp)**, **thủy quyển (đại dương hòa tan $\\ce{CO2}$)** và **thạch quyển (đá vôi, nhiên liệu hóa thạch)**.',
          '**Quang hợp** của cây xanh và tảo biển hấp thụ $\\ce{CO2}$ tạo chất hữu cơ và $\\ce{O2}$; ngược lại, **hô hấp, đốt nhiên liệu hóa thạch và phá rừng** làm tăng vọt nồng độ $\\ce{CO2}$ khí quyển.',
          'Nồng độ $\\ce{CO2}, \\ce{CH4}$ tăng cao gây **hiệu ứng nhà kính nhân tạo → ấm lên toàn cầu** (băng tan, nước biển dâng đe dọa ĐBSCL và TP.HCM, thời tiết cực đoan).',
        ],
        formulas: [
          { label: 'Cân bằng quang hợp ↔ cháy', latex: '$6\\ce{CO2} + 6\\ce{H2O} \\xrightarrow{\\text{ánh sáng, diệp lục}} \\ce{C6H12O6} + 6\\ce{O2}$', note: 'Trồng rừng là "bể chứa Carbon" tự nhiên hiệu quả nhất' },
        ],
        iupacTerms: [
          { formula: 'CO2', iupacName: 'Carbon dioxide', phonetic: '/ˌkɑː.bən daɪˈɒk.saɪd/', viName: 'Khí cacbonic (khí nhà kính chính)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c10-l2-d1',
            typeName: 'Dạng 1: Phân tích Chu trình Carbon & Tính lượng $\\ce{CO2}$ phát thải',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân biệt các quá trình **phát thải $\\ce{CO2}$** (đốt than/xăng, hô hấp, núi lửa, nung vôi) với quá trình **hấp thụ $\\ce{CO2}$** (quang hợp, hòa tan vào nước biển).',
              'Tính khối lượng $\\ce{CO2}$ phát sinh từ đốt Carbon hoặc hydrocarbon theo bảo toàn nguyên tố Carbon.',
            ],
            examplePromptMd: 'Đốt cháy hoàn toàn $1{,}2\\text{ kg}$ than đá chứa $90\\%$ Carbon tinh khiết phát thải bao nhiêu kg khí $\\ce{CO2}$?',
            exampleSolutionMd: '$m_{\\ce{C}} = 1{,}2\\cdot 90\\% = 1{,}08\\text{ kg}$ ($0{,}09\\text{ kmol}$). $\\ce{C + O2 -> CO2} \\Rightarrow m_{\\ce{CO2}} = 0{,}09\\cdot 44 = \\mathbf{3{,}96\\text{ kg}}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c10-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đốt cháy hoàn toàn $12\\text{ g}$ Carbon tinh khiết ($M = 12$) tạo ra bao nhiêu gam khí $\\ce{CO2}$ ($M = 44$)?',
                hintMd: '$n_{\\ce{CO2}} = n_{\\ce{C}} = 1\\text{ mol}$.',
                expectedAnswer: '44',
                solutionMd: '$m_{\\ce{CO2}} = 1 \\cdot 44 = \\mathbf{44}$ g.',
              },
              {
                id: 'g9-khtn-c10-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Quá trình sinh học nào của thực vật giúp **lấy khí $\\ce{CO2}$ ra khỏi khí quyển**?',
                hintMd: 'Diễn ra ở lục lạp lá cây khi có ánh sáng Mặt Trời.',
                expectedAnswer: 'quang hợp',
                solutionMd: 'Quá trình **quang hợp**.',
              },
            ],
          },
          {
            id: 'g9-khtn-c10-l2-d2',
            typeName: 'Dạng 2: Giải pháp đạt mục tiêu phát thải ròng bằng 0 (Net Zero 2050)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kết hợp 2 mũi nhọn: **Giảm nguồn phát** (điện mặt trời/gió, xe điện, Metro, tiết kiệm điện) + **Tăng bể hấp thụ** (trồng rừng, bảo vệ rừng ngập mặn Cần Giờ).',
              'Liên hệ mục tiêu cam kết Net Zero vào năm 2050 của Việt Nam.',
            ],
            examplePromptMd: 'Rừng ngập mặn Cần Giờ được ví như "lá phổi xanh" của TP.HCM có vai trò gì trong chu trình Carbon?',
            exampleSolutionMd: 'Rừng ngập mặn Cần Giờ hấp thụ lượng lớn khí $\\ce{CO2}$ qua quang hợp, lưu giữ Carbon lâu dài trong sinh khối và lớp bùn đất ven biển, giúp giảm hiệu ứng nhà kính và chắn sóng bảo vệ bờ biển.',
            practiceItems: [
              {
                id: 'g9-khtn-c10-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Kể tên $2$ hành động hằng ngày của học sinh giúp giảm dấu chân Carbon ("Carbon footprint") của bản thân.',
                hintMd: 'Gắn với đi lại (xe buýt/Metro/xe đạp), tiết kiệm điện và giảm lãng phí thực phẩm/nhựa.',
                solutionMd: '1) Di chuyển bằng xe đạp, xe buýt hoặc Metro thay cho xe máy chạy xăng khi đi học.\n2) Tắt thiết bị điện khi ra khỏi phòng, mang bình nước cá nhân và tích cực trồng cây xanh.',
              },
              {
                id: 'g9-khtn-c10-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tại sao hiện tượng **nước biển hấp thụ quá nhiều $\\ce{CO2}$** lại gây hại cho các rạn san hô?',
                hintMd: '$\\ce{CO2 + H2O <-> H2CO3}$ làm tăng tính acid của nước biển (acid hóa đại dương).',
                solutionMd: '$\\ce{CO2}$ hòa tan tạo carbonic acid ($\\ce{H2CO3}$) làm giảm pH nước biển (**acid hóa đại dương**), hòa tan vỏ đá vôi ($\\ce{CaCO3}$) của san hô và sinh vật thân mềm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'HIỂU ĐÚNG HIỆU ỨNG NHÀ KÍNH',
          title: 'Hiệu ứng nhà kính tự nhiên LÀ CẦN THIẾT — chỉ sự GIA TĂNG quá mức mới nguy hiểm!',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Viết nhầm rằng "hiệu ứng nhà kính hoàn toàn có hại, cần xóa bỏ hết khí $\\ce{CO2}$".',
          proMd: 'Nếu không có hiệu ứng nhà kính tự nhiên, Trái Đất sẽ lạnh $-18^\\circ\\text{C}$ đóng băng! Vấn đề là hoạt động con người làm **tăng quá mức** khí nhà kính gây ấm lên toàn cầu.',
          traps: [
            'Nhầm hiệu ứng nhà kính (do $\\ce{CO2, CH4}$) với thủng tầng ozone (do khí CFC).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c10-l2-q1',
            questionMd: 'Hoạt động nào sau đây góp phần làm **giảm** lượng khí $\\ce{CO2}$ trong khí quyển?',
            options: ['Trồng rừng và bảo vệ thảm thực vật xanh', 'Đốt rơm rạ sau thu hoạch', 'Chạy xe máy chạy xăng tăng mạnh', 'Nung đá vôi sản xuất xi măng'],
            correctIdx: 0,
            explainMd: 'Cây xanh thực hiện quang hợp hấp thụ $\\ce{CO2}$ và giải phóng $\\ce{O2}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 11 (SINH HỌC) ====================
  {
    id: 'g9-khtn-c11',
    grade: 9,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 11,
    titleKntt: 'Chương 11: Di truyền học Mendel · Cơ sở phân tử của hiện tượng di truyền',
    titleCtst: 'Chủ đề 11: Quy luật di truyền Mendel & DNA – RNA – Protein – Đột biến gene',
    ctstRef: 'Chủ đề 11 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c11-l1',
        lessonNumber: 1,
        titleKntt: 'Quy luật Phân li & Quy luật Phân li độc lập của Mendel',
        titleCtst: 'Di truyền học Mendel: Lai một cặp tính trạng & Lai hai cặp tính trạng',
        estimatedMinutes: 6,
        summaryBullets: [
          '**Quy luật phân li (lai 1 cặp tính trạng):** $P: AA \\times aa \\to F_1: 100\\%\\; Aa$ (trội); $F_1 \\times F_1 (Aa \\times Aa) \\to F_2$ tỉ lệ kiểu gene **$1AA : 2Aa : 1aa$**, tỉ lệ kiểu hình **$3\\text{ trội} : 1\\text{ lặn}$**.',
          '**Phép lai phân tích** (lai cá thể mang tính trạng trội với cá thể đồng hợp lặn $aa$): nếu đời con đồng tính trội $\\Rightarrow$ thuần chủng ($AA$); nếu phân li $1:1 \\Rightarrow$ dị hợp ($Aa$).',
          '**Quy luật phân li độc lập (lai 2 cặp tính trạng):** $AaBb \\times AaBb \\to F_2$ tạo **$4$ loại giao tử** ($AB, Ab, aB, ab$), $16$ tổ hợp, $9$ kiểu gene và tỉ lệ kiểu hình **$9 : 3 : 3 : 1 = (3:1)(3:1)$**, xuất hiện các **biến dị tổ hợp** mới.',
        ],
        formulas: [
          { label: 'Số loại giao tử ($n$ cặp dị hợp)', latex: '$\\text{Số loại giao tử} = 2^n$', note: 'VD: $AaBb$ ($n=2$) $\\Rightarrow 2^2 = 4$ loại giao tử' },
          { label: 'Nhân xác suất phân li độc lập', latex: '$F_2(AaBb \\times AaBb):\\; (3:1)(3:1) = 9:3:3:1$', note: 'Tách từng cặp tính trạng tính riêng rồi nhân lại!' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c11-l1-d1',
            typeName: 'Dạng 1: Viết sơ đồ lai thuận – nghịch & Xác định tỉ lệ kiểu gene, kiểu hình',
            level: 'THONG_HIEU',
            methodSteps: [
              'Quy ước allele trội (chữ in hoa $A$) và allele lặn (chữ thường $a$).',
              'Xác định giao tử của $P$, tổ hợp lại ở đời con và rút gọn tỉ lệ kiểu gene (KG) – kiểu hình (KH).',
            ],
            examplePromptMd: 'Ở đậu Hà Lan, hạt vàng ($A$) trội hoàn toàn so với hạt xanh ($a$). Cho cây hạt vàng dị hợp ($Aa$) lai với cây hạt xanh ($aa$). Xác định tỉ lệ kiểu gene và kiểu hình đời con.',
            exampleSolutionMd:
              '$P: Aa \\times aa \\Rightarrow G_P: (\\frac{1}{2}A, \\frac{1}{2}a) \\times a$.\n$F_1$: KG $1Aa : 1aa$; KH **$1$ hạt vàng : $1$ hạt xanh** ($50\\% : 50\\%$).',
            practiceItems: [
              {
                id: 'g9-khtn-c11-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ở đậu Hà Lan, cho cây hoa tím dị hợp $Aa$ tự thụ phấn ($Aa \\times Aa$). Tỉ lệ cây hoa tím (kiểu hình trội) ở $F_1$ chiếm bao nhiêu %?',
                hintMd: '$Aa \\times Aa \\to 1AA : 2Aa : 1aa$ (3 trội : 1 lặn).',
                expectedAnswer: '75',
                solutionMd: 'Tỉ lệ trội là $\\frac{3}{4} = \\mathbf{75}\\%$.',
              },
              {
                id: 'g9-khtn-c11-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một cơ thể có kiểu gene $AaBb$ giảm phân bình thường tạo tối đa bao nhiêu loại giao tử?',
                hintMd: 'Có $n = 2$ cặp gene dị hợp nên số loại giao tử $= 2^2$.',
                expectedAnswer: '4',
                solutionMd: 'Tạo $2^2 = \\mathbf{4}$ loại giao tử là $AB, Ab, aB, ab$.',
              },
            ],
          },
          {
            id: 'g9-khtn-c11-l1-d2',
            typeName: 'Dạng 2: Bài toán nghịch (Từ tỉ lệ đời con suy ngược kiểu gene bố mẹ) & Lai 2 cặp tính trạng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Thuộc 3 tỉ lệ vàng suy ngược $P$: đời con **$3:1 \\Rightarrow Aa \\times Aa$**; **$1:1 \\Rightarrow Aa \\times aa$**; **$100\\%$ trội $\\Rightarrow AA \\times \\dots$**.',
              'Lai $2$ cặp tính trạng: tách riêng tỉ lệ từng tính trạng rồi ghép kiểu gene lại.',
            ],
            examplePromptMd: 'Cho đậu Hà Lan hạt vàng, trơn lai với hạt xanh, nhăn thu được đời con gồm $1$ vàng trơn : $1$ vàng nhăn : $1$ xanh trơn : $1$ xanh nhăn. Xác định kiểu gene bố mẹ.',
            exampleSolutionMd:
              '• Xét màu sắc: vàng : xanh $= 1:1 \\Rightarrow Aa \\times aa$.\n• Xét hình dạng: trơn : nhăn $= 1:1 \\Rightarrow Bb \\times bb$.\nGhép lại: bố mẹ có kiểu gene **$\\mathbf{AaBb \\times aabb}$**.',
            practiceItems: [
              {
                id: 'g9-khtn-c11-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cho phép lai $AaBb \\times AaBb$ (các cặp gene phân li độc lập, trội hoàn toàn). Tỉ lệ kiểu hình mang **cả 2 tính trạng lặn ($aabb$)** ở đời con là bao nhiêu (viết phân số `a/b`)?',
                hintMd: '$\\frac{1}{4}aa \\times \\frac{1}{4}bb$.',
                expectedAnswer: '1/16',
                solutionMd: 'Tỉ lệ $aabb = \\frac{1}{4}\\cdot \\frac{1}{4} = \\mathbf{1/16}$.',
              },
              {
                id: 'g9-khtn-c11-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cho phép lai $AaBb \\times Aabb$ (phân li độc lập, trội hoàn toàn). Tính tỉ lệ đời con mang kiểu hình trội về cả 2 tính trạng ($A\\_B\\_$), viết phân số tối giản `a/b`.',
                hintMd: 'Tách riêng: $Aa \\times Aa \\to \\frac{3}{4}A\\_$ và $Bb \\times bb \\to \\frac{1}{2}B\\_$, rồi nhân lại.',
                expectedAnswer: '3/8',
                solutionMd: 'Tỉ lệ $A\\_B\\_ = \\frac{3}{4} \\times \\frac{1}{2} = \\mathbf{3/8}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TÁCH CẶP NHÂN XÁC SUẤT',
          title: 'KHÔNG BAO GIỜ cần kẻ bảng Punnett 16 ô cho bài lai 2 cặp tính trạng!',
          standardTime: '6 phút',
          proTime: '30 giây',
          standardMd: 'Kẻ khung 16 ô mất nhiều thời gian và dễ đếm nhầm kiểu hình.',
          proMd: 'Tách thành 2 phép lai 1 cặp độc lập rồi **NHÂN XÁC SUẤT**: VD $AaBb \\times Aabb \\to$ tính $\\frac{3}{4}A\\_$ nhân $\\frac{1}{2}B\\_$ ra ngay $\\frac{3}{8}$ trong 5 giây!',
          traps: [
            'Quên kiểm tra điều kiện các cặp gene nằm trên các cặp NST tương đồng khác nhau (phân li độc lập).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c11-l1-q1',
            questionMd: 'Phép lai nào sau đây là **phép lai phân tích** dùng để kiểm tra kiểu gene cá thể mang tính trạng trội?',
            options: ['Lai với cá thể mang tính trạng lặn ($aa$)', 'Lai hai cá thể dị hợp với nhau ($Aa \\times Aa$)', 'Lai hai cá thể thuần chủng trội ($AA \\times AA$)', 'Cho tự thụ phấn ngẫu nhiên'],
            correctIdx: 0,
            explainMd: 'Lai phân tích là phép lai giữa cá thể mang tính trạng trội chưa rõ kiểu gene với cá thể đồng hợp lặn ($aa$).',
          },
        ],
      },
      {
        id: 'g9-khtn-c11-l2',
        lessonNumber: 2,
        titleKntt: 'DNA – RNA – Protein (Tái bản, Phiên mã, Dịch mã) & Đột biến gene',
        titleCtst: 'Cấu trúc DNA, Quá trình truyền đạt thông tin di truyền & Đột biến gene',
        estimatedMinutes: 6,
        summaryBullets: [
          '**DNA** là chuỗi xoắn kép gồm $2$ mạch polynucleotide liên kết theo **nguyên tắc bổ sung (NTBS): $A = T$ (2 liên kết H), $G = C$ (3 liên kết H)**. Tổng số nucleotide $N = 2A + 2G$; chiều dài $L = \\frac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$.',
          '**Dòng thông tin di truyền:** $\\text{DNA} \\xrightarrow{\\text{Tái bản}} \\text{DNA} \\xrightarrow{\\text{Phiên mã}} \\text{mRNA} \\xrightarrow{\\text{Dịch mã}} \\text{Polypeptide (Protein)} \\to \\text{Tính trạng}$.',
          'Trong **Phiên mã** (tổng hợp mRNA từ mạch gốc DNA $3\'\\to 5\'$): $A_{\\text{gốc}} \\to U$; $T_{\\text{gốc}} \\to A$; $G_{\\text{gốc}} \\to C$; $C_{\\text{gốc}} \\to G$ (lưu ý RNA dùng **U** thay cho **T**, và kí hiệu Cytosine chuẩn quốc tế là **C**!).',
          '**Đột biến gene** là biến đổi trong cấu trúc gene liên quan tới $1$ hoặc một số cặp nucleotide (mất, thêm, thay thế cặp nu) — nguồn nguyên liệu sơ cấp cho tiến hóa và chọn giống.',
        ],
        formulas: [
          { label: 'Hệ thức DNA chuẩn', latex: '$N = 2A + 2G;\\quad A + G = \\frac{N}{2};\\quad L = \\frac{N}{2}\\cdot 3{,}4\\,(\\text{\\AA})$', note: 'Số liên kết hydrogen: $H = 2A + 3G$' },
          { label: 'Liên hệ DNA – mRNA – Amino acid', latex: '$rN = \\frac{N}{2};\\quad \\text{Số bộ ba} = \\frac{rN}{3};\\quad \\text{Số aa chuỗi hoàn chỉnh} = \\frac{N}{6} - 2$', note: 'Chú ý trừ bộ ba mở đầu và kết thúc khi hoàn chỉnh' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c11-l2-d1',
            typeName: 'Dạng 1: Bài toán cấu trúc DNA ($N, L, A, T, G, C, H$)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Từ chiều dài $L$ ($\\text{\\AA}$) tìm tổng số nu: $N = \\frac{2L}{3{,}4}$ (nhớ $1\\,\\mu\\text{m} = 10^4\\,\\text{\\AA}$).',
              'Dùng $A = T, G = C$ và $A + G = \\frac{N}{2}$ để tìm từng loại nu, sau đó tính $H = 2A + 3G$.',
            ],
            examplePromptMd: 'Một đoạn phân tử DNA có tổng số $N = 2000$ nucleotide, trong đó $A = 600$. Tính $T, G, C$, chiều dài $L$ ($\\text{\\AA}$) và số liên kết hydrogen $H$.',
            exampleSolutionMd:
              '• $T = A = 600$; $G = C = \\frac{2000}{2} - 600 = 400$.\n• Chiều dài: $L = \\frac{2000}{2}\\cdot 3{,}4 = \\mathbf{3400\\,\\text{\\AA}}$.\n• Liên kết H: $H = 2(600) + 3(400) = \\mathbf{2400}$.',
            practiceItems: [
              {
                id: 'g9-khtn-c11-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một đoạn DNA có $N = 2400$ nucleotide, trong đó $A = 400$. Tính số nucleotide loại $G$.',
                hintMd: '$A + G = \\frac{N}{2} = 1200$.',
                expectedAnswer: '800',
                solutionMd: '$G = 1200 - 400 = \\mathbf{800}$ nucleotide.',
              },
              {
                id: 'g9-khtn-c11-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một đoạn DNA dài $5100\\,\\text{\\AA}$. Tổng số nucleotide $N$ của đoạn DNA đó là bao nhiêu?',
                hintMd: '$N = \\frac{2L}{3{,}4}$.',
                expectedAnswer: '3000',
                solutionMd: '$N = \\frac{2 \\cdot 5100}{3{,}4} = \\mathbf{3000}$ nucleotide.',
              },
            ],
          },
          {
            id: 'g9-khtn-c11-l2-d2',
            typeName: 'Dạng 2: Viết mạch mRNA phiên mã, tính liên kết H & Nhận diện Đột biến gene',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phiên mã theo NTBS ($A\\to U, T\\to A, G\\to C, C\\to G$) từ mạch gốc $3\'\\to 5\'$ ra mRNA $5\'\\to 3\'$.',
              'Xét thay đổi số liên kết H khi đột biến điểm: thay $A-T$ bằng $G-C$ tăng $1$ liên kết H; mất $1$ cặp $G-C$ giảm $3$ liên kết H.',
            ],
            examplePromptMd: 'Một mạch gốc DNA có trình tự $3\'-\\text{TAC}-\\text{GGA}-5\'$. Viết trình tự đoạn phân tử mRNA tương ứng.',
            exampleSolutionMd: 'Áp dụng NTBS ($T\\to A, A\\to U, C\\to G, G\\to C$): mRNA là **$5\'-\\text{AUG}-\\text{CCU}-3\'$**.',
            practiceItems: [
              {
                id: 'g9-khtn-c11-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cho đoạn mạch gốc DNA: $3\'-\\text{ATG}-\\text{GCA}-5\'$. Viết trình tự $6$ nucleotide của đoạn mRNA tương ứng (dạng `XXX-XXX`).',
                hintMd: '$A\\to U, T\\to A, G\\to C, C\\to G$.',
                expectedAnswer: 'UAC-CGU',
                solutionMd: 'Đoạn mRNA ($5\'\\to 3\'$): **`UAC-CGU`**.',
              },
              {
                id: 'g9-khtn-c11-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một gene có $N = 3000$ nucleotide, trong đó $A = 600$. Tính số liên kết hydrogen $H$ của gene đó.',
                hintMd: '$G = \\frac{3000}{2} - 600 = 900$; dùng $H = 2A + 3G$.',
                expectedAnswer: '3900',
                solutionMd: '$G = 900 \\Rightarrow H = 2(600) + 3(900) = 1200 + 2700 = \\mathbf{3900}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC NHANH H',
          title: 'Biến đổi $H = 2A + 3G = N + G$ tính liên kết Hydrogen trong 3 giây',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Phải tính cả $2A$ rồi cộng $3G$ rất dễ nhân nhầm.',
          proMd: 'Vì $N = 2A + 2G$ nên $H = 2A + 3G = N + G$! Biết $N = 3000, G = 900 \\Rightarrow H = 3000 + 900 = 3900$ ngay lập tức!',
          traps: [
            'Viết nhầm chữ `T` trong mạch mRNA (RNA tuyệt đối KHÔNG có `T`, chỉ có `A, U, G, C`!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c11-l2-q1',
            questionMd: 'Loại đơn phân (nucleotide) nào chỉ có ở phân tử **RNA** mà không có ở DNA?',
            options: ['Uracil (U)', 'Thymine (T)', 'Adenine (A)', 'Guanine (G)'],
            correctIdx: 0,
            explainMd: 'DNA gồm 4 loại A, T, G, C; còn RNA gồm 4 loại A, U, G, C (có U thay cho T).',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 12 (SINH HỌC) ====================
  {
    id: 'g9-khtn-c12',
    grade: 9,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 12,
    titleKntt: 'Chương 12: Di truyền nhiễm sắc thể',
    titleCtst: 'Chủ đề 12: Nhiễm sắc thể · Nguyên phân – Giảm phân · Đột biến NST & Di truyền giới tính',
    ctstRef: 'Chủ đề 12 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c12-l1',
        lessonNumber: 1,
        titleKntt: 'Cấu trúc Nhiễm sắc thể, Nguyên phân và Giảm phân',
        titleCtst: 'Nhiễm sắc thể · Cơ chế Nguyên phân và Giảm phân',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Nhiễm sắc thể (NST)** cấu tạo từ **DNA + Protein histone**; mỗi loài có bộ NST đặc trưng về số lượng, hình dạng (VD người $2n = 46$, ruồi giấm $2n = 8$, đậu Hà Lan $2n = 14$).',
          '**Nguyên phân** (ở tế bào sinh dưỡng): $1$ tế bào mẹ ($2n$) qua $1$ lần phân bào tạo **$2$ tế bào con có bộ NST giống hệt mẹ ($2n$)**; qua $k$ lần liên tiếp tạo **$2^k$ tế bào con**.',
          '**Giảm phân** (ở tế bào sinh dục chín): $1$ tế bào mẹ ($2n$) qua $2$ lần phân bào liên tiếp tạo **$4$ tế bào con có bộ NST giảm đi một nửa ($n$)** ($1$ TB sinh tinh $\\to 4$ tinh trùng; $1$ TB sinh trứng $\\to 1$ trứng + $3$ thể cực).',
          'Sự kết hợp **Nguyên phân – Giảm phân – Thụ tinh** duy trì ổn định bộ NST $2n$ qua các thế hệ loài sinh sản hữu tính.',
        ],
        formulas: [
          { label: 'Nguyên phân $k$ lần ($a$ tế bào)', latex: '$\\text{Số TB con} = a \\cdot 2^k$', note: 'Bộ NST mỗi TB con giữ nguyên $2n$' },
          { label: 'Giảm phân tạo giao tử', latex: '$1\\text{ TB sinh tinh} \\to 4\\text{ tinh trùng } (n);\\quad 1\\text{ TB sinh trứng} \\to 1\\text{ trứng } (n)$', note: 'Thụ tinh: $n + n \\to 2n$' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c12-l1-d1',
            typeName: 'Dạng 1: Tính số tế bào con, số giao tử & Phân biệt các kì Nguyên phân – Giảm phân',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng $a\\cdot 2^k$ cho nguyên phân; nhân $4$ cho TB sinh tinh, giữ nguyên $1$ cho TB sinh trứng trong giảm phân.',
              'Nhận diện kì giữa: NST co xoắn cực đại, xếp **1 hàng** (Nguyên phân & GP II) hay **2 hàng** (GP I) trên mặt phẳng xích đạo.',
            ],
            examplePromptMd: 'Một tế bào sinh dưỡng của ruồi giấm ($2n = 8$) nguyên phân liên tiếp $4$ lần. Tính số tế bào con tạo thành và số NST trong mỗi tế bào con.',
            exampleSolutionMd: 'Số tế bào con: $2^4 = \\mathbf{16}$ tế bào. Mỗi tế bào con đều có bộ NST $2n = \\mathbf{8}$ NST.',
            practiceItems: [
              {
                id: 'g9-khtn-c12-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một tế bào sinh dưỡng ở người ($2n = 46$) nguyên phân liên tiếp $3$ lần tạo ra bao nhiêu tế bào con?',
                hintMd: 'Tính $2^3$.',
                expectedAnswer: '8',
                solutionMd: 'Số tế bào con $= 2^3 = \\mathbf{8}$ tế bào.',
              },
              {
                id: 'g9-khtn-c12-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Có $5$ tế bào sinh tinh giảm phân bình thường tạo ra bao nhiêu tinh trùng?',
                hintMd: 'Mỗi tế bào sinh tinh tạo $4$ tinh trùng.',
                expectedAnswer: '20',
                solutionMd: '$5 \\times 4 = \\mathbf{20}$ tinh trùng.',
              },
            ],
          },
          {
            id: 'g9-khtn-c12-l1-d2',
            typeName: 'Dạng 2: Vai trò sinh học của Nguyên phân, Giảm phân và Thụ tinh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gắn Nguyên phân với sinh trưởng, thay thế tế bào già/tổn thương và sinh sản vô tính.',
              'Gắn Giảm phân + Thụ tinh với tạo biến dị tổ hợp phong phú và duy trì ổn định bộ NST $2n$ của loài.',
            ],
            examplePromptMd: 'Tại sao nếu không có giảm phân mà giao tử vẫn mang bộ NST $2n$ thì loài sinh sản hữu tính không thể tồn tại ổn định?',
            exampleSolutionMd: 'Vì qua mỗi thế hệ thụ tinh, bộ NST sẽ bị nhân đôi liên tiếp ($2n \\to 4n \\to 8n \\dots$), gây rối loạn di truyền nghiêm trọng; nhờ giảm phân tạo giao tử $n$ nên khi thụ tinh $n + n$ khôi phục đúng bộ $2n$ đặc trưng của loài.',
            practiceItems: [
              {
                id: 'g9-khtn-c12-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bộ NST đơn bội ($n$) trong mỗi tế bào tinh trùng hoặc trứng bình thường của người có bao nhiêu NST?',
                hintMd: 'Người có $2n = 46 \\Rightarrow n = 46 : 2$.',
                expectedAnswer: '23',
                solutionMd: '$n = \\frac{46}{2} = \\mathbf{23}$ NST.',
              },
              {
                id: 'g9-khtn-c12-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Kĩ thuật nhân giống vô tính bằng nuôi cấy mô thực vật (nhân nhanh hàng nghìn cây lan giống hệt cây mẹ) dựa trên cơ chế phân bào nào?',
                hintMd: 'Tạo các tế bào con có bộ gene y hệt tế bào ban đầu.',
                expectedAnswer: 'nguyên phân',
                solutionMd: 'Dựa trên cơ chế **nguyên phân** (giữ nguyên bộ NST $2n$ và kiểu gene của cây mẹ).',
              },
            ],
          },
        ],
        trick: {
          tag: 'SO SÁNH 3 GIÂY',
          title: 'Nguyên phân "1 thành 2 giống hệt (2n)" — Giảm phân "1 thành 4 giảm nửa (n)"',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Nhầm lẫn số lượng trứng tạo ra từ $1$ tế bào sinh trứng bằng $4$.',
          proMd: 'Nhớ sự khác biệt tinh trùng vs trứng: $1$ TB sinh tinh $\\to$ **4 tinh trùng**, nhưng $1$ TB sinh trứng chỉ cho **1 trứng** (3 tế bào nhỏ còn lại là thể cực tiêu biến)!',
          traps: [
            'Nhầm số NST của tế bào sinh dưỡng ($2n$) với giao tử ($n$).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c12-l1-q1',
            questionMd: 'Ở kì nào của quá trình nguyên phân, các NST kép co xoắn cực đại và xếp thành một hàng trên mặt phẳng xích đạo của thoi phân bào?',
            options: ['Kì giữa', 'Kì đầu', 'Kì sau', 'Kì cuối'],
            correctIdx: 0,
            explainMd: 'Ở kì giữa nguyên phân, NST kép đóng xoắn cực đại (dễ quan sát hình thái nhất) và xếp thành 1 hàng trên mặt phẳng xích đạo.',
          },
        ],
      },
      {
        id: 'g9-khtn-c12-l2',
        lessonNumber: 2,
        titleKntt: 'Đột biến NST, Di truyền giới tính & Di truyền liên kết',
        titleCtst: 'Đột biến cấu trúc – số lượng NST · Cơ chế xác định giới tính & Liên kết gene',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Đột biến cấu trúc NST:** gồm $4$ dạng (*mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn*); thường gây hại hoặc giảm sức sống (VD mất đoạn NST 21 gây ung thư máu ác tính ở người).',
          '**Đột biến số lượng NST:** gồm **lệch bội** ($2n+1, 2n-1$ — VD **hội chứng Down có 3 NST số 21**, tổng $47$ NST) và **đa bội** ($3n, 4n$ — tạo giống cây trồng quả to, không hạt như dưa hấu $3n$, nho không hạt).',
          '**Di truyền giới tính ở người:** Nữ $44A + XX$ (tạo 1 loại trứng $22A + X$); Nam $44A + XY$ (tạo 2 loại tinh trùng $22A + X$ và $22A + Y$ tỉ lệ $1:1$) $\\Rightarrow$ **tỉ lệ sinh con trai : gái xấp xỉ $1 : 1$** (do tinh trùng của bố quyết định!).',
          '**Di truyền liên kết** (T. Morgan thí nghiệm trên ruồi giấm): các gene cùng nằm trên một NST có xu hướng di truyền cùng nhau, hạn chế biến dị tổ hợp và đảm bảo sự di truyền bền vững của từng nhóm tính trạng quý.',
        ],
        formulas: [
          { label: 'Cơ chế xác định giới tính người', latex: '$\\text{Mẹ } (XX) \\times \\text{Bố } (XY) \\to 50\\%\\; XX\\text{ (gái)} : 50\\%\\; XY\\text{ (trai)}$', note: 'Tinh trùng mang $X$ hay $Y$ quyết định giới tính con' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c12-l2-d1',
            typeName: 'Dạng 1: Phân biệt các dạng Đột biến NST & Ứng dụng thể đa bội',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra thay đổi xảy ra ở $1$ cặp NST (lệch bội: $2n \\pm 1$) hay tăng nguyên lần cả bộ NST (đa bội: $3n, 4n$).',
              'Ghi nhớ ứng dụng đa bội lẻ ($3n$) ở thực vật cho quả to, ngọt và **không hạt**.',
            ],
            examplePromptMd: 'Một loài thực vật có bộ NST $2n = 24$. Xác định số NST trong tế bào sinh dưỡng của thể ba nhiễm ($2n + 1$) và thể tam bội ($3n$).',
            exampleSolutionMd: '• Thể ba nhiễm ($2n + 1$): $24 + 1 = \\mathbf{25}$ NST.\n• Thể tam bội ($3n$): $3 \\cdot 12 = \\mathbf{36}$ NST.',
            practiceItems: [
              {
                id: 'g9-khtn-c12-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Người mắc hội chứng Down (có $3$ NST số $21$) có tổng số NST trong mỗi tế bào sinh dưỡng là bao nhiêu?',
                hintMd: 'Bình thường $2n = 46$, thừa $1$ NST là $2n + 1$.',
                expectedAnswer: '47',
                solutionMd: 'Tổng số NST $= 46 + 1 = \\mathbf{47}$ NST.',
              },
              {
                id: 'g9-khtn-c12-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Theo lí thuyết di truyền học, xác suất sinh con trai hay con gái ở mỗi lần sinh của một cặp vợ chồng bình thường là bao nhiêu %?',
                hintMd: 'Sơ đồ lai $XX \\times XY$ cho tỉ lệ $1 : 1$.',
                expectedAnswer: '50',
                solutionMd: 'Tỉ lệ $XX : XY = 1 : 1$, tức mỗi giới tính có xác suất **$\\mathbf{50}\\%$**.',
              },
            ],
          },
          {
            id: 'g9-khtn-c12-l2-d2',
            typeName: 'Dạng 2: Giải thích cơ sở khoa học Di truyền giới tính & Liên kết gene',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng cơ chế phân li cặp NST giới tính $XY$ ở nam giới để phản bác định kiến trọng nam khinh nữ.',
              'So sánh kết quả lai phân tích $1:1$ (liên kết hoàn toàn) với $1:1:1:1$ (phân li độc lập).',
            ],
            examplePromptMd: 'Dựa vào cơ chế di truyền giới tính, giải thích vì sao quan niệm phong kiến đổ lỗi cho người phụ nữ khi không sinh được con trai là hoàn toàn phản khoa học.',
            exampleSolutionMd: 'Người mẹ ($XX$) chỉ tạo duy nhất một loại trứng mang NST $X$. Người bố ($XY$) mới là người tạo ra $2$ loại tinh trùng mang $X$ và $Y$ với tỉ lệ ngang nhau; giới tính con phụ thuộc hoàn toàn vào việc trứng thụ tinh với tinh trùng $X$ hay $Y$.',
            practiceItems: [
              {
                id: 'g9-khtn-c12-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tại sao dưa hấu tam bội ($3n$) thường không có hạt và được nông dân ưa chuộng?',
                hintMd: 'Bộ NST $3n$ lẻ gây trở ngại khi giảm phân tạo giao tử.',
                solutionMd: 'Do có bộ NST lẻ ($3n$), quá trình giảm phân tạo giao tử bị rối loạn nên không tạo được hạt; cây sinh trưởng khỏe, cho quả to, ngọt và hàm lượng dinh dưỡng cao.',
              },
              {
                id: 'g9-khtn-c12-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Thí nghiệm phát hiện hiện tượng **di truyền liên kết** của nhà khoa học T. Morgan được thực hiện trên đối tượng sinh vật nào?',
                hintMd: 'Loài côn trùng nhỏ có $2n = 8$, vòng đời ngắn $10$–$14$ ngày.',
                expectedAnswer: 'ruồi giấm',
                solutionMd: 'Đối tượng thí nghiệm là **ruồi giấm** (*Drosophila melanogaster*).',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHÂN BIỆT THỂ BA VS TAM BỘI',
          title: 'Thể BA nhiễm ($2n + 1$) KHÁC HOÀN TOÀN Thể TAM bội ($3n$)!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Đọc lướt chữ "ba" và "tam" rồi tính nhầm số NST.',
          proMd: '**Thể ba nhiễm** chỉ thêm **1 chiếc** ở 1 cặp ($2n + 1$, VD Down $= 47$); còn **Thể tam bội** tăng gấp rưỡi **tất cả các cặp** ($3n$, VD $2n = 24 \\to 3n = 36$)!',
          traps: [
            'Nhầm người mắc hội chứng Turner ($XO = 45$ NST) với Down ($47$ NST).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c12-l2-q1',
            questionMd: 'Nguyên nhân trực tiếp gây ra hội chứng Down ở người là:',
            options: [
              'Đột biến lệch bội có $3$ NST ở cặp số $21$ ($2n + 1 = 47$)',
              'Đột biến mất $1$ NST giới tính ($XO$)',
              'Do chế độ dinh dưỡng thiếu vitamin của trẻ nhỏ',
              'Đột biến đa bội $3n = 69$',
            ],
            correctIdx: 0,
            explainMd: 'Hội chứng Down do rối loạn phân li ở cặp NST số 21 tạo hợp tử có 3 chiếc NST số 21 ($47$ NST).',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 13 (SINH HỌC) ====================
  {
    id: 'g9-khtn-c13',
    grade: 9,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 13,
    titleKntt: 'Chương 13: Di truyền học với con người và đời sống',
    titleCtst: 'Chủ đề 13: Di truyền học người · Bệnh tật di truyền & Công nghệ di truyền',
    ctstRef: 'Chủ đề 13 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c13-l1',
        lessonNumber: 1,
        titleKntt: 'Di truyền học người · Bệnh và Tật di truyền · Biện pháp phòng tránh',
        titleCtst: 'Nghiên cứu di truyền người, Các bệnh tật di truyền & Bảo vệ vốn gene',
        estimatedMinutes: 4,
        summaryBullets: [
          'Các bệnh di truyền phổ biến ở người: **bệnh do đột biến gene** (bạch tạng, câm điếc bẩm sinh — lặn trên NST thường; mù màu, máu khó đông — lặn trên NST giới tính $X$) và **bệnh do đột biến NST** (Down $3$ NST 21, Turner $XO$).',
          'Phương pháp nghiên cứu di truyền người không thể lai thực nghiệm như động vật mà dùng **nghiên cứu phả hệ**, nghiên cứu trẻ đồng sinh và nghiên cứu tế bào (lập bộ NST — karyotype).',
          '**Bảo vệ di truyền loài người:** cấm kết hôn cận huyết (trong phạm vi $3$ đời, làm tăng nguy cơ đồng hợp lặn $aa$ gây bệnh), bảo vệ môi trường khỏi chất phóng xạ/thuốc trừ sâu, tư vấn di truyền và sàng lọc trước sinh.',
        ],
        formulas: [
          { label: 'Mẹo đọc Phả hệ 5 giây', latex: '$\\text{Bố mẹ bình thường sinh con bị bệnh} \\Rightarrow \\text{Bệnh do allele LẶN } (a)$', note: 'Bố mẹ đều dị hợp $Aa \\times Aa \\to 25\\%\\; aa$ (bệnh)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c13-l1-d1',
            typeName: 'Dạng 1: Phân tích phả hệ đơn giản & Tính xác suất sinh con mang bệnh di truyền',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm cặp vợ chồng cùng bình thường sinh con bị bệnh $\\Rightarrow$ khẳng định bệnh do allele lặn ($a$) quy định và cả hai bố mẹ đều có kiểu gene $Aa$.',
              'Từ kiểu gene bố mẹ viết sơ đồ lai tính xác suất con mắc bệnh ($aa$) hoặc con bình thường ($AA, Aa$).',
            ],
            examplePromptMd: 'Bệnh bạch tạng do allele lặn $a$ trên NST thường quy định. Một cặp vợ chồng đều bình thường sinh con đầu lòng bị bạch tạng. Xác định kiểu gene vợ chồng và xác suất đứa con thứ hai bình thường.',
            exampleSolutionMd:
              'Vì con bị bạch tạng ($aa$) nhận $a$ từ cả bố và mẹ nên vợ chồng đều có kiểu gene **$Aa$**.\n$Aa \\times Aa \\to \\frac{1}{4}AA : \\frac{2}{4}Aa : \\frac{1}{4}aa \\Rightarrow$ xác suất con thứ hai bình thường là **$\\frac{3}{4} = 75\\%$**.',
            practiceItems: [
              {
                id: 'g9-khtn-c13-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cặp vợ chồng đều có kiểu gene $Aa$ (bình thường mang gene lặn bạch tạng $a$). Xác suất sinh con bị bệnh bạch tạng ($aa$) ở lần sinh kế tiếp là bao nhiêu %?',
                hintMd: '$Aa \\times Aa$ cho tỉ lệ $aa$ bằng $\\frac{1}{4}$.',
                expectedAnswer: '25',
                solutionMd: 'Xác suất sinh con $aa$ là $\\frac{1}{4} = \\mathbf{25}\\%$.',
              },
              {
                id: 'g9-khtn-c13-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dựa vào kiến thức di truyền học, giải thích vì sao Luật Hôn nhân và Gia đình nghiêm cấm kết hôn giữa những người có họ hàng gần trong phạm vi $3$ đời.',
                hintMd: 'Người cùng huyết thống dễ mang chung các allele lặn gây bệnh.',
                solutionMd: 'Những người có quan hệ huyết thống gần thường mang chung các allele lặn có hại giống nhau. Khi kết hôn cận huyết, xác suất gặp nhau tạo tổ hợp đồng hợp lặn ($aa$) biểu hiện thành bệnh, tật di truyền tăng vọt, làm suy thoái nòi giống.',
              },
            ],
          },
          {
            id: 'g9-khtn-c13-l1-d2',
            typeName: 'Dạng 2: Nhận diện tác nhân đột biến & Vai trò Tư vấn di truyền trước sinh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Chỉ rõ các tác nhân vật lí (tia phóng xạ, tia UV), hóa học (chất độc da cam dioxin, thuốc trừ sâu lạm dụng) và sinh học (virus) gây đột biến.',
              'Nêu ý nghĩa khám sàng lọc tiền hôn nhân, chọc ối/xét nghiệm NIPT phát hiện sớm bất thường NST.',
            ],
            examplePromptMd: 'Vì sao bác sĩ khuyến cáo phụ nữ không nên sinh con ở tuổi quá cao (sau $35$–$40$ tuổi) mà không sàng lọc trước sinh?',
            exampleSolutionMd: 'Vì khi tuổi người mẹ càng cao, quá trình giảm phân tạo trứng dễ xảy ra rối loạn không phân li cặp NST số 21, làm tăng đáng kể tỉ lệ thai nhi mắc hội chứng Down.',
            practiceItems: [
              {
                id: 'g9-khtn-c13-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phương pháp nghiên cứu theo dõi sự di truyền một tính trạng qua nhiều thế hệ trong cùng một dòng họ gọi là phương pháp gì?',
                hintMd: 'Gắn với sơ đồ cây gia phả.',
                expectedAnswer: 'nghiên cứu phả hệ',
                solutionMd: 'Phương pháp **nghiên cứu phả hệ**.',
              },
              {
                id: 'g9-khtn-c13-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Hai trẻ đồng sinh cùng trứng (tách ra từ $1$ hợp tử ban đầu) có nhất thiết luôn cùng giới tính với nhau không? Vì sao?',
                hintMd: 'Cả hai đều có chung $1$ bộ NST và $1$ kiểu gene ban đầu.',
                expectedAnswer: 'Có',
                solutionMd: '**Có**, vì trẻ đồng sinh cùng trứng được tạo ra từ cùng $1$ hợp tử nguyên phân tách đôi nên có kiểu gene và cặp NST giới tính ($XX$ hoặc $XY$) giống hệt nhau.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY TẮC PHẢ HỆ',
          title: '"Bố mẹ bình thường sinh con bệnh → Lặn" — "Bố mẹ bệnh sinh con bình thường → Trội"',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Thử từng trường hợp $AA, Aa, aa$ mất thời gian.',
          proMd: 'Liếc ngay sơ đồ phả hệ tìm cặp bố mẹ giống nhau sinh con khác kiểu hình: **Trắng × Trắng → Đen** chắc chắn bệnh **lặn**; **Đen × Đen → Trắng** chắc chắn bệnh **trội**!',
          traps: [
            'Nhầm trẻ đồng sinh khác trứng ($2$ trứng thụ tinh bởi $2$ tinh trùng) có kiểu gene giống hệt nhau.',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c13-l1-q1',
            questionMd: 'Bệnh di truyền nào sau đây ở người do **đột biến gene** (không phải đột biến NST)?',
            options: ['Bệnh bạch tạng và bệnh máu khó đông', 'Hội chứng Down', 'Hội chứng Turner', 'Hội chứng Klinefelter'],
            correctIdx: 0,
            explainMd: 'Bạch tạng và máu khó đông do đột biến gene lặn; còn Down, Turner, Klinefelter do đột biến số lượng NST.',
          },
        ],
      },
      {
        id: 'g9-khtn-c13-l2',
        lessonNumber: 2,
        titleKntt: 'Ứng dụng Công nghệ di truyền & Công nghệ gene trong đời sống',
        titleCtst: 'Công nghệ gene, Sinh vật biến đổi gene (GMO) & Đạo đức sinh học',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Công nghệ gene** là quy trình chuyển một đoạn DNA (gene quý) từ tế bào loài cho sang tế bào loài nhận thông qua **thể truyền (plasmid / virus)** tạo ra **DNA tái tổ hợp** và **sinh vật biến đổi gene (GMO)**.',
          '**Ứng dụng y học đột phá:** chuyển gene tổng hợp **Insulin người** vào vi khuẩn *E. coli* để sản xuất thuốc chữa tiểu đường giá rẻ, sản lượng cực lớn; sản xuất vaccine tái tổ hợp, liệu pháp gene chữa bệnh di truyền.',
          '**Ứng dụng nông nghiệp & pháp y:** tạo giống lúa vàng giàu tiền vitamin A (*Golden Rice*), ngô/bông kháng sâu bệnh; ứng dụng **dấu vân tay DNA** trong xác định huyết thống và điều tra hình sự.',
        ],
        formulas: [
          { label: 'Quy trình Công nghệ gene 3 bước', latex: '$\\text{Tách gene quý & Thể truyền} \\to \\text{Tạo DNA tái tổ hợp} \\to \\text{Đưa vào TB nhận & Phân lập dòng}$', note: 'Dùng enzyme cắt giới hạn (restrictase) và enzyme nối (ligase)' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c13-l2-d1',
            typeName: 'Dạng 1: Trình bày quy trình Công nghệ gene & Thành tựu y học – nông nghiệp',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nêu đúng $3$ bước cốt lõi tạo DNA tái tổ hợp và chuyển vào tế bào nhận.',
              'Gắn từng thành tựu (Insulin từ *E. coli*, lúa giàu vitamin A, dấu vân tay DNA) với cơ sở khoa học tương ứng.',
            ],
            examplePromptMd: 'Vì sao các nhà khoa học lại chọn vi khuẩn *E. coli* làm tế bào nhận gene tổng hợp Insulin người?',
            exampleSolutionMd: 'Vì vi khuẩn *E. coli* có tốc độ sinh sản cực nhanh (cứ $20$ phút phân đôi $1$ lần), dễ nuôi cấy trong nồi lên men công nghiệp và hệ gene đơn giản, giúp sản xuất lượng lớn hormone Insulin người với chi phí thấp.',
            practiceItems: [
              {
                id: 'g9-khtn-c13-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cấu trúc DNA vòng nhỏ nằm trong tế bào chất vi khuẩn thường dùng làm thể truyền trong công nghệ gene gọi là gì?',
                hintMd: 'Thuật ngữ tiếng Anh gồm 7 chữ cái bắt đầu bằng `p`.',
                expectedAnswer: 'plasmid',
                solutionMd: 'Gọi là **plasmid**.',
              },
              {
                id: 'g9-khtn-c13-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Xét nghiệm ADN xác định huyết thống cha – con dựa trên đặc điểm nào của phân tử DNA?',
                hintMd: 'Mỗi cá thể có trình tự DNA đặc thù riêng và con nhận một nửa từ bố, một nửa từ mẹ.',
                solutionMd: 'Mỗi người có trình tự nucleotide trên DNA **đặc trưng duy nhất** (trừ đồng sinh cùng trứng), và người con thừa hưởng $50\\%$ DNA từ bố và $50\\%$ DNA từ mẹ.',
              },
            ],
          },
          {
            id: 'g9-khtn-c13-l2-d2',
            typeName: 'Dạng 2: Đánh giá hai mặt của Sinh vật biến đổi gene (GMO) & Đạo đức sinh học',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân tích lợi ích (tăng năng suất, giảm thuốc trừ sâu, nâng giá trị dinh dưỡng, chống hạn mặn).',
              'Nêu nguy cơ cần kiểm soát (nguy cơ dị ứng, giảm đa dạng sinh học, vấn đề đạo đức nhân bản người).',
            ],
            examplePromptMd: 'Nêu $1$ lợi ích nổi bật và $1$ lưu ý an toàn khi phát triển cây trồng biến đổi gene (như ngô kháng sâu Bt).',
            exampleSolutionMd: '• **Lợi ích:** Giảm mạnh lượng thuốc trừ sâu hóa học phun ra môi trường, tăng năng suất nông sản.\n• **Lưu ý an toàn:** Cần kiểm nghiệm chặt chẽ tác động lâu dài lên hệ sinh thái côn trùng có ích và sức khỏe người tiêu dùng, ghi nhãn minh bạch.',
            practiceItems: [
              {
                id: 'g9-khtn-c13-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Giống lúa vàng (*Golden Rice*) được tạo ra bằng công nghệ gene nhằm bổ sung vi chất dinh dưỡng nào giúp phòng bệnh khô mắt ở trẻ em?',
                hintMd: 'Tiền chất của vitamin tốt cho thị lực ($\\beta$-carotene).',
                expectedAnswer: 'vitamin A',
                solutionMd: 'Bổ sung $\\beta$-carotene (tiền chất **vitamin A**).',
              },
              {
                id: 'g9-khtn-c13-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao công nghệ chỉnh sửa/nhân bản gene được ứng dụng chữa bệnh nhưng luật pháp quốc tế **nghiêm cấm nhân bản vô tính con người**?',
                hintMd: 'Xét quyền nhân thân, phẩm giá con người và rủi ro di truyền/xã hội.',
                solutionMd: 'Vì nhân bản vô tính người vi phạm nghiêm trọng đạo đức sinh học, nhân phẩm và quyền cá thể độc lập của con người, đồng thời tiềm ẩn tỉ lệ dị tật, lão hóa sớm và đảo lộn cấu trúc gia đình – xã hội.',
              },
            ],
          },
        ],
        trick: {
          tag: 'NHỚ CẶP ENZYME',
          title: 'Cắt bằng Restrictase — Nối bằng Ligase — Chở bằng Plasmid',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lẫn lộn tên các bước và vai trò của thể truyền.',
          proMd: 'Hình dung công nghệ gene như **cắt – dán văn bản**: *Restrictase* = cái kéo cắt đúng đoạn gene, *Ligase* = keo dán gắn vào *Plasmid* (chiếc xe chở vào vi khuẩn)!',
          traps: [
            'Nhầm công nghệ gene (chuyển gene giữa các loài khác nhau) với lai hữu tính truyền thống (chỉ lai được trong cùng loài).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c13-l2-q1',
            questionMd: 'Thành tựu nào sau đây là ứng dụng của **công nghệ gene**?',
            options: [
              'Tạo chủng vi khuẩn *E. coli* sản xuất hormone Insulin người',
              'Giâm cành hoa hồng nhân giống',
              'Lai giữa lừa và ngựa tạo ra con la',
              'Nhân giống cây chuối bằng nuôi cấy mô',
            ],
            correctIdx: 0,
            explainMd: 'Chuyển gene tổng hợp Insulin người vào vi khuẩn *E. coli* là thành tựu kinh điển của công nghệ gene.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 14 (SINH HỌC) ====================
  {
    id: 'g9-khtn-c14',
    grade: 9,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 14,
    titleKntt: 'Chương 14: Tiến hóa',
    titleCtst: 'Chủ đề 14: Tiến hóa (Chọn lọc nhân tạo – Chọn lọc tự nhiên · Cơ chế & Phát sinh sự sống)',
    ctstRef: 'Chủ đề 14 · CTST KHTN 9',
    lessons: [
      {
        id: 'g9-khtn-c14-l1',
        lessonNumber: 1,
        titleKntt: 'Chọn lọc nhân tạo & Chọn lọc tự nhiên — Học thuyết tiến hóa Darwin',
        titleCtst: 'Khái niệm tiến hóa, Chọn lọc nhân tạo & Chọn lọc tự nhiên',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Chọn lọc nhân tạo (CLNT):** do **con người** tiến hành, giữ lại các biến dị đáp ứng **nhu cầu kinh tế/thẩm mĩ của con người** (VD từ một loài cải dại ban đầu tạo ra bắp cải, súp lơ, su hào; các giống chó cảnh, gà siêu trứng).',
          '**Chọn lọc tự nhiên (CLTN):** do **môi trường tự nhiên** sàng lọc thông qua đấu tranh sinh tồn — giữ lại các cá thể mang biến dị **thích nghi với môi trường**, đào thải cá thể kém thích nghi (VD bướm sâu đo bạch dương màu tối tăng vọt ở vùng công nghiệp nhiều khói bụi).',
          'Theo **Charles Darwin**, CLTN tác động qua **biến dị cá thể** và **di truyền** là động lực chính hình thành các đặc điểm thích nghi và loài mới theo con đường phân li tính trạng.',
        ],
        formulas: [
          { label: 'Cơ chế Chọn lọc tự nhiên (Darwin)', latex: '$\\text{Biến dị cá thể} \\xrightarrow{\\text{Đấu tranh sinh tồn & CLTN}} \\text{Sống sót, sinh sản mạnh} \\to \\text{Quần thể thích nghi}$', note: 'CLTN không tạo ra biến dị mới mà chỉ **sàng lọc** các biến dị sẵn có!' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c14-l1-d1',
            typeName: 'Dạng 1: Phân biệt Chọn lọc nhân tạo và Chọn lọc tự nhiên',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh $3$ tiêu chí: **Tác nhân tiến hành** (con người vs môi trường), **Động lực** (nhu cầu con người vs đấu tranh sinh tồn), **Kết quả** (giống vật nuôi/cây trồng đa dạng vs loài thích nghi tự nhiên).',
              'Chỉ rõ điểm giống nhau: cả hai đều dựa trên nguồn nguyên liệu là biến dị di truyền.',
            ],
            examplePromptMd: 'Sự hình thành các giống bắp cải, su hào, súp lơ từ một loài cải dại ban đầu là kết quả của chọn lọc nhân tạo hay chọn lọc tự nhiên? Giải thích ngắn.',
            exampleSolutionMd: 'Là kết quả của **chọn lọc nhân tạo**, vì con người đã chủ động chọn giữ và nhân giống những biến dị phù hợp với nhu cầu sử dụng làm thực phẩm (lá cuộn, thân phình, cụm hoa lớn).',
            practiceItems: [
              {
                id: 'g9-khtn-c14-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong học thuyết Darwin, nhân tố trực tiếp quyết định **chiều hướng tiến hóa** hình thành các đặc điểm thích nghi trong tự nhiên là gì?',
                hintMd: 'Gồm $4$ chữ, viết tắt CLTN.',
                expectedAnswer: 'chọn lọc tự nhiên',
                solutionMd: '**Chọn lọc tự nhiên** (CLTN).',
              },
              {
                id: 'g9-khtn-c14-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Giải thích theo học thuyết Darwin hiện tượng **vi khuẩn kháng kháng sinh** ngày càng phổ biến khi con người lạm dụng thuốc kháng sinh.',
                hintMd: 'Trong quần thể vi khuẩn đã có sẵn vài cá thể mang đột biến kháng thuốc; kháng sinh đóng vai trò như tác nhân chọn lọc.',
                solutionMd: 'Trong quần thể vi khuẩn ban đầu đã xuất hiện ngẫu nhiên một số ít vi khuẩn mang đột biến kháng thuốc. Khi dùng kháng sinh bừa bãi (đặc biệt uống không đủ liều), các vi khuẩn bình thường bị tiêu diệt, còn nhóm vi khuẩn kháng thuốc sống sót và nhân lên nhanh chóng tạo thành chủng kháng kháng sinh.',
              },
            ],
          },
          {
            id: 'g9-khtn-c14-l1-d2',
            typeName: 'Dạng 2: Giải thích sự hình thành đặc điểm thích nghi (Hươu cao cổ, Bướm sâu đo)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tuyệt đối tránh lối giải thích sai của Lamarck ("vươn cổ nhiều nên cổ tự dài ra" hoặc "thuốc diệt cỏ làm cỏ tự nghĩ cách kháng thuốc").',
              'Giải thích chuẩn Darwin: quần thể vốn có sẵn đa dạng biến dị (cổ ngắn, cổ dài) $\\to$ cá thể thích nghi (cổ dài) lấy được thức ăn, sống sót và truyền lại gene cho đời sau.',
            ],
            examplePromptMd: 'Vì sao ở vùng công nghiệp Anh thế kỉ XIX phủ đầy bụi than đen, tỉ lệ bướm sâu đo màu đen tăng lên chiếm ưu thế so với bướm màu trắng?',
            exampleSolutionMd: 'Trên thân cây bạch dương bị khói than nhuộm đen, bướm màu trắng dễ bị chim ăn sâu phát hiện và ăn thịt; còn bướm màu đen được ngụy trang tốt hơn nên sống sót nhiều, sinh sản mạnh và dần chiếm ưu thế trong quần thể.',
            practiceItems: [
              {
                id: 'g9-khtn-c14-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một đặc điểm thích nghi (như bộ cánh màu đen của bướm sâu đo) có luôn có lợi trong **mọi môi trường** không? Vì sao?',
                hintMd: 'Nếu môi trường trở lại trong sạch (thân cây sáng màu), điều gì sẽ xảy ra?',
                expectedAnswer: 'Không',
                solutionMd: '**Không**, mỗi đặc điểm thích nghi chỉ hợp lí tương đối trong một môi trường xác định; khi môi trường thay đổi (không khí sạch lại, vỏ cây trắng trở lại), bướm đen lại dễ bị chim săn mồi phát hiện và giảm số lượng.',
              },
              {
                id: 'g9-khtn-c14-l1-d2-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cơ sở chung để cả chọn lọc tự nhiên và chọn lọc nhân tạo đều có thể phát huy tác dụng là hai đặc tính nào của sinh vật (*Biến dị & Di truyền* hay *Hô hấp & Quang hợp*)?',
                hintMd: 'Cần có sự sai khác giữa các cá thể và khả năng truyền lại cho đời sau.',
                expectedAnswer: 'Biến dị & Di truyền',
                solutionMd: 'Đó là tính **Biến dị và Di truyền**.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY KINH ĐIỂN DARWIN',
          title: 'Môi trường KHÔNG "tạo ra" đột biến có lợi — môi trường chỉ SÀNG LỌC đột biến đã có sẵn!',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Chọn nhầm đáp án "thuốc kháng sinh kích thích vi khuẩn tạo ra gene kháng thuốc".',
          proMd: 'Đột biến xảy ra **ngẫu nhiên từ trước**; thuốc kháng sinh hay chim ăn sâu chỉ đóng vai trò **bộ lọc** giữ lại cá thể sống sót!',
          traps: [
            'Nhầm tư tưởng Darwin (chọn lọc biến dị ngẫu nhiên) với quan niệm sai "tập luyện lâu dài làm biến đổi di truyền".',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c14-l1-q1',
            questionMd: 'Kết quả trực tiếp của quá trình **chọn lọc nhân tạo** là:',
            options: [
              'Tạo ra các giống vật nuôi, cây trồng đa dạng đáp ứng nhu cầu con người',
              'Hình thành các loài động vật hoang dã thích nghi với rừng rậm',
              'Làm biến mất toàn bộ đột biến trong tự nhiên',
              'Tạo ra các lục địa mới trên Trái Đất',
            ],
            correctIdx: 0,
            explainMd: 'Chọn lọc nhân tạo do con người thực hiện nhằm tạo ra các giống vật nuôi, cây trồng phục vụ mục đích kinh tế hoặc thẩm mĩ.',
          },
        ],
      },
      {
        id: 'g9-khtn-c14-l2',
        lessonNumber: 2,
        titleKntt: 'Cơ chế tiến hóa hiện đại & Sự phát sinh, phát triển sự sống trên Trái Đất',
        titleCtst: 'Tiến hóa nhỏ – Tiến hóa lớn & Lịch sử phát triển sinh giới trên Trái Đất',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Thuyết tiến hóa tổng hợp hiện đại** bổ sung di truyền học cho Darwin: **đột biến** (tạo allele mới — nguyên liệu sơ cấp) + **giao phối** (tạo biến dị tổ hợp — nguyên liệu thứ cấp) + **chọn lọc tự nhiên** (định hướng) + **cách li** (cách li địa lí/sinh sản hình thành loài mới).',
          '**Nguồn gốc sự sống trên Trái Đất** trải qua $3$ giai đoạn lớn: **(1) Tiến hóa hóa học** (các chất vô cơ $\\ce{CH4, NH3, H2, H2O}$ dưới tia lửa điện/UV tạo chất hữu cơ đơn giản như amino acid → đại phân tử sinh học) → **(2) Tiến hóa tiền sinh học** (hình thành tế bào sơ khai đầu tiên trong đại dương cổ) → **(3) Tiến hóa sinh học** (từ sinh vật nhân sơ đơn bào → nhân thực → đa bào lên cạn → động vật có xương sống → loài người *Homo sapiens*).',
        ],
        formulas: [
          { label: '3 chặng hình thành sự sống', latex: '$\\text{Tiến hóa hóa học} \\to \\text{Tiến hóa tiền sinh học (TB sơ khai)} \\to \\text{Tiến hóa sinh học}$', note: 'Sự sống đầu tiên xuất hiện ở **môi trường nước (đại dương nguyên thủy)**' },
        ],
        problemTypes: [
          {
            id: 'g9-khtn-c14-l2-d1',
            typeName: 'Dạng 1: Các nhân tố tiến hóa hiện đại & Quá trình hình thành loài mới',
            level: 'THONG_HIEU',
            methodSteps: [
              'Phân biệt rõ vai trò từng nhân tố: Đột biến (tạo nguyên liệu sơ cấp), CLTN (quy định chiều hướng tiến hóa), Cách li sinh sản (dấu hiệu hoàn tất hình thành loài mới).',
              'Nhớ đơn vị tiến hóa cơ sở là **quần thể** (không phải cá thể riêng lẻ!).',
            ],
            examplePromptMd: 'Trong thuyết tiến hóa hiện đại, vai trò của **đột biến** và **chọn lọc tự nhiên** khác nhau như thế nào?',
            exampleSolutionMd: '• **Đột biến:** phát sinh vô hướng, cung cấp **nguồn nguyên liệu sơ cấp** (tạo ra các allele mới).\n• **Chọn lọc tự nhiên:** tác động có định hướng, sàng lọc giữ lại kiểu hình thích nghi và **quy định chiều hướng tiến hóa**.',
            practiceItems: [
              {
                id: 'g9-khtn-c14-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Theo thuyết tiến hóa hiện đại, nguồn nguyên liệu **sơ cấp** chủ yếu cho quá trình tiến hóa là gì?',
                hintMd: 'Nhân tố duy nhất tạo ra allele mới trong quần thể.',
                expectedAnswer: 'đột biến',
                solutionMd: 'Nguồn nguyên liệu sơ cấp là **đột biến** (chủ yếu là đột biến gene).',
              },
              {
                id: 'g9-khtn-c14-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Sự sống đầu tiên trên Trái Đất xuất hiện ở môi trường nào (*đại dương nguyên thủy* hay *đất liền khô cằn*)?',
                hintMd: 'Nước vừa là dung môi hòa tan chất hữu cơ vừa che chắn tia UV mạnh.',
                expectedAnswer: 'đại dương nguyên thủy',
                solutionMd: 'Sự sống đầu tiên hình thành trong **đại dương nguyên thủy** (môi trường nước).',
              },
            ],
          },
          {
            id: 'g9-khtn-c14-l2-d2',
            typeName: 'Dạng 2: Lịch sử phát triển sinh giới & Các giai đoạn phát sinh sự sống',
            level: 'VAN_DUNG',
            methodSteps: [
              'Sắp xếp đúng trình tự tiến hóa các lớp động vật có xương sống: **Cá → Lưỡng cư → Bò sát (thời đại Khủng long) → Chim & Thú → Loài người**.',
              'Nêu ý nghĩa thí nghiệm Miller – Urey (1953) chứng minh thực nghiệm giai đoạn tiến hóa hóa học.',
            ],
            examplePromptMd: 'Sắp xếp $4$ nhóm sinh vật sau theo đúng thứ tự xuất hiện từ sớm đến muộn trong lịch sử Trái Đất: *Bò sát, Vi khuẩn nhân sơ, Loài người, Cá cổ*.',
            exampleSolutionMd: 'Thứ tự xuất hiện: **Vi khuẩn nhân sơ → Cá cổ → Bò sát → Loài người**.',
            practiceItems: [
              {
                id: 'g9-khtn-c14-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thí nghiệm phóng tia lửa điện qua hỗn hợp khí $\\ce{CH4, NH3, H2, H2O}$ của Miller – Urey (1953) đã chứng minh giai đoạn nào của quá trình phát sinh sự sống?',
                hintMd: 'Tổng hợp các phân tử hữu cơ nhỏ (amino acid) từ chất vô cơ.',
                expectedAnswer: 'tiến hóa hóa học',
                solutionMd: 'Chứng minh thực nghiệm cho giai đoạn **tiến hóa hóa học** (chất vô cơ có thể tổng hợp thành hợp chất hữu cơ đơn giản trong điều kiện khí quyển Trái Đất sơ khai).',
              },
              {
                id: 'g9-khtn-c14-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao trong khí quyển Trái Đất hiện nay (giàu khí Oxygen $\\ce{O2}$ và tầng ozone) không còn tự phát sinh sự sống mới từ chất vô cơ ngoài tự nhiên như thuở sơ khai?',
                hintMd: 'Oxygen oxi hóa phân hủy chất hữu cơ và vi sinh vật hiện đại sẽ tiêu thụ ngay chất hữu cơ mới tạo thành.',
                solutionMd: 'Vì khí quyển hiện nay giàu Oxygen (oxi hóa mạnh) và trên Trái Đất đã có vô số vi sinh vật phân giải ngay các hợp chất hữu cơ đơn giản vừa hình thành, đồng thời thiếu nguồn năng lượng bức xạ trực tiếp như Trái Đất nguyên thủy.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHUỖI TIẾN HÓA',
          title: 'Thuộc thứ tự 5 bước sinh giới: Nhân sơ → Nhân thực → Lên cạn → Bò sát → Chim/Thú/Người',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Lẫn lộn thứ tự phát sinh thực vật/động vật trong các đại địa chất.',
          proMd: 'Sự sống đi từ **dưới nước → lên cạn**, từ **đơn giản (nhân sơ) → phức tạp (đa bào, có xương sống)**; loài người xuất hiện muộn nhất ở kỷ Đệ Tứ!',
          traps: [
            'Nhầm lẫn loài người tiến hóa trực tiếp từ tinh tinh hiện đại (đúng là người và vượn người ngày nay có **tổ tiên chung**!).',
          ],
        },
        quickChecks: [
          {
            id: 'g9-khtn-c14-l2-q1',
            questionMd: 'Thứ tự đúng của $3$ giai đoạn trong quá trình phát sinh sự sống trên Trái Đất là:',
            options: [
              'Tiến hóa hóa học → Tiến hóa tiền sinh học → Tiến hóa sinh học',
              'Tiến hóa sinh học → Tiến hóa hóa học → Tiến hóa tiền sinh học',
              'Tiến hóa tiền sinh học → Tiến hóa hóa học → Tiến hóa sinh học',
              'Tiến hóa hóa học → Tiến hóa sinh học → Tiến hóa tiền sinh học',
            ],
            correctIdx: 0,
            explainMd: 'Bắt đầu từ tổng hợp chất hữu cơ (tiến hóa hóa học) → hình thành tế bào sơ khai (tiến hóa tiền sinh học) → phát triển đa dạng sinh giới (tiến hóa sinh học).',
          },
        ],
      },
    ],
  },
]
