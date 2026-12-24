'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import useStatsSections from '@/hooks/useStatsSections';
import { CardModalState, StatsSectionResult, StatSectionConfig, StatsPanelDataProps } from '@/interfaces/stats';
import StatsPanelModal from '@/components/Pages/Stats/Data/Modal';
import InfoIcon from '@/components/Icons/Info';
import StatsPanelDataHeader from '@/components/Pages/Stats/Data/Header';
import { placeholderItems } from '@/fakeData/fakeCardStats';
import LayersIcon from '@/components/Icons/Layers';

const StatsPanelData = ({configs}: StatsPanelDataProps) => {
	const t                           = useTranslations('tournaments.detail');
	const tStats                      = useTranslations('stats');
	const [selectedId, setSelectedId] = useState<string | null>(configs[0]?.id ?? null);
	const activeIds                   = useMemo(() => selectedId ? [selectedId] : [], [selectedId]);
	const {sections}                  = useStatsSections(configs, activeIds);
	const [cardModal, setCardModal]   = useState<CardModalState | null>(null);

	const selectSection = (id: string) => {
		setSelectedId(id);
	};

	const sectionBlock = ( section: StatsSectionResult | undefined, config: StatSectionConfig ) => {
		return (
			<>
				<div className="mt-5 mb-3 divide-y divide-outline-variant/10">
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
											data-card-preview-trigger = "true"
											className="min-w-0 flex-1 truncate text-left font-label-lg text-label-lg text-mana-white underline-offset-2 transition-colors hover:text-mana-blue hover:underline"
											onClick={() =>
												setCardModal({
													src   : item.imgUrl ?? '',
													name  : item.name,
													num   : item.num,
													label : config.label,
													accent: config.accent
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

	const selectedConfig  = configs.find((config) => config.id === selectedId);
	const selectedSection = selectedId ? sections[selectedId] : undefined;

	return (
		<>
			<div className="grid grid-cols-1 gap-4 lg:grid-cols-320-1fr">
				<div className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
					{configs.map((config) => (
						<StatsPanelDataHeader
							config      = {config}
							section     = {sections[config.id]}
							isSelected  = {selectedId === config.id}
							key         = {config.id}
							onSelect    = {() => selectSection(config.id)}
						/>
					))}
				</div>

				<section className="overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
					{selectedConfig ? (
						<>
							<header className="flex items-center justify-between border-b border-outline-variant/15 bg-primary-container/20 px-5 py-3">
								<h3 className="ml-2 flex items-center gap-2 font-headline-sm text-headline-sm text-mana-white">
                                    <span className={`h-2 w-2 rounded-full ${selectedConfig.accent}`} />
                                    <LayersIcon /> {selectedConfig.label}
								</h3>
							</header>
							{sectionBlock(selectedSection, selectedConfig)}
						</>
					) : (
						<div className="flex min-h-56 items-center justify-center gap-2 px-5 py-10 text-body-sm text-mana-black">
							<InfoIcon className="icon-18 shrink-0" />
							{tStats('select_category')}
						</div>
					)}
				</section>
			</div>
			<StatsPanelModal cardModal={cardModal} setCardModal={setCardModal} />
		</>
	);
};

export default StatsPanelData;
