import { expect, test, type Page } from '@playwright/test';
import { defaultLocale, localeMeta, locales } from '../../src/i18n/config';
import { getDictionary, localizedPath, type Page as SitePage } from '../../src/i18n/utils';

const origin = 'http://localhost:4321';
const pages: SitePage[] = ['home', 'faq', 'support'];
const metaOf = (locale: (typeof locales)[number], page: SitePage) => {
  const meta = getDictionary(locale).meta as Record<string, string>;
  return { title: meta[`${page}Title`] ?? meta.homeTitle, description: meta[`${page}Description`] ?? meta.homeDescription };
};

const attributes = (page: Page, selector: string, attribute: string) =>
  page.locator(selector).evaluateAll((nodes, name) => nodes.map((node) => node.getAttribute(name)), attribute);

for (const locale of locales) {
  for (const sitePage of pages) {
    test(`${locale} ${sitePage}: lang, título, descrição, canonical, hreflang e Open Graph`, async ({ page }) => {
      await page.goto(localizedPath(locale, sitePage));
      const { title, description } = metaOf(locale, sitePage);

      await expect(page.locator('html')).toHaveAttribute('lang', localeMeta[locale].lang);
      await expect(page).toHaveTitle(title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', description);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${origin}${localizedPath(locale, sitePage)}`);

      const alternates = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((nodes) =>
        nodes.map((node) => [node.getAttribute('hreflang'), node.getAttribute('href')]),
      );
      const expected = [
        ...locales.map((option) => [localeMeta[option].lang, `${origin}${localizedPath(option, sitePage)}`]),
        ['x-default', `${origin}${localizedPath(defaultLocale, sitePage)}`],
      ];
      expect(alternates).toEqual(expected);

      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', localeMeta[locale].ogLocale);
      expect(await attributes(page, 'meta[property="og:locale:alternate"]', 'content')).toEqual(
        locales.filter((option) => option !== locale).map((option) => localeMeta[option].ogLocale),
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${origin}${localizedPath(locale, sitePage)}`);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    });

    test(`${locale} ${sitePage}: o seletor de idioma mantém a página e o menu marca a versão atual`, async ({ page }) => {
      await page.goto(localizedPath(locale, sitePage));
      await page.locator('[data-language-menu] summary').click();
      const links = page.locator('[data-language-menu] [data-language-link]');
      await expect(links).toHaveCount(locales.length);
      for (const option of locales) {
        const link = links.filter({ hasText: localeMeta[option].label });
        await expect(link).toHaveAttribute('href', localizedPath(option, sitePage));
        await expect(link).toHaveAttribute('lang', localeMeta[option].lang);
        await expect(link).toHaveAttribute('hreflang', localeMeta[option].lang);
        if (option === locale) await expect(link).toHaveAttribute('aria-current', 'page');
        else await expect(link).not.toHaveAttribute('aria-current', 'page');
      }
    });
  }
}

test('trocar de idioma leva à mesma página no outro idioma', async ({ page }) => {
  await page.goto('/faq/');
  await page.locator('[data-language-menu] summary').click();
  await page.locator('[data-language-menu]').getByRole('link', { name: 'Italiano' }).click();
  await expect(page).toHaveURL('/it/faq/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(getDictionary('it').faq.title);
});

test('trocar de idioma na página inicial mantém a âncora aberta', async ({ page }) => {
  await page.goto('/#faq');
  await page.locator('[data-language-menu] summary').click();
  await page.locator('[data-language-menu]').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/#faq');
});

test('o navegador em outro idioma não redireciona a raiz', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'it-IT' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await context.close();
});

test('a página 404 não traz metadados de idioma nem Open Graph', async ({ page }) => {
  await page.goto('/nao-existe/');
  await expect(page.locator('link[rel="canonical"], link[rel="alternate"][hreflang], meta[property^="og:"]')).toHaveCount(0);
});

test('cada versão usa o selo da Google Play do próprio idioma', async ({ page }) => {
  const badgeNames: Record<string, string> = { 'pt-br': 'ptbr', 'pt-pt': 'ptpt', en: 'enus', es: 'eses', it: 'itit' };
  for (const locale of locales) {
    await page.goto(localizedPath(locale, 'home'));
    const sources = await attributes(page, 'main [data-play-badge] img', 'src');
    for (const source of sources) expect(source).toContain(badgeNames[locale]);
  }
});
