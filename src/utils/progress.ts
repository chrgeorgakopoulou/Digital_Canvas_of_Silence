import {
  LanguageCode,
  ResourceAudience,
  ResourceTopic,
  TrustedResourceItem,
} from '../types/app';

export const SUPPORTED_LANGUAGES: readonly LanguageCode[] = [
  'el',
  'pt-PT',
  'pl',
  'tr',
  'en',
] as const;

export const LANGUAGE_STORAGE_KEY = 'silent_aimotions_lang';

export function isSupportedLanguage(value: string | null | undefined): value is LanguageCode {
  if (!value) return false;
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

export function resolveInitialLanguage(
  queryLang: string | null,
  storedLang: string | null
): LanguageCode | null {
  if (isSupportedLanguage(queryLang)) return queryLang;
  if (isSupportedLanguage(storedLang)) return storedLang;
  return null;
}

export function shouldAutoStart(searchString: string): boolean {
  const params = new URLSearchParams(searchString);
  return params.get('autostart') === '1';
}

export function togglePromiseSelection(
  current: string[],
  actionId: string,
  maxCount = 3
): string[] {
  if (current.includes(actionId)) {
    return current.filter((id) => id !== actionId);
  }
  if (current.length >= maxCount) {
    return current;
  }
  return [...current, actionId];
}

export function filterTrustedResources(
  items: TrustedResourceItem[],
  topic: ResourceTopic | 'all',
  audience: ResourceAudience | 'all'
): TrustedResourceItem[] {
  return items.filter((item) => {
    const matchesTopic = topic === 'all' || item.topics.includes(topic);
    const matchesAudience = audience === 'all' || item.audience.includes(audience);
    return matchesTopic && matchesAudience;
  });
}

export interface ProgressSnapshot {
  flippedCardCount: number;
  totalCardCount: number;
  completedScenarioCount: number;
  totalScenarioCount: number;
  quizAnsweredCount: number;
  totalQuizCount: number;
  promiseReady: boolean;
  overallPercent: number;
}

export function calculateLearningProgress(params: {
  flippedCards: Set<string>;
  totalCards: number;
  completedScenarios: Set<string>;
  totalScenarios: number;
  quizAnswers: Record<string, number>;
  totalQuiz: number;
  selectedPromises: string[];
}): ProgressSnapshot {
  const flippedCardCount = Math.min(params.flippedCards.size, params.totalCards);
  const completedScenarioCount = Math.min(
    params.completedScenarios.size,
    params.totalScenarios
  );
  const quizAnsweredCount = Math.min(
    Object.keys(params.quizAnswers).length,
    params.totalQuiz
  );
  const promiseReady = params.selectedPromises.length === 3;

  const totalUnits = params.totalCards + params.totalScenarios + params.totalQuiz + 1;
  const completedUnits =
    flippedCardCount + completedScenarioCount + quizAnsweredCount + (promiseReady ? 1 : 0);

  const overallPercent =
    totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0;

  return {
    flippedCardCount,
    totalCardCount: params.totalCards,
    completedScenarioCount,
    totalScenarioCount: params.totalScenarios,
    quizAnsweredCount,
    totalQuizCount: params.totalQuiz,
    promiseReady,
    overallPercent,
  };
}
