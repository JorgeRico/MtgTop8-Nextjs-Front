import { cache } from 'react';
import endpoints from '@/types/server/endpoints';
import { replaceUrlIdParam } from '@/hooks/useApi';
import type { Metadata } from 'next';
import LeagueComponent from '@/components/Pages/League';
import { getEntityMetadata } from '@/components/Seo';
import { LeagueType } from '@/types/schemas/database/league';

const getLeague = cache(async (id: string): Promise<LeagueType> => {
	const res = await fetch(replaceUrlIdParam(endpoints.API_LEAGUE_ID, id));
	return res.json();
});

export async function generateMetadata(props: { params: Promise<{locale: string; id: string}>; }): Promise<Metadata> {
	return getEntityMetadata(props, async ({id, t}) => {
		const data = await getLeague(id);

		return {
			url         : `/leagues/${id}`,
			title       : `${t('leagues.title')} | ${data.name}`,
			description : t('leagues.description')
		};
	});
}

export default async function LeaguePage({ params }: { params: Promise<{locale: string; id: string}>; }) {
	const {id} = await params;
	const league = await getLeague(id);

	return <LeagueComponent id={id} initialLeague={league} />;
}