'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import BarChartIcon from '@/components/Icons/BarChart';
import LeaderboardIcon from '@/components/Icons/Leaderboard';
import { TournamentTabsProps } from '@/interfaces/tournament';
import { tournamentTabs, TournamentTabType } from '@/types/constants/website/tournament';

const TournamentTabs = ({active, setActive}: TournamentTabsProps) => {
	const t = useTranslations('tournaments.detail');

	const tabs: Array<{id: TournamentTabType; icon: ReactNode; label: string}> = [
		{
			id    : tournamentTabs.TOP8,
			icon  : <LeaderboardIcon />,
			label : t('top8')
		},
		{
			id    : tournamentTabs.STATS, 
			icon  : <BarChartIcon />, 
			label : t('tab_stats')
		}
	];

	return (
        <>
            <div className="flex items-center justify-between overflow-x-auto gap-space-xs">
                <div
                    className="flex items-center gap-space-xs p-1 rounded-lg"
                    role="tablist"
                >
                    {tabs.map((tab) => {
                        const isActive = active === tab.id;

                        return (
                            <button
                                aria-selected={isActive}
                                className={`mr-3 py-2 px-5 rounded-md border border-darkgray/50 font-label-lg text-label-lg transition-all flex items-center gap-2 whitespace-nowrap ${isActive ? 'bg-primary-container/90' : 'bg-primary-container/50'} text-white`}
                                key     = {tab.id}
                                onClick = {() => setActive(tab.id)}
                                role    = "tab"
                                type    = "button"
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
            <section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg"></section>
        </>
	);
};

export default TournamentTabs;