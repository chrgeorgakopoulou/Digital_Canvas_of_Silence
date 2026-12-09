export type LanguageCode = 'el' | 'pt-PT' | 'pl' | 'tr' | 'en';

export type SectionId =
  | 'home'
  | 'netiquette'
  | 'cyberbullying'
  | 'ai-ethics'
  | 'quiz'
  | 'promise'
  | 'discussions'
  | 'resources';

export type IllustrationKey =
  | 'hero-canvas'
  | 'topic-kindness'
  | 'topic-safety'
  | 'topic-ai-feelings'
  | 'ai-mosaic-face'
  | 'cyberbullying-support'
  | 'quiz-adventure'
  | 'resources-library'
  | 'canvas-backdrop'
  | 'net-think'
  | 'net-respect'
  | 'net-privacy'
  | 'net-permission'
  | 'net-rumours'
  | 'net-upstander'
  | 'net-inclusion'
  | 'net-clarity'
  | 'net-links'
  | 'net-credit'
  | 'net-factcheck'
  | 'net-ai-honesty'
  | 'feel-smiling-photo'
  | 'feel-emoji'
  | 'feel-ai-fake'
  | 'discuss-islands'
  | 'discuss-equality'
  | 'discuss-real-life'
  | 'discuss-social-feelings'
  | 'net-footprint'
  | 'net-avatar-pegi'
  | 'net-gaming';

export interface DiscussionStarterItem {
  id: string;
  themeTag: string;
  sourceLabel: string;
  title: string;
  url: string;
  illustration: IllustrationKey;
  altText: string;
  summary: string;
  questions: string[];
  thinkingHint: string;
}

export interface NetiquetteCardData {
  id: string;
  category: 'kindness' | 'safety' | 'ethics';
  illustration: IllustrationKey;
  title: string;
  altText: string;
  rule: string;
  example: string;
  positiveAction: string;
}

export interface ScenarioChoice {
  id: string;
  label: string;
  isRecommended: boolean;
  feedback: string;
}

export interface CyberbullyingScenario {
  id: string;
  title: string;
  situation: string;
  choices: [ScenarioChoice, ScenarioChoice, ScenarioChoice];
}

export interface AiFlipCard {
  id: string;
  illustration: IllustrationKey;
  title: string;
  altText: string;
  explanation: string;
  takeaway: string;
}

export type QuizDifficulty = 'level1' | 'level2' | 'level3';

export type QuizTopic =
  | 'kindness'
  | 'safety'
  | 'cyberbullying'
  | 'ai-feelings'
  | 'ethics';

export interface QuizQuestion {
  id: string;
  difficulty: QuizDifficulty;
  topic: QuizTopic;
  question: string;
  options: [string, string, string];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackTryAgain: string;
  explanation: string;
}

export interface PromiseAction {
  id: string;
  text: string;
  icon:
    | 'think'
    | 'include'
    | 'ask'
    | 'adult'
    | 'privacy'
    | 'honesty'
    | 'kind'
    | 'check'
    | 'stopCloseTell'
    | 'gaming';
}

export type ResourceTopic =
  | 'online-safety'
  | 'cyberbullying'
  | 'digital-citizenship'
  | 'media-literacy'
  | 'ai-ethics';

export type ResourceAudience = 'students' | 'educators-families';

export interface TrustedResourceItem {
  id: string;
  organization: string;
  title: string;
  url: string;
  description: string;
  topics: ResourceTopic[];
  audience: ResourceAudience[];
  audienceLabel: string;
  ageRangeNote?: string;
  resourceLanguageNote: string;
}

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  flag: string;
  shortCode: string;
  welcomePrompt: string;
}

