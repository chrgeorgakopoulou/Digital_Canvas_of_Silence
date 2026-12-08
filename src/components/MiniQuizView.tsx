import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { QuizDifficulty, TranslationBundle } from '../types/app';
import { SafeIllustration } from './SafeIllustration';

interface MiniQuizViewProps {
  t: TranslationBundle;
  quizAnswers: Record<string, number>;
  onAnswerQuestion: (questionId: string, optionIndex: number) => void;
  onResetQuiz: () => void;
}

const DIFFICULTY_ACCENTS: Record<QuizDifficulty, string> = {
  level1: 'text-teal-800',
  level2: 'text-indigo-800',
  level3: 'text-violet-800',
};

const LEVEL_CARD_TINTS: Record<QuizDifficulty, string> = {
  level1: 'from-sky-50/95 via-teal-50/95 to-indigo-50/95 border-teal-300',
  level2: 'from-indigo-50/95 via-sky-50/95 to-amber-50/95 border-indigo-300',
  level3: 'from-violet-50/95 via-rose-50/95 to-amber-50/95 border-violet-300',
};

export const MiniQuizView: React.FC<MiniQuizViewProps> = ({
  t,
  quizAnswers,
  onAnswerQuestion,
  onResetQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const questions = t.quiz.questions;
  const currentQuestion = questions[currentIndex];
  const chosenOption = quizAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;
  const isCorrect = chosenOption === currentQuestion.correctIndex;

  const handleTryAgain = () => {
    onResetQuiz();
    setCurrentIndex(0);
    setShowSummary(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-violet-100/95 via-sky-100/95 to-amber-100/95 border-2 border-violet-300 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.quiz.heading}
            </h1>
            <p className="text-base sm:text-lg text-slate-800 max-w-3xl leading-relaxed">
              {t.quiz.intro}
            </p>
          </div>
          <div className="lg:col-span-5 h-52 sm:h-60 rounded-2xl overflow-hidden border-2 border-violet-300 shadow-sm">
            <SafeIllustration illustration="quiz-adventure" alt={t.quiz.heading} />
          </div>
        </div>
      </div>

      {!showSummary ? (
        <section
          className={`bg-gradient-to-br ${LEVEL_CARD_TINTS[currentQuestion.difficulty]} border-2 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 transition-colors`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-indigo-800 tabular-nums">
                {t.quiz.questionLabel} {currentIndex + 1} {t.quiz.ofLabel} {questions.length}
              </div>
              <div className={`text-xs sm:text-sm font-bold ${DIFFICULTY_ACCENTS[currentQuestion.difficulty]}`}>
                <span>{t.quiz.difficultyLabels[currentQuestion.difficulty]}</span>
                <span className="mx-1.5 text-slate-400" aria-hidden="true">·</span>
                <span className="text-slate-700">{t.quiz.topicLabels[currentQuestion.topic]}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t.quiz.questionLabel}>
              {questions.map((q, idx) => {
                const answered = quizAnswers[q.id] !== undefined;
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`${t.quiz.questionLabel} ${idx + 1}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`h-3 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-indigo-700 ${
                      isCurrent
                        ? 'w-8 bg-indigo-700'
                        : answered
                        ? 'w-3 bg-teal-600 hover:bg-teal-700'
                        : 'w-3 bg-indigo-200 hover:bg-indigo-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((optionText, idx) => {
              const isSelected = chosenOption === idx;
              const isRightOption = idx === currentQuestion.correctIndex;

              let buttonClass =
                'bg-violet-50/90 border-violet-200 hover:border-indigo-500 hover:bg-indigo-100/80 text-slate-900';
              let badgeClass = 'bg-indigo-600 text-white';

              if (hasAnsweredCurrent) {
                if (isSelected && isRightOption) {
                  buttonClass = 'bg-teal-100 border-teal-600 text-teal-950 shadow-sm';
                  badgeClass = 'bg-teal-700 text-white';
                } else if (isSelected && !isRightOption) {
                  buttonClass = 'bg-amber-100 border-amber-600 text-amber-950 shadow-sm';
                  badgeClass = 'bg-amber-600 text-white';
                } else if (isRightOption) {
                  buttonClass = 'bg-teal-100/60 border-teal-400 text-slate-950';
                  badgeClass = 'bg-teal-700 text-white';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onAnswerQuestion(currentQuestion.id, idx)}
                  aria-pressed={isSelected}
                  className={`text-left p-4 sm:p-5 rounded-2xl border-2 transition-all flex items-start gap-3.5 ${buttonClass}`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl font-display font-extrabold text-xs inline-flex items-center justify-center shrink-0 mt-0.5 ${badgeClass}`}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-base font-semibold leading-relaxed">{optionText}</span>
                </button>
              );
            })}
          </div>

          {hasAnsweredCurrent && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-2xl p-5 border-2 ${
                isCorrect
                  ? 'bg-teal-100 border-teal-500 text-teal-950'
                  : 'bg-amber-100 border-amber-500 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-extrabold text-base mb-1.5">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                ) : (
                  <Lightbulb className="w-5 h-5 shrink-0" aria-hidden="true" />
                )}
                <span>{isCorrect ? t.quiz.correctTag : t.quiz.reflectionTag}</span>
              </div>
              <p className="text-base font-bold mb-1.5">
                {isCorrect ? currentQuestion.feedbackCorrect : currentQuestion.feedbackTryAgain}
              </p>
              <p className="text-sm sm:text-base leading-relaxed font-medium">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <div className="pt-4 border-t-2 border-indigo-200/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTryAgain}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-indigo-300 bg-indigo-50 text-indigo-950 font-bold text-sm hover:bg-indigo-100 transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.quiz.tryAgain}</span>
              </button>

              {currentIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-sky-300 bg-sky-50 text-slate-900 font-bold text-sm hover:bg-sky-100 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.quiz.previousQuestion}</span>
                </button>
              )}
            </div>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 text-white font-bold text-sm hover:bg-indigo-800 transition-colors shadow-sm"
              >
                <span>{t.quiz.nextQuestion}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSummary(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 text-white font-bold text-sm hover:bg-teal-800 transition-colors shadow-sm"
              >
                <span>{t.quiz.finishQuiz}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      ) : (
        <section className="bg-gradient-to-br from-teal-100/95 via-amber-100/95 to-rose-100/95 border-2 border-teal-400 rounded-3xl p-6 sm:p-10 text-center space-y-5 shadow-sm">
          <div className="inline-flex items-center justify-center gap-3 mx-auto">
            <span className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 inline-flex items-center justify-center shadow-sm">
              <Sparkles className="w-6 h-6" aria-hidden="true" />
            </span>
            <span className="w-16 h-16 rounded-2xl bg-teal-700 text-white inline-flex items-center justify-center shadow-sm">
              <Trophy className="w-9 h-9" aria-hidden="true" />
            </span>
            <span className="w-12 h-12 rounded-2xl bg-indigo-600 text-white inline-flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.quiz.summaryTitle}
          </h2>
          <p className="text-base sm:text-lg text-slate-800 max-w-2xl mx-auto leading-relaxed font-medium">
            {t.quiz.summaryBody}
          </p>
          <div className="inline-block px-5 py-2.5 rounded-2xl bg-teal-200/80 border-2 border-teal-400 text-base font-extrabold text-teal-950 tabular-nums">
            {t.quiz.answeredCountLabel}: {Object.keys(quizAnswers).length} / {questions.length}
          </div>
          <div>
            <button
              type="button"
              onClick={handleTryAgain}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-800 text-white font-bold text-base hover:bg-indigo-900 transition-colors shadow-sm"
            >
              <RotateCcw className="w-5 h-5" aria-hidden="true" />
              <span>{t.quiz.tryAgain}</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
