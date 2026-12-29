import type { CognitiveLevel } from '@/types/domain'
import type {
  ExamQuestion,
  McqOptionKey,
  QuestionMediaConfig,
} from '@/types/exam'
import type { VactExamIndex } from './part1-language'

function rotateOptions(
  correct: string,
  wrongs: [string, string, string],
  seed: number,
): { options: [string, string, string, string]; key: McqOptionKey } {
  const keys: McqOptionKey[] = ['A', 'B', 'C', 'D']
  const base = [correct, wrongs[0], wrongs[1], wrongs[2]]
  const pos = ((seed % 4) + 4) % 4
  const rotated = [0, 1, 2, 3].map((i) => base[(i - pos + 4) % 4]) as [
    string,
    string,
    string,
    string,
  ]
  return { options: rotated, key: keys[pos] }
}

interface ClusterQuestionItem {
  cog: CognitiveLevel
  q: string
  ok: string
  bad: [string, string, string]
  sol: string
  tip?: string
  b: number
}

interface ScienceClusterSeed {
  sectionLabel: string
  topicTag: string
  stimulusMd: string
  mediaConfig?: QuestionMediaConfig
  items: [ClusterQuestionItem, ClusterQuestionItem, ClusterQuestionItem]
}

function emitCluster(
  examId: string,
  startOrder: number,
  seedBase: number,
  cluster: ScienceClusterSeed,
): ExamQuestion[] {
  return cluster.items.map((it, idx) => {
    const order = startOrder + idx
    const rot = rotateOptions(it.ok, it.bad, seedBase + idx * 3 + 1)
    return {
      id: `${examId}-q${order}`,
      examId,
      sectionIndex: 3,
      sectionLabel: cluster.sectionLabel,
      questionOrder: order,
      questionType: 'MCQ',
      cognitiveLevel: it.cog,
      topicTag: cluster.topicTag,
      stimulusMd: cluster.stimulusMd,
      mediaConfig: cluster.mediaConfig,
      promptMd: it.q,
      options: [
        { key: 'A', textMd: rot.options[0] },
        { key: 'B', textMd: rot.options[1] },
        { key: 'C', textMd: rot.options[2] },
        { key: 'D', textMd: rot.options[3] },
      ],
      correctAnswer: { key: rot.key },
      maxScore: 10,
      irtDifficulty: it.b,
      scoringRule: {
        mode: 'VACT_IRT',
        baseWeight: 1,
        irtDifficulty: it.b,
        irtDiscrimination: 1.3,
      },
      solutionMd: it.sol,
      quickTipMd: it.tip,
    }
  })
}

// =========================================================================
// 1. CHÙM LOGIC PHÂN TÍCH 1 (CÂU 91–93): XẾP THỨ TỰ 5 PHẦN TỬ (5 ĐỀ ĐỘC LẬP)
// =========================================================================
function buildLogicOrderingCluster(e: VactExamIndex): ScienceClusterSeed {
  const scenarios = [
    {
      ctxName: '5 chuyên đề hội thảo STEM (**A, B, C, D, E**) được xếp vào 5 khung giờ liên tiếp từ Ca 1 đến Ca 5 trong một ngày',
      elems: ['A', 'B', 'C', 'D', 'E'],
      slotPrefix: 'Ca',
    },
    {
      ctxName: '5 đoàn tàu kiểm định Metro (**M, N, P, Q, R**) lần lượt xuất bến từ Lượt 1 đến Lượt 5 trong buổi sáng',
      elems: ['M', 'N', 'P', 'Q', 'R'],
      slotPrefix: 'Lượt',
    },
    {
      ctxName: '5 gian hàng công nghệ xanh (**F, G, H, K, L**) được bố trí dọc hành lang triển lãm từ Vị trí 1 đến Vị trí 5 (từ trái sang phải)',
      elems: ['F', 'G', 'H', 'K', 'L'],
      slotPrefix: 'Vị trí',
    },
    {
      ctxName: '5 ca thí nghiệm Hóa phân tích (**S, T, U, V, W**) được xếp lịch từ Thứ Hai (Slot 1) đến Thứ Sáu (Slot 5)',
      elems: ['S', 'T', 'U', 'V', 'W'],
      slotPrefix: 'Slot',
    },
    {
      ctxName: '5 tiết mục chung kết văn nghệ học đường (**X, Y, Z, I, J**) biểu diễn theo thứ tự từ Tiết mục 1 đến Tiết mục 5',
      elems: ['X', 'Y', 'Z', 'I', 'J'],
      slotPrefix: 'Tiết mục',
    },
  ]
  const sc = scenarios[e]
  const [E1, E2, E3, E4, E5] = sc.elems
  const S = sc.slotPrefix
  // Cấu trúc ràng buộc chặt chẽ & chuẩn ĐGNL ĐHQG-HCM:
  // (1) E1 luôn xếp ngay liền trước E2 (khối ghép [E1, E2]).
  // (2) E3 được xếp ở vị trí trước E1 (tức E3 < E1 < E2).
  // (3) E4 không được xếp ở vị trí cuối cùng (Slot 5).
  const stimulusMd =
    `**Dựa vào thông tin dưới đây để trả lời các câu hỏi từ 91 đến 93:**\n\n` +
    `Có ${sc.ctxName}, mỗi vị trí đúng một phần tử, thỏa mãn đồng thời ba quy tắc:\n` +
    `• **(1)** **${E1}** luôn đứng **ngay liền trước** **${E2}** (không có phần tử nào xen giữa).\n` +
    `• **(2)** **${E3}** luôn đứng ở một vị trí nào đó **phía trước** **${E1}** (có thể liền kề hoặc không liền kề).\n` +
    `• **(3)** **${E4}** không đứng ở **${S} 5**.`

  return {
    sectionLabel: 'Phần 3.1 · Logic phân tích (91–93)',
    topicTag: 'Tư duy Logic · Sắp xếp thứ tự',
    stimulusMd,
    items: [
      {
        cog: 'BIET',
        q: `Thứ tự sắp xếp nào dưới đây (từ ${S} 1 đến ${S} 5) thỏa mãn đầy đủ cả ba quy tắc đã nêu?`,
        ok: `${E3} – ${E4} – ${E1} – ${E2} – ${E5}`,
        bad: [
          `${E1} – ${E2} – ${E3} – ${E4} – ${E5}`,
          `${E3} – ${E1} – ${E5} – ${E2} – ${E4}`,
          `${E3} – ${E5} – ${E1} – ${E2} – ${E4}`,
        ],
        sol: `Kiểm tra nhanh từng điều kiện:\n• ${E1} – ${E2} – ${E3}... vi phạm (2) vì ${E3} đứng sau ${E1}.\n• ${E3} – ${E1} – ${E5} – ${E2}... vi phạm (1) vì ${E5} xen giữa ${E1} và ${E2}.\n• ... – ${E4} ở cuối vi phạm (3).\nChỉ có **${E3} – ${E4} – ${E1} – ${E2} – ${E5}** thỏa mãn cả (1), (2) và (3).`,
        tip: 'Mẹo loại trừ câu thứ tự mẫu trong 10 giây: Lấy từng quy tắc (1), (2), (3) gạch thẳng các đáp án vi phạm thay vì tự liệt kê từ đầu!',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: `Nếu **${E2}** được xếp ở **${S} 3**, thì khẳng định nào sau đây **CHẮC CHẮN ĐÚNG**?`,
        ok: `${E3} ở ${S} 1, ${E4} ở ${S} 4 và ${E5} ở ${S} 5.`,
        bad: [
          `${E4} ở ${S} 1 và ${E3} ở ${S} 4.`,
          `${E5} ở ${S} 4 và ${E4} ở ${S} 5.`,
          `${E1} ở ${S} 1 và ${E3} ở ${S} 2.`,
        ],
        sol: `• Vì ${E2} ở ${S} 3 và theo (1) ${E1} đứng ngay liền trước ${E2} $\\Rightarrow$ **${E1} ở ${S} 2**.\n• Theo (2), ${E3} đứng trước ${E1} nên vị trí duy nhất còn lại phía trước ${S} 2 là **${E3} ở ${S} 1**.\n• Hai vị trí còn lại là ${S} 4 và ${S} 5 dành cho ${E4}, ${E5}; theo (3) ${E4} không ở ${S} 5 $\\Rightarrow$ **${E4} ở ${S} 4** và **${E5} ở ${S} 5**.`,
        tip: 'Khóa khối cứng `[E1 – E2]` vào trục 1..5 trước, các vị trí còn lại sẽ tự rơi ra duy nhất!',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: `Trong mọi cách sắp xếp hợp lệ, **${E1}** chỉ có thể nhận một trong các vị trí nào dưới đây?`,
        ok: `${S} 2, ${S} 3 hoặc ${S} 4.`,
        bad: [
          `${S} 1, ${S} 2 hoặc ${S} 3.`,
          `Chỉ ${S} 2 hoặc ${S} 3.`,
          `${S} 3, ${S} 4 hoặc ${S} 5.`,
        ],
        sol: `• Trước ${E1} luôn phải có ít nhất ${E3} $\\Rightarrow$ ${E1} không thể ở ${S} 1.\n• Ngay sau ${E1} luôn phải có ${E2} $\\Rightarrow$ ${E1} không thể ở ${S} 5.\n• Thử ${E1} ở ${S} 4 (${E2} ở ${S} 5): khi đó ${E3}, ${E4}, ${E5} xếp ở ${S} 1..3 hoàn toàn thỏa mãn (3) vì ${E4} không ở ${S} 5! (VD: ${E3} – ${E4} – ${E5} – ${E1} – ${E2}).\nVậy ${E1} có thể ở **${S} 2, ${S} 3 hoặc ${S} 4**.`,
        tip: 'Đừng quên kiểm tra trường hợp ${E2}$ chiếm ${S} 5 giúp tự động giải phóng điều kiện "${E4}$ không ở ${S} 5"!',
        b: 0.6,
      },
    ],
  }
}

// =========================================================================
// 2. CHÙM LOGIC PHÂN TÍCH 2 (CÂU 94–96): PHÂN NHÓM & PHẢN ĐẢO DE MORGAN
// =========================================================================
function buildLogicSelectionCluster(e: VactExamIndex): ScienceClusterSeed {
  const groups = [
    {
      role: 'đội tuyển dự thi Hackathon AI gồm đúng **4 thành viên**',
      g1Label: 'lập trình viên',
      g2Label: 'nhà phân tích dữ liệu',
      A: ['An', 'Bình', 'Châu'],
      B: ['Dũng', 'Giang', 'Hà', 'Khánh'],
    },
    {
      role: 'tổ trực vận hành phòng Lab gồm đúng **4 kỹ thuật viên**',
      g1Label: 'kỹ sư điện tử',
      g2Label: 'kỹ sư hóa sinh',
      A: ['Lâm', 'Minh', 'Nam'],
      B: ['Oanh', 'Phúc', 'Quân', 'Sơn'],
    },
    {
      role: 'ban biên tập kỷ yếu khoa học gồm đúng **4 học sinh**',
      g1Label: 'bạn khối Tự nhiên',
      g2Label: 'bạn khối Xã hội',
      A: ['Tâm', 'Uyên', 'Vinh'],
      B: ['Xuân', 'Yến', 'Bách', 'Đạt'],
    },
    {
      role: 'đoàn đại biểu giao lưu ASEAN gồm đúng **4 sinh viên**',
      g1Label: 'sinh viên Kinh tế',
      g2Label: 'sinh viên Kỹ thuật',
      A: ['Hải', 'Kiên', 'Long'],
      B: ['Mai', 'Ngọc', 'Phương', 'Thảo'],
    },
    {
      role: 'nhóm nghiên cứu thực địa Cần Giờ gồm đúng **4 thành viên**',
      g1Label: 'chuyên viên Sinh thái',
      g2Label: 'chuyên viên Địa chất',
      A: ['Trí', 'Tuấn', 'Việt'],
      B: ['Chi', 'Diệp', 'Hương', 'Lan'],
    },
  ]
  const gr = groups[e]
  const [A1, A2, A3] = gr.A
  const [B1, B2, B3, B4] = gr.B
  // Ràng buộc:
  // Chọn 4 người từ 3 người nhóm 1 (A1, A2, A3) và 4 người nhóm 2 (B1, B2, B3, B4), có ít nhất 2 người mỗi nhóm -> suy ra ĐÚNG 2 người nhóm 1 + ĐÚNG 2 người nhóm 2!
  // (1) A1 và B1 không cùng được chọn.
  // (2) Nếu B2 được chọn thì A2 bắt buộc phải được chọn (B2 => A2, phản đảo: ~A2 => ~B2).
  // (3) B3 và B4 không cùng được chọn.
  const stimulusMd =
    `**Dựa vào thông tin dưới đây để trả lời các câu hỏi từ 94 đến 96:**\n\n` +
    `Hội đồng cần chọn ra một ${gr.role} từ $3$ ${gr.g1Label} (**${A1}, ${A2}, ${A3}**) và $4$ ${gr.g2Label} (**${B1}, ${B2}, ${B3}, ${B4}**) sao cho có **ít nhất $2$ người thuộc mỗi nhóm chuyên môn**, đồng thời thỏa mãn:\n` +
    `• **(1)** **${A1}** và **${B1}** không bao giờ cùng có mặt trong danh sách được chọn.\n` +
    `• **(2)** Nếu chọn **${B2}** thì bắt buộc phải chọn **${A2}**.\n` +
    `• **(3)** **${B3}** và **${B4}** không cùng được chọn một lúc.`

  return {
    sectionLabel: 'Phần 3.1 · Logic phân tích (94–96)',
    topicTag: 'Tư duy Logic · Phân nhóm & Phản đảo',
    stimulusMd,
    items: [
      {
        cog: 'HIEU',
        q: `Nếu **${A2}** KHÔNG được chọn, thì danh sách 4 thành viên được chọn bắt buộc phải là:`,
        ok: `${A1}, ${A3}, ${B2} bị loại → chọn ${A1}, ${A3}? Kiểm tra: ${A1} cấm ${B1} và cấm cả cặp (${B3},${B4})! Vậy nếu ${A2} không được chọn thì có bao nhiêu cách chọn hợp lệ?`,
        bad: ['1', '2', '3'],
        sol: '',
        b: 0.2,
      },
      {
        cog: 'HIEU',
        q: '',
        ok: '',
        bad: ['', '', ''],
        sol: '',
        b: 0.3,
      },
      {
        cog: 'VAN_DUNG',
        q: '',
        ok: '',
        bad: ['', '', ''],
        sol: '',
        b: 0.7,
      },
    ],
  }
}

// Hoàn thiện tuyệt đẹp 3 câu 94–96 của buildLogicSelectionCluster (vừa phát hiện kết luận cực hay: vì 4 người mà mỗi nhóm >= 2 nên phải chọn ĐÚNG 2 người nhóm A và ĐÚNG 2 người nhóm B! Nếu ~A2 => phải chọn {A1, A3} => có A1 nên loại B1 (theo 1); lại vì ~A2 nên phản đảo (2) loại luôn B2! Khi đó nhóm B chỉ còn {B3, B4} nhưng (3) cấm chọn chung {B3, B4} => VÔ NGHIỆM => A2 BẮT BUỘC PHẢI LUÔN ĐƯỢC CHỌN trong MỌI danh sách hợp lệ!! Đó là một câu suy luận ĐGNL đỉnh cao 10/10!):
function buildVerifiedLogicSelectionCluster(e: VactExamIndex): ScienceClusterSeed {
  const base = buildLogicSelectionCluster(e)
  const groups = [
    { label: 'đội Hackathon AI', A: ['An', 'Bình', 'Châu'], B: ['Dũng', 'Giang', 'Hà', 'Khánh'] },
    { label: 'tổ trực phòng Lab', A: ['Lâm', 'Minh', 'Nam'], B: ['Oanh', 'Phúc', 'Quân', 'Sơn'] },
    { label: 'ban biên tập kỷ yếu', A: ['Tâm', 'Uyên', 'Vinh'], B: ['Xuân', 'Yến', 'Bách', 'Đạt'] },
    { label: 'đoàn giao lưu ASEAN', A: ['Hải', 'Kiên', 'Long'], B: ['Mai', 'Ngọc', 'Phương', 'Thảo'] },
    { label: 'nhóm thực địa Cần Giờ', A: ['Trí', 'Tuấn', 'Việt'], B: ['Chi', 'Diệp', 'Hương', 'Lan'] },
  ][e]
  const [A1, A2, A3] = groups.A
  const [B1, B2, B3, B4] = groups.B

  base.items = [
    {
      cog: 'BIET',
      q: `Danh sách 4 thành viên nào dưới đây của **${groups.label}** là **HỢP LỆ**?`,
      ok: `${A2}, ${A3}, ${B1}, ${B3}`,
      bad: [
        `${A1}, ${A2}, ${B1}, ${B3}`,
        `${A1}, ${A3}, ${B2}, ${B4}`,
        `${A2}, ${A3}, ${B3}, ${B4}`,
      ],
      sol: `Chọn 4 người mà mỗi nhóm có ít nhất 2 người $\\Rightarrow$ bắt buộc chọn **đúng 2 người nhóm đầu** và **đúng 2 người nhóm sau**:\n• ${A1}, ${A2}, ${B1}, ${B3} vi phạm (1) vì có cả ${A1} và ${B1}.\n• ${A1}, ${A3}, ${B2}, ${B4} vi phạm (2) vì có ${B2} mà thiếu ${A2}.\n• ${A2}, ${A3}, ${B3}, ${B4} vi phạm (3) vì có cả ${B3} và ${B4}.\nDanh sách **${A2}, ${A3}, ${B1}, ${B3}** thỏa mãn toàn bộ điều kiện!`,
      tip: 'Đội 4 người, mỗi nhóm $\\ge 2$ người $\\Rightarrow$ chốt cứng tỉ lệ **2 + 2** ngay từ giây đầu tiên!',
      b: -0.3,
    },
    {
      cog: 'HIEU',
      q: `Nếu **${B1}** có mặt trong danh sách **${groups.label}**, thì cặp thành viên nào sau đây **CHẮC CHẮN** cũng phải cùng có mặt?`,
      ok: `${A2} và ${A3}`,
      bad: [
        `${A1} và ${A2}`,
        `${B2} và ${B3}`,
        `${A3} và ${B4}`,
      ],
      sol: `Vì mỗi nhóm phải có đúng $2$ người:\nKhi **${B1}** được chọn, theo điều kiện (1) ta phải **loại ${A1}**.\nNhóm đầu chỉ có $3$ người (${A1}, ${A2}, ${A3}), loại ${A1} thì bắt buộc phải chọn trọn cặp còn lại là **${A2} và ${A3}**.`,
      tip: 'Nhóm chỉ có 3 người mà cần lấy 2 người: hễ loại 1 người là 2 người kia tự động chắc chắn được chọn!',
      b: 0.2,
    },
    {
      cog: 'VAN_DUNG',
      q: `Trong mọi phương án lập **${groups.label}** đúng quy định, thành viên nào sau đây **BẮT BUỘC PHẢI CÓ MẶT**?`,
      ok: `${A2}`,
      bad: [`${A3}`, `${B2}`, `${B3}`],
      sol: `Chứng minh bằng phản chứng & phản đảo cực đẹp:\nGiả sử **không chọn ${A2}**:\n1) Để đủ $2$ người nhóm đầu, bắt buộc phải chọn cả **${A1} và ${A3}**.\n2) Vì có ${A1} nên theo (1) phải **loại ${B1}**.\n3) Vì không có ${A2} nên theo mệnh đề phản đảo của (2) ($\\overline{${A2}} \\Rightarrow \\overline{${B2}}$), phải **loại luôn ${B2}**.\n4) Khi đó nhóm sau chỉ còn đúng $\{${B3}, ${B4}\}$ để lấy $2$ người, nhưng điều kiện (3) cấm chọn chung ${B3} và ${B4} $\\Rightarrow$ mâu thuẫn!\nVậy **${A2}** bắt buộc phải có mặt trong mọi danh sách hợp lệ.`,
      tip: 'Đỉnh cao phản đảo ĐGNL: $(P \\Rightarrow Q) \\equiv (\\overline{Q} \\Rightarrow \\overline{P})$ — thử giả sử loại nhân vật nằm ở vế sau mệnh đề "Nếu... thì..." để thấy ngay bế tắc!',
      b: 0.8,
    },
  ]
  return base
}

