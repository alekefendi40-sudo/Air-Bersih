import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  evaluateFilterDesign,
  FILTER_MATERIALS,
  MATERIAL_BY_ID,
  MAX_BUDGET_RP,
} from '../data/mpiData';
import { MaterialId, SimulationOutcome } from '../types/mpi';

interface Module3DesignerProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextModule: () => void;
}

const SLOT_LABELS = [
  'Lapisan 1 (Paling Atas)',
  'Lapisan 2',
  'Lapisan 3',
  'Lapisan 4',
  'Lapisan 5 (Paling Bawah)',
];

function renderSvgLayer(materialId: MaterialId | null, slotIndex: number) {
  const yStart = 88 + slotIndex * 36;
  if (!materialId) {
    return (
      <g key={slotIndex}>
        <rect
          x="74"
          y={yStart}
          width="132"
          height="32"
          rx="4"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeDasharray="4 3"
          strokeWidth="1.2"
        />
        <text
          x="140"
          y={yStart + 20}
          textAnchor="middle"
          className="fill-slate-400 text-[10px] font-medium"
        >
          Slot {slotIndex + 1} Kosong
        </text>
      </g>
    );
  }

  const mat = MATERIAL_BY_ID[materialId];
  const textColor =
    materialId === 'arang_aktif' || materialId === 'ijuk' ? '#FFFFFF' : '#0F172A';

  return (
    <g key={slotIndex}>
      <rect
        x="74"
        y={yStart}
        width="132"
        height="32"
        rx="4"
        fill={mat.visualColor}
        stroke="#475569"
        strokeWidth="1"
      />
      <text
        x="140"
        y={yStart + 20}
        textAnchor="middle"
        fill={textColor}
        className="text-[10.5px] font-semibold"
      >
        {mat.shortName}
      </text>
    </g>
  );
}

