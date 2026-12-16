import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const today = new Date().toISOString().slice(0, 10);

const server = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
  resolve: { alias: { '@': `${root}src` } },
});

const escapeCell = (text) => String(text).replaceAll('|', '\\|').replaceAll('\n', ' ');

const flatten = (value, path = '') => {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => flatten(item, `${path}[${index}]`));
  return Object.entries(value).flatMap(([key, child]) => flatten(child, path ? `${path}.${key}` : key));
};

const section = (title, rows) =>
  [`## ${title}`, '', '| Chave | Texto | Revisão (ok ou correção) |', '|---|---|---|', ...rows.map(([key, text]) => `| \`${key}\` | ${escapeCell(text)} | |`), ''].join('\n');

try {
  const { locales, localeMeta } = await server.ssrLoadModule('/src/i18n/config.ts');
  const { getDictionary } = await server.ssrLoadModule('/src/i18n/utils.ts');
  const catalog = await server.ssrLoadModule('/src/demo/catalog.ts');

  for (const locale of locales) {
    const dictionary = getDictionary(locale);
    const namespaces = Object.keys(dictionary).map((name) => section(name, flatten(dictionary[name], name)));
    const categories = Object.entries(catalog.categoryNames[locale]).map(([id, name]) => [`categoryNames.${id}`, name]);
    const suggestions = catalog.suggestions[locale].map((name, index) => [`suggestions[${index}]`, name]);
    const items = catalog.sampleItems[locale].map((item, index) => [`sampleItems[${index}]`, `${item.name} · ${item.quantity} × ${item.priceCents / 100} · ${item.category}`]);

    const text = [
      `# Revisão de textos: ${localeMeta[locale].label}`,
      '',
      `> Gerado por \`npm run review\` em ${today}. Idioma \`${localeMeta[locale].lang}\`. Não edite este arquivo para mudar o site: devolva as correções e elas são aplicadas em \`src/i18n/${locale}.ts\`. Cada linha traz a chave do texto no código.`,
      '',
      'Marque **ok** ou escreva a correção na última coluna. Vocabulário do app e, em pt-PT, variante europeia: `docs/I18N.md`, seções 5 e 6.',
      '',
      ...namespaces,
      section('Nomes das categorias (do app)', categories),
      section('Sugestões de itens da demonstração (do app)', suggestions),
      section('Itens de exemplo da demonstração', items),
    ].join('\n');

    await writeFile(`${root}docs/REVISAO_${locale}.md`, text);
  }
} finally {
  await server.close();
}
