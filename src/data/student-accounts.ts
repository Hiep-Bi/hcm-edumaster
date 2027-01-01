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
  role?: 'student' | 'admin'
  createdAt?: string
}

export interface HomeworkAssignment {
  id: string
  targetStudentId: string | null
  targetGrade: Grade | null
  title: string
  note: string
  targetLink: string
  targetCount: number
  dueLabel: string
  createdAt: string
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
  wrongPracticeIds?: string[]
  examHistory: ExamAttemptSummary[]
  lastActiveAt: string | null
}

export const EMPTY_PROGRESS: StudentProgress = {
  completedLessonIds: [],
  solvedPracticeIds: [],
  wrongPracticeIds: [],
  examHistory: [],
  lastActiveAt: null,
}

/** Mã PIN mặc định để mở chế độ Giáo viên / Phụ huynh (quản lý danh sách học trò) */
export const TEACHER_ADMIN_PIN = '2027'

/**
 * Danh sách tài khoản học trò khởi tạo sẵn cho hệ thống Thầy Hịp Academy.
 * Mỗi học trò có mã đăng nhập riêng (dùng cho Link Zalo 1 chạm: ?student=<id>) và PIN 4 số.
 */
export const DEFAULT_STUDENT_ACCOUNTS: StudentAccount[] = [
  {
    id: 'thayhip',
    displayName: 'Thầy Hịp (Admin)',
    subtitle: 'Giáo viên · Toàn bộ Lớp 1–12',
    grade: 12,
    textbook: 'KNTT',
    pin: '2027',
    avatar: '👨‍🏫',
    accent: 'blue',
    role: 'admin',
    goalNote: 'Quản trị toàn bộ hệ thống Thầy Hịp Academy · 27.500+ bài · 103 đề · Siêu Lab 6 Khu',
  },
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
    displayName: 'Bin (Lớp 5)',
    subtitle: 'Em bạn gái · Lớp 5 (Tiểu học)',
    grade: 5,
    textbook: 'KNTT',
    pin: '0404',
    avatar: '🦁',
    accent: 'amber',
    goalNote: 'Toán 5 (Số thập phân, Tỉ số %, Chuyển động, Ôn vào 6) & Tiếng Việt 5',
  },
  {
    id: 'tho4',
    displayName: 'Bé Thỏ',
    subtitle: 'Cháu · Lớp 5 (Tiểu học)',
    grade: 5,
    textbook: 'KNTT',
    pin: '4444',
    avatar: '🐰',
    accent: 'emerald',
    goalNote: 'Toán 5 (Số thập phân, Tỉ số %, Chuyển động, Ôn vào 6) & Tiếng Việt 5',
  },
  {
    id: 'thienan5',
    displayName: 'Thiên Ân',
    subtitle: 'Học trò · Lớp 5 (Tiểu học)',
    grade: 5,
    textbook: 'KNTT',
    pin: '0505',
    avatar: '🌟',
    accent: 'cyan',
    goalNote: 'Toán 5 (Số thập phân, Tỉ số %, Hình phẳng, Ôn vào 6), Tiếng Việt 5 & Tiếng Anh 5',
  },
  {
    id: 'khanhngoc12',
    displayName: 'Khánh Ngọc',
    subtitle: 'Học trò · Lớp 12 (Ôn ĐH)',
    grade: 12,
    textbook: 'KNTT',
    pin: '1234',
    avatar: '✨',
    accent: 'rose',
    goalNote: 'Chinh phục Tốt nghiệp THPT 2027 & ĐGNL V-ACT ĐHQG-HCM',
  },
  {
    id: 'minhkhang9',
    displayName: 'Minh Khang',
    subtitle: 'Học trò · Lớp 9 (Ôn vào 10 TP.HCM)',
    grade: 9,
    textbook: 'KNTT',
    pin: '9090',
    avatar: '🔥',
    accent: 'blue',
    goalNote: 'Tuyển sinh 10 TP.HCM 2027 · CV 14084 (Toán – Văn – Tiếng Anh) & KHTN 9',
  },
]

export function calculateStudentXp(progress: StudentProgress): number {
  return (
    progress.solvedPracticeIds.length * 10 +
    progress.completedLessonIds.length * 30 +
    progress.examHistory.length * 50
  )
}
