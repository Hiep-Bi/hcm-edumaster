'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_STUDENT_ACCOUNTS,
  EMPTY_PROGRESS,
  type ExamAttemptSummary,
  type StudentAccount,
  type StudentProgress,
} from '@/data/student-accounts'
import type { Grade, TextbookSeries } from '@/types/domain'

const ACCOUNTS_KEY = 'hcm-edumaster-accounts-v1'
const ACTIVE_ID_KEY = 'hcm-edumaster-active-student-v1'
const PROGRESS_MAP_KEY = 'hcm-edumaster-progress-map-v1'

interface StudentContextValue {
  accounts: StudentAccount[]
  activeStudent: StudentAccount | null
  activeProgress: StudentProgress
  progressById: Record<string, StudentProgress>
  ready: boolean
  loginWithPin: (studentId: string, pin: string) => { ok: boolean; error?: string }
  loginDirect: (studentId: string) => boolean
  logout: () => void
  toggleLessonCompleted: (lessonId: string) => void
  markPracticeSolved: (practiceId: string) => void
  recordExamAttempt: (attempt: Omit<ExamAttemptSummary, 'id' | 'submittedAt'>) => void
  addStudentAccount: (input: {
    displayName: string
    subtitle: string
    grade: Grade
    textbook: TextbookSeries
    pin: string
    avatar: string
    goalNote: string
  }) => StudentAccount
  updateStudentAccount: (id: string, patch: Partial<Omit<StudentAccount, 'id'>>) => void
  deleteStudentAccount: (id: string) => void
  exportBackupJson: () => string
  importBackupJson: (raw: string) => { ok: boolean; error?: string }
}

const StudentContext = createContext<StudentContextValue | null>(null)

function mergeDefaultAccounts(saved: StudentAccount[]): StudentAccount[] {
  const map = new Map<string, StudentAccount>()
  for (const def of DEFAULT_STUDENT_ACCOUNTS) {
    map.set(def.id, def)
  }
  for (const item of saved) {
    // Auto-migrate bin4 & tho4 from old Lớp 4 default to Lớp 5 while keeping custom edits intact
    if ((item.id === 'bin4' || item.id === 'tho4') && item.grade === 4) {
      const def = map.get(item.id)
      if (def) {
        map.set(item.id, { ...item, ...def })
        continue
      }
    }
    map.set(item.id, item)
  }
  return Array.from(map.values())
}

function slugifyId(name: string, grade: Grade): string {
  const base = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(0, 12)
  return `${base || 'hs'}${grade}`
}

