import { useTranslations } from 'next-intl';
import { LeagueStagesProps } from '@/types/schemas/website/interfaces/league';
import LeagueChampionItem from '@/components/Pages/League/Stages/Chapions/Item';
import { toTimestamp } from '@/hooks/useLeague';

const LeagueStages = ({ tournaments, champions, isLoading }: LeagueStagesProps) => {
	const t = useTranslations('league.detail');

    const orderedTournaments = tournaments
		.map((item, originalIndex) => ({item, stage: originalIndex + 1}))
		.sort(
			(a, b) =>
				toTimestamp(b.item.date) - toTimestamp(a.item.date) || b.stage - a.stage
		);

	return (
        <div className="grid grid-cols-1 gap-space-md w-full">
            {orderedTournaments.map(({item, stage}) => {
                const champion = champions[item.id];

                return (
                    <div
                        className="bg-surface-card rounded-xl p-space-md transition-all flex flex-col justify-between gap-space-md relative overflow-hidden"
                        key={item.id}
                    >
                        <div className="flex flex-col gap-space-xs">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-space-xs">
                                    <span className="px-2 py-0.5 rounded bg-surface-elevated text-mana-white font-label-sm text-label-sm uppercase font-bold">
                                        {t('stage')} {stage}
                                    </span>
                                    <span className="text-mana-black font-body-sm">
                                        {item.date}
                                    </span>
                                </div>
                                <span className="px-2 py-0.5 rounded-full bg-surface-base text-mana-black font-label-sm text-label-sm flex items-center gap-1">
                                    <span className="material-symbols-outlined text-size-14 text-mana-green">
                                        check_circle
                                    </span>
                                    {t('completed')}
                                </span>
                            </div>

                            <div className="mt-2 flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-space-sm mt-1 px-2 text-body-sm text-mana-black">
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-size-16">
                                                groups
                                            </span>
                                            {item.players} {t('players')}
                                        </span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-size-16">
                                                timer
                                            </span>
                                            {item.leagueName}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <LeagueChampionItem champion={champion} isLoading={isLoading} />
                        </div>
                    </div>
                );
            })}
        </div>
	);
};

export default LeagueStages;