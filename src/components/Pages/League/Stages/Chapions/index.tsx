import { useTranslations } from 'next-intl';
import { LeagueChampionsListProps } from '@/interfaces/league';
import LeagueChampionItem from '@/components/Pages/League/Stages/Chapions/Item';
import CheckCircle from '@/components/Icons/CheckCircle';
import Groups from '@/components/Icons/Groups';
import CalendarMonthIcon from '@/components/Icons/CalendarMonth';

const LeagueChampions = ({ champions, isLoading }: LeagueChampionsListProps) => {
	const t = useTranslations('league.detail');

	if (isLoading) {
		return (
			<div className="bg-surface-card rounded-xl p-space-lg flex items-center gap-3 text-body-md text-mana-black blink blured" aria-busy="true">
				<div className="h-4 w-4 rounded-full bg-surface-container shrink-0" />
				<div className="h-4 w-40 rounded bg-surface-container" />
			</div>
		);
	}

	return (
		<div className="grid grid-cols-1 gap-space-md w-full">
			{champions.map((champion, index) => (
				<div
					className="pb-3 bg-surface-card rounded-xl p-space-md transition-all flex flex-col justify-between gap-space-md relative overflow-hidden"
					key={`${champion.tournamentDate}-${champion.playerName}-${index}`}
				>
					<div className="flex flex-col gap-space-xs">
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-space-xs">
                                <span className="px-2 uppercase font-bold">
                                    {t('stage')} {champions.length - index}
                                </span>
                                <span>•</span>
								<span className="px-2 flex items-center gap-1">
									<CalendarMonthIcon />
									{champion.tournamentDate}
								</span>
								<span>•</span>
								<span className="px-2 flex items-center gap-1">
									<Groups />
									{champion.numPlayers}
								</span>
							</div>
							<span className="px-2 py-0.5 rounded-full bg-surface-base text-mana-black font-label-sm text-label-sm flex items-center gap-1">
								<CheckCircle />
								{t('completed')}
							</span>
						</div>
						<LeagueChampionItem
							champion = {{name: champion.playerName, deck: champion.deckName}}
							isLoading = {false}
						/>
					</div>
				</div>
			))}
		</div>
	);
};

export default LeagueChampions;
