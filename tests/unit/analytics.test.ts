import { describe, expect, it, vi } from 'vitest';
import { site } from '../../src/config/site';
import { locales } from '../../src/i18n/config';
import { sitePrivacyLabel, sitePrivacyUrl } from '../../src/i18n/utils';
import { analyticsScript } from '../../src/lib/analytics';

function runOn(hostname: string, readyState: 'loading' | 'complete' = 'complete') {
  const appended: { src: string }[] = [];
  const window: { dataLayer?: IArguments[]; addEventListener: ReturnType<typeof vi.fn> } = {
    addEventListener: vi.fn(),
  };
  const document = {
    readyState,
    createElement: () => ({ src: '', async: false }),
    head: { appendChild: (node: { src: string }) => appended.push(node) },
  };
  const run = new Function('location', 'window', 'document', 'setTimeout', analyticsScript(site.analytics));
  run({ hostname }, window, document, (callback: () => void) => callback());
  return { appended, window };
}

describe('analytics', () => {
  it('não faz nada fora do domínio publicado', () => {
    for (const hostname of ['localhost', '127.0.0.1', 'leankar-dev.github.io']) {
      const { appended, window } = runOn(hostname);
      expect(appended).toEqual([]);
      expect(window.dataLayer).toBeUndefined();
    }
  });

  it('no domínio publicado enfileira a configuração e carrega o gtag', () => {
    const { appended, window } = runOn(site.analytics.hostname);
    expect(window.dataLayer?.map((command) => command[0])).toEqual(['js', 'config']);
    expect(appended.map((node) => node.src)).toEqual([
      `https://www.googletagmanager.com/gtag/js?id=${site.analytics.measurementId}`,
    ]);
  });

  it('espera o carregamento da página para baixar o gtag', () => {
    const { appended, window } = runOn(site.analytics.hostname, 'loading');
    expect(appended).toEqual([]);
    expect(window.addEventListener).toHaveBeenCalledWith('load', expect.any(Function), { once: true });
  });

  it('cada idioma aponta para a política do site principal', () => {
    expect(locales.map(sitePrivacyUrl)).toEqual([
      'https://leankar.dev/privacy.html',
      'https://leankar.dev/privacy.html',
      'https://leankar.dev/en/privacy.html',
      'https://leankar.dev/es/privacy.html',
      'https://leankar.dev/en/privacy.html',
    ]);
    expect(sitePrivacyLabel('it')).toContain('Privacy di questo sito (');
    expect(sitePrivacyLabel('en')).toBe('Website privacy');
  });
});
