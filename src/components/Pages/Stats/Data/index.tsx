'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import useStatsSections from '@/hooks/useStatsSections';
import { CardModalState, StatsPanelDataProps } from '@/interfaces/stats';
import StatsPanelModal from '@/components/Pages/Stats/Data/Modal';
import InfoIcon from '@/components/Icons/Info';
import StatsPanelDataHeader from '@/components/Pages/Stats/Data/Header';
import LayersIcon from '@/components/Icons/Layers';
import SectionBlock from '@/components/Pages/Stats/Data/Block';
import StatsPanelPie from '@/components/Pages/Stats/Data/PieChart';

const StatsPanelData = ({configs}: StatsPanelDataProps) => {
	const tStats                        = useTranslations('stats');
	const [ selectedId, setSelectedId ] = useState<string | null>(configs[0]?.id ?? null);
	const activeIds                     = useMemo(() => selectedId ? [selectedId] : [], [selectedId]);
	const { sections }                  = useStatsSections(configs, activeIds);
	const [ cardModal, setCardModal ]   = useState<CardModalState | null>(null);
	const [ hoveredCard, setHoveredCard ] = useState<string | null>(null);

	const selectSection = (id: string) => {
		setSelectedId(id);
		setHoveredCard(null);
	};

	const selectedConfig  = configs.find((config) => config.id === selectedId);
	const selectedSection = selectedId ? sections[selectedId] : undefined;

	return (
		<>
			<div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
				<div className="min-w-0 overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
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

				<section className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
					{selectedConfig ? (
						<>
							<header className="flex items-center justify-between border-b border-outline-variant/15 bg-primary-container/20 px-5 py-3">
								<h3 className="ml-2 flex items-center gap-2 font-headline-sm text-headline-sm text-mana-white">
                                    <span className={`h-2 w-2 rounded-full ${selectedConfig.accent}`} />
                                    <LayersIcon /> {selectedConfig.label}
								</h3>
							</header>
							
                            <SectionBlock
                                section      = {selectedSection}
                                config       = {selectedConfig}
                                setCardModal = {setCardModal}
                                hoveredCard  = {hoveredCard}
                                onHoverCard  = {setHoveredCard}
                            />
						</>
					) : (
						<div className="flex min-h-56 items-center justify-center gap-2 px-5 py-10 text-body-sm text-mana-black">
							<InfoIcon className="icon-18 shrink-0" />
							{tStats('select_category')}
						</div>
					)}
				</section>

				{selectedConfig && (
					<StatsPanelPie
						section      = {selectedSection}
						config       = {selectedConfig}
						setCardModal = {setCardModal}
						hoveredCard  = {hoveredCard}
						onHoverCard  = {setHoveredCard}
					/>
				)}
			</div>
			<StatsPanelModal cardModal={cardModal} setCardModal={setCardModal} />
		</>
	);
};

export default StatsPanelData;
