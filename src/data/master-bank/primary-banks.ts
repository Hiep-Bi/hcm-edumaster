import type { MasterProblem, MasterTopicMeta } from '@/types/master-bank'

function vnNum(n: number, decimals?: number): string {
  const rounded = typeof decimals === 'number' ? Number(n.toFixed(decimals)) : Number(n.toFixed(6))
  const safe = Object.is(rounded, -0) ? 0 : rounded
  const str = typeof decimals === 'number' ? safe.toFixed(decimals).replace(/\.?0+$/, '') : String(safe)
  return str.replace('.', ',')
}

function accNum(n: number, decimals?: number): string[] {
  const vn = vnNum(n, decimals)
  const dot = vn.replace(',', '.')
  return vn === dot ? [vn] : [vn, dot]
}

export const PRIMARY_TOPICS: Record<1 | 2 | 3 | 4 | 5, MasterTopicMeta[]> = {
  1: [
    { id: 'g1-addsub', grade: 1, title: 'Cộng, trừ không nhớ phạm vi 20 & 100', shortLabel: 'Cộng trừ 100', badge: '120 bài', description: 'Tính nhẩm nhanh cộng trừ trong phạm vi 20 và 100.' },
    { id: 'g1-word', grade: 1, title: 'Toán có lời văn 1 bước (Thêm vào / Bớt đi)', shortLabel: 'Toán lời văn', badge: '100 bài', description: 'Đọc đề toán thực tế gần gũi và chọn đúng phép tính.' },
    { id: 'g1-geom', grade: 1, title: 'Hình học trực quan (Hình vuông, HCN, Tam giác)', shortLabel: '📐 Hình học', badge: '80 bài · Có hình', description: 'Nhận biết và đếm cạnh, đếm hình kèm hình minh họa trực quan.' },
  ],
  2: [
    { id: 'g2-addsub', grade: 2, title: 'Phép cộng, trừ có nhớ phạm vi 100 & 1000', shortLabel: 'Cộng trừ có nhớ', badge: '100 bài', description: 'Đặt tính rồi tính chính xác không nhầm số nhớ.' },
    { id: 'g2-muldiv', grade: 2, title: 'Bảng nhân, bảng chia 2 & 5 và Toán lời văn', shortLabel: 'Nhân chia 2 & 5', badge: '100 bài', description: 'Vận dụng bảng nhân 2, 5 và toán nhiều hơn – ít hơn.' },
    { id: 'g2-geom', grade: 2, title: 'Chu vi hình tam giác, hình tứ giác & Độ dài', shortLabel: '📐 Chu vi & Hình', badge: '100 bài · Có hình', description: 'Tính chu vi tam giác, tứ giác kèm hình vẽ kích thước rõ ràng.' },
  ],
  3: [
    { id: 'g3-calc', grade: 3, title: 'Nhân, chia & Tính giá trị biểu thức có ngoặc', shortLabel: 'Biểu thức', badge: '100 bài', description: 'Thứ tự thực hiện phép tính: trong ngoặc trước, nhân chia trước.' },
    { id: 'g3-unit', grade: 3, title: 'Bài toán Rút về đơn vị & Gấp lên một số lần', shortLabel: 'Rút về đơn vị', badge: '100 bài', description: 'Giải bài toán thực tế bằng hai bước tính.' },
    { id: 'g3-geom', grade: 3, title: 'Chu vi, Diện tích HCN – Hình vuông & Hình tròn', shortLabel: '📐 Diện tích HCN', badge: '100 bài · Có hình', description: 'Tính chu vi, diện tích hình chữ nhật, hình vuông và bán kính hình tròn kèm SVG.' },
  ],
  4: [
    { id: 'g4-sumdiff', grade: 4, title: 'Tìm hai số biết Tổng và Hiệu & Trung bình cộng', shortLabel: 'Tổng–Hiệu & TBC', badge: '100 bài', description: 'Công thức Số lớn = (Tổng + Hiệu)/2, Số bé = (Tổng − Hiệu)/2.' },
    { id: 'g4-frac', grade: 4, title: 'Phân số (Rút gọn, Cộng trừ nhân chia & Tìm phân số của số)', shortLabel: 'Phân số', badge: '100 bài', description: 'Thành thạo 4 phép tính phân số và bài toán phân số thực tế.' },
    { id: 'g4-geom', grade: 4, title: 'Hình học phẳng: Hình bình hành & Hình thoi', shortLabel: '📐 Hình bình hành & Thoi', badge: '100 bài · Có hình', description: 'Diện tích hình bình hành S = a×h và hình thoi S = (m×n)/2 kèm hình vẽ SVG.' },
  ],
  5: [
    { id: 'g5-decimal', grade: 5, title: 'Số thập phân & Tỉ số phần trăm thực tế', shortLabel: 'Thập phân & %', badge: '80 bài', description: 'Cộng trừ nhân chia số thập phân và 3 dạng tỉ số phần trăm ôn vào 6.' },
    { id: 'g5-motion', grade: 5, title: 'Chuyển động đều (v, s, t · Ngược chiều & Đuổi kịp)', shortLabel: 'Chuyển động đều', badge: '70 bài', description: 'Tính quãng đường, vận tốc, thời gian gặp nhau của hai xe.' },
    { id: 'g5-plane', grade: 5, title: 'Hình học phẳng: Tam giác, Hình thang & Hình tròn', shortLabel: '📐 Hình thang & Tròn', badge: '80 bài · Có hình', description: 'Diện tích tam giác, hình thang (a+b)×h/2 và chu vi/diện tích hình tròn kèm SVG.' },
    { id: 'g5-solid', grade: 5, title: 'Hình học không gian: Hình hộp chữ nhật & Hình lập phương', shortLabel: '🧊 Hình hộp & Lập phương', badge: '70 bài · Có hình 3D', description: 'Diện tích xung quanh, toàn phần và thể tích hình hộp chữ nhật, lập phương kèm hình 3D.' },
  ],
}

