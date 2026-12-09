import React, { useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/translations';
import {
  ERASMUS_COFUND_LOGO_SRC,
  PROJECT_CODE,
  PROJECT_FULL_TITLE,
  PROJECT_LOGO_SRC,
} from './data/branding';
import { LanguageCode, SectionId } from './types/app';
import {
  calculateLearningProgress,
  LANGUAGE_STORAGE_KEY,
  resolveInitialLanguage,
  shouldAutoStart,
  togglePromiseSelection,
} from './utils/progress';
import { LanguageWelcome } from './components/LanguageWelcome';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { NetiquetteCardsView } from './components/NetiquetteCardsView';
import { CyberbullyingView } from './components/CyberbullyingView';
import { AiEthicsLabView } from './components/aiEthics/AiEthicsLabView';
import { MiniQuizView } from './components/MiniQuizView';
import { KindnessPromiseView } from './components/KindnessPromiseView';
import { DiscussionStartersView } from './components/DiscussionStartersView';
import { TrustedResourcesView } from './components/TrustedResourcesView';
import { PlayfulBackdrop } from './components/PlayfulBackdrop';

function readStoredLanguage(): string | null {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredLanguage(code: LanguageCode): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Ignore storage errors inside restricted iframes (e.g. Google Sites)
  }
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const resolved = resolveInitialLanguage(params.get('lang'), readStoredLanguage());
    if (resolved) return resolved;
    if (shouldAutoStart(window.location.search)) return 'el';
    return null;
  });

  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [flippedCards, setFlippedCards] = useState<Set<string>>(() => new Set());
  const [completedScenarios, setCompletedScenarios] = useState<Set<string>>(() => new Set());
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [selectedPromises, setSelectedPromises] = useState<string[]>([]);

  useEffect(() => {
    if (language) {
      document.documentElement.lang = language;
      writeStoredLanguage(language);
    }
  }, [language]);

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    writeStoredLanguage(code);
  };

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0 });
  };

  if (!language) {
    return <LanguageWelcome onSelectLanguage={handleSelectLanguage} />;
  }

  const t = TRANSLATIONS[language];

  const progress = calculateLearningProgress({
    flippedCards,
    totalCards: t.netiquette.cards.length,
    completedScenarios,
    totalScenarios: t.cyberbullying.scenarios.length,
    quizAnswers,
    totalQuiz: t.quiz.questions.length,
    selectedPromises,
  });

  const handleMarkCardFlipped = (cardId: string) => {
    setFlippedCards((prev) => {
      if (prev.has(cardId)) return prev;
      const next = new Set(prev);
      next.add(cardId);
      return next;
    });
  };

  const handleCompleteScenario = (scenarioId: string) => {
    setCompletedScenarios((prev) => {
      if (prev.has(scenarioId)) return prev;
      const next = new Set(prev);
      next.add(scenarioId);
      return next;
    });
  };

  const handleAnswerQuiz = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
  };

  const handleTogglePromise = (actionId: string) => {
    setSelectedPromises((prev) => togglePromiseSelection(prev, actionId, 3));
  };

  const handleResetPromise = () => {
    setSelectedPromises([]);
  };

  const handleResetAllProgress = () => {
    setFlippedCards(new Set());
    setCompletedScenarios(new Set());
    setQuizAnswers({});
    setSelectedPromises([]);
  };

  return (
    <div className="relative min-h-screen text-slate-900 flex flex-col">
      <PlayfulBackdrop />
      <Header
        t={t}
        language={language}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onChangeLanguage={handleSelectLanguage}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeSection === 'home' && (
          <HomeView
            t={t}
            progress={progress}
            onNavigate={handleNavigate}
            onResetProgress={handleResetAllProgress}
          />
        )}
        {activeSection === 'netiquette' && (
          <NetiquetteCardsView
            t={t}
            flippedCards={flippedCards}
            onMarkFlipped={handleMarkCardFlipped}
          />
        )}
        {activeSection === 'cyberbullying' && (
          <CyberbullyingView
            t={t}
            completedScenarios={completedScenarios}
            onCompleteScenario={handleCompleteScenario}
          />
        )}
        {activeSection === 'ai-ethics' && <AiEthicsLabView language={language} />}
        {activeSection === 'quiz' && (
          <MiniQuizView
            t={t}
            quizAnswers={quizAnswers}
            onAnswerQuestion={handleAnswerQuiz}
            onResetQuiz={handleResetQuiz}
          />
        )}
        {activeSection === 'promise' && (
          <KindnessPromiseView
            t={t}
            selectedActions={selectedPromises}
            onToggleAction={handleTogglePromise}
            onReset={handleResetPromise}
          />
        )}
        {activeSection === 'discussions' && <DiscussionStartersView t={t} />}
        {activeSection === 'resources' && <TrustedResourcesView t={t} />}
      </main>

      <footer className="border-t-2 border-indigo-200/80 bg-indigo-950 text-indigo-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="bg-white/95 rounded-2xl px-4 py-3 border border-amber-300/70 shadow-sm flex items-center gap-3.5 text-slate-900 flex-1">
              <img
                src={PROJECT_LOGO_SRC}
                alt={t.footer.projectLogoAlt}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-sky-300 shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-extrabold text-indigo-950 leading-snug">
                  {PROJECT_FULL_TITLE}
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-700 tabular-nums mt-0.5">
                  {t.projectTag} · {t.footer.projectCodeLabel}: {PROJECT_CODE}
                </p>
              </div>
            </div>

            <div className="bg-white/95 rounded-2xl px-4 py-2 border border-amber-300/70 shadow-sm shrink-0 flex items-center justify-center">
              <img
                src={ERASMUS_COFUND_LOGO_SRC}
                alt={t.footer.erasmusLogoAlt}
                className="h-28 sm:h-32 w-auto object-contain"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-sm">{t.footer.erasmusLine}</p>
            {activeSection === 'home' && (
              <p className="text-xs text-indigo-200/90">{t.home.schoolCredit}</p>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

