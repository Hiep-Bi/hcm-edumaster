'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Box,
  Calendar,
  ClipboardCheck,
  Database,
  Flame,
  PenTool,
  Sparkles,
  Users,
  Zap,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import {
  type ExamPreset,
  type Grade,
  type TextbookSeries,
  EDUCATION_LEVEL_LABELS,
  KHTN_SUB_LABELS,
  getEducationLevel,
} from '@/types/domain'
import {
  GRADES_BY_LEVEL,
  getRecommendedPresetForGrade,
  getSubjectsForGrade,
} from '@/lib/curriculum-data'
import {
  EXAM_PRESET_BLUEPRINTS,
  HCM_TS10_2027_COGNITIVE_RATIOS,
  HCM_TS10_2027_SCHEDULE,
} from '@/lib/exam-presets'
import {
  BackgroundDotAura,
  BentoGrid,
  MovingBorderButton,
  SpotlightCard,
} from '@/components/aceternity/ui'
import { Badge } from '@/components/ui/primitives'
import { useStudent } from '@/components/student-provider'
import { calculateStudentXp } from '@/data/student-accounts'
import { cn } from '@/lib/utils'

const PRESETS: Array<{ id: ExamPreset; label: string; tag: string; examSlug: string }> = [
  { id: 'HCM_GRADE_10_2027', label: 'Vào 10 TP.HCM', tag: 'Toán · Văn · Anh (CV 14084)', examSlug: 'tieng-anh-ts10-hcm-2027' },
  { id: 'THPT_2027', label: 'TN THPT 2027', tag: 'Đúng/Sai lũy tiến', examSlug: 'toan-thpt-2027' },
  { id: 'PERIODIC_7991', label: 'Tiểu học & CV 7991', tag: 'Lớp 1–12 · Đề Lớp 5 & 9', examSlug: 'toan-lop5-vao6-hcm' },
  { id: 'VACT_HCM', label: 'ĐGNL V-ACT', tag: 'Thang 1200 · IRT', examSlug: 'vact-hcm-mini-20' },
]

