import { CardType } from '@/types/schemas/database/card';
import { TournamentType } from '@/types/schemas/database/tournament';
import { PlayerType } from '@/types/schemas/database/player';

export const tournamentTabs = {
	TOP8  : 'top8',
	STATS : 'stats'
} as const;

export type TournamentTabType = (typeof tournamentTabs)[keyof typeof tournamentTabs];

export interface TournamentTabsProps {
	active    : TournamentTabType;
	setActive : (tab: TournamentTabType) => void;
}

export interface TournamentDetailProps {
	id                : string;
	initialTournament : TournamentType;
}

export interface TournamentTop8Props {
	hasLoaded  : boolean;
	isLoading  : boolean;
	players    : PlayerType[];
	tournament : TournamentType;
}

export interface Top8DeckState {
	cards     : CardType[];
	error     : boolean;
	isLoading : boolean;
	selected  : PlayerType | null;
}

export interface Top8DeckActions {
	onClose  : () => void;
	onExport : (player: PlayerType, cards: CardType[]) => void;
	onToggle : (player: PlayerType) => void;
}

export interface ChampionSummaryProps {
	champion?  : PlayerType;
	hasLoaded  : boolean;
	isLoading  : boolean;
	tournament : TournamentType;
}

export interface PlayersListProps {
	actions   : Top8DeckActions;
	deck      : Top8DeckState;
	hasLoaded : boolean;
	isLoading : boolean;
	players   : PlayerType[];
}

export interface PlayerRowProps {
	actions : Top8DeckActions;
	deck    : Top8DeckState;
	index   : number;
	isOpen  : boolean;
	player  : PlayerType;
}

export interface DeckPanelProps {
	cards     : CardType[];
	error     : boolean;
	isLoading : boolean;
	onClose   : () => void;
	onExport  : () => void;
	player    : PlayerType;
}