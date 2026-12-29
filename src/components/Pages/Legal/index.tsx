'use client';

import Breadcrumb from '@/components/Pages/Legal/Breadcrumb';
import Hero from '@/components/Pages/Legal/Hero';
import Content from '@/components/Pages/Legal/Content';

const Legal = () => {
	return (
		<main>
			<div className="mb-5">
				<Breadcrumb></Breadcrumb>
			</div>

            <div className="mb-6 sm:mb-20">
                <Hero></Hero>
            </div>		

			<div className="mt-0 sm:mt-25 flex flex-col gap-space-md mb-space-2xl">
				<Content></Content>
			</div>
		</main>
	);
};

export default Legal;
