'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  GraduationCap,
  BookOpen,
  Brain,
  ClipboardCheck,
  PenTool,
  Database,
  Sun,
  Moon,
  Home,
  Users,
  Layers,
  Box,
  LogOut,
} from 'lucide-react'
import { useTheme } from './theme-provider'
import { useStudent } from './student-provider'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/', label: 'Trang chủ', shortLabel: 'Trang chủ', icon: Home, mobile: true },
  { href: '/learn', label: 'Học lý thuyết', shortLabel: 'Lý thuyết', icon: BookOpen, mobile: true },
  { href: '/practice', label: 'Luyện tập', shortLabel: 'Luyện tập', icon: Layers, mobile: true },
  { href: '/vact', label: 'ĐGNL V-ACT', shortLabel: 'V-ACT', icon: Brain, mobile: true },
  { href: '/exam', label: 'Phòng thi', shortLabel: 'Thi thử', icon: ClipboardCheck, mobile: true },
  { href: '/lab', label: 'Phòng Lab', shortLabel: 'Lab', icon: Box, mobile: false },
  { href: '/writing-lab', label: 'Viết bài', shortLabel: 'Viết bài', icon: PenTool, mobile: false },
  { href: '/admin', label: 'Kho đề', shortLabel: 'Kho đề', icon: Database, mobile: false },
]

export function Navbar() {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
  const { activeStudent, logout } = useStudent()

  return (
    <>
      {/* Top Floating Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                HCM-EduMaster
              </div>
              <div className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                Lớp 1–12 · TP.HCM
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-2xl border border-slate-200/80 bg-slate-100/70 p-1 md:flex dark:border-slate-800 dark:bg-slate-900/80">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all',
                    active
                      ? 'bg-white text-blue-600 shadow-xs dark:bg-slate-800 dark:text-blue-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/accounts"
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-all sm:px-3',
                activeStudent
                  ? 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/70 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200',
              )}
            >
              {activeStudent ? (
                <>
                  <span className="text-sm leading-none">{activeStudent.avatar}</span>
                  <span className="max-w-[92px] truncate sm:max-w-[140px]">
                    {activeStudent.displayName}
                  </span>
                  <span className="hidden rounded-md bg-blue-600 px-1.5 py-0.5 text-[10px] text-white sm:inline">
                    Lớp {activeStudent.grade}
                  </span>
                </>
              ) : (
                <>
                  <Users className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Đăng nhập</span>
                </>
              )}
            </Link>

            {activeStudent && (
              <button
                type="button"
                onClick={logout}
                title="Đăng xuất"
                aria-label="Đăng xuất"
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-rose-200 bg-rose-50/80 px-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Thoát</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Đổi giao diện Sáng / Tối"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:px-3 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span className="hidden sm:inline">Sáng</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-slate-600" />
                  <span className="hidden sm:inline">Tối</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Dock (Native App UX for Students on Phones) */}
      <nav className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-lg backdrop-blur-xl md:hidden dark:border-slate-800 dark:bg-slate-900/95">
        {NAV_LINKS.filter((item) => item.mobile).map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors',
                active
                  ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400',
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate">{item.shortLabel}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}
