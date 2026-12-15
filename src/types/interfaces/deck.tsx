import { CardType } from '@/types/schemas/card';

export interface DeckSectionData {
	id    : string;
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