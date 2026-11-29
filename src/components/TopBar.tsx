import { Check, ArrowLeft } from 'lucide-react';
import { MODULES_META } from '../data/mpiData';
import { CompletedModules, ModuleKey, SectionId } from '../types/mpi';

interface TopBarProps {
  activeSection: SectionId;
  completed: CompletedModules;
  onNavigate: (section: SectionId) => void;
  onStartNext: () => void;
}

export function TopBar({ activeSection, completed, onNavigate, onStartNext }: TopBarProps) {
  const completedCount = Object.values(completed).filter(Boolean).length;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
        >
          Misi Air Jernih
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navigasi Bagian Pembelajaran"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {MODULES_META.map((mod) => {
            const isActive = activeSection === mod.key;
            const isDone = completed[mod.key as ModuleKey];
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => onNavigate(mod.key)}
                className={`inline-flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-sky-700 font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>{mod.shortTitle}</span>
                {isDone && (
                  <Check
                    className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          {activeSection === 'home' ? (
            <button
              type="button"
              onClick={onStartNext}
              className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              {completedCount === 4
                ? 'Ulasan Kuis'
                : completedCount === 0
                  ? 'Mulai Bagian 1'
                  : `Lanjut Bagian ${Math.min(4, completedCount + 1)}`}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <ArrowLeft className="h-4 w-4 text-slate-600 shrink-0" />
              <span>Kembali ke Beranda</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
