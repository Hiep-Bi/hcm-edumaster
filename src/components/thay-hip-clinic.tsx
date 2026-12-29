'use client'

import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Compass,
  FlaskConical,
  Lightbulb,
  Repeat,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react'
import { MathText } from '@/components/math-text'
import {
  BioClinicTab,
  EnglishClinicTab,
  VanClinicTab,
} from '@/components/thay-hip-clinic-extra-tabs'
import { cn } from '@/lib/utils'

export type ThayHipClinicTab = 'toan' | 'vat_li' | 'hoa_hoc' | 'sinh_hoc' | 'van' | 'anh'

// ==================== TAB 1 DATA: TOÁN HÌNH & PHƯƠNG PHÁP THẾ ====================

interface GeoReflexItem {
  id: string
  signal: string
  painPoint: string
  useRule: string
  whyHere: string
  miniFormula: string
}

const GEO_REFLEXES: GeoReflexItem[] = [
  {
    id: 'tgnt',
    signal: '1. Thấy 2 góc 90° cùng nhìn 1 đoạn thẳng (hoặc 2 góc đối tổng 180°)',
    painPoint: 'Học sinh nhìn hình nhiều nét bị rối, không biết chọn 4 đỉnh nào để chứng minh Tứ giác nội tiếp.',
    useRule: 'Dùng ngay: Dấu hiệu 2 góc vuông cùng nhìn 1 cạnh (hoặc tổng 2 góc đối = $180^\\circ$)',
    whyHere: 'Khi tứ giác $ABCD$ nội tiếp được đường tròn, ta mở khóa ngay "kho góc bằng nhau" (2 góc nội tiếp cùng chắn 1 cung) để làm bước đệm cho câu b, câu c!',
    miniFormula: '$\\widehat{AMB} = \\widehat{ANB} = 90^\\circ \\implies AMNB$ nội tiếp đường tròn đường kính $AB$.',
  },
  {
    id: 'tich',
    signal: '2. Đề bắt chứng minh đẳng thức tích: $MA \\cdot MB = MC \\cdot MD$ hoặc $MA^2 = MB \\cdot MC$',
    painPoint: 'Nhiều bạn loay hoay đo hoặc tính độ dài từng đoạn rồi nhân lại → bế tắc hoàn toàn!',
    useRule: 'Dùng ngay: Đảo ngược thành tỉ số $\\dfrac{MA}{MC} = \\dfrac{MD}{MB}$ → ghép 2 Tam giác đồng dạng (g.g)',
    whyHere: 'Lấy tử trái ghép tử phải ($\\triangle MAD$) và mẫu trái ghép mẫu phải ($\\triangle MCB$), tìm 1 góc chung + 1 cặp góc nội tiếp cùng chắn 1 cung là xong, rồi **nhân chéo** lại ra đúng tích đề hỏi!',
    miniFormula: '$\\triangle MAD \\sim \\triangle MCB \\;(\\text{g.g}) \\implies \\dfrac{MA}{MC} = \\dfrac{MD}{MB} \\xrightarrow{\\text{Nhân chéo}} MA\\cdot MB = MC\\cdot MD$.',
  },
  {
    id: 'tructam',
    signal: '3. Thấy Trực tâm $H$ + Trung điểm $M$ của cạnh $BC$ (Bài 7 TS10 TP.HCM)',
    painPoint: 'Câu c hình học lớp 9 (1,0 điểm phân loại) bị bí vì nhìn không ra 3 điểm thẳng hàng $H, M, K$.',
    useRule: 'Dùng ngay: Phản xạ kẻ đường kính $AK$ của $(O)$ → chứng minh $BHCK$ là Hình bình hành!',
    whyHere: 'Vì $\\widehat{ABK} = \\widehat{ACK} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn) nên $BK \\parallel CH$ và $CK \\parallel BH$. Hình bình hành $BHCK$ có $M$ là trung điểm $BC \\implies M$ cũng là trung điểm $HK \\implies H, M, K$ thẳng hàng!',
    miniFormula: 'Kẻ đường kính $AK \\implies BHCK$ là HBH $\\implies M$ là trung điểm $HK$ và $OM = \\dfrac{1}{2}AH$.',
  },
  {
    id: 'tieptuyen',
    signal: '4. Thấy Tiếp tuyến $MA$ (tại $A$) cắt cát tuyến $MBC$ của $(O)$',
    painPoint: 'Quên góc tạo bởi tia tiếp tuyến và dây cung bằng góc nội tiếp cùng chắn cung đó.',
    useRule: 'Dùng ngay: $OA \\perp MA$ (góc vuông $90^\\circ$) + $\\widehat{MAB} = \\widehat{MCA}$ (cùng chắn cung $AB$)',
    whyHere: 'Tạo ngay cặp $\\triangle MAB \\sim \\triangle MCA$ (g.g) ⇒ $MA^2 = MB \\cdot MC$. Còn nếu có 2 tiếp tuyến $MA, MB$ thì $OM \\perp AB$ tại trung điểm $H$ → áp dụng Hệ thức lượng $MA^2 = MH \\cdot MO$!',
    miniFormula: '$MA^2 = MB \\cdot MC = MH \\cdot MO \\implies MB \\cdot MC = MH \\cdot MO$ (suy ra $BHOC$ nội tiếp!).',
  },
  {
    id: 'hinhkhoi',
    signal: '5. Hình học thực tế 3D: Trụ – Nón – Cầu (Bài 5 TS10 TP.HCM)',
    painPoint: 'Sai oan vì đề cho ĐƯỜNG KÍNH $d$ mà thế thẳng làm bán kính $R$, hoặc quên chia $3$ ở hình Nón!',
    useRule: 'Dùng ngay: Tóm tắt cột 3 số $(R = d/2,\\; h,\\; l)$ + Quy tắc "Có đỉnh nhọn thì chia 3"',
    whyHere: 'Ghi $R = d/2$ ra đầu dòng triệt tiêu 90% lỗi bấm máy sai; thiếu đường sinh $l$ thì dùng Pytago $l^2 = h^2 + R^2$ ngay tại chỗ.',
    miniFormula: '$V_{\\text{trụ}} = \\pi R^2 h \\quad ; \\quad V_{\\text{nón}} = \\dfrac{1}{3}\\pi R^2 h \\quad ; \\quad V_{\\text{cầu}} = \\dfrac{4}{3}\\pi R^3$.',
  },
]

