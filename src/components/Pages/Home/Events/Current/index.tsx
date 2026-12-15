'use client';

import endpoints from '@/types/server/endpoints';
import { useState, useEffect } from 'react';
import { getAxiosEndpoint } from '@/hooks/useApi';
import { useTranslations } from 'next-intl';
import { LeagueType } from '@/types/schemas/database/league';
import { AxiosResponse } from 'axios';
import CurrentComponent from '@/components/Pages/Home/Events/Current/List';
import Spinner from '@/components/Spinner';
import '@/app/styles/current_events.css';
import CurrentLeaguesHeader from '@/components/Pages/Home/Events/Current/Header';

const MIN_LOADING_MS = 1000;

const CurrentEvents = ({title}: {title: string}) => {
	const [ currentLeagues, setCurrentLeagues ] = useState<LeagueType[]>([]);
	const [ isLoading, setIsLoading ]           = useState<boolean>(true);
	const t                                     = useTranslations('current-leagues');

	useEffect(() => {
		let active = true;
		const startedAt = Date.now();

		async function apiCallCurrent(): Promise<void> {
			setIsLoading(true);

			try {
				const response: AxiosResponse<LeagueType[]> = await getAxiosEndpoint(
					endpoints.API_LEAGUE_CURRENT
				);
				if (!active) return;
				setCurrentLeagues(response.data);
			} catch (err) {
				if (!active) return;
				console.log(err);
				console.log('Error');
			} finally {
				if (!active) return;
				const remaining = Math.max(0, MIN_LOADING_MS - (Date.now() - startedAt));
				if (remaining > 0) {
					await new Promise<void>((resolve) => setTimeout(resolve, remaining));
				}
				if (active) {
					setIsLoading(false);
				}
			}
		}

		apiCallCurrent();

		return () => {
			active = false;
		};
	}, []);

	return (
		<>
			<main className="mb-20">
				<section
					aria-labelledby="current-leagues-title"
					className="flex w-full flex-col gap-6"
				>
					<header className="section-heading flex mb-2 w-full flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
						<CurrentLeaguesHeader title={title}></CurrentLeaguesHeader>
					</header>
					<div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
						{isLoading ? (
							<Spinner label={t('loading-current-leagues')} />
						) : (
							currentLeagues.map((league, index) => (
								<CurrentComponent key={index} league={league}></CurrentComponent>
							))
						)}
					</div>
				</section>
			</main>
		</>
	);
};

export default CurrentEvents;
