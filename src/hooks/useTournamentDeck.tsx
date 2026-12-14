'use client';

import { useRef, useState } from 'react';
import { getAxiosEndpoint, replaceUrlIdParam } from '@/hooks/useApi';
import endpoints from '@/types/server/endpoints';
import { CardType } from '@/types/schemas/database/card';
import { PlayerType } from '@/types/schemas/database/player';

export interface UseTournamentDeckResult {
	cards     : CardType[];
	closeDeck : () => void;
	error     : boolean;
	isLoading : boolean;
	openDeck  : (player: PlayerType) => Promise<void>;
	selected  : PlayerType | null;
}

const useTournamentDeck = (): UseTournamentDeckResult => {
	const [ selected, setSelected ]   = useState<PlayerType | null>(null);
	const [ cards, setCards ]         = useState<CardType[]>([]);
	const [ isLoading, setIsLoading ] = useState(false);
	const [ error, setError ]         = useState(false);
	const requestRef                  = useRef(0);
	const deckCache                   = useRef<Map<number, CardType[]>>(new Map());

	const closeDeck = (): void => {
		requestRef.current += 1;
		setSelected(null);
		setCards([]);
		setIsLoading(false);
		setError(false);
	};

	const openDeck = async (player: PlayerType): Promise<void> => {
		if (selected?.id === player.id) {
			closeDeck();
			return;
		}

		const request = requestRef.current + 1;
		requestRef.current = request;

		setSelected(player);
		setError(false);

		if (!player.idDeck) {
			setCards([]);
			setIsLoading(false);
			setError(true);
			return;
		}

		const cachedCards = deckCache.current.get(player.idDeck);
		if (cachedCards) {
			setCards(cachedCards);
			setIsLoading(false);
			return;
		}

		setCards([]);
		setIsLoading(true);

		try {
			const response = await getAxiosEndpoint<CardType[]>(
				replaceUrlIdParam(endpoints.API_DECK_CARDS, player.idDeck.toString())
			);

			if (request !== requestRef.current) return;

			deckCache.current.set(player.idDeck, response.data);
			setCards(response.data);
		} catch (err) {
			if (request !== requestRef.current) return;
			console.log(err);
			setError(true);
		} finally {
			if (request === requestRef.current) setIsLoading(false);
		}
	};

	return {cards, closeDeck, error, isLoading, openDeck, selected};
};

export default useTournamentDeck;