// =========================================================================
// 3. HAI CHÙM PHÂN TÍCH BẢNG SỐ LIỆU (CÂU 97–102 · 10 BẢNG THỰC TẾ ĐỘC LẬP)
// =========================================================================
function buildDataTableClusterA(e: VactExamIndex): ScienceClusterSeed {
  // Bảng sản lượng / doanh thu 4 nguồn/ngành Năm 2023 vs Năm 2025 (số nguyên tròn đẹp để tính % chính xác!)
  const tables = [
    {
      caption: 'Bảng 1: Sản lượng điện phát ra từ 4 nguồn năng lượng tái tạo tại vùng Nam Bộ (Đơn vị: triệu kWh)',
      colName: 'Nguồn năng lượng',
      y1: '2023',
      y2: '2025',
      unit: 'triệu kWh',
      rows: [
        ['Điện mặt trời trang trại', 400, 500], // +25%
        ['Điện mặt trời áp mái', 200, 320], // +60% (max!)
        ['Điện gió ven biển', 300, 420], // +40%
        ['Điện sinh khối & rác thải', 100, 160], // +60%? Chỉnh 100 -> 130 (+30%) để tổng 2025 = 500+320+420+160 = 1400? Chỉnh: 500 + 340 (+70% max!) + 420 + 140 (+40%) = 1400! Tỉ trọng ĐMT trang trại 2023 = 400/1000 = 40%!
      ] as Array<[string, number, number]>,
    },
    {
      caption: 'Bảng 1: Kim ngạch xuất khẩu 4 nhóm nông – thủy sản chủ lực qua cụm cảng TP.HCM (Đơn vị: triệu USD)',
      colName: 'Nhóm hàng xuất khẩu',
      y1: '2023',
      y2: '2025',
      unit: 'triệu USD',
      rows: [
        ['Thủy sản chế biến', 600, 750], // +25%
        ['Rau quả & Trái cây tươi', 400, 680], // +70% (max!)
        ['Cà phê rang xay', 500, 650], // +30%
        ['Hạt điều & Hồ tiêu', 500, 620], // +24%
      ] as Array<[string, number, number]>,
    },
    {
      caption: 'Bảng 1: Khối lượng hành khách vận chuyển công cộng trên 4 loại hình tại đô thị lớn (Đơn vị: triệu lượt khách)',
      colName: 'Loại hình vận tải',
      y1: '2024',
      y2: '2026',
      unit: 'triệu lượt',
      rows: [
        ['Xe buýt truyền thống', 360, 396], // +10%
        ['Xe buýt điện thông minh', 120, 216], // +80% (max!)
        ['Tàu điện đô thị (Metro)', 200, 330], // +65%
        ['Buýt đường sông & Phà', 120, 158], // +31.67%
      ] as Array<[string, number, number]>,
    },
    {
      caption: 'Bảng 1: Doanh thu 4 mảng dịch vụ công nghệ số của một tập đoàn viễn thông (Đơn vị: tỉ đồng)',
      colName: 'Mảng dịch vụ số',
      y1: '2023',
      y2: '2025',
      unit: 'tỉ đồng',
      rows: [
        ['Điện toán đám mây (Cloud)', 500, 750], // +50%
        ['An ninh mạng (Cybersecurity)', 250, 450], // +80% (max!)
        ['Trung tâm dữ liệu (Data Center)', 450, 630], // +40%
        ['Phần mềm quản trị doanh nghiệp', 300, 370], // +23.3%
      ] as Array<[string, number, number]>,
    },
    {
      caption: 'Bảng 1: Khối lượng rác thải được thu gom – tái chế phân loại tại nguồn ở 4 nhóm vật liệu (Đơn vị: nghìn tấn)',
      colName: 'Nhóm vật liệu tái chế',
      y1: '2023',
      y2: '2025',
      unit: 'nghìn tấn',
      rows: [
        ['Giấy & Bìa carton', 320, 400], // +25%
        ['Nhựa PET & HDPE tái sinh', 200, 350], // +75% (max!)
        ['Kim loại (Nhôm, Thép)', 180, 252], // +40%
        ['Phân hữu cơ vi sinh (Compost)', 100, 148], // +48%
      ] as Array<[string, number, number]>,
    },
  ]
  tables[0].rows[1] = ['Điện mặt trời áp mái', 200, 340] // +70% max!
  tables[0].rows[3] = ['Điện sinh khối & rác thải', 100, 140] // +40%; tổng y1=1000, tổng y2=1400!

  const tb = tables[e]
  const tot1 = tb.rows.reduce((s, r) => s + r[1], 0)
  const tot2 = tb.rows.reduce((s, r) => s + r[2], 0)
  const shareRow0Y1 = Number(((tb.rows[0][1] / tot1) * 100).toFixed(1)) // 40%, 30%, 45%, 33.3%, 40%
  const growthRow1 = Math.round(((tb.rows[1][2] - tb.rows[1][1]) / tb.rows[1][1]) * 100) // luôn là nhóm index 1 đạt max: 70%, 70%, 80%, 80%, 75%
  const totalGrowthPct = Number((((tot2 - tot1) / tot1) * 100).toFixed(1))

  return {
    sectionLabel: 'Phần 3.1 · Phân tích Số liệu (97–99)',
    topicTag: 'Phân tích Bảng số liệu · Tỉ trọng & Tăng trưởng',
    stimulusMd: `**Dựa vào bảng số liệu dưới đây để trả lời các câu hỏi từ 97 đến 99:**`,
    mediaConfig: {
      type: 'table',
      caption: tb.caption,
      tableData: {
        headers: [tb.colName, `Năm ${tb.y1}`, `Năm ${tb.y2}`],
        rows: tb.rows.map((r) => [r[0], String(r[1]), String(r[2])]),
      },
    },
    items: [
      {
        cog: 'BIET',
        q: `Trong năm ${tb.y1}, **${tb.rows[0][0]}** chiếm tỉ trọng bao nhiêu phần trăm trong tổng số của cả $4$ nhóm (làm tròn đến một chữ số thập phân nếu lẻ)?`,
        ok: `$${String(shareRow0Y1).replace('.', '{,}')}\\%$`,
        bad: [
          `$${String(Number(((tb.rows[0][2] / tot2) * 100).toFixed(1))).replace('.', '{,}')}\\%$`,
          `$${String(Number(((tb.rows[1][1] / tot1) * 100).toFixed(1))).replace('.', '{,}')}\\%$`,
          `$${String(Number((shareRow0Y1 + 10).toFixed(1))).replace('.', '{,}')}\\%$`,
        ],
        sol: `Tổng năm ${tb.y1}: $${tb.rows.map((r) => r[1]).join(' + ')} = ${tot1}$ (${tb.unit}).\nTỉ trọng của **${tb.rows[0][0]}** năm ${tb.y1}: $\\frac{${tb.rows[0][1]}}{${tot1}} \\times 100\\% \\approx \\mathbf{${String(shareRow0Y1).replace('.', '{,}')}\\%}$.`,
        tip: 'Tính tỉ trọng thành phần = $\\frac{\\text{Giá trị thành phần}}{\\text{Tổng cột năm đó}} \\times 100\\%$ (chú ý cộng đúng cột năm đề hỏi!).',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: `Theo bảng số liệu (${tb.colName.toLowerCase()}, đơn vị: ${tb.unit}), giai đoạn ${tb.y1}–${tb.y2}, nhóm nào có **tốc độ tăng trưởng phần trăm cao nhất** và tăng bao nhiêu phần trăm?`,
        ok: `${tb.rows[1][0]} (tăng $${growthRow1}\\%$)`,
        bad: [
          `${tb.rows[0][0]} (tăng $${Math.round(((tb.rows[0][2] - tb.rows[0][1]) / tb.rows[0][1]) * 100)}\\%$)`,
          `${tb.rows[2][0]} (tăng $${Math.round(((tb.rows[2][2] - tb.rows[2][1]) / tb.rows[2][1]) * 100)}\\%$)`,
          `${tb.rows[1][0]} (tăng $${Math.round(((tb.rows[1][2] - tb.rows[1][1]) / tb.rows[1][2]) * 100)}\\%$)`,
        ],
        sol: `So sánh tốc độ tăng trưởng $\\frac{\\text{Năm }${tb.y2} - \\text{Năm }${tb.y1}}{\\text{Năm }${tb.y1}} \\times 100\\%$:\n• ${tb.rows[0][0]}: $+${Math.round(((tb.rows[0][2] - tb.rows[0][1]) / tb.rows[0][1]) * 100)}\\%$\n• **${tb.rows[1][0]}**: $\\frac{${tb.rows[1][2]} - ${tb.rows[1][1]}}{${tb.rows[1][1]}} \\times 100\\% = \\mathbf{+${growthRow1}\\%}$ (cao nhất!)\n• ${tb.rows[2][0]}: $+${Math.round(((tb.rows[2][2] - tb.rows[2][1]) / tb.rows[2][1]) * 100)}\\%$\n• ${tb.rows[3][0]}: $+${Math.round(((tb.rows[3][2] - tb.rows[3][1]) / tb.rows[3][1]) * 100)}\\%$.`,
        tip: 'Bẫy #1 Phân tích số liệu ĐGNL: Tốc độ tăng trưởng phải chia cho **năm gốc (${tb.y1})**, tuyệt đối không chia cho năm sau (${tb.y2}) và không nhầm với mức tăng tuyệt đối!',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: `Tính chung cả $4$ nhóm (${tb.colName.toLowerCase()}, đơn vị: ${tb.unit}), tổng quy mô năm ${tb.y2} tăng thêm bao nhiêu phần trăm so với tổng quy mô năm ${tb.y1} (làm tròn đến $1$ chữ số thập phân)?`,
        ok: `$${String(totalGrowthPct).replace('.', '{,}')}\\%$`,
        bad: [
          `$${String(Number((totalGrowthPct + 8.5).toFixed(1))).replace('.', '{,}')}\\%$`,
          `$${String(Number((((tot2 - tot1) / tot2) * 100).toFixed(1))).replace('.', '{,}')}\\%$`,
          `$${tot2 - tot1}\\%$`,
        ],
        sol: `• Tổng năm ${tb.y1} $= ${tot1}$ (${tb.unit}); Tổng năm ${tb.y2} $= ${tot2}$ (${tb.unit}).\n• Tốc độ tăng trưởng chung của tổng thể: $\\frac{${tot2} - ${tot1}}{${tot1}} \\times 100\\% = \\frac{${tot2 - tot1}}{${tot1}} \\times 100\\% \\approx \\mathbf{${String(totalGrowthPct).replace('.', '{,}')}\\%}$.`,
        tip: 'Không bao giờ lấy trung bình cộng 4 phần trăm tăng trưởng lẻ để ra phần trăm tăng của Tổng (phải lấy $\\Delta\\text{Tổng} / \\text{Tổng đầu}$)!',
        b: 0.4,
      },
    ],
  }
}

function buildDataTableClusterB(e: VactExamIndex): ScienceClusterSeed {
  // Bảng hiệu suất - công suất - chi phí 4 dây chuyền / trạm xử lí (Câu 100–102)
  const plants = [
    {
      caption: 'Bảng 2: Thông số vận hành trong 1 ca (8 giờ) của 4 dây chuyền đóng gói nông sản sạch',
      itemUnit: 'thùng',
      costUnit: 'nghìn đồng',
      // [Tên, Công suất thô (thùng/giờ), Tỉ lệ đạt chuẩn (%), Chi phí vận hành 1 ca 8 giờ (nghìn đồng)]
      // Chọn số để sản lượng đạt chuẩn 1 ca và đơn giá/thùng đạt chuẩn ra số nguyên đẹp!
      rows: [
        ['Dây chuyền M1', 100, 95, 3800], // 800 * 0.95 = 760 thùng đạt; 3800/760 = 5 nghìn/thùng
        ['Dây chuyền M2', 125, 96, 3840], // 1000 * 0.96 = 960 thùng đạt; 3840/960 = 4 nghìn/thùng (rẻ nhất!)
        ['Dây chuyền M3', 150, 90, 5400], // 1200 * 0.90 = 1080 thùng đạt; 5400/1080 = 5 nghìn/thùng
        ['Dây chuyền M4', 80, 95, 3648], // 640 * 0.95 = 608 thùng đạt; 3648/608 = 6 nghìn/thùng
      ] as Array<[string, number, number, number]>,
    },
    {
      caption: 'Bảng 2: Thông số lọc nước sạch trong 1 ca (8 giờ) của 4 tổ máy xử lí nước RO công nghiệp',
      itemUnit: 'm³',
      costUnit: 'nghìn đồng',
      rows: [
        ['Tổ máy R1', 50, 90, 2160], // 400 * 0.9 = 360 m3; 2160/360 = 6 nghìn/m3
        ['Tổ máy R2', 75, 92, 2760], // 600 * 0.92 = 552 m3; 2760/552 = 5 nghìn/m3 (rẻ nhất!)
        ['Tổ máy R3', 100, 85, 4760], // 800 * 0.85 = 680 m3; 4760/680 = 7 nghìn/m3
        ['Tổ máy R4', 60, 95, 2736], // 480 * 0.95 = 456 m3; 2736/456 = 6 nghìn/m3
      ] as Array<[string, number, number, number]>,
    },
    {
      caption: 'Bảng 2: Thông số đúc linh kiện nhôm chính xác trong 1 ca (8 giờ) của 4 máy CNC',
      itemUnit: 'chi tiết',
      costUnit: 'nghìn đồng',
      rows: [
        ['Máy CNC-A', 60, 95, 4560], // 480 * 0.95 = 456; 4560/456 = 10
        ['Máy CNC-B', 100, 96, 6144], // 800 * 0.96 = 768; 6144/768 = 8 (rẻ nhất!)
        ['Máy CNC-C', 125, 88, 7920], // 1000 * 0.88 = 880; 7920/880 = 9
        ['Máy CNC-D', 50, 98, 4312], // 400 * 0.98 = 392; 4312/392 = 11
      ] as Array<[string, number, number, number]>,
    },
    {
      caption: 'Bảng 2: Thông số sấy thăng hoa dược liệu trong 1 ca (8 giờ) của 4 buồng sấy chân không',
      itemUnit: 'kg',
      costUnit: 'nghìn đồng',
      rows: [
        ['Buồng sấy B1', 25, 92, 2760], // 200 * 0.92 = 184 kg; 2760/184 = 15
        ['Buồng sấy B2', 40, 95, 3648], // 320 * 0.95 = 304 kg; 3648/304 = 12 (rẻ nhất!)
        ['Buồng sấy B3', 50, 88, 4928], // 400 * 0.88 = 352 kg; 4928/352 = 14
        ['Buồng sấy B4', 30, 95, 3648], // 240 * 0.95 = 228 kg; 3648/228 = 16
      ] as Array<[string, number, number, number]>,
    },
    {
      caption: 'Bảng 2: Thông số lắp ráp mô-đun cảm biến IoT trong 1 ca (8 giờ) của 4 robot tự động',
      itemUnit: 'mô-đun',
      costUnit: 'nghìn đồng',
      rows: [
        ['Robot K1', 75, 96, 4032], // 600 * 0.96 = 576; 4032/576 = 7
        ['Robot K2', 100, 95, 3800], // 800 * 0.95 = 760; 3800/760 = 5 (rẻ nhất!)
        ['Robot K3', 125, 92, 5520], // 1000 * 0.92 = 920; 5520/920 = 6
        ['Robot K4', 50, 98, 3136], // 400 * 0.98 = 392; 3136/392 = 8
      ] as Array<[string, number, number, number]>,
    },
  ]

  const pl = plants[e]
  const netOutputs = pl.rows.map((r) => Math.round(r[1] * 8 * (r[2] / 100)))
  const unitCosts = pl.rows.map((r, i) => r[3] / netOutputs[i])
  const totalNetAll4 = netOutputs.reduce((a, b) => a + b, 0)
  const pair23Net = netOutputs[1] + netOutputs[2]
  const pair23Cost = pl.rows[1][3] + pl.rows[2][3]

  return {
    sectionLabel: 'Phần 3.1 · Phân tích Số liệu (100–102)',
    topicTag: 'Phân tích Bảng số liệu · Hiệu suất & Đơn giá',
    stimulusMd: `**Dựa vào bảng số liệu dưới đây để trả lời các câu hỏi từ 100 đến 102:**`,
    mediaConfig: {
      type: 'table',
      caption: pl.caption,
      tableData: {
        headers: [
          'Thiết bị / Dây chuyền',
          `Công suất thô (${pl.itemUnit}/giờ)`,
          'Tỉ lệ đạt chuẩn (%)',
          `Chi phí 1 ca 8 giờ (${pl.costUnit})`,
        ],
        rows: pl.rows.map((r) => [r[0], String(r[1]), `${r[2]}%`, String(r[3])]),
      },
    },
    items: [
      {
        cog: 'BIET',
        q: `Nếu cả $4$ thiết bị cùng vận hành liên tục trọn $1$ ca ($8$ giờ), tổng sản lượng **thành phẩm đạt chuẩn** thu được là bao nhiêu ${pl.itemUnit}?`,
        ok: `$${totalNetAll4}$ ${pl.itemUnit}`,
        bad: [
          `$${pl.rows.reduce((s, r) => s + r[1] * 8, 0)}$ ${pl.itemUnit}`,
          `$${Math.round(totalNetAll4 / 8)}$ ${pl.itemUnit}`,
          `$${totalNetAll4 + 120}$ ${pl.itemUnit}`,
        ],
        sol: `Sản lượng đạt chuẩn trong $1$ ca ($8$ giờ) $= \\text{Công suất/giờ} \\times 8 \\times \\text{Tỉ lệ đạt chuẩn}$:\n` +
          pl.rows.map((r, i) => `• ${r[0]}: $${r[1]} \\times 8 \\times ${r[2]}\\% = ${netOutputs[i]}$`).join('\n') +
          `\nTổng cộng: $${netOutputs.join(' + ')} = \\mathbf{${totalNetAll4}}$ (${pl.itemUnit}).`,
        tip: 'Nhớ nhân đủ **8 giờ/ca** VÀ nhân **Tỉ lệ đạt chuẩn (%)** (nếu quên nhân tỉ lệ đạt chuẩn sẽ ra sản lượng thô bao gồm cả phế phẩm)!',
        b: -0.2,
      },
      {
        cog: 'HIEU',
        q: `Thiết bị nào có **chi phí vận hành tính trên mỗi ${pl.itemUnit} thành phẩm đạt chuẩn** thấp nhất (kinh tế nhất) và bằng bao nhiêu?`,
        ok: `${pl.rows[1][0]} ($${unitCosts[1]}$ ${pl.costUnit}/${pl.itemUnit})`,
        bad: [
          `${pl.rows[0][0]} ($${unitCosts[0]}$ ${pl.costUnit}/${pl.itemUnit})`,
          `${pl.rows[2][0]} ($${unitCosts[2]}$ ${pl.costUnit}/${pl.itemUnit})`,
          `${pl.rows[3][0]} ($${unitCosts[3]}$ ${pl.costUnit}/${pl.itemUnit})`,
        ],
        sol: `Chia chi phí $1$ ca cho số ${pl.itemUnit} đạt chuẩn của từng thiết bị:\n` +
          pl.rows.map((r, i) => `• ${r[0]}: $${r[3]} / ${netOutputs[i]} = ${unitCosts[i]}$ (${pl.costUnit}/${pl.itemUnit})`).join('\n') +
          `\nVậy **${pl.rows[1][0]}** tiết kiệm chi phí đơn vị nhất (**$${unitCosts[1]}$ ${pl.costUnit}/${pl.itemUnit}**).`,
        tip: 'Đơn giá thực tế = Tổng chi phí ca $\\div$ Sản lượng **ĐẠT CHUẨN** (không chia cho sản lượng thô)!',
        b: 0.3,
      },
      {
        cog: 'VAN_DUNG',
        q: `Nhà máy cần giao gấp ít nhất **$${pair23Net - 20}$ ${pl.itemUnit} đạt chuẩn** ngay trong đúng $1$ ca ($8$ giờ) nhưng chỉ có tối đa $2$ nhân sự vận hành (chỉ được bật **đúng $2$ thiết bị**). Cặp thiết bị duy nhất đáp ứng đủ sản lượng và tổng chi phí vận hành của cặp đó là:`,
        ok: `${pl.rows[1][0]} và ${pl.rows[2][0]} (tổng chi phí $${pair23Cost}$ ${pl.costUnit})`,
        bad: [
          `${pl.rows[0][0]} và ${pl.rows[2][0]} (tổng chi phí $${pl.rows[0][3] + pl.rows[2][3]}$ ${pl.costUnit})`,
          `${pl.rows[0][0]} và ${pl.rows[1][0]} (tổng chi phí $${pl.rows[0][3] + pl.rows[1][3]}$ ${pl.costUnit})`,
          `${pl.rows[2][0]} và ${pl.rows[3][0]} (tổng chi phí $${pl.rows[2][3] + pl.rows[3][3]}$ ${pl.costUnit})`,
        ],
        sol: `Đối chiếu tổng sản lượng đạt chuẩn của các cặp $2$ thiết bị lớn nhất:\n• ${pl.rows[1][0]} + ${pl.rows[2][0]}: $${netOutputs[1]} + ${netOutputs[2]} = ${pair23Net} \\ge ${pair23Net - 20}$ (Đạt!)\n• Cặp lớn nhì (${pl.rows[0][0]} + ${pl.rows[2][0]}): $${netOutputs[0]} + ${netOutputs[2]} = ${netOutputs[0] + netOutputs[2]} < ${pair23Net - 20}$ (Thiếu!).\nTổng chi phí vận hành cặp **${pl.rows[1][0]} và ${pl.rows[2][0]}** $= ${pl.rows[1][3]} + ${pl.rows[2][3]} = \\mathbf{${pair23Cost}}$ (${pl.costUnit}).`,
        tip: 'Tận dụng ngay 4 con số sản lượng đạt chuẩn đã tính ở câu 100 để ghép 2 số lớn nhất kiểm tra điều kiện ngưỡng!',
        b: 0.6,
      },
    ],
  }
}

// =========================================================================
// 4. PHẦN 3.2 · SUY LUẬN KHOA HỌC (CÂU 103–120 · 6 MÔN × 3 CÂU × 5 ĐỀ = 90 CÂU ĐỘC LẬP)
// Phủ trọn: Vật lí (103–105) · Hóa học (106–108) · Sinh học (109–111) ·
//           Lịch sử (112–114) · Địa lí (115–117) · Kinh tế – Pháp luật (118–120)
// =========================================================================

