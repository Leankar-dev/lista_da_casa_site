import { expect, test } from '@playwright/test';
import { themeStorageKey } from '../../src/lib/theme';
import { getDictionary } from '../../src/i18n/utils';
import { themes } from '../../src/styles/tokens';

const t = getDictionary('pt-br');
const rgb = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
};

const background = (page: import('@playwright/test').Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

const button = (page: import('@playwright/test').Page, label: string) =>
  page.locator('[data-theme-toggle]').getByRole('button', { name: label });

test.use({ viewport: { width: 1440, height: 900 } });

for (const scheme of ['light', 'dark'] as const) {
  test(`sem escolha salva, o tema segue o sistema (${scheme})`, async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: scheme });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.*/);
    expect(await background(page)).toBe(rgb(themes[scheme].bg));
    await expect(button(page, t.theme.auto)).toHaveAttribute('aria-pressed', 'true');
    await context.close();
  });
}

test('a escolha manual vale sobre o sistema, é guardada e sobrevive ao recarregamento', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'light' });
  const page = await context.newPage();
  await page.goto('/');
  await button(page, t.theme.dark).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await background(page)).toBe(rgb(themes.dark.bg));
  await expect(button(page, t.theme.dark)).toHaveAttribute('aria-pressed', 'true');
  await expect(button(page, t.theme.auto)).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate((key) => localStorage.getItem(key), themeStorageKey)).toBe('dark');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(button(page, t.theme.dark)).toHaveAttribute('aria-pressed', 'true');
  await context.close();
});

test('automático remove a escolha guardada', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.addInitScript(([key]) => localStorage.setItem(key, 'light'), [themeStorageKey]);
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await background(page)).toBe(rgb(themes.light.bg));
  await button(page, t.theme.auto).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.*/);
  expect(await background(page)).toBe(rgb(themes.dark.bg));
  expect(await page.evaluate((key) => localStorage.getItem(key), themeStorageKey)).toBeNull();
  await context.close();
});

test('a cor da barra do navegador acompanha a escolha manual e volta no automático', async ({ page }) => {
  await page.goto('/');
  const colors = () =>
    page.evaluate(() =>
      [...document.querySelectorAll('meta[name="theme-color"]')].map((meta) => meta.getAttribute('content')),
    );
  expect(await colors()).toEqual([themes.light.bg, themes.dark.bg]);
  await button(page, t.theme.dark).click();
  expect(await colors()).toEqual([themes.dark.bg, themes.dark.bg]);
  await button(page, t.theme.auto).click();
  expect(await colors()).toEqual([themes.light.bg, themes.dark.bg]);
});

test('o alternador funciona pelo teclado', async ({ page }) => {
  await page.goto('/');
  const dark = button(page, t.theme.dark);
  await dark.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const light = button(page, t.theme.light);
  await light.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('o tema escolhido é aplicado antes do conteúdo ser exibido', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'light' });
  const page = await context.newPage();
  await page.addInitScript(([key]) => localStorage.setItem(key, 'dark'), [themeStorageKey]);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const dataTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  expect(dataTheme).toBe('dark');
  await context.close();
});
