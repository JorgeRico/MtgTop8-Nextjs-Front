import { cache } from 'react';
import endpoints from '@/types/server/endpoints';
import { replaceUrlIdParam } from '@/hooks/useApi';
import type { Metadata } from 'next';
import { getEntityMetadata } from '@/components/Seo';
import { TournamentType } from '@/types/schemas/database/tournament';
import TournamentDetail from '@/components/Pages/Tournament';

const getTournament = cache(async (id: string): Promise<TournamentType> => {
	const res = await fetch(replaceUrlIdParam(endpoints.API_TOURNAMENT_DATA, id));
	return res.json();
});

export async function generateMetadata(props: { params: Promise<{locale: string; id: string}>; }): Promise<Metadata> {
	return getEntityMetadata(props, async ({id, t}) => {
		const data = await getTournament(id);

		return {
			url         : `/tournaments/${id}`,
			title       : `${t('tournaments.title')} | ${data.name} - ${data.date}`,
			description : t('tournaments.description')
		};
	});
}

export default async function TournamentPage({ params }: { params: Promise<{locale: string; id: string}>; }) {
	const {id} = await params;
	const tournament = await getTournament(id);

	return <TournamentDetail currentId={id} tournament={tournament} />;
}