const PHYSICS_CLUSTERS_5: ScienceClusterSeed[] = [
  // Đề 1: Giao thoa sóng cơ mặt nước
  {
    sectionLabel: 'Phần 3.2 · Suy luận Vật lí (103–105)',
    topicTag: 'Suy luận Khoa học · Vật lí (Sóng cơ)',
    stimulusMd:
      '**Đọc ngữ liệu thí nghiệm Vật lí sau và trả lời các câu hỏi từ 103 đến 105:**\n\n' +
      'Trong thí nghiệm khảo sát giao thoa sóng mặt nước, hai nguồn kết hợp $S_1, S_2$ đặt cách nhau $S_1S_2 = 20\\text{ cm}$ dao động điều hòa cùng pha theo phương thẳng đứng với tần số $f = 25\\text{ Hz}$. Quan sát bằng đèn chớp đồng bộ trên mặt nước, học sinh đo được khoảng cách giữa $5$ gợn lồi (cực đại giao thoa) liên tiếp nằm trên đoạn thẳng nối $S_1S_2$ là $8{,}0\\text{ cm}$. Biết tại điểm $M$ trên mặt nước cách $S_1, S_2$ lần lượt $d_1 = 22\\text{ cm}$ và $d_2 = 14\\text{ cm}$ sóng có biên độ cực đại.',
    items: [
      {
        cog: 'BIET',
        q: 'Bước sóng $\\lambda$ và tốc độ truyền sóng $v$ trên mặt nước trong thí nghiệm lần lượt là:',
        ok: '$\\lambda = 4{,}0\\text{ cm}$ và $v = 100\\text{ cm/s}$',
        bad: [
          '$\\lambda = 2{,}0\\text{ cm}$ và $v = 50\\text{ cm/s}$',
          '$\\lambda = 3{,}2\\text{ cm}$ và $v = 80\\text{ cm/s}$',
          '$\\lambda = 1{,}6\\text{ cm}$ và $v = 40\\text{ cm/s}$',
        ],
        sol: 'Trên đoạn nối hai nguồn giao thoa, hai cực đại liên tiếp cách nhau $\\frac{\\lambda}{2}$. Giữa $5$ cực đại liên tiếp có $4$ khoảng $\\Rightarrow 4\\cdot \\frac{\\lambda}{2} = 8{,}0\\text{ cm} \\Rightarrow \\lambda = 4{,}0\\text{ cm}$.\nTốc độ truyền sóng: $v = \\lambda f = 4{,}0 \\times 25 = \\mathbf{100\\text{ cm/s}}$ ($1\\text{ m/s}$).',
        tip: 'Hai bẫy kép sóng cơ: (1) $5$ cực đại có **$4$ khoảng**, và (2) trên đoạn nối hai nguồn, khoảng cách hai cực đại liên tiếp là **$\\lambda/2$** (không phải $\\lambda$)!',
        b: 0.0,
      },
      {
        cog: 'HIEU',
        q: 'Điểm $M$ ($d_1 = 22\\text{ cm},\\; d_2 = 14\\text{ cm}$) thuộc đường cực đại giao thoa bậc mấy tính từ đường trung trực của $S_1S_2$?',
        ok: 'Cực đại bậc 2',
        bad: ['Cực đại bậc 1', 'Cực đại bậc 4', 'Cực đại bậc 3'],
        sol: 'Hai nguồn cùng pha nên điều kiện cực đại là $d_1 - d_2 = k\\lambda$.\nThay số: $22 - 14 = 8\\text{ cm} = k \\cdot 4{,}0 \\Rightarrow k = \\mathbf{2}$ (cực đại bậc $2$).',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Trên đoạn thẳng $S_1S_2$ (không tính hai nguồn $S_1$ và $S_2$), có tất cả bao nhiêu điểm dao động với biên độ cực đại?',
        ok: '$9$ điểm',
        bad: ['$11$ điểm', '$10$ điểm', '$5$ điểm'],
        sol: 'Không tính hai nguồn: $-S_1S_2 < k\\lambda < S_1S_2 \\Leftrightarrow -20 < 4k < 20 \\Leftrightarrow -5 < k < 5$.\nCác giá trị nguyên $k \\in \\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}$ gồm đúng **$9$ điểm**.',
        tip: 'Không tính hai nguồn thì dùng dấu bất đẳng thức ngặt `$<$` (nếu $S_1S_2 / \\lambda = 5$ nguyên thì hai đầu $\\pm 5$ trùng đúng nguồn nên phải loại!).',
        b: 0.5,
      },
    ],
  },

  // Đề 2: Khí lí tưởng trong xi-lanh kín
  {
    sectionLabel: 'Phần 3.2 · Suy luận Vật lí (103–105)',
    topicTag: 'Suy luận Khoa học · Vật lí (Khí lí tưởng)',
    stimulusMd:
      '**Đọc ngữ liệu thí nghiệm Vật lí sau và trả lời các câu hỏi từ 103 đến 105:**\n\n' +
      'Một lượng khí Helium coi là khí lí tưởng được giam kín trong xi-lanh có pít-tông di chuyển không ma sát. Ở trạng thái ban đầu $(1)$, khối khí có thể tích $V_1 = 6{,}0\\text{ L}$, áp suất $p_1 = 1{,}5\\text{ atm}$ và nhiệt độ $t_1 = 27^\\circ\\text{C}$ ($T(\text{K}) = t(^\\circ\\text{C}) + 273$). Người ta thực hiện hai quá trình liên tiếp:\n' +
      '• **Quá trình $(1) \\to (2)$:** Đun nóng đẳng áp khối khí đến nhiệt độ $t_2 = 127^\\circ\\text{C}$.\n' +
      '• **Quá trình $(2) \\to (3)$:** Nén đẳng nhiệt khối khí ở nhiệt độ $t_2$ cho đến khi thể tích giảm về còn $V_3 = 4{,}0\\text{ L}$.',
    items: [
      {
        cog: 'BIET',
        q: 'Nhiệt độ tuyệt đối $T_1$ và $T_2$ theo thang Kelvin của khối khí lần lượt bằng:',
        ok: '$T_1 = 300\\text{ K}$ và $T_2 = 400\\text{ K}$',
        bad: [
          '$T_1 = 27\\text{ K}$ và $T_2 = 127\\text{ K}$',
          '$T_1 = 246\\text{ K}$ và $T_2 = 146\\text{ K}$',
          '$T_1 = 300\\text{ K}$ và $T_2 = 373\\text{ K}$',
        ],
        sol: '$T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = 127 + 273 = \\mathbf{400\\text{ K}}$.',
        b: -0.5,
      },
      {
        cog: 'HIEU',
        q: 'Thể tích $V_2$ của khối khí ngay sau quá trình đun nóng đẳng áp $(1) \\to (2)$ bằng:',
        ok: '$8{,}0\\text{ L}$',
        bad: ['$4{,}5\\text{ L}$', '$12{,}0\\text{ L}$', '$28{,}2\\text{ L}$'],
        sol: 'Áp dụng định luật Charles cho quá trình đẳng áp: $\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\Rightarrow V_2 = V_1 \\cdot \\frac{T_2}{T_1} = 6{,}0 \\cdot \\frac{400}{300} = \\mathbf{8{,}0\\text{ L}}$.',
        tip: 'Tuyệt đối đổi sang Kelvin ($300\\text{ K}, 400\\text{ K}$) trước khi lập tỉ số (nếu chia theo độ C $127/27$ sẽ sập ngay bẫy $28{,}2\\text{ L}$)!',
        b: 0.0,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Áp suất $p_3$ của khối khí ở trạng thái cuối $(3)$ và dấu của công trong quá trình $(1) \\to (2)$ được mô tả đúng bởi nhận định nào?',
        ok: '$p_3 = 3{,}0\\text{ atm}$; trong quá trình $(1) \\to (2)$ khí dãn nở nên sinh công ra ngoài.',
        bad: [
          '$p_3 = 2{,}0\\text{ atm}$; trong quá trình $(1) \\to (2)$ khí nhận công từ bên ngoài.',
          '$p_3 = 3{,}0\\text{ atm}$; trong quá trình $(1) \\to (2)$ thể tích không đổi nên công bằng 0.',
          '$p_3 = 0{,}75\\text{ atm}$; trong quá trình $(1) \\to (2)$ nội năng khối khí giảm.',
        ],
        sol: 'Quá trình $(2) \\to (3)$ đẳng nhiệt ($p_2 = p_1 = 1{,}5\\text{ atm},\\; V_2 = 8{,}0\\text{ L}$): theo định luật Boyle $p_2 V_2 = p_3 V_3 \\Rightarrow p_3 = \\frac{1{,}5 \\times 8{,}0}{4{,}0} = \\mathbf{3{,}0\\text{ atm}}$. Ở $(1) \\to (2)$, $V$ tăng từ $6\\text{ L}$ lên $8\\text{ L}$ nên khí đẩy pít-tông **sinh công**.',
        b: 0.4,
      },
    ],
  },

  // Đề 3: Cảm ứng điện từ Faraday
  {
    sectionLabel: 'Phần 3.2 · Suy luận Vật lí (103–105)',
    topicTag: 'Suy luận Khoa học · Vật lí (Cảm ứng điện từ)',
    stimulusMd:
      '**Đọc ngữ liệu thí nghiệm Vật lí sau và trả lời các câu hỏi từ 103 đến 105:**\n\n' +
      'Một khung dây dẫn phẳng kín hình vuông gồm $N = 200$ vòng dây, cạnh $a = 10\\text{ cm}$, có tổng điện trở toàn mạch là $R = 4{,}0\\,\\Omega$. Khung dây được đặt cố định trong từ trường đều sao cho các đường sức từ vuông góc với mặt phẳng khung dây ($\\alpha = 0^\\circ$ so với pháp tuyến). Trong khoảng thời gian $\\Delta t = 0{,}20\\text{ s}$, cảm ứng từ $B$ được điều chỉnh tăng đều từ $B_1 = 0{,}10\\text{ T}$ lên $B_2 = 0{,}50\\text{ T}$.',
    items: [
      {
        cog: 'BIET',
        q: 'Độ biến thiên từ thông $\\Delta\\Phi$ qua **một vòng dây** trong khoảng thời gian $\\Delta t = 0{,}20\\text{ s}$ bằng:',
        ok: '$4{,}0 \\times 10^{-3}\\text{ Wb}$',
        bad: [
          '$40\\text{ Wb}$',
          '$0{,}80\\text{ Wb}$',
          '$5{,}0 \\times 10^{-3}\\text{ Wb}$',
        ],
        sol: 'Diện tích $1$ vòng dây: $S = a^2 = (0{,}10\\text{ m})^2 = 0{,}01\\text{ m}^2$.\nĐộ biến thiên từ thông qua $1$ vòng: $\\Delta\\Phi_1 = (B_2 - B_1)S\\cos 0^\\circ = (0{,}50 - 0{,}10) \\times 0{,}01 = \\mathbf{4{,}0 \\times 10^{-3}\\text{ Wb}}$.',
        tip: 'Nhớ đổi cạnh $10\\text{ cm} = 0{,}10\\text{ m} \\Rightarrow S = 10^{-2}\\text{ m}^2$ (rất nhiều bạn chỉ chia $100$ thay vì chia $10\\,000$ khi đổi $\\text{cm}^2 \\to \\text{m}^2$)!',
        b: -0.1,
      },
      {
        cog: 'HIEU',
        q: 'Độ lớn suất điện động cảm ứng $e_c$ và cường độ dòng điện cảm ứng $I_c$ chạy trong khung dây lần lượt là:',
        ok: '$e_c = 4{,}0\\text{ V}$ và $I_c = 1{,}0\\text{ A}$',
        bad: [
          '$e_c = 0{,}02\\text{ V}$ và $I_c = 0{,}005\\text{ A}$',
          '$e_c = 4{,}0\\text{ V}$ và $I_c = 16\\text{ A}$',
          '$e_c = 2{,}0\\text{ V}$ và $I_c = 0{,}5\\text{ A}$',
        ],
        sol: 'Theo định luật Faraday cho cuộn $N = 200$ vòng:\n$$|e_c| = N\\frac{\\Delta\\Phi_1}{\\Delta t} = 200 \\times \\frac{4{,}0 \\times 10^{-3}}{0{,}20} = \\mathbf{4{,}0\\text{ V}}$$\nCường độ dòng điện cảm ứng: $I_c = \\frac{|e_c|}{R} = \\frac{4{,}0}{4{,}0} = \\mathbf{1{,}0\\text{ A}}$.',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Theo định luật Lenz, từ trường cảm ứng $\\vec{B}_c$ do dòng điện cảm ứng sinh ra có chiều như thế nào và nhiệt lượng tỏa ra trên khung dây trong $0{,}20\\text{ s}$ đó bằng bao nhiêu?',
        ok: '$\\vec{B}_c$ ngược chiều với từ trường ngoài $\\vec{B}$; nhiệt lượng tỏa ra là $0{,}80\\text{ J}$.',
        bad: [
          '$\\vec{B}_c$ cùng chiều với từ trường ngoài $\\vec{B}$; nhiệt lượng tỏa ra là $0{,}80\\text{ J}$.',
          '$\\vec{B}_c$ ngược chiều với từ trường ngoài $\\vec{B}$; nhiệt lượng tỏa ra là $3{,}2\\text{ J}$.',
          '$\\vec{B}_c$ vuông góc với từ trường ngoài $\\vec{B}$; nhiệt lượng tỏa ra là $0{,}40\\text{ J}$.',
        ],
        sol: '• Vì từ thông ngoài đang **tăng** ($0{,}10\\text{ T} \\to 0{,}50\\text{ T}$), theo định luật Lenz từ trường cảm ứng $\\vec{B}_c$ phải **ngược chiều** $\\vec{B}$ để chống lại sự tăng từ thông.\n• Nhiệt lượng Joule-Lenz: $Q = I_c^2 R \\Delta t = 1{,}0^2 \\times 4{,}0 \\times 0{,}20 = \\mathbf{0{,}80\\text{ J}}$.',
        tip: 'Quy tắc Lenz 4 chữ: **"Tăng – Ngược, Giảm – Cùng"**!',
        b: 0.5,
      },
    ],
  },

  // Đề 4: Phóng xạ Y học hạt nhân I-131
  {
    sectionLabel: 'Phần 3.2 · Suy luận Vật lí (103–105)',
    topicTag: 'Suy luận Khoa học · Vật lí (Hạt nhân & Phóng xạ)',
    stimulusMd:
      '**Đọc ngữ liệu Vật lí hạt nhân sau và trả lời các câu hỏi từ 103 đến 105:**\n\n' +
      'Đồng vị phóng xạ Iodine $^{131}_{53}\\text{I}$ được sử dụng rộng rãi trong chẩn đoán và điều trị bệnh lí tuyến giáp. Hạt nhân $^{131}_{53}\\text{I}$ phân rã phóng xạ $\\beta^-$ (phát ra hạt electron $^0_{-1}e$ kèm phản neutrino) tạo thành hạt nhân Xenon bền ($\\text{Xe}$) với chu kỳ bán rã $T = 8{,}0\\text{ ngày}$. Một phòng y học hạt nhân nhận một lọ dược chất chứa $m_0 = 64\\text{ mg}$ đồng vị $^{131}_{53}\\text{I}$ nguyên chất tại thời điểm $t = 0$.',
    items: [
      {
        cog: 'BIET',
        q: 'Hạt nhân con $\\text{Xe}$ sinh ra sau phân rã $\\beta^-$ của $^{131}_{53}\\text{I}$ có số khối $A$ và số hiệu nguyên tử $Z$ lần lượt là:',
        ok: '$A = 131$ và $Z = 54$ ($^{131}_{54}\\text{Xe}$)',
        bad: [
          '$A = 131$ và $Z = 52$ ($^{131}_{52}\\text{Xe}$)',
          '$A = 127$ và $Z = 51$ ($^{127}_{51}\\text{Xe}$)',
          '$A = 130$ và $Z = 53$ ($^{130}_{53}\\text{Xe}$)',
        ],
        sol: 'Phương trình phân rã: $^{131}_{53}\\text{I} \\to {}^{A}_{Z}\\text{Xe} + {}^{0}_{-1}e$. Bảo toàn số nucleon: $A = 131 - 0 = 131$; bảo toàn điện tích: $Z = 53 - (-1) = \\mathbf{54}$.',
        b: -0.3,
      },
      {
        cog: 'HIEU',
        q: 'Sau thời gian $t = 24\\text{ ngày}$ bảo quản, khối lượng đồng vị $^{131}_{53}\\text{I}$ còn lại chưa phân rã trong lọ bằng:',
        ok: '$8{,}0\\text{ mg}$',
        bad: ['$16\\text{ mg}$', '$56\\text{ mg}$', '$21{,}3\\text{ mg}$'],
        sol: 'Số chu kỳ bán rã đã trôi qua: $\\frac{t}{T} = \\frac{24}{8{,}0} = 3$.\nKhối lượng còn lại: $m = m_0 \\cdot 2^{-t/T} = 64 \\cdot 2^{-3} = \\frac{64}{8} = \\mathbf{8{,}0\\text{ mg}}$.',
        tip: 'Phân biệt kỹ đề hỏi khối lượng **CÒN LẠI** ($8\\text{ mg}$) hay khối lượng **ĐÃ BỊ PHÂN RÃ** ($64 - 8 = 56\\text{ mg}$)!',
        b: 0.0,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Tại thời điểm mà tỉ số giữa **số hạt nhân $\\text{Xe}$ đã tạo thành** và **số hạt nhân $^{131}_{53}\\text{I}$ còn lại** trong lọ bằng $15$, thời gian bảo quản $t$ đã trôi qua là:',
        ok: '$32\\text{ ngày}$',
        bad: ['$120\\text{ ngày}$', '$24\\text{ ngày}$', '$40\\text{ ngày}$'],
        sol: 'Ta có $\\frac{N_{\\text{Xe}}}{N_{\\text{I còn}}} = \\frac{\\Delta N}{N} = \\frac{N_0(1 - 2^{-t/T})}{N_0 \\cdot 2^{-t/T}} = 2^{t/T} - 1 = 15 \\Leftrightarrow 2^{t/T} = 16 = 2^4 \\Leftrightarrow \\frac{t}{T} = 4 \\Rightarrow t = 4 \\times 8{,}0 = \\mathbf{32\\text{ ngày}}$.',
        tip: 'Công thức vàng hạt con / hạt mẹ còn lại: $\\frac{N_{\\text{con}}}{N_{\\text{mẹ}}} = 2^{t/T} - 1$!',
        b: 0.5,
      },
    ],
  },

  // Đề 5: Nhiệt lượng kế & Nhiệt dung riêng
  {
    sectionLabel: 'Phần 3.2 · Suy luận Vật lí (103–105)',
    topicTag: 'Suy luận Khoa học · Vật lí (Nhiệt học)',
    stimulusMd:
      '**Đọc ngữ liệu thí nghiệm Vật lí sau và trả lời các câu hỏi từ 103 đến 105:**\n\n' +
      'Để xác định nhiệt dung riêng của một mẫu hợp kim mới, học sinh nung nóng quả cầu hợp kim có khối lượng $m_1 = 0{,}50\\text{ kg}$ đến nhiệt độ ổn định $t_1 = 120^\\circ\\text{C}$, rồi thả nhanh vào bình nhiệt lượng kế cách nhiệt chứa $m_2 = 0{,}50\\text{ kg}$ nước nguyên chất đang ở nhiệt độ $t_2 = 20^\\circ\\text{C}$. Bỏ qua sự trao đổi nhiệt với vỏ bình và môi trường ngoài; lấy nhiệt dung riêng của nước là $c_{\\text{nước}} = 4200\\text{ J/(kg}\\cdot\\text{K)}$. Khi hệ đạt trạng thái cân bằng nhiệt, cảm biến ghi nhận nhiệt độ chung của nước và quả cầu là $t_{\\text{cb}} = 30^\\circ\\text{C}$.',
    items: [
      {
        cog: 'BIET',
        q: 'Nhiệt lượng $Q_{\\text{thu}}$ mà $0{,}50\\text{ kg}$ nước trong bình đã thu vào để tăng nhiệt độ từ $20^\\circ\\text{C}$ lên $30^\\circ\\text{C}$ là:',
        ok: '$21\\,000\\text{ J}$ ($21\\text{ kJ}$)',
        bad: [
          '$42\\,000\\text{ J}$ ($42\\text{ kJ}$)',
          '$63\\,000\\text{ J}$ ($63\\text{ kJ}$)',
          '$10\\,500\\text{ J}$ ($10{,}5\\text{ kJ}$)',
        ],
        sol: '$Q_{\\text{thu}} = m_2 c_{\\text{nước}} (t_{\\text{cb}} - t_2) = 0{,}50 \\times 4200 \\times (30 - 20) = \\mathbf{21\\,000\\text{ J}}$.',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Nhiệt dung riêng $c_1$ của mẫu hợp kim đo được từ thí nghiệm trên bằng:',
        ok: '$467\\text{ J/(kg}\\cdot\\text{K)}$ (xấp xỉ $\\frac{1400}{3}\\text{ J/(kg}\\cdot\\text{K)}$)',
        bad: [
          '$350\\text{ J/(kg}\\cdot\\text{K)}$',
          '$933\\text{ J/(kg}\\cdot\\text{K)}$',
          '$4200\\text{ J/(kg}\\cdot\\text{K)}$',
        ],
        sol: 'Phương trình cân bằng nhiệt: $Q_{\\text{tỏa}} = Q_{\\text{thu}} \\Leftrightarrow m_1 c_1 (t_1 - t_{\\text{cb}}) = 21\\,000$.\nThay số: $0{,}50 \\cdot c_1 \\cdot (120 - 30) = 45 c_1 = 21\\,000 \\Rightarrow c_1 = \\frac{21\\,000}{45} = \\frac{1400}{3} \\approx \\mathbf{467\\text{ J/(kg}\\cdot\\text{K)}}$.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Trong thực tế, nếu vỏ bình nhiệt lượng kế cũng hấp thụ một phần nhiệt nhỏ mà học sinh lại bỏ qua trong công thức tính, thì giá trị $c_1$ học sinh tính ra theo công thức trên sẽ bị sai lệch thế nào so với giá trị thực $c_{\\text{thực}}$ của hợp kim?',
        ok: 'Nhỏ hơn giá trị thực ($c_1 < c_{\\text{thực}}$), vì tổng nhiệt lượng thực tế hợp kim tỏa ra lớn hơn $Q_{\\text{nước thu}}$.',
        bad: [
          'Lớn hơn giá trị thực ($c_1 > c_{\\text{thực}}$), vì nước tăng nhiệt độ nhiều hơn thực tế.',
          'Hoàn toàn không thay đổi vì khối lượng nước bằng khối lượng hợp kim.',
          'Tăng gấp đôi giá trị thực do nhiệt dung của vỏ bình âm.',
        ],
        sol: 'Thực tế $Q_{\\text{tỏa thực}} = Q_{\\text{nước}} + Q_{\\text{bình}} > Q_{\\text{nước}}$. Khi học sinh chỉ lấy tử số là $Q_{\\text{nước}}$ (nhỏ hơn nhiệt thực tế tỏa ra) chia cho $m_1(t_1 - t_{\\text{cb}})$, kết quả $c_1$ tính được bị **nhỏ hơn giá trị thực $c_{\\text{thực}}$**.',
        tip: 'Câu đánh giá sai số thực nghiệm chuẩn tư duy V-ACT: Bỏ qua $Q_{\\text{hao phí}}$ ở vế thu làm tử số $Q_{\\text{thu tính}}$ bị thiếu hụt $\\Rightarrow c_{\\text{đo}} < c_{\\text{thực}}$!',
        b: 0.6,
      },
    ],
  },
]

