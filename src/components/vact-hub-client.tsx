'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Layers,
  Lightbulb,
  Target,
  XCircle,
} from 'lucide-react'
import {
  VACT_2027_BLUEPRINT,
  VACT_DRILL_CLUSTERS,
  VACT_LOGIC_TOPICS,
} from '@/data/vact-logic-bank'
import { VACT_FULL_120_META } from '@/data/vact-full-120/meta'
import {
  VACT_DOMAIN_DRILLS,
  VACT_DOMAIN_LIST,
  VACT_ENCYCLOPEDIA_MODULES,
  type VactDomainId,
} from '@/data/vact-encyclopedia'
import { MathText } from '@/components/math-text'
import { AnimatedTabs, BorderBeamCard, SpotlightCard } from '@/components/aceternity/ui'
import { Badge } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

const DE_MORGAN_EXAMPLES = [
  {
    label: 'Mệnh đề kéo theo đơn (P ⇒ Q)',
    original: 'Nếu trời mưa ($P$) thì đường trơn ($Q$).',
    contrapositive: 'Nếu đường KHÔNG trơn ($\\overline{Q}$) thì trời KHÔNG mưa ($\\overline{P}$).',
    converseTrap: 'SAI nếu suy ngược: "Nếu đường trơn thì trời mưa" (mệnh đề đảo — không tương đương!).',
  },
  {
    label: 'Phản đảo kết hợp De Morgan ((P ∧ Q) ⇒ R)',
    original: 'Nếu ôn kỹ Logic ($P$) VÀ quản lí thời gian tốt ($Q$) thì đạt trên 900 điểm ($R$).',
    contrapositive: 'Nếu KHÔNG đạt trên 900 điểm ($\\overline{R}$) thì KHÔNG ôn kỹ Logic HOẶC KHÔNG quản lí thời gian tốt ($\\overline{P} \\lor \\overline{Q}$).',
    converseTrap: 'Bẫy phổ biến: Quên đổi chữ "VÀ" thành "HOẶC" khi phủ định $P \\land Q$!',
  },
  {
    label: 'Phủ định của "HOẶC" (De Morgan)',
    original: 'Phủ định câu: "An học Toán ($P$) HOẶC An học Vật lí ($Q$)."',
    contrapositive: 'An KHÔNG học Toán VÀ An KHÔNG học Vật lí ($\\overline{P \\lor Q} \\equiv \\overline{P} \\land \\overline{Q}$).',
    converseTrap: 'Nhớ quy tắc lật dấu: phủ định "HOẶC" thành "VÀ", phủ định "VÀ" thành "HOẶC".',
  },
]

