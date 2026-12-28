import Logo from "@/components/Logo";
import Link from "next/link";
import { useTranslations } from "next-intl";
import SocialLinks from "@/components/Layout/Social/Footer";
import { endpoints } from "@/endpoints";

function Footer() {
    const t = useTranslations("footer");

    return (
        <footer className="w-full bg-surface-card px-5 py-10 sm:px-8">
            <div className="mx-auto flex w-full width-1280 flex-col gap-10 sm:px-6 lg:px-12">
                <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                    <div className="max-w-xl">
                        <div className="flex items-center gap-2">
                            <Logo />
                        </div>

                        <p className="body-copy mt-8 text-xs leading-6 text-slate-400">
                            {t("description")}
                        </p>
                    </div>

                    <nav aria-label="MTG Legacy Stats social channels" className="flex flex-wrap items-center gap-4">
                        <SocialLinks />
                    </nav>
                </div>

                <div className="flex flex-col gap-2">
                    <p className="body-copy text-xs leading-4 text-slate-400">
                        {t("copyright")}
                    </p>

                    <p className="body-copy text-size-11 leading-4 text-slate-400-80">
                        {t("trademark")}
                    </p>

                    <Link
                        className="mt-5 underline body-copy w-fit text-size-11 leading-4 text-gold transition-colors hover:text-primary"
                        href={endpoints.HTTP_LEGAL}
                    >
                        {t("legal")}
                    </Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;