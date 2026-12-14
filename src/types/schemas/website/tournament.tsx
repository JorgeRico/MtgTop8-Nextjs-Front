import { TournamentType } from '@/types/schemas/database/tournament';
import { PlayerType } from '@/types/schemas/database/player';

export const tournamentTabs = {
	TOP8  : 'top8',
	STATS : 'stats'
} as const;

export type TournamentTabType = (typeof tournamentTabs)[keyof typeof tournamentTabs];

export interface TournamentTabsProps {
	active    : TournamentTabType;
	setActive : (tab: TournamentTabType) => void;
}

export interface TournamentDetailProps {
	id                : string;
	initialTournament : TournamentType;
}

export interface TournamentTop8Props {
	hasLoaded  : boolean;
	isLoading  : boolean;
	players    : PlayerType[];
	tournament : TournamentType;
}