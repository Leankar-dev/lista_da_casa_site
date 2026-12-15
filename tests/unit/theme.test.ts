import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { themeInitScript, themeStorageKey } from '../../src/lib/theme';
import { buildThemeCss, themes } from '../../src/styles/tokens';

const runInitScript = (stored: string | null) => {
  const attributes: Record<string, string> = {};
  const classes: string[] = [];
  const metaContents: string[] = [];
  const meta = { setAttribute: (_: string, value: string) => metaContents.push(value) };
  const document = {
    documentElement: {
      classList: { add: (name: string) => classes.push(name) },
      setAttribute: (name: string, value: string) => (attributes[name] = value),
    },
    querySelectorAll: () => ({ forEach: (callback: (item: typeof meta) => void) => callback(meta) }),
  };
  const localStorage = { getItem: (key: string) => (key === themeStorageKey ? stored : null) };
  runInNewContext(themeInitScript, { document, localStorage });
  return { attributes, classes, metaContents };
};

describe('script de inicialização do tema', () => {
  it('marca a página como com JavaScript', () => {
    expect(runInitScript(null).classes).toEqual(['js']);
  });

  it('sem escolha salva, não define o tema', () => {
    expect(runInitScript(null).attributes).toEqual({});
  });

  it('ignora valores inesperados', () => {
    expect(runInitScript('sepia').attributes).toEqual({});
  });

  it.each(['light', 'dark'] as const)('aplica a escolha %s e a cor da barra do navegador', (choice) => {
    const result = runInitScript(choice);
    expect(result.attributes['data-theme']).toBe(choice);
    expect(result.metaContents).toEqual([themes[choice].bg]);
  });

  it('não quebra quando o armazenamento falha', () => {
    expect(() =>
      runInNewContext(themeInitScript, {
        document: { documentElement: { classList: { add: () => undefined } } },
        localStorage: {
          getItem: () => {
            throw new Error('bloqueado');
          },
        },
      }),
    ).not.toThrow();
  });
});

describe('CSS dos tokens', () => {
  const css = buildThemeCss();

  it('declara o esquema automático, o claro e o escuro', () => {
    expect(css).toContain(':root{color-scheme:light dark;');
    expect(css).toContain("@media (prefers-color-scheme:dark){:root:not([data-theme='light'])");
    expect(css).toContain(":root[data-theme='light']{color-scheme:light}");
    expect(css).toContain(":root[data-theme='dark']{color-scheme:dark;");
  });

  const automaticDark = css.match(/@media[^{]*\{[^{]*\{([^}]*)\}\}/)?.[1] ?? '';
  const manualDark = css.match(/data-theme='dark'\]\{([^}]*)\}/)?.[1] ?? '';

  it.each(Object.entries(themes.dark))('o escuro declara %s no automático e no manual', (name, value) => {
    const variable = `--tok-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}:${value};`;
    expect(automaticDark).toContain(variable);
    expect(manualDark).toContain(variable);
  });

  it('declara as 20 cores de categoria', () => {
    expect(css.match(/--cat-[a-z-]+:#/g)).toHaveLength(20);
  });
});
