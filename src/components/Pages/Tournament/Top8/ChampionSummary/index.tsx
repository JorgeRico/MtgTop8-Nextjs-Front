'use client';

import { useTranslations } from 'next-intl';
import CalendarMonthIcon from '@/components/Icons/CalendarMonth';
import GroupIcon from '@/components/Icons/Group';
import TrophyIcon from '@/components/Icons/Trophy';
import { ChampionSummaryProps } from '@/interfaces/tournament';
import EmojiEvents from '@/components/Icons/EmojiEvents';

const ChampionSummary = ({ champion, hasLoaded, isLoading, tournament }: ChampionSummaryProps) => {
	const t = useTranslations('tournaments.detail');

	return (
		<div className="flex flex-col gap-space-sm">
			<div className="mb-2 flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase">
				<TrophyIcon className="size-4 text-gold" />
				<span className="text-gold">{t('top8_label')}</span>
			</div>

			{isLoading ? (
				<div className="flex flex-col gap-space-sm blink blured" aria-busy="true">
					<div className="flex items-center gap-3 pt-1">
						<span className="h-11 w-11 shrink-0 rounded-full bg-surface-container" />
						<div className="flex flex-1 flex-col gap-2">
							<div className="h-3 w-20 rounded bg-surface-container" />
							<div className="h-5 w-36 rounded bg-surface-container" />
							<div className="h-3 w-28 rounded bg-surface-container" />
						</div>
					</div>
					<div className="mt-4 flex flex-col gap-2">
						<div className="h-4 w-32 rounded bg-surface-container" />
						<div className="h-4 w-24 rounded bg-surface-container" />
					</div>
				</div>
			) : champion ? (
				<>
					<div className="flex items-center gap-3 pt-1">
						<span className="mt-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-container/40 text-gold">
							<EmojiEvents></EmojiEvents>
						</span>
						<div className="min-w-0">
							<span className="mb-3 block text-body-sm text-mana-black">
								{t('champion')}
							</span>
							<span className="mb-1 block truncate font-headline-md text-headline-md text-mana-white">
								{champion.name}
							</span>
							<span className="block truncate text-body-sm text-gold font-bold">
								{champion.deckName}
							</span>
						</div>
					</div>

					<div className="mt-4 flex flex-col gap-2 text-body-sm">
						<div className="flex items-center gap-2 mb-1">
							<CalendarMonthIcon className="icon-18 text-mana-blue" />
                                <span className="text-mana-white">{tournament.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <GroupIcon className="icon-18 text-mana-green" />
                            <span className="text-mana-white">
                                {tournament.players} {t('players')}
                            </span>
                        </div>
					</div>
				</>
			) : hasLoaded ? (
				<div className="p-3 rounded bg-surface-base text-body-sm text-mana-black">
					{t('no_players')}
				</div>
			) : null}
		</div>
	);
};

export default ChampionSummary;
