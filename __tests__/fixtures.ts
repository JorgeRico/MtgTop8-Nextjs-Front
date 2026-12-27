import type {LeagueType} from '@/types/schemas/league'
import type {PlayerType} from '@/types/schemas/player'
import type {TournamentType} from '@/types/schemas/tournament'

export const leagueFixture: LeagueType = {
  id: '25',
  current: true,
  isLegacy: true,
  location: 'Sabadell',
  locationName: 'Lliga del Vallès',
  name: 'Lliga del Vallès',
  year: '2026',
  classification: 'Legacy',
  lastTournamentDate: '2026-05-12',
  tournamentsCount: 6,
  totalPlayers: 32,
  winner: {tournamentId: 101, playerName: 'Ada Lovelace'}
}

export const tournamentFixture: TournamentType = {
  id: 101,
  idLeague: 25,
  name: 'Finals',
  date: '2026-05-12',
  players: 32,
  format: true,
  leagueName: 'Lliga del Vallès',
  year: '2026'
}

export const playerFixture: PlayerType = {
  id: 1,
  name: 'Ada Lovelace',
  position: 1,
  idDeck: 10,
  deckName: 'Tempo Thalia'
}
