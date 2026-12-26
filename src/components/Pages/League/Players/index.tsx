'use client'

import { useTranslations } from 'next-intl';
import useLeaguePlayers from '@/hooks/useLeaguePlayers';
import { LeaguePlayersProps } from '@/interfaces/league';
import ListStandings from '@/components/Pages/League/Players/List';

const LeaguePlayers = ({ id }: LeaguePlayersProps) => {
    const t = useTranslations('league.detail');
    const {players, isLoading, hasError} = useLeaguePlayers(id);

    return (
        <>
            {(!isLoading && (hasError || players.length === 0)) &&
                <div className="bg-surface-card rounded-xl p-space-lg text-body-md text-mana-black flex items-center gap-2">
                    <span className="material-symbols-outlined text-size-18">info</span>
                    <span>{t('no_standings')}</span>
                </div>
            }
            {isLoading ? (
                <div className="bg-surface-card mt-6 rounded-xl overflow-hidden shadow-xl blink blured" aria-busy="true">
                    <div className="bg-surface-elevated px-4 py-3 flex items-center justify-between">
                        <div className="h-3 w-12 rounded bg-surface-container" />
                        <div className="h-3 w-20 rounded bg-surface-container" />
                        <div className="h-3 w-12 rounded bg-surface-container" />
                        <div className="h-3 w-12 rounded bg-surface-container" />
                    </div>
                    <div className="divide-y divide-surface-base">
                        {[0, 1, 2, 3, 4].map((index) => (
                            <div key={index} className="flex items-center justify-between gap-4 px-4 py-3.5">
                                <div className="h-4 w-8 rounded bg-surface-container" />
                                <div className="flex flex-1 items-center gap-2">
                                    <div className="h-2 w-2 rounded-full bg-surface-container" />
                                    <div className="h-4 w-32 rounded bg-surface-container" />
                                </div>
                                <div className="h-4 w-6 rounded bg-surface-container" />
                                <div className="h-4 w-6 rounded bg-surface-container" />
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col gap-space-lg">
                    <div className="bg-surface-card rounded-xl overflow-hidden shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full table-fixed text-left font-body-md text-body-md">
                                <colgroup>
                                    <col className="w-12 sm:w-16" />
                                    <col />
                                    <col className="w-14 sm:w-20" />
                                    <col className="w-14 sm:w-20" />
                                </colgroup>
                                <thead className="bg-surface-elevated font-label-sm text-label-sm text-mana-black uppercase tracking-wider">
                                    <tr>
                                        <th className="py-3 px-2 sm:px-4 text-center">{t('rank')}</th>
                                        <th className="py-3 px-2 sm:px-4">{t('player')}</th>
                                        <th className="py-3 px-2 sm:px-4 text-center">{t('stages')}</th>
                                        <th className="py-3 px-2 sm:px-4 text-center">{t('wins')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-surface-base">
                                    {players.map((row, index) => (
                                        <ListStandings key={`${row.name}-${index}`} row={row} index={index} />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-space-md bg-surface-base/40 flex items-center justify-between">
                            <span className="text-body-sm text-mana-black">{t('showing_participants', { shown: players.length, total: players.length })}</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default LeaguePlayers;
