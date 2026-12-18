'use client';

import StatsPanelData from '@/components/Pages/League/Stats/Data';
import useStatsConfigs from '@/hooks/useStatsConfigs';
import { StatsPanelProps } from '@/interfaces/stats';

const StatsPanel = ({id, isLeague = false}: StatsPanelProps) => {
	const configs = useStatsConfigs(id, isLeague);

	return (
		<div className="flex w-full flex-col gap-space-lg">
			<StatsPanelData configs={configs} />
		</div>
	);
};

export default StatsPanel;