const CHEMISTRY_CLUSTERS_5: ScienceClusterSeed[] = [
  // Đề 1: Động học bậc phản ứng
  {
    sectionLabel: 'Phần 3.2 · Suy luận Hóa học (106–108)',
    topicTag: 'Suy luận Khoa học · Hóa học (Động học phản ứng)',
    stimulusMd:
      '**Đọc ngữ liệu thực nghiệm Hóa học sau và trả lời các câu hỏi từ 106 đến 108:**\n\n' +
      'Để xác định biểu thức định luật tốc độ dạng $v = k[\\text{NO}]^m[\\text{H}_2]^n$ của phản ứng khí $2\\text{NO}(g) + 2\\text{H}_2(g) \\to \\text{N}_2(g) + 2\\text{H}_2\\text{O}(g)$ ở $800^\\circ\\text{C}$, nhóm nghiên cứu đo tốc độ ban đầu $v_0$ trong $3$ thí nghiệm:\n' +
      '• **TN1:** $[\\text{NO}] = 0{,}10\\text{ M}$, $[\\text{H}_2] = 0{,}10\\text{ M}$ $\\Rightarrow v_1 = 1{,}2 \\times 10^{-3}\\text{ M/s}$.\n' +
      '• **TN2:** $[\\text{NO}] = 0{,}20\\text{ M}$, $[\\text{H}_2] = 0{,}10\\text{ M}$ $\\Rightarrow v_2 = 4{,}8 \\times 10^{-3}\\text{ M/s}$.\n' +
      '• **TN3:** $[\\text{NO}] = 0{,}20\\text{ M}$, $[\\text{H}_2] = 0{,}30\\text{ M}$ $\\Rightarrow v_3 = 1{,}44 \\times 10^{-2}\\text{ M/s}$.',
    items: [
      {
        cog: 'HIEU',
        q: 'Giá trị bậc riêng phần $m$ (theo $\\text{NO}$) và $n$ (theo $\\text{H}_2$) của phản ứng trên lần lượt là:',
        ok: '$m = 2$ và $n = 1$',
        bad: ['$m = 2$ và $n = 2$', '$m = 1$ và $n = 2$', '$m = 1$ và $n = 1$'],
        sol: '• So sánh TN2 và TN1 (giữ $[\\text{H}_2] = 0{,}10\\text{ M}$): $[\\text{NO}]$ tăng $2$ lần thì $v$ tăng $\\frac{4{,}8}{1{,}2} = 4 = 2^2$ lần $\\Rightarrow m = 2$.\n• So sánh TN3 và TN2 (giữ $[\\text{NO}] = 0{,}20\\text{ M}$): $[\\text{H}_2]$ tăng $3$ lần thì $v$ tăng $\\frac{14{,}4}{4{,}8} = 3 = 3^1$ lần $\\Rightarrow n = 1$.',
        tip: 'Bậc phản ứng thực nghiệm $n = 1$ khác với hệ số tỉ lượng $2$ trước $\\text{H}_2$ — chứng tỏ phản ứng diễn ra qua nhiều giai đoạn sơ cấp!',
        b: 0.1,
      },
      {
        cog: 'HIEU',
        q: 'Giá trị hằng số tốc độ $k$ của phản ứng ở $800^\\circ\\text{C}$ là:',
        ok: '$k = 1{,}2\\text{ M}^{-2}\\cdot\\text{s}^{-1}$',
        bad: [
          '$k = 0{,}12\\text{ M}^{-2}\\cdot\\text{s}^{-1}$',
          '$k = 12\\text{ M}^{-2}\\cdot\\text{s}^{-1}$',
          '$k = 1{,}2 \\times 10^{-3}\\text{ M}^{-1}\\cdot\\text{s}^{-1}$',
        ],
        sol: 'Thay dữ liệu TN1 vào $v_1 = k[\\text{NO}]^2[\\text{H}_2]^1$: $1{,}2 \\times 10^{-3} = k \\cdot (0{,}10)^2 \\cdot (0{,}10) = 10^{-3}k \\Rightarrow k = \\mathbf{1{,}2\\text{ M}^{-2}\\cdot\\text{s}^{-1}}$.',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Ở cùng nhiệt độ $800^\\circ\\text{C}$, nếu trộn hỗn hợp ban đầu có $[\\text{NO}] = 0{,}30\\text{ M}$ và $[\\text{H}_2] = 0{,}20\\text{ M}$ thì tốc độ ban đầu của phản ứng bằng:',
        ok: '$2{,}16 \\times 10^{-2}\\text{ M/s}$',
        bad: [
          '$1{,}44 \\times 10^{-2}\\text{ M/s}$',
          '$7{,}20 \\times 10^{-3}\\text{ M/s}$',
          '$4{,}32 \\times 10^{-2}\\text{ M/s}$',
        ],
        sol: '$v_0 = 1{,}2 \\times (0{,}30)^2 \\times (0{,}20) = 1{,}2 \\times 0{,}09 \\times 0{,}20 = \\mathbf{2{,}16 \\times 10^{-2}\\text{ M/s}}$.',
        b: 0.4,
      },
    ],
  },

  // Đề 2: Cân bằng tổng hợp Ammonia Haber-Bosch
  {
    sectionLabel: 'Phần 3.2 · Suy luận Hóa học (106–108)',
    topicTag: 'Suy luận Khoa học · Hóa học (Cân bằng hóa học)',
    stimulusMd:
      '**Đọc ngữ liệu Hóa học sau và trả lời các câu hỏi từ 106 đến 108:**\n\n' +
      'Trong công nghiệp, khí Ammonia được tổng hợp theo phương trình thuận nghịch:\n' +
      '$$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\quad \\Delta_r H^\\circ_{298} = -91{,}8\\text{ kJ}$$\n' +
      'Trong một bình kín dung tích không đổi $V = 2{,}0\\text{ L}$ có xúc tác $\\text{Fe}$, người ta nạp vào $2{,}0\\text{ mol }\\text{N}_2$ và $6{,}0\\text{ mol }\\text{H}_2$, rồi giữ nhiệt độ không đổi ở $450^\\circ\\text{C}$. Khi hệ đạt trạng thái cân bằng hóa học, đo được trong bình có $1{,}6\\text{ mol }\\text{NH}_3$.',
    items: [
      {
        cog: 'BIET',
        q: 'Theo nguyên lí chuyển dịch cân bằng Le Chatelier, cặp tác động nào sau đây đều làm cân bằng trên chuyển dịch theo **chiều thuận** (tăng hiệu suất tạo $\\text{NH}_3$)?',
        ok: 'Tăng áp suất chung của hệ và giảm nhiệt độ hợp lí (vừa đủ giữ tốc độ xúc tác).',
        bad: [
          'Giảm áp suất chung của hệ và tăng nhiệt độ lên trên 900°C.',
          'Thêm lượng bột xúc tác sắt (Fe) nhiều gấp đôi ở thể tích không đổi.',
          'Bơm thêm khí trơ Argon vào bình ở điều kiện thể tích không đổi.',
        ],
        sol: 'Chiều thuận có $\\Delta n_{\\text{khí}} = 2 - (1 + 3) = -2 < 0$ (giảm số mol khí) và tỏa nhiệt ($\\Delta_r H < 0$) $\\Rightarrow$ **tăng áp suất** và **hạ nhiệt độ** giúp cân bằng dịch theo chiều thuận. (Xúc tác chỉ tăng tốc độ đạt cân bằng, không làm chuyển dịch cân bằng!).',
        b: -0.2,
      },
      {
        cog: 'HIEU',
        q: 'Hiệu suất $H\\%$ của phản ứng tổng hợp $\\text{NH}_3$ tại trạng thái cân bằng trong thí nghiệm trên bằng:',
        ok: '$40\\%$',
        bad: ['$80\\%$', '$20\\%$', '$26{,}7\\%$'],
        sol: 'Tỉ lệ ban đầu $\\frac{n_{\\text{N}_2}}{1} = 2{,}0 = \\frac{n_{\\text{H}_2}}{3} = \\frac{6{,}0}{3}$ (vừa đủ tỉ lượng). Tạo ra $1{,}6\\text{ mol }\\text{NH}_3 \\Rightarrow n_{\\text{N}_2\\text{ pư}} = \\frac{1{,}6}{2} = 0{,}8\\text{ mol}$.\nHiệu suất: $H = \\frac{0{,}8}{2{,}0} \\times 100\\% = \\mathbf{40\\%}$.',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Nồng độ mol tại cân bằng của $\\text{N}_2$, $\\text{H}_2$ và $\\text{NH}_3$ trong bình $2{,}0\\text{ L}$ lần lượt bằng:',
        ok: '$[\\text{N}_2] = 0{,}6\\text{ M};\\; [\\text{H}_2] = 1{,}8\\text{ M};\\; [\\text{NH}_3] = 0{,}8\\text{ M}$',
        bad: [
          '$[\\text{N}_2] = 1{,}2\\text{ M};\\; [\\text{H}_2] = 3{,}6\\text{ M};\\; [\\text{NH}_3] = 1{,}6\\text{ M}$',
          '$[\\text{N}_2] = 0{,}8\\text{ M};\\; [\\text{H}_2] = 2{,}4\\text{ M};\\; [\\text{NH}_3] = 0{,}8\\text{ M}$',
          '$[\\text{N}_2] = 0{,}6\\text{ M};\\; [\\text{H}_2] = 2{,}6\\text{ M};\\; [\\text{NH}_3] = 0{,}8\\text{ M}$',
        ],
        sol: 'Số mol tại cân bằng: $n_{\\text{N}_2} = 2{,}0 - 0{,}8 = 1{,}2\\text{ mol}$; $n_{\\text{H}_2} = 6{,}0 - 3\\times 0{,}8 = 3{,}6\\text{ mol}$; $n_{\\text{NH}_3} = 1{,}6\\text{ mol}$.\nChia cho thể tích bình $V = 2{,}0\\text{ L}$: $[\\text{N}_2] = 0{,}6\\text{ M},\\; [\\text{H}_2] = 1{,}8\\text{ M},\\; [\\text{NH}_3] = \\mathbf{0{,}8\\text{ M}}$.',
        tip: 'Bẫy cực lớn khi tính $K_c$: Quên chia số mol cho thể tích bình $V = 2{,}0\\text{ L}$!',
        b: 0.4,
      },
    ],
  },

  // Đề 3: Pin điện hóa Galvani Zn - Cu
  {
    sectionLabel: 'Phần 3.2 · Suy luận Hóa học (106–108)',
    topicTag: 'Suy luận Khoa học · Hóa học (Pin điện hóa Galvani)',
    stimulusMd:
      '**Đọc ngữ liệu Hóa học sau và trả lời các câu hỏi từ 106 đến 108:**\n\n' +
      'Học sinh lắp một pin điện hóa Galvani $\\text{Zn}-\\text{Cu}$ ở điều kiện chuẩn gồm: thanh kẽm nhúng trong dung dịch $\\text{ZnSO}_4\\ 1\\text{ M}$, thanh đồng nhúng trong dung dịch $\\text{CuSO}_4\\ 1\\text{ M}$, hai dung dịch nối với nhau qua cầu muối chứa $\\text{KCl}$ bão hòa. Cho thế điện cực chuẩn $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0{,}76\\text{ V}$, $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0{,}34\\text{ V}$; nguyên tử khối $\\text{Zn} = 65$, $\\text{Cu} = 64$.',
    items: [
      {
        cog: 'BIET',
        q: 'Sức điện động chuẩn $E^\\circ_{\\text{pin}}$ của pin $\\text{Zn}-\\text{Cu}$ và vai trò các điện cực là:',
        ok: '$E^\\circ_{\\text{pin}} = 1{,}10\\text{ V}$; thanh $\\text{Zn}$ là anode (cực âm), thanh $\\text{Cu}$ là cathode (cực dương).',
        bad: [
          '$E^\\circ_{\\text{pin}} = -0{,}42\\text{ V}$; thanh $\\text{Zn}$ là cathode, thanh $\\text{Cu}$ là anode.',
          '$E^\\circ_{\\text{pin}} = 1{,}10\\text{ V}$; thanh $\\text{Zn}$ là cathode (cực âm), thanh $\\text{Cu}$ là anode (cực dương).',
          '$E^\\circ_{\\text{pin}} = 0{,}42\\text{ V}$; thanh $\\text{Zn}$ là anode, thanh $\\text{Cu}$ là cathode.',
        ],
        sol: '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = (+0{,}34) - (-0{,}76) = \\mathbf{1{,}10\\text{ V}}$. Trong pin Galvani, kim loại mạnh hơn ($\\text{Zn}$) bị oxi hóa nên đóng vai trò **anode (cực âm)**, $\\text{Cu}$ là **cathode (cực dương)**.',
        b: -0.2,
      },
      {
        cog: 'HIEU',
        q: 'Khi pin phóng điện qua mạch ngoài, các ion trong cầu muối $\\text{KCl}$ di chuyển như thế nào để duy trì tính trung hòa điện của hai dung dịch?',
        ok: 'Ion $\\text{Cl}^-$ di chuyển sang cốc $\\text{ZnSO}_4$ (anode); ion $\\text{K}^+$ di chuyển sang cốc $\\text{CuSO}_4$ (cathode).',
        bad: [
          'Ion $\\text{K}^+$ di chuyển sang cốc $\\text{ZnSO}_4$; ion $\\text{Cl}^-$ di chuyển sang cốc $\\text{CuSO}_4$.',
          'Các electron tự do bơi trực tiếp xuyên qua cầu muối từ $\\text{Zn}$ sang $\\text{Cu}$.',
          'Cả hai ion $\\text{K}^+$ và $\\text{Cl}^-$ đều di chuyển cùng chiều về phía thanh $\\text{Zn}$.',
        ],
        sol: 'Ở cốc anode, $\\text{Zn} \\to \\text{Zn}^{2+} + 2e$ làm dư điện tích dương $\\Rightarrow$ hút anion **$\\text{Cl}^-$** từ cầu muối sang. Ở cốc cathode, $\\text{Cu}^{2+} + 2e \\to \\text{Cu}$ làm hụt ion dương $\\Rightarrow$ hút cation **$\\text{K}^+$** sang.',
        tip: 'Mẹo nhớ 2 chữ tiếng Anh: **A**nion về **A**node · **C**ation về **C**athode (luôn đúng cho cả pin điện lẫn bình điện phân)!',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Sau một thời gian pin hoạt động, lấy hai thanh kim loại ra sấy khô cân lại thấy khối lượng thanh $\\text{Zn}$ giảm đi $1{,}30\\text{ gam}$. Bỏ qua các phản ứng phụ, khối lượng thanh $\\text{Cu}$ đã tăng thêm bao nhiêu gam?',
        ok: '$1{,}28\\text{ gam}$',
        bad: ['$1{,}30\\text{ gam}$', '$0{,}64\\text{ gam}$', '$2{,}56\\text{ gam}$'],
        sol: 'Số mol $\\text{Zn}$ tan ra: $n_{\\text{Zn}} = \\frac{1{,}30}{65} = 0{,}02\\text{ mol}$. Bảo toàn electron: $n_{\\text{Cu bám}} = n_{\\text{Zn tan}} = 0{,}02\\text{ mol} \\Rightarrow m_{\\text{Cu tăng}} = 0{,}02 \\times 64 = \\mathbf{1{,}28\\text{ gam}}$.',
        b: 0.4,
      },
    ],
  },

  // Đề 4: Chuẩn độ Acid - Base xác định nồng độ giấm ăn
  {
    sectionLabel: 'Phần 3.2 · Suy luận Hóa học (106–108)',
    topicTag: 'Suy luận Khoa học · Hóa học (Chuẩn độ Acid – Base)',
    stimulusMd:
      '**Đọc ngữ liệu thực hành Hóa phân tích sau và trả lời các câu hỏi từ 106 đến 108:**\n\n' +
      'Để kiểm định nồng độ acetic acid ($\\text{CH}_3\\text{COOH}$, $M = 60\\text{ g/mol}$) trong một mẫu giấm ăn thương mại (khối lượng riêng $D = 1{,}05\\text{ g/mL}$), học sinh hút chính xác $10{,}0\\text{ mL}$ giấm gốc pha loãng bằng nước cất thành $100{,}0\\text{ mL}$ dung dịch $X$. Sau đó lấy $20{,}0\\text{ mL}$ dung dịch $X$ cho vào bình tam giác, nhỏ $2$ giọt phenolphthalein và chuẩn độ bằng dung dịch chuẩn $\\text{NaOH } 0{,}100\\text{ M}$ trên burette. Thể tích $\\text{NaOH}$ đọc được ở $3$ lần chuẩn độ lặp lại lần lượt là $14{,}9\\text{ mL}$, $15{,}0\\text{ mL}$ và $15{,}1\\text{ mL}$.',
    items: [
      {
        cog: 'BIET',
        q: 'Dấu hiệu nhận biết điểm kết thúc chuẩn độ trong bình tam giác và thể tích $\\text{NaOH}$ trung bình dùng để tính toán là:',
        ok: 'Dung dịch chuyển từ không màu sang màu hồng nhạt bền trong khoảng 30 giây; $\\bar{V}_{\\text{NaOH}} = 15{,}0\\text{ mL}$.',
        bad: [
          'Dung dịch chuyển từ màu hồng đậm sang không màu; $\\bar{V}_{\\text{NaOH}} = 15{,}0\\text{ mL}$.',
          'Xuất hiện kết tủa trắng dưới đáy bình tam giác; $\\bar{V}_{\\text{NaOH}} = 45{,}0\\text{ mL}$.',
          'Dung dịch chuyển sang màu xanh quỳ tím; $\\bar{V}_{\\text{NaOH}} = 14{,}9\\text{ mL}$.',
        ],
        sol: 'Phenolphthalein trong môi trường acid ($X$) **không màu**; ngay khi dư 1 giọt $\\text{NaOH}$ tại điểm tương đương, dung dịch chuyển sang **màu hồng nhạt bền ~30s**. Thể tích trung bình: $\\frac{14{,}9 + 15{,}0 + 15{,}1}{3} = 15{,}0\\text{ mL}$.',
        b: -0.3,
      },
      {
        cog: 'HIEU',
        q: 'Nồng độ mol của $\\text{CH}_3\\text{COOH}$ trong dung dịch đã pha loãng $X$ và trong **mẫu giấm ăn gốc ban đầu** lần lượt bằng:',
        ok: 'Trong $X$ là $0{,}075\\text{ M}$; trong giấm gốc là $0{,}75\\text{ M}$.',
        bad: [
          'Trong $X$ là $0{,}075\\text{ M}$; trong giấm gốc là $0{,}075\\text{ M}$.',
          'Trong $X$ là $0{,}150\\text{ M}$; trong giấm gốc là $1{,}50\\text{ M}$.',
          'Trong $X$ là $0{,}75\\text{ M}$; trong giấm gốc là $7{,}50\\text{ M}$.',
        ],
        sol: 'Phản ứng tỉ lệ $1:1$: $C_X \\cdot 20{,}0 = 0{,}100 \\cdot 15{,}0 \\Rightarrow C_X = 0{,}075\\text{ M}$.\nVì giấm gốc được pha loãng $10$ lần ($10{,}0\\text{ mL} \\to 100{,}0\\text{ mL}$) nên $C_{\\text{gốc}} = 10 \\times 0{,}075 = \\mathbf{0{,}75\\text{ M}}$.',
        tip: 'Nhớ nhân hệ số pha loãng $f = \\frac{100}{10} = 10$ khi quy ngược về mẫu gốc!',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Nồng độ phần trăm theo khối lượng ($C\\%$) của $\\text{CH}_3\\text{COOH}$ trong mẫu giấm ăn thương mại trên là bao nhiêu (làm tròn đến $2$ chữ số thập phân)?',
        ok: '$4{,}29\\%$',
        bad: ['$4{,}50\\%$', '$4{,}73\\%$', '$0{,}43\\%$'],
        sol: 'Áp dụng công thức liên hệ $C_M$ và $C\\%$: $C\\% = \\frac{C_M \\cdot M}{10 \\cdot D} = \\frac{0{,}75 \\times 60}{10 \\times 1{,}05} = \\frac{45}{10{,}5} \\approx \\mathbf{4{,}29\\%}$ (đạt chuẩn giấm ăn $4\\% - 5\\%$).',
        b: 0.5,
      },
    ],
  },

  // Đề 5: Ester & Phổ hồng ngoại IR / Khối phổ MS
  {
    sectionLabel: 'Phần 3.2 · Suy luận Hóa học (106–108)',
    topicTag: 'Suy luận Khoa học · Hóa học (Phổ IR/MS & Ester)',
    stimulusMd:
      '**Đọc ngữ liệu phân tích Hóa hữu cơ sau và trả lời các câu hỏi từ 106 đến 108:**\n\n' +
      'Hợp chất hữu cơ mạch hở, đơn chức $E$ (chỉ chứa $\\text{C, H, O}$) có mùi thơm đặc trưng của hoa nhài/trái cây chín. Trên phổ khối lượng (MS) của $E$ xuất hiện peak ion phân tử $[M]^+$ có giá trị $m/z = 88$. Trên phổ hồng ngoại (IR) của $E$ xuất hiện dải hấp thụ rất mạnh ở số sóng $1740\\text{ cm}^{-1}$ (đặc trưng liên kết $\\text{C}=\\text{O}$), **không** có dải hấp thụ rộng ở vùng $3200 - 3600\\text{ cm}^{-1}$ (nhóm $-\\text{OH}$). Đun nóng $8{,}8\\text{ gam}$ chất $E$ với $150\\text{ mL}$ dung dịch $\\text{NaOH } 1{,}0\\text{ M}$ vừa hết phản ứng, cô cạn dung dịch sau phản ứng thu được chất rắn khan gồm muối hữu cơ và $\\text{NaOH}$ dư có tổng khối lượng $10{,}2\\text{ gam}$.',
    items: [
      {
        cog: 'BIET',
        q: 'Từ dữ kiện phổ MS ($M = 88$) và phổ IR (có peak $\\text{C}=\\text{O}$ tại $1740\\text{ cm}^{-1}$, không có peak $-\\text{OH}$), công thức phân tử và nhóm chức của $E$ là:',
        ok: '$\\text{C}_4\\text{H}_8\\text{O}_2$ · Ester no, đơn chức, mạch hở.',
        bad: [
          '$\\text{C}_4\\text{H}_8\\text{O}_2$ · Carboxylic acid no, đơn chức, mạch hở.',
          '$\\text{C}_5\\text{H}_{12}\\text{O}$ · Alcohol no, đơn chức, mạch hở.',
          '$\\text{C}_3\\text{H}_4\\text{O}_3$ · Tạp chức alcohol – aldehyde.',
        ],
        sol: 'Đơn chức có $\\text{C}=\\text{O}$, phản ứng với $\\text{NaOH}$ nhưng không có peak $-\\text{OH}$ ($2500-3600\\text{ cm}^{-1}$) $\\Rightarrow$ $E$ là **ester** (loại carboxylic acid). Với $M = 88 = 14n + 32 \\Rightarrow n = 4$: **$\\text{C}_4\\text{H}_8\\text{O}_2$**.',
        b: -0.2,
      },
      {
        cog: 'HIEU',
        q: 'Công thức cấu tạo và tên gọi danh pháp IUPAC của ester $E$ là:',
        ok: '$\\text{CH}_3\\text{COOC}_2\\text{H}_5$ (ethyl acetate)',
        bad: [
          '$\\text{HCOOC}_3\\text{H}_7$ (propyl formate)',
          '$\\text{C}_2\\text{H}_5\\text{COOCH}_3$ (methyl propanoate)',
          '$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{COOH}$ (butanoic acid)',
        ],
        sol: 'Ta có $n_E = \\frac{8{,}8}{88} = 0{,}10\\text{ mol}$; $n_{\\text{NaOH ban đầu}} = 0{,}15\\text{ mol} \\Rightarrow n_{\\text{NaOH dư}} = 0{,}05\\text{ mol}$ ($m_{\\text{NaOH dư}} = 2{,}0\\text{ g}$).\nKhối lượng muối $R\\text{COONa} = 10{,}2 - 2{,}0 = 8{,}2\\text{ g} \\Rightarrow M_{\\text{muối}} = \\frac{8{,}2}{0{,}10} = 82 \\Rightarrow R + 67 = 82 \\Rightarrow R = 15$ ($-\\text{CH}_3$).\nVậy $E$ là **$\\text{CH}_3\\text{COOC}_2\\text{H}_5$ (ethyl acetate)**.',
        tip: 'Bẫy chất rắn khan: Khi $\\text{NaOH}$ dùng dư ($0{,}15 > 0{,}10$), phải trừ $m_{\\text{NaOH dư}} = 2{,}0\\text{ g}$ khỏi $10{,}2\\text{ g}$ trước khi chia tìm $M_{\\text{muối}}$!',
        b: 0.4,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Khối lượng alcohol nguyên chất thu được từ phản ứng thủy phân hoàn toàn $8{,}8\\text{ gam}$ ester $E$ nói trên bằng:',
        ok: '$4{,}6\\text{ gam}$ ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)',
        bad: [
          '$3{,}2\\text{ gam}$ methanol ($\\text{CH}_3\\text{OH}$)',
          '$6{,}0\\text{ gam}$ propan-1-ol ($\\text{C}_3\\text{H}_7\\text{OH}$)',
          '$4{,}2\\text{ gam}$ ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$)',
        ],
        sol: 'Bảo toàn khối lượng kiểm chứng: $m_E + m_{\\text{NaOH bđ}} = m_{\\text{rắn}} + m_{\\text{alcohol}} \\Rightarrow m_{\\text{alcohol}} = 8{,}8 + 0{,}15\\times 40 - 10{,}2 = \\mathbf{4{,}6\\text{ gam}}$ ($0{,}10\\text{ mol }\\text{C}_2\\text{H}_5\\text{OH},\\; M = 46$).',
        b: 0.3,
      },
    ],
  },
]

