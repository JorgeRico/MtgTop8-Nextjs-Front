import PictureAsPdf from '@/components/Icons/PictureAsPdf';
import Rule from '@/components/Icons/Rule';
import Spellcheck from '@/components/Icons/Spellcheck';
import Verified from '@/components/Icons/Verified';
import { useTranslations } from 'next-intl';

const DecklistHeader = () => {
	const t = useTranslations('decklist');

	return (
		<header className="relative rounded-xl bg-surface-card p-space-md md:p-space-xl overflow-hidden shadow-xl mb-space-xl">
			<div className="relative z-10 flex flex-col gap-space-sm max-w-3xl">
				<div className="flex items-center gap-2">
					<span className="px-2.5 py-0.5 rounded bg-primary-container/20 text-primary font-label-sm text-label-sm tracking-wider uppercase">
						{t('official_tool')}
					</span>
					<span className="text-mana-black text-xs font-label-md">
						• {t('tool_context')}
					</span>
				</div>
				<h1 className="font-display-hero text-headline-lg-mobile md:text-display-hero text-mana-white tracking-tight">
					{t('hero_title')}
				</h1>
				<p className="font-body-lg text-body-lg text-mana-black max-w-2xl">
					{t('hero_lead')}
				</p>
				<div className="flex flex-wrap items-center gap-2 pt-space-xs">
					<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-elevated text-mana-white font-label-sm text-label-sm shadow-sm">
						<Verified className="text-mana-blue"></Verified>
						{t('feature_wes')}
					</span>
					<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-elevated text-mana-white font-label-sm text-label-sm shadow-sm">
						<Spellcheck className="text-mana-green"></Spellcheck>
						{t('feature_validation')}
					</span>
					<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-elevated text-mana-white font-label-sm text-label-sm shadow-sm">
						<Rule className="text-primary"></Rule>
						{t('feature_counts')}
					</span>
					<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-elevated text-mana-white font-label-sm text-label-sm shadow-sm">
						<PictureAsPdf className="text-arcane-gold"></PictureAsPdf>
						{t('feature_pdf')}
					</span>
				</div>
			</div>
		</header>
	);
};

export default DecklistHeader;
