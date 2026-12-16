import { expect, test, type Page } from '@playwright/test';
import { locales } from '../../src/i18n/config';
import { site } from '../../src/config/site';
import { getDictionary, localizedPath, type Page as SitePage } from '../../src/i18n/utils';
import { ogImagePath, ogImageSize } from '../../src/lib/seo';

const origin = 'http://localhost:4321';
const pages: SitePage[] = ['home', 'faq', 'support'];

function jpegSize(bytes: Buffer) {
  let offset = 2;
  while (offset < bytes.length) {
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xc3) return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) };
    offset += 2 + length;
  }
  return undefined;
}

test('robots.txt libera o site e aponta para o sitemap', async ({ request }) => {
  const response = await request.get('/robots.txt');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/plain');
  const text = await response.text();
  expect(text).toContain('User-agent: *');
  expect(text).toContain('Allow: /');
  expect(text).not.toMatch(/disallow:\s*\//i);
  expect(text).toContain(`Sitemap: ${origin}/sitemap-index.xml`);
});

test('o sitemap tem as três páginas nos cinco idiomas e não tem o 404 nem a privacidade', async ({ request }) => {
  const index = await (await request.get('/sitemap-index.xml')).text();
  expect(index).toContain(`${origin}/sitemap-0.xml`);
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  for (const locale of locales) {
    for (const page of pages) expect(sitemap).toContain(`<loc>${origin}${localizedPath(locale, page)}</loc>`);
    expect(sitemap).not.toContain(`<loc>${origin}${localizedPath(locale, 'privacy')}</loc>`);
  }
  expect(sitemap).not.toMatch(/404/);
  expect((sitemap.match(/<url>/g) ?? []).length).toBe(locales.length * pages.length);
});

for (const locale of locales) {
  test(`${locale}: a imagem de compartilhamento é um JPG de ${ogImageSize.width}×${ogImageSize.height} leve`, async ({ request }) => {
    const response = await request.get(ogImagePath(locale));
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/jpeg');
    const bytes = await response.body();
    expect(bytes.length).toBeLessThan(300_000);
    expect(jpegSize(bytes)).toEqual(ogImageSize);
  });

  for (const sitePage of pages) {
    test(`${locale} ${sitePage}: Open Graph e Twitter apontam para a imagem do idioma`, async ({ page }) => {
      await page.goto(localizedPath(locale, sitePage));
      const image = `${origin}${ogImagePath(locale)}`;
      const content = (selector: string) => page.locator(selector).getAttribute('content');

      expect(await content('meta[property="og:image"]')).toBe(image);
      expect(await content('meta[property="og:image:type"]')).toBe('image/jpeg');
      expect(await content('meta[property="og:image:width"]')).toBe(String(ogImageSize.width));
      expect(await content('meta[property="og:image:height"]')).toBe(String(ogImageSize.height));
      expect(await content('meta[property="og:image:alt"]')).toContain(getDictionary(locale).hero.title);
      expect(await content('meta[name="twitter:card"]')).toBe('summary_large_image');
      expect(await content('meta[name="twitter:image"]')).toBe(image);
      expect(await content('meta[name="twitter:title"]')).toBe(await content('meta[property="og:title"]'));
      expect(await content('meta[name="twitter:description"]')).toBe(await content('meta[property="og:description"]'));
    });
  }

  test(`${locale}: dados estruturados da página inicial, do FAQ e nenhum no suporte`, async ({ page }) => {
    const blocks = async (target: SitePage) => {
      await page.goto(localizedPath(locale, target));
      return page.locator('script[type="application/ld+json"]').evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? '')));
    };

    const [home] = await blocks('home');
    expect(home['@context']).toBe('https://schema.org');
    expect(home['@graph'].map((node: { '@type': string }) => node['@type'])).toEqual(['MobileApplication', 'VideoObject']);
    const app = home['@graph'][0];
    expect(app.url).toBe(`${origin}${localizedPath(locale, 'home')}`);
    expect(app.image).toBe(`${origin}/icons/icon-512.png`);
    expect(home['@graph'][1].thumbnailUrl).toBe(`${origin}/video/lista-da-casa-poster.jpg`);
    const t = getDictionary(locale);
    expect(app.softwareRequirements).toBe(t.common.android);
    expect(app.installUrl).toBe(site.playStoreUrl);
    expect(app.featureList).toHaveLength(t.features.items.length);
    expect(app.screenshot.map((shot: { caption: string }) => shot.caption)).toEqual(t.gallery.items.map((item) => item.alt));

    const [faq] = await blocks('faq');
    expect(faq['@type']).toBe('FAQPage');
    const visibleQuestions = await page.locator('main details summary').allInnerTexts();
    expect(faq.mainEntity.map((entity: { name: string }) => entity.name)).toEqual(visibleQuestions.map((text) => text.trim()));

    expect(await blocks('support')).toEqual([]);
  });
}

test('as capturas dos dados estruturados existem, são WebP e usam o endereço do site', async ({ page, request }) => {
  await page.goto('/');
  const [home] = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? '')));
  const shots: { contentUrl: string }[] = home['@graph'][0].screenshot;
  expect(shots).toHaveLength(8);
  for (const shot of shots) {
    expect(shot.contentUrl.startsWith(origin)).toBe(true);
    const response = await request.get(shot.contentUrl.replace(origin, ''));
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/webp');
  }
});

test('a página 404 não tem metadados de compartilhamento nem dados estruturados', async ({ page }) => {
  await page.goto('/pagina-que-nao-existe/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
});

const offsetFromHeader = (page: Page, target: string) =>
  page.locator(`section#${target}`).evaluate((node) => Math.abs(Math.round(node.getBoundingClientRect().top) - 88));

for (const target of ['demo', 'features', 'privacy', 'gallery', 'video', 'about', 'requirements', 'faq', 'download']) {
  test(`a âncora #${target} para a seção logo abaixo do cabeçalho e fica ali`, async ({ page }) => {
    await page.goto(`/#${target}`);
    await expect.poll(() => offsetFromHeader(page, target)).toBeLessThanOrEqual(1);
    await page.waitForTimeout(500);
    expect(await offsetFromHeader(page, target)).toBeLessThanOrEqual(1);
  });
}

test('rolar a página toda e voltar a uma âncora continua exato', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);
  await page.evaluate(() => {
    location.hash = '#video';
  });
  await expect.poll(() => offsetFromHeader(page, 'video')).toBeLessThanOrEqual(1);
});
