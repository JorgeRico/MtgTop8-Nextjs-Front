import DecklistBreadcrumb from '@/components/Pages/Decklist/Breadcrumb';
import DecklistHeader from '@/components/Pages/Decklist/Header';
import DecklistForm from '@/components/Forms/Decklist';
import DecklistFooter from '@/components/Pages/Decklist/Footer';

const Decklist = () => {
	return (
		<main className="w-full bg-surface-base min-h-screen">
			<div className="flex flex-col w-full">
				<div className="relative w-full py-space-lg">
					{/* Ambient glow orbs */}
					<div className="absolute top-10 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
					<div className="absolute top-1/2 right-10 w-80 h-80 bg-mana-blue/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

					<div className="flex flex-wrap items-center justify-between gap-4 mb-space-md">
						<DecklistBreadcrumb />
					</div>
					<DecklistHeader />
					<DecklistForm />
					<DecklistFooter />
				</div>
			</div>
		</main>
	);
};

export default Decklist;