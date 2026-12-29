'use client';

import ContactBreadcrumb from '@/components/Pages/Contact/Breadcrumb';
import ContactHero from '@/components/Pages/Contact/Hero';
import ContactForm from '@/components/Pages/Contact/BodyForm';
import SocialCards from '@/components/Layout/Social/Home/SocialCards';

const Contact = () => {
    return (
        <main>
            <div className="mb-5">
                <ContactBreadcrumb></ContactBreadcrumb>
            </div>
            <div className="mb-6 sm:mb-20">
                <ContactHero />
            </div>
            <div className="mb-10 sm:mb-15">
                <ContactForm />
            </div>
            <div className="mb-20">
                <SocialCards></SocialCards>
            </div>
        </main>
    );
};

export default Contact;
