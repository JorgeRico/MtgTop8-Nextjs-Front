import { LeagueType } from '@/types/schemas/database/league';
import { TournamentType } from '@/types/schemas/database/tournament';
import { LeagueTabType, LeagueChampionType } from "@/types/schemas/website/constants/league";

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
}

export interface LeagueVenueLocationProps {
	league         : LeagueType;
	numTournaments : number;
	average        : number;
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

export interface PastLeaguesComponentProps {
	leagues: LeagueType[];
};