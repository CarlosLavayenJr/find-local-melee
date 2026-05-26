import Link from 'next/link'
import { sanityClient } from '@/sanity/client'
import {
  featuredTournamentSeriesQuery,
  type TournamentSeries,
} from '@/sanity/queries'
import SeriesCard from './SeriesCard'

export const revalidate = 300

async function getFeaturedSeries(): Promise<TournamentSeries | null> {
  try {
    return await sanityClient.fetch<TournamentSeries | null>(
      featuredTournamentSeriesQuery
    )
  } catch {
    return null
  }
}

export default async function TournamentVibes() {
  const series = await getFeaturedSeries()

  return (
    <section className="max-w-[1200px] mx-auto px-6 pb-16">
      <div className="mb-6 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <Link
            href="/our-tournaments"
            className="group inline-flex items-baseline gap-2"
          >
            <h2
              className="text-2xl font-bold mb-1 transition-colors"
              style={{ letterSpacing: '-0.02em', color: 'var(--text-primary)' }}
            >
              A Look at our Tournaments
            </h2>
            <span
              className="text-lg transition-transform group-hover:translate-x-0.5"
              style={{ color: 'var(--accent)' }}
              aria-hidden
            >
              →
            </span>
          </Link>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Latest from our recurring events — Central Florida
          </p>
        </div>
        <Link
          href="/our-tournaments"
          className="text-sm font-medium underline"
          style={{ color: 'var(--accent)' }}
        >
          View all →
        </Link>
      </div>

      {series ? (
        <SeriesCard series={series} />
      ) : (
        <div
          className="rounded-xl px-5 py-10 text-center"
          style={{
            background: 'var(--bg-card)',
            border: '1px dashed var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          <p className="text-sm mb-2">No tournament posts yet.</p>
          <p className="text-xs">
            Add one in the{' '}
            <a href="/studio" className="underline" style={{ color: 'var(--accent)' }}>
              CMS
            </a>
            .
          </p>
        </div>
      )}
    </section>
  )
}
