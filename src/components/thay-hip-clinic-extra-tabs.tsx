'use client'

import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Dna,
  Languages,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react'
import { MathText } from '@/components/math-text'
import { cn } from '@/lib/utils'

// ==================== TAB 4: SINH HỌC — DNA, NGUYÊN PHÂN, HOÁN VỊ & PHẢ HỆ ====================

interface BioFormulaTarget {
  symbol: string
  label: string
  resultLatex: string
  whyStep: string
  exampleLatex: string
}

interface BioFormulaItem {
  id: string
  name: string
  tag: string
  baseLatex: string
  targets: BioFormulaTarget[]
}

const BIO_FORMULAS: BioFormulaItem[] = [
  {
    id: 'dna_len',
    name: 'Chiều dài & Tổng số Nu DNA',
    tag: 'Sinh 9 · 12',
    baseLatex: '$L = \\dfrac{N}{2} \\cdot 3{,}4\\;(\\text{\\AA})$',
    targets: [
      {
        symbol: 'N',
        label: 'Tìm tổng số Nu (N)',
        resultLatex: '$N = \\dfrac{2 \\cdot L}{3{,}4}$',
        whyStep: 'Nhân chéo số $2$ lên tử với $L$, rồi chia ngang cho $3{,}4$ (nhớ đổi $1\\,\\mu\\text{m} = 10^4\\,\\text{\\AA}$!).',
        exampleLatex: 'Gen dài $L = 5100\\,\\text{\\AA} \\implies N = \\dfrac{2 \\times 5100}{3{,}4} = 3000\\text{ Nu}$.',
      },
      {
        symbol: 'L',
        label: 'Tìm chiều dài gen (L)',
        resultLatex: '$L = \\dfrac{N}{2} \\cdot 3{,}4\\;(\\text{\\AA})$',
        whyStep: 'Vì DNA có 2 mạch xoắn kép nên lấy $N$ chia $2$ ra số cặp Nu (1 mạch), rồi nhân $3{,}4\\,\\text{\\AA}$.',
        exampleLatex: 'Gen có $N = 2400\\text{ Nu} \\implies L = 1200 \\times 3{,}4 = 4080\\,\\text{\\AA}$.',
      },
      {
        symbol: 'M',
        label: 'Tìm khối lượng phân tử (M)',
        resultLatex: '$M = N \\cdot 300\\;(\\text{đvC})$',
        whyStep: 'Mỗi Nucleotide nặng trung bình $300\\text{ đvC} \\implies N = \\dfrac{M}{300}$.',
        exampleLatex: 'Gen $N = 3000\\text{ Nu} \\implies M = 9 \\times 10^5\\text{ đvC}$.',
      },
    ],
  },
  {
    id: 'dna_h',
    name: 'Mẹo 3 Giây tìm A, T, G, C từ N & H',
    tag: 'Bí kíp Thế',
    baseLatex: '$\\begin{cases} N = 2A + 2G \\\\ H = 2A + 3G \\end{cases}$',
    targets: [
      {
        symbol: 'G = C',
        label: 'Tìm số Nu loại G (và C)',
        resultLatex: '$G = C = H - N$',
        whyStep: 'Lấy PT dưới trừ PT trên: $(2A + 3G) - (2A + 2G) = G \\implies G = H - N$ (1 dòng ra ngay!).',
        exampleLatex: 'Cho $N = 3000,\\; H = 3900 \\implies G = C = 3900 - 3000 = 900\\text{ Nu}$!',
      },
      {
        symbol: 'A = T',
        label: 'Tìm số Nu loại A (và T)',
        resultLatex: '$A = T = \\dfrac{N}{2} - G$',
        whyStep: 'Vì $A + G = \\dfrac{N}{2}$ (nửa tổng số Nu), biết $G$ rồi chỉ cần lấy $\\dfrac{N}{2}$ trừ đi $G$!',
        exampleLatex: 'Với $N = 3000,\\; G = 900 \\implies A = T = 1500 - 900 = 600\\text{ Nu}$.',
      },
      {
        symbol: 'H',
        label: 'Tìm số liên kết Hydro (H)',
        resultLatex: '$H = 2A + 3G = N + G$',
        whyStep: 'A nối T bằng 2 liên kết, G nối C bằng 3 liên kết → rút gọn cực nhanh: $H = N + G$!',
        exampleLatex: 'Cho $N = 2400,\\; G = 700 \\implies H = 2400 + 700 = 3100$ liên kết.',
      },
    ],
  },
  {
    id: 'mitosis',
    name: 'Nguyên phân & NST môi trường ($2^k$)',
    tag: 'Sinh 10 · 12',
    baseLatex: '$\\text{TB con} = a \\cdot 2^k$',
    targets: [
      {
        symbol: 'TB con',
        label: 'Số tế bào con sau k lần',
        resultLatex: '$\\text{Số TB con} = a \\cdot 2^k$',
        whyStep: 'Mỗi lần nguyên phân 1 tế bào tách thành 2 → sau $k$ lần nhân đôi lên $2^k$.',
        exampleLatex: '$a = 3$ tế bào nguyên phân $k = 4$ lần $\\implies 3 \\times 2^4 = 48$ tế bào con.',
      },
      {
        symbol: 'NST MT',
        label: 'Số NST môi trường cung cấp',
        resultLatex: '$\\text{NST}_{\\text{MT}} = a \\cdot 2n \\cdot (2^k - 1)$',
        whyStep: 'TRỪ 1 vì $a$ tế bào mẹ ban đầu đã có sẵn $2n$ NST rồi, môi trường chỉ cấp thêm phần mới!',
        exampleLatex: '$1$ TB ruồi giấm ($2n=8$) nguyên phân $3$ lần $\\implies 8 \\times (2^3 - 1) = 56$ NST.',
      },
    ],
  },
  {
    id: 'hardy',
    name: 'Cân bằng quần thể Hardy–Weinberg',
    tag: 'Sinh 12',
    baseLatex: '$p^2 AA + 2pq Aa + q^2 aa = 1$',
    targets: [
      {
        symbol: 'q (alen lặn)',
        label: 'Tìm tần số alen lặn q',
        resultLatex: '$q = \\sqrt{\\text{tỉ lệ } aa}$',
        whyStep: 'LUÔN bắt đầu từ kiểu hình lặn $aa$ (vì $aa$ có đúng 1 kiểu gen $q^2$, không bị lẫn như trội!).',
        exampleLatex: 'Quần thể cân bằng có $4\\%$ người bệnh ($aa = 0{,}04$) $\\implies q = \\sqrt{0{,}04} = 0{,}2$.',
      },
      {
        symbol: 'Aa (dị hợp)',
        label: 'Tìm tỉ lệ dị hợp Aa',
        resultLatex: '$Aa = 2pq = 2(1 - q)q$',
        whyStep: 'Thế $p = 1 - q$ vào $2pq$ là ra ngay tỉ lệ người bình thường mang gen bệnh!',
        exampleLatex: 'Với $q = 0{,}2 \\implies p = 0{,}8 \\implies Aa = 2 \\times 0{,}8 \\times 0{,}2 = 0{,}32$ ($32\\%$).',
      },
    ],
  },
]

