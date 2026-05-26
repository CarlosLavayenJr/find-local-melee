import { groq } from 'next-sanity'

const seriesProjection = groq`
  _id,
  name,
  "slug": slug.current,
  schedule,
  location,
  description,
  link,
  publishedAt,
  coverImage,
  media[]{
    _key,
    _type,
    _type == "image" => { ..., asset },
    _type == "videoEmbed" => { url, caption },
    _type == "videoFile" => { caption, "asset": asset->{url, mimeType} }
  }
`

export const allTournamentSeriesQuery = groq`
  *[_type == "tournamentSeries"] | order(order asc, publishedAt desc) {
    ${seriesProjection}
  }
`

export const featuredTournamentSeriesQuery = groq`
  *[_type == "tournamentSeries"] | order(publishedAt desc, _updatedAt desc)[0] {
    ${seriesProjection}
  }
`

export type SeriesMediaImage = {
  _key: string
  _type: 'image'
  asset: { _ref: string; _type: 'reference' }
  alt?: string
  caption?: string
}

export type SeriesMediaVideoEmbed = {
  _key: string
  _type: 'videoEmbed'
  url: string
  caption?: string
}

export type SeriesMediaVideoFile = {
  _key: string
  _type: 'videoFile'
  caption?: string
  asset: { url: string; mimeType?: string }
}

export type SeriesMedia = SeriesMediaImage | SeriesMediaVideoEmbed | SeriesMediaVideoFile

export type TournamentSeries = {
  _id: string
  name: string
  slug: string
  schedule?: string
  location?: string
  description?: string
  link?: string
  publishedAt?: string
  coverImage?: {
    asset: { _ref: string; _type: 'reference' }
    alt?: string
  }
  media?: SeriesMedia[]
}
