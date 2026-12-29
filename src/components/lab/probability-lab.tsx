'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { BarChart3, Dices, Play, RotateCcw, Sparkles } from 'lucide-react'
import { NumericParamControl } from '@/components/lab/numeric-param-control'
import { cn } from '@/lib/utils'

interface Ball {
  x: number
  y: number
  vx: number
  vy: number
  row: number
  col: number
  done: boolean
}

export function ProbabilityLab() {
  const [rows, setRows] = useState(10)
  const [probRight, setProbRight] = useState(0.5)
  const [bins, setBins] = useState<number[]>(() => Array(11).fill(0))
  const [totalBalls, setTotalBalls] = useState(0)
  const [running, setRunning] = useState(true)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const ballsRef = useRef<Ball[]>([])
  const binsRef = useRef<number[]>(Array(11).fill(0))
  const spawnAccumRef = useRef(0)

  const resetBoard = (nextRows = rows) => {
    const r = Math.max(4, Math.min(18, Math.round(nextRows)))
    ballsRef.current = []
    binsRef.current = Array(r + 1).fill(0)
    setBins([...binsRef.current])
    setTotalBalls(0)
  }

  useEffect(() => {
    resetBoard(rows)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, probRight])

  // Instant Monte Carlo burst (e.g. +500 or +5000 trials!)
  const runInstantBurst = (count: number) => {
    const r = Math.max(4, Math.min(18, Math.round(rows)))
    const p = Math.max(0.05, Math.min(0.95, probRight))
    if (binsRef.current.length !== r + 1) binsRef.current = Array(r + 1).fill(0)
    for (let k = 0; k < count; k++) {
      let rightCount = 0
      for (let step = 0; step < r; step++) {
        if (Math.random() < p) rightCount++
      }
      binsRef.current[rightCount]++
    }
    setBins([...binsRef.current])
    setTotalBalls(binsRef.current.reduce((a, b) => a + b, 0))
  }

  useEffect(() => {
    let raf = 0
    let last = performance.now()

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      const canvas = canvasRef.current
      if (!canvas) { raf = requestAnimationFrame(render); return }
      const ctx = canvas.getContext('2d')
      if (!ctx) { raf = requestAnimationFrame(render); return }

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = canvas.clientWidth || 680
      const H = canvas.clientHeight || 420
      if (canvas.width !== Math.floor(W * dpr) || canvas.height !== Math.floor(H * dpr)) {
        canvas.width = Math.floor(W * dpr)
        canvas.height = Math.floor(H * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isDark = document.documentElement.classList.contains('dark')
      ctx.fillStyle = isDark ? '#090d16' : '#f8fafc'
      ctx.fillRect(0, 0, W, H)

      const r = Math.max(4, Math.min(18, Math.round(rows)))
      const p = Math.max(0.05, Math.min(0.95, probRight))
      const topY = 36
      const pegRegionH = H * 0.52
      const rowGap = pegRegionH / r
      const colGap = Math.min(34, (W - 70) / (r + 1))
      const centerX = W * 0.5
      const binTopY = topY + pegRegionH + 18
      const binMaxH = H - binTopY - 26

      // Spawn new animated balls smoothly
      if (running && ballsRef.current.length < 48) {
        spawnAccumRef.current += dt
        if (spawnAccumRef.current > 0.085) {
          spawnAccumRef.current = 0
          ballsRef.current.push({ x: centerX, y: topY - 12, vx: 0, vy: 0, row: 0, col: 0, done: false })
        }
      }

      // Draw pegs
      ctx.fillStyle = isDark ? '#475569' : '#94a3b8'
      for (let i = 0; i < r; i++) {
        const y = topY + i * rowGap
        for (let j = 0; j <= i; j++) {
          const x = centerX + (j - i / 2) * colGap
          ctx.beginPath()
          ctx.arc(x, y, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Update & draw falling balls
      let landedAny = false
      const activeBalls: Ball[] = []
      for (const b of ballsRef.current) {
        const targetY = topY + b.row * rowGap
        b.y += dt * 155
        if (b.y >= targetY && b.row < r) {
          const goRight = Math.random() < p ? 1 : 0
          b.col += goRight
          b.row++
        }
        const targetX = centerX + (b.col - b.row / 2) * colGap
        b.x += (targetX - b.x) * Math.min(1, dt * 14)

        if (b.y >= binTopY) {
          if (b.col >= 0 && b.col <= r) {
            binsRef.current[b.col]++
            landedAny = true
          }
        } else {
          ctx.fillStyle = '#0ea5e9'
          ctx.beginPath()
          ctx.arc(b.x, b.y, 4.2, 0, Math.PI * 2)
          ctx.fill()
          activeBalls.push(b)
        }
      }
      ballsRef.current = activeBalls
      if (landedAny) {
        setBins([...binsRef.current])
        setTotalBalls(binsRef.current.reduce((a, b) => a + b, 0))
      }

      // Draw histogram bars
      const curBins = binsRef.current
      const maxBin = Math.max(1, ...curBins)
      const total = Math.max(1, curBins.reduce((a, b) => a + b, 0))

      for (let k = 0; k <= r; k++) {
        const bx = centerX + (k - r / 2) * colGap
        const bh = (curBins[k] / maxBin) * binMaxH
        const barW = Math.max(8, colGap * 0.72)

        const grad = ctx.createLinearGradient(bx, binTopY + binMaxH - bh, bx, binTopY + binMaxH)
        grad.addColorStop(0, '#0ea5e9')
        grad.addColorStop(1, '#6366f1')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.roundRect(bx - barW / 2, binTopY + binMaxH - bh, barW, bh, [4, 4, 0, 0])
        ctx.fill()

        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b'
        ctx.font = 'bold 10px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(String(k), bx, H - 10)
      }

      // Overlay theoretical Binomial curve B(r, p)
      const comb = (n: number, k: number) => {
        let res = 1
        for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i
        return res
      }
      ctx.strokeStyle = '#f43f5e'
      ctx.lineWidth = 2.4
      ctx.beginPath()
      for (let k = 0; k <= r; k++) {
        const pk = comb(r, k) * Math.pow(p, k) * Math.pow(1 - p, r - k)
        const expectedCount = pk * total
        const bx = centerX + (k - r / 2) * colGap
        const by = binTopY + binMaxH - Math.min(binMaxH, (expectedCount / maxBin) * binMaxH)
        if (k === 0) ctx.moveTo(bx, by)
        else ctx.lineTo(bx, by)
      }
      ctx.stroke()

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a'
      ctx.font = 'bold 11px sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(`🎱 Galton Board · B(n=${r}, p=${p.toFixed(2)}) · Đỏ = Đường cong lý thuyết`, 14, 20)

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [rows, probRight, running])

  // Real-time descriptive statistics (Mean, Variance, Std Dev, Q1, Median, Q3, IQR — GDPT 2018!)
  const stats = useMemo(() => {
    const n = bins.reduce((a, b) => a + b, 0)
    if (n === 0) return { mean: 0, variance: 0, std: 0, q1: 0, med: 0, q3: 0, iqr: 0 }
    let sum = 0
    bins.forEach((cnt, val) => { sum += cnt * val })
    const mean = sum / n
    let sq = 0
    bins.forEach((cnt, val) => { sq += cnt * (val - mean) ** 2 })
    const variance = sq / n
    const std = Math.sqrt(variance)

    const quantile = (q: number) => {
      const target = q * n
      let acc = 0
      for (let i = 0; i < bins.length; i++) {
        acc += bins[i]
        if (acc >= target) return i
      }
      return bins.length - 1
    }
    const q1 = quantile(0.25)
    const med = quantile(0.5)
    const q3 = quantile(0.75)
    return { mean, variance, std, q1, med, q3, iqr: q3 - q1 }
  }, [bins])

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-8 space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-600 dark:text-indigo-400">
            <Dices className="h-4 w-4" /> Thí Nghiệm Xác Suất Monte Carlo &amp; Galton Board (60fps)
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => runInstantBurst(1000)}
              className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-extrabold text-white hover:bg-indigo-700"
            >
              ⚡ Thả ngay +1.000 bi
            </button>
            <button
              type="button"
              onClick={() => runInstantBurst(10000)}
              className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-extrabold text-white hover:bg-rose-700"
            >
              🚀 Thả +10.000 bi
            </button>
            <button
              type="button"
              onClick={() => setRunning((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
            >
              <Play className="h-3 w-3" /> {running ? 'Dừng' : 'Chạy'}
            </button>
            <button
              type="button"
              onClick={() => resetBoard()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
            >
              <RotateCcw className="h-3 w-3" /> Xóa
            </button>
          </div>
        </div>

        <canvas ref={canvasRef} className="h-[350px] w-full rounded-xl border border-slate-200 dark:border-slate-800 sm:h-[420px]" />
      </div>

      <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 text-xs">
        <h3 className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
          <BarChart3 className="h-4 w-4 text-sky-500" /> Thông Số &amp; Thống Kê Mẫu (GDPT 2018)
        </h3>

        <NumericParamControl label="Số hàng đinh (phép thử n)" value={rows} onChange={(v) => setRows(Math.max(4, Math.min(18, Math.round(v))))} sliderMin={4} sliderMax={18} step={1} minHard={4} />
        <NumericParamControl label="Xác suất rẽ phải p" value={probRight} onChange={(v) => setProbRight(Math.max(0.05, Math.min(0.95, v)))} sliderMin={0.1} sliderMax={0.9} step={0.05} minHard={0.05} accentClass="accent-rose-600" valueColorClass="text-rose-600 dark:text-rose-400" />

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-sky-50 p-2.5 dark:bg-sky-950/40">
            <div className="text-[11px] text-slate-500">Tổng số bi đã rơi</div>
            <div className="text-base font-black text-sky-700 dark:text-sky-300">{totalBalls.toLocaleString('vi-VN')}</div>
          </div>
          <div className="rounded-xl bg-indigo-50 p-2.5 dark:bg-indigo-950/40">
            <div className="text-[11px] text-slate-500">Trung bình x̄ (LT: {(rows * probRight).toFixed(2)})</div>
            <div className="text-base font-black text-indigo-700 dark:text-indigo-300">{stats.mean.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-emerald-50 p-2.5 dark:bg-emerald-950/40">
            <div className="text-[11px] text-slate-500">Phương sai s² / Độ lệch s</div>
            <div className="text-sm font-black text-emerald-700 dark:text-emerald-300">{stats.variance.toFixed(2)} / {stats.std.toFixed(2)}</div>
          </div>
          <div className="rounded-xl bg-amber-50 p-2.5 dark:bg-amber-950/40">
            <div className="text-[11px] text-slate-500">Tứ phân vị Q₁ · Mₑ · Q₃</div>
            <div className="text-sm font-black text-amber-700 dark:text-amber-300">{stats.q1} · {stats.med} · {stats.q3} (ΔQ={stats.iqr})</div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 p-3 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200 space-y-1">
          <p className="flex items-center gap-1 font-black text-rose-600 dark:text-rose-400">
            <Sparkles className="h-3.5 w-3.5" /> Luật Số Lớn (Bernoulli)
          </p>
          <p>Thử bấm <b>Thả +10.000 bi</b>: các cột xanh sẽ ôm khít 100% vào đường cong đỏ lý thuyết, kỳ vọng <b>E(X) = np</b> và phương sai <b>V(X) = np(1−p)</b>!</p>
        </div>
      </div>
    </div>
  )
}
