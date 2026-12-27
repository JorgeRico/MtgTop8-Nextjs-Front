import { CardType } from '@/types/schemas/card';
import type { StatsSectionId } from '@/types/constants/website/stats';

export interface DeckSectionData {
	id    : StatsSectionId;
	label : string;
	cards : CardType[];
}

export interface DeckSectionProps {
	section     : DeckSectionData;
	onCardClick : (card: CardType) => void;
}

export interface DecklistProps {
	cards: CardType[];
}