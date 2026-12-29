'use client';

import { useTranslations } from 'next-intl';
import { LeagueType } from '@/types/schemas/league';
import { useRouter } from 'next/navigation';
import { useAssetPath } from '@/hooks/useCommon';
import { PastLeaguesComponentProps } from '@/interfaces/league';
import { WithBlured } from '@/types/constants/website/league';
import CheckCircle from '@/components/Icons/CheckCircle';

export default function PastLeagues({ leagues, isBlured = false }: WithBlured<PastLeaguesComponentProps>) {
    const t = useTranslations('past-leagues');
    const {assetPath} = useAssetPath('home');
    const router = useRouter();

    const handlOnClick = (league: LeagueType) => {
        router.push('/leagues/' + league.id);
    };

    return (
        <main className="archive-page px-0.5 pt-0.5">
            <section
                className="past-leagues flex w-full flex-col gap-6"
                aria-labelledby="past-leagues-title"
            >
                <div
                className="league-stack flex w-full flex-col gap-2"
                aria-live="polite"
                >
                {leagues.map((league) => (
                    <article className={`league-card mb-1.5 flex w-full flex-col items-stretch gap-3 rounded-xl bg-surface-card px-4 py-3 shadow-hairline sm:min-h-league-card sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-2.5 ${isBlured ? 'blink blured' : ''}`} key={league.id}>
                        <div className="league-summary flex min-w-0 items-center gap-3 sm:gap-4">
                            <span className="medal-icon flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-container sm:size-12" aria-hidden="true">
                                <img
                                    className="block text-gold"
                                    src={`${assetPath}/badge.png`}
                                    alt=""
                                />
                            </span>
                            <div className="league-copy min-w-0">
                                <h2 className="mb-1.5 pt-0.5 font-jakarta-semibold text-base font-semibold leading-6 text-mana-white sm:text-size-18">
                                    {league.name} {league.year}
                                </h2>
                                <div className="mb-1.5 winner-row flex min-w-0 flex-wrap items-center gap-2 font-inter-bold text-size-11 font-bold leading-14 tracking-0-55 text-mana-black sm:whitespace-nowrap">
                                    <span className="winner min-w-0 wrap-break-word text-gold">
                                        {t('Winner')}: {league.winner?.playerName ? league.winner.playerName : ''}
                                    </span>
                                </div>
                                <div className="league-meta flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 font-inter-regular text-size-11 font-normal leading-4 text-mana-black sm:flex-nowrap sm:gap-4 sm:text-size-12 sm:whitespace-nowrap">
                                    <span className="inline-flex items-center gap-2 whitespace-nowrap sm:gap-4">
                                        <span>{league.tournamentsCount} {t('Tournaments')}</span>
                                        <span aria-hidden="true">•</span>
                                    </span>
                                    <span className="inline-flex items-center gap-2 whitespace-nowrap sm:gap-4">
                                        <span>{league.totalPlayers} {t('Competitors')}</span>
                                        <span aria-hidden="true">•</span>
                                    </span>
                                    <span className="inline-flex items-center sm:hidden" role="img" aria-label={t('Completed')}>
                                        <CheckCircle className="size-4" />
                                    </span>
                                    <span className="hidden whitespace-nowrap text-mana-green sm:inline">{t('Completed')}</span>
                                </div>
                            </div>
                        </div>

                        <div className="card-actions mb-2 mt-2 flex items-center justify-start gap-2 pl-13 sm:mb-0 sm:mt-0 sm:shrink-0 sm:justify-end sm:pl-0">
                            <button
                                className="group cursor-pointer flex font-bold items-center gap-1 rounded-lg border border-darkgray/50 bg-primary-container/90 px-4 py-2.5 text-sm leading-5 tracking-0-14 text-white hover:border-0 disabled:opacity-80"
                                disabled={isBlured}
                                type="button"
                                onClick={() => handlOnClick(league)}
                            >
                                <img
                                    className="block shrink-0"
                                    src={`${assetPath}/list.png`}
                                    alt=""
                                />
                                {t('Tournaments')}
                            </button>
                        </div>
                    </article>
                ))}
                </div>
            </section>
        </main>
    );
}
