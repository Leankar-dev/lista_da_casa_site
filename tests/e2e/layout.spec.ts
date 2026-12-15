import { expect, test, type Page } from '@playwright/test';
import { locales } from '../../src/i18n/config';
import { getDictionary, localizedPath, mainSiteUrl } from '../../src/i18n/utils';
import { site } from '../../src/config/site';

const widths = [320, 768, 1024, 1440];

const badgeCode = { 'pt-br': 'ptbr', 'pt-pt': 'ptpt', en: 'enus', es: 'eses', it: 'itit' } as const;

const hasHorizontalScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

for (const locale of locales) {
  test.describe(`versão ${locale}`, () => {
    const t = getDictionary(locale);

    test('a logo da Leankar.dev é o primeiro item do cabeçalho e leva ao site principal na mesma aba', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const firstLink = page.locator('header a').first();
      await expect(firstLink).toHaveAttribute('href', mainSiteUrl(locale));
      await expect(firstLink).not.toHaveAttribute('target', /.+/);
      await expect(firstLink.getByRole('img', { name: 'Leankar.dev' })).toBeVisible();
      const leankarBeforeApp = await page.evaluate(() => {
        const links = [...document.querySelectorAll('header a')];
        return links.findIndex((link) => link.hasAttribute('data-leankar-link')) === 0;
      });
      expect(leankarBeforeApp).toBe(true);
    });

    test('o rodapé traz a atribuição de marca, o selo do idioma e a política publicada', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const footer = page.locator('footer');
      await expect(footer).toContainText(t.footer.trademark);
      const badge = footer.getByRole('img', { name: t.footer.badgeAlt });
      await expect(badge).toHaveAttribute('src', new RegExp(`GetItOnGP_${badgeCode[locale]}_`));
      await expect(footer.locator('a[data-play-badge]')).toHaveAttribute('href', site.playStoreUrl);
      const privacy = footer.getByRole('link', { name: new RegExp(t.footer.privacy) });
      await expect(privacy).toHaveAttribute('href', site.currentPrivacyUrl);
      await expect(privacy).toHaveAttribute('target', '_blank');
      await expect(privacy).toHaveAttribute('rel', /noopener/);
    });

    test('o seletor de idioma leva à mesma página nas outras versões', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const links = page.locator('footer [data-language-link]');
      await expect(links).toHaveCount(locales.length);
      for (const target of locales) {
        const link = page.locator(`footer [data-language-link][href="${localizedPath(target, 'home')}"]`);
        await expect(link).toHaveCount(1);
        if (target === locale) await expect(link).toHaveAttribute('aria-current', 'page');
        else await expect(link).not.toHaveAttribute('aria-current', /.*/);
      }
    });
  });
}

test('o primeiro foco é o link para pular ao conteúdo', async ({ page, browserName }) => {
  await page.goto('/');
  const skip = page.getByRole('link', { name: getDictionary('pt-br').a11y.skipToContent });
  if (browserName === 'webkit') await skip.focus();
  else await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await skip.press('Enter');
  await expect(page.locator('#content')).toBeFocused();
});

test('trocar de idioma pelo menu navega e muda o lang', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.locator('[data-language-menu] summary').click();
  await page.locator('[data-language-menu] [data-language-link][href="/es/"]').click();
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

for (const width of widths) {
  test(`sem rolagem horizontal e com a logo da Leankar no tamanho certo em ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    expect(await hasHorizontalScroll(page)).toBe(false);
    const box = await page.locator('[data-leankar-link]').boundingBox();
    const expected = width >= 768 ? 56 : 44;
    expect(box?.width).toBe(expected);
    expect(box?.height).toBe(expected);
  });
}

test('a logo da Leankar mantém o tamanho com a fonte do navegador ampliada', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html{font-size:200%}' });
  const box = await page.locator('[data-leankar-link]').boundingBox();
  expect(box?.width).toBe(44);
  expect(box?.height).toBe(44);
});

test.describe('menu em telas estreitas', () => {
  test.use({ viewport: { width: 360, height: 800 } });

  test('abre, fecha com Esc e devolve o foco ao botão', async ({ page }) => {
    await page.goto('/');
    const t = getDictionary('pt-br');
    const toggle = page.getByRole('button', { name: t.a11y.openMenu });
    const menu = page.locator('#site-menu');
    await expect(menu).toBeHidden();
    await toggle.click();
    await expect(page.getByRole('button', { name: t.a11y.closeMenu })).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toBeVisible();
    await expect(menu.getByRole('link', { name: t.nav.demo })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: t.a11y.openMenu })).toBeFocused();
  });
});

test('em telas largas não há botão de menu', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('[data-menu-toggle]')).toBeHidden();
  await expect(page.locator('#site-menu')).toBeVisible();
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });

  test('os links ficam visíveis e não há controle de tema nem botão de menu', async ({ page }) => {
    await page.goto('/');
    const t = getDictionary('pt-br');
    await expect(page.locator('#site-menu').getByRole('link', { name: t.nav.demo })).toBeVisible();
    await expect(page.locator('[data-menu-toggle]')).toBeHidden();
    await expect(page.locator('[data-theme-toggle]')).toBeHidden();
    expect(await hasHorizontalScroll(page)).toBe(false);
  });
});
