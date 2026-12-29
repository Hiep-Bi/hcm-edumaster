'use client'

import { useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  FlaskConical,
  Lightbulb,
  Repeat,
  Volume2,
} from 'lucide-react'
import type { ThayHipCoachGuide } from '@/lib/thay-hip-coach'
import { MathText } from '@/components/math-text'
import { cn } from '@/lib/utils'

interface ThayHipSolutionBoxProps {
  guide: ThayHipCoachGuide
  compact?: boolean
  guided?: boolean
  answerLabel?: string
  quickTrick?: string
  casioTip?: string
}

/**
 * Calm, Scannable 3-Part Chalkboard Solution Card (Zero Rainbow Box Clutter!)
 * 1. Tóm tắt & Hướng giải (gọn 2–3 dòng)
 * 2. Lời giải chi tiết từng bước (timeline dọc thoáng mắt, không lặp chú thích thừa)
 * 3. Chốt Mẹo tránh bẫy & Casio (1 thanh footer gọn gàng)
 */
export function ThayHipSolutionBox({
  guide,
  compact = false,
  guided = false,
  answerLabel,
  quickTrick,
  casioTip,
}: ThayHipSolutionBoxProps) {
  const [speaking, setSpeaking] = useState<string | null>(null)
  const [showReasons, setShowReasons] = useState(false)
  const totalSteps = guide.stepNotes.length
  const [revealedSteps, setRevealedSteps] = useState<number>(guided ? 1 : totalSteps)
  const effectiveVisibleCount = guided ? Math.min(revealedSteps, totalSteps) : totalSteps
  const allRevealed = effectiveVisibleCount >= totalSteps

  const speakTerm = (term: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const clean = term.replace(/\([^)]*\)/g, '').trim()
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(clean)
    utter.lang = 'en-US'
    utter.rate = 0.9
    utter.onstart = () => setSpeaking(term)
    utter.onend = () => setSpeaking(null)
    window.speechSynthesis.speak(utter)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
      {/* PART 1: CLEAN HEADER + TÓM TẮT & CHIẾN THUẬT */}
      <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3 sm:px-5 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
              <BookOpen className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              Lời giải chi tiết · Thầy Hịp
            </span>
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <MathText text={guide.methodLabel} />
            </span>
          </div>

          <div className="flex items-center gap-2">
            {answerLabel && allRevealed && (
              <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 text-xs font-extrabold text-white dark:bg-blue-600">
                Đáp số: {answerLabel}
              </span>
            )}
            {guided && !allRevealed && (
              <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                Đang mở Bước {effectiveVisibleCount}/{totalSteps}
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowReasons((v) => !v)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {showReasons ? 'Ẩn phân tích' : 'Giải thích "Tại sao?"'}
            </button>
          </div>
        </div>

        {/* ALWAYS-VISIBLE FOUNDATION BOX: General Formula + WHY (So even a struggling student understands BEFORE Step 1!) */}
        {guide.foundationCard && (
          <div className="mt-2.5 rounded-xl border border-blue-200/80 bg-blue-50/50 px-3.5 py-2.5 text-xs leading-relaxed dark:border-blue-900/60 dark:bg-blue-950/30">
            <div className="text-slate-900 dark:text-white">
              <span className="font-extrabold text-blue-700 dark:text-blue-300">
                Công thức tổng quát:{' '}
              </span>
              <MathText text={guide.foundationCard.formula} />
            </div>
            <div className="mt-1 text-[11.5px] text-slate-600 dark:text-slate-300">
              <span className="font-bold text-slate-800 dark:text-slate-100">
                Tại sao lại ra vậy?{' '}
              </span>
              <MathText text={guide.foundationCard.why} />
            </div>
          </div>
        )}

        {/* Optional Deeper Breakdown (Collapsed by default for clean, notebook-grade readability!) */}
        {(showReasons || guide.unitTrap) && (
          <div className={cn('mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300', compact && 'text-[11.5px]')}>
            {showReasons && (
              <>
                <div className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="font-bold text-slate-900 dark:text-white">Tóm tắt:</span>
                  <span>
                    <MathText text={guide.summaryItems.join(' · ')} />
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Hướng giải: </span>
                  <MathText text={guide.coreRule} />
                </div>
              </>
            )}

            {guide.unitTrap && (
              <div className="flex items-start gap-1.5 rounded-lg border border-amber-200/90 bg-amber-50/70 px-2.5 py-1.5 text-[11.5px] font-medium text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>
                  <MathText text={guide.unitTrap} />
                </span>
              </div>
            )}

            {guide.crossOrSubExample && showReasons && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-[11.5px] text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                <span className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400">
                  <Repeat className="h-3 w-3" />
                  Công thức dùng ngay:
                </span>
                <span className="font-semibold">
                  <MathText text={guide.crossOrSubExample.formulaFlow} />
                </span>
              </div>
            )}
          </div>
        )}

        {/* Compact Chemistry IUPAC / CTCT Strip (Only when Chemistry compounds appear) */}
        {guide.chemCards.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-2 border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
            {guide.chemCards.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-teal-200/80 bg-white px-2.5 py-1.5 text-[11.5px] dark:border-teal-900/70 dark:bg-slate-900"
              >
                <FlaskConical className="h-3.5 w-3.5 text-teal-600" />
                <span className="font-extrabold text-slate-900 dark:text-white">{c.name}</span>
                <span className="font-semibold text-rose-700 dark:text-rose-300">({c.phonetic})</span>
                <span className="font-mono font-bold text-blue-700 dark:text-blue-300">{c.formula}</span>
                <span className="font-mono text-teal-700 dark:text-teal-300">{c.structural}</span>
                <button
                  type="button"
                  onClick={() => speakTerm(c.name)}
                  className={cn(
                    'inline-flex items-center gap-0.5 rounded-full border px-1.5 py-0.5 text-[10px] font-bold',
                    speaking === c.name
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
                  )}
                >
                  <Volume2 className="h-2.5 w-2.5" /> Đọc
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PART 2: CLEAN VERTICAL TIMELINE — STEP-BY-STEP WALKTHROUGH */}
      <div className="px-4 py-4 sm:px-5">
        <ol className="relative space-y-3.5 border-l-2 border-slate-200 pl-5 dark:border-slate-800">
          {guide.stepNotes.slice(0, effectiveVisibleCount).map((sn, idx) => {
            // If step is already authored with explicit **Bước / *(Tại sao...)* reasoning, keep it ultra-clean without repetitive generic boilerplate
            const isSelfExplained =
              sn.stepText.includes('**Bước') ||
              sn.stepText.includes('Tại sao') ||
              sn.stepText.length > 165

            return (
              <li key={idx} className="relative">
                <span className="absolute -left-[29px] top-0.5 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-blue-600 text-[10px] font-extrabold text-white shadow-2xs dark:border-slate-900">
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <div className="whitespace-pre-line text-[13px] leading-relaxed text-slate-900 sm:text-[13.5px] dark:text-slate-100">
                    <MathText text={sn.stepText} />
                  </div>
                  {showReasons && !isSelfExplained && (
                    <div className="text-[11.5px] leading-snug text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">
                        ↳ Dùng: <MathText text={sn.ruleUsed} />
                      </span>
                      {' — '}
                      <MathText text={sn.whyHere} />
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        {guided && !allRevealed && (
          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-dashed border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setRevealedSteps((n) => Math.min(totalSteps, n + 1))}
              className="rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              Mở tiếp Bước {effectiveVisibleCount + 1}/{totalSteps} →
            </button>
            <button
              type="button"
              onClick={() => setRevealedSteps(totalSteps)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              Hiện đủ {totalSteps} bước &amp; đáp số
            </button>
          </div>
        )}
      </div>

      {/* PART 3: CLEAN FOOTER STRIP — QUICK TRICK & CASIO */}
      {allRevealed && (quickTrick || casioTip) && (
        <div className="space-y-1.5 border-t border-slate-100 bg-slate-50/60 px-4 py-3 text-xs leading-relaxed sm:px-5 dark:border-slate-800 dark:bg-slate-950/50">
          {quickTrick && (
            <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span>
                <b className="text-slate-950 dark:text-white">Mẹo tránh bẫy: </b>
                <MathText text={quickTrick} />
              </span>
            </div>
          )}
          {casioTip && (
            <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
              <Calculator className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <span>
                <b className="text-slate-950 dark:text-white">Bấm Casio: </b>
                <MathText text={casioTip} />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