export function StudentProvider({ children }: { children: React.ReactNode }) {
  const [accounts, setAccounts] = useState<StudentAccount[]>(DEFAULT_STUDENT_ACCOUNTS)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [progressById, setProgressById] = useState<Record<string, StudentProgress>>({})
  const [ready, setReady] = useState(false)

  // Hydrate accounts, progress, active student & check ?student=<id> magic Zalo link
  useEffect(() => {
    try {
      const rawAcc = window.localStorage.getItem(ACCOUNTS_KEY)
      const hydratedAccounts = rawAcc
        ? mergeDefaultAccounts(JSON.parse(rawAcc) as StudentAccount[])
        : DEFAULT_STUDENT_ACCOUNTS
      setAccounts(hydratedAccounts)

      const rawProg = window.localStorage.getItem(PROGRESS_MAP_KEY)
      if (rawProg) {
        setProgressById(JSON.parse(rawProg) as Record<string, StudentProgress>)
      }

      // Check URL ?student=<id> one-tap Zalo login link first
      const params = new URLSearchParams(window.location.search)
      const urlStudent = params.get('student')?.trim().toLowerCase()
      if (urlStudent && hydratedAccounts.some((a) => a.id.toLowerCase() === urlStudent)) {
        const matched = hydratedAccounts.find((a) => a.id.toLowerCase() === urlStudent)!
        setActiveId(matched.id)
        window.localStorage.setItem(ACTIVE_ID_KEY, matched.id)
      } else {
        const savedActive = window.localStorage.getItem(ACTIVE_ID_KEY)
        if (savedActive && hydratedAccounts.some((a) => a.id === savedActive)) {
          setActiveId(savedActive)
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setReady(true)
    }
  }, [])

  const persistAccounts = useCallback((next: StudentAccount[]) => {
    setAccounts(next)
    try {
      window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }, [])

  const persistProgress = useCallback(
    (updater: (prev: Record<string, StudentProgress>) => Record<string, StudentProgress>) => {
      setProgressById((prev) => {
        const next = updater(prev)
        try {
          window.localStorage.setItem(PROGRESS_MAP_KEY, JSON.stringify(next))
        } catch {
          // ignore
        }
        return next
      })
    },
    [],
  )

  const activeStudent = useMemo(
    () => accounts.find((a) => a.id === activeId) ?? null,
    [accounts, activeId],
  )

  const activeProgress = useMemo<StudentProgress>(
    () => (activeId && progressById[activeId] ? progressById[activeId] : EMPTY_PROGRESS),
    [activeId, progressById],
  )

  const loginWithPin = useCallback(
    (studentId: string, pin: string) => {
      const found = accounts.find((a) => a.id === studentId)
      if (!found) return { ok: false, error: 'Không tìm thấy tài khoản này.' }
      if (found.pin && pin.trim() !== found.pin) {
        return { ok: false, error: 'Mã PIN chưa đúng! Thử lại hoặc hỏi Thầy/Cô nhé.' }
      }
      setActiveId(found.id)
      try {
        window.localStorage.setItem(ACTIVE_ID_KEY, found.id)
      } catch {
        // ignore
      }
      return { ok: true }
    },
    [accounts],
  )

  const loginDirect = useCallback(
    (studentId: string) => {
      const found = accounts.find((a) => a.id === studentId)
      if (!found) return false
      setActiveId(found.id)
      try {
        window.localStorage.setItem(ACTIVE_ID_KEY, found.id)
      } catch {
        // ignore
      }
      return true
    },
    [accounts],
  )

  const logout = useCallback(() => {
    setActiveId(null)
    try {
      window.localStorage.removeItem(ACTIVE_ID_KEY)
    } catch {
      // ignore
    }
  }, [])

  const toggleLessonCompleted = useCallback(
    (lessonId: string) => {
      const key = activeId || '_guest'
      persistProgress((prev) => {
        const cur = prev[key] || EMPTY_PROGRESS
        const exists = cur.completedLessonIds.includes(lessonId)
        const nextIds = exists
          ? cur.completedLessonIds.filter((id) => id !== lessonId)
          : [...cur.completedLessonIds, lessonId]
        return {
          ...prev,
          [key]: {
            ...cur,
            completedLessonIds: nextIds,
            lastActiveAt: new Date().toISOString(),
          },
        }
      })
    },
    [activeId, persistProgress],
  )

  const markPracticeSolved = useCallback(
    (practiceId: string) => {
      const key = activeId || '_guest'
      persistProgress((prev) => {
        const cur = prev[key] || EMPTY_PROGRESS
        if (cur.solvedPracticeIds.includes(practiceId)) return prev
        return {
          ...prev,
          [key]: {
            ...cur,
            solvedPracticeIds: [...cur.solvedPracticeIds, practiceId],
            lastActiveAt: new Date().toISOString(),
          },
        }
      })
    },
    [activeId, persistProgress],
  )

  const recordExamAttempt = useCallback(
    (attempt: Omit<ExamAttemptSummary, 'id' | 'submittedAt'>) => {
      const key = activeId || '_guest'
      const entry: ExamAttemptSummary = {
        ...attempt,
        id: `att-${Date.now()}`,
        submittedAt: new Date().toISOString(),
      }
      persistProgress((prev) => {
        const cur = prev[key] || EMPTY_PROGRESS
        return {
          ...prev,
          [key]: {
            ...cur,
            examHistory: [entry, ...cur.examHistory].slice(0, 30),
            lastActiveAt: entry.submittedAt,
          },
        }
      })
    },
    [activeId, persistProgress],
  )

  const addStudentAccount = useCallback(
    (input: {
      displayName: string
      subtitle: string
      grade: Grade
      textbook: TextbookSeries
      pin: string
      avatar: string
      goalNote: string
    }) => {
      let id = slugifyId(input.displayName, input.grade)
      let suffix = 2
      while (accounts.some((a) => a.id === id)) {
        id = `${slugifyId(input.displayName, input.grade)}_${suffix++}`
      }
      const accents: StudentAccount['accent'][] = [
        'blue',
        'rose',
        'emerald',
        'amber',
        'violet',
        'cyan',
      ]
      const created: StudentAccount = {
        id,
        displayName: input.displayName.trim(),
        subtitle: input.subtitle.trim() || `Học trò · Lớp ${input.grade}`,
        grade: input.grade,
        textbook: input.textbook,
        pin: input.pin.trim() || '1234',
        avatar: input.avatar || '🎓',
        accent: accents[accounts.length % accents.length],
        goalNote: input.goalNote.trim() || `Ôn tập toàn diện Lớp ${input.grade}`,
        createdAt: new Date().toISOString(),
      }
      persistAccounts([...accounts, created])
      return created
    },
    [accounts, persistAccounts],
  )

  const updateStudentAccount = useCallback(
    (id: string, patch: Partial<Omit<StudentAccount, 'id'>>) => {
      persistAccounts(accounts.map((a) => (a.id === id ? { ...a, ...patch } : a)))
    },
    [accounts, persistAccounts],
  )

  const deleteStudentAccount = useCallback(
    (id: string) => {
      persistAccounts(accounts.filter((a) => a.id !== id))
      if (activeId === id) {
        setActiveId(null)
        try {
          window.localStorage.removeItem(ACTIVE_ID_KEY)
        } catch {
          // ignore
        }
      }
    },
    [accounts, activeId, persistAccounts],
  )

  const exportBackupJson = useCallback(() => {
    return JSON.stringify({ accounts, progressById, exportedAt: new Date().toISOString() }, null, 2)
  }, [accounts, progressById])

  const importBackupJson = useCallback(
    (raw: string) => {
      try {
        const parsed = JSON.parse(raw) as {
          accounts?: StudentAccount[]
          progressById?: Record<string, StudentProgress>
        }
        if (Array.isArray(parsed.accounts)) {
          persistAccounts(mergeDefaultAccounts(parsed.accounts))
        }
        if (parsed.progressById && typeof parsed.progressById === 'object') {
          persistProgress((prev) => ({ ...prev, ...parsed.progressById }))
        }
        return { ok: true }
      } catch {
        return { ok: false, error: 'JSON không hợp lệ — vui lòng kiểm tra lại.' }
      }
    },
    [persistAccounts, persistProgress],
  )

  return (
    <StudentContext.Provider
      value={{
        accounts,
        activeStudent,
        activeProgress,
        progressById,
        ready,
        loginWithPin,
        loginDirect,
        logout,
        toggleLessonCompleted,
        markPracticeSolved,
        recordExamAttempt,
        addStudentAccount,
        updateStudentAccount,
        deleteStudentAccount,
        exportBackupJson,
        importBackupJson,
      }}
    >
      {children}
    </StudentContext.Provider>
  )
}

export function useStudent() {
  const ctx = useContext(StudentContext)
  if (!ctx) {
    throw new Error('useStudent must be used inside StudentProvider')
  }
  return ctx
}
