"use client";

import Link from 'next/link';
import { useTranslations } from 'next-intl';

const Logo = () => {
    const t = useTranslations('alt-tags');

    return (
        <Link href="/" aria-label="MTG Legacy Stats home" className="group flex min-w-0 items-center gap-4 rounded-md pr-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400">
            <span className="flex shrink-0 items-center gap-1 rounded bg-surface-card p-1.5">
                <span className="size-2.5 rounded-full bg-slate-50 shadow-[0_0_8px_rgba(6,182,212,.8)] transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span className="size-2.5 rounded-full bg-[#06b6d4] shadow-[0_0_8px_rgba(6,182,212,.8)] transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span className="size-2.5 rounded-full bg-slate-400 shadow-[0_0_8px_rgba(148,163,184,.8)] transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span className="size-2.5 rounded-full bg-[#ef4444] shadow-[0_0_8px_rgba(239,68,68,.8)] transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span className="size-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,.8)] transition-transform duration-200 group-hover:-translate-y-0.5" />
            </span>

            <span className="min-w-0">
                <span className="flex items-center gap-1 mb-2">
                    <span className="font-brand truncate text-size-18 font-semibold leading-6 tracking-minus-0-45 text-slate-50">
                        {t('mtg legacy stats')}
                    </span>
                </span>
                <span className="font-interface hidden truncate text-size-11 font-bold leading-14 tracking-0-55 text-slate-400 sm:block">
                    {t('catalan tournaments & meta circuit')}
                </span>
            </span>
        </Link>
    );
};

export default Logo;