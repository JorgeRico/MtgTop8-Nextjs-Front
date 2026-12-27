import statsTypes from '@/types/constants/server/stats-types';

export type StatsOptionId      = 'top-cards' | 'mainboard' | 'sideboard';
export type CardTypeId         = | 'artifacts' | 'sorceries' | 'enchantments' | 'planeswalkers' | 'lands' | 'creatures' | 'instants';
export type StatsSectionId     = StatsOptionId | CardTypeId;

export const STATS_SECTION_ACCENTS: Record<StatsSectionId, string> = {
	'top-cards'   : 'bg-primary',
	mainboard     : 'bg-emerald-500',
	sideboard     : 'bg-mana-blue',
	artifacts     : 'bg-arcane-gold',
	sorceries     : 'bg-primary',
	enchantments  : 'bg-tertiary',
	planeswalkers : 'bg-mana-blue',
	lands         : 'bg-emerald-500',
	creatures     : 'bg-mana-green',
	instants      : 'bg-primary-container'
};

export const isCardTypeSection = ( section: StatsSectionId ): section is CardTypeId => Object.prototype.hasOwnProperty.call(CARD_TYPE_OPTIONS, section);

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

export const statsSchema = {
	STATS_OPTIONS,
	CARD_TYPE_OPTIONS,
	isCardTypeSection
};

export type Stat = {
    label: string;
    value: string;
};