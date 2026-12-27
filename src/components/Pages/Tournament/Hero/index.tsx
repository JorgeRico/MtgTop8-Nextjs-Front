'use client';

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
            description = {
                <>
                    Fase regular inaugural disputada al{' '}
                    <strong className="font-semibold text-on-surface">
                        Sabadell Gaming Hub
                    </strong>
                    . Convocatòria d'alt nivell amb representació dels millors pilots de
                    Catalunya.
                </>
            }
            shareTitle  = {title}
            title       = {title}
        />
	);
};

export default TournamentDetailHero;
