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
    { id: 'g6-geom', grade: 6, title: 'Hình học trực quan (HCN, Bình hành, Thoi, Thang cân)', shortLabel: '📐 Hình học phẳng', badge: '140 bài · 100% có hình', description: 'Chu vi, diện tích tứ giác đặc biệt và bài toán lát gạch sân vườn kèm hình SVG.' },
  ],
  7: [
    { id: 'g7-rat', grade: 7, title: 'Số hữu tỉ, Lũy thừa & Tỉ lệ thức', shortLabel: 'Hữu tỉ & Tỉ lệ thức', badge: '140 bài', description: 'Tính chất dãy tỉ số bằng nhau và bài toán đại lượng tỉ lệ thuận – nghịch.' },
    { id: 'g7-poly', grade: 7, title: 'Biểu thức đại số & Đa thức một biến', shortLabel: 'Đa thức', badge: '120 bài', description: 'Tính giá trị đa thức, tìm nghiệm đa thức bậc nhất và cộng trừ đa thức.' },
    { id: 'g7-plane', grade: 7, title: 'Hình học phẳng: Góc song song & Tam giác', shortLabel: '📐 Góc & Tam giác', badge: '120 bài · 100% có hình', description: 'Tổng 3 góc tam giác, góc ngoài, tam giác cân/vuông kèm hình vẽ SVG.' },
    { id: 'g7-solid', grade: 7, title: 'Hình không gian: Hình hộp, Lập phương & Lăng trụ đứng', shortLabel: '🧊 Lăng trụ 3D', badge: '120 bài · 100% có hình', description: 'Diện tích xung quanh & thể tích hình hộp chữ nhật, lăng trụ đứng tam giác kèm hình 3D.' },
  ],
  8: [
    { id: 'g8-ident', grade: 8, title: '7 Hằng đẳng thức, Nhân tử & Phân thức đại số', shortLabel: 'HĐT & Phân thức', badge: '130 bài', description: 'Tính nhanh giá trị biểu thức bằng 7 HĐT đáng nhớ và rút gọn phân thức.' },
    { id: 'g8-linear', grade: 8, title: 'Phương trình bậc nhất & Hàm số y = ax + b', shortLabel: 'PT & Hàm bậc nhất', badge: '120 bài', description: 'Giải PT bậc nhất, bài toán lập PT và hệ số góc đồ thị hàm số bậc nhất.' },
    { id: 'g8-thales', grade: 8, title: 'Định lý Thalès, Đường trung bình & Tam giác đồng dạng', shortLabel: '📐 Thalès & Đồng dạng', badge: '130 bài · 100% có hình', description: 'Tính độ dài đoạn thẳng song song, đo chiều cao gián tiếp bằng bóng nắng kèm hình SVG.' },
    { id: 'g8-pyth-pyr', grade: 8, title: 'Định lý Pytago & Hình chóp đều (Tam giác / Tứ giác)', shortLabel: '🧊 Pytago & Chóp đều', badge: '120 bài · 100% có hình', description: 'Tính cạnh tam giác vuông Pytago, diện tích xung quanh và thể tích hình chóp đều kèm hình 3D.' },
  ],
}

