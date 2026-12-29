'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Dna, GitBranch, Microscope } from 'lucide-react'
import { cn } from '@/lib/utils'

type BioTab = 'dna3d' | 'mendel' | 'cell'

const CODON_TABLE: Record<string, string> = {
  AUG: 'Met (Mở đầu)',
  UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val',
  UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser', AGU: 'Ser', AGC: 'Ser',
  CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  UAU: 'Tyr', UAC: 'Tyr',
  CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln',
  AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys',
  GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu',
  UGU: 'Cys', UGC: 'Cys', UGG: 'Trp',
  CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg', AGA: 'Arg', AGG: 'Arg',
  GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
  UAA: 'STOP', UAG: 'STOP', UGA: 'STOP',
}

interface PunnettPreset {
  id: string
  title: string
  grade: string
  p1Gametes: string[]
  p2Gametes: string[]
  summary: string
  phenoRatio: string
}

const MENDEL_PRESETS: PunnettPreset[] = [
  {
    id: 'mono',
    title: 'Lai 1 cặp tính trạng: Aa × Aa',
    grade: 'L9 & L12',
    p1Gametes: ['A', 'a'],
    p2Gametes: ['A', 'a'],
    summary: 'Tỉ lệ kiểu gen F1: 1 AA : 2 Aa : 1 aa',
    phenoRatio: 'Tỉ lệ kiểu hình: 3 Trội (75%) : 1 Lặn (25%)',
  },
  {
    id: 'testcross',
    title: 'Lai phân tích: Aa × aa',
    grade: 'L9 & L12',
    p1Gametes: ['A', 'a'],
    p2Gametes: ['a', 'a'],
    summary: 'Tỉ lệ kiểu gen: 1 Aa : 1 aa (kiểm tra kiểu gen dị hợp)',
    phenoRatio: 'Tỉ lệ kiểu hình: 1 Trội (50%) : 1 Lặn (50%)',
  },
  {
    id: 'dihybrid',
    title: 'Lai 2 cặp phân li độc lập: AaBb × AaBb',
    grade: 'L9 & L12',
    p1Gametes: ['AB', 'Ab', 'aB', 'ab'],
    p2Gametes: ['AB', 'Ab', 'aB', 'ab'],
    summary: '16 tổ hợp giao tử · 9 kiểu gen khác nhau',
    phenoRatio: 'Tỉ lệ kiểu hình kinh điển Mendel: 9 A-B- : 3 A-bb : 3 aaB- : 1 aabb',
  },
  {
    id: 'sexlinked',
    title: 'Di truyền liên kết giới tính: XᴬXᵃ × XᴬY',
    grade: 'L12',
    p1Gametes: ['Xᴬ', 'Xᵃ'],
    p2Gametes: ['Xᴬ', 'Y'],
    summary: 'Mẹ mang gen bệnh lặn (mù màu / máu khó đông) × Bố bình thường',
    phenoRatio: '100% con gái bình thường · 50% con trai mắc bệnh (XᵃY)!',
  },
  {
    id: 'abo',
    title: 'Di truyền nhóm máu ABO: IᴬIᴼ × IᴮIᴼ',
    grade: 'L12',
    p1Gametes: ['Iᴬ', 'Iᴼ'],
    p2Gametes: ['Iᴮ', 'Iᴼ'],
    summary: 'Bố nhóm máu A dị hợp × Mẹ nhóm máu B dị hợp',
    phenoRatio: 'Sinh đủ 4 nhóm máu: 25% AB · 25% A · 25% B · 25% O!',
  },
]

interface OrganelleInfo {
  id: string
  name: string
  plantOnly?: boolean
  cx: number
  cy: number
  color: string
  role: string
  tip: string
}

