'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Sparkles, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

type PhysicsMode = 'harmonic' | 'rlc' | 'optics' | 'projectile'

const PHYSICS_PRESETS: Array<{ id: PhysicsMode; label: string; grade: string; badge: string }> = [
  { id: 'harmonic', label: 'Dao động điều hòa & Vòng tròn', grade: 'L11–12', badge: 'Con lắc lò xo 60fps' },
  { id: 'rlc', label: 'Mạch RLC & Cộng hưởng điện', grade: 'L9–12', badge: 'Giản đồ Fresnel' },
  { id: 'optics', label: 'Thấu kính Hội tụ / Phân kỳ', grade: 'L9–11', badge: '3 tia sáng chuẩn' },
  { id: 'projectile', label: 'Ném xiên & Trọng lực hành tinh', grade: 'L10', badge: 'Quỹ đạo Parabol' },
]

export function PhysicsLab() {
  const [mode, setMode] = useState<PhysicsMode>('harmonic')
  const [playing, setPlaying] = useState(true)

  // Harmonic oscillator
  const [amp, setAmp] = useState(6) // cm
  const [omega, setOmega] = useState(2.5) // rad/s
  const [phiDeg, setPhiDeg] = useState(0) // deg

  // RLC circuit
  const [resR, setResR] = useState(40) // Ohm
  const [indL, setIndL] = useState(0.32) // H
  const [capC, setCapC] = useState(32) // uF
  const [freq, setFreq] = useState(50) // Hz

  // Optics
  const [focal, setFocal] = useState(12) // cm (+ converging, - diverging)
  const [objD, setObjD] = useState(22) // cm
  const [objH, setObjH] = useState(5) // cm

  // Projectile
  const [v0, setV0] = useState(24) // m/s
  const [angleDeg, setAngleDeg] = useState(45) // deg
  const [gravity, setGravity] = useState(9.8) // m/s^2
  const [projResetSeed, setProjResetSeed] = useState(0)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const tRef = useRef(0)

  useEffect(() => {
    tRef.current = 0
  }, [mode, projResetSeed])

  useEffect(() => {
    let raf = 0
    let last = performance.now()

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (playing) {
        tRef.current += dt
      }

      const canvas = canvasRef.current
      if (!canvas) {
        raf = requestAnimationFrame(render)
        return
      }
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        raf = requestAnimationFrame(render)
        return
      }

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

      // Subtle lab grid
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.06)'
      ctx.lineWidth = 1
      for (let gx = 0; gx < W; gx += 28) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, H)
        ctx.stroke()
      }
      for (let gy = 0; gy < H; gy += 28) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(W, gy)
        ctx.stroke()
      }

      const t = tRef.current
      const textMain = isDark ? '#e2e8f0' : '#0f172a'
      const textMuted = isDark ? '#94a3b8' : '#64748b'

      if (mode === 'harmonic') {
        const phi = (phiDeg * Math.PI) / 180
        const phase = omega * t + phi
        const xVal = amp * Math.cos(phase) // -amp..amp
        const maxScale = Math.min(W * 0.16, 86)
        const pxPerCm = maxScale / 10

        // 1) Top: Spring-mass horizontal oscillator
        const wallX = 34
        const eqX = W * 0.42
        const springY = 74
        const massX = eqX + xVal * pxPerCm

        // Wall
        ctx.fillStyle = isDark ? '#334155' : '#cbd5e1'
        ctx.fillRect(wallX - 10, springY - 34, 10, 68)
        // Equilibrium dashed line
        ctx.save()
        ctx.setLineDash([4, 4])
        ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.5)' : 'rgba(2,132,199,0.5)'
        ctx.beginPath()
        ctx.moveTo(eqX, springY - 40)
        ctx.lineTo(eqX, springY + 42)
        ctx.stroke()
        ctx.restore()

        // Spring coils
        ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7'
        ctx.lineWidth = 2.4
        ctx.beginPath()
        const coils = 14
        const springLen = Math.max(30, massX - 22 - wallX)
        ctx.moveTo(wallX, springY)
        for (let i = 1; i < coils; i++) {
          const sx = wallX + (springLen * i) / coils
          const sy = springY + (i % 2 === 0 ? -12 : 12)
          ctx.lineTo(sx, sy)
        }
        ctx.lineTo(massX - 22, springY)
        ctx.stroke()

        // Mass block
        const grad = ctx.createLinearGradient(massX - 22, springY - 22, massX + 22, springY + 22)
        grad.addColorStop(0, '#0ea5e9')
        grad.addColorStop(1, '#4f46e5')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.roundRect(massX - 22, springY - 22, 44, 44, 8)
        ctx.fill()
        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 12px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('m', massX, springY + 4)

        ctx.fillStyle = textMuted
        ctx.font = '11px sans-serif'
        ctx.fillText('VTCB (O)', eqX, springY - 45)
        ctx.fillText(`x = ${xVal.toFixed(2)} cm`, massX, springY + 38)

        // 2) Bottom-left: Phase Circle (Vòng tròn lượng giác)
        const cx = W * 0.25
        const cy = H * 0.67
        const R = Math.max(24, amp * (Math.min(W, H) * 0.0175))

        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(cx - R - 26, cy)
        ctx.lineTo(cx + R + 26, cy)
        ctx.moveTo(cx, cy - R - 26)
        ctx.lineTo(cx, cy + R + 26)
        ctx.stroke()

        ctx.strokeStyle = '#6366f1'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(cx, cy, R, 0, Math.PI * 2)
        ctx.stroke()

        const px = cx + R * Math.cos(phase)
        const py = cy - R * Math.sin(phase)

        // Projection line to x-axis
        ctx.save()
        ctx.setLineDash([4, 4])
        ctx.strokeStyle = '#f43f5e'
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(px, cy)
        ctx.stroke()
        ctx.restore()

        // Rotating vector
        ctx.strokeStyle = '#0ea5e9'
        ctx.lineWidth = 2.6
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(px, py)
        ctx.stroke()
        ctx.fillStyle = '#0ea5e9'
        ctx.beginPath()
        ctx.arc(px, py, 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#f43f5e'
        ctx.beginPath()
        ctx.arc(px, cy, 4.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = textMain
        ctx.font = 'bold 11px sans-serif'
        ctx.fillText('Vòng tròn pha (ωt + φ)', cx, cy + R + 24)

        // 3) Bottom-right: Real-time x(t) & v(t) scrolling wave
        const gx0 = W * 0.52
        const gx1 = W - 22
        const gMidY = H * 0.67
        const gAmpH = Math.min(82, H * 0.2)

        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1'
        ctx.lineWidth = 1.3
        ctx.beginPath()
        ctx.moveTo(gx0, gMidY)
        ctx.lineTo(gx1, gMidY)
        ctx.moveTo(gx0, gMidY - gAmpH - 12)
        ctx.lineTo(gx0, gMidY + gAmpH + 12)
        ctx.stroke()

        // x(t) curve
        ctx.strokeStyle = '#0ea5e9'
        ctx.lineWidth = 2.4
        ctx.beginPath()
        const spanT = 5.0
        const steps = 120
        for (let i = 0; i <= steps; i++) {
          const frac = i / steps
          const ti = t - (1 - frac) * spanT
          const xi = amp * Math.cos(omega * ti + phi)
          const sx = gx0 + frac * (gx1 - gx0)
          const sy = gMidY - (xi / 10) * gAmpH
          if (i === 0) ctx.moveTo(sx, sy)
          else ctx.lineTo(sx, sy)
        }
        ctx.stroke()

        // v(t) normalized curve
        ctx.strokeStyle = '#f59e0b'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        for (let i = 0; i <= steps; i++) {
          const frac = i / steps
          const ti = t - (1 - frac) * spanT
          const viNorm = -amp * Math.sin(omega * ti + phi)
          const sx = gx0 + frac * (gx1 - gx0)
          const sy = gMidY - (viNorm / 10) * gAmpH * 0.85
          if (i === 0) ctx.moveTo(sx, sy)
          else ctx.lineTo(sx, sy)
        }
        ctx.stroke()

        ctx.textAlign = 'left'
        ctx.fillStyle = '#0ea5e9'
        ctx.font = 'bold 11px sans-serif'
        ctx.fillText('— Li độ x(t)', gx0 + 8, gMidY - gAmpH - 14)
        ctx.fillStyle = '#f59e0b'
        ctx.fillText('— Vận tốc v(t) (sớm pha π/2)', gx0 + 95, gMidY - gAmpH - 14)
      } else if (mode === 'rlc') {
        const w = 2 * Math.PI * freq
        const ZL = w * indL
        const ZC = 1 / (w * capC * 1e-6)
        const Z = Math.hypot(resR, ZL - ZC)
        const U = 220
        const I = U / Z
        const UR = I * resR
        const UL = I * ZL
        const UC = I * ZC
        const cosPhi = resR / Z
        const power = U * I * cosPhi
        const maxPower = (U * U) / resR
        const glow = Math.min(1, power / Math.max(1, maxPower))
        const isResonant = Math.abs(ZL - ZC) < 8

        // Left: Circuit + glowing bulb
        const bulbX = W * 0.25
        const bulbY = H * 0.45

        // Bulb glow halo
        const halo = ctx.createRadialGradient(bulbX, bulbY, 8, bulbX, bulbY, 54 + glow * 44)
        halo.addColorStop(0, `rgba(250, 204, 21, ${0.25 + glow * 0.72})`)
        halo.addColorStop(1, 'rgba(250, 204, 21, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(bulbX, bulbY, 54 + glow * 44, 0, Math.PI * 2)
        ctx.fill()

        // Bulb body
        ctx.fillStyle = isDark ? `rgba(254, 240, 138, ${0.2 + glow * 0.8})` : `rgba(250, 204, 21, ${0.25 + glow * 0.75})`
        ctx.strokeStyle = '#ca8a04'
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(bulbX, bulbY, 26, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()

        // Filament
        ctx.strokeStyle = glow > 0.75 ? '#ffffff' : '#92400e'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(bulbX - 10, bulbY + 14)
        ctx.lineTo(bulbX - 5, bulbY - 4)
        ctx.lineTo(bulbX, bulbY + 4)
        ctx.lineTo(bulbX + 5, bulbY - 4)
        ctx.lineTo(bulbX + 10, bulbY + 14)
        ctx.stroke()

        // Labels below bulb
        ctx.textAlign = 'center'
        ctx.fillStyle = isResonant ? '#10b981' : textMain
        ctx.font = 'bold 13px sans-serif'
        ctx.fillText(
          isResonant ? '⚡ CỘNG HƯỞNG ĐIỆN! (ZL ≈ ZC)' : `Độ sáng công suất: ${(glow * 100).toFixed(0)}%`,
          bulbX,
          bulbY + 58
        )
        ctx.fillStyle = textMuted
        ctx.font = '12px sans-serif'
        ctx.fillText(`I = ${I.toFixed(2)} A · P = ${power.toFixed(0)} W`, bulbX, bulbY + 78)

        // Right: Fresnel Vector Diagram
        const fx = W * 0.65
        const fy = H * 0.54
        const maxU = Math.max(240, UR, UL, UC)
        const scale = Math.min(125, H * 0.34) / maxU

        const drawArrow = (x0: number, y0: number, x1: number, y1: number, color: string, label: string) => {
          ctx.strokeStyle = color
          ctx.fillStyle = color
          ctx.lineWidth = 2.5
          ctx.beginPath()
          ctx.moveTo(x0, y0)
          ctx.lineTo(x1, y1)
          ctx.stroke()
          const ang = Math.atan2(y1 - y0, x1 - x0)
          ctx.beginPath()
          ctx.moveTo(x1, y1)
          ctx.lineTo(x1 - 9 * Math.cos(ang - 0.4), y1 - 9 * Math.sin(ang - 0.4))
          ctx.lineTo(x1 - 9 * Math.cos(ang + 0.4), y1 - 9 * Math.sin(ang + 0.4))
          ctx.closePath()
          ctx.fill()
          ctx.font = 'bold 11px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText(label, x1 + 6, y1 + 4)
        }

        // Axis I
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(fx - 30, fy)
        ctx.lineTo(fx + 150, fy)
        ctx.moveTo(fx, fy - 140)
        ctx.lineTo(fx, fy + 140)
        ctx.stroke()

        drawArrow(fx, fy, fx + UR * scale, fy, '#0ea5e9', `UR (${UR.toFixed(0)}V)`)
        drawArrow(fx, fy, fx, fy - UL * scale, '#8b5cf6', `UL (${UL.toFixed(0)}V)`)
        drawArrow(fx, fy, fx, fy + UC * scale, '#f59e0b', `UC (${UC.toFixed(0)}V)`)

        const uEndX = fx + UR * scale
        const uEndY = fy - (UL - UC) * scale
        ctx.save()
        ctx.setLineDash([4, 4])
        ctx.strokeStyle = isDark ? 'rgba(244,63,94,0.5)' : 'rgba(225,29,72,0.4)'
        ctx.beginPath()
        ctx.moveTo(fx + UR * scale, fy)
        ctx.lineTo(uEndX, uEndY)
        ctx.lineTo(fx, uEndY)
        ctx.stroke()
        ctx.restore()
        drawArrow(fx, fy, uEndX, uEndY, '#f43f5e', `U = 220V`)

        ctx.textAlign = 'center'
        ctx.fillStyle = textMain
        ctx.font = 'bold 12px sans-serif'
        ctx.fillText('Giản đồ Vectơ Fresnel (R - L - C)', fx + 40, 28)
      } else if (mode === 'optics') {
        const cx = W * 0.5
        const cy = H * 0.52
        const pxPerCm = Math.min(W / 95, 7.2)

        // Principal optical axis
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(16, cy)
        ctx.lineTo(W - 16, cy)
        ctx.stroke()

        // Lens vertical symbol
        const lensH = Math.min(130, H * 0.34)
        ctx.strokeStyle = '#0ea5e9'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(cx, cy - lensH)
        ctx.lineTo(cx, cy + lensH)
        ctx.stroke()
        if (focal > 0) {
          // Converging arrows outward
          ctx.beginPath()
          ctx.moveTo(cx - 10, cy - lensH + 10)
          ctx.lineTo(cx, cy - lensH)
          ctx.lineTo(cx + 10, cy - lensH + 10)
          ctx.moveTo(cx - 10, cy + lensH - 10)
          ctx.lineTo(cx, cy + lensH)
          ctx.lineTo(cx + 10, cy + lensH - 10)
          ctx.stroke()
        } else {
          // Diverging arrows inward
          ctx.beginPath()
          ctx.moveTo(cx - 10, cy - lensH - 6)
          ctx.lineTo(cx, cy - lensH + 4)
          ctx.lineTo(cx + 10, cy - lensH - 6)
          ctx.moveTo(cx - 10, cy + lensH + 6)
          ctx.lineTo(cx, cy + lensH - 4)
          ctx.lineTo(cx + 10, cy + lensH + 6)
          ctx.stroke()
        }

        // Focal points F and F'
        const fAbs = Math.abs(focal) * pxPerCm
        const drawDot = (x: number, y: number, label: string, color: string) => {
          ctx.fillStyle = color
          ctx.beginPath()
          ctx.arc(x, y, 4, 0, Math.PI * 2)
          ctx.fill()
          ctx.font = 'bold 11px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText(label, x, y + 18)
        }
        drawDot(cx - fAbs, cy, focal > 0 ? 'F' : "F'", '#8b5cf6')
        drawDot(cx + fAbs, cy, focal > 0 ? "F'" : 'F', '#8b5cf6')
        drawDot(cx, cy, 'O', '#0ea5e9')

        // Object AB
        const ax = cx - objD * pxPerCm
        const by = cy - objH * pxPerCm * 1.4
        ctx.strokeStyle = '#10b981'
        ctx.fillStyle = '#10b981'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(ax, cy)
        ctx.lineTo(ax, by)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(ax, by)
        ctx.lineTo(ax - 6, by + 10)
        ctx.lineTo(ax + 6, by + 10)
        ctx.closePath()
        ctx.fill()
        ctx.font = 'bold 12px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('B', ax, by - 8)
        ctx.fillText('A', ax, cy + 16)

        // Thin lens equation: 1/f = 1/d + 1/d' => d' = df/(d-f)
        const denom = objD - focal
        if (Math.abs(denom) > 0.25) {
          const dPrime = (objD * focal) / denom
          const k = -dPrime / objD
          const aPrimeX = cx + dPrime * pxPerCm
          const bPrimeY = cy - objH * k * pxPerCm * 1.4
          const isReal = dPrime > 0

          // Ray 1: Parallel to axis -> through F'
          ctx.strokeStyle = '#f59e0b'
          ctx.lineWidth = 1.8
          ctx.beginPath()
          ctx.moveTo(ax, by)
          ctx.lineTo(cx, by)
          if (isReal) {
            ctx.lineTo(aPrimeX, bPrimeY)
          } else {
            const fpX = focal > 0 ? cx + fAbs : cx - fAbs
            const slope = (cy - by) / (fpX - cx)
            ctx.lineTo(W - 10, by + slope * (W - 10 - cx))
          }
          ctx.stroke()

          // Ray 2: Straight through optical center O
          ctx.strokeStyle = '#ec4899'
          ctx.lineWidth = 1.8
          ctx.beginPath()
          ctx.moveTo(ax, by)
          if (isReal) {
            ctx.lineTo(aPrimeX, bPrimeY)
          } else {
            const slope = (cy - by) / (cx - ax)
            ctx.lineTo(W - 10, by + slope * (W - 10 - ax))
          }
          ctx.stroke()

          // Virtual dashed extensions
          if (!isReal) {
            ctx.save()
            ctx.setLineDash([5, 5])
            ctx.strokeStyle = 'rgba(245,158,11,0.75)'
            ctx.beginPath()
            ctx.moveTo(cx, by)
            ctx.lineTo(aPrimeX, bPrimeY)
            ctx.stroke()
            ctx.strokeStyle = 'rgba(236,72,153,0.75)'
            ctx.beginPath()
            ctx.moveTo(cx, cy)
            ctx.lineTo(aPrimeX, bPrimeY)
            ctx.stroke()
            ctx.restore()
          }

          // Image A'B'
          ctx.save()
          if (!isReal) ctx.setLineDash([5, 4])
          ctx.strokeStyle = '#f43f5e'
          ctx.fillStyle = '#f43f5e'
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.moveTo(aPrimeX, cy)
          ctx.lineTo(aPrimeX, bPrimeY)
          ctx.stroke()
          ctx.restore()
          ctx.fillStyle = '#f43f5e'
          ctx.font = 'bold 12px sans-serif'
          ctx.fillText("B'", aPrimeX, bPrimeY + (k < 0 ? 14 : -8))
          ctx.fillText(isReal ? 'Ảnh THẬT (ngược chiều)' : 'Ảnh ẢO (cùng chiều)', W * 0.5, 28)
        } else {
          ctx.fillStyle = '#f43f5e'
          ctx.font = 'bold 13px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('Vật nằm tại tiêu điểm F → Ảnh ở vô cực (∞)!', W * 0.5, 28)
        }
      } else {
        // Projectile motion
        const rad = (angleDeg * Math.PI) / 180
        const vx = v0 * Math.cos(rad)
        const vy0 = v0 * Math.sin(rad)
        const tFlight = (2 * vy0) / gravity
        const range = vx * tFlight
        const maxH = (vy0 * vy0) / (2 * gravity)

        const padL = 48
        const padB = 46
        const maxWorldX = Math.max(70, range * 1.12)
        const maxWorldY = Math.max(35, maxH * 1.25)
        const sx = (W - padL - 26) / maxWorldX
        const sy = (H - padB - 36) / maxWorldY
        const s = Math.min(sx, sy)

        const toX = (x: number) => padL + x * s
        const toY = (y: number) => H - padB - y * s

        // Ground
        ctx.strokeStyle = '#10b981'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(padL - 10, H - padB)
        ctx.lineTo(W - 16, H - padB)
        ctx.stroke()

        // Full parabola dashed preview
        ctx.save()
        ctx.setLineDash([5, 5])
        ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.45)' : 'rgba(2,132,199,0.45)'
        ctx.lineWidth = 2
        ctx.beginPath()
        for (let i = 0; i <= 80; i++) {
          const ti = (tFlight * i) / 80
          const xi = vx * ti
          const yi = vy0 * ti - 0.5 * gravity * ti * ti
          if (i === 0) ctx.moveTo(toX(xi), toY(yi))
          else ctx.lineTo(toX(xi), toY(yi))
        }
        ctx.stroke()
        ctx.restore()

        // Current projectile time (loop cleanly)
        const loopT = t % (tFlight + 0.8)
        const curT = Math.min(loopT, tFlight)
        const curX = vx * curT
        const curY = Math.max(0, vy0 * curT - 0.5 * gravity * curT * curT)
        const curVy = vy0 - gravity * curT

        // Traced path
        ctx.strokeStyle = '#0ea5e9'
        ctx.lineWidth = 3
        ctx.beginPath()
        for (let i = 0; i <= 60; i++) {
          const ti = (curT * i) / 60
          const xi = vx * ti
          const yi = Math.max(0, vy0 * ti - 0.5 * gravity * ti * ti)
          if (i === 0) ctx.moveTo(toX(xi), toY(yi))
          else ctx.lineTo(toX(xi), toY(yi))
        }
        ctx.stroke()

        // Peak marker
        ctx.fillStyle = '#f59e0b'
        ctx.beginPath()
        ctx.arc(toX(range / 2), toY(maxH), 4, 0, Math.PI * 2)
        ctx.fill()
        ctx.font = 'bold 11px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(`H_max = ${maxH.toFixed(1)}m`, toX(range / 2), toY(maxH) - 10)

        // Ball + velocity vector
        const bx = toX(curX)
        const by = toY(curY)
        ctx.strokeStyle = '#f43f5e'
        ctx.lineWidth = 2.2
        ctx.beginPath()
        ctx.moveTo(bx, by)
        ctx.lineTo(bx + vx * 1.4, by - curVy * 1.4)
        ctx.stroke()

        ctx.fillStyle = '#4f46e5'
        ctx.beginPath()
        ctx.arc(bx, by, 7, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = textMain
        ctx.font = 'bold 12px sans-serif'
        ctx.textAlign = 'right'
        ctx.fillText(`Tầm bay xa L = ${range.toFixed(1)} m`, W - 20, 28)
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [mode, playing, amp, omega, phiDeg, resR, indL, capC, freq, focal, objD, objH, v0, angleDeg, gravity])

  // Computed live readout numbers
  const wRlc = 2 * Math.PI * freq
  const ZL = wRlc * indL
  const ZC = 1 / (wRlc * capC * 1e-6)
  const Z = Math.hypot(resR, ZL - ZC)
  const fRes = 1 / (2 * Math.PI * Math.sqrt(indL * capC * 1e-6))

  const dPrime = Math.abs(objD - focal) > 0.1 ? (objD * focal) / (objD - focal) : Infinity
  const kOptics = Number.isFinite(dPrime) ? -dPrime / objD : Infinity

  const radProj = (angleDeg * Math.PI) / 180
  const tFlight = (2 * v0 * Math.sin(radProj)) / gravity
  const rangeProj = v0 * Math.cos(radProj) * tFlight
  const maxHProj = (v0 * v0 * Math.sin(radProj) ** 2) / (2 * gravity)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PHYSICS_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setMode(p.id)}
            className={cn(
              'rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition',
              mode === p.id
                ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            )}
          >
            <div>{p.label}</div>
            <div className={cn('text-[10px] font-medium', mode === p.id ? 'text-amber-100' : 'text-slate-400')}>
              {p.grade} · {p.badge}
            </div>
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Live Physics Canvas */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
              <Zap className="h-4 w-4" /> Phòng Thí Nghiệm Vật Lí Mô Phỏng Trực Tiếp (60fps)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'Tạm dừng' : 'Chạy tiếp'}
              </button>
              <button
                type="button"
                onClick={() => setProjResetSeed((s) => s + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Đặt lại
              </button>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            className="h-[340px] w-full rounded-xl border border-slate-200 dark:border-slate-800 sm:h-[420px]"
          />
        </div>

        {/* Sliders & Live Formulas */}
        <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
          <h3 className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
            <Sparkles className="h-4 w-4 text-amber-500" /> Bảng Điều Khiển & Thông Số
          </h3>

          {mode === 'harmonic' && (
            <div className="space-y-3 text-xs">
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Biên độ A</span>
                  <span className="text-sky-600">{amp} cm</span>
                </div>
                <input type="range" min={2} max={10} step={0.5} value={amp} onChange={(e) => setAmp(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Tần số góc ω</span>
                  <span className="text-sky-600">{omega.toFixed(1)} rad/s</span>
                </div>
                <input type="range" min={0.5} max={6} step={0.5} value={omega} onChange={(e) => setOmega(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Pha ban đầu φ</span>
                  <span className="text-sky-600">{phiDeg}°</span>
                </div>
                <input type="range" min={-180} max={180} step={15} value={phiDeg} onChange={(e) => setPhiDeg(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>

              <div className="rounded-xl bg-amber-50/80 p-3 space-y-1.5 text-slate-700 dark:bg-amber-950/30 dark:text-slate-200">
                <p className="font-black text-amber-700 dark:text-amber-300">x = {amp}·cos({omega.toFixed(1)}t + {phiDeg}°)</p>
                <p>• Chu kì T = 2π/ω = <strong>{(2 * Math.PI / omega).toFixed(2)} s</strong></p>
                <p>• Vận tốc cực đại v_max = ωA = <strong>{(omega * amp).toFixed(1)} cm/s</strong></p>
                <p>• Gia tốc cực đại a_max = ω²A = <strong>{(omega * omega * amp).toFixed(1)} cm/s²</strong></p>
              </div>
            </div>
          )}

          {mode === 'rlc' && (
            <div className="space-y-3 text-xs">
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Điện trở R</span>
                  <span className="text-sky-600">{resR} Ω</span>
                </div>
                <input type="range" min={10} max={150} step={5} value={resR} onChange={(e) => setResR(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Độ tự cảm L</span>
                  <span className="text-violet-600">{indL.toFixed(2)} H</span>
                </div>
                <input type="range" min={0.1} max={0.8} step={0.02} value={indL} onChange={(e) => setIndL(Number(e.target.value))} className="w-full accent-violet-600" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Điện dung C</span>
                  <span className="text-amber-600">{capC} μF</span>
                </div>
                <input type="range" min={10} max={100} step={2} value={capC} onChange={(e) => setCapC(Number(e.target.value))} className="w-full accent-amber-500" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Tần số nguồn f</span>
                  <span className="text-rose-600">{freq} Hz</span>
                </div>
                <input type="range" min={20} max={100} step={1} value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full accent-rose-500" />
              </label>

              <button
                type="button"
                onClick={() => setFreq(Math.max(20, Math.min(100, Math.round(fRes))))}
                className="w-full rounded-xl bg-emerald-600 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
              >
                ⚡ Bấm kích hoạt Cộng hưởng (f₀ = {fRes.toFixed(1)} Hz)
              </button>

              <div className="rounded-xl bg-slate-50 p-3 space-y-1 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <p>• ZL = <strong>{ZL.toFixed(1)} Ω</strong> · ZC = <strong>{ZC.toFixed(1)} Ω</strong></p>
                <p>• Tổng trở Z = <strong>{Z.toFixed(1)} Ω</strong></p>
                <p>• Hệ số công suất cosφ = <strong>{(resR / Z).toFixed(3)}</strong></p>
              </div>
            </div>
          )}

          {mode === 'optics' && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFocal(Math.abs(focal) || 12)}
                  className={cn('rounded-lg py-1.5 font-bold', focal > 0 ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300')}
                >
                  Thấu kính Hội tụ (f &gt; 0)
                </button>
                <button
                  type="button"
                  onClick={() => setFocal(-Math.abs(focal || 12))}
                  className={cn('rounded-lg py-1.5 font-bold', focal < 0 ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300')}
                >
                  Thấu kính Phân kỳ (f &lt; 0)
                </button>
              </div>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Tiêu cự f</span>
                  <span className="text-violet-600">{focal} cm</span>
                </div>
                <input type="range" min={-20} max={20} step={1} value={focal} onChange={(e) => { const v = Number(e.target.value); setFocal(v === 0 ? 1 : v) }} className="w-full accent-violet-600" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Khoảng cách vật d</span>
                  <span className="text-emerald-600">{objD} cm</span>
                </div>
                <input type="range" min={4} max={42} step={1} value={objD} onChange={(e) => setObjD(Number(e.target.value))} className="w-full accent-emerald-600" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Chiều cao vật h</span>
                  <span className="text-sky-600">{objH} cm</span>
                </div>
                <input type="range" min={2} max={9} step={0.5} value={objH} onChange={(e) => setObjH(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>

              <div className="rounded-xl bg-sky-50/80 p-3 space-y-1 text-slate-700 dark:bg-sky-950/40 dark:text-slate-200">
                <p className="font-bold text-sky-700 dark:text-sky-300">Công thức: 1/f = 1/d + 1/d&apos;</p>
                <p>• Vị trí ảnh d&apos; = <strong>{Number.isFinite(dPrime) ? `${dPrime.toFixed(1)} cm` : '∞'}</strong></p>
                <p>• Độ phóng đại k = <strong>{Number.isFinite(kOptics) ? kOptics.toFixed(2) : '∞'}</strong></p>
                <p>• Tính chất: <strong>{!Number.isFinite(dPrime) ? 'Ảnh ở vô cực' : dPrime > 0 ? 'Ảnh THẬT, ngược chiều' : 'Ảnh ẢO, cùng chiều'}</strong></p>
              </div>
            </div>
          )}

          {mode === 'projectile' && (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { name: 'Trái Đất', g: 9.8 },
                  { name: 'Sao Hỏa', g: 3.71 },
                  { name: 'Mặt Trăng', g: 1.62 },
                ].map((pl) => (
                  <button
                    key={pl.name}
                    type="button"
                    onClick={() => setGravity(pl.g)}
                    className={cn(
                      'rounded-lg py-1.5 text-[11px] font-bold',
                      Math.abs(gravity - pl.g) < 0.05
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    )}
                  >
                    {pl.name} ({pl.g})
                  </button>
                ))}
              </div>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Vận tốc đầu v₀</span>
                  <span className="text-sky-600">{v0} m/s</span>
                </div>
                <input type="range" min={8} max={40} step={1} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="w-full accent-sky-600" />
              </label>
              <label className="block">
                <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                  <span>Góc ném α</span>
                  <span className="text-amber-600">{angleDeg}°</span>
                </div>
                <input type="range" min={15} max={80} step={1} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="w-full accent-amber-500" />
              </label>

              <div className="rounded-xl bg-indigo-50/80 p-3 space-y-1 text-slate-700 dark:bg-indigo-950/40 dark:text-slate-200">
                <p>• Thời gian bay t = <strong>{tFlight.toFixed(2)} s</strong></p>
                <p>• Độ cao cực đại H = <strong>{maxHProj.toFixed(1)} m</strong></p>
                <p>• Tầm bay xa L = <strong>{rangeProj.toFixed(1)} m</strong></p>
                <p className="text-[11px] text-indigo-700 dark:text-indigo-300">💡 Mẹo thi: Với cùng v₀, góc α = 45° cho tầm xa L cực đại!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
