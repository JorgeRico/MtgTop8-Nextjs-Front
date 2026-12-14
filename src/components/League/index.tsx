'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Breadcrumb from '@/components/League/Breadcrumb';
import LeagueHero from '@/components/League/Hero';
import Tabs from '@/components/League/Tabs';
import Rulebook from '@/components/Footer/Rulebook';
import { getAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import endpoints from '@/types/server/endpoints';
import { AveragePlayersLeague, LeagueType } from '@/types/schemas/database/league';
import { TournamentType } from '@/types/schemas/database/tournament';
import { leagueTabs, LeagueTabType, LeagueComponentProps } from '@/types/schemas/website/league';

const LeagueComponent = ({ id, initialLeague }: LeagueComponentProps) => {
	const params                                    = useParams<{id: string}>();
	const currentId                                 = params.id || id;
	const [ league, setLeague ]                     = useState<LeagueType>(initialLeague);
	const [ average, setAverage ]                   = useState<number>(0);
	const [ tournaments, setTournaments ]           = useState<Array<TournamentType>>([]);
	const [ activeTab, setActiveTab ]               = useState<LeagueTabType>(leagueTabs.VENUE);
	const [ playersActivated, setPlayersActivated ] = useState<boolean>(false);

  	useEffect(() => {
		if (params.id !== id) return;
		
		async function apiCall(): Promise<void> {
			try {
				const [averageResponse, tournamentsResponse] =
				await Promise.all([
					getAxiosEndpoint<AveragePlayersLeague>(
					replaceUrlIdParam(endpoints.API_LEAGUE_ID_AVERAGE, params.id)
					),
					getAxiosEndpoint<Array<TournamentType>>(
					replaceUrlIdParam(endpoints.API_LEAGUE_TOURNAMENTS, params.id)
					)
				]);

				setAverage(averageResponse.data.average);
				setTournaments(tournamentsResponse.data);
				setPlayersActivated(false);
				setActiveTab(leagueTabs.VENUE);
			} catch (err) {
				console.log(err);
			}
		}

		apiCall();
	}, [params.id, id]);

	const handleTabChange = (tab: LeagueTabType): void => {
		if (tab === leagueTabs.TOURNAMENTS || tab === leagueTabs.STANDINGS) {
			setPlayersActivated(true);
		}

		setActiveTab(tab);
	};

	return (
		<div className="league-detail flex flex-col gap-space-lg">
			<Breadcrumb 
				league = {league} 
			/>

			<LeagueHero
				league = {league}
			/>

			<Tabs
				active           = {activeTab}
				setActive        = {handleTabChange}
				playersActivated = {playersActivated}
				tournaments      = {tournaments}
				currentId        = {currentId} 
				league           = {league}
				average          = {average}
			/>

			<Rulebook />
		</div>
	);
};

export default LeagueComponent;
