import type { Dictionary } from './pt-br';

const en: Dictionary = {
  a11y: {
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    footerNav: 'Footer links',
    opensInNewTab: 'opens in a new tab',
    appHome: 'Lista da Casa, home page',
  },
  nav: {
    demo: 'Demo',
    features: 'Features',
    faq: 'FAQ',
    support: 'Support',
    download: 'Download',
    home: 'Home',
  },
  theme: {
    label: 'Theme',
    auto: 'Automatic',
    light: 'Light',
    dark: 'Dark',
  },
  language: {
    label: 'Language',
  },
  common: {
    inEnglish: '(in English)',
    free: 'Free',
    android: 'Android 7.0 or later',
    noSignup: 'No sign-up',
    chipsLabel: 'App at a glance',
    platformNote: 'Available for Android.',
    appLanguages: 'The app is available in Portuguese (Brazil and Portugal), English and Spanish.',
  },
  meta: {
    homeTitle: 'Lista da Casa: grocery shopping list app for Android',
    homeDescription:
      'Build your shopping list, check off what you bought, see what you spent, and follow history, charts and monthly totals. Free, no sign-up, for Android.',
    faqTitle: 'Frequently asked questions | Lista da Casa',
    faqDescription:
      'Answers about installation, lists, history, charts, stores, ads and privacy in the Lista da Casa app for Android.',
    supportTitle: 'Support | Lista da Casa',
    supportDescription:
      'Need help with Lista da Casa? See what to include and how to contact support by email.',
  },
  hero: {
    title: 'Your grocery shopping, under control.',
    subtitle:
      'Build your list, check off what you bought, see how much you spent, and follow your history, charts and monthly totals. No sign-up.',
    demoCta: 'See the demo',
  },
  demo: {
    title: 'Try it without installing',
    intro: 'Build a mini shopping list right here. It is a simplified version of the app, made just for you to try.',
    badge: 'Demo · simulation in your browser, nothing is saved or sent',
    regionLabel: 'Interactive shopping list demo',
    noScript: 'Screenshot of the app. Turn on JavaScript to try the demo.',
    summaryLabel: 'List summary',
    totalEstimated: 'Estimated Total',
    totalSpent: 'Total Spent',
    progressLabel: 'Shopping progress',
    progressText: '{checked}/{total}',
    progressValue: '{checked} of {total} items bought',
    finalize: 'Finalize Purchase',
    addHeading: 'Add Item',
    suggestion: 'Suggestion',
    suggestionPlaceholder: 'Choose a suggestion...',
    name: 'Item Name',
    quantity: 'Quantity',
    price: 'Price',
    category: 'Category',
    itemTotal: 'Item total',
    add: 'Add',
    listHeading: 'Items',
    empty: 'The list is empty. Add an item.',
    remove: 'Remove {name}',
    errorRequired: 'Required field',
    errorInvalid: 'Invalid value',
    itemMeta: '{quantity}x • {price}',
    live: 'Estimated total {estimated}. Total spent {spent}. {checked} of {total} items bought.',
    added: 'Item added: {name}.',
    removed: 'Item removed: {name}.',
    summaryHeading: 'Purchase summary',
    summarySpent: 'Total spent',
    itemCount: { one: '{count} item', other: '{count} items' },
    byCategory: 'By category',
    carry: 'Carry unbought items over to the next list',
    newList: 'New list',
  },
  features: {
    title: 'What the app does',
    intro: 'From the first item to your purchase history, all in one place.',
    items: [
      {
        title: 'Build your list',
        text: 'Add items in seconds: pick a suggestion or type the name.',
        points: [
          'Item suggestions in the language of the app',
          'Name, quantity, price and notes, with the item total calculated instantly',
          '20 categories, each with an icon and a color',
        ],
      },
      {
        title: 'Check off and keep track',
        text: 'Check each item with its checkbox and watch your spending grow as you shop.',
        points: [
          'Estimated Total and Total Spent side by side',
          'Progress bar with the items bought and the total',
          'Bought items get a strikethrough name',
        ],
      },
      {
        title: 'Finalize and review your history',
        text: 'When you are done, finalize the list: the purchase goes to your history, organized by year.',
        points: [
          'Choose the purchase date and the store (the store is optional)',
          'Unbought items can move to the next list',
          'Open the details of each purchase and edit its name, date and store',
        ],
      },
      {
        title: 'Stores',
        text: 'Save the stores where you shop, with a name and an address.',
        points: ['The address is optional', 'Duplicate names are not accepted', 'Pick the store when you finalize a purchase'],
      },
      {
        title: 'Charts',
        text: 'See where your money goes, month by month and by category.',
        points: ['Spending evolution by month', 'Category distribution, with percentages', 'Filter by year'],
      },
      {
        title: 'Monthly totals',
        text: 'Keep track of how much you spent in each month.',
        points: ['Total and number of purchases per month', 'Average per purchase', 'Annual monthly average'],
      },
    ],
  },
  privacy: {
    title: 'Privacy at a glance',
    points: [
      'No sign-up, no account and no PIN.',
      'Your lists, items, stores and history stay on your device and are not sent to the developer.',
      'The app is free and shows ads. The first time you open it, it asks whether you accept. If you decline, the app does not start the ad service. You can change your choice in Settings.',
      'Android may include the app data in your Google backup, if you have it turned on.',
    ],
    fullPolicy: 'Full privacy policy',
  },
  gallery: {
    title: 'Gallery',
    intro: 'Screens from the app, with sample data.',
    regionLabel: 'App screenshots',
    languageNote: 'Screenshots show the app in Brazilian Portuguese.',
    items: [
      {
        title: 'Shopping list',
        alt: 'The Shopping List screen of the app: a card with Estimated Total and Total Spent, a progress bar of 3 of 8 items, the Finalize Purchase button and the items, with bought ones struck through.',
      },
      {
        title: 'Add item',
        alt: 'The Add Item screen of the app: suggestions field, item name, quantity, price, estimated item total and category.',
      },
      {
        title: 'Categories',
        alt: 'The app category list, each with an emoji and a name, such as Fruits & Vegetables, Dairy, Meat and Chicken, Beverages, Cleaning and Snacks.',
      },
      {
        title: 'History',
        alt: 'The History screen of the app: 2026 purchases, each with store, date, number of items, total and a View Details button.',
      },
      {
        title: 'Purchase detail',
        alt: 'The detail screen of a purchase: date, store, items, Total Spent and the list of bought items.',
      },
      {
        title: 'Stores',
        alt: 'The Store Management screen: three stores with a name and an address, each with edit and delete buttons.',
      },
      {
        title: 'Charts',
        alt: 'The Charts screen of the app: a doughnut chart of Category Distribution with a percentage legend and the View Monthly Totals button.',
      },
      {
        title: 'Monthly totals',
        alt: 'The Monthly Totals screen for 2026: the annual monthly average and, for each month, the number of purchases, the total and the average per purchase.',
      },
    ],
  },
  video: {
    title: 'See the app in action',
    description: 'Video demo of Lista da Casa: build the list, check off what you bought, finish the purchase and follow your spending by month and by category.',
    caption: '1 min 9 s video. No narration.',
    languageNote: 'On-screen text is in Brazilian Portuguese.',
    unsupported: 'Your browser cannot play this video.',
    transcriptTitle: 'Video transcript',
    transcriptIntro: 'The video has no narration. This describes the images and the text that appears on screen.',
    onScreen: 'On-screen text',
    scenes: [
      {
        title: 'Opening',
        description: 'A dark background with a question. A value with question marks shuffles on screen and the answer follows.',
        onScreen: ['How much did you spend on groceries this month?', 'R$ ???,??', 'Stop guessing.'],
      },
      {
        title: 'Introduction',
        description: 'The app icon enters the screen with confetti in the brand colors.',
        onScreen: ['Lista da Casa', 'Your shopping under control.', 'by Leankar.dev'],
      },
      {
        title: '1 · Build your list',
        description: 'A person adds an item: enters the name, types the price, picks the category and saves. The item appears in the list.',
        onScreen: [
          'Build your list in seconds',
          'Pick a suggestion or type the item.',
          'Ready-made suggestions',
          'Estimated total instantly',
          '20 categories with color and icon',
        ],
      },
      {
        title: '2 · Check off what you bought',
        description: 'The summary shows the Estimated Total and the Total Spent. Items are checked and the progress bar moves forward.',
        onScreen: ['Check the item, see the total.', 'Estimated × spent, in real time.', 'Shopping progress bar'],
      },
      {
        title: '3 · Finalize',
        description:
          'The person finalizes the purchase. The dialog asks for the date and the store and offers to carry unbought items over to the next list. The purchase goes to the history and its detail opens.',
        onScreen: [
          'Done? It stays in your history.',
          'Choose the date and the store of the purchase.',
          'Unbought items move to the next list',
          'Details of every purchase',
        ],
      },
      {
        title: '4 · Understand your spending',
        description: 'A bar chart of spending by month, a doughnut chart by category and the list of monthly totals with the averages.',
        onScreen: [
          'Where does your money go?',
          'Spending month by month',
          'By category',
          'Monthly totals',
          'Average per purchase',
          'Annual monthly average',
        ],
      },
      {
        title: '5 · No hassle',
        description:
          'The new list appears with the unbought items. In Settings, the language and the theme are shown, and the history appears in the dark theme.',
        onScreen: [
          'Simple and straightforward.',
          'No sign-up',
          'Lists without needing the internet',
          'Lists and history stay on the device',
          'Portuguese, English and Spanish',
          'Light and dark theme',
        ],
      },
      {
        title: 'Final call to action',
        description: 'The app icon, the install button, a QR code and the Leankar.dev website address appear.',
        onScreen: ['Install free on Google Play', 'Learn more at leankar.dev', 'Point your camera and install'],
      },
    ],
  },
  about: {
    title: 'About the app',
    paragraphs: [
      'Paper lists get lost, a notes app was not made for shopping, and some grocery apps are heavy or ask you to create an account. Lista da Casa was made to be simple: open the app, build your list and go shopping.',
      'Categories are at the heart of the app. Every item has one of 20 categories, each with an icon and a color, and the charts use them to show where your money goes.',
      'The app is built with Flutter. Your lists are stored in a SQLite database on the device itself, accessed with Drift.',
    ],
    techLabel: 'Technologies',
  },
  requirements: {
    title: 'Requirements and compatibility',
    rows: [
      { label: 'Platform', value: 'Android' },
      { label: 'Minimum version', value: 'Android 7.0 or later' },
      { label: 'App languages', value: 'Portuguese (Brazil and Portugal), English and Spanish' },
      { label: 'Price', value: 'Free, with no in-app purchases' },
      { label: 'Ads', value: 'A banner and a full-screen ad when you finalize a purchase, only if you accept them the first time you open the app. You can change your choice in Settings.' },
      { label: 'Internet', value: 'The main features do not need internet. Only the ads and the app update use the network.' },
      { label: 'Permissions', value: 'Internet, network state and advertising ID. The app does not ask for access to location, camera, microphone, contacts or storage.' },
    ],
  },
  faqPreview: {
    title: 'Frequently asked questions',
    seeAll: 'See all questions',
    items: [
      {
        question: 'Do I need to create an account?',
        answer: 'No. The app has no sign-up, login or PIN: just open it and use it.',
      },
      {
        question: 'Is the app free? Does it have ads?',
        answer:
          'The app is free and has no in-app purchases. It has ads, but only if you accept them the first time you open it. If you decline, the ad service is not started, and you can change your choice in Settings.',
      },
      {
        question: 'Does my data leave my device?',
        answer:
          'Your lists, items, stores and history stay on the device and are not sent to the developer. If you accept ads, the ad service collects device data, such as the advertising ID and the IP address. Android may also include the app data in your Google backup, if you have it turned on.',
      },
    ],
  },
  cta: {
    title: 'Ready to organize your shopping?',
    text: 'Install Lista da Casa on your Android and start building your list today.',
    faqLink: 'Questions? See the frequently asked questions.',
  },
  faq: {
    title: 'Frequently asked questions',
    intro: 'Quick answers about Lista da Casa. If you do not find what you need, contact support.',
    indexLabel: 'Question categories',
    supportLink: 'Contact support',
    categories: {
      install: 'Installation',
      lists: 'Lists and items',
      history: 'History and charts',
      markets: 'Stores',
      settings: 'Settings',
      ads: 'Ads and privacy',
      support: 'Support',
    },
    questions: {
      where: {
        question: 'Where do I download the app?',
        answer: 'On Google Play: search for Lista da Casa or use the download button on this page. You need Android 7.0 or later.',
      },
      compat: {
        question: 'Which devices are supported?',
        answer: 'Lista da Casa is an Android app and works on devices running Android 7.0 or later.',
      },
      internet: {
        question: 'Does the app need internet?',
        answer: 'The main features do not need internet: building the list, checking items and viewing history and charts all work without a connection, because your data stays on the device. Internet is used by the ads, if you accept them, and by app updates.',
      },
      version: {
        question: 'How do I see the installed version?',
        answer: 'On the list screen, open the side menu, tap Settings and look for the version in the About section.',
      },
      update: {
        question: 'How do I update the app?',
        answer: 'Through Google Play. The app also tells you when an update is available.',
      },
      multiple: {
        question: 'Can I have several lists at the same time?',
        answer: 'No. The app has one active list at a time. When you finalize the purchase, it goes to the history and you start the next one.',
      },
      add: {
        question: 'How do I add an item?',
        answer: 'On the Shopping List tab, tap the + button. Pick a suggestion or type the name, enter the quantity and the price, choose the category, add notes if you like and tap Save.',
      },
      check: {
        question: 'How do I check off what I bought?',
        answer: 'Tap the checkbox next to the item. The item name is struck through and its value is added to Total Spent.',
      },
      totals: {
        question: 'What are Estimated Total and Total Spent?',
        answer: 'Estimated Total adds up every item on the list (quantity × price). Total Spent adds up only the items you checked as bought. The progress bar shows how many items you have already bought.',
      },
      finalize: {
        question: 'How do I finalize a purchase?',
        answer: 'Check the items you bought and tap Finalize Purchase, which appears when at least one item is checked. Choose the date and, if you like, the store.',
      },
      pending: {
        question: 'What happens to the items I did not buy?',
        answer: 'When you finalize the purchase, you can carry the unbought items over to the next list. The option is already checked and only appears if there are pending items.',
      },
      cancel: {
        question: 'How do I cancel the current list?',
        answer: 'On the Add Item screen, use the Cancel list button. The app asks for confirmation and deletes all items on the current list.',
      },
      limits: {
        question: 'Is there a size limit?',
        answer: 'An item name can have up to 100 characters and the quantity goes up to 9999. A store name can have up to 50 characters.',
      },
      previous: {
        question: 'Where do I see my previous purchases?',
        answer: 'On the History tab, grouped by year. Tap a purchase to see its details.',
      },
      edit: {
        question: 'Can I edit a finalized purchase?',
        answer: 'Yes, but only the list name, the date and the store. The items of the purchase cannot be edited.',
      },
      delete: {
        question: 'Can I delete a purchase from the history?',
        answer: 'Yes. On the History tab, use the purchase delete button; the app asks for confirmation.',
      },
      charts: {
        question: 'Which charts does the app show?',
        answer: 'On the Charts tab, bars with the spending evolution by month and a doughnut chart with the distribution by category, with a legend. There is a filter by year.',
      },
      monthly: {
        question: 'What are the monthly totals?',
        answer: 'A list that shows, for each month, the number of purchases, the total and the average per purchase, plus the annual monthly average. Open it with the View Monthly Totals button on the Charts tab, or in Reports in the side menu.',
      },
      register: {
        question: 'How do I add a store?',
        answer: 'On the Stores tab, tap the + button and enter the name (up to 50 characters) and, if you like, the address. You can also add a store when you finalize a purchase.',
      },
      required: {
        question: 'Is the store required when I finalize a purchase?',
        answer: 'No. You can finalize a purchase without choosing a store.',
      },
      duplicate: {
        question: 'Can I add two stores with the same name?',
        answer: 'No. The app does not accept duplicate store names.',
      },
      languages: {
        question: 'Which languages does the app support?',
        answer: 'Portuguese (Brazil and Portugal), English and Spanish. The app uses your device language if it is one of these; otherwise it opens in Portuguese from Portugal. You can change the language in Settings.',
      },
      currency: {
        question: 'Does the currency change with the language?',
        answer: 'Yes: real (R$) in Brazilian Portuguese, euro (€) in Portuguese from Portugal and in Spanish, and dollar (US$) in English.',
      },
      theme: {
        question: 'How do I change the theme?',
        answer: 'In Settings, choose between light, dark or the system theme.',
      },
      landscape: {
        question: 'Does the app rotate to landscape?',
        answer: 'No. The app works in portrait only.',
      },
      appName: {
        question: 'Why does the app title change in English and Spanish?',
        answer: 'The icon and Google Play always show Lista da Casa. Inside the app, the title of some screens follows the language, for example Home List in English and Lista del Hogar in Spanish.',
      },
      ads: {
        question: 'Does the app have ads?',
        answer: 'Yes, if you accept them. The app shows a banner and, when you finalize a purchase, a full-screen ad at most once every 30 minutes. The app is free and has no in-app purchases.',
      },
      refuse: {
        question: 'Can I decline the ads?',
        answer: 'Yes. The first time you open the app, it asks whether you accept. If you decline, the ad service is not started and no ad is requested. You can change your choice in Settings, under Ads & Privacy.',
      },
      data: {
        question: 'Does my data leave my device?',
        answer: 'Your lists, items, stores and history stay on the device and are not sent to the developer. If you accept ads, the ad service collects device data, such as the advertising ID and the IP address, as described in the privacy policy.',
      },
      backup: {
        question: 'Does the Android backup include my data?',
        answer: 'Android may include the app data in your Google backup, if you have it turned on.',
      },
      screenshot: {
        question: 'Why can I not take a screenshot of the app?',
        answer: 'The app blocks screenshots and screen recording.',
      },
      pin: {
        question: 'Does the app have a PIN or password?',
        answer: 'No. The app does not ask for a sign-up, an account, a password or a PIN.',
      },
      share: {
        question: 'Can I share, sync or export the list?',
        answer: 'No. The app does not have those features.',
      },
      report: {
        question: 'How do I report a problem?',
        answer: 'Write to support telling us what happened. The support page explains how.',
      },
      info: {
        question: 'What information should I send?',
        answer: 'The device model, the Android version, the app version, what you did and what happened. Do not send personal data or complete lists.',
      },
    },
    policyLink: 'Full privacy policy',
    supportPage: 'Go to support',
  },
  support: {
    title: 'Support',
    intro: 'Need help with Lista da Casa? Here is how to reach us.',
    beforeTitle: 'Before you write',
    beforeText: 'Your question may already be answered in the frequently asked questions.',
    beforeLink: 'See the frequently asked questions',
    infoTitle: 'What to include',
    infoIntro: 'The more details, the faster it is to understand what happened:',
    infoItems: [
      'The device model',
      'The Android version (in the device Settings, About phone)',
      'The app version (in the app Settings, About, in the format 0.10.2+11)',
      'What you did and what happened',
      'If possible, the language the app is in',
    ],
    versionTitle: 'How to find the app version',
    versionSteps: [
      'On the list screen, open the side menu.',
      'Tap Settings.',
      'Look for the version in the About section.',
    ],
    contactTitle: 'Contact',
    contactText: 'Write to the address below.',
    contactButton: 'Send an email',
    subject: 'support',
    privacyNote: 'Do not send personal data or complete lists. Just describe the problem: your lists stay on the device and are not sent to the developer.',
    policyText: 'To learn how the app handles data, read the privacy policy.',
  },
  notFound: {
    title: 'Page not found',
    text: 'The address you opened does not exist or has been moved.',
    home: 'Go to the home page',
    faq: 'See the frequently asked questions',
  },
  footer: {
    privacy: 'Privacy Policy',
    sitePrivacy: 'Website privacy',
    byDeveloper: 'by Leankar.dev',
    contact: 'Contact',
    badgeAlt: 'Get it on Google Play',
    trademark: 'Google Play and the Google Play logo are trademarks of Google LLC.',
    rights: '© 2026 Leankar.dev',
    madeWith: 'Made with {heart} and Flutter',
    heartLabel: 'love',
  },
};

export default en;
