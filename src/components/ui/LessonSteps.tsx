import type { LucideIcon } from 'lucide-react';
import type { CSSProperties } from 'react';

interface LessonStepsProps<Step extends string> {
  steps: readonly { id: Step; label: string; short: string; icon: LucideIcon }[];
  active: Step;
  onChange: (id: Step) => void;
  className?: string;
}

export function LessonSteps<Step extends string>({ steps, active, onChange, className = '' }: LessonStepsProps<Step>) {
  return (
    <nav aria-label="Tahap pelajaran" className={`club-steps ${className}`} style={{ '--lesson-steps': steps.length } as CSSProperties}>
      {steps.map(({ id, label, short, icon: Icon }, index) => (
        <button key={id} type="button" aria-current={active === id ? 'step' : undefined} onClick={() => onChange(id)} className="club-step">
          <Icon className="size-4 shrink-0" aria-hidden="true" />
          <span>{index + 1}. <span className="sm:hidden">{short}</span><span className="hidden sm:inline">{label}</span></span>
        </button>
      ))}
    </nav>
  );
}
