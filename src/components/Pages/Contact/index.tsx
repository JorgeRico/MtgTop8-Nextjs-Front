'use client';

import ContactBreadcrumb from '@/components/Pages/Contact/Breadcrumb';
import ContactHeader from '@/components/Pages/Contact/Header';
import ContactForm from '@/components/Pages/Contact/BodyForm';
import Social from '@/components/Pages/Contact/Social';
import '@/app/styles/contact.css';

const Contact = () => {
	return (
		<main className="contact-shell">
			<div className="contact-content">
				<ContactBreadcrumb></ContactBreadcrumb>
				<ContactHeader />

				<div className="contact-grid">
					<section className="contact-grid__main">
						<ContactForm />
					</section>

					<aside className="contact-grid__aside contact-aside">
						<Social />
					</aside>
				</div>
			</div>
		</main>
	);
};

export default Contact;