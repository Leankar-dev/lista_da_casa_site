import { currencies, site } from '@/config/site';
import { localeMeta, type Locale } from '@/i18n/config';
import { faqCategories } from '@/i18n/faq';
import { getDictionary, localizedPath, type Page } from '@/i18n/utils';

export type JsonLd = Record<string, unknown>;

export const ogImageSize = { width: 1200, height: 630 } as const;

export const ogImagePath = (locale: Locale) => `/og/${locale}.jpg`;

const absolute = (origin: string | URL, path: string) => new URL(path, origin).href;

const organization = {
  '@type': 'Organization',
  name: site.developer,
  url: site.developerUrl,
};

function mobileApplication(locale: Locale, origin: string | URL, screenshots: string[]): JsonLd {
  const t = getDictionary(locale);
  return {
    '@type': 'MobileApplication',
    name: site.name,
    description: t.meta.homeDescription,
    url: absolute(origin, localizedPath(locale, 'home')),
    inLanguage: localeMeta[locale].lang,
    operatingSystem: 'Android',
    applicationCategory: 'ShoppingApplication',
    image: absolute(origin, '/icons/icon-512.png'),
    downloadUrl: site.playStoreUrl,
    installUrl: site.playStoreUrl,
    softwareRequirements: t.common.android,
    featureList: t.features.items.map((item) => `${item.title}. ${item.text}`),
    screenshot: screenshots.map((url, index) => ({
      '@type': 'ImageObject',
      contentUrl: url,
      name: t.gallery.items[index].title,
      caption: t.gallery.items[index].alt,
    })),
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: currencies[locale].code },
    author: organization,
    publisher: organization,
  };
}

function videoObject(locale: Locale, origin: string | URL): JsonLd {
  const t = getDictionary(locale);
  const transcript = t.video.scenes
    .map((scene) => [scene.title, scene.description, ...scene.onScreen].join('. '))
    .join('\n');
  return {
    '@type': 'VideoObject',
    name: t.video.title,
    description: t.video.description,
    thumbnailUrl: absolute(origin, site.video.poster),
    contentUrl: absolute(origin, site.video.src),
    uploadDate: site.video.uploadDate,
    duration: site.video.duration,
    transcript,
  };
}

function faqPage(locale: Locale): JsonLd {
  const t = getDictionary(locale);
  return {
    '@type': 'FAQPage',
    inLanguage: localeMeta[locale].lang,
    mainEntity: faqCategories
      .flatMap((category) => category.questions)
      .map((id) => ({
        '@type': 'Question',
        name: t.faq.questions[id].question,
        acceptedAnswer: { '@type': 'Answer', text: t.faq.questions[id].answer },
      })),
  };
}

export function structuredData(
  locale: Locale,
  page: Page,
  origin: string | URL,
  screenshots: string[] = [],
): JsonLd | undefined {
  if (page === 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [mobileApplication(locale, origin, screenshots), videoObject(locale, origin)],
    };
  }
  if (page === 'faq') return { '@context': 'https://schema.org', ...faqPage(locale) };
  return undefined;
}

export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');
}