function buildGrade1(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g1-${seq}`, code: `L1-${String(seq).padStart(3, '0')}`, grade: 1, ...item })
    seq++
  }
  // 120 add/sub
  for (let i = 0; i < 120; i++) {
    const isAdd = i % 2 === 0
    const a = isAdd ? 10 + ((i * 3) % 55) : 35 + ((i * 5) % 60)
    const b = isAdd ? 2 + ((i * 7) % 30) : 3 + ((i * 3) % 25)
    const ans = isAdd ? a + b : a - b
    push({
      topicId: 'g1-addsub',
      topicTitle: PRIMARY_TOPICS[1][0].title,
      difficulty: i < 60 ? 'NHAN_BIET' : 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 1 KNTT',
      title: `Tính nhẩm: $${a} ${isAdd ? '+' : '-'} ${b}$`,
      prompt: `Tính kết quả của phép tính: $${a} ${isAdd ? '+' : '-'} ${b} = ?$`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: isAdd ? 'Cộng hàng đơn vị với hàng đơn vị, hàng chục với hàng chục.' : 'Trừ hàng đơn vị trước rồi trừ hàng chục.',
      solutionSteps: [`Thực hiện phép tính: $${a} ${isAdd ? '+' : '-'} ${b} = \\mathbf{${ans}}$.`],
      quickTrick: 'Tách tròn chục để nhẩm thật nhanh và kiểm tra lại bằng phép tính ngược!',
    })
  }
  // 100 word problems
  for (let i = 0; i < 100; i++) {
    const isAdd = i % 2 === 0
    const a = 12 + (i % 35)
    const b = 4 + ((i * 3) % 15)
    const ans = isAdd ? a + b : a - b
    push({
      topicId: 'g1-word',
      topicTitle: PRIMARY_TOPICS[1][1].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 1 · Lời văn',
      title: isAdd ? `Bài toán thêm vào (${a} + ${b})` : `Bài toán bớt đi (${a} − ${b})`,
      prompt: isAdd
        ? `Bé có $${a}$ bông hoa, mẹ tặng thêm $${b}$ bông hoa nữa. Hỏi bé có tất cả bao nhiêu bông hoa?`
        : `Trên cành có $${a}$ con chim, có $${b}$ con chim bay đi. Hỏi trên cành còn lại bao nhiêu con chim?`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: isAdd ? 'bông hoa' : 'con chim',
      hint: isAdd ? 'Có từ "thêm" → làm phép cộng.' : 'Có từ "bay đi / còn lại" → làm phép trừ.',
      solutionSteps: [`Số lượng cần tìm: $${a} ${isAdd ? '+' : '-'} ${b} = \\mathbf{${ans}}$.`],
      quickTrick: 'Gạch chân từ khóa: "thêm / tất cả" → Cộng (+); "bớt / cho đi / còn lại" → Trừ (−).',
    })
  }
  // 80 geometry with SVG
  for (let i = 0; i < 80; i++) {
    const mode = i % 2
    const len = 4 + (i % 12)
    const wid = 2 + (i % 8)
    const ans = mode === 0 ? len + wid : 2 * (len + wid)
    push({
      topicId: 'g1-geom',
      topicTitle: PRIMARY_TOPICS[1][2].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 1 · Hình học trực quan',
      title: mode === 0 ? `Tổng độ dài 2 cạnh hình chữ nhật (${len} cm và ${wid} cm)` : `Tổng độ dài 4 cạnh khung tranh HCN (${len} cm × ${wid} cm)`,
      prompt: mode === 0
        ? `Quan sát hình chữ nhật bên dưới có cạnh dài $${len}\\text{ cm}$ và cạnh ngắn $${wid}\\text{ cm}$. Tính tổng độ dài một cạnh dài và một cạnh ngắn (cm).`
        : `Một khung ảnh hình chữ nhật có hai cạnh dài đều bằng $${len}\\text{ cm}$ và hai cạnh ngắn đều bằng $${wid}\\text{ cm}$. Tính tổng độ dài 4 cạnh của khung ảnh (cm).`,
      diagram: {
        type: 'polygon_area',
        variant: 'rectangle',
        labels: { length: `${len} cm`, width: `${wid} cm`, note: 'Hình chữ nhật' },
      },
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'cm',
      hint: mode === 0 ? `Cộng $${len} + ${wid}$.` : `Cộng cả 4 cạnh: $${len} + ${wid} + ${len} + ${wid}$.`,
      solutionSteps: [
        mode === 0
          ? `Tổng độ dài hai cạnh: $${len} + ${wid} = \\mathbf{${ans}\\text{ cm}}$.`
          : `Tổng độ dài 4 cạnh: $${len} + ${wid} + ${len} + ${wid} = \\mathbf{${ans}\\text{ cm}}$.`,
      ],
      quickTrick: 'Hình chữ nhật có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau!',
    })
  }
  return list
}

function buildGrade2(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g2-${seq}`, code: `L2-${String(seq).padStart(3, '0')}`, grade: 2, ...item })
    seq++
  }
  // 100 add/sub with carry up to 1000
  for (let i = 0; i < 100; i++) {
    const isAdd = i % 2 === 0
    const a = isAdd ? 128 + ((i * 17) % 450) : 380 + ((i * 19) % 580)
    const b = 37 + ((i * 13) % 240)
    const ans = isAdd ? a + b : a - b
    push({
      topicId: 'g2-addsub',
      topicTitle: PRIMARY_TOPICS[2][0].title,
      difficulty: 'NHAN_BIET',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 2 KNTT',
      title: `Đặt tính rồi tính: $${a} ${isAdd ? '+' : '-'} ${b}$`,
      prompt: `Tính kết quả phép tính: $${a} ${isAdd ? '+' : '-'} ${b} = ?$`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: 'Đặt thẳng cột đơn vị, chục, trăm rồi tính từ phải sang trái.',
      solutionSteps: [`$${a} ${isAdd ? '+' : '-'} ${b} = \\mathbf{${ans}}$.`],
      quickTrick: 'Đừng quên cộng hoặc trả "nhớ 1" sang hàng bên trái!',
    })
  }
  // 100 mul/div 2 & 5 + word problems
  for (let i = 0; i < 100; i++) {
    const base = i % 2 === 0 ? 2 : 5
    const mult = 2 + (i % 9)
    const isMul = i % 3 !== 0
    const ans = isMul ? base * mult : mult
    push({
      topicId: 'g2-muldiv',
      topicTitle: PRIMARY_TOPICS[2][1].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 2 · Bảng nhân chia 2 & 5',
      title: isMul ? `Mỗi hộp có ${base} chiếc bánh — ${mult} hộp có bao nhiêu chiếc?` : `Chia đều ${base * mult} quả cam vào các đĩa, mỗi đĩa ${base} quả`,
      prompt: isMul
        ? `Mỗi khay có $${base}$ chiếc bánh. Hỏi $${mult}$ khay như thế có tất cả bao nhiêu chiếc bánh?`
        : `Có $${base * mult}$ quả cam xếp đều vào các đĩa, mỗi đĩa $${base}$ quả. Hỏi xếp được bao nhiêu đĩa?`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: isMul ? 'chiếc' : 'đĩa',
      hint: isMul ? `Lấy $${base} \\times ${mult}$.` : `Lấy $${base * mult} : ${base}$.`,
      solutionSteps: [isMul ? `$${base} \\times ${mult} = \\mathbf{${ans}}$.` : `$${base * mult} : ${base} = \\mathbf{${ans}}$.`],
      quickTrick: 'Thuộc chắc bảng nhân 2 và bảng nhân 5 để suy ra bảng chia cực nhanh!',
    })
  }
  // 100 geometry perimeter with SVG
  for (let i = 0; i < 100; i++) {
    const mode = i % 2
    if (mode === 0) {
      const a = 6 + (i % 15), b = 8 + ((i * 2) % 14), c = 7 + ((i * 3) % 12)
      const p = a + b + c
      push({
        topicId: 'g2-geom',
        topicTitle: PRIMARY_TOPICS[2][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 2 · Chu vi tam giác',
        title: `Tính chu vi tam giác ABC (${a} cm, ${b} cm, ${c} cm)`,
        prompt: `Tính **chu vi** hình tam giác $ABC$ có độ dài ba cạnh lần lượt là $AB = ${c}\\text{ cm}$, $AC = ${b}\\text{ cm}$ và $BC = ${a}\\text{ cm}$ (cm).`,
        diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { a: `${a} cm`, b: `${b} cm`, c: `${c} cm` } },
        answer: String(p),
        acceptedAnswers: [String(p)],
        unit: 'cm',
        hint: 'Chu vi tam giác bằng tổng độ dài 3 cạnh.',
        solutionSteps: [`Chu vi $\\triangle ABC$: $${a} + ${b} + ${c} = \\mathbf{${p}\\text{ cm}}$.`],
        quickTrick: 'Chu vi hình nào cũng là tổng độ dài tất cả các cạnh bao quanh hình đó!',
      })
    } else {
      const top = 5 + (i % 10), bot = top + 4 + (i % 6), side = 6 + (i % 8)
      const p = top + bot + 2 * side
      push({
        topicId: 'g2-geom',
        topicTitle: PRIMARY_TOPICS[2][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 2 · Chu vi tứ giác',
        title: `Tính chu vi hình tứ giác (${top}, ${bot}, ${side}, ${side} cm)`,
        prompt: `Tính **chu vi** hình tứ giác (hình thang) có độ dài 4 cạnh là $${top}\\text{ cm}, ${bot}\\text{ cm}, ${side}\\text{ cm}, ${side}\\text{ cm}$ (cm).`,
        diagram: { type: 'polygon_area', variant: 'trapezoid', labels: { top: `${top} cm`, bottom: `${bot} cm`, h: `Cạnh bên ${side} cm` } },
        answer: String(p),
        acceptedAnswers: [String(p)],
        unit: 'cm',
        hint: 'Cộng đủ cả 4 cạnh lại với nhau.',
        solutionSteps: [`Chu vi tứ giác: $${top} + ${bot} + ${side} + ${side} = \\mathbf{${p}\\text{ cm}}$.`],
        quickTrick: 'Đếm đủ 4 số hạng trước khi cộng để không bỏ sót cạnh nào!',
      })
    }
  }
  return list
}

