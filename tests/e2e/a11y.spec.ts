import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { locales } from '../../src/i18n/config';
import { localizedPath } from '../../src/i18n/utils';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const schemes = ['light', 'dark'] as const;

const violations = async (page: Page) => (await new AxeBuilder({ page }).withTags(tags).analyze()).violations;

for (const locale of locales) {
  for (const scheme of schemes) {
    test(`axe sem violações em ${locale}, tema ${scheme}`, async ({ browser }) => {
      const context = await browser.newContext({ colorScheme: scheme, viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await page.goto(localizedPath(locale, 'home'));
      expect(await violations(page)).toEqual([]);
      await context.close();
    });
  }
}

for (const scheme of schemes) {
  test(`axe sem violações com o menu e o seletor de idioma abertos, tema ${scheme}`, async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: scheme, viewport: { width: 360, height: 800 } });
    const page = await context.newPage();
    await page.goto('/');
    await page.locator('[data-menu-toggle]').click();
    await page.locator('[data-language-menu] summary').click();
    expect(await violations(page)).toEqual([]);
    await context.close();
  });
}

for (const scheme of schemes) {
  test(`axe sem violações na demonstração com erros, marcada e no resumo, tema ${scheme}`, async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: scheme, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto('/');
    await page.locator('#demo form button[type="submit"]').click();
    expect(await violations(page)).toEqual([]);
    await page.getByRole('checkbox', { name: 'Detergente' }).check();
    expect(await violations(page)).toEqual([]);
    await page.getByRole('button', { name: 'Finalizar Compra' }).click();
    expect(await violations(page)).toEqual([]);
    await page.locator('#video summary').click();
    await page.locator('#faq details').nth(2).locator('summary').click();
    expect(await violations(page)).toEqual([]);
    await context.close();
  });
}
