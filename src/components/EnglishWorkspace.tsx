import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Languages, Lightbulb, ListChecks, Mic, RotateCcw } from 'lucide-react';
import { ENGLISH_LESSONS, type EnglishDialogueTurn, type EnglishQuizQuestion } from '../domain/english/curriculum';

const focusOutline = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700';
const panel = 'rounded-2xl border border-slate-200 bg-white p-4 sm:p-6';
const sectionHeading = 'flex items-center gap-2 text-xl font-extrabold text-slate-900 sm:text-2xl';
const primaryAction = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-800 ${focusOutline}`;
const secondaryAction = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-bold text-slate-700 hover:border-indigo-600 hover:text-indigo-900 sm:px-4 ${focusOutline}`;

function EnglishPodcast({ turns }: { turns: EnglishDialogueTurn[] }) {
  const [draft, setDraft] = useState<Record<number, string>>({});
  const dialogueId = useId();

  return (
    <section className={`${panel} space-y-3`} aria-labelledby="english-podcast-heading">
      <h2 id="english-podcast-heading" className={sectionHeading}>
        <Mic className="size-5 shrink-0 text-indigo-700" aria-hidden="true" />
        <span>Podcast: <span lang="en">Complete and Speak</span></span>
      </h2>
      <p className="text-sm leading-relaxed text-slate-600">
        Isi bagian kosong dengan contoh atau jawaban rekaan. Tidak perlu nama atau umur asli. Isian tidak dinilai.
      </p>
      <ol role="list" className="space-y-2">
        {turns.map(({ speaker, before, blank, after }, index) => {
          const inputId = `${dialogueId}-turn-${index}`;
          return (
            <li key={index} className="rounded-xl bg-slate-50 px-3 py-2.5">
              <div className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span lang="en" className={`rounded-md px-2 py-0.5 text-xs font-extrabold ${speaker === 'Host' ? 'bg-indigo-100 text-indigo-900' : 'bg-slate-200 text-slate-800'}`}>
                  {speaker}
                </span>
                {blank && <label htmlFor={inputId} className="text-sm font-semibold text-slate-700">{blank.label}</label>}
              </div>
              <p lang="en" className="leading-relaxed text-slate-900">
                <span id={blank ? `${inputId}-before` : undefined}>{before}</span>
                {blank && (
                  <input
                    id={inputId}
                    name={inputId}
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    value={draft[index] ?? ''}
                    onChange={(event) => {
                      const value = event.target.value;
                      setDraft((previous) => ({ ...previous, [index]: value }));
                    }}
                    aria-describedby={`${inputId}-before ${after ? `${inputId}-after ` : ''}${inputId}-example`}
                    className={`min-h-11 w-36 max-w-full rounded-lg border border-slate-500 bg-white px-2.5 py-1 align-middle text-base sm:w-40 ${focusOutline}`}
                  />
                )}
                {after && <span id={blank ? `${inputId}-after` : undefined}>{after}</span>}
              </p>
              {blank && <p id={`${inputId}-example`} className="mt-1 text-sm text-slate-600">Contoh: <span lang="en" className="font-semibold">{blank.example}</span></p>}
            </li>
          );
        })}
      </ol>
      <p className="text-sm leading-relaxed text-slate-700">
        Bacakan dialog bersama teman. Tukar peran, lalu baca lagi. Kalau mau, gambar tamumu di kertas. Tidak perlu merekam.
      </p>
    </section>
  );
}

