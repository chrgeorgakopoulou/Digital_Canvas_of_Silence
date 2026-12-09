import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AiEthicsLabBundle } from '../../data/aiEthics/types';
import { AiEthicsBannerImage, AiEthicsVisual } from './AiEthicsVisuals';

interface Module2DilemmasViewProps {
  data: AiEthicsLabBundle['module2'];
  onMarkActive?: () => void;
}

export const Module2DilemmasView: React.FC<Module2DilemmasViewProps> = ({ data, onMarkActive }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedChoiceByDilemma, setSelectedChoiceByDilemma] = useState<Record<string, string>>({});

  const dilemma = data.dilemmas[activeIndex];
  const chosenId = selectedChoiceByDilemma[dilemma.id];
  const chosenChoice = dilemma.choices.find((c) => c.id === chosenId);

  const handleSelectChoice = (choiceId: string) => {
    setSelectedChoiceByDilemma((prev) => ({ ...prev, [dilemma.id]: choiceId }));
    onMarkActive?.();
  };

  return (
    <section aria-labelledby="m2-heading" className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-700 via-purple-700 to-rose-600 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-amber-300/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <h2 id="m2-heading" className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
              {data.heading}
            </h2>
            <p className="text-indigo-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-indigo-950 border-t-2 lg:border-t-0 lg:border-l-2 border-amber-300/60">
            <AiEthicsBannerImage variant="ethical-dilemmas" alt={data.heading} fallbackVisual="dilemma-judge" />
          </div>
        </div>
      </div>

      {/* 10 Dilemma selector strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {data.dilemmas.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          const isExplored = Boolean(selectedChoiceByDilemma[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left px-3 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                isCurrent
                  ? 'bg-indigo-700 text-white border-indigo-950 shadow-sm'
                  : isExplored
                  ? 'bg-emerald-50 text-emerald-950 border-emerald-400 hover:bg-emerald-100'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-indigo-50'
              }`}
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-black/10 font-extrabold shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <span className="truncate flex-1">{item.title.replace(/^.*?:\s*/, '')}</span>
              {isExplored && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {/* Active Dilemma Card: Only Scenario + Answer Choices */}
      <article className="bg-white border-2 border-indigo-300 rounded-3xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-4 min-h-[220px] bg-indigo-50 border-b-2 lg:border-b-0 lg:border-r-2 border-indigo-200">
            <AiEthicsVisual visual={dilemma.visual} title={dilemma.title} />
          </div>

          <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-indigo-950">
                {dilemma.title}
              </h3>
              <p className="mt-2.5 text-base text-slate-800 leading-relaxed bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4">
                {dilemma.story}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="font-display font-extrabold text-slate-900">{data.choiceHeading}</p>
              {dilemma.choices.map((choice) => {
                const isSelected = chosenId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelectChoice(choice.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-sky-50 border-sky-600 text-slate-950 shadow-sm'
                        : 'bg-white border-slate-300 text-slate-900 hover:bg-sky-50/70 hover:border-sky-400'
                    }`}
                  >
                    <span className="font-bold text-sm sm:text-base">{choice.label}</span>
                  </button>
                );
              })}
            </div>

            {chosenChoice && (
              <div className="bg-sky-50 border-2 border-sky-400 rounded-2xl p-4">
                <p className="font-bold text-slate-900 text-sm sm:text-base leading-relaxed">
                  {chosenChoice.feedback}
                </p>
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
};
