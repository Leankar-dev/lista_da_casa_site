import { expect, test, type Locator, type Page } from '@playwright/test';
import { getDictionary } from '../../src/i18n/utils';

const t = getDictionary('pt-br');
const it = getDictionary('it');
const normalize = (text: string) => text.replace(/ /g, ' ');

async function openMenuIfCollapsed(page: Page) {
  const toggle = page.locator('[data-menu-toggle]');
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(page.locator('#site-menu')).toBeVisible();
  }
}

test('jornada completa: demonstração, FAQ, suporte e troca de idioma', async ({ page, hasTouch }) => {
  const press = (target: Locator) => (hasTouch ? target.tap() : target.click());

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.hero.title);
  await expect(page.locator('[data-leankar-link]')).toBeVisible();

  await openMenuIfCollapsed(page);
  await press(page.locator('#site-menu').getByRole('link', { name: t.nav.demo }));
  await expect(page).toHaveURL(/#demo$/);
  await expect(page.locator('#demo')).toBeInViewport();

  const rows = page.locator('#demo [data-items] > li');
  await page.getByRole('checkbox', { name: 'Detergente' }).check();
  await page.locator('#demo [data-field="name"]').fill('Arroz');
  await page.locator('#demo [data-field="quantity"]').fill('2');
  await page.locator('#demo [data-field="price"]').fill('5,50');
  await press(page.locator('#demo form button[type="submit"]'));
  await expect(rows).toHaveCount(4);
  expect(normalize(await page.locator('#demo [data-estimated]').innerText())).toBe('R$ 54,50');

  await press(page.getByRole('button', { name: t.demo.finalize }));
  const summary = page.locator('#demo [data-summary]');
  await expect(summary).toBeVisible();
  expect(normalize(await summary.locator('[data-summary-spent]').innerText())).toBe('R$ 8,70');
  await press(page.getByRole('button', { name: t.demo.newList }));
  await expect(page.locator('#demo [data-board]')).toBeVisible();
  await expect(rows).toHaveCount(3);

  await openMenuIfCollapsed(page);
  await press(page.locator('#site-menu').getByRole('link', { name: t.nav.faq }));
  await expect(page).toHaveURL(/\/faq\/$/);
  const firstQuestion = page.locator('main details').first();
  await press(firstQuestion.locator('summary'));
  await expect(firstQuestion).toHaveAttribute('open', '');
  await expect(firstQuestion.locator('p').first()).toBeVisible();

  await openMenuIfCollapsed(page);
  await press(page.locator('#site-menu').getByRole('link', { name: t.nav.support }));
  await expect(page).toHaveURL(/\/support\/$/);
  await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();

  await openMenuIfCollapsed(page);
  await press(page.locator('[data-language-menu] summary'));
  await press(page.locator('[data-language-menu] [data-language-link][href="/it/support/"]'));
  await expect(page).toHaveURL(/\/it\/support\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(it.support.title);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('o vídeo e a transcrição estão na página e a transcrição abre por toque ou clique', async ({ page, hasTouch }) => {
  await page.goto('/#video');
  await expect(page.locator('#video video')).toHaveAttribute('preload', 'none');
  const transcript = page.locator('#video details');
  await (hasTouch ? transcript.locator('summary').tap() : transcript.locator('summary').click());
  await expect(transcript).toHaveAttribute('open', '');
  await expect(transcript.locator('ol > li')).toHaveCount(t.video.scenes.length);
});

test('o selo da Google Play do cabeçalho e do hero abrem a loja em nova aba', async ({ page }) => {
  await page.goto('/');
  const badges = page.locator('a[href^="https://play.google.com/"]');
  expect(await badges.count()).toBeGreaterThan(0);
  for (const badge of await badges.all()) {
    await expect(badge).toHaveAttribute('target', '_blank');
    await expect(badge).toHaveAttribute('rel', /noopener/);
  }
});
