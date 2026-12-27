'use client';

import { useTranslations } from 'next-intl';
import { LeagueStagesProps } from '@/interfaces/league';
import LeagueChampions from '@/components/Pages/League/Stages/Chapions';
import useLeagueChampions from '@/hooks/useLeagueChampions';

const LeagueStages = ({ id }: LeagueStagesProps) => {
	const t = useTranslations('league.detail');
	const {champions, isLoading, hasError} = useLeagueChampions(id);

	if (!isLoading && (hasError || champions.length === 0)) {
		return (
			<div className="bg-surface-card rounded-xl p-space-lg text-body-md text-mana-black flex items-center gap-2">
				<span className="material-symbols-outlined text-size-18">info</span>
				<span>{t('no_tournaments')}</span>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-space-lg">
			<LeagueChampions champions={champions} isLoading={isLoading} />
		</div>
	);
};

export default LeagueStages;
