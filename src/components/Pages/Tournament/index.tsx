'use client';

import { useEffect, useState } from 'react';
import { getCachedAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import { endpoints } from "@/endpoints";
import { PlayerType } from '@/types/schemas/player';
import BreadCrumbItem from '@/components/Pages/Tournament/Breadcrumb';
import Rulebook from '@/components/Rulebook';
import StatsPanel from '@/components/Pages/Stats';
import TournamentDetailHero from '@/components/Pages/Tournament/Hero';
import TournamentTabs from '@/components/Pages/Tournament/Tabs';
import TournamentTop8 from '@/components/Pages/Tournament/Top8';
import { TournamentDetailWithIdProps } from '@/interfaces/tournament';
import { tournamentTabs, TournamentTabType } from '@/types/constants/website/tournament';
import Decklist from '@/components/Decklist';

const TournamentDetail = ({currentId, tournament}: TournamentDetailWithIdProps) => {
	const [ players, setPlayers ]               = useState<PlayerType[]>([]);
	const [ playersLoading, setPlayersLoading ] = useState(true);
	const [ playersLoaded, setPlayersLoaded ]   = useState(false);
	const [ activeTab, setActiveTab ]           = useState<TournamentTabType>(tournamentTabs.TOP8);
	const title                                 = tournament.name.toLowerCase().includes(tournament.leagueName.toLowerCase()) ? tournament.name : `${tournament.leagueName} — ${tournament.name}`;

	useEffect(() => {
		let cancelled = false;
		setPlayersLoading(true);
		setPlayersLoaded(false);

		getCachedAxiosEndpoint<PlayerType[]>(replaceUrlIdParam(endpoints.API_TOURNAMENT_PLAYERS, currentId))
			.then((playersResponse) => {
				if (cancelled) return;
				setPlayers(playersResponse.data);
				setPlayersLoaded(true);
			})
			.catch((err) => {
				if (cancelled) return;
				console.log(err);
				console.log('error tournament');
			})
			.finally(() => {
				if (cancelled) return;
				setPlayersLoading(false);
			});

		return () => {
			cancelled = true;
		};
	}, [currentId]);

	return (
		<main>
			<div className="tournament-detail-stats width-1280 flex flex-col gap-space-md sm:gap-space-lg">
				<BreadCrumbItem tournament = {tournament} />

				<div className="[&>section]:mb-2 sm:[&>section]:mb-10">
					<TournamentDetailHero
						currentId  = {currentId}
						title      = {title}
						tournament = {tournament}
					/>
				</div>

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
                <div className="mt-10 mb-5">
                    <Rulebook />
                </div>
                <div className="mb-20">
                    <Decklist />
                </div>
			</div>
		</main>
	);
};

export default TournamentDetail;