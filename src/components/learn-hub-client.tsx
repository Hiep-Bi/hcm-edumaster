'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flame,
  Sparkles,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react'
import { SEED_LESSONS, type SeedLesson } from '@/data/seed-lessons'
import type { TextbookSeries } from '@/types/domain'
import { MathText } from '@/components/math-text'
import { AnimatedTabs, SpotlightCard } from '@/components/aceternity/ui'
import { Badge, Button } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

function LessonDiagram({ type }: { type?: SeedLesson['diagramType'] }) {
  if (!type) return null
  if (type === 'parabola') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Minh họa trực quan · Parabol y = ½x²
        </div>
        <svg viewBox="0 0 320 130" className="mx-auto h-32 w-full max-w-sm">
          <line x1="20" y1="108" x2="300" y2="108" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
          <line x1="160" y1="12" x2="160" y2="122" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
          <path d="M 50 20 Q 160 196 270 20" fill="none" stroke="#2563eb" strokeWidth="2.8" />
          <line x1="72" y1="44" x2="248" y2="44" stroke="#e11d48" strokeDasharray="4 4" />
          <circle cx="80" cy="44" r="4.5" fill="#e11d48" />
          <circle cx="240" cy="44" r="4.5" fill="#e11d48" />
          <text x="36" y="40" fontSize="10" fill="#e11d48" fontWeight="700">M₂(-4; 8)</text>
          <text x="246" y="40" fontSize="10" fill="#e11d48" fontWeight="700">M₁(4; 8)</text>
          <text x="164" y="121" fontSize="10" fill="currentColor">O(0;0)</text>
        </svg>
      </div>
    )
  }
  if (type === 'pvt') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Mẹo 3 giây · Hệ (p, T): Đường dốc hơn → Thể tích V nhỏ hơn (V₁ &lt; V₂)
        </div>
        <svg viewBox="0 0 320 130" className="mx-auto h-32 w-full max-w-sm">
          <line x1="40" y1="108" x2="290" y2="108" stroke="currentColor" strokeWidth="1.4" />
          <line x1="40" y1="15" x2="40" y2="108" stroke="currentColor" strokeWidth="1.4" />
          <line x1="40" y1="108" x2="210" y2="22" stroke="#2563eb" strokeWidth="2.5" />
          <line x1="40" y1="108" x2="265" y2="56" stroke="#10b981" strokeWidth="2.5" />
          <text x="214" y="25" fontSize="11" fill="#2563eb" fontWeight="700">V₁ (nhỏ hơn)</text>
          <text x="268" y="60" fontSize="11" fill="#10b981" fontWeight="700">V₂ (lớn hơn)</text>
          <text x="46" y="20" fontSize="10" fill="currentColor">p</text>
          <text x="278" y="122" fontSize="10" fill="currentColor">T (K)</text>
        </svg>
      </div>
    )
  }
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
        2 Vùng sóng vàng Phổ hồng ngoại IR (cm⁻¹)
      </div>
      <svg viewBox="0 0 340 120" className="mx-auto h-28 w-full max-w-md">
        <line x1="25" y1="22" x2="320" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <line x1="25" y1="100" x2="320" y2="100" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M 28 24 L 68 24 Q 95 88 122 24 L 210 24 L 222 92 L 234 24 L 315 24"
          fill="none"
          stroke="#059669"
          strokeWidth="2.4"
        />
        <text x="64" y="96" fontSize="10" fill="#e11d48" fontWeight="700">3300–3600 (-OH rộng)</text>
        <text x="195" y="114" fontSize="10" fill="#2563eb" fontWeight="700">1700 (C=O nhọn)</text>
      </svg>
    </div>
  )
}

