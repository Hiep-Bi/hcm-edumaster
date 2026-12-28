import { Suspense } from 'react'
import { AccountsClient } from '@/components/accounts-client'

export default function AccountsPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          Đang tải danh sách tài khoản học trò...
        </div>
      }
    >
      <AccountsClient />
    </Suspense>
  )
}
