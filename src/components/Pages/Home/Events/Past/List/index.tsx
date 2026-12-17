'use client';

import {useTranslations} from 'next-intl';
import {LeagueType} from '@/types/schemas/league';
import {useRouter} from 'next/navigation';
import {useAssetPath} from '@/hooks/useCommon';
import {PastLeaguesComponentProps} from '@/interfaces/league';
import {WithBlured} from '@/types/constants/league';

export default function PastLeagues({
  leagues,
  isBlured = false
}: WithBlured<PastLeaguesComponentProps>) {
  const t = useTranslations('past-leagues');
  const {assetPath} = useAssetPath('home');
  const router = useRouter();

  const handlOnClick = (league: LeagueType) => {
    router.push('/leagues/' + league.id);
  };

  return (
    <main className="archive-page px-0.5 pt-0.5">
      <section
        className="past-leagues flex w-full flex-col gap-6"
        aria-labelledby="past-leagues-title"
      >
        <div
          className="league-stack flex w-full flex-col gap-2"
          aria-live="polite"
        >
          {leagues.map((league) => (
            <article
              className={`league-card mb-1.5 flex min-h-league-card w-full items-center justify-between rounded-xl bg-surface-card px-5 py-2.5 shadow-hairline ${isBlured ? 'blink blured' : ''}`}
              key={league.id}
            >
              <div className="league-summary flex min-w-0 items-center gap-4">
                <span
                  className="medal-icon flex size-12 shrink-0 items-center justify-center rounded-lg bg-surface-container"
                  aria-hidden="true"
                >
                  <img
                    className="block"
                    src={`${assetPath}/badge.png`}
                    alt=""
                  />
                </span>
                <div className="league-copy min-w-0">
                  <h2 className="pt-0.5 font-jakarta-semibold text-size-18 font-semibold leading-6 text-mana-white">
                    {league.name} {league.year}
                  </h2>
                  <div className="winner-row flex items-center gap-2 font-inter-bold text-size-11 font-bold leading-14 tracking-0-55 whitespace-nowrap text-mana-black">
                    <span className="dot winner font-inter-regular text-size-16 font-normal leading-6 tracking-normal">
                      •
                    </span>
                    <span className="winner text-primary">
                      {t('Winner')}: {'league.winner'}
                    </span>
                  </div>
                  <div className="league-meta flex items-center gap-4 pt-1 font-inter-regular text-size-12 font-normal leading-4 whitespace-nowrap text-mana-black">
                    <span>
                      {'league.tournaments'} {t('Tournaments')}
                    </span>
                    <span>
                      {'league.competitors'} {t('Competitors')}
                    </span>
                    <span className="text-mana-green">{t('Completed')}</span>
                  </div>
                </div>
              </div>

              <div className="card-actions flex shrink-0 items-center gap-2">
                <button
                  className="secondary-action flex cursor-pointer items-center gap-1 rounded-lg border border-goldenrod bg-surface-container px-3.5 py-2 font-inter-semibold text-size-12 font-semibold leading-4 tracking-0-24 whitespace-nowrap text-mana-white transition-all duration-150 ease-contact hover:-translate-y-px hover:brightness-112 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  disabled={isBlured}
                  type="button"
                  onClick={() => handlOnClick(league)}
                >
                  <img
                    className="block shrink-0"
                    src={`${assetPath}/list.png`}
                    alt=""
                  />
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