export function LearnHubClient() {
  const searchParams = useSearchParams()
  const initialLesson = searchParams.get('lesson')
  const initialBook = (searchParams.get('book') as TextbookSeries | null) || 'KNTT'

  const [book, setBook] = useState<TextbookSeries>(initialBook === 'CTST' ? 'CTST' : 'KNTT')
  const [selectedId, setSelectedId] = useState<string>(
    SEED_LESSONS.some((l) => l.id === initialLesson) ? (initialLesson as string) : SEED_LESSONS[0].id,
  )
  const [tab, setTab] = useState<'summary' | 'trick' | 'check'>('summary')
  const [speakingTerm, setSpeakingTerm] = useState<string | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const lesson = useMemo(
    () => SEED_LESSONS.find((l) => l.id === selectedId) ?? SEED_LESSONS[0],
    [selectedId],
  )

  const speakIupac = (term: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(term)
    utter.lang = 'en-US'
    utter.rate = 0.9
    utter.onstart = () => setSpeakingTerm(term)
    utter.onend = () => setSpeakingTerm(null)
    window.speechSynthesis.speak(utter)
  }

  return (
    <div className="space-y-5 pb-24 md:pb-8">
      {/* Header + Book Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="amber">Học 3 Phút · Mẹo Giải Nhanh 45 Giây</Badge>
          <h1 className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
            Kho Kiến Thức Đỉnh Cao
          </h1>
        </div>
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setBook('KNTT')}
            className={cn(
              'rounded-lg px-3 py-1.5 font-semibold',
              book === 'KNTT'
                ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-800 dark:text-blue-300'
                : 'text-slate-500',
            )}
          >
            SGK KNTT
          </button>
          <button
            type="button"
            onClick={() => setBook('CTST')}
            className={cn(
              'rounded-lg px-3 py-1.5 font-semibold',
              book === 'CTST'
                ? 'bg-white text-rose-600 shadow-xs dark:bg-slate-800 dark:text-rose-300'
                : 'text-slate-500',
            )}
          >
            CTST TP.HCM
          </button>
        </div>
      </div>

      {/* Horizontal Lesson Picker Strip */}
      <div className="flex gap-2.5 overflow-x-auto pb-1">
        {SEED_LESSONS.map((item) => {
          const active = item.id === lesson.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id)
                setAnswers({})
              }}
              className={cn(
                'shrink-0 rounded-2xl border px-4 py-2.5 text-left transition-all',
                active
                  ? 'border-blue-600 bg-blue-50 text-slate-900 shadow-xs dark:border-blue-400 dark:bg-blue-950/60 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
              )}
            >
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                {item.subjectLabel}
              </div>
              <div className="mt-0.5 max-w-[230px] truncate text-xs font-bold">
                <MathText text={book === 'KNTT' ? item.titleKntt : item.titleCtst} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Lesson Card */}
      <SpotlightCard className="p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">{lesson.subjectLabel}</Badge>
              <Badge tone="slate">{book === 'KNTT' ? 'Chuẩn KNTT' : lesson.ctstRef}</Badge>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {lesson.estimatedMinutes} phút đọc
              </span>
            </div>
            <h2 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              <MathText text={book === 'KNTT' ? lesson.titleKntt : lesson.titleCtst} />
            </h2>
          </div>

          <AnimatedTabs
            layoutId="learn-tabs"
            activeTab={tab}
            onChange={setTab}
            tabs={[
              { id: 'summary', label: 'Tóm tắt 3 phút', icon: <BookOpen className="h-3.5 w-3.5" /> },
              { id: 'trick', label: 'Mẹo 45s vs 5p', icon: <Flame className="h-3.5 w-3.5 text-amber-500" /> },
              { id: 'check', label: 'Kiểm tra nhanh', icon: <Sparkles className="h-3.5 w-3.5 text-blue-500" /> },
            ]}
          />
        </div>

        {/* TAB 1: TÓM TẮT 3 PHÚT */}
        {tab === 'summary' && (
          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {lesson.formulas.map((f) => (
                <div
                  key={f.label}
                  className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/30"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                    {f.label}
                  </div>
                  <div className="mt-2 overflow-x-auto pb-1 text-base font-bold text-slate-900 dark:text-white">
                    <MathText text={f.latex} />
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{f.note}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              {lesson.summaryBullets.map((b, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <MathText text={b} />
                </div>
              ))}
            </div>

            <LessonDiagram type={lesson.diagramType} />

            {/* IUPAC Chemistry Pronunciation Chips */}
            {lesson.iupacTerms && lesson.iupacTerms.length > 0 && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <Volume2 className="h-4 w-4" />
                  Bấm vào từng chất để nghe đọc chuẩn Danh pháp IUPAC (en-US)
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {lesson.iupacTerms.map((item) => (
                    <button
                      key={item.iupacName}
                      type="button"
                      onClick={() => speakIupac(item.iupacName)}
                      className={cn(
                        'flex items-center justify-between rounded-xl border bg-white p-3 text-left transition-all hover:border-emerald-500 dark:bg-slate-900',
                        speakingTerm === item.iupacName
                          ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                          : 'border-emerald-200/70 dark:border-slate-800',
                      )}
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.formula} · {item.iupacName}
                        </div>
                        <div className="font-mono text-[10.5px] text-emerald-700 dark:text-emerald-400">
                          {item.phonetic}
                        </div>
                        <div className="text-[10px] text-slate-500">{item.viName}</div>
                      </div>
                      <Volume2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MẸO 45 GIÂY VS CÁCH THƯỜNG 5 PHÚT */}
        {tab === 'trick' && (
          <div className="mt-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="amber">{lesson.trick.tag}</Badge>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                <MathText text={lesson.trick.title} />
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-rose-200 bg-rose-50/50 p-5 dark:border-rose-900/60 dark:bg-rose-950/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                    Cách làm thường
                  </span>
                  <Badge tone="rose">{lesson.trick.standardTime}</Badge>
                </div>
                <div className="mt-3 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  <MathText text={lesson.trick.standardMd} />
                </div>
              </div>

              <div className="rounded-3xl border-2 border-emerald-500 bg-emerald-50/60 p-5 dark:bg-emerald-950/35">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <Zap className="h-3.5 w-3.5" />
                    Mẹo đỉnh cao HCM-EduMaster
                  </span>
                  <Badge tone="emerald">{lesson.trick.proTime}</Badge>
                </div>
                <div className="mt-3 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                  <MathText text={lesson.trick.proMd} />
                </div>
              </div>
            </div>

            {/* Traps */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/35">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                Bẫy đề thi hay làm học sinh mất điểm oan
              </div>
              <ul className="space-y-1.5 text-xs text-amber-950 sm:text-sm dark:text-amber-100">
                {lesson.trick.traps.map((t, i) => (
                  <li key={i}>
                    • <MathText text={t} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: KIỂM TRA NHANH */}
        {tab === 'check' && (
          <div className="mt-5 space-y-4">
            {lesson.quickChecks.map((qc, idx) => {
              const picked = answers[qc.id]
              const answered = picked !== undefined
              return (
                <div
                  key={qc.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Câu {idx + 1}: <MathText text={qc.questionMd} />
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {qc.options.map((opt, oi) => {
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                      if (answered) {
                        if (oi === qc.correctIdx) {
                          cls =
                            'border-emerald-500 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                        } else if (oi === picked) {
                          cls =
                            'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers((p) => ({ ...p, [qc.id]: oi }))}
                          className={cn(
                            'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all sm:text-sm',
                            cls,
                          )}
                        >
                          <MathText text={opt} />
                          {answered && oi === qc.correctIdx && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          )}
                          {answered && oi === picked && oi !== qc.correctIdx && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                  {answered && (
                    <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200">
                      <b>Giải thích nhanh:</b> <MathText text={qc.explainMd} />
                    </div>
                  )}
                </div>
              )
            })}

            <div className="flex justify-end">
              <Link href="/exam">
                <Button>
                  <ClipboardCheck className="h-4 w-4" />
                  Vào Phòng Thi thực chiến ngay
                </Button>
              </Link>
            </div>
          </div>
        )}
      </SpotlightCard>
    </div>
  )
}
