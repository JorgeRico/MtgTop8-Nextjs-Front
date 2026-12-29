"use client";

import Link from 'next/link';
import { useTranslations } from 'next-intl';

const Logo = ({ isHeader = false }: { isHeader?: boolean }) => {
    const t = useTranslations('alt-tags');

    const linkClasses = isHeader
        ? 'group flex shrink-0 items-center gap-4 rounded-md pr-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 max-420:gap-1.5 max-420:pr-0'
        : 'group flex min-w-0 items-center gap-4 rounded-md pr-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400';
    const dotsContainerClasses = isHeader
        ? 'flex shrink-0 items-center gap-1 rounded bg-surface-card p-1.5 max-420:gap-0.5 max-420:p-1'
        : 'flex shrink-0 items-center gap-1 rounded bg-surface-card p-1.5';
    const dotClasses = isHeader ? 'size-2.5 max-420:size-1.5' : 'size-2.5';
    const copyClasses = isHeader ? 'shrink-0' : 'min-w-0';
    const titleRowClasses = isHeader
        ? 'flex items-center gap-1 mb-2 max-420:mb-0'
        : 'flex items-center gap-1 mb-2';
    const titleClasses = isHeader
        ? 'font-brand whitespace-nowrap text-size-18 font-semibold leading-6 tracking-minus-0-45 text-slate-50 max-420:text-size-11'
        : 'font-brand truncate text-size-18 font-semibold leading-6 tracking-minus-0-45 text-slate-50';

    return (
        <Link href="/" aria-label="MTG Legacy Stats home" className={linkClasses}>
            <span className={dotsContainerClasses}>
                <span className={`${dotClasses} rounded-full bg-slate-50 shadow-cyan-glow-dot transition-transform duration-200 group-hover:-translate-y-0.5`} />
                <span className={`${dotClasses} rounded-full bg-cyan-500 shadow-cyan-glow-dot transition-transform duration-200 group-hover:-translate-y-0.5`} />
                <span className={`${dotClasses} rounded-full bg-slate-400 shadow-slate-glow-dot transition-transform duration-200 group-hover:-translate-y-0.5`} />
                <span className={`${dotClasses} rounded-full bg-red-500 shadow-red-glow-dot transition-transform duration-200 group-hover:-translate-y-0.5`} />
                <span className={`${dotClasses} rounded-full bg-emerald-500 shadow-emerald-glow-dot transition-transform duration-200 group-hover:-translate-y-0.5`} />
            </span>

            <span className={copyClasses}>
                <span className={titleRowClasses}>
                    <span className={titleClasses}>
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
