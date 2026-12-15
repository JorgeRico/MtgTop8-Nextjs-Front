'use client';

import { useTranslations } from 'next-intl';
import { DecklistPlatformIntegrationProps } from '@/types/schemas/website/pdf';

const metaClass = 'font-label-sm text-label-sm text-mana-black';

const PlatformIntegration = ({ onLoadSample, onReset }: DecklistPlatformIntegrationProps) => {
	const t = useTranslations('decklist');

	return (
		<div className="bg-surface-card rounded-xl p-space-md shadow-md flex flex-col gap-space-sm">
			<div className="flex items-center justify-between">
				<span className={`${metaClass} uppercase tracking-wider`}>
					{t('platform_integration')}
				</span>
				<span className="text-xs text-mana-blue font-semibold">
					{t('fast_sync')}
				</span>
			</div>
			<div className="grid grid-cols-2 gap-2">
				<button
					className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-elevated text-mana-white font-label-md text-label-md hover:bg-surface-container-high transition-all shadow-sm"
					onClick={onLoadSample}
					type="button"
				>
					<span className="material-symbols-outlined text-size-16 text-mana-blue">
						download
					</span>
					<span>{t('load_sample')}</span>
				</button>
				<button
					className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-surface-elevated text-error font-label-md text-label-md hover:bg-error-container/20 transition-all shadow-sm"
					onClick={onReset}
					type="button"
				>
					<span className="material-symbols-outlined text-size-16">
						delete_sweep
					</span>
					<span>{t('reset_fields')}</span>
				</button>
			</div>
			<div className="p-2.5 rounded bg-surface-base flex items-start gap-2 text-xs text-mana-black font-body-sm">
				<span className="material-symbols-outlined text-arcane-gold text-size-16 shrink-0 mt-0.5">
					info
				</span>
				<span>{t('format_hint')}</span>
			</div>
		</div>
	);
};

export default PlatformIntegration;
