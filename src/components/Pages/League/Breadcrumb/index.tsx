'use client';

import { useTranslations } from 'next-intl';
import Breadcrumb from '@/components/Layout/Breadcrumb';
import { LeagueDetailProps } from '@/types/schemas/website/league';

const LeagueBreadcrumb = ({league}: LeagueDetailProps) => {
	const tHeader = useTranslations('header');
    const year    = league.year || '';
	
	return (
		<main>
			<Breadcrumb
				ariaLabel = {tHeader('breadcrumb.league')}
                items     = {[
                    {
                        href  : '/', 
                        icon  : 'home', 
                        label : tHeader('breadcrumb.home')
                    },
                    {
                        label: tHeader('breadcrumb.league')
                    },
                    {
                        label: `${league.name} ${year}`
                    }
                ]}
			/>
		</main>
	);
};

export default LeagueBreadcrumb;