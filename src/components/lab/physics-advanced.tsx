'use client'

import { useEffect, useRef, useState } from 'react'
import { Orbit, Radio, RotateCcw, Sparkles, Zap } from 'lucide-react'
import { NumericParamControl } from '@/components/lab/numeric-param-control'
import { cn } from '@/lib/utils'

export type AdvPhysicsMode = 'waves' | 'efield' | 'orbit'

export function PhysicsAdvancedPanel({ mode }: { mode: AdvPhysicsMode }) {
  // Wave interference
  const [lambda, setLambda] = useState(2.5) // cm
  const [sourceDist, setSourceDist] = useState(12) // cm (S1S2)
  const [waveSpeed, setWaveSpeed] = useState(1.8)

  // Electric field 2 charges
  const [q1, setQ1] = useState(4) // uC
  const [q2, setQ2] = useState(-4) // uC
  const [chargeDist, setChargeDist] = useState(10) // cm

  // Kepler Orbit
  const [orbitV, setOrbitV] = useState(7.9) // km/s (7.9 ~ circular LEO, 9.8 ~ ellipse, >= 11.2 ~ escape)
  const [orbitSeed, setOrbitSeed] = useState(0)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const satRef = useRef<{ x: number; y: number; vx: number; vy: number; trail: Array<[number, number]> }>({
    x: 0,
    y: -115,
    vx: 2.3,
    vy: 0,
    trail: [],
  })

  useEffect(() => {
    const vNorm = (orbitV / 7.9) * 2.25
    satRef.current = { x: 0, y: -115, vx: vNorm, vy: 0, trail: [] }
  }, [orbitV, orbitSeed, mode])

  useEffect(() => {
    let raf = 0
    let t = 0

    const draw = () => {
      t += 0.09
      const canvas = canvasRef.current
      if (!canvas) { raf = requestAnimationFrame(draw); return }
      const ctx = canvas.getContext('2d')
      if (!ctx) { raf = requestAnimationFrame(draw); return }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = canvas.clientWidth || 680
      const H = canvas.clientHeight || 400
      if (canvas.width !== Math.floor(W * dpr) || canvas.height !== Math.floor(H * dpr)) {
        canvas.width = Math.floor(W * dpr)
        canvas.height = Math.floor(H * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (mode === 'waves') {
        // Real-time 2D Wave Interference field (fast downsampled pixel buffer!)
        const gridW = 140
        const gridH = 84
        const cellW = W / gridW
        const cellH = H / gridH
        const safeLam = Math.max(0.4, lambda)
        const k = (2 * Math.PI) / safeLam
        const spanCm = Math.max(20, sourceDist * 2.1)
        const s1x = -sourceDist / 2
        const s2x = sourceDist / 2

        for (let gy = 0; gy < gridH; gy++) {
          const wy = ((gy / gridH) - 0.5) * spanCm * (H / W)
          for (let gx = 0; gx < gridW; gx++) {
            const wx = ((gx / gridW) - 0.5) * spanCm
            const d1 = Math.hypot(wx - s1x, wy)
            const d2 = Math.hypot(wx - s2x, wy)
            const u = Math.sin(k * d1 - t * waveSpeed) + Math.sin(k * d2 - t * waveSpeed) // -2..2
            const norm = (u + 2) / 4 // 0..1
            const r = Math.round(8 + norm * 30)
            const g = Math.round(35 + norm * 175)
            const b = Math.round(85 + norm * 170)
            ctx.fillStyle = `rgb(${r},${g},${b})`
            ctx.fillRect(gx * cellW, gy * cellH, cellW + 0.8, cellH + 0.8)
          }
        }

        // Source dots S1, S2
        const toSx = (wx: number) => (wx / spanCm + 0.5) * W
        const sy = H * 0.5
        ;[
          { x: toSx(s1x), label: 'S₁' },
          { x: toSx(s2x), label: 'S₂' },
        ].forEach((s) => {
          ctx.fillStyle = '#f43f5e'
          ctx.beginPath(); ctx.arc(s.x, sy, 6, 0, Math.PI * 2); ctx.fill()
          ctx.fillStyle = '#ffffff'
          ctx.font = 'bold 12px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText(s.label, s.x, sy - 11)
        })
      } else if (mode === 'efield') {
        const isDark = document.documentElement.classList.contains('dark')
        ctx.fillStyle = isDark ? '#070b14' : '#f8fafc'
        ctx.fillRect(0, 0, W, H)

        const span = Math.max(18, chargeDist * 2.2)
        const x1 = -chargeDist / 2
        const x2 = chargeDist / 2
        const toSx = (wx: number) => (wx / span + 0.5) * W
        const toSy = (wy: number) => H * 0.5 - (wy / span) * W

        // Vector field grid
        const cols = 22
        const rows = 14
        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            const wx = ((i + 0.5) / cols - 0.5) * span
            const wy = (0.5 - (j + 0.5) / rows) * span * (H / W)
            const dx1 = wx - x1, dy1 = wy
            const r1sq = dx1 * dx1 + dy1 * dy1 + 0.45
            const dx2 = wx - x2, dy2 = wy
            const r2sq = dx2 * dx2 + dy2 * dy2 + 0.45

            const ex = (q1 * dx1) / Math.pow(r1sq, 1.5) + (q2 * dx2) / Math.pow(r2sq, 1.5)
            const ey = (q1 * dy1) / Math.pow(r1sq, 1.5) + (q2 * dy2) / Math.pow(r2sq, 1.5)
            const mag = Math.hypot(ex, ey)
            if (mag < 1e-4) continue

            const ux = ex / mag
            const uy = ey / mag
            const len = Math.min(18, 6 + Math.log1p(mag * 40) * 3.5)
            const sx = toSx(wx)
            const sy = toSy(wy)
            const tx = sx + ux * len
            const ty = sy - uy * len

            const hue = Math.max(0, 210 - Math.min(180, mag * 600))
            ctx.strokeStyle = `hsl(${hue}, 88%, 52%)`
            ctx.lineWidth = 1.8
            ctx.beginPath()
            ctx.moveTo(sx, sy)
            ctx.lineTo(tx, ty)
            ctx.stroke()

            ctx.fillStyle = `hsl(${hue}, 88%, 52%)`
            ctx.beginPath()
            ctx.arc(tx, ty, 2.2, 0, Math.PI * 2)
            ctx.fill()
          }
        }

        // Charges q1, q2
        ;[
          { sx: toSx(x1), q: q1, name: 'q₁' },
          { sx: toSx(x2), q: q2, name: 'q₂' },
        ].forEach((c) => {
          const col = c.q >= 0 ? '#ef4444' : '#3b82f6'
          ctx.fillStyle = col
          ctx.beginPath(); ctx.arc(c.sx, H * 0.5, 16, 0, Math.PI * 2); ctx.fill()
          ctx.fillStyle = '#ffffff'
          ctx.font = 'bold 13px sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(c.q >= 0 ? '+' : '−', c.sx, H * 0.5)
          ctx.textBaseline = 'alphabetic'
          ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a'
          ctx.font = 'bold 11px sans-serif'
          ctx.fillText(`${c.name} = ${c.q} μC`, c.sx, H * 0.5 + 30)
        })
      } else {
        // Kepler Orbital Gravity simulation (Velocity Verlet)
        ctx.fillStyle = '#050816'
        ctx.fillRect(0, 0, W, H)

        // Starfield
        ctx.fillStyle = 'rgba(255,255,255,0.45)'
        for (let i = 0; i < 45; i++) {
          const sx = ((i * 197) % W)
          const sy = ((i * 113) % H)
          ctx.fillRect(sx, sy, 1.5, 1.5)
        }

        const cx = W * 0.5
        const cy = H * 0.5
        const GM = 580
        const sat = satRef.current

        for (let sub = 0; sub < 3; sub++) {
          const r2 = sat.x * sat.x + sat.y * sat.y
          const r = Math.max(26, Math.sqrt(r2))
          const ax = (-GM * sat.x) / (r * r * r)
          const ay = (-GM * sat.y) / (r * r * r)
          sat.vx += ax * 0.45
          sat.vy += ay * 0.45
          sat.x += sat.vx * 0.45
          sat.y += sat.vy * 0.45
        }
        sat.trail.push([sat.x, sat.y])
        if (sat.trail.length > 260) sat.trail.shift()

        // Earth at center
        const earthGrad = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 24)
        earthGrad.addColorStop(0, '#38bdf8')
        earthGrad.addColorStop(0.65, '#1d4ed8')
        earthGrad.addColorStop(1, '#0f172a')
        ctx.fillStyle = earthGrad
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill()

        // Orbital trail
        if (sat.trail.length > 1) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)'
          ctx.lineWidth = 2.2
          ctx.beginPath()
          sat.trail.forEach(([tx, ty], idx) => {
            if (idx === 0) ctx.moveTo(cx + tx, cy + ty)
            else ctx.lineTo(cx + tx, cy + ty)
          })
          ctx.stroke()
        }

        // Satellite
        ctx.fillStyle = '#facc15'
        ctx.beginPath(); ctx.arc(cx + sat.x, cy + sat.y, 6, 0, Math.PI * 2); ctx.fill()

        ctx.fillStyle = '#e2e8f0'
        ctx.font = 'bold 12px sans-serif'
        ctx.textAlign = 'left'
        const status =
          orbitV < 7.5 ? 'Quỹ đạo Elip thấp (rơi gần Trái Đất)' : orbitV <= 8.3 ? 'Quỹ đạo Tròn (Vận tốc vũ trụ cấp I ≈ 7,9 km/s)' : orbitV < 11.2 ? 'Quỹ đạo Elip Kepler mở rộng' : '🚀 Đạt Vận tốc vũ trụ cấp II (≥ 11,2 km/s) — Thoát ly!'
        ctx.fillText(`🛰️ ${status}`, 14, 24)
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [mode, lambda, sourceDist, waveSpeed, q1, q2, chargeDist, orbitV])

  // Exact physics numbers
  const maxK = Math.floor(sourceDist / Math.max(0.1, lambda))
  const maxNodesCount = 2 * maxK + 1
  const minK = Math.floor(sourceDist / Math.max(0.1, lambda) - 0.5)
  const minNodesCount = Math.max(0, 2 * (minK + 1))

  const coulombF = (9e9 * Math.abs(q1 * 1e-6 * q2 * 1e-6)) / Math.pow(Math.max(0.005, chargeDist / 100), 2)

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
            {mode === 'waves' ? <Radio className="h-4 w-4" /> : mode === 'efield' ? <Zap className="h-4 w-4" /> : <Orbit className="h-4 w-4" />}
            {mode === 'waves' ? 'Trường Giao Thoa Sóng 2 Nguồn 2D (60fps)' : mode === 'efield' ? 'Lưới Vectơ Điện Trường 2 Điện Tích Điểm' : 'Mô Phỏng Lực Hấp Dẫn Newton–Kepler'}
          </span>
          {mode === 'orbit' && (
            <button
              type="button"
              onClick={() => setOrbitSeed((s) => s + 1)}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Phóng lại vệ tinh
            </button>
          )}
        </div>
        <canvas ref={canvasRef} className="h-[340px] w-full rounded-xl border border-slate-200 dark:border-slate-800 sm:h-[420px]" />
      </div>

      <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 text-xs">
        <h3 className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
          <Sparkles className="h-4 w-4 text-amber-500" /> Nhập Thông Số Tự Do
        </h3>

        {mode === 'waves' && (
          <div className="space-y-3">
            <NumericParamControl label="Bước sóng λ" value={lambda} onChange={setLambda} sliderMin={0.8} sliderMax={8} step={0.2} unit="cm" minHard={0.4} />
            <NumericParamControl label="Khoảng cách S₁S₂" value={sourceDist} onChange={setSourceDist} sliderMin={4} sliderMax={30} step={0.5} unit="cm" minHard={1} />
            <NumericParamControl label="Tốc độ truyền sóng" value={waveSpeed} onChange={setWaveSpeed} sliderMin={0.4} sliderMax={4} step={0.2} minHard={0.1} />

            <div className="rounded-xl bg-sky-50/80 p-3 space-y-1.5 text-slate-700 dark:bg-sky-950/40 dark:text-slate-200">
              <p className="font-black text-sky-700 dark:text-sky-300">2 nguồn cùng pha (Δφ = 0):</p>
              <p>• Số vân <strong>Cực đại</strong> trên S₁S₂: <strong>{maxNodesCount} vân</strong></p>
              <p>• Số vân <strong>Cực tiểu</strong> trên S₁S₂: <strong>{minNodesCount} vân</strong></p>
              <p className="text-[11px]">💡 Công thức nhanh: −S₁S₂/λ &lt; k &lt; S₁S₂/λ.</p>
            </div>
          </div>
        )}

        {mode === 'efield' && (
          <div className="space-y-3">
            <NumericParamControl label="Điện tích q₁ (âm/dương)" value={q1} onChange={setQ1} sliderMin={-10} sliderMax={10} step={1} unit="μC" accentClass="accent-rose-600" valueColorClass="text-rose-600" />
            <NumericParamControl label="Điện tích q₂ (âm/dương)" value={q2} onChange={setQ2} sliderMin={-10} sliderMax={10} step={1} unit="μC" accentClass="accent-blue-600" valueColorClass="text-blue-600" />
            <NumericParamControl label="Khoảng cách r" value={chargeDist} onChange={setChargeDist} sliderMin={4} sliderMax={30} step={1} unit="cm" minHard={1} />

            <div className="rounded-xl bg-amber-50/80 p-3 space-y-1.5 text-slate-700 dark:bg-amber-950/30 dark:text-slate-200">
              <p>• Lực tương tác Coulomb: <strong>F = {coulombF.toFixed(2)} N</strong></p>
              <p>• Loại tương tác: <strong>{q1 * q2 < 0 ? 'HÚT NHAU (trái dấu)' : q1 * q2 > 0 ? 'ĐẨY NHAU (cùng dấu)' : 'Không tương tác'}</strong></p>
              <p className="text-[11px]">💡 Đường sức điện luôn đi RA từ điện tích dương (+) và đi VÀO điện tích âm (−)!</p>
            </div>
          </div>
        )}

        {mode === 'orbit' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { lbl: 'Vòng tròn (7.9)', v: 7.9 },
                { lbl: 'Elip (9.6)', v: 9.6 },
                { lbl: 'Thoát ly (11.5)', v: 11.5 },
              ].map((pr) => (
                <button
                  key={pr.lbl}
                  type="button"
                  onClick={() => setOrbitV(pr.v)}
                  className={cn(
                    'rounded-lg py-1.5 text-[11px] font-bold',
                    Math.abs(orbitV - pr.v) < 0.15 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
                  )}
                >
                  {pr.lbl}
                </button>
              ))}
            </div>
            <NumericParamControl label="Vận tốc phóng vệ tinh v" value={orbitV} onChange={setOrbitV} sliderMin={5} sliderMax={14} step={0.1} unit="km/s" minHard={2} accentClass="accent-indigo-600" valueColorClass="text-indigo-600" />

            <div className="rounded-xl bg-indigo-50/80 p-3 space-y-1 text-slate-700 dark:bg-indigo-950/40 dark:text-slate-200">
              <p>• Vận tốc vũ trụ cấp I: <strong>v₁ = 7,9 km/s</strong> (quỹ đạo tròn sát Trái Đất)</p>
              <p>• Vận tốc vũ trụ cấp II: <strong>v₂ = 11,2 km/s</strong> (thoát khỏi lực hút Trái Đất!)</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
