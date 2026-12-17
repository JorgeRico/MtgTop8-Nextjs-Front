'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { LeagueVenueTournamentProps } from '@/interfaces/league';
import TournamentItem from '@/components/Pages/League/Tournaments/Item';
import ButtonSpinner from '@/components/Icons/ButtonSpinner';
import { placeholderItems } from '@/fakeData/fakeTournaments';

const LeagueVenueTournaments = ({ tournaments }: LeagueVenueTournamentProps) => {
	const t = useTranslations('league.detail');
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const timeoutId = window.setTimeout(() => {
			setIsLoading(false);
		}, 1500);

		return () => window.clearTimeout(timeoutId);
	}, []);

	return (
		<>
			<div className="lg:col-span-6 bg-surface-card rounded-xl p-space-md flex flex-col gap-space-sm">
				<div className="flex items-center justify-between mb-2 px-2">
					<h2 className="font-headline-md text-headline-md text-mana-white tracking-tight">
						{t('venue_schedule')}
					</h2>
					<span aria-busy={isLoading} className="flex items-center text-xs text-mana-blue font-bold">
						{isLoading ? (
							<span className="spinner flex items-center gap-2">
								<ButtonSpinner className="size-4" />
                                {t('stages_lowercase')}
							</span>
						) : (
							<>{tournaments.length} {t('stages_lowercase')}</>
						)}
					</span>
				</div>

				<div className="flex flex-col gap-space-sm">
					{isLoading ? (
						<div className="flex flex-col gap-space-sm blink blured">
							{placeholderItems.map((item, index) => (
                                <TournamentItem
                                    id         = {index}
                                    tournament = {item}
                                    isFake     = {true}
                                    key        = {index}
                                />
							))}
						</div>
					) : (
						<>
							{tournaments.map((item, index) => (
                                <TournamentItem
                                    id         = {tournaments.length - index}
                                    tournament = {item}
                                    isFake     = {false}
                                    key        = {index}
                                />
							))}
						</>
					)}
				</div>
			</div>
		</>
	);
};

export default LeagueVenueTournaments;
