import { formatMoney, formatPercent, interpolate, plural } from '@/i18n/format';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/pt-br';
import type { CategoryId, SampleItem } from './catalog';
import {
  addItem,
  canFinalize,
  createList,
  itemTotalCents,
  parsePriceCents,
  parseQuantity,
  removeItem,
  startNewList,
  summarize,
  toggleItem,
  totals,
  validateDraft,
  type DraftErrors,
  type DraftField,
  type Item,
  type ListState,
} from './engine';

interface CategoryView {
  emoji: string;
  name: string;
  variable: string;
}

interface DemoConfig {
  locale: Locale;
  texts: Dictionary['demo'];
  categories: Record<CategoryId, CategoryView>;
  sample: SampleItem[];
}

const draftFields: DraftField[] = ['name', 'quantity', 'price'];
const defaultCategory: CategoryId = 'other';

function find<T extends Element>(scope: ParentNode, selector: string): T {
  const element = scope.querySelector<T>(selector);
  if (!element) throw new Error(`Missing demo element: ${selector}`);
  return element;
}

function cloneTemplate(root: HTMLElement, selector: string): HTMLElement {
  const template = find<HTMLTemplateElement>(root, selector);
  return template.content.firstElementChild!.cloneNode(true) as HTMLElement;
}

function tint(element: HTMLElement, category: CategoryView): void {
  element.style.setProperty('--cat', `var(${category.variable})`);
}

