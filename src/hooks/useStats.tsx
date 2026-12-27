import { Stat } from "@/types/constants/stats";
import { LeagueSummary } from "@/types/schemas/league";
import { getAxiosEndpoint } from "@/hooks/useApi";
import { endpoints } from "@/endpoints";

export const MIN_LOADING_MS = 1000;

export const PLACEHOLDER_STATS: Stat[] = [
    { label: "Active leagues", value: "0" },
    { label: "Tracked decks", value: "0" },
    { label: "Circuit players", value: "0" },
];

export let summaryRequest: Promise<LeagueSummary> | null = null;

export function getSummaryRequest(): Promise<LeagueSummary> {
    if (!summaryRequest) {
        summaryRequest = getAxiosEndpoint<LeagueSummary>(endpoints.API_LEAGUE_CURRENT_SUMMARY)
            .then((response) => response.data)
            .finally(() => {
                summaryRequest = null;
            });
    }

    return summaryRequest;
}