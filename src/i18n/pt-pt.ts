import type { Dictionary } from './pt-br';

const ptPt: Dictionary = {
  a11y: {
    skipToContent: 'Saltar para o conteúdo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mainNav: 'Navegação principal',
    footerNav: 'Ligações do rodapé',
    opensInNewTab: 'abre num novo separador',
    appHome: 'Lista da Casa, página inicial',
  },
  nav: {
    demo: 'Demonstração',
    features: 'Funcionalidades',
    faq: 'FAQ',
    support: 'Suporte',
    download: 'Descarregar',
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
    free: 'Gratuita',
    android: 'Android 7.0 ou superior',
    noSignup: 'Sem registo',
    chipsLabel: 'Resumo da app',
    platformNote: 'Disponível para Android.',
    appLanguages: 'A app está disponível em português (Brasil e Portugal), inglês e espanhol.',
  },
  meta: {
    homeTitle: 'Lista da Casa: lista de compras do supermercado para Android',
    homeDescription:
      'Monte a lista de compras, marque o que comprou, veja quanto gastou e consulte histórico, gráficos e totais mensais. Gratuita e sem registo, para Android.',
    faqTitle: 'Perguntas frequentes | Lista da Casa',
    faqDescription:
      'Respostas sobre instalação, listas, histórico, gráficos, mercados, anúncios e privacidade da app Lista da Casa para Android.',
    supportTitle: 'Suporte | Lista da Casa',
    supportDescription:
      'Precisa de ajuda com a Lista da Casa? Veja o que indicar e como falar com o suporte por e-mail.',
  },
  hero: {
    title: 'As suas compras do supermercado sob controlo.',
    subtitle:
      'Monte a lista, marque o que comprou, veja quanto gastou e consulte o histórico, os gráficos e os totais mensais. Sem registo.',
    demoCta: 'Ver demonstração',
  },
  demo: {
    title: 'Experimente sem instalar',
    intro: 'Monte aqui mesmo uma mini lista de compras. É uma versão simplificada da app, feita só para a experimentar.',
    badge: 'Demonstração · simulação no navegador, nada é guardado nem enviado',
    regionLabel: 'Demonstração interativa da lista de compras',
    noScript: 'Captura da app. Ative o JavaScript para experimentar a demonstração.',
    summaryLabel: 'Resumo da lista',
    totalEstimated: 'Total Estimado',
    totalSpent: 'Total Gasto',
    progressLabel: 'Progresso da compra',
    progressText: '{checked}/{total}',
    progressValue: '{checked} de {total} itens comprados',
    finalize: 'Finalizar Compra',
    addHeading: 'Adicionar Item',
    suggestion: 'Sugestão',
    suggestionPlaceholder: 'Escolher sugestão...',
    name: 'Nome do Item',
    quantity: 'Quantidade',
    price: 'Preço',
    category: 'Categoria',
    itemTotal: 'Total do item',
    add: 'Adicionar',
    listHeading: 'Itens',
    empty: 'A lista está vazia. Adicione um item.',
    remove: 'Remover {name}',
    errorRequired: 'Campo obrigatório',
    errorInvalid: 'Valor inválido',
    itemMeta: '{quantity}x • {price}',
    live: 'Total estimado {estimated}. Total gasto {spent}. {checked} de {total} itens comprados.',
    added: 'Item adicionado: {name}.',
    removed: 'Item removido: {name}.',
    summaryHeading: 'Resumo da compra',
    summarySpent: 'Total gasto',
    itemCount: { one: '{count} item', other: '{count} itens' },
    byCategory: 'Por categoria',
    carry: 'Levar os itens não comprados para a próxima lista',
    newList: 'Nova lista',
  },
  features: {
    title: 'O que a app faz',
    intro: 'Do primeiro item ao histórico de compras, tudo num só lugar.',
    items: [
      {
        title: 'Monte a lista',
        text: 'Adicione os itens em segundos: escolha uma sugestão ou escreva o nome.',
        points: [
          'Sugestões de itens no idioma da app',
          'Nome, quantidade, preço e observações, com o total do item calculado na hora',
          '20 categorias, cada uma com ícone e cor',
        ],
      },
      {
        title: 'Marque e acompanhe',
        text: 'Marque cada item na caixa de seleção e veja a despesa a crescer enquanto compra.',
        points: [
          'Total Estimado e Total Gasto lado a lado',
          'Barra de progresso com os itens comprados e o total',
          'Os itens comprados ficam com o nome riscado',
        ],
      },
      {
        title: 'Finalize e consulte o histórico',
        text: 'Ao terminar, finalize a lista: a compra vai para o histórico, organizado por ano.',
        points: [
          'Escolha a data e o mercado da compra (o mercado é opcional)',
          'Os itens não comprados podem ir para a próxima lista',
          'Abra o detalhe de cada compra e edite o nome, a data e o mercado',
        ],
      },
      {
        title: 'Mercados',
        text: 'Registe os mercados onde compra, com nome e morada.',
        points: [
          'A morada é opcional',
          'Não são aceites nomes repetidos',
          'Escolha o mercado ao finalizar a compra',
        ],
      },
      {
        title: 'Gráficos',
        text: 'Veja para onde vai o dinheiro, mês a mês e por categoria.',
        points: ['Evolução de gastos por mês', 'Distribuição por categoria, com percentagens', 'Filtro por ano'],
      },
      {
        title: 'Totais mensais',
        text: 'Acompanhe quanto gastou em cada mês.',
        points: ['Total e número de compras por mês', 'Média por compra', 'Média mensal do ano'],
      },
    ],
  },
  privacy: {
    title: 'Privacidade em resumo',
    points: [
      'Sem registo, sem conta e sem PIN.',
      'As suas listas, itens, mercados e histórico ficam no seu dispositivo e não são enviados ao programador.',
      'A app é gratuita e tem anúncios. Na primeira abertura, pergunta se aceita. Se recusar, a app não inicia o serviço de anúncios. Pode alterar a escolha em Definições.',
      'O Android pode incluir os dados da app na cópia de segurança da Google, se a tiver ativado.',
    ],
    fullPolicy: 'Política de privacidade completa',
  },
  gallery: {
    title: 'Galeria',
    intro: 'Ecrãs da app, com dados de exemplo.',
    regionLabel: 'Capturas de ecrã da app',
    languageNote: 'As capturas mostram a app em português do Brasil.',
    items: [
      {
        title: 'Lista de compras',
        alt: 'Ecrã Lista de Compras da app: cartão com Total Estimado e Total Gasto, barra de progresso de 3 em 8 itens, botão Finalizar Compra e os itens, com os comprados de nome riscado.',
      },
      {
        title: 'Adicionar item',
        alt: 'Ecrã Adicionar Item da app: campo de sugestões, nome do item, quantidade, preço, total estimado do item e categoria.',
      },
      {
        title: 'Categorias',
        alt: 'Lista de categorias da app, cada uma com emoji e nome, como Frutas e Vegetais, Laticínios, Carne e Frango, Bebidas, Limpeza e Snacks.',
      },
      {
        title: 'Histórico',
        alt: 'Ecrã Histórico da app: compras de 2026, cada uma com mercado, data, número de itens, total e o botão Ver Detalhes.',
      },
      {
        title: 'Detalhe da compra',
        alt: 'Ecrã de detalhe de uma compra: data, mercado, itens, Total Gasto e a lista dos itens comprados.',
      },
      {
        title: 'Mercados',
        alt: 'Ecrã Gestão de Mercados: três mercados com nome e morada, cada um com os botões de editar e eliminar.',
      },
      {
        title: 'Gráficos',
        alt: 'Ecrã Gráficos da app: gráfico circular de Distribuição por Categoria com a legenda de percentagens e o botão Ver Totais Mensais.',
      },
      {
        title: 'Totais mensais',
        alt: 'Ecrã Totais Mensais de 2026: média mensal do ano e, para cada mês, o número de compras, o total e a média por compra.',
      },
    ],
  },
  video: {
    title: 'Veja a app em uso',
    description: 'Demonstração em vídeo da Lista da Casa: montar a lista, marcar o que comprou, finalizar a compra e acompanhar as despesas por mês e por categoria.',
    caption: 'Vídeo de 1 min 9 s. Sem narração.',
    languageNote: 'O texto no ecrã está em português do Brasil.',
    unsupported: 'O seu navegador não consegue reproduzir este vídeo.',
    transcriptTitle: 'Transcrição do vídeo',
    transcriptIntro: 'O vídeo não tem narração. Esta é a descrição das imagens e do texto que aparece no ecrã.',
    onScreen: 'Texto no ecrã',
    scenes: [
      {
        title: 'Abertura',
        description: 'Fundo escuro com uma pergunta. Um valor com pontos de interrogação embaralha no ecrã e a resposta aparece a seguir.',
        onScreen: ['Quanto você gastou no mercado este mês?', 'R$ ???,??', 'Chega de chutar.'],
      },
      {
        title: 'Apresentação',
        description: 'O ícone da app entra no ecrã com confetti nas cores da marca.',
        onScreen: ['Lista da Casa', 'Suas compras sob controle.', 'by Leankar.dev'],
      },
      {
        title: '1 · Monte a lista',
        description: 'A pessoa adiciona um item: escreve o nome, digita o preço, escolhe a categoria e guarda. O item aparece na lista.',
        onScreen: [
          'Monte sua lista em segundos',
          'Escolha uma sugestão ou digite o item.',
          'Sugestões prontas',
          'Total estimado na hora',
          '20 categorias com cor e ícone',
        ],
      },
      {
        title: '2 · Marque o que comprou',
        description: 'O resumo mostra o Total Estimado e o Total Gasto. Os itens são marcados e a barra de progresso avança.',
        onScreen: ['Marque o item, veja o total.', 'Estimado × gasto, em tempo real.', 'Barra de progresso da compra'],
      },
      {
        title: '3 · Finalize',
        description:
          'A pessoa finaliza a compra. A caixa de diálogo pede a data e o mercado e oferece levar os itens não comprados para a próxima lista. A compra vai para o histórico e o detalhe dela é aberto.',
        onScreen: [
          'Finalizou? Fica no histórico.',
          'Escolha a data e o mercado da compra.',
          'Itens não comprados vão para a próxima lista',
          'Detalhe de cada compra',
        ],
      },
      {
        title: '4 · Entenda seus gastos',
        description: 'Gráfico de barras com os gastos por mês, gráfico circular por categoria e a lista de totais mensais com as médias.',
        onScreen: [
          'Para onde vai o seu dinheiro?',
          'Gastos mês a mês',
          'Por categoria',
          'Totais mensais',
          'Média por compra',
          'Média mensal do ano',
        ],
      },
      {
        title: '5 · Sem complicação',
        description:
          'A lista nova aparece com os itens não comprados. Em Definições, são mostrados o idioma e o tema, e o histórico aparece no tema escuro.',
        onScreen: [
          'Simples e direto.',
          'Sem cadastro',
          'Listas sem precisar de internet',
          'Listas e histórico ficam no aparelho',
          'Português, English e Español',
          'Tema claro e escuro',
        ],
      },
      {
        title: 'Chamada final',
        description: 'Aparecem o ícone da app, o botão de instalação, um código QR e o endereço do site da Leankar.dev.',
        onScreen: ['Instale grátis na Google Play', 'Conheça mais em leankar.dev', 'Aponte a câmera e instale'],
      },
    ],
  },
  about: {
    title: 'Sobre a app',
    paragraphs: [
      'As listas em papel perdem-se, o bloco de notas não foi feito para compras e algumas apps de supermercado são pesadas ou pedem uma conta. A Lista da Casa nasceu para ser simples: abrir a app, criar a lista e ir às compras.',
      'As categorias são o centro da app. Cada item tem uma das 20 categorias, com ícone e cor, e é através delas que os gráficos mostram para onde vai o seu dinheiro.',
      'A app foi feita com Flutter. As suas listas ficam numa base de dados SQLite no próprio dispositivo, acedida com Drift.',
    ],
    techLabel: 'Tecnologias',
  },
  requirements: {
    title: 'Requisitos e compatibilidade',
    rows: [
      { label: 'Plataforma', value: 'Android' },
      { label: 'Versão mínima', value: 'Android 7.0 ou superior' },
      { label: 'Idiomas da app', value: 'Português (Brasil e Portugal), inglês e espanhol' },
      { label: 'Preço', value: 'Gratuita, sem compras dentro da app' },
      { label: 'Anúncios', value: 'Um banner e um anúncio de ecrã inteiro ao finalizar uma compra, só se aceitar na primeira abertura. Pode alterar a escolha em Definições.' },
      { label: 'Internet', value: 'As funcionalidades principais não precisam de internet. Só os anúncios e a atualização da app usam a rede.' },
      { label: 'Permissões', value: 'Internet, estado da rede e ID de publicidade. A app não pede acesso à localização, câmara, microfone, contactos nem armazenamento.' },
    ],
  },
  faqPreview: {
    title: 'Perguntas frequentes',
    seeAll: 'Ver todas as perguntas',
    items: [
      {
        question: 'Preciso de criar uma conta?',
        answer: 'Não. A app não tem registo, início de sessão nem PIN: basta abrir e usar.',
      },
      {
        question: 'A app é gratuita? Tem anúncios?',
        answer:
          'A app é gratuita e não tem compras dentro dela. Tem anúncios, mas só se aceitar na primeira abertura. Se recusar, o serviço de anúncios não é iniciado, e pode alterar a escolha em Definições.',
      },
      {
        question: 'Os meus dados saem do meu dispositivo?',
        answer:
          'As suas listas, itens, mercados e histórico ficam no dispositivo e não são enviados ao programador. Se aceitar os anúncios, o serviço de anúncios recolhe dados do dispositivo, como o ID de publicidade e o endereço IP. O Android também pode incluir os dados da app na cópia de segurança da Google, se a tiver ativado.',
      },
    ],
  },
  cta: {
    title: 'Pronto para organizar as compras?',
    text: 'Descarregue a Lista da Casa no seu Android e comece já a montar a lista.',
    faqLink: 'Dúvidas? Veja as perguntas frequentes.',
  },
  faq: {
    title: 'Perguntas frequentes',
    intro: 'Respostas rápidas sobre a Lista da Casa. Se não encontrar o que procura, fale com o suporte.',
    indexLabel: 'Categorias de perguntas',
    supportLink: 'Falar com o suporte',
    categories: {
      install: 'Instalação',
      lists: 'Listas e itens',
      history: 'Histórico e gráficos',
      markets: 'Mercados',
      settings: 'Definições',
      ads: 'Anúncios e privacidade',
      support: 'Suporte',
    },
    questions: {
      where: {
        question: 'Onde descarrego a app?',
        answer: 'Na Google Play: procure por Lista da Casa ou use o botão de descarga desta página. É preciso ter Android 7.0 ou superior.',
      },
      compat: {
        question: 'Que dispositivos são compatíveis?',
        answer: 'A Lista da Casa é uma app para Android e funciona em dispositivos com Android 7.0 ou superior.',
      },
      internet: {
        question: 'A app precisa de internet?',
        answer: 'As funcionalidades principais não precisam de internet: criar a lista, marcar itens e consultar o histórico e os gráficos funcionam sem ligação, porque os dados ficam no dispositivo. A internet é usada pelos anúncios, se os aceitar, e pela atualização da app.',
      },
      version: {
        question: 'Como vejo a versão instalada?',
        answer: 'No ecrã da lista, abra o menu lateral, toque em Definições e procure a versão na secção Sobre.',
      },
      update: {
        question: 'Como atualizo a app?',
        answer: 'Pela Google Play. A app também avisa quando há uma atualização disponível.',
      },
      multiple: {
        question: 'Posso ter várias listas ao mesmo tempo?',
        answer: 'Não. A app tem uma lista ativa de cada vez. Ao finalizar a compra, ela vai para o histórico e começa a seguinte.',
      },
      add: {
        question: 'Como adiciono um item?',
        answer: 'No separador Lista de Compras, toque no botão +. Escolha uma sugestão ou escreva o nome, indique a quantidade e o preço, escolha a categoria, escreva observações se quiser e toque em Guardar.',
      },
      check: {
        question: 'Como marco o que comprei?',
        answer: 'Toque na caixa de seleção ao lado do item. O nome do item fica riscado e o valor entra no Total Gasto.',
      },
      totals: {
        question: 'O que são o Total Estimado e o Total Gasto?',
        answer: 'O Total Estimado soma todos os itens da lista (quantidade × preço). O Total Gasto soma só os itens que marcou como comprados. A barra de progresso mostra quantos itens já foram comprados.',
      },
      finalize: {
        question: 'Como finalizo uma compra?',
        answer: 'Marque os itens comprados e toque em Finalizar Compra, que aparece quando há pelo menos um item marcado. Escolha a data e, se quiser, o mercado.',
      },
      pending: {
        question: 'O que acontece aos itens não comprados?',
        answer: 'Ao finalizar a compra, pode levar os itens não comprados para a lista seguinte. A opção já vem marcada e só aparece se houver itens pendentes.',
      },
      cancel: {
        question: 'Como cancelo a lista atual?',
        answer: 'No ecrã Adicionar Item, use o botão Cancelar lista. A app pede uma confirmação e apaga todos os itens da lista atual.',
      },
      limits: {
        question: 'Há limite de tamanho?',
        answer: 'O nome do item pode ter até 100 caracteres e a quantidade vai até 9999. O nome do mercado pode ter até 50 caracteres.',
      },
      previous: {
        question: 'Onde vejo as compras anteriores?',
        answer: 'No separador Histórico, organizadas por ano. Toque numa compra para ver o detalhe.',
      },
      edit: {
        question: 'Posso editar uma compra finalizada?',
        answer: 'Sim, mas só o nome da lista, a data e o mercado. Os itens da compra não podem ser editados.',
      },
      delete: {
        question: 'Posso eliminar uma compra do histórico?',
        answer: 'Sim. No separador Histórico, use o botão de eliminar da compra; a app pede uma confirmação.',
      },
      charts: {
        question: 'Que gráficos mostra a app?',
        answer: 'No separador Gráficos, barras com a evolução de gastos por mês e um gráfico circular com a distribuição por categoria, com legenda. Há filtro por ano.',
      },
      monthly: {
        question: 'O que são os totais mensais?',
        answer: 'Uma lista que mostra, para cada mês, o número de compras, o total e a média por compra, além da média mensal do ano. Abra pelo botão Ver Totais Mensais, no separador Gráficos, ou em Relatórios, no menu lateral.',
      },
      register: {
        question: 'Como registo um mercado?',
        answer: 'No separador Mercados, toque no botão + e indique o nome (até 50 caracteres) e, se quiser, a morada. Também é possível registar um mercado na hora de finalizar a compra.',
      },
      required: {
        question: 'O mercado é obrigatório ao finalizar a compra?',
        answer: 'Não. Pode finalizar a compra sem escolher um mercado.',
      },
      duplicate: {
        question: 'Posso registar dois mercados com o mesmo nome?',
        answer: 'Não. A app não aceita nomes de mercado repetidos.',
      },
      languages: {
        question: 'Em que idiomas está a app?',
        answer: 'Em português (Brasil e Portugal), inglês e espanhol. A app usa o idioma do dispositivo, se for um destes; caso contrário, abre em português de Portugal. Pode alterar o idioma em Definições.',
      },
      currency: {
        question: 'A moeda muda com o idioma?',
        answer: 'Sim: real (R$) em português do Brasil, euro (€) em português de Portugal e em espanhol, e dólar (US$) em inglês.',
      },
      theme: {
        question: 'Como mudo o tema?',
        answer: 'Em Definições, escolha entre claro, escuro ou o tema do sistema.',
      },
      landscape: {
        question: 'A app roda para o modo horizontal?',
        answer: 'Não. A app funciona apenas na vertical.',
      },
      appName: {
        question: 'Porque é que o título da app muda em inglês e em espanhol?',
        answer: 'O ícone e a Google Play mostram sempre Lista da Casa. Dentro da app, o título de alguns ecrãs acompanha o idioma, por exemplo Home List em inglês e Lista del Hogar em espanhol.',
      },
      ads: {
        question: 'A app tem anúncios?',
        answer: 'Sim, se aceitar. A app mostra um banner e, ao finalizar uma compra, um anúncio de ecrã inteiro, no máximo uma vez a cada 30 minutos. A app é gratuita e não tem compras dentro dela.',
      },
      refuse: {
        question: 'Posso recusar os anúncios?',
        answer: 'Sim. Na primeira abertura a app pergunta se aceita. Se recusar, o serviço de anúncios não é iniciado e nenhum anúncio é pedido. Pode alterar a escolha em Definições, em Privacidade e Anúncios.',
      },
      data: {
        question: 'Os meus dados saem do meu dispositivo?',
        answer: 'As suas listas, itens, mercados e histórico ficam no dispositivo e não são enviados ao programador. Se aceitar os anúncios, o serviço de anúncios recolhe dados do dispositivo, como o ID de publicidade e o endereço IP, conforme a política de privacidade.',
      },
      backup: {
        question: 'A cópia de segurança do Android inclui os meus dados?',
        answer: 'O Android pode incluir os dados da app na cópia de segurança da Google, se a tiver ativado.',
      },
      screenshot: {
        question: 'Porque não consigo fazer uma captura de ecrã da app?',
        answer: 'A app bloqueia capturas e gravações de ecrã.',
      },
      pin: {
        question: 'A app tem PIN ou palavra-passe?',
        answer: 'Não. A app não pede registo, conta, palavra-passe nem PIN.',
      },
      share: {
        question: 'Posso partilhar, sincronizar ou exportar a lista?',
        answer: 'Não. A app não tem esses recursos.',
      },
      report: {
        question: 'Como comunico um problema?',
        answer: 'Escreva ao suporte a contar o que aconteceu. A página de suporte explica como.',
      },
      info: {
        question: 'Que informações devo enviar?',
        answer: 'O modelo do dispositivo, a versão do Android, a versão da app, o que fez e o que aconteceu. Não envie dados pessoais nem listas completas.',
      },
    },
    policyLink: 'Política de privacidade completa',
    supportPage: 'Ir para o suporte',
  },
  support: {
    title: 'Suporte',
    intro: 'Precisa de ajuda com a Lista da Casa? Veja como falar connosco.',
    beforeTitle: 'Antes de escrever',
    beforeText: 'A sua dúvida pode já estar respondida nas perguntas frequentes.',
    beforeLink: 'Ver as perguntas frequentes',
    infoTitle: 'O que indicar',
    infoIntro: 'Quanto mais detalhes, mais depressa se percebe o que aconteceu:',
    infoItems: [
      'O modelo do dispositivo',
      'A versão do Android (nas Definições do dispositivo, Acerca do telefone)',
      'A versão da app (nas Definições da app, Sobre, no formato 0.10.2+11)',
      'O que fez e o que aconteceu',
      'Se possível, o idioma em que a app está',
    ],
    versionTitle: 'Como encontrar a versão da app',
    versionSteps: [
      'No ecrã da lista, abra o menu lateral.',
      'Toque em Definições.',
      'Procure a versão na secção Sobre.',
    ],
    contactTitle: 'Contacto',
    contactText: 'Escreva para o endereço abaixo.',
    contactButton: 'Enviar e-mail',
    subject: 'suporte',
    privacyNote: 'Não envie dados pessoais nem listas completas. Basta descrever o problema: as suas listas ficam no dispositivo e não são enviadas ao programador.',
    policyText: 'Para saber como a app trata os dados, leia a política de privacidade.',
  },
  notFound: {
    title: 'Página não encontrada',
    text: 'O endereço que abriu não existe ou foi movido.',
    home: 'Ir para o início',
    faq: 'Ver as perguntas frequentes',
  },
  footer: {
    privacy: 'Política de privacidade',
    sitePrivacy: 'Privacidade deste site',
    byDeveloper: 'by Leankar.dev',
    contact: 'Contacto',
    badgeAlt: 'Obter no Google Play',
    trademark: 'Google Play e o logótipo do Google Play são marcas da Google LLC.',
    rights: '© 2026 Leankar.dev',
    madeWith: 'Feito com {heart} e Flutter',
    heartLabel: 'amor',
  },
};

export default ptPt;
