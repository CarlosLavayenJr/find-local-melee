'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { prHistory, type PREdition, type PRPlayer } from '@/data/prHistory'
import { worldRanks } from '@/data/worldRanks'
import { photoFor } from '@/data/playerPhotos'

// Head icons + full renders scraped from Liquipedia/SmashWiki (public/chars/)
const CHAR_NAMES: Record<string, string> = {
  fox: 'Fox',
  falco: 'Falco',
  puff: 'Jigglypuff',
  sheik: 'Sheik',
  marth: 'Marth',
  cf: 'Captain Falcon',
  peach: 'Peach',
  samus: 'Samus',
  ic: 'Ice Climbers',
  gw: 'Mr. Game & Watch',
  dk: 'Donkey Kong',
  link: 'Link',
  mario: 'Mario',
  luigi: 'Luigi',
  yl: 'Young Link',
  yoshi: 'Yoshi',
  kirby: 'Kirby',
  roy: 'Roy',
}

// Official PR media per edition: CFL Melee graphics + era reveal videos
type EditionMedia =
  | { type: 'graphic'; src: string }
  | { type: 'video'; id: string }
const EDITION_MEDIA: Record<string, EditionMedia> = {
  '2025 Part 2': { type: 'graphic', src: '/pr-graphics/2025-part-2.png' },
  '2025 Part 1': { type: 'graphic', src: '/pr-graphics/2025-part-1.png' },
  '2023 Part 2': { type: 'graphic', src: '/pr-graphics/2023-part-2.png' },
  'Summer 2016': { type: 'video', id: 'MPJg-f-0l94' },
  'Winter 2017': { type: 'video', id: 'UV68nbU3LTg' },
}

const MEDALS = ['#f5c542', '#c9ced6', '#d0885a'] // gold, silver, bronze

function editionYear(e: PREdition): string {
  const m = e.edition.match(/\d{4}/)
  return m ? m[0] : e.date.slice(0, 4)
}

function charCode(c: string): string {
  const code = c.toLowerCase()
  return code === 'gaw' ? 'gw' : code
}

function worldRankFor(name: string, year: string) {
  const canonical = Object.keys(worldRanks).find(
    (k) => k.toLowerCase() === name.toLowerCase()
  )
  return canonical ? worldRanks[canonical][year] : undefined
}

function CharIcons({ chars, size = 18 }: { chars: string[]; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1">
      {chars.map((c) => {
        const code = charCode(c)
        const name = CHAR_NAMES[code] ?? c
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={c}
            src={`/chars/${code}.png`}
            alt={name}
            title={name}
            width={size}
            height={size}
            className="inline-block"
            style={{ imageRendering: 'pixelated' }}
          />
        )
      })}
    </span>
  )
}

function Movement({ diff }: { diff: string | null }) {
  if (!diff || diff === '0') return null
  if (diff === 'NEW' || diff === 'BACK') {
    return (
      <span
        className="text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded"
        style={{ color: '#fff', background: 'rgba(32,142,44,0.85)' }}
      >
        {diff}
      </span>
    )
  }
  const up = diff.startsWith('+')
  return (
    <span
      className="text-[11px] font-bold px-1 py-0.5 rounded"
      style={{
        color: up ? '#7ede7e' : '#ff8a8a',
        background: 'rgba(0,0,0,0.55)',
      }}
    >
      {up ? '▲' : '▼'}{diff.replace(/[+-]/, '')}
    </span>
  )
}

function WorldBadge({ name, year }: { name: string; year: string }) {
  const wr = worldRankFor(name, year)
  if (!wr) return null
  const top10 = wr.rank <= 10
  return (
    <span
      className="text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap"
      title={wr.list}
      style={{
        color: top10 ? '#141414' : MEDALS[0],
        background: top10 ? MEDALS[0] : 'rgba(20,20,20,0.75)',
        border: top10 ? 'none' : '1px solid rgba(245,197,66,0.45)',
      }}
    >
      #{wr.rank} world
    </span>
  )
}

function PlayerTile({ player, year }: { player: PRPlayer; year: string }) {
  const photo = photoFor(player.name)
  const isPodium = player.rank <= 3
  const mainChar = charCode(player.chars[0] ?? 'fox')
  return (
    <div
      className="rounded-xl overflow-hidden relative"
      style={{ border: '1px solid var(--border)' }}
    >
      <div className="relative" style={{ aspectRatio: '4 / 5' }}>
        {photo ? (
          <Image
            src={photo.src}
            alt={player.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
            className="object-cover"
            style={{ objectPosition: photo.pos ?? 'center' }}
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(160deg, rgba(32,142,44,0.35), rgba(20,20,20,0.95))',
            }}
          >
            {/* official Melee render as stand-in until we have a photo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/chars/full/${mainChar}.jpg`}
              alt={CHAR_NAMES[mainChar] ?? player.name}
              className="absolute inset-0 w-full h-full object-cover opacity-90"
              style={{ objectPosition: 'center 15%' }}
            />
          </div>
        )}
        {/* rank badge */}
        <span
          className="absolute top-2 left-2 rounded-lg flex items-center justify-center font-black w-9 h-9 text-lg"
          style={
            isPodium
              ? {
                  background: MEDALS[player.rank - 1],
                  color: '#141414',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.7)',
                }
              : {
                  background: 'rgba(10,10,10,0.9)',
                  color: '#fff',
                  border: '2px solid rgba(255,255,255,0.35)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.7)',
                }
          }
        >
          {player.rank}
        </span>
        <span className="absolute top-1.5 right-1.5">
          <Movement diff={player.diff} />
        </span>
        {/* bottom overlay */}
        <div
          className="absolute inset-x-0 bottom-0 px-2.5 pt-9 pb-2"
          style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.95))' }}
        >
          <p
            className="font-extrabold text-white truncate text-base"
            style={{
              letterSpacing: '-0.01em',
              textShadow: '0 1px 4px rgba(0,0,0,0.9)',
            }}
          >
            {player.name}
          </p>
          <p className="flex items-center gap-1.5 mt-0.5 flex-wrap">
            <CharIcons chars={player.chars} size={15} />
            <WorldBadge name={player.name} year={year} />
          </p>
        </div>
      </div>
    </div>
  )
}

