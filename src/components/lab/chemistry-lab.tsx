'use client'

import { useEffect, useRef, useState } from 'react'
import { Activity, Atom, Beaker, Droplets, FlaskConical, Play, RotateCcw, Volume2 } from 'lucide-react'
import { NumericParamControl } from '@/components/lab/numeric-param-control'
import { IrSpectrumLab, TitrationCurveLab } from '@/components/lab/chem-ir-titration'
import { cn } from '@/lib/utils'

type ChemTab = 'molecules3d' | 'reactions' | 'ir_spectrum' | 'titration' | 'periodic'

interface Atom3D {
  el: string
  x: number
  y: number
  z: number
  color: string
  r: number
}

interface Bond3D {
  a: number
  b: number
  order: 1 | 2 | 3
}

interface MoleculePreset {
  id: string
  formula: string
  iupac: string
  vietName: string
  grade: string
  molarMass: string
  angleInfo: string
  irPeak: string
  highlight: string
  atoms: Atom3D[]
  bonds: Bond3D[]
}

const MOLECULES: MoleculePreset[] = [
  {
    id: 'h2o',
    formula: 'H₂O',
    iupac: 'Water (Oxidane)',
    vietName: 'Nước · Dạng góc chữ V',
    grade: 'L8–10',
    molarMass: '18 g/mol',
    angleInfo: 'Góc H–O–H = 104,5° (lai hóa sp³)',
    irPeak: 'Vùng tù rộng 3200–3600 cm⁻¹ (O–H)',
    highlight: 'Phân cực mạnh, tạo liên kết hydrogen nên nhiệt độ sôi cao (100°C).',
    atoms: [
      { el: 'O', x: 0, y: 0.35, z: 0, color: '#ef4444', r: 22 },
      { el: 'H', x: -1.15, y: -0.55, z: 0, color: '#e2e8f0', r: 14 },
      { el: 'H', x: 1.15, y: -0.55, z: 0, color: '#e2e8f0', r: 14 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
    ],
  },
  {
    id: 'ch4',
    formula: 'CH₄',
    iupac: 'Methane',
    vietName: 'Methane · Tứ diện đều',
    grade: 'L9–11',
    molarMass: '16 g/mol',
    angleInfo: 'Góc H–C–H = 109,5° (lai hóa sp³)',
    irPeak: 'Peak 2850–3000 cm⁻¹ (C–H no)',
    highlight: 'Thành phần chính khí thiên nhiên & biogas; phản ứng thế Cl₂ có ánh sáng.',
    atoms: [
      { el: 'C', x: 0, y: 0, z: 0, color: '#334155', r: 22 },
      { el: 'H', x: 1, y: 1, z: 1, color: '#e2e8f0', r: 13 },
      { el: 'H', x: -1, y: -1, z: 1, color: '#e2e8f0', r: 13 },
      { el: 'H', x: -1, y: 1, z: -1, color: '#e2e8f0', r: 13 },
      { el: 'H', x: 1, y: -1, z: -1, color: '#e2e8f0', r: 13 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
      { a: 0, b: 4, order: 1 },
    ],
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    iupac: 'Ammonia',
    vietName: 'Ammonia · Chóp tam giác',
    grade: 'L10–11',
    molarMass: '17 g/mol',
    angleInfo: 'Góc H–N–H = 107° (1 cặp e tự do)',
    irPeak: '3300–3500 cm⁻¹ (N–H)',
    highlight: 'Tính bazơ yếu (làm quỳ tím ẩm hóa xanh) & tính khử mạnh; sản xuất phân đạm.',
    atoms: [
      { el: 'N', x: 0, y: 0.55, z: 0, color: '#3b82f6', r: 22 },
      { el: 'H', x: 1.2, y: -0.45, z: 0, color: '#e2e8f0', r: 13 },
      { el: 'H', x: -0.6, y: -0.45, z: 1.04, color: '#e2e8f0', r: 13 },
      { el: 'H', x: -0.6, y: -0.45, z: -1.04, color: '#e2e8f0', r: 13 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
    ],
  },
  {
    id: 'co2',
    formula: 'CO₂',
    iupac: 'Carbon dioxide',
    vietName: 'Carbon dioxide · Thẳng 180°',
    grade: 'L8–11',
    molarMass: '44 g/mol',
    angleInfo: 'Góc O=C=O = 180° (lai hóa sp)',
    irPeak: 'Peak mạnh 2350 cm⁻¹',
    highlight: 'Phân tử đối xứng nên KHÔNG phân cực dù liên kết C=O phân cực; làm đục nước vôi trong.',
    atoms: [
      { el: 'C', x: 0, y: 0, z: 0, color: '#334155', r: 21 },
      { el: 'O', x: -1.6, y: 0, z: 0, color: '#ef4444', r: 20 },
      { el: 'O', x: 1.6, y: 0, z: 0, color: '#ef4444', r: 20 },
    ],
    bonds: [
      { a: 0, b: 1, order: 2 },
      { a: 0, b: 2, order: 2 },
    ],
  },
  {
    id: 'c2h4',
    formula: 'C₂H₄',
    iupac: 'Ethene',
    vietName: 'Ethene (Ethylene) · Phẳng sp²',
    grade: 'L9–11',
    molarMass: '28 g/mol',
    angleInfo: 'Góc 120° · 6 nguyên tử đồng phẳng',
    irPeak: 'Peak 1640 cm⁻¹ (C=C)',
    highlight: 'Làm mất màu nước Bromine ngay nhiệt độ thường; trùng hợp tạo nhựa PE.',
    atoms: [
      { el: 'C', x: -0.85, y: 0, z: 0, color: '#334155', r: 20 },
      { el: 'C', x: 0.85, y: 0, z: 0, color: '#334155', r: 20 },
      { el: 'H', x: -1.65, y: 0.95, z: 0, color: '#e2e8f0', r: 13 },
      { el: 'H', x: -1.65, y: -0.95, z: 0, color: '#e2e8f0', r: 13 },
      { el: 'H', x: 1.65, y: 0.95, z: 0, color: '#e2e8f0', r: 13 },
      { el: 'H', x: 1.65, y: -0.95, z: 0, color: '#e2e8f0', r: 13 },
    ],
    bonds: [
      { a: 0, b: 1, order: 2 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
      { a: 1, b: 4, order: 1 },
      { a: 1, b: 5, order: 1 },
    ],
  },
  {
    id: 'c2h2',
    formula: 'C₂H₂',
    iupac: 'Ethyne',
    vietName: 'Ethyne (Acetylene) · Liên kết ba',
    grade: 'L11',
    molarMass: '26 g/mol',
    angleInfo: 'Thẳng 180° (1σ + 2π)',
    irPeak: 'Peak 2120 cm⁻¹ (C≡C) & 3300 cm⁻¹',
    highlight: 'Tạo kết tủa vàng nhạt Ag₂C₂ với dung dịch AgNO₃/NH₃ (nhận biết ank-1-in!).',
    atoms: [
      { el: 'C', x: -0.75, y: 0, z: 0, color: '#334155', r: 20 },
      { el: 'C', x: 0.75, y: 0, z: 0, color: '#334155', r: 20 },
      { el: 'H', x: -2.0, y: 0, z: 0, color: '#e2e8f0', r: 13 },
      { el: 'H', x: 2.0, y: 0, z: 0, color: '#e2e8f0', r: 13 },
    ],
    bonds: [
      { a: 0, b: 1, order: 3 },
      { a: 0, b: 2, order: 1 },
      { a: 1, b: 3, order: 1 },
    ],
  },
  {
    id: 'c6h6',
    formula: 'C₆H₆',
    iupac: 'Benzene',
    vietName: 'Benzene · Lục giác đều phẳng',
    grade: 'L11',
    molarMass: '78 g/mol',
    angleInfo: 'Góc 120° · Hệ liên hợp π thơm',
    irPeak: '1450–1600 cm⁻¹ (Vòng thơm)',
    highlight: 'Dễ thế (Br₂ khan/FeBr₃), khó cộng, KHÔNG làm mất màu KMnO₄ ở nhiệt độ thường!',
    atoms: [
      ...Array.from({ length: 6 }, (_, i) => ({
        el: 'C',
        x: 1.45 * Math.cos((i * Math.PI) / 3),
        y: 1.45 * Math.sin((i * Math.PI) / 3),
        z: 0,
        color: '#334155',
        r: 17,
      })),
      ...Array.from({ length: 6 }, (_, i) => ({
        el: 'H',
        x: 2.45 * Math.cos((i * Math.PI) / 3),
        y: 2.45 * Math.sin((i * Math.PI) / 3),
        z: 0,
        color: '#e2e8f0',
        r: 11,
      })),
    ],
    bonds: [
      { a: 0, b: 1, order: 2 },
      { a: 1, b: 2, order: 1 },
      { a: 2, b: 3, order: 2 },
      { a: 3, b: 4, order: 1 },
      { a: 4, b: 5, order: 2 },
      { a: 5, b: 0, order: 1 },
      { a: 0, b: 6, order: 1 },
      { a: 1, b: 7, order: 1 },
      { a: 2, b: 8, order: 1 },
      { a: 3, b: 9, order: 1 },
      { a: 4, b: 10, order: 1 },
      { a: 5, b: 11, order: 1 },
    ],
  },
  {
    id: 'c2h5oh',
    formula: 'C₂H₅OH',
    iupac: 'Ethanol',
    vietName: 'Ethanol (Ancol etylic)',
    grade: 'L9–11',
    molarMass: '46 g/mol',
    angleInfo: 'Nhóm chức –OH liên kết C no',
    irPeak: 'Vùng tù rộng 3200–3550 cm⁻¹ (–OH)',
    highlight: 'Tác dụng Na giải phóng H₂; lên men giấm thành CH₃COOH; không tác dụng NaOH.',
    atoms: [
      { el: 'C', x: -1.4, y: -0.25, z: 0, color: '#334155', r: 19 },
      { el: 'C', x: 0, y: 0.35, z: 0, color: '#334155', r: 19 },
      { el: 'O', x: 1.25, y: -0.3, z: 0.15, color: '#ef4444', r: 18 },
      { el: 'H', x: 1.95, y: 0.3, z: 0.2, color: '#e2e8f0', r: 12 },
      { el: 'H', x: -2.1, y: 0.45, z: 0.5, color: '#e2e8f0', r: 12 },
      { el: 'H', x: -1.5, y: -1.1, z: 0.6, color: '#e2e8f0', r: 12 },
      { el: 'H', x: -1.6, y: -0.45, z: -1.0, color: '#e2e8f0', r: 12 },
      { el: 'H', x: 0, y: 1.15, z: 0.75, color: '#e2e8f0', r: 12 },
      { el: 'H', x: 0, y: 1.05, z: -0.8, color: '#e2e8f0', r: 12 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 1, b: 2, order: 1 },
      { a: 2, b: 3, order: 1 },
      { a: 0, b: 4, order: 1 },
      { a: 0, b: 5, order: 1 },
      { a: 0, b: 6, order: 1 },
      { a: 1, b: 7, order: 1 },
      { a: 1, b: 8, order: 1 },
    ],
  },
  {
    id: 'ch3cooh',
    formula: 'CH₃COOH',
    iupac: 'Ethanoic acid (Acetic acid)',
    vietName: 'Axit axetic · Nhóm –COOH',
    grade: 'L9–12',
    molarMass: '60 g/mol',
    angleInfo: 'Nhóm C=O phẳng (120°) + –OH',
    irPeak: 'Peak nhọn 1715 cm⁻¹ (C=O) + vùng rộng 2500–3300 cm⁻¹ (–OH axit)',
    highlight: 'Đầy đủ tính chất axit yếu: làm quỳ hóa đỏ, sủi bọt CO₂ với CaCO₃/NaHCO₃, tạo ester.',
    atoms: [
      { el: 'C', x: -1.45, y: 0, z: 0, color: '#334155', r: 19 },
      { el: 'C', x: 0.15, y: 0, z: 0, color: '#334155', r: 19 },
      { el: 'O', x: 0.9, y: 1.15, z: 0, color: '#ef4444', r: 18 },
      { el: 'O', x: 0.9, y: -1.15, z: 0, color: '#ef4444', r: 18 },
      { el: 'H', x: 1.9, y: -0.95, z: 0, color: '#e2e8f0', r: 12 },
      { el: 'H', x: -1.9, y: 0.95, z: 0.4, color: '#e2e8f0', r: 12 },
      { el: 'H', x: -1.9, y: -0.85, z: 0.55, color: '#e2e8f0', r: 12 },
      { el: 'H', x: -1.8, y: -0.1, z: -1.0, color: '#e2e8f0', r: 12 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 1, b: 2, order: 2 },
      { a: 1, b: 3, order: 1 },
      { a: 3, b: 4, order: 1 },
      { a: 0, b: 5, order: 1 },
      { a: 0, b: 6, order: 1 },
      { a: 0, b: 7, order: 1 },
    ],
  },
  {
    id: 'ester',
    formula: 'CH₃COOC₂H₅',
    iupac: 'Ethyl acetate',
    vietName: 'Ester mùi sơn móng tay / trái cây',
    grade: 'L12',
    molarMass: '88 g/mol',
    angleInfo: 'Nhóm chức Ester –COO–',
    irPeak: 'Peak nhọn 1740 cm⁻¹ (C=O), KHÔNG có peak –OH!',
    highlight: 'Không tan trong nước, nổi lên trên mặt nước; thủy phân trong NaOH (xà phòng hóa) 1 chiều.',
    atoms: [
      { el: 'C', x: -2.0, y: 0.1, z: 0, color: '#334155', r: 17 },
      { el: 'C', x: -0.65, y: 0.1, z: 0, color: '#334155', r: 17 },
      { el: 'O', x: -0.1, y: 1.25, z: 0, color: '#ef4444', r: 16 },
      { el: 'O', x: 0.2, y: -0.85, z: 0, color: '#ef4444', r: 16 },
      { el: 'C', x: 1.5, y: -0.5, z: 0.15, color: '#334155', r: 17 },
      { el: 'C', x: 2.35, y: 0.55, z: -0.25, color: '#334155', r: 17 },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 1, b: 2, order: 2 },
      { a: 1, b: 3, order: 1 },
      { a: 3, b: 4, order: 1 },
      { a: 4, b: 5, order: 1 },
    ],
  },
]

interface ReactionPreset {
  id: string
  title: string
  grade: string
  equation: string
  liquidStart: string
  liquidEnd: string
  bubbles?: string
  precipitate?: { color: string; label: string }
  mirror?: boolean
  phenomenon: string
  examTip: string
}

const REACTIONS: ReactionPreset[] = [
  {
    id: 'na-h2o',
    title: 'Na + H₂O (có Phenolphthalein)',
    grade: 'L8–12',
    equation: '2Na + 2H₂O → 2NaOH + H₂↑',
    liquidStart: '#e0f2fe',
    liquidEnd: '#f472b6',
    bubbles: '#ffffff',
    phenomenon: 'Mẩu Na chạy tròn trên mặt nước, sủi bọt khí H₂ không màu, dung dịch hóa HỒNG cánh sen!',
    examTip: 'Nhận biết kim loại kiềm (Li, Na, K) + kiểm tra môi trường bazơ (pH > 7).',
  },
  {
    id: 'fe-cuso4',
    title: 'Đinh sắt Fe + dung dịch CuSO₄',
    grade: 'L9–12',
    equation: 'Fe + CuSO₄ → FeSO₄ + Cu↓',
    liquidStart: '#0284c7',
    liquidEnd: '#86efac',
    precipitate: { color: '#c2410c', label: 'Lớp đồng (Cu) màu đỏ bám vào sắt' },
    phenomenon: 'Dung dịch xanh lam (Cu²⁺) nhạt dần sang xanh nhạt (Fe²⁺), lớp kim loại đỏ đồng bám ngoài đinh sắt.',
    examTip: 'Δm_tăng = m_Cu bám − m_Fe tan = (64 − 56)·n = 8n (mẹo giải siêu tốc 10 giây!).',
  },
  {
    id: 'bacl2-h2so4',
    title: 'BaCl₂ + H₂SO₄ (Nhận biết SO₄²⁻)',
    grade: 'L9–12',
    equation: 'BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl',
    liquidStart: '#f1f5f9',
    liquidEnd: '#e2e8f0',
    precipitate: { color: '#ffffff', label: 'Kết tủa trắng bền BaSO₄' },
    phenomenon: 'Xuất hiện ngay kết tủa trắng dày đặc BaSO₄, KHÔNG tan trong axit mạnh HCl/HNO₃.',
    examTip: 'Thuốc thử kinh điển nhận biết gốc sulfate (SO₄²⁻) trong mọi đề kiểm tra!',
  },
  {
    id: 'agno3-nacl',
    title: 'AgNO₃ + NaCl (Nhận biết Cl⁻)',
    grade: 'L9–11',
    equation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃',
    liquidStart: '#f8fafc',
    liquidEnd: '#e2e8f0',
    precipitate: { color: '#f8fafc', label: 'Kết tủa trắng AgCl (hóa đen ngoài sáng)' },
    phenomenon: 'Tạo kết tủa trắng dạng keo AgCl; AgBr vàng nhạt; AgI vàng đậm.',
    examTip: 'Thứ tự màu kết tủa bạc halide: AgF (tan) · AgCl (trắng) · AgBr (vàng nhạt) · AgI (vàng đậm).',
  },
  {
    id: 'acid-nahco3',
    title: 'Giấm CH₃COOH + Baking Soda NaHCO₃',
    grade: 'L8–12',
    equation: 'CH₃COOH + NaHCO₃ → CH₃COONa + CO₂↑ + H₂O',
    liquidStart: '#fef9c3',
    liquidEnd: '#fef08a',
    bubbles: '#94a3b8',
    phenomenon: 'Sủi bọt khí CO₂ mãnh liệt làm sủi bọt trắng khắp cốc thí nghiệm!',
    examTip: 'Dùng NaHCO₃/CaCO₃ để phân biệt Axit carboxylic với Alcohol & Phenol (Phenol không sủi bọt!).',
  },
  {
    id: 'cu-hno3',
    title: 'Đồng Cu + HNO₃ đặc (Phản ứng Oxi hóa–Khử)',
    grade: 'L10–12',
    equation: 'Cu + 4HNO₃(đặc) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O',
    liquidStart: '#f1f5f9',
    liquidEnd: '#0ea5e9',
    bubbles: '#b45309',
    phenomenon: 'Dung dịch chuyển xanh lam, bay ra khí màu NÂU ĐỎ (NO₂) mùi hắc!',
    examTip: 'Cu không tan trong HCl/H₂SO₄ loãng nhưng tan mạnh trong HNO₃ & H₂SO₄ đặc nóng.',
  },
  {
    id: 'silver-mirror',
    title: 'Glucose + AgNO₃/NH₃ (Tráng gương)',
    grade: 'L12',
    equation: 'CH₂OH[CHOH]₄CHO + 2[Ag(NH₃)₂]OH → ... + 2Ag↓',
    liquidStart: '#f1f5f9',
    liquidEnd: '#cbd5e1',
    mirror: true,
    phenomenon: 'Thành ống nghiệm phủ lớp BẠC (Ag) sáng bóng soi gương được!',
    examTip: 'Tỉ lệ: 1 Glucose → 2 Ag; 1 Fructose → 2 Ag (trong môi trường kiềm); 1 HCHO → 4 Ag!',
  },
]

interface ElementItem {
  z: number
  sym: string
  name: string
  mass: number
  group: string
  config: string
  valence: string
  cat: 'nonmetal' | 'alkali' | 'alkaline' | 'transition' | 'halogen' | 'noble' | 'metal'
}

const ELEMENTS: ElementItem[] = [
  { z: 1, sym: 'H', name: 'Hydrogen', mass: 1, group: 'IA', config: '1s¹', valence: 'I', cat: 'nonmetal' },
  { z: 2, sym: 'He', name: 'Helium', mass: 4, group: 'VIIIA', config: '1s²', valence: '0', cat: 'noble' },
  { z: 3, sym: 'Li', name: 'Lithium', mass: 7, group: 'IA', config: '[He] 2s¹', valence: 'I', cat: 'alkali' },
  { z: 4, sym: 'Be', name: 'Beryllium', mass: 9, group: 'IIA', config: '[He] 2s²', valence: 'II', cat: 'alkaline' },
  { z: 6, sym: 'C', name: 'Carbon', mass: 12, group: 'IVA', config: '[He] 2s²2p²', valence: 'II, IV', cat: 'nonmetal' },
  { z: 7, sym: 'N', name: 'Nitrogen', mass: 14, group: 'VA', config: '[He] 2s²2p³', valence: 'III, V', cat: 'nonmetal' },
  { z: 8, sym: 'O', name: 'Oxygen', mass: 16, group: 'VIA', config: '[He] 2s²2p⁴', valence: 'II', cat: 'nonmetal' },
  { z: 9, sym: 'F', name: 'Fluorine', mass: 19, group: 'VIIA', config: '[He] 2s²2p⁵', valence: 'I', cat: 'halogen' },
  { z: 10, sym: 'Ne', name: 'Neon', mass: 20, group: 'VIIIA', config: '[He] 2s²2p⁶', valence: '0', cat: 'noble' },
  { z: 11, sym: 'Na', name: 'Sodium', mass: 23, group: 'IA', config: '[Ne] 3s¹', valence: 'I', cat: 'alkali' },
  { z: 12, sym: 'Mg', name: 'Magnesium', mass: 24, group: 'IIA', config: '[Ne] 3s²', valence: 'II', cat: 'alkaline' },
  { z: 13, sym: 'Al', name: 'Aluminium', mass: 27, group: 'IIIA', config: '[Ne] 3s²3p¹', valence: 'III', cat: 'metal' },
  { z: 14, sym: 'Si', name: 'Silicon', mass: 28, group: 'IVA', config: '[Ne] 3s²3p²', valence: 'IV', cat: 'nonmetal' },
  { z: 15, sym: 'P', name: 'Phosphorus', mass: 31, group: 'VA', config: '[Ne] 3s²3p³', valence: 'III, V', cat: 'nonmetal' },
  { z: 16, sym: 'S', name: 'Sulfur', mass: 32, group: 'VIA', config: '[Ne] 3s²3p⁴', valence: 'II, IV, VI', cat: 'nonmetal' },
  { z: 17, sym: 'Cl', name: 'Chlorine', mass: 35.5, group: 'VIIA', config: '[Ne] 3s²3p⁵', valence: 'I, III, V, VII', cat: 'halogen' },
  { z: 18, sym: 'Ar', name: 'Argon', mass: 40, group: 'VIIIA', config: '[Ne] 3s²3p⁶', valence: '0', cat: 'noble' },
  { z: 19, sym: 'K', name: 'Potassium', mass: 39, group: 'IA', config: '[Ar] 4s¹', valence: 'I', cat: 'alkali' },
  { z: 20, sym: 'Ca', name: 'Calcium', mass: 40, group: 'IIA', config: '[Ar] 4s²', valence: 'II', cat: 'alkaline' },
  { z: 24, sym: 'Cr', name: 'Chromium', mass: 52, group: 'VIB', config: '[Ar] 3d⁵4s¹', valence: 'II, III, VI', cat: 'transition' },
  { z: 25, sym: 'Mn', name: 'Manganese', mass: 55, group: 'VIIB', config: '[Ar] 3d⁵4s²', valence: 'II, IV, VII', cat: 'transition' },
  { z: 26, sym: 'Fe', name: 'Iron', mass: 56, group: 'VIIIB', config: '[Ar] 3d⁶4s²', valence: 'II, III', cat: 'transition' },
  { z: 29, sym: 'Cu', name: 'Copper', mass: 64, group: 'IB', config: '[Ar] 3d¹⁰4s¹', valence: 'I, II', cat: 'transition' },
  { z: 30, sym: 'Zn', name: 'Zinc', mass: 65, group: 'IIB', config: '[Ar] 3d¹⁰4s²', valence: 'II', cat: 'transition' },
  { z: 35, sym: 'Br', name: 'Bromine', mass: 80, group: 'VIIA', config: '[Ar] 3d¹⁰4s²4p⁵', valence: 'I', cat: 'halogen' },
  { z: 47, sym: 'Ag', name: 'Silver', mass: 108, group: 'IB', config: '[Kr] 4d¹⁰5s¹', valence: 'I', cat: 'transition' },
  { z: 53, sym: 'I', name: 'Iodine', mass: 127, group: 'VIIA', config: '[Kr] 4d¹⁰5s²5p⁵', valence: 'I', cat: 'halogen' },
  { z: 56, sym: 'Ba', name: 'Barium', mass: 137, group: 'IIA', config: '[Xe] 6s²', valence: 'II', cat: 'alkaline' },
  { z: 79, sym: 'Au', name: 'Gold', mass: 197, group: 'IB', config: '[Xe] 4f¹⁴5d¹⁰6s¹', valence: 'I, III', cat: 'transition' },
  { z: 82, sym: 'Pb', name: 'Lead', mass: 207, group: 'IVA', config: '[Xe] 4f¹⁴5d¹⁰6s²6p²', valence: 'II, IV', cat: 'metal' },
]

const CAT_COLORS: Record<ElementItem['cat'], string> = {
  nonmetal: 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-200',
  alkali: 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-200',
  alkaline: 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-200',
  transition: 'bg-sky-50 border-sky-200 text-sky-800 dark:bg-sky-950/50 dark:border-sky-800 dark:text-sky-200',
  halogen: 'bg-violet-50 border-violet-200 text-violet-800 dark:bg-violet-950/50 dark:border-violet-800 dark:text-violet-200',
  noble: 'bg-indigo-50 border-indigo-200 text-indigo-800 dark:bg-indigo-950/50 dark:border-indigo-800 dark:text-indigo-200',
  metal: 'bg-slate-100 border-slate-300 text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200',
}

function speakEnglish(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'en-US'
    utter.rate = 0.9
    window.speechSynthesis.speak(utter)
  } catch {
    // ignore speech errors in headless browsers
  }
}

export function ChemistryLab() {
  const [tab, setTab] = useState<ChemTab>('molecules3d')
  const [molId, setMolId] = useState<string>('ch4')
  const [autoSpin, setAutoSpin] = useState(true)
  const [rxnId, setRxnId] = useState<string>('na-h2o')
  const [rxnProgress, setRxnProgress] = useState(0) // 0..100
  const [rxnRunning, setRxnRunning] = useState(true)
  const [rxnMoles, setRxnMoles] = useState(0.2) // free mol input for stoichiometry
  const [phVal, setPhVal] = useState(7)
  const [selectedEl, setSelectedEl] = useState<ElementItem>(ELEMENTS[9]) // Na

  const mol = MOLECULES.find((m) => m.id === molId) ?? MOLECULES[0]
  const rxn = REACTIONS.find((r) => r.id === rxnId) ?? REACTIONS[0]

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rotRef = useRef({ yaw: 0.55, pitch: 0.35 })
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 })

  // 3D Molecule Renderer
  useEffect(() => {
    if (tab !== 'molecules3d') return
    let raf = 0

    const draw = () => {
      if (autoSpin && !dragRef.current.active) {
        rotRef.current.yaw += 0.011
      }
      const canvas = canvasRef.current
      if (!canvas) {
        raf = requestAnimationFrame(draw)
        return
      }
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        raf = requestAnimationFrame(draw)
        return
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = canvas.clientWidth || 640
      const H = canvas.clientHeight || 380
      if (canvas.width !== Math.floor(W * dpr) || canvas.height !== Math.floor(H * dpr)) {
        canvas.width = Math.floor(W * dpr)
        canvas.height = Math.floor(H * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isDark = document.documentElement.classList.contains('dark')
      ctx.fillStyle = isDark ? '#090d16' : '#f8fafc'
      ctx.fillRect(0, 0, W, H)

      const { yaw, pitch } = rotRef.current
      const cy = Math.cos(yaw)
      const sy = Math.sin(yaw)
      const cp = Math.cos(pitch)
      const sp = Math.sin(pitch)
      const scale = Math.min(W, H) * 0.21

      const projected = mol.atoms.map((a, idx) => {
        const x1 = a.x * cy - a.z * sy
        const z1 = a.x * sy + a.z * cy
        const y2 = a.y * cp - z1 * sp
        const z2 = a.y * sp + z1 * cp
        const persp = 5.5 / (5.5 - z2)
        return {
          idx,
          ...a,
          sx: W * 0.5 + x1 * scale * persp,
          sy: H * 0.5 - y2 * scale * persp,
          zDepth: z2,
          sr: a.r * persp,
        }
      })

      // Draw bonds first
      for (const bond of mol.bonds) {
        const p1 = projected[bond.a]
        const p2 = projected[bond.b]
        if (!p1 || !p2) continue
        const dx = p2.sx - p1.sx
        const dy = p2.sy - p1.sy
        const len = Math.hypot(dx, dy) || 1
        const nx = -dy / len
        const ny = dx / len
        const offsets = bond.order === 1 ? [0] : bond.order === 2 ? [-4, 4] : [-6, 0, 6]

        ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'
        ctx.lineWidth = bond.order === 1 ? 4.5 : 3
        for (const off of offsets) {
          ctx.beginPath()
          ctx.moveTo(p1.sx + nx * off, p1.sy + ny * off)
          ctx.lineTo(p2.sx + nx * off, p2.sy + ny * off)
          ctx.stroke()
        }
      }

      // Sort atoms back-to-front (painter's algorithm)
      const sorted = [...projected].sort((a, b) => a.zDepth - b.zDepth)
      for (const a of sorted) {
        const g = ctx.createRadialGradient(
          a.sx - a.sr * 0.35,
          a.sy - a.sr * 0.35,
          a.sr * 0.1,
          a.sx,
          a.sy,
          a.sr
        )
        g.addColorStop(0, '#ffffff')
        g.addColorStop(0.35, a.color)
        g.addColorStop(1, '#0f172a')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(a.sx, a.sy, a.sr, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = a.el === 'H' ? '#0f172a' : '#ffffff'
        ctx.font = `bold ${Math.max(10, Math.round(a.sr * 0.72))}px sans-serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(a.el, a.sx, a.sy)
      }

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b'
      ctx.font = '11px sans-serif'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      ctx.fillText('✋ Kéo chuột / ngón tay để xoay phân tử 3D tự do 360°', 14, H - 14)

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [tab, mol, autoSpin])

  // Reaction progress ticker
  useEffect(() => {
    if (tab !== 'reactions' || !rxnRunning) return
    const timer = setInterval(() => {
      setRxnProgress((p) => (p >= 100 ? 100 : p + 4))
    }, 80)
    return () => clearInterval(timer)
  }, [tab, rxnRunning])

  const triggerReaction = (id: string) => {
    setRxnId(id)
    setRxnProgress(0)
    setRxnRunning(true)
  }

  const phColor =
    phVal <= 2
      ? '#dc2626'
      : phVal <= 4
      ? '#f97316'
      : phVal <= 6
      ? '#eab308'
      : phVal === 7
      ? '#22c55e'
      : phVal <= 9
      ? '#06b6d4'
      : phVal <= 11
      ? '#2563eb'
      : '#7c3aed'

  const phLabel =
    phVal < 7
      ? 'Môi trường AXIT (Quỳ tím hóa ĐỎ · [H⁺] > 10⁻⁷)'
      : phVal === 7
      ? 'Môi trường TRUNG TÍNH (Nước cất · NaCl)'
      : 'Môi trường BAZƠ (Quỳ hóa XANH · Phenolphthalein hóa HỒNG)'

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'molecules3d' as const, label: 'Phân tử 3D (10 chất · Xoay 360°)', icon: Atom },
          { id: 'reactions' as const, label: 'Pha chế & 7 Phản ứng + Thang pH', icon: FlaskConical },
          { id: 'ir_spectrum' as const, label: '📈 Trạm Phổ IR + Quiz (L12)', icon: Activity },
          { id: 'titration' as const, label: '💧 Đường Cong Chuẩn Độ pH', icon: Droplets },
          { id: 'periodic' as const, label: 'Bảng Tuần Hoàn + Loa IUPAC', icon: Beaker },
        ].map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition',
                tab === item.id
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              )}
            >
              <Icon className="h-3.5 w-3.5" /> {item.label}
            </button>
          )
        })}
      </div>

      {tab === 'molecules3d' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {MOLECULES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMolId(m.id)}
                    className={cn(
                      'rounded-lg px-2.5 py-1 text-xs font-bold transition',
                      molId === m.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    )}
                  >
                    {m.formula}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setAutoSpin((v) => !v)}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                {autoSpin ? 'Dừng xoay' : 'Tự xoay'}
              </button>
            </div>

            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                dragRef.current = { active: true, x: e.clientX, y: e.clientY }
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.active) return
                const dx = e.clientX - dragRef.current.x
                const dy = e.clientY - dragRef.current.y
                dragRef.current = { active: true, x: e.clientX, y: e.clientY }
                rotRef.current.yaw += dx * 0.012
                rotRef.current.pitch = Math.max(-1.4, Math.min(1.4, rotRef.current.pitch + dy * 0.012))
              }}
              onPointerUp={() => {
                dragRef.current.active = false
              }}
              className="h-[340px] w-full cursor-grab rounded-xl border border-slate-200 active:cursor-grabbing dark:border-slate-800 sm:h-[400px]"
            />
          </div>

          <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {mol.grade} · M = {mol.molarMass}
                </span>
                <h3 className="mt-1.5 text-xl font-black text-slate-900 dark:text-white">
                  {mol.formula} · {mol.iupac}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{mol.vietName}</p>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(mol.iupac.split('(')[0])}
                className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-700"
                title="Nghe phát âm IUPAC chuẩn"
              >
                <Volume2 className="h-4 w-4" /> Đọc
              </button>
            </div>

            <div className="space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
              <p><strong>📐 Cấu trúc không gian:</strong> {mol.angleInfo}</p>
              <p><strong>📈 Phổ hồng ngoại (IR):</strong> {mol.irPeak}</p>
              <p><strong>🎯 Trọng tâm đi thi:</strong> {mol.highlight}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'reactions' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {REACTIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => triggerReaction(r.id)}
                className={cn(
                  'w-full rounded-xl border p-3 text-left transition',
                  rxnId === r.id
                    ? 'border-emerald-500 bg-emerald-50/90 shadow-sm dark:border-emerald-700 dark:bg-emerald-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-slate-900 dark:text-white">{r.title}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {r.grade}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">{r.equation}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Animated Virtual Beaker */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-900 dark:text-white">{rxn.title}</h3>
                <button
                  type="button"
                  onClick={() => triggerReaction(rxn.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  {rxnProgress < 100 ? <Play className="h-3.5 w-3.5" /> : <RotateCcw className="h-3.5 w-3.5" />}
                  Pha chế lại ({rxnProgress}%)
                </button>
              </div>

              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <svg viewBox="0 0 180 200" className="h-48 w-44 shrink-0">
                  {/* Beaker glass */}
                  <path d="M 38 24 L 38 168 Q 38 184 54 184 L 126 184 Q 142 184 142 168 L 142 24" fill="none" stroke="currentColor" strokeWidth="4" className="text-slate-400" />
                  {/* Liquid */}
                  <path
                    d="M 41 82 L 41 167 Q 41 180 54 180 L 126 180 Q 139 180 139 167 L 139 82 Z"
                    fill={rxnProgress > 35 ? rxn.liquidEnd : rxn.liquidStart}
                    opacity="0.88"
                    style={{ transition: 'fill 0.7s ease' }}
                  />
                  {/* Silver Mirror inner sheen */}
                  {rxn.mirror && rxnProgress > 40 && (
                    <path
                      d="M 42 84 L 42 167 Q 42 179 54 179 L 126 179 Q 138 179 138 167 L 138 84"
                      fill="none"
                      stroke="#f8fafc"
                      strokeWidth="6"
                      opacity={rxnProgress / 100}
                    />
                  )}
                  {/* Precipitate */}
                  {rxn.precipitate && rxnProgress > 30 && (
                    <rect
                      x="44"
                      y={180 - Math.min(28, (rxnProgress - 25) * 0.36)}
                      width="92"
                      height={Math.min(28, (rxnProgress - 25) * 0.36)}
                      rx="6"
                      fill={rxn.precipitate.color}
                      stroke="#94a3b8"
                      strokeWidth="1"
                    />
                  )}
                  {/* Bubbles */}
                  {rxn.bubbles && rxnProgress > 10 &&
                    [58, 76, 94, 112, 124].map((bx, i) => (
                      <circle
                        key={bx}
                        cx={bx}
                        cy={165 - ((rxnProgress * 1.4 + i * 23) % 85)}
                        r={3 + (i % 3)}
                        fill={rxn.bubbles}
                        opacity="0.85"
                      />
                    ))}
                  {/* Tick marks */}
                  <line x1="40" y1="100" x2="54" y2="100" stroke="#64748b" strokeWidth="1.5" />
                  <line x1="40" y1="130" x2="54" y2="130" stroke="#64748b" strokeWidth="1.5" />
                  <line x1="40" y1="160" x2="54" y2="160" stroke="#64748b" strokeWidth="1.5" />
                </svg>

                <div className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
                  <div className="rounded-xl bg-slate-900 px-3 py-2 font-mono text-xs font-bold text-emerald-300">
                    {rxn.equation}
                  </div>
                  <p><strong>👀 Hiện tượng quan sát:</strong> {rxn.phenomenon}</p>
                  <p className="rounded-xl bg-amber-50 p-2.5 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    <strong>🔥 Mẹo thi nhanh:</strong> {rxn.examTip}
                  </p>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5 dark:border-emerald-900 dark:bg-emerald-950/30 space-y-1.5">
                    <NumericParamControl
                      label="Tự nhập số mol chất phản ứng n"
                      value={rxnMoles}
                      onChange={setRxnMoles}
                      sliderMin={0.05}
                      sliderMax={2}
                      step={0.05}
                      unit="mol"
                      minHard={0.001}
                      accentClass="accent-emerald-600"
                      valueColorClass="text-emerald-700 dark:text-emerald-300"
                    />
                    <p className="text-[11px] font-semibold text-emerald-900 dark:text-emerald-200">
                      📊 Tự động quy đổi: <strong>V khí (đkc 24,79 L/mol) = {(rxnMoles * (rxn.id === 'na-h2o' ? 0.5 : rxn.id === 'cu-hno3' ? 2 : 1) * 24.79).toFixed(2)} L</strong> · <strong>Số phân tử = {(rxnMoles * 6.022).toFixed(2)}×10²³</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive pH Meter with Free Decimal & [H+] Calculation */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-900 dark:text-white">🧪 Thang Đo pH Tự Do &amp; Tính [H⁺] / [OH⁻]</span>
                <span className="rounded-full px-3 py-0.5 text-xs font-black text-white" style={{ backgroundColor: phColor }}>
                  pH = {phVal.toFixed(2)}
                </span>
              </div>
              <NumericParamControl
                label="Nhập pH bất kỳ (0 → 14, hỗ trợ số lẻ)"
                value={phVal}
                onChange={(v) => setPhVal(Math.max(0, Math.min(14, v)))}
                sliderMin={0}
                sliderMax={14}
                step={0.1}
                minHard={0}
                accentClass="accent-emerald-600"
                valueColorClass="text-emerald-700 dark:text-emerald-300"
              />
              <div className="h-2.5 w-full rounded-full bg-gradient-to-r from-red-600 via-green-500 to-violet-700" />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-200">{phLabel}</span>
                <span className="font-mono text-[11px] font-bold text-sky-700 dark:text-sky-300">
                  [H⁺] = {Math.pow(10, -phVal).toExponential(2)} M · pOH = {(14 - phVal).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'ir_spectrum' && <IrSpectrumLab />}
      {tab === 'titration' && <TitrationCurveLab />}

      {tab === 'periodic' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8 grid grid-cols-5 gap-2 sm:grid-cols-6">
            {ELEMENTS.map((el) => (
              <button
                key={el.z}
                type="button"
                onClick={() => setSelectedEl(el)}
                className={cn(
                  'rounded-xl border p-2 text-left transition hover:scale-[1.03]',
                  CAT_COLORS[el.cat],
                  selectedEl.z === el.z && 'ring-2 ring-sky-500 ring-offset-1 dark:ring-offset-slate-900'
                )}
              >
                <div className="flex items-center justify-between text-[10px] font-bold opacity-80">
                  <span>{el.z}</span>
                  <span>{el.mass}</span>
                </div>
                <div className="text-lg font-black leading-tight">{el.sym}</div>
                <div className="truncate text-[10px] font-medium">{el.name}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-600">Z = {selectedEl.z} · Nhóm {selectedEl.group}</span>
                <h3 className="text-3xl font-black text-slate-900 dark:text-white">
                  {selectedEl.sym} <span className="text-lg font-bold text-slate-500">({selectedEl.name})</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(selectedEl.name)}
                className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-700"
              >
                <Volume2 className="h-4 w-4" /> Đọc IUPAC
              </button>
            </div>
            <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
              <p>• Nguyên tử khối M = <strong>{selectedEl.mass} g/mol</strong></p>
              <p>• Cấu hình electron: <strong className="font-mono">{selectedEl.config}</strong></p>
              <p>• Hóa trị thường gặp: <strong>{selectedEl.valence}</strong></p>
              <p className="pt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
                💡 Theo SGK GDPT 2018 mới, tên nguyên tố dùng chuẩn tiếng Anh IUPAC (Sodium, Potassium, Iron, Copper...).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
