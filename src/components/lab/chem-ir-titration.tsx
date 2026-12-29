'use client'

import { useMemo, useState } from 'react'
import { Activity, Droplets, Sparkles } from 'lucide-react'
import { NumericParamControl } from '@/components/lab/numeric-param-control'
import { cn } from '@/lib/utils'

interface IrCompound {
  id: string
  name: string
  formula: string
  group: string
  peaks: Array<{ wn: number; width: number; depth: number; label: string }>
  clue: string
}

const IR_COMPOUNDS: IrCompound[] = [
  {
    id: 'ethanol',
    name: 'Ethanol (Alcohol)',
    formula: 'C₂H₅OH',
    group: '–OH (Alcohol)',
    peaks: [
      { wn: 3350, width: 220, depth: 0.78, label: 'O–H tù rộng (3200–3550)' },
      { wn: 2970, width: 55, depth: 0.55, label: 'C–H no' },
      { wn: 1050, width: 45, depth: 0.65, label: 'C–O' },
    ],
    clue: 'Peak TÙ RỘNG đặc trưng ở 3350 cm⁻¹ và KHÔNG có peak C=O vùng 1700 cm⁻¹!',
  },
  {
    id: 'acid',
    name: 'Acetic acid (Carboxylic Acid)',
    formula: 'CH₃COOH',
    group: '–COOH (Axit)',
    peaks: [
      { wn: 3000, width: 420, depth: 0.72, label: 'O–H axit rất rộng (2500–3300)' },
      { wn: 1715, width: 45, depth: 0.88, label: 'C=O nhọn mạnh (1715)' },
      { wn: 1280, width: 50, depth: 0.55, label: 'C–O' },
    ],
    clue: 'Combo nhận diện ngay: vừa có vùng cực rộng 2500–3300 cm⁻¹ (–OH axit) VỪA có đỉnh nhọn mạnh 1715 cm⁻¹ (C=O)!',
  },
  {
    id: 'ester',
    name: 'Ethyl acetate (Ester)',
    formula: 'CH₃COOC₂H₅',
    group: '–COO– (Ester)',
    peaks: [
      { wn: 2980, width: 55, depth: 0.45, label: 'C–H' },
      { wn: 1740, width: 40, depth: 0.9, label: 'C=O Ester (1735–1750)' },
      { wn: 1240, width: 55, depth: 0.78, label: 'C–O–C mạnh' },
    ],
    clue: 'Có peak NHỌN MẠNH C=O ở 1740 cm⁻¹ và SẠCH BÓNG vùng 3200–3600 cm⁻¹ (không có –OH)!',
  },
  {
    id: 'aldehyde',
    name: 'Ethanal (Aldehyde)',
    formula: 'CH₃CHO',
    group: '–CHO (Aldehyde)',
    peaks: [
      { wn: 2820, width: 35, depth: 0.55, label: 'C–H (CHO) 2820' },
      { wn: 2720, width: 35, depth: 0.52, label: 'C–H (CHO) 2720' },
      { wn: 1725, width: 42, depth: 0.88, label: 'C=O (1725)' },
    ],
    clue: 'Cặp peak đôi “răng nanh” ở 2720 & 2820 cm⁻¹ + đỉnh C=O ở 1725 cm⁻¹ là chữ ký độc quyền của Aldehyde!',
  },
  {
    id: 'amine',
    name: 'Ethylamine (Amine bậc 1)',
    formula: 'C₂H₅NH₂',
    group: '–NH₂ (Amine)',
    peaks: [
      { wn: 3380, width: 42, depth: 0.52, label: 'N–H (đỉnh đôi 1)' },
      { wn: 3300, width: 42, depth: 0.48, label: 'N–H (đỉnh đôi 2)' },
      { wn: 2950, width: 60, depth: 0.62, label: 'C–H' },
      { wn: 1610, width: 50, depth: 0.48, label: 'N–H uốn' },
    ],
    clue: 'Amine bậc 1 (–NH₂) có 2 mũi nhọn nhỏ song song ở vùng 3300–3400 cm⁻¹!',
  },
]

