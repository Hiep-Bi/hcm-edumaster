import type { CurriculumChapter } from '@/types/curriculum'

export const G7_KHTN_CHAPTERS: CurriculumChapter[] = [
  // ==================== HK1 · HÓA HỌC ====================
  {
    id: 'g7-khtn-c1',
    grade: 7,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 1,
    titleKntt: 'Nguyên tử · Nguyên tố hóa học · Sơ lược Bảng tuần hoàn',
    titleCtst: 'Nguyên tử – Sơ lược về bảng tuần hoàn các nguyên tố hóa học',
    ctstRef: 'Chủ đề 1 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c1-l1',
        lessonNumber: 1,
        titleKntt: 'Nguyên tử, Cấu tạo hạt nhân – Vỏ electron & Khối lượng nguyên tử (amu)',
        titleCtst: 'Nguyên tử & Khối lượng nguyên tử',
        estimatedMinutes: 4,
        summaryBullets: [
          'Nguyên tử gồm **hạt nhân** (chứa proton $p$ mang điện $+1$ và neutron $n$ không mang điện) và **vỏ nguyên tử** (chứa electron $e$ mang điện $-1$).',
          'Nguyên tử luôn **trung hòa về điện** nên $p = e = Z$ (điện tích hạt nhân bằng $+p$).',
          'Vì khối lượng electron cực nhỏ ($\\approx 0{,}00055\\text{ amu}$), **khối lượng nguyên tử** tập trung hầu hết ở hạt nhân: $m_{\\text{nt}} \\approx p + n\\;(\\text{amu})$.',
        ],
        formulas: [
          { label: 'Trung hòa điện & Tổng số hạt', latex: '$p = e;\\quad S = p + e + n = 2p + n$', note: 'Nền tảng giải mọi bài toán nguyên tử!' },
          { label: 'Khối lượng nguyên tử (amu)', latex: '$m_{\\text{nt}} \\approx p + n\\;(\\text{amu})$', note: '1 amu ≈ 1,6605 × 10⁻²⁴ g' },
          { label: 'Phân bố electron tối đa (Z ≤ 20)', latex: '$\\text{Lớp 1: tối đa } 2e;\\quad \\text{Lớp 2: tối đa } 8e;\\quad \\text{Lớp 3: tối đa } 8e\\;(Z \\le 20)$', note: 'VD: Na (Z=11) → 2/8/1' },
        ],
        iupacTerms: [
          { formula: 'H', iupacName: 'Hydrogen', phonetic: '/ˈhaɪdrədʒən/', viName: 'Hiđrô (cũ)' },
          { formula: 'C', iupacName: 'Carbon', phonetic: '/ˈkɑːbən/', viName: 'Cacbon (cũ)' },
          { formula: 'N', iupacName: 'Nitrogen', phonetic: '/ˈnaɪtrədʒən/', viName: 'Nitơ (cũ)' },
          { formula: 'O', iupacName: 'Oxygen', phonetic: '/ˈɒksɪdʒən/', viName: 'Oxi (cũ)' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c1-l1-d1',
            typeName: 'Dạng 1: Xác định số p, n, e & Khối lượng nguyên tử (amu)',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dùng $p = e$ và $m_{\\text{nt}} \\approx p + n\\;(\\text{amu})$.',
              'Điền electron lần lượt từ lớp trong ra lớp ngoài ($2 \\to 8 \\to 8$) để xác định số lớp e và số e lớp ngoài cùng.',
            ],
            examplePromptMd: 'Nguyên tử Sodium ($\\ce{Na}$) có $11$ proton và $12$ neutron. Xác định số electron, khối lượng nguyên tử theo $\\text{amu}$ và số electron lớp ngoài cùng.',
            exampleSolutionMd:
              'Số electron $= p = 11$. Khối lượng nguyên tử $\\approx 11 + 12 = 23\\text{ amu}$. Phân bố electron vào các lớp: $2 / 8 / 1$ → có $3$ lớp và $1$ electron lớp ngoài cùng.',
            practiceItems: [
              {
                id: 'g7-khtn-c1-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nguyên tử Oxygen ($\\ce{O}$) có $8$ proton và $8$ neutron. Khối lượng nguyên tử Oxygen xấp xỉ bằng bao nhiêu $\\text{amu}$?',
                hintMd: 'Tính $p + n = 8 + 8$.',
                expectedAnswer: '16',
                solutionMd: '$m_{\\text{O}} \\approx 8 + 8 = 16\\text{ amu}$.',
              },
              {
                id: 'g7-khtn-c1-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nguyên tử Aluminium ($\\ce{Al}$) có $13$ electron. Hỏi nguyên tử Aluminium có bao nhiêu electron ở lớp ngoài cùng?',
                hintMd: 'Phân bố $13 = 2 + 8 + 3$.',
                expectedAnswer: '3',
                solutionMd: 'Lớp 1 có $2e$, lớp 2 có $8e$, lớp 3 còn lại $13 - 10 = 3e$ lớp ngoài cùng.',
              },
            ],
          },
          {
            id: 'g7-khtn-c1-l1-d2',
            typeName: 'Dạng 2: Bài toán tổng số hạt cơ bản $2p + n = S$',
            level: 'VAN_DUNG',
            methodSteps: [
              'Lập 2 phương trình từ tổng số hạt ($2p + n = S$) và hiệu hạt mang điện với không mang điện ($2p - n = d$).',
              'Cộng hai phương trình tìm $4p = S + d \\Rightarrow p$, rồi suy ra $n$.',
            ],
            examplePromptMd: 'Tổng số hạt p, n, e trong nguyên tử X là $34$, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là $10$. Tìm số proton của X.',
            exampleSolutionMd:
              'Ta có $2p + n = 34$ và $2p - n = 10$. Cộng vế theo vế: $4p = 44 \\Rightarrow p = 11$ (Sodium, $\\ce{Na}$), $n = 12$.',
            practiceItems: [
              {
                id: 'g7-khtn-c1-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tổng số hạt p, n, e trong nguyên tử Y là $36$, số hạt mang điện gấp đôi số hạt không mang điện ($2p = 2n$). Tìm số proton của Y.',
                hintMd: 'Vì $2p = 2n \\Rightarrow n = p$, thay vào $2p + n = 36 \\Rightarrow 3p = 36$.',
                expectedAnswer: '12',
                solutionMd: '$n = p \\Rightarrow 3p = 36 \\Rightarrow p = 12$ (Magnesium, $\\ce{Mg}$).',
              },
              {
                id: 'g7-khtn-c1-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nguyên tử Z có tổng số hạt là $40$, số hạt mang điện nhiều hơn số hạt không mang điện là $12$. Tìm số neutron của Z.',
                hintMd: '$2p + n = 40$ và $2p - n = 12 \\Rightarrow 4p = 52 \\Rightarrow p = 13$.',
                expectedAnswer: '14',
                solutionMd: '$4p = 40 + 12 = 52 \\Rightarrow p = 13 \\Rightarrow n = 40 - 26 = 14$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c1-l1-d3',
            typeName: 'Dạng 3: Tìm p khi chỉ biết tổng số hạt $S$ (Bất đẳng thức $1 \\le n/p \\le 1{,}5$ – Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Với nguyên tố bền $Z \\le 82$, áp dụng $p \\le n \\le 1{,}5p \\Leftrightarrow \\frac{S}{3{,}5} \\le p \\le \\frac{S}{3}$.',
              'Mẹo nhanh cho KHTN 7 ($Z \\le 20$): $p$ thường chính là phần nguyên của $S / 3$!',
            ],
            examplePromptMd: 'Nguyên tử nguyên tố X có tổng số hạt cơ bản là $21$. Xác định số proton của X.',
            exampleSolutionMd:
              'Áp dụng $\\frac{21}{3{,}5} \\le p \\le \\frac{21}{3} \\Leftrightarrow 6 \\le p \\le 7$. Nếu $p = 6 \\Rightarrow n = 9$ (Carbon không bền); nếu $p = 7 \\Rightarrow n = 7$ (Nitrogen, $m = 14\\text{ amu}$ — chuẩn!). Vậy $p = 7$.',
            practiceItems: [
              {
                id: 'g7-khtn-c1-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Nguyên tử R có tổng số hạt p, n, e bằng $28$. Biết R là nguyên tố phổ biến ($1 \\le n/p \\le 1{,}5$ và $m_{\\text{R}} = 19\\text{ amu}$). Tìm số proton của R.',
                hintMd: 'Ta có $2p + n = 28$ và $p + n = 19$; trừ vế theo vế ra ngay $p$!',
                expectedAnswer: '9',
                solutionMd: '$(2p + n) - (p + n) = 28 - 19 \\Rightarrow p = 9$ (Fluorine, $\\ce{F}$).',
              },
              {
                id: 'g7-khtn-c1-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Tổng số hạt trong nguyên tử M là $52$, số neutron nhiều hơn số proton là $1$. Tìm số proton của M.',
                hintMd: 'Thay $n = p + 1$ vào $2p + n = 52 \\Rightarrow 3p + 1 = 52$.',
                expectedAnswer: '17',
                solutionMd: '$3p + 1 = 52 \\Rightarrow 3p = 51 \\Rightarrow p = 17$ (Chlorine, $\\ce{Cl}$).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hóa 7',
          title: 'Biết Tổng số hạt $S$ và Hiệu $d$ → $p = \\frac{S + d}{4}$ trong 5 giây!',
          standardTime: '2 phút lập hệ',
          proTime: '5 giây',
          standardMd: 'Đặt ẩn giải hệ 2 phương trình dài dòng.',
          proMd: 'Bấm thẳng $p = (S + d)/4$ (VD: $S = 34, d = 10 \\Rightarrow p = 44/4 = 11$)!',
          traps: ['Nhầm "số hạt mang điện" chỉ là proton (SAI! Phải là cả proton VÀ electron = $2p$).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c1-l1-q1',
            questionMd: 'Hạt nhân nguyên tử được cấu tạo từ những loại hạt nào?',
            options: ['Proton và electron', 'Proton và neutron', 'Neutron và electron', 'Chỉ có proton'],
            correctIdx: 1,
            explainMd: 'Hạt nhân chứa proton ($+$) và neutron ($0$); electron ($-$) chuyển động ở lớp vỏ.',
          },
        ],
      },
      {
        id: 'g7-khtn-c1-l2',
        lessonNumber: 2,
        titleKntt: 'Nguyên tố hóa học & Sơ lược Bảng tuần hoàn các nguyên tố hóa học',
        titleCtst: 'Nguyên tố hóa học & Bảng tuần hoàn',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Nguyên tố hóa học** là tập hợp các nguyên tử có **cùng số proton** trong hạt nhân; tên gọi theo chuẩn **IUPAC tiếng Anh** (Hydrogen, Oxygen, Sodium, Potassium, Iron, Copper...).',
          'Trong **Bảng tuần hoàn**: **Số hiệu nguyên tử $Z =$ số $p =$ số $e$**; **Số thứ tự Chu kì $=$ số lớp electron**; **Số thứ tự Nhóm A $=$ số electron lớp ngoài cùng**.',
          'Phân loại 3 nhóm lớn: **Kim loại** (hầu hết nằm bên trái & giữa, thường có $1, 2, 3e$ ngoài cùng), **Phi kim** (góc trên bên phải, $5, 6, 7e$), **Khí hiếm** (nhóm VIIIA, $8e$ ngoài cùng bền vững, riêng $\\ce{He}$ có $2e$).',
        ],
        formulas: [
          { label: '3 quy tắc đọc vị trí Bảng tuần hoàn', latex: '$\\text{Ô} = Z = p;\\quad \\text{Chu kì} = \\text{số lớp } e;\\quad \\text{Nhóm A} = \\text{số } e \\text{ ngoài cùng}$', note: 'Chuẩn cho 20 nguyên tố đầu tiên (Z = 1 → 20)!' },
        ],
        iupacTerms: [
          { formula: 'Na', iupacName: 'Sodium', phonetic: '/ˈsəʊdiəm/', viName: 'Natri (cũ)' },
          { formula: 'K', iupacName: 'Potassium', phonetic: '/pəˈtæsiəm/', viName: 'Kali (cũ)' },
          { formula: 'Mg', iupacName: 'Magnesium', phonetic: '/mæɡˈniːziəm/', viName: 'Magiê (cũ)' },
          { formula: 'Fe', iupacName: 'Iron', phonetic: '/ˈaɪən/', viName: 'Sắt (cũ)' },
          { formula: 'Cu', iupacName: 'Copper', phonetic: '/ˈkɒpə(r)/', viName: 'Đồng (cũ)' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c1-l2-d1',
            typeName: 'Dạng 1: Xác định vị trí (Ô, Chu kì, Nhóm) từ cấu tạo nguyên tử',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm tổng số electron → chốt Ô nguyên tố ($Z$).',
              'Đếm số lớp electron → chốt Chu kì; đếm số $e$ lớp ngoài cùng → chốt Nhóm A và phân loại Kim loại/Phi kim/Khí hiếm.',
            ],
            examplePromptMd: 'Nguyên tử Magnesium ($\\ce{Mg}$) có $Z = 12$ (phân bố lớp $2/8/2$). Xác định vị trí trong bảng tuần hoàn và loại nguyên tố.',
            exampleSolutionMd:
              'Ô số $12$, Chu kì $3$ (có $3$ lớp e), Nhóm $\\text{IIA}$ (có $2e$ lớp ngoài cùng). $\\ce{Mg}$ là **kim loại**.',
            practiceItems: [
              {
                id: 'g7-khtn-c1-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Nguyên tố Chlorine ($\\ce{Cl}$) có $Z = 17$ (phân bố $2/8/7$). Chlorine thuộc chu kì mấy trong bảng tuần hoàn? (Nhập 1 chữ số)',
                hintMd: 'Đếm số lớp electron của $2/8/7$.',
                expectedAnswer: '3',
                solutionMd: 'Có $3$ lớp electron nên Chlorine thuộc **chu kì 3** (nhóm VIIA, phi kim).',
              },
              {
                id: 'g7-khtn-c1-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nguyên tố X nằm ở ô số $19$, chu kì $4$, nhóm IA. Hỏi X có bao nhiêu electron ở lớp ngoài cùng?',
                hintMd: 'Số thứ tự nhóm A bằng số electron lớp ngoài cùng.',
                expectedAnswer: '1',
                solutionMd: 'Thuộc nhóm IA nên có `1` electron lớp ngoài cùng (Potassium, $\\ce{K}$).',
              },
            ],
          },
          {
            id: 'g7-khtn-c1-l2-d2',
            typeName: 'Dạng 2: Bài toán ngược – Tìm nguyên tố từ vị trí Bảng tuần hoàn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Từ Chu kì → biết số lớp e (các lớp trong đã bão hòa $2, 8$).',
              'Từ Nhóm A → biết số $e$ lớp ngoài cùng → cộng lại ra $Z$ và gọi đúng tên IUPAC.',
            ],
            examplePromptMd: 'Nguyên tố X ở chu kì $2$, nhóm $\\text{VIA}$. Tìm số hiệu nguyên tử $Z$ và gọi tên IUPAC của X.',
            exampleSolutionMd:
              'Chu kì $2$ (2 lớp e), nhóm $\\text{VIA}$ ($6e$ ngoài cùng) → phân bố $2/6 \\Rightarrow Z = 2 + 6 = 8$ (**Oxygen**, $\\ce{O}$, phi kim).',
            practiceItems: [
              {
                id: 'g7-khtn-c1-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Nguyên tố Y ở chu kì $3$, nhóm $\\text{IIIA}$. Tìm số hiệu nguyên tử $Z$ của Y.',
                hintMd: '3 lớp e với $3e$ lớp ngoài cùng: $2 + 8 + 3$.',
                expectedAnswer: '13',
                solutionMd: 'Phân bố $2/8/3 \\Rightarrow Z = 13$ (Aluminium, $\\ce{Al}$).',
              },
              {
                id: 'g7-khtn-c1-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nguyên tố khí hiếm nào ở chu kì $2$ có lớp vỏ ngoài cùng bền vững gồm $8$ electron? Tìm $Z$ của nó.',
                hintMd: 'Chu kì 2, nhóm VIIIA: phân bố $2/8$.',
                expectedAnswer: '10',
                solutionMd: 'Phân bố $2/8 \\Rightarrow Z = 10$ (**Neon**, $\\ce{Ne}$).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Kí hiệu IUPAC 7',
          title: '5 cặp tên IUPAC – kí hiệu hay nhầm nhất bắt buộc nhớ lòng',
          standardTime: 'Hay viết sai kí hiệu',
          proTime: 'Chuẩn 100%',
          standardMd: 'Thấy chữ Sodium viết nhầm thành `So`, Iron viết thành `Ir`!',
          proMd: 'Thuộc bộ 5 ngoại lệ gốc Latin: **Sodium (`Na`)**, **Potassium (`K`)**, **Iron (`Fe`)**, **Copper (`Cu`)**, **Silver (`Ag`)**!',
          traps: ['Viết kí hiệu nguyên tố 2 chữ cái mà viết hoa cả 2 chữ (VD: `NA`, `CL` là SAI — phải là `Na`, `Cl`!).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c1-l2-q1',
            questionMd: 'Tên gọi đúng theo chuẩn IUPAC 2018 của nguyên tố có kí hiệu `K` là:',
            options: ['Kali', 'Potassium', 'Phosphorus', 'Krypton'],
            correctIdx: 1,
            explainMd: 'Theo chuẩn MOET 2018 (IUPAC), `K` là **Potassium**.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-khtn-c2',
    grade: 7,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'HOA_HOC',
    chapterNumber: 2,
    titleKntt: 'Phân tử – Liên kết hóa học',
    titleCtst: 'Phân tử (Đơn chất · Hợp chất · Liên kết · Hóa trị)',
    ctstRef: 'Chủ đề 2 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c2-l1',
        lessonNumber: 1,
        titleKntt: 'Đơn chất, Hợp chất, Khối lượng phân tử & Liên kết ion – Cộng hóa trị',
        titleCtst: 'Đơn chất – Hợp chất & Liên kết hóa học',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Đơn chất** tạo từ **1 nguyên tố hóa học** ($\\ce{O2, N2, Fe, Cu}$); **Hợp chất** tạo từ **2 nguyên tố trở lên** ($\\ce{H2O, NaCl, CO2}$).',
          '**Khối lượng phân tử (KLPT)** bằng tổng khối lượng các nguyên tử tạo nên phân tử (đơn vị $\\text{amu}$).',
          '**Liên kết ion**: hình thành do lực hút tĩnh điện giữa ion dương và ion âm (thường giữa **kim loại điển hình + phi kim điển hình**, VD: $\\ce{NaCl, MgO}$). **Liên kết cộng hóa trị**: hình thành nhờ **dùng chung cặp electron** (thường giữa **phi kim + phi kim**, VD: $\\ce{H2, H2O, CO2, NH3}$).',
        ],
        formulas: [
          { label: 'Khối lượng phân tử A_x B_y', latex: '$M_{A_x B_y} = x\\cdot M_A + y\\cdot M_B\\;(\\text{amu})$', note: 'H=1, C=12, N=14, O=16, Na=23, Mg=24, S=32, Cl=35,5, Ca=40' },
          { label: 'Nhận diện nhanh liên kết', latex: '$\\text{Kim loại + Phi kim} \\to \\text{Ion};\\quad \\text{Phi kim + Phi kim} \\to \\text{Cộng hóa trị}$', note: 'Mẹo nhận diện 99% chất ở THCS!' },
        ],
        iupacTerms: [
          { formula: 'NaCl', iupacName: 'Sodium chloride', phonetic: '/ˈsəʊdiəm ˈklɔːraɪd/', viName: 'Muối ăn' },
          { formula: 'CO2', iupacName: 'Carbon dioxide', phonetic: '/ˈkɑːbən daɪˈɒksaɪd/', viName: 'Khí cacbonic (cũ)' },
          { formula: 'MgO', iupacName: 'Magnesium oxide', phonetic: '/mæɡˈniːziəm ˈɒksaɪd/', viName: 'Magiê oxit (cũ)' },
          { formula: 'NH3', iupacName: 'Ammonia', phonetic: '/əˈməʊniə/', viName: 'Amoniac (cũ)' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c2-l1-d1',
            typeName: 'Dạng 1: Phân loại Đơn chất / Hợp chất & Tính khối lượng phân tử',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đếm số kí hiệu nguyên tố hóa học khác nhau: $1$ nguyên tố → đơn chất; $\\ge 2$ nguyên tố → hợp chất.',
              'Cộng tích (chỉ số × khối lượng nguyên tử) để ra KLPT (amu).',
            ],
            examplePromptMd: 'Tính khối lượng phân tử của Calcium carbonate ($\\ce{CaCO3}$), biết $\\ce{Ca}=40,\\; \\ce{C}=12,\\; \\ce{O}=16$.',
            exampleSolutionMd:
              '$M_{\\ce{CaCO3}} = 40 + 12 + 3 \\cdot 16 = 100\\text{ amu}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c2-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính khối lượng phân tử của Sulfuric acid ($\\ce{H2SO4}$), biết $\\ce{H}=1,\\; \\ce{S}=32,\\; \\ce{O}=16$ (amu).',
                hintMd: '$2\\cdot 1 + 32 + 4\\cdot 16$.',
                expectedAnswer: '98',
                solutionMd: '$M_{\\ce{H2SO4}} = 2 \\cdot 1 + 32 + 4 \\cdot 16 = 98\\text{ amu}$.',
              },
              {
                id: 'g7-khtn-c2-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Tính khối lượng phân tử của Carbon dioxide ($\\ce{CO2}$), biết $\\ce{C}=12,\\; \\ce{O}=16$ (amu).',
                hintMd: '$12 + 2\\cdot 16$.',
                expectedAnswer: '44',
                solutionMd: '$M_{\\ce{CO2}} = 12 + 2 \\cdot 16 = 44\\text{ amu}$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c2-l1-d2',
            typeName: 'Dạng 2: Phân biệt Liên kết ion vs Cộng hóa trị & Tính chất chất',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xét bản chất các nguyên tố tạo liên kết: kim loại + phi kim → ion; phi kim + phi kim → cộng hóa trị.',
              'Liên hệ tính chất vật lí: hợp chất ion thường là chất rắn, nhiệt độ nóng chảy cao, tan trong nước dẫn điện; chất cộng hóa trị thường nhiệt độ nóng chảy/sôi thấp hơn.',
            ],
            examplePromptMd: 'Phân loại liên kết trong các chất sau: $\\ce{NaCl},\\; \\ce{H2O},\\; \\ce{MgO},\\; \\ce{CO2}$.',
            exampleSolutionMd:
              '• **Liên kết ion**: $\\ce{NaCl}$ (Sodium + Chlorine), $\\ce{MgO}$ (Magnesium + Oxygen).\n• **Liên kết cộng hóa trị**: $\\ce{H2O}$ (Hydrogen + Oxygen), $\\ce{CO2}$ (Carbon + Oxygen).',
            practiceItems: [
              {
                id: 'g7-khtn-c2-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong phân tử nước ($\\ce{H2O}$), nguyên tử Oxygen góp chung bao nhiêu cặp electron với $2$ nguyên tử Hydrogen? (Nhập 1 chữ số)',
                hintMd: 'Mỗi liên kết $\\text{O–H}$ là 1 cặp electron dùng chung; có $2$ liên kết $\\text{O–H}$.',
                expectedAnswer: '2',
                solutionMd: 'Oxygen dùng chung $1$ cặp e với mỗi nguyên tử Hydrogen → tổng cộng `2` cặp electron dùng chung.',
              },
              {
                id: 'g7-khtn-c2-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Khi tạo thành hợp chất ion Magnesium oxide ($\\ce{MgO}$), mỗi nguyên tử $\\ce{Mg}$ ($2/8/2$) nhường bao nhiêu electron cho nguyên tử $\\ce{O}$ ($2/6$) để cả hai đạt lớp vỏ bền vững $8e$?',
                hintMd: '$\\ce{Mg}$ có $2e$ lớp ngoài cùng; $\\ce{O}$ thiếu $2e$ để đủ $8e$.',
                expectedAnswer: '2',
                solutionMd: 'Nguyên tử $\\ce{Mg}$ nhường `2` electron tạo ion dương $\\ce{Mg^{2+}}$, nguyên tử $\\ce{O}$ nhận `2` electron tạo ion âm $\\ce{O^{2-}}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Phân tử 7',
          title: 'Đơn chất $\\ce{O2, O3, Cl2}$ có chỉ số $2, 3$ vẫn là ĐƠN CHẤT!',
          standardTime: 'Hay bị bẫy trắc nghiệm',
          proTime: '3 giây',
          standardMd: 'Thấy $\\ce{O3}$ có $3$ nguyên tử liền tưởng là hợp chất.',
          proMd: 'Đếm số **loại nguyên tố** (số kí hiệu khác nhau), KHÔNG đếm số nguyên tử! $\\ce{O3}$ chỉ có 1 loại nguyên tố Oxygen → **Đơn chất**!',
          traps: ['Nhầm $\\ce{O2, N2, O3}$ là hợp chất vì có nhiều hơn 1 nguyên tử.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c2-l1-q1',
            questionMd: 'Chất nào sau đây có liên kết ion?',
            options: ['$\\ce{H2O}$', '$\\ce{CO2}$', '$\\ce{NaCl}$', '$\\ce{NH3}$'],
            correctIdx: 2,
            explainMd: 'Sodium chloride ($\\ce{NaCl}$) tạo bởi kim loại Sodium và phi kim Chlorine nên có liên kết ion.',
          },
        ],
      },
      {
        id: 'g7-khtn-c2-l2',
        lessonNumber: 2,
        titleKntt: 'Hóa trị, Quy tắc hóa trị & Lập công thức hóa học · Phần trăm nguyên tố',
        titleCtst: 'Hóa trị & Công thức hóa học',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Quy tắc hóa trị**: Trong hợp chất $A_x^a B_y^b$, tích chỉ số và hóa trị của nguyên tố này bằng tích chỉ số và hóa trị của nguyên tố kia: $x\\cdot a = y\\cdot b$.',
          'Mẹo lập nhanh CTHH: viết tỉ lệ $\\frac{x}{y} = \\frac{b}{a}$ rồi **rút gọn tối giản** thành chỉ số chéo!',
          '**Phần trăm khối lượng** của nguyên tố $A$ trong $A_x B_y$: $\\%A = \\frac{x\\cdot M_A}{M_{A_x B_y}} \\cdot 100\\%$.',
        ],
        formulas: [
          { label: 'Quy tắc hóa trị', latex: '$A_x^a B_y^b \\Rightarrow x\\cdot a = y\\cdot b \\Rightarrow \\frac{x}{y} = \\frac{b}{a}$', note: 'Nhớ rút gọn tỉ lệ b/a về phân số tối giản!' },
          { label: 'Phần trăm nguyên tố', latex: '$\\%A = \\frac{x \\cdot M_A}{M_{\\text{hợp chất}}} \\cdot 100\\%$', note: 'Tổng % các nguyên tố trong hợp chất luôn bằng 100%' },
        ],
        iupacTerms: [
          { formula: 'Al2O3', iupacName: 'Aluminium oxide', phonetic: '/ˌæljʊˈmɪniəm ˈɒksaɪd/', viName: 'Nhôm oxit (cũ)' },
          { formula: 'Fe2O3', iupacName: 'Iron(III) oxide', phonetic: '/ˈaɪən θriː ˈɒksaɪd/', viName: 'Sắt(III) oxit (cũ)' },
          { formula: 'Ca(OH)2', iupacName: 'Calcium hydroxide', phonetic: '/ˈkælsiəm haɪˈdrɒksaɪd/', viName: 'Canxi hiđroxit (cũ)' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c2-l2-d1',
            typeName: 'Dạng 1: Tính hóa trị & Lập CTHH theo quy tắc hóa trị',
            level: 'THONG_HIEU',
            methodSteps: [
              'Ghi hóa trị lên đầu mỗi nguyên tố/nhóm nguyên tử ($\\ce{O}$ hóa trị II, $\\ce{H}$ hóa trị I, $\\ce{OH}$ hóa trị I, $\\ce{SO4}$ hóa trị II).',
              'Đặt chéo hóa trị làm chỉ số rồi rút gọn nếu có ước chung lớn hơn $1$.',
            ],
            examplePromptMd: 'Lập công thức hóa học của hợp chất tạo bởi Aluminium (hóa trị III) và Oxygen (hóa trị II); tính hóa trị của Sulfur trong $\\ce{SO3}$.',
            exampleSolutionMd:
              '• $\\ce{Al}^{\\text{III}}_x \\ce{O}^{\\text{II}}_y \\Rightarrow \\frac{x}{y} = \\frac{2}{3} \\Rightarrow \\ce{Al2O3}$.\n• Trong $\\ce{SO3}$: $1\\cdot a = 3\\cdot 2 \\Rightarrow a = 6$ (hóa trị $\\text{VI}$).',
            practiceItems: [
              {
                id: 'g7-khtn-c2-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tính hóa trị của Carbon trong hợp chất $\\ce{CO2}$ (biết Oxygen hóa trị II). (Nhập số nguyên)',
                hintMd: '$1\\cdot a = 2\\cdot 2$.',
                expectedAnswer: '4',
                solutionMd: '$1\\cdot a = 2\\cdot 2 = 4 \\Rightarrow$ Carbon có hóa trị $\\text{IV}$ (`4`).',
              },
              {
                id: 'g7-khtn-c2-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hợp chất tạo bởi Calcium (hóa trị II) và nhóm $\\ce{NO3}$ (hóa trị I) có công thức hóa học là $\\ce{Ca(NO3)_y}$. Tìm chỉ số $y$.',
                hintMd: '$1\\cdot 2 = y\\cdot 1$.',
                expectedAnswer: '2',
                solutionMd: 'Theo quy tắc hóa trị: $1\\cdot 2 = y\\cdot 1 \\Rightarrow y = 2$, công thức là $\\ce{Ca(NO3)2}$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c2-l2-d2',
            typeName: 'Dạng 2: Tính phần trăm khối lượng nguyên tố trong hợp chất',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính khối lượng phân tử $M$ của hợp chất.',
              'Tính $\\%A = \\frac{x\\cdot M_A}{M} \\cdot 100\\%$.',
            ],
            examplePromptMd: 'Tính phần trăm khối lượng của nguyên tố Iron ($\\ce{Fe}=56$) trong Iron(III) oxide ($\\ce{Fe2O3}$, $\\ce{O}=16$).',
            exampleSolutionMd:
              '$M_{\\ce{Fe2O3}} = 2\\cdot 56 + 3\\cdot 16 = 160\\text{ amu}$. $\\%\\ce{Fe} = \\frac{112}{160} \\cdot 100\\% = 70\\%$.',
            practiceItems: [
              {
                id: 'g7-khtn-c2-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tính phần trăm khối lượng của Sulfur ($\\ce{S}=32$) trong Sulfur dioxide ($\\ce{SO2}$, $\\ce{O}=16$). (Nhập số, bỏ dấu %)',
                hintMd: '$M_{\\ce{SO2}} = 32 + 32 = 64$.',
                expectedAnswer: '50',
                solutionMd: '$\\%\\ce{S} = \\frac{32}{64} \\cdot 100\\% = 50\\%$.',
              },
              {
                id: 'g7-khtn-c2-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tính phần trăm khối lượng của Calcium ($\\ce{Ca}=40$) trong đá vôi $\\ce{CaCO3}$ ($M = 100\\text{ amu}$). (Nhập số, bỏ dấu %)',
                hintMd: '$\\frac{40}{100} \\cdot 100\\%$.',
                expectedAnswer: '40',
                solutionMd: '$\\%\\ce{Ca} = \\frac{40}{100} \\cdot 100\\% = 40\\%$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c2-l2-d3',
            typeName: 'Dạng 3: Tìm CTHH khi biết phần trăm khối lượng & KLPT (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Tính khối lượng từng nguyên tố trong 1 phân tử: $m_A = M \\cdot \\%A$.',
              'Chia cho khối lượng nguyên tử từng nguyên tố để tìm chỉ số $x = m_A / M_A$, $y = m_B / M_B$.',
            ],
            examplePromptMd: 'Hợp chất khí X tạo bởi Carbon và Hydrogen có KLPT $= 16\\text{ amu}$, trong đó Carbon chiếm $75\\%$, Hydrogen chiếm $25\\%$. Tìm CTHH của X.',
            exampleSolutionMd:
              '$m_{\\ce{C}} = 16 \\cdot 75\\% = 12 \\Rightarrow x = 12/12 = 1$. $m_{\\ce{H}} = 16 \\cdot 25\\% = 4 \\Rightarrow y = 4/1 = 4$. Vậy CTHH là $\\ce{CH4}$ (Methane).',
            practiceItems: [
              {
                id: 'g7-khtn-c2-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Hợp chất Y gồm Sulfur ($\\ce{S}=32$) và Oxygen ($\\ce{O}=16$) có KLPT $= 80\\text{ amu}$, trong đó $\\%\\ce{S} = 40\\%$. Tìm chỉ số của nguyên tử Oxygen trong Y.',
                hintMd: '$m_{\\ce{O}} = 80 \\cdot 60\\% = 48 \\Rightarrow y = 48 / 16$.',
                expectedAnswer: '3',
                solutionMd: '$m_{\\ce{S}} = 80 \\cdot 40\\% = 32 \\Rightarrow x = 1$; $m_{\\ce{O}} = 80 - 32 = 48 \\Rightarrow y = 48/16 = 3$. CTHH là $\\ce{SO3}$, chỉ số Oxygen là `3`.',
              },
              {
                id: 'g7-khtn-c2-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Hợp chất khí Z gồm Nitrogen ($\\ce{N}=14$) và Oxygen ($\\ce{O}=16$) có KLPT $= 46\\text{ amu}$, trong đó Oxygen chiếm $69{,}57\\%$. Tìm chỉ số của Oxygen trong Z.',
                hintMd: '$m_{\\ce{O}} \\approx 46 \\cdot 0{,}6957 \\approx 32 \\Rightarrow y = 32 / 16$.',
                expectedAnswer: '2',
                solutionMd: '$m_{\\ce{O}} \\approx 32 \\Rightarrow y = 2$; $m_{\\ce{N}} = 46 - 32 = 14 \\Rightarrow x = 1$. CTHH là $\\ce{NO2}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo CTHH 7',
          title: 'Đặt chéo hóa trị nhớ RÚT GỌN trước khi chốt công thức!',
          standardTime: 'Hay ghi sai chỉ số chẵn',
          proTime: '5 giây',
          standardMd: 'Ghép $\\ce{C}^{\\text{IV}}$ và $\\ce{O}^{\\text{II}}$ ghi nhầm thành $\\ce{C2O4}$ hoặc $\\ce{Mg2O2}$!',
          proMd: 'Rút gọn ngay tỉ số hóa trị: $\\frac{2}{4} = \\frac{1}{2} \\Rightarrow \\ce{CO2}$; $\\frac{2}{2} = \\frac{1}{1} \\Rightarrow \\ce{MgO}$!',
          traps: ['Quên ngoặc nhóm nguyên tử khi chỉ số $\\ge 2$: viết $\\ce{CaOH2}$ là SAI, phải là $\\ce{Ca(OH)2}$!'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c2-l2-q1',
            questionMd: 'Công thức hóa học đúng của hợp chất tạo bởi Iron(III) và nhóm $\\ce{SO4}$ (hóa trị II) là:',
            options: ['$\\ce{FeSO4}$', '$\\ce{Fe2SO4}$', '$\\ce{Fe2(SO4)3}$', '$\\ce{Fe3(SO4)2}$'],
            correctIdx: 2,
            explainMd: '$\\ce{Fe}^{\\text{III}}_x (\\ce{SO4})^{\\text{II}}_y \\Rightarrow x = 2, y = 3 \\Rightarrow \\ce{Fe2(SO4)3}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK1 · VẬT LÍ ====================
  {
    id: 'g7-khtn-c3',
    grade: 7,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 3,
    titleKntt: 'Tốc độ',
    titleCtst: 'Tốc độ',
    ctstRef: 'Chủ đề 3 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c3-l1',
        lessonNumber: 1,
        titleKntt: 'Tốc độ chuyển động ($v = s/t$), Đổi đơn vị $\\text{km/h} \\leftrightarrow \\text{m/s}$ & Bài toán 2 xe',
        titleCtst: 'Tốc độ của chuyển động & Đo tốc độ',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Tốc độ** cho biết mức độ nhanh hay chậm của chuyển động: $v = \\frac{s}{t}$ (đơn vị chuẩn SI là $\\text{m/s}$, thông dụng là $\\text{km/h}$).',
          'Đổi đơn vị cực nhanh: $\\text{km/h} \\xrightarrow{: 3{,}6} \\text{m/s}$ và $\\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$ (mốc vàng: $36\\text{ km/h} = 10\\text{ m/s}$).',
          '**Tốc độ trung bình** nhiều chặng: $v_{tb} = \\frac{s_1 + s_2}{t_1 + t_2}$ (**KHÔNG** lấy trung bình cộng $\\frac{v_1 + v_2}{2}$!).',
        ],
        formulas: [
          { label: 'Tam giác tốc độ', latex: '$v = \\frac{s}{t};\\quad s = v\\cdot t;\\quad t = \\frac{s}{v}$', note: 'Đồng bộ đơn vị (km & h hoặc m & s) trước khi bấm máy' },
          { label: 'Tốc độ trung bình', latex: '$v_{tb} = \\frac{s_1 + s_2}{t_1 + t_2}$', note: 'Nếu s₁ = s₂ thì v_tb = 2v₁v₂ / (v₁ + v₂)' },
          { label: 'Hai xe gặp nhau', latex: '$t_{\\text{ngược chiều}} = \\frac{S}{v_1 + v_2};\\quad t_{\\text{đuổi kịp}} = \\frac{S}{|v_1 - v_2|}$', note: 'Xuất phát cùng thời điểm' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c3-l1-d1',
            typeName: 'Dạng 1: Tính $v, s, t$ & Đổi đơn vị $\\text{km/h} \\leftrightarrow \\text{m/s}$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi thời gian phút sang giờ (chia $60$) hoặc sang giây (nhân $60$) để khớp đơn vị quãng đường.',
              'Thay vào $v = s/t$, rồi chia/nhân $3{,}6$ nếu đề hỏi đổi đơn vị.',
            ],
            examplePromptMd: 'Một xe máy đi quãng đường $27\\text{ km}$ hết $45\\text{ phút}$. Tính tốc độ xe theo $\\text{km/h}$ và $\\text{m/s}$.',
            exampleSolutionMd:
              '$t = 45\\text{ phút} = 0{,}75\\text{ h} \\Rightarrow v = \\frac{27}{0{,}75} = 36\\text{ km/h} = 10\\text{ m/s}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c3-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đổi tốc độ $54\\text{ km/h}$ sang đơn vị $\\text{m/s}$.',
                hintMd: 'Chia cho $3{,}6$.',
                expectedAnswer: '15',
                solutionMd: '$54 : 3{,}6 = 15\\text{ m/s}$.',
              },
              {
                id: 'g7-khtn-c3-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Một vận động viên chạy với tốc độ $8\\text{ m/s}$ trong $25\\text{ s}$. Tính quãng đường chạy được (mét).',
                hintMd: '$s = v \\cdot t = 8 \\cdot 25$.',
                expectedAnswer: '200',
                solutionMd: '$s = 8 \\cdot 25 = 200\\text{ m}$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c3-l1-d2',
            typeName: 'Dạng 2: Tính tốc độ trung bình trên nhiều chặng đường',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính tổng quãng đường $S = s_1 + s_2$ và tổng thời gian $T = t_1 + t_2$ (bao gồm cả thời gian dừng nghỉ nếu có).',
              'Lấy $v_{tb} = S / T$.',
            ],
            examplePromptMd: 'Một người đi xe đạp chặng 1 dài $12\\text{ km}$ hết $0{,}5\\text{ h}$, chặng 2 dài $18\\text{ km}$ hết $1\\text{ h}$. Tính tốc độ trung bình cả quãng đường.',
            exampleSolutionMd:
              '$v_{tb} = \\frac{12 + 18}{0{,}5 + 1} = \\frac{30}{1{,}5} = 20\\text{ km/h}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c3-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một ô tô đi nửa quãng đường đầu dài $30\\text{ km}$ với tốc độ $30\\text{ km/h}$, nửa sau $30\\text{ km}$ với tốc độ $60\\text{ km/h}$. Tính tốc độ trung bình cả quãng đường ($\\text{km/h}$).',
                hintMd: '$t_1 = 1\\text{ h},\\; t_2 = 0{,}5\\text{ h} \\Rightarrow v_{tb} = \\frac{60}{1 + 0{,}5}$.',
                expectedAnswer: '40',
                solutionMd: '$t_1 = 1\\text{ h},\\; t_2 = 0{,}5\\text{ h} \\Rightarrow v_{tb} = \\frac{30 + 30}{1 + 0{,}5} = 40\\text{ km/h}$.',
              },
              {
                id: 'g7-khtn-c3-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Một người đi bộ $3\\text{ km}$ trong $0{,}5\\text{ h}$, dừng nghỉ $0{,}25\\text{ h}$, rồi đi tiếp $3\\text{ km}$ trong $0{,}75\\text{ h}$. Tính tốc độ trung bình cả hành trình ($\\text{km/h}$).',
                hintMd: 'Tổng thời gian $T = 0{,}5 + 0{,}25 + 0{,}75 = 1{,}5\\text{ h}$.',
                expectedAnswer: '4',
                solutionMd: '$v_{tb} = \\frac{3 + 3}{0{,}5 + 0{,}25 + 0{,}75} = \\frac{6}{1{,}5} = 4\\text{ km/h}$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c3-l1-d3',
            typeName: 'Dạng 3: Bài toán 2 xe gặp nhau ngược chiều & đuổi kịp nhau (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Đi ngược chiều từ hai đầu cách nhau $S$: $t = \\frac{S}{v_1 + v_2}$.',
              'Đi cùng chiều đuổi nhau cách nhau $S$: $t = \\frac{S}{v_1 - v_2}$ ($v_1 > v_2$).',
            ],
            examplePromptMd: 'Hai xe khởi hành cùng lúc ngược chiều từ $A$ và $B$ cách nhau $180\\text{ km}$ với tốc độ $40\\text{ km/h}$ và $50\\text{ km/h}$. Hỏi sau mấy giờ hai xe gặp nhau và vị trí gặp cách $A$ bao nhiêu km?',
            exampleSolutionMd:
              '$t = \\frac{180}{40 + 50} = 2\\text{ h}$. Vị trí gặp cách $A$: $s_1 = 40 \\cdot 2 = 80\\text{ km}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c3-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Hai bạn đi xe đạp ngược chiều từ 2 điểm cách nhau $45\\text{ km}$ với tốc độ $12\\text{ km/h}$ và $18\\text{ km/h}$. Sau bao nhiêu giờ hai bạn gặp nhau?',
                hintMd: '$t = \\frac{45}{12 + 18}$.',
                expectedAnswer: '1.5',
                solutionMd: '$t = \\frac{45}{12 + 18} = \\frac{45}{30} = 1{,}5\\text{ giờ}$.',
              },
              {
                id: 'g7-khtn-c3-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Xe máy đi trước ô tô $30\\text{ km}$ cùng chiều. Xe máy đi với $40\\text{ km/h}$, ô tô đuổi theo với $60\\text{ km/h}$. Sau mấy giờ ô tô đuổi kịp xe máy?',
                hintMd: '$t = \\frac{30}{60 - 40}$.',
                expectedAnswer: '1.5',
                solutionMd: '$t = \\frac{30}{60 - 40} = \\frac{30}{20} = 1{,}5\\text{ giờ}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Vật lí 7',
          title: '2 nửa quãng đường bằng nhau → $v_{tb} = \\frac{2v_1 v_2}{v_1 + v_2}$ (KHÔNG lấy $(v_1+v_2)/2$!)',
          standardTime: '3 phút',
          proTime: '10 giây',
          standardMd: 'Lấy nhầm $(30 + 60)/2 = 45\\text{ km/h}$ → sai bẫy kinh điển!',
          proMd: 'Bấm ngay $\\frac{2 \\cdot 30 \\cdot 60}{30 + 60} = \\frac{3600}{90} = 40\\text{ km/h}$!',
          traps: ['Quên cộng thời gian dừng nghỉ vào mẫu số tổng thời gian $T$.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c3-l1-q1',
            questionMd: 'Đổi $20\\text{ m/s}$ sang $\\text{km/h}$ được:',
            options: ['$5{,}56\\text{ km/h}$', '$36\\text{ km/h}$', '$72\\text{ km/h}$', '$54\\text{ km/h}$'],
            correctIdx: 2,
            explainMd: '$20 \\cdot 3{,}6 = 72\\text{ km/h}$.',
          },
        ],
      },
      {
        id: 'g7-khtn-c3-l2',
        lessonNumber: 2,
        titleKntt: 'Đồ thị quãng đường – thời gian $(s, t)$ & Tốc độ và An toàn giao thông',
        titleCtst: 'Đồ thị quãng đường – thời gian & Ảnh hưởng của tốc độ trong ATGT',
        estimatedMinutes: 3,
        summaryBullets: [
          'Trên **đồ thị $(s, t)$** (trục ngang $t$, trục đứng $s$): đoạn thẳng **xiên lên** biểu diễn chuyển động đều (càng dốc tốc độ càng lớn); đoạn thẳng **nằm ngang song song trục $t$** biểu diễn vật **đứng yên**.',
          'Tính tốc độ từ đồ thị: chọn 2 điểm trên đoạn thẳng xiên rồi tính $v = \\frac{s_2 - s_1}{t_2 - t_1}$.',
          '**Quy tắc 3 giây** giữ khoảng cách an toàn trên đường khô ráo: $d_{\\text{an toàn}} \\approx v\\;(\\text{m/s}) \\times 3\\text{ s}$; tốc độ càng cao thì quãng đường phanh càng dài (tỉ lệ với $v^2$).',
        ],
        formulas: [
          { label: 'Độ dốc đồ thị (s, t)', latex: '$v = \\frac{\\Delta s}{\\Delta t} = \\frac{s_2 - s_1}{t_2 - t_1}$', note: 'Đoạn nằm ngang ⇒ Δs = 0 ⇒ v = 0 (đứng yên)' },
          { label: 'Quy tắc 3 giây ATGT', latex: '$d_{\\text{an toàn}} = v\\;(\\text{m/s}) \\cdot 3\\text{ s}$', note: 'Đổi tốc độ về m/s trước khi nhân 3!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c3-l2-d1',
            typeName: 'Dạng 1: Đọc đồ thị quãng đường – thời gian $(s, t)$',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc tọa độ $(t; s)$ của các điểm gấp khúc trên đồ thị.',
              'Đoạn nằm ngang là thời gian vật dừng nghỉ; tốc độ mỗi chặng lấy hiệu quãng đường chia hiệu thời gian.',
            ],
            examplePromptMd: 'Đồ thị $(s, t)$ của một xe gồm 3 đoạn nối các điểm $O(0\\text{ h}; 0\\text{ km}) \\to A(1\\text{ h}; 40\\text{ km}) \\to B(1{,}5\\text{ h}; 40\\text{ km}) \\to C(2{,}5\\text{ h}; 100\\text{ km})$. Tính thời gian xe dừng nghỉ và tốc độ trên chặng $BC$.',
            exampleSolutionMd:
              'Trên đoạn $AB$, quãng đường không đổi $40\\text{ km}$ nên xe đứng yên trong $1{,}5 - 1 = 0{,}5\\text{ h}$. Tốc độ trên chặng $BC$: $v_{BC} = \\frac{100 - 40}{2{,}5 - 1{,}5} = 60\\text{ km/h}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c3-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Từ đồ thị ví dụ trên ($O(0;0) \\to A(1;40) \\to B(1{,}5;40) \\to C(2{,}5;100)$), tính tốc độ trung bình của xe trên cả hành trình $OC$ ($\\text{km/h}$).',
                hintMd: 'Lấy tổng quãng đường $100\\text{ km}$ chia tổng thời gian $2{,}5\\text{ h}$.',
                expectedAnswer: '40',
                solutionMd: '$v_{tb} = \\frac{100}{2{,}5} = 40\\text{ km/h}$.',
              },
              {
                id: 'g7-khtn-c3-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Đồ thị $(s, t)$ của một người đi bộ là đoạn thẳng đi qua gốc $O(0;0)$ và điểm $M(10\\text{ s}; 15\\text{ m})$. Tính tốc độ người đó ($\\text{m/s}$).',
                hintMd: '$v = 15 / 10$.',
                expectedAnswer: '1.5',
                solutionMd: '$v = \\frac{15}{10} = 1{,}5\\text{ m/s}$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c3-l2-d2',
            typeName: 'Dạng 2: Ứng dụng tốc độ & Quy tắc 3 giây an toàn giao thông',
            level: 'VAN_DUNG',
            methodSteps: [
              'Đổi tốc độ giới hạn từ $\\text{km/h}$ sang $\\text{m/s}$ (chia $3{,}6$).',
              'Nhân với $3\\text{ s}$ để ước tính khoảng cách an toàn tối thiểu giữa hai xe.',
            ],
            examplePromptMd: 'Một ô tô chạy trên cao tốc với tốc độ $72\\text{ km/h}$. Theo quy tắc 3 giây, xe cần giữ khoảng cách an toàn tối thiểu bao nhiêu mét với xe phía trước?',
            exampleSolutionMd:
              'Đổi $72\\text{ km/h} = 20\\text{ m/s}$. Khoảng cách an toàn tối thiểu: $d = 20 \\cdot 3 = 60\\text{ m}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c3-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Theo quy tắc 3 giây, một ô tô chạy với tốc độ $108\\text{ km/h}$ trên đường cao tốc cần giữ khoảng cách an toàn tối thiểu bao nhiêu mét?',
                hintMd: 'Đổi $108\\text{ km/h} = 30\\text{ m/s}$, rồi nhân $3\\text{ s}$.',
                expectedAnswer: '90',
                solutionMd: '$108 : 3{,}6 = 30\\text{ m/s} \\Rightarrow d = 30 \\cdot 3 = 90\\text{ m}$.',
              },
              {
                id: 'g7-khtn-c3-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Biển báo khoảng cách tối thiểu trên đường ghi $55\\text{ m}$ áp dụng cho dải tốc độ $60 - 80\\text{ km/h}$. Nếu xe đang đi với tốc độ $72\\text{ km/h}$ và người lái mất $0{,}5\\text{ s}$ phản xạ trước khi đạp phanh, trong thời gian phản xạ đó xe đã đi thêm bao nhiêu mét?',
                hintMd: '$72\\text{ km/h} = 20\\text{ m/s}$, nhân $0{,}5\\text{ s}$.',
                expectedAnswer: '10',
                solutionMd: '$s_{\\text{phản xạ}} = 20 \\cdot 0{,}5 = 10\\text{ m}$ (chưa kể quãng đường phanh sau đó!).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Đồ thị 7',
          title: 'So sánh 2 xe trên cùng đồ thị $(s, t)$: Đường nào DỐC hơn (gần trục $s$ hơn) thì xe đó chạy NHANH hơn!',
          standardTime: '1 phút tính cả 2 xe',
          proTime: '3 giây',
          standardMd: 'Đọc số tính từng $v_1, v_2$ dù đề chỉ hỏi xe nào nhanh hơn.',
          proMd: 'Nhìn góc nghiêng với trục thời gian $Ot$: đường dốc đứng hơn → tốc độ lớn hơn; đường nằm ngang → đứng yên ($v = 0$)!',
          traps: ['Nhầm đoạn nằm ngang trên đồ thị $(s, t)$ là "chuyển động đều" (SAI! Đó là trạng thái đứng yên).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c3-l2-q1',
            questionMd: 'Trên đồ thị quãng đường – thời gian $(s, t)$, một đoạn thẳng nằm ngang song song trục thời gian cho biết vật đang:',
            options: ['Chuyển động nhanh dần', 'Chuyển động đều', 'Đứng yên', 'Đi lùi lại'],
            correctIdx: 2,
            explainMd: 'Quãng đường $s$ không thay đổi theo thời gian chứng tỏ vật đang đứng yên.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-khtn-c4',
    grade: 7,
    semester: 1,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 4,
    titleKntt: 'Âm thanh',
    titleCtst: 'Âm thanh',
    ctstRef: 'Chủ đề 4 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c4-l1',
        lessonNumber: 1,
        titleKntt: 'Sóng âm, Môi trường truyền âm, Độ cao (Tần số) & Độ to (Biên độ)',
        titleCtst: 'Mô tả sóng âm · Độ to và độ cao của âm',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Nguồn âm** là vật dao động phát ra sóng âm. Sóng âm truyền được trong **rắn, lỏng, khí** ($v_{\\text{rắn}} > v_{\\text{lỏng}} > v_{\\text{khí}}$) và **KHÔNG truyền được trong chân không**.',
          '**Tần số $f$** (số dao động trong $1\\text{ giây}$, đơn vị $\\text{Hz}$) quyết định **Độ cao** của âm: $f$ càng lớn → âm càng cao (bổng). Tai người nghe được từ $20\\text{ Hz}$ đến $20\\,000\\text{ Hz}$.',
          '**Biên độ dao động** quyết định **Độ to** của âm (đo bằng decibel $\\text{dB}$): biên độ càng lớn → âm càng to.',
        ],
        formulas: [
          { label: 'Tần số dao động', latex: '$f = \\frac{N}{t}\\;(\\text{Hz})$', note: 'N: số dao động; t: thời gian (bắt buộc đổi ra giây!)' },
          { label: 'Tốc độ truyền âm', latex: '$v_{\\text{rắn}} > v_{\\text{lỏng}} > v_{\\text{khí}} > 0\\;(\\text{chân không})$', note: 'Trong không khí 20°C: v ≈ 340 m/s' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c4-l1-d1',
            typeName: 'Dạng 1: Tính tần số dao động $f$ & So sánh độ cao của âm',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đổi thời gian $t$ sang đơn vị **giây (`s`)**.',
              'Tính $f = N / t\\;(\\text{Hz})$; so sánh $f$ để biết âm nào cao/bổng hơn và kiểm tra có nằm trong ngưỡng nghe $20 - 20\\,000\\text{ Hz}$ không.',
            ],
            examplePromptMd: 'Một lá thép thực hiện $600$ dao động trong $2\\text{ giây}$. Tính tần số dao động và cho biết tai người có nghe thấy âm này không.',
            exampleSolutionMd:
              '$f = \\frac{600}{2} = 300\\text{ Hz}$. Vì $20\\text{ Hz} \\le 300\\text{ Hz} \\le 20\\,000\\text{ Hz}$ nên tai người nghe thấy âm này.',
            practiceItems: [
              {
                id: 'g7-khtn-c4-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một con lắc thực hiện $1200$ dao động trong $1\\text{ phút}$. Tính tần số dao động của con lắc ($\\text{Hz}$).',
                hintMd: 'Đổi $1\\text{ phút} = 60\\text{ s}$, rồi lấy $1200 / 60$.',
                expectedAnswer: '20',
                solutionMd: '$t = 60\\text{ s} \\Rightarrow f = \\frac{1200}{60} = 20\\text{ Hz}$.',
              },
              {
                id: 'g7-khtn-c4-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Dây đàn A dao động với tần số $440\\text{ Hz}$, dây đàn B thực hiện $1500$ dao động trong $5\\text{ s}$. Dây nào phát ra âm trầm hơn? (Nhập `A` hoặc `B`)',
                hintMd: 'Tính $f_B = 1500 / 5 = 300\\text{ Hz} < 440\\text{ Hz}$.',
                expectedAnswer: 'B',
                solutionMd: '$f_B = 300\\text{ Hz} < f_A = 440\\text{ Hz}$, nên dây `B` phát ra âm trầm (thấp) hơn.',
              },
            ],
          },
          {
            id: 'g7-khtn-c4-l1-d2',
            typeName: 'Dạng 2: Đọc dao động kí & Giải thích truyền âm qua các môi trường',
            level: 'VAN_DUNG',
            methodSteps: [
              'Trên màn hình dao động kí: **số đỉnh sóng dày hơn** → tần số lớn hơn (âm cao hơn); **đỉnh sóng nhô cao hơn** → biên độ lớn hơn (âm to hơn).',
              'Chú ý độ trễ truyền âm trong chất rắn vs không khí ($t_{\\text{rắn}} < t_{\\text{khí}}$).',
            ],
            examplePromptMd: 'Gõ mạnh vào một đầu ống thép dài $1020\\text{ m}$ (biết $v_{\\text{không khí}} = 340\\text{ m/s}$, $v_{\\text{thép}} = 6100\\text{ m/s}$). Người áp tai ở đầu kia nghe thấy mấy tiếng gõ và tiếng nào tới trước?',
            exampleSolutionMd:
              'Nghe thấy **2 tiếng gõ** tách biệt: tiếng truyền qua thép tới trước ($t_1 \\approx 0{,}17\\text{ s}$), sau đó mới tới tiếng truyền qua không khí ($t_2 = 1020/340 = 3\\text{ s}$).',
            practiceItems: [
              {
                id: 'g7-khtn-c4-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong một cơn giông, em thấy tia chớp rồi sau đúng $4\\text{ giây}$ mới nghe thấy tiếng sấm (biết $v_{\\text{âm}} = 340\\text{ m/s}$, ánh sáng truyền gần như tức thời). Nơi xảy ra sét cách em bao nhiêu mét?',
                hintMd: '$s = v \\cdot t = 340 \\cdot 4$.',
                expectedAnswer: '1360',
                solutionMd: '$s = 340 \\cdot 4 = 1360\\text{ m}$.',
              },
              {
                id: 'g7-khtn-c4-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao các phi hành gia ngoài vũ trụ (trên Mặt Trăng) dù đứng rất gần nhau vẫn không thể nói chuyện trực tiếp mà phải dùng bộ đàm sóng vô tuyến?',
                hintMd: 'Ngoài không gian là môi trường chân không.',
                solutionMd: 'Trên Mặt Trăng là môi trường **chân không** (không có không khí/hạt vật chất để lan truyền dao động), nên **sóng âm không truyền được**; các phi hành gia phải dùng sóng vô tuyến.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Âm thanh 7',
          title: 'Gắn cặp bất di bất dịch: **Tần số – Độ CAO**, **Biên độ – Độ TO**!',
          standardTime: 'Hay nhầm 2 cặp với nhau',
          proTime: '3 giây',
          standardMd: 'Đánh trống mạnh tưởng âm cao lên.',
          proMd: 'Đánh trống mạnh → mặt trống lệch xa hơn → tăng **Biên độ** → âm **TO hơn** (tần số và độ cao KHÔNG đổi!).',
          traps: ['Quên đổi phút sang giây khi tính tần số $f = N/t$.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c4-l1-q1',
            questionMd: 'Khi gảy dây đàn mạnh hơn, âm phát ra sẽ thay đổi như thế nào?',
            options: ['Âm cao hơn', 'Âm trầm hơn', 'Âm to hơn do biên độ dao động lớn hơn', 'Tần số tăng gấp đôi'],
            correctIdx: 2,
            explainMd: 'Gảy mạnh làm tăng biên độ dao động nên âm phát ra to hơn.',
          },
        ],
      },
      {
        id: 'g7-khtn-c4-l2',
        lessonNumber: 2,
        titleKntt: 'Phản xạ âm, Tiếng vang & Chống ô nhiễm tiếng ồn',
        titleCtst: 'Phản xạ âm & Chống ô nhiễm tiếng ồn',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Phản xạ âm** xảy ra khi sóng âm gặp vật cản; vật có bề mặt **cứng, phẳng, nhẵn** (tường gạch, mặt đá, kính) phản xạ âm tốt; vật **mềm, xốp, gồ ghề** (rèm nhung, xốp, tấm tiêu âm) hấp thụ âm tốt.',
          '**Tiếng vang** nghe được khi âm phản xạ tới tai **chậm hơn âm trực tiếp ít nhất $\\frac{1}{15}\\text{ giây}$** (ứng với khoảng cách tới tường $d \\ge \\frac{340}{30} \\approx 11{,}35\\text{ m}$).',
          'Công thức đo khoảng cách bằng sóng âm phản xạ (sonar đáy biển, hang động): $d = \\frac{v \\cdot t}{2}$ (NHỚ CHIA 2 vì âm đi cả lượt đi lẫn lượt về!).',
        ],
        formulas: [
          { label: 'Đo khoảng cách bằng tiếng vang / siêu âm', latex: '$d = \\frac{v \\cdot t}{2}$', note: 'Quãng đường sóng âm đi = 2d (đi tới vật cản rồi dội về!)' },
          { label: 'Điều kiện nghe tiếng vang (không khí)', latex: '$t \\ge \\frac{1}{15}\\text{ s} \\Rightarrow d \\ge 11{,}35\\text{ m}$', note: 'Với v = 340 m/s' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c4-l2-d1',
            typeName: 'Dạng 1: Phân loại vật phản xạ âm tốt / hấp thụ âm tốt & chống tiếng ồn',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra đặc điểm bề mặt vật liệu: cứng nhẵn → phản xạ tốt; mềm xốp → hấp thụ (cách âm) tốt.',
              'Đề xuất 3 nhóm giải pháp chống ô nhiễm tiếng ồn: tác động vào nguồn âm, phân tán/ngăn đường truyền (trồng cây, tường cách âm), bảo vệ người nghe.',
            ],
            examplePromptMd: 'Vì sao tường trong rạp chiếu phim hoặc phòng thu âm thường được ốp gỗ sần, mút xốp và treo rèm vải dày?',
            exampleSolutionMd:
              'Các vật liệu mềm, xốp, gồ ghề **hấp thụ âm tốt và phản xạ âm kém**, giúp triệt tiêu tiếng vang khó chịu để âm thanh trong phòng rõ nét.',
            practiceItems: [
              {
                id: 'g7-khtn-c4-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Trong 4 vật liệu: *tấm kính, tường bê tông, mút xốp tổ ong, mặt đá hoa cương*, vật liệu nào hấp thụ âm tốt nhất?',
                hintMd: 'Chọn vật liệu mềm, xốp, có nhiều lỗ khí.',
                expectedAnswer: 'mút xốp tổ ong',
                solutionMd: '**Mút xốp tổ ong** có cấu tạo mềm, xốp giúp hấp thụ sóng âm tốt nhất.',
              },
              {
                id: 'g7-khtn-c4-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Vì sao trồng nhiều cây xanh xung quanh trường học gần đường lớn giúp giảm tiếng ồn trong lớp học?',
                hintMd: 'Tán lá cây phân tán và hấp thụ sóng âm theo nhiều hướng.',
                solutionMd: 'Tán lá cây gồ ghề làm **phân tán sóng âm theo nhiều hướng khác nhau** và hấp thụ bớt năng lượng âm trên đường truyền.',
              },
            ],
          },
          {
            id: 'g7-khtn-c4-l2-d2',
            typeName: 'Dạng 2: Tính khoảng cách vách núi & độ sâu đáy biển ($d = v\\cdot t / 2$)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định đúng tốc độ âm $v$ trong môi trường truyền (không khí $340\\text{ m/s}$, nước biển $1500\\text{ m/s}$).',
              'Áp dụng $d = \\frac{v \\cdot t}{2}$ (lưu ý chia 2!).',
            ],
            examplePromptMd: 'Một tàu thủy phát siêu âm xuống đáy biển và thu được âm phản xạ sau $1{,}6\\text{ s}$. Biết tốc độ truyền âm trong nước biển là $1500\\text{ m/s}$. Tính độ sâu đáy biển.',
            exampleSolutionMd:
              '$d = \\frac{1500 \\cdot 1{,}6}{2} = 1200\\text{ m}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c4-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một người đứng trước vách núi hét to và nghe thấy tiếng vang sau $2\\text{ giây}$ ($v = 340\\text{ m/s}$). Tính khoảng cách từ người đó tới vách núi (mét).',
                hintMd: '$d = \\frac{340 \\cdot 2}{2}$.',
                expectedAnswer: '340',
                solutionMd: '$d = \\frac{340 \\cdot 2}{2} = 340\\text{ m}$.',
              },
              {
                id: 'g7-khtn-c4-l2-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Tàu sonar đo độ sâu đáy biển nhận tín hiệu phản xạ sau $0{,}8\\text{ s}$ (biết $v_{\\text{nước}} = 1500\\text{ m/s}$). Độ sâu đáy biển là bao nhiêu mét?',
                hintMd: '$d = \\frac{1500 \\cdot 0{,}8}{2}$.',
                expectedAnswer: '600',
                solutionMd: '$d = \\frac{1500 \\cdot 0{,}8}{2} = 600\\text{ m}$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c4-l2-d3',
            typeName: 'Dạng 3: Bài toán tiếng vang trong hẻm núi có 2 vách đá (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Tính riêng khoảng cách tới vách đá gần ($d_1 = v\\cdot t_1 / 2$) và tới vách đá xa ($d_2 = v\\cdot t_2 / 2$).',
              'Cộng hai khoảng cách $D = d_1 + d_2$ để tìm bề rộng hẻm núi.',
            ],
            examplePromptMd: 'Một người đứng giữa hai vách núi song song, bắn một phát súng. Sau $1\\text{ s}$ nghe tiếng vang thứ nhất và sau $2\\text{ s}$ (kể từ lúc bắn) nghe tiếng vang thứ hai ($v = 340\\text{ m/s}$). Tính khoảng cách giữa hai vách núi.',
            exampleSolutionMd:
              '$d_1 = \\frac{340 \\cdot 1}{2} = 170\\text{ m}$; $d_2 = \\frac{340 \\cdot 2}{2} = 340\\text{ m}$. Khoảng cách giữa hai vách núi: $D = 170 + 340 = 510\\text{ m}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c4-l2-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Một người đứng giữa 2 vách đá song song, hét to và nghe 2 tiếng vang lần lượt sau $1{,}5\\text{ s}$ và $2{,}5\\text{ s}$ ($v = 340\\text{ m/s}$). Tính khoảng cách giữa 2 vách đá (mét).',
                hintMd: '$D = \\frac{v(t_1 + t_2)}{2} = \\frac{340 \\cdot 4}{2}$.',
                expectedAnswer: '680',
                solutionMd: '$d_1 = 255\\text{ m},\\; d_2 = 425\\text{ m} \\Rightarrow D = 255 + 425 = 680\\text{ m}$.',
              },
              {
                id: 'g7-khtn-c4-l2-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong phòng kín dài $10\\text{ m}$, một người đứng sát tường này nói to thì có nghe thấy tiếng vang rõ rệt không? (Biết $v = 340\\text{ m/s}$; nhập `Có` hoặc `Không`)',
                hintMd: 'So sánh $10\\text{ m}$ với khoảng cách tối thiểu $11{,}35\\text{ m}$.',
                expectedAnswer: 'Không',
                solutionMd: 'Thời gian âm phản xạ trở lại $t = \\frac{2 \\cdot 10}{340} \\approx 0{,}059\\text{ s} < \\frac{1}{15} \\approx 0{,}067\\text{ s}$ nên **Không** nghe thấy tiếng vang.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Siêu âm 7',
          title: 'Bài đo độ sâu đáy biển / vách núi: QUÊN CHIA 2 là sai sạch!',
          standardTime: 'Sai gấp đôi đáp án',
          proTime: '5 giây',
          standardMd: 'Lấy thẳng $d = v\\cdot t$ mà quên sóng âm phải đi xuống RỒI phản xạ đi lên.',
          proMd: 'Luôn kiểm tra: âm đi **1 chiều** (sấm sét) → $s = v\\cdot t$; âm **dội về** (tiếng vang, sonar) → $d = \\frac{v\\cdot t}{2}$!',
          traps: ['Nhầm công thức 1 chiều (tia chớp – tiếng sấm) với công thức 2 chiều (tiếng vang – sonar).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c4-l2-q1',
            questionMd: 'Để nghe được tiếng vang trong không khí ($v = 340\\text{ m/s}$), khoảng cách từ nguồn âm đến mặt phản xạ tối thiểu xấp xỉ:',
            options: ['$5{,}5\\text{ m}$', '$11{,}35\\text{ m}$', '$22{,}7\\text{ m}$', '$34\\text{ m}$'],
            correctIdx: 1,
            explainMd: '$d_{\\min} = \\frac{340 \\cdot (1/15)}{2} \\approx 11{,}35\\text{ m}$.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 · VẬT LÍ ====================
  {
    id: 'g7-khtn-c5',
    grade: 7,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 5,
    titleKntt: 'Ánh sáng',
    titleCtst: 'Ánh sáng',
    ctstRef: 'Chủ đề 5 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c5-l1',
        lessonNumber: 1,
        titleKntt: 'Ánh sáng, Tia sáng, Vùng tối & Định luật phản xạ ánh sáng ($i = i\'$)',
        titleCtst: 'Ánh sáng – Tia sáng & Sự phản xạ ánh sáng',
        estimatedMinutes: 4,
        summaryBullets: [
          'Trong môi trường trong suốt và đồng tính, ánh sáng truyền đi theo **đường thẳng** (giải thích hiện tượng bóng tối, nhật thực, nguyệt thực).',
          '**Định luật phản xạ ánh sáng**: Tia phản xạ nằm trong mặt phẳng tới và **góc phản xạ bằng góc tới** ($i\' = i$).',
          '**Cực kì chú ý định nghĩa góc tới $i$**: $i$ là góc hợp bởi tia tới và **pháp tuyến $IN$** (vuông góc với gương), KHÔNG phải góc hợp bởi tia tới và mặt gương ($\\alpha = 90^\\circ - i$)!',
        ],
        formulas: [
          { label: 'Định luật phản xạ', latex: '$i\' = i;\\quad \\widehat{SIR} = 2i$', note: 'Góc hợp giữa tia tới và mặt gương là α = 90° - i' },
          { label: 'Xoay gương phẳng', latex: '$\\text{Gương xoay góc } \\beta \\Rightarrow \\text{Tia phản xạ xoay góc } 2\\beta$', note: 'Công thức nâng cao cực hay thi!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c5-l1-d1',
            typeName: 'Dạng 1: Tính góc tới $i$, góc phản xạ $i\'$ & góc hợp bởi tia tới – tia phản xạ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định rõ đề cho góc giữa tia tới với **pháp tuyến** ($i$) hay với **mặt gương** ($\\alpha$).',
              'Nếu cho góc với mặt gương $\\alpha$: tính $i = 90^\\circ - \\alpha$, rồi suy ra $i\' = i$ và góc hợp giữa tia tới – tia phản xạ là $2i$.',
            ],
            examplePromptMd: 'Chiếu tia sáng tới gương phẳng hợp với **mặt gương** một góc $35^\\circ$. Tính góc tới $i$, góc phản xạ $i\'$ và góc hợp bởi tia tới và tia phản xạ.',
            exampleSolutionMd:
              '$i = 90^\\circ - 35^\\circ = 55^\\circ \\Rightarrow i\' = 55^\\circ$. Góc giữa tia tới và tia phản xạ là $2i = 110^\\circ$.',
            practiceItems: [
              {
                id: 'g7-khtn-c5-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tia sáng chiếu tới gương phẳng hợp với mặt gương góc $25^\\circ$. Tính góc phản xạ $i\'$ (độ).',
                hintMd: 'Góc tới $i = 90^\\circ - 25^\\circ$.',
                expectedAnswer: '65',
                solutionMd: '$i\' = i = 90^\\circ - 25^\\circ = 65^\\circ$.',
              },
              {
                id: 'g7-khtn-c5-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Biết góc hợp bởi tia tới và tia phản xạ bằng $80^\\circ$. Tính góc tới $i$ (độ).',
                hintMd: '$2i = 80^\\circ$.',
                expectedAnswer: '40',
                solutionMd: 'Vì $i + i\' = 2i = 80^\\circ \\Rightarrow i = 40^\\circ$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c5-l1-d2',
            typeName: 'Dạng 2: Xác định cách đặt gương để đổi hướng tia sáng theo yêu cầu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Vẽ tia tới $SI$ và tia phản xạ mong muốn $IR$.',
              'Vẽ tia phân giác của $\\widehat{SIR}$ chính là **pháp tuyến $IN$**, rồi đặt mặt gương **vuông góc** với pháp tuyến $IN$.',
            ],
            examplePromptMd: 'Chiếu tia tới nằm ngang từ trái sang phải. Muốn tia phản xạ đi **thẳng đứng hướng xuống dưới**, phải đặt gương phẳng nghiêng bao nhiêu độ so với phương nằm ngang?',
            exampleSolutionMd:
              'Góc $\\widehat{SIR} = 90^\\circ \\Rightarrow i = i\' = 45^\\circ$. Mặt gương vuông góc với pháp tuyến nên nghiêng một góc $45^\\circ$ so với phương ngang.',
            practiceItems: [
              {
                id: 'g7-khtn-c5-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Chiếu tia tới $SI$ hợp với phương ngang một góc $30^\\circ$ hướng xuống. Muốn tia phản xạ hướng thẳng đứng lên trên (góc $\\widehat{SIR} = 120^\\circ$), góc tới $i$ bằng bao nhiêu độ?',
                hintMd: '$i = \\frac{\\widehat{SIR}}{2}$.',
                expectedAnswer: '60',
                solutionMd: '$i = \\frac{120^\\circ}{2} = 60^\\circ$.',
              },
              {
                id: 'g7-khtn-c5-l1-d2-p2',
                level: 'VAN_DUNG',
                promptMd: 'Nếu chiếu tia sáng **vuông góc** với mặt gương phẳng thì góc phản xạ $i\'$ bằng bao nhiêu độ?',
                hintMd: 'Tia tới trùng với pháp tuyến nên $i = 0^\\circ$!',
                expectedAnswer: '0',
                solutionMd: 'Tia tới trùng pháp tuyến nên $i = 0^\\circ \\Rightarrow i\' = 0^\\circ$ (tia phản xạ dội ngược lại đúng đường cũ).',
              },
            ],
          },
          {
            id: 'g7-khtn-c5-l1-d3',
            typeName: 'Dạng 3: Bài toán xoay gương phẳng & hệ 2 gương vuông góc (Nâng cao)',
            level: 'NANG_CAO',
            methodSteps: [
              'Giữ nguyên tia tới, xoay gương quanh điểm tới góc $\\beta$ thì pháp tuyến xoay góc $\\beta$ và tia phản xạ xoay cùng chiều góc $2\\beta$.',
              'Hệ 2 gương phẳng hợp nhau góc $90^\\circ$: tia ló sau 2 lần phản xạ luôn **song song ngược chiều** với tia tới ban đầu!',
            ],
            examplePromptMd: 'Tia tới chiếu tới gương phẳng với góc tới $i = 30^\\circ$. Giữ nguyên tia tới, quay gương quanh điểm tới sao cho góc tới tăng thêm $15^\\circ$. Hỏi tia phản xạ đã quay đi một góc bao nhiêu độ?',
            exampleSolutionMd:
              'Gương quay $\\beta = 15^\\circ$ nên tia phản xạ quay một góc $2\\beta = 30^\\circ$ (kiểm tra: góc $\\widehat{SIR}$ tăng từ $60^\\circ$ lên $90^\\circ$, chênh đúng $30^\\circ$).',
            practiceItems: [
              {
                id: 'g7-khtn-c5-l1-d3-p1',
                level: 'NANG_CAO',
                promptMd: 'Giữ nguyên tia tới, quay gương phẳng đi một góc $20^\\circ$ quanh điểm tới. Hỏi tia phản xạ quay đi một góc bao nhiêu độ?',
                hintMd: 'Nhân đôi góc quay của gương: $2 \\cdot 20^\\circ$.',
                expectedAnswer: '40',
                solutionMd: 'Tia phản xạ quay góc $2 \\cdot 20^\\circ = 40^\\circ$.',
              },
              {
                id: 'g7-khtn-c5-l1-d3-p2',
                level: 'NANG_CAO',
                promptMd: 'Chiếu tia tới đến gương $G_1$ với góc tới $i_1 = 35^\\circ$, tia phản xạ tiếp tục đập vào gương $G_2$ đặt vuông góc với $G_1$. Tính góc phản xạ $i_2\'$ tại gương $G_2$ (độ).',
                hintMd: 'Tam giác vuông tạo bởi tia sáng và 2 gương cho $i_1 + i_2 = 90^\\circ$.',
                expectedAnswer: '55',
                solutionMd: 'Vì $G_1 \\perp G_2$ nên hai pháp tuyến vuông góc nhau $\\Rightarrow i_2 = 90^\\circ - 35^\\circ = 55^\\circ \\Rightarrow i_2\' = 55^\\circ$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Phản xạ 7',
          title: 'Tia tới vuông góc mặt gương: $i = 0^\\circ$ (KHÔNG phải $90^\\circ$!)',
          standardTime: '90% dễ mắc bẫy',
          proTime: '3 giây',
          standardMd: 'Thấy chữ "vuông góc mặt gương" liền chọn $i = 90^\\circ$.',
          proMd: 'Góc tới $i$ đo với **PHÁP TUYẾN**! Tia tới vuông góc gương tức là TRÙNG pháp tuyến → $i = 0^\\circ$!',
          traps: ['Nhầm góc giữa tia tới và mặt gương là góc tới $i$.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c5-l1-q1',
            questionMd: 'Chiếu tia sáng hợp với mặt gương phẳng góc $30^\\circ$. Góc hợp bởi tia tới và tia phản xạ là:',
            options: ['$30^\\circ$', '$60^\\circ$', '$120^\\circ$', '$150^\\circ$'],
            correctIdx: 2,
            explainMd: '$i = 90^\\circ - 30^\\circ = 60^\\circ \\Rightarrow \\widehat{SIR} = 2i = 120^\\circ$.',
          },
        ],
      },
      {
        id: 'g7-khtn-c5-l2',
        lessonNumber: 2,
        titleKntt: 'Ảnh của vật tạo bởi gương phẳng',
        titleCtst: 'Ảnh của vật tạo bởi gương phẳng',
        estimatedMinutes: 3,
        summaryBullets: [
          'Ảnh của vật tạo bởi gương phẳng là **ảnh ảo** (không hứng được trên màn chắn), **cùng kích thước với vật** và **đối xứng với vật qua mặt gương**.',
          'Khoảng cách từ vật đến gương bằng khoảng cách từ ảnh đến gương ($d\' = d$); do đó khoảng cách giữa **vật và ảnh** bằng $2d$.',
          'Để dựng ảnh $A\'B\'$ của vật $AB$: lấy đối xứng từng điểm $A \\to A\'$, $B \\to B\'$ qua mặt gương rồi nối bằng **nét đứt** (vì là ảnh ảo).',
        ],
        formulas: [
          { label: 'Khoảng cách vật – ảnh', latex: '$d_{\\text{ảnh – gương}} = d_{\\text{vật – gương}} = d \\Rightarrow d_{\\text{vật – ảnh}} = 2d$', note: 'Dịch vật lại gần gương Δx ⇒ ảnh lại gần vật 2Δx!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c5-l2-d1',
            typeName: 'Dạng 1: Tính khoảng cách vật – gương – ảnh & kích thước ảnh',
            level: 'THONG_HIEU',
            methodSteps: [
              'Áp dụng $d_{\\text{ảnh – gương}} = d$ và $d_{\\text{vật – ảnh}} = 2d$.',
              'Độ lớn ảnh luôn bằng đúng độ lớn của vật bất kể vật đứng gần hay xa gương.',
            ],
            examplePromptMd: 'Một học sinh cao $1{,}55\\text{ m}$ đứng cách gương phẳng $2\\text{ m}$. Hỏi ảnh cao bao nhiêu mét và cách học sinh bao nhiêu mét?',
            exampleSolutionMd:
              'Ảnh cao đúng $1{,}55\\text{ m}$. Ảnh cách gương $2\\text{ m}$ nên cách học sinh $2 + 2 = 4\\text{ m}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c5-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Một cây nến đặt cách gương phẳng $35\\text{ cm}$. Khoảng cách từ cây nến tới ảnh của nó qua gương là bao nhiêu cm?',
                hintMd: '$2 \\cdot 35\\text{ cm}$.',
                expectedAnswer: '70',
                solutionMd: 'Khoảng cách từ vật đến ảnh là $2 \\cdot 35 = 70\\text{ cm}$.',
              },
              {
                id: 'g7-khtn-c5-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Khoảng cách từ một điểm sáng $S$ đến ảnh $S\'$ của nó qua gương phẳng là $120\\text{ cm}$. Hỏi $S$ cách mặt gương bao nhiêu cm?',
                hintMd: 'Chia đôi $120$.',
                expectedAnswer: '60',
                solutionMd: '$d = \\frac{120}{2} = 60\\text{ cm}$.',
              },
            ],
          },
          {
            id: 'g7-khtn-c5-l2-d2',
            typeName: 'Dạng 2: Bài toán dịch chuyển vật hoặc dịch chuyển gương phẳng',
            level: 'VAN_DUNG',
            methodSteps: [
              'Tính khoảng cách mới từ vật đến gương $d_2$ sau khi dịch chuyển.',
              'Suy ra khoảng cách mới giữa vật và ảnh là $2d_2$, rồi lấy hiệu so với vị trí ban đầu.',
            ],
            examplePromptMd: 'Một người đứng cách gương phẳng $3\\text{ m}$, sau đó bước lại gần gương thêm $1\\text{ m}$. Hỏi lúc này ảnh cách người bao nhiêu mét và đã dịch lại gần người thêm bao nhiêu mét?',
            exampleSolutionMd:
              'Khoảng cách mới tới gương: $d_2 = 3 - 1 = 2\\text{ m} \\Rightarrow$ ảnh cách người $2 \\cdot 2 = 4\\text{ m}$. Ban đầu cách $6\\text{ m}$, nên ảnh đã lại gần người thêm $6 - 4 = 2\\text{ m}$.',
            practiceItems: [
              {
                id: 'g7-khtn-c5-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Một điểm sáng đặt cách gương phẳng $50\\text{ cm}$. Nếu dịch chuyển **gương** ra xa vật thêm $15\\text{ cm}$ theo phương vuông góc gương thì ảnh dịch chuyển ra xa vật thêm bao nhiêu cm?',
                hintMd: 'Khoảng cách mới tới gương là $65\\text{ cm} \\Rightarrow$ vật–ảnh là $130\\text{ cm}$ (ban đầu $100\\text{ cm}$).',
                expectedAnswer: '30',
                solutionMd: 'Ban đầu $2d_1 = 100\\text{ cm}$; lúc sau $d_2 = 65\\text{ cm} \\Rightarrow 2d_2 = 130\\text{ cm}$. Ảnh dịch ra xa vật thêm $130 - 100 = 30\\text{ cm}$.',
              },
              {
                id: 'g7-khtn-c5-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Một người đi thẳng về phía gương phẳng với tốc độ $1{,}2\\text{ m/s}$. Hỏi ảnh của người đó tiến lại gần người đó với tốc độ tương đối bằng bao nhiêu $\\text{m/s}$?',
                hintMd: 'Mỗi giây người tiến gần gương $1{,}2\\text{ m}$ và ảnh cũng tiến gần gương $1{,}2\\text{ m}$.',
                expectedAnswer: '2.4',
                solutionMd: 'Mỗi giây khoảng cách người – ảnh giảm $2 \\cdot 1{,}2 = 2{,}4\\text{ m}$, nên tốc độ tương đối là $2{,}4\\text{ m/s}$.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Gương phẳng 7',
          title: 'Dịch vật hoặc gương $\\Delta x$ → Khoảng cách vật–ảnh đổi đúng $2\\Delta x$!',
          standardTime: '1 phút vẽ hình',
          proTime: '5 giây',
          standardMd: 'Vẽ lại cả 2 trạng thái rồi trừ từng đoạn.',
          proMd: 'Nhớ nhanh tỉ lệ gấp đôi: dịch gương $15\\text{ cm}$ → ảnh dịch $30\\text{ cm}$; vẽ ảnh ảo luôn vẽ **nét đứt**!',
          traps: ['Vẽ ảnh ảo bằng nét liền hoặc quên kí hiệu vuông góc & bằng nhau khi lấy đối xứng.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c5-l2-q1',
            questionMd: 'Khi bước lại gần gương phẳng, kích thước ảnh của em trong gương sẽ:',
            options: ['Lớn lên', 'Nhỏ đi', 'Không thay đổi (luôn bằng kích thước thật của em)', 'Biến thành ảnh thật'],
            correctIdx: 2,
            explainMd: 'Ảnh tạo bởi gương phẳng luôn có kích thước bằng đúng kích thước của vật (cảm giác to hơn chỉ do góc trông gần hơn).',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-khtn-c6',
    grade: 7,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'VAT_LI',
    chapterNumber: 6,
    titleKntt: 'Từ',
    titleCtst: 'Từ (Nam châm · Từ trường · Nam châm điện)',
    ctstRef: 'Chủ đề 6 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c6-l1',
        lessonNumber: 1,
        titleKntt: 'Nam châm, Từ trường – Đường sức từ & Từ trường Trái Đất',
        titleCtst: 'Nam châm · Từ trường · Từ trường Trái Đất',
        estimatedMinutes: 3,
        summaryBullets: [
          'Nam châm hút các vật liệu từ (**sắt, thép, nickel, cobalt** — KHÔNG hút đồng, nhôm!), luôn có 2 cực: **Bắc (N, sơn đỏ)** và **Nam (S, sơn xanh)**; **cùng cực đẩy nhau, khác cực hút nhau**.',
          '**Từ phổ** là hình ảnh các đường mạt sắt quanh nam châm; **đường sức từ** có quy ước chiều **ra cực Bắc (N), vào cực Nam (S)** ở bên ngoài thanh nam châm.',
          '**Trái Đất** là một nam châm khổng lồ: **cực Bắc địa lí** nằm gần **cực Nam từ** của Trái Đất nên cực Bắc (N) kim la bàn luôn chỉ về hướng Bắc địa lí!',
        ],
        formulas: [
          { label: 'Quy tắc chiều đường sức từ', latex: '$\\text{Ngoài nam châm: } \\text{Cực Bắc (N)} \\longrightarrow \\text{Cực Nam (S)}$', note: 'Nơi đường sức từ càng DÀY thì từ trường càng MẠNH!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c6-l1-d1',
            typeName: 'Dạng 1: Tương tác giữa các cực nam châm & Xác định tên cực qua đường sức từ',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đặt hai đầu nam châm gần nhau: hút nhau → 2 cực khác tên; đẩy nhau → 2 cực cùng tên.',
              'Trên hình vẽ đường sức từ: mũi tên đi ra ở đầu nào thì đầu đó là cực Bắc (N), mũi tên đi vào là cực Nam (S).',
            ],
            examplePromptMd: 'Một thanh nam châm bị bẻ gãy làm đôi ở chính giữa. Hỏi mỗi nửa sau khi gãy có mấy cực từ?',
            exampleSolutionMd:
              'Mỗi nửa vẫn là một nam châm hoàn chỉnh có đủ **2 cực từ Bắc (N) và Nam (S)** (không tồn tại nam châm đơn cực!).',
            practiceItems: [
              {
                id: 'g7-khtn-c6-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đưa cực Bắc (N) của nam châm A lại gần đầu X của nam châm B thấy chúng đẩy nhau. Hỏi đầu X là cực gì? (Nhập `N` hoặc `S`)',
                hintMd: 'Các cực cùng tên đẩy nhau.',
                expectedAnswer: 'N',
                solutionMd: 'Vì đẩy nhau nên đầu X cùng tên với cực Bắc → đầu X là cực Bắc (`N`).',
              },
              {
                id: 'g7-khtn-c6-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong 4 kim loại: *Đồng (Cu), Nhôm (Al), Sắt (Fe), Vàng (Au)*, nam châm hút mạnh kim loại nào?',
                hintMd: 'Vật liệu từ gồm sắt, thép, nickel, cobalt.',
                expectedAnswer: 'Sắt',
                solutionMd: 'Nam châm hút mạnh **Sắt** (`Fe`).',
              },
            ],
          },
          {
            id: 'g7-khtn-c6-l1-d2',
            typeName: 'Dạng 2: Vận dụng Từ trường Trái Đất & La bàn',
            level: 'VAN_DUNG',
            methodSteps: [
              'Ghi nhớ: cực Bắc (N) kim la bàn bị cực Nam từ của Trái Đất hút → luôn chỉ về cực Bắc địa lí.',
              'Khi dùng la bàn xác định phương hướng, phải đặt xa các vật bằng sắt, nam châm và dây dẫn có dòng điện.',
            ],
            examplePromptMd: 'Giải thích vì sao khi đặt kim la bàn gần thanh nam châm hoặc loa điện thì la bàn chỉ sai hướng Bắc – Nam?',
            exampleSolutionMd:
              'Vì từ trường mạnh của thanh nam châm / loa điện tác dụng lực từ lên kim la bàn lấn át từ trường Trái Đất, làm kim la bàn bị lệch khỏi hướng Bắc – Nam địa lí.',
            practiceItems: [
              {
                id: 'g7-khtn-c6-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Ở khu vực cực Bắc địa lí của Trái Đất có đặt cực nào của "thanh nam châm Trái Đất"? (Cực Bắc từ hay Cực Nam từ?)',
                hintMd: 'Khác cực hút nhau: cực Bắc (N) của kim la bàn hướng về phía Bắc địa lí.',
                expectedAnswer: 'Cực Nam từ',
                solutionMd: 'Đó là **Cực Nam từ** (hút cực Bắc N của kim la bàn hướng về phương Bắc địa lí).',
              },
              {
                id: 'g7-khtn-c6-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Có 2 thanh kim loại giống hệt nhau, một thanh là nam châm và một thanh là sắt chưa nhiễm từ. Không dùng thêm dụng cụ nào, làm sao phân biệt được thanh nào là nam châm?',
                hintMd: 'Đưa đầu thanh này chạm vào **chính giữa** thanh kia (vùng trung hòa của nam châm hút rất yếu!).',
                solutionMd: 'Đưa một đầu thanh A chạm vào **chính giữa** thanh B: nếu hút mạnh thì **A là nam châm** (vì đầu cực nam châm hút sắt ở mọi vị trí); nếu hút rất yếu/không hút thì **B là nam châm** (vì vùng chính giữa nam châm lực từ gần như bằng 0).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Từ học 7',
          title: 'Cực Bắc ĐỊA LÍ gần Cực NAM TỪ (ngược tên nhau!)',
          standardTime: 'Rất hay chọn ngược trắc nghiệm',
          proTime: '5 giây',
          standardMd: 'Tưởng cực Bắc địa lí trùng cực Bắc từ.',
          proMd: 'Nhớ quy tắc *"Khác cực mới hút"*: kim la bàn cực Bắc (N) chỉ về hướng Bắc địa lí → chỗ đó PHẢI là **Cực Nam từ (S)**!',
          traps: ['Tưởng nam châm hút được mọi kim loại (như đồng, nhôm, vàng).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c6-l1-q1',
            questionMd: 'Bên ngoài một thanh nam châm, chiều đường sức từ có hướng:',
            options: ['Từ cực Nam (S) sang cực Bắc (N)', 'Từ cực Bắc (N) sang cực Nam (S)', 'Đi thẳng từ tâm ra mọi phía', 'Chiều bất kì'],
            correctIdx: 1,
            explainMd: 'Quy ước đường sức từ đi ra ở cực Bắc (N) và đi vào ở cực Nam (S).',
          },
        ],
      },
      {
        id: 'g7-khtn-c6-l2',
        lessonNumber: 2,
        titleKntt: 'Nam châm điện & Ứng dụng trong đời sống',
        titleCtst: 'Chế tạo nam châm điện đơn giản',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Nam châm điện** gồm một **ống dây dẫn** có dòng điện chạy qua và một **lõi sắt non** luồn bên trong.',
          'Ưu điểm vượt trội so với nam châm vĩnh cửu: **(1) Bật/tắt được từ tính** khi đóng/ngắt dòng điện; **(2) Thay đổi được lực từ mạnh/yếu**; **(3) Đảo được hai cực từ** khi đổi chiều dòng điện.',
          '2 cách tăng lực từ của nam châm điện: **tăng cường độ dòng điện** (tăng số pin) và **tăng số vòng dây quấn**.',
        ],
        formulas: [
          { label: 'Điều chỉnh nam châm điện', latex: '$\\uparrow I \\text{ hoặc } \\uparrow N_{\\text{vòng}} \\Rightarrow \\uparrow \\text{Lực từ};\\quad \\text{Đảo chiều } I \\Rightarrow \\text{Đảo cực N} \\leftrightarrow \\text{S}$', note: 'Dùng lõi SẮT NON (không dùng lõi thép!)' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c6-l2-d1',
            typeName: 'Dạng 1: Thiết kế thí nghiệm thay đổi lực từ & cực từ nam châm điện',
            level: 'THONG_HIEU',
            methodSteps: [
              'Muốn hút nhiều đinh ghim hơn → tăng số pin (tăng $I$) hoặc quấn thêm nhiều vòng dây.',
              'Muốn đảo cực N ↔ S → đổi đầu nối 2 cực dương/âm của nguồn pin.',
            ],
            examplePromptMd: 'Một nam châm điện đang dùng 1 pin $1{,}5\\text{ V}$ và $30$ vòng dây chỉ hút được $4$ kẹp giấy. Nêu 2 cách giúp nam châm điện này hút được nhiều kẹp giấy hơn.',
            exampleSolutionMd:
              'Cách 1: Mắc nối tiếp thêm pin (ví dụ dùng 2–3 pin) để tăng cường độ dòng điện.\nCách 2: Quấn tăng số vòng dây lên $60 - 80$ vòng quanh lõi sắt non.',
            practiceItems: [
              {
                id: 'g7-khtn-c6-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Khi ngắt công tắc dòng điện chạy qua nam châm điện có lõi sắt non, các kẹp giấy đang dính vào lõi sắt sẽ như thế nào?',
                hintMd: 'Lõi sắt non mất hết từ tính ngay lập tức khi ngắt điện.',
                solutionMd: 'Các kẹp giấy **rơi ngay xuống** vì khi ngắt dòng điện, từ trường ống dây biến mất và lõi sắt non mất hết từ tính.',
              },
              {
                id: 'g7-khtn-c6-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Nếu đảo chiều hai cực của pin nối vào nam châm điện thì độ lớn lực từ có thay đổi không và hai cực Bắc – Nam thay đổi ra sao?',
                hintMd: 'Cường độ dòng điện giữ nguyên, chỉ đổi chiều dòng điện.',
                solutionMd: 'Độ lớn lực từ **không đổi**, còn hai cực Bắc (N) và Nam (S) của nam châm điện **đổi chỗ cho nhau**.',
              },
            ],
          },
          {
            id: 'g7-khtn-c6-l2-d2',
            typeName: 'Dạng 2: Giải thích lựa chọn vật liệu lõi sắt non & ứng dụng thực tế',
            level: 'VAN_DUNG',
            methodSteps: [
              'So sánh tính nhiễm từ của **sắt non** (mất từ tính ngay khi ngắt điện) với **thép** (giữ từ tính lâu dài thành nam châm vĩnh cửu).',
              'Liên hệ ứng dụng: cần cẩu điện bốc sắt vụn, chuông điện, rơle điện từ, tàu đệm từ.',
            ],
            examplePromptMd: 'Tại sao trong cần cẩu điện bốc dỡ sắt thép phế liệu, người ta dùng **lõi sắt non** mà KHÔNG dùng **lõi thép**?',
            exampleSolutionMd:
              'Vì sắt non mất hết từ tính ngay khi ngắt dòng điện, giúp cần cẩu dễ dàng **thả sắt vụn xuống** đúng vị trí. Nếu dùng lõi thép, thép sẽ nhiễm từ vĩnh viễn và không chịu nhả sắt vụn ra khi tắt điện!',
            practiceItems: [
              {
                id: 'g7-khtn-c6-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Kể tên 3 thiết bị điện trong đời sống có ứng dụng nam châm điện.',
                hintMd: 'Chuông điện, loa điện, cần cẩu điện, rơle tự động, khóa cửa từ...',
                solutionMd: 'Ví dụ: **Chuông điện, cần cẩu nam châm điện, rơle điện từ** (hoặc loa điện, máy chụp cộng hưởng từ MRI).',
              },
              {
                id: 'g7-khtn-c6-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nếu thay lõi sắt non bằng một thanh đồng hoặc thanh gỗ có cùng kích thước, lực từ của ống dây sẽ thay đổi như thế nào?',
                hintMd: 'Đồng và gỗ không phải vật liệu từ nên không bị nhiễm từ tăng cường.',
                solutionMd: 'Lực từ sẽ **giảm đi rất mạnh** vì đồng và gỗ không phải vật liệu từ, không tạo thêm từ trường cộng hưởng như lõi sắt non.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Nam châm điện 7',
          title: 'Sắt non → Nam châm ĐIỆN (bật/tắt được); Thép → Nam châm VĨNH CỬU!',
          standardTime: 'Hay nhầm sắt non và thép',
          proTime: '3 giây',
          standardMd: 'Tưởng thép cứng hơn nên làm lõi nam châm điện tốt hơn.',
          proMd: 'Thép "cứng đầu" giữ từ tính mãi → dùng làm nam châm vĩnh cửu; **Sắt non** "ngoan ngoãn" nghe lệnh bật/tắt → dùng làm lõi nam châm điện!',
          traps: ['Quên rằng đổi chiều pin chỉ đảo CỰC TỪ chứ không làm yếu lực từ.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c6-l2-q1',
            questionMd: 'Biện pháp nào KHÔNG làm tăng lực từ của nam châm điện?',
            options: ['Tăng số vòng dây quấn', 'Tăng cường độ dòng điện', 'Đổi chiều dòng điện qua ống dây', 'Lồng thêm lõi sắt non vào trong ống dây'],
            correctIdx: 2,
            explainMd: 'Đổi chiều dòng điện chỉ đảo tên hai cực từ, không làm thay đổi độ lớn lực từ.',
          },
        ],
      },
    ],
  },

  // ==================== HK2 · SINH HỌC ====================
  {
    id: 'g7-khtn-c7',
    grade: 7,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 7,
    titleKntt: 'Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
    titleCtst: 'Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
    ctstRef: 'Chủ đề 7 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c7-l1',
        lessonNumber: 1,
        titleKntt: 'Quang hợp ở thực vật & Hô hấp tế bào',
        titleCtst: 'Quang hợp & Hô hấp tế bào',
        estimatedMinutes: 4,
        summaryBullets: [
          '**Quang hợp** (xảy ra ở **lục lạp** của tế bào lá): biến đổi **quang năng thành hóa năng** tích lũy trong **Glucose** ($\\ce{C6H12O6}$) và giải phóng khí **Oxygen** ($\\ce{O2}$).',
          '**Hô hấp tế bào** (xảy ra ở **ti thể** mọi sinh vật sống): phân giải **Glucose** cùng **Oxygen** thành $\\ce{CO2}$, $\\ce{H2O}$ và giải phóng **năng lượng (ATP + nhiệt)** cho mọi hoạt động sống.',
          'Quang hợp và hô hấp tế bào là **hai quá trình trái ngược nhưng thống nhất**: sản phẩm của quá trình này là nguyên liệu của quá trình kia.',
        ],
        formulas: [
          { label: 'Phương trình Quang hợp', latex: '$\\text{Nước} + \\text{Carbon dioxide} \\xrightarrow{\\text{Ánh sáng, Diệp lục}} \\text{Glucose} + \\text{Oxygen}$', note: 'Xảy ra ở Lục lạp — tổng hợp chất hữu cơ, tích lũy năng lượng' },
          { label: 'Phương trình Hô hấp tế bào', latex: '$\\text{Glucose} + \\text{Oxygen} \\longrightarrow \\text{Carbon dioxide} + \\text{Nước} + \\text{Năng lượng}$', note: 'Xảy ra ở Ti thể — phân giải chất hữu cơ, giải phóng năng lượng' },
        ],
        iupacTerms: [
          { formula: 'C6H12O6', iupacName: 'Glucose', phonetic: '/ˈɡluːkəʊs/', viName: 'Đường glucôzơ' },
          { formula: 'O2', iupacName: 'Oxygen', phonetic: '/ˈɒksɪdʒən/', viName: 'Khí oxi (cũ)' },
          { formula: 'CO2', iupacName: 'Carbon dioxide', phonetic: '/ˈkɑːbən daɪˈɒksaɪd/', viName: 'Khí cacbonic (cũ)' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c7-l1-d1',
            typeName: 'Dạng 1: So sánh Quang hợp & Hô hấp tế bào',
            level: 'THONG_HIEU',
            methodSteps: [
              'So sánh đủ 4 tiêu chí: Bào quan thực hiện (Lục lạp vs Ti thể), Nguyên liệu, Sản phẩm, Chuyển hóa năng lượng.',
              'Chú ý: thực vật quang hợp khi có ánh sáng nhưng **hô hấp diễn ra suốt ngày đêm (24/24)**!',
            ],
            examplePromptMd: 'Lập bảng so sánh nhanh bào quan, nguyên liệu và sản phẩm của Quang hợp và Hô hấp tế bào.',
            exampleSolutionMd:
              '• **Quang hợp**: Lục lạp | Nguyên liệu: $\\ce{H2O, CO2}$ | Sản phẩm: Glucose, $\\ce{O2}$ | Chuyển hóa: Quang năng → Hóa năng.\n• **Hô hấp tế bào**: Ti thể | Nguyên liệu: Glucose, $\\ce{O2}$ | Sản phẩm: $\\ce{CO2, H2O}$, Năng lượng | Chuyển hóa: Hóa năng → Nhiệt năng & ATP.',
            practiceItems: [
              {
                id: 'g7-khtn-c7-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Quá trình quang hợp diễn ra chủ yếu tại bào quan nào trong tế bào lá cây?',
                hintMd: 'Bào quan chứa sắc tố diệp lục màu xanh.',
                expectedAnswer: 'Lục lạp',
                solutionMd: 'Diễn ra tại **Lục lạp** (chứa chất diệp lục hấp thụ ánh sáng).',
              },
              {
                id: 'g7-khtn-c7-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hô hấp tế bào diễn ra chủ yếu ở bào quan nào?',
                hintMd: '"Nhà máy năng lượng" của tế bào.',
                expectedAnswer: 'Ti thể',
                solutionMd: 'Diễn ra chủ yếu ở **Ti thể**.',
              },
            ],
          },
          {
            id: 'g7-khtn-c7-l1-d2',
            typeName: 'Dạng 2: Vận dụng thực tế – Bảo quản nông sản & Trồng cây trong nhà',
            level: 'VAN_DUNG',
            methodSteps: [
              'Muốn **bảo quản nông sản** (thóc, rau quả) lâu hỏng → phải **giảm cường độ hô hấp tế bào** bằng cách phơi khô (giảm nước), bảo quản lạnh (giảm nhiệt độ) hoặc tăng nồng độ $\\ce{CO2}$ / hút chân không.',
              'Muốn **tăng năng suất cây trồng** → tăng cường quang hợp (đảm bảo ánh sáng, tưới nước, mật độ trồng hợp lí).',
            ],
            examplePromptMd: 'Vì sao ban đêm không nên để quá nhiều chậu cây xanh trong phòng ngủ đóng kín cửa?',
            exampleSolutionMd:
              'Ban đêm không có ánh sáng nên cây **ngừng quang hợp** nhưng vẫn **hô hấp tế bào liên tục**, hút khí Oxygen và thải ra Carbon dioxide, làm phòng kín thiếu $\\ce{O2}$ gây ngạt thở.',
            practiceItems: [
              {
                id: 'g7-khtn-c7-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tại sao nông dân phải phơi khô hạt lúa, hạt đậu trước khi đưa vào kho bảo quản?',
                hintMd: 'Nước là yếu tố thúc đẩy hô hấp tế bào và nấm mốc.',
                solutionMd: 'Phơi khô làm giảm lượng nước trong hạt đến mức tối thiểu, giúp **ức chế cường độ hô hấp tế bào** (tránh hao hụt chất dinh dưỡng, sinh nhiệt làm hỏng hạt) và ngăn nấm mốc, vi khuẩn.',
              },
              {
                id: 'g7-khtn-c7-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Vì sao khi bảo quản rau củ tươi trong tủ lạnh nên đặt ở ngăn mát ($4 - 8^\\circ\\text{C}$) chứ không đặt ở ngăn đông đá?',
                hintMd: 'Nhiệt độ mát làm chậm hô hấp nhưng giữ tế bào sống; đông đá phá vỡ tế bào rau.',
                solutionMd: 'Ngăn mát làm giảm nhiệt độ để **hạn chế hô hấp** giữ rau tươi lâu; còn ngăn đông làm nước trong tế bào kết tinh thành tinh thể băng **phá vỡ màng tế bào**, khi rã đông rau bị dập nát, mất dinh dưỡng.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Bẫy Sinh học 7',
          title: 'Thực vật hô hấp **CẢ NGÀY LẪN ĐÊM** (không phải chỉ hô hấp ban đêm!)',
          standardTime: 'Rất hay chọn sai trắc nghiệm',
          proTime: '3 giây',
          standardMd: 'Tưởng ban ngày cây chỉ quang hợp, ban đêm mới hô hấp.',
          proMd: 'Hô hấp cung cấp năng lượng sống liên tục 24/24! Ban ngày quang hợp mạnh hơn hô hấp nhiều lần nên tổng thể cây vẫn nhả Oxygen!',
          traps: ['Nhầm lẫn giữa lục lạp (quang hợp) và ti thể (hô hấp tế bào).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c7-l1-q1',
            questionMd: 'Biện pháp nào KHÔNG dùng để bảo quản nông sản dựa trên nguyên lí giảm hô hấp tế bào?',
            options: ['Phơi khô hạt giống', 'Bảo quản rau quả trong kho lạnh', 'Hút chân không hoặc tăng nồng độ CO₂', 'Tưới thêm nước và ủ ấm hạt trong kho'],
            correctIdx: 3,
            explainMd: 'Tưới nước và ủ ấm làm tăng mạnh hô hấp, khiến hạt nảy mầm hoặc thối hỏng nhanh.',
          },
        ],
      },
      {
        id: 'g7-khtn-c7-l2',
        lessonNumber: 2,
        titleKntt: 'Trao đổi khí & Vận chuyển nước, muối khoáng, chất dinh dưỡng ở sinh vật',
        titleCtst: 'Trao đổi khí · Vận chuyển các chất ở thực vật và động vật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Trao đổi khí**: ở thực vật diễn ra qua **khí khổng** (chủ yếu ở mặt dưới lá); ở động vật qua **da** (giun đất), **hệ thống ống khí** (côn trùng), **mang** (cá), **phổi** (chim, thú, người).',
          '**Vận chuyển ở thực vật**: **Mạch gỗ** vận chuyển **nước và muối khoáng** từ **rễ lên lá** (nhờ lực kéo thoát hơi nước); **Mạch rây** vận chuyển **chất hữu cơ** từ **lá xuống các cơ quan**.',
          'Ở động vật (người), hệ tiêu hóa biến đổi thức ăn thành chất dinh dưỡng rồi **hệ tuần hoàn (tim, mạch máu)** vận chuyển khắp cơ thể.',
        ],
        formulas: [
          { label: '2 dòng vận chuyển ở cây', latex: '$\\text{Mạch gỗ: Rễ} \\xrightarrow{\\text{Nước, muối khoáng}} \\text{Lá};\\quad \\text{Mạch rây: Lá} \\xrightarrow{\\text{Chất hữu cơ}} \\text{Rễ, quả}$', note: 'Gỗ = Gốc đi lên; Rây = Rơi đi xuống!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c7-l2-d1',
            typeName: 'Dạng 1: Phân biệt cơ quan trao đổi khí & chức năng Mạch gỗ – Mạch rây',
            level: 'THONG_HIEU',
            methodSteps: [
              'Ghép đúng nhóm động vật với cơ quan hô hấp đặc trưng (giun đất – da; châu chấu – ống khí; cá – mang; người/chim – phổi).',
              'Dùng mẹo Gỗ (Gốc lên: nước, khoáng) – Rây (Rơi xuống: chất hữu cơ) để không bao giờ nhầm.',
            ],
            examplePromptMd: 'Ghép đúng cơ quan trao đổi khí của: Giun đất, Cá chép, Châu chấu, Chim bồ câu.',
            exampleSolutionMd:
              'Giun đất: **da**; Cá chép: **mang**; Châu chấu: **hệ thống ống khí**; Chim bồ câu: **phổi** (có hệ thống túi khí hỗ trợ).',
            practiceItems: [
              {
                id: 'g7-khtn-c7-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ở thực vật, nước và muối khoáng được rễ hút vào sẽ vận chuyển lên thân và lá nhờ loại mạch nào?',
                hintMd: 'Gỗ = từ Gốc đi lên.',
                expectedAnswer: 'Mạch gỗ',
                solutionMd: 'Nhờ **Mạch gỗ** (dòng đi lên).',
              },
              {
                id: 'g7-khtn-c7-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cấu trúc nhỏ li ti tập trung nhiều ở mặt dưới lá giúp cây trao đổi khí và thoát hơi nước gọi là gì?',
                hintMd: 'Gồm 2 tiếng: Khí ...',
                expectedAnswer: 'Khí khổng',
                solutionMd: 'Gọi là **Khí khổng** (đóng mở nhờ hai tế bào hình hạt đậu).',
              },
            ],
          },
          {
            id: 'g7-khtn-c7-l2-d2',
            typeName: 'Dạng 2: Giải thích hiện tượng thực tế về thoát hơi nước & tưới tiêu',
            level: 'VAN_DUNG',
            methodSteps: [
              'Gắn hiện tượng cây héo/tươi với cân bằng giữa **lượng nước rễ hút** và **lượng nước lá thoát qua khí khổng**.',
              'Gắn hiện tượng chiết cành (bóc khoanh vỏ) với mạch rây nằm ở lớp vỏ bị cắt đứt.',
            ],
            examplePromptMd: 'Vì sao khi đánh chuyển cây lớn sang trồng ở nơi mới, người làm vườn thường cắt tỉa bớt cành lá?',
            exampleSolutionMd:
              'Khi mới chuyển cây, hệ rễ bị đứt tổn thương nên khả năng hút nước giảm mạnh. Tỉa bớt lá giúp **giảm lượng nước thoát qua khí khổng**, tránh cho cây bị mất nước héo chết.',
            practiceItems: [
              {
                id: 'g7-khtn-c7-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao không nên tưới nước cho cây trồng vào giữa trưa nắng gắt?',
                hintMd: 'Giọt nước như thấu kính hội tụ làm cháy lá, đất nóng bốc hơi làm sốc nhiệt rễ và khí khổng đóng.',
                solutionMd: 'Trưa nắng gắt, nước tưới bốc hơi nhanh làm nóng đất, gây sốc nhiệt tổn thương rễ; giọt nước đọng trên lá hội tụ ánh sáng có thể làm bỏng lá. Tốt nhất nên tưới vào sáng sớm hoặc chiều mát.',
              },
              {
                id: 'g7-khtn-c7-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Khi bóc một khoanh vỏ (chứa mạch rây) xung quanh cành cây, sau một thời gian thấy mép trên vết cắt phình to ra còn lá phía trên vẫn xanh tươi. Hãy giải thích!',
                hintMd: 'Mạch gỗ nằm bên trong không bị cắt nên nước vẫn lên lá; mạch rây bị cắt khiến chất hữu cơ từ lá xuống bị ứ lại ở mép trên.',
                solutionMd: 'Lớp gỗ bên trong (chứa **mạch gỗ**) vẫn nguyên vẹn nên nước và muối khoáng vẫn lên nuôi lá xanh tươi. Lớp vỏ (chứa **mạch rây**) bị cắt đứt khiến chất hữu cơ từ lá vận chuyển xuống bị ứ đọng ở mép trên làm phình to.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Sinh 7',
          title: 'Nhớ vĩnh viễn 2 loại mạch cây: **Gỗ = Gốc đi lên**, **Rây = Rơi đi xuống**!',
          standardTime: 'Hay lẫn chức năng 2 mạch',
          proTime: '2 giây',
          standardMd: 'Học vẹt dễ lộn mạch gỗ chở chất hữu cơ.',
          proMd: '**Gỗ** (chữ G = Gốc) đưa nước & khoáng từ gốc lên lá; **Rây** (chữ R = Rơi) đưa chất hữu cơ từ lá rơi xuống thân, rễ, củ!',
          traps: ['Tưởng giun đất hô hấp bằng phổi hoặc mang (đúng là qua bề mặt **da ẩm**!).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c7-l2-q1',
            questionMd: 'Động lực chính kéo dòng nước và muối khoáng đi ngược chiều trọng lực từ rễ lên ngọn cây cao hàng chục mét là:',
            options: ['Lực hút từ sự thoát hơi nước ở lá', 'Lực đẩy của mạch rây', 'Sức gió thổi', 'Trọng lực Trái Đất'],
            correctIdx: 0,
            explainMd: 'Thoát hơi nước qua khí khổng tạo sức hút mạnh kéo cột nước liên tục trong mạch gỗ từ rễ lên lá.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-khtn-c8',
    grade: 7,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 8,
    titleKntt: 'Cảm ứng ở sinh vật và tập tính ở động vật',
    titleCtst: 'Cảm ứng ở sinh vật',
    ctstRef: 'Chủ đề 8 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c8-l1',
        lessonNumber: 1,
        titleKntt: 'Cảm ứng ở thực vật (Hướng sáng · Hướng nước · Hướng trọng lực · Hướng tiếp xúc)',
        titleCtst: 'Khái quát về cảm ứng & Cảm ứng ở thực vật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Cảm ứng** là khả năng tiếp nhận kích thích và phản ứng lại các kích thích từ môi trường giúp sinh vật tồn tại và thích nghi.',
          'Đặc điểm cảm ứng ở thực vật: thường xảy ra **chậm, khó nhận thấy** (trừ một số trường hợp nhanh như cây trinh nữ cụp lá, cây bắt ruồi), biểu hiện chủ yếu qua các **tính hướng**.',
          '4 tính hướng chính: **Hướng sáng** (thân ngọn mọc về phía ánh sáng), **Hướng trọng lực** (rễ mọc xuôi chiều trọng lực xuống đất, thân mọc ngược lên), **Hướng nước** (rễ mọc về phía ẩm), **Hướng tiếp xúc** (tua cuốn mướp, bầu bám leo giàn).',
        ],
        formulas: [
          { label: 'Phản ứng chuẩn của thân & rễ', latex: '$\\text{Thân: Hướng sáng (+), Hướng trọng lực (-)} \\quad|\\quad \\text{Rễ: Hướng nước (+), Hướng trọng lực (+)}$', note: '(+) = hướng tới kích thích; (-) = tránh xa kích thích' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c8-l1-d1',
            typeName: 'Dạng 1: Nhận diện các hình thức cảm ứng ở thực vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Xác định tác nhân kích thích trong hiện tượng (ánh sáng, nước, cọc/giàn leo, trọng lực, chạm vào).',
              'Gọi đúng tên tính hướng tương ứng và giải thích lợi ích sinh tồn cho cây.',
            ],
            examplePromptMd: 'Xác định loại cảm ứng của 2 hiện tượng: (1) Đặt chậu cây cạnh cửa sổ, sau 1 tuần ngọn cây uốn cong về phía cửa sổ; (2) Tua cuốn cây bầu quấn quanh giàn tre.',
            exampleSolutionMd:
              '(1) **Tính hướng sáng** (giúp lá thu nhận tối đa ánh sáng để quang hợp).\n(2) **Tính hướng tiếp xúc** (giúp cây thân leo vươn cao đón ánh sáng).',
            practiceItems: [
              {
                id: 'g7-khtn-c8-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Đặt một cây non nằm ngang trong bóng tối, sau vài ngày thấy rễ uốn cong xuống dưới đất. Đó là biểu hiện của tính hướng nào?',
                hintMd: 'Tác nhân kích thích là lực hút Trái Đất (trọng lực).',
                expectedAnswer: 'Hướng trọng lực',
                solutionMd: 'Biểu hiện của **tính hướng trọng lực** dương ở rễ (giúp rễ bám chắc vào đất và hút nước, muối khoáng).',
              },
              {
                id: 'g7-khtn-c8-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Rễ cây mọc gần bờ ao thường vươn dài phát triển mạnh về phía mặt nước. Đó là tính hướng nào?',
                hintMd: 'Tác nhân là nguồn nước/độ ẩm.',
                expectedAnswer: 'Hướng nước',
                solutionMd: 'Đó là **tính hướng nước** (giúp rễ tìm nguồn nước nuôi cây).',
              },
            ],
          },
          {
            id: 'g7-khtn-c8-l1-d2',
            typeName: 'Dạng 2: Ứng dụng cảm ứng thực vật trong trồng trọt & chăm sóc cây',
            level: 'VAN_DUNG',
            methodSteps: [
              'Liên hệ tính hướng nước/hướng hóa với kĩ thuật tưới rãnh, bón phân ở rìa tán.',
              'Liên hệ tính hướng sáng với việc xoay chậu cây cảnh và trồng cây mật độ hợp lí.',
            ],
            examplePromptMd: 'Vì sao khi trồng cây mướp, cây dưa leo người nông dân phải làm giàn tre, lưới leo ngay khi cây còn non?',
            exampleSolutionMd:
              'Vận dụng **tính hướng tiếp xúc** của tua cuốn: giàn leo giúp tua cuốn bám chắc, nâng đỡ thân cây vươn cao nhận đủ ánh sáng quang hợp và tránh quả chạm đất bị thối.',
            practiceItems: [
              {
                id: 'g7-khtn-c8-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Tại sao khi chăm sóc cây cảnh đặt gần cửa sổ, người ta thường xoay chậu cây định kì mỗi tuần?',
                hintMd: 'Vận dụng tính hướng sáng để thân cây mọc thẳng, tán tròn đều.',
                solutionMd: 'Vì cây có **tính hướng sáng**, nếu đặt yên một chiều thân sẽ mọc nghiêng lệch về phía cửa sổ; xoay chậu định kì giúp mọi phía đều nhận ánh sáng và cây phát triển cân đối.',
              },
              {
                id: 'g7-khtn-c8-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nông dân bón phân và tưới nước vào rãnh ở sâu và rộng xung quanh tán cây ăn quả thay vì chỉ tưới sát gốc để kích thích rễ cây phát triển thế nào?',
                hintMd: 'Vận dụng tính hướng nước và hướng hóa giúp bộ rễ lan rộng, ăn sâu, chống đổ ngã khi bão.',
                solutionMd: 'Vận dụng **tính hướng nước và hướng hóa**: kích thích bộ rễ mọc lan rộng và ăn sâu vào lòng đất để hấp thụ tối đa chất dinh dưỡng, đồng thời giúp cây bám đất vững chắc chống đổ ngã.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Cảm ứng 7',
          title: 'Gặp từ khóa kích thích → Chốt ngay tên tính hướng trong 2 giây!',
          standardTime: 'Hay nhầm hướng hóa – hướng tiếp xúc',
          proTime: '2 giây',
          standardMd: 'Khó phân biệt hiện tượng cụp lá cây trinh nữ với hướng tiếp xúc.',
          proMd: 'Ánh sáng → **Hướng sáng**; Nước → **Hướng nước**; Trọng lực → **Hướng trọng lực**; Cọc/giàn → **Hướng tiếp xúc**; Cây trinh nữ cụp lá khi chạm → cảm ứng nhanh bảo vệ lá!',
          traps: ['Nhầm rằng thực vật không có cảm ứng vì chúng không di chuyển được như động vật.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c8-l1-q1',
            questionMd: 'Hiện tượng thân cây mọc hướng lên trên còn rễ cây mọc cắm xuống đất là kết quả của:',
            options: ['Chỉ do hướng nước', 'Tính hướng trọng lực (âm ở thân, dương ở rễ)', 'Tính hướng tiếp xúc', 'Tập tính học được'],
            correctIdx: 1,
            explainMd: 'Thân hướng trọng lực âm (mọc lên) còn rễ hướng trọng lực dương (mọc xuống).',
          },
        ],
      },
      {
        id: 'g7-khtn-c8-l2',
        lessonNumber: 2,
        titleKntt: 'Tập tính ở động vật (Tập tính bẩm sinh & Tập tính học được)',
        titleCtst: 'Tập tính ở động vật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Tập tính** là chuỗi phản ứng của động vật trả lời kích thích từ môi trường giúp chúng tồn tại và phát triển.',
          '**Tập tính bẩm sinh**: sinh ra đã có, di truyền từ bố mẹ, đặc trưng cho loài và rất bền vững (VD: nhện giăng tơ, chim làm tổ, trẻ sơ sinh bú mẹ, gà con theo mẹ).',
          '**Tập tính học được**: hình thành trong quá trình sống thông qua học tập và rút kinh nghiệm, **không di truyền** và có thể thay đổi/mất đi nếu không củng cố (VD: chó nghe tiếng kẻng chạy về ăn, cá heo làm xiếc, người dừng đèn đỏ).',
        ],
        formulas: [
          { label: 'Phân biệt nhanh 2 loại tập tính', latex: '$\\text{Bẩm sinh: Sinh ra đã có, di truyền} \\quad|\\quad \\text{Học được: Trải nghiệm/huấn luyện, không di truyền}$', note: 'Hệ thần kinh càng phát triển → tập tính học được càng phong phú!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c8-l2-d1',
            typeName: 'Dạng 1: Phân loại Tập tính bẩm sinh & Tập tính học được',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đặt câu hỏi: *"Con vật có cần trải qua học tập/rèn luyện mới biết làm không?"*',
              'Không cần học, sinh ra tự biết → **Bẩm sinh**; phải tập luyện, rút kinh nghiệm → **Học được**.',
            ],
            examplePromptMd: 'Phân loại các tập tính: (1) Nhện giăng tơ; (2) Khỉ đi xe đạp trong rạp xiếc; (3) Chuột chạy trốn khi thấy mèo; (4) Gà chạy lại khi nghe tiếng người gọi "chíp chíp".',
            exampleSolutionMd:
              '• **Bẩm sinh**: (1) Nhện giăng tơ.\n• **Học được**: (2) Khỉ đi xe đạp, (4) Gà chạy lại khi nghe tiếng gọi (do gắn với thưởng thức ăn). (3) Chuột chạy trốn mèo có nền bẩm sinh kết hợp học được từ trải nghiệm.',
            practiceItems: [
              {
                id: 'g7-khtn-c8-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Tập tính *"ong mật xây tổ hình lục giác đều"* thuộc loại tập tính bẩm sinh hay học được?',
                hintMd: 'Ong non sinh ra tự biết xây tổ theo đúng bản năng loài.',
                expectedAnswer: 'Bẩm sinh',
                solutionMd: 'Là tập tính **Bẩm sinh** (di truyền đặc trưng cho loài ong mật).',
              },
              {
                id: 'g7-khtn-c8-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Học sinh nghe tiếng trống trường thì xếp hàng vào lớp và thấy đèn đỏ thì dừng xe. Đây là tập tính bẩm sinh hay học được?',
                hintMd: 'Được giáo dục và rèn luyện trong đời sống xã hội.',
                expectedAnswer: 'Học được',
                solutionMd: 'Là tập tính **Học được** (hình thành qua quá trình học tập và lặp lại nhiều lần).',
              },
            ],
          },
          {
            id: 'g7-khtn-c8-l2-d2',
            typeName: 'Dạng 2: Ứng dụng cơ chế hình thành tập tính trong đời sống & chăn nuôi',
            level: 'VAN_DUNG',
            methodSteps: [
              'Muốn hình thành tập tính tốt (thói quen học tập, huấn luyện vật nuôi): lặp đi lặp lại kích thích có điều kiện kết hợp với kích thích thưởng/củng cố.',
              'Muốn xóa bỏ thói quen xấu: ngừng củng cố và thay thế bằng thói quen tích cực.',
            ],
            examplePromptMd: 'Người nuôi cá thường gõ kẻng ngay trước mỗi lần rải thức ăn. Sau 2 tuần, chỉ cần gõ kẻng là đàn cá tự bơi tập trung lại. Giải thích cơ chế và ứng dụng của tập tính này.',
            exampleSolutionMd:
              'Việc lặp lại tín hiệu âm thanh (gõ kẻng) kết hợp với phần thưởng (thức ăn) đã hình thành **tập tính học được** ở cá. Ứng dụng giúp dễ dàng cho ăn tập trung, tiết kiệm thức ăn và thuận tiện thu hoạch.',
            practiceItems: [
              {
                id: 'g7-khtn-c8-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Người nông dân dựng bù nhìn trên ruộng lúa để đuổi chim ăn lúa, nhưng sau vài tuần chim không còn sợ nữa. Hãy giải thích bằng kiến thức tập tính.',
                hintMd: 'Tập tính học được (quen nhờn): kích thích lặp lại nhiều lần không gây nguy hiểm nên động vật không phản ứng nữa.',
                solutionMd: 'Chim nhận thấy bù nhìn bất động và không gây nguy hiểm thật sự nên hình thành hiện tượng **quen nhờn** (một dạng tập tính học được), không còn sợ và tiếp tục xuống ăn lúa.',
              },
              {
                id: 'g7-khtn-c8-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Áp dụng nguyên lí hình thành tập tính học được ở người, em cần làm gì để xây dựng thói quen *"dậy sớm đọc sách $20$ phút mỗi ngày"* bền vững?',
                hintMd: 'Thực hiện lặp lại đều đặn vào một khung giờ cố định và tự thưởng tích cực.',
                solutionMd: 'Cần **lặp đi lặp lại đều đặn vào cùng một khung giờ cố định** mỗi sáng trong nhiều tuần liên tiếp để tạo phản xạ có điều kiện bền vững, kết hợp đặt sách sẵn bên bàn và tự ghi nhận tiến bộ.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Tập tính 7',
          title: 'Kiểm tra tính **di truyền**: Có di truyền → Bẩm sinh; Không di truyền → Học được!',
          standardTime: 'Hay phân vân ví dụ khó',
          proTime: '5 giây',
          standardMd: 'Tưởng chó biết bắt tay thì chó con đẻ ra cũng tự biết bắt tay.',
          proMd: 'Hỏi ngay: *"Nếu tách con non ra nuôi riêng từ lúc mới đẻ, nó có tự biết làm không?"* — Có → **Bẩm sinh**; Không → **Học được**!',
          traps: ['Nhầm các thói quen hằng ngày của con người (dừng đèn đỏ, đánh răng) là tập tính bẩm sinh.'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c8-l2-q1',
            questionMd: 'Đặc điểm nào sau đây thuộc về **tập tính học được**?',
            options: ['Sinh ra đã có sẵn', 'Di truyền từ bố mẹ sang con', 'Hình thành trong đời sống cá thể, có thể thay đổi', 'Không bao giờ bị mất đi'],
            correctIdx: 2,
            explainMd: 'Tập tính học được hình thành qua trải nghiệm/học tập, không di truyền và có thể thay đổi hoặc mất đi nếu không củng cố.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-khtn-c9',
    grade: 7,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 9,
    titleKntt: 'Sinh trưởng và phát triển ở sinh vật',
    titleCtst: 'Sinh trưởng và phát triển ở sinh vật',
    ctstRef: 'Chủ đề 9 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c9-l1',
        lessonNumber: 1,
        titleKntt: 'Sinh trưởng và phát triển ở thực vật (Mô phân sinh & Các yếu tố ảnh hưởng)',
        titleCtst: 'Sinh trưởng và phát triển ở thực vật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Sinh trưởng** là sự tăng lên về **kích thước và khối lượng** cơ thể (tăng số lượng và kích thước tế bào). **Phát triển** bao gồm 3 quá trình liên quan mật thiết: sinh trưởng, phân hóa tế bào và phát sinh hình thái cơ quan (ra lá, ra hoa, tạo quả).',
          '**Mô phân sinh đỉnh** (ở đỉnh thân, đỉnh cành, đỉnh rễ) giúp cây **dài ra**; **Mô phân sinh bên** (chỉ có ở cây Hai lá mầm như xoài, bưởi, mít) giúp thân và rễ **to ra về đường kính**.',
          'Các yếu tố chính ảnh hưởng: **nước, ánh sáng, nhiệt độ, chất dinh dưỡng** và hormone thực vật.',
        ],
        formulas: [
          { label: '2 loại Mô phân sinh chính', latex: '$\\text{Mô phân sinh ĐỈNH} \\to \\text{Tăng chiều DÀI};\\quad \\text{Mô phân sinh BÊN} \\to \\text{Tăng đường KÍNH}$', note: 'Cây Một lá mầm (lúa, ngô, dừa) KHÔNG có mô phân sinh bên!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c9-l1-d1',
            typeName: 'Dạng 1: Phân biệt Sinh trưởng – Phát triển & Vai trò Mô phân sinh',
            level: 'THONG_HIEU',
            methodSteps: [
              'Dấu hiệu **Sinh trưởng**: tăng chiều cao, đường kính thân, kích thước lá, khối lượng quả.',
              'Dấu hiệu **Phát triển**: xuất hiện cơ quan/giai đoạn mới (hạt nảy mầm, ra nụ hoa, kết quả, biến đổi hình thái).',
            ],
            examplePromptMd: 'Xếp 2 biểu hiện sau vào Sinh trưởng hay Phát triển: (1) Cây ngô cao từ $20\\text{ cm}$ lên $1{,}5\\text{ m}$; (2) Cây ngô trổ cờ, phun râu và tạo bắp.',
            exampleSolutionMd:
              '(1) **Sinh trưởng** (tăng kích thước chiều cao).\n(2) **Phát triển** (phát sinh cơ quan sinh sản mới — hoa và quả).',
            practiceItems: [
              {
                id: 'g7-khtn-c9-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Loại mô phân sinh nào giúp thân cây xoài, cây bàng tăng dần đường kính (to ra theo từng năm)?',
                hintMd: 'Mô phân sinh nằm dọc theo thân cây Hai lá mầm.',
                expectedAnswer: 'Mô phân sinh bên',
                solutionMd: 'Nhờ **Mô phân sinh bên** (có ở cây Hai lá mầm).',
              },
              {
                id: 'g7-khtn-c9-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Đỉnh ngọn và chóp rễ của cây chứa loại mô phân sinh nào giúp cây cao lên và rễ ăn sâu?',
                hintMd: 'Nằm ở đỉnh thân, đỉnh cành, đỉnh rễ.',
                expectedAnswer: 'Mô phân sinh đỉnh',
                solutionMd: 'Chứa **Mô phân sinh đỉnh**.',
              },
            ],
          },
          {
            id: 'g7-khtn-c9-l1-d2',
            typeName: 'Dạng 2: Vận dụng thực tiễn – Bấm ngọn, tỉa cành & Đếm vòng gỗ',
            level: 'VAN_DUNG',
            methodSteps: [
              'Bấm ngọn (loại bỏ mô phân sinh đỉnh thân chính) → tập trung dinh dưỡng cho chồi bên bật nhiều cành nhánh, tăng tán và năng suất hoa quả.',
              'Tỉa cành bên ở cây lấy gỗ (bạch đàn, keo) → tập trung dinh dưỡng cho đỉnh ngọn mọc cao, thân thẳng.',
            ],
            examplePromptMd: 'Vì sao khi trồng cây mồng tơi, cây đậu hoặc cây hoa cúc người ta thường **bấm ngọn**, còn khi trồng cây lấy gỗ (lim, bạch đàn) lại **tỉa bỏ cành bên**?',
            exampleSolutionMd:
              '• **Bấm ngọn** ở rau/cây ăn quả loại bỏ mô phân sinh đỉnh để kích thích chồi nách phát triển nhiều nhánh, cho nhiều ngọn rau và hoa quả.\n• **Tỉa cành bên** ở cây lấy gỗ giúp dồn chất dinh dưỡng nuôi mô phân sinh đỉnh, tạo thân gỗ thẳng, cao và ít mắt gỗ.',
            practiceItems: [
              {
                id: 'g7-khtn-c9-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao thân cây tre, cây cau (cây Một lá mầm) mọc rất cao nhưng đường kính thân hầu như không to thêm nhiều như cây đa, cây xà cừ?',
                hintMd: 'Cây Một lá mầm không có mô phân sinh bên.',
                solutionMd: 'Vì cây Một lá mầm **không có mô phân sinh bên** (chỉ có mô phân sinh đỉnh và mô phân sinh lóng giúp tăng chiều dài).',
              },
              {
                id: 'g7-khtn-c9-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Người ta dùng mẹo đóng một cái đinh ngang tầm mắt vào thân một cây xoài non cao $2\\text{ m}$. Mười năm sau khi cây xoài cao $8\\text{ m}$, cái đinh nằm ở độ cao cách mặt đất như thế nào so với ban đầu?',
                hintMd: 'Cây chỉ dài ra ở phần đỉnh ngọn (mô phân sinh đỉnh), thân dưới chỉ to ngang ra!',
                solutionMd: 'Cái đinh **vẫn giữ nguyên độ cao ban đầu** so với mặt đất (chỉ bị lớp vỏ gỗ phát triển ngang dần bao phủ) vì cây dài lên nhờ **mô phân sinh đỉnh ở ngọn**, không phải kéo giãn phần gốc!',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Thực vật 7',
          title: 'Bấm ngọn cho cây lấy lá/quả (để phân nhánh) ↔ Tỉa cành cho cây lấy gỗ (để mọc thẳng)!',
          standardTime: 'Hay giải thích ngược nhau',
          proTime: '5 giây',
          standardMd: 'Lẫn lộn mục đích của bấm ngọn và tỉa cành.',
          proMd: 'Nhớ ngay: Cắt ĐỈNH → nở BÊN (nhiều rau, quả); Cắt BÊN → vươn ĐỈNH (cây gỗ cao thẳng)!',
          traps: ['Tưởng mọi loại cây đều có mô phân sinh bên (cây Một lá mầm như lúa, ngô, cau, dừa KHÔNG có!).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c9-l1-q1',
            questionMd: 'Biện pháp bấm ngọn ở cây đậu, cây mướp nhằm mục đích gì?',
            options: ['Làm cây ngừng lớn hoàn toàn', 'Loại bỏ mô phân sinh đỉnh để kích thích phát triển nhiều cành nhánh bên', 'Tăng chiều cao thân chính', 'Làm rụng lá'],
            correctIdx: 1,
            explainMd: 'Bấm ngọn bỏ ưu thế đỉnh giúp các chồi bên mọc mạnh, tăng số nhánh và năng suất.',
          },
        ],
      },
      {
        id: 'g7-khtn-c9-l2',
        lessonNumber: 2,
        titleKntt: 'Sinh trưởng và phát triển ở động vật (Không biến thái · Biến thái hoàn toàn & Không hoàn toàn)',
        titleCtst: 'Sinh trưởng và phát triển ở động vật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Phát triển không qua biến thái** (người, chó, chim, cá): con non sinh ra có hình dạng, cấu tạo **tương tự con trưởng thành**, chỉ nhỏ hơn và lớn dần lên.',
          '**Biến thái không hoàn toàn** (châu chấu, gián, ve sầu): Trứng → Ấu trùng (giống con trưởng thành nhưng chưa đủ cánh/cơ quan sinh sản, lột xác nhiều lần) → Con trưởng thành (**KHÔNG có giai đoạn nhộng!**).',
          '**Biến thái hoàn toàn** (bướm, muỗi, ruồi, ong, ếch): Trứng → Ấu trùng (sâu/bọ gậy/nòng nọc — **rất khác** con trưởng thành) → **Nhộng** (ở côn trùng) → Con trưởng thành.',
        ],
        formulas: [
          { label: 'Chốt nhanh 3 kiểu phát triển', latex: '$\\text{Bướm/Muỗi (có Nhộng)} = \\text{BT Hoàn toàn};\\quad \\text{Châu chấu (không Nhộng)} = \\text{BT Không hoàn toàn}$', note: 'Gà, người, mèo = Không qua biến thái!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c9-l2-d1',
            typeName: 'Dạng 1: Phân loại 3 kiểu phát triển ở động vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Kiểm tra xem con non có giống con trưởng thành không: giống hệt → Không biến thái.',
              'Nếu có biến đổi hình thái: kiểm tra có giai đoạn **nhộng** (hoặc ấu trùng khác hẳn bố mẹ như nòng nọc – ếch) → **Biến thái hoàn toàn**; không có nhộng, chỉ lột xác lớn dần → **Biến thái không hoàn toàn**.',
            ],
            examplePromptMd: 'Phân loại kiểu phát triển của các loài: Muỗi, Châu chấu, Mèo, Ếch đồng.',
            exampleSolutionMd:
              '• **Không biến thái**: Mèo.\n• **Biến thái không hoàn toàn**: Châu chấu.\n• **Biến thái hoàn toàn**: Muỗi (trứng → bọ gậy → cung quăng/nhộng → muỗi), Ếch đồng (trứng → nòng nọc → ếch).',
            practiceItems: [
              {
                id: 'g7-khtn-c9-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Vòng đời của loài bướm trải qua $4$ giai đoạn: Trứng → Sâu bướm → Nhộng → Bướm trưởng thành. Đây là kiểu phát triển biến thái hoàn toàn hay không hoàn toàn?',
                hintMd: 'Sâu bướm khác hẳn bướm và có giai đoạn nhộng.',
                expectedAnswer: 'Biến thái hoàn toàn',
                solutionMd: 'Là phát triển qua **Biến thái hoàn toàn**.',
              },
              {
                id: 'g7-khtn-c9-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Trong vòng đời châu chấu (Trứng → Ấu trùng → Châu chấu trưởng thành), KHÔNG có giai đoạn trung gian nào so với vòng đời bướm?',
                hintMd: 'Giai đoạn kén bất động trước khi hóa bướm.',
                expectedAnswer: 'Nhộng',
                solutionMd: 'Châu chấu phát triển qua biến thái không hoàn toàn nên không có giai đoạn **Nhộng**.',
              },
            ],
          },
          {
            id: 'g7-khtn-c9-l2-d2',
            typeName: 'Dạng 2: Ứng dụng vòng đời động vật trong diệt muỗi & phòng trừ sâu hại',
            level: 'VAN_DUNG',
            methodSteps: [
              'Xác định giai đoạn gây hại mạnh nhất (VD: giai đoạn **sâu bướm** ăn lá phá hoại mùa màng) và giai đoạn dễ tiêu diệt nhất (VD: **bọ gậy/lăng quăng** sống tập trung trong nước đọng).',
              'Đề xuất biện pháp sinh học/vệ sinh môi trường an toàn.',
            ],
            examplePromptMd: 'Để phòng chống bệnh sốt xuất huyết do muỗi vằn truyền, vì sao biện pháp hiệu quả nhất là đậy kín lu vại, thả cá bảy màu và dọn sạch vật chứa nước đọng?',
            exampleSolutionMd:
              'Muỗi phát triển qua biến thái hoàn toàn, trong đó giai đoạn trứng và **bọ gậy (lăng quăng)** sống tập trung dưới nước và chưa bay được. Diệt bọ gậy cắt đứt ngay vòng đời muỗi trước khi hóa thành muỗi trưởng thành đi hút máu truyền bệnh.',
            practiceItems: [
              {
                id: 'g7-khtn-c9-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Trong vòng đời của bướm sâu tơ hại rau, giai đoạn nào gây hại trực tiếp và nặng nề nhất cho cây trồng?',
                hintMd: 'Giai đoạn ăn lá liên tục để tích lũy chất dinh dưỡng.',
                expectedAnswer: 'Sâu bướm',
                solutionMd: 'Giai đoạn ấu trùng (**Sâu bướm**) ăn rất khỏe, cắn phá lá rau mạnh nhất (bướm trưởng thành chỉ hút mật và đẻ trứng).',
              },
              {
                id: 'g7-khtn-c9-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Nêu 2 yếu tố thiết yếu giúp học sinh tuổi dậy thì (11–15 tuổi) tối ưu hóa sự sinh trưởng chiều cao và phát triển thể chất.',
                hintMd: 'Dinh dưỡng (đủ canxi, protein), ngủ sớm/đủ giấc (tiết hormone sinh trưởng) và vận động thể thao.',
                solutionMd: '(1) Chế độ **dinh dưỡng đầy đủ, cân đối** (giàu protein, canxi, vitamin D). (2) **Ngủ đủ giấc trước 22h–23h** (thời điểm tuyến yên tiết hormone sinh trưởng mạnh nhất) kết hợp **tập thể dục thể thao đều đặn** (bơi lội, bóng rổ, nhảy dây).',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Biến thái 7',
          title: 'Kiểm tra chữ **"Nhộng"** (hoặc **Nòng nọc**): Có → Hoàn toàn; Không → Không hoàn toàn!',
          standardTime: 'Hay lộn châu chấu với bướm',
          proTime: '3 giây',
          standardMd: 'Thấy cả hai đều là côn trùng nên tưởng giống nhau.',
          proMd: '**Bướm, Muỗi, Ong, Ruồi** (có kén/nhộng) + **Ếch** (nòng nọc) = **Hoàn toàn**; **Châu chấu, Gián, Cào cào** (chỉ lột xác) = **Không hoàn toàn**!',
          traps: ['Tưởng bướm trưởng thành ăn lá cây (sai! Chính ấu trùng **sâu bướm** mới phá lá!).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c9-l2-q1',
            questionMd: 'Loài động vật nào sau đây phát triển qua **biến thái không hoàn toàn**?',
            options: ['Bướm cải', 'Muỗi vằn', 'Châu chấu', 'Ếch đồng'],
            correctIdx: 2,
            explainMd: 'Châu chấu phát triển qua trứng → ấu trùng (giống con trưởng thành) → trưởng thành, không qua giai đoạn nhộng.',
          },
        ],
      },
    ],
  },

  {
    id: 'g7-khtn-c10',
    grade: 7,
    semester: 2,
    subjectCode: 'KHTN',
    subDiscipline: 'SINH_HOC',
    chapterNumber: 10,
    titleKntt: 'Sinh sản ở sinh vật',
    titleCtst: 'Sinh sản ở sinh vật',
    ctstRef: 'Chủ đề 10 · CTST KHTN 7',
    lessons: [
      {
        id: 'g7-khtn-c10-l1',
        lessonNumber: 1,
        titleKntt: 'Sinh sản vô tính ở thực vật và động vật',
        titleCtst: 'Sinh sản vô tính ở sinh vật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Sinh sản vô tính** là hình thức sinh sản **không có sự kết hợp giữa giao tử đực và giao tử cái**; con sinh ra có đặc điểm **giống hệt nhau và giống hệt cơ thể mẹ**.',
          'Ở **thực vật**: sinh sản sinh dưỡng tự nhiên (bằng thân rễ – gừng, thân củ – khoai tây, thân bò – dâu tây, lá – thuốc bỏng) và nhân giống nhân tạo (**giâm cành, chiết cành, ghép cành/ghép mắt, nuôi cấy mô**).',
          'Ở **động vật bậc thấp**: **phân đôi** (trùng biến hình, trùng giày), **nảy chồi** (thủy tức, san hô), **phân mảnh** (sao biển, giun dẹp), **trinh sinh** (ong đực phát triển từ trứng không thụ tinh).',
        ],
        formulas: [
          { label: 'Đặc trưng Sinh sản vô tính', latex: '$1\\text{ cơ thể mẹ} \\xrightarrow{\\text{không thụ tinh}} \\text{Con giống hệt mẹ (duy trì tính trạng tốt)}$', note: 'Nhược điểm: kém đa dạng di truyền khi môi trường biến đổi!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c10-l1-d1',
            typeName: 'Dạng 1: Nhận diện các hình thức sinh sản vô tính ở thực vật & động vật',
            level: 'THONG_HIEU',
            methodSteps: [
              'Đọc tên sinh vật và cơ quan tạo cây/con mới để phân loại đúng hình thức (sinh dưỡng bằng lá/củ/thân bò hay phân đôi/nảy chồi/phân mảnh).',
              'Nhớ cặp ví dụ kinh điển SGK: Thủy tức → nảy chồi; Sao biển → phân mảnh; Cây thuốc bỏng → lá; Khoai tây → thân củ.',
            ],
            examplePromptMd: 'Ghép đúng hình thức sinh sản vô tính của: Thủy tức, Sao biển, Cây dâu tây, Cây thuốc bỏng.',
            exampleSolutionMd:
              'Thủy tức: **nảy chồi**; Sao biển: **phân mảnh**; Cây dâu tây: **thân bò**; Cây thuốc bỏng: **lá**.',
            practiceItems: [
              {
                id: 'g7-khtn-c10-l1-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Thủy tức và san hô sinh sản vô tính bằng hình thức nào?',
                hintMd: 'Chồi con mọc ra ngay trên cơ thể mẹ rồi tách thành cá thể mới.',
                expectedAnswer: 'Nảy chồi',
                solutionMd: 'Hình thức **Nảy chồi**.',
              },
              {
                id: 'g7-khtn-c10-l1-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Cây khoai tây sinh sản sinh dưỡng tự nhiên bằng cơ quan nào (rễ củ hay thân củ)?',
                hintMd: 'Khoai tây có các "mắt" (chồi) mọc trên thân ngầm phình to.',
                expectedAnswer: 'Thân củ',
                solutionMd: 'Khoai tây sinh sản bằng **Thân củ** (khác với khoai lang là rễ củ).',
              },
            ],
          },
          {
            id: 'g7-khtn-c10-l1-d2',
            typeName: 'Dạng 2: Ứng dụng nhân giống vô tính (Giâm · Chiết · Ghép · Nuôi cấy mô)',
            level: 'VAN_DUNG',
            methodSteps: [
              'Giâm cành: dùng cho cây dễ ra rễ phụ (sắn, mía, rau ngót, hoa hồng).',
              'Chiết cành: dùng cho cây ăn quả thân gỗ khó ra rễ (bưởi, cam, nhãn, vải) để nhanh ra quả và giữ nguyên phẩm chất ngon; Ghép cành: kết hợp gốc ghép khỏe (chịu hạn/sâu bệnh) với cành ghép quả ngon.',
            ],
            examplePromptMd: 'Vì sao người trồng bưởi da xanh, xoài cát thường nhân giống bằng **chiết cành** hoặc **ghép cành** thay vì gieo hạt?',
            exampleSolutionMd:
              'Vì chiết/ghép là sinh sản vô tính giúp **giữ nguyên hoàn toàn đặc tính quả ngon** của cây mẹ và **rút ngắn thời gian cho thu hoạch** (chỉ 2–3 năm thay vì 5–7 năm khi gieo hạt).',
            practiceItems: [
              {
                id: 'g7-khtn-c10-l1-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Phương pháp nhân giống vô tính hiện đại nào cho phép tạo ra hàng chục nghìn cây hoa lan giống sạch bệnh, đồng đều từ một mẩu mô nhỏ trong phòng thí nghiệm?',
                hintMd: 'Gồm 3 tiếng: Nuôi cấy ...',
                expectedAnswer: 'Nuôi cấy mô',
                solutionMd: 'Phương pháp **Nuôi cấy mô** (vi nhân giống).',
              },
              {
                id: 'g7-khtn-c10-l1-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Trong kĩ thuật ghép cây, vì sao người ta phải áp sát phần **mô phân sinh (vỏ – gỗ)** của cành ghép khít vào gốc ghép và buộc kín?',
                hintMd: 'Để mạch gỗ và mạch rây nối liền vận chuyển nước, chất dinh dưỡng và tránh mất nước/nhiễm khuẩn.',
                solutionMd: 'Để mạch dẫn (**mạch gỗ và mạch rây**) của gốc ghép và cành ghép liền khớp dẫn truyền nước, chất dinh dưỡng nuôi cành ghép, đồng thời buộc kín giúp chống bay hơi nước và ngăn vi sinh vật gây thối.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Nhân giống 7',
          title: 'Khoai TÂY = THÂN củ (chữ T–T); Khoai LANG = RỄ củ!',
          standardTime: 'Rất hay chọn ngược',
          proTime: '2 giây',
          standardMd: 'Thấy củ nằm dưới đất đều gọi là rễ củ.',
          proMd: 'Nhớ cặp vần: **Khoai Tây – Thân củ** (có mắt chồi); **Khoai Lang – Rễ củ**; **Gừng/Nghệ – Thân rễ**!',
          traps: ['Tưởng sinh sản vô tính tạo ra con đa dạng hơn bố mẹ (SAI! Con giống hệt mẹ!).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c10-l1-q1',
            questionMd: 'Ưu điểm nổi bật của phương pháp chiết cành và ghép cành ở cây ăn quả là:',
            options: ['Tạo nhiều biến dị lạ', 'Giữ nguyên đặc tính tốt của cây mẹ và nhanh cho quả', 'Chỉ áp dụng cho cây một năm như lúa', 'Không cần chăm sóc'],
            correctIdx: 1,
            explainMd: 'Sinh sản vô tính duy trì trọn vẹn phẩm chất ngon của cây mẹ và rút ngắn thời gian sinh trưởng.',
          },
        ],
      },
      {
        id: 'g7-khtn-c10-l2',
        lessonNumber: 2,
        titleKntt: 'Sinh sản hữu tính ở sinh vật & Điều khiển sinh sản trong thực tiễn',
        titleCtst: 'Sinh sản hữu tính ở thực vật và động vật',
        estimatedMinutes: 3,
        summaryBullets: [
          '**Sinh sản hữu tính** có sự kết hợp giữa **giao tử đực (tinh trùng)** và **giao tử cái (trứng)** qua quá trình **thụ tinh** tạo **hợp tử** → phát triển thành cơ thể mới mang đặc điểm của cả bố và mẹ (**đa dạng di truyền**, thích nghi tốt với môi trường thay đổi).',
          'Ở **thực vật có hoa**: **Thụ phấn** (hạt phấn rơi trên đầu nhụy) → **Thụ tinh** (tại noãn trong bầu nhụy) → **Noãn phát triển thành hạt**, **Bầu nhụy phát triển thành quả**.',
          'Ở **động vật**: chia thành **thụ tinh ngoài** (cá, ếch — đẻ nhiều trứng trong nước, hiệu suất thấp) và **thụ tinh trong** (chim, thú — hiệu suất cao); đẻ trứng (cá, bò sát, chim) vs đẻ con (thú, người — phôi được bảo vệ và nuôi dưỡng tốt nhất).',
        ],
        formulas: [
          { label: 'Tạo hạt & quả ở thực vật có hoa', latex: '$\\text{Noãn (đã thụ tinh)} \\longrightarrow \\text{Hạt};\\quad \\text{Bầu nhụy} \\longrightarrow \\text{Quả}$', note: 'Hợp tử trong noãn phát triển thành Phôi nằm trong hạt!' },
        ],
        problemTypes: [
          {
            id: 'g7-khtn-c10-l2-d1',
            typeName: 'Dạng 1: Phân biệt cấu tạo hoa, thụ phấn – thụ tinh & nguồn gốc hạt, quả',
            level: 'THONG_HIEU',
            methodSteps: [
              'Nhớ cấu tạo sinh sản của hoa lưỡng tính: **Nhị** (chứa hạt phấn – đực) và **Nhụy** (đầu nhụy, vòi nhụy, bầu nhụy chứa noãn – cái).',
              'Phân biệt hoa thụ phấn nhờ sâu bọ (màu sặc sỡ, có hương thơm, mật ngọt) vs hoa thụ phấn nhờ gió (hoa nhỏ không sặc sỡ, hạt phấn nhiều và nhẹ).',
            ],
            examplePromptMd: 'Sau khi thụ tinh ở thực vật có hoa, các bộ phận nào của hoa phát triển thành **hạt** và **quả**?',
            exampleSolutionMd:
              '**Noãn** đã thụ tinh phát triển thành **hạt** (chứa phôi), còn **bầu nhụy** phát triển thành **quả** bao bọc và bảo vệ hạt.',
            practiceItems: [
              {
                id: 'g7-khtn-c10-l2-d1-p1',
                level: 'THONG_HIEU',
                promptMd: 'Ở thực vật có hoa, bộ phận nào của hoa phát triển thành quả chứa hạt?',
                hintMd: 'Phần phình to nằm ở đáy nhụy hoa.',
                expectedAnswer: 'Bầu nhụy',
                solutionMd: '**Bầu nhụy** phát triển thành quả.',
              },
              {
                id: 'g7-khtn-c10-l2-d1-p2',
                level: 'THONG_HIEU',
                promptMd: 'Hoa ngô và hoa lúa có đặc điểm không có cánh hoa sặc sỡ, không thơm, hạt phấn rất nhiều và nhẹ. Chúng thụ phấn chủ yếu nhờ tác nhân nào?',
                hintMd: 'Gió hay côn trùng?',
                expectedAnswer: 'Gió',
                solutionMd: 'Thụ phấn chủ yếu nhờ **Gió**.',
              },
            ],
          },
          {
            id: 'g7-khtn-c10-l2-d2',
            typeName: 'Dạng 2: So sánh sinh sản vô tính vs hữu tính & Ứng dụng điều khiển sinh sản',
            level: 'VAN_DUNG',
            methodSteps: [
              'Nêu ưu thế tiến hóa của sinh sản hữu tính: tạo sự **đa dạng di truyền**, giúp sinh vật thích nghi cao khi môi trường thay đổi và tạo giống mới.',
              'Liên hệ biện pháp tăng năng suất: nuôi ong mật thụ phấn trong vườn cây ăn quả, thụ phấn nhân tạo cho ngô/bầu bí, thụ tinh nhân tạo ở gia súc.',
            ],
            examplePromptMd: 'Vì sao trong các vườn trồng nhãn, vải, chôm chôm người dân thường đặt thêm các thùng nuôi ong mật vào mùa hoa nở?',
            exampleSolutionMd:
              'Ong mật đi hút mật hoa sẽ mang hạt phấn từ hoa này sang hoa khác giúp **thụ phấn chéo hiệu quả**, làm tăng mạnh tỉ lệ đậu quả và năng suất vụ mùa (lại thu thêm mật ong).',
            practiceItems: [
              {
                id: 'g7-khtn-c10-l2-d2-p1',
                level: 'VAN_DUNG',
                promptMd: 'Vì sao các loài cá và ếch (thụ tinh ngoài) phải đẻ hàng nghìn trứng trong mỗi lứa, còn các loài thú (thụ tinh trong, đẻ con) chỉ đẻ từ 1 đến vài con mỗi lứa?',
                hintMd: 'So sánh tỉ lệ thụ tinh và mức độ bảo vệ phôi của hai hình thức.',
                solutionMd: 'Thụ tinh ngoài trong nước có xác suất tinh trùng gặp trứng thấp và trứng dễ bị kẻ thù ăn nên cần đẻ rất nhiều trứng. Thụ tinh trong và đẻ con ở thú có **hiệu suất thụ tinh cao**, phôi được bảo vệ và nuôi dưỡng an toàn trong cơ thể mẹ nên tỉ lệ sống sót rất cao.',
              },
              {
                id: 'g7-khtn-c10-l2-d2-p2',
                level: 'NANG_CAO',
                promptMd: 'Giải thích vì sao một số cây bầu, bí ra rất nhiều hoa nhưng lại rất ít đậu quả nếu trồng trong nhà lưới kín không có côn trùng và không thụ phấn nhân tạo?',
                hintMd: 'Hoa bầu bí là hoa đơn tính (hoa đực và hoa cái riêng) cần côn trùng hoặc con người chuyển hạt phấn từ hoa đực sang nhụy hoa cái.',
                solutionMd: 'Bầu bí có **hoa đực và hoa cái riêng biệt**; trong nhà lưới kín thiếu ong bướm nên hạt phấn không chuyển được sang đầu nhụy hoa cái, dẫn đến không xảy ra thụ tinh và hoa cái bị rụng. Cần thụ phấn nhân tạo bằng tay vào sáng sớm.',
              },
            ],
          },
        ],
        trick: {
          tag: 'Mẹo Hoa & Quả 7',
          title: 'Nhớ không bao giờ nhầm: **Nhị** (đực – hạt phấn) ↔ **Nhụy** (cái – bầu nhụy thành quả, noãn thành hạt)!',
          standardTime: 'Hay nhầm nhị với nhụy',
          proTime: '2 giây',
          standardMd: 'Đọc lướt dễ lẫn chữ "nhị" và "nhụy".',
          proMd: 'Chữ **Nhụy** có chữ `u` giống chữ **Bầu** và **Quả** → Nhụy (cái) tạo Quả; **Nhị** (đực) mang hạt phấn!',
          traps: ['Nhầm thụ phấn (hạt phấn rơi vào đầu nhụy) với thụ tinh (tinh trùng kết hợp với trứng trong noãn).'],
        },
        quickChecks: [
          {
            id: 'g7-khtn-c10-l2-q1',
            questionMd: 'Điểm ưu việt lớn nhất của sinh sản hữu tính so với sinh sản vô tính là:',
            options: ['Nhanh tạo ra số lượng cá thể giống hệt nhau', 'Chỉ cần một cơ thể bố hoặc mẹ', 'Tạo ra thế hệ con đa dạng di truyền, thích nghi tốt với môi trường thay đổi', 'Không cần giao tử'],
            correctIdx: 2,
            explainMd: 'Sự kết hợp vật chất di truyền từ hai cá thể bố và mẹ tạo nên thế hệ con đa dạng, tăng khả năng thích nghi.',
          },
        ],
      },
    ],
  },
]
