'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { TournamentListProps } from '@/interfaces/tournament';
import { endpoints } from '@/endpoints';
import ItemTournament from '@/components/Pages/League/Tournaments/Item/Block';
import { MIN_LOADING_MS } from '@/types/schemas/stats';

const TournamentItem = ({ id, tournament, isFake }: TournamentListProps) => {
	const router                            = useRouter();
	const navigationTimeoutRef              = useRef<number | null>(null);
	const [ isNavigating, setIsNavigating ] = useState(false);

	useEffect(
		() => () => {
			if (navigationTimeoutRef.current !== null) {
				window.clearTimeout(navigationTimeoutRef.current);
			}
		},
		[]
	);

	const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();

		if (isNavigating) {
			return;
		}

		setIsNavigating(true);
		navigationTimeoutRef.current = window.setTimeout(() => {
			router.push(`${endpoints.HTTP_TOURNAMENT}${tournament.id}`);
			navigationTimeoutRef.current = null;
		}, MIN_LOADING_MS);
	};

	return (
		<>
			{isFake ? (
				<div className="group p-5 mb-1 flex items-center justify-between gap-space-sm rounded bg-surface-base">
					<ItemTournament id={id} tournament={tournament}></ItemTournament>
				</div>
			) : (
				<Link
					aria-busy = {isNavigating}
					className = "group py-4 px-3 mb-1 flex items-center justify-between gap-space-sm rounded bg-surface-base transition-colors hover:bg-surface-elevated"
					href      = {`${endpoints.HTTP_TOURNAMENT}${tournament.id}`}
					onClick   = {handleClick}
				>
					<ItemTournament
						id           = {id}
						tournament   = {tournament}
						isNavigating = {isNavigating}
					></ItemTournament>
				</Link>
			)}
		</>
	);
};

export default TournamentItem;
