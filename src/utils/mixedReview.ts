import { grammarSections } from '../data/grammar';
import { vocabQuizQuestions } from '../data/vocabulary';
import type { GrammarQuestion, VocabQuizQuestion } from '../types';

export type MixedReviewItem =
  | {
      kind: 'grammar';
      topicId: string;
      topicLabel: string;
      question: GrammarQuestion;
    }
  | {
      kind: 'vocab';
      topicId: string;
      topicLabel: string;
      question: VocabQuizQuestion;
    };

export const MIXED_REVIEW_SECTION_ID = 0;

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function shuffleItemOptions(item: MixedReviewItem): MixedReviewItem {
  if (item.kind === 'grammar') {
    if (item.question.type === 'multiple-choice') {
      return {
        ...item,
        question: {
          ...item.question,
          options: shuffleArray(item.question.options),
        },
      };
    }
    return item;
  }

  return {
    ...item,
    question: {
      ...item.question,
      options: shuffleArray(item.question.options),
    },
  };
}

function getTopicPools(): MixedReviewItem[][] {
  const grammarPools: MixedReviewItem[][] = grammarSections
    .filter(section => section.questions.length > 0)
    .map(section =>
      section.questions.map(question => ({
        kind: 'grammar' as const,
        topicId: `grammar-${section.id}`,
        topicLabel: `Bölüm ${section.id} • ${section.title}`,
        question,
      }))
    );

  const vocabPool: MixedReviewItem[] = vocabQuizQuestions.map(question => ({
    kind: 'vocab' as const,
    topicId: 'vocab',
    topicLabel: 'Kelime Quizi (Bağlam İçi)',
    question,
  }));

  return vocabPool.length > 0 ? [...grammarPools, vocabPool] : grammarPools;
}

/**
 * Sistemde mevcut tüm konulardan (tüm gramer bölümleri + kelime quizi)
 * yeni soru üretmeden rastgele karma bir test oluşturur.
 */
export function buildMixedReviewQuestions(targetCount = 15): MixedReviewItem[] {
  const pools = getTopicPools();
  if (pools.length === 0) return [];

  const selected: MixedReviewItem[] = [];
  const leftovers: MixedReviewItem[] = [];

  if (pools.length >= targetCount) {
    // Konu sayısı hedef soru sayısından fazla/eşitse her seçilen konudan 1 soru al
    const chosenPools = shuffleArray(pools).slice(0, targetCount);
    for (const pool of chosenPools) {
      const shuffledPool = shuffleArray(pool);
      selected.push(shuffledPool[0]);
    }
  } else {
    // Önce her konudan garanti 1'er soru seç
    for (const pool of pools) {
      const shuffledPool = shuffleArray(pool);
      selected.push(shuffledPool[0]);
      leftovers.push(...shuffledPool.slice(1));
    }

    // Kalan boşluk varsa havuzdaki kullanılmamış sorulardan rastgele tamamla
    const remainingCount = targetCount - selected.length;
    if (remainingCount > 0 && leftovers.length > 0) {
      selected.push(...shuffleArray(leftovers).slice(0, remainingCount));
    }
  }

  return shuffleArray(selected).map(shuffleItemOptions);
}

export function getMixedReviewSummary() {
  const grammarTopicCount = grammarSections.filter(s => s.questions.length > 0).length;
  const grammarQuestionCount = grammarSections.reduce((sum, s) => sum + s.questions.length, 0);
  const vocabQuestionCount = vocabQuizQuestions.length;
  const totalTopics = grammarTopicCount + (vocabQuestionCount > 0 ? 1 : 0);

  return {
    grammarTopicCount,
    totalTopics,
    totalQuestions: grammarQuestionCount + vocabQuestionCount,
  };
}
