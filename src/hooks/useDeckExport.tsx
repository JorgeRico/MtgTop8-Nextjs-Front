'use client';

import { useTranslations } from 'next-intl';
import { statsTypes } from '@/types/server/stats-types';
import { CardType } from '@/types/schemas/database/card';
import { PlayerType } from '@/types/schemas/database/player';

export type DeckExporter = (player: PlayerType, cards: CardType[]) => void;

const slugify = (value: string): string =>
	value
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');

const useDeckExport = (): DeckExporter => {
	const t     = useTranslations('tournaments.detail');
	const tDeck = useTranslations('deck');

	return (player: PlayerType, cards: CardType[]): void => {
		const mainboard      = cards.filter((card) => card.board === statsTypes.MD);
		const sideboard      = cards.filter((card) => card.board === statsTypes.SB);
		const mainboardCount = mainboard.reduce((sum, card) => sum + card.num, 0);
		const sideboardCount = sideboard.reduce((sum, card) => sum + card.num, 0);
		const lines = [
			`${t('deck')}: ${player.deckName}`,
			`${t('player')}: ${player.name}`,
			'',
			`${tDeck('Maindeck')} (${mainboardCount})`,
			...mainboard.map((card) => `${card.num} ${card.name}`)
		];

		if (sideboard.length > 0) {
			lines.push(
				'',
				`${tDeck('Sideboard')} (${sideboardCount})`,
				...sideboard.map((card) => `${card.num} ${card.name}`)
			);
		}

		const blob = new Blob([lines.join('\n')], {
			type: 'text/plain;charset=utf-8'
		});
		const url     = URL.createObjectURL(blob);
		const link    = document.createElement('a');
		link.href     = url;
		link.download = `${slugify(player.name)}-${slugify(player.deckName) || 'decklist'}.txt`;
		document.body.appendChild(link);
		link.click();
		link.remove();
		URL.revokeObjectURL(url);
	};
};

export default useDeckExport;