const MATH_SUB_PATTERNS = [
  {
    title: 'Parabol $(P)$ & Đường thẳng $(d)$',
    why: 'Khử biến $y$ bằng cách **thế $y$ của $(d)$ bằng $y$ của $(P)$**!',
    flow: '$y = ax^2$ và $y = mx + n \\xrightarrow{\\text{Thế } y = y} ax^2 - mx - n = 0$',
  },
  {
    title: 'Viète hạ bậc biểu thức khó',
    why: 'Thấy $x_1^2$ đứng lẻ → **thế $x_1^2 = -bx_1 - c$** từ PT gốc!',
    flow: '$x_1^2 - 5x_1 + 3 = 0 \\implies x_1^2 = 5x_1 - 3 \\xrightarrow{\\text{Thế vào đề}} \\text{Gom về } S, P$',
  },
  {
    title: 'Hệ PT & Toán thực tế 2 ẩn',
    why: 'Rút $y$ từ PT dễ nhất → **thế vào** PT còn lại để còn đúng 1 ẩn $x$!',
    flow: '$x + y = 50 \\implies y = 50 - x \\xrightarrow{\\text{Thế vào } 2x+3y=120} 2x + 3(50-x) = 120$',
  },
  {
    title: 'Đặt ẩn phụ (Mũ / Log / Hàm hợp)',
    why: 'Cụm lặp lại cồng kềnh → **thế cả cụm bằng $t$** (nhớ điều kiện $t$)!',
    flow: '$4^x - 5\\cdot 2^x + 4 = 0 \\xrightarrow{\\text{Đặt } t = 2^x \\,(t>0)} t^2 - 5t + 4 = 0$',
  },
]

// ==================== TAB 2 DATA: VẬT LÍ NHÂN CHÉO – CHIA NGANG & THẾ ====================

interface CrossFormulaTarget {
  symbol: string
  label: string
  resultLatex: string
  crossStep: string
  exampleLatex: string
}

interface CrossFormulaItem {
  id: string
  name: string
  subjectTag: string
  baseLatex: string
  fractionLatex: string
  targets: CrossFormulaTarget[]
}