export interface TranslationBundle {
  code: LanguageCode;
  languageName: string;
  projectTitle: string;
  projectTag: string;
  welcome: {
    heading: string;
    intro: string;
    chooseCue: string;
    privacyNote: string;
  };
  nav: {
    home: string;
    netiquette: string;
    cyberbullying: string;
    aiFeelings: string;
    quiz: string;
    promise: string;
    discussions: string;
    resources: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
    changeLanguage: string;
  };
  home: {
    subtitle: string;
    heroAlt: string;
    progressHeading: string;
    progressSubtitle: string;
    progressCardsLabel: string;
    progressScenariosLabel: string;
    progressQuizLabel: string;
    progressPromiseLabel: string;
    doneLabel: string;
    topicButtons: {
      kindnessTitle: string;
      kindnessDesc: string;
      safetyTitle: string;
      safetyDesc: string;
      aiTitle: string;
      aiDesc: string;
      challengesTitle: string;
      challengesDesc: string;
    };
    extraLinks: {
      promiseCta: string;
      promiseDesc: string;
      discussionsCta: string;
      discussionsDesc: string;
      resourcesCta: string;
      resourcesDesc: string;
    };
    schoolCredit: string;
    resetStudentButton: string;
    resetStudentDone: string;
  };
  netiquette: {
    heading: string;
    intro: string;
    filterAll: string;
    filterKindness: string;
    filterSafety: string;
    filterEthics: string;
    clickToDiscover: string;
    backToImage: string;
    ruleLabel: string;
    exampleLabel: string;
    actionLabel: string;
    discoveredBadge: string;
    cards: NetiquetteCardData[];
    footprintExplorer: {
      heading: string;
      intro: string;
      savedLabel: string;
      tipLabel: string;
      tapCue: string;
      items: {
        id: string;
        icon: 'game' | 'app' | 'message' | 'search';
        actionTitle: string;
        traceSaved: string;
        smartTip: string;
      }[];
      ageHeading: string;
      ageIntro: string;
      pegiItems: {
        id: string;
        rating: '3' | '7' | '12' | '16';
        title: string;
        description: string;
      }[];
      safeSearchHeading: string;
      safeSearchDescription: string;
      safeSearchTools: string[];
      quickCheckLabel: string;
      quickCheckQuestion: string;
      quickCheckOptions: [string, string, string];
      quickCheckCorrectIndex: number;
      quickCheckFeedbackCorrect: string;
      quickCheckFeedbackTryAgain: string;
    };
  };
  cyberbullying: {
    heading: string;
    intro: string;
    reminder: string;
    scenarioLabel: string;
    ofLabel: string;
    chooseLabel: string;
    helpfulNote: string;
    gentleNote: string;
    nextScenario: string;
    prevScenario: string;
    completedTitle: string;
    completedBody: string;
    reviewAgain: string;
    scenarios: CyberbullyingScenario[];
    stopCloseTell: {
      heading: string;
      intro: string;
      exampleLabel: string;
      steps: {
        id: 'stop' | 'close' | 'tell';
        badge: string;
        title: string;
        description: string;
        example: string;
      }[];
      practiceTitle: string;
      practicePrompt: string;
      practiceOptions: [string, string, string];
      practiceCorrectIndex: number;
      practiceFeedbackCorrect: string;
      practiceFeedbackTryAgain: string;
    };
    gamingAndFriends: {
      heading: string;
      intro: string;
      gamingHeading: string;
      exampleLabel: string;
      gamingRules: {
        id: string;
        icon: 'adult' | 'avatar' | 'coins' | 'kind';
        title: string;
        description: string;
        example: string;
      }[];
      friendsHeading: string;
      friendsRules: {
        id: string;
        icon: 'known' | 'request' | 'meetup';
        title: string;
        description: string;
        example: string;
      }[];
      miniScenariosHeading: string;
      miniScenarios: CyberbullyingScenario[];
    };
  };
  aiFeelings: {
    heading: string;
    intro: string;
    pillars: {
      humanTitle: string;
      humanDesc: string;
      digitalTitle: string;
      digitalDesc: string;
      aiTitle: string;
      aiDesc: string;
    };
    cardsHeading: string;
    cardsIntro: string;
    clickToReveal: string;
    backToImage: string;
    takeawayLabel: string;
    cards: AiFlipCard[];
    fakeNewsCheck: {
      heading: string;
      intro: string;
      clues: {
        id: string;
        icon: 'pause' | 'compare' | 'adult';
        title: string;
        description: string;
      }[];
      challengeHeading: string;
      challengeIntro: string;
      trustButtonLabel: string;
      checkButtonLabel: string;
      correctTag: string;
      hintTag: string;
      items: {
        id: string;
        claim: string;
        sourceHint: string;
        shouldDoubleCheck: boolean;
        feedback: string;
      }[];
    };
    tipsHeading: string;
    tipsIntro: string;
    tips: string[];
  };
  quiz: {
    heading: string;
    intro: string;
    questionLabel: string;
    ofLabel: string;
    previousQuestion: string;
    nextQuestion: string;
    finishQuiz: string;
    tryAgain: string;
    correctTag: string;
    reflectionTag: string;
    difficultyLabels: Record<QuizDifficulty, string>;
    topicLabels: Record<QuizTopic, string>;
    summaryTitle: string;
    summaryBody: string;
    answeredCountLabel: string;
    questions: QuizQuestion[];
  };
  promise: {
    heading: string;
    intro: string;
    privacyBanner: string;
    selectedCountLabel: string;
    ofThree: string;
    previewHeading: string;
    previewEmpty: string;
    previewLead: string;
    previewFooter: string;
    resetButton: string;
    completedNote: string;
    actions: PromiseAction[];
  };
  resources: {
    heading: string;
    intro: string;
    externalNotice: string;
    filterTopicLabel: string;
    filterAudienceLabel: string;
    allTopics: string;
    allAudiences: string;
    topicLabels: Record<ResourceTopic, string>;
    audienceLabels: Record<ResourceAudience, string>;
    openResource: string;
    opensInNewTab: string;
    languagePrefix: string;
    emptyFilter: string;
    clearFilters: string;
    items: TrustedResourceItem[];
  };
  discussions: {
    heading: string;
    intro: string;
    classroomNote: string;
    questionsHeading: string;
    openLink: string;
    opensInNewTab: string;
    hintShow: string;
    hintHide: string;
    spotlightButton: string;
    spotlightClose: string;
    spotlightPromptLabel: string;
    markDiscussed: string;
    discussedBadge: string;
    discussedCountLabel: string;
    items: DiscussionStarterItem[];
  };
  footer: {
    erasmusLine: string;
    privacyLine: string;
    projectCodeLabel: string;
    projectLogoAlt: string;
    erasmusLogoAlt: string;
  };
}
