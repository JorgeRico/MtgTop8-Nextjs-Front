import { TournamentType } from "@/types/schemas/tournament";
import { PlayerWinner } from "@/types/schemas/player";

export type LeagueType = {
    id                 : string;
    current            : boolean;
    isLegacy           : boolean;
    location           : string;
    locationName       : string;
    name               : string;
    year               : string;
    classification     : string;
    lastTournamentDate : string | "";
    tournamentsCount   : number | 0;
    totalPlayers       : number | 0;
    winner             : PlayerWinner | null;
}

export type LeagueItemsType = {
    url      : string;
    items    : Array<LeagueType>;
    isBlured : boolean;
}

export type PastLeagues = {
    leagues : Array<LeagueType>;
    total   : number;
}

export type AveragePlayersLeague = {
    average : number;
}

export type LeagueChampionStats = {
    playerName     : string;
    deckName       : string;
    tournamentDate : string;
    numPlayers     : number;
}

export type LeagueTournamentType = {
    leagueName     : string;
    format         : string;
    isBlured       : boolean;
    numPlayers     : number;
    location       : string | null;
    locationName   : string;
    classification : string | null;
}

export type LeagueIdType = {
    id : string;
}

export type LeagueTournamentElements = {
    isBlured       : boolean;
    renderElements : Array<TournamentType>;
    url            : string;
}

export type LeagueSummary = {
    activeLeagues : number;
    totalDecks    : number;
    totalPlayers  : number;
}