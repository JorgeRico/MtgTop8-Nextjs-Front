'use client';

import { useTranslations } from 'next-intl';
import Spinner from '@/components/Spinner';
import PlayerRow from '@/components/Pages/Tournament/Top8/PlayerRow';
import { PlayersListProps } from '@/types/schemas/website/interfaces/tournament';

const PlayersList = ({ actions, deck, hasLoaded, isLoading, players }: PlayersListProps) => {
	const t = useTranslations('tournaments.detail');

	return (
		<>
			<div className="flex items-center justify-between">
				<h2 className="font-headline-md text-headline-md text-mana-white tracking-tight">
					{t('top8')}
				</h2>
				{!isLoading && (
					<span className="text-xs text-mana-blue font-bold">
						{players.length} {t('players')}
					</span>
				)}
			</div>

			<div className="flex flex-col gap-space-sm">
				{isLoading ? (
					<div className="flex min-h-48 items-center justify-center">
						<Spinner label={t('loading_top8')} />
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