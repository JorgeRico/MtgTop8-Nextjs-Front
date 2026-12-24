'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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

const averageRequests = new Map<string, Promise<number>>();

const fetchAverage = ( id: string ): Promise<number> => {
	if (!averageRequests.has(id)) {
		const request = getAxiosEndpoint<AveragePlayersLeague>(
			replaceUrlIdParam(endpoints.API_LEAGUE_ID_AVERAGE, id)
		).then((response) => response.data.average);

		request.catch(() => {
			averageRequests.delete(id);
		});

		averageRequests.set(id, request);
	}

	return averageRequests.get(id)!;
};

const LeagueComponent = ({ id, initialLeague }: LeagueComponentProps) => {
	const params                                    = useParams<{id: string}>();
	const currentId                                 = id;
	const [ average, setAverage ]                   = useState<number>(0);
	const [ tournaments, setTournaments ]           = useState<Array<TournamentType>>([]);
	const [ activeTab, setActiveTab ]               = useState<LeagueTabType>(leagueTabs.VENUE);
	const initialLoadIdRef                          = useRef<string | null>(null);
	const averageRequestIdRef                       = useRef<number>(0);

	const loadAverage = useCallback(async (): Promise<void> => {
		const requestId = ++averageRequestIdRef.current;

		try {
			const average = await fetchAverage(id);

			if (requestId !== averageRequestIdRef.current) return;
			setAverage(average);
		} catch (err) {
			console.log(err);
		}
	}, [id]);

  	useEffect(() => {
		if (params.id !== id || initialLoadIdRef.current === id) return;

		initialLoadIdRef.current = id;
		setAverage(0);
		setTournaments([]);
		setActiveTab(leagueTabs.VENUE);

		async function apiCall(): Promise<void> {
			try {
				const [, tournamentsResponse] =
				await Promise.all([
					loadAverage(),
					getAxiosEndpoint<Array<TournamentType>>(
					replaceUrlIdParam(endpoints.API_LEAGUE_TOURNAMENTS, id)
					)
				]);

				if (initialLoadIdRef.current !== id) return;
				setTournaments(tournamentsResponse.data);
			} catch (err) {
				console.log(err);
			}
		}

		apiCall();
	}, [params.id, id, loadAverage]);

	const handleTabChange = (tab: LeagueTabType): void => {
		if (tab === leagueTabs.VENUE) {
			loadAverage();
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
