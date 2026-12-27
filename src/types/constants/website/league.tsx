export const leagueTabs = {
	TOURNAMENTS : 'tournaments',
	STANDINGS   : 'standings',
	STATS       : 'stats',
	VENUE       : 'venue'
} as const;

export type LeagueTabType = (typeof leagueTabs)[keyof typeof leagueTabs];

export type WithBlured<T> = T & {
	isBlured?: boolean;
};