import { expect, test, type Page } from '@playwright/test';
import { appLocales, locales } from '../../src/i18n/config';
import { site } from '../../src/config/site';
import { getDictionary, localizedPath } from '../../src/i18n/utils';
import { forbidden } from '../forbidden';

const sectionIds = ['demo', 'features', 'privacy', 'gallery', 'video', 'about', 'requirements', 'faq', 'download'];

const overflows = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

for (const locale of locales) {
  test.describe(`página inicial ${locale}`, () => {
    const t = getDictionary(locale);

    test('traz o título, as seções na ordem e os textos do idioma', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.hero.title);
      await expect(page).toHaveTitle(t.meta.homeTitle);
      const order = await page.evaluate(
        (ids) => ids.map((id) => [...document.querySelectorAll('main section[id]')].findIndex((el) => el.id === id)),
        sectionIds,
      );
      expect(order).toEqual([...order].sort((a, b) => a - b));
      expect(order.every((index) => index >= 0)).toBe(true);
      await expect(page.locator('#demo h2')).toHaveText(t.demo.title);
      await expect(page.locator('#features h2')).toHaveText(t.features.title);
      await expect(page.locator('#features article')).toHaveCount(6);
      await expect(page.locator('#gallery figure')).toHaveCount(8);
      await expect(page.locator('#faq details')).toHaveCount(3);
      await expect(page.locator('#about h2')).toHaveText(t.about.title);
      await expect(page.locator('#requirements h2')).toHaveText(t.requirements.title);
    });

    test('mostra o sobre o app com a história, as tecnologias e o rodapé com Flutter', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const about = page.locator('#about');
      for (const paragraph of t.about.paragraphs) await expect(about).toContainText(paragraph);
      await expect(about.getByRole('list', { name: t.about.techLabel }).getByRole('listitem')).toHaveText(['Flutter', 'SQLite', 'Drift']);
      const madeWith = page.locator('footer p', { hasText: t.footer.heartLabel });
      await expect(madeWith).toHaveCount(1);
      await expect(madeWith).toContainText('Flutter');
      await expect(madeWith.locator('[aria-hidden="true"]')).toHaveText('♥');
    });

    test('mostra os requisitos em uma lista de definições com a política publicada', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const section = page.locator('#requirements');
      await expect(section.locator('dt')).toHaveText(t.requirements.rows.map((row) => row.label));
      await expect(section.locator('dd')).toHaveText(t.requirements.rows.map((row) => row.value));
      await expect(section.locator('dd').nth(1)).toContainText('Android 7.0');
      const policy = section.getByRole('link', { name: new RegExp(t.privacy.fullPolicy) });
      await expect(policy).toHaveAttribute('href', site.currentPrivacyUrl);
      await expect(policy).toHaveAttribute('target', '_blank');
    });

    test('o aviso do idioma do app só aparece onde o app não existe', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const notices = page.getByText(t.common.appLanguages, { exact: true });
      await expect(notices).toHaveCount(appLocales.includes(locale) ? 0 : 2);
    });

    test('avisa que capturas e vídeo estão em português do Brasil fora do pt-BR', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const galleryNote = page.locator('#gallery').getByText(t.gallery.languageNote, { exact: true });
      await expect(galleryNote).toHaveCount(locale === 'pt-br' ? 0 : 1);
      await expect(page.locator('#video')).toContainText(t.video.caption);
      if (locale === 'pt-br') await expect(page.locator('#video')).not.toContainText(t.video.languageNote);
      else await expect(page.locator('#video')).toContainText(t.video.languageNote);
    });

    test('o texto visível não contém nenhuma afirmação proibida', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      await page.locator('details').evaluateAll((items) => items.forEach((item) => ((item as HTMLDetailsElement).open = true)));
      const text = await page.locator('main').innerText();
      for (const pattern of forbidden) expect(text, String(pattern)).not.toMatch(pattern);
    });

    test('o resumo de privacidade usa só as frases permitidas e a política publicada', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      const band = page.locator('#privacy');
      for (const point of t.privacy.points) await expect(band).toContainText(point);
      const policy = band.getByRole('link', { name: new RegExp(t.privacy.fullPolicy) });
      await expect(policy).toHaveAttribute('href', site.currentPrivacyUrl);
      await expect(policy).toHaveAttribute('target', '_blank');
      await expect(policy).toHaveAttribute('rel', /noopener/);
    });

    test('as âncoras do menu e os links do FAQ existem', async ({ page }) => {
      await page.goto(localizedPath(locale, 'home'));
      await expect(page.locator('#demo')).toHaveCount(1);
      await expect(page.locator('#features')).toHaveCount(1);
      await expect(page.locator('#faq').getByRole('link', { name: t.faqPreview.seeAll })).toHaveAttribute(
        'href',
        localizedPath(locale, 'faq'),
      );
    });
  });
}

