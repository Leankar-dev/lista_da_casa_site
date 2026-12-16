import { categoryIds, type CategoryId, type SampleItem } from './catalog';

export const limits = {
  nameLength: 100,
  maxQuantity: 9999,
  maxPriceCents: 999999999,
} as const;

export interface Item extends SampleItem {
  id: number;
  checked: boolean;
}

export interface ListState {
  items: readonly Item[];
  nextId: number;
}

export interface ItemDraft {
  name: string;
  quantity: string;
  price: string;
  category: CategoryId;
}

export type FieldError = 'required' | 'invalid';
export type DraftField = 'name' | 'quantity' | 'price';
export type DraftErrors = Partial<Record<DraftField, FieldError>>;

export type DraftResult =
  | { ok: true; item: SampleItem }
  | { ok: false; errors: DraftErrors };

export interface Totals {
  estimatedCents: number;
  spentCents: number;
  checkedCount: number;
  totalCount: number;
}

export interface CategoryShare {
  category: CategoryId;
  cents: number;
  percent: number;
}

export interface PurchaseSummary {
  spentCents: number;
  itemCount: number;
  pendingCount: number;
  shares: CategoryShare[];
}

const groupedIntegerPattern = /^\d{1,3}([.,])\d{3}(\1\d{3})*$/;

export function parsePriceCents(text: string): number | null {
  const input = text.trim();
  if (!/^[0-9.,]+$/.test(input)) return null;

  const decimalIndex = Math.max(input.lastIndexOf('.'), input.lastIndexOf(','));
  const separatorRepeats = decimalIndex !== -1 && input.split(input[decimalIndex]).length > 2;
  const hasFraction = decimalIndex !== -1 && !separatorRepeats;

  const integerPart = hasFraction ? input.slice(0, decimalIndex) : input;
  const fractionPart = hasFraction ? input.slice(decimalIndex + 1) : '';

  if (integerPart === '' && fractionPart === '') return null;
  if (integerPart !== '' && !/^\d+$/.test(integerPart) && !groupedIntegerPattern.test(integerPart)) return null;
  if (fractionPart.length > 2) return null;

  const digits = integerPart.replace(/[.,]/g, '') || '0';
  if (digits.length > 10) return null;

  const cents = Number(digits) * 100 + Number(fractionPart.padEnd(2, '0'));
  return cents <= limits.maxPriceCents ? cents : null;
}

export function parseQuantity(text: string): number | null {
  const input = text.trim();
  if (!/^\d+$/.test(input)) return null;
  const value = Number(input);
  return value >= 1 && value <= limits.maxQuantity ? value : null;
}

export function validateDraft(draft: ItemDraft): DraftResult {
  const errors: DraftErrors = {};
  const name = draft.name.trim();
  const quantity = parseQuantity(draft.quantity);
  const priceCents = parsePriceCents(draft.price);

  if (name === '') errors.name = 'required';
  else if (name.length > limits.nameLength) errors.name = 'invalid';

  if (draft.quantity.trim() === '') errors.quantity = 'required';
  else if (quantity === null) errors.quantity = 'invalid';

  if (draft.price.trim() === '') errors.price = 'required';
  else if (priceCents === null) errors.price = 'invalid';

  if (Object.keys(errors).length > 0 || quantity === null || priceCents === null) return { ok: false, errors };
  return { ok: true, item: { name, quantity, priceCents, category: draft.category } };
}

export function createList(items: readonly SampleItem[]): ListState {
  return {
    items: items.map((item, index) => ({ ...item, id: index + 1, checked: false })),
    nextId: items.length + 1,
  };
}

export function addItem(state: ListState, item: SampleItem): ListState {
  return {
    items: [...state.items, { ...item, id: state.nextId, checked: false }],
    nextId: state.nextId + 1,
  };
}

export function toggleItem(state: ListState, id: number, checked: boolean): ListState {
  return { ...state, items: state.items.map((item) => (item.id === id ? { ...item, checked } : item)) };
}

export function removeItem(state: ListState, id: number): ListState {
  return { ...state, items: state.items.filter((item) => item.id !== id) };
}

export function itemTotalCents(item: SampleItem): number {
  return item.quantity * item.priceCents;
}

export function totals(state: ListState): Totals {
  const checked = state.items.filter((item) => item.checked);
  return {
    estimatedCents: state.items.reduce((sum, item) => sum + itemTotalCents(item), 0),
    spentCents: checked.reduce((sum, item) => sum + itemTotalCents(item), 0),
    checkedCount: checked.length,
    totalCount: state.items.length,
  };
}

export function canFinalize(state: ListState): boolean {
  return state.items.some((item) => item.checked);
}

export function summarize(state: ListState): PurchaseSummary {
  const checked = state.items.filter((item) => item.checked);
  const spentCents = checked.reduce((sum, item) => sum + itemTotalCents(item), 0);
  const byCategory = new Map<CategoryId, number>();
  for (const item of checked) {
    byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + itemTotalCents(item));
  }

  const shares = [...byCategory.entries()]
    .map(([category, cents]) => ({
      category,
      cents,
      percent: spentCents === 0 ? 0 : Math.round((cents / spentCents) * 100),
    }))
    .sort((a, b) => b.cents - a.cents || categoryIds.indexOf(a.category) - categoryIds.indexOf(b.category));

  return {
    spentCents,
    itemCount: checked.length,
    pendingCount: state.items.length - checked.length,
    shares,
  };
}

export function startNewList(state: ListState, carryPending: boolean): ListState {
  const pending = carryPending ? state.items.filter((item) => !item.checked) : [];
  return createList(pending);
}
