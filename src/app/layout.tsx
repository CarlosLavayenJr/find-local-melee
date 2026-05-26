import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'] })

export const metadata: Metadata = {
  title: 'CFL Melee',
  description: 'Central Florida Super Smash Bros. Melee — tournaments, rankings, streams',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} min-h-screen antialiased`}
        style={{ background: 'var(--bg-main)', color: 'var(--text-primary)' }}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
