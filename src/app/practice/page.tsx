import { Suspense } from 'react'
import { PracticeArenaClient } from '@/components/practice-arena-client'

export const metadata = {
  title: 'Luyện Tập Đa Môn & Vận Dụng Cao 9–10đ (Lớp 1–12) · Thầy Hịp Academy',
  description:
    'Kho 27.500+ bài tập K-12 đủ mọi môn bám sát đề thi thật TS10 TP.HCM & TN THPT từ cơ bản đến Vận dụng cao 9–10 điểm.',
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang tải kho bài tập...
        </div>
      }
    >
      <PracticeArenaClient />
    </Suspense>
  )
}
