import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from 'react';
import { ArrowRight, Check, Lightbulb, RotateCcw, Undo2 } from 'lucide-react';
import { matchesStageOrder, type IpasActivity, type IpasQuestion, type IpasVisual } from '../../domain/ipas/curriculum';
import type { IpasQuizRecord } from '../../domain/ipas/progress';
import { focusInView } from './focus';
import { IpasAnimalStamp } from './PostcardArt';
import { StageVisual } from './StageVisual';

const lockedAction = 'aria-disabled:cursor-not-allowed aria-disabled:bg-slate-100 aria-disabled:text-slate-600';
const disabledAction = 'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-600';
type Phase = 'choose' | 'missing' | 'review';

function Feedback({ title, text, correct = false }: { title: string; text?: string; correct?: boolean }) {
  const Icon = correct ? Check : Lightbulb;
  return (
    <p className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm leading-relaxed ${correct ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-amber-200 bg-amber-50 text-amber-950'}`}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <span><strong>{title}</strong>{text && <> {text}</>}</span>
    </p>
  );
}

function ChoiceOptions({ options, selected, revealed, locked, errorId, firstChoice, onSelect }: {
  options: readonly string[];
  selected: number | null;
  revealed?: number;
  locked: boolean;
  errorId?: string;
  firstChoice: RefObject<HTMLInputElement | null>;
  onSelect: (index: number) => void;
}) {
  const name = useId();
  return options.map((option, index) => {
    const isAnswer = index === revealed;
    const isSelected = selected === index;
    const style = isAnswer ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
      : isSelected ? 'border-(--club-action) bg-sky-50 text-sky-950'
      : 'border-slate-300 bg-white text-(--club-ink)';
    return (
      <label key={option} className={`flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-base leading-snug font-bold sm:px-4 ${style} ${locked ? '' : 'cursor-pointer hover:border-(--club-action)'} has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--club-action) forced-colors:has-[:focus-visible]:outline-[Highlight]`}>
        <input ref={index === 0 ? firstChoice : undefined} type="radio" name={name} value={index}
          checked={isSelected} onChange={() => onSelect(index)} required aria-invalid={Boolean(errorId) || undefined} aria-describedby={errorId}
          className="size-4 shrink-0 cursor-[inherit] accent-(--club-action)" />
        <span className="min-w-0 flex-1">{option}</span>
        {isAnswer && <Check className="size-5 shrink-0" aria-hidden="true" />}
      </label>
    );
  });
}

function SequenceActivity({ activity, onDoneChange }: { activity: Extract<IpasActivity, { kind: 'sequence' }>; onDoneChange: (done: boolean) => void }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [phase, setPhase] = useState<Phase>('choose');
  const firstCard = useRef<HTMLButtonElement>(null);
  const checkButton = useRef<HTMLButtonElement>(null);
  const total = activity.stages.length;
  const choices = [...activity.stages.slice(1).reverse(), activity.stages[0]];
  const checked = phase === 'review';
  const correct = checked && matchesStageOrder(activity.stages, selected);
  const columns = total === 5 ? 'sm:grid-cols-3 md:grid-cols-5' : 'sm:grid-cols-4';

  useEffect(() => {
    if (phase !== 'choose') focusInView(checkButton.current);
  }, [phase]);

  function updateOrder(next: string[]) {
    setSelected(next);
    setPhase('choose');
    if (correct) onDoneChange(false);
  }

  function checkOrder() {
    if (checked) return;
    if (selected.length < total) {
      setPhase('missing');
      return;
    }
    setPhase('review');
    onDoneChange(matchesStageOrder(activity.stages, selected));
  }

  return (
    <div className="space-y-4">
      <p className="max-w-prose leading-relaxed text-slate-700">Pilih kartu satu per satu, dari tahap pertama sampai terakhir.</p>
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 id="ipas-order-heading" className="text-base font-extrabold">Urutan pilihanmu</h3>
          <p role="status" className="text-sm text-(--club-muted)"><strong className="tabular-nums">{selected.length} dari {total}</strong> kartu dipilih</p>
        </div>
        <ol role="list" aria-labelledby="ipas-order-heading" className={`grid grid-cols-2 gap-2 ${columns}`}>
          {activity.stages.map((_, index) => {
            const stage = activity.stages.find((item) => item.id === selected[index]);
            return (
              <li key={index} className={`flex min-h-11 min-w-0 items-center gap-2 rounded-xl border p-2 text-sm leading-snug ${stage ? 'border-emerald-200 bg-emerald-50 font-bold text-emerald-950' : 'border-dashed border-slate-400 bg-slate-50 text-slate-600'}`}>
                <span className="club-number grid size-6 shrink-0 place-items-center rounded-md font-mono text-xs font-bold"><span className="sr-only">Urutan </span>{index + 1}</span>
                <span className="min-w-0">{stage?.title ?? 'Belum dipilih'}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <div className={`grid grid-cols-2 gap-2 ${columns}`} role="group" aria-label="Kartu tahap">
        {choices.map((stage, index) => {
          const chosen = selected.includes(stage.id);
          return (
            <button ref={index === 0 ? firstCard : undefined} key={stage.id} type="button" aria-disabled={chosen || undefined}
              className={`flex min-h-20 min-w-0 flex-col items-center justify-center rounded-xl border px-2 py-2 text-sm leading-snug font-bold ${chosen ? 'cursor-not-allowed border-emerald-300 bg-emerald-50 text-emerald-950' : 'cursor-pointer border-slate-400 bg-white text-(--club-ink) hover:border-(--club-action) hover:bg-sky-50'}`}
              onClick={() => { if (!chosen) updateOrder([...selected, stage.id]); }}>
              <StageVisual visual={stage.visual} className="h-12 w-[4.5rem] max-w-full" />
              <span>{stage.title}{chosen && <Check className="ms-1 inline size-4" aria-hidden="true" />}</span>
            </button>
          );
        })}
      </div>
      <div role="status">
        {phase === 'missing' && <Feedback title="Pilih semua kartu dulu." />}
        {checked && <Feedback correct={correct} title={correct ? 'Urutannya tepat!' : 'Belum tepat.'} text={correct ? activity.explanation : `${activity.hint} Urungkan pilihan terakhir atau susun ulang.`} />}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button ref={checkButton} type="button" className={`club-button scroll-my-4 ${lockedAction}`} aria-disabled={checked || undefined} onClick={checkOrder}>Periksa urutan</button>
        <button type="button" className={`club-button-secondary ${disabledAction}`} disabled={selected.length === 0 || correct} onClick={() => {
          updateOrder(selected.slice(0, -1));
          if (selected.length === 1) focusInView(firstCard.current);
        }}><Undo2 className="size-4 shrink-0" aria-hidden="true" /> Urungkan</button>
        <button type="button" className={`club-button-secondary ${disabledAction}`} disabled={selected.length === 0} onClick={() => {
          updateOrder([]);
          focusInView(firstCard.current);
        }}><RotateCcw className="size-4 shrink-0" aria-hidden="true" /> Susun ulang</button>
      </div>
    </div>
  );
}

function ClassificationActivity({ activity, onDoneChange }: { activity: Extract<IpasActivity, { kind: 'classify' }>; onDoneChange: (done: boolean) => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>('choose');
  const itemTitle = useRef<HTMLLegendElement>(null);
  const completionTitle = useRef<HTMLHeadingElement>(null);
  const firstChoice = useRef<HTMLInputElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const errorId = useId();
  const item = activity.items[index];
  const last = index + 1 === activity.items.length;
  const checked = phase === 'review';
  const correct = checked && selected === item?.category;

  useEffect(() => {
    if (moveFocus.current) {
      moveFocus.current = false;
      focusInView(item ? itemTitle.current : completionTitle.current);
    } else if (checked) {
      focusInView(submitButton.current);
    }
  }, [item, checked]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checked && !correct) return;
    if (selected === null) {
      setPhase('missing');
      focusInView(firstChoice.current);
    } else if (correct) {
      moveFocus.current = true;
      setIndex(index + 1);
      setSelected(null);
      setPhase('choose');
      if (last) onDoneChange(true);
    } else {
      setPhase('review');
    }
  }

  if (!item) {
    return (
      <div className="space-y-3">
        <h3 ref={completionTitle} tabIndex={-1} className="club-heading flex scroll-mt-5 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-lg font-extrabold text-emerald-950">
          <Check className="size-5 shrink-0" aria-hidden="true" /> Semua contoh sudah dikelompokkan.
        </h3>
        <button type="button" className="club-button-secondary" onClick={() => {
          moveFocus.current = true;
          setIndex(0);
          onDoneChange(false);
        }}><RotateCcw className="size-4 shrink-0" aria-hidden="true" /> Ulangi kegiatan</button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-3">
      <fieldset className="min-w-0" disabled={correct}>
        <legend ref={itemTitle} tabIndex={-1} className="club-heading mb-3 w-full scroll-mt-5">
          <span className="flex items-center gap-3 rounded-xl border border-(--club-line) bg-(--club-paper) p-3 sm:gap-4 sm:p-4">
            <StageVisual visual={item.visual} className="w-14 shrink-0 sm:w-24" />
            <span className="min-w-0">
              <span className="club-kicker block tabular-nums">Contoh {index + 1} dari {activity.items.length}</span>
              <span className="mt-1 block text-base leading-snug font-extrabold sm:text-lg">{item.text}</span>
            </span>
          </span>
        </legend>
        <p className="mb-2 text-sm font-bold text-slate-700">Pilih kelompok</p>
        <div className={`grid gap-2 ${activity.categories.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
          <ChoiceOptions options={activity.categories} selected={selected} revealed={correct ? item.category : undefined} locked={correct} firstChoice={firstChoice}
            errorId={phase === 'missing' ? errorId : undefined} onSelect={(option) => { setSelected(option); setPhase('choose'); }} />
        </div>
      </fieldset>
      <div role="status">
        {phase === 'missing' && <div id={errorId}><Feedback title="Pilih satu kelompok dulu." /></div>}
        {checked && <Feedback correct={correct} title={correct ? 'Tepat!' : 'Belum tepat.'} text={correct ? item.explanation : `${item.hint} Pilih kelompok lain, lalu periksa lagi.`} />}
      </div>
      <button ref={submitButton} type="submit" aria-disabled={(checked && !correct) || undefined} className={`club-button scroll-my-4 ${lockedAction}`}>
        {correct ? (last ? 'Selesaikan kegiatan' : 'Contoh berikutnya') : 'Periksa pilihan'}
        {correct && <ArrowRight className="size-4 shrink-0" aria-hidden="true" />}
      </button>
    </form>
  );
}

export function PracticeActivity({ activity, onDoneChange }: { activity: IpasActivity; onDoneChange: (done: boolean) => void }) {
  return activity.kind === 'sequence' ? <SequenceActivity activity={activity} onDoneChange={onDoneChange} /> : <ClassificationActivity activity={activity} onDoneChange={onDoneChange} />;
}

export function IpasQuiz({ questions, visual, record, onComplete, onReview, onClose }: {
  questions: readonly IpasQuestion[];
  visual: IpasVisual;
  record?: IpasQuizRecord;
  onComplete: (correct: number) => void;
  onReview: () => void;
  onClose: () => void;
}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>('choose');
  const questionTitle = useRef<HTMLLegendElement>(null);
  const resultTitle = useRef<HTMLHeadingElement>(null);
  const firstChoice = useRef<HTMLInputElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  const errorId = useId();
  const question = questions[answers.length];
  const checked = phase === 'review';
  const score = (items: readonly number[]) => items.filter((answer, index) => answer === questions[index].correctIndex).length;

  useEffect(() => {
    if (moveFocus.current) {
      moveFocus.current = false;
      focusInView(question ? questionTitle.current : resultTitle.current);
    } else if (checked) {
      focusInView(submitButton.current);
    }
  }, [question, checked]);

  function retry() {
    moveFocus.current = true;
    setAnswers([]);
    setSelected(null);
    setPhase('choose');
  }

  if (!question) {
    const total = score(answers);
    const mastered = total === questions.length;
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 sm:gap-x-4 sm:p-5">
          <IpasAnimalStamp visual={visual} className="club-imprint mt-1 size-12 sm:row-span-3 sm:size-16" />
          <div className="min-w-0">
            <p className="club-kicker">Kuis selesai</p>
            <h3 ref={resultTitle} tabIndex={-1} className="club-heading mt-1 scroll-mt-5 text-xl leading-tight font-extrabold sm:text-2xl">{total} dari {questions.length} jawaban benar</h3>
          </div>
          <p className="col-span-2 max-w-prose leading-relaxed sm:col-span-1 sm:col-start-2">{mastered ? 'Semua jawabanmu tepat. Coba ceritakan satu hal yang baru kamu pelajari.' : 'Baca lagi tahap Amati untuk mengingat petunjuk, lalu coba kuis ini lagi.'}</p>
          {record && <p className="col-span-2 text-sm font-bold tabular-nums sm:col-span-1 sm:col-start-2">Skor terbaik: {record.bestCorrect}/{questions.length} benar. Dicoba {record.attempts} kali.</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {mastered
            ? <button type="button" className="club-button" onClick={onClose}>Kembali ke daftar pelajaran</button>
            : <button type="button" className="club-button" onClick={onReview}>Tinjau materi</button>}
          <button type="button" className="club-button-secondary" onClick={retry}><RotateCcw className="size-4 shrink-0" aria-hidden="true" /> Ulangi kuis</button>
          {mastered
            ? <button type="button" className="club-button-secondary" onClick={onReview}>Tinjau materi</button>
            : <button type="button" className="club-button-secondary" onClick={onClose}>Kembali ke daftar pelajaran</button>}
        </div>
      </div>
    );
  }

  const correct = selected === question.correctIndex;
  const last = answers.length + 1 === questions.length;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selected === null) {
      setPhase('missing');
      focusInView(firstChoice.current);
      return;
    }
    if (!checked) {
      setPhase('review');
      return;
    }
    const next = [...answers, selected];
    moveFocus.current = true;
    setAnswers(next);
    setSelected(null);
    setPhase('choose');
    if (last) onComplete(score(next));
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-4">
      <div className="space-y-2">
        <p className="club-kicker tabular-nums">Soal {answers.length + 1} dari {questions.length}</p>
        <progress value={answers.length} max={questions.length} aria-label="Soal yang sudah dijawab"
          className="block h-2 w-full appearance-none overflow-hidden rounded-full bg-slate-200 accent-(--club-action) forced-colors:appearance-auto [&::-moz-progress-bar]:bg-(--club-action) [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-value]:bg-(--club-action)" />
      </div>
      <fieldset className="min-w-0" disabled={checked}>
        <legend ref={questionTitle} tabIndex={-1} className="club-heading mb-3 w-full scroll-mt-5 font-display text-xl leading-snug font-extrabold">{question.prompt}</legend>
        <div className="grid gap-2">
          <ChoiceOptions options={question.choices} selected={selected} revealed={checked ? question.correctIndex : undefined} locked={checked} firstChoice={firstChoice}
            errorId={phase === 'missing' ? errorId : undefined} onSelect={(option) => { setSelected(option); setPhase('choose'); }} />
        </div>
      </fieldset>
      <div role="status">
        {phase === 'missing' && <div id={errorId}><Feedback title="Pilih satu jawaban dulu." /></div>}
        {checked && <Feedback correct={correct} title={correct ? 'Tepat!' : `Belum tepat. Jawabannya: ${question.choices[question.correctIndex]}.`} text={question.explanation} />}
      </div>
      <button ref={submitButton} type="submit" className="club-button scroll-my-4">
        {checked ? (last ? 'Lihat hasil' : 'Soal berikutnya') : 'Periksa jawaban'}
        {checked && <ArrowRight className="size-4 shrink-0" aria-hidden="true" />}
      </button>
    </form>
  );
}