const BIOLOGY_CLUSTERS_5: ScienceClusterSeed[] = [
  // Đề 1: Phiên mã - Dịch mã & Đột biến điểm
  {
    sectionLabel: 'Phần 3.2 · Suy luận Sinh học (109–111)',
    topicTag: 'Suy luận Khoa học · Sinh học (Cơ chế Di truyền phân tử)',
    stimulusMd:
      '**Đọc ngữ liệu Sinh học phân tử sau và trả lời các câu hỏi từ 109 đến 111:**\n\n' +
      'Đoạn đầu vùng mã hóa của một gene cấu trúc ở sinh vật nhân sơ có trình tự mạch làm khuôn phiên mã ($3\' \\to 5\'$) gồm $5$ bộ ba liên tiếp như sau:\n' +
      '$$3\'\\text{ – TAC – GGA – CTT – TCA – ACT – }5\'$$\n' +
      'Cho biết bảng mã di truyền trên mARN ($5\' \\to 3\'$): $\\text{AUG}$: fMet (mở đầu); $\\text{CCU, CCC}$: Pro; $\\text{GAA, GAG}$: Glu; $\\text{AGU, AGC}$: Ser; $\\text{UGA, UAA, UAG}$: bộ ba kết thúc (không mã hóa amino acid).',
    items: [
      {
        cog: 'BIET',
        q: 'Trình tự phân tử mARN ($5\' \\to 3\'$) được phiên mã trực tiếp từ đoạn mạch khuôn nêu trên là:',
        ok: '$5\'\\text{ – AUG – CCU – GAA – AGU – UGA – }3\'$',
        bad: [
          '$5\'\\text{ – TAC – GGA – CTT – TCA – ACT – }3\'$',
          '$5\'\\text{ – ATG – CCT – GAA – AGT – TGA – }3\'$',
          '$3\'\\text{ – AUG – CCU – GAA – AGU – UGA – }5\'$',
        ],
        sol: 'Áp dụng nguyên tắc bổ sung mạch khuôn ($3\'\\to 5\'$) sang mARN ($5\'\\to 3\'$): $\\text{A}_{\\text{khuôn}} \\to \\text{U}$, $\\text{T}_{\\text{khuôn}} \\to \\text{A}$, $\\text{G} \\leftrightarrow \\text{C}$ $\\Rightarrow$ **$5\'\\text{ – AUG – CCU – GAA – AGU – UGA – }3\'$**.',
        b: -0.3,
      },
      {
        cog: 'HIEU',
        q: 'Chuỗi polypeptide hoàn chỉnh ban đầu được dịch mã từ đoạn mARN trên (tính cả amino acid mở đầu trước khi cắt) có trình tự và số lượng amino acid là:',
        ok: '4 amino acid: fMet – Pro – Glu – Ser (bộ ba thứ 5 là UGA kết thúc dịch mã).',
        bad: [
          '5 amino acid: fMet – Pro – Glu – Ser – Stop.',
          '3 amino acid: Pro – Glu – Ser.',
          '4 amino acid: fMet – Glu – Pro – Ser.',
        ],
        sol: '$\\text{AUG}$ (fMet) – $\\text{CCU}$ (Pro) – $\\text{GAA}$ (Glu) – $\\text{AGU}$ (Ser) – $\\text{UGA}$ (kết thúc, không mã hóa aa) $\\Rightarrow$ có **$4$ amino acid**.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Một đột biến điểm làm thay thế cặp nucleotide thứ $9$ tính từ đầu $3\'$ trên mạch khuôn: nucleotide **$\\text{T}$ cuối của bộ ba thứ ba ($3\'\\text{-CTT-}5\'$)** bị thay bằng **$\\text{C}$** (trở thành $3\'\\text{-CTC-}5\'$). Đột biến này gây hậu quả gì lên chuỗi polypeptide?',
        ok: 'Đột biến đồng nghĩa (câm): bộ ba mARN đổi từ GAA sang GAG nhưng vẫn mã hóa Glu nên chuỗi polypeptide không đổi.',
        bad: [
          'Đột biến vô nghĩa: xuất hiện sớm bộ ba kết thúc làm chuỗi chỉ còn 2 amino acid.',
          'Đột biến sai nghĩa: amino acid Glu bị thay bằng Ser.',
          'Đột biến lệch khung đọc: toàn bộ các amino acid từ vị trí số 3 trở đi bị thay đổi.',
        ],
        sol: 'Mạch khuôn đổi $3\'\\text{-CTT-}5\' \\to 3\'\\text{-CTC-}5\'$ thì codon mARN đổi từ $5\'\\text{-GAA-}3\' \\to 5\'\\text{-GAG-}3\'$. Theo bảng mã, cả $\\text{GAA}$ và $\\text{GAG}$ đều quy định **Glu** (tính thoái hóa của mã di truyền) $\\Rightarrow$ chuỗi polypeptide không đổi!',
        b: 0.5,
      },
    ],
  },

  // Đề 2: Quang hợp thực vật C3 và C4
  {
    sectionLabel: 'Phần 3.2 · Suy luận Sinh học (109–111)',
    topicTag: 'Suy luận Khoa học · Sinh học (Quang hợp C3 & C4)',
    stimulusMd:
      '**Đọc ngữ liệu Sinh lí thực vật sau và trả lời các câu hỏi từ 109 đến 111:**\n\n' +
      'Trong buồng khí hậu nhân tạo giữ nhiệt độ $35^\\circ\\text{C}$ và ánh sáng mạnh, các nhà sinh lí học trồng riêng hai loài cây nông nghiệp: **Loài X** (lúa nước — thực vật $\\text{C}_3$) và **Loài Y** (ngô — thực vật $\\text{C}_4$), rồi giảm dần nồng độ $\\text{CO}_2$ trong buồng kín để xác định **điểm bù $\\text{CO}_2$** (nồng độ $\\text{CO}_2$ mà tại đó cường độ quang hợp bằng cường độ hô hấp). Kết quả đo cho thấy Loài X ngừng tích lũy chất hữu cơ khi nồng độ $\\text{CO}_2$ giảm xuống mức $50\\text{ ppm}$, trong khi Loài Y vẫn tiếp tục hấp thụ ròng $\\text{CO}_2$ cho tới khi nồng độ giảm xuống tận $5\\text{ ppm}$.',
    items: [
      {
        cog: 'BIET',
        q: 'Tại nồng độ $\\text{CO}_2$ bằng đúng điểm bù $\\text{CO}_2$ của từng loài ($50\\text{ ppm}$ với Loài X; $5\\text{ ppm}$ với Loài Y), mối quan hệ giữa cường độ quang hợp ($I_{\\text{QH}}$) và cường độ hô hấp ($I_{\\text{HH}}$) của cây là:',
        ok: '$I_{\\text{QH}} = I_{\\text{HH}}$ (lượng chất hữu cơ tổng hợp bằng lượng phân giải).',
        bad: [
          '$I_{\\text{QH}} = 0$ và $I_{\\text{HH}} > 0$.',
          '$I_{\\text{QH}} = 2 I_{\\text{HH}}$.',
          'Cả quang hợp lẫn hô hấp của cây đều ngừng hoàn toàn ($I_{\\text{QH}} = I_{\\text{HH}} = 0$).',
        ],
        sol: 'Theo định nghĩa điểm bù $\\text{CO}_2$ (và điểm bù ánh sáng), tại đó $I_{\\text{QH}} = I_{\\text{HH}}$ nên trao đổi $\\text{CO}_2$ ròng với môi trường bằng $0$.',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Đặc điểm sinh hóa nào giúp thực vật $\\text{C}_4$ (Loài Y) có điểm bù $\\text{CO}_2$ cực thấp ($5\\text{ ppm}$) và vượt trội hơn thực vật $\\text{C}_3$ ở nhiệt độ cao $35^\\circ\\text{C}$?',
        ok: 'Có enzyme PEP-carboxylase ái lực rất cao với $\\text{CO}_2$ ở tế bào mô giậu và không xảy ra hô hấp sáng gây thất thoát sản phẩm quang hợp.',
        bad: [
          'Đóng kín hoàn toàn khí khổng cả ngày lẫn đêm như cây xương rồng sa mạc (CAM).',
          'Không sử dụng chu trình Calvin (Rubisco) ở bất kỳ loại tế bào nào trong lá.',
          'Chỉ tiến hành pha sáng mà không cần pha tối cố định carbon.',
        ],
        sol: 'Cây $\\text{C}_4$ cố định $\\text{CO}_2$ sơ cấp bằng enzyme **PEP-carboxylase** có ái lực cao với $\\text{CO}_2$ tại mô giậu rồi bơm $\\text{CO}_2$ tập trung vào tế bào bao bó mạch, triệt tiêu hiện tượng **hô hấp sáng** vốn làm cây $\\text{C}_3$ mất $20-50\\%$ sản phẩm ở nắng nóng.',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Nếu đặt chung một chậu Loài X (lúa $\\text{C}_3$) và một chậu Loài Y (ngô $\\text{C}_4$) khỏe mạnh vào **cùng một buồng kính trong suốt đậy kín hoàn toàn**, chiếu sáng liên tục ở $35^\\circ\\text{C}$ và tưới đủ ẩm, hiện tượng nào sẽ xảy ra sau vài ngày?',
        ok: 'Nồng độ $\\text{CO}_2$ trong buồng giảm xuống dưới $50\\text{ ppm}$ (tiến về $5\\text{ ppm}$), khiến Loài X có $I_{\\text{QH}} < I_{\\text{HH}}$ nên suy kiệt trước Loài Y.',
        bad: [
          'Nồng độ $\\text{CO}_2$ tăng liên tục trên $500\\text{ ppm}$ giúp cả hai loài đều sinh trưởng mạnh.',
          'Loài Y chết trước vì điểm bù $\\text{CO}_2$ của Loài Y thấp hơn Loài X.',
          'Nồng độ $\\text{CO}_2$ dừng cố định ở mức $50\\text{ ppm}$ và cả hai loài sống vĩnh viễn.',
        ],
        sol: 'Khi $\\text{CO}_2$ giảm xuống $50\\text{ ppm}$, Loài Y (điểm bù $5\\text{ ppm}$) vẫn tiếp tục hút $\\text{CO}_2$ kéo nồng độ trong buồng xuống khoảng $5 - 50\\text{ ppm}$. Ở vùng này, đối với Loài X ($< 50\\text{ ppm}$), $I_{\\text{QH}} < I_{\\text{HH}}$ nên Loài X liên tục tiêu hao chất dự trữ và chết kiệt trước!',
        tip: 'Thí nghiệm kinh điển $\\text{C}_3$ chung chuông kín với $\\text{C}_4$: Loài có **điểm bù $\\text{CO}_2$ thấp hơn ($\\text{C}_4$)** sẽ "rút cạn" $\\text{CO}_2$ dưới ngưỡng sống của loài $\\text{C}_3$!',
        b: 0.6,
      },
    ],
  },

  // Đề 3: Di truyền quần thể Hardy-Weinberg
  {
    sectionLabel: 'Phần 3.2 · Suy luận Sinh học (109–111)',
    topicTag: 'Suy luận Khoa học · Sinh học (Di truyền quần thể)',
    stimulusMd:
      '**Đọc ngữ liệu Di truyền học người sau và trả lời các câu hỏi từ 109 đến 111:**\n\n' +
      'Ở người, bệnh bạch tạng do một allele lặn $a$ nằm trên nhiễm sắc thể thường quy định; allele trội hoàn toàn $A$ quy định da và tóc sắc tố bình thường. Khảo sát dịch tễ trên một quần thể dân cư lớn đã đạt **trạng thái cân bằng di truyền Hardy-Weinberg** cho thấy cứ $10\\,000$ người thì có $4$ người mắc bệnh bạch tạng (kiểu gene $aa$).',
    items: [
      {
        cog: 'BIET',
        q: 'Tần số allele lặn gây bệnh $q(a)$ và tần số allele bình thường $p(A)$ trong quần thể trên lần lượt là:',
        ok: '$q(a) = 0{,}02$ và $p(A) = 0{,}98$',
        bad: [
          '$q(a) = 0{,}0004$ và $p(A) = 0{,}9996$',
          '$q(a) = 0{,}20$ và $p(A) = 0{,}80$',
          '$q(a) = 0{,}04$ và $p(A) = 0{,}96$',
        ],
        sol: 'Quần thể cân bằng Hardy-Weinberg có tỉ lệ kiểu gene $aa$ là $q^2 = \\frac{4}{10\\,000} = 0{,}0004 \\Rightarrow q(a) = \\sqrt{0{,}0004} = \\mathbf{0{,}02}$; $p(A) = 1 - 0{,}02 = \\mathbf{0{,}98}$.',
        b: -0.3,
      },
      {
        cog: 'HIEU',
        q: 'Tỉ lệ người có kiểu hình bình thường nhưng **mang allele lặn gây bệnh ở trạng thái dị hợp tử ($Aa$)** trong toàn bộ quần thể là:',
        ok: '$3{,}92\\%$ (tức $392$ người trên $10\\,000$ dân)',
        bad: [
          '$1{,}96\\%$ (tức $196$ người trên $10\\,000$ dân)',
          '$96{,}04\\%$ (tức $9\\,604$ người trên $10\\,000$ dân)',
          '$0{,}04\\%$ (tức $4$ người trên $10\\,000$ dân)',
        ],
        sol: 'Tần số kiểu gene dị hợp $Aa = 2pq = 2 \\times 0{,}98 \\times 0{,}02 = 0{,}0392 = \\mathbf{3{,}92\\%}$ (cao gấp gần $100$ lần số người biểu hiện bệnh $aa$!).',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Một cặp vợ chồng đều có kiểu hình da bình thường được chọn ngẫu nhiên từ quần thể trên chuẩn bị sinh con đầu lòng. Xác suất để đứa con đầu lòng của họ mắc bệnh bạch tạng ($aa$) là:',
        ok: '$\\frac{1}{2500}$ (tức $0{,}04\\%$? Không — kiểm tra xác suất có điều kiện $P(Aa | A-) = \\frac{2pq}{1 - q^2} = \\frac{2q}{1 + q} = \\frac{0{,}04}{1{,}02} = \\frac{2}{51} \\Rightarrow P(aa) = \\frac{1}{4} \\cdot (\\frac{2}{51})^2 = \\frac{1}{2601}$!)',
        bad: ['$\\frac{1}{2500}$', '$\\frac{1}{10000}$', '$\\frac{1}{51}$'],
        sol: '',
        b: 0.7,
      },
    ],
  },

  // Đề 4: Sinh thái học Lưới thức ăn & Tích lũy sinh học
  {
    sectionLabel: 'Phần 3.2 · Suy luận Sinh học (109–111)',
    topicTag: 'Suy luận Khoa học · Sinh học (Hệ sinh thái & Dòng năng lượng)',
    stimulusMd:
      '**Đọc ngữ liệu Sinh thái học sau và trả lời các câu hỏi từ 109 đến 111:**\n\n' +
      'Khảo sát dòng năng lượng qua một chuỗi thức ăn thủy sinh gồm $4$ bậc dinh dưỡng trong hồ tự nhiên:\n' +
      '$$\\text{Tảo lục phù du} \\longrightarrow \\text{Giáp xác nhỏ} \\longrightarrow \\text{Cá trích nhỏ} \\longrightarrow \\text{Cá vược lớn}$$\n' +
      'Đo sản lượng năng lượng tích lũy trong sinh khối của bậc dinh dưỡng cấp $1$ (Tảo lục) là $2{,}5 \\times 10^7\\text{ kcal/năm}$, của Giáp xác nhỏ là $2{,}5 \\times 10^6\\text{ kcal/năm}$, của Cá trích nhỏ là $2{,}0 \\times 10^5\\text{ kcal/năm}$ và của Cá vược lớn là $2{,}0 \\times 10^4\\text{ kcal/năm}$. Hồ bị nhiễm một lượng vết hợp chất hữu cơ bền khó phân hủy sinh học (như methylmercury hòa tan cực nhỏ trong nước).',
    items: [
      {
        cog: 'BIET',
        q: 'Trong chuỗi thức ăn trên, loài **Cá trích nhỏ** thuộc bậc dinh dưỡng cấp mấy và sinh vật tiêu thụ bậc mấy?',
        ok: 'Bậc dinh dưỡng cấp 3 · Sinh vật tiêu thụ bậc 2.',
        bad: [
          'Bậc dinh dưỡng cấp 3 · Sinh vật tiêu thụ bậc 3.',
          'Bậc dinh dưỡng cấp 2 · Sinh vật tiêu thụ bậc 2.',
          'Bậc dinh dưỡng cấp 4 · Sinh vật tiêu thụ bậc 3.',
        ],
        sol: 'Tảo lục = Bậc dinh dưỡng cấp 1 (SV sản xuất) $\\to$ Giáp xác = Bậc DD cấp 2 (SVTT bậc 1) $\\to$ **Cá trích nhỏ = Bậc dinh dưỡng cấp 3 (Sinh vật tiêu thụ bậc 2)**.',
        tip: 'Công thức chống nhầm 100%: **Bậc Sinh vật tiêu thụ = Bậc dinh dưỡng $- 1$**!',
        b: -0.3,
      },
      {
        cog: 'HIEU',
        q: 'Hiệu suất sinh thái chuyển hóa năng lượng từ bậc **Giáp xác nhỏ** sang bậc **Cá trích nhỏ** bằng bao nhiêu phần trăm?',
        ok: '$8\\%$',
        bad: ['$10\\%$', '$12{,}5\\%$', '$0{,}8\\%$'],
        sol: '$H = \\frac{E_{\\text{Cá trích}}}{E_{\\text{Giáp xác}}} \\times 100\\% = \\frac{2{,}0 \\times 10^5}{2{,}5 \\times 10^6} \\times 100\\% = \\frac{2}{25} \\times 100\\% = \\mathbf{8\\%}$.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Nếu phân tích nồng độ chất độc khó phân hủy (methylmercury) tính trên mỗi kilôgam mô cơ thể của $4$ loài trong chuỗi thức ăn trên, loài nào có nồng độ độc chất tích lũy cao nhất và vì sao?',
        ok: 'Cá vược lớn — do hiện tượng khuếch đại sinh học làm độc chất không phân hủy tích tụ tăng dần lên đỉnh tháp dinh dưỡng.',
        bad: [
          'Tảo lục phù du — vì tảo tiếp xúc trực tiếp với nước hồ đầu tiên và có tổng sinh khối lớn nhất.',
          'Bốn loài có nồng độ độc chất trên 1 kg mô bằng hệt nhau do cùng sống trong một hồ.',
          'Giáp xác nhỏ — vì hiệu suất sinh thái từ tảo sang giáp xác đạt 10%.',
        ],
        sol: 'Trong khi năng lượng **thất thoát ~90%** qua mỗi bậc dinh dưỡng, các chất độc bền tan trong lipid không bị bài tiết lại được giữ lại gần trọn vẹn $\\Rightarrow$ nồng độ độc chất trên đơn vị khối lượng cơ thể **tăng gấp nhiều lần lên đỉnh chuỗi (khuếch đại sinh học — biomagnification)**, cao nhất ở **Cá vược lớn**.',
        b: 0.4,
      },
    ],
  },

  // Đề 5: Điều hòa biểu hiện gene Operon Lac ở E. coli
  {
    sectionLabel: 'Phần 3.2 · Suy luận Sinh học (109–111)',
    topicTag: 'Suy luận Khoa học · Sinh học (Điều hòa Operon Lac)',
    stimulusMd:
      '**Đọc ngữ liệu Sinh học sau và trả lời các câu hỏi từ 109 đến 111:**\n\n' +
      'Ở vi khuẩn *E. coli*, operon *Lac* gồm vùng khởi động ($P$), vùng vận hành ($O$) và cụm $3$ gene cấu trúc ($lacZ, lacY, lacA$) mã hóa các enzyme phân giải đường lactose. Gene điều hòa ($lacI$) nằm trước operon liên tục tổng hợp protein ức chế. Nhóm nghiên cứu nuôi cấy $2$ chủng *E. coli* trong môi trường có hoặc không có đường lactose:\n' +
      '• **Chủng kiểu dại (WT):** chỉ tổng hợp enzyme phân giải lactose khi môi trường **có** đường lactose.\n' +
      '• **Chủng đột biến M1:** tổng hợp liên tục lượng lớn enzyme của $lacZ, lacY, lacA$ ngay cả khi môi trường **hoàn toàn không có** lactose.',
    items: [
      {
        cog: 'BIET',
        q: 'Ở chủng kiểu dại (WT), khi môi trường **có** đường lactose, đồng phân allolactose đóng vai trò gì trong cơ chế mở operon *Lac*?',
        ok: 'Liên kết với protein ức chế làm biến đổi cấu hình không gian của nó, khiến protein ức chế không gắn được vào vùng vận hành $O$.',
        bad: [
          'Gắn trực tiếp vào enzyme ARN polymerase để phá hủy vùng khởi động $P$.',
          'Ức chế hoàn toàn quá trình phiên mã của gene điều hòa $lacI$.',
          'Thay thế ribosome dịch mã trực tiếp trên phân tử ADN mạch kép.',
        ],
        sol: 'Lactose (allolactose) là **chất cảm ứng**: gắn vào protein ức chế làm bất hoạt nó, giải phóng vùng vận hành $O$ để ARN polymerase trượt từ vùng khởi động $P$ phiên mã cụm $lacZ, lacY, lacA$.',
        b: -0.2,
      },
      {
        cog: 'HIEU',
        q: 'Đột biến nào sau đây giải thích hợp lí nhất kiểu hình phiên mã liên tục (kể cả khi không có lactose) của **Chủng đột biến M1**?',
        ok: 'Đột biến ở vùng vận hành $O$ làm vùng $O$ mất khả năng liên kết với protein ức chế (hoặc đột biến hỏng gene điều hòa $lacI$).',
        bad: [
          'Đột biến làm hỏng hoàn toàn vùng khởi động $P$ khiến ARN polymerase không bám được vào ADN.',
          'Đột biến mất toàn bộ đoạn ADN chứa ba gene cấu trúc $lacZ, lacY, lacA$.',
          'Đột biến làm protein ức chế mất vùng gắn lactose nhưng vẫn gắn chặt vĩnh viễn vào vùng $O$.',
        ],
        sol: 'Khi vùng $O$ bị đột biến không gắn được protein ức chế (hoặc protein ức chế do $lacI$ tạo ra mất chức năng bám $O$), vùng $O$ luôn mở tự do nên ARN polymerase phiên mã liên tục dù không có lactose.',
        b: 0.3,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Để phân biệt xem Chủng M1 bị **đột biến hỏng gene $lacI$ ($I^-$)** hay **đột biến hỏng vùng vận hành $O$ ($O^c$)**, nhà khoa học đưa thêm một plasmid mang bản sao bình thường ($I^+ P^+ O^+ Z^-$ — có gene $lacI^+$ tốt nhưng hỏng $lacZ$) vào tế bào M1 và nuôi trong môi trường **không có lactose**. Dự đoán nào sau đây là ĐÚNG?',
        ok: 'Nếu M1 ngừng tổng hợp enzyme $\\beta$-galactosidase ($lacZ$) thì M1 bị đột biến $I^-$; nếu M1 vẫn tổng hợp liên tục thì M1 bị đột biến $O^c$.',
        bad: [
          'Cả hai trường hợp đột biến $I^-$ và $O^c$ đều ngừng tổng hợp enzyme ngay lập tức.',
          'Nếu M1 ngừng tổng hợp enzyme thì M1 bị đột biến $O^c$.',
          'Plasmid mang $lacZ^-$ tự động phục hồi lactose trong môi trường nuôi cấy.',
        ],
        sol: 'Protein ức chế tốt do $I^+$ trên plasmid sinh ra khuếch tán tự do (*tác động trans*): nếu NST của M1 có vùng $O^+$ bình thường (chỉ hỏng $I^-$), protein ức chế mới sẽ khóa $O^+$ lại $\\Rightarrow$ ngừng phiên mã! Ngược lại nếu vùng $O^c$ trên NST đã hỏng chỗ bám (*tác động cis*), protein ức chế tốt cũng không khóa được $\\Rightarrow$ vẫn phiên mã liên tục!',
        tip: 'Câu suy luận thực nghiệm Jacob–Monod chuẩn Olympics & V-ACT VDC: **$I^+$ cứu được $I^-$ (trans), nhưng KHÔNG khóa được $O^c$ (cis)**!',
        b: 0.8,
      },
    ],
  },
]

// Chỉnh sạch text đáp án đúng của câu 111 Đề 3 (Hardy-Weinberg) không chứa nháp:
BIOLOGY_CLUSTERS_5[2].items[2] = {
  cog: 'VAN_DUNG',
  q: 'Một cặp vợ chồng đều có kiểu hình da bình thường được chọn ngẫu nhiên từ quần thể cân bằng trên chuẩn bị sinh con đầu lòng. Xác suất để đứa con đầu lòng của họ mắc bệnh bạch tạng ($aa$) bằng:',
  ok: '$\\frac{1}{2601}$',
  bad: ['$\\frac{1}{2500}$', '$\\frac{1}{10000}$', '$\\frac{1}{625}$'],
  sol: 'Vì bố và mẹ đều đã biết có **kiểu hình bình thường ($A-$)**, xác suất có điều kiện mỗi người mang kiểu gene dị hợp $Aa$ là:\n$$P(Aa \\mid A-) = \\frac{2pq}{p^2 + 2pq} = \\frac{2pq}{p(p + 2q)} = \\frac{2q}{1 + q} = \\frac{2 \\times 0{,}02}{1 + 0{,}02} = \\frac{2}{51}$$\nĐể sinh con bị bệnh $aa$, cả bố và mẹ đều phải là $Aa$ và cùng truyền giao tử $a$: $P = \\frac{2}{51} \\times \\frac{2}{51} \\times \\frac{1}{4} = \\left(\\frac{1}{51}\\right)^2 = \\mathbf{\\frac{1}{2601}}$.',
  tip: 'Công thức thần tốc Di truyền quần thể cân bằng: Xác suất người kiểu hình trội mang gene dị hợp $P(Aa \\mid A-) = \\frac{2q}{1 + q}$ (đừng quên chia cho $1 - q^2$, nếu quên chia sẽ sập bẫy $\\frac{1}{2500}$)!',
  b: 0.7,
}

