import type { MetadataRoute } from 'next'
import { endpoints, baseUrl } from "@/endpoints";
import { getAxiosEndpoint } from '@/hooks/useApi';
import { LeagueType } from '@/types/schemas/league';
import { TournamentType } from '@/types/schemas/tournament';

async function getAllLeagues() {
    const response = await getAxiosEndpoint<LeagueType[]>(endpoints.API_LEAGUE_ALL);

    return response.data;
}

async function getAllTournaments() {
    const response = await getAxiosEndpoint<TournamentType[]>(endpoints.API_TOURNAMENT_ALL);

    return response.data;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticPages = [
        {
            url             : baseUrl,
            lastModified    : new Date(),
            changeFrequency : 'yearly' as const,
            priority        : 1,
        },
        {
            url             : `${baseUrl}/decklist`,
            lastModified    : new Date(),
            changeFrequency : 'monthly' as const,
            priority        : 0.8,
        },
        {
            url             : `${baseUrl}/contact`,
            lastModified    : new Date(),
            changeFrequency : 'weekly' as const,
            priority        : 0.9,
        },
        {
            url             : `${baseUrl}/legal`,
            lastModified    : new Date(),
            changeFrequency : 'yearly' as const,
            priority        : 0.3,
        },
    ]

    const leagues     = await getAllLeagues()
    const leaguePages = leagues.map((item) => ({
        url             : `${baseUrl}/leagues/${item.id}`,
        lastModified    : new Date(),
        changeFrequency : 'monthly' as const,
        priority        : 0.6,
    }))

    const tournaments     = await getAllTournaments()
    const tournamentPages = tournaments.map((item) => ({
        url             : `${baseUrl}/tournaments/${item.id}`,
        lastModified    : new Date(),
        changeFrequency : 'monthly' as const,
        priority        : 0.6,
    }))

    return [...staticPages, ...leaguePages, ...tournamentPages]
}