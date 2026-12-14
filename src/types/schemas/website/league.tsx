import { LeagueType } from '@/types/schemas/database/league';
import { TournamentType } from '@/types/schemas/database/tournament';

export const leagueTabs = {
	TOURNAMENTS : 'tournaments',
	STANDINGS   : 'standings',
	STATS       : 'stats',
	VENUE       : 'venue'
} as const;

export type LeagueTabType = (typeof leagueTabs)[keyof typeof leagueTabs];

export type LeagueStandingType = {
	name   : string;
	stages : number;
	deck   : string;
	points : number;
	wins   : number;
};

export type LeagueChampionType = {
	name : string;
	deck : string;
};

export type LeagueStandingsType = {
	standings : Array<LeagueStandingType>;
	champions : Record<number, LeagueChampionType>;
	isLoading : boolean;
};

export interface LeagueComponentProps {
	id                 : string;
	initialLeague      : LeagueType;
	initialAverage     : number;
	initialTournaments : Array<TournamentType>;
}

export interface LeagueVenueLocationProps {
    league         : LeagueType;
    numTournaments : number;
	average        : number;
}

export interface LeagueVenueTournamentProps {
  	tournaments: TournamentType[];
}

export interface LeagueVenueProps {
	league      : LeagueType;
	tournaments : TournamentType[];
	average     : number;
}

export interface LeagueTabsProps {
	active           : LeagueTabType;
	setActive        : (tab: LeagueTabType) => void;
	playersActivated : boolean;
	tournaments      : TournamentType[];
	currentId        : string;
	league           : LeagueType;
	average          : number;
}

export interface LeagueStagesProps {
	tournaments : Array<TournamentType>;
	champions   : Record<number, LeagueChampionType>;
	isLoading   : boolean;
}

export interface LeagueChampionProps {
	champion  : LeagueChampionType | undefined;
	isLoading : boolean;
}

export interface LeagueDetailProps {
	league : LeagueType;
}