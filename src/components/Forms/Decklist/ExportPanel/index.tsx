'use client';

import { useTranslations } from 'next-intl';
import ActionButton from '@/components/Forms/ActionButton';
import { DecklistExportPanelProps } from '@/types/schemas/website/pdf';

const ExportPanel = ({ deckName, errorMessage, event, format, fullName, isMainboardValid, isSideboardValid, mainboardCount, onCopyPlaintext, playerId, showButton, showError, sideboardCount }: DecklistExportPanelProps) => {
	const t       = useTranslations('decklist');
	const isLegal = isMainboardValid && isSideboardValid;

	return (
		<section className="bg-surface-card rounded-xl p-space-lg md:p-space-xl shadow-2xl mb-space-xl relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-r from-primary-container/10 via-transparent to-mana-blue/10 pointer-events-none"></div>
				<div className="relative z-10 flex flex-col gap-space-lg">
					<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
						<div>
							<span className="font-label-sm text-label-sm text-primary uppercase tracking-widest font-bold">
								{t('verification_engine')}
							</span>
							<h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-mana-white">
								{t('sheet_inspection')}
							</h3>
						</div>
						<div className="flex items-center gap-2">
							<span className="px-3 py-1 rounded bg-surface-elevated text-mana-white font-label-md text-label-md flex items-center gap-1.5 shadow-sm">
							<span className="material-symbols-outlined text-size-16 text-mana-green">
								lock
							</span>
							{t('a4_ready')}
							</span>
						</div>
					</div>

					<div className="bg-surface-base rounded-lg p-space-md shadow-inner grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-body-md">
						<div className="flex flex-col">
							<span className="text-mana-black uppercase font-label-sm text-size-10">
								{t('preview_pilot')}
							</span>
							<span className="text-mana-white font-headline-sm text-body-lg font-bold truncate">
								{fullName || '—'}
							</span>
							<span className="text-primary font-mono text-size-11">
								{playerId ? `ID: ${playerId}` : '—'}
							</span>
						</div>
						<div className="flex flex-col">
							<span className="text-mana-black uppercase font-label-sm text-size-10">
								{t('preview_event')}
							</span>
							<span className="text-mana-white font-semibold truncate">
								{event || '—'}
							</span>
							<span className="text-mana-black text-size-11">
								{t('format_prefix')}{' '}
								<strong className="text-mana-blue">{format}</strong>
							</span>
						</div>
						<div className="flex flex-col">
							<span className="text-mana-black uppercase font-label-sm text-size-10">
								{t('preview_archetype')}
							</span>
							<span className="text-mana-white font-semibold truncate">
								{deckName || '—'}
							</span>
							<span className="text-mana-black text-size-11">
								{t('colors_prefix')}{' '}
								<strong className="text-mana-red">{t('colors_value')}</strong>
							</span>
						</div>
						<div className="flex flex-col">
							<span className="text-mana-black uppercase font-label-sm text-size-10">
								{t('preview_totals')}
							</span>
							<div className="flex items-center gap-2 mt-0.5">
								<span className={`font-stat-mono text-body-lg font-bold ${isLegal ? 'text-mana-green' : 'text-error'}`}>
									{mainboardCount} / {sideboardCount}
								</span>
								<span className={`material-symbols-outlined text-size-18 ${isLegal ? 'text-mana-green' : 'text-error'}`}>
									verified_user
								</span>
							</div>
							<span className={`text-size-11 ${isLegal ? 'text-mana-green' : 'text-error'}`}>
								{isLegal ? t('decklist_legal') : t('decklist_illegal')}
							</span>
						</div>
					</div>

					<div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-space-md pt-space-xs">
						<ActionButton
							disabled              = {!showButton}
							leadingIcon           = "picture_as_pdf"
							leadingIconClassName  = "text-size-24"
							trailingIcon          = "arrow_forward"
							trailingIconClassName = "text-size-20 transition-transform group-hover:translate-x-1"
							type                  = "submit"
							variant               = "primary"
						>
							{t('generate_pdf')}
						</ActionButton>
						<div className="flex items-center gap-2">
							<ActionButton
								leadingIcon          = "content_copy"
								leadingIconClassName = "text-size-18 text-mana-blue"
								onClick              = {onCopyPlaintext}
								title                = {t('copy_plaintext')}
								variant              = "secondary"
							>
								{t('copy_plaintext')}
							</ActionButton>
							<ActionButton
								leadingIcon          = "print"
								leadingIconClassName = "text-size-18 text-arcane-gold"
								onClick              = {() => window.print()}
								title                = {t('print_direct')}
								variant              = "secondary"
							>
								{t('print_direct')}
							</ActionButton>
						</div>
					</div>

				{showError === true && (
					<div
						className="flex items-center gap-2 rounded-lg bg-error-container/20 px-3.5 py-2.5 text-error text-xs font-body-sm"
						role="alert"
					>
						<span className="material-symbols-outlined text-size-18">
						error
						</span>
						<span>{errorMessage}</span>
					</div>
				)}
				
			</div>
		</section>
	);
};

export default ExportPanel;