'use client';

import ContactBreadcrumb from '@/components/Pages/Contact/Breadcrumb';
import ContactHero from '@/components/Pages/Contact/Hero';
import ContactForm from '@/components/Pages/Contact/BodyForm';
import SocialCards from '@/components/Layout/Social/Home/SocialCards';

const Contact = () => {
    return (
        <main >
            
                <ContactBreadcrumb></ContactBreadcrumb>
                <div className="mt-5">
                <ContactHero />
                </div>

                
                    
                        <ContactForm />
                    
                
                <SocialCards></SocialCards>
            
        </main>
    );
};

export default Contact;
