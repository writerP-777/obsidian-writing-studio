import i18next from 'i18next';
import en from '../src/i18n/en.json';
import zh from '../src/i18n/zh.json';
import hi from '../src/i18n/hi.json';
import es from '../src/i18n/es.json';
import ar from '../src/i18n/ar.json';
import fr from '../src/i18n/fr.json';
import bn from '../src/i18n/bn.json';
import ptBR from '../src/i18n/pt-BR.json';
import ru from '../src/i18n/ru.json';
import ja from '../src/i18n/ja.json';
import de from '../src/i18n/de.json';
import ko from '../src/i18n/ko.json';

// The seven sprint messages that put a count in front of a counted word. Each
// goes through the real i18next, which picks the plural form for the language.
const KEYS = [
  'sprint.started',
  'sprint.words',
  'sprint.finishedStats',
  'sprint.startedGoal',
  'sprint.goalReached',
  'binder.strip.sprintReadyGoal',
  'binder.strip.quickStart',
];
const COUNTS = [0, 1, 2, 5, 21];
const LOCALES = ['en', 'zh', 'hi', 'es', 'ar', 'fr', 'bn', 'pt-BR', 'ru', 'ja', 'de', 'ko'];

const i18n = i18next.createInstance();

beforeAll(async () => {
  await i18n.init({
    lng: 'en',
    fallbackLng: 'en',
    resources: {
      en: { translation: en },
      zh: { translation: zh },
      hi: { translation: hi },
      es: { translation: es },
      ar: { translation: ar },
      fr: { translation: fr },
      bn: { translation: bn },
      'pt-BR': { translation: ptBR },
      ru: { translation: ru },
      ja: { translation: ja },
      de: { translation: de },
      ko: { translation: ko },
    },
    interpolation: { escapeValue: false },
  });
});

function say(lng: string, key: string, count: number): string {
  return String(i18n.t(key, { lng, count, minutes: 7 }));
}

describe('sprint count wording', () => {
  it('reads correctly in English for 0, 1, 2, 5 and 21', () => {
    const lines = (key: string) => COUNTS.map(n => say('en', key, n));
    expect(lines('sprint.started')).toEqual([
      'Sprint started: 0 minutes',
      'Sprint started: 1 minute',
      'Sprint started: 2 minutes',
      'Sprint started: 5 minutes',
      'Sprint started: 21 minutes',
    ]);
    expect(lines('sprint.words')).toEqual(['+0 words', '+1 word', '+2 words', '+5 words', '+21 words']);
    expect(lines('sprint.finishedStats')).toEqual([
      '+0 words · 7 min',
      '+1 word · 7 min',
      '+2 words · 7 min',
      '+5 words · 7 min',
      '+21 words · 7 min',
    ]);
    expect(lines('sprint.startedGoal')).toEqual([
      'Sprint started. Goal: 0 words',
      'Sprint started. Goal: 1 word',
      'Sprint started. Goal: 2 words',
      'Sprint started. Goal: 5 words',
      'Sprint started. Goal: 21 words',
    ]);
    expect(lines('sprint.goalReached')).toEqual([
      'Word goal reached: 0 words.',
      'Word goal reached: 1 word.',
      'Word goal reached: 2 words.',
      'Word goal reached: 5 words.',
      'Word goal reached: 21 words.',
    ]);
    expect(lines('binder.strip.sprintReadyGoal')).toEqual([
      'Ready · 0 words',
      'Ready · 1 word',
      'Ready · 2 words',
      'Ready · 5 words',
      'Ready · 21 words',
    ]);
    expect(lines('binder.strip.quickStart')).toEqual([
      'Quick start: 0 minutes',
      'Quick start: 1 minute',
      'Quick start: 2 minutes',
      'Quick start: 5 minutes',
      'Quick start: 21 minutes',
    ]);
  });

  it('uses all four Russian forms', () => {
    expect(COUNTS.map(n => say('ru', 'sprint.words', n)))
      .toEqual(['+0 слов', '+1 слово', '+2 слова', '+5 слов', '+21 слово']);
    expect(COUNTS.map(n => say('ru', 'sprint.started', n))).toEqual([
      'Спринт начат: 0 минут',
      'Спринт начат: 1 минута',
      'Спринт начат: 2 минуты',
      'Спринт начат: 5 минут',
      'Спринт начат: 21 минута',
    ]);
  });

  it('uses the Arabic forms for zero, one, two, few and many', () => {
    expect(COUNTS.map(n => say('ar', 'sprint.words', n)))
      .toEqual(['+0 كلمة', '+1 كلمة', '+2 كلمتان', '+5 كلمات', '+21 كلمة']);
    expect(COUNTS.map(n => say('ar', 'binder.strip.quickStart', n))).toEqual([
      'بدء سريع: 0 دقيقة',
      'بدء سريع: 1 دقيقة',
      'بدء سريع: 2 دقيقتان',
      'بدء سريع: 5 دقائق',
      'بدء سريع: 21 دقيقة',
    ]);
  });

  it('keeps one form in Chinese, Japanese and Korean', () => {
    expect(COUNTS.map(n => say('zh', 'sprint.words', n)))
      .toEqual(['+0 个字', '+1 个字', '+2 个字', '+5 个字', '+21 个字']);
    expect(COUNTS.map(n => say('ja', 'sprint.words', n)))
      .toEqual(['+0 語', '+1 語', '+2 語', '+5 語', '+21 語']);
    expect(COUNTS.map(n => say('ko', 'sprint.words', n)))
      .toEqual(['+0 단어', '+1 단어', '+2 단어', '+5 단어', '+21 단어']);
  });

  for (const lng of LOCALES) {
    it(`${lng}: every message resolves in its own language for every count`, () => {
      for (const key of KEYS) {
        for (const count of COUNTS) {
          const text = say(lng, key, count);
          expect(text).not.toBe(key);
          expect(text).not.toContain('{{');
          expect(text).toContain(String(count));
          // A missing form would fall back to English.
          if (lng !== 'en') expect(text).not.toBe(say('en', key, count));
        }
      }
    });
  }
});
