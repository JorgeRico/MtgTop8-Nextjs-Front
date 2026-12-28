'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Decklist from '@/components/Pages/Tournament/Decklist';
import VisualDecklist from '@/components/Pages/Tournament/Top8/DeckPanel/Visual';
import { DeckPanelProps } from '@/interfaces/tournament';
import CloseIcon from '@/components/Icons/Close';
import Download from '@/components/Icons/Download';
import AutoStories from '@/components/Icons/AutoStories';
import ViewColumn from '@/components/Icons/ViewColumn';

type DeckViewMode = 'text' | 'visual';

const DeckPanel = ({ cards, error, isLoading, onClose, onExport, player }: DeckPanelProps) => {
	const t = useTranslations('tournaments.detail');
	const [viewMode, setViewMode] = useState<DeckViewMode>('text');

	return (
		<div
			className = "mt-2 rounded-lg bg-surface-container-lowest px-5 pt-4 pb-10"
			id        = {`top8-deck-${player.id}`}
		>
			<div className="mb-2 flex items-center justify-between gap-2">
				<span className="min-w-0 truncate text-xs sm:text-base font-bold uppercase text-gold mt-3 mb-4 ml-3">
					{player.deckName}
				</span>
				<div className="flex flex-wrap items-center justify-end gap-2">
					{!isLoading && !error && cards.length > 0 && (
						<div
							role="group"
							aria-label={t('view_mode')}
							className="flex shrink-0 items-center rounded-md bg-surface-container p-0.5"
						>
							{(['text', 'visual'] as const).map((mode) => (
								<button
									aria-label   = {t(mode === 'text' ? 'view_text' : 'view_visual')}
									aria-pressed = {viewMode === mode}
									className    = {`flex h-7 items-center justify-center rounded px-2 sm:px-2.5 font-label-sm text-label-sm transition-colors ${
										viewMode === mode
											? 'bg-surface-elevated font-bold text-gold'
											: 'text-mana-black hover:text-on-surface'
									}`}
									key         = {mode}
									onClick     = {() => setViewMode(mode)}
									type        = "button"
								>
									{mode === 'text' ? (
										<AutoStories className="size-4 sm:hidden" />
									) : (
										<ViewColumn className="size-4 sm:hidden" />
									)}
									<span className="hidden sm:inline">
										{t(mode === 'text' ? 'view_text' : 'view_visual')}
									</span>
								</button>
							))}
						</div>
					)}
					{!isLoading && !error && cards.length > 0 && (
						<button
							aria-label = {t('export_txt')}
							className  = "flex h-8 shrink-0 items-center gap-1.5 rounded text-gold bg-surface-container px-2.5 font-label-sm text-label-sm transition-colors hover:text-on-surface"
							onClick    = {onExport}
							type       = "button"
						>
							<Download className="text-gold"></Download>
							<span className="hidden sm:inline text-gold">{t('export_txt')}</span>
						</button>
					)}
					<button
						aria-label = {t('close')}
						className  = "flex h-8 w-8 shrink-0 items-center justify-center rounded bg-surface-container text-gold transition-colors hover:text-on-surface"
						onClick    = {onClose}
						type       = "button"
					>
						<CloseIcon className="size-5 shrink-0" />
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

			{!isLoading && !error && cards.length > 0 && (
				viewMode === 'text' ? <Decklist cards={cards} /> : <VisualDecklist cards={cards} />
			)}

			{!isLoading && !error && cards.length === 0 && (
				<div className="p-6 text-center font-body text-sm text-on-surface-variant">
					{t('no_decklist')}
				</div>
			)}
		</div>
	);
};

export default DeckPanel;