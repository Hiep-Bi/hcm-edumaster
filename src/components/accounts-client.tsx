'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Download,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  User,
} from 'lucide-react'
import {
  EMPTY_PROGRESS,
  TEACHER_ADMIN_PIN,
  calculateStudentXp,
} from '@/data/student-accounts'
import {
  EDUCATION_LEVEL_LABELS,
  getEducationLevel,
  type Grade,
  type TextbookSeries,
} from '@/types/domain'
import { GRADES } from '@/lib/curriculum-data'
import { useStudent } from '@/components/student-provider'
import { SpotlightCard } from '@/components/aceternity/ui'
import { Badge, Button } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

const AVATAR_CHOICES = ['🥤', '🚀', '⚡', '🌸', '🦁', '🐰', '🐻', '🐼', '🦊', '⭐', '🎯', '🎓']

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

  // Private credential login (no public roster exposed!)
  const [accountIdInput, setAccountIdInput] = useState('')
  const [pinInput, setPinInput] = useState('')
  const [loginError, setLoginError] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Private Teacher / Parent Manager mode (locked behind TEACHER_ADMIN_PIN)
  const [teacherOpen, setTeacherOpen] = useState(false)
  const [teacherUnlocked, setTeacherUnlocked] = useState(false)
  const [teacherPin, setTeacherPin] = useState('')
  const [teacherError, setTeacherError] = useState('')

  // Add new student form (Teacher-only)
  const [newName, setNewName] = useState('')
  const [newSubtitle, setNewSubtitle] = useState('')
  const [newGrade, setNewGrade] = useState<Grade>(6)
  const [newBook, setNewBook] = useState<TextbookSeries>('KNTT')
  const [newPin, setNewPin] = useState('1234')
  const [newAvatar, setNewAvatar] = useState('🎓')
  const [newGoal, setNewGoal] = useState('')
  const [addNotice, setAddNotice] = useState('')

  // Backup / Restore (Teacher-only)
  const [backupText, setBackupText] = useState('')
  const [backupNotice, setBackupNotice] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanId = accountIdInput.trim().toLowerCase()
    const cleanPin = pinInput.trim()
    if (!cleanId || !cleanPin) {
      setLoginError('Vui lòng nhập đầy đủ Mã tài khoản và Mã PIN.')
      return
    }
    const matched = accounts.find((a) => a.id.toLowerCase() === cleanId)
    if (!matched) {
      setLoginError('Mã tài khoản hoặc Mã PIN không đúng. Vui lòng kiểm tra lại!')
      return
    }
    const res = loginWithPin(matched.id, cleanPin)
    if (!res.ok) {
      setLoginError('Mã tài khoản hoặc Mã PIN không đúng. Vui lòng kiểm tra lại!')
      return
    }
    setAccountIdInput('')
    setPinInput('')
    setLoginError('')
    router.push(`/learn?grade=${matched.grade}&book=${matched.textbook}`)
  }

  const copyMagicLink = async (studentId: string) => {
    const url = `${getBaseSiteUrl()}?student=${studentId}`
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(studentId)
      setTimeout(() => setCopiedId((prev) => (prev === studentId ? null : prev)), 2200)
    } catch {
      window.prompt('Copy link đăng nhập riêng cho học trò:', url)
    }
  }

  const handleTeacherUnlock = (e: React.FormEvent) => {
    e.preventDefault()
    if (teacherPin.trim() === TEACHER_ADMIN_PIN) {
      setTeacherUnlocked(true)
      setTeacherError('')
      setTeacherPin('')
    } else {
      setTeacherError('Mã PIN quản lý chưa đúng.')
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
    setAddNotice(
      `Đã tạo tài khoản "${created.displayName}" (Mã ID: ${created.id} · PIN: ${created.pin})!`,
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-24 md:pb-8">
      {/* Logged-in Student Personal Profile (Shows ONLY this student, zero other accounts!) */}
      {activeStudent ? (
        <SpotlightCard className="border-blue-300/80 p-6 sm:p-7 dark:border-blue-800/80">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-3xl dark:bg-blue-950/70">
                {activeStudent.avatar}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                    {activeStudent.displayName}
                  </h1>
                  <Badge tone="blue">
                    Lớp {activeStudent.grade} ·{' '}
                    {EDUCATION_LEVEL_LABELS[getEducationLevel(activeStudent.grade)]}
                  </Badge>
                  <Badge tone="amber">
                    <Award className="h-3 w-3" /> {calculateStudentXp(activeProgress)} XP
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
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
                Đăng xuất
              </Button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-slate-200/80 pt-5 text-center dark:border-slate-800">
            <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {activeProgress.completedLessonIds.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Bài đã học xong</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {activeProgress.solvedPracticeIds.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Bài tập giải đúng</div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <div className="text-xl font-bold text-violet-600 dark:text-violet-400">
                {activeProgress.examHistory.length}
              </div>
              <div className="text-[11px] font-medium text-slate-500">Đề thi đã nộp</div>
            </div>
          </div>

          {activeProgress.examHistory.length > 0 && (
            <div className="mt-5 space-y-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Lịch sử thi thử gần nhất:
              </div>
              {activeProgress.examHistory.slice(0, 5).map((ex) => (
                <div
                  key={ex.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/50"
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
      ) : (
        /* Private Login Form — Zero public student list shown! */
        <SpotlightCard className="mx-auto max-w-md p-6 sm:p-8">
          <div className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Đăng Nhập Tài Khoản
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Nhập Mã tài khoản và Mã PIN do Thầy cấp (hoặc bấm trực tiếp Link Zalo riêng của con).
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <User className="h-3.5 w-3.5 text-blue-600" />
                Mã tài khoản
              </label>
              <input
                type="text"
                autoComplete="username"
                autoFocus
                value={accountIdInput}
                onChange={(e) => {
                  setAccountIdInput(e.target.value)
                  setLoginError('')
                }}
                placeholder="Nhập mã tài khoản..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <KeyRound className="h-3.5 w-3.5 text-blue-600" />
                Mã PIN (4 số)
              </label>
              <input
                type="password"
                inputMode="numeric"
                autoComplete="current-password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value)
                  setLoginError('')
                }}
                placeholder="••••"
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 font-mono text-base font-bold tracking-widest text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {loginError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
                {loginError}
              </div>
            )}

            <Button type="submit" className="w-full" size="lg">
              Vào học ngay
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </SpotlightCard>
      )}

      {/* Discrete Teacher / Admin Entry Link (Locked behind PIN, invisible roster until unlocked) */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => setTeacherOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          {teacherOpen ? 'Ẩn khu vực Quản lý' : 'Khu vực Quản lý (Dành cho Thầy)'}
        </button>
      </div>

      {/* Private Teacher / Parent Management Console */}
      {teacherOpen && (
        <SpotlightCard className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Quản Lý Danh Sách Học Trò (Riêng tư)
              </h2>
            </div>
            {teacherUnlocked && (
              <div className="flex items-center gap-2">
                <Badge tone="emerald">{accounts.length} học trò</Badge>
                <button
                  type="button"
                  onClick={() => setTeacherUnlocked(false)}
                  className="text-xs font-semibold text-slate-500 hover:underline"
                >
                  Khóa lại
                </button>
              </div>
            )}
          </div>

          {!teacherUnlocked ? (
            <form onSubmit={handleTeacherUnlock} className="mt-4 max-w-sm space-y-2.5">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Nhập mã PIN quản lý của Thầy để xem danh sách học trò, lấy link Zalo 1 chạm hoặc tạo tài khoản mới.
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
                  placeholder="Nhập mã PIN quản lý..."
                  className="h-9 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm font-bold outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <Button type="submit" size="sm">
                  Mở khóa
                </Button>
              </div>
              {teacherError && (
                <div className="text-xs font-semibold text-rose-600">{teacherError}</div>
              )}
            </form>
          ) : (
            <div className="mt-4 space-y-6">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[660px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-2">Học trò</th>
                      <th className="py-2">Mã ID</th>
                      <th className="py-2">Lớp</th>
                      <th className="py-2">PIN</th>
                      <th className="py-2">Tiến độ</th>
                      <th className="py-2 text-right">Thao tác</th>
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
                            BT · {prog.examHistory.length} đề · <b>{calculateStudentXp(prog)} XP</b>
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
                                Vào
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
                    placeholder="Tên học trò"
                    className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900"
                  />
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="Ghi chú / Quan hệ"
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
                      placeholder="PIN"
                      className="h-9 w-24 rounded-xl border border-slate-200 bg-white px-3 font-mono text-xs font-bold outline-none dark:border-slate-700 dark:bg-slate-900"
                    />
                    <select
                      value={newBook}
                      onChange={(e) => setNewBook(e.target.value as TextbookSeries)}
                      className="h-9 flex-1 rounded-xl border border-slate-200 bg-white px-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="KNTT">KNTT</option>
                      <option value="CTST">CTST</option>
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
                    placeholder="Mục tiêu học tập..."
                    className="h-8 min-w-[180px] flex-1 rounded-xl border border-slate-200 bg-white px-3 text-xs outline-none dark:border-slate-700 dark:bg-slate-900"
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
                    Sao lưu &amp; Đồng bộ tiến độ (JSON)
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setBackupText(exportBackupJson())
                        setBackupNotice('Đã xuất dữ liệu JSON.')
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
                          res.ok ? '✓ Đã khôi phục thành công!' : res.error || 'Lỗi nhập dữ liệu',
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
                  placeholder="Dán chuỗi JSON backup vào đây để khôi phục..."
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
