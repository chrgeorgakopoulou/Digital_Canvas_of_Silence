import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS } from './index';
import { LanguageCode } from '../../types/app';

const EXPECTED_URLS = [
  'https://better-internet-for-kids.europa.eu/en/resources-directory',
  'https://better-internet-for-kids.europa.eu/en/learning-corners/teachers-and-educators/cyberbullying',
  'https://www.coe.int/en/web/education/dce-for-educators',
  'https://www.childnet.com/resources/pshe-toolkit/crossing-the-line',
  'https://www.webwise.ie/teachers/resources/',
  'https://www.internetmatters.org/issues/cyberbullying/',
  'https://www.commonsense.org/education/digital-citizenship',
  'https://www.unicef.org/protection/keeping-children-safe-online',
  'https://www.unesco.org/en/articles/ai-competency-framework-students',
];

const EXPECTED_DISCUSSION_URLS = [
  'https://www.plough.com/articles/islands',
  'https://www.halfstudio.net/work/em-cada-rosto-igualdade',
  'https://www.galerimcrd.net/balca-arda?lightbox=dataItem-khvwu54b',
  'https://www.etsy.com/uk/listing/1095773908/banksy-kid-crying-over-social-media',
];

const LANGUAGES: LanguageCode[] = ['el', 'pt-PT', 'pl', 'tr', 'en'];

test('all five languages contain complete required learning content', () => {
  for (const lang of LANGUAGES) {
    const bundle = TRANSLATIONS[lang];
    assert.equal(bundle.code, lang);
    assert.equal(bundle.projectTitle, 'AI-motions: The Digital Canvas of Silence');
    assert.equal(bundle.netiquette.cards.length, 15, `${lang} must have 15 cards`);
    assert.equal(bundle.cyberbullying.scenarios.length, 5, `${lang} must have 5 scenarios`);
    assert.equal(bundle.aiFeelings.cards.length, 4, `${lang} must have 4 AI cards`);
    assert.equal(bundle.aiFeelings.tips.length, 5, `${lang} must have 5 AI tips`);
    assert.equal(bundle.quiz.questions.length, 16, `${lang} must have 16 progressive quiz questions`);
    assert.equal(bundle.promise.actions.length, 10, `${lang} must have 10 promise actions`);
    assert.equal(bundle.resources.items.length, 9, `${lang} must have 9 trusted resources`);
    assert.equal(bundle.discussions.items.length, 4, `${lang} must have 4 discussion starters`);

    // PDF-enriched interactive sections
    assert.ok(bundle.netiquette.footprintExplorer.heading.trim().length > 0);
    assert.equal(bundle.netiquette.footprintExplorer.items.length, 4);
    assert.equal(bundle.netiquette.footprintExplorer.pegiItems.length, 4);
    assert.deepEqual(bundle.netiquette.footprintExplorer.safeSearchTools, ['Kiddle', 'Swiggle', 'KidRex']);
    assert.equal(bundle.netiquette.footprintExplorer.quickCheckOptions.length, 3);

    assert.ok(bundle.cyberbullying.stopCloseTell.heading.trim().length > 0);
    assert.equal(bundle.cyberbullying.stopCloseTell.steps.length, 3);
    assert.equal(bundle.cyberbullying.stopCloseTell.practiceOptions.length, 3);

    assert.ok(bundle.cyberbullying.gamingAndFriends.heading.trim().length > 0);
    assert.equal(bundle.cyberbullying.gamingAndFriends.gamingRules.length, 4);
    assert.equal(bundle.cyberbullying.gamingAndFriends.friendsRules.length, 3);
    assert.equal(bundle.cyberbullying.gamingAndFriends.miniScenarios.length, 2);

    assert.ok(bundle.aiFeelings.fakeNewsCheck.heading.trim().length > 0);
    assert.equal(bundle.aiFeelings.fakeNewsCheck.clues.length, 3);
    assert.equal(bundle.aiFeelings.fakeNewsCheck.items.length, 3);

    assert.ok(bundle.footer.projectCodeLabel.trim().length > 0);
    assert.ok(bundle.footer.projectLogoAlt.trim().length > 0);
    assert.ok(bundle.footer.erasmusLogoAlt.trim().length > 0);

    const discussionUrls = bundle.discussions.items.map((item) => item.url);
    assert.deepEqual(
      discussionUrls,
      EXPECTED_DISCUSSION_URLS,
      `${lang} must match exact clean discussion starter URLs`
    );

    for (const item of bundle.discussions.items) {
      assert.ok(item.title.trim().length > 0);
      assert.ok(item.summary.trim().length > 0);
      assert.ok(item.altText.trim().length > 0);
      assert.ok(item.thinkingHint.trim().length > 0);
      assert.ok(item.questions.length >= 2, `${lang} ${item.id} must have discussion questions`);
      for (const q of item.questions) {
        assert.ok(q.trim().length > 0);
      }
    }

    const difficultyOrder = { level1: 1, level2: 2, level3: 3 };
    let prevDiff = 1;
    const coveredTopics = new Set<string>();
    const coveredDifficulties = new Set<string>();

    for (const q of bundle.quiz.questions) {
      assert.ok(q.question.trim().length > 0);
      assert.equal(q.options.length, 3);
      assert.ok(q.feedbackCorrect.trim().length > 0);
      assert.ok(q.feedbackTryAgain.trim().length > 0);
      assert.ok(q.explanation.trim().length > 0);
      assert.ok(
        difficultyOrder[q.difficulty] >= prevDiff,
        `${lang} quiz difficulty must progress monotonically at ${q.id}`
      );
      prevDiff = difficultyOrder[q.difficulty];
      coveredTopics.add(q.topic);
      coveredDifficulties.add(q.difficulty);
    }

    assert.equal(coveredDifficulties.size, 3, `${lang} quiz must span all 3 difficulty levels`);
    assert.equal(coveredTopics.size, 5, `${lang} quiz must cover all 5 topics`);

    const urls = bundle.resources.items.map((item) => item.url);
    assert.deepEqual(urls, EXPECTED_URLS, `${lang} must match exact official resource URLs`);

    for (const card of bundle.netiquette.cards) {
      assert.ok(card.title.trim().length > 0);
      assert.ok(card.rule.trim().length > 0);
      assert.ok(card.example.trim().length > 0);
      assert.ok(card.positiveAction.trim().length > 0);
      assert.ok(card.altText.trim().length > 0);
    }
  }
});
