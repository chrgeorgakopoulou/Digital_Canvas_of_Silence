import React, { useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  Lock,
  PauseCircle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { AiEthicsLabBundle, PrivacyBucket } from '../../data/aiEthics/types';
import { AiEthicsBannerImage } from './AiEthicsVisuals';

interface Module5PrivacyViewProps {
  data: AiEthicsLabBundle['module5'];
  onMarkActive?: () => void;
}

export const Module5PrivacyView: React.FC<Module5PrivacyViewProps> = ({ data, onMarkActive }) => {
  // Assignments map itemId -> bucket
  const [assignments, setAssignments] = useState<Record<string, PrivacyBucket>>({});
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [lastSorted, setLastSorted] = useState<{ itemId: string; chosenBucket: PrivacyBucket } | null>(null);

  const assignCard = (itemId: string, bucket: PrivacyBucket) => {
    setAssignments((prev) => ({ ...prev, [itemId]: bucket }));
    setLastSorted({ itemId, chosenBucket: bucket });
    setDraggedId(null);
    onMarkActive?.();
  };

  const unassignCard = (itemId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
    if (lastSorted?.itemId === itemId) {
      setLastSorted(null);
    }
  };

  const remainingItems = data.items.filter((item) => !assignments[item.id]);
  const sortedCount = Object.keys(assignments).length;
  const lastSortedItem = lastSorted ? data.items.find((i) => i.id === lastSorted.itemId) : null;
  const lastSortedExact =
    lastSortedItem && lastSorted ? lastSortedItem.category === lastSorted.chosenBucket : false;

  const buckets: {
    id: PrivacyBucket;
    theme: string;
    headerBg: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'safe',
      theme: 'bg-emerald-50/90 border-emerald-400',
      headerBg: 'bg-emerald-600 text-white',
      icon: <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'think',
      theme: 'bg-amber-50/90 border-amber-400',
      headerBg: 'bg-amber-500 text-slate-950',
      icon: <PauseCircle className="w-5 h-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'private',
      theme: 'bg-rose-50/90 border-rose-400',
      headerBg: 'bg-rose-600 text-white',
      icon: <Lock className="w-5 h-5 shrink-0" aria-hidden="true" />,
    },
  ];

  return (
    <section aria-labelledby="m5-heading" className="space-y-8">
      <div className="bg-gradient-to-r from-teal-700 via-emerald-700 to-sky-700 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-teal-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <h2 id="m5-heading" className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
              {data.heading}
            </h2>
            <p className="text-teal-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-teal-950 border-t-2 lg:border-t-0 lg:border-l-2 border-teal-300/60">
            <AiEthicsBannerImage variant="privacy-shield" alt={data.heading} fallbackVisual="privacy-vault" />
          </div>
        </div>
      </div>

      {/* Accessible Drag-and-Drop + Quick-Assign Privacy Sorter with Instant Feedback */}
      <article className="bg-white border-2 border-teal-400 rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {data.part1Title}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 mt-1">{data.part1Instructions}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-300 text-teal-950 font-extrabold text-xs sm:text-sm tabular-nums">
              {data.sortedCountLabel}: {sortedCount} / {data.items.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setAssignments({});
                setLastSorted(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{data.resetSortLabel}</span>
            </button>
          </div>
        </div>

        {/* Live Feedback Banner after sorting a card */}
        {lastSortedItem && lastSorted && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl p-4 border-2 flex items-start gap-3 ${
              lastSortedExact
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                : 'bg-amber-50 border-amber-500 text-slate-900'
            }`}
          >
            {lastSortedExact ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-1 text-sm sm:text-base">
              <p className="font-display font-extrabold">
                {lastSortedExact
                  ? data.feedbackCorrectLabel
                  : `${data.feedbackTryAgainLabel} ${data.bucketLabels[lastSortedItem.category].title}`}
              </p>
              <p className="font-medium text-slate-800">
                <span className="font-bold">{lastSortedItem.label}:</span> {lastSortedItem.explanation}
              </p>
            </div>
          </div>
        )}

        {/* Unsorted Queue */}
        {remainingItems.length > 0 && (
          <div className="space-y-3 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4">
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
              {data.remainingCardsLabel} ({remainingItems.length})
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {remainingItems.map((item) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDraggedId(item.id)}
                  onDragEnd={() => setDraggedId(null)}
                  className="bg-white border-2 border-indigo-200 rounded-2xl p-3.5 shadow-sm space-y-2.5 cursor-grab active:cursor-grabbing"
                >
                  <p className="font-bold text-slate-900 text-sm sm:text-base">{item.label}</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-600 mr-1">
                      {data.assignToLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => assignCard(item.id, 'safe')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 border border-emerald-400 text-emerald-950 font-bold text-xs"
                    >
                      {data.bucketLabels.safe.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => assignCard(item.id, 'think')}
                      className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-400 text-amber-950 font-bold text-xs"
                    >
                      {data.bucketLabels.think.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => assignCard(item.id, 'private')}
                      className="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 border border-rose-400 text-rose-950 font-bold text-xs"
                    >
                      {data.bucketLabels.private.title}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Three Drop / Display Buckets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {buckets.map((bucket) => {
            const bucketItems = data.items.filter((i) => assignments[i.id] === bucket.id);
            const meta = data.bucketLabels[bucket.id];
            return (
              <div
                key={bucket.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedId) assignCard(draggedId, bucket.id);
                }}
                className={`border-2 rounded-2xl overflow-hidden flex flex-col min-h-[200px] ${bucket.theme}`}
              >
                <div className={`px-4 py-3 ${bucket.headerBg}`}>
                  <div className="flex items-center gap-2 font-display font-extrabold text-base">
                    {bucket.icon}
                    <span>{meta.title}</span>
                  </div>
                  <p className="text-xs opacity-90 mt-0.5 font-medium">{meta.subtitle}</p>
                </div>

                <div className="p-3 space-y-2.5 flex-1">
                  {bucketItems.map((item) => {
                    const isExact = item.category === bucket.id;
                    return (
                      <div
                        key={item.id}
                        className={`bg-white border-2 rounded-xl p-3 text-xs sm:text-sm space-y-2 ${
                          isExact ? 'border-emerald-500' : 'border-amber-500'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {isExact ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <Lightbulb className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                          )}
                          <p className="font-bold text-slate-900">{item.label}</p>
                        </div>
                        <p
                          className={`font-bold ${
                            isExact ? 'text-emerald-800' : 'text-amber-900'
                          }`}
                        >
                          {isExact
                            ? item.explanation
                            : `${data.feedbackTryAgainLabel} ${data.bucketLabels[item.category].title} — ${item.explanation}`}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100">
                          {!isExact && (
                            <button
                              type="button"
                              onClick={() => assignCard(item.id, item.category)}
                              className="px-2 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-400 text-amber-950 font-bold text-xs"
                            >
                              {data.bucketLabels[item.category].title}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => unassignCard(item.id)}
                            className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-xs"
                          >
                            {data.returnToQueueLabel}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </article>
    </section>
  );
};
