import type { CurriculumChapter } from '@/types/curriculum'

export const G12_SINH_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 — CHƯƠNG 1 ====================
  {
    id: 'g12-sinh-c1',
    grade: 12,
    semester: 1,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 1,
    titleKntt: 'Di truyền phân tử',
    titleCtst: 'Cơ sở phân tử của sự di truyền và biến dị',
    ctstRef: 'Chương 1 · CTST Sinh học 12',
    lessons: [
      {
        id: 'g12-sinh-c1-l1',
        lessonNumber: 1,
        titleKntt: 'DNA tái bản bán bảo toàn · Phiên mã – Dịch mã',
        titleCtst: 'DNA và cơ chế tái bản · Phiên mã, dịch mã & Mã di truyền',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Tái bản DNA:** Nguyên tắc **bổ sung ($A-T, G-C$)** và **bán bảo toàn**. Enzyme **DNA polymerase** chỉ tổng hợp mạch mới theo chiều **$5\' \\to 3\'$** (mạch khuôn $3\'\\to 5\'$ tổng hợp liên tục; mạch khuôn $5\'\\to 3\'$ gián đoạn tạo đoạn Okazaki, nối bởi **ligase**).',
          '**Phiên mã & Phiên mã ngược:** RNA polymerase tổng hợp mRNA chiều $5\'\\to 3\'$ từ mạch khuôn $3\'\\to 5\'$ ($A_{\\text{khuôn}} \\to U$). Virus HIV có enzyme **phiên mã ngược** (RNA $\\to$ DNA).',
          '**Mã di truyền & Dịch mã:** Mã bộ ba đọc liên tục trên mRNA chiều $5\'\\to 3\'$: $1$ mã mở đầu ($5\'\\text{AUG}3\'$ — Met), $3$ mã kết thúc ($\\text{UAA, UAG, UGA}$), tính thoái hóa, phổ biến và đặc hiệu.',
        ],
        formulas: [
          {
            label: 'Cấu trúc DNA & Tái bản k lần',
            latex: '$N = 2A + 2G;\\quad L = \\frac{N}{2}\\cdot 3{,}4\\text{ \\AA};\\quad H = 2A + 3G;\\quad N_{\\text{mt}} = N(2^k - 1)$',
            note: 'Sau $k$ lần tái bản tạo $2^k$ phân tử DNA con, luôn có đúng **$2$ mạch cũ** ban đầu!',
          },
          {
            label: 'Số amino acid trong chuỗi polypeptide hoàn chỉnh',
            latex: '$\\text{aa}_{\\text{tổng hợp}} = \\frac{N}{6} - 1;\\qquad \\text{aa}_{\\text{hoàn chỉnh}} = \\frac{N}{6} - 2$',
            note: 'Trừ $1$ bộ ba kết thúc (không mã hóa aa) và trừ thêm $1$ Met mở đầu khi hoàn chỉnh',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c1-l1-d1',
            typeName: 'Dạng 1: Tính số nucleotide, liên kết hydrogen & môi trường cung cấp khi tái bản DNA',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng $N = 2A + 2G$ (và $\\%A + \\%G = 50\\%$), $H = 2A + 3G = N + G$.',
              'Tái bản $k$ lần: $N_{\\text{mt}} = N(2^k - 1)$ và $A_{\\text{mt}} = A(2^k - 1)$.',
            ],
            examplePromptMd: 'Một gene dài $5100\\text{ \\AA}$ có $A = 20\\%$ tổng số nucleotide. Tính tổng số nucleotide $N$, số liên kết hydrogen $H$ và số nucleotide loại $G$ môi trường cung cấp khi gene tái bản $3$ lần.',
            exampleSolutionMd:
              '$N = \\frac{5100}{3{,}4} \\cdot 2 = 3000\\text{ nu}$. $A = T = 600$; $G = C = 900$.\n$H = 2(600) + 3(900) = \\mathbf{3900}$.\nTái bản $3$ lần: $G_{\\text{mt}} = 900(2^3 - 1) = 900 \\cdot 7 = \\mathbf{6300}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một đoạn DNA có $2400$ nucleotide, trong đó số nucleotide loại Adenine ($A$) bằng $500$. Số liên kết hydrogen của đoạn DNA này là bao nhiêu?',
                hintMd: '$G = N/2 - A = 1200 - 500 = 700$. Dùng $H = N + G$.',
                expectedAnswer: '3100',
                solutionMd: '$H = 2400 + 700 = \\mathbf{3100}$ liên kết hydrogen.',
              },
              {
                id: 'g12-sinh-c1-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một phân tử DNA đánh dấu đồng vị phóng xạ $^{15}\\text{N}$ trên cả $2$ mạch được chuyển sang môi trường chỉ chứa $^{14}\\text{N}$ và nhân đôi liên tiếp $4$ lần. Hỏi có bao nhiêu phân tử DNA con **chỉ chứa hoàn toàn $^{14}\\text{N}$**?',
                hintMd: 'Tổng tạo $2^4 = 16$ DNA con, luôn có đúng $2$ DNA lai ($^{15}\\text{N}-^{14}\\text{N}$), còn lại $16 - 2$ hoàn toàn $^{14}\\text{N}$.',
                expectedAnswer: '14',
                solutionMd: 'Số DNA hoàn toàn $^{14}\\text{N} = 2^4 - 2 = \\mathbf{14}$.',
              },
            ],
          },
          {
            id: 'g12-sinh-c1-l1-d2',
            typeName: 'Dạng 2: Xác định trình tự mRNA – Anticodon – Polypeptide & Đọc chiều $5\'\\to 3\'$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kiểm tra chiều mạch khuôn DNA phải là **$3\' \\to 5\'$** thì mới đọc trực tiếp mRNA chiều $5\' \\to 3\'$.',
              'Nếu gặp bộ ba kết thúc ($5\'\\text{UAA}3\',\\; 5\'\\text{UAG}3\',\\; 5\'\\text{UGA}3\'$) thì dịch mã dừng lại ngay!',
            ],
            examplePromptMd: 'Một phân tử mRNA trưởng thành dài $5100\\text{ \\AA}$ (vùng mã hóa liên tục) tham gia dịch mã tạo chuỗi polypeptide hoàn chỉnh có bao nhiêu amino acid?',
            exampleSolutionMd:
              'Số ribonucleotide $rN = \\frac{5100}{3{,}4} = 1500 \\Rightarrow$ số bộ ba $= 500$.\nChuỗi polypeptide hoàn chỉnh có $500 - 2 = \\mathbf{498}$ amino acid.',
            practiceItems: [
              {
                id: 'g12-sinh-c1-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một phân tử mRNA có $1200$ ribonucleotide tham gia dịch mã có $5$ ribosome trượt qua $1$ lần. Tổng số phân tử nước giải phóng (mỗi liên kết peptide tạo $1$ $\\ce{H2O}$) khi tổng hợp $5$ chuỗi sơ khai là bao nhiêu?',
                hintMd: 'Mỗi chuỗi sơ khai có $400 - 1 = 399$ aa $\\Rightarrow 398$ liên kết peptide $= 398\\ce{H2O}$. Nhân $5$.',
                expectedAnswer: '1990',
                solutionMd: 'Số $\\ce{H2O} = 5 \\cdot (\\frac{1200}{3} - 2) = 5 \\cdot 398 = \\mathbf{1990}$.',
              },
              {
                id: 'g12-sinh-c1-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trên $1$ mạch khuôn của gene có $A_1 = 200,\\; T_1 = 300,\\; G_1 = 400,\\; C_1 = 100$. Khi gene phiên mã $3$ lần thì môi trường cung cấp bao nhiêu ribonucleotide loại Uracil ($U$)?',
                hintMd: '$U_{\\text{mRNA}} = A_{\\text{khuôn}} = 200$. Nhân $3$ lần phiên mã.',
                expectedAnswer: '600',
                solutionMd: '$U_{\\text{mt}} = 3 \\cdot A_1 = 3 \\cdot 200 = \\mathbf{600}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'H = N + G (3s)',
          title: 'Rút gọn công thức liên kết Hydrogen & Bẫy thí nghiệm Meselson–Stahl',
          standardTime: '1 phút 30 giây',
          proTime: '10 giây',
          standardMd: 'Tìm riêng cả $A$ lẫn $G$ rồi thay vào $2A + 3G$.',
          proMd: 'Luôn nhớ **$H = N + G$**! Và trong thí nghiệm đồng vị $^{15}\\text{N} \\to ^{14}\\text{N}$, dù nhân đôi $k$ lần thì **số phân tử DNA lai luôn bằng đúng $2$** (từ $1$ DNA gốc)!',
          traps: [
            'Bẫy nhầm ký hiệu **C (Cytosine)** mới của GDPT 2018 với ký hiệu X cũ — SGK 2018 dùng chuẩn quốc tế **$A, T, G, C, U$**!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c1-l1-qc1',
            questionMd: 'Trong quá trình tái bản DNA, enzyme nào có chức năng nối các đoạn Okazaki thành mạch hoàn chỉnh?',
            options: ['DNA polymerase', 'RNA polymerase', 'DNA ligase', 'Helicase'],
            correctIdx: 2,
            explainMd: 'DNA ligase xúc tác hình thành liên kết phosphodiester nối các đoạn Okazaki.',
          },
        ],
      },
      {
        id: 'g12-sinh-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Điều hòa biểu hiện gene (Operon Lac) & Đột biến gene',
        titleCtst: 'Điều hòa biểu hiện gene & Đột biến gene',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Cấu trúc Operon Lac ở *E. coli*:** Gồm vùng khởi động **P**, vùng vận hành **O** và cụm $3$ gene cấu trúc **$Z, Y, A$** (gene điều hòa **lacI** nằm **NGOÀI** Operon!).',
          '**Cơ chế Operon Lac:** Không có Lactose $\\to$ protein ức chế bám vào **O** $\\to$ **tắt** phiên mã; Có Lactose (allolactose) $\\to$ làm biến đổi cấu hình protein ức chế không bám được **O** $\\to$ **bật** phiên mã $Z, Y, A$.',
          '**Đột biến điểm:** Thay thế $1$ cặp nu (ít ảnh hưởng nhất, trừ khi tạo mã kết thúc sớm); Mất/Thêm $1$ cặp nu gây **dịch khung đọc** làm thay đổi toàn bộ aa từ điểm đột biến trở về sau!',
        ],
        formulas: [
          {
            label: 'Biến đổi liên kết Hydrogen trong Đột biến điểm',
            latex: '$\\Delta H = \\pm 1\\text{ (thay }A-T \\leftrightarrow G-C\\text{)};\\quad \\Delta H = \\pm 2\\text{ (thêm/mất }A-T\\text{)};\\quad \\Delta H = \\pm 3\\text{ (thêm/mất }G-C\\text{)}$',
            note: 'Nhìn $\\Delta H$ và $\\Delta N$ chốt ngay dạng đột biến trong 5 giây!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c1-l2-d1',
            typeName: 'Dạng 1: Phân tích các trường hợp đột biến trong Operon Lac',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định vị trí bị đột biến: đột biến ở **P** $\\to$ mất phiên mã hoàn toàn; đột biến ở **O** hoặc **lacI** (mất chức năng ức chế) $\\to$ $Z, Y, A$ phiên mã liên tục ngay cả khi không có lactose!',
              'Lưu ý: gene điều hòa **lacI** phiên mã liên tục **bất kể có hay không có lactose**!',
            ],
            examplePromptMd: 'Nếu vùng vận hành **O** của Operon Lac bị đột biến làm protein ức chế không thể bám vào thì hoạt động của các gene cấu trúc $Z, Y, A$ sẽ như thế nào khi môi trường KHÔNG có lactose?',
            exampleSolutionMd:
              'Vì protein ức chế không bám được vào O nên RNA polymerase trượt qua bình thường $\\Rightarrow$ các gene $Z, Y, A$ **phiên mã liên tục ngay cả khi không có lactose**.',
            practiceItems: [
              {
                id: 'g12-sinh-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cấu trúc của một Operon Lac ở vi khuẩn *E. coli* gồm mấy thành phần chính (P, O và nhóm gene cấu trúc Z, Y, A)?',
                hintMd: 'Gồm $3$ vùng/thành phần: P, O và nhóm $Z, Y, A$ (KHÔNG tính gene điều hòa lacI!).',
                expectedAnswer: '3',
                solutionMd: 'Gồm **$3$** thành phần: vùng P, vùng O và nhóm gene cấu trúc $Z, Y, A$.',
              },
              {
                id: 'g12-sinh-c1-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khi có lactose, nếu gene $Z$ phiên mã $5$ lần thì gene $Y$ phiên mã bao nhiêu lần?',
                hintMd: 'Cả $3$ gene $Z, Y, A$ dùng chung một vùng P và tạo chung $1$ mRNA nên số lần phiên mã luôn bằng nhau!',
                expectedAnswer: '5',
                solutionMd: 'Gene $Y$ phiên mã đúng **$5$** lần (bằng gene $Z$ và $A$).',
              },
            ],
          },
          {
            id: 'g12-sinh-c1-l2-d2',
            typeName: 'Dạng 2: Xác định dạng đột biến điểm từ biến thiên $N, L, H$ & Tác nhân 5-BU',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nếu chiều dài $L$ không đổi $\\Rightarrow$ đột biến **thay thế** ($\\Delta H = +1$ là thay $A-T$ bằng $G-C$; $\\Delta H = -1$ là ngược lại).',
              'Tác nhân hóa học **5-BU (5-bromouracil)** gây thay thế $A-T \\to G-C$ sau tối thiểu $3$ lần tái bản.',
            ],
            examplePromptMd: 'Một gene có $A = 400,\\; G = 600$ bị đột biến điểm thành allele $a$ có chiều dài không đổi nhưng số liên kết hydrogen tăng thêm $1$ (thành $2601$). Tính số nucleotide loại $A$ và $G$ của allele $a$.',
            exampleSolutionMd:
              'Chiều dài không đổi, $H$ tăng $1 \\Rightarrow$ thay $1$ cặp $A-T$ bằng $1$ cặp $G-C$.\nVậy allele $a$ có $A = T = \\mathbf{399}$ và $G = C = \\mathbf{601}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Gene $B$ có $2400$ nucleotide và $3100$ liên kết hydrogen bị đột biến điểm thành allele $b$ có $2398$ nucleotide và $3097$ liên kết hydrogen. Allele $b$ có bao nhiêu nucleotide loại $G$?',
                hintMd: 'Giảm $2$ nu ($1$ cặp) và giảm $3$ liên kết H $\\Rightarrow$ mất $1$ cặp $G-C$. Ban đầu $G = H - N = 700$.',
                expectedAnswer: '699',
                solutionMd: '$G_B = 3100 - 2400 = 700$; mất $1$ cặp $G-C \\Rightarrow G_b = \\mathbf{699}$.',
              },
              {
                id: 'g12-sinh-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một đột biến thay thế $1$ cặp nu ở bộ ba thứ $15$ của vùng mã hóa làm xuất hiện mã kết thúc sớm $5\'\\text{UAA}3\'$. Chuỗi polypeptide sơ khai do gene đột biến tổng hợp có bao nhiêu amino acid?',
                hintMd: 'Bộ ba thứ $15$ là mã kết thúc (không mã hóa aa), nên chỉ dịch mã từ bộ ba số $1$ đến bộ ba số $14$!',
                expectedAnswer: '14',
                solutionMd: 'Chuỗi polypeptide sơ khai chỉ có **$14$** amino acid.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY lacI NGOÀI OPERON',
          title: 'Không bao giờ dính bẫy "Gene điều hòa nằm trong Operon Lac"',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Đọc lướt rồi chọn nhầm gene điều hòa lacI là một phần của Operon Lac.',
          proMd: 'Nhớ chắc: **lacI nằm NGOÀI Operon Lac**, có vùng khởi động riêng và **luôn phiên mã tạo protein ức chế dù có hay không có lactose**!',
          traps: [
            'Bẫy: Đột biến thay thế $1$ cặp nucleotide có thể **KHÔNG làm thay đổi amino acid nào** (đột biến đồng nghĩa, nhờ tính thoái hóa của mã di truyền)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c1-l2-qc1',
            questionMd: 'Trong mô hình Operon Lac, chất cảm ứng (allolactose) tác động trực tiếp lên thành phần nào?',
            options: ['Vùng khởi động P', 'Vùng vận hành O', 'Protein ức chế do gene lacI tạo ra', 'Enzyme RNA polymerase'],
            correctIdx: 2,
            explainMd: 'Allolactose liên kết với protein ức chế làm biến đổi cấu hình không gian khiến nó không bám được vào vùng O.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 2 ====================
  {
    id: 'g12-sinh-c2',
    grade: 12,
    semester: 1,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 2,
    titleKntt: 'Di truyền nhiễm sắc thể',
    titleCtst: 'Nhiễm sắc thể và các quy luật di truyền',
    ctstRef: 'Chương 2 · CTST Sinh học 12',
    lessons: [
      {
        id: 'g12-sinh-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Cấu trúc siêu hiển vi NST & Đột biến cấu trúc NST',
        titleCtst: 'Nhiễm sắc thể & Đột biến cấu trúc NST',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Các mức xoắn NST ở sinh vật nhân thực:** Nucleosome (DNA quấn $1{,}75$ vòng quanh $8$ phân tử histone) $\\to$ Sợi cơ bản ($10\\text{ nm}$) $\\to$ Sợi nhiễm sắc ($30\\text{ nm}$) $\\to$ Vùng xếp cuộn ($300\\text{ nm}$) $\\to$ Chromatid ($700\\text{ nm}$).',
          '**4 dạng Đột biến cấu trúc NST:** **Mất đoạn** (giảm gene, gây chết — hội chứng tiếng mèo kêu mất đoạn NST số $5$; ứng dụng loại bỏ gene xấu); **Lặp đoạn** (tăng cường độ biểu hiện tính trạng, tạo nguyên liệu tiến hóa); **Đảo đoạn** (không đổi số lượng gene, góp phần hình thành loài mới); **Chuyển đoạn** (giữa các NST không tương đồng — chuyển đoạn NST $9$ và $22$ gây ung thư máu ác tính).',
        ],
        formulas: [
          {
            label: 'Sơ đồ nhận diện 4 dạng Đột biến cấu trúc NST',
            latex: '$\\text{Mất (giảm gene)};\\; \\text{Lặp (tăng gene)};\\; \\text{Đảo (đổi trật tự)};\\; \\text{Chuyển (đổi nhóm liên kết)}$',
            note: 'Chỉ có **Chuyển đoạn giữa 2 NST khác cặp** mới làm thay đổi nhóm gene liên kết!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c2-l1-d1',
            typeName: 'Dạng 1: Phân biệt 4 dạng đột biến cấu trúc NST từ trình tự gene & Hậu quả thực tiễn',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh chuỗi kí tự $ABCDEFGH$ trước và sau đột biến để đọc ngay dạng mất/lặp/đảo/chuyển.',
              'Gắn liền ví dụ kinh điển SGK (mất đoạn NST 5, lặp đoạn enzyme amylase đại mạch, chuyển đoạn 22–9).',
            ],
            examplePromptMd: 'Một NST có trình tự các gene $ABCDEFG\\bullet H$ bị đột biến thành $ABEDCFG\\bullet H$. Đây là dạng đột biến nào và có làm thay đổi số lượng gene trên NST không?',
            exampleSolutionMd:
              'Đoạn $CDE$ quay ngược $180^\\circ$ thành $EDC \\Rightarrow$ **Đột biến đảo đoạn** (ngoài tâm động). **KHÔNG** làm thay đổi số lượng gene trên NST.',
            practiceItems: [
              {
                id: 'g12-sinh-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ở người, đột biến mất đoạn nhỏ trên cánh ngắn NST số $5$ gây ra hội chứng gì? (Nhập số NST bị mất đoạn).',
                hintMd: 'Hội chứng tiếng mèo kêu (Cri-du-chat) do mất đoạn NST số $5$.',
                expectedAnswer: '5',
                solutionMd: 'Mất đoạn NST số **$5$** gây hội chứng tiếng mèo kêu.',
              },
              {
                id: 'g12-sinh-c2-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Cơ thể dị hợp tử về một chuyển đoạn tương hỗ giữa 2 NST khác cặp có khả năng tạo ra giao tử bình thường (chứa cả 2 NST không đột biến) chiếm tỉ lệ bao nhiêu phần trăm theo lý thuyết phân li ngẫu nhiên?',
                hintMd: 'Mỗi cặp chọn 1 NST bình thường với xác suất $1/2$: $\\frac{1}{2} \\cdot \\frac{1}{2} = 25\\%$.',
                expectedAnswer: '25',
                solutionMd: 'Tỉ lệ giao tử bình thường $= \\frac{1}{2} \\cdot \\frac{1}{2} = \\mathbf{25\\%}$ (tương ứng giảm $50\\%$ khả năng sinh sản vì có $25\\%$ giao tử mang đủ 2 NST chuyển đoạn cân bằng và $50\\%$ giao tử mất cân bằng).',
              },
            ],
          },
          {
            id: 'g12-sinh-c2-l1-d2',
            typeName: 'Dạng 2: Ứng dụng Đột biến mất đoạn lập bản đồ vị trí gene trên NST',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nếu mất đoạn làm biểu hiện tính trạng lặn của gene nào thì gene đó chắc chắn nằm trên đúng đoạn bị mất!',
              'Tìm phần giao nhau giữa các đoạn mất để định vị chính xác từng gene.',
            ],
            examplePromptMd: 'Xét $1$ NST chứa $4$ gene $A, B, C, D$. Mất đoạn $1$ mất $A, B$; mất đoạn $2$ mất $B, C$; mất đoạn $3$ mất $C, D$. Sắp xếp trật tự $4$ gene trên NST.',
            exampleSolutionMd:
              '$B$ chung đoạn $1, 2$ nên ở giữa $A$ và $C$; $C$ chung đoạn $2, 3$ nên ở giữa $B$ và $D \\Rightarrow$ Trật tự là **$A - B - C - D$** (hoặc ngược lại).',
            practiceItems: [
              {
                id: 'g12-sinh-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong $4$ dạng đột biến cấu trúc NST (mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn), có bao nhiêu dạng có thể làm thay đổi **hàm lượng DNA trong nhân tế bào**?',
                hintMd: 'Chỉ mất đoạn (giảm DNA) và lặp đoạn (tăng DNA) làm thay đổi hàm lượng DNA trong nhân; đảo đoạn và chuyển đoạn tương hỗ không đổi tổng DNA nhân.',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** dạng làm đổi hàm lượng DNA nhân tế bào: mất đoạn và lặp đoạn.',
              },
              {
                id: 'g12-sinh-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Ở người, một đoạn NST số $1$ bị đứt và gắn sang NST số $3$ (chuyển đoạn không tương hỗ). Số lượng NST trong tế bào lưỡng bội ($2n = 46$) của người này bằng bao nhiêu?',
                hintMd: 'Đột biến cấu trúc NST không làm thay đổi số lượng NST ($2n$ vẫn là $46$).',
                expectedAnswer: '46',
                solutionMd: 'Số lượng NST không đổi, vẫn bằng **$46$**.',
              },
            ],
          },
        ],
        trick: {
          tag: '4 TỪ KHÓA CẤU TRÚC',
          title: 'Ghép 4 dạng Đột biến cấu trúc với 4 dấu hiệu độc nhất',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Nhầm lẫn tác dụng giữa lặp đoạn, đảo đoạn và chuyển đoạn.',
          proMd: '**Mất** $\\to$ loại gene xấu / mèo kêu; **Lặp** $\\to$ tăng amylase bia đại mạch; **Đảo** $\\to$ hình thành loài mới / không đổi số gene; **Chuyển** $\\to$ đổi nhóm gene liên kết / ung thư máu NST 22!',
          traps: [
            'Bẫy nói "Đảo đoạn làm thay đổi nhóm gene liên kết" — **SAI**! Đảo đoạn xảy ra trên cùng $1$ NST nên không đổi nhóm gene liên kết.',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c2-l1-qc1',
            questionMd: 'Dạng đột biến cấu trúc NST nào sau đây được ứng dụng để tăng hoạt tính enzyme amylase ở lúa đại mạch phục vụ công nghiệp sản xuất bia?',
            options: ['Mất đoạn', 'Lặp đoạn', 'Đảo đoạn', 'Chuyển đoạn'],
            correctIdx: 1,
            explainMd: 'Lặp đoạn làm tăng số bản sao gene tổng hợp enzyme amylase ở đại mạch.',
          },
        ],
      },
      {
        id: 'g12-sinh-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Đột biến số lượng NST: Lệch bội & Đa bội (Tự đa bội, Dị đa bội)',
        titleCtst: 'Đột biến số lượng nhiễm sắc thể',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Lệch bội (dị bội):** Thay đổi số lượng ở $1$ hoặc một vài cặp NST: Thể một ($2n-1$, vd Turner XO), Thể ba ($2n+1$, vd Down $3$ NST số $21$, Klinefelter XXY, Siêu nữ XXX). Cơ chế: $1$ cặp NST **không phân li** trong giảm phân hoặc nguyên phân.',
          '**Đa bội:** Tăng nguyên lần số bộ NST đơn bội ($>2n$). **Tự đa bội** ($3n, 4n$ — dưa hấu không hạt $3n$ bất thụ, củ cải $4n$ to khỏe); **Dị đa bội** ($2n_A + 2n_B$ — lai xa kèm đa bội hóa, hữu thụ!).',
          '**Quy tắc viết giao tử thể tứ bội ($4n$):** Dùng **hình chữ nhật/tứ giác** $4$ đỉnh lấy $6$ cạnh + đường chéo (vd: $AAaa \\to \\frac{1}{6}AA : \\frac{4}{6}Aa : \\frac{1}{6}aa$).',
        ],
        formulas: [
          {
            label: 'Giao tử Thể ba (2n+1) & Thể tứ bội (4n)',
            latex: '$AAa \\to \\frac{1}{6}AA : \\frac{2}{6}Aa : \\frac{2}{6}A : \\frac{1}{6}a;\\qquad AAaa \\to \\frac{1}{6}AA : \\frac{4}{6}Aa : \\frac{1}{6}aa$',
            note: 'Cực hay ra phép lai tính tỉ lệ cây thân thấp/hoa trắng ($aaaa$ hoặc $aaa$) ở THPT 2027!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c2-l2-d1',
            typeName: 'Dạng 1: Xác định số NST của Thể một, Thể ba, Đa bội & Nhận diện hội chứng ở người',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tìm bộ đơn bội $n$ từ $2n$. Tính ngay $2n-1,\\; 2n+1,\\; 3n,\\; 4n$.',
              'Số loại thể ba tối đa trong một loài có $2n$ NST bằng đúng $n$ (số cặp NST).',
            ],
            examplePromptMd: 'Ở cà độc dược có bộ NST $2n = 24$. Xác định số NST trong tế bào sinh dưỡng của thể một, thể ba, thể tam bội và số loại thể ba tối đa có thể xuất hiện.',
            exampleSolutionMd:
              '$n = 12$. Thể một $= 23$; Thể ba $= 25$; Thể tam bội ($3n$) $= 36$; Số loại thể ba tối đa $= n = \\mathbf{12}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ở lúa nước $2n = 24$, tế bào sinh dưỡng của thể tứ bội ($4n$) có bao nhiêu NST?',
                hintMd: '$n = 12 \\Rightarrow 4n = 4 \\cdot 12$.',
                expectedAnswer: '48',
                solutionMd: 'Thể tứ bội có $4n = \\mathbf{48}$ NST.',
              },
              {
                id: 'g12-sinh-c2-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Lai loài $A$ ($2n_A = 18$) với loài $B$ ($2n_B = 18$) rồi đa bội hóa con lai tạo thể song nhị bội (dị đa bội) hữu thụ. Bộ NST trong tế bào sinh dưỡng của thể song nhị bội này là bao nhiêu?',
                hintMd: 'Bộ NST song nhị bội $= 2n_A + 2n_B = 18 + 18$.',
                expectedAnswer: '36',
                solutionMd: 'Số NST $= 2n_A + 2n_B = 18 + 18 = \\mathbf{36}$ (cây cải bắp – củ cải *Raphanobrassica*).',
              },
            ],
          },
          {
            id: 'g12-sinh-c2-l2-d2',
            typeName: 'Dạng 2: Phép lai Thể tứ bội ($4n$) & Thể ba ($2n+1$)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Viết tỉ lệ giao tử bằng quy tắc hình tứ giác ($4n$) hoặc tam giác ($3n / 2n+1$).',
              'Tính nhanh tỉ lệ kiểu hình lặn ($aaaa = \\text{tỉ lệ }aa \\times \\text{tỉ lệ }aa$), rồi lấy $1 - \\text{lặn}$ ra kiểu hình trội!',
            ],
            examplePromptMd: 'Cho cây tứ bội kiểu gene $AAaa$ tự thụ phấn (giảm phân tạo giao tử $2n$ hữu thụ, trội hoàn toàn). Tính tỉ lệ kiểu hình thân cao ($A-$) và thân thấp ($aaaa$) ở đời con.',
            exampleSolutionMd:
              'Mỗi bên $AAaa$ cho $\\frac{1}{6}aa \\Rightarrow$ tỉ lệ thân thấp $aaaa = \\frac{1}{6} \\cdot \\frac{1}{6} = \\mathbf{\\frac{1}{36}}$.\nTỉ lệ thân cao ($A-$) $= 1 - \\frac{1}{36} = \\mathbf{\\frac{35}{36}}$ (tỉ lệ $35:1$).',
            practiceItems: [
              {
                id: 'g12-sinh-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Lai hai cây tứ bội $AAaa \\times Aaaa$. Tỉ lệ kiểu hình lặn $aaaa$ ở đời con bằng bao nhiêu (làm tròn 2 chữ số thập phân)?',
                hintMd: '$AAaa$ cho $\\frac{1}{6}aa$; $Aaaa$ cho $\\frac{1}{2}aa$. Nhân lại $= \\frac{1}{12}$.',
                expectedAnswer: '0.08',
                solutionMd: '$aaaa = \\frac{1}{6} \\cdot \\frac{1}{2} = \\frac{1}{12} \\approx \\mathbf{0{,}08}$ (tỉ lệ $11\\text{ trội} : 1\\text{ lặn}$).',
              },
              {
                id: 'g12-sinh-c2-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cây thể ba $Aaa$ tự thụ phấn (hạt phấn $n+1$ bất thụ, noãn $n+1$ vẫn thụ tinh bình thường!). Tính tỉ lệ kiểu hình lặn ($aa + aaa$) ở đời con (làm tròn 2 chữ số thập phân).',
                hintMd: 'Noãn (♀) cho $\\frac{1}{6}A : \\frac{2}{6}a : \\frac{2}{6}Aa : \\frac{1}{6}aa$ (lặn $a + aa = \\frac{3}{6} = \\frac{1}{2}$). Hạt phấn (♂) chỉ dùng giao tử $n$: $\\frac{1}{3}A : \\frac{2}{3}a$ (lặn $= \\frac{2}{3}$)!',
                expectedAnswer: '0.33',
                solutionMd: 'Tỉ lệ lặn $= \\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3} \\approx \\mathbf{0{,}33}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TỈ LỆ TỨ BỘI 5s',
          title: 'Thuộc 3 tỉ lệ vàng Tứ bội không cần kẻ bảng Punnett 36 ô!',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Kẻ khung Punnett $3 \\times 3$ nhân phân số rồi cộng từng kiểu gene trội dễ nhầm.',
          proMd: 'Chỉ tính đúng **1 ô lặn $aaaa$**: $AAaa \\times AAaa \\to \\mathbf{35:1}$; $AAaa \\times Aaaa \\to \\mathbf{11:1}$; $Aaaa \\times Aaaa \\to \\mathbf{3:1}$!',
          traps: [
            'Bẫy quên đọc điều kiện **"hạt phấn $(n+1)$ không có khả năng thụ tinh"** ở bài Thể ba — phải loại sạch giao tử $n+1$ ở bên bố và chia lại tổng tỉ lệ về $1$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c2-l2-qc1',
            questionMd: 'Hội chứng Down ở người ($2n + 1 = 47$) xảy ra do sự có mặt của $3$ chiếc NST ở cặp số mấy?',
            options: ['Cặp NST số 18', 'Cặp NST số 21', 'Cặp NST số 23 (giới tính)', 'Cặp NST số 5'],
            correctIdx: 1,
            explainMd: 'Hội chứng Down là thể ba ở cặp NST thường số $21$ (trisomy 21).',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 3 ====================
  {
    id: 'g12-sinh-c3',
    grade: 12,
    semester: 1,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 3,
    titleKntt: 'Mở rộng học thuyết di truyền nhiễm sắc thể',
    titleCtst: 'Các quy luật di truyền & Di truyền ngoài nhân',
    ctstRef: 'Chương 3 · CTST Sinh học 12',
    lessons: [
      {
        id: 'g12-sinh-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Quy luật Mendel · Tương tác gene & Biến dị tổ hợp',
        titleCtst: 'Di truyền học Mendel & Mở rộng học thuyết Mendel',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Phân li & Phân li độc lập (Mendel):** Tách riêng từng cặp tính trạng rồi **nhân xác suất** để giải bài toán nhiều cặp gene ($n$ cặp dị hợp tự thụ $\\to 3^n$ kiểu gene, $2^n$ kiểu hình).',
          '**Tương tác giữa các gene không allele (Tương tác bổ sung / cộng gộp):** Nhận diện bằng tổng số tổ hợp $= 16$ cho **1 tính trạng duy nhất** ($9:7$, $9:6:1$, $9:3:3:1$, $15:1$, $1:4:6:4:1$).',
          '**Tác động đa hiệu:** $1$ gene quy định nhiều tính trạng (vd: đột biến HbS gây hồng cầu hình liềm kèm suy tim, tổn thương thận, não).',
        ],
        formulas: [
          {
            label: 'Nhân xác suất các cặp gene độc lập',
            latex: '$P(\\text{tổ hợp}) = P_1 \\cdot P_2 \\cdots P_k;\\qquad \\text{Số kiểu gene } (AaBb\\times AaBb) = 3^2 = 9$',
            note: 'Với tương tác cộng gộp $k$ cặp dị hợp: số kiểu hình $= 2k + 1$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c3-l1-d1',
            typeName: 'Dạng 1: Tách từng cặp gene giải nhanh Phân li độc lập (Nhiều cặp tính trạng)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tách phép lai lớn thành từng phép lai đơn ($A$, $B$, $D$...).',
              'Tính tỉ lệ kiểu gene/kiểu hình từng cặp rồi nhân lại.',
            ],
            examplePromptMd: 'Xét phép lai $P: AaBbDd \\times AaBBDd$ (các gene phân li độc lập, trội hoàn toàn). Tính tỉ lệ đời con có kiểu hình mang $2$ tính trạng trội và $1$ tính trạng lặn.',
            exampleSolutionMd:
              'Tách cặp: $Aa\\times Aa \\to \\frac{3}{4}A- : \\frac{1}{4}aa$; $Bb\\times BB \\to 100\\% B-$; $Dd\\times Dd \\to \\frac{3}{4}D- : \\frac{1}{4}dd$.\nVì $B-$ luôn trội ($100\\%$), để có $2$ trội $1$ lặn thì $(A, D)$ phải có $1$ trội $1$ lặn:\n$P = 1 \\cdot \\left(\\frac{3}{4}\\cdot\\frac{1}{4} + \\frac{1}{4}\\cdot\\frac{3}{4}\\right) = \\frac{6}{16} = \\mathbf{\\frac{3}{8}} = 37{,}5\\%$.',
            practiceItems: [
              {
                id: 'g12-sinh-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Phép lai $AaBbDd \\times AaBbdd$ (phân li độc lập) tạo ra tối đa bao nhiêu loại kiểu gene ở đời con?',
                hintMd: 'Nhân số kiểu gene từng cặp: $3 \\cdot 3 \\cdot 2$.',
                expectedAnswer: '18',
                solutionMd: 'Số kiểu gene $= 3 \\cdot 3 \\cdot 2 = \\mathbf{18}$.',
              },
              {
                id: 'g12-sinh-c3-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Ở phép lai $AaBbDd \\times AaBbDd$, tỉ lệ đời con có đúng $3$ allele trội trong kiểu gene bằng bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Số tổ hợp $= 4^3 = 64$; số cách chọn $3$ allele trội trong $6$ vị trí là $C_6^3 = 20 \\Rightarrow 20/64$.',
                expectedAnswer: '31.25',
                solutionMd: '$\\frac{C_6^3}{64} = \\frac{20}{64} = 0{,}3125 = \\mathbf{31{,}25\\%}$.',
              },
            ],
          },
          {
            id: 'g12-sinh-c3-l1-d2',
            typeName: 'Dạng 2: Nhận diện & Tính tỉ lệ Tương tác bổ sung ($9:7$, $9:6:1$) và Cộng gộp',
            level: 'VAN_DUNG',
            methodSteps: [
              'Thấy $1$ tính trạng phân li $9:7$ $\\Rightarrow$ $A-B-$ quy định đỏ, các kiểu còn lại ($A-bb, aaB-, aabb$) quy định trắng.',
              'Với cộng gộp: chiều cao $= h_{\\min} + k \\cdot d$ ($k$ là số allele trội).',
            ],
            examplePromptMd: 'Màu hoa đậu thơm do $2$ cặp gene $A,a$ và $B,b$ phân li độc lập tương tác bổ sung ($A-B-$: đỏ; còn lại: trắng). Lai $AaBb \\times Aabb$, tính tỉ lệ hoa đỏ ở đời con.',
            exampleSolutionMd:
              '$A-B- = \\frac{3}{4} \\cdot \\frac{1}{2} = \\mathbf{\\frac{3}{8}} = 37{,}5\\%$ hoa đỏ (và $62{,}5\\%$ hoa trắng).',
            practiceItems: [
              {
                id: 'g12-sinh-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chiều cao cây do $3$ cặp gene cộng gộp $Aa, Bb, Dd$ quy định: cây thấp nhất ($aabbdd$) cao $100\\text{ cm}$, mỗi allele trội làm cây cao thêm $10\\text{ cm}$. Lai $AaBbDd \\times AaBbDd$ cho tỉ lệ cây cao $130\\text{ cm}$ chiếm bao nhiêu phần trăm?',
                hintMd: 'Cao $130\\text{ cm}$ ứng với đúng $3$ allele trội $= C_6^3 / 64 = 20/64$.',
                expectedAnswer: '31.25',
                solutionMd: 'Cây cao $130\\text{ cm}$ có $3$ allele trội $\\Rightarrow \\frac{C_6^3}{64} = \\mathbf{31{,}25\\%}$.',
              },
              {
                id: 'g12-sinh-c3-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong tương tác bổ sung $9$ đỏ ($A-B-$) : $7$ trắng, lấy ngẫu nhiên $1$ cây hoa đỏ ở $F_2$ (từ $AaBb \\times AaBb$). Xác suất thu được cây hoa đỏ **thuần chủng ($AABB$)** bằng bao nhiêu (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Trong $9$ phần $A-B-$ chỉ có $1$ phần $AABB \\Rightarrow 1/9$.',
                expectedAnswer: '0.11',
                solutionMd: '$P = \\frac{1}{9} \\approx \\mathbf{0{,}11}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'TỔ HỢP C(n,k) 10s',
          title: 'Dùng $C_{2m}^k / 4^m$ tính nhanh bài toán số allele trội (Cộng gộp)',
          standardTime: '3 phút',
          proTime: '15 giây',
          standardMd: 'Liệt kê từng kiểu gene có $3$ allele trội ($AABbdd, AaBbDd, ...$) rất dễ sót trường hợp.',
          proMd: 'Khi tự thụ $m$ cặp dị hợp ($AaBbDd \\times AaBbDd$, $m=3$), tỉ lệ kiểu gene có đúng **$k$ allele trội** luôn bằng **$\\frac{C_{2m}^k}{4^m}$**!',
          traps: [
            'Bẫy nhìn tỉ lệ $3:1$ ở lai phân tích $AaBb \\times aabb$ mà tưởng $1$ cặp gene — đó là tỉ lệ lai phân tích kinh điển của tương tác bổ sung **$9:7$** ($1\\text{ đỏ} : 3\\text{ trắng}$)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c3-l1-qc1',
            questionMd: 'Phép lai $P: AaBb \\times aabb$ thu được tỉ lệ kiểu hình $1$ hoa đỏ : $3$ hoa trắng. Tính trạng màu hoa di truyền theo quy luật nào?',
            options: [
              'Phân li độc lập $2$ tính trạng',
              'Tương tác bổ sung $9:7$',
              'Liên kết gene hoàn toàn',
              'Di truyền ngoài nhân',
            ],
            correctIdx: 1,
            explainMd: 'Tỉ lệ lai phân tích $1:3$ ($4$ tổ hợp cho $1$ tính trạng) là dấu hiệu chuẩn của tương tác bổ sung $9:7$.',
          },
        ],
      },
      {
        id: 'g12-sinh-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Liên kết – Hoán vị gene ($f$) · Di truyền giới tính & Ngoài nhân',
        titleCtst: 'Liên kết gene, Hoán vị gene, Di truyền liên kết giới tính & Ngoài nhân',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Hoán vị gene (Morgan):** Do trao đổi chéo giữa $2$ chromatid khác nguồn ở kì đầu giảm phân I; tần số hoán vị **$f \\le 50\\%$** ($1\\% = 1\\text{ cM}$ lập bản đồ di truyền). Giao tử liên kết $= \\frac{1-f}{2}$; giao tử hoán vị $= \\frac{f}{2}$.',
          '**Công thức vàng 4 kiểu hình khi dị hợp 2 cặp lai nhau:** Luôn có **$A-B- = 0{,}5 + \\frac{ab}{ab}$** và **$A-bb = aaB- = 0{,}25 - \\frac{ab}{ab}$**!',
          '**Liên kết giới tính & Ngoài nhân:** Gene trên $X$ (không có trên $Y$): di truyền **chéo** (máu khó đông, mù màu ở người; mắt trắng ruồi giấm); Gene trong ti thể/lục lạp: di truyền **theo dòng mẹ** ($100\\%$ giống mẹ, kết quả lai thuận nghịch khác nhau).',
        ],
        formulas: [
          {
            label: 'Công thức vàng Hoán vị gene (Dị hợp 2 cặp × Dị hợp 2 cặp)',
            latex: '$A-B- = 0{,}5 + \\frac{ab}{ab};\\qquad A-bb = aaB- = 0{,}25 - \\frac{ab}{ab}$',
            note: 'Áp dụng cho MỌI trường hợp (hoán vị $1$ bên hay $2$ bên, đều hay chéo)!',
          },
          {
            label: 'Giao tử liên kết & hoán vị',
            latex: '$\\text{GT liên kết} = \\frac{1 - f}{2};\\qquad \\text{GT hoán vị} = \\frac{f}{2}$',
            note: 'Nhớ: ruồi giấm đực (♂) **KHÔNG có hoán vị gene** ($f = 0$)!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c3-l2-d1',
            typeName: 'Dạng 1: Tính tần số hoán vị gene $f$ & Tỉ lệ kiểu hình đời con',
            level: 'VAN_DUNG',
            methodSteps: [
              'Từ kiểu hình lặn $\\frac{ab}{ab} = ab_{\\text{đực}} \\cdot ab_{\\text{cái}}$, suy ra giao tử $ab$ mỗi bên.',
              'Nếu $ab > 0{,}25$ thì $ab$ là giao tử liên kết ($\\frac{1-f}{2}$, kiểu gene dị hợp đều $\\frac{AB}{ab}$); nếu $ab < 0{,}25$ thì $ab$ là giao tử hoán vị ($\\frac{f}{2}$, dị hợp chéo $\\frac{Ab}{aB}$)!',
            ],
            examplePromptMd: 'Cho cây $\\frac{AB}{ab}$ tự thụ phấn với tần số hoán vị $f = 20\\%$ ở cả hai giới. Tính tỉ lệ kiểu hình $A-B-$ và $A-bb$ ở đời con.',
            exampleSolutionMd:
              'Giao tử liên kết $AB = ab = \\frac{1 - 0{,}2}{2} = 0{,}4 \\Rightarrow \\frac{ab}{ab} = 0{,}4^2 = 0{,}16$.\nÁp công thức vàng: $A-B- = 0{,}5 + 0{,}16 = \\mathbf{66\\%}$; $A-bb = 0{,}25 - 0{,}16 = \\mathbf{9\\%}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cơ thể có kiểu gene $\\frac{Ab}{aB}$ giảm phân với tần số hoán vị $f = 30\\%$. Tỉ lệ loại giao tử $AB$ tạo ra bằng bao nhiêu phần trăm?',
                hintMd: '$AB$ là giao tử hoán vị $= f / 2$.',
                expectedAnswer: '15',
                solutionMd: '$AB = \\frac{30\\%}{2} = \\mathbf{15\\%}$.',
              },
              {
                id: 'g12-sinh-c3-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Ở ruồi giấm, lai ♀$\\frac{AB}{ab} \\times$ ♂$\\frac{AB}{ab}$ với tần số hoán vị ở ruồi cái $f = 20\\%$ (ruồi đực không hoán vị). Tính tỉ lệ ruồi $A-B-$ ở đời con (%).',
                hintMd: 'Ruồi cái cho $ab = 0{,}4$; ruồi đực không hoán vị cho $ab = 0{,}5 \\Rightarrow \\frac{ab}{ab} = 0{,}2$. Dùng $A-B- = 0{,}5 + 0{,}2$.',
                expectedAnswer: '70',
                solutionMd: '$\\frac{ab}{ab} = 0{,}4 \\cdot 0{,}5 = 0{,}2 \\Rightarrow A-B- = 0{,}5 + 0{,}2 = \\mathbf{70\\%}$.',
              },
            ],
          },
          {
            id: 'g12-sinh-c3-l2-d2',
            typeName: 'Dạng 2: Di truyền liên kết giới tính (Ruồi giấm, Người) & Kết hợp Hoán vị gene',
            level: 'NANG_CAO',
            methodSteps: [
              'Tách riêng cặp NST thường (có hoán vị) và cặp NST giới tính ($X^D X^d \\times X^D Y$).',
              'Nhân xác suất hai hệ NST độc lập với nhau!',
            ],
            examplePromptMd: 'Ở người, bệnh máu khó đông do gene lặn $a$ trên $X$ quy định. Mẹ bình thường mang gene bệnh ($X^A X^a$) kết hôn bố bình thường ($X^A Y$). Xác suất sinh con trai bị bệnh là bao nhiêu phần trăm?',
            exampleSolutionMd:
              '$X^A X^a \\times X^A Y \\to \\frac{1}{4}X^A X^A : \\frac{1}{4}X^A X^a : \\frac{1}{4}X^A Y : \\frac{1}{4}X^a Y$.\nXác suất sinh con trai bị bệnh ($X^a Y$) là **$\\mathbf{25\\%}$** (nếu hỏi "trong số con trai" thì là $50\\%$!).',
            practiceItems: [
              {
                id: 'g12-sinh-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ở ruồi giấm, xét phép lai ♀$\\frac{AB}{ab}X^D X^d \\times$ ♂$\\frac{AB}{ab}X^D Y$ ($f = 20\\%$ ở cái). Tính tỉ lệ ruồi cái mang $3$ tính trạng trội ($A-B-D-$) ở đời con (%).',
                hintMd: '$A-B- = 70\\%$ (từ bài trên); ruồi cái trội $X^D X^- = 50\\%$ tổng đời con. Nhân lại!',
                expectedAnswer: '35',
                solutionMd: 'Tỉ lệ $= 0{,}7 \\cdot 0{,}5 = 0{,}35 = \\mathbf{35\\%}$.',
              },
              {
                id: 'g12-sinh-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Ở cây hoa phấn (*Mirabilis jalapa*), màu lá di truyền theo dòng mẹ (gene trong lục lạp). Lấy hạt phấn từ cành lá xanh thụ phấn cho noãn của cành lá trắng thu được tỉ lệ cây lá trắng ở đời con bằng bao nhiêu phần trăm?',
                hintMd: 'Di truyền ngoài nhân: $100\\%$ đời con có kiểu hình giống mẹ (cành nhận phấn = lá trắng)!',
                expectedAnswer: '100',
                solutionMd: 'Mẹ là cành lá trắng nên đời con có **$100\\%$** lá trắng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CÔNG THỨC 0,5 + aabb',
          title: 'Giải bài Hoán vị gene THPT trong 15 giây không cần kẻ khung 16 ô',
          standardTime: '4 phút',
          proTime: '20 giây',
          standardMd: 'Nhân $4 \\times 4$ loại giao tử số thập phân rồi cộng $9$ ô kiểu hình $A-B-$ cực dễ sai.',
          proMd: 'Chỉ cần tính đúng $1$ tích nhỏ nhất **$\\frac{ab}{ab} = ab_{\\text{đực}} \\cdot ab_{\\text{cái}}$**, rồi cộng $0{,}5$ ra ngay $A-B-$, lấy $0{,}25$ trừ đi ra ngay $A-bb = aaB-$!',
          traps: [
            'Bẫy ruồi giấm đực (♂) KHÔNG có hoán vị gene (và tằm cái ♀ $ZW$ không có hoán vị gene)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c3-l2-qc1',
            questionMd: 'Đặc điểm nổi bật nhất để nhận biết một tính trạng di truyền ngoài nhân (gene trong ti thể/lục lạp) là:',
            options: [
              'Đời con luôn có kiểu hình $100\\%$ giống mẹ',
              'Tính trạng chỉ xuất hiện ở giới đực',
              'Tỉ lệ phân li ở $F_2$ luôn là $3:1$',
              'Kết quả lai thuận và lai nghịch luôn giống nhau',
            ],
            correctIdx: 0,
            explainMd: 'Hợp tử nhận hầu hết tế bào chất (chứa ti thể, lục lạp) từ tế bào trứng của mẹ nên đời con luôn giống mẹ.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 — CHƯƠNG 4 ====================
  {
    id: 'g12-sinh-c4',
    grade: 12,
    semester: 1,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 4,
    titleKntt: 'Di truyền quần thể',
    titleCtst: 'Di truyền quần thể và Di truyền học người',
    ctstRef: 'Chương 4 · CTST Sinh học 12',
    lessons: [
      {
        id: 'les-sinh12-phahe',
        lessonNumber: 1,
        titleKntt: 'Cân bằng Hardy–Weinberg, Công thức $\\frac{2q}{1+q}$ & Giải Phả hệ người 4 bước',
        titleCtst: 'Cấu trúc di truyền quần thể & Di truyền học người (Phả hệ)',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Quần thể tự thụ phấn:** Qua $n$ thế hệ, dị hợp giảm một nửa mỗi đời ($Aa_n = \\frac{y}{2^n}$), đồng hợp tăng dần, **tần số allele $p, q$ không đổi**.',
          '**Định luật Hardy–Weinberg (ngẫu phối cân bằng):** $p^2 AA + 2pq Aa + q^2 aa = 1$ (điều kiện: $\\sqrt{d} + \\sqrt{r} = 1$). Tỉ lệ mang allele lặn trong số người bình thường là **$\\frac{2pq}{p^2 + 2pq} = \\frac{2q}{1 + q}$**!',
          '**Giải Phả hệ người 4 bước:** (1) Bố mẹ bình thường sinh con bệnh $\\to$ bệnh **lặn** (sinh con gái bệnh $\\to$ chắc chắn **NST thường**!); (2) Bố mẹ bệnh sinh con bình thường $\\to$ bệnh **trội** (sinh con gái bình thường $\\to$ **NST thường**!); (3) Gắn kiểu gene; (4) Nhân xác suất.',
        ],
        formulas: [
          {
            label: 'Cân bằng Hardy–Weinberg & Xác suất người dị hợp',
            latex: '$p^2 AA + 2pq Aa + q^2 aa = 1;\\qquad P(Aa \\mid A-) = \\frac{2q}{1 + q}$',
            note: 'Rút gọn siêu tốc cho bài Phả hệ kết hợp Quần thể cân bằng THPT 2027!',
          },
          {
            label: 'Quần thể tự thụ phấn sau n thế hệ',
            latex: '$Aa_n = \\frac{y}{2^n};\\qquad AA_n = x + \\frac{y(1 - 1/2^n)}{2};\\qquad aa_n = z + \\frac{y(1 - 1/2^n)}{2}$',
            note: 'Quần thể xuất phát $x AA : y Aa : z aa$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c4-l1-d1',
            typeName: 'Dạng 1: Kiểm tra cân bằng Hardy–Weinberg & Tính tần số allele, tự thụ phấn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Tính $p(A) = d + \\frac{h}{2}$ và $q(a) = r + \\frac{h}{2}$ (kiểm tra $p + q = 1$).',
              'Nếu quần thể cân bằng có tỉ lệ lặn $aa = q^2 \\Rightarrow q = \\sqrt{aa}$, rồi tính $p = 1 - q$ và $Aa = 2pq$.',
            ],
            examplePromptMd: 'Một quần thể ngẫu phối đạt cân bằng di truyền có $4\\%$ cá thể bị bệnh bạch tạng ($aa$). Tính tỉ lệ người bình thường mang allele gây bệnh ($Aa$) trong quần thể.',
            exampleSolutionMd:
              '$q^2 = 0{,}04 \\Rightarrow q = 0{,}2 \\Rightarrow p = 0{,}8$.\nTỉ lệ $Aa$ trong toàn quần thể $= 2pq = 2 \\cdot 0{,}8 \\cdot 0{,}2 = \\mathbf{32\\%}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Quần thể có cấu trúc $0{,}2 AA : 0{,}6 Aa : 0{,}2 aa$. Tính tần số allele $A$.',
                hintMd: '$p(A) = 0{,}2 + 0{,}6/2$.',
                expectedAnswer: '0.5',
                solutionMd: '$p(A) = 0{,}2 + 0{,}3 = \\mathbf{0{,}5}$.',
              },
              {
                id: 'g12-sinh-c4-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Quần thể tự thụ phấn có thế hệ xuất phát $P: 0{,}2 AA : 0{,}8 Aa$. Sau $2$ thế hệ tự thụ phấn ($F_2$), tỉ lệ kiểu gene đồng hợp lặn $aa$ bằng bao nhiêu?',
                hintMd: '$aa_2 = 0 + \\frac{0{,}8(1 - 1/4)}{2} = 0{,}8 \\cdot 0{,}375$.',
                expectedAnswer: '0.3',
                solutionMd: '$aa_2 = \\frac{0{,}8 \\cdot 3/4}{2} = \\mathbf{0{,}3}$.',
              },
            ],
          },
          {
            id: 'g12-sinh-c4-l1-d2',
            typeName: 'Dạng 2: Bài toán Phả hệ người chuẩn THPT 2027 (Dùng công thức $\\frac{2q}{1+q}$)',
            level: 'NANG_CAO',
            methodSteps: [
              'Xác định trội/lặn và NST thường/giới tính theo quy tắc 2 cặp đối xứng.',
              'Với cá thể từ quần thể cân bằng ($q = \\sqrt{aa}$): xác suất dị hợp $Aa = \\frac{2q}{1+q}$; với cá thể bình thường có bố mẹ $Aa \\times Aa$: xác suất $Aa = \\frac{2}{3}$. Nhân hai bên rồi nhân $\\frac{1}{4}$ để ra con bị bệnh $aa$!',
            ],
            examplePromptMd: 'Bệnh bạch tạng do gene lặn $a$ trên NST thường. Trong một quần thể cân bằng có $1\\%$ người bị bệnh. Một người đàn ông bình thường có bố mẹ bình thường nhưng em gái bị bệnh kết hôn với một người phụ nữ bình thường đến từ quần thể trên. Tính xác suất sinh con đầu lòng bị bệnh (làm tròn 4 chữ số thập phân).',
            exampleSolutionMd:
              'Người chồng (bố mẹ $Aa\\times Aa$) có $P(Aa) = \\frac{2}{3}$.\nQuần thể: $q = \\sqrt{0{,}01} = 0{,}1 \\Rightarrow$ Người vợ có $P(Aa) = \\frac{2q}{1+q} = \\frac{0{,}2}{1{,}1} = \\frac{2}{11}$.\nXác suất con bị bệnh $aa = \\frac{2}{3} \\cdot \\frac{2}{11} \\cdot \\frac{1}{4} = \\frac{1}{33} \\approx \\mathbf{0{,}0303}$ ($3{,}03\\%$).',
            practiceItems: [
              {
                id: 'g12-sinh-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong quần thể cân bằng có $4\\%$ người bệnh lặn $aa$ (NST thường). Lấy ngẫu nhiên $1$ người bình thường trong quần thể, xác suất người đó mang kiểu gene dị hợp $Aa$ bằng bao nhiêu phần trăm (làm tròn 1 chữ số thập phân)?',
                hintMd: '$q = 0{,}2$. Áp dụng ngay $\\frac{2q}{1+q} = \\frac{0{,}4}{1{,}2} = \\frac{1}{3}$.',
                expectedAnswer: '33.3',
                solutionMd: '$P(Aa|A-) = \\frac{2(0{,}2)}{1 + 0{,}2} = \\frac{1}{3} \\approx \\mathbf{33{,}3\\%}$.',
              },
              {
                id: 'g12-sinh-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Cặp vợ chồng đều bình thường, mỗi bên đều có anh/chị ruột bị bệnh bạch tạng (bố mẹ hai bên đều bình thường). Xác suất cặp vợ chồng này sinh con đầu lòng bị bạch tạng bằng bao nhiêu phần trăm (làm tròn 1 chữ số thập phân)?',
                hintMd: 'Cả vợ lẫn chồng đều có xác suất dị hợp $Aa = \\frac{2}{3}$. Tính $\\frac{2}{3} \\cdot \\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{9}$.',
                expectedAnswer: '11.1',
                solutionMd: '$P(aa) = \\frac{2}{3} \\cdot \\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{1}{9} \\approx \\mathbf{11{,}1\\%}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHẢ HỆ 2q/(1+q)',
          title: 'Quy tắc "Con gái giải mã NST thường" & Công thức $\\frac{2q}{1+q}$ trong 15 giây',
          standardTime: '4 phút',
          proTime: '30 giây',
          standardMd: 'Thử lần lượt cả 4 giả thiết trội/lặn – thường/X và tính $2pq/(p^2+2pq)$ dài dòng.',
          proMd: 'Nhìn phả hệ thấy **Bố mẹ bình thường sinh CON GÁI bị bệnh** $\\Rightarrow$ chốt luôn trong 2 giây: **Lặn trên NST thường** (nếu trên $X$ thì bố phải bị bệnh)! Và xác suất $Aa$ trong nhóm trội quần thể cân bằng luôn là **$\\frac{2q}{1+q}$**!',
          traps: [
            'Bẫy đề hỏi **"xác suất sinh con TRAI bị bệnh"** trên NST thường: phải nhớ nhân thêm **$\\frac{1}{2}$** xác suất giới tính!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c4-l1-qc1',
            questionMd: 'Quần thể nào sau đây ĐANG ở trạng thái cân bằng di truyền Hardy–Weinberg?',
            options: [
              '$0{,}36 AA : 0{,}48 Aa : 0{,}16 aa$',
              '$0{,}40 AA : 0{,}40 Aa : 0{,}20 aa$',
              '$0{,}50 AA : 0{,}25 Aa : 0{,}25 aa$',
              '$0{,}20 AA : 0{,}60 Aa : 0{,}20 aa$',
            ],
            correctIdx: 0,
            explainMd: 'Kiểm tra $\\sqrt{0{,}36} + \\sqrt{0{,}16} = 0{,}6 + 0{,}4 = 1$ (thỏa $p^2 + 2pq + q^2 = 1$).',
          },
        ],
      },
      {
        id: 'g12-sinh-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Quần thể đa allele (Nhóm máu ABO), Gene trên X & Di truyền y học tư vấn',
        titleCtst: 'Ứng dụng Di truyền quần thể & Tư vấn di truyền y học',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Hệ nhóm máu ABO ($3$ allele $I^A, I^B, I^O$):** Cân bằng thỏa $(p_A + q_B + r_O)^2 = 1$, với tỉ lệ nhóm máu **O** $= r^2$; nhóm **A** $= p^2 + 2pr$; nhóm **B** $= q^2 + 2qr$; nhóm **AB** $= 2pq$.',
          '**Quần thể gene trên $X$ (không có trên $Y$):** Khi cân bằng, tần số allele ở hai giới bằng nhau: ở giới nữ ($XX$) là $p^2 X^A X^A + 2pq X^A X^a + q^2 X^a X^a$; ở giới nam ($XY$) là $p X^A Y + q X^a Y$ (nam mắc bệnh lặn $q$ cao gấp nhiều lần nữ $q^2$!).',
          '**Di truyền y học & Liệu pháp gene:** Chọc dò dịch ối / sinh thiết tua nhau thai chẩn đoán trước sinh; liệu pháp gene đưa gene lành thay thế/bổ sung gene bệnh.',
        ],
        formulas: [
          {
            label: 'Tìm nhanh p, q, r trong quần thể nhóm máu ABO',
            latex: '$r = \\sqrt{\\%\\text{O}};\\qquad p + r = \\sqrt{\\%\\text{A} + \\%\\text{O}};\\qquad q + r = \\sqrt{\\%\\text{B} + \\%\\text{O}}$',
            note: 'Cộng nhóm A + nhóm O khai căn ra ngay $p + r$, không phải giải phương trình bậc 2!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c4-l2-d1',
            typeName: 'Dạng 1: Tính tần số allele nhóm máu ABO & Gene liên kết giới tính trong quần thể',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tìm $r = \\sqrt{\\text{O}}$ trước, rồi lấy $\\sqrt{\\text{A} + \\text{O}} - r$ ra ngay $p(I^A)$!',
              'Với gene lặn trên $X$: tỉ lệ nam bị bệnh chính là **$q$**, tỉ lệ nữ bị bệnh là **$q^2$**.',
            ],
            examplePromptMd: 'Một quần thể người cân bằng về nhóm máu ABO có $16\\%$ nhóm máu O và $33\\%$ nhóm máu A. Tính tần số allele $I^A, I^B, I^O$.',
            exampleSolutionMd:
              '$r = \\sqrt{0{,}16} = \\mathbf{0{,}4}$.\n$p + r = \\sqrt{0{,}33 + 0{,}16} = \\sqrt{0{,}49} = 0{,}7 \\Rightarrow p(I^A) = \\mathbf{0{,}3}$.\n$q(I^B) = 1 - 0{,}4 - 0{,}3 = \\mathbf{0{,}3}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Quần thể người cân bằng có tần số allele gây bệnh mù màu (lặn trên $X$) là $q = 0{,}1$. Tỉ lệ người **nữ** bị bệnh mù màu trong giới nữ là bao nhiêu phần trăm?',
                hintMd: 'Nữ bị bệnh có kiểu gene $X^a X^a$ tỉ lệ $= q^2 = 0{,}1^2$.',
                expectedAnswer: '1',
                solutionMd: 'Tỉ lệ nữ bị bệnh $= 0{,}1^2 = 0{,}01 = \\mathbf{1\\%}$ (trong khi ở nam là $10\\%$!).',
              },
              {
                id: 'g12-sinh-c4-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Quần thể cân bằng về hệ ABO có $9\\%$ nhóm O và $27\\%$ nhóm B. Tỉ lệ người mang nhóm máu AB trong quần thể bằng bao nhiêu phần trăm?',
                hintMd: '$r = 0{,}3$; $q + r = \\sqrt{0{,}36} = 0{,}6 \\Rightarrow q = 0{,}3$; $p = 0{,}4 \\Rightarrow \\text{AB} = 2pq$.',
                expectedAnswer: '24',
                solutionMd: '$\\text{AB} = 2 \\cdot 0{,}4 \\cdot 0{,}3 = 0{,}24 = \\mathbf{24\\%}$.',
              },
            ],
          },
          {
            id: 'g12-sinh-c4-l2-d2',
            typeName: 'Dạng 2: Xác suất sinh con nhóm máu khác nhau & Chẩn đoán di truyền trước sinh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính xác suất đồng hợp ($I^A I^A$) và dị hợp ($I^A I^O$) trong nhóm máu A: $\\frac{2r}{p+2r}$.',
            ],
            examplePromptMd: 'Trong quần thể cân bằng có $p(I^A)=0{,}3,\\; q(I^B)=0{,}3,\\; r(I^O)=0{,}4$. Lấy ngẫu nhiên $1$ người nhóm máu A, xác suất người này có kiểu gene dị hợp $I^A I^O$ bằng bao nhiêu?',
            exampleSolutionMd:
              '$P(I^A I^O | \\text{nhóm A}) = \\frac{2pr}{p^2 + 2pr} = \\frac{2r}{p + 2r} = \\frac{0{,}8}{1{,}1} = \\mathbf{\\frac{8}{11}} \\approx 72{,}7\\%$.',
            practiceItems: [
              {
                id: 'g12-sinh-c4-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Bố nhóm máu AB, mẹ nhóm máu O có thể sinh con mang nhóm máu O với xác suất bao nhiêu phần trăm?',
                hintMd: '$I^A I^B \\times I^O I^O \\to 50\\% I^A I^O : 50\\% I^B I^O$ (không có $I^O I^O$!).',
                expectedAnswer: '0',
                solutionMd: 'Xác suất sinh con nhóm máu O là **$0\\%$**.',
              },
              {
                id: 'g12-sinh-c4-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Quần thể cân bằng có $p(I^A)=0{,}2,\\; r(I^O)=0{,}5$. Hai người đều nhóm máu A kết hôn với nhau. Xác suất sinh con nhóm máu O bằng bao nhiêu phần trăm (làm tròn 2 chữ số thập phân)?',
                hintMd: 'Mỗi người nhóm A có $P(I^A I^O) = \\frac{2r}{p+2r} = \\frac{1}{1{,}2} = \\frac{5}{6}$. Nhân $\\frac{5}{6} \\cdot \\frac{5}{6} \\cdot \\frac{1}{4}$.',
                expectedAnswer: '17.36',
                solutionMd: '$P(\\text{O}) = \\left(\\frac{5}{6}\\right)^2 \\cdot \\frac{1}{4} = \\frac{25}{144} \\approx \\mathbf{17{,}36\\%}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'CĂN (A + O) 5s',
          title: 'Giải tần số nhóm máu ABO không cần bấm phương trình bậc hai',
          standardTime: '2 phút',
          proTime: '10 giây',
          standardMd: 'Giải phương trình $p^2 + 2pr = \\%\\text{A}$ dài dòng dễ nhầm.',
          proMd: 'Lấy ngay **$\\sqrt{\\%\\text{A} + \\%\\text{O}} = p + r$** rồi trừ $r = \\sqrt{\\%\\text{O}}$ là ra ngay $p$ trong 5 giây!',
          traps: [
            'Bẫy trong quần thể gene trên $X$, tỉ lệ người bị bệnh trong **toàn quần thể** (tỉ lệ nam:nữ = $1:1$) là $\\frac{q + q^2}{2}$, KHÁC với tỉ lệ trong riêng giới nam ($q$) hay riêng giới nữ ($q^2$)!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c4-l2-qc1',
            questionMd: 'Bệnh di truyền do đột biến gene lặn trên vùng không tương đồng của NST X (như máu khó đông, mù màu) thường gặp phổ biến hơn ở giới nào?',
            options: ['Nam giới nhiều hơn hẳn nữ giới', 'Nữ giới nhiều hơn nam giới', 'Tỉ lệ bằng nhau ở hai giới', 'Chỉ gặp ở nữ giới'],
            correctIdx: 0,
            explainMd: 'Nam giới chỉ cần $1$ allele lặn ($X^a Y$, tỉ lệ $q$) đã biểu hiện bệnh, còn nữ cần $2$ allele lặn ($X^a X^a$, tỉ lệ $q^2 \\ll q$).',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 5 ====================
  {
    id: 'g12-sinh-c5',
    grade: 12,
    semester: 2,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 5,
    titleKntt: 'Bằng chứng và các học thuyết tiến hóa',
    titleCtst: 'Bằng chứng tiến hóa & Các học thuyết tiến hóa',
    ctstRef: 'Chương 5 · CTST Sinh học 12',
    lessons: [
      {
        id: 'g12-sinh-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Bằng chứng tiến hóa & Học thuyết tiến hóa Darwin',
        titleCtst: 'Các bằng chứng tiến hóa & Học thuyết Darwin',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Bằng chứng tiến hóa:** **Hóa thạch** (bằng chứng **trực tiếp** duy nhất!); **Giải phẫu so sánh** (**Cơ quan tương đồng** — cùng nguồn gốc, tiến hóa phân li, vd tay người & cánh dơi; **Cơ quan tương tự** — khác nguồn gốc, tiến hóa đồng quy, vd cánh chim & cánh bướm; **Cơ quan thoái hóa** — ruột thừa); **Sinh học phân tử** (mã di truyền thống nhất, trình tự DNA/protein giống nhau nhất $\\to$ họ hàng gần nhất).',
          '**Học thuyết Darwin:** Chọn lọc tự nhiên tác động lên **cá thể** dựa trên **biến dị cá thể**; giữ lại biến dị có lợi, đào thải biến dị có hại $\\Rightarrow$ hình thành đặc điểm thích nghi và loài mới (phân li tính trạng).',
          '**Hạn chế của Darwin:** Chưa giải thích được **nguyên nhân phát sinh và cơ chế di truyền** các biến dị (vì thời đó chưa biết về gene/DNA).',
        ],
        formulas: [
          {
            label: 'Phân biệt nhanh Tương đồng vs Tương tự',
            latex: '$\\text{Tương đồng: Cùng gốc} \\to \\text{Phân li};\\qquad \\text{Tương tự: Khác gốc} \\to \\text{Đồng quy}$',
            note: 'Hóa thạch là bằng chứng trực tiếp; giải phẫu, tế bào, phân tử là gián tiếp',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c5-l1-d1',
            typeName: 'Dạng 1: Phân biệt Cơ quan tương đồng – Tương tự – Thoái hóa & Bằng chứng phân tử',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra nguồn gốc phôi sinh: xương chi trước động vật có vú (người, dơi, cá voi, mèo) đều là **tương đồng**; cánh côn trùng vs cánh chim, gai xương rồng (biến dạng lá) vs gai hoa hồng (biểu bì thân) là **tương tự**.',
              'Trong bảng sai khác amino acid Cytochrome c/Hemoglobin: càng **ít sai khác** $\\to$ quan hệ họ hàng càng **gần**!',
            ],
            examplePromptMd: 'Số amino acid sai khác trong chuỗi $\\beta$-hemoglobin so với Người ở Tinh tinh là $0$, Khỉ Rhesus là $8$, Chuột là $27$, Ếch là $67$. Loài nào có quan hệ họ hàng gần với Người nhất?',
            exampleSolutionMd:
              '**Tinh tinh** ($0$ sai khác amino acid) có quan hệ họ hàng gần với Người nhất.',
            practiceItems: [
              {
                id: 'g12-sinh-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong các cặp cơ quan: (1) Tay người và vây cá voi; (2) Cánh dơi và cánh chim; (3) Gai xương rồng và tua cuốn đậu Hà Lan (cùng biến dạng lá); (4) Cánh bướm và cánh chim. Có bao nhiêu cặp là **cơ quan tương đồng**?',
                hintMd: '(1), (2), (3) đều cùng nguồn gốc (tương đồng); chỉ (4) là tương tự.',
                expectedAnswer: '3',
                solutionMd: 'Có **$3$** cặp cơ quan tương đồng: (1), (2), (3).',
              },
              {
                id: 'g12-sinh-c5-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dựa vào dữ kiện bảng sai khác amino acid trên (Tinh tinh $0$, Khỉ Rhesus $8$, Chuột $27$, Ếch $67$), có bao nhiêu loài trong $4$ loài này thuộc lớp Thú có quan hệ họ hàng gần Người hơn Ếch?',
                hintMd: 'Tinh tinh, Khỉ Rhesus, Chuột đều có số sai khác nhỏ hơn $67$.',
                expectedAnswer: '3',
                solutionMd: 'Có **$3$** loài (Tinh tinh, Khỉ Rhesus, Chuột).',
              },
            ],
          },
          {
            id: 'g12-sinh-c5-l1-d2',
            typeName: 'Dạng 2: Phân tích cơ chế Chọn lọc tự nhiên theo Darwin (Ví dụ hươu cao cổ, bướm sâu đo)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt Lamarck (chủ động vươn cổ rồi di truyền đặc tính tập nhiễm — SAI) với Darwin (sẵn có biến dị cổ ngắn/dài ngẫu nhiên, CLTN giữ lại cá thể cổ dài — ĐÚNG).',
            ],
            examplePromptMd: 'Theo Darwin, vì sao quần thể hươu cao cổ hiện nay đều có cổ dài?',
            exampleSolutionMd:
              'Trong quần thể tổ tiên vốn xuất hiện ngẫu nhiên các biến dị cá thể cổ dài và cổ ngắn; khi lá cây dưới thấp khan hiếm, cá thể cổ dài sống sót và sinh sản nhiều hơn $\\Rightarrow$ qua nhiều thế hệ, chọn lọc tự nhiên tích lũy đặc điểm cổ dài.',
            practiceItems: [
              {
                id: 'g12-sinh-c5-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Theo học thuyết Darwin, đơn vị tác động trực tiếp của chọn lọc tự nhiên là gì? (Nhập 1: Cá thể, 2: Quần thể, 3: Hệ sinh thái).',
                hintMd: 'Darwin xem đơn vị tác động là cá thể (khác học thuyết hiện đại xem đơn vị tiến hóa cơ sở là quần thể!).',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (Cá thể).',
              },
              {
                id: 'g12-sinh-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong 3 phát biểu về học thuyết Darwin: (1) Ngoại cảnh tác động trực tiếp làm sinh vật biến đổi đồng loạt theo hướng thích nghi; (2) Chọn lọc tự nhiên là động lực tiến hóa; (3) Biến dị cá thể là nguyên liệu của chọn lọc. Có bao nhiêu phát biểu ĐÚNG?',
                hintMd: '(1) là quan điểm sai của Lamarck; (2) và (3) đúng theo Darwin.',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** phát biểu đúng: (2) và (3).',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẪY GAI XƯƠNG RỒNG',
          title: 'Đừng nhầm Gai xương rồng – Tua cuốn đậu Hà Lan là tương tự!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Thấy gai và tua cuốn có chức năng khác nhau tưởng là tương tự.',
          proMd: 'Gai xương rồng và tua cuốn đậu Hà Lan đều là **lá biến dạng** (cùng nguồn gốc $\\Rightarrow$ **cơ quan tương đồng**)! Còn gai xương rồng (lá) và gai hoa hồng (biểu bì thân) mới là **tương tự**!',
          traps: [
            'Bẫy nói "Cơ quan thoái hóa không còn giá trị chứng minh tiến hóa" — **SAI**! Cơ quan thoái hóa (ruột thừa, xương cụt) cũng là một dạng cơ quan tương đồng phản ánh nguồn gốc chung!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c5-l1-qc1',
            questionMd: 'Bằng chứng nào sau đây là bằng chứng tiến hóa TRỰC TIẾP về lịch sử phát triển sinh giới?',
            options: ['Bằng chứng hóa thạch', 'Bằng chứng giải phẫu so sánh', 'Bằng chứng tế bào học', 'Bằng chứng sinh học phân tử'],
            correctIdx: 0,
            explainMd: 'Hóa thạch là di tích sinh vật cổ đại còn lưu lại trực tiếp trong các lớp đất đá.',
          },
        ],
      },
      {
        id: 'g12-sinh-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Học thuyết tiến hóa tổng hợp hiện đại: 5 Nhân tố tiến hóa & Hình thành loài',
        titleCtst: 'Học thuyết tiến hóa tổng hợp hiện đại & Sự hình thành loài',
        estimatedMinutes: 5,
        summaryBullets: [
          '**5 Nhân tố tiến hóa (làm thay đổi tần số allele và/hoặc thành phần kiểu gene):** (1) **Đột biến** (tạo allele mới, nguồn nguyên liệu **sơ cấp**, vô hướng); (2) **Dòng gene / Di–nhập gene** (làm giàu hoặc nghèo vốn gene); (3) **Chọn lọc tự nhiên (CLTN)** (nhân tố **duy nhất quy định chiều hướng tiến hóa**, tạo quần thể thích nghi); (4) **Phiêu bạt di truyền / Yếu tố ngẫu nhiên** (mạnh ở quần thể **nhỏ**, có thể loại bỏ cả allele có lợi, làm nghèo vốn gene); (5) **Giao phối không ngẫu nhiên** (KHÔNG đổi tần số allele, chỉ tăng đồng hợp, giảm dị hợp!).',
          '**Hình thành loài mới:** Phải có **cách li sinh sản** (cách li trước hợp tử và sau hợp tử). Các con đường: cách li địa lí (chậm), cách li sinh thái, cách li tập tính, **lai xa và đa bội hóa** (nhanh nhất, phổ biến ở thực vật!).',
        ],
        formulas: [
          {
            label: 'Ma trận 5 Nhân tố tiến hóa (Đọc nhanh câu Đúng/Sai THPT 2027)',
            latex: '$\\text{Có hướng: chỉ CLTN};\\quad \\text{Không đổi tần số allele: Giao phối không ngẫu nhiên};\\quad \\text{Tạo allele mới: Đột biến}$',
            note: 'Phiêu bạt di truyền (hiệu ứng cổ chai, hiệu ứng kẻ sáng lập) làm thay đổi đột ngột tần số allele!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c5-l2-d1',
            typeName: 'Dạng 1: Phân loại vai trò của 5 nhân tố tiến hóa (Đúng/Sai THPT 2027)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra 4 câu hỏi vàng: Có hướng không? Làm nghèo vốn gene không? Có đổi tần số allele không? Có tạo allele mới không?',
            ],
            examplePromptMd: 'Trong 5 nhân tố tiến hóa hiện đại, những nhân tố nào có thể làm **nghèo vốn gene** của quần thể? Nhân tố nào **không làm thay đổi tần số allele**?',
            exampleSolutionMd:
              'Làm nghèo vốn gene: **CLTN, Phiêu bạt di truyền, Giao phối không ngẫu nhiên** (và xuất cư trong dòng gene).\nKhông làm thay đổi tần số allele: **Giao phối không ngẫu nhiên** (chỉ làm giảm dị hợp, tăng đồng hợp).',
            practiceItems: [
              {
                id: 'g12-sinh-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong 5 nhân tố tiến hóa (Đột biến, Dòng gene, CLTN, Phiêu bạt di truyền, Giao phối không ngẫu nhiên), có bao nhiêu nhân tố **có thể làm thay đổi tần số allele** của quần thể?',
                hintMd: 'Chỉ trừ Giao phối không ngẫu nhiên, còn lại $4$ nhân tố kia đều làm đổi tần số allele.',
                expectedAnswer: '4',
                solutionMd: 'Có **$4$** nhân tố làm thay đổi tần số allele (Đột biến, Dòng gene, CLTN, Phiêu bạt di truyền).',
              },
              {
                id: 'g12-sinh-c5-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong 5 nhân tố tiến hóa trên, có bao nhiêu nhân tố quy định **chiều hướng tiến hóa** (tạo ra quần thể thích nghi)?',
                hintMd: 'Duy nhất Chọn lọc tự nhiên (CLTN)!',
                expectedAnswer: '1',
                solutionMd: 'Chỉ có **$1$** nhân tố là Chọn lọc tự nhiên.',
              },
            ],
          },
          {
            id: 'g12-sinh-c5-l2-d2',
            typeName: 'Dạng 2: Phân tích đồ thị tần số allele dưới tác động CLTN & Các con đường hình thành loài',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nếu thấy tần số allele trội $A$ tụt nhanh về $0$ sau 1 thế hệ $\\Rightarrow$ CLTN chống lại allele **trội**; nếu allele lặn $a$ giảm chậm và không bao giờ về $0$ hẳn $\\Rightarrow$ CLTN chống lại allele **lặn** (vì $a$ ẩn trong dị hợp $Aa$).',
              'Nếu thấy tần số allele nhảy vọt thất thường không theo quy luật ở quần thể kích thước nhỏ $\\Rightarrow$ **Phiêu bạt di truyền**.',
            ],
            examplePromptMd: 'Vì sao chọn lọc tự nhiên không thể loại bỏ hoàn toàn một allele lặn gây chết ($aa$ chết ở giai đoạn phôi) ra khỏi quần thể lưỡng bội?',
            exampleSolutionMd:
              'Vì allele lặn $a$ vẫn tồn tại ở trạng thái **dị hợp tử $Aa$** (biểu hiện kiểu hình trội bình thường) nên được "che giấu" khỏi tác động trực tiếp của CLTN.',
            practiceItems: [
              {
                id: 'g12-sinh-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Quần thể xuất phát có $100\\%$ dị hợp $Aa$, ngẫu phối qua $1$ thế hệ nhưng cá thể $aa$ bị chết ở giai đoạn phôi (chọn lọc chống lại kiểu hình lặn $aa$). Tần số allele lặn $a$ ở thế hệ con trưởng thành bằng bao nhiêu (làm tròn 2 chữ số thập phân)?',
                hintMd: '$Aa \\times Aa \\to 1/4 AA : 2/4 Aa : 1/4 aa$ (chết). Còn lại $\\frac{1}{3} AA : \\frac{2}{3} Aa \\Rightarrow q(a) = \\frac{1}{3}$.',
                expectedAnswer: '0.33',
                solutionMd: 'Quần thể sống sót gồm $\\frac{1}{3}AA : \\frac{2}{3}Aa \\Rightarrow q(a) = \\frac{1}{3} \\approx \\mathbf{0{,}33}$.',
              },
              {
                id: 'g12-sinh-c5-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Xét $4$ ví dụ: (1) Ngựa cái $\\times$ Lừa đực sinh con La bất thụ; (2) Hai loài ếch có tiếng kêu gọi bạn tình khác nhau; (3) Hai loài hoa thụ phấn vào hai mùa khác nhau; (4) Tinh trùng loài A không thụ tinh được trứng loài B. Có bao nhiêu ví dụ thuộc **cách li trước hợp tử**?',
                hintMd: '(1) là cách li sau hợp tử (đã tạo con La); (2), (3), (4) đều ngăn tạo hợp tử (trước hợp tử).',
                expectedAnswer: '3',
                solutionMd: 'Có **$3$** ví dụ cách li trước hợp tử: (2), (3), (4).',
              },
            ],
          },
        ],
        trick: {
          tag: 'CLTN TRÊN LẶN CHẬM',
          title: 'Phân biệt nhanh tốc độ CLTN chống lại allele trội vs allele lặn',
          standardTime: '1 phút 30 giây',
          proTime: '10 giây',
          standardMd: 'Đọc đồ thị biến thiên tần số allele qua các thế hệ mà không nhận ra đâu là CLTN trội, đâu là lặn, đâu là phiêu bạt.',
          proMd: '**Đột ngột về $0$ trong 1 đời** $\\to$ chống allele **trội**; **Giảm tiệm cận chậm về $0$** $\\to$ chống allele **lặn**; **Lên xuống ziczac mạnh ở quần thể nhỏ** $\\to$ **Phiêu bạt di truyền**!',
          traps: [
            'Bẫy nói "Cách li địa lí tất yếu dẫn đến hình thành loài mới" — **SAI**! Cách li địa lí chỉ ngăn dòng gene, chỉ khi tích lũy đủ sai khác dẫn đến **cách li sinh sản** thì loài mới mới hình thành!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c5-l2-qc1',
            questionMd: 'Con đường hình thành loài nhanh nhất và diễn ra phổ biến ở thực vật là:',
            options: [
              'Cách li địa lí',
              'Cách li sinh thái',
              'Lai xa và đa bội hóa',
              'Cách li tập tính',
            ],
            correctIdx: 2,
            explainMd: 'Lai xa kèm đa bội hóa tạo thể song nhị bội cách li sinh sản ngay với hai loài bố mẹ trong $1-2$ thế hệ.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 6 ====================
  {
    id: 'g12-sinh-c6',
    grade: 12,
    semester: 2,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 6,
    titleKntt: 'Môi trường và Sinh thái học quần thể',
    titleCtst: 'Môi trường và Quần thể sinh vật',
    ctstRef: 'Chương 6 · CTST Sinh học 12',
    lessons: [
      {
        id: 'g12-sinh-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Môi trường, Nhân tố sinh thái, Giới hạn sinh thái & Nhịp sinh học',
        titleCtst: 'Môi trường và các nhân tố sinh thái',
        estimatedMinutes: 4,
        summaryBullets: [
          '**4 loại môi trường sống:** Đất, Nước, Trên cạn và Sinh vật. Nhân tố sinh thái gồm **vô sinh** (nhiệt độ, ánh sáng, độ ẩm...) và **hữu sinh** (sinh vật khác và con người).',
          '**Giới hạn sinh thái:** Khoảng giá trị của một nhân tố sinh thái mà sinh vật tồn tại được — gồm **Khoảng thuận lợi** (sinh trưởng tối ưu) và $2$ **Khoảng chống chịu** (vượt điểm gây chết dưới/trên thì chết). Loài rộng nhiệt/rộng muối phân bố **rộng hơn** loài hẹp.',
          '**Ổ sinh thái:** "Không gian sinh thái" biểu thị cách sinh sống của loài (thức ăn, nơi ở, nhiệt độ...). Cạnh tranh khác loài làm **thu hẹp ổ sinh thái** (phân li ổ sinh thái để cùng tồn tại).',
        ],
        formulas: [
          {
            label: 'Độ rộng giới hạn sinh thái',
            latex: '$\\Delta T_{\\text{GHST}} = T_{\\text{gây chết trên}} - T_{\\text{gây chết dưới}}$',
            note: 'Ví dụ cá rô phi ở Việt Nam: giới hạn nhiệt $5{,}6^\\circ\\text{C} - 42^\\circ\\text{C}$, thuận lợi $20 - 35^\\circ\\text{C}$',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c6-l1-d1',
            typeName: 'Dạng 1: Đọc biểu đồ Giới hạn sinh thái & So sánh vùng phân bố các loài',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định giới hạn dưới, giới hạn trên và khoảng thuận lợi của từng loài trên biểu đồ hình chuông.',
              'Loài có giới hạn rộng hơn sẽ phân bố rộng hơn; hai loài có ổ sinh thái giao nhau nhiều thì cạnh tranh khốc liệt hơn.',
            ],
            examplePromptMd: 'Cá rô phi có giới hạn nhiệt từ $5{,}6^\\circ\\text{C}$ đến $42^\\circ\\text{C}$, cá chép từ $2^\\circ\\text{C}$ đến $44^\\circ\\text{C}$. Loài nào có khả năng phân bố rộng hơn về mặt nhiệt độ?',
            exampleSolutionMd:
              'Cá chép có độ rộng giới hạn nhiệt $44 - 2 = 42^\\circ\\text{C}$ lớn hơn cá rô phi ($36{,}4^\\circ\\text{C}$) $\\Rightarrow$ **Cá chép** phân bố rộng hơn.',
            practiceItems: [
              {
                id: 'g12-sinh-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một loài cá có giới hạn nhiệt độ từ $8^\\circ\\text{C}$ đến $38^\\circ\\text{C}$. Độ rộng khoảng giới hạn nhiệt độ của loài cá này bằng bao nhiêu $^\\circ\\text{C}$?',
                hintMd: 'Lấy $38 - 8$.',
                expectedAnswer: '30',
                solutionMd: '$\\Delta T = 38 - 8 = \\mathbf{30^\\circ\\text{C}}$.',
              },
              {
                id: 'g12-sinh-c6-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Loài A sống ở nhiệt độ $10 - 35^\\circ\\text{C}$, loài B sống ở $20 - 42^\\circ\\text{C}$. Khoảng nhiệt độ mà cả hai loài có thể cùng tồn tại rộng bao nhiêu $^\\circ\\text{C}$?',
                hintMd: 'Tìm phần giao nhau $[10; 35] \\cap [20; 42] = [20; 35]$.',
                expectedAnswer: '15',
                solutionMd: 'Khoảng trùng nhau là $[20; 35]^\\circ\\text{C}$ có độ rộng $35 - 20 = \\mathbf{15^\\circ\\text{C}}$.',
              },
            ],
          },
          {
            id: 'g12-sinh-c6-l1-d2',
            typeName: 'Dạng 2: Phân tích Ổ sinh thái & Quy luật tác động tổng hợp các nhân tố sinh thái',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân biệt **Nơi ở** (địa chỉ cư trú) và **Ổ sinh thái** (nghề nghiệp/cách sống của loài). Nhiều loài có thể cùng nơi ở nhưng phải **khác ổ sinh thái** để cùng tồn tại lâu dài!',
            ],
            examplePromptMd: 'Trên cùng một tán cây rừng có 3 loài chim chích cùng sinh sống: loài 1 bắt sâu ở ngọn cây, loài 2 ở giữa tán, loài 3 ở sát gốc. Hiện tượng này minh họa quy luật gì?',
            exampleSolutionMd:
              'Minh họa sự **phân li ổ sinh thái về không gian kiếm ăn**, giúp giảm cạnh tranh khác loài để cả $3$ loài cùng tồn tại bền vững trên cùng một nơi ở.',
            practiceItems: [
              {
                id: 'g12-sinh-c6-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong 4 nhân tố: ánh sáng, nhiệt độ, độ mặn, vi khuẩn cộng sinh. Có bao nhiêu nhân tố thuộc nhóm **nhân tố vô sinh**?',
                hintMd: 'Ánh sáng, nhiệt độ, độ mặn là vô sinh; vi khuẩn cộng sinh là hữu sinh.',
                expectedAnswer: '3',
                solutionMd: 'Có **$3$** nhân tố vô sinh.',
              },
              {
                id: 'g12-sinh-c6-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Theo quy luật sinh học về thích nghi nhiệt độ (quy tắc Bergmann & Allen), động vật hằng nhiệt sống ở vùng cực lạnh thường có kích thước cơ thể lớn hơn và tai/đuôi nhỏ hơn loài họ hàng ở vùng nhiệt đới để làm giảm tỉ lệ $S/V$. Điều này giúp chúng: (Nhập 1: giảm tỏa nhiệt, 2: tăng tỏa nhiệt).',
                hintMd: 'Tỉ lệ diện tích bề mặt/thể tích ($S/V$) nhỏ giúp hạn chế thất thoát nhiệt ra môi trường lạnh!',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (giảm tỏa nhiệt, giữ ấm cơ thể).',
              },
            ],
          },
        ],
        trick: {
          tag: 'NƠI Ở vs Ổ SINH THÁI',
          title: 'Phân biệt Nơi ở ("Địa chỉ") và Ổ sinh thái ("Nghề nghiệp") trong 5 giây',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Nhầm lẫn 2 loài sống cùng khu rừng là có cùng ổ sinh thái.',
          proMd: '**Nơi ở** là "địa chỉ nhà" (vd: rừng ngập mặn Cần Giờ), còn **Ổ sinh thái** là "nghề nghiệp + thói quen sống" (ăn gì, kiếm ăn giờ nào, tầng cây nào). Sống chung địa chỉ nhưng khác nghề thì cùng tồn tại êm đẹp!',
          traps: [
            'Bẫy nói "Ổ sinh thái hoàn toàn trùng khít nhau giúp 2 loài hỗ trợ nhau tốt hơn" — **SAI**! Trùng khít ổ sinh thái dẫn đến **cạnh tranh loại trừ**!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c6-l1-qc1',
            questionMd: 'Nhân tố sinh thái nào sau đây được xếp vào nhóm nhân tố HỮU SINH?',
            options: ['Độ pH của đất', 'Cường độ ánh sáng', 'Nấm cộng sinh ở rễ cây', 'Lượng mưa trung bình năm'],
            correctIdx: 2,
            explainMd: 'Nấm cộng sinh là sinh vật sống nên thuộc nhóm nhân tố hữu sinh.',
          },
        ],
      },
      {
        id: 'g12-sinh-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Đặc trưng cơ bản của Quần thể & Tăng trưởng kích thước quần thể',
        titleCtst: 'Quần thể sinh vật & Biến động số lượng cá thể',
        estimatedMinutes: 5,
        summaryBullets: [
          '**6 đặc trưng cơ bản của quần thể:** Tỉ lệ giới tính, Nhóm tuổi (tháp phát triển – ổn định – suy thoái), **Kiểu phân bố** (**Theo nhóm** phổ biến nhất do điều kiện không đều; **Đồng đều** do cạnh tranh gay gắt; **Ngẫu nhiên** khi môi trường đồng nhất và không cạnh tranh), **Mật độ cá thể** (đặc trưng quan trọng nhất!), Kích thước ($N_{\\min} \\to N_{\\max}$), Tăng trưởng.',
          '**2 đường cong tăng trưởng:** **Hình chữ J** (tăng trưởng theo tiềm năng sinh học, môi trường không giới hạn); **Hình chữ S** (tăng trưởng thực tế bị giới hạn bởi sức chứa $K$ của môi trường).',
          '**Đánh bắt cá bền vững:** Khi tỉ lệ cá nhóm tuổi trước sinh sản giảm mạnh hoặc mất đáy tháp $\\to$ dấu hiệu **khai thác quá mức**, cần tạm dừng đánh bắt và thả bổ sung cá giống!',
        ],
        formulas: [
          {
            label: 'Mật độ cá thể & Phương pháp bắt – đánh dấu – thả lại',
            latex: '$D = \\frac{N}{S\\text{ (hoặc }V\\text{)}};\\qquad N = \\frac{M \\cdot C}{R}$',
            note: '$M$: số cá thể đánh dấu lần 1; $C$: tổng bắt lần 2; $R$: số cá thể có dấu bắt lại được',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c6-l2-d1',
            typeName: 'Dạng 1: Ước tính kích thước quần thể (Bắt – đánh dấu – thả lại) & Mật độ cá thể',
            level: 'THONG_HIEU',
            methodSteps: [
              'Áp dụng công thức Petersen: $N = \\frac{M \\cdot C}{R}$ (cực hay ra Trả lời ngắn THPT 2027!).',
              'Tính mật độ $D = N / S$ (chú ý đổi đơn vị diện tích ha $\\leftrightarrow \\text{m}^2$).',
            ],
            examplePromptMd: 'Để ước tính số lượng cá rô trong hồ, người ta bắt $100$ con đánh dấu rồi thả lại. Một tuần sau bắt ngẫu nhiên $150$ con thấy có $15$ con mang dấu. Ước tính kích thước quần thể cá trong hồ.',
            exampleSolutionMd:
              '$N = \\frac{100 \\cdot 150}{15} = \\mathbf{1000\\text{ con}}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đánh dấu $80$ con ốc bươu rồi thả về ruộng. Lần sau bắt ngẫu nhiên $120$ con thấy có $12$ con có dấu. Ước tính kích thước quần thể ốc trên ruộng.',
                hintMd: 'Tính $N = \\frac{80 \\cdot 120}{12}$.',
                expectedAnswer: '800',
                solutionMd: '$N = \\frac{80 \\cdot 120}{12} = \\mathbf{800\\text{ con}}$.',
              },
              {
                id: 'g12-sinh-c6-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một quần thể chuột đồng ban đầu có $2000$ cá thể, trong $1$ năm có tỉ lệ sinh $25\\%$, tỉ lệ tử $15\\%$, nhập cư $100$ con và xuất cư $50$ con. Cuối năm đó kích thước quần thể là bao nhiêu con?',
                hintMd: 'Sinh $= 2000 \\cdot 0{,}25 = 500$; tử $= 2000 \\cdot 0{,}15 = 300$. Tính $N_1 = N_0 + B - D + I - E$.',
                expectedAnswer: '2250',
                solutionMd: '$N_1 = 2000 + 500 - 300 + 100 - 50 = \\mathbf{2250\\text{ con}}$.',
              },
            ],
          },
          {
            id: 'g12-sinh-c6-l2-d2',
            typeName: 'Dạng 2: Phân tích kiểu phân bố cá thể, Tháp tuổi & Đường cong chữ J / S',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đọc hình dáng tháp tuổi: đáy rộng $\\to$ đang phát triển; đáy $\\approx$ giữa $\\to$ ổn định; đáy hẹp $\\to$ suy thoái.',
              'Trong tăng trưởng hình chữ S: tốc độ tăng trưởng $dN/dt$ đạt **cực đại khi $N = K/2$** (ứng dụng chọn mật độ thu hoạch tối ưu!).',
            ],
            examplePromptMd: 'Một quần thể cá hồ có sức chứa môi trường $K = 4000$ con (tăng trưởng theo đường cong chữ S). Để đạt sản lượng đánh bắt bền vững tối đa, nên duy trì kích thước quần thể quanh mức bao nhiêu con?',
            exampleSolutionMd:
              'Tốc độ tăng trưởng quần thể đạt cực đại tại $N = \\frac{K}{2} = \\frac{4000}{2} = \\mathbf{2000\\text{ con}}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c6-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Cây thông trong rừng trồng và chim hải âu làm tổ trên đảo thường có kiểu phân bố đồng đều. Ý nghĩa sinh thái của kiểu phân bố đồng đều là gì? (Nhập 1: giảm cạnh tranh gay gắt, 2: hỗ trợ chống kẻ thù).',
                hintMd: 'Phân bố đồng đều xảy ra khi cạnh tranh cùng loài gay gắt, giúp giảm mức độ cạnh tranh.',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (giảm mức độ cạnh tranh giữa các cá thể cùng loài).',
              },
              {
                id: 'g12-sinh-c6-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một quần thể sinh vật trên diện tích $5\\text{ ha}$ có mật độ $40\\text{ cá thể/ha}$. Nếu kích thước tối thiểu để quần thể duy trì là $150$ cá thể thì hiện tại quần thể đang thừa bao nhiêu cá thể so với ngưỡng tối thiểu?',
                hintMd: '$N = D \\cdot S = 40 \\cdot 5 = 200$. Lấy $200 - 150$.',
                expectedAnswer: '50',
                solutionMd: '$N = 200 \\Rightarrow 200 - 150 = \\mathbf{50}$ cá thể.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẮT THẢ M·C/R',
          title: 'Phân biệt 3 kiểu phân bố & 2 nhân tố điều chỉnh mật độ quần thể',
          standardTime: '1 phút 30 giây',
          proTime: '10 giây',
          standardMd: 'Nhầm nhân tố phụ thuộc mật độ với không phụ thuộc mật độ.',
          proMd: '**Phụ thuộc mật độ** = nhân tố **hữu sinh** (dịch bệnh, cạnh tranh thức ăn, vật ăn thịt); **Không phụ thuộc mật độ** = nhân tố **vô sinh** (bão, lũ, hạn hán, cháy rừng)!',
          traps: [
            'Bẫy nói "Cạnh tranh cùng loài làm suy thoái quần thể" — **SAI**! Cạnh tranh cùng loài duy trì số lượng phù hợp sức chứa và thúc đẩy tiến hóa!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c6-l2-qc1',
            questionMd: 'Kiểu phân bố cá thể phổ biến nhất trong tự nhiên ở các quần thể sinh vật là:',
            options: ['Phân bố đồng đều', 'Phân bố theo nhóm', 'Phân bố ngẫu nhiên', 'Phân bố theo tầng'],
            correctIdx: 1,
            explainMd: 'Phân bố theo nhóm phổ biến nhất do điều kiện sống trong môi trường thường phân bố không đồng đều và các cá thể tụ tập hỗ trợ nhau.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 7 ====================
  {
    id: 'g12-sinh-c7',
    grade: 12,
    semester: 2,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 7,
    titleKntt: 'Sinh thái học quần xã',
    titleCtst: 'Quần xã sinh vật và Hệ sinh thái',
    ctstRef: 'Chương 7 · CTST Sinh học 12',
    lessons: [
      {
        id: 'g12-sinh-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Quan hệ hỗ trợ / đối kháng trong Quần xã & Diễn thế sinh thái',
        titleCtst: 'Quần xã sinh vật & Diễn thế sinh thái',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Các mối quan hệ trong quần xã:** **Hỗ trợ:** Cộng sinh ($+, +$, bắt buộc — địa y, vi khuẩn *Rhizobium* nốt sần đậu); Hợp tác ($+, +$, không bắt buộc — chim sáo & trâu rừng); Hội sinh ($+, 0$ — cá ép bám cá lớn, phong lan bám thân cây). **Đối kháng:** Cạnh tranh ($-, -$); Kí sinh ($+, -$); Ức chế ($0, -$ — tảo giáp nở hoa gây thủy triều đỏ); Sinh vật này ăn sinh vật khác ($+, -$).',
          '**Loài ưu thế vs Loài đặc trưng vs Loài chủ chốt:** Loài **ưu thế** (số lượng/sinh khối lớn); loài **đặc trưng** (chỉ có hoặc rất nhiều ở quần xã đó, vd cá cóc Tam Đảo); loài **chủ chốt** (kiểm soát cấu trúc quần xã dù số lượng có thể nhỏ, vd rái cá biển!).',
          '**Diễn thế sinh thái:** **Nguyên sinh** (từ môi trường trống trơn chưa có sinh vật $\\to$ quần xã đỉnh cực); **Thứ sinh** (từ nơi từng có quần xã nhưng bị tàn phá/cháy rừng $\\to$ phục hồi hoặc suy thoái).',
        ],
        formulas: [
          {
            label: 'Bảng dấu 7 mối quan hệ sinh thái khác loài',
            latex: '$\\text{Cộng sinh/Hợp tác }(+,+);\\; \\text{Hội sinh }(+,0);\\; \\text{Cạnh tranh }(-,-);\\; \\text{Ức chế }(0,-);\\; \\text{Kí sinh/Ăn thịt }(+,-)$',
            note: 'Khống chế sinh học dựa trên quan hệ đối kháng giúp cân bằng hệ sinh thái (vd: ong mắt đỏ diệt sâu)',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c7-l1-d1',
            typeName: 'Dạng 1: Phân biệt 7 mối quan hệ khác loài & Ứng dụng đấu tranh sinh học',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc xem hai loài hưởng lợi ($+$), bị hại ($-$) hay trung tính ($0$).',
              'Nếu đều ($+, +$): tách ra có chết không? Chết/suy giảm mạnh $\\to$ **Cộng sinh**; vẫn sống bình thường $\\to$ **Hợp tác**!',
            ],
            examplePromptMd: 'Xác định mối quan hệ giữa: (a) Cây phong lan bám trên thân cây gỗ lớn; (b) Tảo giáp nở hoa tiết độc làm chết hàng loạt cá tôm; (c) Cây tầm gửi sống trên cây mít.',
            exampleSolutionMd:
              '(a) **Hội sinh** ($+, 0$); (b) **Ức chế – cảm nhiễm** ($0, -$); (c) **Nửa kí sinh / Kí sinh** ($+, -$).',
            practiceItems: [
              {
                id: 'g12-sinh-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong 4 cặp loài: (1) Trùng roi trong ruột mối; (2) Hải quỳ và cua ẩn sĩ; (3) Vi khuẩn cố định đạm trong nốt sần cây họ Đậu; (4) Dây tơ hồng bám trên cây nhãn. Có bao nhiêu cặp thuộc quan hệ **hỗ trợ**?',
                hintMd: '(1), (3) cộng sinh; (2) hợp tác; (4) kí sinh (đối kháng).',
                expectedAnswer: '3',
                solutionMd: 'Có **$3$** cặp thuộc quan hệ hỗ trợ: (1), (2), (3).',
              },
              {
                id: 'g12-sinh-c7-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Dùng bọ rùa tiêu diệt rệp vừng hại cam là ứng dụng của hiện tượng gì? (Nhập 1: Khống chế sinh học, 2: Cộng sinh, 3: Diễn thế nguyên sinh).',
                hintMd: 'Sử dụng thiên địch (quan hệ vật ăn thịt – con mồi) kìm hãm sâu hại là khống chế sinh học.',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (Khống chế sinh học).',
              },
            ],
          },
          {
            id: 'g12-sinh-c7-l1-d2',
            typeName: 'Dạng 2: Phân tích tiến trình Diễn thế nguyên sinh vs Thứ sinh',
            level: 'VAN_DUNG',
            methodSteps: [
              'Kiểm tra điểm xuất phát: tro bụi núi lửa / đảo san hô mới nổi $\\to$ **Nguyên sinh**; đất rừng bị cháy / hồ nước bồi lắng / nương rẫy bỏ hoang $\\to$ **Thứ sinh**.',
              'Xu hướng chung khi diễn thế tiến tới đỉnh cực: độ đa dạng loài, sinh khối và độ phức tạp lưới thức ăn đều **tăng dần**.',
            ],
            examplePromptMd: 'Một khu rừng lim bị chặt phá hoàn toàn sau đó bỏ hoang dần phục hồi thành trảng cỏ $\\to$ cây bụi $\\to$ rừng thứ sinh. Đây là diễn thế gì?',
            exampleSolutionMd:
              'Vì đất rừng trước đó đã từng có quần xã sinh vật (còn mầm hạt, đất mùn) nên đây là **diễn thế thứ sinh**.',
            practiceItems: [
              {
                id: 'g12-sinh-c7-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xét $3$ trường hợp: (1) Sự hình thành rừng trên đảo núi lửa mới phun trào; (2) Rừng tràm phục hồi sau cháy rừng U Minh; (3) Ruộng lúa bỏ hoang hóa thành đồng cỏ cây bụi. Có bao nhiêu trường hợp là **diễn thế thứ sinh**?',
                hintMd: '(2) và (3) xuất phát từ đất đã có sinh vật; (1) là nguyên sinh.',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** trường hợp là diễn thế thứ sinh: (2) và (3).',
              },
              {
                id: 'g12-sinh-c7-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trên một hòn đảo có loài rái cá biển ăn cầu gai; cầu gai ăn tảo bẹ. Khi con người săn bắt hết rái cá biển, cầu gai bùng phát tàn phá sạch rừng tảo bẹ khiến cả hệ sinh thái sụp đổ. Rái cá biển được gọi là loài gì? (Nhập 1: Loài chủ chốt, 2: Loài ngẫu nhiên, 3: Loài ngoại lai).',
                hintMd: 'Loài kiểm soát cấu trúc và sự ổn định của cả quần xã thông qua lưới thức ăn là loài chủ chốt (keystone species).',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (Loài chủ chốt).',
              },
            ],
          },
        ],
        trick: {
          tag: 'PHONG LAN vs TƠ HỒNG',
          title: 'Tránh bẫy thực vật sống bám trên cây gỗ trong 5 giây',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Thấy cây mọc trên thân cây gỗ là gán ngay kí sinh.',
          proMd: '**Phong lan** chỉ mượn chỗ bám, tự quang hợp $\\to$ **Hội sinh ($+, 0$)**; **Tơ hồng & Tầm gửi** hút nhựa cây chủ $\\to$ **Kí sinh ($+, -$)**!',
          traps: [
            'Bẫy nhầm loài **ngoại lai xâm lấn** (vd ốc bươu vàng, cây mai dương) làm tăng đa dạng sinh học — **SAI**! Chúng cạnh tranh tiêu diệt loài bản địa làm **giảm mạnh đa dạng sinh học**!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c7-l1-qc1',
            questionMd: 'Mối quan hệ giữa tảo giáp nở hoa gây "thủy triều đỏ" làm chết hàng loạt cá tôm trong đầm nuôi là:',
            options: ['Cạnh tranh khác loài', 'Ức chế – cảm nhiễm', 'Kí sinh', 'Vật ăn thịt – con mồi'],
            correctIdx: 1,
            explainMd: 'Tảo giáp vô tình tiết chất độc vào nước gây hại cho cá tôm còn bản thân tảo không được lợi hay hại ($0, -$).',
          },
        ],
      },
      {
        id: 'g12-sinh-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Hệ sinh thái · Chuỗi & Lưới thức ăn · Tháp sinh thái & Hiệu suất sinh thái',
        titleCtst: 'Hệ sinh thái, Trao đổi vật chất & Dòng năng lượng',
        estimatedMinutes: 5,
        summaryBullets: [
          '**Thành phần hệ sinh thái:** Sinh vật sản xuất (SVSX — bậc $1$), Sinh vật tiêu thụ (bậc $1, 2, 3...$ ứng với bậc dinh dưỡng $2, 3, 4...$), Sinh vật phân giải (vi khuẩn, nấm).',
          '**Dòng năng lượng & Quy tắc $10\\%$:** Năng lượng truyền **một chiều** và thất thoát khoảng **$90\\%$** qua mỗi bậc dinh dưỡng (chủ yếu qua hô hấp tỏa nhiệt $\\approx 70\\%$) $\\Rightarrow$ Hiệu suất sinh thái trung bình chỉ khoảng **$10\\%$** nên chuỗi thức ăn thường không quá $4 - 5$ mắt xích!',
          '**3 loại Tháp sinh thái:** Tháp năng lượng **LUÔN LUÔN có đáy rộng, đỉnh hẹp** (không bao giờ đảo ngược!); Tháp số lượng và Tháp sinh khối có thể bị đảo ngược (vd hệ sinh thái thủy sinh có sinh khối thực vật phù du nhỏ hơn động vật phù du do chu kì sinh sản cực nhanh!).',
        ],
        formulas: [
          {
            label: 'Hiệu suất sinh thái giữa hai bậc dinh dưỡng',
            latex: '$H = \\frac{E_{\\text{bậc sau}}}{E_{\\text{bậc trước}}} \\cdot 100\\%$',
            note: 'Chú ý: SV tiêu thụ bậc $1$ là bậc dinh dưỡng cấp **$2$**; SV tiêu thụ bậc $k$ là bậc dinh dưỡng cấp **$k + 1$**!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c7-l2-d1',
            typeName: 'Dạng 1: Đếm chuỗi thức ăn, xác định bậc dinh dưỡng & Phân tích lưới thức ăn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số đường đi có hướng từ Sinh vật sản xuất đến loài tiêu thụ cao nhất (nhân số nhánh tại các nút rẽ).',
              'Cẩn thận phân biệt **"sinh vật tiêu thụ bậc $k$"** với **"bậc dinh dưỡng cấp $k$"** (chênh nhau $1$ bậc!).',
            ],
            examplePromptMd: 'Xét lưới thức ăn: Cỏ $\\to$ Thỏ $\\to$ Cáo; Cỏ $\\to$ Chuột $\\to$ Cáo; Cỏ $\\to$ Chuột $\\to$ Rắn $\\to$ Đại bàng; Cỏ $\\to$ Sâu $\\to$ Chim $\\to$ Rắn $\\to$ Đại bàng. Có bao nhiêu chuỗi thức ăn và Đại bàng thuộc bậc dinh dưỡng cấp mấy?',
            exampleSolutionMd:
              'Có **$4$** chuỗi thức ăn. Đại bàng ở chuỗi dài $4$ mắt xích là **bậc dinh dưỡng cấp $4$** (SV tiêu thụ bậc $3$) và ở chuỗi $5$ mắt xích là **bậc dinh dưỡng cấp $5$** (SV tiêu thụ bậc $4$).',
            practiceItems: [
              {
                id: 'g12-sinh-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong chuỗi thức ăn: Lúa $\\to$ Sâu $\\to$ Ếch $\\to$ Rắn $\\to$ Diều hâu. Rắn là sinh vật tiêu thụ bậc mấy?',
                hintMd: 'Sâu (bậc 1) $\\to$ Ếch (bậc 2) $\\to$ Rắn (bậc 3).',
                expectedAnswer: '3',
                solutionMd: 'Rắn là sinh vật tiêu thụ bậc **$3$** (nhưng thuộc bậc dinh dưỡng cấp $4$).',
              },
              {
                id: 'g12-sinh-c7-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một lưới thức ăn gồm: Cỏ bị ăn bởi $3$ loài (Thỏ, Chuột, Châu chấu). Cả $3$ loài này đều bị ăn bởi Rắn; riêng Thỏ và Chuột còn bị ăn bởi Cáo. Đại bàng ăn cả Rắn và Cáo. Tổng cộng lưới có bao nhiêu chuỗi thức ăn dẫn đến Đại bàng?',
                hintMd: 'Qua Rắn có $3$ chuỗi (Thỏ, Chuột, Châu chấu); qua Cáo có $2$ chuỗi (Thỏ, Chuột). Cộng lại!',
                expectedAnswer: '5',
                solutionMd: 'Tổng số chuỗi $= 3 + 2 = \\mathbf{5}$ chuỗi thức ăn.',
              },
            ],
          },
          {
            id: 'g12-sinh-c7-l2-d2',
            typeName: 'Dạng 2: Tính Hiệu suất sinh thái & Dòng năng lượng qua các bậc dinh dưỡng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Áp dụng $H = \\frac{E_{\\text{sau}}}{E_{\\text{trước}}}\\cdot 100\\%$ giữa hai bậc liền kề (hoặc tích nhiều bậc).',
            ],
            examplePromptMd: 'Trong một hệ sinh thái đồng cỏ, năng lượng của SVSX là $2\\cdot 10^6\\text{ kcal}$, của SV tiêu thụ bậc $1$ là $2\\cdot 10^5\\text{ kcal}$, của SV tiêu thụ bậc $2$ là $1{,}6\\cdot 10^4\\text{ kcal}$. Tính hiệu suất sinh thái giữa bậc dinh dưỡng cấp $3$ so với cấp $2$.',
            exampleSolutionMd:
              'Bậc cấp $2$ là SVTT bậc $1$ ($2\\cdot 10^5$), bậc cấp $3$ là SVTT bậc $2$ ($1{,}6\\cdot 10^4$).\n$H = \\frac{1{,}6\\cdot 10^4}{2\\cdot 10^5} \\cdot 100\\% = \\mathbf{8\\%}$.',
            practiceItems: [
              {
                id: 'g12-sinh-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Giả sử hiệu suất sinh thái qua mỗi bậc dinh dưỡng đều là $10\\%$. Để tạo ra $1\\text{ kg}$ sinh khối cá săn mồi (bậc dinh dưỡng cấp $4$), cần tối thiểu bao nhiêu kg thực vật phù du (bậc dinh dưỡng cấp $1$)?',
                hintMd: 'Qua $3$ lần chuyển bậc ($1 \\to 2 \\to 3 \\to 4$): chia cho $0{,}1^3 = 10^{-3}$, tức nhân $1000$!',
                expectedAnswer: '1000',
                solutionMd: '$m_{\\text{TV}} = \\frac{1}{0{,}1^3} = \\mathbf{1000\\text{ kg}}$.',
              },
              {
                id: 'g12-sinh-c7-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong một chuỗi thức ăn, năng lượng tích lũy ở bậc dinh dưỡng cấp $1$ là $50\\,000\\text{ kcal}$. Biết hiệu suất sinh thái từ bậc $1 \\to 2$ là $10\\%$ và từ bậc $2 \\to 3$ là $12\\%$. Tính năng lượng tích lũy ở sinh vật tiêu thụ bậc $2$ (kcal).',
                hintMd: 'SV tiêu thụ bậc $2$ chính là bậc dinh dưỡng cấp $3$: $50\\,000 \\cdot 0{,}1 \\cdot 0{,}12$.',
                expectedAnswer: '600',
                solutionMd: '$E_3 = 50\\,000 \\cdot 0{,}1 \\cdot 0{,}12 = \\mathbf{600\\text{ kcal}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'BẬC DD = TIÊU THỤ + 1',
          title: 'Không bao giờ bị lừa giữa "Sinh vật tiêu thụ bậc k" và "Bậc dinh dưỡng cấp k"',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Đọc vội thấy "tiêu thụ bậc 2" lại lấy năng lượng của bậc 2 thay vì bậc 3.',
          proMd: 'Thuộc công thức cộng $1$: **Bậc dinh dưỡng = Bậc tiêu thụ + 1** (vì SVSX đã chiếm Bậc dinh dưỡng cấp $1$)!',
          traps: [
            'Bẫy nói "Vật chất và năng lượng đều được tuần hoàn trong hệ sinh thái" — **SAI**! Chỉ **vật chất** mới tuần hoàn, còn **năng lượng truyền một chiều** và thất thoát dưới dạng nhiệt!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c7-l2-qc1',
            questionMd: 'Loại tháp sinh thái nào luôn luôn có dạng chuẩn (đáy rộng, đỉnh hẹp) trong mọi hệ sinh thái?',
            options: ['Tháp số lượng', 'Tháp sinh khối', 'Tháp năng lượng', 'Cả 3 loại tháp'],
            correctIdx: 2,
            explainMd: 'Do năng lượng luôn thất thoát lớn (~90%) qua mỗi bậc dinh dưỡng nên tháp năng lượng không bao giờ đảo ngược.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 — CHƯƠNG 8 ====================
  {
    id: 'g12-sinh-c8',
    grade: 12,
    semester: 2,
    subjectCode: 'SINH_HOC_THPT',
    chapterNumber: 8,
    titleKntt: 'Sinh thái học phục hồi, bảo tồn và phát triển bền vững',
    titleCtst: 'Sinh quyển, Sinh thái học phục hồi & Phát triển bền vững',
    ctstRef: 'Chương 8 · CTST Sinh học 12',
    lessons: [
      {
        id: 'g12-sinh-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Chu trình sinh địa hóa (Carbon, Nitrogen, Nước) & Sinh quyển',
        titleCtst: 'Chu trình sinh địa hóa và Sinh quyển',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Chu trình Carbon:** $\\ce{CO2}$ đi vào quần xã nhờ **quang hợp** (SVSX), trả lại khí quyển qua hô hấp, phân giải và đốt nhiên liệu hóa thạch. Đốt than/dầu quá mức làm tăng $\\ce{CO2}$ $\\Rightarrow$ **hiệu ứng nhà kính & biến đổi khí hậu**.',
          '**Chu trình Nitrogen:** Thực vật chỉ hấp thụ $\\ce{NH4^+}$ và $\\ce{NO3^-}$. Vi khuẩn **cố định đạm** ($\\ce{N2 \\to NH4^+}$), vi khuẩn **nitrate hóa** ($\\ce{NH4^+ \\to NO3^-}$); riêng **vi khuẩn phản nitrate hóa** ($\\ce{NO3^- \\to N2}$) trong đất yếm khí làm **mất đạm** của đất (cần xới tơi thoáng đất!).',
          '**Các khu sinh học (Biome):** Rừng mưa nhiệt đới (đa dạng sinh học **cao nhất**!), Savan, Hoang mạc, Rừng lá rộng ôn đới, Rừng lá kim phương Bắc (Taiga), Đồng rêu hàn đới (Tundra).',
        ],
        formulas: [
          {
            label: '4 nhóm vi khuẩn trong chu trình Nitrogen',
            latex: '$\\ce{N2} \\xrightarrow{\\text{Cố định đạm}} \\ce{NH4+} \\xrightarrow{\\text{Nitrate hóa}} \\ce{NO3-} \\xrightarrow{\\text{Phản nitrate (yếm khí)}} \\ce{N2}$',
            note: 'Vi khuẩn phản nitrate hóa làm nghèo đạm đất; xới đất thoáng khí giúp hạn chế quá trình này!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c8-l1-d1',
            typeName: 'Dạng 1: Phân tích sơ đồ Chu trình Carbon, Nitrogen & Biện pháp nông nghiệp xanh',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định mũi tên đầu vào sinh giới (quang hợp / cố định đạm) và mũi tên trả lại môi trường (hô hấp / đốt nhiên liệu / phản nitrate hóa).',
            ],
            examplePromptMd: 'Vì sao nông dân thường trồng luân canh cây họ Đậu và xới đất tơi xốp cho cây trồng?',
            exampleSolutionMd:
              'Cây họ Đậu có vi khuẩn *Rhizobium* cộng sinh **cố định đạm** bổ sung $\\ce{NH4^+}$ cho đất; xới đất giúp tăng $\\ce{O2}$ để ức chế **vi khuẩn phản nitrate hóa** (yếm khí) làm mất đạm!',
            practiceItems: [
              {
                id: 'g12-sinh-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Quá trình nào đưa Carbon từ môi trường vô sinh ($\\ce{CO2}$) vào quần xã sinh vật? (Nhập 1: Quang hợp, 2: Hô hấp tế bào, 3: Đốt cháy nhiên liệu).',
                hintMd: 'Sinh vật sản xuất cố định $\\ce{CO2}$ thành chất hữu cơ qua quang hợp.',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (Quang hợp).',
              },
              {
                id: 'g12-sinh-c8-l1-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Khu sinh học (Biome) trên cạn nào có độ đa dạng sinh học và năng suất sinh học cao nhất trên Trái Đất? (Nhập 1: Rừng mưa nhiệt đới, 2: Rừng lá kim Taiga, 3: Savan).',
                hintMd: 'Khí hậu nóng ẩm mưa nhiều quanh năm ở xích đạo tạo rừng mưa nhiệt đới đa dạng nhất.',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (Rừng mưa nhiệt đới).',
              },
            ],
          },
          {
            id: 'g12-sinh-c8-l1-d2',
            typeName: 'Dạng 2: Hiện tượng phú dưỡng, Mưa acid & Biến đổi khí hậu toàn cầu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Dư thừa $\\ce{NO3^-, PO4^{3-}}$ từ phân bón/nước thải đổ vào ao hồ $\\to$ **phú dưỡng** (tảo nở hoa $\\to$ chết phân hủy cạn kiệt $\\ce{O2}$ làm chết cá).',
              'Tích tụ sinh học (khuếch đại sinh học): chất độc khó phân hủy (DDT, thủy ngân) có nồng độ **cao nhất ở bậc dinh dưỡng cao nhất** (cuối chuỗi thức ăn)!',
            ],
            examplePromptMd: 'Trong chuỗi thức ăn thủy sinh: Tảo $\\to$ Giáp xác $\\to$ Cá nhỏ $\\to$ Cá lớn $\\to$ Chim ăn cá. Nếu nước bị nhiễm thủy ngân, loài nào tích tụ nồng độ thủy ngân cao nhất trong cơ thể?',
            exampleSolutionMd:
              '**Chim ăn cá** (bậc dinh dưỡng cao nhất) tích tụ nồng độ độc tố cao nhất theo quy luật **khuếch đại sinh học**.',
            practiceItems: [
              {
                id: 'g12-sinh-c8-l1-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Hiện tượng phú dưỡng trong hồ nước ngọt làm chết hàng loạt cá chủ yếu là do sự thiếu hụt chất khí nào hòa tan trong nước? (Nhập 1: Oxygen, 2: Carbon dioxide, 3: Nitrogen).',
                hintMd: 'Vi khuẩn hiếu khí phân hủy xác tảo tiêu thụ cạn kiệt $\\ce{O2}$ hòa tan.',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (Thiếu Oxygen hòa tan).',
              },
              {
                id: 'g12-sinh-c8-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nồng độ thuốc trừ sâu DDT trong nước hồ là $0{,}001\\text{ ppm}$, qua mỗi bậc dinh dưỡng nồng độ tăng gấp $10$ lần. Ở bậc dinh dưỡng cấp $4$ (cá ăn thịt lớn), nồng độ DDT bằng bao nhiêu ppm?',
                hintMd: 'Nồng độ DDT tăng $10$ lần qua mỗi bậc (nước $\\to$ bậc 1: $0{,}01 \\to$ bậc 2: $0{,}1 \\to$ bậc 3: $1 \\to$ bậc 4: $10$).',
                expectedAnswer: '10',
                solutionMd: 'Bậc 1: $0{,}01$; Bậc 2: $0{,}1$; Bậc 3: $1$; Bậc 4: $\\mathbf{10\\text{ ppm}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'KHUẾCH ĐẠI SINH HỌC',
          title: 'Năng lượng giảm $10\\times$ nhưng Độc tố lại tăng dần về cuối chuỗi!',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Nhầm lẫn chất độc phân giải theo quy tắc $10\\%$ như năng lượng.',
          proMd: 'Nhớ cặp ngược chiều: đi về cuối chuỗi thức ăn thì **Năng lượng GIẢM mạnh**, còn **Độc tố khó phân hủy (DDT, kim loại nặng, vi nhựa) lại TĂNG VỌT**!',
          traps: [
            'Bẫy nói "Cây xanh hấp thụ trực tiếp khí $\\ce{N2}$ qua khí khổng" — **SAI**! Thực vật KHÔNG hấp thụ được $\\ce{N2}$ tự do, chỉ hấp thụ $\\ce{NH4^+}$ và $\\ce{NO3^-}$!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c8-l1-qc1',
            questionMd: 'Nhóm vi khuẩn nào sau đây làm giảm hàm lượng đạm (Nitrogen khoáng) trong đất trồng bị ngập úng, thiếu khí?',
            options: [
              'Vi khuẩn cố định đạm',
              'Vi khuẩn amôn hóa',
              'Vi khuẩn nitrate hóa',
              'Vi khuẩn phản nitrate hóa',
            ],
            correctIdx: 3,
            explainMd: 'Vi khuẩn phản nitrate hóa hoạt động trong điều kiện kị khí, biến $\\ce{NO3^-}$ thành $\\ce{N2}$ bay mất khỏi đất.',
          },
        ],
      },
      {
        id: 'g12-sinh-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Sinh thái học phục hồi, Bảo tồn đa dạng sinh học & Phát triển bền vững',
        titleCtst: 'Sinh thái học phục hồi, bảo tồn & Phát triển bền vững',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Sinh thái học phục hồi:** 2 phương pháp chính: **Phục hồi sinh học (Bioremediation)** — dùng vi sinh vật/thực vật (như bèo tây, cỏ vetiver) hấp thụ, phân giải chất độc/kim loại nặng; **Làm giàu sinh học (Biological augmentation)** — bổ sung loài bản địa thiết yếu (vi khuẩn cố định đạm, nấm rễ, trồng rừng ngập mặn Cần Giờ!).',
          '**2 hình thức bảo tồn đa dạng sinh học:** **Bảo tồn nguyên vị (In-situ)** — bảo tồn ngay tại nơi sống tự nhiên (Vườn quốc gia Cúc Phương, Cát Tiên, Khu dự trữ sinh quyển Cần Giờ); **Bảo tồn chuyển vị (Ex-situ)** — đưa ra ngoài nơi sống gốc (thảo cầm viên, ngân hàng hạt giống, nhân giống trong ống nghiệm).',
          '**Phát triển bền vững:** Hài hòa $3$ trụ cột **Kinh tế – Xã hội – Môi trường**; sử dụng tài nguyên tái sinh hợp lí, chuyển đổi năng lượng sạch và giảm dấu chân sinh thái.',
        ],
        formulas: [
          {
            label: '3 Trụ cột Phát triển bền vững & 2 Hình thức Bảo tồn',
            latex: '$\\text{Bền vững} = \\text{Kinh tế} + \\text{Xã hội} + \\text{Môi trường};\\qquad \\text{In-situ (tại chỗ) vs Ex-situ (chuyển vị)}$',
            note: 'Cực hay ra câu thực tiễn Đúng/Sai THPT 2027 (rừng ngập mặn Cần Giờ, Cát Tiên, nông nghiệp tuần hoàn)!',
          },
        ],
        problemTypes: [
          {
            id: 'g12-sinh-c8-l2-d1',
            typeName: 'Dạng 1: Phân biệt Bảo tồn nguyên vị (In-situ) vs Chuyển vị (Ex-situ) & Phục hồi sinh thái',
            level: 'THONG_HIEU',
            methodSteps: [
              'Bảo vệ ngay trong tự nhiên (vườn quốc gia, khu bảo tồn biển) $\\to$ **In-situ**; đưa vào vườn thú/ngân hàng gene/vườn thực vật $\\to$ **Ex-situ**.',
              'Loại bỏ chất ô nhiễm bằng vi sinh vật/cây xanh $\\to$ **Phục hồi sinh học**; bổ sung sinh vật có ích đẩy nhanh phục hồi $\\to$ **Làm giàu sinh học**.',
            ],
            examplePromptMd: 'Thảo Cầm Viên Sài Gòn nuôi bảo tồn hổ Đông Dương và Khu dự trữ sinh quyển rừng ngập mặn Cần Giờ bảo vệ hệ sinh thái đước tự nhiên thuộc hình thức bảo tồn nào?',
            exampleSolutionMd:
              'Thảo Cầm Viên Sài Gòn: **Bảo tồn chuyển vị (Ex-situ)**. Khu dự trữ sinh quyển Cần Giờ: **Bảo tồn nguyên vị (In-situ)**.',
            practiceItems: [
              {
                id: 'g12-sinh-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong 4 biện pháp: (1) Thành lập Vườn quốc gia Cát Tiên; (2) Lưu giữ hạt giống lúa quý trong ngân hàng gene lạnh; (3) Khu bảo tồn biển Cù Lao Chàm; (4) Nhân giống voọc chà vá tại trung tâm cứu hộ. Có bao nhiêu biện pháp là **bảo tồn nguyên vị (In-situ)**?',
                hintMd: '(1) và (3) là tại chỗ (In-situ); (2) và (4) là chuyển vị (Ex-situ).',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** biện pháp bảo tồn nguyên vị: (1) và (3).',
              },
              {
                id: 'g12-sinh-c8-l2-d1-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trồng cây cỏ hương bài (Vetiver) để hấp thụ kim loại nặng chì, cadmium làm sạch đất ô nhiễm mỏ khai khoáng là ứng dụng của phương pháp nào? (Nhập 1: Phục hồi sinh học, 2: Làm giàu sinh học, 3: Bảo tồn chuyển vị).',
                hintMd: 'Dùng sinh vật hút/phân giải chất độc hại ra khỏi môi trường là phục hồi sinh học (Bioremediation).',
                expectedAnswer: '1',
                solutionMd: 'Đáp số: **$1$** (Phục hồi sinh học).',
              },
            ],
          },
          {
            id: 'g12-sinh-c8-l2-d2',
            typeName: 'Dạng 2: Đánh giá giải pháp Phát triển bền vững & Phân loại tài nguyên thiên nhiên',
            level: 'VAN_DUNG',
            methodSteps: [
              'Phân loại 3 nhóm tài nguyên: **Vĩnh cửu** (năng lượng Mặt Trời, gió, thủy triều); **Tái sinh** (đất, nước, rừng, sinh vật); **Không tái sinh** (than đá, dầu mỏ, quặng kim loại).',
            ],
            examplePromptMd: 'Trong các nguồn năng lượng: than đá, điện mặt trời, điện gió, dầu mỏ, khí thiên nhiên. Có bao nhiêu nguồn thuộc tài nguyên năng lượng sạch vĩnh cửu?',
            exampleSolutionMd:
              'Gồm $2$ nguồn: **điện mặt trời** và **điện gió** (than đá, dầu mỏ, khí thiên nhiên là nhiên liệu hóa thạch không tái sinh). Đáp số: **$2$**.',
            practiceItems: [
              {
                id: 'g12-sinh-c8-l2-d2-p1',
                level: 'THONG_HIEU',
                promptMd: 'Xét $4$ tài nguyên: (1) Rừng ngập mặn; (2) Dầu mỏ; (3) Năng lượng gió; (4) Nguồn lợi thủy sản. Có bao nhiêu tài nguyên thuộc nhóm **tài nguyên tái sinh**?',
                hintMd: 'Rừng ngập mặn và nguồn lợi thủy sản có thể tự phục hồi nếu khai thác hợp lí (tài nguyên tái sinh); dầu mỏ không tái sinh; gió là vĩnh cửu.',
                expectedAnswer: '2',
                solutionMd: 'Có **$2$** tài nguyên tái sinh: (1) và (4).',
              },
              {
                id: 'g12-sinh-c8-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Trong 4 hành động: (1) Tăng cường phân loại rác tại nguồn và tái chế; (2) Chuyển đổi rừng phòng hộ sang nuôi tôm công nghiệp ồ ạt; (3) Áp dụng nông nghiệp hữu cơ tuần hoàn; (4) Xây dựng hành lang đa dạng sinh học nối các mảnh rừng bị chia cắt. Có bao nhiêu hành động phù hợp với **phát triển bền vững**?',
                hintMd: '(1), (3), (4) đều bảo vệ hệ sinh thái và phát triển bền vững; (2) hủy hoại môi trường.',
                expectedAnswer: '3',
                solutionMd: 'Có **$3$** hành động phù hợp: (1), (3), (4).',
              },
            ],
          },
        ],
        trick: {
          tag: 'IN-SITU vs EX-SITU',
          title: 'Phân biệt nhanh In-situ / Ex-situ & Hành lang sinh thái',
          standardTime: '1 phút',
          proTime: '5 giây',
          standardMd: 'Lẫn lộn từ khóa tiếng Anh In-situ và Ex-situ.',
          proMd: '**In** = bên trong tự nhiên (**nguyên vị**); **Ex** = tách ra ngoài (**chuyển vị**). Còn **Hành lang đa dạng sinh học** nối các mảng rừng nhỏ giúp động vật di chuyển **tăng dòng gene, giảm giao phối cận huyết**!',
          traps: [
            'Bẫy nói "Bảo tồn chuyển vị (Ex-situ) tốt hơn hoàn toàn bảo tồn nguyên vị" — **SAI**! Bảo tồn nguyên vị luôn là **ưu tiên hàng đầu** vì giữ được tiến hóa tự nhiên và toàn bộ hệ sinh thái; chuyển vị chỉ là giải pháp bổ trợ khẩn cấp!',
          ],
        },
        quickChecks: [
          {
            id: 'g12-sinh-c8-l2-qc1',
            questionMd: 'Mục đích sinh thái quan trọng nhất của việc xây dựng các hành lang đa dạng sinh học kết nối những mảng rừng bị chia cắt là:',
            options: [
              'Tạo điều kiện cho các quần thể nhỏ trao đổi vốn gene, hạn chế suy thoái do giao phối cận huyết',
              'Ngăn chặn hoàn toàn sự di cư của các loài chim',
              'Tăng diện tích đất làm đường cao tốc xuyên rừng',
              'Đưa các loài ngoại lai xâm lấn vào rừng nhanh hơn',
            ],
            correctIdx: 0,
            explainMd: 'Hành lang sinh thái giúp các cá thể di chuyển qua lại giữa các mảng sinh cảnh, duy trì dòng gene và đa dạng di truyền.',
          },
        ],
      },
    ],
  },
]
