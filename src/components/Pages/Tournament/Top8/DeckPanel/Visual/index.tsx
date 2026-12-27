'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { CardType } from '@/types/schemas/card';
import { CardModalState } from '@/interfaces/stats';
import { STATS_SECTION_ACCENTS, StatsSectionId } from '@/types/constants/website/stats';
import statsTypes from '@/types/constants/server/stats-types';
import StatsPanelModal from '@/components/Pages/Stats/Data/Modal';

interface VisualDecklistProps {
	cards: CardType[];
}

type GroupId = StatsSectionId;

interface CardGroup {
	id    : GroupId;
	label : string;
	cards : CardType[];
}

const groupOrder: Array<{ id: StatsSectionId; labelKey: string; cardType?: string }> = [
	{ id: 'planeswalkers', labelKey: 'Planeswalkers', cardType: statsTypes.PLANESWALKER },
	{ id: 'creatures', labelKey: 'Creatures', cardType: statsTypes.CREATURE },
	{ id: 'instants', labelKey: 'Instants', cardType: statsTypes.INSTANT },
	{ id: 'sorceries', labelKey: 'Sorceries', cardType: statsTypes.SORCERY },
	{ id: 'artifacts', labelKey: 'Artifacts', cardType: statsTypes.ARTIFACT },
	{ id: 'enchantments', labelKey: 'Enchantments', cardType: statsTypes.ENCHANTMENT },
	{ id: 'lands', labelKey: 'Lands', cardType: statsTypes.LAND },
	{ id: 'sideboard', labelKey: 'Sideboard' }
];

const VisualDecklist = ({ cards }: VisualDecklistProps) => {
	const t      = useTranslations('deck');
	const [cardModal, setCardModal] = useState<CardModalState | null>(null);

	const groups = useMemo<CardGroup[]>(() => groupOrder
		.map(({ id, labelKey, cardType }) => ({
			id,
			label: t(labelKey),
			cards: cards
				.filter((card) => cardType
					? card.board === statsTypes.MD && card.cardType === cardType
					: card.board === statsTypes.SB)
				.sort((a, b) => b.num - a.num || a.name.localeCompare(b.name))
		}))
		.filter((group) => group.cards.length > 0), [cards, t]);

	const mainboardGroups = groups.filter((group) => group.id !== 'sideboard');
	const sideboardGroup  = groups.find((group) => group.id === 'sideboard');

	const openCard = (card: CardType, group: CardGroup) => {
		if (!card.imgUrl) return;
		setCardModal({
			src    : card.imgUrl,
			name   : card.name,
			num    : card.num,
			label  : group.label,
			accent : STATS_SECTION_ACCENTS[group.id]
		});
	};

	const renderCard = (card: CardType, group: CardGroup, index: number) => (
		<div key={`${group.id}-${card.id}-${index}`} className="flex flex-col items-center gap-1.5">
			<div className="relative w-full max-w-card-image">
				<span className="absolute left-1.5 top-1.5 z-10 rounded-md bg-surface-base/85 px-1.5 py-0.5 font-stat-mono text-size-11 font-bold text-mana-white">
					{card.num}x
				</span>
				{card.imgUrl ? (
					<button
						data-card-preview-trigger="true"
						className="block w-full overflow-hidden rounded-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
						onClick={() => openCard(card, group)}
						title={card.name}
						type="button"
					>
						<img
							alt={card.name}
							className="aspect-card w-full rounded-lg object-cover shadow-md"
							loading="lazy"
							src={card.imgUrl}
						/>
					</button>
				) : (
					<div
						className="flex aspect-card w-full items-center justify-center rounded-lg bg-surface-container p-2 text-center font-body-sm text-body-sm text-mana-black"
						title={card.name}
					>
						{card.name}
					</div>
				)}
			</div>
		</div>
	);

	return (
		<div className="flex flex-col gap-5">
			{mainboardGroups.length > 0 && (
				<section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
					<div className="flex flex-col gap-4 p-4">
						{mainboardGroups.map((group) => (
							<div key={group.id} className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
								{group.cards.map((card, index) => renderCard(card, group, index))}
							</div>
						))}
					</div>
				</section>
			)}

			{sideboardGroup && (
				<section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
					<header className="flex items-center justify-between border-b border-outline-variant/15 bg-primary-container/20 px-4 py-2.5">
						<h3 className="flex items-center gap-2 font-headline-sm text-headline-sm text-mana-white">
							<span className={`h-2 w-2 rounded-full ${STATS_SECTION_ACCENTS[sideboardGroup.id]}`} />
							{sideboardGroup.label}
						</h3>
						<span className="rounded-full bg-surface-elevated px-2 py-0.5 font-label-sm text-label-sm text-mana-black">
							{sideboardGroup.cards.reduce((sum, card) => sum + card.num, 0)}
						</span>
					</header>

					<div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
						{sideboardGroup.cards.map((card, index) => renderCard(card, sideboardGroup, index))}
					</div>
				</section>
			)}

			<StatsPanelModal cardModal={cardModal} setCardModal={setCardModal} />
		</div>
	);
};

export default VisualDecklist;
