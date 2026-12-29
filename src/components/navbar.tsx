'use client'

import { useState, useRef, useEffect } from 'react'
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
  ChevronDown,
} from 'lucide-react'
import { useTheme } from './theme-provider'
import { useStudent } from './student-provider'
import { cn } from '@/lib/utils'

const PRIMARY_NAV = [
  { href: '/', label: 'Trang chủ', shortLabel: 'Trang chủ', icon: Home },
  { href: '/learn', label: 'Lý thuyết', shortLabel: 'Lý thuyết', icon: BookOpen },
  { href: '/practice', label: 'Luyện tập', shortLabel: 'Luyện tập', icon: Layers },
  { href: '/exam', label: 'Phòng thi', shortLabel: 'Phòng thi', icon: ClipboardCheck },
  { href: '/vact', label: 'ĐGNL', shortLabel: 'ĐGNL', icon: Brain },
]

const MORE_NAV = [
  { href: '/lab', label: 'Phòng Lab 3D & Mô phỏng', icon: Box },
  { href: '/writing-lab', label: 'Xưởng Viết bài & Chấm AI', icon: PenTool },
  { href: '/admin', label: 'Quản trị Kho đề', icon: Database },
]

export function Navbar() {
  const pathname = usePathname()
  const { theme, toggleTheme } = useTheme()
  const { activeStudent, cloudStatus, logout } = useStudent()
  const [moreOpen, setMoreOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const isMoreActive = MORE_NAV.some((m) => pathname === m.href)

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMoreOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  return (
    <>
      {/* Clean Top Floating Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-blue-600 text-white shadow-2xs">
              <GraduationCap className="h-4.5 w-4.5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                Thầy Hịp Academy
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Lớp 1–12 · TP.HCM
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 rounded-2xl border border-slate-200/80 bg-slate-100/70 p-1 md:flex dark:border-slate-800 dark:bg-slate-900/80">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                    active
                      ? 'bg-white text-blue-600 shadow-2xs dark:bg-slate-800 dark:text-blue-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </Link>
              )
            })}

            {/* Compact Dropdown for Secondary Tools */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all',
                  isMoreActive || moreOpen
                    ? 'bg-white text-blue-600 shadow-2xs dark:bg-slate-800 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white',
                )}
              >
                <span>Tiện ích</span>
                <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', moreOpen && 'rotate-180')} />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  {MORE_NAV.map((item) => {
                    const Icon = item.icon
                    const active = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className={cn(
                          'flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors',
                          active
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800',
                        )}
                      >
                        <Icon className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href="/accounts"
              className={cn(
                'inline-flex h-8.5 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-all',
                activeStudent
                  ? 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/70 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200',
              )}
            >
              {activeStudent ? (
                <>
                  <span
                    title={
                      cloudStatus === 'synced'
                        ? 'Đã đồng bộ Cloud (Singapore)'
                        : cloudStatus === 'syncing'
                          ? 'Đang đồng bộ Cloud...'
                          : 'Chế độ lưu cục bộ'
                    }
                    className={cn(
                      'h-2 w-2 shrink-0 rounded-full',
                      cloudStatus === 'synced'
                        ? 'bg-emerald-500'
                        : cloudStatus === 'syncing'
                          ? 'animate-pulse bg-blue-500'
                          : 'bg-slate-300 dark:bg-slate-600',
                    )}
                  />
                  <span className="max-w-[92px] truncate sm:max-w-[130px]">
                    {activeStudent.displayName}
                  </span>
                  <span className="hidden rounded-md bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white sm:inline">
                    L{activeStudent.grade}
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
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Đổi giao diện Sáng / Tối"
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Dock (5 Clean Core Tabs) */}
      <nav className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 rounded-2xl border border-slate-200/90 bg-white/95 p-1.5 shadow-lg backdrop-blur-xl md:hidden dark:border-slate-800 dark:bg-slate-900/95">
        {PRIMARY_NAV.map((item) => {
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
