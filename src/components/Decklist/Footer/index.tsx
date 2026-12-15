import { useTranslations } from 'next-intl';

const DecklistFooter = () => {
	const t = useTranslations('decklist');

	return (
		<footer className="bg-surface-card rounded-xl p-space-lg shadow-md mb-space-2xl">
			<div className="flex flex-col md:flex-row items-start gap-space-md">
				<div className="p-2.5 rounded-lg bg-surface-elevated text-arcane-gold shrink-0">
					<span className="material-symbols-outlined text-size-28">gavel</span>
				</div>
				<div className="flex flex-col gap-1.5">
					<h4 className="font-headline-sm text-headline-sm text-mana-white">
						{t('mtr_title')}
					</h4>
					<p className="font-body-md text-body-md text-mana-black leading-relaxed">
						{t('mtr_intro')}
					</p>
					<ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 font-body-sm text-body-sm text-mana-black">
						<li className="flex items-center gap-2 bg-surface-base/60 p-2 rounded">
							<span className="material-symbols-outlined text-mana-blue text-size-16">
								chevron_right
							</span>
							<span>{t('mtr_rule_1')}</span>
						</li>
						<li className="flex items-center gap-2 bg-surface-base/60 p-2 rounded">
							<span className="material-symbols-outlined text-mana-blue text-size-16">
								chevron_right
							</span>
							<span>{t('mtr_rule_2')}</span>
						</li>
						<li className="flex items-center gap-2 bg-surface-base/60 p-2 rounded">
							<span className="material-symbols-outlined text-mana-blue text-size-16">
								chevron_right
							</span>
							<span>{t('mtr_rule_3')}</span>
						</li>
						<li className="flex items-center gap-2 bg-surface-base/60 p-2 rounded">
							<span className="material-symbols-outlined text-mana-blue text-size-16">
								chevron_right
							</span>
							<span>{t('mtr_rule_4')}</span>
						</li>
					</ul>
				</div>
			</div>
		</footer>
	);
};

export default DecklistFooter;
