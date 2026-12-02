import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, Compass, Lightbulb, ListChecks, Mic, PencilLine, RotateCcw, Volume2 } from 'lucide-react';
import { ENGLISH_LESSONS, type EnglishDialogueTurn, type EnglishLesson, type EnglishQuizQuestion, type EnglishQuizReference, type EnglishWritingPractice } from '../domain/english/curriculum';
import { CLUB_MISSIONS, CLUB_TOPICS, type ClubTopicId } from '../domain/english/club';
import { SpeakerAvatar } from './english/Art';
import { ClubStamp } from './english/ClubArt';
import { ClubCatalog, getClubLessonTopic } from './english/ClubCatalog';
import { MissionPostcard } from './english/MissionPostcard';
import { ListenButton, PhraseBook } from './english/PhraseBook';
import { useEnglishSpeech, type EnglishSpeech } from './english/useEnglishSpeech';
import { LessonSteps } from './ui/LessonSteps';
import './english/club-lesson.css';

const action = 'club-action club-button';
const secondaryAction = 'club-button-secondary';

const lessonSteps = [
  { id: 'phrases', label: 'Main & dengar', short: 'Jelajah', icon: Compass },
  { id: 'podcast', label: 'Studio podcast', short: 'Podcast', icon: Mic },
  { id: 'quiz', label: 'Cek paham', short: 'Kuis', icon: ListChecks },
] as const;

type LessonStep = (typeof lessonSteps)[number]['id'];

function lineText(turn: EnglishDialogueTurn, value: string | undefined): string {
  return `${turn.before}${value || turn.blank?.example || ''}${turn.after ?? ''}`.replace(/\s+/g, ' ').trim();
}

