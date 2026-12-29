import type { DiagramSpec, MasterProblem } from '@/types/master-bank'
import type { ExamQuestion } from '@/types/exam'

/**
 * Resolves a clear visual illustration to display INSIDE the Step-by-step Solution
 * for hard (Vận dụng / Vận dụng cao) or abstract/imaginative problems across all subjects.
 */
function inferDiagramFromText(
  haystack: string,
  opts: { isHard: boolean; hasPromptDiagram?: boolean; subjectHint?: string },
): DiagramSpec | null {
  const s = haystack.toLowerCase()

  // 1. Quy hoạch tuyến tính / Miền nghiệm
  if (s.includes('quy hoạch') || s.includes('ràng buộc') || (s.includes('lợi nhuận') && s.includes('x + y'))) {
    return {
      type: 'lp_feasible_region',
      vertices: [
        { label: 'O', x: 0, y: 0 },
        { label: 'A', x: 40, y: 0 },
        { label: 'B', x: 30, y: 20, value: 'Đỉnh tối ưu', best: true },
        { label: 'C', x: 0, y: 50 },
      ],
      line1Label: 'x + y = 50',
      line2Label: '2x + y = 80',
      caption: 'Hình dung miền đa giác nghiệm: Cực đại F(x, y) luôn rơi vào 1 trong 4 đỉnh O, A, B, C!',
    }
  }

  // 2. Vật lí Nhiệt — Xilanh Piston ΔU = Q + A
  if (s.includes('xilanh') || s.includes('piston') || s.includes('nội năng') || s.includes('định luật boyle') || s.includes('nén đẳng nhiệt')) {
    return {
      type: 'piston_thermo',
      qLabel: 'Q (nhận +)',
      aLabel: 'A (sinh −)',
      duLabel: 'Q + A',
      caption: 'Hình dung xilanh–piston: Nhận nhiệt (+Q) làm khí nở đẩy piston sinh công (−A).',
    }
  }

  // 3. Động cơ nhiệt Carnot
  if (s.includes('carnot') || s.includes('động cơ nhiệt') || s.includes('nguồn nóng')) {
    return {
      type: 'carnot_engine',
      tHot: 'T₁ = t₁ + 273 (K)',
      tCold: 'T₂ = t₂ + 273 (K)',
      efficiency: '1 − T₂/T₁',
      caption: 'Sơ đồ dòng nhiệt động cơ Carnot: Nhớ luôn đổi °C → K (+273) trước khi chia!',
    }
  }

  // 4. Phóng xạ / Chu kì bán rã / C-14
  if (s.includes('phóng xạ') || s.includes('bán rã') || s.includes('carbon-14') || s.includes('mẫu gỗ cổ')) {
    return {
      type: 'radioactive_decay',
      halfLifeLabel: 'Mỗi chu kì T giảm 1/2',
      highlightPeriods: s.includes('1/8') || s.includes('30') || s.includes('24') ? 3 : 2,
      resultLabel: 'N(t) = N₀ · 2^(−t/T)',
      caption: 'Đồ thị suy giảm phóng xạ: 1T còn 50% · 2T còn 25% · 3T còn 12,5%!',
    }
  }

  // 5. Hóa học: Pin điện / Điện phân / Chuẩn độ
  if (s.includes('điện phân') || s.includes('cathode') || s.includes('faraday')) {
    return {
      type: 'galvanic_electrolysis',
      mode: 'electrolysis',
      leftLabel: 'Anode (+)',
      rightLabel: 'Cathode (− · Cu bám)',
      flowLabel: 'n_e = I·t / 96500',
      equationLabel: 'Cu²⁺ + 2e → Cu↓ (bám Cathode)',
      caption: 'Sơ đồ bình điện phân: Dòng electron chạy vào Cathode (−) kéo ion Cu²⁺ bám thành đồng đỏ.',
    }
  }
  if (s.includes('pin điện') || s.includes('galvani') || s.includes('sức điện động')) {
    return {
      type: 'galvanic_electrolysis',
      mode: 'galvanic',
      leftLabel: 'Anode (− · oxi hóa)',
      rightLabel: 'Cathode (+ · khử)',
      flowLabel: 'e⁻ chạy từ Anode → Cathode',
      equationLabel: 'E°pin = E°(Cathode) − E°(Anode)',
      caption: 'Sơ đồ Pin Galvani: Luôn lấy thế điện cực chuẩn LỚN trừ NHỎ!',
    }
  }
  if (s.includes('chuẩn độ') || s.includes('kmno4') || s.includes('thuốc tím')) {
    return {
      type: 'galvanic_electrolysis',
      mode: 'titration',
      leftLabel: 'Burette KMnO₄',
      rightLabel: 'Bình nón FeSO₄',
      flowLabel: '1 Fe²⁺ ↔ 5 MnO₄⁻',
      equationLabel: 'C(Fe) · V(Fe) = 5 · C(KMnO₄) · V(KMnO₄)',
      caption: 'Sơ đồ chuẩn độ thuốc tím: Dừng ngay khi dung dịch xuất hiện màu hồng nhạt bền 30 giây!',
    }
  }

  // 6. Sinh học: Phả hệ & Hoán vị gene
  if (s.includes('phả hệ') || (s.includes('chồng') && s.includes('vợ') && s.includes('bệnh'))) {
    return {
      type: 'pedigree_tree',
      noteTop: 'Aa × Aa',
      noteBottom: 'Vợ (2/3 Aa hoặc Aa)',
      probLabel: 'P(aa) = P(Aa)×P(Aa)×1/4',
      caption: 'Sơ đồ phả hệ: Con bình thường của bố mẹ Aa × Aa có tỉ lệ 1 AA : 2 Aa ⇒ xác suất mang gen bệnh là 2/3!',
    }
  }
  if (s.includes('hoán vị gene') || s.includes('hoán vị gen') || s.includes('\\dfrac{ab}{ab}')) {
    return {
      type: 'gene_crossover',
      parentLabel: 'P: AB/ab',
      fPercent: s.includes('40%') ? 40 : s.includes('30%') ? 30 : 20,
      linkedLabel: 'AB = ab = (1 − f)/2',
      recombLabel: 'Ab = aB = f/2',
      caption: 'Sơ đồ trao đổi chéo tạo giao tử liên kết và giao tử hoán vị.',
    }
  }

  // 7. Toán Hình học & Không gian tưởng tượng (khi đề chưa có hình hoặc để nhấn mạnh bước vẽ thêm!)
  if (!opts.hasPromptDiagram) {
    if (
      s.includes('oxyz') ||
      s.includes('mặt cầu') ||
      s.includes('phản xạ') ||
      (s.includes('đối xứng') && (s.includes('mặt phẳng') || s.includes('không gian')))
    ) {
      return {
        type: 'oxyz_scene',
        variant: s.includes('mặt cầu') ? 'sphere_plane' : s.includes('phòng') || s.includes('hộp') ? 'box_room' : 'reflection_plane',
        labels: { A: 'Điểm A', B: 'Điểm B', plane: 'Mặt phẳng (P)' },
        caption: 'Hình dung không gian Oxyz: Dựng hình chiếu / điểm đối xứng để quy về bài toán đoạn thẳng!',
      }
    }
    if (s.includes('bayes') || s.includes('xác suất có điều kiện') || s.includes('dương tính')) {
      return {
        type: 'bayes_tree',
        eventALabel: 'Biến cố A',
        eventNotALabel: 'Biến cố Ā',
        pA: 'P(A)',
        pNotA: 'P(Ā)',
        eventBLabel: 'Kết quả B',
        pBGivenA: 'P(B|A)',
        pNotBGivenA: 'P(B̄|A)',
        pBGivenNotA: 'P(B|Ā)',
        pNotBGivenNotA: 'P(B̄|Ā)',
        caption: 'Sơ đồ cây Bayes: P(A|B) = Nhánh (A∩B) / Tổng các nhánh ra B.',
      }
    }
    if (s.includes('trực tâm') || s.includes('tứ giác nội tiếp') || s.includes('cát tuyến') || s.includes('tiếp tuyến') || s.includes('bài 7')) {
      return {
        type: 'geometry_circle_orthocenter',
        variant: s.includes('tiếp tuyến') || s.includes('cát tuyến') ? 'tangent_secant' : 'orthocenter',
        caption: 'Kẻ đường phụ màu đỏ (đường kính AK / tiếp tuyến) để thấy ngay hình bình hành BHCK & hệ thức!',
      }
    }
    if (s.includes('hình trụ') || s.includes('hình nón') || s.includes('bóng tennis') || s.includes('ly sữa')) {
      return {
        type: 'geometry_solid',
        variant: s.includes('nón') ? 'cone_inscribed_cylinder' : 'cylinder',
        labels: { r: 'R', h: 'h' },
        caption: 'Mô hình khối tròn xoay giúp đối chiếu bán kính R = d/2 và chiều cao h.',
      }
    }
    if (s.includes('hình chóp') || s.includes('lăng trụ') || s.includes('hình hộp')) {
      return {
        type: 'solid_3d_net',
        variant: s.includes('lăng trụ') ? 'prism_triangle' : s.includes('hộp') ? 'cuboid' : 'pyramid_square',
        labels: { a: 'a', h: 'h' },
        caption: 'Hình dung khối đa diện 3D để xác định đúng diện tích đáy B và đường cao h.',
      }
    }
    if (s.includes('tích phân') || s.includes('cổng') || s.includes('tròn xoay') || s.includes('diện tích hình phẳng')) {
      return {
        type: 'integral_area',
        fCoeffs: [-1, 0, 4],
        gCoeffs: [0, 0, 0],
        x1: -2,
        x2: 2,
        fLabel: 'y = f(x)',
        gLabel: 'Ox',
        caption: 'Hình dung miền phẳng giới hạn giữa 2 đường cong trên đoạn [a; b].',
      }
    }
    if (s.includes('thalès') || s.includes('pytago') || s.includes('tam giác vuông') || s.includes('đồng dạng')) {
      return {
        type: 'triangle_similarity',
        variant: s.includes('thalès') ? 'thales' : 'pythagoras',
        labels: { a: 'a', b: 'b', c: 'c' },
        caption: 'Sơ đồ tam giác giúp nhận diện ngay cặp cạnh tỉ lệ / cạnh huyền.',
      }
    }
    if (s.includes('vectơ') || s.includes('tích vô hướng')) {
      return {
        type: 'vector_2d',
        u: [3, 2],
        v: [2, -1],
        uLabel: 'u',
        vLabel: 'v',
        caption: 'Biểu diễn vectơ trên mặt phẳng tọa độ Oxy.',
      }
    }
    if (
      s.includes('dao động') ||
      s.includes('lượng giác') ||
      s.includes('vòng tròn') ||
      s.includes('điện áp cực đại') ||
      s.includes('dòng điện xoay chiều')
    ) {
      return {
        type: 'trig_unit_circle',
        angleDeg: 60,
        sinLabel: s.includes('điện áp') || s.includes('xoay chiều') ? 'u = U₀·cos(φ)' : 'sin α',
        cosLabel: s.includes('điện áp') || s.includes('xoay chiều') ? 'U = U₀/√2' : 'cos α',
        caption:
          s.includes('điện áp') || s.includes('xoay chiều')
            ? 'Vòng tròn pha xoay chiều: Giá trị cực đại U₀ là bán kính, giá trị hiệu dụng U = U₀/√2.'
            : 'Vòng tròn lượng giác giúp hình dung góc pha, li độ x = A·cos(φ) và tốc độ v_max = ωA.',
      }
    }
    const isPhysicsText =
      opts.subjectHint === 'vat_li' ||
      s.includes('điện áp') ||
      s.includes('cường độ dòng điện') ||
      s.includes('tần số') ||
      s.includes('điện trở')
    if (
      !isPhysicsText &&
      (s.includes('cực đại') || s.includes('cực tiểu') || s.includes('bậc 3') || s.includes('giá trị lớn nhất'))
    ) {
      return {
        type: 'cubic_function',
        a: 1,
        b: 0,
        c: -3,
        d: 2,
        xRange: [-3, 3],
        yRange: [-3, 6],
        caption: 'Đồ thị hàm bậc 3 minh họa 2 điểm cực trị (f\'(x) = 0) & GTLN–GTNN trên đoạn.',
      }
    }
  }

  // 8. Fallback for ANY remaining hard problem (VAN_DUNG / VAN_DUNG_CAO) -> Visual 3-Step Flow!
  if (opts.isHard) {
    const canBeChem = !opts.subjectHint || opts.subjectHint === 'hoa_hoc' || opts.subjectHint === 'khtn'
    if (canBeChem && (s.includes('hematit') || s.includes('luyện gang') || s.includes('quặng sắt') || s.includes('fe2o3'))) {
      return {
        type: 'visual_step_flow',
        theme: 'emerald',
        steps: [
          { badge: 'BƯỚC 1', title: 'Lọc Fe₂O₃ tinh khiết', detail: 'm_quặng × %Fe₂O₃' },
          { badge: 'BƯỚC 2', title: 'Tỉ lệ Fe₂O₃ → 2Fe', detail: 'Nhân tỉ lệ 112 / 160' },
          { badge: 'BƯỚC 3', title: 'Nhân Hiệu suất H%', detail: 'Ra ngay tấn Fe!' },
        ],
        caption: 'Sơ đồ 1 dòng luyện kim — không cần đổi đơn vị tấn sang gam!',
      }
    }
    if (s.includes('tristearin') || s.includes('chất béo') || s.includes('xà phòng')) {
      return {
        type: 'visual_step_flow',
        theme: 'emerald',
        steps: [
          { badge: 'BƯỚC 1', title: 'Tính mol chất béo', detail: 'n = m / M (890)' },
          { badge: 'BƯỚC 2', title: '+3 NaOH − Glycerol', detail: '3×40 − 92 = +28n' },
          { badge: 'BƯỚC 3', title: 'Bảo toàn khối lượng', detail: 'm_muối = m_béo + 28n' },
        ],
        caption: 'Mẹo bảo toàn khối lượng 3 giây cho mọi bài thủy phân chất béo!',
      }
    }
    if (s.includes('khuyến mãi') || s.includes('giảm giá') || s.includes('đôi giày')) {
      return {
        type: 'visual_step_flow',
        theme: 'amber',
        steps: [
          { badge: 'BƯỚC 1', title: 'Gọi giá gốc là x', detail: 'Đôi 1 = 100%x = x' },
          { badge: 'BƯỚC 2', title: 'Tính giá sau giảm', detail: 'Đôi 2 + Đôi 3 theo x' },
          { badge: 'BƯỚC 3', title: 'Cộng hệ số → Chia', detail: 'x = Tổng tiền / Tổng HS' },
        ],
        caption: 'Sơ đồ hóa bài toán khuyến mãi nhiều tầng TP.HCM.',
      }
    }
    if (s.includes('viète') || s.includes('viete') || s.includes('x_1^2')) {
      return {
        type: 'visual_step_flow',
        theme: 'violet',
        steps: [
          { badge: 'BƯỚC 1', title: 'Lập S = -b/a, P = c/a', detail: 'Kiểm tra Δ ≥ 0 trước' },
          { badge: 'BƯỚC 2', title: 'Hạ bậc từ PT gốc', detail: 'x₁² = -bx₁ - c' },
          { badge: 'BƯỚC 3', title: 'Gom về S và P', detail: 'Thay số ra đáp án!' },
        ],
        caption: 'Chiến thuật hạ bậc 3 bước ăn trọn câu Viète bất đối xứng 9–10đ!',
      }
    }
    if (s.includes('đảo ngữ') || s.includes('word form') || s.includes('dictionary') || s.includes('rearrangement')) {
      return {
        type: 'visual_step_flow',
        theme: 'blue',
        steps: [
          { badge: 'BƯỚC 1', title: 'Soi dấu hiệu bẫy', detail: 'Đầu câu / Giới từ / Thì' },
          { badge: 'BƯỚC 2', title: 'Áp công thức chuẩn', detail: 'Đảo trợ ĐT / Từ loại' },
          { badge: 'BƯỚC 3', title: 'Kiểm tra hòa hợp', detail: 'Số ít/nhiều & nghĩa câu' },
        ],
        caption: 'Quy trình 3 bước tránh sạch bẫy mất điểm 9–10 Tiếng Anh!',
      }
    }
    if (s.includes('tu từ') || s.includes('nlxh') || s.includes('phụ chú') || s.includes('ngữ văn')) {
      return {
        type: 'visual_step_flow',
        theme: 'rose',
        steps: [
          { badge: 'Ý 1 (0,25đ)', title: 'Gọi đúng tên + trích', detail: 'Chỉ rõ từ ngữ trong đề' },
          { badge: 'Ý 2 (0,25đ)', title: 'Tác dụng nghệ thuật', detail: 'Nhịp điệu / Gợi hình' },
          { badge: 'Ý 3 (0,50đ)', title: 'Nội dung & Cảm xúc', detail: 'Thông điệp tác giả gửi' },
        ],
        caption: 'Khung 3 ý bắt buộc để ăn trọn 1,0đ câu Đọc hiểu Ngữ văn TP.HCM!',
      }
    }
  }

  return null
}

export function resolveSolutionDiagramForProblem(problem: MasterProblem): DiagramSpec | null {
  if (problem.solutionDiagram) return problem.solutionDiagram
  const isHard = problem.difficulty === 'VAN_DUNG' || problem.difficulty === 'VAN_DUNG_CAO'
  const haystack = `${problem.title} ${problem.topicTitle} ${problem.prompt} ${problem.solutionSteps.join(' ')}`
  return inferDiagramFromText(haystack, {
    isHard,
    hasPromptDiagram: Boolean(problem.diagram),
    subjectHint: problem.subject,
  })
}

export function resolveSolutionDiagramForExamQuestion(question: ExamQuestion): DiagramSpec | null {
  const isHard = question.cognitiveLevel === 'VAN_DUNG' || question.questionType === 'TRUE_FALSE' || question.questionType === 'SHORT_ANSWER'
  const haystack = `${question.topicTag} ${question.promptMd} ${question.solutionMd}`
  return inferDiagramFromText(haystack, {
    isHard,
    hasPromptDiagram: false,
  })
}
