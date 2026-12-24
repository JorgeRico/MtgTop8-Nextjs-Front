'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import BarChartIcon from '@/components/Icons/BarChart';
import LeaderboardIcon from '@/components/Icons/Leaderboard';
import MapIcon from '@/components/Icons/Map';
import TrophyIcon from '@/components/Icons/Trophy';
import { leagueTabs, LeagueTabType } from '@/types/constants/league';
import LeagueVenue from '@/components/Pages/League/Venue';
import StatsPanel from '@/components/Pages/Stats';
import LeagueStages from '@/components/Pages/League/Stages';
import LeagueStandings from '@/components/Pages/League/Players';
import useLeagueStandings from '@/hooks/useLeagueStandings';
import { LeagueTabsProps } from '@/interfaces/league';
import CheckCircle from '@/components/Icons/CheckCircle';

const LeagueTabs = ({ active, setActive, playersActivated, tournaments, currentId, league, average }: LeagueTabsProps) => {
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

	const {standings, champions, isLoading} = useLeagueStandings(tournaments, playersActivated);

	return (
		<>
			<div className="flex items-center justify-between overflow-x-auto pb-1 gap-space-xs">
				<div className="flex items-center gap-space-xs">
					{tabs.map((tab) => {
						const isActive = active === tab.id;

						return (
							<button
								aria-selected = {isActive}
								className     = {`mr-3 py-2 px-5 border border-darkgray/50 rounded-md font-label-lg text-label-lg transition-all flex items-center gap-2 whitespace-nowrap ${isActive ? 'bg-primary-container/90' : 'bg-primary-container/50'} text-white`}
								key           = {tab.id}
								onClick       = {() => setActive(tab.id)}
								role          = "tab"
								type          = "button"
							>
								{tab.icon}
								<span>{tab.label}</span>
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
						tournaments = {tournaments}
						champions   = {champions}
						isLoading   = {isLoading}
					/>
				)}

				{active === leagueTabs.STANDINGS && (
					<LeagueStandings
						standings = {standings}
						isLoading = {isLoading}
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
                        isLoading      = {isLoading}
					/>
                )}
            </div>
		</>
	);
};

export default LeagueTabs;