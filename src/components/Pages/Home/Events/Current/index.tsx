'use client';

import { endpoints } from "@/endpoints";
import { useEffect, useRef, useState } from 'react';
import { getAxiosEndpoint } from '@/hooks/useApi';
import { LeagueType } from '@/types/schemas/league';
import CurrentComponent from '@/components/Pages/Home/Events/Current/List';
import CurrentLeaguesHeader from '@/components/Pages/Home/Events/Current/Header';
import { fakeCurrentLeagues } from '@/fakeData/fakeLeagues';
import { MIN_LOADING_MS } from '@/types/schemas/stats';

const CurrentEvents = ({title}: {title: string}) => {
	const [ currentLeagues, setCurrentLeagues ] = useState<LeagueType[]>([]);
	const [ isLoading, setIsLoading ]           = useState<boolean>(true);
	const [ hasMounted, setHasMounted ]         = useState<boolean>(false);
	const requestRef                            = useRef<Promise<LeagueType[]> | null>(null);

	useEffect(() => {
		let active = true;
		const startedAt = Date.now();

		async function apiCallCurrent(): Promise<void> {
			setIsLoading(true);

			try {
				if (!requestRef.current) {
					requestRef.current = getAxiosEndpoint<LeagueType[]>(endpoints.API_LEAGUE_CURRENT).then(
						(response) => response.data
					);
				}

				const data = await requestRef.current;

				if (!active) return;
				setCurrentLeagues(data);
			} catch (err) {
				requestRef.current = null;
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
			<main>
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
