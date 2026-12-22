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
            <Stats></Stats>
            <CurrentEvents title={t('Current Leagues')}></CurrentEvents>
            <PastEvents title={t('Past Leagues')}></PastEvents>
            <div className="mb-20">
                <SocialCards></SocialCards>
            </div>
        </main>
    );
}

export default HomeComponent;