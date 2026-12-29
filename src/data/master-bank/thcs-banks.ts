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

function gcd(a: number, b: number): number {
  let x = Math.abs(a), y = Math.abs(b)
  while (y) { const t = x % y; x = y; y = t }
  return x
}

export const THCS_TOPICS: Record<6 | 7 | 8, MasterTopicMeta[]> = {
  6: [
    { id: 'g6-num', grade: 6, title: 'Số tự nhiên, Lũy thừa & ƯCLN – BCNN', shortLabel: 'Lũy thừa & ƯCLN', badge: '140 bài', description: 'Thứ tự phép tính có lũy thừa, chia hết và bài toán thực tế chia nhóm ƯCLN/BCNN.' },
    { id: 'g6-int', grade: 6, title: 'Số nguyên âm & Quy tắc dấu ngoặc', shortLabel: 'Số nguyên', badge: '120 bài', description: 'Cộng trừ nhân chia số nguyên âm, bỏ ngoặc và tìm x.' },
    { id: 'g6-frac', grade: 6, title: 'Phân số, Số thập phân & Tỉ số phần trăm', shortLabel: 'Phân số & %', badge: '100 bài', description: 'Tìm giá trị phân số của một số và bài toán giảm giá thực tế.' },
    { id: 'g6-geom', grade: 6, title: 'Hình học trực quan (HCN, Bình hành, Thoi, Thang cân)', shortLabel: 'Hình học phẳng', badge: '140 bài · Có hình', description: 'Chu vi, diện tích tứ giác đặc biệt và bài toán lát gạch sân vườn kèm hình SVG.' },
  ],
  7: [
    { id: 'g7-rat', grade: 7, title: 'Số hữu tỉ, Lũy thừa & Tỉ lệ thức', shortLabel: 'Hữu tỉ & Tỉ lệ thức', badge: '140 bài', description: 'Tính chất dãy tỉ số bằng nhau và bài toán đại lượng tỉ lệ thuận – nghịch.' },
    { id: 'g7-poly', grade: 7, title: 'Biểu thức đại số & Đa thức một biến', shortLabel: 'Đa thức', badge: '120 bài', description: 'Tính giá trị đa thức, tìm nghiệm đa thức bậc nhất và cộng trừ đa thức.' },
    { id: 'g7-plane', grade: 7, title: 'Hình học phẳng: Góc song song & Tam giác', shortLabel: 'Góc & Tam giác', badge: '120 bài · Có hình', description: 'Tổng 3 góc tam giác, góc ngoài, tam giác cân/vuông kèm hình vẽ SVG.' },
    { id: 'g7-solid', grade: 7, title: 'Hình không gian: Hình hộp, Lập phương & Lăng trụ đứng', shortLabel: 'Lăng trụ 3D', badge: '120 bài · Có hình', description: 'Diện tích xung quanh & thể tích hình hộp chữ nhật, lăng trụ đứng tam giác kèm hình 3D.' },
  ],
  8: [
    { id: 'g8-ident', grade: 8, title: '7 Hằng đẳng thức, Nhân tử & Phân thức đại số', shortLabel: 'HĐT & Phân thức', badge: '130 bài', description: 'Tính nhanh giá trị biểu thức bằng 7 HĐT đáng nhớ và rút gọn phân thức.' },
    { id: 'g8-linear', grade: 8, title: 'Phương trình bậc nhất & Hàm số y = ax + b', shortLabel: 'PT & Hàm bậc nhất', badge: '120 bài', description: 'Giải PT bậc nhất, bài toán lập PT và hệ số góc đồ thị hàm số bậc nhất.' },
    { id: 'g8-thales', grade: 8, title: 'Định lý Thalès, Đường trung bình & Tam giác đồng dạng', shortLabel: 'Thalès & Đồng dạng', badge: '130 bài · Có hình', description: 'Tính độ dài đoạn thẳng song song, đo chiều cao gián tiếp kèm hình SVG.' },
    { id: 'g8-pyth-pyr', grade: 8, title: 'Định lý Pytago & Hình chóp đều (Tam giác / Tứ giác)', shortLabel: 'Pytago & Chóp đều', badge: '120 bài · Có hình', description: 'Tính cạnh tam giác vuông Pytago, diện tích xung quanh và thể tích hình chóp đều kèm hình 3D.' },
  ],
}

