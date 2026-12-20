import HeroBadges from '@/components/Layout/Hero/Badges';
import  { HeroProps } from '@/interfaces/badge';

const Hero = ({badges, description, title, titleSuffix, topRightBadges}: HeroProps) => (
	<section className="mb-10 relative overflow-hidden rounded-xl bg-surface-container-low py-6 px-6 shadow-xl lg:px-8">
		<div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-container/10 blur-3xl" />
		<div className="pointer-events-none absolute -bottom-16 left-1/4 h-60 w-60 rounded-full bg-secondary-container/10 blur-3xl" />
		{topRightBadges?.length ? (
			<div className="absolute right-6 top-6 z-20 flex justify-end lg:right-8">
				<HeroBadges badges={topRightBadges} />
			</div>
		) : null}

		<div className={`relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center ${topRightBadges?.length ? 'pt-10 lg:pt-0' : ''}`}>
			<div className="w-full space-y-4">
				<div className="flex flex-wrap items-center gap-2">
					<HeroBadges badges={badges} />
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

export default Hero;
