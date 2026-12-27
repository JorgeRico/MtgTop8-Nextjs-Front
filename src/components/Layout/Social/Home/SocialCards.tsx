import { useTranslations } from 'next-intl';
import { socialLinks } from '@/types/constants/website/social';
import '@/app/styles/social.css';
import SocialCard from '@/components/Layout/Social/Home/Item';

const SocialCards = () => {
    const t = useTranslations('broadcast');

    return (
        <main>
            <section className="broadcast-hub relative flex w-full min-w-0 items-center justify-between gap-7 rounded-xl bg-surface-card p-6 shadow-card-soft max-1050:flex-col max-1050:items-stretch max-700:justify-center max-700:gap-6 max-700:rounded-none max-700:px-5 max-700:py-6" aria-labelledby="broadcast-heading">
                <div className="broadcast-copy flex min-w-0 max-w-broadcast-copy basis-broadcast flex-col items-start gap-1 max-1050:basis-auto">
                    <div className="flex mb-2 items-center gap-2 font-inter-bold text-size-11 font-bold leading-14 tracking-0-55 text-mana-red">
                        <span className="live-dot size-2.5 shrink-0 animate-live-dot rounded-full bg-mana-red shadow-live-pulse motion-reduce:animate-none" aria-hidden="true"/>
                        <span>{t('community_broadcast_hub')}</span>
                    </div>
                    <h1 id="broadcast-heading" className="mb-2 font-jakarta-semibold text-size-18 font-semibold leading-6 text-mana-white">
                        {t('follow_catalan_legacy_online')}
                    </h1>
                    <p className="max-w-broadcast-copy font-inter-regular text-size-12 font-normal leading-6 text-mana-black">
                        {t('watch_feature_match_replays')}
                    </p>
                </div>

                <nav className="social-grid flex shrink-0 items-start gap-2 max-1050:grid max-1050:grid-cols-4 max-700:grid-cols-2 max-420:grid-cols-1" aria-label={t('catalan_legacy_social_channels')}>
                    {socialLinks.map((link) => (
                        <SocialCard key={link.name} link={link} />
                    ))}
                </nav>
            </section>
        </main>
    );
};

export default SocialCards;
