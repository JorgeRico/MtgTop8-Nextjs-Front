export interface StaticMetadataProps {
	params: Promise<{locale: string}>;
}

export interface StaticPageMetadataOptions {
	namespace       : string;
	path?           : string;
	titleKey?       : string;
	descriptionKey? : string;
}

export interface EntityMetadataProps {
	params: Promise<{locale: string; id: string}>;
}

export interface EntityPageMetadata {
	title       : string;
	description : string;
	url         : string;
}