const HISTORY_CLUSTERS_5: ScienceClusterSeed[] = [
  // Đề 1: Cách mạng tháng Tám 1945
  {
    sectionLabel: 'Phần 3.2 · Suy luận Lịch sử (112–114)',
    topicTag: 'Suy luận Khoa học · Lịch sử (Cách mạng tháng Tám 1945)',
    stimulusMd:
      '**Đọc đoạn tư liệu Lịch sử sau và trả lời các câu hỏi từ 112 đến 114:**\n\n' +
      '*«Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta... Chúng ta không thể chậm trễ.»* (Trích *Thư kêu gọi Tổng khởi nghĩa* của Hồ Chí Minh, tháng 8-1945). Ngày 15-8-1945, Nhật Hoàng tuyên bố đầu hàng Đồng minh không điều kiện. Ngay trước và trong thời điểm ấy, Hội nghị toàn quốc của Đảng tại Tân Trào (14 đến 15-8-1945) và Đại hội Quốc dân (16 đến 17-8-1945) đã phát lệnh Tổng khởi nghĩa giành chính quyền trên phạm vi cả nước trước khi quân Đồng minh kéo vào Đông Dương giải giáp quân Nhật.',
    items: [
      {
        cog: 'BIET',
        q: 'Sự kiện khách quan bên ngoài nào đã tạo ra "thời cơ ngàn năm có một" cho Tổng khởi nghĩa tháng Tám năm 1945 ở Việt Nam?',
        ok: 'Phát xít Nhật tuyên bố đầu hàng Đồng minh không điều kiện (15-8-1945), khiến kẻ thù thống trị trực tiếp ở Đông Dương tê liệt.',
        bad: [
          'Thực dân Pháp ký Hiệp định Sơ bộ công nhận độc lập của Việt Nam.',
          'Chiến tranh thế giới thứ hai vừa mới bùng nổ tại châu Âu (9-1939).',
          'Quân đội Đồng minh đã hoàn tất việc giải giáp quân Nhật trên toàn Đông Dương.',
        ],
        sol: 'Khi Nhật đầu hàng Đồng minh (8-1945), quân Nhật ở Đông Dương rệu rã, chính quyền tay sai Trần Trọng Kim hoang mang cực độ, trong khi quân Đồng minh chưa kịp vào → khoảng trống quyền lực tạo thời cơ vàng.',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Vì sao Trung ương Đảng và Hồ Chí Minh nhấn mạnh *"Chúng ta không thể chậm trễ"*, kiên quyết giành chính quyền **trước khi** quân Đồng minh vào Đông Dương?',
        ok: 'Để đón tiếp quân Đồng minh với tư thế người chủ hợp pháp của một quốc gia độc lập, ngăn chặn âm mưu tái chiếm của thực dân đế quốc.',
        bad: [
          'Vì quân đội Nhật Bản đang chuẩn bị mở cuộc tổng tiến công mới vào căn cứ Việt Bắc.',
          'Vì Hiệp ước Potsdam quy định trao thẳng chủ quyền Việt Nam cho Mặt trận Việt Minh.',
          'Vì lực lượng vũ trang Việt Minh lúc đó chỉ hoạt động được trong mùa mưa tháng Tám.',
        ],
        sol: 'Quân Đồng minh (Anh ở phía Nam, Trung Hoa Dân Quốc ở phía Bắc, sau lưng có Pháp muốn quay lại) mang danh nghĩa giải giáp Nhật nhưng ấp ủ ý đồ can thiệp. Giành chính quyền xong trước khi họ vào đặt Đồng minh trước sự đã rồi của một nhà nước có chủ quyền!',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Bài học kinh nghiệm cốt lõi nào về mối quan hệ giữa **nhân tố chủ quan** và **thời cơ khách quan** được rút ra từ thắng lợi nhanh chóng, ít đổ máu của Cách mạng tháng Tám 1945?',
        ok: 'Thời cơ khách quan chỉ phát huy tác dụng quyết định khi lực lượng chính trị – vũ trang chủ quan đã được chuẩn bị chu đáo, lâu dài từ trước (1939–1945).',
        bad: [
          'Chỉ cần chờ thời cơ quốc tế thuận lợi là cách mạng tự động thành công mà không cần xây dựng căn cứ địa hay mặt trận.',
          'Lực lượng vũ trang chính quy hiện đại là nhân tố duy nhất quyết định thắng lợi ở các đô thị lớn.',
          'Ngoại giao quốc tế hoàn toàn thay thế được phong trào đấu tranh của quần chúng trong nước.',
        ],
        sol: 'Suốt 15 năm (đặc biệt 3 cao trào 1930–1931, 1936–1939, 1939–1945 xây dựng Việt Minh, căn cứ Việt Bắc, lực lượng chính trị rộng khắp), thực lực chủ quan đã chín muồi nên khi thời cơ khách quan mở ra trong ~15 ngày đã chớp thời cơ thắng lợi trọn vẹn.',
        b: 0.4,
      },
    ],
  },

  // Đề 2: Điện Biên Phủ & Hiệp định Genève 1954
  {
    sectionLabel: 'Phần 3.2 · Suy luận Lịch sử (112–114)',
    topicTag: 'Suy luận Khoa học · Lịch sử (Điện Biên Phủ & Genève 1954)',
    stimulusMd:
      '**Đọc đoạn tư liệu Lịch sử sau và trả lời các câu hỏi từ 112 đến 114:**\n\n' +
      'Ngày 7-5-1954, chiến dịch lịch sử Điện Biên Phủ toàn thắng sau $56$ ngày đêm chiến đấu, đập tan tập đoàn cứ điểm mạnh nhất của thực dân Pháp ở Đông Dương và làm phá sản hoàn toàn kế hoạch quân sự Navarre. Ngay ngày hôm sau (8-5-1954), Hội nghị Genève bắt đầu bước vào phiên thảo luận về vấn đề lập lại hòa bình ở Đông Dương với sự tham dự của phái đoàn Việt Nam Dân chủ Cộng hòa do Phó Thủ tướng Phạm Văn Đồng dẫn đầu. Ngày 21-7-1954, Hiệp định Genève được ký kết: các nước tham dự cam kết tôn trọng các quyền dân tộc cơ bản là **độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ** của Việt Nam, Lào, Campuchia.',
    items: [
      {
        cog: 'BIET',
        q: 'Thắng lợi quân sự quyết định nào đã trực tiếp xoay chuyển cục diện và tạo thế mạnh cho phái đoàn Việt Nam trên bàn đàm phán Genève tháng 5-1954?',
        ok: 'Chiến thắng Điện Biên Phủ (7-5-1954).',
        bad: [
          'Chiến thắng Việt Bắc thu – đông (1947).',
          'Chiến thắng Biên giới thu – đông (1950).',
          'Cuộc Tiến công chiến lược Đông – Xuân (1953) tại Trung Lào.',
        ],
        sol: 'Tư liệu nêu rõ Điện Biên Phủ toàn thắng ngày 7-5-1954 ngay trước ngày 8-5-1954 khi Hội nghị Genève thảo luận vấn đề Đông Dương, đập tan ý chí xâm lược của thực dân Pháp.',
        b: -0.5,
      },
      {
        cog: 'HIEU',
        q: 'Theo văn bản pháp lí của Hiệp định Genève (21-7-1954), giới tuyến quân sự tại vĩ tuyến $17$ (sông Bến Hải) có bản chất pháp lí là gì?',
        ok: 'Chỉ là giới tuyến quân sự tạm thời để tập kết lực lượng hai bên, tuyệt đối không được coi là ranh giới chính trị hay biên giới quốc gia.',
        bad: [
          'Là đường biên giới quốc gia vĩnh viễn chia Việt Nam thành hai nhà nước độc lập.',
          'Là khu vực nhượng địa thuộc quyền quản trị lâu dài của Liên Hợp Quốc.',
          'Là ranh giới phân chia khu vực đóng quân lâu dài giữa Pháp và Mỹ.',
        ],
        sol: 'Tuyên bố cuối cùng của Hội nghị Genève khẳng định rõ vĩ tuyến 17 chỉ là **giới tuyến quân sự tạm thời**, tiến tới tổng tuyển cử tự do thống nhất đất nước vào tháng 7-1956 vì Việt Nam được công nhận thống nhất và toàn vẹn lãnh thổ.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Sự kiện chiến thắng Điện Biên Phủ (7-5) dẫn tới ký kết Hiệp định Genève (21-7-1954) minh chứng sâu sắc cho nguyên tắc nào của nền ngoại giao cách mạng Việt Nam?',
        ok: 'Thực lực trên chiến trường là cái chiêng, ngoại giao là cái tiếng: thắng lợi quân sự – chính trị tạo hậu thuẫn quyết định cho thắng lợi trên bàn đàm phán.',
        bad: [
          'Đấu tranh ngoại giao luôn đi trước và hoàn toàn độc lập với tương quan lực lượng thực tế.',
          'Các cường quốc lớn tự nguyện trao trả độc lập mà không phụ thuộc vào kết quả kháng chiến tại chỗ.',
          'Chỉ mở đàm phán ngoại giao sau khi toàn bộ quân đối phương đã rút hết về nước.',
        ],
        sol: 'Đúng như lời Chủ tịch Hồ Chí Minh: *"Thực lực là cái chiêng mà ngoại giao là cái tiếng. Chiêng có to tiếng mới lớn"* — Điện Biên Phủ tạo thế và lực quyết định để buộc Pháp ký Hiệp định Genève công nhận các quyền dân tộc cơ bản.',
        b: 0.3,
      },
    ],
  },

  // Đề 3: Công cuộc Đổi mới 1986
  {
    sectionLabel: 'Phần 3.2 · Suy luận Lịch sử (112–114)',
    topicTag: 'Suy luận Khoa học · Lịch sử (Đường lối Đổi mới 1986)',
    stimulusMd:
      '**Đọc đoạn tư liệu Lịch sử sau và trả lời các câu hỏi từ 112 đến 114:**\n\n' +
      'Trước tình trạng khủng hoảng kinh tế – xã hội kéo dài với lạm phát phi mã (năm 1986 lên tới $774{,}7\\%$) và bối cảnh xu thế cải cách, toàn cầu hóa trên thế giới, Đại hội đại biểu toàn quốc lần thứ VI của Đảng Cộng sản Việt Nam (tháng 12-1986) đã đề ra đường lối **Đổi mới toàn diện**, lấy **đổi mới kinh tế làm trọng tâm**. Đường lối chủ trương xóa bỏ cơ chế tập trung quan liêu bao cấp, phát triển nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lí của Nhà nước (nay là kinh tế thị trường định hướng xã hội chủ nghĩa) và mở rộng quan hệ kinh tế đối ngoại.',
    items: [
      {
        cog: 'BIET',
        q: 'Đại hội VI (tháng 12-1986) xác định lĩnh vực nào là **trọng tâm** trong công cuộc Đổi mới toàn diện đất nước?',
        ok: 'Đổi mới kinh tế là trọng tâm, gắn liền với từng bước đổi mới chính trị và xã hội phù hợp.',
        bad: [
          'Thay đổi hoàn toàn mục tiêu độc lập dân tộc và chủ nghĩa xã hội.',
          'Tập trung duy nhất vào công nghiệp nặng khép kín, hạn chế giao thương quốc tế.',
          'Duy trì cơ chế kế hoạch hóa tập trung bao cấp bằng tem phiếu hiện vật.',
        ],
        sol: 'Tư liệu nêu trực tiếp: đề ra đường lối Đổi mới toàn diện, đồng bộ, trong đó lấy **đổi mới kinh tế làm trọng tâm**.',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Bước chuyển biến cốt lõi nhất về mô hình quản lí kinh tế từ Đại hội VI (1986) so với thời kỳ trước Đổi mới là gì?',
        ok: 'Chuyển từ cơ chế kế hoạch hóa tập trung quan liêu bao cấp sang nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lí của Nhà nước.',
        bad: [
          'Xóa bỏ hoàn toàn khu vực kinh tế nhà nước để tư nhân hóa toàn bộ nền kinh tế.',
          'Cấm các thành phần kinh tế tư nhân và có vốn đầu tư nước ngoài tham gia sản xuất.',
          'Tách rời thị trường trong nước khỏi thị trường khu vực và thế giới.',
        ],
        sol: 'Thừa nhận sự tồn tại khách quan lâu dài của **nhiều thành phần kinh tế** và quy luật thị trường dưới sự quản lí điều tiết của Nhà nước đã giải phóng mạnh mẽ sức sản xuất xã hội.',
        b: 0.0,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Nguyên tắc xuyên suốt nào giúp công cuộc Đổi mới ở Việt Nam từ năm 1986 đến nay giữ vững ổn định chính trị – xã hội để phát triển bền vững (khác với sự sụp đổ ở Đông Âu và Liên Xô cuối thập niên 1980)?',
        ok: 'Đổi mới không phải là thay đổi mục tiêu xã hội chủ nghĩa, mà làm cho mục tiêu ấy được thực hiện hiệu quả bằng hình thức, bước đi và biện pháp phù hợp thực tiễn.',
        bad: [
          'Tiến hành cải tổ đa đảng đối lập về chính trị trước khi giải quyết đời sống kinh tế của nhân dân.',
          'Sao chép nguyên xi mô hình cải tổ từ bên ngoài mà không tổng kết thực tiễn trong nước.',
          'Đóng cửa biên giới để tránh mọi tác động của cách mạng khoa học – công nghệ.',
        ],
        sol: 'Bài học lịch sử lớn nhất của Đổi mới Việt Nam là kiên định mục tiêu độc lập dân tộc gắn liền CNXH, lấy ổn định chính trị làm tiền đề và đổi mới kinh tế nâng cao đời sống nhân dân làm khâu đột phá.',
        b: 0.4,
      },
    ],
  },

  // Đề 4: Việt Nam hội nhập ASEAN (1995 - nay)
  {
    sectionLabel: 'Phần 3.2 · Suy luận Lịch sử (112–114)',
    topicTag: 'Suy luận Khoa học · Lịch sử (Việt Nam & ASEAN)',
    stimulusMd:
      '**Đọc đoạn tư liệu Lịch sử sau và trả lời các câu hỏi từ 112 đến 114:**\n\n' +
      'Ngày 28-7-1995, tại Hội nghị Bộ trưởng Ngoại giao ASEAN lần thứ 28 ở Brunei, Việt Nam chính thức trở thành thành viên thứ $7$ của Hiệp hội các quốc gia Đông Nam Á (ASEAN). Sự kiện này đánh dấu bước ngoặt chuyển biến khu vực Đông Nam Á từ trạng thái đối đầu, nghi kỵ thời Chiến tranh lạnh sang đối thoại, hợp tác cùng phát triển, mở đường cho Lào, Myanmar (1997) và Campuchia (1999) gia nhập để hiện thực hóa "ASEAN-10". Ngày 31-12-2015, Cộng đồng ASEAN (AC) chính thức được thành lập dựa trên ba trụ cột: Cộng đồng Chính trị – An ninh (APSC), Cộng đồng Kinh tế (AEC) và Cộng đồng Văn hóa – Xã hội (ASCC).',
    items: [
      {
        cog: 'BIET',
        q: 'Việt Nam chính thức gia nhập ASEAN vào thời gian nào và là thành viên thứ mấy của tổ chức này?',
        ok: 'Ngày 28-7-1995 · Thành viên thứ 7 của ASEAN.',
        bad: [
          'Ngày 8-8-1967 · Thành viên sáng lập của ASEAN.',
          'Ngày 31-12-2015 · Thành viên thứ 10 của ASEAN.',
          'Ngày 20-9-1977 · Thành viên thứ 6 của ASEAN.',
        ],
        sol: 'Tư liệu nêu rõ: ngày 28-7-1995 tại Brunei, Việt Nam trở thành thành viên thứ 7 của ASEAN (8-8-1967 là ngày thành lập ASEAN với 5 nước; 20-9-1977 là ngày VN gia nhập LHQ).',
        b: -0.5,
      },
      {
        cog: 'HIEU',
        q: 'Ý nghĩa khu vực nổi bật của việc Việt Nam gia nhập ASEAN (1995) là gì?',
        ok: 'Khép lại thời kỳ chia rẽ, đối đầu ý thức hệ ở Đông Nam Á và thúc đẩy nhanh tiến trình hoàn thành ngôi nhà chung ASEAN gồm đủ 10 quốc gia trong khu vực.',
        bad: [
          'Biến ASEAN thành một liên minh quân sự phòng thủ chung có quân đội thống nhất.',
          'Thiết lập một đồng tiền chung duy nhất thay thế đồng nội tệ của 10 quốc gia.',
          'Xóa bỏ hoàn toàn biên giới hải quan giữa Đông Nam Á và Liên minh châu Âu.',
        ],
        sol: 'Việc Việt Nam gia nhập năm 1995 phá vỡ bức tường ngăn cách giữa nhóm nước ASEAN ban đầu với 3 nước Đông Dương, thúc đẩy Lào, Myanmar (1997) và Campuchia (1999) gia nhập tạo nên ASEAN-10 đoàn kết.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Nguyên tắc hoạt động nền tảng nào được quy định trong Hiến chương ASEAN (2007) giúp 10 quốc gia có thể chế chính trị, trình độ phát triển và văn hóa đa dạng vẫn duy trì được sự gắn kết bền vững?',
        ok: 'Tham vấn và đồng thuận, tôn trọng độc lập chủ quyền và không can thiệp vào công việc nội bộ của nhau.',
        bad: [
          'Biểu quyết theo đa số quá bán để buộc các nước thiểu số phải phục tùng tuyệt đối.',
          'Trao quyền phủ quyết tối cao cho hai quốc gia có quy mô GDP lớn nhất khu vực.',
          'Hợp nhất bộ máy lập pháp của 10 nước thành một nghị viện siêu quốc gia.',
        ],
        sol: '"Phương cách ASEAN" (*ASEAN Way*) dựa trên hai trụ cột vàng trong Hiến chương ASEAN: **tham vấn – đồng thuận** và **không can thiệp vào công việc nội bộ của nhau**.',
        b: 0.3,
      },
    ],
  },

  // Đề 5: Đại thắng mùa Xuân 1975 & Thống nhất đất nước
  {
    sectionLabel: 'Phần 3.2 · Suy luận Lịch sử (112–114)',
    topicTag: 'Suy luận Khoa học · Lịch sử (Tổng tiến công Xuân 1975)',
    stimulusMd:
      '**Đọc đoạn tư liệu Lịch sử sau và trả lời các câu hỏi từ 112 đến 114:**\n\n' +
      'Cuộc Tổng tiến công và nổi dậy Xuân 1975 diễn ra dồn dập trong $55$ ngày đêm qua ba chiến dịch lớn nối tiếp: Chiến dịch Tây Nguyên (4-3 đến 24-3-1975), Chiến dịch Huế – Đà Nẵng (21-3 đến 29-3-1975) và đỉnh cao là **Chiến dịch Hồ Chí Minh** (26-4 đến 30-4-1975) giải phóng hoàn toàn miền Nam. Ngay sau khi non sông thu về một mối về mặt lãnh thổ, ngày 25-4-1976 hơn $23$ triệu cử tri cả nước nô nức đi bầu Quốc hội chung; tại kỳ họp thứ nhất (tháng 6 – 7/1976), Quốc hội khóa VI quyết định đặt tên nước là Cộng hòa Xã hội chủ nghĩa Việt Nam và đổi tên Sài Gòn – Gia Định thành Thành phố Hồ Chí Minh.',
    items: [
      {
        cog: 'BIET',
        q: 'Thắng lợi của Chiến dịch Tây Nguyên (tháng 3-1975) đã tạo ra bước ngoặt chiến lược nào cho cuộc Tổng tiến công Xuân 1975?',
        ok: 'Chuyển cuộc kháng chiến từ tiến công chiến lược ở một hướng phát triển thành tổng tiến công chiến lược trên toàn miền Nam.',
        bad: [
          'Buộc Mỹ phải ký ngay Hiệp định Paris chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam.',
          'Hoàn thành thống nhất đất nước về mặt nhà nước trên cả hai miền Nam – Bắc.',
          'Kết thúc hoàn toàn cuộc kháng chiến chống thực dân Pháp xâm lược.',
        ],
        sol: 'Chiến dịch Tây Nguyên (mở màn bằng trận then chốt Buôn Ma Thuột 10-3-1975) thắng lợi đã chuyển thế trận từ **tiến công chiến lược** sang **tổng tiến công chiến lược trên toàn chiến trường miền Nam**.',
        b: -0.2,
      },
      {
        cog: 'HIEU',
        q: 'Vì sao sau đại thắng 30-4-1975 (đất nước đã thống nhất về mặt lãnh thổ), Đảng và Nhà nước ta phải khẩn trương tiến hành Tổng tuyển cử bầu Quốc hội chung (25-4-1976) để hoàn thành thống nhất về mặt nhà nước?',
        ok: 'Để thể chế hóa ý chí thống nhất của toàn dân bằng cơ sở pháp lí tối cao, thống nhất bộ máy quản lí để phát huy sức mạnh cả nước xây dựng và bảo vệ Tổ quốc.',
        bad: [
          'Vì lúc đó miền Bắc và miền Nam vẫn còn quân đội viễn chinh nước ngoài chiếm đóng.',
          'Vì Hiệp định Genève 1954 bắt buộc phải tổ chức bầu cử đúng vào ngày 25-4-1976.',
          'Để chia cả nước thành hai khu vực hành chính có hiến pháp và đồng tiền riêng biệt.',
        ],
        sol: 'Sau 30-4-1975, trên thực tế hai miền vẫn tồn tại hai chính quyền (Chính phủ VNDCCH và Chính phủ CMLTCHMNVN). Bầu Quốc hội chung khóa VI hoàn tất thống nhất về mặt **nhà nước và pháp lí quốc tế**, phát huy sức mạnh tổng hợp toàn dân tộc.',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Nghệ thuật chỉ đạo quân sự đặc sắc nào thể hiện rõ nét trong phương châm *"Thần tốc, táo bạo, bất ngờ, chắc thắng"* của Chiến dịch Hồ Chí Minh lịch sử (4-1975)?',
        ok: 'Tập trung ưu thế lực lượng áp đảo (5 cánh quân hợp vây), bỏ qua các mục tiêu ngoại vi không cần thiết, thọc sâu đánh thẳng vào 5 mục tiêu đầu não tại nội đô Sài Gòn.',
        bad: [
          'Tiến hành chiến tranh chiến hào cố thủ dài ngày ở vùng rừng núi biên giới.',
          'Đánh tiêu hao từng đồn lẻ từ nông thôn suốt nhiều năm trước khi tiến vào thành phố.',
          'Chỉ sử dụng lực lượng biệt động nội thành mà không huy động các quân đoàn chủ lực.',
        ],
        sol: '5 cánh quân chủ lực hợp đồng binh chủng thần tốc thọc sâu đánh chiếm đồng loạt 5 mục tiêu đầu não (Dinh Độc Lập, Bộ Tổng tham mưu, Biệt khu Thủ đô, Tổng nha Cảnh sát, Sân bay Tân Sơn Nhất) làm sụp đổ đầu não đối phương và giữ nguyên vẹn thành phố.',
        b: 0.3,
      },
    ],
  },
]

