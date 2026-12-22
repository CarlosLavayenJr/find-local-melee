import { unstable_cache } from 'next/cache'
import type { Tournament } from './startgg'

const API_URL = 'https://grpcweb.parry.gg/parrygg.services.TournamentService/GetTournaments'
const MELEE_SLUG = 'super-smash-bros-melee'
const PAGE_SIZE = 100
const CONCURRENCY = 4
// parry.gg can't filter by game, date or location; recent event activity is the narrowest filter it offers.
const ACTIVITY_WINDOW_DAYS = 90
const DAY_MS = 24 * 60 * 60 * 1000

interface ParryTournament {
  id: string
  name: string
  startDate?: string
  numAttendees?: number
  locationType?: string
  slugs?: Array<{ slug: string; type?: string }>
  images?: Array<{ url: string; type?: string }>
  events?: Array<{ game?: { slug?: string } }>
  address?: {
    latitude?: number
    longitude?: number
    locality?: string
    administrativeAreaLevel1?: string
    formattedAddress?: string
  }
}

interface ParryResponse {
  tournaments?: ParryTournament[]
  paginationResponse?: { totalCount?: string }
}

async function fetchPage(pageNumber: number, eventUpdatedSince: string): Promise<ParryResponse> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (process.env.PARRYGG_API_KEY) headers['X-API-KEY'] = process.env.PARRYGG_API_KEY

  const res = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      filter: { eventUpdatedSince },
      sortOrder: 'TOURNAMENTS_SORT_ORDER_HOME',
      paginationRequest: { pageSize: PAGE_SIZE, pageNumber },
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  })

  if (!res.ok) {
    throw new Error(`parry.gg API error: ${res.status} ${res.statusText}`)
  }

  return res.json()
}

function toTournament(t: ParryTournament): Tournament | null {
  const slug = (t.slugs?.find((s) => s.type === 'SLUG_TYPE_PRIMARY') ?? t.slugs?.[0])?.slug
  if (!slug || !t.startDate || t.address?.latitude == null || t.address.longitude == null) return null

  const stateCode = t.address.formattedAddress?.match(/, ([A-Z]{2}) \d{5}/)?.[1]

  return {
    id: t.id,
    name: t.name,
    source: 'parry.gg',
    url: `https://parry.gg/${encodeURIComponent(slug)}`,
    city: t.address.locality ?? null,
    addrState: stateCode ?? t.address.administrativeAreaLevel1 ?? null,
    lat: t.address.latitude,
    lng: t.address.longitude,
    startAt: Math.floor(Date.parse(t.startDate) / 1000),
    numAttendees: t.numAttendees ?? null,
    images: (t.images ?? []).map((img) => ({
      url: img.url,
      type: img.type === 'IMAGE_TYPE_BANNER' ? 'banner' : 'other',
      ratio: null,
    })),
  }
}

const fetchUpcomingMelee = unstable_cache(
  async (): Promise<Tournament[]> => {
    const since = new Date(Date.now() - ACTIVITY_WINDOW_DAYS * DAY_MS).toISOString()
    const first = await fetchPage(1, since)
    const pageCount = Math.ceil(Number(first.paginationResponse?.totalCount ?? 0) / PAGE_SIZE)
    const all = [...(first.tournaments ?? [])]

    for (let page = 2; page <= pageCount; page += CONCURRENCY) {
      const batch = Array.from({ length: Math.min(CONCURRENCY, pageCount - page + 1) }, (_, i) =>
        fetchPage(page + i, since),
      )
      for (const res of await Promise.all(batch)) all.push(...(res.tournaments ?? []))
    }

    const unique = new Map(all.map((t) => [t.id, t]))
    return [...unique.values()]
      .filter(
        (t) =>
          t.locationType !== 'LOCATION_TYPE_ONLINE' &&
          t.events?.some((e) => e.game?.slug === MELEE_SLUG),
      )
      .map(toTournament)
      .filter((t): t is Tournament => t !== null && t.startAt * 1000 > Date.now())
  },
  ['parrygg-upcoming-melee'],
  { revalidate: 1800 },
)

function distanceMiles(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const rad = Math.PI / 180
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2
  return 2 * 3958.8 * Math.asin(Math.sqrt(a))
}

export async function fetchParryTournaments(
  lat: number,
  lng: number,
  radiusMiles: number,
): Promise<Tournament[]> {
  const upcoming = await fetchUpcomingMelee()
  return upcoming.filter(
    (t) =>
      t.startAt * 1000 > Date.now() &&
      distanceMiles(lat, lng, t.lat!, t.lng!) <= radiusMiles,
  )
}
