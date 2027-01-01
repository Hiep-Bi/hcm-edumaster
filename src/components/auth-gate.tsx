'use client'

import { useState } from 'react'
import { Eye, EyeOff, GraduationCap, KeyRound, Lock, LogIn, Moon, ShieldCheck, Sparkles, Sun, User } from 'lucide-react'
import { useStudent } from '@/components/student-provider'
import { useTheme } from '@/components/theme-provider'
import type { Grade } from '@/types/domain'

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { activeStudent, isGuest, ready, loginWithPinAsync, enterGuestPreview, logout } = useStudent()
  const { theme, toggleTheme } = useTheme()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Block rendering any protected UI until session hydration completes
  if (!ready) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 text-white shadow-md">
          <GraduationCap className="h-6 w-6 animate-pulse" />
        </div>
        <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
          Đang kiểm tra phiên đăng nhập...
        </p>
      </div>
    )
  }

  // Strict Private Login Wall — blocks 100% of routes until authenticated
  if (!activeStudent) {
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      setError(null)
      if (!username.trim() || !password.trim()) {
        setError('Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.')
        return
      }
      setSubmitting(true)
      const res = await loginWithPinAsync(username, password)
      setSubmitting(false)
      if (!res.ok) {
        setError(res.error ?? 'Tài khoản hoặc mật khẩu không đúng.')
      }
    }

    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-cyan-50/40 px-4 py-10 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        {/* Soft decorative radial glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl dark:bg-blue-600/20" />

        {/* Theme toggle top-right */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Đổi giao diện Sáng / Tối"
          className="absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-xs transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <div className="relative w-full max-w-md rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-xl backdrop-blur-xl sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
          {/* Brand */}
          <div className="flex flex-col items-center text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 text-white shadow-lg">
              <GraduationCap className="h-7 w-7" />
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700 dark:border-blue-900 dark:bg-blue-950/70 dark:text-blue-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Cổng Học Tập Riêng Tư · Lớp 1–12
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Đăng nhập Thầy Hịp Academy
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Vui lòng đăng nhập bằng tài khoản học sinh do <b>Thầy Hịp</b> cấp để truy cập bài học, kho luyện tập, phòng thi và Siêu Phòng Lab.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="gate-username"
                className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Tên đăng nhập
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="gate-username"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="Nhập tên tài khoản được cấp..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-3.5 pl-10 text-sm font-semibold text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="gate-password"
                className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Mật khẩu
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="gate-password"
                  type={showPwd ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (error) setError(null)
                  }}
                  placeholder="Nhập mật khẩu..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-11 pl-10 text-sm font-semibold text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300"
              >
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 py-3 text-sm font-extrabold text-white shadow-md transition hover:opacity-95 active:scale-[0.99] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {submitting ? 'Đang đồng bộ tài khoản Cloud...' : 'Đăng nhập vào lớp học'}
            </button>
          </form>

          <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Phụ huynh, Thầy cô &amp; Học sinh muốn trải nghiệm thử?</span>
            </div>
            <p className="mt-1 text-center text-[11px] text-slate-500 dark:text-slate-400">
              Vào xem ngay Phòng Lab 3D, lời giải từng bước &amp; đề mẫu không cần đăng nhập:
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(
                [
                  { grade: 5 as Grade, label: 'Thử Lớp 5', sub: 'Tiểu học' },
                  { grade: 9 as Grade, label: 'Thử Lớp 9', sub: 'Ôn vào 10' },
                  { grade: 12 as Grade, label: 'Thử Lớp 12', sub: 'THPT & ĐGNL' },
                ] as const
              ).map((item) => (
                <button
                  key={item.grade}
                  type="button"
                  onClick={() => enterGuestPreview(item.grade)}
                  className="flex flex-col items-center rounded-xl border border-cyan-200/90 bg-cyan-50/70 px-2 py-2 text-center transition hover:border-cyan-400 hover:bg-cyan-100/70 active:scale-[0.98] dark:border-cyan-900 dark:bg-cyan-950/40 dark:hover:border-cyan-700"
                >
                  <span className="text-xs font-extrabold text-cyan-800 dark:text-cyan-200">
                    {item.label}
                  </span>
                  <span className="text-[10px] font-medium text-cyan-700/80 dark:text-cyan-400">
                    {item.sub}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] text-slate-400 dark:text-slate-500">
              Nhắn Zalo <b>093 395 88 16</b> để nhận tài khoản riêng lưu tiến độ Cloud cho con.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {isGuest && (
        <div className="border-b border-cyan-200 bg-cyan-50/90 px-4 py-2 text-xs text-cyan-950 dark:border-cyan-900/80 dark:bg-cyan-950/60 dark:text-cyan-100">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-cyan-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                <Sparkles className="h-3 w-3" />
                TRẢI NGHIỆM NHANH
              </span>
              <span className="font-medium">
                Đang xem <b>Lớp {activeStudent.grade}</b> · Đổi nhanh:
              </span>
              <div className="inline-flex gap-1">
                {([5, 9, 12] as Grade[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => enterGuestPreview(g)}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition ${
                      activeStudent.grade === g
                        ? 'bg-cyan-700 text-white'
                        : 'bg-white text-cyan-800 hover:bg-cyan-100 dark:bg-slate-900 dark:text-cyan-200'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://zalo.me/0933958816"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-cyan-700 underline underline-offset-2 hover:text-cyan-900 dark:text-cyan-300"
              >
                Xin tài khoản Cloud (Zalo 093 395 88 16)
              </a>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900"
              >
                <LogIn className="h-3 w-3" />
                Đăng nhập
              </button>
            </div>
          </div>
        </div>
      )}
      {children}
    </>
  )
}
