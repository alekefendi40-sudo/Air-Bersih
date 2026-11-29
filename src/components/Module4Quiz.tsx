import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/mpiData';

interface Module4QuizProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
}

const PASSING_CORRECT_COUNT = 5;

export function Module4Quiz({
  isCompleted,
  onComplete,
  onBackHome,
}: Module4QuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const selectedForCurrent = selectedOptions[currentQuestion.id];
  const isCurrentChecked = Boolean(checkedQuestions[currentQuestion.id]);
  const isCurrentCorrect = selectedForCurrent === currentQuestion.correctIndex;

  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => selectedOptions[q.id] === q.correctIndex
  ).length;
  const scorePct = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
  const passed = correctCount >= PASSING_CORRECT_COUNT;

  const handleSelectOption = (optIdx: number) => {
    if (isCurrentChecked) return;
    setSelectedOptions((prev) => ({
      ...prev,
      [currentQuestion.id]: optIdx,
    }));
  };

  const handleCheckAnswer = () => {
    if (selectedForCurrent === undefined) return;
    setCheckedQuestions((prev) => ({
      ...prev,
      [currentQuestion.id]: true,
    }));
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
      if (passed && !isCompleted) {
        onComplete();
      }
    }
  };

  const handleRetryQuiz = () => {
    setCurrentIdx(0);
    setSelectedOptions({});
    setCheckedQuestions({});
    setShowSummary(false);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian 04</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi Pemahaman</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{QUIZ_QUESTIONS.length} Soal IPA</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            4. Kuis Air Jernih
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Uji pemahamanmu tentang pencemaran air sungai, prinsip kerja lapisan filter murah, dan keselamatan penggunaan air hasil saringan.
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

      {!showSummary ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          {/* Progress Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="text-xs font-medium text-slate-500">
              Topik: <span className="font-semibold text-slate-800">{currentQuestion.topic}</span>
            </div>
            <div className="font-mono-tabular text-xs font-semibold text-slate-600">
              Soal {currentIdx + 1} dari {QUIZ_QUESTIONS.length}
            </div>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((opt, optIdx) => {
              const isSelected = selectedForCurrent === optIdx;
              const isCorrectOption = optIdx === currentQuestion.correctIndex;

              let styleClass =
                'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
              if (isCurrentChecked) {
                if (isCorrectOption) {
                  styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                } else if (isSelected && !isCorrectOption) {
                  styleClass = 'border-rose-400 bg-rose-50 text-rose-950';
                } else {
                  styleClass = 'border-slate-200 bg-slate-50 text-slate-500';
                }
              } else if (isSelected) {
                styleClass = 'border-sky-600 bg-sky-50 text-sky-950 font-semibold';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isCurrentChecked}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left rounded-xl border px-4 py-3.5 text-sm leading-relaxed transition-colors flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-slate-500 mt-0.5 shrink-0">
                      {String.fromCharCode(65 + optIdx)}.
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isCurrentChecked && isCorrectOption && (
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" strokeWidth={2.5} />
                  )}
                  {isCurrentChecked && isSelected && !isCorrectOption && (
                    <X className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" strokeWidth={2.5} />
                  )}
                </button>
              );
            })}
          </div>

          {isCurrentChecked && (
            <div
              className={`rounded-xl border p-4 text-sm leading-relaxed ${
                isCurrentCorrect
                  ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                  : 'border-amber-300 bg-amber-50/70 text-amber-950'
              }`}
            >
              <span className="font-bold block mb-1">
                {isCurrentCorrect ? 'Jawaban Benar!' : 'Kurang Tepat.'}
              </span>
              {currentQuestion.explanation}
            </div>
          )}

          {/* Quiz Navigation Controls */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </button>

            <div className="flex items-center gap-3">
              {!isCurrentChecked ? (
                <button
                  type="button"
                  disabled={selectedForCurrent === undefined}
                  onClick={handleCheckAnswer}
                  className="rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-45 transition-colors cursor-pointer"
                >
                  Cek Jawaban
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
                >
                  <span>
                    {currentIdx < QUIZ_QUESTIONS.length - 1
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil Kuis'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Hasil Evaluasi Kuis Air Jernih
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                {passed
                  ? 'Bagus! Pemahaman Pencemaran & Filter Air Tuntas'
                  : 'Terus Berlatih! Ulangi Kuis untuk Menuntaskan Bagian 4'}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {passed
                  ? 'Kamu menjawab minimal 5 dari 8 soal dengan tepat sehingga Bagian 4 ditandai selesai.'
                  : `Dibutuhkan minimal ${PASSING_CORRECT_COUNT} jawaban benar dari ${QUIZ_QUESTIONS.length} soal untuk menuntaskan bagian ini.`}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-right">
              <div className="text-xs text-slate-500">Skor Akhir</div>
              <div
                className={`font-mono-tabular text-3xl font-bold ${
                  passed ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {scorePct}
              </div>
              <div className="font-mono-tabular text-xs text-slate-600">
                {correctCount}/{QUIZ_QUESTIONS.length} Benar
              </div>
            </div>
          </div>

          {/* Review list */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Ringkasan Jawaban
            </h3>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const chosen = selectedOptions[q.id];
                const right = chosen === q.correctIndex;
                return (
                  <div key={q.id} className="p-4 bg-white space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-slate-900">
                        <span className="font-mono-tabular text-slate-500 mr-2">
                          0{idx + 1}.
                        </span>
                        {q.question}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                          right ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {right ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Benar</span>
                          </>
                        ) : (
                          <>
                            <X className="h-3.5 w-3.5" />
                            <span>Salah</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-700">Kunci: </span>
                      {q.options[q.correctIndex]} — {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleRetryQuiz}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Kuis</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
