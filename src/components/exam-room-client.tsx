'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  LayoutGrid,
  Loader2,
  Lock,
  PenTool,
  Printer,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type {
  ExamDefinition,
  McqOptionKey,
  StudentAnswer,
  TrueFalseKey,
} from '@/types/exam'
import { KHTN_SUB_LABELS } from '@/types/domain'
import { SEED_EXAMS } from '@/data/seed-exams'
import {
  loadAllCurriculumExams,
  loadCurriculumExamsForGrade,
  resolveGradeFromCurriculumExamSlug,
} from '@/data/exams-curriculum-generator'
import { gradeExamSubmission, type AutoGradeReport } from '@/lib/auto-grader'
import { MathText } from '@/components/math-text'
import { MathDiagram } from '@/components/math-diagram'
import { ThayHipSolutionBox } from '@/components/thay-hip-solution-box'
import { resolveSolutionDiagramForExamQuestion } from '@/lib/solution-visual'
import { buildThayHipCoachForExamQuestion } from '@/lib/thay-hip-coach'
import { exportExamToPrintablePdf } from '@/lib/pdf-print-exporter'
import { MovingBorderButton, SpotlightCard } from '@/components/aceternity/ui'
import { Badge, Button } from '@/components/ui/primitives'
import { useStudent } from '@/components/student-provider'
import { cn } from '@/lib/utils'

const TF_KEYS: TrueFalseKey[] = ['a', 'b', 'c', 'd']

