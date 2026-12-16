import { expect, test, type Page } from '@playwright/test';
import { locales } from '../../src/i18n/config';
import { sampleItems } from '../../src/demo/catalog';
import { itemTotalCents } from '../../src/demo/engine';
import { formatMoney } from '../../src/i18n/format';
import { getDictionary, localizedPath } from '../../src/i18n/utils';

const t = getDictionary('pt-br').demo;

const money = (page: Page, selector: string) => page.locator(selector).innerText();
const normalize = (text: string) => text.replace(/\u00a0/g, ' ');
const field = (page: Page, name: string) => page.locator(`#demo [data-field="${name}"]`);
const rows = (page: Page) => page.locator('#demo [data-items] > li');

async function addItem(page: Page, name: string, quantity: string, price: string) {
  await field(page, 'name').fill(name);
  await field(page, 'quantity').fill(quantity);
  await field(page, 'price').fill(price);
  await page.locator('#demo form button[type="submit"]').click();
}

for (const locale of locales) {
  test(`começa com os três itens de exemplo e o total certo em ${locale}`, async ({ page }) => {
    await page.goto(localizedPath(locale, 'home'));
    const total = sampleItems[locale].reduce((sum, item) => sum + itemTotalCents(item), 0);
    await expect(rows(page)).toHaveCount(3);
    expect(normalize(await money(page, '#demo [data-estimated]'))).toBe(normalize(formatMoney(locale, total)));
    expect(normalize(await money(page, '#demo [data-spent]'))).toBe(normalize(formatMoney(locale, 0)));
    await expect(page.locator('#demo [data-finalize]')).toBeHidden();
  });
}

test('marcar itens atualiza o total gasto, o progresso e o aviso para leitor de tela', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('checkbox', { name: 'Detergente' }).check();
  expect(normalize(await money(page, '#demo [data-spent]'))).toBe('R$ 8,70');
  await expect(page.locator('#demo [data-progress]')).toHaveAttribute('aria-valuenow', '1');
  await expect(page.locator('#demo [data-progress]')).toHaveAttribute('aria-valuemax', '3');
  await expect(page.locator('#demo [data-progress-text]')).toHaveText('1/3');
  await expect(page.locator('#demo [data-live]')).toContainText('Total gasto R$ 8,70');
  await expect(page.locator('#demo [data-finalize]')).toBeVisible();
  await page.getByRole('checkbox', { name: 'Detergente' }).uncheck();
  await expect(page.locator('#demo [data-finalize]')).toBeHidden();
  expect(normalize(await money(page, '#demo [data-spent]'))).toBe('R$ 0,00');
});

test('item marcado fica riscado, em cor secundária e sem opacidade', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('checkbox', { name: 'Café' }).check();
  const style = await page.locator('#demo [data-items] > li').nth(2).locator('[data-name]').evaluate((el) => {
    const computed = getComputedStyle(el);
    return { decoration: computed.textDecorationLine, opacity: computed.opacity };
  });
  expect(style.decoration).toBe('line-through');
  expect(style.opacity).toBe('1');
});

test('adiciona um item, recalcula os totais e devolve o foco ao nome', async ({ page }) => {
  await page.goto('/');
  await addItem(page, 'Arroz', '2', '5,50');
  await expect(rows(page)).toHaveCount(4);
  await expect(rows(page).nth(3)).toContainText('Arroz');
  await expect(rows(page).nth(3)).toContainText('R$ 11,00');
  expect(normalize(await money(page, '#demo [data-estimated]'))).toBe('R$ 54,50');
  await expect(field(page, 'name')).toBeFocused();
  await expect(field(page, 'name')).toHaveValue('');
  await expect(field(page, 'quantity')).toHaveValue('1');
  await expect(page.locator('#demo [data-live]')).toContainText('Item adicionado: Arroz.');
});

test('mostra o total do item enquanto digita', async ({ page }) => {
  await page.goto('/');
  await field(page, 'quantity').fill('3');
  await field(page, 'price').fill('2,50');
  await expect(page.locator('#demo [data-item-total]')).toHaveText('R$ 7,50');
});

test('aceita preço com vírgula ou ponto', async ({ page }) => {
  await page.goto('/');
  await addItem(page, 'A', '1', '3.20');
  await addItem(page, 'B', '1', '1.234,50');
  expect(normalize(await money(page, '#demo [data-estimated]'))).toBe('R$ 1.281,20');
});

test('campos vazios mostram os erros em texto, ligados aos campos, e levam o foco ao primeiro', async ({ page }) => {
  await page.goto('/');
  await field(page, 'quantity').fill('');
  await page.locator('#demo form button[type="submit"]').click();
  for (const name of ['name', 'quantity', 'price']) {
    const input = field(page, name);
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    const describedBy = await input.getAttribute('aria-describedby');
    await expect(page.locator(`#${describedBy}`)).toBeVisible();
    await expect(page.locator(`#${describedBy}`)).toContainText(t.errorRequired);
  }
  await expect(field(page, 'name')).toBeFocused();
  await expect(rows(page)).toHaveCount(3);
  await field(page, 'name').fill('Sal');
  await expect(field(page, 'name')).not.toHaveAttribute('aria-invalid', 'true');
});

