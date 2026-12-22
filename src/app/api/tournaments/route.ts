import { NextRequest, NextResponse } from 'next/server'
import { fetchTournaments } from '@/lib/startgg'
import { fetchParryTournaments } from '@/lib/parrygg'

export const maxDuration = 30

async function fetchStartgg(lat: number, lng: number, radius: number) {
  const apiKey = process.env.STARTGG_API_KEY
  if (!apiKey) throw new Error('STARTGG_API_KEY is not configured')
  return fetchTournaments(lat, lng, radius, apiKey)
}

export async function POST(req: NextRequest) {
  const { lat, lng, radius } = await req.json()

  if (lat == null || lng == null || !radius) {
    return NextResponse.json({ error: 'Missing lat, lng, or radius' }, { status: 400 })
  }

  const sources = ['start.gg', 'parry.gg']
  const results = await Promise.allSettled([
    fetchStartgg(lat, lng, radius),
    fetchParryTournaments(lat, lng, radius),
  ])

  const failedSources = sources.filter((source, i) => {
    const result = results[i]
    if (result.status === 'fulfilled') return false
    console.error(`${source} search failed:`, result.reason)
    return true
  })

  if (failedSources.length === sources.length) {
    return NextResponse.json({ error: 'Could not load tournaments' }, { status: 502 })
  }

  const tournaments = results
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .sort((a, b) => a.startAt - b.startAt)

  return NextResponse.json({ tournaments, failedSources })
}
