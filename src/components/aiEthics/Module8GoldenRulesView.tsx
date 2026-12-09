import React, { useState } from 'react';
import {
  CheckCircle2,
  FlipHorizontal,
  ShieldAlert,
  Sparkles,
  Star,
} from 'lucide-react';
import { AiEthicsLabBundle } from '../../data/aiEthics/types';
import { AiEthicsBannerImage, GoldenRuleIllustration } from './AiEthicsVisuals';

interface Module8GoldenRulesViewProps {
  data: AiEthicsLabBundle['module8'];
  onMarkActive?: () => void;
}

const CARD_GRADIENTS = [
  'from-sky-50 to-indigo-100 border-sky-300',
  'from-teal-50 to-emerald-100 border-teal-300',
  'from-amber-50 to-orange-100 border-amber-300',
  'from-violet-50 to-purple-100 border-violet-300',
  'from-rose-50 to-pink-100 border-rose-300',
];

export const Module8GoldenRulesView: React.FC<Module8GoldenRulesViewProps> = ({ data, onMarkActive }) => {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [miniCheckAnswers, setMiniCheckAnswers] = useState<Record<string, number>>({});

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
    onMarkActive?.();
  };

  return (
    <section aria-labelledby="m8-heading" className="space-y-8">
      <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-teal-600 text-slate-950 rounded-3xl overflow-hidden shadow-sm border-2 border-amber-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <h2 id="m8-heading" className="font-display text-2xl sm:text-3xl font-extrabold mb-2 flex items-center gap-2.5">
              <Star className="w-7 h-7 text-indigo-900 shrink-0" aria-hidden="true" />
              <span>{data.heading}</span>
            </h2>
            <p className="text-slate-900 font-bold text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-amber-950 border-t-2 lg:border-t-0 lg:border-l-2 border-amber-300">
            <AiEthicsBannerImage variant="ambassador-badge" alt={data.heading} fallbackVisual="golden-rules" />
          </div>
        </div>
      </div>

      {/* 13 Illustrated Interactive Flip Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {data.rules.map((rule, idx) => {
          const isFlipped = Boolean(flippedMap[rule.id]);
          const pickedCheck = miniCheckAnswers[rule.id];
          const theme = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];

          return (
            <article
              key={rule.id}
              className={`border-2 rounded-3xl shadow-sm overflow-hidden flex flex-col justify-between transition-all bg-gradient-to-br ${theme}`}
            >
              {!isFlipped ? (
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-indigo-900 text-amber-300 font-display font-extrabold text-lg tabular-nums shadow-sm">
                        {rule.number}
                      </span>
                      {pickedCheck === rule.quickCheckBestIndex && (
                        <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" aria-hidden="true" />
                      )}
                    </div>

                    <GoldenRuleIllustration ruleNumber={rule.number} title={rule.title} />

                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                      {rule.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                      {rule.shortRule}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFlip(rule.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/95 hover:bg-white border-2 border-indigo-400 text-indigo-950 font-extrabold text-sm shadow-sm"
                  >
                    <FlipHorizontal className="w-4 h-4" aria-hidden="true" />
                    <span>{data.flipToRead}</span>
                  </button>
                </div>
              ) : (
                <div className="p-5 bg-white flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-indigo-900 text-amber-300 tabular-nums">
                        #{rule.number}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFlip(rule.id)}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-800 hover:underline"
                      >
                        <FlipHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{data.flipBack}</span>
                      </button>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-2.5 text-xs sm:text-sm">
                      <p className="font-extrabold text-emerald-900 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{data.responsibleLabel}</span>
                      </p>
                      <p className="text-slate-800 mt-0.5">{rule.responsibleExample}</p>
                    </div>

                    <div className="bg-rose-50 border border-rose-300 rounded-xl p-2.5 text-xs sm:text-sm">
                      <p className="font-extrabold text-rose-900 flex items-center gap-1">
                        <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{data.problematicLabel}</span>
                      </p>
                      <p className="text-slate-800 mt-0.5">{rule.problematicExample}</p>
                    </div>

                    <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 space-y-2">
                      <p className="text-xs font-extrabold text-sky-950">
                        {data.quickCheckLabel} {rule.quickCheckQuestion}
                      </p>
                      <div className="grid grid-cols-1 gap-1.5">
                        {rule.quickCheckOptions.map((opt, optIdx) => {
                          const active = pickedCheck === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() => {
                                setMiniCheckAnswers((prev) => ({ ...prev, [rule.id]: optIdx }));
                                onMarkActive?.();
                              }}
                              aria-pressed={active}
                              className={`text-left px-3 py-2 rounded-lg border text-xs font-bold transition-colors ${
                                active
                                  ? optIdx === rule.quickCheckBestIndex
                                    ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                                    : 'bg-amber-100 border-amber-500 text-slate-900'
                                  : 'bg-white border-slate-300 text-slate-800 hover:bg-sky-100'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {pickedCheck !== undefined && (
                        <p className="text-xs font-extrabold text-indigo-900">{rule.quickCheckFeedback}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
