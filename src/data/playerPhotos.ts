// Player images cleared for the site (see public/history/players/pending/README.md).
// pos crops SSBMRank cards to their right-side photo panel.
export type PlayerPhoto = {
  src: string
  pos?: string
  credit: string
  creditHref?: string
}

export const playerPhotos: Record<string, PlayerPhoto> = {
  hungrybox: {
    src: '/history/hungrybox.jpg',
    pos: 'center 20%',
    credit: 'Ye Fang Kuang, CC BY 2.0',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Hungrybox_at_GOML_2017_(cropped).jpg',
  },
  plup: {
    src: '/history/plup.jpg',
    pos: 'center 20%',
    credit: 'Sarah Mansfield, CC0',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Plup_at_Big_House_7_(cropped).jpg',
  },
  mew2king: {
    src: '/history/mew2king.jpg',
    pos: 'center 25%',
    credit: 'Matt Schmucker, CC BY-SA 4.0',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Mew2King_at_Frostbite_2020_(cropped).jpg',
  },
  gahtzu: {
    src: '/history/players/gahtzu-ssbmrank25.png',
    pos: '100% 20%',
    credit: 'Ben McDowell, with permission',
    creditHref: 'https://blog.start.gg/ssbmrank-2025-71-80-f577bbcba102',
  },
  wizzrobe: {
    src: '/history/players/wizzrobe.jpeg',
    pos: 'center 25%',
    credit: 'Victoria Hamilton, with permission',
    creditHref: 'https://twitter.com/bluerosetori',
  },
  krudo: {
    src: '/history/krudo.png',
    pos: 'center 20%',
    credit: 'via SmashWiki, public domain',
    creditHref: 'https://www.ssbwiki.com/File:Krudo.png',
  },
  panda: {
    src: '/history/players/panda-ssbmrank25.png',
    pos: '100% 20%',
    credit: 'Victoria Hamilton, with permission',
    creditHref: 'https://blog.start.gg/ssbmrank-2025-21-30-f54254541f50',
  },
  jchu: {
    src: '/history/players/jchu-ssbmrank25.png',
    pos: '100% 20%',
    credit: 'Chadd Brown, with permission',
    creditHref: 'https://blog.start.gg/ssbmrank-2025-31-40-d5be28e72eca',
  },
  'og kid': {
    src: '/history/players/ogkid-ssbmrank25.png',
    pos: '100% 20%',
    credit: 'Victoria Hamilton, with permission',
    creditHref: 'https://blog.start.gg/ssbmrank-2025-71-80-f577bbcba102',
  },
  komodo: {
    src: '/history/players/komodo-ssbmrank24.png',
    pos: '100% 20%',
    credit: 'Chadd Brown, with permission',
    creditHref: 'https://blog.start.gg/ssbmrank-2024-71-80-6a6e275ac6d6',
  },
  colbol: {
    src: '/history/players/colbol.jpg',
    pos: 'center 25%',
    credit: 'SleepyK, with permission',
    creditHref: 'https://liquipedia.net/smash/Colbol',
  },
  forrest: {
    src: '/history/players/forrest.png',
    pos: 'center 20%',
    credit: 'via SmashWiki, with permission',
    creditHref: 'https://www.ssbwiki.com/Smasher:Forrest',
  },
  // Forrest competed as MrLz through 2017
  mrlz: {
    src: '/history/players/forrest.png',
    pos: 'center 20%',
    credit: 'via SmashWiki, with permission',
    creditHref: 'https://www.ssbwiki.com/Smasher:Forrest',
  },
  'king momo': {
    src: '/history/players/kingmomo.jpg',
    pos: 'center 25%',
    credit: 'via SmashWiki, public domain',
    creditHref: 'https://www.ssbwiki.com/File:Momo.jpg',
  },
  drunksloth: {
    src: '/history/players/drunksloth.png',
    pos: 'center 25%',
    credit: 'Most Valuable Gaming, with permission',
    creditHref: 'https://www.ssbwiki.com/File:Drunksloth_2017.png',
  },
  pi: {
    src: '/history/players/pi.jpg',
    pos: 'center 25%',
    credit: 'Gaming Knights, with permission',
    creditHref: 'https://www.ssbwiki.com/File:Gaming_Knights_Pi.jpg',
  },
  gravy: {
    src: '/history/players/gravy.jpg',
    pos: 'center 25%',
    credit: 'via SmashWiki, with permission',
    creditHref: 'https://www.ssbwiki.com/File:Gravy.jpg',
  },
  harriet: {
    src: '/history/players/harriet.jpg',
    pos: 'center 25%',
    credit: 'via SmashWiki, with permission',
    creditHref: 'https://www.ssbwiki.com/File:Smasher_Harriettheguy_Profile.jpg',
  },
  // painted portraits cropped from the official 2025 Season 2 PR graphic
  'captain g': {
    src: '/history/players/art/captaing.png',
    pos: 'center 35%',
    credit: 'Art: CFL Melee PR graphic',
  },
  franco: {
    src: '/history/players/art/franco.png',
    pos: 'center 35%',
    credit: 'Art: CFL Melee PR graphic',
  },
  brokenyew: {
    src: '/history/players/art/brokenyew.png',
    pos: 'center 35%',
    credit: 'Art: CFL Melee PR graphic',
  },
  profanity: {
    src: '/history/players/art/profanity.png',
    pos: 'center 35%',
    credit: 'Art: CFL Melee PR graphic',
  },
  slowpez: {
    src: '/history/players/art/slowpez.png',
    pos: 'center 35%',
    credit: 'Art: CFL Melee PR graphic',
  },
  yeti: {
    src: '/history/players/art/yeti.png',
    pos: 'center 35%',
    credit: 'Art: CFL Melee PR graphic',
  },
  cappuccino: {
    src: '/history/players/art/cappuccino.png',
    pos: 'center 35%',
    credit: 'Art: CFL Melee PR graphic',
  },
}

// tags that belong to the same player across eras
export const playerAliases: Record<string, string> = {
  mrlz: 'forrest',
}

export function photoFor(name: string): PlayerPhoto | undefined {
  return playerPhotos[name.toLowerCase()]
}

export function canonicalName(name: string): string {
  const lower = name.toLowerCase()
  return playerAliases[lower] ?? lower
}
