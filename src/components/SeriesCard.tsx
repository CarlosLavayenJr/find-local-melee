import Image from 'next/image'
import { urlFor } from '@/sanity/image'
import type { SeriesMedia, TournamentSeries } from '@/sanity/queries'
import { getStartSeconds, getYouTubeId, youTubeThumb } from '@/lib/video'
import VibesGallery, { type VibesItem } from './VibesGallery'

function getEmbedSrc(rawUrl: string): string | null {
  const youTubeId = getYouTubeId(rawUrl)
  if (youTubeId) {
    const start = getStartSeconds(rawUrl)
    return `https://www.youtube.com/embed/${youTubeId}?autoplay=1${start ? `&start=${start}` : ''}`
  }
  try {
    const url = new URL(rawUrl)
    const host = url.hostname.replace(/^www\./, '')

    if (host === 'vimeo.com') {
      const id = url.pathname.split('/').filter(Boolean)[0]
      if (id) return `https://player.vimeo.com/video/${id}`
    }
    if (host === 'twitch.tv') {
      const parts = url.pathname.split('/').filter(Boolean)
      const videoIdx = parts.indexOf('videos')
      if (videoIdx >= 0 && parts[videoIdx + 1]) {
        return `https://player.twitch.tv/?video=${parts[videoIdx + 1]}`
      }
    }
  } catch {
    return null
  }
  return null
}

function normalizeMedia(m: SeriesMedia): VibesItem {
  if (m._type === 'image') {
    return {
      key: m._key,
      kind: 'image',
      src: urlFor(m).width(1600).fit('max').url(),
      thumb: urlFor(m).width(600).height(400).fit('crop').url(),
      alt: m.alt || m.caption || '',
      caption: m.caption,
    }
  }
  if (m._type === 'videoEmbed') {
    const youTubeId = getYouTubeId(m.url)
    return {
      key: m._key,
      kind: 'embed',
      src: getEmbedSrc(m.url),
      href: m.url,
      thumb: youTubeId ? youTubeThumb(youTubeId) : null,
      caption: m.caption,
    }
  }
  return {
    key: m._key,
    kind: 'file',
    src: m.asset?.url ?? null,
    caption: m.caption,
  }
}

export default function SeriesCard({
  series,
  priority = false,
}: {
  series: TournamentSeries
  priority?: boolean
}) {
  const items = (series.media ?? []).map(normalizeMedia)
  const cover = series.coverImage?.asset
    ? urlFor(series.coverImage).width(1600).height(800).fit('crop').url()
    : null

  return (
    <article
      className="rounded-xl overflow-hidden"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
      }}
    >
      {cover && (
        <div className="relative w-full aspect-[2/1]">
          <Image
            src={cover}
            alt={series.coverImage?.alt || series.name}
            fill
            priority={priority}
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
          <h3
            className="text-xl font-bold"
            style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
          >
            {series.name}
          </h3>
          {series.schedule && (
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: 'rgba(32,142,44,0.15)',
                color: 'var(--accent-hover)',
                border: '1px solid rgba(32,142,44,0.35)',
              }}
            >
              {series.schedule}
            </span>
          )}
          {series.location && (
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {series.location}
            </span>
          )}
        </div>

        {series.description && (
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            {series.description}
          </p>
        )}

        {series.link && (
          <a
            href={series.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs font-medium mb-4 underline"
            style={{ color: 'var(--accent-hover)' }}
          >
            Visit page →
          </a>
        )}

        {items.length > 0 && <VibesGallery items={items} />}
      </div>
    </article>
  )
}
