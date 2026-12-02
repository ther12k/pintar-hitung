import { useId, useState } from 'react';
import { BadgeCheck, Lightbulb, MailOpen, Volume2 } from 'lucide-react';
import type { ClubMission } from '../../domain/english/club';
import { ClubStamp } from './ClubArt';
import type { EnglishSpeech } from './useEnglishSpeech';

export function MissionPostcard({ mission, speech }: { mission: ClubMission; speech: EnglishSpeech }) {
  const [picked, setPicked] = useState<string | null>(null);
  const titleId = useId();
  const correct = picked === mission.answer;

  function choose(choice: string) {
    speech.stop();
    setPicked(choice);
  }

  return (
    <article aria-labelledby={titleId} className="club-postcard mt-1.5 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-rose-900"><MailOpen className="size-4 shrink-0" aria-hidden="true" /> Misi tanpa nilai</p>
          <h3 id={titleId} className="mt-2 font-display text-2xl leading-tight font-extrabold text-[var(--club-ink)] sm:text-3xl">{mission.title}</h3>
        </div>
        <ClubStamp topic={mission.topic} className="size-16 shrink-0 -rotate-6 sm:size-20" />
      </div>
      <fieldset className="mt-3 min-w-0">
        <legend className="max-w-prose text-base leading-relaxed text-slate-800">{mission.prompt}</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {mission.choices.map((choice) => (
            <button key={choice} type="button" lang="en" aria-pressed={picked === choice} onClick={() => choose(choice)}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-center font-bold ${picked !== choice ? 'border-stone-400 bg-white text-[var(--club-ink)] hover:border-rose-700 hover:bg-rose-50' : correct ? 'border-teal-700 bg-teal-50 text-teal-950' : 'border-amber-700 bg-amber-50 text-amber-950'}`}>
              {picked === choice && (correct ? <BadgeCheck className="size-5 shrink-0" aria-hidden="true" /> : <Lightbulb className="size-5 shrink-0" aria-hidden="true" />)}
              {choice}
            </button>
          ))}
        </div>
      </fieldset>
      <div role="status" aria-live="polite" aria-atomic="true">
        {picked && <p className={`mt-4 flex items-start gap-2 text-base leading-relaxed ${correct ? 'text-teal-950' : 'text-amber-950'}`}>
          {correct ? <BadgeCheck className="club-imprint mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden="true" /> : <Lightbulb className="mt-0.5 size-5 shrink-0 text-amber-800" aria-hidden="true" />}
          <span><strong>{correct ? 'Pas! ' : 'Coba lagi. '}</strong>{correct ? mission.payoff : mission.hint}</span>
        </p>}
      </div>
      {correct && speech.supported && (
        <button type="button" aria-pressed={speech.speaking === mission.answer} onClick={() => speech.toggle(mission.answer)} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal-900 underline decoration-teal-400 underline-offset-4">
          <Volume2 className="size-4" aria-hidden="true" /> {speech.speaking === mission.answer ? 'Hentikan suara' : 'Dengarkan jawabannya'}
        </button>
      )}
    </article>
  );
}
