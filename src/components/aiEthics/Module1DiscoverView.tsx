import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import { AiEthicsLabBundle } from '../../data/aiEthics/types';
import { AiEthicsBannerImage, AiEthicsVisual } from './AiEthicsVisuals';

interface Module1DiscoverViewProps {
  data: AiEthicsLabBundle['module1'];
  onMarkActive?: () => void;
}

export const Module1DiscoverView: React.FC<Module1DiscoverViewProps> = ({ data, onMarkActive }) => {
  const [index, setIndex] = useState(0);
  const [selectedByCard, setSelectedByCard] = useState<Record<string, string>>({});

  const current = data.items[index];
  const chosenId = selectedByCard[current.id];
  const chosenOption = current.options.find((opt) => opt.id === chosenId);

  const handleChoose = (optId: string) => {
    setSelectedByCard((prev) => ({ ...prev, [current.id]: optId }));
    onMarkActive?.();
  };

  return (
    <section aria-labelledby="m1-heading" className="space-y-6">
      <div className="bg-gradient-to-r from-sky-600 via-indigo-600 to-violet-600 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-sky-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h2 id="m1-heading" className="font-display text-2xl sm:text-3xl font-extrabold">
                {data.heading}
              </h2>
              <span className="bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm px-3 py-1 rounded-xl tabular-nums">
                {data.scenarioCounterLabel} {index + 1} / {data.items.length}
              </span>
            </div>
            <p className="text-sky-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-indigo-900 border-t-2 lg:border-t-0 lg:border-l-2 border-sky-300/60">
            <AiEthicsBannerImage variant="discover-detective" alt={data.heading} fallbackVisual="discover-confident" />
          </div>
        </div>
      </div>

      {/* Quick step selector buttons */}
      <div className="flex flex-wrap gap-2">
        {data.items.map((item, i) => {
          const isCurrent = i === index;
          const isDone = Boolean(selectedByCard[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border-2 transition-colors ${
                isCurrent
                  ? 'bg-indigo-700 text-white border-indigo-900 shadow-sm'
                  : isDone
                  ? 'bg-emerald-50 text-emerald-950 border-emerald-400 hover:bg-emerald-100'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-sky-50'
              }`}
            >
              {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />}
              <span>
                {i + 1}. {item.badge}
              </span>
            </button>
          );
        })}
      </div>

      <article className="bg-white border-2 border-sky-300 rounded-3xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-4 min-h-[210px] bg-sky-50 border-b-2 lg:border-b-0 lg:border-r-2 border-sky-200">
            <AiEthicsVisual visual={current.visual} title={current.title} />
          </div>

          <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-extrabold bg-sky-100 text-sky-950 border border-sky-300 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                {current.badge}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                {current.title}
              </h3>
              <p className="text-base text-slate-800 leading-relaxed mt-2 bg-slate-50 border border-slate-200 rounded-2xl p-4">
                {current.story}
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-display font-extrabold text-slate-900 text-base sm:text-lg">
                {current.question}
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {current.options.map((opt) => {
                  const isSelected = chosenId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleChoose(opt.id)}
                      aria-pressed={isSelected}
                      className={`text-left px-4 py-3.5 rounded-2xl border-2 text-sm sm:text-base font-bold transition-all ${
                        isSelected
                          ? opt.isMostResponsible
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950 shadow-sm'
                            : 'bg-amber-50 border-amber-500 text-slate-900 shadow-sm'
                          : 'bg-white border-slate-300 text-slate-900 hover:bg-sky-50 hover:border-sky-500'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {chosenOption && (
              <div className="space-y-3 pt-1">
                <div
                  className={`rounded-2xl p-4 border-2 ${
                    chosenOption.isMostResponsible
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-amber-50 border-amber-400 text-slate-900'
                  }`}
                >
                  <p className="font-bold text-sm sm:text-base leading-relaxed">
                    {chosenOption.feedback}
                  </p>
                </div>
                <div className="bg-indigo-50 border-2 border-indigo-300 rounded-2xl p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-extrabold text-indigo-900 uppercase tracking-wide">
                      {data.takeawayLabel}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                      {current.takeaway}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
                disabled={index === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-bold text-sm disabled:opacity-40 hover:bg-slate-100"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                {data.prevButton}
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => Math.min(data.items.length - 1, prev + 1))}
                disabled={index === data.items.length - 1}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-indigo-700 bg-indigo-700 text-white font-bold text-sm disabled:opacity-40 hover:bg-indigo-800"
              >
                {data.nextButton}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};