function buildGrade3(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g3-${seq}`, code: `L3-${String(seq).padStart(3, '0')}`, grade: 3, ...item })
    seq++
  }
  // 100 expressions
  for (let i = 0; i < 100; i++) {
    const a = 15 + (i % 40), b = 3 + (i % 8), c = 4 + ((i * 2) % 9)
    const hasParen = i % 2 === 0
    const ans = hasParen ? (a + b) * c : a + b * c
    push({
      topicId: 'g3-calc',
      topicTitle: PRIMARY_TOPICS[3][0].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 3 · Giá trị biểu thức',
      title: hasParen ? `Tính $(${a} + ${b}) \\times ${c}$` : `Tính $${a} + ${b} \\times ${c}$`,
      prompt: hasParen
        ? `Tính giá trị biểu thức: $(${a} + ${b}) \\times ${c}$.`
        : `Tính giá trị biểu thức: $${a} + ${b} \\times ${c}$ (chú ý thứ tự phép tính!).`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: hasParen ? 'Tính trong ngoặc trước rồi mới nhân.' : 'Thực hiện phép nhân trước, phép cộng sau!',
      solutionSteps: [
        hasParen
          ? `$(${a} + ${b}) \\times ${c} = ${a + b} \\times ${c} = \\mathbf{${ans}}$.`
          : `$${a} + ${b} \\times ${c} = ${a} + ${b * c} = \\mathbf{${ans}}$.`,
      ],
      quickTrick: 'Quy tắc vàng: Trong ngoặc trước → Nhân chia trước → Cộng trừ sau!',
    })
  }
  // 100 rút về đơn vị
  for (let i = 0; i < 100; i++) {
    const perUnit = 6 + (i % 15)
    const n1 = 3 + (i % 6)
    const n2 = 4 + ((i + 2) % 8)
    const ans = perUnit * n2
    push({
      topicId: 'g3-unit',
      topicTitle: PRIMARY_TOPICS[3][1].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 3 · Rút về đơn vị',
      title: `Bài toán rút về đơn vị (${n1} hộp có ${perUnit * n1} bút → ${n2} hộp?)`,
      prompt: `Có $${perUnit * n1}$ chiếc bút xếp đều vào $${n1}$ hộp. Hỏi $${n2}$ hộp như thế có tất cả bao nhiêu chiếc bút?`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'chiếc bút',
      hint: `Bước 1: Tìm số bút trong 1 hộp ($${perUnit * n1} : ${n1}$). Bước 2: Nhân với $${n2}$.`,
      solutionSteps: [
        `Mỗi hộp có: $${perUnit * n1} : ${n1} = ${perUnit}$ (chiếc bút).`,
        `$${n2}$ hộp có: $${perUnit} \\times ${n2} = \\mathbf{${ans}}$ (chiếc bút).`,
      ],
      quickTrick: 'Bước 1 luôn chia tìm "1 phần", Bước 2 nhân số phần đề hỏi!',
    })
  }
  // 100 geometry area/perimeter with SVG
  for (let i = 0; i < 100; i++) {
    const mode = i % 3
    if (mode === 0) {
      const l = 8 + (i % 18), w = 4 + (i % 10)
      const area = l * w
      push({
        topicId: 'g3-geom',
        topicTitle: PRIMARY_TOPICS[3][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 3 · Diện tích HCN',
        title: `Diện tích hình chữ nhật (${l} cm × ${w} cm)`,
        prompt: `Tính **diện tích** hình chữ nhật có chiều dài $${l}\\text{ cm}$ và chiều rộng $${w}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'rectangle', labels: { length: `${l} cm`, width: `${w} cm`, note: 'S = dài × rộng' } },
        answer: String(area),
        acceptedAnswers: [String(area)],
        unit: 'cm²',
        hint: 'Diện tích HCN = chiều dài × chiều rộng (cùng đơn vị đo).',
        solutionSteps: [`$S = ${l} \\times ${w} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Phân biệt rõ: Chu vi = $(a+b)\\times 2$ (cm); Diện tích = $a\\times b$ ($\\text{cm}^2$)!',
      })
    } else if (mode === 1) {
      const a = 5 + (i % 16)
      const area = a * a
      push({
        topicId: 'g3-geom',
        topicTitle: PRIMARY_TOPICS[3][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 3 · Hình vuông',
        title: `Tính diện tích hình vuông biết chu vi bằng ${4 * a} cm`,
        prompt: `Một hình vuông có **chu vi bằng $${4 * a}\\text{ cm}$**. Tính **diện tích** của hình vuông đó ($\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'rectangle', labels: { length: 'a = ?', width: 'a = ?', note: `Chu vi = ${4 * a} cm` } },
        answer: String(area),
        acceptedAnswers: [String(area)],
        unit: 'cm²',
        hint: `Tìm cạnh hình vuông $a = ${4 * a} : 4 = ${a}\\text{ cm}$, rồi tính $S = a \\times a$.`,
        solutionSteps: [`Cạnh hình vuông: $${4 * a} : 4 = ${a}\\text{ cm} \\Rightarrow S = ${a}\\times ${a} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Luôn chia 4 để tìm 1 cạnh hình vuông trước khi tính diện tích!',
      })
    } else {
      const r = 4 + (i % 18)
      const d = 2 * r
      push({
        topicId: 'g3-geom',
        topicTitle: PRIMARY_TOPICS[3][2].title,
        difficulty: 'NHAN_BIET',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 3 · Hình tròn tâm O',
        title: `Tìm đường kính hình tròn có bán kính R = ${r} cm`,
        prompt: `Cho hình tròn tâm $O$ có bán kính $R = ${r}\\text{ cm}$. Tính độ dài **đường kính** của hình tròn đó (cm).`,
        diagram: { type: 'polygon_area', variant: 'circle_area', labels: { r: `R = ${r} cm`, note: 'Đường kính d = 2 × R' } },
        answer: String(d),
        acceptedAnswers: [String(d)],
        unit: 'cm',
        hint: 'Đường kính luôn dài gấp đôi bán kính.',
        solutionSteps: [`Đường kính: $d = ${r} \\times 2 = \\mathbf{${d}\\text{ cm}}$.`],
        quickTrick: 'Bán kính = Đường kính : 2; Đường kính = Bán kính × 2!',
      })
    }
  }
  return list
}

function buildGrade4(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g4-${seq}`, code: `L4-${String(seq).padStart(3, '0')}`, grade: 4, ...item })
    seq++
  }
  // 100 Tổng-Hiệu & TBC
  for (let i = 0; i < 100; i++) {
    if (i % 2 === 0) {
      const big = 30 + (i % 50)
      const small = 12 + (i % 25)
      const sum = big + small
      const diff = big - small
      const askBig = i % 4 === 0
      const ans = askBig ? big : small
      push({
        topicId: 'g4-sumdiff',
        topicTitle: PRIMARY_TOPICS[4][0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 4 · Tổng – Hiệu',
        title: `Tìm ${askBig ? 'số lớn' : 'số bé'} biết Tổng = ${sum}, Hiệu = ${diff}`,
        prompt: `Tổng của hai số là $${sum}$, hiệu của hai số đó là $${diff}$. Tìm **${askBig ? 'số lớn' : 'số bé'}**.`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        hint: askBig ? 'Số lớn = (Tổng + Hiệu) : 2.' : 'Số bé = (Tổng − Hiệu) : 2.',
        solutionSteps: [
          askBig
            ? `Số lớn: $(${sum} + ${diff}) : 2 = \\mathbf{${big}}$.`
            : `Số bé: $(${sum} - ${diff}) : 2 = \\mathbf{${small}}$.`,
        ],
        quickTrick: 'Thử lại ngay bằng cách cộng 2 số xem có đúng bằng Tổng không!',
      })
    } else {
      const avg = 15 + (i % 35)
      const a = avg - 4 - (i % 5)
      const b = avg + 2 + (i % 4)
      const c = 3 * avg - a - b
      push({
        topicId: 'g4-sumdiff',
        topicTitle: PRIMARY_TOPICS[4][0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 4 · Trung bình cộng',
        title: `Tìm trung bình cộng của 3 số (${a}, ${b}, ${c})`,
        prompt: `Tính **trung bình cộng** của ba số: $${a};\\ ${b};\\ ${c}$.`,
        answer: String(avg),
        acceptedAnswers: [String(avg)],
        hint: 'Cộng cả 3 số rồi chia cho 3.',
        solutionSteps: [`Trung bình cộng: $(${a} + ${b} + ${c}) : 3 = ${3 * avg} : 3 = \\mathbf{${avg}}$.`],
        quickTrick: 'Tổng các số = Trung bình cộng × Số các số hạng!',
      })
    }
  }
  // 100 Phân số
  for (let i = 0; i < 100; i++) {
    const den = [3, 4, 5, 6, 8, 9][i % 6]
    const num = 1 + (i % (den - 1))
    const total = den * (4 + (i % 15))
    const ans = (total * num) / den
    push({
      topicId: 'g4-frac',
      topicTitle: PRIMARY_TOPICS[4][1].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 4 · Tìm phân số của một số',
      title: `Tìm $\\frac{${num}}{${den}}$ của $${total}$`,
      prompt: `Một cửa hàng có $${total}\\text{ kg}$ gạo, đã bán được $\\frac{${num}}{${den}}$ số gạo đó. Hỏi cửa hàng đã bán bao nhiêu kg gạo?`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'kg',
      hint: `Lấy $${total} \\times \\frac{${num}}{${den}}$ (chia cho mẫu $${den}$ rồi nhân tử $${num}$).`,
      solutionSteps: [`Số gạo đã bán: $${total} \\times \\frac{${num}}{${den}} = \\mathbf{${ans}\\text{ kg}}$.`],
      quickTrick: 'Chia cho mẫu trước để ra số nhỏ, rồi mới nhân tử sẽ tính nhẩm siêu nhanh!',
    })
  }
  // 100 Hình bình hành & Hình thoi (100% có SVG!)
  for (let i = 0; i < 100; i++) {
    if (i % 2 === 0) {
      const a = 8 + (i % 18), h = 5 + ((i * 2) % 12)
      const area = a * h
      push({
        topicId: 'g4-geom',
        topicTitle: PRIMARY_TOPICS[4][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 4 · Diện tích Hình bình hành',
        title: `Diện tích hình bình hành (đáy ${a} cm, chiều cao ${h} cm)`,
        prompt: `Tính **diện tích** hình bình hành có độ dài đáy $a = ${a}\\text{ cm}$ và chiều cao $h = ${h}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'parallelogram', labels: { base: `Đáy a = ${a} cm`, h: `h = ${h} cm` } },
        answer: String(area),
        acceptedAnswers: [String(area)],
        unit: 'cm²',
        hint: 'Diện tích hình bình hành = Đáy × Chiều cao.',
        solutionSteps: [`$S = ${a} \\times ${h} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Kiểm tra đáy và chiều cao đã cùng đơn vị đo chưa trước khi nhân!',
      })
    } else {
      const d1 = 6 + (i % 14) * 2
      const d2 = 4 + ((i * 3) % 12) * 2
      const area = (d1 * d2) / 2
      push({
        topicId: 'g4-geom',
        topicTitle: PRIMARY_TOPICS[4][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 4 · Diện tích Hình thoi',
        title: `Diện tích hình thoi (2 đường chéo ${d1} cm và ${d2} cm)`,
        prompt: `Tính **diện tích** hình thoi có độ dài hai đường chéo là $d_1 = ${d1}\\text{ cm}$ và $d_2 = ${d2}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'rhombus', labels: { d1: `d₁ = ${d1} cm`, d2: `d₂ = ${d2} cm`, note: 'S = (d₁ × d₂) : 2' } },
        answer: String(area),
        acceptedAnswers: [String(area)],
        unit: 'cm²',
        hint: 'Diện tích hình thoi = tích hai đường chéo chia 2.',
        solutionSteps: [`$S = \\frac{${d1} \\times ${d2}}{2} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Bẫy hay quên: Quên chia cho 2 sau khi nhân 2 đường chéo!',
      })
    }
  }
  return list
}

function buildGrade5(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g5-${seq}`, code: `L5-${String(seq).padStart(3, '0')}`, grade: 5, ...item })
    seq++
  }
  // 80 Số thập phân & Tỉ số %
  for (let i = 0; i < 80; i++) {
    if (i % 2 === 0) {
      const base = 120 + (i % 20) * 20
      const pct = [15, 20, 25, 30, 40, 45, 60][i % 7]
      const val = (base * pct) / 100
      push({
        topicId: 'g5-decimal',
        topicTitle: PRIMARY_TOPICS[5][0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Toán 5 · Ôn vào 6 TP.HCM',
        title: `Tìm ${pct}% của ${base} (Bài toán tỉ số phần trăm)`,
        prompt: `Khối 5 trường Tiểu học có $${base}$ học sinh, trong đó có $${pct}\\%$ học sinh tham gia CLB Bơi lội. Hỏi có bao nhiêu học sinh tham gia CLB Bơi lội?`,
        answer: vnNum(val, 1),
        acceptedAnswers: accNum(val, 1),
        unit: 'học sinh',
        hint: `Lấy $${base} \\times ${pct} : 100$.`,
        solutionSteps: [`Số học sinh: $${base} \\times ${pct}\\% = \\mathbf{${vnNum(val, 1)}}$ học sinh.`],
        quickTrick: 'Mẹo nhẩm 25% = chia 4; 20% = chia 5; 50% = chia 2!',
      })
    } else {
      const part = 18 + (i % 15) * 6
      const pct = [20, 25, 30, 40, 60][i % 5]
      const total = (part * 100) / pct
      push({
        topicId: 'g5-decimal',
        topicTitle: PRIMARY_TOPICS[5][0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 5 · Tìm 100% biết giá trị %',
        title: `Tìm tổng số biết ${pct}% của nó bằng ${part}`,
        prompt: `Biết $${pct}\\%$ quãng đường dài $${part}\\text{ km}$. Tính **độ dài cả quãng đường** (km).`,
        answer: vnNum(total, 1),
        acceptedAnswers: accNum(total, 1),
        unit: 'km',
        hint: `Lấy $${part} : ${pct} \\times 100$.`,
        solutionSteps: [`Độ dài cả quãng đường: $${part} : ${pct} \\times 100 = \\mathbf{${vnNum(total, 1)}\\text{ km}}$.`],
        quickTrick: 'Dạng ngược: Chia cho số phần trăm rồi nhân 100!',
      })
    }
  }
  // 70 Chuyển động đều
  for (let i = 0; i < 70; i++) {
    const v1 = 36 + (i % 8) * 4
    const v2 = 44 + (i % 6) * 4
    const t = 1.5 + (i % 4) * 0.5
    const s = (v1 + v2) * t
    push({
      topicId: 'g5-motion',
      topicTitle: PRIMARY_TOPICS[5][1].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: i < 3,
      sourceTag: 'Chuẩn Toán 5 · Chuyển động ngược chiều',
      title: `Hai xe đi ngược chiều gặp nhau trên quãng đường ${vnNum(s, 1)} km`,
      prompt: `Hai ô tô xuất phát cùng lúc đi ngược chiều nhau từ hai tỉnh cách nhau $${vnNum(s, 1)}\\text{ km}$ với vận tốc $${v1}\\text{ km/h}$ và $${v2}\\text{ km/h}$. Hỏi sau **bao nhiêu giờ** hai xe gặp nhau?`,
      answer: vnNum(t, 1),
      acceptedAnswers: accNum(t, 1),
      unit: 'giờ',
      hint: 'Tính tổng vận tốc $v_1 + v_2$, rồi lấy $t = S : (v_1 + v_2)$.',
      solutionSteps: [
        `Tổng vận tốc hai xe: $${v1} + ${v2} = ${v1 + v2}\\text{ km/h}$.`,
        `Thời gian gặp nhau: $${vnNum(s, 1)} : ${v1 + v2} = \\mathbf{${vnNum(t, 1)}}$ giờ.`,
      ],
      quickTrick: 'Ngược chiều → cộng vận tốc; Cùng chiều đuổi nhau → trừ vận tốc!',
    })
  }
  // 80 Hình thang, Tam giác & Hình tròn (100% có SVG!)
  for (let i = 0; i < 80; i++) {
    const mode = i % 3
    if (mode === 0) {
      const a = 6 + (i % 12), b = a + 4 + (i % 8), h = 4 + (i % 10) * 2
      const area = ((a + b) * h) / 2
      push({
        topicId: 'g5-plane',
        topicTitle: PRIMARY_TOPICS[5][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 5 · Diện tích Hình thang',
        title: `Diện tích hình thang (đáy bé ${a} cm, đáy lớn ${b} cm, cao ${h} cm)`,
        prompt: `Tính **diện tích** hình thang có đáy bé $a = ${a}\\text{ cm}$, đáy lớn $b = ${b}\\text{ cm}$ và chiều cao $h = ${h}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'trapezoid', labels: { top: `a = ${a} cm`, bottom: `b = ${b} cm`, h: `h = ${h} cm` } },
        answer: vnNum(area, 1),
        acceptedAnswers: accNum(area, 1),
        unit: 'cm²',
        hint: 'Muốn tính diện tích hình thang, đáy lớn đáy nhỏ ta mang cộng vào, thế rồi nhân với chiều cao, chia đôi lấy nửa thế nào cũng ra!',
        solutionSteps: [`$S = \\frac{(${a} + ${b}) \\times ${h}}{2} = \\mathbf{${vnNum(area, 1)}\\text{ cm}^2}$.`],
        quickTrick: 'Nhớ bài thơ hình thang: $\\frac{(a + b) \\times h}{2}$!',
      })
    } else if (mode === 1) {
      const r = 3 + (i % 12)
      const area = 3.14 * r * r
      push({
        topicId: 'g5-plane',
        topicTitle: PRIMARY_TOPICS[5][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 5 · Diện tích Hình tròn',
        title: `Diện tích hình tròn bán kính r = ${r} cm (lấy π = 3,14)`,
        prompt: `Tính **diện tích** hình tròn có bán kính $r = ${r}\\text{ cm}$ (lấy $\\pi = 3{,}14$, đơn vị $\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'circle_area', labels: { r: `r = ${r} cm`, note: 'S = r × r × 3,14' } },
        answer: vnNum(area, 2),
        acceptedAnswers: accNum(area, 2),
        unit: 'cm²',
        hint: '$S = r \\times r \\times 3{,}14$.',
        solutionSteps: [`$S = ${r} \\times ${r} \\times 3{,}14 = \\mathbf{${vnNum(area, 2)}\\text{ cm}^2}$.`],
        quickTrick: 'Phân biệt: Chu vi $C = r \\times 2 \\times 3{,}14$; Diện tích $S = r \\times r \\times 3{,}14$!',
      })
    } else {
      const base = 8 + (i % 16), h = 5 + (i % 10) * 2
      const area = (base * h) / 2
      push({
        topicId: 'g5-plane',
        topicTitle: PRIMARY_TOPICS[5][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 5 · Diện tích Tam giác',
        title: `Diện tích tam giác (đáy ${base} cm, chiều cao ${h} cm)`,
        prompt: `Tính **diện tích** tam giác có cạnh đáy $${base}\\text{ cm}$ và chiều cao tương ứng $${h}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'triangle_similarity', variant: 'right_altitude', labels: { a: `Đáy = ${base} cm`, h: `h = ${h} cm`, b: '', c: '' } },
        answer: vnNum(area, 1),
        acceptedAnswers: accNum(area, 1),
        unit: 'cm²',
        hint: '$S = \\text{đáy} \\times \\text{cao} : 2$.',
        solutionSteps: [`$S = (${base} \\times ${h}) : 2 = \\mathbf{${vnNum(area, 1)}\\text{ cm}^2}$.`],
        quickTrick: 'Không bao giờ quên chia 2 khi tính diện tích tam giác!',
      })
    }
  }
  // 70 Hình hộp chữ nhật & Hình lập phương (100% có SVG 3D!)
  for (let i = 0; i < 70; i++) {
    const a = 6 + (i % 10), b = 4 + (i % 8), c = 3 + (i % 7)
    const askVol = i % 2 === 0
    const ans = askVol ? a * b * c : 2 * (a + b) * c + 2 * a * b
    push({
      topicId: 'g5-solid',
      topicTitle: PRIMARY_TOPICS[5][3].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: i < 4,
      sourceTag: 'Chuẩn Toán 5 · Hình hộp chữ nhật 3D',
      title: `${askVol ? 'Thể tích' : 'Diện tích toàn phần'} hình hộp chữ nhật (${a} × ${b} × ${c} cm)`,
      prompt: `Cho hình hộp chữ nhật có chiều dài $a = ${a}\\text{ cm}$, chiều rộng $b = ${b}\\text{ cm}$ và chiều cao $c = ${c}\\text{ cm}$. Tính **${askVol ? 'thể tích' : 'diện tích toàn phần'}** của hình hộp (${askVol ? '$\\text{cm}^3$' : '$\\text{cm}^2$'}).`,
      diagram: { type: 'solid_3d_net', variant: 'cuboid', labels: { a: `Dài ${a} cm`, b: `Rộng ${b} cm`, c: `Cao ${c} cm` } },
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: askVol ? 'cm³' : 'cm²',
      hint: askVol ? '$V = a \\times b \\times c$.' : '$S_{xq} = (a+b)\\times 2 \\times c$; $S_{tp} = S_{xq} + 2 \\times a \\times b$.',
      solutionSteps: [
        askVol
          ? `$V = ${a} \\times ${b} \\times ${c} = \\mathbf{${ans}\\text{ cm}^3}$.`
          : `$S_{xq} = (${a}+${b})\\times 2\\times ${c} = ${2 * (a + b) * c}$; $S_{tp} = ${2 * (a + b) * c} + 2\\times ${a}\\times ${b} = \\mathbf{${ans}\\text{ cm}^2}$.`,
      ],
      quickTrick: 'Đọc kỹ hộp **có nắp** (cộng 2 đáy) hay **không nắp** (chỉ cộng 1 đáy)!',
    })
  }
  return list
}

const cache: Partial<Record<1 | 2 | 3 | 4 | 5, MasterProblem[]>> = {}

export function getPrimaryMasterBank(grade: 1 | 2 | 3 | 4 | 5): MasterProblem[] {
  if (!cache[grade]) {
    if (grade === 1) cache[grade] = buildGrade1()
    else if (grade === 2) cache[grade] = buildGrade2()
    else if (grade === 3) cache[grade] = buildGrade3()
    else if (grade === 4) cache[grade] = buildGrade4()
    else cache[grade] = buildGrade5()
  }
  return cache[grade]!
}
