'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  ClipboardCheck,
  Copy,
  Download,
  KeyRound,
  LogOut,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
} from 'lucide-react'
import {
  EMPTY_PROGRESS,
  TEACHER_ADMIN_PIN,
  calculateStudentXp,
  type StudentAccount,
} from '@/data/student-accounts'
import { EDUCATION_LEVEL_LABELS, getEducationLevel, type Grade, type TextbookSeries } from '@/types/domain'
import { GRADES } from '@/lib/curriculum-data'
import { useStudent } from '@/components/student-provider'
import { SpotlightCard } from '@/components/aceternity/ui'
import { Badge, Button } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

const AVATAR_CHOICES = ['🥤', '🚀', '⚡', '🌸', '🦁', '🐰', '🐼', '🦊', '⭐', '🎯', '🏆', '🎓']

const ACCENT_RING: Record<StudentAccount['accent'], string> = {
  blue: 'from-blue-500/15 to-cyan-500/10 border-blue-200 dark:border-blue-900/60',
  rose: 'from-rose-500/15 to-pink-500/10 border-rose-200 dark:border-rose-900/60',
  emerald: 'from-emerald-500/15 to-teal-500/10 border-emerald-200 dark:border-emerald-900/60',
  amber: 'from-amber-500/15 to-orange-500/10 border-amber-200 dark:border-amber-900/60',
  violet: 'from-violet-500/15 to-purple-500/10 border-violet-200 dark:border-violet-900/60',
  cyan: 'from-cyan-500/15 to-sky-500/10 border-cyan-200 dark:border-cyan-900/60',
}

function getBaseSiteUrl(): string {
  if (typeof window === 'undefined') return 'https://hiep-bi.github.io/hcm-edumaster/'
  const path = window.location.pathname
  const basePath = path.startsWith('/hcm-edumaster') ? '/hcm-edumaster/' : '/'
  return `${window.location.origin}${basePath}`
}

