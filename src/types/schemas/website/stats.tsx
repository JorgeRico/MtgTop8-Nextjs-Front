import statsTypes from '@/types/server/stats-types';
import { StatsCardTotal } from '@/types/schemas/database/stats';

export type StatsOptionId = 'top-cards' | 'mainboard' | 'sideboard';

export type CardTypeId =
	| 'artifacts'
	| 'sorceries'
	| 'enchantments'
	| 'planeswalkers'
	| 'lands'
	| 'creatures'
	| 'instants';

export type StatsSectionId = StatsOptionId | CardTypeId;

export const STATS_OPTIONS: Record<StatsOptionId, string> = {
	'top-cards' : statsTypes.TOP,
	mainboard   : statsTypes.MAINBOARD,
	sideboard   : statsTypes.SIDEBOARD
};

export const CARD_TYPE_OPTIONS: Record<CardTypeId, string> = {
	artifacts     : statsTypes.ARTIFACT,
	sorceries     : statsTypes.SORCERY,
	enchantments  : statsTypes.ENCHANTMENT,
	planeswalkers : statsTypes.PLANESWALKER,
	lands         : statsTypes.LAND,
	creatures     : statsTypes.CREATURE,
	instants      : statsTypes.INSTANT
};

export const isCardTypeSection = ( section: StatsSectionId ): section is CardTypeId => Object.prototype.hasOwnProperty.call(CARD_TYPE_OPTIONS, section);

export interface StatSectionConfig {
	id       : StatsSectionId;
	label    : string;
	accent   : string;
	endpoint : string;
}

export interface StatsSectionResult {
	items     : StatsCardTotal[];
	hasError  : boolean;
	isLoading : boolean;
}

const statsSchema = {
	STATS_OPTIONS,
	CARD_TYPE_OPTIONS,
	isCardTypeSection
};

export default statsSchema;

export interface StatsPanelProps {
	id        : string;
	isLeague? : boolean;
}

export interface StatsPanelDataHeaderProps {
	section? : StatsSectionResult;
	config   : StatSectionConfig;
}

export interface CardModalState {
	src  : string;
	name : string;
}

export interface StatsPanelDataProps {
	configs: StatSectionConfig[];
}