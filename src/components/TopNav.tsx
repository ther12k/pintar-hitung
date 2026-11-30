import { BookOpen, ClipboardCheck, ShieldCheck, Star, Trophy } from 'lucide-react';
import type { AppView } from '../domain/types';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  studentName: string;
  xp: number;
  stars: number;
  onQuickStartLesson: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon: typeof BookOpen }[] = [
  { id: 'belajar', label: 'Belajar', icon: BookOpen },
  { id: 'kuis', label: 'Kuis', icon: ClipboardCheck },
  { id: 'peringkat', label: 'Peringkat', icon: Trophy },
  { id: 'orang-tua', label: 'Orang Tua', icon: ShieldCheck },
];

export function TopNav({
  activeView,
  onNavigate,
  studentName,
  xp,
  stars,
  onQuickStartLesson,
}: TopNavProps) {
  const effectiveActive: AppView = activeView === 'pelajaran' ? 'belajar' : activeView;

  return (
    <>
      <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('belajar')}
            className="font-display text-xl font-extrabold tracking-tight text-sky-700 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded-md"
          >
            PintarHitung
          </button>

          {/* Zone 2: 4 clean single-line navigation links (tablet landscape & desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-7 text-sm font-semibold"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = effectiveActive === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded-sm ${
                    isActive
                      ? 'text-sky-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[15px] h-0.5 bg-sky-600 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={activeView === 'pelajaran' ? () => onNavigate('belajar') : onQuickStartLesson}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              {activeView === 'pelajaran' ? 'Daftar Materi' : 'Mulai Latihan'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Portrait bottom thumb-zone navigation (h-14/h-16 keeps combined sticky <= 14%) */}
      <nav
        aria-label="Navigasi bawah"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3"
      >
        <div className="grid grid-cols-4 h-full max-w-xl mx-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveActive === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors whitespace-nowrap ${
                  isActive ? 'text-sky-700 font-bold' : 'text-slate-500 font-medium'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 2} />
                <span className="text-[11px] sm:text-xs leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Accessible live stats strip is intentionally rendered inside page content, never crowding the top bar */}
      <span className="sr-only">
        Siswa {studentName}, total {xp} XP dan {stars} bintang.
      </span>
    </>
  );
}
