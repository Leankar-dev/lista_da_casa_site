import { describe, expect, it } from 'vitest';
import { categoryColors, themes, type ThemeName } from '../../src/styles/tokens';

const channel = (value: number) => {
  const unit = value / 255;
  return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

const ratio = (first: string, second: string) => {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

const mix = (base: string, over: string, amount: number) =>
  `#${[1, 3, 5]
    .map((start) => {
      const from = parseInt(base.slice(start, start + 2), 16);
      const to = parseInt(over.slice(start, start + 2), 16);
      return Math.round(from * (1 - amount) + to * amount)
        .toString(16)
        .padStart(2, '0');
    })
    .join('')}`;

const themeNames = Object.keys(themes) as ThemeName[];
const backgrounds = ['bg', 'surface', 'sunken'] as const;
const textTokens = ['text', 'textSoft', 'primary', 'secondary', 'error', 'success'] as const;
const componentTokens = ['border', 'focus'] as const;

describe.each(themeNames)('contraste no tema %s', (name) => {
  const tokens = themes[name];

  it.each(backgrounds.flatMap((bg) => textTokens.map((token) => [token, bg] as const)))(
    'texto %s sobre %s tem pelo menos 4,5:1',
    (token, bg) => {
      expect(ratio(tokens[token], tokens[bg])).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(backgrounds.flatMap((bg) => componentTokens.map((token) => [token, bg] as const)))(
    'componente %s sobre %s tem pelo menos 3:1',
    (token, bg) => {
      expect(ratio(tokens[token], tokens[bg])).toBeGreaterThanOrEqual(3);
    },
  );

  it('texto do botão primário passa em repouso e em hover', () => {
    expect(ratio(tokens.onPrimary, tokens.primary)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(tokens.onPrimary, tokens.primaryHover)).toBeGreaterThanOrEqual(4.5);
  });

  it('o botão primário se destaca do fundo e do cartão', () => {
    expect(ratio(tokens.primary, tokens.bg)).toBeGreaterThanOrEqual(3);
    expect(ratio(tokens.primary, tokens.surface)).toBeGreaterThanOrEqual(3);
  });

  it('o preenchimento da barra de progresso se destaca do trilho', () => {
    expect(ratio(tokens.primary, tokens.track)).toBeGreaterThanOrEqual(3);
  });

  it('o contorno separa a placa da logo da Leankar do fundo', () => {
    expect(ratio(tokens.border, tokens.plate)).toBeGreaterThanOrEqual(3);
  });

  it.each(Object.entries(categoryColors))('texto sobre o fundo tingido de %s tem pelo menos 4,5:1', (_, color) => {
    expect(ratio(tokens.text, mix(tokens.surface, color, 0.15))).toBeGreaterThanOrEqual(4.5);
  });
});
