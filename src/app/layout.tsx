import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { StudentProvider } from '@/components/student-provider'
import { AuthGate } from '@/components/auth-gate'
import { Navbar } from '@/components/navbar'

export const metadata: Metadata = {
  title: 'Thầy Hịp Academy · Nền tảng Học tập, Luyện thi & Chấm AI (Lớp 1–12 TP.HCM)',
  description:
    'Đủ 12 khối Lớp 1–12 chuẩn SGK Kết nối tri thức & Chân trời sáng tạo TP.HCM: Tiểu học Toán–Tiếng Việt, CV 7991, Tuyển sinh 10 TP.HCM 2027 (CV 14084), TN THPT 2027 & V-ACT.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <StudentProvider>
            <AuthGate>
              <Navbar />
              <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
                {children}
              </main>
            </AuthGate>
          </StudentProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
