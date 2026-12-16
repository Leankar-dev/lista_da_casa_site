import { currencies } from '@/config/site';
import { localeMeta, type Locale } from './config';

export function formatMoney(locale: Locale, cents: number): string {
  const { code, numberLocale } = currencies[locale];
  return new Intl.NumberFormat(numberLocale, { style: 'currency', currency: code }).format(cents / 100);
}

export function currencySymbol(locale: Locale): string {
  const { code, numberLocale } = currencies[locale];
  const parts = new Intl.NumberFormat(numberLocale, { style: 'currency', currency: code }).formatToParts(0);
  return parts.find((part) => part.type === 'currency')?.value ?? code;
}

export function pricePlaceholder(locale: Locale): string {
  return new Intl.NumberFormat(currencies[locale].numberLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format(0);
}

export function formatPercent(locale: Locale, value: number): string {
  return new Intl.NumberFormat(currencies[locale].numberLocale, { style: 'percent' }).format(value / 100);
}

export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

export interface PluralForms {
  one: string;
  other: string;
}

export function plural(locale: Locale, count: number, forms: PluralForms): string {
  const category = new Intl.PluralRules(localeMeta[locale].lang).select(count);
  return interpolate(category === 'one' ? forms.one : forms.other, { count });
}