const CROSS_FORMULAS: CrossFormulaItem[] = [
  {
    id: 'ohm',
    name: 'Định luật Ôm (Điện học)',
    subjectTag: 'Lý 9 · 11',
    baseLatex: '$I = \\dfrac{U}{R}$',
    fractionLatex: '$\\dfrac{I}{1} = \\dfrac{U}{R}$',
    targets: [
      {
        symbol: 'U',
        label: 'Tìm hiệu điện thế U',
        resultLatex: '$U = I \\cdot R$',
        crossStep: 'Nhân 2 đại lượng nằm CHÉO nhau là $I$ và $R$, chia cho $1$.',
        exampleLatex: 'Cho $I = 2\\text{ A},\\; R = 6\\,\\Omega \\implies U = 2 \\times 6 = 12\\text{ V}$.',
      },
      {
        symbol: 'R',
        label: 'Tìm điện trở R',
        resultLatex: '$R = \\dfrac{U}{I}$',
        crossStep: 'Nhân chéo $1 \\cdot U$, rồi chia ngang cho $I$ (số nằm chéo với $R$).',
        exampleLatex: 'Cho $U = 12\\text{ V},\\; I = 0{,}5\\text{ A} \\implies R = \\dfrac{12}{0{,}5} = 24\\,\\Omega$.',
      },
      {
        symbol: 'I',
        label: 'Tìm cường độ dòng điện I',
        resultLatex: '$I = \\dfrac{U}{R}$',
        crossStep: 'Giữ nguyên công thức gốc: lấy $U$ chia $R$.',
        exampleLatex: 'Cho $U = 24\\text{ V},\\; R = 8\\,\\Omega \\implies I = \\dfrac{24}{8} = 3\\text{ A}$.',
      },
    ],
  },
  {
    id: 'velocity',
    name: 'Chuyển động đều (v, s, t)',
    subjectTag: 'Lý 7 · 10 & Toán',
    baseLatex: '$v = \\dfrac{s}{t}$',
    fractionLatex: '$\\dfrac{v}{1} = \\dfrac{s}{t}$',
    targets: [
      {
        symbol: 's',
        label: 'Tìm quãng đường s',
        resultLatex: '$s = v \\cdot t$',
        crossStep: 'Nhân chéo $v$ với $t$, chia $1$.',
        exampleLatex: 'Cho $v = 40\\text{ km/h},\\; t = 1{,}5\\text{ h} \\implies s = 40 \\times 1{,}5 = 60\\text{ km}$.',
      },
      {
        symbol: 't',
        label: 'Tìm thời gian t',
        resultLatex: '$t = \\dfrac{s}{v}$',
        crossStep: 'Nhân chéo $1 \\cdot s$, chia ngang cho $v$.',
        exampleLatex: 'Cho $s = 120\\text{ km},\\; v = 60\\text{ km/h} \\implies t = \\dfrac{120}{60} = 2\\text{ giờ}$.',
      },
      {
        symbol: 'v',
        label: 'Tìm vận tốc v',
        resultLatex: '$v = \\dfrac{s}{t}$',
        crossStep: 'Công thức gốc: quãng đường chia thời gian.',
        exampleLatex: 'Cho $s = 90\\text{ m},\\; t = 6\\text{ s} \\implies v = \\dfrac{90}{6} = 15\\text{ m/s}$.',
      },
    ],
  },
  {
    id: 'heat',
    name: 'Nhiệt lượng thu vào / tỏa ra',
    subjectTag: 'Lý 8 · 12',
    baseLatex: '$Q = m \\cdot c \\cdot \\Delta t$',
    fractionLatex: '$\\dfrac{Q}{1} = \\dfrac{m \\cdot c \\cdot \\Delta t}{1}$',
    targets: [
      {
        symbol: 'm',
        label: 'Tìm khối lượng m',
        resultLatex: '$m = \\dfrac{Q}{c \\cdot \\Delta t}$',
        crossStep: 'Muốn rút $m$: lấy $Q$ chia hết cho cụm $(c \\cdot \\Delta t)$ đứng dính với $m$!',
        exampleLatex: 'Cho $Q = 84\\,000\\text{ J},\\; c = 4200,\\; \\Delta t = 10^\\circ\\text{C} \\implies m = \\dfrac{84000}{4200 \\times 10} = 2\\text{ kg}$.',
      },
      {
        symbol: 'Δt',
        label: 'Tìm độ tăng nhiệt độ Δt',
        resultLatex: '$\\Delta t = \\dfrac{Q}{m \\cdot c}$',
        crossStep: 'Muốn rút $\\Delta t$: lấy $Q$ chia hết cho cụm $(m \\cdot c)$ đứng cạnh nó!',
        exampleLatex: 'Cho $Q = 42\\,000\\text{ J},\\; m = 0{,}5\\text{ kg},\\; c = 4200 \\implies \\Delta t = 20^\\circ\\text{C}$.',
      },
      {
        symbol: 'c',
        label: 'Tìm nhiệt dung riêng c',
        resultLatex: '$c = \\dfrac{Q}{m \\cdot \\Delta t}$',
        crossStep: 'Lấy $Q$ chia cho cụm $(m \\cdot \\Delta t)$ còn lại.',
        exampleLatex: 'Cho $Q = 3800\\text{ J},\\; m = 1\\text{ kg},\\; \\Delta t = 10^\\circ\\text{C} \\implies c = 380\\text{ J/(kg.K)}$ (Đồng).',
      },
    ],
  },
  {
    id: 'gas',
    name: 'Khí lí tưởng (Trạng thái khí)',
    subjectTag: 'Lý 12 (CT mới)',
    baseLatex: '$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$',
    fractionLatex: '$\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}$',
    targets: [
      {
        symbol: 'V₂',
        label: 'Tìm thể tích sau V₂',
        resultLatex: '$V_2 = \\dfrac{p_1 \\cdot V_1 \\cdot T_2}{T_1 \\cdot p_2}$',
        crossStep: 'Nhân hết đường chéo chứa $p_1 V_1$ và $T_2$, rồi chia cho cụm $(T_1 \\cdot p_2)$ đi cùng $V_2$!',
        exampleLatex: 'Đẳng nhiệt ($T_1 = T_2$ gạch bỏ): $p_1 = 2\\text{ atm},\\; V_1 = 6\\text{ L},\\; p_2 = 3\\text{ atm} \\implies V_2 = \\dfrac{2\\times 6}{3} = 4\\text{ L}$.',
      },
      {
        symbol: 'p₂',
        label: 'Tìm áp suất sau p₂',
        resultLatex: '$p_2 = \\dfrac{p_1 \\cdot V_1 \\cdot T_2}{T_1 \\cdot V_2}$',
        crossStep: 'Nhân chéo $p_1 V_1 \\cdot T_2$, chia cho cụm còn lại $(T_1 \\cdot V_2)$.',
        exampleLatex: 'Nhớ đổi $T = t(^\\circ\\text{C}) + 273$ trước khi thay vào!',
      },
      {
        symbol: 'T₂',
        label: 'Tìm nhiệt độ Kelvin T₂',
        resultLatex: '$T_2 = \\dfrac{p_2 \\cdot V_2 \\cdot T_1}{p_1 \\cdot V_1}$',
        crossStep: 'Nhân chéo $T_1 \\cdot (p_2 V_2)$, chia cho cụm chéo với $T_2$ là $(p_1 V_1)$.',
        exampleLatex: 'Ra $T_2$ (Kelvin) rồi trừ $273$ nếu đề hỏi độ C ($t_2 = T_2 - 273$).',
      },
    ],
  },
  {
    id: 'wave',
    name: 'Bước sóng & Tần số (λ, v, f)',
    subjectTag: 'Lý 11 · 12',
    baseLatex: '$\\lambda = \\dfrac{v}{f}$',
    fractionLatex: '$\\dfrac{\\lambda}{1} = \\dfrac{v}{f}$',
    targets: [
      {
        symbol: 'v',
        label: 'Tìm tốc độ sóng v',
        resultLatex: '$v = \\lambda \\cdot f$',
        crossStep: 'Nhân chéo $\\lambda$ với $f$, chia $1$.',
        exampleLatex: 'Cho $\\lambda = 0{,}5\\text{ m},\\; f = 20\\text{ Hz} \\implies v = 0{,}5 \\times 20 = 10\\text{ m/s}$.',
      },
      {
        symbol: 'f',
        label: 'Tìm tần số f',
        resultLatex: '$f = \\dfrac{v}{\\lambda}$',
        crossStep: 'Nhân chéo $1 \\cdot v$, chia ngang cho $\\lambda$.',
        exampleLatex: 'Cho $v = 340\\text{ m/s},\\; \\lambda = 0{,}68\\text{ m} \\implies f = 500\\text{ Hz}$.',
      },
      {
        symbol: 'λ',
        label: 'Tìm bước sóng λ',
        resultLatex: '$\\lambda = \\dfrac{v}{f} = v \\cdot T$',
        crossStep: 'Dùng thẳng công thức gốc $v/f$ (hoặc thế $1/f = T$).',
        exampleLatex: 'Cho $v = 2\\text{ m/s},\\; f = 4\\text{ Hz} \\implies \\lambda = 0{,}5\\text{ m}$.',
      },
    ],
  },
  {
    id: 'mol',
    name: 'Số mol Hóa học (n, m, M)',
    subjectTag: 'KHTN 8 · Hóa 10–12',
    baseLatex: '$n = \\dfrac{m}{M}$',
    fractionLatex: '$\\dfrac{n}{1} = \\dfrac{m}{M}$',
    targets: [
      {
        symbol: 'm',
        label: 'Tìm khối lượng m (gam)',
        resultLatex: '$m = n \\cdot M$',
        crossStep: 'Nhân chéo số mol $n$ với khối lượng mol $M$.',
        exampleLatex: 'Cho $n = 0{,}2\\text{ mol NaOH}\\;(M=40) \\implies m = 0{,}2 \\times 40 = 8\\text{ g}$.',
      },
      {
        symbol: 'M',
        label: 'Tìm phân tử khối M',
        resultLatex: '$M = \\dfrac{m}{n}$',
        crossStep: 'Nhân chéo $1 \\cdot m$, chia ngang cho $n$ → ra ngay tên chất!',
        exampleLatex: 'Cho $m = 9{,}2\\text{ g},\\; n = 0{,}2\\text{ mol} \\implies M = 46$ (Ethanol $\\text{C}_2\\text{H}_5\\text{OH}$!).',
      },
      {
        symbol: 'n',
        label: 'Tìm số mol n',
        resultLatex: '$n = \\dfrac{m}{M}$',
        crossStep: 'Lấy khối lượng $m$ chia phân tử khối $M$.',
        exampleLatex: 'Cho $m = 10\\text{ g CaCO}_3\\;(M=100) \\implies n = 0{,}1\\text{ mol}$.',
      },
    ],
  },
]

const PHYSICS_SUB_CHAINS = [
  {
    title: 'Điện học: Không cần thuộc vẹt $P = U^2/R$ hay $P = I^2 R$!',
    base: 'Chỉ nhớ 2 gốc: $P = U \\cdot I$ và $I = \\dfrac{U}{R}$',
    step: 'Đề không cho $I$ → **Thế $I = \\dfrac{U}{R}$ vào $P$** $\\implies P = U \\cdot \\dfrac{U}{R} = \\dfrac{U^2}{R}$!',
    alt: 'Đề không cho $U$ → **Thế $U = I \\cdot R$ vào $P$** $\\implies P = (I\\cdot R)\\cdot I = I^2 R$!',
  },
  {
    title: 'Đun nước bằng ấm điện (Gộp Nhiệt + Điện)',
    base: 'Gốc 1: $Q_{\\text{tỏa}} = P \\cdot t$  ·  Gốc 2: $Q_{\\text{thu}} = m \\cdot c \\cdot \\Delta t$',
    step: 'Bỏ qua hao phí ($H=100\\%$) → **Thế $Q_{\\text{tỏa}} = Q_{\\text{thu}}$**: $P \\cdot t = m \\cdot c \\cdot \\Delta t$',
    alt: 'Nhân chéo – chia ngang tìm thời gian đun sôi: $t = \\dfrac{m \\cdot c \\cdot \\Delta t}{P}$!',
  },
  {
    title: 'Dao động & Sóng: Đổi qua lại giữa $T, f, \\omega$',
    base: 'Gốc: $\\lambda = v \\cdot T$ và $T = \\dfrac{1}{f} = \\dfrac{2\\pi}{\\omega}$',
    step: 'Đề cho $f$ → **Thế $T = \\dfrac{1}{f}$** ra $\\lambda = \\dfrac{v}{f}$; cho $\\omega$ → **Thế $T = \\dfrac{2\\pi}{\\omega}$**!',
    alt: 'Không bao giờ bị loạn công thức khi đề đổi dữ kiện từ chu kì $T$ sang tần số góc $\\omega$!',
  },
]

