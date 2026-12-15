import { useTranslations } from 'next-intl';
import QueryStatsIcon from '@/components/Icons/QueryStats';
import { LeagueStagesProps } from '@/types/schemas/website/interfaces/league';
import LeagueChampions from '@/components/Pages/League/Stages/Chapions';

const LeagueStages = ({ tournaments, champions, isLoading }: LeagueStagesProps) => {
	const t = useTranslations('league.detail');

	if (tournaments.length === 0) {
		return (
			<div className="bg-surface-card rounded-xl p-space-lg text-body-md text-mana-black flex items-center gap-2">
				<span className="material-symbols-outlined text-size-18">info</span>
				<span>{t('no_tournaments')}</span>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-space-lg">
			<section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
				<header className="flex flex-col gap-2 border-b border-outline-variant/15 bg-surface-container-low/40 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3">
						<QueryStatsIcon className="size-6 shrink-0 text-primary" />
						<div>
							<h2 className="font-headline-md text-headline-md text-mana-white">
								{t('circuit_stages')}
							</h2>
							<p className="font-body-sm text-body-sm text-mana-black">
								{t('circuit_stages_desc')}
							</p>
						</div>
					</div>
				</header>
			</section>

			<LeagueChampions tournaments={tournaments} champions={champions} isLoading={isLoading} />
		</div>
	);
};

export default LeagueStages;