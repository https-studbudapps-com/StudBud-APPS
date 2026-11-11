import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Electrical Kit™ by STUDBUD Apps',
  description:
    "Study kit for electrical students: Ohm's law solver, resistor colour codes, series/parallel, AC, three-phase power and a formula sheet.",
  generator: 'v0.app',
  applicationName: 'Electrical Kit',
  authors: [{ name: 'Brad MacINTYRE' }],
  creator: 'Brad MacINTYRE',
  publisher: 'STUDBUD Apps',
  other: { copyright: `© ${new Date().getFullYear()} STUDBUD Apps. All rights reserved.` },
  appleWebApp: { capable: true, title: 'Elec Kit', statusBarStyle: 'default' },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  viewportFit: 'cover',
  themeColor: '#1e2a44',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
