import { useEffect, useId, useRef, useState } from 'react';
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
import { PatternVisual } from './PatternVisual';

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
  const answerGroup = useId();
  const prompt = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const previousQuestionId = useRef(question.id);

  // Reset local state whenever question changes
  useEffect(() => {
    setSelectedOption('');
    setTypedDigits('');
    setOrderedPicks([]);
    setRevealedHints(0);
    setStatus('idle');
    setAttemptsOnThisQuestion(0);
    setHasReported(false);
    if (previousQuestionId.current !== question.id) {
      previousQuestionId.current = question.id;
      prompt.current?.focus();
    }
  }, [question.id]);

  useEffect(() => {
    if (status === 'correct') nextButton.current?.focus();
  }, [status]);

  const isDigitInputMode =
    question.kind === 'write-number-digits' ||
    question.kind === 'addition-input' ||
    question.kind === 'subtraction-input' ||
    question.kind === 'missing-value-input' ||
    question.kind === 'pattern-number-input';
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
    <div className="club-card min-w-0 space-y-6 p-4 sm:p-7">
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
        <h2 ref={prompt} tabIndex={-1} className="club-heading scroll-mt-4 font-display text-xl leading-snug font-bold sm:text-2xl">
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

      {/* Visual Addition Helper (Hal. 40 - 49: Susun Panjang, Susun Pendek, Sifat) */}
      {question.additionVisual && (() => {
        const { a, b, mode, propertyLabel, showCarryHint } = question.additionVisual;
        const aInfo = uraiNilaiTempat(a);
        const bInfo = uraiNilaiTempat(b);
        const isThreeDigit = a >= 100 || b >= 100 || a + b >= 100;
        const isOperandThreeDigit = a >= 100 || b >= 100;

        if (mode === 'sifat') {
          return (
            <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-4 sm:p-5 text-center space-y-1.5">
              <p className="text-xs font-semibold text-sky-800">Pola Operasi Hitung Penjumlahan</p>
              <p className="font-mono text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
                {propertyLabel ?? `${a} + ${b}`}
              </p>
            </div>
          );
        }

        if (mode === 'susun-panjang') {
          return (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
                <span>Cara Bersusun Panjang</span>
                {showCarryHint && (
                  <span className="text-amber-700 font-bold">Perhatikan jumlah satuannya!</span>
                )}
              </div>
              <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200 p-4 font-mono text-base sm:text-lg font-bold text-slate-800 space-y-1.5 tabular-nums">
                <div className="flex items-center justify-between gap-2">
                  <span>{formatLambangBilangan(a)} =</span>
                  <span className="text-sky-800">
                    {isOperandThreeDigit
                      ? `${aInfo.ratusanValue} + ${aInfo.puluhanValue} + ${aInfo.satuanValue}`
                      : `${aInfo.puluhanValue} + ${aInfo.satuanValue}`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b-2 border-slate-300 pb-2">
                  <span>{formatLambangBilangan(b)} =</span>
                  <span className="text-emerald-800">
                    {isOperandThreeDigit
                      ? `${bInfo.ratusanValue} + ${bInfo.puluhanValue} + ${bInfo.satuanValue}`
                      : `${bInfo.puluhanValue} + ${bInfo.satuanValue}`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 text-slate-500">
                  <span>Hasil =</span>
                  <span className={status === 'correct' ? 'text-emerald-700 font-extrabold' : ''}>
                    {status === 'correct'
                      ? question.correctAnswer
                      : isOperandThreeDigit
                        ? '? + ? + ?'
                        : '? + ?'}
                  </span>
                </div>
              </div>
            </div>
          );
        }

        const carryToTens = aInfo.satuan + bInfo.satuan >= 10;
        const carryToHundreds =
          isThreeDigit && aInfo.puluhan + bInfo.puluhan + (carryToTens ? 1 : 0) >= 10;
        const showCarryBadge =
          (showCarryHint || carryToTens || carryToHundreds) &&
          (revealedHints >= 2 || status === 'correct');
        return (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
              <span>Cara Bersusun Pendek</span>
              <span>Hitung dari kolom Satuan (kanan)</span>
            </div>
            <div className="max-w-xs mx-auto bg-white rounded-xl border border-slate-200 p-4 font-mono tabular-nums">
              <div className={`grid gap-2 text-center text-xs font-sans font-bold mb-1 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                <span aria-hidden="true" />
                {isThreeDigit && <span className="text-sky-700">Ratusan</span>}
                <span className="text-emerald-700">Puluhan</span>
                <span className="text-amber-700">Satuan</span>
              </div>

              {showCarryBadge && (
                <div className={`grid gap-2 text-center text-xs font-extrabold mb-1 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                  <span aria-hidden="true" />
                  {isThreeDigit &&
                    (carryToHundreds ? (
                      <span className="text-rose-600 bg-rose-50 border border-rose-200 rounded-md py-0.5">+1</span>
                    ) : (
                      <span aria-hidden="true" />
                    ))}
                  {carryToTens ? (
                    <span className="text-rose-600 bg-rose-50 border border-rose-200 rounded-md py-0.5">+1</span>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <span aria-hidden="true" />
                </div>
              )}

              <div className={`grid gap-2 text-center text-2xl font-extrabold text-slate-900 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                <span aria-hidden="true" />
                {isThreeDigit && <span>{a >= 100 ? aInfo.ratusan : ''}</span>}
                <span>{aInfo.puluhan}</span>
                <span>{aInfo.satuan}</span>
              </div>
              <div className={`grid gap-2 text-center text-2xl font-extrabold text-slate-900 border-b-2 border-slate-400 pb-1.5 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                <span className="text-sky-700">+</span>
                {isThreeDigit && <span>{b >= 100 ? bInfo.ratusan : ''}</span>}
                <span>{bInfo.puluhan}</span>
                <span>{bInfo.satuan}</span>
              </div>
              <div className={`grid gap-2 text-center text-2xl font-extrabold pt-1.5 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'} ${status === 'correct' ? 'text-emerald-700' : 'text-slate-400'}`}>
                <span aria-hidden="true" />
                {isThreeDigit && (
                  <span>{status === 'correct' ? uraiNilaiTempat(a + b).ratusan : '?'}</span>
                )}
                <span>{status === 'correct' ? uraiNilaiTempat(a + b).puluhan : '?'}</span>
                <span>{status === 'correct' ? uraiNilaiTempat(a + b).satuan : '?'}</span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Visual Subtraction Helper (Hal. 50 - 55 & Bab 3 Hal. 105 - 107: Susun Panjang, Susun Pendek, Cara Samping) */}
      {question.subtractionVisual && (() => {
        const { a, b, mode, showBorrowHint } = question.subtractionVisual;
        const aInfo = uraiNilaiTempat(a);
        const bInfo = uraiNilaiTempat(b);
        const resInfo = uraiNilaiTempat(a - b);
        const isThreeDigit = a >= 100 || b >= 100;
        const borrowFromTens = aInfo.satuan < bInfo.satuan;
        const tensAfterUnitBorrow = aInfo.puluhan - (borrowFromTens ? 1 : 0);
        const borrowFromHundreds = isThreeDigit && tensAfterUnitBorrow < bInfo.puluhan;
        const adjHundreds = aInfo.ratusan - (borrowFromHundreds ? 1 : 0);
        const adjTens = tensAfterUnitBorrow + (borrowFromHundreds ? 10 : 0);
        const adjUnits = aInfo.satuan + (borrowFromTens ? 10 : 0);
        const hasAnyBorrow = borrowFromTens || borrowFromHundreds;

        if (mode === 'cara-samping') {
          return (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2 text-center">
              <p className="text-xs font-semibold text-slate-600">Cara Mendatar (Cara Samping)</p>
              <p className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums">
                {formatLambangBilangan(a)} − {formatLambangBilangan(b)} ={' '}
                <span className={status === 'correct' ? 'text-emerald-700' : 'text-sky-700'}>
                  {status === 'correct' ? question.correctAnswer : '?'}
                </span>
              </p>
              <p className="text-xs text-slate-500">
                {isThreeDigit
                  ? `Kurangi satuan (${aInfo.satuan} − ${bInfo.satuan}), puluhan (${aInfo.puluhan} − ${bInfo.puluhan}), dan ratusan (${aInfo.ratusan} − ${bInfo.ratusan})`
                  : `Kurangi satuan (${aInfo.satuan} − ${bInfo.satuan}) lalu puluhannya (${aInfo.puluhan} − ${bInfo.puluhan})`}
              </p>
            </div>
          );
        }

        if (mode === 'susun-panjang') {
          const revealExpandedBorrow =
            (showBorrowHint || hasAnyBorrow) && (revealedHints >= 1 || status === 'correct');
          return (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
                <span>Pengurangan Bersusun Panjang</span>
                {(showBorrowHint || hasAnyBorrow) && (
                  <span className="text-amber-700 font-bold">
                    {borrowFromHundreds
                      ? 'Uraikan dengan meminjam dari puluhan & ratusan!'
                      : 'Pinjam 1 puluhan jika satuan kurang!'}
                  </span>
                )}
              </div>
              <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200 p-4 font-mono text-base sm:text-lg font-bold text-slate-800 space-y-1.5 tabular-nums">
                <div className="flex items-center justify-between gap-2">
                  <span>{formatLambangBilangan(a)} =</span>
                  <span className="text-sky-800">
                    {isThreeDigit
                      ? revealExpandedBorrow
                        ? `${adjHundreds * 100} + ${adjTens * 10} + ${adjUnits}`
                        : `${aInfo.ratusanValue} + ${aInfo.puluhanValue} + ${aInfo.satuanValue}`
                      : revealExpandedBorrow
                        ? `${adjTens * 10} + ${adjUnits}`
                        : `${aInfo.puluhanValue} + ${aInfo.satuanValue}`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b-2 border-slate-300 pb-2">
                  <span>{formatLambangBilangan(b)} =</span>
                  <span className="text-rose-700">
                    {isThreeDigit
                      ? `${bInfo.ratusanValue} + ${bInfo.puluhanValue} + ${bInfo.satuanValue}`
                      : `${bInfo.puluhanValue} + ${bInfo.satuanValue}`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 text-slate-500">
                  <span>Hasil =</span>
                  <span className={status === 'correct' ? 'text-emerald-700 font-extrabold' : ''}>
                    {status === 'correct'
                      ? question.correctAnswer
                      : isThreeDigit
                        ? '? + ? + ?'
                        : '? + ?'}
                  </span>
                </div>
              </div>
            </div>
          );
        }

        const showBorrowBadge =
          (showBorrowHint || hasAnyBorrow) && (revealedHints >= 2 || status === 'correct');
        return (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
              <span>Pengurangan Bersusun Pendek</span>
              <span>Kurangkan dari kolom Satuan (kanan)</span>
            </div>
            <div className="max-w-xs mx-auto bg-white rounded-xl border border-slate-200 p-4 font-mono tabular-nums">
              <div className={`grid gap-2 text-center text-xs font-sans font-bold mb-1 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                <span aria-hidden="true" />
                {isThreeDigit && <span className="text-sky-700">Ratusan</span>}
                <span className="text-emerald-700">Puluhan</span>
                <span className="text-amber-700">Satuan</span>
              </div>

              {showBorrowBadge && (
                <div className={`grid gap-2 text-center text-xs font-extrabold mb-1 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                  <span aria-hidden="true" />
                  {isThreeDigit &&
                    (borrowFromHundreds ? (
                      <span className="text-sky-800 bg-sky-50 border border-sky-200 rounded-md py-0.5">
                        {adjHundreds}
                      </span>
                    ) : (
                      <span aria-hidden="true" />
                    ))}
                  {borrowFromTens || borrowFromHundreds ? (
                    <span className="text-amber-800 bg-amber-50 border border-amber-200 rounded-md py-0.5">
                      {adjTens}
                    </span>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  {borrowFromTens ? (
                    <span className="text-rose-700 bg-rose-50 border border-rose-200 rounded-md py-0.5">
                      {adjUnits}
                    </span>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                </div>
              )}

              <div className={`grid gap-2 text-center text-2xl font-extrabold text-slate-900 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                <span aria-hidden="true" />
                {isThreeDigit && (
                  <span className={showBorrowBadge && borrowFromHundreds ? 'line-through text-slate-400' : ''}>
                    {aInfo.ratusan}
                  </span>
                )}
                <span className={showBorrowBadge && (borrowFromTens || borrowFromHundreds) ? 'line-through text-slate-400' : ''}>
                  {aInfo.puluhan}
                </span>
                <span className={showBorrowBadge && borrowFromTens ? 'line-through text-slate-400' : ''}>
                  {aInfo.satuan}
                </span>
              </div>
              <div className={`grid gap-2 text-center text-2xl font-extrabold text-slate-900 border-b-2 border-slate-400 pb-1.5 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'}`}>
                <span className="text-rose-600">−</span>
                {isThreeDigit && <span>{bInfo.ratusan}</span>}
                <span>{bInfo.puluhan}</span>
                <span>{bInfo.satuan}</span>
              </div>
              <div className={`grid gap-2 text-center text-2xl font-extrabold pt-1.5 ${isThreeDigit ? 'grid-cols-4' : 'grid-cols-3'} ${status === 'correct' ? 'text-emerald-700' : 'text-slate-400'}`}>
                <span aria-hidden="true" />
                {isThreeDigit && <span>{status === 'correct' ? resInfo.ratusan : '?'}</span>}
                <span>{status === 'correct' ? resInfo.puluhan : '?'}</span>
                <span>{status === 'correct' ? resInfo.satuan : '?'}</span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Visual Missing-Value Equation Helper (Hal. 58 - 59: Kalimat Matematika) */}
      {question.missingValueVisual && (() => {
        const { left, right, result, operator, storyLabel, inverseExpression } =
          question.missingValueVisual;
        const operatorSymbol = operator === '+' ? '+' : '−';
        const showInverse = revealedHints >= 2 || status === 'correct';
        const missingDisplay =
          status === 'correct'
            ? question.correctAnswer
            : isDigitInputMode && typedDigits
              ? typedDigits
              : '?';

        return (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
              <span>{storyLabel ?? 'Kalimat Matematika (Nilai Belum Diketahui)'}</span>
              <span className="text-sky-700 font-bold">Cari nilai pada kotak tanda tanya</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-1 font-mono tabular-nums">
              <div
                className={`min-w-[68px] sm:min-w-[80px] min-h-[60px] px-3 rounded-2xl border-2 flex items-center justify-center text-2xl sm:text-3xl font-extrabold ${
                  left === null
                    ? status === 'correct'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                      : 'bg-amber-50 border-dashed border-amber-400 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                {left === null ? missingDisplay : formatLambangBilangan(left)}
              </div>

              <span className="text-2xl sm:text-3xl font-extrabold text-sky-700 px-1">
                {operatorSymbol}
              </span>

              <div
                className={`min-w-[68px] sm:min-w-[80px] min-h-[60px] px-3 rounded-2xl border-2 flex items-center justify-center text-2xl sm:text-3xl font-extrabold ${
                  right === null
                    ? status === 'correct'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                      : 'bg-amber-50 border-dashed border-amber-400 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                {right === null ? missingDisplay : formatLambangBilangan(right)}
              </div>

              <span className="text-2xl sm:text-3xl font-extrabold text-slate-500 px-1">=</span>

              <div className="min-w-[68px] sm:min-w-[80px] min-h-[60px] px-3 rounded-2xl border-2 bg-sky-50 border-sky-200 text-sky-900 flex items-center justify-center text-2xl sm:text-3xl font-extrabold">
                {formatLambangBilangan(result)}
              </div>
            </div>

            {showInverse && (
              <div className="rounded-xl bg-indigo-50/80 border border-indigo-200 px-4 py-2.5 text-center">
                <p className="text-xs font-bold text-indigo-800">
                  Langkah Kebalikan:{' '}
                  <span className="font-mono text-sm text-indigo-950">{inverseExpression}</span>
                </p>
              </div>
            )}
          </div>
        );
      })()}

      {/* Visual Pattern Spec (Bab 2 Hal. 75 - 83) */}
      {question.patternVisual && <PatternVisual spec={question.patternVisual} />}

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
            {/* Visual Place-Value Boxes matching Aktivitas Kelompok 1.2 (Hal. 9) & Arithmetic/Pattern */}
            {(() => {
              const pureDigits = typedDigits.replace(/\D/g, '');
              const isOneDigitPattern =
                question.kind === 'pattern-number-input' &&
                question.targetNumber < 10 &&
                pureDigits.length <= 1;
              const isTwoDigitArithmetic =
                (question.kind === 'addition-input' ||
                  question.kind === 'subtraction-input' ||
                  question.kind === 'missing-value-input' ||
                  question.kind === 'pattern-number-input') &&
                question.targetNumber < 100 &&
                pureDigits.length <= 2;
              const isFour = pureDigits.length === 4;
              const boxes = isFour
                ? [
                    { label: 'Ribuan', val: pureDigits[0] ?? '·', color: 'border-indigo-300 bg-indigo-50/70 text-indigo-900' },
                    { label: 'Ratusan', val: pureDigits[1] ?? '·', color: 'border-sky-300 bg-sky-50/70 text-sky-900' },
                    { label: 'Puluhan', val: pureDigits[2] ?? '·', color: 'border-emerald-300 bg-emerald-50/70 text-emerald-900' },
                    { label: 'Satuan', val: pureDigits[3] ?? '·', color: 'border-amber-300 bg-amber-50/70 text-amber-900' },
                  ]
                : isOneDigitPattern
                  ? [
                      { label: 'Angka Jawaban', val: pureDigits[0] ?? '·', color: 'border-amber-300 bg-amber-50/70 text-amber-900' },
                    ]
                  : isTwoDigitArithmetic
                    ? [
                        { label: 'Puluhan', val: pureDigits[0] ?? '·', color: 'border-emerald-300 bg-emerald-50/70 text-emerald-900' },
                        { label: 'Satuan', val: pureDigits[1] ?? '·', color: 'border-amber-300 bg-amber-50/70 text-amber-900' },
                      ]
                    : [
                        { label: 'Ratusan', val: pureDigits[0] ?? '·', color: 'border-sky-300 bg-sky-50/70 text-sky-900' },
                        { label: 'Puluhan', val: pureDigits[1] ?? '·', color: 'border-emerald-300 bg-emerald-50/70 text-emerald-900' },
                        { label: 'Satuan', val: pureDigits[2] ?? '·', color: 'border-amber-300 bg-amber-50/70 text-amber-900' },
                      ];
              return (
                <div
                  className={`grid gap-2.5 ${
                    isFour
                      ? 'grid-cols-4'
                      : isOneDigitPattern
                        ? 'grid-cols-1 max-w-[180px] mx-auto'
                        : isTwoDigitArithmetic
                          ? 'grid-cols-2 max-w-xs mx-auto'
                          : 'grid-cols-3'
                  }`}
                >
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
                {question.kind === 'addition-input'
                  ? 'Ketik atau ketuk hasil penjumlahannya:'
                  : question.kind === 'subtraction-input'
                    ? 'Ketik atau ketuk hasil pengurangannya:'
                    : question.kind === 'missing-value-input'
                      ? 'Ketik atau ketuk angka yang belum diketahui:'
                      : question.kind === 'pattern-number-input'
                        ? 'Ketik atau ketuk bilangan selanjutnya sesuai polanya:'
                        : 'Ketik atau ketuk angka lambang bilangannya:'}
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
                  placeholder={
                    question.kind === 'addition-input'
                      ? 'Contoh: 52 atau 621'
                      : question.kind === 'subtraction-input'
                        ? 'Contoh: 33 atau 125'
                        : question.kind === 'missing-value-input'
                          ? 'Contoh: 31 atau 299'
                          : question.kind === 'pattern-number-input'
                            ? 'Contoh: 17 atau 30'
                            : 'Contoh: 170 atau 1.000'
                  }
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
            <div className="grid grid-cols-6 sm:grid-cols-11 gap-2.5" role="group" aria-label="Papan angka cepat">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  disabled={status === 'correct'}
                  onClick={() => handleKeypadDigit(digit)}
                  className="min-h-[52px] rounded-xl bg-white hover:bg-sky-50 active:scale-95 border border-slate-200 font-mono text-xl font-bold text-slate-800 transition-all disabled:opacity-40 shadow-2xs"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                aria-label="Hapus satu angka"
                disabled={status === 'correct' || typedDigits.length === 0}
                onClick={handleKeypadBackspace}
                className="min-h-[52px] rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 flex items-center justify-center transition-colors disabled:opacity-40"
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
                <label key={option} className={`flex min-h-14 min-w-0 items-center gap-3 rounded-xl border-2 p-3 text-left has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--club-berry) ${status === 'correct' ? 'cursor-default' : 'cursor-pointer'} ${btnStyle}`}>
                  <input type="radio" name={answerGroup} value={option} checked={isSelected} disabled={status === 'correct'} onChange={() => handleSelectOption(option)} className="sr-only" />
                  <span
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center rounded-lg font-display text-sm font-bold ${
                      isCorrectChoice
                        ? 'bg-emerald-600 text-white'
                        : isWrongChoice
                          ? 'bg-rose-700 text-white'
                          : isSelected
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="min-w-0 text-base leading-snug font-semibold tabular-nums wrap-anywhere">
                    {question.kind === 'compare-symbol' && compareTextHelper[option]
                      ? compareTextHelper[option]
                      : option}
                  </span>
                </label>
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
              Perhatikan Panduan Langkah di atas untuk mengecek kembali cara penyelesaiannya.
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

          <button ref={nextButton} type="button" onClick={onNext} className="club-button shrink-0">
            {nextLabel} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
