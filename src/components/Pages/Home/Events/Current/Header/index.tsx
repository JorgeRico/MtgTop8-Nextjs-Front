'use client';

import { useTranslations } from 'next-intl';
import { useAssetPath } from '@/hooks/useCommon';

const CurrentLeaguesHeader = ({title}: {title: string}) => {
	const t             = useTranslations('current-leagues');
	const { assetPath } = useAssetPath('home');

    return (
        <>
            <header className="section-heading mb-2 flex w-full flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-card shadow-[0_1px_1px_rgb(0_0_0/5%)]">
                        <img
                            alt=""
                            className="h-[15px] w-[15px]"
                            src={`${assetPath}/yellow_cup.png`}
                        />
                    </div>
                    <div>
                        <h2 className="mb-2 text-lg leading-6 font-semibold text-mana-white [font-family:'Plus_Jakarta_Sans:SemiBold','Plus_Jakarta_Sans',sans-serif]" id="current-leagues-title">
                            {title}
                        </h2>
                        <p className="text-xs leading-4 font-normal text-mana-black [font-family:'Inter:Regular',sans-serif]">
                            {t('Explore current leagues, view standings, round pairings, and decklists')}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-full bg-surface-card px-2.5 py-1">
                    <span className="size-2 rounded-full bg-mana-green animate-current-status-blink motion-reduce:animate-none" />
                    <span className="text-[11px] leading-[14px] font-bold tracking-[0.55px] text-mana-green [font-family:'Inter:Bold',sans-serif]">
                        {t('In Progress')}
                    </span>
                </div>
            </header>
        </>
    );
};

export default CurrentLeaguesHeader;