export function DashboardClient() {
  const { activeStudent, activeProgress } = useStudent()
  const [grade, setGrade] = useState<Grade>(9)
  const [textbook, setTextbook] = useState<TextbookSeries>('KNTT')
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [showMatrix, setShowMatrix] = useState(false)
  const [cvTab, setCvTab] = useState<'schedule' | 'toan' | 'van' | 'anh'>('schedule')

  useEffect(() => {
    if (activeStudent) {
      setGrade(activeStudent.grade)
      setTextbook(activeStudent.textbook)
    }
  }, [activeStudent])

  const level = getEducationLevel(grade)
  const subjects = useMemo(() => getSubjectsForGrade(grade), [grade])
  const recommendedPreset = getRecommendedPresetForGrade(grade)
  const recBlueprint = EXAM_PRESET_BLUEPRINTS[recommendedPreset]

  return (
    <div className="space-y-7 pb-20 md:pb-6">
      {/* 1. AIRY ACETERNITY HERO — SIMPLE 3-SECOND START FOR STUDENTS */}
      <BackgroundDotAura className="p-6 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/70 dark:text-blue-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Đủ 12 Khối (Lớp 1–12) · Tiểu học · THCS · THPT · Chuẩn TP.HCM 2027
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
          >
            Học nhanh 3 phút.{' '}
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
              Thi chuẩn đề thật.
            </span>
          </motion.h1>

          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            {activeStudent ? (
              <>
                Chào <b>{activeStudent.avatar} {activeStudent.displayName} (Lớp {activeStudent.grade})</b> ·{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {calculateStudentXp(activeProgress)} XP
                </span>{' '}
                · {activeStudent.goalNote}.
              </>
            ) : (
              'Chọn tài khoản học trò hoặc chọn lớp bên dưới để học mẹo giải nhanh, luyện 2.900+ bài tập tự chấm và thi thử chuẩn thật.'
            )}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/accounts"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-bold text-blue-700 shadow-xs transition-colors hover:bg-blue-50 dark:border-blue-900 dark:bg-slate-900 dark:text-blue-300 dark:hover:bg-blue-950/60"
            >
              <Users className="h-3.5 w-3.5" />
              {activeStudent
                ? `Hồ sơ ${activeStudent.displayName} · Đăng xuất`
                : 'Đăng nhập tài khoản học sinh'}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {/* 3-Level Education Switcher + Grade Pills (Lớp 1 -> 12) */}
          <div className="mt-6 flex flex-col items-center gap-2.5">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white/80 p-1 text-xs dark:border-slate-800 dark:bg-slate-900/90">
              {(
                [
                  { id: 'TIEU_HOC', label: 'Tiểu học (1–5)', defaultGrade: 5 as Grade },
                  { id: 'THCS', label: 'THCS (6–9)', defaultGrade: 9 as Grade },
                  { id: 'THPT', label: 'THPT (10–12)', defaultGrade: 12 as Grade },
                ] as const
              ).map((lv) => {
                const active = level === lv.id
                return (
                  <button
                    key={lv.id}
                    type="button"
                    onClick={() => setGrade(lv.defaultGrade)}
                    className={cn(
                      'rounded-xl px-3.5 py-1.5 font-bold transition-all',
                      active
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                    )}
                  >
                    {lv.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {GRADES_BY_LEVEL[level].map((g) => {
                const active = grade === g
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    className={cn(
                      'relative rounded-2xl px-4 py-2 text-xs font-bold transition-all sm:text-sm',
                      active
                        ? 'bg-slate-950 text-white shadow-md dark:bg-blue-600'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
                    )}
                  >
                    Lớp {g}
                    {(g === 5 || g === 9 || g === 12) && (
                      <span className="ml-1.5 rounded-full bg-rose-500 px-1.5 py-0.2 text-[9px] text-white">
                        {g === 5 ? 'Vào 6' : g === 9 ? 'Vào 10' : 'ĐH'}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Compact Textbook Switcher + 2 Clear CTAs */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setTextbook('KNTT')}
                className={cn(
                  'rounded-lg px-3 py-1 font-semibold transition-all',
                  textbook === 'KNTT'
                    ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-800 dark:text-blue-300'
                    : 'text-slate-500 dark:text-slate-400',
                )}
              >
                SGK KNTT
              </button>
              <button
                type="button"
                onClick={() => setTextbook('CTST')}
                className={cn(
                  'rounded-lg px-3 py-1 font-semibold transition-all',
                  textbook === 'CTST'
                    ? 'bg-white text-rose-600 shadow-xs dark:bg-slate-800 dark:text-rose-300'
                    : 'text-slate-500 dark:text-slate-400',
                )}
              >
                CTST TP.HCM
              </button>
            </div>

            <Link href="/exam">
              <MovingBorderButton>
                <ClipboardCheck className="h-4 w-4 text-cyan-400" />
                Vào Phòng Thi Ngay
                <ArrowRight className="h-4 w-4" />
              </MovingBorderButton>
            </Link>

            <Link
              href={`/learn?grade=${grade}&book=${textbook}&clinic=toan`}
              className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 to-amber-50 px-5 py-2.5 text-sm font-bold text-rose-900 transition-colors hover:from-rose-100 hover:to-amber-100 dark:border-rose-900 dark:from-rose-950/60 dark:to-amber-950/50 dark:text-rose-200"
            >
              <Zap className="h-4 w-4 text-amber-500" />
              Học lý thuyết &amp; Bí Kíp 6 Môn Thầy Hịp
            </Link>

            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 px-5 py-2.5 text-sm font-bold text-amber-900 transition-colors hover:from-amber-100 hover:to-orange-100 dark:border-amber-800 dark:from-amber-950/70 dark:to-orange-950/60 dark:text-amber-200"
            >
              <Flame className="h-4 w-4 text-orange-500" />
              Luyện 12.360 Bài Đa Môn
            </Link>

            <Link
              href="/lab"
              className="inline-flex items-center gap-2 rounded-2xl border border-cyan-300 bg-gradient-to-r from-cyan-50 to-blue-50 px-5 py-2.5 text-sm font-bold text-cyan-900 transition-colors hover:from-cyan-100 hover:to-blue-100 dark:border-cyan-800 dark:from-cyan-950/70 dark:to-blue-950/60 dark:text-cyan-200"
            >
              <Box className="h-4 w-4 text-cyan-600" />
              Siêu Phòng Lab 6 Khu (3D · IR · Sóng)
            </Link>
          </div>
        </div>
      </BackgroundDotAura>

      {/* FEATURED BANNER — MASTER PRACTICE ARENA 7,890 PROBLEMS FOR ALL 12 GRADES + 3D LAB */}
      <Link href="/practice" className="block">
        <SpotlightCard
          className="border-amber-200/90 bg-gradient-to-r from-amber-50/80 via-white to-blue-50/70 p-4 sm:p-5 dark:border-amber-900/70 dark:from-amber-950/30 dark:via-slate-900 dark:to-blue-950/30"
          spotlightColor="rgba(245, 158, 11, 0.16)"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-500 to-rose-500 text-white shadow-sm">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-slate-950 sm:text-base dark:text-white">
                    Đấu Trường 12.360 Bài Đa Môn (Lớp 1 → 12) · Đề Thật 2022–2026 &amp; VDC 9–10đ
                  </span>
                  <Badge tone="amber">Mới · Toán · Lý · Hóa · Sinh · Văn · Anh</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  <b>7.950 bài Toán</b> (3.024 hình SVG) + <b>4.410 bài Đa Môn</b> + <b>160 câu VDC 9–10đ</b> &amp; <b>79 Đề thi chuẩn (Chương · GK1 · CK1 · GK2 · CK2 · TS10 · THPT)</b>!
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white sm:self-center dark:bg-amber-500 dark:text-slate-950">
              Vào luyện ngay <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </SpotlightCard>
      </Link>

      {/* 2. ACETERNITY BENTO GRID — 4 CORE STUDENT ACTIONS */}
      <BentoGrid>
        <Link href={`/learn?grade=${grade}&book=${textbook}`} className="md:col-span-6">
          <SpotlightCard
            className="h-full p-5 sm:p-6"
            spotlightColor="rgba(245, 158, 11, 0.14)"
          >
            <div className="flex items-start justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-300">
                <Flame className="h-5 w-5" />
              </div>
              <Badge tone="amber">Lý thuyết 3p · Mẹo 45s</Badge>
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Học Lý Thuyết, Ví Dụ Mẫu &amp; Mẹo Giải Nhanh
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              Tóm tắt lý thuyết SGK dễ hiểu từng bài, ví dụ mẫu có lời giải, công thức KaTeX, nghe đọc IUPAC &amp; mẹo giải nhanh 45 giây.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
              Mở bài học lý thuyết Lớp {grade} <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </SpotlightCard>
        </Link>

        <Link href="/exam" className="md:col-span-6">
          <SpotlightCard
            className="h-full p-5 sm:p-6"
            spotlightColor="rgba(37, 99, 235, 0.16)"
          >
            <div className="flex items-start justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <Badge tone="blue">79 Đề Chuẩn (Chương · HK · TS10 · THPT)</Badge>
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Phòng Thi Trực Tuyến Chuẩn Thật
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              Chia đôi màn hình, bấm giờ, tự chấm Đúng/Sai lũy tiến (0.1–1.0đ) &amp; báo cáo lỗ hổng.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
              Chọn đề thi ngay <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </SpotlightCard>
        </Link>

        <Link href="/writing-lab" className="md:col-span-7">
          <SpotlightCard
            className="h-full p-5 sm:p-6"
            spotlightColor="rgba(225, 29, 72, 0.14)"
          >
            <div className="flex items-start justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-300">
                <PenTool className="h-5 w-5" />
              </div>
              <Badge tone="rose">Gemini AI · Chụp Ảnh Viết Tay</Badge>
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Xưởng Viết Bài Thật &amp; AI Chấm Tự Luận
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              Chấm đoạn 200 chữ / bài 600 chữ chuẩn Rubric TP.HCM + đọc ảnh bài giải Toán bắt lỗi trình bày.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
              Vào viết &amp; nộp bài <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </SpotlightCard>
        </Link>

        <Link href="/admin" className="md:col-span-5">
          <SpotlightCard
            className="h-full p-5 sm:p-6"
            spotlightColor="rgba(16, 185, 129, 0.14)"
          >
            <div className="flex items-start justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300">
                <Database className="h-5 w-5" />
              </div>
              <Badge tone="emerald">AI Sinh Đề TP.HCM</Badge>
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Kho Đề &amp; Tạo Đề Mới
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
              Import đề LaTeX hoặc đổi số/bối cảnh Metro số 1, cầu Ba Son để luyện thêm.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Mở kho đề <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </SpotlightCard>
        </Link>
      </BentoGrid>

      {/* 3. CLEAN SUBJECT CARDS (LOW TEXT, ACETERNITY HOVER HIGHLIGHT) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 sm:text-lg dark:text-white">
            Môn học Lớp {grade}{' '}
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              ({EDUCATION_LEVEL_LABELS[level]} · {textbook})
            </span>
          </h2>
          <Link
            href={`/learn?grade=${grade}&book=${textbook}`}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Xem tất cả →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subj, idx) => (
            <div
              key={subj.id}
              className="relative p-1"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {hoveredIdx === idx && (
                <motion.span
                  layoutId="subject-hover-bg"
                  className="pointer-events-none absolute inset-0 rounded-[26px] bg-blue-500/10 dark:bg-blue-400/10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                />
              )}
              <div className="relative z-10 flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: subj.accentColor }}
                      />
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {subj.shortName}
                      </h3>
                    </div>
                    <Badge tone="slate">
                      {textbook === 'KNTT' ? 'KNTT' : 'CTST'}
                    </Badge>
                  </div>

                  {subj.hasSubDisciplines && subj.subDisciplines ? (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {subj.subDisciplines.map((sd) => (
                        <Badge key={sd} tone="emerald">
                          {KHTN_SUB_LABELS[sd]}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                      {textbook === 'KNTT'
                        ? subj.sampleChapters[0]?.titleKntt
                        : subj.sampleChapters[0]?.titleCtst}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/learn?grade=${grade}&book=${textbook}&subject=${subj.code}`}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Học 3p
                  </Link>
                  <Link
                    href={level === 'TIEU_HOC' ? '/exam?slug=toan-lop5-vao6-hcm' : '/exam'}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    Thi thử
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. QUICK 4-EXAM STRIP + OPTIONAL COLLAPSIBLE MATRIX */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              4 Kỳ Thi Chuẩn 2026–2027 (Bấm để vào thi luôn)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowMatrix((s) => !s)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cấu trúc {recBlueprint.shortTitle}
            {showMatrix ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {PRESETS.map((p) => {
            const isRec = p.id === recommendedPreset
            return (
              <Link
                key={p.id}
                href={`/exam?slug=${p.examSlug}`}
                className={cn(
                  'group rounded-2xl border p-3.5 transition-all hover:border-blue-500',
                  isRec
                    ? 'border-blue-500 bg-blue-50/60 dark:border-blue-500/80 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60',
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 sm:text-sm dark:text-white dark:group-hover:text-blue-400">
                    {p.label}
                  </span>
                  {isRec && <Badge tone="blue">Gợi ý</Badge>}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {p.tag}
                </div>
              </Link>
            )
          })}
        </div>

        {showMatrix && (
          <div className="mt-4 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
            {recommendedPreset === 'HCM_GRADE_10_2027' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                    <Calendar className="h-4 w-4 text-rose-500" />
                    Công văn 14084/SGDĐT-QLCL (28/12/2026) · Kỳ thi 01–02/6/2027
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'schedule', label: 'Lịch thi 01–02/6' },
                        { id: 'toan', label: 'Toán (120p)' },
                        { id: 'van', label: 'Ngữ văn (120p)' },
                        { id: 'anh', label: 'Tiếng Anh (90p · 40 câu)' },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setCvTab(t.id)}
                        className={cn(
                          'rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all',
                          cvTab === t.id
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300',
                        )}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {cvTab === 'schedule' ? (
                  <div className="space-y-3">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[480px] text-left text-xs">
                        <thead>
                          <tr className="text-[11px] uppercase text-slate-500 dark:text-slate-400">
                            <th className="py-2">Ngày thi</th>
                            <th className="py-2">Buổi</th>
                            <th className="py-2">Môn thi</th>
                            <th className="py-2">Thời gian</th>
                            <th className="py-2">Giờ làm bài</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {HCM_TS10_2027_SCHEDULE.map((row) => (
                            <tr key={`${row.date}-${row.session}`}>
                              <td className="py-2 font-mono font-bold text-slate-900 dark:text-white">{row.date}</td>
                              <td className="py-2 text-slate-600 dark:text-slate-400">{row.session}</td>
                              <td className="py-2 font-semibold text-slate-900 dark:text-slate-100">{row.subject}</td>
                              <td className="py-2 font-semibold text-blue-600 dark:text-blue-400">{row.duration}</td>
                              <td className="py-2 text-slate-600 dark:text-slate-400">{row.start}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link
                        href="/exam?slug=toan-ts10-hcm-2027"
                        className="rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        Thi thử Toán TS10 (7 bài) →
                      </Link>
                      <Link
                        href="/exam?slug=van-ts10-hcm-2027"
                        className="rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
                      >
                        Thi thử Ngữ văn TS10 →
                      </Link>
                      <Link
                        href="/exam?slug=tieng-anh-ts10-hcm-2027"
                        className="rounded-xl bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
                      >
                        Thi thử Tiếng Anh TS10 (40 câu · Tự chấm) →
                      </Link>
                    </div>
                  </div>
                ) : (
                  (() => {
                    const vIdx = cvTab === 'toan' ? 0 : cvTab === 'van' ? 1 : 2
                    const ratio =
                      cvTab === 'toan'
                        ? HCM_TS10_2027_COGNITIVE_RATIOS.TOAN
                        : cvTab === 'van'
                          ? HCM_TS10_2027_COGNITIVE_RATIOS.NGU_VAN
                          : HCM_TS10_2027_COGNITIVE_RATIOS.TIENG_ANH
                    return (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-[11px]">
                          <Badge tone="emerald">Nhận biết: {ratio.nb}</Badge>
                          <Badge tone="blue">Thông hiểu: {ratio.th}</Badge>
                          <Badge tone="violet">Vận dụng: {ratio.vd}</Badge>
                          <Badge tone="slate">{ratio.countLabel} · {ratio.duration}</Badge>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full min-w-[480px] text-left text-xs">
                            <thead>
                              <tr className="text-[11px] uppercase text-slate-500 dark:text-slate-400">
                                <th className="py-2">Phần thi</th>
                                <th className="py-2 text-right">Điểm</th>
                                <th className="py-2 pl-4">Chi tiết CV 14084</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                              {recBlueprint.variants[vIdx]?.sections.map((s) => (
                                <tr key={s.sectionIndex}>
                                  <td className="py-2 font-semibold text-slate-900 dark:text-slate-100">{s.title}</td>
                                  <td className="py-2 text-right font-mono font-bold text-blue-600 dark:text-blue-400">
                                    {s.totalPoints}đ
                                  </td>
                                  <td className="py-2 pl-4 text-slate-600 dark:text-slate-400">{s.scoringNote}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )
                  })()
                )}
              </>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-xs">
                  <thead>
                    <tr className="text-[11px] uppercase text-slate-500 dark:text-slate-400">
                      <th className="py-2">Phần thi</th>
                      <th className="py-2 text-right">Điểm</th>
                      <th className="py-2 pl-4">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {recBlueprint.variants[0].sections.map((s) => (
                      <tr key={s.sectionIndex}>
                        <td className="py-2 font-semibold text-slate-900 dark:text-slate-100">{s.title}</td>
                        <td className="py-2 text-right font-mono font-bold text-blue-600 dark:text-blue-400">
                          {s.totalPoints}đ
                        </td>
                        <td className="py-2 pl-4 text-slate-600 dark:text-slate-400">{s.scoringNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
