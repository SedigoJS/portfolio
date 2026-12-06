import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Joshua Sedigo — Software Engineer | Fullstack & AI',
  description:
    'Fullstack engineer building web apps and AI automation end to end — React, Next.js, TypeScript, Python, PostgreSQL.',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0E0D12',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
