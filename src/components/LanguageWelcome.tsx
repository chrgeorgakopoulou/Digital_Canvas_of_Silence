import React from 'react';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from '../data/translations';
import {
  ERASMUS_COFUND_LOGO_SRC,
  PROJECT_CODE,
  PROJECT_FULL_TITLE,
  PROJECT_LOGO_SRC,
} from '../data/branding';
import { LanguageCode } from '../types/app';
import { Globe, ShieldCheck } from 'lucide-react';
import { PlayfulBackdrop } from './PlayfulBackdrop';
import { SafeIllustration } from './SafeIllustration';

interface LanguageWelcomeProps {
  onSelectLanguage: (code: LanguageCode) => void;
}

const BUTTON_THEMES: Record<LanguageCode, string> = {
  el: 'bg-sky-100/95 hover:bg-sky-200 border-sky-400 hover:border-sky-600 text-sky-950',
  'pt-PT': 'bg-teal-100/95 hover:bg-teal-200 border-teal-400 hover:border-teal-600 text-teal-950',
  pl: 'bg-rose-100/95 hover:bg-rose-200 border-rose-400 hover:border-rose-600 text-rose-950',
  tr: 'bg-amber-100/95 hover:bg-amber-200 border-amber-400 hover:border-amber-600 text-amber-950',
  en: 'bg-violet-100/95 hover:bg-violet-200 border-violet-400 hover:border-violet-600 text-violet-950',
};

export const LanguageWelcome: React.FC<LanguageWelcomeProps> = ({ onSelectLanguage }) => {
  return (
    <div className="relative min-h-screen text-slate-900 flex flex-col justify-center py-8 px-4 sm:px-8">
      <PlayfulBackdrop />

      <div className="max-w-5xl mx-auto w-full bg-gradient-to-br from-indigo-50/95 via-sky-50/95 to-amber-50/95 backdrop-blur-md border-2 border-indigo-200 rounded-3xl p-6 sm:p-10 shadow-lg space-y-7">
        {/* Top-most official SilentArt title + SILENTART logo */}
        <div className="flex items-center gap-4 bg-white/95 border-2 border-sky-300 rounded-2xl p-3.5 shadow-sm">
          <img
            src={PROJECT_LOGO_SRC}
            alt="SILENTART"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-sky-300 shadow-sm shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-extrabold text-indigo-950 leading-snug">
              {PROJECT_FULL_TITLE}
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-bold text-slate-700 tabular-nums mt-1">
              <span className="inline-flex items-center gap-1 text-indigo-800">
                <Globe className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                Erasmus+ SILENT
              </span>
              <span>·</span>
              <span>{PROJECT_CODE}</span>
            </div>
          </div>
        </div>

        {/* Visual preview strip of illustrations */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-hidden="true">
          <div className="h-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-sky-300 shadow-sm">
            <SafeIllustration illustration="hero-canvas" alt="" />
          </div>
          <div className="h-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-teal-300 shadow-sm">
            <SafeIllustration illustration="cyberbullying-support" alt="" />
          </div>
          <div className="h-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-sm">
            <SafeIllustration illustration="quiz-adventure" alt="" />
          </div>
          <div className="h-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-violet-300 shadow-sm">
            <SafeIllustration illustration="resources-library" alt="" />
          </div>
        </div>

        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            AI-motions: The Digital Canvas of Silence
          </h1>

          <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed max-w-4xl">
            {LANGUAGE_OPTIONS.map((opt) => TRANSLATIONS[opt.code].welcome.heading).join(' · ')}
          </p>
        </div>

        <div
          className="flex flex-wrap justify-center gap-4"
          role="group"
          aria-label="Language selection"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const bundle = TRANSLATIONS[option.code];
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => onSelectLanguage(option.code)}
                className={`group text-left border-2 rounded-2xl p-5 sm:p-6 transition-all duration-150 shadow-sm hover:shadow-md min-h-[108px] w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] flex flex-col justify-between ${BUTTON_THEMES[option.code]}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-2xl font-extrabold">
                    {option.nativeName}
                  </span>
                  <span className="text-3xl select-none" aria-hidden="true">
                    {option.flag}
                  </span>
                </div>
                <span className="text-sm font-semibold opacity-90 mt-3">
                  {bundle.welcome.chooseCue}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t-2 border-indigo-200/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-700 font-medium">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              {LANGUAGE_OPTIONS.map((opt) => TRANSLATIONS[opt.code].welcome.privacyNote).join(' · ')}
            </p>
          </div>

          <div className="bg-white/95 border-2 border-indigo-200 rounded-2xl px-4 py-2 shadow-sm shrink-0 flex items-center justify-center">
            <img
              src={ERASMUS_COFUND_LOGO_SRC}
              alt="Co-funded by the Erasmus+ Programme of the European Union"
              className="h-24 sm:h-28 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
