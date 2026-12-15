import Link from 'next/link';
import { useTranslations } from 'next-intl';
import CalendarMonthIcon from '@/components/Icons/CalendarMonth';
import GroupIcon from '@/components/Icons/Group';
import GroupsIcon from '@/components/Icons/Groups';
import { LeagueVenueLocationProps } from '@/types/schemas/website/interfaces/league';

const LeagueVenueLocation = ({ league, numTournaments, average }: LeagueVenueLocationProps) => {
	const t           = useTranslations('league.detail');
	const hasLocation = league.location != null && league.location !== '';

	return (
		<>
			<div className="flex flex-col gap-space-sm">
				<div className="flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase">
					<span className="material-symbols-outlined text-size-16">
						pin_drop
					</span>
					<span>{t('venue_headquarters')}</span>
				</div>

				<div className="flex flex-wrap items-center gap-space-sm text-mana-black font-body-md text-body-md pt-1">
					{league.location != null && league.location !== '' && (
						<Link
							className="flex items-center gap-1 text-on-surface hover:text-primary transition-colors group"
							href={`https://maps.app.goo.gl/${league.location}`}
							rel="noopener noreferrer"
							target="_blank"
						>
							<span className="material-symbols-outlined text-primary text-size-18 group-hover:scale-110 transition-transform">
								location_on
							</span>
							<span className="underline decoration-surface-container-highest group-hover:decoration-primary font-headline-md text-headline-md text-mana-white">
								{league.locationName}
							</span>
							<span className="material-symbols-outlined text-size-14 text-mana-black">
								open_in_new
							</span>
						</Link>
					)}
					{league.location == null && league.location === '' && (
						<h2 className="font-headline-md text-headline-md text-mana-white">
						{t('venue_unknown')}
						</h2>
					)}
				</div>

				<div className="mt-4 flex flex-col gap-2 text-body-sm">
					<div className="flex items-center gap-2">
						<CalendarMonthIcon className="icon-18 text-mana-blue" />
						<span className="text-mana-white">
						{t('season')} {league.year}
						</span>
					</div>
					<div className="flex items-center gap-2">
						<GroupIcon className="icon-18 text-mana-green" />
						<span className="text-mana-white">
						{numTournaments} {t('stages_lowercase')}
						</span>
					</div>
					<div className="flex items-center gap-2">
						<GroupsIcon className="icon-18 text-mana-green" />
						<span className="text-mana-white">
						{average} {t('attendance_avg')}
						</span>
					</div>
				</div>
			</div>
			{hasLocation && (
				<div className="pt-space-md flex flex-wrap items-center gap-space-sm">
					<Link
						className="px-space-md py-space-sm rounded-lg bg-primary-container text-white font-label-md text-label-md hover:bg-orange-600 transition-colors flex items-center gap-1.5 shadow-orange-glow"
						href={`https://maps.app.goo.gl/${league.location}`}
						rel="noopener noreferrer"
						target="_blank"
					>
						<span className="material-symbols-outlined text-size-18">
						navigation
						</span>
						<span>{t('venue_maps')}</span>
					</Link>
					<Link
						className="px-space-md py-space-sm rounded-lg bg-surface-elevated text-mana-white font-label-md text-label-md hover:bg-surface-container-high transition-colors flex items-center gap-1.5"
						href="https://instagram.com/legacy.cat"
						rel="noopener noreferrer"
						target="_blank"
					>
						<span className="material-symbols-outlined text-size-18">help</span>
						<span>{t('venue_contact')}</span>
					</Link>
				</div>
			)}
		</>
	);
};

export default LeagueVenueLocation;