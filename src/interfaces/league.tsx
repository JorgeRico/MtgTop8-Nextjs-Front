import { LeagueType } from '@/types/schemas/league';
import { LeaguePlayerGroup } from '@/types/schemas/stats';
import { TournamentType } from '@/types/schemas/tournament';
import { LeagueTabType } from "@/types/constants/league";
import { ReactNode } from 'react';

export interface LeagueComponentProps {
	id            : string;
	initialLeague : LeagueType;
}

export interface LeagueVenueTournamentProps {
  	tournaments: TournamentType[];
}

export interface LeagueVenueProps {
	league         : LeagueType;
	numTournaments : number;
	tournaments    : TournamentType[];
	average        : number;
    isLoading      : boolean;
}

export interface LeagueVenueLocationProps {
	league         : LeagueType;
	numTournaments : number;
	average        : number;
    isLoading      : boolean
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

export interface LeagueStagesHeaderProps {
    item  : TournamentType;
    stage : number;
}

export interface LeagueChampionProps {
	champion  : LeagueChampionType | undefined;
	isLoading : boolean;
}

export interface LeagueDetailProps {
	league : LeagueType;
}

export interface PastLeaguesComponentProps {
	leagues: LeagueType[];
};

export interface LeaguePlayersProps {
	id : string;
}

export interface LeagueStandingsProps {
	standings  : Array<LeagueStandingType>;
	isLoading  : boolean;
}

export interface LeagueListStandingsProps {
    row   : LeaguePlayerGroup;
    index : number;
}

export interface ExtendedStandingType extends LeagueStandingType {
  	deckCounts : Record<string, number>;
}

export interface UseLeagueStandingsType {
	standings   : Array<LeagueStandingType>;
	champions   : Record<number, LeagueChampionType>;
	isLoading   : boolean;
	playerCount : number;
}


export interface LeagueStandingResult {
	tournamentId   : number;
	tournamentName : string;
	date           : string;
	position       : number;
	deck           : string;
	points         : number;
	stage          : number;
}

export interface LeagueStandingType {
	name    : string;
	stages  : number;
	deck    : string;
	points  : number;
	wins    : number;
	results : LeagueStandingResult[];
};

export interface LeagueChampionType {
	name : string;
	deck : string;
};

export interface LeagueStandingsType {
	standings : Array<LeagueStandingType>;
	champions : Record<number, LeagueChampionType>;
	isLoading : boolean;
};

export interface PastLeaguesHeaderProps {
    title            : string;
    totalPastLeagues : number;
    numItems         : number;
    currentPage      : number;
    setCurrentPage   : (page: number) => void;
    isLoading?       : boolean;
};

export interface DescriptionItemProps {
    isLoading : boolean;
    icon      : ReactNode;
    value     : number;
    text      : string;
}

export interface ItemProps {
    link   : string;
    icon   : ReactNode;
    text   : string;
    bottom : string;
}