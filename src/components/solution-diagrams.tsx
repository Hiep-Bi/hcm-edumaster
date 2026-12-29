'use client'

import type { DiagramSpec } from '@/types/master-bank'

function LpFeasibleRegionSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'lp_feasible_region' }>
}) {
  const maxX = Math.max(55, ...spec.vertices.map((v) => v.x + 12))
  const maxY = Math.max(55, ...spec.vertices.map((v) => v.y + 12))
  const sx = (x: number) => 46 + (x / maxX) * 300
  const sy = (y: number) => 188 - (y / maxY) * 155
  const polyPts = spec.vertices.map((v) => `${sx(v.x).toFixed(1)},${sy(v.y).toFixed(1)}`).join(' ')

  return (
    <svg viewBox="0 0 380 220" className="h-auto w-full max-w-[420px]">
      {/* Axes */}
      <line x1={46} y1={188} x2={358} y2={188} className="stroke-slate-500" strokeWidth={1.6} />
      <line x1={46} y1={22} x2={46} y2={188} className="stroke-slate-500" strokeWidth={1.6} />
      <text x={360} y={192} className="fill-slate-600 text-[10px] font-bold dark:fill-slate-300">x</text>
      <text x={42} y={18} className="fill-slate-600 text-[10px] font-bold dark:fill-slate-300">y</text>

      {/* Shaded feasible polygon */}
      <polygon
        points={polyPts}
        className="fill-sky-200/65 stroke-sky-600 dark:fill-sky-900/45 dark:stroke-sky-400"
        strokeWidth={2.2}
      />

      {/* Constraint labels */}
      <text x={245} y={42} className="fill-indigo-700 text-[9.5px] font-bold dark:fill-indigo-300">
        {spec.line1Label}
      </text>
      <text x={245} y={56} className="fill-rose-600 text-[9.5px] font-bold dark:fill-rose-400">
        {spec.line2Label}
      </text>

      {/* Vertices with highlighted optimal corner */}
      {spec.vertices.map((v) => (
        <g key={v.label}>
          <circle
            cx={sx(v.x)}
            cy={sy(v.y)}
            r={v.best ? 6 : 4}
            className={v.best ? 'fill-rose-600 stroke-white' : 'fill-blue-600'}
            strokeWidth={v.best ? 2 : 0}
          />
          <text
            x={sx(v.x) + (v.x === 0 ? 8 : 6)}
            y={sy(v.y) + (v.y === 0 ? 14 : -7)}
            className={
              v.best
                ? 'fill-rose-600 text-[10px] font-extrabold dark:fill-rose-400'
                : 'fill-slate-800 text-[9.5px] font-bold dark:fill-slate-200'
            }
          >
            {v.label}({v.x};{v.y}){v.value ? ` → ${v.value}` : ''}
          </text>
        </g>
      ))}
    </svg>
  )
}

function PistonThermoSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'piston_thermo' }>
}) {
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full max-w-[400px]">
      {/* Cylinder walls */}
      <path d="M 85 45 L 285 45 M 85 155 L 285 155 M 85 45 L 85 155" fill="none" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth={4} />
      {/* Gas chamber */}
      <rect x={88} y={48} width={118} height={104} className="fill-amber-100/75 dark:fill-amber-950/50" />
      {/* Gas molecules */}
      {[
        [110, 74], [148, 86], [176, 68], [122, 118], [164, 128], [186, 102],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={4.5} className="fill-amber-500" />
      ))}
      {/* Movable Piston */}
      <rect x={206} y={48} width={22} height={104} rx={3} className="fill-sky-600 stroke-sky-800 dark:fill-sky-500" strokeWidth={2} />
      <rect x={228} y={91} width={66} height={18} rx={3} className="fill-slate-500 dark:fill-slate-400" />

      {/* Heat arrow Q entering from bottom */}
      <path d="M 145 190 L 145 160" className="stroke-rose-600" strokeWidth={3} />
      <polygon points="145,154 139,164 151,164" className="fill-rose-600" />
      <text x={145} y={198} textAnchor="middle" className="fill-rose-600 text-[10.5px] font-extrabold dark:fill-rose-400">
        Nhiệt lượng {spec.qLabel}
      </text>

      {/* Work arrow A pushing piston right */}
      <path d="M 298 100 L 348 100" className="stroke-blue-600" strokeWidth={3} />
      <polygon points="354,100 344,94 344,106" className="fill-blue-600" />
      <text x={324} y={84} textAnchor="middle" className="fill-blue-700 text-[10px] font-extrabold dark:fill-blue-300">
        Sinh công
      </text>
      <text x={324} y={120} textAnchor="middle" className="fill-blue-700 text-[10px] font-extrabold dark:fill-blue-300">
        {spec.aLabel}
      </text>

      {/* ΔU badge */}
      <rect x={95} y={10} width={190} height={24} rx={8} className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/70" strokeWidth={1.5} />
      <text x={190} y={26} textAnchor="middle" className="fill-emerald-800 text-[10.5px] font-extrabold dark:fill-emerald-300">
        ΔU = Q + A = {spec.duLabel}
      </text>
    </svg>
  )
}

function CarnotEngineSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'carnot_engine' }>
}) {
  return (
    <svg viewBox="0 0 380 205" className="h-auto w-full max-w-[400px]">
      {/* Hot Reservoir */}
      <rect x={95} y={12} width={150} height={36} rx={10} className="fill-rose-100 stroke-rose-600 dark:fill-rose-950/60 dark:stroke-rose-400" strokeWidth={2} />
      <text x={170} y={34} textAnchor="middle" className="fill-rose-800 text-[11px] font-extrabold dark:fill-rose-200">
        Nguồn nóng: {spec.tHot}
      </text>

      {/* Arrow down to Engine */}
      <line x1={170} y1={48} x2={170} y2={76} className="stroke-rose-500" strokeWidth={3} />
      <polygon points="170,80 164,71 176,71" className="fill-rose-500" />
      <text x={148} y={66} textAnchor="end" className="fill-rose-600 text-[10px] font-bold">Q₁</text>

      {/* Engine Circle */}
      <circle cx={170} cy={104} r={24} className="fill-amber-100 stroke-amber-600 dark:fill-amber-950/70 dark:stroke-amber-400" strokeWidth={2.5} />
      <text x={170} y={108} textAnchor="middle" className="fill-amber-900 text-[10px] font-extrabold dark:fill-amber-200">Động cơ</text>

      {/* Useful Work Arrow Right */}
      <line x1={194} y1={104} x2={264} y2={104} className="stroke-emerald-600" strokeWidth={3} />
      <polygon points="270,104 260,98 260,110" className="fill-emerald-600" />
      <rect x={274} y={84} width={96} height={40} rx={10} className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60" strokeWidth={1.6} />
      <text x={322} y={101} textAnchor="middle" className="fill-emerald-800 text-[9.5px] font-bold dark:fill-emerald-200">Hiệu suất H</text>
      <text x={322} y={116} textAnchor="middle" className="fill-emerald-900 text-[11px] font-extrabold dark:fill-emerald-300">{spec.efficiency}</text>

      {/* Arrow down to Cold Reservoir */}
      <line x1={170} y1={128} x2={170} y2={156} className="stroke-sky-500" strokeWidth={3} />
      <polygon points="170,160 164,151 176,151" className="fill-sky-500" />
      <text x={148} y={146} textAnchor="end" className="fill-sky-600 text-[10px] font-bold">Q₂</text>

      {/* Cold Reservoir */}
      <rect x={95} y={160} width={150} height={36} rx={10} className="fill-sky-100 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth={2} />
      <text x={170} y={182} textAnchor="middle" className="fill-sky-800 text-[11px] font-extrabold dark:fill-sky-200">
        Nguồn lạnh: {spec.tCold}
      </text>
    </svg>
  )
}

function RadioactiveDecaySvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'radioactive_decay' }>
}) {
  const sx = (k: number) => 48 + (k / 4) * 290
  const sy = (frac: number) => 176 - frac * 140
  const pts = Array.from({ length: 41 }, (_, i) => {
    const k = (4 * i) / 40
    return `${i === 0 ? 'M' : 'L'} ${sx(k).toFixed(1)} ${sy(Math.pow(2, -k)).toFixed(1)}`
  }).join(' ')

  const hl = Math.max(1, Math.min(4, spec.highlightPeriods))
  const hlFrac = Math.pow(2, -hl)

  return (
    <svg viewBox="0 0 380 210" className="h-auto w-full max-w-[400px]">
      <line x1={48} y1={176} x2={352} y2={176} className="stroke-slate-500" strokeWidth={1.6} />
      <line x1={48} y1={24} x2={48} y2={176} className="stroke-slate-500" strokeWidth={1.6} />

      {/* Decay curve */}
      <path d={pts} fill="none" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth={2.8} />

      {/* Standard half-life markers 0T..3T */}
      {[0, 1, 2, 3].map((k) => {
        const f = Math.pow(2, -k)
        const active = k === hl
        return (
          <g key={k}>
            <line x1={sx(k)} y1={176} x2={sx(k)} y2={sy(f)} className={active ? 'stroke-rose-500' : 'stroke-slate-300 dark:stroke-slate-700'} strokeDasharray="4 3" strokeWidth={active ? 1.8 : 1.1} />
            <circle cx={sx(k)} cy={sy(f)} r={active ? 5.5 : 3.5} className={active ? 'fill-rose-600' : 'fill-indigo-500'} />
            <text x={sx(k)} y={192} textAnchor="middle" className={active ? 'fill-rose-600 text-[10px] font-extrabold' : 'fill-slate-600 text-[9.5px] font-bold dark:fill-slate-400'}>
              {k === 0 ? '0' : `${k}T`}
            </text>
            <text x={sx(k) + 6} y={sy(f) - 5} className={active ? 'fill-rose-600 text-[10px] font-extrabold dark:fill-rose-400' : 'fill-slate-500 text-[9px] font-semibold'}>
              {k === 0 ? '100%' : `1/${Math.pow(2, k)}`}
            </text>
          </g>
        )
      })}

      {/* Highlight result callout */}
      <rect x={158} y={24} width={192} height={42} rx={10} className="fill-rose-50 stroke-rose-400 dark:fill-rose-950/60" strokeWidth={1.5} />
      <text x={254} y={41} textAnchor="middle" className="fill-rose-800 text-[9.5px] font-bold dark:fill-rose-200">
        {spec.halfLifeLabel} · Còn {(hlFrac * 100).toFixed(1)}%
      </text>
      <text x={254} y={57} textAnchor="middle" className="fill-rose-700 text-[10.5px] font-extrabold dark:fill-rose-300">
        ⇒ {spec.resultLabel}
      </text>
    </svg>
  )
}

function GalvanicElectrolysisSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'galvanic_electrolysis' }>
}) {
  return (
    <svg viewBox="0 0 380 205" className="h-auto w-full max-w-[400px]">
      {/* External wire + electron flow */}
      <path d="M 96 68 L 96 26 L 284 26 L 284 68" fill="none" className="stroke-amber-500" strokeWidth={2.6} />
      <rect x={132} y={12} width={116} height={24} rx={8} className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/70" strokeWidth={1.4} />
      <text x={190} y={28} textAnchor="middle" className="fill-amber-900 text-[10px] font-extrabold dark:fill-amber-200">
        {spec.flowLabel}
      </text>

      {/* Beaker(s) */}
      <rect x={44} y={76} width={292} height={92} rx={12} className="fill-sky-100/60 stroke-slate-500 dark:fill-sky-950/40 dark:stroke-slate-500" strokeWidth={2} />

      {/* Left electrode */}
      <rect x={82} y={62} width={28} height={82} rx={4} className="fill-slate-600 stroke-slate-800 dark:fill-slate-400" strokeWidth={1.5} />
      <text x={96} y={160} textAnchor="middle" className="fill-slate-800 text-[10px] font-extrabold dark:fill-slate-200">
        {spec.leftLabel}
      </text>

      {/* Right electrode */}
      <rect x={270} y={62} width={28} height={82} rx={4} className="fill-orange-600 stroke-orange-800" strokeWidth={1.5} />
      <text x={284} y={160} textAnchor="middle" className="fill-orange-700 text-[10px] font-extrabold dark:fill-orange-300">
        {spec.rightLabel}
      </text>

      {/* Center ion badge */}
      <rect x={126} y={96} width={128} height={36} rx={10} className="fill-white/90 stroke-sky-400 dark:fill-slate-900" strokeWidth={1.4} />
      <text x={190} y={118} textAnchor="middle" className="fill-sky-800 text-[10px] font-bold dark:fill-sky-300">
        {spec.mode === 'galvanic' ? 'Cầu muối cân bằng ion' : spec.mode === 'titration' ? 'Điểm tương đương hồng nhạt' : 'Ion Cu²⁺ → bám Cathode'}
      </text>

      <text x={190} y={194} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-extrabold dark:fill-emerald-300">
        {spec.equationLabel}
      </text>
    </svg>
  )
}

function PedigreeTreeSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'pedigree_tree' }>
}) {
  return (
    <svg viewBox="0 0 380 205" className="h-auto w-full max-w-[400px]">
      {/* Gen I: Left parents Aa x Aa */}
      <rect x={44} y={22} width={24} height={24} className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth={2} />
      <line x1={68} y1={34} x2={114} y2={34} className="stroke-slate-600" strokeWidth={2} />
      <circle cx={126} cy={34} r={12} className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth={2} />
      <text x={91} y={16} textAnchor="middle" className="fill-indigo-700 text-[9.5px] font-bold dark:fill-indigo-300">Aa × Aa</text>

      {/* Gen I: Right parents Aa x Aa */}
      <rect x={238} y={22} width={24} height={24} className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth={2} />
      <line x1={262} y1={34} x2={308} y2={34} className="stroke-slate-600" strokeWidth={2} />
      <circle cx={320} cy={34} r={12} className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth={2} />
      <text x={285} y={16} textAnchor="middle" className="fill-indigo-700 text-[9.5px] font-bold dark:fill-indigo-300">{spec.noteTop}</text>

      {/* Vertical drop to Gen II */}
      <line x1={91} y1={34} x2={91} y2={68} className="stroke-slate-600" strokeWidth={1.8} />
      <line x1={56} y1={68} x2={132} y2={68} className="stroke-slate-600" strokeWidth={1.8} />
      <line x1={56} y1={68} x2={56} y2={88} className="stroke-slate-600" strokeWidth={1.8} />
      <line x1={132} y1={68} x2={132} y2={88} className="stroke-slate-600" strokeWidth={1.8} />

      <line x1={285} y1={34} x2={285} y2={68} className="stroke-slate-600" strokeWidth={1.8} />
      <line x1={246} y1={68} x2={322} y2={68} className="stroke-slate-600" strokeWidth={1.8} />
      <line x1={246} y1={68} x2={246} y2={88} className="stroke-slate-600" strokeWidth={1.8} />
      <line x1={322} y1={68} x2={322} y2={88} className="stroke-slate-600" strokeWidth={1.8} />

      {/* Gen II: Affected sibling (filled) + Normal husband/wife (2/3 Aa) */}
      <circle cx={56} cy={100} r={12} className="fill-rose-600 stroke-rose-800" strokeWidth={2} />
      <text x={56} y={126} textAnchor="middle" className="fill-rose-600 text-[9.5px] font-extrabold">Bệnh (aa)</text>

      <rect x={120} y={88} width={24} height={24} className="fill-sky-100 stroke-sky-600 dark:fill-sky-950" strokeWidth={2.2} />
      <text x={132} y={126} textAnchor="middle" className="fill-sky-700 text-[9.5px] font-extrabold dark:fill-sky-300">Chồng (2/3 Aa)</text>

      <circle cx={246} cy={100} r={12} className="fill-sky-100 stroke-sky-600 dark:fill-sky-950" strokeWidth={2.2} />
      <text x={246} y={126} textAnchor="middle" className="fill-sky-700 text-[9.5px] font-extrabold dark:fill-sky-300">{spec.noteBottom}</text>

      <rect x={310} y={88} width={24} height={24} className="fill-rose-600 stroke-rose-800" strokeWidth={2} />
      <text x={322} y={126} textAnchor="middle" className="fill-rose-600 text-[9.5px] font-extrabold">Bệnh (aa)</text>

      {/* Marriage line & Gen III child */}
      <line x1={144} y1={100} x2={234} y2={100} className="stroke-emerald-600" strokeWidth={2.2} />
      <line x1={189} y1={100} x2={189} y2={152} className="stroke-emerald-600" strokeWidth={2.2} />
      <rect x={108} y={154} width={164} height={36} rx={10} className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/70" strokeWidth={1.8} />
      <text x={190} y={176} textAnchor="middle" className="fill-emerald-900 text-[10.5px] font-extrabold dark:fill-emerald-200">
        {spec.probLabel}
      </text>
    </svg>
  )
}

function GeneCrossoverSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'gene_crossover' }>
}) {
  return (
    <svg viewBox="0 0 380 190" className="h-auto w-full max-w-[400px]">
      {/* Two homologous chromosomes */}
      <rect x={32} y={32} width={118} height={18} rx={9} className="fill-sky-500" />
      <text x={58} y={45} className="fill-white text-[11px] font-extrabold">A</text>
      <text x={122} y={45} className="fill-white text-[11px] font-extrabold">B</text>

      <rect x={32} y={70} width={118} height={18} rx={9} className="fill-rose-500" />
      <text x={58} y={83} className="fill-white text-[11px] font-extrabold">a</text>
      <text x={122} y={83} className="fill-white text-[11px] font-extrabold">b</text>

      {/* Crossing X arrow */}
      <path d="M 88 52 L 106 68 M 106 52 L 88 68" className="stroke-amber-500" strokeWidth={2.5} />
      <text x={91} y={114} textAnchor="middle" className="fill-slate-700 text-[10.5px] font-extrabold dark:fill-slate-200">
        {spec.parentLabel} (f = {spec.fPercent}%)
      </text>

      {/* Arrow to gametes */}
      <line x1={160} y1={60} x2={198} y2={60} className="stroke-slate-500" strokeWidth={2.4} />
      <polygon points="204,60 194,54 194,66" className="fill-slate-500" />

      {/* Linked gametes box */}
      <rect x={212} y={18} width={154} height={48} rx={10} className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60" strokeWidth={1.6} />
      <text x={289} y={37} textAnchor="middle" className="fill-emerald-800 text-[10px] font-extrabold dark:fill-emerald-300">Giao tử Liên kết</text>
      <text x={289} y={54} textAnchor="middle" className="fill-emerald-900 text-[10.5px] font-bold dark:fill-emerald-200">{spec.linkedLabel}</text>

      {/* Recombinant gametes box */}
      <rect x={212} y={78} width={154} height={48} rx={10} className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/60" strokeWidth={1.6} />
      <text x={289} y={97} textAnchor="middle" className="fill-amber-800 text-[10px] font-extrabold dark:fill-amber-300">Giao tử Hoán vị</text>
      <text x={289} y={114} textAnchor="middle" className="fill-amber-900 text-[10.5px] font-bold dark:fill-amber-200">{spec.recombLabel}</text>

      <text x={190} y={165} textAnchor="middle" className="fill-indigo-700 text-[10px] font-bold dark:fill-indigo-300">
        💡 Mẹo nhớ: Liên kết = (1 − f)/2 · Hoán vị = f/2 · Tổng 4 loại = 100%!
      </text>
    </svg>
  )
}

function VisualStepFlowSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'visual_step_flow' }>
}) {
  const palette =
    spec.theme === 'emerald'
      ? { box: 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60', badge: 'fill-emerald-600', title: 'fill-emerald-900 dark:fill-emerald-200' }
      : spec.theme === 'amber'
      ? { box: 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/60', badge: 'fill-amber-600', title: 'fill-amber-900 dark:fill-amber-200' }
      : spec.theme === 'rose'
      ? { box: 'fill-rose-50 stroke-rose-500 dark:fill-rose-950/60', badge: 'fill-rose-600', title: 'fill-rose-900 dark:fill-rose-200' }
      : spec.theme === 'violet'
      ? { box: 'fill-violet-50 stroke-violet-500 dark:fill-violet-950/60', badge: 'fill-violet-600', title: 'fill-violet-900 dark:fill-violet-200' }
      : { box: 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/60', badge: 'fill-sky-600', title: 'fill-sky-900 dark:fill-sky-200' }

  const steps = spec.steps.slice(0, 3)
  return (
    <svg viewBox="0 0 420 130" className="h-auto w-full max-w-[440px]">
      {steps.map((st, idx) => {
        const x = 10 + idx * 140
        return (
          <g key={st.badge}>
            <rect x={x} y={16} width={120} height={96} rx={12} className={palette.box} strokeWidth={1.8} />
            <rect x={x + 8} y={24} width={66} height={18} rx={6} className={palette.badge} />
            <text x={x + 41} y={36} textAnchor="middle" className="fill-white text-[9px] font-extrabold">{st.badge}</text>
            <text x={x + 60} y={60} textAnchor="middle" className={`${palette.title} text-[10px] font-extrabold`}>
              {st.title.slice(0, 20)}
            </text>
            <text x={x + 60} y={82} textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold dark:fill-slate-300">
              {st.detail.slice(0, 22)}
            </text>
            {idx < steps.length - 1 && (
              <>
                <line x1={x + 122} y1={64} x2={x + 135} y2={64} className="stroke-slate-400" strokeWidth={2.2} />
                <polygon points={`${x + 139},64 ${x + 132},59 ${x + 132},69`} className="fill-slate-400" />
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export function ExtendedSolutionDiagram({ spec }: { spec: DiagramSpec }) {
  if (spec.type === 'lp_feasible_region') return <LpFeasibleRegionSvg spec={spec} />
  if (spec.type === 'piston_thermo') return <PistonThermoSvg spec={spec} />
  if (spec.type === 'carnot_engine') return <CarnotEngineSvg spec={spec} />
  if (spec.type === 'radioactive_decay') return <RadioactiveDecaySvg spec={spec} />
  if (spec.type === 'galvanic_electrolysis') return <GalvanicElectrolysisSvg spec={spec} />
  if (spec.type === 'pedigree_tree') return <PedigreeTreeSvg spec={spec} />
  if (spec.type === 'gene_crossover') return <GeneCrossoverSvg spec={spec} />
  if (spec.type === 'visual_step_flow') return <VisualStepFlowSvg spec={spec} />
  return null
}
