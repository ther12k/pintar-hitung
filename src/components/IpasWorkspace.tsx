import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Eye, FlaskConical, ListChecks, MessageCircle } from 'lucide-react';
import { IPAS_LESSONS, type IpasLesson, type IpasVisual, type ObservationGroup } from '../domain/ipas/curriculum';
import { loadIpasProgress, recordIpasQuiz, saveIpasProgress, type IpasProgress, type IpasQuizRecord } from '../domain/ipas/progress';
import { IpasQuiz, PracticeActivity } from './ipas/Activities';
import { IpasCatalog, ipasLessonButtonId } from './ipas/Catalog';
import { focusInView } from './ipas/focus';
import { IpasAnimalStamp } from './ipas/PostcardArt';
import { StageVisual } from './ipas/StageVisual';
import { LessonSteps } from './ui/LessonSteps';

const lessonSteps = [
  { id: 'observe', label: 'Amati', short: 'Amati', icon: Eye },
  { id: 'practice', label: 'Coba dan jelaskan', short: 'Coba', icon: FlaskConical },
  { id: 'quiz', label: 'Cek paham', short: 'Kuis', icon: ListChecks },
] as const;

type LessonStep = typeof lessonSteps[number]['id'];
const sectionTitleStyle = 'club-heading scroll-mt-5 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl';

function ObservationCards({ group }: { group: ObservationGroup }) {
  const isSequence = group.layout === 'sequence';
  const CardList = isSequence ? 'ol' : 'ul';
  const columns = group.cards.length >= 5 ? 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
    : group.cards.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4'
    : group.cards.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';

  return (
    <div className="space-y-3">
      <h3 className="text-xl leading-tight font-extrabold">{group.title}</h3>
      <CardList role="list" className={`grid gap-3 ${columns}`}>
        {group.cards.map((card, index) => (
          <li key={card.id} className="club-card flex min-w-0 items-start gap-3 p-3 sm:flex-col sm:p-4">
            <div className="grid min-h-16 w-16 shrink-0 place-items-center rounded-xl bg-slate-50 sm:h-24 sm:w-full">
              <StageVisual visual={card.visual} className="h-auto w-full max-w-36" />
            </div>
            <div className="min-w-0">
              <h4 className="flex items-start gap-2 text-base leading-snug font-extrabold">
                {isSequence && <span className="club-number grid size-6 shrink-0 place-items-center rounded-md font-mono text-xs font-bold tabular-nums"><span className="sr-only">Tahap </span>{index + 1}</span>}
                <span>{card.title}</span>
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{card.detail}</p>
            </div>
          </li>
        ))}
      </CardList>
    </div>
  );
}

