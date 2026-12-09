import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  Eye,
  Footprints,
  Gamepad2,
  Lightbulb,
  MessageSquare,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { NetiquetteCardData, TranslationBundle } from '../types/app';
import { SafeIllustration } from './SafeIllustration';

interface NetiquetteCardsViewProps {
  t: TranslationBundle;
  flippedCards: Set<string>;
  onMarkFlipped: (cardId: string) => void;
}

type CardFilter = 'all' | 'kindness' | 'safety' | 'ethics';

const CARD_CATEGORY_STYLES: Record<NetiquetteCardData['category'], string> = {
  kindness: 'bg-rose-100/95 border-rose-300 hover:border-rose-500',
  safety: 'bg-sky-100/95 border-sky-300 hover:border-sky-600',
  ethics: 'bg-amber-100/95 border-amber-300 hover:border-amber-600',
};

const PEGI_BADGE_STYLES: Record<'3' | '7' | '12' | '16', string> = {
  '3': 'bg-emerald-600 text-white border-emerald-800',
  '7': 'bg-teal-600 text-white border-teal-800',
  '12': 'bg-amber-400 text-slate-950 border-amber-600',
  '16': 'bg-rose-600 text-white border-rose-800',
};

const SAFE_SEARCH_URLS: Record<string, string> = {
  Kiddle: 'https://www.kiddle.co/',
  Swiggle: 'https://swiggle.org.uk/',
  KidRex: 'https://www.alarms.org/kidrex/',
};

function renderFootprintIcon(icon: 'game' | 'app' | 'message' | 'search'): React.ReactNode {
  switch (icon) {
    case 'game':
      return <Gamepad2 className="w-5 h-5" aria-hidden="true" />;
    case 'app':
      return <Smartphone className="w-5 h-5" aria-hidden="true" />;
    case 'message':
      return <MessageSquare className="w-5 h-5" aria-hidden="true" />;
    case 'search':
      return <Search className="w-5 h-5" aria-hidden="true" />;
  }
}

