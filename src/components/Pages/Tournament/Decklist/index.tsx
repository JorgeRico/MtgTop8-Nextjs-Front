'use client';

import statsTypes from '@/types/server/stats-types';
import Sideboard from '@/components/Pages/Tournament/Decklist/Sideboard';
import Mainboard from '@/components/Pages/Tournament/Decklist/Mainboard';
import { DecklistProps } from '@/types/schemas/website/interfaces/deck';

const Decklist = ({cards}: DecklistProps) => {
	const mainboard = cards.filter((card) => card.board === statsTypes.MD);
	const sideboard = cards.filter((card) => card.board === statsTypes.SB);

	return (
		<>
			<div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:items-start">
				<Mainboard cards = {mainboard} />
				<Sideboard cards = {sideboard} />
			</div>
		</>
	);
};

export default Decklist;