import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, FlaskConical, Search } from 'lucide-react';
import {
  DIAGNOSIS_QUESTIONS,
  HERO_RIVER_IMAGE,
  RIVER_SAMPLE_POINTS,
} from '../data/mpiData';

interface Module1MysteryProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onNextModule: () => void;
}

export function Module1Mystery({
  isCompleted,
  onComplete,
  onBackHome,
  onNextModule,
}: Module1MysteryProps) {
  const [selectedPointId, setSelectedPointId] = useState<string>(RIVER_SAMPLE_POINTS[0].id);
  const [inspectedIds, setInspectedIds] = useState<string[]>([RIVER_SAMPLE_POINTS[0].id]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [imgError, setImgError] = useState(false);

  const selectedPoint =
    RIVER_SAMPLE_POINTS.find((p) => p.id === selectedPointId) ?? RIVER_SAMPLE_POINTS[0];

  const handleSelectPoint = (id: string) => {
    setSelectedPointId(id);
    if (!inspectedIds.includes(id)) {
      setInspectedIds((prev) => [...prev, id]);
    }
  };

  const handleSelectAnswer = (questionId: string, optionIdx: number) => {
    const nextAnswers = { ...answers, [questionId]: optionIdx };
    setAnswers(nextAnswers);

    const allPointsChecked = inspectedIds.length === RIVER_SAMPLE_POINTS.length;
    const allCorrect = DIAGNOSIS_QUESTIONS.every(
      (q) => nextAnswers[q.id] === q.correctIndex
    );
    if (allPointsChecked && allCorrect && !isCompleted) {
      onComplete();
    }
  };

  const allPointsChecked = inspectedIds.length === RIVER_SAMPLE_POINTS.length;
  const correctDiagCount = DIAGNOSIS_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const allDiagCorrect = correctDiagCount === DIAGNOSIS_QUESTIONS.length;

  // Trigger completion if student finishes inspecting 4th point after already answering questions
  const checkAndComplete = (nextInspected: string[]) => {
    if (
      nextInspected.length === RIVER_SAMPLE_POINTS.length &&
      allDiagCorrect &&
      !isCompleted
    ) {
      onComplete();
    }
  };

  const handlePinClick = (id: string) => {
    setSelectedPointId(id);
    if (!inspectedIds.includes(id)) {
      const next = [...inspectedIds, id];
      setInspectedIds(next);
      checkAndComplete(next);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 01</span>
            <span aria-hidden="true">·</span>
            <span>Investigasi Sains</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {inspectedIds.length}/4 Titik Sampel Diperiksa
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            1. Misteri Sungai Keruh
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Klik keempat titik pengamatan di sungai belakang sekolah untuk mengukur kekeruhan, pH, bau, dan menemukan sumber pencemaran air.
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

      {/* Stage + Lab Readout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive River Map Stage */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                Peta Pengambilan Sampel Sungai Sekolah
              </h2>
              <span className="text-xs text-slate-500">
                Pilih Titik A–D pada gambar
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={HERO_RIVER_IMAGE}
                  alt="Peta interaktif sungai di belakang sekolah dengan 4 titik sampel"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover brightness-95"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-emerald-50 via-amber-50 to-sky-100" />
              )}

              {/* Subtle darkening overlay for high-contrast pins */}
              <div className="absolute inset-0 bg-slate-950/15 pointer-events-none" />

              {RIVER_SAMPLE_POINTS.map((pt) => {
                const isSelected = pt.id === selectedPointId;
                const isInspected = inspectedIds.includes(pt.id);
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => handlePinClick(pt.id)}
                    style={{ left: `${pt.xPercent}%`, top: `${pt.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold shadow-md transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'bg-sky-600 text-white scale-105 ring-2 ring-white'
                        : isInspected
                          ? 'bg-white text-slate-900 border border-emerald-400 hover:scale-105'
                          : 'bg-amber-600 text-white hover:scale-105'
                    }`}
                  >
                    <span>{pt.code}</span>
                    {isInspected && (
                      <Check
                        className={`h-3.5 w-3.5 ${
                          isSelected ? 'text-white' : 'text-emerald-600'
                        }`}
                        strokeWidth={2.5}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick sample selector strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {RIVER_SAMPLE_POINTS.map((pt) => {
                const active = pt.id === selectedPointId;
                const done = inspectedIds.includes(pt.id);
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => handleSelectPoint(pt.id)}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-600 bg-sky-50 text-sky-900 font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate">{pt.code}</span>
                    {done ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Lab Inspector Deck */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-medium text-slate-500">
                {selectedPoint.code} · {selectedPoint.locationLabel}
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                {selectedPoint.title}
              </h2>
            </div>
            <FlaskConical className="h-5 w-5 text-sky-600 shrink-0 mt-1" />
          </div>

          {/* Numeric Lab Measurements */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-xs text-slate-500">Kekeruhan (Turbidimeter)</div>
              <div
                className={`font-mono-tabular text-xl font-bold mt-1 ${
                  selectedPoint.turbidityNtu > 80 ? 'text-amber-700' : 'text-slate-900'
                }`}
              >
                {selectedPoint.turbidityNtu} NTU
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Batas jernih ≤ 15 NTU
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-xs text-slate-500">Derajat Keasaman (pH)</div>
              <div
                className={`font-mono-tabular text-xl font-bold mt-1 ${
                  selectedPoint.phLevel > 7.8 || selectedPoint.phLevel < 6.5
                    ? 'text-amber-700'
                    : 'text-slate-900'
                }`}
              >
                pH {selectedPoint.phLevel.toFixed(1)}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Normal air sungai 6,5–7,5
              </div>
            </div>
          </div>

          {/* Qualitative Readings */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Kategori Pencemaran</span>
              <span className="font-semibold text-slate-900">
                Pencemaran {selectedPoint.pollutantCategory}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
              <span className="text-slate-500">Warna & Bau</span>
              <span className="font-medium text-slate-900 text-right">
                {selectedPoint.waterColorLabel} · {selectedPoint.odorLevel}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Eye className="h-4 w-4 text-sky-600" />
              <span>Pengamatan Mikroskop & Visual</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {selectedPoint.microObservation}
            </p>
          </div>

          <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
            <p>
              <span className="font-semibold text-slate-900">Analisis IPA: </span>
              {selectedPoint.findings}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Dugaan Sumber: </span>
              {selectedPoint.sourceCause}
            </p>
          </div>
        </div>
      </div>

      {/* Step 2: Kesimpulan Detektif Sungai */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Kesimpulan Investigasi Sungai
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Periksa keempat titik sampel di atas, lalu jawab 3 pertanyaan analisis berikut untuk menuntaskan Bagian 1.
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-semibold text-slate-600">
            {correctDiagCount}/3 Benar · {inspectedIds.length}/4 Titik Diperiksa
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DIAGNOSIS_QUESTIONS.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            const hasAnswered = chosen !== undefined;

            return (
              <div
                key={q.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-4"
              >
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-slate-500">
                    Pertanyaan {qIdx + 1}
                  </div>
                  <p className="text-sm font-medium text-slate-900 leading-snug">
                    {q.prompt}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = chosen === optIdx;
                      const showSuccess = isThisSelected && optIdx === q.correctIndex;
                      const showWrong = isThisSelected && optIdx !== q.correctIndex;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, optIdx)}
                          className={`w-full text-left rounded-lg border px-3 py-2 text-xs leading-relaxed transition-colors cursor-pointer ${
                            showSuccess
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                              : showWrong
                                ? 'border-rose-400 bg-rose-50 text-rose-900'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50/40'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {hasAnswered && (
                  <p
                    className={`text-xs leading-relaxed pt-2 border-t ${
                      isCorrect
                        ? 'border-emerald-200 text-emerald-800'
                        : 'border-rose-200 text-rose-700'
                    }`}
                  >
                    {isCorrect ? `Tepat! ${q.explanation}` : 'Belum tepat. Coba periksa kembali data sampel di atas dan pilih jawaban lain.'}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Action Bar */}
        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {!allPointsChecked && (
              <span className="text-xs text-amber-700 font-medium">
                Periksa seluruh 4 titik sampel ({inspectedIds.length}/4) agar investigasi tuntas.
              </span>
            )}
            {isCompleted && (
              <button
                type="button"
                onClick={onNextModule}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <span>Lanjut ke Bagian 2: Kenali Lapisan Filter</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
