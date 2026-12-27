'use client';

import LayersIcon from '@/components/Icons/Layers';
import { StatsPanelDataHeaderProps } from '@/interfaces/stats';

const StatsPanelDataHeader = ({config, section, isSelected, onSelect}: StatsPanelDataHeaderProps) => {
	return (
		<header
			className={`border-b border-outline-variant/10 transition-colors ${
				isSelected ? 'bg-primary-container/20' : 'bg-surface-container-low/40 hover:bg-surface-container-low/70'
			}`}
		>
			<h3 className="font-headline-sm text-headline-sm text-mana-white">
				<button
					aria-pressed = {isSelected}
					className    = {`${config.id === 'mainboard' ? 'mt-2.5 ' : ''}flex w-full items-center gap-2 px-5 py-3 text-left`}
					onClick      = {onSelect}
					type         = "button"
				>
					<span className={`h-2 w-2 shrink-0 rounded-full ${config.accent}`} />
					<LayersIcon />
					<span className="min-w-0 flex-1 truncate">{config.label}</span>
					{isSelected && section && !section.isLoading && (
						<span className="rounded-full bg-surface-elevated px-2 py-0.5 font-label-sm text-label-sm text-mana-black">
							{section.items.length}
						</span>
					)}
				</button>
			</h3>
		</header>
	);
};

export default StatsPanelDataHeader;
