import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LeagueVenueTournamentProps } from '@/types/schemas/website/league';
import endpoints from '@/types/server/endpoints';

const LeagueVenueTournaments = ({ tournaments }: LeagueVenueTournamentProps) => {
	const t = useTranslations('league.detail');

	return (
        <>
            <div className="lg:col-span-6 bg-surface-card rounded-xl p-space-md flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                    <h2 className="font-headline-md text-headline-md text-mana-white tracking-tight">
                        {t('venue_schedule')}
                    </h2>
                    <span className="text-xs text-mana-blue font-bold">
                        {tournaments.length} {t('stages_lowercase')}
                    </span>
                </div>

                <div className="flex flex-col gap-space-sm">
                    {tournaments.map((item, index) => (
                        <Link
                            className = "group flex items-center justify-between gap-space-sm rounded bg-surface-base p-3 transition-colors hover:bg-surface-elevated"
                            href      = {`${endpoints.HTTP_TOURNAMENT}${item.id}`}
                            key       = {item.id}
                        >
                            <div className="flex items-center gap-2.5 min-w-0">
                                <span className="px-2 py-0.5 rounded bg-surface-elevated text-mana-white font-label-sm text-label-sm uppercase font-bold shrink-0">
                                    {t('stage')} {index + 1}
                                </span>
                                <div className="min-w-0">
                                    <span className="block font-label-lg text-label-lg text-mana-white truncate">
                                        {item.name}
                                    </span>
                                    <span className="block text-body-sm text-mana-black">
                                        {item.date} • {item.players} {t('players')}
                                    </span>
                                </div>
                            </div>
                            <span className="material-symbols-outlined text-size-18 text-mana-black transition-colors group-hover:text-primary shrink-0">
                                arrow_forward
                            </span>
                        </Link>
                    ))}

                    {tournaments.length === 0 && (
                        <div className="p-3 rounded bg-surface-base text-body-sm text-mana-black">
                            {t('no_tournaments')}
                        </div>
                    )}
                </div>
			</div>
        </>
	);
};

export default LeagueVenueTournaments;