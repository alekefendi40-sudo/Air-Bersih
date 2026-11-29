import { useState } from 'react';
import { ArrowRight, Check, Droplets, RotateCcw } from 'lucide-react';
import {
  HERO_RIVER_IMAGE,
  LAB_COMPARISON_IMAGE,
  MODULES_META,
} from '../data/mpiData';
import { CompletedModules, ModuleKey, SectionId } from '../types/mpi';

interface HomeViewProps {
  completed: CompletedModules;
  onSelectModule: (section: SectionId) => void;
  onResetProgress: () => void;
}

export function HomeView({ completed, onSelectModule, onResetProgress }: HomeViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [labImgError, setLabImgError] = useState(false);

  const completedCount = Object.values(completed).filter(Boolean).length;
  const nextRecommendedKey: ModuleKey =
    !completed.misteri
      ? 'misteri'
      : !completed.lapisan
        ? 'lapisan'
        : !completed.rancang
          ? 'rancang'
          : 'kuis';

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10 space-y-10">
      {/* Hero Problem Statement Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>IPA SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Pencemaran Air</span>
              <span aria-hidden="true">·</span>
              <span>Pembelajaran STEM Berurutan</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-tight">
              Misi Air Jernih: Selamatkan Air Sungai Sekolah
            </h1>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
              <p className="text-xs font-semibold text-amber-800 mb-1.5">
                Tantangan Utama
              </p>
              <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
                “Air sungai di belakang sekolah keruh dan berbau. Bisakah kita membuat filter air dari bahan murah?”
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Ikuti empat tahap penyelidikan dan rekayasa sains secara berurutan. Kamu akan menyelidiki sumber pencemaran sungai, menguji sifat bahan penyaring sederhana, merancang filter buatanmu sendiri, lalu menuntaskan kuis evaluasi.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs text-slate-500">Progres Misi Kamu</div>
              <div className="flex items-center gap-3">
                <span className="font-mono-tabular text-lg font-semibold text-slate-900">
                  {completedCount}/4 Bagian Selesai
                </span>
                <div className="w-28 h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                  <div
                    className="h-full bg-emerald-600 transition-all duration-300"
                    style={{ width: `${(completedCount / 4) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Ulangi Progres</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectModule(nextRecommendedKey)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {completedCount === 0
                    ? 'Mulai dari Bagian 1'
                    : completedCount === 4
                      ? 'Buka Kembali Bagian 4'
                      : `Lanjutkan Bagian ${MODULES_META.find((m) => m.key === nextRecommendedKey)?.number}`}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="relative flex-1 min-h-[240px] bg-slate-100">
            {!heroImgError ? (
              <img
                src={HERO_RIVER_IMAGE}
                alt="Kondisi sungai di belakang sekolah yang keruh dengan daun dan sampah plastik"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-amber-50 to-slate-200 text-center">
                <Droplets className="h-10 w-10 text-amber-700 mb-2" />
                <p className="text-sm font-semibold text-slate-800">
                  Sungai Belakang Sekolah
                </p>
                <p className="text-xs text-slate-600">
                  Air tampak cokelat keruh, berbuih ringan, dan berbau.
                </p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5">
              <p className="text-xs font-medium text-sky-200">
                Lokasi Pengamatan Lapangan
              </p>
              <p className="text-sm font-semibold text-white">
                Aliran sungai di belakang gedung kelas VII · Kekeruhan awal ~140 NTU
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sequential 4-Part Menu */}
      <section aria-labelledby="menu-berurutan-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="menu-berurutan-heading"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Alur Pembelajaran Berurutan
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Selesaikan keempat bagian dari nomor 1 hingga 4. Bagian yang tuntas ditandai dengan tanda centang hijau.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Target Kelayakan: Kekeruhan ≤ 15 NTU · Bebas Bau · Biaya ≤ Rp8.000
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MODULES_META.map((mod) => {
            const isDone = completed[mod.key];
            const isNext = mod.key === nextRecommendedKey && !isDone;
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => onSelectModule(mod.key)}
                className={`group text-left rounded-2xl border p-6 transition-all cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50/40 hover:border-emerald-400'
                    : isNext
                      ? 'border-sky-300 bg-white hover:border-sky-500'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-mono-tabular font-semibold text-slate-700">
                        Bagian 0{mod.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.stemFocus}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.estimatedMinutes} menit</span>
                    </div>

                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <Check className="h-4 w-4 text-emerald-600" strokeWidth={2.5} />
                        <span>Selesai</span>
                      </span>
                    ) : isNext ? (
                      <span className="text-xs font-semibold text-sky-700 shrink-0">
                        Tahap Berikutnya
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {mod.number}. {mod.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-sky-700 transition-colors">
                    {isDone ? 'Buka & Tinjau Ulang' : 'Mulai Bagian Ini'}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Target Comparison Visual Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl border border-slate-200 bg-white p-6">
        <div className="lg:col-span-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-[4/3]">
          {!labImgError ? (
            <img
              src={LAB_COMPARISON_IMAGE}
              alt="Perbandingan gelas kimia berisi air sungai keruh dan air jernih hasil filtrasi"
              referrerPolicy="no-referrer"
              onError={() => setLabImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center p-6 text-sm text-slate-600">
              Perbandingan Air Sungai Keruh vs Air Hasil Filtrasi Jernih
            </div>
          )}
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-medium text-slate-500">
            Target Rekayasa IPA · Standar Uji Sekolah
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Dari Air Sungai Keruh Menjadi Air Jernih Non-Konsumsi
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Dengan memanfaatkan bahan murah sekitar seperti batu kerikil, ijuk, pasir, arang batok kelapa, dan kapas pada botol bekas, kita dapat menurunkan kekeruhan dan menghilangkan bau sungai.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
            <div>
              <div className="text-xs text-slate-500">Kekeruhan Awal</div>
              <div className="font-mono-tabular text-base font-semibold text-amber-700 mt-0.5">
                ~140 NTU
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Target Jernih</div>
              <div className="font-mono-tabular text-base font-semibold text-emerald-700 mt-0.5">
                ≤ 18 NTU
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Target Bau</div>
              <div className="font-mono-tabular text-base font-semibold text-emerald-700 mt-0.5">
                Hilang ≥ 80%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Batas Biaya</div>
              <div className="font-mono-tabular text-base font-semibold text-sky-700 mt-0.5">
                ≤ Rp8.000
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
