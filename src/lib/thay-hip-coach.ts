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
  subjectGroup: 'toan_hinh' | 'toan_dai' | 'vat_li' | 'hoa_hoc' | 'sinh_hoc' | 'van' | 'anh' | 'lich_su' | 'dia_li'
  summaryItems: string[]
  unitTrap?: string
  painPoint: string
  methodLabel: string
  coreRule: string
  /** Always-visible concise "General Formula + Why it works" card so struggling students grasp the root concept before Step 1 */
  foundationCard?: {
    formula: string
    why: string
  }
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
    } else if (subjectGroup === 'lich_su') {
      pushUnique('Khoanh ngay mốc thời gian, không gian và chủ thể sự kiện trong đề / đoạn tư liệu gốc.')
      pushUnique('Phân biệt rõ đề đang hỏi: Nguyên nhân · Diễn biến · Kết quả hay Ý nghĩa / Bài học lịch sử.')
    } else if (subjectGroup === 'dia_li') {
      pushUnique('Bóc chính xác số liệu từ bảng/đề và kiểm tra đồng nhất đơn vị (triệu người, tỉ USD, tấn ↔ tạ, ‰ ↔ %).')
      pushUnique('Chốt đúng công thức Địa lí và quy tắc làm tròn (hàng đơn vị / 1 chữ số thập phân) theo chuẩn QĐ 764.')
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
  topicId = '',
): ThayHipCoachGuide['subjectGroup'] {
  const s = haystack.toLowerCase()
  if (topicId.includes('oxyz')) return 'toan_hinh'
  if (subject === 'vat_li') return 'vat_li'
  if (subject === 'hoa_hoc') return 'hoa_hoc'
  if (subject === 'sinh_hoc') return 'sinh_hoc'
  if (subject === 'ngu_van' || subject === 'tieng_viet') return 'van'
  if (subject === 'tieng_anh') return 'anh'
  if (subject === 'lich_su') return 'lich_su'
  if (subject === 'dia_li') return 'dia_li'
  if (subject === 'khtn') {
    if (topicId.includes('khtn-ly')) return 'vat_li'
    if (topicId.includes('khtn-hoa')) return 'hoa_hoc'
    if (topicId.includes('khtn-sinh')) return 'sinh_hoc'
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
  // IMPORTANT: Check Calculus Integrals (tròn xoay / diện tích hình phẳng / \int) FIRST so they stay in toan_dai instead of matching "thể tích" / "diện tích"!
  if (
    s.includes('\\int') ||
    s.includes('tích phân') ||
    s.includes('nguyên hàm') ||
    s.includes('tròn xoay') ||
    s.includes('diện tích hình phẳng')
  ) {
    return 'toan_dai'
  }
  // Check Trigonometry unit circle & Derivative tangent lines BEFORE geometry keywords "đường tròn" / "tiếp tuyến"
  if (
    s.includes('đường tròn lượng giác') ||
    s.includes('đường tròn đơn vị') ||
    s.includes('hệ số góc tiếp tuyến') ||
    (s.includes('tiếp tuyến') && (s.includes('đồ thị hàm số') || s.includes("y'") || s.includes("f'")))
  ) {
    return 'toan_dai'
  }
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
  if (
    s.includes('tư liệu lịch sử') ||
    s.includes('bạch đằng') ||
    s.includes('điện biên phủ') ||
    s.includes('hiệp định') ||
    s.includes('cách mạng tháng') ||
    s.includes('đảng cộng sản') ||
    s.includes('công cuộc đổi mới') ||
    s.includes('asean') ||
    s.includes('ianta') ||
    s.includes('hoàng sa')
  ) {
    return 'lich_su'
  }
  if (
    s.includes('mật độ dân số') ||
    s.includes('cán cân xuất') ||
    s.includes('năng suất lúa') ||
    s.includes('tỉ suất gia tăng') ||
    s.includes('biên độ nhiệt') ||
    s.includes('đông nam bộ') ||
    s.includes('cự li vận chuyển') ||
    s.includes('hiệu ứng phơn') ||
    s.includes('atlat')
  ) {
    return 'dia_li'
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

  if (subjectGroup === 'lich_su') {
    return {
      stepText,
      ruleUsed: idx === 0 ? 'Định vị Mốc Thời gian – Không gian – Chủ thể' : 'Soi Từ khóa Bản chất & Loại trừ Bẫy giai đoạn',
      whyHere: idx === 0 ? 'Mọi sự kiện lịch sử đều gắn chặt với một mốc năm, bối cảnh và lực lượng lãnh đạo duy nhất.' : 'Đối chiếu đúng từ khóa bản chất (mở đầu / bước ngoặt / quyết định) và loại bỏ mệnh đề chứa từ cực đoan.',
    }
  }
  if (subjectGroup === 'dia_li') {
    return {
      stepText,
      ruleUsed: idx === 0 ? 'Chốt Công thức Địa lí & Đồng nhất Đơn vị' : 'Thay số & Kiểm tra Làm tròn (Không dùng Atlat)',
      whyHere: idx === 0 ? 'Đồng nhất đơn vị (tấn→tạ ×10, ‰→% :10, tỉ tấn.km→triệu tấn.km ×1000) trước khi bấm máy tránh mất điểm oan.' : 'Tính chính xác và đối chiếu ý nghĩa địa lí thực tế (xuất siêu/nhập siêu, miền Bắc/miền Nam).',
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
  const haystack = `${problem.title} ${problem.prompt} ${problem.solutionSteps.join(' ')} ${problem.quickTrick}`
  return buildThayHipCoachCore({
    grade: problem.grade,
    topicId: problem.topicId,
    subject: problem.subject,
    topicLabel: problem.topicTitle,
    hint: problem.hint,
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
  const haystack = `${question.topicTag} ${question.promptMd} ${question.solutionMd}`
  return buildThayHipCoachCore({
    subject: undefined,
    topicLabel: question.topicTag,
    prompt: question.promptMd,
    steps,
    haystack,
  })
}

function buildPrimaryMathCoach(
  grade: number,
  topicId: string,
  topicLabel: string | undefined,
  s: string,
  hint?: string,
): {
  painPoint: string
  methodLabel: string
  coreRule: string
  foundationCard: { formula: string; why: string }
} {
  if (topicId === 'g1-addsub' || topicId === 'g2-addsub') {
    return {
      painPoint: 'Học sinh Tiểu học hay đặt lệch cột hàng đơn vị – hàng chục hoặc quên cộng/trừ số nhớ.',
      methodLabel: grade === 1 ? 'Cộng – Trừ nhẩm theo hàng Chục & Đơn vị' : 'Đặt tính thẳng cột & Cộng – Trừ có nhớ',
      coreRule: 'Đặt thẳng cột Đơn vị dưới Đơn vị, Chục dưới Chục, Trăm dưới Trăm rồi tính lần lượt từ phải sang trái.',
      foundationCard: {
        formula: 'Tính từ **phải sang trái**: Hàng đơn vị $\\to$ Hàng chục $\\to$ Hàng trăm (quá $10$ thì **nhớ $1$** sang hàng bên trái).',
        why: 'Cứ đủ $10$ đơn vị gộp lại thành $1$ chục, đủ $10$ chục gộp thành $1$ trăm — nên phần vượt quá $10$ được chuyển sang cột bên trái!',
      },
    }
  }
  if (topicId === 'g1-word') {
    return {
      painPoint: 'Đọc đề có lời văn nhưng không biết chọn phép Cộng (+) hay phép Trừ (−).',
      methodLabel: 'Toán Có Lời Văn · Gạch Chân Từ Khóa (+ / −)',
      coreRule: 'Tìm từ khóa trong đề: **"thêm, tặng thêm, cả hai, tất cả"** $\\to$ làm phép **Cộng (+)**; **"bay đi, cho đi, bớt đi, còn lại"** $\\to$ làm phép **Trừ (−)**.',
      foundationCard: {
        formula: 'Thêm vào / Tất cả: $\\text{Số đầu} + \\text{Số thêm}$ · Bớt đi / Còn lại: $\\text{Số đầu} - \\text{Số bớt}$.',
        why: 'Khi được thêm thì số lượng nhiều lên nên dùng phép cộng; khi bay đi hoặc cho bớt thì số lượng ít đi nên dùng phép trừ.',
      },
    }
  }
  if (topicId === 'g2-muldiv') {
    return {
      painPoint: 'Nhầm giữa phép Nhân (tìm tổng nhiều phần bằng nhau) và phép Chia (chia đều vào các nhóm).',
      methodLabel: 'Bảng Nhân – Bảng Chia & Chia Đều',
      coreRule: 'Biết **1 khay/1 hộp** hỏi **nhiều khay** $\\to$ làm phép **Nhân ($\\times$)**; đem **chia đều** tổng số quả vào mỗi đĩa $\\to$ làm phép **Chia ($:$)**.',
      foundationCard: {
        formula: 'Tổng nhiều nhóm $= (\\text{Số trong 1 nhóm}) \\times (\\text{Số nhóm})$ · Số nhóm $= (\\text{Tổng số}) : (\\text{Số trong 1 nhóm})$.',
        why: 'Phép nhân là cộng lặp lại nhiều nhóm bằng nhau; phép chia là thao tác ngược lại để tách tổng thành các phần đều nhau.',
      },
    }
  }
  if (topicId === 'g3-calc') {
    return {
      painPoint: 'Hay tính từ trái sang phải theo thói quen mà quên ưu tiên ngoặc tròn và nhân – chia trước.',
      methodLabel: 'Thứ Tự Thực Hiện Phép Tính',
      coreRule: 'Quy tắc 3 bước: **(1) Trong ngoặc `(...)` trước** $\\to$ **(2) Nhân, chia trước** $\\to$ **(3) Cộng, trừ sau**.',
      foundationCard: {
        formula: 'Có ngoặc: tính `(...)` trước · Không ngoặc: **Nhân ($\\times$), Chia ($:$) trước $\\to$ Cộng ($+$), Trừ ($-$) sau**.',
        why: 'Phép nhân là gộp nhiều nhóm bằng nhau nên phải tính gọn cụm nhân/chia thành một số trước rồi mới cộng trừ với số lẻ bên ngoài.',
      },
    }
  }
  if (topicId === 'g3-unit') {
    return {
      painPoint: 'Lấy thẳng các số trong đề nhân/chia lộn xộn mà không tìm giá trị của **1 đơn vị (1 hộp / 1 túi)** trước.',
      methodLabel: 'Bài Toán Rút Về Đơn Vị (2 Bước)',
      coreRule: '**Bước 1 (Rút về đơn vị):** Làm phép chia tìm số đồ vật trong **1 hộp**. **Bước 2:** Nhân số đồ vật của 1 hộp với số hộp đề hỏi.',
      foundationCard: {
        formula: 'Bước 1: $\\text{1 hộp} = \\text{Tổng ban đầu} : \\text{Số hộp đầu}$ · Bước 2: $\\text{Kết quả} = (\\text{1 hộp}) \\times (\\text{Số hộp hỏi})$.',
        why: 'Vì các hộp đựng đều như nhau, chỉ cần biết 1 hộp đựng bao nhiêu là nhân lên tìm được bất kỳ số hộp nào!',
      },
    }
  }
  if (topicId === 'g4-sumdiff') {
    if (s.includes('trung bình cộng')) {
      return {
        painPoint: 'Cộng các số xong quên chia cho số lượng các số hạng, hoặc chia sai số lượng.',
        methodLabel: 'Tìm Số Trung Bình Cộng',
        coreRule: 'Đếm xem có bao nhiêu số hạng, tính tổng tất cả các số đó rồi chia cho số các số hạng.',
        foundationCard: {
          formula: '$\\text{Trung bình cộng} = (\\text{Tổng các số}) : (\\text{Số các số hạng})$.',
          why: 'Trung bình cộng là cách san đều tổng chung thành các phần bằng nhau cho mỗi số hạng.',
        },
      }
    }
    return {
      painPoint: 'Hay nhầm dấu cộng/trừ giữa công thức tìm Số lớn và Số bé.',
      methodLabel: 'Tìm Hai Số Khi Biết Tổng Và Hiệu',
      coreRule: '**Số lớn** $= (\\text{Tổng} + \\text{Hiệu}) : 2$ · **Số bé** $= (\\text{Tổng} - \\text{Hiệu}) : 2$.',
      foundationCard: {
        formula: '$\\text{Số lớn} = (\\text{Tổng} + \\text{Hiệu}) : 2 \\quad ; \\quad \\text{Số bé} = (\\text{Tổng} - \\text{Hiệu}) : 2$.',
        why: 'Trên sơ đồ đoạn thẳng, nếu bù thêm phần Hiệu cho Số bé thì hai số dài bằng nhau và bằng $2$ lần Số lớn — chia $2$ ra ngay Số lớn!',
      },
    }
  }
  if (topicId === 'g4-frac') {
    return {
      painPoint: 'Nhầm giữa nhân với tử số và chia cho mẫu số khi tìm phân số của một số.',
      methodLabel: 'Tìm Phân Số Của Một Số',
      coreRule: 'Muốn tìm $\\dfrac{a}{b}$ của số $N$, ta lấy $N$ chia cho mẫu số $b$ (tìm 1 phần) rồi nhân với tử số $a$.',
      foundationCard: {
        formula: '$\\dfrac{a}{b} \\text{ của } N = N \\times \\dfrac{a}{b} = (N : b) \\times a$.',
        why: 'Mẫu số $b$ cho biết tổng $N$ được chia đều làm $b$ phần bằng nhau, còn tử số $a$ là số phần ta lấy ra!',
      },
    }
  }
  if (topicId === 'g5-decimal') {
    if (s.includes('%')) {
      return {
        painPoint: 'Nhầm giữa bài toán xuôi (tìm $a\\%$ của một số: nhân $a$ chia $100$) và bài toán ngược (biết $a\\%$ tìm tổng $100\\%$: chia $a$ nhân $100$).',
        methodLabel: 'Ba Dạng Toán Tỉ Số Phần Trăm Lớp 5',
        coreRule: '**Dạng xuôi** (biết tổng $N$, tìm $a\\%$ của $N$): lấy $N \\times a : 100$. **Dạng ngược** (biết $a\\%$ bằng $M$, tìm cả $100\\%$): lấy $M : a \\times 100$.',
        foundationCard: {
          formula: 'Tìm $a\\%$ của $N$: $N : 100 \\times a$ · Tìm tổng $100\\%$ khi biết $a\\%$ bằng $M$: $M : a \\times 100$.',
          why: 'Tỉ số phần trăm nghĩa là chia tổng thể thành $100$ phần bằng nhau: tìm $1\\%$ (1 phần) trước rồi nhân số phần cần tìm!',
        },
      }
    }
    return {
      painPoint: 'Đặt lệch dấu phẩy khi cộng trừ hoặc đếm sai chữ số phần thập phân khi nhân chia.',
      methodLabel: 'Phép Tính Số Thập Phân Lớp 5',
      coreRule: 'Cộng/trừ phải đặt các dấu phẩy thẳng cột; nhân hai số thập phân thì đếm tổng chữ số sau dấu phẩy ở cả hai thừa số để tách ở tích.',
      foundationCard: {
        formula: 'Cộng – Trừ: đặt **dấu phẩy thẳng cột** · Nhân với $10; 100; 1000$: dịch dấu phẩy sang phải $1; 2; 3$ chữ số.',
        why: 'Dấu phẩy ngăn cách phần nguyên và phần mười, phần trăm — đặt thẳng dấu phẩy giúp các hàng cùng giá trị nằm đúng cột với nhau.',
      },
    }
  }
  if (topicId === 'g5-motion') {
    return {
      painPoint: 'Quên đổi thời gian về cùng đơn vị giờ (VD: 30 phút = 0,5 giờ) hoặc nhầm cộng vận tốc (ngược chiều) với trừ vận tốc (cùng chiều đuổi kịp).',
      methodLabel: 'Toán Chuyển Động Đều Lớp 5 ($s, v, t$)',
      coreRule: 'Một xe: $s = v \\times t,\\; v = s : t,\\; t = s : v$. Hai xe **ngược chiều** gặp nhau: $t = S : (v_1 + v_2)$; hai xe **cùng chiều** đuổi nhau: $t = S : (v_1 - v_2)$.',
      foundationCard: {
        formula: '$s = v \\times t \\;\\Rightarrow\\; t = s : v$ · Ngược chiều: $t = S : (v_1 + v_2)$ · Cùng chiều: $t = S : (v_1 - v_2)$.',
        why: 'Khi hai xe đi ngược chiều lại gần nhau, cứ sau $1$ giờ khoảng cách giữa hai xe rút ngắn đúng bằng tổng quãng đường cả hai xe đi được ($v_1 + v_2$).',
      },
    }
  }
  if (topicId === 'g5-solid') {
    return {
      painPoint: 'Nhầm diện tích xung quanh (4 mặt bên) với diện tích toàn phần (cộng thêm 2 mặt đáy), hoặc ghi nhầm đơn vị $\\text{cm}^2$ với $\\text{cm}^3$.',
      methodLabel: 'Hình Hộp Chữ Nhật & Hình Lập Phương Lớp 5',
      coreRule: 'Hình hộp chữ nhật $(a, b, c)$: $S_{xq} = (a + b) \\times 2 \\times c$, $S_{tp} = S_{xq} + 2 \\times a \\times b$, Thể tích $V = a \\times b \\times c$. Hình lập phương cạnh $a$: $S_{xq} = a\\times a\\times 4$, $S_{tp} = a\\times a\\times 6$, $V = a\\times a\\times a$.',
      foundationCard: {
        formula: 'Hình hộp chữ nhật: $V = a \\times b \\times c$ · $S_{xq} = (a + b) \\times 2 \\times c$ · $S_{tp} = S_{xq} + 2 \\times a \\times b$.',
        why: 'Xếp các khối lập phương $1\\,\\text{cm}^3$ vào hộp: mỗi lớp đáy xếp được $a \\times b$ khối, chồng lên $c$ lớp cao nên tổng thể tích là $a \\times b \\times c$!',
      },
    }
  }
  // Primary Geometry (g1-geom, g2-geom, g3-geom, g4-geom, g5-plane)
  return {
    painPoint: 'Hay nhầm giữa công thức Chu vi (cộng các cạnh bao quanh) với Diện tích (bề mặt bên trong), hoặc quên chia 2 ở hình tam giác, hình thang, hình thoi.',
    methodLabel: topicLabel || `Hình Học Trực Quan Lớp ${grade}`,
    coreRule: 'Chu vi là tổng độ dài đường viền bao quanh; Diện tích HCN $= a\\times b$, Hình vuông $= a\\times a$, Bình hành $= a\\times h$, Thoi $= (d_1\\times d_2):2$, Tam giác $= (a\\times h):2$, Hình thang $= (a+b)\\times h : 2$, Hình tròn $= r\\times r\\times 3{,}14$.',
    foundationCard: {
      formula:
        grade <= 2
          ? 'Chu vi hình phẳng $=$ Tổng độ dài tất cả các cạnh bao quanh hình.'
          : grade === 3
            ? 'HCN: $P = (a + b) \\times 2,\\; S = a \\times b$ · Hình vuông: $P = a \\times 4,\\; S = a \\times a$ · Hình tròn: $d = 2 \\times R$.'
            : grade === 4
              ? 'Hình bình hành: $S = a \\times h$ · Hình thoi: $S = (d_1 \\times d_2) : 2$.'
              : 'Hình thang: $S = \\dfrac{(a + b) \\times h}{2}$ · Tam giác: $S = \\dfrac{a \\times h}{2}$ · Hình tròn: $C = 2\\times r\\times 3{,}14,\\; S = r\\times r\\times 3{,}14$.',
      why:
        hint ||
        'Ghép hai hình tam giác (hoặc hai hình thang) bằng nhau sẽ tạo thành đúng một hình bình hành có diện tích Đáy × Cao, nên diện tích 1 hình phải chia cho 2!',
    },
  }
}

function buildThayHipCoachCore(input: {
  grade?: number
  topicId?: string
  subject?: MasterSubject | string
  topicLabel?: string
  hint?: string
  prompt: string
  steps: string[]
  haystack: string
}): ThayHipCoachGuide {
  const grade = input.grade ?? 12
  const topicId = input.topicId ?? ''
  const subjectGroup = detectSubjectGroup(input.subject, input.haystack, topicId)
  const s = input.haystack.toLowerCase()
  const solText = input.steps.join(' ').toLowerCase()
  const { summaryItems, unitTrap } = extractSummaryAndUnitTrap(input.prompt, subjectGroup)
  const chemCards = subjectGroup === 'hoa_hoc' ? findMatchingChemCards(input.haystack) : []

  // STRICT PRIMARY SCHOOL GUARD (Grades 1–5): Never show high-school Calculus, Set Theory, Vectors, or Secondary Rubrics!
  if (grade <= 5 && (subjectGroup === 'toan_dai' || subjectGroup === 'toan_hinh')) {
    const prim = buildPrimaryMathCoach(grade, topicId, input.topicLabel, s, input.hint)
    const stepNotes = input.steps.map((st, idx) =>
      annotateStep(st, idx, input.steps.length, subjectGroup),
    )
    return {
      subjectGroup,
      summaryItems,
      unitTrap,
      painPoint: prim.painPoint,
      methodLabel: prim.methodLabel,
      coreRule: prim.coreRule,
      foundationCard: prim.foundationCard,
      chemCards: [],
      stepNotes,
    }
  }

  if (grade <= 5 && subjectGroup === 'van') {
    const stepNotes = input.steps.map((st, idx) =>
      annotateStep(st, idx, input.steps.length, subjectGroup),
    )
    let pLabel = `Tiếng Việt Lớp ${grade} · Chính tả & Từ vựng`
    let pPain = 'Hay viết lẫn lộn âm đầu (s/x, tr/ch, l/n, d/gi/r) hoặc dấu hỏi – dấu ngã.'
    let pRule = 'Đọc kỹ câu văn, áp dụng quy tắc chính tả (`gh/ngh/k` đứng trước `i, e, ê`) và nghĩa của từ trong ngữ cảnh.'
    let pCard = {
      formula: 'Quy tắc vàng Tiểu học: **`k, gh, ngh`** chỉ đứng trước **`i, e, ê`**; **`c, g, ng`** đứng trước các nguyên âm còn lại.',
      why: 'Nhớ đúng quy tắc ghép vần và phân biệt nghĩa từ giúp các con không bao giờ viết sai chính tả khi làm bài!',
    }
    if (s.includes('danh từ') || s.includes('động từ') || s.includes('tính từ')) {
      pLabel = `Phân biệt Danh từ – Động từ – Tính từ Lớp ${grade}`
      pPain = 'Hay nhầm giữa Động từ (chỉ hoạt động) và Tính từ (chỉ đặc điểm/màu sắc).'
      pRule = 'Thử ghép từ kiểm tra trước từ cần xét: **"những / các"** → Danh từ; **"đang / hãy"** → Động từ; **"rất / quá"** → Tính từ.'
      pCard = {
        formula: '`những / các + ...` → **Danh từ** · `đang / hãy + ...` → **Động từ** · `rất / quá + ...` → **Tính từ**.',
        why: 'Chỉ cần thử ghép một từ khóa ngắn vào đằng trước, nghe xuôi tai là chốt chắc 100% từ loại!',
      }
    } else if (s.includes('đồng nghĩa') || s.includes('trái nghĩa')) {
      pLabel = `Từ Đồng nghĩa & Từ Trái nghĩa Lớp ${grade}`
      pPain = 'Đọc lướt đề nên chọn nhầm từ đồng nghĩa khi đề hỏi từ trái nghĩa (và ngược lại).'
      pRule = 'Gạch chân yêu cầu đề: **Đồng nghĩa** = nghĩa giống/gần giống nhau; **Trái nghĩa** = nghĩa đối lập ngược hẳn nhau.'
      pCard = {
        formula: '**Đồng nghĩa**: nghĩa giống nhau (siêng năng = chăm chỉ) · **Trái nghĩa**: nghĩa ngược nhau (siêng năng >< lười biếng).',
        why: 'Đặt từ vào đúng cụm từ của câu để hiểu rõ sắc thái nghĩa rồi đối chiếu với 4 lựa chọn.',
      }
    } else if (s.includes('trạng ngữ') || s.includes('chủ ngữ') || s.includes('vị ngữ')) {
      pLabel = `Xác định Chủ ngữ – Vị ngữ – Trạng ngữ Lớp ${grade}`
      pPain = 'Hay nhận nhầm Trạng ngữ đứng đầu câu thành Chủ ngữ.'
      pRule = 'Tách phần đứng trước dấu phẩy (chỉ thời gian/nơi chốn) là **Trạng ngữ**; phần sau đó hỏi *"Ai / Cái gì?"* ra **Chủ ngữ**, *"Làm gì / Thế nào?"* ra **Vị ngữ**.'
      pCard = {
        formula: '`[Trạng ngữ], [Chủ ngữ: Ai/Cái gì?] + [Vị ngữ: Làm gì/Thế nào?].`',
        why: 'Trạng ngữ chỉ bổ sung hoàn cảnh thời gian/nơi chốn và luôn tách bằng dấu phẩy; Chủ – Vị mới là nòng cốt chính của câu!',
      }
    } else if (s.includes('nhân hóa') || s.includes('so sánh') || s.includes('tục ngữ') || s.includes('thành ngữ') || s.includes('đa nghĩa')) {
      pLabel = `Biện pháp So sánh – Nhân hóa & Tục ngữ Lớp ${grade}`
      pPain = 'Hay nhầm lẫn giữa So sánh (có từ "như, tựa như") và Nhân hóa (gọi/tả vật như người).'
      pRule = '**So sánh** luôn đối chiếu 2 sự vật qua từ `như / tựa như`; **Nhân hóa** gọi con vật/đồ vật bằng `Ông, Bác, Chị, Chú` hoặc gán hành động của con người.'
      pCard = {
        formula: '**So sánh**: `A như B` · **Nhân hóa**: gọi/tả cây cối, con vật có suy nghĩ, hành động như **con người**.',
        why: 'Nhìn nhanh có từ "như" nối 2 sự vật → So sánh; thấy vật biết "mỉm cười, hát, dặn dò" → Nhân hóa ngay!',
      }
    }
    return {
      subjectGroup,
      summaryItems,
      unitTrap,
      painPoint: pPain,
      methodLabel: pLabel,
      coreRule: pRule,
      foundationCard: pCard,
      chemCards: [],
      stepNotes,
    }
  }

  if (grade <= 5 && subjectGroup === 'anh') {
    const stepNotes = input.steps.map((st, idx) =>
      annotateStep(st, idx, input.steps.length, subjectGroup),
    )
    let eLabel = `Tiếng Anh Lớp ${grade} · Ngữ pháp & Từ vựng Tiểu học`
    let ePain = 'Hay chọn theo cảm tính mà quên nhìn từ khóa dấu hiệu (giờ/thứ/tháng, chủ ngữ số ít/số nhiều).'
    let eRule = 'Khoanh từ đứng ngay trước/sau chỗ trống (giờ, thứ, tháng, `now`, `yesterday`, `than`, `the`) để chọn đáp án chuẩn.'
    let eCard = {
      formula: '`He / She / It` → **is / has / V-s(es)** · `I` → **am / have** · `You / We / They` → **are / have / V**.',
      why: 'Trong Tiếng Anh Tiểu học, động từ luôn phải hòa hợp đúng với chủ ngữ số ít hay số nhiều!',
    }
    if (s.includes('preposition of time') || (s.includes('in') && s.includes('on') && s.includes('at') && s.includes('giới từ'))) {
      eLabel = `Giới từ Thời gian IN – ON – AT Lớp ${grade}`
      ePain = 'Hay nhầm giữa `in` (tháng/mùa/năm) và `on` (thứ/ngày cụ thể như November 20th).'
      eRule = 'Quy tắc tam giác ngược: **`AT`** + giờ (`6:45 a.m., noon, night`) · **`ON`** + thứ/ngày (`Monday, June 1st`) · **`IN`** + tháng/mùa/năm (`September, summer, 2018`).'
      eCard = {
        formula: '**AT** + giờ cụ thể (`at 7:00`) · **ON** + thứ / ngày (`on Monday, on June 1st`) · **IN** + tháng / mùa / năm (`in May, in summer`).',
        why: 'Nhớ mẹo: cứ thấy **Ngày hoặc Thứ** là chốt **`ON`**; thấy **Giờ** chốt **`AT`**; còn **Tháng/Mùa/Năm** chốt **`IN`**!',
      }
    } else if (s.includes('odd one out') || s.includes('belongs to the topic')) {
      eLabel = `Từ vựng theo Chủ đề Tiếng Anh Lớp ${grade}`
      ePain = 'Đọc vội không dịch đủ 4 từ nên chọn nhầm từ cùng nhóm.'
      eRule = 'Dịch nghĩa cả 4 từ để gom 3 từ cùng 1 chủ đề (Trái cây, Động vật, Màu sắc, Đồ dùng học tập...) và khoanh từ còn lại.'
      eCard = {
        formula: 'Dịch nhanh 4 từ → Gom **3 từ cùng nhóm chủ đề** → Chốt 1 từ khác loại (Odd one out).',
        why: 'Học từ vựng theo nhóm chủ đề giúp các con nhớ sâu và phản xạ nhanh gấp đôi khi làm bài!',
      }
    } else if (s.includes('than') || s.includes('the ___') || s.includes('so sánh')) {
      eLabel = `So sánh Hơn (-er than) & So sánh Nhất (the -est) Lớp ${grade}`
      ePain = 'Quên gấp đôi phụ âm (`big → bigger`, `hot → hotter`) hoặc viết sai `gooder` thay vì `better / best`.'
      eRule = 'Thấy **`than`** → So sánh hơn (`adj-er + than`); thấy **`the`** đứng trước → So sánh nhất (`the + adj-est`); riêng `good → better → best`.'
      eCard = {
        formula: 'Có **`than`** → `adj-er` (`taller, bigger, better`) · Có **`the`** → `adj-est` (`the tallest, the best`).',
        why: 'So sánh giữa 2 vật dùng `-er + than`; so sánh nhất trong cả nhóm/thành phố dùng `the + -est`!',
      }
    } else if (s.includes('yesterday') || s.includes('look!') || s.includes('every day') || s.includes('tomorrow') || s.includes('now')) {
      eLabel = `Chia Thì Động Từ Tiểu Học (Hiện tại – Quá khứ – Tương lai)`
      ePain = 'Quên chia `V-ing` khi thấy `Look! / now`, hoặc quên đổi động từ bất quy tắc ở quá khứ (`go → went`).'
      eRule = '`every day` → Hiện tại đơn (`V/V-s`); `Look! / now` → Hiện tại tiếp diễn (`am/is/are + V-ing`); `yesterday / last` → Quá khứ đơn (`V-ed/V2`); `tomorrow` → `will + V`.'
      eCard = {
        formula: '`every day` → `V/V-s` · `Look!/now` → `is/are + V-ing` · `yesterday` → `V-ed / V2` · `tomorrow` → `will + V`.',
        why: 'Mỗi mốc thời gian trong câu luôn đi kèm đúng một công thức chia động từ cố định!',
      }
    } else if (s.includes('what') || s.includes('where') || s.includes('when') || s.includes('how many') || s.includes('how often') || s.includes('whose')) {
      eLabel = `Từ Để Hỏi (Wh-questions) & Giao tiếp Lớp ${grade}`
      ePain = 'Nhầm `How many` (đếm được) với `How much` (giá tiền/không đếm được), hoặc `Where` (ở đâu) với `When` (khi nào).'
      eRule = 'Đọc **câu trả lời phía sau dấu gạch ngang** để chốt ngược từ để hỏi: nơi chốn → `Where`, ngày giờ → `When`, tần suất → `How often`, giá tiền → `How much`.'
      eCard = {
        formula: '`What` (cái gì) · `Where` (ở đâu) · `When` (khi nào) · `Who` (ai) · `How many` (bao nhiêu + N số nhiều) · `How often` (bao lâu 1 lần).',
        why: 'Câu trả lời luôn tiết lộ chính xác thông tin bị hỏi (địa điểm, thời gian, con người hay số lượng)!',
      }
    }
    return {
      subjectGroup,
      summaryItems,
      unitTrap,
      painPoint: ePain,
      methodLabel: eLabel,
      coreRule: eRule,
      foundationCard: eCard,
      chemCards: [],
      stepNotes,
    }
  }

  // PINPOINT TOPIC-ID ROUTING FOR GRADES 6–11 MATH (Eliminates 100% cross-grade regex collisions!)
  if (grade >= 6 && grade <= 11 && (subjectGroup === 'toan_dai' || subjectGroup === 'toan_hinh')) {
    const byTopic: Record<
      string,
      { painPoint: string; methodLabel: string; coreRule: string; foundationCard: { formula: string; why: string } }
    > = {
      'g6-num': {
        painPoint: 'Nhầm thứ tự lũy thừa với phép nhân, hoặc nhầm giữa ƯCLN (chia đều nhiều nhóm nhất) và BCNN (ít nhất cùng gặp lại).',
        methodLabel: 'Lũy thừa, Thứ tự phép tính & ƯCLN – BCNN',
        coreRule: 'Biểu thức: tính **Lũy thừa $\\to$ Nhân chia $\\to$ Cộng trừ**. Bài toán chia đều thành **nhiều phần nhất** $\\to \\text{ƯCLN}$; tìm số nhỏ nhất cùng chia hết / gặp lại $\\to \\text{BCNN}$.',
        foundationCard: {
          formula: '$a^m \\cdot a^n = a^{m+n},\\; a^m : a^n = a^{m-n}$ · Chia đều nhiều phần nhất $= \\text{ƯCLN}(a, b)$ · Lặp lại đồng thời sớm nhất $= \\text{BCNN}(a, b)$.',
          why: 'Muốn chia hết cả $a$ và $b$ vào $x$ phần đều nhau thì $x$ phải là ước chung của $a$ và $b$; nhiều phần nhất chính là Ước chung lớn nhất!',
        },
      },
      'g6-int': {
        painPoint: 'Cực dễ sai dấu khi bỏ ngoặc đằng trước có dấu trừ `-(a - b)` hoặc nhầm dấu khi nhân hai số nguyên âm.',
        methodLabel: 'Quy Tắc Dấu Ngoặc & Phép Tính Số Nguyên',
        coreRule: 'Trước ngoặc là dấu **`-`** thì đổi dấu tất cả số hạng trong ngoặc (`-(-a) = +a`). Nhân/chia **cùng dấu ra Dương (+)**, **trái dấu ra Âm (−)**.',
        foundationCard: {
          formula: '$a - (-b) = a + b$ · $-(a - b + c) = -a + b - c$ · $(- ) \\times (- ) = (+ )$, $(- ) \\times (+ ) = (- )$.',
          why: 'Trừ đi một khoản nợ $(-b)$ tương đương với được cộng thêm tài sản $(+b)$, nên hai dấu trừ đứng liền nhau luôn biến thành dấu cộng!',
        },
      },
      'g6-frac': {
        painPoint: 'Nhầm giữa tìm giá trị phân số/phần trăm của một số (nhân) với tìm một số biết giá trị phân số của nó (chia).',
        methodLabel: 'Phân Số & Bài Toán Tỉ Số Phần Trăm Thực Tế',
        coreRule: 'Giảm giá $x\\%$ thì giá phải trả bằng $\\text{Giá gốc} \\times (100\\% - x\\%)$; tăng $x\\%$ thì nhân $(100\\% + x\\%)$.',
        foundationCard: {
          formula: 'Tìm $\\dfrac{m}{n}$ của $A$: $A \\cdot \\dfrac{m}{n}$ · Sau khi giảm $x\\%$: $\\text{Giá mới} = \\text{Giá gốc} \\cdot (1 - x\\%)$.',
          why: 'Bớt đi $x\\%$ từ $100\\%$ ban đầu thì phần thực trả còn lại đúng $(100 - x)\\%$ giá niêm yết.',
        },
      },
      'g6-geom': {
        painPoint: 'Quên đổi kích thước gạch ($\\text{cm}$) và kích thước sân ($\\text{m}$) về cùng đơn vị trước khi chia diện tích.',
        methodLabel: 'Chu Vi & Diện Tích Tứ Giác Đặc Biệt Lớp 6',
        coreRule: 'Đổi mọi kích thước về cùng đơn vị đo trước khi tính: Hình thang $S = \\dfrac{(a+b)h}{2}$, Hình thoi $S = \\dfrac{d_1 d_2}{2}$, Hình bình hành $S = a\\cdot h$, Số viên gạch $= S_{\\text{sân}} : S_{\\text{1 viên}}$.',
        foundationCard: {
          formula: '$S_{\\text{thang}} = \\dfrac{(a+b)h}{2}$ · $S_{\\text{thoi}} = \\dfrac{d_1 d_2}{2}$ · $S_{\\text{bình hành}} = a\\cdot h$ · $\\text{Số gạch} = \\dfrac{S_{\\text{sân}}}{S_{\\text{1 viên}}}$.',
          why: 'Tổng diện tích các viên gạch lát kín đúng bằng diện tích mặt sân (khi đã quy đổi về cùng một đơn vị diện tích như $\\text{m}^2$ hoặc $\\text{cm}^2$).',
        },
      },
      'g7-rat': {
        painPoint: 'Khi áp dụng dãy tỉ số bằng nhau hay cộng tử nhưng lại trừ mẫu (phải tương ứng dấu giữa tử và mẫu!).',
        methodLabel: 'Tỉ Lệ Thức & Tính Chất Dãy Tỉ Số Bằng Nhau',
        coreRule: 'Đặt hệ số tỉ lệ $k = \\dfrac{x}{a} = \\dfrac{y}{b} = \\dfrac{x + y}{a + b}$ (hoặc $\\dfrac{x - y}{a - b}$), tính $k$ trước rồi suy ra $x = a\\cdot k,\\; y = b\\cdot k$.',
        foundationCard: {
          formula: '$\\dfrac{x}{a} = \\dfrac{y}{b} = \\dfrac{z}{c} = \\dfrac{x + y + z}{a + b + c} = k \\implies x = ak,\\; y = bk,\\; z = ck$.',
          why: 'Vì $x = ak$ và $y = bk$ nên $x + y = k(a + b)$, chia hai vế cho $(a + b)$ ta luôn thu lại đúng hệ số tỉ lệ $k$ ban đầu!',
        },
      },
      'g7-poly': {
        painPoint: 'Quên đổi dấu khi chuyển vế tìm nghiệm đa thức hoặc cộng nhầm hai đơn thức không cùng bậc.',
        methodLabel: 'Đa Thức Một Biến & Tìm Nghiệm Đa Thức',
        coreRule: 'Thu gọn các hạng tử cùng bậc $x^k$ trước; muốn tìm nghiệm của đa thức $P(x)$, ta đặt $P(x) = 0$ rồi giải tìm $x$.',
        foundationCard: {
          formula: '$x_0$ là nghiệm của $P(x) \\iff P(x_0) = 0$ · Với $P(x) = ax + b \\;(a \\ne 0) \\implies x = -\\dfrac{b}{a}$.',
          why: 'Theo định nghĩa, nghiệm của đa thức chính là giá trị của biến $x$ làm cho giá trị đa thức bằng $0$.',
        },
      },
      'g7-plane': {
        painPoint: 'Nhầm góc ở đỉnh với góc ở đáy trong tam giác cân, hoặc quên tính chất hai góc so le trong / đồng vị khi có đường song song.',
        methodLabel: 'Tổng Ba Góc Tam Giác & Tam Giác Cân Lớp 7',
        coreRule: 'Trong mọi tam giác: $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$. Tam giác $ABC$ cân tại $A$ có $\\widehat{B} = \\widehat{C} = \\dfrac{180^\\circ - \\widehat{A}}{2}$.',
        foundationCard: {
          formula: '$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$ · Tam giác cân tại $A$: $\\widehat{B} = \\widehat{C} = \\dfrac{180^\\circ - \\widehat{A}}{2}$, $\\widehat{A} = 180^\\circ - 2\\widehat{B}$.',
          why: 'Hai góc ở đáy tam giác cân bằng nhau nên phần góc còn lại $180^\\circ - \\widehat{A}$ được chia đôi đều cho $\\widehat{B}$ và $\\widehat{C}$.',
        },
      },
      'g7-solid': {
        painPoint: 'Nhầm công thức diện tích xung quanh ($C_{\\text{đáy}} \\cdot h$) với thể tích ($S_{\\text{đáy}} \\cdot h$) của hình lăng trụ đứng.',
        methodLabel: 'Hình Hộp & Lăng Trụ Đứng Tam Giác – Tứ Giác Lớp 7',
        coreRule: 'Mọi hình lăng trụ đứng (kể cả hình hộp chữ nhật) đều có $S_{xq} = C_{\\text{đáy}} \\cdot h$ và Thể tích $V = S_{\\text{đáy}} \\cdot h$.',
        foundationCard: {
          formula: '$S_{xq} = C_{\\text{đáy}} \\cdot h \\quad ; \\quad V_{\\text{lăng trụ đứng}} = S_{\\text{đáy}} \\cdot h$.',
          why: 'Khi trải phẳng các mặt bên của lăng trụ đứng sẽ được một hình chữ nhật có chiều dài bằng chu vi đáy $C_{\\text{đáy}}$ và chiều rộng bằng chiều cao $h$.',
        },
      },
      'g8-ident': {
        painPoint: 'Thiếu hệ số $2$ ở số hạng giữa $2ab$ trong $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ hoặc quên điều kiện mẫu thức khác $0$.',
        methodLabel: '7 Hằng Đẳng Thức Đáng Nhớ & Phân Thức Đại Số',
        coreRule: 'Đưa biểu thức về dạng hằng đẳng thức $(a \\pm b)^2$ hoặc $(a - b)(a + b)$ để rút gọn/tính nhẩm số tròn chục trước khi thay số.',
        foundationCard: {
          formula: '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\quad ; \\quad a^2 - b^2 = (a - b)(a + b) \\quad ; \\quad a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$.',
          why: 'Khai triển $(a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2$: hai tích chéo trái dấu tự triệt tiêu giúp biến hiệu hai bình phương thành tích hai số tròn chục!',
        },
      },
      'g8-linear': {
        painPoint: 'Chuyển vế quên đổi dấu hoặc nhầm giữa hoành độ $x$ và tung độ $y$ của điểm thuộc đường thẳng $y = ax + b$.',
        methodLabel: 'Phương Trình Bậc Nhất & Đồ Thị Hàm Số $y = ax + b$',
        coreRule: 'Điểm $M(x_0; y_0)$ thuộc đường thẳng $y = ax + b \\iff y_0 = ax_0 + b$. Hai đường thẳng song song khi $a = a\'$ và $b \\ne b\'$.',
        foundationCard: {
          formula: '$M(x_0; y_0) \\in (d): y = ax + b \\iff y_0 = ax_0 + b \\implies x_0 = \\dfrac{y_0 - b}{a}\\;(a \\ne 0)$.',
          why: 'Mỗi điểm nằm trên đường thẳng đều có tung độ $y$ và hoành độ $x$ ràng buộc đúng bởi công thức của hàm số bậc nhất đó.',
        },
      },
      'g8-thales': {
        painPoint: 'Bẫy mất điểm số 1 Toán 8: tính cạnh song song $DE$ nhưng lại lập nhầm tỉ số $\\dfrac{DE}{BC} = \\dfrac{AD}{DB}$ thay vì $\\dfrac{AD}{AB}$!',
        methodLabel: 'Định Lí Thalès & Tam Giác Đồng Dạng Lớp 8',
        coreRule: 'Khi $DE \\parallel BC$: nếu chỉ xét đoạn trên 2 cạnh bên thì dùng $\\dfrac{AD}{DB} = \\dfrac{AE}{EC}$; hễ đụng tới **cạnh đáy song song $DE, BC$** thì BẮT BUỘC dùng cạnh lớn $\\dfrac{DE}{BC} = \\dfrac{AD}{AB} = \\dfrac{AE}{AC}$!',
        foundationCard: {
          formula: '$DE \\parallel BC \\implies \\dfrac{AD}{DB} = \\dfrac{AE}{EC}$ và Hệ quả: $\\dfrac{DE}{BC} = \\dfrac{AD}{AB} = \\dfrac{AE}{AC}$ (với $AB = AD + DB$).',
          why: 'Vì $\\triangle ADE \\sim \\triangle ABC$ (g.g), nên cạnh đáy $DE$ của tam giác nhỏ phải chia cho cạnh đáy $BC$ của tam giác lớn tương ứng tỉ lệ cạnh $\\dfrac{AD}{AB}$!',
        },
      },
      'g8-pyth-pyr': {
        painPoint: 'Quên nhân hệ số $\\dfrac{1}{3}$ khi tính thể tích hình chóp đều, hoặc nhầm chiều cao $SO$ của hình chóp với trung đoạn $SI$ ở mặt bên.',
        methodLabel: 'Định Lí Pytago & Hình Chóp Đều Lớp 8',
        coreRule: 'Tam giác vuông cạnh huyền $c$: $c^2 = a^2 + b^2$. Hình chóp đều: $S_{xq} = p \\cdot d$ (nửa chu vi đáy nhân trung đoạn), Thể tích $V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h$.',
        foundationCard: {
          formula: 'Pytago: $a^2 + b^2 = c^2$ · Hình chóp đều: $S_{xq} = \\dfrac{1}{2} C_{\\text{đáy}} \\cdot d_{\\text{trung đoạn}},\\; V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h$.',
          why: 'Ba khối chóp đều có cùng đáy và chiều cao ghép lại vừa khít một khối lăng trụ đứng, nên thể tích khối chóp luôn có hệ số $\\dfrac{1}{3}$.',
        },
      },
      'g9-parabola': {
        painPoint: 'Quên đổi dấu khi lập phương trình hoành độ giao điểm $ax^2 = mx + n \\iff ax^2 - mx - n = 0$ hoặc quên điều kiện $\\Delta > 0$ để cắt tại 2 điểm phân biệt.',
        methodLabel: 'Parabol $(P): y = ax^2$ & Tương Giao Đường Thẳng $(d)$',
        coreRule: 'Hoành độ giao điểm của $(P)$ và $(d)$ là nghiệm của phương trình $ax^2 - mx - n = 0$: cắt tại 2 điểm phân biệt $\\iff \\Delta > 0$; tiếp xúc $\\iff \\Delta = 0$.',
        foundationCard: {
          formula: 'PT hoành độ giao điểm: $ax^2 = mx + n \\iff ax^2 - mx - n = 0$ ($\\Delta > 0$: cắt 2 điểm · $\\Delta = 0$: tiếp xúc).',
          why: 'Giao điểm vừa nằm trên Parabol $(P)$ vừa nằm trên đường thẳng $(d)$ nên tại hoành độ $x$ đó hai tung độ $y$ phải bằng nhau!',
        },
      },
      'g9-viete': {
        painPoint: 'Hay cố giải nghiệm căn lẻ thay vì dùng hệ thức Viète, hoặc quên kiểm tra điều kiện có 2 nghiệm ($\\Delta \\ge 0$ hoặc $ac < 0$).',
        methodLabel: 'Bài 2 TS10 · Hệ Thức Viète & Biến Đổi $S, P$',
        coreRule: 'Bước 1 kiểm tra $\\Delta \\ge 0$ (hoặc $a\\cdot c < 0$); Bước 2 viết $S = x_1 + x_2 = -\\dfrac{b}{a},\\; P = x_1 x_2 = \\dfrac{c}{a}$; Bước 3 biến đổi biểu thức về $S, P$ rồi thay số.',
        foundationCard: {
          formula: '$S = x_1 + x_2 = -\\dfrac{b}{a},\\; P = x_1 x_2 = \\dfrac{c}{a} \\quad ; \\quad x_1^2 + x_2^2 = S^2 - 2P \\quad ; \\quad (x_1 - x_2)^2 = S^2 - 4P$.',
          why: 'Tổng $S$ và tích $P$ đọc thẳng từ hệ số $a, b, c$ của phương trình bậc hai mà không cần tính nghiệm căn phức tạp!',
        },
      },
      'g9-expr-opt': {
        painPoint: 'Không biết biểu diễn ẩn giá bán/số lượng theo $x$ hoặc nhầm dấu khi tách hằng đẳng thức $-a(x - x_0)^2 + M$ để tìm GTLN (Lớp 9 chưa học đạo hàm!).',
        methodLabel: 'Bài 4 TS10 · Biểu Thức Thực Tế & Tối Ưu Bậc Hai Lớp 9',
        coreRule: 'Lập biểu thức bậc hai theo $x$: $f(x) = ax^2 + bx + c$ (với $a < 0$), tách bình phương về dạng $a\\left(x + \\dfrac{b}{2a}\\right)^2 + M \\le M$ để chốt cực đại tại $x = -\\dfrac{b}{2a}$!',
        foundationCard: {
          formula: 'Với $a < 0$: $f(x) = a(x - x_0)^2 + M \\le M$ (đạt GTLN $= M$ khi $x = x_0 = -\\dfrac{b}{2a}$).',
          why: 'Vì $(x - x_0)^2 \\ge 0$ nên khi nhân với $a < 0$ ta luôn có $a(x - x_0)^2 \\le 0 \\implies f(x) \\le M$ — đạt lớn nhất ngay tại $x = x_0$!',
        },
      },
      'g9-solid-trig': {
        painPoint: 'Nhầm đường kính $d$ với bán kính $R$, nhầm đường sinh $l$ với chiều cao $h$, hoặc quên hệ số $\\dfrac{1}{3}$ ở thể tích hình nón và $\\dfrac{4}{3}$ ở hình cầu.',
        methodLabel: 'Bài 5 TS10 · Hình Trụ – Nón – Cầu & Lượng Giác Thực Tế',
        coreRule: 'Trụ: $V = \\pi R^2 h,\\; S_{xq} = 2\\pi R h$ · Nón: $V = \\dfrac{1}{3}\\pi R^2 h,\\; S_{xq} = \\pi R l$ ($l^2 = h^2 + R^2$) · Cầu: $V = \\dfrac{4}{3}\\pi R^3,\\; S = 4\\pi R^2$.',
        foundationCard: {
          formula: 'Trụ: $V = \\pi R^2 h$ · Nón: $V = \\dfrac{1}{3}\\pi R^2 h$ · Cầu: $V = \\dfrac{4}{3}\\pi R^3$ · Góc nâng: $h = d\\cdot\\tan\\alpha$.',
          why: 'Khối trụ có 2 đáy song song nên $V = S_{\\text{đáy}}\\cdot h$; khối nón nhọn đỉnh bằng đúng $\\frac{1}{3}$ khối trụ cùng đáy và chiều cao!',
        },
      },
      'g9-system-ineq': {
        painPoint: 'Quên đặt điều kiện cho ẩn ($x, y > 0$ hoặc nguyên dương) khi lập hệ phương trình từ bài toán thực tế, hoặc quên đổi chiều BPT khi chia số âm.',
        methodLabel: 'Bài 6 TS10 · Lập Hệ Phương Trình & BPT Thực Tế Lớp 9',
        coreRule: 'Gọi 2 ẩn ngắn gọn ($x, y$) kèm đơn vị & điều kiện; chuyển đúng 2 câu dữ kiện trong đề thành 2 phương trình bậc nhất hai ẩn rồi giải bằng phương pháp cộng/thế.',
        foundationCard: {
          formula: '$\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}$ · BPT bậc nhất: chia cho số **âm** phải **đảo chiều dấu BPT**!',
          why: 'Mỗi dữ kiện thực tế (tổng số lượng, tổng số tiền, chênh lệch) tương ứng đúng 1 phương trình ràng buộc — đủ 2 phương trình là khóa duy nhất $(x; y)$!',
        },
      },
      'g9-hcm-real': {
        painPoint: 'Đọc bài toán thực tế nhiều dòng (giá điện bậc thang, cước taxi, lãi suất, hàm bậc nhất $y = ax + b$) dễ tính nhầm mốc vượt định mức.',
        methodLabel: 'Toán Thực Tế Tuyển Sinh 10 TP.HCM (Hàm Số, Giá Bậc Thang & Lãi Suất)',
        coreRule: 'Tách rõ từng bậc định mức (cước mở cửa + phần vượt km; bậc 1 + bậc 2...) hoặc thay 2 cặp $(x_1; y_1), (x_2; y_2)$ vào hàm bậc nhất $y = ax + b$ để tìm $a, b$.',
        foundationCard: {
          formula: 'Hàm bậc nhất: $y = ax + b$ · Giảm $p\\%$: nhân $(1 - p\\%)$ · Lãi kép $n$ kỳ: $T = P(1 + r)^n$.',
          why: 'Chia bài toán thực tế thành các khoản riêng biệt (phí cố định + phí biến đổi theo từng mức) giúp tính chính xác từng đồng không bao giờ sót bậc!',
        },
      },
      'g9-stat-prob': {
        painPoint: 'Đếm thiếu hoặc đếm trùng số phần tử của không gian mẫu $n(\\Omega)$ (như gieo 2 xúc xắc có $6\\times 6 = 36$ kết quả chứ không phải $12$!).',
        methodLabel: 'Thống Kê Tần Số Tương Đối & Xác Suất Cổ Điển Lớp 9',
        coreRule: 'Tần số tương đối $f_i = \\dfrac{m_i}{N}\\cdot 100\\%$. Xác suất đồng khả năng: $P(A) = \\dfrac{n(A)}{n(\\Omega)}$ (hoặc dùng biến cố đối $P(A) = 1 - P(\\overline{A})$ khi đếm trực tiếp quá dài).',
        foundationCard: {
          formula: '$f_i = \\dfrac{m_i}{N} \\cdot 100\\% \\quad ; \\quad P(A) = \\dfrac{n(A)}{n(\\Omega)} = 1 - P(\\overline{A})$.',
          why: 'Khi mọi kết quả trong $\\Omega$ đều có cơ hội xảy ra ngang nhau, tỉ lệ số kết quả thuận lợi chia cho tổng số kết quả có thể chính là xác suất của biến cố!',
        },
      },
      'g9-radicals': {
        painPoint: 'Phá căn $\\sqrt{A^2} = A$ mà quên dấu giá trị tuyệt đối $|A|$ (sai dấu khi $A < 0$), hoặc quên đặt ĐKXĐ dưới căn $\\ge 0$.',
        methodLabel: 'Biến Đổi Căn Thức Bậc Hai & Trục Căn Ở Mẫu',
        coreRule: 'Luôn nhớ $\\sqrt{A^2} = |A|$; trục căn ở mẫu bằng lượng liên hợp $(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b$.',
        foundationCard: {
          formula: '$\\sqrt{A^2} = |A| = \\begin{cases} A & (A \\ge 0) \\\\ -A & (A < 0) \\end{cases} \\quad ; \\quad \\dfrac{1}{\\sqrt{a} \\pm \\sqrt{b}} = \\dfrac{\\sqrt{a} \\mp \\sqrt{b}}{a - b}$.',
          why: 'Căn bậc hai số học $\\sqrt{\\cdot}$ luôn không âm, nên phải bọc dấu giá trị tuyệt đối $|A|$ để kết quả không bị âm khi $A < 0$!',
        },
      },
      'g9-ineq-func': {
        painPoint: 'Quên đảo chiều bất phương trình khi chia cho số âm, hoặc áp dụng BĐT Cauchy (AM-GM) mà quên kiểm tra dấu `"="` xảy ra tại đâu.',
        methodLabel: 'BĐT Cauchy (AM-GM), BPT Bậc Nhất & Hệ Thức Lượng Vuông',
        coreRule: 'BPT bậc nhất: chia số âm phải **đảo chiều**. BĐT Cauchy cho $a, b > 0$: $a + b \\ge 2\\sqrt{ab}$ (dấu `"="` khi $a = b$). Tam giác vuông: cạnh góc vuông $= \\text{huyền}\\cdot\\sin(\\text{đối}) = \\text{huyền}\\cdot\\cos(\\text{kề})$.',
        foundationCard: {
          formula: 'Cauchy ($a,b > 0$): $a + b \\ge 2\\sqrt{ab}$ (dấu $=$ khi $a = b$) · Tam giác vuông: $\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}},\\; \\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}},\\; \\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}}$.',
          why: 'Vì $(\\sqrt{a} - \\sqrt{b})^2 \\ge 0 \\iff a + b - 2\\sqrt{ab} \\ge 0$, nên tổng hai số dương luôn lớn hơn hoặc bằng $2\\sqrt{ab}$ mà không cần dùng đạo hàm cấp 3!',
        },
      },
      'g10-sets': {
        painPoint: s.includes('venn') || s.includes('cả hai') || s.includes('môn')
          ? 'Cộng thẳng hai tập hợp mà quên trừ phần giao bị đếm lặp 2 lần.'
          : 'Quên quy tắc xét dấu tam thức bậc hai "Trong trái – Ngoài cùng" hoặc đếm thiếu 1 đầu mút đoạn $[x_1; x_2]$.',
        methodLabel: s.includes('venn') || s.includes('cả hai') || s.includes('môn')
          ? 'Sơ Đồ Venn & Phép Toán Tập Hợp Lớp 10'
          : 'Xét Dấu Tam Thức Bậc Hai (Trong Trái – Ngoài Cùng)',
        coreRule: s.includes('venn') || s.includes('cả hai') || s.includes('môn')
          ? 'Số phần tử thuộc ít nhất 1 tập hợp là $|A \\cup B| = N - \\text{ngoài}$, suy ra phần giao $|A \\cap B| = |A| + |B| - |A \\cup B|$.'
          : 'Tìm 2 nghiệm $x_1 < x_2$ của $ax^2 + bx + c = 0$: trong khoảng $(x_1; x_2)$ trái dấu hệ số $a$, ngoài khoảng cùng dấu $a$. Số số nguyên trên $[m; n]$ là $n - m + 1$.',
        foundationCard: s.includes('venn') || s.includes('cả hai') || s.includes('môn')
          ? {
              formula: '$|A \\cup B| = |A| + |B| - |A \\cap B| \\implies |A \\cap B| = |A| + |B| - (N - \\text{ngoài})$.',
              why: 'Khi cộng $|A| + |B|$, phần chung $|A \\cap B|$ được đếm tới 2 lần nên phải trừ đi 1 lần.',
            }
          : {
              formula: '$a > 0,\\; x_1 < x_2$: $ax^2 + bx + c \\le 0 \\iff x \\in [x_1; x_2]$ · Số nguyên trên $[m; n]$ là $n - m + 1$.',
              why: 'Khi $a > 0$, Parabol mở bề lõm lên trên nên phần đồ thị nằm dưới trục hoành ($\\le 0$) chính là đoạn kẹp giữa hai nghiệm $[x_1; x_2]$.',
            },
      },
      'g10-quad': {
        painPoint: 'Quên dấu trừ trong công thức hoành độ đỉnh $x_I = -\\dfrac{b}{2a}$ hoặc nhầm GTLN ($a < 0$) với GTNN ($a > 0$).',
        methodLabel: 'Đỉnh Parabol & Tối Ưu Hàm Số Bậc Hai Lớp 10',
        coreRule: 'Hoành độ đỉnh Parabol $y = ax^2 + bx + c$ là $x_I = -\\dfrac{b}{2a}$, thay $x_I$ vào hàm số tìm tung độ đỉnh $y_I$.',
        foundationCard: {
          formula: 'Đỉnh Parabol $I\\left(-\\dfrac{b}{2a};\\; -\\dfrac{\\Delta}{4a}\\right)$ (nhanh nhất: tính $x_I = -\\dfrac{b}{2a}$ rồi thay vào $y(x_I)$).',
          why: 'Viết $ax^2 + bx + c = a\\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{\\Delta}{4a}$: bình phương luôn $\\ge 0$ nên đỉnh đối xứng rơi đúng tại $x = -\\dfrac{b}{2a}$!',
        },
      },
      'g10-trig': {
        painPoint: 'Viết thiếu dấu trừ trước $2bc\\cos A$ trong định lí Cosin hoặc quên $\\cos 120^\\circ = -\\dfrac{1}{2}$ (làm đổi dấu thành cộng!).',
        methodLabel: 'Định Lí Cosin, Định Lí Sin & Diện Tích Tam Giác Lớp 10',
        coreRule: 'Biết 2 cạnh và góc xen giữa dùng Định lí Cosin: $a^2 = b^2 + c^2 - 2bc\\cos A$; diện tích $S = \\dfrac{1}{2}bc\\sin A$ hoặc công thức Heron.',
        foundationCard: {
          formula: 'Cosin: $a^2 = b^2 + c^2 - 2bc\\cos A$ · Sin: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$ · $S = \\dfrac{1}{2}bc\\sin A$.',
          why: 'Định lí Cosin chính là định lí Pytago tổng quát cho mọi tam giác (khi $A = 90^\\circ$ thì $\\cos 90^\\circ = 0$, thu về đúng $a^2 = b^2 + c^2$!).',
        },
      },
      'g10-vec': {
        painPoint: 'Nhầm công thức mặt phẳng $Oxy$ (2 tọa độ) với không gian, hoặc quên chia cho $\\sqrt{a^2 + b^2}$ khi tính khoảng cách từ điểm đến đường thẳng.',
        methodLabel: 'Tích Vô Hướng Vectơ & Phương Trình Đường Thẳng Oxy Lớp 10',
        coreRule: 'Trong mặt phẳng $Oxy$: $\\vec{u}\\cdot\\vec{v} = x_1 x_2 + y_1 y_2$; khoảng cách từ $M(x_0; y_0)$ đến $\\Delta: ax + by + c = 0$ là $d(M, \\Delta) = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$.',
        foundationCard: {
          formula: '$\\vec{u}\\cdot\\vec{v} = x_1 x_2 + y_1 y_2$ · $d(M, \\Delta) = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$ · Đường tròn $(x-a)^2 + (y-b)^2 = R^2$.',
          why: 'Trong hệ trục vuông góc $Oxy$, các vectơ đơn vị $\\vec{i} \\perp \\vec{j}$ nên phần tích chéo triệt tiêu, chỉ còn tổng tích hoành độ cộng tích tung độ.',
        },
      },
      'g10-comb': {
        painPoint: 'Nhầm giữa Chỉnh hợp $A_n^k$ (có sắp xếp thứ tự / phân công chức vụ khác nhau) và Tổ hợp $C_n^k$ (chọn nhóm bình đẳng không thứ tự).',
        methodLabel: 'Quy Tắc Đếm, Hoán Vị – Chỉnh Hợp – Tổ Hợp Lớp 10',
        coreRule: 'Phân biệt rõ: **Có thứ tự / chức vụ** $\\to A_n^k = \\dfrac{n!}{(n-k)!}$; **Không thứ tự** (chọn tập con $k$ người) $\\to C_n^k = \\dfrac{n!}{k!(n-k)!}$.',
        foundationCard: {
          formula: '$P_n = n!$ · $A_n^k = \\dfrac{n!}{(n-k)!}$ (có thứ tự) · $C_n^k = \\dfrac{n!}{k!(n-k)!}$ (không thứ tự).',
          why: 'Mỗi tập con $k$ phần tử khi hoán đổi vị trí sinh ra $k!$ cách xếp thứ tự, nên số tổ hợp $C_n^k = A_n^k : k!$!',
        },
      },
      'g11-trig': {
        painPoint: 'Quên dấu âm của $\\cos\\alpha$ ở góc phần tư thứ II ($90^\\circ < \\alpha < 180^\\circ$) hoặc thiếu họ nghiệm $+ k2\\pi$ / $+ k\\pi$.',
        methodLabel: 'Đường Tròn Lượng Giác & Công Thức Lượng Giác Lớp 11',
        coreRule: 'Trên đường tròn lượng giác: trục tung là $\\sin$, trục hoành là $\\cos$ ("sin đứng – cos nằm"). Góc tù $(90^\\circ; 180^\\circ)$ có $\\sin > 0$ nhưng $\\cos < 0$!',
        foundationCard: {
          formula: '$\\sin^2\\alpha + \\cos^2\\alpha = 1$ · $\\sin(180^\\circ - \\alpha) = \\sin\\alpha,\\; \\cos(180^\\circ - \\alpha) = -\\cos\\alpha$ · $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$.',
          why: 'Điểm biểu diễn góc trên đường tròn đơn vị bán kính $R = 1$ có tọa độ $(x; y) = (\\cos\\alpha; \\sin\\alpha)$, nên theo Pytago luôn có $x^2 + y^2 = 1$!',
        },
      },
      'g11-lim-der': {
        painPoint: 'Thay số ra dạng vô định $\\dfrac{0}{0}$ mà không phân tích nhân tử $(x - x_0)$ để rút gọn, hoặc nhầm hệ số góc tiếp tuyến $f\'(x_0)$ với tung độ $f(x_0)$.',
        methodLabel: 'Giới Hạn Hàm Số $\\frac{0}{0}$ & Hệ Số Góc Tiếp Tuyến $f\'(x_0)$ Lớp 11',
        coreRule: 'Giới hạn $\\dfrac{0}{0}$: phân tích tử – mẫu chứa nhân tử $(x - x_0)$ (hoặc nhân liên hợp) để khử $(x - x_0)$. Hệ số góc tiếp tuyến tại $x_0$ là $k = f\'(x_0)$, phương trình tiếp tuyến $y = f\'(x_0)(x - x_0) + f(x_0)$.',
        foundationCard: {
          formula: '$\\lim_{x \\to x_0} \\dfrac{(x - x_0)\\cdot g(x)}{x - x_0} = g(x_0)$ · Hệ số góc tiếp tuyến: $k = f\'(x_0)$ · PTTT: $y = f\'(x_0)(x - x_0) + f(x_0)$.',
          why: 'Khi $x \\to x_0$ thì $x \\ne x_0$ nên được phép chia cả tử và mẫu cho $(x - x_0) \\ne 0$ để khử nhân tử gây $0/0$; còn đạo hàm $f\'(x_0)$ chính là giới hạn hệ số góc dây cung khi tiến về tiếp tuyến!',
        },
      },
      'g11-space': {
        painPoint: 'Không xác định đúng hình chiếu vuông góc khi tìm góc giữa đường thẳng và mặt phẳng, hoặc quên công thức nghịch đảo bình phương ở tứ diện vuông.',
        methodLabel: 'Hình Học Không Gian Lớp 11 (Thể Tích, Góc & Khoảng Cách)',
        coreRule: 'Khối chóp: $V = \\dfrac{1}{3} S_{\\text{đáy}}\\cdot h$. Góc $(SB, (ABC))$ khi $SA \\perp (ABC)$ là $\\widehat{SBA}$ với $\\tan\\widehat{SBA} = \\dfrac{SA}{AB}$. Tứ diện đôi một vuông góc tại $A$: $\\dfrac{1}{d^2(A,(SBC))} = \\dfrac{1}{SA^2} + \\dfrac{1}{AB^2} + \\dfrac{1}{AC^2}$.',
        foundationCard: {
          formula: '$V_{\\text{chóp}} = \\dfrac{1}{3}S_{\\text{đáy}}\\cdot h$ · $SA \\perp (ABC) \\implies \\tan(SB,(ABC)) = \\dfrac{SA}{AB}$ · Tứ diện vuông: $\\dfrac{1}{d^2} = \\dfrac{1}{a^2} + \\dfrac{1}{b^2} + \\dfrac{1}{c^2}$.',
          why: 'Vì $SA \\perp (ABC)$ nên $A$ là hình chiếu của $S$ xuống mặt đáy $\\implies AB$ là hình chiếu của $SB$, tạo ra tam giác vuông $SAB$ tại $A$!',
        },
      },
    }

    if (byTopic[topicId]) {
      const hit = byTopic[topicId]
      const stepNotes = input.steps.map((st, idx) =>
        annotateStep(st, idx, input.steps.length, subjectGroup),
      )
      return {
        subjectGroup,
        summaryItems,
        unitTrap,
        painPoint: hit.painPoint,
        methodLabel: hit.methodLabel,
        coreRule: hit.coreRule,
        foundationCard: hit.foundationCard,
        chemCards: [],
        stepNotes,
      }
    }

    // Extra Grade 9 safeguards: Grade 9 compound interest uses P(1+r)^n (NO logarithms!), Grade 9 optimization uses Completing the Square / AM-GM (NO derivatives!)
    if (grade === 9 && (s.includes('lãi kép') || s.includes('lãi suất'))) {
      const stepNotes = input.steps.map((st, idx) =>
        annotateStep(st, idx, input.steps.length, subjectGroup),
      )
      return {
        subjectGroup,
        summaryItems,
        unitTrap,
        painPoint: 'Cộng nhầm lãi đơn $P(1 + n\\cdot r)$ thay vì lãi nhập gốc sau mỗi kỳ $P(1 + r)^n$.',
        methodLabel: 'Toán Thực Tế Lãi Kép Lớp 9 ($T = P(1 + r)^n$)',
        coreRule: 'Sau mỗi kỳ hạn, tiền lãi gộp vào vốn gốc nên tổng tiền sau $n$ kỳ là $T = P(1 + r)^n$ (nếu hỏi vốn gốc $P$ thì lấy $P = \\dfrac{T}{(1+r)^n}$).',
        foundationCard: {
          formula: '$T = P \\cdot (1 + r)^n \\quad \\big(P:\\text{ vốn gốc},\\; r:\\text{ lãi suất mỗi kỳ},\\; n:\\text{ số kỳ}\\big)$.',
          why: 'Hết kỳ 1 có $P(1+r)$; sang kỳ 2 toàn bộ số đó làm gốc mới nên nhân tiếp $(1+r)$ thành $P(1+r)^2$, cứ thế sau $n$ kỳ là $P(1+r)^n$!',
        },
        chemCards: [],
        stepNotes,
      }
    }
  }

  let painPoint = ''
  let methodLabel = ''
  let coreRule = ''
  let foundationCard: ThayHipCoachGuide['foundationCard']
  let crossOrSubExample: ThayHipCoachGuide['crossOrSubExample']

  if (subjectGroup === 'toan_hinh') {
    if (s.includes('quy hoạch tuyến tính') || s.includes('miền đa giác nghiệm')) {
      painPoint = 'Hay chọn nhầm tọa độ giao điểm biên hoặc quên thử đủ tất cả các đỉnh của miền đa giác nghiệm vào hàm mục tiêu $F(x; y)$.'
      methodLabel = 'Quy Hoạch Tuyến Tính · Cực Trị Tại Đỉnh Đa Giác Nghiệm'
      coreRule = 'Xác định tọa độ tất cả các đỉnh của miền đa giác nghiệm, thay lần lượt vào hàm mục tiêu $F(x; y) = ax + by$ rồi lấy giá trị lớn nhất / nhỏ nhất.'
      foundationCard = {
        formula: 'Hàm mục tiêu $F(x; y) = ax + by$ luôn đạt $\\max / \\min$ tại một trong các **đỉnh của miền đa giác nghiệm**.',
        why: 'Định lí cơ bản Quy hoạch tuyến tính: đường thẳng mức $ax + by = F$ dịch chuyển song song chỉ chạm giá trị cực biên lần cuối cùng tại các đỉnh lồi của đa giác!',
      }
    } else if (s.includes('uốn hình vuông') || (s.includes('cắt dây') && s.includes('hình tròn'))) {
      painPoint = 'Đặt nhầm chu vi và diện tích giữa hai phần dây (hình vuông cạnh $x/4$, hình tròn bán kính $(L-x)/(2\\pi)$).'
      methodLabel = 'Tối ưu Hình Học Bằng Đạo Hàm (Cắt Dây Uốn Hình)'
      coreRule = 'Đặt độ dài đoạn dây uốn hình vuông là $x$ (cạnh $x/4$) và đoạn uốn hình tròn là $L - x$ (bán kính $\\dfrac{L-x}{2\\pi}$), lập tổng diện tích $S(x)$ rồi giải $S\'(x) = 0$.'
      foundationCard = {
        formula: '$S(x) = \\left(\\dfrac{x}{4}\\right)^2 + \\pi\\left(\\dfrac{L - x}{2\\pi}\\right)^2 \\implies S\'(x) = 0 \\iff x = \\dfrac{4L}{4 + \\pi}$.',
        why: 'Khi đạo hàm tổng diện tích bằng $0$, cạnh hình vuông đúng bằng đường kính hình tròn — đó là vị trí tổng diện tích nhỏ nhất!',
      }
    } else if (s.includes('flycam') || (s.includes('bay thẳng đều') && s.includes('oxyz'))) {
      painPoint = 'Quên tính vectơ vận tốc $\\vec{v} = \\dfrac{\\overrightarrow{AB}}{t_1}$ trên mỗi đơn vị thời gian trước khi nhân cho thời gian mới $t_2$.'
      methodLabel = 'Chuyển Động Thẳng Đều Trong Oxyz ($\\vec{v} = \\overrightarrow{AB}/t_1$)'
      coreRule = 'Tính tọa độ vectơ vận tốc (độ dời sau 1 phút) $\\vec{v} = \\dfrac{\\overrightarrow{AB}}{t_1}$, sau đó tọa độ vị trí mới là $C = A + t_{\\text{tổng}}\\cdot\\vec{v}$ (hoặc $B + t_2\\cdot\\vec{v}$).'
      foundationCard = {
        formula: '$\\vec{v} = \\dfrac{B - A}{t_1} \\implies M(t) = A + t\\cdot\\vec{v} = B + (t - t_1)\\cdot\\vec{v}$.',
        why: 'Chuyển động thẳng đều có vận tốc không đổi theo cả 3 trục $Ox, Oy, Oz$, nên mỗi phút tọa độ tăng đều đúng bằng 1 lần $\\vec{v}$!',
      }
    } else if (s.includes('phản xạ') || s.includes('gương') || s.includes('ma + mb')) {
      const is3D = grade >= 12 || s.includes('oxyz') || s.includes('mặt phẳng')
      painPoint = is3D
        ? 'Không biết điểm $M$ nằm ở đâu trên mặt phẳng để tổng đường đi $MA + MB$ ngắn nhất.'
        : 'Không biết chọn vị trí điểm $M$ trên đường thẳng (bờ sông / trục $Ox$) để tổng khoảng cách $MA + MB$ nhỏ nhất.'
      methodLabel = is3D
        ? 'Bài toán Phản xạ Gương Oxyz ($\\min(MA + MB)$)'
        : 'Lấy Đối Xứng Trục & Bất Đẳng Thức Tam Giác ($MA + MB \\ge A\'B$)'
      coreRule = is3D
        ? 'Kiểm tra $A, B$ cùng phía hay khác phía mặt phẳng $(P)$. Nếu cùng phía, lấy điểm $A\'$ đối xứng với $A$ qua $(P)$ rồi tính đoạn thẳng $A\'B$.'
        : 'Lấy điểm $A\'$ đối xứng với $A$ qua đường thẳng bờ sông $d$, khi đó $MA = MA\' \\implies MA + MB = MA\' + MB \\ge A\'B$ (tính bằng Pytago!).'
      foundationCard = {
        formula: is3D
          ? 'Lấy $A\'$ đối xứng $A$ qua $(P)$ $\\implies MA = MA\' \\implies MA + MB = MA\' + MB \\ge A\'B$.'
          : 'Lấy $A\'$ đối xứng $A$ qua đường thẳng $d$ $\\implies MA + MB = MA\' + MB \\ge A\'B = \\sqrt{L^2 + (h_1 + h_2)^2}$.',
        why: 'Đường gấp khúc $A\'MB$ luôn dài hơn hoặc bằng đường thẳng nối thẳng $A\'B$ (bất đẳng thức tam giác), nên ngắn nhất đúng bằng độ dài $A\'B$!',
      }
    } else if (s.includes('mặt cầu') && (s.includes('giao tuyến') || s.includes('radar') || s.includes('cắt mặt phẳng') || s.includes('đường tròn'))) {
      painPoint = 'Hay nhầm giữa bán kính mặt cầu $R$, khoảng cách tâm đến mặt phẳng $d$ và bán kính đường tròn giao tuyến $r$.'
      methodLabel = 'Giao tuyến Mặt cầu & Mặt phẳng Oxyz'
      coreRule = 'Tính khoảng cách $d = d(I, (P))$ từ tâm $I$ đến mặt phẳng $(P)$, sau đó áp dụng Pytago $r = \\sqrt{R^2 - d^2}$.'
      foundationCard = {
        formula: '$d(I,(P)) = \\dfrac{|Ax_I + By_I + Cz_I + D|}{\\sqrt{A^2 + B^2 + C^2}}$ và $R^2 = d^2 + r^2 \\implies r = \\sqrt{R^2 - d^2}$.',
        why: 'Đoạn vuông góc $IH = d$ từ tâm $I$ xuống mặt phẳng cắt cùng bán kính đường tròn giao tuyến $r$ tạo thành tam giác vuông có cạnh huyền chính là bán kính mặt cầu $R$.',
      }
    } else if (
      !s.includes('oxyz') &&
      !s.includes('mặt cầu') &&
      !s.includes('mặt phẳng') &&
      (s.includes('trực tâm') || s.includes('tứ giác nội tiếp') || s.includes('tiếp tuyến') || s.includes('cát tuyến') || s.includes('đường tròn'))
    ) {
      painPoint = 'Học sinh đọc đề Hình tròn xong bị "ngợp hình", không biết bắt đầu từ góc nào hoặc không biết kẻ thêm đường phụ nào.'
      methodLabel = 'Hình học Đường tròn & Tứ giác nội tiếp'
      coreRule = 'Thấy 2 góc $90^\\circ$ cùng nhìn 1 đoạn thẳng → chốt ngay **Tứ giác nội tiếp**; thấy tích 2 đoạn thẳng → lập tỉ số tìm **2 tam giác đồng dạng**; thấy trực tâm $H$ + trung điểm $M$ → kẻ đường kính $AK$.'
      foundationCard = {
        formula: 'Tứ giác nội tiếp: tổng 2 góc đối $= 180^\\circ$ hoặc 2 đỉnh kề cùng nhìn 1 cạnh dưới góc $90^\\circ$; $\\triangle MAB \\sim \\triangle MCD \\Rightarrow MA\\cdot MB = MC\\cdot MD$.',
        why: 'Khi 4 điểm cùng thuộc 1 đường tròn, các góc nội tiếp cùng chắn 1 cung tự động bằng nhau — đó là cầu nối mở ra tam giác đồng dạng và đẳng thức tích.',
      }
    } else if (s.includes('khoảng cách') && (s.includes('mặt phẳng') || s.includes('oxyz'))) {
      painPoint = 'Quên lấy trị tuyệt đối ở tử số hoặc quên chia cho độ dài vectơ pháp tuyến $\\sqrt{A^2+B^2+C^2}$.'
      methodLabel = 'Khoảng cách từ Điểm đến Mặt phẳng Oxyz'
      coreRule = 'Thay trực tiếp tọa độ điểm $M(x_0; y_0; z_0)$ vào vế trái phương trình $(P)$, lấy trị tuyệt đối rồi chia cho $\\sqrt{A^2 + B^2 + C^2}$.'
      foundationCard = {
        formula: '$d\\big(M,(P)\\big) = \\dfrac{|A x_0 + B y_0 + C z_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$.',
        why: 'Tử số đo độ lệch của điểm $M$ khỏi mặt phẳng $(P)$, chia cho độ dài vectơ pháp tuyến $|\\vec{n}|$ để chuẩn hóa về đúng độ dài đoạn vuông góc.',
      }
    } else if (s.includes('hình bình hành') && (s.includes('oxyz') || topicId.includes('oxyz'))) {
      painPoint = 'Hay trừ nhầm thứ tự đỉnh (lấy $A + B - C$ thay vì $A + C - B$).'
      methodLabel = 'Tọa độ đỉnh Hình bình hành Oxyz'
      coreRule = 'Viết đúng thứ tự vòng đỉnh $A\\to B\\to C\\to D$: hai đỉnh đối nhau là $(A, C)$ và $(B, D)$ nên $A + C = B + D \\implies D = A + C - B$.'
      foundationCard = {
        formula: '$ABCD$ là hình bình hành $\\iff \\overrightarrow{AB} = \\overrightarrow{DC} \\iff D = A + C - B$.',
        why: 'Trong hình bình hành, hai đường chéo $AC$ và $BD$ cắt nhau tại trung điểm mỗi đường nên tổng tọa độ 2 đỉnh đối nhau luôn bằng nhau ($A + C = B + D$).',
      }
    } else if (s.includes('trọng tâm') && (s.includes('oxyz') || topicId.includes('oxyz'))) {
      painPoint = 'Quên nhân 3 tọa độ trọng tâm $G$ khi rút ngược đỉnh $C$.'
      methodLabel = 'Công thức Trọng tâm Tam giác Oxyz'
      coreRule = 'Áp dụng công thức trọng tâm $G = \\dfrac{A + B + C}{3}$, nhân chéo 3 lên rồi rút $C = 3G - A - B$.'
      foundationCard = {
        formula: '$G = \\dfrac{A + B + C}{3} \\implies C = 3G - A - B$.',
        why: 'Trọng tâm là trung bình cộng tọa độ của 3 đỉnh tam giác, nên tổng 3 đỉnh luôn bằng 3 lần tọa độ trọng tâm.',
      }
    } else if (s.includes('tâm tỉ cự') || s.includes('\\overrightarrow{ma}')) {
      painPoint = 'Không biết gom biểu thức chứa 2 điểm $A, B$ thành 1 điểm cố định $I$ để tìm GTNN.'
      methodLabel = 'Phương pháp Tâm tỉ cự Oxyz'
      coreRule = 'Tìm điểm $I$ sao cho $a\\overrightarrow{IA} + b\\overrightarrow{IB} = \\vec{0} \\implies I = \\dfrac{aA + bB}{a + b}$, rồi chèn điểm $I$ vào biểu thức.'
      foundationCard = {
        formula: 'Chọn $I = \\dfrac{aA + bB}{a+b}$ $\\implies a\\overrightarrow{MA} + b\\overrightarrow{MB} = (a+b)\\overrightarrow{MI}$ và $aMA^2 + bMB^2 = (a+b)MI^2 + \\dfrac{ab}{a+b}AB^2$.',
        why: 'Điểm $I$ triệt tiêu phần vectơ chéo, đưa bài toán 2 điểm về đúng khoảng cách $MI$ từ $I$ đến đường/mặt — nhỏ nhất chính là độ dài đường vuông góc!',
      }
    } else if (s.includes('vuông góc') && (s.includes('vectơ') || s.includes('\\vec{a}') || s.includes('\\perp'))) {
      painPoint = 'Nhầm công thức tích vô hướng với tích có hướng hoặc sai dấu khi nhân tọa độ âm.'
      methodLabel = 'Hai Vectơ Vuông Góc (Tích vô hướng = 0)'
      coreRule = 'Cho $\\vec{a} = (x_1; y_1; z_1)$ và $\\vec{b} = (x_2; y_2; z_2)$: nhân từng cặp tọa độ tương ứng rồi cộng lại cho bằng $0$.'
      foundationCard = {
        formula: '$\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0 \\iff x_1 x_2 + y_1 y_2 + z_1 z_2 = 0$.',
        why: 'Vì $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos(\\vec{a},\\vec{b})$ và khi vuông góc thì $\\cos 90^\\circ = 0$, nên tích vô hướng bắt buộc bằng $0$.',
      }
    } else if (s.includes('đoạn chắn') || (s.includes('tứ diện') && s.includes('oabc'))) {
      painPoint = 'Không nhận ra phương trình mặt phẳng cắt 3 trục tọa độ $Ox, Oy, Oz$ tạo ra 3 cạnh vuông góc đôi một.'
      methodLabel = 'Mặt phẳng Đoạn chắn & Thể tích Tứ diện vuông OABC'
      coreRule = 'Đọc ngay 3 giao điểm $A(a;0;0), B(0;b;0), C(0;0;c)$ từ phương trình $\\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1$, rồi dùng $V = \\dfrac{1}{6}|abc|$.'
      foundationCard = {
        formula: '$(P): \\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1 \\implies OA = |a|,\\; OB = |b|,\\; OC = |c| \\implies V_{OABC} = \\dfrac{1}{6}|a\\cdot b\\cdot c|$.',
        why: 'Ba trục $Ox, Oy, Oz$ đôi một vuông góc nên đáy $\\triangle OAB$ có diện tích $\\frac{1}{2}|ab|$ và chiều cao là $|c|$, suy ra $V = \\frac{1}{3}\\cdot\\frac{1}{2}|ab|\\cdot|c| = \\frac{1}{6}|abc|$.',
      }
    } else if (s.includes('trụ nội tiếp nón') || (s.includes('hình nón') && s.includes('khối trụ'))) {
      painPoint = 'Không biết cách liên hệ bán kính trụ $r$ và chiều cao trụ $h$ theo kích thước nón $R, H$.'
      methodLabel = 'Tối ưu Khối trụ nội tiếp Hình nón (Định lí Thalès)'
      coreRule = 'Dùng tam giác đồng dạng (Thalès) trên mặt cắt dọc nón: $\\dfrac{h}{H} = \\dfrac{R - r}{R}$, thế vào $V_{\\text{trụ}} = \\pi r^2 h$ rồi đạo hàm tìm cực đại.'
      foundationCard = {
        formula: 'Thalès: $h = H\\left(1 - \\dfrac{r}{R}\\right) \\implies V_{\\text{trụ}} = \\pi H\\left(r^2 - \\dfrac{r^3}{R}\\right)$ đạt cực đại tại $r = \\dfrac{2R}{3} \\implies V_{\\text{trụ max}} = \\dfrac{4}{9}V_{\\text{nón}}$.',
        why: 'Cho $V\'(r) = 0 \\iff 2r - \\frac{3r^2}{R} = 0 \\iff r = \\frac{2R}{3}$, lúc đó $h = \\frac{H}{3}$ và tỉ lệ thể tích luôn cố định bằng $\\frac{4}{9}$ khối nón (bỏ đi $\\frac{5}{9}$).',
      }
    } else if (s.includes('hình trụ') || s.includes('hình nón') || s.includes('hình cầu') || s.includes('thể tích') || s.includes('hình chóp') || s.includes('lăng trụ')) {
      painPoint = 'Hay nhầm đường kính $d$ với bán kính $R$, nhầm đường sinh $l$ với chiều cao $h$, hoặc quên hệ số $\\dfrac{1}{3}$ ở hình nón/hình chóp.'
      methodLabel = 'Công thức Hình khối Không gian'
      coreRule = 'Liệt kê đủ 3 thông số $(R, h, l)$ trước: khối **có đỉnh nhọn** (chóp, nón) luôn nhân $\\dfrac{1}{3}$, khối **đáy đều** (trụ, lăng trụ) không có $\\dfrac{1}{3}$. Thiếu 1 cạnh thì dùng Pytago $l^2 = h^2 + R^2$.'
      foundationCard = {
        formula: '$V_{\\text{chóp/nón}} = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h \\quad ; \\quad V_{\\text{trụ/lăng trụ}} = S_{\\text{đáy}} \\cdot h \\quad ; \\quad l^2 = h^2 + R^2$.',
        why: 'Mọi khối hình nhọn lên đỉnh đều có thể tích đúng bằng $\\frac{1}{3}$ khối lăng trụ/trụ có cùng đáy và chiều cao.',
      }
    } else if (s.includes('oxyz') || s.includes('mặt phẳng') || s.includes('mặt cầu') || s.includes('vectơ')) {
      painPoint = 'Khó tưởng tượng vị trí điểm – đường – mặt trong không gian 3D và hay sai dấu khi đọc tâm mặt cầu / vectơ pháp tuyến.'
      if (s.includes('hình chiếu') || s.includes('giao điểm') || solText.includes('thế') || solText.includes('t =')) {
        methodLabel = 'Tọa độ hóa Oxyz · Thế tham số $H(t)$'
        coreRule = 'Viết tọa độ điểm $H(t)$ theo phương trình tham số đường thẳng rồi **thế vào phương trình mặt phẳng** $(P)$ để giải đúng 1 ẩn $t$.'
        foundationCard = {
          formula: '$H(x_0+at;\\, y_0+bt;\\, z_0+ct) \\in (P): Ax+By+Cz+D=0 \\implies \\text{Giải 1 ẩn } t$.',
          why: 'Điểm $H$ vừa nằm trên đường thẳng (theo tham số $t$) vừa nằm trên mặt phẳng $(P)$, nên tọa độ nó phải thỏa phương trình $(P)$.',
        }
      } else {
        methodLabel = 'Hình học Không gian Oxyz (Tọa độ & Vectơ)'
        coreRule = 'Đọc chuẩn tọa độ điểm và vectơ trong không gian 3D ($\\overrightarrow{AB} = B - A$, quy tắc hình hộp $\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$).'
        foundationCard = {
          formula: '$\\overrightarrow{AB} = (x_B - x_A;\\, y_B - y_A;\\, z_B - z_A)$ · $AB = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}$ · Quy tắc hình hộp: $C\' = B + D + A\' - 2A$.',
          why: 'Gắn hệ trục $Oxyz$ biến toàn bộ bài toán hình học không gian thành cộng trừ tọa độ 3 thành phần $(x; y; z)$ siêu rõ ràng!',
        }
      }
    } else {
      painPoint = 'Đọc lướt đề Hình không vẽ hình minh họa, không tóm tắt giả thiết nên không thấy mối liên hệ giữa cạnh và góc.'
      methodLabel = input.topicLabel || 'Hình học · Hệ thức lượng & Đồng dạng'
      coreRule = 'Tách bài Hình thành 3 bước: **(1)** Vẽ & ký hiệu góc vuông/cạnh bằng nhau → **(2)** Khoanh tam giác vuông/đồng dạng chứa ẩn → **(3)** Áp dụng đúng hệ thức lượng, Pytago hoặc tỉ số đồng dạng.'
    }
  } else if (subjectGroup === 'vat_li') {
    painPoint = 'Hay nhầm phép nhân/chia khi rút ẩn từ công thức Vật lí và quên đổi đơn vị chuẩn SI (m, kg, s, K).'
    if (s.includes('phóng xạ') || s.includes('bán rã') || s.includes('hạt nhân')) {
      methodLabel = 'Định Luật Phóng Xạ & Chu Kì Bán Rã ($m = m_0 \\cdot 2^{-t/T}$)'
      coreRule = 'Tính số chu kì bán rã $k = \\dfrac{t}{T}$, sau đó khối lượng/số hạt **còn lại** là $m = \\dfrac{m_0}{2^k}$ (còn lượng **đã phân rã** là $\\Delta m = m_0 - m$).'
      foundationCard = {
        formula: '$m = m_0 \\cdot 2^{-t/T} = \\dfrac{m_0}{2^k} \\quad \\Big(k = \\dfrac{t}{T}\\Big) \\quad ; \\quad \\Delta m_{\\text{phân rã}} = m_0\\left(1 - 2^{-t/T}\\right)$.',
        why: 'Định nghĩa chu kì bán rã $T$: cứ sau đúng thời gian $T$, một nửa số hạt nhân phóng xạ bị phân rã nên lượng còn lại chia đôi ($:2$)!',
      }
    } else if (s.includes('lực từ') || s.includes('từ thông') || s.includes('suất điện động cảm ứng') || s.includes('máy biến áp') || s.includes('faraday')) {
      methodLabel = 'Từ Trường, Cảm Ứng Điện Từ & Máy Biến Áp'
      coreRule = 'Lực từ $F = B I l \\sin\\alpha$; Từ thông $\\Phi = N B S \\cos\\alpha$; Suất điện động cảm ứng $|e_c| = \\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$; Máy biến áp $\\dfrac{U_1}{U_2} = \\dfrac{N_1}{N_2}$.'
      foundationCard = {
        formula: '$F = B I l \\sin\\alpha$ · $\\Phi = N B S \\cos\\alpha$ · $|e_c| = \\left|\\dfrac{\\Delta\\Phi}{\\Delta t}\\right|$ · $\\dfrac{U_1}{U_2} = \\dfrac{N_1}{N_2}$.',
        why: 'Nhớ đổi chiều dài $\\text{cm} \\to \\text{m}$ và diện tích $\\text{cm}^2 \\to \\text{m}^2$ ($10^{-4}$) trước khi thay số để ra chuẩn đơn vị SI!',
      }
    } else if (s.includes('điện trường') || s.includes('tụ điện') || s.includes('coulomb') || s.includes('điện tích')) {
      methodLabel = 'Tĩnh Điện, Điện Trường & Tụ Điện (Vật lí 11)'
      coreRule = 'Lực Coulomb $F = k\\dfrac{|q_1 q_2|}{r^2}$; Điện trường đều $E = \\dfrac{U}{d}$; Tụ điện $Q = C\\cdot U$ (nhớ đổi $\\text{cm} \\to \\text{m}$ và $\\mu\\text{C} = 10^{-6}\\text{ C}$).'
      foundationCard = {
        formula: '$F = k\\dfrac{|q_1 q_2|}{r^2}$ · $E = \\dfrac{U}{d}$ · $Q = C\\cdot U$ ($k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$).',
        why: 'Lực tĩnh điện tỉ lệ nghịch bình phương khoảng cách $r^2$, còn điện tích tích trữ trên tụ tỉ lệ thuận trực tiếp với hiệu điện thế $U$!',
      }
    } else if (s.includes('điện trở') || s.includes('cường độ') || s.includes('công suất điện') || s.includes('định luật ôm') || s.includes('định luật ohm') || s.includes('joule') || s.includes('toàn mạch') || s.includes('nguồn điện')) {
      methodLabel = 'Định Luật Ohm, Công Suất & Nhiệt Lượng Điện'
      coreRule = 'Mạch đoạn: $I = \\dfrac{U}{R},\\; P = U I = \\dfrac{U^2}{R},\\; Q = I^2 R t$. Mạch kín có nguồn $(\\mathcal{E}, r)$: $I = \\dfrac{\\mathcal{E}}{R + r},\\; A_{\\text{ng}} = \\mathcal{E}It$.'
      foundationCard = {
        formula: '$I = \\dfrac{U}{R} \\;\\Big(\\text{toàn mạch: } I = \\dfrac{\\mathcal{E}}{R + r}\\Big) \\quad ; \\quad P = \\dfrac{U^2}{R} \\quad ; \\quad Q = I^2 R t$.',
        why: 'Chỉ cần nhớ định luật Ohm và $P = UI$, mọi công thức công suất và nhiệt lượng đều rút trực tiếp bằng phép thế!',
      }
    } else if (
      grade >= 12 &&
      (s.includes('khí lí tưởng') || s.includes('boyle') || s.includes('charles') || s.includes('piston') || s.includes('xilanh') || s.includes('carnot') || s.includes('nhiệt lượng') || s.includes('nóng chảy') || s.includes('nội năng'))
    ) {
      methodLabel = 'Vật Lí Nhiệt & Khí Lí Tưởng (Vật lí 12)'
      coreRule = 'Nhiệt lượng $Q = m c \\Delta t$, nóng chảy $Q = \\lambda m$, nội năng $\\Delta U = A + Q$. Khí lí tưởng $\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$ (BẮT BUỘC đổi $T(\\text{K}) = t(^\\circ\\text{C}) + 273$!).'
      foundationCard = {
        formula: '$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}\\;(T = t^\\circ\\text{C} + 273)$ · $Q = mc\\Delta t$ · $Q = \\lambda m$ · $\\Delta U = A + Q$.',
        why: 'Trong phương trình khí lí tưởng, giữ đại lượng nào không đổi thì gạch đại lượng đó đi ở cả 2 vế (Boyle: $p_1V_1 = p_2V_2$, Charles: $V_1/T_1 = V_2/T_2$)!',
      }
    } else if (s.includes('sóng') || s.includes('dao động') || s.includes('tần số') || s.includes('chu kì') || s.includes('young') || s.includes('khoảng vân') || s.includes('con lắc')) {
      methodLabel = grade <= 7 ? 'Tần Số Âm Thanh & Dao Động (KHTN 7)' : 'Dao Động Điều Hòa, Sóng Cơ & Giao Thoa Young'
      coreRule = grade <= 7
        ? 'Tần số là số dao động thực hiện trong $1$ giây: $f = \\dfrac{N}{t}$ (Hz). Tần số càng lớn âm nghe càng bổng (cao).'
        : 'Dao động: $v_{\\max} = \\omega A,\\; \\omega = \\sqrt{k/m}$. Sóng: $\\lambda = \\dfrac{v}{f}$, sóng dừng $l = k\\dfrac{\\lambda}{2}$. Giao thoa Young: $i = \\dfrac{\\lambda D}{a}$.'
      foundationCard = grade <= 7
        ? {
            formula: '$f = \\dfrac{N}{t}\\;(\\text{Hz})$ ($N$: số dao động toàn phần, $t$: thời gian tính bằng giây).',
            why: 'Định nghĩa tần số âm: đếm số dao động thực hiện được trong đúng 1 giây!',
          }
        : {
            formula: '$v_{\\max} = \\omega A$ · $\\lambda = \\dfrac{v}{f}$ · $i = \\dfrac{\\lambda D}{a}$ · Sóng dừng: $l = k\\dfrac{\\lambda}{2}$.',
            why: 'Bước sóng $\\lambda$ là quãng đường sóng truyền đi trong 1 chu kì $T$; với giao thoa Young giữ đúng bộ đơn vị $\\mu\\text{m} \\cdot \\text{m} / \\text{mm} \\to \\text{mm}$!',
          }
    } else if (s.includes('áp suất') || s.includes('archimedes') || s.includes('khối lượng riêng') || s.includes('đòn bẩy') || s.includes('moment')) {
      methodLabel = grade >= 10 ? 'Moment Lực & Quy Tắc Cân Bằng Vật Rắn (Vật lí 10)' : 'Khối Lượng Riêng, Áp Suất, Archimedes & Đòn Bẩy'
      coreRule = grade >= 10
        ? 'Moment lực đối với trục quay: $M = F\\cdot d$ (đổi cánh tay đòn $d$ từ $\\text{cm} \\to \\text{m}$ để ra đơn vị $\\text{N}\\cdot\\text{m}$).'
        : 'Khối lượng riêng $D = \\dfrac{m}{V}$; Áp suất rắn $p = \\dfrac{F}{S}$; Áp suất lỏng $p = d\\cdot h$; Archimedes $F_A = d\\cdot V$; Đòn bẩy $F_1 d_1 = F_2 d_2$.'
      foundationCard = grade >= 10
        ? {
            formula: '$M = F\\cdot d\\;(\\text{N}\\cdot\\text{m})$ · Điều kiện cân bằng vật quay: $\\sum M_{\\text{thuận}} = \\sum M_{\\text{ngược}}$.',
            why: 'Cánh tay đòn $d$ càng dài thì tác dụng làm quay vật của lực $F$ càng mạnh!',
          }
        : {
            formula: '$D = \\dfrac{m}{V}$ · $p_{\\text{rắn}} = \\dfrac{F}{S}$ · $p_{\\text{lỏng}} = d\\cdot h$ · $F_A = d\\cdot V$ · $F_1 d_1 = F_2 d_2$.',
            why: 'Nhớ quy đổi thể tích $1\\text{ dm}^3 = 10^{-3}\\text{ m}^3$ và đổi $\\text{Pa} \\to \\text{kPa}$ (chia $1000$) trước khi chốt đáp số!',
          }
    } else if (grade <= 6 && (s.includes('trọng lượng') || s.includes('lò xo') || s.includes('hợp lực') || s.includes('vỏ hộp'))) {
      methodLabel = 'Trọng Lượng $P = 10m$, Độ Dãn Lò Xo & Hợp Lực (KHTN 6)'
      coreRule = 'Trọng lượng $P = 10\\cdot m$ ($m$ tính theo $\\text{kg}$); Độ dãn lò xo tỉ lệ thuận với khối lượng vật treo ($l = l_0 + \\Delta l$); Hợp lực cùng chiều cộng, ngược chiều trừ.'
      foundationCard = {
        formula: '$P = 10\\cdot m$ · Lò xo: $l = l_0 + \\Delta l$ · Cùng chiều: $F = F_1 + F_2$ · Ngược chiều: $F = |F_1 - F_2|$.',
        why: 'Trái Đất hút mỗi $1\\text{ kg}$ vật bằng lực khoảng $10\\text{ N}$, nên trọng lượng (N) luôn bằng $10$ lần khối lượng (kg)!',
      }
    } else if (grade <= 9 && (s.includes('tiếng vang') || s.includes('siêu âm') || s.includes('gương phẳng') || s.includes('phản xạ ánh sáng') || s.includes('kính lúp') || (grade === 7 && s.includes('tốc độ')))) {
      methodLabel = 'Tốc Độ, Siêu Âm & Quang Học (Phản Xạ – Kính Lúp)'
      coreRule = 'Tốc độ $v = \\dfrac{s}{t}$ ($1\\text{ m/s} = 3{,}6\\text{ km/h}$); Siêu âm đo độ sâu $h = \\dfrac{v\\cdot t}{2}$; Phản xạ ánh sáng $i\' = i$ (góc với pháp tuyến); Kính lúp $G = \\dfrac{25}{f(\\text{cm})}$.'
      foundationCard = {
        formula: '$v = \\dfrac{s}{t}$ · Siêu âm: $h = \\dfrac{v\\cdot t}{2}$ · Gương phẳng: $i\' = i = 90^\\circ - \\alpha$ · Kính lúp: $G = \\dfrac{25}{f}$.',
        why: 'Sóng siêu âm đi xuống đáy rồi dội ngược về tàu nên quãng đường bằng $2h \\implies h = vt/2$; còn góc tới $i$ luôn đo so với pháp tuyến vuông góc mặt gương!',
      }
    } else {
      methodLabel = grade === 9 ? 'Động Năng ($W_đ = \\frac{1}{2}mv^2$) & Cơ Năng (KHTN 9)' : 'Động Học, Định Luật Newton, Công – Cơ Năng & Động Lượng'
      coreRule = 'Biến đổi đều: $s = v_0 t + \\dfrac{1}{2}at^2$, Rơi tự do $h = \\dfrac{1}{2}gt^2$; Newton II: $a = \\dfrac{F}{m}$; Công $A = Fs\\cos\\alpha$; Cơ năng $W_đ = \\dfrac{1}{2}mv^2 = mgh$; Động lượng $m_1v_1 = (m_1+m_2)v$; Tròn đều $v = \\omega R$.'
      foundationCard = {
        formula: '$s = v_0 t + \\dfrac{1}{2}at^2$ · $F = ma$ · $W_đ = \\dfrac{1}{2}mv^2$ · $A = Fs\\cos\\alpha$ · $P = \\dfrac{A}{t}$ · $v = \\omega R$.',
        why: 'Kiểm tra toàn bộ đơn vị về chuẩn SI ($\\text{m, kg, s, N, J}$) rồi thay thẳng vào công thức cơ học tương ứng!',
      }
    }
  } else if (subjectGroup === 'hoa_hoc') {
    painPoint = 'Hay nhầm tên gọi IUPAC, viết sai CTPT/CTCT hoặc quên cân bằng hệ số phương trình trước khi tính mol.'
    if (s.includes('pin galvani') || s.includes('suất điện động chuẩn') || s.includes('điện phân') || s.includes('faraday')) {
      methodLabel = 'Pin Điện Hóa ($E^\\circ_{\\text{pin}}$) & Điện Phân Faraday (Hóa 12)'
      coreRule = 'Pin Galvani: $E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode (lớn)}} - E^\\circ_{\\text{anode (nhỏ)}}$. Điện phân: tính $n_e = \\dfrac{I\\cdot t}{96500}$, rồi chia cho số e trao đổi của ion kim loại.'
      foundationCard = {
        formula: '$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} > 0 \\quad ; \\quad n_e = \\dfrac{I\\cdot t}{96500}$.',
        why: 'Cực dương (cathode) có thế điện cực lớn hơn hút electron về; còn công thức $n_e = It/96500$ quy thẳng điện lượng sang số mol electron!',
      }
    } else if (/(?:^|[\s(*$])(?:ph|poh)(?:$|[\s)*$.,:=?])/i.test(s) || s.includes('hằng số cân bằng') || s.includes('k_c') || s.includes('chuẩn độ')) {
      methodLabel = 'Tính pH, Hằng Số Cân Bằng $K_c$ & Chuẩn Độ'
      coreRule = 'Acid mạnh: $\\text{pH} = -\\log[\\text{H}^+]$ ($\\text{H}_2\\text{SO}_4$ nhân đôi!); Base mạnh: $\\text{pH} = 14 + \\log[\\text{OH}^-]$. Chuẩn độ $1:1$: $C_1V_1 = C_2V_2$ (thuốc tím $\\text{KMnO}_4$: $C_{\\text{Fe}}V_{\\text{Fe}} = 5\\,C_{\\text{Mn}}V_{\\text{Mn}}$).'
      foundationCard = {
        formula: '$\\text{pH} = -\\log[\\text{H}^+] = 14 - \\text{pOH}$ · $K_c = \\dfrac{[\\text{SP}]^c}{[\\text{CĐ}]^a}$ · Chuẩn độ: $n_{\\text{e nhường}} = n_{\\text{e nhận}}$.',
        why: 'pH đo độ acid theo thang logarit cơ số $10$; với base nhớ đổi qua $\\text{pH} = 14 - \\text{pOH}$ để kết quả luôn lớn hơn $7$!',
      }
    } else if (s.includes('enthalpy') || s.includes('tốc độ phản ứng')) {
      methodLabel = 'Biến Thiên Enthalpy ($\\Delta_r H^\\circ$) & Tốc Độ Phản Ứng (Hóa 10)'
      coreRule = 'Enthalpy từ nhiệt tạo thành: $\\Delta_r H^\\circ = \\sum\\Delta_f H^\\circ(\\text{sản phẩm}) - \\sum\\Delta_f H^\\circ(\\text{chất đầu})$. Tốc độ trung bình: $\\bar{v} = \\dfrac{|\\Delta C|}{\\Delta t}$.'
      foundationCard = {
        formula: '$\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ(\\text{SP}) - \\sum \\Delta_f H^\\circ(\\text{CĐ}) \\quad ; \\quad \\bar{v} = \\dfrac{C_1 - C_2}{\\Delta t}$.',
        why: 'Biến thiên luôn bằng Trạng thái SAU trừ Trạng thái TRƯỚC; nếu $\\Delta_r H^\\circ < 0$ phản ứng tỏa nhiệt, $> 0$ là thu nhiệt!',
      }
    } else if (grade <= 7 && (s.includes('21%') || s.includes('fahrenheit') || s.includes('cô cạn') || s.includes('tách') || s.includes('chất tan'))) {
      methodLabel = 'Không Khí (21% O₂), Pha Dung Dịch & Thang Nhiệt Độ (KHTN 6)'
      coreRule = 'Oxygen chiếm $21\\%$ thể tích không khí; $m_{\\text{dung dịch}} = m_{\\text{chất tan}} + m_{\\text{dung môi}}$; đổi nhiệt độ $t(^\\circ\\text{F}) = 1{,}8\\cdot t(^\\circ\\text{C}) + 32$.'
      foundationCard = {
        formula: '$V_{\\text{O}_2} = 21\\%\\cdot V_{\\text{kk}}$ · $m_{\\text{dd}} = m_{\\text{ct}} + m_{\\text{nước}}$ · $t(^\\circ\\text{F}) = 1{,}8\\cdot t(^\\circ\\text{C}) + 32$.',
        why: 'Hòa tan hay cô cạn chỉ thay đổi lượng dung môi (nước), tổng khối lượng trước và sau luôn bảo toàn tuyệt đối!',
      }
    } else if (s.includes('số khối') || s.includes('đồng vị') || s.includes('hóa trị') || s.includes('khối lượng phân tử') || s.includes('tổng số hạt') || s.includes('nguyên tử trong')) {
      methodLabel = 'Cấu Tạo Nguyên Tử, Đồng Vị, Phân Tử Khối & Hóa Trị'
      coreRule = 'Nguyên tử trung hòa: $p = e$, Tổng hạt $= 2p + n$, Số khối $A = Z + N$. Đồng vị: $\\overline{A} = \\dfrac{A_1 x_1 + A_2 x_2}{100}$. Quy tắc hóa trị: $a\\cdot x = b\\cdot y$.'
      foundationCard = {
        formula: '$A = Z + N$ · $\\text{Tổng hạt} = 2Z + N$ · $\\overline{A} = \\dfrac{A_1 x_1 + A_2 x_2}{100}$ · Hóa trị: $a\\cdot x = b\\cdot y$.',
        why: 'Nguyên tử trung hòa điện nên số hạt mang điện dương ($p$) luôn bằng số hạt mang điện âm ($e$)!',
      }
    } else {
      methodLabel = input.topicLabel || 'Quy Về Số Mol & Bảo Toàn Hóa Học'
      coreRule = 'Đổi dữ kiện ra số mol $n$ ($n = m/M = C_M V = V_{\\text{đkc}}/24{,}79$), rồi áp dụng tỉ lệ phương trình hoặc định luật Bảo toàn (Khối lượng, Nguyên tố, Electron).'
      foundationCard = {
        formula: '$n = \\dfrac{m}{M} = C_M \\cdot V_{\\text{(L)}} = \\dfrac{V_{\\text{khí đkc}}}{24{,}79} \\quad ; \\quad C\\% = \\dfrac{m_{\\text{ct}}}{m_{\\text{dd}}}\\cdot 100\\%$.',
        why: 'Các chất phản ứng với nhau theo đúng tỉ lệ số hạt (tức số mol $n$) — bước mở khóa mọi bài Hóa luôn là đổi dữ kiện về mol!',
      }
    }
  } else if (subjectGroup === 'toan_dai') {
    if (s.includes('tâm đối xứng') && (s.includes('y_{\\text{cđ}}') || s.includes('cực đại') || s.includes('bậc 2'))) {
      painPoint = 'Đạo hàm giải tìm từng tọa độ cực đại, cực tiểu có căn lẻ mất 5 phút rồi mới cộng lại.'
      methodLabel = 'Tâm Đối Xứng Hàm Phân Thức ($y_{\\text{CĐ}} + y_{\\text{CT}} = 2y_I$)'
      coreRule = 'Tìm tâm đối xứng $I(x_I; y_I)$ là giao điểm của tiệm cận đứng ($x_I$) và tiệm cận xiên ($y_I = ax_I + b$). Vì 2 điểm cực trị đối xứng qua $I$ nên $y_{\\text{CĐ}} + y_{\\text{CT}} = 2y_I$!'
      foundationCard = {
        formula: 'Tâm đối xứng $I(x_I; y_I) = \\text{TCĐ} \\cap \\text{TCX} \\implies x_{\\text{CĐ}} + x_{\\text{CT}} = 2x_I,\\; y_{\\text{CĐ}} + y_{\\text{CT}} = 2y_I$.',
        why: 'Đồ thị hàm bậc 2/bậc 1 nhận giao điểm 2 đường tiệm cận $I$ làm tâm đối xứng nên $I$ chính là trung điểm của đoạn nối 2 điểm cực trị!',
      }
    } else if (s.includes('tiệm cận xiên') || s.includes('tcx')) {
      painPoint = 'Học sinh thấy phân thức bậc 2 chia bậc 1 không biết tìm đường thẳng tiệm cận xiên $y = ax + b$ từ đâu ra.'
      methodLabel = 'Tìm Tiệm cận xiên ($y = ax + b$)'
      coreRule = 'Dùng định nghĩa $a = \\lim_{x\\to\\infty}\\dfrac{f(x)}{x}$, $b = \\lim_{x\\to\\infty}[f(x) - ax]$, hoặc nhanh nhất là **chia đa thức Tử cho Mẫu** để tách thành $y = (ax + b) + \\dfrac{r}{x - x_0}$.'
      foundationCard = {
        formula: 'Chia Tử cho Mẫu: $y = \\dfrac{Ax^2 + Bx + C}{x - x_0} = (ax + b) + \\dfrac{r}{x - x_0} \\implies$ Tiệm cận xiên là **$y = ax + b$**.',
        why: 'Khi $x$ tiến ra vô cùng ($\\pm\\infty$), phần dư $\\dfrac{r}{x - x_0}$ có mẫu cực lớn nên tiến về $0$. Đồ thị $y$ tiến sát đường thẳng $y = ax + b$ — đó chính là tiệm cận xiên!',
      }
    } else if (s.includes('tiệm cận đứng') || s.includes('tiệm cận ngang') || s.includes('tcđ') || s.includes('tcn') || s.includes('tiệm cận')) {
      painPoint = 'Nhầm tiệm cận đứng ($x = x_0$ làm mẫu $= 0$ nhưng KHÔNG bị tử triệt tiêu) với tiệm cận ngang ($y = \\lim_{x\\to\\pm\\infty} f(x)$).'
      methodLabel = 'Xác định Tiệm cận Đứng & Tiệm cận Ngang'
      coreRule = 'TCĐ: nghiệm $x_0$ của mẫu KHÔNG làm tử bằng $0$ (không bị rút gọn mất); TCN: xét giới hạn $\\lim_{x\\to\\pm\\infty} f(x)$.'
      foundationCard = {
        formula: 'TCĐ $x = x_0$: $\\text{Mẫu}(x_0) = 0$ và $\\text{Tử}(x_0) \\ne 0$ (không bị triệt tiêu) · TCN: $y = \\lim_{x\\to\\pm\\infty} f(x)$.',
        why: 'Nếu $x_0$ vừa là nghiệm mẫu vừa là nghiệm tử thì phân thức bị rút gọn mất $(x - x_0)$ nên giới hạn hữu hạn — KHÔNG tạo tiệm cận đứng!',
      }
    } else if (
      s.includes('ghép trục') ||
      s.includes('ẩn phụ') ||
      s.includes('hàm hợp') ||
      /\bđặt\s+[tu]\s*=/i.test(solText)
    ) {
      painPoint = 'Khi đặt ẩn phụ $t = u(x)$ rất dễ quên tìm miền giá trị (điều kiện kẹp) của $t$ hoặc đếm sót nghiệm khi đổi ngược về $x$.'
      methodLabel = 'Đạo hàm Hàm hợp & Ghép trục ($t = u(x)$)'
      coreRule = 'Tính $g\'(x) = u\'(x)\\cdot f\'(u(x)) = 0 \\iff u\'(x) = 0$ hoặc $f\'(u(x)) = 0$. Đếm tổng số nghiệm đơn của cả hai nhánh.'
      foundationCard = {
        formula: '$\\big[f(u(x))\\big]\' = u\'(x)\\cdot f\'(u(x)) = 0 \\iff \\left[\\begin{array}{l} u\'(x) = 0 \\\\ u(x) = u_i \\text{ (nghiệm đơn của } f\'\\text{)} \\end{array}\\right.$',
        why: 'Mỗi nghiệm đơn $u_i > u_{\\min}$ cắt parabol $u(x)$ tại 2 điểm $x$ phân biệt, cộng thêm 1 đỉnh của $u(x)$ nên tổng cực trị $= 1 + 2 \\times (\\text{số } u_i > u_{\\min})$.',
      }
    } else if (s.includes('bội lẻ') || s.includes('mũ lẻ') || s.includes('mũ chẵn') || s.includes('bao nhiêu điểm cực trị')) {
      painPoint = 'Học sinh đếm luôn cả nghiệm bội chẵn (mũ 2, mũ 4) thành điểm cực trị.'
      methodLabel = 'Đếm Điểm Cực trị từ $f\'(x)$ (Nghiệm bội lẻ vs bội chẵn)'
      coreRule = 'Giải $f\'(x) = 0$, chỉ đếm những nghiệm **mũ lẻ** (bội lẻ) và **bỏ hết nghiệm mũ chẵn** (bội chẵn).'
      foundationCard = {
        formula: 'Điểm cực trị = Số nghiệm **bội lẻ** của $f\'(x) = 0$ (bỏ hết nhân tử mũ chẵn $(x - x_0)^{2k}$).',
        why: 'Hàm số chỉ đạt cực trị khi $f\'(x)$ **đổi dấu** qua $x_0$. Qua nghiệm mũ chẵn $(x-x_0)^2 \\ge 0$ nên $f\'(x)$ giữ nguyên dấu, không tạo đỉnh/đáy!',
      }
    } else if (s.includes('đồng biến trên') && s.includes('x^3')) {
      painPoint = 'Hay quên dấu bằng ($\\Delta\' \\le 0$) ở hàm bậc ba đồng biến/nghịch biến trên $\\mathbb{R}$.'
      methodLabel = 'Đơn điệu Hàm bậc 3 trên $\\mathbb{R}$ ($\\Delta\' \\le 0$)'
      coreRule = 'Tính đạo hàm $y\' = Ax^2 + Bx + C$. Hàm bậc 3 đồng biến trên $\\mathbb{R} \\iff A > 0$ và $\\Delta\' \\le 0$ (nghịch biến $\\iff A < 0$ và $\\Delta\' \\le 0$).'
      foundationCard = {
        formula: '$y\' = Ax^2 + Bx + C \\ge 0\\;\\forall x \\in \\mathbb{R} \\iff \\begin{cases} A > 0 \\\\ \\Delta\' = (B/2)^2 - AC \\le 0 \\end{cases}$.',
        why: 'Tam thức bậc hai không đổi dấu trên toàn trục số khi đồ thị của nó nằm hẳn về một phía trục $Ox$ (vô nghiệm $\\Delta\' < 0$) hoặc chỉ chạm tại đúng 1 điểm ($\\Delta\' = 0$).',
      }
    } else if (s.includes('nhất biến') || s.includes('từng khoảng xác định')) {
      painPoint = 'Cực hay mắc bẫy lấy dấu bằng $ad - bc \\ge 0$ (nhầm với hàm bậc 3!).'
      methodLabel = 'Đơn điệu Hàm nhất biến ($ad - bc > 0$)'
      coreRule = 'Với $y = \\dfrac{ax + b}{cx + d}$, tính $y\' = \\dfrac{ad - bc}{(cx + d)^2}$. Đồng biến $\\iff ad - bc > 0$ (tuyệt đối KHÔNG lấy dấu bằng!).'
      foundationCard = {
        formula: '$\\left(\\dfrac{ax + b}{cx + d}\\right)\' = \\dfrac{ad - bc}{(cx + d)^2} > 0 \\iff ad - bc > 0$ (KHÔNG có dấu $=$).',
        why: 'Nếu $ad - bc = 0$ thì $y\' = 0$ với mọi $x$, hàm số suy biến thành đường nằm ngang (hằng số) chứ không còn tăng/giảm nữa!',
      }
    } else if (s.includes('viète') || s.includes('viete') || s.includes('x_1 + x_2') || s.includes('x_1x_2')) {
      painPoint = 'Hay cố giải nghiệm căn lẻ thay vì dùng hệ thức Viète, hoặc quên kiểm tra điều kiện $\\Delta \\ge 0$ (hoặc $ac < 0$).'
      methodLabel = 'Hệ thức Viète & Biến đổi theo $S, P$'
      coreRule = 'Kiểm tra điều kiện có 2 nghiệm trước, viết $S = x_1 + x_2 = -\\dfrac{b}{a}$, $P = x_1 x_2 = \\dfrac{c}{a}$, rồi biến đổi biểu thức về $S, P$.'
      foundationCard = {
        formula: '$S = x_1 + x_2 = -\\dfrac{b}{a},\\; P = x_1 x_2 = \\dfrac{c}{a} \\quad ; \\quad x_1^2 + x_2^2 = S^2 - 2P$.',
        why: 'Tổng và tích 2 nghiệm đọc thẳng từ hệ số $a, b, c$ của phương trình mà không cần giải ra nghiệm căn lẻ.',
      }
    } else if (s.includes('lợi nhuận') || s.includes('chi phí thấp nhất') || s.includes('diện tích lớn nhất') || s.includes('doanh thu lớn nhất') || s.includes('thể tích lớn nhất') || s.includes('góc nhìn lớn nhất')) {
      painPoint = 'Đọc bài toán thực tế không biết biến đổi đề về hàm 1 ẩn $f(x)$ như thế nào trước khi đạo hàm.'
      methodLabel = 'Tối Ưu Hóa Thực Tế & Lợi Nhuận ($f\'(x) = 0$)'
      coreRule = 'Đặt ẩn $x$, lập hàm mục tiêu $L(x) = \\text{Doanh thu} - \\text{Chi phí}$ (hoặc $f(x)$), tính đạo hàm và giải $f\'(x) = 0$ để chốt điểm tối ưu.'
      foundationCard = {
        formula: 'Bước 1: Lập hàm mục tiêu 1 ẩn $f(x)$ · Bước 2: Giải $f\'(x) = 0$ · Bước 3: Kiểm tra dấu $f\'$ & tính $f(x_0)$.',
        why: 'Tại đỉnh cực đại lợi nhuận hoặc đáy cực tiểu chi phí, tiếp tuyến đồ thị nằm ngang nên đạo hàm luôn bằng $0$ ($f\'(x) = 0$)!',
      }
    } else if (grade >= 11 && (s.includes('gtln') || s.includes('gtnn') || s.includes('m + m') || (s.includes('trên đoạn') && s.includes('[')))) {
      painPoint = 'Quên kiểm tra nghiệm của $f\'(x) = 0$ có thuộc đoạn $[a; b]$ hay không, hoặc quên tính giá trị tại hai đầu mút $f(a), f(b)$.'
      methodLabel = 'Tìm GTLN – GTNN trên đoạn $[a; b]$'
      coreRule = 'Tính $f\'(x) = 0$, chỉ giữ các nghiệm $x_i \\in (a; b)$, rồi tính và so sánh tất cả $f(a), f(b), f(x_i)$ để chốt $\\max$ và $\\min$.'
      foundationCard = {
        formula: 'Bước 1: Giải $f\'(x) = 0$, chọn nghiệm $x_i \\in (a; b)$ · Bước 2: So sánh $f(a),\\; f(b),\\; f(x_i)$ để lấy số lớn nhất ($M$) và nhỏ nhất ($m$).',
        why: 'Trên một đoạn kín $[a; b]$, điểm cao nhất/thấp nhất của đồ thị chỉ có thể rơi vào 2 đầu mút hoặc đỉnh/đáy bên trong nơi $f\'(x) = 0$.',
      }
    } else if (grade >= 11 && (s.includes('cực trị') || s.includes('cực đại') || s.includes('cực tiểu') || s.includes('x_{\\text{cđ}}') || s.includes('y_{\\text{cđ}}'))) {
      painPoint = 'Hay nhầm giữa **điểm cực trị** ($x_{CĐ}, x_{CT}$) với **giá trị cực trị** ($y_{CĐ}, y_{CT}$), hoặc nhầm chiều dấu khi $a < 0$.'
      methodLabel = 'Khảo sát Đạo hàm $f\'(x) = 0$ & Cực trị bậc 3'
      coreRule = 'Tính đạo hàm $f\'(x) = 3ax^2 + 2bx + c$, giải $f\'(x) = 0$ tìm 2 nghiệm $x_1 < x_2$. Với $a > 0$ (đồ thị chữ N): $x_{\\text{CĐ}} = x_1, x_{\\text{CT}} = x_2$; với $a < 0$ (chữ N ngược): đảo ngược lại!'
      foundationCard = {
        formula: 'Giải $f\'(x) = 0 \\to x_1 < x_2$. Nếu $a > 0$: $x_{\\text{CĐ}} = x_1, x_{\\text{CT}} = x_2$; nếu $a < 0$: $x_{\\text{CT}} = x_1, x_{\\text{CĐ}} = x_2$.',
        why: 'Đạo hàm bằng $0$ cho vị trí đỉnh và đáy. Khi $a > 0$, nhánh ngoài cùng bên phải đi lên ($+$) nên dấu $f\'(x)$ là $+\\; -\\; +$ (lên $\\to$ CĐ tại $x_1$, xuống $\\to$ CT tại $x_2$).',
      }
    } else if (s.includes('diện tích hình phẳng')) {
      painPoint = 'Quên lấy trị tuyệt đối hoặc không tìm 2 hoành độ giao điểm làm cận tích phân.'
      methodLabel = 'Ứng dụng Tích phân · Diện tích Hình phẳng'
      coreRule = 'Giải phương trình hoành độ giao điểm $f(x) = g(x)$ tìm 2 cận $x_1 < x_2$, sau đó tính $S = \\int_{x_1}^{x_2}|f(x) - g(x)|\\,dx$.'
      foundationCard = {
        formula: '$S = \\int_{x_1}^{x_2} |f(x) - g(x)|\\,dx$ (riêng giữa Parabol $ax^2+bx+c$ và đường thẳng: $S = \\dfrac{|a|}{6}|x_2 - x_1|^3$).',
        why: 'Tích phân cộng dồn vô số dải hình chữ nhật siêu mảnh cao $|f(x) - g(x)|$ rộng $dx$ trên đoạn $[x_1; x_2]$; trị tuyệt đối giúp diện tích luôn dương.',
      }
    } else if (s.includes('tròn xoay')) {
      painPoint = 'Cực hay quên hệ số $\\pi$ phía trước hoặc quên bình phương $[f(x)]^2$.'
      methodLabel = 'Ứng dụng Tích phân · Thể tích Khối tròn xoay'
      coreRule = 'Áp dụng công thức chuẩn $V = \\pi\\int_a^b [f(x)]^2\\,dx$ (lưu ý đề hỏi $V$ hay chỉ hỏi hệ số $k$ trong $V = k\\pi$).'
      foundationCard = {
        formula: '$V = \\pi \\int_a^b [f(x)]^2\\,dx$.',
        why: 'Khi quay quanh trục $Ox$, mỗi lát cắt vuông góc là 1 hình tròn bán kính $R = |f(x)|$ có diện tích $\\pi R^2 = \\pi[f(x)]^2$, tích phân cộng dồn hết các lát đó thành thể tích.',
      }
    } else if (grade >= 12 && s.includes('quãng đường') && (s.includes('v(t)') || s.includes('phanh') || s.includes('\\int') || s.includes('tích phân') || s.includes('gia tốc'))) {
      painPoint = 'Quên tìm thời điểm xe dừng ($v(t) = 0$) làm cận trên, hoặc quên lấy trị tuyệt đối khi vật đổi chiều chuyển động.'
      methodLabel = 'Ứng dụng Tích phân · Quãng đường từ Vận tốc $v(t)$'
      coreRule = 'Tìm thời điểm dừng/đổi chiều bằng cách giải $v(t) = 0$, sau đó tính $S = \\int_{t_1}^{t_2} |v(t)|\\,dt$.'
      foundationCard = {
        formula: '$S = \\int_{t_1}^{t_2} |v(t)|\\,dt$ (xe dừng hẳn khi $v(t) = 0$).',
        why: 'Vì vận tốc là đạo hàm của tọa độ ($v(t) = s\'(t)$), nên tích phân của tốc độ $|v(t)|$ trả lại tổng quãng đường vật đã đi.',
      }
    } else if (s.includes('tích phân') || s.includes('nguyên hàm') || s.includes('\\int')) {
      painPoint = 'Hay sai dấu nguyên hàm lượng giác hoặc quên công thức $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1}$ và $\\int \\dfrac{1}{x^2}\\,dx = -\\dfrac{1}{x}$.'
      methodLabel = 'Nguyên hàm & Tích phân xác định'
      coreRule = 'Tìm một nguyên hàm $F(x)$ của $f(x)$ theo bảng công thức chuẩn, sau đó thế cận trên trừ cận dưới: $I = F(b) - F(a)$.'
      foundationCard = {
        formula: '$\\int_a^b f(x)\\,dx = F(b) - F(a)$ (với $F\'(x) = f(x)$) · $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$.',
        why: 'Định lí Newton–Leibniz: muốn tính tích phân xác định từ $a$ đến $b$, chỉ cần tìm hàm gốc $F(x)$ rồi lấy giá trị ở đầu trên $b$ trừ đầu dưới $a$.',
      }
    } else if (s.includes('tứ phân vị') || s.includes('phương sai') || s.includes('độ lệch chuẩn') || s.includes('khoảng biến thiên')) {
      painPoint = 'Hay nhầm giữa khoảng biến thiên $R$ (trừ 2 đầu mút) với hiệu giá trị đại diện, hoặc đọc nhầm $s_x$ thay vì $\\sigma_x$ trên Casio.'
      methodLabel = 'Thống kê Mẫu số liệu ghép nhóm'
      coreRule = 'Xác định đúng tần số tích lũy $C$ trước nhóm chứa $Q_1, Q_3$ để thay vào công thức nội suy $Q_k = u_m + \\dfrac{kn/4 - C}{n_m}\\cdot h$.'
      foundationCard = {
        formula: '$Q_k = u_m + \\dfrac{\\frac{kn}{4} - C}{n_m}\\cdot h$ · $\\Delta_Q = Q_3 - Q_1$ · $R = u_{\\text{cuối}} - u_{\\text{đầu}}$ · $s^2 = \\overline{x^2} - (\\bar{x})^2$.',
        why: 'Tứ phân vị chia dữ liệu đã sắp xếp thành 4 phần đều nhau ($25\\%$ mỗi phần); phương sai đo độ phân tán trung bình bình phương quanh số trung bình $\\bar{x}$.',
      }
    } else if (s.includes('bayes') || s.includes('dương tính') || s.includes('phế phẩm') || s.includes('mắc bệnh')) {
      painPoint = 'Dễ nhầm mẫu số $P(B)$ (phải cộng TỔNG tất cả các nhánh dẫn đến kết quả $B$).'
      methodLabel = 'Xác suất Có điều kiện & Công thức Bayes'
      coreRule = 'Vẽ sơ đồ cây 2 tầng: tính xác suất toàn phần $P(B) = P(A)P(B|A) + P(\\bar{A})P(B|\\bar{A})$, rồi chia nhánh mục tiêu cho $P(B)$.'
      foundationCard = {
        formula: '$P(A|B) = \\dfrac{P(A)\\cdot P(B|A)}{P(A)\\cdot P(B|A) + P(\\bar{A})\\cdot P(B|\\bar{A})}$.',
        why: 'Vì ta ĐÃ BIẾT kết quả $B$ xảy ra (VD: đã dương tính), nên mẫu số thu hẹp chỉ còn tổng xác suất của các nhánh tạo ra $B$, còn tử số là nhánh đúng $A$!',
      }
    } else if (s.includes('lãi kép') || s.includes('bán rã') || s.includes('phóng xạ')) {
      painPoint = 'Hay quên làm tròn LÊN khi hỏi số năm ít nhất, hoặc nhầm giữa khối lượng CÒN LẠI với khối lượng ĐÃ PHÂN RÃ.'
      methodLabel = s.includes('lãi kép') ? 'Bài toán Lãi kép & Logarit' : 'Bài toán Phóng xạ & Chu kì bán rã'
      coreRule = s.includes('lãi kép')
        ? 'Lập công thức $T = P(1 + r)^n$, chia hai vế cho $P$ rồi lấy $\\log$ để rút số kì hạn $n$.'
        : 'Dùng $m(t) = m_0\\left(\\dfrac{1}{2}\\right)^{t/T}$: cứ sau mỗi chu kì $T$, khối lượng giảm đi một nửa.'
      foundationCard = s.includes('lãi kép')
        ? {
            formula: '$T_n = P(1 + r)^n \\implies (1 + r)^n = k \\implies n = \\log_{1+r}(k)$.',
            why: 'Mỗi năm tiền lãi được cộng dồn vào gốc nên tổng tiền nhân thêm hệ số $(1 + r)$ sau mỗi năm — lấy logarit để tìm số mũ $n$!',
          }
        : {
            formula: '$m(t) = m_0\\cdot\\left(\\dfrac{1}{2}\\right)^{t/T} \\implies \\dfrac{m}{m_0} = \\left(\\dfrac{1}{2}\\right)^k \\implies t = k\\cdot T$.',
            why: 'Cứ qua 1 chu kì bán rã $T$ thì lượng chất còn lại một nửa ($1/2$); qua $k$ chu kì còn $(1/2)^k$.',
          }
    } else if (grade >= 10 && (s.includes('nhị thức newton') || s.includes('số hạng không chứa x') || s.includes('hệ số của x^'))) {
      painPoint = 'Quên nhân lũy thừa của hệ số đi kèm biến $x$ vào hệ số của số hạng tổng quát $T_{k+1}$.'
      methodLabel = 'Khai triển Nhị thức Newton ($T_{k+1} = C_n^k a^{n-k} b^k$)'
      coreRule = 'Viết số hạng tổng quát $T_{k+1} = C_n^k a^{n-k} b^k$, gom riêng phần hệ số và phần số mũ của $x$, cho số mũ của $x$ bằng giá trị đề hỏi để tìm $k$.'
      foundationCard = {
        formula: '$(a + b)^n = \\sum_{k=0}^n C_n^k a^{n-k} b^k \\implies$ Số hạng thứ $k+1$: $T_{k+1} = C_n^k a^{n-k} b^k$.',
        why: 'Khi nhân $n$ ngoặc $(a + b)$ với nhau, muốn tạo ra $a^{n-k}b^k$ ta phải chọn $b$ từ đúng $k$ ngoặc trong $n$ ngoặc — có đúng $C_n^k$ cách chọn!',
      }
    } else if (s.includes('\\log') || s.includes('log_') || s.includes('logarit') || s.includes('lôgarit') || s.includes('\\ln ') || s.includes('ln(') || s.includes('hàm số mũ') || s.includes('phương trình mũ') || s.includes('bất phương trình mũ')) {
      painPoint = 'Quên điều kiện xác định của logarit ($u(x) > 0$) hoặc quên **đổi chiều bất phương trình** khi cơ số $0 < a < 1$.'
      methodLabel = 'Phương trình & BPT Mũ – Logarit'
      coreRule = 'Bước 1 luôn chốt ĐKXĐ ($u > 0$); Bước 2 đưa về cùng cơ số hoặc mũ hóa hai vế (cơ số $a > 1$ giữ chiều, $0 < a < 1$ **đảo chiều** BPT!).'
      foundationCard = {
        formula: '$\\log_a u \\ge b \\iff \\begin{cases} u > 0 \\\\ u \\ge a^b \\; (a > 1) \\text{ hoặc } u \\le a^b \\; (0 < a < 1) \\end{cases}$.',
        why: 'Hàm $\\log_a x$ đồng biến khi $a > 1$ (giữ chiều) và nghịch biến khi $0 < a < 1$ (bắt buộc đảo chiều dấu bất đẳng thức!).',
      }
    } else if (s.includes('cấp số cộng') || s.includes('cấp số nhân')) {
      painPoint = 'Nhầm số mũ $(n - 1)$ với $n$ trong công thức số hạng tổng quát $u_n$.'
      methodLabel = s.includes('cấp số cộng') ? 'Cấp số cộng ($u_n, S_n$)' : 'Cấp số nhân ($u_n, S_n$)'
      coreRule = 'Thay trực tiếp các dữ kiện $u_1, d$ (hoặc $q$) vào công thức số hạng tổng quát $u_n$ và công thức tổng $S_n$.'
      foundationCard = s.includes('cấp số cộng')
        ? {
            formula: '$u_n = u_1 + (n - 1)d \\quad ; \\quad S_n = \\dfrac{n[2u_1 + (n - 1)d]}{2}$.',
            why: 'Đi từ $u_1$ đến $u_n$ chỉ nhảy đúng $(n - 1)$ bước cộng thêm $d$ (từ $u_1$ tới $u_2$ là 1 bước, tới $u_n$ là $n-1$ bước).',
          }
        : {
            formula: '$u_n = u_1 \\cdot q^{n - 1} \\quad ; \\quad S_n = u_1\\cdot\\dfrac{q^n - 1}{q - 1}\\;(q \\ne 1)$.',
            why: 'Từ $u_1$ đến $u_n$ nhân thêm công bội $q$ đúng $(n - 1)$ lần nên số mũ là $n - 1$, không phải $n$!',
          }
    } else if (grade >= 10 && (s.includes('venn') || s.includes('bao hàm') || s.includes('a \\cap b') || (s.includes('cả hai môn') && s.includes('không giỏi môn nào')))) {
      painPoint = 'Cộng thẳng hai tập hợp mà quên trừ phần giao bị đếm lặp 2 lần.'
      methodLabel = 'Sơ đồ Venn & Nguyên lí Bao hàm – Loại trừ'
      coreRule = 'Tính số người học ít nhất 1 môn $= N - (\\text{không học môn nào})$, rồi lấy $|A| + |B| - |A \\cup B|$ ra số người học cả 2 môn.'
      foundationCard = {
        formula: '$|A \\cup B| = |A| + |B| - |A \\cap B| \\implies |A \\cap B| = |A| + |B| - (N - \\text{ngoài})$.',
        why: 'Khi cộng $|A| + |B|$, những bạn học cả 2 môn bị đếm lặp 2 lần, nên hiệu giữa $|A| + |B|$ và tổng thực $|A \\cup B|$ chính là phần giao $|A \\cap B|$!',
      }
    } else if (s.includes('tổ hợp') || s.includes('chọn ra') || s.includes('không phân biệt chức vụ')) {
      painPoint = 'Nhầm giữa tổ hợp $C_n^k$ (không thứ tự) và chỉnh hợp $A_n^k$ (có thứ tự/chức vụ).'
      methodLabel = 'Tổ hợp & Quy tắc Đếm'
      coreRule = 'Chọn $k$ phần tử từ $n$ phần tử không phân biệt thứ tự dùng $C_n^k = \\dfrac{n!}{k!(n-k)!}$; có phân biệt thứ tự/chức vụ dùng $A_n^k$.'
      foundationCard = {
        formula: '$C_n^k = \\dfrac{n!}{k!(n - k)!}$ (chọn nhóm không thứ tự) · $A_n^k = \\dfrac{n!}{(n - k)!}$ (có thứ tự / chức vụ).',
        why: 'Trong tổ hợp, nhóm {An, Bình} giống hệt {Bình, An} nên ta chia bớt cho $k!$ cách đảo thứ tự!',
      }
    } else if (s.includes('xác suất') || s.includes('không hoàn lại')) {
      painPoint = 'Quên giảm mẫu số đi 1 ở lần rút thứ hai khi đề ghi "không hoàn lại".'
      methodLabel = 'Quy tắc Nhân Xác suất'
      coreRule = 'Xác định không gian mẫu ở từng lần rút rồi nhân xác suất các bước liên tiếp: $P(A\\cap B) = P(A)\\cdot P(B|A)$.'
      foundationCard = {
        formula: '$P(A \\cap B) = P(A)\\cdot P(B|A) = \\dfrac{\\text{Thuận lợi lần 1}}{\\text{Tổng lần 1}} \\cdot \\dfrac{\\text{Thuận lợi lần 2}}{\\text{Tổng lần 2}}$.',
        why: 'Vì rút không hoàn lại, sau lần 1 số viên bi trong hộp giảm đi 1 nên xác suất lần 2 tính trên số bi còn lại.',
      }
    } else if (s.includes('hệ phương trình') || (solText.includes('thế') && (s.includes('x + y') || s.includes('hai ẩn')))) {
      painPoint = 'Đọc bài Toán thực tế nhiều chữ dễ bị loạn dữ kiện, lập sai phương trình hoặc giải hệ bị nhầm dấu.'
      methodLabel = 'Lập Hệ Phương Trình & Khử Ẩn'
      coreRule = 'Đặt ẩn ngắn gọn ($x, y$) kèm điều kiện, lập 2 phương trình từ 2 dữ kiện đề bài rồi giải bằng phương pháp thế hoặc cộng đại số.'
    } else if (s.includes('tổng') && (s.includes('hiệu') || s.includes('tỉ số') || s.includes('gấp'))) {
      painPoint = 'Học sinh Tiểu học hay cộng nhầm số lớn/số bé hoặc quên tính "Tổng số phần bằng nhau" trước khi chia.'
      methodLabel = 'Sơ Đồ Đoạn Thẳng & Rút Về 1 Phần'
      coreRule = 'Vẽ sơ đồ đoạn thẳng: **Tổng – Hiệu** thì Số lớn $= (\\text{Tổng} + \\text{Hiệu}) : 2$; **Tổng – Tỉ** thì tìm **Tổng số phần** trước, chia ra giá trị 1 phần rồi nhân lên.'
      foundationCard = {
        formula: '$\\text{Số lớn} = \\dfrac{\\text{Tổng} + \\text{Hiệu}}{2} \\quad ; \\quad \\text{1 phần} = \\dfrac{\\text{Tổng}}{\\text{Tổng số phần}}$.',
        why: 'Cộng thêm Hiệu vào Tổng làm 2 đoạn thẳng bằng nhau (đều bằng Số lớn), nên chia đôi là ra ngay Số lớn!',
      }
    } else if (s.includes('tìm x') || s.includes('tìm $x$')) {
      painPoint = 'Hay nhầm phép tính ngược khi $x$ đứng SAU dấu trừ (`a - x = b`) hoặc SAU dấu chia (`a : x = b`).'
      methodLabel = 'Quy Tắc "Ngược Phép Tính" Tìm $x$'
      coreRule = 'Chuyển vế đổi dấu (`+` ↔ `-`, `×` ↔ `:`); riêng khi $x$ là số trừ hoặc số chia thì giữ nguyên phép trừ/chia lấy số đầu trừ/chia kết quả.'
      foundationCard = {
        formula: '$a - x = b \\implies x = a - b \\quad ; \\quad a : x = b \\implies x = a : b$.',
        why: 'Số bị trừ trừ đi số trừ ra hiệu, nên muốn tìm số trừ chỉ cần lấy số bị trừ trừ đi hiệu.',
      }
    } else {
      painPoint = 'Dễ sai dấu khi biến đổi hoặc quên kiểm tra điều kiện xác định trước khi kết luận.'
      methodLabel = input.topicLabel || 'Phân tích & Giải từng bước'
      coreRule = 'Bám sát dữ kiện đề bài, kiểm tra điều kiện xác định (nếu có), thực hiện biến đổi từng bước rõ ràng và soát lại đáp số cuối cùng.'
    }
  } else if (subjectGroup === 'sinh_hoc') {
    if (s.includes('chu kì tế bào')) {
      painPoint = 'Quên cộng đủ cả 4 pha ($G_1 + S + G_2 + M$) khi tính tổng thời gian 1 chu kì tế bào.'
      methodLabel = 'Chu Kì Tế Bào ($T = t_{G_1} + t_S + t_{G_2} + t_M$)'
      coreRule = 'Một chu kì tế bào hoàn chỉnh gồm Kì trung gian ($G_1, S, G_2$) và Pha phân bào ($M$). Tổng thời gian $T = t_{G_1} + t_S + t_{G_2} + t_M$.'
      foundationCard = {
        formula: '$T_{\\text{chu kì TB}} = t_{G_1} + t_S + t_{G_2} + t_M$ (nhân đôi ADN diễn ra ở pha **$S$**).',
        why: 'Kì trung gian chiếm phần lớn thời gian để tế bào lớn lên và chuẩn bị vật chất di truyền trước khi bước vào pha $M$ chia đôi!',
      }
    } else if (s.includes('dna') || s.includes('adn') || s.includes('rna') || s.includes('arn') || s.includes('nucl') || s.includes('liên kết hydro') || s.includes('liên kết hiđrô') || s.includes('3,4')) {
      painPoint = 'Hay loạn công thức DNA/RNA, quên chia đôi $N/2$ khi tính chiều dài $L$ và nhầm đơn vị $\\text{\\AA}$ với $\\mu\\text{m}$.'
      methodLabel = 'Hệ công thức DNA / RNA'
      coreRule = 'Nắm 3 công thức gốc: $N = 2A + 2G$, $H = 2A + 3G$, $L = \\dfrac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$. Khi biết $N$ và $H$, trừ 2 phương trình ra ngay $G = H - N$.'
      foundationCard = {
        formula: '$N = 2A + 2G,\\; H = 2A + 3G \\implies G = H - N \\quad ; \\quad L = \\dfrac{N}{2}\\cdot 3{,}4\\,\\text{\\AA}$.',
        why: 'Mạch kép DNA có $A = T$ (2 liên kết H) và $G = C$ (3 liên kết H), mỗi cặp nucleotide dài $3{,}4\\,\\text{\\AA}$.',
      }
    } else if (s.includes('hoán vị') || s.includes('liên kết gen') || s.includes('liên kết gene')) {
      painPoint = 'Hay quên chia đôi tần số hoán vị $f$ (lấy thẳng $f$ thay vì $f/2$) hoặc nhầm giao tử liên kết với hoán vị.'
      methodLabel = 'Tách 2 Nhóm Giao Tử · Công Thức $f/2$'
      coreRule = 'Kiểu gen dị hợp 2 cặp có hoán vị tần số $f$: mỗi **giao tử hoán vị** chiếm $\\dfrac{f}{2}$, mỗi **giao tử liên kết** chiếm $\\dfrac{1-f}{2} = 0{,}5 - \\dfrac{f}{2}$.'
      foundationCard = {
        formula: '$\\text{GT hoán vị} = \\dfrac{f}{2} \\quad ; \\quad \\text{GT liên kết} = \\dfrac{1 - f}{2} \\quad (f \\le 50\\%)$.',
        why: 'Tổng 2 loại giao tử hoán vị bằng $f$ và bằng nhau nên mỗi loại bằng $f/2$; phần còn lại $1 - f$ chia đều cho 2 giao tử liên kết.',
      }
    } else if (s.includes('hardy') || s.includes('cân bằng di truyền')) {
      painPoint = 'Tính sai tần số alen $p, q$ khi quần thể chưa cân bằng hoặc quên lấy căn bậc 2 từ kiểu hình lặn $q^2$.'
      methodLabel = 'Cân bằng Di truyền Hardy–Weinberg'
      coreRule = 'Với quần thể cân bằng $p^2 AA + 2pq Aa + q^2 aa = 1$: luôn tính $q = \\sqrt{\\text{tỉ lệ } aa}$ trước, rồi suy ra $p = 1 - q$ và $Aa = 2pq$.'
      foundationCard = {
        formula: '$p^2 AA + 2pq Aa + q^2 aa = 1 \\implies q = \\sqrt{\\text{tỉ lệ } aa},\\; p = 1 - q,\\; Aa = 2pq$.',
        why: 'Chỉ có kiểu gen $aa$ biểu hiện thành kiểu hình lặn rõ ràng nên luôn phải đi từ $q^2 = aa$ để tìm ra $q$ trước!',
      }
    } else if (s.includes('kính hiển vi') || s.includes('micrômét') || s.includes('µm')) {
      painPoint = 'Quên nhân 2 độ phóng đại thị kính × vật kính, hoặc chia nhầm $100$ thay vì $1000$ khi đổi $\\mu\\text{m} \\to \\text{mm}$.'
      methodLabel = 'Kính Hiển Vi Quang Học & Kích Thước Tế Bào (KHTN 6)'
      coreRule = 'Độ phóng đại kính hiển vi $M = M_{\\text{thị}} \\times M_{\\text{vật}}$; đổi đơn vị hiển vi $1\\text{ mm} = 1000\\,\\mu\\text{m}$.'
      foundationCard = {
        formula: '$M = M_{\\text{thị kính}} \\times M_{\\text{vật kính}} \\quad ; \\quad 1\\text{ mm} = 1000\\,\\mu\\text{m}$.',
        why: 'Ảnh qua vật kính được phóng đại một lần rồi tiếp tục đi qua thị kính phóng đại lần thứ hai nên tổng độ phóng đại là tích hai số!',
      }
    } else if (s.includes('đột biến') || s.includes('thể ba') || s.includes('tam bội') || s.includes('lệch bội') || s.includes('đa bội')) {
      painPoint = 'Hay nhầm giữa Thể ba nhiễm ($2n + 1$, lệch bội) với Thể tam bội ($3n$, đa bội).'
      methodLabel = 'Đột Biến Số Lượng NST (Lệch Bội & Đa Bội · Sinh 12)'
      coreRule = 'Tính bộ đơn bội $n = \\dfrac{2n}{2}$ trước: lệch bội cộng/trừ $1, 2$ chiếc ($2n \\pm 1,\\; 2n \\pm 2$); đa bội nhân nguyên lần $n$ ($3n, 4n, 5n, 6n$).'
      foundationCard = {
        formula: 'Lệch bội: $2n + 1$ (thể ba), $2n - 1$ (thể một) · Đa bội: $3n$ (tam bội), $4n$ (tứ bội).',
        why: 'Lệch bội chỉ thay đổi ở 1 cặp NST, còn đa bội nhân lên ở TOÀN BỘ các cặp NST trong tế bào!',
      }
    } else if (s.includes('hiệu suất sinh thái') || s.includes('bậc dinh dưỡng') || s.includes('mật độ quần thể')) {
      painPoint = 'Nhầm bậc dinh dưỡng cao với thấp khi nhân/chia hiệu suất sinh thái $H\\%$.'
      methodLabel = 'Sinh Thái Học · Mật Độ Quần Thể & Hiệu Suất Sinh Thái'
      coreRule = 'Mật độ quần thể $D = \\dfrac{N}{S}$; Năng lượng truyền lên bậc trên $E_{n+1} = E_n \\cdot H\\%$.'
      foundationCard = {
        formula: '$D = \\dfrac{N}{S} \\quad ; \\quad H = \\dfrac{E_{n+1}}{E_n}\\cdot 100\\% \\implies E_{n+1} = E_n\\cdot H\\%$.',
        why: 'Năng lượng giảm mạnh khi đi lên bậc dinh dưỡng cao hơn vì khoảng $90\\%$ bị thất thoát qua hô hấp và chất thải!',
      }
    } else if (s.includes('nguyên phân') || s.includes('giảm phân') || s.includes('tế bào con') || s.includes('phân chia') || s.includes('thoi phân bào') || s.includes('chromatid') || s.includes('thời gian thế hệ')) {
      painPoint = 'Hay nhầm số tế bào con tạo ra ($a\\cdot 2^k$) với số NST môi trường cung cấp hoặc thoi phân bào ($a\\cdot(2^k - 1)$), và nhầm sinh tinh ($4$) với sinh trứng ($1$).'
      methodLabel = 'Phân Bào (Nguyên Phân, Giảm Phân & Vi Sinh Vật)'
      coreRule = 'Nguyên phân: TB con $= a\\cdot 2^k$, NST môi trường cấp $= a\\cdot 2n\\cdot (2^k - 1)$, thoi phân bào $= a(2^k - 1)$. Giảm phân: $1$ TB sinh tinh $\\to 4$ tinh trùng, $1$ TB sinh trứng $\\to 1$ trứng.'
      foundationCard = {
        formula: 'TB con $= a\\cdot 2^k$ · NST cấp $= a\\cdot 2n(2^k - 1)$ · Vi khuẩn: $N_t = N_0\\cdot 2^{t/g}$.',
        why: 'Mỗi lần phân chia tế bào nhân đôi số lượng theo lũy thừa $2^k$; trừ đi $1$ tế bào mẹ ban đầu ra đúng phần mới được tổng hợp thêm!',
      }
    } else if (s.includes('lưu lượng tim') || s.includes('nhịp tim') || s.includes('dung tích sống') || s.includes('thông khí phổi') || s.includes('kcal') || s.includes('nhu cầu nước') || s.includes('xung thần kinh') || s.includes('quang hợp') || s.includes('thụ tinh kép') || s.includes('nảy mầm') || s.includes('vận tốc máu') || s.includes('đường huyết') || s.includes('atp') || s.includes('lactic') || s.includes('chu kì tế bào')) {
      methodLabel = input.topicLabel || 'Sinh Lí Học Tế Bào & Cơ Thể (Sinh 7–11)'
      painPoint = 'Quên đổi đơn vị $\\text{mL} \\to \\text{Lít}$, $\\text{gam} \\to \\text{kg}$ hoặc nhầm hệ số năng lượng ($4 - 4 - 9\\text{ kcal/g}$), bộ NST thụ tinh kép ($2n$ phôi, $3n$ nội nhũ).'
      coreRule = 'Bóc đúng thông số sinh học từ đề, đổi đồng nhất đơn vị (mL/Lít, giây/phút) rồi nhân tỉ lệ theo định nghĩa sinh lí tương ứng.'
      foundationCard = {
        formula: 'Tuần hoàn/Hô hấp: $Q = V\\cdot f$ · Dinh dưỡng: $4\\text{G} + 4\\text{P} + 9\\text{L}$ · Thụ tinh kép: Phôi $= 2n$, Nội nhũ $= 3n$ · $1\\text{ L} = 1000\\text{ mL}$.',
        why: 'Mọi bài toán sinh lí cơ thể đều xây dựng từ tỉ lệ trực tiếp trong 1 nhịp/1 giờ/1 gam — chỉ cần chuẩn hóa đơn vị là tính ra chính xác!',
      }
    } else {
      painPoint = 'Hay nhầm xác suất có điều kiện trong phả hệ ($2/3\\,Aa$ thay vì $1/2$) và vẽ khung Punnett 16 ô quá chậm.'
      methodLabel = input.topicLabel || 'Quy luật Di truyền & Phả hệ'
      coreRule = 'Tách riêng từng cặp tính trạng rồi nhân xác suất; với đa alen trên NST thường số kiểu gen tối đa là $\\dfrac{n(n+1)}{2}$.'
      foundationCard = {
        formula: 'Phân li độc lập: **Tách từng cặp gen → Nhân xác suất** · Đa alen NST thường: $\\dfrac{n(n + 1)}{2}$ kiểu gen.',
        why: 'Khi các gen nằm trên các cặp NST khác nhau, chúng tổ hợp hoàn toàn độc lập nên xác suất chung luôn bằng tích xác suất từng cặp!',
      }
    }
  } else if (subjectGroup === 'van') {
    if (s.includes('tu từ') || s.includes('so sánh') || s.includes('nhân hóa') || s.includes('ẩn dụ') || s.includes('hoán dụ') || s.includes('điệp') || s.includes('liệt kê')) {
      painPoint = 'Gọi đúng tên biện pháp tu từ nhưng viết cụt lủn 1 dòng nên bị trừ nửa số điểm theo barem TP.HCM.'
      methodLabel = 'Barem 3 Ý Biện Pháp Tu Từ'
      coreRule = 'Đủ 3 gạch đầu dòng: **(1)** Gọi tên + trích nguyên văn từ ngữ → **(2)** Tác dụng nghệ thuật (gợi hình, tạo nhịp điệu) → **(3)** Tác dụng nội dung & tình cảm tác giả.'
      foundationCard = {
        formula: 'Ý 1: Gọi tên + Trích dẫn → Ý 2: Tác dụng nghệ thuật → Ý 3: Tác dụng nội dung & tình cảm tác giả.',
        why: 'Barem chấm thi TP.HCM chia điểm riêng cho cả 3 ý — viết đủ 3 gạch đầu dòng giúp giám khảo cho trọn 100% điểm ngay lập tức.',
      }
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
  } else if (subjectGroup === 'lich_su') {
    painPoint = 'Học vẹt dễ nhầm mốc năm giữa các giai đoạn hoặc sập bẫy từ khóa cực đoan ("duy nhất / hoàn toàn") trong câu Đúng/Sai Tư liệu.'
    methodLabel = input.topicLabel || 'Trục Thời gian & Soi Tư liệu Lịch sử (QĐ 764)'
    coreRule = 'Khoanh đúng **Mốc năm – Địa danh – Chủ thể**, đối chiếu sát nội dung đoạn tư liệu rồi mới mở rộng suy luận bản chất.'
    foundationCard = {
      formula: 'Quy trình 3 bước Sử học: **Mốc năm + Chủ thể** → **Bối cảnh** → **Từ khóa bản chất** (Mở đầu / Bước ngoặt / Quyết định).',
      why: 'Đề Lịch sử chuẩn QĐ 764 không yêu cầu học thuộc lòng dài dòng mà kiểm tra khả năng định vị đúng giai đoạn và giải mã tư liệu gốc!',
    }
  } else if (subjectGroup === 'dia_li') {
    painPoint = 'Quên đổi đơn vị Địa lí ($1\\text{ tấn}=10\\text{ tạ}$, $\\text{‰} \\to \\%$ chia $10$, tỉ tấn.km chia triệu tấn nhân $1000$) hoặc chọn sai loại biểu đồ.'
    methodLabel = input.topicLabel || 'Công thức Số liệu Địa lí & Phân hóa Lãnh thổ'
    coreRule = 'Áp dụng chuẩn 6 công thức Phần III: Mật độ $D = P/S$, Gia tăng $T_g = (S-T)/10$, Cán cân $= \\text{XK}-\\text{NK}$, Năng suất $= \\text{SL}\\cdot 10/S$, Cự li $= \\text{LC}/\\text{VC}$, Tăng trưởng $= y_2/y_1\\cdot 100\\%$.'
    foundationCard = {
      formula: '$D = \\dfrac{P}{S}$ · $T_g(\\%) = \\dfrac{S-T}{10}$ · $\\text{NS} = \\dfrac{\\text{SL}\\cdot 10}{S}$ · $\\bar{l} = \\dfrac{\\text{LC}}{\\text{VC}}$ · $\\text{Cán cân} = \\text{XK} - \\text{NK}$.',
      why: 'Thi TN THPT Địa lí từ 2025 bỏ Atlat nên nắm vững 6 công thức số liệu + quy luật phân hóa tự nhiên – kinh tế là ăn chắc điểm tối đa!',
    }
  } else {
    if (s.includes('pronunciation') || s.includes('phát âm') || s.includes('-ed') || s.includes('-s') || s.includes('stress') || s.includes('trọng âm')) {
      painPoint = 'Đọc nhẩm theo cảm tính thay vì soi quy tắc âm cuối `-ed`, `-s/-es` hoặc hậu tố trọng âm.'
      methodLabel = 'Quy tắc Phát âm `-ed / -s` & Trọng âm'
      coreRule = '**`-ed`:** `/ɪd/` (`t, d`) · `/t/` (`s, x, sh, ch, k, f, p`) · còn lại `/d/`. **`-s/-es`:** `/ɪz/` (`s, x, z, ch, sh, ge`) · `/s/` (`t, p, k, f, th`) · còn lại `/z/`.'
      foundationCard = {
        formula: '`-ed`: `t, d` → `/ɪd/` · `s, sh, ch, k, f, p` → `/t/` · còn lại `/d/`. Đuôi `-tion, -ic, -ity`: nhấn ngay âm tiết trước nó.',
        why: 'Phát âm `-ed/-s` phụ thuộc vào âm vô thanh hay hữu thanh đứng ngay trước nó — soi đúng chữ cuối không bao giờ đoán sai!',
      }
    } else if (s.includes('word form') || s.includes('từ loại') || s.includes('danh từ') || s.includes('tính từ') || s.includes('trạng từ')) {
      painPoint = 'Biết nghĩa từ gốc nhưng chia sai từ loại (điền Tính từ vào chỗ cần Trạng từ hoặc quên số nhiều).'
      methodLabel = 'Soi Vị Trí Trước/Sau Chỗ Trống (Word Form)'
      coreRule = 'Khoanh 2 từ kẹp chỗ trống: **`a/an/the/my + (Adj) + N`** · **`be/seem/look + Adj`** · **`V thường + Adv`** · **`Giới từ + N / V-ing`**.'
      foundationCard = {
        formula: '`a/an/the/my + (Adj) + N` · `be/look/seem + Adj` · `V thường + Adv (-ly)` · `Giới từ + N / V-ing`.',
        why: 'Chỉ cần nhìn từ kẹp ngay trước và sau chỗ trống là khóa chắc 100% loại từ cần điền trước khi chia hậu tố.',
      }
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
    foundationCard,
    crossOrSubExample,
    chemCards,
    stepNotes,
  }
}
