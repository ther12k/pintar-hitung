import { Calculator, Languages, Sprout } from 'lucide-react';
import type { ActiveSubjectId } from '../../domain/types';

const subjects = [
  { id: 'matematika', label: 'Matematika', icon: Calculator },
  { id: 'ipas', label: 'IPAS', icon: Sprout },
  { id: 'bahasa-inggris', label: 'Bahasa Inggris', icon: Languages },
] as const;

export function SubjectNav({ active, getHref, onSelect }: {
  active: ActiveSubjectId;
  getHref: (subject: ActiveSubjectId) => string;
  onSelect: (subject: ActiveSubjectId) => void;
}) {
  return (
    <header className="club-chrome border-b">
      <a href="#main-content" className="club-button sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50">Lewati ke isi utama</a>
      <div className="mx-auto grid max-w-6xl gap-1 px-4 pt-2.5 pb-1.5 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:px-6 sm:py-2">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-display text-xl leading-tight font-extrabold tracking-tight">PintarHitung</span>
          <span className="border-l border-(--club-edge) pl-2 text-xs font-bold text-(--club-muted)">Kelas 3</span>
        </div>
        <nav aria-label="Mata pelajaran" className="grid min-w-0 grid-cols-[1fr_.72fr_1.23fr] gap-1 sm:flex sm:gap-2">
          {subjects.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={getHref(id)}
              aria-current={active === id ? 'page' : undefined}
              onClick={(event) => {
                if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onSelect(id);
              }}
              className="club-subject-link flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg px-1.5 py-2 text-center text-xs leading-tight font-bold wrap-anywhere sm:px-3 sm:text-sm"
            >
              <Icon className="hidden size-4 shrink-0 min-[360px]:block" aria-hidden="true" />
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
