import type { Metadata } from 'next'
import EraSpotlight from '@/components/EraSpotlight'

export const metadata: Metadata = {
  title: 'History — CFL Melee',
  description:
    'Two decades of Super Smash Bros. Melee in Central Florida — from MLG Orlando and the Gigabits era to EVO champions and today\'s scene.',
}

type EraImage = { src: string; alt: string; credit: string; creditHref: string }
type EraLink = { label: string; href: string }
// id: YouTube video id (used for the thumbnail); href overrides the target for playlists
type EraVideo = { label: string; id: string; href?: string }

type Era = {
  years: string
  title: string
  paragraphs: string[]
  image?: EraImage
  gallery?: EraImage[]
  videos?: EraVideo[]
  links?: EraLink[]
  // era player spotlight computed from PR + world-ranking data
  spotlight?: { from: number; to: number }
}

const eras: Era[] = [
  {
    years: '2002–2007',
    title: 'The Early Days',
    paragraphs: [
      'Florida is one of the most history-rich states in competitive Melee, and Central Florida was where much of it happened. Long before Discord, the scene organized on the Smashboards regional threads — smashfests ran out of player apartments near UCF, and people drove three and four hours from across the state to compete. Orlando\'s Gigabits series became the region\'s early staple.',
      'The scene got its first taste of the big stage in August 2006, when Major League Gaming brought its national circuit to the Wyndham Orlando Resort on International Drive. MLG Orlando 2006 drew 176 entrants and a $10,000+ combined pot — enormous for the era — with Azen taking singles and Ken & Isai winning doubles. When Brawl loomed, a November 2007 Gigabits was billed as a "Farewell to Melee." The farewell, famously, never took.',
    ],
    image: {
      src: '/history/gamecube.jpg',
      alt: 'Nintendo GameCube console with controller',
      credit: 'Photo: Evan-Amos, public domain',
      creditHref: 'https://commons.wikimedia.org/wiki/File:GameCube-Set.jpg',
    },
    links: [
      {
        label: 'SmashWiki: MLG Orlando 2006',
        href: 'https://www.ssbwiki.com/Tournament:MLG_Orlando_2006',
      },
      {
        label: 'Smashboards: Central Florida Melee (Orlando area)',
        href: 'https://smashboards.com/threads/central-florida-melee-orlando-area.172687/',
      },
      {
        label: 'Gigabits 2007: "Farewell to Melee"',
        href: 'https://smashboards.com/threads/11-24-2007-gigabits-orlando-fl-ssbm-tournament-farewell-to-melee.118591/',
      },
    ],
  },
  {
    years: '2008–2012',
    title: 'The Brawl Years',
    paragraphs: [
      'Brawl\'s release thinned Melee scenes everywhere, and Florida was no exception — but Central Florida never went dark. Gigabits kept running through the lull; the June 2009 edition drew Mango and DaShizWiz for a California vs. Florida showdown that people still talk about.',
      'Florida\'s flag flew nationally too. At Revival of Melee in 2009 — the tournament series that kept competitive Melee alive — Florida\'s own DaShizWiz played Mew2King in a losers finals whose fourth game is still regarded as one of the greatest recorded Melee matches ever, with over a million views on YouTube.',
    ],
    image: {
      src: '/history/melee-disc.jpg',
      alt: 'Super Smash Bros. Melee disc in a GameCube',
      credit: 'Photo: Maxime Lorant, CC BY-SA 4.0',
      creditHref:
        'https://commons.wikimedia.org/wiki/File:Super_Smash_Bros._Melee_in_a_Gamecube.jpg',
    },
    videos: [
      {
        label: 'DaShizWiz vs Mew2King — Revival of Melee, Losers Finals G4',
        id: 'Qna80MbcAAc',
      },
    ],
    links: [
      {
        label: 'Gigabits 2009 feat. Mango & DaShizWiz',
        href: 'https://smashboards.com/threads/6-27-melee-gigabits-orlando-fl-featuring-dashizwiz-and-mangoooooooooooooo.236804/',
      },
      {
        label: 'Melee Stats: Florida\'s early history',
        href: 'https://meleestats.co/scouting-report-south-florida/',
      },
    ],
  },
  {
    years: '2013–2016',
    title: 'The Revival',
    paragraphs: [
      'The Smash Brothers documentary and EVO 2013 brought a wave of new blood, and UCF became the heart of the scene — weekly sessions in the breezeway, and a UCF Smashfest that pulled 78 Melee entrants, the biggest Florida Melee turnout in years at the time. Weeklies ran at Campus Cards & Games minutes from campus.',
      'Then Orlando started hosting the whole country. Paragon Orlando 2015 brought 451 attendees — including Armada, Leffen, and Mew2King — to the DoubleTree SeaWorld as the final Apex qualifier, and Hungrybox won it: his first major title in nearly five years, with the doubles crown going to Hungrybox & Plup. Smash the Record, the charity marathon founded by UCF alum Alec Chiricosta, drew 651 attendees in 2015 and raised over $50,000 for St. Jude Children\'s Research Hospital. And CEO kept growing in Orlando into one of the world\'s premier fighting game events.',
    ],
    image: {
      src: '/history/melee-evo2014.jpg',
      alt: 'Melee players competing at EVO 2014',
      credit: 'Photo: vsmak350, CC BY-SA 2.0',
      creditHref:
        'https://commons.wikimedia.org/wiki/File:Melee_It_On_Me_-_Super_Smash_Bros._Melee_players_at_Evo_2014.jpg',
    },
    videos: [
      {
        label: 'The Smash Brothers — full documentary series',
        id: '6tgWH-qXpv8',
        href: 'https://www.youtube.com/playlist?list=PLoUHkRwnRH-KTCH3tJ9WvsWWPEgUu-y6d',
      },
      {
        label: 'Paragon Orlando 2015 Grand Finals — Hungrybox vs Mew2King',
        id: 'WvW9Gm2q6BQ',
      },
    ],
    links: [
      {
        label: 'SmashWiki: Paragon Orlando 2015',
        href: 'https://www.ssbwiki.com/Tournament:Paragon_Orlando_2015',
      },
      {
        label: 'SmashWiki: Smash the Record 2015',
        href: 'https://www.ssbwiki.com/Tournament:Smash_the_Record_2015',
      },
      {
        label: 'Knightly News: "Decade Old Game Huge In Orlando" (2016)',
        href: 'https://www.nicholsonstudentmedia.com/knightly_news/decade-old-game-huge-in-orlando/article_c9b1088a-ac6c-11e6-bd6b-2b3dac33cca8.html',
      },
    ],
  },
  {
    years: '2015–2018',
    title: 'The Golden Age',
    paragraphs: [
      'For a stretch, Central Florida was arguably the strongest Melee region on the planet. Hungrybox — who has said being in Orlando is "definitely the reason" he got successful at Smash — won CEO 2016 in front of 678 Melee entrants, then took EVO 2016 over Armada weeks later for what was then the largest prize in Melee history, on his way to ranking #1 in the world. Mew2King, widely considered the greatest Smash player of all time, moved to Florida in 2015. Wizzrobe peaked at #5 in the world, Colbol had been top-10 ranked, and Gahtzu\'s Falcon was nationally feared.',
      'The peak: GENESIS 5 in January 2018, where Plup beat the world\'s #1, #2, and #3 ranked players to win the whole thing — and the grand finals he won was against Hungrybox. An all-Central-Florida grand finals at a supermajor. CEO 2017\'s Melee finals had been Hungrybox vs Plup, too. It got so deep that Hungrybox started running his own monthly, Overlords of Orlando, which pulled 96 entrants to its first edition in March 2018.',
      'The region proved it as a team, too. Florida\'s crew — Hungrybox, Mew2King, Plup, Wizzrobe, Colbol — took second at The Big House 6\'s regional crews in 2016, and in 2018 Central Florida entered The Big House 8 as its own crew (Hungrybox, Plup, Wizzrobe, Gahtzu, Drunksloth) and won the whole thing, closing out NorCal in the finals with seven stocks to spare.',
      'A weekly in Orlando could hand you a bracket run through multiple top-10 players in the world. Few regions, ever, have been able to say that.',
    ],
    spotlight: { from: 2015, to: 2018 },
    videos: [
      {
        label: 'EVO 2016 Grand Finals — Hungrybox vs Armada',
        id: 'TH49XDENrBI',
      },
      {
        label: 'GENESIS 5 Grand Finals — Plup vs Hungrybox',
        id: 'VHwpMvXq6lU',
      },
      {
        label: 'CEO 2017 Grand Finals — Hungrybox vs Plup',
        id: 'wsXdDx551mU',
      },
      {
        label: 'Overlords of Orlando Grand Finals — Hungrybox vs Gahtzu',
        id: 'xLceoJ5JECQ',
      },
      {
        label: 'Big House 8 Crews Finals — Central Florida vs NorCal',
        id: 'W1XbNvWVEws',
      },
    ],
    links: [
      {
        label: 'See the 2015–2018 PRs in our archive',
        href: '/rankings',
      },
      {
        label: 'SmashWiki: Florida',
        href: 'https://www.ssbwiki.com/Florida',
      },
      {
        label: 'Liquipedia: Overlords of Orlando',
        href: 'https://liquipedia.net/smash/Overlords_of_Orlando/1/Melee',
      },
    ],
  },
  {
    years: '2019–2021',
    title: 'New Blood',
    paragraphs: [
      'As the legends toured and some moved away — Plup eventually to Oregon, Wizzrobe to Texas — a new generation took over the local brackets. Forrest (who\'d already been ranked #6 in the world in Project M as MrLz) topped the regional rankings, with Panda, Krudo, Komodo, Captain G, and Lad rising behind him. When the pandemic shut down venues, the scene moved to Slippi netplay and kept playing, then rebuilt its locals on the other side.',
      'The era opened with one more trophy: at The Big House 9 in October 2019, the Florida crew — Hungrybox, Wizzrobe, Plup, Mew2King, and Forrest — won the regional crews title, beating SoCal in the finals. Back-to-back Big House crew championships for the region.',
    ],
    spotlight: { from: 2019, to: 2021 },
    videos: [
      {
        label: 'Big House 9 Crews Finals — Florida vs SoCal',
        id: 'rAp15Q9DApo',
      },
    ],
    links: [
      {
        label: 'Watch the changing of the guard in the PR archive',
        href: '/rankings',
      },
    ],
  },
  {
    years: '2022–Today',
    title: 'The Scene Today',
    paragraphs: [
      'Today\'s Central Florida isn\'t living off its history — it\'s still producing nationally ranked players. On SSBMRank 2025, Krudo sits at #16 in the world, Panda at #24, JChu at #31, and OG Kid at #78 — with Komodo ranked the year before. Gahtzu has now been on Central Florida power rankings for over a decade, a living link to the scene\'s earliest days.',
      'The events keep coming, too: Central Florida Face-Off 2025 in Orlando saw Krudo win over Komodo and JChu, and at CEO 2025 — still in Florida, twenty-plus years in — the Melee grand finals came down to Hungrybox vs Wizzrobe. Both of them products of this scene — and Wizzrobe has since come home, debuting at #1 on the 2025 Season 2 CFL PR. Weeklies keep running across the Orlando area, and this site is part of that story. Come find a bracket.',
    ],
    spotlight: { from: 2022, to: 2026 },
    videos: [
      {
        label: 'CEO 2025 Grand Finals — Hungrybox vs Wizzrobe',
        id: 'Lf913_gZqaA',
      },
    ],
    links: [
      {
        label: 'Liquipedia: Central Florida Face-Off 2025',
        href: 'https://liquipedia.net/smash/Central_Florida_Face-Off/2025/Melee',
      },
      {
        label: 'Browse every CFL PR since 2015',
        href: '/rankings',
      },
    ],
  },
]

