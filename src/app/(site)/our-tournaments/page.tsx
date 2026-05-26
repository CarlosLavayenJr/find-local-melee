import type { Metadata } from 'next'
import { sanityClient } from '@/sanity/client'
import {
  allTournamentSeriesQuery,
  type TournamentSeries,
} from '@/sanity/queries'
import SeriesCard from '@/components/SeriesCard'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Our Tournaments — CFL Melee',
  description:
    'A look at the recurring Super Smash Bros. Melee tournaments around Central Florida — photos, video, and vibes.',
}

async function getAllSeries(): Promise<TournamentSeries[]> {
  try {
    return await sanityClient.fetch<TournamentSeries[]>(allTournamentSeriesQuery)
  } catch {
    return []
  }
}

export default async function OurTournamentsPage() {
  const series = await getAllSeries()

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold mb-1"
          style={{ letterSpacing: '-0.02em', color: 'var(--text-primary)' }}
        >
          A Look at our Tournaments
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Pics, clips, and the vibe of every recurring CFL Melee event
        </p>
      </div>

      {series.length === 0 ? (
        <div
          className="rounded-xl px-5 py-16 text-center"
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
      ) : (
        <div className="flex flex-col gap-8">
          {series.map((s) => (
            <SeriesCard key={s._id} series={s} />
          ))}
        </div>
      )}
    </div>
  )
}
