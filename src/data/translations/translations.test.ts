import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS } from './index';
import { AI_ETHICS_LAB } from '../aiEthics';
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

const EXPECTED_EU_LAB_URLS = [
  'https://education.ec.europa.eu/',
  'https://better-internet-for-kids.europa.eu/',
  'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
  'https://school-education.ec.europa.eu/',
];

const EXPECTED_GLOBAL_LAB_URLS = [
  'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics',
  'https://www.coe.int/en/web/artificial-intelligence',
];

const EXPECTED_BACKGROUND_URLS = [
  'https://learning-corner.learning.europa.eu/learning-materials/what-artificial-intelligence_el',
  'https://www.aiedu.org/ai-in-five',
  'https://www.youtube.com/watch?v=oJC8VIDSx_Q&ab_channel=Google',
  'https://view.genially.com/',
  'https://www.youtube.com/watch?v=yjI6cMr1Pds&t=34s',
  'https://www.youtube.com/watch?v=ZdaVXyan8GM&t=8s',
  'https://www.youtube.com/watch?v=FU15Eul9KJw',
  'https://www.youtube.com/watch?v=rwF-X5STYks',
  'https://www.youtube.com/watch?v=HzYG56HLxbI',
];

const LANGUAGES: LanguageCode[] = ['el', 'pt-PT', 'pl', 'tr', 'en'];

test('all five languages contain complete required learning content', () => {
  for (const lang of LANGUAGES) {
    const bundle = TRANSLATIONS[lang];
    assert.equal(bundle.code, lang);
    assert.equal(bundle.projectTitle, 'Digital with Respect');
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

    assert.ok(bundle.home.schoolCredit.trim().length > 0);
    assert.ok(bundle.home.resetStudentButton.trim().length > 0);
    assert.ok(bundle.home.resetStudentDone.trim().length > 0);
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

test('AI Ethics Lab contains complete 9-module multilingual content across all 5 languages', () => {
  for (const lang of LANGUAGES) {
    const lab = AI_ETHICS_LAB[lang];
    assert.ok(lab.intro.fullTitle.trim().length > 0, `${lang} lab must have fullTitle`);
    assert.ok(lab.intro.introText.trim().length > 0, `${lang} lab must have introText`);
    assert.ok(lab.intro.backgroundSectionTitle.trim().length > 0, `${lang} lab must have backgroundSectionTitle`);
    assert.ok(lab.intro.backgroundSectionIntro.trim().length > 0, `${lang} lab must have backgroundSectionIntro`);
    assert.ok(lab.intro.backgroundOpenLinkLabel.trim().length > 0, `${lang} lab must have backgroundOpenLinkLabel`);
    assert.ok(lab.intro.backgroundGlossaryHeading.trim().length > 0, `${lang} lab must have backgroundGlossaryHeading`);
    assert.equal(lab.intro.backgroundGlossaryTerms.length, 8, `${lang} lab must have 8 glossary terms`);
    assert.deepEqual(
      lab.intro.backgroundResources.map((r) => r.url),
      EXPECTED_BACKGROUND_URLS,
      `${lang} lab must match exact 9 theoretical background URLs`
    );
    assert.equal(lab.intro.modulesMeta.length, 9, `${lang} lab must have 9 modulesMeta entries`);
    assert.deepEqual(
      lab.intro.modulesMeta.map((m) => m.number),
      [1, 2, 3, 4, 5, 6, 7, 8, 9],
      `${lang} lab modulesMeta must be numbered sequentially 1..9`
    );
    assert.equal(lab.module1.items.length, 6, `${lang} module 1 must have 6 discovery items`);
    assert.equal(lab.module2.dilemmas.length, 10, `${lang} module 2 must have 10 dilemmas`);
    assert.equal(lab.module3.missions.length, 8, `${lang} module 3 must have 8 detective missions`);
    assert.equal(lab.module3.tools.length, 6, `${lang} module 3 must have 6 verification tools`);
    assert.equal(lab.module5.items.length, 10, `${lang} module 5 must have 10 privacy cards`);
    assert.ok(lab.module5.feedbackCorrectLabel.trim().length > 0, `${lang} module 5 must have feedbackCorrectLabel`);
    assert.ok(lab.module5.feedbackTryAgainLabel.trim().length > 0, `${lang} module 5 must have feedbackTryAgainLabel`);
    assert.ok(lab.module5.moveToOtherLabel.trim().length > 0, `${lang} module 5 must have moveToOtherLabel`);
    assert.ok(lab.module5.returnToQueueLabel.trim().length > 0, `${lang} module 5 must have returnToQueueLabel`);
    assert.equal(lab.module6.scenarios.length, 2, `${lang} module 6 must have 2 wellbeing scenarios`);
    assert.equal(lab.module6.empathyScenarios.length, 3, `${lang} module 6 must have 3 empathy feeling cases`);
    assert.equal(lab.module7.cases.length, 3, `${lang} module 7 must have 3 who-did-work evaluations`);
    assert.equal(lab.module7.transparencyChecks.length, 3, `${lang} module 7 must have 3 transparency checks`);
    assert.equal(lab.module8.rules.length, 13, `${lang} module 8 must have 13 Golden Rules`);
    assert.equal(lab.module9.challenges.length, 13, `${lang} module 9 must have 13 ambassador challenges`);

    const combinedChallenge = lab.module9.challenges.find((c) => c.type === 'combined-presentation');
    assert.ok(combinedChallenge, `${lang} module 9 must include combined-presentation challenge`);
    if (combinedChallenge && combinedChallenge.issueTags) {
      assert.equal(combinedChallenge.issueTags.length, 6, `${lang} combined challenge must have 6 issues`);
    }

    assert.equal(lab.module10.videoUrl, 'https://www.youtube.com/watch?v=HzYG56HLxbI');
    assert.equal(lab.module10.videoEmbedUrl, 'https://www.youtube-nocookie.com/embed/HzYG56HLxbI?rel=0');
    assert.deepEqual(
      lab.module10.euResources.map((r) => r.url),
      EXPECTED_EU_LAB_URLS,
      `${lang} module 10 must have exact 4 EU links`
    );
    assert.deepEqual(
      lab.module10.unescoCoeResources.map((r) => r.url),
      EXPECTED_GLOBAL_LAB_URLS,
      `${lang} module 10 must have exact 2 UNESCO/CoE links`
    );
  }
});
