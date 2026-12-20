'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { endpoints } from "@/endpoints";
import ContactSupport from '@/components/Icons/ContactSupport';
import Gavel from '@/components/Icons/Gavel';

const Rulebook = () => {
	const t = useTranslations('rulebook');

	return (
		<section className="mt-10 mb-10 bg-surface-card rounded-xl p-space-md md:p-space-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md shadow-lg">
			<div className="flex items-start gap-space-md">
				<span className="material-symbols-outlined text-primary text-size-26">
					<Gavel className="text-gold"></Gavel>
				</span>
				<div className="flex flex-col gap-space-xs">
					<h2 className="font-headline-sm text-headline-sm text-mana-white">
						{t('title')}
					</h2>
					<p className="font-body-sm text-body-sm text-mana-black max-w-2xl">
						{t('text')}
					</p>
					<p className="font-label-sm text-label-sm text-mana-black uppercase">
						{t('note')}
					</p>
				</div>
			</div>
			<Link
				className="px-space-md py-space-sm rounded-lg bg-surface-elevated hover:bg-primary-container hover:text-white text-on-surface font-label-md text-label-md transition-colors flex items-center gap-2 shrink-0"
				href={endpoints.HTTP_CONTACT}
			>
				<ContactSupport></ContactSupport>
				<span>{t('contact')}</span>
			</Link>
		</section>
	);
};

export default Rulebook;
