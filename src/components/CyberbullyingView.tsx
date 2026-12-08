import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coins,
  Gamepad2,
  Hand,
  Heart,
  HeartHandshake,
  Laptop,
  Lightbulb,
  MapPinOff,
  MessageCircleWarning,
  RotateCcw,
  ShieldAlert,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { TranslationBundle } from '../types/app';
import { SafeIllustration } from './SafeIllustration';

interface CyberbullyingViewProps {
  t: TranslationBundle;
  completedScenarios: Set<string>;
  onCompleteScenario: (scenarioId: string) => void;
}

const STOP_CLOSE_TELL_STYLES: Record<
  'stop' | 'close' | 'tell',
  { card: string; badge: string }
> = {
  stop: {
    card: 'bg-rose-100/95 border-rose-300',
    badge: 'bg-rose-600 text-white',
  },
  close: {
    card: 'bg-amber-100/95 border-amber-300',
    badge: 'bg-amber-500 text-slate-950',
  },
  tell: {
    card: 'bg-teal-100/95 border-teal-300',
    badge: 'bg-teal-700 text-white',
  },
};

function renderStopStepIcon(id: 'stop' | 'close' | 'tell'): React.ReactNode {
  switch (id) {
    case 'stop':
      return <Hand className="w-6 h-6" aria-hidden="true" />;
    case 'close':
      return <Laptop className="w-6 h-6" aria-hidden="true" />;
    case 'tell':
      return <HeartHandshake className="w-6 h-6" aria-hidden="true" />;
  }
}

function renderGamingRuleIcon(icon: 'adult' | 'avatar' | 'coins' | 'kind'): React.ReactNode {
  switch (icon) {
    case 'adult':
      return <UserCheck className="w-5 h-5" aria-hidden="true" />;
    case 'avatar':
      return <Gamepad2 className="w-5 h-5" aria-hidden="true" />;
    case 'coins':
      return <Coins className="w-5 h-5" aria-hidden="true" />;
    case 'kind':
      return <Heart className="w-5 h-5" aria-hidden="true" />;
  }
}

function renderFriendsRuleIcon(icon: 'known' | 'request' | 'meetup'): React.ReactNode {
  switch (icon) {
    case 'known':
      return <UserCheck className="w-5 h-5" aria-hidden="true" />;
    case 'request':
      return <UserPlus className="w-5 h-5" aria-hidden="true" />;
    case 'meetup':
      return <MapPinOff className="w-5 h-5" aria-hidden="true" />;
  }
}

