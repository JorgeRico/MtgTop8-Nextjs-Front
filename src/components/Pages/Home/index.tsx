"use client";

import { useTranslations } from 'next-intl';
import Stats from "@/components/Pages/Home/Stats";
import CurrentEvents from "@/components/Pages/Home/Events/Current";
import PastEvents from "@/components/Pages/Home/Events/Past";
import SocialCards from "@/components/Layout/Social/Home/SocialCards";

const HomeComponent = () => {
    const t = useTranslations('home');

    return (
        <main>
            <div className="mb-6 sm:mb-20">
                <Stats></Stats>
            </div>
            <div className="mb-6 sm:mb-20">
                <CurrentEvents title={t('Current Leagues')}></CurrentEvents>
            </div>
            <div className="mb-10">
                <PastEvents title={t('Past Leagues')}></PastEvents>
            </div>
            <div className="mb-20">
                <SocialCards></SocialCards>
            </div>
        </main>
    );
}

export default HomeComponent;