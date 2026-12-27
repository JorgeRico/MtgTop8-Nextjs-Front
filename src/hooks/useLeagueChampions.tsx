'use client';

import { useEffect, useState } from 'react';
import { endpoints } from '@/endpoints';
import { getCachedAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import { LeagueChampionStats } from '@/types/schemas/league';
import { MIN_LOADING_MS } from '@/types/schemas/stats';

const useLeagueChampions = ( id: string ) => {
	const [ champions, setChampions ] = useState<Array<LeagueChampionStats>>([]);
	const [ isLoading, setIsLoading ] = useState<boolean>(true);
	const [ hasError, setHasError ]   = useState<boolean>(false);

	useEffect(() => {
		let cancelled  = false;
		let timeoutId: number | undefined;
		const startedAt = Date.now();

		setIsLoading(true);
		setHasError(false);

		const settle = (apply: () => void) => {
			const remaining = Math.max(0, MIN_LOADING_MS - (Date.now() - startedAt));
			timeoutId = window.setTimeout(() => {
				if (cancelled) return;
				apply();
			}, remaining);
		};

		getCachedAxiosEndpoint<Array<LeagueChampionStats>>(
			replaceUrlIdParam(endpoints.API_LEAGUE_CHAMPIONS, id)
		)
			.then((response) => {
				if (cancelled) return;
				settle(() => {
					setChampions(response.data ?? []);
					setIsLoading(false);
				});
			})
			.catch((err) => {
				if (cancelled) return;
				console.log(err);
				settle(() => {
					setChampions([]);
					setHasError(true);
					setIsLoading(false);
				});
			});

		return () => {
			cancelled = true;
			if (timeoutId !== undefined) window.clearTimeout(timeoutId);
		};
	}, [id]);

	return {champions, isLoading, hasError};
};

export default useLeagueChampions;
