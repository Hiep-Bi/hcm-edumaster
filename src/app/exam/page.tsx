import { Suspense } from 'react'
import { ExamRoomClient } from '@/components/exam-room-client'

export default function ExamPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang mở phòng thi...
        </div>
      }
    >
      <ExamRoomClient />
    </Suspense>
  )
}
