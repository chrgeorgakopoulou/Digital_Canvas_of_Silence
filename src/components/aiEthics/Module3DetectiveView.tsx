import React, { useState } from 'react';
import { CheckSquare, Info, Search, ShieldCheck, Square } from 'lucide-react';
import { AiEthicsLabBundle } from '../../data/aiEthics/types';
import { AiEthicsBannerImage, AiEthicsVisual } from './AiEthicsVisuals';

interface Module3DetectiveViewProps {
  data: AiEthicsLabBundle['module3'];
  onMarkActive?: () => void;
}

export const Module3DetectiveView: React.FC<Module3DetectiveViewProps> = ({ data, onMarkActive }) => {
  const [missionIdx, setMissionIdx] = useState(0);
  const [toolsByMission, setToolsByMission] = useState<Record<string, string[]>>({});
  const [answerByMission, setAnswerByMission] = useState<Record<string, string>>({});

  const mission = data.missions[missionIdx];
  const checkedTools = toolsByMission[mission.id] || [];
  const chosenOptionId = answerByMission[mission.id];
  const chosenOption = mission.options.find((opt) => opt.id === chosenOptionId);

  const toggleTool = (toolId: string) => {
    setToolsByMission((prev) => {
      const current = prev[mission.id] || [];
      const next = current.includes(toolId)
        ? current.filter((t) => t !== toolId)
        : [...current, toolId];
      return { ...prev, [mission.id]: next };
    });
    onMarkActive?.();
  };

  const handleSelectOption = (optionId: string) => {
    setAnswerByMission((prev) => ({ ...prev, [mission.id]: optionId }));
    onMarkActive?.();
  };

  return (
    <section aria-labelledby="m3-heading" className="space-y-6">
      <div className="bg-gradient-to-r from-cyan-700 via-sky-700 to-indigo-800 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-cyan-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <div className="inline-flex items-center self-start gap-2 bg-amber-300 text-slate-950 px-3 py-1 rounded-xl text-xs font-extrabold mb-3">
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{data.hypotheticalBadge}</span>
            </div>
            <h2 id="m3-heading" className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
              {data.heading}
            </h2>
            <p className="text-sky-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-sky-950 border-t-2 lg:border-t-0 lg:border-l-2 border-cyan-300/60">
            <AiEthicsBannerImage variant="discover-detective" alt={data.heading} fallbackVisual="detective-science" />
          </div>
        </div>
      </div>

      {/* Mission Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {data.missions.map((m, idx) => {
          const isCurrent = idx === missionIdx;
          const isSolved = Boolean(answerByMission[m.id]);
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMissionIdx(idx)}
              className={`text-left px-3.5 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 ${
                isCurrent
                  ? 'bg-sky-700 text-white border-sky-950 shadow-sm'
                  : isSolved
                  ? 'bg-emerald-50 text-emerald-950 border-emerald-400 hover:bg-emerald-100'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-sky-50'
              }`}
            >
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{m.title}</span>
            </button>
          );
        })}
      </div>

      <article className="bg-white border-2 border-sky-300 rounded-3xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-4 min-h-[210px] bg-sky-50 border-b-2 lg:border-b-0 lg:border-r-2 border-sky-200 flex flex-col">
            <div className="flex-1 min-h-[170px]">
              <AiEthicsVisual visual={mission.visual} title={mission.title} />
            </div>
            <div className="p-3 bg-amber-100 border-t-2 border-amber-300 text-xs font-extrabold text-amber-950">
              {data.hypotheticalBadge}
            </div>
          </div>

          <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-extrabold text-sky-800 uppercase tracking-wide">
                {mission.claimSource}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                {mission.title}
              </h3>
              <blockquote className="mt-3 bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 text-base font-bold text-slate-900">
                {mission.claimText}
              </blockquote>
            </div>

            {/* Interactive Investigation Toolkit */}
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 space-y-2.5">
              <p className="font-display font-extrabold text-sm text-sky-950 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-700" aria-hidden="true" />
                {data.toolkitHeading}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">{data.toolkitIntro}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {data.tools.map((tool) => {
                  const checked = checkedTools.includes(tool.id);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => toggleTool(tool.id)}
                      aria-pressed={checked}
                      className={`flex items-center gap-2 text-left px-3 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                        checked
                          ? 'bg-sky-700 text-white border-sky-900'
                          : 'bg-white text-slate-800 border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
                      )}
                      <span>{tool.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detective Decision */}
            <div className="space-y-2.5">
              <p className="font-display font-extrabold text-slate-900">{mission.question}</p>
              <div className="grid grid-cols-1 gap-2">
                {mission.options.map((opt) => {
                  const isSelected = chosenOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.id)}
                      aria-pressed={isSelected}
                      className={`text-left px-4 py-3 rounded-2xl border-2 text-sm sm:text-base font-bold transition-colors ${
                        isSelected
                          ? opt.isMostResponsible
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                            : 'bg-amber-50 border-amber-500 text-slate-900'
                          : 'bg-white border-slate-300 text-slate-900 hover:bg-sky-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {chosenOption && (
              <div className="space-y-2.5">
                <div
                  className={`rounded-2xl p-4 border-2 ${
                    chosenOption.isMostResponsible
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : 'bg-amber-50 border-amber-400 text-slate-900'
                  }`}
                >
                  <p className="font-bold text-sm sm:text-base">{chosenOption.feedback}</p>
                </div>
                <div className="bg-indigo-50 border border-indigo-300 rounded-2xl p-3.5 text-sm text-indigo-950">
                  <span className="font-extrabold">{data.clueRevealLabel}: </span>
                  <span>{mission.clueSummary}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
};
