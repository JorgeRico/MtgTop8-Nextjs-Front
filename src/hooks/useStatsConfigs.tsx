'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { endpoints } from "@/endpoints";
import { StatSectionConfig } from '@/interfaces/stats';
import { STATS_SECTION_ACCENTS, statsSchema, StatsSectionId } from '@/types/constants/website/stats';

const buildEndpoint = ( id: string, section: StatsSectionId, isLeague: boolean ): string => {
	if (statsSchema.isCardTypeSection(section)) {
		const endpoint = isLeague ? endpoints.API_LEAGUE_CARD_STATS : endpoints.API_TOURNAMENT_CARD_STATS;
		return endpoint.replace('{id}', id).replace('{cardType}', statsSchema.CARD_TYPE_OPTIONS[section]);
	}

	const endpoint = isLeague ? endpoints.API_LEAGUE_STATS : endpoints.API_TOURNAMENT_STATS;
	return endpoint.replace('{id}', id).replace('{option}', statsSchema.STATS_OPTIONS[section]);
};

const useStatsConfigs = ( id: string, isLeague: boolean ): StatSectionConfig[] => {
	const tStats = useTranslations('stats');

	return useMemo<StatSectionConfig[]>(
		() => [
			{
				id       : 'top-cards',
				label    : tStats('Top Cards'),
				accent   : STATS_SECTION_ACCENTS['top-cards'],
				endpoint : buildEndpoint(id, 'top-cards', isLeague)
			},
			{
				id       : 'mainboard',
				label    : tStats('Top Mainboard Cards'),
				accent   : STATS_SECTION_ACCENTS.mainboard,
				endpoint : buildEndpoint(id, 'mainboard', isLeague)
			},
			{
				id       : 'sideboard',
				label    : tStats('Top Sideboard Cards'),
				accent   : STATS_SECTION_ACCENTS.sideboard,
				endpoint : buildEndpoint(id, 'sideboard', isLeague)
			},
			{
				id       : 'artifacts',
				label    : tStats('Top Artifacts'),
				accent   : STATS_SECTION_ACCENTS.artifacts,
				endpoint : buildEndpoint(id, 'artifacts', isLeague)
			},
			{
				id       : 'sorceries',
				label    : tStats('Top Sorceries'),
				accent   : STATS_SECTION_ACCENTS.sorceries,
				endpoint : buildEndpoint(id, 'sorceries', isLeague)
			},
			{
				id       : 'enchantments',
				label    : tStats('Top Enchantments'),
				accent   : STATS_SECTION_ACCENTS.enchantments,
				endpoint : buildEndpoint(id, 'enchantments', isLeague)
			},
			{
				id       : 'planeswalkers',
				label    : tStats('Top Planeswalkers'),
				accent   : STATS_SECTION_ACCENTS.planeswalkers,
				endpoint : buildEndpoint(id, 'planeswalkers', isLeague)
			},
			{
				id       : 'lands',
				label    : tStats('Top Lands'),
				accent   : STATS_SECTION_ACCENTS.lands,
				endpoint : buildEndpoint(id, 'lands', isLeague)
			},
			{
				id       : 'creatures',
				label    : tStats('Top Creatures'),
				accent   : STATS_SECTION_ACCENTS.creatures,
				endpoint : buildEndpoint(id, 'creatures', isLeague)
			},
			{
				id       : 'instants',
				label    : tStats('Top Instants'),
				accent   : STATS_SECTION_ACCENTS.instants,
				endpoint : buildEndpoint(id, 'instants', isLeague)
			}
		],
		[id, isLeague, tStats]
	);
};

export default useStatsConfigs;
