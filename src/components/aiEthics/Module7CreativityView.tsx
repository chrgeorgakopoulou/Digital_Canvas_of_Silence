import React, { useState } from 'react';
import { Tag, Users } from 'lucide-react';
import { AiEthicsLabBundle } from '../../data/aiEthics/types';
import { AiEthicsBannerImage, AiEthicsVisual } from './AiEthicsVisuals';

interface Module7CreativityViewProps {
  data: AiEthicsLabBundle['module7'];
  onMarkActive?: () => void;
}

export const Module7CreativityView: React.FC<Module7CreativityViewProps> = ({ data, onMarkActive }) => {
  const [workAnswers, setWorkAnswers] = useState<Record<string, string>>({});
  const [transAnswers, setTransAnswers] = useState<Record<string, string>>({});

  return (
    <section aria-labelledby="m7-heading" className="space-y-8">
      <div className="bg-gradient-to-r from-violet-700 via-indigo-700 to-sky-600 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-violet-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <h2 id="m7-heading" className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
              {data.heading}
            </h2>
            <p className="text-violet-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-indigo-950 border-t-2 lg:border-t-0 lg:border-l-2 border-violet-300/60">
            <AiEthicsBannerImage variant="creativity-wellbeing" alt={data.heading} fallbackVisual="creativity-remix" />
          </div>
        </div>
      </div>

      {/* Part 1: Who did the work? */}
      <article className="bg-white border-2 border-violet-300 rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
        <div>
          <h3 className="font-display text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-violet-700 shrink-0" aria-hidden="true" />
            <span>{data.part1Title}</span>
          </h3>
          <p className="text-sm sm:text-base text-slate-700 mt-1">{data.part1Intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {data.cases.map((c) => {
            const pickedId = workAnswers[c.id];
            const pickedOpt = c.options.find((o) => o.id === pickedId);
            return (
              <div
                key={c.id}
                className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h4 className="font-display font-extrabold text-base text-indigo-950">
                    {c.studentLabel}
                  </h4>
                  <p className="text-sm text-slate-800">{c.description}</p>
                  <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-xs space-y-1">
                    <p className="font-extrabold text-indigo-800">{c.learningLevel}</p>
                    <p className="text-slate-700">{c.fairnessNote}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {c.options.map((opt) => {
                    const active = pickedId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setWorkAnswers((prev) => ({ ...prev, [c.id]: opt.id }));
                          onMarkActive?.();
                        }}
                        aria-pressed={active}
                        className={`w-full text-left p-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                          active
                            ? opt.isMostResponsible
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                              : 'bg-amber-50 border-amber-500 text-slate-900'
                            : 'bg-white border-slate-300 text-slate-900 hover:bg-indigo-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                  {pickedOpt && (
                    <p
                      className={`text-xs font-bold rounded-xl p-2.5 border ${
                        pickedOpt.isMostResponsible
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                          : 'bg-amber-50 border-amber-400 text-slate-900'
                      }`}
                    >
                      {pickedOpt.feedback}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </article>

      {/* Part 2: Be Transparent & Respect Creators */}
      <article className="bg-white border-2 border-sky-300 rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
        <div>
          <h3 className="font-display text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Tag className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
            <span>{data.part3Title}</span>
          </h3>
          <p className="text-sm sm:text-base text-slate-700 mt-1">{data.part3Intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {data.transparencyChecks.map((check) => {
            const pickedId = transAnswers[check.id];
            const pickedOpt = check.options.find((o) => o.id === pickedId);
            return (
              <div
                key={check.id}
                className="bg-sky-50/70 border-2 border-sky-200 rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div className="h-32 bg-amber-50 border-b-2 border-sky-200">
                  <AiEthicsVisual visual={check.visual} title={check.title} />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-lg bg-sky-600 text-white text-xs font-extrabold">
                      {check.badge}
                    </span>
                    <h4 className="font-display font-extrabold text-base text-slate-900">
                      {check.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-800">{check.story}</p>
                    <p className="text-xs sm:text-sm font-extrabold text-indigo-950">{check.question}</p>
                  </div>

                <div className="space-y-2">
                  {check.options.map((opt) => {
                    const active = pickedId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setTransAnswers((prev) => ({ ...prev, [check.id]: opt.id }));
                          onMarkActive?.();
                        }}
                        aria-pressed={active}
                        className={`w-full text-left p-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                          active
                            ? opt.isMostResponsible
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                              : 'bg-amber-50 border-amber-500 text-slate-900'
                            : 'bg-white border-slate-300 text-slate-900 hover:bg-sky-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                  {pickedOpt && (
                    <div
                      className={`rounded-xl p-2.5 border text-xs font-bold ${
                        pickedOpt.isMostResponsible
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                          : 'bg-amber-50 border-amber-400 text-slate-900'
                      }`}
                    >
                      {pickedOpt.feedback}
                    </div>
                  )}
                </div>
                </div>
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
};
