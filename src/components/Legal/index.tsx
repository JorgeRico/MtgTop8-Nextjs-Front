'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import Breadcrumb from '@/components/Layout/Breadcrumb';
import Hero from '@/components/Layout/Hero';
import { endpoints } from '@/endpoints';
import { HeroInfoBadge } from '@/interfaces/utils/badge';

const Legal = () => {
	const t = useTranslations('legal');

	const badges: HeroInfoBadge[] = [
		{ key: 'notice', label: t('badge'), tone: 'gold' }
	];

	const richTags = {
		strong: (chunks: React.ReactNode) => <strong className="text-mana-white">{chunks}</strong>,
		em: (chunks: React.ReactNode) => <em>{chunks}</em>,
		contact: (chunks: React.ReactNode) => (
			<Link className="hover:text-primary underline underline-offset-2 text-gold" href={endpoints.HTTP_CONTACT}>
				{chunks}
			</Link>
		),
		wizards: (chunks: React.ReactNode) => (
			<Link
				className="hover:text-primary underline underline-offset-2 text-gold"
				href="https://magic.wizards.com/"
				rel="noopener noreferrer"
				target="_blank"
			>
				{chunks}
			</Link>
		),
		scryfall: (chunks: React.ReactNode) => (
			<Link
				className="hover:text-primary underline underline-offset-2 text-gold"
				href="https://scryfall.com/"
				rel="noopener noreferrer"
				target="_blank"
			>
				{chunks}
			</Link>
		),
		manaCodex: (chunks: React.ReactNode) => (
			<Link
				className="hover:text-primary underline underline-offset-2 text-gold"
				href="https://www.mana-codex.com/"
				rel="noopener noreferrer"
				target="_blank"
			>
				{chunks}
			</Link>
		)
	};

	const sections = [
		{ key: 'owner', paragraphs: ['body'] },
		{ key: 'purpose', paragraphs: ['body1', 'body2'] },
		{ key: 'ip', paragraphs: ['body1', 'body2', 'body3'] },
		{ key: 'disclaimer', paragraphs: ['body'] },
		{ key: 'third_party', paragraphs: ['body'] },
		{ key: 'law', paragraphs: ['body'] }
	];

	return (
		<main>
			<div className="mb-5">
				<Breadcrumb
					ariaLabel = {t('breadcrumb')}
					items     = {[
						{href: '/', icon: 'home', label: t('breadcrumb_home')},
						{label: t('breadcrumb')}
					]}
				/>
			</div>

			<Hero
				badges      = {badges}
				description = {t('description')}
				title       = {t('title')}
			/>

			<div className="mt-25 flex flex-col gap-space-md mb-space-2xl">
				<div className="w-auto self-end rounded-xl p-space-md shadow-md">
					<p className="font-label-sm text-label-sm text-slate-400">
						{t('last_updated')}
					</p>
				</div>

				{sections.map((section) => (
					<section className="mb-3 bg-surface-card rounded-xl p-space-md shadow-md md:p-space-lg" key={section.key}>
						<div className="flex flex-col gap-space-xs">
							<h2 className="font-headline-sm text-headline-sm text-mana-white">
								{t(`${section.key}_title`)}
							</h2>
							{section.paragraphs.map((paragraph) => (
								<p className="font-body-sm text-body-sm text-mana-black leading-relaxed" key={paragraph}>
									{t.rich(`${section.key}_${paragraph}`, richTags)}
								</p>
							))}
						</div>
					</section>
				))}

				<div className="mb-10 bg-surface-card rounded-xl p-space-md shadow-md md:p-space-lg">
					<p className="font-label-sm text-label-sm text-slate-400">
						{t.rich('see_also', richTags)}
					</p>
				</div>
			</div>
		</main>
	);
};

export default Legal;
