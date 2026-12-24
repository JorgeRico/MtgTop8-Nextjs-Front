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
                <div className="bg-surface-card mt-6 rounded-xl p-space-lg flex items-center gap-3 text-body-md text-mana-black blink blured" aria-busy="true">
                    <div className="h-4 w-4 rounded-full bg-surface-container shrink-0" />
                    <div className="h-4 w-40 rounded bg-surface-container" />
                </div>
            ) : (
                <div className="flex flex-col gap-space-lg">
                    <div className="bg-surface-card rounded-xl overflow-hidden shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-body-md text-body-md">
                                <thead className="bg-surface-elevated font-label-sm text-label-sm text-mana-black uppercase tracking-wider">
                                    <tr>
                                        <th className="py-3 px-4 text-center">{t('rank')}</th>
                                        <th className="py-3 px-4">{t('player')}</th>
                                        <th className="py-3 px-4 text-center">{t('stages')}</th>
                                        <th className="py-3 px-4 text-center">{t('wins')}</th>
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
