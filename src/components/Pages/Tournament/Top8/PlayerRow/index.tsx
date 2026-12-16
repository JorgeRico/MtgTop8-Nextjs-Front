'use client';

import DeckPanel from '@/components/Pages/Tournament/Top8/DeckPanel';
import ExpandLess from '@/components/Icons/ExpandLess';
import ExpandMore from '@/components/Icons/ExpandMore';
import { PlayerRowProps } from '@/interfaces/tournament';

const PlayerRow = ({actions, deck, index, isOpen, player}: PlayerRowProps) => {
	return (
		<>
			<button
				aria-controls = {`top8-deck-${player.id}`}
				aria-expanded = {isOpen}
				className     = "group flex w-full items-center justify-between gap-space-sm rounded bg-surface-base p-3 text-left transition-colors hover:bg-surface-elevated"
				onClick       = {() => actions.onToggle(player)}
				type          = "button"
			>
				<div className="flex items-center gap-2.5 min-w-0">
					<span className="px-2 py-0.5 rounded bg-surface-elevated text-mana-white font-label-sm text-label-sm uppercase font-bold shrink-0">
						#{player.position || index + 1}
					</span>
					<div className="min-w-0">
						<span className="block font-label-lg text-label-lg text-mana-white truncate">
							{player.name}
						</span>
						<span className="block text-body-sm text-mana-black truncate">
							{player.deckName}
						</span>
					</div>
				</div>
				{isOpen ? (
					<ExpandLess className="text-size-18 text-mana-black transition-colors group-hover:text-primary shrink-0 w-6.25" />
				) : (
					<ExpandMore className="text-size-18 text-mana-black transition-colors group-hover:text-primary shrink-0 w-6.25" />
				)}
			</button>

			{isOpen && (
				<DeckPanel
					cards     = {deck.cards}
					error     = {deck.error}
					isLoading = {deck.isLoading}
					onClose   = {actions.onClose}
					onExport  = {() => actions.onExport(player, deck.cards)}
					player    = {player}
				/>
			)}
		</>
	);
};

export default PlayerRow;