test('valores inválidos são recusados', async ({ page }) => {
  await page.goto('/');
  await addItem(page, 'Sal', '0', 'abc');
  await expect(page.locator('[data-error="quantity"]')).toContainText(t.errorInvalid);
  await expect(page.locator('[data-error="price"]')).toContainText(t.errorInvalid);
  await expect(rows(page)).toHaveCount(3);
  await field(page, 'quantity').fill('10000');
  await field(page, 'price').fill('1');
  await page.locator('#demo form button[type="submit"]').click();
  await expect(page.locator('[data-error="quantity"]')).toContainText(t.errorInvalid);
});

test('limita o nome a 100 caracteres', async ({ page }) => {
  await page.goto('/');
  await field(page, 'name').fill('a'.repeat(150));
  expect((await field(page, 'name').inputValue()).length).toBe(100);
});

test('a sugestão preenche o nome do item', async ({ page }) => {
  await page.goto('/');
  await page.locator('#demo-suggestion').selectOption('Leite');
  await expect(field(page, 'name')).toHaveValue('Leite');
  await expect(page.locator('#demo-suggestion')).toHaveValue('');
});

test('remover um item atualiza os totais e move o foco', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Remover Detergente' }).click();
  await expect(rows(page)).toHaveCount(2);
  expect(normalize(await money(page, '#demo [data-estimated]'))).toBe('R$ 34,80');
  await expect(rows(page).first().getByRole('checkbox')).toBeFocused();
  await page.getByRole('button', { name: 'Remover Shampoo' }).click();
  await page.getByRole('button', { name: 'Remover Café' }).click();
  await expect(page.locator('#demo [data-empty]')).toBeVisible();
  await expect(field(page, 'name')).toBeFocused();
});

test('finalizar mostra o resumo por categoria e permite levar os pendentes para a nova lista', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('checkbox', { name: 'Detergente' }).check();
  await page.getByRole('checkbox', { name: 'Café' }).check();
  await page.getByRole('button', { name: t.finalize }).click();
  const summary = page.locator('#demo [data-summary]');
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await expect(page.locator('#demo [data-board]')).toBeHidden();
  expect(normalize(await summary.locator('[data-summary-spent]').innerText())).toBe('R$ 28,60');
  await expect(summary.locator('[data-summary-count]')).toHaveText('2 itens');
  await expect(summary.locator('[data-shares] > li')).toHaveCount(2);
  await expect(summary.locator('[data-shares] > li').first()).toContainText('Mercearia');
  await expect(summary.locator('[data-shares] > li').first()).toContainText('70%');
  await expect(summary.locator('[data-carry]')).toBeChecked();
  await page.getByRole('button', { name: t.newList }).click();
  await expect(page.locator('#demo [data-board]')).toBeVisible();
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page).first()).toContainText('Shampoo');
  await expect(rows(page).first().getByRole('checkbox')).not.toBeChecked();
  await expect(field(page, 'name')).toBeFocused();
});

test('sem levar os pendentes, a nova lista começa vazia; sem pendentes a opção some', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('checkbox', { name: 'Detergente' }).check();
  await page.getByRole('button', { name: t.finalize }).click();
  await page.locator('#demo [data-carry]').uncheck();
  await page.getByRole('button', { name: t.newList }).click();
  await expect(rows(page)).toHaveCount(0);
  await expect(page.locator('#demo [data-empty]')).toBeVisible();
  await addItem(page, 'Pão', '1', '4');
  await page.getByRole('checkbox', { name: 'Pão' }).check();
  await page.getByRole('button', { name: t.finalize }).click();
  await expect(page.locator('#demo [data-carry-wrapper]')).toBeHidden();
});

test('funciona só com o teclado', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('checkbox', { name: 'Shampoo' }).focus();
  await page.keyboard.press('Space');
  await expect(page.getByRole('checkbox', { name: 'Shampoo' })).toBeChecked();
  await field(page, 'name').focus();
  await page.keyboard.type('Sabão');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.type('4,10');
  await page.keyboard.press('Enter');
  await expect(rows(page)).toHaveCount(4);
  await expect(rows(page).nth(3)).toContainText('Sabão');
});

test('não grava nada no navegador nem faz requisições ao usar a demonstração', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const requests: string[] = [];
  page.on('request', (request) => request.resourceType() !== 'image' && requests.push(request.url()));
  await page.getByRole('checkbox', { name: 'Detergente' }).check();
  await addItem(page, 'Arroz', '1', '5');
  await page.getByRole('button', { name: t.finalize }).click();
  await page.getByRole('button', { name: t.newList }).click();
  expect(requests).toEqual([]);
  const storage = await page.evaluate(() => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
    cookies: document.cookie,
  }));
  expect(storage).toEqual({ local: [], session: [], cookies: '' });
  await page.reload();
  await expect(rows(page)).toHaveCount(3);
});

test('o tema ativo vale para a demonstração e a troca mantém o estado', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('checkbox', { name: 'Detergente' }).check();
  await page.getByRole('button', { name: getDictionary('pt-br').theme.dark }).click();
  await expect(page.getByRole('checkbox', { name: 'Detergente' })).toBeChecked();
  const background = await page.locator('#demo [data-demo] > div').evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(background).toBe('rgb(64, 70, 83)');
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('mostra a captura do app no lugar da demonstração', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#demo [data-demo-fallback]')).toBeVisible();
    await expect(page.locator('#demo [data-demo]')).toBeHidden();
    await expect(page.locator('#demo')).toContainText(t.noScript);
  });
});
