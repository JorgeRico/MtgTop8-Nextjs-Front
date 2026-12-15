import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { baseUrl } from '@/types/server/baseUrl';
import { seo_tags } from '@/components/Seo/Tags';
import type { StaticMetadataProps, StaticPageMetadataOptions, EntityMetadataProps, EntityPageMetadata } from '@/types/schemas/website/seo';

export async function getPageMetadata(
	{ params }: StaticMetadataProps,
	{
		namespace,
		path           = '',
		titleKey       = 'title',
		descriptionKey = 'description'
	}: StaticPageMetadataOptions
): Promise<Metadata> {
	const { locale } = await params;
	const t          = await getTranslations({locale, namespace});

	return seo_tags(t(titleKey), t(descriptionKey), `${baseUrl}${path}`);
}

export async function getEntityMetadata(
	{params }: EntityMetadataProps,
	build: (
		args: {
			id     : string;
			locale : string;
			t      : Awaited<ReturnType<typeof getTranslations>>;
		}
	) => Promise<EntityPageMetadata>
): Promise<Metadata> {
	const { locale, id }              = await params;
	const t                           = await getTranslations({locale, namespace: 'seo-tags'});
	const { title, description, url } = await build({id, locale, t});

	return seo_tags(title, description, `${baseUrl}${url}`);
}
