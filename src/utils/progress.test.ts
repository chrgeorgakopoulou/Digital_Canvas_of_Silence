import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLearningProgress,
  filterTrustedResources,
  isSupportedLanguage,
  resolveInitialLanguage,
  shouldAutoStart,
  togglePromiseSelection,
} from './progress';
import { TrustedResourceItem } from '../types/app';

test('language validation accepts el, pt-PT, pl, tr, and en', () => {
  assert.equal(isSupportedLanguage('el'), true);
  assert.equal(isSupportedLanguage('pt-PT'), true);
  assert.equal(isSupportedLanguage('pl'), true);
  assert.equal(isSupportedLanguage('tr'), true);
  assert.equal(isSupportedLanguage('en'), true);
  assert.equal(isSupportedLanguage('fr'), false);
  assert.equal(isSupportedLanguage(null), false);
});

test('resolveInitialLanguage prioritizes query param over stored language', () => {
  assert.equal(resolveInitialLanguage('pl', 'el'), 'pl');
  assert.equal(resolveInitialLanguage('invalid', 'tr'), 'tr');
  assert.equal(resolveInitialLanguage(null, null), null);
});

test('shouldAutoStart detects autostart=1 query param', () => {
  assert.equal(shouldAutoStart('?autostart=1'), true);
  assert.equal(shouldAutoStart('?lang=el&autostart=1'), true);
  assert.equal(shouldAutoStart('?autostart=0'), false);
  assert.equal(shouldAutoStart(''), false);
});

test('togglePromiseSelection limits selection to 3 items and allows toggling off', () => {
  let picked: string[] = [];
  picked = togglePromiseSelection(picked, 'a');
  picked = togglePromiseSelection(picked, 'b');
  picked = togglePromiseSelection(picked, 'c');
  assert.deepEqual(picked, ['a', 'b', 'c']);

  // Cannot add a 4th item when already at 3
  picked = togglePromiseSelection(picked, 'd');
  assert.deepEqual(picked, ['a', 'b', 'c']);

  // Can remove an existing item and pick another
  picked = togglePromiseSelection(picked, 'b');
  assert.deepEqual(picked, ['a', 'c']);
  picked = togglePromiseSelection(picked, 'd');
  assert.deepEqual(picked, ['a', 'c', 'd']);
});

test('filterTrustedResources filters accurately by topic and audience', () => {
  const sample: TrustedResourceItem[] = [
    {
      id: '1',
      organization: 'Org A',
      title: 'Safety Guide',
      url: 'https://example.org/1',
      description: 'Desc',
      topics: ['online-safety', 'cyberbullying'],
      audience: ['students'],
      audienceLabel: 'Students',
      resourceLanguageNote: 'English',
    },
    {
      id: '2',
      organization: 'Org B',
      title: 'AI Framework',
      url: 'https://example.org/2',
      description: 'Desc',
      topics: ['ai-ethics'],
      audience: ['educators-families'],
      audienceLabel: 'Educators',
      resourceLanguageNote: 'English',
    },
  ];

  assert.equal(filterTrustedResources(sample, 'all', 'all').length, 2);
  assert.equal(filterTrustedResources(sample, 'ai-ethics', 'all').length, 1);
  assert.equal(filterTrustedResources(sample, 'cyberbullying', 'students').length, 1);
  assert.equal(filterTrustedResources(sample, 'ai-ethics', 'students').length, 0);
});

test('calculateLearningProgress aggregates counts and percentage cleanly', () => {
  const result = calculateLearningProgress({
    flippedCards: new Set(['c1', 'c2', 'c3']),
    totalCards: 12,
    completedScenarios: new Set(['s1', 's2']),
    totalScenarios: 5,
    quizAnswers: { q1: 0, q2: 1 },
    totalQuiz: 6,
    selectedPromises: ['p1', 'p2', 'p3'],
  });

  // 3 + 2 + 2 + 1 = 8 out of 12 + 5 + 6 + 1 = 24 -> 33%
  assert.equal(result.flippedCardCount, 3);
  assert.equal(result.completedScenarioCount, 2);
  assert.equal(result.quizAnsweredCount, 2);
  assert.equal(result.promiseReady, true);
  assert.equal(result.overallPercent, 33);
});
