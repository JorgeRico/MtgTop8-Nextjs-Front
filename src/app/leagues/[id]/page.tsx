import endpoints from '@/types/server/endpoints';
import {replaceUrlIdParam} from '@/hooks/useApi';
import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import LeagueComponent from '@/components/League';
import {seo_tags} from '@/components/Seo';
import {baseUrl} from '@/types/server/baseUrl';
import {
  AveragePlayersLeague,
  LeagueType
} from '@/types/schemas/database/league';
import {TournamentType} from '@/types/schemas/database/tournament';
import {cache} from 'react';

interface MetadataProps {
  params: Promise<{locale: string; id: string}>;
}

const getLeague = cache(async (id: string): Promise<LeagueType> => {
  const res = await fetch(replaceUrlIdParam(endpoints.API_LEAGUE_ID, id));
  return res.json();
});

export async function generateMetadata({
  params
}: MetadataProps): Promise<Metadata> {
  const {locale, id} = await params;
  const t = await getTranslations({locale, namespace: 'seo-tags'});

  const data = await getLeague(id);
  const url = `${baseUrl}/leagues/${id}`;
  const title = `${t('leagues.title')} | ${data.name}`;
  const description = t('leagues.description');

  return seo_tags(title, description, url);
}

interface PageProps {
  params: Promise<{locale: string; id: string}>;
}

export default async function LeaguePage({params}: PageProps) {
  const {id} = await params;

  const [league, averageRes, tournamentsRes] = await Promise.all([
    getLeague(id),
    fetch(replaceUrlIdParam(endpoints.API_LEAGUE_ID_AVERAGE, id)),
    fetch(replaceUrlIdParam(endpoints.API_LEAGUE_TOURNAMENTS, id))
  ]);

  const average: AveragePlayersLeague = await averageRes.json();
  const tournaments: TournamentType[] = await tournamentsRes.json();

  return (
    <main>
      <LeagueComponent
        id={id}
        initialLeague={league}
        initialAverage={average.average}
        initialTournaments={tournaments}
      />
    </main>
  );
}