export function Module3Designer({
  isCompleted,
  onComplete,
  onBackHome,
  onNextModule,
}: Module3DesignerProps) {
  const [slots, setSlots] = useState<(MaterialId | null)[]>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [outcome, setOutcome] = useState<SimulationOutcome | null>(null);

  const filledCount = slots.filter(Boolean).length;
  const currentCostRp = slots.reduce((sum, id) => {
    return id ? sum + MATERIAL_BY_ID[id].costRp : sum;
  }, 0);
  const isOverBudget = currentCostRp > MAX_BUDGET_RP;

  const handleAssignMaterial = (materialId: MaterialId) => {
    setOutcome(null);
    const next = [...slots];
    // Assign to selectedSlotIdx if empty or explicitly selected, else advance to next empty
    next[selectedSlotIdx] = materialId;
    setSlots(next);

    const nextEmpty = next.findIndex((s, i) => i > selectedSlotIdx && s === null);
    if (nextEmpty !== -1) {
      setSelectedSlotIdx(nextEmpty);
    } else if (selectedSlotIdx < 4) {
      setSelectedSlotIdx(selectedSlotIdx + 1);
    }
  };

  const handleMoveSlot = (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= slots.length) return;
    setOutcome(null);
    const next = [...slots];
    const temp = next[idx];
    next[idx] = next[targetIdx];
    next[targetIdx] = temp;
    setSlots(next);
    setSelectedSlotIdx(targetIdx);
  };

  const handleClearSlot = (idx: number) => {
    setOutcome(null);
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
    setSelectedSlotIdx(idx);
  };

  const handleResetAll = () => {
    setSlots([null, null, null, null, null]);
    setSelectedSlotIdx(0);
    setOutcome(null);
    setIsSimulating(false);
  };

  const handleRunSimulation = () => {
    if (filledCount === 0) return;
    setIsSimulating(true);
    setOutcome(null);

    window.setTimeout(() => {
      const result = evaluateFilterDesign(slots);
      setIsSimulating(false);
      setOutcome(result);
      if (result.success && !isCompleted) {
        onComplete();
      }
    }, 1000);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 03</span>
            <span aria-hidden="true">·</span>
            <span>Rekayasa &amp; Simulasi STEM</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              Anggaran Maksimal Rp{MAX_BUDGET_RP.toLocaleString('id-ID')}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            3. Rancang Filtermu
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Susun lapisan filter di dalam botol bekas dari paling atas hingga paling bawah. Pastikan air hasil jernih (≤ 18 NTU), tidak berbau, aliran lancar, dan hemat biaya!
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

      {/* Main Engineering Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Layer Builder & Material Rack */}
        <div className="lg:col-span-7 space-y-6">
          {/* 5-Slot Stack Builder */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Susunan Lapisan Botol Filter
                </h2>
                <p className="text-xs text-slate-500">
                  Klik salah satu slot di bawah, lalu pilih bahan dari rak untuk mengisinya.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Kosongkan</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {slots.map((matId, idx) => {
                const mat = matId ? MATERIAL_BY_ID[matId] : null;
                const isSelected = selectedSlotIdx === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedSlotIdx(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSlotIdx(idx);
                      }
                    }}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50/60'
                        : 'border-slate-200 bg-slate-50/40 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-tabular text-xs font-semibold text-slate-500 w-5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-500">
                          {SLOT_LABELS[idx]}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {mat ? `${mat.name} (Rp${mat.costRp.toLocaleString('id-ID')})` : 'Belum dipilih — klik bahan di bawah'}
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-1 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveSlot(idx, -1)}
                        aria-label={`Geser lapisan ${idx + 1} ke atas`}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-default"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === slots.length - 1}
                        onClick={() => handleMoveSlot(idx, 1)}
                        aria-label={`Geser lapisan ${idx + 1} ke bawah`}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-default"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      {mat && (
                        <button
                          type="button"
                          onClick={() => handleClearSlot(idx)}
                          aria-label={`Hapus bahan pada lapisan ${idx + 1}`}
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Budget Counter Strip */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-600">
                Total Biaya Bahan ({filledCount}/5 Lapisan)
              </div>
              <div
                className={`font-mono-tabular text-base font-bold ${
                  isOverBudget ? 'text-rose-600' : 'text-slate-900'
                }`}
              >
                Rp{currentCostRp.toLocaleString('id-ID')} / Rp{MAX_BUDGET_RP.toLocaleString('id-ID')}
              </div>
            </div>
          </section>

          {/* Affordable Material Rack */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Rak Bahan Murah
              </h2>
              <span className="text-xs text-sky-700 font-medium">
                Mengisi: {SLOT_LABELS[selectedSlotIdx]}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FILTER_MATERIALS.map((mat) => (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => handleAssignMaterial(mat.id)}
                  className="text-left rounded-xl border border-slate-200 bg-white p-3.5 hover:border-sky-500 hover:bg-sky-50/40 transition-colors cursor-pointer flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-900">
                      {mat.name}
                    </div>
                    <div className="text-xs text-slate-500 leading-snug">
                      {mat.poreSizeLabel}
                    </div>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-sky-700 shrink-0">
                    Rp{mat.costRp.toLocaleString('id-ID')}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Bottle Simulator & Live Evaluation */}
        <div className="lg:col-span-5 space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Simulasi Uji Aliran Air
              </h2>
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={filledCount === 0 || isSimulating}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="h-4 w-4" />
                <span>{isSimulating ? 'Menyaring...' : 'Tuang Air Keruh & Uji'}</span>
              </button>
            </div>

            {/* Bottle Filter SVG */}
            <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-4 px-2">
              <svg
                viewBox="0 0 280 390"
                className="w-full max-w-[270px] h-auto"
                role="img"
                aria-label="Diagram botol filter air 5 lapisan"
              >
                {/* Dirty river water input */}
                <rect x="74" y="34" width="132" height="46" rx="4" fill="#92602E" opacity="0.9" />
                <text x="140" y="24" textAnchor="middle" className="fill-slate-600 text-[11px] font-medium">
                  Air Sungai Keruh (140 NTU)
                </text>
                <circle cx="96" cy="54" r="3" fill="#451A03" />
                <circle cx="152" cy="48" r="3.5" fill="#3F6212" />
                <ellipse cx="126" cy="64" rx="6" ry="2.5" fill="#365314" />

                {/* 5 Filter Layer Slots */}
                {slots.map((matId, idx) => renderSvgLayer(matId, idx))}

                {/* Inverted Plastic Bottle Outline */}
                <path
                  d="M68 28 L68 272 L122 300 L122 314 L158 314 L158 300 L212 272 L212 28"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Animated droplets when running */}
                {isSimulating && (
                  <g>
                    <circle cx="140" cy="296" r="4" fill="#0284C7" className="animate-water-fall" />
                    <circle cx="132" cy="306" r="3" fill="#0284C7" className="animate-water-fall" />
                  </g>
                )}

                {/* Clogged warning indicator inside SVG */}
                {outcome?.clogged && (
                  <text
                    x="140"
                    y="75"
                    textAnchor="middle"
                    className="fill-white text-[10px] font-bold"
                  >
                    TERSUMBAT DI ATAS!
                  </text>
                )}

                {/* Output Collection Beaker */}
                <path
                  d="M90 326 L90 378 Q90 384 96 384 L184 384 Q190 384 190 378 L190 326"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2.5"
                />
                {(outcome || isSimulating) && (
                  <rect
                    x="93"
                    y="340"
                    width="94"
                    height="41"
                    rx="3"
                    fill={isSimulating ? '#94A3B8' : outcome?.outputHex ?? '#E2E8F0'}
                    opacity="0.9"
                  />
                )}
                <text
                  x="140"
                  y="364"
                  textAnchor="middle"
                  className="fill-slate-900 text-[11px] font-semibold"
                >
                  {isSimulating
                    ? 'Menampung...'
                    : outcome
                      ? `${outcome.clarityLabel} (${outcome.turbidityNtu} NTU)`
                      : 'Gelas Hasil'}
                </text>
              </svg>
            </div>

            {/* Outcome Metrics & Diagnostics */}
            {outcome ? (
              <div
                className={`rounded-xl border p-4 space-y-4 ${
                  outcome.success
                    ? 'border-emerald-300 bg-emerald-50/60'
                    : 'border-amber-300 bg-amber-50/60'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {outcome.success ? (
                    <Check className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" strokeWidth={2.5} />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {outcome.statusTitle}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {outcome.success
                        ? 'Selamat! Desain filtermu efektif, lancar, dan hemat biaya.'
                        : 'Perbaiki susunan atau pilihan bahan berdasarkan analisis di bawah ini, lalu uji lagi.'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200/80 text-xs">
                  <div>
                    <span className="text-slate-500 block">Kekeruhan Hasil</span>
                    <span className="font-mono-tabular font-bold text-slate-900">
                      {outcome.turbidityNtu} NTU ({outcome.clarityLabel})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Kondisi Bau</span>
                    <span className="font-mono-tabular font-bold text-slate-900">
                      {outcome.odorLabel} ({outcome.odorPct}%)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Laju Aliran</span>
                    <span className="font-semibold text-slate-900">
                      {outcome.flowRateLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Total Biaya</span>
                    <span className="font-mono-tabular font-bold text-slate-900">
                      Rp{outcome.totalCostRp.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 pt-2 border-t border-slate-200/80 text-xs leading-relaxed">
                  {outcome.feedbackItems.map((item, idx) => (
                    <li
                      key={idx}
                      className={
                        item.type === 'success'
                          ? 'text-emerald-900'
                          : item.type === 'error'
                            ? 'text-rose-800 font-medium'
                            : 'text-amber-900'
                      }
                    >
                      • {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 leading-relaxed space-y-1.5">
                <p className="font-semibold text-slate-800">Petunjuk Rekayasa:</p>
                <p>
                  Ingat prinsip dari Bagian 2: susun bahan berpori besar di paling atas untuk menahan sampah kasar, arang aktif untuk menyerap bau, pasir untuk menahan lumpur halus, dan kapas/kasa di paling bawah agar serbuk bahan tidak bocor.
                </p>
              </div>
            )}

            {/* Safety Reminder */}
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs text-sky-950 leading-relaxed">
              <span className="font-semibold">Catatan Keselamatan IPA: </span>
              Air jernih hasil filter sederhana cocok untuk mencuci alat atau menyiram tanaman. Untuk air minum, air wajib direbus hingga mendidih guna membunuh bakteri.
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Footer Nav */}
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
              Rancang susunan yang menghasilkan air jernih, bebas bau, dan ≤ Rp8.000 untuk menuntaskan Bagian 3.
            </span>
          ) : (
            <button
              type="button"
              onClick={onNextModule}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <span>Lanjut ke Bagian 4: Kuis Air Jernih</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