function buildGrade6(): MasterProblem[] {
  const list: MasterProblem[] = []
  let seq = 1
  const push = (item: Omit<MasterProblem, 'id' | 'code' | 'grade'>) => {
    list.push({ id: `mb-g6-${seq}`, code: `L6-${String(seq).padStart(3, '0')}`, grade: 6, ...item })
    seq++
  }
  // 140 Số tự nhiên, Lũy thừa & ƯCLN/BCNN
  for (let i = 0; i < 140; i++) {
    if (i % 2 === 0) {
      const a = 2 + (i % 5), p = 2 + (i % 3), b = 3 + (i % 7), c = 4 + (i % 9)
      const ans = a ** p * b + c
      push({
        topicId: 'g6-num', topicTitle: THCS_TOPICS[6][0].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Lũy thừa', title: `Tính giá trị biểu thức $${a}^{${p}} \\cdot ${b} + ${c}$`,
        prompt: `Tính giá trị biểu thức: $A = ${a}^{${p}} \\cdot ${b} + ${c}$.`,
        answer: String(ans), acceptedAnswers: [String(ans)],
        hint: 'Thực hiện lũy thừa trước, rồi nhân, cuối cùng mới cộng!',
        solutionSteps: [`$A = ${a ** p} \\cdot ${b} + ${c} = ${a ** p * b} + ${c} = \\mathbf{${ans}}$.`],
        quickTrick: 'Thứ tự vàng: Lũy thừa → Nhân chia → Cộng trừ!',
      })
    } else {
      const g = 6 + (i % 9) * 2
      const a = g * (2 + (i % 4))
      const b = g * (3 + ((i + 1) % 4))
      const ans = gcd(a, b)
      push({
        topicId: 'g6-num', topicTitle: THCS_TOPICS[6][0].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · ƯCLN thực tế', title: `Chia đều ${a} bút và ${b} vở thành nhiều phần quà nhất`,
        prompt: `Cô giáo có $${a}$ cây bút và $${b}$ quyển vở muốn chia đều vào các phần quà sao cho số bút và số vở ở mỗi phần đều nhau. Hỏi có thể chia được **nhiều nhất bao nhiêu phần quà**?`,
        answer: String(ans), acceptedAnswers: [String(ans)], unit: 'phần quà',
        hint: 'Từ khóa "chia đều" + "nhiều nhất" → tìm $\\text{ƯCLN}(a, b)$!',
        solutionSteps: [`Số phần quà nhiều nhất là $\\text{ƯCLN}(${a}, ${b}) = \\mathbf{${ans}}$ phần quà.`],
        quickTrick: 'Casio 580VNX bấm `ALPHA ×` (`GCD(${a}, ${b})`) ra ngay đáp số trong 2 giây!',
      })
    }
  }
  // 120 Số nguyên
  for (let i = 0; i < 120; i++) {
    const a = -15 - (i % 40), b = 8 + ((i * 3) % 35), c = -5 - (i % 20)
    const ans = a + b - c
    push({
      topicId: 'g6-int', topicTitle: THCS_TOPICS[6][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 6 · Số nguyên âm', title: `Tính $(${a}) + ${b} - (${c})$`,
      prompt: `Tính giá trị biểu thức số nguyên: $B = (${a}) + ${b} - (${c})$.`,
      answer: String(ans), acceptedAnswers: [String(ans)],
      hint: 'Chú ý trừ số âm đổi thành cộng số dương: $-(-c) = +c$!',
      solutionSteps: [`$B = ${a} + ${b} + ${Math.abs(c)} = \\mathbf{${ans}}$.`],
      quickTrick: 'Quy tắc đổi dấu: Hai dấu trừ đứng cạnh nhau biến thành dấu cộng!',
    })
  }
  // 100 Phân số & %
  for (let i = 0; i < 100; i++) {
    const price = 200 + (i % 15) * 40
    const off = [10, 15, 20, 25, 30][i % 5]
    const pay = price * (1 - off / 100)
    push({
      topicId: 'g6-frac', topicTitle: THCS_TOPICS[6][2].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 6 · Giảm giá %', title: `Mua sách giá ${price}k được giảm ${off}%`,
      prompt: `Một bộ sách giá niêm yết $${price}$ nghìn đồng đang được giảm giá $${off}\\%$. Hỏi khách hàng chỉ cần trả bao nhiêu nghìn đồng?`,
      answer: vnNum(pay, 1), acceptedAnswers: accNum(pay, 1), unit: 'nghìn đồng',
      hint: `Số tiền trả $= ${price} \\times (100\\% - ${off}\\%)$.`,
      solutionSteps: [`Số tiền phải trả: $${price} \\times ${100 - off}\\% = \\mathbf{${vnNum(pay, 1)}}$ nghìn đồng.`],
      quickTrick: 'Giảm $x\\%$ nghĩa là còn lại $(100 - x)\\%$ giá ban đầu!',
    })
  }
  // 140 Hình học trực quan (100% có SVG!)
  for (let i = 0; i < 140; i++) {
    const m = i % 3
    if (m === 0) {
      const a = 8 + (i % 16), b = a + 4 + (i % 10), h = 4 + (i % 8) * 2
      const area = ((a + b) * h) / 2
      push({
        topicId: 'g6-geom', topicTitle: THCS_TOPICS[6][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Hình thang cân', title: `Diện tích hình thang cân (${a} m, ${b} m, cao ${h} m)`,
        prompt: `Tính **diện tích** mảnh đất hình thang cân có đáy bé $${a}\\text{ m}$, đáy lớn $${b}\\text{ m}$ và chiều cao $${h}\\text{ m}$ ($\\text{m}^2$).`,
        diagram: { type: 'polygon_area', variant: 'trapezoid', labels: { top: `${a} m`, bottom: `${b} m`, h: `h = ${h} m` } },
        answer: vnNum(area, 1), acceptedAnswers: accNum(area, 1), unit: 'm²',
        hint: '$S = \\frac{(a+b)\\cdot h}{2}$.',
        solutionSteps: [`$S = \\frac{(${a}+${b})\\cdot ${h}}{2} = \\mathbf{${vnNum(area, 1)}\\text{ m}^2}$.`],
        quickTrick: 'Ghi đúng đơn vị diện tích là $\\text{m}^2$!',
      })
    } else if (m === 1) {
      const d1 = 10 + (i % 12) * 2, d2 = 6 + ((i * 2) % 10) * 2
      const area = (d1 * d2) / 2
      push({
        topicId: 'g6-geom', topicTitle: THCS_TOPICS[6][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Hình thoi', title: `Diện tích bông hoa hình thoi (${d1} cm × ${d2} cm)`,
        prompt: `Một họa tiết hình thoi có độ dài hai đường chéo là $${d1}\\text{ cm}$ và $${d2}\\text{ cm}$. Tính **diện tích** hình thoi ($\\text{cm}^2$).`,
        diagram: { type: 'polygon_area', variant: 'rhombus', labels: { d1: `${d1} cm`, d2: `${d2} cm`, note: 'S = (d₁·d₂)/2' } },
        answer: String(area), acceptedAnswers: [String(area)], unit: 'cm²',
        hint: '$S = \\frac{d_1\\cdot d_2}{2}$.',
        solutionSteps: [`$S = \\frac{${d1}\\cdot ${d2}}{2} = \\mathbf{${area}\\text{ cm}^2}$.`],
        quickTrick: 'Không quên chia cho 2!',
      })
    } else {
      const l = 10 + (i % 14), w = 6 + (i % 10)
      const tiles = (l * w * 10000) / (50 * 50)
      push({
        topicId: 'g6-geom', topicTitle: THCS_TOPICS[6][3].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 6 · Lát gạch sân vườn', title: `Đếm số viên gạch 50×50 cm lát sân ${l}m × ${w}m`,
        prompt: `Một sân hình chữ nhật dài $${l}\\text{ m}$, rộng $${w}\\text{ m}$ được lát kín bằng các viên gạch hình vuông cạnh $50\\text{ cm}$. Hỏi cần bao nhiêu viên gạch?`,
        diagram: { type: 'polygon_area', variant: 'rectangle', labels: { length: `${l} m`, width: `${w} m`, note: 'Gạch 50×50 cm' } },
        answer: String(tiles), acceptedAnswers: [String(tiles)], unit: 'viên',
        hint: 'Đổi $50\\text{ cm} = 0{,}5\\text{ m}$ → diện tích 1 viên gạch là $0{,}25\\text{ m}^2$ (cứ $1\\text{ m}^2$ cần 4 viên!).',
        solutionSteps: [`Diện tích sân: $${l}\\cdot ${w} = ${l * w}\\text{ m}^2$. Số viên gạch: $${l * w} \\times 4 = \\mathbf{${tiles}}$ viên.`],
        quickTrick: 'Gạch $50\\times 50\\text{ cm}$ luôn tốn đúng **4 viên cho mỗi $1\\text{ m}^2$**!',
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
  // 140 Tỉ lệ thức & Dãy tỉ số bằng nhau
  for (let i = 0; i < 140; i++) {
    const a = 2 + (i % 5), b = 3 + ((i + 1) % 5), k = 3 + (i % 12)
    const sum = (a + b) * k
    const x = a * k
    push({
      topicId: 'g7-rat', topicTitle: THCS_TOPICS[7][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 7 · Dãy tỉ số bằng nhau', title: `Tìm x biết x/${a} = y/${b} và x + y = ${sum}`,
      prompt: `Tìm giá trị của $x$ biết $\\frac{x}{${a}} = \\frac{y}{${b}}$ và $x + y = ${sum}$.`,
      answer: String(x), acceptedAnswers: [String(x)],
      hint: `Áp dụng tính chất dãy tỉ số bằng nhau: $\\frac{x}{${a}} = \\frac{y}{${b}} = \\frac{x+y}{${a}+${b}} = \\frac{${sum}}{${a + b}} = ${k}$.`,
      solutionSteps: [`$k = \\frac{${sum}}{${a + b}} = ${k} \\Rightarrow x = ${a} \\cdot ${k} = \\mathbf{${x}}$.`],
      quickTrick: 'Luôn tìm hệ số tỉ lệ $k = \\frac{\\text{tổng}}{\\text{tổng mẫu}}$ trước!',
    })
  }
  // 120 Đa thức một biến
  for (let i = 0; i < 120; i++) {
    const a = 2 + (i % 6), x0 = -3 + (i % 7), b = -a * x0
    push({
      topicId: 'g7-poly', topicTitle: THCS_TOPICS[7][1].title, difficulty: 'NHAN_BIET', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 7 · Nghiệm đa thức', title: `Tìm nghiệm của đa thức $P(x) = ${a}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}$`,
      prompt: `Tìm nghiệm $x$ của đa thức một biến $P(x) = ${a}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}$.`,
      answer: String(x0), acceptedAnswers: [String(x0)],
      hint: 'Cho $P(x) = 0$ rồi chuyển vế tìm $x$.',
      solutionSteps: [`$${a}x ${b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`} = 0 \\Leftrightarrow x = \\mathbf{${x0}}$.`],
      quickTrick: 'Nghiệm của đa thức là giá trị làm cho $P(x) = 0$!',
    })
  }
  // 120 Hình học phẳng: Tổng 3 góc tam giác / Tam giác cân (100% có SVG!)
  for (let i = 0; i < 120; i++) {
    const top = 30 + (i % 11) * 10 // 30..130 deg (always even)
    const baseAngle = (180 - top) / 2
    push({
      topicId: 'g7-plane', topicTitle: THCS_TOPICS[7][2].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 7 · Tam giác cân', title: `Tính góc ở đáy tam giác cân có góc ở đỉnh bằng ${top}°`,
      prompt: `Cho tam giác $ABC$ cân tại $A$ có góc ở đỉnh $\\widehat{A} = ${top}^\\circ$. Tính số đo góc ở đáy **$\\widehat{B}$** (độ).`,
      diagram: { type: 'triangle_similarity', variant: 'thales', labels: { AD: 'AB = AC', DB: '', DE: `Â = ${top}°`, BC: 'Góc B = Góc C = ?' } },
      answer: String(baseAngle), acceptedAnswers: [String(baseAngle)], unit: '°',
      hint: 'Tổng 3 góc trong tam giác bằng $180^\\circ$ và 2 góc ở đáy bằng nhau.',
      solutionSteps: [`$\\widehat{B} = \\frac{180^\\circ - ${top}^\\circ}{2} = \\mathbf{${baseAngle}^\\circ}$.`],
      quickTrick: 'Góc ở đáy tam giác cân luôn bằng $\\frac{180^\\circ - \\widehat{A}}{2}$!',
    })
  }
  // 120 Lăng trụ đứng tam giác & Hình hộp chữ nhật (100% có SVG 3D!)
  for (let i = 0; i < 120; i++) {
    if (i % 2 === 0) {
      const a = 3 * (1 + (i % 5)), b = 4 * (1 + (i % 5)), h = 8 + (i % 12)
      const vol = (a * b * h) / 2
      push({
        topicId: 'g7-solid', topicTitle: THCS_TOPICS[7][3].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 7 · Lăng trụ đứng tam giác', title: `Thể tích lăng trụ đứng đáy tam giác vuông (${a}, ${b} cm; h = ${h} cm)`,
        prompt: `Một lăng trụ đứng tam giác có đáy là tam giác vuông hai cạnh góc vuông $${a}\\text{ cm}$ và $${b}\\text{ cm}$, chiều cao lăng trụ $h = ${h}\\text{ cm}$. Tính **thể tích** lăng trụ ($\\text{cm}^3$).`,
        diagram: { type: 'solid_3d_net', variant: 'prism_triangle', labels: { h: `h = ${h} cm`, base: `Đáy vuông ${a}×${b} cm` } },
        answer: String(vol), acceptedAnswers: [String(vol)], unit: 'cm³',
        hint: '$V = S_{\\text{đáy}} \\cdot h$ với $S_{\\text{đáy}} = \\frac{1}{2}ab$.',
        solutionSteps: [`$S_{\\text{đáy}} = \\frac{${a}\\cdot ${b}}{2} = ${(a * b) / 2}\\text{ cm}^2 \\Rightarrow V = ${(a * b) / 2} \\cdot ${h} = \\mathbf{${vol}\\text{ cm}^3}$.`],
        quickTrick: 'Thể tích mọi lăng trụ đứng đều là $S_{\\text{đáy}} \\times h$!',
      })
    } else {
      const a = 5 + (i % 10), b = 4 + (i % 8), h = 6 + (i % 9)
      const sxq = 2 * (a + b) * h
      push({
        topicId: 'g7-solid', topicTitle: THCS_TOPICS[7][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 7 · Hình hộp chữ nhật', title: `Diện tích xung quanh hình hộp (${a} × ${b} × ${h} cm)`,
        prompt: `Tính **diện tích xung quanh** hình hộp chữ nhật kích thước đáy $${a}\\text{ cm} \\times ${b}\\text{ cm}$ và chiều cao $${h}\\text{ cm}$ ($\\text{cm}^2$).`,
        diagram: { type: 'solid_3d_net', variant: 'cuboid', labels: { a: `${a} cm`, b: `${b} cm`, c: `${h} cm` } },
        answer: String(sxq), acceptedAnswers: [String(sxq)], unit: 'cm²',
        hint: '$S_{xq} = 2(a + b)h$.',
        solutionSteps: [`$S_{xq} = 2(${a} + ${b})\\cdot ${h} = \\mathbf{${sxq}\\text{ cm}^2}$.`],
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
  // 130 HĐT đáng nhớ
  for (let i = 0; i < 130; i++) {
    if (i % 2 === 0) {
      const base = 20 + (i % 30) * 2
      const d = 1 + (i % 5)
      const a = base + d, b = base - d
      const ans = a * a - b * b
      push({
        topicId: 'g8-ident', topicTitle: THCS_TOPICS[8][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 8 · HĐT Hiệu hai bình phương', title: `Tính nhanh $${a}^2 - ${b}^2$ bằng HĐT`,
        prompt: `Sử dụng hằng đẳng thức $a^2 - b^2 = (a - b)(a + b)$, tính nhanh: $A = ${a}^2 - ${b}^2$.`,
        answer: String(ans), acceptedAnswers: [String(ans)],
        hint: `Ghép $(${a} - ${b})(${a} + ${b}) = ${2 * d} \\cdot ${2 * base}$.`,
        solutionSteps: [`$A = (${a} - ${b})(${a} + ${b}) = ${2 * d} \\cdot ${2 * base} = \\mathbf{${ans}}$.`],
        quickTrick: 'Gặp $a^2 - b^2$ luôn tách thành $(a-b)(a+b)$ để xuất hiện số tròn chục!',
      })
    } else {
      const k = 1 + (i % 8), x = 10 + (i % 15) * 2 - k
      const ans = (x + k) ** 2
      push({
        topicId: 'g8-ident', topicTitle: THCS_TOPICS[8][0].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 8 · Bình phương một tổng', title: `Tính giá trị $x^2 + ${2 * k}x + ${k * k}$ tại $x = ${x}$`,
        prompt: `Tính nhanh giá trị biểu thức $B = x^2 + ${2 * k}x + ${k * k}$ tại $x = ${x}$.`,
        answer: String(ans), acceptedAnswers: [String(ans)],
        hint: `Thu gọn thành $B = (x + ${k})^2$ trước khi thay số!`,
        solutionSteps: [`$B = (x + ${k})^2 = (${x} + ${k})^2 = ${x + k}^2 = \\mathbf{${ans}}$.`],
        quickTrick: 'Thu gọn về hằng đẳng thức trước rồi mới thay $x$!',
      })
    }
  }
  // 120 Hàm số bậc nhất & PT bậc nhất
  for (let i = 0; i < 120; i++) {
    const a = 2 + (i % 6), x0 = -4 + (i % 9), b = 1 + (i % 10)
    const y0 = a * x0 + b
    push({
      topicId: 'g8-linear', topicTitle: THCS_TOPICS[8][1].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
      sourceTag: 'Chuẩn Toán 8 · Hàm số bậc nhất', title: `Tìm hoành độ điểm trên $y = ${a}x + ${b}$ có tung độ ${y0}`,
      prompt: `Cho đường thẳng $(d): y = ${a}x + ${b}$. Tìm hoành độ $x$ của điểm $M \\in (d)$ có tung độ $y = ${y0}$.`,
      answer: String(x0), acceptedAnswers: [String(x0)],
      hint: `Thay $y = ${y0}$ vào phương trình đường thẳng rồi giải tìm $x$.`,
      solutionSteps: [`$${a}x + ${b} = ${y0} \\Leftrightarrow ${a}x = ${y0 - b} \\Leftrightarrow x = \\mathbf{${x0}}$.`],
      quickTrick: 'Thay $x$ tìm $y$, thay $y$ tìm $x$!',
    })
  }
  // 130 Định lý Thalès & Tam giác đồng dạng (100% có SVG!)
  for (let i = 0; i < 130; i++) {
    const ad = 3 + (i % 8), db = 2 + ((i * 2) % 7)
    const scale = 2 + (i % 4)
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
      hint: `Cẩn thận! Hệ quả Thalès dùng $\\frac{AD}{AB} = \\frac{DE}{BC}$ với $AB = AD + DB = ${ad + db}$ (KHÔNG dùng $DB$!).`,
      solutionSteps: [
        `Ta có $AB = AD + DB = ${ad} + ${db} = ${ad + db}\\text{ cm}$.`,
        `Vì $DE \\parallel BC$ nên $\\frac{DE}{BC} = \\frac{AD}{AB} \\Rightarrow BC = \\frac{${de}\\cdot ${ad + db}}{${ad}} = \\mathbf{${bc}\\text{ cm}}$.`,
      ],
      quickTrick: 'BẪY SỐ 1 TOÁN 8: Viết nhầm $\\frac{DE}{BC} = \\frac{AD}{DB}$ — ĐÚNG PHẢI LÀ $\\frac{AD}{AB}$!',
    })
  }
  // 120 Pytago & Hình chóp tứ giác đều (100% có SVG!)
  for (let i = 0; i < 120; i++) {
    if (i % 2 === 0) {
      const triples: Array<[number, number, number]> = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]
      const mult = 1 + (i % 3)
      const [b, c, a] = triples[i % triples.length].map((v) => v * mult)
      push({
        topicId: 'g8-pyth-pyr', topicTitle: THCS_TOPICS[8][3].title, difficulty: 'THONG_HIEU', format: 'SHORT_ANSWER',
        sourceTag: 'Chuẩn Toán 8 · Định lý Pytago', title: `Định lý Pytago: AB = ${c} cm, AC = ${b} cm — tính cạnh huyền BC`,
        prompt: `Cho $\\triangle ABC$ vuông tại $A$ có hai cạnh góc vuông $AB = ${c}\\text{ cm}$ và $AC = ${b}\\text{ cm}$. Tính độ dài cạnh huyền **$BC$** (cm).`,
        diagram: { type: 'triangle_similarity', variant: 'pythagoras', labels: { b: `AC=${b}`, c: `AB=${c}`, a: 'BC = ?' } },
        answer: String(a), acceptedAnswers: [String(a)], unit: 'cm',
        hint: '$BC = \\sqrt{AB^2 + AC^2}$.',
        solutionSteps: [`$BC = \\sqrt{${c}^2 + ${b}^2} = \\sqrt{${a * a}} = \\mathbf{${a}\\text{ cm}}$.`],
        quickTrick: 'Thuộc bộ 3 Pytago hay gặp: $(3,4,5), (5,12,13), (8,15,17), (7,24,25)$!',
      })
    } else {
      const a = 4 + (i % 10) * 2
      const h = 3 * (2 + (i % 6)) // divisible by 3 so volume is exact integer!
      const vol = (a * a * h) / 3
      push({
        topicId: 'g8-pyth-pyr', topicTitle: THCS_TOPICS[8][3].title, difficulty: 'VAN_DUNG', format: 'SHORT_ANSWER',
        isRealExam: i < 4,
        sourceTag: 'Chuẩn Toán 8 · Hình chóp tứ giác đều',
        title: `Thể tích hình chóp tứ giác đều (cạnh đáy ${a} cm, chiều cao ${h} cm)`,
        prompt: `Tính **thể tích** hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $a = ${a}\\text{ cm}$ và chiều cao $SO = ${h}\\text{ cm}$ ($\\text{cm}^3$).`,
        diagram: { type: 'solid_3d_net', variant: 'pyramid_square', labels: { a: `a = ${a} cm`, h: `SO = ${h} cm`, note: 'V = (1/3) · a² · h' } },
        answer: String(vol), acceptedAnswers: [String(vol)], unit: 'cm³',
        hint: 'Thể tích hình chóp $= \\frac{1}{3} S_{\\text{đáy}} \\cdot h$ (nhớ hệ số $\\frac{1}{3}$!).',
        solutionSteps: [`$V = \\frac{1}{3}\\cdot ${a}^2 \\cdot ${h} = \\mathbf{${vol}\\text{ cm}^3}$.`],
        quickTrick: 'Bẫy hay gặp: Quên nhân $\\frac{1}{3}$ trong công thức thể tích hình chóp!',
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
