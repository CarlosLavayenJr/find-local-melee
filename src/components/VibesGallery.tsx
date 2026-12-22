'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

type ImageItem = {
  key: string
  kind: 'image'
  src: string
  thumb: string
  alt: string
  caption?: string
}

type EmbedItem = {
  key: string
  kind: 'embed'
  src: string | null
  href: string
  thumb: string | null
  caption?: string
}

type FileItem = {
  key: string
  kind: 'file'
  src: string | null
  caption?: string
}

export type VibesItem = ImageItem | EmbedItem | FileItem

function itemLabel(item: VibesItem): string {
  if (item.caption) return item.caption
  return item.kind === 'image' ? item.alt || 'Photo' : 'Video'
}

// Twitch refuses to load unless `parent` matches the page's own hostname.
function embedSrc(src: string): string {
  return src.startsWith('https://player.twitch.tv/')
    ? `${src}&parent=${window.location.hostname}`
    : src
}

export default function VibesGallery({ items }: { items: VibesItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  const step = (delta: number) =>
    setOpenIdx((i) => (i === null ? null : (i + delta + items.length) % items.length))

  useEffect(() => {
    if (openIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIdx(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openIdx, items.length])

  const active = openIdx !== null ? items[openIdx] : null

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {items.map((item, idx) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setOpenIdx(idx)}
            aria-label={`${item.kind === 'image' ? 'View' : 'Play'} ${itemLabel(item)}`}
            className="group relative aspect-video overflow-hidden rounded-lg transition-transform hover:scale-[1.02]"
            style={{ border: '1px solid var(--border)', background: '#000' }}
          >
            {item.kind === 'image' && (
              <Image
                src={item.thumb}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            )}
            {item.kind === 'embed' && item.thumb && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.thumb}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            {item.kind === 'file' && item.src && <VideoThumb src={item.src} />}
            {item.kind !== 'image' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayBadge />
              </div>
            )}
            {item.kind === 'image' && (
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                style={{ background: 'rgba(0,0,0,0.4)' }}
              >
                <span className="text-xs font-medium text-white">View</span>
              </div>
            )}
            {item.kind !== 'image' && item.caption && (
              <span
                className="absolute bottom-0 inset-x-0 truncate text-left text-xs font-medium px-3 pt-6 pb-2"
                style={{
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
                  color: '#fff',
                }}
              >
                {item.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={itemLabel(active)}
          onClick={() => setOpenIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setOpenIdx(null)
            }}
            aria-label="Close"
            className="absolute z-10 top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          >
            ✕
          </button>

          {items.length > 1 &&
            ([-1, 1] as const).map((delta) => (
              <button
                key={delta}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  step(delta)
                }}
                aria-label={delta < 0 ? 'Previous' : 'Next'}
                className={`absolute z-10 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-xl text-white ${
                  delta < 0 ? 'left-4' : 'right-4'
                }`}
                style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.25)' }}
              >
                {delta < 0 ? '‹' : '›'}
              </button>
            ))}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl"
          >
            {active.kind === 'image' && (
              <div className="relative w-full" style={{ aspectRatio: '16 / 10' }}>
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            )}
            {active.kind === 'embed' && active.src && (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                <iframe
                  key={active.key}
                  src={embedSrc(active.src)}
                  title={itemLabel(active)}
                  className="absolute inset-0 w-full h-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
            {active.kind === 'embed' && !active.src && (
              <a
                href={active.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white underline text-center"
              >
                Open video →
              </a>
            )}
            {active.kind === 'file' && active.src && (
              <VideoPlayer key={active.key} src={active.src} />
            )}

            {active.caption && (
              <p className="text-center text-sm mt-3 text-white/80">{active.caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}

// The #t fragment makes browsers (notably iOS Safari) paint a frame instead of staying black.
function VideoThumb({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { rootMargin: '200px' },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={visible ? `${src}#t=0.5` : undefined}
      preload="metadata"
      muted
      playsInline
      tabIndex={-1}
      aria-hidden
      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
    />
  )
}

function VideoPlayer({ src }: { src: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <p className="text-center text-white">
        This browser can&apos;t play the video.{' '}
        <a href={src} target="_blank" rel="noopener noreferrer" className="underline">
          Open the file
        </a>
      </p>
    )
  }

  return (
    <video
      src={src}
      controls
      autoPlay
      playsInline
      onError={() => setFailed(true)}
      className="w-full max-h-[80vh] rounded-lg"
    />
  )
}

function PlayBadge() {
  return (
    <span
      className="inline-flex items-center justify-center w-12 h-12 rounded-full"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden>
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  )
}
