import { Format } from '@/fakeData/fakeDecklistData';
import type { ChangeEvent } from 'react';

export interface DecklistCompetitorDetailsProps {
	format           : Format;
	onFieldChange    : (e: ChangeEvent<HTMLInputElement>) => void;
	onFormatChange   : (format: Format) => void;
	onPlayerIdChange : (value: string) => void;
	playerId         : string;
	values           : PdfType;
}

export interface DecklistPlatformIntegrationProps {
	onLoadSample : () => void;
	onReset      : () => void;
}

export interface DeckEditorProps {
	isMainboardValid : boolean;
	isSideboardValid : boolean;
	mainboard        : string;
	mainboardCount   : number;
	onChange         : (e: ChangeEvent<HTMLTextAreaElement>) => void;
	sideboard        : string;
	sideboardCount   : number;
}

export interface DecklistExportPanelProps {
	deckName         : string;
	errorMessage     : string;
	event            : string;
	format           : Format;
	fullName         : string;
	isMainboardValid : boolean;
	isSideboardValid : boolean;
	mainboardCount   : number;
	onCopyPlaintext  : () => void;
	playerId         : string;
	showButton       : boolean;
	showError        : boolean;
	sideboardCount   : number;
}

export interface PdfItemType {
	name     : string;
	surname  : string;
	deckName : string;
	event    : string;
};

export interface PdfValuesType {
	height      : number;
	width       : number;
	rightColumn : number;
	leftColumn  : number;
};

export interface PdfCardType {
	num  : string;
	card : string;
};

export interface PdfType {
	name      : string;
	surname   : string;
	deckName  : string;
	event     : string;
	mainboard : string;
	sideboard : string;
};