function VideoCard({ video }: { video: EraVideo }) {
  const href = video.href ?? `https://www.youtube.com/watch?v=${video.id}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <div
        className="relative rounded-lg overflow-hidden"
        style={{ border: '1px solid var(--border)', aspectRatio: '16 / 9' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
          alt={video.label}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          style={{ display: 'block' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
            style={{ background: 'rgba(0,0,0,0.65)' }}
          >
            <span
              aria-hidden
              className="text-white text-sm"
              style={{ marginLeft: 3 }}
            >
              ▶
            </span>
          </div>
        </div>
      </div>
      <p
        className="mt-1.5 text-xs leading-snug font-medium transition-opacity opacity-85 group-hover:opacity-100"
        style={{ color: 'var(--text-secondary)' }}
      >
        {video.label}
      </p>
    </a>
  )
}

function ImageCard({ image }: { image: EraImage }) {
  return (
    <figure className="m-0">
      <div
        className="rounded-lg overflow-hidden"
        style={{ border: '1px solid var(--border)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover"
          style={{ display: 'block', maxHeight: 340 }}
        />
      </div>
      <figcaption className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
        <a
          href={image.creditHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          {image.credit}
        </a>
      </figcaption>
    </figure>
  )
}

export default function HistoryPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10">
      <div className="mb-10">
        <h1
          className="text-2xl font-bold mb-1"
          style={{ letterSpacing: '-0.02em', color: 'var(--text-primary)' }}
        >
          The History of CFL Melee
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Two decades of Super Smash Bros. Melee in Central Florida — the players,
          the venues, and the matches worth rewatching
        </p>
      </div>

      <div className="relative">
        {/* timeline rail */}
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px hidden sm:block"
          style={{ background: 'var(--border)' }}
        />
        <div className="flex flex-col gap-10">
          {eras.map((era) => (
            <section key={era.title} className="relative sm:pl-10">
              <div
                className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full hidden sm:block"
                style={{
                  background: 'var(--accent)',
                  border: '3px solid var(--bg-main)',
                }}
              />
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-1"
                style={{ color: 'var(--accent-hover)' }}
              >
                {era.years}
              </p>
              <h2
                className="text-lg font-bold mb-3"
                style={{ letterSpacing: '-0.01em', color: 'var(--text-primary)' }}
              >
                {era.title}
              </h2>
              <div
                className="rounded-xl px-5 py-4"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                }}
              >
                <div
                  className={
                    era.image
                      ? 'flex flex-col md:flex-row gap-5 md:items-start'
                      : undefined
                  }
                >
                  <div className={era.image ? 'md:flex-1' : undefined}>
                    {era.paragraphs.map((p, i) => (
                      <p
                        key={i}
                        className={`text-sm leading-relaxed ${
                          i < era.paragraphs.length - 1 ? 'mb-3' : ''
                        }`}
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                  {era.image && (
                    <div className="md:w-[280px] shrink-0">
                      <ImageCard image={era.image} />
                    </div>
                  )}
                </div>

                {era.gallery && (
                  <div
                    className={`mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                      era.gallery.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
                    }`}
                  >
                    {era.gallery.map((img) => (
                      <ImageCard key={img.src} image={img} />
                    ))}
                  </div>
                )}

                {era.spotlight && (
                  <EraSpotlight from={era.spotlight.from} to={era.spotlight.to} />
                )}

                {era.videos && era.videos.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {era.videos.map((v) => (
                      <VideoCard key={v.id} video={v} />
                    ))}
                  </div>
                )}

                {era.links && era.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {era.links.map((l) => {
                      const internal = l.href.startsWith('/')
                      return (
                        <a
                          key={l.href}
                          href={l.href}
                          {...(internal
                            ? {}
                            : { target: '_blank', rel: 'noopener noreferrer' })}
                          className="text-xs underline underline-offset-2 transition-opacity opacity-80 hover:opacity-100"
                          style={{ color: 'var(--accent-hover)' }}
                        >
                          {l.label}
                          {internal ? '' : ' ↗'}
                        </a>
                      )
                    })}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div
        className="mt-12 rounded-xl px-5 py-4 text-xs leading-relaxed"
        style={{
          background: 'var(--bg-card)',
          border: '1px dashed var(--border)',
          color: 'var(--text-muted)',
        }}
      >
        <p className="mb-1 font-semibold" style={{ color: 'var(--text-secondary)' }}>
          Sources &amp; credits
        </p>
        <p className="mb-2">
          This page draws on{' '}
          <a
            href="https://www.ssbwiki.com/Florida"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            SmashWiki
          </a>{' '}
          and{' '}
          <a
            href="https://liquipedia.net/smash/Florida_Power_Rankings/Central_Florida/Melee"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Liquipedia Smash Wiki
          </a>{' '}
          (both CC BY-SA 3.0), reporting by{' '}
          <a
            href="https://meleestats.co/scouting-report-south-florida/"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Melee Stats
          </a>{' '}
          and{' '}
          <a
            href="https://www.nicholsonstudentmedia.com/knightly_news/decade-old-game-huge-in-orlando/article_c9b1088a-ac6c-11e6-bd6b-2b3dac33cca8.html"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            UCF Knightly News
          </a>
          , and the original Smashboards regional threads. Photos via Wikimedia
          Commons under their listed licenses (linked in each caption).
        </p>
        <p>
          Spot something wrong or missing? Were you there for any of this? Tell us in
          the Discord — this is your history too.
        </p>
      </div>
    </div>
  )
}
