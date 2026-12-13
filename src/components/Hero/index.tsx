import type {ReactNode} from 'react';
import HeroInfo, {HeroInfoBadge} from '@/components/Hero/Info';

interface HeroProps {
  badges: HeroInfoBadge[];
  description?: ReactNode;
  title: ReactNode;
  titleSuffix?: ReactNode;
}

const Hero = ({badges, description, title, titleSuffix}: HeroProps) => (
  <section className="relative overflow-hidden rounded-xl bg-surface-container-low p-6 shadow-xl lg:p-8">
    <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-container/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-16 left-1/4 h-60 w-60 rounded-full bg-secondary-container/10 blur-3xl" />

    <HeroInfo
      badges={badges}
      description={description}
      title={title}
      titleSuffix={titleSuffix}
    />
  </section>
);

export default Hero;
