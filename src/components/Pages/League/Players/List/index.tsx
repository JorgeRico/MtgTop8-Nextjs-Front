'use client'

import { Fragment, useState } from 'react';
import { useTranslations } from 'next-intl';
import { LeagueListStandingsProps } from '@/interfaces/league';
import ChevronDownIcon from '@/components/Icons/ChevronDown';

const ListStandings = ({ row, index }: LeagueListStandingsProps) => {
    const t = useTranslations('league.detail');
    const [expandedPlayer, setExpandedPlayer] = useState<string | null>(null);

    const togglePlayer = (name: string) => {
        setExpandedPlayer((current) => (current === name ? null : name));
    };

    const isExpanded = expandedPlayer === row.name;
    const wins       = row.results.filter((result) => result.position === 1).length;

    return (
        <>
            <Fragment key={`${row.name}-${index}`}>
                <tr
                    className={`hover:bg-surface-elevated transition-colors group cursor-pointer ${isExpanded ? 'bg-surface-elevated/40' : ''}`}
                    onClick={() => togglePlayer(row.name)}
                >
                    <td className={`py-3 px-2 sm:px-4 text-center font-stat-mono text-body-sm sm:text-body-md font-bold ${index === 0 ? 'text-arcane-gold' : 'text-mana-white'}`}>#{index + 1}</td>
                    <td className="py-3 px-2 sm:px-4 min-w-0">
                        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${index === 0 ? 'bg-arcane-gold' : 'bg-mana-black'}`}></span>
                            <span className="min-w-0 truncate font-bold text-body-sm sm:text-body-md text-mana-white group-hover:text-primary transition-colors">{row.name}</span>
                            {wins > 0 && (
                                <span className="hidden sm:inline-block px-1.5 py-0.5 shrink-0 rounded bg-surface-elevated text-size-10 text-arcane-gold uppercase font-bold">
                                    {wins}x {t('champion')}
                                </span>
                            )}
                            <ChevronDownIcon
                                className={`ml-0.5 sm:ml-1 h-chevron w-chevron-width shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            />
                        </div>
                    </td>
                    <td className="py-3 px-2 sm:px-4 text-center text-body-sm sm:text-body-md text-mana-black">{row.results.length}</td>
                    <td className="py-3 px-2 sm:px-4 text-center font-stat-mono text-body-sm sm:text-body-md text-mana-white">{wins}</td>
                </tr>
                {isExpanded && (
                    <tr className="bg-surface-base/30">
                        <td colSpan={4} className="px-2 py-3 sm:px-4">
                            <div className="rounded-lg border border-outline-variant/10 bg-surface-card overflow-x-auto">
                                <div className="flex w-full min-w-0 justify-start">
                                    <div className="grid w-full min-w-0 grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-4 sm:gap-x-6">
                                        <div className="col-span-2 grid grid-cols-2 gap-x-3 px-3 py-2 sm:col-span-4 sm:grid-cols-4 sm:gap-x-6 sm:px-4 font-label-sm text-label-sm text-mana-black uppercase tracking-wider bg-surface-elevated/40">
                                            <span className="text-center">{t('position')}</span>
                                            <span className="min-w-0 text-left">{t('tournament')}</span>
                                            <span className="text-center">{t('date')}</span>
                                            <span className="min-w-0 text-left">{t('deck')}</span>
                                        </div>
                                        {row.results.map((result, resultIndex) => (
                                            <div
                                                key={`${row.name}-${result.tournament}-${result.tournamentDate}-${resultIndex}`}
                                                className={`col-span-2 grid grid-cols-2 items-center gap-x-3 px-3 py-2.5 sm:col-span-4 sm:grid-cols-4 sm:gap-x-6 sm:px-4 font-body-sm text-body-sm ${resultIndex > 0 ? 'border-t border-outline-variant/10' : ''}`}
                                            >
                                                <span className={`font-stat-mono font-bold text-center ${result.position === 1 ? 'text-arcane-gold' : 'text-mana-white'}`}>
                                                    #{result.position}
                                                </span>
                                                <span className="min-w-0 truncate text-mana-white text-left" title={result.tournament}>{result.tournament}</span>
                                                <span className="min-w-0 truncate text-mana-black text-center">{result.tournamentDate}</span>
                                                <span className="min-w-0 truncate text-mana-white text-left" title={result.deckName}>{result.deckName}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </td>
                    </tr>
                )}
            </Fragment>
        </>
    );
};

export default ListStandings;
