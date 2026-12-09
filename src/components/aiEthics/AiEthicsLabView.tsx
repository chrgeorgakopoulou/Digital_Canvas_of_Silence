import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Clapperboard,
  Compass,
  Globe,
  Lightbulb,
  PlayCircle,
  Puzzle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AI_ETHICS_LAB } from '../../data/aiEthics';
import { AiEthicsModuleId } from '../../data/aiEthics/types';
import { LanguageCode } from '../../types/app';
import { AiEthicsBannerImage } from './AiEthicsVisuals';
import { Module1DiscoverView } from './Module1DiscoverView';
import { Module2DilemmasView } from './Module2DilemmasView';
import { Module3DetectiveView } from './Module3DetectiveView';
import { Module5PrivacyView } from './Module5PrivacyView';
import { Module6WellbeingView } from './Module6WellbeingView';
import { Module7CreativityView } from './Module7CreativityView';
import { Module8GoldenRulesView } from './Module8GoldenRulesView';
import { Module9AmbassadorMissionView } from './Module9AmbassadorMissionView';
import { Module10WatchDiscussView } from './Module10WatchDiscussView';

interface AiEthicsLabViewProps {
  language: LanguageCode;
}

const SPEECH_LANG_MAP: Record<LanguageCode, string> = {
  en: 'en-GB',
  el: 'el-GR',
  'pt-PT': 'pt-PT',
  pl: 'pl-PL',
  tr: 'tr-TR',
};

interface BackgroundCardTheme {
  cardClass: string;
  topRibbonClass: string;
  iconBoxClass: string;
  typeClass: string;
  ctaClass: string;
  icon: React.ReactNode;
  decorativeSvg: React.ReactNode;
}

