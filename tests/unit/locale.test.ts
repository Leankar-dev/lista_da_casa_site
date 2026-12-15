import { describe, expect, it } from 'vitest';
import { currencies, mainSitePaths } from '../../src/config/site';
import {
  astroLocales,
  defaultLocale,
  localeMeta,
  locales,
  sitemapLocales,
} from '../../src/i18n/config';
import { getLocalePaths, localizedPath } from '../../src/i18n/utils';

describe('idiomas', () => {
  it('são cinco, com pt-BR como padrão', () => {
    expect(locales).toEqual(['pt-br', 'pt-pt', 'en', 'es', 'it']);
    expect(defaultLocale).toBe('pt-br');
  });

  it.each(locales)('%s tem lang e og:locale', (locale) => {
    const { lang, ogLocale } = localeMeta[locale];
    expect(lang).toMatch(/^[a-z]{2}(-[A-Z]{2})?$/);
    expect(ogLocale).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
  });

  it('o Astro recebe caminho e código de cada idioma', () => {
    expect(astroLocales).toEqual([
      { path: 'pt-br', codes: ['pt-BR'] },
      { path: 'pt-pt', codes: ['pt-PT'] },
      { path: 'en', codes: ['en'] },
      { path: 'es', codes: ['es'] },
      { path: 'it', codes: ['it'] },
    ]);
  });

  it('o sitemap mapeia cada caminho para o seu código', () => {
    expect(sitemapLocales).toEqual({
      'pt-br': 'pt-BR',
      'pt-pt': 'pt-PT',
      en: 'en',
      es: 'es',
      it: 'it',
    });
  });
});

describe('caminhos', () => {
  it('o idioma padrão não tem prefixo', () => {
    expect(localizedPath('pt-br', 'home')).toBe('/');
    expect(localizedPath('pt-br', 'faq')).toBe('/faq/');
  });

  it('os demais têm prefixo e barra final', () => {
    expect(localizedPath('pt-pt', 'home')).toBe('/pt-pt/');
    expect(localizedPath('en', 'faq')).toBe('/en/faq/');
    expect(localizedPath('it', 'support')).toBe('/it/support/');
  });

  it('inclui a âncora quando informada', () => {
    expect(localizedPath('es', 'home', 'demo')).toBe('/es/#demo');
  });

  it('gera uma rota por idioma, sem parâmetro no padrão', () => {
    const paths = getLocalePaths();
    expect(paths).toHaveLength(locales.length);
    expect(paths[0]).toEqual({ params: { lang: undefined }, props: { locale: 'pt-br' } });
    expect(paths.map((path) => path.params.lang)).toEqual([undefined, 'pt-pt', 'en', 'es', 'it']);
  });
});

describe('moeda e site principal', () => {
  it('segue a tabela idioma → moeda do responsável', () => {
    expect(currencies).toEqual({
      'pt-br': { code: 'BRL', numberLocale: 'pt-BR' },
      'pt-pt': { code: 'EUR', numberLocale: 'pt-PT' },
      en: { code: 'USD', numberLocale: 'en-US' },
      es: { code: 'EUR', numberLocale: 'es-ES' },
      it: { code: 'EUR', numberLocale: 'it-IT' },
    });
  });

  it('a logo da Leankar.dev leva ao site principal na versão certa', () => {
    expect(mainSitePaths).toEqual({
      'pt-br': '/',
      'pt-pt': '/',
      en: '/en/',
      es: '/es/',
      it: '/en/',
    });
  });
});
