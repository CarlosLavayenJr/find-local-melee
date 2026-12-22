import Image from 'next/image'
import { prHistory } from '@/data/prHistory'
import { worldRanks } from '@/data/worldRanks'
import { photoFor, canonicalName, type PlayerPhoto } from '@/data/playerPhotos'

type PlayerEraStats = {
  name: string // display tag (most recent in window)
  photo: PlayerPhoto
  appearances: number
  editionsInWindow: number
  bestRank: number
  timesFirst: number
  bestWorld?: { rank: number; list: string }
}

function editionYear(edition: string, date: string): number {
  const m = edition.match(/\d{4}/)
  return Number(m ? m[0] : date.slice(0, 4))
}

// Players with photos who were PR'd in [from, to], ranked by era prominence.
function computeEraStats(from: number, to: number, limit: number): PlayerEraStats[] {
  const editions = prHistory.filter((e) => {
    const y = editionYear(e.edition, e.date)
    return y >= from && y <= to
  })
  const byPlayer = new Map<string, PlayerEraStats>()
  for (const e of editions) {
    for (const p of e.players) {
      const key = canonicalName(p.name)
      const photo = photoFor(p.name)
      if (!photo) continue
      const cur = byPlayer.get(key)
      if (cur) {
        cur.appearances += 1
        cur.bestRank = Math.min(cur.bestRank, p.rank)
        if (p.rank === 1) cur.timesFirst += 1
        cur.name = p.name // editions iterate newest-first; keep first seen
      } else {
        byPlayer.set(key, {
          name: p.name,
          photo,
          appearances: 1,
          editionsInWindow: editions.length,
          bestRank: p.rank,
          timesFirst: p.rank === 1 ? 1 : 0,
        })
      }
    }
  }
  // best world rank within the window years
  for (const [key, stats] of byPlayer) {
    const canonical = Object.keys(worldRanks).find(
      (k) => canonicalName(k) === key
    )
    if (!canonical) continue
    let best: { rank: number; list: string } | undefined
    for (const [year, wr] of Object.entries(worldRanks[canonical])) {
      const y = Number(year)
      if (y >= from && y <= to && (!best || wr.rank < best.rank)) best = wr
    }
    stats.bestWorld = best
  }
  return Array.from(byPlayer.values())
    .sort(
      (a, b) =>
        a.bestRank - b.bestRank ||
        b.timesFirst - a.timesFirst ||
        b.appearances - a.appearances
    )
    .slice(0, limit)
}

function statLine(s: PlayerEraStats): string {
  const parts: string[] = []
  if (s.timesFirst > 0) {
    parts.push(`${s.timesFirst}× CFL #1`)
  } else {
    parts.push(`CFL peak #${s.bestRank}`)
  }
  parts.push(`PR'd ${s.appearances}/${s.editionsInWindow}`)
  return parts.join(' · ')
}

export default function EraSpotlight({
  from,
  to,
  limit = 8,
}: {
  from: number
  to: number
  limit?: number
}) {
  const players = computeEraStats(from, to, limit)
  if (players.length === 0) return null
  return (
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
      {players.map((s) => (
        <figure key={s.name.toLowerCase()} className="m-0">
          <div
            className="relative rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border)' }}
          >
            <div className="relative" style={{ aspectRatio: '4 / 5' }}>
              <Image
                src={s.photo.src}
                alt={s.name}
                fill
                sizes="(max-width: 640px) 50vw, 270px"
                className="object-cover"
                style={{ objectPosition: s.photo.pos ?? 'center' }}
              />
              {s.bestWorld && (
                <span
                  className="absolute top-2 right-2 text-[10px] font-bold px-1.5 py-0.5 rounded"
                  title={s.bestWorld.list}
                  style={{
                    background:
                      s.bestWorld.rank <= 10 ? '#f5c542' : 'rgba(10,10,10,0.85)',
                    color: s.bestWorld.rank <= 10 ? '#141414' : '#f5c542',
                    border:
                      s.bestWorld.rank <= 10
                        ? 'none'
                        : '1px solid rgba(245,197,66,0.45)',
                  }}
                >
                  #{s.bestWorld.rank} world
                </span>
              )}
              <div
                className="absolute inset-x-0 bottom-0 px-2.5 pt-9 pb-2"
                style={{
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.95))',
                }}
              >
                <p
                  className="font-extrabold text-white truncate text-base"
                  style={{
                    letterSpacing: '-0.01em',
                    textShadow: '0 1px 4px rgba(0,0,0,0.9)',
                  }}
                >
                  {s.name}
                </p>
                <p
                  className="text-[11px] font-semibold"
                  style={{ color: 'rgba(255,255,255,0.85)' }}
                >
                  {statLine(s)}
                </p>
              </div>
            </div>
          </div>
          <figcaption
            className="mt-1 text-[10px] truncate"
            style={{ color: 'var(--text-muted)' }}
          >
            {s.photo.creditHref ? (
              <a
                href={s.photo.creditHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {s.photo.credit}
              </a>
            ) : (
              s.photo.credit
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
