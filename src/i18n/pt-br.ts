const ptBr = {
  a11y: {
    skipToContent: 'Pular para o conteúdo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mainNav: 'Navegação principal',
    footerNav: 'Links do rodapé',
    opensInNewTab: 'abre em nova aba',
    appHome: 'Lista da Casa, página inicial',
  },
  nav: {
    demo: 'Demonstração',
    features: 'Recursos',
    faq: 'FAQ',
    support: 'Suporte',
    download: 'Baixar',
    home: 'Início',
  },
  theme: {
    label: 'Tema',
    auto: 'Automático',
    light: 'Claro',
    dark: 'Escuro',
  },
  language: {
    label: 'Idioma',
  },
  common: {
    inEnglish: '(em inglês)',
  },
  footer: {
    privacy: 'Política de privacidade',
    byDeveloper: 'by Leankar.dev',
    contact: 'Contato',
    badgeAlt: 'Disponível no Google Play',
    trademark: 'Google Play e o logotipo do Google Play são marcas da Google LLC.',
    rights: '© 2026 Leankar.dev',
  },
};

export type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof ptBr>;

export default ptBr as Dictionary;
