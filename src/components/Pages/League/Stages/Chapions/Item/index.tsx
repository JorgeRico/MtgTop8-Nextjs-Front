import { useTranslations } from 'next-intl';
import Spinner from '@/components/Spinner';
import { LeagueChampionProps } from '@/types/schemas/website/league';

const LeagueChampionItem = ({ champion, isLoading }: LeagueChampionProps) => {
    const t = useTranslations('league.detail');

    return (
        <>
            {isLoading ? (
                <div className="mt-3 p-2.5 rounded bg-surface-base/80 flex min-h-14 items-center justify-center">
                    <Spinner label={t('loading_winners')} />
                </div>
            ) : champion ? (
                <div className="mt-3 p-2.5 rounded bg-surface-base/80 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-arcane-gold/20 text-arcane-gold flex items-center justify-center font-bold text-xs shrink-0">
                            <span className="material-symbols-outlined text-size-16">
                                military_tech
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-label-sm text-label-sm text-mana-black uppercase">
                                {t('champion')}
                            </span>
                            <span className="font-label-lg text-label-lg text-mana-white">
                                {champion.name}
                            </span>
                        </div>
                    </div>
                    {champion.deck !== '' && (
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-surface-card text-xs">
                            <span className="font-label-sm text-label-sm text-on-surface font-semibold">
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