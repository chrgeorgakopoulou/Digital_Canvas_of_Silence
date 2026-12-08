import React from 'react';
import {
  Camera,
  Check,
  Gamepad2,
  Hand,
  HeartHandshake,
  Lock,
  MessageCircleHeart,
  RotateCcw,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { PromiseAction, TranslationBundle } from '../types/app';
import { SafeIllustration } from './SafeIllustration';

interface KindnessPromiseViewProps {
  t: TranslationBundle;
  selectedActions: string[];
  onToggleAction: (actionId: string) => void;
  onReset: () => void;
}

const STICKER_TINTS = [
  { card: 'bg-sky-100/95 border-sky-300 hover:border-sky-600', icon: 'bg-sky-600 text-white' },
  { card: 'bg-teal-100/95 border-teal-300 hover:border-teal-600', icon: 'bg-teal-600 text-white' },
  { card: 'bg-amber-100/95 border-amber-300 hover:border-amber-600', icon: 'bg-amber-500 text-slate-950' },
  { card: 'bg-rose-100/95 border-rose-300 hover:border-rose-600', icon: 'bg-rose-500 text-white' },
  { card: 'bg-violet-100/95 border-violet-300 hover:border-violet-600', icon: 'bg-violet-600 text-white' },
  { card: 'bg-indigo-100/95 border-indigo-300 hover:border-indigo-600', icon: 'bg-indigo-600 text-white' },
  { card: 'bg-emerald-100/95 border-emerald-300 hover:border-emerald-600', icon: 'bg-emerald-600 text-white' },
  { card: 'bg-cyan-100/95 border-cyan-300 hover:border-cyan-600', icon: 'bg-cyan-600 text-white' },
];

function renderActionIcon(icon: PromiseAction['icon']): React.ReactNode {
  switch (icon) {
    case 'think':
      return <MessageCircleHeart className="w-5 h-5" aria-hidden="true" />;
    case 'include':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'ask':
      return <Camera className="w-5 h-5" aria-hidden="true" />;
    case 'adult':
      return <HeartHandshake className="w-5 h-5" aria-hidden="true" />;
    case 'privacy':
      return <Lock className="w-5 h-5" aria-hidden="true" />;
    case 'honesty':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    case 'kind':
      return <ShieldCheck className="w-5 h-5" aria-hidden="true" />;
    case 'check':
      return <SearchCheck className="w-5 h-5" aria-hidden="true" />;
    case 'stopCloseTell':
      return <Hand className="w-5 h-5" aria-hidden="true" />;
    case 'gaming':
      return <Gamepad2 className="w-5 h-5" aria-hidden="true" />;
  }
}

export const KindnessPromiseView: React.FC<KindnessPromiseViewProps> = ({
  t,
  selectedActions,
  onToggleAction,
  onReset,
}) => {
  const pickedItems = t.promise.actions.filter((a) => selectedActions.includes(a.id));
  const isComplete = pickedItems.length === 3;

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-rose-100/95 via-amber-100/95 to-teal-100/95 border-2 border-rose-300 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.promise.heading}
            </h1>
            <p className="text-base sm:text-lg text-slate-800 max-w-3xl leading-relaxed">
              {t.promise.intro}
            </p>
            <div className="bg-teal-200/75 border-2 border-teal-400 rounded-2xl p-4 flex items-start gap-3 text-sm sm:text-base text-teal-950 font-medium">
              <Lock className="w-5 h-5 text-teal-800 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{t.promise.privacyBanner}</p>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="h-36 sm:h-40 rounded-2xl overflow-hidden border-2 border-rose-300 shadow-sm">
              <SafeIllustration illustration="topic-kindness" alt={t.promise.heading} />
            </div>
            <div className="h-36 sm:h-40 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-sm">
              <SafeIllustration illustration="cyberbullying-support" alt={t.promise.heading} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Selectable action stickers */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm font-extrabold text-indigo-950 tabular-nums">
              {t.promise.selectedCountLabel}: {selectedActions.length} {t.promise.ofThree}
            </div>
            {selectedActions.length > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-amber-400 bg-amber-100 text-amber-950 text-sm font-bold hover:bg-amber-200 transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.promise.resetButton}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {t.promise.actions.map((action, index) => {
              const isSelected = selectedActions.includes(action.id);
              const isLockedOut = !isSelected && selectedActions.length >= 3;
              const palette = STICKER_TINTS[index % STICKER_TINTS.length];

              return (
                <button
                  key={action.id}
                  type="button"
                  disabled={isLockedOut}
                  onClick={() => onToggleAction(action.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-indigo-100 border-indigo-700 text-slate-950 shadow-md'
                      : isLockedOut
                      ? 'bg-indigo-50/45 border-indigo-200/60 text-slate-500 cursor-not-allowed'
                      : `${palette.card} text-slate-900 shadow-sm`
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-indigo-700 text-white' : palette.icon
                    }`}
                  >
                    {isSelected ? (
                      <Check className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      renderActionIcon(action.icon)
                    )}
                  </span>
                  <span className="text-sm sm:text-base font-bold leading-snug">
                    {action.text}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Personalized promise card */}
        <section
          aria-live="polite"
          className={`lg:col-span-5 rounded-3xl p-6 sm:p-8 border-2 transition-colors ${
            isComplete
              ? 'bg-gradient-to-br from-indigo-900 via-sky-900 to-teal-800 text-white border-amber-300 shadow-lg'
              : 'bg-gradient-to-br from-amber-50/95 via-rose-50/95 to-sky-50/95 text-slate-900 border-dashed border-amber-400 shadow-sm'
          }`}
        >
          <h2 className="font-display text-xl sm:text-2xl font-extrabold mb-3">
            {t.promise.previewHeading}
          </h2>

          {pickedItems.length === 0 ? (
            <p className="text-base text-slate-800 leading-relaxed py-6 font-medium">
              {t.promise.previewEmpty}
            </p>
          ) : (
            <div className="space-y-5">
              <p
                className={`text-sm sm:text-base leading-relaxed font-medium ${
                  isComplete ? 'text-sky-100' : 'text-slate-800'
                }`}
              >
                {t.promise.previewLead}
              </p>

              <ul className="space-y-3">
                {pickedItems.map((item, idx) => (
                  <li
                    key={item.id}
                    className={`p-3.5 rounded-2xl flex items-start gap-3 ${
                      isComplete
                        ? 'bg-indigo-950/60 border border-sky-400/50 text-white'
                        : 'bg-amber-100/80 border-2 border-amber-300 text-slate-950'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                        isComplete ? 'bg-amber-300 text-slate-950' : 'bg-indigo-700 text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-bold leading-snug">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              {isComplete && (
                <div className="pt-4 border-t border-sky-400/40 space-y-2">
                  <p className="text-sm font-bold text-amber-300">{t.promise.completedNote}</p>
                  <p className="text-xs text-sky-100">{t.promise.previewFooter}</p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