export const NetiquetteCardsView: React.FC<NetiquetteCardsViewProps> = ({
  t,
  flippedCards,
  onMarkFlipped,
}) => {
  const [activeFilter, setActiveFilter] = useState<CardFilter>('all');
  const [openCards, setOpenCards] = useState<Set<string>>(() => new Set());
  const [selectedFootprintId, setSelectedFootprintId] = useState<string>(
    () => t.netiquette.footprintExplorer.items[0]?.id ?? ''
  );
  const [ageCheckIndex, setAgeCheckIndex] = useState<number | null>(null);

  const toggleCard = (card: NetiquetteCardData) => {
    setOpenCards((prev) => {
      const next = new Set(prev);
      if (next.has(card.id)) {
        next.delete(card.id);
      } else {
        next.add(card.id);
        onMarkFlipped(card.id);
      }
      return next;
    });
  };

  const visibleCards =
    activeFilter === 'all'
      ? t.netiquette.cards
      : t.netiquette.cards.filter((c) => c.category === activeFilter);

  const filterButtons: { id: CardFilter; label: string }[] = [
    { id: 'all', label: t.netiquette.filterAll },
    { id: 'kindness', label: t.netiquette.filterKindness },
    { id: 'safety', label: t.netiquette.filterSafety },
    { id: 'ethics', label: t.netiquette.filterEthics },
  ];

  const footprint = t.netiquette.footprintExplorer;
  const activeFootprintItem =
    footprint.items.find((item) => item.id === selectedFootprintId) ?? footprint.items[0];
  const ageCheckCorrect = ageCheckIndex === footprint.quickCheckCorrectIndex;

  return (
    <div className="space-y-10">
      <div className="bg-gradient-to-br from-sky-100/95 via-indigo-50/95 to-rose-100/95 border-2 border-sky-300 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              {t.netiquette.heading}
            </h1>
            <p className="text-base sm:text-lg text-slate-800 max-w-3xl mb-5">
              {t.netiquette.intro}
            </p>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Netiquette categories"
            >
              {filterButtons.map((btn) => {
                const active = activeFilter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setActiveFilter(btn.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors border-2 ${
                      active
                        ? 'bg-indigo-700 border-indigo-800 text-white shadow-sm'
                        : 'bg-sky-50/90 border-sky-200 text-slate-800 hover:bg-sky-200/80'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 h-44 sm:h-48 rounded-2xl overflow-hidden border-2 border-sky-300 shadow-sm">
            <SafeIllustration illustration="topic-kindness" alt={t.netiquette.heading} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCards.map((card, index) => {
          const isOpen = openCards.has(card.id);
          const wasDiscovered = flippedCards.has(card.id);

          return (
            <div key={card.id} className="flip-perspective min-h-[475px]">
              <div className={`flip-inner min-h-[475px] ${isOpen ? 'is-flipped' : ''}`}>
                {/* Front side */}
                <div
                  aria-hidden={isOpen}
                  className={`flip-face flip-face-front absolute inset-0 border-2 rounded-3xl overflow-hidden shadow-sm flex flex-col transition-colors ${CARD_CATEGORY_STYLES[card.category]}`}
                >
                  <button
                    type="button"
                    tabIndex={isOpen ? -1 : 0}
                    onClick={() => toggleCard(card)}
                    aria-expanded={isOpen}
                    aria-label={`${card.title} — ${t.netiquette.clickToDiscover}`}
                    className="w-full h-full text-left flex flex-col focus-visible:ring-2 focus-visible:ring-indigo-700 rounded-3xl"
                  >
                    <div className="h-60 w-full bg-indigo-100 overflow-hidden shrink-0">
                      <SafeIllustration illustration={card.illustration} alt={card.altText} />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-600 mb-1.5">
                          <span className="tabular-nums">#{String(index + 1).padStart(2, '0')}</span>
                          {wasDiscovered && (
                            <span className="inline-flex items-center gap-1 text-teal-800">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.netiquette.discoveredBadge}</span>
                            </span>
                          )}
                        </div>
                        <h2 className="font-display text-lg font-extrabold text-slate-900 leading-snug">
                          {card.title}
                        </h2>
                      </div>
                      <div className="inline-flex items-center gap-2 text-sm font-extrabold text-indigo-800">
                        <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.netiquette.clickToDiscover}</span>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Back side */}
                <div
                  aria-hidden={!isOpen}
                  className="flip-face flip-face-back absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-slate-50 border-2 border-amber-300/60 rounded-3xl p-5 sm:p-6 shadow-md flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3 overflow-y-auto pr-1">
                    <h2 className="font-display text-lg font-extrabold text-amber-300 leading-snug">
                      {card.title}
                    </h2>

                    <div>
                      <div className="text-xs font-bold text-sky-300 mb-0.5">
                        {t.netiquette.ruleLabel}
                      </div>
                      <p className="text-sm text-slate-100 leading-relaxed">{card.rule}</p>
                    </div>

                    <div>
                      <div className="text-xs font-bold text-amber-300 mb-0.5">
                        {t.netiquette.exampleLabel}
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">{card.example}</p>
                    </div>

                    <div className="pt-2 border-t border-indigo-800">
                      <div className="text-xs font-bold text-teal-300 mb-0.5">
                        {t.netiquette.actionLabel}
                      </div>
                      <p className="text-sm font-semibold text-white leading-relaxed">
                        {card.positiveAction}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => toggleCard(card)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-300 text-slate-950 hover:bg-amber-200 text-sm font-extrabold transition-colors shrink-0"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t.netiquette.backToImage}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subsection: Digital Footprint Trail Explorer */}
      <section className="bg-gradient-to-br from-cyan-100/95 via-sky-50/95 to-indigo-100/95 border-2 border-cyan-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="w-12 h-12 rounded-2xl bg-cyan-700 text-white inline-flex items-center justify-center shrink-0 shadow-sm">
            <Footprints className="w-6 h-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 mb-1.5">
              {footprint.heading}
            </h2>
            <p className="text-base text-slate-800 max-w-3xl leading-relaxed">
              {footprint.intro}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {footprint.items.map((item) => {
              const isSelected = activeFootprintItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedFootprintId(item.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 focus-visible:ring-2 focus-visible:ring-indigo-700 ${
                    isSelected
                      ? 'bg-indigo-700 border-indigo-900 text-white shadow-md'
                      : 'bg-sky-50/90 border-sky-200 hover:border-cyan-500 text-slate-900'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-amber-300 text-slate-950' : 'bg-cyan-600 text-white'
                    }`}
                  >
                    {renderFootprintIcon(item.icon)}
                  </span>
                  <div>
                    <div className="font-display text-base font-extrabold leading-snug mb-1">
                      {item.actionTitle}
                    </div>
                    <div
                      className={`text-xs font-bold ${
                        isSelected ? 'text-amber-200' : 'text-cyan-900'
                      }`}
                    >
                      {footprint.tapCue}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeFootprintItem && (
            <div
              role="status"
              aria-live="polite"
              className="lg:col-span-6 bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-slate-50 border-2 border-amber-300/70 rounded-3xl p-6 flex flex-col justify-between gap-4 shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-amber-300 text-slate-950 inline-flex items-center justify-center shrink-0">
                    {renderFootprintIcon(activeFootprintItem.icon)}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-amber-300">
                    {activeFootprintItem.actionTitle}
                  </h3>
                </div>

                <div className="bg-indigo-900/60 border border-sky-400/40 rounded-2xl p-4">
                  <div className="text-xs font-bold text-sky-300 mb-1">
                    {footprint.savedLabel}
                  </div>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    {activeFootprintItem.traceSaved}
                  </p>
                </div>

                <div className="bg-teal-900/50 border border-teal-400/40 rounded-2xl p-4">
                  <div className="text-xs font-bold text-teal-300 mb-1">
                    {footprint.tipLabel}
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                    {activeFootprintItem.smartTip}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Subsection: Age-Appropriate Content & Child-Friendly Search */}
      <section className="bg-gradient-to-br from-violet-100/95 via-amber-50/95 to-emerald-100/95 border-2 border-violet-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-3.5">
          <span className="w-12 h-12 rounded-2xl bg-violet-700 text-white inline-flex items-center justify-center shrink-0 shadow-sm">
            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 mb-1.5">
              {footprint.ageHeading}
            </h2>
            <p className="text-base text-slate-800 max-w-3xl leading-relaxed">
              {footprint.ageIntro}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {footprint.pegiItems.map((pegi) => (
            <div
              key={pegi.id}
              className="bg-amber-50/90 border-2 border-violet-200 rounded-2xl p-4 flex flex-col gap-2.5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-12 h-12 rounded-xl border-2 font-display font-extrabold text-lg inline-flex items-center justify-center shrink-0 tabular-nums shadow-sm ${
                    PEGI_BADGE_STYLES[pegi.rating]
                  }`}
                >
                  {pegi.rating}+
                </span>
                <h3 className="font-display text-base font-extrabold text-slate-900 leading-snug">
                  {pegi.title}
                </h3>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{pegi.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-emerald-100/90 border-2 border-emerald-400 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <Search className="w-5 h-5 text-emerald-900 shrink-0" aria-hidden="true" />
              <h3 className="font-display text-lg font-extrabold text-slate-900">
                {footprint.safeSearchHeading}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {footprint.safeSearchDescription}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {footprint.safeSearchTools.map((tool) => {
                const url = SAFE_SEARCH_URLS[tool];
                return url ? (
                  <a
                    key={tool}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-extrabold border-2 border-emerald-950/30 shadow-xs hover:-translate-y-0.5 transition-all duration-150 focus-visible:ring-2 focus-visible:ring-indigo-700"
                  >
                    <span>{tool}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={tool}
                    className="px-3.5 py-2 rounded-xl bg-emerald-800 text-white text-sm font-extrabold"
                  >
                    {tool}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-sky-100/90 border-2 border-sky-300 rounded-2xl p-5 space-y-4">
            <div className="text-xs font-extrabold text-indigo-800">
              {footprint.quickCheckLabel}
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-900 leading-snug">
              {footprint.quickCheckQuestion}
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {footprint.quickCheckOptions.map((option, idx) => {
                const isSelected = ageCheckIndex === idx;
                const isRight = idx === footprint.quickCheckCorrectIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAgeCheckIndex(idx)}
                    aria-pressed={isSelected}
                    className={`text-left p-3.5 rounded-xl border-2 text-sm sm:text-base font-semibold transition-all ${
                      isSelected
                        ? isRight
                          ? 'bg-teal-100 border-teal-600 text-teal-950'
                          : 'bg-amber-100 border-amber-600 text-amber-950'
                        : 'bg-indigo-50/85 border-indigo-200 hover:border-indigo-500 text-slate-900'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {ageCheckIndex !== null && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl p-4 border-2 flex items-start gap-2.5 text-sm sm:text-base font-medium ${
                  ageCheckCorrect
                    ? 'bg-teal-100 border-teal-500 text-teal-950'
                    : 'bg-amber-100 border-amber-500 text-amber-950'
                }`}
              >
                {ageCheckCorrect ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Lightbulb className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p>
                  {ageCheckCorrect
                    ? footprint.quickCheckFeedbackCorrect
                    : footprint.quickCheckFeedbackTryAgain}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

