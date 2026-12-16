import { describe, expect, it } from 'vitest';
import { sampleItems } from '../../src/demo/catalog';
import {
  addItem,
  canFinalize,
  createList,
  parsePriceCents,
  parseQuantity,
  removeItem,
  startNewList,
  summarize,
  toggleItem,
  totals,
  validateDraft,
} from '../../src/demo/engine';

const list = () => createList(sampleItems['pt-br']);

describe('parsePriceCents', () => {
  it.each([
    ['2,90', 290],
    ['2.90', 290],
    ['14', 1400],
    ['0', 0],
    [',5', 50],
    ['5,', 500],
    ['1,5', 150],
    ['1.234,56', 123456],
    ['1,234.56', 123456],
    ['1.234.567', 123456700],
    ['9999999,99', 999999999],
    [' 7,25 ', 725],
  ])('aceita %s como %i centavos', (text, cents) => {
    expect(parsePriceCents(text)).toBe(cents);
  });

  it.each(['', ' ', 'abc', '1,2,3', '1,234,56', '12,345', '1.23.4', '10000000', '9999999,995', '-5', '1e5', ',', '.'])(
    'recusa "%s"',
    (text) => {
      expect(parsePriceCents(text)).toBeNull();
    },
  );
});

describe('parseQuantity', () => {
  it.each([['1', 1], ['9999', 9999], [' 12 ', 12]])('aceita %s', (text, value) => {
    expect(parseQuantity(text)).toBe(value);
  });

  it.each(['0', '10000', '1,5', '-1', '', 'abc', '1.0'])('recusa "%s"', (text) => {
    expect(parseQuantity(text)).toBeNull();
  });
});

describe('validateDraft', () => {
  const valid = { name: ' Leite ', quantity: '2', price: '5,40', category: 'dairy' } as const;

  it('devolve o item limpo', () => {
    expect(validateDraft(valid)).toEqual({
      ok: true,
      item: { name: 'Leite', quantity: 2, priceCents: 540, category: 'dairy' },
    });
  });

  it('exige nome, quantidade e preço', () => {
    expect(validateDraft({ ...valid, name: ' ', quantity: '', price: '' })).toEqual({
      ok: false,
      errors: { name: 'required', quantity: 'required', price: 'required' },
    });
  });

  it('aponta valores inválidos', () => {
    expect(validateDraft({ ...valid, quantity: '0', price: 'x' })).toEqual({
      ok: false,
      errors: { quantity: 'invalid', price: 'invalid' },
    });
  });

  it('recusa nome acima de 100 caracteres e aceita exatamente 100', () => {
    expect(validateDraft({ ...valid, name: 'a'.repeat(101) })).toEqual({ ok: false, errors: { name: 'invalid' } });
    expect(validateDraft({ ...valid, name: 'a'.repeat(100) }).ok).toBe(true);
  });
});

describe('lista e totais', () => {
  it('começa com três itens e total estimado de 43,50', () => {
    const state = list();
    expect(state.items).toHaveLength(3);
    expect(totals(state)).toEqual({ estimatedCents: 4350, spentCents: 0, checkedCount: 0, totalCount: 3 });
  });

  it('total gasto soma só os itens marcados', () => {
    const state = toggleItem(list(), 1, true);
    expect(totals(state)).toMatchObject({ spentCents: 870, checkedCount: 1, estimatedCents: 4350 });
  });

  it('desmarcar volta o total gasto', () => {
    const state = toggleItem(toggleItem(list(), 2, true), 2, false);
    expect(totals(state).spentCents).toBe(0);
  });

  it('adicionar e remover item atualiza o total estimado', () => {
    const added = addItem(list(), { name: 'Sal', quantity: 2, priceCents: 300, category: 'grocery' });
    expect(totals(added)).toMatchObject({ estimatedCents: 4950, totalCount: 4 });
    const removed = removeItem(added, 1);
    expect(totals(removed)).toMatchObject({ estimatedCents: 4080, totalCount: 3 });
  });

  it('não reaproveita o id de um item removido', () => {
    const state = addItem(removeItem(list(), 3), { name: 'Sal', quantity: 1, priceCents: 100, category: 'grocery' });
    expect(new Set(state.items.map((item) => item.id)).size).toBe(state.items.length);
  });

  it('só permite finalizar com pelo menos um item marcado', () => {
    expect(canFinalize(list())).toBe(false);
    expect(canFinalize(toggleItem(list(), 1, true))).toBe(true);
  });

  it('não altera o estado anterior', () => {
    const state = list();
    toggleItem(state, 1, true);
    removeItem(state, 1);
    expect(state.items.every((item) => !item.checked)).toBe(true);
    expect(state.items).toHaveLength(3);
  });
});

describe('finalizar compra', () => {
  const checked = toggleItem(toggleItem(list(), 1, true), 3, true);

  it('resume o gasto, os itens e os pendentes', () => {
    expect(summarize(checked)).toMatchObject({ spentCents: 2860, itemCount: 2, pendingCount: 1 });
  });

  it('agrupa por categoria, da maior para a menor, com percentuais', () => {
    expect(summarize(checked).shares).toEqual([
      { category: 'grocery', cents: 1990, percent: 70 },
      { category: 'cleaning', cents: 870, percent: 30 },
    ]);
  });

  it('soma itens da mesma categoria', () => {
    const state = toggleItem(
      addItem(checked, { name: 'Sabão', quantity: 1, priceCents: 1500, category: 'cleaning' }),
      4,
      true,
    );
    expect(summarize(state).shares[0]).toMatchObject({ category: 'cleaning', cents: 2370 });
  });

  it('com gasto zero os percentuais ficam em zero', () => {
    const free = toggleItem(
      addItem(createList([]), { name: 'Amostra', quantity: 1, priceCents: 0, category: 'other' }),
      1,
      true,
    );
    expect(summarize(free).shares).toEqual([{ category: 'other', cents: 0, percent: 0 }]);
  });

  it('nova lista leva os itens não comprados, desmarcados', () => {
    const next = startNewList(checked, true);
    expect(next.items.map((item) => item.name)).toEqual(['Shampoo']);
    expect(next.items[0].checked).toBe(false);
    expect(totals(next).estimatedCents).toBe(1490);
  });

  it('nova lista sem levar os pendentes começa vazia', () => {
    expect(startNewList(checked, false).items).toEqual([]);
  });
});
