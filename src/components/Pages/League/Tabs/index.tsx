'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import BarChartIcon from '@/components/Icons/BarChart';
import LeaderboardIcon from '@/components/Icons/Leaderboard';
import MapIcon from '@/components/Icons/Map';
import TrophyIcon from '@/components/Icons/Trophy';
import { leagueTabs, LeagueTabType } from '@/types/constants/website/league';
import LeagueVenue from '@/components/Pages/League/Venue';
import StatsPanel from '@/components/Pages/Stats';
import LeagueStages from '@/components/Pages/League/Stages';
import LeaguePlayers from '@/components/Pages/League/Players';
import { LeagueTabsProps } from '@/interfaces/league';
import CheckCircle from '@/components/Icons/CheckCircle';

const LeagueTabs = ({ active, setActive, tournaments, currentId, league, average }: LeagueTabsProps) => {
	const t         = useTranslations('league.detail');
	const lastSync  = tournaments.reduce( (latest, tournament) => tournament.date > latest ? tournament.date : latest, '' );

	const tabs: Array<{id: LeagueTabType; icon: ReactNode; label: string}> = [
		{
			id    : leagueTabs.VENUE, 
			icon  : <MapIcon />, 
			label : t('tab_location')},
		{
			id    : leagueTabs.STATS, 
			icon  : <BarChartIcon />, 
			label : t('tab_stats')},
		{
			id    : leagueTabs.TOURNAMENTS, 
			icon  : <TrophyIcon />, 
			label : t('tab_winners')},
		{
			id    : leagueTabs.STANDINGS,
			icon  : <LeaderboardIcon />,
			label : t('tab_players')
		}
	];

	return (
		<>
			<div className="flex flex-col items-stretch justify-between pb-1 gap-space-xs sm:flex-row sm:items-center">
				<div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-space-md">
					{tabs.map((tab) => {
						const isActive = active === tab.id;

						return (
							<button
								aria-selected = {isActive}
								className     = {`min-w-0 py-1.5 px-2 sm:py-2 sm:px-4 border border-darkgray/50 rounded-md font-label-lg text-xs sm:text-label-lg transition-all flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap ${isActive ? 'bg-primary-container/90' : 'bg-primary-container/50'} text-white`}
								key           = {tab.id}
								onClick       = {() => setActive(tab.id)}
								role          = "tab"
								type          = "button"
							>
								{tab.icon}
								<span className="truncate">{tab.label}</span>
							</button>
						);
					})}
				</div>

				{lastSync !== '' && (
					<div className="hidden sm:flex items-center gap-space-xs text-mana-black font-label-sm text-label-sm whitespace-nowrap">
						<CheckCircle />
						<span className="ml-1">{t('last_sync', {date: lastSync})}</span>
					</div>
				)}
			</div>
            <section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg"></section>
			<div role="tabpanel">
				{active === leagueTabs.TOURNAMENTS && (
					<LeagueStages
						id = {currentId}
					/>
				)}

				{active === leagueTabs.STANDINGS && (
					<LeaguePlayers
						id = {currentId}
					/>
				)}

                {active === leagueTabs.STATS && (
                    <StatsPanel 
						id       = {currentId} 
						isLeague = {true} 
					/>
                )}

                {active === leagueTabs.VENUE && (
                    <LeagueVenue 
						league         = {league} 
						numTournaments = {tournaments.length}
						tournaments    = {tournaments} 
						average        = {average}
                        isLoading      = {tournaments.length === 0}
					/>
                )}
            </div>
		</>
	);
};

export default LeagueTabs;