'use client';

import {useEffect, useState} from 'react';
import {useParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {getAxiosEndpoint, replaceUrlIdParam} from '@/hooks/useApi';
import {getFormat} from '@/hooks/useCommon';
import endpoints from '@/types/server/endpoints';
import {PlayerType} from '@/types/schemas/database/player';
import {TournamentType} from '@/types/schemas/database/tournament';
import Breadcrumb from '@/components/Breadcrumb';
import Rulebook from '@/components/Footer/Rulebook';
import StatsPanel from '@/components/Stats';
import TournamentDetailHero from '@/components/Tournament/Detail/Hero';
import TournamentTabs from '@/components/Tournament/Detail/Tabs';
import TournamentTop8 from '@/components/Tournament/Detail/Top8';
import tournamentTabs, { TournamentTabType } from '@/types/schemas/website/tournament';

interface TournamentDetailProps {
	id                : string;
	initialTournament : TournamentType;
}

const TournamentDetail = ({id, initialTournament}: TournamentDetailProps) => {
	const tHeader                             = useTranslations('header');
	const params                              = useParams<{id: string}>();
	const currentId                           = params.id || id;
	const [tournament, setTournament]         = useState<TournamentType>(initialTournament);
	const [players, setPlayers]               = useState<PlayerType[]>([]);
	const [playersLoading, setPlayersLoading] = useState(true);
	const [playersLoaded, setPlayersLoaded]   = useState(false);
	const [activeTab, setActiveTab]           = useState<TournamentTabType>(tournamentTabs.TOP8);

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

	const title = tournament.name.toLowerCase().includes(tournament.leagueName.toLowerCase()) ? tournament.name : `${tournament.leagueName} — ${tournament.name}`;
	const format = `${getFormat(tournament.format)} 1.5`;

	return (
		<main>
			<div className="tournament-detail-stats flex flex-col gap-space-lg">
				<Breadcrumb
					ariaLabel={tHeader('breadcrumb.tournament')}
					items={[
						{href: '/', icon: 'home', label: tHeader('breadcrumb.home')},
						{href: endpoints.HTTP_LEAGUE, label: tHeader('breadcrumb.league')},
						{
							href: `${endpoints.HTTP_LEAGUE}${tournament.idLeague}`,
							label: `${tournament.leagueName} ${tournament.year}`
						},
						{label: `${tournament.name} (Event #${currentId})`}
					]}
				/>

				<TournamentDetailHero
					currentId={currentId}
					title={title}
					tournament={tournament}
				/>

				<TournamentTabs active={activeTab} setActive={setActiveTab} />

				<div role="tabpanel">
					{activeTab === tournamentTabs.TOP8 && (
						<TournamentTop8
							hasLoaded={playersLoaded}
							isLoading={playersLoading}
							players={players}
							tournament={tournament}
						/>
					)}

					{activeTab === tournamentTabs.STATS && <StatsPanel id={currentId} />}
				</div>

				<Rulebook />
			</div>
		</main>
	);
};

export default TournamentDetail;
