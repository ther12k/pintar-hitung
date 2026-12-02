import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Volume2 } from 'lucide-react';
import { CHAPTERS, ORDERED_TEXTBOOK_PAGES } from '../domain/curriculum';
import { formatLambangBilangan, terbilangKapital, uraiNilaiTempat } from '../domain/numberWords';
import type { ChapterId, LessonId, TextbookPageRef } from '../domain/types';
import { speakIndonesian } from '../utils/speech';

interface TextbookPageGuideProps {
  onStartLesson: (lessonId: LessonId) => void;
}

type ChapterFilter = ChapterId | 'all';

const pageOptions = {
  all: ORDERED_TEXTBOOK_PAGES,
  'bab-1': ORDERED_TEXTBOOK_PAGES.filter(({ chapter }) => chapter === 'bab-1'),
  'bab-2': ORDERED_TEXTBOOK_PAGES.filter(({ chapter }) => chapter === 'bab-2'),
  'bab-3': ORDERED_TEXTBOOK_PAGES.filter(({ chapter }) => chapter === 'bab-3'),
};

const guideSelect = 'mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-slate-500 bg-white px-3 py-2 text-base font-semibold text-(--club-ink) focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-(--club-berry) sm:text-sm';

function TextbookIllustration({ page }: { page: TextbookPageRef }) {
  const [imageFailed, setImageFailed] = useState(false);
  const rotated = page.imageRotation === -90 || page.imageRotation === 90;
  const [first, second, result] = page.demoNumbers;
  const subtractionExample = page.demoNumbers.length >= 3 && first - second === result;
  const fallbackExample = subtractionExample
    ? `${formatLambangBilangan(first)} − ${formatLambangBilangan(second)} = ${formatLambangBilangan(result)}`
    : page.demoNumbers.map(formatLambangBilangan).join(' · ');

  return (
    <div className="min-w-0">
      {page.imagePath && !imageFailed ? (
        <figure>
          <div className={`flex w-full items-center justify-center overflow-hidden rounded-lg bg-slate-50 outline outline-black/10 -outline-offset-1 ${rotated ? 'aspect-[16/10]' : ''}`}>
            <img
              src={page.imagePath}
              alt={`Foto buku: ${page.title}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className={rotated
                ? `h-[160%] w-[62.5%] max-w-none object-contain ${page.imageRotation === -90 ? '-rotate-90' : 'rotate-90'}`
                : 'h-auto max-h-[28rem] w-full object-contain'}
            />
          </div>
          <figcaption className="mt-1.5 text-xs leading-relaxed text-(--club-muted)">{page.sectionLabel}</figcaption>
        </figure>
      ) : (
        <div className="space-y-2 rounded-lg bg-slate-50 p-4">
          <p className="flex items-start gap-2 text-sm font-bold"><BookOpen className="mt-0.5 size-4 shrink-0 text-(--club-teal)" aria-hidden="true" /> Contoh pada halaman {page.pageNumber}</p>
          <p className="font-mono text-lg font-bold tabular-nums">{fallbackExample}</p>
          <p className="text-sm leading-relaxed text-(--club-muted)">Foto buku {imageFailed ? 'gagal dimuat' : 'tidak tersedia'}. Kamu masih bisa membaca penjelasan dan mencoba contoh bilangan.</p>
        </div>
      )}
      <p role="status" className="sr-only">{imageFailed && 'Foto buku gagal dimuat. Gunakan penjelasan dan contoh bilangan.'}</p>
    </div>
  );
}

function TextbookPageContent({ page, contentId, onStartLesson }: { page: TextbookPageRef; contentId: string; onStartLesson: TextbookPageGuideProps['onStartLesson'] }) {
  const [activeNumber, setActiveNumber] = useState(page.demoNumbers[0] ?? 125);
  const [audioFailed, setAudioFailed] = useState(false);
  const numberInfo = uraiNilaiTempat(activeNumber);
  const supportsSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  function playAudio(text: string) {
    setAudioFailed(!speakIndonesian(text));
  }

  return (
    <div id={contentId} className="min-w-0 space-y-3">
      <h3 className="font-display text-lg leading-snug font-extrabold sm:text-xl">{page.title}</h3>
      <div className="grid min-w-0 items-start gap-5 md:grid-cols-[minmax(0,.75fr)_minmax(0,1fr)] md:gap-6">
        <TextbookIllustration page={page} />
        <div className="min-w-0 space-y-4">
          <p className="max-w-prose text-sm leading-relaxed sm:text-base">{page.explanation}</p>
          {supportsSpeech && (
            <button type="button" onClick={() => playAudio(`${page.title}. ${page.explanation}`)} className="club-button-secondary">
              <Volume2 className="size-4 shrink-0" aria-hidden="true" /> Dengarkan penjelasan
            </button>
          )}
          <div className="max-w-prose space-y-2">
            <h4 className="font-display text-base font-bold">Poin penting</h4>
            <ul role="list" className="space-y-1.5">
              {page.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm leading-relaxed">
                  <Check className="mt-0.5 size-4 shrink-0 text-(--club-teal)" aria-hidden="true" /> {point}
                </li>
              ))}
            </ul>
          </div>

          {page.demoNumbers.length > 0 && (
            <div className="min-w-0 space-y-2.5 rounded-xl border border-(--club-edge) bg-slate-50 p-3.5">
              <div>
                <h4 className="font-display text-base font-bold">{page.chapter === 'bab-2' ? 'Bilangan dalam pola' : 'Contoh bilangan'}</h4>
                <p className="text-sm leading-relaxed text-(--club-muted)">Pilih bilangan untuk melihat cara mengurai dan membacanya.</p>
              </div>
              <div role="group" aria-label="Pilih contoh bilangan" className="flex flex-wrap gap-2">
                {page.demoNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    aria-pressed={num === activeNumber}
                    onClick={() => setActiveNumber(num)}
                    className="club-button-secondary min-w-11 px-2.5 font-mono tabular-nums aria-pressed:border-(--club-teal) aria-pressed:bg-emerald-50 aria-pressed:text-(--club-teal) aria-pressed:underline aria-pressed:underline-offset-4"
                  >
                    {formatLambangBilangan(num)}
                  </button>
                ))}
              </div>
              <dl aria-live="polite" aria-atomic="true" className="flex flex-wrap gap-x-5 gap-y-2 text-sm leading-relaxed">
                <div className="min-w-0">
                  <dt className="text-xs font-bold text-(--club-muted)">Lambang bilangan</dt>
                  <dd className="font-mono font-bold tabular-nums">{numberInfo.formattedNumber}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs font-bold text-(--club-muted)">Bentuk panjang</dt>
                  <dd className="font-mono font-bold tabular-nums">{numberInfo.expandedForm}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs font-bold text-(--club-muted)">Cara membaca</dt>
                  <dd className="font-bold">{terbilangKapital(activeNumber)}</dd>
                </div>
              </dl>
              {supportsSpeech && (
                <button type="button" onClick={() => playAudio(terbilangKapital(activeNumber))} className="club-button-secondary">
                  <Volume2 className="size-4 shrink-0" aria-hidden="true" /> Dengarkan bilangan
                </button>
              )}
            </div>
          )}
          <p role="status" className={audioFailed ? 'text-sm leading-relaxed text-(--club-muted)' : 'sr-only'}>
            {audioFailed && 'Audio tidak dapat diputar. Kamu masih bisa membaca penjelasan dan contoh bilangan.'}
          </p>
          <button type="button" onClick={() => onStartLesson(page.relatedLessonId)} className="club-button-secondary">
            Buka pelajaran terkait <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function TextbookPageGuide({ onStartLesson }: TextbookPageGuideProps) {
  const selectorId = useId();
  const contentId = `${selectorId}-page`;
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>('all');
  const [selectedPageNumber, setSelectedPageNumber] = useState(ORDERED_TEXTBOOK_PAGES[0].pageNumber);

  const pages = pageOptions[chapterFilter];
  const pageIdx = Math.max(0, pages.findIndex(({ pageNumber }) => pageNumber === selectedPageNumber));
  const page = pages[pageIdx];
  const selectedChapter = CHAPTERS.find(({ id }) => id === page.chapter);

  function selectChapter(chapter: ChapterFilter) {
    setChapterFilter(chapter);
    setSelectedPageNumber(pageOptions[chapter][0].pageNumber);
  }

  return (
    <div className="min-w-0 space-y-3">
      <div className="grid min-w-0 grid-cols-2 items-end gap-2 md:grid-cols-[minmax(0,11rem)_minmax(0,11rem)_auto]">
        <label htmlFor={`${selectorId}-chapter`} className="min-w-0 text-sm font-bold">
          Bab buku
          <select id={`${selectorId}-chapter`} className={guideSelect} value={chapterFilter} aria-controls={contentId} onChange={(event) => selectChapter(event.target.value as ChapterFilter)}>
            <option value="all">Semua bab</option>
            {CHAPTERS.map(({ id, code }) => <option key={id} value={id}>{code}</option>)}
          </select>
        </label>
        <label htmlFor={`${selectorId}-page-number`} className="min-w-0 text-sm font-bold">
          Halaman buku
          <select id={`${selectorId}-page-number`} className={`${guideSelect} tabular-nums`} value={page.pageNumber} aria-controls={contentId} onChange={(event) => setSelectedPageNumber(Number(event.target.value))}>
            {pages.map(({ pageNumber }) => <option key={pageNumber} value={pageNumber}>Hal. {pageNumber}</option>)}
          </select>
        </label>
        <div className="col-span-2 grid min-w-0 grid-cols-2 gap-2 md:col-span-1 md:flex md:flex-wrap">
          <button type="button" aria-label="Halaman sebelumnya" disabled={pageIdx === 0} onClick={() => setSelectedPageNumber(pages[pageIdx - 1].pageNumber)} className="club-button-secondary gap-1.5 px-2 py-2 disabled:cursor-default disabled:opacity-45 disabled:hover:border-(--club-edge) disabled:hover:text-(--club-ink) sm:px-3">
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" /> Sebelumnya
          </button>
          <button type="button" aria-label="Halaman berikutnya" disabled={pageIdx === pages.length - 1} onClick={() => setSelectedPageNumber(pages[pageIdx + 1].pageNumber)} className="club-button-secondary gap-1.5 px-2 py-2 disabled:cursor-default disabled:opacity-45 disabled:hover:border-(--club-edge) disabled:hover:text-(--club-ink) sm:px-3">
            Berikutnya <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p role="status" className="text-xs leading-relaxed font-semibold tabular-nums text-(--club-muted)">
        {selectedChapter?.code} · Hal. {page.pageNumber} · {pageIdx + 1} dari {pages.length} halaman
      </p>
      <TextbookPageContent key={page.pageNumber} contentId={contentId} page={page} onStartLesson={onStartLesson} />
    </div>
  );
}
