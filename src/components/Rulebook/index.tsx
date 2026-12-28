'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { endpoints } from "@/endpoints";
import ContactSupport from '@/components/Icons/ContactSupport';
import Gavel from '@/components/Icons/Gavel';

const Rulebook = () => {
	const t = useTranslations('rulebook');

	return (
		<section className="flex w-full min-w-0 flex-col items-start justify-between gap-space-md rounded-xl bg-surface-card p-space-md shadow-lg md:flex-row md:items-center md:p-space-lg">
			<div className="flex w-full min-w-0 items-start gap-space-md">
				<span className="material-symbols-outlined shrink-0 text-primary text-size-26">
					<Gavel className="text-gold"></Gavel>
				</span>
				<div className="flex min-w-0 flex-col gap-space-xs">
					<h2 className="font-headline-sm text-headline-sm text-mana-white">
						{t('title')}
					</h2>
					<p className="mt-3 font-label-sm text-label-sm text-mana-black uppercase">
						{t('note')}
					</p>
				</div>
			</div>
            <div className="flex gap-5 md:w-auto sm:w-auto sm:items-center sm:ml-8 sm:mt-2">
                <Link
                    className="inline-flex max-w-full items-center gap-2 rounded-lg border border-darkgray/50 bg-primary-container/90 px-space-md py-space-sm hover:bg-primary-container/50"
                    href={endpoints.HTTP_CONTACT}
                >
                    <ContactSupport className="shrink-0"></ContactSupport>
                    <span className="truncate">{t('contact')}</span>
                </Link>
            </div>
		</section>
	);
};

export default Rulebook;
