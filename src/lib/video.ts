export function getYouTubeId(rawUrl: string): string | null {
  let url: URL
  try {
    url = new URL(rawUrl)
  } catch {
    return null
  }
  const host = url.hostname.replace(/^(www|m|music)\./, '')
  const parts = url.pathname.split('/').filter(Boolean)
  let id: string | null | undefined
  if (host === 'youtu.be') {
    id = parts[0]
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = ['live', 'shorts', 'embed', 'v'].includes(parts[0]) ? parts[1] : url.searchParams.get('v')
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null
}

// "4364", "4364s" and "1h12m44s" are all valid YouTube timestamps.
export function getStartSeconds(rawUrl: string): number {
  const params = new URL(rawUrl).searchParams
  const t = params.get('t') ?? params.get('start') ?? ''
  const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/)
  return m ? Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0) : 0
}

// hqdefault exists for every video; larger sizes don't.
export function youTubeThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
}
