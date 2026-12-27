import { CardType } from '@/types/schemas/card';
import { TournamentType } from '@/types/schemas/tournament';
import { PlayerType } from '@/types/schemas/player';
import { TournamentTabType } from "@/types/constants/website/tournament"

export interface TournamentTabsProps {
	active    : TournamentTabType;
	setActive : (tab: TournamentTabType) => void;
}

export interface TournamentDetailProps {
	tournament : TournamentType;
}

export interface TournamentDetailWithIdProps {
	currentId  : string;
	tournament : TournamentType;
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

export interface TournamentListProps {
    id         : number;
    tournament : TournamentReduced | TournamentType;
    isFake     : boolean;
}

export interface TournamentProps {
    id           : number;
    tournament   : TournamentReduced | TournamentType;
    isNavigating?: boolean;
}

export interface TournamentReduced {
    id      : string;
    name    : string;
    date    : string;
    players : number;
}