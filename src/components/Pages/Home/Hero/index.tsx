"use client";

import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import { Stat } from '@/types/constants/website/stats';
import { getSummaryRequest } from '@/hooks/useStats';
import Stats from "@/components/Pages/Home/Hero/Stats";

const Hero = () => {
    const [ selectedStat, setSelectedStat ] = useState<number | null>(null);
    const [ isLoading, setIsLoading ]       = useState<boolean>(true);
    const t                                 = useTranslations('home');
    const [ stats, setStats ]               = useState<Stat[]>([]);

    useEffect(() => {
        let active = true;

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
                    <h1 id="page-title" className="mt-5 mb-2 text-size-32 font-bold leading-10 tracking-tight-08 text-slate-50 font-jakarta-bold max-sm:text-size-28 max-sm:leading-9 max-sm:tracking-tight-07">{t('league-title')}</h1>
                    <p className="text-body-md text-slate-400">
                        {t('league-description')}
                    </p>
                </div>

                <div className="flex flex-none items-stretch gap-3.75 max-1120:w-full max-sm:grid max-sm:grid-cols-3" aria-label="Circuit quick stats" aria-busy={isLoading}>
                    <Stats isLoading={isLoading} stats={stats} selectedStat={selectedStat} setSelectedStat={setSelectedStat}></Stats>
                </div>
            </section>
        </main>
    );
}

export default Hero;