'use client'

import { useEffect, useState } from 'react'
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
  caption?: string
}

type FileItem = {
  key: string
  kind: 'file'
  src: string | null
  caption?: string
}

export type VibesItem = ImageItem | EmbedItem | FileItem

export default function VibesGallery({ items }: { items: VibesItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  useEffect(() => {
    if (openIdx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIdx(null)
      if (e.key === 'ArrowRight') setOpenIdx((i) => (i === null ? null : (i + 1) % items.length))
      if (e.key === 'ArrowLeft')
        setOpenIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openIdx, items.length])

  const active = openIdx !== null ? items[openIdx] : null

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
        {items.map((item, idx) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setOpenIdx(idx)}
            className="group relative aspect-square overflow-hidden rounded-lg transition-transform hover:scale-[1.02]"
            style={{ border: '1px solid var(--border)', background: '#000' }}
          >
            {item.kind === 'image' && (
              <Image
                src={item.thumb}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            )}
            {item.kind !== 'image' && (
              <div className="w-full h-full flex items-center justify-center">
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
                className="absolute bottom-1 left-1 right-1 truncate text-[10px] px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(0,0,0,0.7)', color: '#fff' }}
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
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          >
            ✕
          </button>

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
                  src={active.src}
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
              <video src={active.src} controls className="w-full max-h-[80vh] rounded-lg" />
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

function PlayBadge() {
  return (
    <span
      className="inline-flex items-center justify-center w-12 h-12 rounded-full"
      style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)' }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden>
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  )
}
