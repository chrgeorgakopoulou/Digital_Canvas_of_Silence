import React, { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Eye,
  Heart,
  Image as ImageIcon,
  Lightbulb,
  Newspaper,
  PauseCircle,
  RotateCcw,
  SearchCheck,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { TranslationBundle } from '../types/app';
import { SafeIllustration } from './SafeIllustration';

interface HumanFeelingsAiViewProps {
  t: TranslationBundle;
}

const AI_CARD_TINTS = [
  'bg-amber-100/95 border-amber-300 hover:border-amber-600',
  'bg-rose-100/95 border-rose-300 hover:border-rose-600',
  'bg-sky-100/95 border-sky-300 hover:border-sky-600',
  'bg-violet-100/95 border-violet-300 hover:border-violet-600',
];

function renderClueIcon(icon: 'pause' | 'compare' | 'adult'): React.ReactNode {
  switch (icon) {
    case 'pause':
      return <PauseCircle className="w-5 h-5" aria-hidden="true" />;
    case 'compare':
      return <SearchCheck className="w-5 h-5" aria-hidden="true" />;
    case 'adult':
      return <UserCheck className="w-5 h-5" aria-hidden="true" />;
  }
}

export const HumanFeelingsAiView: React.FC<HumanFeelingsAiViewProps> = ({ t }) => {
  const [openCards, setOpenCards] = useState<Set<string>>(() => new Set());
  const [fakeNewsAnswers, setFakeNewsAnswers] = useState<Record<string, 'trust' | 'check'>>({});

  const toggleCard = (id: string) => {
    setOpenCards((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const fakeNews = t.aiFeelings.fakeNewsCheck;

  return (
    <div className="space-y-10">
      {/* Intro + 3 core concepts */}
      <section className="bg-gradient-to-br from-amber-100/95 via-rose-50/95 to-indigo-100/95 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              {t.aiFeelings.heading}
            </h1>
            <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
              {t.aiFeelings.intro}
            </p>
          </div>
          <div className="lg:col-span-5 h-52 sm:h-60 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-sm">
            <SafeIllustration
              illustration="topic-ai-feelings"
              alt={t.aiFeelings.heading}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="bg-rose-100/90 border-2 border-rose-300 rounded-2xl p-5">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-rose-600 text-white mb-3 shadow-sm">
              <Heart className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-2">
              {t.aiFeelings.pillars.humanTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {t.aiFeelings.pillars.humanDesc}
            </p>
          </div>

          <div className="bg-sky-100/90 border-2 border-sky-300 rounded-2xl p-5">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-600 text-white mb-3 shadow-sm">
              <ImageIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-2">
              {t.aiFeelings.pillars.digitalTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {t.aiFeelings.pillars.digitalDesc}
            </p>
          </div>

          <div className="bg-indigo-100/90 border-2 border-indigo-300 rounded-2xl p-5">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white mb-3 shadow-sm">
              <Cpu className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-2">
              {t.aiFeelings.pillars.aiTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {t.aiFeelings.pillars.aiDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive image flip cards */}
      <section className="space-y-5">
        <div className="bg-violet-100/90 border-2 border-violet-300 rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-2xl font-extrabold text-slate-900 mb-1">
            {t.aiFeelings.cardsHeading}
          </h2>
          <p className="text-base text-slate-800">{t.aiFeelings.cardsIntro}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.aiFeelings.cards.map((card, idx) => {
            const isOpen = openCards.has(card.id);
            const cardTint = AI_CARD_TINTS[idx % AI_CARD_TINTS.length];
            return (
              <div key={card.id} className="flip-perspective min-h-[410px]">
                <div className={`flip-inner min-h-[410px] ${isOpen ? 'is-flipped' : ''}`}>
                  {/* Front */}
                  <div
                    aria-hidden={isOpen}
                    className={`flip-face flip-face-front absolute inset-0 border-2 rounded-3xl overflow-hidden shadow-sm flex flex-col ${cardTint}`}
                  >
                    <button
                      type="button"
                      tabIndex={isOpen ? -1 : 0}
                      onClick={() => toggleCard(card.id)}
                      aria-expanded={isOpen}
                      aria-label={`${card.title} — ${t.aiFeelings.clickToReveal}`}
                      className="w-full h-full text-left flex flex-col focus-visible:ring-2 focus-visible:ring-indigo-700 rounded-3xl"
                    >
                      <div className="h-48 w-full bg-indigo-100 overflow-hidden shrink-0">
                        <SafeIllustration illustration={card.illustration} alt={card.altText} />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                        <h3 className="font-display text-lg font-extrabold text-slate-900 leading-snug">
                          {card.title}
                        </h3>
                        <span className="inline-flex items-center gap-2 text-sm font-extrabold text-indigo-800">
                          <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t.aiFeelings.clickToReveal}</span>
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Back */}
                  <div
                    aria-hidden={!isOpen}
                    className="flip-face flip-face-back absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-slate-50 border-2 border-amber-300/60 rounded-3xl p-5 shadow-md flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3 overflow-y-auto pr-1">
                      <h3 className="font-display text-lg font-extrabold text-amber-300 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-100 leading-relaxed">{card.explanation}</p>
                      <div className="pt-2 border-t border-indigo-800">
                        <div className="text-xs font-bold text-teal-300 mb-0.5">
                          {t.aiFeelings.takeawayLabel}
                        </div>
                        <p className="text-sm font-semibold text-white leading-relaxed">
                          {card.takeaway}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => toggleCard(card.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-300 text-slate-950 hover:bg-amber-200 text-sm font-extrabold transition-colors shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>{t.aiFeelings.backToImage}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Subsection: Fake News & Checking Information */}
      <section className="bg-gradient-to-br from-sky-100/95 via-amber-50/95 to-rose-100/95 border-2 border-sky-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="w-12 h-12 rounded-2xl bg-sky-700 text-white inline-flex items-center justify-center shrink-0 shadow-sm">
            <Newspaper className="w-6 h-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 mb-1.5">
              {fakeNews.heading}
            </h2>
            <p className="text-base text-slate-800 max-w-3xl leading-relaxed">{fakeNews.intro}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fakeNews.clues.map((clue) => (
            <div
              key={clue.id}
              className="bg-sky-50/95 border-2 border-sky-300 rounded-2xl p-4 space-y-2"
            >
              <span className="w-10 h-10 rounded-xl bg-indigo-700 text-white inline-flex items-center justify-center shadow-sm">
                {renderClueIcon(clue.icon)}
              </span>
              <h3 className="font-display text-base font-extrabold text-slate-900 leading-snug">
                {clue.title}
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">{clue.description}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {fakeNews.challengeHeading}
            </h3>
            <p className="text-sm sm:text-base text-slate-800">{fakeNews.challengeIntro}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {fakeNews.items.map((item) => {
              const picked = fakeNewsAnswers[item.id];
              const isCorrect =
                picked !== undefined &&
                ((picked === 'check' && item.shouldDoubleCheck) ||
                  (picked === 'trust' && !item.shouldDoubleCheck));
              return (
                <div
                  key={item.id}
                  className="bg-amber-50/95 border-2 border-amber-300 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-2.5">
                    <div className="text-xs font-extrabold text-indigo-800">{item.sourceHint}</div>
                    <p className="font-display text-base font-extrabold text-slate-900 leading-snug">
                      {item.claim}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setFakeNewsAnswers((prev) => ({ ...prev, [item.id]: 'trust' }))
                        }
                        aria-pressed={picked === 'trust'}
                        className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                          picked === 'trust'
                            ? 'bg-indigo-700 border-indigo-900 text-white'
                            : 'bg-sky-50 border-sky-300 text-slate-900 hover:bg-sky-100'
                        }`}
                      >
                        {fakeNews.trustButtonLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFakeNewsAnswers((prev) => ({ ...prev, [item.id]: 'check' }))
                        }
                        aria-pressed={picked === 'check'}
                        className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                          picked === 'check'
                            ? 'bg-indigo-700 border-indigo-900 text-white'
                            : 'bg-amber-100 border-amber-300 text-slate-900 hover:bg-amber-200'
                        }`}
                      >
                        {fakeNews.checkButtonLabel}
                      </button>
                    </div>

                    {picked && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`rounded-xl p-3 border-2 text-xs sm:text-sm font-medium ${
                          isCorrect
                            ? 'bg-teal-100 border-teal-500 text-teal-950'
                            : 'bg-amber-100 border-amber-500 text-amber-950'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-extrabold mb-1">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                          )}
                          <span>{isCorrect ? fakeNews.correctTag : fakeNews.hintTag}</span>
                        </div>
                        <p className="leading-relaxed">{item.feedback}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5 Safe & Ethical AI Tips */}
      <section className="bg-gradient-to-br from-indigo-900 via-sky-900 to-teal-900 text-slate-50 border-2 border-amber-300/60 rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex items-center gap-3 mb-2">
          <ShieldCheck className="w-7 h-7 text-amber-300 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-2xl font-extrabold text-white">
            {t.aiFeelings.tipsHeading}
          </h2>
        </div>
        <p className="text-sky-100 text-base mb-6 max-w-3xl">{t.aiFeelings.tipsIntro}</p>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.aiFeelings.tips.map((tip, index) => (
            <li
              key={index}
              className="bg-indigo-950/60 border-2 border-sky-400/35 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5"
            >
              <span className="w-8 h-8 rounded-xl bg-amber-300 text-slate-950 font-display font-extrabold text-sm inline-flex items-center justify-center shrink-0 tabular-nums">
                {index + 1}
              </span>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">{tip}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

