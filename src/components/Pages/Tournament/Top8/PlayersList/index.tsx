'use client';

import { useTranslations } from 'next-intl';
import PlayerRow from '@/components/Pages/Tournament/Top8/PlayerRow';
import { PlayersListProps } from '@/interfaces/tournament';

const PlayersList = ({ actions, deck, hasLoaded, isLoading, players }: PlayersListProps) => {
	const t = useTranslations('tournaments.detail');

	return (
		<>
			<div className="flex items-center justify-between mb-2">
				<h2 className="font-headline-md text-headline-md text-gold tracking-tight">
					{t('top8')}
				</h2>
				{!isLoading && (
					<span className="text-xs text-gold font-bold">
						{players.length} {t('players')}
					</span>
				)}
			</div>

			<div className="flex flex-col gap-space-sm">
				{isLoading ? (
					<div className="flex flex-col gap-space-sm blink blured" aria-busy="true">
						{Array.from({ length: 8 }).map((_, index) => (
							<div
								key={index}
								className="flex items-center justify-between gap-space-sm rounded bg-surface-base p-3"
							>
								<div className="flex min-w-0 items-center gap-2.5">
									<div className="h-5 w-8 shrink-0 rounded bg-surface-container" />
									<div className="flex flex-col gap-1.5">
										<div className="h-4 w-32 rounded bg-surface-container" />
										<div className="h-3 w-24 rounded bg-surface-container" />
									</div>
								</div>
								<div className="h-4 w-4 shrink-0 rounded bg-surface-container" />
							</div>
						))}
					</div>
				) : (
					<>
						{players.map((player, index) => (
							<PlayerRow
								actions = {actions}
								deck    = {deck}
								index   = {index}
								isOpen  = {deck.selected?.id === player.id}
								key     = {player.id}
								player  = {player}
							/>
						))}

						{hasLoaded && players.length === 0 && (
							<div className="p-3 rounded bg-surface-base text-body-sm text-mana-black">
								{t('no_players')}
							</div>
						)}
					</>
				)}
			</div>
		</>
	);
};

export default PlayersList;