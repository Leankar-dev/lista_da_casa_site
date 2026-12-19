import type { Locale } from '@/i18n/config';

interface Currency {
  code: string;
  numberLocale: string;
}

export const site = {
  name: 'Lista da Casa',
  developer: 'Leankar.dev',
  developerUrl: 'https://leankar.dev',
  supportEmail: 'leankar.dev@gmail.com',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=dev.leankar.listadacasa',
  currentPrivacyUrl: 'https://leankar-dev.github.io/lista_da_casa_las_privacy_policy/',
  privacyApproved: false,
  analytics: {
    measurementId: 'G-8V438JPJTN',
    hostname: 'listadacasa.leankar.dev',
  },
  video: {
    src: '/video/lista-da-casa.mp4',
    poster: '/video/lista-da-casa-poster.jpg',
    uploadDate: '2026-10-31',
    duration: 'PT1M9S',
  },
} as const;

export const currencies: Record<Locale, Currency> = {
  'pt-br': { code: 'BRL', numberLocale: 'pt-BR' },
  'pt-pt': { code: 'EUR', numberLocale: 'pt-PT' },
  en: { code: 'USD', numberLocale: 'en-US' },
  es: { code: 'EUR', numberLocale: 'es-ES' },
  it: { code: 'EUR', numberLocale: 'it-IT' },
};

export const mainSitePaths: Record<Locale, string> = {
  'pt-br': '/',
  'pt-pt': '/',
  en: '/en/',
  es: '/es/',
  it: '/en/',
};
