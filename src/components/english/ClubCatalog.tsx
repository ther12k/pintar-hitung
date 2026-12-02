import { useId, type RefObject } from 'react';
import { Check, ChevronRight, ListChecks } from 'lucide-react';
import { CLUB_MISSIONS, CLUB_TOPICS, type ClubMission, type ClubTopicId } from '../../domain/english/club';
import { ENGLISH_LESSONS, type EnglishLesson } from '../../domain/english/curriculum';
import { SubjectPostcard } from '../ui/SubjectPostcard';
import { ClubPostcardArt, ClubStamp } from './ClubArt';

interface ClubCatalogProps {
  studentName: string;
  best: Record<string, number>;
  topic: ClubTopicId;
  onTopicChange: (id: ClubTopicId) => void;
  nextLesson: EnglishLesson;
  onSelect: (id: string) => void;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

/** A future lesson without a club mission still opens from the first theme. */
export function getClubLessonTopic(lessonId: string): ClubTopicId {
  const mission: ClubMission | undefined = CLUB_MISSIONS[lessonId];
  return mission?.topic ?? 'hello';
}

const catalog = ENGLISH_LESSONS.map((lesson, index) => ({
  lesson,
  number: String(index + 1).padStart(2, '0'),
  topic: getClubLessonTopic(lesson.id),
}));

const themes = CLUB_TOPICS.map(({ id, label }) => ({ id, label, entries: catalog.filter((entry) => entry.topic === id) }));

export function ClubCatalog({ studentName, best, topic, onTopicChange, nextLesson, onSelect, headingRef }: ClubCatalogProps) {
  const baseId = useId();
  const selected = themes.find(({ id }) => id === topic);
  const practiced = catalog.filter(({ lesson }) => best[lesson.id] !== undefined).length;
  const next = catalog.find(({ lesson }) => lesson.id === nextLesson.id);
  const nextAction = best[nextLesson.id] !== undefined ? 'Ulangi pelajaran' : practiced ? 'Lanjut ke pelajaran' : 'Mulai pelajaran';

  return (
    <div lang="id" className="club-catalog min-w-0 space-y-7 wrap-anywhere sm:space-y-9">
      <SubjectPostcard
        headingId="english-home-heading"
        headingRef={headingRef}
        kicker="Kartu pos · Kelas 3"
        title={<>English <span className="club-swash">Club</span></>}
        titleLang="en"
        description={<><strong>Halo{studentName.trim() && `, ${studentName.trim()}`}!</strong> Buka satu kartu, lalu coba ngobrol dalam bahasa Inggris.</>}
        stamp={<ClubStamp topic={getClubLessonTopic(nextLesson.id)} className="size-9" />}
        art={<ClubPostcardArt className="h-auto w-full" />}
        actionLabel={`${nextAction}${next ? ` ${next.number}` : ''}`}
        actionTitle={nextLesson.title}
        actionLang="en"
        onAction={() => onSelect(nextLesson.id)}
      />

      <section aria-labelledby="english-lessons-heading" className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
          <div>
            <p className="club-kicker flex items-center gap-2"><span aria-hidden="true" className="h-px w-6 bg-current" /> Album pelajaran</p>
            <h2 id="english-lessons-heading" className="mt-1 font-display text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">Pilih tema</h2>
          </div>
          <p className="flex items-center gap-2 text-sm text-(--club-muted)">
            <ListChecks className="size-5 shrink-0 text-(--club-teal)" aria-hidden="true" />
            <span><strong>{practiced} dari {catalog.length}</strong> kuis dicoba</span>
          </p>
        </div>

        <fieldset className="mt-4 min-w-0">
          <legend className="sr-only">Pilih tema pelajaran</legend>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
            {themes.map(({ id, label, entries }) => (
              <label key={id} className="relative min-w-0 cursor-pointer">
                <input type="radio" name={`${baseId}-topic`} value={id} checked={topic === id} onChange={() => onTopicChange(id)} aria-controls={`${baseId}-lessons`} className="club-choice sr-only" />
                <span className="club-topic-card relative flex h-full min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2.5 text-center sm:flex-row sm:justify-start sm:gap-3 sm:px-3 sm:py-3 sm:text-left lg:px-4">
                  <ClubStamp topic={id} className="size-8 shrink-0 sm:size-11 lg:size-14" />
                  <span className="min-w-0">
                    <span className="block font-display text-sm leading-tight font-extrabold sm:text-base lg:text-lg">{label}</span>
                    <span className="mt-1 block text-xs leading-tight text-(--club-muted)">{entries.length} pelajaran</span>
                  </span>
                  <span aria-hidden="true" className="club-choice-mark absolute top-1.5 right-1.5 grid size-3.5 shrink-0 place-items-center rounded-full sm:static sm:ml-auto sm:size-4">
                    {topic === id && <Check className="size-2.5 sm:size-3" strokeWidth={3} />}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div id={`${baseId}-lessons`} className="mt-3 min-w-0 sm:mt-4">
          <h3 id={`${baseId}-theme-heading`} className="sr-only">Pelajaran dalam tema {selected?.label}</h3>
          {selected?.entries.length ? (
            <ol aria-labelledby={`${baseId}-theme-heading`} className="club-index rounded-xl">
              {selected.entries.map(({ lesson, number }) => {
                const score = best[lesson.id];
                const rowId = `${baseId}-${lesson.id}`;
                return (
                  <li key={lesson.id} value={Number(number)}>
                    <button id={`club-open-${lesson.id}`} type="button" onClick={() => onSelect(lesson.id)} aria-labelledby={`${rowId}-number ${rowId}-title`} aria-describedby={`${rowId}-summary ${rowId}-score`} className="club-lesson grid w-full min-w-0 scroll-mt-5 grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-2.5 gap-y-1 rounded-xl px-3 py-3.5 text-left sm:gap-x-4 sm:px-5 sm:py-4 lg:grid-cols-[auto_minmax(0,1fr)_auto_auto] lg:items-center">
                      <span id={`${rowId}-number`} className="club-number grid size-8 shrink-0 place-items-center rounded-md font-mono text-sm leading-none font-bold tabular-nums sm:size-10"><span className="sr-only">Pelajaran </span>{number}</span>
                      <span className="min-w-0">
                        <span id={`${rowId}-title`} lang="en" className="block font-display text-base leading-snug font-extrabold sm:text-lg">{lesson.title}</span>
                        <span id={`${rowId}-summary`} className="mt-0.5 block text-sm leading-relaxed text-(--club-muted)">{lesson.summary}</span>
                      </span>
                      <span id={`${rowId}-score`} className={`col-start-2 row-start-2 text-xs leading-relaxed lg:col-auto lg:row-auto ${score !== undefined ? 'font-bold text-(--club-teal)' : 'text-(--club-muted)'}`}>
                        {score !== undefined ? `Skor terbaik: ${score}/${lesson.quiz.length} benar` : 'Kuis belum dicoba'}
                      </span>
                      <ChevronRight className="col-start-3 row-start-1 mt-1.5 size-4 shrink-0 text-(--club-berry) lg:col-auto lg:row-auto lg:mt-0 lg:size-5" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="club-index rounded-xl p-4 text-sm">Belum ada pelajaran di tema ini. Pilih tema lain, ya.</p>
          )}
        </div>
      </section>
    </div>
  );
}