const BIO_REFLEX_CARDS = [
  {
    title: '1. Phả hệ: Bố mẹ bình thường sinh con bị bệnh',
    rule: 'Chốt ngay **Bệnh do GEN LẶN** ($Aa \\times Aa \\to aa$)!',
    trap: '⚠️ Bẫy chết người: Người con bình thường sinh ra từ $Aa \\times Aa$ có xác suất mang gen bệnh là **$\\dfrac{2}{3} Aa$** (KHÔNG phải $\\frac{1}{2}$!).',
  },
  {
    title: '2. Phả hệ: Bố mẹ bị bệnh sinh con bình thường',
    rule: 'Chốt ngay **Bệnh do GEN TRỘI** ($Aa \\times Aa \\to aa$ bình thường)!',
    trap: 'Nếu bố bị bệnh mà sinh con gái bình thường $\\implies$ gen nằm trên **NST thường** (loại ngay NST X!).',
  },
  {
    title: '3. Hoán vị gene tần số $f$ ($\\dfrac{AB}{ab}$)',
    rule: 'Giao tử **liên kết**: $AB = ab = \\dfrac{1-f}{2}$ · Giao tử **hoán vị**: $Ab = aB = \\dfrac{f}{2}$.',
    trap: '⚠️ Luôn chia đôi $f$: ví dụ $f = 20\\%$ thì mỗi loại giao tử hoán vị là $10\\%$, không phải $20\\%$!',
  },
  {
    title: '4. Lai 2–3 cặp tính trạng độc lập ($AaBb \\times AaBb$)',
    rule: 'KHÔNG kẻ bảng 16 ô! **Tách riêng từng cặp** ($Aa\\times Aa$ và $Bb\\times Bb$) rồi **nhân xác suất lại**!',
    trap: 'Ví dụ tìm tỉ lệ $A\\text{-}bb = \\dfrac{3}{4} \\times \\dfrac{1}{4} = \\dfrac{3}{16}$ trong đúng 3 giây!',
  },
]

