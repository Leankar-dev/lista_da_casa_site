export const themes = {
  light: {
    bg: '#D6E6F2',
    surface: '#E6F0F7',
    sunken: '#CCDDEB',
    text: '#1B1F2A',
    textSoft: '#4A5060',
    primary: '#5046E5',
    onPrimary: '#FFFFFF',
    primaryHover: '#3B32C4',
    secondary: '#00695C',
    border: '#6B7788',
    borderDecor: '#AFC3D4',
    focus: '#3B32C4',
    track: '#B8CCDD',
    error: '#B3261E',
    success: '#1B6E2D',
    frame: '#0F1118',
    plate: '#020212',
    shadow: '0 1px 2px rgb(27 31 42 / 0.1), 0 8px 24px rgb(27 31 42 / 0.1)',
  },
  dark: {
    bg: '#3A3F4B',
    surface: '#404653',
    sunken: '#30353F',
    text: '#E8EAF0',
    textSoft: '#B7BCC9',
    primary: '#B4AFFF',
    onPrimary: '#1F2430',
    primaryHover: '#D2CEFF',
    secondary: '#2DD4BF',
    border: '#939AAD',
    borderDecor: '#5B6275',
    focus: '#D2CEFF',
    track: '#2A2F38',
    error: '#FFB4AB',
    success: '#7DDB8A',
    frame: '#0F1118',
    plate: '#020212',
    shadow: '0 1px 2px rgb(0 0 0 / 0.35), 0 8px 24px rgb(0 0 0 / 0.3)',
  },
} as const;

export const categoryColors = {
  fruits: '#FF6B6B',
  vegetables: '#4CAF50',
  dairy: '#FFD93D',
  meat: '#D32F2F',
  fish: '#29B6F6',
  bakery: '#FFAB40',
  beverages: '#26C6DA',
  cleaning: '#66BB6A',
  hygiene: '#AB47BC',
  frozen: '#42A5F5',
  snacks: '#FF7043',
  sweets: '#E91E63',
  grocery: '#8D6E63',
  petFood: '#EC407A',
  transport: '#5C6BC0',
  education: '#7E57C2',
  meals: '#FFA726',
  takeaway: '#FF5722',
  parapharmacy: '#26A69A',
  other: '#78909C',
} as const;

export const categoryVariable = (name: string): string => `--cat-${kebab(name)}`;

export type ThemeName = keyof typeof themes;
export type TokenName = keyof (typeof themes)['light'];

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

const declarations = (theme: ThemeName) =>
  Object.entries(themes[theme])
    .map(([name, value]) => `--tok-${kebab(name)}:${value};`)
    .join('');

const categoryDeclarations = Object.entries(categoryColors)
  .map(([name, value]) => `--cat-${kebab(name)}:${value};`)
  .join('');

export function buildThemeCss(): string {
  return [
    `:root{color-scheme:light dark;${declarations('light')}${categoryDeclarations}}`,
    `@media (prefers-color-scheme:dark){:root:not([data-theme='light']){${declarations('dark')}}}`,
    `:root[data-theme='light']{color-scheme:light}`,
    `:root[data-theme='dark']{color-scheme:dark;${declarations('dark')}}`,
  ].join('');
}
