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
			<div className="flex w-full flex-col gap-space-md" aria-busy="true">
				{[0, 1, 2].map((index) => (
					<div
						key={index}
						className="bg-surface-card rounded-xl p-space-md flex flex-col gap-space-md blink blured"
					>
						<div className="flex items-center justify-between gap-2">
							<div className="flex items-center gap-2">
								<div className="h-3 w-20 rounded bg-surface-container" />
								<div className="h-3 w-24 rounded bg-surface-container" />
								<div className="h-3 w-10 rounded bg-surface-container" />
							</div>
							<div className="h-4 w-20 rounded-full bg-surface-container" />
						</div>
						<div className="flex items-center gap-3">
							<div className="h-10 w-10 rounded-full bg-surface-container" />
							<div className="flex flex-col gap-2">
								<div className="h-4 w-32 rounded bg-surface-container" />
								<div className="h-3 w-24 rounded bg-surface-container" />
							</div>
						</div>
					</div>
				))}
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
						<div className="flex flex-wrap items-center justify-between gap-2">
							<div className="flex flex-wrap items-center gap-1 sm:gap-space-xs">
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
