export const locales = ['pt-br', 'pt-pt', 'en', 'es', 'it'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pt-br';

interface LocaleMeta {
  lang: string;
  ogLocale: string;
  label: string;
}

export const localeMeta: Record<Locale, LocaleMeta> = {
  'pt-br': { lang: 'pt-BR', ogLocale: 'pt_BR', label: 'Português (Brasil)' },
  'pt-pt': { lang: 'pt-PT', ogLocale: 'pt_PT', label: 'Português (Portugal)' },
  en: { lang: 'en', ogLocale: 'en_US', label: 'English' },
  es: { lang: 'es', ogLocale: 'es_ES', label: 'Español' },
  it: { lang: 'it', ogLocale: 'it_IT', label: 'Italiano' },
};

export const astroLocales = locales.map((locale) => ({
  path: locale,
  codes: [localeMeta[locale].lang] as [string],
}));

export const sitemapLocales = Object.fromEntries(
  locales.map((locale) => [locale, localeMeta[locale].lang]),
);

export const appLocales: readonly Locale[] = ['pt-br', 'pt-pt', 'en', 'es'];
