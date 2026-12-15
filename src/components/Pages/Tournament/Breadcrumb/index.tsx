'use client';

import { useTranslations } from 'next-intl';
import endpoints from '@/types/server/endpoints';
import { TournamentType } from '@/types/schemas/database/tournament';
import Breadcrumb from '@/components/Layout/Breadcrumb';

interface TournamentDetailProps {
	currentId  : string;
	tournament : TournamentType;
}

const TournamentBreadcrumb = ({currentId, tournament}: TournamentDetailProps) => {
	const tHeader  = useTranslations('header');
	
	return (
		<main>
			<Breadcrumb
				ariaLabel = {tHeader('breadcrumb.tournament')}
				items     = {[
					{
                        href: '/', 
                        icon: 'home', 
                        label: tHeader('breadcrumb.home')
                    },
					{
                        href: endpoints.HTTP_LEAGUE, 
                        label: tHeader('breadcrumb.league')
                    },
					{
						href: `${endpoints.HTTP_LEAGUE}${tournament.idLeague}`,
						label: `${tournament.leagueName} ${tournament.year}`
					},
					{
                        label: `${tournament.name} (Event #${currentId})`
                    }
				]}
			/>
		</main>
	);
};

export default TournamentBreadcrumb;