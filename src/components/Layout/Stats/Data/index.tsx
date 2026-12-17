'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import useStatsSections from '@/hooks/useStatsSections';
import { CardModalState, StatsSectionResult, StatSectionConfig, StatsPanelDataProps } from '@/interfaces/stats';
import StatsPanelModal from '@/components/Layout/Stats/Data/Modal';
import InfoIcon from '@/components/Icons/Info';
import StatsPanelDataHeader from '@/components/Layout/Stats/Data/Header';

const StatsPanelData = ({configs}: StatsPanelDataProps) => {
	const t                         = useTranslations('tournaments.detail');
	const {sections}                = useStatsSections(configs);
	const [cardModal, setCardModal] = useState<CardModalState | null>(null);

	const sectionBlock = ( section: StatsSectionResult | undefined, config: StatSectionConfig ) => {
		const placeholderItems = [
			{ name: 'Loading card name', num: 0 },
			{ name: 'Loading card name', num: 0 },
			{ name: 'Loading card name', num: 0 },
            { name: 'Loading card name', num: 0 },
			{ name: 'Loading card name', num: 0 },
			{ name: 'Loading card name', num: 0 },
            { name: 'Loading card name', num: 0 },
			{ name: 'Loading card name', num: 0 },
			{ name: 'Loading card name', num: 0 },
		];

		return (
			<>
				<div className="divide-y divide-outline-variant/10">
					{!section || section.isLoading ? (
						<div className="blink blured">
							{placeholderItems.map((item, index) => (
								<div
									className="flex items-center gap-3 py-2 px-5 transition-colors mb-1"
									key={`${config.id}-placeholder-${index}`}
								>
									<span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-container text-body-sm text-mana-black">
										{index + 1}
									</span>
									<span className="min-w-0 flex-1 truncate font-label-lg text-label-lg text-mana-white">
										{item.name}
									</span>
									<span className="shrink-0 font-label-lg text-label-lg text-mana-black">
										{item.num}
									</span>
								</div>
							))}
						</div>
					) : (
						<>
							{section.items.map((item, index) => (
								<div
									className="flex items-center gap-3 px-5 mb-1 transition-colors hover:bg-surface-container-low"
									key={`${config.id}-${item.name}-${index}`}
								>
									<span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-container text-body-sm text-mana-black">
										{index + 1}
									</span>
									{item.imgUrl ? (
										<button
											className="min-w-0 flex-1 truncate text-left font-label-lg text-label-lg text-mana-white underline-offset-2 transition-colors hover:text-mana-blue hover:underline"
											onClick={() =>
												setCardModal({
													src: item.imgUrl ?? '',
													name: item.name
												})
											}
											title={item.name}
											type="button"
										>
											{item.name}
										</button>
									) : (
										<span className="min-w-0 flex-1 truncate font-label-lg text-label-lg text-mana-white">
											{item.name}
										</span>
									)}
									<span className="shrink-0 font-label-lg text-label-lg text-mana-black">
										{item.num}
									</span>
								</div>
							))}

							{section.items.length === 0 && (
								<div className="flex items-center gap-2 px-5 py-6 text-body-sm text-mana-black">
									<InfoIcon className="icon-18 shrink-0" />
									{t('no_stats')}
								</div>
							)}
						</>
					)}
				</div>
			</>
		);
	};

	return (
		<>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				{configs.map((config) => {
					const section = sections[config.id];

					return (
						<section
							className="overflow-hidden rounded-xl mb-2 border border-outline-variant/20 bg-surface-container/40 shadow-lg"
							key={config.id}
						>
							<StatsPanelDataHeader config={config} section={section} />
							{sectionBlock(section, config)}
						</section>
					);
				})}
			</div>
			<StatsPanelModal cardModal={cardModal} setCardModal={setCardModal} />
		</>
	);
};

export default StatsPanelData;
