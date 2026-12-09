import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, HeartHandshake, RotateCcw, Shield, Sparkles } from 'lucide-react';
import { IllustrationKey, SectionId, TranslationBundle } from '../types/app';
import { ProgressSnapshot } from '../utils/progress';
import {
  PROJECT_CODE,
  PROJECT_FULL_TITLE,
  PROJECT_LOGO_SRC,
} from '../data/branding';
import { SafeIllustration } from './SafeIllustration';

interface HomeViewProps {
  t: TranslationBundle;
  progress: ProgressSnapshot;
  onNavigate: (section: SectionId) => void;
  onResetProgress: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  t,
  progress,
  onNavigate,
  onResetProgress,
}) => {
  const [justReset, setJustReset] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleResetClick = () => {
    onResetProgress();
    setJustReset(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setJustReset(false);
    }, 4000);
  };
  const topicCards: {
    id: string;
    target: SectionId;
    title: string;
    description: string;
    illustration: IllustrationKey;
    cardTheme: string;
    iconBoxClass: string;
    ctaClass: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'kindness',
      target: 'netiquette',
      title: t.home.topicButtons.kindnessTitle,
      description: t.home.topicButtons.kindnessDesc,
      illustration: 'topic-kindness',
      cardTheme: 'bg-sky-100/95 border-sky-300 hover:border-sky-600',
      iconBoxClass: 'bg-sky-600 text-white border-sky-700',
      ctaClass: 'text-sky-900',
      icon: <HeartHandshake className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'safety',
      target: 'cyberbullying',
      title: t.home.topicButtons.safetyTitle,
      description: t.home.topicButtons.safetyDesc,
      illustration: 'cyberbullying-support',
      cardTheme: 'bg-teal-100/95 border-teal-300 hover:border-teal-600',
      iconBoxClass: 'bg-teal-600 text-white border-teal-700',
      ctaClass: 'text-teal-950',
      icon: <Shield className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'ai',
      target: 'ai-ethics',
      title: t.home.topicButtons.aiTitle,
      description: t.home.topicButtons.aiDesc,
      illustration: 'topic-ai-feelings',
      cardTheme: 'bg-amber-100/95 border-amber-300 hover:border-amber-600',
      iconBoxClass: 'bg-amber-500 text-slate-950 border-amber-600',
      ctaClass: 'text-amber-950',
      icon: <Sparkles className="w-5 h-5" aria-hidden="true" />,
    },
    {
      id: 'challenges',
      target: 'quiz',
      title: t.home.topicButtons.challengesTitle,
      description: t.home.topicButtons.challengesDesc,
      illustration: 'quiz-adventure',
      cardTheme: 'bg-violet-100/95 border-violet-300 hover:border-violet-600',
      iconBoxClass: 'bg-violet-600 text-white border-violet-700',
      ctaClass: 'text-violet-950',
      icon: <BookOpen className="w-5 h-5" aria-hidden="true" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top-most official project banner with SILENTART logo and full SilentArt title */}
      <section className="flex items-center gap-4 bg-white/95 border-2 border-sky-300 rounded-3xl px-4 py-3 shadow-sm">
        <img
          src={PROJECT_LOGO_SRC}
          alt={t.footer.projectLogoAlt}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-sky-300 shadow-sm shrink-0"
        />
        <div className="min-w-0">
          <p className="font-display text-base sm:text-lg font-extrabold text-indigo-950 leading-snug">
            {PROJECT_FULL_TITLE}
          </p>
          <p className="text-xs sm:text-sm font-bold text-slate-700 tabular-nums mt-1">
            {t.projectTag} · {t.footer.projectCodeLabel}: {PROJECT_CODE}
          </p>
        </div>
      </section>

      {/* Playful colorful Hero section */}
      <section className="bg-gradient-to-br from-indigo-700 via-sky-600 to-teal-500 text-white border-2 border-amber-300/70 rounded-3xl overflow-hidden shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center gap-4">
            <p className="text-sm font-bold text-amber-200 tabular-nums">
              {t.projectTag} · {PROJECT_CODE}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {t.projectTitle}
            </h1>
            <p className="text-base sm:text-lg text-sky-50 leading-relaxed max-w-2xl">
              {t.home.subtitle}
            </p>
            {/* Supportive mini visual strip */}
            <div className="pt-2 grid grid-cols-3 gap-3 max-w-md" aria-hidden="true">
              <div className="h-16 rounded-xl overflow-hidden border-2 border-white/60 shadow-sm">
                <SafeIllustration illustration="topic-safety" alt="" />
              </div>
              <div className="h-16 rounded-xl overflow-hidden border-2 border-white/60 shadow-sm">
                <SafeIllustration illustration="ai-mosaic-face" alt="" />
              </div>
              <div className="h-16 rounded-xl overflow-hidden border-2 border-white/60 shadow-sm">
                <SafeIllustration illustration="resources-library" alt="" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[250px] lg:min-h-[360px] bg-sky-900">
            <SafeIllustration
              illustration="hero-canvas"
              alt={t.home.heroAlt}
              className="lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* Colorful non-punitive progress indicator */}
      <section
        aria-labelledby="home-progress-heading"
        className="bg-gradient-to-r from-amber-100/95 via-orange-50/95 to-rose-100/95 border-2 border-amber-300 rounded-3xl p-6 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2
              id="home-progress-heading"
              className="font-display text-xl font-extrabold text-slate-900"
            >
              {t.home.progressHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 font-medium">
              {t.home.progressSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleResetClick}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-indigo-50 text-indigo-900 border-2 border-indigo-300 hover:border-indigo-500 text-xs sm:text-sm font-extrabold shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-indigo-700"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.home.resetStudentButton}</span>
            </button>
            <div className="text-2xl font-display font-extrabold text-indigo-800 tabular-nums shrink-0">
              {progress.overallPercent}%
            </div>
          </div>
        </div>

        {justReset && (
          <p
            role="status"
            aria-live="polite"
            className="mb-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-300 text-emerald-950 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{t.home.resetStudentDone}</span>
          </p>
        )}

        <div
          className="w-full h-4 bg-white/80 border border-amber-300 rounded-full overflow-hidden mb-5"
          role="progressbar"
          aria-valuenow={progress.overallPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t.home.progressHeading}
        >
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-teal-500 to-amber-500 transition-all duration-300 rounded-full"
            style={{ width: `${progress.overallPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          <div className="bg-sky-100/80 border border-sky-300 rounded-2xl p-3.5">
            <div className="text-sky-900 font-medium">{t.home.progressCardsLabel}</div>
            <div className="font-display text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
              {progress.flippedCardCount} / {progress.totalCardCount}
            </div>
          </div>
          <div className="bg-teal-100/80 border border-teal-300 rounded-2xl p-3.5">
            <div className="text-teal-900 font-medium">{t.home.progressScenariosLabel}</div>
            <div className="font-display text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
              {progress.completedScenarioCount} / {progress.totalScenarioCount}
            </div>
          </div>
          <div className="bg-violet-100/80 border border-violet-300 rounded-2xl p-3.5">
            <div className="text-violet-900 font-medium">{t.home.progressQuizLabel}</div>
            <div className="font-display text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
              {progress.quizAnsweredCount} / {progress.totalQuizCount}
            </div>
          </div>
          <div className="bg-rose-100/80 border border-rose-300 rounded-2xl p-3.5">
            <div className="text-rose-900 font-medium">{t.home.progressPromiseLabel}</div>
            <div className="font-display text-lg font-extrabold text-slate-900 tabular-nums mt-0.5">
              {progress.promiseReady ? t.home.doneLabel : '0 / 3'}
            </div>
          </div>
        </div>
      </section>

      {/* Four large visual topic buttons */}
      <section aria-label="Main learning topics">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topicCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.target)}
              className={`group text-left border-2 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-150 flex flex-col focus-visible:ring-2 focus-visible:ring-indigo-700 ${card.cardTheme}`}
            >
              <div className="h-52 sm:h-56 w-full bg-indigo-100 overflow-hidden">
                <SafeIllustration
                  illustration={card.illustration}
                  alt={card.title}
                  className="group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shadow-sm shrink-0 ${card.iconBoxClass}`}
                    >
                      {card.icon}
                    </span>
                    <h2 className="font-display text-xl font-extrabold text-slate-900">
                      {card.title}
                    </h2>
                  </div>
                  <p className="text-base text-slate-800 leading-relaxed">{card.description}</p>
                </div>
                <div
                  className={`flex items-center gap-1.5 text-sm font-extrabold group-hover:translate-x-1 transition-transform ${card.ctaClass}`}
                >
                  <span>{t.netiquette.clickToDiscover}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Visual direct banners to Kindness Promise, Discussion Starters & Trusted Resources */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          type="button"
          onClick={() => onNavigate('promise')}
          className="text-left bg-gradient-to-br from-rose-100/95 to-amber-100/95 hover:from-rose-200/90 hover:to-amber-200/90 border-2 border-rose-300 hover:border-rose-500 rounded-3xl p-5 transition-all shadow-sm flex items-center gap-4"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-rose-300 shrink-0">
            <SafeIllustration illustration="canvas-backdrop" alt="" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-1">
              {t.home.extraLinks.promiseCta}
            </h2>
            <p className="text-sm text-slate-800">{t.home.extraLinks.promiseDesc}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-rose-800 shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('discussions')}
          className="text-left bg-gradient-to-br from-amber-100/95 to-teal-100/95 hover:from-amber-200/90 hover:to-teal-200/90 border-2 border-teal-400 hover:border-teal-600 rounded-3xl p-5 transition-all shadow-sm flex items-center gap-4"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-teal-300 shrink-0">
            <SafeIllustration illustration="discuss-islands" alt="" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-1">
              {t.home.extraLinks.discussionsCta}
            </h2>
            <p className="text-sm text-slate-800">{t.home.extraLinks.discussionsDesc}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-teal-900 shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('resources')}
          className="text-left bg-gradient-to-br from-cyan-100/95 to-indigo-100/95 hover:from-cyan-200/90 hover:to-indigo-200/90 border-2 border-cyan-400 hover:border-indigo-600 rounded-3xl p-5 transition-all shadow-sm flex items-center gap-4"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-cyan-300 shrink-0">
            <SafeIllustration illustration="resources-library" alt="" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-1">
              {t.home.extraLinks.resourcesCta}
            </h2>
            <p className="text-sm text-slate-800">{t.home.extraLinks.resourcesDesc}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-indigo-800 shrink-0" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
};