function PodcastScene({ turns, speech }: { turns: EnglishDialogueTurn[]; speech: EnglishSpeech }) {
  const [draft, setDraft] = useState<Record<number, string>>({});
  const baseId = useId();
  const lines = turns.map((turn, index) => lineText(turn, draft[index]));

  return (
    <div className="space-y-5">
      <p className="max-w-prose text-base leading-relaxed text-slate-700">
        Bayangkan kamu sedang siaran. Ketuk contoh atau isi sendiri bagian yang kosong. Pakai nama dan cerita rekaan, bukan data pribadi.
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
            <li key={index} className={`flex items-start gap-2 sm:gap-3 ${host ? '' : 'flex-row-reverse'}`}>
              <SpeakerAvatar speaker={turn.speaker} className="mt-1 size-9 shrink-0 sm:size-12" />
              <div className={`min-w-0 max-w-full sm:max-w-[85%] ${host ? '' : 'text-right'}`}>
                <div className={`mb-1 flex items-center gap-2 ${host ? '' : 'flex-row-reverse'}`}>
                  <span className="text-sm font-extrabold text-rose-900"><span lang="en">{turn.speaker}</span> · {host ? 'Pemandu' : 'Tamu'}</span>
                  {speech.supported && <ListenButton speech={speech} trackKey={text} label={`Dengarkan giliran ${index + 1}: ${turn.speaker}`} />}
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
                      size={Math.max(turn.blank.example.length, draft[index]?.length ?? 0, 6)}
                      value={draft[index] ?? ''}
                      onChange={(event) => {
                        const value = event.target.value;
                        setDraft((previous) => ({ ...previous, [index]: value }));
                      }}
                      aria-describedby={`${inputId}-before ${turn.after ? `${inputId}-after ` : ''}${inputId}-example`}
                      className="max-w-full rounded-md border-b-2 border-rose-700 bg-white px-2 py-0.5 align-baseline text-base leading-relaxed text-slate-900 placeholder:text-slate-400"
                    />
                  )}
                  {turn.after && <span id={turn.blank ? `${inputId}-after` : undefined}>{turn.after}</span>}
                </p>
                {turn.blank && (
                  <p className={`mt-1.5 text-sm leading-relaxed text-slate-600 ${host ? '' : 'text-right'}`}>
                    <label htmlFor={inputId} className="block font-semibold text-slate-700">{turn.blank.label}</label>
                    <button type="button" onClick={() => setDraft((previous) => ({ ...previous, [index]: turn.blank!.example }))}
                      className="mt-1 inline-flex min-h-11 max-w-full flex-wrap items-center justify-center gap-x-1 rounded-xl border border-dashed border-stone-400 bg-amber-50 px-3 py-1 text-sm text-stone-800 hover:bg-amber-100">
                      Pakai contoh: <span id={`${inputId}-example`} lang="en" className="font-bold">{turn.blank.example}</span>
                    </button>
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
          <h3 className="font-bold text-rose-950">Ganti suara, ganti peran</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">
            Coba suara berbeda untuk tiap tokoh. Kalau ada teman, ajak bertukar peran. Tidak perlu merekam dan tidak ada nilai.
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
    <section className="space-y-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
      <h3 className="flex items-center gap-2 text-xl font-extrabold text-[var(--club-ink)]"><PencilLine className="size-5 shrink-0" aria-hidden="true" /> Pojok menulis</h3>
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

interface NextLesson {
  title: string;
  open: () => void;
}

function EnglishQuiz({ questions, reference, topic, next, onComplete, onReview, onClose }: {
  questions: EnglishQuizQuestion[];
  reference?: EnglishQuizReference;
  topic: ClubTopicId;
  next?: NextLesson;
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
        <div role="status" className="flex items-start gap-4 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-teal-950">
          <ClubStamp topic={topic} className="club-imprint mt-1 size-14 shrink-0 sm:size-20" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold uppercase tracking-widest text-teal-800">Kuis selesai</p>
            <h3 ref={result} tabIndex={-1} className="mt-1 scroll-mt-6 text-2xl leading-tight font-extrabold focus:outline-none">{score} dari {questions.length} jawaban benar</h3>
            <p className="mt-2 leading-relaxed">{score === questions.length ? 'Semua jawabanmu tepat. Coba pakai satu frasa saat bermain peran!' : 'Untuk latihan lagi, buka buku frasa. Kamu bisa mencoba kuis ini lagi kapan saja.'}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {next && <button type="button" className={action} onClick={next.open}><span>Lanjut: <span lang="en">{next.title}</span></span><ArrowRight className="size-4 shrink-0" aria-hidden="true" /></button>}
          <button type="button" className={next ? secondaryAction : action} onClick={onClose}>Kembali ke daftar pelajaran</button>
          <button type="button" className={secondaryAction} onClick={onReview}>Buka buku frasa</button>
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
              <strong>{correct ? 'Tepat! ' : <>Belum tepat. Jawabannya: <span lang="en">{question.correctAnswer}</span>{/[.!?]$/.test(question.correctAnswer) ? ' ' : '. '}</>}</strong>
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

function EnglishLessonPanel({ lesson, next, onComplete, onClose }: {
  lesson: EnglishLesson;
  next?: NextLesson;
  onComplete: (correct: number) => void;
  onClose: () => void;
}) {
  const speech = useEnglishSpeech();
  const [step, setStep] = useState<LessonStep>('phrases');
  const [writingDraft, setWritingDraft] = useState('');
  const sectionTitle = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const mission = CLUB_MISSIONS[lesson.id];
  const titleStyle = 'scroll-mt-4 font-display text-2xl font-extrabold tracking-tight text-[var(--club-ink)] focus:outline-none sm:text-3xl';

  function changeStep(to: LessonStep) {
    if (step === to) return;
    speech.stop();
    moveFocus.current = true;
    setStep(to);
  }

  useEffect(() => {
    if (moveFocus.current) sectionTitle.current?.focus();
    moveFocus.current = false;
  }, [step]);

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <LessonSteps steps={lessonSteps} active={step} onChange={changeStep} />

      {/* Tetap terpasang agar pindah tahap tidak menghapus dialog, tulisan, atau jawaban kuis. */}
      <section hidden={step !== 'phrases'} className="space-y-4" aria-labelledby="club-explore-title">
        <h2 id="club-explore-title" ref={step === 'phrases' ? sectionTitle : undefined} tabIndex={-1} className={titleStyle}>Jelajah kata</h2>
        <div className={`grid items-start gap-5 sm:gap-7 ${mission ? 'lg:grid-cols-2' : ''}`}>
          {mission && <MissionPostcard mission={mission} speech={speech} />}
          <PhraseBook groups={lesson.phrases} speech={speech} />
        </div>
        <button type="button" className={action} onClick={() => changeStep('podcast')}>Lanjut ke podcast <ArrowRight className="size-4" aria-hidden="true" /></button>
      </section>

      <section hidden={step !== 'podcast'} className="club-card mx-auto w-full max-w-3xl space-y-5 p-4 sm:p-6" aria-labelledby="club-podcast-title">
        <h2 id="club-podcast-title" ref={step === 'podcast' ? sectionTitle : undefined} tabIndex={-1} className={titleStyle}>Studio podcast</h2>
        <PodcastScene turns={lesson.dialogue} speech={speech} />
        {lesson.writingPractice && <WritingPractice practice={lesson.writingPractice} draft={writingDraft} onDraftChange={setWritingDraft} />}
        <button type="button" className={action} onClick={() => changeStep('quiz')}>Mulai cek paham <ArrowRight className="size-4" aria-hidden="true" /></button>
      </section>

      <section hidden={step !== 'quiz'} className="club-card mx-auto w-full max-w-3xl space-y-5 p-4 sm:p-6" aria-labelledby="club-quiz-title">
        <h2 id="club-quiz-title" ref={step === 'quiz' ? sectionTitle : undefined} tabIndex={-1} className={titleStyle}>Cek paham</h2>
        <EnglishQuiz questions={lesson.quiz} reference={lesson.quizReference} topic={getClubLessonTopic(lesson.id)} next={next} onComplete={onComplete} onReview={() => changeStep('phrases')} onClose={onClose} />
      </section>
    </div>
  );
}

export function EnglishWorkspace({ studentName }: { studentName: string }) {
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [best, setBest] = useState<Record<string, number>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const lastLessonId = useRef<string | null>(null);
  const nextLesson = ENGLISH_LESSONS.find((item) => best[item.id] === undefined) ?? ENGLISH_LESSONS[0];
  const [topic, setTopic] = useState<ClubTopicId>(() => getClubLessonTopic(nextLesson?.id ?? ''));
  const lessonIndex = ENGLISH_LESSONS.findIndex((item) => item.id === lessonId);
  const lesson = ENGLISH_LESSONS[lessonIndex];
  const following = ENGLISH_LESSONS[lessonIndex + 1];

  function openLesson(id: string) {
    lastLessonId.current = id;
    setTopic(getClubLessonTopic(id));
    setLessonId(id);
  }

  useEffect(() => {
    if (!lastLessonId.current) return;
    if (!lessonId) {
      const cardButton = document.getElementById(`club-open-${lastLessonId.current}`);
      if (cardButton) {
        cardButton.focus({ preventScroll: true });
        cardButton.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, [lessonId]);

  if (!nextLesson) return null;

  return (
    <main id="main-content" tabIndex={-1} className={`english-club mx-auto w-full max-w-6xl px-4 pt-4 pb-12 wrap-anywhere sm:px-6 sm:pt-7 ${lesson ? 'space-y-5' : ''}`}>
      {lesson ? (
        <>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <button type="button" className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold text-slate-700 hover:text-rose-900" onClick={() => setLessonId(null)}><ArrowLeft className="size-4" aria-hidden="true" /> Daftar pelajaran</button>
            <p className="text-sm font-bold text-rose-900">Pelajaran {String(lessonIndex + 1).padStart(2, '0')} · {CLUB_TOPICS.find((item) => item.id === topic)?.label}</p>
          </div>
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <h1 ref={heading} lang="en" tabIndex={-1} className="club-heading font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">{lesson.title}</h1>
              <p className="mt-2 max-w-2xl leading-relaxed text-slate-700">{lesson.summary}</p>
            </div>
            <ClubStamp topic={topic} className="mt-1 hidden size-16 shrink-0 -rotate-3 sm:block lg:size-24" />
          </div>
          <EnglishLessonPanel
            key={lesson.id}
            lesson={lesson}
            next={following && { title: following.title, open: () => openLesson(following.id) }}
            onComplete={(correct) => setBest((current) => ({ ...current, [lesson.id]: Math.max(current[lesson.id] ?? 0, correct) }))}
            onClose={() => setLessonId(null)}
          />
        </>
      ) : (
        <ClubCatalog
          studentName={studentName}
          best={best}
          topic={topic}
          onTopicChange={setTopic}
          nextLesson={nextLesson}
          onSelect={openLesson}
          headingRef={heading}
        />
      )}
    </main>
  );
}
