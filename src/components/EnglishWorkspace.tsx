import { Fragment, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Languages, Lightbulb, ListChecks, Mic, RotateCcw, Volume2 } from 'lucide-react';
import { ENGLISH_LESSONS, type EnglishDialogueTurn, type EnglishLesson, type EnglishPhraseGroup, type EnglishQuizQuestion, type EnglishQuizReference, type EnglishWritingPractice } from '../domain/english/curriculum';
import { PodcastArt, SpeakerAvatar, type PodcastScene } from './english/Art';
import { useEnglishSpeech, type EnglishSpeech } from './english/useEnglishSpeech';

const action = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-rose-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-800';
const secondaryAction = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:border-rose-300 hover:text-rose-800';
const card = 'rounded-2xl border border-rose-100 bg-white';

const lessonSteps = [
  { id: 'phrases', label: 'Dengar frasa', short: 'Frasa', icon: Volume2 },
  { id: 'podcast', label: 'Isi podcast', short: 'Podcast', icon: Mic },
  { id: 'quiz', label: 'Cek paham', short: 'Kuis', icon: ListChecks },
] as const;

type LessonStep = (typeof lessonSteps)[number]['id'];

// Alur percakapan pada pelajaran, digambar ulang sebagai ilustrasi di halaman utama.
const heroBeats: Array<{ text: string; scene: PodcastScene }> = [
  { text: 'Hello!', scene: 'wave' },
  { text: 'Hi, I’m Lina.', scene: 'hello' },
  { text: 'Nice to meet you!', scene: 'meet' },
  { text: 'I’m eight.', scene: 'age' },
];

