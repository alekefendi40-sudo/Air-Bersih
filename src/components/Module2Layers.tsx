import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Play, RotateCcw } from 'lucide-react';
import { FILTER_MATERIALS } from '../data/mpiData';
import { FilterMaterial, MaterialId } from '../types/mpi';

interface Module2LayersProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextModule: () => void;
}

function MaterialPatternFill({ material }: { material: FilterMaterial }) {
  switch (material.visualPattern) {
    case 'pebbles':
      return (
        <g>
          <rect x="70" y="132" width="140" height="72" rx="6" fill="#CBD5E1" />
          {[
            [92, 152, 11],
            [118, 148, 13],
            [148, 154, 12],
            [176, 150, 11],
            [196, 160, 9],
            [86, 178, 10],
            [114, 180, 14],
            [144, 182, 11],
            [172, 178, 13],
            [194, 186, 10],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill={i % 2 === 0 ? '#64748B' : '#94A3B8'}
              stroke="#475569"
              strokeWidth="1.5"
            />
          ))}
        </g>
      );
    case 'fibers':
      return (
        <g>
          <rect x="70" y="132" width="140" height="72" rx="6" fill="#92400E" />
          {[142, 154, 166, 178, 190].map((y, idx) => (
            <path
              key={y}
              d={`M74 ${y} Q 105 ${y + (idx % 2 === 0 ? -7 : 7)}, 140 ${y} T 206 ${y}`}
              fill="none"
              stroke="#451A03"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
        </g>
      );
    case 'coarse_sand':
      return (
        <g>
          <rect x="70" y="132" width="140" height="72" rx="6" fill="#D6B88D" />
          {Array.from({ length: 28 }).map((_, i) => {
            const x = 80 + ((i * 23) % 122);
            const y = 142 + ((i * 17) % 52);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 3 === 0 ? 3 : 2}
                fill={i % 2 === 0 ? '#92400E' : '#B45309'}
                opacity="0.7"
              />
            );
          })}
        </g>
      );
    case 'charcoal':
      return (
        <g>
          <rect x="70" y="132" width="140" height="72" rx="6" fill="#1E293B" />
          {[
            [88, 152, 16, 12],
            [114, 146, 20, 14],
            [144, 150, 18, 13],
            [174, 148, 22, 15],
            [92, 176, 22, 14],
            [126, 174, 18, 16],
            [158, 178, 20, 14],
            [184, 174, 16, 15],
          ].map(([x, y, w, h], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="4"
              fill={i % 2 === 0 ? '#0F172A' : '#334155'}
              stroke="#475569"
              strokeWidth="1"
            />
          ))}
        </g>
      );
    case 'fine_sand':
      return (
        <g>
          <rect x="70" y="132" width="140" height="72" rx="6" fill="#F3E4C8" />
          {Array.from({ length: 40 }).map((_, i) => {
            const x = 76 + ((i * 19) % 128);
            const y = 138 + ((i * 13) % 60);
            return <circle key={i} cx={x} cy={y} r="1.3" fill="#B45309" opacity="0.55" />;
          })}
        </g>
      );
    case 'cotton':
      return (
        <g>
          <rect x="70" y="132" width="140" height="72" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          {[
            [96, 162, 20],
            [124, 158, 22],
            [154, 160, 22],
            [182, 164, 19],
            [110, 180, 18],
            [142, 182, 20],
            [170, 180, 18],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          ))}
        </g>
      );
  }
}

