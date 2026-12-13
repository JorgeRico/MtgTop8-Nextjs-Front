'use client';

import type {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import BarChartIcon from '@/components/Icons/BarChart';
import LeaderboardIcon from '@/components/Icons/Leaderboard';
import tournamentTabs, {
  TournamentTabType
} from '@/types/schemas/website/tournament';

interface TournamentTabsProps {
  active: TournamentTabType;
  setActive: (tab: TournamentTabType) => void;
}

const TournamentTabs = ({active, setActive}: TournamentTabsProps) => {
  const t = useTranslations('tournaments.detail');

  const tabs: Array<{id: TournamentTabType; icon: ReactNode; label: string}> = [
    {
      id: tournamentTabs.TOP8,
      icon: <LeaderboardIcon />,
      label: t('top8')
    },
    {id: tournamentTabs.STATS, icon: <BarChartIcon />, label: t('tab_stats')}
  ];

  return (
    <div className="flex items-center justify-between overflow-x-auto pb-1 gap-space-xs">
      <div
        className="flex items-center gap-space-xs bg-surface-card p-1 rounded-lg"
        role="tablist"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id;

          return (
            <button
              aria-selected={isActive}
              className={`px-space-md py-space-sm rounded-md font-label-lg text-label-lg transition-all flex items-center gap-2 whitespace-nowrap ${
                isActive
                  ? 'bg-primary-container text-white shadow-orange-glow'
                  : 'text-mana-black hover:text-mana-white hover:bg-surface-elevated'
              }`}
              key={tab.id}
              onClick={() => setActive(tab.id)}
              role="tab"
              type="button"
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TournamentTabs;
