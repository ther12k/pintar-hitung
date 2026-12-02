import type { ReactNode, RefObject } from 'react';
import { ArrowRight, Mail } from 'lucide-react';

interface SubjectPostcardProps {
  headingId: string;
  headingRef?: RefObject<HTMLHeadingElement | null>;
  kicker: string;
  title: ReactNode;
  titleLang?: string;
  description: ReactNode;
  stamp: ReactNode;
  art: ReactNode;
  actionLabel: string;
  actionTitle: string;
  actionLang?: string;
  onAction: () => void;
}

export function SubjectPostcard({ headingId, headingRef, kicker, title, titleLang, description, stamp, art, actionLabel, actionTitle, actionLang, onAction }: SubjectPostcardProps) {
  return (
    <section aria-labelledby={headingId} className="club-postcard grid min-w-0 items-center gap-2 rounded-2xl px-4 pt-6 pb-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,.88fr)] sm:px-6 sm:py-7 lg:gap-4 lg:px-10 lg:py-8">
      <div className="min-w-0">
        <div className="flex min-w-0 items-center justify-between gap-2">
          <p className="club-kicker flex flex-wrap items-center gap-x-2 gap-y-1"><Mail className="size-4 shrink-0" aria-hidden="true" /> {kicker}</p>
          <div className="shrink-0 rotate-6 sm:hidden">{stamp}</div>
        </div>
        <h1 id={headingId} ref={headingRef} tabIndex={-1} lang={titleLang} className="club-heading mt-1 w-fit max-w-full scroll-mt-5 rounded-sm font-display text-4xl leading-[1.04] font-extrabold tracking-tight wrap-anywhere sm:mt-2 sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed sm:text-base">{description}</p>
        <button type="button" onClick={onAction} className="club-next mt-4 inline-flex min-h-12 max-w-full items-center justify-between gap-4 rounded-xl px-4 py-2.5 text-left sm:mt-5 sm:px-5 sm:py-3">
          <span className="min-w-0">
            <span className="block text-xs leading-snug font-bold">{actionLabel}</span>
            <span lang={actionLang} className="block font-display text-base leading-snug font-extrabold wrap-anywhere sm:text-lg">{actionTitle}</span>
          </span>
          <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
      <div className="hidden w-full max-w-sm justify-self-end sm:block">{art}</div>
    </section>
  );
}