function formatClock(sec: number) {
  const s = Math.max(0, sec)
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export function ExamRoomClient() {
  const searchParams = useSearchParams()
  const initialSlug = searchParams.get('slug')
  const urlGradeParam = searchParams.get('grade')
  const urlSubjectParam = searchParams.get('subject') as
    | 'ALL'
    | 'TOAN'
    | 'VAT_LI'
    | 'HOA_HOC'
    | 'SINH_HOC'
    | 'KHTN'
    | 'VAN'
    | 'ANH'
    | 'LICH_SU'
    | 'DIA_LI'
    | null
  const urlPeriodParam = searchParams.get('period') as
    | 'ALL'
    | 'HCM_MERGED'
    | 'DGNL'
    | 'TS10'
    | 'THPT'
    | 'TDN6'
    | 'CHUONG'
    | 'GK1'
    | 'CK1'
    | 'GK2'
    | 'CK2'
    | 'OFFICIAL'
    | 'PERIODIC'
    | null
  const { activeStudent, recordExamAttempt } = useStudent()

  const [exams, setExams] = useState<ExamDefinition[]>(SEED_EXAMS)
  const [gradeFilter, setGradeFilter] = useState<number | 'ALL'>(() => {
    const n = Number(urlGradeParam)
    if (n >= 1 && n <= 12) return n
    if (activeStudent && activeStudent.id !== 'thayhip') return activeStudent.grade
    return 'ALL'
  })
  const [subjectFilter, setSubjectFilter] = useState<
    'ALL' | 'TOAN' | 'VAT_LI' | 'HOA_HOC' | 'SINH_HOC' | 'KHTN' | 'VAN' | 'ANH' | 'LICH_SU' | 'DIA_LI'
  >(() =>
    urlSubjectParam &&
    ['ALL', 'TOAN', 'VAT_LI', 'HOA_HOC', 'SINH_HOC', 'KHTN', 'VAN', 'ANH', 'LICH_SU', 'DIA_LI'].includes(urlSubjectParam)
      ? urlSubjectParam
      : 'ALL',
  )
  const [periodFilter, setPeriodFilter] = useState<
    'ALL' | 'HCM_MERGED' | 'DGNL' | 'TS10' | 'THPT' | 'TDN6' | 'CHUONG' | 'GK1' | 'CK1' | 'GK2' | 'CK2' | 'OFFICIAL' | 'PERIODIC'
  >(() =>
    urlPeriodParam &&
    ['ALL', 'HCM_MERGED', 'DGNL', 'TS10', 'THPT', 'TDN6', 'CHUONG', 'GK1', 'CK1', 'GK2', 'CK2', 'OFFICIAL', 'PERIODIC'].includes(urlPeriodParam)
      ? urlPeriodParam
      : 'ALL',
  )
  const [examQuery, setExamQuery] = useState('')
  const [examPage, setExamPage] = useState(1)
  const EXAMS_PER_PAGE = 12
  const [activeExamId, setActiveExamId] = useState<string | null>(() => {
    if (!initialSlug) return null
    return SEED_EXAMS.find((e) => e.slug === initialSlug)?.id ?? null
  })

  // Resolve ?slug=... whenever URL slug or async exam packs update
  useEffect(() => {
    if (!initialSlug) return
    const found = exams.find((e) => e.slug === initialSlug)
    if (found) {
      setActiveExamId((prev) => {
        if (prev !== found.id) {
          setCurrentIdx(0)
          setAnswers({})
          setReport(null)
          setTabSwitches(0)
          setSecondsLeft(found.durationMinutes * 60)
        }
        return found.id
      })
    }
  }, [initialSlug, exams])

  // Sync lobby filters when URL query params change (without kicking out an active lobby-started exam when async packs load)
  useEffect(() => {
    if (!initialSlug) {
      setActiveExamId(null)
    }
    const n = Number(urlGradeParam)
    if (n >= 1 && n <= 12) {
      setGradeFilter(n)
    } else if (!urlGradeParam) {
      setGradeFilter(
        activeStudent && activeStudent.id !== 'thayhip' ? activeStudent.grade : 'ALL',
      )
    }
    if (
      urlSubjectParam &&
      ['ALL', 'TOAN', 'VAT_LI', 'HOA_HOC', 'SINH_HOC', 'KHTN', 'VAN', 'ANH', 'LICH_SU', 'DIA_LI'].includes(urlSubjectParam)
    ) {
      setSubjectFilter(urlSubjectParam)
    } else if (!urlSubjectParam) {
      setSubjectFilter('ALL')
    }
    if (
      urlPeriodParam &&
      ['ALL', 'HCM_MERGED', 'DGNL', 'TS10', 'THPT', 'TDN6', 'CHUONG', 'GK1', 'CK1', 'GK2', 'CK2', 'OFFICIAL', 'PERIODIC'].includes(urlPeriodParam)
    ) {
      setPeriodFilter(urlPeriodParam)
    } else if (!urlPeriodParam) {
      setPeriodFilter('ALL')
    }
    setExamPage(1)
  }, [initialSlug, urlGradeParam, urlSubjectParam, urlPeriodParam, activeStudent])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, StudentAnswer>>({})
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [antiCheat, setAntiCheat] = useState(false)
  const [tabSwitches, setTabSwitches] = useState(0)
  const [mobileMapOpen, setMobileMapOpen] = useState(false)
  const [report, setReport] = useState<AutoGradeReport | null>(null)
  const [loadingSlugExam, setLoadingSlugExam] = useState<boolean>(() =>
    Boolean(initialSlug && !SEED_EXAMS.some((e) => e.slug === initialSlug)),
  )

  // Merge custom exams (/admin), 5 Full 120-Q V-ACT exams, SEED_EXAMS, and all 552 Chapter/Chủ đề/Unit & Semester exams
  useEffect(() => {
    let cancelled = false

    const mergeUniqueBySlug = (lists: ExamDefinition[][]): ExamDefinition[] => {
      const seen = new Set<string>()
      const merged: ExamDefinition[] = []
      for (const list of lists) {
        for (const item of list) {
          if (!seen.has(item.slug)) {
            seen.add(item.slug)
            merged.push(item)
          }
        }
      }
      return merged
    }

    let customExams: ExamDefinition[] = []
    try {
      const raw = window.localStorage.getItem('hcm-edumaster-custom-exams')
      if (raw) {
        const parsed = JSON.parse(raw) as ExamDefinition[]
        if (Array.isArray(parsed)) customExams = parsed
      }
    } catch {
      // ignore storage errors
    }

    if (customExams.length > 0) {
      setExams((prev) => mergeUniqueBySlug([customExams, prev]))
    }

    // Fast-path 1: If deep-linking into a specific Chapter/Chủ đề/Học kì slug, load that single grade chunk immediately!
    const targetSlugGrade = resolveGradeFromCurriculumExamSlug(initialSlug)
    const fastLoadPromise = targetSlugGrade
      ? loadCurriculumExamsForGrade(targetSlugGrade).then((gradePack) => {
          if (cancelled) return
          setExams((prev) => mergeUniqueBySlug([customExams, prev, gradePack]))
        })
      : Promise.resolve()

    // Fast-path 2: Load 5 Full 120-Question V-ACT exams + all 12 grades' Chapter/Chủ đề/Unit & Semester exams
    Promise.all([
      import('@/data/vact-full-120').then((m) => m.buildAllVactFull120Exams()),
      loadAllCurriculumExams(),
      fastLoadPromise,
    ])
      .then(([vactFull120, allCurriculumExams]) => {
        if (cancelled) return
        setExams(
          mergeUniqueBySlug([
            customExams,
            vactFull120,
            SEED_EXAMS,
            allCurriculumExams,
          ]),
        )
        setLoadingSlugExam(false)
      })
      .catch(() => {
        if (!cancelled) setLoadingSlugExam(false)
      })

    return () => {
      cancelled = true
    }
  }, [initialSlug])

  const activeExam = useMemo(
    () => exams.find((e) => e.id === activeExamId) ?? null,
    [exams, activeExamId],
  )

  const startExam = (exam: ExamDefinition) => {
    setActiveExamId(exam.id)
    setCurrentIdx(0)
    setAnswers({})
    setReport(null)
    setTabSwitches(0)
    setSecondsLeft(exam.durationMinutes * 60)
  }

  // Countdown timer
  useEffect(() => {
    if (!activeExam || report) return undefined
    if (secondsLeft === 0) {
      setSecondsLeft(activeExam.durationMinutes * 60)
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [activeExam, report])

  // Anti-cheat tab switch tracker
  useEffect(() => {
    if (!activeExam || !antiCheat || report) return undefined
    const onVisibility = () => {
      if (document.hidden) setTabSwitches((c) => c + 1)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [activeExam, antiCheat, report])

  const submitExam = () => {
    if (!activeExam) return
    const graded = gradeExamSubmission(activeExam, answers)
    setReport(graded)
    recordExamAttempt({
      examSlug: activeExam.slug,
      examTitle: activeExam.title,
      score: graded.scaledVactScore ?? graded.autoScore,
      maxScore: activeExam.preset === 'VACT_HCM' ? 1200 : activeExam.totalScore,
      weakTopics: graded.competencyBreakdown.weakTopics.map((w) => w.topicTag),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const getExamSubjectBucket = (
    ex: ExamDefinition,
  ): 'TOAN' | 'VAT_LI' | 'HOA_HOC' | 'SINH_HOC' | 'KHTN' | 'VAN' | 'ANH' | 'LICH_SU' | 'DIA_LI' => {
    if (ex.subjectCode === 'VAT_LI_THPT') return 'VAT_LI'
    if (ex.subjectCode === 'HOA_HOC_THPT') return 'HOA_HOC'
    if (ex.subjectCode === 'SINH_HOC_THPT') return 'SINH_HOC'
    if (ex.subjectCode === 'KHTN') return 'KHTN'
    if (ex.subjectCode === 'LICH_SU_THCS' || ex.subjectCode === 'LICH_SU_THPT') return 'LICH_SU'
    if (ex.subjectCode === 'DIA_LI_THCS' || ex.subjectCode === 'DIA_LI_THPT') return 'DIA_LI'
    if (ex.subjectCode === 'NGU_VAN_THCS' || ex.subjectCode === 'NGU_VAN_THPT' || ex.subjectCode === 'TIENG_VIET') return 'VAN'
    if (ex.subjectCode === 'TIENG_ANH_TH' || ex.subjectCode === 'TIENG_ANH_THCS' || ex.subjectCode === 'TIENG_ANH_THPT') return 'ANH'
    return 'TOAN'
  }

  const getExamSubjectLabel = (ex: ExamDefinition): string => {
    const t = `${ex.title} ${ex.hcmContextTags.join(' ')}`.toLowerCase()
    if (t.includes('trần đại nghĩa')) return 'Trần Đại Nghĩa'
    if (t.includes('hsa')) return 'ĐGNL HSA'
    if (t.includes('tsa')) return 'Tư duy TSA'
    if (ex.preset === 'VACT_HCM') return 'ĐGNL V-ACT'
    if (ex.subjectCode === 'VAT_LI_THPT') return 'Vật lí'
    if (ex.subjectCode === 'HOA_HOC_THPT') return 'Hóa học'
    if (ex.subjectCode === 'SINH_HOC_THPT') return 'Sinh học'
    if (ex.subjectCode === 'KHTN') return 'KHTN (Lý·Hóa·Sinh)'
    if (ex.subjectCode === 'LICH_SU_THCS' || ex.subjectCode === 'LICH_SU_THPT') return 'Lịch sử'
    if (ex.subjectCode === 'DIA_LI_THCS' || ex.subjectCode === 'DIA_LI_THPT') return 'Địa lí'
    if (ex.subjectCode === 'NGU_VAN_THCS' || ex.subjectCode === 'NGU_VAN_THPT') return 'Ngữ văn'
    if (ex.subjectCode === 'TIENG_VIET') return 'Tiếng Việt'
    if (ex.subjectCode === 'TIENG_ANH_TH' || ex.subjectCode === 'TIENG_ANH_THCS' || ex.subjectCode === 'TIENG_ANH_THPT') return 'Tiếng Anh'
    if (t.includes('chuyên toán')) return 'Chuyên Toán'
    return 'Toán'
  }

  const getExamPresetBadge = (ex: ExamDefinition): { label: string; tone: 'blue' | 'rose' | 'emerald' | 'amber' | 'slate' } => {
    const t = `${ex.title} ${ex.hcmContextTags.join(' ')}`.toLowerCase()
    if (t.includes('trần đại nghĩa')) return { label: 'Khảo sát Lớp 6', tone: 'amber' }
    if (t.includes('hsa')) return { label: 'ĐGNL ĐHQG-HN', tone: 'amber' }
    if (t.includes('tsa')) return { label: 'TSA Bách Khoa', tone: 'amber' }
    if (ex.preset === 'VACT_HCM') {
      return {
        label: ex.questions.length >= 120 ? 'V-ACT Full 120 Câu' : 'V-ACT ĐHQG-HCM',
        tone: 'amber',
      }
    }
    if (ex.preset === 'HCM_GRADE_10_2027') return { label: t.includes('chuyên') ? 'TS10 Chuyên TP.HCM' : 'TS10 TP.HCM', tone: 'rose' }
    if (ex.preset === 'THPT_2027') return { label: 'TN THPT 2025–2027', tone: 'emerald' }
    if (ex.grade && ex.grade <= 5) return { label: 'Tiểu học · TT 27', tone: 'blue' }
    return { label: 'Định kỳ CV 7991', tone: 'blue' }
  }

  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: exams.length,
      TOAN: 0,
      VAT_LI: 0,
      HOA_HOC: 0,
      SINH_HOC: 0,
      KHTN: 0,
      VAN: 0,
      ANH: 0,
      LICH_SU: 0,
      DIA_LI: 0,
    }
    for (const ex of exams) {
      counts[getExamSubjectBucket(ex)] += 1
    }
    return counts
  }, [exams])

  const filteredExams = useMemo(() => {
    const q = examQuery.trim().toLowerCase()
    return exams.filter((ex) => {
      if (gradeFilter !== 'ALL' && ex.grade !== gradeFilter) return false
      if (subjectFilter !== 'ALL' && getExamSubjectBucket(ex) !== subjectFilter) return false
      if (periodFilter !== 'ALL') {
        const tagsStr = `${ex.title} ${ex.hcmContextTags.join(' ')}`.toLowerCase()
        if (periodFilter === 'HCM_MERGED' && !tagsStr.includes('hcm·bd·br-vt') && !tagsStr.includes('mở rộng')) return false
        if (periodFilter === 'DGNL' && ex.preset !== 'VACT_HCM') return false
        if (periodFilter === 'TS10' && ex.preset !== 'HCM_GRADE_10_2027') return false
        if (periodFilter === 'THPT' && ex.preset !== 'THPT_2027') return false
        if (periodFilter === 'TDN6' && !tagsStr.includes('trần đại nghĩa') && !tagsStr.includes('vào lớp 6') && !tagsStr.includes('vào 6')) return false
        if (periodFilter === 'PERIODIC' && ex.preset !== 'PERIODIC_7991') return false
        if (periodFilter === 'CHUONG' && !tagsStr.includes('kiểm tra chương')) return false
        if (periodFilter === 'GK1' && !tagsStr.includes('giữa kì 1') && !tagsStr.includes('giữa học kì 1')) return false
        if (periodFilter === 'CK1' && !tagsStr.includes('cuối hk1') && !tagsStr.includes('cuối học kì 1')) return false
        if (periodFilter === 'GK2' && !tagsStr.includes('giữa kì 2') && !tagsStr.includes('giữa học kì 2')) return false
        if (periodFilter === 'CK2' && !tagsStr.includes('cuối hk2') && !tagsStr.includes('cuối học kì 2')) return false
        if (
          periodFilter === 'OFFICIAL' &&
          ex.preset !== 'HCM_GRADE_10_2027' &&
          ex.preset !== 'THPT_2027' &&
          !tagsStr.includes('trần đại nghĩa')
        ) {
          return false
        }
      }
      if (q) {
        const hay = `${ex.title} ${getExamSubjectLabel(ex)} lop ${ex.grade ?? ''} ${ex.hcmContextTags.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [exams, gradeFilter, subjectFilter, periodFilter, examQuery])

  const totalExamPages = Math.max(1, Math.ceil(filteredExams.length / EXAMS_PER_PAGE))
  const safeExamPage = Math.min(examPage, totalExamPages)
  const visibleExams = useMemo(
    () => filteredExams.slice((safeExamPage - 1) * EXAMS_PER_PAGE, safeExamPage * EXAMS_PER_PAGE),
    [filteredExams, safeExamPage],
  )
  const hasExamFilters =
    gradeFilter !== 'ALL' || subjectFilter !== 'ALL' || periodFilter !== 'ALL' || examQuery.trim() !== ''

  // ==================== LOBBY VIEW ====================
  if (!activeExam && initialSlug && loadingSlugExam) {
    return (
      <div className="flex min-h-[320px] items-center justify-center gap-2.5 rounded-3xl border border-slate-200 bg-white p-10 text-sm font-bold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
        Đang mở đề thi chuẩn cấu trúc...
      </div>
    )
  }

  if (!activeExam) {
    return (
      <div className="space-y-5 pb-24 md:pb-10">
        {/* Clean Compact Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
              Phòng Thi Bấm Giờ{' '}
              <span className="font-semibold text-slate-400">
                ({filteredExams.length}/{exams.length} đề)
              </span>
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              Chọn khối, môn và kỳ thi để vào làm bài chấm điểm tự động ngay.
            </p>
          </div>
          <Link href="/admin">
            <Button variant="outline" size="sm">
              + Import / Sinh đề
            </Button>
          </Link>
        </div>

        {/* ULTRA-CLEAN 1-BLOCK FILTER TOOLBAR (4 Quick Tabs + 3 Dropdowns + Search) */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs sm:p-4 dark:border-slate-800 dark:bg-slate-900">
          {/* 4 Primary Segment Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'ALL', label: `Tất cả (${exams.length})` },
                { id: 'HCM_MERGED', label: '🔥 Sở TP.HCM Mới (HCM · BD · BR-VT)' },
                { id: 'OFFICIAL', label: 'Thi chuyển cấp & TN THPT' },
                { id: 'DGNL', label: 'ĐGNL (V-ACT · HSA · TSA)' },
                { id: 'PERIODIC', label: 'Kiểm tra định kỳ' },
              ] as const
            ).map((tab) => {
              const active =
                periodFilter === tab.id ||
                (tab.id === 'OFFICIAL' && (periodFilter === 'TS10' || periodFilter === 'THPT' || periodFilter === 'TDN6')) ||
                (tab.id === 'PERIODIC' && ['CHUONG', 'GK1', 'CK1', 'GK2', 'CK2'].includes(periodFilter))
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setPeriodFilter(tab.id)
                    setExamPage(1)
                  }}
                  className={cn(
                    'rounded-xl px-3 py-1.5 text-xs font-bold transition-all',
                    active
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Single Clean Dropdown + Search Row */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
            <select
              aria-label="Lọc theo khối lớp"
              value={gradeFilter}
              onChange={(e) => {
                setGradeFilter(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
                setExamPage(1)
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white lg:col-span-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="ALL">Tất cả khối</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
                <option key={g} value={g}>
                  Lớp {g}
                </option>
              ))}
            </select>

            <select
              aria-label="Lọc theo môn thi"
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value as typeof subjectFilter)
                setExamPage(1)
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white lg:col-span-3 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="ALL">Tất cả môn ({subjectCounts.ALL})</option>
              <option value="TOAN">Toán ({subjectCounts.TOAN})</option>
              <option value="VAT_LI">Vật lí ({subjectCounts.VAT_LI})</option>
              <option value="HOA_HOC">Hóa học ({subjectCounts.HOA_HOC})</option>
              <option value="SINH_HOC">Sinh học ({subjectCounts.SINH_HOC})</option>
              <option value="KHTN">KHTN · Lý–Hóa–Sinh ({subjectCounts.KHTN})</option>
              <option value="VAN">Ngữ văn / Tiếng Việt ({subjectCounts.VAN})</option>
              <option value="ANH">Tiếng Anh ({subjectCounts.ANH})</option>
              <option value="LICH_SU">Lịch sử ({subjectCounts.LICH_SU})</option>
              <option value="DIA_LI">Địa lí ({subjectCounts.DIA_LI})</option>
            </select>

            <select
              aria-label="Lọc theo kỳ thi"
              value={periodFilter}
              onChange={(e) => {
                setPeriodFilter(e.target.value as typeof periodFilter)
                setExamPage(1)
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-blue-500 focus:bg-white lg:col-span-3 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="ALL">Mọi kỳ thi</option>
              <option value="DGNL">ĐGNL (V-ACT · HSA · TSA)</option>
              <option value="THPT">TN THPT 2025–2026</option>
              <option value="TS10">Tuyển sinh 10 (Thường &amp; Chuyên)</option>
              <option value="TDN6">Trần Đại Nghĩa &amp; Lớp 5→6</option>
              <option value="CHUONG">
                {typeof gradeFilter === 'number' && gradeFilter <= 5
                  ? 'Phiếu kiểm tra Chủ đề / Chủ điểm / Unit'
                  : 'Kiểm tra Chương / Chủ đề / Unit'}
              </option>
              <option value="GK1">Giữa kì 1</option>
              <option value="CK1">Cuối HK1</option>
              <option value="GK2">Giữa kì 2</option>
              <option value="CK2">Cuối HK2</option>
            </select>

            <div className="flex items-center gap-1.5 lg:col-span-4">
              <input
                type="text"
                value={examQuery}
                onChange={(e) => {
                  setExamQuery(e.target.value)
                  setExamPage(1)
                }}
                placeholder="Tìm tên đề (VD: Trần Đại Nghĩa, Chuyên, V-ACT)..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              {hasExamFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setGradeFilter('ALL')
                    setSubjectFilter('ALL')
                    setPeriodFilter('ALL')
                    setExamQuery('')
                    setExamPage(1)
                  }}
                  className="shrink-0 rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                >
                  Đặt lại
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Clean Exam Grid (Max 12 per page, Calm 2-Badge Cards) */}
        {visibleExams.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
            Không có đề phù hợp với bộ lọc hiện tại. Bấm <b>Đặt lại</b> để xem tất cả {exams.length} đề.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleExams.map((exam) => {
              const presetBadge = getExamPresetBadge(exam)
              const subjectBadge = getExamSubjectLabel(exam)
              return (
                <SpotlightCard key={exam.id} className="flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone={presetBadge.tone}>{presetBadge.label}</Badge>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {subjectBadge}{exam.grade ? ` · Lớp ${exam.grade}` : ''}
                      </span>
                    </div>

                    <h2 className="mt-3 line-clamp-2 text-[15px] font-bold leading-snug text-slate-900 dark:text-white">
                      {exam.title}
                    </h2>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {exam.durationMinutes} phút
                      </span>
                      <span>{exam.questions.length} câu</span>
                      <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                        Thang {exam.totalScore}đ
                      </span>
                    </div>

                    {exam.hcmContextTags.length > 0 && (
                      <p className="mt-2 line-clamp-1 text-[11.5px] text-slate-400 dark:text-slate-500">
                        {exam.hcmContextTags.slice(0, 2).join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startExam(exam)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-950 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <ClipboardCheck className="h-4 w-4" />
                      Làm bài
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => exportExamToPrintablePdf(exam, 'STUDENT')}
                      title="Xuất Đề PDF / Bản In A4 (có nút chuyển Bản Học sinh ↔ Bản Giáo viên)"
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      PDF
                    </button>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>
        )}

        {/* Clean Pagination Controls */}
        {totalExamPages > 1 && (
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900">
            <span className="font-medium text-slate-500 dark:text-slate-400">
              Trang <b className="text-slate-900 dark:text-white">{safeExamPage}</b> / {totalExamPages} ({filteredExams.length} đề)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safeExamPage <= 1}
                onClick={() => {
                  setExamPage((p) => Math.max(1, p - 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                ← Trước
              </button>
              <button
                type="button"
                disabled={safeExamPage >= totalExamPages}
                onClick={() => {
                  setExamPage((p) => Math.min(totalExamPages, p + 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                Sau →
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ==================== GRADE REPORT VIEW ====================
  if (report) {
    const chartData = [
      { name: 'Biết', pct: report.competencyBreakdown.byCognitiveLevel.BIET.percent },
      { name: 'Hiểu', pct: report.competencyBreakdown.byCognitiveLevel.HIEU.percent },
      { name: 'Vận dụng', pct: report.competencyBreakdown.byCognitiveLevel.VAN_DUNG.percent },
    ]

    return (
      <div className="space-y-6 pb-24 md:pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="outline" size="sm" onClick={() => setActiveExamId(null)}>
            <ArrowLeft className="h-4 w-4" />
            Về danh sách đề
          </Button>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportExamToPrintablePdf(activeExam, 'TEACHER')}
            >
              <Printer className="h-4 w-4" />
              In / Xuất PDF (Kèm Đáp án)
            </Button>
            <Button variant="secondary" size="sm" onClick={() => startExam(activeExam)}>
              <RotateCcw className="h-4 w-4" />
              Làm lại đề này
            </Button>
          </div>
        </div>

        {/* Score Hero */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <SpotlightCard className="p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <Trophy className="h-4 w-4" />
              Kết quả Auto-Grader
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {activeExam.title}
            </h2>

            <div className="mt-5 flex items-baseline gap-2">
              {report.scaledVactScore !== undefined ? (
                <>
                  <span className="font-mono text-5xl font-bold text-amber-600 dark:text-amber-400">
                    {report.scaledVactScore}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">/ 1200 điểm (IRT)</span>
                </>
              ) : report.autoMaxScore > 0 ? (
                <>
                  <span className="font-mono text-5xl font-bold text-blue-600 dark:text-blue-400">
                    {report.autoScore}
                  </span>
                  <span className="text-sm font-semibold text-slate-500">
                    / {report.autoMaxScore}đ trắc nghiệm
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                  Đề 100% Tự luận ({report.essayMaxScore}đ)
                </span>
              )}
            </div>

            {report.essayMaxScore > 0 && (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
                Có <b>{report.essayMaxScore}đ phần Tự luận</b> cần AI chấm chi tiết từng bước &amp; Rubric.
                <Link
                  href="/writing-lab"
                  className="mt-2 inline-flex items-center gap-1 font-bold text-rose-700 underline dark:text-rose-300"
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Mở Xưởng Viết AI chấm bài ngay →
                </Link>
              </div>
            )}

            {tabSwitches > 0 && (
              <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                <ShieldAlert className="h-4 w-4" />
                Phát hiện {tabSwitches} lần chuyển tab trong lúc thi.
              </div>
            )}
          </SpotlightCard>

          {/* Competency Breakdown Chart + Weak Topics */}
          <SpotlightCard className="p-6 lg:col-span-7">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Phân tích lỗ hổng kiến thức (Biết · Hiểu · Vận dụng)
            </h3>
            {report.autoMaxScore > 0 ? (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="h-44 sm:col-span-7">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
                      <Tooltip />
                      <Bar dataKey="pct" fill="#2563eb" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 sm:col-span-5">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Mạch kiến thức cần vá ngay:
                  </div>
                  {report.competencyBreakdown.weakTopics.length === 0 ? (
                    <div className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Xuất sắc! Con nắm vững toàn bộ các mảng kiến thức!
                    </div>
                  ) : (
                    report.competencyBreakdown.weakTopics.slice(0, 4).map((wt) => (
                      <div
                        key={wt.topicTag}
                        className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs dark:border-amber-900/70 dark:bg-amber-950/40"
                      >
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">{wt.topicTag}</div>
                          <div className="text-[11px] text-amber-800 dark:text-amber-300">
                            Đạt {wt.earned}/{wt.max}đ
                          </div>
                        </div>
                        <Link
                          href={wt.recommendedLessonId ? `/learn?lesson=${wt.recommendedLessonId}` : '/learn'}
                          className="rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-600"
                        >
                          Vá ngay
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Xem lời giải chi tiết từng bài bên dưới hoặc nộp bài sang Xưởng Viết AI để chấm theo Rubric Sở GD-ĐT TP.HCM.
              </p>
            )}
          </SpotlightCard>
        </div>

        {/* Detailed Solutions Review */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Đáp án &amp; Lời giải chi tiết ({activeExam.questions.length} câu)
          </h3>
          {activeExam.questions.map((q, idx) => {
            const res = report.results[idx]
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      Câu {q.questionOrder}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {q.sectionLabel}
                    </span>
                  </div>
                  {res.isPendingAi ? (
                    <Badge tone="rose">Tự luận · {q.maxScore}đ</Badge>
                  ) : res.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> +{res.earned}/{res.maxScore}đ
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                      <XCircle className="h-4 w-4" /> +{res.earned}/{res.maxScore}đ
                      {res.tfCorrectCount !== undefined && ` (đúng ${res.tfCorrectCount}/4 ý)`}
                    </span>
                  )}
                </div>

                <div className="mt-2.5 text-sm text-slate-900 dark:text-slate-100">
                  <MathText text={q.promptMd} />
                </div>

                <div className="mt-3 space-y-3 rounded-xl bg-emerald-50/60 p-3 text-xs text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-200">
                  {(() => {
                    const solDiag = resolveSolutionDiagramForExamQuestion(q)
                    const coachGuide = buildThayHipCoachForExamQuestion(q)
                    return (
                      <>
                        {solDiag && (
                          <div className="rounded-xl border border-slate-200 bg-white/95 p-2 dark:border-slate-800 dark:bg-slate-900/90">
                            <div className="mb-1 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                              Hình vẽ minh họa lời giải
                            </div>
                            <MathDiagram spec={solDiag} className="border-0 bg-transparent p-1 dark:bg-transparent" />
                          </div>
                        )}
                        <ThayHipSolutionBox guide={coachGuide} compact />
                      </>
                    )
                  })()}
                </div>

                {q.quickTipMd && (
                  <div className="mt-2 rounded-xl bg-amber-50 p-2.5 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    <b>Mẹo &amp; Bẫy:</b> <MathText text={q.quickTipMd} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // ==================== SPLIT-SCREEN ACTIVE EXAM ROOM ====================
  const question = activeExam.questions[currentIdx]
  const currentAns = answers[question.id]
  const answeredCount = activeExam.questions.filter((q) => {
    const a = answers[q.id]
    if (!a) return false
    if (a.questionType === 'MCQ') return a.selectedKey !== null
    if (a.questionType === 'TRUE_FALSE') return Object.keys(a.tfMap).length > 0
    if (a.questionType === 'SHORT_ANSWER') return a.rawText.trim().length > 0
    return a.essayText.trim().length > 0
  }).length

  const toggleFlag = () => {
    setAnswers((prev) => {
      const existing = prev[question.id]
      if (existing) {
        return { ...prev, [question.id]: { ...existing, flagged: !existing.flagged } }
      }
      const empty: StudentAnswer =
        question.questionType === 'MCQ'
          ? { questionType: 'MCQ', selectedKey: null, flagged: true }
          : question.questionType === 'TRUE_FALSE'
            ? { questionType: 'TRUE_FALSE', tfMap: {}, flagged: true }
            : question.questionType === 'SHORT_ANSWER'
              ? { questionType: 'SHORT_ANSWER', rawText: '', flagged: true }
              : { questionType: 'ESSAY', essayText: '', wordCount: 0, handwrittenImageUrls: [], flagged: true }
      return { ...prev, [question.id]: empty }
    })
  }

  return (
    <div className="space-y-4 pb-24 md:pb-8">
      {/* Compact Sticky Exam Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setActiveExamId(null)}
            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            title="Thoát phòng thi"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
              {activeExam.title}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Đã làm {answeredCount}/{activeExam.questions.length} câu
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => exportExamToPrintablePdf(activeExam, 'STUDENT')}
            title="Xuất Đề PDF / Bản In A4"
            className="hidden items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 sm:inline-flex dark:border-slate-700 dark:text-slate-300"
          >
            <Printer className="h-3.5 w-3.5" />
            In PDF A4
          </button>
          <button
            type="button"
            onClick={() => setAntiCheat((v) => !v)}
            className={cn(
              'hidden items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold sm:inline-flex',
              antiCheat
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400',
            )}
          >
            <Lock className="h-3.5 w-3.5" />
            {antiCheat ? `Khóa tab (${tabSwitches})` : 'Khóa tab'}
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-white dark:bg-blue-600">
            <Clock className="h-3.5 w-3.5 text-cyan-300" />
            {formatClock(secondsLeft)}
          </div>

          <button
            type="button"
            onClick={() => setMobileMapOpen(true)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
            aria-label="Mở bản đồ câu hỏi"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>

          <MovingBorderButton onClick={submitExam} className="rounded-xl">
            <span className="px-1 text-xs">Nộp bài</span>
          </MovingBorderButton>
        </div>
      </div>

      {/* Split-Screen Content */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* LEFT PANE: Question & Stimulus */}
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge tone="blue">
                Câu {question.questionOrder}/{activeExam.questions.length}
              </Badge>
              <Badge tone="slate">{question.sectionLabel}</Badge>
              {question.subDiscipline && (
                <Badge tone="emerald">{KHTN_SUB_LABELS[question.subDiscipline]}</Badge>
              )}
              <Badge tone="amber">{question.maxScore}đ</Badge>
            </div>
            <button
              type="button"
              onClick={toggleFlag}
              className={cn(
                'inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-semibold',
                currentAns?.flagged
                  ? 'border-amber-400 bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 text-slate-500 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400',
              )}
            >
              <Flag className="h-3.5 w-3.5" />
              {currentAns?.flagged ? 'Đã gắn cờ' : 'Gắn cờ'}
            </button>
          </div>

          {question.stimulusMd && (
            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 text-sm leading-relaxed text-slate-800 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-200">
              <MathText text={question.stimulusMd} />
            </div>
          )}

          {question.mediaConfig?.type === 'table' && question.mediaConfig.tableData && (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 p-3 dark:border-slate-700">
              {question.mediaConfig.caption && (
                <div className="mb-2 text-xs font-bold text-slate-600 dark:text-slate-400">
                  {question.mediaConfig.caption}
                </div>
              )}
              <table className="w-full text-center text-xs">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    {question.mediaConfig.tableData.headers.map((h) => (
                      <th key={h} className="px-2 py-2 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {question.mediaConfig.tableData.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-t border-slate-200 dark:border-slate-700">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-2 py-2 font-medium">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="text-sm leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
            <MathText text={question.promptMd} />
          </div>

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <Button
              variant="outline"
              size="sm"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft className="h-4 w-4" />
              Câu trước
            </Button>
            <Button
              size="sm"
              disabled={currentIdx === activeExam.questions.length - 1}
              onClick={() =>
                setCurrentIdx((i) => Math.min(activeExam.questions.length - 1, i + 1))
              }
            >
              Câu tiếp
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* RIGHT PANE: Smart Answer Sheet + Desktop Navigator */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Phiếu trả lời thông minh
            </div>

            {/* 1. MCQ */}
            {question.questionType === 'MCQ' && (
              <div className="space-y-2.5">
                {question.options.map((opt) => {
                  const selected =
                    currentAns?.questionType === 'MCQ' && currentAns.selectedKey === opt.key
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [question.id]: {
                            questionType: 'MCQ',
                            selectedKey: opt.key as McqOptionKey,
                            flagged: prev[question.id]?.flagged,
                          },
                        }))
                      }
                      className={cn(
                        'flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left text-sm transition-all',
                        selected
                          ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                          : 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200',
                      )}
                    >
                      <span
                        className={cn(
                          'grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-bold',
                          selected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
                        )}
                      >
                        {opt.key}
                      </span>
                      <MathText text={opt.textMd} />
                    </button>
                  )
                })}
              </div>
            )}

            {/* 2. TRUE / FALSE (Progressive a-b-c-d) */}
            {question.questionType === 'TRUE_FALSE' && (
              <div className="space-y-3">
                <div className="rounded-xl bg-blue-50/70 px-3 py-2 text-[11px] font-medium text-blue-800 dark:bg-blue-950/40 dark:text-blue-300">
                  Chấm lũy tiến: 1 ý = 0.1đ · 2 ý = 0.25đ · 3 ý = 0.5đ · 4 ý = 1.0đ
                </div>
                {question.options.map((opt) => {
                  const val =
                    currentAns?.questionType === 'TRUE_FALSE'
                      ? currentAns.tfMap[opt.key]
                      : undefined
                  const pick = (boolVal: boolean) => {
                    setAnswers((prev) => {
                      const prevMap =
                        prev[question.id]?.questionType === 'TRUE_FALSE'
                          ? (prev[question.id] as Extract<StudentAnswer, { questionType: 'TRUE_FALSE' }>).tfMap
                          : {}
                      return {
                        ...prev,
                        [question.id]: {
                          questionType: 'TRUE_FALSE',
                          tfMap: { ...prevMap, [opt.key]: boolVal },
                          flagged: prev[question.id]?.flagged,
                        },
                      }
                    })
                  }

                  return (
                    <div
                      key={opt.key}
                      className="rounded-2xl border border-slate-200 p-3 dark:border-slate-800"
                    >
                      <div className="text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-200">
                        <b className="mr-1.5 uppercase text-blue-600 dark:text-blue-400">
                          {opt.key})
                        </b>
                        <MathText text={opt.textMd} />
                      </div>
                      <div className="mt-2.5 flex gap-2">
                        <button
                          type="button"
                          onClick={() => pick(true)}
                          className={cn(
                            'flex-1 rounded-xl border py-1.5 text-xs font-bold transition-colors',
                            val === true
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300',
                          )}
                        >
                          Đúng
                        </button>
                        <button
                          type="button"
                          onClick={() => pick(false)}
                          className={cn(
                            'flex-1 rounded-xl border py-1.5 text-xs font-bold transition-colors',
                            val === false
                              ? 'border-rose-600 bg-rose-600 text-white'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300',
                          )}
                        >
                          Sai
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* 3. SHORT ANSWER */}
            {question.questionType === 'SHORT_ANSWER' && (() => {
              const isTextSubject =
                activeExam.subjectCode === 'TIENG_ANH_TH' ||
                activeExam.subjectCode === 'TIENG_ANH_THCS' ||
                activeExam.subjectCode === 'TIENG_ANH_THPT' ||
                activeExam.subjectCode === 'TIENG_VIET'
              return (
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {isTextSubject
                      ? 'Nhập từ / cụm từ / đáp án của con (không phân biệt chữ hoa – thường):'
                      : 'Nhập đáp số (hỗ trợ dấu trừ `-` và dấu phẩy `,` hoặc chấm `.`):'}
                  </label>
                  <input
                    type="text"
                    inputMode={isTextSubject ? 'text' : 'decimal'}
                    value={currentAns?.questionType === 'SHORT_ANSWER' ? currentAns.rawText : ''}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [question.id]: {
                          questionType: 'SHORT_ANSWER',
                          rawText: e.target.value,
                          flagged: prev[question.id]?.flagged,
                        },
                      }))
                    }
                    placeholder={
                      activeExam.subjectCode === 'TIENG_VIET'
                        ? 'Ví dụ: chăm chỉ hoặc hoàn toàn...'
                        : isTextSubject
                          ? 'Ví dụ: environmental hoặc make a decision...'
                          : 'Ví dụ: -2,5 hoặc 1.67'
                    }
                    className={cn(
                      'w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white',
                      !isTextSubject && 'font-mono text-base font-bold',
                    )}
                  />
                  {question.correctAnswer.unit && (
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Đơn vị đề yêu cầu: <b>{question.correctAnswer.unit}</b>
                    </div>
                  )}
                </div>
              )
            })()}

            {/* 4. ESSAY */}
            {question.questionType === 'ESSAY' && (
              <div className="space-y-3">
                <textarea
                  rows={7}
                  value={currentAns?.questionType === 'ESSAY' ? currentAns.essayText : ''}
                  onChange={(e) => {
                    const txt = e.target.value
                    const wc = txt.trim() ? txt.trim().split(/\s+/).length : 0
                    setAnswers((prev) => ({
                      ...prev,
                      [question.id]: {
                        questionType: 'ESSAY',
                        essayText: txt,
                        wordCount: wc,
                        handwrittenImageUrls:
                          prev[question.id]?.questionType === 'ESSAY'
                            ? (prev[question.id] as Extract<StudentAnswer, { questionType: 'ESSAY' }>).handwrittenImageUrls
                            : [],
                        flagged: prev[question.id]?.flagged,
                      },
                    }))
                  }}
                  placeholder="Gõ bài giải / đoạn văn của con tại đây..."
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3.5 text-sm leading-relaxed outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    Số chữ:{' '}
                    <b>
                      {currentAns?.questionType === 'ESSAY' ? currentAns.wordCount : 0}
                    </b>
                    {question.correctAnswer.maxWords ? ` / ~${question.correctAnswer.maxWords} chữ` : ''}
                  </span>
                  <Link
                    href="/writing-lab"
                    className="inline-flex items-center gap-1 font-semibold text-rose-600 hover:underline dark:text-rose-400"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Chấm AI / Chụp ảnh viết tay →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Question Map */}
          <div className="hidden rounded-3xl border border-slate-200 bg-white p-5 lg:block dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Bản đồ câu hỏi ({activeExam.questions.length} câu)</span>
              <span className="text-[11px] font-normal text-slate-500">
                Xanh: Đã làm · Vàng: Gắn cờ
              </span>
            </div>

            {/* Quick Section Jump Pills for Full 120-Question V-ACT Exams */}
            {activeExam.questions.length >= 100 && (
              <div className="mb-3 flex flex-wrap gap-1.5">
                {[
                  { label: 'Tiếng Việt 1–30', start: 0, end: 29 },
                  { label: 'Tiếng Anh 31–60', start: 30, end: 59 },
                  { label: 'Toán 61–90', start: 60, end: 89 },
                  { label: 'Logic & Số liệu 91–102', start: 90, end: 101 },
                  { label: 'Suy luận KH 103–120', start: 102, end: 119 },
                ].map((sec) => {
                  const inSec = currentIdx >= sec.start && currentIdx <= sec.end
                  return (
                    <button
                      key={sec.label}
                      type="button"
                      onClick={() => setCurrentIdx(sec.start)}
                      className={cn(
                        'rounded-lg border px-2 py-1 text-[11px] font-bold transition-colors',
                        inSec
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
                      )}
                    >
                      {sec.label}
                    </button>
                  )
                })}
              </div>
            )}

            <div className="max-h-72 overflow-y-auto pr-1">
              <div className="grid grid-cols-6 gap-2">
                {activeExam.questions.map((q, idx) => {
                  const a = answers[q.id]
                  const done =
                    a &&
                    ((a.questionType === 'MCQ' && a.selectedKey !== null) ||
                      (a.questionType === 'TRUE_FALSE' && Object.keys(a.tfMap).length > 0) ||
                      (a.questionType === 'SHORT_ANSWER' && a.rawText.trim().length > 0) ||
                      (a.questionType === 'ESSAY' && a.essayText.trim().length > 0))
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={cn(
                        'relative grid h-9 place-items-center rounded-xl border text-xs font-bold transition-all',
                        idx === currentIdx
                          ? 'border-blue-600 ring-2 ring-blue-500/30'
                          : 'border-slate-200 dark:border-slate-700',
                        done
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : 'bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
                      )}
                    >
                      {q.questionOrder}
                      {a?.flagged && (
                        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-slate-900" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Question Map Drawer */}
      {mobileMapOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/50 p-3 backdrop-blur-xs lg:hidden">
          <div className="w-full rounded-3xl bg-white p-5 shadow-2xl dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                Chọn nhanh câu hỏi
              </span>
              <button
                type="button"
                onClick={() => setMobileMapOpen(false)}
                className="rounded-xl p-1.5 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-5 gap-2">
                {activeExam.questions.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx)
                      setMobileMapOpen(false)
                    }}
                    className={cn(
                      'h-10 rounded-xl border text-xs font-bold',
                      idx === currentIdx
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
                    )}
                  >
                    {q.questionOrder}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tabSwitches > 0 && (
        <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          Chế độ khóa tab đang bật — đã ghi nhận {tabSwitches} lần rời khỏi phòng thi.
        </div>
      )}
    </div>
  )
}
