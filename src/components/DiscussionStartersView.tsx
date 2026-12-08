import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Lightbulb,
  MessageCircleQuestion,
  Users,
} from 'lucide-react';
import { TranslationBundle } from '../types/app';
import { SafeIllustration } from './SafeIllustration';

interface DiscussionStartersViewProps {
  t: TranslationBundle;
}

const PROMPT_CARD_THEMES = [
  {
    cardBg: 'bg-gradient-to-br from-sky-100/95 via-cyan-50/95 to-teal-100/95 border-sky-300',
    numBadge: 'bg-sky-700 text-white',
    questionBg: 'bg-white/75 border-sky-200',
    hintBg: 'bg-teal-50/95 border-teal-300 text-teal-950',
    ctaBtn: 'bg-sky-800 hover:bg-indigo-800 text-white',
  },
  {
    cardBg: 'bg-gradient-to-br from-amber-100/95 via-orange-50/95 to-rose-100/95 border-amber-300',
    numBadge: 'bg-amber-600 text-slate-950',
    questionBg: 'bg-white/75 border-amber-200',
    hintBg: 'bg-orange-50/95 border-orange-300 text-amber-950',
    ctaBtn: 'bg-amber-700 hover:bg-rose-800 text-white',
  },
  {
    cardBg: 'bg-gradient-to-br from-violet-100/95 via-indigo-50/95 to-sky-100/95 border-violet-300',
    numBadge: 'bg-violet-700 text-white',
    questionBg: 'bg-white/75 border-violet-200',
    hintBg: 'bg-indigo-50/95 border-indigo-300 text-indigo-950',
    ctaBtn: 'bg-indigo-800 hover:bg-violet-800 text-white',
  },
  {
    cardBg: 'bg-gradient-to-br from-rose-100/95 via-pink-50/95 to-amber-100/95 border-rose-300',
    numBadge: 'bg-rose-700 text-white',
    questionBg: 'bg-white/75 border-rose-200',
    hintBg: 'bg-rose-50/95 border-rose-300 text-rose-950',
    ctaBtn: 'bg-rose-800 hover:bg-indigo-800 text-white',
  },
];

export const DiscussionStartersView: React.FC<DiscussionStartersViewProps> = ({ t }) => {
  const [expandedHints, setExpandedHints] = useState<Set<string>>(() => new Set());

  const toggleHint = (id: string) => {
    setExpandedHints((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      {/* Intro banner */}
      <section className="bg-gradient-to-br from-indigo-100/95 via-sky-100/95 to-teal-100/95 border-2 border-indigo-300 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="space-y-4">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.discussions.heading}
          </h1>
          <p className="text-base sm:text-lg text-slate-800 max-w-4xl leading-relaxed">
            {t.discussions.intro}
          </p>
          <div className="bg-amber-100/90 border-2 border-amber-300 rounded-2xl p-4 flex items-start gap-3 text-sm sm:text-base text-amber-950 font-medium max-w-4xl">
            <Users className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{t.discussions.classroomNote}</p>
          </div>
        </div>
      </section>

      {/* 4 Discussion Starter Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {t.discussions.items.map((item, idx) => {
          const theme = PROMPT_CARD_THEMES[idx % PROMPT_CARD_THEMES.length];
          const isHintOpen = expandedHints.has(item.id);

          return (
            <article
              key={item.id}
              className={`${theme.cardBg} border-2 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between`}
            >
              <div>
                <div className="h-60 sm:h-64 w-full overflow-hidden border-b-2 border-slate-900/10">
                  <SafeIllustration illustration={item.illustration} alt={item.altText} />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-slate-700">
                    <span>
                      {item.themeTag} · {item.sourceLabel}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-extrabold text-slate-900 leading-snug mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  {/* Discussion Questions */}
                  <div className="space-y-2.5 pt-1">
                    <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                      <MessageCircleQuestion className="w-4 h-4 text-indigo-800 shrink-0" aria-hidden="true" />
                      <span>{t.discussions.questionsHeading}</span>
                    </h3>
                    <ol className="space-y-2">
                      {item.questions.map((question, qIdx) => (
                        <li
                          key={qIdx}
                          className={`${theme.questionBg} border rounded-2xl px-4 py-3 flex items-start gap-3 text-sm sm:text-base font-semibold text-slate-900 leading-snug`}
                        >
                          <span
                            className={`${theme.numBadge} inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-extrabold tabular-nums shrink-0 mt-0.5`}
                          >
                            {qIdx + 1}
                          </span>
                          <span>{question}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Interactive Thinking Hint Disclosure */}
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleHint(item.id)}
                      aria-expanded={isHintOpen}
                      className="inline-flex items-center gap-2 text-sm font-extrabold text-indigo-900 hover:text-indigo-700 py-1.5"
                    >
                      <Lightbulb className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                      <span>{isHintOpen ? t.discussions.hintHide : t.discussions.hintShow}</span>
                      {isHintOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    {isHintOpen && (
                      <div
                        className={`${theme.hintBg} mt-2 border-2 rounded-2xl p-4 text-sm leading-relaxed font-medium`}
                      >
                        {item.thinkingHint}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-4 border-t-2 border-slate-900/10">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.discussions.openLink}: ${item.title} (${t.discussions.opensInNewTab})`}
                  className={`${theme.ctaBtn} w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-colors shadow-sm whitespace-nowrap`}
                >
                  <span>{t.discussions.openLink}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
