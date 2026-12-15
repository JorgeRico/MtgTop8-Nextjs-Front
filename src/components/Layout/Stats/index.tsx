'use client';

import StatsPanelHeader from '@/components/Layout/Stats/Header';
import StatsPanelData from '@/components/Layout/Stats/Data';
import useStatsConfigs from '@/hooks/useStatsConfigs';
import { StatsPanelProps } from '@/types/schemas/website/interfaces/stats';

const StatsPanel = ({id, isLeague = false}: StatsPanelProps) => {
	const configs = useStatsConfigs(id, isLeague);

	return (
		<div className="flex w-full flex-col gap-space-lg">
			<StatsPanelHeader />
			<StatsPanelData configs={configs} />
		</div>
	);
};

export default StatsPanel;