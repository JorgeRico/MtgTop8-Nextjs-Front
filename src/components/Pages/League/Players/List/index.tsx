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
                    <td className={`py-3.5 px-4 text-center font-stat-mono font-bold ${index === 0 ? 'text-arcane-gold' : 'text-mana-white'}`}>#{index + 1}</td>
                    <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-arcane-gold' : 'bg-mana-black'}`}></span>
                            <span className="font-bold text-mana-white group-hover:text-primary transition-colors">{row.name}</span>
                            {wins > 0 && (
                                <span className="px-1.5 py-0.5 rounded bg-surface-elevated text-size-10 text-arcane-gold uppercase font-bold">
                                    {wins}x {t('champion')}
                                </span>
                            )}
                            <ChevronDownIcon
                                className={`ml-1 h-chevron w-chevron-width shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            />
                        </div>
                    </td>
                    <td className="py-3.5 px-4 text-center text-mana-black">{row.results.length}</td>
                    <td className="py-3.5 px-4 text-center font-stat-mono text-mana-white">{wins}</td>
                </tr>
                {isExpanded && (
                    <tr className="bg-surface-base/30">
                        <td colSpan={4} className="px-4 py-3">
                            <div className="rounded-lg border border-outline-variant/10 bg-surface-card overflow-x-auto">
                                <div className="flex min-w-full justify-center">
                                    <div className="grid w-max grid-cols-4 items-center gap-x-6">
                                        <div className="col-span-4 grid grid-cols-4 items-center gap-x-6 px-4 py-2 font-label-sm text-label-sm text-mana-black uppercase tracking-wider bg-surface-elevated/40">
                                            <span className="text-center">{t('position')}</span>
                                            <span className="text-left">{t('tournament')}</span>
                                            <span className="text-center">{t('date')}</span>
                                            <span className="text-left">{t('deck')}</span>
                                        </div>
                                        {row.results.map((result, resultIndex) => (
                                            <div
                                                key={`${row.name}-${result.tournament}-${result.tournamentDate}-${resultIndex}`}
                                                className={`col-span-4 grid grid-cols-4 items-center gap-x-6 px-4 py-2.5 font-body-sm text-body-sm ${resultIndex > 0 ? 'border-t border-outline-variant/10' : ''}`}
                                            >
                                                <span className={`font-stat-mono font-bold whitespace-nowrap text-center ${result.position === 1 ? 'text-arcane-gold' : 'text-mana-white'}`}>
                                                    #{result.position}
                                                </span>
                                                <span className="text-mana-white whitespace-nowrap text-left">{result.tournament}</span>
                                                <span className="text-mana-black whitespace-nowrap text-center">{result.tournamentDate}</span>
                                                <span className="text-mana-white whitespace-nowrap text-left">{result.deckName}</span>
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
