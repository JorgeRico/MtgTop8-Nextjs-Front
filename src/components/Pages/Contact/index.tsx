'use client';

import ContactBreadcrumb from '@/components/Pages/Contact/Breadcrumb';
import ContactHeader from '@/components/Pages/Contact/Header';
import ContactForm from '@/components/Pages/Contact/BodyForm';
import Social from '@/components/Pages/Contact/Social';


const Contact = () => {
  return (
    <main className="relative w-full max-w-screen-xl mx-auto min-h-screen">
      <div className="flex flex-col items-start gap-8">
        <ContactBreadcrumb></ContactBreadcrumb>
        <ContactHeader />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <ContactForm />
          </section>

          <aside className="flex flex-col gap-6 lg:col-span-5">
            <Social />
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Contact;
