'use client';

import { useTranslations } from 'next-intl';
import Decklist from '@/components/Pages/Tournament/Decklist';
import { DeckPanelProps } from '@/types/schemas/website/interfaces/tournament';

const DeckPanel = ({ cards, error, isLoading, onClose, onExport, player }: DeckPanelProps) => {
	const t = useTranslations('tournaments.detail');

	return (
		<div
			className = "mt-2 rounded-lg bg-surface-container-lowest p-3"
			id        = {`top8-deck-${player.id}`}
		>
			<div className="mb-2 flex items-center justify-between gap-2">
				<span className="min-w-0 truncate font-label-sm text-label-sm uppercase text-on-surface-variant">
					{player.deckName}
				</span>
				<div className="flex items-center gap-2">
					{!isLoading && !error && cards.length > 0 && (
						<button
							aria-label = {t('export_txt')}
							className  = "flex h-8 shrink-0 items-center gap-1.5 rounded bg-surface-container px-2.5 font-label-sm text-label-sm text-on-surface-variant transition-colors hover:text-on-surface"
							onClick    = {onExport}
							type       = "button"
						>
							<span className="material-symbols-outlined text-size-16">
								download
							</span>
							<span className="hidden sm:inline">{t('export_txt')}</span>
						</button>
					)}
					<button
						aria-label = {t('close')}
						className  = "flex h-8 w-8 shrink-0 items-center justify-center rounded bg-surface-container text-on-surface-variant transition-colors hover:text-on-surface"
						onClick    = {onClose}
						type       = "button"
					>
						<span className="material-symbols-outlined text-size-18">
							close
						</span>
					</button>
				</div>
			</div>

			{isLoading && (
				<div className="p-6 text-center font-body text-sm text-on-surface-variant">
					{t('loading_decklist')}
				</div>
			)}

			{!isLoading && error && (
				<div className="p-6 text-center font-body text-sm text-on-surface-variant">
					{t('no_decklist')}
				</div>
			)}

			{!isLoading && !error && cards.length > 0 && <Decklist cards={cards} />}

			{!isLoading && !error && cards.length === 0 && (
				<div className="p-6 text-center font-body text-sm text-on-surface-variant">
					{t('no_decklist')}
				</div>
			)}
		</div>
	);
};

export default DeckPanel;