export const faqCategories = [
  { id: 'install', questions: ['where', 'compat', 'internet', 'version', 'update'] },
  { id: 'lists', questions: ['multiple', 'add', 'check', 'totals', 'finalize', 'pending', 'cancel', 'limits'] },
  { id: 'history', questions: ['previous', 'edit', 'delete', 'charts', 'monthly'] },
  { id: 'markets', questions: ['register', 'required', 'duplicate'] },
  { id: 'settings', questions: ['languages', 'currency', 'theme', 'landscape', 'appName'] },
  { id: 'ads', questions: ['ads', 'refuse', 'data', 'backup', 'screenshot', 'pin', 'share'] },
  { id: 'support', questions: ['report', 'info'] },
] as const;

export type FaqCategoryId = (typeof faqCategories)[number]['id'];
export type FaqQuestionId = (typeof faqCategories)[number]['questions'][number];

export const faqLinks: Partial<Record<FaqQuestionId, 'policy' | 'support'>> = {
  ads: 'policy',
  refuse: 'policy',
  data: 'policy',
  backup: 'policy',
  report: 'support',
  info: 'support',
};