export function AccountsClient() {
  const router = useRouter()
  const {
    accounts,
    activeStudent,
    activeProgress,
    progressById,
    loginWithPin,
    loginDirect,
    logout,
    addStudentAccount,
    updateStudentAccount,
    deleteStudentAccount,
    exportBackupJson,
    importBackupJson,
  } = useStudent()

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Teacher / Parent Manager mode
  const [teacherOpen, setTeacherOpen] = useState(false)
  const [teacherUnlocked, setTeacherUnlocked] = useState(false)
  const [teacherPin, setTeacherPin] = useState('')
  const [teacherError, setTeacherError] = useState('')

  // Add new student form
  const [newName, setNewName] = useState('')
  const [newSubtitle, setNewSubtitle] = useState('')
  const [newGrade, setNewGrade] = useState<Grade>(6)
  const [newBook, setNewBook] = useState<TextbookSeries>('KNTT')
  const [newPin, setNewPin] = useState('1234')
  const [newAvatar, setNewAvatar] = useState('🎓')
  const [newGoal, setNewGoal] = useState('')
  const [addNotice, setAddNotice] = useState('')

  // Backup / Restore
  const [backupText, setBackupText] = useState('')
  const [backupNotice, setBackupNotice] = useState('')

  const handlePinSubmit = (student: StudentAccount) => {
    const res = loginWithPin(student.id, pinInput)
    if (!res.ok) {
      setPinError(res.error || 'Sai mã PIN')
      return
    }
    setSelectedId(null)
    setPinInput('')
    setPinError('')
    router.push(`/learn?grade=${student.grade}&book=${student.textbook}`)
  }

  const copyMagicLink = async (studentId: string) => {
    const url = `${getBaseSiteUrl()}?student=${studentId}`
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(studentId)
      setTimeout(() => setCopiedId((prev) => (prev === studentId ? null : prev)), 2200)
    } catch {
      window.prompt('Copy link đăng nhập nhanh 1 chạm cho học trò:', url)
    }
  }

  const handleTeacherUnlock = () => {
    if (teacherPin.trim() === TEACHER_ADMIN_PIN) {
      setTeacherUnlocked(true)
      setTeacherError('')
    } else {
      setTeacherError(`Mã PIN quản lý mặc định là ${TEACHER_ADMIN_PIN}.`)
    }
  }

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    const created = addStudentAccount({
      displayName: newName,
      subtitle: newSubtitle,
      grade: newGrade,
      textbook: newBook,
      pin: newPin,
      avatar: newAvatar,
      goalNote: newGoal,
    })
    setNewName('')
    setNewSubtitle('')
    setNewGoal('')
    setAddNotice(`Đã tạo tài khoản "${created.displayName}" (mã: ${created.id} · PIN: ${created.pin})!`)
  }

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="blue">
              <Users className="h-3 w-3" /> {accounts.length} Tài khoản học trò
            </Badge>
            <Badge tone="emerald">Lưu tiến độ riêng từng em · Link Zalo 1 chạm</Badge>
          </div>
          <h1 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Chọn Tài Khoản Học Trò
          </h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
            Mỗi bạn bấm vào thẻ tên của mình để tự động mở đúng Lớp, lưu bài đã học, điểm luyện tập và lịch sử thi thử.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setTeacherOpen((o) => !o)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all',
            teacherOpen
              ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
          )}
        >
          <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          Chế độ Thầy / Quản lý ({accounts.length})
        </button>
      </div>

      {/* Currently Logged-in Student Profile Card */}
      {activeStudent && (
        <SpotlightCard className="border-blue-300/80 p-5 sm:p-6 dark:border-blue-800/80">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-3xl dark:bg-blue-950/70">
                {activeStudent.avatar}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">
                    {activeStudent.displayName}
                  </span>
                  <Badge tone="blue">
                    Lớp {activeStudent.grade} · {EDUCATION_LEVEL_LABELS[getEducationLevel(activeStudent.grade)]}
                  </Badge>
                  <Badge tone="amber">
                    <Award className="h-3 w-3" /> {calculateStudentXp(activeProgress)} XP
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {activeStudent.goalNote}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link href={`/learn?grade=${activeStudent.grade}&book=${activeStudent.textbook}`}>
                <Button size="sm">
                  <BookOpen className="h-4 w-4" />
                  Vào học Lớp {activeStudent.grade}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <Link
                href={
                  activeStudent.grade === 9
                    ? '/exam?slug=tieng-anh-ts10-hcm-2027'
                    : activeStudent.grade <= 5
                      ? '/exam?slug=toan-lop5-vao6-hcm'
                      : activeStudent.grade === 12
                        ? '/exam?slug=toan-thpt-2027'
                        : '/exam'
                }
              >
                <Button variant="outline" size="sm">
                  <ClipboardCheck className="h-4 w-4" />
                  Thi thử
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4" />
                Đổi tài khoản
              </Button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-slate-200/80 pt-4 text-center dark:border-slate-800">
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                {activeProgress.completedLessonIds.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Bài đã học xong</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {activeProgress.solvedPracticeIds.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Bài tập giải đúng</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950/60">
              <div className="text-lg font-bold text-violet-600 dark:text-violet-400">
                {activeProgress.examHistory.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Đề thi đã nộp</div>
            </div>
          </div>

          {activeProgress.examHistory.length > 0 && (
            <div className="mt-4 space-y-1.5">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Lịch sử thi thử gần nhất:
              </div>
              {activeProgress.examHistory.slice(0, 3).map((ex) => (
                <div
                  key={ex.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {ex.examTitle}
                  </span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {ex.score}/{ex.maxScore}đ
                  </span>
                </div>
              ))}
            </div>
          )}
        </SpotlightCard>
      )}

      {/* 6+ Student Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {accounts.map((acc) => {
          const prog = progressById[acc.id] || EMPTY_PROGRESS
          const xp = calculateStudentXp(prog)
          const isCurrent = activeStudent?.id === acc.id
          const isPickingPin = selectedId === acc.id

          return (
            <div
              key={acc.id}
              className={cn(
                'flex flex-col justify-between rounded-3xl border bg-gradient-to-br p-5 transition-all',
                ACCENT_RING[acc.accent],
                isCurrent && 'ring-2 ring-blue-500',
              )}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-2xl shadow-xs dark:bg-slate-900">
                      {acc.avatar}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900 dark:text-white">
                        {acc.displayName}
                      </h2>
                      <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                        {acc.subtitle}
                      </div>
                    </div>
                  </div>
                  <Badge tone={isCurrent ? 'emerald' : 'slate'}>
                    {isCurrent ? 'Đang học' : `Lớp ${acc.grade}`}
                  </Badge>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {acc.goalNote}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  <span className="rounded-lg bg-white/80 px-2 py-0.5 dark:bg-slate-900/80">
                    ⭐ {xp} XP
                  </span>
                  <span className="rounded-lg bg-white/80 px-2 py-0.5 dark:bg-slate-900/80">
                    📘 {prog.completedLessonIds.length} bài
                  </span>
                  <span className="rounded-lg bg-white/80 px-2 py-0.5 dark:bg-slate-900/80">
                    ✅ {prog.solvedPracticeIds.length} bài tập
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {isPickingPin ? (
                  <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      <KeyRound className="h-3.5 w-3.5 text-blue-600" />
                      Nhập mã PIN 4 số của {acc.displayName}:
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={6}
                        autoFocus
                        value={pinInput}
                        onChange={(e) => {
                          setPinInput(e.target.value)
                          setPinError('')
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handlePinSubmit(acc)
                        }}
                        placeholder="Nhập PIN..."
                        className="h-9 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm font-bold tracking-widest outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                      <Button size="sm" onClick={() => handlePinSubmit(acc)}>
                        Vào
                      </Button>
                    </div>
                    {pinError && (
                      <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                        {pinError}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(null)
                        setPinInput('')
                        setPinError('')
                      }}
                      className="text-[11px] font-semibold text-slate-500 hover:underline"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => {
                        setSelectedId(acc.id)
                        setPinInput('')
                        setPinError('')
                      }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {isCurrent ? `Tiếp tục Lớp ${acc.grade}` : 'Đăng nhập học'}
                    </Button>
                    <button
                      type="button"
                      onClick={() => copyMagicLink(acc.id)}
                      title="Copy link Zalo đăng nhập 1 chạm cho học trò này"
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {copiedId === acc.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Đã copy
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Link Zalo
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Teacher / Parent Management Console */}
      {teacherOpen && (
        <SpotlightCard className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Bảng Quản Lý Học Trò (Thầy / Phụ Huynh)
              </h2>
            </div>
            {teacherUnlocked && <Badge tone="emerald">Đã mở khóa</Badge>}
          </div>

          {!teacherUnlocked ? (
            <div className="mt-4 max-w-sm space-y-2.5">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Nhập mã PIN quản lý (mặc định <b>{TEACHER_ADMIN_PIN}</b>) để xem mã PIN từng em, thêm học trò mới hoặc copy link Zalo đăng nhập 1 chạm.
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  inputMode="numeric"
                  value={teacherPin}
                  onChange={(e) => {
                    setTeacherPin(e.target.value)
                    setTeacherError('')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleTeacherUnlock()
                  }}
                  placeholder="Nhập PIN quản lý (2027)..."
                  className="h-9 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm font-bold outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <Button size="sm" onClick={handleTeacherUnlock}>
                  Mở khóa
                </Button>
              </div>
              {teacherError && (
                <div className="text-xs font-semibold text-rose-600">{teacherError}</div>
              )}
            </div>
          ) : (
            <div className="mt-4 space-y-6">
              {/* Roster Progress Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-2">Học trò</th>
                      <th className="py-2">Mã ID</th>
                      <th className="py-2">Lớp</th>
                      <th className="py-2">PIN</th>
                      <th className="py-2">Tiến độ</th>
                      <th className="py-2 text-right">Thao tác nhanh</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {accounts.map((acc) => {
                      const prog = progressById[acc.id] || EMPTY_PROGRESS
                      return (
                        <tr key={acc.id}>
                          <td className="py-2.5 font-bold text-slate-900 dark:text-white">
                            {acc.avatar} {acc.displayName}
                            <div className="text-[10.5px] font-normal text-slate-500">
                              {acc.subtitle}
                            </div>
                          </td>
                          <td className="py-2.5 font-mono text-blue-600 dark:text-blue-400">
                            {acc.id}
                          </td>
                          <td className="py-2.5">
                            <select
                              value={acc.grade}
                              onChange={(e) =>
                                updateStudentAccount(acc.id, {
                                  grade: Number(e.target.value) as Grade,
                                })
                              }
                              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
                            >
                              {GRADES.map((g) => (
                                <option key={g} value={g}>
                                  Lớp {g}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 font-mono font-bold text-slate-700 dark:text-slate-300">
                            {acc.pin}
                          </td>
                          <td className="py-2.5 text-slate-600 dark:text-slate-400">
                            {prog.completedLessonIds.length} bài · {prog.solvedPracticeIds.length}{' '}
                            bài tập · {prog.examHistory.length} đề ·{' '}
                            <b>{calculateStudentXp(prog)} XP</b>
                          </td>
                          <td className="py-2.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  loginDirect(acc.id)
                                  router.push(`/learn?grade=${acc.grade}&book=${acc.textbook}`)
                                }}
                                className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                              >
                                Vào ngay
                              </button>
                              <button
                                type="button"
                                onClick={() => copyMagicLink(acc.id)}
                                className="rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:text-slate-300"
                              >
                                {copiedId === acc.id ? 'Đã copy ✓' : 'Link Zalo'}
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteStudentAccount(acc.id)}
                                title="Xóa tài khoản"
                                className="rounded-lg p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Add New Student Form */}
              <form
                onSubmit={handleCreateStudent}
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <Plus className="h-4 w-4 text-emerald-600" />
                  Thêm tài khoản học trò mới
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Tên học trò (VD: Bé Bông)"
                    className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="Quan hệ / Nhóm (VD: Cháu / Học trò)"
                    className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(Number(e.target.value) as Grade)}
                    className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold outline-none dark:border-slate-700 dark:bg-slate-900"
                  >
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        Lớp {g} ({EDUCATION_LEVEL_LABELS[getEducationLevel(g)]})
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value)}
                      placeholder="PIN 4 số"
                      className="h-9 w-24 rounded-xl border border-slate-200 bg-white px-3 font-mono text-xs font-bold outline-none dark:border-slate-700 dark:bg-slate-900"
                    />
                    <select
                      value={newBook}
                      onChange={(e) => setNewBook(e.target.value as TextbookSeries)}
                      className="h-9 flex-1 rounded-xl border border-slate-200 bg-white px-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="KNTT">SGK KNTT</option>
                      <option value="CTST">CTST TP.HCM</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">Avatar:</span>
                  {AVATAR_CHOICES.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => setNewAvatar(av)}
                      className={cn(
                        'grid h-8 w-8 place-items-center rounded-lg border text-base',
                        newAvatar === av
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/60'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
                      )}
                    >
                      {av}
                    </button>
                  ))}
                  <input
                    type="text"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    placeholder="Mục tiêu học tập (tùy chọn)..."
                    className="h-8 min-w-[200px] flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none dark:border-slate-700 dark:bg-slate-900"
                  />
                  <Button type="submit" size="sm">
                    <Plus className="h-3.5 w-3.5" />
                    Tạo tài khoản
                  </Button>
                </div>

                {addNotice && (
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    ✓ {addNotice}
                  </div>
                )}
              </form>

              {/* Export / Import Sync Backup */}
              <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Sao lưu &amp; Đồng bộ tiến độ giữa các máy (JSON)
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setBackupText(exportBackupJson())
                        setBackupNotice('Đã xuất dữ liệu JSON — copy để lưu hoặc gửi sang máy khác.')
                      }}
                    >
                      <Download className="h-3.5 w-3.5" />
                      Xuất dữ liệu
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const res = importBackupJson(backupText)
                        setBackupNotice(
                          res.ok
                            ? '✓ Đã khôi phục danh sách học trò & tiến độ thành công!'
                            : res.error || 'Lỗi nhập dữ liệu',
                        )
                      }}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Nhập khôi phục
                    </Button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={backupText}
                  onChange={(e) => setBackupText(e.target.value)}
                  placeholder="Bấm Xuất dữ liệu hoặc dán chuỗi JSON backup từ máy khác vào đây..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 font-mono text-[11px] outline-none dark:border-slate-700 dark:bg-slate-950"
                />
                {backupNotice && (
                  <div className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                    {backupNotice}
                  </div>
                )}
              </div>
            </div>
          )}
        </SpotlightCard>
      )}
    </div>
  )
}
