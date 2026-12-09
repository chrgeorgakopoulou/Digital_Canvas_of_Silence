import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  CheckCircle2,
  CheckSquare,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Trophy,
} from 'lucide-react';
import { AiEthicsLabBundle, AmbassadorChallenge } from '../../data/aiEthics/types';
import { AiEthicsBannerImage } from './AiEthicsVisuals';

interface Module9AmbassadorMissionViewProps {
  data: AiEthicsLabBundle['module9'];
  onMarkActive?: () => void;
}

export const Module9AmbassadorMissionView: React.FC<Module9AmbassadorMissionViewProps> = ({
  data,
  onMarkActive,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);

  // Per-challenge user selections
  const [singleAnswers, setSingleAnswers] = useState<Record<string, string>>({});
  const [multiAnswers, setMultiAnswers] = useState<Record<string, string[]>>({});
  const [orderLists, setOrderLists] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    data.challenges.forEach((ch) => {
      if (ch.type === 'order' && ch.orderStepsInitial) {
        initial[ch.id] = [...ch.orderStepsInitial];
      }
    });
    return initial;
  });
  const [combinedIssues, setCombinedIssues] = useState<Record<string, string[]>>({});
  const [combinedSolutions, setCombinedSolutions] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  const current = data.challenges[stepIndex];
  const checked = Boolean(checkedMap[current.id]);

  const evaluateChallengeStrong = (ch: AmbassadorChallenge): boolean => {
    if (ch.isReflectionOnly) {
      return Boolean(singleAnswers[ch.id]);
    }
    if (ch.type === 'single' || ch.type === 'match') {
      const picked = singleAnswers[ch.id];
      return Boolean(ch.options?.find((o) => o.id === picked)?.isCorrect);
    }
    if (ch.type === 'multi') {
      const picked = multiAnswers[ch.id] || [];
      const expected = ch.options?.filter((o) => o.isCorrect).map((o) => o.id) || [];
      return picked.length === expected.length && expected.every((id) => picked.includes(id));
    }
    if (ch.type === 'order') {
      const list = orderLists[ch.id] || [];
      const target = ch.orderStepsCorrect || [];
      return list.length === target.length && list.every((item, idx) => item === target[idx]);
    }
    if (ch.type === 'combined-presentation') {
      const pickedIssues = combinedIssues[ch.id] || [];
      const expectedIssues = ch.issueTags?.filter((t) => t.isIssuePresent).map((t) => t.id) || [];
      const issuesOk =
        pickedIssues.length === expectedIssues.length &&
        expectedIssues.every((id) => pickedIssues.includes(id));
      const pickedSol = combinedSolutions[ch.id];
      const solOk = Boolean(ch.solutionOptions?.find((s) => s.id === pickedSol)?.isCorrect);
      return issuesOk && solOk;
    }
    return false;
  };

  const canCheckCurrent = (): boolean => {
    if (current.type === 'single' || current.type === 'match') {
      return Boolean(singleAnswers[current.id]);
    }
    if (current.type === 'multi') {
      return (multiAnswers[current.id] || []).length > 0;
    }
    if (current.type === 'order') {
      return true;
    }
    if (current.type === 'combined-presentation') {
      return (
        (combinedIssues[current.id] || []).length > 0 && Boolean(combinedSolutions[current.id])
      );
    }
    return false;
  };

  const moveOrderItem = (challengeId: string, idx: number, direction: -1 | 1) => {
    setOrderLists((prev) => {
      const list = [...(prev[challengeId] || [])];
      const targetIdx = idx + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return prev;
      const temp = list[idx];
      list[idx] = list[targetIdx];
      list[targetIdx] = temp;
      return { ...prev, [challengeId]: list };
    });
    setCheckedMap((prev) => ({ ...prev, [challengeId]: false }));
    onMarkActive?.();
  };

  const handleReplay = () => {
    setSingleAnswers({});
    setMultiAnswers({});
    setCombinedIssues({});
    setCombinedSolutions({});
    setCheckedMap({});
    const resetOrder: Record<string, string[]> = {};
    data.challenges.forEach((ch) => {
      if (ch.type === 'order' && ch.orderStepsInitial) {
        resetOrder[ch.id] = [...ch.orderStepsInitial];
      }
    });
    setOrderLists(resetOrder);
    setStepIndex(0);
    setShowCertificate(false);
  };

  const completedCount = Object.keys(checkedMap).filter((id) => checkedMap[id]).length;
  const progressPct = Math.round((completedCount / data.challenges.length) * 100);

  if (showCertificate) {
    // Aggregate strengths and practice domains (excluding pure open reflections from failing)
    const domains = Object.keys(data.domainLabels) as AmbassadorChallenge['skillDomain'][];
    const strongDomains: AmbassadorChallenge['skillDomain'][] = [];
    const practiceDomains: AmbassadorChallenge['skillDomain'][] = [];

    domains.forEach((domain) => {
      const domainChallenges = data.challenges.filter((c) => c.skillDomain === domain);
      const allStrong = domainChallenges.every((c) => evaluateChallengeStrong(c));
      if (allStrong) {
        strongDomains.push(domain);
      } else {
        practiceDomains.push(domain);
      }
    });

    return (
      <section aria-labelledby="m9-cert-heading" className="space-y-6">
        <div className="bg-gradient-to-br from-indigo-900 via-sky-800 to-teal-700 text-white rounded-3xl p-6 sm:p-10 border-4 border-amber-300 shadow-lg space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-center gap-5">
              <div className="w-20 h-20 rounded-full bg-amber-300 text-slate-950 flex items-center justify-center shrink-0 border-4 border-white shadow-md">
                <Trophy className="w-10 h-10" aria-hidden="true" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-200">
                  {data.certificate.subtitle}
                </p>
                <h2 id="m9-cert-heading" className="font-display text-2xl sm:text-4xl font-extrabold mt-1">
                  {data.certificate.badgeTitle}
                </h2>
                <p className="text-xs sm:text-sm text-sky-100 font-bold tabular-nums mt-1">
                  {data.certificate.projectLine}
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 h-44 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-md bg-indigo-950">
              <AiEthicsBannerImage variant="ambassador-badge" alt={data.certificate.badgeTitle} fallbackVisual="ambassador-badge" />
            </div>
          </div>

          <div className="bg-white/95 text-slate-900 rounded-2xl p-5 sm:p-6 border-2 border-amber-300 space-y-3">
            <p className="text-base sm:text-lg font-bold leading-relaxed">
              {data.certificate.awardedText}
            </p>
            <p className="font-display text-lg sm:text-xl font-extrabold text-indigo-900">
              “{data.certificate.pledgeLine}”
            </p>
            <p className="text-xs font-bold text-slate-600 flex items-center gap-1.5 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>{data.certificate.noDataLine}</span>
            </p>
          </div>
        </div>

        {/* Non-punitive strengths & practice summary */}
        <div className="bg-white border-2 border-indigo-300 rounded-3xl p-6 space-y-5 shadow-sm">
          <div>
            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {data.summaryTitle}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 mt-1">{data.summarySubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-4 space-y-2">
              <p className="font-display font-extrabold text-emerald-950 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                <span>{data.strengthsHeading}</span>
              </p>
              <ul className="space-y-1 text-sm font-bold text-emerald-950">
                {(strongDomains.length > 0 ? strongDomains : domains).map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>{data.domainLabels[d]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {practiceDomains.length > 0 && (
              <div className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 space-y-2">
                <p className="font-display font-extrabold text-amber-950 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-600" aria-hidden="true" />
                  <span>{data.practiseHeading}</span>
                </p>
                <ul className="space-y-1 text-sm font-bold text-slate-900">
                  {practiceDomains.map((d) => (
                    <li key={d}>• {data.domainLabels[d]}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold text-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{data.replayMissionLabel}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="m9-heading" className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-800 via-sky-700 to-emerald-700 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-amber-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h2 id="m9-heading" className="font-display text-2xl sm:text-3xl font-extrabold">
                {data.heading}
              </h2>
              <span className="px-3 py-1 rounded-xl bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm tabular-nums">
                {data.challengeLabel} {stepIndex + 1} {data.ofLabel} {data.challenges.length}
              </span>
            </div>
            <p className="text-sky-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>

            {/* Progress Bar */}
            <div className="mt-4 space-y-1">
              <div className="w-full h-3 bg-white/25 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-300 transition-all duration-300 rounded-full"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-indigo-950 border-t-2 lg:border-t-0 lg:border-l-2 border-amber-300/60">
            <AiEthicsBannerImage variant="ambassador-badge" alt={data.heading} fallbackVisual="ambassador-badge" />
          </div>
        </div>
      </div>

      {/* Challenge Stepper Pills */}
      <div className="flex flex-wrap gap-1.5">
        {data.challenges.map((ch, idx) => {
          const isCurrent = idx === stepIndex;
          const isDone = Boolean(checkedMap[ch.id]);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold tabular-nums transition-colors ${
                isCurrent
                  ? 'bg-indigo-700 text-white border-indigo-950'
                  : isDone
                  ? 'bg-emerald-50 text-emerald-950 border-emerald-400'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-indigo-50'
              }`}
            >
              #{idx + 1}
            </button>
          );
        })}
      </div>

      {/* Challenge Card */}
      <article className="bg-white border-2 border-indigo-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-xl bg-indigo-100 text-indigo-950 border border-indigo-300 text-xs font-extrabold">
            {current.categoryTag}
          </span>
          <span className="px-3 py-1 rounded-xl bg-amber-100 text-amber-950 border border-amber-300 text-xs font-extrabold">
            {data.domainLabels[current.skillDomain]}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
          {current.prompt}
        </h3>

        {current.scenarioBox && (
          <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 whitespace-pre-line text-sm sm:text-base font-bold text-slate-900">
            {current.scenarioBox}
          </div>
        )}

        {/* Type: Single Choice or Match */}
        {(current.type === 'single' || current.type === 'match') && current.options && (
          <div className="grid grid-cols-1 gap-2.5">
            {current.options.map((opt) => {
              const active = singleAnswers[current.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSingleAnswers((prev) => ({ ...prev, [current.id]: opt.id }));
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                    onMarkActive?.();
                  }}
                  aria-pressed={active}
                  className={`text-left p-4 rounded-2xl border-2 text-sm sm:text-base font-bold transition-colors ${
                    active
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950'
                      : 'bg-white border-slate-300 text-slate-900 hover:bg-indigo-50/60'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Type: Multi Select */}
        {current.type === 'multi' && current.options && (
          <div className="grid grid-cols-1 gap-2.5">
            {current.options.map((opt) => {
              const picked = (multiAnswers[current.id] || []).includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setMultiAnswers((prev) => {
                      const curr = prev[current.id] || [];
                      const next = curr.includes(opt.id)
                        ? curr.filter((x) => x !== opt.id)
                        : [...curr, opt.id];
                      return { ...prev, [current.id]: next };
                    });
                    setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                    onMarkActive?.();
                  }}
                  aria-pressed={picked}
                  className={`text-left p-4 rounded-2xl border-2 text-sm sm:text-base font-bold flex items-center gap-3 transition-colors ${
                    picked
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950'
                      : 'bg-white border-slate-300 text-slate-900 hover:bg-indigo-50/60'
                  }`}
                >
                  {picked ? (
                    <CheckSquare className="w-5 h-5 text-indigo-700 shrink-0" aria-hidden="true" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                  )}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Type: Accessible Order Steps */}
        {current.type === 'order' && (
          <div className="space-y-3">
            <p className="text-sm font-extrabold text-slate-800">{data.orderStepsHeading}</p>
            <ol className="space-y-2.5">
              {(orderLists[current.id] || []).map((stepText, idx, arr) => (
                <li
                  key={stepText}
                  className="bg-slate-50 border-2 border-slate-300 rounded-2xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-indigo-700 text-white font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">{stepText}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveOrderItem(current.id, idx, -1)}
                      disabled={idx === 0}
                      aria-label={`${data.moveUpLabel}: ${stepText}`}
                      className="p-2 rounded-xl border border-slate-300 bg-white hover:bg-indigo-50 disabled:opacity-30"
                    >
                      <ArrowUp className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrderItem(current.id, idx, 1)}
                      disabled={idx === arr.length - 1}
                      aria-label={`${data.moveDownLabel}: ${stepText}`}
                      className="p-2 rounded-xl border border-slate-300 bg-white hover:bg-indigo-50 disabled:opacity-30"
                    >
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Type: Combined Presentation Scenario */}
        {current.type === 'combined-presentation' && current.issueTags && current.solutionOptions && (
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="font-display font-extrabold text-sm sm:text-base text-rose-950">
                {data.issueCheckboxHeading}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {current.issueTags.map((tag) => {
                  const picked = (combinedIssues[current.id] || []).includes(tag.id);
                  return (
                    <button
                      key={tag.id}
                      type="button"
                      onClick={() => {
                        setCombinedIssues((prev) => {
                          const curr = prev[current.id] || [];
                          const next = curr.includes(tag.id)
                            ? curr.filter((x) => x !== tag.id)
                            : [...curr, tag.id];
                          return { ...prev, [current.id]: next };
                        });
                        setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                        onMarkActive?.();
                      }}
                      aria-pressed={picked}
                      className={`text-left p-3 rounded-xl border-2 text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-colors ${
                        picked
                          ? 'bg-rose-50 border-rose-500 text-rose-950'
                          : 'bg-white border-slate-300 text-slate-800 hover:bg-rose-50/50'
                      }`}
                    >
                      {picked ? (
                        <CheckSquare className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      )}
                      <span>{tag.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-display font-extrabold text-sm sm:text-base text-indigo-950">
                {data.bestSolutionHeading}
              </p>
              <div className="space-y-2">
                {current.solutionOptions.map((sol) => {
                  const active = combinedSolutions[current.id] === sol.id;
                  return (
                    <button
                      key={sol.id}
                      type="button"
                      onClick={() => {
                        setCombinedSolutions((prev) => ({ ...prev, [current.id]: sol.id }));
                        setCheckedMap((prev) => ({ ...prev, [current.id]: false }));
                        onMarkActive?.();
                      }}
                      aria-pressed={active}
                      className={`w-full text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-colors ${
                        active
                          ? 'bg-indigo-50 border-indigo-600 text-indigo-950'
                          : 'bg-white border-slate-300 text-slate-900 hover:bg-indigo-50/60'
                      }`}
                    >
                      {sol.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Check Answer Action */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            disabled={!canCheckCurrent()}
            onClick={() => {
              setCheckedMap((prev) => ({ ...prev, [current.id]: true }));
              onMarkActive?.();
            }}
            className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 disabled:opacity-40 text-slate-950 font-extrabold text-sm border-2 border-amber-600"
          >
            {data.checkAnswerLabel}
          </button>
        </div>

        {checked && (
          <div
            className={`rounded-2xl p-4 border-2 text-sm sm:text-base font-bold ${
              evaluateChallengeStrong(current)
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                : 'bg-amber-50 border-amber-400 text-slate-900'
            }`}
          >
            {evaluateChallengeStrong(current) ? current.feedbackCorrect : current.feedbackPractice}
          </div>
        )}

        {/* Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            disabled={stepIndex === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-bold text-sm disabled:opacity-40 hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{data.prevChallengeLabel}</span>
          </button>

          {stepIndex < data.challenges.length - 1 ? (
            <button
              type="button"
              onClick={() => setStepIndex((i) => Math.min(data.challenges.length - 1, i + 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-indigo-700 bg-indigo-700 hover:bg-indigo-800 text-white font-bold text-sm"
            >
              <span>{data.nextChallengeLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCheckedMap((prev) => ({ ...prev, [current.id]: true }));
                setShowCertificate(true);
                onMarkActive?.();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-sm"
            >
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>{data.finishMissionLabel}</span>
            </button>
          )}
        </div>
      </article>
    </section>
  );
};
