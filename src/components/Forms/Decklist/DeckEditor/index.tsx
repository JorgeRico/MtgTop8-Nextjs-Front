'use client';

import { useTranslations } from 'next-intl';
import TextAreaField from '@/components/Forms/TextArea';
import { DeckEditorProps } from '@/interfaces/utils/pdf';
import CheckCircle from '@/components/Icons/CheckCircle';
import Error from '@/components/Icons/Error';
import ViewColumn from '@/components/Icons/ViewColumn';
import AutoStories from '@/components/Icons/AutoStories';

const textareaClassName = 'w-full bg-surface-base text-mana-white rounded-lg p-3.5 font-stat-mono text-body-md placeholder:text-mana-black/40 focus:outline-none focus:ring-2 shadow-inner resize-y leading-relaxed tracking-wide contact-form-control w-full rounded-md border border-border-subtle bg-surface-base p-4 text-on-surface font-inter-regular text-size-14 font-normal leading-5 transition-colors duration-160 ease-contact outline-none placeholder:text-mana-black placeholder:opacity-100 hover:border-surface-container-highest focus:border-mana-blue focus:bg-surface-elevated';

const DeckEditor = ({ isMainboardValid, isSideboardValid, mainboard, mainboardCount, onChange, sideboard, sideboardCount }: DeckEditorProps) => {
	const t = useTranslations('decklist');

	return (
		<section className="lg:col-span-5 flex flex-col gap-space-md">
			<div className="bg-surface-card rounded-xl p-space-lg shadow-lg flex flex-col gap-space-sm relative mb-5">
				<div className="flex flex-wrap items-center justify-between gap-2 pb-space-xs mb-1">
					<div className="flex items-center gap-2">
						<ViewColumn className="text-mana-blue"></ViewColumn>
						<h2 className="font-headline-sm text-headline-sm text-mana-white">
							{t('mainboard_title')}
						</h2>
					</div>
					<div className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-stat-mono text-label-md shadow-sm ${isMainboardValid ? 'bg-mana-green/15 text-mana-green' : 'bg-error-container/20 text-error'}`}>
						{isMainboardValid ? <CheckCircle></CheckCircle> : <Error></Error> }
						<span>{mainboardCount}</span> / 60 {t('cards')}
					</div>
				</div>
				<TextAreaField
					containerClassName = "relative"
					id                 = "mainboard-input"
					name               = "mainboard"
					onChange           = {onChange}
					placeholder        = {t('mainboard_placeholder')}
					rows               = {12}
					textareaClassName  = {`${textareaClassName} focus:ring-mana-blue`}
					value              = {mainboard}
				/>
				<div className="flex items-center justify-between text-xs text-mana-black font-body-sm pt-1">
					<span>{t('mainboard_note')}</span>
					<span className={`font-semibold ${isMainboardValid ? 'text-mana-green' : 'text-error'}`}>
						{isMainboardValid
							? t('mainboard_ok')
							: t('mainboard_under_minimum')}
					</span>
				</div>
			</div>

			<div className="bg-surface-card rounded-xl p-space-lg shadow-lg flex flex-col gap-space-sm relative">
				<div className="flex flex-wrap items-center justify-between gap-2 pb-space-xs">
					<div className="flex items-center gap-2">
						<AutoStories className="text-arcane-gold"></AutoStories>
						<h2 className="font-headline-sm text-headline-sm text-mana-white">
							{t('sideboard_title')}
						</h2>
					</div>
					<div className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-stat-mono text-label-md shadow-sm ${isSideboardValid ? 'bg-mana-green/15 text-mana-green' : 'bg-error-container/20 text-error'}`}>
						<span className="material-symbols-outlined text-size-16">
							{isSideboardValid ? <CheckCircle></CheckCircle> : <Error></Error>}
						</span>
						<span>{sideboardCount}</span> / 15 {t('cards')}
					</div>
				</div>
				<TextAreaField
					containerClassName = "relative"
					id                 = "sideboard-input"
					name               = "sideboard"
					onChange           = {onChange}
					placeholder        = {t('sideboard_placeholder')}
					rows               = {6}
					textareaClassName  = {`${textareaClassName} focus:ring-arcane-gold`}
					value              = {sideboard}
				/>
				<div className="flex items-center justify-between text-xs text-mana-black font-body-sm pt-1">
					<span>{t('sideboard_note')}</span>
					<span className={`font-semibold ${isSideboardValid ? 'text-mana-green' : 'text-error'}`}>
						{isSideboardValid ? t('sideboard_ok') : t('sideboard_too_many')}
					</span>
				</div>
			</div>
		</section>
	);
};

export default DeckEditor;