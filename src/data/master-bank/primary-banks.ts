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
    { id: 'g1-geom', grade: 1, title: 'Hình học trực quan (Hình vuông, HCN, Tam giác)', shortLabel: 'Hình học', badge: '80 bài · Có hình', description: 'Nhận biết và tính tổng độ dài các cạnh kèm hình minh họa trực quan.' },
  ],
  2: [
    { id: 'g2-addsub', grade: 2, title: 'Phép cộng, trừ có nhớ phạm vi 100 & 1000', shortLabel: 'Cộng trừ có nhớ', badge: '100 bài', description: 'Đặt tính rồi tính chính xác không nhầm số nhớ.' },
    { id: 'g2-muldiv', grade: 2, title: 'Bảng nhân, bảng chia 2 & 5 và Toán lời văn', shortLabel: 'Nhân chia 2 & 5', badge: '100 bài', description: 'Vận dụng bảng nhân chia 2, 5 và toán nhiều hơn – ít hơn.' },
    { id: 'g2-geom', grade: 2, title: 'Chu vi hình tam giác, hình tứ giác & Độ dài', shortLabel: 'Chu vi & Hình', badge: '100 bài · Có hình', description: 'Tính chu vi tam giác, tứ giác kèm hình vẽ kích thước rõ ràng.' },
  ],
  3: [
    { id: 'g3-calc', grade: 3, title: 'Nhân, chia & Tính giá trị biểu thức có ngoặc', shortLabel: 'Biểu thức', badge: '100 bài', description: 'Thứ tự thực hiện phép tính: trong ngoặc trước, nhân chia trước.' },
    { id: 'g3-unit', grade: 3, title: 'Bài toán Rút về đơn vị & Gấp lên một số lần', shortLabel: 'Rút về đơn vị', badge: '100 bài', description: 'Giải bài toán thực tế bằng hai bước tính.' },
    { id: 'g3-geom', grade: 3, title: 'Chu vi, Diện tích HCN – Hình vuông & Hình tròn', shortLabel: 'Diện tích HCN', badge: '100 bài · Có hình', description: 'Tính chu vi, diện tích hình chữ nhật, hình vuông và đường kính hình tròn kèm SVG.' },
  ],
  4: [
    { id: 'g4-sumdiff', grade: 4, title: 'Tìm hai số biết Tổng và Hiệu & Trung bình cộng', shortLabel: 'Tổng–Hiệu & TBC', badge: '100 bài', description: 'Công thức Số lớn = (Tổng + Hiệu) : 2, Số bé = (Tổng − Hiệu) : 2.' },
    { id: 'g4-frac', grade: 4, title: 'Phân số (Rút gọn, Phép tính & Tìm phân số của một số)', shortLabel: 'Phân số', badge: '100 bài', description: 'Thành thạo 4 phép tính phân số và bài toán phân số thực tế.' },
    { id: 'g4-geom', grade: 4, title: 'Hình học phẳng: Hình bình hành & Hình thoi', shortLabel: 'Hình bình hành & Thoi', badge: '100 bài · Có hình', description: 'Diện tích hình bình hành S = a×h và hình thoi S = (d₁×d₂):2 kèm hình vẽ SVG.' },
  ],
  5: [
    { id: 'g5-decimal', grade: 5, title: 'Số thập phân & Tỉ số phần trăm thực tế', shortLabel: 'Thập phân & %', badge: '80 bài', description: 'Cộng trừ nhân chia số thập phân và 3 dạng tỉ số phần trăm ôn vào 6.' },
    { id: 'g5-motion', grade: 5, title: 'Chuyển động đều (v, s, t · Ngược chiều & Cùng chiều)', shortLabel: 'Chuyển động đều', badge: '70 bài', description: 'Tính quãng đường, vận tốc, thời gian gặp nhau hoặc đuổi kịp của hai xe.' },
    { id: 'g5-plane', grade: 5, title: 'Hình học phẳng: Tam giác, Hình thang & Hình tròn', shortLabel: 'Hình thang & Tròn', badge: '80 bài · Có hình', description: 'Diện tích tam giác, hình thang (a+b)×h:2 và chu vi/diện tích hình tròn kèm SVG.' },
    { id: 'g5-solid', grade: 5, title: 'Hình học không gian: Hình hộp chữ nhật & Hình lập phương', shortLabel: 'Hình hộp & Lập phương', badge: '70 bài · Có hình 3D', description: 'Diện tích xung quanh, toàn phần và thể tích hình hộp chữ nhật, lập phương kèm hình 3D.' },
  ],
}

