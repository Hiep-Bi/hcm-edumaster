'use client'

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

/** Aceternity-style cursor spotlight card */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(59, 130, 246, 0.14)',
}: {
  children: React.ReactNode
  className?: string
  spotlightColor?: string
}) {
  const divRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return
    const rect = divRef.current.getBoundingClientRect()
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        'relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/90',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

/** Aceternity Moving Border Button for high-priority student actions */
export function MovingBorderButton({
  children,
  className,
  onClick,
  type = 'button',
  disabled = false,
}: {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'group relative inline-flex overflow-hidden rounded-2xl p-[1.5px] transition-transform active:scale-[0.98] disabled:opacity-50',
        className,
      )}
    >
      <span className="aceternity-spin pointer-events-none absolute inset-[-120%] bg-[conic-gradient(from_90deg_at_50%_50%,#3b82f6_0%,#06b6d4_35%,#ec4899_70%,#3b82f6_100%)]" />
      <span className="relative inline-flex h-full w-full items-center justify-center gap-2 rounded-[14.5px] bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-slate-900 dark:bg-slate-950">
        {children}
      </span>
    </button>
  )
}

/** Aceternity Spring Animated Tabs */
export function AnimatedTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  layoutId = 'aceternity-tab-pill',
  className,
}: {
  tabs: Array<{ id: T; label: string; icon?: React.ReactNode; badge?: string | number }>
  activeTab: T
  onChange: (id: T) => void
  layoutId?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/80 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-900',
        className,
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors',
              isActive
                ? 'text-slate-950 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                className="absolute inset-0 rounded-xl bg-white shadow-xs dark:bg-slate-800"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="rounded-full bg-blue-100 px-1.5 py-0.2 text-[10px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/** Aceternity Bento Grid */
export function BentoGrid({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('grid grid-cols-1 gap-4 md:grid-cols-12', className)}>
      {children}
    </div>
  )
}

/** Magic UI-inspired subtle animated Border Beam container */
export function BorderBeamCard({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-[1px] shadow-2xs dark:border-slate-800 dark:bg-slate-900',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-60" />
      <div className="relative z-10 h-full w-full rounded-[23px] bg-white dark:bg-slate-900">
        {children}
      </div>
    </div>
  )
}

/** Subtle Aceternity Dot Grid Background */
export function BackgroundDotAura({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(100,116,139,0.24) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