function IpasLessonPanel({ lesson, visual, record, onComplete, onClose }: {
  lesson: IpasLesson;
  visual: IpasVisual;
  record?: IpasQuizRecord;
  onComplete: (correct: number) => void;
  onClose: () => void;
}) {
  const [step, setStep] = useState<LessonStep>('observe');
  const [practiceDone, setPracticeDone] = useState(false);
  const sectionTitle = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  function changeStep(next: LessonStep) {
    if (next === step) return;
    moveFocus.current = true;
    setStep(next);
  }

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    focusInView(sectionTitle.current);
  }, [step]);

  return (
    <div className="space-y-5 sm:space-y-6">
      <LessonSteps steps={lessonSteps} active={step} onChange={changeStep} />

      {/* Keep the in-progress activity and quiz mounted while the learner refers back to Amati. */}
      <section hidden={step !== 'observe'} className="space-y-5 sm:space-y-6" aria-labelledby="ipas-observe-heading">
        <h2 id="ipas-observe-heading" ref={step === 'observe' ? sectionTitle : undefined} tabIndex={-1} className={sectionTitleStyle}>Amati dan bandingkan</h2>
        {lesson.observations.map((group) => <ObservationCards key={group.title} group={group} />)}
        <button type="button" className="club-button" onClick={() => changeStep('practice')}>Mulai kegiatan <ArrowRight className="size-4 shrink-0" aria-hidden="true" /></button>
      </section>

      <section hidden={step !== 'practice'} className="club-card mx-auto w-full max-w-3xl space-y-5 p-4 sm:p-6" aria-labelledby="ipas-practice-heading">
        <h2 id="ipas-practice-heading" ref={step === 'practice' ? sectionTitle : undefined} tabIndex={-1} className={sectionTitleStyle}>{lesson.activity.title}</h2>
        <PracticeActivity activity={lesson.activity} onDoneChange={setPracticeDone} />
        <aside className="flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4">
          <MessageCircle className="mt-0.5 size-5 shrink-0 text-(--club-berry)" aria-hidden="true" />
          <div className="min-w-0">
            <h3 className="text-base font-extrabold">Ceritakan dengan kata-katamu</h3>
            <p className="mt-1 max-w-prose text-sm leading-relaxed text-slate-700">{lesson.reflection}</p>
          </div>
        </aside>
        <button type="button" className={practiceDone ? 'club-button' : 'club-button-secondary'} onClick={() => changeStep('quiz')}>Mulai cek paham <ArrowRight className="size-4 shrink-0" aria-hidden="true" /></button>
      </section>

      <section hidden={step !== 'quiz'} className="club-card mx-auto w-full max-w-3xl space-y-5 p-4 sm:p-6" aria-labelledby="ipas-quiz-heading">
        <h2 id="ipas-quiz-heading" ref={step === 'quiz' ? sectionTitle : undefined} tabIndex={-1} className={sectionTitleStyle}>Cek paham</h2>
        <IpasQuiz questions={lesson.quiz} visual={visual} record={record} onComplete={onComplete} onReview={() => changeStep('observe')} onClose={onClose} />
      </section>
    </div>
  );
}

function lessonArt({ activity }: IpasLesson): IpasVisual {
  return (activity.kind === 'sequence' ? activity.stages[activity.stages.length - 1]?.visual : activity.items[0]?.visual) ?? 'butterfly';
}

export function IpasWorkspace({ studentName }: { studentName: string }) {
  const [progress, setProgress] = useState<IpasProgress>(loadIpasProgress);
  const [lessonId, setLessonId] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastLessonId = useRef<string | null>(null);
  const lessonIndex = IPAS_LESSONS.findIndex((item) => item.id === lessonId);
  const lesson = IPAS_LESSONS[lessonIndex];
  const visual = lesson ? lessonArt(lesson) : undefined;

  useEffect(() => {
    saveIpasProgress(progress);
  }, [progress]);

  function openLesson(id: string) {
    lastLessonId.current = id;
    setLessonId(id);
  }

  useEffect(() => {
    if (lessonId) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      heading.current?.focus({ preventScroll: true });
    } else if (lastLessonId.current) {
      focusInView(document.getElementById(ipasLessonButtonId(lastLessonId.current)));
    }
  }, [lessonId]);

  return (
    <main id="main-content" tabIndex={-1} lang="id" className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 pb-12 wrap-anywhere sm:px-6 sm:pt-7">
      {lesson && visual ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <button type="button" className="-ms-2 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-bold text-slate-700 hover:bg-sky-50 hover:text-(--club-berry)" onClick={() => setLessonId(null)}>
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" /> Daftar pelajaran IPAS
            </button>
            <p className="flex items-start gap-2 text-sm font-bold text-(--club-berry)">
              <BookOpen className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>Pelajaran {String(lessonIndex + 1).padStart(2, '0')} · Rujukan buku hlm. {lesson.pages}</span>
            </p>
          </div>
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1">
              <h1 ref={heading} tabIndex={-1} className="club-heading text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">{lesson.title}</h1>
              <p className="mt-2 max-w-2xl leading-relaxed text-slate-700">{lesson.summary}</p>
            </div>
            <IpasAnimalStamp visual={visual} className="mt-1 hidden size-16 shrink-0 -rotate-3 sm:block lg:size-24" />
          </div>
          <IpasLessonPanel key={lesson.id} lesson={lesson} visual={visual} record={progress[lesson.id]}
            onComplete={(correct) => setProgress((current) => recordIpasQuiz(current, lesson.id, correct))}
            onClose={() => setLessonId(null)} />
        </div>
      ) : (
        <IpasCatalog studentName={studentName} progress={progress} onSelect={openLesson} />
      )}
    </main>
  );
}
