export type AiEthicsModuleId =
  | 'm1'
  | 'm2'
  | 'm3'
  | 'm5'
  | 'm6'
  | 'm7'
  | 'm8'
  | 'm9'
  | 'm10';

export type AiEthicsVisualKey =
  | 'hero-lab'
  | 'discover-confident'
  | 'discover-homework'
  | 'discover-creativity'
  | 'discover-emotions'
  | 'discover-hallucination'
  | 'discover-overuse'
  | 'dilemma-judge'
  | 'dilemma-funny-pic'
  | 'dilemma-competition'
  | 'dilemma-consent'
  | 'dilemma-copying'
  | 'dilemma-human-decision'
  | 'dilemma-access'
  | 'dilemma-bias'
  | 'dilemma-rumours'
  | 'dilemma-mistake'
  | 'detective-robots'
  | 'detective-science'
  | 'detective-citation'
  | 'detective-headline'
  | 'detective-photo'
  | 'detective-outrage'
  | 'detective-ad'
  | 'detective-outdated'
  | 'bias-scientist'
  | 'bias-cats'
  | 'bias-prompts'
  | 'privacy-vault'
  | 'privacy-prompt'
  | 'wellbeing-friend'
  | 'wellbeing-feed'
  | 'wellbeing-empathy'
  | 'creativity-remix'
  | 'creativity-label'
  | 'golden-rules'
  | 'ambassador-badge'
  | 'watch-unesco';

export interface AiEthicsChoiceOption {
  id: string;
  label: string;
  feedback: string;
  isMostResponsible?: boolean;
}

export interface DiscoverScenario {
  id: string;
  visual: AiEthicsVisualKey;
  badge: string;
  title: string;
  story: string;
  question: string;
  options: AiEthicsChoiceOption[];
  takeaway: string;
}

export interface DilemmaChoice {
  id: string;
  label: string;
  valueTag: string;
  feedback: string;
  consequenceSelf: string;
  consequenceOthers: string;
  consequenceSociety: string;
}

export interface EthicalDilemma {
  id: string;
  visual: AiEthicsVisualKey;
  title: string;
  story: string;
  choices: DilemmaChoice[];
  reflectionQuestion: string;
  reasonOptions: string[];
  teamPrompts: string[];
}

export interface DetectiveMission {
  id: string;
  visual: AiEthicsVisualKey;
  title: string;
  claimSource: string;
  claimText: string;
  question: string;
  recommendedTools: string[];
  options: AiEthicsChoiceOption[];
  clueSummary: string;
}

export interface BiasPromptScenario {
  id: string;
  topic: string;
  biasedPrompt: string;
  problemNote: string;
  options: {
    id: string;
    promptText: string;
    isInclusive: boolean;
    resultingOutput: string;
    feedback: string;
  }[];
}

export type PrivacyBucket = 'safe' | 'think' | 'private';

export interface PrivacySortItem {
  id: string;
  label: string;
  category: PrivacyBucket;
  explanation: string;
}

export interface FixPromptItem {
  id: string;
  unsafePrompt: string;
  riskyParts: string[];
  options: {
    id: string;
    rewrittenPrompt: string;
    isSafe: boolean;
    feedback: string;
  }[];
}

export interface EmpathyScenario {
  id: string;
  title: string;
  story: string;
  feelingOptions: string[];
  multiEmotionNote: string;
  supportiveActions: {
    id: string;
    label: string;
    isHelpful: boolean;
    feedback: string;
  }[];
}

export interface CreativityWorkCase {
  id: string;
  studentLabel: string;
  description: string;
  learningLevel: string;
  fairnessNote: string;
  options: AiEthicsChoiceOption[];
}

export interface GoldenRuleCard {
  number: number;
  id: string;
  title: string;
  shortRule: string;
  responsibleExample: string;
  problematicExample: string;
  quickCheckQuestion: string;
  quickCheckOptions: [string, string];
  quickCheckBestIndex: number;
  quickCheckFeedback: string;
}

export interface GoldenRuleMatchItem {
  id: string;
  situation: string;
  validRuleNumbers: number[];
  explanation: string;
}

export type AmbassadorChallengeType =
  | 'single'
  | 'multi'
  | 'match'
  | 'order'
  | 'combined-presentation';

export interface AmbassadorChallenge {
  id: string;
  type: AmbassadorChallengeType;
  categoryTag: string;
  skillDomain: 'critical' | 'fairness' | 'privacy' | 'wellbeing' | 'creativity';
  isReflectionOnly?: boolean;
  prompt: string;
  scenarioBox?: string;
  // For 'single' and 'multi'
  options?: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  // For 'match'
  matchPairs?: {
    id: string;
    situation: string;
    principle: string;
  }[];
  // For 'order'
  orderStepsCorrect?: string[];
  orderStepsInitial?: string[];
  // For 'combined-presentation'
  issueTags?: {
    id: string;
    label: string;
    isIssuePresent: boolean;
  }[];
  solutionOptions?: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  feedbackCorrect: string;
  feedbackPractice: string;
}