export function Module2Layers({
  isCompleted,
  onComplete,
  onBackHome,
  onNextModule,
}: Module2LayersProps) {
  const [selectedId, setSelectedId] = useState<MaterialId>('kerikil');
  const [testedIds, setTestedIds] = useState<MaterialId[]>([]);
  const [isTesting, setIsTesting] = useState(false);
  const [hasRunCurrent, setHasRunCurrent] = useState(false);

  const selectedMaterial =
    FILTER_MATERIALS.find((m) => m.id === selectedId) ?? FILTER_MATERIALS[0];

  const handleSelectMaterial = (id: MaterialId) => {
    setSelectedId(id);
    setHasRunCurrent(testedIds.includes(id));
    setIsTesting(false);
  };

  const handleRunSingleTest = () => {
    setIsTesting(true);
    setHasRunCurrent(false);

    window.setTimeout(() => {
      setIsTesting(false);
      setHasRunCurrent(true);
      if (!testedIds.includes(selectedId)) {
        const nextTested = [...testedIds, selectedId];
        setTestedIds(nextTested);
        if (nextTested.length === FILTER_MATERIALS.length && !isCompleted) {
          onComplete();
        }
      }
    }, 850);
  };

  const outputWaterColor = hasRunCurrent
    ? selectedMaterial.singleTestResult.waterTint
    : '#E2E8F0';

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 02</span>
            <span aria-hidden="true">·</span>
            <span>Eksplorasi Bahan Murah</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {testedIds.length}/{FILTER_MATERIALS.length} Bahan Diuji
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            2. Kenali Lapisan Filter
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Pilih setiap bahan murah di bawah ini, lalu tekan tombol uji untuk mengamati bagaimana air keruh dan berbau berubah saat melewati satu bahan saja.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <Check className="h-4 w-4 text-emerald-600" strokeWidth={2.5} />
              <span>Bagian Selesai</span>
            </span>
          )}
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>

      {/* Material Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {FILTER_MATERIALS.map((mat) => {
          const active = mat.id === selectedId;
          const tested = testedIds.includes(mat.id);
          return (
            <button
              key={mat.id}
              type="button"
              onClick={() => handleSelectMaterial(mat.id)}
              className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                active
                  ? 'border-sky-600 bg-sky-50/70'
                  : tested
                    ? 'border-emerald-300 bg-emerald-50/30 hover:border-emerald-400'
                    : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                  Rp{mat.costRp.toLocaleString('id-ID')}
                </span>
                {tested && (
                  <Check className="h-4 w-4 text-emerald-600 shrink-0" strokeWidth={2.5} />
                )}
              </div>
              <div className="text-sm font-semibold text-slate-900 leading-tight">
                {mat.shortName}
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Single-Layer Lab Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Animated Column Cutaway */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Tabung Uji Lapisan Tunggal
              </h2>
              <p className="text-xs text-slate-500">
                Air sungai awal: 140 NTU · Berbau menyengat (100%)
              </p>
            </div>
            <button
              type="button"
              onClick={handleRunSingleTest}
              disabled={isTesting}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isTesting ? (
                <span>Mengalirkan Air...</span>
              ) : hasRunCurrent ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  <span>Uji Ulang Bahan</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Uji Lapisan Ini</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-4 px-2">
            <svg
              viewBox="0 0 280 340"
              className="w-full max-w-[280px] h-auto"
              role="img"
              aria-label={`Simulasi uji lapisan ${selectedMaterial.name}`}
            >
              {/* Dirty input water */}
              <rect x="70" y="42" width="140" height="72" rx="4" fill="#92602E" opacity="0.88" />
              <text x="140" y="30" textAnchor="middle" className="fill-slate-600 text-[11px] font-medium">
                Air Sungai Keruh (140 NTU)
              </text>
              {/* Floating debris in dirty water */}
              <circle cx="95" cy="70" r="3.5" fill="#451A03" />
              <circle cx="155" cy="64" r="4" fill="#3F6212" />
              <circle cx="182" cy="86" r="3" fill="#451A03" />
              <ellipse cx="122" cy="92" rx="6" ry="2.5" fill="#365314" />

              {/* Filter material layer */}
              <MaterialPatternFill material={selectedMaterial} />

              {/* Glass cylinder outline */}
              <path
                d="M66 38 L66 218 L122 246 L122 260 L158 260 L158 246 L214 218 L214 38"
                fill="none"
                stroke="#334155"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Animated droplets while testing */}
              {isTesting && (
                <g>
                  <circle cx="140" cy="242" r="4.5" fill="#0284C7" className="animate-water-fall" />
                  <circle cx="132" cy="252" r="3.5" fill="#0284C7" className="animate-water-fall" />
                </g>
              )}

              {/* Collection beaker */}
              <path
                d="M90 272 L90 326 Q90 332 96 332 L184 332 Q190 332 190 326 L190 272"
                fill="none"
                stroke="#334155"
                strokeWidth="2.5"
              />
              {(hasRunCurrent || isTesting) && (
                <rect
                  x="93"
                  y="288"
                  width="94"
                  height="41"
                  rx="3"
                  fill={isTesting ? '#94A3B8' : outputWaterColor}
                  opacity="0.85"
                />
              )}
              <text x="140" y="313" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">
                {hasRunCurrent
                  ? `Hasil: ${selectedMaterial.singleTestResult.ntuAfter} NTU`
                  : isTesting
                    ? 'Menyaring...'
                    : 'Gelas Penampung'}
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Material Concept Card & Test Results */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  {selectedMaterial.mechanism} · {selectedMaterial.poreSizeLabel}
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                  {selectedMaterial.name}
                </h2>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">Perkiraan Harga</div>
                <div className="font-mono-tabular text-lg font-bold text-sky-700">
                  Rp{selectedMaterial.costRp.toLocaleString('id-ID')}
                </div>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
              <p>
                <span className="font-semibold text-slate-900">Fungsi Utama: </span>
                {selectedMaterial.primaryRole}.
              </p>
              <p>{selectedMaterial.description}</p>
              <p className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-slate-700">
                <span className="font-semibold text-slate-900">Cara Kerja: </span>
                {selectedMaterial.howItWorks}
              </p>
            </div>
          </div>

          {/* Single-Test Live Outcome Box */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-600">
              Hasil Uji Lapisan Tunggal
            </div>

            {hasRunCurrent ? (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="text-xs text-slate-500">Kekeruhan Akhir</div>
                    <div className="font-mono-tabular text-base font-bold text-slate-900">
                      {selectedMaterial.singleTestResult.ntuAfter} NTU
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Bau Berkurang</div>
                    <div className="font-mono-tabular text-base font-bold text-slate-900">
                      {selectedMaterial.singleTestResult.odorReductionPct}%
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Sampah Kasar</div>
                    <div className="text-sm font-semibold text-slate-900">
                      {selectedMaterial.singleTestResult.debrisTrapped ? 'Tertahan' : 'Lolos'}
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-2 border-t border-slate-200">
                  {selectedMaterial.singleTestResult.summary}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Tekan tombol <span className="font-semibold text-slate-700">“Uji Lapisan Ini”</span> di sebelah kiri untuk melihat pengaruh bahan ini secara langsung.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Navigation & Completion */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {!isCompleted ? (
            <span className="text-xs sm:text-sm text-slate-600">
              Uji semua {FILTER_MATERIALS.length} bahan ({testedIds.length}/{FILTER_MATERIALS.length}) untuk menuntaskan Bagian 2.
            </span>
          ) : (
            <button
              type="button"
              onClick={onNextModule}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <span>Lanjut ke Bagian 3: Rancang Filtermu</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
