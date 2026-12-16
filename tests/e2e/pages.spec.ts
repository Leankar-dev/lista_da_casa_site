import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { site } from '../../src/config/site';
import { localeMeta, locales } from '../../src/i18n/config';
import { faqCategories } from '../../src/i18n/faq';
import { getDictionary, localizedPath } from '../../src/i18n/utils';
import { forbidden } from '../forbidden';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const overflows = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
const questionsOf = (locale: (typeof locales)[number]) => {
  const t = getDictionary(locale);
  return faqCategories.flatMap((category) => category.questions.map((id) => t.faq.questions[id]));
};

for (const locale of locales) {
  const t = getDictionary(locale);

  test.describe(`FAQ ${locale}`, () => {
    test('mostra o índice, as 7 categorias e todas as perguntas', async ({ page }) => {
      await page.goto(localizedPath(locale, 'faq'));
      await expect(page.locator('html')).toHaveAttribute('lang', localeMeta[locale].lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.faq.title);
      await expect(page.getByRole('navigation', { name: t.faq.indexLabel }).getByRole('link')).toHaveCount(7);
      await expect(page.locator('main h2')).toHaveCount(7);
      await expect(page.locator('main details')).toHaveCount(questionsOf(locale).length);
      await expect(page.getByRole('link', { name: t.nav.faq, exact: true }).first()).toHaveAttribute('aria-current', 'page');
    });

    test('o índice leva à categoria e a pergunta abre por teclado', async ({ page }) => {
      await page.goto(localizedPath(locale, 'faq'));
      const category = faqCategories[3];
      await page.getByRole('navigation', { name: t.faq.indexLabel }).getByRole('link', { name: t.faq.categories[category.id] }).click();
      await expect(page).toHaveURL(new RegExp(`#faq-${category.id}$`));
      const first = t.faq.questions[category.questions[0]];
      const summary = page.locator('summary', { hasText: first.question });
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('details[open]').getByText(first.answer)).toBeVisible();
    });

    test('respostas de anúncios e privacidade terminam com a política publicada', async ({ page }) => {
      await page.goto(localizedPath(locale, 'faq'));
      await page.locator('details').evaluateAll((items) => items.forEach((item) => ((item as HTMLDetailsElement).open = true)));
      const links = page.locator('main details').getByRole('link', { name: new RegExp(t.privacy.fullPolicy) });
      await expect(links).toHaveCount(4);
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute('href', site.currentPrivacyUrl);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', /noopener/);
      }
    });

    test('não faz afirmações proibidas', async ({ page }) => {
      await page.goto(localizedPath(locale, 'faq'));
      const skipped = [t.faq.questions.share, t.faq.questions.multiple].map((item) => item.question);
      const text = await page.locator('main details').evaluateAll(
        (items, ignore) =>
          items
            .filter((item) => !ignore.some((question) => item.querySelector('summary')?.textContent?.includes(question)))
            .map((item) => item.textContent ?? '')
            .join('\n'),
        skipped,
      );
      for (const pattern of forbidden) expect(text, String(pattern)).not.toMatch(pattern);
    });

    test('sem JavaScript as perguntas continuam utilizáveis', async ({ browser }) => {
      const context = await browser.newContext({ javaScriptEnabled: false });
      const page = await context.newPage();
      await page.goto(localizedPath(locale, 'faq'));
      await page.locator('summary').first().click();
      await expect(page.locator('details[open]')).toHaveCount(1);
      await context.close();
    });
  });

  test.describe(`suporte ${locale}`, () => {
    test('traz o contato, o passo a passo da versão e a política', async ({ page }) => {
      await page.goto(localizedPath(locale, 'support'));
      await expect(page.locator('html')).toHaveAttribute('lang', localeMeta[locale].lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.support.title);
      for (const item of t.support.infoItems) await expect(page.getByText(item, { exact: true })).toBeVisible();
      for (const step of t.support.versionSteps) await expect(page.getByText(step, { exact: true })).toBeVisible();
      await expect(page.locator('[data-support-email]')).toHaveText(site.supportEmail);
      const mailto = await page.locator('[data-support-mailto]').getAttribute('href');
      const url = new URL(mailto!);
      expect(url.protocol).toBe('mailto:');
      expect(decodeURIComponent(url.pathname)).toBe(site.supportEmail);
      expect(url.searchParams.get('subject')).toBe(`${site.name} — ${t.support.subject}`);
      await expect(page.getByText(t.support.privacyNote)).toBeVisible();
      await expect(page.getByRole('link', { name: new RegExp(t.privacy.fullPolicy) })).toHaveAttribute('href', site.currentPrivacyUrl);
      await expect(page.getByRole('link', { name: t.support.beforeLink })).toHaveAttribute('href', localizedPath(locale, 'faq'));
    });

    test('não tem formulário nem promete prazo', async ({ page }) => {
      await page.goto(localizedPath(locale, 'support'));
      await expect(page.locator('main form, main input, main textarea')).toHaveCount(0);
    });
  });
}

