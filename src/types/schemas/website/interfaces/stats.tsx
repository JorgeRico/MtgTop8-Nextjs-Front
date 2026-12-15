import { StatsCardTotal } from '@/types/schemas/database/stats';
import { StatsSectionId } from '@/types/schemas/website/constants/stats';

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