const BACKGROUND_CARD_THEMES: BackgroundCardTheme[] = [
  {
    // 01: EU Guide — Golden EU stars & glowing compass arcs
    cardClass: 'from-sky-100 via-blue-50 to-indigo-100 border-sky-300 hover:border-sky-500',
    topRibbonClass: 'from-sky-500 via-blue-500 to-indigo-500',
    iconBoxClass: 'bg-sky-600 text-white border-sky-700',
    typeClass: 'text-sky-900',
    ctaClass: 'text-indigo-950 bg-white/85 border-sky-300',
    icon: <Compass className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <circle cx="88" cy="86" r="44" fill="#BAE6FD" opacity="0.55" />
        <circle cx="88" cy="86" r="28" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 5" />
        <path d="M88 46 L91 54 L99 54 L93 59 L95 67 L88 62 L81 67 L83 59 L77 54 L85 54 Z" fill="#F59E0B" />
        <path d="M56 78 L58 83 L63 83 L59 86 L61 91 L56 88 L51 91 L53 86 L49 83 L54 83 Z" fill="#FBBF24" />
        <path d="M104 98 L106 102 L110 102 L107 105 L108 109 L104 106 L100 109 L101 105 L98 102 L102 102 Z" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    // 02: AI in Five — Sunny stepping-stone bubbles & radiant sunbeams
    cardClass: 'from-amber-100 via-yellow-50 to-orange-100 border-amber-300 hover:border-amber-500',
    topRibbonClass: 'from-amber-400 via-yellow-500 to-orange-500',
    iconBoxClass: 'bg-amber-500 text-slate-950 border-amber-600',
    typeClass: 'text-amber-950',
    ctaClass: 'text-amber-950 bg-white/85 border-amber-300',
    icon: <Lightbulb className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <circle cx="96" cy="96" r="34" fill="#FDE68A" opacity="0.7" />
        <line x1="96" y1="46" x2="96" y2="56" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="58" y1="68" x2="66" y2="74" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="48" y1="96" x2="58" y2="96" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="42" cy="78" r="7" fill="#FB923C" opacity="0.65" />
        <circle cx="62" cy="54" r="5" fill="#F59E0B" opacity="0.7" />
        <circle cx="80" cy="40" r="4" fill="#FBBF24" opacity="0.8" />
      </svg>
    ),
  },
  {
    // 03: Google AI Everyday — Flowing signal waves & connected network dots
    cardClass: 'from-teal-100 via-emerald-50 to-cyan-100 border-teal-300 hover:border-teal-500',
    topRibbonClass: 'from-teal-500 via-emerald-500 to-cyan-500',
    iconBoxClass: 'bg-teal-600 text-white border-teal-700',
    typeClass: 'text-teal-950',
    ctaClass: 'text-teal-950 bg-white/85 border-teal-300',
    icon: <PlayCircle className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <path d="M26 108 Q58 64 114 78" fill="none" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
        <path d="M40 116 Q72 80 116 94" fill="none" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
        <circle cx="58" cy="81" r="6" fill="#0D9488" />
        <circle cx="88" cy="76" r="8" fill="#F59E0B" />
        <circle cx="102" cy="95" r="5" fill="#0284C7" />
      </svg>
    ),
  },
  {
    // 04: Genially Glossary — Playful geometric tangram / puzzle shapes
    cardClass: 'from-violet-100 via-purple-50 to-fuchsia-100 border-violet-300 hover:border-violet-500',
    topRibbonClass: 'from-violet-500 via-purple-500 to-fuchsia-500',
    iconBoxClass: 'bg-violet-600 text-white border-violet-700',
    typeClass: 'text-violet-950',
    ctaClass: 'text-violet-950 bg-white/85 border-violet-300',
    icon: <Puzzle className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <rect x="64" y="64" width="28" height="28" rx="7" transform="rotate(-14 78 78)" fill="#C4B5FD" opacity="0.75" />
        <polygon points="98,42 114,70 82,70" fill="#F0ABFC" opacity="0.75" />
        <circle cx="54" cy="98" r="11" fill="#A78BFA" opacity="0.6" />
        <rect x="90" y="88" width="18" height="18" rx="5" transform="rotate(18 99 97)" fill="#7C3AED" opacity="0.45" />
      </svg>
    ),
  },
  {
    // 05: Video 1 — Cinema film reel / playful musical & play notes
    cardClass: 'from-rose-100 via-pink-50 to-orange-50 border-rose-300 hover:border-rose-500',
    topRibbonClass: 'from-rose-500 via-pink-500 to-amber-400',
    iconBoxClass: 'bg-rose-600 text-white border-rose-700',
    typeClass: 'text-rose-950',
    ctaClass: 'text-rose-950 bg-white/85 border-rose-300',
    icon: <Clapperboard className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <rect x="52" y="62" width="58" height="44" rx="10" transform="rotate(-8 81 84)" fill="#FDA4AF" opacity="0.6" />
        <rect x="60" y="68" width="9" height="8" rx="2" transform="rotate(-8 64 72)" fill="#FFF1F2" />
        <rect x="63" y="92" width="9" height="8" rx="2" transform="rotate(-8 67 96)" fill="#FFF1F2" />
        <rect x="94" y="63" width="9" height="8" rx="2" transform="rotate(-8 98 67)" fill="#FFF1F2" />
        <rect x="97" y="88" width="9" height="8" rx="2" transform="rotate(-8 101 92)" fill="#FFF1F2" />
        <polygon points="78,74 78,94 94,84" fill="#E11D48" opacity="0.7" />
      </svg>
    ),
  },
  {
    // 06: Video 2 — Friendly little robot peeking up with happy eyes & antenna
    cardClass: 'from-cyan-100 via-sky-50 to-teal-100 border-cyan-300 hover:border-cyan-500',
    topRibbonClass: 'from-cyan-500 via-sky-500 to-blue-500',
    iconBoxClass: 'bg-cyan-600 text-white border-cyan-700',
    typeClass: 'text-cyan-950',
    ctaClass: 'text-cyan-950 bg-white/85 border-cyan-300',
    icon: <Bot className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <line x1="84" y1="48" x2="84" y2="62" stroke="#0891B2" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="84" cy="44" r="5" fill="#F59E0B" />
        <rect x="56" y="62" width="56" height="44" rx="14" fill="#67E8F9" opacity="0.7" />
        <circle cx="73" cy="82" r="5" fill="#0E7490" />
        <circle cx="95" cy="82" r="5" fill="#0E7490" />
        <path d="M75 94 Q84 100 93 94" fill="none" stroke="#0E7490" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    // 07: Video 3 — Fresh leaves & sparkling starlight (Nature + Tech)
    cardClass: 'from-lime-100 via-emerald-50 to-teal-100 border-emerald-300 hover:border-emerald-500',
    topRibbonClass: 'from-emerald-500 via-green-500 to-lime-500',
    iconBoxClass: 'bg-emerald-600 text-white border-emerald-700',
    typeClass: 'text-emerald-950',
    ctaClass: 'text-emerald-950 bg-white/85 border-emerald-300',
    icon: <Sparkles className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <path d="M84 114 Q84 78 110 58 Q112 92 84 114 Z" fill="#6EE7B7" opacity="0.8" />
        <path d="M84 114 Q62 84 48 68 Q76 62 84 114 Z" fill="#34D399" opacity="0.65" />
        <path d="M56 46 L59 53 L66 56 L59 59 L56 66 L53 59 L46 56 L53 53 Z" fill="#10B981" opacity="0.7" />
        <circle cx="100" cy="44" r="4" fill="#FBBF24" />
      </svg>
    ),
  },
  {
    // 08: Video 4 — Rocket/paper-plane dotted swoop & confetti sparkles
    cardClass: 'from-orange-100 via-amber-50 to-rose-100 border-orange-300 hover:border-orange-500',
    topRibbonClass: 'from-orange-500 via-amber-500 to-rose-500',
    iconBoxClass: 'bg-orange-500 text-slate-950 border-orange-600',
    typeClass: 'text-orange-950',
    ctaClass: 'text-orange-950 bg-white/85 border-orange-300',
    icon: <Rocket className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <path d="M32 108 Q64 96 92 56" fill="none" stroke="#F97316" strokeWidth="3" strokeDasharray="5 6" strokeLinecap="round" opacity="0.7" />
        <polygon points="106,44 76,58 92,66 96,82" fill="#FB923C" opacity="0.85" />
        <polygon points="52,72 56,78 50,82 46,76" fill="#F43F5E" opacity="0.65" />
        <circle cx="72" cy="44" r="4.5" fill="#FBBF24" />
      </svg>
    ),
  },
  {
    // 09: UNESCO Video 5 — Concentric globe rings & golden harmony heart
    cardClass: 'from-indigo-100 via-blue-50 to-violet-100 border-indigo-300 hover:border-indigo-500',
    topRibbonClass: 'from-indigo-600 via-blue-500 to-violet-500',
    iconBoxClass: 'bg-indigo-600 text-white border-indigo-700',
    typeClass: 'text-indigo-950',
    ctaClass: 'text-indigo-950 bg-white/85 border-indigo-300',
    icon: <Globe className="w-5 h-5" aria-hidden="true" />,
    decorativeSvg: (
      <svg viewBox="0 0 120 120" className="w-28 h-28" aria-hidden="true">
        <circle cx="88" cy="86" r="32" fill="#C7D2FE" opacity="0.65" />
        <ellipse cx="88" cy="86" rx="16" ry="32" fill="none" stroke="#4F46E5" strokeWidth="2.5" opacity="0.65" />
        <line x1="56" y1="86" x2="120" y2="86" stroke="#4F46E5" strokeWidth="2.5" opacity="0.65" />
        <path d="M58 58 C58 52 50 52 50 58 C50 64 58 70 58 70 C58 70 66 64 66 58 C66 52 58 52 58 58 Z" fill="#FB7185" opacity="0.8" />
      </svg>
    ),
  },
];

