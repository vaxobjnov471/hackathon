import { GraduationCap, Sparkles } from 'lucide-react';
import { SAMPLE_TOPICS } from '../data/sampleTopics';

export default function Header({
  activeSampleId,
  onSelectSample,
  isGenerating,
  backendOnline,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/25">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                AI Test Generator
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200/80">
                <Sparkles className="h-3 w-3" />
                Aqlli Tyutor
              </span>
              <span
                title={
                  backendOnline
                    ? 'Backend API faol (fayl yuklash va AI tahlil tayyor)'
                    : 'Offline demo rejim'
                }
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${
                  backendOnline
                    ? 'bg-emerald-50 text-emerald-700 ring-emerald-200/80'
                    : 'bg-amber-50 text-amber-700 ring-amber-200/80'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    backendOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                  }`}
                />
                {backendOnline ? 'Backend ulangan' : 'Offline demo'}
              </span>
            </div>
            <p className="text-sm text-slate-600">
              Mavzu bo‘yicha aqlli testlar va tushuntirishlar
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-slate-500">
            Namuna mavzular:
          </span>
          {SAMPLE_TOPICS.map((topic) => {
            const isActive = activeSampleId === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                disabled={isGenerating}
                onClick={() => onSelectSample(topic)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 ring-1 ring-inset ring-slate-200/70'
                }`}
              >
                <span>{topic.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
