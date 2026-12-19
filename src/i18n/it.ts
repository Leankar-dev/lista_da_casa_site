import type { Dictionary } from './pt-br';

const it: Dictionary = {
  a11y: {
    skipToContent: 'Vai al contenuto',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    mainNav: 'Navigazione principale',
    footerNav: 'Link del piè di pagina',
    opensInNewTab: 'si apre in una nuova scheda',
    appHome: 'Lista da Casa, pagina iniziale',
  },
  nav: {
    demo: 'Demo',
    features: 'Funzionalità',
    faq: 'FAQ',
    support: 'Assistenza',
    download: 'Scarica',
    home: 'Home',
  },
  theme: {
    label: 'Tema',
    auto: 'Automatico',
    light: 'Chiaro',
    dark: 'Scuro',
  },
  language: {
    label: 'Lingua',
  },
  common: {
    inEnglish: '(in inglese)',
    free: 'Gratuita',
    android: 'Android 7.0 o superiore',
    noSignup: 'Senza registrazione',
    chipsLabel: "L'app in breve",
    platformNote: 'Disponibile per Android.',
    appLanguages: "L'app è disponibile in portoghese, inglese e spagnolo; attualmente non è disponibile in italiano.",
  },
  meta: {
    homeTitle: 'Lista da Casa: lista della spesa per Android',
    homeDescription:
      'Prepara la lista della spesa, segna cosa hai comprato, guarda quanto hai speso e consulta cronologia e grafici. Gratuita e senza registrazione, per Android.',
    faqTitle: 'Domande frequenti | Lista da Casa',
    faqDescription:
      "Risposte su installazione, liste, cronologia, grafici, negozi, annunci e privacy dell'app Lista da Casa per Android.",
    supportTitle: 'Assistenza | Lista da Casa',
    supportDescription:
      "Hai bisogno di aiuto con Lista da Casa? Scopri cosa indicare e come contattare l'assistenza via e-mail.",
  },
  hero: {
    title: 'La tua spesa sotto controllo.',
    subtitle:
      'Prepara la lista, segna cosa hai comprato, guarda quanto hai speso e consulta cronologia, grafici e totali mensili. Senza registrazione.',
    demoCta: 'Guarda la demo',
  },
  demo: {
    title: 'Provala senza installare',
    intro: "Prepara qui una mini lista della spesa. È una versione semplificata dell'app, pensata solo per farti provare.",
    badge: 'Demo · simulazione nel browser, nulla viene salvato né inviato',
    regionLabel: 'Demo interattiva della lista della spesa',
    noScript: "Schermata dell'app. Attiva JavaScript per provare la demo.",
    summaryLabel: 'Riepilogo della lista',
    totalEstimated: 'Totale Stimato',
    totalSpent: 'Totale Speso',
    progressLabel: 'Avanzamento della spesa',
    progressText: '{checked}/{total}',
    progressValue: '{checked} di {total} articoli acquistati',
    finalize: 'Concludi Acquisto',
    addHeading: 'Aggiungi Articolo',
    suggestion: 'Suggerimento',
    suggestionPlaceholder: 'Scegli un suggerimento...',
    name: "Nome dell'Articolo",
    quantity: 'Quantità',
    price: 'Prezzo',
    category: 'Categoria',
    itemTotal: "Totale dell'articolo",
    add: 'Aggiungi',
    listHeading: 'Articoli',
    empty: 'La lista è vuota. Aggiungi un articolo.',
    remove: 'Rimuovi {name}',
    errorRequired: 'Campo obbligatorio',
    errorInvalid: 'Valore non valido',
    itemMeta: '{quantity}x • {price}',
    live: 'Totale stimato {estimated}. Totale speso {spent}. {checked} di {total} articoli acquistati.',
    added: 'Articolo aggiunto: {name}.',
    removed: 'Articolo rimosso: {name}.',
    summaryHeading: "Riepilogo dell'acquisto",
    summarySpent: 'Totale speso',
    itemCount: { one: '{count} articolo', other: '{count} articoli' },
    byCategory: 'Per categoria',
    carry: 'Porta gli articoli non acquistati nella lista successiva',
    newList: 'Nuova lista',
  },
  features: {
    title: "Cosa fa l'app",
    intro: "Dal primo articolo alla cronologia degli acquisti, tutto in un solo posto.",
    items: [
      {
        title: 'Prepara la lista',
        text: 'Aggiungi gli articoli in pochi secondi: scegli un suggerimento o scrivi il nome.',
        points: [
          "Suggerimenti di articoli nella lingua dell'app",
          "Nome, quantità, prezzo e note, con il totale dell'articolo calcolato subito",
          '20 categorie, ognuna con icona e colore',
        ],
      },
      {
        title: 'Segna e tieni il conto',
        text: 'Segna ogni articolo con la sua casella e guarda la spesa crescere mentre acquisti.',
        points: [
          'Totale Stimato e Totale Speso affiancati',
          "Barra di avanzamento con gli articoli acquistati e il totale",
          'Gli articoli acquistati hanno il nome barrato',
        ],
      },
      {
        title: 'Concludi e consulta la cronologia',
        text: "Quando hai finito, concludi la lista: l'acquisto passa nella cronologia, organizzata per anno.",
        points: [
          "Scegli la data e il negozio dell'acquisto (il negozio è facoltativo)",
          'Gli articoli non acquistati possono passare alla lista successiva',
          "Apri il dettaglio di ogni acquisto e modifica nome, data e negozio",
        ],
      },
      {
        title: 'Negozi',
        text: 'Salva i negozi in cui fai la spesa, con nome e indirizzo.',
        points: [
          "L'indirizzo è facoltativo",
          'Non sono accettati nomi duplicati',
          "Scegli il negozio quando concludi l'acquisto",
        ],
      },
      {
        title: 'Grafici',
        text: 'Guarda dove va il tuo denaro, mese per mese e per categoria.',
        points: ['Andamento delle spese per mese', 'Distribuzione per categoria, con le percentuali', 'Filtro per anno'],
      },
      {
        title: 'Totali mensili',
        text: 'Tieni traccia di quanto hai speso in ogni mese.',
        points: ['Totale e numero di acquisti per mese', 'Media per acquisto', "Media mensile dell'anno"],
      },
    ],
  },
  privacy: {
    title: 'Privacy in breve',
    points: [
      'Nessuna registrazione, nessun account e nessun PIN.',
      'Le tue liste, i tuoi articoli, i negozi e la cronologia restano sul tuo dispositivo e non vengono inviati allo sviluppatore.',
      "L'app è gratuita e mostra annunci. Alla prima apertura ti chiede se accetti. Se rifiuti, l'app non avvia il servizio pubblicitario. Puoi cambiare la scelta in Impostazioni.",
      "Android può includere i dati dell'app nel backup di Google, se lo hai attivato.",
    ],
    fullPolicy: 'Informativa sulla privacy completa',
  },
  gallery: {
    title: 'Galleria',
    intro: "Schermate dell'app, con dati di esempio.",
    regionLabel: "Schermate dell'app",
    languageNote: "Le schermate mostrano l'app in portoghese brasiliano.",
    items: [
      {
        title: 'Lista della spesa',
        alt: "Schermata Lista della Spesa dell'app: scheda con Totale Stimato e Totale Speso, barra di avanzamento di 3 articoli su 8, pulsante Concludi Acquisto e gli articoli, con quelli acquistati barrati.",
      },
      {
        title: 'Aggiungi articolo',
        alt: "Schermata Aggiungi Articolo dell'app: campo dei suggerimenti, nome dell'articolo, quantità, prezzo, totale stimato dell'articolo e categoria.",
      },
      {
        title: 'Categorie',
        alt: "Elenco delle categorie dell'app, ognuna con emoji e nome, come Frutta e Verdura, Latticini, Carne e Pollo, Bevande, Pulizia e Snack.",
      },
      {
        title: 'Cronologia',
        alt: "Schermata Cronologia dell'app: acquisti del 2026, ognuno con negozio, data, numero di articoli, totale e il pulsante Vedi Dettagli.",
      },
      {
        title: "Dettaglio dell'acquisto",
        alt: "Schermata di dettaglio di un acquisto: data, negozio, articoli, Totale Speso e l'elenco degli articoli acquistati.",
      },
      {
        title: 'Negozi',
        alt: 'Schermata Gestione Negozi: tre negozi con nome e indirizzo, ognuno con i pulsanti per modificare ed eliminare.',
      },
      {
        title: 'Grafici',
        alt: "Schermata Grafici dell'app: grafico ad anello della Distribuzione per Categoria con la legenda delle percentuali e il pulsante Vedi Totali Mensili.",
      },
      {
        title: 'Totali mensili',
        alt: "Schermata Totali Mensili del 2026: media mensile dell'anno e, per ogni mese, il numero di acquisti, il totale e la media per acquisto.",
      },
    ],
  },
  video: {
    title: "Guarda l'app in uso",
    description: 'Dimostrazione video di Lista da Casa: creare la lista, spuntare ciò che hai comprato, concludere la spesa e seguire le spese per mese e per categoria.',
    caption: 'Video di 1 min 9 s. Senza narrazione.',
    languageNote: 'Il testo sullo schermo è in portoghese brasiliano.',
    unsupported: 'Il tuo browser non riesce a riprodurre questo video.',
    transcriptTitle: 'Trascrizione del video',
    transcriptIntro: 'Il video non ha narrazione. Questa è la descrizione delle immagini e del testo che compare sullo schermo.',
    onScreen: 'Testo sullo schermo',
    scenes: [
      {
        title: 'Apertura',
        description: 'Sfondo scuro con una domanda. Un valore con punti interrogativi si mescola sullo schermo e poi compare la risposta.',
        onScreen: ['Quanto hai speso al supermercato questo mese?', 'R$ ???,??', 'Basta tirare a indovinare.'],
      },
      {
        title: 'Presentazione',
        description: "L'icona dell'app entra nello schermo con coriandoli nei colori del marchio.",
        onScreen: ['Lista da Casa', 'La tua spesa sotto controllo.', 'by Leankar.dev'],
      },
      {
        title: '1 · Prepara la lista',
        description: "La persona aggiunge un articolo: scrive il nome, digita il prezzo, sceglie la categoria e salva. L'articolo compare nella lista.",
        onScreen: [
          'Prepara la tua lista in pochi secondi',
          "Scegli un suggerimento o digita l'articolo.",
          'Suggerimenti pronti',
          'Totale stimato subito',
          '20 categorie con colore e icona',
        ],
      },
      {
        title: '2 · Segna cosa hai comprato',
        description: 'Il riepilogo mostra il Totale Stimato e il Totale Speso. Gli articoli vengono segnati e la barra di avanzamento procede.',
        onScreen: ['Segna ogni articolo, guarda il totale.', 'Stimato × speso, in tempo reale.', 'Barra di avanzamento della spesa'],
      },
      {
        title: '3 · Concludi',
        description:
          "La persona conclude l'acquisto. La finestra chiede la data e il negozio e offre di portare gli articoli non acquistati nella lista successiva. L'acquisto passa nella cronologia e se ne apre il dettaglio.",
        onScreen: [
          'Finito? Resta nella cronologia.',
          "Scegli la data e il negozio dell'acquisto.",
          'Gli articoli non acquistati passano alla lista successiva',
          'Dettaglio di ogni acquisto',
        ],
      },
      {
        title: '4 · Capisci le tue spese',
        description: 'Grafico a barre con le spese per mese, grafico ad anello per categoria e l\'elenco dei totali mensili con le medie.',
        onScreen: [
          'Dove va il tuo denaro?',
          'Spese mese per mese',
          'Per categoria',
          'Totali mensili',
          'Media per acquisto',
          "Media mensile dell'anno",
        ],
      },
      {
        title: '5 · Senza complicazioni',
        description:
          'Compare la nuova lista con gli articoli non acquistati. In Impostazioni vengono mostrati la lingua e il tema, e la cronologia compare nel tema scuro.',
        onScreen: [
          'Semplice e diretta.',
          'Senza registrazione',
          'Liste senza bisogno di internet',
          'Liste e cronologia restano sul dispositivo',
          'Portoghese, inglese e spagnolo',
          'Tema chiaro e scuro',
        ],
      },
      {
        title: 'Invito finale',
        description: "Compaiono l'icona dell'app, il pulsante di installazione, un codice QR e l'indirizzo del sito di Leankar.dev.",
        onScreen: ['Installa gratis su Google Play', 'Scopri di più su leankar.dev', 'Inquadra con la fotocamera e installa'],
      },
    ],
  },
  about: {
    title: "Informazioni sull'app",
    paragraphs: [
      "Le liste su carta si perdono, il blocco note non è fatto per la spesa e alcune app per la spesa sono pesanti o chiedono un account. Lista da Casa è nata per essere semplice: aprire l'app, creare la lista e andare a fare la spesa.",
      "Le categorie sono il cuore dell'app. Ogni articolo ha una delle 20 categorie, con icona e colore, e i grafici le usano per mostrare dove vanno i tuoi soldi.",
      "L'app è realizzata con Flutter. Le tue liste sono salvate in un database SQLite sul dispositivo stesso, a cui si accede con Drift.",
    ],
    techLabel: 'Tecnologie',
  },
  requirements: {
    title: 'Requisiti e compatibilità',
    rows: [
      { label: 'Piattaforma', value: 'Android' },
      { label: 'Versione minima', value: 'Android 7.0 o superiore' },
      { label: "Lingue dell'app", value: 'Portoghese (Brasile e Portogallo), inglese e spagnolo' },
      { label: 'Prezzo', value: "Gratuita, senza acquisti all'interno dell'app" },
      { label: 'Annunci', value: 'Un banner e un annuncio a schermo intero quando concludi un acquisto, solo se li accetti alla prima apertura. Puoi cambiare la scelta in Impostazioni.' },
      { label: 'Internet', value: "Le funzioni principali non richiedono internet. Solo gli annunci e l'aggiornamento dell'app usano la rete." },
      { label: 'Autorizzazioni', value: "Internet, stato della rete e ID pubblicitario. L'app non chiede l'accesso a posizione, fotocamera, microfono, contatti o archiviazione." },
    ],
  },
  faqPreview: {
    title: 'Domande frequenti',
    seeAll: 'Vedi tutte le domande',
    items: [
      {
        question: 'Devo creare un account?',
        answer: "No. L'app non ha registrazione, accesso né PIN: basta aprirla e usarla.",
      },
      {
        question: "L'app è gratuita? Ha annunci?",
        answer:
          "L'app è gratuita e non ha acquisti al suo interno. Ha annunci, ma solo se li accetti alla prima apertura. Se rifiuti, il servizio pubblicitario non viene avviato, e puoi cambiare la scelta in Impostazioni.",
      },
      {
        question: 'I miei dati lasciano il mio dispositivo?',
        answer:
          "Le tue liste, i tuoi articoli, i negozi e la cronologia restano sul dispositivo e non vengono inviati allo sviluppatore. Se accetti gli annunci, il servizio pubblicitario raccoglie dati del dispositivo, come l'ID pubblicitario e l'indirizzo IP. Android può inoltre includere i dati dell'app nel backup di Google, se lo hai attivato.",
      },
    ],
  },
  cta: {
    title: 'Pronto a organizzare la spesa?',
    text: 'Installa Lista da Casa sul tuo Android e inizia subito a preparare la lista.',
    faqLink: 'Dubbi? Leggi le domande frequenti.',
  },
  faq: {
    title: 'Domande frequenti',
    intro: "Risposte rapide su Lista da Casa. Se non trovi quello che cerchi, scrivi all'assistenza.",
    indexLabel: 'Categorie di domande',
    supportLink: "Contatta l'assistenza",
    categories: {
      install: 'Installazione',
      lists: 'Liste e articoli',
      history: 'Cronologia e grafici',
      markets: 'Negozi',
      settings: 'Impostazioni',
      ads: 'Annunci e privacy',
      support: 'Assistenza',
    },
    questions: {
      where: {
        question: "Dove scarico l'app?",
        answer: 'Su Google Play: cerca Lista da Casa oppure usa il pulsante di download di questa pagina. Serve Android 7.0 o superiore.',
      },
      compat: {
        question: 'Quali dispositivi sono compatibili?',
        answer: "Lista da Casa è un'app per Android e funziona sui dispositivi con Android 7.0 o superiore.",
      },
      internet: {
        question: "L'app ha bisogno di internet?",
        answer: "Le funzioni principali non richiedono internet: creare la lista, spuntare gli articoli e vedere cronologia e grafici funziona senza connessione, perché i dati restano sul dispositivo. Internet serve per gli annunci, se li accetti, e per l'aggiornamento dell'app.",
      },
      version: {
        question: 'Come vedo la versione installata?',
        answer: 'Nella schermata della lista, apri il menu laterale, tocca Impostazioni e cerca la versione nella sezione Informazioni.',
      },
      update: {
        question: "Come aggiorno l'app?",
        answer: "Da Google Play. L'app ti avvisa anche quando è disponibile un aggiornamento.",
      },
      multiple: {
        question: 'Posso avere più liste contemporaneamente?',
        answer: "No. L'app ha una sola lista attiva alla volta. Quando concludi l'acquisto, passa nella cronologia e inizi la successiva.",
      },
      add: {
        question: 'Come aggiungo un articolo?',
        answer: 'Nella scheda Lista della Spesa, tocca il pulsante +. Scegli un suggerimento o scrivi il nome, indica la quantità e il prezzo, scegli la categoria, scrivi delle note se vuoi e tocca Salva.',
      },
      check: {
        question: 'Come segno ciò che ho comprato?',
        answer: "Tocca la casella accanto all'articolo. Il nome dell'articolo viene barrato e il suo valore entra nel Totale Speso.",
      },
      totals: {
        question: 'Cosa sono il Totale Stimato e il Totale Speso?',
        answer: 'Il Totale Stimato somma tutti gli articoli della lista (quantità × prezzo). Il Totale Speso somma solo gli articoli che hai segnato come acquistati. La barra di avanzamento mostra quanti articoli hai già acquistato.',
      },
      finalize: {
        question: "Come concludo un acquisto?",
        answer: 'Segna gli articoli acquistati e tocca Concludi Acquisto, che compare quando c\'è almeno un articolo segnato. Scegli la data e, se vuoi, il negozio.',
      },
      pending: {
        question: 'Cosa succede agli articoli non acquistati?',
        answer: "Quando concludi l'acquisto, puoi portare gli articoli non acquistati nella lista successiva. L'opzione è già selezionata e compare solo se ci sono articoli in sospeso.",
      },
      cancel: {
        question: 'Come annullo la lista attuale?',
        answer: "Nella schermata Aggiungi Articolo, usa il pulsante Annulla lista. L'app chiede una conferma ed elimina tutti gli articoli della lista attuale.",
      },
      limits: {
        question: 'Ci sono limiti di dimensione?',
        answer: "Il nome dell'articolo può avere fino a 100 caratteri e la quantità arriva fino a 9999. Il nome del negozio può avere fino a 50 caratteri.",
      },
      previous: {
        question: 'Dove vedo gli acquisti precedenti?',
        answer: 'Nella scheda Cronologia, divisi per anno. Tocca un acquisto per vederne il dettaglio.',
      },
      edit: {
        question: "Posso modificare un acquisto concluso?",
        answer: "Sì, ma solo il nome della lista, la data e il negozio. Gli articoli dell'acquisto non si possono modificare.",
      },
      delete: {
        question: 'Posso eliminare un acquisto dalla cronologia?',
        answer: "Sì. Nella scheda Cronologia, usa il pulsante per eliminare l'acquisto; l'app chiede una conferma.",
      },
      charts: {
        question: "Quali grafici mostra l'app?",
        answer: "Nella scheda Grafici, barre con l'andamento delle spese per mese e un grafico ad anello con la distribuzione per categoria, con legenda. C'è un filtro per anno.",
      },
      monthly: {
        question: 'Cosa sono i totali mensili?',
        answer: "Un elenco che mostra, per ogni mese, il numero di acquisti, il totale e la media per acquisto, oltre alla media mensile dell'anno. Aprilo con il pulsante Vedi Totali Mensili, nella scheda Grafici, o in Resoconti, nel menu laterale.",
      },
      register: {
        question: 'Come aggiungo un negozio?',
        answer: "Nella scheda Negozi, tocca il pulsante + e indica il nome (fino a 50 caratteri) e, se vuoi, l'indirizzo. Puoi anche aggiungere un negozio quando concludi un acquisto.",
      },
      required: {
        question: "Il negozio è obbligatorio quando concludo l'acquisto?",
        answer: "No. Puoi concludere l'acquisto senza scegliere un negozio.",
      },
      duplicate: {
        question: 'Posso aggiungere due negozi con lo stesso nome?',
        answer: "No. L'app non accetta nomi di negozio duplicati.",
      },
      languages: {
        question: "In quali lingue è disponibile l'app?",
        answer: "Lista da Casa è disponibile in portoghese (Brasile e Portogallo), inglese e spagnolo. L'italiano non è supportato: questo sito è in italiano, ma l'app no. L'app usa la lingua del dispositivo se è una di queste; altrimenti si apre in portoghese del Portogallo. Puoi cambiare la lingua in Impostazioni.",
      },
      currency: {
        question: 'La valuta cambia con la lingua?',
        answer: 'Sì: real (R$) in portoghese del Brasile, euro (€) in portoghese del Portogallo e in spagnolo, e dollaro (US$) in inglese.',
      },
      theme: {
        question: 'Come cambio il tema?',
        answer: 'In Impostazioni, scegli tra chiaro, scuro o il tema del sistema.',
      },
      landscape: {
        question: "L'app ruota in orizzontale?",
        answer: "No. L'app funziona solo in verticale.",
      },
      appName: {
        question: "Perché il titolo dell'app cambia in inglese e in spagnolo?",
        answer: "L'icona e Google Play mostrano sempre Lista da Casa. All'interno dell'app, il titolo di alcune schermate segue la lingua, per esempio Home List in inglese e Lista del Hogar in spagnolo.",
      },
      ads: {
        question: "L'app ha annunci?",
        answer: "Sì, se li accetti. L'app mostra un banner e, quando concludi un acquisto, un annuncio a schermo intero, al massimo una volta ogni 30 minuti. L'app è gratuita e non ha acquisti al suo interno.",
      },
      refuse: {
        question: 'Posso rifiutare gli annunci?',
        answer: "Sì. Alla prima apertura l'app ti chiede se accetti. Se rifiuti, il servizio pubblicitario non viene avviato e nessun annuncio viene richiesto. Puoi cambiare la scelta in Impostazioni, in Annunci e Privacy.",
      },
      data: {
        question: 'I miei dati lasciano il mio dispositivo?',
        answer: "Le tue liste, i tuoi articoli, i negozi e la cronologia restano sul dispositivo e non vengono inviati allo sviluppatore. Se accetti gli annunci, il servizio pubblicitario raccoglie dati del dispositivo, come l'ID pubblicitario e l'indirizzo IP, come descritto nell'informativa sulla privacy.",
      },
      backup: {
        question: 'Il backup di Android include i miei dati?',
        answer: "Android può includere i dati dell'app nel backup di Google, se lo hai attivato.",
      },
      screenshot: {
        question: "Perché non riesco a fare uno screenshot dell'app?",
        answer: "L'app blocca gli screenshot e la registrazione dello schermo.",
      },
      pin: {
        question: "L'app ha un PIN o una password?",
        answer: "No. L'app non chiede registrazione, account, password né PIN.",
      },
      share: {
        question: 'Posso condividere, sincronizzare o esportare la lista?',
        answer: "No. L'app non ha queste funzioni.",
      },
      report: {
        question: 'Come segnalo un problema?',
        answer: "Scrivi all'assistenza raccontando cosa è successo. La pagina di assistenza spiega come.",
      },
      info: {
        question: 'Quali informazioni devo inviare?',
        answer: "Il modello del dispositivo, la versione di Android, la versione dell'app, cosa hai fatto e cosa è successo. Non inviare dati personali né liste complete.",
      },
    },
    policyLink: 'Informativa sulla privacy completa',
    supportPage: "Vai all'assistenza",
  },
  support: {
    title: 'Assistenza',
    intro: 'Hai bisogno di aiuto con Lista da Casa? Ecco come contattarci.',
    beforeTitle: 'Prima di scrivere',
    beforeText: 'Il tuo dubbio potrebbe avere già una risposta nelle domande frequenti.',
    beforeLink: 'Vedi le domande frequenti',
    infoTitle: 'Cosa indicare',
    infoIntro: 'Più dettagli ci sono, più in fretta si capisce cosa è successo:',
    infoItems: [
      'Il modello del dispositivo',
      'La versione di Android (nelle Impostazioni del dispositivo, Informazioni sul telefono)',
      "La versione dell'app (nelle Impostazioni dell'app, Informazioni, nel formato 0.10.2+11)",
      'Cosa hai fatto e cosa è successo',
      "Se possibile, la lingua in cui è l'app",
    ],
    versionTitle: "Come trovare la versione dell'app",
    versionSteps: [
      'Nella schermata della lista, apri il menu laterale.',
      'Tocca Impostazioni.',
      'Cerca la versione nella sezione Informazioni.',
    ],
    contactTitle: 'Contatto',
    contactText: "Scrivi all'indirizzo qui sotto.",
    contactButton: "Invia un'e-mail",
    subject: 'assistenza',
    privacyNote: "Non inviare dati personali né liste complete. Basta descrivere il problema: le tue liste restano sul dispositivo e non vengono inviate allo sviluppatore.",
    policyText: "Per sapere come l'app tratta i dati, leggi l'informativa sulla privacy.",
  },
  notFound: {
    title: 'Pagina non trovata',
    text: "L'indirizzo che hai aperto non esiste o è stato spostato.",
    home: 'Vai alla home',
    faq: 'Vedi le domande frequenti',
  },
  footer: {
    privacy: 'Informativa sulla privacy',
    sitePrivacy: 'Privacy di questo sito',
    byDeveloper: 'by Leankar.dev',
    contact: 'Contatto',
    badgeAlt: 'Disponibile su Google Play',
    trademark: 'Google Play e il logo di Google Play sono marchi di Google LLC.',
    rights: '© 2026 Leankar.dev',
    madeWith: 'Fatto con {heart} e Flutter',
    heartLabel: 'amore',
  },
};

export default it;
