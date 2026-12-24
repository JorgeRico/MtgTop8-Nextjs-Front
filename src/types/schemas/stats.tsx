export type StatsCardTotal = {
    num     : number;
    name    : string;
    imgUrl? : string | null | undefined;
}

export type LeaguePlayerResult = {
    name           : string;
    position       : number;
    tournament     : string;
    tournamentDate : string;
    deckName       : string;
}

export type LeaguePlayerGroup = {
    name    : string;
    results : LeaguePlayerResult[];
}

export type LeaguePlayersStats = {
    players : LeaguePlayerGroup[];
}
