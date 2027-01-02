'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Box,
  Calendar,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Database,
  Layers,
  PenTool,
  Users,
} from 'lucide-react'
import {
  type ExamPreset,
  type Grade,
  type SubjectCode,
  type TextbookSeries,
  EDUCATION_LEVEL_LABELS,
  KHTN_SUB_LABELS,
  getEducationLevel,
} from '@/types/domain'
import type { MasterSubject } from '@/types/master-bank'
import { MASTER_BANK_STATS } from '@/data/master-bank'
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
  BorderBeamCard,
  MovingBorderButton,
  SpotlightCard,
} from '@/components/aceternity/ui'
import { Badge } from '@/components/ui/primitives'
import { useStudent } from '@/components/student-provider'
import { calculateStudentXp } from '@/data/student-accounts'
import { cn } from '@/lib/utils'

function toMasterSubject(code: SubjectCode): MasterSubject {
  if (code === 'TOAN_TH' || code === 'TOAN_THCS' || code === 'TOAN_THPT') return 'toan'
  if (code === 'TIENG_VIET') return 'tieng_viet'
  if (code === 'NGU_VAN_THCS' || code === 'NGU_VAN_THPT') return 'ngu_van'
  if (code === 'TIENG_ANH_TH' || code === 'TIENG_ANH_THCS' || code === 'TIENG_ANH_THPT') return 'tieng_anh'
  if (code === 'KHTN') return 'khtn'
  if (code === 'VAT_LI_THPT') return 'vat_li'
  if (code === 'HOA_HOC_THPT') return 'hoa_hoc'
  if (code === 'LICH_SU_THCS' || code === 'LICH_SU_THPT') return 'lich_su'
  if (code === 'DIA_LI_THCS' || code === 'DIA_LI_THPT') return 'dia_li'
  return 'sinh_hoc'
}

function toExamSubjectParam(code: SubjectCode): string {
  if (code === 'VAT_LI_THPT') return 'VAT_LI'
  if (code === 'HOA_HOC_THPT') return 'HOA_HOC'
  if (code === 'SINH_HOC_THPT') return 'SINH_HOC'
  if (code === 'KHTN') return 'KHTN'
  if (code === 'LICH_SU_THCS' || code === 'LICH_SU_THPT') return 'LICH_SU'
  if (code === 'DIA_LI_THCS' || code === 'DIA_LI_THPT') return 'DIA_LI'
  if (code === 'NGU_VAN_THCS' || code === 'NGU_VAN_THPT' || code === 'TIENG_VIET') return 'VAN'
  if (code === 'TIENG_ANH_TH' || code === 'TIENG_ANH_THCS' || code === 'TIENG_ANH_THPT') return 'ANH'
  return 'TOAN'
}