function buildGrade6(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g6-${seq}`, code: `L6-${String(seq).padStart(3, '0')}`, grade: 6, ...item })
    seq++
  }

  // 140 Số tự nhiên, Lũy thừa & ƯCLN/BCNN (70 + 70, 10x7 grid = 100% unique)
  const coprimePairs: Array<[number, number]> = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [3, 7], [5, 7]]
  for (let i = 0; i < 140; i++) {
    const t = Math.floor(i / 2) // 0..69
    const p = t % 10
    const q = Math.floor(t / 10) // 0..6
    if (i % 2 === 0) {
      const a = 2 + (q % 5)
      const exp = 2 + Math.floor(q / 3)
      const b = 2 + p
      const c = 3 + q * 4 + p
      const ans = a ** exp * b + c
      push({
        topicId: 'g6-num', topicTitle: THCS_TOPICS[6][0].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Lũy thừa', title: `Tính giá trị biểu thức $${a}^{${exp}} \\cdot ${b} + ${c}$`,
        prompt: `Tính giá trị biểu thức: $A = ${a}^{${exp}} \\cdot ${b} + ${c}$.`,
        answer: String(ans), acceptedAnswers: [String(ans)],
        hint: 'Thực hiện lũy thừa trước, rồi nhân, cuối cùng mới cộng!',
        solutionSteps: [
          `**Bước 1 (Tính lũy thừa):** $${a}^{${exp}} = ${a ** exp}$.`,
          `**Bước 2 (Nhân trước, cộng sau):** $A = ${a ** exp} \\cdot ${b} + ${c} = ${a ** exp * b} + ${c} = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Thứ tự vàng: Lũy thừa → Nhân chia → Cộng trừ!',
      })
    } else {
      const g = 6 + p * 2 // 6..24 (10 distinct GCDs)
      const [u, v] = coprimePairs[q] // 7 distinct coprime ratios
      const a = g * u
      const b = g * v
      const ans = gcd(a, b)
      push({
        topicId: 'g6-num', topicTitle: THCS_TOPICS[6][0].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · ƯCLN thực tế', title: `Chia đều ${a} bút và ${b} vở thành nhiều phần quà nhất`,
        prompt: `Cô giáo có $${a}$ cây bút và $${b}$ quyển vở muốn chia đều vào các phần quà sao cho số bút và số vở ở mỗi phần đều nhau. Hỏi có thể chia được **nhiều nhất bao nhiêu phần quà**?`,
        answer: String(ans), acceptedAnswers: [String(ans)], unit: 'phần quà',
        hint: 'Từ khóa "chia đều" + "nhiều nhất" → tìm $\\text{ƯCLN}(a, b)$!',
        solutionSteps: [
          `**Bước 1 (Lập luận):** Để chia đều cả $${a}$ bút và $${b}$ vở vào $x$ phần quà thì $x \\in \\text{ƯC}(${a}, ${b})$. Để $x$ lớn nhất thì $x = \\text{ƯCLN}(${a}, ${b})$.`,
          `**Bước 2 (Tính ƯCLN):** Ta có $${a} = ${g}\\cdot ${u}$ và $${b} = ${g}\\cdot ${v}$ với $(${u}, ${v}) = 1 \\implies \\text{ƯCLN}(${a}, ${b}) = \\mathbf{${ans}}$ phần quà.`,
        ],
        quickTrick: `Casio 580VNX bấm ALPHA × (GCD(${a}, ${b})) ra ngay đáp số trong 2 giây!`,
      })
    }
  }

  // 120 Số nguyên (12x10 grid = 100% unique)
  for (let i = 0; i < 120; i++) {
    const p = i % 12
    const q = Math.floor(i / 12) // 0..9
    const a = -12 - p * 3
    const b = 7 + q * 4
    const c = -4 - q * 2 - (p % 3)
    const ans = a + b - c
    push({
      topicId: 'g6-int', topicTitle: THCS_TOPICS[6][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 6 · Số nguyên âm', title: `Tính $(${a}) + ${b} - (${c})$`,
      prompt: `Tính giá trị biểu thức số nguyên: $B = (${a}) + ${b} - (${c})$.`,
      answer: String(ans), acceptedAnswers: [String(ans)],
      hint: 'Chú ý trừ số âm đổi thành cộng số dương: $-(-c) = +c$!',
      solutionSteps: [
        `**Bước 1 (Bỏ ngoặc đổi dấu):** $- (${c}) = + ${Math.abs(c)}$.`,
        `**Bước 2 (Cộng số nguyên):** $B = (${a}) + ${b} + ${Math.abs(c)} = \\mathbf{${ans}}$.`,
      ],
      quickTrick: 'Quy tắc đổi dấu: Hai dấu trừ đứng cạnh nhau biến thành dấu cộng!',
    })
  }

  // 100 Phân số & % (20 prices × 5 discounts = 100% unique)
  const offList = [10, 15, 20, 25, 30]
  const items6 = ['bộ sách tham khảo', 'chiếc ba lô đi học', 'bộ dụng cụ vẽ', 'đôi giày thể thao', 'áo khoác đồng phục']
  for (let i = 0; i < 100; i++) {
    const p = i % 20
    const q = Math.floor(i / 20) // 0..4
    const price = 140 + p * 20
    const off = offList[q]
    const pay = price * (1 - off / 100)
    const itemName = items6[q]
    push({
      topicId: 'g6-frac', topicTitle: THCS_TOPICS[6][2].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 6 · Giảm giá %', title: `Mua ${itemName} giá ${price}k được giảm ${off}%`,
      prompt: `Một ${itemName} có giá niêm yết $${price}$ nghìn đồng đang được giảm giá $${off}\\%$. Hỏi khách hàng chỉ cần trả bao nhiêu nghìn đồng?`,
      answer: vnNum(pay, 1), acceptedAnswers: accNum(pay, 1), unit: 'nghìn đồng',
      hint: `Số tiền trả $= ${price} \\cdot (100\\% - ${off}\\%)$.`,
      solutionSteps: [
        `**Bước 1 (Tỉ lệ phần trăm giá sau giảm):** $100\\% - ${off}\\% = ${100 - off}\\%$.`,
        `**Bước 2 (Số tiền phải trả):** $${price} \\times ${100 - off}\\% = \\mathbf{${vnNum(pay, 1)}}$ nghìn đồng.`,
      ],
      quickTrick: 'Giảm $x\\%$ nghĩa là còn lại $(100 - x)\\%$ giá ban đầu!',
    })
  }

  // 140 Hình học trực quan (47 + 47 + 46 = 140 unique, 100% SVG)
  for (let i = 0; i < 140; i++) {
    const m = i % 3
    const t = Math.floor(i / 3) // 0..46
    const p = t % 10
    const q = Math.floor(t / 10) // 0..4
    if (m === 0) {
      const a = 6 + p * 2
      const b = a + 4 + q * 3
      const h = 4 + q * 2 + (p % 2) * 2
      const area = ((a + b) * h) / 2
      push({
        topicId: 'g6-geom', topicTitle: THCS_TOPICS[6][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Hình thang cân', title: `Diện tích hình thang cân (${a} m, ${b} m, cao ${h} m)`,
        prompt: `Tính **diện tích** mảnh đất hình thang cân có đáy bé $${a}\\text{ m}$, đáy lớn $${b}\\text{ m}$ và chiều cao $${h}\\text{ m}$ ($\\text{m}^2$).`,
        diagram: { type: 'polygon_area', variant: 'trapezoid', labels: { top: `${a} m`, bottom: `${b} m`, h: `h = ${h} m` } },
        answer: vnNum(area, 1), acceptedAnswers: accNum(area, 1), unit: 'm²',
        hint: '$S = \\dfrac{(a+b)\\cdot h}{2}$.',
        solutionSteps: [`Diện tích hình thang cân: $S = \\dfrac{(${a} + ${b}) \\cdot ${h}}{2} = \\mathbf{${vnNum(area, 1)}\\text{ m}^2}$.`],
        quickTrick: 'Ghi đúng đơn vị diện tích là $\\text{m}^2$!',
      })
    } else if (m === 1) {
      const d1 = 8 + p * 2
      const d2 = 6 + q * 4
      const area = (d1 * d2) / 2
      push({
        topicId: 'g6-geom', topicTitle: THCS_TOPICS[6][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Hình thoi', title: `Diện tích họa tiết hình thoi (${d1} cm × ${d2} cm)`,
        prompt: `Một họa tiết hình thoi có độ dài hai đường chéo là $${d1}\\text{ cm}$ và $${d2}\\text{ cm}$. Tính **diện tích** hình thoi ($\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'rhombus', labels: { d1: `${d1} cm`, d2: `${d2} cm`, note: 'S = (d₁·d₂)/2' } },
        answer: String(area), acceptedAnswers: [String(area)], unit: 'cm²',
        hint: '$S = \\dfrac{d_1\\cdot d_2}{2}$.',
        solutionSteps: [`Diện tích hình thoi: $S = \\dfrac{${d1} \\cdot ${d2}}{2} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Tích hai đường chéo luôn phải chia cho 2!',
      })
    } else {
      const w = 4 + q * 2
      const l = w + 2 + p
      const tiles = l * w * 4
      push({
        topicId: 'g6-geom', topicTitle: THCS_TOPICS[6][3].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Lát gạch sân vườn', title: `Đếm số viên gạch 50×50 cm lát sân ${l}m × ${w}m`,
        prompt: `Một sân hình chữ nhật dài $${l}\\text{ m}$, rộng $${w}\\text{ m}$ được lát kín bằng các viên gạch hình vuông cạnh $50\\text{ cm}$. Hỏi cần bao nhiêu viên gạch?`,
        diagram: { type: 'polygon_area', variant: 'rectangle', labels: { length: `${l} m`, width: `${w} m`, note: 'Gạch 50×50 cm' } },
        answer: String(tiles), acceptedAnswers: [String(tiles)], unit: 'viên',
        hint: 'Đổi $50\\text{ cm} = 0{,}5\\text{ m}$ → diện tích 1 viên gạch là $0{,}25\\text{ m}^2$.',
        solutionSteps: [
          `**Bước 1 (Diện tích mặt sân):** $S_{\\text{sân}} = ${l} \\cdot ${w} = ${l * w}\\text{ m}^2$.`,
          `**Bước 2 (Đổi đơn vị & chia diện tích 1 viên gạch):** $S_{\\text{gạch}} = 0{,}5 \\cdot 0{,}5 = 0{,}25\\text{ m}^2 \\implies \\text{Số gạch} = ${l * w} : 0{,}25 = \\mathbf{${tiles}}$ viên.`,
        ],
        quickTrick: 'Gạch $50\\times 50\\text{ cm}$ luôn cần đúng **4 viên cho mỗi $1\\text{ m}^2$**!',
      })
    }
  }
  return list
}

function buildGrade7(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g7-${seq}`, code: `L7-${String(seq).padStart(3, '0')}`, grade: 7, ...item })
    seq++
  }

  // 140 Tỉ lệ thức & Dãy tỉ số bằng nhau (14 ratios × 10 scales = 140 unique)
  const ratioPairs: Array<[number, number]> = [
    [2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [3, 7], [4, 7],
    [5, 6], [5, 7], [5, 8], [2, 7], [3, 8], [4, 9], [5, 9],
  ]
  for (let i = 0; i < 140; i++) {
    const p = i % 14
    const q = Math.floor(i / 14) // 0..9
    const [a, b] = ratioPairs[p]
    const k = 2 + q * 2 + (p % 2)
    const sum = (a + b) * k
    const x = a * k
    push({
      topicId: 'g7-rat', topicTitle: THCS_TOPICS[7][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 7 · Dãy tỉ số bằng nhau', title: `Tìm x biết x/${a} = y/${b} và x + y = ${sum}`,
      prompt: `Tìm giá trị của $x$ biết $\\dfrac{x}{${a}} = \\dfrac{y}{${b}}$ và $x + y = ${sum}$.`,
      answer: String(x), acceptedAnswers: [String(x)],
      hint: `Áp dụng tính chất dãy tỉ số bằng nhau: $\\dfrac{x}{${a}} = \\dfrac{y}{${b}} = \\dfrac{x+y}{${a}+${b}}$.`,
      solutionSteps: [
        `**Bước 1 (Tính hệ số tỉ lệ chung):** $\\dfrac{x}{${a}} = \\dfrac{y}{${b}} = \\dfrac{x + y}{${a} + ${b}} = \\dfrac{${sum}}{${a + b}} = ${k}$.`,
        `**Bước 2 (Tìm $x$):** $\\dfrac{x}{${a}} = ${k} \\implies x = ${a} \\cdot ${k} = \\mathbf{${x}}$.`,
      ],
      quickTrick: 'Luôn tìm hệ số tỉ lệ $k = \\dfrac{\\text{tổng}}{\\text{tổng mẫu}}$ trước!',
    })
  }

  // 120 Đa thức một biến (8x15 grid = 120 unique)
  for (let i = 0; i < 120; i++) {
    const p = i % 8
    const q = Math.floor(i / 8) // 0..14
    const a = 2 + p
    const x0 = -7 + q // -7..7 (15 distinct roots!)
    const b = -a * x0
    const expr = b === 0 ? `${a}x` : b > 0 ? `${a}x + ${b}` : `${a}x - ${Math.abs(b)}`
    push({
      topicId: 'g7-poly', topicTitle: THCS_TOPICS[7][1].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 7 · Nghiệm đa thức', title: `Tìm nghiệm của đa thức $P(x) = ${expr}$`,
      prompt: `Tìm nghiệm $x$ của đa thức một biến $P(x) = ${expr}$.`,
      answer: String(x0), acceptedAnswers: [String(x0)],
      hint: 'Đặt $P(x) = 0$ rồi chuyển vế tìm $x$.',
      solutionSteps: [
        `**Bước 1 (Đặt đa thức bằng 0):** $${expr} = 0 \\iff ${a}x = ${-b}$.`,
        `**Bước 2 (Chia hai vế cho $${a}$):** $x = \\dfrac{${-b}}{${a}} = \\mathbf{${x0}}$.`,
      ],
      quickTrick: 'Nghiệm của đa thức là giá trị của biến làm cho $P(x) = 0$!',
    })
  }

  // 120 Hình học phẳng: 60 Tam giác cân + 60 Tổng 3 góc tam giác (100% unique, 100% SVG)
  for (let i = 0; i < 120; i++) {
    const t = Math.floor(i / 2) // 0..59
    if (i % 2 === 0) {
      const top = 20 + t * 2 // 20..138 even degrees (all 60 distinct!)
      const baseAngle = (180 - top) / 2
      push({
        topicId: 'g7-plane', topicTitle: THCS_TOPICS[7][2].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 7 · Tam giác cân', title: `Tính góc ở đáy tam giác cân có góc ở đỉnh bằng ${top}°`,
        prompt: `Cho tam giác $ABC$ cân tại $A$ có góc ở đỉnh $\\widehat{A} = ${top}^\\circ$. Tính số đo góc ở đáy **$\\widehat{B}$** (độ).`,
        diagram: { type: 'triangle_similarity', variant: 'thales', labels: { AD: 'AB = AC', DB: '', DE: `Â = ${top}°`, BC: 'Góc B = Góc C = ?' } },
        answer: String(baseAngle), acceptedAnswers: [String(baseAngle)], unit: '°',
        hint: 'Tổng 3 góc trong tam giác bằng $180^\\circ$ và 2 góc ở đáy bằng nhau.',
        solutionSteps: [
          `**Bước 1 (Tính tổng hai góc ở đáy):** $\\widehat{B} + \\widehat{C} = 180^\\circ - ${top}^\\circ = ${180 - top}^\\circ$.`,
          `**Bước 2 (Chia đôi vì $\\triangle ABC$ cân tại $A$):** $\\widehat{B} = \\dfrac{${180 - top}^\\circ}{2} = \\mathbf{${baseAngle}^\\circ}$.`,
        ],
        quickTrick: 'Góc ở đáy tam giác cân luôn bằng $\\dfrac{180^\\circ - \\widehat{A}}{2}$!',
      })
    } else {
      const p = t % 10
      const q = Math.floor(t / 10) // 0..5
      const angA = 32 + p * 5
      const angB = 36 + q * 9
      const angC = 180 - angA - angB
      push({
        topicId: 'g7-plane', topicTitle: THCS_TOPICS[7][2].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 7 · Tổng 3 góc tam giác', title: `Tính góc C của tam giác ABC biết A = ${angA}°, B = ${angB}°`,
        prompt: `Cho tam giác $ABC$ có $\\widehat{A} = ${angA}^\\circ$ và $\\widehat{B} = ${angB}^\\circ$. Tính số đo góc **$\\widehat{C}$** (độ).`,
        diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { a: `Góc B = ${angB}°`, b: `Góc A = ${angA}°`, c: 'Góc C = ?' } },
        answer: String(angC), acceptedAnswers: [String(angC)], unit: '°',
        hint: 'Tổng ba góc trong một tam giác luôn bằng $180^\\circ$.',
        solutionSteps: [
          `Áp dụng định lí tổng ba góc trong $\\triangle ABC$: $\\widehat{C} = 180^\\circ - (${angA}^\\circ + ${angB}^\\circ) = 180^\\circ - ${angA + angB}^\\circ = \\mathbf{${angC}^\\circ}$.`,
        ],
        quickTrick: 'Lấy $180^\\circ$ trừ đi tổng hai góc đã biết!',
      })
    }
  }

  // 120 Lăng trụ đứng tam giác & Hình hộp chữ nhật (60 + 60, 10x6 grid = 100% unique)
  for (let i = 0; i < 120; i++) {
    const t = Math.floor(i / 2) // 0..59
    const p = t % 10
    const q = Math.floor(t / 10) // 0..5
    if (i % 2 === 0) {
      const a = 4 + p * 2
      const b = 3 + q * 2
      const h = 7 + p + q
      const vol = (a * b * h) / 2
      push({
        topicId: 'g7-solid', topicTitle: THCS_TOPICS[7][3].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 7 · Lăng trụ đứng tam giác', title: `Thể tích lăng trụ đứng đáy tam giác vuông (${a}, ${b} cm; h = ${h} cm)`,
        prompt: `Một lăng trụ đứng tam giác có đáy là tam giác vuông hai cạnh góc vuông $${a}\\text{ cm}$ và $${b}\\text{ cm}$, chiều cao lăng trụ $h = ${h}\\text{ cm}$. Tính **thể tích** lăng trụ ($\\text{cm}^3$).`,
        diagram: { type: 'solid_3d_net', variant: 'prism_triangle', labels: { h: `h = ${h} cm`, base: `Đáy vuông ${a}×${b} cm` } },
        answer: String(vol), acceptedAnswers: [String(vol)], unit: 'cm³',
        hint: '$V = S_{\\text{đáy}} \\cdot h$ với $S_{\\text{đáy}} = \\dfrac{1}{2}ab$.',
        solutionSteps: [
          `**Bước 1 (Diện tích đáy tam giác vuông):** $S_{\\text{đáy}} = \\dfrac{${a} \\cdot ${b}}{2} = ${(a * b) / 2}\\text{ cm}^2$.`,
          `**Bước 2 (Thể tích lăng trụ đứng):** $V = S_{\\text{đáy}} \\cdot h = ${(a * b) / 2} \\cdot ${h} = \\mathbf{${vol}\\text{ cm}^3}$.`,
        ],
        quickTrick: 'Thể tích mọi lăng trụ đứng đều bằng $S_{\\text{đáy}} \\times h$!',
      })
    } else {
      const a = 6 + p * 2
      const b = 4 + q * 2
      const h = 5 + q + (p % 3) * 2
      const sxq = 2 * (a + b) * h
      push({
        topicId: 'g7-solid', topicTitle: THCS_TOPICS[7][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 7 · Hình hộp chữ nhật', title: `Diện tích xung quanh hình hộp (${a} × ${b} × ${h} cm)`,
        prompt: `Tính **diện tích xung quanh** hình hộp chữ nhật có kích thước đáy $${a}\\text{ cm} \\times ${b}\\text{ cm}$ và chiều cao $${h}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'solid_3d_net', variant: 'cuboid', labels: { a: `${a} cm`, b: `${b} cm`, c: `${h} cm` } },
        answer: String(sxq), acceptedAnswers: [String(sxq)], unit: 'cm²',
        hint: '$S_{xq} = 2(a + b)h$.',
        solutionSteps: [
          `**Bước 1 (Chu vi mặt đáy):** $C_{\\text{đáy}} = 2(${a} + ${b}) = ${2 * (a + b)}\\text{ cm}$.`,
          `**Bước 2 (Diện tích xung quanh):** $S_{xq} = ${2 * (a + b)} \\cdot ${h} = \\mathbf{${sxq}\\text{ cm}^2}$.`,
        ],
        quickTrick: '$S_{xq} = C_{\\text{đáy}} \\times h$!',
      })
    }
  }
  return list
}

