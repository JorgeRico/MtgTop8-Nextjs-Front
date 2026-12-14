'use client';

import TournamentDetail from '@/components/Tournament';
import { TournamentType } from '@/types/schemas/database/tournament';

interface TournamentComponentProps {
	id: string;
	initialTournament: TournamentType;
}

const TournamentComponent = ({ id, initialTournament }: TournamentComponentProps) => (
	<TournamentDetail 
		id                = {id} 
		initialTournament = {initialTournament} 
	/>
);

export default TournamentComponent;
