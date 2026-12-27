export interface Locale {
	code : string;
	name : string;
}

export interface Props {
	currentLocale    : Locale;
	onLanguageChange : (locale: string) => Promise<void>;
};