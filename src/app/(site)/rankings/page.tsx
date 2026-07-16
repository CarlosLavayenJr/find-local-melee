import type { Metadata } from 'next'
import PowerRankings from '@/components/PowerRankings'

export const metadata: Metadata = {
  title: 'Power Rankings — CFL Melee',
  description:
    'Central Florida Melee power rankings, 2015 to today — from the Hungrybox/Plup era to the current scene, year by year.',
}

export default function Rankings() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold mb-1"
          style={{ letterSpacing: '-0.02em', color: 'var(--text-primary)' }}
        >
          Central Florida Power Rankings
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          A decade of Orlando-area SSBM rankings — pick a year. Live season
          standings are on{' '}
          <a
            href="https://braacket.com/league/7680C6CE-DBD3-4C13-AF3F-9903EA6B1AA9/ranking"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: 'var(--accent-hover)' }}
          >
            Braacket
          </a>
          .
        </p>
      </div>

      <PowerRankings />

      <p
        className="mt-10 text-xs leading-relaxed"
        style={{ color: 'var(--text-muted)' }}
      >
        Data from the{' '}
        <a
          href="https://liquipedia.net/smash/Florida_Power_Rankings/Central_Florida/Melee"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Liquipedia Smash Wiki
        </a>{' '}
        (CC BY-SA 3.0). Movement is vs the previous edition — NEW is a first
        appearance, BACK a return to the PR.
      </p>
    </div>
  )
}
