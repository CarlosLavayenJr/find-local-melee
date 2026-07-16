// World top-100 rankings (SSBMRank/MPGR) per year for CFL players.
// Parsed from SmashWiki smasher pages (CC BY-SA); Colbol/King Momo from infobox/Florida page.

export type WorldRank = { list: string; rank: number }
// player -> year -> world rank that year
export const worldRanks: Record<string, Record<string, WorldRank>> = {
  "Akir": {
    "2023": { list: "SSBMRank 2023", rank: 90 },
  },
  "Colbol": {
    "2014": { list: "SSBMRank 2014", rank: 10 },
    "2023": { list: "SSBMRank 2023", rank: 52 },
  },
  "Forrest": {
    "2019": { list: "MPGR 2019", rank: 68 },
  },
  "Gahtzu": {
    "2014": { list: "SSBMRank 2014", rank: 78 },
    "2015": { list: "SSBMRank 2015", rank: 45 },
    "2016": { list: "SSBMRank 2016", rank: 35 },
    "2017": { list: "SSBMRank 2017", rank: 43 },
    "2018": { list: "MPGR 2018", rank: 27 },
    "2019": { list: "MPGR 2019", rank: 36 },
    "2022": { list: "SSBMRank 2022", rank: 74 },
    "2023": { list: "SSBMRank 2023", rank: 50 },
    "2024": { list: "SSBMRank 2024", rank: 85 },
    "2025": { list: "SSBMRank 2025", rank: 79 },
  },
  "Hungrybox": {
    "2013": { list: "SSBMRank 2013", rank: 5 },
    "2014": { list: "SSBMRank 2014", rank: 5 },
    "2015": { list: "SSBMRank 2015", rank: 2 },
    "2016": { list: "SSBMRank 2016", rank: 2 },
    "2017": { list: "SSBMRank 2017", rank: 1 },
    "2018": { list: "MPGR 2018", rank: 1 },
    "2019": { list: "MPGR 2019", rank: 1 },
    "2022": { list: "SSBMRank 2022", rank: 5 },
    "2023": { list: "SSBMRank 2023", rank: 7 },
    "2024": { list: "SSBMRank 2024", rank: 7 },
    "2025": { list: "SSBMRank 2025", rank: 3 },
  },
  "JChu": {
    "2024": { list: "SSBMRank 2024", rank: 93 },
    "2025": { list: "SSBMRank 2025", rank: 31 },
  },
  "King Momo": {
    "2017": { list: "2017 SSBMRank", rank: 75 },
  },
  "Komodo": {
    "2024": { list: "SSBMRank 2024", rank: 76 },
  },
  "Krudo": {
    "2022": { list: "SSBMRank 2022", rank: 24 },
    "2023": { list: "SSBMRank 2023", rank: 31 },
    "2024": { list: "SSBMRank 2024", rank: 18 },
    "2025": { list: "SSBMRank 2025", rank: 16 },
  },
  "Mew2King": {
    "2013": { list: "SSBMRank 2013", rank: 3 },
    "2014": { list: "SSBMRank 2014", rank: 4 },
    "2015": { list: "SSBMRank 2015", rank: 5 },
    "2016": { list: "SSBMRank 2016", rank: 4 },
    "2017": { list: "SSBMRank 2017", rank: 4 },
    "2018": { list: "MPGR 2018", rank: 6 },
    "2019": { list: "MPGR 2019", rank: 10 },
  },
  "Panda": {
    "2019": { list: "MPGR 2019", rank: 97 },
    "2022": { list: "SSBMRank 2022", rank: 54 },
    "2023": { list: "SSBMRank 2023", rank: 32 },
    "2024": { list: "SSBMRank 2024", rank: 31 },
    "2025": { list: "SSBMRank 2025", rank: 24 },
  },
  "Plup": {
    "2013": { list: "SSBMRank 2013", rank: 27 },
    "2014": { list: "SSBMRank 2014", rank: 16 },
    "2015": { list: "SSBMRank 2015", rank: 7 },
    "2016": { list: "SSBMRank 2016", rank: 6 },
    "2017": { list: "SSBMRank 2017", rank: 5 },
    "2018": { list: "MPGR 2018", rank: 4 },
    "2019": { list: "MPGR 2019", rank: 8 },
    "2022": { list: "SSBMRank 2022", rank: 8 },
    "2023": { list: "SSBMRank 2023", rank: 5 },
  },
  "Wizzrobe": {
    "2014": { list: "SSBMRank 2014", rank: 29 },
    "2015": { list: "SSBMRank 2015", rank: 23 },
    "2016": { list: "SSBMRank 2016", rank: 12 },
    "2017": { list: "SSBMRank 2017", rank: 8 },
    "2018": { list: "MPGR 2018", rank: 8 },
    "2019": { list: "MPGR 2019", rank: 5 },
    "2022": { list: "SSBMRank 2022", rank: 17 },
    "2023": { list: "SSBMRank 2023", rank: 9 },
    "2024": { list: "SSBMRank 2024", rank: 12 },
    "2025": { list: "SSBMRank 2025", rank: 9 },
  },
}
