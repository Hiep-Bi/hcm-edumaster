'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  Flame,
  Layers,
  Lightbulb,
  ListChecks,
  Loader2,
  PenTool,
  Search,
  Sparkles,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react'
import {
  type EducationLevel,
  type Grade,
  type KhtnSubDiscipline,
  type SubjectCode,
  type TextbookSeries,
  KHTN_SUB_LABELS,
  getCurriculumUnitTerm,
  getEducationLevel,
} from '@/types/domain'
import {
  DIFFICULTY_LABELS,
  type CurriculumChapter,
  type DifficultyTier,
} from '@/types/curriculum'
import { GRADES_BY_LEVEL, getSubjectsForGrade } from '@/lib/curriculum-data'
import {
  filterChapters,
  findLessonInChapters,
  getCurriculumStats,
  loadGradeCurriculum,
  resolveGradeForLessonId,
} from '@/data/curriculum'
import { MathText } from '@/components/math-text'
import { ThayHipClinic, type ThayHipClinicTab } from '@/components/thay-hip-clinic'
import { AnimatedTabs, SpotlightCard } from '@/components/aceternity/ui'
import { Badge, Button } from '@/components/ui/primitives'
import { useStudent } from '@/components/student-provider'
import { cn } from '@/lib/utils'

const DIFFICULTY_TONE: Record<DifficultyTier, 'emerald' | 'blue' | 'violet'> = {
  THONG_HIEU: 'emerald',
  VAN_DUNG: 'blue',
  NANG_CAO: 'violet',
}

function parseNumericToken(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(/,/g, '.')
  if (/^[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    return Number(cleaned)
  }
  const frac = cleaned.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/)
  if (frac) {
    const denom = Number(frac[2])
    if (denom !== 0) return Number(frac[1]) / denom
  }
  return null
}

function isPracticeAnswerCorrect(userInput: string, expected: string): boolean {
  const normText = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/[“”"]/g, "'")
      .replace(/[.!?]+$/g, '')
      .replace(/\s+/g, ' ')
  const uText = normText(userInput)
  const eText = normText(expected)
  if (!uText) return false
  if (uText === eText) return true

  // Numeric/math comparison (strips trailing units only when value begins with a number/sign)
  const stripMath = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/(°|%|cm|km|m|kg|g|ml|l|v|a|w|kj|kwh|hz|s|h|n|pa|mol|atm|k)$/i, '')
  const uMath = stripMath(userInput)
  const eMath = stripMath(expected)
  if (uMath && uMath === eMath) return true
  const uNum = parseNumericToken(uMath)
  const eNum = parseNumericToken(eMath)
  if (uNum !== null && eNum !== null) {
    return Math.abs(uNum - eNum) <= 0.02
  }
  return false
}

