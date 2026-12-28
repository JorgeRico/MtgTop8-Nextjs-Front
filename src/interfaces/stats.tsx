import { StatsCardTotal } from '@/types/schemas/stats';
import { StatsSectionId } from '@/types/constants/website/stats';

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

export interface StatsPanelProps {
	id        : string;
	isLeague? : boolean;
}

export interface StatsPanelDataHeaderProps {
	section?    : StatsSectionResult;
	config      : StatSectionConfig;
	isSelected  : boolean;
	onSelect    : () => void;
}

export interface CardModalState {
	src    : string;
	name   : string;
	num?   : number;
	label? : string;
	accent?: string;
}

export interface StatsPanelDataProps {
	configs: StatSectionConfig[];
}

export interface StatBlockProps {
    section      : StatsSectionResult | undefined;
    config       : StatSectionConfig;
    setCardModal : (cardModal: CardModalState | null) => void;
    hoveredCard? : string | null;
    onHoverCard? : (name: string | null) => void;
}

export type StatsPanelPieProps = StatBlockProps;