function ListenButton({ speech, trackKey, label, lines }: { speech: EnglishSpeech; trackKey: string; label: string; lines?: string[] }) {
  const playing = speech.speaking === trackKey;
  return (
    <button type="button" aria-pressed={playing} aria-label={label} onClick={() => speech.toggle(trackKey, lines)}
      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors ${playing ? 'border-rose-700 bg-rose-700 text-white' : 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100'}`}>
      <Volume2 className="size-5" aria-hidden="true" />
    </button>
  );
}

function NumberTile({ digit, word }: { digit: string; word: string }) {
  return <>
    <span className="font-display text-3xl font-extrabold tabular-nums">{digit}</span>
    <span className="text-sm font-bold">{word}</span>
  </>;
}

function PhraseGroupCard({ group, speech }: { group: EnglishPhraseGroup; speech: EnglishSpeech }) {
  const headingId = useId();
  return (
    <section className={`${card} p-4 sm:p-5 ${group.kind === 'numbers' ? 'md:col-span-2' : ''}`} aria-labelledby={headingId}>
      <h3 id={headingId} className="font-extrabold text-rose-950">{group.title}</h3>
      {group.kind === 'numbers' ? (
        <ul className="mt-3 grid grid-cols-5 gap-2 lg:grid-cols-10">
          {group.entries.map(({ english, indonesian }) => {
            const tile = `flex w-full flex-col items-center rounded-xl px-1 py-3 ${speech.speaking === english ? 'bg-rose-700 text-white' : 'bg-rose-50 text-rose-950'}`;
            return (
              <li key={english}>
                {speech.supported ? (
                  <button type="button" onClick={() => speech.toggle(english)} aria-label={`Dengarkan ${english}, angka ${indonesian}`} className={`${tile} transition-colors hover:bg-rose-100`}>
                    <NumberTile digit={indonesian} word={english} />
                  </button>
                ) : (
                  <div lang="en" className={tile}><NumberTile digit={indonesian} word={english} /></div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="mt-1 divide-y divide-slate-100">
          {group.entries.map(({ english, indonesian, expanded }) => (
            <li key={english} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p lang="en" className="leading-snug text-slate-900">
                  {expanded && <><span className="text-slate-500">{expanded}</span> <ArrowRight className="mx-0.5 inline size-4 text-rose-700" aria-hidden="true" /></>}
                  <span className="font-bold">{english}</span>
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{indonesian}</p>
              </div>
              {speech.supported && <ListenButton speech={speech} trackKey={english} label={`Dengarkan ${english}`} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function lineText(turn: EnglishDialogueTurn, value: string | undefined): string {
  return `${turn.before}${value || turn.blank?.example || ''}${turn.after ?? ''}`.replace(/\s+/g, ' ').trim();
}

function PodcastScene({ turns, speech }: { turns: EnglishDialogueTurn[]; speech: EnglishSpeech }) {
  const [draft, setDraft] = useState<Record<number, string>>({});
  const baseId = useId();
  const lines = turns.map((turn, index) => lineText(turn, draft[index]));

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-slate-600">
        Lengkapi percakapan podcast dengan contoh atau jawaban rekaan. Jangan tulis informasi pribadi. Isian tidak dinilai.
      </p>
      {speech.supported && (
        <button type="button" className={secondaryAction} aria-pressed={speech.speaking === 'dialogue'} onClick={() => speech.toggle('dialogue', lines)}>
          <Volume2 className="size-4" aria-hidden="true" /> Dengarkan dialog
        </button>
      )}
      <ol className="mx-auto max-w-3xl space-y-4">
        {turns.map((turn, index) => {
          const host = turn.speaker === 'Host';
          const inputId = `${baseId}-turn-${index}`;
          const text = lines[index];
          return (
            <li key={index} className={`flex items-start gap-3 ${host ? '' : 'flex-row-reverse'}`}>
              <SpeakerAvatar speaker={turn.speaker} className="size-12 shrink-0 sm:size-14" />
              <div className={`min-w-0 max-w-[85%] ${host ? '' : 'text-right'}`}>
                <div className={`mb-1 flex items-center gap-2 ${host ? '' : 'flex-row-reverse'}`}>
                  <span lang="en" className="text-xs font-extrabold uppercase tracking-wider text-rose-800">{turn.speaker}</span>
                  {speech.supported && <ListenButton speech={speech} trackKey={text} label="Dengarkan kalimat ini" />}
                </div>
                <p lang="en" className={`inline-block rounded-2xl border px-4 py-3 text-left text-base leading-relaxed text-slate-900 ${host ? 'rounded-tl-md border-slate-200 bg-white' : 'rounded-tr-md border-rose-100 bg-rose-50'}`}>
                  <span id={turn.blank ? `${inputId}-before` : undefined}>{turn.before}</span>
                  {turn.blank && (
                    <input
                      id={inputId}
                      name={inputId}
                      type="text"
                      autoComplete="off"
                      spellCheck={false}
                      placeholder="…"
                      value={draft[index] ?? ''}
                      onChange={(event) => {
                        const value = event.target.value;
                        setDraft((previous) => ({ ...previous, [index]: value }));
                      }}
                      aria-describedby={`${inputId}-before ${turn.after ? `${inputId}-after ` : ''}${inputId}-example`}
                      className="w-28 rounded-md border-b-2 border-rose-700 bg-white px-2 py-0.5 align-baseline text-base leading-relaxed text-slate-900 placeholder:text-slate-400 sm:w-36"
                    />
                  )}
                  {turn.after && <span id={turn.blank ? `${inputId}-after` : undefined}>{turn.after}</span>}
                </p>
                {turn.blank && (
                  <p className={`mt-1.5 text-sm leading-relaxed text-slate-600 ${host ? '' : 'text-right'}`}>
                    <label htmlFor={inputId} className="block font-semibold text-slate-700">{turn.blank.label}</label>
                    <span className="block">Contoh: <span id={`${inputId}-example`} lang="en" className="font-semibold text-slate-800">{turn.blank.example}</span></span>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <aside className="flex gap-3 rounded-xl border border-rose-200 bg-rose-50/60 p-4">
        <Mic className="mt-0.5 size-5 shrink-0 text-rose-800" aria-hidden="true" />
        <div>
          <h4 className="font-bold text-rose-950">Bacakan bersama teman</h4>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">
            Bacakan dialog bersama teman, lalu tukar peran dan baca lagi. Kalau mau, buat gambar tentang isi dialog. Tidak perlu merekam.
          </p>
          {speech.supported && <p className="mt-1 text-sm leading-relaxed text-slate-700">Bagian yang belum diisi akan dibaca dengan contohnya.</p>}
        </div>
      </aside>
    </div>
  );
}

function WritingPractice({ practice, draft, onDraftChange }: {
  practice: EnglishWritingPractice;
  draft: string;
  onDraftChange: (draft: string) => void;
}) {
  const fieldId = useId();
  return (
    <section className="space-y-3 rounded-xl border border-rose-200 bg-rose-50/60 p-4">
      <h3 className="font-extrabold text-rose-950">Latihan menulis</h3>
      <p id={`${fieldId}-prompt`} className="text-sm leading-relaxed text-slate-700">
        {practice.prompt} Gunakan informasi rekaan, bukan data pribadi. Latihan ini tidak dinilai.
      </p>
      <div className="text-sm leading-relaxed text-slate-700">
        <p className="font-bold">Awal kalimat yang bisa kamu pakai:</p>
        <ul lang="en" className="list-disc space-y-1 ps-5">
          {practice.starters.map((starter, index) => <li key={index}>{starter}</li>)}
        </ul>
      </div>
      <div>
        <label htmlFor={fieldId} className="block text-sm font-bold text-slate-800">Tulisanmu dalam bahasa Inggris</label>
        <textarea id={fieldId} name="writing-practice" lang="en" rows={4} autoComplete="off"
          value={draft} onChange={(event) => onDraftChange(event.target.value)} aria-describedby={`${fieldId}-prompt`}
          className="mt-1.5 block w-full resize-y rounded-xl border border-slate-500 bg-white px-3 py-2 text-base leading-relaxed text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700" />
      </div>
    </section>
  );
}

function QuizReference({ reference }: { reference: EnglishQuizReference }) {
  return (
    <details open className="rounded-xl border border-rose-200 bg-rose-50/60">
      <summary className="min-h-11 cursor-pointer rounded-xl px-3 py-3 text-sm font-extrabold text-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700">
        Rujukan: <span lang={reference.kind === 'story' ? 'en' : 'id'}>{reference.title}</span>
      </summary>
      {reference.kind === 'schedule' ? (
        <div className="space-y-2 px-2 pb-3 sm:px-3">
          <table className="w-full table-fixed border-collapse text-xs wrap-anywhere text-slate-800 sm:text-sm">
            <caption className="sr-only">{reference.title}</caption>
            <thead className="border-b border-rose-200 text-rose-950">
              <tr>
                <th scope="col" className="w-2/5 px-1 py-2 text-left">Tugas</th>
                {reference.people.map((person) => <th key={person} scope="col" className="px-1 py-2 text-center">{person}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-rose-100">
              {reference.chores.map(({ activity, assignedTo }) => (
                <tr key={activity}>
                  <th scope="row" lang="en" className="px-1 py-2 text-left font-semibold">{activity}</th>
                  {reference.people.map((person) => {
                    const assigned = assignedTo.includes(person);
                    return (
                      <td key={person} className="px-1 py-2 text-center">
                        <span aria-hidden="true" className="font-bold">{assigned ? '✓' : '—'}</span>
                        <span className="sr-only">{assigned ? 'Ditugaskan' : 'Tidak ditugaskan'}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p aria-hidden="true" className="text-xs text-slate-700">✓ Ditugaskan · — Tidak ditugaskan</p>
        </div>
      ) : (
        <div lang="en" className="space-y-2 px-3 pb-3 text-sm leading-relaxed text-slate-800">
          {reference.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      )}
    </details>
  );
}

function EnglishQuiz({ questions, reference, onComplete, onReview, onClose }: {
  questions: EnglishQuizQuestion[];
  reference?: EnglishQuizReference;
  onComplete: (correct: number) => void;
  onReview: () => void;
  onClose: () => void;
}) {
  const [answers, setAnswers] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [phase, setPhase] = useState<'choose' | 'missing-answer' | 'review'>('choose');
  const choiceName = useId();
  const validationId = `${choiceName}-error`;
  const prompt = useRef<HTMLLegendElement>(null);
  const firstChoice = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const question = questions[answers.length];
  const checked = phase === 'review';
  const needsAnswer = phase === 'missing-answer';

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    if (question) prompt.current?.focus();
    else result.current?.focus();
  }, [question]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selected === null) {
      setPhase('missing-answer');
      firstChoice.current?.focus();
      return;
    }
    if (!checked) {
      setPhase('review');
      return;
    }
    moveFocus.current = true;
    const next = [...answers, selected];
    setAnswers(next);
    setSelected(null);
    setPhase('choose');
    if (next.length === questions.length) {
      onComplete(next.filter((answer, index) => answer === questions[index].correctAnswer).length);
    }
  }

  function retry() {
    moveFocus.current = true;
    setAnswers([]);
    setSelected(null);
    setPhase('choose');
  }

  if (!questions.length) return <p className="text-sm text-slate-600">Kuis belum tersedia.</p>;

  if (!question) {
    const score = answers.filter((answer, index) => answer === questions[index].correctAnswer).length;
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div role="status" className="rounded-xl bg-rose-50 p-5 text-rose-950">
          <h3 ref={result} tabIndex={-1} className="scroll-mt-6 text-2xl font-extrabold focus:outline-none">{score} dari {questions.length} jawaban benar</h3>
          <p className="mt-1 text-sm leading-relaxed">{score === questions.length ? 'Kamu sudah memahami pelajaran ini.' : 'Dengarkan lagi frasa di langkah pertama, lalu coba lagi.'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={action} onClick={onClose}>Kembali ke daftar pelajaran <ArrowRight className="size-4" aria-hidden="true" /></button>
          <button type="button" className={secondaryAction} onClick={onReview}>Dengar frasa lagi</button>
          <button type="button" className={secondaryAction} onClick={retry}><RotateCcw className="size-4" aria-hidden="true" /> Ulangi kuis</button>
        </div>
      </div>
    );
  }

  const correct = selected === question.correctAnswer;
  const last = answers.length + 1 === questions.length;

  return (
    <form autoComplete="off" noValidate className="mx-auto max-w-3xl space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <p className="text-xs font-bold text-rose-900">Soal {answers.length + 1} dari {questions.length}</p>
        <progress value={answers.length} max={questions.length} aria-label="Soal yang sudah dijawab" className="h-2 w-full accent-rose-700" />
      </div>
      {reference && <QuizReference reference={reference} />}
      <fieldset key={question.id} disabled={checked} className="min-w-0 space-y-2">
        <legend ref={prompt} tabIndex={-1} className="mb-2 w-full scroll-mt-6 text-xl font-extrabold leading-snug text-slate-900 focus:outline-none">{question.prompt}</legend>
        {question.options.map((option, index) => {
          const isAnswer = checked && option === question.correctAnswer;
          const isSelected = selected === option;
          const style = isAnswer
            ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
            : isSelected
              ? 'border-rose-700 bg-rose-50 text-rose-950'
              : 'border-slate-200 bg-white text-slate-800';
          return (
            <label key={option} lang="en" className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 py-3 text-base font-bold ${style} ${checked ? 'cursor-default' : 'cursor-pointer hover:border-rose-400'} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-rose-700`}>
              <input
                ref={index === 0 ? firstChoice : undefined}
                name={choiceName}
                type="radio"
                value={option}
                checked={isSelected}
                onChange={() => {
                  setSelected(option);
                  if (needsAnswer) setPhase('choose');
                }}
                required
                aria-invalid={needsAnswer || undefined}
                aria-describedby={needsAnswer ? validationId : undefined}
                className="sr-only"
              />
              <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-md border border-current text-xs ${isSelected ? 'bg-rose-700 text-white' : ''}`}>{String.fromCharCode(65 + index)}</span>
              <span className="min-w-0 flex-1">{option}</span>
              {isAnswer && <Check className="size-5 shrink-0" aria-hidden="true" />}
            </label>
          );
        })}
      </fieldset>
      <div role="status">
        {needsAnswer && <p id={validationId} className="rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-950">Pilih satu jawaban dulu.</p>}
        {checked && (
          <div className={`flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed ${correct ? 'bg-emerald-50 text-emerald-950' : 'bg-amber-50 text-amber-950'}`}>
            {correct ? <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" /> : <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
            <p>
              <strong>{correct ? 'Tepat! ' : <>Belum tepat. Jawaban yang benar: <span lang="en">{question.correctAnswer}</span>. </>}</strong>
              {question.explanation}
            </p>
          </div>
        )}
      </div>
      <button type="submit" className={action}>
        {checked ? (last ? 'Lihat hasil' : 'Soal berikutnya') : 'Periksa jawaban'}
        {checked && <ArrowRight className="size-4 shrink-0" aria-hidden="true" />}
      </button>
    </form>
  );
}

function EnglishLessonPanel({ lesson, onComplete, onClose }: {
  lesson: EnglishLesson;
  onComplete: (correct: number) => void;
  onClose: () => void;
}) {
  const speech = useEnglishSpeech();
  const [step, setStep] = useState<LessonStep>('phrases');
  const [writingDraft, setWritingDraft] = useState('');
  const sectionTitle = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    sectionTitle.current?.focus();
  }, [step]);

  return (
    <div className="space-y-6">
      <nav aria-label="Tahap pelajaran" className="grid grid-cols-3 gap-2 rounded-2xl border border-rose-100 bg-white p-2">
        {lessonSteps.map(({ id, label, short, icon: Icon }, index) => (
          <button key={id} type="button" aria-current={step === id ? 'step' : undefined} onClick={() => setStep(id)}
            className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center text-xs font-extrabold sm:flex-row sm:gap-2 sm:text-sm ${step === id ? 'bg-rose-800 text-white' : 'text-rose-950 hover:bg-rose-50'}`}>
            <Icon className="size-4 shrink-0" aria-hidden="true" /> <span>{index + 1}. <span className="sm:hidden">{short}</span><span className="hidden sm:inline">{label}</span></span>
          </button>
        ))}
      </nav>

      {step === 'phrases' && (
        <section className="space-y-5" aria-labelledby="english-step-heading">
          <h2 id="english-step-heading" ref={sectionTitle} tabIndex={-1} className="scroll-mt-6 text-2xl font-extrabold text-rose-950 focus:outline-none">Dengar dan baca frasa</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {speech.supported
              ? 'Ketuk tombol suara untuk mendengar lafalnya, lalu ulangi dengan suara keras.'
              : 'Bacalah setiap frasa dengan suara keras, lalu artikan ke bahasa Indonesia.'}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {lesson.phrases.map((group) => <PhraseGroupCard key={group.title} group={group} speech={speech} />)}
          </div>
          <button type="button" className={action} onClick={() => setStep('podcast')}>Lanjut ke podcast <ArrowRight className="size-4" aria-hidden="true" /></button>
        </section>
      )}

      {step === 'podcast' && (
        <section className={`${card} space-y-5 p-4 sm:p-6`} aria-labelledby="english-step-heading">
          <h2 id="english-step-heading" ref={sectionTitle} tabIndex={-1} className="scroll-mt-6 text-2xl font-extrabold text-rose-950 focus:outline-none">Podcast: <span lang="en">Complete and Speak</span></h2>
          <PodcastScene turns={lesson.dialogue} speech={speech} />
          {lesson.writingPractice && <WritingPractice practice={lesson.writingPractice} draft={writingDraft} onDraftChange={setWritingDraft} />}
          <button type="button" className={action} onClick={() => setStep('quiz')}>Mulai cek paham <ArrowRight className="size-4" aria-hidden="true" /></button>
        </section>
      )}

      {step === 'quiz' && (
        <section className={`${card} space-y-5 p-4 sm:p-6`} aria-labelledby="english-step-heading">
          <h2 id="english-step-heading" ref={sectionTitle} tabIndex={-1} className="scroll-mt-6 text-2xl font-extrabold text-rose-950 focus:outline-none">Cek paham</h2>
          <EnglishQuiz questions={lesson.quiz} reference={lesson.quizReference} onComplete={onComplete} onReview={() => setStep('phrases')} onClose={onClose} />
        </section>
      )}
    </div>
  );
}

export function EnglishWorkspace({ studentName, onExit }: { studentName: string; onExit: () => void }) {
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [best, setBest] = useState<Record<string, number>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const lessonIndex = ENGLISH_LESSONS.findIndex((item) => item.id === lessonId);
  const lesson = lessonIndex === -1 ? undefined : ENGLISH_LESSONS[lessonIndex];
  const practiced = ENGLISH_LESSONS.filter((item) => best[item.id] !== undefined).length;
  const nextLesson = ENGLISH_LESSONS.find((item) => best[item.id] === undefined) ?? ENGLISH_LESSONS[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [lessonId]);

  if (!nextLesson) return null;

  return (
    <div lang="id" className="min-h-screen bg-[#fdf5f6] text-slate-900">
      <header className="border-b border-rose-100 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 text-rose-950">
            <span className="grid size-10 place-items-center rounded-xl bg-rose-100"><Languages className="size-5" aria-hidden="true" /></span>
            <div><p className="text-xs font-bold text-rose-800">PintarHitung</p><p className="font-extrabold">Bahasa Inggris</p></div>
          </div>
          <button type="button" className={secondaryAction} onClick={onExit}><ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke Matematika</button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-7 px-4 pb-10 pt-6 wrap-anywhere sm:px-6 sm:pt-8">
        {lesson ? (
          <>
            <div>
              <button type="button" className={secondaryAction} onClick={() => setLessonId(null)}><ArrowLeft className="size-4" aria-hidden="true" /> Daftar pelajaran</button>
              <p className="mt-5 flex items-center gap-2 text-sm font-bold text-rose-900"><BookOpen className="size-4" aria-hidden="true" /> Bahasa Inggris · Pelajaran {lessonIndex + 1}</p>
              <h1 ref={heading} lang="en" tabIndex={-1} className="mt-2 text-3xl font-extrabold tracking-tight text-rose-950 focus:outline-none sm:text-4xl">{lesson.title}</h1>
              <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">{lesson.summary}</p>
            </div>
            <EnglishLessonPanel
              key={lesson.id}
              lesson={lesson}
              onComplete={(correct) => setBest((current) => ({ ...current, [lesson.id]: Math.max(current[lesson.id] ?? 0, correct) }))}
              onClose={() => setLessonId(null)}
            />
          </>
        ) : (
          <>
            <section className="grid items-center gap-5 rounded-3xl bg-rose-900 px-5 py-7 text-white sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:py-10" aria-labelledby="english-home-heading">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-rose-200">Bahasa Inggris · SD Kelas 3</p>
                <h1 id="english-home-heading" ref={heading} tabIndex={-1} className="mt-2 text-4xl font-extrabold tracking-tight focus:outline-none sm:text-5xl">Ayo Berbahasa Inggris</h1>
                <p className="mt-3 max-w-md text-base leading-relaxed text-rose-100">Halo, {studentName}! Belajar bahasa Inggris lewat frasa, dialog podcast, dan kuis.</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => setLessonId(nextLesson.id)} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-rose-900 transition-colors hover:bg-rose-50">Mulai pelajaran <ArrowRight className="size-4" aria-hidden="true" /></button>
                  <p className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm font-bold text-rose-50"><ListChecks className="size-4" aria-hidden="true" /> {practiced} dari {ENGLISH_LESSONS.length} kuis sudah dicoba</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:justify-between sm:gap-1" aria-hidden="true">
                {heroBeats.map(({ text, scene }, index) => (
                  <Fragment key={scene}>
                    <div className="flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl bg-rose-50 p-2 text-center">
                      <p lang="en" className="rounded-xl bg-white px-2 py-1 text-xs font-extrabold leading-5 text-balance text-rose-950">{text}</p>
                      <PodcastArt scene={scene} className="h-20 w-full max-w-32" />
                    </div>
                    {index < heroBeats.length - 1 && <ArrowRight className="hidden size-4 shrink-0 text-rose-300 sm:block" />}
                  </Fragment>
                ))}
              </div>
            </section>

            <section aria-labelledby="english-lessons-heading">
              <p className="text-sm font-extrabold text-rose-800">Materi</p>
              <h2 id="english-lessons-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-rose-950 sm:text-3xl">Daftar pelajaran</h2>
              <ul className="mt-4 grid gap-3">
                {ENGLISH_LESSONS.map((item, index) => {
                  const record = best[item.id];
                  const mastered = record === item.quiz.length;
                  return (
                    <li key={item.id}>
                      <button type="button" onClick={() => setLessonId(item.id)} className="group flex w-full items-start gap-3 rounded-2xl border border-rose-100 bg-white p-4 text-left transition-colors hover:border-rose-400 sm:gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-rose-50 font-mono text-sm font-bold text-rose-900" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                        <span className="min-w-0 flex-1">
                          <span lang="en" className="block font-extrabold text-rose-950">{item.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.summary}</span>
                          <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-rose-800">
                            {mastered && <Check className="size-4" aria-hidden="true" />}
                            {record !== undefined ? `Skor terbaik: ${record}/${item.quiz.length} benar` : 'Belum mencoba kuis'}
                          </span>
                        </span>
                        <ChevronRight className="mt-2 size-5 shrink-0 text-rose-700" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
