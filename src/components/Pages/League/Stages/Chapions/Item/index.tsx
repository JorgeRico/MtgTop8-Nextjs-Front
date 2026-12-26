import { useTranslations } from 'next-intl';
import { LeagueChampionProps } from '@/interfaces/league';
import MilitaryTech from '@/components/Icons/MilitaryTech';

const LeagueChampionItem = ({ champion, isLoading }: LeagueChampionProps) => {
    const t = useTranslations('league.detail');

    return (
        <>
            {isLoading ? (
                <div className="mt-1 p-2.5 rounded bg-surface-base/80 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 px-2 py-1.5">
                        <div className="w-8 h-8 mr-3 rounded-full bg-surface-container flex items-center justify-center shrink-0" />
                        <div className="flex flex-col gap-2">
                            <span className="h-2.5 w-20 rounded bg-surface-container" />
                            <span className="h-4 w-36 rounded bg-surface-container" />
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-surface-container">
                        <span className="h-3 w-24 rounded bg-surface-container" />
                    </div>
                </div>
            ) : champion ? (
                <div className="mt-1 p-2.5 rounded bg-surface-base/80 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5 px-2 py-1.5">
                        <div className="w-8 h-8 sm:mr-3 rounded-full bg-arcane-gold/20 text-arcane-gold flex items-center justify-center font-bold text-xs shrink-0">
                            <MilitaryTech></MilitaryTech>
                        </div>
                        <div className="flex min-w-0 flex-col">
                            <span className="mb-2 font-label-sm text-label-sm text-mana-black uppercase">
                                {t('champion')}
                            </span>
                            <span className="truncate font-label-lg text-label-lg text-mana-white" title={champion.name}>
                                {champion.name}
                            </span>
                        </div>
                    </div>
                    {champion.deck !== '' && (
                        <div className="flex min-w-0 items-center gap-1.5 px-2 py-1 rounded bg-surface-card text-xs">
                            <span className="truncate font-label-sm text-label-sm text-on-surface font-semibold" title={champion.deck}>
                                {champion.deck}
                            </span>
                        </div>
                    )}
                </div>
            ) : null}
        </>
    )
};

export default LeagueChampionItem;