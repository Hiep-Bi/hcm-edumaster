'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Lightbulb,
  ListChecks,
  Printer,
  Search,
  Shuffle,
  SlidersHorizontal,
  Star,
  Target,
} from 'lucide-react'
import {
  DIFFICULTY_META,
  MASTER_SUBJECT_META,
  type MasterGrade,
  type MasterProblem,
  type MasterSubject,
} from '@/types/master-bank'
import {
  MASTER_COUNT_BY_GRADE,
  getSubjectsForGrade,
  getTopicsForMasterGrade,
  loadMasterBankByGrade,
} from '@/data/master-bank'
import { MathText } from '@/components/math-text'
import { MathDiagram } from '@/components/math-diagram'
import { ThayHipSolutionBox } from '@/components/thay-hip-solution-box'
import { resolveSolutionDiagramForProblem } from '@/lib/solution-visual'
import { buildThayHipCoachForProblem } from '@/lib/thay-hip-coach'
import { exportPracticeSetToPrintablePdf } from '@/lib/pdf-print-exporter'
import { useStudent } from '@/components/student-provider'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 10

type GoalTier = 'ALL' | 'BASIC' | 'GOOD' | 'VDC'

function cleanTopicLabel(raw: string): string {
  return raw.replace(/\s*\(\d+\)\s*$/, '').trim()
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/(cm³|cm²|m²|m³|dm³|dm²|km\/h|m\/s|triệuđồng|triệu|nghìnđồng|nghìn|họcsinh|ngày|năm|giây|gam|mol|km|cm|dm|m|%|°)$/i, '')
}

function checkMasterAnswer(problem: MasterProblem, userInput: string): boolean {
  const cleaned = userInput.trim()
  if (!cleaned) return false

  if (problem.format === 'MCQ') {
    return cleaned.toUpperCase() === problem.answer.toUpperCase()
  }

  const normInput = normalizeAnswer(cleaned)
  const candidates = [problem.answer, ...(problem.acceptedAnswers ?? [])]
  for (const cand of candidates) {
    if (normalizeAnswer(cand) === normInput) return true
    const numInput = Number(normInput)
    const numCand = Number(normalizeAnswer(cand))
    if (!Number.isNaN(numInput) && !Number.isNaN(numCand) && Math.abs(numInput - numCand) <= 0.025) {
      return true
    }
  }
  return false
}