export function BioClinicTab() {
  const [formulaId, setFormulaId] = useState(BIO_FORMULAS[0].id)
  const [targetIdx, setTargetIdx] = useState(0)
  const activeF = BIO_FORMULAS.find((f) => f.id === formulaId) || BIO_FORMULAS[0]
  const activeT = activeF.targets[targetIdx] || activeF.targets[0]

  return (
    <div className="mt-5 space-y-5">
      <div className="rounded-2xl border border-pink-200 bg-white p-4 shadow-xs sm:p-5 dark:border-pink-900/70 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-pink-800 sm:text-sm dark:text-pink-300">
            <Dna className="h-4 w-4" />
            Máy Rút Ẩn Công Thức Sinh Học (DNA · Nguyên phân · Hardy–Weinberg)
          </div>
          <span className="rounded-full bg-pink-50 px-2.5 py-0.5 text-[11px] font-bold text-pink-800 dark:bg-pink-950 dark:text-pink-300">
            Nhân chéo &amp; Thế — Khỏi học vẹt 15 công thức DNA!
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {BIO_FORMULAS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFormulaId(f.id)
                setTargetIdx(0)
              }}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                f.id === activeF.id
                  ? 'border-pink-600 bg-pink-600 text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-pink-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200',
              )}
            >
              {f.name} <span className="text-[10px] opacity-80">({f.tag})</span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/80">
            <div className="text-[11px] font-extrabold text-slate-500 uppercase">
              1. Công thức gốc duy nhất cần nhớ:
            </div>
            <div className="rounded-xl border border-pink-200 bg-white py-3 text-center text-sm font-extrabold text-slate-900 dark:border-pink-900 dark:bg-slate-900 dark:text-white">
              <MathText text={activeF.baseLatex} />
            </div>
            <div className="text-[11px] font-extrabold text-slate-500 uppercase">
              2. Đề hỏi đại lượng nào? Bấm chọn:
            </div>
            <div className="flex flex-wrap gap-2">
              {activeF.targets.map((tg, idx) => (
                <button
                  key={tg.symbol}
                  type="button"
                  onClick={() => setTargetIdx(idx)}
                  className={cn(
                    'flex-1 rounded-xl border px-3 py-2 text-xs font-extrabold transition-all',
                    targetIdx === idx
                      ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
                  )}
                >
                  Tìm {tg.symbol}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-pink-200 bg-pink-50/40 p-4 lg:col-span-7 dark:border-pink-900/70 dark:bg-pink-950/25">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-pink-900 dark:text-pink-200">
                ✅ {activeT.label}:
              </span>
              <span className="rounded-xl bg-pink-600 px-3.5 py-1.5 text-sm font-extrabold text-white shadow-xs">
                <MathText text={activeT.resultLatex} />
              </span>
            </div>
            <div className="rounded-xl border border-amber-200 bg-white p-3 text-xs leading-relaxed text-slate-800 dark:border-amber-900/60 dark:bg-slate-900 dark:text-slate-200">
              <b className="text-amber-700 dark:text-amber-400">🧠 Tại sao rút ra công thức này? </b>
              <MathText text={activeT.whyStep} />
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200">
              <b className="text-emerald-700 dark:text-emerald-300">📝 Ví dụ bấm ra ngay: </b>
              <MathText text={activeT.exampleLatex} />
            </div>
          </div>
        </div>
      </div>

      {/* 4 Genetics & Pedigree Reflex Cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {BIO_REFLEX_CARDS.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-4 text-xs shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="font-extrabold text-slate-900 dark:text-white">
              <MathText text={card.title} />
            </div>
            <div className="mt-1.5 rounded-lg bg-blue-50/80 px-2.5 py-1.5 text-blue-950 dark:bg-blue-950/50 dark:text-blue-200">
              <MathText text={card.rule} />
            </div>
            <div className="mt-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
              <MathText text={card.trap} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==================== TAB 5: NGỮ VĂN & TIẾNG VIỆT — KHUNG 3 Ý, P-A-S-R & TỪ LOẠI ====================

const RHETORIC_DEVICES = [
  {
    id: 'so_sanh',
    name: 'So sánh',
    signal: 'Có từ so sánh: "như, tựa, giống như, là, bằng..." (A như B).',
    artEffect: 'Làm cho hình ảnh trở nên sinh động, cụ thể, giàu sức gợi hình và gợi cảm.',
    contentEffect: 'Nhấn mạnh đặc điểm nổi bật của đối tượng A và bộc lộ tình cảm trân trọng/yêu mến của tác giả.',
    sample: 'Biện pháp so sánh ("Trẻ em như búp trên cành") → giúp hình ảnh trẻ em trở nên non nớt, trong trẻo, giàu sức sống → nhấn mạnh trách nhiệm nâng niu, chăm sóc thế hệ măng non.',
  },
  {
    id: 'nhan_hoa',
    name: 'Nhân hóa',
    signal: 'Dùng từ chỉ hành động/tâm trạng con người cho vật/thiên nhiên ("nắng ngủ quên", "sông ôm", "cây thì thầm").',
    artEffect: 'Khiến thế giới sự vật/thiên nhiên trở nên có hồn, gần gũi, sống động như con người.',
    contentEffect: 'Thể hiện sự gắn bó thiết tha và tình yêu thiên nhiên sâu sắc của người viết.',
    sample: 'Biện pháp nhân hóa ("Dòng sông dịu dàng ôm lấy đôi bờ") → làm dòng sông có hồn, ấm áp như người mẹ → khắc sâu tình cảm gắn bó với quê hương.',
  },
  {
    id: 'an_du',
    name: 'Ẩn dụ',
    signal: 'Gọi tên sự vật A bằng sự vật B có nét TƯƠNG ĐỒNG (nhưng ẨN mất từ "như"): "mặt trời trong lăng", "thuyền về bến".',
    artEffect: 'Tăng sức gợi hình, gợi cảm, tạo hàm ý sâu sắc và tính biểu tượng cho câu văn/thơ.',
    contentEffect: 'Tôn vinh vẻ đẹp phẩm chất cao quý hoặc gửi gắm triết lí sâu xa của tác giả.',
    sample: 'Ẩn dụ ("Người cha mái tóc bạc" / "mặt trời trong lăng") → tạo chiều sâu biểu tượng trang trọng → ca ngợi công lao vĩ đại, ánh sáng dẫn đường của Bác Hồ.',
  },
  {
    id: 'hoan_du',
    name: 'Hoán dụ',
    signal: 'Lấy bộ phận gọi toàn thể / vật chứa gọi vật bị chứa (quan hệ GẦN GŨI, đi liền nhau): "áo xanh", "bàn tay ta", "cả sân trường".',
    artEffect: 'Diễn đạt ngắn gọn, hàm súc, tăng sức gợi hình ảnh cụ thể, chân thực.',
    contentEffect: 'Làm nổi bật đối tượng được nhắc tới (người lao động, tuổi trẻ tình nguyện...) đầy tự hào.',
    sample: 'Hoán dụ ("Những chiếc áo xanh miệt mài dọn kênh rạch") → hình ảnh cô đọng, giàu sức gợi → tôn vinh tinh thần xung kích của thanh niên tình nguyện TP.HCM.',
  },
  {
    id: 'diep_ngu',
    name: 'Điệp ngữ / Điệp cấu trúc',
    signal: 'Lặp lại 1 từ, cụm từ hoặc 1 kiểu câu nhiều lần liên tiếp ("Hãy...", "Không có...", "Đi qua...").',
    artEffect: 'Tạo nhịp điệu dồn dập, âm hưởng ngân vang, tăng tính liên kết và nhạc tính.',
    contentEffect: 'Nhấn mạnh mạnh mẽ thông điệp cốt lõi và cảm xúc tha thiết/hào hùng của tác giả.',
    sample: 'Điệp ngữ ("Hãy lắng nghe... Hãy thấu hiểu...") → tạo nhịp điệu tha thiết, thúc giục → nhấn mạnh lời kêu gọi mở lòng kết nối giữa người với người.',
  },
  {
    id: 'liet_ke',
    name: 'Liệt kê',
    signal: 'Kể nối tiếp hàng loạt sự vật, hành động, tính chất ngăn cách bởi dấu phẩy.',
    artEffect: 'Tạo nhịp văn phong phú, đầy đặn, diễn tả trọn vẹn nhiều khía cạnh liên tiếp.',
    contentEffect: 'Cho thấy sự đa dạng, phong phú hoặc mức độ nghiêm trọng/to lớn của vấn đề đang bàn.',
    sample: 'Liệt kê ("từ tuyến Metro, cầu Ba Son đến những góc hẻm nhỏ nghĩa tình") → tái hiện bức tranh sống động, đa chiều → khẳng định sức sống vừa hiện đại vừa ấm áp của TP.HCM.',
  },
]

const PASR_BLOCKS = [
  { key: 'P', name: 'Problem (Thực trạng · 2–3 câu)', tip: 'Nêu thẳng vấn đề đang nóng trong đời sống học sinh hiện nay, KHÔNG mở bài dài dòng sáo rỗng!' },
  { key: 'A', name: 'Analysis (Nguyên nhân · 2 tầng)', tip: 'Chẻ rõ 2 ý: Nguyên nhân **chủ quan** (từ bản thân học sinh) + **khách quan** (mạng xã hội, môi trường).' },
  { key: 'S', name: 'Solutions (Giải pháp 3 tầng · 50% bài!)', tip: 'Điểm ăn tiền của đề TP.HCM 2027: **Cá nhân làm gì cụ thể?** + **Gia đình/Nhà trường hỗ trợ gì?** + **1–2 dẫn chứng thật**!' },
  { key: 'R', name: 'Reflection (Liên hệ bản thân)', tip: 'Chốt 1 cam kết hành động thật của chính em ngay tuần này → tạo cảm giác chân thành, tránh hô khẩu hiệu.' },
]

export function VanClinicTab() {
  const [rhetId, setRhetId] = useState(RHETORIC_DEVICES[0].id)
  const activeRhet = RHETORIC_DEVICES.find((r) => r.id === rhetId) || RHETORIC_DEVICES[0]

  return (
    <div className="mt-5 space-y-5">
      {/* Interactive Rhetoric 3-Point Barem Builder */}
      <div className="rounded-2xl border border-violet-200 bg-white p-4 shadow-xs sm:p-5 dark:border-violet-900/70 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-violet-800 sm:text-sm dark:text-violet-300">
            <BookOpen className="h-4 w-4" />
            Máy Giải Phẫu 6 Biện Pháp Tu Từ — Barem 3 Ý Ăn Trọn 1,0đ (Lớp 4 → 12)
          </div>
          <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-bold text-violet-800 dark:bg-violet-950 dark:text-violet-300">
            Đủ 3 gạch đầu dòng = Không bao giờ bị trừ điểm oan!
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {RHETORIC_DEVICES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRhetId(r.id)}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                r.id === activeRhet.id
                  ? 'border-violet-600 bg-violet-600 text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200',
              )}
            >
              {r.name}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-12">
          <div className="space-y-2.5 rounded-2xl border border-violet-200 bg-violet-50/40 p-4 text-xs lg:col-span-7 dark:border-violet-900/70 dark:bg-violet-950/30">
            <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
              <b className="text-amber-700 dark:text-amber-400">🔍 Dấu hiệu nhận diện 3 giây ({activeRhet.name}): </b>
              <span className="text-slate-800 dark:text-slate-200">{activeRhet.signal}</span>
            </div>
            <div className="space-y-1.5">
              <div className="rounded-xl border border-emerald-200 bg-white px-3 py-2 dark:border-emerald-900/70 dark:bg-slate-900">
                <b className="text-emerald-700 dark:text-emerald-400">• Ý 1 (0,25đ) — Gọi tên &amp; Trích: </b>
                Ghi rõ tên &ldquo;{activeRhet.name}&rdquo; + chép nguyên văn từ ngữ trong ngoặc kép.
              </div>
              <div className="rounded-xl border border-blue-200 bg-white px-3 py-2 dark:border-blue-900/70 dark:bg-slate-900">
                <b className="text-blue-700 dark:text-blue-400">• Ý 2 (0,25đ) — Tác dụng nghệ thuật: </b>
                {activeRhet.artEffect}
              </div>
              <div className="rounded-xl border border-rose-200 bg-white px-3 py-2 dark:border-rose-900/70 dark:bg-slate-900">
                <b className="text-rose-700 dark:text-rose-400">• Ý 3 (0,50đ) — Tác dụng nội dung: </b>
                {activeRhet.contentEffect}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/80">
            <div>
              <div className="text-[11px] font-extrabold text-violet-700 uppercase dark:text-violet-400">
                ✨ Câu trả lời mẫu ăn trọn điểm:
              </div>
              <p className="mt-2 rounded-xl border border-violet-200 bg-white p-3 leading-relaxed text-slate-800 dark:border-violet-900/70 dark:bg-slate-900 dark:text-slate-200">
                {activeRhet.sample}
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-2.5 text-[11px] text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
              <b>📖 Mẹo Tiếng Việt Tiểu học (Lớp 1–5):</b> Thử thêm <b>&ldquo;những/cái&rdquo;</b> → Danh từ · <b>&ldquo;đang/hãy&rdquo;</b> → Động từ · <b>&ldquo;rất/quá&rdquo;</b> → Tính từ!
            </div>
          </div>
        </div>
      </div>

      {/* P-A-S-R Strip */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {PASR_BLOCKS.map((b) => (
          <div
            key={b.key}
            className="rounded-2xl border border-slate-200 bg-white p-3.5 text-xs shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-violet-600 font-extrabold text-white">
                {b.key}
              </span>
              <span className="font-extrabold text-slate-900 dark:text-white">{b.name}</span>
            </div>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
              <MathText text={b.tip} />
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==================== TAB 6: TIẾNG ANH — WORD FORM, PHÁT ÂM & REWRITE CV 14084 ====================

const WORD_FORM_SLOTS = [
  {
    id: 'after_article',
    slot: 'Sau a / an / the / my / your / this / số đếm',
    answerType: 'DANH TỪ (Noun)',
    suffixes: '-tion, -sion, -ment, -ness, -ity, -er/-or, -ist',
    why: 'Mạo từ và tính từ sở hữu luôn mở đầu 1 cụm danh từ! Nếu SAU chỗ trống đã có sẵn Danh từ rồi thì chỗ trống điền TÍNH TỪ bổ nghĩa.',
    example: 'a great **achievement** (achieve → N) · the **environmental** problem (environment → Adj vì sau có "problem"!).',
  },
  {
    id: 'after_be',
    slot: 'Sau be / seem / look / feel / become / sound',
    answerType: 'TÍNH TỪ (Adjective)',
    suffixes: '-ful, -less, -ive, -al, -ous, -able, -ing/-ed',
    why: 'Động từ nối (Linking verbs) mô tả trạng thái của chủ ngữ nên LUÔN đi với Tính từ — bẫy cực hay gặp là học sinh nhầm điền Trạng từ "-ly"!',
    example: 'She looks **confident** (KHÔNG dùng confidently!) · The film is **exciting**.',
  },
  {
    id: 'after_verb',
    slot: 'Đứng cạnh Động từ thường (run, speak, work, drive...)',
    answerType: 'TRẠNG TỪ (Adverb)',
    suffixes: 'Tính từ + -ly (carefully, fluently, quickly)',
    why: 'Muốn tả "làm hành động đó NHƯ THẾ NÀO" phải dùng Trạng từ! Cẩn thận ngoại lệ: fast, hard, well (của good).',
    example: 'He drives very **carefully** · Students participated **actively** in the club.',
  },
  {
    id: 'after_prep',
    slot: 'Ngay sau Giới từ (in, on, of, for, about, with, without)',
    answerType: 'DANH TỪ hoặc V-ING',
    suffixes: 'Noun (-tion/-ment) hoặc V-ing',
    why: 'Nguyên tắc thép: Sau mọi giới từ (trừ "to" nguyên mẫu) chỉ chấp nhận Danh từ hoặc Danh động từ (V-ing).',
    example: 'interested in **conservation** · Thank you for **helping** us.',
  },
  {
    id: 'start_comma',
    slot: 'Đứng ĐẦU câu và có dấu PHẨY phía sau (`_____, S + V`)',
    answerType: 'TRẠNG TỪ câu (Sentence Adverb)',
    suffixes: 'Fortunately, Unfortunately, Surprisingly, Traditionally',
    why: 'Từ đứng đầu câu tách bằng dấu phẩy bổ nghĩa cho CẢ CÂU phía sau nên 100% là Trạng từ!',
    example: '**Fortunately**, nobody was injured in the storm.',
  },
]

const REWRITE_PAIRS = [
  {
    left: 'Although / Though + S + V',
    right: 'Despite / In spite of + Cụm N / V-ing',
    tip: 'Cấm tuyệt đối viết chữ "but" trong câu có Although!',
  },
  {
    left: 'Because / Since / As + S + V',
    right: 'Because of / Due to + Cụm N / V-ing',
    tip: 'Đổi mệnh đề "it rained heavily" → cụm danh từ "the heavy rain"!',
  },
  {
    left: 'S + started / began + V-ing + ... ago',
    right: 'S + have/has + V3/ed + for ... (hoặc since ...)',
    tip: 'Bỏ "started" và bỏ "ago", đổi động từ chính sang thì Hiện tại hoàn thành!',
  },
  {
    left: 'S + wish + S + V2/ed (ước ở hiện tại)',
    right: 'If only / Wish luôn LÙI 1 THÌ (be → were)',
    tip: 'Ước trái hiện tại → Quá khứ đơn; ước trái quá khứ → Quá khứ hoàn thành (had + V3)!',
  },
  {
    left: 'too + Adj + to V (quá... đến nỗi không thể)',
    right: 'so + Adj + that + S + cannot/could not + V',
    tip: 'Nhớ kiểm tra thì hiện tại (cannot) hay quá khứ (could not)!',
  },
  {
    left: 'S + V + O (Chủ động)',
    right: 'O + be (chia thì) + V3/ed + (by S)',
    tip: 'Đưa Tân ngữ O lên đầu làm Chủ ngữ mới, giữ nguyên thì của động từ gốc!',
  },
]

const PRONUNCIATION_DRILLS = [
  { group: '-ed → /ɪd/', rule: 'Tiền Đô (t, d)', words: ['wanted', 'needed', 'decided'] },
  { group: '-ed → /t/', rule: 'Sáng Sớm Chạy Khắp Phố Phường (s, x, sh, ch, k, f, p)', words: ['washed', 'watched', 'stopped'] },
  { group: '-s/-es → /ɪz/', rule: 'Sóng Gió Chẳng Sợ Xưa Zờ (s, z, sh, ch, ge, ce, x)', words: ['watches', 'washes', 'changes'] },
  { group: '-s/-es → /s/', rule: 'Thời Phong Kiến Phương Tây (t, p, k, f, th)', words: ['books', 'stops', 'laughs'] },
]

export function EnglishClinicTab() {
  const [slotId, setSlotId] = useState(WORD_FORM_SLOTS[0].id)
  const [speaking, setSpeaking] = useState<string | null>(null)
  const activeSlot = WORD_FORM_SLOTS.find((s) => s.id === slotId) || WORD_FORM_SLOTS[0]

  const speakWord = (w: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(w)
    utter.lang = 'en-US'
    utter.rate = 0.85
    utter.onstart = () => setSpeaking(w)
    utter.onend = () => setSpeaking(null)
    window.speechSynthesis.speak(utter)
  }

  return (
    <div className="mt-5 space-y-5">
      {/* Interactive Word Form Slot Detector */}
      <div className="rounded-2xl border border-sky-200 bg-white p-4 shadow-xs sm:p-5 dark:border-sky-900/70 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-800 sm:text-sm dark:text-sky-300">
            <Languages className="h-4 w-4" />
            Máy Soi Vị Trí Word Form 3 Giây (Bấm chọn từ đứng cạnh chỗ trống!)
          </div>
          <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
            Đánh thẳng dạng ăn điểm CV 14084 TP.HCM
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {WORD_FORM_SLOTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSlotId(s.id)}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                s.id === activeSlot.id
                  ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200',
              )}
            >
              {s.slot}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 rounded-2xl border border-sky-200 bg-sky-50/40 p-4 sm:grid-cols-12 dark:border-sky-900/70 dark:bg-sky-950/30">
          <div className="space-y-2 sm:col-span-5">
            <div className="text-[11px] font-extrabold text-sky-700 uppercase dark:text-sky-400">
              👉 Chốt ngay từ loại cần điền:
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-sm font-extrabold text-white shadow-xs">
              <Zap className="h-4 w-4" />
              {activeSlot.answerType}
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300">
              <b>Đuôi nhận biết: </b>
              <span className="font-mono font-bold text-sky-800 dark:text-sky-300">{activeSlot.suffixes}</span>
            </div>
          </div>
          <div className="space-y-2 sm:col-span-7">
            <div className="rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-800 dark:bg-slate-900 dark:text-slate-200">
              <b className="text-amber-700 dark:text-amber-400">🧠 Tại sao chọn từ loại này? </b>
              {activeSlot.why}
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5 text-xs text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200">
              <b>📝 Ví dụ thực chiến: </b>
              <MathText text={activeSlot.example} />
            </div>
          </div>
        </div>
      </div>

      {/* Pronunciation Mnemonic with Audio */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
            <Volume2 className="h-4 w-4 text-sky-600" />
            Thần chú Phát âm `-ed` &amp; `-s/-es` (Bấm từ mẫu để nghe đọc chuẩn!)
          </div>
          <div className="space-y-2">
            {PRONUNCIATION_DRILLS.map((d) => (
              <div
                key={d.group}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="font-mono font-extrabold text-sky-700 dark:text-sky-400">{d.group}</span>
                  <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300">{d.rule}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {d.words.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => speakWord(w)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition-all',
                        speaking === w
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-sky-200 bg-white text-slate-800 hover:border-sky-500 dark:border-sky-900 dark:bg-slate-900 dark:text-slate-200',
                      )}
                    >
                      <Volume2 className="h-3 w-3 text-sky-600" />
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Rewrite Substitution Pairs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
            <Sparkles className="h-4 w-4 text-amber-500" />
            6 Cặp &ldquo;Thế Cấu Trúc&rdquo; Viết Lại Câu Chuẩn CV 14084 TP.HCM
          </div>
          <div className="space-y-2">
            {REWRITE_PAIRS.map((p) => (
              <div
                key={p.left}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-[11.5px] dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <span className="rounded bg-blue-50 px-1.5 py-0.5 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    {p.left}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {p.right}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  💡 {p.tip}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