function buildGrade8(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g8-${seq}`, code: `L8-${String(seq).padStart(3, '0')}`, grade: 8, ...item })
    seq++
  }

  // 130 HĐT đáng nhớ (65 + 65, 13x5 grid = 100% unique)
  for (let i = 0; i < 130; i++) {
    const t = Math.floor(i / 2) // 0..64
    const p = t % 13
    const q = Math.floor(t / 13) // 0..4
    if (i % 2 === 0) {
      const base = 20 + p * 5
      const d = 1 + q
      const a = base + d
      const b = base - d
      const ans = a * a - b * b
      push({
        topicId: 'g8-ident', topicTitle: THCS_TOPICS[8][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 8 · HĐT Hiệu hai bình phương', title: `Tính nhanh $${a}^2 - ${b}^2$ bằng HĐT`,
        prompt: `Áp dụng hằng đẳng thức hiệu hai bình phương, tính nhanh giá trị của: $A = ${a}^2 - ${b}^2$.`,
        answer: String(ans), acceptedAnswers: [String(ans)],
        hint: `Tách $A = (${a} - ${b})(${a} + ${b})$.`,
        solutionSteps: [
          `**Bước 1 (Áp dụng $a^2 - b^2 = (a - b)(a + b)$):** $A = (${a} - ${b})(${a} + ${b})$.`,
          `**Bước 2 (Tính nhẩm số tròn chục):** $A = ${2 * d} \\cdot ${2 * base} = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Gặp $a^2 - b^2$ luôn tách thành $(a-b)(a+b)$ để xuất hiện thừa số tròn chục!',
      })
    } else {
      const k = 1 + q * 2 // 1, 3, 5, 7, 9
      const target = 10 + p * 5 // 10..70
      const x = target - k
      const ans = target * target
      push({
        topicId: 'g8-ident', topicTitle: THCS_TOPICS[8][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 8 · Bình phương một tổng', title: `Tính giá trị $x^2 + ${2 * k}x + ${k * k}$ tại $x = ${x}$`,
        prompt: `Tính nhanh giá trị biểu thức $B = x^2 + ${2 * k}x + ${k * k}$ tại $x = ${x}$.`,
        answer: String(ans), acceptedAnswers: [String(ans)],
        hint: `Đưa về hằng đẳng thức $B = (x + ${k})^2$ trước khi thay $x = ${x}$!`,
        solutionSteps: [
          `**Bước 1 (Thu gọn hằng đẳng thức):** $B = x^2 + 2\\cdot x\\cdot ${k} + ${k}^2 = (x + ${k})^2$.`,
          `**Bước 2 (Thay $x = ${x}$):** $B = (${x} + ${k})^2 = ${target}^2 = \\mathbf{${ans}}$.`,
        ],
        quickTrick: 'Luôn gom về $(x + k)^2$ trước rồi mới thay số!',
      })
    }
  }

  // 120 Hàm số bậc nhất & PT bậc nhất (10x12 grid = 100% unique)
  for (let i = 0; i < 120; i++) {
    const p = i % 10
    const q = Math.floor(i / 10) // 0..11
    const a = (2 + (p % 5)) * (p >= 5 ? -1 : 1) // 2..6 and -2..-6 (10 distinct slopes!)
    const x0 = -5 + q // -5..6 (12 distinct x0!)
    const b = 3 + p + (q % 3)
    const y0 = a * x0 + b
    const aStr = a === -1 ? '-' : String(a)
    push({
      topicId: 'g8-linear', topicTitle: THCS_TOPICS[8][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 8 · Hàm số bậc nhất', title: `Tìm hoành độ điểm thuộc $y = ${aStr}x + ${b}$ có tung độ ${y0}`,
      prompt: `Cho đường thẳng $(d): y = ${aStr}x + ${b}$. Tìm hoành độ $x$ của điểm $M \\in (d)$ biết tung độ của $M$ bằng $${y0}$.`,
      answer: String(x0), acceptedAnswers: [String(x0)],
      hint: `Thay $y = ${y0}$ vào phương trình đường thẳng rồi giải tìm $x$.`,
      solutionSteps: [
        `**Bước 1 (Thay $y = ${y0}$ vào phương trình):** $${aStr}x + ${b} = ${y0} \\iff ${aStr}x = ${y0 - b}$.`,
        `**Bước 2 (Chia hai vế cho $${a}$):** $x = \\dfrac{${y0 - b}}{${a}} = \\mathbf{${x0}}$.`,
      ],
      quickTrick: 'Điểm thuộc đồ thị: biết $x$ thay vào tìm $y$; biết $y$ thay vào giải phương trình tìm $x$!',
    })
  }

  // 130 Định lý Thalès & Tam giác đồng dạng (13x10 grid = 100% unique)
  for (let i = 0; i < 130; i++) {
    const p = i % 13
    const q = Math.floor(i / 13) // 0..9
    const ad = 2 + p // 2..14 (13 distinct)
    const db = 3 + Math.floor(q / 2) * 2 + (q % 2) // 10 distinct: 3,4,5,6,7,8,9,10,11,12
    const scale = 2 + (q % 3)
    const de = ad * scale
    const bc = (ad + db) * scale
    push({
      topicId: 'g8-thales', topicTitle: THCS_TOPICS[8][2].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
      isRealExam: i < 4,
      sourceTag: 'Chuẩn Toán 8 · Hệ quả định lý Thalès',
      title: `Áp dụng Thalès ($DE \\parallel BC$): AD = ${ad}, DB = ${db}, DE = ${de} — tính BC`,
      prompt: `Cho $\\triangle ABC$ có $D \\in AB, E \\in AC$ và $DE \\parallel BC$. Biết $AD = ${ad}\\text{ cm}$, $DB = ${db}\\text{ cm}$ và $DE = ${de}\\text{ cm}$. Tính độ dài cạnh **$BC$** (cm).`,
      diagram: { type: 'triangle_similarity', variant: 'thales', labels: { AD: `AD=${ad}`, DB: `DB=${db}`, DE: `DE=${de}`, BC: 'BC = ?' } },
      answer: String(bc), acceptedAnswers: [String(bc)], unit: 'cm',
      hint: `Hệ quả Thalès dùng $\\dfrac{AD}{AB} = \\dfrac{DE}{BC}$ với $AB = AD + DB = ${ad + db}$.`,
      solutionSteps: [
        `**Bước 1 (Tính toàn bộ cạnh bên $AB$):** $AB = AD + DB = ${ad} + ${db} = ${ad + db}\\text{ cm}$.`,
        `**Bước 2 (Áp dụng hệ quả Thalès cho $DE \\parallel BC$):** $\\dfrac{DE}{BC} = \\dfrac{AD}{AB} \\implies BC = \\dfrac{${de} \\cdot ${ad + db}}{${ad}} = \\mathbf{${bc}\\text{ cm}}$.`,
      ],
      quickTrick: 'BẪY SỐ 1 TOÁN 8: Viết nhầm $\\dfrac{DE}{BC} = \\dfrac{AD}{DB}$ — ĐÚNG PHẢI LÀ $\\dfrac{AD}{AB}$!',
    })
  }

  // 120 Pytago & Hình chóp tứ giác đều (60 + 60, 10x6 grid = 100% unique)
  const pythTriples: Array<[number, number, number]> = [
    [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29],
    [9, 40, 41], [12, 35, 37], [11, 60, 61], [16, 63, 65], [33, 56, 65],
  ]
  for (let i = 0; i < 120; i++) {
    const t = Math.floor(i / 2) // 0..59
    const p = t % 10
    const q = Math.floor(t / 10) // 0..5
    if (i % 2 === 0) {
      const mult = 1 + q
      const [b, c, a] = pythTriples[p].map((v) => v * mult)
      push({
        topicId: 'g8-pyth-pyr', topicTitle: THCS_TOPICS[8][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 8 · Định lý Pytago', title: `Định lý Pytago: AB = ${c} cm, AC = ${b} cm — tính cạnh huyền BC`,
        prompt: `Cho $\\triangle ABC$ vuông tại $A$ có hai cạnh góc vuông $AB = ${c}\\text{ cm}$ và $AC = ${b}\\text{ cm}$. Tính độ dài cạnh huyền **$BC$** (cm).`,
        diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { b: `AC=${b}`, c: `AB=${c}`, a: 'BC = ?' } },
        answer: String(a), acceptedAnswers: [String(a)], unit: 'cm',
        hint: '$BC = \\sqrt{AB^2 + AC^2}$.',
        solutionSteps: [
          `Áp dụng định lí Pytago trong $\\triangle ABC$ vuông tại $A$: $BC = \\sqrt{${c}^2 + ${b}^2} = \\sqrt{${a * a}} = \\mathbf{${a}\\text{ cm}}$.`,
        ],
        quickTrick: 'Thuộc bộ 3 Pytago hay gặp: $(3,4,5),\\ (5,12,13),\\ (8,15,17),\\ (7,24,25)$!',
      })
    } else {
      const a = 4 + p * 2 // 4..22 (10 distinct)
      const h = 3 * (2 + q) // 6..21 step 3 (6 distinct)
      const vol = (a * a * h) / 3
      push({
        topicId: 'g8-pyth-pyr', topicTitle: THCS_TOPICS[8][3].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Toán 8 · Hình chóp tứ giác đều',
        title: `Thể tích hình chóp tứ giác đều (cạnh đáy ${a} cm, chiều cao ${h} cm)`,
        prompt: `Tính **thể tích** hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $a = ${a}\\text{ cm}$ và chiều cao $SO = ${h}\\text{ cm}$ ($\\text{cm}^3$).`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_square', labels: { a: `a = ${a} cm`, h: `SO = ${h} cm`, note: 'V = (1/3) · a² · h' } },
        answer: String(vol), acceptedAnswers: [String(vol)], unit: 'cm³',
        hint: 'Thể tích hình chóp $= \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h$.',
        solutionSteps: [
          `**Bước 1 (Diện tích đáy hình vuông):** $S_{\\text{đáy}} = ${a}^2 = ${a * a}\\text{ cm}^2$.`,
          `**Bước 2 (Thể tích hình chóp):** $V = \\dfrac{1}{3} \\cdot ${a * a} \\cdot ${h} = \\mathbf{${vol}\\text{ cm}^3}$.`,
        ],
        quickTrick: 'Bẫy hay gặp: Quên nhân $\\dfrac{1}{3}$ trong công thức thể tích hình chóp!',
      })
    }
  }
  return list
}

const cache: Partial<Record<6 | 7 | 8, MasterProblem[]>> = {}

export function getThcsMasterBank(grade: 6 | 7 | 8): MasterProblem[] {
  if (!cache[grade]) {
    if (grade === 6) cache[grade] = buildGrade6()
    else if (grade === 7) cache[grade] = buildGrade7()
    else cache[grade] = buildGrade8()
  }
  return cache[grade]!
}
