'use client'

import { useEffect, useRef, useState } from 'react'
import { Axis3d, Layers, Pause, Play, RotateCcw, Sparkles } from 'lucide-react'
import { NumericParamControl } from '@/components/lab/numeric-param-control'
import { cn } from '@/lib/utils'

/** Safe recursive-descent 2-variable math parser for z = f(x, y, a, b, t) */
function evalSurface(expr: string, vars: Record<string, number>): number {
  const s = expr.replace(/\s+/g, '').toLowerCase()
  let pos = 0
  const peek = () => s[pos] ?? ''
  const consume = () => s[pos++] ?? ''

  function parseAdd(): number {
    let l = parseMul()
    while (peek() === '+' || peek() === '-') {
      const op = consume()
      const r = parseMul()
      l = op === '+' ? l + r : l - r
    }
    return l
  }
  function parseMul(): number {
    let l = parsePow()
    while (peek() === '*' || peek() === '/') {
      const op = consume()
      const r = parsePow()
      l = op === '*' ? l * r : l / r
    }
    return l
  }
  function parsePow(): number {
    const b = parseUnary()
    if (peek() === '^') {
      consume()
      return Math.pow(b, parsePow())
    }
    return b
  }
  function parseUnary(): number {
    if (peek() === '+') { consume(); return parseUnary() }
    if (peek() === '-') { consume(); return -parseUnary() }
    return parseAtom()
  }
  function parseAtom(): number {
    if (peek() === '(') {
      consume()
      const v = parseAdd()
      if (peek() === ')') consume()
      return v
    }
    if (/[0-9.]/.test(peek())) {
      let ns = ''
      while (/[0-9.]/.test(peek())) ns += consume()
      const num = parseFloat(ns)
      if (/[a-z(]/.test(peek())) return num * parseAtom()
      return num
    }
    if (/[a-z]/.test(peek())) {
      let id = ''
      while (/[a-z]/.test(peek())) id += consume()
      if (peek() === '(') {
        consume()
        const arg = parseAdd()
        if (peek() === ')') consume()
        switch (id) {
          case 'sin': return Math.sin(arg)
          case 'cos': return Math.cos(arg)
          case 'tan': return Math.tan(arg)
          case 'sqrt': return arg >= 0 ? Math.sqrt(arg) : NaN
          case 'abs': return Math.abs(arg)
          case 'exp': return Math.exp(arg)
          case 'ln': return arg > 0 ? Math.log(arg) : NaN
          default: return NaN
        }
      }
      if (id === 'pi') return Math.PI
      if (id === 'e') return Math.E
      if (id in vars) return vars[id]
      return NaN
    }
    return NaN
  }
  if (!s) return NaN
  const res = parseAdd()
  return Number.isFinite(res) ? res : NaN
}

const SURFACE_PRESETS = [
  { label: '🌊 Sóng nước 3D', expr: 'a*sin(b*sqrt(x^2 + y^2) - t) / (1 + 0.18*(x^2 + y^2))', a: 2.8, b: 1.6 },
  { label: '🐴 Mặt Yên Ngựa', expr: 'a*(x^2 - y^2) / 6', a: 1.2, b: 1 },
  { label: '🥣 Paraboloid 3D', expr: 'a*(x^2 + y^2) / 6 - 1.5', a: 1.0, b: 1 },
  { label: '🥚 Sóng Lượng Tử', expr: 'a*cos(b*x + t*0.5)*sin(b*y)', a: 1.8, b: 0.9 },
  { label: '🌋 Đỉnh Chuông 3D', expr: 'a*exp(-0.22*(x^2 + y^2))*cos(0.6*t)', a: 3.2, b: 1 },
  { label: '🌐 Bán cầu √(R²-x²-y²)', expr: 'sqrt(abs(a*4 - x^2 - y^2)) * 0.8', a: 3.0, b: 1 },
]

function heightToColor(norm: number): string {
  // Smooth vibrant heatmap: violet -> blue -> cyan -> emerald -> amber -> rose
  const t = Math.max(0, Math.min(1, norm))
  const hue = (1 - t) * 255
  return `hsla(${hue.toFixed(0)}, 86%, 54%, 0.86)`
}

export function Surface3DLab() {
  const [expr, setExpr] = useState(SURFACE_PRESETS[0].expr)
  const [paramA, setParamA] = useState(SURFACE_PRESETS[0].a)
  const [paramB, setParamB] = useState(SURFACE_PRESETS[0].b)
  const [domain, setDomain] = useState(4)
  const [gridN, setGridN] = useState(22)
  const [sliceZ, setSliceZ] = useState(0)
  const [showSlice, setShowSlice] = useState(false)
  const [animateWave, setAnimateWave] = useState(true)
  const [autoSpin, setAutoSpin] = useState(true)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rotRef = useRef({ yaw: 0.72, pitch: 0.56 })
  const tRef = useRef(0)
  const dragRef = useRef({ active: false, x: 0, y: 0 })

  useEffect(() => {
    let raf = 0
    let last = performance.now()

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (animateWave) tRef.current += dt * 2.2
      if (autoSpin && !dragRef.current.active) rotRef.current.yaw += dt * 0.42

      const canvas = canvasRef.current
      if (!canvas) { raf = requestAnimationFrame(render); return }
      const ctx = canvas.getContext('2d')
      if (!ctx) { raf = requestAnimationFrame(render); return }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = canvas.clientWidth || 680
      const H = canvas.clientHeight || 430
      if (canvas.width !== Math.floor(W * dpr) || canvas.height !== Math.floor(H * dpr)) {
        canvas.width = Math.floor(W * dpr)
        canvas.height = Math.floor(H * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isDark = document.documentElement.classList.contains('dark')
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, W * 0.7)
      bg.addColorStop(0, isDark ? '#172033' : '#eff6ff')
      bg.addColorStop(1, isDark ? '#060a13' : '#f8fafc')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      const { yaw, pitch } = rotRef.current
      const cy = Math.cos(yaw), sy = Math.sin(yaw)
      const cp = Math.cos(pitch), sp = Math.sin(pitch)
      const safeDom = Math.max(1, domain)
      const scale = Math.min(W, H) * (0.31 / safeDom)

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cy - y * sy
        const y1 = x * sy + y * cy
        const y2 = y1 * cp - z * sp
        const z2 = y1 * sp + z * cp
        const cam = safeDom * 3.8
        const persp = cam / Math.max(1.5, cam - y2)
        return {
          sx: W * 0.5 + x1 * scale * persp,
          sy: H * 0.54 - z2 * scale * persp,
          depth: y2,
        }
      }

      // Sample surface grid
      const N = Math.max(10, Math.min(30, Math.round(gridN)))
      const pts: Array<Array<{ x: number; y: number; z: number; sx: number; sy: number; depth: number } | null>> = []
      let zMin = Infinity
      let zMax = -Infinity
      const t = tRef.current

      for (let i = 0; i <= N; i++) {
        const row: Array<{ x: number; y: number; z: number; sx: number; sy: number; depth: number } | null> = []
        const x = -safeDom + (2 * safeDom * i) / N
        for (let j = 0; j <= N; j++) {
          const y = -safeDom + (2 * safeDom * j) / N
          const z = evalSurface(expr, { x, y, a: paramA, b: paramB, t })
          if (!Number.isFinite(z) || Math.abs(z) > safeDom * 3) {
            row.push(null)
          } else {
            if (z < zMin) zMin = z
            if (z > zMax) zMax = z
            const p = project(x, y, z)
            row.push({ x, y, z, ...p })
          }
        }
        pts.push(row)
      }

      // Draw axes Oxyz
      const axisLen = safeDom * 1.15
      const drawAxis = (p0: [number, number, number], p1: [number, number, number], col: string, lbl: string) => {
        const a = project(...p0), b = project(...p1)
        ctx.strokeStyle = col
        ctx.lineWidth = 1.6
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke()
        ctx.fillStyle = col
        ctx.font = 'bold 12px sans-serif'
        ctx.fillText(lbl, b.sx + 4, b.sy + 4)
      }
      drawAxis([-axisLen, 0, 0], [axisLen, 0, 0], '#ef4444', 'x')
      drawAxis([0, -axisLen, 0], [0, axisLen, 0], '#10b981', 'y')
      drawAxis([0, 0, -axisLen * 0.6], [0, 0, axisLen * 0.85], '#3b82f6', 'z')

      // Collect quads and painter-sort back-to-front
      const quads: Array<{
        p00: NonNullable<(typeof pts)[0][0]>
        p10: NonNullable<(typeof pts)[0][0]>
        p11: NonNullable<(typeof pts)[0][0]>
        p01: NonNullable<(typeof pts)[0][0]>
        depth: number
        avgZ: number
      }> = []

      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const p00 = pts[i][j], p10 = pts[i + 1][j], p11 = pts[i + 1][j + 1], p01 = pts[i][j + 1]
          if (!p00 || !p10 || !p11 || !p01) continue
          quads.push({
            p00, p10, p11, p01,
            depth: (p00.depth + p10.depth + p11.depth + p01.depth) * 0.25,
            avgZ: (p00.z + p10.z + p11.z + p01.z) * 0.25,
          })
        }
      }
      quads.sort((a, b) => a.depth - b.depth)

      const zSpan = Math.max(0.01, zMax - zMin)
      for (const q of quads) {
        const norm = (q.avgZ - zMin) / zSpan
        const nearSlice = showSlice && Math.abs(q.avgZ - sliceZ) < zSpan * 0.08
        ctx.fillStyle = nearSlice ? 'rgba(255, 255, 255, 0.95)' : heightToColor(norm)
        ctx.strokeStyle = isDark ? 'rgba(15, 23, 42, 0.35)' : 'rgba(255, 255, 255, 0.38)'
        ctx.lineWidth = 0.7
        ctx.beginPath()
        ctx.moveTo(q.p00.sx, q.p00.sy)
        ctx.lineTo(q.p10.sx, q.p10.sy)
        ctx.lineTo(q.p11.sx, q.p11.sy)
        ctx.lineTo(q.p01.sx, q.p01.sy)
        ctx.closePath()
        ctx.fill()
        ctx.stroke()
      }

      // Optional translucent cutting plane z = sliceZ
      if (showSlice) {
        const c0 = project(-safeDom, -safeDom, sliceZ)
        const c1 = project(safeDom, -safeDom, sliceZ)
        const c2 = project(safeDom, safeDom, sliceZ)
        const c3 = project(-safeDom, safeDom, sliceZ)
        ctx.fillStyle = 'rgba(244, 63, 94, 0.16)'
        ctx.strokeStyle = '#f43f5e'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(c0.sx, c0.sy); ctx.lineTo(c1.sx, c1.sy); ctx.lineTo(c2.sx, c2.sy); ctx.lineTo(c3.sx, c3.sy)
        ctx.closePath(); ctx.fill(); ctx.stroke()
      }

      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155'
      ctx.font = 'bold 11px sans-serif'
      ctx.fillText(`✋ Kéo xoay 360° bề mặt 3D · z ∈ [${Number.isFinite(zMin) ? zMin.toFixed(2) : '—'}, ${Number.isFinite(zMax) ? zMax.toFixed(2) : '—'}]`, 14, H - 14)

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [expr, paramA, paramB, domain, gridN, sliceZ, showSlice, animateWave, autoSpin])

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-8 space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {SURFACE_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => { setExpr(p.expr); setParamA(p.a); setParamB(p.b) }}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-[11px] font-bold transition',
                  expr === p.expr
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 dark:bg-slate-800 dark:text-slate-200',
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAnimateWave((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
            >
              {animateWave ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {animateWave ? 'Dừng sóng t' : 'Chạy sóng t'}
            </button>
            <button
              type="button"
              onClick={() => setAutoSpin((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
            >
              <Axis3d className="h-3.5 w-3.5" /> {autoSpin ? 'Dừng xoay' : 'Tự xoay'}
            </button>
            <button
              type="button"
              onClick={() => { rotRef.current = { yaw: 0.72, pitch: 0.56 } }}
              className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-700 dark:bg-slate-800"
              title="Đặt lại góc nhìn"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <label className="block">
          <span className="text-[11px] font-black text-indigo-600 dark:text-indigo-400">
            ✨ Tự gõ phương trình Mặt 3D bất kỳ z = f(x, y) (dùng x, y, a, b, t):
          </span>
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            className="mt-1 w-full rounded-xl border border-indigo-200 bg-indigo-50/40 px-3 py-2 font-mono text-xs font-bold text-slate-900 dark:border-indigo-800 dark:bg-slate-950 dark:text-white"
          />
        </label>

        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            setAutoSpin(false)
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
          onPointerUp={() => { dragRef.current.active = false }}
          className="h-[350px] w-full cursor-grab touch-none rounded-xl border border-slate-200 active:cursor-grabbing dark:border-slate-800 sm:h-[430px]"
        />
      </div>

      <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 text-xs">
        <h3 className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
          <Sparkles className="h-4 w-4 text-indigo-500" /> Điều khiển Mặt 3D &amp; Thiết Diện
        </h3>

        <NumericParamControl label="Tham số biên độ a" value={paramA} onChange={setParamA} sliderMin={-5} sliderMax={5} step={0.2} accentClass="accent-indigo-600" valueColorClass="text-indigo-600 dark:text-indigo-400" />
        <NumericParamControl label="Tham số tần số b" value={paramB} onChange={setParamB} sliderMin={0.2} sliderMax={4} step={0.1} minHard={0.05} accentClass="accent-sky-600" />
        <NumericParamControl label="Miền vẽ ±X, ±Y" value={domain} onChange={setDomain} sliderMin={2} sliderMax={12} step={0.5} minHard={1} accentClass="accent-emerald-600" />
        <NumericParamControl label="Độ mịn lưới 3D" value={gridN} onChange={setGridN} sliderMin={12} sliderMax={28} step={2} minHard={10} />

        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900 dark:bg-rose-950/30 space-y-2">
          <button
            type="button"
            onClick={() => setShowSlice((v) => !v)}
            className={cn(
              'inline-flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-black transition',
              showSlice ? 'bg-rose-600 text-white' : 'bg-white text-rose-700 border border-rose-300 dark:bg-slate-900 dark:text-rose-300',
            )}
          >
            <Layers className="h-3.5 w-3.5" />
            {showSlice ? '✓ Đang cắt mặt phẳng z = c' : '+ Bật Mặt phẳng cắt Thiết diện z = c'}
          </button>
          {showSlice && (
            <NumericParamControl
              label="Độ cao lát cắt z = c"
              value={sliceZ}
              onChange={setSliceZ}
              sliderMin={-3}
              sliderMax={3}
              step={0.1}
              accentClass="accent-rose-600"
              valueColorClass="text-rose-600 dark:text-rose-400"
            />
          )}
        </div>

        <div className="rounded-xl bg-indigo-50/80 p-3 text-indigo-950 dark:bg-indigo-950/40 dark:text-indigo-200 space-y-1">
          <p className="font-black">🔥 Chuẩn GeoGebra 3D ngay trên web!</p>
          <p>• Màu bản đồ nhiệt: Tím (thấp nhất) → Xanh → Vàng → Đỏ (cao nhất).</p>
          <p>• Biến <code className="font-mono font-bold">t</code> tự chạy tạo hoạt ảnh sóng 3D sống động 60fps!</p>
        </div>
      </div>
    </div>
  )
}
