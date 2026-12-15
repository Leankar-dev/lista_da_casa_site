import { describe, expect, it } from 'vitest';
import { locales } from '../../src/i18n/config';
import { getDictionary, privacyHref, privacyLabel } from '../../src/i18n/utils';
import { site } from '../../src/config/site';

const entries = (value: object, path = ''): [string, string][] =>
  Object.entries(value).flatMap(([key, item]) =>
    typeof item === 'string'
      ? [[`${path}${key}`, item] as [string, string]]
      : entries(item as object, `${path}${key}.`),
  );

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
const reference = entries(getDictionary('pt-br'));

describe.each(locales)('dicionário %s', (locale) => {
  const texts = new Map(entries(getDictionary(locale)));

  it('tem as mesmas chaves do pt-BR', () => {
    expect([...texts.keys()].sort()).toEqual(reference.map(([key]) => key).sort());
  });

  it('não tem texto vazio', () => {
    for (const [key, text] of texts) expect(text.trim(), key).not.toBe('');
  });

  it('usa os mesmos {valores} do pt-BR', () => {
    for (const [key, text] of reference) {
      expect(placeholders(texts.get(key) ?? ''), key).toEqual(placeholders(text));
    }
  });
});

describe('política de privacidade', () => {
  it('aponta para a política publicada enquanto não houver aprovação', () => {
    expect(site.privacyApproved).toBe(false);
    for (const locale of locales) expect(privacyHref(locale)).toBe(site.currentPrivacyUrl);
  });

  it('indica "(em inglês)" em todos os idiomas, menos no inglês', () => {
    for (const locale of locales) {
      const label = privacyLabel(locale);
      if (locale === 'en') expect(label).toBe('Privacy Policy');
      else expect(label).toContain(getDictionary(locale).common.inEnglish);
    }
  });
});
