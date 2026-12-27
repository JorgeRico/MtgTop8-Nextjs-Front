'use client';

import { useEffect, useRef, useState } from 'react';
import { getAxiosEndpoint } from '@/hooks/useApi';
import { StatsCardTotal } from '@/types/schemas/stats';
import { StatSectionConfig, StatsSectionResult } from '@/interfaces/stats';

const useStatsSections = ( configs: StatSectionConfig[], activeIds: string[] ) => {
	const [sections, setSections]   = useState<Record<string, StatsSectionResult>>({});
	const requestedIds              = useRef<Set<string>>(new Set());
	const generation                = useRef<number>(0);
	const configKey                 = configs.map(({id, endpoint}) => `${id}:${endpoint}`).join('|');
	const appliedConfigKey          = useRef<string>(configKey);

	useEffect(() => {
		if (appliedConfigKey.current === configKey) return;

		appliedConfigKey.current = configKey;
		generation.current += 1;
		requestedIds.current = new Set();
		setSections({});
	}, [configKey]);

	useEffect(() => {
		const currentGeneration = generation.current;
		const pending = configs.filter(
			({id}) => activeIds.includes(id) && !requestedIds.current.has(id)
		);

		if (pending.length === 0) return;

		setSections((prev) => {
			const next = {...prev};

			pending.forEach(({id}) => {
				next[id] = {items: [], hasError: false, isLoading: true};
			});

			return next;
		});

		pending.forEach((config) => {
			requestedIds.current.add(config.id);

			getAxiosEndpoint<{stats: StatsCardTotal[]}>(config.endpoint)
				.then((response) => {
					if (currentGeneration !== generation.current) return;

					setSections((prev) => ({
						...prev,
						[config.id]: {
							items     : response.data.stats ?? [],
							hasError  : false,
							isLoading : false
						}
					}));
				})
				.catch(() => {
					if (currentGeneration !== generation.current) return;

					setSections((prev) => ({
						...prev,
						[config.id]: {
							items     : [],
							hasError  : true,
							isLoading : false
						}
					}));
				});
		});
	}, [configKey, configs, activeIds]);

	return {sections};
};

export default useStatsSections;
