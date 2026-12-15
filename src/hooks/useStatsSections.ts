'use client';

import { useEffect, useState } from 'react';
import { getAxiosEndpoint } from '@/hooks/useApi';
import { StatsCardTotal } from '@/types/schemas/database/stats';
import { StatSectionConfig, StatsSectionResult } from '@/types/schemas/website/stats';

const useStatsSections = (configs: StatSectionConfig[]) => {
	const [sections, setSections] = useState<Record<string, StatsSectionResult>>({});

	useEffect(() => {
		let active = true;
		setSections({});

		async function loadStats(): Promise<void> {
			await Promise.all(
				configs.map(async (config) => {
					try {
						const response = await getAxiosEndpoint<{stats: StatsCardTotal[]}>(config.endpoint);

						if (!active) return;

						setSections((prev) => ({
							...prev,
							[config.id]: {
								items     : response.data.stats ?? [],
								hasError  : false,
								isLoading : false
							}
						}));
					} catch {
						if (!active) return;

						setSections((prev) => ({
							...prev,
							[config.id]: {
								items     : [],
								hasError  : true,
								isLoading : false
							}
						}));
					}
				})
			);
		}

		loadStats();

		return () => {
			active = false;
		};
	}, [configs]);

	return {sections};
};

export default useStatsSections;