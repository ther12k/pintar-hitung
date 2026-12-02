import { BookOpen, ClipboardCheck, ShieldCheck, Trophy } from 'lucide-react';
import type { AppView } from '../domain/types';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS = [
  { id: 'belajar', label: 'Belajar', icon: BookOpen },
  { id: 'kuis', label: 'Kuis', icon: ClipboardCheck },
  { id: 'peringkat', label: 'Peringkat', icon: Trophy },
  { id: 'orang-tua', label: 'Orang Tua', icon: ShieldCheck },
] as const;

export function TopNav({ activeView, onNavigate }: TopNavProps) {
  const current = activeView === 'pelajaran' ? 'belajar' : activeView;

  return (
    <nav aria-label="Menu Matematika" className="club-chrome border-b">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_.82fr_1.1fr_1.1fr] gap-1 px-4 py-1 sm:px-6 lg:flex lg:gap-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            aria-current={current === id ? 'page' : undefined}
            className="club-subject-link flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg px-1 py-1 text-center text-xs leading-snug font-bold whitespace-nowrap sm:gap-2 lg:px-4 lg:text-sm"
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
