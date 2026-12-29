'use client'

import React from 'react'
import type { DiagramSpec } from '@/types/master-bank'
import { ExtendedSolutionDiagram } from '@/components/solution-diagrams'

interface MathDiagramProps {
  spec: DiagramSpec
  className?: string
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v))
}

function buildCoordinateHelpers(
  width: number,
  height: number,
  pad: number,
  xRange: [number, number],
  yRange: [number, number],
) {
  const [xMin, xMax] = xRange
  const [yMin, yMax] = yRange
  const sx = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (width - 2 * pad)
  const sy = (y: number) => height - pad - ((y - yMin) / (yMax - yMin)) * (height - 2 * pad)
  return { sx, sy, xMin, xMax, yMin, yMax }
}

function CoordinateGrid({
  width,
  height,
  pad,
  xRange,
  yRange,
}: {
  width: number
  height: number
  pad: number
  xRange: [number, number]
  yRange: [number, number]
}) {
  const { sx, sy, xMin, xMax, yMin, yMax } = buildCoordinateHelpers(
    width,
    height,
    pad,
    xRange,
    yRange,
  )
  const xStep = xMax - xMin > 12 ? 2 : 1
  const yStep = yMax - yMin > 14 ? 2 : yMax - yMin > 24 ? 4 : 1

  const xTicks: number[] = []
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += xStep) {
    if (x !== 0) xTicks.push(x)
  }
  const yTicks: number[] = []
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += yStep) {
    if (y !== 0) yTicks.push(y)
  }

  const originX = clamp(sx(0), pad, width - pad)
  const originY = clamp(sy(0), pad, height - pad)

  return (
    <g>
      {/* Grid lines */}
      {xTicks.map((x) => (
        <line
          key={`gx-${x}`}
          x1={sx(x)}
          y1={pad}
          x2={sx(x)}
          y2={height - pad}
          className="stroke-slate-200 dark:stroke-slate-800"
          strokeWidth={1}
        />
      ))}
      {yTicks.map((y) => (
        <line
          key={`gy-${y}`}
          x1={pad}
          y1={sy(y)}
          x2={width - pad}
          y2={sy(y)}
          className="stroke-slate-200 dark:stroke-slate-800"
          strokeWidth={1}
        />
      ))}

      {/* Axes */}
      <line
        x1={pad - 6}
        y1={originY}
        x2={width - pad + 10}
        y2={originY}
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth={1.6}
      />
      <polygon
        points={`${width - pad + 12},${originY} ${width - pad + 5},${originY - 4} ${width - pad + 5},${originY + 4}`}
        className="fill-slate-600 dark:fill-slate-400"
      />
      <line
        x1={originX}
        y1={height - pad + 6}
        x2={originX}
        y2={pad - 10}
        className="stroke-slate-600 dark:stroke-slate-400"
        strokeWidth={1.6}
      />
      <polygon
        points={`${originX},${pad - 12} ${originX - 4},${pad - 5} ${originX + 4},${pad - 5}`}
        className="fill-slate-600 dark:fill-slate-400"
      />

      {/* Axis Labels */}
      <text
        x={width - pad + 12}
        y={originY + 14}
        className="fill-slate-700 text-[11px] font-bold italic dark:fill-slate-300"
      >
        x
      </text>
      <text
        x={originX + 8}
        y={pad - 6}
        className="fill-slate-700 text-[11px] font-bold italic dark:fill-slate-300"
      >
        y
      </text>
      <text
        x={originX - 11}
        y={originY + 13}
        className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-400"
      >
        O
      </text>

      {/* Numeric Ticks */}
      {xTicks
        .filter((x) => Math.abs(x) % (xStep * 2 === 0 ? 1 : xStep) === 0)
        .slice(0, 10)
        .map((x) => (
          <text
            key={`tx-${x}`}
            x={sx(x)}
            y={originY + 13}
            textAnchor="middle"
            className="fill-slate-500 text-[9px] dark:fill-slate-400"
          >
            {x}
          </text>
        ))}
      {yTicks
        .filter((_, idx) => idx % 2 === 0 || yTicks.length <= 7)
        .slice(0, 8)
        .map((y) => (
          <text
            key={`ty-${y}`}
            x={originX - 6}
            y={sy(y) + 3}
            textAnchor="end"
            className="fill-slate-500 text-[9px] dark:fill-slate-400"
          >
            {y}
          </text>
        ))}
    </g>
  )
}

function ParabolaLineSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'parabola_line' }>
}) {
  const W = 380
  const H = 240
  const PAD = 26
  const xRange = spec.xRange ?? [-5, 5]
  const yRange = spec.yRange ?? (spec.a > 0 ? [-2, 10] : [-10, 2])
  const { sx, sy, xMin, xMax, yMin, yMax } = buildCoordinateHelpers(W, H, PAD, xRange, yRange)

  const pts: string[] = []
  const steps = 120
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin)
    const y = spec.a * x * x
    if (y >= yMin - 1 && y <= yMax + 1) {
      pts.push(`${sx(x).toFixed(1)},${sy(clamp(y, yMin, yMax)).toFixed(1)}`)
    }
  }

  let linePts: string | null = null
  if (typeof spec.m === 'number' && typeof spec.n === 'number') {
    const lPts: string[] = []
    for (let i = 0; i <= 80; i++) {
      const x = xMin + (i / 80) * (xMax - xMin)
      const y = spec.m * x + spec.n
      if (y >= yMin && y <= yMax) {
        lPts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`)
      }
    }
    if (lPts.length >= 2) linePts = lPts.join(' ')
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[420px]">
      <CoordinateGrid width={W} height={H} pad={PAD} xRange={xRange} yRange={yRange} />
      <polyline
        fill="none"
        points={pts.join(' ')}
        className="stroke-blue-600 dark:stroke-blue-400"
        strokeWidth={2.5}
      />
      {linePts && (
        <polyline
          fill="none"
          points={linePts}
          className="stroke-rose-500 dark:stroke-rose-400"
          strokeWidth={2}
          strokeDasharray="6 3"
        />
      )}
      {spec.intersections?.map((pt, i) => (
        <g key={i}>
          <line
            x1={sx(pt.x)}
            y1={sy(pt.y)}
            x2={sx(pt.x)}
            y2={sy(0)}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <line
            x1={sx(pt.x)}
            y1={sy(pt.y)}
            x2={sx(0)}
            y2={sy(pt.y)}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <circle
            cx={sx(pt.x)}
            cy={sy(pt.y)}
            r={4.2}
            className="fill-amber-500 stroke-white dark:stroke-slate-950"
            strokeWidth={1.5}
          />
          {pt.label && (
            <text
              x={sx(pt.x) + (pt.x >= 0 ? 7 : -7)}
              y={sy(pt.y) - 6}
              textAnchor={pt.x >= 0 ? 'start' : 'end'}
              className="fill-slate-800 text-[10px] font-bold dark:fill-slate-100"
            >
              {pt.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

function CubicSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'cubic_function' }>
}) {
  const W = 380
  const H = 240
  const PAD = 26
  const xRange = spec.xRange ?? [-4, 5]
  const yRange = spec.yRange ?? [-6, 6]
  const { sx, sy, xMin, xMax, yMin, yMax } = buildCoordinateHelpers(W, H, PAD, xRange, yRange)

  const segments: string[][] = [[]]
  const steps = 160
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin)
    const y = spec.a * x * x * x + spec.b * x * x + spec.c * x + spec.d
    if (y >= yMin && y <= yMax) {
      segments[segments.length - 1].push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`)
    } else if (segments[segments.length - 1].length > 0) {
      segments.push([])
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[420px]">
      <CoordinateGrid width={W} height={H} pad={PAD} xRange={xRange} yRange={yRange} />
      {typeof spec.horizontalLineY === 'number' &&
        spec.horizontalLineY >= yMin &&
        spec.horizontalLineY <= yMax && (
          <g>
            <line
              x1={PAD}
              y1={sy(spec.horizontalLineY)}
              x2={W - PAD}
              y2={sy(spec.horizontalLineY)}
              className="stroke-amber-500"
              strokeWidth={1.8}
              strokeDasharray="5 4"
            />
            <text
              x={W - PAD - 4}
              y={sy(spec.horizontalLineY) - 5}
              textAnchor="end"
              className="fill-amber-600 text-[10px] font-bold dark:fill-amber-400"
            >
              y = {spec.horizontalLineY}
            </text>
          </g>
        )}
      {segments.map(
        (seg, idx) =>
          seg.length > 1 && (
            <polyline
              key={idx}
              fill="none"
              points={seg.join(' ')}
              className={
                spec.isDerivative
                  ? 'stroke-violet-600 dark:stroke-violet-400'
                  : 'stroke-blue-600 dark:stroke-blue-400'
              }
              strokeWidth={2.5}
            />
          ),
      )}
      {spec.highlights?.map((pt, idx) => (
        <g key={idx}>
          <circle
            cx={sx(pt.x)}
            cy={sy(clamp(pt.y, yMin, yMax))}
            r={4}
            className="fill-rose-500 stroke-white dark:stroke-slate-950"
            strokeWidth={1.5}
          />
          <text
            x={sx(pt.x) + 7}
            y={sy(clamp(pt.y, yMin, yMax)) - 5}
            className="fill-slate-800 text-[10px] font-bold dark:fill-slate-100"
          >
            {pt.label}
          </text>
        </g>
      ))}
      <text
        x={PAD + 6}
        y={PAD + 12}
        className="fill-slate-600 text-[10px] font-bold dark:fill-slate-300"
      >
        {spec.isDerivative ? "Đồ thị y = f'(x)" : 'Đồ thị y = f(x)'}
      </text>
    </svg>
  )
}

function RationalAsymptoteSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'rational_asymptote' }>
}) {
  const W = 380
  const H = 240
  const PAD = 26
  const xRange = spec.xRange ?? [-5, 7]
  const yRange = spec.yRange ?? [-6, 8]
  const { sx, sy, xMin, xMax, yMin, yMax } = buildCoordinateHelpers(W, H, PAD, xRange, yRange)

  const leftBranch: string[] = []
  const rightBranch: string[] = []
  const steps = 100
  for (let i = 0; i <= steps; i++) {
    const xL = xMin + (i / steps) * (spec.x0 - 0.14 - xMin)
    if (xL < spec.x0 - 0.08) {
      const yL = spec.p * xL + spec.q + spec.r / (xL - spec.x0)
      if (yL >= yMin && yL <= yMax) leftBranch.push(`${sx(xL).toFixed(1)},${sy(yL).toFixed(1)}`)
    }
    const xR = spec.x0 + 0.14 + (i / steps) * (xMax - (spec.x0 + 0.14))
    if (xR > spec.x0 + 0.08) {
      const yR = spec.p * xR + spec.q + spec.r / (xR - spec.x0)
      if (yR >= yMin && yR <= yMax) rightBranch.push(`${sx(xR).toFixed(1)},${sy(yR).toFixed(1)}`)
    }
  }

  // Oblique or horizontal asymptote points
  const asymPts: string[] = []
  for (let i = 0; i <= 40; i++) {
    const x = xMin + (i / 40) * (xMax - xMin)
    const y = spec.p * x + spec.q
    if (y >= yMin && y <= yMax) asymPts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`)
  }
  const iy = spec.p * spec.x0 + spec.q

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[420px]">
      <CoordinateGrid width={W} height={H} pad={PAD} xRange={xRange} yRange={yRange} />

      {/* Vertical asymptote */}
      {spec.x0 >= xMin && spec.x0 <= xMax && (
        <g>
          <line
            x1={sx(spec.x0)}
            y1={PAD}
            x2={sx(spec.x0)}
            y2={H - PAD}
            className="stroke-rose-500"
            strokeWidth={1.6}
            strokeDasharray="5 4"
          />
          <text
            x={sx(spec.x0) + 4}
            y={PAD + 11}
            className="fill-rose-600 text-[9.5px] font-bold dark:fill-rose-400"
          >
            TCĐ: x = {spec.x0}
          </text>
        </g>
      )}

      {/* Horizontal / Oblique asymptote */}
      {asymPts.length >= 2 && (
        <g>
          <polyline
            fill="none"
            points={asymPts.join(' ')}
            className="stroke-amber-500"
            strokeWidth={1.6}
            strokeDasharray="5 4"
          />
          <text
            x={W - PAD - 4}
            y={PAD + 22}
            textAnchor="end"
            className="fill-amber-600 text-[9.5px] font-bold dark:fill-amber-400"
          >
            {spec.p === 0
              ? `TCN: y = ${spec.q}`
              : `TCX: y = ${spec.p === 1 ? '' : spec.p === -1 ? '-' : spec.p}x${spec.q >= 0 ? ` + ${spec.q}` : ` - ${Math.abs(spec.q)}`}`}
          </text>
        </g>
      )}

      {/* Curve branches */}
      {leftBranch.length > 1 && (
        <polyline
          fill="none"
          points={leftBranch.join(' ')}
          className="stroke-blue-600 dark:stroke-blue-400"
          strokeWidth={2.4}
        />
      )}
      {rightBranch.length > 1 && (
        <polyline
          fill="none"
          points={rightBranch.join(' ')}
          className="stroke-blue-600 dark:stroke-blue-400"
          strokeWidth={2.4}
        />
      )}

      {/* Center of symmetry */}
      {spec.x0 >= xMin && spec.x0 <= xMax && iy >= yMin && iy <= yMax && (
        <g>
          <circle cx={sx(spec.x0)} cy={sy(iy)} r={3.5} className="fill-rose-600" />
          <text
            x={sx(spec.x0) + 6}
            y={sy(iy) + 12}
            className="fill-slate-700 text-[9.5px] font-bold dark:fill-slate-200"
          >
            I({spec.x0}; {iy})
          </text>
        </g>
      )}
    </svg>
  )
}

function IntegralAreaSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'integral_area' }>
}) {
  const W = 380
  const H = 230
  const PAD = 26
  const [fA, fB, fC] = spec.fCoeffs
  const [gA, gB, gC] = spec.gCoeffs
  const evalF = (x: number) => fA * x * x + fB * x + fC
  const evalG = (x: number) => gA * x * x + gB * x + gC

  const span = Math.max(2, spec.x2 - spec.x1)
  const xMin = Math.floor(spec.x1 - span * 0.45)
  const xMax = Math.ceil(spec.x2 + span * 0.45)

  let yLo = -1
  let yHi = 4
  for (let i = 0; i <= 40; i++) {
    const x = spec.x1 + (i / 40) * (spec.x2 - spec.x1)
    yLo = Math.min(yLo, evalF(x), evalG(x))
    yHi = Math.max(yHi, evalF(x), evalG(x))
  }
  const yPad = Math.max(1, (yHi - yLo) * 0.25)
  const xRange: [number, number] = [xMin, xMax]
  const yRange: [number, number] = [Math.floor(yLo - yPad), Math.ceil(yHi + yPad)]
  const { sx, sy } = buildCoordinateHelpers(W, H, PAD, xRange, yRange)

  const polyTop: string[] = []
  const polyBot: string[] = []
  for (let i = 0; i <= 50; i++) {
    const x = spec.x1 + (i / 50) * (spec.x2 - spec.x1)
    polyTop.push(`${sx(x).toFixed(1)},${sy(evalF(x)).toFixed(1)}`)
    polyBot.unshift(`${sx(x).toFixed(1)},${sy(evalG(x)).toFixed(1)}`)
  }

  const fLine: string[] = []
  const gLine: string[] = []
  for (let i = 0; i <= 80; i++) {
    const x = xMin + (i / 80) * (xMax - xMin)
    const yf = evalF(x)
    const yg = evalG(x)
    if (yf >= yRange[0] && yf <= yRange[1]) fLine.push(`${sx(x).toFixed(1)},${sy(yf).toFixed(1)}`)
    if (yg >= yRange[0] && yg <= yRange[1]) gLine.push(`${sx(x).toFixed(1)},${sy(yg).toFixed(1)}`)
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[420px]">
      <CoordinateGrid width={W} height={H} pad={PAD} xRange={xRange} yRange={yRange} />
      <polygon
        points={[...polyTop, ...polyBot].join(' ')}
        className="fill-cyan-500/25 stroke-none dark:fill-cyan-400/25"
      />
      <line
        x1={sx(spec.x1)}
        y1={sy(evalF(spec.x1))}
        x2={sx(spec.x1)}
        y2={sy(evalG(spec.x1))}
        className="stroke-cyan-600"
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
      <line
        x1={sx(spec.x2)}
        y1={sy(evalF(spec.x2))}
        x2={sx(spec.x2)}
        y2={sy(evalG(spec.x2))}
        className="stroke-cyan-600"
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
      {fLine.length > 1 && (
        <polyline
          fill="none"
          points={fLine.join(' ')}
          className="stroke-blue-600 dark:stroke-blue-400"
          strokeWidth={2.4}
        />
      )}
      {gLine.length > 1 && (
        <polyline
          fill="none"
          points={gLine.join(' ')}
          className="stroke-rose-500 dark:stroke-rose-400"
          strokeWidth={2}
        />
      )}
      <text
        x={sx((spec.x1 + spec.x2) / 2)}
        y={sy((evalF((spec.x1 + spec.x2) / 2) + evalG((spec.x1 + spec.x2) / 2)) / 2)}
        textAnchor="middle"
        className="fill-cyan-800 text-[12px] font-extrabold dark:fill-cyan-200"
      >
        S
      </text>
    </svg>
  )
}

function BayesTreeSvg({ spec }: { spec: Extract<DiagramSpec, { type: 'bayes_tree' }> }) {
  return (
    <svg viewBox="0 0 420 205" className="h-auto w-full max-w-[440px]">
      {/* Root */}
      <circle cx={34} cy={102} r={8} className="fill-blue-600" />
      <text x={34} y={106} textAnchor="middle" className="fill-white text-[9px] font-bold">
        Ω
      </text>

      {/* Level 1 branches */}
      <line x1={42} y1={99} x2={155} y2={52} className="stroke-blue-500" strokeWidth={2} />
      <line x1={42} y1={105} x2={155} y2={152} className="stroke-slate-400" strokeWidth={2} />
      <text x={92} y={66} className="fill-blue-700 text-[10px] font-bold dark:fill-blue-300">
        {spec.pA}
      </text>
      <text x={92} y={144} className="fill-slate-600 text-[10px] font-bold dark:fill-slate-300">
        {spec.pNotA}
      </text>

      {/* Level 1 nodes */}
      <rect
        x={155}
        y={38}
        width={90}
        height={28}
        rx={8}
        className="fill-blue-50 stroke-blue-400 dark:fill-blue-950/70 dark:stroke-blue-700"
      />
      <text
        x={200}
        y={56}
        textAnchor="middle"
        className="fill-blue-800 text-[10px] font-bold dark:fill-blue-200"
      >
        {spec.eventALabel}
      </text>

      <rect
        x={155}
        y={138}
        width={90}
        height={28}
        rx={8}
        className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600"
      />
      <text
        x={200}
        y={156}
        textAnchor="middle"
        className="fill-slate-700 text-[10px] font-bold dark:fill-slate-200"
      >
        {spec.eventNotALabel}
      </text>

      {/* Level 2 branches */}
      <line x1={245} y1={48} x2={335} y2={26} className="stroke-emerald-500" strokeWidth={1.8} />
      <line x1={245} y1={56} x2={335} y2={78} className="stroke-slate-400" strokeWidth={1.6} />
      <line x1={245} y1={148} x2={335} y2={126} className="stroke-amber-500" strokeWidth={1.8} />
      <line x1={245} y1={156} x2={335} y2={178} className="stroke-slate-400" strokeWidth={1.6} />

      <text x={286} y={31} className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">
        {spec.pBGivenA}
      </text>
      <text x={286} y={76} className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
        {spec.pNotBGivenA}
      </text>
      <text x={286} y={131} className="fill-amber-700 text-[9.5px] font-bold dark:fill-amber-300">
        {spec.pBGivenNotA}
      </text>
      <text x={286} y={176} className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
        {spec.pNotBGivenNotA}
      </text>

      {/* Leaves */}
      {[
        { y: 15, label: spec.eventBLabel, cls: 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/70', txt: 'fill-emerald-800 dark:fill-emerald-200' },
        { y: 66, label: `Không ${spec.eventBLabel}`, cls: 'fill-slate-50 stroke-slate-300 dark:fill-slate-900', txt: 'fill-slate-600 dark:fill-slate-400' },
        { y: 115, label: spec.eventBLabel, cls: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/70', txt: 'fill-amber-800 dark:fill-amber-200' },
        { y: 166, label: `Không ${spec.eventBLabel}`, cls: 'fill-slate-50 stroke-slate-300 dark:fill-slate-900', txt: 'fill-slate-600 dark:fill-slate-400' },
      ].map((leaf, i) => (
        <g key={i}>
          <rect x={335} y={leaf.y} width={78} height={24} rx={6} className={leaf.cls} />
          <text x={374} y={leaf.y + 15} textAnchor="middle" className={`${leaf.txt} text-[9px] font-bold`}>
            {leaf.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function GardenRectSvg({ spec }: { spec: Extract<DiagramSpec, { type: 'garden_rect' }> }) {
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full max-w-[400px]">
      {/* Outer rectangle = walkway */}
      <rect
        x={48}
        y={34}
        width={276}
        height={132}
        rx={6}
        className="fill-amber-100/70 stroke-amber-600 dark:fill-amber-950/40 dark:stroke-amber-500"
        strokeWidth={2}
      />
      {/* Inner rectangle = planting area */}
      <rect
        x={76}
        y={58}
        width={220}
        height={84}
        rx={4}
        className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400"
        strokeWidth={2}
        strokeDasharray="5 3"
      />
      <text
        x={186}
        y={104}
        textAnchor="middle"
        className="fill-emerald-800 text-[12px] font-bold dark:fill-emerald-200"
      >
        {spec.innerLabel}
      </text>
      {/* Top length label */}
      <text
        x={186}
        y={23}
        textAnchor="middle"
        className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200"
      >
        Chiều dài: {spec.outerLengthLabel}
      </text>
      {/* Right width label */}
      <text
        x={334}
        y={102}
        className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200"
      >
        {spec.outerWidthLabel}
      </text>
      {/* Walkway arrow */}
      <line x1={48} y1={100} x2={76} y2={100} className="stroke-rose-600" strokeWidth={2} />
      <text
        x={62}
        y={93}
        textAnchor="middle"
        className="fill-rose-700 text-[10px] font-bold dark:fill-rose-400"
      >
        {spec.walkwayLabel}
      </text>
      <text
        x={186}
        y={184}
        textAnchor="middle"
        className="fill-amber-800 text-[10px] font-semibold dark:fill-amber-300"
      >
        Phần màu vàng: Lối đi rộng đều {spec.walkwayLabel} xung quanh
      </text>
    </svg>
  )
}

function GeometrySolidSvg({ spec }: { spec: Extract<DiagramSpec, { type: 'geometry_solid' }> }) {
  const L = spec.labels
  if (spec.variant === 'cylinder_balls') {
    const n = spec.ballCount ?? 3
    const r = n >= 4 ? 21 : 26
    const cyTop = 36
    const h = 2 * r * n
    return (
      <svg viewBox="0 0 360 220" className="h-auto w-full max-w-[380px]">
        <ellipse
          cx={160}
          cy={cyTop}
          rx={r}
          ry={7}
          className="fill-blue-100/60 stroke-blue-600 dark:fill-blue-950/60 dark:stroke-blue-400"
          strokeWidth={1.8}
        />
        <line x1={160 - r} y1={cyTop} x2={160 - r} y2={cyTop + h} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.8} />
        <line x1={160 + r} y1={cyTop} x2={160 + r} y2={cyTop + h} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.8} />
        <ellipse
          cx={160}
          cy={cyTop + h}
          rx={r}
          ry={7}
          className="fill-blue-100/40 stroke-blue-600 dark:fill-blue-950/40 dark:stroke-blue-400"
          strokeWidth={1.8}
        />
        {Array.from({ length: n }).map((_, i) => (
          <circle
            key={i}
            cx={160}
            cy={cyTop + r + i * 2 * r}
            r={r - 1.5}
            className="fill-lime-300/75 stroke-lime-700 dark:fill-lime-500/40 dark:stroke-lime-300"
            strokeWidth={1.6}
          />
        ))}
        {/* Dimension lines */}
        <line x1={160 + r + 18} y1={cyTop} x2={160 + r + 18} y2={cyTop + h} className="stroke-rose-500" strokeWidth={1.5} />
        <text x={160 + r + 24} y={cyTop + h / 2 + 4} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">
          {L.h ?? `h = ${2 * n}R`}
        </text>
        <text x={40} y={cyTop + r} className="fill-slate-700 text-[10.5px] font-bold dark:fill-slate-200">
          {L.r ?? 'Bán kính R'}
        </text>
        <text x={40} y={cyTop + r + 18} className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
          {L.note ?? `${n} quả cầu vừa khít`}
        </text>
      </svg>
    )
  }

  if (spec.variant === 'elevation_2pts') {
    return (
      <svg viewBox="0 0 380 200" className="h-auto w-full max-w-[400px]">
        {/* Ground */}
        <line x1={25} y1={168} x2={355} y2={168} className="stroke-slate-600 dark:stroke-slate-400" strokeWidth={2} />
        {/* Building/Tower */}
        <rect
          x={290}
          y={32}
          width={24}
          height={136}
          className="fill-blue-100 stroke-blue-700 dark:fill-blue-950/70 dark:stroke-blue-400"
          strokeWidth={2}
        />
        {/* Sight lines */}
        <line x1={55} y1={168} x2={290} y2={32} className="stroke-rose-500" strokeWidth={1.8} strokeDasharray="5 3" />
        <line x1={170} y1={168} x2={290} y2={32} className="stroke-amber-500" strokeWidth={1.8} strokeDasharray="5 3" />
        {/* Points */}
        <circle cx={55} cy={168} r={3.5} className="fill-rose-600" />
        <circle cx={170} cy={168} r={3.5} className="fill-amber-600" />
        <circle cx={290} cy={168} r={3.5} className="fill-blue-700" />
        <circle cx={290} cy={32} r={3.5} className="fill-blue-700" />
        <text x={50} y={184} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">A</text>
        <text x={166} y={184} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">B</text>
        <text x={286} y={184} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">H</text>
        <text x={285} y={24} className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">C (Đỉnh)</text>
        {/* Angles & distances */}
        <text x={92} y={160} className="fill-rose-600 text-[10px] font-bold dark:fill-rose-400">{L.alpha ?? 'α'}</text>
        <text x={198} y={160} className="fill-amber-600 text-[10px] font-bold dark:fill-amber-400">{L.beta ?? 'β'}</text>
        <text x={112} y={186} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-400">
          {L.d ?? 'AB = d'}
        </text>
        <text x={324} y={104} className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">
          {L.h ?? 'h = ?'}
        </text>
      </svg>
    )
  }

  if (spec.variant === 'norman_window') {
    return (
      <svg viewBox="0 0 340 210" className="h-auto w-full max-w-[360px]">
        <path
          d="M 110 95 A 60 60 0 0 1 230 95"
          className="fill-cyan-100/70 stroke-blue-600 dark:fill-cyan-950/60 dark:stroke-blue-400"
          strokeWidth={2.2}
        />
        <rect
          x={110}
          y={95}
          width={120}
          height={90}
          className="fill-blue-50/70 stroke-blue-600 dark:fill-blue-950/40 dark:stroke-blue-400"
          strokeWidth={2.2}
        />
        <line x1={170} y1={95} x2={230} y2={95} className="stroke-rose-500" strokeWidth={1.8} strokeDasharray="4 3" />
        <circle cx={170} cy={95} r={3} className="fill-rose-600" />
        <text x={198} y={88} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">{L.r ?? 'r'}</text>
        <text x={242} y={144} className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">{L.h ?? 'h'}</text>
        <text x={170} y={202} textAnchor="middle" className="fill-slate-700 text-[10.5px] font-bold dark:fill-slate-300">
          {L.base ?? 'Đáy = 2r'} · {L.perimeter ?? 'Chu vi P'}
        </text>
      </svg>
    )
  }

  if (spec.variant === 'trapezoid_gutter') {
    return (
      <svg viewBox="0 0 360 185" className="h-auto w-full max-w-[380px]">
        <polygon
          points="70,55 125,145 235,145 290,55"
          className="fill-cyan-100/60 stroke-blue-600 dark:fill-cyan-950/50 dark:stroke-blue-400"
          strokeWidth={2.4}
        />
        <line x1={125} y1={145} x2={70} y2={145} className="stroke-slate-400" strokeWidth={1.3} strokeDasharray="4 3" />
        <line x1={235} y1={145} x2={290} y2={145} className="stroke-slate-400" strokeWidth={1.3} strokeDasharray="4 3" />
        <text x={180} y={164} textAnchor="middle" className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">
          {L.bottom ?? 'Đáy = 10 cm'}
        </text>
        <text x={82} y={110} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">
          {L.side ?? '10 cm'}
        </text>
        <text x={268} y={110} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">
          {L.side ?? '10 cm'}
        </text>
        <text x={100} y={140} className="fill-amber-600 text-[10.5px] font-bold dark:fill-amber-400">
          {L.angle ?? 'θ'}
        </text>
      </svg>
    )
  }

  if (spec.variant === 'sector_annulus') {
    return (
      <svg viewBox="0 0 340 190" className="h-auto w-full max-w-[360px]">
        <path
          d="M 170 155 L 275 155 A 105 105 0 0 0 222 64 Z"
          className="fill-amber-200/70 stroke-amber-600 dark:fill-amber-900/40 dark:stroke-amber-400"
          strokeWidth={2}
        />
        <path
          d="M 170 155 L 222 155 A 52 52 0 0 0 196 110 Z"
          className="fill-white stroke-slate-500 dark:fill-slate-900 dark:stroke-slate-400"
          strokeWidth={1.6}
          strokeDasharray="4 3"
        />
        <circle cx={170} cy={155} r={3} className="fill-slate-800 dark:fill-white" />
        <text x={156} y={160} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">O</text>
        <text x={225} y={172} className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">{L.R ?? 'R'}</text>
        <text x={196} y={146} className="fill-rose-600 text-[10px] font-bold dark:fill-rose-400">{L.angle ?? 'α°'}</text>
        <text x={242} y={102} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.note ?? 'Quạt tròn'}</text>
      </svg>
    )
  }

  // Default cylinder / cone / sphere_cylinder
  return (
    <svg viewBox="0 0 360 205" className="h-auto w-full max-w-[380px]">
      {spec.variant === 'cone_inscribed_cylinder' ? (
        <>
          <polygon
            points="180,22 80,175 280,175"
            className="fill-amber-50/60 stroke-amber-600 dark:fill-amber-950/30 dark:stroke-amber-400"
            strokeWidth={2}
          />
          <rect
            x={116}
            y={120}
            width={128}
            height={55}
            className="fill-blue-200/60 stroke-blue-600 dark:fill-blue-900/50 dark:stroke-blue-400"
            strokeWidth={2}
          />
          <line x1={180} y1={22} x2={180} y2={175} className="stroke-slate-500" strokeWidth={1.4} strokeDasharray="4 3" />
          <text x={186} y={76} className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">{L.H ?? 'H'}</text>
          <text x={252} y={152} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.h ?? 'h = H/3'}</text>
          <text x={180} y={194} textAnchor="middle" className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">
            {L.R ?? 'R nón'} · {L.r ?? 'r = 2R/3'}
          </text>
        </>
      ) : (
        <>
          <ellipse
            cx={165}
            cy={46}
            rx={56}
            ry={14}
            className="fill-blue-100/70 stroke-blue-600 dark:fill-blue-950/60 dark:stroke-blue-400"
            strokeWidth={2}
          />
          <line x1={109} y1={46} x2={109} y2={156} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2} />
          <line x1={221} y1={46} x2={221} y2={156} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2} />
          <ellipse
            cx={165}
            cy={156}
            rx={56}
            ry={14}
            className="fill-blue-100/40 stroke-blue-600 dark:fill-blue-950/40 dark:stroke-blue-400"
            strokeWidth={2}
          />
          <line x1={165} y1={46} x2={221} y2={46} className="stroke-rose-500" strokeWidth={1.6} strokeDasharray="3 3" />
          <text x={190} y={40} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">{L.r ?? 'r'}</text>
          <text x={235} y={106} className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">{L.h ?? 'h'}</text>
          {L.note && (
            <text x={165} y={190} textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-300">
              {L.note}
            </text>
          )}
        </>
      )}
    </svg>
  )
}

function GeometryCircleSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'geometry_circle_orthocenter' }>
}) {
  if (spec.variant === 'tangent_secant') {
    return (
      <svg viewBox="0 0 380 215" className="h-auto w-full max-w-[400px]">
        {/* Circle (O, 68) at (235, 108) */}
        <circle cx={235} cy={108} r={68} className="fill-blue-50/40 stroke-blue-600 dark:fill-blue-950/30 dark:stroke-blue-400" strokeWidth={2} />
        <circle cx={235} cy={108} r={3} className="fill-blue-700" />
        {/* Point M(46, 108) */}
        <circle cx={46} cy={108} r={3.5} className="fill-rose-600" />
        {/* Tangents MA, MB */}
        <line x1={46} y1={108} x2={210} y2={44} className="stroke-rose-500" strokeWidth={1.8} />
        <line x1={46} y1={108} x2={210} y2={172} className="stroke-rose-500" strokeWidth={1.8} />
        {/* Line MO & chord AB */}
        <line x1={46} y1={108} x2={235} y2={108} className="stroke-slate-500" strokeWidth={1.4} strokeDasharray="4 3" />
        <line x1={210} y1={44} x2={210} y2={172} className="stroke-emerald-600" strokeWidth={1.8} />
        {/* Secant MCD */}
        <line x1={46} y1={108} x2={296} y2={78} className="stroke-amber-600" strokeWidth={1.8} />
        {/* Radii OA, OB */}
        <line x1={235} y1={108} x2={210} y2={44} className="stroke-slate-400" strokeWidth={1.2} strokeDasharray="3 3" />
        <text x={32} y={112} className="fill-rose-700 text-[11px] font-bold dark:fill-rose-400">M</text>
        <text x={242} y={114} className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">O</text>
        <text x={208} y={36} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">A</text>
        <text x={208} y={188} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">B</text>
        <text x={198} y={102} className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-400">H</text>
        <text x={164} y={88} className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-400">C</text>
        <text x={302} y={78} className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-400">D</text>
        <text x={190} y={205} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
          Mô hình kinh điển Bài 7: MA² = MH·MO = MC·MD
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 380 225" className="h-auto w-full max-w-[400px]">
      <circle cx={190} cy={112} r={82} className="fill-blue-50/40 stroke-blue-600 dark:fill-blue-950/30 dark:stroke-blue-400" strokeWidth={2} />
      {/* Triangle ABC inscribed */}
      <polygon
        points="158,36 112,140 270,130"
        className="fill-transparent stroke-slate-800 dark:stroke-slate-200"
        strokeWidth={2}
      />
      {/* Altitudes AD, BE, CF */}
      <line x1={158} y1={36} x2={165} y2={136} className="stroke-rose-500" strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={112} y1={140} x2={228} y2={95} className="stroke-rose-500" strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={270} y1={130} x2={136} y2={84} className="stroke-rose-500" strokeWidth={1.5} strokeDasharray="4 3" />
      {/* Orthocenter H & Center O */}
      <circle cx={162} cy={120} r={3.5} className="fill-rose-600" />
      <circle cx={190} cy={112} r={3} className="fill-blue-700" />
      {/* Diameter AK */}
      <line x1={158} y1={36} x2={222} y2={188} className="stroke-emerald-600" strokeWidth={1.4} strokeDasharray="3 3" />
      <text x={152} y={27} className="fill-slate-900 text-[11px] font-bold dark:fill-white">A</text>
      <text x={98} y={148} className="fill-slate-900 text-[11px] font-bold dark:fill-white">B</text>
      <text x={276} y={136} className="fill-slate-900 text-[11px] font-bold dark:fill-white">C</text>
      <text x={168} y={120} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">H</text>
      <text x={196} y={114} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">O</text>
      <text x={227} y={196} className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-400">K</text>
      <text x={125} y={84} className="fill-slate-600 text-[9.5px] font-bold dark:fill-slate-300">F</text>
      <text x={232} y={92} className="fill-slate-600 text-[9.5px] font-bold dark:fill-slate-300">E</text>
      <text x={163} y={150} className="fill-slate-600 text-[9.5px] font-bold dark:fill-slate-300">D</text>
      <text x={190} y={216} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
        Mô hình Trực tâm H · Tứ giác AEHF, BFEC nội tiếp · BHCK là HBH
      </text>
    </svg>
  )
}

function OxyzSceneSvg({ spec }: { spec: Extract<DiagramSpec, { type: 'oxyz_scene' }> }) {
  const L = spec.labels
  if (spec.variant === 'reflection_plane') {
    return (
      <svg viewBox="0 0 380 205" className="h-auto w-full max-w-[400px]">
        {/* Plane (Oxy) */}
        <polygon
          points="36,125 324,125 352,92 64,92"
          className="fill-cyan-100/60 stroke-cyan-600 dark:fill-cyan-950/50 dark:stroke-cyan-400"
          strokeWidth={1.8}
        />
        <text x={305} y={118} className="fill-cyan-800 text-[10px] font-bold dark:fill-cyan-300">(Oxy)</text>
        {/* Points A, A', B, M */}
        <circle cx={96} cy={38} r={4} className="fill-blue-600" />
        <circle cx={96} cy={180} r={4} className="fill-violet-600" />
        <circle cx={278} cy={58} r={4} className="fill-emerald-600" />
        <circle cx={196} cy={112} r={4.2} className="fill-rose-600" />
        {/* Rays */}
        <line x1={96} y1={38} x2={196} y2={112} className="stroke-amber-500" strokeWidth={2.2} />
        <line x1={196} y1={112} x2={278} y2={58} className="stroke-amber-500" strokeWidth={2.2} />
        <line x1={96} y1={180} x2={278} y2={58} className="stroke-violet-500" strokeWidth={1.6} strokeDasharray="5 3" />
        <line x1={96} y1={38} x2={96} y2={180} className="stroke-slate-400" strokeWidth={1.3} strokeDasharray="3 3" />
        <text x={105} y={36} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.A ?? 'A'}</text>
        <text x={105} y={185} className="fill-violet-700 text-[10.5px] font-bold dark:fill-violet-300">{L.Ap ?? "A' đối xứng"}</text>
        <text x={286} y={58} className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.B ?? 'B'}</text>
        <text x={198} y={128} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.M ?? 'M ∈ (Oxy)'}</text>
      </svg>
    )
  }

  if (spec.variant === 'box_room') {
    return (
      <svg viewBox="0 0 380 205" className="h-auto w-full max-w-[400px]">
        {/* Axes */}
        <line x1={90} y1={155} x2={315} y2={155} className="stroke-slate-500" strokeWidth={1.6} />
        <line x1={90} y1={155} x2={90} y2={24} className="stroke-slate-500" strokeWidth={1.6} />
        <line x1={90} y1={155} x2={36} y2={192} className="stroke-slate-500" strokeWidth={1.6} />
        {/* Box */}
        <polygon
          points="90,62 250,62 206,92 46,92"
          className="fill-blue-100/50 stroke-blue-600 dark:fill-blue-950/40 dark:stroke-blue-400"
          strokeWidth={1.8}
        />
        <line x1={46} y1={92} x2={46} y2={185} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.8} />
        <line x1={206} y1={92} x2={206} y2={185} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.8} />
        <line x1={250} y1={62} x2={250} y2={155} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.8} />
        <line x1={46} y1={185} x2={206} y2={185} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.8} />
        <line x1={206} y1={185} x2={250} y2={155} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.8} />
        {/* Lamp/Target point on ceiling */}
        <circle cx={148} cy={77} r={4.5} className="fill-amber-500 stroke-white" strokeWidth={1.2} />
        <line x1={90} y1={155} x2={148} y2={77} className="stroke-rose-500" strokeWidth={1.8} strokeDasharray="4 3" />
        <text x={320} y={158} className="fill-slate-700 text-[10.5px] font-bold dark:fill-slate-300">y</text>
        <text x={96} y={26} className="fill-slate-700 text-[10.5px] font-bold dark:fill-slate-300">z</text>
        <text x={24} y={196} className="fill-slate-700 text-[10.5px] font-bold dark:fill-slate-300">x</text>
        <text x={96} y={168} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">O</text>
        <text x={156} y={76} className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">{L.point ?? 'I(a;b;c)'}</text>
        <text x={256} y={115} className="fill-blue-700 text-[10px] font-bold dark:fill-blue-300">{L.dim ?? 'Oxyz'}</text>
      </svg>
    )
  }

  // sphere_plane
  return (
    <svg viewBox="0 0 380 205" className="h-auto w-full max-w-[400px]">
      <circle cx={185} cy={98} r={76} className="fill-blue-50/50 stroke-blue-600 dark:fill-blue-950/40 dark:stroke-blue-400" strokeWidth={2} />
      <polygon
        points="42,148 310,148 345,112 77,112"
        className="fill-cyan-100/50 stroke-cyan-600 dark:fill-cyan-950/50 dark:stroke-cyan-400"
        strokeWidth={1.6}
      />
      <ellipse
        cx={185}
        cy={132}
        rx={62}
        ry={16}
        className="fill-amber-200/40 stroke-amber-600 dark:fill-amber-900/30 dark:stroke-amber-400"
        strokeWidth={1.8}
      />
      <circle cx={185} cy={82} r={3.5} className="fill-rose-600" />
      <circle cx={185} cy={132} r={3} className="fill-slate-700 dark:fill-white" />
      <line x1={185} y1={82} x2={185} y2={132} className="stroke-rose-500" strokeWidth={1.8} />
      <line x1={185} y1={82} x2={247} y2={132} className="stroke-blue-700" strokeWidth={1.8} />
      <line x1={185} y1={132} x2={247} y2={132} className="stroke-amber-600" strokeWidth={1.8} />
      <text x={174} y={76} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">{L.I ?? 'I'}</text>
      <text x={168} y={112} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.d ?? 'd'}</text>
      <text x={222} y={100} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.R ?? 'R'}</text>
      <text x={214} y={144} className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">{L.r ?? 'r = √(R²-d²)'}</text>
      <text x={300} y={142} className="fill-cyan-800 text-[10px] font-bold dark:fill-cyan-300">(P)</text>
    </svg>
  )
}

function BarChartGroupedSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'bar_chart_grouped' }>
}) {
  const maxFreq = Math.max(...spec.bars.map((b) => b.freq), 1)
  const W = 400
  const H = 195
  const left = 36
  const right = 18
  const top = 28
  const bottom = 36
  const plotW = W - left - right
  const plotH = H - top - bottom
  const bw = Math.min(48, (plotW / spec.bars.length) * 0.68)
  const gap = plotW / spec.bars.length

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[440px]">
      <text x={W / 2} y={16} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-100">
        {spec.title}
      </text>
      <line x1={left} y1={top} x2={left} y2={H - bottom} className="stroke-slate-400" strokeWidth={1.4} />
      <line x1={left} y1={H - bottom} x2={W - right} y2={H - bottom} className="stroke-slate-400" strokeWidth={1.4} />
      {spec.bars.map((bar, idx) => {
        const barH = (bar.freq / maxFreq) * (plotH - 12)
        const x = left + idx * gap + (gap - bw) / 2
        const y = H - bottom - barH
        return (
          <g key={idx}>
            <rect
              x={x}
              y={y}
              width={bw}
              height={barH}
              rx={4}
              className="fill-blue-500/80 dark:fill-blue-400/80"
            />
            <text
              x={x + bw / 2}
              y={y - 5}
              textAnchor="middle"
              className="fill-slate-800 text-[10px] font-bold dark:fill-slate-100"
            >
              {bar.freq}
            </text>
            <text
              x={x + bw / 2}
              y={H - bottom + 14}
              textAnchor="middle"
              className="fill-slate-600 text-[9px] font-semibold dark:fill-slate-300"
            >
              {bar.range}
            </text>
          </g>
        )
      })}
      <text x={W - right} y={H - 5} textAnchor="end" className="fill-slate-500 text-[9px] italic dark:fill-slate-400">
        Đơn vị: {spec.xUnit}
      </text>
    </svg>
  )
}

function SignTableView({ spec }: { spec: Extract<DiagramSpec, { type: 'sign_table' }> }) {
  const n = spec.xValues.length
  const labelW = 58
  const colW = n <= 5 ? 76 : n <= 7 ? 62 : 52
  const W = labelW + n * colW
  const rowX = 34
  const rowDy = 34
  const rowY = 98
  const H = rowX + rowDy + rowY
  const yStart = rowX + rowDy

  const colCenter = (idx: number) => labelW + idx * colW + colW / 2
  const yPosToCoord = (pos: 'top' | 'mid' | 'bot' | 'asym') => {
    if (pos === 'top') return yStart + 22
    if (pos === 'bot') return yStart + rowY - 14
    return yStart + rowY / 2 + 4
  }

  const formatMathToken = (raw: string) =>
    raw
      .replace(/-\s*∞/g, '−∞')
      .replace(/^\s*-\s*(\d)/, '−$1')
      .replace(/^-$/, '−')

  const isArrowCell = (val: string) => {
    const t = val.trim()
    return t === '↗' || t === '↘' || t === '→' || t === '↑' || t === '↓'
  }

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto h-auto w-full max-w-[520px] select-none"
        role="img"
        aria-label="Bảng biến thiên hàm số"
      >
        <defs>
          <marker
            id="bbt-arrowhead"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 0 1.2 L 9.5 5 L 0 8.8 L 2.2 5 Z" className="fill-slate-800 dark:fill-slate-100" />
          </marker>
        </defs>

        {/* Outer textbook frame */}
        <rect
          x={1}
          y={1}
          width={W - 2}
          height={H - 2}
          rx={4}
          className="fill-white stroke-slate-800 dark:fill-slate-950 dark:stroke-slate-300"
          strokeWidth={1.3}
        />

        {/* Subtle header column tint */}
        <rect
          x={1.6}
          y={1.6}
          width={labelW - 1.6}
          height={H - 3.2}
          className="fill-slate-50/90 dark:fill-slate-900/80"
        />

        {/* Horizontal row dividers */}
        <line
          x1={1}
          y1={rowX}
          x2={W - 1}
          y2={rowX}
          className="stroke-slate-800 dark:stroke-slate-300"
          strokeWidth={1.15}
        />
        <line
          x1={1}
          y1={yStart}
          x2={W - 1}
          y2={yStart}
          className="stroke-slate-800 dark:stroke-slate-300"
          strokeWidth={1.15}
        />

        {/* Vertical header divider */}
        <line
          x1={labelW}
          y1={1}
          x2={labelW}
          y2={H - 1}
          className="stroke-slate-800 dark:stroke-slate-300"
          strokeWidth={1.15}
        />

        {/* Row header labels in classic math italic serif */}
        <text
          x={labelW / 2}
          y={rowX / 2 + 5}
          textAnchor="middle"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}
          className="fill-slate-900 text-[14px] font-semibold dark:fill-slate-100"
        >
          x
        </text>
        <text
          x={labelW / 2}
          y={rowX + rowDy / 2 + 5}
          textAnchor="middle"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}
          className="fill-slate-900 text-[14px] font-semibold dark:fill-slate-100"
        >
          f&prime;(x)
        </text>
        <text
          x={labelW / 2}
          y={yStart + rowY / 2 + 5}
          textAnchor="middle"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}
          className="fill-slate-900 text-[14px] font-semibold dark:fill-slate-100"
        >
          f(x)
        </text>

        {/* Row 1: x values */}
        {spec.xValues.map((val, i) => {
          const t = val.trim()
          if (!t) return null
          return (
            <text
              key={`x-${i}`}
              x={colCenter(i)}
              y={rowX / 2 + 5}
              textAnchor="middle"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              className="fill-slate-900 text-[13.5px] font-medium dark:fill-slate-100"
            >
              {formatMathToken(t)}
            </text>
          )
        })}

        {/* Row 2: f'(x) signs, zeros, and double-bar asymptotes */}
        {spec.derivSigns.map((sign, i) => {
          const cx = colCenter(i)
          const hasX = spec.xValues[i]?.trim().length > 0
          const isEndpoint = i === 0 || i === n - 1

          // Double vertical bar || for undefined point (asymptote)
          if (sign === '||') {
            return (
              <g key={`dy-${i}`}>
                <line
                  x1={cx - 2.2}
                  y1={rowX}
                  x2={cx - 2.2}
                  y2={H - 1}
                  className="stroke-slate-800 dark:stroke-slate-300"
                  strokeWidth={1.1}
                />
                <line
                  x1={cx + 2.2}
                  y1={rowX}
                  x2={cx + 2.2}
                  y2={H - 1}
                  className="stroke-slate-800 dark:stroke-slate-300"
                  strokeWidth={1.1}
                />
              </g>
            )
          }

          // Suppress redundant signs at -∞ / +∞ boundary columns (textbook convention: signs only sit in open intervals!)
          if (isEndpoint && (sign === '+' || sign === '-')) return null
          // Only show '0' under interior critical x values, and '+' / '−' in interval columns
          if (hasX && sign !== '0') return null

          return (
            <text
              key={`dy-${i}`}
              x={cx}
              y={rowX + rowDy / 2 + 5}
              textAnchor="middle"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              className={
                sign === '+'
                  ? 'fill-blue-700 text-[15px] font-bold dark:fill-blue-400'
                  : sign === '-'
                    ? 'fill-rose-600 text-[16px] font-bold dark:fill-rose-400'
                    : 'fill-slate-900 text-[13.5px] font-medium dark:fill-slate-100'
              }
            >
              {formatMathToken(sign)}
            </text>
          )
        })}

        {/* Row 3: f(x) values + crisp textbook SVG diagonal arrows */}
        {spec.yTrend.map((cell, i) => {
          const cx = colCenter(i)

          // Asymptote cell: draw double bar if derivSigns didn't already
          if (cell.pos === 'asym') {
            return (
              <g key={`y-${i}`}>
                {spec.derivSigns[i] !== '||' && (
                  <>
                    <line
                      x1={cx - 2.2}
                      y1={yStart}
                      x2={cx - 2.2}
                      y2={H - 1}
                      className="stroke-slate-800 dark:stroke-slate-300"
                      strokeWidth={1.1}
                    />
                    <line
                      x1={cx + 2.2}
                      y1={yStart}
                      x2={cx + 2.2}
                      y2={H - 1}
                      className="stroke-slate-800 dark:stroke-slate-300"
                      strokeWidth={1.1}
                    />
                  </>
                )}
              </g>
            )
          }

          // Arrow interval cell -> draw clean SVG diagonal arrow from previous value to next value!
          if (isArrowCell(cell.value)) {
            const prevCell = spec.yTrend[i - 1]
            const nextCell = spec.yTrend[i + 1]
            const goingUp = cell.value.trim() === '↗' || cell.value.trim() === '↑'
            const x1 = colCenter(Math.max(0, i - 1)) + 16
            const x2 = colCenter(Math.min(n - 1, i + 1)) - 16
            const y1 = prevCell && prevCell.pos !== 'asym'
              ? yPosToCoord(prevCell.pos) + (prevCell.pos === 'top' ? 6 : -10)
              : goingUp
                ? yStart + rowY - 18
                : yStart + 24
            const y2 = nextCell && nextCell.pos !== 'asym'
              ? yPosToCoord(nextCell.pos) + (nextCell.pos === 'top' ? 6 : -10)
              : goingUp
                ? yStart + 24
                : yStart + rowY - 18

            return (
              <line
                key={`y-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="stroke-slate-800 dark:stroke-slate-100"
                strokeWidth={1.45}
                markerEnd="url(#bbt-arrowhead)"
              />
            )
          }

          // Numeric / Infinity value cell
          const cy = yPosToCoord(cell.pos)
          return (
            <text
              key={`y-${i}`}
              x={cx}
              y={cy}
              textAnchor="middle"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
              className="fill-slate-900 text-[13.5px] font-semibold dark:fill-slate-100"
            >
              {formatMathToken(cell.value)}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

function TriangleSimilaritySvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'triangle_similarity' }>
}) {
  const L = spec.labels
  if (spec.variant === 'thales') {
    return (
      <svg viewBox="0 0 360 195" className="h-auto w-full max-w-[380px]">
        <polygon
          points="180,22 62,168 302,168"
          className="fill-blue-50/50 stroke-blue-700 dark:fill-blue-950/35 dark:stroke-blue-400"
          strokeWidth={2}
        />
        <line x1={126} y1={89} x2={236} y2={89} className="stroke-rose-600" strokeWidth={2.2} />
        <text x={176} y={16} className="fill-slate-900 text-[11px] font-bold dark:fill-white">A</text>
        <text x={48} y={176} className="fill-slate-900 text-[11px] font-bold dark:fill-white">B</text>
        <text x={306} y={176} className="fill-slate-900 text-[11px] font-bold dark:fill-white">C</text>
        <text x={110} y={92} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">D</text>
        <text x={242} y={92} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">E</text>
        <text x={126} y={56} className="fill-blue-700 text-[10px] font-bold dark:fill-blue-300">{L.AD ?? 'AD'}</text>
        <text x={72} y={136} className="fill-amber-700 text-[10px] font-bold dark:fill-amber-300">{L.DB ?? 'DB'}</text>
        <text x={180} y={83} textAnchor="middle" className="fill-rose-700 text-[10px] font-bold dark:fill-rose-300">{L.DE ?? 'DE // BC'}</text>
        <text x={180} y={184} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.BC ?? 'BC'}</text>
      </svg>
    )
  }
  if (spec.variant === 'right_altitude') {
    return (
      <svg viewBox="0 0 360 190" className="h-auto w-full max-w-[380px]">
        <polygon
          points="60,154 295,154 140,40"
          className="fill-blue-50/50 stroke-blue-700 dark:fill-blue-950/35 dark:stroke-blue-400"
          strokeWidth={2}
        />
        <line x1={140} y1={40} x2={140} y2={154} className="stroke-rose-500" strokeWidth={1.8} strokeDasharray="5 3" />
        <rect x={140} y={142} width={12} height={12} className="fill-none stroke-rose-500" strokeWidth={1.5} />
        <text x={136} y={32} className="fill-slate-900 text-[11px] font-bold dark:fill-white">A (90°)</text>
        <text x={44} y={162} className="fill-slate-900 text-[11px] font-bold dark:fill-white">B</text>
        <text x={300} y={162} className="fill-slate-900 text-[11px] font-bold dark:fill-white">C</text>
        <text x={136} y={170} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">H</text>
        <text x={82} y={90} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.c ?? 'AB'}</text>
        <text x={228} y={90} className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.b ?? 'AC'}</text>
        <text x={148} y={108} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.h ?? 'AH'}</text>
        <text x={198} y={172} className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">{L.a ?? 'BC'}</text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 360 190" className="h-auto w-full max-w-[380px]">
      <polygon
        points="76,156 286,156 76,38"
        className="fill-cyan-50/60 stroke-blue-700 dark:fill-cyan-950/35 dark:stroke-blue-400"
        strokeWidth={2}
      />
      <rect x={76} y={142} width={14} height={14} className="fill-none stroke-rose-500" strokeWidth={1.6} />
      <text x={62} y={164} className="fill-slate-900 text-[11px] font-bold dark:fill-white">A</text>
      <text x={62} y={36} className="fill-slate-900 text-[11px] font-bold dark:fill-white">C</text>
      <text x={292} y={164} className="fill-slate-900 text-[11px] font-bold dark:fill-white">B</text>
      <text x={32} y={102} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.b ?? 'AC'}</text>
      <text x={175} y={174} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.c ?? 'AB'}</text>
      <text x={195} y={88} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.a ?? 'BC'}</text>
      {L.angle && <text x={246} y={148} className="fill-amber-600 text-[10.5px] font-bold dark:fill-amber-300">{L.angle}</text>}
    </svg>
  )
}

function PolygonAreaSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'polygon_area' }>
}) {
  const L = spec.labels
  if (spec.variant === 'circle_area') {
    return (
      <svg viewBox="0 0 340 190" className="h-auto w-full max-w-[360px]">
        <circle cx={170} cy={95} r={68} className="fill-amber-100/60 stroke-amber-600 dark:fill-amber-950/40 dark:stroke-amber-400" strokeWidth={2.2} />
        <line x1={170} y1={95} x2={238} y2={95} className="stroke-rose-600" strokeWidth={2} />
        <circle cx={170} cy={95} r={3.5} className="fill-slate-900 dark:fill-white" />
        <text x={158} y={100} className="fill-slate-900 text-[11px] font-bold dark:fill-white">O</text>
        <text x={204} y={88} textAnchor="middle" className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">{L.r ?? 'R'}</text>
        {L.note && <text x={170} y={180} textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-300">{L.note}</text>}
      </svg>
    )
  }
  if (spec.variant === 'rhombus') {
    return (
      <svg viewBox="0 0 340 190" className="h-auto w-full max-w-[360px]">
        <polygon points="170,22 292,95 170,168 48,95" className="fill-emerald-100/60 stroke-emerald-700 dark:fill-emerald-950/40 dark:stroke-emerald-400" strokeWidth={2} />
        <line x1={170} y1={22} x2={170} y2={168} className="stroke-rose-500" strokeWidth={1.6} strokeDasharray="4 3" />
        <line x1={48} y1={95} x2={292} y2={95} className="stroke-blue-600" strokeWidth={1.6} strokeDasharray="4 3" />
        <text x={228} y={88} className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.d1 ?? 'd₁'}</text>
        <text x={176} y={64} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.d2 ?? 'd₂'}</text>
        {L.note && <text x={170} y={184} textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-300">{L.note}</text>}
      </svg>
    )
  }
  if (spec.variant === 'trapezoid') {
    return (
      <svg viewBox="0 0 360 185" className="h-auto w-full max-w-[380px]">
        <polygon points="105,40 255,40 305,148 55,148" className="fill-blue-100/60 stroke-blue-700 dark:fill-blue-950/40 dark:stroke-blue-400" strokeWidth={2} />
        <line x1={105} y1={40} x2={105} y2={148} className="stroke-rose-500" strokeWidth={1.8} strokeDasharray="4 3" />
        <text x={180} y={32} textAnchor="middle" className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">{L.top ?? 'Đáy bé a'}</text>
        <text x={180} y={166} textAnchor="middle" className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-300">{L.bottom ?? 'Đáy lớn b'}</text>
        <text x={113} y={98} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">{L.h ?? 'h'}</text>
      </svg>
    )
  }
  if (spec.variant === 'parallelogram') {
    return (
      <svg viewBox="0 0 360 185" className="h-auto w-full max-w-[380px]">
        <polygon points="95,42 300,42 260,148 55,148" className="fill-violet-100/60 stroke-violet-700 dark:fill-violet-950/40 dark:stroke-violet-400" strokeWidth={2} />
        <line x1={95} y1={42} x2={95} y2={148} className="stroke-rose-500" strokeWidth={1.8} strokeDasharray="4 3" />
        <text x={165} y={166} textAnchor="middle" className="fill-violet-700 text-[11px] font-bold dark:fill-violet-300">{L.base ?? 'Đáy a'}</text>
        <text x={103} y={98} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">{L.h ?? 'h'}</text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 360 180" className="h-auto w-full max-w-[380px]">
      <rect x={68} y={36} width={224} height={106} rx={4} className="fill-cyan-100/60 stroke-cyan-700 dark:fill-cyan-950/40 dark:stroke-cyan-400" strokeWidth={2} />
      <text x={180} y={26} textAnchor="middle" className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">{L.length ?? 'Chiều dài'}</text>
      <text x={302} y={94} className="fill-rose-600 text-[11px] font-bold dark:fill-rose-400">{L.width ?? 'Rộng'}</text>
      {L.note && <text x={180} y={94} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-100">{L.note}</text>}
    </svg>
  )
}

function Solid3dNetSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'solid_3d_net' }>
}) {
  const L = spec.labels
  if (spec.variant === 'pyramid_square') {
    return (
      <svg viewBox="0 0 360 205" className="h-auto w-full max-w-[380px]">
        {/* Base ABCD */}
        <polygon points="90,158 242,158 286,120 134,120" className="fill-amber-100/50 stroke-blue-700 dark:fill-amber-950/30 dark:stroke-blue-400" strokeWidth={1.8} />
        {/* Apex S */}
        <line x1={188} y1={26} x2={90} y2={158} className="stroke-blue-700 dark:stroke-blue-400" strokeWidth={2} />
        <line x1={188} y1={26} x2={242} y2={158} className="stroke-blue-700 dark:stroke-blue-400" strokeWidth={2} />
        <line x1={188} y1={26} x2={286} y2={120} className="stroke-blue-700 dark:stroke-blue-400" strokeWidth={2} />
        <line x1={188} y1={26} x2={134} y2={120} className="stroke-blue-500" strokeWidth={1.4} strokeDasharray="4 3" />
        {/* Height SO */}
        <line x1={188} y1={26} x2={188} y2={139} className="stroke-rose-600" strokeWidth={1.9} strokeDasharray="4 3" />
        <circle cx={188} cy={139} r={3} className="fill-rose-600" />
        <text x={184} y={19} className="fill-slate-900 text-[11px] font-bold dark:fill-white">S</text>
        <text x={194} y={96} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.h ?? 'h = SO'}</text>
        <text x={166} y={175} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.a ?? 'Cạnh đáy a'}</text>
        {L.note && <text x={180} y={195} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">{L.note}</text>}
      </svg>
    )
  }
  if (spec.variant === 'pyramid_tri_ortho') {
    return (
      <svg viewBox="0 0 360 205" className="h-auto w-full max-w-[380px]">
        <polygon points="102,154 270,154 218,116" className="fill-cyan-100/50 stroke-blue-700 dark:fill-cyan-950/30 dark:stroke-blue-400" strokeWidth={1.8} />
        <line x1={102} y1={32} x2={102} y2={154} className="stroke-rose-600" strokeWidth={2.2} />
        <line x1={102} y1={32} x2={270} y2={154} className="stroke-blue-700 dark:stroke-blue-400" strokeWidth={2} />
        <line x1={102} y1={32} x2={218} y2={116} className="stroke-blue-700 dark:stroke-blue-400" strokeWidth={1.8} />
        <text x={96} y={24} className="fill-slate-900 text-[11px] font-bold dark:fill-white">S</text>
        <text x={86} y={162} className="fill-slate-900 text-[11px] font-bold dark:fill-white">A</text>
        <text x={276} y={162} className="fill-slate-900 text-[11px] font-bold dark:fill-white">B</text>
        <text x={224} y={114} className="fill-slate-900 text-[11px] font-bold dark:fill-white">C</text>
        <text x={52} y={96} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.h ?? 'SA ⊥ đáy'}</text>
        <text x={185} y={174} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.base ?? 'Đáy ABC'}</text>
      </svg>
    )
  }
  if (spec.variant === 'prism_triangle') {
    return (
      <svg viewBox="0 0 360 205" className="h-auto w-full max-w-[380px]">
        <polygon points="100,162 246,162 200,126" className="fill-blue-100/50 stroke-blue-700 dark:fill-blue-950/35 dark:stroke-blue-400" strokeWidth={1.8} />
        <polygon points="100,52 246,52 200,20" className="fill-cyan-100/60 stroke-blue-700 dark:fill-cyan-950/40 dark:stroke-blue-400" strokeWidth={1.8} />
        <line x1={100} y1={52} x2={100} y2={162} className="stroke-blue-700 dark:stroke-blue-400" strokeWidth={2} />
        <line x1={246} y1={52} x2={246} y2={162} className="stroke-blue-700 dark:stroke-blue-400" strokeWidth={2} />
        <line x1={200} y1={20} x2={200} y2={126} className="stroke-blue-500" strokeWidth={1.5} strokeDasharray="4 3" />
        <text x={256} y={112} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.h ?? 'h'}</text>
        <text x={174} y={180} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.base ?? 'Đáy tam giác'}</text>
      </svg>
    )
  }
  // cuboid
  return (
    <svg viewBox="0 0 360 195" className="h-auto w-full max-w-[380px]">
      <polygon points="114,42 276,42 232,76 70,76" className="fill-cyan-100/60 stroke-blue-700 dark:fill-cyan-950/40 dark:stroke-blue-400" strokeWidth={1.8} />
      <rect x={70} y={76} width={162} height={82} className="fill-blue-50/60 stroke-blue-700 dark:fill-blue-950/30 dark:stroke-blue-400" strokeWidth={1.8} />
      <polygon points="232,76 276,42 276,124 232,158" className="fill-blue-200/50 stroke-blue-700 dark:fill-blue-900/40 dark:stroke-blue-400" strokeWidth={1.8} />
      <text x={150} y={175} textAnchor="middle" className="fill-blue-700 text-[10.5px] font-bold dark:fill-blue-300">{L.a ?? 'Dài a'}</text>
      <text x={274} y={150} className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">{L.b ?? 'Rộng b'}</text>
      <text x={286} y={88} className="fill-rose-600 text-[10.5px] font-bold dark:fill-rose-400">{L.c ?? 'Cao c'}</text>
    </svg>
  )
}

function TrigUnitCircleSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'trig_unit_circle' }>
}) {
  const rad = (spec.angleDeg * Math.PI) / 180
  const cx = 175
  const cy = 102
  const R = 72
  const px = cx + R * Math.cos(rad)
  const py = cy - R * Math.sin(rad)
  return (
    <svg viewBox="0 0 350 205" className="h-auto w-full max-w-[370px]">
      <line x1={65} y1={cy} x2={290} y2={cy} className="stroke-slate-500" strokeWidth={1.5} />
      <line x1={cx} y1={188} x2={cx} y2={16} className="stroke-slate-500" strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={R} className="fill-blue-50/35 stroke-blue-600 dark:fill-blue-950/25 dark:stroke-blue-400" strokeWidth={2} />
      <line x1={cx} y1={cy} x2={px} y2={py} className="stroke-rose-600" strokeWidth={2.2} />
      <line x1={px} y1={py} x2={px} y2={cy} className="stroke-emerald-600" strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={px} y1={py} x2={cx} y2={py} className="stroke-amber-600" strokeWidth={1.6} strokeDasharray="4 3" />
      <circle cx={px} cy={py} r={4.2} className="fill-rose-600" />
      <text x={294} y={cy + 4} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">cos</text>
      <text x={cx + 6} y={22} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">sin</text>
      <text x={px + (px >= cx ? 7 : -38)} y={py - 6} className="fill-rose-600 text-[10px] font-bold dark:fill-rose-400">α = {spec.angleDeg}°</text>
      <text x={175} y={198} textAnchor="middle" className="fill-slate-600 text-[10px] font-bold dark:fill-slate-300">
        sin α = {spec.sinLabel} · cos α = {spec.cosLabel}
      </text>
    </svg>
  )
}

