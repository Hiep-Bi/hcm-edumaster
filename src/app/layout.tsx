import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'

export const metadata: Metadata = {
  title: 'HCM-EduMaster · Nền tảng Học tập, Luyện thi & Chấm AI (Lớp 6–12 TP.HCM)',
  description:
    'Luyện thi chuẩn Công văn 7991, Tuyển sinh lớp 10 TP.HCM 2027, Tốt nghiệp THPT 2027 và ĐGNL ĐHQG-HCM V-ACT với AI chấm tự luận Văn & Toán viết tay.',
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
          <Navbar />
          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
