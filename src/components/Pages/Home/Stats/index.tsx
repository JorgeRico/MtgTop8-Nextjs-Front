"use client";

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import ButtonSpinner from '@/components/Icons/ButtonSpinner';
import {Stat} from '@/types/constants/stats';
import { LeagueSummary } from '@/types/schemas/league';
import { endpoints } from '@/endpoints';
import { getAxiosEndpoint } from '@/hooks/useApi';

const MIN_LOADING_MS = 1000;

const PLACEHOLDER_STATS: Stat[] = [
    { label: "Active leagues", value: "0" },
    { label: "Tracked decks", value: "0" },
    { label: "Circuit players", value: "0" },
];

let summaryRequest: Promise<LeagueSummary> | null = null;

function getSummaryRequest(): Promise<LeagueSummary> {
    if (!summaryRequest) {
        summaryRequest = getAxiosEndpoint<LeagueSummary>(endpoints.API_LEAGUE_CURRENT_SUMMARY)
            .then((response) => response.data)
            .finally(() => {
                summaryRequest = null;
            });
    }

    return summaryRequest;
}

const Stats = () => {
    const [ selectedStat, setSelectedStat ] = useState<number | null>(null);
    const [ isLoading, setIsLoading ]       = useState<boolean>(true);
    const t                                 = useTranslations('home');
    const [ stats, setStats ]               = useState<Stat[]>([]);

    useEffect(() => {
        let active = true;
        const startedAt = Date.now();

        async function apiCallCurrent(): Promise<void> {
            setIsLoading(true);

            try {
                const data = await getSummaryRequest();

                if (!active) return;

                if (data) {
                    setStats([
                        {
                            label: "Active leagues",
                            value: String(data.activeLeagues),
                        },
                        {
                            label: "Tracked decks",
                            value: String(data.totalDecks),
                        },
                        {
                            label: "Circuit players",
                            value: String(data.totalPlayers),
                        }
                    ]);
                }
            } catch (err) {
                if (!active) return;
                console.log(err);
                console.log('Error');
            } finally {
                if (!active) return;
                const remaining = Math.max(0, MIN_LOADING_MS - (Date.now() - startedAt));
                if (remaining > 0) {
                    await new Promise<void>((resolve) => setTimeout(resolve, remaining));
                }
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        apiCallCurrent();

        return () => {
            active = false;
        };
    }, []);

    return (
        <main>
            <section
                className="flex w-full items-end justify-between gap-8 rounded-xl bg-surface-card p-5 max-1120:flex-col max-1120:items-start max-sm:gap-6"
                aria-labelledby="page-title"
                data-node-id="40:8"
            >
                <div className="flex w-full max-w-2xl flex-col items-start gap-1 max-1120:max-w-190">
                    <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-high px-2.5 py-1 text-size-11 font-bold uppercase leading-14 tracking-0-55 text-gold font-inter-bold">
                        <span className="size-1.5 shrink-0 rounded-full bg-gold text-gold animate-circuit-live-blink motion-reduce:animate-none" aria-hidden="true" />
                        <span>{t('catalan-circuit-2026')}</span>
                    </div>
                    <h1 id="page-title" className="mb-1 text-size-32 font-bold leading-10 tracking-tight-08 text-slate-50 font-jakarta-bold max-sm:text-size-28 max-sm:leading-9 max-sm:tracking-tight-07">{t('league-title')}</h1>
                    <p className="text-body-md text-slate-400">
                        {t('league-description')}
                    </p>
                </div>

                <div className="flex flex-none items-stretch gap-3.75 max-1120:w-full max-sm:grid max-sm:grid-cols-2" aria-label="Circuit quick stats" aria-busy={isLoading}>
                    {(isLoading ? PLACEHOLDER_STATS : stats).map((stat, index) => {
                        const isSelected = selectedStat === index;

                        return (
                            <button
                                className={`flex h-28 flex-col items-center justify-start rounded-lg border bg-surface-container p-3 text-center text-slate-50 shadow-hairline transition-stats-card duration-150 hover:-translate-y-0.5 hover:border-peach-35 hover:bg-surface-card-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary last:min-w-33.5 motion-reduce:transition-none max-1120:min-w-0 max-1120:flex-1 max-1120:last:min-w-0 max-sm:min-h-20.5 max-sm:p-3 max-sm:last:min-h-20.5 ${isSelected ? "-translate-y-0.5 border-peach-35 bg-surface-card-hover" : "border-transparent"}`}
                                key={stat.label}
                                type="button"
                                aria-pressed={isSelected}
                                aria-label={`${stat.label}`}
                                disabled={isLoading}
                                onClick={() => setSelectedStat(isSelected ? null : index)}
                            >
                                <span className="max-w-20 text-size-11 font-bold uppercase leading-pip tracking-0-55 text-slate-400 font-inter-bold">{stat.label}</span>
                                <span className="flex min-h-6 w-full items-center justify-center gap-1.5 whitespace-nowrap pt-1">
                                    <span className="mt-3 flex items-center justify-center text-xl font-bold leading-6 tracking-tight-02 text-cyan-400 font-inter-bold">
                                        {isLoading ? (
                                            <ButtonSpinner className="size-6" />
                                        ) : (
                                            stat.value
                                        )}
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}

export default Stats;