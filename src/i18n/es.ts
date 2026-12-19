import type { Dictionary } from './pt-br';

const es: Dictionary = {
  a11y: {
    skipToContent: 'Saltar al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    footerNav: 'Enlaces del pie de página',
    opensInNewTab: 'se abre en una pestaña nueva',
    appHome: 'Lista da Casa, página de inicio',
  },
  nav: {
    demo: 'Demostración',
    features: 'Funciones',
    faq: 'FAQ',
    support: 'Soporte',
    download: 'Descargar',
    home: 'Inicio',
  },
  theme: {
    label: 'Tema',
    auto: 'Automático',
    light: 'Claro',
    dark: 'Oscuro',
  },
  language: {
    label: 'Idioma',
  },
  common: {
    inEnglish: '(en inglés)',
    free: 'Gratis',
    android: 'Android 7.0 o superior',
    noSignup: 'Sin registro',
    chipsLabel: 'La app de un vistazo',
    platformNote: 'Disponible para Android.',
    appLanguages: 'La app está disponible en portugués (Brasil y Portugal), inglés y español.',
  },
  meta: {
    homeTitle: 'Lista da Casa: lista de la compra del súper para Android',
    homeDescription:
      'Crea la lista de la compra, marca lo que compraste, mira cuánto gastaste y consulta historial, gráficos y totales. Gratis y sin registro, para Android.',
    faqTitle: 'Preguntas frecuentes | Lista da Casa',
    faqDescription:
      'Respuestas sobre instalación, listas, historial, gráficos, tiendas, anuncios y privacidad de la app Lista da Casa para Android.',
    supportTitle: 'Soporte | Lista da Casa',
    supportDescription:
      '¿Necesitas ayuda con Lista da Casa? Mira qué indicar y cómo contactar con el soporte por correo.',
  },
  hero: {
    title: 'Tus compras del súper, bajo control.',
    subtitle:
      'Crea la lista, marca lo que compraste, mira cuánto gastaste y sigue el historial, los gráficos y los totales mensuales. Sin registro.',
    demoCta: 'Ver la demostración',
  },
  demo: {
    title: 'Pruébala sin instalar',
    intro: 'Crea aquí mismo una mini lista de la compra. Es una versión simplificada de la app, hecha solo para que la pruebes.',
    badge: 'Demostración · simulación en el navegador, no se guarda ni se envía nada',
    regionLabel: 'Demostración interactiva de la lista de la compra',
    noScript: 'Captura de la app. Activa JavaScript para probar la demostración.',
    summaryLabel: 'Resumen de la lista',
    totalEstimated: 'Total Estimado',
    totalSpent: 'Total Gastado',
    progressLabel: 'Progreso de la compra',
    progressText: '{checked}/{total}',
    progressValue: '{checked} de {total} artículos comprados',
    finalize: 'Finalizar Compra',
    addHeading: 'Añadir Artículo',
    suggestion: 'Sugerencia',
    suggestionPlaceholder: 'Elegir sugerencia...',
    name: 'Nombre del Artículo',
    quantity: 'Cantidad',
    price: 'Precio',
    category: 'Categoría',
    itemTotal: 'Total del artículo',
    add: 'Añadir',
    listHeading: 'Artículos',
    empty: 'La lista está vacía. Añade un artículo.',
    remove: 'Quitar {name}',
    errorRequired: 'Campo obligatorio',
    errorInvalid: 'Valor no válido',
    itemMeta: '{quantity}x • {price}',
    live: 'Total estimado {estimated}. Total gastado {spent}. {checked} de {total} artículos comprados.',
    added: 'Artículo añadido: {name}.',
    removed: 'Artículo quitado: {name}.',
    summaryHeading: 'Resumen de la compra',
    summarySpent: 'Total gastado',
    itemCount: { one: '{count} artículo', other: '{count} artículos' },
    byCategory: 'Por categoría',
    carry: 'Llevar los artículos no comprados a la próxima lista',
    newList: 'Nueva lista',
  },
  features: {
    title: 'Qué hace la app',
    intro: 'Desde el primer artículo hasta el historial de compras, todo en un solo lugar.',
    items: [
      {
        title: 'Crea la lista',
        text: 'Añade artículos en segundos: elige una sugerencia o escribe el nombre.',
        points: [
          'Sugerencias de artículos en el idioma de la app',
          'Nombre, cantidad, precio y observaciones, con el total del artículo calculado al instante',
          '20 categorías, cada una con icono y color',
        ],
      },
      {
        title: 'Marca y sigue tus compras',
        text: 'Marca cada artículo en su casilla y mira cómo crece el gasto mientras compras.',
        points: [
          'Total Estimado y Total Gastado lado a lado',
          'Barra de progreso con los artículos comprados y el total',
          'Los artículos comprados aparecen con el nombre tachado',
        ],
      },
      {
        title: 'Finaliza y consulta el historial',
        text: 'Al terminar, finaliza la lista: la compra pasa al historial, organizado por año.',
        points: [
          'Elige la fecha y la tienda de la compra (la tienda es opcional)',
          'Los artículos no comprados pueden pasar a la próxima lista',
          'Abre el detalle de cada compra y edita el nombre, la fecha y la tienda',
        ],
      },
      {
        title: 'Tiendas',
        text: 'Guarda las tiendas donde compras, con nombre y dirección.',
        points: ['La dirección es opcional', 'No se aceptan nombres repetidos', 'Elige la tienda al finalizar la compra'],
      },
      {
        title: 'Gráficos',
        text: 'Mira adónde va el dinero, mes a mes y por categoría.',
        points: ['Evolución de gastos por mes', 'Distribución por categoría, con porcentajes', 'Filtro por año'],
      },
      {
        title: 'Totales mensuales',
        text: 'Sigue cuánto gastaste en cada mes.',
        points: ['Total y número de compras por mes', 'Promedio por compra', 'Promedio mensual del año'],
      },
    ],
  },
  privacy: {
    title: 'Privacidad en resumen',
    points: [
      'Sin registro, sin cuenta y sin PIN.',
      'Tus listas, artículos, tiendas e historial se quedan en tu dispositivo y no se envían al desarrollador.',
      'La app es gratuita y muestra anuncios. En la primera apertura te pregunta si aceptas. Si rechazas, la app no inicia el servicio de anuncios. Puedes cambiar la elección en Ajustes.',
      'Android puede incluir los datos de la app en la copia de seguridad de Google, si la tienes activada.',
    ],
    fullPolicy: 'Política de privacidad completa',
  },
  gallery: {
    title: 'Galería',
    intro: 'Pantallas de la app, con datos de ejemplo.',
    regionLabel: 'Capturas de pantalla de la app',
    languageNote: 'Las capturas muestran la app en portugués de Brasil.',
    items: [
      {
        title: 'Lista de la compra',
        alt: 'Pantalla Lista de Compras de la app: tarjeta con Total Estimado y Total Gastado, barra de progreso de 3 de 8 artículos, botón Finalizar Compra y los artículos, con los comprados tachados.',
      },
      {
        title: 'Añadir artículo',
        alt: 'Pantalla Añadir Artículo de la app: campo de sugerencias, nombre del artículo, cantidad, precio, total estimado del artículo y categoría.',
      },
      {
        title: 'Categorías',
        alt: 'Lista de categorías de la app, cada una con emoji y nombre, como Frutas y Verduras, Lácteos, Carne y Pollo, Bebidas, Limpieza y Snacks.',
      },
      {
        title: 'Historial',
        alt: 'Pantalla Historial de la app: compras de 2026, cada una con tienda, fecha, número de artículos, total y el botón Ver Detalles.',
      },
      {
        title: 'Detalle de la compra',
        alt: 'Pantalla de detalle de una compra: fecha, tienda, artículos, Total Gastado y la lista de los artículos comprados.',
      },
      {
        title: 'Tiendas',
        alt: 'Pantalla Gestión de Tiendas: tres tiendas con nombre y dirección, cada una con los botones de editar y eliminar.',
      },
      {
        title: 'Gráficos',
        alt: 'Pantalla Gráficos de la app: gráfico de anillo de Distribución por Categoría con la leyenda de porcentajes y el botón Ver Totales Mensuales.',
      },
      {
        title: 'Totales mensuales',
        alt: 'Pantalla Totales Mensuales de 2026: promedio mensual del año y, para cada mes, el número de compras, el total y el promedio por compra.',
      },
    ],
  },
  video: {
    title: 'Mira la app en uso',
    description: 'Demostración en vídeo de Lista da Casa: armar la lista, marcar lo que compraste, finalizar la compra y seguir los gastos por mes y por categoría.',
    caption: 'Vídeo de 1 min 9 s. Sin narración.',
    languageNote: 'El texto en pantalla está en portugués de Brasil.',
    unsupported: 'Tu navegador no puede reproducir este vídeo.',
    transcriptTitle: 'Transcripción del vídeo',
    transcriptIntro: 'El vídeo no tiene narración. Esta es la descripción de las imágenes y del texto que aparece en pantalla.',
    onScreen: 'Texto en pantalla',
    scenes: [
      {
        title: 'Apertura',
        description: 'Fondo oscuro con una pregunta. Un valor con signos de interrogación se mezcla en pantalla y después aparece la respuesta.',
        onScreen: ['¿Cuánto gastaste en el súper este mes?', 'R$ ???,??', 'Basta de adivinar.'],
      },
      {
        title: 'Presentación',
        description: 'El icono de la app entra en pantalla con confeti en los colores de la marca.',
        onScreen: ['Lista da Casa', 'Tus compras bajo control.', 'by Leankar.dev'],
      },
      {
        title: '1 · Crea la lista',
        description: 'La persona añade un artículo: escribe el nombre, teclea el precio, elige la categoría y guarda. El artículo aparece en la lista.',
        onScreen: [
          'Crea tu lista en segundos',
          'Elige una sugerencia o escribe el artículo.',
          'Sugerencias listas',
          'Total estimado al instante',
          '20 categorías con color e icono',
        ],
      },
      {
        title: '2 · Marca lo que compraste',
        description: 'El resumen muestra el Total Estimado y el Total Gastado. Se marcan artículos y la barra de progreso avanza.',
        onScreen: ['Marca el artículo, mira el total.', 'Estimado × gastado, en tiempo real.', 'Barra de progreso de la compra'],
      },
      {
        title: '3 · Finaliza',
        description:
          'La persona finaliza la compra. El cuadro de diálogo pide la fecha y la tienda y ofrece llevar los artículos no comprados a la próxima lista. La compra pasa al historial y se abre su detalle.',
        onScreen: [
          '¿Terminaste? Queda en el historial.',
          'Elige la fecha y la tienda de la compra.',
          'Los artículos no comprados pasan a la próxima lista',
          'Detalle de cada compra',
        ],
      },
      {
        title: '4 · Entiende tus gastos',
        description: 'Gráfico de barras con los gastos por mes, gráfico de anillo por categoría y la lista de totales mensuales con los promedios.',
        onScreen: [
          '¿Adónde va tu dinero?',
          'Gastos mes a mes',
          'Por categoría',
          'Totales mensuales',
          'Promedio por compra',
          'Promedio mensual del año',
        ],
      },
      {
        title: '5 · Sin complicaciones',
        description:
          'Aparece la lista nueva con los artículos no comprados. En Ajustes se muestran el idioma y el tema, y el historial aparece en el tema oscuro.',
        onScreen: [
          'Simple y directo.',
          'Sin registro',
          'Listas sin necesitar internet',
          'Listas e historial se quedan en el dispositivo',
          'Portugués, inglés y español',
          'Tema claro y oscuro',
        ],
      },
      {
        title: 'Llamada final',
        description: 'Aparecen el icono de la app, el botón de instalación, un código QR y la dirección del sitio de Leankar.dev.',
        onScreen: ['Instala gratis en Google Play', 'Conoce más en leankar.dev', 'Apunta la cámara e instala'],
      },
    ],
  },
  about: {
    title: 'Sobre la app',
    paragraphs: [
      'Las listas de papel se pierden, el bloc de notas no se hizo para las compras y algunas apps de supermercado son pesadas o piden una cuenta. Lista da Casa nació para ser simple: abrir la app, crear la lista e ir a comprar.',
      'Las categorías son el centro de la app. Cada artículo tiene una de las 20 categorías, con icono y color, y los gráficos las usan para mostrar a dónde va tu dinero.',
      'La app está hecha con Flutter. Tus listas se guardan en una base de datos SQLite en el propio dispositivo, a la que se accede con Drift.',
    ],
    techLabel: 'Tecnologías',
  },
  requirements: {
    title: 'Requisitos y compatibilidad',
    rows: [
      { label: 'Plataforma', value: 'Android' },
      { label: 'Versión mínima', value: 'Android 7.0 o superior' },
      { label: 'Idiomas de la app', value: 'Portugués (Brasil y Portugal), inglés y español' },
      { label: 'Precio', value: 'Gratis, sin compras dentro de la app' },
      { label: 'Anuncios', value: 'Un banner y un anuncio de pantalla completa al finalizar una compra, solo si los aceptas en la primera apertura. Puedes cambiar la elección en Ajustes.' },
      { label: 'Internet', value: 'Las funciones principales no necesitan internet. Solo los anuncios y la actualización de la app usan la red.' },
      { label: 'Permisos', value: 'Internet, estado de la red e ID de publicidad. La app no pide acceso a la ubicación, la cámara, el micrófono, los contactos ni el almacenamiento.' },
    ],
  },
  faqPreview: {
    title: 'Preguntas frecuentes',
    seeAll: 'Ver todas las preguntas',
    items: [
      {
        question: '¿Necesito crear una cuenta?',
        answer: 'No. La app no tiene registro, inicio de sesión ni PIN: solo ábrela y úsala.',
      },
      {
        question: '¿La app es gratuita? ¿Tiene anuncios?',
        answer:
          'La app es gratuita y no tiene compras dentro de ella. Tiene anuncios, pero solo si los aceptas en la primera apertura. Si los rechazas, el servicio de anuncios no se inicia, y puedes cambiar la elección en Ajustes.',
      },
      {
        question: '¿Mis datos salen de mi dispositivo?',
        answer:
          'Tus listas, artículos, tiendas e historial se quedan en el dispositivo y no se envían al desarrollador. Si aceptas los anuncios, el servicio de anuncios recopila datos del dispositivo, como el ID de publicidad y la dirección IP. Android también puede incluir los datos de la app en la copia de seguridad de Google, si la tienes activada.',
      },
    ],
  },
  cta: {
    title: '¿Listo para organizar tus compras?',
    text: 'Instala Lista da Casa en tu Android y empieza hoy a crear tu lista.',
    faqLink: '¿Dudas? Mira las preguntas frecuentes.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    intro: 'Respuestas rápidas sobre Lista da Casa. Si no encuentras lo que buscas, escribe al soporte.',
    indexLabel: 'Categorías de preguntas',
    supportLink: 'Contactar con el soporte',
    categories: {
      install: 'Instalación',
      lists: 'Listas y artículos',
      history: 'Historial y gráficos',
      markets: 'Tiendas',
      settings: 'Ajustes',
      ads: 'Anuncios y privacidad',
      support: 'Soporte',
    },
    questions: {
      where: {
        question: '¿Dónde descargo la app?',
        answer: 'En Google Play: busca Lista da Casa o usa el botón de descarga de esta página. Necesitas Android 7.0 o superior.',
      },
      compat: {
        question: '¿Qué dispositivos son compatibles?',
        answer: 'Lista da Casa es una app para Android y funciona en dispositivos con Android 7.0 o superior.',
      },
      internet: {
        question: '¿La app necesita internet?',
        answer: 'Las funciones principales no necesitan internet: crear la lista, marcar artículos y ver el historial y los gráficos funcionan sin conexión, porque los datos se quedan en el dispositivo. Internet se usa para los anuncios, si los aceptas, y para actualizar la app.',
      },
      version: {
        question: '¿Cómo veo la versión instalada?',
        answer: 'En la pantalla de la lista, abre el menú lateral, toca Ajustes y busca la versión en la sección Acerca de.',
      },
      update: {
        question: '¿Cómo actualizo la app?',
        answer: 'Desde Google Play. La app también te avisa cuando hay una actualización disponible.',
      },
      multiple: {
        question: '¿Puedo tener varias listas al mismo tiempo?',
        answer: 'No. La app tiene una lista activa a la vez. Al finalizar la compra, pasa al historial y empiezas la siguiente.',
      },
      add: {
        question: '¿Cómo añado un artículo?',
        answer: 'En la pestaña Lista de Compras, toca el botón +. Elige una sugerencia o escribe el nombre, indica la cantidad y el precio, elige la categoría, escribe observaciones si quieres y toca Guardar.',
      },
      check: {
        question: '¿Cómo marco lo que compré?',
        answer: 'Toca la casilla junto al artículo. El nombre del artículo aparece tachado y su valor se suma al Total Gastado.',
      },
      totals: {
        question: '¿Qué son el Total Estimado y el Total Gastado?',
        answer: 'El Total Estimado suma todos los artículos de la lista (cantidad × precio). El Total Gastado suma solo los artículos que marcaste como comprados. La barra de progreso muestra cuántos artículos ya compraste.',
      },
      finalize: {
        question: '¿Cómo finalizo una compra?',
        answer: 'Marca los artículos comprados y toca Finalizar Compra, que aparece cuando hay al menos un artículo marcado. Elige la fecha y, si quieres, la tienda.',
      },
      pending: {
        question: '¿Qué pasa con los artículos no comprados?',
        answer: 'Al finalizar la compra, puedes llevar los artículos no comprados a la próxima lista. La opción viene marcada y solo aparece si hay artículos pendientes.',
      },
      cancel: {
        question: '¿Cómo cancelo la lista actual?',
        answer: 'En la pantalla Añadir Artículo, usa el botón Cancelar lista. La app pide confirmación y borra todos los artículos de la lista actual.',
      },
      limits: {
        question: '¿Hay un límite de tamaño?',
        answer: 'El nombre del artículo puede tener hasta 100 caracteres y la cantidad llega hasta 9999. El nombre de la tienda puede tener hasta 50 caracteres.',
      },
      previous: {
        question: '¿Dónde veo las compras anteriores?',
        answer: 'En la pestaña Historial, separadas por año. Toca una compra para ver el detalle.',
      },
      edit: {
        question: '¿Puedo editar una compra finalizada?',
        answer: 'Sí, pero solo el nombre de la lista, la fecha y la tienda. Los artículos de la compra no se pueden editar.',
      },
      delete: {
        question: '¿Puedo eliminar una compra del historial?',
        answer: 'Sí. En la pestaña Historial, usa el botón de eliminar de la compra; la app pide confirmación.',
      },
      charts: {
        question: '¿Qué gráficos muestra la app?',
        answer: 'En la pestaña Gráficos, barras con la evolución de gastos por mes y un gráfico de anillo con la distribución por categoría, con leyenda. Hay un filtro por año.',
      },
      monthly: {
        question: '¿Qué son los totales mensuales?',
        answer: 'Una lista que muestra, para cada mes, el número de compras, el total y el promedio por compra, además del promedio mensual del año. Ábrela con el botón Ver Totales Mensuales, en la pestaña Gráficos, o en Informes, en el menú lateral.',
      },
      register: {
        question: '¿Cómo añado una tienda?',
        answer: 'En la pestaña Tiendas, toca el botón + e indica el nombre (hasta 50 caracteres) y, si quieres, la dirección. También puedes añadir una tienda al finalizar la compra.',
      },
      required: {
        question: '¿La tienda es obligatoria al finalizar la compra?',
        answer: 'No. Puedes finalizar la compra sin elegir una tienda.',
      },
      duplicate: {
        question: '¿Puedo añadir dos tiendas con el mismo nombre?',
        answer: 'No. La app no acepta nombres de tienda repetidos.',
      },
      languages: {
        question: '¿En qué idiomas está la app?',
        answer: 'En portugués (Brasil y Portugal), inglés y español. La app usa el idioma del dispositivo si es uno de estos; si no, se abre en portugués de Portugal. Puedes cambiar el idioma en Ajustes.',
      },
      currency: {
        question: '¿La moneda cambia con el idioma?',
        answer: 'Sí: real (R$) en portugués de Brasil, euro (€) en portugués de Portugal y en español, y dólar (US$) en inglés.',
      },
      theme: {
        question: '¿Cómo cambio el tema?',
        answer: 'En Ajustes, elige entre claro, oscuro o el tema del sistema.',
      },
      landscape: {
        question: '¿La app gira a modo horizontal?',
        answer: 'No. La app funciona solo en vertical.',
      },
      appName: {
        question: '¿Por qué el título de la app cambia en inglés y en español?',
        answer: 'El icono y Google Play muestran siempre Lista da Casa. Dentro de la app, el título de algunas pantallas sigue el idioma, por ejemplo Home List en inglés y Lista del Hogar en español.',
      },
      ads: {
        question: '¿La app tiene anuncios?',
        answer: 'Sí, si los aceptas. La app muestra un banner y, al finalizar una compra, un anuncio de pantalla completa, como máximo una vez cada 30 minutos. La app es gratuita y no tiene compras dentro de ella.',
      },
      refuse: {
        question: '¿Puedo rechazar los anuncios?',
        answer: 'Sí. En la primera apertura la app te pregunta si aceptas. Si rechazas, el servicio de anuncios no se inicia y no se solicita ningún anuncio. Puedes cambiar la elección en Ajustes, en Anuncios y Privacidad.',
      },
      data: {
        question: '¿Mis datos salen de mi dispositivo?',
        answer: 'Tus listas, artículos, tiendas e historial se quedan en el dispositivo y no se envían al desarrollador. Si aceptas los anuncios, el servicio de anuncios recopila datos del dispositivo, como el ID de publicidad y la dirección IP, según la política de privacidad.',
      },
      backup: {
        question: '¿La copia de seguridad de Android incluye mis datos?',
        answer: 'Android puede incluir los datos de la app en la copia de seguridad de Google, si la tienes activada.',
      },
      screenshot: {
        question: '¿Por qué no puedo hacer una captura de pantalla de la app?',
        answer: 'La app bloquea las capturas y las grabaciones de pantalla.',
      },
      pin: {
        question: '¿La app tiene PIN o contraseña?',
        answer: 'No. La app no pide registro, cuenta, contraseña ni PIN.',
      },
      share: {
        question: '¿Puedo compartir, sincronizar o exportar la lista?',
        answer: 'No. La app no tiene esas funciones.',
      },
      report: {
        question: '¿Cómo informo de un problema?',
        answer: 'Escribe al soporte contando lo que pasó. La página de soporte explica cómo.',
      },
      info: {
        question: '¿Qué información debo enviar?',
        answer: 'El modelo del dispositivo, la versión de Android, la versión de la app, lo que hiciste y lo que pasó. No envíes datos personales ni listas completas.',
      },
    },
    policyLink: 'Política de privacidad completa',
    supportPage: 'Ir al soporte',
  },
  support: {
    title: 'Soporte',
    intro: '¿Necesitas ayuda con Lista da Casa? Así puedes contactarnos.',
    beforeTitle: 'Antes de escribir',
    beforeText: 'Tu duda puede estar ya respondida en las preguntas frecuentes.',
    beforeLink: 'Ver las preguntas frecuentes',
    infoTitle: 'Qué indicar',
    infoIntro: 'Cuantos más detalles, más rápido se entiende lo que pasó:',
    infoItems: [
      'El modelo del dispositivo',
      'La versión de Android (en los Ajustes del dispositivo, Información del teléfono)',
      'La versión de la app (en los Ajustes de la app, Acerca de, con el formato 0.10.2+11)',
      'Lo que hiciste y lo que pasó',
      'Si es posible, el idioma en el que está la app',
    ],
    versionTitle: 'Cómo encontrar la versión de la app',
    versionSteps: [
      'En la pantalla de la lista, abre el menú lateral.',
      'Toca Ajustes.',
      'Busca la versión en la sección Acerca de.',
    ],
    contactTitle: 'Contacto',
    contactText: 'Escribe a la dirección de abajo.',
    contactButton: 'Enviar un correo',
    subject: 'soporte',
    privacyNote: 'No envíes datos personales ni listas completas. Basta con describir el problema: tus listas se quedan en el dispositivo y no se envían al desarrollador.',
    policyText: 'Para saber cómo trata la app los datos, lee la política de privacidad.',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La dirección que abriste no existe o se ha movido.',
    home: 'Ir al inicio',
    faq: 'Ver las preguntas frecuentes',
  },
  footer: {
    privacy: 'Política de privacidad',
    sitePrivacy: 'Privacidad de este sitio',
    byDeveloper: 'by Leankar.dev',
    contact: 'Contacto',
    badgeAlt: 'Descargar en Google Play',
    trademark: 'Google Play y el logotipo de Google Play son marcas de Google LLC.',
    rights: '© 2026 Leankar.dev',
    madeWith: 'Hecho con {heart} y Flutter',
    heartLabel: 'amor',
  },
};

export default es;
