import {useTranslations} from 'next-intl';
import Breadcrumb from '@/components/Layout/Breadcrumb';

const DecklistBreadcrumb = () => {
	const t = useTranslations('decklist');

	return (
		<div className="flex flex-wrap items-center justify-between gap-4 mb-space-md">
			<Breadcrumb
				ariaLabel={t('breadcrumb_current')}
				items={[
					{href: '/', icon: 'home', label: t('breadcrumb_home')},
					{label: t('breadcrumb_current')}
				]}
			/>
		</div>
	);
};

export default DecklistBreadcrumb;
