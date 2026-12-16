import { describe, expect, it } from 'vitest';
import { currencies, site } from '@/config/site';
import { locales } from '@/i18n/config';
import { faqCategories } from '@/i18n/faq';
import { getDictionary } from '@/i18n/utils';
import { ogImagePath, ogImageSize, serializeJsonLd, structuredData, type JsonLd } from '@/lib/seo';
import { forbidden } from '../forbidden';

const origin = 'https://exemplo.test';
const unverifiable =
  /"(aggregateRating|ratingValue|ratingCount|review|interactionStatistic|userInteractionCount|numDownloads)"\s*:/i;

const graph = (locale: (typeof locales)[number]) =>
  (structuredData(locale, 'home', origin) as { '@graph': JsonLd[] })['@graph'];

describe('dados estruturados da página inicial', () => {
  for (const locale of locales) {
    const t = getDictionary(locale);

    it(`${locale}: aplicativo Android gratuito, na moeda do idioma e sem dados que não existem`, () => {
      const app = graph(locale).find((node) => node['@type'] === 'MobileApplication')!;
      expect(app.name).toBe(site.name);
      expect(app.operatingSystem).toBe('Android');
      expect(app.description).toBe(t.meta.homeDescription);
      expect(app.downloadUrl).toBe(site.playStoreUrl);
      expect(app.installUrl).toBe(site.playStoreUrl);
      expect(app.softwareRequirements).toBe(t.common.android);
      expect(app.softwareRequirements).toContain('7.0');
      expect(app.featureList).toEqual(t.features.items.map((item) => `${item.title}. ${item.text}`));
      expect(app.offers).toEqual({ '@type': 'Offer', price: '0', priceCurrency: currencies[locale].code });
      expect(JSON.stringify(graph(locale))).not.toMatch(unverifiable);
    });

    it(`${locale}: uma captura por tela da galeria, com o endereço recebido e o texto alternativo do idioma`, () => {
      const urls = t.gallery.items.map((_, index) => `${origin}/_astro/tela-${index}.webp`);
      const data = structuredData(locale, 'home', origin, urls) as { '@graph': JsonLd[] };
      const app = data['@graph'].find((node) => node['@type'] === 'MobileApplication')!;
      expect(app.screenshot).toEqual(
        t.gallery.items.map((item, index) => ({
          '@type': 'ImageObject',
          contentUrl: urls[index],
          name: item.title,
          caption: item.alt,
        })),
      );
    });

    it(`${locale}: sem endereços de capturas, a lista de capturas fica vazia`, () => {
      const app = graph(locale).find((node) => node['@type'] === 'MobileApplication')!;
      expect(app.screenshot).toEqual([]);
    });

    it(`${locale}: vídeo com capa, arquivo, data, duração e transcrição que existe na página`, () => {
      const video = graph(locale).find((node) => node['@type'] === 'VideoObject')!;
      expect(video.name).toBe(t.video.title);
      expect(video.description).toBe(t.video.description);
      expect(video.thumbnailUrl).toBe(`${origin}${site.video.poster}`);
      expect(video.contentUrl).toBe(`${origin}${site.video.src}`);
      expect(video.uploadDate).toBe(site.video.uploadDate);
      expect(video.duration).toBe(site.video.duration);
      for (const scene of t.video.scenes) {
        expect(video.transcript).toContain(scene.description);
        for (const text of scene.onScreen) expect(video.transcript).toContain(text);
      }
    });

    it(`${locale}: nenhuma afirmação proibida nos dados estruturados da página inicial`, () => {
      const text = JSON.stringify(graph(locale));
      for (const pattern of forbidden) expect(text).not.toMatch(pattern);
    });
  }
});

describe('dados estruturados do FAQ', () => {
  for (const locale of locales) {
    it(`${locale}: uma pergunta por item do FAQ, com a resposta igual à da página`, () => {
      const data = structuredData(locale, 'faq', origin) as { '@type': string; mainEntity: JsonLd[] };
      const t = getDictionary(locale);
      const ids = faqCategories.flatMap((category) => category.questions);
      expect(data['@type']).toBe('FAQPage');
      expect(data.mainEntity).toHaveLength(ids.length);
      ids.forEach((id, index) => {
        expect(data.mainEntity[index].name).toBe(t.faq.questions[id].question);
        expect(data.mainEntity[index].acceptedAnswer).toEqual({ '@type': 'Answer', text: t.faq.questions[id].answer });
      });
      expect(JSON.stringify(data)).not.toMatch(unverifiable);
    });
  }

  it('suporte e privacidade não têm dados estruturados', () => {
    expect(structuredData('pt-br', 'support', origin)).toBeUndefined();
    expect(structuredData('pt-br', 'privacy', origin)).toBeUndefined();
  });
});

describe('serialização', () => {
  it('não deixa um texto fechar o bloco <script>', () => {
    const text = serializeJsonLd({ name: '</script><script>alert(1)</script>' });
    expect(text).not.toContain('<');
    expect(JSON.parse(text)).toEqual({ name: '</script><script>alert(1)</script>' });
  });
});

describe('imagem de compartilhamento', () => {
  it('tem um caminho por idioma e o tamanho recomendado', () => {
    expect(locales.map(ogImagePath)).toEqual(locales.map((locale) => `/og/${locale}.jpg`));
    expect(ogImageSize).toEqual({ width: 1200, height: 630 });
  });
});
