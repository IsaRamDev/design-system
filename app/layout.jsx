import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/docs/Sidebar'

const geistSans = Inter({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = JetBrains_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Harbour UI — Design System',
  description: 'A production-grade React component library built with accessibility and flexibility in mind.',
}

/**
 * Root layout — server component.
 * Sets up fonts, global styles, and the two-column docs layout.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-white text-slate-900 font-sans">
        <div className="flex min-h-screen">
          {/* Sidebar — rendered server-side, interactive parts are client components */}
          <Sidebar />

          {/* Main content area */}
          <main className="flex-1 min-w-0 lg:ml-64">
            <div className="max-w-3xl mx-auto px-6 py-12">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  )
}