export function VactHubClient() {
  const [tab, setTab] = useState<'encyclopedia' | 'topics' | 'drills' | 'blueprint'>('encyclopedia')
  const [activeDomain, setActiveDomain] = useState<VactDomainId>('tieng_viet')
  const [activeTopicId, setActiveTopicId] = useState<string>(VACT_LOGIC_TOPICS[0].id)
  const [deMorganIdx, setDeMorganIdx] = useState<number>(0)
  const [activeClusterId, setActiveClusterId] = useState<string>('ALL')
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({})
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({})
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({})

  const activeDomainMeta = useMemo(
    () => VACT_DOMAIN_LIST.find((d) => d.id === activeDomain) || VACT_DOMAIN_LIST[0],
    [activeDomain],
  )
  const domainModules = useMemo(
    () => VACT_ENCYCLOPEDIA_MODULES.filter((m) => m.domain === activeDomain),
    [activeDomain],
  )
  const domainDrills = useMemo(
    () => VACT_DOMAIN_DRILLS.filter((q) => q.domain === activeDomain),
    [activeDomain],
  )

  const activeTopic = useMemo(
    () => VACT_LOGIC_TOPICS.find((t) => t.id === activeTopicId) || VACT_LOGIC_TOPICS[0],
    [activeTopicId],
  )

  const allQuestions = useMemo(
    () => VACT_DRILL_CLUSTERS.flatMap((c) => c.questions),
    [],
  )

  const correctCount = useMemo(
    () => allQuestions.filter((q) => pickedAnswers[q.id] === q.answer).length,
    [allQuestions, pickedAnswers],
  )

  const visibleClusters = useMemo(
    () =>
      activeClusterId === 'ALL'
        ? VACT_DRILL_CLUSTERS
        : VACT_DRILL_CLUSTERS.filter((c) => c.id === activeClusterId),
    [activeClusterId],
  )

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-24 md:pb-12">
      {/* 1. COMPACT HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="blue">ĐGNL ĐHQG-HCM (V-ACT) · Cấu trúc 2025–2027</Badge>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              120 câu · 150 phút · Thang 1.200 điểm (IRT)
            </span>
          </div>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
            Đại Bách Khoa ĐGNL ĐHQG-HCM (V-ACT · 8 Lĩnh Vực Toàn Diện)
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            32 chuyên đề kiến thức phủ đủ 8 lĩnh vực (Việt · Anh · Toán · Logic · Lý · Hóa · Sinh · Sử–Địa–KTPL), 50 câu luyện nhanh &amp; 5 Đề Full 120 Câu (600 câu độc lập).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
            Tiến độ Logic: <span className="text-blue-600 dark:text-blue-400">{correctCount}/{allQuestions.length}</span> câu đúng
          </div>
          <Link
            href="/exam?slug=vact-full-120-de-1"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white shadow-2xs hover:bg-blue-700"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Vào Thi Đề Full 01 (120 câu · 150p)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/exam?slug=hsa-dhqg-hn-2025-tong-hop"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            ĐGNL HSA Hà Nội
          </Link>
          <Link
            href="/exam?slug=tsa-bach-khoa-2025-tu-duy"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            Tư duy TSA Bách Khoa
          </Link>
        </div>
      </div>

      {/* 1B. FEATURED PACK: 5 ĐỀ THI THỬ V-ACT FULL 120 CÂU · 150 PHÚT · THANG 1.200Đ (IRT) */}
      <div className="rounded-3xl border border-blue-200/80 bg-gradient-to-br from-blue-50/70 via-white to-slate-50 p-4 sm:p-5 dark:border-blue-900/60 dark:from-blue-950/30 dark:via-slate-900 dark:to-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="amber">Mới cập nhật · 5 Đề Full 120 Câu</Badge>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                60 Ngôn ngữ (Việt–Anh) · 30 Toán THPT · 30 Tư duy Khoa học (Logic · Số liệu · Lý–Hóa–Sinh–Sử–Địa–KTPL)
              </span>
            </div>
            <h2 className="mt-1 text-base font-extrabold text-slate-950 sm:text-lg dark:text-white">
              Bộ 5 Đề Thi Thử ĐGNL ĐHQG-HCM (V-ACT) Full 120 Câu Chuẩn Cấu Trúc 2025–2027
            </h2>
          </div>
          <Link
            href="/exam?period=DGNL"
            className="text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
          >
            Xem toàn bộ phòng thi ĐGNL →
          </Link>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {VACT_FULL_120_META.map((m, idx) => (
            <SpotlightCard
              key={m.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-1.5">
                  <span className="rounded-lg bg-blue-600 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                    ĐỀ 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    <Clock className="h-3 w-3" />
                    150p · 120 câu
                  </span>
                </div>
                <div className="mt-2 text-xs font-extrabold leading-snug text-slate-900 dark:text-white">
                  {m.shortBadge}
                </div>
                <p className="mt-1 line-clamp-3 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {m.subtitle}
                </p>
              </div>

              <Link
                href={`/exam?slug=${m.slug}`}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-950 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                Thi Full 120 câu
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* 2. CLEAN ACETERNITY TABS */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AnimatedTabs
          layoutId="vact-hub-tabs"
          activeTab={tab}
          onChange={setTab}
          tabs={[
            { id: 'encyclopedia', label: 'Bách khoa 8 Lĩnh vực ĐGNL', icon: <BookOpen className="h-3.5 w-3.5" />, badge: VACT_ENCYCLOPEDIA_MODULES.length },
            { id: 'topics', label: '7 Chuyên đề Toán Logic', icon: <Brain className="h-3.5 w-3.5" /> },
            { id: 'drills', label: 'Luyện Chùm Logic & Số liệu', icon: <Target className="h-3.5 w-3.5" />, badge: allQuestions.length },
            { id: 'blueprint', label: 'Cấu trúc Đề 120 Câu (2025–2027)', icon: <Layers className="h-3.5 w-3.5" /> },
          ]}
        />
      </div>

      {/* ==================== TAB 0: ĐẠI BÁCH KHOA 8 LĨNH VỰC ĐGNL V-ACT ==================== */}
      {tab === 'encyclopedia' && (
        <div className="space-y-5">
          {/* 8 Domain Selector Cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {VACT_DOMAIN_LIST.map((dom) => {
              const active = dom.id === activeDomain
              return (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setActiveDomain(dom.id)}
                  className={cn(
                    'flex flex-col justify-between rounded-2xl border p-3 text-left transition-all',
                    active
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-white',
                  )}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={cn(
                        'rounded-md px-1.5 py-0.5 text-[10px] font-bold',
                        active ? 'bg-white/20 text-white' : dom.colorClass,
                      )}
                    >
                      {dom.examShare}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-extrabold leading-snug sm:text-[13px]">
                    {dom.label}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Domain Overview Banner */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
            <span className="font-extrabold text-slate-950 dark:text-white">
              {activeDomainMeta.label} ({activeDomainMeta.examShare}):{' '}
            </span>
            {activeDomainMeta.overview}
          </div>

          {/* Deep Knowledge Modules Grid for Active Domain */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {domainModules.map((mod) => (
              <SpotlightCard key={mod.id} className="flex flex-col justify-between space-y-3.5 p-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white dark:bg-blue-600">
                      {mod.code}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                      {mod.frequency}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-extrabold leading-snug text-slate-950 dark:text-white">
                    {mod.title}
                  </h3>
                  <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <MathText text={mod.coreTheoryMd} />
                  </div>

                  {/* Key Formulas */}
                  <div className="space-y-2">
                    {mod.formulas.map((f, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-blue-200/80 bg-blue-50/50 p-3 dark:border-blue-900/60 dark:bg-blue-950/30"
                      >
                        <div className="text-[11px] font-extrabold text-blue-700 dark:text-blue-300">
                          {f.label}
                        </div>
                        <div className="mt-1 overflow-x-auto text-xs font-semibold text-slate-900 dark:text-white">
                          <MathText text={`$${f.latex}$`} />
                        </div>
                        <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                          <MathText text={f.note} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pro Tips & Traps */}
                  <div className="grid grid-cols-1 gap-2 text-xs">
                    <div className="rounded-xl bg-emerald-50/70 p-2.5 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <div className="mb-1 flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
                        <Lightbulb className="h-3.5 w-3.5" /> Mẹo xử lí nhanh V-ACT:
                      </div>
                      <ul className="space-y-1 pl-3.5 list-disc">
                        {mod.proTips.map((t, i) => (
                          <li key={i}><MathText text={t} /></li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-rose-50/70 p-2.5 text-rose-950 dark:bg-rose-950/30 dark:text-rose-200">
                      <div className="mb-1 flex items-center gap-1 text-[11px] font-extrabold text-rose-700 dark:text-rose-400">
                        <AlertTriangle className="h-3.5 w-3.5" /> Bẫy kinh điển hay mất điểm:
                      </div>
                      <ul className="space-y-1 pl-3.5 list-disc">
                        {mod.commonTraps.map((t, i) => (
                          <li key={i}><MathText text={t} /></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Worked Example */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
                    Ví dụ thực chiến
                  </div>
                  <div className="mt-1 font-medium text-slate-900 dark:text-white">
                    <MathText text={mod.workedExample.promptMd} />
                  </div>
                  <div className="mt-1.5 border-t border-slate-200 pt-1.5 text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    <span className="font-bold text-blue-600 dark:text-blue-400">Giải nhanh: </span>
                    <MathText text={mod.workedExample.solutionMd} />
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Interactive 4-Question Quick Drill for the Selected Domain */}
          <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-slate-950 sm:text-base dark:text-white">
                  Luyện Thực Chiến Nhanh · {activeDomainMeta.label} ({domainDrills.length} câu trọng tâm)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Bấm chọn A/B/C/D để kiểm tra phản xạ ngay sau khi đọc lý thuyết Bách khoa.
                </p>
              </div>
              <Badge tone="blue">
                Đúng {domainDrills.filter((q) => pickedAnswers[q.id] === q.answer).length}/{domainDrills.length} câu
              </Badge>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {domainDrills.map((q, qIdx) => {
                const picked = pickedAnswers[q.id]
                const isDone = Boolean(picked)
                const isRight = picked === q.answer
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-extrabold text-blue-600 dark:text-blue-400">
                        Câu {qIdx + 1} · {q.moduleTitle}
                      </span>
                      {isDone && (
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 font-bold',
                            isRight ? 'text-emerald-600' : 'text-rose-600',
                          )}
                        >
                          {isRight ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                          {isRight ? 'Chính xác' : `Đáp án ${q.answer}`}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-xs font-semibold leading-relaxed text-slate-900 sm:text-[13px] dark:text-white">
                      <MathText text={q.promptMd} />
                    </div>
                    <div className="mt-2.5 grid grid-cols-1 gap-1.5">
                      {q.options.map((opt) => {
                        const chosen = picked === opt.key
                        const showCorrect = isDone && opt.key === q.answer
                        const showWrong = isDone && chosen && opt.key !== q.answer
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => {
                              setPickedAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                              setOpenSolutions((prev) => ({ ...prev, [q.id]: true }))
                            }}
                            className={cn(
                              'flex items-start gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all',
                              showCorrect
                                ? 'border-emerald-500 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                                : showWrong
                                  ? 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200',
                            )}
                          >
                            <span className="font-mono font-extrabold">{opt.key}.</span>
                            <span><MathText text={opt.text} /></span>
                          </button>
                        )
                      })}
                    </div>
                    {openSolutions[q.id] && (
                      <div className="mt-2.5 rounded-xl border border-blue-200/80 bg-blue-50/60 p-2.5 text-xs text-slate-800 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-slate-200">
                        <span className="font-bold text-blue-700 dark:text-blue-300">Giải thích: </span>
                        <MathText text={q.solutionMd} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 1: 7 CHUYÊN ĐỀ TOÁN LOGIC & SỐ LIỆU ==================== */}
      {tab === 'topics' && (
        <div className="space-y-5">
          {/* Highlighted 7 Chuyên Đề Grid */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {VACT_LOGIC_TOPICS.map((tp) => {
              const active = tp.id === activeTopic.id
              return (
                <button
                  key={tp.id}
                  type="button"
                  onClick={() => setActiveTopicId(tp.id)}
                  className={cn(
                    'flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all',
                    active
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-white',
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'font-mono text-[11px] font-bold',
                          active ? 'text-blue-100' : 'text-blue-600 dark:text-blue-400',
                        )}
                      >
                        Chuyên đề 0{tp.order}
                      </span>
                      <span
                        className={cn(
                          'rounded-md px-1.5 py-0.5 text-[10px] font-semibold',
                          active
                            ? 'bg-white/15 text-white'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                        )}
                      >
                        {tp.frequencyTag}
                      </span>
                    </div>
                    <div className="mt-1.5 text-xs font-extrabold leading-snug sm:text-[13px]">
                      {tp.shortTitle}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Topic Deep Study Card */}
          <BorderBeamCard>
            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                    Chuyên đề 0{activeTopic.order} · {activeTopic.frequencyTag}
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-slate-950 sm:text-xl dark:text-white">
                    {activeTopic.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const matchingCluster = VACT_DRILL_CLUSTERS.find((c) =>
                      c.questions.some((q) => q.topicId === activeTopic.id),
                    )
                    setActiveClusterId(matchingCluster ? matchingCluster.id : 'ALL')
                    setTab('drills')
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  Luyện bài chuyên đề này
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid gap-4 lg:grid-cols-12">
                {/* Left Column: Pain point + Method + Formulas */}
                <div className="space-y-3.5 lg:col-span-7">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-950/70">
                    <div className="font-bold text-rose-700 dark:text-rose-400">
                      Điểm đau thí sinh hay mất điểm
                    </div>
                    <div className="mt-1 text-slate-700 dark:text-slate-300">
                      <MathText text={activeTopic.painPoint} />
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-200/80 bg-blue-50/40 p-3.5 text-xs leading-relaxed dark:border-blue-900/60 dark:bg-blue-950/25">
                    <div className="font-bold text-blue-700 dark:text-blue-300">
                      Phương pháp giải cốt lõi (Thầy Hịp)
                    </div>
                    <div className="mt-1 text-slate-800 dark:text-slate-200">
                      <MathText text={activeTopic.coreMethod} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      Công thức &amp; Ký hiệu bắt buộc nhớ
                    </div>
                    <ul className="space-y-1.5">
                      {activeTopic.formulas.map((f, i) => (
                        <li
                          key={i}
                          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
                        >
                          <MathText text={f} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column: 3-Step Execution + Example + Trap */}
                <div className="space-y-3.5 lg:col-span-5">
                  <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      Quy trình giải 3 bước trong phòng thi
                    </div>
                    <ol className="mt-2.5 space-y-2 border-l-2 border-slate-200 pl-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                      {activeTopic.steps.map((st, idx) => (
                        <li key={idx} className="relative">
                          <span className="absolute -left-[23px] top-0.5 grid h-4 w-4 place-items-center rounded-full bg-blue-600 text-[9.5px] font-bold text-white">
                            {idx + 1}
                          </span>
                          <MathText text={st} />
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-950/70">
                    <div className="font-bold text-slate-900 dark:text-white">
                      Ví dụ thực chiến nhanh
                    </div>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">
                      <MathText text={activeTopic.quickExample.prompt} />
                    </p>
                    <p className="mt-1.5 rounded-lg bg-white px-2.5 py-2 font-semibold text-blue-800 dark:bg-slate-900 dark:text-blue-300">
                      <MathText text={activeTopic.quickExample.solution} />
                    </p>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>
                      <MathText text={activeTopic.trapWarning} />
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Tool inside Topic 1: De Morgan & Contrapositive Tester */}
              {activeTopic.id === 'logic-menh-de' && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      Bộ chuyển đổi nhanh Mệnh đề Phản đảo &amp; De Morgan
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {DE_MORGAN_EXAMPLES.map((ex, i) => (
                        <button
                          key={ex.label}
                          type="button"
                          onClick={() => setDeMorganIdx(i)}
                          className={cn(
                            'rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all',
                            deMorganIdx === i
                              ? 'bg-slate-900 text-white dark:bg-blue-600'
                              : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                          )}
                        >
                          Mẫu {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 grid gap-2.5 text-xs sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                      <div className="text-[11px] font-bold text-slate-400 uppercase">Mệnh đề gốc</div>
                      <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                        <MathText text={DE_MORGAN_EXAMPLES[deMorganIdx].original} />
                      </div>
                    </div>
                    <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3 dark:border-blue-900 dark:bg-blue-950/35">
                      <div className="text-[11px] font-bold text-blue-600 uppercase dark:text-blue-400">
                        Biến đổi tương đương chuẩn
                      </div>
                      <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                        <MathText text={DE_MORGAN_EXAMPLES[deMorganIdx].contrapositive} />
                      </div>
                    </div>
                    <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3 dark:border-rose-900 dark:bg-rose-950/35">
                      <div className="text-[11px] font-bold text-rose-600 uppercase dark:text-rose-400">
                        Bẫy cần tránh
                      </div>
                      <div className="mt-1 text-slate-800 dark:text-slate-200">
                        <MathText text={DE_MORGAN_EXAMPLES[deMorganIdx].converseTrap} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Visual SVG Venn Diagram inside Topic 6 */}
              {activeTopic.id === 'logic-venn' && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="mb-2 text-xs font-extrabold text-slate-900 dark:text-white">
                    Sơ đồ điền Biểu đồ Venn 3 tập hợp từ lõi ra ngoài (Ví dụ CLB 55 thành viên)
                  </div>
                  <svg viewBox="0 0 420 210" className="mx-auto h-auto w-full max-w-[420px]">
                    <circle cx={170} cy={86} r={62} className="fill-blue-500/12 stroke-blue-600 dark:stroke-blue-400" strokeWidth={1.6} />
                    <circle cx={250} cy={86} r={62} className="fill-emerald-500/12 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={1.6} />
                    <circle cx={210} cy={142} r={62} className="fill-amber-500/12 stroke-amber-600 dark:stroke-amber-400" strokeWidth={1.6} />
                    <text x={115} y={40} className="fill-blue-700 text-[11px] font-bold dark:fill-blue-300">Anh (30)</text>
                    <text x={270} y={40} className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-300">Trung (25)</text>
                    <text x={182} y={204} className="fill-amber-700 text-[11px] font-bold dark:fill-amber-300">Nhật (20)</text>
                    {/* Core */}
                    <text x={210} y={108} textAnchor="middle" className="fill-rose-600 text-[13px] font-extrabold dark:fill-rose-400">3</text>
                    {/* Pairwise only */}
                    <text x={210} y={72} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-100">7</text>
                    <text x={176} y={128} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-100">5</text>
                    <text x={244} y={128} textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-100">2</text>
                    {/* Single only */}
                    <text x={144} y={84} textAnchor="middle" className="fill-blue-800 text-[13px] font-extrabold dark:fill-blue-300">15</text>
                    <text x={276} y={84} textAnchor="middle" className="fill-emerald-800 text-[13px] font-extrabold dark:fill-emerald-300">13</text>
                    <text x={210} y={172} textAnchor="middle" className="fill-amber-800 text-[13px] font-extrabold dark:fill-amber-300">10</text>
                  </svg>
                </div>
              )}
            </div>
          </BorderBeamCard>
        </div>
      )}

      {/* ==================== TAB 2: LUYỆN CHÙM LOGIC & SỐ LIỆU (18 CÂU) ==================== */}
      {tab === 'drills' && (
        <div className="space-y-5">
          {/* Cluster Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setActiveClusterId('ALL')}
              className={cn(
                'rounded-xl px-3 py-1.5 text-xs font-bold transition-all',
                activeClusterId === 'ALL'
                  ? 'bg-slate-950 text-white dark:bg-blue-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200',
              )}
            >
              Tất cả ({allQuestions.length} câu)
            </button>
            {VACT_DRILL_CLUSTERS.map((cl, idx) => (
              <button
                key={cl.id}
                type="button"
                onClick={() => setActiveClusterId(cl.id)}
                className={cn(
                  'rounded-xl px-3 py-1.5 text-xs font-bold transition-all',
                  activeClusterId === cl.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200',
                )}
              >
                {idx < 4 ? `Chùm ${idx + 1}` : 'Bộ độc lập'} ({cl.questions.length} câu)
              </button>
            ))}
          </div>

          {/* Cluster Blocks */}
          {visibleClusters.map((cluster) => (
            <section
              key={cluster.id}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <h2 className="text-base font-extrabold text-slate-950 sm:text-lg dark:text-white">
                  {cluster.title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  <MathText text={cluster.subtitle} />
                </p>
                <div className="mt-3 whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50/90 p-3.5 text-xs leading-relaxed text-slate-800 sm:text-[13.5px] dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                  <MathText text={cluster.contextMd} />
                </div>

                {/* Data Table for Cluster 4 */}
                {cluster.dataTable && (
                  <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-100/80 text-slate-700 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-200">
                          {cluster.dataTable.headers.map((h, i) => (
                            <th key={h} className={cn('px-3.5 py-2 font-bold', i > 0 && 'text-right')}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {cluster.dataTable.rows.map((row) => (
                          <tr key={row[0]} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                            {row.map((cell, i) => (
                              <td
                                key={i}
                                className={cn(
                                  'px-3.5 py-2',
                                  i === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-right font-mono font-semibold text-slate-700 dark:text-slate-200',
                                  i === row.length - 1 && 'text-blue-700 dark:text-blue-400',
                                )}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Questions in Cluster */}
              <div className="space-y-4">
                {cluster.questions.map((q) => {
                  const picked = pickedAnswers[q.id]
                  const isCorrect = picked === q.answer
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-slate-200/90 bg-slate-50/40 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-extrabold text-slate-900 dark:text-white">
                            {q.code}
                          </span>
                          <span className="text-slate-300 dark:text-slate-700">•</span>
                          <span className="font-semibold text-slate-600 dark:text-slate-300">
                            {q.topicLabel}
                          </span>
                        </div>
                        {picked && (
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 font-bold',
                              isCorrect
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400',
                            )}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" /> Chính xác
                              </>
                            ) : (
                              <>
                                <XCircle className="h-3.5 w-3.5" /> Đáp án đúng: {q.answer}
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 whitespace-pre-line text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                        <MathText text={q.prompt} />
                      </div>

                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt) => {
                          const isPicked = picked === opt.key
                          const showRight = Boolean(picked) && opt.key === q.answer
                          const showWrong = isPicked && opt.key !== q.answer
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() =>
                                setPickedAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                              }
                              className={cn(
                                'flex items-start gap-2.5 rounded-xl border p-2.5 text-left text-xs font-medium transition-all',
                                showRight
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200'
                                  : showWrong
                                    ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200'
                                    : 'border-slate-200 bg-white hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900',
                              )}
                            >
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-slate-200 bg-slate-50 text-[11px] font-extrabold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                {opt.key}
                              </span>
                              <span className="pt-0.5 leading-snug">
                                <MathText text={opt.text} />
                              </span>
                            </button>
                          )
                        })}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        >
                          <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                          {openHints[q.id] ? 'Ẩn gợi ý' : 'Gợi ý'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className={cn(
                            'inline-flex items-center gap-1 rounded-lg px-3 py-1 text-[11px] font-bold transition-colors',
                            openSolutions[q.id]
                              ? 'bg-blue-600 text-white'
                              : 'border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300',
                          )}
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {openSolutions[q.id] ? 'Ẩn lời giải' : 'Xem lời giải chi tiết'}
                        </button>
                      </div>

                      {openHints[q.id] && (
                        <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs text-slate-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-slate-200">
                          <b>Gợi ý: </b>
                          <MathText text={q.hint} />
                        </div>
                      )}

                      {openSolutions[q.id] && (
                        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                          <ol className="space-y-2.5 border-l-2 border-slate-200 pl-4 text-xs leading-relaxed text-slate-800 sm:text-[13px] dark:border-slate-800 dark:text-slate-200">
                            {q.steps.map((st, idx) => (
                              <li key={idx} className="relative whitespace-pre-line">
                                <span className="absolute -left-[23px] top-0.5 grid h-4 w-4 place-items-center rounded-full bg-blue-600 text-[9.5px] font-bold text-white">
                                  {idx + 1}
                                </span>
                                <MathText text={st} />
                              </li>
                            ))}
                          </ol>
                          <div className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
                            <b className="text-slate-950 dark:text-white">Mẹo giải nhanh: </b>
                            <MathText text={q.quickTrick} />
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* ==================== TAB 3: CẤU TRÚC ĐỀ 120 CÂU V-ACT 2025–2027 ==================== */}
      {tab === 'blueprint' && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {VACT_2027_BLUEPRINT.map((sec) => (
              <SpotlightCard key={sec.part} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="blue">{sec.part}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Clock className="h-3.5 w-3.5" /> ~{sec.recommendedMinutes} phút
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-slate-950 dark:text-white">
                    {sec.title}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                      {sec.questionCount} câu
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      / {sec.maxPoints} điểm tối đa
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {sec.breakdown.map((b, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                  <b className="text-slate-900 dark:text-white">Chiến thuật: </b>
                  {sec.strategy}
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="text-sm font-extrabold text-slate-950 dark:text-white">
                Kết hợp luyện trọn bộ Toán 12, Khoa học Tự nhiên &amp; Đề bấm giờ V-ACT
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Làm quen áp lực thời gian với Mini-Test V-ACT chấm điểm IRT thang 1.200 và kho VDC Lớp 12.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/exam?slug=vact-hcm-2025-dot1"
                className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
              >
                Đề V-ACT Đợt 1 (30 câu) →
              </Link>
              <Link
                href="/exam?slug=vact-hcm-2025-dot2"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                Đề V-ACT Đợt 2 (20 câu) →
              </Link>
              <Link
                href="/exam?slug=hsa-dhqg-hn-2025-tong-hop"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                Đề HSA ĐHQG Hà Nội →
              </Link>
              <Link
                href="/exam?slug=tsa-bach-khoa-2025-tu-duy"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                Đề TSA Bách Khoa →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
