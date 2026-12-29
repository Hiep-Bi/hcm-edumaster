import type { MasterProblem, MasterSubject } from '@/types/master-bank'
import type { ExamQuestion } from '@/types/exam'

export interface ChemCompoundCard {
  id: string
  matchTerms: string[]
  name: string
  vietName?: string
  phonetic: string
  formula: string // CTPT
  structural: string // CTCT thu gọn
  groupTag: string
  memoryTip: string
}

export interface StepCoachNote {
  stepText: string
  ruleUsed: string
  whyHere: string
}

export interface ThayHipCoachGuide {
  subjectGroup: 'toan_hinh' | 'toan_dai' | 'vat_li' | 'hoa_hoc' | 'sinh_hoc' | 'van' | 'anh'
  summaryItems: string[]
  unitTrap?: string
  painPoint: string
  methodLabel: string
  coreRule: string
  crossOrSubExample?: {
    title: string
    formulaFlow: string
    explanation: string
  }
  chemCards: ChemCompoundCard[]
  stepNotes: StepCoachNote[]
}

/**
 * Kho giải phẫu Tên IUPAC · Phiên âm dễ đọc · CTPT · CTCT · Mẹo nhớ Thầy Hịp
 */
export const THAY_HIP_CHEM_DICTIONARY: ChemCompoundCard[] = [
  {
    id: 'methane',
    matchTerms: ['methane', 'metan', 'ch4', 'ch_4'],
    name: 'Methane',
    vietName: 'Khí thiên nhiên / bùn ao',
    phonetic: 'Mê-than',
    formula: 'CH₄',
    structural: 'CH₄ (4 liên kết đơn C–H)',
    groupTag: 'Alkane (1C · Mẹ)',
    memoryTip: '1C = "Mẹ" (Meth-) + đuôi Alkane "-ane" (no, chỉ có liên kết đơn).',
  },
  {
    id: 'ethane',
    matchTerms: ['ethane', 'etan', 'c2h6', 'c_2h_6'],
    name: 'Ethane',
    phonetic: 'Ê-than',
    formula: 'C₂H₆',
    structural: 'CH₃–CH₃',
    groupTag: 'Alkane (2C · Em)',
    memoryTip: '2C = "Em" (Eth-) + đuôi "-ane". Công thức chung Alkane: CₙH₂ₙ₊₂.',
  },
  {
    id: 'ethylene',
    matchTerms: ['ethene', 'ethylene', 'etilen', 'c2h4', 'c_2h_4'],
    name: 'Ethene (Ethylene)',
    phonetic: 'Ê-then (Ê-ti-len)',
    formula: 'C₂H₄',
    structural: 'CH₂=CH₂',
    groupTag: 'Alkene (1 nối đôi C=C)',
    memoryTip: 'Có 1 nối đôi C=C → đuôi "-ene" (làm mất màu nước Bromine Br₂!).',
  },
  {
    id: 'acetylene',
    matchTerms: ['ethyne', 'acetylene', 'axetilen', 'c2h2', 'c_2h_2'],
    name: 'Ethyne (Acetylene)',
    phonetic: 'Ê-thai (A-xê-ti-len)',
    formula: 'C₂H₂',
    structural: 'CH≡CH',
    groupTag: 'Alkyne (1 nối ba C≡C)',
    memoryTip: 'Có nối ba đầu mạch CH≡ → đuôi "-yne" (tạo kết tủa vàng nhạt với AgNO₃/NH₃).',
  },
  {
    id: 'ethanol',
    matchTerms: ['ethanol', 'etanol', 'ancol etylic', 'rượu etylic', 'c2h5oh', 'c_2h_5oh'],
    name: 'Ethanol',
    vietName: 'Rượu uống / cồn y tế',
    phonetic: 'Ê-tha-non',
    formula: 'C₂H₆O',
    structural: 'CH₃–CH₂–OH (hay C₂H₅OH)',
    groupTag: 'Alcohol (nhóm –OH)',
    memoryTip: '2C (Eth-) + đuôi "-ol" = có nhóm –OH. Nhớ M = 46; tác dụng Na giải phóng H₂!',
  },
  {
    id: 'methanol',
    matchTerms: ['methanol', 'metanol', 'ch3oh', 'ch_3oh'],
    name: 'Methanol',
    vietName: 'Cồn công nghiệp (rất độc)',
    phonetic: 'Mê-tha-non',
    formula: 'CH₄O',
    structural: 'CH₃–OH',
    groupTag: 'Alcohol (1C · –OH)',
    memoryTip: '1C (Meth-) + đuôi "-ol". M = 32. Nhớ "Mê" là 1C, đừng nhầm với "Ê" (2C)!',
  },
  {
    id: 'ethanal',
    matchTerms: ['ethanal', 'acetaldehyde', 'andehit axetic', 'ch3cho'],
    name: 'Ethanal (Acetaldehyde)',
    phonetic: 'Ê-tha-nan',
    formula: 'C₂H₄O',
    structural: 'CH₃–CH=O (viết gọn CH₃CHO)',
    groupTag: 'Aldehyde (nhóm –CHO)',
    memoryTip: 'Đuôi "-al" là nhóm –CHO → phản ứng tráng bạc AgNO₃/NH₃ tạo 2Ag↓!',
  },
  {
    id: 'acetic_acid',
    matchTerms: ['ethanoic', 'acetic', 'axetic', 'ch3cooh', 'giấm'],
    name: 'Ethanoic acid (Acetic acid)',
    vietName: 'Giấm ăn (2%–5%)',
    phonetic: 'Ê-tha-nô-ích A-xít (A-xê-tích)',
    formula: 'C₂H₄O₂',
    structural: 'CH₃–COOH',
    groupTag: 'Carboxylic acid (–COOH)',
    memoryTip: 'Đếm đủ 2C (1C ở CH₃ + 1C ở COOH) → "Eth-" + "-oic acid". M = 60, làm quỳ tím hóa đỏ.',
  },
  {
    id: 'formic_acid',
    matchTerms: ['methanoic', 'formic', 'fomic', 'hcooh'],
    name: 'Methanoic acid (Formic acid)',
    vietName: 'Nọc kiến',
    phonetic: 'Mê-tha-nô-ích A-xít (Pho-mích)',
    formula: 'CH₂O₂',
    structural: 'H–COOH',
    groupTag: 'Carboxylic acid đặc biệt (1C)',
    memoryTip: 'Nhìn kỹ đầu H–COO– có dạng như –CHO nên VỪA có tính acid, VỪA tráng bạc tạo 2Ag!',
  },
  {
    id: 'ethyl_acetate',
    matchTerms: ['ethyl acetate', 'etyl axetat', 'ch3cooc2h5'],
    name: 'Ethyl acetate',
    vietName: 'Ester có mùi dầu chuối nhẹ',
    phonetic: 'Ê-tin A-xê-tát',
    formula: 'C₄H₈O₂',
    structural: 'CH₃–COO–C₂H₅',
    groupTag: 'Ester (R–COO–R′)',
    memoryTip: 'MẸO ĐỌC ESTER: Đọc NGƯỢC từ đuôi R′ trước (C₂H₅ = Ethyl) rồi mới đọc đầu R–COO (CH₃COO = acetate). M = 88!',
  },
  {
    id: 'methyl_acetate',
    matchTerms: ['methyl acetate', 'metyl axetat', 'ch3cooch3'],
    name: 'Methyl acetate',
    phonetic: 'Mê-tin A-xê-tát',
    formula: 'C₃H₆O₂',
    structural: 'CH₃–COO–CH₃',
    groupTag: 'Ester (3C · M = 74)',
    memoryTip: 'Cắt ngay giữa –COO–|CH₃: đuôi CH₃ đọc "Methyl" trước + đầu CH₃COO đọc "acetate" sau.',
  },
  {
    id: 'tristearin',
    matchTerms: ['tristearin', 'chất béo', 'triglyceride', 'xà phòng', 'c17h35'],
    name: 'Tristearin (Chất béo no)',
    phonetic: 'Tri-stê-a-rin',
    formula: 'C₅₇H₁₁₀O₆',
    structural: '(C₁₇H₃₅COO)₃C₃H₅',
    groupTag: 'Chất béo · Tri-ester của Glycerol',
    memoryTip: 'Nhớ nhanh M(Tristearin) = 890; + 3NaOH → 3 muối + Glycerol (M=92). Bảo toàn KL: m_muối = m_béo + 28·n!',
  },
  {
    id: 'glucose',
    matchTerms: ['glucose', 'glucozơ', 'c6h12o6'],
    name: 'Glucose',
    vietName: 'Đường nho / đường huyết',
    phonetic: 'Glu-cô-zơ (Gờ-lu-câu)',
    formula: 'C₆H₁₂O₆',
    structural: 'CH₂OH–(CHOH)₄–CHO',
    groupTag: 'Monosaccharide (M = 180)',
    memoryTip: 'Có 5 nhóm –OH kề nhau (hòa tan Cu(OH)₂ tạo màu xanh lam) + 1 nhóm –CHO (tráng bạc 2Ag).',
  },
  {
    id: 'saccharose',
    matchTerms: ['saccharose', 'saccarozơ', 'sucrose', 'c12h22o11'],
    name: 'Saccharose (Sucrose)',
    vietName: 'Đường mía',
    phonetic: 'Sắc-ca-rô-zơ (Su-crâu)',
    formula: 'C₁₂H₂₂O₁₁',
    structural: 'α-Glucose – O – β-Fructose',
    groupTag: 'Disaccharide (M = 342)',
    memoryTip: 'KHÔNG tráng bạc trực tiếp (chỉ tráng bạc SAU KHI thủy phân ra Glucose + Fructose)!',
  },
  {
    id: 'methylamine',
    matchTerms: ['methylamine', 'metylamin', 'ch3nh2', 'amine', 'amin'],
    name: 'Methylamine',
    phonetic: 'Mê-tin-a-min',
    formula: 'CH₅N',
    structural: 'CH₃–NH₂',
    groupTag: 'Amine bậc 1 (nhóm –NH₂)',
    memoryTip: 'Thấy nhóm –NH₂ gắn mạch thẳng → có tính base (làm quỳ tím hóa xanh), mùi khai cá.',
  },
  {
    id: 'aniline',
    matchTerms: ['aniline', 'anilin', 'c6h5nh2'],
    name: 'Aniline',
    phonetic: 'A-ni-lin',
    formula: 'C₆H₇N',
    structural: 'C₆H₅–NH₂ (vòng benzene gắn –NH₂)',
    groupTag: 'Aromatic amine (M = 93)',
    memoryTip: 'CỰC HAY BẪY: Aniline KHÔNG làm đổi màu quỳ tím, nhưng tạo kết tủa TRẮNG ngay với nước Br₂!',
  },
  {
    id: 'glycine',
    matchTerms: ['glycine', 'glyxin', 'amino acid', 'h2n-ch2-cooh', 'gly'],
    name: 'Glycine (Gly)',
    phonetic: 'Gờ-lai-xin',
    formula: 'C₂H₅O₂N',
    structural: 'H₂N–CH₂–COOH',
    groupTag: 'Amino acid đơn giản nhất (M = 75)',
    memoryTip: 'Vừa có đầu –NH₂ (base) vừa có đuôi –COOH (acid) → LƯỠNG TÍNH, không làm đổi màu quỳ tím.',
  },
  {
    id: 'fe2o3',
    matchTerms: ['hematit', 'fe2o3', 'fe_2o_3', 'quặng sắt', 'gang'],
    name: 'Iron(III) oxide (Quặng Hematite)',
    phonetic: 'Ai-ơn ba Óc-sai',
    formula: 'Fe₂O₃',
    structural: 'O=Fe–O–Fe=O (Fe hóa trị III)',
    groupTag: 'Oxide kim loại (M = 160)',
    memoryTip: 'Cứ 1 mol Fe₂O₃ (160g) luyện ra đúng 2 mol Fe (2×56 = 112g). Nhân tỉ lệ 112/160 là ra ngay!',
  },
  {
    id: 'kmno4',
    matchTerms: ['kmno4', 'kmno_4', 'thuốc tím', 'chuẩn độ'],
    name: 'Potassium permanganate',
    vietName: 'Thuốc tím',
    phonetic: 'Pơ-tát-xi-ầm Pơ-măng-ga-nết',
    formula: 'KMnO₄',
    structural: 'K⁺ [MnO₄]⁻ (Mn số oxi hóa +7)',
    groupTag: 'Chất oxi hóa mạnh (M = 158)',
    memoryTip: 'Trong môi trường acid H₂SO₄: Mn⁺⁷ → Mn⁺² (nhận 5e) nên 1 mol KMnO₄ chuẩn độ được đúng 5 mol FeSO₄!',
  },
  {
    id: 'cuso4',
    matchTerms: ['cuso4', 'cuso_4', 'điện phân', 'copper', 'cu2+'],
    name: 'Copper(II) sulfate',
    vietName: 'Đồng(II) sunfat (màu xanh lam)',
    phonetic: 'Cóp-pơ hai Sân-phết',
    formula: 'CuSO₄',
    structural: 'Cu²⁺ [SO₄]²⁻',
    groupTag: 'Muối kim loại (M = 160)',
    memoryTip: 'Điện phân CuSO₄: Cu²⁺ + 2e → Cu↓ bám Cathode (−). Dùng Faraday: n_e = I·t / 96500.',
  },
  {
    id: 'naoh',
    matchTerms: ['naoh', 'sodium hydroxide', 'natri hiđroxit', 'xút'],
    name: 'Sodium hydroxide',
    vietName: 'Xút ăn da',
    phonetic: 'Sâu-đi-ầm Hai-đróc-sai',
    formula: 'NaOH',
    structural: 'Na⁺ [OH]⁻',
    groupTag: 'Base mạnh (M = 40)',
    memoryTip: 'Sodium = Na (23), OH = 17 ⇒ M = 40. Làm quỳ tím hóa XANH, phenolphthalein hóa HỒNG!',
  },
  {
    id: 'h2so4',
    matchTerms: ['h2so4', 'h_2so_4', 'sulfuric', 'sunfuric'],
    name: 'Sulfuric acid',
    phonetic: 'Sân-phiu-rích A-xít',
    formula: 'H₂SO₄',
    structural: 'H–O–SO₂–O–H (2 gốc H⁺)',
    groupTag: 'Acid mạnh 2 nấc (M = 98)',
    memoryTip: 'Nhớ M = 98 và có 2 H⁺ ⇒ khi tính pH nhớ nhân đôi: [H⁺] = 2 · C_M(H₂SO₄)!',
  },
  {
    id: 'hcl',
    matchTerms: ['hcl', 'hydrochloric', 'clohidric'],
    name: 'Hydrochloric acid',
    phonetic: 'Hai-đrô-clo-rích A-xít',
    formula: 'HCl',
    structural: 'H–Cl (1 gốc H⁺)',
    groupTag: 'Acid mạnh 1 nấc (M = 36,5)',
    memoryTip: 'Nhớ M = 36,5; gặp kim loại đứng trước H (Mg, Al, Zn, Fe) tạo muối + khí H₂↑.',
  },
  {
    id: 'caco3',
    matchTerms: ['caco3', 'caco_3', 'đá vôi', 'calcium carbonate'],
    name: 'Calcium carbonate',
    vietName: 'Đá vôi (kết tủa trắng)',
    phonetic: 'Can-xi-ầm Các-bơ-nết',
    formula: 'CaCO₃',
    structural: 'Ca²⁺ [CO₃]²⁻',
    groupTag: 'Muối kết tủa cực đẹp (M = 100)',
    memoryTip: 'Số siêu đẹp M = 100! Nung CaCO₃ → CaO + CO₂↑; gặp HCl sủi bọt khí CO₂↑.',
  },
]

