import { useEffect, useState } from 'react';
import { HomeView } from './components/HomeView';
import { Module1Mystery } from './components/Module1Mystery';
import { Module2Layers } from './components/Module2Layers';
import { Module3Designer } from './components/Module3Designer';
import { Module4Quiz } from './components/Module4Quiz';
import { TopBar } from './components/TopBar';
import { CompletedModules, ModuleKey, SectionId } from './types/mpi';

const STORAGE_KEY = 'misi_air_jernih_completed_v1';

const DEFAULT_COMPLETED: CompletedModules = {
  misteri: false,
  lapisan: false,
  rancang: false,
  kuis: false,
};

function loadCompletedFromStorage(): CompletedModules {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_COMPLETED;
    const parsed = JSON.parse(raw) as Partial<CompletedModules>;
    return {
      misteri: Boolean(parsed.misteri),
      lapisan: Boolean(parsed.lapisan),
      rancang: Boolean(parsed.rancang),
      kuis: Boolean(parsed.kuis),
    };
  } catch {
    return DEFAULT_COMPLETED;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [completed, setCompleted] = useState<CompletedModules>(loadCompletedFromStorage);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage quota or restricted-context errors
    }
  }, [completed]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkCompleted = (key: ModuleKey) => {
    setCompleted((prev) => {
      if (prev[key]) return prev;
      return { ...prev, [key]: true };
    });
  };

  const handleResetProgress = () => {
    setCompleted(DEFAULT_COMPLETED);
  };

  const handleStartNext = () => {
    if (!completed.misteri) handleNavigate('misteri');
    else if (!completed.lapisan) handleNavigate('lapisan');
    else if (!completed.rancang) handleNavigate('rancang');
    else handleNavigate('kuis');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeSection={activeSection}
        completed={completed}
        onNavigate={handleNavigate}
        onStartNext={handleStartNext}
      />

      <div className="flex-1">
        {activeSection === 'home' && (
          <HomeView
            completed={completed}
            onSelectModule={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeSection === 'misteri' && (
          <Module1Mystery
            isCompleted={completed.misteri}
            onComplete={() => handleMarkCompleted('misteri')}
            onBackHome={() => handleNavigate('home')}
            onNextModule={() => handleNavigate('lapisan')}
          />
        )}

        {activeSection === 'lapisan' && (
          <Module2Layers
            isCompleted={completed.lapisan}
            onComplete={() => handleMarkCompleted('lapisan')}
            onBackHome={() => handleNavigate('home')}
            onNextModule={() => handleNavigate('rancang')}
          />
        )}

        {activeSection === 'rancang' && (
          <Module3Designer
            isCompleted={completed.rancang}
            onComplete={() => handleMarkCompleted('rancang')}
            onBackHome={() => handleNavigate('home')}
            onNextModule={() => handleNavigate('kuis')}
          />
        )}

        {activeSection === 'kuis' && (
          <Module4Quiz
            isCompleted={completed.kuis}
            onComplete={() => handleMarkCompleted('kuis')}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white py-5 px-4 sm:px-6 mt-12">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>Misi Air Jernih · Media Pembelajaran Interaktif STEM IPA SMP Kelas VII</span>
          <span>Materi Pencemaran Air &amp; Rekayasa Filter Bahan Murah</span>
        </div>
      </footer>
    </div>
  );
}
