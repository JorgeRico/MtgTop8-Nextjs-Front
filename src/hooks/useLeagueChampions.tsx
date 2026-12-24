'use client';

import { useEffect, useState } from 'react';
import { endpoints } from '@/endpoints';
import { getAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import { LeagueChampionStats } from '@/types/schemas/league';

const requests = new Map<string, Promise<Array<LeagueChampionStats>>>();

const fetchLeagueChampions = ( id: string ): Promise<Array<LeagueChampionStats>> => {
	if (!requests.has(id)) {
		const request = getAxiosEndpoint<Array<LeagueChampionStats>>(
			replaceUrlIdParam(endpoints.API_LEAGUE_CHAMPIONS, id)
		).then((response) => response.data ?? []);

		request.catch(() => {
			requests.delete(id);
		});

		requests.set(id, request);
	}

	return requests.get(id)!;
};

const useLeagueChampions = ( id: string ) => {
	const [champions, setChampions] = useState<Array<LeagueChampionStats>>([]);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [hasError, setHasError]   = useState<boolean>(false);

	useEffect(() => {
		let cancelled = false;
		setIsLoading(true);
		setHasError(false);

		fetchLeagueChampions(id)
			.then((data) => {
				if (cancelled) return;
				setChampions(data);
				setIsLoading(false);
			})
			.catch((err) => {
				if (cancelled) return;
				console.log(err);
				setChampions([]);
				setHasError(true);
				setIsLoading(false);
			});

		return () => {
			cancelled = true;
		};
	}, [id]);

	return {champions, isLoading, hasError};
};

export default useLeagueChampions;
