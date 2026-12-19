import { mainSitePaths, site } from '@/config/site';
import { defaultLocale, locales, type Locale } from './config';
import en from './en';
import es from './es';
import it from './it';
import ptBr, { type Dictionary } from './pt-br';
import ptPt from './pt-pt';

const dictionaries: Record<Locale, Dictionary> = {
  'pt-br': ptBr,
  'pt-pt': ptPt,
  en,
  es,
  it,
};

export type Page = 'home' | 'faq' | 'support' | 'privacy';

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function localizedPath(locale: Locale, page: Page, hash = ''): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  const path = page === 'home' ? '/' : `/${page}/`;
  return `${prefix}${path}${hash ? `#${hash}` : ''}`;
}

export function getLocalePaths() {
  return locales.map((locale) => ({
    params: { lang: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}

export function mainSiteUrl(locale: Locale): string {
  return new URL(mainSitePaths[locale], site.developerUrl).href;
}

export function privacyHref(locale: Locale): string {
  return site.privacyApproved ? localizedPath(locale, 'privacy') : site.currentPrivacyUrl;
}

export function sitePrivacyUrl(locale: Locale): string {
  return new URL('privacy.html', mainSiteUrl(locale)).href;
}

export function withEnglishNote(locale: Locale, text: string): string {
  return locale === 'en' ? text : `${text} ${getDictionary(locale).common.inEnglish}`;
}

export function sitePrivacyLabel(locale: Locale): string {
  const label = getDictionary(locale).footer.sitePrivacy;
  return mainSitePaths[locale] === mainSitePaths.en ? withEnglishNote(locale, label) : label;
}

export function privacyLabel(locale: Locale): string {
  return withEnglishNote(locale, getDictionary(locale).footer.privacy);
}