export const AiEthicsLabView: React.FC<AiEthicsLabViewProps> = ({ language }) => {
  const lab = AI_ETHICS_LAB[language];

  const [activeModule, setActiveModule] = useState<AiEthicsModuleId>('m1');
  const [exploredModules, setExploredModules] = useState<Set<AiEthicsModuleId>>(() => new Set(['m1']));
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [language]);

  const selectModule = (id: AiEthicsModuleId) => {
    setActiveModule(id);
    setExploredModules((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    window.scrollTo({ top: 0 });
  };

  const markCurrentExplored = () => {
    setExploredModules((prev) => {
      if (prev.has(activeModule)) return prev;
      const next = new Set(prev);
      next.add(activeModule);
      return next;
    });
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice(lab.intro.readAloudUnsupported);
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const currentMeta = lab.intro.modulesMeta.find((m) => m.id === activeModule);
      const textToSpeak = `${lab.intro.heroTagline} ${lab.intro.introText} ${
        currentMeta ? `${currentMeta.fullTitle}. ${currentMeta.subtitle}` : ''
      }`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = SPEECH_LANG_MAP[language];
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setSpeechNotice(null);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
      setSpeechNotice(lab.intro.readAloudUnsupported);
    }
  };

  const exploredCount = exploredModules.size;
  const totalModules = lab.intro.modulesMeta.length;
  const exploredPercent = Math.round((exploredCount / totalModules) * 100);

  return (
    <div className="space-y-8">
      {/* Intro Hero Banner */}
      <section className="bg-gradient-to-br from-indigo-900 via-sky-800 to-teal-700 text-white rounded-3xl overflow-hidden border-2 border-amber-300 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-amber-300 text-slate-950 px-3 py-1 rounded-xl text-xs font-extrabold">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Erasmus+ SILENT · Digital with Respect</span>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {lab.intro.fullTitle}
            </h1>

            <p className="font-display text-lg sm:text-2xl font-extrabold text-amber-200">
              “{lab.intro.heroTagline}”
            </p>

            <p className="text-sky-50 text-base sm:text-lg leading-relaxed max-w-3xl">
              {lab.intro.introText}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleToggleSpeech}
                aria-pressed={isSpeaking}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-indigo-950 hover:bg-amber-100 font-extrabold text-xs sm:text-sm border-2 border-amber-300 shadow-sm"
              >
                {isSpeaking ? (
                  <VolumeX className="w-4 h-4 text-rose-600" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-indigo-700" aria-hidden="true" />
                )}
                <span>{isSpeaking ? lab.intro.readAloudStop : lab.intro.readAloudStart}</span>
              </button>
            </div>

            {speechNotice && (
              <p className="text-xs font-bold text-amber-200">{speechNotice}</p>
            )}

            <p className="text-xs text-sky-100 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
              <span>{lab.intro.noDataNotice}</span>
            </p>
          </div>

          <div className="lg:col-span-5 min-h-[240px] lg:min-h-full bg-indigo-950 border-t-2 lg:border-t-0 lg:border-l-2 border-amber-300/60">
            <AiEthicsBannerImage variant="hero-lab" alt={lab.intro.fullTitle} fallbackVisual="hero-lab" />
          </div>
        </div>
      </section>

      {/* Theoretical Background & Starting Resources */}
      <section
        aria-labelledby="lab-background-heading"
        className="bg-white/95 border-2 border-sky-300 rounded-3xl p-5 sm:p-6 shadow-sm space-y-5"
      >
        <div className="space-y-1.5">
          <h2
            id="lab-background-heading"
            className="font-display font-extrabold text-xl sm:text-2xl text-indigo-950 flex items-center gap-2.5"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </span>
            <span>{lab.intro.backgroundSectionTitle}</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-700 max-w-4xl">
            {lab.intro.backgroundSectionIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {lab.intro.backgroundResources.map((res, idx) => {
            const theme = BACKGROUND_CARD_THEMES[idx % BACKGROUND_CARD_THEMES.length];
            const cardNumber = String(idx + 1).padStart(2, '0');
            return (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative overflow-hidden bg-gradient-to-br ${theme.cardClass} border-2 rounded-2xl min-h-[176px] flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-150`}
              >
                {/* Colorful top accent ribbon */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topRibbonClass}`} />

                {/* Unique playful bottom-right motif per card */}
                <div className="pointer-events-none absolute -bottom-1 -right-1 opacity-90 group-hover:scale-105 transition-transform duration-200">
                  {theme.decorativeSvg}
                </div>

                <div className="relative z-10 p-4 pb-2 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shadow-sm shrink-0 group-hover:rotate-6 transition-transform duration-150 ${theme.iconBoxClass}`}
                      >
                        {theme.icon}
                      </span>
                      <span className={`text-xs font-extrabold truncate ${theme.typeClass}`}>
                        {res.typeLabel}
                      </span>
                    </div>
                    <span
                      className={`font-display text-sm font-extrabold tabular-nums opacity-80 shrink-0 ${theme.typeClass}`}
                      aria-hidden="true"
                    >
                      {cardNumber}
                    </span>
                  </div>

                  <p className="font-display font-extrabold text-sm sm:text-base text-slate-900 leading-snug pr-8">
                    {res.title}
                  </p>
                </div>

                <div className="relative z-10 px-4 pb-4 pt-2 flex items-center">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold shadow-xs transition-colors ${theme.ctaClass}`}
                  >
                    <span>{lab.intro.backgroundOpenLinkLabel}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-amber-100/90 via-yellow-50 to-orange-100/80 border-2 border-amber-300 rounded-2xl p-4 space-y-2">
          <p className="font-display font-extrabold text-sm text-amber-950 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>{lab.intro.backgroundGlossaryHeading}</span>
          </p>
          <p className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
            {lab.intro.backgroundGlossaryTerms.join(' · ')}
          </p>
        </div>
      </section>

      {/* Lab Overall Exploration Tracker + 10-Module Switcher */}
      <section
        aria-label={lab.intro.progressLabel}
        className="bg-white/95 border-2 border-indigo-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="font-display font-extrabold text-base sm:text-lg text-slate-900">
              {lab.intro.progressLabel}
            </p>
          </div>
          <span className="font-display font-extrabold text-indigo-800 text-sm sm:text-base tabular-nums">
            {lab.intro.modulesDoneLabel}: {exploredCount} / {totalModules} ({exploredPercent}%)
          </span>
        </div>

        <div className="w-full h-3 bg-slate-100 border border-indigo-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-sky-500 via-indigo-500 to-teal-500 transition-all duration-300 rounded-full"
            style={{ width: `${exploredPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {lab.intro.modulesMeta.map((mod) => {
            const isActive = mod.id === activeModule;
            const isExplored = exploredModules.has(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => selectModule(mod.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`text-left p-3 rounded-2xl border-2 transition-all flex flex-col justify-between gap-1 ${
                  isActive
                    ? 'bg-indigo-700 text-white border-indigo-950 shadow-sm'
                    : isExplored
                    ? 'bg-sky-50 text-slate-900 border-sky-400 hover:bg-sky-100'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-indigo-50'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wide ${
                      isActive ? 'text-amber-300' : 'text-indigo-700'
                    }`}
                  >
                    {lab.intro.modulePrefix} {mod.number}
                  </span>
                  {isExplored && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-amber-300' : 'text-emerald-600'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="font-display font-extrabold text-xs sm:text-sm leading-tight">
                  {mod.shortTitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Module Stage */}
      <div>
        {activeModule === 'm1' && (
          <Module1DiscoverView data={lab.module1} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm2' && (
          <Module2DilemmasView data={lab.module2} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm3' && (
          <Module3DetectiveView data={lab.module3} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm5' && (
          <Module5PrivacyView data={lab.module5} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm6' && (
          <Module6WellbeingView data={lab.module6} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm7' && (
          <Module7CreativityView data={lab.module7} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm8' && (
          <Module8GoldenRulesView data={lab.module8} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm9' && (
          <Module9AmbassadorMissionView data={lab.module9} onMarkActive={markCurrentExplored} />
        )}
        {activeModule === 'm10' && (
          <Module10WatchDiscussView data={lab.module10} onMarkActive={markCurrentExplored} />
        )}
      </div>
    </div>
  );
};
