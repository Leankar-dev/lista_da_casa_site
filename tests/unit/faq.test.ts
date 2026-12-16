import { describe, expect, it } from 'vitest';
import { locales } from '@/i18n/config';
import { faqCategories, faqLinks, type FaqQuestionId } from '@/i18n/faq';
import { getDictionary } from '@/i18n/utils';
import { forbidden } from '../forbidden';

const allQuestions = faqCategories.flatMap((category) => category.questions);
const askingAboutMissingFeatures: FaqQuestionId[] = ['share', 'multiple'];

describe('estrutura do FAQ', () => {
  it('não repete perguntas entre categorias', () => {
    expect(new Set(allQuestions).size).toBe(allQuestions.length);
  });

  it('só liga perguntas que existem', () => {
    for (const id of Object.keys(faqLinks)) expect(allQuestions).toContain(id);
  });

  it('as respostas de anúncios e privacidade terminam com o link da política', () => {
    const privacy = faqCategories.find((category) => category.id === 'ads')!.questions;
    const withPolicy = privacy.filter((id) => faqLinks[id] === 'policy');
    expect(withPolicy).toEqual(['ads', 'refuse', 'data', 'backup']);
  });
});

for (const locale of locales) {
  describe(`FAQ em ${locale}`, () => {
    const t = getDictionary(locale);

    it('tem texto para toda categoria e toda pergunta', () => {
      for (const category of faqCategories) {
        expect(t.faq.categories[category.id].trim()).not.toBe('');
        for (const id of category.questions) {
          expect(t.faq.questions[id].question.trim(), id).not.toBe('');
          expect(t.faq.questions[id].answer.trim(), id).not.toBe('');
        }
      }
    });

    it('a primeira resposta cita Android 7.0', () => {
      expect(t.faq.questions.where.answer).toContain('Android 7.0');
      expect(t.faq.questions.compat.answer).toContain('Android 7.0');
    });

    it('não faz afirmações proibidas (exceto ao negar recursos que o app não tem)', () => {
      const text = allQuestions
        .filter((id) => !askingAboutMissingFeatures.includes(id))
        .map((id) => `${t.faq.questions[id].question} ${t.faq.questions[id].answer}`)
        .join('\n');
      for (const pattern of forbidden) expect(text, String(pattern)).not.toMatch(pattern);
    });

    it('as perguntas sobre recursos que o app não tem respondem "não"', () => {
      for (const id of askingAboutMissingFeatures) {
        expect(t.faq.questions[id].answer, id).toMatch(/^(Não|No)\b/);
      }
    });

    it('o suporte traz a versão no formato 0.10.2+11 e nenhum prazo de resposta', () => {
      expect(t.support.infoItems.join(' ')).toContain('0.10.2+11');
      expect(JSON.stringify(t.support)).not.toMatch(/\b\d+\s?(horas|hours|horas|ore|dias|days|giorni|días)\b|24\s?h|48\s?h/i);
    });
  });
}

describe('FAQ no italiano', () => {
  it('explica que o app não existe em italiano', () => {
    expect(getDictionary('it').faq.questions.languages.answer).toMatch(/italiano non è supportato/i);
  });
});
