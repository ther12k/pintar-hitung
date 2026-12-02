import { useState } from 'react';
import { ArrowRight, Check, ChevronRight, Lightbulb, RotateCcw, Undo2 } from 'lucide-react';
import { matchesStageOrder, type IpasActivity, type IpasQuestion } from '../../domain/ipas/curriculum';
import { StageVisual } from './StageVisual';

export const ipasAction = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600';
export const ipasSecondaryAction = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:border-emerald-300 hover:text-emerald-800 disabled:opacity-50';

function Feedback({ correct, text, retry }: { correct: boolean; text: string; retry?: boolean }) {
  return (
    <div className={`flex gap-3 rounded-xl p-4 text-sm leading-relaxed ${correct ? 'bg-emerald-50 text-emerald-950' : 'bg-amber-50 text-amber-950'}`}>
      {correct ? <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" /> : <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
      <p><strong>{correct ? 'Tepat! ' : retry ? 'Belum tepat. ' : 'Jawaban yang tepat: '}</strong>{text}</p>
    </div>
  );
}

function SequenceActivity({ activity }: { activity: Extract<IpasActivity, { kind: 'sequence' }> }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const correct = checked && matchesStageOrder(activity.stages, selected);
  const choices = [...activity.stages.slice(1).reverse(), activity.stages[0]];

  function updateOrder(next: string[]) {
    setSelected(next);
    setChecked(false);
  }

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-600">Pilih kartu satu per satu, dari tahap pertama sampai terakhir.</p>
      <ol className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" aria-label="Urutan pilihanmu">
        {activity.stages.map((_, index) => {
          const stage = activity.stages.find((item) => item.id === selected[index]);
          return (
            <li key={index} className={`flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold ${stage ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-dashed border-slate-300 text-slate-500'}`}>
              <span className="font-mono text-xs">{index + 1}.</span>{stage?.title ?? 'Belum dipilih'}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Kartu tahap">
        {choices.map((stage) => {
          const chosen = selected.includes(stage.id);
          return (
            <button key={stage.id} type="button" aria-disabled={chosen || correct}
              className={`flex min-h-20 flex-1 basis-28 flex-col items-center justify-center rounded-xl border px-2 py-2 text-sm font-bold ${chosen ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400'}`}
              onClick={() => { if (!chosen && !correct) updateOrder([...selected, stage.id]); }}>
              <StageVisual visual={stage.visual} className="h-12 w-[4.5rem]" />
              <span>{stage.title}{chosen && <Check className="ml-1 inline size-4" aria-hidden="true" />}</span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={ipasAction} disabled={selected.length !== activity.stages.length || checked} onClick={() => setChecked(true)}>Periksa urutan</button>
        <button type="button" className={ipasSecondaryAction} disabled={selected.length === 0 || correct} onClick={() => updateOrder(selected.slice(0, -1))}><Undo2 className="size-4" aria-hidden="true" /> Urungkan</button>
        <button type="button" className={ipasSecondaryAction} disabled={selected.length === 0} onClick={() => updateOrder([])}><RotateCcw className="size-4" aria-hidden="true" /> Susun ulang</button>
      </div>
      <div aria-live="polite">{checked && <Feedback correct={correct} retry text={correct ? activity.explanation : activity.hint} />}</div>
    </div>
  );
}

function ClassificationActivity({ activity }: { activity: Extract<IpasActivity, { kind: 'classify' }> }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const item = activity.items[index];
  const correct = checked && selected === item?.category;
  const last = index + 1 === activity.items.length;

  if (!item) {
    return (
      <div className="space-y-4">
        <p className="flex items-center gap-2 font-bold text-emerald-900" role="status"><Check className="size-5" aria-hidden="true" /> Semua contoh sudah dikelompokkan.</p>
        <button type="button" className={ipasSecondaryAction} onClick={() => setIndex(0)}><RotateCcw className="size-4" aria-hidden="true" /> Ulangi kegiatan</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 rounded-xl bg-emerald-50/70 p-4">
        <StageVisual visual={item.visual} className="w-20 shrink-0 sm:w-28" />
        <div>
          <p className="text-xs font-bold text-emerald-900">Contoh {index + 1} dari {activity.items.length}</p>
          <p className="mt-1 text-lg font-bold leading-snug text-slate-900">{item.text}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih kelompok">
        {activity.categories.map((category, option) => (
          <button type="button" key={category} aria-pressed={selected === option} disabled={correct}
            className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold ${selected === option ? 'border-emerald-700 bg-emerald-100 text-emerald-950' : 'border-slate-200 bg-white text-slate-800 enabled:hover:border-emerald-400'}`}
            onClick={() => { setSelected(option); setChecked(false); }}>
            {category}
          </button>
        ))}
      </div>
      <div aria-live="polite">{checked && <Feedback correct={correct} retry text={correct ? item.explanation : item.hint} />}</div>
      {correct ? (
        <button type="button" className={ipasAction} onClick={() => { setIndex(index + 1); setSelected(null); setChecked(false); }}>
          {last ? 'Selesaikan kegiatan' : 'Contoh berikutnya'} <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      ) : (
        <button type="button" className={ipasAction} disabled={selected === null || checked} onClick={() => setChecked(true)}>Periksa pilihan</button>
      )}
    </div>
  );
}

export function PracticeActivity({ activity }: { activity: IpasActivity }) {
  return activity.kind === 'sequence' ? <SequenceActivity activity={activity} /> : <ClassificationActivity activity={activity} />;
}

export function IpasQuiz({ questions, onComplete, onReview, onClose }: {
  questions: readonly IpasQuestion[];
  onComplete: (correct: number) => void;
  onReview: () => void;
  onClose: () => void;
}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const question = questions[answers.length];
  const score = (items: readonly number[]) => items.filter((answer, index) => answer === questions[index].correctIndex).length;

  if (!question) {
    const total = score(answers);
    return (
      <div className="space-y-5">
        <div role="status" className="rounded-xl bg-emerald-50 p-5 text-emerald-950">
          <p className="text-xl font-extrabold">{total} dari {questions.length} jawaban benar</p>
          <p className="mt-1 text-sm">{total === questions.length ? 'Kamu sudah memahami pelajaran ini.' : 'Buka kembali tahap Amati untuk meninjau materi, lalu coba lagi.'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={ipasAction} onClick={onClose}>Kembali ke daftar pelajaran <ArrowRight className="size-4" aria-hidden="true" /></button>
          <button type="button" className={ipasSecondaryAction} onClick={onReview}>Tinjau materi</button>
          <button type="button" className={ipasSecondaryAction} onClick={() => { setAnswers([]); setSelected(null); setChecked(false); }}><RotateCcw className="size-4" aria-hidden="true" /> Ulangi kuis</button>
        </div>
      </div>
    );
  }

  const correct = selected === question.correctIndex;
  const last = answers.length + 1 === questions.length;

  function advance() {
    if (!checked || selected === null) return;
    const next = [...answers, selected];
    setAnswers(next);
    setSelected(null);
    setChecked(false);
    if (last) onComplete(score(next));
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-xs font-bold text-emerald-900">Soal {answers.length + 1} dari {questions.length}</p>
        <progress value={answers.length} max={questions.length} aria-label="Soal yang sudah dijawab" className="h-2 w-full accent-emerald-700" />
      </div>
      <p className="text-xl font-extrabold leading-snug text-slate-900">{question.prompt}</p>
      <div className="grid gap-2" role="group" aria-label="Pilihan jawaban">
        {question.choices.map((choice, index) => (
          <button key={choice} type="button" aria-pressed={selected === index} disabled={checked}
            className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm font-bold ${checked && index === question.correctIndex ? 'border-emerald-500 bg-emerald-50 text-emerald-950' : selected === index ? 'border-emerald-700 bg-emerald-100 text-emerald-950' : 'border-slate-200 bg-white text-slate-800 enabled:hover:border-emerald-400'}`}
            onClick={() => setSelected(index)}>
            <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md border border-current text-xs">{String.fromCharCode(65 + index)}</span>
            {choice}
            {checked && index === question.correctIndex && <Check className="ml-auto size-5 shrink-0" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div aria-live="polite">{checked && <Feedback correct={correct} text={question.explanation} />}</div>
      {checked ? (
        <button type="button" className={ipasAction} onClick={advance}>{last ? 'Lihat hasil' : 'Soal berikutnya'} <ArrowRight className="size-4" aria-hidden="true" /></button>
      ) : (
        <button type="button" className={ipasAction} disabled={selected === null} onClick={() => setChecked(true)}>Periksa jawaban</button>
      )}
    </div>
  );
}
