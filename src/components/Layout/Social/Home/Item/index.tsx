import { socialLinks } from '@/types/constants/website/social';
import '@/app/styles/social.css';
import Link from 'next/dist/client/link';

const SocialCard = ({link}: {link: (typeof socialLinks)[number]}) => {
    const { Icon } = link;

    return (
        <Link
            className    = "social-card flex min-w-max flex-col items-start gap-1 rounded-lg bg-surface-container p-3 text-inherit no-underline transition-all duration-160 ease-contact motion-reduce:transition-none hover:z-1 hover:-translate-y-0.5 hover:bg-social-card-hover hover:shadow-social-hover focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mana-white max-1050:min-w-0"
            data-node-id = {link.nodeId}
            href         = {link.href}
            target       = "_blank"
            rel          = "noreferrer"
            aria-label   = {`Visit ${link.name}: ${link.detail}`}
        >
            <span className="flex min-h-social-card-top w-full items-center justify-between gap-7">
                <Icon
                    width={link.iconWidth}
                    height={link.iconHeight}
                    className={`${link.class_name} max-w-none shrink-0`}
                />
                <span
                    className="-mt-1.25 rounded px-1.5 py-0.5 font-inter-bold text-size-10 font-bold leading-15"
                    style={{color: link.accent, backgroundColor: link.tint}}
                >
                    {link.label_footer}
                </span>
            </span>
            <span className="w-full mt-3 mb-2 pl-1.25 pt-1 font-inter-semibold text-size-12 font-semibold leading-4 tracking-0-24 text-mana-white">
                {link.name}
            </span>
            <span className="whitespace-nowrap pl-1.25 font-inter-regular text-size-12 font-normal leading-4 text-mana-black">
                {link.detail}
            </span>
        </Link>
    );
};

export default SocialCard;