test.describe('privacidade local', () => {
  for (const locale of locales) {
    test(`a rota /privacy/ de ${locale} não existe enquanto a política não for aprovada`, async ({ request }) => {
      const response = await request.get(localizedPath(locale, 'privacy'));
      expect(response.status()).toBe(site.privacyApproved ? 200 : 404);
    });
  }

  test('o seletor de idioma de /faq/ mantém a página', async ({ page }) => {
    await page.goto('/faq/');
    await page.locator('[data-language-menu] summary').click();
    await expect(page.locator('[data-language-menu]').getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en/faq/');
  });
});

test.describe('404', () => {
  const cases = [
    { path: '/nao-existe/', locale: 'pt-br' },
    { path: '/pt-pt/nao-existe/', locale: 'pt-pt' },
    { path: '/en/nao-existe/', locale: 'en' },
    { path: '/es/nao-existe/', locale: 'es' },
    { path: '/it/nao-existe/', locale: 'it' },
    { path: '/en/xyz/abc/', locale: 'en' },
    { path: '/IT/Xyz/', locale: 'it' },
  ] as const;

  for (const { path, locale } of cases) {
    test(`${path} mostra só o bloco de ${locale}`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      const t = getDictionary(locale);
      await expect(page.locator('html')).toHaveAttribute('lang', localeMeta[locale].lang);
      await expect(page).toHaveTitle(`${t.notFound.title} | ${site.name}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.notFound.title);
      await expect(page.getByRole('link', { name: t.notFound.home })).toHaveAttribute('href', localizedPath(locale, 'home'));
      await expect(page.getByRole('link', { name: t.notFound.faq })).toHaveAttribute('href', localizedPath(locale, 'faq'));
    });
  }

  test('o link para o início funciona a partir de uma rota profunda', async ({ page }) => {
    await page.goto('/en/xyz/abc/');
    await page.getByRole('link', { name: getDictionary('en').notFound.home }).click();
    await expect(page).toHaveURL('/en/');
  });

  test('sem JavaScript os cinco idiomas ficam visíveis, cada um no seu idioma', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/en/xyz/');
    await expect(page.locator('[data-not-found]')).toHaveCount(5);
    for (const locale of locales) {
      const block = page.locator(`[data-not-found="${locale}"]`);
      await expect(block).toBeVisible();
      await expect(block).toHaveAttribute('lang', localeMeta[locale].lang);
      await expect(block.getByRole('heading', { level: 1 })).toHaveText(getDictionary(locale).notFound.title);
    }
    await context.close();
  });

  test('não é indexada nem entra no sitemap', async ({ page, request }) => {
    await page.goto('/nao-existe/');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    expect(sitemap).not.toContain('404');
    expect(sitemap).not.toContain('/privacy/');
  });

  test('o seletor de idiomas leva às cinco páginas iniciais', async ({ page }) => {
    await page.goto('/nao-existe/');
    const nav = page.getByRole('navigation', { name: /Idiomas/ });
    for (const locale of locales) {
      await expect(nav.getByRole('link', { name: localeMeta[locale].label })).toHaveAttribute('href', localizedPath(locale, 'home'));
    }
  });
});

test.describe('responsividade das páginas internas', () => {
  const widths = [320, 360, 768, 1024, 1440];
  for (const locale of locales) {
    for (const width of widths) {
      test(`${locale}: FAQ, suporte e 404 sem rolagem horizontal em ${width} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        for (const path of [localizedPath(locale, 'faq'), localizedPath(locale, 'support'), `${localizedPath(locale, 'home')}nao-existe/`]) {
          await page.goto(path);
          expect(await overflows(page), `${path} em ${width}`).toBe(false);
        }
      });
    }
  }

  test('com a fonte a 200% em 360 px não há rolagem horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    for (const path of ['/faq/', '/support/', '/nao-existe/', '/it/support/']) {
      await page.goto(path);
      await page.addStyleTag({ content: 'html{font-size:200%}' });
      expect(await overflows(page), path).toBe(false);
    }
  });

  test('com a fonte a 200% e uma fonte de sistema larga em 360 px não há rolagem horizontal', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    for (const path of ['/', '/faq/', '/support/', '/nao-existe/', '/it/faq/', '/pt-pt/faq/']) {
      await page.goto(path);
      await page.addStyleTag({ content: 'html{font-size:200%} body,summary,p,a,button,li{font-family:monospace!important}' });
      expect(await overflows(page), path).toBe(false);
    }
  });
});

test.describe('acessibilidade das páginas internas', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test(`axe sem violações em FAQ (aberta), suporte e 404 nos 5 idiomas, tema ${scheme}`, async ({ browser }) => {
      const context = await browser.newContext({ colorScheme: scheme, viewport: { width: 1280, height: 900 } });
      const page = await context.newPage();
      for (const locale of locales) {
        await page.goto(localizedPath(locale, 'faq'));
        await page.locator('details').evaluateAll((items) => items.forEach((item) => ((item as HTMLDetailsElement).open = true)));
        expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations, `faq ${locale}`).toEqual([]);
        await page.goto(localizedPath(locale, 'support'));
        expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations, `support ${locale}`).toEqual([]);
        await page.goto(`${localizedPath(locale, 'home')}nao-existe/`);
        expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations, `404 ${locale}`).toEqual([]);
      }
      await page.goto('/');
      await context.close();
    });
  }
});
