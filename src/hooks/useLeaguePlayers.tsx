'use client';

import { useEffect, useState } from 'react';
import { endpoints } from '@/endpoints';
import { getCachedAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import { LeaguePlayerGroup, LeaguePlayersStats } from '@/types/schemas/stats';

const useLeaguePlayers = ( id: string ) => {
	const [ players, setPlayers ]     = useState<Array<LeaguePlayerGroup>>([]);
	const [ isLoading, setIsLoading ] = useState<boolean>(true);
	const [ hasError, setHasError ]   = useState<boolean>(false);

	useEffect(() => {
		let cancelled  = false;
		let timeoutId: number | undefined;

		setIsLoading(true);
		setHasError(false);

		const settle = (apply: () => void) => {
			apply();
		};

		getCachedAxiosEndpoint<LeaguePlayersStats>(
			replaceUrlIdParam(endpoints.API_LEAGUE_STATS_PLAYERS, id)
		)
			.then((response) => {
				if (cancelled) return;
				settle(() => {
					setPlayers(response.data?.players ?? []);
					setIsLoading(false);
				});
			})
			.catch((err) => {
				if (cancelled) return;
				console.log(err);
				settle(() => {
					setPlayers([]);
					setHasError(true);
					setIsLoading(false);
				});
			});

		return () => {
			cancelled = true;
			if (timeoutId !== undefined) window.clearTimeout(timeoutId);
		};
	}, [id]);

	return {players, isLoading, hasError};
};

export default useLeaguePlayers;
