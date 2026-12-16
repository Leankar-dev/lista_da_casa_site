import { describe, expect, it } from 'vitest';
import { locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/utils';

const pages = ['home', 'faq', 'support'] as const;

describe('títulos e descrições por página e idioma', () => {
  for (const locale of locales) {
    for (const page of pages) {
      const meta = getDictionary(locale).meta as Record<string, string>;
      const title = meta[`${page}Title`];
      const description = meta[`${page}Description`];

      it(`${locale}/${page}: título até 60 e descrição até 160 caracteres`, () => {
        expect(title.length).toBeGreaterThan(10);
        expect(title.length).toBeLessThanOrEqual(60);
        expect(description.length).toBeGreaterThan(50);
        expect(description.length).toBeLessThanOrEqual(160);
      });
    }
  }

  it('nenhum título nem descrição se repete dentro do mesmo idioma', () => {
    for (const locale of locales) {
      const meta = getDictionary(locale).meta as Record<string, string>;
      const values = Object.values(meta);
      expect(new Set(values).size).toBe(values.length);
    }
  });
});
