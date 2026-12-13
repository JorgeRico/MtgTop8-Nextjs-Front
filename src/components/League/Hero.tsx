'use client';

import Hero from '@/components/Hero';
import {HeroInfoBadge} from '@/components/Hero/Info';
import {useTranslations} from 'next-intl';

interface LeagueHeroProps {
  leagueName: string;
  year: string;
  format: string;
  location: string | null;
  locationName: string;
  classification: string;
  isCurrent: boolean;
  numPlayers: number;
  numStages: number;
  avgPlayers: number;
}

const LeagueHero = ({
  leagueName,
  year,
  format,
  location,
  locationName,
  classification,
  isCurrent
}: LeagueHeroProps) => {
  const t = useTranslations('league.detail');
  const tLeague = useTranslations('league');
  const venue = locationName || location;

  const badges: HeroInfoBadge[] = [
    {
      key: 'status',
      label: isCurrent ? t('active_circuit') : t('archived_league'),
      leading: (
        <span
          className={`h-1.5 w-1.5 rounded-full bg-primary ${isCurrent ? 'animate-pulse' : ''}`}
        />
      ),
      tone: 'primary'
    },
    {key: 'format', label: format, tone: 'secondary'},
    {key: 'season', label: `${t('season')} ${year}`, tone: 'surface'},
    ...(venue ? [{key: 'venue', label: venue, tone: 'muted' as const}] : []),
    ...(classification
      ? [
          {
            key: 'classification',
            label: classification,
            mono: true,
            tone: 'muted' as const
          }
        ]
      : [])
  ];

  return (
    <Hero
      badges={badges}
      description={tLeague('Description')}
      title={leagueName}
      titleSuffix={
        <span className="font-mono text-size-11 font-label tracking-wider text-on-surface-variant/70">
          #{leagueId(leagueName)}nsnsns
        </span>
      }
    />
  );
};

const leagueId = (name: string): string => {
  const slug = name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return slug;
};

export default LeagueHero;
