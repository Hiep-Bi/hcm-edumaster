'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Award,
  Box,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Filter,
  Flame,
  Layers,
  Lightbulb,
  ListChecks,
  Search,
  Shuffle,
  Sparkles,
  Star,
  Target,
  Zap,
} from 'lucide-react'
import {
  DIFFICULTY_META,
  MASTER_SUBJECT_META,
  type MasterDifficulty,
  type MasterGrade,
  type MasterProblem,
  type MasterSubject,
} from '@/types/master-bank'
import {
  MASTER_BANK_STATS,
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
import { BackgroundDotAura } from '@/components/aceternity/ui'
import { useStudent } from '@/components/student-provider'
import { calculateStudentXp } from '@/data/student-accounts'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 10

function cleanTopicLabel(raw: string): string {
  return raw.replace(/\s*\(\d+\)\s*$/, '').trim()
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/(cm³|cm²|m²|m³|dm³|dm²|km\/h|m\/s|triệuđồng|triệu|nghìnđồng|nghìn|họcsinh|ngày|năm|km|cm|dm|m|%|°)$/i, '')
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
  const { activeStudent, activeProgress, markPracticeSolved } = useStudent()
  const [grade, setGrade] = useState<MasterGrade>(9)
  const [problems, setProblems] = useState<MasterProblem[]>([])
  const [loading, setLoading] = useState(true)

  const [subject, setSubject] = useState<MasterSubject | 'ALL'>('ALL')
  const [topicId, setTopicId] = useState<string>('ALL')
  const [showAllTopics, setShowAllTopics] = useState(false)
  const [difficulty, setDifficulty] = useState<MasterDifficulty | 'ALL'>('ALL')
  const [onlyRealExam, setOnlyRealExam] = useState(false)
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNSOLVED' | 'SOLVED'>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'LIST' | 'DRILL'>('LIST')
  const [page, setPage] = useState(1)
  const [drillIdx, setDrillIdx] = useState(0)

  // Local per-problem interaction state
  const [inputs, setInputs] = useState<Record<string, string>>({})
  const [checkedStatus, setCheckedStatus] = useState<Record<string, 'correct' | 'wrong'>>({})
  const [openHint, setOpenHint] = useState<Record<string, boolean>>({})
  const [openSolution, setOpenSolution] = useState<Record<string, boolean>>({})

  // Auto-select exact grade matching logged-in student (Lớp 1 -> 12!)
  useEffect(() => {
    if (activeStudent?.grade) {
      setGrade(activeStudent.grade as MasterGrade)
    }
  }, [activeStudent])

  // Lazy load bank for active grade
  useEffect(() => {
    let active = true
    setLoading(true)
    loadMasterBankByGrade(grade).then((data) => {
      if (!active) return
      setProblems(data)
      setLoading(false)
      setSubject('ALL')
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

  const solvedInGradeCount = useMemo(
    () => problems.filter((p) => solvedSet.has(p.id)).length,
    [problems, solvedSet],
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
      if (difficulty !== 'ALL' && p.difficulty !== difficulty) return false
      if (onlyRealExam && !p.isRealExam) return false
      if (statusFilter === 'SOLVED' && !solvedSet.has(p.id)) return false
      if (statusFilter === 'UNSOLVED' && solvedSet.has(p.id)) return false
      if (q) {
        const hay = `${p.code} ${p.title} ${p.prompt} ${p.sourceTag} ${p.topicTitle} ${p.quickTrick}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [problems, subject, topicId, difficulty, onlyRealExam, statusFilter, searchQuery, solvedSet])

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

  const masteryPct = problems.length > 0 ? Math.round((solvedInGradeCount / problems.length) * 100) : 0

  return (
    <div className="space-y-6 pb-24 md:pb-10">
      {/* HERO BANNER */}
      <BackgroundDotAura className="p-5 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2.5">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:border-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                <Flame className="h-3.5 w-3.5" />
                Đấu Trường Luyện Master · {MASTER_BANK_STATS.totalCount.toLocaleString('vi-VN')} Bài Chuyên Sâu
              </span>
              {activeStudent && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-xs font-bold text-white">
                  {activeStudent.avatar} {activeStudent.displayName} · {calculateStudentXp(activeProgress)} XP
                </span>
              )}
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Kho {MASTER_BANK_STATS.totalCount.toLocaleString('vi-VN')} Bài Tập Đa Môn{' '}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                Lớp 1 → Lớp 12
              </span>
            </h1>

            <p className="max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              Đủ mọi môn <b>Toán · Ngữ văn / Tiếng Việt · Tiếng Anh · KHTN · Vật lí · Hóa học · Sinh học</b> — gồm <b>7.890 bài Toán</b> (kèm 2.984 hình SVG &amp; trọn bộ <b>Đề Thầy Hịp</b>) + <b>4.310 bài Đa Môn</b> chuẩn SGK &amp; CV 14084 / TN THPT 2027!
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                href="/lab"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:opacity-95"
              >
                <Box className="h-3.5 w-3.5" />
                Mở Siêu Phòng Lab Đa Môn
              </Link>
              <Link
                href={`/learn?clinic=${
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
                }`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-900 shadow-2xs hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
              >
                <Flame className="h-3.5 w-3.5 text-amber-600" />
                Bí Kíp Thầy Hịp Đủ 6 Môn (Toán · Lý · Hóa · Sinh · Văn · Anh)
              </Link>
            </div>
          </div>

          {/* 12-GRADE SWITCHER + MASTERY CARD */}
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xs backdrop-blur sm:min-w-[330px] dark:border-slate-800 dark:bg-slate-900/90">
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {(
                [
                  { label: 'Tiểu học (1–5)', active: grade <= 5, target: 5 as MasterGrade },
                  { label: 'THCS (6–9)', active: grade >= 6 && grade <= 9, target: 9 as MasterGrade },
                  { label: 'THPT (10–12)', active: grade >= 10, target: 12 as MasterGrade },
                ] as const
              ).map((lv) => (
                <button
                  key={lv.label}
                  type="button"
                  onClick={() => setGrade(lv.target)}
                  className={cn(
                    'rounded-lg px-2 py-1.5 text-[11px] font-bold transition-all',
                    lv.active
                      ? 'bg-slate-950 text-white shadow-xs dark:bg-blue-600'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300',
                  )}
                >
                  {lv.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(grade <= 5
                ? ([1, 2, 3, 4, 5] as MasterGrade[])
                : grade <= 9
                  ? ([6, 7, 8, 9] as MasterGrade[])
                  : ([10, 11, 12] as MasterGrade[])
              ).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrade(g)}
                  className={cn(
                    'flex-1 rounded-xl border px-2.5 py-1.5 text-center text-xs font-bold transition-all',
                    grade === g
                      ? g === 12
                        ? 'border-violet-600 bg-violet-600 text-white shadow-xs'
                        : 'border-blue-600 bg-blue-600 text-white shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200',
                  )}
                >
                  Lớp {g}
                  <span className="ml-1 text-[10px] opacity-80">({MASTER_COUNT_BY_GRADE[g]})</span>
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  Tiến độ Master Lớp {grade}
                </span>
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {solvedInGradeCount} / {problems.length || MASTER_COUNT_BY_GRADE[grade]} bài ({masteryPct}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${Math.max(masteryPct, solvedInGradeCount > 0 ? 3 : 0)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </BackgroundDotAura>

      {/* QUICK OFFICIAL EXAMS STRIP FOR ACTIVE GRADE */}
      {(grade === 5 || grade === 9 || grade === 12) && (
      <div className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-3.5 dark:border-blue-900/70 dark:bg-blue-950/25">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-extrabold text-blue-900 dark:text-blue-200">
            <ClipboardCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            Bộ Đề Thi Thử Bấm Giờ Chuẩn Thật · Lớp {grade} ({grade === 12 ? '7 Đề Full 22 câu' : grade === 9 ? '4 Đề TS10 TP.HCM' : 'Đề Ôn vào 6'})
          </span>
          <Link
            href="/exam"
            className="text-[11px] font-bold text-blue-700 hover:underline dark:text-blue-300"
          >
            Xem tất cả 79 đề →
          </Link>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(grade === 12
            ? [
                { slug: 'toan12-de8-thay-chup', label: '⭐ Đề Thầy Hịp · Đề số 8 (22 câu)' },
                { slug: 'toan12-de9-thay-chup', label: '⭐ Đề Thầy Hịp · Đề số 9 (22 câu)' },
                { slug: 'toan12-ma101-thay-chup', label: '⭐ Đề Thầy Hịp · Mã 101 (22 câu)' },
                { slug: 'toan12-ma102-thay-chup', label: '⭐ Đề Thầy Hịp · Mã 102 (22 câu)' },
                { slug: 'toan12-thpt-2026-ma0101', label: '🔥 TN THPT 2026 · Mã 0101 (22 câu)' },
                { slug: 'toan12-tong-on-hk2-2027', label: '🚀 Tổng ôn HK2 · THPT 2027 (22 câu)' },
                { slug: 'toan-thpt-2027', label: '📘 Đề mẫu THPT 2027 Số 1 (22 câu)' },
              ]
            : grade === 9
              ? [
                  { slug: 'toan-ts10-hcm-2026-chinh-thuc', label: '🔥 Đề thật Toán TS10 TP.HCM 2026 (7 bài)' },
                  { slug: 'toan-ts10-hcm-2025-chinh-thuc', label: '⭐ Đề thật Toán TS10 TP.HCM 2025 (7 bài)' },
                  { slug: 'toan-ts10-hcm-2027', label: '📘 Đề thử Toán TS10 TP.HCM 2027 (7 bài)' },
                  { slug: 'tieng-anh-ts10-hcm-2027', label: '🇬🇧 Tiếng Anh TS10 CV 14084 (40 câu)' },
                ]
              : [
                  { slug: 'toan-lop5-vao6-hcm', label: '⭐ Đề Toán Lớp 5 Cuối năm & Ôn vào 6 TP.HCM (15 câu)' },
                ]
          ).map((ex) => (
            <Link
              key={ex.slug}
              href={`/exam?slug=${ex.slug}`}
              className="shrink-0 rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-2xs transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500"
            >
              {ex.label}
            </Link>
          ))}
        </div>
      </div>
      )}

      {/* UNIFIED 3-STEP CLEAN FILTER PANEL */}
      <div className="space-y-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        {/* Step 1: Subject Selector + Random Drill */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-extrabold tracking-wide text-slate-400 uppercase">
              1. Môn học:
            </span>
            <button
              type="button"
              onClick={() => {
                setSubject('ALL')
                setTopicId('ALL')
                setShowAllTopics(false)
                setPage(1)
                setDrillIdx(0)
              }}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                subject === 'ALL'
                  ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-white dark:bg-white dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200',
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
                    setShowAllTopics(false)
                    setPage(1)
                    setDrillIdx(0)
                  }}
                  className={cn(
                    'rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                    active
                      ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                      : cn(meta.badgeClass, 'hover:opacity-90'),
                  )}
                >
                  {meta.emoji} {meta.shortLabel}{' '}
                  <span className="opacity-80">({subjectCounts[sub] ?? 0})</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={pickRandomUnsolved}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:opacity-95"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Bốc ngẫu nhiên 1 câu
          </button>
        </div>

        {/* Step 2: Clean Topic Dropdown + Search + Level + Status (Zero Horizontal Scrollbar!) */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <label className="mb-1 block text-[11px] font-bold text-slate-500 dark:text-slate-400">
              2. Chọn chuyên đề ({topics.length} chuyên đề)
            </label>
            <select
              aria-label="Chọn chuyên đề"
              value={topicId}
              onChange={(e) => {
                setTopicId(e.target.value)
                setPage(1)
                setDrillIdx(0)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="ALL">
                Tất cả chuyên đề ({subject === 'ALL' ? problems.length : subjectCounts[subject] ?? 0} bài)
              </option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {cleanTopicLabel(t.shortLabel)} ({topicCounts[t.id] ?? 0} bài)
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label className="mb-1 block text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Tìm từ khóa / Mã bài
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPage(1)
                  setDrillIdx(0)
                }}
                placeholder="VD: Viète, Bayes, KMnO4..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-8 text-xs font-medium text-slate-800 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label className="mb-1 block text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Mức độ
            </label>
            <select
              aria-label="Lọc theo mức độ"
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as MasterDifficulty | 'ALL')
                setPage(1)
                setDrillIdx(0)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="ALL">Mọi mức độ</option>
              <option value="NHAN_BIET">Nhận biết</option>
              <option value="THONG_HIEU">Thông hiểu</option>
              <option value="VAN_DUNG">Vận dụng</option>
              <option value="VAN_DUNG_CAO">Vận dụng cao (9–10đ)</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="mb-1 block text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Trạng thái
            </label>
            <select
              aria-label="Lọc theo trạng thái"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'ALL' | 'UNSOLVED' | 'SOLVED')
                setPage(1)
                setDrillIdx(0)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="ALL">Tất cả bài</option>
              <option value="UNSOLVED">Chưa làm</option>
              <option value="SOLVED">Đã xong</option>
            </select>
          </div>
        </div>

        {/* Clean Wrapped Quick Topic Chips (Max 6 visible by default + Expand button, NO scrollbar!) */}
        {topics.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            {(showAllTopics ? topics : topics.slice(0, 6)).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTopicId(topicId === t.id ? 'ALL' : t.id)
                  setPage(1)
                  setDrillIdx(0)
                }}
                className={cn(
                  'rounded-lg border px-2.5 py-1 text-[11.5px] font-semibold transition-all',
                  topicId === t.id
                    ? 'border-blue-600 bg-blue-600 text-white shadow-2xs'
                    : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300',
                )}
              >
                {cleanTopicLabel(t.shortLabel)}{' '}
                <span className="opacity-70">({topicCounts[t.id] ?? 0})</span>
              </button>
            ))}
            {topics.length > 6 && (
              <button
                type="button"
                onClick={() => setShowAllTopics((v) => !v)}
                className="rounded-lg border border-dashed border-slate-300 px-2.5 py-1 text-[11.5px] font-bold text-blue-600 hover:bg-blue-50 dark:border-slate-700 dark:text-blue-400 dark:hover:bg-slate-800"
              >
                {showAllTopics ? 'Thu gọn ▲' : `+ Xem thêm ${topics.length - 6} chuyên đề ▾`}
              </button>
            )}
          </div>
        )}

        {/* Step 3: One-Tap Presets + Active Count + View Mode */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOnlyRealExam((v) => !v)
                setPage(1)
                setDrillIdx(0)
              }}
              className={cn(
                'inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                onlyRealExam
                  ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
              )}
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              Đề thật &amp; Đề Thầy Hịp ({realExamCount})
            </button>

            <button
              type="button"
              onClick={() => {
                setDifficulty((d) => (d === 'VAN_DUNG_CAO' ? 'ALL' : 'VAN_DUNG_CAO'))
                setPage(1)
                setDrillIdx(0)
              }}
              className={cn(
                'inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all',
                difficulty === 'VAN_DUNG_CAO'
                  ? 'border-rose-500 bg-rose-600 text-white shadow-xs'
                  : 'border-rose-200 bg-rose-50/70 text-rose-700 hover:border-rose-400 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300',
              )}
            >
              <Flame className="h-3.5 w-3.5" />
              Săn 9–10đ (VDC)
            </button>

            {(subject !== 'ALL' || topicId !== 'ALL' || difficulty !== 'ALL' || onlyRealExam || statusFilter !== 'ALL' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSubject('ALL')
                  setTopicId('ALL')
                  setDifficulty('ALL')
                  setOnlyRealExam(false)
                  setStatusFilter('ALL')
                  setSearchQuery('')
                  setPage(1)
                  setDrillIdx(0)
                }}
                className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400"
              >
                ✕ Xóa lọc
              </button>
            )}
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('LIST')}
              className={cn(
                'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold',
                viewMode === 'LIST'
                  ? 'bg-white text-blue-600 shadow-2xs dark:bg-slate-900 dark:text-blue-400'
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
                  ? 'bg-white text-blue-600 shadow-2xs dark:bg-slate-900 dark:text-blue-400'
                  : 'text-slate-500',
              )}
            >
              <Target className="h-3.5 w-3.5" />
              Luyện 1 câu
            </button>
          </div>
        </div>
      </div>

      {/* RESULTS SUMMARY */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1.5 font-semibold">
          <Filter className="h-3.5 w-3.5" />
          Đang hiển thị <b className="text-slate-900 dark:text-white">{filtered.length}</b> bài tập phù hợp
          {viewMode === 'LIST' && filtered.length > 0 && (
            <span>
              · Trang {safePage}/{totalPages}
            </span>
          )}
          {viewMode === 'DRILL' && filtered.length > 0 && (
            <span>
              · Câu {Math.min(drillIdx + 1, filtered.length)}/{filtered.length}
            </span>
          )}
        </span>

        {viewMode === 'DRILL' && filtered.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={drillIdx <= 0}
              onClick={() => setDrillIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-bold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Câu trước
            </button>
            <button
              type="button"
              disabled={drillIdx >= filtered.length - 1}
              onClick={() => setDrillIdx((i) => Math.min(filtered.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-bold text-blue-700 disabled:opacity-40 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300"
            >
              Câu tiếp <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* PROBLEM CARDS */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang tải {MASTER_COUNT_BY_GRADE[grade]} bài tập Lớp {grade}...
        </div>
      ) : visibleProblems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            Không tìm thấy bài tập nào khớp bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setTopicId('ALL')
              setSubject('ALL')
              setDifficulty('ALL')
              setOnlyRealExam(false)
              setStatusFilter('ALL')
              setSearchQuery('')
            }}
            className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white"
          >
            Xóa toàn bộ bộ lọc
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleProblems.map((problem) => {
            const isSolved = solvedSet.has(problem.id)
            const status = checkedStatus[problem.id]
            const diffMeta = DIFFICULTY_META[problem.difficulty]
            const currentVal = inputs[problem.id] ?? ''

            return (
              <article
                key={problem.id}
                className={cn(
                  'rounded-2xl border bg-white p-4 shadow-2xs transition-all sm:p-5 dark:bg-slate-900',
                  isSolved
                    ? 'border-emerald-300/90 dark:border-emerald-900/80'
                    : 'border-slate-200/90 dark:border-slate-800',
                )}
              >
                {/* Header Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-lg bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                      {problem.code}
                    </span>
                    {(() => {
                      const sm = MASTER_SUBJECT_META[problem.subject ?? 'toan']
                      return (
                        <span className={cn('rounded-lg border px-2 py-0.5 text-[11px] font-bold', sm.badgeClass)}>
                          {sm.emoji} {sm.shortLabel}
                        </span>
                      )
                    })()}
                    <span
                      className={cn(
                        'rounded-lg border px-2 py-0.5 text-[11px] font-bold',
                        diffMeta.colorClass,
                      )}
                    >
                      {diffMeta.label}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-semibold',
                        problem.isRealExam
                          ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
                      )}
                    >
                      {problem.isRealExam && <Star className="h-3 w-3 fill-amber-400 text-amber-500" />}
                      {problem.sourceTag}
                    </span>
                  </div>

                  {isSolved && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đã Master (+10 XP)
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-2.5 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                  <MathText text={problem.title} />
                </h3>

                {/* Prompt + Diagram grid */}
                <div
                  className={cn(
                    'mt-3 grid gap-4',
                    problem.diagram ? 'lg:grid-cols-[1.2fr_1fr] lg:items-start' : '',
                  )}
                >
                  <div className="space-y-3">
                    <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      <MathText text={problem.prompt} />
                    </div>

                    {/* Interactive Answer Area */}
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
                                'flex items-start gap-2 rounded-xl border p-2.5 text-left text-xs font-medium transition-all',
                                showCorrect
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                                  : showWrong
                                    ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                                    : picked
                                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/50'
                                      : 'border-slate-200 bg-slate-50/70 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950',
                              )}
                            >
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-white font-bold text-slate-800 shadow-2xs dark:bg-slate-800 dark:text-white">
                                {opt.key}
                              </span>
                              <span className="pt-0.5">
                                <MathText text={opt.text} />
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="relative flex-1 sm:max-w-[260px]">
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
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCheck(problem)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Kiểm tra
                        </button>
                        {problem.unit && (
                          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            Đơn vị: {problem.unit}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Feedback Banner */}
                    {status === 'correct' && (
                      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                        <Award className="h-4 w-4 shrink-0" />
                        Chính xác tuyệt đối! Đáp án: {problem.answer}
                        {problem.unit ? ` ${problem.unit}` : ''} · Đã cộng +10 XP Master!
                      </div>
                    )}
                    {status === 'wrong' && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
                        Chưa đúng rồi! Xem nhanh <b>Gợi ý</b> hoặc mở <b>Lời giải chi tiết</b> để tránh bẫy nhé.
                      </div>
                    )}
                  </div>

                  {/* SVG Graph / Geometry Diagram */}
                  {problem.diagram && <MathDiagram spec={problem.diagram} />}
                </div>

                {/* Action Toggles: Hint + Casio + Full Solution */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenHint((prev) => ({ ...prev, [problem.id]: !prev[problem.id] }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    {openHint[problem.id] ? 'Ẩn gợi ý' : 'Gợi ý & Casio'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenSolution((prev) => ({
                        ...prev,
                        [problem.id]: !prev[problem.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/80 px-3 py-1.5 text-xs font-bold text-blue-800 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {openSolution[problem.id]
                      ? 'Ẩn lời giải chi tiết'
                      : 'Xem lời giải chi tiết & Mẹo nhanh'}
                  </button>

                  {!isSolved && (
                    <button
                      type="button"
                      onClick={() => markPracticeSolved(problem.id)}
                      className="ml-auto inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:bg-slate-900 dark:text-emerald-400"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      Đánh dấu đã hiểu
                    </button>
                  )}
                </div>

                {/* Hint Drawer */}
                {openHint[problem.id] && (
                  <div className="mt-3 space-y-2 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-200">
                    <div>
                      <b>💡 Hướng tư duy:</b> <MathText text={problem.hint} />
                    </div>
                    {problem.casioTip && (
                      <div className="flex items-start gap-1.5 rounded-lg bg-white/80 p-2 text-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
                        <Calculator className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                        <span>
                          <b>Bấm Casio 580VNX / 880BTG:</b> <MathText text={problem.casioTip} />
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Full Step-by-step Solution + Thầy Hịp Coach + Visual Diagram + Quick Trick */}
                {openSolution[problem.id] && (() => {
                  const solDiagram = resolveSolutionDiagramForProblem(problem)
                  const coachGuide = buildThayHipCoachForProblem(problem)
                  return (
                    <div className="mt-3 space-y-3 rounded-xl border border-blue-200/80 bg-blue-50/40 p-3.5 text-xs leading-relaxed dark:border-blue-900/70 dark:bg-blue-950/25">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-extrabold text-blue-900 dark:text-blue-200">
                          ✅ Lời giải chi tiết theo Phương pháp Thầy Hịp
                        </span>
                        <span className="rounded-lg bg-blue-600 px-2.5 py-0.5 font-bold text-white">
                          Đáp số: {problem.answer}
                          {problem.unit ? ` ${problem.unit}` : ''}
                        </span>
                      </div>

                      {solDiagram && (
                        <div className="rounded-xl border border-indigo-200/80 bg-white/90 p-2.5 dark:border-indigo-900/70 dark:bg-slate-900/85">
                          <div className="mb-1.5 text-[11px] font-extrabold text-indigo-700 dark:text-indigo-300">
                            🎨 Hình vẽ minh họa lời giải (Giúp dễ hình dung từng bước):
                          </div>
                          <MathDiagram spec={solDiagram} className="border-0 bg-transparent p-1 dark:bg-transparent" />
                        </div>
                      )}

                      <ThayHipSolutionBox guide={coachGuide} />

                      <div className="flex items-start gap-2 rounded-xl border border-rose-200/80 bg-rose-50/70 p-2.5 text-rose-900 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200">
                        <Zap className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                        <span>
                          <b>Mẹo nhanh &amp; Bẫy hay sai:</b> <MathText text={problem.quickTrick} />
                        </span>
                      </div>

                      {problem.casioTip && (
                        <div className="flex items-start gap-2 rounded-xl border border-cyan-200/80 bg-cyan-50/70 p-2.5 text-cyan-950 dark:border-cyan-900/70 dark:bg-cyan-950/40 dark:text-cyan-200">
                          <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                          <span>
                            <b>Bấm máy Casio:</b> <MathText text={problem.casioTip} />
                          </span>
                        </div>
                      )}
                    </div>
                  )
                })()}
              </article>
            )
          })}
        </div>
      )}

      {/* PAGINATION (LIST MODE) */}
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