export const CyberbullyingView: React.FC<CyberbullyingViewProps> = ({
  t,
  completedScenarios,
  onCompleteScenario,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoiceByScenario, setSelectedChoiceByScenario] = useState<
    Record<string, string>
  >({});
  const [stopPracticeAnswer, setStopPracticeAnswer] = useState<number | null>(null);
  const [miniScenarioChoice, setMiniScenarioChoice] = useState<Record<string, string>>({});

  const scenarios = t.cyberbullying.scenarios;
  const activeScenario = scenarios[currentIndex];
  const chosenId = selectedChoiceByScenario[activeScenario.id];
  const chosenChoice = activeScenario.choices.find((c) => c.id === chosenId);

  const handleSelectChoice = (choiceId: string) => {
    setSelectedChoiceByScenario((prev) => ({
      ...prev,
      [activeScenario.id]: choiceId,
    }));
    onCompleteScenario(activeScenario.id);
  };

  const allCompleted = scenarios.every((s) => completedScenarios.has(s.id));
  const sct = t.cyberbullying.stopCloseTell;
  const gf = t.cyberbullying.gamingAndFriends;
  const stopPracticeRight = stopPracticeAnswer === sct.practiceCorrectIndex;

  return (
    <div className="space-y-10">
      <div className="bg-gradient-to-br from-teal-100/95 via-sky-100/95 to-indigo-100/95 border-2 border-teal-300 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.cyberbullying.heading}
            </h1>
            <p className="text-base sm:text-lg text-slate-800">{t.cyberbullying.intro}</p>
            <div className="bg-sky-200/75 border-2 border-sky-400 rounded-2xl p-4 flex items-start gap-3 text-sm sm:text-base text-sky-950 font-medium">
              <ShieldAlert className="w-5 h-5 text-sky-800 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{t.cyberbullying.reminder}</p>
            </div>
          </div>
          <div className="lg:col-span-5 h-52 sm:h-60 rounded-2xl overflow-hidden border-2 border-teal-300 shadow-sm">
            <SafeIllustration
              illustration="cyberbullying-support"
              alt={t.cyberbullying.heading}
            />
          </div>
        </div>
      </div>

      {/* Subsection 1: STOP - CLOSE - TELL Safety Strategy */}
      <section className="bg-gradient-to-br from-rose-50/95 via-amber-50/95 to-teal-50/95 border-2 border-rose-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="w-12 h-12 rounded-2xl bg-rose-600 text-white inline-flex items-center justify-center shrink-0 shadow-sm">
            <MessageCircleWarning className="w-6 h-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 mb-1.5">
              {sct.heading}
            </h2>
            <p className="text-base text-slate-800 max-w-3xl leading-relaxed">{sct.intro}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sct.steps.map((step) => {
            const style = STOP_CLOSE_TELL_STYLES[step.id];
            return (
              <div
                key={step.id}
                className={`${style.card} border-2 rounded-2xl p-5 flex flex-col justify-between gap-3 shadow-sm`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-11 h-11 rounded-xl inline-flex items-center justify-center shrink-0 shadow-sm ${style.badge}`}
                    >
                      {renderStopStepIcon(step.id)}
                    </span>
                    <div>
                      <div className="text-xs font-extrabold tracking-wide text-slate-700">
                        {step.badge}
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-slate-900">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-900 leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-900/10 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-slate-950">{sct.exampleLabel}: </span>
                  <span>{step.example}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-sky-100/85 border-2 border-sky-300 rounded-2xl p-5 space-y-3.5">
          <div className="text-xs font-extrabold text-indigo-800">{sct.practiceTitle}</div>
          <h3 className="font-display text-lg font-extrabold text-slate-900 leading-snug">
            {sct.practicePrompt}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {sct.practiceOptions.map((option, idx) => {
              const isSelected = stopPracticeAnswer === idx;
              const isRight = idx === sct.practiceCorrectIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStopPracticeAnswer(idx)}
                  aria-pressed={isSelected}
                  className={`text-left p-3.5 rounded-xl border-2 text-sm font-semibold transition-all ${
                    isSelected
                      ? isRight
                        ? 'bg-teal-100 border-teal-600 text-teal-950'
                        : 'bg-amber-100 border-amber-600 text-amber-950'
                      : 'bg-indigo-50/85 border-indigo-200 hover:border-indigo-500 text-slate-900'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {stopPracticeAnswer !== null && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl p-4 border-2 flex items-start gap-2.5 text-sm sm:text-base font-medium ${
                stopPracticeRight
                  ? 'bg-teal-100 border-teal-500 text-teal-950'
                  : 'bg-amber-100 border-amber-500 text-amber-950'
              }`}
            >
              {stopPracticeRight ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <p>
                {stopPracticeRight
                  ? sct.practiceFeedbackCorrect
                  : sct.practiceFeedbackTryAgain}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Scenario step selector */}
      <div className="space-y-6">
        <div
          className="flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label={t.cyberbullying.scenarioLabel}
        >
          {scenarios.map((scenario, idx) => {
            const isCurrent = idx === currentIndex;
            const isDone = completedScenarios.has(scenario.id);
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setCurrentIndex(idx)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border-2 transition-colors ${
                  isCurrent
                    ? 'bg-indigo-700 border-indigo-800 text-white shadow-sm'
                    : isDone
                    ? 'bg-teal-100/95 text-teal-950 border-teal-400 hover:bg-teal-200'
                    : 'bg-sky-50/95 text-slate-800 border-sky-200 hover:bg-sky-100'
                }`}
              >
                <span className="tabular-nums">
                  {t.cyberbullying.scenarioLabel} {idx + 1}
                </span>
                {isDone && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {/* Active scenario card */}
        <section className="bg-gradient-to-br from-sky-50/95 via-teal-50/95 to-amber-50/95 border-2 border-sky-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="text-sm font-extrabold text-indigo-700 mb-1 tabular-nums">
              {t.cyberbullying.scenarioLabel} {currentIndex + 1} {t.cyberbullying.ofLabel}{' '}
              {scenarios.length}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
              {activeScenario.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-900 leading-relaxed bg-amber-100/80 border-2 border-amber-300 rounded-2xl p-5 font-medium">
              {activeScenario.situation}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-extrabold text-slate-800">
              {t.cyberbullying.chooseLabel}
            </div>
            <div className="grid grid-cols-1 gap-3">
              {activeScenario.choices.map((choice) => {
                const isSelected = chosenId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelectChoice(choice.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-start gap-3.5 ${
                      isSelected
                        ? choice.isRecommended
                          ? 'bg-teal-100 border-teal-600 text-slate-950 shadow-sm'
                          : 'bg-amber-100 border-amber-600 text-slate-950 shadow-sm'
                        : 'bg-indigo-50/85 border-indigo-200 hover:border-indigo-500 hover:bg-indigo-100/80 text-slate-900'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl text-xs font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? choice.isRecommended
                            ? 'bg-teal-700 text-white'
                            : 'bg-amber-600 text-white'
                          : 'bg-indigo-600 text-white'
                      }`}
                    >
                      {choice.id.toUpperCase()}
                    </span>
                    <span className="text-base font-semibold leading-relaxed">{choice.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {chosenChoice && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-2xl p-5 border-2 ${
                chosenChoice.isRecommended
                  ? 'bg-teal-100 border-teal-500 text-teal-950'
                  : 'bg-amber-100 border-amber-500 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-extrabold text-base mb-1.5">
                <HeartHandshake className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {chosenChoice.isRecommended
                    ? t.cyberbullying.helpfulNote
                    : t.cyberbullying.gentleNote}
                </span>
              </div>
              <p className="text-base leading-relaxed font-medium">{chosenChoice.feedback}</p>
            </div>
          )}

          <div className="pt-4 border-t-2 border-sky-200/80 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-indigo-300 bg-indigo-50 text-indigo-950 font-bold text-sm disabled:opacity-40 hover:bg-indigo-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.cyberbullying.prevScenario}</span>
            </button>

            {currentIndex < scenarios.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(scenarios.length - 1, i + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 text-white font-bold text-sm hover:bg-indigo-800 transition-colors shadow-sm"
              >
                <span>{t.cyberbullying.nextScenario}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCurrentIndex(0)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 text-white font-bold text-sm hover:bg-teal-800 transition-colors shadow-sm"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.cyberbullying.reviewAgain}</span>
              </button>
            )}
          </div>
        </section>

        {allCompleted && (
          <div className="bg-gradient-to-r from-teal-100 to-emerald-100 border-2 border-teal-400 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-display text-xl font-extrabold text-teal-950 mb-2">
              {t.cyberbullying.completedTitle}
            </h3>
            <p className="text-base text-teal-900 leading-relaxed font-medium">
              {t.cyberbullying.completedBody}
            </p>
          </div>
        )}
      </div>

      {/* Subsection 2: Online Gaming & Making Friends Safely */}
      <section className="bg-gradient-to-br from-indigo-100/95 via-sky-50/95 to-emerald-100/95 border-2 border-indigo-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-7">
        <div className="flex items-start gap-3.5">
          <span className="w-12 h-12 rounded-2xl bg-indigo-700 text-white inline-flex items-center justify-center shrink-0 shadow-sm">
            <Gamepad2 className="w-6 h-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 mb-1.5">
              {gf.heading}
            </h2>
            <p className="text-base text-slate-800 max-w-3xl leading-relaxed">{gf.intro}</p>
          </div>
        </div>

        {/* Gaming rules */}
        <div className="space-y-3">
          <h3 className="font-display text-xl font-extrabold text-slate-900">
            {gf.gamingHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {gf.gamingRules.map((rule) => (
              <div
                key={rule.id}
                className="bg-sky-100/90 border-2 border-sky-300 rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="w-10 h-10 rounded-xl bg-indigo-700 text-white inline-flex items-center justify-center shadow-sm">
                    {renderGamingRuleIcon(rule.icon)}
                  </span>
                  <h4 className="font-display text-base font-extrabold text-slate-900 leading-snug">
                    {rule.title}
                  </h4>
                  <p className="text-sm text-slate-800 leading-relaxed">{rule.description}</p>
                </div>
                <div className="pt-2.5 border-t border-sky-300/70 text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-slate-950">{gf.exampleLabel}: </span>
                  <span>{rule.example}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Making friends rules */}
        <div className="space-y-3">
          <h3 className="font-display text-xl font-extrabold text-slate-900">
            {gf.friendsHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {gf.friendsRules.map((rule) => (
              <div
                key={rule.id}
                className="bg-teal-100/90 border-2 border-teal-300 rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="w-10 h-10 rounded-xl bg-teal-700 text-white inline-flex items-center justify-center shadow-sm">
                    {renderFriendsRuleIcon(rule.icon)}
                  </span>
                  <h4 className="font-display text-base font-extrabold text-slate-900 leading-snug">
                    {rule.title}
                  </h4>
                  <p className="text-sm text-slate-800 leading-relaxed">{rule.description}</p>
                </div>
                <div className="pt-2.5 border-t border-teal-300/70 text-xs text-slate-800 leading-relaxed">
                  <span className="font-extrabold text-slate-950">{gf.exampleLabel}: </span>
                  <span>{rule.example}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive What Would You Do scenario cards for gaming & online friends */}
        <div className="space-y-4">
          <h3 className="font-display text-xl font-extrabold text-slate-900">
            {gf.miniScenariosHeading}
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {gf.miniScenarios.map((scenario) => {
              const selectedId = miniScenarioChoice[scenario.id];
              const picked = scenario.choices.find((c) => c.id === selectedId);
              return (
                <div
                  key={scenario.id}
                  className="bg-amber-50/95 border-2 border-amber-300 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-3">
                    <h4 className="font-display text-lg font-extrabold text-slate-900">
                      {scenario.title}
                    </h4>
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium bg-amber-100/75 border border-amber-300 rounded-xl p-3.5">
                      {scenario.situation}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {scenario.choices.map((choice) => {
                        const isSelected = selectedId === choice.id;
                        return (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() =>
                              setMiniScenarioChoice((prev) => ({
                                ...prev,
                                [scenario.id]: choice.id,
                              }))
                            }
                            aria-pressed={isSelected}
                            className={`text-left p-3 rounded-xl border-2 text-sm font-semibold transition-all flex items-start gap-2.5 ${
                              isSelected
                                ? choice.isRecommended
                                  ? 'bg-teal-100 border-teal-600 text-teal-950'
                                  : 'bg-amber-100 border-amber-600 text-amber-950'
                                : 'bg-indigo-50/85 border-indigo-200 hover:border-indigo-500 text-slate-900'
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-lg text-xs font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5 ${
                                isSelected
                                  ? choice.isRecommended
                                    ? 'bg-teal-700 text-white'
                                    : 'bg-amber-600 text-white'
                                  : 'bg-indigo-600 text-white'
                              }`}
                            >
                              {choice.id.toUpperCase()}
                            </span>
                            <span className="leading-snug">{choice.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {picked && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-xl p-3.5 border-2 text-sm font-medium ${
                        picked.isRecommended
                          ? 'bg-teal-100 border-teal-500 text-teal-950'
                          : 'bg-amber-100 border-amber-500 text-amber-950'
                      }`}
                    >
                      <div className="font-extrabold mb-1">
                        {picked.isRecommended
                          ? t.cyberbullying.helpfulNote
                          : t.cyberbullying.gentleNote}
                      </div>
                      <p className="leading-relaxed">{picked.feedback}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

