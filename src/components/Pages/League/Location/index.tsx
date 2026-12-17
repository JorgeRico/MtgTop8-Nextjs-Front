import Link from 'next/link';
import { useTranslations } from 'next-intl';
import CalendarMonthIcon from '@/components/Icons/CalendarMonth';
import GroupIcon from '@/components/Icons/Group';
import GroupsIcon from '@/components/Icons/Groups';
import { LeagueVenueLocationProps } from '@/interfaces/league';
import PinDrop from '@/components/Icons/PinDrop';
import YellowCup from '@/components/Icons/YellowCup';
import OpenInNew from '@/components/Icons/OpenInNew';
import Help from '@/components/Icons/Help';
import ButtonSpinner from '@/components/Icons/ButtonSpinner';

const LeagueVenueLocation = ({ league, numTournaments, average, isLoading }: LeagueVenueLocationProps) => {
	const t           = useTranslations('league.detail');

	return (
		<>
			<div className="flex flex-col gap-space-sm">
				<div className="flex items-center mt-1.5 mb-3 gap-2 text-primary font-label-sm text-label-sm uppercase">
					<YellowCup></YellowCup>
					<span>{t('venue_headquarters')}</span>
				</div>

				<div className="flex flex-wrap mb-3 items-center gap-space-sm text-mana-black font-body-md text-body-md">
					{league.location != null && league.location !== '' && (
						<Link
							className="flex items-center gap-1 text-on-surface hover:text-primary transition-colors group"
							href={`https://maps.app.goo.gl/${league.location}`}
							rel="noopener noreferrer"
							target="_blank"
						>
							<span className="underline decoration-surface-container-highest group-hover:decoration-primary font-headline-md text-headline-md text-mana-white">
								{league.locationName}
							</span>
							<OpenInNew className="text-mana-black transition-colors duration-160 ease-contact group-hover:text-mana-white"></OpenInNew>
						</Link>
					)}
					{league.location == null && league.location === '' && (
						<h2 className="font-headline-md text-headline-md text-mana-white">
						    {t('venue_unknown')}
						</h2>
					)}
				</div>

				<div className="mt-4 flex flex-col gap-2 text-body-sm">
					<div className="flex items-center gap-3 mb-2">
						<CalendarMonthIcon className="icon-18 text-mana-blue" />
						<span className="text-mana-white">
						    {t('season')} {league.year} {league.current}
                            <span className={`h-1.5 w-1.5 rounded-full ${league.current ? 'animate-pulse bg-mana-green-glow' : 'bg-primary'}`} />
						</span>
					</div>
                    <div className="flex items-center gap-3 mb-2">
                        <Link
                            className="flex items-center gap-3"
                            href={`https://maps.app.goo.gl/${league.location}`}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            <PinDrop className="-ml-1 text-amber-400" />
                            <span className="text-mana-white">
                                {t('venue_maps')}
                            </span>
                        </Link>
					</div>
                    <div className="flex items-center gap-3 mb-8">
                        <div className="items-center gap-space-sm">
                            <Link
                                className="text-mana-white font-label-md text-label-md flex items-center gap-3"
                                href="https://instagram.com/legacy.cat"
                                rel="noopener noreferrer"
                                target="_blank"
                            >
                                <Help></Help>
                                <span>{t('venue_contact')}</span>
                            </Link>
                        </div>
					</div>
					<div className="flex items-center gap-3 mb-2">
						<GroupIcon className="icon-18 text-mana-green" />
						<span className="text-mana-white">
                            {isLoading || numTournaments == 0 ? (
                                <span className="spinner flex items-center gap-2">
                                    <ButtonSpinner className="size-4" />
                                    {t('stages_lowercase')}
                                </span>
                            ) : (
                                <>{numTournaments} {t('stages_lowercase')}</>
                            )}
						</span>
					</div>
					<div className="flex items-center gap-3 mb-2">
						<GroupsIcon className="icon-18 text-mana-green" />
						<span className="text-mana-white">
						    {isLoading || average == 0 ? (
                                <span className="spinner flex items-center gap-2">
                                    <ButtonSpinner className="size-4" />
                                    {t('attendance_avg')}
                                </span>
                            ) : (
                                <>{average} {t('attendance_avg')}</>
                            )} 
						</span>
					</div>
				</div>
			</div>
		</>
	);
};

export default LeagueVenueLocation;