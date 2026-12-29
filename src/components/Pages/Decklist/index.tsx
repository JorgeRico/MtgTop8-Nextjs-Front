import DecklistBreadcrumb from '@/components/Pages/Decklist/Breadcrumb';
import DecklistHero from '@/components/Pages/Decklist/Hero';
import DecklistForm from '@/components/Forms/Decklist';
import DecklistFooter from '@/components/Pages/Decklist/Footer';
import SocialCards from '@/components/Layout/Social/Home/SocialCards';

const Decklist = () => {
	return (
		<main className="w-full bg-surface-base min-h-screen">
			<div className="flex flex-col w-full">
				<div className="relative w-full">
					<div className="flex flex-wrap items-center justify-between gap-4 mb-5">
						<DecklistBreadcrumb />
					</div>
                    <div className="mb-6 sm:mb-20">
					    <DecklistHero />
                    </div>
                    <div className="mb-10 sm:mb-15">
                        <DecklistForm />
                    </div>
					<div className="mb-5 sm:mb-10">
                        <DecklistFooter />
                    </div>
                    <div className="mb-20">
                        <SocialCards></SocialCards>
                    </div>
				</div>
			</div>
		</main>
	);
};

export default Decklist;