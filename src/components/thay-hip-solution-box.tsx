'use client'

import { useState } from 'react'
import {
  AlertTriangle,
  Brain,
  ClipboardList,
  FlaskConical,
  Repeat,
  Target,
  Volume2,
} from 'lucide-react'
import type { ThayHipCoachGuide } from '@/lib/thay-hip-coach'
import { MathText } from '@/components/math-text'
import { cn } from '@/lib/utils'

interface ThayHipSolutionBoxProps {
  guide: ThayHipCoachGuide
  compact?: boolean
}

export function ThayHipSolutionBox({ guide, compact = false }: ThayHipSolutionBoxProps) {
  const [speaking, setSpeaking] = useState<string | null>(null)
  const [showStepReasons, setShowStepReasons] = useState(true)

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
    <div className="space-y-3">
      {/* Header Ribbon: Signature Thầy Hịp Method */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/80 bg-gradient-to-r from-amber-50 via-orange-50/70 to-yellow-50/70 px-3 py-2 dark:border-amber-800/80 dark:from-amber-950/50 dark:via-orange-950/30 dark:to-slate-900">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-900 dark:text-amber-200">
          <Brain className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          Cách giải đặc trưng Thầy Hịp ·{' '}
          <span className="text-rose-700 dark:text-rose-300">
            <MathText text={guide.methodLabel} />
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowStepReasons((v) => !v)}
          className="rounded-lg border border-amber-300 bg-white/90 px-2 py-0.5 text-[10.5px] font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-300"
        >
          {showStepReasons ? 'Ẩn chú thích "Tại sao?"' : 'Hiện "Dùng gì · Tại sao?"'}
        </button>
      </div>

      {/* Row 1: Tóm tắt đề + Điểm đau học sinh */}
      <div className={cn('grid gap-2.5', compact ? 'grid-cols-1' : 'sm:grid-cols-2')}>
        {/* 1. Tóm tắt đề & Bóc dữ kiện */}
        <div className="rounded-xl border border-sky-200/90 bg-white/95 p-3 dark:border-sky-900/70 dark:bg-slate-900/90">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-sky-700 dark:text-sky-300">
            <ClipboardList className="h-3.5 w-3.5" />
            1. Tóm tắt đề &amp; Bóc dữ kiện
          </div>
          <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
            {guide.summaryItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>
                  <MathText text={item} />
                </span>
              </li>
            ))}
          </ul>
          {guide.unitTrap && (
            <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50/80 px-2.5 py-1.5 text-[11px] font-semibold text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              <span>
                <MathText text={guide.unitTrap} />
              </span>
            </div>
          )}
        </div>

        {/* 2. Điểm đau học sinh & Chỗ này dùng gì / Tại sao? */}
        <div className="rounded-xl border border-indigo-200/90 bg-white/95 p-3 dark:border-indigo-900/70 dark:bg-slate-900/90">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-rose-700 dark:text-rose-300">
            <Target className="h-3.5 w-3.5" />
            2. Điểm đau học sinh &amp; Chỗ này dùng gì · Tại sao?
          </div>
          <p className="mt-1 text-xs leading-relaxed text-rose-900/90 dark:text-rose-200">
            <b>Hay bí ở đâu? </b>
            <MathText text={guide.painPoint} />
          </p>
          <p className="mt-1.5 rounded-lg bg-indigo-50/80 px-2.5 py-1.5 text-xs leading-relaxed text-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-200">
            <b>👉 Dùng gì ngay chỗ này: </b>
            <MathText text={guide.coreRule} />
          </p>
        </div>
      </div>

      {/* Optional Highlight: Quy tắc Nhân chéo – Chia ngang OR Phương pháp Thế */}
      {guide.crossOrSubExample && (
        <div className="rounded-xl border border-violet-200/90 bg-violet-50/60 p-3 dark:border-violet-900/70 dark:bg-violet-950/35">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-violet-800 dark:text-violet-300">
            <Repeat className="h-3.5 w-3.5" />
            {guide.crossOrSubExample.title}
          </div>
          <div className="mt-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-slate-900 shadow-2xs dark:bg-slate-900 dark:text-white">
            <MathText text={guide.crossOrSubExample.formulaFlow} />
          </div>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-violet-950 dark:text-violet-200">
            <MathText text={guide.crossOrSubExample.explanation} />
          </p>
        </div>
      )}

      {/* Optional Highlight: Chemistry Compound Name + Phonetic + CTPT + CTCT Anatomy */}
      {guide.chemCards.length > 0 && (
        <div className="rounded-xl border border-teal-200/90 bg-teal-50/60 p-3 dark:border-teal-900/70 dark:bg-teal-950/35">
          <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-teal-800 dark:text-teal-300">
            <FlaskConical className="h-3.5 w-3.5" />
            🧪 Giải phẫu Tên IUPAC · Cách đọc · CTPT &amp; CTCT các chất trong bài
          </div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {guide.chemCards.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-teal-200/80 bg-white p-2.5 text-xs dark:border-teal-900 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {c.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakTerm(c.name)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold',
                      speaking === c.name
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-300',
                    )}
                  >
                    <Volume2 className="h-3 w-3" /> Đọc
                  </button>
                </div>
                <div className="mt-0.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                  🗣️ Đọc: {c.phonetic} · <span className="text-teal-700 dark:text-teal-400">{c.groupTag}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                  <span className="rounded bg-blue-50 px-1.5 py-0.5 font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    CTPT: {c.formula}
                  </span>
                  <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    CTCT: {c.structural}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                  💡 <b>Mẹo nhớ:</b> {c.memoryTip}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Step-by-Step Annotated Solution Walkthrough */}
      <div className="space-y-2">
        <div className="text-[11px] font-extrabold text-blue-900 uppercase dark:text-blue-300">
          3. Lời giải từng bước (Kèm nhãn &ldquo;Dùng gì · Tại sao?&rdquo; ngay tại chỗ):
        </div>
        <ol className="space-y-2">
          {guide.stepNotes.map((sn, idx) => (
            <li
              key={idx}
              className="rounded-xl border border-slate-200/90 bg-white/95 p-2.5 dark:border-slate-800 dark:bg-slate-900/90"
            >
              <div className="flex items-start gap-2">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-blue-600 text-[10.5px] font-extrabold text-white">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-xs leading-relaxed text-slate-900 dark:text-slate-100">
                    <MathText text={sn.stepText} />
                  </div>
                  {showStepReasons && (
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 rounded-lg bg-slate-50 px-2 py-1 text-[11px] text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                      <span className="font-extrabold text-blue-700 dark:text-blue-400">
                        ⚡ Dùng: <MathText text={sn.ruleUsed} />
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        — <i>Tại sao?</i> <MathText text={sn.whyHere} />
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
