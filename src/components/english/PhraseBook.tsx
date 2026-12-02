import { useId } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Square, Volume2 } from 'lucide-react';
import type { EnglishPhraseGroup } from '../../domain/english/curriculum';
import type { EnglishSpeech } from './useEnglishSpeech';

export function ListenButton({ speech, trackKey, label }: { speech: EnglishSpeech; trackKey: string; label: string }) {
  const playing = speech.speaking === trackKey;
  const Icon = playing ? Square : Volume2;
  return (
    <button type="button" aria-pressed={playing} aria-label={label} onClick={() => speech.toggle(trackKey)}
      className={`grid size-11 shrink-0 place-items-center rounded-full border ${playing ? 'border-rose-800 bg-rose-800 text-white' : 'border-rose-200 bg-rose-50 text-rose-900 hover:bg-rose-100'}`}>
      <Icon className="size-4" aria-hidden="true" />
    </button>
  );
}

function PhraseList({ group, speech }: { group: EnglishPhraseGroup; speech: EnglishSpeech }) {
  if (group.kind === 'numbers') {
    return (
      <ul className="grid grid-cols-4 gap-2 p-3 min-[420px]:grid-cols-5 sm:p-4 lg:grid-cols-10">
        {group.entries.map(({ english, indonesian }) => {
          const playing = speech.speaking === english;
          const tile = `flex w-full flex-col items-center rounded-xl py-2 ${playing ? 'bg-rose-800 text-white' : 'bg-amber-50 text-amber-950'}`;
          const number = <><span className="font-display text-2xl font-extrabold tabular-nums">{indonesian}</span><span lang="en" className="text-sm font-bold">{english}</span></>;
          return <li key={english}>{speech.supported ? (
            <button type="button" aria-label={`Dengarkan ${english}, angka ${indonesian}`} aria-pressed={playing} onClick={() => speech.toggle(english)} className={tile}>{number}</button>
          ) : <div className={tile}>{number}</div>}</li>;
        })}
      </ul>
    );
  }

  return (
    <ul className="divide-y divide-stone-100 px-4 sm:px-5">
      {group.entries.map(({ english, indonesian, expanded }) => (
        <li key={english} className="flex items-center gap-3 py-3">
          <div className="min-w-0 flex-1">
            <p lang="en" className="text-base leading-relaxed text-slate-900">
              {expanded && <><span className="text-slate-600">{expanded}</span> <ArrowRight className="mx-0.5 inline size-4 text-rose-700" aria-hidden="true" /> </>}
              <strong>{english}</strong>
            </p>
            <p className="text-sm leading-relaxed text-slate-600">{indonesian}</p>
          </div>
          {speech.supported && <ListenButton speech={speech} trackKey={english} label={`Dengarkan ${english}`} />}
        </li>
      ))}
    </ul>
  );
}

export function PhraseBook({ groups, speech }: { groups: EnglishPhraseGroup[]; speech: EnglishSpeech }) {
  const bookId = useId();
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2.5">
        <BookOpen aria-hidden="true" className="size-5 text-rose-800" />
        <h3 className="font-display text-xl font-extrabold text-[var(--club-ink)]">Buku frasa</h3>
      </div>
      <p className="text-sm leading-relaxed text-slate-700">{speech.supported ? 'Buka satu bagian. Tekan tombol suara, lalu coba ucapkan sendiri.' : 'Buka satu bagian. Baca frasanya, lalu coba ucapkan sendiri.'}</p>
      <div className="overflow-clip rounded-2xl border border-[var(--club-line)] bg-white">
        {groups.map((group, index) => (
          <details key={group.title} name={bookId} open={index === 0} className="club-phrase-group group not-first:border-t not-first:border-[var(--club-line)]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 text-[var(--club-ink)] hover:bg-amber-50 sm:px-5">
              <span aria-hidden="true" className="font-mono text-xs font-bold text-rose-800">{String(index + 1).padStart(2, '0')}</span>
              <span className="min-w-0 flex-1 font-bold leading-snug">{group.title}</span>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
            </summary>
            <PhraseList group={group} speech={speech} />
          </details>
        ))}
      </div>
    </div>
  );
}
