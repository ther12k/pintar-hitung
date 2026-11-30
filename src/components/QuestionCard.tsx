import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Delete,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { formatLambangBilangan, uraiNilaiTempat } from '../domain/numberWords';
import { checkQuestionAnswer } from '../domain/questionGenerator';
import type { MathQuestion } from '../domain/types';
import { DIFFICULTY_LABELS } from '../domain/adaptiveEngine';
import { speakIndonesian } from '../utils/speech';
import { BaseTenBlocks } from './BaseTenBlocks';

interface QuestionCardProps {
  question: MathQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswered: (result: { isCorrect: boolean; usedHint: boolean; answer: string }) => void;
  onNext: () => void;
  nextLabel?: string;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswered,
  onNext,
  nextLabel = 'Soal Berikutnya',
}: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [typedDigits, setTypedDigits] = useState<string>('');
  const [orderedPicks, setOrderedPicks] = useState<number[]>([]);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [attemptsOnThisQuestion, setAttemptsOnThisQuestion] = useState<number>(0);
  const [hasReported, setHasReported] = useState<boolean>(false);

  // Reset local state whenever question changes
  useEffect(() => {
    setSelectedOption('');
    setTypedDigits('');
    setOrderedPicks([]);
    setRevealedHints(0);
    setStatus('idle');
    setAttemptsOnThisQuestion(0);
    setHasReported(false);
  }, [question.id]);

  const isDigitInputMode = question.kind === 'write-number-digits';
  const isOrderMode = question.kind === 'order-sequence' && Boolean(question.orderVisual);
  const currentAnswer = isDigitInputMode
    ? typedDigits
    : isOrderMode
      ? orderedPicks.map((n) => formatLambangBilangan(n)).join(', ')
      : selectedOption;

  const activeFocusPlace =
    revealedHints > 0 ? question.hints[revealedHints - 1]?.focusPlace ?? null : null;

  const handleRevealNextHint = () => {
    if (revealedHints < question.hints.length) {
      setRevealedHints((prev) => prev + 1);
    }
  };

  const handleSubmit = (overrideAnswer?: string) => {
    if (status === 'correct') return;
    const candidate = (overrideAnswer ?? currentAnswer).trim();
    if (!candidate) return;

    const isCorrect = checkQuestionAnswer(question, candidate);
    const nextAttemptCount = attemptsOnThisQuestion + 1;
    setAttemptsOnThisQuestion(nextAttemptCount);

    if (isCorrect) {
      setStatus('correct');
      if (!hasReported) {
        setHasReported(true);
        onAnswered({
          isCorrect: nextAttemptCount === 1,
          usedHint: revealedHints > 0 || nextAttemptCount > 1,
          answer: candidate,
        });
      }
    } else {
      setStatus('wrong');
      // Otomatis buka langkah panduan pertama agar siswa langsung terbantu
      if (revealedHints === 0) {
        setRevealedHints(1);
      }
      if (!hasReported && nextAttemptCount >= 2) {
        // Tetap beri kesempatan mencoba lagi, namun catat percobaan gagal pertama untuk mesin adaptif
        setHasReported(true);
        onAnswered({
          isCorrect: false,
          usedHint: true,
          answer: candidate,
        });
      }
    }
  };

  const handleSelectOption = (option: string) => {
    if (status === 'correct') return;
    setSelectedOption(option);
    if (status === 'wrong') {
      setStatus('idle');
    }
  };

  const handleKeypadDigit = (digit: string) => {
    if (status === 'correct') return;
    if (typedDigits.length >= 4) return;
    setTypedDigits((prev) => prev + digit);
    if (status === 'wrong') setStatus('idle');
  };

  const handleKeypadBackspace = () => {
    if (status === 'correct') return;
    setTypedDigits((prev) => prev.slice(0, -1));
    if (status === 'wrong') setStatus('idle');
  };

  const diffInfo = DIFFICULTY_LABELS[question.difficulty];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 space-y-6 shadow-xs">
      {/* Clean unboxed metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2 text-sm text-slate-600 tabular-nums">
          <span className="font-bold text-slate-900">
            Soal {questionNumber} dari {totalQuestions}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-sky-700">{diffInfo.name}</span>
        </div>

        <button
          type="button"
          onClick={() => speakIndonesian(question.prompt)}
          className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <Volume2 className="w-4 h-4 text-sky-600" />
          Bacakan Soal
        </button>
      </div>

      {/* Prompt & Context */}
      <div className="space-y-2">
        {question.contextNote && (
          <p className="text-sm text-slate-500">{question.contextNote}</p>
        )}
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {question.prompt}
        </h2>
      </div>

      {/* Visual Kubus Satuan for cube-count questions */}
      {question.cubeVisual && (
        <BaseTenBlocks
          ratusan={question.cubeVisual.ratusan}
          puluhan={question.cubeVisual.puluhan}
          satuan={question.cubeVisual.satuan}
          interactive={false}
          hideAnswerReadout={status !== 'correct'}
          highlightPlace={activeFocusPlace}
          compact
        />
      )}

      {/* Visual Place Value Table (Tabel 1.3 / 1.4 Hal. 16-17) */}
      {question.placeValueVisual && (() => {
        const pv = uraiNilaiTempat(question.placeValueVisual.number);
        const isFour = question.placeValueVisual.number >= 1000;
        const cells = isFour
          ? [
              { key: 'ribuan', label: 'Ribuan', digit: pv.ribuan, bg: 'bg-indigo-50 border-indigo-200 text-indigo-900' },
              { key: 'ratusan', label: 'Ratusan', digit: pv.ratusan, bg: 'bg-sky-50 border-sky-200 text-sky-900' },
              { key: 'puluhan', label: 'Puluhan', digit: pv.puluhan, bg: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
              { key: 'satuan', label: 'Satuan', digit: pv.satuan, bg: 'bg-amber-50 border-amber-200 text-amber-900' },
            ]
          : [
              { key: 'ratusan', label: 'Ratusan', digit: pv.ratusan, bg: 'bg-sky-50 border-sky-200 text-sky-900' },
              { key: 'puluhan', label: 'Puluhan', digit: pv.puluhan, bg: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
              { key: 'satuan', label: 'Satuan', digit: pv.satuan, bg: 'bg-amber-50 border-amber-200 text-amber-900' },
            ];

        return (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
            <p className="text-xs font-semibold text-slate-600">
              Kartu Nilai Tempat Bilangan {pv.formattedNumber}:
            </p>
            <div className={`grid gap-2.5 ${isFour ? 'grid-cols-4' : 'grid-cols-3'}`}>
              {cells.map((cell) => {
                const isFocused = activeFocusPlace === cell.key || activeFocusPlace === 'all';
                return (
                  <div
                    key={cell.key}
                    className={`rounded-xl border p-3 text-center transition-all ${cell.bg} ${
                      isFocused ? 'ring-2 ring-amber-400' : ''
                    }`}
                  >
                    <p className="text-xs font-bold opacity-80">{cell.label}</p>
                    <p className="font-mono text-2xl sm:text-3xl font-extrabold tabular-nums mt-0.5">
                      {cell.digit}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* Visual Side-by-Side Comparison (Hal. 21-23) */}
      {question.compareVisual && (() => {
        const leftStr = formatLambangBilangan(question.compareVisual.left);
        const rightStr = formatLambangBilangan(question.compareVisual.right);
        const centerSymbol =
          question.kind === 'compare-symbol'
            ? selectedOption || '?'
            : question.compareVisual.left > question.compareVisual.right
              ? '>'
              : question.compareVisual.left < question.compareVisual.right
                ? '<'
                : '=';
        return (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5 max-w-xl mx-auto">
              <div className="rounded-2xl bg-white border border-sky-200 p-3.5 sm:p-4 text-center">
                {question.compareVisual.leftLabel && (
                  <p className="text-xs font-bold text-sky-700 mb-1">
                    {question.compareVisual.leftLabel}
                  </p>
                )}
                <p className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                  {leftStr}
                </p>
              </div>

              <div
                aria-label="Simbol perbandingan"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center font-mono text-2xl sm:text-3xl font-extrabold text-amber-900"
              >
                {question.kind === 'compare-story' && status !== 'correct' ? 'vs' : centerSymbol}
              </div>

              <div className="rounded-2xl bg-white border border-emerald-200 p-3.5 sm:p-4 text-center">
                {question.compareVisual.rightLabel && (
                  <p className="text-xs font-bold text-emerald-700 mb-1">
                    {question.compareVisual.rightLabel}
                  </p>
                )}
                <p className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                  {rightStr}
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Answer Interaction Zone */}
      {isOrderMode && question.orderVisual ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-700">
                Ketuk kartu bilangan di bawah ini sesuai urutannya (
                {question.orderVisual.direction === 'asc'
                  ? 'Terkecil → Terbesar'
                  : 'Terbesar → Terkecil'}
                ):
              </p>
              {orderedPicks.length > 0 && status !== 'correct' && (
                <button
                  type="button"
                  onClick={() => {
                    setOrderedPicks([]);
                    if (status === 'wrong') setStatus('idle');
                  }}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Ulangi Urutan
                </button>
              )}
            </div>

            {/* Ordered Answer Slots */}
            <div
              className={`grid gap-2.5 ${
                question.orderVisual.numbers.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
              }`}
            >
              {question.orderVisual.numbers.map((_, slotIdx) => {
                const picked = orderedPicks[slotIdx];
                return (
                  <div
                    key={slotIdx}
                    className={`min-h-[64px] rounded-2xl border-2 p-2.5 flex flex-col items-center justify-center text-center transition-colors ${
                      picked !== undefined
                        ? status === 'correct'
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                          : 'bg-sky-50 border-sky-500 text-sky-950'
                        : 'bg-white border-dashed border-slate-300 text-slate-400'
                    }`}
                  >
                    <span className="text-[11px] font-bold opacity-75">Urutan #{slotIdx + 1}</span>
                    <span className="font-mono text-xl font-extrabold tabular-nums mt-0.5">
                      {picked !== undefined ? formatLambangBilangan(picked) : '·'}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Available Number Cards to Tap */}
            <div className="flex flex-wrap gap-2.5 pt-1" role="group" aria-label="Pilihan bilangan untuk diurutkan">
              {question.orderVisual.numbers.map((num) => {
                const isUsed = orderedPicks.includes(num);
                const label = question.orderVisual?.labels?.[num];
                return (
                  <button
                    key={num}
                    type="button"
                    disabled={isUsed || status === 'correct'}
                    aria-label={`Pilih bilangan ${formatLambangBilangan(num)}${label ? ` (${label})` : ''}`}
                    onClick={() => {
                      setOrderedPicks((prev) => [...prev, num]);
                      if (status === 'wrong') setStatus('idle');
                    }}
                    className={`min-h-[54px] px-5 py-2.5 rounded-2xl border-2 font-mono text-lg font-extrabold tabular-nums transition-all ${
                      isUsed
                        ? 'bg-slate-200 border-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-white border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-slate-900 active:scale-95 shadow-xs'
                    }`}
                  >
                    <span>{formatLambangBilangan(num)}</span>
                    {label && (
                      <span className="block font-sans text-[11px] font-semibold text-slate-500">
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {status !== 'correct' && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleRevealNextHint}
                  disabled={revealedHints >= question.hints.length}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  {revealedHints === 0
                    ? 'Butuh Panduan Langkah?'
                    : revealedHints < question.hints.length
                      ? `Buka Langkah ${revealedHints + 1} dari ${question.hints.length}`
                      : 'Semua Langkah Terbuka'}
                </button>

                <button
                  type="button"
                  disabled={orderedPicks.length !== question.orderVisual.numbers.length}
                  onClick={() => handleSubmit()}
                  className="min-h-[48px] px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white text-base font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  Periksa Jawaban
                </button>
              </div>
            )}
          </div>
        </div>
      ) : isDigitInputMode ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-4">
            {/* Visual Place-Value Boxes matching Aktivitas Kelompok 1.2 (Hal. 9) */}
            {(() => {
              const pureDigits = typedDigits.replace(/\D/g, '');
              const isFour = pureDigits.length === 4;
              const boxes = isFour
                ? [
                    { label: 'Ribuan', val: pureDigits[0] ?? '·', color: 'border-indigo-300 bg-indigo-50/70 text-indigo-900' },
                    { label: 'Ratusan', val: pureDigits[1] ?? '·', color: 'border-sky-300 bg-sky-50/70 text-sky-900' },
                    { label: 'Puluhan', val: pureDigits[2] ?? '·', color: 'border-emerald-300 bg-emerald-50/70 text-emerald-900' },
                    { label: 'Satuan', val: pureDigits[3] ?? '·', color: 'border-amber-300 bg-amber-50/70 text-amber-900' },
                  ]
                : [
                    { label: 'Ratusan', val: pureDigits[0] ?? '·', color: 'border-sky-300 bg-sky-50/70 text-sky-900' },
                    { label: 'Puluhan', val: pureDigits[1] ?? '·', color: 'border-emerald-300 bg-emerald-50/70 text-emerald-900' },
                    { label: 'Satuan', val: pureDigits[2] ?? '·', color: 'border-amber-300 bg-amber-50/70 text-amber-900' },
                  ];
              return (
                <div className={`grid gap-2.5 ${isFour ? 'grid-cols-4' : 'grid-cols-3'}`}>
                  {boxes.map((box) => (
                    <div
                      key={box.label}
                      className={`rounded-xl border px-3 py-2 text-center ${box.color}`}
                    >
                      <p className="text-[11px] font-bold opacity-80">{box.label}</p>
                      <p className="font-mono text-2xl font-extrabold tabular-nums mt-0.5">
                        {box.val}
                      </p>
                    </div>
                  ))}
                </div>
              );
            })()}

            <div>
              <label
                htmlFor={`digit-input-${question.id}`}
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                Ketik atau ketuk angka lambang bilangannya:
              </label>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <input
                  id={`digit-input-${question.id}`}
                  type="text"
                  inputMode="numeric"
                  value={typedDigits}
                  disabled={status === 'correct'}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/[^0-9.]/g, '').slice(0, 5);
                    setTypedDigits(cleaned);
                    if (status === 'wrong') setStatus('idle');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && typedDigits.trim()) {
                      handleSubmit();
                    }
                  }}
                  placeholder="Contoh: 170 atau 1.000"
                  className="flex-1 min-h-[56px] px-4 rounded-2xl bg-white border-2 border-slate-300 focus:border-sky-600 focus:outline-none font-mono text-2xl font-bold text-slate-900 tracking-wider tabular-nums"
                />
                <button
                  type="button"
                  disabled={status === 'correct' || !typedDigits.trim()}
                  onClick={() => handleSubmit()}
                  className="min-h-[56px] px-6 rounded-2xl bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white font-bold text-base transition-colors whitespace-nowrap shrink-0"
                >
                  Periksa Jawaban
                </button>
              </div>
            </div>

            {/* Tactile Tablet Number Keypad */}
            <div className="grid grid-cols-6 sm:grid-cols-11 gap-2" role="group" aria-label="Papan angka cepat">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  disabled={status === 'correct'}
                  onClick={() => handleKeypadDigit(digit)}
                  className="min-h-[48px] rounded-xl bg-white hover:bg-sky-50 active:scale-95 border border-slate-200 font-mono text-lg font-bold text-slate-800 transition-all disabled:opacity-40"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                aria-label="Hapus satu angka"
                disabled={status === 'correct' || typedDigits.length === 0}
                onClick={handleKeypadBackspace}
                className="min-h-[48px] rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 flex items-center justify-center transition-colors disabled:opacity-40"
              >
                <Delete className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Pilihan jawaban">
            {(question.options ?? []).map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrectChoice = status === 'correct' && option === question.correctAnswer;
              const isWrongChoice = status === 'wrong' && isSelected;
              const letter = String.fromCharCode(65 + idx);

              let btnStyle =
                'bg-white border-slate-200 text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
              if (isCorrectChoice) {
                btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200';
              } else if (isWrongChoice) {
                btnStyle = 'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-100';
              } else if (isSelected) {
                btnStyle = 'bg-sky-50 border-sky-600 text-sky-950 ring-2 ring-sky-200';
              }

              const compareTextHelper: Record<string, string> = {
                '>': 'Lebih besar dari (>)',
                '<': 'Lebih kecil dari (<)',
                '=': 'Sama dengan (=)',
              };
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={status === 'correct'}
                  onClick={() => handleSelectOption(option)}
                  className={`min-h-[60px] p-4 rounded-2xl border-2 text-left flex items-center gap-3.5 transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${btnStyle}`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-bold text-sm flex items-center justify-center shrink-0 ${
                      isCorrectChoice
                        ? 'bg-emerald-600 text-white'
                        : isWrongChoice
                          ? 'bg-rose-500 text-white'
                          : isSelected
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-base font-semibold leading-snug tabular-nums">
                    {question.kind === 'compare-symbol' && compareTextHelper[option]
                      ? compareTextHelper[option]
                      : option}
                  </span>
                </button>
              );
            })}
          </div>

          {status !== 'correct' && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={handleRevealNextHint}
                disabled={revealedHints >= question.hints.length}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Lightbulb className="w-4 h-4 text-amber-600" />
                {revealedHints === 0
                  ? 'Butuh Panduan Langkah?'
                  : revealedHints < question.hints.length
                    ? `Buka Langkah ${revealedHints + 1} dari ${question.hints.length}`
                    : 'Semua Langkah Terbuka'}
              </button>

              <button
                type="button"
                disabled={!selectedOption}
                onClick={() => handleSubmit()}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white text-base font-bold transition-colors whitespace-nowrap shrink-0"
              >
                Periksa Jawaban
              </button>
            </div>
          )}
        </div>
      )}

      {/* Hint trigger for digit input mode */}
      {isDigitInputMode && status !== 'correct' && (
        <div>
          <button
            type="button"
            onClick={handleRevealNextHint}
            disabled={revealedHints >= question.hints.length}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-semibold inline-flex items-center gap-2 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-4 h-4 text-amber-600" />
            {revealedHints === 0
              ? 'Lihat Panduan Langkah demi Langkah'
              : revealedHints < question.hints.length
                ? `Buka Langkah ${revealedHints + 1} dari ${question.hints.length}`
                : 'Semua Langkah Terbuka'}
          </button>
        </div>
      )}

      {/* Step-by-step Guided Tutor Drawer */}
      {revealedHints > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 sm:p-5 space-y-3"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-950 font-display font-bold text-base">
              <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Panduan Langkah demi Langkah</span>
            </div>
            <span className="text-xs font-semibold text-amber-800 tabular-nums">
              {revealedHints}/{question.hints.length} langkah
            </span>
          </div>

          <ol className="space-y-2.5">
            {question.hints.slice(0, revealedHints).map((hint) => (
              <li
                key={hint.stepNumber}
                className="flex items-start gap-3 bg-white rounded-xl border border-amber-200/80 p-3"
              >
                <span className="w-7 h-7 rounded-lg bg-amber-500 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                  {hint.stepNumber}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{hint.title}</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{hint.explanation}</p>
                </div>
              </li>
            ))}
          </ol>

          {revealedHints < question.hints.length && status !== 'correct' && (
            <button
              type="button"
              onClick={handleRevealNextHint}
              className="text-sm font-bold text-amber-800 hover:text-amber-950 underline underline-offset-4"
            >
              Tampilkan Langkah {revealedHints + 1}
            </button>
          )}
        </motion.div>
      )}

      {/* Dual-coded Feedback Banner */}
      {status === 'wrong' && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3"
        >
          <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-rose-900">
              Belum tepat, yuk coba lagi!
            </p>
            <p className="text-sm text-rose-800">
              Perhatikan Panduan Langkah di atas untuk mengecek angka Ratusan, Puluhan, dan Satuannya.
            </p>
          </div>
        </motion.div>
      )}

      {status === 'correct' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18 }}
          role="status"
          className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-base font-bold text-emerald-950">Jawaban Tepat!</p>
              <p className="text-sm text-emerald-900 leading-relaxed">
                {question.successExplanation}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onNext}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            {nextLabel}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
