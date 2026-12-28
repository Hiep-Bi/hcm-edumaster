import type { Grade, TextbookSeries } from '@/types/domain'

export type AccountAccent = 'blue' | 'rose' | 'emerald' | 'amber' | 'violet' | 'cyan'

export interface StudentAccount {
  id: string
  displayName: string
  subtitle: string
  grade: Grade
  textbook: TextbookSeries
  pin: string
  avatar: string
  accent: AccountAccent
  goalNote: string
  createdAt?: string
}

export interface ExamAttemptSummary {
  id: string
  examSlug: string
  examTitle: string
  score: number
  maxScore: number
  submittedAt: string
  weakTopics: string[]
}

export interface StudentProgress {
  completedLessonIds: string[]
  solvedPracticeIds: string[]
  examHistory: ExamAttemptSummary[]
  lastActiveAt: string | null
}

export const EMPTY_PROGRESS: StudentProgress = {
  completedLessonIds: [],
  solvedPracticeIds: [],
  examHistory: [],
  lastActiveAt: null,
}

/** Mã PIN mặc định để mở chế độ Giáo viên / Phụ huynh (quản lý danh sách học trò) */
export const TEACHER_ADMIN_PIN = '2027'

/**
 * Danh sách 6 tài khoản học trò khởi tạo sẵn cho hệ thống HCM-EduMaster.
 * Mỗi học trò có mã đăng nhập riêng (dùng cho Link Zalo 1 chạm: ?student=<id>) và PIN 4 số.
 */
export const DEFAULT_STUDENT_ACCOUNTS: StudentAccount[] = [
  {
    id: 'xaxi8',
    displayName: 'Xá Xị',
    subtitle: 'Học trò · Lớp 8 (THCS)',
    grade: 8,
    textbook: 'KNTT',
    pin: '8888',
    avatar: '🥤',
    accent: 'cyan',
    goalNote: 'Nắm chắc Toán 8 (HĐT, Thalès, Đồng dạng), KHTN, Văn & Tiếng Anh',
  },
  {
    id: 'bin12',
    displayName: 'Bin (Lớp 12)',
    subtitle: 'Học trò · Lớp 12 (Ôn ĐH)',
    grade: 12,
    textbook: 'KNTT',
    pin: '1212',
    avatar: '🚀',
    accent: 'violet',
    goalNote: 'Chinh phục Tốt nghiệp THPT 2027 & ĐGNL V-ACT ĐHQG-HCM',
  },
  {
    id: 'zangbeu12',
    displayName: 'Zang Bếu',
    subtitle: 'Học trò · Lớp 12 (Ôn ĐH)',
    grade: 12,
    textbook: 'KNTT',
    pin: '1222',
    avatar: '🐻',
    accent: 'amber',
    goalNote: 'Chinh phục Tốt nghiệp THPT 2027 & ĐGNL V-ACT ĐHQG-HCM',
  },
  {
    id: 'bin9',
    displayName: 'Bin (Cháu · Lớp 9)',
    subtitle: 'Cháu · Lớp 9 (Ôn vào 10 TP.HCM)',
    grade: 9,
    textbook: 'KNTT',
    pin: '0909',
    avatar: '⚡',
    accent: 'blue',
    goalNote: 'Tuyển sinh 10 TP.HCM 2027 · CV 14084 (Toán – Văn – Tiếng Anh)',
  },
  {
    id: 'tien9',
    displayName: 'Bé Tiền',
    subtitle: 'Cháu · Lớp 9 (Ôn vào 10 TP.HCM)',
    grade: 9,
    textbook: 'KNTT',
    pin: '9999',
    avatar: '🌸',
    accent: 'rose',
    goalNote: 'Tuyển sinh 10 TP.HCM 2027 · CV 14084 (Toán – Văn – Tiếng Anh)',
  },
  {
    id: 'bin4',
    displayName: 'Bin (Lớp 4)',
    subtitle: 'Em bạn gái · Lớp 4 (Tiểu học)',
    grade: 4,
    textbook: 'KNTT',
    pin: '0404',
    avatar: '🦁',
    accent: 'amber',
    goalNote: 'Toán 4 (Phân số, Tổng–Hiệu, TBC) & Tiếng Việt 4 (Luyện từ, Tập làm văn)',
  },
  {
    id: 'tho4',
    displayName: 'Bé Thỏ',
    subtitle: 'Cháu · Lớp 4 (Tiểu học)',
    grade: 4,
    textbook: 'KNTT',
    pin: '4444',
    avatar: '🐰',
    accent: 'emerald',
    goalNote: 'Toán 4 (Phân số, Tổng–Hiệu, TBC) & Tiếng Việt 4 (Luyện từ, Tập làm văn)',
  },
]

export function calculateStudentXp(progress: StudentProgress): number {
  return (
    progress.solvedPracticeIds.length * 10 +
    progress.completedLessonIds.length * 30 +
    progress.examHistory.length * 50
  )
}
