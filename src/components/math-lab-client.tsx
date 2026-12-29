'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Atom,
  Axis3d,
  BookOpen,
  Box,
  Calculator,
  Compass,
  Dices,
  Dna,
  Eye,
  Layers,
  LineChart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react'
import { BackgroundDotAura } from '@/components/aceternity/ui'
import { PhysicsLab } from '@/components/lab/physics-lab'
import { ChemistryLab } from '@/components/lab/chemistry-lab'
import { BiologyLab } from '@/components/lab/biology-lab'
import { LanguageLab } from '@/components/lab/language-lab'
import { CustomMathPlotter } from '@/components/lab/custom-math-plotter'
import { Surface3DLab } from '@/components/lab/surface-3d-lab'
import { ProbabilityLab } from '@/components/lab/probability-lab'
import { NumericParamControl } from '@/components/lab/numeric-param-control'
import { cn } from '@/lib/utils'

type SubjectZone = 'math' | 'physics' | 'chemistry' | 'biology' | 'probability' | 'language'
type LabTab = 'surface3d' | 'custom_math' | 'graph2d' | 'solid3d' | 'draw2d'
type GraphPreset = 'parabola' | 'cubic' | 'rational' | 'integral' | 'trig'
type SolidPreset =
  | 'pyramid'
  | 'cuboid'
  | 'tennis_cylinder'
  | 'cone_cylinder'
  | 'sphere_plane'
  | 'prism'

type Vec3 = [number, number, number]

function rot3D(p: Vec3, yaw: number, pitch: number): Vec3 {
  const [x, y, z] = p
  const cy = Math.cos(yaw), sy = Math.sin(yaw)
  const cp = Math.cos(pitch), sp = Math.sin(pitch)
  // Rotate around Z (yaw), then around X (pitch)
  const x1 = x * cy - y * sy
  const y1 = x * sy + y * cy
  const z1 = z
  const y2 = y1 * cp - z1 * sp
  const z2 = y1 * sp + z1 * cp
  return [x1, y2, z2]
}

function project3D(p: Vec3, yaw: number, pitch: number, cx: number, cy: number, scale: number) {
  const [rx, ry, rz] = rot3D(p, yaw, pitch)
  const camDist = 14
  const persp = camDist / Math.max(2, camDist - ry * 0.45)
  return {
    x: cx + rx * scale * persp,
    y: cy - rz * scale * persp,
    depth: ry,
  }
}