function buildGrade1(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g1-${seq}`, code: `L1-${String(seq).padStart(3, '0')}`, grade: 1, ...item })
    seq++
  }

  // 120 add/sub (bijective grid: 60 add + 60 sub, 0 duplicates)
  for (let i = 0; i < 120; i++) {
    const isAdd = i % 2 === 0
    const t = Math.floor(i / 2) // 0..59
    const p = t % 10
    const q = Math.floor(t / 10) // 0..5
    const a = isAdd ? 11 + q * 10 + p : 35 + q * 10 + p
    const b = isAdd ? 2 + (5 - q) * 4 + (9 - p) % 4 : 3 + q * 3 + (p % 6)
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
      solutionSteps: [`Thực hiện phép tính theo từng hàng: $${a} ${isAdd ? '+' : '-'} ${b} = \\mathbf{${ans}}$.`],
      quickTrick: 'Tách hàng đơn vị và hàng chục riêng để nhẩm chính xác!',
    })
  }

  // 100 word problems (50 add + 50 sub across 5 themes × 10 numbers = 100 unique)
  const addThemes = [
    { item: 'bông hoa', actor: 'Lan', giver: 'mẹ tặng thêm' },
    { item: 'viên bi', actor: 'Nam', giver: 'anh cho thêm' },
    { item: 'quyển truyện', actor: 'Tủ sách lớp 1A', giver: 'cô giáo xếp thêm' },
    { item: 'bút màu', actor: 'Hộp bút của Mai', giver: 'bố mua thêm' },
    { item: 'quả cam', actor: 'Rổ của bà', giver: 'dì hái thêm' },
  ]
  const subThemes = [
    { item: 'con chim', place: 'Trên cành cây', action: 'bay đi' },
    { item: 'quả bóng bay', place: 'Chùm bóng của Bình', action: 'tặng cho bạn' },
    { item: 'chiếc bánh quy', place: 'Đĩa bánh trên bàn', action: 'cả nhà đã ăn hết' },
    { item: 'tờ giấy màu', place: 'Tập giấy của Hà', action: 'dùng để gấp thuyền hết' },
    { item: 'quả táo', place: 'Trong giỏ của mẹ', action: 'biếu bà' },
  ]
  for (let i = 0; i < 100; i++) {
    const isAdd = i % 2 === 0
    const t = Math.floor(i / 2) // 0..49
    const thIdx = Math.floor(t / 10) // 0..4
    const p = t % 10 // 0..9
    if (isAdd) {
      const th = addThemes[thIdx]
      const a = 12 + thIdx * 8 + p * 3
      const b = 4 + p + thIdx
      const ans = a + b
      push({
        topicId: 'g1-word',
        topicTitle: PRIMARY_TOPICS[1][1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 1 · Lời văn',
        title: `Bài toán thêm vào (${a} + ${b} ${th.item})`,
        prompt: `${th.actor} có $${a}$ ${th.item}, ${th.giver} $${b}$ ${th.item} nữa. Hỏi có tất cả bao nhiêu ${th.item}?`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        unit: th.item,
        hint: 'Có từ "thêm / tất cả" → làm phép cộng.',
        solutionSteps: [`Số ${th.item} có tất cả là: $${a} + ${b} = \\mathbf{${ans}}$ (${th.item}).`],
        quickTrick: 'Gạch chân từ khóa: "thêm / tất cả" → Cộng (+).',
      })
    } else {
      const th = subThemes[thIdx]
      const a = 28 + thIdx * 9 + p * 3
      const b = 5 + p + thIdx
      const ans = a - b
      push({
        topicId: 'g1-word',
        topicTitle: PRIMARY_TOPICS[1][1].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 1 · Lời văn',
        title: `Bài toán bớt đi (${a} − ${b} ${th.item})`,
        prompt: `${th.place} có $${a}$ ${th.item}, sau đó ${th.action} $${b}$ ${th.item}. Hỏi còn lại bao nhiêu ${th.item}?`,
        answer: String(ans),
        acceptedAnswers: [String(ans)],
        unit: th.item,
        hint: 'Có từ "bay đi / hết / còn lại" → làm phép trừ.',
        solutionSteps: [`Số ${th.item} còn lại là: $${a} - ${b} = \\mathbf{${ans}}$ (${th.item}).`],
        quickTrick: 'Gạch chân từ khóa: "bớt / cho đi / còn lại" → Trừ (−).',
      })
    }
  }

  // 80 geometry with SVG (40 mode 0 + 40 mode 1, 8x5 grid = 100% unique)
  for (let i = 0; i < 80; i++) {
    const mode = i % 2
    const t = Math.floor(i / 2) // 0..39
    const p = t % 8
    const q = Math.floor(t / 8) // 0..4
    const wid = 2 + q * 3 + (p % 2)
    const len = wid + 3 + p * 2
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

  // 100 add/sub with carry up to 1000 (50 add + 50 sub, 10x5 grid = 100% unique)
  for (let i = 0; i < 100; i++) {
    const isAdd = i % 2 === 0
    const t = Math.floor(i / 2) // 0..49
    const p = t % 10
    const q = Math.floor(t / 10) // 0..4
    const a = isAdd ? 136 + q * 95 + p * 14 : 420 + q * 110 + p * 13
    const b = 47 + q * 38 + p * 9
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
      solutionSteps: [`Đặt tính thẳng cột từ phải sang trái: $${a} ${isAdd ? '+' : '-'} ${b} = \\mathbf{${ans}}$.`],
      quickTrick: 'Đừng quên cộng hoặc trả "nhớ 1" sang hàng bên trái!',
    })
  }

  // 100 mul/div 2 & 5 + word problems (50 mul + 50 div across 6 items × 9 multipliers = 100% unique!)
  const mulItems = [
    { container: 'khay', obj: 'chiếc bánh' },
    { container: 'túi', obj: 'quả cam' },
    { container: 'lọ', obj: 'bông hoa' },
    { container: 'hộp', obj: 'cây bút chì' },
    { container: 'bàn', obj: 'bạn học sinh' },
    { container: 'giỏ', obj: 'quả trứng' },
  ]
  for (let i = 0; i < 100; i++) {
    const isMul = i % 2 === 0
    const t = Math.floor(i / 2) // 0..49
    const base = t < 25 ? 2 : 5
    const sub = t % 25 // 0..24
    const mult = 2 + (sub % 9) // 2..10
    const item = mulItems[Math.floor(sub / 9) + (base === 5 ? 3 : 0)]
    const ans = isMul ? base * mult : mult
    push({
      topicId: 'g2-muldiv',
      topicTitle: PRIMARY_TOPICS[2][1].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 2 · Bảng nhân chia 2 & 5',
      title: isMul
        ? `Mỗi ${item.container} có ${base} ${item.obj} — ${mult} ${item.container} có bao nhiêu?`
        : `Chia đều ${base * mult} ${item.obj} vào mỗi ${item.container} ${base} cái`,
      prompt: isMul
        ? `Mỗi ${item.container} có $${base}$ ${item.obj}. Hỏi $${mult}$ ${item.container} như thế có tất cả bao nhiêu ${item.obj}?`
        : `Có $${base * mult}$ ${item.obj} xếp đều vào các ${item.container}, mỗi ${item.container} có $${base}$ ${item.obj}. Hỏi xếp được bao nhiêu ${item.container}?`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: isMul ? item.obj : item.container,
      hint: isMul ? `Lấy $${base} \\times ${mult}$.` : `Lấy $${base * mult} : ${base}$.`,
      solutionSteps: [
        isMul
          ? `Số ${item.obj} có tất cả là: $${base} \\times ${mult} = \\mathbf{${ans}}$ (${item.obj}).`
          : `Số ${item.container} xếp được là: $${base * mult} : ${base} = \\mathbf{${ans}}$ (${item.container}).`,
      ],
      quickTrick: 'Thuộc chắc bảng nhân 2 và bảng nhân 5 để suy ra bảng chia cực nhanh!',
    })
  }

  // 100 geometry perimeter with SVG (50 triangles + 50 quads, 10x5 grid = 100% unique)
  for (let i = 0; i < 100; i++) {
    const mode = i % 2
    const t = Math.floor(i / 2) // 0..49
    const p = t % 10
    const q = Math.floor(t / 10) // 0..4
    if (mode === 0) {
      const a = 6 + p * 2
      const b = 7 + q * 3
      const c = Math.max(Math.abs(a - b) + 3, 5 + p + q * 2)
      const perim = a + b + c
      push({
        topicId: 'g2-geom',
        topicTitle: PRIMARY_TOPICS[2][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 2 · Chu vi tam giác',
        title: `Tính chu vi tam giác ABC (${a} cm, ${b} cm, ${c} cm)`,
        prompt: `Tính **chu vi** hình tam giác $ABC$ có độ dài ba cạnh lần lượt là $AB = ${c}\\text{ cm}$, $AC = ${b}\\text{ cm}$ và $BC = ${a}\\text{ cm}$ (cm).`,
        diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { a: `${a} cm`, b: `${b} cm`, c: `${c} cm` } },
        answer: String(perim),
        acceptedAnswers: [String(perim)],
        unit: 'cm',
        hint: 'Chu vi tam giác bằng tổng độ dài 3 cạnh.',
        solutionSteps: [`Chu vi hình tam giác $ABC$ là: $${c} + ${b} + ${a} = \\mathbf{${perim}\\text{ cm}}$.`],
        quickTrick: 'Chu vi hình nào cũng là tổng độ dài tất cả các cạnh bao quanh hình đó!',
      })
    } else {
      const top = 5 + p * 2
      const side = 6 + q * 3
      const bot = top + 4 + q * 2
      const perim = top + bot + 2 * side
      push({
        topicId: 'g2-geom',
        topicTitle: PRIMARY_TOPICS[2][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 2 · Chu vi tứ giác',
        title: `Tính chu vi hình tứ giác (${top}, ${bot}, ${side}, ${side} cm)`,
        prompt: `Tính **chu vi** hình tứ giác có độ dài 4 cạnh lần lượt là $${top}\\text{ cm},\\ ${bot}\\text{ cm},\\ ${side}\\text{ cm}$ và $${side}\\text{ cm}$ (cm).`,
        diagram: { type: 'polygon_area', variant: 'trapezoid', labels: { top: `${top} cm`, bottom: `${bot} cm`, h: `Cạnh bên ${side} cm` } },
        answer: String(perim),
        acceptedAnswers: [String(perim)],
        unit: 'cm',
        hint: 'Cộng đủ cả 4 cạnh lại với nhau.',
        solutionSteps: [`Chu vi hình tứ giác là: $${top} + ${bot} + ${side} + ${side} = \\mathbf{${perim}\\text{ cm}}$.`],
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

  // 100 expressions (50 with parentheses + 50 without, 10x5 grid = 100% unique)
  for (let i = 0; i < 100; i++) {
    const hasParen = i % 2 === 0
    const t = Math.floor(i / 2) // 0..49
    const p = t % 10
    const q = Math.floor(t / 10) // 0..4
    const a = 12 + p * 4 + q
    const b = 3 + q * 2
    const c = 2 + (p % 7) + (q >= 3 ? 1 : 0)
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
      solutionSteps: hasParen
        ? [
            `**Bước 1 (Tính trong ngoặc trước):** $${a} + ${b} = ${a + b}$.`,
            `**Bước 2 (Thực hiện phép nhân):** $${a + b} \\times ${c} = \\mathbf{${ans}}$.`,
          ]
        : [
            `**Bước 1 (Nhân trước):** $${b} \\times ${c} = ${b * c}$.`,
            `**Bước 2 (Cộng sau):** $${a} + ${b * c} = \\mathbf{${ans}}$.`,
          ],
      quickTrick: 'Quy tắc vàng: Trong ngoặc trước → Nhân chia trước → Cộng trừ sau!',
    })
  }

  // 100 rút về đơn vị (10x10 grid = 100% unique)
  const unitObjects = ['chiếc bút', 'quyển vở', 'quả cam', 'cái bánh', 'viên kẹo']
  for (let i = 0; i < 100; i++) {
    const p = i % 10
    const q = Math.floor(i / 10) // 0..9
    const obj = unitObjects[q % 5]
    const perUnit = 5 + p * 2 + Math.floor(q / 5)
    const n1 = 3 + (q % 5)
    const n2 = n1 + 2 + (p % 4)
    const ans = perUnit * n2
    push({
      topicId: 'g3-unit',
      topicTitle: PRIMARY_TOPICS[3][1].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 3 · Rút về đơn vị',
      title: `Bài toán rút về đơn vị (${n1} hộp có ${perUnit * n1} ${obj} → ${n2} hộp?)`,
      prompt: `Có $${perUnit * n1}$ ${obj} xếp đều vào $${n1}$ hộp. Hỏi $${n2}$ hộp như thế có tất cả bao nhiêu ${obj}?`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: obj,
      hint: `Bước 1: Tìm số ${obj} trong 1 hộp ($${perUnit * n1} : ${n1}$). Bước 2: Nhân với $${n2}$.`,
      solutionSteps: [
        `**Bước 1 (Rút về đơn vị — 1 hộp):** $${perUnit * n1} : ${n1} = ${perUnit}$ (${obj}).`,
        `**Bước 2 (Tìm ${n2} hộp):** $${perUnit} \\times ${n2} = \\mathbf{${ans}}$ (${obj}).`,
      ],
      quickTrick: 'Bước 1 luôn chia tìm "1 phần", Bước 2 nhân số phần đề hỏi!',
    })
  }

  // 100 geometry area/perimeter with SVG (34 rect + 33 square + 33 circle = 100% unique)
  for (let i = 0; i < 100; i++) {
    const mode = i % 3
    const t = Math.floor(i / 3) // 0..33
    if (mode === 0) {
      const p = t % 7
      const q = Math.floor(t / 7) // 0..4
      const w = 4 + q * 3
      const l = w + 3 + p * 2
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
        solutionSteps: [`Diện tích hình chữ nhật là: $S = ${l} \\times ${w} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Phân biệt rõ: Chu vi = $(a+b)\\times 2$ (cm); Diện tích = $a\\times b$ ($\\text{cm}^2$)!',
      })
    } else if (mode === 1) {
      const a = 4 + t // 4..36 (all 33 unique!)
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
        solutionSteps: [
          `**Bước 1 (Tìm cạnh hình vuông):** $a = ${4 * a} : 4 = ${a}\\text{ cm}$.`,
          `**Bước 2 (Tính diện tích):** $S = ${a} \\times ${a} = \\mathbf{${area}\\text{ cm}^2}$.`,
        ],
        quickTrick: 'Luôn chia 4 để tìm 1 cạnh hình vuông trước khi tính diện tích!',
      })
    } else {
      const r = 3 + t // 3..35 (all 33 unique!)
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
        solutionSteps: [`Độ dài đường kính hình tròn là: $d = ${r} \\times 2 = \\mathbf{${d}\\text{ cm}}$.`],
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

  // 100 Tổng-Hiệu & TBC (50 sum-diff + 50 average, 10x5 grid = 100% unique)
  for (let i = 0; i < 100; i++) {
    const t = Math.floor(i / 2) // 0..49
    const p = t % 10
    const q = Math.floor(t / 10) // 0..4
    if (i % 2 === 0) {
      const small = 14 + q * 9 + p * 2
      const diff = 6 + q * 4 + p * 2
      const big = small + diff
      const sum = big + small
      const askBig = p % 2 === 0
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
            ? `Áp dụng công thức tìm số lớn: $(${sum} + ${diff}) : 2 = ${sum + diff} : 2 = \\mathbf{${big}}$.`
            : `Áp dụng công thức tìm số bé: $(${sum} - ${diff}) : 2 = ${sum - diff} : 2 = \\mathbf{${small}}$.`,
        ],
        quickTrick: 'Thử lại ngay bằng cách cộng 2 số xem có đúng bằng Tổng không!',
      })
    } else {
      const avg = 18 + q * 15 + p
      const d1 = 3 + q + (p % 3)
      const d2 = 2 + (p % 4)
      const a = avg - d1
      const b = avg + d2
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
        solutionSteps: [
          `**Bước 1 (Tính tổng 3 số):** $${a} + ${b} + ${c} = ${3 * avg}$.`,
          `**Bước 2 (Chia cho số các số hạng):** $${3 * avg} : 3 = \\mathbf{${avg}}$.`,
        ],
        quickTrick: 'Tổng các số = Trung bình cộng × Số các số hạng!',
      })
    }
  }

  // 100 Phân số (10 denominators × 10 multipliers = 100% unique)
  const denList = [3, 4, 5, 6, 7, 8, 9, 10, 12, 15]
  const fracGoods = [
    { name: 'gạo', unit: 'kg' },
    { name: 'vải lụa', unit: 'm' },
    { name: 'dầu ăn', unit: 'lít' },
    { name: 'đường trắng', unit: 'kg' },
    { name: 'sữa tươi', unit: 'hộp' },
  ]
  for (let i = 0; i < 100; i++) {
    const p = i % 10
    const q = Math.floor(i / 10) // 0..9
    const den = denList[p]
    const num = 1 + (q % (den - 1))
    const mult = 4 + q * 2 + (p % 2)
    const total = den * mult
    const ans = mult * num
    const good = fracGoods[q % 5]
    push({
      topicId: 'g4-frac',
      topicTitle: PRIMARY_TOPICS[4][1].title,
      difficulty: 'THONG_HIEU',
      format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 4 · Tìm phân số của một số',
      title: `Tìm $\\frac{${num}}{${den}}$ của $${total}$ ${good.unit} ${good.name}`,
      prompt: `Một cửa hàng có $${total}$ ${good.unit} ${good.name}, đã bán được $\\dfrac{${num}}{${den}}$ số ${good.name} đó. Hỏi cửa hàng đã bán bao nhiêu ${good.unit} ${good.name}?`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: good.unit,
      hint: `Lấy $${total} : ${den} \\times ${num}$.`,
      solutionSteps: [
        `**Bước 1 (Tìm 1 phần):** $${total} : ${den} = ${mult}$ (${good.unit}).`,
        `**Bước 2 (Nhân số phần đã bán):** $${mult} \\times ${num} = \\mathbf{${ans}}$ (${good.unit}).`,
      ],
      quickTrick: 'Chia cho mẫu số trước để ra số nhỏ, rồi mới nhân với tử số!',
    })
  }

  // 100 Hình bình hành & Hình thoi (50 + 50, 10x5 grid = 100% unique)
  for (let i = 0; i < 100; i++) {
    const t = Math.floor(i / 2) // 0..49
    const p = t % 10
    const q = Math.floor(t / 10) // 0..4
    if (i % 2 === 0) {
      const a = 8 + p * 3
      const h = 5 + q * 4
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
        solutionSteps: [`Diện tích hình bình hành là: $S = ${a} \\times ${h} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Kiểm tra đáy và chiều cao đã cùng đơn vị đo chưa trước khi nhân!',
      })
    } else {
      const d1 = 8 + p * 2
      const d2 = 6 + q * 4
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
        solutionSteps: [`Diện tích hình thoi là: $S = (${d1} \\times ${d2}) : 2 = \\mathbf{${area}\\text{ cm}^2}$.`],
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

  // 80 Số thập phân & Tỉ số % (40 xuôi + 40 ngược, 8x5 grid = 100% unique)
  const g5Activities = ['môn Bơi lội', 'đội Cờ vua', 'lớp Vẽ mỹ thuật', 'đội Bóng rổ', 'nhóm Tin học trẻ']
  const pctForward = [10, 15, 20, 25, 30, 35, 40, 60]
  const pctReverse = [10, 20, 25, 40, 50, 60, 75, 80]
  for (let i = 0; i < 80; i++) {
    const t = Math.floor(i / 2) // 0..39
    const p = t % 8
    const q = Math.floor(t / 8) // 0..4
    if (i % 2 === 0) {
      const pct = pctForward[p]
      const base = 100 + q * 100 + p * 20
      const val = (base * pct) / 100
      const act = g5Activities[q]
      push({
        topicId: 'g5-decimal',
        topicTitle: PRIMARY_TOPICS[5][0].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Toán 5 · Ôn vào 6 TP.HCM',
        title: `Tìm ${pct}% của ${base} học sinh đăng ký ${act}`,
        prompt: `Khối 5 của một trường Tiểu học có $${base}$ học sinh, trong đó có $${pct}\\%$ số học sinh đăng ký học ${act}. Hỏi có bao nhiêu học sinh đăng ký học ${act}?`,
        answer: vnNum(val, 1),
        acceptedAnswers: accNum(val, 1),
        unit: 'học sinh',
        hint: `Tìm $1\\%$ trước ($${base} : 100$), sau đó nhân với $${pct}$.`,
        solutionSteps: [
          `**Bước 1 (Tìm giá trị $1\\%$ số học sinh):** $${base} : 100 = ${vnNum(base / 100, 2)}$ (học sinh).`,
          `**Bước 2 (Tìm $${pct}\\%$ số học sinh):** $${vnNum(base / 100, 2)} \\times ${pct} = \\mathbf{${vnNum(val, 1)}}$ (học sinh).`,
        ],
        quickTrick: 'Mẹo nhẩm: $25\\% = $ chia $4$; $20\\% = $ chia $5$; $50\\% = $ chia $2$!',
      })
    } else {
      const pct = pctReverse[p]
      const total = 60 + q * 60 + p * 20
      const part = (total * pct) / 100
      push({
        topicId: 'g5-decimal',
        topicTitle: PRIMARY_TOPICS[5][0].title,
        difficulty: 'VAN_DUNG',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 5 · Tìm 100% biết giá trị %',
        title: `Tìm cả quãng đường biết ${pct}% dài ${vnNum(part, 1)} km`,
        prompt: `Một người đi xe đạp được $${vnNum(part, 1)}\\text{ km}$, quãng đường đó chiếm $${pct}\\%$ toàn bộ lộ trình. Tính **độ dài toàn bộ lộ trình** (km).`,
        answer: vnNum(total, 1),
        acceptedAnswers: accNum(total, 1),
        unit: 'km',
        hint: `Tìm $1\\%$ quãng đường ($${vnNum(part, 1)} : ${pct}$), rồi nhân với $100$.`,
        solutionSteps: [
          `**Bước 1 (Tìm $1\\%$ lộ trình):** $${vnNum(part, 1)} : ${pct} = ${vnNum(total / 100, 2)}\\text{ km}$.`,
          `**Bước 2 (Tính cả lộ trình $100\\%$):** $${vnNum(total / 100, 2)} \\times 100 = \\mathbf{${vnNum(total, 1)}\\text{ km}}$.`,
        ],
        quickTrick: 'Bài toán ngược (tìm tổng ban đầu): Lấy số đã cho chia số phần trăm rồi nhân 100!',
      })
    }
  }

  // 70 Chuyển động đều (10x7 grid = 100% unique)
  for (let i = 0; i < 70; i++) {
    const p = i % 10
    const q = Math.floor(i / 10) // 0..6
    const v1 = 32 + p * 3
    const v2 = 40 + q * 4
    const t = 1.5 + ((p + q) % 4) * 0.5
    const s = (v1 + v2) * t
    push({
      topicId: 'g5-motion',
      topicTitle: PRIMARY_TOPICS[5][1].title,
      difficulty: 'VAN_DUNG',
      format: 'SHORT_ANSWER',
      isRealExam: i < 3,
      sourceTag: 'Chuẩn Toán 5 · Chuyển động ngược chiều',
      title: `Hai ô tô ngược chiều (${v1} km/h và ${v2} km/h) trên quãng đường ${vnNum(s, 1)} km`,
      prompt: `Hai ô tô xuất phát cùng một lúc đi ngược chiều nhau từ hai bến cách nhau $${vnNum(s, 1)}\\text{ km}$ với vận tốc lần lượt là $${v1}\\text{ km/h}$ và $${v2}\\text{ km/h}$. Hỏi sau **bao nhiêu giờ** hai xe gặp nhau?`,
      answer: vnNum(t, 1),
      acceptedAnswers: accNum(t, 1),
      unit: 'giờ',
      hint: 'Tính tổng vận tốc $v_1 + v_2$, rồi lấy quãng đường chia cho tổng vận tốc.',
      solutionSteps: [
        `**Bước 1 (Tổng vận tốc mỗi giờ hai xe gần nhau):** $${v1} + ${v2} = ${v1 + v2}\\text{ km/h}$.`,
        `**Bước 2 (Thời gian để hai xe gặp nhau):** $${vnNum(s, 1)} : ${v1 + v2} = \\mathbf{${vnNum(t, 1)}}$ (giờ).`,
      ],
      quickTrick: 'Đi ngược chiều gặp nhau → Cộng hai vận tốc; Đi cùng chiều đuổi kịp → Trừ hai vận tốc!',
    })
  }

  // 80 Hình thang, Tam giác & Hình tròn (27 + 27 + 26 = 80 unique)
  for (let i = 0; i < 80; i++) {
    const mode = i % 3
    const t = Math.floor(i / 3) // 0..26
    if (mode === 0) {
      const p = t % 9
      const q = Math.floor(t / 9) // 0..2
      const a = 5 + p * 2
      const b = a + 4 + q * 3
      const h = 4 + q * 4 + (p % 2) * 2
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
        hint: 'Tổng độ dài hai đáy nhân chiều cao rồi chia cho 2.',
        solutionSteps: [`Diện tích hình thang là: $S = \\dfrac{(${a} + ${b}) \\times ${h}}{2} = \\mathbf{${vnNum(area, 1)}\\text{ cm}^2}$.`],
        quickTrick: 'Đáy lớn đáy nhỏ cộng vào, nhân với chiều cao, chia đôi lấy nửa!',
      })
    } else if (mode === 1) {
      const r = 2 + t // 2..28 (all 27 unique!)
      const area = 3.14 * r * r
      push({
        topicId: 'g5-plane',
        topicTitle: PRIMARY_TOPICS[5][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 5 · Diện tích Hình tròn',
        title: `Diện tích hình tròn bán kính r = ${r} cm (lấy π = 3,14)`,
        prompt: `Tính **diện tích** hình tròn có bán kính $r = ${r}\\text{ cm}$ (lấy số $3{,}14$, đơn vị $\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'circle_area', labels: { r: `r = ${r} cm`, note: 'S = r × r × 3,14' } },
        answer: vnNum(area, 2),
        acceptedAnswers: accNum(area, 2),
        unit: 'cm²',
        hint: '$S = r \\times r \\times 3{,}14$.',
        solutionSteps: [`Diện tích hình tròn là: $S = ${r} \\times ${r} \\times 3{,}14 = \\mathbf{${vnNum(area, 2)}\\text{ cm}^2}$.`],
        quickTrick: 'Phân biệt rõ: Chu vi $C = r \\times 2 \\times 3{,}14$; Diện tích $S = r \\times r \\times 3{,}14$!',
      })
    } else {
      const p = t % 9
      const q = Math.floor(t / 9) // 0..2
      const base = 6 + p * 3
      const h = 4 + q * 4 + (p % 2) * 2
      const area = (base * h) / 2
      push({
        topicId: 'g5-plane',
        topicTitle: PRIMARY_TOPICS[5][2].title,
        difficulty: 'THONG_HIEU',
        format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 5 · Diện tích Tam giác',
        title: `Diện tích tam giác (đáy ${base} cm, chiều cao ${h} cm)`,
        prompt: `Tính **diện tích** hình tam giác có độ dài đáy $${base}\\text{ cm}$ và chiều cao tương ứng $${h}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'triangle_similarity', variant: 'right_altitude', labels: { a: `Đáy = ${base} cm`, h: `h = ${h} cm`, b: '', c: '' } },
        answer: vnNum(area, 1),
        acceptedAnswers: accNum(area, 1),
        unit: 'cm²',
        hint: '$S = \\text{đáy} \\times \\text{cao} : 2$.',
        solutionSteps: [`Diện tích hình tam giác là: $S = (${base} \\times ${h}) : 2 = \\mathbf{${vnNum(area, 1)}\\text{ cm}^2}$.`],
        quickTrick: 'Không bao giờ quên chia 2 khi tính diện tích tam giác!',
      })
    }
  }

  // 70 Hình hộp chữ nhật & Hình lập phương (35 vol + 35 Stp, 7x5 grid = 100% unique)
  for (let i = 0; i < 70; i++) {
    const askVol = i % 2 === 0
    const t = Math.floor(i / 2) // 0..34
    const p = t % 7
    const q = Math.floor(t / 7) // 0..4
    const a = 7 + p * 2
    const b = 4 + q * 2
    const c = 3 + q + (p % 3)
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
      solutionSteps: askVol
        ? [`Thể tích hình hộp chữ nhật là: $V = ${a} \\times ${b} \\times ${c} = \\mathbf{${ans}\\text{ cm}^3}$.`]
        : [
            `**Bước 1 (Diện tích xung quanh 4 mặt bên):** $S_{xq} = (${a} + ${b}) \\times 2 \\times ${c} = ${2 * (a + b) * c}\\text{ cm}^2$.`,
            `**Bước 2 (Cộng diện tích 2 mặt đáy):** $S_{tp} = ${2 * (a + b) * c} + 2 \\times ${a} \\times ${b} = \\mathbf{${ans}\\text{ cm}^2}$.`,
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
