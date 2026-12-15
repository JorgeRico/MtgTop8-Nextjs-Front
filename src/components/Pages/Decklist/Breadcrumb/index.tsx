import { useTranslations } from 'next-intl';
import Breadcrumb from '@/components/Layout/Breadcrumb';

const DecklistBreadcrumb = () => {
	const t = useTranslations('decklist');

	return (
		<Breadcrumb
			ariaLabel={t('breadcrumb_current')}
			items={[
				{href: '/', icon: 'home', label: t('breadcrumb_home')},
				{label: t('breadcrumb_current')}
			]}
		/>
	);
};

export default DecklistBreadcrumb;