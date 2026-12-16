"use client";

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import Spinner from '@/components/Spinner';

type Stat = {
    label: string;
    value: string;
};

const MIN_LOADING_MS = 1000;

const Stats = () => {
    const [ selectedStat, setSelectedStat ] = useState<number | null>(null);
    const [ isLoading, setIsLoading ]       = useState<boolean>(true);
    const t                                 = useTranslations('home');

    useEffect(() => {
        const timeoutId = setTimeout(() => setIsLoading(false), MIN_LOADING_MS);

        return () => clearTimeout(timeoutId);
    }, []);

    const stats: Stat[] = [
        {
            label: "Active leagues",
            value: "3",
        },
        {
            label: "Tracked decks",
            value: "418",
        },
        {
            label: "Circuit players",
            value: "164",
        },
        {
            label: "Next event",
            value: "MAR 01",
        },
    ];

    return (
        <main className="mb-20">
            <section
                className="flex w-full items-end justify-between gap-8 rounded-xl bg-surface-card p-5 max-[1120px]:flex-col max-[1120px]:items-start max-[640px]:gap-6"
                aria-labelledby="page-title"
                data-node-id="40:8"
            >
                <div className="flex w-full max-w-[672px] flex-col items-start gap-1 max-[1120px]:max-w-[760px]">
                    <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-high px-2.5 py-1 text-[11px] font-bold uppercase leading-[14px] tracking-[0.55px] text-primary [font-family:'Inter:Bold',Inter,sans-serif]">
                        <span className="size-1.5 shrink-0 rounded-full bg-primary animate-circuit-live-blink motion-reduce:animate-none" aria-hidden="true" />
                        <span>{t('catalan-circuit-2026')}</span>
                    </div>
                    <h1 id="page-title" className="mb-1 text-[32px] font-bold leading-10 tracking-[-0.8px] text-[#f8fafc] [font-family:'Plus_Jakarta_Sans:Bold','Plus_Jakarta_Sans',sans-serif] max-[640px]:text-[28px] max-[640px]:leading-9 max-[640px]:tracking-[-0.7px]">{t('league-title')}</h1>
                    <p className="text-body-md text-slate-400">
                        {t('league-description')}
                    </p>
                </div>

                {isLoading ? (
                    <Spinner label={t('loading-stats')} />
                ) : (
                    <div className="flex flex-none items-stretch gap-[15px] max-[1120px]:w-full max-[640px]:grid max-[640px]:grid-cols-2" aria-label="Circuit quick stats">
                        {stats.map((stat, index) => {
                            const isSelected = selectedStat === index;

                            return (
                                <button
                                    className={`flex min-w-[104px] flex-col items-start justify-start rounded-lg border bg-surface-container p-3 text-left text-[#f8fafc] shadow-[0_1px_1px_rgb(0_0_0/5%)] transition-[transform,border-color,background-color] duration-150 hover:-translate-y-0.5 hover:border-[rgb(255_182_144/35%)] hover:bg-[#161e27] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary last:min-w-[134px] last:pb-[26px] motion-reduce:transition-none max-[1120px]:min-w-0 max-[1120px]:flex-1 max-[1120px]:last:min-w-0 max-[640px]:min-h-[82px] max-[640px]:p-3 max-[640px]:last:min-h-[82px] ${isSelected ? "-translate-y-0.5 border-[rgb(255_182_144/35%)] bg-[#161e27]" : "border-transparent"}`}
                                    key={stat.label}
                                    type="button"
                                    aria-pressed={isSelected}
                                    aria-label={`${stat.label}`}
                                    onClick={() => setSelectedStat(isSelected ? null : index)}
                                >
                                    <span className="max-w-20 text-[11px] font-bold uppercase leading-[18px] tracking-[0.55px] text-slate-400 [font-family:'Inter:Bold',Inter,sans-serif]">{stat.label}</span>
                                    <span className="flex items-baseline gap-1.5 whitespace-nowrap pt-1">
                                        <span className="text-xl font-bold leading-6 tracking-[-0.2px] text-cyan-400 [font-family:'Inter:Bold',Inter,sans-serif]">
                                            {stat.value}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </section>
        </main>
    );
}

export default Stats;