const ORGANELLES: OrganelleInfo[] = [
  { id: 'nucleus', name: 'Nhân tế bào (Nucleus)', cx: 195, cy: 135, color: '#6366f1', role: 'Chứa vật chất di truyền ADN, điều khiển mọi hoạt động sống của tế bào.', tip: 'Có màng nhân kép có lỗ nhân; bên trong có nhân con tổng hợp rARN.' },
  { id: 'mito', name: 'Ti thể (Mitochondria)', cx: 105, cy: 105, color: '#f97316', role: '“Nhà máy năng lượng” — hô hấp tế bào tạo ATP cung cấp năng lượng.', tip: 'Có màng kép & ADN vòng riêng! Tế bào cơ tim có cực nhiều ti thể.' },
  { id: 'chloro', name: 'Lục lạp (Chloroplast)', plantOnly: true, cx: 285, cy: 95, color: '#16a34a', role: 'Chứa diệp lục thực hiện Quang hợp: CO₂ + H₂O → Glucose + O₂.', tip: 'CHỈ có ở tế bào Thực vật & tảo; cũng có màng kép + ADN vòng riêng!' },
  { id: 'ribo', name: 'Ribosome', cx: 130, cy: 185, color: '#ec4899', role: 'Nơi tổng hợp chuỗi polypeptide (Protein) theo khuôn mARN.', tip: 'Bào quan KHÔNG CÓ MÀNG bao bọc (câu bẫy cực hay ra thi THPT!).' },
  { id: 'golgi', name: 'Bộ máy Golgi', cx: 270, cy: 185, color: '#0ea5e9', role: 'Đóng gói, sửa đổi và phân phối protein/lipid đến nơi cần dùng.', tip: 'Ví như “bưu điện” của tế bào; có màng đơn.' },
  { id: 'vacuole', name: 'Không bào trung tâm', plantOnly: true, cx: 195, cy: 215, color: '#38bdf8', role: 'Dự trữ nước, muối khoáng, sắc tố và duy trì sức trương tế bào thực vật.', tip: 'Ở thực vật rất lớn chiếm tới 70% thể tích tế bào.' },
]

function combineAlleles(g1: string, g2: string): string {
  if (g1.length === 2 && g2.length === 2 && !g1.includes('X') && !g1.includes('I')) {
    const a = [g1[0], g2[0]].sort().join('')
    const b = [g1[1], g2[1]].sort().join('')
    return `${a}${b}`
  }
  if (g1 === 'a' && g2 === 'A') return 'Aa'
  return `${g1}${g2}`
}

function parseCustomGametes(genotype: string): string[] {
  const clean = genotype.replace(/[^a-zA-Z]/g, '')
  if (clean.length === 2) return [clean[0], clean[1]]
  if (clean.length === 4) {
    return [
      clean[0] + clean[2],
      clean[0] + clean[3],
      clean[1] + clean[2],
      clean[1] + clean[3],
    ]
  }
  return ['A', 'a']
}