// ==================== TAB 3 DATA: HÓA HỌC — TÊN IUPAC, CÁCH ĐỌC, CTPT & CTCT ====================

interface CarbonStem {
  n: number
  mnemonic: string
  stem: string
  phoneticPrefix: string
}

const CARBON_STEMS: CarbonStem[] = [
  { n: 1, mnemonic: 'Mẹ', stem: 'Meth', phoneticPrefix: 'Mê' },
  { n: 2, mnemonic: 'Em', stem: 'Eth', phoneticPrefix: 'Ê' },
  { n: 3, mnemonic: 'Phải', stem: 'Prop', phoneticPrefix: 'Prô' },
  { n: 4, mnemonic: 'Bón', stem: 'But', phoneticPrefix: 'Bu' },
  { n: 5, mnemonic: 'Phân', stem: 'Pent', phoneticPrefix: 'Pen' },
  { n: 6, mnemonic: 'Hóa', stem: 'Hex', phoneticPrefix: 'Hếch' },
  { n: 7, mnemonic: 'Học', stem: 'Hept', phoneticPrefix: 'Hép' },
  { n: 8, mnemonic: 'Ở', stem: 'Oct', phoneticPrefix: 'Óc' },
  { n: 9, mnemonic: 'Ngoài', stem: 'Non', phoneticPrefix: 'Nôn' },
  { n: 10, mnemonic: 'Đồng', stem: 'Dec', phoneticPrefix: 'Đếch' },
]

type ChemFamilyId = 'alkane' | 'alkene' | 'alkyne' | 'alcohol' | 'aldehyde' | 'acid' | 'ester'

const CHEM_FAMILIES: Array<{
  id: ChemFamilyId
  label: string
  suffix: string
  minC: number
  groupHint: string
  examTrait: string
}> = [
  {
    id: 'alkane',
    label: 'Alkane (No)',
    suffix: '-ane',
    minC: 1,
    groupHint: 'Chỉ có liên kết đơn C–C · Công thức $C_nH_{2n+2}$',
    examTrait: 'Tham gia phản ứng THẾ với $Cl_2$ (ánh sáng), KHÔNG làm mất màu nước $Br_2$.',
  },
  {
    id: 'alkene',
    label: 'Alkene (1 nối đôi)',
    suffix: '-ene',
    minC: 2,
    groupHint: 'Có 1 nối đôi C=C · Công thức $C_nH_{2n}$ ($n \\ge 2$)',
    examTrait: 'Làm mất màu nước Bromine ($Br_2$) & thuốc tím $KMnO_4$; trùng hợp tạo nhựa PE/PP.',
  },
  {
    id: 'alkyne',
    label: 'Alkyne (1 nối ba)',
    suffix: '-yne',
    minC: 2,
    groupHint: 'Có 1 nối ba C≡C · Công thức $C_nH_{2n-2}$ ($n \\ge 2$)',
    examTrait: 'Alkyne có nối ba đầu mạch (Alk-1-yne) tạo KẾT TỦA VÀNG với $AgNO_3/NH_3$!',
  },
  {
    id: 'alcohol',
    label: 'Alcohol (–OH)',
    suffix: '-ol',
    minC: 1,
    groupHint: 'Gắn nhóm hydroxyl –OH · Công thức $C_nH_{2n+1}OH$',
    examTrait: 'Tác dụng kim loại kiềm ($Na, K$) giải phóng khí $H_2\\uparrow$; không làm đổi màu quỳ tím.',
  },
  {
    id: 'aldehyde',
    label: 'Aldehyde (–CHO)',
    suffix: '-al',
    minC: 1,
    groupHint: 'Có nhóm chức –CHO · Công thức $C_{n-1}H_{2n-1}CHO$',
    examTrait: 'Tráng bạc ($AgNO_3/NH_3$) tạo $2Ag\\downarrow$ (riêng HCHO tạo tận $4Ag\\downarrow$!).',
  },
  {
    id: 'acid',
    label: 'Carboxylic acid (–COOH)',
    suffix: '-oic acid',
    minC: 1,
    groupHint: 'Có nhóm –COOH · Đếm CẢ chữ C trong nhóm –COOH!',
    examTrait: 'Làm quỳ tím hóa ĐỎ; tác dụng $NaOH, Na_2CO_3$ (sủi bọt $CO_2\\uparrow$); ester hóa với Alcohol.',
  },
  {
    id: 'ester',
    label: 'Ester (–COO–)',
    suffix: '-yl ...oate',
    minC: 2,
    groupHint: 'Đọc NGƯỢC từ đuôi $R\'$ trước rồi mới đọc gốc acid $RCOO$!',
    examTrait: 'Thủy phân trong $NaOH$ (xà phòng hóa) tạo muối + alcohol; mùi thơm trái cây (dầu chuối, hoa nhài).',
  },
]

const SUB_DIGITS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
}

function toSub(n: number): string {
  if (n <= 1) return ''
  return String(n)
    .split('')
    .map((d) => SUB_DIGITS[d] || d)
    .join('')
}