function extractSummaryAndUnitTrap(
  prompt: string,
  subjectGroup: ThayHipCoachGuide['subjectGroup'],
): { summaryItems: string[]; unitTrap?: string } {
  const clean = prompt
    .replace(/\\dfrac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^}]+)\}/g, '$1')
    .replace(/\\ce\{([^}]+)\}/g, '$1')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\omega/g, 'ω')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\pi/g, 'π')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\circ/g, '°')
    .replace(/\\cdot/g, '·')
    .replace(/\\times/g, '×')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\,/g, ' ')
    .replace(/\\;/g, ' ')
    .replace(/\\!/g, '')
    .replace(/[_^]\{([^}]+)\}/g, '$1')
    .replace(/\{([^{}]+)\}/g, '$1')
    .replace(/\$/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  const items: string[] = []
  const seen = new Set<string>()
  const pushUnique = (s: string) => {
    const key = s.toLowerCase()
    if (!seen.has(key) && items.length < 4) {
      seen.add(key)
      items.push(s)
    }
  }

  // Extract explicit equations/assignments like R = 5 cm, U = 12 V, t = 7720 giây
  const eqMatches = clean.match(
    /(?:[A-Za-zÀ-ỹ][A-Za-z0-9'_()]{0,7}\s*=\s*[-+]?\d+(?:[.,/]\d+)?(?:\s*(?:cm²|cm³|cm|mm|dm|km\/h|km|m\/s|m²|m³|m|kg|giây|phút|giờ|gam|g\b|lít|mL|L|°C|K|V|A|mA|Ω|kΩ|W|kW|J|kJ|Hz|s\b|%|°|mol|M|atm|Pa|T|đồng|triệu|nghìn))?)/g,
  )
  if (eqMatches) {
    for (const m of eqMatches.slice(0, 3)) {
      if (m.length <= 36) pushUnique(`Dữ kiện: ${m.trim()}`)
    }
  }

  // Extract target question (last sentence or phrase after "Tính", "Tìm", "Chứng minh", "Xác định", "Hỏi")
  const askMatch = clean.match(/(?:Tính|Tìm|Chứng minh|Xác định|Hỏi|Viết|Giải|Chọn)[^.?!;]{4,95}[?.!]?/i)
  if (askMatch) {
    pushUnique(`Yêu cầu: ${askMatch[0].trim().replace(/[?.!]+$/, '')}`)
  }

  // Subject-specific fallback summary bullets if prompt has few "=" tokens
  if (items.length === 0) {
    if (subjectGroup === 'toan_hinh') {
      pushUnique('Bước 0 (Tóm tắt GT/KL): Vẽ phác hình, đánh dấu ngay các góc vuông (90°), đoạn bằng nhau và tâm đường tròn.')
      pushUnique('Xác định rõ đề hỏi gì: Chứng minh góc/tứ giác nội tiếp, hệ thức tích đoạn thẳng hay tính độ dài/diện tích.')
    } else if (subjectGroup === 'vat_li') {
      pushUnique('Gạch chân các đại lượng đã cho (kèm đơn vị) và ghi rõ đại lượng đang cần tìm (? = ...).')
      pushUnique('Kiểm tra toàn bộ đơn vị đã đồng nhất chuẩn SI (m, kg, s, K, A, V, Ω) chưa trước khi thay số.')
    } else if (subjectGroup === 'hoa_hoc') {
      pushUnique('Bóc tên chất → Viết ngay Công thức hóa học (CTPT / CTCT) và tính số mol n từ m, V hoặc C_M.')
      pushUnique('Viết phương trình phản ứng cân bằng để lập tỉ lệ mol (nhân chéo chia ngang).')
    } else if (subjectGroup === 'sinh_hoc') {
      pushUnique('Bóc kiểu gen bố mẹ / số liệu DNA (N, L, H, f%) và xác định rõ quy luật di truyền đang chi phối.')
      pushUnique('Tách riêng từng cặp tính trạng hoặc viết công thức gốc DNA trước khi nhân xác suất.')
    } else if (subjectGroup === 'van') {
      pushUnique('Đọc câu hỏi trước (đếm đủ số vế đề yêu cầu) rồi gạch chân từ khóa cốt lõi ngay trong ngữ liệu.')
      pushUnique('Chốt dàn ý đủ 3 gạch đầu dòng (Tên + Nghệ thuật + Nội dung) hoặc khung P-A-S-R trước khi viết.')
    } else if (subjectGroup === 'anh') {
      pushUnique('Khoanh ngay từ đứng TRƯỚC và SAU chỗ trống (mạo từ, giới từ, trạng từ thời gian) trước khi dịch nghĩa.')
      pushUnique('Xác định rõ từ loại (N / V / Adj / Adv) hoặc cặp cấu trúc viết lại câu tương đương CV 14084.')
    } else {
      pushUnique('Đọc kỹ giả thiết, đặt ẩn cho đại lượng chưa biết và chốt rõ điều kiện xác định (nếu có).')
    }
  } else if (subjectGroup === 'toan_hinh' && items.length < 2) {
    pushUnique('Kí hiệu lên hình: góc vuông, trung điểm, tiếp tuyến vuông góc bán kính để nhìn ra ngay tam giác đồng dạng.')
  }

  // Detect unit/definition traps
  const lower = prompt.toLowerCase()
  let unitTrap: string | undefined
  if (lower.includes('đường kính')) {
    unitTrap = 'Bẫy kinh điển: Đề cho ĐƯỜNG KÍNH d → nhớ chia 2 lấy bán kính $R = \\dfrac{d}{2}$ trước khi thay công thức!'
  } else if (lower.includes('°c') || lower.includes('^\\circ\\text{c}') || lower.includes('carnot') || lower.includes('đẳng áp') || lower.includes('đẳng tích')) {
    unitTrap = 'Bẫy nhiệt độ: Công thức khí lí tưởng & Carnot BẮT BUỘC đổi độ C sang Kelvin: $T(\\text{K}) = t(^\\circ\\text{C}) + 273$!'
  } else if (lower.includes('km/h') && (lower.includes('m/s') || lower.includes('giây'))) {
    unitTrap = 'Bẫy đổi vận tốc: Đổi $\\text{km/h} \\to \\text{m/s}$ lấy số chia $3{,}6$; ngược lại nhân $3{,}6$!'
  } else if (lower.includes('ml') && (lower.includes('c_m') || lower.includes('mol/l') || lower.includes('nồng độ'))) {
    unitTrap = 'Bẫy thể tích Hóa: Đề cho $\\text{mL}$ → nhớ chia $1000$ đổi sang **Lít** trước khi áp dụng $n = C_M \\cdot V$!'
  } else if (lower.includes('phút') && (lower.includes('giây') || lower.includes('i =') || lower.includes('faraday') || lower.includes('công suất'))) {
    unitTrap = 'Bẫy thời gian: Luôn đổi phút → giây ($t = \\text{phút} \\times 60$) trước khi tính $A = P\\cdot t$ hay $n_e = \\dfrac{I\\cdot t}{96500}$!'
  } else if (lower.includes('cm') && (lower.includes('m²') || lower.includes('m³') || lower.includes('từ trường') || lower.includes('lực'))) {
    unitTrap = 'Bẫy đơn vị chiều dài: Đổi $\\text{cm} \\to \\text{m}$ (chia $100$), $\\text{cm}^2 \\to \\text{m}^2$ (chia $10^4$) trước khi bấm máy!'
  } else if (subjectGroup === 'sinh_hoc' && (lower.includes('µm') || lower.includes('μm') || lower.includes('nm') || lower.includes('angstrom') || lower.includes('å'))) {
    unitTrap = 'Bẫy đơn vị chiều dài DNA: Nhớ $1\\,\\mu\\text{m} = 10^4\\,\\text{\\AA}$ và $1\\,\\text{nm} = 10\\,\\text{\\AA}$ trước khi dùng $L = \\dfrac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$!'
  } else if (subjectGroup === 'van' && (lower.includes('tu từ') || lower.includes('so sánh') || lower.includes('nhân hóa') || lower.includes('ẩn dụ') || lower.includes('điệp'))) {
    unitTrap = 'Bẫy mất 0,5đ Ngữ văn: Chỉ gọi tên biện pháp tu từ mà QUÊN trích từ ngữ trong đề hoặc QUÊN nêu tác dụng nghệ thuật sẽ bị trừ ngay nửa số điểm!'
  } else if (subjectGroup === 'anh' && (lower.includes('because') || lower.includes('although') || lower.includes('despite') || lower.includes('in spite'))) {
    unitTrap = 'Bẫy Tiếng Anh CV 14084: `Because / Although` đi với **Mệnh đề (S + V)**, còn `Because of / Despite / In spite of` đi với **Cụm danh từ hoặc V-ing**!'
  }

  return { summaryItems: items, unitTrap }
}

function findMatchingChemCards(haystack: string): ChemCompoundCard[] {
  const lower = haystack.toLowerCase()
  const matched: ChemCompoundCard[] = []
  for (const card of THAY_HIP_CHEM_DICTIONARY) {
    if (card.matchTerms.some((term) => lower.includes(term))) {
      matched.push(card)
      if (matched.length >= 3) break
    }
  }
  return matched
}

function detectSubjectGroup(
  subject: MasterSubject | string | undefined,
  haystack: string,
): ThayHipCoachGuide['subjectGroup'] {
  const s = haystack.toLowerCase()
  if (subject === 'vat_li') return 'vat_li'
  if (subject === 'hoa_hoc') return 'hoa_hoc'
  if (subject === 'sinh_hoc') return 'sinh_hoc'
  if (subject === 'ngu_van' || subject === 'tieng_viet') return 'van'
  if (subject === 'tieng_anh') return 'anh'
  if (subject === 'khtn') {
    if (
      s.includes('mol') ||
      s.includes('acid') ||
      s.includes('axit') ||
      s.includes('base') ||
      s.includes('bazơ') ||
      s.includes('alkane') ||
      s.includes('alkene') ||
      s.includes('ethanol') ||
      s.includes('ester') ||
      s.includes('phản ứng') ||
      s.includes('muối') ||
      s.includes('kim loại') ||
      s.includes('oxit') ||
      s.includes('oxide')
    ) {
      return 'hoa_hoc'
    }
    if (
      s.includes('gen') ||
      s.includes('dna') ||
      s.includes('adn') ||
      s.includes('rna') ||
      s.includes('nhiễm sắc thể') ||
      s.includes('mendel') ||
      s.includes('tế bào') ||
      s.includes('di truyền') ||
      s.includes('phả hệ')
    ) {
      return 'sinh_hoc'
    }
    return 'vat_li'
  }

  // Fallback for exams or Math: split Math into Geometry vs Algebra/Analysis
  if (
    s.includes('điện trở') ||
    s.includes('cường độ dòng điện') ||
    s.includes('thấu kính') ||
    s.includes('dao động') ||
    s.includes('carnot') ||
    s.includes('piston') ||
    s.includes('xilanh') ||
    s.includes('phóng xạ') ||
    s.includes('từ trường') ||
    s.includes('boyle')
  ) {
    return 'vat_li'
  }
  if (
    s.includes('ester') ||
    s.includes('este') ||
    s.includes('tristearin') ||
    s.includes('chuẩn độ') ||
    s.includes('điện phân') ||
    s.includes('pin điện') ||
    s.includes('glucose') ||
    s.includes('aniline') ||
    s.includes('ethanol') ||
    s.includes('hematit')
  ) {
    return 'hoa_hoc'
  }
  if (
    s.includes('phả hệ') ||
    s.includes('hoán vị gene') ||
    s.includes('hoán vị gen') ||
    s.includes('mendel')
  ) {
    return 'sinh_hoc'
  }
  if (
    s.includes('đọc hiểu') ||
    s.includes('nghị luận') ||
    s.includes('biện pháp tu từ') ||
    s.includes('đoạn văn') ||
    s.includes('ngữ văn')
  ) {
    return 'van'
  }
  if (
    s.includes('pronunciation') ||
    s.includes('word form') ||
    s.includes('closest in meaning') ||
    s.includes('rewrite') ||
    s.includes('dictionary')
  ) {
    return 'anh'
  }

  // Math: Geometry vs Algebra
  if (
    s.includes('tam giác') ||
    s.includes('đường tròn') ||
    s.includes('tứ giác') ||
    s.includes('tiếp tuyến') ||
    s.includes('trực tâm') ||
    s.includes('đồng dạng') ||
    s.includes('hình trụ') ||
    s.includes('hình nón') ||
    s.includes('hình cầu') ||
    s.includes('hình chóp') ||
    s.includes('lăng trụ') ||
    s.includes('hình hộp') ||
    s.includes('hình thang') ||
    s.includes('hình chữ nhật') ||
    s.includes('diện tích') ||
    s.includes('thể tích') ||
    s.includes('chu vi') ||
    s.includes('pytago') ||
    s.includes('thalès') ||
    s.includes('bán kính') ||
    s.includes('đường kính') ||
    s.includes('góc') ||
    s.includes('oxyz') ||
    s.includes('mặt phẳng') ||
    s.includes('mặt cầu') ||
    s.includes('vectơ') ||
    s.includes('hình học')
  ) {
    return 'toan_hinh'
  }
  return 'toan_dai'
}

function annotateStep(
  stepText: string,
  idx: number,
  total: number,
  subjectGroup: ThayHipCoachGuide['subjectGroup'],
): StepCoachNote {
  const s = stepText.toLowerCase()

  // Route Literature & English first so Vietnamese words like "thế hệ" / "đặt câu" don't hit Math rules
  if (subjectGroup === 'van') {
    if (s.includes('biện pháp') || s.includes('so sánh') || s.includes('nhân hóa') || s.includes('ẩn dụ') || s.includes('hoán dụ') || s.includes('điệp') || s.includes('liệt kê')) {
      return {
        stepText,
        ruleUsed: 'Barem 3 Ý Biện pháp Tu từ (Tên + Nghệ thuật + Nội dung)',
        whyHere: 'Phải gọi đúng tên kèm trích dẫn nguyên văn rồi mới phân tích tác dụng hình ảnh/nhịp điệu và thông điệp mới đạt tối đa điểm.',
      }
    }
    if (s.includes('thực trạng') || s.includes('nguyên nhân') || s.includes('giải pháp') || s.includes('bản thân') || s.includes('nghị luận')) {
      return {
        stepText,
        ruleUsed: 'Công thức P-A-S-R viết Nghị luận Xã hội TP.HCM',
        whyHere: 'Triển khai đúng trục: Thực trạng (P) → Nguyên nhân (A) → Giải pháp 3 tầng (S) → Liên hệ bản thân (R) để bài sắc sảo, không lan man.',
      }
    }
    if (s.includes('chủ ngữ') || s.includes('vị ngữ') || s.includes('trạng ngữ') || s.includes('danh từ') || s.includes('động từ') || s.includes('tính từ') || s.includes('thành phần') || s.includes('phụ chú')) {
      return {
        stepText,
        ruleUsed: 'Phân tích Ngữ pháp & Thành phần Tiếng Việt',
        whyHere: 'Đặt câu hỏi "Ai/Cái gì?" tìm Chủ ngữ, "Làm gì/Thế nào?" tìm Vị ngữ, và soi dấu gạch ngang/ngoặc đơn để nhận diện thành phần phụ chú!',
      }
    }
    if (idx === 0) {
      return {
        stepText,
        ruleUsed: 'Bám sát Ngữ liệu & Gọi đúng yêu cầu đề',
        whyHere: 'Gạch chân đúng từ khóa trong văn bản để trả lời trúng ý đầu tiên của barem chấm điểm.',
      }
    }
    return {
      stepText,
      ruleUsed: 'Diễn đạt rõ ý & Chốt thông điệp (Barem TP.HCM)',
      whyHere: 'Tách từng vế thành ý rành mạch, tránh viết chung chung để giám khảo cộng đủ điểm từng phần.',
    }
  }

  if (subjectGroup === 'anh') {
    if (s.includes('/ɪd/') || s.includes('/t/') || s.includes('/s/') || s.includes('/ɪz/') || s.includes('trọng âm') || s.includes('phát âm') || s.includes('stress')) {
      return {
        stepText,
        ruleUsed: 'Thần chú Phát âm `-ed` / `-s/-es` & Quy tắc Trọng âm',
        whyHere: 'Chỉ cần soi chữ cái đứng NGAY TRƯỚC đuôi `-ed` (`t, d` → /ɪd/) hoặc đuôi đặc biệt (`-tion, -ic, -ity` nhấn ngay trước nó) là chốt trong 3 giây!',
      }
    }
    if (s.includes('danh từ') || s.includes('tính từ') || s.includes('trạng từ') || s.includes('động từ') || s.includes('word form') || s.includes('noun') || s.includes('adj') || s.includes('adv')) {
      return {
        stepText,
        ruleUsed: 'Mẹo Word Form: Soi từ đứng TRƯỚC & SAU chỗ trống',
        whyHere: 'Nhìn khung `mạo từ + Adj + N`, `be + Adj`, `V thường + Adv` để chọn đúng từ loại trước khi thêm hậu tố (`-tion, -ful, -ly`).',
      }
    }
    if (s.includes('despite') || s.includes('although') || s.includes('because') || s.includes('wish') || s.includes('bị động') || s.includes('passive') || s.includes('reported') || s.includes('đảo ngữ')) {
      return {
        stepText,
        ruleUsed: 'Chuyển đổi Cấu trúc Viết lại câu (CV 14084)',
        whyHere: 'Giữ nguyên ý gốc, đổi đúng cặp cấu trúc tương đương (`Although + S+V` ↔ `Despite + N/V-ing`, `Wish` lùi 1 thì) để ăn trọn điểm.',
      }
    }
    if (s.includes('dấu hiệu') || s.includes('thì') || s.includes('since') || s.includes('for') || s.includes('yesterday') || s.includes('ago')) {
      return {
        stepText,
        ruleUsed: 'Soi Trạng từ Dấu hiệu chia Thì Động từ',
        whyHere: 'Khoanh ngay từ khóa thời gian (`since/for` → HTHT, `ago/last` → QKĐ, `at the moment` → HTTD) trước khi chọn đáp án.',
      }
    }
    return {
      stepText,
      ruleUsed: idx === total - 1 ? 'Kiểm tra hòa hợp Chủ–Vị & Nghĩa câu' : 'Soi ngữ pháp & Cụm từ cố định (Collocation)',
      whyHere: idx === total - 1 ? 'Soát lại số ít/số nhiều, mạo từ và nghĩa toàn câu để không mất điểm đáng tiếc.' : 'Nhận diện cấu trúc ngữ pháp hoặc cụm từ in đậm đi kèm để loại nhanh đáp án nhiễu.',
    }
  }

  if (s.includes('đổi ') || s.includes('273') || s.includes('r = d/2') || s.includes('r =')) {
    return {
      stepText,
      ruleUsed: 'Bóc dữ kiện & Đổi đơn vị chuẩn',
      whyHere: 'Khử sạch bẫy lệch đơn vị (cm/m, °C/K, đường kính/bán kính) ngay từ đầu để không bấm máy sai.',
    }
  }
  if (s.includes('tứ giác') && s.includes('nội tiếp')) {
    return {
      stepText,
      ruleUsed: 'Dấu hiệu Tứ giác nội tiếp',
      whyHere: 'Thấy 2 góc đối tổng $180^\\circ$ hoặc 2 đỉnh kề cùng nhìn 1 cạnh dưới góc $90^\\circ$ → suy ra ngay các góc nội tiếp bằng nhau!',
    }
  }
  if (s.includes('đồng dạng') || s.includes('\\sim') || s.includes('g.g') || s.includes('c.g.c')) {
    return {
      stepText,
      ruleUsed: 'Tam giác đồng dạng → Nhân chéo ra tích',
      whyHere: 'Muốn chứng minh tích đoạn thẳng $MA\\cdot MB = MC\\cdot MD$, luôn lập tỉ số trước rồi tìm 2 tam giác đồng dạng chứa chúng.',
    }
  }
  if (s.includes('pytago') || s.includes('pythagor') || s.includes('cạnh huyền')) {
    return {
      stepText,
      ruleUsed: 'Định lí Pytago ($a^2 + b^2 = c^2$)',
      whyHere: 'Biết 2 cạnh trong tam giác vuông → tính ngay cạnh thứ 3 để nối sang bước tiếp theo.',
    }
  }
  if (s.includes('viète') || s.includes('viete') || s.includes('x_1 + x_2') || s.includes('x_1x_2')) {
    return {
      stepText,
      ruleUsed: 'Hệ thức Viète ($S = x_1 + x_2,\\; P = x_1 x_2$)',
      whyHere: 'Biểu diễn biểu thức theo tổng $S$ và tích $P$ rồi thay số trực tiếp — không cần giải nghiệm căn lẻ.',
    }
  }
  if (/\b(?:thế\s+(?:vào|ngược|y\s*=|x\s*=|t\s*=|i\s*=)|đặt\s+ẩn\s+phụ|đặt\s+[tu]\s*=)\b/i.test(s)) {
    return {
      stepText,
      ruleUsed: 'Đặt ẩn phụ / Thế rút ẩn',
      whyHere: 'Rút gọn từ 2 ẩn hoặc cụm biểu thức lặp về 1 ẩn duy nhất để giải phương trình nhanh và gọn.',
    }
  }
  if (s.includes('nhân chéo') || s.includes('tỉ lệ') || s.includes('\\dfrac') || s.includes('\\frac')) {
    if (subjectGroup === 'vat_li') {
      return {
        stepText,
        ruleUsed: 'Công thức Vật lí & Rút ẩn tỉ lệ',
        whyHere: 'Từ công thức gốc SGK, rút trực tiếp đại lượng cần tìm bằng tỉ số hoặc nhân chéo – chia ngang.',
      }
    }
    if (subjectGroup === 'hoa_hoc') {
      return {
        stepText,
        ruleUsed: 'Tính số mol & Tỉ lệ phương trình',
        whyHere: 'Quy đổi dữ kiện về số mol $n$, rồi tính theo hệ số cân bằng của phương trình hóa học.',
      }
    }
  }
  if (s.includes("f'(x)") || s.includes("y'") || s.includes('đạo hàm') || s.includes('cực')) {
    return {
      stepText,
      ruleUsed: 'Đạo hàm $f\'(x) = 0$ xét dấu',
      whyHere: 'Đạo hàm bằng $0$ chỉ rõ điểm đổi chiều tăng/giảm (cực đại, cực tiểu) và GTLN/GTNN trên đoạn.',
    }
  }
  if (s.includes('\\int') || s.includes('nguyên hàm') || s.includes('tích phân')) {
    return {
      stepText,
      ruleUsed: 'Công thức Nguyên hàm – Tích phân',
      whyHere: 'Lấy cận trên trừ cận dưới $F(b) - F(a)$ (nhớ đặt trị tuyệt đối khi tính diện tích hình phẳng).',
    }
  }
  if (s.includes('bảo toàn') || s.includes('mol') || s.includes('faraday')) {
    return {
      stepText,
      ruleUsed: 'Định luật Bảo toàn (Khối lượng / Mol / Electron)',
      whyHere: 'Nhìn thẳng đầu vào → đầu ra để tính 1 dòng, tránh phải viết nhiều phương trình trung gian dễ rối.',
    }
  }
  if (subjectGroup === 'sinh_hoc') {
    if (s.includes('lặn') || s.includes('trội') || s.includes('2/3') || s.includes('phả hệ')) {
      return {
        stepText,
        ruleUsed: 'Quy tắc Phả hệ (Xác định gen lặn & Xác suất 2/3)',
        whyHere: 'Bố mẹ bình thường sinh con bệnh $\\Rightarrow$ gen lặn ($Aa \\times Aa$), con bình thường có tỉ lệ $1AA : 2Aa$ nên xác suất dị hợp là $\\frac{2}{3}$!',
      }
    }
    if (s.includes('dna') || s.includes('adn') || s.includes('3,4') || s.includes('3.4') || s.includes('nu') || s.includes('liên kết hiđrô') || s.includes('liên kết hydro')) {
      return {
        stepText,
        ruleUsed: 'Hệ công thức DNA ($G = H - N$)',
        whyHere: 'Từ $N = 2A + 2G$ và $H = 2A + 3G$, trừ 2 vế ra ngay $G = H - N$ và tính chiều dài $L = \\frac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$.',
      }
    }
    if (s.includes('hoán vị') || s.includes('giao tử') || s.includes('f/2') || s.includes('(1-f)')) {
      return {
        stepText,
        ruleUsed: 'Công thức Giao tử Hoán vị & Liên kết',
        whyHere: 'Tách đúng 2 nhóm: giao tử liên kết $= \\frac{1-f}{2}$, giao tử hoán vị $= \\frac{f}{2}$ (nhớ luôn chia đôi $f$!).',
      }
    }
    if (s.includes('tách') || s.includes('độc lập') || s.includes('nhân') || s.includes('quần thể') || s.includes('hardy')) {
      return {
        stepText,
        ruleUsed: 'Tách từng cặp tính trạng → Nhân xác suất',
        whyHere: 'Đừng viết khung Punnett 16 ô mất thời gian — cứ tính riêng từng cặp ($Aa\\times Aa$, $Bb\\times Bb$) rồi nhân kết quả lại!',
      }
    }
  }
  if (idx === total - 1) {
    return {
      stepText,
      ruleUsed: 'Chốt kết quả & Soát điều kiện / đơn vị',
      whyHere: 'Kiểm tra lại điều kiện xác định, làm tròn đúng chữ số đề yêu cầu và ghi rõ đơn vị để không mất 0,25đ oan.',
    }
  }
  if (idx === 0) {
    return {
      stepText,
      ruleUsed: 'Bước khởi động · Chọn đúng công thức mở khóa',
      whyHere: 'Xác định công thức liên kết trực tiếp giữa các dữ kiện đề cho với ẩn đang cần tìm.',
    }
  }
  return {
    stepText,
    ruleUsed: 'Biến đổi & Tính toán từng bước',
    whyHere: 'Thay dữ kiện đã có vào biểu thức vừa lập ở bước trên để rút gọn dần về đáp số.',
  }
}

export function buildThayHipCoachForProblem(problem: MasterProblem): ThayHipCoachGuide {
  const haystack = `${problem.title} ${problem.topicTitle} ${problem.prompt} ${problem.solutionSteps.join(' ')} ${problem.quickTrick}`
  return buildThayHipCoachCore({
    subject: problem.subject,
    topicLabel: problem.topicTitle,
    prompt: problem.prompt,
    steps: problem.solutionSteps,
    haystack,
  })
}

export function buildThayHipCoachForExamQuestion(question: ExamQuestion): ThayHipCoachGuide {
  const rawSteps = question.solutionMd
    .split(/\n+|(?<=\.)\s+(?=(?:Bước|B\d|Ta có|Suy ra|Vậy|Do đó|Áp dụng|Thay|Thế))/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
  const steps = rawSteps.length > 0 ? rawSteps : [question.solutionMd]
  const haystack = `${question.topicTag} ${question.sectionLabel} ${question.promptMd} ${question.solutionMd}`
  return buildThayHipCoachCore({
    subject: undefined,
    topicLabel: question.topicTag,
    prompt: question.promptMd,
    steps,
    haystack,
  })
}

function buildThayHipCoachCore(input: {
  subject?: MasterSubject | string
  topicLabel?: string
  prompt: string
  steps: string[]
  haystack: string
}): ThayHipCoachGuide {
  const subjectGroup = detectSubjectGroup(input.subject, input.haystack)
  const s = input.haystack.toLowerCase()
  const solText = input.steps.join(' ').toLowerCase()
  const { summaryItems, unitTrap } = extractSummaryAndUnitTrap(input.prompt, subjectGroup)
  const chemCards = subjectGroup === 'hoa_hoc' ? findMatchingChemCards(input.haystack) : []

  let painPoint = ''
  let methodLabel = ''
  let coreRule = ''
  let crossOrSubExample: ThayHipCoachGuide['crossOrSubExample']

  if (subjectGroup === 'toan_hinh') {
    if (s.includes('trực tâm') || s.includes('tứ giác nội tiếp') || s.includes('tiếp tuyến') || s.includes('cát tuyến') || s.includes('đường tròn')) {
      painPoint = 'Học sinh đọc đề Hình tròn xong bị "ngợp hình", không biết bắt đầu từ góc nào hoặc không biết kẻ thêm đường phụ nào.'
      methodLabel = 'Tóm tắt GT/KL · Soi Góc Vuông & Đường Phụ'
      coreRule = 'Thấy 2 góc $90^\\circ$ cùng nhìn 1 đoạn thẳng → chốt ngay **Tứ giác nội tiếp**; thấy tích 2 đoạn thẳng → lập tỉ số tìm **2 tam giác đồng dạng**; thấy trực tâm $H$ + trung điểm $M$ → kẻ đường kính $AK$.'
      if (s.includes('đồng dạng') || s.includes('\\cdot') || s.includes('tích')) {
        crossOrSubExample = {
          title: 'Quy tắc Tỉ số đồng dạng trong Hình học',
          formulaFlow: '$\\triangle MAB \\sim \\triangle MCD \\implies \\dfrac{MA}{MC} = \\dfrac{MD}{MB} \\implies MA \\cdot MB = MC \\cdot MD$',
          explanation: 'Muốn chứng minh đẳng thức tích, chia ngược thành tỉ số rồi ghép đỉnh tạo 2 tam giác đồng dạng.',
        }
      }
    } else if (s.includes('hình trụ') || s.includes('hình nón') || s.includes('hình cầu') || s.includes('thể tích') || s.includes('hình chóp') || s.includes('lăng trụ')) {
      painPoint = 'Hay nhầm đường kính $d$ với bán kính $R$, nhầm đường sinh $l$ với chiều cao $h$, hoặc quên hệ số $\\dfrac{1}{3}$ ở hình nón/hình chóp.'
      methodLabel = 'Tóm tắt $R, h, l$ · Công thức Hình khối'
      coreRule = 'Liệt kê đủ 3 thông số $(R, h, l)$ trước: khối **có đỉnh nhọn** (chóp, nón) luôn nhân $\\dfrac{1}{3}$, khối **đáy đều** (trụ, lăng trụ) không có $\\dfrac{1}{3}$. Thiếu 1 cạnh thì dùng Pytago $l^2 = h^2 + R^2$.'
    } else if (s.includes('oxyz') || s.includes('mặt phẳng') || s.includes('mặt cầu') || s.includes('vectơ')) {
      painPoint = 'Khó tưởng tượng vị trí điểm – đường – mặt trong không gian 3D và hay sai dấu khi đọc tâm mặt cầu / vectơ pháp tuyến.'
      if (s.includes('hình chiếu') || s.includes('giao điểm') || solText.includes('thế') || solText.includes('t =')) {
        methodLabel = 'Tọa độ hóa Oxyz · Thế tham số $H(t)$'
        coreRule = 'Viết tọa độ điểm $H(t)$ theo phương trình tham số đường thẳng rồi **thế vào phương trình mặt phẳng** $(P)$ để giải đúng 1 ẩn $t$.'
        crossOrSubExample = {
          title: 'Thế điểm tham số vào mặt phẳng',
          formulaFlow: '$H(x_0+at;\\, y_0+bt;\\, z_0+ct) \\in (P): Ax+By+Cz+D=0 \\implies \\text{Tìm } t$',
          explanation: 'Thế tọa độ tham số vào phương trình mặt phẳng giúp tìm nhanh giao điểm hoặc hình chiếu vuông góc.',
        }
      } else {
        methodLabel = 'Hình học Không gian Oxyz'
        coreRule = 'Đọc chuẩn hệ số vectơ pháp tuyến $\\vec{n} = (A; B; C)$, đổi dấu hằng số khi lấy tâm mặt cầu $I(a; b; c)$ hoặc điểm thuộc đường thẳng, và áp đúng công thức khoảng cách / tích vô hướng.'
      }
    } else {
      painPoint = 'Đọc lướt đề Hình không vẽ hình minh họa, không tóm tắt giả thiết nên không thấy mối liên hệ giữa cạnh và góc.'
      methodLabel = input.topicLabel || 'Tóm tắt Hình · Hệ thức lượng & Đồng dạng'
      coreRule = 'Tách bài Hình thành 3 bước: **(1)** Vẽ & ký hiệu góc vuông/cạnh bằng nhau → **(2)** Khoanh tam giác vuông/đồng dạng chứa ẩn → **(3)** Áp dụng đúng hệ thức lượng, Pytago hoặc tỉ số đồng dạng.'
    }
  } else if (subjectGroup === 'vat_li') {
    painPoint = 'Hay nhầm phép nhân/chia khi rút ẩn từ công thức Vật lí và quên đổi đơn vị chuẩn SI (m, kg, s, K).'
    if (s.includes('điện trở') || s.includes('cường độ') || s.includes('công suất') || s.includes('định luật ôm') || s.includes('mạch')) {
      methodLabel = 'Định luật Ohm & Quy tắc Nhân chéo – Chia ngang'
      coreRule = 'Nắm 2 công thức gốc: $I = \\dfrac{U}{R}$ và $P = U\\cdot I$. Rút ẩn bằng nhân chéo – chia ngang; khi thiếu $I$ thì thế $I = \\dfrac{U}{R}$ vào $P$ được $P = \\dfrac{U^2}{R}$.'
      crossOrSubExample = {
        title: 'Công thức Điện học cốt lõi',
        formulaFlow: '$I = \\dfrac{U}{R} \\implies U = I \\cdot R,\\; R = \\dfrac{U}{I} \\quad ; \\quad P = U \\cdot I = \\dfrac{U^2}{R} = I^2 R$',
        explanation: 'Viết công thức gốc rồi rút ẩn trực tiếp — không cần học vẹt nhiều biến thể.',
      }
    } else if (s.includes('khí') || s.includes('boyle') || s.includes('piston') || s.includes('xilanh') || s.includes('carnot') || s.includes('nhiệt')) {
      methodLabel = 'Nhiệt học & Phương trình Khí lí tưởng'
      coreRule = 'Dùng phương trình trạng thái $\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$ (đẳng quá trình nào thì gạch đại lượng đó đi, luôn đổi $T(\\text{K}) = t(^\\circ\\text{C}) + 273$); với nhiệt lượng dùng $Q = m\\cdot c\\cdot \\Delta t$.'
      if (s.includes('khí') || s.includes('boyle') || s.includes('charles') || s.includes('đẳng ')) {
        crossOrSubExample = {
          title: 'Phương trình trạng thái Khí lí tưởng',
          formulaFlow: '$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2} \\quad (T = t^\\circ\\text{C} + 273)$',
          explanation: 'Đẳng nhiệt bỏ $T$, đẳng tích bỏ $V$, đẳng áp bỏ $p$ rồi nhân chéo – chia ngang rút ẩn.',
        }
      }
    } else if (s.includes('sóng') || s.includes('dao động') || s.includes('tần số') || s.includes('chu kì')) {
      methodLabel = 'Dao động điều hòa & Sóng cơ'
      coreRule = 'Liên kết 3 đại lượng qua $\\lambda = v\\cdot T = \\dfrac{v}{f}$ và $T = \\dfrac{1}{f} = \\dfrac{2\\pi}{\\omega}$, kiểm tra kỹ đơn vị $\\text{cm}$ / $\\text{m}$ và radian.'
    } else {
      methodLabel = input.topicLabel || 'Bóc dữ kiện chuẩn SI & Công thức Vật lí'
      coreRule = 'Đổi toàn bộ dữ kiện về đơn vị chuẩn SI trước khi thay vào công thức gốc; dùng nhân chéo – chia ngang khi cần rút ẩn.'
    }
  } else if (subjectGroup === 'hoa_hoc') {
    painPoint = 'Hay nhầm tên gọi IUPAC, viết sai CTPT/CTCT hoặc quên cân bằng hệ số phương trình trước khi tính mol.'
    methodLabel = input.topicLabel || 'Quy về số mol & Bảo toàn Hóa học'
    coreRule = 'Đổi dữ kiện ra số mol $n$, xác định đúng bản chất phản ứng / nhóm chức rồi áp dụng tỉ lệ phương trình hoặc định luật Bảo toàn (khối lượng, mol e, nguyên tố).'
    if (s.includes('mol') || s.includes('gam') || s.includes('hiệu suất') || s.includes('chuẩn độ')) {
      crossOrSubExample = {
        title: 'Tỉ lệ mol trên Phương trình Hóa học',
        formulaFlow: '$aA + bB \\to cC \\implies \\dfrac{n_A}{a} = \\dfrac{n_B}{b} = \\dfrac{n_C}{c}$',
        explanation: 'Đặt số mol đã biết dưới chất $A$, nhân chéo hệ số $b$ chia ngang hệ số $a$ để tìm $n_B$.',
      }
    }
  } else if (subjectGroup === 'toan_dai') {
    if (s.includes('viète') || s.includes('viete') || s.includes('x_1 + x_2') || s.includes('x_1x_2')) {
      painPoint = 'Hay cố giải nghiệm căn lẻ thay vì dùng hệ thức Viète, hoặc quên kiểm tra điều kiện $\\Delta \\ge 0$ (hoặc $ac < 0$).'
      methodLabel = 'Hệ thức Viète & Biến đổi theo $S, P$'
      coreRule = 'Kiểm tra điều kiện có 2 nghiệm trước, viết $S = x_1 + x_2 = -\\dfrac{b}{a}$, $P = x_1 x_2 = \\dfrac{c}{a}$, rồi biến đổi biểu thức về $S, P$ (nếu gặp $x_1^2$ bất đối xứng thì hạ bậc từ phương trình gốc).'
      crossOrSubExample = {
        title: 'Hệ thức Viète chuẩn',
        formulaFlow: '$S = x_1 + x_2 = -\\dfrac{b}{a},\\; P = x_1 x_2 = \\dfrac{c}{a} \\quad ; \\quad x_1^2 + x_2^2 = S^2 - 2P$',
        explanation: 'Đưa biểu thức về $S$ và $P$ giúp tính chính xác trong 2 dòng mà không cần giải nghiệm lẻ.',
      }
    } else if (
      s.includes('ghép trục') ||
      s.includes('ẩn phụ') ||
      s.includes('hàm hợp') ||
      /\bđặt\s+[tu]\s*=/i.test(solText)
    ) {
      painPoint = 'Khi đặt ẩn phụ $t = u(x)$ rất dễ quên tìm miền giá trị (điều kiện kẹp) của $t$ hoặc đếm sót nghiệm khi đổi ngược về $x$.'
      methodLabel = 'Đặt Ẩn Phụ ($t = u(x)$) / Ghép Trục'
      coreRule = 'Đặt $t = u(x)$ để đưa hàm/phương trình phức tạp về ẩn $t$ quen thuộc, **bắt buộc ghi rõ miền giá trị của $t$** rồi đối chiếu lại số nghiệm $x$ tương ứng.'
      crossOrSubExample = {
        title: 'Đặt ẩn phụ kẹp điều kiện',
        formulaFlow: '$t = u(x) \\implies \\text{Xác định miền của } t \\implies \\text{Giải theo } t \\implies \\text{Tìm ngược } x$',
        explanation: 'Luôn kiểm tra mỗi giá trị $t$ sinh ra bao nhiêu nghiệm $x$ (ví dụ $x^2 - 2x = t$ có 2 nghiệm $x$ khi $t > -1$).',
      }
    } else if (s.includes('gtln') || s.includes('gtnn') || s.includes('giá trị lớn nhất') || s.includes('giá trị nhỏ nhất')) {
      painPoint = 'Quên kiểm tra nghiệm của $f\'(x) = 0$ có thuộc đoạn $[a; b]$ hay không, hoặc quên tính giá trị tại hai đầu mút $f(a), f(b)$.'
      methodLabel = 'Tìm GTLN – GTNN (Đạo hàm & Đầu mút)'
      coreRule = 'Tính $f\'(x) = 0$, chỉ giữ các nghiệm $x_i \\in (a; b)$, sau đó so sánh tất cả giá trị $f(a), f(b), f(x_i)$ để chốt ngay $\\max$ và $\\min$.'
    } else if (s.includes('tiệm cận')) {
      painPoint = 'Nhầm tiệm cận đứng ($x = x_0$ làm mẫu $= 0$ và không bị triệt tiêu bởi tử) với tiệm cận ngang ($y = \\lim_{x\\to\\pm\\infty} f(x)$).'
      methodLabel = 'Xác định Tiệm cận Đứng & Tiệm cận Ngang'
      coreRule = 'TCĐ: nghiệm mẫu KHÔNG là nghiệm tử (hoặc bậc ở mẫu lớn hơn tử); TCN: xét giới hạn $\\lim_{x\\to\\pm\\infty} f(x)$ theo tỉ số hệ số bậc cao nhất.'
    } else if (s.includes('cực trị') || s.includes('cực đại') || s.includes('cực tiểu') || s.includes('đồng biến') || s.includes('nghịch biến') || s.includes('đạo hàm') || s.includes('biến thiên')) {
      painPoint = 'Hay nhầm giữa **điểm cực trị** ($x_{CĐ}, x_{CT}$) với **giá trị cực trị** ($y_{CĐ}, y_{CT}$), hoặc tính nhầm nghiệm kép (bội chẵn) làm điểm cực trị.'
      methodLabel = 'Khảo sát Đạo hàm $y\' = 0$ & Xét Dấu'
      coreRule = 'Tính đạo hàm $y\'$, giải $y\' = 0$ và lập Bảng biến thiên xét dấu $y\'$. Chỉ những nghiệm **bội lẻ** mà $y\'$ đổi dấu (từ $+$ sang $-$ là CĐ, từ $-$ sang $+$ là CT) mới là điểm cực trị!'
    } else if (s.includes('tích phân') || s.includes('nguyên hàm') || s.includes('\\int')) {
      painPoint = 'Hay sai dấu nguyên hàm lượng giác ($\\int \\sin x\\,dx = -\\cos x$) hoặc quên chia cho hệ số $a$ trong nguyên hàm bậc nhất $f(ax + b)$.'
      methodLabel = 'Nguyên hàm & Tích phân xác định'
      coreRule = 'Tìm nguyên hàm $F(x)$ đúng bảng công thức chuẩn rồi tính $I = F(b) - F(a)$ (với diện tích hình phẳng nhớ giữ trị tuyệt đối $|f(x) - g(x)|$).'
    } else if (s.includes('log') || s.includes('lôgarit') || s.includes('mũ') || s.includes('ln ')) {
      painPoint = 'Quên điều kiện xác định của logarit ($u(x) > 0$) hoặc quên **đổi chiều bất phương trình** khi cơ số $0 < a < 1$.'
      methodLabel = 'Phương trình & BPT Mũ – Logarit'
      coreRule = 'Bước 1 luôn chốt ĐKXĐ ($u > 0$); Bước 2 đưa về cùng cơ số hoặc mũ hóa hai vế (nhớ: cơ số $a > 1$ giữ chiều BPT, $0 < a < 1$ **đảo chiều** BPT!).'
    } else if (s.includes('hệ phương trình') || (solText.includes('thế') && (s.includes('x + y') || s.includes('hai ẩn')))) {
      painPoint = 'Đọc bài Toán thực tế nhiều chữ dễ bị loạn dữ kiện, lập sai phương trình hoặc giải hệ bị nhầm dấu.'
      methodLabel = 'Lập Hệ Phương Trình & Khử Ẩn'
      coreRule = 'Đặt ẩn ngắn gọn ($x, y$) kèm điều kiện, lập 2 phương trình từ 2 dữ kiện đề bài rồi giải bằng phương pháp thế hoặc cộng đại số.'
    } else if (s.includes('xác suất') || s.includes('bayes') || s.includes('tổ hợp') || s.includes('thống kê') || s.includes('tứ phân vị')) {
      painPoint = 'Nhầm giữa chỉnh hợp $A_n^k$ (có thứ tự) với tổ hợp $C_n^k$ (không thứ tự), hoặc quên phân nhánh đúng trong xác suất có điều kiện.'
      methodLabel = input.topicLabel || 'Tổ hợp, Xác suất & Thống kê'
      coreRule = 'Xác định rõ không gian mẫu $n(\\Omega)$, đếm biến cố thuận lợi $n(A)$ (hoặc vẽ sơ đồ cây nhánh xác suất cho bài Bayes) rồi tính $P(A) = \\dfrac{n(A)}{n(\\Omega)}$.'
    } else if (s.includes('cấp số cộng') || s.includes('cấp số nhân')) {
      painPoint = 'Nhầm số mũ $(n - 1)$ với $n$ trong công thức số hạng tổng quát $u_n$.'
      methodLabel = s.includes('cấp số cộng') ? 'Cấp số cộng ($u_n = u_1 + (n-1)d$)' : 'Cấp số nhân ($u_n = u_1 \\cdot q^{n-1}$)'
      coreRule = 'Thay trực tiếp các dữ kiện $u_1, d$ (hoặc $q$) vào công thức số hạng tổng quát $u_n$ và công thức tổng $S_n$.'
    } else if (s.includes('tổng') && (s.includes('hiệu') || s.includes('tỉ số') || s.includes('gấp'))) {
      painPoint = 'Học sinh Tiểu học hay cộng nhầm số lớn/số bé hoặc quên tính "Tổng số phần bằng nhau" trước khi chia.'
      methodLabel = 'Sơ Đồ Đoạn Thẳng & Rút Về 1 Phần'
      coreRule = 'Vẽ sơ đồ đoạn thẳng: **Tổng – Hiệu** thì Số lớn $= (\\text{Tổng} + \\text{Hiệu}) : 2$; **Tổng – Tỉ** thì tìm **Tổng số phần** trước, chia ra giá trị 1 phần rồi nhân lên.'
      crossOrSubExample = {
        title: 'Công thức Tổng – Hiệu & Tổng – Tỉ',
        formulaFlow: '$\\text{Số lớn} = \\dfrac{\\text{Tổng} + \\text{Hiệu}}{2} \\quad ; \\quad \\text{1 phần} = \\dfrac{\\text{Tổng}}{\\text{Tổng số phần}}$',
        explanation: 'Tìm giá trị 1 phần xong, nhân với số phần của đại lượng cần tìm.',
      }
    } else if (s.includes('tìm x') || s.includes('tìm $x$')) {
      painPoint = 'Hay nhầm phép tính ngược khi $x$ đứng SAU dấu trừ (`a - x = b`) hoặc SAU dấu chia (`a : x = b`).'
      methodLabel = 'Quy Tắc "Ngược Phép Tính" Tìm $x$'
      coreRule = 'Chuyển vế đổi dấu (`+` ↔ `-`, `×` ↔ `:`); riêng khi $x$ là số trừ hoặc số chia thì giữ nguyên phép trừ/chia lấy số đầu trừ/chia kết quả.'
      crossOrSubExample = {
        title: 'Quy tắc Tìm $x$ chính xác',
        formulaFlow: '$a - x = b \\implies x = a - b \\quad ; \\quad a : x = b \\implies x = a : b$',
        explanation: 'Thử thay ngược giá trị $x$ vừa tìm vào đề bài để kiểm tra lại trong 2 giây.',
      }
    } else {
      painPoint = 'Dễ sai dấu khi biến đổi hoặc quên kiểm tra điều kiện xác định trước khi kết luận.'
      methodLabel = input.topicLabel || 'Phân tích & Giải từng bước'
      coreRule = 'Bám sát dữ kiện đề bài, kiểm tra điều kiện xác định (nếu có), thực hiện biến đổi từng bước rõ ràng và soát lại đáp số cuối cùng.'
    }
  } else if (subjectGroup === 'sinh_hoc') {
    if (s.includes('dna') || s.includes('adn') || s.includes('rna') || s.includes('arn') || s.includes('nucl') || s.includes('liên kết hydro') || s.includes('liên kết hiđrô') || s.includes('3,4')) {
      painPoint = 'Hay loạn công thức DNA/RNA, quên chia đôi $N/2$ khi tính chiều dài $L$ và nhầm đơn vị $\\text{\\AA}$ với $\\mu\\text{m}$.'
      methodLabel = 'Hệ công thức DNA / RNA'
      coreRule = 'Nắm 3 công thức gốc: $N = 2A + 2G$, $H = 2A + 3G$, $L = \\dfrac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$. Khi biết $N$ và $H$, trừ 2 phương trình ra ngay $G = H - N$.'
      crossOrSubExample = {
        title: 'Hệ công thức DNA cốt lõi',
        formulaFlow: '$N = 2A + 2G,\\; H = 2A + 3G \\implies G = H - N \\quad ; \\quad L = \\dfrac{N}{2} \\cdot 3{,}4\\,\\text{\\AA}$',
        explanation: 'Chỉ cần 3 công thức gốc để suy ra toàn bộ số lượng Nu, liên kết Hydrogen và chiều dài gen.',
      }
    } else if (s.includes('hoán vị') || s.includes('liên kết gen') || s.includes('liên kết gene')) {
      painPoint = 'Hay quên chia đôi tần số hoán vị $f$ (lấy thẳng $f$ thay vì $f/2$) hoặc nhầm giao tử liên kết với hoán vị.'
      methodLabel = 'Tách 2 Nhóm Giao Tử · Công Thức $f/2$'
      coreRule = 'Kiểu gen dị hợp 2 cặp có hoán vị tần số $f$: mỗi **giao tử hoán vị** chiếm $\\dfrac{f}{2}$, mỗi **giao tử liên kết** chiếm $\\dfrac{1-f}{2} = 0{,}5 - \\dfrac{f}{2}$.'
      crossOrSubExample = {
        title: 'Công thức Giao tử Hoán vị',
        formulaFlow: '$\\text{GT hoán vị} = \\dfrac{f}{2} \\quad ; \\quad \\text{GT liên kết} = \\dfrac{1 - f}{2} \\quad (f \\le 50\\%)$',
        explanation: 'Cộng đủ 4 loại giao tử luôn bằng $100\\%$.',
      }
    } else if (s.includes('quần thể') || s.includes('hardy') || s.includes('cân bằng di truyền')) {
      painPoint = 'Tính sai tần số alen $p, q$ khi quần thể chưa cân bằng hoặc quên lấy căn bậc 2 từ kiểu hình lặn $q^2$.'
      methodLabel = 'Cân bằng Di truyền Hardy–Weinberg'
      coreRule = 'Với quần thể cân bằng $p^2 AA + 2pq Aa + q^2 aa = 1$: luôn tính $q = \\sqrt{\\text{tỉ lệ } aa}$ trước, rồi suy ra $p = 1 - q$ và $Aa = 2pq$.'
      crossOrSubExample = {
        title: 'Công thức Hardy–Weinberg',
        formulaFlow: '$q = \\sqrt{\\text{tỉ lệ } aa} \\implies p = 1 - q \\implies Aa = 2pq$',
        explanation: 'Tính đúng $q$ từ tỉ lệ kiểu hình lặn sẽ mở khóa toàn bộ cấu trúc di truyền quần thể.',
      }
    } else if (s.includes('nguyên phân') || s.includes('giảm phân') || s.includes('tế bào con')) {
      painPoint = 'Hay nhầm số tế bào con tạo ra ($2^k$) với số NST môi trường cung cấp ($2^k - 1$).'
      methodLabel = 'Công Thức Lũy Thừa $2^k$ Nguyên Phân / Giảm Phân'
      coreRule = 'Qua $k$ lần nguyên phân: số tế bào con $= a \\cdot 2^k$, số NST môi trường cung cấp $= a \\cdot 2n \\cdot (2^k - 1)$.'
    } else {
      painPoint = 'Hay nhầm xác suất có điều kiện trong phả hệ ($2/3\\,Aa$ thay vì $1/2$) và vẽ khung Punnett 16 ô quá chậm.'
      methodLabel = input.topicLabel || 'Quy luật Di truyền & Phả hệ'
      coreRule = 'Tách riêng từng cặp tính trạng rồi nhân xác suất; với phả hệ bệnh lặn ($Aa \\times Aa$), người con bình thường có xác suất mang gen bệnh là $\\dfrac{2}{3}$.'
    }
  } else if (subjectGroup === 'van') {
    if (s.includes('tu từ') || s.includes('so sánh') || s.includes('nhân hóa') || s.includes('ẩn dụ') || s.includes('hoán dụ') || s.includes('điệp') || s.includes('liệt kê')) {
      painPoint = 'Gọi đúng tên biện pháp tu từ nhưng viết cụt lủn 1 dòng nên bị trừ nửa số điểm theo barem TP.HCM.'
      methodLabel = 'Barem 3 Ý Biện Pháp Tu Từ'
      coreRule = 'Đủ 3 gạch đầu dòng: **(1)** Gọi tên + trích nguyên văn từ ngữ → **(2)** Tác dụng nghệ thuật (gợi hình, tạo nhịp điệu) → **(3)** Tác dụng nội dung & tình cảm tác giả.'
    } else if (s.includes('nghị luận xã hội') || s.includes('nlxh') || s.includes('600 chữ') || s.includes('200 chữ') || s.includes('giải pháp') || s.includes('đoạn văn')) {
      painPoint = 'Viết chung chung thiếu dẫn chứng thật hoặc quên giải pháp cụ thể (trọng tâm đề TP.HCM).'
      methodLabel = 'Khung 4 Bước P-A-S-R Chuẩn TP.HCM'
      coreRule = 'Triển khai đúng khung **P-A-S-R**: **P** (Thực trạng) → **A** (Nguyên nhân) → **S** (Giải pháp 3 tầng + Dẫn chứng thật) → **R** (Liên hệ bản thân).'
    } else if (s.includes('danh từ') || s.includes('động từ') || s.includes('tính từ') || s.includes('chủ ngữ') || s.includes('vị ngữ') || s.includes('trạng ngữ') || s.includes('chính tả') || s.includes('từ láy') || s.includes('câu ghép')) {
      painPoint = 'Hay nhầm giữa Trạng ngữ với Chủ ngữ, hoặc nhầm Động từ với Tính từ.'
      methodLabel = 'Soi Từ Loại & Thành Phần Câu Tiếng Việt'
      coreRule = 'Thử ghép `"những/các"` → Danh từ; `"đang/hãy"` → Động từ; `"rất/quá"` → Tính từ; tách Trạng ngữ bằng dấu phẩy và câu hỏi *"Khi nào / Ở đâu / Vì sao?"*.'
    } else {
      painPoint = 'Đọc lướt ngữ liệu nên trả lời chung chung hoặc bỏ sót vế thứ 2 của câu hỏi.'
      methodLabel = input.topicLabel || 'Đọc Hiểu Ngữ Liệu Bám Barem'
      coreRule = 'Đọc câu hỏi trước (đếm đủ số vế đề hỏi), gạch chân từ khóa trong ngữ liệu rồi trả lời tách ý rõ ràng từng gạch đầu dòng.'
    }
  } else {
    if (s.includes('pronunciation') || s.includes('phát âm') || s.includes('-ed') || s.includes('-s') || s.includes('stress') || s.includes('trọng âm')) {
      painPoint = 'Đọc nhẩm theo cảm tính thay vì soi quy tắc âm cuối `-ed`, `-s/-es` hoặc hậu tố trọng âm.'
      methodLabel = 'Quy tắc Phát âm `-ed / -s` & Trọng âm'
      coreRule = '**`-ed`:** `/ɪd/` (`t, d`) · `/t/` (`s, x, sh, ch, k, f, p`) · còn lại `/d/`. **`-s/-es`:** `/ɪz/` (`s, x, z, ch, sh, ge`) · `/s/` (`t, p, k, f, th`) · còn lại `/z/`.'
    } else if (s.includes('word form') || s.includes('từ loại') || s.includes('danh từ') || s.includes('tính từ') || s.includes('trạng từ')) {
      painPoint = 'Biết nghĩa từ gốc nhưng chia sai từ loại (điền Tính từ vào chỗ cần Trạng từ hoặc quên số nhiều).'
      methodLabel = 'Soi Vị Trí Trước/Sau Chỗ Trống (Word Form)'
      coreRule = 'Khoanh 2 từ kẹp chỗ trống: **`a/an/the/my + (Adj) + N`** · **`be/seem/look + Adj`** · **`V thường + Adv`** · **`Giới từ + N / V-ing`**.'
    } else if (s.includes('rewrite') || s.includes('viết lại câu') || s.includes('despite') || s.includes('although') || s.includes('because') || s.includes('wish') || s.includes('passive') || s.includes('bị động') || s.includes('đảo ngữ') || s.includes('reported')) {
      painPoint = 'Quên đổi `S + V` thành `Cụm N/V-ing` sau `Despite/Because of`, hoặc quên lùi thì trong `Wish / Reported Speech`.'
      methodLabel = 'Đổi Cấu Trúc Tương Đương (Sentence Transformation)'
      coreRule = 'Khớp đúng cặp cấu trúc: `Although + S+V` ↔ `Despite + N/V-ing` · `Started + V-ing + ago` ↔ `Have/Has + V3 + for/since` · `Wish` lùi 1 thì.'
    } else if (s.includes('dictionary') || s.includes('từ điển') || s.includes('rearrangement') || s.includes('sắp xếp') || s.includes('ordering')) {
      painPoint = 'Đọc sót cụm từ cố định (collocation) hoặc bỏ qua từ nối logic (`First, However, Therefore`) khi sắp xếp câu.'
      methodLabel = 'Soi Collocation & Từ Nối Logic'
      coreRule = 'Khoanh từ nối (`First / For example / However / Therefore`) để khóa thứ tự mở – thân – kết, hoặc đối chiếu đúng cụm in đậm trong khung từ điển.'
    } else {
      painPoint = 'Dịch từng từ trước khi soi dấu hiệu ngữ pháp (thì động từ, giới từ, hòa hợp chủ–vị).'
      methodLabel = input.topicLabel || 'Soi Dấu Hiệu Ngữ Pháp & Từ Vựng'
      coreRule = 'Khoanh từ đứng ngay trước và sau chỗ trống (thì, giới từ, liên từ, loại từ) để loại nhanh đáp án sai cấu trúc trước khi chốt nghĩa.'
    }
  }

  const stepNotes = input.steps.map((st, idx) =>
    annotateStep(st, idx, input.steps.length, subjectGroup),
  )

  return {
    subjectGroup,
    summaryItems,
    unitTrap,
    painPoint,
    methodLabel,
    coreRule,
    crossOrSubExample,
    chemCards,
    stepNotes,
  }
}
