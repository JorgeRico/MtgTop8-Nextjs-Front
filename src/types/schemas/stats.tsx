export type StatsCardTotal = {
    num     : number;
    name    : string;
    imgUrl? : string | null | undefined;
}

export type LeaguePlayerResult = {
    id             : number;
    name           : string;
    position       : number;
    tournament     : string;
    idDeck         : number;
    tournamentDate : string | null | undefined;
    deckName       : string;
}

export type LeaguePlayerGroup = {
    name    : string;
    results : LeaguePlayerResult[];
}

export type LeaguePlayersStats = {
    players : LeaguePlayerGroup[];
}

export const MIN_LOADING_MS = 1000;
