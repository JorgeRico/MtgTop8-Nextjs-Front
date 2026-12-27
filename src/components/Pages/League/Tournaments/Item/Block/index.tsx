'use client';

import { useTranslations } from 'next-intl';
import { TournamentProps } from '@/interfaces/tournament';
import ArrowForward from '@/components/Icons/ArrowForward';
import ButtonSpinner from '@/components/Icons/ButtonSpinner';

const ItemTournament = ({ id, tournament, isNavigating = false }: TournamentProps) => {
	const t = useTranslations('league.detail');

	return (
		<>
			<div className="flex items-center gap-2.5 min-w-0">
				<span className="px-2 py-0.5 rounded bg-surface-elevated text-mana-white font-label-sm text-label-sm uppercase font-bold shrink-0">
					{t('stage')} {id}
				</span>
				<div className="min-w-0">
					<span className="block text-body-sm text-mana-black">
						{tournament.name} • {tournament.date} • {tournament.players} {t('players')}
					</span>
				</div>
			</div>
			{isNavigating ? (
				<ButtonSpinner className="size-6 shrink-0" />
			) : (
				<ArrowForward></ArrowForward>
			)}
		</>
	);
};

export default ItemTournament;