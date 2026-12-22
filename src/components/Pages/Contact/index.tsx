'use client';

import ContactBreadcrumb from '@/components/Pages/Contact/Breadcrumb';
import ContactHero from '@/components/Pages/Contact/Hero';
import ContactForm from '@/components/Pages/Contact/BodyForm';
import SocialCards from '@/components/Layout/Social/Home/SocialCards';

const Contact = () => {
    return (
        <main >
            
                <ContactBreadcrumb></ContactBreadcrumb>
                <div className="mt-5 mb-20">
                    <ContactHero />
                </div>
                <div className="mb-20">
                    <ContactForm />
                </div>
                <div className="mb-20">
                    <SocialCards></SocialCards>
                </div>
        </main>
    );
};

export default Contact;
