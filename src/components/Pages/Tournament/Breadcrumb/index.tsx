'use client';

import { useTranslations } from 'next-intl';
import { endpoints } from "@/endpoints";
import { TournamentDetailProps } from '@/interfaces/tournament';
import Breadcrumb from '@/components/Layout/Breadcrumb';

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
                        label: tHeader('breadcrumb.league')
                    },
					{
						href: `${endpoints.HTTP_LEAGUE}${tournament.idLeague}`,
						label: `${tournament.leagueName} ${tournament.year}`
					},
					{
                        label: `${tournament.name} · ${tournament.date}`
                    }
				]}
			/>
		</main>
	);
};

export default TournamentBreadcrumb;