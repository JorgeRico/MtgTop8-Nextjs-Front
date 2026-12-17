'use client';

import { endpoints } from "@/endpoints";
import { useState, useEffect } from 'react';
import { getAxiosEndpoint } from '@/hooks/useApi';
import { LeagueType } from '@/types/schemas/league';
import { AxiosResponse } from 'axios';
import CurrentComponent from '@/components/Pages/Home/Events/Current/List';
import CurrentLeaguesHeader from '@/components/Pages/Home/Events/Current/Header';
import { fakeCurrentLeagues } from '@/fakeData/fakeLeagues';

const MIN_LOADING_MS = 1000;

const CurrentEvents = ({title}: {title: string}) => {
	const [ currentLeagues, setCurrentLeagues ] = useState<LeagueType[]>([]);
	const [ isLoading, setIsLoading ]           = useState<boolean>(true);
	const [ hasMounted, setHasMounted ]         = useState<boolean>(false);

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
					setHasMounted(true);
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
						{hasMounted
							? currentLeagues.map((league) => (
								<CurrentComponent key={league.id} league={league} />
							))
							: isLoading
							? fakeCurrentLeagues.map((league) => (
								<CurrentComponent
									key={league.id}
									league={league}
									isBlured
								/>
							))
							: null
						}
					</div>
				</section>
			</main>
		</>
	);
};

export default CurrentEvents;
