export const tournamentTabs = {
  TOP8: 'top8',
  STATS: 'stats'
} as const;

export type TournamentTabType =
  (typeof tournamentTabs)[keyof typeof tournamentTabs];

export default tournamentTabs;
