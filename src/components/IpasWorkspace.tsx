import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Eye, FlaskConical, ListChecks, MessageCircle, Sprout } from 'lucide-react';
import { IPAS_CHAPTERS, IPAS_LESSONS, type IpasLesson, type ObservationGroup } from '../domain/ipas/curriculum';
import { loadIpasProgress, recordIpasQuiz, saveIpasProgress, type IpasProgress } from '../domain/ipas/progress';
import { ipasAction, ipasSecondaryAction, IpasQuiz, PracticeActivity } from './ipas/Activities';
import { StageVisual } from './ipas/StageVisual';

const lessonSteps = [
  { id: 'observe', label: 'Amati', icon: Eye },
  { id: 'practice', label: 'Coba dan jelaskan', icon: FlaskConical },
  { id: 'quiz', label: 'Cek paham', icon: ListChecks },
] as const;

type LessonStep = typeof lessonSteps[number]['id'];

function ObservationCards({ group }: { group: ObservationGroup }) {
  const isSequence = group.layout === 'sequence';
  const CardList = isSequence ? 'ol' : 'ul';
  const columns = group.cards.length >= 5 ? 'sm:grid-cols-2 lg:grid-cols-5' : group.cards.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : group.cards.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';

  return (
    <div>
      <h3 className="mb-3 text-lg font-extrabold text-slate-900">{group.title}</h3>
      <CardList className={`grid gap-3 ${columns}`}>
        {group.cards.map((card, index) => (
          <li key={card.id} className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-white p-3 sm:flex-col sm:p-4">
            <div className="relative grid h-16 w-[4.5rem] shrink-0 place-items-center rounded-xl bg-emerald-50 sm:h-24 sm:w-full">
              {isSequence && <span className="absolute left-1 top-1 rounded-md bg-white px-1.5 py-0.5 font-mono text-xs font-bold text-emerald-900" aria-hidden="true">{index + 1}</span>}
              <StageVisual visual={card.visual} className="h-full w-full max-w-36" />
            </div>
            <div>
              <h4 className="font-bold leading-snug text-slate-900">{card.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{card.detail}</p>
            </div>
          </li>
        ))}
      </CardList>
    </div>
  );
}

function IpasLessonPanel({ lesson, onComplete, onClose }: { lesson: IpasLesson; onComplete: (correct: number) => void; onClose: () => void }) {
  const [step, setStep] = useState<LessonStep>('observe');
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
      <nav aria-label="Tahap pelajaran" className="grid grid-cols-3 gap-2 rounded-2xl border border-emerald-100 bg-white p-2">
        {lessonSteps.map(({ id, label, icon: Icon }, index) => (
          <button key={id} type="button" aria-current={step === id ? 'step' : undefined} onClick={() => setStep(id)}
            className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center text-xs font-extrabold sm:flex-row sm:gap-2 sm:text-sm ${step === id ? 'bg-emerald-800 text-white' : 'text-emerald-950 hover:bg-emerald-50'}`}>
            <Icon className="size-4 shrink-0" aria-hidden="true" /> <span>{index + 1}. {label}</span>
          </button>
        ))}
      </nav>

      {step === 'observe' && (
        <section className="space-y-5" aria-labelledby="ipas-step-heading">
          <h2 id="ipas-step-heading" ref={sectionTitle} tabIndex={-1} className="scroll-mt-6 text-2xl font-extrabold text-emerald-950">Amati dan bandingkan</h2>
          {lesson.observations.map((group) => <ObservationCards key={group.title} group={group} />)}
          <button type="button" className={ipasAction} onClick={() => setStep('practice')}>Mulai kegiatan <ArrowRight className="size-4" aria-hidden="true" /></button>
        </section>
      )}

      {step === 'practice' && (
        <section className="space-y-5 rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6" aria-labelledby="ipas-step-heading">
          <h2 id="ipas-step-heading" ref={sectionTitle} tabIndex={-1} className="scroll-mt-6 text-2xl font-extrabold text-emerald-950">{lesson.activity.title}</h2>
          <PracticeActivity activity={lesson.activity} />
          <aside className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-emerald-800" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-emerald-950">Ceritakan dengan kata-katamu</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{lesson.reflection}</p>
            </div>
          </aside>
          <button type="button" className={ipasAction} onClick={() => setStep('quiz')}>Mulai cek paham <ArrowRight className="size-4" aria-hidden="true" /></button>
        </section>
      )}

      {step === 'quiz' && (
        <section className="space-y-5 rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6" aria-labelledby="ipas-step-heading">
          <h2 id="ipas-step-heading" ref={sectionTitle} tabIndex={-1} className="scroll-mt-6 text-2xl font-extrabold text-emerald-950">Cek paham</h2>
          <IpasQuiz questions={lesson.quiz} onComplete={onComplete} onReview={() => setStep('observe')} onClose={onClose} />
        </section>
      )}
    </div>
  );
}

export function IpasWorkspace({ studentName, onExit }: { studentName: string; onExit: () => void }) {
  const [progress, setProgress] = useState<IpasProgress>(loadIpasProgress);
  const [lessonId, setLessonId] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lesson = IPAS_LESSONS.find((item) => item.id === lessonId);
  const practiced = IPAS_LESSONS.filter((item) => progress[item.id]?.attempts).length;

  useEffect(() => {
    saveIpasProgress(progress);
  }, [progress]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Jelajah IPAS — PintarHitung';
    return () => { document.title = previousTitle; };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [lessonId]);

  return (
    <div className="min-h-screen bg-[#f4f8f3] text-slate-900">
      <header className="border-b border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 text-emerald-950">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald-100"><Sprout className="size-5" aria-hidden="true" /></span>
            <div><p className="text-xs font-bold text-emerald-800">PintarHitung</p><p className="font-extrabold">Jelajah IPAS</p></div>
          </div>
          <button type="button" className={ipasSecondaryAction} onClick={onExit}><ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke Matematika</button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-7 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
        {lesson ? (
          <>
            <div>
              <button type="button" className={ipasSecondaryAction} onClick={() => setLessonId(null)}><ArrowLeft className="size-4" aria-hidden="true" /> Daftar pelajaran IPAS</button>
              <p className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-900"><BookOpen className="size-4" aria-hidden="true" /> IPAS · Rujukan buku hlm. {lesson.pages}</p>
              <h1 ref={heading} tabIndex={-1} className="mt-2 text-3xl font-extrabold tracking-tight text-emerald-950 focus:outline-none sm:text-4xl">{lesson.title}</h1>
              <p className="mt-2 leading-relaxed text-slate-600">{lesson.summary}</p>
            </div>
            <IpasLessonPanel key={lesson.id} lesson={lesson}
              onComplete={(correct) => setProgress((current) => recordIpasQuiz(current, lesson.id, correct))}
              onClose={() => setLessonId(null)} />
          </>
        ) : (
          <>
            <section className="grid items-center gap-5 rounded-3xl bg-emerald-950 px-5 py-7 text-white sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-10" aria-labelledby="ipas-home-heading">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-200">Ilmu Pengetahuan Alam dan Sosial</p>
                <h1 id="ipas-home-heading" ref={heading} tabIndex={-1} className="mt-2 text-4xl font-extrabold tracking-tight focus:outline-none sm:text-5xl">Jelajah IPAS</h1>
                <p className="mt-3 max-w-md text-base leading-relaxed text-emerald-100">Halo, {studentName}! Amati bagaimana hewan tumbuh, susun tahap hidupnya, lalu ceritakan perubahan yang kamu lihat.</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm font-bold text-emerald-50"><ListChecks className="size-4" aria-hidden="true" /> {practiced} dari {IPAS_LESSONS.length} kuis sudah dicoba</p>
              </div>
              <div className="mx-auto flex w-full max-w-sm items-center justify-between gap-1" aria-hidden="true">
                <StageVisual visual="egg" className="min-w-0 flex-1 rounded-2xl bg-emerald-50" />
                <ArrowRight className="size-5 shrink-0 text-emerald-200" />
                <StageVisual visual="caterpillar" className="min-w-0 flex-1 rounded-2xl bg-emerald-50" />
                <ArrowRight className="size-4 shrink-0 text-emerald-200" />
                <StageVisual visual="pupa" className="min-w-0 flex-1 rounded-2xl bg-emerald-50" />
                <ArrowRight className="size-4 shrink-0 text-emerald-200" />
                <StageVisual visual="butterfly" className="min-w-0 flex-1 rounded-2xl bg-emerald-50" />
              </div>
            </section>

            {IPAS_CHAPTERS.map((chapter) => (
              <section key={chapter.id} aria-labelledby={chapter.id}>
                <p className="text-sm font-extrabold text-emerald-800">{chapter.label}</p>
                <h2 id={chapter.id} className="mt-1 text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">{chapter.title}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">{chapter.summary}</p>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {chapter.lessons.map((item, index) => {
                    const record = progress[item.id];
                    const mastered = record?.bestCorrect === item.quiz.length;
                    return (
                      <li key={item.id}>
                        <button type="button" onClick={() => setLessonId(item.id)} className="group flex h-full w-full items-start gap-3 rounded-2xl border border-emerald-100 bg-white p-4 text-left transition-colors hover:border-emerald-500 sm:gap-4">
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 font-mono text-sm font-bold text-emerald-900" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-extrabold text-emerald-950">{item.title}</span>
                            <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.summary}</span>
                            <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                              {mastered && <Check className="size-4" aria-hidden="true" />}
                              {record ? `Skor terbaik: ${record.bestCorrect}/${item.quiz.length} benar` : 'Belum mencoba kuis'}
                            </span>
                          </span>
                          <ChevronRight className="mt-2 size-5 shrink-0 text-emerald-700" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </>
        )}
      </main>
    </div>
  );
}
