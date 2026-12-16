import { describe, expect, it } from 'vitest';
import { locales } from '../../src/i18n/config';
import { categoryEmojis, categoryIds, categoryNames, sampleItems, suggestions } from '../../src/demo/catalog';
import { itemTotalCents } from '../../src/demo/engine';

const expectedTotals = { 'pt-br': 4350, 'pt-pt': 1035, en: 2045, es: 980, it: 1056 } as const;
const expectedSuggestions = { 'pt-br': 47, 'pt-pt': 47, en: 48, es: 48, it: 48 } as const;

describe('categorias', () => {
  it('são 20, cada uma com emoji', () => {
    expect(categoryIds).toHaveLength(20);
    for (const id of categoryIds) expect(categoryEmojis[id]).not.toBe('');
  });

  it.each(locales)('%s tem nome para todas, sem repetir', (locale) => {
    const names = categoryIds.map((id) => categoryNames[locale][id]);
    expect(names.every((name) => name.trim() !== '')).toBe(true);
    expect(new Set(names).size).toBe(20);
  });

  it('pt-PT difere do pt-BR só em Lacticínios', () => {
    const differences = categoryIds.filter((id) => categoryNames['pt-pt'][id] !== categoryNames['pt-br'][id]);
    expect(differences).toEqual(['dairy']);
  });
});

describe.each(locales)('sugestões e exemplos em %s', (locale) => {
  it('tem a quantidade de sugestões do app, sem vazio nem repetido', () => {
    expect(suggestions[locale]).toHaveLength(expectedSuggestions[locale]);
    expect(suggestions[locale].every((name) => name.trim() === name && name !== '')).toBe(true);
    expect(new Set(suggestions[locale]).size).toBe(suggestions[locale].length);
  });

  it('os três itens de exemplo vêm da lista de sugestões', () => {
    for (const item of sampleItems[locale]) expect(suggestions[locale]).toContain(item.name);
  });

  it('o total estimado de exemplo confere com a tabela do I18N.md', () => {
    const total = sampleItems[locale].reduce((sum, item) => sum + itemTotalCents(item), 0);
    expect(total).toBe(expectedTotals[locale]);
  });
});

describe('listas de sugestões do app', () => {
  it('pt-PT troca só Papel Higiénico e Sumo', () => {
    const changed = suggestions['pt-br'].filter((name, index) => name !== suggestions['pt-pt'][index]);
    expect(changed).toEqual(['Papel Higiênico', 'Suco']);
  });
});