export function LearnHubClient() {
  const searchParams = useSearchParams()
  const stats = useMemo(() => getCurriculumStats(), [])
  const {
    activeStudent,
    activeProgress,
    toggleLessonCompleted,
    markPracticeSolved,
  } = useStudent()

  const lessonParam = searchParams.get('lesson') || ''
  const gradeParam = searchParams.get('grade')
  const subjectParam = searchParams.get('subject') as SubjectCode | null
  const clinicParam = searchParams.get('clinic') as ThayHipClinicTab | null
  const [learnView, setLearnView] = useState<'sgk' | 'clinic'>(clinicParam ? 'clinic' : 'sgk')

  useEffect(() => {
    if (clinicParam) {
      setLearnView('clinic')
    } else if (lessonParam || subjectParam) {
      setLearnView('sgk')
    }
    if (subjectParam) {
      setSubject(subjectParam)
    }
  }, [clinicParam, lessonParam, subjectParam])

  const initialGrade = useMemo<Grade>(() => {
    if (lessonParam) {
      const resolved = resolveGradeForLessonId(lessonParam)
      if (resolved) return resolved
    }
    const raw = Number(searchParams.get('grade'))
    if (raw >= 1 && raw <= 12) return raw as Grade
    return activeStudent?.grade ?? 9
  }, [activeStudent?.grade, lessonParam, searchParams])

  const [grade, setGrade] = useState<Grade>(initialGrade)
  const [gradeChapters, setGradeChapters] = useState<CurriculumChapter[]>([])
  const [loadingGrade, setLoadingGrade] = useState(true)

  const [subject, setSubject] = useState<SubjectCode | 'ALL'>(() => {
    const s = searchParams.get('subject') as SubjectCode | null
    return s || 'ALL'
  })
  const [khtnSub, setKhtnSub] = useState<KhtnSubDiscipline | 'ALL'>('ALL')
  const [semester, setSemester] = useState<1 | 2 | 'ALL'>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [book, setBook] = useState<TextbookSeries>(
    searchParams.get('book') === 'CTST' ? 'CTST' : 'KNTT',
  )
  const [selectedLessonId, setSelectedLessonId] = useState<string>(lessonParam)
  const [expandedChapterId, setExpandedChapterId] = useState<string>('')
  const [showAllFeaturedChapters, setShowAllFeaturedChapters] = useState(false)
  const [tab, setTab] = useState<'examples' | 'summary' | 'trick' | 'check'>('examples')
  const [levelFilter, setLevelFilter] = useState<DifficultyTier | 'ALL'>('ALL')
  const [mobileTreeOpen, setMobileTreeOpen] = useState(false)
  const [speakingTerm, setSpeakingTerm] = useState<string | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const completedIds = activeProgress.completedLessonIds

  // Auto-sync to active student's grade when user opens /learn without an explicit ?grade= or ?lesson=
  useEffect(() => {
    if (!lessonParam && !gradeParam && activeStudent) {
      setGrade(activeStudent.grade)
      setBook(activeStudent.textbook)
    }
  }, [activeStudent, gradeParam, lessonParam])

  // Interactive practice box state (per practice problem ID)
  const [practiceInputs, setPracticeInputs] = useState<Record<string, string>>({})
  const [practiceStatus, setPracticeStatus] = useState<Record<string, 'correct' | 'wrong'>>({})
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({})
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({})

  // Lazy-load the selected grade's full SGK curriculum chunk
  useEffect(() => {
    let cancelled = false
    setLoadingGrade(true)
    loadGradeCurriculum(grade).then((loaded) => {
      if (cancelled) return
      setGradeChapters(loaded)
      setLoadingGrade(false)
      if (lessonParam) {
        const match = findLessonInChapters(loaded, lessonParam)
        if (match) {
          setSubject(match.chapter.subjectCode)
          setSelectedLessonId(match.lesson.id)
          setExpandedChapterId(match.chapter.id)
          return
        }
      }
      if (loaded[0]) {
        setExpandedChapterId((prev) =>
          loaded.some((c) => c.id === prev) ? prev : loaded[0].id,
        )
      }
    })
    return () => {
      cancelled = true
    }
  }, [grade, lessonParam])

  const toggleCompleted = (lessonId: string) => {
    toggleLessonCompleted(lessonId)
  }

  const gradeSubjects = useMemo(() => getSubjectsForGrade(grade), [grade])

  const chapters = useMemo(
    () =>
      filterChapters(gradeChapters, {
        subjectCode: subject,
        subDiscipline: khtnSub,
        semester,
        query: searchQuery,
      }),
    [gradeChapters, subject, khtnSub, semester, searchQuery],
  )

  const activeEntry = useMemo(() => {
    for (const ch of chapters) {
      const found = ch.lessons.find((l) => l.id === selectedLessonId)
      if (found) return { chapter: ch, lesson: found }
    }
    const firstCh = chapters[0]
    if (firstCh && firstCh.lessons[0]) {
      return { chapter: firstCh, lesson: firstCh.lessons[0] }
    }
    return null
  }, [chapters, selectedLessonId])

  const filteredProblemTypes = useMemo(() => {
    if (!activeEntry) return []
    if (levelFilter === 'ALL') return activeEntry.lesson.problemTypes
    return activeEntry.lesson.problemTypes.filter((pt) => pt.level === levelFilter)
  }, [activeEntry, levelFilter])

  const levelCounts = useMemo(() => {
    const counts: Record<DifficultyTier, number> = {
      THONG_HIEU: 0,
      VAN_DUNG: 0,
      NANG_CAO: 0,
    }
    if (!activeEntry) return counts
    for (const pt of activeEntry.lesson.problemTypes) {
      counts[pt.level] += 1
    }
    return counts
  }, [activeEntry])

  const handleGradeChange = (nextGrade: Grade) => {
    setGrade(nextGrade)
    setSubject('ALL')
    setKhtnSub('ALL')
    setSemester('ALL')
    setSearchQuery('')
    setSelectedLessonId('')
    setExpandedChapterId('')
    setLevelFilter('ALL')
    setAnswers({})
  }

  const handleCheckPractice = (practiceId: string, expectedAnswer: string) => {
    const val = practiceInputs[practiceId] || ''
    const ok = isPracticeAnswerCorrect(val, expectedAnswer)
    setPracticeStatus((prev) => ({ ...prev, [practiceId]: ok ? 'correct' : 'wrong' }))
    if (ok) {
      markPracticeSolved(practiceId)
    }
  }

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

  const isDone = activeEntry ? completedIds.includes(activeEntry.lesson.id) : false
  const currentLevel: EducationLevel = getEducationLevel(grade)
  const gradeUnitTerm = getCurriculumUnitTerm(grade, subject)
  const unitPluralLabel =
    grade <= 5
      ? subject === 'TIENG_VIET'
        ? 'chủ điểm'
        : subject === 'TIENG_ANH_TH'
          ? 'cụm Unit'
          : subject === 'TOAN_TH'
            ? 'chủ đề'
            : 'chủ đề / chủ điểm'
      : subject === 'NGU_VAN_THCS' || subject === 'NGU_VAN_THPT'
        ? 'bài học lớn'
        : subject === 'TIENG_ANH_THCS' || subject === 'TIENG_ANH_THPT'
          ? 'cụm Unit'
          : 'chương'
  const effectiveExpandedId =
    expandedChapterId && chapters.some((c) => c.id === expandedChapterId)
      ? expandedChapterId
      : activeEntry?.chapter.id || chapters[0]?.id || ''

  return (
    <div className="space-y-5 pb-24 md:pb-8">
      {/* Compact Header & Clean 2-Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
            Học Lý Thuyết · Lớp {grade}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {stats.chapters} chuyên đề &amp; chủ đề · {stats.lessons} bài học SGK {book} · {stats.practiceItems.toLocaleString('vi-VN')} bài thực hành
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <AnimatedTabs
            layoutId="learn-mode-tabs"
            activeTab={learnView}
            onChange={setLearnView}
            tabs={[
              { id: 'sgk', label: 'Chương trình SGK', icon: <BookOpen className="h-3.5 w-3.5" /> },
              { id: 'clinic', label: 'Phương pháp Thầy Hịp (6 môn)', icon: <Layers className="h-3.5 w-3.5" /> },
            ]}
          />
          {learnView === 'sgk' && (
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setBook('KNTT')}
                className={cn(
                  'rounded-lg px-3 py-1.5 font-semibold',
                  book === 'KNTT'
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-slate-800 dark:text-white'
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
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-500',
                )}
              >
                CTST TP.HCM
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mode 2: Signature Thầy Hịp 6-Subject Interactive Clinic */}
      {learnView === 'clinic' ? (
        <ThayHipClinic
          initialTab={
            clinicParam ||
            (subject === 'VAT_LI_THPT' || (subject === 'KHTN' && khtnSub === 'VAT_LI')
              ? 'vat_li'
              : subject === 'HOA_HOC_THPT' || (subject === 'KHTN' && khtnSub === 'HOA_HOC')
                ? 'hoa_hoc'
                : subject === 'SINH_HOC_THPT' || (subject === 'KHTN' && khtnSub === 'SINH_HOC')
                  ? 'sinh_hoc'
                  : subject === 'NGU_VAN_THCS' || subject === 'NGU_VAN_THPT' || subject === 'TIENG_VIET'
                    ? 'van'
                    : subject === 'TIENG_ANH_TH' || subject === 'TIENG_ANH_THCS' || subject === 'TIENG_ANH_THPT'
                      ? 'anh'
                      : 'toan')
          }
        />
      ) : (
        <>
      {/* Filter Bar: 3 Levels (Lớp 1-12) + Subjects + Semester (HK1/HK2) + Instant Search */}
      <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        {/* Level Switcher + Grade pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="mr-1 inline-flex items-center gap-0.5 rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-xs dark:border-slate-800 dark:bg-slate-950">
              {(
                [
                  { id: 'TIEU_HOC', label: 'Tiểu học', defaultGrade: 5 as Grade },
                  { id: 'THCS', label: 'THCS', defaultGrade: 9 as Grade },
                  { id: 'THPT', label: 'THPT', defaultGrade: 12 as Grade },
                ] as const
              ).map((lv) => (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => handleGradeChange(lv.defaultGrade)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all',
                    currentLevel === lv.id
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                  )}
                >
                  {lv.label}
                </button>
              ))}
            </div>
            {GRADES_BY_LEVEL[currentLevel].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleGradeChange(g)}
                className={cn(
                  'rounded-xl px-3 py-1.5 text-xs font-bold transition-all',
                  grade === g
                    ? 'bg-slate-950 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300',
                )}
              >
                Lớp {g}
              </button>
            ))}
          </div>

          {/* Semester Filter (HK1 / HK2) */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs dark:border-slate-800 dark:bg-slate-950">
            {(['ALL', 1, 2] as const).map((sem) => (
              <button
                key={String(sem)}
                type="button"
                onClick={() => {
                  setSemester(sem)
                  setSelectedLessonId('')
                }}
                className={cn(
                  'rounded-lg px-2.5 py-1 font-semibold transition-all',
                  semester === sem
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                )}
              >
                {sem === 'ALL' ? 'Cả năm' : `HK${sem}`}
              </button>
            ))}
          </div>
        </div>

        {/* Subject pills + Search Box */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-bold text-slate-500 dark:text-slate-400">Môn:</span>
            <button
              type="button"
              onClick={() => {
                setSubject('ALL')
                setKhtnSub('ALL')
                setSelectedLessonId('')
                setLevelFilter('ALL')
              }}
              className={cn(
                'rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                subject === 'ALL'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300',
              )}
            >
              Tất cả ({gradeChapters.length} {unitPluralLabel})
            </button>
            {gradeSubjects.map((s) => (
              <button
                key={s.code}
                type="button"
                onClick={() => {
                  setSubject(s.code)
                  setKhtnSub('ALL')
                  setSelectedLessonId('')
                  setLevelFilter('ALL')
                }}
                className={cn(
                  'rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                  subject === s.code
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300',
                )}
              >
                {s.shortName}
              </button>
            ))}

            {subject === 'KHTN' && (
              <div className="ml-1 flex flex-wrap gap-1">
                {(['ALL', 'VAT_LI', 'HOA_HOC', 'SINH_HOC'] as const).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setKhtnSub(sub)
                      setSelectedLessonId('')
                      setLevelFilter('ALL')
                    }}
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[11px] font-semibold',
                      khtnSub === sub
                        ? 'bg-teal-600 text-white'
                        : 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
                    )}
                  >
                    {sub === 'ALL' ? 'Lí · Hóa · Sinh' : KHTN_SUB_LABELS[sub]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                grade <= 5
                  ? 'Tìm chủ đề, chủ điểm, Unit, bài học...'
                  : 'Tìm chương, bài, dạng bài...'
              }
              className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50 pr-8 pl-8 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Xóa tìm kiếm"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Compact 1-Line Chuyên Đề / Chủ Đề Quick-Jump Strip */}
      {!loadingGrade && chapters.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="shrink-0 text-[11px] font-bold text-slate-400">
            {grade <= 5 ? `${gradeUnitTerm.singular}:` : 'Chuyên đề:'}
          </span>
          {chapters.map((ch) => {
            const active = activeEntry?.chapter.id === ch.id
            const chUnit = getCurriculumUnitTerm(ch.grade, ch.subjectCode)
            const rawTitle = (book === 'KNTT' ? ch.titleKntt : ch.titleCtst) || ''
            const hasInlineUnit = /^Units?\s*[\d–-]+/i.test(rawTitle)
            const cleanStripTitle = rawTitle
              .replace(/^(?:Chương|Chủ đề|Chủ điểm|Bài(?:\s+học)?)\s*\d+[:.\s-]*/i, '')
              .slice(0, 36)
            return (
              <button
                key={`feat-${ch.id}`}
                type="button"
                onClick={() => {
                  setExpandedChapterId(ch.id)
                  if (ch.lessons[0]) setSelectedLessonId(ch.lessons[0].id)
                  setLevelFilter('ALL')
                  setAnswers({})
                }}
                className={cn(
                  'shrink-0 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-all',
                  active
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200',
                )}
              >
                {book === 'KNTT' && !hasInlineUnit ? `${chUnit.shortPrefix} ${ch.chapterNumber}: ` : ''}
                {cleanStripTitle}
              </button>
            )
          })}
        </div>
      )}

      {/* Main 2-Column Layout: Collapsible Chapter Accordion Tree + Active Lesson Stage */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Mobile Collapsible Chapter Picker */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileTreeOpen((o) => !o)}
            className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-600" />
              Mục lục Lớp {grade} ({chapters.length} {unitPluralLabel} phù hợp)
            </span>
            {mobileTreeOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Left Sidebar: Scrollable Collapsible Chapter -> Lesson Tree */}
        <aside
          className={cn(
            'space-y-2 lg:col-span-4 lg:block lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto lg:pr-1',
            mobileTreeOpen ? 'block' : 'hidden',
          )}
        >
          {loadingGrade ? (
            <div className="flex items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-white p-8 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
              Đang tải đủ mục lục SGK Lớp {grade}...
            </div>
          ) : chapters.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              Không tìm thấy {unitPluralLabel} phù hợp từ khóa <b>&ldquo;{searchQuery}&rdquo;</b>.
            </div>
          ) : (
            chapters.map((ch) => {
              const isExpanded = searchQuery.trim().length > 0 || effectiveExpandedId === ch.id
              const hasActiveLesson = activeEntry?.chapter.id === ch.id
              const chUnit = getCurriculumUnitTerm(ch.grade, ch.subjectCode)
              return (
                <div
                  key={ch.id}
                  className={cn(
                    'rounded-2xl border bg-white transition-all dark:bg-slate-900',
                    hasActiveLesson
                      ? 'border-blue-400/80 shadow-xs dark:border-blue-500/50'
                      : 'border-slate-200 dark:border-slate-800',
                  )}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedChapterId((prev) => (prev === ch.id ? '' : ch.id))
                    }
                    className="flex w-full items-start justify-between gap-2 p-3.5 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-blue-600 dark:text-blue-400">
                          {book === 'KNTT' ? `${chUnit.shortPrefix} ${ch.chapterNumber}` : ch.ctstRef}
                        </span>
                        {ch.semester && (
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[9.5px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            HK{ch.semester}
                          </span>
                        )}
                        {ch.subDiscipline && (
                          <Badge tone="emerald">{KHTN_SUB_LABELS[ch.subDiscipline]}</Badge>
                        )}
                      </div>
                      <div className="mt-1 text-xs font-bold leading-snug text-slate-900 dark:text-white">
                        <MathText text={book === 'KNTT' ? ch.titleKntt : ch.titleCtst} />
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="space-y-1.5 border-t border-slate-100 px-3 pb-3 pt-2.5 dark:border-slate-800">
                      {ch.lessons.map((les) => {
                        const active = activeEntry?.lesson.id === les.id
                        const finished = completedIds.includes(les.id)
                        const pracCount = les.problemTypes.reduce(
                          (acc, pt) => acc + pt.practiceItems.length,
                          0,
                        )
                        return (
                          <button
                            key={les.id}
                            type="button"
                            onClick={() => {
                              setSelectedLessonId(les.id)
                              setExpandedChapterId(ch.id)
                              setLevelFilter('ALL')
                              setAnswers({})
                              setMobileTreeOpen(false)
                            }}
                            className={cn(
                              'flex w-full items-start justify-between gap-2 rounded-xl border p-2.5 text-left text-xs transition-all',
                              active
                                ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                                : 'border-slate-200/70 bg-slate-50/70 text-slate-700 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300',
                            )}
                          >
                            <div className="min-w-0">
                              <div className="line-clamp-2 leading-snug">
                                <MathText
                                  text={book === 'KNTT' ? les.titleKntt : les.titleCtst}
                                />
                              </div>
                              <div className="mt-1 text-[10.5px] text-slate-500 dark:text-slate-400">
                                {les.problemTypes.length} dạng · {pracCount} bài tập
                              </div>
                            </div>
                            {finished && (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            )}
                          </button>
                        )
                      })}
                      <Link
                        href={`/exam?slug=test-${ch.id}`}
                        className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/80 px-3 py-2 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-600 hover:text-white dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-600 dark:hover:text-white"
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        {chUnit.testPrefix} {ch.chapterNumber} →
                      </Link>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </aside>

        {/* Right Stage: Active Lesson with 4 Tabs */}
        <div className="lg:col-span-8">
          {loadingGrade ? (
            <div className="flex min-h-[320px] items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-white p-8 text-sm font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
              Đang tải bài học SGK Lớp {grade}...
            </div>
          ) : activeEntry ? (
            <SpotlightCard className="p-5 sm:p-6">
              {/* Lesson Title + Progress Toggle */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone="blue">Lớp {activeEntry.chapter.grade}</Badge>
                    {activeEntry.chapter.semester && (
                      <Badge tone="amber">Học kì {activeEntry.chapter.semester}</Badge>
                    )}
                    <Badge tone="slate">
                      {book === 'KNTT'
                        ? `KNTT · ${getCurriculumUnitTerm(activeEntry.chapter.grade, activeEntry.chapter.subjectCode).shortPrefix} ${activeEntry.chapter.chapterNumber}`
                        : activeEntry.chapter.ctstRef}
                    </Badge>
                    {activeEntry.chapter.subDiscipline && (
                      <Badge tone="emerald">
                        {KHTN_SUB_LABELS[activeEntry.chapter.subDiscipline]}
                      </Badge>
                    )}
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {activeEntry.lesson.estimatedMinutes} phút
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                    <MathText
                      text={
                        book === 'KNTT'
                          ? activeEntry.lesson.titleKntt
                          : activeEntry.lesson.titleCtst
                      }
                    />
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/exam?slug=test-${activeEntry.chapter.id}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-blue-700"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    Kiểm tra {getCurriculumUnitTerm(activeEntry.chapter.grade, activeEntry.chapter.subjectCode).singular} {activeEntry.chapter.chapterNumber}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleCompleted(activeEntry.lesson.id)}
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors',
                      isDone
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                    )}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isDone ? 'Đã học xong ✓' : 'Đánh dấu đã học'}
                  </button>
                </div>
              </div>

              {/* 4 Aceternity Tabs */}
              <div className="mt-4">
                <AnimatedTabs
                  layoutId="lesson-detail-tabs"
                  activeTab={tab}
                  onChange={setTab}
                  tabs={[
                    {
                      id: 'examples',
                      label: 'Dạng bài & Luyện tập',
                      icon: <ListChecks className="h-3.5 w-3.5 text-blue-500" />,
                      badge: activeEntry.lesson.problemTypes.length,
                    },
                    {
                      id: 'summary',
                      label: 'Kiến thức 3p',
                      icon: <BookOpen className="h-3.5 w-3.5" />,
                    },
                    {
                      id: 'trick',
                      label: 'Mẹo 45s & Bẫy',
                      icon: <Flame className="h-3.5 w-3.5 text-amber-500" />,
                    },
                    {
                      id: 'check',
                      label: 'Trắc nghiệm nhanh',
                      icon: <Sparkles className="h-3.5 w-3.5 text-emerald-500" />,
                    },
                  ]}
                />
              </div>

              {/* TAB 1 (DEFAULT): DẠNG BÀI (THÔNG HIỂU -> NÂNG CAO) + VÍ DỤ MẪU + BÀI LUYỆN TẬP */}
              {tab === 'examples' && (
                <div className="mt-5 space-y-4">
                  {/* Difficulty Filter Bar */}
                  <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-2.5 dark:border-slate-800 dark:bg-slate-950/50">
                    <span className="px-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      Mức độ:
                    </span>
                    <button
                      type="button"
                      onClick={() => setLevelFilter('ALL')}
                      className={cn(
                        'rounded-xl px-2.5 py-1 text-xs font-semibold transition-all',
                        levelFilter === 'ALL'
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300',
                      )}
                    >
                      Tất cả ({activeEntry.lesson.problemTypes.length})
                    </button>
                    {(['THONG_HIEU', 'VAN_DUNG', 'NANG_CAO'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setLevelFilter(lvl)}
                        className={cn(
                          'rounded-xl px-2.5 py-1 text-xs font-semibold transition-all',
                          levelFilter === lvl
                            ? lvl === 'THONG_HIEU'
                              ? 'bg-emerald-600 text-white'
                              : lvl === 'VAN_DUNG'
                                ? 'bg-blue-600 text-white'
                                : 'bg-violet-600 text-white'
                            : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300',
                        )}
                      >
                        {DIFFICULTY_LABELS[lvl]} ({levelCounts[lvl]})
                      </button>
                    ))}
                  </div>

                  {filteredProblemTypes.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      Bài này chưa có dạng bài riêng ở mức <b>{levelFilter !== 'ALL' ? DIFFICULTY_LABELS[levelFilter] : ''}</b>. Bấm <b>Tất cả</b> để xem toàn bộ dạng bài nhé!
                    </div>
                  ) : (
                    filteredProblemTypes.map((pt) => (
                      <div
                        key={pt.id}
                        className="rounded-3xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/50"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone={DIFFICULTY_TONE[pt.level]}>
                            {DIFFICULTY_LABELS[pt.level]}
                          </Badge>
                          <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                            <MathText text={pt.typeName} />
                          </h3>
                        </div>

                        {/* Method Steps */}
                        <div className="mt-3 rounded-2xl bg-white p-3.5 text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                          <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                            Phương pháp giải nhanh
                          </div>
                          <ul className="space-y-1">
                            {pt.methodSteps.map((step, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="font-bold text-blue-600">{i + 1}.</span>
                                <MathText text={step} />
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Sample Problem */}
                        <div className="mt-3 rounded-2xl border border-blue-200/80 bg-blue-50/50 p-3.5 text-sm text-slate-900 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-slate-100">
                          <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                            Ví dụ mẫu
                          </div>
                          <MathText text={pt.examplePromptMd} />
                        </div>

                        {/* Step-by-step Worked Solution */}
                        <div className="mt-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-3.5 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-100">
                          <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            Lời giải mẫu chuẩn barem
                          </div>
                          <MathText text={pt.exampleSolutionMd} />
                        </div>

                        {/* Interactive Practice Exercises for this Problem Type */}
                        {pt.practiceItems.length > 0 && (
                          <div className="mt-4 space-y-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                            <div className="flex flex-wrap items-center justify-between gap-1">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                                <PenTool className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                                Bài luyện tập tự giải ({pt.practiceItems.length} bài)
                              </span>
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                Tự làm rồi mới mở lời giải nhé!
                              </span>
                            </div>

                            {pt.practiceItems.map((item, pIdx) => {
                              const status = practiceStatus[item.id]
                              const showHint = !!openHints[item.id]
                              const showSol = !!openSolutions[item.id]
                              return (
                                <div
                                  key={item.id}
                                  className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                                        Bài tập {pIdx + 1}
                                      </span>
                                      <Badge tone={DIFFICULTY_TONE[item.level]}>
                                        {DIFFICULTY_LABELS[item.level]}
                                      </Badge>
                                    </div>
                                    {status === 'correct' && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        Chính xác!
                                      </span>
                                    )}
                                  </div>

                                  <div className="mt-2 text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-200">
                                    <MathText text={item.promptMd} />
                                  </div>

                                  {item.expectedAnswer && (
                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                      <input
                                        type="text"
                                        value={practiceInputs[item.id] || ''}
                                        onChange={(e) => {
                                          const val = e.target.value
                                          setPracticeInputs((prev) => ({ ...prev, [item.id]: val }))
                                          if (practiceStatus[item.id]) {
                                            setPracticeStatus((prev) => {
                                              const next = { ...prev }
                                              delete next[item.id]
                                              return next
                                            })
                                          }
                                        }}
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter' && item.expectedAnswer) {
                                            handleCheckPractice(item.id, item.expectedAnswer)
                                          }
                                        }}
                                        placeholder="Nhập đáp số để kiểm tra nhanh..."
                                        className="h-8 min-w-[180px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                                      />
                                      <Button
                                        type="button"
                                        size="sm"
                                        onClick={() =>
                                          handleCheckPractice(item.id, item.expectedAnswer!)
                                        }
                                      >
                                        Kiểm tra
                                      </Button>
                                    </div>
                                  )}

                                  {status === 'wrong' && (
                                    <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                                      <XCircle className="h-3.5 w-3.5" />
                                      Chưa khớp đáp số — thử bấm Gợi ý hoặc Xem lời giải chi tiết nhé!
                                    </div>
                                  )}

                                  <div className="mt-3 flex flex-wrap items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenHints((prev) => ({
                                          ...prev,
                                          [item.id]: !prev[item.id],
                                        }))
                                      }
                                      className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1 text-[11px] font-semibold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"
                                    >
                                      <Lightbulb className="h-3.5 w-3.5" />
                                      {showHint ? 'Ẩn gợi ý' : 'Gợi ý'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenSolutions((prev) => ({
                                          ...prev,
                                          [item.id]: !prev[item.id],
                                        }))
                                      }
                                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                                    >
                                      {showSol ? (
                                        <EyeOff className="h-3.5 w-3.5" />
                                      ) : (
                                        <Eye className="h-3.5 w-3.5" />
                                      )}
                                      {showSol ? 'Ẩn lời giải' : 'Xem lời giải chi tiết'}
                                    </button>
                                  </div>

                                  {showHint && (
                                    <div className="mt-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
                                      <span className="font-bold">Gợi ý: </span>
                                      <MathText text={item.hintMd} />
                                    </div>
                                  )}

                                  {showSol && (
                                    <div className="mt-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-100">
                                      <div className="mb-1 text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                                        Lời giải chi tiết
                                      </div>
                                      <MathText text={item.solutionMd} />
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TAB 2: KIẾN THỨC CỐT LÕI 3 PHÚT + IUPAC AUDIO */}
              {tab === 'summary' && (
                <div className="mt-5 space-y-5">
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {activeEntry.lesson.formulas.map((f) => (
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
                        <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                          {f.note}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {activeEntry.lesson.summaryBullets.map((b, i) => (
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

                  {activeEntry.lesson.iupacTerms && activeEntry.lesson.iupacTerms.length > 0 && (
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                      <div className="mb-3 flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                        <Volume2 className="h-4 w-4" />
                        Bấm để nghe phát âm chuẩn Danh pháp IUPAC (en-US)
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {activeEntry.lesson.iupacTerms.map((item) => (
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

              {/* TAB 3: MẸO 45S VS CÁCH THƯỜNG + BẪY ĐỀ */}
              {tab === 'trick' && (
                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="amber">{activeEntry.lesson.trick.tag}</Badge>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      <MathText text={activeEntry.lesson.trick.title} />
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-3xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase text-rose-700 dark:text-rose-300">
                          Cách thường
                        </span>
                        <Badge tone="rose">{activeEntry.lesson.trick.standardTime}</Badge>
                      </div>
                      <div className="mt-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                        <MathText text={activeEntry.lesson.trick.standardMd} />
                      </div>
                    </div>

                    <div className="rounded-3xl border-2 border-emerald-500 bg-emerald-50/60 p-4 dark:bg-emerald-950/35">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">
                          <Zap className="h-3.5 w-3.5" />
                          Mẹo đỉnh cao
                        </span>
                        <Badge tone="emerald">{activeEntry.lesson.trick.proTime}</Badge>
                      </div>
                      <div className="mt-2.5 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                        <MathText text={activeEntry.lesson.trick.proMd} />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/35">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      Bẫy hay làm mất điểm oan
                    </div>
                    <ul className="space-y-1 text-xs text-amber-950 sm:text-sm dark:text-amber-100">
                      {activeEntry.lesson.trick.traps.map((t, i) => (
                        <li key={i}>
                          • <MathText text={t} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* TAB 4: TRẮC NGHIỆM NHANH */}
              {tab === 'check' && (
                <div className="mt-5 space-y-4">
                  {activeEntry.lesson.quickChecks.map((qc, idx) => {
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
                            <b>Giải thích:</b> <MathText text={qc.explainMd} />
                          </div>
                        )}
                      </div>
                    )
                  })}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleCompleted(activeEntry.lesson.id)}
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      {isDone ? 'Đã hoàn thành bài này' : 'Đánh dấu đã học xong'}
                    </Button>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/practice?grade=${grade}`}>
                        <Button variant="outline" size="sm">
                          <Layers className="h-4 w-4" />
                          Luyện tập Lớp {grade}
                        </Button>
                      </Link>
                      <Link href={`/exam?grade=${grade}`}>
                        <Button size="sm">
                          <ClipboardCheck className="h-4 w-4" />
                          Thi thử Lớp {grade} →
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </SpotlightCard>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              Không tìm thấy bài học phù hợp bộ lọc.
            </div>
          )}
        </div>
      </div>
        </>
      )}
    </div>
  )
}