export function mountDemo(root: HTMLElement): void {
  const config = JSON.parse(find(root, '[data-demo-config]').textContent ?? '') as DemoConfig;
  const { locale, texts, categories } = config;

  const live = find<HTMLElement>(root, '[data-live]');
  const board = find<HTMLElement>(root, '[data-board]');
  const estimated = find<HTMLElement>(root, '[data-estimated]');
  const spent = find<HTMLElement>(root, '[data-spent]');
  const progressText = find<HTMLElement>(root, '[data-progress-text]');
  const progress = find<HTMLElement>(root, '[data-progress]');
  const progressBar = find<HTMLElement>(root, '[data-progress-bar]');
  const finalize = find<HTMLButtonElement>(root, '[data-finalize]');
  const form = find<HTMLFormElement>(root, '[data-form]');
  const suggestion = find<HTMLSelectElement>(root, '[data-suggestion]');
  const itemTotal = find<HTMLElement>(root, '[data-item-total]');
  const empty = find<HTMLElement>(root, '[data-empty]');
  const list = find<HTMLElement>(root, '[data-items]');
  const summary = find<HTMLElement>(root, '[data-summary]');
  const summarySpent = find<HTMLElement>(root, '[data-summary-spent]');
  const summaryCount = find<HTMLElement>(root, '[data-summary-count]');
  const shares = find<HTMLElement>(root, '[data-shares]');
  const carryWrapper = find<HTMLElement>(root, '[data-carry-wrapper]');
  const carry = find<HTMLInputElement>(root, '[data-carry]');
  const newList = find<HTMLButtonElement>(root, '[data-new-list]');

  const fields = {
    name: find<HTMLInputElement>(form, '[data-field="name"]'),
    quantity: find<HTMLInputElement>(form, '[data-field="quantity"]'),
    price: find<HTMLInputElement>(form, '[data-field="price"]'),
    category: find<HTMLSelectElement>(form, '[data-field="category"]'),
  };

  let state: ListState = createList(config.sample);

  const money = (cents: number) => formatMoney(locale, cents);

  function totalsMessage(): string {
    const current = totals(state);
    return interpolate(texts.live, {
      estimated: money(current.estimatedCents),
      spent: money(current.spentCents),
      checked: current.checkedCount,
      total: current.totalCount,
    });
  }

  function renderTotals(): void {
    const current = totals(state);
    estimated.textContent = money(current.estimatedCents);
    spent.textContent = money(current.spentCents);
    progressText.textContent = interpolate(texts.progressText, {
      checked: current.checkedCount,
      total: current.totalCount,
    });
    progress.setAttribute('aria-valuemax', String(Math.max(current.totalCount, 1)));
    progress.setAttribute('aria-valuenow', String(current.checkedCount));
    progress.setAttribute(
      'aria-valuetext',
      interpolate(texts.progressValue, { checked: current.checkedCount, total: current.totalCount }),
    );
    progressBar.style.width = current.totalCount === 0 ? '0%' : `${(current.checkedCount / current.totalCount) * 100}%`;
    finalize.hidden = !canFinalize(state);
  }

  function buildItem(item: Item): HTMLElement {
    const category = categories[item.category];
    const row = cloneTemplate(root, '[data-item-template]');
    const checkbox = find<HTMLInputElement>(row, '[data-check]');
    const name = find<HTMLLabelElement>(row, '[data-name]');
    const meta = find<HTMLElement>(row, '[data-meta]');
    const remove = find<HTMLButtonElement>(row, '[data-remove]');

    row.dataset.id = String(item.id);
    checkbox.id = `demo-item-${item.id}`;
    checkbox.checked = item.checked;
    checkbox.setAttribute('aria-describedby', `demo-item-${item.id}-meta`);
    name.htmlFor = checkbox.id;
    name.textContent = item.name;
    meta.id = `demo-item-${item.id}-meta`;
    meta.textContent = `${category.name} · ${interpolate(texts.itemMeta, {
      quantity: item.quantity,
      price: money(item.priceCents),
    })}`;
    find(row, '[data-total]').textContent = money(itemTotalCents(item));
    find(row, '[data-emoji]').textContent = category.emoji;
    tint(find(row, '[data-emoji]'), category);
    remove.setAttribute('aria-label', interpolate(texts.remove, { name: item.name }));
    return row;
  }

  function renderItems(): void {
    list.replaceChildren(...state.items.map(buildItem));
    empty.hidden = state.items.length > 0;
  }

  function announce(message: string): void {
    live.textContent = '';
    live.textContent = message;
  }

  function clearErrors(): void {
    for (const field of draftFields) {
      const error = find<HTMLElement>(root, `[data-error="${field}"]`);
      error.hidden = true;
      fields[field].removeAttribute('aria-invalid');
      fields[field].removeAttribute('aria-describedby');
    }
  }

  function showErrors(errors: DraftErrors): void {
    clearErrors();
    for (const field of draftFields) {
      const kind = errors[field];
      if (!kind) continue;
      const error = find<HTMLElement>(root, `[data-error="${field}"]`);
      find(error, '[data-error-text]').textContent = kind === 'required' ? texts.errorRequired : texts.errorInvalid;
      error.hidden = false;
      fields[field].setAttribute('aria-invalid', 'true');
      fields[field].setAttribute('aria-describedby', error.id);
    }
    const first = draftFields.find((field) => errors[field]);
    if (first) fields[first].focus();
  }

  function renderItemTotal(): void {
    const quantity = parseQuantity(fields.quantity.value) ?? 0;
    const priceCents = parsePriceCents(fields.price.value) ?? 0;
    itemTotal.textContent = money(quantity * priceCents);
  }

  function resetForm(): void {
    form.reset();
    fields.quantity.value = '1';
    fields.category.value = defaultCategory;
    suggestion.value = '';
    clearErrors();
    renderItemTotal();
  }

  function showBoard(): void {
    summary.hidden = true;
    board.hidden = false;
  }

  function showSummary(): void {
    const result = summarize(state);
    summarySpent.textContent = money(result.spentCents);
    summaryCount.textContent = plural(locale, result.itemCount, texts.itemCount);
    shares.replaceChildren(
      ...result.shares.map((share) => {
        const category = categories[share.category];
        const row = cloneTemplate(root, '[data-share-template]');
        find(row, '[data-emoji]').textContent = category.emoji;
        tint(find(row, '[data-emoji]'), category);
        find(row, '[data-share-name]').textContent = category.name;
        find(row, '[data-share-amount]').textContent = money(share.cents);
        find(row, '[data-share-percent]').textContent = formatPercent(locale, share.percent);
        return row;
      }),
    );
    carryWrapper.hidden = result.pendingCount === 0;
    carry.checked = true;
    board.hidden = true;
    summary.hidden = false;
    summary.focus();
  }

  list.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement;
    const row = target.closest<HTMLElement>('li');
    if (!row?.dataset.id) return;
    state = toggleItem(state, Number(row.dataset.id), target.checked);
    renderTotals();
    announce(totalsMessage());
  });

  list.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-remove]');
    const row = button?.closest<HTMLElement>('li');
    if (!button || !row?.dataset.id) return;
    const removed = state.items.find((item) => item.id === Number(row.dataset.id));
    state = removeItem(state, Number(row.dataset.id));
    renderItems();
    renderTotals();
    announce(`${interpolate(texts.removed, { name: removed?.name ?? '' })} ${totalsMessage()}`);
    (list.querySelector<HTMLElement>('input[type="checkbox"]') ?? fields.name).focus();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const result = validateDraft({
      name: fields.name.value,
      quantity: fields.quantity.value,
      price: fields.price.value,
      category: fields.category.value as CategoryId,
    });
    if (!result.ok) {
      showErrors(result.errors);
      return;
    }
    state = addItem(state, result.item);
    renderItems();
    renderTotals();
    announce(`${interpolate(texts.added, { name: result.item.name })} ${totalsMessage()}`);
    resetForm();
    fields.name.focus();
  });

  suggestion.addEventListener('change', () => {
    if (suggestion.value === '') return;
    fields.name.value = suggestion.value;
    fields.name.removeAttribute('aria-invalid');
    suggestion.value = '';
    fields.name.focus();
  });

  for (const field of draftFields) {
    fields[field].addEventListener('input', () => {
      fields[field].removeAttribute('aria-invalid');
      fields[field].removeAttribute('aria-describedby');
      find<HTMLElement>(root, `[data-error="${field}"]`).hidden = true;
      if (field !== 'name') renderItemTotal();
    });
  }

  finalize.addEventListener('click', showSummary);

  newList.addEventListener('click', () => {
    state = startNewList(state, carry.checked && !carryWrapper.hidden);
    showBoard();
    renderItems();
    renderTotals();
    resetForm();
    fields.name.focus();
  });

  renderItems();
  renderTotals();
  renderItemTotal();
}