function EnglishQuiz({ questions }: { questions: EnglishQuizQuestion[] }) {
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
    setAnswers((previous) => [...previous, selected]);
    setSelected(null);
    setPhase('choose');
  }

  if (!questions.length) return <p className="text-sm text-slate-600">Kuis belum tersedia.</p>;

  if (!question) {
    const score = answers.filter((answer, index) => answer === questions[index].correctAnswer).length;
    return (
      <div className="space-y-3">
        <div className="rounded-xl bg-indigo-50 p-4 text-indigo-950">
          <h3 ref={result} tabIndex={-1} className={`scroll-mt-4 text-xl font-extrabold ${focusOutline}`}>
            {score} dari {questions.length} jawaban benar
          </h3>
          <p className="mt-1 text-sm">{score === questions.length ? 'Semua jawabanmu tepat.' : 'Baca lagi daftar frasa, lalu coba ulangi kuis.'}</p>
        </div>
        <button type="button" className={secondaryAction} onClick={() => { moveFocus.current = true; setAnswers([]); }}>
          <RotateCcw className="size-4 shrink-0" aria-hidden="true" /> Ulangi kuis
        </button>
      </div>
    );
  }

  const correct = selected === question.correctAnswer;
  const last = answers.length + 1 === questions.length;

  return (
    <form autoComplete="off" noValidate className="space-y-3" onSubmit={handleSubmit}>
      <p className="text-sm text-slate-600">Pilih satu jawaban, lalu periksa.</p>
      <fieldset key={question.id} disabled={checked} className="min-w-0 space-y-2">
        <legend ref={prompt} tabIndex={-1} className={`mb-2 w-full scroll-mt-4 text-lg font-extrabold leading-snug text-slate-900 ${focusOutline}`}>
          <span className="mb-1 block text-sm font-bold text-indigo-800">Soal {answers.length + 1} dari {questions.length}</span>
          {question.prompt}
        </legend>
        {question.options.map((option, index) => {
          const isAnswer = checked && option === question.correctAnswer;
          const isSelected = selected === option;
          const style = isAnswer
            ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
            : isSelected
              ? 'border-indigo-700 bg-indigo-50 text-indigo-950'
              : 'border-slate-200 bg-white text-slate-800';
          return (
            <label key={option} lang="en" className={`flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2 text-sm font-bold ${style} ${checked ? '' : 'cursor-pointer hover:border-indigo-500'}`}>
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
                className={`size-4 shrink-0 accent-indigo-700 ${focusOutline}`}
              />
              <span className="min-w-0 flex-1">{option}</span>
              {isAnswer && <Check className="size-4 shrink-0" aria-hidden="true" />}
            </label>
          );
        })}
      </fieldset>
      <div role="status">
        {needsAnswer && <p id={validationId} className="rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-950">Pilih satu jawaban dulu.</p>}
        {checked && (
          <div className={`flex items-start gap-2 rounded-xl p-3 text-sm leading-relaxed ${correct ? 'bg-emerald-50 text-emerald-950' : 'bg-amber-50 text-amber-950'}`}>
            {correct ? <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> : <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden="true" />}
            <div>
              <p className="font-bold">
                {correct ? 'Tepat!' : <>Belum tepat. Jawaban yang benar: <span lang="en">{question.correctAnswer}</span></>}
              </p>
              <p>{question.explanation}</p>
            </div>
          </div>
        )}
      </div>
      <button type="submit" className={primaryAction}>
        {checked ? (last ? 'Lihat hasil' : 'Soal berikutnya') : 'Periksa jawaban'}
        {checked && <ArrowRight className="size-4 shrink-0" aria-hidden="true" />}
      </button>
    </form>
  );
}

export function EnglishWorkspace({ onExit }: { onExit: () => void }) {
  const lesson = ENGLISH_LESSONS[0];
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div lang="id" className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 text-indigo-950">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-100"><Languages className="size-5" aria-hidden="true" /></span>
            <div><p className="text-xs font-bold text-indigo-800">PintarHitung</p><p className="font-extrabold">Bahasa Inggris</p></div>
          </div>
          <button type="button" className={secondaryAction} onClick={onExit}>
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            <span>Kembali<span className="sr-only sm:not-sr-only"> ke Matematika</span></span>
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-4xl space-y-5 px-4 pb-10 pt-6 wrap-anywhere sm:px-6 sm:pt-8">
        <div className="space-y-2">
          {lesson && <p className="text-sm font-extrabold text-indigo-800">Pelajaran 1</p>}
          <h1 ref={heading} lang={lesson ? 'en' : undefined} tabIndex={-1} className={`text-3xl font-extrabold tracking-tight text-indigo-950 sm:text-4xl ${focusOutline}`}>
            {lesson?.title ?? 'Bahasa Inggris'}
          </h1>
          <p className="max-w-2xl leading-relaxed text-slate-600">{lesson?.summary ?? 'Pelajaran belum tersedia.'}</p>
        </div>
        {lesson && (
          <>
            {lesson.phrases.length > 0 && (
              <section className={panel} aria-labelledby="english-phrases-heading">
                <h2 id="english-phrases-heading" className={sectionHeading}><BookOpen className="size-5 shrink-0 text-indigo-700" aria-hidden="true" /> Frasa sehari-hari</h2>
                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  {lesson.phrases.map((group) => (
                    <div key={group.title} className="rounded-xl bg-slate-50 p-3">
                      <h3 className="font-extrabold text-indigo-950">{group.title}</h3>
                      <dl className="mt-1 divide-y divide-slate-200 text-sm">
                        {group.entries.map(({ english, indonesian }) => (
                          <div key={english} className="grid grid-cols-2 gap-x-2 py-1.5 last:pb-0 md:grid-cols-1">
                            <dt lang="en" className="font-bold text-slate-900">{english}</dt>
                            <dd className="text-slate-600">{indonesian}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            )}
            {lesson.dialogue.length > 0 && <EnglishPodcast turns={lesson.dialogue} />}
            <section className={`${panel} space-y-3`} aria-labelledby="english-quiz-heading">
              <h2 id="english-quiz-heading" className={sectionHeading}><ListChecks className="size-5 shrink-0 text-indigo-700" aria-hidden="true" /> Cek paham</h2>
              <EnglishQuiz questions={lesson.quiz} />
            </section>
          </>
        )}
      </main>
    </div>
  );
}
