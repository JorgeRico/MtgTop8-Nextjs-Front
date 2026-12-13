'use client';

import Hero from '@/components/Hero';
import {HeroInfoBadge} from '@/components/Hero/Info';
import {getFormat} from '@/hooks/useCommon';
import {TournamentType} from '@/types/schemas/database/tournament';

interface TournamentDetailHeroProps {
  currentId: string;
  format: string;
  title: string;
  tournament: TournamentType;
}

const TournamentDetailHero = ({
  currentId,
  title,
  tournament
}: TournamentDetailHeroProps) => {
  const badges: HeroInfoBadge[] = [
    {
      key: 'sanctioned',
      label: `Sanctioned ${getFormat(tournament.format)}`,
      leading: (
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
      ),
      tone: 'primary'
    },
    {key: 'rel', label: 'Competitive REL', tone: 'secondary'},
    {
      key: 'event-id',
      label: `EVENT ID: #${currentId}`,
      mono: true,
      tone: 'surface'
    },
    {
      key: 'season',
      label: `Temporada ${tournament.year}`,
      tone: 'muted'
    }
  ];

  return (
    <Hero
      badges={badges}
      description={
        <>
          Fase regular inaugural disputada al{' '}
          <strong className="font-semibold text-on-surface">
            Sabadell Gaming Hub
          </strong>
          . Convocatòria d'alt nivell amb representació dels millors pilots de
          Catalunya.
        </>
      }
      title={title}
    />
  );
};

export default TournamentDetailHero;
