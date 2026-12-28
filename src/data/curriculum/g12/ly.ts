import type { CurriculumChapter } from '@/types/curriculum'

export const G12_LY_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g12-ly-c1',
    grade: 12,
    semester: 1,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 1,
    titleKntt: 'Vật lí nhiệt',
    titleCtst: 'Vật lí nhiệt',
    ctstRef: 'Chương 1 · CTST Vật lí 12',
    lessons: [
      {
        id: 'g12-ly-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Định luật I Nhiệt động lực học & Thang nhiệt độ Kelvin',
        titleCtst: 'Nội năng, Định luật I nhiệt động lực học & Thang nhiệt độ',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Nội năng $U$:** Tổng động năng chuyển động nhiệt và thế năng tương tác của các phân tử cấu tạo nên vật, phụ thuộc vào nhiệt độ $T$ và thể tích $V$.',
          '**Định luật I Nhiệt động lực học:** $\\Delta U = A + Q$ với quy ước dấu: **Nhận vào ($+$), Truyền/Thực hiện ra ($-$)**.',
          '**Thang Kelvin (nhiệt độ tuyệt đối):** $T(\\text{K}) = t(^\\circ\\text{C}) + 273$ (và $\\Delta T = \\Delta t$ — độ chênh lệch nhiệt độ ở hai thang bằng nhau!).',
        ],
        formulas: [
          {
            label: 'Định luật I Nhiệt động lực học',
            latex: '$\\Delta U = A + Q$',
            note: '$Q > 0$: nhận nhiệt; $Q < 0$: tỏa nhiệt; $A > 0$: nhận công; $A < 0$: thực hiện công',
          },
          {
            label: 'Đổi thang Kelvin ↔ Celsius',
            latex: '$T(\\text{K}) = t(^\\circ\\text{C}) + 273;\\qquad \\Delta T(\\text{K}) = \\Delta t(^\\circ\\text{C})$',
            note: 'Hiệu suất động cơ nhiệt: $H = \\frac{|A\'|}{Q_1} = \\frac{Q_1 - Q_2}{Q_1}$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c1-l1-d1',
            typeName: 'Dạng 1: Áp dụng quy ước dấu Định luật I Nhiệt động lực học $\\Delta U = A + Q$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định dấu của $Q$ (nhận $+$, tỏa $-$) và $A$ (nén/nhận công $+$, giãn nở/sinh công $-$).',
              'Cộng đại số $\\Delta U = A + Q$ (chú ý đổi cùng đơn vị Jun).',
            ],
            examplePromptMd: 'Người ta truyền cho khối khí trong xi-lanh nhiệt lượng $150\\text{ J}$. Khí nở ra đẩy piston thực hiện công $90\\text{ J}$. Tính độ biến thiên nội năng của khối khí.',
            exampleSolutionMd:
              'Khí nhận nhiệt $\\Rightarrow Q = +150\\text{ J}$. Khí thực hiện công $\\Rightarrow A = -90\\text{ J}$.\n$\\Delta U = A + Q = -90 + 150 = \\mathbf{+60\\text{ J}}$ (nội năng tăng $60\\text{ J}$).',
            practiceItems: [
              {
                id: 'g12-ly-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một khối khí bị nén nên nhận công $200\\text{ J}$ và tỏa nhiệt lượng $80\\text{ J}$ ra môi trường. Độ biến thiên nội năng $\\Delta U$ bằng bao nhiêu Jun?',
                hintMd: 'Nhận công $A = +200\\text{ J}$, tỏa nhiệt $Q = -80\\text{ J}$.',
                expectedAnswer: '120',
                solutionMd: '$\\Delta U = 200 + (-80) = \\mathbf{120\\text{ J}}$.',
              },
              {
                id: 'g12-ly-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khối khí trong xi-lanh nhận nhiệt lượng $500\\text{ J}$ và giãn nở đẳng áp ở áp suất $10^5\\text{ Pa}$ làm thể tích tăng thêm $2\\text{ lít}$. Tính độ biến thiên nội năng $\\Delta U$ (J).',
                hintMd: 'Đổi $\\Delta V = 2\\text{ L} = 2\\cdot 10^{-3}\\text{ m}^3$. Khí giãn nở nên $A = -p\\Delta V = -200\\text{ J}$.',
                expectedAnswer: '300',
                solutionMd: '$A = -10^5 \\cdot 2\\cdot 10^{-3} = -200\\text{ J} \\Rightarrow \\Delta U = 500 - 200 = \\mathbf{300\\text{ J}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c1-l1-d2',
            typeName: 'Dạng 2: Đổi thang nhiệt độ & Hiệu chỉnh nhiệt kế thực tế',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng $T = t + 273$ cho thang Kelvin và $t(^\\circ\\text{F}) = 1{,}8\\,t(^\\circ\\text{C}) + 32$ cho thang Fahrenheit.',
              'Với nhiệt kế bị lệch vạch chia tuyến tính: lập tỉ lệ đoạn chia $\\frac{t - t_0}{t_{100} - t_0} = \\frac{x - x_0}{x_{100} - x_0}$.',
            ],
            examplePromptMd: 'Nhiệt độ phòng là $27^\\circ\\text{C}$ tương ứng bao nhiêu Kelvin và bao nhiêu độ Fahrenheit?',
            exampleSolutionMd:
              '$T = 27 + 273 = \\mathbf{300\\text{ K}}$; $t_F = 1{,}8 \\cdot 27 + 32 = \\mathbf{80{,}6^\\circ\\text{F}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c1-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một vật nóng lên từ $20^\\circ\\text{C}$ đến $70^\\circ\\text{C}$. Độ tăng nhiệt độ của vật trong thang Kelvin là bao nhiêu K?',
                hintMd: 'Độ biến thiên $\\Delta T = \\Delta t = 70 - 20$ (KHÔNG cộng $273$!).',
                expectedAnswer: '50',
                solutionMd: '$\\Delta T = 70 - 20 = \\mathbf{50\\text{ K}}$.',
              },
              {
                id: 'g12-ly-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một nhiệt kế thủy ngân chia sai vạch chỉ $2^\\circ$ ở nước đá đang tan ($0^\\circ\\text{C}$) và chỉ $98^\\circ$ ở nước đang sôi ($100^\\circ\\text{C}$). Khi nhiệt kế này chỉ $50^\\circ$ thì nhiệt độ thực bằng bao nhiêu $^\\circ\\text{C}$?',
                hintMd: 'Lập tỉ lệ tuyến tính: $\\frac{t - 0}{100 - 0} = \\frac{50 - 2}{98 - 2} = \\frac{48}{96}$.',
                expectedAnswer: '50',
                solutionMd: '$t = 100 \\cdot \\frac{48}{96} = \\mathbf{50^\\circ\\text{C}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c1-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Hiệu suất động cơ nhiệt & Quá trình cơ – nhiệt kết hợp',
            level: 'NANG_CAO',
            methodSteps: [
              'Tính công cơ học/nhiệt tỏa ra do ma sát $Q_{\\text{ms}} = \\Delta W_c$ (độ giảm cơ năng).',
              'Tính hiệu suất $H = \\frac{A\'}{Q_1} \\cdot 100\\%$ hoặc tìm độ tăng nhiệt độ $\\Delta t = \\frac{Q}{mc}$.',
            ],
            examplePromptMd: 'Một động cơ nhiệt nhận nhiệt lượng $Q_1 = 800\\text{ kJ}$ từ nguồn nóng và nhả $Q_2 = 520\\text{ kJ}$ cho nguồn lạnh trong mỗi chu trình. Tính hiệu suất của động cơ.',
            exampleSolutionMd:
              '$H = \\frac{800 - 520}{800} = \\frac{280}{800} = 0{,}35 = \\mathbf{35\\%}$.',
            practiceItems: [
              {
                id: 'g12-ly-c1-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một quả cầu chì khối lượng $m$ rơi tự do từ độ cao $h = 26\\text{ m}$ xuống sàn không nảy lên. Giả sử $100\\%$ cơ năng chuyển thành nội năng của chì ($c = 130\\text{ J/kg.K}$, $g = 10\\text{ m/s}^2$). Nhiệt độ quả cầu tăng thêm bao nhiêu độ C?',
                hintMd: 'Dùng $mgh = mc\\Delta t \\Rightarrow \\Delta t = \\frac{gh}{c}$ (triệt tiêu $m$!).',
                expectedAnswer: '2',
                solutionMd: '$\\Delta t = \\frac{10 \\cdot 26}{130} = \\mathbf{2^\\circ\\text{C}}$.',
              },
              {
                id: 'g12-ly-c1-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một ô tô chạy đều sinh công suất có ích $20\\text{ kW}$ với hiệu suất động cơ $25\\%$. Trong $1$ phút, động cơ tỏa ra môi trường (nguồn lạnh) bao nhiêu MJ nhiệt lượng?',
                hintMd: 'Công có ích $A\' = P\\cdot t = 20\\,000 \\cdot 60 = 1{,}2\\text{ MJ}$. Tổng nhiệt nhận $Q_1 = A\'/0{,}25 = 4{,}8\\text{ MJ}$; tỏa $Q_2 = Q_1 - A\'$.',
                expectedAnswer: '3.6',
                solutionMd: '$A\' = 1{,}2\\text{ MJ} \\Rightarrow Q_1 = 4{,}8\\text{ MJ} \\Rightarrow Q_2 = 4{,}8 - 1{,}2 = \\mathbf{3{,}6\\text{ MJ}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'QUY ƯỚC TÚI TIỀN',
          title: 'Nhớ dấu Định luật I $\\Delta U = A + Q$ không bao giờ nhầm',
          standardTime: '1 phút 30 giây',
          proTime: '15 giây',
          standardMd: 'Cố học thuộc 4 câu chữ rời rạc dễ nhầm công khí thực hiện với công ngoại lực tác dụng.',
          proMd: 'Coi nội năng $U$ là **túi tiền của khối khí**: nhận vào túi (nhận nhiệt, bị nén nhận công) $\\to$ **dấu $+$**; móc túi chi ra (tỏa nhiệt, khí tự đẩy piston sinh công) $\\to$ **dấu $-$**!',
          traps: [
            'Bẫy CHẾT NGƯỜI: Tính $\\Delta T$ lại đem cộng thêm $273$! Nhớ $T = t + 273$ nhưng $\\Delta T = \\Delta t$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c1-l1-qc1',
            questionMd: 'Trong quá trình khí giãn nở đẳng nhiệt, nội năng khí lí tưởng không đổi ($\\Delta U = 0$). Điều này có nghĩa là:',
            options: [
              'Khí nhận nhiệt bao nhiêu thì sinh công bấy nhiêu ($Q = -A > 0$)',
              'Khí không trao đổi nhiệt và không sinh công',
              'Khí vừa tỏa nhiệt vừa sinh công',
              'Khí nhận công và tỏa nhiệt ít hơn công nhận vào',
            ],
            correctIdx: 0,
            explainMd: '$\\Delta U = A + Q = 0 \\Rightarrow Q = -A$. Khí giãn nở nên $A < 0 \\Rightarrow Q > 0$ (nhận nhiệt để sinh công).',
          },
        ],
      },
      {
        id: 'g12-ly-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Nhiệt dung riêng · Nhiệt nóng chảy riêng · Nhiệt hóa hơi riêng',
        titleCtst: 'Nhiệt dung riêng, nhiệt nóng chảy riêng và nhiệt hóa hơi riêng',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Tăng/giảm nhiệt độ (không chuyển thể):** $Q = m c \\Delta T$.',
          '**Nóng chảy / Đông đặc (nhiệt độ không đổi):** $Q = \\lambda m$ (với $\\lambda$ là nhiệt nóng chảy riêng, J/kg).',
          '**Hóa hơi / Ngưng tụ (nhiệt độ không đổi):** $Q = L m$ (với $L$ là nhiệt hóa hơi riêng, J/kg).',
        ],
        formulas: [
          {
            label: '3 Công thức nhiệt lượng cơ bản',
            latex: '$Q_1 = mc\\Delta t;\\qquad Q_2 = \\lambda m;\\qquad Q_3 = Lm$',
            note: 'Trong giai đoạn chuyển thể, nhiệt độ giữ nguyên không đổi (đoạn nằm ngang trên đồ thị $t - \\tau$)',
          },
          {
            label: 'Đo c, λ, L bằng bếp điện công suất P',
            latex: '$Q_{\\text{cấp}} = P\\cdot\\tau \\cdot H = m c \\Delta t \\text{ (hoặc } \\lambda m,\\; Lm\\text{)}$',
            note: 'Cực hay ra câu Đọc đồ thị thí nghiệm THPT 2027!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c1-l2-d1',
            typeName: 'Dạng 1: Tính tổng nhiệt lượng qua nhiều giai đoạn chuyển thể',
            level: 'THONG_HIEU',
            methodSteps: [
              'Vẽ sơ đồ nhiệt độ: ví dụ Đá ($-10^\\circ\\text{C}$) $\\to$ Đá ($0^\\circ\\text{C}$) $\\to$ Nước ($0^\\circ\\text{C}$) $\\to$ Nước ($100^\\circ\\text{C}$).',
              'Cộng nhiệt lượng từng chặng (chú ý $c_{\\text{đá}} \\neq c_{\\text{nước}}$).',
            ],
            examplePromptMd: 'Tính nhiệt lượng cần cung cấp để làm nóng chảy hoàn toàn $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ rồi đun nước nóng lên $40^\\circ\\text{C}$. Cho $\\lambda = 3{,}34\\cdot 10^5\\text{ J/kg}$, $c = 4200\\text{ J/kg.K}$.',
            exampleSolutionMd:
              '$Q_1 = \\lambda m = 3{,}34\\cdot 10^5 \\cdot 0{,}5 = 167\\,000\\text{ J}$.\n$Q_2 = mc\\Delta t = 0{,}5 \\cdot 4200 \\cdot 40 = 84\\,000\\text{ J}$.\nTổng $Q = 167 + 84 = \\mathbf{251\\text{ kJ}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cần bao nhiêu kJ nhiệt lượng để làm hóa hơi hoàn toàn $0{,}2\\text{ kg}$ nước đang sôi ở $100^\\circ\\text{C}$? Cho $L = 2{,}3\\cdot 10^6\\text{ J/kg}$.',
                hintMd: 'Dùng $Q = Lm$ rồi chia $1000$ đổi sang kJ.',
                expectedAnswer: '460',
                solutionMd: '$Q = 2{,}3\\cdot 10^6 \\cdot 0{,}2 = 460\\,000\\text{ J} = \\mathbf{460\\text{ kJ}}$.',
              },
              {
                id: 'g12-ly-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một ấm siêu tốc công suất $1500\\text{ W}$, hiệu suất $84\\%$, đun $1{,}5\\text{ kg}$ nước từ $20^\\circ\\text{C}$ đến $100^\\circ\\text{C}$ ($c = 4200\\text{ J/kg.K}$). Thời gian đun bằng bao nhiêu giây?',
                hintMd: 'Giải $P\\cdot \\tau \\cdot 0{,}84 = m c \\Delta t$.',
                expectedAnswer: '400',
                solutionMd: '$Q = 1{,}5 \\cdot 4200 \\cdot 80 = 504\\,000\\text{ J} \\Rightarrow \\tau = \\frac{504\\,000}{1500 \\cdot 0{,}84} = \\mathbf{400\\text{ s}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c1-l2-d2',
            typeName: 'Dạng 2: Đọc đồ thị nhiệt độ theo thời gian $t(\\tau)$ & Thí nghiệm đo $c, \\lambda, L$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đoạn xiên: vật đang tăng nhiệt độ ($P\\Delta\\tau = mc\\Delta t$); đoạn nằm ngang: vật đang chuyển thể ($P\\Delta\\tau = \\lambda m$ hoặc $Lm$).',
              'Từ tỉ số thời gian hai giai đoạn có thể rút ra trực tiếp tỉ số $\\frac{\\lambda}{c}$ không cần biết công suất $P$!',
            ],
            examplePromptMd: 'Đun nóng đều $1\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ bằng bếp công suất không đổi: mất $400\\text{ s}$ để đá tan hoàn toàn, sau đó mất thêm $500\\text{ s}$ để nước tăng từ $0^\\circ\\text{C}$ lên $100^\\circ\\text{C}$ ($c = 4200\\text{ J/kg.K}$). Tính nhiệt nóng chảy riêng $\\lambda$ (kJ/kg).',
            exampleSolutionMd:
              'Vì công suất $P$ không đổi: $\\frac{\\lambda m}{m c \\Delta t} = \\frac{\\tau_1}{\\tau_2} \\Rightarrow \\lambda = 4200 \\cdot 100 \\cdot \\frac{400}{500} = 336\\,000\\text{ J/kg} = \\mathbf{336\\text{ kJ/kg}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Dùng nguồn điện $P = 20\\text{ W}$ đun $0{,}2\\text{ kg}$ một chất lỏng trong $100\\text{ s}$ thấy nhiệt độ tăng từ $25^\\circ\\text{C}$ lên $35^\\circ\\text{C}$ (bỏ qua hao phí). Tính nhiệt dung riêng $c$ của chất lỏng (J/kg.K).',
                hintMd: '$c = \\frac{P\\tau}{m\\Delta t} = \\frac{20 \\cdot 100}{0{,}2 \\cdot 10}$.',
                expectedAnswer: '1000',
                solutionMd: '$c = \\frac{2000}{2} = \\mathbf{1000\\text{ J/kg.K}}$.',
              },
              {
                id: 'g12-ly-c1-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một bếp công suất $1000\\text{ W}$ đun sôi nước ở $100^\\circ\\text{C}$. Sau $230\\text{ s}$ cân điện tử báo khối lượng nước giảm đi $0{,}1\\text{ kg}$ do bay hơi (bỏ qua hao phí). Tính nhiệt hóa hơi riêng $L$ theo đơn vị MJ/kg.',
                hintMd: '$L = \\frac{P\\tau}{\\Delta m} = \\frac{1000 \\cdot 230}{0{,}1}$ J/kg, rồi chia $10^6$.',
                expectedAnswer: '2.3',
                solutionMd: '$L = 2{,}3\\cdot 10^6\\text{ J/kg} = \\mathbf{2{,}3\\text{ MJ/kg}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c1-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Phương trình cân bằng nhiệt có chuyển thể (Thả đá vào nước nóng)',
            level: 'NANG_CAO',
            methodSteps: [
              'Kiểm tra trước: nhiệt lượng nước nóng tỏa tối đa về $0^\\circ\\text{C}$ ($Q_{\\text{tỏa max}}$) so với nhiệt lượng làm tan hết đá ($Q_{\\text{tan}} = \\lambda m_{\\text{đá}}$).',
              'Nếu $Q_{\\text{tỏa max}} > Q_{\\text{tan}}$: đá tan hết, giải tìm $t_{\\text{cb}} > 0$. Nếu nhỏ hơn: đá chỉ tan một phần và $t_{\\text{cb}} = 0^\\circ\\text{C}$!',
            ],
            examplePromptMd: 'Thả $0{,}2\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ vào $0{,}5\\text{ kg}$ nước ở $60^\\circ\\text{C}$ ($\\lambda = 3{,}36\\cdot 10^5\\text{ J/kg}$, $c = 4200\\text{ J/kg.K}$). Tìm nhiệt độ cân bằng cuối cùng.',
            exampleSolutionMd:
              'Kiểm tra: $Q_{\\text{tan}} = 0{,}2 \\cdot 336\\,000 = 67\\,200\\text{ J}$; $Q_{\\text{tỏa max}} = 0{,}5 \\cdot 4200 \\cdot 60 = 126\\,000\\text{ J} > Q_{\\text{tan}} \\Rightarrow$ đá tan hết!\nCân bằng nhiệt: $67\\,200 + 0{,}2\\cdot 4200\\cdot t = 0{,}5\\cdot 4200\\cdot (60 - t) \\Leftrightarrow 2940t = 58\\,800 \\Leftrightarrow t = \\mathbf{20^\\circ\\text{C}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c1-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Thả $0{,}5\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ vào $0{,}4\\text{ kg}$ nước ở $20^\\circ\\text{C}$ ($\\lambda = 3{,}36\\cdot 10^5\\text{ J/kg}$, $c = 4200\\text{ J/kg.K}$). Khối lượng nước đá bị tan ra bằng bao nhiêu kg?',
                hintMd: '$Q_{\\text{tỏa max}} = 0{,}4 \\cdot 4200 \\cdot 20 = 33\\,600\\text{ J} < \\lambda \\cdot 0{,}5$, nên đá chỉ tan một phần: $\\Delta m = Q_{\\text{tỏa max}} / \\lambda$.',
                expectedAnswer: '0.1',
                solutionMd: '$\\Delta m = \\frac{33\\,600}{336\\,000} = \\mathbf{0{,}1\\text{ kg}}$ (và $t_{\\text{cb}} = 0^\\circ\\text{C}$).',
              },
              {
                id: 'g12-ly-c1-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Trộn $m_1 = 0{,}2\\text{ kg}$ nước đá ở $0^\\circ\\text{C}$ với $m_2 = 0{,}8\\text{ kg}$ nước ở $50^\\circ\\text{C}$ ($\\lambda = 3{,}36\\cdot 10^5$, $c = 4200$). Tìm nhiệt độ cân bằng cuối cùng ($^\\circ\\text{C}$).',
                hintMd: '$Q_{\\text{tỏa max}} = 168\\text{ kJ} > Q_{\\text{tan}} = 67{,}2\\text{ kJ}$. Giải $67200 + 0{,}2(4200)t = 0{,}8(4200)(50 - t)$.',
                expectedAnswer: '24',
                solutionMd: '$4200t = 100\\,800 \\Rightarrow t = \\mathbf{24^\\circ\\text{C}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CHECK TAN ĐÁ 10s',
          title: 'Luôn so sánh $Q_{\\text{tỏa max}}$ với $\\lambda m_{\\text{đá}}$ trước khi đặt phương trình!',
          standardTime: '3 phút',
          proTime: '45 giây',
          standardMd: 'Vội vàng viết phương trình cân bằng ra nghiệm $t < 0^\\circ\\text{C}$ vô lý mà không biết tại sao.',
          proMd: 'Nếu tính vội ra $t_{\\text{cb}} < 0^\\circ\\text{C}$ thì dừng ngay: chắc chắn **đá chưa tan hết**, chốt $t_{\\text{cb}} = 0^\\circ\\text{C}$ và lấy $m_{\\text{tan}} = \\frac{Q_{\\text{tỏa max}}}{\\lambda}$!',
          traps: [
            'Bẫy quên cộng nhiệt lượng nước đá **sau khi tan** nóng từ $0^\\circ\\text{C}$ lên $t_{\\text{cb}}$ ($m_{\\text{đá}} c_{\\text{nước}} t_{\\text{cb}}$)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c1-l2-qc1',
            questionMd: 'Trên đồ thị biểu diễn nhiệt độ theo thời gian đun nóng một chất rắn kết tinh, giai đoạn chất đang nóng chảy có dạng:',
            options: ['Đoạn thẳng nằm ngang', 'Đoạn thẳng đi lên dốc', 'Đoạn thẳng đi xuống', 'Đường parabol'],
            correctIdx: 0,
            explainMd: 'Chất rắn kết tinh nóng chảy ở nhiệt độ xác định không đổi nên đồ thị là đoạn nằm ngang.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g12-ly-c2',
    grade: 12,
    semester: 1,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 2,
    titleKntt: 'Khí lí tưởng',
    titleCtst: 'Khí lí tưởng',
    ctstRef: 'Chương 2 · CTST Vật lí 12',
    lessons: [
      {
        id: 'les-ly12-khilituong',
        lessonNumber: 1,
        titleKntt: 'Các đẳng quá trình, Phương trình trạng thái & Đọc đồ thị $(p, V, T)$ 3 giây',
        titleCtst: 'Định luật Boyle, Định luật Charles & Phương trình trạng thái khí lí tưởng',
        estimatedMinutes: 5,
        summaryBullets: [
          '**3 đẳng quá trình:** Đẳng nhiệt ($pV = \\text{const}$, Boyle); Đẳng áp ($\\frac{V}{T} = \\text{const}$, Charles); Đẳng tích ($\\frac{p}{T} = \\text{const}$).',
          '**Phương trình Clapeyron (nhiều lượng khí):** $pV = nRT = \\frac{m}{M}RT$ với $R = 8{,}31\\text{ J/(mol.K)}$ (khi $p$ tính bằng Pa, $V$ tính bằng $\\text{m}^3$) hoặc $R = 0{,}082\\text{ atm.L/(mol.K)}$.',
          '**Mẹo 3 giây đọc đồ thị:** Trong hệ $(p, T)$, đường đẳng tích đi qua gốc $O$ có độ dốc càng lớn thì $V$ càng nhỏ ($V \\propto 1/\\tan\\alpha$).',
        ],
        formulas: [
          {
            label: 'Phương trình trạng thái (1 lượng khí)',
            latex: '$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$',
            note: 'Bắt buộc đổi $T = t(^\\circ\\text{C}) + 273$ sang Kelvin!',
          },
          {
            label: 'Phương trình Clapeyron',
            latex: '$pV = nRT = \\frac{m}{M}RT$',
            note: 'Hệ SI: $p$ (Pa), $V$ ($\\text{m}^3$), $R = 8{,}31$; Hệ atm–Lít: $R = 0{,}082$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c2-l1-d1',
            typeName: 'Dạng 1: Áp dụng Định luật Boyle, Charles & Phương trình trạng thái',
            level: 'THONG_HIEU',
            methodSteps: [
              'Liệt kê 2 trạng thái $(p_1, V_1, T_1) \\to (p_2, V_2, T_2)$ với $T$ tính bằng Kelvin.',
              'Giữ nguyên thông số không đổi, dùng $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$ tính ẩn.',
            ],
            examplePromptMd: 'Một bình khí ở $27^\\circ\\text{C}$, áp suất $2\\text{ atm}$, thể tích $6\\text{ lít}$ bị nén đẳng nhiệt xuống còn $4\\text{ lít}$. Tính áp suất mới của khối khí.',
            exampleSolutionMd:
              'Quá trình đẳng nhiệt (Boyle): $p_1 V_1 = p_2 V_2 \\Rightarrow 2 \\cdot 6 = p_2 \\cdot 4 \\Rightarrow p_2 = \\mathbf{3\\text{ atm}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một lượng khí ở $27^\\circ\\text{C}$ có thể tích $3\\text{ lít}$. Đun nóng đẳng áp khí lên đến $127^\\circ\\text{C}$ thì thể tích khí bằng bao nhiêu lít?',
                hintMd: 'Đổi $T_1 = 300\\text{ K}$, $T_2 = 400\\text{ K}$. Dùng $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.',
                expectedAnswer: '4',
                solutionMd: '$V_2 = 3 \\cdot \\frac{400}{300} = \\mathbf{4\\text{ lít}}$.',
              },
              {
                id: 'g12-ly-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một lượng khí ở $27^\\circ\\text{C}$, áp suất $1\\text{ atm}$, thể tích $10\\text{ lít}$ được nén xuống $5\\text{ lít}$ và đun nóng tới $87^\\circ\\text{C}$. Áp suất sau cùng bằng bao nhiêu atm?',
                hintMd: '$T_1 = 300\\text{ K}$, $T_2 = 360\\text{ K}$. Áp dụng $\\frac{1 \\cdot 10}{300} = \\frac{p_2 \\cdot 5}{360}$.',
                expectedAnswer: '2.4',
                solutionMd: '$p_2 = \\frac{10 \\cdot 360}{300 \\cdot 5} = \\mathbf{2{,}4\\text{ atm}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c2-l1-d2',
            typeName: 'Dạng 2: Dùng Clapeyron $pV = nRT$ & Bài toán Bơm bóng / Xì hơi',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi thống nhất đơn vị: dùng $(p\\text{ atm}, V\\text{ L}, R = 0{,}082)$ hoặc hệ SI $(p\\text{ Pa}, V\\text{ m}^3, R = 8{,}31)$.',
              'Với bài bơm $N$ lần (đẳng nhiệt): $p_0 (V_0 + N\\Delta V) = p_2 V_0$.',
            ],
            examplePromptMd: 'Một quả bóng dung tích $2\\text{ lít}$ ban đầu chứa không khí ở áp suất khí quyển $1\\text{ atm}$. Mỗi lần bơm đưa được $0{,}25\\text{ lít}$ không khí ở $1\\text{ atm}$ vào bóng (nhiệt độ không đổi). Sau $12$ lần bơm, áp suất trong bóng bằng bao nhiêu atm?',
            exampleSolutionMd:
              'Tổng thể tích khí ban đầu ở $1\\text{ atm}$: $V_1 = 2 + 12 \\cdot 0{,}25 = 5\\text{ lít}$.\nNén vào quả bóng $V_2 = 2\\text{ lít}$: $p_2 = \\frac{1 \\cdot 5}{2} = \\mathbf{2{,}5\\text{ atm}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một bình dung tích $20\\text{ lít}$ chứa $16\\text{ g}$ khí Oxygen ($M = 32\\text{ g/mol}$) ở nhiệt độ $27^\\circ\\text{C}$. Tính áp suất khí trong bình theo atm (lấy $R = 0{,}082$, làm tròn 2 chữ số thập phân).',
                hintMd: '$n = 16/32 = 0{,}5\\text{ mol}$, $T = 300\\text{ K}$. Dùng $p = \\frac{nRT}{V}$.',
                expectedAnswer: '0.62',
                solutionMd: '$p = \\frac{0{,}5 \\cdot 0{,}082 \\cdot 300}{20} = 0{,}615 \\approx \\mathbf{0{,}62\\text{ atm}}$.',
              },
              {
                id: 'g12-ly-c2-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một bóng thám không dung tích $100\\text{ m}^3$ ở mặt đất ($p_1 = 10^5\\text{ Pa},\\; t_1 = 27^\\circ\\text{C}$) bay lên cao nơi có $p_2 = 0{,}4\\cdot 10^5\\text{ Pa},\\; t_2 = -33^\\circ\\text{C}$. Thể tích bóng ở độ cao đó bằng bao nhiêu $\\text{m}^3$?',
                hintMd: '$T_1 = 300\\text{ K}$, $T_2 = 240\\text{ K}$. Dùng $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$.',
                expectedAnswer: '200',
                solutionMd: '$V_2 = \\frac{10^5 \\cdot 100 \\cdot 240}{300 \\cdot 0{,}4\\cdot 10^5} = \\mathbf{200\\text{ m}^3}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c2-l1-d3',
            typeName: 'Dạng 3 (Nâng cao): Bọt khí nổi lên, Ống thủy ngân & Đọc đồ thị chu trình $(p,V,T)$',
            level: 'NANG_CAO',
            methodSteps: [
              'Bọt khí ở độ sâu $h$: $p_1 = p_0 + \\rho g h$ (cứ sâu $10\\text{ m}$ nước tăng thêm $\\approx 1\\text{ atm}$!).',
              'Ống thủy ngân (dài $h$ cmHg): nằm ngang $p = p_0$; dựng thẳng miệng lên $p = p_0 + h$; miệng chúc xuống $p = p_0 - h$.',
            ],
            examplePromptMd: 'Một bọt khí nổi từ đáy hồ sâu $20\\text{ m}$ lên mặt nước (nhiệt độ không đổi, $p_0 = 10^5\\text{ Pa}$, $\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). Thể tích bọt khí tăng lên bao nhiêu lần?',
            exampleSolutionMd:
              'Áp suất đáy hồ: $p_1 = 10^5 + 1000\\cdot 10\\cdot 20 = 3\\cdot 10^5\\text{ Pa}$.\nĐẳng nhiệt: $\\frac{V_2}{V_1} = \\frac{p_1}{p_2} = \\frac{3\\cdot 10^5}{10^5} = \\mathbf{3\\text{ lần}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c2-l1-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ống thủy tinh dài đặt nằm ngang chứa cột khí dài $20\\text{ cm}$ bị giam bởi cột thủy ngân dài $25\\text{ cm}$ ($p_0 = 75\\text{ cmHg}$). Khi dựng thẳng ống miệng hướng lên trên (nhiệt độ không đổi), cột khí còn dài bao nhiêu cm?',
                hintMd: 'Nằm ngang $p_1 = 75\\text{ cmHg}$; miệng hướng lên $p_2 = 75 + 25 = 100\\text{ cmHg}$. Dùng $p_1 l_1 = p_2 l_2$.',
                expectedAnswer: '15',
                solutionMd: '$l_2 = \\frac{75 \\cdot 20}{100} = \\mathbf{15\\text{ cm}}$.',
              },
              {
                id: 'g12-ly-c2-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một khối khí giãn nở đẳng áp ở $p = 2\\cdot 10^5\\text{ Pa}$ từ $V_1 = 2\\text{ L}$ lên $V_2 = 5\\text{ L}$. Công mà khối khí thực hiện có độ lớn bằng bao nhiêu Jun?',
                hintMd: 'Diện tích dưới đoạn nằm ngang trên đồ thị $(p, V)$: $|A| = p(V_2 - V_1)$, nhớ đổi Lít $\\to \\text{m}^3$.',
                expectedAnswer: '600',
                solutionMd: '$|A| = 2\\cdot 10^5 \\cdot (5 - 2)\\cdot 10^{-3} = \\mathbf{600\\text{ J}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'ĐỌC ĐỒ THỊ 3s',
          title: 'Quy tắc "Đường cắt vuông góc" so sánh $p, V, T$ trên mọi hệ trục',
          standardTime: '2 phút 30 giây',
          proTime: '15 giây',
          standardMd: 'Nhớ vẹt độ dốc của từng hệ trục $(p,V), (p,T), (V,T)$ rất hay bị lộn ngược.',
          proMd: 'Kẻ một đường thẳng song song trục tung (giữ cố định trục hoành) cắt 2 đường đẳng quá trình tại 2 điểm, rồi nhìn thẳng công thức $pV = nRT$ để so sánh trong 3 giây!',
          traps: [
            'Bẫy CHẾT NGƯỜI: Thay thẳng $t(^\\circ\\text{C})$ vào $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ mà quên cộng $273$!',
            'Bẫy dùng $R = 8{,}31$ nhưng lại để thể tích $V$ theo Lít (phải đổi $1\\text{ L} = 10^{-3}\\text{ m}^3$)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c2-l1-qc1',
            questionMd: 'Trong hệ tọa độ $(p, V)$, đường đẳng nhiệt của một lượng khí lí tưởng có dạng là:',
            options: ['Đường thẳng đi qua gốc tọa độ', 'Đường hypebol', 'Đường thẳng song song trục $Op$', 'Đường parabol'],
            correctIdx: 1,
            explainMd: 'Vì $pV = \\text{const} \\Rightarrow p = \\frac{\\text{const}}{V}$ là một nhánh hypebol trong hệ $(p, V)$.',
          },
        ],
      },
      {
        id: 'g12-ly-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Áp suất khí theo mô hình động học phân tử & Động năng trung bình',
        titleCtst: 'Áp suất và động năng phân tử khí',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Phương trình cơ bản thuyết động học:** $p = \\frac{1}{3}\\mu m \\overline{v^2} = \\frac{2}{3}\\mu E_d$ (với $\\mu = \\frac{N}{V}$ là mật độ phân tử).',
          '**Động năng tịnh tiến trung bình:** $E_d = \\frac{3}{2} k T$ với hằng số Boltzmann $k = \\frac{R}{N_A} = 1{,}38\\cdot 10^{-23}\\text{ J/K}$ — **chỉ phụ thuộc nhiệt độ $T$**, không phụ thuộc bản chất khí!',
          '**Tốc độ căn quân phương:** $v_{\\text{rms}} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3RT}{M}}$ ($M$ đổi sang **kg/mol**, vd $\\ce{O2}$ là $0{,}032\\text{ kg/mol}$!).',
        ],
        formulas: [
          {
            label: 'Áp suất động học & Mật độ phân tử',
            latex: '$p = \\frac{1}{3}\\mu m\\overline{v^2} = \\frac{2}{3}\\mu E_d = \\mu k T$',
            note: '$\\mu = \\frac{N}{V}$ (phân tử/$\\text{m}^3$); $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$',
          },
          {
            label: 'Động năng trung bình & Tốc độ căn quân phương',
            latex: '$E_d = \\frac{3}{2}kT;\\qquad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$',
            note: 'Chú ý $M$ phải tính bằng **kg/mol** khi bấm $v_{\\text{rms}}$!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c2-l2-d1',
            typeName: 'Dạng 1: Tính động năng trung bình $E_d$ & Mật độ phân tử $\\mu$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi nhiệt độ sang Kelvin $T = t + 273$.',
              'Dùng $E_d = \\frac{3}{2}kT$ và $p = \\mu k T \\Rightarrow \\mu = \\frac{p}{kT}$.',
            ],
            examplePromptMd: 'Tính động năng tịnh tiến trung bình của phân tử khí ở $27^\\circ\\text{C}$ (lấy $k = 1{,}38\\cdot 10^{-23}\\text{ J/K}$).',
            exampleSolutionMd:
              '$T = 300\\text{ K} \\Rightarrow E_d = \\frac{3}{2} \\cdot 1{,}38\\cdot 10^{-23} \\cdot 300 = \\mathbf{6{,}21\\cdot 10^{-21}\\text{ J}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đun nóng một khối khí từ $27^\\circ\\text{C}$ lên $327^\\circ\\text{C}$ thì động năng tịnh tiến trung bình của phân tử khí tăng lên bao nhiêu lần?',
                hintMd: '$E_d \\propto T$, lấy $\\frac{T_2}{T_1} = \\frac{600}{300}$.',
                expectedAnswer: '2',
                solutionMd: '$\\frac{E_{d2}}{E_{d1}} = \\frac{327 + 273}{27 + 273} = \\frac{600}{300} = \\mathbf{2\\text{ lần}}$.',
              },
              {
                id: 'g12-ly-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khí lí tưởng có mật độ phân tử $\\mu = 2\\cdot 10^{25}\\text{ m}^{-3}$ và động năng tịnh tiến trung bình $E_d = 6\\cdot 10^{-21}\\text{ J}$. Tính áp suất khí theo kPa.',
                hintMd: 'Dùng $p = \\frac{2}{3}\\mu E_d$ rồi chia $1000$ đổi sang kPa.',
                expectedAnswer: '80',
                solutionMd: '$p = \\frac{2}{3} \\cdot 2\\cdot 10^{25} \\cdot 6\\cdot 10^{-21} = 80\\,000\\text{ Pa} = \\mathbf{80\\text{ kPa}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c2-l2-d2',
            typeName: 'Dạng 2: Tính & So sánh tốc độ căn quân phương $v_{\\text{rms}}$ của các chất khí',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ (đổi $M$ từ g/mol sang kg/mol bằng cách nhân $10^{-3}$).',
              'Cùng nhiệt độ $T$: khí nhẹ hơn chuyển động nhanh hơn theo tỉ lệ $\\frac{v_1}{v_2} = \\sqrt{\\frac{M_2}{M_1}}$.',
            ],
            examplePromptMd: 'Ở cùng nhiệt độ $27^\\circ\\text{C}$, tốc độ căn quân phương của phân tử Hydrogen ($M = 2\\text{ g/mol}$) gấp bao nhiêu lần phân tử Oxygen ($M = 32\\text{ g/mol}$)?',
            exampleSolutionMd:
              '$\\frac{v_{\\ce{H2}}}{v_{\\ce{O2}}} = \\sqrt{\\frac{32}{2}} = \\sqrt{16} = \\mathbf{4\\text{ lần}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tính tốc độ căn quân phương của phân tử Nitrogen ($M = 28\\text{ g/mol}$) ở $27^\\circ\\text{C}$ (lấy $R = 8{,}31$, làm tròn đến hàng đơn vị m/s).',
                hintMd: 'Đổi $M = 0{,}028\\text{ kg/mol}$, $T = 300\\text{ K}$. Bấm $\\sqrt{\\frac{3 \\cdot 8{,}31 \\cdot 300}{0{,}028}}$.',
                expectedAnswer: '517',
                solutionMd: '$v_{\\text{rms}} = \\sqrt{\\frac{7479}{0{,}028}} \\approx \\mathbf{517\\text{ m/s}}$.',
              },
              {
                id: 'g12-ly-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nội năng của $2\\text{ mol}$ khí lí tưởng đơn nguyên tử ($U = \\frac{3}{2}nRT$) ở $27^\\circ\\text{C}$ bằng bao nhiêu Jun (lấy $R = 8{,}31$)?',
                hintMd: 'Tính $U = \\frac{3}{2} \\cdot 2 \\cdot 8{,}31 \\cdot 300$.',
                expectedAnswer: '7479',
                solutionMd: '$U = 3 \\cdot 8{,}31 \\cdot 300 = \\mathbf{7479\\text{ J}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'KHỐI LƯỢNG MOL SI',
          title: 'Tránh bẫy lệch $31{,}6$ lần khi bấm $v_{\\text{rms}}$',
          standardTime: '1 phút 30 giây',
          proTime: '20 giây',
          standardMd: 'Thay $M = 32\\text{ g/mol}$ vào $\\sqrt{3RT/M}$ ra tốc độ chỉ mười mấy m/s (quá vô lý với khí!).',
          proMd: 'Nhớ vận tốc phân tử khí ở nhiệt độ phòng luôn cỡ **vài trăm đến gần $2000\\text{ m/s}$**! Nếu bấm ra vài chục m/s là chắc chắn quên đổi $M$ sang **kg/mol** ($\\times 10^{-3}$)!',
          traps: [
            'Bẫy câu lý thuyết: Ở cùng nhiệt độ, phân tử khí nặng và nhẹ có **cùng động năng trung bình** ($\\frac{3}{2}kT$), chỉ khác vận tốc!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c2-l2-qc1',
            questionMd: 'Động năng tịnh tiến trung bình của phân tử khí lí tưởng phụ thuộc vào:',
            options: [
              'Chỉ nhiệt độ tuyệt đối $T$',
              'Khối lượng phân tử và nhiệt độ',
              'Áp suất và thể tích bình chứa',
              'Mật độ phân tử khí',
            ],
            correctIdx: 0,
            explainMd: '$E_d = \\frac{3}{2}kT$ chỉ phụ thuộc vào nhiệt độ tuyệt đối $T$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 3 ====================
  {
    id: 'g12-ly-c3',
    grade: 12,
    semester: 2,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 3,
    titleKntt: 'Từ trường',
    titleCtst: 'Từ trường',
    ctstRef: 'Chương 3 · CTST Vật lí 12',
    lessons: [
      {
        id: 'g12-ly-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Lực từ $F = BIL\\sin\\alpha$ · Từ thông & Cảm ứng điện từ Faraday',
        titleCtst: 'Từ trường, Lực từ & Hiện tượng cảm ứng điện từ',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Lực từ tác dụng lên dây dẫn mang dòng điện:** $F = B I L \\sin\\alpha$ (chiều xác định bằng quy tắc **bàn tay trái**).',
          '**Từ thông qua khung $N$ vòng:** $\\Phi = N B S \\cos\\theta$ ($\\theta$ là góc giữa $\\vec{B}$ và **pháp tuyến $\\vec{n}$** của mặt khung!).',
          '**Định luật Faraday & Lenz:** $e_c = -\\frac{\\Delta\\Phi}{\\Delta t}$; dòng điện cảm ứng sinh ra từ trường cảm ứng **chống lại** sự biến thiên từ thông ban đầu.',
        ],
        formulas: [
          {
            label: 'Lực từ & Cảm ứng từ',
            latex: '$F = BIL\\sin\\alpha \\quad\\Rightarrow\\quad B = \\frac{F}{IL\\sin\\alpha}$',
            note: 'Đơn vị $B$ là Tesla (T): $1\\text{ T} = 1\\text{ N/(A.m)}$',
          },
          {
            label: 'Từ thông & Suất điện động cảm ứng',
            latex: '$\\Phi = NBS\\cos\\theta;\\qquad |e_c| = \\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|$',
            note: 'Thanh kim loại chuyển động cắt từ trường vuông góc: $|e_c| = BLv\\sin\\alpha$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c3-l1-d1',
            typeName: 'Dạng 1: Tính Lực từ $F = BIL\\sin\\alpha$ & Cân bằng thanh dẫn trong từ trường',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi chiều dài dây $L$ sang mét, xác định góc $\\alpha = (\\vec{I}, \\vec{B})$.',
              'Nếu thanh nằm lơ lửng cân bằng: cho lực từ hướng lên cân bằng trọng lực $BIL = mg$.',
            ],
            examplePromptMd: 'Một đoạn dây dài $20\\text{ cm}$ mang dòng điện $5\\text{ A}$ đặt vuông góc với từ trường đều $B = 0{,}4\\text{ T}$. Tính độ lớn lực từ tác dụng lên dây.',
            exampleSolutionMd:
              '$L = 0{,}2\\text{ m},\\; \\alpha = 90^\\circ \\Rightarrow F = 0{,}4 \\cdot 5 \\cdot 0{,}2 \\cdot 1 = \\mathbf{0{,}4\\text{ N}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đoạn dây dài $0{,}5\\text{ m}$ mang dòng $4\\text{ A}$ đặt hợp với vectơ $\\vec{B}$ góc $30^\\circ$ trong từ trường $B = 0{,}2\\text{ T}$. Độ lớn lực từ bằng bao nhiêu Newton?',
                hintMd: '$F = 0{,}2 \\cdot 4 \\cdot 0{,}5 \\cdot \\sin 30^\\circ$.',
                expectedAnswer: '0.2',
                solutionMd: '$F = 0{,}4 \\cdot 0{,}5 = \\mathbf{0{,}2\\text{ N}}$.',
              },
              {
                id: 'g12-ly-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một thanh kim loại nặng $m = 40\\text{ g}$, dài $L = 0{,}5\\text{ m}$ nằm ngang vuông góc với từ trường đều $B = 0{,}4\\text{ T}$ (lấy $g = 10\\text{ m/s}^2$). Cần dòng điện cường độ bao nhiêu Ampe để thanh lơ lửng không rơi?',
                hintMd: 'Giải $BIL = mg$ với $m = 0{,}04\\text{ kg}$.',
                expectedAnswer: '2',
                solutionMd: '$I = \\frac{mg}{BL} = \\frac{0{,}04 \\cdot 10}{0{,}4 \\cdot 0{,}5} = \\mathbf{2\\text{ A}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c3-l1-d2',
            typeName: 'Dạng 2: Tính Từ thông & Suất điện động cảm ứng Faraday',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi diện tích $S$ từ $\\text{cm}^2 \\to \\text{m}^2$ (nhân $10^{-4}$) và xác định đúng góc $\\theta = (\\vec{B}, \\vec{n})$.',
              'Tính $|e_c| = N\\cdot S\\cdot|\\cos\\theta|\\cdot\\frac{|\\Delta B|}{\\Delta t}$ và dòng cảm ứng $i_c = \\frac{|e_c|}{R}$.',
            ],
            examplePromptMd: 'Khung dây gồm $100$ vòng, diện tích mỗi vòng $20\\text{ cm}^2$ đặt vuông góc với $\\vec{B}$. Trong $0{,}05\\text{ s}$, cảm ứng từ giảm đều từ $0{,}5\\text{ T}$ về $0$. Tính độ lớn suất điện động cảm ứng.',
            exampleSolutionMd:
              '$S = 20\\cdot 10^{-4}\\text{ m}^2$, $\\theta = 0^\\circ \\Rightarrow |e_c| = 100 \\cdot 20\\cdot 10^{-4} \\cdot \\frac{0{,}5}{0{,}05} = \\mathbf{2\\text{ V}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Khung dây $50$ vòng, diện tích $40\\text{ cm}^2$, điện trở $R = 2\\,\\Omega$, mặt phẳng khung hợp với $\\vec{B}$ góc $30^\\circ$. Trong $0{,}1\\text{ s}$, $B$ tăng đều từ $0$ lên $0{,}4\\text{ T}$. Tính cường độ dòng điện cảm ứng (A).',
                hintMd: 'Chú ý: mặt khung hợp $\\vec{B}$ góc $30^\\circ$ thì pháp tuyến $\\vec{n}$ hợp $\\vec{B}$ góc $\\theta = 60^\\circ$! $\\cos 60^\\circ = 0{,}5$.',
                expectedAnswer: '0.2',
                solutionMd: '$|e_c| = 50 \\cdot 40\\cdot 10^{-4} \\cdot \\cos 60^\\circ \\cdot \\frac{0{,}4}{0{,}1} = 0{,}4\\text{ V} \\Rightarrow I_c = \\frac{0{,}4}{2} = \\mathbf{0{,}2\\text{ A}}$.',
              },
              {
                id: 'g12-ly-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một thanh dẫn dài $0{,}5\\text{ m}$ trượt đều với tốc độ $4\\text{ m/s}$ vuông góc đường sức từ $B = 0{,}6\\text{ T}$ trên hai thanh ray khép kín có điện trở $R = 3\\,\\Omega$. Tính cường độ dòng điện cảm ứng trong mạch (A).',
                hintMd: '$|e_c| = BLv = 0{,}6 \\cdot 0{,}5 \\cdot 4 = 1{,}2\\text{ V}$.',
                expectedAnswer: '0.4',
                solutionMd: '$I_c = \\frac{BLv}{R} = \\frac{1{,}2}{3} = \\mathbf{0{,}4\\text{ A}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY GÓC THETA',
          title: 'Phân biệt mặt phẳng khung vs pháp tuyến $\\vec{n}$ trong 5 giây',
          standardTime: '1 phút',
          proTime: '10 giây',
          standardMd: 'Thay thẳng góc đề bài cho vào $\\cos\\theta$ mà không đọc chữ "mặt phẳng khung".',
          proMd: 'Nếu đề nói $\\vec{B}$ **vuông góc mặt khung** $\\Rightarrow \\theta = 0^\\circ$ ($\\cos 0^\\circ = 1$, từ thông cực đại); nếu đề cho góc $\\beta$ giữa $\\vec{B}$ và **mặt khung** thì dùng ngay **$\\sin\\beta$**!',
          traps: [
            'Bẫy quên nhân $10^{-4}$ khi đổi $\\text{cm}^2 \\to \\text{m}^2$!',
            'Bẫy quên nhân số vòng dây $N$ khi tính $\\Phi$ và $e_c$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c3-l1-qc1',
            questionMd: 'Đưa cực Bắc (N) của nam châm lại gần một vòng dây kín. Theo định luật Lenz, mặt vòng dây đối diện nam châm sẽ trở thành:',
            options: ['Cực Bắc (N) để đẩy nam châm lại', 'Cực Nam (S) để hút nam châm', 'Không có từ tính', 'Trung hòa về điện'],
            correctIdx: 0,
            explainMd: 'Theo định luật Lenz, dòng cảm ứng chống lại sự lại gần nên mặt đối diện xuất hiện cùng cực Bắc để đẩy ra.',
          },
        ],
      },
      {
        id: 'g12-ly-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Dòng điện xoay chiều · Máy biến áp & Sóng điện từ',
        titleCtst: 'Đại cương về dòng điện xoay chiều & Điện từ trường – Sóng điện từ',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Dòng điện xoay chiều:** $i = I_0\\cos(\\omega t + \\varphi)$; giá trị hiệu dụng $I = \\frac{I_0}{\\sqrt{2}}$, $U = \\frac{U_0}{\\sqrt{2}}$; mạng điện Việt Nam $220\\text{ V} - 50\\text{ Hz}$.',
          '**Máy biến áp lí tưởng:** $\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}$ (chỉ hoạt động với dòng điện xoay chiều, không đổi tần số!).',
          '**Sóng điện từ:** Sóng ngang ($\\vec{E} \\perp \\vec{B} \\perp \\vec{v}$, $\\vec{E}$ và $\\vec{B}$ **cùng pha**), truyền được trong chân không với $c = 3\\cdot 10^8\\text{ m/s}$, $\\lambda = \\frac{c}{f}$.',
        ],
        formulas: [
          {
            label: 'Giá trị hiệu dụng & Tần số',
            latex: '$I = \\frac{I_0}{\\sqrt{2}};\\quad U = \\frac{U_0}{\\sqrt{2}};\\quad f = \\frac{\\omega}{2\\pi}$',
            note: 'Công suất tỏa nhiệt trên điện trở thuần $R$: $P = R I^2 = \\frac{U^2}{R}$',
          },
          {
            label: 'Máy biến áp & Hao phí truyền tải',
            latex: '$\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1};\\qquad P_{\\text{hp}} = \\frac{P^2 R}{U^2}$',
            note: 'Tăng điện áp truyền tải $k$ lần $\\Rightarrow$ công suất hao phí giảm $k^2$ lần!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c3-l2-d1',
            typeName: 'Dạng 1: Đọc phương trình dòng xoay chiều & Tính công suất tỏa nhiệt',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc $I_0,\\; \\omega$ trực tiếp từ $i = I_0\\cos(\\omega t + \\varphi)$ rồi chia $\\sqrt{2}$ ra $I$ hiệu dụng.',
              'Tính nhiệt lượng/công suất bằng giá trị hiệu dụng: $P = RI^2$.',
            ],
            examplePromptMd: 'Dòng điện xoay chiều $i = 4\\sqrt{2}\\cos(100\\pi t)\\text{ (A)}$ chạy qua điện trở $R = 10\\,\\Omega$. Tính tần số và công suất tỏa nhiệt trên $R$.',
            exampleSolutionMd:
              '$f = \\frac{100\\pi}{2\\pi} = \\mathbf{50\\text{ Hz}}$; $I = \\frac{4\\sqrt{2}}{\\sqrt{2}} = 4\\text{ A} \\Rightarrow P = 10 \\cdot 4^2 = \\mathbf{160\\text{ W}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Điện áp xoay chiều $u = 220\\sqrt{2}\\cos(100\\pi t)$ (V) đặt vào điện trở $R = 110\\,\\Omega$. Cường độ dòng điện hiệu dụng qua $R$ bằng bao nhiêu Ampe?',
                hintMd: '$U = 220\\text{ V} \\Rightarrow I = U/R$.',
                expectedAnswer: '2',
                solutionMd: '$I = \\frac{220}{110} = \\mathbf{2\\text{ A}}$.',
              },
              {
                id: 'g12-ly-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khung dây $N = 100$ vòng, diện tích $S = 200\\text{ cm}^2$ quay đều $50\\text{ vòng/s}$ trong từ trường $B = \\frac{1}{\\pi}\\text{ T}$. Tính suất điện động cực đại $E_0$ (V).',
                hintMd: '$\\omega = 2\\pi f = 100\\pi$, $S = 0{,}02\\text{ m}^2$. Dùng $E_0 = N B S \\omega$.',
                expectedAnswer: '200',
                solutionMd: '$E_0 = 100 \\cdot \\frac{1}{\\pi} \\cdot 0{,}02 \\cdot 100\\pi = \\mathbf{200\\text{ V}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c3-l2-d2',
            typeName: 'Dạng 2: Máy biến áp & Giảm hao phí truyền tải điện năng đi xa',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng $\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}$ cho máy biến áp lí tưởng.',
              'Dùng $P_{\\text{hp}} \\propto \\frac{1}{U^2}$ cho bài tăng áp truyền tải điện.',
            ],
            examplePromptMd: 'Máy biến áp lí tưởng có $N_1 = 1000$ vòng, $N_2 = 200$ vòng. Đặt $U_1 = 220\\text{ V}$ vào cuộn sơ cấp. Tính điện áp hiệu dụng $U_2$ ở hai đầu cuộn thứ cấp để hở.',
            exampleSolutionMd:
              '$U_2 = U_1 \\cdot \\frac{N_2}{N_1} = 220 \\cdot \\frac{200}{1000} = \\mathbf{44\\text{ V}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Để giảm công suất hao phí trên đường dây truyền tải đi $100$ lần (giữ nguyên công suất phát $P$ và điện trở dây $R$), cần tăng điện áp truyền tải lên bao nhiêu lần?',
                hintMd: '$P_{\\text{hp}} \\propto 1/U^2 \\Rightarrow k^2 = 100$.',
                expectedAnswer: '10',
                solutionMd: '$k = \\sqrt{100} = \\mathbf{10\\text{ lần}}$.',
              },
              {
                id: 'g12-ly-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Truyền tải công suất $P = 100\\text{ kW}$ bằng điện áp $U = 10\\text{ kV}$ trên đường dây có tổng điện trở $R = 20\\,\\Omega$. Hiệu suất truyền tải bằng bao nhiêu phần trăm?',
                hintMd: '$P_{\\text{hp}} = \\frac{P^2 R}{U^2} = \\frac{10^{10}\\cdot 20}{10^8} = 2000\\text{ W} = 2\\text{ kW}$. Hiệu suất $H = 1 - P_{\\text{hp}}/P$.',
                expectedAnswer: '98',
                solutionMd: '$H = \\frac{100 - 2}{100} = \\mathbf{98\\%}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c3-l2-d3',
            typeName: 'Dạng 3: Bước sóng điện từ & Ứng dụng sóng vô tuyến',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng $\\lambda = \\frac{c}{f}$ với $c = 3\\cdot 10^8\\text{ m/s}$ (đổi MHz $= 10^6\\text{ Hz}$, kHz $= 10^3\\text{ Hz}$).',
            ],
            examplePromptMd: 'Đài phát thanh VOH TP.HCM phát sóng FM tần số $99{,}9\\text{ MHz}$. Tính bước sóng của sóng này (làm tròn đến hàng phần trăm mét).',
            exampleSolutionMd:
              '$\\lambda = \\frac{3\\cdot 10^8}{99{,}9\\cdot 10^6} \\approx \\mathbf{3{,}00\\text{ m}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c3-l2-d3-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một sóng điện từ truyền trong chân không có tần số $15\\text{ MHz}$ thì có bước sóng bằng bao nhiêu mét?',
                hintMd: '$\\lambda = \\frac{300}{15}$ (mẹo: $300 / f(\\text{MHz})$ ra luôn mét!).',
                expectedAnswer: '20',
                solutionMd: '$\\lambda = \\frac{3\\cdot 10^8}{15\\cdot 10^6} = \\mathbf{20\\text{ m}}$.',
              },
              {
                id: 'g12-ly-c3-l2-d3-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tín hiệu vô tuyến từ vệ tinh ở độ cao $36\\,000\\text{ km}$ truyền thẳng về mặt đất mất bao nhiêu giây?',
                hintMd: '$t = \\frac{s}{c} = \\frac{36\\,000\\cdot 10^3}{3\\cdot 10^8}$.',
                expectedAnswer: '0.12',
                solutionMd: '$t = \\frac{3{,}6\\cdot 10^7}{3\\cdot 10^8} = \\mathbf{0{,}12\\text{ s}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: '300 CHIA MHz',
          title: 'Tính bước sóng vô tuyến trong 3 giây & Bẫy pha $\\vec{E}, \\vec{B}$',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Bấm $3\\cdot 10^8$ chia $f\\cdot 10^6$ hay gõ nhầm số mũ.',
          proMd: 'Lấy thẳng **$\\lambda(\\text{m}) = \\frac{300}{f(\\text{MHz})}$**! Và nhớ: trong sóng điện từ, $\\vec{E}$ và $\\vec{B}$ **vuông phương** nhưng luôn **CÙNG PHA**!',
          traps: [
            'Bẫy đề hỏi máy biến áp đặt vào **nguồn điện một chiều (pin/ắc quy)**: $U_2 = 0\\text{ V}$ vì từ thông không biến thiên!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c3-l2-qc1',
            questionMd: 'Trong quá trình lan truyền sóng điện từ, tại một điểm bất kì, vectơ $\\vec{E}$ và vectơ $\\vec{B}$ luôn:',
            options: [
              'Vuông góc về phương và cùng pha dao động',
              'Cùng phương và ngược pha dao động',
              'Vuông góc về phương và lệch pha $\\pi/2$',
              'Cùng phương và cùng pha dao động',
            ],
            correctIdx: 0,
            explainMd: '$\\vec{E}, \\vec{B}, \\vec{v}$ lập tam diện thuận đôi một vuông góc, nhưng $E$ và $B$ biến thiên cùng pha.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 4 ====================
  {
    id: 'g12-ly-c4',
    grade: 12,
    semester: 2,
    subjectCode: 'VAT_LI_THPT',
    chapterNumber: 4,
    titleKntt: 'Vật lí hạt nhân',
    titleCtst: 'Vật lí hạt nhân',
    ctstRef: 'Chương 4 · CTST Vật lí 12',
    lessons: [
      {
        id: 'g12-ly-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Cấu trúc hạt nhân · Độ hụt khối & Phản ứng hạt nhân tỏa/thu năng lượng',
        titleCtst: 'Cấu trúc hạt nhân & Phản ứng hạt nhân – Năng lượng liên kết',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Kí hiệu $^A_Z X$:** Gồm $Z$ proton, $N = A - Z$ neutron, tổng $A$ nucleon; bán kính $R = 1{,}2\\cdot 10^{-15} A^{1/3}\\text{ (m)}$.',
          '**Độ hụt khối & Năng lượng liên kết riêng:** $\\Delta m = Z m_p + (A-Z)m_n - m_X$; $E_{\\text{lk}} = \\Delta m \\cdot c^2$ ($1\\text{ amu}\\cdot c^2 = 931{,}5\\text{ MeV}$); hạt nhân có **$E_{\\text{lkr}} = \\frac{E_{\\text{lk}}}{A}$ càng lớn càng bền vững** (đỉnh ở $A \\approx 50 - 80$, như $^{56}\\text{Fe}$).',
          '**Năng lượng phản ứng hạt nhân:** $\\Delta E = (m_{\\text{trước}} - m_{\\text{sau}})c^2 = (E_{\\text{lk sau}} - E_{\\text{lk trước}})$ (dương: tỏa năng lượng; âm: thu năng lượng).',
        ],
        formulas: [
          {
            label: 'Năng lượng liên kết & Liên kết riêng',
            latex: '$E_{\\text{lk}} = [Zm_p + (A-Z)m_n - m_X]\\cdot 931{,}5\\text{ (MeV)};\\quad E_{\\text{lkr}} = \\frac{E_{\\text{lk}}}{A}$',
            note: 'Bền vững nhất là hạt nhân trung bình ($50 < A < 80$)',
          },
          {
            label: 'Năng lượng phản ứng hạt nhân',
            latex: '$\\Delta E = (m_{\\text{trước}} - m_{\\text{sau}})c^2 = E_{\\text{lk sau}} - E_{\\text{lk trước}}$',
            note: 'Định luật bảo toàn số khối $A$ và điện tích $Z$ để cân bằng phản ứng',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c4-l1-d1',
            typeName: 'Dạng 1: Cân bằng phản ứng hạt nhân & Tính độ hụt khối, năng lượng liên kết riêng',
            level: 'THONG_HIEU',
            methodSteps: [
              'Cân bằng tổng chỉ số trên ($A$) và tổng chỉ số dưới ($Z$) ở hai vế.',
              'Tính $\\Delta m$, nhân $931{,}5$ ra $E_{\\text{lk}}$ (MeV) rồi chia $A$ ra $E_{\\text{lkr}}$.',
            ],
            examplePromptMd: 'Hạt nhân $^4_2\\text{He}$ có độ hụt khối $\\Delta m = 0{,}0304\\text{ amu}$. Tính năng lượng liên kết riêng của $^4_2\\text{He}$ (lấy $1\\text{ amu}\\cdot c^2 = 931{,}5\\text{ MeV}$, làm tròn 2 chữ số thập phân).',
            exampleSolutionMd:
              '$E_{\\text{lk}} = 0{,}0304 \\cdot 931{,}5 = 28{,}3176\\text{ MeV} \\Rightarrow E_{\\text{lkr}} = \\frac{28{,}3176}{4} \\approx \\mathbf{7{,}08\\text{ MeV/nucleon}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hạt nhân $^{235}_{92}\\text{U}$ có bao nhiêu hạt neutron?',
                hintMd: '$N = A - Z = 235 - 92$.',
                expectedAnswer: '143',
                solutionMd: '$N = 235 - 92 = \\mathbf{143}$ neutron.',
              },
              {
                id: 'g12-ly-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong phản ứng $^1_0 n + ^{235}_{92}\\text{U} \\to ^{141}_{56}\\text{Ba} + ^{92}_{36}\\text{Kr} + k\\,^1_0 n$. Hệ số $k$ bằng bao nhiêu?',
                hintMd: 'Bảo toàn số khối $A$: $1 + 235 = 141 + 92 + k\\cdot 1$.',
                expectedAnswer: '3',
                solutionMd: '$236 = 233 + k \\Rightarrow k = \\mathbf{3}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c4-l1-d2',
            typeName: 'Dạng 2: Tính năng lượng tỏa ra của phản ứng phân hạch – nhiệt hạch',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nếu đề cho khối lượng $m$: $\\Delta E = (m_{\\text{trước}} - m_{\\text{sau}})\\cdot 931{,}5\\text{ MeV}$.',
              'Nếu đề cho $E_{\\text{lk}}$ hoặc $E_{\\text{lkr}}$: $\\Delta E = \\sum E_{\\text{lk sau}} - \\sum E_{\\text{lk trước}}$ (đổi chiều trừ!).',
            ],
            examplePromptMd: 'Phản ứng nhiệt hạch $^2_1\\text{H} + ^3_1\\text{H} \\to ^4_2\\text{He} + ^1_0 n$. Biết $E_{\\text{lk}}(^2\\text{H}) = 2{,}22\\text{ MeV}$, $E_{\\text{lk}}(^3\\text{H}) = 8{,}49\\text{ MeV}$, $E_{\\text{lk}}(^4\\text{He}) = 28{,}30\\text{ MeV}$ ($E_{\\text{lk}}(n) = 0$). Tính năng lượng tỏa ra.',
            exampleSolutionMd:
              '$\\Delta E = 28{,}30 - (2{,}22 + 8{,}49) = \\mathbf{17{,}59\\text{ MeV}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một phản ứng hạt nhân có $m_{\\text{trước}} - m_{\\text{sau}} = 0{,}02\\text{ amu}$. Phản ứng tỏa ra bao nhiêu MeV năng lượng?',
                hintMd: 'Lấy $0{,}02 \\cdot 931{,}5$.',
                expectedAnswer: '18.63',
                solutionMd: '$\\Delta E = 0{,}02 \\cdot 931{,}5 = \\mathbf{18{,}63\\text{ MeV}}$.',
              },
              {
                id: 'g12-ly-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Mỗi phân hạch $^{235}\\text{U}$ tỏa ra $200\\text{ MeV}$. Nếu phân hạch hết $1\\text{ mol}$ $^{235}\\text{U}$ ($N_A = 6{,}02\\cdot 10^{23}$, $1\\text{ MeV} = 1{,}6\\cdot 10^{-13}\\text{ J}$) thì tỏa ra bao nhiêu TJ ($10^{12}\\text{ J}$, làm tròn 2 chữ số thập phân)?',
                hintMd: '$E = N_A \\cdot 200 \\cdot 1{,}6\\cdot 10^{-13}$ (J) rồi chia $10^{12}$.',
                expectedAnswer: '19.26',
                solutionMd: '$E = 6{,}02\\cdot 10^{23} \\cdot 3{,}2\\cdot 10^{-11} = 1{,}9264\\cdot 10^{13}\\text{ J} \\approx \\mathbf{19{,}26\\text{ TJ}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TRƯỚC - SAU vs SAU - TRƯỚC',
          title: 'Không bao giờ nhầm dấu công thức $\\Delta E$ phản ứng hạt nhân',
          standardTime: '1 phút 30 giây',
          proTime: '10 giây',
          standardMd: 'Lẫn lộn chiều trừ giữa khối lượng $m$ và năng lượng liên kết $E_{\\text{lk}}$.',
          proMd: 'Chỉ có **khối lượng $m$** là **(Trước $-$ Sau)**; tất cả 3 đại lượng còn lại (**$\\Delta m$, $E_{\\text{lk}}$, $K$ động năng**) đều là **(Sau $-$ Trước)**!',
          traps: [
            'Bẫy đề cho năng lượng liên kết riêng $E_{\\text{lkr}}$ nhưng quên nhân với số khối $A$ để ra $E_{\\text{lk}}$ trước khi trừ!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c4-l1-qc1',
            questionMd: 'Hạt nhân nào bền vững nhất trong số 4 hạt nhân có năng lượng liên kết riêng lần lượt là $2{,}2\\text{ MeV}$, $7{,}1\\text{ MeV}$, $8{,}8\\text{ MeV}$, $7{,}6\\text{ MeV}$?',
            options: ['$2{,}2\\text{ MeV}$', '$7{,}1\\text{ MeV}$', '$8{,}8\\text{ MeV}$', '$7{,}6\\text{ MeV}$'],
            correctIdx: 2,
            explainMd: 'Mức độ bền vững của hạt nhân tỉ lệ thuận với năng lượng liên kết riêng $E_{\\text{lkr}}$.',
          },
        ],
      },
      {
        id: 'g12-ly-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Hiện tượng phóng xạ · Định luật phóng xạ & Xác định tuổi cổ vật',
        titleCtst: 'Hiện tượng phóng xạ & Công nghiệp hạt nhân',
        estimatedMinutes: 5,
        summaryBullets: [
          '**3 loại tia phóng xạ:** $\\alpha$ ($^4_2\\text{He}$, lệch trong điện trường, đi vài cm không khí); $\\beta^-/\\beta^+$ ($^0_{-1}e / ^0_{+1}e$, lệch mạnh hơn $\\alpha$); $\\gamma$ (sóng điện từ, không bị lệch, đâm xuyên cực mạnh).',
          '**Định luật phóng xạ:** Số hạt/khối lượng/độ phóng xạ còn lại $N = N_0\\cdot 2^{-t/T}$; số hạt bị phân rã $\\Delta N = N_0(1 - 2^{-t/T})$.',
          '**Độ phóng xạ $H$:** $H = \\lambda N$ (đơn vị Becquerel: $1\\text{ Bq} = 1\\text{ phân rã/s}$) với $\\lambda = \\frac{\\ln 2}{T}$.',
        ],
        formulas: [
          {
            label: 'Định luật phóng xạ (Số hạt & Khối lượng)',
            latex: '$N = N_0\\cdot 2^{-t/T};\\qquad \\Delta N = N_0\\left(1 - 2^{-t/T}\\right)$',
            note: 'Tương tự cho $m = m_0\\cdot 2^{-t/T}$ và $H = H_0\\cdot 2^{-t/T}$',
          },
          {
            label: 'Độ phóng xạ & Tuổi cổ vật Carbon-14',
            latex: '$H = \\lambda N = \\frac{\\ln 2}{T}\\cdot N;\\qquad t = T\\cdot\\log_2\\left(\\frac{H_0}{H}\\right)$',
            note: 'Nhớ đổi $T$ sang **giây (s)** khi tính $H$ theo Bq!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-ly-c4-l2-d1',
            typeName: 'Dạng 1: Tính khối lượng/số hạt còn lại & bị phân rã sau thời gian $t$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính số chu kì $k = \\frac{t}{T}$.',
              'Còn lại $= \\frac{1}{2^k}$; bị phân rã $= 1 - \\frac{1}{2^k}$.',
            ],
            examplePromptMd: 'Chất phóng xạ $^{131}\\text{I}$ dùng trong y học có chu kì bán rã $T = 8$ ngày. Ban đầu có $40\\text{ mg}$ $^{131}\\text{I}$. Sau $24$ ngày còn lại bao nhiêu mg?',
            exampleSolutionMd:
              '$k = \\frac{24}{8} = 3 \\Rightarrow m = 40 \\cdot 2^{-3} = \\frac{40}{8} = \\mathbf{5\\text{ mg}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một mẫu phóng xạ có chu kì bán rã $T = 10$ ngày. Sau $20$ ngày, phần trăm số hạt nhân **đã bị phân rã** bằng bao nhiêu phần trăm?',
                hintMd: 'Còn lại $2^{-2} = 25\\%$ $\\Rightarrow$ đã phân rã $100\\% - 25\\%$.',
                expectedAnswer: '75',
                solutionMd: '$\\frac{\\Delta N}{N_0} = 1 - 2^{-2} = 0{,}75 = \\mathbf{75\\%}$.',
              },
              {
                id: 'g12-ly-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Sau $12$ giờ, độ phóng xạ của một đồng vị giảm đi $8$ lần. Chu kì bán rã $T$ của đồng vị này bằng bao nhiêu giờ?',
                hintMd: '$2^{t/T} = 8 = 2^3 \\Rightarrow t/T = 3$.',
                expectedAnswer: '4',
                solutionMd: '$\\frac{12}{T} = 3 \\Rightarrow T = \\mathbf{4\\text{ giờ}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c4-l2-d2',
            typeName: 'Dạng 2: Xác định tuổi cổ vật ($^{14}\\text{C}$) & Tỉ số hạt nhân con/mẹ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dùng $t = T\\log_2(H_0/H)$ cho bài đo độ phóng xạ $^{14}\\text{C}$.',
              'Với tỉ số số hạt con $N_{\\text{con}} = \\Delta N$ trên số hạt mẹ còn lại $N$: $\\frac{N_{\\text{con}}}{N_{\\text{mẹ}}} = 2^{t/T} - 1$.',
            ],
            examplePromptMd: 'Một mẫu gỗ cổ có độ phóng xạ $^{14}\\text{C}$ bằng $25\\%$ so với mẫu gỗ tươi cùng khối lượng ($T = 5730$ năm). Tính tuổi của mẫu gỗ cổ.',
            exampleSolutionMd:
              '$\\frac{H}{H_0} = 0{,}25 = 2^{-2} \\Rightarrow t = 2T = 2 \\cdot 5730 = \\mathbf{11\\,460\\text{ năm}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chất phóng xạ $^{210}\\text{Po}$ có chu kì $T = 138$ ngày phân rã $\\alpha$ thành $^{206}\\text{Pb}$. Sau bao nhiêu ngày thì tỉ số số hạt nhân con $^{206}\\text{Pb}$ và số hạt mẹ $^{210}\\text{Po}$ còn lại bằng $7$?',
                hintMd: 'Giải $2^{t/T} - 1 = 7 \\Leftrightarrow 2^{t/T} = 8 \\Leftrightarrow t = 3T$.',
                expectedAnswer: '414',
                solutionMd: '$t = 3 \\cdot 138 = \\mathbf{414\\text{ ngày}}$.',
              },
              {
                id: 'g12-ly-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một mẫu đá cổ chứa $^{238}\\text{U}$ ($T = 4{,}5$ tỉ năm) và sản phẩm bền $^{206}\\text{Pb}$ với tỉ lệ số nguyên tử $N_{\\text{Pb}} / N_{\\text{U}} = 1$. Tuổi của mẫu đá bằng bao nhiêu tỉ năm?',
                hintMd: '$2^{t/T} - 1 = 1 \\Leftrightarrow 2^{t/T} = 2 \\Leftrightarrow t = T$.',
                expectedAnswer: '4.5',
                solutionMd: '$t = T = \\mathbf{4{,}5\\text{ tỉ năm}}$.',
              },
            ],
          },
          {
            id: 'g12-ly-c4-l2-d3',
            typeName: 'Dạng 3 (Nâng cao): Tính độ phóng xạ $H$ & Khối lượng hạt nhân con sinh ra',
            level: 'NANG_CAO',
            methodSteps: [
              'Đổi $T$ sang **giây** rồi tính $H = \\frac{\\ln 2}{T} \\cdot \\frac{m}{M} N_A$ (Bq).',
              'Khối lượng hạt nhân con $m_{\\text{con}} = \\frac{A_{\\text{con}}}{A_{\\text{mẹ}}}\\cdot m_0(1 - 2^{-t/T})$ (KHÔNG bằng $m_0 - m$!).',
            ],
            examplePromptMd: 'Ban đầu có $210\\text{ mg}$ $^{210}\\text{Po}$ ($T = 138$ ngày) phóng xạ $\\alpha$ thành $^{206}\\text{Pb}$. Sau $138$ ngày, khối lượng chì $^{206}\\text{Pb}$ tạo thành là bao nhiêu mg?',
            exampleSolutionMd:
              '$m_{\\text{Pb}} = \\frac{206}{210} \\cdot 210\\cdot(1 - 2^{-1}) = 206 \\cdot 0{,}5 = \\mathbf{103\\text{ mg}}$.',
            practiceItems: [
              {
                id: 'g12-ly-c4-l2-d3-p1',
                level: 'VAN_DUNG',
                promptMd: 'Cũng từ $210\\text{ mg}$ $^{210}\\text{Po}$ sau $276$ ngày ($2T$), khối lượng chì $^{206}\\text{Pb}$ tạo thành là bao nhiêu mg?',
                hintMd: '$m_{\\text{Pb}} = \\frac{206}{210}\\cdot 210\\cdot(1 - 2^{-2}) = 206 \\cdot 0{,}75$.',
                expectedAnswer: '154.5',
                solutionMd: '$m_{\\text{Pb}} = 206 \\cdot 0{,}75 = \\mathbf{154{,}5\\text{ mg}}$.',
              },
              {
                id: 'g12-ly-c4-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Một nguồn phóng xạ có $N = 10^{15}$ hạt nhân với chu kì bán rã $T = 693\\text{ s}$ (lấy $\\ln 2 \\approx 0{,}693$). Tính độ phóng xạ $H$ theo đơn vị TBq ($10^{12}\\text{ Bq}$).',
                hintMd: '$\\lambda = \\frac{0{,}693}{693} = 10^{-3}\\text{ s}^{-1} \\Rightarrow H = \\lambda N = 10^{12}\\text{ Bq}$.',
                expectedAnswer: '1',
                solutionMd: '$H = 10^{-3} \\cdot 10^{15} = 10^{12}\\text{ Bq} = \\mathbf{1\\text{ TBq}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TỈ SỐ CON/MẸ 5s',
          title: 'Công thức $N_{\\text{con}}/N_{\\text{mẹ}} = 2^{t/T} - 1$ giải tuổi cổ vật siêu tốc',
          standardTime: '2 phút',
          proTime: '15 giây',
          standardMd: 'Lập hai phương trình $N = N_0 2^{-t/T}$ và $\\Delta N = N_0(1 - 2^{-t/T})$ rồi mới chia.',
          proMd: 'Thuộc ngay **$\\frac{N_{\\text{con}}}{N_{\\text{mẹ}}} = 2^{t/T} - 1$** và **$\\frac{m_{\\text{con}}}{m_{\\text{mẹ}}} = \\frac{A_{\\text{con}}}{A_{\\text{mẹ}}}(2^{t/T} - 1)$**!',
          traps: [
            'Bẫy quên đổi chu kì $T$ (ngày, năm) sang **giây (s)** khi tính độ phóng xạ $H$ (Bq)!',
            'Bẫy đề hỏi phần **đã phân rã** nhưng lại tính phần **còn lại**!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-ly-c4-l2-qc1',
            questionMd: 'Tia phóng xạ nào sau đây KHÔNG bị lệch trong điện trường và từ trường?',
            options: ['Tia $\\alpha$', 'Tia $\\beta^-$', 'Tia $\\beta^+$', 'Tia $\\gamma$'],
            correctIdx: 3,
            explainMd: 'Tia $\\gamma$ là sóng điện từ năng lượng cao không mang điện nên không bị lệch trong điện từ trường.',
          },
        ],
      },
    ],
  },
]
