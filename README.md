# Lista da Casa — Website

Site oficial do aplicativo **Lista da Casa**, desenvolvido por [Leankar.dev](https://leankar.dev).

**Site:** <https://listadacasa.leankar.dev>

[Baixar o app na Google Play](https://play.google.com/store/apps/details?id=dev.leankar.listadacasa)

O site é estático e tem:

- Página inicial com apresentação do app, demonstração interativa de uma lista de compras (por mouse, toque e teclado, sem armazenar dados), recursos, capturas de tela, vídeo, requisitos e FAQ resumido.
- FAQ completo por categoria, suporte e página 404. A página de privacidade local só é gerada depois da aprovação da política; até lá, o site aponta para a política já publicada.
- Cinco versões: português do Brasil (padrão, na raiz), português de Portugal, inglês, espanhol e italiano.
- Tema claro e escuro, com preferência do sistema.

## Tecnologias

- [Astro 7](https://astro.build/) com saída estática
- TypeScript, sem framework de interface, backend, banco de dados; Google Analytics 4 só no domínio publicado
- Tailwind CSS 4
- Vitest (lógica) e Playwright com axe (navegador e acessibilidade)

## Requisitos

- Node.js 22.23.4 ou superior (o projeto usa o 24, fixado em `.nvmrc`)
- npm

## Instalação e execução local

```sh
git clone https://github.com/Leankar-dev/lista_da_casa_site.git
cd lista_da_casa_site
npm ci
npm run dev
```

O endereço local é <http://localhost:4321>.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run check` | Verifica tipos e chaves de tradução |
| `npm run build` | Executa a verificação e gera o site em `dist/` |
| `npm run preview` | Serve o conteúdo de `dist/` |
| `npm test` | Testes de unidade (Vitest) |
| `npm run test:e2e` | Testes no navegador (Playwright) |
| `npm run og` | Regera as imagens de compartilhamento em `public/og/` |

Os testes no navegador usam o build de produção. Antes da primeira execução, instale os navegadores e gere o build:

```sh
npx playwright install
npm run build
npm run test:e2e
```

A porta 4321 precisa estar livre, pois o Playwright inicia o próprio servidor. Depois de mudar um componente, rode `npm run build` de novo antes dos testes. O `npm run og` usa o Chromium instalado pelo Playwright.

## Configuração

### Endereço do site

A variável de ambiente `SITE_URL` define o endereço usado em canonical, `hreflang`, sitemap, `robots.txt` e dados estruturados. Sem ela, o build usa `http://localhost:4321`. No GitHub Actions, o build falha se ela não for informada.

PowerShell:

```powershell
$env:SITE_URL = 'https://listadacasa.leankar.dev'; npm run build
```

Bash:

```sh
SITE_URL=https://listadacasa.leankar.dev npm run build
```

### Publicação

O workflow [deploy.yml](.github/workflows/deploy.yml) tem três jobs:

1. **Testes:** testes de unidade, build e testes no navegador, em cada push e pull request para `main`. Se algum falhar, o relatório do Playwright fica anexado à execução por 7 dias.
2. **Build de publicação:** só na `main`, e só se a variável `SITE_URL` existir.
3. **Publicação:** envia o resultado ao GitHub Pages.

Se algum teste falhar, a versão no ar continua. O endereço vem da variável `SITE_URL` do repositório (*Settings > Secrets and variables > Actions > Variables*), que deve ser `https://listadacasa.leankar.dev`, sem barra no final. O domínio personalizado fica em *Settings > Pages*, e o DNS é um registro `CNAME` de `listadacasa` para `leankar-dev.github.io`.

Para publicar sem um novo commit, use *Actions > Testes e publicação > Run workflow*.

### Dados do produto

Ficam em `src/config/site.ts`: links, e-mail de suporte e duas chaves que impedem publicar conteúdo incompleto:

- `privacyApproved`: enquanto for `false`, a página `/privacy/` não é gerada e os links apontam para a política já publicada.
- `video`: arquivo e imagem de capa em `public/video/`, com a data e a duração usadas nos dados estruturados. A página pede ao navegador que só baixe o vídeo depois do clique.

## Estrutura

```text
.
├── .github/workflows/    testes e publicação
├── public/               arquivos copiados sem processamento
├── scripts/              imagens de compartilhamento e exportação de textos
├── src/
│   ├── assets/           logos, selos da Google Play e capturas
│   ├── components/       layout, seções e interface
│   ├── config/site.ts    dados do produto
│   ├── demo/             regras (engine.ts), catálogo e interface da demonstração
│   ├── i18n/             textos dos cinco idiomas
│   ├── layouts/          layout base
│   ├── lib/              tema e dados estruturados
│   ├── pages/            rotas
│   └── styles/           estilos e tokens de design
└── tests/
    ├── unit/             regras, textos, contraste e metadados
    └── e2e/              navegação, idiomas, SEO, links, layout, acessibilidade e demonstração
```

## Idiomas

O português do Brasil fica na raiz (`/`); os demais usam prefixo (`/pt-pt/`, `/en/`, `/es/`, `/it/`). Os textos ficam em `src/i18n/`, com o português do Brasil como referência: uma chave faltando em outro idioma quebra a verificação.

A origem das imagens copiadas do app está em [src/assets/ORIGIN.md](src/assets/ORIGIN.md).
