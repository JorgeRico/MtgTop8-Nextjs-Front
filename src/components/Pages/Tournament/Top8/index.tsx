'use client';

import { useMemo } from 'react';
import ChampionSummary from '@/components/Pages/Tournament/Top8/ChampionSummary';
import PlayersList from '@/components/Pages/Tournament/Top8/PlayersList';
import useDeckExport from '@/hooks/useDeckExport';
import useTournamentDeck from '@/hooks/useTournamentDeck';
import { TournamentTop8Props } from '@/types/schemas/website/interfaces/tournament';

const TournamentTop8 = ({ hasLoaded, isLoading, players, tournament }: TournamentTop8Props) => {
	const top8           = useMemo(() => [...players].sort((a, b) => a.position - b.position).slice(0, 8), [players]);
	const champion       = top8[0];
	const deck           = useTournamentDeck();
	const exportDecklist = useDeckExport();
	const isDeckOpen     = deck.selected !== null;

	return (
		<div className={`flex flex-col transition-all duration-700 ease-in-out lg:flex-row ${
				isDeckOpen ? 'gap-0' : 'gap-space-lg'
			}`}
		>
			<div className={`flex shrink-0 flex-col justify-between gap-space-md overflow-hidden rounded-xl bg-surface-card transition-all duration-700 ease-in-out ${
				isDeckOpen
					? 'pointer-events-none max-h-0 -translate-y-2 p-0 opacity-0 lg:max-h-none lg:w-0 lg:-translate-x-4'
					: 'max-h-[40rem] translate-y-0 p-space-md opacity-100 md:p-space-lg lg:w-1/3'
				}`}
			>
				<ChampionSummary
					champion   = {champion}
					hasLoaded  = {hasLoaded}
					isLoading  = {isLoading}
					tournament = {tournament}
				/>
			</div>

			<div className="flex min-w-0 flex-1 flex-col gap-space-sm rounded-xl bg-surface-card p-space-md transition-all duration-700 ease-in-out">
				<PlayersList
					actions = {{
						onClose  : deck.closeDeck,
						onExport : exportDecklist,
						onToggle : (player) => { void deck.openDeck(player); }
					}}
					deck = {{
						cards     : deck.cards,
						error     : deck.error,
						isLoading : deck.isLoading,
						selected  : deck.selected
					}}
					hasLoaded = {hasLoaded}
					isLoading = {isLoading}
					players   = {top8}
				/>
			</div>
		</div>
	);
};

export default TournamentTop8;