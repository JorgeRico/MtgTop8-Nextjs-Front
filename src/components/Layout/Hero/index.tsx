import type { ReactNode } from 'react';
import HeroBadges from '@/components/Layout/Hero/Badges';
import  { HeroInfoBadge } from '@/types/schemas/website/badge';

interface HeroProps {
	badges       : HeroInfoBadge[];
	description? : ReactNode;
	title        : ReactNode;
	titleSuffix? : ReactNode;
}

const Hero = ({badges, description, title, titleSuffix}: HeroProps) => (
	<section className="relative overflow-hidden rounded-xl bg-surface-container-low p-6 shadow-xl lg:p-8">
		<div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-container/10 blur-3xl" />
		<div className="pointer-events-none absolute -bottom-16 left-1/4 h-60 w-60 rounded-full bg-secondary-container/10 blur-3xl" />

		<div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
			<div className="max-w-3xl space-y-4">
				<div className="flex flex-wrap items-center gap-2">
					<HeroBadges badges={badges} />
				</div>

				<div className="space-y-2">
					<div className="flex flex-wrap items-baseline gap-3">
						<h1 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface sm:text-4xl lg:text-5xl">
							{title}
						</h1>
						{titleSuffix}
					</div>
					{description && (
						<p className="font-body text-sm leading-relaxed text-on-surface-variant sm:text-base">
							{description}
						</p>
					)}
				</div>
			</div>
		</div>
	</section>
);

export default Hero;
