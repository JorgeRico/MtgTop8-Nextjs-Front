'use client';

import { useTranslations } from 'next-intl';
import Hero from '@/components/Layout/Hero';
import { HeroInfoBadge } from '@/interfaces/utils/badge';
import { getFormat } from '@/hooks/useCommon';
import { TournamentType } from '@/types/schemas/tournament';

interface TournamentDetailHeroProps {
	currentId  : string;
	title      : string;
	tournament : TournamentType;
}

const TournamentDetailHero = ({ currentId, title, tournament }: TournamentDetailHeroProps) => {
	const t = useTranslations('tournaments');

	const badges: HeroInfoBadge[] = [
		{
			key     : 'sanctioned',
			label   : `${getFormat(tournament.format)}`,
			tone    : 'gold'
		},
		{
			key   : 'rel',
			label : 'Competitive REL',
			tone  : 'secondary'
		},
		{
			key   : 'season',
			label : `Temporada ${tournament.year}`,
			tone  : 'muted'
		},
        {
			key   : 'event-id',
			label : `EVENT ID: #${currentId}`,
			mono  : true,
			tone  : 'muted'
		}
	];

	return (
        <Hero
            badges      = {badges}
            description = {t.rich('hero.description', {
                strong: (chunks) => <strong className="font-semibold text-on-surface">{chunks}</strong>
            })}
            shareTitle  = {title}
            title       = {title}
        />
	);
};

export default TournamentDetailHero;
