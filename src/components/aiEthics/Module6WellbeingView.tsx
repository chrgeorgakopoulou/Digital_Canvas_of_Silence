import React, { useState } from 'react';
import { CheckSquare, Heart, ShieldAlert, Square } from 'lucide-react';
import { AiEthicsLabBundle } from '../../data/aiEthics/types';
import { AiEthicsBannerImage, AiEthicsVisual } from './AiEthicsVisuals';

interface Module6WellbeingViewProps {
  data: AiEthicsLabBundle['module6'];
  onMarkActive?: () => void;
}

export const Module6WellbeingView: React.FC<Module6WellbeingViewProps> = ({ data, onMarkActive }) => {
  const [scenarioAnswers, setScenarioAnswers] = useState<Record<string, string>>({});
  const [selectedEmotions, setSelectedEmotions] = useState<Record<string, string[]>>({});
  const [selectedSupport, setSelectedSupport] = useState<Record<string, string>>({});

  const toggleEmotion = (caseId: string, feeling: string) => {
    setSelectedEmotions((prev) => {
      const current = prev[caseId] || [];
      const next = current.includes(feeling)
        ? current.filter((f) => f !== feeling)
        : [...current, feeling];
      return { ...prev, [caseId]: next };
    });
    onMarkActive?.();
  };

  return (
    <section aria-labelledby="m6-heading" className="space-y-8">
      <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-indigo-700 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-rose-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <h2 id="m6-heading" className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
              {data.heading}
            </h2>
            <p className="text-rose-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-indigo-950 border-t-2 lg:border-t-0 lg:border-l-2 border-rose-200/60">
            <AiEthicsBannerImage variant="creativity-wellbeing" alt={data.heading} fallbackVisual="wellbeing-friend" />
          </div>
        </div>
      </div>

      {/* Wellbeing Boundary Scenarios */}
      <div className="space-y-5">
        <h3 className="font-display text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
          <span>{data.scenariosTitle}</span>
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data.scenarios.map((sc) => {
            const pickedId = scenarioAnswers[sc.id];
            const pickedOpt = sc.options.find((o) => o.id === pickedId);
            return (
              <article
                key={sc.id}
                className="bg-white border-2 border-rose-300 rounded-3xl overflow-hidden shadow-sm flex flex-col"
              >
                <div className="h-44 bg-rose-50 border-b-2 border-rose-200">
                  <AiEthicsVisual visual={sc.visual} title={sc.title} />
                </div>
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <span className="inline-block px-3 py-1 rounded-xl bg-rose-100 text-rose-950 font-extrabold text-xs border border-rose-300">
                      {sc.badge}
                    </span>
                    <h4 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
                      {sc.title}
                    </h4>
                    <p className="text-sm sm:text-base text-slate-800 bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
                      {sc.story}
                    </p>
                    <p className="font-bold text-slate-900 text-sm sm:text-base">{sc.question}</p>
                  </div>

                  <div className="space-y-2">
                    {sc.options.map((opt) => {
                      const active = pickedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setScenarioAnswers((prev) => ({ ...prev, [sc.id]: opt.id }));
                            onMarkActive?.();
                          }}
                          aria-pressed={active}
                          className={`w-full text-left p-3 rounded-2xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                            active
                              ? opt.isMostResponsible
                                ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                                : 'bg-amber-50 border-amber-500 text-slate-900'
                              : 'bg-white border-slate-300 text-slate-900 hover:bg-rose-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {pickedOpt && (
                    <div
                      className={`rounded-2xl p-3.5 border-2 text-xs sm:text-sm space-y-1.5 ${
                        pickedOpt.isMostResponsible
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : 'bg-amber-50 border-amber-400 text-slate-900'
                      }`}
                    >
                      <p className="font-bold">{pickedOpt.feedback}</p>
                      <p className="text-xs font-extrabold text-indigo-950">{sc.takeaway}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Multi-Emotion Empathy Activities */}
      <article className="bg-white border-2 border-indigo-300 rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
        <div>
          <h3 className="font-display text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
            <span>{data.empathyTitle}</span>
          </h3>
          <p className="text-sm sm:text-base text-slate-700 mt-1">{data.empathyIntro}</p>
        </div>

        <div className="space-y-5">
          {data.empathyScenarios.map((emp) => {
            const feelings = selectedEmotions[emp.id] || [];
            const chosenActionId = selectedSupport[emp.id];
            const chosenAction = emp.supportiveActions.find((a) => a.id === chosenActionId);

            return (
              <div
                key={emp.id}
                className="bg-rose-50/50 border-2 border-rose-200 rounded-2xl p-5 space-y-4"
              >
                <div>
                  <h4 className="font-display font-extrabold text-lg text-slate-900">{emp.title}</h4>
                  <p className="text-sm sm:text-base text-slate-800 mt-1">{emp.story}</p>
                </div>

                {/* Multi-select Feelings */}
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm font-extrabold text-indigo-950">
                    {data.feelingsPrompt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {emp.feelingOptions.map((feeling) => {
                      const active = feelings.includes(feeling);
                      return (
                        <button
                          key={feeling}
                          type="button"
                          onClick={() => toggleEmotion(emp.id, feeling)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                            active
                              ? 'bg-indigo-700 text-white border-indigo-900'
                              : 'bg-white text-slate-800 border-indigo-200 hover:bg-indigo-50'
                          }`}
                        >
                          {active ? (
                            <CheckSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <Square className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                          )}
                          <span>{feeling}</span>
                        </button>
                      );
                    })}
                  </div>
                  {feelings.length > 0 && (
                    <p className="text-xs sm:text-sm font-bold text-indigo-950 bg-indigo-50 border border-indigo-300 rounded-xl p-3">
                      {emp.multiEmotionNote}
                    </p>
                  )}
                </div>

                {/* Supportive Action Selector */}
                <div className="space-y-2 pt-2 border-t border-rose-200">
                  <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {data.supportPrompt}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {emp.supportiveActions.map((act) => {
                      const active = chosenActionId === act.id;
                      return (
                        <button
                          key={act.id}
                          type="button"
                          onClick={() => {
                            setSelectedSupport((prev) => ({ ...prev, [emp.id]: act.id }));
                            onMarkActive?.();
                          }}
                          aria-pressed={active}
                          className={`text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                            active
                              ? act.isHelpful
                                ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                                : 'bg-amber-50 border-amber-500 text-slate-900'
                              : 'bg-white border-slate-300 text-slate-900 hover:bg-teal-50'
                          }`}
                        >
                          {act.label}
                        </button>
                      );
                    })}
                  </div>
                  {chosenAction && (
                    <p
                      className={`text-xs sm:text-sm font-bold rounded-xl p-3 border-2 ${
                        chosenAction.isHelpful
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : 'bg-amber-50 border-amber-400 text-slate-900'
                      }`}
                    >
                      {chosenAction.feedback}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
};
