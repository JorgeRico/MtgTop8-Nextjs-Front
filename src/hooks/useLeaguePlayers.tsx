'use client';

import { useEffect, useState } from 'react';
import { endpoints } from '@/endpoints';
import { getAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import { LeaguePlayerGroup, LeaguePlayersStats } from '@/types/schemas/stats';

const requests = new Map<string, Promise<LeaguePlayersStats>>();

const fetchLeaguePlayers = ( id: string ): Promise<LeaguePlayersStats> => {
	if (!requests.has(id)) {
		const request = getAxiosEndpoint<LeaguePlayersStats>(
			replaceUrlIdParam(endpoints.API_LEAGUE_STATS_PLAYERS, id)
		).then((response) => response.data ?? { players: [] });

		request.catch(() => {
			requests.delete(id);
		});

		requests.set(id, request);
	}

	return requests.get(id)!;
};

const useLeaguePlayers = ( id: string ) => {
	const [players, setPlayers]     = useState<Array<LeaguePlayerGroup>>([]);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [hasError, setHasError]   = useState<boolean>(false);

	useEffect(() => {
		let cancelled = false;
		setIsLoading(true);
		setHasError(false);

		fetchLeaguePlayers(id)
			.then((data) => {
				if (cancelled) return;
				setPlayers(data.players ?? []);
				setIsLoading(false);
			})
			.catch((err) => {
				if (cancelled) return;
				console.log(err);
				setPlayers([]);
				setHasError(true);
				setIsLoading(false);
			});

		return () => {
			cancelled = true;
		};
	}, [id]);

	return {players, isLoading, hasError};
};

export default useLeaguePlayers;
