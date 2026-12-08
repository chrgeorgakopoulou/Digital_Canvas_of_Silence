import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Globe,
  HeartHandshake,
  Newspaper,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ResourceAudience, ResourceTopic, TranslationBundle } from '../types/app';
import { filterTrustedResources } from '../utils/progress';
import { SafeIllustration } from './SafeIllustration';

interface TrustedResourcesViewProps {
  t: TranslationBundle;
}

const RESOURCE_CARD_TINTS = [
  'bg-sky-100/95 border-sky-300',
  'bg-teal-100/95 border-teal-300',
  'bg-amber-100/95 border-amber-300',
  'bg-violet-100/95 border-violet-300',
];

function renderTopicIcon(topic: ResourceTopic): React.ReactNode {
  switch (topic) {
    case 'online-safety':
      return <ShieldCheck className="w-5 h-5 text-sky-800" aria-hidden="true" />;
    case 'cyberbullying':
      return <HeartHandshake className="w-5 h-5 text-teal-800" aria-hidden="true" />;
    case 'digital-citizenship':
      return <Globe className="w-5 h-5 text-indigo-800" aria-hidden="true" />;
    case 'media-literacy':
      return <Newspaper className="w-5 h-5 text-amber-800" aria-hidden="true" />;
    case 'ai-ethics':
      return <Sparkles className="w-5 h-5 text-violet-800" aria-hidden="true" />;
  }
}

export const TrustedResourcesView: React.FC<TrustedResourcesViewProps> = ({ t }) => {
  const [selectedTopic, setSelectedTopic] = useState<ResourceTopic | 'all'>('all');
  const [selectedAudience, setSelectedAudience] = useState<ResourceAudience | 'all'>('all');

  const topicKeys: ResourceTopic[] = [
    'online-safety',
    'cyberbullying',
    'digital-citizenship',
    'media-literacy',
    'ai-ethics',
  ];

  const audienceKeys: ResourceAudience[] = ['students', 'educators-families'];

  const filteredItems = filterTrustedResources(
    t.resources.items,
    selectedTopic,
    selectedAudience
  );

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-cyan-100/95 via-sky-100/95 to-teal-100/95 border-2 border-cyan-300 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                {t.resources.heading}
              </h1>
              <p className="text-base sm:text-lg text-slate-800 max-w-3xl leading-relaxed">
                {t.resources.intro}
              </p>
            </div>

            <div className="bg-amber-100/85 border-2 border-amber-300 rounded-2xl p-4 flex items-start gap-3 text-sm sm:text-base text-amber-950 font-medium">
              <BookOpen className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{t.resources.externalNotice}</p>
            </div>
          </div>

          <div className="lg:col-span-5 h-52 sm:h-60 rounded-2xl overflow-hidden border-2 border-cyan-300 shadow-sm">
            <SafeIllustration illustration="resources-library" alt={t.resources.heading} />
          </div>
        </div>

        {/* Filters */}
        <div className="pt-5 space-y-4 border-t-2 border-cyan-200/80">
          <div>
            <div className="text-xs font-extrabold text-slate-700 mb-2">
              {t.resources.filterTopicLabel}
            </div>
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label={t.resources.filterTopicLabel}
            >
              <button
                type="button"
                onClick={() => setSelectedTopic('all')}
                aria-pressed={selectedTopic === 'all'}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors border ${
                  selectedTopic === 'all'
                    ? 'bg-indigo-700 border-indigo-800 text-white shadow-sm'
                    : 'bg-indigo-50/90 border-indigo-200 text-slate-900 hover:bg-indigo-100'
                }`}
              >
                {t.resources.allTopics}
              </button>
              {topicKeys.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  aria-pressed={selectedTopic === topic}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors border ${
                    selectedTopic === topic
                      ? 'bg-indigo-700 border-indigo-800 text-white shadow-sm'
                      : 'bg-indigo-50/90 border-indigo-200 text-slate-900 hover:bg-indigo-100'
                  }`}
                >
                  {t.resources.topicLabels[topic]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold text-slate-700 mb-2">
              {t.resources.filterAudienceLabel}
            </div>
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label={t.resources.filterAudienceLabel}
            >
              <button
                type="button"
                onClick={() => setSelectedAudience('all')}
                aria-pressed={selectedAudience === 'all'}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors border ${
                  selectedAudience === 'all'
                    ? 'bg-teal-700 border-teal-800 text-white shadow-sm'
                    : 'bg-teal-50/90 border-teal-200 text-slate-900 hover:bg-teal-100'
                }`}
              >
                {t.resources.allAudiences}
              </button>
              {audienceKeys.map((aud) => (
                <button
                  key={aud}
                  type="button"
                  onClick={() => setSelectedAudience(aud)}
                  aria-pressed={selectedAudience === aud}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition-colors border ${
                    selectedAudience === aud
                      ? 'bg-teal-700 border-teal-800 text-white shadow-sm'
                      : 'bg-teal-50/90 border-teal-200 text-slate-900 hover:bg-teal-100'
                  }`}
                >
                  {t.resources.audienceLabels[aud]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-amber-50/95 border-2 border-amber-300 rounded-3xl p-8 text-center space-y-4 shadow-sm">
          <p className="text-base text-slate-800 font-semibold">{t.resources.emptyFilter}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedTopic('all');
              setSelectedAudience('all');
            }}
            className="px-5 py-2.5 rounded-xl bg-indigo-700 text-white font-bold text-sm hover:bg-indigo-800"
          >
            {t.resources.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const primaryTopic = item.topics[0];
            const cardTint = RESOURCE_CARD_TINTS[idx % RESOURCE_CARD_TINTS.length];
            return (
              <article
                key={item.id}
                className={`${cardTint} border-2 rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-5`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-50/90 border-2 border-indigo-200 flex items-center justify-center shrink-0">
                      {renderTopicIcon(primaryTopic)}
                    </div>
                    <span className="text-xs font-extrabold text-slate-700 text-right">
                      {item.organization}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-extrabold text-slate-900 leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t-2 border-slate-900/10">
                  <div className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    <div className="font-bold text-slate-900">
                      {item.topics.map((tp) => t.resources.topicLabels[tp]).join(' · ')}
                    </div>
                    <div className="font-medium">
                      {item.audienceLabel}
                      {item.ageRangeNote ? ` · ${item.ageRangeNote}` : ''}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">
                        {t.resources.languagePrefix}
                      </span>{' '}
                      <span className="font-medium">{item.resourceLanguageNote}</span>
                    </div>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.resources.openResource}: ${item.organization} — ${item.title} (${t.resources.opensInNewTab})`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-800 hover:bg-teal-700 text-white text-sm font-bold transition-colors shadow-sm"
                  >
                    <span>{t.resources.openResource}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
