import {useTranslations} from 'next-intl';
import {socialLinks} from '@/types/constants/social';
import '@/app/styles/social.css';
import Link from 'next/dist/client/link';

const SocialCards = () => {
  const t = useTranslations('broadcast');

  const SocialCard = ({link}: {link: (typeof socialLinks)[number]}) => {
    const {Icon} = link;

    return (
      <Link
        className="social-card flex min-w-max flex-col items-start gap-1 rounded-lg bg-surface-container p-3 text-inherit no-underline transition-all duration-160 ease-contact hover:z-1 hover:-translate-y-0.5 hover:bg-social-card-hover hover:shadow-social-hover focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mana-white"
        data-node-id={link.nodeId}
        href={link.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${link.name}: ${link.detail}`}
      >
        <span className="flex min-h-social-card-top w-full items-center justify-between gap-7">
          <Icon
            width={link.iconWidth}
            height={link.iconHeight}
            className={`${link.class_name} block max-w-none shrink-0`}
          />
          <span
            className="-mt-1.25 rounded px-1.5 py-0.5 font-inter-bold text-size-10 font-bold leading-15"
            style={{color: link.accent, backgroundColor: link.tint}}
          >
            {link.label_footer}
          </span>
        </span>
        <span className="w-full pl-1.25 pt-1 font-inter-semibold text-size-12 font-semibold leading-4 tracking-0-24 text-mana-white">
          {link.name}
        </span>
        <span className="whitespace-nowrap pl-1.25 font-inter-regular text-size-12 font-normal leading-4 text-mana-black">
          {link.detail}
        </span>
      </Link>
    );
  };

  return (
    <main className="mb-20">
      <section
        className="broadcast-hub relative flex w-full min-w-0 items-center justify-between gap-7 rounded-xl bg-surface-card p-6 shadow-card-soft"
        aria-labelledby="broadcast-heading"
      >
        <div className="broadcast-copy flex min-w-0 max-w-broadcast-copy basis-broadcast flex-col items-start gap-1">
          <div className="flex items-center gap-2 font-inter-bold text-size-11 font-bold leading-14 tracking-0-55 text-mana-red">
            <span
              className="live-dot size-2.5 shrink-0 animate-live-dot rounded-full bg-mana-red shadow-live-pulse"
              aria-hidden="true"
            />
            <span>{t('community_broadcast_hub')}</span>
          </div>
          <h1
            id="broadcast-heading"
            className="font-jakarta-semibold text-size-18 font-semibold leading-6 text-mana-white"
          >
            {t('follow_catalan_legacy_online')}
          </h1>
          <p className="max-w-broadcast-copy font-inter-regular text-size-12 font-normal leading-4 text-mana-black">
            {t('watch_feature_match_replays')}
          </p>
        </div>

        <nav
          className="social-grid flex shrink-0 items-start gap-2"
          aria-label={t('catalan_legacy_social_channels')}
        >
          {socialLinks.map((link) => (
            <SocialCard key={link.name} link={link} />
          ))}
        </nav>
      </section>
    </main>
  );
};

export default SocialCards;