export interface DiscussionReflectionCard {
  id: string;
  question: string;
  starterHint: string;
  agreeNote: string;
}

export interface WatchResourceLink {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface AiEthicsLabBundle {
  intro: {
    fullTitle: string;
    navTitle: string;
    heroTagline: string;
    introText: string;
    noDataNotice: string;
    soloModeLabel: string;
    teamModeLabel: string;
    modeHint: string;
    readAloudStart: string;
    readAloudStop: string;
    readAloudUnsupported: string;
    progressLabel: string;
    modulesDoneLabel: string;
    modulePrefix: string;
    backgroundSectionTitle: string;
    backgroundSectionIntro: string;
    backgroundOpenLinkLabel: string;
    backgroundGlossaryHeading: string;
    backgroundGlossaryTerms: string[];
    backgroundResources: {
      id: string;
      title: string;
      typeLabel: string;
      url: string;
    }[];
    modulesMeta: {
      id: AiEthicsModuleId;
      number: number;
      shortTitle: string;
      fullTitle: string;
      subtitle: string;
    }[];
  };
  module1: {
    heading: string;
    intro: string;
    scenarioCounterLabel: string;
    takeawayLabel: string;
    nextButton: string;
    prevButton: string;
    items: DiscoverScenario[];
  };
  module2: {
    heading: string;
    intro: string;
    choiceHeading: string;
    consequencesHeading: string;
    selfLabel: string;
    othersLabel: string;
    societyLabel: string;
    reflectionHeading: string;
    reasoningHeading: string;
    teamButtonLabel: string;
    teamPromptsHeading: string;
    savedNote: string;
    dilemmas: EthicalDilemma[];
  };
  module3: {
    heading: string;
    intro: string;
    hypotheticalBadge: string;
    toolkitHeading: string;
    toolkitIntro: string;
    tools: { id: string; label: string }[];
    questionHeading: string;
    clueRevealLabel: string;
    missions: DetectiveMission[];
  };
  module5: {
    heading: string;
    intro: string;
    part1Title: string;
    part1Instructions: string;
    bucketLabels: Record<PrivacyBucket, { title: string; subtitle: string }>;
    assignToLabel: string;
    remainingCardsLabel: string;
    sortedCountLabel: string;
    resetSortLabel: string;
    feedbackCorrectLabel: string;
    feedbackTryAgainLabel: string;
    moveToOtherLabel: string;
    returnToQueueLabel: string;
    items: PrivacySortItem[];
    part2Title: string;
    part2Intro: string;
    unsafePromptLabel: string;
    riskyPartsLabel: string;
    fixItems: FixPromptItem[];
  };
  module6: {
    heading: string;
    intro: string;
    scenariosTitle: string;
    scenarios: DiscoverScenario[];
    empathyTitle: string;
    empathyIntro: string;
    feelingsPrompt: string;
    supportPrompt: string;
    empathyScenarios: EmpathyScenario[];
  };
  module7: {
    heading: string;
    intro: string;
    part1Title: string;
    part1Intro: string;
    cases: CreativityWorkCase[];
    part3Title: string;
    part3Intro: string;
    transparencyChecks: DiscoverScenario[];
  };
  module8: {
    heading: string;
    intro: string;
    flipToRead: string;
    flipBack: string;
    responsibleLabel: string;
    problematicLabel: string;
    quickCheckLabel: string;
    rules: GoldenRuleCard[];
    matchingTitle: string;
    matchingIntro: string;
    checkMatchButton: string;
    matchingItems: GoldenRuleMatchItem[];
  };
  module9: {
    heading: string;
    intro: string;
    challengeLabel: string;
    ofLabel: string;
    checkAnswerLabel: string;
    moveUpLabel: string;
    moveDownLabel: string;
    issueCheckboxHeading: string;
    bestSolutionHeading: string;
    orderStepsHeading: string;
    nextChallengeLabel: string;
    prevChallengeLabel: string;
    finishMissionLabel: string;
    replayMissionLabel: string;
    summaryTitle: string;
    summarySubtitle: string;
    strengthsHeading: string;
    practiseHeading: string;
    domainLabels: Record<AmbassadorChallenge['skillDomain'], string>;
    certificate: {
      badgeTitle: string;
      subtitle: string;
      projectLine: string;
      awardedText: string;
      pledgeLine: string;
      noDataLine: string;
    };
    challenges: AmbassadorChallenge[];
  };
  module10: {
    heading: string;
    intro: string;
    videoTitle: string;
    videoSourceLabel: string;
    videoUrl: string;
    videoEmbedUrl: string;
    openVideoButton: string;
    videoSummaryHeading: string;
    videoSummaryText: string;
    discussionHeading: string;
    discussionIntro: string;
    showHintLabel: string;
    hideHintLabel: string;
    teamAgreedLabel: string;
    reflections: DiscussionReflectionCard[];
    resourcesHeading: string;
    euHeading: string;
    euResources: WatchResourceLink[];
    unescoCoeHeading: string;
    unescoCoeResources: WatchResourceLink[];
  };
}
