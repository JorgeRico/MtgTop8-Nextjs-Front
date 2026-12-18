import { useTranslations } from 'next-intl';
import { LeagueStagesHeaderProps, LeagueStagesProps } from '@/interfaces/league';
import LeagueChampionItem from '@/components/Pages/League/Stages/Chapions/Item';
import { toTimestamp } from '@/hooks/useLeague';
import CheckCircle from '@/components/Icons/CheckCircle';
import Groups from '@/components/Icons/Groups';
import CalendarMonthIcon from '@/components/Icons/CalendarMonth';

const LeagueStages = ({ tournaments, champions, isLoading }: LeagueStagesProps) => {
	const t = useTranslations('league.detail');

    const orderedTournaments = tournaments
		.map((item, originalIndex) => ({item, stage: tournaments.length - originalIndex}))
		.sort(
			(a, b) =>
				toTimestamp(b.item.date) - toTimestamp(a.item.date) || b.stage - a.stage
		);

    const Header = ({item, stage}: LeagueStagesHeaderProps) => {
        return (
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                    <span className="px-2 uppercase font-bold">
                        {t('stage')} {stage}
                    </span>
                    <span>•</span>
                    <span className="px-2 flex items-center gap-1">
                        <CalendarMonthIcon />
                        {item.date}
                    </span>
                    <span>•</span>
                    <span className="px-2 flex items-center gap-1">
                        <Groups></Groups>
                        {item.players}
                    </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-surface-base text-mana-black font-label-sm text-label-sm flex items-center gap-1">
                    <CheckCircle></CheckCircle>
                    {t('completed')}
                </span>
            </div>
        )
    }

	return (
        <div className="grid grid-cols-1 gap-space-md w-full">
            {orderedTournaments.map(({item, stage}) => {
                const champion = champions[item.id];

                return (
                    <div
                        aria-busy={isLoading}
                        className={`pb-3 bg-surface-card rounded-xl p-space-md transition-all flex flex-col justify-between gap-space-md relative overflow-hidden ${isLoading ? 'blink blured' : ''}`}
                        key={item.id}
                    >
                        <div className="flex flex-col gap-space-xs">
                            <Header item={item} stage={stage}></Header>
                            <LeagueChampionItem champion={champion} isLoading={isLoading} />
                        </div>
                    </div>
                );
            })}
        </div>
	);
};

export default LeagueStages;