export function PracticeArenaClient() {
  const searchParams = useSearchParams()
  const { activeStudent, activeProgress, markPracticeSolved, markPracticeWrong } = useStudent()

  const urlGradeParam = searchParams.get('grade')
  const urlSubjectParam = searchParams.get('subject') as MasterSubject | null
  const urlTierParam = searchParams.get('tier') as GoalTier | null
  const urlStatusParam = searchParams.get('status') as 'ALL' | 'UNSOLVED' | 'SOLVED' | 'WRONG' | null

  const initialGrade: MasterGrade = (() => {
    const n = Number(urlGradeParam)
    if (n >= 1 && n <= 12) return n as MasterGrade
    return (activeStudent?.grade as MasterGrade) || 9
  })()

  const [grade, setGrade] = useState<MasterGrade>(initialGrade)
  const [problems, setProblems] = useState<MasterProblem[]>([])
  const [loading, setLoading] = useState(true)

  const [subject, setSubject] = useState<MasterSubject | 'ALL'>(urlSubjectParam || 'ALL')
  const [topicId, setTopicId] = useState<string>('ALL')
  const [goalTier, setGoalTier] = useState<GoalTier>(
    urlTierParam && ['ALL', 'BASIC', 'GOOD', 'VDC'].includes(urlTierParam) ? urlTierParam : 'ALL',
  )
  const [onlyRealExam, setOnlyRealExam] = useState(false)
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNSOLVED' | 'SOLVED' | 'WRONG'>(
    urlStatusParam && ['ALL', 'UNSOLVED', 'SOLVED', 'WRONG'].includes(urlStatusParam)
      ? urlStatusParam
      : 'ALL',
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [showMoreFilters, setShowMoreFilters] = useState(false)
  const [showExamsDrawer, setShowExamsDrawer] = useState(false)
  const [showAllTopicCards, setShowAllTopicCards] = useState(false)
  const [viewMode, setViewMode] = useState<'LIST' | 'DRILL'>('LIST')
  const [page, setPage] = useState(1)
  const [drillIdx, setDrillIdx] = useState(0)

  // Track initial URL subject so the first bank load keeps it instead of resetting to ALL
  const pendingUrlSubjectRef = useRef<MasterSubject | null>(urlSubjectParam)

  // Local per-problem interaction state
  const [inputs, setInputs] = useState<Record<string, string>>({})
  const [checkedStatus, setCheckedStatus] = useState<Record<string, 'correct' | 'wrong'>>({})
  const [openHint, setOpenHint] = useState<Record<string, boolean>>({})
  const [openSolution, setOpenSolution] = useState<Record<string, boolean>>({})
  const [guidedSolution, setGuidedSolution] = useState<Record<string, boolean>>({})

  // Sync URL query changes cleanly (e.g. clicking Subject card on Home -> /practice?grade=9&subject=toan)
  useEffect(() => {
    const n = Number(urlGradeParam)
    if (n >= 1 && n <= 12) {
      setGrade(n as MasterGrade)
    } else if (!urlGradeParam && activeStudent?.grade) {
      setGrade(activeStudent.grade as MasterGrade)
    }
    if (urlSubjectParam) {
      pendingUrlSubjectRef.current = urlSubjectParam
      setSubject(urlSubjectParam)
    }
    if (urlTierParam && ['ALL', 'BASIC', 'GOOD', 'VDC'].includes(urlTierParam)) {
      setGoalTier(urlTierParam)
    }
    if (urlStatusParam && ['ALL', 'UNSOLVED', 'SOLVED', 'WRONG'].includes(urlStatusParam)) {
      setStatusFilter(urlStatusParam)
    }
  }, [urlGradeParam, urlSubjectParam, urlTierParam, urlStatusParam, activeStudent])

  useEffect(() => {
    let active = true
    setLoading(true)
    loadMasterBankByGrade(grade).then((data) => {
      if (!active) return
      setProblems(data)
      setLoading(false)
      const validSubjects = getSubjectsForGrade(grade)
      const keepSubj = pendingUrlSubjectRef.current
      if (keepSubj && validSubjects.includes(keepSubj)) {
        setSubject(keepSubj)
        pendingUrlSubjectRef.current = null
      } else {
        setSubject((prev) => (prev !== 'ALL' && validSubjects.includes(prev) ? prev : 'ALL'))
      }
      setTopicId('ALL')
      setPage(1)
      setDrillIdx(0)
    })
    return () => {
      active = false
    }
  }, [grade])

  const availableSubjects = useMemo(() => getSubjectsForGrade(grade), [grade])
  const topics = useMemo(() => getTopicsForMasterGrade(grade, subject), [grade, subject])
  const subjectCounts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const p of problems) {
      const s = p.subject ?? 'toan'
      map[s] = (map[s] ?? 0) + 1
    }
    return map
  }, [problems])

  const solvedSet = useMemo(
    () => new Set(activeProgress.solvedPracticeIds),
    [activeProgress.solvedPracticeIds],
  )

  const wrongSet = useMemo(
    () => new Set(activeProgress.wrongPracticeIds ?? []),
    [activeProgress.wrongPracticeIds],
  )

  const solvedInGradeCount = useMemo(
    () => problems.filter((p) => solvedSet.has(p.id)).length,
    [problems, solvedSet],
  )

  const wrongInGradeCount = useMemo(
    () => problems.filter((p) => wrongSet.has(p.id)).length,
    [problems, wrongSet],
  )

  const vdcCount = useMemo(
    () =>
      problems.filter(
        (p) =>
          p.difficulty === 'VAN_DUNG_CAO' &&
          (subject === 'ALL' || (p.subject ?? 'toan') === subject),
      ).length,
    [problems, subject],
  )

  const realExamCount = useMemo(
    () => problems.filter((p) => p.isRealExam).length,
    [problems],
  )

  const topicCounts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const p of problems) {
      map[p.topicId] = (map[p.topicId] ?? 0) + 1
    }
    return map
  }, [problems])

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return problems.filter((p) => {
      if (subject !== 'ALL' && (p.subject ?? 'toan') !== subject) return false
      if (topicId !== 'ALL' && p.topicId !== topicId) return false
      if (goalTier === 'BASIC' && p.difficulty !== 'NHAN_BIET' && p.difficulty !== 'THONG_HIEU') return false
      if (goalTier === 'GOOD' && p.difficulty !== 'VAN_DUNG') return false
      if (goalTier === 'VDC' && p.difficulty !== 'VAN_DUNG_CAO') return false
      if (onlyRealExam && !p.isRealExam) return false
      if (statusFilter === 'SOLVED' && !solvedSet.has(p.id)) return false
      if (statusFilter === 'UNSOLVED' && solvedSet.has(p.id)) return false
      if (statusFilter === 'WRONG' && !wrongSet.has(p.id)) return false
      if (q) {
        const hay = `${p.code} ${p.title} ${p.prompt} ${p.sourceTag} ${p.topicTitle} ${p.quickTrick}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [problems, subject, topicId, goalTier, onlyRealExam, statusFilter, searchQuery, solvedSet, wrongSet])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const visibleProblems = useMemo(() => {
    if (viewMode === 'DRILL') {
      const idx = Math.min(drillIdx, Math.max(0, filtered.length - 1))
      return filtered.length > 0 ? [filtered[idx]] : []
    }
    const start = (safePage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safePage, viewMode, drillIdx])

  const handleCheck = (problem: MasterProblem, forcedInput?: string) => {
    const val = forcedInput ?? inputs[problem.id] ?? ''
    if (!val.trim()) return
    const ok = checkMasterAnswer(problem, val)
    setCheckedStatus((prev) => ({ ...prev, [problem.id]: ok ? 'correct' : 'wrong' }))
    if (ok) {
      markPracticeSolved(problem.id)
    } else {
      markPracticeWrong(problem.id)
    }
  }

  const pickRandomUnsolved = () => {
    const unsolvedIndices: number[] = []
    filtered.forEach((p, idx) => {
      if (!solvedSet.has(p.id)) unsolvedIndices.push(idx)
    })
    const pool = unsolvedIndices.length > 0 ? unsolvedIndices : filtered.map((_, i) => i)
    if (pool.length === 0) return
    const nextIdx = pool[Math.floor(Math.random() * pool.length)]
    setViewMode('DRILL')
    setDrillIdx(nextIdx)
  }

  const hasActiveFilters =
    subject !== 'ALL' ||
    topicId !== 'ALL' ||
    goalTier !== 'ALL' ||
    onlyRealExam ||
    statusFilter !== 'ALL' ||
    searchQuery.trim() !== ''

  const clinicSlug =
    subject === 'vat_li'
      ? 'vat_li'
      : subject === 'hoa_hoc'
        ? 'hoa_hoc'
        : subject === 'sinh_hoc'
          ? 'sinh_hoc'
          : subject === 'ngu_van' || subject === 'tieng_viet'
            ? 'van'
            : subject === 'tieng_anh'
              ? 'anh'
              : 'toan'

  const officialExamsForGrade =
    grade === 12
      ? [
          { slug: 'toan12-ck1-so-hcm-mo-rong-de-01', label: '🔥 Toán 12 · Cuối HK1 Sở TP.HCM Mở Rộng (Đề 1)' },
          { slug: 'toan12-ck1-lien-truong-hcm-bd-brvt-de-02', label: '🔥 Toán 12 · Liên trường HCM–BD–BR-VT (Đề 2)' },
          { slug: 'toan12-ck2-so-hcm-mo-rong-2026', label: 'Toán 12 · Cuối HK2 Sở TP.HCM Mở Rộng' },
          { slug: 'lich-su-12-tn-thpt-2027-chuan-qd764', label: '🏛️ Lịch sử 12 · TN THPT 2027 (QĐ 764)' },
          { slug: 'dia-li-12-tn-thpt-2027-khong-atlat-qd764', label: '🌏 Địa lí 12 · TN THPT 2027 (Không Atlat)' },
          { slug: 'vat-li-12-ck1-so-hcm-mo-rong-2026', label: 'Vật lí 12 · Cuối HK1 Sở TP.HCM Mới' },
          { slug: 'hoa-hoc-12-ck1-so-hcm-mo-rong-2026', label: 'Hóa học 12 · Cuối HK1 Sở TP.HCM Mới' },
          { slug: 'sinh-hoc-12-ck1-so-hcm-mo-rong-2026', label: 'Sinh học 12 · Cuối HK1 Sở TP.HCM Mới' },
          { slug: 'tieng-anh-12-ck1-so-hcm-mo-rong-2026', label: 'Tiếng Anh 12 · Cuối HK1 Form 2025–2027' },
          { slug: 'vact-full-120-de-1', label: 'ĐGNL V-ACT Full 120 câu (Đề 1)' },
        ]
      : grade === 11
        ? [
            { slug: 'vat-li-11-tong-hop-cv7991', label: 'Vật lí 11 · Dao động & Điện trường' },
            { slug: 'hoa-hoc-11-tong-hop-cv7991', label: 'Hóa học 11 · Cân bằng & Hydrocarbon' },
          ]
        : grade === 10
          ? [
              { slug: 'vat-li-10-tong-hop-cv7991', label: 'Vật lí 10 · Newton & Cơ năng' },
              { slug: 'hoa-hoc-10-tong-hop-cv7991', label: 'Hóa học 10 · Nguyên tử & Oxi hóa–Khử' },
            ]
          : grade === 9
            ? [
                { slug: 'toan-ts10-hcm-2026-chinh-thuc', label: 'Đề thật Toán TS10 TP.HCM 2026' },
                { slug: 'toan-chuyen-ts10-hcm-2025', label: 'Đề thật Chuyên Toán TP.HCM 2025' },
                { slug: 'ngu-van-ts10-hcm-2025', label: 'Ngữ văn TS10 TP.HCM 2025' },
                { slug: 'tieng-anh-ts10-hcm-2024', label: 'Đề thật Tiếng Anh TS10 2024' },
                { slug: 'khtn9-chuyen-cv7991-hcm', label: 'KHTN 9 (Lý·Hóa·Sinh) CV 7991' },
                { slug: 'tieng-anh-ts10-hcm-2027', label: 'Tiếng Anh TS10 CV 14084 (40 câu)' },
              ]
            : grade === 8
              ? [
                  { slug: 'khtn8-ck2-cv7991', label: 'KHTN 8 (Lý·Hóa·Sinh) · Cuối HK2' },
                  { slug: 'tieng-anh-8-ck2-hcm', label: 'Tiếng Anh 8 · Cuối HK2 TP.HCM' },
                  { slug: 'ngu-van-8-ck2-hcm', label: 'Ngữ văn 8 · Cuối HK2' },
                ]
              : grade === 5
                ? [
                    { slug: 'tdn-lop6-hcm-2025', label: 'Khảo sát Lớp 6 Trần Đại Nghĩa 2025' },
                    { slug: 'toan-lop5-vao6-hcm', label: 'Toán Lớp 5 Ôn vào 6 TP.HCM' },
                    { slug: 'tieng-viet-lop5-vao6-hcm', label: 'Tiếng Việt Lớp 5 Ôn vào 6' },
                    { slug: 'tieng-anh-lop5-vao6-hcm', label: 'Tiếng Anh Lớp 5 Ôn vào 6' },
                  ]
                : []

  return (
    <div className="mx-auto max-w-5xl space-y-4 pb-24 md:pb-12">
      {/* 1. COMPACT, CALM TOP HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-2xs sm:px-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl dark:text-white">
              Luyện Tập · Lớp {grade}
            </h1>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {solvedInGradeCount}/{problems.length || MASTER_COUNT_BY_GRADE[grade]} bài đã xong
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Chọn môn → chọn mức mục tiêu (Cơ bản / Khá / <b>Săn 9–10đ Siêu khó</b>) để làm bài ngay.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Compact Grade Selector */}
          <select
            aria-label="Chọn khối lớp"
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value) as MasterGrade)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-extrabold text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            <optgroup label="Tiểu học (1–5)">
              {[1, 2, 3, 4, 5].map((g) => (
                <option key={g} value={g}>
                  Lớp {g} ({MASTER_COUNT_BY_GRADE[g as MasterGrade]} bài)
                </option>
              ))}
            </optgroup>
            <optgroup label="THCS (6–9)">
              {[6, 7, 8, 9].map((g) => (
                <option key={g} value={g}>
                  Lớp {g} ({MASTER_COUNT_BY_GRADE[g as MasterGrade]} bài)
                </option>
              ))}
            </optgroup>
            <optgroup label="THPT (10–12)">
              {[10, 11, 12].map((g) => (
                <option key={g} value={g}>
                  Lớp {g} ({MASTER_COUNT_BY_GRADE[g as MasterGrade]} bài)
                </option>
              ))}
            </optgroup>
          </select>

          {officialExamsForGrade.length > 0 && (
            <button
              type="button"
              onClick={() => setShowExamsDrawer((v) => !v)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors',
                showExamsDrawer
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
              )}
            >
              <ClipboardCheck className="h-3.5 w-3.5 text-blue-600" />
              Đề thi thử ({officialExamsForGrade.length})
            </button>
          )}

          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={() => {
              const subjName =
                subject === 'ALL'
                  ? 'Tổng hợp các môn'
                  : MASTER_SUBJECT_META[subject]?.label ?? 'Luyện tập'
              exportPracticeSetToPrintablePdf(
                filtered,
                `Phiếu Bài Tập ${subjName} · Lớp ${grade}`,
                grade,
                'STUDENT',
              )
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-40 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
          >
            <Printer className="h-3.5 w-3.5" />
            Xuất Phiếu PDF A4 (20 bài)
          </button>

          <Link
            href={`/learn?grade=${grade}&clinic=${clinicSlug}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <BookOpen className="h-3.5 w-3.5 text-blue-600" />
            Phương pháp Thầy Hịp
          </Link>
        </div>
      </div>

      {/* Collapsible Official Exams Drawer (Hidden by default -> Zero Clutter!) */}
      {showExamsDrawer && officialExamsForGrade.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-blue-200/80 bg-blue-50/50 p-3 dark:border-blue-900/70 dark:bg-blue-950/30">
          {officialExamsForGrade.map((ex) => (
            <Link
              key={ex.slug}
              href={`/exam?slug=${ex.slug}`}
              className="rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {ex.label} →
            </Link>
          ))}
          <Link
            href={`/exam?grade=${grade}`}
            className="ml-auto text-xs font-bold text-blue-700 hover:underline dark:text-blue-300"
          >
            Xem tất cả đề Lớp {grade} →
          </Link>
        </div>
      )}

      {/* 2. CLEAN 2-ROW FOCUSED CONTROL BAR */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs sm:p-4 dark:border-slate-800 dark:bg-slate-900">
        {/* Row 1: Subject Tabs + View Mode */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSubject('ALL')
                setTopicId('ALL')
                setPage(1)
                setDrillIdx(0)
              }}
              className={cn(
                'rounded-xl px-3 py-1.5 text-xs font-bold transition-all',
                subject === 'ALL'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200',
              )}
            >
              Tất cả ({problems.length})
            </button>
            {availableSubjects.map((sub) => {
              const meta = MASTER_SUBJECT_META[sub]
              const active = subject === sub
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setSubject(sub)
                    setTopicId('ALL')
                    setPage(1)
                    setDrillIdx(0)
                  }}
                  className={cn(
                    'rounded-xl px-3 py-1.5 text-xs font-bold transition-all',
                    active
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200',
                  )}
                >
                  {meta.shortLabel}{' '}
                  <span className="opacity-70">({subjectCounts[sub] ?? 0})</span>
                </button>
              )
            })}
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('LIST')}
              className={cn(
                'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold',
                viewMode === 'LIST'
                  ? 'bg-white text-slate-950 shadow-2xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-500',
              )}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Danh sách
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('DRILL')
                setDrillIdx(0)
              }}
              className={cn(
                'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold',
                viewMode === 'DRILL'
                  ? 'bg-white text-slate-950 shadow-2xs dark:bg-slate-900 dark:text-white'
                  : 'text-slate-500',
              )}
            >
              <Target className="h-3.5 w-3.5" />
              Tập trung 1 bài
            </button>
          </div>
        </div>

        {/* Row 2: 4-Tier Goal Difficulty + Topic Select + Search + More Filters */}
        <div className="grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-3 lg:grid-cols-12 dark:border-slate-800">
          {/* Goal Difficulty Segmented Pills */}
          <div className="flex flex-wrap items-center gap-1.5 lg:col-span-5">
            {(
              [
                { id: 'ALL', label: 'Mọi mức' },
                { id: 'BASIC', label: 'Cơ bản 6–7đ' },
                { id: 'GOOD', label: 'Khá 8đ' },
                { id: 'VDC', label: `Vận dụng cao 9–10đ (${vdcCount})` },
              ] as const
            ).map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  setGoalTier(tier.id)
                  setPage(1)
                  setDrillIdx(0)
                }}
                className={cn(
                  'rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-all',
                  goalTier === tier.id
                    ? tier.id === 'VDC'
                      ? 'border-rose-600 bg-rose-600 text-white shadow-2xs'
                      : 'border-slate-900 bg-slate-900 text-white dark:border-blue-600 dark:bg-blue-600'
                    : tier.id === 'VDC'
                      ? 'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-400 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300',
                )}
              >
                {tier.label}
              </button>
            ))}

            {(wrongInGradeCount > 0 || statusFilter === 'WRONG') && (
              <button
                type="button"
                onClick={() => {
                  setStatusFilter((prev) => (prev === 'WRONG' ? 'ALL' : 'WRONG'))
                  setPage(1)
                  setDrillIdx(0)
                }}
                className={cn(
                  'rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-all',
                  statusFilter === 'WRONG'
                    ? 'border-amber-600 bg-amber-600 text-white shadow-2xs'
                    : 'border-amber-300 bg-amber-50 text-amber-800 hover:border-amber-500 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
                )}
              >
                Sổ câu sai ({wrongInGradeCount})
              </button>
            )}
          </div>

          {/* Topic Dropdown */}
          <div className="lg:col-span-4">
            <select
              aria-label="Chọn chuyên đề"
              value={topicId}
              onChange={(e) => {
                setTopicId(e.target.value)
                setPage(1)
                setDrillIdx(0)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="ALL">
                Tất cả chuyên đề ({subject === 'ALL' ? problems.length : subjectCounts[subject] ?? 0} bài)
              </option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {cleanTopicLabel(t.shortLabel)} ({topicCounts[t.id] ?? 0})
                </option>
              ))}
            </select>
          </div>

          {/* Search + More Toggle */}
          <div className="flex items-center gap-1.5 lg:col-span-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPage(1)
                  setDrillIdx(0)
                }}
                placeholder="Tìm bài..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pr-2.5 pl-8 text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowMoreFilters((v) => !v)}
              aria-label="Mở lọc thêm"
              className={cn(
                'inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors',
                showMoreFilters || onlyRealExam || statusFilter !== 'ALL'
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300',
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Optional Extra Filters Row (Only shown when user clicks Sliders button) */}
        {showMoreFilters && (
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setOnlyRealExam((v) => !v)
                setPage(1)
                setDrillIdx(0)
              }}
              className={cn(
                'inline-flex items-center gap-1 rounded-xl border px-3 py-1 text-xs font-bold',
                onlyRealExam
                  ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
              )}
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              Chỉ Đề thật &amp; Đề Thầy Hịp ({realExamCount})
            </button>

            <select
              aria-label="Lọc theo trạng thái"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'ALL' | 'UNSOLVED' | 'SOLVED' | 'WRONG')
                setPage(1)
                setDrillIdx(0)
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="ALL">Trạng thái: Tất cả</option>
              <option value="UNSOLVED">Chưa làm</option>
              <option value="WRONG">Câu đang sai ({wrongInGradeCount})</option>
              <option value="SOLVED">Đã làm xong</option>
            </select>

            <button
              type="button"
              onClick={pickRandomUnsolved}
              className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-1 text-xs font-bold text-white hover:bg-blue-700"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Bốc ngẫu nhiên 1 câu
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSubject('ALL')
                  setTopicId('ALL')
                  setGoalTier('ALL')
                  setOnlyRealExam(false)
                  setStatusFilter('ALL')
                  setSearchQuery('')
                  setPage(1)
                  setDrillIdx(0)
                }}
                className="ml-auto text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400"
              >
                ✕ Xóa bộ lọc
              </button>
            )}
          </div>
        )}
      </div>

      {/* 2.5 COMPACT 1-LINE CHUYÊN ĐỀ STRIP (Zero vertical bloat above Problem #1!) */}
      {!loading && topics.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="shrink-0 text-[11px] font-bold text-slate-400">Chuyên đề:</span>
          {topics.map((t) => {
            const active = topicId === t.id
            return (
              <button
                key={`card-${t.id}`}
                type="button"
                onClick={() => {
                  setTopicId(active ? 'ALL' : t.id)
                  setPage(1)
                  setDrillIdx(0)
                }}
                className={cn(
                  'shrink-0 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-all',
                  active
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200',
                )}
              >
                {cleanTopicLabel(t.shortLabel)}{' '}
                <span className={active ? 'text-blue-100' : 'text-slate-400'}>
                  ({topicCounts[t.id] ?? 0})
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* 3. QUIET STATUS + DRILL NAVIGATION */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
        <span>
          Tìm thấy <b className="text-slate-900 dark:text-white">{filtered.length}</b> bài
          {viewMode === 'LIST' && filtered.length > 0 && ` · Trang ${safePage}/${totalPages}`}
          {viewMode === 'DRILL' && filtered.length > 0 && ` · Câu ${Math.min(drillIdx + 1, filtered.length)}/${filtered.length}`}
        </span>

        {viewMode === 'DRILL' && filtered.length > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={drillIdx <= 0}
              onClick={() => setDrillIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-bold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Trước
            </button>
            <button
              type="button"
              disabled={drillIdx >= filtered.length - 1}
              onClick={() => setDrillIdx((i) => Math.min(filtered.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 font-bold text-white disabled:opacity-40"
            >
              Tiếp <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* 4. PROBLEM CARDS — SPACIOUS, READABLE, ZERO VISUAL CLUTTER */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang tải bài tập Lớp {grade}...
        </div>
      ) : visibleProblems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            Không có bài tập nào khớp bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubject('ALL')
              setTopicId('ALL')
              setGoalTier('ALL')
              setOnlyRealExam(false)
              setStatusFilter('ALL')
              setSearchQuery('')
            }}
            className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white"
          >
            Xem lại tất cả bài
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleProblems.map((problem) => {
            const isSolved = solvedSet.has(problem.id)
            const status = checkedStatus[problem.id]
            const diffMeta = DIFFICULTY_META[problem.difficulty]
            const currentVal = inputs[problem.id] ?? ''
            const sm = MASTER_SUBJECT_META[problem.subject ?? 'toan']

            return (
              <article
                key={problem.id}
                className={cn(
                  'rounded-2xl border bg-white p-5 shadow-2xs transition-all sm:p-6 dark:bg-slate-900',
                  isSolved
                    ? 'border-emerald-300/90 dark:border-emerald-900/80'
                    : 'border-slate-200/90 dark:border-slate-800',
                )}
              >
                {/* Clean Minimal Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-extrabold text-slate-900 dark:text-slate-100">
                      {problem.code}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className="font-bold text-slate-600 dark:text-slate-300">
                      {sm.shortLabel}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className={cn('rounded-md border px-2 py-0.5 font-bold', diffMeta.colorClass)}>
                      {problem.difficulty === 'VAN_DUNG_CAO' ? 'VDC 9–10đ' : diffMeta.label}
                    </span>
                    {problem.isRealExam && (
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        · {problem.sourceTag.replace(/^🔥\s*/, '')}
                      </span>
                    )}
                  </div>

                  {isSolved && (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đã xong
                    </span>
                  )}
                </div>

                {/* Problem Title */}
                <h2 className="mt-2.5 text-[15px] font-extrabold leading-snug text-slate-950 sm:text-base dark:text-white">
                  <MathText text={problem.title} />
                </h2>

                {/* Problem Stem + Optional Diagram */}
                <div
                  className={cn(
                    'mt-3 grid gap-5',
                    problem.diagram ? 'lg:grid-cols-[1.25fr_1fr] lg:items-start' : '',
                  )}
                >
                  <div className="space-y-4">
                    <div className="whitespace-pre-line text-[14px] leading-relaxed text-slate-700 sm:text-[14.5px] dark:text-slate-200">
                      <MathText text={problem.prompt} />
                    </div>

                    {/* Clean Answer Input / MCQ */}
                    {problem.format === 'MCQ' && problem.options ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        {problem.options.map((opt) => {
                          const picked = currentVal.toUpperCase() === opt.key
                          const showCorrect = status && opt.key === problem.answer
                          const showWrong = status === 'wrong' && picked && opt.key !== problem.answer
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() => {
                                setInputs((prev) => ({ ...prev, [problem.id]: opt.key }))
                                handleCheck(problem, opt.key)
                              }}
                              className={cn(
                                'flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs font-medium transition-all sm:text-[13px]',
                                showCorrect
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                                  : showWrong
                                    ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                                    : picked
                                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50'
                                      : 'border-slate-200 bg-slate-50/50 hover:border-blue-400 hover:bg-white dark:border-slate-800 dark:bg-slate-950',
                              )}
                            >
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-slate-200 bg-white text-[11px] font-extrabold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                                {opt.key}
                              </span>
                              <span className="pt-0.5 leading-snug">
                                <MathText text={opt.text} />
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          inputMode="decimal"
                          value={currentVal}
                          onChange={(e) =>
                            setInputs((prev) => ({ ...prev, [problem.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleCheck(problem)
                          }}
                          placeholder={`Nhập đáp số${problem.unit ? ` (${problem.unit})` : ''}...`}
                          className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white sm:w-64 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleCheck(problem)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Kiểm tra
                        </button>
                        {problem.unit && (
                          <span className="text-xs text-slate-400">({problem.unit})</span>
                        )}
                      </div>
                    )}

                    {/* Concise Result Feedback */}
                    {status === 'correct' && (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        <Award className="h-4 w-4 shrink-0" />
                        Chính xác! Đáp số: {problem.answer}
                        {problem.unit ? ` ${problem.unit}` : ''} (+10 XP)
                      </div>
                    )}
                    {status === 'wrong' && (
                      <div className="inline-flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                        Chưa khớp đáp án — bấm <b>Gợi ý</b> hoặc <b>Xem lời giải chi tiết</b> bên dưới nhé.
                      </div>
                    )}
                  </div>

                  {problem.diagram && <MathDiagram spec={problem.diagram} />}
                </div>

                {/* Clean Action Bar */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenHint((prev) => ({ ...prev, [problem.id]: !prev[problem.id] }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                    {openHint[problem.id] ? 'Ẩn gợi ý' : 'Gợi ý nhanh'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const isCurrentlyGuided = openSolution[problem.id] && guidedSolution[problem.id]
                      setGuidedSolution((prev) => ({ ...prev, [problem.id]: true }))
                      setOpenSolution((prev) => ({
                        ...prev,
                        [problem.id]: !isCurrentlyGuided,
                      }))
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors',
                      openSolution[problem.id] && guidedSolution[problem.id]
                        ? 'bg-amber-600 text-white'
                        : 'border border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-300',
                    )}
                  >
                    <Target className="h-3.5 w-3.5" />
                    {openSolution[problem.id] && guidedSolution[problem.id]
                      ? 'Ẩn dắt tay'
                      : 'Dắt tay từng bước'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const isCurrentlyFull = openSolution[problem.id] && !guidedSolution[problem.id]
                      setGuidedSolution((prev) => ({ ...prev, [problem.id]: false }))
                      setOpenSolution((prev) => ({
                        ...prev,
                        [problem.id]: !isCurrentlyFull,
                      }))
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors',
                      openSolution[problem.id] && !guidedSolution[problem.id]
                        ? 'bg-blue-600 text-white'
                        : 'border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300',
                    )}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {openSolution[problem.id] && !guidedSolution[problem.id]
                      ? 'Ẩn lời giải'
                      : 'Xem lời giải chi tiết'}
                  </button>

                  {!isSolved && (
                    <button
                      type="button"
                      onClick={() => markPracticeSolved(problem.id)}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      Đánh dấu đã hiểu
                    </button>
                  )}
                </div>

                {/* Clean Hint Drawer */}
                {openHint[problem.id] && (
                  <div className="mt-3 space-y-1.5 rounded-xl border border-amber-200/80 bg-amber-50/50 p-3.5 text-xs leading-relaxed text-slate-800 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-slate-200">
                    <div>
                      <b className="text-slate-900 dark:text-white">Hướng tư duy: </b>
                      <MathText text={problem.hint} />
                    </div>
                    {problem.casioTip && (
                      <div className="flex items-start gap-1.5 text-slate-700 dark:text-slate-300">
                        <Calculator className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600" />
                        <span>
                          <b>Casio:</b> <MathText text={problem.casioTip} />
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Calm 3-Part Chalkboard Solution Card */}
                {openSolution[problem.id] && (() => {
                  const solDiagram = resolveSolutionDiagramForProblem(problem)
                  const coachGuide = buildThayHipCoachForProblem(problem)
                  return (
                    <div className="mt-3.5 space-y-3">
                      {solDiagram && (
                        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                          <MathDiagram
                            spec={solDiagram}
                            className="border-0 bg-transparent p-1 dark:bg-transparent"
                          />
                        </div>
                      )}
                      <ThayHipSolutionBox
                        key={`${problem.id}-${guidedSolution[problem.id] ? 'guided' : 'full'}`}
                        guide={coachGuide}
                        guided={Boolean(guidedSolution[problem.id])}
                        answerLabel={`${problem.answer}${problem.unit ? ` ${problem.unit}` : ''}`}
                        quickTrick={problem.quickTrick}
                        casioTip={problem.casioTip}
                      />
                    </div>
                  )
                })()}
              </article>
            )
          })}
        </div>
      )}

      {/* 5. PAGINATION */}
      {viewMode === 'LIST' && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" /> Trang trước
          </button>

          <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Trang {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 disabled:opacity-40 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300"
          >
            Trang sau <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
