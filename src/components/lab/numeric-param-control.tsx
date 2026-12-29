'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface NumericParamControlProps {
  label: string
  value: number
  onChange: (val: number) => void
  sliderMin: number
  sliderMax: number
  step?: number
  unit?: string
  minHard?: number
  disallowZero?: boolean
  accentClass?: string
  valueColorClass?: string
}

/**
 * Dual-mode Lab parameter control:
 * - Free numeric input box (type ANY custom value, no artificial slider cap!)
 * - Quick range slider that auto-expands dynamically if user enters a larger/smaller number.
 */
export function NumericParamControl({
  label,
  value,
  onChange,
  sliderMin,
  sliderMax,
  step = 0.5,
  unit,
  minHard,
  disallowZero = false,
  accentClass = 'accent-sky-600',
  valueColorClass = 'text-sky-600 dark:text-sky-400',
}: NumericParamControlProps) {
  const [text, setText] = useState(String(value))

  useEffect(() => {
    const parsed = Number(text.replace(',', '.'))
    if (!Number.isFinite(parsed) || Math.abs(parsed - value) > 1e-9) {
      setText(String(value))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const commit = (raw: string) => {
    setText(raw)
    const normalized = raw.trim().replace(',', '.')
    if (normalized === '' || normalized === '-' || normalized === '.') return
    let num = Number(normalized)
    if (!Number.isFinite(num)) return
    if (minHard !== undefined && num < minHard) num = minHard
    if (disallowZero && Math.abs(num) < 1e-6) num = step || 1
    onChange(num)
  }

  const dynMin = Math.min(sliderMin, value)
  const dynMax = Math.max(sliderMax, value)

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-700 dark:text-slate-300">{label}</span>
        <div className="flex items-center gap-1">
          <input
            type="number"
            step="any"
            aria-label={label}
            value={text}
            onChange={(e) => commit(e.target.value)}
            className={cn(
              'w-20 rounded-lg border border-slate-300 bg-white px-2 py-0.5 text-right font-mono text-xs font-extrabold outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 dark:border-slate-700 dark:bg-slate-950',
              valueColorClass,
            )}
          />
          {unit && <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        min={dynMin}
        max={dynMax}
        step={step}
        value={value}
        onChange={(e) => {
          let next = Number(e.target.value)
          if (disallowZero && Math.abs(next) < 1e-6) next = next >= 0 ? step : -step
          onChange(next)
        }}
        className={cn('w-full cursor-pointer', accentClass)}
      />
    </div>
  )
}