function Vector2dSvg({
  spec,
}: {
  spec: Extract<DiagramSpec, { type: 'vector_2d' }>
}) {
  const W = 360
  const H = 210
  const PAD = 26
  const maxC = Math.max(
    4,
    Math.abs(spec.u[0]),
    Math.abs(spec.u[1]),
    spec.v ? Math.abs(spec.v[0]) : 0,
    spec.v ? Math.abs(spec.v[1]) : 0,
  ) + 1
  const { sx, sy } = buildCoordinateHelpers(W, H, PAD, [-maxC, maxC], [-maxC, maxC])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[380px]">
      <CoordinateGrid width={W} height={H} pad={PAD} xRange={[-maxC, maxC]} yRange={[-maxC, maxC]} />
      <line x1={sx(0)} y1={sy(0)} x2={sx(spec.u[0])} y2={sy(spec.u[1])} className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.5} />
      <circle cx={sx(spec.u[0])} cy={sy(spec.u[1])} r={4} className="fill-blue-600" />
      <text x={sx(spec.u[0]) + 6} y={sy(spec.u[1]) - 5} className="fill-blue-700 text-[10px] font-bold dark:fill-blue-300">
        {spec.uLabel ?? `u(${spec.u[0]};${spec.u[1]})`}
      </text>
      {spec.v && (
        <>
          <line x1={sx(0)} y1={sy(0)} x2={sx(spec.v[0])} y2={sy(spec.v[1])} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={2.5} />
          <circle cx={sx(spec.v[0])} cy={sy(spec.v[1])} r={4} className="fill-rose-600" />
          <text x={sx(spec.v[0]) + 6} y={sy(spec.v[1]) + 12} className="fill-rose-600 text-[10px] font-bold dark:fill-rose-400">
            {spec.vLabel ?? `v(${spec.v[0]};${spec.v[1]})`}
          </text>
        </>
      )}
    </svg>
  )
}

