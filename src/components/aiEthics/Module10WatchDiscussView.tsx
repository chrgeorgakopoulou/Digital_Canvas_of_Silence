import React from 'react';
import {
  ExternalLink,
  Globe,
  PlayCircle,
} from 'lucide-react';
import { AiEthicsLabBundle } from '../../data/aiEthics/types';
import { AiEthicsBannerImage } from './AiEthicsVisuals';

interface Module10WatchDiscussViewProps {
  data: AiEthicsLabBundle['module10'];
  onMarkActive?: () => void;
}

export const Module10WatchDiscussView: React.FC<Module10WatchDiscussViewProps> = ({
  data,
  onMarkActive,
}) => {
  return (
    <section aria-labelledby="m10-heading" className="space-y-8">
      <div className="bg-gradient-to-r from-sky-800 via-indigo-800 to-teal-700 text-white rounded-3xl overflow-hidden shadow-sm border-2 border-sky-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center">
            <h2 id="m10-heading" className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
              {data.heading}
            </h2>
            <p className="text-sky-50 text-base sm:text-lg leading-relaxed max-w-3xl">{data.intro}</p>
          </div>
          <div className="lg:col-span-4 min-h-[180px] bg-indigo-950 border-t-2 lg:border-t-0 lg:border-l-2 border-sky-300/60">
            <AiEthicsBannerImage variant="ambassador-badge" alt={data.heading} fallbackVisual="watch-unesco" />
          </div>
        </div>
      </div>

      {/* UNESCO Video Card (non-autoplay privacy-enhanced embed + direct safe fallback link) */}
      <article className="bg-white border-2 border-sky-300 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-sky-100 text-sky-950 font-extrabold text-xs border border-sky-300 mb-2">
                <PlayCircle className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                <span>{data.videoSourceLabel}</span>
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                {data.videoTitle}
              </h3>
            </div>
            <a
              href={data.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onMarkActive?.()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-extrabold text-xs sm:text-sm shrink-0"
            >
              <span>{data.openVideoButton}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="aspect-video w-full rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-900">
            <iframe
              src={data.videoEmbedUrl}
              title={data.videoTitle}
              className="w-full h-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 sm:p-5 space-y-1.5">
            <p className="font-display font-extrabold text-amber-950 text-base">
              {data.videoSummaryHeading}
            </p>
            <p className="text-sm sm:text-base text-slate-900 leading-relaxed">
              {data.videoSummaryText}
            </p>
          </div>
        </div>
      </article>

      {/* Official Resources Split Into Two Clear Sections */}
      <article className="bg-white border-2 border-teal-400 rounded-3xl p-6 sm:p-7 shadow-sm space-y-6">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Globe className="w-6 h-6 text-teal-700 shrink-0" aria-hidden="true" />
          <span>{data.resourcesHeading}</span>
        </h3>

        <div className="space-y-3">
          <h4 className="font-display text-lg font-extrabold text-sky-900 border-b-2 border-sky-200 pb-1.5">
            {data.euHeading}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.euResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-sky-50/80 hover:bg-sky-100 border-2 border-sky-300 rounded-2xl p-4 flex items-start justify-between gap-3 transition-colors"
              >
                <div>
                  <p className="font-display font-extrabold text-base text-slate-900 group-hover:text-indigo-900">
                    {res.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">{res.description}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-sky-700 shrink-0 mt-1" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-display text-lg font-extrabold text-teal-900 border-b-2 border-teal-200 pb-1.5">
            {data.unescoCoeHeading}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.unescoCoeResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-teal-50/80 hover:bg-teal-100 border-2 border-teal-300 rounded-2xl p-4 flex items-start justify-between gap-3 transition-colors"
              >
                <div>
                  <p className="font-display font-extrabold text-base text-slate-900 group-hover:text-teal-950">
                    {res.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">{res.description}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-teal-700 shrink-0 mt-1" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
};