export function MathLabClient() {
  const [subjectZone, setSubjectZone] = useState<SubjectZone>('math')
  const [tab, setTab] = useState<LabTab>('solid3d')

  // ============ TAB 1: 2D GRAPH SIMULATOR ============
  const graphCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const [graphPreset, setGraphPreset] = useState<GraphPreset>('parabola')
  const [pA, setPA] = useState(1)
  const [pB, setPB] = useState(-3)
  const [pC, setPC] = useState(0)
  const [pD, setPD] = useState(2)
  const [paramM, setParamM] = useState(1)
  const [intLeft, setIntLeft] = useState(0)
  const [intRight, setIntRight] = useState(3)

  const selectGraphPreset = (preset: GraphPreset) => {
    setGraphPreset(preset)
    if (preset === 'parabola') {
      setPA(0.5); setPB(1); setPC(2); setParamM(1)
    } else if (preset === 'cubic') {
      setPA(1); setPB(-3); setPC(0); setPD(2); setParamM(0)
    } else if (preset === 'rational') {
      setPA(1); setPB(2); setPC(1); setPD(1) // p=1, q=2, r=1, x0=1
    } else if (preset === 'integral') {
      setPA(-1); setPB(3); setPC(0); setIntLeft(0); setIntRight(3)
    } else {
      setPA(2); setPB(1); setPC(0)
    }
  }

  const graphStats = useMemo(() => {
    if (graphPreset === 'parabola') {
      // y = pA*x^2 and y = pB*x + pC
      const delta = pB * pB + 4 * pA * pC
      if (Math.abs(pA) < 0.001) return { formula: 'Chọn a ≠ 0', details: [] }
      const pts: Array<[number, number]> = []
      if (delta >= 0) {
        const x1 = (pB - Math.sqrt(delta)) / (2 * pA)
        const x2 = (pB + Math.sqrt(delta)) / (2 * pA)
        pts.push([x1, pA * x1 * x1], [x2, pA * x2 * x2])
      }
      const areaOAB = pts.length === 2 ? 0.5 * Math.abs(pC) * Math.abs(pts[1][0] - pts[0][0]) : 0
      return {
        formula: `(P): y = ${pA}x²  |  (d): y = ${pB}x ${pC >= 0 ? `+ ${pC}` : `- ${Math.abs(pC)}`}`,
        details: [
          `Δ = ${delta.toFixed(2)} ⇒ ${delta > 0 ? 'Cắt nhau tại 2 điểm phân biệt' : delta === 0 ? 'Tiếp xúc nhau' : 'Không cắt nhau'}`,
          ...(pts.length === 2
            ? [
                `Giao điểm A(${pts[0][0].toFixed(2)}; ${pts[0][1].toFixed(2)}) · B(${pts[1][0].toFixed(2)}; ${pts[1][1].toFixed(2)})`,
                `Diện tích ΔOAB = 1/2 · |n| · |x₂ − x₁| ≈ ${areaOAB.toFixed(2)} đvdt`,
              ]
            : []),
        ],
      }
    }
    if (graphPreset === 'cubic') {
      const f = (x: number) => pA * x ** 3 + pB * x ** 2 + pC * x + pD
      const disc = 4 * pB * pB - 12 * pA * pC
      const ext: string[] = []
      let rootsCount = 1
      if (Math.abs(pA) > 0.01 && disc > 0) {
        const r1 = (-2 * pB - Math.sqrt(disc)) / (6 * pA)
        const r2 = (-2 * pB + Math.sqrt(disc)) / (6 * pA)
        const y1 = f(r1), y2 = f(r2)
        const lo = Math.min(y1, y2), hi = Math.max(y1, y2)
        ext.push(`Cực trị: (${r1.toFixed(2)}; ${y1.toFixed(2)}) và (${r2.toFixed(2)}; ${y2.toFixed(2)})`)
        if (paramM > lo && paramM < hi) rootsCount = 3
        else if (Math.abs(paramM - lo) < 0.08 || Math.abs(paramM - hi) < 0.08) rootsCount = 2
      }
      return {
        formula: `y = ${pA}x³ ${pB >= 0 ? '+' : '−'} ${Math.abs(pB)}x² ${pC >= 0 ? '+' : '−'} ${Math.abs(pC)}x ${pD >= 0 ? '+' : '−'} ${Math.abs(pD)}`,
        details: [...ext, `Đường ngang y = ${paramM} cắt đồ thị tại ${rootsCount} điểm phân biệt`],
      }
    }
    if (graphPreset === 'rational') {
      const iy = pA * pD + pB
      return {
        formula: `y = ${pA}x ${pB >= 0 ? '+' : '−'} ${Math.abs(pB)} + (${pC})/(x ${pD >= 0 ? '−' : '+'} ${Math.abs(pD)})`,
        details: [
          `Tiệm cận đứng (TCĐ): x = ${pD}`,
          `Tiệm cận xiên (TCX): y = ${pA}x ${pB >= 0 ? '+' : '−'} ${Math.abs(pB)}`,
          `Tâm đối xứng I(${pD}; ${iy.toFixed(2)})`,
        ],
      }
    }
    if (graphPreset === 'integral') {
      const f = (x: number) => pA * x * x + pB * x + pC
      const lo = Math.min(intLeft, intRight)
      const hi = Math.max(intLeft, intRight)
      const N = 200
      const dx = (hi - lo) / N
      let area = 0
      let vol = 0
      for (let i = 0; i < N; i++) {
        const xm = lo + (i + 0.5) * dx
        const y = f(xm)
        area += Math.abs(y) * dx
        vol += Math.PI * y * y * dx
      }
      return {
        formula: `f(x) = ${pA}x² ${pB >= 0 ? '+' : '−'} ${Math.abs(pB)}x ${pC >= 0 ? '+' : '−'} ${Math.abs(pC)} trên [${lo}; ${hi}]`,
        details: [
          `Diện tích hình phẳng S = ∫|f(x)|dx ≈ ${area.toFixed(2)} đvdt`,
          `Thể tích tròn xoay quanh Ox: V = π∫[f(x)]²dx ≈ ${vol.toFixed(2)} đvtt (${(vol / Math.PI).toFixed(2)}π)`,
        ],
      }
    }
    return {
      formula: `y = ${pA}·sin(${pB}x ${pC >= 0 ? '+' : '−'} ${Math.abs(pC)})`,
      details: [
        `Biên độ |A| = ${Math.abs(pA).toFixed(1)} · Chu kỳ T = ${pB !== 0 ? (2 / Math.abs(pB)).toFixed(2) : '∞'}π`,
        `Tập giá trị: [${(-Math.abs(pA)).toFixed(1)}; ${Math.abs(pA).toFixed(1)}]`,
      ],
    }
  }, [graphPreset, pA, pB, pC, pD, paramM, intLeft, intRight])

  useEffect(() => {
    if (subjectZone !== 'math' || tab !== 'graph2d') return
    const canvas = graphCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = canvas.width
    const H = canvas.height
    const isDark = document.documentElement.classList.contains('dark')
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc'
    ctx.fillRect(0, 0, W, H)

    const xMin = -6, xMax = 6, yMin = -6, yMax = 6
    const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * W
    const sy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H

    // Grid
    ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0'
    ctx.lineWidth = 1
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      ctx.beginPath(); ctx.moveTo(sx(x), 0); ctx.lineTo(sx(x), H); ctx.stroke()
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      ctx.beginPath(); ctx.moveTo(0, sy(y)); ctx.lineTo(W, sy(y)); ctx.stroke()
    }

    // Axes
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'
    ctx.lineWidth = 1.8
    ctx.beginPath(); ctx.moveTo(0, sy(0)); ctx.lineTo(W, sy(0)); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(sx(0), 0); ctx.lineTo(sx(0), H); ctx.stroke()

    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155'
    ctx.font = 'bold 12px system-ui'
    ctx.fillText('x', W - 16, sy(0) - 6)
    ctx.fillText('y', sx(0) + 8, 16)
    for (let t = -5; t <= 5; t++) {
      if (t !== 0) {
        ctx.font = '10px system-ui'
        ctx.fillText(String(t), sx(t) - 4, sy(0) + 14)
        ctx.fillText(String(t), sx(0) + 6, sy(t) + 4)
      }
    }

    const plotFn = (fn: (x: number) => number, color: string, dashed = false, skipAt?: number) => {
      ctx.save()
      ctx.strokeStyle = color
      ctx.lineWidth = 2.6
      if (dashed) ctx.setLineDash([7, 5])
      ctx.beginPath()
      let penDown = false
      for (let px = 0; px <= W; px += 2) {
        const x = xMin + (px / W) * (xMax - xMin)
        if (typeof skipAt === 'number' && Math.abs(x - skipAt) < 0.08) {
          penDown = false
          continue
        }
        const y = fn(x)
        if (!Number.isFinite(y) || y < yMin - 4 || y > yMax + 4) {
          penDown = false
          continue
        }
        if (!penDown) {
          ctx.moveTo(px, sy(y))
          penDown = true
        } else {
          ctx.lineTo(px, sy(y))
        }
      }
      ctx.stroke()
      ctx.restore()
    }

    if (graphPreset === 'parabola') {
      plotFn((x) => pA * x * x, '#2563eb')
      plotFn((x) => pB * x + pC, '#e11d48', true)
      const delta = pB * pB + 4 * pA * pC
      if (Math.abs(pA) > 0.01 && delta >= 0) {
        const xs = [(pB - Math.sqrt(delta)) / (2 * pA), (pB + Math.sqrt(delta)) / (2 * pA)]
        xs.forEach((xi, idx) => {
          const yi = pA * xi * xi
          ctx.fillStyle = '#f59e0b'
          ctx.beginPath(); ctx.arc(sx(xi), sy(yi), 5.5, 0, Math.PI * 2); ctx.fill()
          ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'
          ctx.font = 'bold 11px system-ui'
          ctx.fillText(idx === 0 ? 'A' : 'B', sx(xi) + 7, sy(yi) - 7)
        })
      }
    } else if (graphPreset === 'cubic') {
      plotFn((x) => pA * x ** 3 + pB * x ** 2 + pC * x + pD, '#2563eb')
      plotFn(() => paramM, '#f59e0b', true)
    } else if (graphPreset === 'rational') {
      // TCĐ
      ctx.save()
      ctx.strokeStyle = '#e11d48'
      ctx.lineWidth = 1.8
      ctx.setLineDash([6, 4])
      ctx.beginPath(); ctx.moveTo(sx(pD), 0); ctx.lineTo(sx(pD), H); ctx.stroke()
      ctx.restore()
      // TCX
      plotFn((x) => pA * x + pB, '#f59e0b', true)
      // Curve
      plotFn((x) => pA * x + pB + pC / (x - pD), '#2563eb', false, pD)
      // Symmetry center I
      ctx.fillStyle = '#e11d48'
      ctx.beginPath(); ctx.arc(sx(pD), sy(pA * pD + pB), 5, 0, Math.PI * 2); ctx.fill()
    } else if (graphPreset === 'integral') {
      const f = (x: number) => pA * x * x + pB * x + pC
      const lo = Math.min(intLeft, intRight)
      const hi = Math.max(intLeft, intRight)
      ctx.fillStyle = 'rgba(6, 182, 212, 0.28)'
      ctx.beginPath()
      ctx.moveTo(sx(lo), sy(0))
      for (let i = 0; i <= 80; i++) {
        const x = lo + (i / 80) * (hi - lo)
        ctx.lineTo(sx(x), sy(f(x)))
      }
      ctx.lineTo(sx(hi), sy(0))
      ctx.closePath()
      ctx.fill()
      plotFn(f, '#2563eb')
    } else {
      plotFn((x) => pA * Math.sin(pB * x + pC), '#7c3aed')
    }
  }, [subjectZone, tab, graphPreset, pA, pB, pC, pD, paramM, intLeft, intRight])

  // ============ TAB 2: 3D INTERACTIVE GEOMETRY LAB ============
  const solidCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const [solidPreset, setSolidPreset] = useState<SolidPreset>('pyramid')
  const [yaw, setYaw] = useState(0.65)
  const [pitch, setPitch] = useState(0.45)
  const [autoSpin, setAutoSpin] = useState(true)
  const [showAxes, setShowAxes] = useState(true)
  const [dimA, setDimA] = useState(4) // base side or radius
  const [dimB, setDimB] = useState(3) // width or inner r
  const [dimH, setDimH] = useState(4.5) // height or distance d
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 })

  useEffect(() => {
    if (subjectZone !== 'math' || tab !== 'solid3d' || !autoSpin) return
    let raf = 0
    const tick = () => {
      setYaw((y) => y + 0.008)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [subjectZone, tab, autoSpin])

  const solidStats = useMemo(() => {
    if (solidPreset === 'pyramid') {
      const vol = (dimA * dimA * dimH) / 3
      const diag = dimA * Math.SQRT2
      const sc = Math.sqrt(diag * diag + dimH * dimH)
      const angle = (Math.atan(dimH / diag) * 180) / Math.PI
      return [
        `Hình chóp S.ABCD (đáy vuông a = ${dimA}, SA = h = ${dimH})`,
        `Thể tích V = 1/3 · a² · h = ${vol.toFixed(2)} đvtt`,
        `Cạnh bên SC = ${sc.toFixed(2)} · Góc (SC, đáy) ≈ ${angle.toFixed(1)}°`,
      ]
    }
    if (solidPreset === 'cuboid') {
      const vol = dimA * dimB * dimH
      const stp = 2 * (dimA * dimB + dimB * dimH + dimH * dimA)
      const oi = Math.sqrt((dimA / 2) ** 2 + (dimB / 2) ** 2 + dimH ** 2)
      return [
        `Phòng hộp ${dimA} × ${dimB} × ${dimH} gắn hệ trục Oxyz`,
        `Đèn giữa trần I(${(dimA / 2).toFixed(1)}; ${(dimB / 2).toFixed(1)}; ${dimH}) · OI ≈ ${oi.toFixed(2)}`,
        `Thể tích V = ${vol.toFixed(1)} · S_tp = ${stp.toFixed(1)}`,
      ]
    }
    if (solidPreset === 'tennis_cylinder') {
      const R = dimA / 2
      const vCyl = 8 * Math.PI * R ** 3
      const vBalls = (16 / 3) * Math.PI * R ** 3
      const vEmpty = vCyl - vBalls
      return [
        `Hộp trụ đựng vừa khít 4 quả bóng tennis (R = ${R.toFixed(2)}, h = 8R = ${(8 * R).toFixed(1)})`,
        `V_trụ = ${vCyl.toFixed(1)} · 4·V_cầu = ${vBalls.toFixed(1)} (chiếm đúng 2/3!)`,
        `Thể tích phần trống = ${vEmpty.toFixed(1)} (luôn bằng đúng 1/3 V_trụ!)`,
      ]
    }
    if (solidPreset === 'cone_cylinder') {
      const R = dimA
      const H = dimH
      const rIn = Math.min(R - 0.2, Math.max(0.4, (dimB / 6) * R))
      const hIn = H * (1 - rIn / R)
      const vCone = (Math.PI * R * R * H) / 3
      const vCyl = Math.PI * rIn * rIn * hIn
      const ratio = (vCyl / vCone) * 100
      return [
        `Khối trụ nội tiếp hình nón (R = ${R}, H = ${H}) · r = ${rIn.toFixed(2)}, h = ${hIn.toFixed(2)}`,
        `V_trụ = ${vCyl.toFixed(2)} (${ratio.toFixed(1)}% V_nón — Cực đại = 44,4% = 4/9 tại r = 2R/3 = ${((2 * R) / 3).toFixed(2)}!)`,
      ]
    }
    if (solidPreset === 'sphere_plane') {
      const R = dimA
      const d = Math.min(R - 0.1, dimH * 0.6)
      const rSec = Math.sqrt(Math.max(0, R * R - d * d))
      return [
        `Mặt cầu Radar tâm O bán kính R = ${R.toFixed(1)} cắt mặt phẳng (P) ở độ cao d = ${d.toFixed(2)}`,
        `Bán kính vòng tròn giao tuyến r = √(R² − d²) = ${rSec.toFixed(2)}`,
        `Diện tích vùng phủ sóng cắt trên (P): πr² ≈ ${(Math.PI * rSec * rSec).toFixed(2)}`,
      ]
    }
    const baseArea = (dimA * dimB) / 2
    return [
      `Lăng trụ đứng đáy tam giác vuông (${dimA} × ${dimB}), chiều cao h = ${dimH}`,
      `Diện tích đáy S_đáy = ${baseArea.toFixed(2)} · Thể tích V = ${(baseArea * dimH).toFixed(2)}`,
    ]
  }, [solidPreset, dimA, dimB, dimH])

  useEffect(() => {
    if (subjectZone !== 'math' || tab !== 'solid3d') return
    const canvas = solidCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = canvas.width
    const H = canvas.height
    const cx = W / 2
    const cy = H / 2 + 24
    const maxDim = Math.max(4, Math.abs(dimA), Math.abs(dimB), Math.abs(dimH))
    const scale = Math.min(44, 155 / maxDim)
    const isDark = document.documentElement.classList.contains('dark')

    ctx.clearRect(0, 0, W, H)
    const grad = ctx.createRadialGradient(cx, cy - 30, 20, cx, cy, W * 0.65)
    grad.addColorStop(0, isDark ? '#1e293b' : '#eff6ff')
    grad.addColorStop(1, isDark ? '#020617' : '#f8fafc')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, W, H)

    const proj = (p: Vec3) => project3D(p, yaw, pitch, cx, cy, scale)

    const drawSegment = (a: Vec3, b: Vec3, color: string, width = 2, dashed = false) => {
      const pa = proj(a), pb = proj(b)
      ctx.save()
      ctx.strokeStyle = color
      ctx.lineWidth = width
      if (dashed) ctx.setLineDash([6, 4])
      ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke()
      ctx.restore()
    }

    const drawFace = (pts: Vec3[], fill: string, stroke: string) => {
      const p2 = pts.map(proj)
      ctx.save()
      ctx.fillStyle = fill
      ctx.strokeStyle = stroke
      ctx.lineWidth = 1.7
      ctx.beginPath()
      p2.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      ctx.restore()
    }

    const drawLabel = (p: Vec3, text: string, color?: string) => {
      const pp = proj(p)
      ctx.fillStyle = color ?? (isDark ? '#f8fafc' : '#0f172a')
      ctx.font = 'bold 12px system-ui'
      ctx.fillText(text, pp.x + 6, pp.y - 6)
    }

    const drawCircle3D = (
      center: Vec3,
      radius: number,
      plane: 'xy' | 'xz' | 'yz',
      stroke: string,
      fill?: string,
      dashed = false,
    ) => {
      const pts: Array<{ x: number; y: number }> = []
      const steps = 48
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2
        const c = Math.cos(t) * radius, s = Math.sin(t) * radius
        const v: Vec3 =
          plane === 'xy'
            ? [center[0] + c, center[1] + s, center[2]]
            : plane === 'xz'
              ? [center[0] + c, center[1], center[2] + s]
              : [center[0], center[1] + c, center[2] + s]
        pts.push(proj(v))
      }
      ctx.save()
      ctx.strokeStyle = stroke
      ctx.lineWidth = 2
      if (dashed) ctx.setLineDash([5, 4])
      ctx.beginPath()
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
      if (fill) {
        ctx.fillStyle = fill
        ctx.fill()
      }
      ctx.stroke()
      ctx.restore()
    }

    // Optional Oxyz axes
    if (showAxes) {
      drawSegment([-4.5, 0, 0], [5.2, 0, 0], '#ef4444', 1.4, true)
      drawSegment([0, -4.5, 0], [0, 5.2, 0], '#10b981', 1.4, true)
      drawSegment([0, 0, -1], [0, 0, 5.2], '#3b82f6', 1.4, true)
      drawLabel([5.3, 0, 0], 'x', '#ef4444')
      drawLabel([0, 5.3, 0], 'y', '#10b981')
      drawLabel([0, 0, 5.3], 'z', '#3b82f6')
    }

    if (solidPreset === 'pyramid') {
      const s = dimA * 0.65
      const h = dimH * 0.72
      const A: Vec3 = [-s / 2, -s / 2, 0]
      const B: Vec3 = [s / 2, -s / 2, 0]
      const C: Vec3 = [s / 2, s / 2, 0]
      const D: Vec3 = [-s / 2, s / 2, 0]
      const S: Vec3 = [-s / 2, -s / 2, h]
      drawFace([A, B, C, D], 'rgba(59, 130, 246, 0.16)', '#2563eb')
      drawFace([S, A, B], 'rgba(6, 182, 212, 0.14)', '#0284c7')
      drawFace([S, B, C], 'rgba(59, 130, 246, 0.12)', '#2563eb')
      drawFace([S, C, D], 'rgba(139, 92, 246, 0.12)', '#7c3aed')
      drawFace([S, D, A], 'rgba(14, 165, 233, 0.12)', '#0284c7')
      drawSegment(S, A, '#e11d48', 2.8)
      drawSegment(A, C, '#f59e0b', 1.7, true)
      drawLabel(S, 'S'); drawLabel(A, 'A'); drawLabel(B, 'B'); drawLabel(C, 'C'); drawLabel(D, 'D')
    } else if (solidPreset === 'cuboid') {
      const a = dimA * 0.65, b = dimB * 0.65, h = dimH * 0.65
      const p = (x: number, y: number, z: number): Vec3 => [x - a / 2, y - b / 2, z]
      const A = p(0, 0, 0), B = p(a, 0, 0), C = p(a, b, 0), D = p(0, b, 0)
      const A1 = p(0, 0, h), B1 = p(a, 0, h), C1 = p(a, b, h), D1 = p(0, b, h)
      const lamp: Vec3 = [0, 0, h]
      drawFace([A, B, C, D], 'rgba(59, 130, 246, 0.15)', '#2563eb')
      drawFace([A1, B1, C1, D1], 'rgba(6, 182, 212, 0.18)', '#0891b2')
      drawSegment(A, A1, '#2563eb', 2); drawSegment(B, B1, '#2563eb', 2)
      drawSegment(C, C1, '#2563eb', 2); drawSegment(D, D1, '#2563eb', 2)
      drawSegment(A, lamp, '#e11d48', 2.2, true)
      const pLamp = proj(lamp)
      ctx.fillStyle = '#f59e0b'
      ctx.beginPath(); ctx.arc(pLamp.x, pLamp.y, 6, 0, Math.PI * 2); ctx.fill()
      drawLabel(lamp, 'Đèn I(a/2; b/2; h)', '#f59e0b')
      drawLabel(A, 'O')
    } else if (solidPreset === 'tennis_cylinder') {
      const r = 0.62 + (dimA - 2) * 0.08
      const h = 8 * r
      drawCircle3D([0, 0, -h / 2 + 1.2], r, 'xy', '#2563eb', 'rgba(59,130,246,0.14)')
      drawCircle3D([0, 0, h / 2 + 1.2], r, 'xy', '#2563eb', 'rgba(59,130,246,0.12)')
      for (let ang = 0; ang < 4; ang++) {
        const th = (ang * Math.PI) / 2
        drawSegment(
          [Math.cos(th) * r, Math.sin(th) * r, -h / 2 + 1.2],
          [Math.cos(th) * r, Math.sin(th) * r, h / 2 + 1.2],
          '#3b82f6',
          1.4,
        )
      }
      // 4 tennis balls inside!
      for (let i = 0; i < 4; i++) {
        const zc = -h / 2 + 1.2 + r + i * 2 * r
        const pc = proj([0, 0, zc])
        const radPx = r * scale * 0.96
        const bGrad = ctx.createRadialGradient(pc.x - radPx * 0.3, pc.y - radPx * 0.3, 2, pc.x, pc.y, radPx)
        bGrad.addColorStop(0, '#ecfccb')
        bGrad.addColorStop(0.5, '#84cc16')
        bGrad.addColorStop(1, '#3f6212')
        ctx.fillStyle = bGrad
        ctx.beginPath(); ctx.arc(pc.x, pc.y, radPx, 0, Math.PI * 2); ctx.fill()
        ctx.strokeStyle = '#365314'; ctx.lineWidth = 1.2; ctx.stroke()
      }
    } else if (solidPreset === 'cone_cylinder') {
      const R = dimA * 0.65
      const H = dimH * 0.85
      const rIn = Math.min(R - 0.15, Math.max(0.3, (dimB / 6) * R))
      const hIn = H * (1 - rIn / R)
      // Outer cone
      drawCircle3D([0, 0, 0], R, 'xy', '#d97706', 'rgba(245,158,11,0.12)')
      const S: Vec3 = [0, 0, H]
      for (let k = 0; k < 8; k++) {
        const t = (k / 8) * Math.PI * 2
        drawSegment(S, [Math.cos(t) * R, Math.sin(t) * R, 0], 'rgba(217,119,6,0.65)', 1.4)
      }
      // Inner cylinder
      drawCircle3D([0, 0, 0], rIn, 'xy', '#2563eb', 'rgba(37,99,235,0.22)')
      drawCircle3D([0, 0, hIn], rIn, 'xy', '#2563eb', 'rgba(37,99,235,0.22)')
      for (let k = 0; k < 6; k++) {
        const t = (k / 6) * Math.PI * 2
        drawSegment([Math.cos(t) * rIn, Math.sin(t) * rIn, 0], [Math.cos(t) * rIn, Math.sin(t) * rIn, hIn], '#2563eb', 1.8)
      }
      drawSegment([0, 0, 0], S, '#e11d48', 1.6, true)
      drawLabel(S, 'S')
    } else if (solidPreset === 'sphere_plane') {
      const R = dimA * 0.6
      const d = Math.min(R - 0.12, dimH * 0.38)
      const rSec = Math.sqrt(Math.max(0, R * R - d * d))
      // Plane (P) at z = d
      const ps = R * 1.45
      drawFace(
        [[-ps, -ps, d], [ps, -ps, d], [ps, ps, d], [-ps, ps, d]],
        'rgba(6, 182, 212, 0.18)',
        '#0891b2',
      )
      // Sphere meridians & equator
      drawCircle3D([0, 0, 0], R, 'xy', 'rgba(59,130,246,0.45)')
      drawCircle3D([0, 0, 0], R, 'xz', 'rgba(59,130,246,0.45)')
      drawCircle3D([0, 0, 0], R, 'yz', 'rgba(59,130,246,0.45)')
      // Outer silhouette circle
      const pO = proj([0, 0, 0])
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.2
      ctx.beginPath(); ctx.arc(pO.x, pO.y, R * scale, 0, Math.PI * 2); ctx.stroke()
      // Intersection circle on (P)
      drawCircle3D([0, 0, d], rSec, 'xy', '#f59e0b', 'rgba(245,158,11,0.28)')
      // Right triangle O-H-M
      drawSegment([0, 0, 0], [0, 0, d], '#e11d48', 2.4)
      drawSegment([0, 0, d], [rSec, 0, d], '#f59e0b', 2.4)
      drawSegment([0, 0, 0], [rSec, 0, d], '#2563eb', 2.2)
      drawLabel([0, 0, 0], 'I (Tâm)')
      drawLabel([0, 0, d], 'H')
      drawLabel([rSec, 0, d], 'r', '#d97706')
    } else {
      // Prism triangle
      const a = dimA * 0.65, b = dimB * 0.65, h = dimH * 0.75
      const A: Vec3 = [-a / 2, -b / 2, 0], B: Vec3 = [a / 2, -b / 2, 0], C: Vec3 = [-a / 2, b / 2, 0]
      const A1: Vec3 = [-a / 2, -b / 2, h], B1: Vec3 = [a / 2, -b / 2, h], C1: Vec3 = [-a / 2, b / 2, h]
      drawFace([A, B, C], 'rgba(59,130,246,0.18)', '#2563eb')
      drawFace([A1, B1, C1], 'rgba(6,182,212,0.22)', '#0891b2')
      drawSegment(A, A1, '#2563eb', 2.2); drawSegment(B, B1, '#2563eb', 2.2); drawSegment(C, C1, '#2563eb', 2.2)
      drawLabel(A, 'A'); drawLabel(B, 'B'); drawLabel(C, 'C')
      drawLabel(A1, "A'"); drawLabel(B1, "B'"); drawLabel(C1, "C'")
    }
  }, [subjectZone, tab, solidPreset, yaw, pitch, showAxes, dimA, dimB, dimH])

  // ============ TAB 3: INTERACTIVE PLANE GEOMETRY BOARD ============
  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const [geoMode, setGeoMode] = useState<'orthocenter' | 'freehand'>('orthocenter')
  const [vertexAngleDeg, setVertexAngleDeg] = useState(112)
  const [freePoints, setFreePoints] = useState<Array<{ x: number; y: number; label: string }>>([
    { x: 180, y: 260, label: 'A' },
    { x: 430, y: 260, label: 'B' },
    { x: 300, y: 80, label: 'C' },
  ])

  useEffect(() => {
    if (subjectZone !== 'math' || tab !== 'draw2d') return
    const canvas = drawCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = canvas.width, H = canvas.height
    const isDark = document.documentElement.classList.contains('dark')
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = isDark ? '#0f172a' : '#ffffff'
    ctx.fillRect(0, 0, W, H)

    // Light grid
    ctx.strokeStyle = isDark ? '#1e293b' : '#f1f5f9'
    ctx.lineWidth = 1
    for (let x = 0; x <= W; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
    for (let y = 0; y <= H; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }

    if (geoMode === 'orthocenter') {
      const cx = W / 2, cy = H / 2 + 8, R = 135
      const radA = (vertexAngleDeg * Math.PI) / 180
      const radB = (212 * Math.PI) / 180
      const radC = (335 * Math.PI) / 180
      const pt = (r: number) => ({ x: cx + R * Math.cos(r), y: cy - R * Math.sin(r) })
      const A = pt(radA), B = pt(radB), C = pt(radC)
      // Orthocenter H = O + (OA + OB + OC)
      const Ox = cx, Oy = cy
      const Hpt = { x: A.x + B.x + C.x - 2 * Ox, y: A.y + B.y + C.y - 2 * Oy }
      // Diameter K opposite to A
      const K = { x: 2 * Ox - A.x, y: 2 * Oy - A.y }
      // Midpoint M of BC
      const M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 }

      // Circle (O)
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.2
      ctx.beginPath(); ctx.arc(Ox, Oy, R, 0, Math.PI * 2); ctx.stroke()

      // Triangle ABC
      ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.lineWidth = 2.2
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(C.x, C.y); ctx.closePath(); ctx.stroke()

      // Diameter AK
      ctx.save(); ctx.strokeStyle = '#10b981'; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.6
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(K.x, K.y); ctx.stroke(); ctx.restore()

      // Line H-M-K (always collinear!)
      ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2
      ctx.beginPath(); ctx.moveTo(Hpt.x, Hpt.y); ctx.lineTo(K.x, K.y); ctx.stroke()

      // Segments AH and OM (AH = 2*OM)
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.2
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(Hpt.x, Hpt.y); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(Ox, Oy); ctx.lineTo(M.x, M.y); ctx.stroke()

      const dot = (p: { x: number; y: number }, lbl: string, color: string) => {
        ctx.fillStyle = color
        ctx.beginPath(); ctx.arc(p.x, p.y, 4.8, 0, Math.PI * 2); ctx.fill()
        ctx.font = 'bold 13px system-ui'
        ctx.fillText(lbl, p.x + 8, p.y - 6)
      }
      dot(A, 'A', '#2563eb'); dot(B, 'B', '#2563eb'); dot(C, 'C', '#2563eb')
      dot({ x: Ox, y: Oy }, 'O', '#0284c7'); dot(Hpt, 'H (Trực tâm)', '#e11d48')
      dot(M, 'M', '#f59e0b'); dot(K, 'K', '#10b981')

      const distAH = Math.hypot(A.x - Hpt.x, A.y - Hpt.y) / 25
      const distOM = Math.hypot(Ox - M.x, Oy - M.y) / 25
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a'
      ctx.font = 'bold 12px system-ui'
      ctx.fillText(`Đo trực tiếp: AH = ${distAH.toFixed(2)} · OM = ${distOM.toFixed(2)} ⇒ AH / OM = ${(distAH / Math.max(0.01, distOM)).toFixed(2)} (Luôn = 2,00!)`, 16, 24)
    } else {
      // Freehand polygon & segments + live Shoelace Area & Perimeter
      if (freePoints.length >= 2) {
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.2
        ctx.beginPath()
        freePoints.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
        if (freePoints.length >= 3) {
          ctx.closePath()
          ctx.fillStyle = 'rgba(37, 99, 235, 0.12)'
          ctx.fill()
        }
        ctx.stroke()
      }
      let perim = 0
      let area2 = 0
      freePoints.forEach((p, idx) => {
        ctx.fillStyle = '#e11d48'
        ctx.beginPath(); ctx.arc(p.x, p.y, 5, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'
        ctx.font = 'bold 13px system-ui'
        ctx.fillText(p.label, p.x + 8, p.y - 6)
        const next = freePoints[(idx + 1) % freePoints.length]
        if (freePoints.length >= 2 && (idx < freePoints.length - 1 || freePoints.length >= 3)) {
          const segCm = Math.hypot(next.x - p.x, next.y - p.y) / 30
          perim += segCm
          ctx.fillStyle = '#0284c7'; ctx.font = '11px system-ui'
          ctx.fillText(`${segCm.toFixed(1)} cm`, (p.x + next.x) / 2 + 4, (p.y + next.y) / 2 - 4)
        }
        if (freePoints.length >= 3) {
          area2 += (p.x / 30) * (next.y / 30) - (next.x / 30) * (p.y / 30)
        }
      })
      if (freePoints.length >= 3) {
        const polyArea = Math.abs(area2) / 2
        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a'
        ctx.font = 'bold 12px system-ui'
        ctx.fillText(`Đa giác ${freePoints.length} đỉnh · Chu vi ≈ ${perim.toFixed(2)} cm · Diện tích ≈ ${polyArea.toFixed(2)} cm²`, 14, 24)
      }
    }
  }, [subjectZone, tab, geoMode, vertexAngleDeg, freePoints])

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setAutoSpin(false)
    dragRef.current = { active: true, x: e.clientX, y: e.clientY }
    ;(e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId)
  }
  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.x
    const dy = e.clientY - dragRef.current.y
    dragRef.current = { active: true, x: e.clientX, y: e.clientY }
    setYaw((v) => v + dx * 0.012)
    setPitch((v) => Math.max(-1.3, Math.min(1.3, v + dy * 0.012)))
  }
  const handleCanvasPointerUp = () => {
    dragRef.current.active = false
  }

  return (
    <div className="space-y-6 pb-24 md:pb-10">
      <BackgroundDotAura className="p-5 sm:p-7">
        <div className="space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800 dark:border-cyan-900 dark:bg-cyan-950/70 dark:text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Siêu Phòng Lab STEM &amp; Ngôn Ngữ Đa Môn · Lớp 1–12
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Phòng Thí Nghiệm Ảo{' '}
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-500 bg-clip-text text-transparent">
                  Toán · Lý · Hóa · Sinh · Văn &amp; Anh
                </span>
              </h1>
              <p className="mt-1.5 max-w-3xl text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                Tự gõ bất kỳ hàm số <b>f(x)</b> nào, xoay 360° hình khối 3D &amp; phân tử Hóa học, chạy thí nghiệm Vật lí 60fps, giải mã ADN 3D, bảng Punnett Mendel và luyện Ngữ văn · Tiếng Anh có loa đọc chuẩn!
              </p>
            </div>
          </div>

          {/* Master 6-Subject Super Lab Zone Switcher */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { id: 'math' as const, label: 'Toán 2D/3D', sub: 'Mặt z=f(x,y) · Oxyz', icon: Box, active: 'border-blue-600 bg-blue-600 text-white shadow-md' },
              { id: 'physics' as const, label: 'Vật lí (7 Lab)', sub: 'Sóng 2D · RLC · Kepler', icon: Zap, active: 'border-amber-500 bg-amber-500 text-white shadow-md' },
              { id: 'chemistry' as const, label: 'Hóa học (5 Lab)', sub: 'Phổ IR · Chuẩn độ · 3D', icon: Atom, active: 'border-emerald-600 bg-emerald-600 text-white shadow-md' },
              { id: 'biology' as const, label: 'Sinh học Lab', sub: 'ADN 3D · Mendel · TB', icon: Dna, active: 'border-rose-600 bg-rose-600 text-white shadow-md' },
              { id: 'probability' as const, label: 'XSTK Monte Carlo', sub: 'Galton 10.000 bi · Q₁Q₃', icon: Dices, active: 'border-indigo-600 bg-indigo-600 text-white shadow-md' },
              { id: 'language' as const, label: 'Văn & Tiếng Anh', sub: 'Tu từ · P-A-S-R · 8 Thì', icon: BookOpen, active: 'border-violet-600 bg-violet-600 text-white shadow-md' },
            ].map((z) => {
              const Icon = z.icon
              const isAct = subjectZone === z.id
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setSubjectZone(z.id)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-2xl border p-3 text-left transition-all',
                    isAct
                      ? z.active
                      : 'border-slate-200 bg-white/90 text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200',
                  )}
                >
                  <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', isAct ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800')}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-black">{z.label}</div>
                    <div className={cn('truncate text-[10px] font-medium', isAct ? 'text-white/85' : 'text-slate-500 dark:text-slate-400')}>
                      {z.sub}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Sub-tabs for Math Zone */}
          {subjectZone === 'math' && (
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/90 p-1.5 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setTab('surface3d')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all',
                  tab === 'surface3d' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300',
                )}
              >
                <Layers className="h-4 w-4" />
                🌌 Tự gõ Mặt 3D z = f(x, y)
              </button>
              <button
                type="button"
                onClick={() => setTab('solid3d')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all',
                  tab === 'solid3d' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300',
                )}
              >
                <Box className="h-4 w-4" />
                Hình học 3D (Xoay 360°)
              </button>
              <button
                type="button"
                onClick={() => setTab('custom_math')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all',
                  tab === 'custom_math' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300',
                )}
              >
                <Calculator className="h-4 w-4" />
                Tự gõ hàm f(x) · Đạo hàm &amp; Tích phân
              </button>
              <button
                type="button"
                onClick={() => setTab('graph2d')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all',
                  tab === 'graph2d' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300',
                )}
              >
                <LineChart className="h-4 w-4" />
                Đồ thị 2D &amp; Tham số m
              </button>
              <button
                type="button"
                onClick={() => setTab('draw2d')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all',
                  tab === 'draw2d' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300',
                )}
              >
                <Compass className="h-4 w-4" />
                Vẽ Hình Phẳng 2D &amp; Bài 7
              </button>
            </div>
          )}
        </div>
      </BackgroundDotAura>

      {/* ============ MULTI-SUBJECT LAB ZONES ============ */}
      {subjectZone === 'physics' && <PhysicsLab />}
      {subjectZone === 'chemistry' && <ChemistryLab />}
      {subjectZone === 'biology' && <BiologyLab />}
      {subjectZone === 'probability' && <ProbabilityLab />}
      {subjectZone === 'language' && <LanguageLab />}

      {/* ============ MATH ZONE: 3D SURFACE GRAPHER z=f(x,y) & CUSTOM 2D PLOTTER ============ */}
      {subjectZone === 'math' && tab === 'surface3d' && <Surface3DLab />}
      {subjectZone === 'math' && tab === 'custom_math' && <CustomMathPlotter />}

      {/* ============ TAB 2: 3D SOLID & OXYZ LAB ============ */}
      {subjectZone === 'math' && tab === 'solid3d' && (
        <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                ✋ Kéo chuột / ngón tay trực tiếp trên khung để xoay khối 3D mọi góc độ
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoSpin((s) => !s)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {autoSpin ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {autoSpin ? 'Dừng xoay' : 'Tự xoay'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAxes((v) => !v)}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold',
                    showAxes
                      ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800',
                  )}
                >
                  <Axis3d className="h-3.5 w-3.5" />
                  Oxyz
                </button>
                <button
                  type="button"
                  onClick={() => { setYaw(0.65); setPitch(0.45) }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <canvas
              ref={solidCanvasRef}
              width={640}
              height={420}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerCancel={handleCanvasPointerUp}
              className="w-full cursor-grab touch-none rounded-xl border border-slate-200 active:cursor-grabbing dark:border-slate-800"
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Chọn mô hình Hình Không Gian 3D
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'pyramid', label: '🔺 Chóp S.ABCD (Lớp 11–12)' },
                  { id: 'cuboid', label: '📦 Phòng Oxyz + Đèn trần' },
                  { id: 'tennis_cylinder', label: '🎾 Hộp 4 bóng tennis (L9)' },
                  { id: 'cone_cylinder', label: '🍦 Trụ nội tiếp Nón (L12)' },
                  { id: 'sphere_plane', label: '📡 Cầu Radar cắt (P) (L12)' },
                  { id: 'prism', label: '🔷 Lăng trụ tam giác (L7/11)' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSolidPreset(m.id)}
                  className={cn(
                    'rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition-all',
                    solidPreset === m.id
                      ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950">
              <NumericParamControl label="Kích thước chính (a / R)" value={dimA} onChange={setDimA} sliderMin={1} sliderMax={12} step={0.5} minHard={0.2} accentClass="accent-blue-600" valueColorClass="text-blue-600 dark:text-blue-400" />
              <NumericParamControl label="Thông số phụ (b / r nội tiếp)" value={dimB} onChange={setDimB} sliderMin={0.5} sliderMax={10} step={0.5} minHard={0.2} accentClass="accent-emerald-600" valueColorClass="text-emerald-600 dark:text-emerald-400" />
              <NumericParamControl label="Chiều cao / Khoảng cách (h / d)" value={dimH} onChange={setDimH} sliderMin={0.5} sliderMax={12} step={0.5} minHard={0.2} accentClass="accent-rose-600" valueColorClass="text-rose-600 dark:text-rose-400" />
            </div>

            <div className="space-y-1.5 rounded-xl border border-blue-200 bg-blue-50/60 p-3 text-xs font-semibold text-blue-950 dark:border-blue-900 dark:bg-blue-950/35 dark:text-blue-200">
              <div className="flex items-center gap-1.5 font-extrabold">
                <Eye className="h-4 w-4 text-blue-600" />
                Thông số Toán học tính real-time:
              </div>
              {solidStats.map((line, i) => (
                <div key={i}>• {line}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============ TAB 1: 2D GRAPH SIMULATOR ============ */}
      {subjectZone === 'math' && tab === 'graph2d' && (
        <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <canvas
              ref={graphCanvasRef}
              width={640}
              height={420}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800"
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Chọn dạng Đồ thị Hàm số (Lớp 9 → 12)
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'parabola', label: 'Parabol & (d) (Lớp 9)' },
                  { id: 'cubic', label: 'Hàm bậc 3 & y = m (L12)' },
                  { id: 'rational', label: 'Phân thức & TCX (L12)' },
                  { id: 'integral', label: 'Tích phân S & V (L12)' },
                  { id: 'trig', label: 'Sóng Sin(Bx+C) (L11)' },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => selectGraphPreset(g.id)}
                  className={cn(
                    'rounded-xl border px-2.5 py-2 text-left text-xs font-bold',
                    graphPreset === g.id
                      ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950">
              <NumericParamControl label="Hệ số a" value={pA} onChange={setPA} sliderMin={-5} sliderMax={5} step={0.25} accentClass="accent-blue-600" valueColorClass="text-blue-600 dark:text-blue-400" />
              <NumericParamControl label="Hệ số b / m" value={pB} onChange={setPB} sliderMin={-6} sliderMax={6} step={0.5} accentClass="accent-emerald-600" valueColorClass="text-emerald-600 dark:text-emerald-400" />
              <NumericParamControl label="Hệ số c / n / r" value={pC} onChange={setPC} sliderMin={-6} sliderMax={6} step={0.5} accentClass="accent-amber-600" valueColorClass="text-amber-600 dark:text-amber-400" />
              {(graphPreset === 'cubic' || graphPreset === 'rational') && (
                <NumericParamControl
                  label={graphPreset === 'cubic' ? 'Hệ số d' : 'Tiệm cận đứng x₀'}
                  value={pD}
                  onChange={setPD}
                  sliderMin={-5}
                  sliderMax={5}
                  step={0.5}
                  accentClass="accent-rose-600"
                  valueColorClass="text-rose-600 dark:text-rose-400"
                />
              )}
              {graphPreset === 'cubic' && (
                <NumericParamControl label="Đường ngang tương giao y = m" value={paramM} onChange={setParamM} sliderMin={-8} sliderMax={8} step={0.25} accentClass="accent-amber-500" valueColorClass="text-amber-600 dark:text-amber-400" />
              )}
              {graphPreset === 'integral' && (
                <div className="grid grid-cols-2 gap-2">
                  <NumericParamControl label="Cận trái a" value={intLeft} onChange={setIntLeft} sliderMin={-6} sliderMax={6} step={0.5} accentClass="accent-cyan-600" />
                  <NumericParamControl label="Cận phải b" value={intRight} onChange={setIntRight} sliderMin={-6} sliderMax={6} step={0.5} accentClass="accent-cyan-600" />
                </div>
              )}
            </div>

            <div className="space-y-1.5 rounded-xl border border-blue-200 bg-blue-50/60 p-3 text-xs font-semibold text-blue-950 dark:border-blue-900 dark:bg-blue-950/35 dark:text-blue-200">
              <div className="font-mono text-[11.5px] font-extrabold">{graphStats.formula}</div>
              {graphStats.details.map((d, i) => (
                <div key={i}>• {d}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============ TAB 3: INTERACTIVE PLANE GEOMETRY BOARD ============ */}
      {subjectZone === 'math' && tab === 'draw2d' && (
        <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <canvas
              ref={drawCanvasRef}
              width={640}
              height={400}
              onClick={(e) => {
                if (geoMode !== 'freehand') return
                const rect = e.currentTarget.getBoundingClientRect()
                const x = ((e.clientX - rect.left) / rect.width) * 640
                const y = ((e.clientY - rect.top) / rect.height) * 400
                const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
                const label = letters[freePoints.length % letters.length]
                setFreePoints((prev) => [...prev, { x, y, label }])
              }}
              className="w-full cursor-crosshair rounded-xl border border-slate-200 dark:border-slate-800"
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Bảng Vẽ &amp; Kiểm Chứng Hình Học Phẳng
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGeoMode('orthocenter')}
                className={cn(
                  'rounded-xl border px-3 py-2 text-xs font-bold',
                  geoMode === 'orthocenter'
                    ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                )}
              >
                ⭕ Bài 7 TS10 (Trực tâm H)
              </button>
              <button
                type="button"
                onClick={() => setGeoMode('freehand')}
                className={cn(
                  'rounded-xl border px-3 py-2 text-xs font-bold',
                  geoMode === 'freehand'
                    ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                )}
              >
                ✏️ Tự chấm đỉnh vẽ hình
              </button>
            </div>

            {geoMode === 'orthocenter' ? (
              <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-xs dark:border-blue-900 dark:bg-blue-950/30">
                <label className="block font-bold text-slate-800 dark:text-slate-100">
                  Kéo di chuyển đỉnh A quanh đường tròn (O): <span className="text-blue-600">{vertexAngleDeg}°</span>
                  <input
                    type="range"
                    min={45}
                    max={165}
                    value={vertexAngleDeg}
                    onChange={(e) => setVertexAngleDeg(Number(e.target.value))}
                    className="mt-1.5 w-full accent-blue-600"
                  />
                </label>
                <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                  Dù kéo đỉnh <b>A</b> chạy đi đâu trên cung lớn BC, con sẽ thấy:
                  <br />• 3 điểm <b>H, M, K</b> luôn thẳng hàng (đường đỏ)!
                  <br />• Tỉ số <b>AH / OM luôn đúng bằng 2,00</b>!
                </p>
              </div>
            ) : (
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                <p className="text-slate-700 dark:text-slate-300">
                  Bấm trực tiếp lên bảng bên trái để chấm thêm đỉnh <b>A, B, C, D...</b> — hệ thống tự nối đa giác và đo độ dài từng cạnh!
                </p>
                <button
                  type="button"
                  onClick={() => setFreePoints([])}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 font-bold text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa trắng bảng vẽ
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