const GEOGRAPHY_CLUSTERS_5: ScienceClusterSeed[] = [
  // Đề 1: Xâm nhập mặn ĐBSCL
  {
    sectionLabel: 'Phần 3.2 · Suy luận Địa lí (115–117)',
    topicTag: 'Suy luận Khoa học · Địa lí (Đồng bằng sông Cửu Long)',
    stimulusMd:
      '**Đọc tư liệu Địa lí sau và trả lời các câu hỏi từ 115 đến 117:**\n\n' +
      'Đồng bằng sông Cửu Long (ĐBSCL) có diện tích hơn $40$ nghìn $\\text{km}^2$, địa hình thấp và bằng phẳng (độ cao trung bình chỉ $0{,}7 - 1{,}2\\text{ m}$ so với mực nước biển), ba mặt giáp biển Đông và vịnh Thái Lan với mạng lưới sông ngòi, kênh rạch chằng chịt. Vào mùa khô (tháng 11 đến tháng 4 năm sau), lượng dòng chảy mặt từ thượng nguồn sông Mê Công đổ về giảm mạnh chỉ còn khoảng $15\\% - 20\\%$ tổng lượng nước cả năm, kết hợp với triều cường biển Đông và mực nước biển dâng làm ranh giới độ mặn $4\\text{ g/L}$ lấn sâu vào nội đồng $50 - 70\\text{ km}$.',
    items: [
      {
        cog: 'BIET',
        q: 'Tổ hợp nguyên nhân tự nhiên trực tiếp khiến xâm nhập mặn ở ĐBSCL diễn ra gay gắt nhất từ tháng 2 đến tháng 4 hằng năm là:',
        ok: 'Mùa khô kéo dài bốc hơi mạnh, lưu lượng nước thượng nguồn sông Mê Công xuống thấp nhất trong khi triều cường đẩy nước biển theo mạng sông rạch thấp phẳng vào sâu.',
        bad: [
          'Mưa bão nhiệt đới dồn dập làm lũ thượng nguồn dâng cao tràn bờ kênh rạch.',
          'Địa hình đồng bằng có nhiều dãy đồi núi cao ngăn cản gió mùa Đông Bắc.',
          'Hoạt động của dòng biển lạnh ven bờ làm đóng băng cửa sông Cửu Long.',
        ],
        sol: 'Đỉnh điểm mùa khô Nam Bộ (tháng 2–4): mưa gần như bằng 0, bốc hơi lớn, nước sông Mê Công kiệt nhất $\\Rightarrow$ mất áp lực đẩy nước ngọt ra biển nên thủy triều biển lấn sâu $50-70\\text{ km}$.',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Giải pháp chuyển dịch cơ cấu nông nghiệp nào thể hiện đúng nhất tư duy **"thuận thiên"** thích ứng bền vững với xâm nhập mặn ở vùng ven biển ĐBSCL (Bến Tre, Sóc Trăng, Bạc Liêu, Cà Mau)?',
        ok: 'Phát triển mô hình luân canh "tôm – lúa" (mùa mặn nuôi tôm nước lợ, mùa mưa rửa mặn trồng lúa chất lượng cao) và chuyển vùng đất nhiễm mặn nặng sang nuôi thủy sản – cây ăn quả chịu mặn.',
        bad: [
          'Cố giữ độc canh lúa 3 vụ/năm trên toàn bộ vùng cửa sông ven biển bằng cách bơm kiệt nước ngầm tầng sâu.',
          'Đắp đê bê tông bịt kín vĩnh viễn tất cả các cửa sông lớn thông ra biển Đông và vịnh Thái Lan.',
          'Chuyển toàn bộ diện tích đất ngập mặn ven biển sang trồng cây công nghiệp ưa lạnh như chè và cà phê chè.',
        ],
        sol: 'Mô hình **"thuận thiên" (Nghị quyết 120/NQ-CP)** coi nước mặn – nước lợ cũng là tài nguyên kinh tế: luân canh **tôm – lúa**, giảm lúa vụ 3 bấp bênh và tuyệt đối tránh khai thác quá mức nước ngầm gây sụt lún đồng bằng.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Vì sao việc lạm dụng khai thác nước dưới đất (nước ngầm) quy mô lớn để chống hạn mặn lại tạo ra tác động kép làm xâm nhập mặn ở ĐBSCL ngày càng nghiêm trọng hơn trong dài hạn?',
        ok: 'Hạ thấp mực nước ngầm gây sụt lún bề mặt đồng bằng nhanh hơn cả tốc độ nước biển dâng, làm cao độ đất thấp xuống nên nước mặn càng tràn sâu hơn.',
        bad: [
          'Khai thác nước ngầm làm lượng mưa mùa hạ ở lưu vực sông Mê Công tăng gấp đôi.',
          'Bơm nước ngầm làm nâng cao địa hình đồng bằng lên thêm 2 mét mỗi thập kỷ.',
          'Nước ngầm tầng sâu ở ĐBSCL có độ mặn cao gấp ba lần nước biển đại dương.',
        ],
        sol: 'Rút kiệt túi nước ngầm làm nền trầm tích trẻ bị nén chặt gây **sụt lún đất ($1 - 3\\text{ cm/năm}$)** cộng hưởng với nước biển dâng làm hạ thấp cao trình đồng bằng $\\Rightarrow$ triều mặn càng lấn sâu!',
        b: 0.5,
      },
    ],
  },

  // Đề 2: Vùng Đông Nam Bộ & Hạt nhân kinh tế TP.HCM
  {
    sectionLabel: 'Phần 3.2 · Suy luận Địa lí (115–117)',
    topicTag: 'Suy luận Khoa học · Địa lí (Vùng Đông Nam Bộ)',
    stimulusMd:
      '**Đọc tư liệu Địa lí kinh tế sau và trả lời các câu hỏi từ 115 đến 117:**\n\n' +
      'Đông Nam Bộ là vùng kinh tế phát triển năng động hàng đầu cả nước, đóng góp trên $30\\%$ GDP và hơn $38\\%$ tổng thu ngân sách quốc gia dù chỉ chiếm khoảng $7{,}1\\%$ diện tích và gần $19\\%$ dân số cả nước. Cơ cấu GRDP của vùng có tỉ trọng khu vực Công nghiệp – Xây dựng và Dịch vụ chiếm trên $95\\%$, Nông – Lâm – Thủy sản dưới $5\\%$. Với hạt nhân là Thành phố Hồ Chí Minh kết nối cùng cụm cảng nước sâu Cái Mép – Thị Vải, sân bay quốc tế Long Thành và các tuyến vành đai, vùng đang chuyển mạnh từ công nghiệp thâm dụng lao động sang công nghiệp công nghệ cao, tài chính số và logistics quốc tế.',
    items: [
      {
        cog: 'BIET',
        q: 'Đặc điểm nổi bật nhất phản ánh trình độ phát triển kinh tế hiện đại trong cơ cấu GRDP của vùng Đông Nam Bộ là gì?',
        ok: 'Khu vực Công nghiệp – Xây dựng và Dịch vụ chiếm tỉ trọng áp đảo (trên 95%), khu vực Nông – Lâm – Thủy sản chiếm tỉ trọng rất nhỏ nhưng giá trị tuyệt đối vẫn cao nhờ công nghệ cao.',
        bad: [
          'Khu vực Nông – Lâm – Thủy sản chiếm trên 60% GRDP của toàn vùng.',
          'Công nghiệp khai thác than đá và quặng sắt là ngành mũi nhọn chiếm 50% GRDP.',
          'Khu vực Dịch vụ chưa phát triển và đóng góp dưới 10% thu ngân sách.',
        ],
        sol: 'Tư liệu nêu rõ Công nghiệp – Xây dựng và Dịch vụ chiếm trên $95\\%$ GRDP; nông nghiệp dù dưới $5\\%$ tỉ trọng nhưng thâm canh công nghệ cao (cao su, điều, nông nghiệp đô thị).',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Ý nghĩa chiến lược của việc kết nối đồng bộ các tuyến Vành đai 3, Vành đai 4 TP.HCM với cụm cảng nước sâu Cái Mép – Thị Vải và cảng hàng không quốc tế Long Thành là gì?',
        ok: 'Giảm chi phí và thời gian logistics liên vùng, giải tỏa ùn tắc xuyên tâm nội đô TP.HCM và nâng tầm vùng thành trung tâm trung chuyển hàng hóa – hàng không quốc tế.',
        bad: [
          'Chuyển toàn bộ các khu công nghiệp từ Bình Dương, Đồng Nai vào trung tâm Quận 1 TP.HCM.',
          'Thay thế hoàn toàn vận tải biển quốc tế bằng vận tải đường sông nội địa.',
          'Thu hẹp quy mô giao thương giữa Đông Nam Bộ với Đồng bằng sông Cửu Long và Tây Nguyên.',
        ],
        sol: 'Hạ tầng vành đai liên vùng + cảng nước sâu đón tàu siêu trọng + sân bay trung chuyển quốc tế tháo gỡ điểm nghẽn chi phí logistics và giảm tải xe container đi xuyên nội thành TP.HCM.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Vì sao Đông Nam Bộ buộc phải đẩy mạnh chuyển dịch từ các ngành gia công thâm dụng lao động giản đơn (dệt may, da giày gia công thô) sang công nghiệp bán dẫn, công nghệ cao và dịch vụ tài chính giá trị gia tăng lớn?',
        ok: 'Do quỹ đất công nghiệp và chi phí sinh hoạt đô thị đã cao, áp lực môi trường – hạ tầng lớn, cần tăng năng suất lao động để thoát bẫy gia công giá trị thấp.',
        bad: [
          'Do vùng Đông Nam Bộ đang rơi vào tình trạng thiếu hụt hoàn toàn nguồn lao động trẻ có trình độ.',
          'Do thị trường thế giới đã ngừng tiêu thụ hoàn toàn các sản phẩm hàng tiêu dùng.',
          'Do vùng không có khả năng thu hút vốn đầu tư trực tiếp nước ngoài (FDI).',
        ],
        sol: 'Khi mặt bằng đất đai, tiền lương và áp lực dân số cơ học tại Đông Nam Bộ đã chạm ngưỡng cao, tăng trưởng theo chiều rộng (nhiều đất, nhiều công nhân giá rẻ) không còn dư địa $\\Rightarrow$ bắt buộc chuyển sang **tăng trưởng theo chiều sâu** dựa trên hàm lượng tri thức và công nghệ cao.',
        b: 0.4,
      },
    ],
  },

  // Đề 3: Năng lượng tái tạo Duyên hải Nam Trung Bộ
  {
    sectionLabel: 'Phần 3.2 · Suy luận Địa lí (115–117)',
    topicTag: 'Suy luận Khoa học · Địa lí (Năng lượng tái tạo Nam Trung Bộ)',
    stimulusMd:
      '**Đọc tư liệu Địa lí sau và trả lời các câu hỏi từ 115 đến 117:**\n\n' +
      'Khu vực cực Nam Trung Bộ (đặc biệt Ninh Thuận, Bình Thuận — nay thuộc vùng Duyên hải Nam Trung Bộ) sở hữu số giờ nắng cao bậc nhất cả nước ($2\\,600 - 3\\,000$ giờ/năm), cường độ bức xạ mặt trời trung bình trên $5{,}2\\text{ kWh/m}^2\\text{/ngày}$, lượng mưa thấp ít bão trực tiếp và tốc độ gió ven biển – ngoài khơi ổn định ở mức $7 - 9\\text{ m/s}$. Nhờ lợi thế này, hàng loạt nhà máy điện mặt trời và điện gió quy mô lớn đã phát triển nhanh, biến vùng đất khô hạn trước đây thành trung tâm năng lượng sạch trọng điểm quốc gia.',
    items: [
      {
        cog: 'BIET',
        q: 'Lợi thế tự nhiên nổi trội nhất giúp Ninh Thuận – Bình Thuận trở thành trung tâm điện mặt trời và điện gió hàng đầu Việt Nam là:',
        ok: 'Số giờ nắng và bức xạ mặt trời rất cao quanh năm kết hợp trường gió ven biển – ngoài khơi mạnh, ổn định.',
        bad: [
          'Trữ lượng than đá và dầu mỏ trên đất liền lớn nhất Đông Nam Á.',
          'Mạng lưới sông lớn dốc đứng quanh năm đầy nước thuận lợi cho đại thủy điện.',
          'Lượng mưa trung bình trên 3.500 mm/năm phân bố đều suốt 12 tháng.',
        ],
        sol: 'Tư liệu chỉ rõ hai nguồn tài nguyên khí hậu đặc trưng của cực Nam Trung Bộ: nắng bức xạ cao ($2600-3000\\text{ giờ/năm}$), mưa ít và tốc độ gió ven biển – ngoài khơi $7-9\\text{ m/s}$ ổn định.',
        b: -0.5,
      },
      {
        cog: 'HIEU',
        q: 'Thách thức kỹ thuật lớn nhất đối với hệ thống lưới điện quốc gia khi tỉ trọng điện mặt trời và điện gió tăng đột biến nhưng chưa có đủ hệ thống lưu trữ năng lượng là gì?',
        ok: 'Tính phụ thuộc thời tiết và biến động theo giờ trong ngày (điện mặt trời đạt đỉnh buổi trưa nhưng bằng 0 vào cao điểm tối), gây áp lực điều độ và nghẽn truyền tải.',
        bad: [
          'Điện mặt trời phát ra dòng điện có tần số tự tăng gấp mười lần vào ban đêm.',
          'Tua-bin điện gió tiêu thụ lượng nước ngọt làm mát lớn hơn nhà máy nhiệt điện than.',
          'Các tấm pin mặt trời thải trực tiếp khí SO₂ gây mưa acid quanh nhà máy.',
        ],
        sol: 'Năng lượng mặt trời chỉ phát ban ngày (cực đại 11h–13h) trong khi phụ tải sinh hoạt tăng vọt lúc 18h–21h tối $\\Rightarrow$ đòi hỏi lưới truyền tải cao áp $500\\text{ kV}$, thủy điện tích năng và pin lưu trữ (BESS) để cân bằng công suất.',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Mô hình kinh tế nào giúp tận dụng hiệu quả tài nguyên đất bán khô hạn tại Ninh Thuận – Bình Thuận để kết hợp hài hòa giữa năng lượng sạch và sinh kế nông nghiệp địa phương?',
        ok: 'Điện mặt trời kết hợp nông nghiệp công nghệ cao dưới tán pin (trồng cây chịu hạn tưới nhỏ giọt, chăn nuôi cừu) giúp giảm bốc hơi mặt đất và tạo thu nhập kép trên một diện tích.',
        bad: [
          'Chuyển toàn bộ đất trồng nho, thanh long màu mỡ nhất sang đổ bê tông kín làm sân đặt pin.',
          'Phá bỏ rừng phòng hộ đầu nguồn để lấy mặt bằng lắp đặt tua-bin gió.',
          'Dùng nước biển chưa qua khử muối tưới trực tiếp cho đồng cỏ dưới tấm pin.',
        ],
        sol: 'Mô hình **nông – quang điện (*agrivoltaics*)** tận dụng bóng râm bán phần của giàn pin cao để giảm bức xạ gắt và giảm bốc hơi nước trên đất khô hạn, vừa thu điện sạch vừa nuôi cừu/trồng cây chịu hạn tưới nhỏ giọt.',
        b: 0.4,
      },
    ],
  },

  // Đề 4: Đô thị hóa Việt Nam
  {
    sectionLabel: 'Phần 3.2 · Suy luận Địa lí (115–117)',
    topicTag: 'Suy luận Khoa học · Địa lí (Đô thị hóa Việt Nam)',
    stimulusMd:
      '**Đọc tư liệu Địa lí dân cư sau và trả lời các câu hỏi từ 115 đến 117:**\n\n' +
      'Tỉ lệ dân thành thị của Việt Nam đã tăng nhanh từ $23{,}7\\%$ (năm 1999) lên trên $38\\%$ – $42\\%$ trong những năm gần đây, gắn liền với quá trình công nghiệp hóa và hiện đại hóa. Khu vực đô thị đóng góp khoảng $70\\%$ GDP cả nước, là động lực đổi mới sáng tạo và tiêu dùng dịch vụ. Tuy nhiên, dân cư thành thị vẫn tập trung mật độ rất cao tại lõi trung tâm của hai siêu đô thị Hà Nội và TP.HCM, trong khi hệ thống hạ tầng giao thông công cộng khối lượng lớn, thoát nước và nhà ở xã hội chưa phát triển tương xứng tốc độ tăng dân số cơ học.',
    items: [
      {
        cog: 'BIET',
        q: 'Nhận định nào sau đây phản ánh đúng vai trò kinh tế của hệ thống đô thị Việt Nam theo tư liệu?',
        ok: 'Tuy chiếm khoảng trên dưới 40% dân số nhưng khu vực đô thị đóng góp tới khoảng 70% GDP cả nước.',
        bad: [
          'Tỉ lệ dân thành thị của Việt Nam đã vượt mức 85% cao nhất thế giới.',
          'Khu vực đô thị chủ yếu sản xuất nông nghiệp tự cấp tự túc và đóng góp dưới 20% GDP.',
          'Quá trình đô thị hóa ở Việt Nam diễn ra hoàn toàn tách rời quá trình công nghiệp hóa.',
        ],
        sol: 'Tư liệu nêu rõ tỉ lệ dân thành thị đạt khoảng $38\\% - 42\\%$ nhưng đóng góp tới khoảng **$70\\%$ GDP cả nước** nhờ năng suất công nghiệp – dịch vụ vượt trội.',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Nguyên nhân chủ yếu tạo nên làn sóng tăng dân số cơ học (nhập cư) mạnh vào các đô thị lớn như TP.HCM và vùng phụ cận là gì?',
        ok: 'Chênh lệch lớn về cơ hội việc làm, mức thu nhập, cơ sở giáo dục đại học – y tế chuyên sâu và dịch vụ hiện đại giữa đô thị lớn với vùng nông thôn.',
        bad: [
          'Tỉ suất sinh tự nhiên của cư dân nội thành TP.HCM cao gấp ba lần vùng núi Tây Bắc.',
          'Chi phí nhà ở và sinh hoạt tại lõi trung tâm đô thị rẻ hơn vùng nông thôn.',
          'Khí hậu nội thành mát mẻ hơn các vùng cao nguyên như Đà Lạt hay Mộc Châu.',
        ],
        sol: 'Trong Địa lí dân cư, **lực hút kinh tế – xã hội** (việc làm công nghiệp – dịch vụ, thu nhập, đại học, bệnh viện tuyến cuối) là động lực quyết định dòng di cư nông thôn – thành thị.',
        b: 0.0,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Giải pháp quy hoạch không gian nào là căn cơ nhất để giải bài toán quá tải hạ tầng lõi trung tâm mà vẫn giữ vững sức bật tăng trưởng của vùng đại đô thị?',
        ok: 'Phát triển mô hình đô thị đa cực với các đô thị vệ tinh gắn khu công nghệ cao – đại học, kết nối trực tiếp bằng đường sắt đô thị (TOD) và đường vành đai.',
        bad: [
          'Cấm hoàn toàn người lao động ngoại tỉnh đến làm việc tại các khu công nghiệp và khu chế xuất.',
          'Dồn thêm toàn bộ trường đại học và bệnh viện mới vào các quận lõi lịch sử trung tâm.',
          'Thu hẹp mạng lưới xe buýt và tàu điện để mở rộng vỉa hè thành bãi đỗ xe cá nhân.',
        ],
        sol: 'Quy hoạch **đô thị đa cực + định hướng giao thông công cộng (TOD — Transit-Oriented Development)** phân bổ lại việc làm, trường học và nhà ở ra các cực vệ tinh (như Thủ Đức, Hòa Lạc, Bình Dương...) kết nối Metro tốc độ cao.',
        b: 0.3,
      },
    ],
  },

  // Đề 5: Tổng hợp Kinh tế biển Việt Nam
  {
    sectionLabel: 'Phần 3.2 · Suy luận Địa lí (115–117)',
    topicTag: 'Suy luận Khoa học · Địa lí (Kinh tế biển đảo Việt Nam)',
    stimulusMd:
      '**Đọc tư liệu Địa lí biển đảo sau và trả lời các câu hỏi từ 115 đến 117:**\n\n' +
      'Việt Nam là quốc gia biển có đường bờ biển dài $3\\,260\\text{ km}$ từ Quảng Ninh đến Kiên Giang và vùng biển thuộc chủ quyền, quyền chủ quyền, quyền tài phán rộng khoảng $1$ triệu $\\text{km}^2$ trên Biển Đông, với hơn $3\\,000$ hòn đảo lớn nhỏ và hai quần đảo Hoàng Sa, Trường Sa. Chiến lược phát triển bền vững kinh tế biển Việt Nam tập trung phát triển đồng bộ các ngành: kinh tế hàng hải – cảng biển nước sâu, du lịch biển đảo sinh thái, khai thác – nuôi trồng hải sản bền vững, năng lượng tái tạo biển và khai thác khoáng sản biển gắn chặt với bảo tồn đa dạng sinh học và bảo vệ chủ quyền biển đảo.',
    items: [
      {
        cog: 'BIET',
        q: 'Điều kiện tự nhiên nào giúp bờ biển Việt Nam (đặc biệt vùng Duyên hải miền Trung và Đông Nam Bộ) rất thuận lợi để xây dựng các **cảng biển nước sâu** đón tàu trọng tải lớn?',
        ok: 'Có nhiều vũng, vịnh kín gió, mực nước sâu sát bờ, ít bị phù sa sông lớn bồi lấp và nằm gần tuyến hàng hải quốc tế huyết mạch qua Biển Đông.',
        bad: [
          'Thềm lục địa nông phẳng kéo dài hàng trăm kilômét với lượng phù sa bồi tụ cực lớn mỗi năm.',
          'Mặt biển đóng băng vào mùa đông giúp tàu thuyền neo đậu không bị sóng đánh.',
          'Toàn bộ bờ biển là vách băng dựng đứng tách biệt hoàn toàn với các tuyến giao thông đường bộ.',
        ],
        sol: 'Các vịnh nước sâu kín gió ít phù sa bồi lấp (Vân Phong, Cam Ranh, Dung Quất, Đà Nẵng, Cái Mép – Thị Vải) sát luồng hàng hải quốc tế là lợi thế vàng cho cảng trung chuyển nước sâu.',
        b: -0.3,
      },
      {
        cog: 'HIEU',
        q: 'Vì sao ngành thủy sản biển Việt Nam hiện nay chủ trương **giảm cường độ khai thác ven bờ**, đẩy mạnh **nuôi trồng hải sản công nghệ cao trên biển (mariculture)** và đánh bắt xa bờ có truy xuất nguồn gốc (chống khai thác IUU)?',
        ok: 'Vì nguồn lợi hải sản ven bờ đã suy giảm do khai thác quá mức; chuyển sang nuôi biển xa bờ và chống IUU vừa tái tạo nguồn lợi tự nhiên vừa đáp ứng chuẩn xuất khẩu quốc tế.',
        bad: [
          'Vì vùng biển ven bờ Việt Nam không còn bất kỳ loài sinh vật biển nào sinh sống.',
          'Vì chi phí đóng tàu đánh bắt xa bờ rẻ hơn nhiều lần so với thuyền nan ven bờ.',
          'Vì thị trường quốc tế chỉ nhập khẩu cá đánh bắt bằng lưới mắt nhỏ ven bờ.',
        ],
        sol: 'Giảm áp lực đánh bắt ven bờ giúp phục hồi bãi đẻ hải sản tự nhiên; nuôi biển công nghiệp và tuân thủ chống khai thác bất hợp pháp (IUU) mở rộng thị trường xuất khẩu giá trị cao (EU, Mỹ, Nhật) và khẳng định sự hiện diện dân sự hợp pháp trên vùng biển chủ quyền.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Mối quan hệ biện chứng giữa **phát triển kinh tế biển** và **bảo vệ chủ quyền, an ninh biển đảo** của Việt Nam được thể hiện đúng nhất qua nhận định nào?',
        ok: 'Kinh tế biển vững mạnh tạo tiềm lực vật chất và sự hiện diện thường xuyên của ngư dân – doanh nghiệp trên biển; ngược lại chủ quyền, an ninh vững chắc tạo môi trường hòa bình để đầu tư kinh tế biển lâu dài.',
        bad: [
          'Phải tạm dừng toàn bộ hoạt động giao thông hàng hải và du lịch biển để ưu tiên tuyệt đối cho quốc phòng.',
          'Chỉ tập trung khai thác tối đa dầu khí và hải sản trước, sau năm 2050 mới chú trọng bảo vệ môi trường và chủ quyền.',
          'Kinh tế biển và quốc phòng biển đảo là hai lĩnh vực tách biệt hoàn toàn không tác động qua lại.',
        ],
        sol: 'Mỗi con tàu vươn khơi hợp pháp, mỗi giàn khoan, trạm điện gió ngoài khơi và xã đảo phát triển là một "cột mốc sống" bảo vệ chủ quyền; đồng thời thế trận quốc phòng – an ninh trên biển bảo đảm an toàn cho giao thương và đầu tư kinh tế biển.',
        b: 0.3,
      },
    ],
  },
]

