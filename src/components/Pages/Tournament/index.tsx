'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import endpoints from '@/types/server/endpoints';
import { PlayerType } from '@/types/schemas/database/player';
import { TournamentType } from '@/types/schemas/database/tournament';
import BreadCrumbItem from '@/components/Pages/Tournament/Breadcrumb';
import Rulebook from '@/components/Layout/Footer/Rulebook';
import StatsPanel from '@/components/Layout/Stats';
import TournamentDetailHero from '@/components/Pages/Tournament/Hero';
import TournamentTabs from '@/components/Pages/Tournament/Tabs';
import TournamentTop8 from '@/components/Pages/Tournament/Top8';
import { tournamentTabs, TournamentTabType, TournamentDetailProps } from '@/types/schemas/website/tournament';

const TournamentDetail = ({id, initialTournament}: TournamentDetailProps) => {
	const params                                = useParams<{id: string}>();
	const currentId                             = params.id || id;
	const [ tournament, setTournament ]         = useState<TournamentType>(initialTournament);
	const [ players, setPlayers ]               = useState<PlayerType[]>([]);
	const [ playersLoading, setPlayersLoading ] = useState(true);
	const [ playersLoaded, setPlayersLoaded ]   = useState(false);
	const [ activeTab, setActiveTab ]           = useState<TournamentTabType>(tournamentTabs.TOP8);
	const title                                 = tournament.name.toLowerCase().includes(tournament.leagueName.toLowerCase()) ? tournament.name : `${tournament.leagueName} — ${tournament.name}`;

	useEffect(() => {
		setPlayersLoading(true);
		setPlayersLoaded(false);

		async function apiCall(): Promise<void> {
			try {
				const [tournamentResponse, playersResponse] = await Promise.all([
					getAxiosEndpoint<TournamentType>(
						replaceUrlIdParam(endpoints.API_TOURNAMENT_DATA, currentId)
					),
					getAxiosEndpoint<PlayerType[]>(
						replaceUrlIdParam(endpoints.API_TOURNAMENT_PLAYERS, currentId)
					)
				]);

				setTournament(tournamentResponse.data);
				setPlayers(playersResponse.data);
				setPlayersLoaded(true);
			} catch (err) {
				console.log(err);
				console.log('error tournament');
			} finally {
				setPlayersLoading(false);
			}
		}

		apiCall();
	}, [currentId]);

	return (
		<main>
			<div className="tournament-detail-stats flex flex-col gap-space-lg">
				<BreadCrumbItem 
					currentId  = {currentId}
					tournament = {tournament} 
				/>

				<TournamentDetailHero
					currentId  = {currentId}
					title      = {title}
					tournament = {tournament}
				/>

				<TournamentTabs 
					active    = {activeTab} 
					setActive = {setActiveTab} 
				/>

				<div role="tabpanel">
					{activeTab === tournamentTabs.TOP8 && (
						<TournamentTop8
							hasLoaded  = {playersLoaded}
							isLoading  = {playersLoading}
							players    = {players}
							tournament = {tournament}
						/>
					)}

					{activeTab === tournamentTabs.STATS && 
						<StatsPanel id = {currentId} />
					}
				</div>

				<Rulebook />
			</div>
		</main>
	);
};

export default TournamentDetail;