export function DashboardClient() {
  const { activeStudent, activeProgress, assignments, cloudStatus } = useStudent()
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
  const wrongCount = (activeProgress.wrongPracticeIds ?? []).length
  const visibleAssignments = useMemo(
    () =>
      assignments.filter(
        (a) =>
          (activeStudent && a.targetStudentId === activeStudent.id) ||
          (!a.targetStudentId && a.targetGrade === grade),
      ),
    [assignments, activeStudent, grade],
  )

  const examPresets: Array<{ id: ExamPreset; label: string; tag: string; href: string }> = [
    {
      id: 'HCM_GRADE_10_2027',
      label: 'Tuyển sinh 10 TP.HCM',
      tag: 'Toán · Văn · Anh (CV 14084)',
      href: '/exam?grade=9&period=OFFICIAL',
    },
    {
      id: 'THPT_2027',
      label: 'Tốt nghiệp THPT 2027',
      tag: 'Đề chuẩn 3 phần · Đúng/Sai lũy tiến',
      href: '/exam?grade=12&period=OFFICIAL',
    },
    {
      id: 'PERIODIC_7991',
      label: `Kiểm tra định kỳ Lớp ${grade}`,
      tag: grade <= 5 ? 'Chủ đề · Chủ điểm · Unit · Học kì' : 'Chương · Giữa kì · Cuối kì',
      href: `/exam?grade=${grade}`,
    },
    {
      id: 'VACT_HCM',
      label: 'ĐGNL ĐHQG-HCM (V-ACT)',
      tag: '5 Đề Full 120 câu · 150p · IRT',
      href: '/vact',
    },
  ]

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      {/* 1. HERO — CLEAN ACETERNITY DOT AURA & DISCIPLINED BLUE/SLATE SYSTEM */}
      <BackgroundDotAura className="p-6 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-600 shadow-2xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            Chương trình GDPT 2018 · Lớp 1 đến Lớp 12 · Chuẩn TP.HCM 2027
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
          >
            Học đúng trọng tâm.{' '}
            <span className="text-blue-600 dark:text-blue-400">
              Thi chuẩn đề thật.
            </span>
          </motion.h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            {activeStudent ? (
              <>
                Xin chào <b className="text-slate-900 dark:text-white">{activeStudent.displayName}</b> (Lớp {activeStudent.grade}) ·{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {calculateStudentXp(activeProgress)} XP
                </span>{' '}
                · {activeStudent.goalNote}.
              </>
            ) : (
              'Chọn khối lớp bên dưới để học lý thuyết SGK, luyện tập từ cơ bản đến 9–10 điểm và làm đề thi bấm giờ.'
            )}
          </p>

          {/* 3-Level Education Switcher + Grade Pills */}
          <div className="mt-6 flex flex-col items-center gap-2.5">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-slate-50/90 p-1 text-xs dark:border-slate-800 dark:bg-slate-900">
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
                        ? 'bg-slate-950 text-white shadow-2xs dark:bg-blue-600'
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
                      'rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm',
                      active
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300',
                    )}
                  >
                    Lớp {g}
                    {(g === 5 || g === 9 || g === 12) && (
                      <span
                        className={cn(
                          'ml-1.5 rounded-full px-1.5 py-0.5 text-[10px]',
                          active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                        )}
                      >
                        {g === 5 ? 'Vào 6' : g === 9 ? 'Vào 10' : 'THPT'}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Textbook Switcher + Focused Primary CTAs (All synced to active grade!) */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setTextbook('KNTT')}
                className={cn(
                  'rounded-lg px-3 py-1 font-semibold transition-all',
                  textbook === 'KNTT'
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-slate-800 dark:text-white'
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
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400',
                )}
              >
                CTST TP.HCM
              </button>
            </div>

            <Link href={`/practice?grade=${grade}`}>
              <MovingBorderButton>
                <Layers className="h-4 w-4 text-blue-400" />
                Luyện tập Lớp {grade}
                <ArrowRight className="h-4 w-4" />
              </MovingBorderButton>
            </Link>

            <Link
              href={`/learn?grade=${grade}&book=${textbook}`}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Học lý thuyết Lớp {grade}
            </Link>

            <Link
              href={`/exam?grade=${grade}`}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              <ClipboardCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Thi thử Lớp {grade}
            </Link>
          </div>
        </div>
      </BackgroundDotAura>

      {/* 1.5 CLOUD HOMEWORK MISSIONS & MISTAKE NOTEBOOK STRIP */}
      {(visibleAssignments.length > 0 || wrongCount > 0) && (
        <div className="rounded-3xl border border-blue-200/80 bg-white p-4 shadow-2xs sm:p-5 dark:border-blue-900/60 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                Nhiệm vụ Thầy Hịp giao · Lớp {grade}
              </span>
              {cloudStatus === 'synced' && (
                <Badge tone="emerald">Đồng bộ Cloud</Badge>
              )}
            </div>
            {wrongCount > 0 && (
              <Link
                href={`/practice?grade=${grade}&status=WRONG`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300"
              >
                Sổ tay câu sai ({wrongCount} câu cần ôn lại) <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {visibleAssignments.length > 0 && (
            <div className="mt-3 grid gap-2.5 md:grid-cols-2">
              {visibleAssignments.slice(0, 4).map((hw) => (
                <Link
                  key={hw.id}
                  href={hw.targetLink || `/practice?grade=${grade}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 transition hover:border-blue-400 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-blue-700"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {hw.dueLabel}
                      </span>
                      <span className="truncate text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                        {hw.title}
                      </span>
                    </div>
                    {hw.note && (
                      <p className="mt-0.5 truncate text-[11.5px] text-slate-500 dark:text-slate-400">
                        {hw.note}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs font-bold text-blue-600 group-hover:translate-x-0.5 dark:text-blue-400">
                    Làm ngay →
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. CLEAN 2x2 CORE MODULES BENTO GRID (Zero Duplicate Banners!) */}
      <BentoGrid>
        <Link href={`/practice?grade=${grade}`} className="md:col-span-6">
          <BorderBeamCard className="h-full transition-transform hover:-translate-y-0.5">
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white">
                  <Layers className="h-5 w-5" />
                </div>
                <Badge tone="blue">{MASTER_BANK_STATS.totalCount.toLocaleString('vi-VN')} bài · Lớp {grade}</Badge>
              </div>
              <h2 className="mt-4 text-base font-bold text-slate-950 sm:text-lg dark:text-white">
                Luyện Tập Đa Môn &amp; Câu 9–10 Điểm
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                Từ cơ bản đến Vận dụng cao đủ các môn, kèm hình vẽ SVG, bảng biến thiên chuẩn SGK và lời giải từng bước.
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
                Vào luyện tập Lớp {grade} <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </BorderBeamCard>
        </Link>

        <Link href={`/exam?grade=${grade}`} className="md:col-span-6">
          <SpotlightCard className="h-full p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <Badge tone="slate">103 Đề Bấm Giờ</Badge>
            </div>
            <h2 className="mt-4 text-base font-bold text-slate-950 sm:text-lg dark:text-white">
              Phòng Thi Trực Tuyến &amp; ĐGNL
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              Trần Đại Nghĩa lớp 6, TS10 Thường &amp; Chuyên TP.HCM, TN THPT Sở TP.HCM, V-ACT · HSA · TSA và kiểm tra định kỳ.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
              Mở phòng thi Lớp {grade} <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </SpotlightCard>
        </Link>

        <Link href={`/learn?grade=${grade}&book=${textbook}`} className="md:col-span-6">
          <SpotlightCard className="h-full p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
                <BookOpen className="h-5 w-5" />
              </div>
              <Badge tone="slate">SGK {textbook} · Lớp {grade}</Badge>
            </div>
            <h2 className="mt-4 text-base font-bold text-slate-950 sm:text-lg dark:text-white">
              Học Lý Thuyết &amp; Phương Pháp Thầy Hịp
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              Tóm tắt trọng tâm từng bài học SGK, ví dụ mẫu giải chi tiết và phương pháp khắc phục điểm yếu từng môn.
            </p>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
              Mở bài học Lớp {grade} <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </SpotlightCard>
        </Link>

        <SpotlightCard className="flex flex-col justify-between p-5 sm:p-6 md:col-span-6">
          <div>
            <div className="flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white">
                <Box className="h-5 w-5" />
              </div>
              <Badge tone="slate">Tiện ích mở rộng</Badge>
            </div>
            <h2 className="mt-4 text-base font-bold text-slate-950 sm:text-lg dark:text-white">
              Lab 3D · Viết Bài AI · ĐGNL Logic
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              Truy cập nhanh phòng mô phỏng trực quan, xưởng chấm bài tự luận AI và chuyên sâu Toán Logic V-ACT.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/vact"
              className="rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
            >
              ĐGNL V-ACT →
            </Link>
            <Link
              href="/writing-lab"
              className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
            >
              Viết bài AI →
            </Link>
            <Link
              href="/lab"
              className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
            >
              Phòng Lab 3D →
            </Link>
          </div>
        </SpotlightCard>
      </BentoGrid>

      {/* 4. SUBJECT CARDS — 100% SYNCED GRADE + SUBJECT NAVIGATION */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-950 sm:text-lg dark:text-white">
            Môn học Lớp {grade}{' '}
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              ({EDUCATION_LEVEL_LABELS[level]} · {textbook})
            </span>
          </h2>
          <Link
            href={`/learn?grade=${grade}&book=${textbook}`}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Xem toàn bộ mục lục →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subj, idx) => {
            const masterSubj = toMasterSubject(subj.code)
            return (
              <div
                key={subj.id}
                className="relative p-0.5"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {hoveredIdx === idx && (
                  <motion.span
                    layoutId="subject-hover-bg"
                    className="pointer-events-none absolute inset-0 rounded-[22px] bg-blue-500/8 dark:bg-blue-400/10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
                  />
                )}
                <div className="relative z-10 flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4.5 dark:border-slate-800 dark:bg-slate-900">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: subj.accentColor }}
                        />
                        <h3 className="text-sm font-bold text-slate-950 sm:text-base dark:text-white">
                          {subj.shortName}
                        </h3>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {textbook}
                      </span>
                    </div>

                    {subj.hasSubDisciplines && subj.subDisciplines ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {subj.subDisciplines.map((sd) => (
                          <span
                            key={sd}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {KHTN_SUB_LABELS[sd]}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                        {textbook === 'KNTT'
                          ? subj.sampleChapters[0]?.titleKntt
                          : subj.sampleChapters[0]?.titleCtst}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-1.5">
                    <Link
                      href={`/learn?grade=${grade}&book=${textbook}&subject=${subj.code}`}
                      className="flex items-center justify-center rounded-xl bg-slate-100 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                    >
                      Lý thuyết
                    </Link>
                    <Link
                      href={`/practice?grade=${grade}&subject=${masterSubj}`}
                      className="flex items-center justify-center rounded-xl bg-blue-600 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Luyện bài
                    </Link>
                    <Link
                      href={`/exam?grade=${grade}&subject=${toExamSubjectParam(subj.code)}`}
                      className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                    >
                      Thi thử
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 5. 4 EXAM TRACKS + COLLAPSIBLE OFFICIAL MATRIX */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-950 sm:text-base dark:text-white">
            4 Hệ Thống Đề Thi Chuẩn 2026–2027
          </h2>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <Database className="h-3.5 w-3.5" />
              Kho đề &amp; Import
            </Link>
            <button
              type="button"
              onClick={() => setShowMatrix((s) => !s)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cấu trúc {recBlueprint.shortTitle}
              {showMatrix ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {examPresets.map((p) => {
            const isRec = p.id === recommendedPreset
            return (
              <Link
                key={p.id}
                href={p.href}
                className={cn(
                  'group rounded-2xl border p-3.5 transition-all hover:border-blue-500',
                  isRec
                    ? 'border-blue-500 bg-blue-50/50 dark:border-blue-500/80 dark:bg-blue-950/35'
                    : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60',
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 sm:text-sm dark:text-white dark:group-hover:text-blue-400">
                    {p.label}
                  </span>
                  {isRec && <Badge tone="blue">Phù hợp</Badge>}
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
                    <Calendar className="h-4 w-4 text-blue-600" />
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
                            ? 'bg-slate-900 text-white dark:bg-blue-600'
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
                        className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                      >
                        Thi thử Ngữ văn TS10 →
                      </Link>
                      <Link
                        href="/exam?slug=tieng-anh-ts10-hcm-2027"
                        className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                      >
                        Thi thử Tiếng Anh TS10 (40 câu) →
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
