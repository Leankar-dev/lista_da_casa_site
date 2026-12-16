import { describe, expect, it } from 'vitest';
import { locales } from '../../src/i18n/config';
import { currencySymbol, formatMoney, formatPercent, interpolate, plural, pricePlaceholder } from '../../src/i18n/format';

const plain = (text: string) => text.replace(/\u00a0/g, ' ');

describe('formatMoney', () => {
  it.each([
    ['pt-br', 'R$ 12.345,50'],
    ['pt-pt', '12 345,50 €'],
    ['en', '$12,345.50'],
    ['es', '12.345,50 €'],
    ['it', '12.345,50 €'],
  ] as const)('formata %s', (locale, expected) => {
    expect(plain(formatMoney(locale, 1234550))).toBe(expected);
  });

  it('formata os totais iniciais da demonstração de cada versão', () => {
    expect(plain(formatMoney('pt-br', 4350))).toBe('R$ 43,50');
    expect(plain(formatMoney('pt-pt', 1035))).toBe('10,35 €');
    expect(plain(formatMoney('en', 2045))).toBe('$20.45');
    expect(plain(formatMoney('es', 980))).toBe('9,80 €');
    expect(plain(formatMoney('it', 1056))).toBe('10,56 €');
  });
});

describe('moeda do campo de preço', () => {
  it.each([
    ['pt-br', 'R$', '0,00'],
    ['pt-pt', '€', '0,00'],
    ['en', '$', '0.00'],
    ['es', '€', '0,00'],
    ['it', '€', '0,00'],
  ] as const)('%s usa %s e %s', (locale, symbol, placeholder) => {
    expect(currencySymbol(locale)).toBe(symbol);
    expect(pricePlaceholder(locale)).toBe(placeholder);
  });
});

describe('textos', () => {
  it('interpola valores e mantém os que faltam', () => {
    expect(interpolate('{a} de {b} e {c}', { a: 1, b: 'x' })).toBe('1 de x e {c}');
  });

  it.each(locales)('plural em %s escolhe a forma pela contagem', (locale) => {
    const forms = { one: '{count} um', other: '{count} vários' };
    expect(plural(locale, 1, forms)).toBe('1 um');
    expect(plural(locale, 3, forms)).toBe('3 vários');
  });

  it('formata percentual', () => {
    expect(plain(formatPercent('pt-br', 70))).toBe('70%');
  });
});