function buildOrganicCompound(nRaw: number, family: ChemFamilyId) {
  const famMeta = CHEM_FAMILIES.find((f) => f.id === family)!
  const n = Math.max(nRaw, famMeta.minC)
  const stemObj = CARBON_STEMS.find((c) => c.n === n) || CARBON_STEMS[1]
  const stem = stemObj.stem
  const p = stemObj.phoneticPrefix

  const makeAlkylChain = (cCount: number) => {
    if (cCount <= 0) return 'H'
    if (cCount === 1) return 'CH₃'
    if (cCount === 2) return 'CH₃–CH₂'
    if (cCount === 3) return 'CH₃–CH₂–CH₂'
    return `CH₃–(CH₂)${toSub(cCount - 2)}–CH₂`
  }

  if (family === 'alkane') {
    const h = 2 * n + 2
    const struct =
      n === 1
        ? 'CH₄'
        : n === 2
          ? 'CH₃–CH₃'
          : n === 3
            ? 'CH₃–CH₂–CH₃'
            : `CH₃–(CH₂)${toSub(n - 2)}–CH₃`
    return {
      n,
      iupac: `${stem}ane`,
      phonetic: `${p}-than${n >= 3 ? '' : ''}`.replace('Prô-than', 'Prô-pan').replace('Bu-than', 'Bu-tan').replace('Pen-than', 'Pen-tan').replace('Hếch-than', 'Hếch-xan').replace('Hép-than', 'Hép-tan').replace('Óc-than', 'Óc-tan').replace('Nôn-than', 'Nô-nan').replace('Đếch-than', 'Đê-can'),
      ctpt: `C${toSub(n)}H${toSub(h)}`,
      ctct: struct,
      buildRule: `Gốc ${n}C ("${stemObj.mnemonic}" = ${stem}-) + đuôi "-ane" (liên kết đơn).`,
      molarMass: 12 * n + h,
      famMeta,
    }
  }

  if (family === 'alkene') {
    const h = 2 * n
    const struct =
      n === 2
        ? 'CH₂=CH₂'
        : n === 3
          ? 'CH₂=CH–CH₃'
          : `CH₂=CH–(CH₂)${toSub(n - 3)}–CH₃`
    const name = n >= 4 ? `${stem}-1-ene` : `${stem}ene`
    const phonMap: Record<number, string> = {
      2: 'Ê-then (Etilen)',
      3: 'Prô-pen',
      4: 'Bu-1-en',
      5: 'Pen-1-en',
      6: 'Hếch-1-en',
      7: 'Hép-1-en',
      8: 'Óc-1-en',
      9: 'Nô-1-en',
      10: 'Đê-1-en',
    }
    return {
      n,
      iupac: name,
      phonetic: phonMap[n] || `${p}-en`,
      ctpt: `C${toSub(n)}H${toSub(h)}`,
      ctct: struct,
      buildRule: `Gốc ${n}C (${stem}-) + vị trí nối đôi (nếu ≥ 4C) + đuôi "-ene".`,
      molarMass: 12 * n + h,
      famMeta,
    }
  }

  if (family === 'alkyne') {
    const h = 2 * n - 2
    const struct =
      n === 2
        ? 'CH≡CH'
        : n === 3
          ? 'CH≡C–CH₃'
          : `CH≡C–(CH₂)${toSub(n - 3)}–CH₃`
    const name = n >= 4 ? `${stem}-1-yne` : `${stem}yne`
    const phonMap: Record<number, string> = {
      2: 'Ê-thai (Axetilen)',
      3: 'Prô-pai',
      4: 'Bu-1-ai',
      5: 'Pen-1-ai',
      6: 'Hếch-1-ai',
      7: 'Hép-1-ai',
      8: 'Óc-1-ai',
      9: 'Nô-1-ai',
      10: 'Đê-1-ai',
    }
    return {
      n,
      iupac: name,
      phonetic: phonMap[n] || `${p}-ai`,
      ctpt: `C${toSub(n)}H${toSub(h)}`,
      ctct: struct,
      buildRule: `Gốc ${n}C (${stem}-) + vị trí nối ba (nếu ≥ 4C) + đuôi "-yne" (đọc "ai").`,
      molarMass: 12 * n + h,
      famMeta,
    }
  }

  if (family === 'alcohol') {
    const h = 2 * n + 2
    const name = n >= 3 ? `${stem}an-1-ol` : `${stem}anol`
    const phonMap: Record<number, string> = {
      1: 'Mê-tha-non',
      2: 'Ê-tha-non',
      3: 'Prô-pan-1-on',
      4: 'Bu-tan-1-on',
      5: 'Pen-tan-1-on',
      6: 'Hếch-xan-1-on',
      7: 'Hép-tan-1-on',
      8: 'Óc-tan-1-on',
      9: 'Nô-nan-1-on',
      10: 'Đê-can-1-on',
    }
    return {
      n,
      iupac: name,
      phonetic: phonMap[n] || `${p}-an-ol`,
      ctpt: `C${toSub(n)}H${toSub(h)}O`,
      ctct: `${makeAlkylChain(n)}–OH`,
      buildRule: `Tên Alkane (${stem}ane) bỏ chữ "e" + gắn đuôi "-ol" (nhóm –OH).`,
      molarMass: 12 * n + h + 16,
      famMeta,
    }
  }

  if (family === 'aldehyde') {
    const h = 2 * n
    const name = `${stem}anal`
    const phonMap: Record<number, string> = {
      1: 'Mê-tha-nan (Fomandehit)',
      2: 'Ê-tha-nan (Axetandehit)',
      3: 'Prô-pa-nan',
      4: 'Bu-ta-nan',
      5: 'Pen-ta-nan',
      6: 'Hếch-xa-nan',
      7: 'Hép-ta-nan',
      8: 'Óc-ta-nan',
      9: 'Nô-na-nan',
      10: 'Đê-ca-nan',
    }
    return {
      n,
      iupac: name,
      phonetic: phonMap[n] || `${p}-a-nan`,
      ctpt: `C${toSub(n)}H${toSub(h)}O`,
      ctct: `${makeAlkylChain(n - 1)}–CHO`,
      buildRule: `Đếm ĐỦ cả 1C ở nhóm –CHO → tên Alkane bỏ "e" + đuôi "-al"!`,
      molarMass: 12 * n + h + 16,
      famMeta,
    }
  }

  if (family === 'acid') {
    const h = 2 * n
    const name = `${stem}anoic acid`
    const phonMap: Record<number, string> = {
      1: 'Mê-tha-nô-ích A-xít (Formic)',
      2: 'Ê-tha-nô-ích A-xít (Acetic)',
      3: 'Prô-pa-nô-ích A-xít',
      4: 'Bu-ta-nô-ích A-xít',
      5: 'Pen-ta-nô-ích A-xít',
      6: 'Hếch-xa-nô-ích A-xít',
      7: 'Hép-ta-nô-ích A-xít',
      8: 'Óc-ta-nô-ích A-xít',
      9: 'Nô-na-nô-ích A-xít',
      10: 'Đê-ca-nô-ích A-xít',
    }
    return {
      n,
      iupac: name,
      phonetic: phonMap[n] || `${p}-a-nô-ích A-xít`,
      ctpt: `C${toSub(n)}H${toSub(h)}O₂`,
      ctct: `${makeAlkylChain(n - 1)}–COOH`,
      buildRule: `Đếm ĐỦ cả C trong –COOH (${n}C = ${stem}-) + đuôi "-anoic acid"!`,
      molarMass: 12 * n + h + 32,
      famMeta,
    }
  }

  // Ester: split n carbons into acid part (nAcid) + alcohol part (nAlc)
  // n = 2 -> Methyl methanoate (HCOOCH3); n = 3 -> Methyl ethanoate (CH3COOCH3); n >= 4 -> Ethyl ...oate!
  const nAlc = n <= 3 ? 1 : 2
  const nAcid = Math.max(1, n - nAlc)
  const alcStem = CARBON_STEMS.find((c) => c.n === nAlc)!.stem
  const acidStem = CARBON_STEMS.find((c) => c.n === nAcid)!.stem
  const h = 2 * n
  const alcChain = nAlc === 1 ? 'CH₃' : 'C₂H₅'
  const acidLeft = nAcid === 1 ? 'H' : makeAlkylChain(nAcid - 1)
  const commonAlias =
    n === 2
      ? ' (Methyl formate)'
      : n === 3
        ? ' (Methyl acetate)'
        : n === 4
          ? ' (Ethyl acetate)'
          : ''

  return {
    n,
    iupac: `${alcStem}yl ${acidStem.toLowerCase()}anoate${commonAlias}`,
    phonetic: `${nAlc === 1 ? 'Mê-tin' : 'Ê-tin'} ${acidStem === 'Meth' ? 'Mê-tha-nô-át' : acidStem === 'Eth' ? 'Ê-tha-nô-át (A-xê-tát)' : `${CARBON_STEMS[nAcid - 1].phoneticPrefix}-a-nô-át`}`,
    ctpt: `C${toSub(n)}H${toSub(h)}O₂`,
    ctct: `${acidLeft}–COO–${alcChain}`,
    buildRule: `Cắt đôi ngay chỗ –COO–|${alcChain}: đọc đuôi ${alcChain} (${alcStem}yl) TRƯỚC + đầu ${acidLeft}–COO (${acidStem.toLowerCase()}anoate) SAU!`,
    molarMass: 12 * n + h + 32,
    famMeta,
  }
}

