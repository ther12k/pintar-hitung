import { Check, ChevronRight, ListChecks } from 'lucide-react';
import { IPAS_CHAPTERS, IPAS_LESSONS } from '../../domain/ipas/curriculum';
import type { IpasProgress } from '../../domain/ipas/progress';
import { SubjectPostcard } from '../ui/SubjectPostcard';
import { IpasAnimalStamp, IpasPostcardArt } from './PostcardArt';

export function ipasLessonButtonId(lessonId: string) {
  return `ipas-open-${lessonId}`;
}

export function IpasCatalog({ studentName, progress, onSelect }: { studentName: string; progress: IpasProgress; onSelect: (id: string) => void }) {
  const practiced = IPAS_LESSONS.filter(({ id }) => (progress[id]?.attempts ?? 0) > 0).length;
  const recommended = IPAS_LESSONS.find(({ id }) => !progress[id]?.attempts)
    ?? IPAS_LESSONS.find(({ id, quiz }) => (progress[id]?.bestCorrect ?? 0) < quiz.length)
    ?? IPAS_LESSONS[0];
  const action = progress[recommended.id]?.attempts ? 'Ulangi pelajaran' : practiced ? 'Lanjut ke pelajaran' : 'Mulai pelajaran';
  const number = String(IPAS_LESSONS.indexOf(recommended) + 1).padStart(2, '0');
  const learner = studentName.trim();

  return (
    <div className="space-y-7 sm:space-y-9">
      <SubjectPostcard
        headingId="ipas-home-heading"
        kicker="Kartu pos · Kelas 3"
        title={<>Jelajah <span className="club-swash">IPAS</span></>}
        description={<><strong>Halo{learner && <>, <bdi>{learner}</bdi></>}!</strong> Amati bagaimana hewan tumbuh, susun tahap hidupnya, lalu ceritakan perubahan yang kamu lihat.</>}
        stamp={<IpasAnimalStamp visual="butterfly" className="size-10" />}
        art={<IpasPostcardArt className="h-auto w-full" />}
        actionLabel={`${action} ${number}`}
        actionTitle={recommended.title}
        onAction={() => onSelect(recommended.id)}
      />

      {IPAS_CHAPTERS.map((chapter) => (
        <section key={chapter.id} aria-labelledby={chapter.id}>
          <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
            <div>
              <p className="club-kicker flex items-center gap-2"><span aria-hidden="true" className="h-px w-6 bg-current" /> {chapter.label}</p>
              <h2 id={chapter.id} className="mt-1 text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">{chapter.title}</h2>
              <p className="mt-1 max-w-prose text-sm leading-relaxed text-(--club-muted)">{chapter.summary}</p>
            </div>
            <p className="flex items-center gap-2 text-sm text-(--club-muted)">
              <ListChecks className="size-5 shrink-0 text-(--club-teal)" aria-hidden="true" />
              <span><strong className="tabular-nums">{practiced} dari {IPAS_LESSONS.length}</strong> kuis dicoba</span>
            </p>
          </div>

          <ol role="list" className="club-index mt-3 rounded-xl sm:mt-4">
            {chapter.lessons.map((lesson) => {
              const record = progress[lesson.id];
              const mastered = record?.bestCorrect === lesson.quiz.length;
              const rowId = ipasLessonButtonId(lesson.id);
              const lessonNumber = String(IPAS_LESSONS.indexOf(lesson) + 1).padStart(2, '0');
              return (
                <li key={lesson.id}>
                  <button id={rowId} type="button" onClick={() => onSelect(lesson.id)}
                    aria-labelledby={`${rowId}-number ${rowId}-title`} aria-describedby={`${rowId}-summary ${rowId}-score`}
                    className="club-lesson grid w-full min-w-0 scroll-mt-5 grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-2.5 gap-y-1 rounded-xl px-3 py-3.5 text-start sm:gap-x-4 sm:px-5 sm:py-4 lg:grid-cols-[auto_minmax(0,1fr)_auto_auto] lg:items-center">
                    <span id={`${rowId}-number`} className="club-number grid size-8 place-items-center rounded-md font-mono text-sm leading-none font-bold tabular-nums sm:size-10"><span className="sr-only">Pelajaran </span>{lessonNumber}</span>
                    <span className="min-w-0">
                      <span id={`${rowId}-title`} className="block font-display text-base leading-snug font-extrabold sm:text-lg">{lesson.title}</span>
                      <span id={`${rowId}-summary`} className="mt-0.5 block text-sm leading-relaxed text-(--club-muted)">{lesson.summary}</span>
                    </span>
                    <span id={`${rowId}-score`} className={`col-start-2 row-start-2 flex items-center gap-1.5 text-xs leading-relaxed lg:col-auto lg:row-auto ${record ? 'font-bold text-(--club-teal)' : 'text-(--club-muted)'}`}>
                      {mastered && <Check className="size-4 shrink-0" aria-hidden="true" />}
                      <span>{record ? `Skor terbaik: ${record.bestCorrect}/${lesson.quiz.length} benar` : 'Kuis belum dicoba'}</span>
                    </span>
                    <ChevronRight className="col-start-3 row-start-1 mt-1.5 size-4 text-(--club-berry) lg:col-auto lg:row-auto lg:mt-0 lg:size-5" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
