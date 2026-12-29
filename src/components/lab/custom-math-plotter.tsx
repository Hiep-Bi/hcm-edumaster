'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Calculator, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Safe recursive-descent math expression evaluator (NO eval/Function!).
 * Supports: +, -, *, /, ^, parentheses, variables (x, a, b, m, pi, e),
 * functions: sin, cos, tan, sqrt, abs, ln, log, exp.
 */
function evaluateExpr(expr: string, vars: Record<string, number>): number {
  const s = expr.replace(/\s+/g, '').toLowerCase()
  let pos = 0

  const peek = () => s[pos] ?? ''
  const consume = () => s[pos++] ?? ''

  function parseExpression(): number {
    let left = parseTerm()
    while (peek() === '+' || peek() === '-') {
      const op = consume()
      const right = parseTerm()
      left = op === '+' ? left + right : left - right
    }
    return left
  }

  function parseTerm(): number {
    let left = parsePower()
    while (peek() === '*' || peek() === '/') {
      const op = consume()
      const right = parsePower()
      left = op === '*' ? left * right : left / right
    }
    return left
  }

  function parsePower(): number {
    const base = parseUnary()
    if (peek() === '^') {
      consume()
      const exp = parsePower()
      return Math.pow(base, exp)
    }
    return base
  }

  function parseUnary(): number {
    if (peek() === '+') {
      consume()
      return parseUnary()
    }
    if (peek() === '-') {
      consume()
      return -parseUnary()
    }
    return parsePrimary()
  }

  function parsePrimary(): number {
    if (peek() === '(') {
      consume()
      const val = parseExpression()
      if (peek() === ')') consume()
      return val
    }

    // Number
    if (/[0-9.]/.test(peek())) {
      let numStr = ''
      while (/[0-9.]/.test(peek())) numStr += consume()
      const num = parseFloat(numStr)
      // Implicit multiplication like 2x or 2sin(x)
      if (/[a-z(]/.test(peek())) {
        return num * parsePrimary()
      }
      return num
    }

    // Identifier / function
    if (/[a-z]/.test(peek())) {
      let id = ''
      while (/[a-z]/.test(peek())) id += consume()
      if (peek() === '(') {
        consume()
        const arg = parseExpression()
        if (peek() === ')') consume()
        switch (id) {
          case 'sin': return Math.sin(arg)
          case 'cos': return Math.cos(arg)
          case 'tan': return Math.tan(arg)
          case 'sqrt': return arg >= 0 ? Math.sqrt(arg) : NaN
          case 'abs': return Math.abs(arg)
          case 'ln': return arg > 0 ? Math.log(arg) : NaN
          case 'log': return arg > 0 ? Math.log10(arg) : NaN
          case 'exp': return Math.exp(arg)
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
  const result = parseExpression()
  return Number.isFinite(result) ? result : NaN
}

const QUICK_FORMULAS = [
  { label: 'Bậc 3 & y=m', f: 'a*x^3 - 3*x + b', g: 'm' },
  { label: 'Parabol & (d)', f: 'a*x^2', g: 'b*x + m' },
  { label: 'Phân thức TCX', f: '(a*x^2 - 2*x + b)/(x - 1)', g: 'a*x - 1' },
  { label: 'Sóng tắt dần', f: 'exp(-0.2*abs(x))*cos(a*x*2) + b', g: 'm' },
  { label: 'Hàm Mũ & Log', f: 'ln(abs(x) + 0.5) + b', g: '0.5*x + m' },
  { label: 'Cộng hưởng Sin', f: 'a*sin(2*x) + cos(x)', g: 'm' },
]

export function CustomMathPlotter() {
  const [exprF, setExprF] = useState('a*x^3 - 3*x + b')
  const [exprG, setExprG] = useState('m')
  const [paramA, setParamA] = useState(1)
  const [paramB, setParamB] = useState(1)
  const [paramM, setParamM] = useState(0)
  const [showDeriv, setShowDeriv] = useState(true)
  const [showIntegral, setShowIntegral] = useState(false)
  const [x0, setX0] = useState(1.0)
  const [intLeft, setIntLeft] = useState(-1)
  const [intRight, setIntRight] = useState(2)
  const [zoom, setZoom] = useState(6) // x range [-zoom, zoom]

  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const analysis = useMemo(() => {
    const vars = { a: paramA, b: paramB, m: paramM }
    const f = (x: number) => evaluateExpr(exprF, { ...vars, x })
    const g = (x: number) => evaluateExpr(exprG, { ...vars, x })

    const fx0 = f(x0)
    const h = 1e-4
    const slope = (f(x0 + h) - f(x0 - h)) / (2 * h)

    // Numerical integral (Simpson-like midpoint)
    const aInt = Math.min(intLeft, intRight)
    const bInt = Math.max(intLeft, intRight)
    const steps = 160
    const dx = (bInt - aInt) / steps
    let area = 0
    let vol = 0
    for (let i = 0; i < steps; i++) {
      const xm = aInt + (i + 0.5) * dx
      const y = f(xm)
      if (Number.isFinite(y) && Math.abs(y) < 100) {
        area += Math.abs(y) * dx
        vol += Math.PI * y * y * dx
      }
    }

    // Find intersections f(x) = g(x) on [-zoom, zoom]
    const roots: Array<{ x: number; y: number }> = []
    const scanN = 320
    const stepX = (2 * zoom) / scanN
    let prevDiff = f(-zoom) - g(-zoom)
    for (let i = 1; i <= scanN; i++) {
      const cx = -zoom + i * stepX
      const curDiff = f(cx) - g(cx)
      if (
        Number.isFinite(prevDiff) &&
        Number.isFinite(curDiff) &&
        Math.abs(prevDiff) < 30 &&
        Math.abs(curDiff) < 30 &&
        prevDiff * curDiff <= 0
      ) {
        const rx = cx - stepX * (curDiff / (curDiff - prevDiff || 1e-9))
        const ry = f(rx)
        if (Number.isFinite(ry) && (roots.length === 0 || Math.abs(rx - roots[roots.length - 1].x) > 0.12)) {
          roots.push({ x: rx, y: ry })
        }
      }
      prevDiff = curDiff
    }

    return { fx0, slope, area, vol, roots }
  }, [exprF, exprG, paramA, paramB, paramM, x0, intLeft, intRight, zoom])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const W = canvas.clientWidth || 680
    const H = canvas.clientHeight || 420
    canvas.width = Math.floor(W * dpr)
    canvas.height = Math.floor(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const isDark = document.documentElement.classList.contains('dark')
    ctx.fillStyle = isDark ? '#090d16' : '#f8fafc'
    ctx.fillRect(0, 0, W, H)

    const xMin = -zoom
    const xMax = zoom
    const yRange = zoom * (H / W)
    const yMin = -yRange
    const yMax = yRange
    const toSx = (x: number) => ((x - xMin) / (xMax - xMin)) * W
    const toSy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H

    // Grid
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.07)'
    ctx.lineWidth = 1
    for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      ctx.beginPath()
      ctx.moveTo(toSx(gx), 0)
      ctx.lineTo(toSx(gx), H)
      ctx.stroke()
    }
    for (let gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
      ctx.beginPath()
      ctx.moveTo(0, toSy(gy))
      ctx.lineTo(W, toSy(gy))
      ctx.stroke()
    }

    // Axes
    ctx.strokeStyle = isDark ? '#64748b' : '#475569'
    ctx.lineWidth = 1.6
    ctx.beginPath()
    ctx.moveTo(0, toSy(0))
    ctx.lineTo(W, toSy(0))
    ctx.moveTo(toSx(0), 0)
    ctx.lineTo(toSx(0), H)
    ctx.stroke()

    const vars = { a: paramA, b: paramB, m: paramM }
    const f = (x: number) => evaluateExpr(exprF, { ...vars, x })
    const g = (x: number) => evaluateExpr(exprG, { ...vars, x })

    // Integral shaded region
    if (showIntegral) {
      const aInt = Math.min(intLeft, intRight)
      const bInt = Math.max(intLeft, intRight)
      ctx.fillStyle = 'rgba(14, 165, 233, 0.24)'
      ctx.beginPath()
      ctx.moveTo(toSx(aInt), toSy(0))
      for (let i = 0; i <= 120; i++) {
        const xi = aInt + ((bInt - aInt) * i) / 120
        const yi = f(xi)
        if (Number.isFinite(yi) && Math.abs(yi) < 50) {
          ctx.lineTo(toSx(xi), toSy(yi))
        }
      }
      ctx.lineTo(toSx(bInt), toSy(0))
      ctx.closePath()
      ctx.fill()
    }

    const plotCurve = (fn: (x: number) => number, color: string, width: number, dashed = false) => {
      ctx.save()
      if (dashed) ctx.setLineDash([6, 4])
      ctx.strokeStyle = color
      ctx.lineWidth = width
      ctx.beginPath()
      let started = false
      const N = 420
      for (let i = 0; i <= N; i++) {
        const x = xMin + ((xMax - xMin) * i) / N
        const y = fn(x)
        if (!Number.isFinite(y) || Math.abs(y) > yRange * 4) {
          started = false
          continue
        }
        const sx = toSx(x)
        const sy = toSy(y)
        if (!started) {
          ctx.moveTo(sx, sy)
          started = true
        } else {
          ctx.lineTo(sx, sy)
        }
      }
      ctx.stroke()
      ctx.restore()
    }

    // Derivative f'(x)
    if (showDeriv) {
      plotCurve((x) => (f(x + 1e-3) - f(x - 1e-3)) / 2e-3, '#10b981', 1.6, true)
    }
    // Main f(x) and g(x)
    plotCurve(f, '#0ea5e9', 2.8)
    if (exprG.trim()) plotCurve(g, '#f43f5e', 2.2)

    // Tangent line at x0
    if (showDeriv && Number.isFinite(analysis.fx0) && Number.isFinite(analysis.slope)) {
      const tx1 = x0 - 2.2
      const tx2 = x0 + 2.2
      ctx.strokeStyle = '#f59e0b'
      ctx.lineWidth = 2.2
      ctx.beginPath()
      ctx.moveTo(toSx(tx1), toSy(analysis.fx0 + analysis.slope * (tx1 - x0)))
      ctx.lineTo(toSx(tx2), toSy(analysis.fx0 + analysis.slope * (tx2 - x0)))
      ctx.stroke()

      ctx.fillStyle = '#f59e0b'
      ctx.beginPath()
      ctx.arc(toSx(x0), toSy(analysis.fx0), 5.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // Intersections dots
    for (const r of analysis.roots) {
      ctx.fillStyle = '#e11d48'
      ctx.beginPath()
      ctx.arc(toSx(r.x), toSy(r.y), 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = isDark ? '#fecdd3' : '#9f1239'
      ctx.font = 'bold 10px sans-serif'
      ctx.fillText(`(${r.x.toFixed(2)}; ${r.y.toFixed(2)})`, toSx(r.x) + 7, toSy(r.y) - 7)
    }
  }, [exprF, exprG, paramA, paramB, paramM, showDeriv, showIntegral, x0, intLeft, intRight, zoom, analysis])

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-8 space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_FORMULAS.map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => {
                setExprF(q.f)
                setExprG(q.g)
              }}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-sky-100 hover:text-sky-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {q.label}
            </button>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <label className="block">
            <span className="text-[11px] font-black text-sky-600">Hàm f(x) (tự gõ công thức bất kỳ):</span>
            <input
              type="text"
              value={exprF}
              onChange={(e) => setExprF(e.target.value)}
              placeholder="VD: x^3 - 3*x + b"
              className="mt-1 w-full rounded-xl border border-sky-200 bg-sky-50/40 px-3 py-1.5 font-mono text-xs font-bold text-slate-900 dark:border-sky-800 dark:bg-slate-950 dark:text-white"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-black text-rose-600">Hàm g(x) (tìm giao điểm f(x) = g(x)):</span>
            <input
              type="text"
              value={exprG}
              onChange={(e) => setExprG(e.target.value)}
              placeholder="VD: m hoặc 2*x + 1"
              className="mt-1 w-full rounded-xl border border-rose-200 bg-rose-50/40 px-3 py-1.5 font-mono text-xs font-bold text-slate-900 dark:border-rose-800 dark:bg-slate-950 dark:text-white"
            />
          </label>
        </div>

        <canvas ref={canvasRef} className="h-[340px] w-full rounded-xl border border-slate-200 dark:border-slate-800 sm:h-[400px]" />
      </div>

      <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 text-xs">
        <h3 className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
          <Calculator className="h-4 w-4 text-sky-500" /> Tham số & Phân tích Tự động
        </h3>

        {[
          { label: 'Tham số a', val: paramA, set: setParamA, min: -3, max: 3, step: 0.25 },
          { label: 'Tham số b', val: paramB, set: setParamB, min: -4, max: 4, step: 0.25 },
          { label: 'Tham số m', val: paramM, set: setParamM, min: -5, max: 5, step: 0.25 },
          { label: 'Phóng to / Thu nhỏ trục', val: zoom, set: setZoom, min: 3, max: 14, step: 1 },
        ].map((s) => (
          <label key={s.label} className="block">
            <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
              <span>{s.label}</span>
              <span className="text-sky-600">{s.val}</span>
            </div>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.val} onChange={(e) => s.set(Number(e.target.value))} className="w-full accent-sky-600" />
          </label>
        ))}

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowDeriv((v) => !v)}
            className={cn('rounded-lg px-2.5 py-1.5 font-bold', showDeriv ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300')}
          >
            {showDeriv ? '✓' : '+'} Đạo hàm f&apos;(x) & Tiếp tuyến
          </button>
          <button
            type="button"
            onClick={() => setShowIntegral((v) => !v)}
            className={cn('rounded-lg px-2.5 py-1.5 font-bold', showIntegral ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300')}
          >
            {showIntegral ? '✓' : '+'} Tích phân ∫ f(x)dx
          </button>
        </div>

        {showDeriv && (
          <label className="block">
            <div className="flex justify-between font-bold text-amber-600">
              <span>Điểm tiếp tuyến x₀</span>
              <span>{x0.toFixed(2)}</span>
            </div>
            <input type="range" min={-4} max={4} step={0.1} value={x0} onChange={(e) => setX0(Number(e.target.value))} className="w-full accent-amber-500" />
          </label>
        )}

        {showIntegral && (
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="font-bold">Cận trái ({intLeft})</span>
              <input type="range" min={-4} max={3} step={0.5} value={intLeft} onChange={(e) => setIntLeft(Number(e.target.value))} className="w-full accent-sky-600" />
            </label>
            <label className="block">
              <span className="font-bold">Cận phải ({intRight})</span>
              <input type="range" min={-3} max={4} step={0.5} value={intRight} onChange={(e) => setIntRight(Number(e.target.value))} className="w-full accent-sky-600" />
            </label>
          </div>
        )}

        <div className="rounded-xl bg-slate-50 p-3 space-y-1.5 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
          <p className="flex items-center gap-1 font-black text-rose-600 dark:text-rose-400">
            <Sparkles className="h-3.5 w-3.5" /> Giao điểm f(x) = g(x): {analysis.roots.length} nghiệm
          </p>
          {showDeriv && (
            <p>• Tiếp tuyến tại x₀={x0.toFixed(1)}: <strong>f&apos;(x₀) = {Number.isFinite(analysis.slope) ? analysis.slope.toFixed(2) : '—'}</strong></p>
          )}
          {showIntegral && (
            <>
              <p>• Diện tích S = ∫|f(x)|dx ≈ <strong>{analysis.area.toFixed(2)} đvdt</strong></p>
              <p>• Thể tích tròn xoay V = π∫f²(x)dx ≈ <strong>{analysis.vol.toFixed(1)} đvtt</strong></p>
            </>
          )}
          <p className="text-[11px] text-slate-500">Hỗ trợ: sin, cos, tan, sqrt, abs, ln, exp, ^, pi, e.</p>
        </div>
      </div>
    </div>
  )
}
