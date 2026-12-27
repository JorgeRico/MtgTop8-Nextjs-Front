'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import HeroBadges from '@/components/Layout/Hero/Badges';
import { ShareButton } from '@/components/Share';
import { baseUrl } from '@/endpoints';
import { HeroInfoBadge, HeroProps } from '@/interfaces/utils/badge';

const Hero = ({ badges, description, title, titleSuffix, topRightBadges, shareTitle, shareUrl }: HeroProps) => {
	const pathname = usePathname();
	const [currentUrl, setCurrentUrl] = useState(shareUrl ?? `${baseUrl}${pathname ?? ''}`);

	useEffect(() => {
		if (!shareUrl) setCurrentUrl(window.location.href);
	}, [pathname, shareUrl]);

	const hasTopRight = Boolean(topRightBadges?.length);
	const allBadges: HeroInfoBadge[] = shareTitle
		? [
			{
				key  : 'share',
				node : <ShareButton url={shareUrl ?? currentUrl} title={shareTitle} />
			},
			...badges
		]
		: badges;

	return (
		<section className="mb-10 relative rounded-xl bg-surface-container-low py-6 px-6 shadow-xl lg:px-8">
			<div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
				<div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-container/10 blur-3xl" />
				<div className="absolute -bottom-16 left-1/4 h-60 w-60 rounded-full bg-secondary-container/10 blur-3xl" />
			</div>
			{hasTopRight ? (
				<div className="absolute right-6 top-6 z-20 hidden flex-wrap items-center justify-end gap-3 lg:flex lg:right-8">
					<HeroBadges badges={topRightBadges!} />
				</div>
			) : null}

			<div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
				<div className="w-full space-y-4">
					<div className="flex min-w-0 flex-wrap items-center gap-2">
						<HeroBadges badges={allBadges} className="contents" />
						{hasTopRight ? <HeroBadges badges={topRightBadges!} className="contents lg:hidden" /> : null}
					</div>

					<div className="space-y-2 mt-7">
						<div className="flex flex-wrap items-baseline gap-3 mb-3">
							<h1 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface sm:text-4xl lg:text-5xl">
								{title}
							</h1>
							<span className="ml-3">{titleSuffix}</span>
						</div>
						{description && (
							<p className="font-body text-sm leading-relaxed sm:text-base">
								{description}
							</p>
						)}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
