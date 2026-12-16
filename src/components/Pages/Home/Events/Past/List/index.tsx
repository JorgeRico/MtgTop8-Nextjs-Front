'use client';

import { useTranslations } from 'next-intl';
import { LeagueType } from '@/types/schemas/league';
import { useRouter } from 'next/navigation';
import useAssetPath from '@/hooks/useAssetPath';
import { PastLeaguesComponentProps } from '@/types/interfaces/league';

type PastLeaguesProps = PastLeaguesComponentProps & {
	isBlured?: boolean;
};

export default function PastLeagues({leagues, isBlured = false}: PastLeaguesProps) {
	const t             = useTranslations('past-leagues');
	const { assetPath } = useAssetPath('home');
	const router        = useRouter();

	const handlOnClick = (league: LeagueType) => {
		router.push('/leagues/' + league.id);
	};

	return (
		<main className="archive-page">
			<section className="past-leagues" aria-labelledby="past-leagues-title">
				<div className="league-stack" aria-live="polite">
					{leagues.map((league) => (
						<article className={`league-card bg-surface-card mb-1.5 ${isBlured ? 'blink blured' : ''}`} key={league.id}>
							<div className="league-summary">
								<span className="medal-icon" aria-hidden="true">
									<img src={`${assetPath}/badge.png`} alt="" />
								</span>
								<div className="league-copy">
									<h2>{league.name}</h2>
									<div className="winner-row">
										<span className="dot winner">•</span>
										<span className="winner">
											{t('Winner')}: {'league.winner'}
										</span>
									</div>
									<div className="league-meta">
										<span>
											{'league.tournaments'} {t('Tournaments')}
										</span>
										<span>
											{'league.competitors'} {t('Competitors')}
										</span>
										<span className="completed">{t('Completed')}</span>
									</div>
								</div>
							</div>

							<div className="card-actions">
								<button
									className = "secondary-action cursor-pointer"
									disabled  = {isBlured}
									type      = "button"
									onClick   = {() => handlOnClick(league)}
								>
									<img src={`${assetPath}/list.png`} alt="" />
									{t('Tournaments')}
								</button>
							</div>
						</article>
					))}
				</div>
			</section>
		</main>
	);
}
