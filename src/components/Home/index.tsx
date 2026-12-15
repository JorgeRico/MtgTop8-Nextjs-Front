"use client";

import { useTranslations } from 'next-intl';
import Stats from "@/components/Home/Stats";
import CurrentEvents from "@/components/Home/Events/Current";
import PastEvents from "@/components/Home/Events/Past";
import SocialCards from "@/components/Social/Home/SocialCards";

const HomeComponent = () => {
    const t = useTranslations('home');

    return (
        <main>
            <Stats></Stats>
            <CurrentEvents title={t('Current Leagues')}></CurrentEvents>
            <PastEvents title={t('Past Leagues')}></PastEvents>
            <SocialCards></SocialCards>
        </main>
    );
}

export default HomeComponent;