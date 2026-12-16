'use client';

import { useTranslations } from 'next-intl';
import YellowCup from '@/components/Icons/YellowCup';

const CurrentLeaguesHeader = ({title}: {title: string}) => {
	const t             = useTranslations('current-leagues');

    return (
        <>
            <header className="section-heading mb-2 flex w-full flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-card shadow-hairline">
                        <YellowCup></YellowCup>
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg leading-6 font-semibold text-mana-white font-['Plus_Jakarta_Sans:SemiBold','Plus_Jakarta_Sans',sans-serif]" id="current-leagues-title">
                            {title}
                        </h2>
                        <p className="text-xs leading-4 font-normal text-mana-black font-['Inter:Regular',sans-serif]">
                            {t('Explore current leagues, view standings, round pairings, and decklists')}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-surface-card px-2.5 py-1">
                    <span className="size-2 rounded-full bg-mana-green animate-current-status-blink motion-reduce:animate-none" />
                    <span className="text-size-11 leading-14 font-bold tracking-0-55 text-mana-green font-inter-bold">
                        {t('In Progress')}
                    </span>
                </div>
            </header>
        </>
    );
};

export default CurrentLeaguesHeader;
