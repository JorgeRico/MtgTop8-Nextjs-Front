import { useTranslations } from 'next-intl';
import { LeagueType } from '@/types/schemas/league';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import ButtonSpinner from '@/components/Icons/ButtonSpinner';
import { LeagueDetailProps } from '@/interfaces/league';
import { WithBlured } from '@/types/constants/website/league';
import { useAssetPath } from '@/hooks/useCommon';

const CurrentComponent = ({league, isBlured = false}: WithBlured<LeagueDetailProps>) => {
	const t                            = useTranslations('league');
	const router                       = useRouter();
	const { assetPath }                = useAssetPath('home');
	const [isPending, startTransition] = useTransition();

	const handlOnClick = (league: LeagueType) => {
		startTransition(() => {
			router.push('/leagues/' + league.id);
		});
	};

	return (
		<article className={`relative flex min-h-233 min-w-0 flex-col justify-between rounded-xl bg-surface-card p-6 shadow-card-soft transition-transform duration-200 ${isBlured ? 'blink blured' : ''}`}>
			<div className="flex w-full flex-col gap-4">
				<div className="flex w-full items-start justify-between gap-3 mb-2">
					<div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-container">
						<img alt="" src={`${assetPath}/medal.png`} />
					</div>

					<div className="flex flex-wrap items-center justify-end gap-1.5">
						<span className="rounded-full bg-surface-container px-2 py-0.5 font-inter-bold text-size-11 leading-14 tracking-0-55 text-slate-400">
							{t('Format')}: <span className="text-white">{t('Legacy')}</span>
						</span>
						<span className="rounded-full bg-emerald-500-20 px-2 py-0.5 font-inter-bold text-size-11 leading-14 tracking-0-55 text-emerald-500">
							{t('Active')}
						</span>
					</div>
				</div>

				<div className="flex w-full flex-col gap-1 px-1 mb-4">
					<h3 className="font-jakarta-semibold text-lg leading-6 text-slate-50 mb-1">
						{league.name} {league.year}
					</h3>
                    <div className="flex min-w-0 items-center gap-3 mb-1">
						<span className="truncate font-inter-semibold text-size-11 leading-14 tracking-0-55 text-gold">
							{league.locationName}
						</span>
						<span className="font-inter-regular text-base leading-6 text-slate-400">
							•
						</span>
						<span className="truncate font-inter-bold text-size-11 leading-14 tracking-0-55 text-slate-400">
							{t('Monthly Event')}
						</span>
					</div>
					<p className="font-inter-regular text-xs leading-4 text-slate-400">
						{t('Description')}
					</p>
				</div>

                <div className="flex w-full items-center justify-between gap-4">
                    <div className="min-w-0">
                        <p className="font-inter-bold text-size-11 leading-14 tracking-0-55 text-slate-400 mb-2">
                            {t('Stage')}
                        </p>
                        <p className="truncate font-inter-semibold text-sm leading-5 tracking-0-14 text-slate-50">
                            Last: {league.lastTournamentDate}
                        </p>
                    </div>
                    <button
                        aria-busy = {isPending}
                        className = "group cursor-pointer flex shrink-0 items-center gap-1 rounded-lg border border-darkgray/50 bg-primary-container/90 px-4 py-2 font-bold text-sm leading-5 tracking-0-14 text-white hover:border-0 disabled:opacity-80"
                        disabled  = {isPending || isBlured}
                        onClick   = {() => handlOnClick(league)}
                        type      = "button"
                    >
                        {isPending ? <ButtonSpinner /> : t('View league')}
                    </button>
                </div>
            </div>
		</article>
	);
};

export default CurrentComponent;
