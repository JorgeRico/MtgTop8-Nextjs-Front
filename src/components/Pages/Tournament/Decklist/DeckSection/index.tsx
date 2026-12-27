'use client';

import { DeckSectionProps } from '@/interfaces/deck';
import { STATS_SECTION_ACCENTS } from '@/types/constants/website/stats';

const DeckSection = ({section, onCardClick}: DeckSectionProps) => {
	const total   = section.cards.reduce((sum, card) => sum + card.num, 0);
	const accent  = STATS_SECTION_ACCENTS[section.id];

	return (
		<section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
			<header className="flex items-center justify-between border-b border-outline-variant/15 bg-primary-container/20 px-5 py-3">
				<h3 className="flex items-center gap-2 font-headline-sm text-headline-sm text-mana-white">
					<span className={`h-2 w-2 rounded-full ${accent}`} />
					{section.label}
				</h3>
				<span className="rounded-full bg-surface-elevated px-2 py-0.5 font-label-sm text-label-sm text-mana-black">
					{total}
				</span>
			</header>

			<div className="mt-5 mb-3 divide-y divide-outline-variant/10">
				{section.cards.map((card, index) => (
					<div
						className = "mb-1 flex items-center gap-3 px-5 transition-colors hover:bg-surface-container-low"
						key       = {`${section.id}-${card.id}-${index}`}
					>
                        <span className="shrink-0 font-label-lg text-label-lg text-mana-black">
							{card.num}
						</span>
						{card.imgUrl ? (
							<button
								className = "px-0 py-1 min-w-0 flex-1 truncate text-left font-label-lg text-label-lg text-mana-white underline-offset-2 transition-colors hover:text-mana-blue hover:underline"
								onClick   = {() => onCardClick(card)}
								title     = {card.name}
								type      = "button"
							>
								{card.name}
							</button>
						) : (
							<span className="min-w-0 flex-1 truncate font-label-lg text-label-lg text-mana-white">
								{card.name}
							</span>
						)}
						
					</div>
				))}
			</div>
		</section>
	);
};

export default DeckSection;