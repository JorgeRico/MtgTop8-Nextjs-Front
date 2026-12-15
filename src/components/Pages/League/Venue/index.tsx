import LeagueVenueLocation from '@/components/Pages/League/Venue/Location';
import LeagueVenueTournaments from '@/components/Pages/League/Venue/Tournaments';
import { LeagueVenueProps } from '@/types/schemas/website/interfaces/league';

const LeagueVenue = ({ league, numTournaments, tournaments, average }: LeagueVenueProps) => {
	return (
		<div className="flex flex-col gap-space-lg">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
				<div className="lg:col-span-6 bg-surface-card rounded-xl p-space-md md:p-space-lg flex flex-col justify-between gap-space-md">
					<LeagueVenueLocation league={league} numTournaments={numTournaments} tournaments={tournaments} average={average}  />
				</div>
				<LeagueVenueTournaments tournaments={tournaments} />
			</div>
		</div>
	);
};

export default LeagueVenue;