const INORGANIC_IUPAC_CARDS = [
  { sym: 'Na', m: 23, name: 'Sodium', old: 'Natri', phonetic: 'Sâu-đi-ầm', tip: 'Kí hiệu Na lấy từ tiếng Latin Natrium.' },
  { sym: 'K', m: 39, name: 'Potassium', old: 'Kali', phonetic: 'Pơ-tát-xi-ầm', tip: 'Nhớ "K" = Kalium, tên tiếng Anh là Potassium.' },
  { sym: 'Fe', m: 56, name: 'Iron', old: 'Sắt', phonetic: 'Ai-ơn', tip: 'Nhớ Iron Man = Người Sắt (Fe = 56).' },
  { sym: 'Cu', m: 64, name: 'Copper', old: 'Đồng', phonetic: 'Cóp-pơ', tip: 'Muối Cu²⁺ luôn có màu xanh lam đặc trưng.' },
  { sym: 'Ag', m: 108, name: 'Silver', old: 'Bạc', phonetic: 'Xiu-vơ', tip: 'Phản ứng tráng bạc ra Ag (M = 108).' },
  { sym: 'Hg', m: 201, name: 'Mercury', old: 'Thủy ngân', phonetic: 'Mơ-kiu-ri', tip: 'Kim loại duy nhất ở thể LỎNG ở điều kiện thường.' },
  { sym: 'S', m: 32, name: 'Sulfur', old: 'Lưu huỳnh', phonetic: 'Sân-phơ', tip: 'Axit H₂SO₄ đọc là Sulfuric acid.' },
  { sym: 'P', m: 31, name: 'Phosphorus', old: 'Photpho', phonetic: 'Phót-pho-rớt', tip: 'Có trong phân lân & xương.' },
  { sym: 'Al', m: 27, name: 'Aluminium', old: 'Nhôm', phonetic: 'A-lu-mi-ni-ầm', tip: 'Kim loại nhẹ, tan được trong cả acid lẫn NaOH!' },
  { sym: 'Ca', m: 40, name: 'Calcium', old: 'Canxi', phonetic: 'Can-xi-ầm', tip: 'CaCO₃ (đá vôi) có M = 100 siêu dễ nhớ.' },
]

