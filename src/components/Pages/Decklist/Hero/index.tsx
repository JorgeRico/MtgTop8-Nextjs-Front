import PictureAsPdf from '@/components/Icons/PictureAsPdf';
import Rule from '@/components/Icons/Rule';
import Spellcheck from '@/components/Icons/Spellcheck';
import Verified from '@/components/Icons/Verified';
import Hero from '@/components/Layout/Hero';
import { HeroInfoBadge } from '@/interfaces/utils/badge';
import { useTranslations } from 'next-intl';

const DecklistHero = () => {
	const t = useTranslations('decklist');

    const badges: HeroInfoBadge[] = [
        {
            key   : 'format', 
            label : t('official_tool'), 
            tone  : 'gold'
        },
        {
            key   : 'season', 
            label : t('tool_context'), 
            tone  : 'muted'
        },
    ];

    return (
        <Hero
            badges         = {badges}
            description    = {t('hero_lead')}
            title          = {t('hero_title')}
            titleSuffix    = {
                <div className="-ml-6 flex flex-wrap items-start gap-2">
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
            }
        />
    );
};

export default DecklistHero;