export function BiologyLab() {
  const [tab, setTab] = useState<BioTab>('dna3d')
  const [dnaInput, setDnaInput] = useState('TACGGACTTAGCGATATT')
  const [mendelId, setMendelId] = useState('dihybrid')
  const [customP1, setCustomP1] = useState('AaBb')
  const [customP2, setCustomP2] = useState('Aabb')
  const [useCustomCross, setUseCustomCross] = useState(false)
  const [cellType, setCellType] = useState<'plant' | 'animal'>('plant')
  const [selectedOrg, setSelectedOrg] = useState<OrganelleInfo>(ORGANELLES[0])

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const cleanDna = useMemo(
    () => dnaInput.toUpperCase().replace(/[^ATGC]/g, '').slice(0, 120) || 'TACGGACTTATT',
    [dnaInput]
  )

  const compDna = useMemo(
    () =>
      cleanDna
        .split('')
        .map((b) => (b === 'A' ? 'T' : b === 'T' ? 'A' : b === 'G' ? 'C' : 'G'))
        .join(''),
    [cleanDna]
  )

  const mrna = useMemo(
    () =>
      cleanDna
        .split('')
        .map((b) => (b === 'A' ? 'U' : b === 'T' ? 'A' : b === 'G' ? 'C' : 'G'))
        .join(''),
    [cleanDna]
  )

  const aminoChain = useMemo(() => {
    const codons: Array<{ codon: string; aa: string }> = []
    for (let i = 0; i + 2 < mrna.length; i += 3) {
      const c = mrna.slice(i, i + 3)
      codons.push({ codon: c, aa: CODON_TABLE[c] ?? '?' })
    }
    return codons
  }, [mrna])

  const dnaMetrics = useMemo(() => {
    const N = cleanDna.length * 2
    const L = (N / 2) * 3.4
    let A = 0
    let G = 0
    for (const b of cleanDna) {
      if (b === 'A' || b === 'T') A++
      else G++
    }
    const H = 2 * A + 3 * G
    return { N, L: L.toFixed(1), A, G, H }
  }, [cleanDna])

  // 3D DNA Double Helix animation
  useEffect(() => {
    if (tab !== 'dna3d') return
    let raf = 0
    let angle = 0

    const draw = () => {
      angle += 0.025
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
      const W = canvas.clientWidth || 620
      const H = canvas.clientHeight || 340
      if (canvas.width !== Math.floor(W * dpr) || canvas.height !== Math.floor(H * dpr)) {
        canvas.width = Math.floor(W * dpr)
        canvas.height = Math.floor(H * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isDark = document.documentElement.classList.contains('dark')
      ctx.fillStyle = isDark ? '#090d16' : '#f8fafc'
      ctx.fillRect(0, 0, W, H)

      const bases = cleanDna.split('')
      const count = Math.max(8, bases.length)
      const stepX = (W - 70) / Math.max(1, count - 1)
      const midY = H * 0.5
      const ampY = Math.min(82, H * 0.28)

      const baseColor = (b: string) =>
        b === 'A' ? '#ef4444' : b === 'T' ? '#3b82f6' : b === 'G' ? '#10b981' : '#f59e0b'

      const strand1: Array<{ x: number; y: number; z: number; b: string }> = []
      const strand2: Array<{ x: number; y: number; z: number; b: string }> = []

      for (let i = 0; i < count; i++) {
        const theta = angle + i * 0.52
        const x = 35 + i * stepX
        const y1 = midY + Math.sin(theta) * ampY
        const z1 = Math.cos(theta)
        const y2 = midY + Math.sin(theta + Math.PI) * ampY
        const z2 = Math.cos(theta + Math.PI)
        const b1 = bases[i % bases.length]
        const b2 = b1 === 'A' ? 'T' : b1 === 'T' ? 'A' : b1 === 'G' ? 'C' : 'G'
        strand1.push({ x, y: y1, z: z1, b: b1 })
        strand2.push({ x, y: y2, z: z2, b: b2 })
      }

      // Draw base-pair rungs
      for (let i = 0; i < count; i++) {
        const p1 = strand1[i]
        const p2 = strand2[i]
        const midRungY = (p1.y + p2.y) / 2
        ctx.lineWidth = 4
        ctx.strokeStyle = baseColor(p1.b)
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p1.x, midRungY)
        ctx.stroke()

        ctx.strokeStyle = baseColor(p2.b)
        ctx.beginPath()
        ctx.moveTo(p2.x, p2.y)
        ctx.lineTo(p2.x, midRungY)
        ctx.stroke()
      }

      // Draw sugar-phosphate backbones
      const drawBackbone = (pts: typeof strand1, color: string) => {
        ctx.strokeStyle = color
        ctx.lineWidth = 4
        ctx.beginPath()
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y)
          else ctx.lineTo(p.x, p.y)
        })
        ctx.stroke()
        pts.forEach((p) => {
          const r = 7 + p.z * 2.5
          ctx.fillStyle = baseColor(p.b)
          ctx.beginPath()
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = '#ffffff'
          ctx.font = 'bold 9px sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(p.b, p.x, p.y)
        })
      }

      drawBackbone(strand1, '#6366f1')
      drawBackbone(strand2, '#0ea5e9')

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a'
      ctx.font = 'bold 12px sans-serif'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      ctx.fillText('🧬 Mô phỏng Xoắn kép ADN 3D (A=T đỏ–xanh · G≡C lục–vàng)', 14, 24)

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [tab, cleanDna])

  const mendel = useMemo(() => {
    if (!useCustomCross) {
      return MENDEL_PRESETS.find((m) => m.id === mendelId) ?? MENDEL_PRESETS[0]
    }
    const g1 = parseCustomGametes(customP1)
    const g2 = parseCustomGametes(customP2)
    const counts: Record<string, number> = {}
    let total = 0
    for (const a of g1) {
      for (const b of g2) {
        const c = combineAlleles(a, b)
        counts[c] = (counts[c] ?? 0) + 1
        total++
      }
    }
    const ratioStr = Object.entries(counts)
      .map(([k, v]) => `${k}: ${((v / total) * 100).toFixed(1)}% (${v}/${total})`)
      .join(' · ')
    return {
      id: 'custom',
      title: `Phép lai tự nhập: ${customP1 || 'Aa'} × ${customP2 || 'Aa'}`,
      grade: 'Tự do',
      p1Gametes: g1,
      p2Gametes: g2,
      summary: ratioStr,
      phenoRatio: `Tổng ${total} tổ hợp giao tử · ${Object.keys(counts).length} kiểu gen khác nhau`,
    }
  }, [useCustomCross, mendelId, customP1, customP2])
  const visibleOrganelles = ORGANELLES.filter((o) => cellType === 'plant' || !o.plantOnly)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'dna3d' as const, label: 'Xoắn kép ADN 3D & Dịch mã Protein', icon: Dna },
          { id: 'mendel' as const, label: 'Phòng Lai Mendel & Bảng Punnett', icon: GitBranch },
          { id: 'cell' as const, label: 'Kính Hiển Vi Tế Bào (Động/Thực vật)', icon: Microscope },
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
                  ? 'border-rose-600 bg-rose-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              )}
            >
              <Icon className="h-3.5 w-3.5" /> {item.label}
            </button>
          )
        })}
      </div>

      {tab === 'dna3d' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
            <canvas ref={canvasRef} className="h-[260px] w-full rounded-xl border border-slate-200 dark:border-slate-800 sm:h-[310px]" />

            <div className="space-y-2 p-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Nhập mạch gốc ADN (3&apos; → 5&apos;, chỉ gồm A, T, G, C):
              </label>
              <input
                type="text"
                value={dnaInput}
                onChange={(e) => setDnaInput(e.target.value.toUpperCase())}
                maxLength={120}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm font-bold tracking-widest text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="flex flex-wrap gap-1.5">
                {['TACGGACTTAGCGATATT', 'TACAAACCCTTTGGGATC', 'TACGCTAGCGTACGTACT'].map((seq) => (
                  <button
                    key={seq}
                    type="button"
                    onClick={() => setDnaInput(seq)}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  >
                    Mẫu: {seq.slice(0, 9)}...
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">🔬 Phiên mã mARN & Dịch mã Axit Amin</h3>
            <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 font-mono text-xs dark:bg-slate-800/80">
              <p className="text-indigo-700 dark:text-indigo-300"><strong>Mạch gốc 3&apos;:</strong> {cleanDna}</p>
              <p className="text-sky-700 dark:text-sky-300"><strong>Bổ sung 5&apos;:</strong> {compDna}</p>
              <p className="text-rose-700 dark:text-rose-300"><strong>mARN 5&apos;→3&apos;:</strong> {mrna}</p>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">Chuỗi Polypeptide dịch mã:</p>
              <div className="flex flex-wrap gap-1.5">
                {aminoChain.map((item, idx) => (
                  <span
                    key={`${item.codon}-${idx}`}
                    className={cn(
                      'rounded-lg px-2 py-1 text-[11px] font-bold',
                      item.aa === 'STOP'
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                        : item.codon === 'AUG'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200'
                    )}
                  >
                    {item.codon} → {item.aa}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
                <div className="text-[11px] text-slate-500">Tổng số Nu (N)</div>
                <div className="text-base font-black text-emerald-700 dark:text-emerald-300">{dnaMetrics.N} Nu</div>
              </div>
              <div className="rounded-xl bg-sky-50 p-2.5 dark:bg-sky-950/40">
                <div className="text-[11px] text-slate-500">Chiều dài gen (L)</div>
                <div className="text-base font-black text-sky-700 dark:text-sky-300">{dnaMetrics.L} Å</div>
              </div>
              <div className="rounded-xl bg-amber-50 p-2.5 dark:bg-amber-950/40">
                <div className="text-[11px] text-slate-500">Liên kết Hiđrô (H)</div>
                <div className="text-base font-black text-amber-700 dark:text-amber-300">{dnaMetrics.H} LK</div>
              </div>
              <div className="rounded-xl bg-rose-50 p-2.5 dark:bg-rose-950/40">
                <div className="text-[11px] text-slate-500">A = T / G = C</div>
                <div className="text-base font-black text-rose-700 dark:text-rose-300">{dnaMetrics.A} / {dnaMetrics.G}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'mendel' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2">
            {/* Free Custom Cross Input */}
            <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-3 dark:border-rose-900 dark:bg-rose-950/30 space-y-2">
              <div className="text-xs font-black text-rose-800 dark:text-rose-200">
                ✍️ Tự nhập kiểu gen bố mẹ (1 hoặc 2 cặp gen, VD: AaBb × Aabb)
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={customP1}
                  onChange={(e) => {
                    setCustomP1(e.target.value)
                    setUseCustomCross(true)
                  }}
                  placeholder="P1 (VD: AaBb)"
                  className="w-full rounded-lg border border-rose-300 bg-white px-2.5 py-1.5 font-mono text-xs font-bold dark:border-rose-800 dark:bg-slate-950"
                />
                <span className="font-black text-rose-600">×</span>
                <input
                  type="text"
                  value={customP2}
                  onChange={(e) => {
                    setCustomP2(e.target.value)
                    setUseCustomCross(true)
                  }}
                  placeholder="P2 (VD: Aabb)"
                  className="w-full rounded-lg border border-rose-300 bg-white px-2.5 py-1.5 font-mono text-xs font-bold dark:border-rose-800 dark:bg-slate-950"
                />
              </div>
            </div>

            {MENDEL_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setMendelId(p.id)
                  setUseCustomCross(false)
                }}
                className={cn(
                  'w-full rounded-xl border p-3 text-left transition',
                  !useCustomCross && mendelId === p.id
                    ? 'border-rose-500 bg-rose-50/90 shadow-sm dark:border-rose-700 dark:bg-rose-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900 dark:text-white">{p.title}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {p.grade}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{p.phenoRatio}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">📊 Bảng Punnett Tự Động · {mendel.title}</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-center text-xs">
                <thead>
                  <tr>
                    <th className="border border-slate-200 bg-slate-100 p-2 font-black dark:border-slate-700 dark:bg-slate-800">
                      ♂ \ ♀
                    </th>
                    {mendel.p2Gametes.map((g2, j) => (
                      <th key={`${g2}-${j}`} className="border border-slate-200 bg-sky-50 p-2 font-black text-sky-700 dark:border-slate-700 dark:bg-sky-950/50 dark:text-sky-300">
                        {g2}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mendel.p1Gametes.map((g1, i) => (
                    <tr key={`${g1}-${i}`}>
                      <th className="border border-slate-200 bg-rose-50 p-2 font-black text-rose-700 dark:border-slate-700 dark:bg-rose-950/50 dark:text-rose-300">
                        {g1}
                      </th>
                      {mendel.p2Gametes.map((g2, j) => {
                        const combo = combineAlleles(g1, g2)
                        const isRec = combo === 'aa' || combo === 'aabb' || combo === 'XᵃY' || combo === 'IᴼIᴼ'
                        return (
                          <td
                            key={`${i}-${j}`}
                            className={cn(
                              'border border-slate-200 p-2.5 font-mono font-bold dark:border-slate-700',
                              isRec
                                ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                                : 'bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100'
                            )}
                          >
                            {combo}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="rounded-xl bg-rose-50/80 p-3 text-xs space-y-1 text-slate-700 dark:bg-rose-950/30 dark:text-slate-200">
              <p><strong>• Kiểu gen:</strong> {mendel.summary}</p>
              <p><strong>• Kiểu hình:</strong> {mendel.phenoRatio}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'cell' && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-black text-slate-900 dark:text-white">🔬 Bấm trực tiếp vào bào quan để soi chi tiết</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setCellType('plant')}
                  className={cn('rounded-lg px-2.5 py-1 text-xs font-bold', cellType === 'plant' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300')}
                >
                  🌿 Tế bào Thực vật
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCellType('animal')
                    if (selectedOrg.plantOnly) setSelectedOrg(ORGANELLES[0])
                  }}
                  className={cn('rounded-lg px-2.5 py-1 text-xs font-bold', cellType === 'animal' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300')}
                >
                  🐾 Tế bào Động vật
                </button>
              </div>
            </div>

            <svg viewBox="0 0 390 275" className="w-full rounded-xl bg-slate-50 dark:bg-slate-950">
              {cellType === 'plant' ? (
                <>
                  <rect x="28" y="20" width="334" height="235" rx="28" fill="#dcfce7" stroke="#15803d" strokeWidth="8" />
                  <rect x="40" y="32" width="310" height="211" rx="20" fill="#ecfdf5" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="5 3" />
                </>
              ) : (
                <ellipse cx="195" cy="138" rx="164" ry="114" fill="#fff1f2" stroke="#e11d48" strokeWidth="5" />
              )}

              {visibleOrganelles.map((org) => {
                const active = selectedOrg.id === org.id
                return (
                  <g key={org.id} onClick={() => setSelectedOrg(org)} className="cursor-pointer">
                    <circle
                      cx={org.cx}
                      cy={org.cy}
                      r={org.id === 'nucleus' ? 36 : org.id === 'vacuole' ? 30 : 22}
                      fill={org.color}
                      opacity={active ? 0.96 : 0.78}
                      stroke={active ? '#0f172a' : '#ffffff'}
                      strokeWidth={active ? 3.5 : 2}
                    />
                    <text
                      x={org.cx}
                      y={org.cy + 4}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {org.name.split(' ')[0]}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3">
            <span className="inline-block rounded-full px-3 py-0.5 text-[11px] font-bold text-white" style={{ backgroundColor: selectedOrg.color }}>
              {cellType === 'plant' ? 'Tế bào Thực vật (Có thành Xenlulozơ)' : 'Tế bào Động vật (Không có thành TB)'}
            </span>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">{selectedOrg.name}</h3>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              <strong>Chức năng chính:</strong> {selectedOrg.role}
            </p>
            <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>🎯 Câu hỏi bẫy hay gặp:</strong> {selectedOrg.tip}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {visibleOrganelles.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setSelectedOrg(org)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 text-[11px] font-bold',
                    selectedOrg.id === org.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  )}
                >
                  {org.name.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