const ECON_LAW_CLUSTERS_5: ScienceClusterSeed[] = [
  // Đề 1: Cung - Cầu & Giá trần thị trường
  {
    sectionLabel: 'Phần 3.2 · Suy luận Kinh tế – Pháp luật (118–120)',
    topicTag: 'Suy luận Khoa học · Kinh tế & Pháp luật (Cung – Cầu)',
    stimulusMd:
      '**Đọc tình huống Kinh tế học sau và trả lời các câu hỏi từ 118 đến 120:**\n\n' +
      'Trên thị trường mặt hàng thiết bị lọc nước gia đình tại một vùng đô thị, hàm cầu hằng tháng là $Q_D = 120 - 2P$ và hàm cung hằng tháng là $Q_S = 3P - 30$, trong đó $P$ là mức giá bán (đơn vị: trăm nghìn đồng/chiếc) và $Q_D, Q_S$ là sản lượng (đơn vị: nghìn chiếc). Sau một đợt lũ lụt bất thường làm nhu cầu nước sạch cấp bách, chính quyền xem xét hai phương án hỗ trợ người dân: **Phương án A** là áp đặt mức **giá trần tối đa** $P_{\\text{trần}} = 22$ (trăm nghìn đồng/chiếc) mà không trợ cấp nguồn cung; **Phương án B** là giữ giá thị trường linh hoạt nhưng phát phiếu hỗ trợ trực tiếp cho hộ nghèo và miễn thuế vận chuyển để khuyến khích nhà máy tăng cung.',
    items: [
      {
        cog: 'BIET',
        q: 'Trước khi có sự can thiệp chính sách (với hàm cầu $Q_D = 120 - 2P$ và hàm cung $Q_S = 3P - 30$), mức giá cân bằng $P^*$ và sản lượng cân bằng $Q^*$ của thị trường là:',
        ok: '$P^* = 30$ (trăm nghìn đồng/chiếc) và $Q^* = 60$ (nghìn chiếc).',
        bad: [
          '$P^* = 18$ (trăm nghìn đồng/chiếc) và $Q^* = 84$ (nghìn chiếc).',
          '$P^* = 30$ (trăm nghìn đồng/chiếc) và $Q^* = 90$ (nghìn chiếc).',
          '$P^* = 25$ (trăm nghìn đồng/chiếc) và $Q^* = 70$ (nghìn chiếc).',
        ],
        sol: 'Điều kiện cân bằng thị trường $Q_D = Q_S \\Leftrightarrow 120 - 2P = 3P - 30 \\Leftrightarrow 5P = 150 \\Leftrightarrow P^* = \\mathbf{30}$. Thay vào hàm cầu: $Q^* = 120 - 2\\cdot 30 = \\mathbf{60}$ (nghìn chiếc).',
        b: -0.3,
      },
      {
        cog: 'HIEU',
        q: 'Nếu áp dụng cứng nhắc **Phương án A** (áp giá trần $P_{\\text{trần}} = 22 < P^* = 30$ mà không tăng cung), trạng thái nào sẽ xảy ra ngay trên thị trường?',
        ok: 'Thiếu hụt hàng hóa (cầu vượt cung) $40$ nghìn chiếc, dễ phát sinh xếp hàng khan hiếm và chợ đen.',
        bad: [
          'Dư thừa hàng hóa (cung vượt cầu) $40$ nghìn chiếc tồn kho.',
          'Thị trường vẫn cân bằng ở mức $76$ nghìn chiếc bán ra thực tế.',
          'Các nhà sản xuất tự nguyện tăng sản lượng cung từ $60$ lên $76$ nghìn chiếc.',
        ],
        sol: 'Tại $P = 22$: lượng cầu tăng lên $Q_D = 120 - 2(22) = 76$ (nghìn chiếc), nhưng lượng cung giảm xuống chỉ còn $Q_S = 3(22) - 30 = 36$ (nghìn chiếc) $\\Rightarrow$ **thiếu hụt $Q_D - Q_S = 76 - 36 = 40$ nghìn chiếc**!',
        b: 0.2,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Vì sao về mặt kinh tế – xã hội, **Phương án B** lại khắc phục được hạn chế của Phương án A trong tình huống khẩn cấp trên?',
        ok: 'Vì vừa hỗ trợ đúng nhóm hộ nghèo tăng sức mua, vừa giảm chi phí đầu vào để dịch chuyển đường cung sang phải, giúp tăng thực chất số máy lọc nước tới tay người dân thay vì gây khan hiếm.',
        bad: [
          'Vì Phương án B ép buộc các nhà máy phải bán lỗ dưới giá thành sản xuất.',
          'Vì miễn thuế vận chuyển làm đường cung dịch chuyển sang trái khiến giá tăng vọt.',
          'Vì phiếu hỗ trợ hộ nghèo làm giảm nhu cầu sử dụng nước sạch của xã hội.',
        ],
        sol: 'Giảm chi phí vận chuyển dịch chuyển **đường cung sang phải** (tăng lượng hàng thực tế trên thị trường và hạ nhiệt giá tự nhiên), kết hợp trợ cấp trực tiếp đúng đối tượng yếu thế giúp không làm đứt gãy động lực cung ứng.',
        b: 0.5,
      },
    ],
  },

  // Đề 2: Tín chỉ Carbon & Ngoại ứng môi trường
  {
    sectionLabel: 'Phần 3.2 · Suy luận Kinh tế – Pháp luật (118–120)',
    topicTag: 'Suy luận Khoa học · Kinh tế & Pháp luật (Tín chỉ Carbon)',
    stimulusMd:
      '**Đọc ngữ liệu Kinh tế – Pháp luật môi trường sau và trả lời các câu hỏi từ 118 đến 120:**\n\n' +
      'Theo Luật Bảo vệ môi trường năm 2020 và lộ trình vận hành sàn giao dịch carbon tại Việt Nam, Nhà nước phân bổ **hạn ngạch phát thải khí nhà kính** cho các cơ sở sản xuất phát thải lớn (nhiệt điện, thép, xi măng). Mỗi **tín chỉ carbon** tương đương quyền phát thải $1$ tấn $\\text{CO}_2$ (hoặc lượng khí nhà kính khác quy đổi tương đương $1\\text{ tấn CO}_2\\text{e}$). Doanh nghiệp cải tiến công nghệ cắt giảm phát thải thấp hơn hạn ngạch được cấp có quyền **bán phần hạn ngạch dư / tín chỉ carbon** trên sàn cho doanh nghiệp phát thải vượt mức; doanh nghiệp vượt hạn ngạch mà không mua bù đủ tín chỉ sẽ bị xử phạt hành chính nghiêm khắc.',
    items: [
      {
        cog: 'BIET',
        q: 'Theo quy chuẩn nêu trong ngữ liệu, $1$ tín chỉ carbon được quy đổi tương đương với đại lượng nào?',
        ok: '$1$ tấn $\\text{CO}_2$ (hoặc lượng khí nhà kính khác quy đổi tương đương $1$ tấn $\\text{CO}_2\\text{e}$).',
        bad: [
          '$1\\,000$ tấn $\\text{CO}_2$ phát thải trong một năm tài chính.',
          '$1$ kilôgam than đá nguyên khai sử dụng trong lò đốt.',
          '$1$ hecta đất khu công nghiệp được cấp phép xây dựng.',
        ],
        sol: 'Ngữ liệu quy định rõ: *«Mỗi tín chỉ carbon tương đương quyền phát thải 1 tấn CO₂ (hoặc lượng khí nhà kính khác quy đổi tương đương 1 tấn CO₂e)»*.',
        b: -0.5,
      },
      {
        cog: 'HIEU',
        q: 'Trong năm 2026, Nhà máy Xi măng X được cấp hạn ngạch tối đa $500\\,000$ tấn $\\text{CO}_2\\text{e}$. Nhờ lắp đặt hệ thống thu hồi nhiệt khí thải phát điện, nhà máy chỉ phát thải thực tế $440\\,000$ tấn $\\text{CO}_2\\text{e}$. Nếu giá giao dịch trên sàn là $250\\,000$ đồng/tín chỉ, Nhà máy X có thể thu thêm bao nhiêu tiền từ bán phần hạn ngạch tiết kiệm được?',
        ok: '$15$ tỉ đồng',
        bad: ['$110$ tỉ đồng', '$1{,}5$ tỉ đồng', '$125$ tỉ đồng'],
        sol: 'Số lượng hạn ngạch tiết kiệm được $= 500\\,000 - 440\\,000 = 60\\,000$ tín chỉ.\nDoanh thu bán tín chỉ $= 60\\,000 \\times 250\\,000 = 15\\,000\\,000\\,000$ đồng $= \\mathbf{15\\text{ tỉ đồng}}$.',
        b: 0.0,
      },
      {
        cog: 'VAN_DUNG',
        q: 'So với biện pháp mệnh lệnh hành chính áp đồng loạt một mức cắt giảm cứng nhắc cho mọi nhà máy, cơ chế **thị trường giao dịch hạn ngạch & tín chỉ carbon** có ưu thế kinh tế vượt trội nào?',
        ok: 'Nội hóa chi phí môi trường vào giá thành, tạo động lực tài chính trực tiếp thưởng cho doanh nghiệp đổi mới công nghệ xanh với chi phí giảm phát thải toàn xã hội thấp nhất.',
        bad: [
          'Cho phép các doanh nghiệp xả thải không giới hạn mà không tốn bất kỳ chi phí nào.',
          'Xóa bỏ hoàn toàn vai trò giám sát và quy định tổng trần phát thải của Nhà nước.',
          'Làm cho các doanh nghiệp đầu tư công nghệ sạch bị thua thiệt chi phí hơn doanh nghiệp công nghệ lạc hậu.',
        ],
        sol: 'Cơ chế *Cap-and-Trade* vừa khóa chặt **tổng trần phát thải toàn ngành** do Nhà nước ấn định (*Cap*), vừa để những nhà máy có chi phí cắt giảm rẻ nhất giảm sâu hơn để bán tín chỉ (*Trade*), tối ưu hóa chi phí chuyển đổi xanh toàn nền kinh tế.',
        b: 0.4,
      },
    ],
  },

  // Đề 3: Quyền tự do kinh doanh & Bảo vệ người tiêu dùng
  {
    sectionLabel: 'Phần 3.2 · Suy luận Kinh tế – Pháp luật (118–120)',
    topicTag: 'Suy luận Khoa học · Kinh tế & Pháp luật (Pháp luật Kinh doanh)',
    stimulusMd:
      '**Đọc tình huống Pháp luật sau và trả lời các câu hỏi từ 118 đến 120:**\n\n' +
      'Hiến pháp năm 2013 và Luật Doanh nghiệp khẳng định công dân có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm, đồng thời có nghĩa vụ kê khai, nộp thuế đầy đủ và bảo đảm tiêu chuẩn chất lượng, an toàn sản phẩm. Công ty TNHH Thực phẩm $H$ đăng ký kinh doanh thực phẩm bổ sung dinh dưỡng hợp pháp. Tuy nhiên, khi bán hàng qua phiên phát trực tiếp (*livestream*), giám đốc Công ty $H$ đã thuê người nổi tiếng quảng cáo sản phẩm có công dụng "chữa khỏi dứt điểm bệnh tiểu đường thay thế thuốc kê đơn" dù hồ sơ công bố chỉ là thực phẩm bổ sung, đồng thời bỏ ngoài sổ sách $40\\%$ doanh thu chuyển khoản cá nhân để không kê khai thuế giá trị gia tăng và thuế thu nhập doanh nghiệp.',
    items: [
      {
        cog: 'BIET',
        q: 'Theo quy định của Hiến pháp và pháp luật Việt Nam, phạm vi quyền tự do kinh doanh của công dân và doanh nghiệp được xác định theo nguyên tắc nào?',
        ok: 'Được tự do kinh doanh trong những ngành nghề mà pháp luật không cấm (và phải đáp ứng đủ điều kiện đối với ngành nghề kinh doanh có điều kiện).',
        bad: [
          'Chỉ được kinh doanh những mặt hàng được cơ quan hành chính địa phương chỉ định cụ thể từng tháng.',
          'Được kinh doanh bất kỳ hàng hóa, dịch vụ nào miễn là người mua tự nguyện trả tiền.',
          'Không cần đăng ký kinh doanh hay công bố chất lượng khi bán hàng qua mạng xã hội.',
        ],
        sol: 'Điều 33 Hiến pháp 2013 quy định: *«Mọi người có quyền tự do kinh doanh trong những ngành nghề mà pháp luật không cấm»* kèm điều kiện luật định với ngành nghề kinh doanh có điều kiện (như thực phẩm, y tế).',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Trong tình huống trên, Công ty $H$ đã đồng thời vi phạm hai nhóm nghĩa vụ pháp lí cơ bản nào của chủ thể kinh doanh?',
        ok: 'Quảng cáo gian dối xâm phạm quyền lợi người tiêu dùng (thổi phồng thực phẩm bổ sung thành thuốc chữa bệnh) và hành vi trốn thuế (che giấu 40% doanh thu ngoài sổ sách).',
        bad: [
          'Kinh doanh ngành nghề bị pháp luật cấm tuyệt đối và vi phạm quyền sở hữu công nghiệp.',
          'Vi phạm pháp luật lao động về tiền lương tối thiểu và phá sản doanh nghiệp trái phép.',
          'Chỉ vi phạm quy tắc ứng xử đạo đức nghề nghiệp chứ chưa vi phạm quy định pháp luật.',
        ],
        sol: 'Công ty $H$ đăng ký ngành nghề hợp pháp, nhưng vi phạm nghiêm trọng: (1) Luật Quảng cáo & Luật Bảo vệ quyền lợi người tiêu dùng (quảng cáo thực phẩm chức năng như thuốc chữa bệnh) và (2) Luật Quản lí thuế (để ngoài sổ sách kế toán $40\\%$ doanh thu nhằm trốn thuế).',
        b: 0.0,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Về trách nhiệm pháp lí đối với người nổi tiếng nhận thù lao phát ngôn quảng cáo sai sự thật ("chữa khỏi bệnh thay thuốc") trên livestream dù không kiểm chứng hồ sơ công bố sản phẩm, nhận định nào sau đây phù hợp quy định pháp luật bảo vệ người tiêu dùng hiện hành?',
        ok: 'Người chuyển tải sản phẩm quảng cáo có ảnh hưởng vẫn phải chịu trách nhiệm pháp lí (bị xử phạt hành chính, buộc cải chính công khai và liên đới bồi thường nếu gây thiệt hại) khi cung cấp thông tin sai lệch chưa kiểm chứng.',
        bad: [
          'Người nổi tiếng được miễn trừ hoàn toàn mọi trách nhiệm pháp lí vì chỉ đọc theo kịch bản do Công ty H đưa.',
          'Người mua hàng trên mạng tự chịu toàn bộ rủi ro vì giao dịch trực tuyến không thuộc phạm vi điều chỉnh của pháp luật.',
          'Chỉ có nền tảng mạng xã hội nước ngoài phải nộp phạt thay cho Công ty H và người quảng cáo.',
        ],
        sol: 'Theo Luật Bảo vệ quyền lợi người tiêu dùng 2023 và pháp luật về quảng cáo, cá nhân có ảnh hưởng (*influencer/KOL*) giới thiệu sản phẩm có nghĩa vụ kiểm chứng tài liệu công bố và chịu trách nhiệm pháp lí trực tiếp/liên đới về thông tin sai sự thật mình truyền tải.',
        b: 0.4,
      },
    ],
  },

  // Đề 4: Chính sách tiền tệ, Lãi suất & Lạm phát
  {
    sectionLabel: 'Phần 3.2 · Suy luận Kinh tế – Pháp luật (118–120)',
    topicTag: 'Suy luận Khoa học · Kinh tế & Pháp luật (Lạm phát & Lãi suất)',
    stimulusMd:
      '**Đọc ngữ liệu Kinh tế vĩ mô sau và trả lời các câu hỏi từ 118 đến 120:**\n\n' +
      '**Lạm phát** là sự tăng mức giá chung một cách liên tục của hàng hóa và dịch vụ theo thời gian, làm suy giảm sức mua của đồng tiền. Trong kinh tế học, mối liên hệ xấp xỉ giữa lãi suất danh nghĩa ($i$), tỉ lệ lạm phát ($\\pi$) và **lãi suất thực** ($r$) được biểu diễn bởi hệ thức Fisher: $r \\approx i - \\pi$. Năm 2026, anh Nam gửi tiết kiệm kỳ hạn $1$ năm số tiền $200$ triệu đồng với lãi suất danh nghĩa ngân hàng công bố là $i = 6{,}5\\%/\\text{năm}$, trong khi chỉ số giá tiêu dùng (CPI) cả năm đó tăng $\\pi = 4{,}0\\%$.',
    items: [
      {
        cog: 'BIET',
        q: 'Theo hệ thức Fisher nêu trong ngữ liệu, mức **lãi suất thực** $r$ mà khoản tiền gửi tiết kiệm của anh Nam nhận được trong năm đó xấp xỉ bằng:',
        ok: '$2{,}5\\%/\\text{năm}$',
        bad: ['$10{,}5\\%/\\text{năm}$', '$6{,}5\\%/\\text{năm}$', '$-2{,}5\\%/\\text{năm}$'],
        sol: '$r \\approx i - \\pi = 6{,}5\\% - 4{,}0\\% = \\mathbf{2{,}5\\%/\\text{năm}}$ (số tiền danh nghĩa tăng $6{,}5\\%$ nhưng mặt bằng giá hàng hóa đã tăng $4{,}0\\%$ nên sức mua thực tế tăng khoảng $2{,}5\\%$).',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Mức lạm phát $4{,}0\\%/\\text{năm}$ (lạm phát một con số dưới $10\\%/\\text{năm}$, nằm trong mục tiêu kiểm soát vĩ mô) thuộc loại hình lạm phát nào và tác động ra sao đến nền kinh tế?',
        ok: 'Lạm phát vừa phải (tự nhiên) — ở mức kiểm soát được, giúp kích thích đầu tư, lưu thông hàng hóa mà không gây xáo trộn lớn đời sống.',
        bad: [
          'Lạm phát phi mã — làm đồng tiền mất giá hàng trăm phần trăm mỗi năm.',
          'Siêu lạm phát — làm tê liệt hoàn toàn hệ thống thanh toán tiền tệ quốc gia.',
          'Giảm phát — làm mức giá chung giảm liên tục khiến doanh nghiệp thu hẹp sản xuất.',
        ],
        sol: 'Phân loại chuẩn Kinh tế học: $< 10\\%/\\text{năm}$ là **lạm phát vừa phải**; từ $10\\%$ đến dưới $1000\\%$ (2–3 chữ số) là **lạm phát phi mã**; $\\ge 1000\\%$ là **siêu lạm phát**.',
        b: 0.0,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Giả sử nền kinh tế xuất hiện dấu hiệu tăng trưởng quá nóng khiến lạm phát do cầu kéo tăng vọt lên $14\\%/\\text{năm}$. Nhóm biện pháp điều hành vĩ mô nào dưới đây của Ngân hàng Trung ương và Chính phủ giúp **kiềm chế lạm phát** đúng quy luật kinh tế?',
        ok: 'Thực hiện chính sách tiền tệ thắt chặt hợp lí (tăng lãi suất điều hành, hút bớt tiền lưu thông), kiểm soát chi tiêu công dàn trải và tháo gỡ nguồn cung hàng hóa thiết yếu.',
        bad: [
          'In thêm một lượng lớn tiền mặt đưa vào lưu thông và hạ lãi suất cho vay xuống 0%/năm.',
          'Tăng thuế nhập khẩu nguyên vật liệu đầu vào lên gấp ba lần làm tăng chi phí sản xuất.',
          'Khuyến khích đầu cơ tích trữ lương thực, xăng dầu để đẩy tổng cầu tăng nhanh hơn nữa.',
        ],
        sol: 'Khi lạm phát cầu kéo quá cao (quá nhiều tiền đuổi theo quá ít hàng), cần **kiềm chế đà tăng cung tiền/tổng cầu nóng** (tăng lãi suất điều hành, thắt chặt tín dụng đầu cơ, tiết kiệm chi công) kết hợp **khơi thông nguồn cung hàng thiết yếu**.',
        b: 0.4,
      },
    ],
  },

  // Đề 5: Hội nhập kinh tế quốc tế FTA & Hàng rào tiêu chuẩn xanh CBAM
  {
    sectionLabel: 'Phần 3.2 · Suy luận Kinh tế – Pháp luật (118–120)',
    topicTag: 'Suy luận Khoa học · Kinh tế & Pháp luật (Hội nhập FTA & Tiêu chuẩn xanh)',
    stimulusMd:
      '**Đọc tư liệu Kinh tế quốc tế sau và trả lời các câu hỏi từ 118 đến 120:**\n\n' +
      'Việc Việt Nam tham gia các Hiệp định thương mại tự do thế hệ mới như **EVFTA** (với Liên minh châu Âu) và **CPTPP** đã mở ra lộ trình cắt giảm gần $99\\%$ dòng thuế nhập khẩu cho hàng hóa Việt Nam. Tuy nhiên, để được hưởng thuế suất ưu đãi $0\\%$, doanh nghiệp bắt buộc phải chứng minh **quy tắc xuất xứ** (*Rules of Origin* — tỉ lệ nguyên liệu nội khối hoặc chuyển đổi mã số hàng hóa). Đồng thời, EU đang triển khai **Cơ chế điều chỉnh biên giới carbon (CBAM)** và quy định chống phá rừng (**EUDR**), yêu cầu các mặt hàng như thép, nhôm, xi măng, phân bón, cà phê, gỗ phải kê khai dấu chân carbon và truy xuất vùng trồng hợp pháp.',
    items: [
      {
        cog: 'BIET',
        q: 'Theo tư liệu, điều kiện tiên quyết để một lô hàng dệt may hoặc nông sản chế biến của Việt Nam xuất sang EU được hưởng ưu đãi thuế quan theo hiệp định EVFTA là gì?',
        ok: 'Đáp ứng đầy đủ quy tắc xuất xứ hàng hóa (Rules of Origin) và các tiêu chuẩn kỹ thuật, vệ sinh an toàn của thị trường nhập khẩu.',
        bad: [
          'Chỉ cần dán nhãn đóng gói cuối cùng tại Việt Nam dù 100% thành phẩm nhập nguyên chiếc từ nước ngoài ngoài khối.',
          'Phải bán hàng với mức giá thấp hơn chi phí sản xuất trong nước (bán phá giá).',
          'Doanh nghiệp xuất khẩu bắt buộc phải là doanh nghiệp 100% vốn nhà nước.',
        ],
        sol: 'Các FTA thế hệ mới xóa bỏ thuế quan nhưng khóa chặt bằng **Quy tắc xuất xứ (ROO)** nhằm ngăn chặn gian lận thương mại mượn xuất xứ trung chuyển.',
        b: -0.4,
      },
      {
        cog: 'HIEU',
        q: 'Bản chất kinh tế của các công cụ mới như **CBAM** (định giá carbon biên giới) và **EUDR** (truy xuất không gây mất rừng) đối với doanh nghiệp xuất khẩu Việt Nam là gì?',
        ok: 'Là các hàng rào kỹ thuật và tiêu chuẩn phát triển bền vững phi thuế quan: dù thuế nhập khẩu giảm về 0%, hàng hóa phát thải carbon cao sẽ phải mua chứng chỉ bù carbon hoặc bị từ chối nhập khẩu.',
        bad: [
          'Là khoản viện trợ không hoàn lại của EU tặng cho mọi nhà máy sản xuất thép và xi măng.',
          'Là quyết định hủy bỏ toàn bộ lộ trình giảm thuế quan trong hiệp định EVFTA.',
          'Là quy định chỉ áp dụng cho các doanh nghiệp nội địa EU, miễn trừ cho hàng nhập khẩu.',
        ],
        sol: 'Trong thương mại quốc tế hiện đại, khi **hàng rào thuế quan** hạ xuống thấp theo FTA thì **hàng rào phi thuế quan xanh (tiêu chuẩn carbon, môi trường, lao động, truy xuất nguồn gốc)** trở thành bộ lọc cạnh tranh quyết định.',
        b: 0.1,
      },
      {
        cog: 'VAN_DUNG',
        q: 'Chiến lược dài hạn nào giúp doanh nghiệp xuất khẩu Việt Nam biến thách thức từ EVFTA, CBAM và EUDR thành lợi thế cạnh tranh bền vững?',
        ok: 'Đầu tư chuỗi cung ứng nguyên liệu trong nước chủ động xuất xứ, chuyển đổi sang năng lượng sạch – kiểm kê khí nhà kính ISO 14064 và số hóa mã vùng trồng từ gốc.',
        bad: [
          'Ngừng hoàn toàn xuất khẩu sang các thị trường phát triển để tránh phải kiểm kê phát thải.',
          'Nhập nguyên phẩm từ nước thứ ba rồi thay bao bì nhãn mác Việt Nam để lách quy tắc xuất xứ.',
          'Cắt giảm chi phí xử lí chất thải môi trường để hạ giá bán thấp nhất bằng mọi giá.',
        ],
        sol: 'Chủ động nội địa hóa vùng nguyên liệu + chuyển đổi xanh + minh bạch truy xuất số hóa giúp doanh nghiệp vừa hưởng trọn thuế $0\\%$ EVFTA, vừa vượt rào CBAM/EUDR và nâng đẳng cấp thương hiệu quốc gia (lách xuất xứ sẽ bị phạt phòng vệ thương mại cực nặng!).',
        b: 0.3,
      },
    ],
  },
]

/**
 * Generates Questions 91–120 (Phần 3 · Tư duy Khoa học: 12 Logic & Số liệu + 18 Suy luận Khoa học)
 * across 5 distinct exams (5 × 30 = 150 unique questions, 0 duplicates!).
 */
export function buildVactPart3ScienceLogic(
  examIdx: VactExamIndex,
  examId: string,
): ExamQuestion[] {
  const e = examIdx
  const s = e * 17 + 3
  return [
    ...emitCluster(examId, 91, s + 1, buildLogicOrderingCluster(e)),
    ...emitCluster(examId, 94, s + 5, buildVerifiedLogicSelectionCluster(e)),
    ...emitCluster(examId, 97, s + 9, buildDataTableClusterA(e)),
    ...emitCluster(examId, 100, s + 13, buildDataTableClusterB(e)),
    ...emitCluster(examId, 103, s + 17, PHYSICS_CLUSTERS_5[e]),
    ...emitCluster(examId, 106, s + 21, CHEMISTRY_CLUSTERS_5[e]),
    ...emitCluster(examId, 109, s + 25, BIOLOGY_CLUSTERS_5[e]),
    ...emitCluster(examId, 112, s + 29, HISTORY_CLUSTERS_5[e]),
    ...emitCluster(examId, 115, s + 33, GEOGRAPHY_CLUSTERS_5[e]),
    ...emitCluster(examId, 118, s + 37, ECON_LAW_CLUSTERS_5[e]),
  ]
}