test.describe('selo da Google Play', () => {
  const viewports = [
    { width: 360, height: 640 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ];

  for (const viewport of viewports) {
    test(`aparece inteiro sem rolagem em ${viewport.width}×${viewport.height}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      const box = await page.locator('#hero-title').locator('xpath=ancestor::section//a[@data-play-badge]').boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height);
      expect(box!.height).toBeGreaterThanOrEqual(48);
    });
  }

  test('todos os selos levam à Google Play em nova aba, sem alterar a proporção', async ({ page }) => {
    await page.goto('/');
    const badges = page.locator('main [data-play-badge]');
    await expect(badges).toHaveCount(2);
    for (const badge of await badges.all()) {
      await expect(badge).toHaveAttribute('href', site.playStoreUrl);
      await expect(badge).toHaveAttribute('target', '_blank');
      await expect(badge).toHaveAttribute('rel', /noopener/);
      const box = await badge.locator('img').boundingBox();
      expect(box!.width / box!.height).toBeCloseTo(238.96 / 70.87, 1);
    }
  });
});

test.describe('imagens', () => {
  test('só a imagem do hero é prioritária e todas têm texto alternativo e dimensões', async ({ page }) => {
    await page.goto('/');
    const images = await page.locator('main img').evaluateAll((items) =>
      items.map((item) => ({
        alt: item.getAttribute('alt'),
        width: item.getAttribute('width'),
        height: item.getAttribute('height'),
        loading: item.getAttribute('loading'),
        priority: item.getAttribute('fetchpriority'),
        inHero: !!item.closest('#hero-title ~ *, section[aria-labelledby="hero-title"]'),
        isBadge: !!item.closest('[data-play-badge]'),
      })),
    );
    expect(images.length).toBeGreaterThan(10);
    for (const image of images) {
      expect(image.alt).not.toBeNull();
      expect(image.width).toBeTruthy();
      expect(image.height).toBeTruthy();
    }
    const prioritized = images.filter((image) => image.priority === 'high');
    expect(prioritized).toHaveLength(1);
    expect(prioritized[0].inHero).toBe(true);
    const phones = images.filter((image) => !image.inHero && !image.isBadge && image.alt !== '');
    expect(phones.every((image) => image.loading === 'lazy')).toBe(true);
  });

  test('capturas têm texto alternativo descritivo do idioma', async ({ page }) => {
    await page.goto('/en/');
    const t = getDictionary('en');
    for (const item of t.gallery.items) {
      await expect(page.locator(`#gallery img[alt="${item.alt}"]`)).toHaveCount(1);
    }
  });
});

test.describe('vídeo', () => {
  test('é local, sem autoplay, com capa e transcrição fechada', async ({ page, request }) => {
    await page.goto('/');
    const video = page.locator('#video video');
    await expect(video).toHaveAttribute('controls', '');
    await expect(video).toHaveAttribute('playsinline', '');
    await expect(video).toHaveAttribute('preload', 'none');
    await expect(video).toHaveAttribute('poster', site.video.poster);
    await expect(video).not.toHaveAttribute('autoplay', /.*/);
    await expect(video.locator('track')).toHaveCount(0);
    expect((await request.get(site.video.src)).status()).toBe(200);
    expect((await request.get(site.video.poster)).status()).toBe(200);
    await expect(page.locator('#video details')).not.toHaveAttribute('open', /.*/);
  });

  test('a transcrição tem as 8 cenas e abre pelo teclado', async ({ page }) => {
    await page.goto('/');
    const t = getDictionary('pt-br');
    const summary = page.locator('#video summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#video details')).toHaveAttribute('open', '');
    await expect(page.locator('#video ol > li')).toHaveCount(8);
    await expect(page.locator('#video ol')).toContainText(t.video.scenes[7].onScreen[0]);
  });

  test('em pt-PT o texto da tela é marcado como português do Brasil', async ({ page }) => {
    await page.goto('/pt-pt/');
    await expect(page.locator('#video q[lang="pt-BR"]').first()).toBeAttached();
  });
});

test.describe('FAQ resumido', () => {
  test('abre e fecha por teclado e mostra a política nas respostas sobre anúncios e dados', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('#faq details');
    await items.nth(0).locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(items.nth(0)).toHaveAttribute('open', '');
    await page.keyboard.press('Space');
    await expect(items.nth(0)).not.toHaveAttribute('open', /.*/);
    await items.nth(1).locator('summary').click();
    await items.nth(2).locator('summary').click();
    await expect(items.nth(0).locator('a')).toHaveCount(0);
    for (const index of [1, 2]) await expect(items.nth(index).locator('a')).toHaveAttribute('href', site.currentPrivacyUrl);
  });
});

test.describe('galeria', () => {
  test('em telas estreitas rola na horizontal e é focável', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');
    const region = page.locator('#gallery [role="region"]');
    await expect(region).toHaveAttribute('tabindex', '0');
    const scrolls = await region.evaluate((el) => el.scrollWidth > el.clientWidth);
    expect(scrolls).toBe(true);
    expect(await overflows(page)).toBe(false);
  });

  test('de 1024 px em diante vira grade de 4 colunas', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/');
    const tops = await page.locator('#gallery figure').evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().top)));
    expect(new Set(tops.slice(0, 4)).size).toBe(1);
    expect(tops[4]).toBeGreaterThan(tops[0]);
    expect(new Set(tops.slice(4)).size).toBe(1);
  });
});

test.describe('responsividade', () => {
  for (const width of [320, 360, 768, 1024, 1440]) {
    test(`sem rolagem horizontal em ${width} px nos cinco idiomas`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const locale of locales) {
        await page.goto(localizedPath(locale, 'home'));
        expect(await overflows(page), locale).toBe(false);
      }
    });
  }

  test('com a fonte do navegador a 200% não há rolagem horizontal em 360 px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/');
    await page.addStyleTag({ content: 'html{font-size:200%}' });
    expect(await overflows(page)).toBe(false);
  });
});