function EditionMediaBanner({ edition }: { edition: string }) {
  const media = EDITION_MEDIA[edition]
  if (!media) return null
  const isVideo = media.type === 'video'
  const href = isVideo
    ? `https://www.youtube.com/watch?v=${media.id}`
    : media.src
  const src = isVideo
    ? `https://i.ytimg.com/vi/${media.id}/maxresdefault.jpg`
    : media.src
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative w-[calc(100%-2rem)] max-w-[760px] mx-auto mt-4 aspect-video rounded-xl overflow-hidden"
      style={{ border: '1px solid var(--border)' }}
    >
      <Image
        src={src}
        priority={!isVideo}
        unoptimized={isVideo}
        fill
        sizes="(max-width: 792px) 100vw, 760px"
        alt={
          isVideo
            ? `${edition} PR reveal video`
            : `Official ${edition} PR graphic`
        }
        className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
      />
      {isVideo && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span
            className="w-11 h-11 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.65)' }}
          >
            <span aria-hidden className="text-white text-sm" style={{ marginLeft: 3 }}>
              ▶
            </span>
          </span>
        </span>
      )}
      <span
        className="absolute bottom-0 inset-x-0 px-3 py-1.5 text-[10px] font-semibold tracking-wide uppercase"
        style={{
          background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
          color: '#fff',
        }}
      >
        {isVideo ? '▶ PR reveal video' : 'Official PR graphic — tap for full size'}
      </span>
    </a>
  )
}

function EditionCard({ edition }: { edition: PREdition }) {
  const year = editionYear(edition)
  const date = new Date(edition.date + 'T00:00:00')
  const dateLabel = isNaN(date.getTime())
    ? edition.date
    : date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  return (
    <section
      className="rounded-2xl overflow-hidden w-full"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
      }}
    >
      <header
        className="px-5 pt-4 pb-3"
        style={{
          borderBottom: '1px solid var(--border)',
          background:
            'linear-gradient(135deg, rgba(32,142,44,0.16), rgba(32,142,44,0) 60%)',
        }}
      >
        <h2
          className="text-base font-bold"
          style={{ letterSpacing: '-0.01em', color: 'var(--text-primary)' }}
        >
          {edition.edition}
        </h2>
        <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
          {dateLabel} · {edition.players.length} ranked
        </p>
      </header>

      <EditionMediaBanner edition={edition.edition} />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 px-4 py-5">
        {edition.players.map((p) => (
          <PlayerTile key={p.rank} player={p} year={year} />
        ))}
      </div>
    </section>
  )
}

export default function PowerRankings() {
  const years = useMemo(() => {
    const ys = Array.from(new Set(prHistory.map(editionYear)))
    return ys.sort((a, b) => Number(b) - Number(a))
  }, [])
  const [year, setYear] = useState(years[0])

  const editions = prHistory.filter((e) => editionYear(e) === year)
  const reigning = editions[0]?.players.find((p) => p.rank === 1)?.name

  return (
    <div>
      <div
        className="no-scrollbar flex gap-2 mb-2 overflow-x-auto pb-2 -mx-1 px-1"
        role="tablist"
        aria-label="Select year"
      >
        {years.map((y) => {
          const active = y === year
          return (
            <button
              key={y}
              role="tab"
              aria-selected={active}
              onClick={() => setYear(y)}
              className="px-4 py-2 rounded-lg text-sm font-bold transition-all shrink-0"
              style={
                active
                  ? {
                      background:
                        'linear-gradient(135deg, var(--accent), var(--accent-hover))',
                      color: '#fff',
                      boxShadow: '0 2px 12px rgba(32,142,44,0.4)',
                    }
                  : {
                      background: 'var(--bg-card)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border)',
                    }
              }
            >
              {y}
            </button>
          )
        })}
      </div>

      {reigning && (
        <p className="text-xs mb-6" style={{ color: 'var(--text-muted)' }}>
          <span style={{ color: MEDALS[0] }}>★</span> #1 in {year}:{' '}
          <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
            {reigning}
          </span>
        </p>
      )}

      <div className="flex flex-col gap-8">
        {editions.map((e) => (
          <EditionCard key={e.edition} edition={e} />
        ))}
      </div>
    </div>
  )
}