export function IrSpectrumLab() {
  const [compId, setCompId] = useState('ester')
  const [quizMode, setQuizMode] = useState(false)
  const [quizGuess, setQuizGuess] = useState<string | null>(null)
  const comp = IR_COMPOUNDS.find((c) => c.id === compId) ?? IR_COMPOUNDS[0]

  // Build SVG path from wavenumber 4000 -> 500 cm^-1
  const pathD = useMemo(() => {
    const pts: string[] = []
    const steps = 220
    for (let i = 0; i <= steps; i++) {
      const wn = 4000 - (3500 * i) / steps
      let trans = 0.94 // baseline 94%
      for (const pk of comp.peaks) {
        const d = (wn - pk.wn) / pk.width
        trans -= pk.depth * Math.exp(-d * d)
      }
      trans = Math.max(0.06, Math.min(0.96, trans))
      const x = 44 + ((4000 - wn) / 3500) * 580
      const y = 26 + (1 - trans) * 210
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    }
    return pts.join(' ')
  }, [comp])

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-700 dark:text-emerald-300">
            <Activity className="h-4 w-4" /> Trạm Đọc Phổ Hồng Ngoại (IR) Chuẩn TN THPT 2025–2027
          </span>
          <button
            type="button"
            onClick={() => {
              const next = !quizMode
              setQuizMode(next)
              setQuizGuess(null)
              if (next) {
                const rand = IR_COMPOUNDS[Math.floor(Math.random() * IR_COMPOUNDS.length)]
                setCompId(rand.id)
              }
            }}
            className={cn(
              'rounded-lg px-3 py-1 text-xs font-extrabold transition',
              quizMode ? 'bg-rose-600 text-white' : 'bg-amber-500 text-white hover:bg-amber-600',
            )}
          >
            {quizMode ? 'Tắt Quiz (Hiện đáp án)' : '🎯 Bật Quiz Đoán Chất Từ Phổ IR'}
          </button>
        </div>

        {!quizMode && (
          <div className="flex flex-wrap gap-1.5">
            {IR_COMPOUNDS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCompId(c.id)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-bold transition',
                  compId === c.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
                )}
              >
                {c.formula} ({c.group.split(' ')[0]})
              </button>
            ))}
          </div>
        )}

        <svg viewBox="0 0 650 280" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
          {/* Grid & Wavenumber ticks */}
          {[4000, 3500, 3000, 2500, 2000, 1700, 1500, 1000, 500].map((wn) => {
            const x = 44 + ((4000 - wn) / 3500) * 580
            return (
              <g key={wn}>
                <line x1={x} y1={22} x2={x} y2={242} stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeDasharray="3 3" />
                <text x={x} y={260} textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="bold">{wn}</text>
              </g>
            )
          })}
          <text x={335} y={275} textAnchor="middle" fontSize="11" fill="#475569" fontWeight="bold">Số sóng (cm⁻¹)</text>

          {/* Spectrum curve */}
          <path d={pathD} fill="none" stroke="#059669" strokeWidth="2.6" />

          {/* Annotated key peaks */}
          {comp.peaks.map((pk) => {
            const x = 44 + ((4000 - pk.wn) / 3500) * 580
            const y = 26 + (1 - Math.max(0.08, 0.94 - pk.depth)) * 210
            return (
              <g key={pk.wn}>
                <circle cx={x} cy={y} r={4.5} fill="#e11d48" />
                {(!quizMode || quizGuess !== null) && (
                  <text x={x} y={Math.min(238, y + 16)} textAnchor="middle" fontSize="9.5" fill="#e11d48" fontWeight="bold">
                    {pk.wn}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3 text-xs">
        {quizMode ? (
          <div className="space-y-2.5">
            <h3 className="text-sm font-black text-rose-600">🎯 Đoán hợp chất từ phổ IR bên trái!</h3>
            <div className="space-y-1.5">
              {IR_COMPOUNDS.map((c) => {
                const picked = quizGuess === c.id
                const isRight = c.id === comp.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setQuizGuess(c.id)}
                    className={cn(
                      'w-full rounded-xl border px-3 py-2 text-left font-bold transition',
                      quizGuess === null
                        ? 'border-slate-200 bg-slate-50 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-800'
                        : isRight
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : picked
                        ? 'border-rose-500 bg-rose-50 text-rose-700'
                        : 'border-slate-200 opacity-50',
                    )}
                  >
                    {c.name} ({c.formula})
                  </button>
                )
              })}
            </div>
            {quizGuess !== null && (
              <div className="rounded-xl bg-amber-50 p-3 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                <p className="font-black">{quizGuess === comp.id ? '✅ CHÍNH XÁC TUYỆT ĐỐI!' : `❌ Đáp án đúng là ${comp.name}!`}</p>
                <p className="mt-1">{comp.clue}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              Nhóm chức: {comp.group}
            </span>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">{comp.name} · {comp.formula}</h3>
            <div className="space-y-1 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/80">
              {comp.peaks.map((p) => (
                <p key={p.wn}>• <strong>{p.wn} cm⁻¹:</strong> {p.label}</p>
              ))}
            </div>
            <p className="rounded-xl bg-amber-50 p-3 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>🔥 Mẹo đọc phổ 3 giây:</strong> {comp.clue}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export function TitrationCurveLab() {
  const [acidType, setAcidType] = useState<'strong' | 'weak'>('strong')
  const [cAcid, setCAcid] = useState(0.1) // M
  const [vAcid, setVAcid] = useState(25) // mL
  const [cBase, setCBase] = useState(0.1) // M
  const [vBase, setVBase] = useState(25) // mL added NaOH

  const vEq = (cAcid * vAcid) / Math.max(0.001, cBase)

  const calcPh = (vb: number) => {
    const na = cAcid * vAcid
    const nb = cBase * vb
    const vTot = Math.max(1, vAcid + vb)
    if (acidType === 'strong') {
      if (Math.abs(na - nb) < 1e-4) return 7
      if (na > nb) return Math.max(0, -Math.log10((na - nb) / vTot))
      return Math.min(14, 14 + Math.log10((nb - na) / vTot))
    } else {
      const pKa = 4.76 // CH3COOH
      const Ka = Math.pow(10, -pKa)
      if (vb <= 0.01) return Math.max(1, 0.5 * (pKa - Math.log10(Math.max(1e-5, cAcid))))
      if (na > nb + 1e-4) {
        return Math.max(1, Math.min(13, pKa + Math.log10(nb / (na - nb))))
      }
      if (Math.abs(na - nb) <= 1e-4) {
        const cSalt = na / vTot
        const Kb = 1e-14 / Ka
        const oh = Math.sqrt(Kb * cSalt)
        return Math.min(14, 14 + Math.log10(oh))
      }
      return Math.min(14, 14 + Math.log10((nb - na) / vTot))
    }
  }

  const curPh = calcPh(vBase)
  const vMax = Math.max(50, vEq * 2)

  const curvePath = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 140; i++) {
      const vb = (vMax * i) / 140
      const ph = calcPh(vb)
      const x = 44 + (vb / vMax) * 560
      const y = 240 - (ph / 14) * 210
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    }
    return pts.join(' ')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [acidType, cAcid, vAcid, cBase, vMax])

  const dotX = 44 + (Math.min(vMax, vBase) / vMax) * 560
  const dotY = 240 - (curPh / 14) * 210
  const eqX = 44 + (vEq / vMax) * 560
  const phenolColor = curPh < 8.2 ? 'Không màu' : curPh < 9.8 ? 'Hồng nhạt (Đạt điểm cuối chuẩn độ!)' : 'Hồng đậm (Dư NaOH)'

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-sky-700 dark:text-sky-300">
            <Droplets className="h-4 w-4" /> Đường Cong Chuẩn Độ Axit–Bazơ Live (pH theo V_NaOH)
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setAcidType('strong')}
              className={cn('rounded-lg px-2.5 py-1 text-xs font-bold', acidType === 'strong' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200')}
            >
              Axit mạnh HCl + NaOH
            </button>
            <button
              type="button"
              onClick={() => setAcidType('weak')}
              className={cn('rounded-lg px-2.5 py-1 text-xs font-bold', acidType === 'weak' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200')}
            >
              Axit yếu CH₃COOH + NaOH
            </button>
          </div>
        </div>

        <svg viewBox="0 0 640 275" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
          {/* Phenolphthalein transition band pH 8.2 - 10 */}
          <rect x="44" y={240 - (10 / 14) * 210} width="560" height={(1.8 / 14) * 210} fill="rgba(244, 114, 182, 0.22)" />
          <text x="598" y={240 - (9.1 / 14) * 210} textAnchor="end" fontSize="9.5" fill="#db2777" fontWeight="bold">Vùng đổi màu Phenolphthalein (8,2–10)</text>

          {/* Axes */}
          <line x1="44" y1="240" x2="610" y2="240" stroke="#64748b" strokeWidth="1.5" />
          <line x1="44" y1="22" x2="44" y2="240" stroke="#64748b" strokeWidth="1.5" />
          {[0, 2, 4, 7, 10, 12, 14].map((p) => (
            <text key={p} x="36" y={244 - (p / 14) * 210} textAnchor="end" fontSize="10" fill="#64748b" fontWeight="bold">{p}</text>
          ))}

          {/* Equivalence vertical line */}
          <line x1={eqX} y1="26" x2={eqX} y2="240" stroke="#f59e0b" strokeDasharray="5 4" strokeWidth="1.6" />
          <text x={eqX + 5} y="38" fontSize="10" fill="#d97706" fontWeight="bold">V_tđ = {vEq.toFixed(1)} mL</text>

          {/* Curve */}
          <path d={curvePath} fill="none" stroke="#0284c7" strokeWidth="2.8" />

          {/* Active drop dot */}
          <circle cx={dotX} cy={dotY} r="6" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
          <text x={Math.min(540, dotX + 10)} y={Math.max(36, dotY - 8)} fontSize="11" fill="#e11d48" fontWeight="bold">
            pH = {curPh.toFixed(2)}
          </text>
        </svg>
      </div>

      <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 text-xs">
        <h3 className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
          <Sparkles className="h-4 w-4 text-sky-500" /> Thông Số Chuẩn Độ Tự Do
        </h3>
        <NumericParamControl label="Nồng độ Axit C_a" value={cAcid} onChange={setCAcid} sliderMin={0.02} sliderMax={0.5} step={0.02} unit="M" minHard={0.005} />
        <NumericParamControl label="Thể tích Axit V_a" value={vAcid} onChange={setVAcid} sliderMin={10} sliderMax={100} step={5} unit="mL" minHard={1} />
        <NumericParamControl label="Nồng độ NaOH C_b" value={cBase} onChange={setCBase} sliderMin={0.02} sliderMax={0.5} step={0.02} unit="M" minHard={0.005} />
        <NumericParamControl label="Thể tích NaOH nhỏ xuống" value={vBase} onChange={setVBase} sliderMin={0} sliderMax={vMax} step={0.5} unit="mL" minHard={0} accentClass="accent-rose-600" valueColorClass="text-rose-600" />

        <button
          type="button"
          onClick={() => setVBase(Number(vEq.toFixed(2)))}
          className="w-full rounded-xl bg-amber-500 py-2 text-xs font-extrabold text-white hover:bg-amber-600"
        >
          🎯 Nhảy ngay tới Điểm Tương Đương (V = {vEq.toFixed(2)} mL)
        </button>

        <div className="rounded-xl bg-slate-50 p-3 space-y-1 dark:bg-slate-800/80">
          <p>• Điểm tương đương: <strong>V_tđ = {vEq.toFixed(2)} mL</strong> (pH = <strong>{calcPh(vEq).toFixed(2)}</strong>)</p>
          <p>• Chỉ thị Phenolphthalein: <strong>{phenolColor}</strong></p>
        </div>
      </div>
    </div>
  )
}
