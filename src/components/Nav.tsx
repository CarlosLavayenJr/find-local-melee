'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/our-tournaments', label: 'Past Tournaments', short: 'Events' },
  { href: '/rankings', label: 'Power Rankings', short: 'Rankings' },
  { href: '/history', label: 'History', short: 'History' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-40" style={{ background: 'var(--accent)' }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between sm:justify-start gap-4 sm:gap-8 whitespace-nowrap">
        <Link href="/" className="font-bold text-base tracking-tight text-white">
          CFL Melee
        </Link>
        <div className="flex h-full gap-4 sm:gap-6 text-sm">
          {LINKS.map(({ href, label, short }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center font-medium text-white border-b-2 border-t-2 border-t-transparent transition-opacity ${
                  active ? 'border-b-white' : 'border-b-transparent opacity-85 hover:opacity-100'
                }`}
              >
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
