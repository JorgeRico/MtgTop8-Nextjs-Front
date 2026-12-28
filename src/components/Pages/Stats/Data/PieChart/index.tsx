'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { placeholderItems } from '@/fakeData/fakeCardStats';
import { StatsPanelPieProps } from '@/interfaces/stats';
import InfoIcon from '@/components/Icons/Info';
import LayersIcon from '@/components/Icons/Layers';
import { highlightedRowClass } from '@/components/Pages/Stats/Data/styles';

const PIE_COLORS = [
	'#ffb690', '#06b6d4', '#ef4444', '#10b981',
	'#eab308', '#a985ff', '#03b5d3', '#e90982',
	'#f97316', '#84cc16', '#38bdf8', '#f472b6',
	'#fbbf24', '#22d3ee', '#a3e635', '#fb7185'
];

const polarToCartesian = (angle: number, radius = 100) => {
	const radians = ((angle - 90) * Math.PI) / 180;

	return {
		x: 100 + radius * Math.cos(radians),
		y: 100 + radius * Math.sin(radians)
	};
};

const wedgePath = (start: number, end: number) => {
	const from = polarToCartesian(start);
	const to   = polarToCartesian(end);
	const largeArc = end - start > 180 ? 1 : 0;

	return `M 100 100 L ${from.x} ${from.y} A 100 100 0 ${largeArc} 1 ${to.x} ${to.y} Z`;
};

const StatsPanelPie = ({section, config, setCardModal, hoveredCard, onHoverCard}: StatsPanelPieProps) => {
	const t = useTranslations('stats');
	const tTournaments = useTranslations('tournaments.detail');

	const isLoading = !section || section.isLoading;

	const {slices, total} = useMemo(() => {
		const items = isLoading ? [] : section.items;
		const sum = items.reduce((acc, item) => acc + Math.max(0, item.num || 0), 0);
		let cursor = 0;

		const nextSlices = items.map((item, index) => {
			const value = Math.max(0, item.num || 0);
			const start = cursor;
			const end = sum > 0 ? cursor + (value / sum) * 360 : 0;
			cursor = end;

			return {
				key     : `${config.id}-${item.name}-${index}`,
				item,
				color   : PIE_COLORS[index % PIE_COLORS.length],
				start,
				end,
				percent : sum > 0 ? (value / sum) * 100 : 0
			};
		});

		return {slices: nextSlices, total: sum};
	}, [config.id, isLoading, section]);

	return (
		<section className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-outline-variant/20 bg-surface-container/40 shadow-lg">
			<header className="flex items-center justify-between border-b border-outline-variant/15 bg-primary-container/20 px-5 py-3">
				<h3 className="ml-2 flex items-center gap-2 font-headline-sm text-headline-sm text-mana-white">
					<span className={`h-2 w-2 rounded-full ${config.accent}`} />
					<LayersIcon /> {t('results_distribution')}
				</h3>
			</header>

			<div className="flex flex-col items-center gap-space-md p-5">
				{isLoading ? (
					<div className="blink blured flex w-full flex-col items-center gap-5" aria-busy="true">
						<div className="size-44 rounded-full bg-surface-container sm:size-52" />
						<div className="w-full divide-y divide-outline-variant/10">
							{placeholderItems.slice(0, 5).map((item, index) => (
								<div className="flex items-center gap-3 py-2" key={`${config.id}-pie-placeholder-${index}`}>
									<span className="size-3 shrink-0 rounded-full bg-surface-container" />
									<span className="min-w-0 flex-1 truncate font-label-lg text-label-lg text-mana-white">
										{item.name}
									</span>
								</div>
							))}
						</div>
					</div>
				) : slices.length === 0 || total === 0 ? (
					<div className="flex items-center gap-2 px-5 py-6 text-body-sm text-mana-black">
						<InfoIcon className="icon-18 shrink-0" />
						{tTournaments('no_stats')}
					</div>
				) : (
					<>
						<div
							aria-label={t('pie_label', {label: config.label})}
							className="size-44 shrink-0 sm:size-52"
							role="img"
						>
							<svg className="size-full drop-shadow-lg" viewBox="0 0 200 200">
								{slices.map(({key, item, color, start, end}) => {
									const isHighlighted = hoveredCard === item.name;
									const commonProps = {
										'data-card-slice'  : item.name,
										'data-highlighted' : isHighlighted ? 'true' : undefined,
										fill               : color,
										onMouseEnter       : () => onHoverCard?.(item.name),
										onMouseLeave       : () => onHoverCard?.(null),
										style              : {
											filter        : isHighlighted ? 'brightness(1.25)' : undefined,
											transform     : isHighlighted ? 'scale(1.04)' : undefined,
											transformOrigin: '100px 100px',
											transition    : 'transform 150ms ease, filter 150ms ease'
										},
										stroke       : isHighlighted ? '#f8fafc' : '#101419',
										strokeWidth  : isHighlighted ? 2 : 1
									};

									return end - start >= 359.99 ? (
										<circle cx="100" cy="100" key={key} r="99" {...commonProps} />
									) : (
										<path d={wedgePath(start, end)} key={key} {...commonProps} />
									);
								})}
							</svg>
						</div>

						<div className="w-full divide-y divide-outline-variant/10">
							{slices.map(({key, item, color, percent}) => {
								const isHighlighted = hoveredCard === item.name;

								return (
									<div
										className={`flex items-center gap-3 rounded px-2 py-1.5 transition-all ${isHighlighted ? highlightedRowClass : ''}`}
										data-highlighted={isHighlighted ? 'true' : undefined}
										key={key}
										onMouseEnter={() => onHoverCard?.(item.name)}
										onMouseLeave={() => onHoverCard?.(null)}
									>
										<span
											aria-hidden="true"
											className="size-3 shrink-0 rounded-full"
											style={{backgroundColor: color}}
										/>
										{item.imgUrl ? (
											<button
												data-card-preview-trigger="true"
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
										<span className={`shrink-0 font-label-sm text-label-sm ${isHighlighted ? 'text-arcane-gold' : 'text-mana-black'}`}>
											{item.num} ({percent.toFixed(1)}%)
										</span>
									</div>
								);
							})}
						</div>
					</>
				)}
			</div>
		</section>
	);
};

export default StatsPanelPie;
