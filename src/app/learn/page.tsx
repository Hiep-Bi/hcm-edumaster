import { Suspense } from 'react'
import { LearnHubClient } from '@/components/learn-hub-client'

export default function LearnPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang tải bài học...
        </div>
      }
    >
      <LearnHubClient />
    </Suspense>
  )
}