export function ThayHipClinic({
  initialTab = 'toan',
}: {
  initialTab?: ThayHipClinicTab
}) {
  const [activeTab, setActiveTab] = useState<ThayHipClinicTab>(initialTab)
  useEffect(() => {
    setActiveTab(initialTab)
  }, [initialTab])
  const [selectedGeoId, setSelectedGeoId] = useState<string>(GEO_REFLEXES[0].id)
  const [selectedFormulaId, setSelectedFormulaId] = useState<string>(CROSS_FORMULAS[0].id)
  const [selectedTargetIdx, setSelectedTargetIdx] = useState<number>(0)
  const [carbonCount, setCarbonCount] = useState<number>(2)
  const [chemFamily, setChemFamily] = useState<ChemFamilyId>('ester')
  const [speakingText, setSpeakingText] = useState<string | null>(null)

  const speakEnglish = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const clean = text.replace(/\([^)]*\)/g, '').trim()
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(clean)
    utter.lang = 'en-US'
    utter.rate = 0.88
    utter.onstart = () => setSpeakingText(text)
    utter.onend = () => setSpeakingText(null)
    window.speechSynthesis.speak(utter)
  }

  const activeGeo = GEO_REFLEXES.find((g) => g.id === selectedGeoId) || GEO_REFLEXES[0]
  const activeFormula = CROSS_FORMULAS.find((f) => f.id === selectedFormulaId) || CROSS_FORMULAS[0]
  const activeTarget = activeFormula.targets[selectedTargetIdx] || activeFormula.targets[0]
  const builtChem = buildOrganicCompound(carbonCount, chemFamily)

  return (
    <section className="rounded-3xl border-2 border-amber-300/90 bg-gradient-to-br from-amber-50/80 via-white to-blue-50/70 p-4 shadow-sm sm:p-6 dark:border-amber-800/80 dark:from-amber-950/30 dark:via-slate-900 dark:to-blue-950/30">
      {/* Header */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              ĐẶC SẢN PHƯƠNG PHÁP THẦY HỊP
            </span>
            <span className="rounded-full border border-amber-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-300">
              Trị tận gốc điểm đau ĐỦ 6 MÔN · Lớp 1 → 12
            </span>
          </div>
          <h2 className="mt-2 text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl dark:text-white">
            Hiểu Rõ &ldquo;Chỗ Này Dùng Gì · Tại Sao?&rdquo; — Toàn Bộ Các Môn!
          </h2>
        </div>

        {/* 6 Core Subject Tabs */}
        <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-2xs sm:grid-cols-6 dark:border-slate-700 dark:bg-slate-900">
          {(
            [
              { id: 'toan', label: '📐 Toán', sub: 'Hình & Thế' },
              { id: 'vat_li', label: '⚡ Vật lí', sub: 'Nhân chéo' },
              { id: 'hoa_hoc', label: '🧪 Hóa học', sub: 'Tên & CTCT' },
              { id: 'sinh_hoc', label: '🧬 Sinh học', sub: 'DNA & Phả hệ' },
              { id: 'van', label: '✍️ Văn · TV', sub: '3 Ý & P-A-S-R' },
              { id: 'anh', label: '🇬🇧 Tiếng Anh', sub: 'Word Form' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={cn(
                'rounded-xl px-2 py-1.5 text-center transition-all',
                activeTab === t.id
                  ? 'bg-slate-950 text-white shadow-xs dark:bg-blue-600'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
              )}
            >
              <div className="text-xs font-extrabold">{t.label}</div>
              <div className={cn('text-[10px] font-medium', activeTab === t.id ? 'text-slate-300 dark:text-blue-100' : 'text-slate-400')}>
                {t.sub}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ==================== TAB 1: TOÁN HÌNH HỌC, TÓM TẮT & THẾ ==================== */}
      {activeTab === 'toan' && (
        <div className="mt-5 space-y-5">
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left: 5 Geometry Reflex Buttons */}
            <div className="space-y-2 lg:col-span-5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                <Compass className="h-4 w-4 text-blue-600" />
                Chọn dấu hiệu trong đề Hình → Xem ngay &ldquo;Dùng gì &amp; Tại sao?&rdquo;
              </div>
              {GEO_REFLEXES.map((item) => {
                const active = item.id === activeGeo.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedGeoId(item.id)}
                    className={cn(
                      'w-full rounded-2xl border p-3 text-left text-xs font-bold transition-all',
                      active
                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
                    )}
                  >
                    <MathText text={item.signal} />
                  </button>
                )
              })}
            </div>

            {/* Right: Deep Explanation Card */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-200 bg-white p-4 shadow-xs sm:p-5 lg:col-span-7 dark:border-blue-900/70 dark:bg-slate-900">
              <div className="space-y-3">
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-900 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200">
                  <div className="font-extrabold text-rose-700 dark:text-rose-300">
                    🎯 Điểm đau học sinh hay bí:
                  </div>
                  <div className="mt-1 leading-relaxed">
                    <MathText text={activeGeo.painPoint} />
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200">
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-300">
                    ⚡ Chỗ này dùng công thức / phản xạ gì?
                  </div>
                  <div className="mt-1 font-bold leading-relaxed">
                    <MathText text={activeGeo.useRule} />
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3 text-xs text-slate-800 dark:border-blue-900/70 dark:bg-blue-950/30 dark:text-slate-200">
                  <div className="font-extrabold text-blue-700 dark:text-blue-300">
                    🧠 Tại sao dùng ngay chỗ này?
                  </div>
                  <div className="mt-1 leading-relaxed">
                    <MathText text={activeGeo.whyHere} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs font-bold text-indigo-950 dark:border-indigo-900/70 dark:bg-indigo-950/40 dark:text-indigo-200">
                <span className="mr-1.5 text-[11px] font-extrabold text-indigo-600 uppercase dark:text-indigo-400">
                  Công thức chốt:
                </span>
                <MathText text={activeGeo.miniFormula} />
              </div>
            </div>
          </div>

          {/* Math Substitution ("Thế cái này bằng cái kia") Strip */}
          <div className="rounded-2xl border border-violet-200/90 bg-white p-4 dark:border-violet-900/70 dark:bg-slate-900">
            <div className="mb-3 flex items-center gap-2 text-xs font-extrabold text-violet-800 dark:text-violet-300">
              <Repeat className="h-4 w-4" />
              Bí kíp Toán Đại số Thầy Hịp: Tư duy &ldquo;Thế cái này bằng cái kia&rdquo; (4 dạng ăn điểm tuyệt đối)
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {MATH_SUB_PATTERNS.map((pat) => (
                <div
                  key={pat.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/70"
                >
                  <div className="font-extrabold text-slate-900 dark:text-white">
                    <MathText text={pat.title} />
                  </div>
                  <div className="mt-1 text-slate-600 dark:text-slate-300">
                    <MathText text={pat.why} />
                  </div>
                  <div className="mt-2 rounded-lg bg-violet-50 px-2.5 py-1.5 font-semibold text-violet-900 dark:bg-violet-950/60 dark:text-violet-200">
                    <MathText text={pat.flow} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: VẬT LÍ — NHÂN CHÉO CHIA NGANG & THẾ ==================== */}
      {activeTab === 'vat_li' && (
        <div className="mt-5 space-y-5">
          {/* Interactive Formula Rearranger */}
          <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-xs sm:p-5 dark:border-amber-900/70 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800 sm:text-sm dark:text-amber-300">
                <Zap className="h-4 w-4" />
                Máy Rút Ẩn &ldquo;Nhân Chéo – Chia Ngang&rdquo; (Bấm chọn công thức &amp; đại lượng cần tìm!)
              </div>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                Thuộc 1 công thức gốc → Suy ra TẤT CẢ
              </span>
            </div>

            {/* Step 1: Pick Formula */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {CROSS_FORMULAS.map((f) => {
                const active = f.id === activeFormula.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setSelectedFormulaId(f.id)
                      setSelectedTargetIdx(0)
                    }}
                    className={cn(
                      'rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                      active
                        ? 'border-amber-600 bg-amber-600 text-white shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200',
                    )}
                  >
                    {f.name}
                    <span className="ml-1.5 text-[10px] opacity-80">({f.subjectTag})</span>
                  </button>
                )
              })}
            </div>

            {/* Step 2: Interactive Visual Rearranger Stage */}
            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/80">
                <div className="text-[11px] font-extrabold tracking-wide text-slate-500 uppercase">
                  1. Viết công thức gốc dạng phân số:
                </div>
                <div className="flex items-center justify-center gap-3 rounded-xl border border-amber-200 bg-white py-3 text-base font-extrabold text-slate-900 dark:border-amber-900 dark:bg-slate-900 dark:text-white">
                  <MathText text={activeFormula.baseLatex} />
                  <ArrowRight className="h-4 w-4 text-amber-500" />
                  <span className="text-amber-700 dark:text-amber-400">
                    <MathText text={activeFormula.fractionLatex} />
                  </span>
                </div>

                <div className="text-[11px] font-extrabold tracking-wide text-slate-500 uppercase">
                  2. Đề bài bắt tìm đại lượng nào? Bấm chọn:
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeFormula.targets.map((tg, idx) => (
                    <button
                      key={tg.symbol}
                      type="button"
                      onClick={() => setSelectedTargetIdx(idx)}
                      className={cn(
                        'flex-1 rounded-xl border px-3 py-2 text-xs font-extrabold transition-all',
                        selectedTargetIdx === idx
                          ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                          : 'border-slate-300 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
                      )}
                    >
                      Tìm {tg.symbol}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/40 p-4 lg:col-span-7 dark:border-blue-900/70 dark:bg-blue-950/30">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-blue-900 dark:text-blue-200">
                    ✅ Kết quả rút ẩn ({activeTarget.label}):
                  </span>
                  <span className="rounded-xl bg-blue-600 px-3.5 py-1.5 text-sm font-extrabold text-white shadow-xs">
                    <MathText text={activeTarget.resultLatex} />
                  </span>
                </div>

                <div className="rounded-xl border border-amber-200 bg-white p-3 text-xs leading-relaxed text-slate-800 dark:border-amber-900/60 dark:bg-slate-900 dark:text-slate-200">
                  <b className="text-amber-700 dark:text-amber-400">🧠 Cách nhẩm Nhân chéo – Chia ngang: </b>
                  <MathText text={activeTarget.crossStep} />
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200">
                  <b className="text-emerald-700 dark:text-emerald-300">📝 Ví dụ thay số ngay: </b>
                  <MathText text={activeTarget.exampleLatex} />
                </div>
              </div>
            </div>
          </div>

          {/* Physics Substitution Chains */}
          <div className="grid gap-3 md:grid-cols-3">
            {PHYSICS_SUB_CHAINS.map((ch) => (
              <div
                key={ch.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 text-xs shadow-2xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="font-extrabold text-slate-900 dark:text-white">
                  <MathText text={ch.title} />
                </div>
                <div className="mt-2 rounded-lg bg-slate-100 p-2 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <MathText text={ch.base} />
                </div>
                <div className="mt-2 leading-relaxed text-blue-900 dark:text-blue-200">
                  <MathText text={ch.step} />
                </div>
                <div className="mt-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                  <MathText text={ch.alt} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: HÓA HỌC — TÊN IUPAC, CÁCH ĐỌC, CTPT & CTCT ==================== */}
      {activeTab === 'hoa_hoc' && (
        <div className="mt-5 space-y-5">
          {/* Interactive Organic Name & Formula Builder */}
          <div className="rounded-2xl border border-teal-200 bg-white p-4 shadow-xs sm:p-5 dark:border-teal-900/70 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-800 sm:text-sm dark:text-teal-300">
                <FlaskConical className="h-4 w-4" />
                Bảng Ghép Tên IUPAC · Cách Đọc · CTPT &amp; CTCT (Thần chú 10 chữ!)
              </div>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                &ldquo;Mẹ Em Phải Bón Phân Hóa Học Ở Ngoài Đồng&rdquo;
              </span>
            </div>

            {/* Step 1: Carbon Stem Selector (1C -> 10C) */}
            <div className="mt-3">
              <div className="mb-1.5 text-[11px] font-extrabold text-slate-500 uppercase">
                1. Chọn số nguyên tử Carbon (1C → 10C):
              </div>
              <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
                {CARBON_STEMS.map((cs) => {
                  const famMin = CHEM_FAMILIES.find((f) => f.id === chemFamily)?.minC || 1
                  const disabled = cs.n < famMin
                  const active = builtChem.n === cs.n
                  return (
                    <button
                      key={cs.n}
                      type="button"
                      disabled={disabled}
                      onClick={() => setCarbonCount(cs.n)}
                      className={cn(
                        'rounded-xl border px-2 py-1.5 text-center transition-all',
                        disabled
                          ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-600'
                          : active
                            ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                            : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200',
                      )}
                    >
                      <div className="text-[11px] font-extrabold">{cs.n}C · {cs.mnemonic}</div>
                      <div className="text-[10px] opacity-85">{cs.stem}-</div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Functional Group Selector */}
            <div className="mt-3">
              <div className="mb-1.5 text-[11px] font-extrabold text-slate-500 uppercase">
                2. Chọn loại hợp chất / Nhóm chức (đuôi tên):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CHEM_FAMILIES.map((fam) => {
                  const active = chemFamily === fam.id
                  return (
                    <button
                      key={fam.id}
                      type="button"
                      onClick={() => {
                        setChemFamily(fam.id)
                        if (carbonCount < fam.minC) setCarbonCount(fam.minC)
                      }}
                      className={cn(
                        'rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                        active
                          ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-teal-500 dark:bg-teal-600'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200',
                      )}
                    >
                      {fam.label}{' '}
                      <span className="font-mono text-[10px] opacity-80">({fam.suffix})</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Live Result Card */}
            <div className="mt-4 grid gap-3 rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/70 via-white to-emerald-50/50 p-4 sm:grid-cols-12 dark:border-teal-900/70 dark:from-teal-950/40 dark:via-slate-900 dark:to-emerald-950/30">
              <div className="space-y-2 sm:col-span-6">
                <div className="text-[11px] font-extrabold text-teal-700 uppercase dark:text-teal-400">
                  Tên IUPAC chuẩn SGK 2018:
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xl font-extrabold text-slate-950 dark:text-white">
                    {builtChem.iupac}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(builtChem.iupac)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all',
                      speakingText === builtChem.iupac
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-teal-300 bg-white text-teal-800 hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300',
                    )}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe đọc
                  </button>
                </div>
                <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                  🗣️ Cách đọc dễ nhớ: <span className="underline decoration-dotted">{builtChem.phonetic}</span>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300">
                  <Lightbulb className="mr-1 inline h-3.5 w-3.5 text-amber-500" />
                  <b>Tại sao đọc vậy?</b> {builtChem.buildRule}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:col-span-6">
                <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950">
                  <div className="text-[10px] font-extrabold text-slate-400 uppercase">
                    Công thức phân tử (CTPT)
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-blue-700 dark:text-blue-400">
                    {builtChem.ctpt}
                  </div>
                  <div className="mt-0.5 text-[11px] font-bold text-slate-500">
                    Phân tử khối: M = {builtChem.molarMass}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950">
                  <div className="text-[10px] font-extrabold text-slate-400 uppercase">
                    Công thức cấu tạo (CTCT)
                  </div>
                  <div className="mt-1 break-all font-mono text-sm font-extrabold text-teal-700 dark:text-teal-300">
                    {builtChem.ctct}
                  </div>
                  <div className="mt-1 text-[10.5px] text-slate-500 dark:text-slate-400">
                    <MathText text={builtChem.famMeta.groupHint} />
                  </div>
                </div>

                <div className="col-span-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
                  <b>🎯 Phản ứng đặc trưng đi thi: </b>
                  <MathText text={builtChem.famMeta.examTrait} />
                </div>
              </div>
            </div>
          </div>

          {/* 10 Most Forgotten Inorganic IUPAC Element Names */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2.5 text-xs font-extrabold text-slate-900 dark:text-white">
              🔊 10 Nguyên Tố Vô Cơ Hay Quên Tên Mới (GDPT 2018) — Bấm loa nghe đọc &amp; thuộc luôn M!
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {INORGANIC_IUPAC_CARDS.map((el) => (
                <button
                  key={el.sym}
                  type="button"
                  onClick={() => speakEnglish(el.name)}
                  className="group rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-left transition-all hover:border-teal-500 hover:bg-teal-50/50 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-600"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-extrabold text-teal-700 dark:text-teal-400">
                      {el.sym} <span className="text-[10px] font-semibold text-slate-400">(M={el.m})</span>
                    </span>
                    <Volume2 className="h-3.5 w-3.5 text-slate-400 group-hover:text-teal-600" />
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold text-slate-900 dark:text-white">
                    {el.name}
                  </div>
                  <div className="text-[10.5px] font-bold text-rose-600 dark:text-rose-400">
                    Đọc: {el.phonetic}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Tên cũ: {el.old}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: SINH HỌC ==================== */}
      {activeTab === 'sinh_hoc' && <BioClinicTab />}

      {/* ==================== TAB 5: NGỮ VĂN & TIẾNG VIỆT ==================== */}
      {activeTab === 'van' && <VanClinicTab />}

      {/* ==================== TAB 6: TIẾNG ANH ==================== */}
      {activeTab === 'anh' && <EnglishClinicTab />}
    </section>
  )
}
