'use client';

import {useTranslations} from 'next-intl';
import CalendarMonthIcon from '@/components/Icons/CalendarMonth';
import GroupIcon from '@/components/Icons/Group';
import TrophyIcon from '@/components/Icons/Trophy';
import Spinner from '@/components/Spinner';
import {ChampionSummaryProps} from '@/types/schemas/website/tournament';

const ChampionSummary = ({
  champion,
  hasLoaded,
  isLoading,
  tournament
}: ChampionSummaryProps) => {
  const t = useTranslations('tournaments.detail');

  return (
    <div className="flex flex-col gap-space-sm">
      <div className="flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase">
        <TrophyIcon className="size-[16px]" />
        <span>{t('top8_label')}</span>
      </div>

      {isLoading ? (
        <div className="flex min-h-32 items-center justify-center">
          <Spinner label={t('loading_top8')} />
        </div>
      ) : champion ? (
        <>
          <div className="flex items-center gap-3 pt-1">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-container/20 text-primary">
              <span className="material-symbols-outlined text-size-22">
                emoji_events
              </span>
            </span>
            <div className="min-w-0">
              <span className="block text-body-sm text-mana-black">
                {t('champion')}
              </span>
              <span className="block truncate font-headline-md text-headline-md text-mana-white">
                {champion.name}
              </span>
              <span className="block truncate text-body-sm text-mana-blue">
                {champion.deckName}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 text-body-sm">
            <div className="flex items-center gap-2">
              <GroupIcon className="icon-18 text-mana-green" />
              <span className="text-mana-white">
                {tournament.players} {t('players')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarMonthIcon className="icon-18 text-mana-blue" />
              <span className="text-mana-white">{tournament.date}</span>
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
