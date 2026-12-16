import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const outputDir = `${root}public/og`;
const size = { width: 1200, height: 630 };

const server = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
  resolve: { alias: { '@': `${root}src` } },
});

const dataUrl = async (path, mime) => `data:${mime};base64,${(await readFile(path)).toString('base64')}`;

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const page = ({ colors, fonts, logo, lang, name, headline, chips, developer }) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<style>
@font-face { font-family: Poppins; font-weight: 600; src: url(${fonts.semibold}) format('woff2'); }
@font-face { font-family: Poppins; font-weight: 700; src: url(${fonts.bold}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body {
  width: ${size.width}px;
  height: ${size.height}px;
  display: flex;
  align-items: center;
  gap: 72px;
  padding: 0 88px;
  background: ${colors.bg};
  color: ${colors.text};
  font-family: Poppins, sans-serif;
  overflow: hidden;
}
.logo {
  flex: none;
  width: 352px;
  height: 352px;
  border-radius: 80px;
  box-shadow: 0 2px 4px rgb(27 31 42 / 0.12), 0 24px 56px rgb(27 31 42 / 0.2);
}
.copy { display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.name { font-size: 76px; font-weight: 700; line-height: 1.05; letter-spacing: -0.02em; }
.rule { width: 120px; height: 8px; border-radius: 4px; background: ${colors.primary}; }
.headline { font-size: 40px; font-weight: 600; line-height: 1.25; color: ${colors.textSoft}; }
.chips { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
.chip {
  padding: 8px 20px;
  border-radius: 999px;
  background: ${colors.primary};
  color: ${colors.onPrimary};
  font-size: 24px;
  font-weight: 600;
}
.developer { position: absolute; right: 56px; bottom: 36px; font-size: 24px; font-weight: 600; color: ${colors.textSoft}; }
</style>
</head>
<body>
<img class="logo" src="${logo}" alt="">
<div class="copy">
  <p class="name">${escapeHtml(name)}</p>
  <div class="rule"></div>
  <p class="headline">${escapeHtml(headline)}</p>
  <ul class="chips" style="list-style: none; padding: 0">${chips.map((chip) => `<li class="chip">${escapeHtml(chip)}</li>`).join('')}</ul>
</div>
<p class="developer">${escapeHtml(developer)}</p>
</body>
</html>`;

let browser;

try {
  const { locales, localeMeta } = await server.ssrLoadModule('/src/i18n/config.ts');
  const { getDictionary } = await server.ssrLoadModule('/src/i18n/utils.ts');
  const { site } = await server.ssrLoadModule('/src/config/site.ts');
  const { themes } = await server.ssrLoadModule('/src/styles/tokens.ts');

  const fonts = {
    semibold: await dataUrl(`${root}node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2`, 'font/woff2'),
    bold: await dataUrl(`${root}node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2`, 'font/woff2'),
  };
  const logo = await dataUrl(`${root}src/assets/brand/app-logo.png`, 'image/png');

  await mkdir(outputDir, { recursive: true });
  browser = await chromium.launch();
  const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1 });
  const tab = await context.newPage();

  for (const locale of locales) {
    const t = getDictionary(locale);
    await tab.setContent(
      page({
        colors: themes.light,
        fonts,
        logo,
        lang: localeMeta[locale].lang,
        name: site.name,
        headline: t.hero.title,
        chips: [t.common.free, t.common.android, t.common.noSignup],
        developer: site.developer,
      }),
    );
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: `${outputDir}/${locale}.jpg`, type: 'jpeg', quality: 86, clip: { x: 0, y: 0, ...size } });
    console.log(`public/og/${locale}.jpg`);
  }
} finally {
  await browser?.close();
  await server.close();
}
