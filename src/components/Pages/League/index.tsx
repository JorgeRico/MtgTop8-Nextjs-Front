'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Breadcrumb from '@/components/Pages/League/Breadcrumb';
import LeagueHero from '@/components/Pages/League/Hero';
import Tabs from '@/components/Pages/League/Tabs';
import Rulebook from '@/components/Layout/Footer/Rulebook';
import { getAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import { endpoints } from "@/endpoints";
import { AveragePlayersLeague } from '@/types/schemas/league';
import { TournamentType } from '@/types/schemas/tournament';
import { LeagueComponentProps } from '@/interfaces/league';
import { leagueTabs, LeagueTabType } from '@/types/constants/league';

const LeagueComponent = ({ id, initialLeague }: LeagueComponentProps) => {
	const params                                    = useParams<{id: string}>();
	const currentId                                 = id;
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
		<div className="league-detail width-1280 flex flex-col gap-space-lg">
			<Breadcrumb 
				league = {initialLeague} 
			/>
            
            <LeagueHero league = {initialLeague} />

			<Tabs
				active           = {activeTab}
				setActive        = {handleTabChange}
				playersActivated = {playersActivated}
				tournaments      = {tournaments}
				currentId        = {currentId} 
				league           = {initialLeague}
				average          = {average}
			/>
            <div className="mt-10 mb-20">
                <Rulebook />
            </div>
		</div>
	);
};

export default LeagueComponent;