export function MathDiagram({ spec, className }: MathDiagramProps) {
  return (
    <figure
      className={`flex flex-col items-center rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/70 ${className ?? ''}`}
    >
      {spec.type === 'parabola_line' && <ParabolaLineSvg spec={spec} />}
      {spec.type === 'cubic_function' && <CubicSvg spec={spec} />}
      {spec.type === 'rational_asymptote' && <RationalAsymptoteSvg spec={spec} />}
      {spec.type === 'integral_area' && <IntegralAreaSvg spec={spec} />}
      {spec.type === 'bayes_tree' && <BayesTreeSvg spec={spec} />}
      {spec.type === 'garden_rect' && <GardenRectSvg spec={spec} />}
      {spec.type === 'geometry_solid' && <GeometrySolidSvg spec={spec} />}
      {spec.type === 'geometry_circle_orthocenter' && <GeometryCircleSvg spec={spec} />}
      {spec.type === 'oxyz_scene' && <OxyzSceneSvg spec={spec} />}
      {spec.type === 'bar_chart_grouped' && <BarChartGroupedSvg spec={spec} />}
      {spec.type === 'sign_table' && <SignTableView spec={spec} />}
      {spec.type === 'triangle_similarity' && <TriangleSimilaritySvg spec={spec} />}
      {spec.type === 'polygon_area' && <PolygonAreaSvg spec={spec} />}
      {spec.type === 'solid_3d_net' && <Solid3dNetSvg spec={spec} />}
      {spec.type === 'trig_unit_circle' && <TrigUnitCircleSvg spec={spec} />}
      {spec.type === 'vector_2d' && <Vector2dSvg spec={spec} />}
      <ExtendedSolutionDiagram spec={spec} />

      {spec.caption && (
        <figcaption className="mt-2 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {spec.caption}
        </figcaption>
      )}
    </figure>
  )
}
