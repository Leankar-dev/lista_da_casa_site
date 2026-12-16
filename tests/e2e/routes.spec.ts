import { expect, test } from '@playwright/test';
import { defaultLocale, localeMeta, locales } from '../../src/i18n/config';
import { getDictionary, localizedPath } from '../../src/i18n/utils';

const origin = 'http://localhost:4321';

for (const locale of locales) {
  test(`a página inicial de ${locale} abre no idioma certo`, async ({ page }) => {
    const response = await page.goto(localizedPath(locale, 'home'));
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', localeMeta[locale].lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(getDictionary(locale).hero.title);
  });
}

test('o idioma padrão não existe com prefixo', async ({ request }) => {
  const response = await request.get(`/${defaultLocale}/`);
  expect(response.status()).toBe(404);
});

test('o sitemap lista as cinco versões com hreflang', async ({ request }) => {
  const index = await request.get('/sitemap-index.xml');
  expect(index.status()).toBe(200);
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  for (const locale of locales) {
    expect(sitemap).toContain(`<loc>${origin}${localizedPath(locale, 'home')}</loc>`);
    expect(sitemap).toContain(`hreflang="${localeMeta[locale].lang}"`);
  }
});
